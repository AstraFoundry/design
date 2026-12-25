#!/usr/bin/env python3
"""
Build all 136 Sunbeam Open Graph images (1200x630 progressive JPEG) for apps/docs.

Design & Craft Contract:
  - 100% bespoke specimens across all 68 unique routes (zh + en = 136 images).
  - Tokens loaded dynamically from packages/web/tokens/sunbeam.json.
  - Deterministic vendored SIL-OFL woff2 fonts from apps/docs/scripts/og-fonts/
    with single-weight @font-face declarations and Playwright document.fonts.check() assertions.
  - Zero count stats, zero category pills, zero import-code chips, zero telemetry bars.
  - Strict >= 22px text floor and DOM title/specimen non-overlap assertions per card.
  - 2x headless Chromium render (2400x1260) -> Pillow Lanczos 1200x630 progressive JPEG
    strictly within 15 KB - 220 KB.

Usage:
  python3 apps/docs/scripts/build-og.py
  python3 apps/docs/scripts/build-og.py --only en/home.jpg zh/docs/components/dialog.jpg
  python3 apps/docs/scripts/build-og.py --contact-sheets /path/to/review-dir
"""

from __future__ import annotations

import argparse
import io
import pathlib
import re
import sys
from typing import Dict, List, Optional, Tuple

from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

sys.dont_write_bytecode = True
SCRIPT_DIR = pathlib.Path(__file__).resolve().parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

from og_specimens import (  # noqa: E402
    COMPONENT_BUILDERS,
    FOUNDATION_BUILDERS,
    render_avatars,
    render_docs_index,
    render_home,
    render_icons,
)
from og_specimens.core import (  # noqa: E402
    CONTENT_DIR,
    DOCS_DIR,
    H,
    W,
    base_css,
    load_fonts_css,
    load_icons,
    load_sunbeam_tokens_css,
)

OUT_DIR = DOCS_DIR / "public/og"
MIN_BYTES = 15_360
MAX_BYTES = 225_280


def slugs_in(section: str) -> List[str]:
    return sorted(
        f.stem
        for f in (CONTENT_DIR / section).glob("*.mdx")
        if not f.name.endswith(".en.mdx")
    )


def read_frontmatter_title(section: str, slug: str, lang: str) -> str:
    fname = f"{slug}.en.mdx" if lang == "en" else f"{slug}.mdx"
    txt = (CONTENT_DIR / section / fname).read_text(encoding="utf-8")
    m = re.match(r"---\n(.*?)\n---", txt, re.S)
    if not m:
        raise ValueError(f"Missing frontmatter in {section}/{fname}")
    tm = re.search(r'^title:\s*"?(.*?)"?\s*$', m.group(1), re.M)
    if not tm:
        raise ValueError(f"Missing title in {section}/{fname}")
    return tm.group(1).strip()


def build_jobs(only: Optional[List[str]] = None) -> List[Tuple[str, str, str, str]]:
    """Return list of (rel_path, lang, kind, slug) for all 136 canonical routes."""
    foundation_slugs = slugs_in("foundations")
    component_slugs = slugs_in("components")

    missing_f = sorted(set(foundation_slugs) - set(FOUNDATION_BUILDERS))
    if missing_f:
        raise RuntimeError(f"Unregistered foundation OG builders: {missing_f}")
    missing_c = sorted(set(component_slugs) - set(COMPONENT_BUILDERS))
    if missing_c:
        raise RuntimeError(f"Unregistered component OG builders: {missing_c}")

    jobs: List[Tuple[str, str, str, str]] = []
    for lang in ("zh", "en"):
        jobs.append((f"{lang}/home.jpg", lang, "fixed", "home"))
        jobs.append((f"{lang}/docs/index.jpg", lang, "fixed", "docs/index"))
        jobs.append((f"{lang}/icons.jpg", lang, "fixed", "icons"))
        jobs.append((f"{lang}/avatars.jpg", lang, "fixed", "avatars"))
        for slug in foundation_slugs:
            jobs.append((f"{lang}/docs/foundations/{slug}.jpg", lang, "foundations", slug))
        for slug in component_slugs:
            jobs.append((f"{lang}/docs/components/{slug}.jpg", lang, "components", slug))

    if only:
        wanted = set(only)
        filtered = [j for j in jobs if j[0] in wanted]
        missing = wanted - {j[0] for j in filtered}
        if missing:
            raise ValueError(f"Unknown route(s) in --only: {sorted(missing)}")
        return filtered
    return jobs


def render_job_html(css: str, icons: Dict[str, str], lang: str, kind: str, slug: str) -> str:
    if kind == "fixed":
        if slug == "home":
            return render_home(css, lang, icons)
        if slug == "docs/index":
            return render_docs_index(css, lang)
        if slug == "icons":
            return render_icons(css, lang, icons)
        if slug == "avatars":
            return render_avatars(css, lang)
        raise ValueError(f"Unknown fixed route: {slug}")
    if kind == "foundations":
        title = read_frontmatter_title("foundations", slug, lang)
        return FOUNDATION_BUILDERS[slug](css, lang, title, icons)
    if kind == "components":
        title = read_frontmatter_title("components", slug, lang)
        return COMPONENT_BUILDERS[slug](css, lang, title, icons)
    raise ValueError(f"Unknown kind: {kind}")


def encode_jpeg_within_budget(img: Image.Image) -> Tuple[bytes, int]:
    """Encode progressive 1200x630 JPEG strictly within 15 KB - 220 KB."""
    for quality, subsampling in (
        (88, 2),
        (84, 2),
        (80, 2),
        (76, 2),
        (92, 0),
        (95, 0),
        (98, 0),
    ):
        buf = io.BytesIO()
        img.save(
            buf,
            format="JPEG",
            quality=quality,
            subsampling=subsampling,
            progressive=True,
            optimize=True,
        )
        raw = buf.getvalue()
        if MIN_BYTES <= len(raw) <= MAX_BYTES:
            return raw, quality
        if len(raw) < MIN_BYTES and quality == 88:
            # Sparse editorial card: jump straight to high-fidelity 4:4:4
            continue
        if len(raw) > MAX_BYTES and quality >= 92:
            break
    # Fallback last-resort check
    buf = io.BytesIO()
    img.save(buf, format="JPEG", quality=88, progressive=True, optimize=True)
    raw = buf.getvalue()
    raise RuntimeError(
        f"JPEG size {len(raw)} bytes fell outside [{MIN_BYTES}, {MAX_BYTES}]"
    )


def render_all(jobs: List[Tuple[str, str, str, str]]) -> List[Tuple[str, int]]:
    tokens_css = load_sunbeam_tokens_css()
    fonts_css = load_fonts_css()
    css = base_css(tokens_css, fonts_css)
    icons = load_icons()

    rendered: List[Tuple[str, int]] = []
    audit_warnings: List[str] = []

    with sync_playwright() as p:
        launch_kwargs = {
            "args": ["--no-sandbox", "--disable-gpu", "--font-render-hinting=none"]
        }
        chrome_bin = pathlib.Path("/usr/bin/google-chrome")
        if chrome_bin.exists():
            launch_kwargs["executable_path"] = str(chrome_bin)
        browser = p.chromium.launch(**launch_kwargs)
        page = browser.new_page(viewport={"width": W, "height": H}, device_scale_factor=2)

        for idx, (rel_path, lang, kind, slug) in enumerate(jobs, start=1):
            html_doc = render_job_html(css, icons, lang, kind, slug)
            page.set_content(html_doc, wait_until="load")

            audit = page.evaluate(
                """async (lang) => {
                    await Promise.all([
                        document.fonts.load('400 72px "Fraunces"'),
                        document.fonts.load('400 24px "IBM Plex Sans"'),
                        document.fonts.load('500 24px "IBM Plex Sans"'),
                        document.fonts.load('400 24px "JetBrains Mono"'),
                    ]);
                    await document.fonts.ready;
                    const fonts = {
                        fraunces: document.fonts.check('400 72px "Fraunces"'),
                        plex400: document.fonts.check('400 24px "IBM Plex Sans"'),
                        plex500: document.fonts.check('500 24px "IBM Plex Sans"'),
                        mono400: document.fonts.check('400 24px "JetBrains Mono"'),
                        notoSerifCJK: document.fonts.check('400 72px "Noto Serif CJK SC"'),
                        notoSansCJK: document.fonts.check('400 24px "Noto Sans CJK SC"'),
                    };

                    // Text floor check (>= 22px for every visible text node)
                    let minFontPx = 999;
                    let minFontText = '';
                    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
                    while (walker.nextNode()) {
                        const node = walker.currentNode;
                        if (!node.nodeValue || !node.nodeValue.trim()) continue;
                        const el = node.parentElement;
                        if (!el) continue;
                        const cs = getComputedStyle(el);
                        const fs = parseFloat(cs.fontSize);
                        if (fs < minFontPx) {
                            minFontPx = fs;
                            minFontText = node.nodeValue.trim().slice(0, 32);
                        }
                    }

                    // Check h1 vs #specimen-stage overlap on split layouts
                    let overlap = false;
                    let h1Right = 0;
                    let stageLeft = 1200;
                    const h1 = document.querySelector('h1');
                    const stage = document.querySelector('#specimen-stage');
                    if (h1 && stage) {
                        const hr = h1.getBoundingClientRect();
                        const sr = stage.getBoundingClientRect();
                        // Only check side-by-side splits where vertical ranges overlap
                        const vOverlap = hr.bottom > sr.top + 4 && hr.top < sr.bottom - 4;
                        if (vOverlap) {
                            const children = stage.children.length ? Array.from(stage.children) : [stage];
                            const minLeft = Math.min(...children.map(c => c.getBoundingClientRect().left));
                            h1Right = Math.round(hr.right);
                            stageLeft = Math.round(minLeft);
                            if (hr.right > minLeft - 12) {
                                overlap = true;
                            }
                        }
                    }
                    return { fonts, minFontPx, minFontText, overlap, h1Right, stageLeft };
                }""",
                lang,
            )

            f = audit["fonts"]
            if not (f["fraunces"] and f["plex400"] and f["plex500"] and f["mono400"]):
                raise RuntimeError(f"Latin webfont check failed on {rel_path}: {f}")
            if lang == "zh" and not (f["notoSerifCJK"] and f["notoSansCJK"]):
                raise RuntimeError(f"CJK font check failed on {rel_path}: {f}")
            if audit["minFontPx"] < 21.5:
                raise RuntimeError(
                    f"Text floor violation on {rel_path}: {audit['minFontPx']}px ('{audit['minFontText']}')"
                )
            if audit["overlap"]:
                audit_warnings.append(
                    f"OVERLAP on {rel_path}: h1.right={audit['h1Right']} vs stage.left={audit['stageLeft']}"
                )

            png_bytes = page.screenshot(type="png")
            img_2x = Image.open(io.BytesIO(png_bytes)).convert("RGB")
            if img_2x.size != (W * 2, H * 2):
                raise RuntimeError(f"Expected 2x capture, got {img_2x.size}")
            img_1x = img_2x.resize((W, H), Image.Resampling.LANCZOS)
            jpg_bytes, used_q = encode_jpeg_within_budget(img_1x)

            out_path = OUT_DIR / rel_path
            out_path.parent.mkdir(parents=True, exist_ok=True)
            out_path.write_bytes(jpg_bytes)
            rendered.append((rel_path, len(jpg_bytes)))

            if idx % 20 == 0 or idx == len(jobs):
                print(
                    f"[{idx:3d}/{len(jobs)}] {rel_path} ({len(jpg_bytes)/1024:.1f} KB, q={used_q})",
                    flush=True,
                )

        browser.close()

    if audit_warnings:
        print("\nLAYOUT OVERLAP WARNINGS:")
        for w in audit_warnings:
            print("  !", w)
        raise RuntimeError(f"{len(audit_warnings)} card(s) had title/specimen overlap!")

    sizes = [s for _, s in rendered]
    print(
        f"\nRendered {len(rendered)} OG images successfully: "
        f"min={min(sizes)/1024:.1f} KB, max={max(sizes)/1024:.1f} KB, avg={sum(sizes)/len(sizes)/1024:.1f} KB"
    )
    return rendered


def _load_pil_font(size: int, bold: bool = False) -> ImageFont.ImageFont:
    candidates = (
        ["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"]
        if bold
        else ["/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"]
    )
    for path in candidates:
        if pathlib.Path(path).exists():
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def build_lang_contact_sheet(lang: str, out_path: pathlib.Path) -> None:
    """Grid of all 68 cards for one language."""
    jobs = [rel for rel, lg, _, _ in build_jobs() if lg == lang]
    cols = 4
    rows = (len(jobs) + cols - 1) // cols
    tw, th = 360, 189
    pad = 24
    cap_h = 26
    hdr_h = 56

    total_w = pad + cols * (tw + pad)
    total_h = hdr_h + pad + rows * (th + cap_h + pad)
    sheet = Image.new("RGB", (total_w, total_h), (242, 239, 234))
    draw = ImageDraw.Draw(sheet)
    f_hdr = _load_pil_font(24, bold=True)
    f_cap = _load_pil_font(14, bold=False)

    draw.text(
        (pad, 18),
        f"Sunbeam OG Contact Sheet — {lang.upper()} ({len(jobs)} cards)",
        fill=(20, 17, 15),
        font=f_hdr,
    )

    for idx, rel in enumerate(jobs):
        r, c = divmod(idx, cols)
        x = pad + c * (tw + pad)
        y = hdr_h + pad + r * (th + cap_h + pad)
        im = Image.open(OUT_DIR / rel).convert("RGB").resize((tw, th), Image.Resampling.LANCZOS)
        sheet.paste(im, (x, y))
        draw.rectangle([x, y, x + tw - 1, y + th - 1], outline=(200, 194, 186), width=1)
        kb = (OUT_DIR / rel).stat().st_size / 1024
        short = rel.replace(f"{lang}/docs/", "").replace(f"{lang}/", "").replace(".jpg", "")
        draw.text((x + 2, y + th + 5), f"{short} ({kb:.0f} KB)", fill=(56, 50, 46), font=f_cap)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out_path, format="JPEG", quality=88, optimize=True)
    print(f"Saved contact sheet: {out_path} ({sheet.size})")


def _round_corners(im: Image.Image, radius: int, bg_rgb: Tuple[int, int, int]) -> Image.Image:
    mask = Image.new("L", im.size, 0)
    d = ImageDraw.Draw(mask)
    d.rounded_rectangle([0, 0, im.size[0] - 1, im.size[1] - 1], radius=radius, fill=255)
    bg = Image.new("RGB", im.size, bg_rgb)
    bg.paste(im, (0, 0), mask)
    return bg


def build_feed_300px_sheet(out_path: pathlib.Path) -> None:
    """16 diverse cards across A1-A5 + zh/en rendered at 300px wide on BOTH #FFFFFF and #0F0F10."""
    samples = [
        "en/home.jpg",
        "zh/home.jpg",
        "en/docs/index.jpg",
        "zh/docs/index.jpg",
        "en/icons.jpg",
        "zh/avatars.jpg",
        "en/docs/foundations/photographs.jpg",
        "zh/docs/foundations/material.jpg",
        "en/docs/foundations/shape.jpg",
        "zh/docs/foundations/agents.jpg",
        "en/docs/components/dialog.jpg",
        "zh/docs/components/progress.jpg",
        "en/docs/components/navigation-menu.jpg",
        "zh/docs/components/date-picker.jpg",
        "en/docs/components/kbd.jpg",
        "zh/docs/components/beui.jpg",
    ]
    tw, th = 300, 158
    cols = 4
    rows = 4
    gap_x, gap_y = 22, 34
    pad = 32
    title_h = 44

    block_w = pad * 2 + cols * tw + (cols - 1) * gap_x
    block_h = title_h + pad + rows * th + (rows - 1) * gap_y + pad

    sheet = Image.new("RGB", (block_w, block_h * 2), (255, 255, 255))
    draw = ImageDraw.Draw(sheet)
    f_hdr = _load_pil_font(18, bold=True)
    f_cap = _load_pil_font(12, bold=False)

    thumbs = [
        (rel, Image.open(OUT_DIR / rel).convert("RGB").resize((tw, th), Image.Resampling.LANCZOS))
        for rel in samples
    ]
    panels = [
        (0, (255, 255, 255), (20, 17, 15), (108, 102, 96), "LIGHT FEED  #FFFFFF  (300px width = 0.25x)"),
        (block_h, (15, 15, 16), (250, 248, 245), (152, 143, 134), "DARK FEED  #0F0F10  (300px width = 0.25x)"),
    ]

    for y0, bg_rgb, fg_rgb, mut_rgb, label in panels:
        draw.rectangle([0, y0, block_w, y0 + block_h], fill=bg_rgb)
        draw.text((pad, y0 + 18), label, fill=fg_rgb, font=f_hdr)
        for idx, (rel, thumb) in enumerate(thumbs):
            r, c = divmod(idx, cols)
            x = pad + c * (tw + gap_x)
            y = y0 + title_h + pad // 2 + r * (th + gap_y)
            sheet.paste(_round_corners(thumb, 10, bg_rgb), (x, y))
            draw.text((x + 2, y + th + 6), rel.replace(".jpg", ""), fill=mut_rgb, font=f_cap)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out_path, format="JPEG", quality=92, subsampling=0, optimize=True)
    print(f"Saved 300px feed sheet: {out_path} ({sheet.size})")


def main() -> None:
    parser = argparse.ArgumentParser(description="Build Sunbeam 1200x630 Open Graph images.")
    parser.add_argument("--only", nargs="+", help="Render only specific relative paths (e.g. en/home.jpg)")
    parser.add_argument(
        "--contact-sheets",
        type=pathlib.Path,
        help="Optional directory to output sheet_zh_all.jpg, sheet_en_all.jpg, and feed_300px_sample.jpg",
    )
    parser.add_argument(
        "--sheets-only",
        action="store_true",
        help="Skip rendering images and only regenerate contact sheets from existing JPGs",
    )
    args = parser.parse_args()

    if not args.sheets_only:
        jobs = build_jobs(args.only)
        render_all(jobs)

    if args.contact_sheets:
        build_lang_contact_sheet("zh", args.contact_sheets / "sheet_zh_all.jpg")
        build_lang_contact_sheet("en", args.contact_sheets / "sheet_en_all.jpg")
        build_feed_300px_sheet(args.contact_sheets / "feed_300px_sample.jpg")


if __name__ == "__main__":
    main()
