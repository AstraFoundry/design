"""Offline QA for the 960-frame Motion Lab reference. See README.md."""
import argparse
import base64
import csv
import shutil
import subprocess
from pathlib import Path

import cv2 as cv
import numpy as np
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
COUNT, FPS, W, H = 960, 30, 960, 720
cv.setNumThreads(1)


def capture(directory):
    """Use the exact same consumer bundle as the interactive demo."""
    source = (ROOT / "dist/index.html").read_text(encoding="utf-8")
    source = source.replace("<html ", "<html data-capture ", 1)
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=shutil.which("chromium"))
        page = browser.new_page(viewport={"width": W, "height": H}, reduced_motion="reduce")
        page.set_content(source)
        page.wait_for_function("typeof window.renderLab === 'function'")
        page.evaluate("Promise.all([document.fonts.ready, ...Array.from(document.images, i => i.decode())])")
        session = page.context.new_cdp_session(page)
        with (directory / "bounds.csv").open("w", newline="", encoding="utf-8") as f:
            bounds = csv.writer(f)
            for n in range(COUNT):
                parts = page.evaluate("""n => {
                    window.renderLab(n);
                    return Array.from(document.querySelectorAll('[data-id]'), el => {
                      const r=el.getBoundingClientRect();
                      return [el.dataset.id, el.getAttribute('aria-label'),
                        ...[r.left,r.top,r.right,r.bottom].map(Math.round)];
                    });
                }""", n)
                if len(parts) != 21:
                    raise ValueError(f"Expected 21 widgets at frame {n}")
                for item in parts:
                    bounds.writerow([n, *item])
                data = session.send("Page.captureScreenshot", {
                    "format": "png", "optimizeForSpeed": True
                })["data"]
                (directory / f"{n:04}.png").write_bytes(base64.b64decode(data))
                if n % 120 == 0:
                    print("Captured", n, flush=True)
        browser.close()


def ssim(x, y):
    """Luma SSIM, Gaussian 11x11 window, sigma 1.5, dynamic range 255."""
    def g(image):
        return cv.GaussianBlur(image, (11, 11), 1.5)

    a, b = x.astype(np.float32), y.astype(np.float32)
    m, n = g(a), g(b)
    return ((2*m*n + 6.5025) * (2*(g(a*b) - m*n) + 58.5225)
            / ((m*m + n*n + 6.5025) * (g(a*a) + g(b*b) - m*m - n*n + 58.5225)))


def measure(reference, directory, out):
    cap = cv.VideoCapture(str(reference))
    if abs(cap.get(cv.CAP_PROP_FPS) - FPS) > .01 or int(cap.get(cv.CAP_PROP_FRAME_COUNT)) != COUNT:
        raise ValueError("Expected a 32-second 30 fps video")
    regions = [[] for _ in range(COUNT)]
    with (directory / "bounds.csv").open(encoding="utf-8") as f:
        for n, index, name, x, y, x1, y1 in csv.reader(f):
            # Math.round can return negative zero, serialized by Playwright as -0.0.
            bounds = (int(float(v)) for v in (x, y, x1, y1))
            regions[int(n)].append((index, name, *bounds))
    frame_data, widget_data = [], []
    previous = None
    for n in range(COUNT):
        ok, img = cap.read()
        if not ok:
            raise ValueError(f"Missing reference frame {n}")
        a = cv.cvtColor(cv.resize(img, (W, H), interpolation=cv.INTER_AREA), cv.COLOR_BGR2GRAY)
        b = cv.imread(str(directory / f"{n:04}.png"), cv.IMREAD_GRAYSCALE)
        if b is None or b.shape != a.shape:
            raise ValueError(f"Missing or invalid demo frame {n}")
        err = cv.absdiff(a, b)
        score = ssim(a, b)
        pa, pb = previous or (a, b)
        da, db = cv.absdiff(a, pa), cv.absdiff(b, pb)
        frame_data.append((n, round(n / FPS, 5), round(float(score.mean()), 6),
                           round(float(err.mean()), 4), round(float((err >= 32).mean()*100), 4),
                           round(float(da.mean()), 4), round(float(db.mean()), 4),
                           round(float(cv.absdiff(da, db).mean()), 4)))
        previous = (a, b)
        for index, name, x, y, x1, y1 in regions[n]:
            # A box must be fully in view. A foreground popup can still cover it.
            if 0 <= x < x1 <= W and 0 <= y < y1 <= H:
                widget_data.append((n, index, name, round(float(score[y:y1, x:x1].mean()), 6),
                                    round(float(err[y:y1, x:x1].mean()), 4), x, y, x1, y1))
        if (n+1) % 120 == 0:
            print("Compared", n+1, flush=True)
    cap.release()
    for path, headings, rows in [
        ("frames", "frame,seconds,ssim_y,mae_y_0_255,delta_ge_32_pct,source_motion_mae,demo_motion_mae,motion_delta_mae", frame_data),
        ("regions", "frame,id,name,ssim_y,mae_y_0_255,left,top,right,bottom", widget_data),
    ]:
        with (out / (path + ".csv")).open("w", encoding="utf-8-sig", newline="") as f:
            writer = csv.writer(f)
            writer.writerow(headings.split(","))
            writer.writerows(rows)
    print(f"Mean SSIM {np.mean([row[2] for row in frame_data]):.6f}")


def encode(reference, directory, out):
    # Side by side, same frame index, no audio or frame interpolation.
    subprocess.run([
        "ffmpeg", "-loglevel", "error", "-y", "-i", str(reference),
        "-framerate", str(FPS), "-i", str(directory / "%04d.png"),
        "-filter_complex", "[0:v]scale=960:720:flags=area,setsar=1,setpts=PTS-STARTPTS[a];"
        "[1:v]setsar=1,format=yuv420p[b];[a][b]hstack=inputs=2:shortest=1",
        "-r", str(FPS), "-an", "-c:v", "libx264", "-threads", "3", "-crf", "16", "-preset", "veryfast",
        "-g", "15", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(out / "compare.mp4"),
    ], check=True)



def report(out):
    import json

    with (out / "frames.csv").open(encoding="utf-8-sig") as f:
        rows = [[float(x) for x in row] for row in list(csv.reader(f))[1:]]
    groups = {}
    with (out / "regions.csv").open(encoding="utf-8-sig") as f:
        for item in csv.DictReader(f):
            key = (int(item["id"]), item["name"])
            groups.setdefault(key, []).append((float(item["ssim_y"]), int(item["frame"])))
    if len(rows) != COUNT or len(groups) != 21:
        raise ValueError("Incomplete comparison data")
    stats = []
    for (index, label), scores in sorted(groups.items()):
        mean = sum(s for s, _ in scores)/len(scores)
        low, frame = min(scores)
        stats.append((index, label, len(scores), round(mean, 6), low, frame))
    html = (ROOT / "review.html").read_text(encoding="utf-8")
    bundle = (ROOT / "dist/index.html").read_text(encoding="utf-8")
    css = bundle.split("<style>", 1)[1].split("</style>", 1)[0]
    html = html.replace("__THEME__", css)
    html = html.replace("__FRAMES__", json.dumps(rows)).replace("__WIDGETS__", json.dumps(stats))
    video = base64.b64encode((out/"compare.mp4").read_bytes()).decode("ascii")
    (out / "review.html").write_text(html.replace("__VIDEO__", video), encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("reference", type=Path)
    parser.add_argument("--out", type=Path, default=ROOT / "dist" / "review")
    parser.add_argument("--reuse", action="store_true", help="Reuse a previous complete PNG capture")
    args = parser.parse_args()
    directory = args.out / "capture"
    directory.mkdir(parents=True, exist_ok=True)
    if not args.reuse:
        capture(directory)
    measure(args.reference, directory, args.out)
    encode(args.reference, directory, args.out)
    report(args.out)
