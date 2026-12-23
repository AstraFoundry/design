#!/usr/bin/env python3
"""Render seamless blurred living-ASCII looping backdrop videos.

Drives the MIT-licensed WebGL2 engine from https://github.com/yusen-dev/living-ascii
via headless Chrome (Playwright + SwiftShader), applies a soft optical blur/bloom
blend so the oriented 5x7 ASCII strokes read as an atmospheric backdrop, duplicates
frame 0 as the final frame so first and last frames match bit-for-bit, and encodes
web-ready H.264 MP4 loops plus exact frame-0 posters with ffmpeg.

Usage:
  python3 packages/web/scripts/build-ascii-backdrops.py --living-ascii /path/to/living-ascii
"""

from __future__ import annotations

import argparse
import base64
import concurrent.futures
import hashlib
import http.server
import json
import re
import shutil
import subprocess
import tempfile
import threading
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

BACKDROPS = [
    {
        "id": "wildflower-meadow",
        "title": "Wildflower Meadow",
        "titleZh": "风吹野花草甸",
        "replaces": ["field", "arion-meadow"],
        "amp": 1.3,
        "light": 125,
    },
    {
        "id": "pink-gladiolus",
        "title": "Pink Gladiolus",
        "titleZh": "唐菖蒲花影",
        "replaces": ["gladiolus"],
        "amp": 1.25,
        "light": 135,
    },
    {
        "id": "rose-drift",
        "title": "Rose Drift",
        "titleZh": "玫红流云",
        "replaces": ["pink-motion"],
        "amp": 1.3,
        "light": 140,
    },
    {
        "id": "sunlit-canopy",
        "title": "Sunlit Canopy",
        "titleZh": "日光草浪",
        "replaces": ["telo"],
        "amp": 1.35,
        "light": 115,
    },
    {
        "id": "night-pines",
        "title": "Night Pines",
        "titleZh": "夜色松针",
        "replaces": ["brand-hero"],
        "amp": 1.25,
        "light": 150,
    },
    {
        "id": "ocean-reed",
        "title": "Ocean Reed",
        "titleZh": "海风芦苇",
        "replaces": [],
        "amp": 1.25,
        "light": 120,
    },
]

EXPORT_HTML = """<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <script type="importmap">{ "imports": { "three": "/node_modules/three/build/three.module.js" } }</script>
</head>
<body style="margin:0;background:#000">
  <canvas id="c"></canvas>
  <script type="module">
    import * as THREE from 'three';
    import { loadImage, deriveMaps } from '/src/maps.js';
    import { buildField } from '/src/field.js';
    import { AsciiStrokes } from '/src/ascii.js';

    const q = new URLSearchParams(location.search);
    const imgPath = q.get('img');
    const W = Number(q.get('width') || 960);
    const H = Number(q.get('height') || 540);
    const amp = Number(q.get('amp') || 1.25);
    const density = Number(q.get('density') || 0.65);
    const lightDeg = Number(q.get('light') || 130);

    const image = await loadImage('/' + imgPath.replace(/^\\/+/, ''));
    const maps = deriveMaps(image);
    const wind = maps.dominant;

    const canvas = document.getElementById('c');
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(1);
    renderer.setSize(W, H, false);

    const field = buildField(renderer, {
      image, maps, width: W, height: H, wind,
      light: (lightDeg * Math.PI) / 180, amp, density,
    });
    const rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 0 });
    const dirRT = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType });
    const ascii = new AsciiStrokes(renderer, W, H);

    const dominantHex = '#' + (() => {
      const cv = document.createElement('canvas');
      cv.width = 16; cv.height = 9;
      const g = cv.getContext('2d');
      g.drawImage(image, 0, 0, 16, 9);
      const d = g.getImageData(0, 0, 16, 9).data;
      let r = 0, gr = 0, b = 0;
      const n = 16 * 9;
      for (let i = 0; i < d.length; i += 4) { r += d[i]; gr += d[i+1]; b += d[i+2]; }
      return [r, gr, b].map(v => Math.round(v / n).toString(16).padStart(2, '0')).join('');
    })();

    window.__renderFrame = (t) => {
      field.update(t);
      renderer.setRenderTarget(rt);
      renderer.setClearColor(0x000000, 1);
      renderer.clear();
      renderer.render(field.scene, field.camera);
      field.renderDirection(dirRT);
      ascii.render(rt.texture, dirRT.texture);
      return canvas.toDataURL('image/png');
    };
    window.__meta = {
      renderWidth: W,
      renderHeight: H,
      strands: field.count,
      windDeg: Math.round((wind * 180) / Math.PI),
      dominantHex,
    };
    window.__ready = true;
  </script>
</body>
</html>
"""

BLUR_FILTER = (
    "[0:v]scale={out_w}:{out_h}:flags=bicubic,split[a][b];"
    "[b]gblur=sigma={sigma}:steps=2[bl];"
    "[a][bl]blend=all_expr='A*{sharp}+B*{soft}'"
)


def measure_psnr(a: Path, b: Path, scale_w: int | None = None) -> float:
    vf = f"[0:v]scale={scale_w}:-1[x];[1:v]scale={scale_w}:-1[y];[x][y]psnr" if scale_w else "[0:v][1:v]psnr"
    proc = subprocess.run(
        ["ffmpeg", "-hide_banner", "-i", str(a), "-i", str(b), "-lavfi", vf, "-f", "null", "-"],
        capture_output=True,
        text=True,
        check=True,
    )
    m = re.search(r"average:([\d.]+|inf)", proc.stderr)
    if not m:
        return 0.0
    return float("inf") if m.group(1) == "inf" else float(m.group(1))


def sha256(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def render_one(
    spec: dict,
    *,
    port: int,
    engine_root: Path,
    asset_root: Path,
    unique_frames: int,
    fps: int,
    render_w: int,
    render_h: int,
    out_w: int,
    out_h: int,
    density: float,
    sigma: float,
    sharp_mix: float,
    crf: int,
) -> dict:
    bid = spec["id"]
    src_in_engine = engine_root / "input" / f"{bid}.jpg"
    src_in_repo = asset_root / "source" / f"{bid}.jpg"
    if not src_in_engine.exists():
        shutil.copy2(src_in_repo, src_in_engine)

    t_start = time.time()
    soft_mix = round(1.0 - sharp_mix, 2)
    vf = BLUR_FILTER.format(out_w=out_w, out_h=out_h, sigma=sigma, sharp=sharp_mix, soft=soft_mix)

    with tempfile.TemporaryDirectory(prefix=f"ascii-{bid}-") as tmp_str:
        tmp = Path(tmp_str)
        raw_dir = tmp / "raw"
        dec_dir = tmp / "dec"
        raw_dir.mkdir()
        dec_dir.mkdir()

        with sync_playwright() as p:
            browser = p.chromium.launch(
                executable_path="/usr/bin/google-chrome",
                args=[
                    "--use-gl=angle",
                    "--use-angle=swiftshader",
                    "--enable-unsafe-swiftshader",
                    "--ignore-gpu-blocklist",
                ],
            )
            page = browser.new_page(viewport={"width": render_w, "height": render_h}, device_scale_factor=1)
            url = (
                f"http://127.0.0.1:{port}/export-page.html"
                f"?img=input/{bid}.jpg&width={render_w}&height={render_h}"
                f"&amp={spec['amp']}&density={density}&light={spec['light']}"
            )
            page.goto(url, wait_until="networkidle")
            page.wait_for_function("() => window.__ready === true", timeout=60000)
            meta = page.evaluate("() => window.__meta")

            for i in range(unique_frames):
                t = i / unique_frames
                data_url = page.evaluate(f"() => window.__renderFrame({t:.8f})")
                png_bytes = base64.b64decode(data_url.split(",", 1)[1])
                (raw_dir / f"f_{i:04d}.png").write_bytes(png_bytes)

            browser.close()

        # Duplicate frame 0 as the final frame so first and last frame are bit-for-bit identical.
        shutil.copy2(raw_dir / "f_0000.png", raw_dir / f"f_{unique_frames:04d}.png")
        exact_match = sha256(raw_dir / "f_0000.png") == sha256(raw_dir / f"f_{unique_frames:04d}.png")

        video_out = asset_root / "videos" / f"{bid}.mp4"
        poster_out = asset_root / "posters" / f"{bid}-poster.jpg"
        video_out.parent.mkdir(parents=True, exist_ok=True)
        poster_out.parent.mkdir(parents=True, exist_ok=True)

        subprocess.run(
            [
                "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                "-framerate", str(fps),
                "-i", str(raw_dir / "f_%04d.png"),
                "-filter_complex", vf,
                "-c:v", "libx264",
                "-preset", "slow",
                "-crf", str(crf),
                "-pix_fmt", "yuv420p",
                "-movflags", "+faststart",
                str(video_out),
            ],
            check=True,
        )

        subprocess.run(
            [
                "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                "-i", str(raw_dir / "f_0000.png"),
                "-filter_complex", vf,
                "-frames:v", "1",
                "-q:v", "3",
                str(poster_out),
            ],
            check=True,
        )

        # Decode encoded video frames to verify loop seam & phone-size motion.
        subprocess.run(
            ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", str(video_out), str(dec_dir / "d_%04d.png")],
            check=True,
        )
        decoded = sorted(dec_dir.glob("d_*.png"))
        seam_psnr = measure_psnr(decoded[-1], decoded[0])
        step_prev_end = measure_psnr(decoded[-2], decoded[-1])
        step_mid = measure_psnr(decoded[len(decoded) // 2], decoded[len(decoded) // 2 + 1])
        motion_half_sec = measure_psnr(decoded[0], decoded[min(len(decoded) - 1, max(1, fps // 2))], scale_w=360)

        elapsed = time.time() - t_start
        size_mb = video_out.stat().st_size / (1024 * 1024)
        entry = {
            "id": bid,
            "title": spec["title"],
            "titleZh": spec["titleZh"],
            "replaces": spec["replaces"],
            "source": f"source/{bid}.jpg",
            "video": f"videos/{bid}.mp4",
            "poster": f"posters/{bid}-poster.jpg",
            "license": "AstraFoundry Original (Generated base + MIT living-ascii)",
            "dominantColor": meta["dominantHex"],
            "width": out_w,
            "height": out_h,
            "renderWidth": render_w,
            "renderHeight": render_h,
            "strands": meta["strands"],
            "windDeg": meta["windDeg"],
            "fps": fps,
            "frames": len(decoded),
            "durationSeconds": round(len(decoded) / fps, 2),
            "sizeBytes": video_out.stat().st_size,
            "exactFirstLastRaw": exact_match,
            "loopSeamPsnrDb": round(seam_psnr, 2),
            "typicalStepPsnrDb": round(min(step_prev_end, step_mid), 2),
            "motionHalfSec360PsnrDb": round(motion_half_sec, 2),
            "blur": {"sigma": sigma, "sharpMix": sharp_mix, "softMix": soft_mix},
            "seamless": seam_psnr >= min(step_prev_end, step_mid) - 1.0,
        }
        print(
            f"[done] {bid}: {elapsed:.1f}s | {size_mb:.2f} MB | frames={len(decoded)} "
            f"| seam={seam_psnr:.2f}dB vs step={min(step_prev_end, step_mid):.2f}dB "
            f"| motion@0.5s={motion_half_sec:.2f}dB | exact0==last={exact_match}",
            flush=True,
        )
        return entry


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--living-ascii", required=True, type=Path)
    parser.add_argument(
        "--out",
        default=Path(__file__).resolve().parents[1] / "assets" / "backdrops-ascii",
        type=Path,
    )
    parser.add_argument("--frames", type=int, default=96)
    parser.add_argument("--fps", type=int, default=16)
    parser.add_argument("--render-w", type=int, default=960)
    parser.add_argument("--render-h", type=int, default=540)
    parser.add_argument("--out-w", type=int, default=1280)
    parser.add_argument("--out-h", type=int, default=720)
    parser.add_argument("--density", type=float, default=0.65)
    parser.add_argument("--sigma", type=float, default=2.4)
    parser.add_argument("--sharp-mix", type=float, default=0.35)
    parser.add_argument("--crf", type=int, default=25)
    parser.add_argument("--workers", type=int, default=3)
    parser.add_argument("--ids", default="", help="Comma-separated backdrop IDs to render (default: all)")
    args = parser.parse_args()

    selected_ids = {x.strip() for x in args.ids.split(",") if x.strip()}
    selected_specs = [s for s in BACKDROPS if not selected_ids or s["id"] in selected_ids]
    if not selected_specs:
        raise SystemExit(f"No matching backdrop IDs in: {args.ids}")

    engine_root = args.living_ascii.resolve()
    asset_root = args.out.resolve()
    (engine_root / "export-page.html").write_text(EXPORT_HTML, encoding="utf-8")
    (engine_root / "input").mkdir(exist_ok=True)

    class QuietHandler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *a, **k):
            super().__init__(*a, directory=str(engine_root), **k)

        def log_message(self, *a):
            pass

    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), QuietHandler)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()

    try:
        manifest_path = asset_root / "manifest.json"
        results_by_id: dict[str, dict] = {}
        if manifest_path.exists():
            try:
                existing = json.loads(manifest_path.read_text(encoding="utf-8"))
                for item in existing.get("backdrops", []):
                    if isinstance(item, dict) and "id" in item:
                        results_by_id[item["id"]] = item
            except json.JSONDecodeError:
                pass

        with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as pool:
            futs = {
                pool.submit(
                    render_one,
                    spec,
                    port=port,
                    engine_root=engine_root,
                    asset_root=asset_root,
                    unique_frames=args.frames,
                    fps=args.fps,
                    render_w=args.render_w,
                    render_h=args.render_h,
                    out_w=args.out_w,
                    out_h=args.out_h,
                    density=args.density,
                    sigma=args.sigma,
                    sharp_mix=args.sharp_mix,
                    crf=args.crf,
                ): spec["id"]
                for spec in selected_specs
            }
            for fut in concurrent.futures.as_completed(futs):
                entry = fut.result()
                results_by_id[entry["id"]] = entry

        manifest = {
            "$description": (
                "Seamless blurred living-ASCII looping backdrop videos for Sunbeam. "
                "Original generated base plates rendered through MIT yusen-dev/living-ascii "
                "with soft optical blur. Zero Unsplash dependency."
            ),
            "engine": "https://github.com/yusen-dev/living-ascii",
            "license": "MIT engine; original generated base plates",
            "backdrops": [results_by_id[s["id"]] for s in BACKDROPS if s["id"] in results_by_id],
        }
        manifest_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Manifest written to {manifest_path}", flush=True)
    finally:
        srv.shutdown()
        srv.server_close()


if __name__ == "__main__":
    main()
