#!/usr/bin/env python3
"""
Generate 1200x630 Sunbeam Open Graph images for every page level in apps/docs.

Usage:
  python3 apps/docs/scripts/build-og.py --sample   # render representative cards to scratch/
  python3 apps/docs/scripts/build-og.py --only zh/avatars.jpg en/avatars.jpg
  python3 apps/docs/scripts/build-og.py            # render all 136 cards into apps/docs/public/og/

Design rules:
  - Uses Sunbeam warm paper (#faf8f5), warm ink (#14110f), single yellow (#ffcc00),
    real Fraunces / IBM Plex Sans / JetBrains Mono web fonts (from .next/static/media
    when present) with local Noto Serif/Sans/Mono CJK SC fallback.
  - Uses real Living-ASCII backdrop posters, real Sunbeam icon SVGs, and real avatar portraits.
  - Zero colored edge strips, zero vertical left indicator bars, zero box-in-box slop.
  - Renders at 2x scale in headless Chromium, downsamples with Lanczos to crisp 1200x630 JPEG.
"""

from __future__ import annotations

import argparse
import base64
import html
import io
import json
import pathlib
import re
import subprocess
import sys
from typing import Dict, List, Optional, Tuple

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[3]
DOCS = ROOT / "apps/docs"
CONTENT = DOCS / "content/docs"
POSTERS = ROOT / "packages/web/assets/backdrops-ascii/posters"
ICON_MODULES = ROOT / "packages/icons/dist"
AVATAR_IMAGES = ROOT / "packages/avatars/images"
AVATAR_NAMES = ["mina", "otis", "iris", "ren", "aya", "jun", "lou", "sol"]
AVATAR_GIT_REFS = (
    "origin/feat/sunbeam-avatar-studies",
    "FETCH_HEAD",
    "d5888396013e59c439a89df168c9836451acf002",
)
OUT_DIR = DOCS / "public/og"
SITE_DOMAIN = "design.astrafoundry.si"

W, H = 1200, 630
JPEG_QUALITY = 90

# Read real icon/category counts from packages/icons/dist/_catalog.js
def get_icon_counts() -> Tuple[int, int]:
    out = subprocess.check_output(
        [
            "node",
            "-e",
            'import("./packages/icons/dist/_catalog.js").then(m=>console.log(m.items.length+","+m.categories.length))',
        ],
        cwd=ROOT,
        text=True,
    ).strip()
    icons, cats = out.split(",")
    return int(icons), int(cats)


def load_poster_b64(filename: str) -> str:
    data = (POSTERS / filename).read_bytes()
    return "data:image/jpeg;base64," + base64.b64encode(data).decode("ascii")


def load_avatar_b64(name: str) -> str:
    disk_path = AVATAR_IMAGES / f"{name}.webp"
    if disk_path.exists():
        data = disk_path.read_bytes()
    else:
        data = None
        for ref in AVATAR_GIT_REFS:
            proc = subprocess.run(
                ["git", "show", f"{ref}:packages/avatars/images/{name}.webp"],
                cwd=ROOT,
                stdout=subprocess.PIPE,
                stderr=subprocess.DEVNULL,
            )
            if proc.returncode == 0 and proc.stdout:
                data = proc.stdout
                break
        if data is None:
            raise RuntimeError(
                f"Could not load avatar portrait {name}.webp from {disk_path} or git refs {AVATAR_GIT_REFS}"
            )
    return "data:image/webp;base64," + base64.b64encode(data).decode("ascii")


def load_icon_svg(name: str, size: int = 34) -> str:
    raw = (ICON_MODULES / f"{name}.js").read_text(encoding="utf-8")
    m = re.search(r'createIcon\([^,]+,"(<svg.*?</svg>)"', raw)
    if not m:
        raise RuntimeError(f"Could not extract SVG from {name}.js")
    svg = m.group(1).replace('\\"', '"')
    svg = re.sub(r'width="\d+"', f'width="{size}"', svg, count=1)
    svg = re.sub(r'height="\d+"', f'height="{size}"', svg, count=1)
    return svg


def load_font_css() -> str:
    """Embed preloaded Latin woff2 fonts from apps/docs/.next/static/media if built."""
    css_dir = DOCS / ".next/static/css"
    media_dir = DOCS / ".next/static/media"
    if not css_dir.exists() or not media_dir.exists():
        return ""
    found: Dict[str, Tuple[str, str]] = {}
    targets = {
        "Fraunces": "100 900",
        "IBM Plex Sans": "100 900",
        "JetBrains Mono": "100 800",
    }
    for css_file in css_dir.glob("*.css"):
        txt = css_file.read_text(encoding="utf-8", errors="ignore")
        for m in re.finditer(r"@font-face\{([^}]+)\}", txt):
            blk = m.group(1)
            fam_m = re.search(r"font-family:([^;]+)", blk)
            url_m = re.search(r"src:url\(/_next/static/media/([^)]+\.p\.woff2)\)", blk)
            if not fam_m or not url_m:
                continue
            fam = fam_m.group(1).strip().strip("\"'")
            if fam in targets and fam not in found:
                f = media_dir / url_m.group(1)
                if f.exists():
                    found[fam] = (f.name, targets[fam])
    rules = []
    for fam, (fname, wt) in found.items():
        b64 = base64.b64encode((media_dir / fname).read_bytes()).decode("ascii")
        rules.append(
            f'@font-face{{font-family:"{fam}";font-style:normal;font-weight:{wt};font-display:block;'
            f'src:url("data:font/woff2;base64,{b64}") format("woff2");}}'
        )
    return "\n".join(rules)


def parse_frontmatter(path: pathlib.Path) -> Tuple[str, str, str]:
    txt = path.read_text(encoding="utf-8")
    m = re.match(r"---\n(.*?)\n---", txt, re.S)
    if not m:
        return "", "", txt
    fm = m.group(1)
    t = re.search(r'^title:\s*"?(.*?)"?\s*$', fm, re.M)
    d = re.search(r'^description:\s*"?(.*?)"?\s*$', fm, re.M)
    return (
        (t.group(1).strip() if t else ""),
        (d.group(1).strip() if d else ""),
        txt[m.end() :],
    )


def extract_import_line(slug: str, body: str) -> str:
    if slug == "beui":
        return 'from "@astrafoundry/design/beui/*"'
    if slug in ("calendar", "date-picker"):
        sym = "Calendar" if slug == "calendar" else "DatePicker"
        return f'import {{ {sym} }} from "@astrafoundry/design/ui/calendar"'
    m = re.search(r'import\s*\{([^}]+)\}\s*from\s*"@astrafoundry/design/ui"', body)
    if not m:
        return 'from "@astrafoundry/design/ui"'
    parts = [p.strip() for p in re.sub(r"\s+", " ", m.group(1)).split(",") if p.strip()]
    picked = parts[0]
    if len(parts) > 1 and len(picked) + len(parts[1]) < 24:
        picked = f"{picked}, {parts[1]}"
    return f'import {{ {picked} }} from "@astrafoundry/design/ui"'


def parse_meta_groups(path: pathlib.Path) -> Tuple[List[str], Dict[str, str]]:
    data = json.loads(path.read_text(encoding="utf-8"))
    pages = data.get("pages", [])
    order: List[str] = []
    groups: Dict[str, str] = {}
    current = ""
    for entry in pages:
        gm = re.match(r"^---(.+)---$", entry)
        if gm:
            current = gm.group(1).strip()
            continue
        order.append(entry)
        if current:
            groups[entry] = current
    return order, groups


# Base CSS shared across all OG templates
BASE_CSS = """
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body {
  width: 1200px;
  height: 630px;
  overflow: hidden;
  background: #faf8f5;
  color: #14110f;
  font-family: "IBM Plex Sans", "Noto Sans CJK SC", -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
p {
  text-wrap: balance;
}
.canvas {
  position: relative;
  width: 1200px;
  height: 630px;
  overflow: hidden;
  background: #faf8f5;
}
.dot-grid {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(20, 17, 15, 0.085) 1px, transparent 1px);
  background-size: 24px 24px;
  pointer-events: none;
}
.paper-frame {
  position: relative;
  width: 100%;
  height: 100%;
  padding: 52px 68px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.topbar {
  position: absolute;
  top: 46px;
  left: 68px;
  right: 68px;
  display: flex;
  align-items: center;
}
.brand-name {
  font-family: "Fraunces", "Noto Serif CJK SC", serif;
  font-size: 25px;
  font-weight: 400;
  letter-spacing: -0.02em;
  color: #14110f;
}
.eyebrow-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: "JetBrains Mono", "Noto Sans Mono CJK SC", monospace;
  font-size: 14px;
  letter-spacing: 0.04em;
  color: #5c554c;
  background: rgba(239, 234, 226, 0.9);
  border: 1px solid #e0d9ce;
  border-radius: 999px;
  padding: 6px 14px;
}
.mono {
  font-family: "JetBrains Mono", "Noto Sans Mono CJK SC", monospace;
}
.display {
  font-family: "Fraunces", "Noto Serif CJK SC", Georgia, serif;
  font-weight: 400;
  letter-spacing: -0.028em;
  line-height: 1.04;
  color: #14110f;
}
.raised-panel {
  background: linear-gradient(180deg, #ffffff 0%, #fcfbf9 100%);
  border: 1px solid rgba(20, 17, 15, 0.08);
  border-radius: 26px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.95),
    0 24px 48px -18px rgba(20, 17, 15, 0.28),
    0 6px 16px -6px rgba(20, 17, 15, 0.14);
}
.raised-card {
  background: linear-gradient(180deg, #ffffff 0%, #faf8f5 100%);
  border: 1px solid rgba(20, 17, 15, 0.09);
  border-radius: 20px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.95),
    0 10px 24px -10px rgba(20, 17, 15, 0.16),
    0 2px 6px rgba(20, 17, 15, 0.07);
}
.flat-card {
  background: #f5f1ea;
  border: 1px solid #ded8ce;
  border-radius: 20px;
}
.bottombar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 20px;
  border-top: 1px solid #e4ddd3;
  font-size: 16px;
  color: #6b655c;
}
.import-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  background: #f1ece3;
  border: 1px solid #ded8ce;
  border-radius: 10px;
  font-family: "JetBrains Mono", "Noto Sans Mono CJK SC", monospace;
  font-size: 14px;
  color: #2b2621;
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.poster-stage {
  position: relative;
  width: 392px;
  height: 416px;
  border-radius: 26px;
  overflow: hidden;
  border: 1px solid rgba(20, 17, 15, 0.09);
  box-shadow: 0 2px 8px rgba(20, 17, 15, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 28px;
  flex-shrink: 0;
}
.poster-stage img.bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.poster-stage .scrim {
  position: absolute;
  inset: 0;
  background: rgba(16, 13, 10, 0.22);
}
.poster-inner {
  position: relative;
  width: 100%;
  z-index: 2;
}
.status-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 999px;
  flex-shrink: 0;
}
.seg {
  display: flex;
  padding: 4px;
  border-radius: 999px;
  background: #ece7df;
  box-shadow: inset 0 1px 2px rgba(20, 17, 15, 0.08);
  font-size: 14px;
}
.seg span {
  flex: 1;
  text-align: center;
  padding: 7px 10px;
  border-radius: 999px;
  color: #6b655c;
  font-weight: 500;
}
.seg span.active {
  background: #ffffff;
  color: #14110f;
  box-shadow: 0 1px 3px rgba(20, 17, 15, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.9);
}
.switch-on {
  width: 40px;
  height: 22px;
  border-radius: 999px;
  background: #14110f;
  padding: 2px;
  display: flex;
  justify-content: flex-end;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.25);
}
.switch-off {
  width: 40px;
  height: 22px;
  border-radius: 999px;
  background: #dfd9cf;
  padding: 2px;
  display: flex;
  justify-content: flex-start;
  box-shadow: inset 0 1px 2px rgba(20, 17, 15, 0.1);
}
.switch-knob {
  width: 18px;
  height: 18px;
  border-radius: 999px;
  background: #ffffff;
  box-shadow: 0 1px 2px rgba(20, 17, 15, 0.22);
}
.bar-track {
  position: relative;
  height: 6px;
  border-radius: 999px;
  background: #e6e0d6;
  box-shadow: inset 0 1px 1px rgba(20, 17, 15, 0.08);
}
.bar-fill {
  height: 100%;
  border-radius: 999px;
  background: #14110f;
}
.kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 28px;
  height: 28px;
  padding: 0 8px;
  border-radius: 8px;
  background: linear-gradient(180deg, #ffffff 0%, #f4f0ea 100%);
  border: 1px solid #d9d2c7;
  box-shadow: 0 1px 0 rgba(20, 17, 15, 0.08), inset 0 1px 0 #fff;
  font-family: "IBM Plex Sans", "DejaVu Sans", "Noto Sans CJK SC", sans-serif;
  font-size: 14px;
  line-height: 1;
  color: #3a342e;
}
"""


def brand_header(_right_label: str = "") -> str:
    return """
    <div class="topbar">
      <span class="brand-name">Sunbeam</span>
    </div>"""


def wrap_doc(font_css: str, body_html: str) -> str:
    return f"""<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
{font_css}
{BASE_CSS}
</style>
</head>
<body>
{body_html}
</body>
</html>"""


def render_home(font_css: str, lang: str, poster_b64: str, comp_count: int, icon_count: int) -> str:
    stats = (
        f"{comp_count} 组件 · {icon_count:,} 图标"
        if lang == "zh"
        else f"{comp_count} components · {icon_count:,} icons"
    )
    env_label = "部署环境" if lang == "zh" else "Environment"
    status_label = "已就绪" if lang == "zh" else "Ready"
    segs = ("预览", "预发", "生产") if lang == "zh" else ("Preview", "Staging", "Prod")
    row1 = "异常回滚" if lang == "zh" else "Auto rollback"
    row2 = "实时日志" if lang == "zh" else "Live logs"
    prog_label = "发布进度" if lang == "zh" else "Rollout"

    body = f"""
    <div class="canvas" style="background:#110e0b;">
      <img src="{poster_b64}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" />
      <div style="position:absolute;inset:0;background:linear-gradient(95deg,rgba(14,11,9,0.78) 0%,rgba(14,11,9,0.56) 50%,rgba(14,11,9,0.24) 100%);"></div>
      <div style="position:relative;z-index:2;width:100%;height:100%;padding:56px 68px;display:flex;align-items:center;justify-content:space-between;gap:56px;">
        <div style="flex:1;max-width:560px;display:flex;flex-direction:column;">
          <h1 class="display" style="font-size:138px;color:#faf8f5;letter-spacing:-0.036em;line-height:0.95;">Sunbeam</h1>
        </div>

        <div class="raised-panel" style="width:416px;padding:28px;display:flex;flex-direction:column;gap:22px;flex-shrink:0;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <span style="font-size:17px;font-weight:600;color:#14110f;">{env_label}</span>
            <span style="display:inline-flex;align-items:center;gap:7px;padding:5px 11px;border-radius:999px;background:#efeae2;font-size:13px;color:#3d3730;">
              <span class="status-dot" style="background:#2d8a4e;"></span>
              {status_label}
            </span>
          </div>
          <div class="seg">
            <span>{segs[0]}</span>
            <span>{segs[1]}</span>
            <span class="active">{segs[2]}</span>
          </div>
          <div style="height:1px;background:#e6e0d6;"></div>
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div style="display:flex;align-items:center;justify-content:space-between;font-size:15px;color:#2b2621;">
              <span>{row1}</span>
              <div class="switch-off"><div class="switch-knob"></div></div>
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;font-size:15px;color:#2b2621;">
              <span>{row2}</span>
              <div class="switch-on"><div class="switch-knob"></div></div>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;justify-content:space-between;font-size:14px;color:#6b655c;">
              <span>{prog_label}</span>
              <span class="mono" style="color:#14110f;">72%</span>
            </div>
            <div class="bar-track">
              <div class="bar-fill" style="width:72%;"></div>
            </div>
          </div>
        </div>
      </div>
    </div>"""
    return wrap_doc(font_css, body)


def render_icons(font_css: str, lang: str, icon_count: int, cat_count: int, svgs: List[Tuple[str, str]]) -> str:
    pill = "图标库" if lang == "zh" else "ICON LIBRARY"
    title = "图标" if lang == "zh" else "Icons"
    sub = (
        f"{icon_count:,} 个图标 · {cat_count} 个分类"
        if lang == "zh"
        else f"{icon_count:,} icons · {cat_count} categories"
    )
    spec = "16px 网格 · 1.25 线宽" if lang == "zh" else "16px grid · 1.25 stroke weight"
    note = (
        "单色线性图标，支持按需导入与动效预览。"
        if lang == "zh"
        else "Monochrome stroke icons with tree-shakeable imports and motion previews."
    )
    tiles = []
    for idx, (name, svg) in enumerate(svgs):
        is_focus = idx == 1  # globe lifted cleanly
        if is_focus:
            style = (
                "background:#ffffff;border:1px solid rgba(20,17,15,0.09);"
                "box-shadow:inset 0 1px 0 #fff,0 12px 28px -10px rgba(20,17,15,0.22),0 3px 8px rgba(20,17,15,0.08);"
                "color:#14110f;"
            )
        else:
            style = "background:#efeae2;border:1px solid rgba(20,17,15,0.05);color:#2b2621;"
        tiles.append(
            f'<div style="height:106px;border-radius:20px;display:flex;align-items:center;justify-content:center;{style}">{svg}</div>'
        )
    body = f"""
    <div class="canvas">
      <div class="dot-grid"></div>
      <div class="paper-frame">
        {brand_header(pill)}
        <div style="display:flex;align-items:center;justify-content:space-between;gap:56px;margin-top:24px;">
          <div style="flex:1;max-width:560px;display:flex;flex-direction:column;gap:20px;">
            <h1 class="display" style="font-size:122px;letter-spacing:-0.032em;">{title}</h1>
            <span class="mono" style="font-size:18px;color:#6b655c;">{html.escape(sub)}</span>
          </div>

          <div style="width:456px;display:grid;grid-template-columns:repeat(4,1fr);gap:14px;flex-shrink:0;">
            {''.join(tiles)}
          </div>
        </div>
      </div>
    </div>"""
    return wrap_doc(font_css, body)


def render_avatars(font_css: str, lang: str, avatar_imgs: List[Tuple[str, str]]) -> str:
    title = "头像" if lang == "zh" else "Avatars"
    sub = "20 项特征 · 8 套配色" if lang == "zh" else "20 traits · 8 palettes"
    title_size = "122px" if lang == "zh" else "108px"
    tiles = [
        (
            '<div style="width:128px;height:128px;border-radius:999px;overflow:hidden;'
            'border:1px solid rgba(20,17,15,0.08);'
            'box-shadow:0 10px 24px -12px rgba(20,17,15,0.24),0 2px 6px rgba(20,17,15,0.07);'
            'background:#efeae2;">'
            f'<img src="{src}" style="width:100%;height:100%;object-fit:cover;display:block;" />'
            '</div>'
        )
        for _name, src in avatar_imgs
    ]
    body = f"""
    <div class="canvas">
      <div class="dot-grid"></div>
      <div class="paper-frame">
        {brand_header()}
        <div style="display:flex;align-items:center;justify-content:space-between;gap:56px;margin-top:24px;">
          <div style="flex:1;max-width:448px;display:flex;flex-direction:column;gap:20px;">
            <h1 class="display" style="font-size:{title_size};letter-spacing:-0.032em;white-space:nowrap;">{title}</h1>
            <span class="mono" style="font-size:18px;color:#6b655c;">{html.escape(sub)}</span>
          </div>

          <div style="width:560px;display:grid;grid-template-columns:repeat(4,128px);gap:16px;flex-shrink:0;">
            {''.join(tiles)}
          </div>
        </div>
      </div>
    </div>"""
    return wrap_doc(font_css, body)


def render_docs_index(font_css: str, lang: str, title: str, desc: str, poster_b64: str) -> str:
    pill = "文档" if lang == "zh" else "DOCUMENTATION"
    rows = (
        [("Base UI", "无障碍交互原语", "#2d8a4e"), ("材质规范", "平面与浮起分层", "#ffcc00"), ("动效系统", "120ms 内响应", "#2463c7")]
        if lang == "zh"
        else [("Base UI", "Accessible primitives", "#2d8a4e"), ("Materials", "Flat and raised layers", "#ffcc00"), ("Motion", "120ms press response", "#2463c7")]
    )
    rows_html = "".join(
        f"""
        <div style="display:flex;align-items:center;justify-content:space-between;padding:15px 0;border-bottom:1px solid #eae4da;">
          <div style="display:flex;align-items:center;gap:12px;">
            <span class="status-dot" style="background:{dot};"></span>
            <span style="font-size:16px;font-weight:600;color:#14110f;">{html.escape(a)}</span>
          </div>
          <span style="font-size:14px;color:#6b655c;">{html.escape(b)}</span>
        </div>"""
        for a, b, dot in rows
    )
    body = f"""
    <div class="canvas">
      <div class="dot-grid"></div>
      <div class="paper-frame">
        {brand_header(pill)}
        <div style="display:flex;align-items:center;justify-content:space-between;gap:56px;margin-top:24px;">
          <div style="flex:1;max-width:600px;display:flex;flex-direction:column;gap:28px;">
            <h1 class="display" style="font-size:112px;letter-spacing:-0.032em;">{html.escape(title)}</h1>
            <div>
              <span class="import-chip">$ pnpm add @astrafoundry/design</span>
            </div>
          </div>
          <div class="poster-stage">
            <img class="bg" src="{poster_b64}" />
            <div class="scrim"></div>
            <div class="poster-inner">
              <div class="raised-panel" style="padding:10px 24px;">
                {rows_html.replace('border-bottom:1px solid #eae4da;">', 'border-bottom:1px solid #eae4da;">', 2).rsplit('border-bottom:1px solid #eae4da;', 1)[0] + 'border-bottom:none;' + rows_html.rsplit('border-bottom:1px solid #eae4da;', 1)[1]}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>"""
    return wrap_doc(font_css, body)


def foundation_specimen(slug: str, lang: str, posters: Dict[str, str]) -> str:
    if slug == "color":
        swatches = [
            ("#faf8f5", "#ded8ce", "ink-50"),
            ("#ece6dc", "#d6cec1", "ink-100"),
            ("#70685d", "transparent", "ink-500"),
            ("#14110f", "transparent", "ink-900"),
        ]
        sw_html = "".join(
            f"""<div style="display:flex;flex-direction:column;gap:8px;align-items:center;">
              <div style="width:68px;height:142px;border-radius:16px;background:{bg};border:1px solid {bd};"></div>
              <span class="mono" style="font-size:12px;color:#6b655c;">{lbl}</span>
            </div>"""
            for bg, bd, lbl in swatches
        )
        return f"""
        <div style="width:392px;height:416px;padding:34px 32px;display:flex;flex-direction:column;justify-content:space-between;" class="flat-card">
          <div style="display:flex;gap:14px;justify-content:center;">{sw_html}</div>
          <div class="raised-card" style="padding:18px 22px;display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:10px;">
              <span style="width:28px;height:28px;border-radius:999px;background:#ffcc00;border:1px solid rgba(20,17,15,0.08);"></span>
              <span class="mono" style="font-size:14px;color:#14110f;">--primary</span>
            </div>
            <div style="display:flex;gap:10px;">
              <span class="status-dot" style="width:12px;height:12px;background:#2d8a4e;"></span>
              <span class="status-dot" style="width:12px;height:12px;background:#cf3a24;"></span>
              <span class="status-dot" style="width:12px;height:12px;background:#2463c7;"></span>
            </div>
          </div>
        </div>"""

    if slug == "typography":
        return f"""
        <div style="width:392px;height:416px;padding:36px;display:flex;flex-direction:column;justify-content:space-between;" class="raised-card">
          <div>
            <span class="mono" style="font-size:13px;color:#6b655c;">Fraunces · Display</span>
            <div class="display" style="font-size:136px;line-height:0.95;margin-top:8px;">Aa</div>
          </div>
          <div style="border-top:1px solid #e6e0d6;padding-top:18px;display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;justify-content:space-between;align-items:baseline;">
              <span style="font-size:18px;font-weight:500;color:#14110f;">IBM Plex Sans</span>
              <span class="mono" style="font-size:13px;color:#6b655c;">Body / UI</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:baseline;">
              <span class="mono" style="font-size:16px;color:#3a342e;">JetBrains Mono</span>
              <span class="mono" style="font-size:13px;color:#6b655c;">0123456789</span>
            </div>
          </div>
        </div>"""

    if slug == "material":
        flat_lbl = "平面" if lang == "zh" else "Flat"
        raised_lbl = "浮起" if lang == "zh" else "Raised"
        btn_lbl = "操作" if lang == "zh" else "Action"
        return f"""
        <div style="width:416px;height:416px;display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:center;">
          <div class="flat-card" style="height:268px;padding:22px;display:flex;flex-direction:column;justify-content:space-between;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:15px;font-weight:600;color:#3f3932;">{flat_lbl}</span>
              <span class="status-dot" style="background:#8a8277;"></span>
            </div>
            <div style="display:flex;flex-direction:column;gap:14px;">
              <div class="switch-off"><div class="switch-knob"></div></div>
              <div class="bar-track"><div class="bar-fill" style="width:44%;background:#70685d;"></div></div>
            </div>
            <div style="padding:10px;border-radius:999px;background:#e8e2d8;text-align:center;font-size:14px;color:#2b2621;">{btn_lbl}</div>
          </div>
          <div class="raised-card" style="height:268px;padding:22px;display:flex;flex-direction:column;justify-content:space-between;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:15px;font-weight:600;color:#14110f;">{raised_lbl}</span>
              <span class="status-dot" style="background:#2d8a4e;"></span>
            </div>
            <div style="display:flex;flex-direction:column;gap:14px;">
              <div class="switch-on"><div class="switch-knob"></div></div>
              <div class="bar-track"><div class="bar-fill" style="width:78%;"></div></div>
            </div>
            <div style="padding:10px;border-radius:999px;background:#ffffff;border:1px solid rgba(20,17,15,0.09);box-shadow:0 2px 6px rgba(20,17,15,0.1);text-align:center;font-size:14px;color:#14110f;">{btn_lbl}</div>
          </div>
        </div>"""

    if slug == "shape":
        return """
        <div class="flat-card" style="width:392px;height:416px;padding:34px;display:flex;align-items:center;justify-content:center;">
          <div style="width:100%;height:100%;border-radius:42px;border:1.5px solid #cbc2b5;background:#faf8f5;padding:28px;display:flex;align-items:center;justify-content:center;">
            <div style="width:100%;height:100%;border-radius:28px;border:1.5px solid #a89f92;background:#f3eee6;padding:28px;display:flex;align-items:center;justify-content:center;">
              <div class="raised-card" style="width:100%;height:100%;border-radius:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;">
                <span class="mono" style="font-size:18px;color:#14110f;">r − p</span>
                <span class="mono" style="font-size:13px;color:#6b655c;">4px grid · 1px line</span>
              </div>
            </div>
          </div>
        </div>"""

    if slug == "motion":
        return """
        <div class="raised-card" style="width:392px;height:416px;padding:32px;display:flex;flex-direction:column;justify-content:space-between;">
          <div style="display:flex;justify-content:space-between;font-size:14px;color:#6b655c;">
            <span class="mono">--ease-out</span>
            <span class="mono" style="color:#14110f;">120ms</span>
          </div>
          <svg viewBox="0 0 320 220" style="width:100%;height:230px;overflow:visible;">
            <line x1="20" y1="200" x2="300" y2="200" stroke="#e4ddd3" stroke-width="1.5" />
            <line x1="20" y1="20" x2="20" y2="200" stroke="#e4ddd3" stroke-width="1.5" />
            <line x1="20" y1="200" x2="300" y2="20" stroke="#e4ddd3" stroke-width="1.2" stroke-dasharray="5 5" />
            <path d="M 20 200 C 55 40, 120 20, 300 20" fill="none" stroke="#14110f" stroke-width="3.5" stroke-linecap="round" />
            <circle cx="20" cy="200" r="6" fill="#14110f" />
            <circle cx="300" cy="20" r="7" fill="#ffcc00" stroke="#14110f" stroke-width="2" />
          </svg>
          <div style="display:flex;gap:10px;">
            <span class="import-chip" style="font-size:13px;">press 120ms</span>
            <span class="import-chip" style="font-size:13px;">popup 160ms</span>
          </div>
        </div>"""

    if slug == "photographs":
        return f"""
        <div class="poster-stage" style="padding:20px;">
          <img class="bg" src="{posters['sunlit-canopy-poster.jpg']}" />
          <div class="scrim" style="background:rgba(16,13,10,0.12);"></div>
          <div style="position:relative;z-index:2;align-self:flex-end;width:100%;">
            <div class="raised-card" style="padding:16px 20px;display:flex;align-items:center;justify-content:space-between;">
              <span class="mono" style="font-size:13px;color:#14110f;">living-ascii · 16fps</span>
              <span style="display:inline-flex;align-items:center;gap:6px;font-size:13px;color:#5c554c;">
                <span class="status-dot" style="background:#2d8a4e;"></span>loop
              </span>
            </div>
          </div>
        </div>"""

    if slug == "copy":
        good = "保存" if lang == "zh" else "Save"
        bad = "点击此处立即保存您的更改" if lang == "zh" else "Click here to save your changes now"
        lbl_ok = "这样做" if lang == "zh" else "Do"
        lbl_no = "不要这样" if lang == "zh" else "Don't"
        return f"""
        <div style="width:392px;height:416px;display:flex;flex-direction:column;justify-content:center;gap:18px;">
          <div class="raised-card" style="padding:26px 28px;display:flex;flex-direction:column;gap:10px;">
            <span class="mono" style="font-size:12px;color:#2d8a4e;letter-spacing:0.04em;">{lbl_ok}</span>
            <span class="display" style="font-size:44px;color:#14110f;">{good}</span>
          </div>
          <div class="flat-card" style="padding:24px 28px;display:flex;flex-direction:column;gap:10px;">
            <span class="mono" style="font-size:12px;color:#cf3a24;letter-spacing:0.04em;">{lbl_no}</span>
            <span style="font-size:20px;color:#7a7267;text-decoration:line-through;text-decoration-color:#b8afa2;">{bad}</span>
          </div>
        </div>"""

    if slug == "agents":
        return """
        <div style="width:392px;height:416px;border-radius:26px;background:#110f0d;border:1px solid #2a2520;padding:30px;display:flex;flex-direction:column;justify-content:space-between;color:#faf8f5;box-shadow:0 24px 48px -20px rgba(20,17,15,0.4);">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="mono" style="font-size:13px;color:#b8b0a4;">SPECIFICATION</span>
            <span class="status-dot" style="background:#ffcc00;"></span>
          </div>
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div style="padding:16px 18px;border-radius:14px;background:#1c1814;border:1px solid #2d2721;">
              <div class="mono" style="font-size:16px;color:#faf8f5;">DESIGN.md</div>
              <div style="font-size:13px;color:#9e9589;margin-top:4px;">Tokens, contrast pairs, recipes</div>
            </div>
            <div style="padding:16px 18px;border-radius:14px;background:#1c1814;border:1px solid #2d2721;">
              <div class="mono" style="font-size:16px;color:#faf8f5;">SKILL.md</div>
              <div style="font-size:13px;color:#9e9589;margin-top:4px;">Layout, materials, motion rules</div>
            </div>
          </div>
          <div class="mono" style="font-size:13px;color:#9e9589;">$ npx skills add AstraFoundry/design</div>
        </div>"""

    # language (default)
    pill_txt = "清晰 · 迅速 · 精确" if lang == "zh" else "Clear · Quick · Precise"
    return f"""
    <div class="poster-stage">
      <img class="bg" src="{posters['rose-drift-poster.jpg']}" />
      <div class="scrim"></div>
      <div class="poster-inner">
        <div class="raised-panel" style="padding:26px;display:flex;flex-direction:column;gap:18px;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <span style="width:14px;height:14px;border-radius:999px;background:#ffcc00;"></span>
            <span class="mono" style="font-size:13px;color:#6b655c;">Sunbeam</span>
          </div>
          <div style="font-size:21px;font-weight:600;color:#14110f;">{pill_txt}</div>
          <div class="seg">
            <span>{"平面" if lang == "zh" else "Flat"}</span>
            <span class="active">{"浮起" if lang == "zh" else "Raised"}</span>
          </div>
        </div>
      </div>
    </div>"""


def render_foundation(
    font_css: str,
    lang: str,
    slug: str,
    idx: int,
    total: int,
    title: str,
    desc: str,
    posters: Dict[str, str],
) -> str:
    title_size = 112 if len(title) <= 6 else (88 if len(title) <= 10 else (70 if len(title) <= 14 else 58))
    body = f"""
    <div class="canvas">
      <div class="dot-grid"></div>
      <div class="paper-frame">
        {brand_header()}
        <div style="display:flex;align-items:center;justify-content:space-between;gap:52px;margin-top:24px;">
          <div style="flex:1;max-width:590px;display:flex;flex-direction:column;">
            <h1 class="display" style="font-size:{title_size}px;letter-spacing:-0.032em;line-height:1.05;">{html.escape(title)}</h1>
          </div>
          {foundation_specimen(slug, lang, posters)}
        </div>
      </div>
    </div>"""
    return wrap_doc(font_css, body)


GROUP_POSTERS = {
    "Actions": "pink-gladiolus-poster.jpg",
    "操作": "pink-gladiolus-poster.jpg",
    "Forms": "wildflower-meadow-poster.jpg",
    "表单": "wildflower-meadow-poster.jpg",
    "Overlays": "night-pines-poster.jpg",
    "浮层": "night-pines-poster.jpg",
    "Navigation": "ocean-reed-poster.jpg",
    "导航": "ocean-reed-poster.jpg",
    "Display": "sunlit-canopy-poster.jpg",
    "展示": "sunlit-canopy-poster.jpg",
}


def component_specimen(group: str, lang: str, poster_b64: str) -> str:
    g = group
    if g in ("Actions", "操作"):
        p_lbl = "确认" if lang == "zh" else "Confirm"
        s_lbl = "导出" if lang == "zh" else "Export"
        inner = f"""
        <div class="raised-panel" style="padding:26px;display:flex;flex-direction:column;gap:20px;">
          <div style="display:flex;gap:12px;">
            <div style="flex:1;padding:12px 16px;border-radius:999px;background:#ffcc00;color:#14110f;font-size:15px;font-weight:600;text-align:center;">{p_lbl}</div>
            <div style="flex:1;padding:12px 16px;border-radius:999px;background:#ffffff;border:1px solid #d9d2c7;color:#14110f;font-size:15px;font-weight:500;text-align:center;">{s_lbl}</div>
          </div>
          <div class="seg">
            <span>{"日" if lang == "zh" else "Day"}</span>
            <span class="active">{"周" if lang == "zh" else "Week"}</span>
            <span>{"月" if lang == "zh" else "Month"}</span>
          </div>
          <div style="display:flex;align-items:center;justify-content:center;gap:8px;padding-top:4px;">
            <span class="kbd">⌘</span><span class="kbd">K</span><span class="kbd">↵</span>
          </div>
        </div>"""
    elif g in ("Forms", "表单"):
        lbl = "名称" if lang == "zh" else "Project name"
        val = "sunbeam-web"
        tog = "自动发布" if lang == "zh" else "Auto deploy"
        inner = f"""
        <div class="raised-panel" style="padding:26px;display:flex;flex-direction:column;gap:18px;">
          <div style="display:flex;flex-direction:column;gap:7px;">
            <span style="font-size:13px;font-weight:500;color:#4d463e;">{lbl}</span>
            <div style="padding:11px 14px;border-radius:12px;background:#f3eee6;border:1px solid #d9d2c7;font-size:15px;color:#14110f;" class="mono">{val}</div>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;font-size:15px;color:#2b2621;">
            <span>{tog}</span>
            <div class="switch-on"><div class="switch-knob"></div></div>
          </div>
          <div class="bar-track" style="margin-top:4px;">
            <div class="bar-fill" style="width:66%;"></div>
            <div style="position:absolute;top:50%;left:66%;transform:translate(-50%,-50%);width:16px;height:16px;border-radius:999px;background:#fff;border:1px solid rgba(20,17,15,0.16);box-shadow:0 1px 3px rgba(20,17,15,0.2);"></div>
          </div>
        </div>"""
    elif g in ("Overlays", "浮层"):
        q = "sun"
        r1 = "发布组件" if lang == "zh" else "Publish package"
        r2 = "查看图标" if lang == "zh" else "Browse icons"
        r3 = "切换主题" if lang == "zh" else "Toggle theme"
        inner = f"""
        <div class="raised-panel" style="padding:10px;display:flex;flex-direction:column;gap:4px;">
          <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid #ece6dc;">
            <span class="mono" style="font-size:15px;color:#14110f;">{q}</span>
            <span class="kbd" style="height:24px;font-size:11px;">⌘K</span>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-radius:12px;background:#efeae2;font-size:15px;color:#14110f;font-weight:500;">
            <span>{r1}</span><span class="status-dot" style="background:#2d8a4e;"></span>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;font-size:15px;color:#6b655c;">
            <span>{r2}</span><span class="status-dot" style="background:#2463c7;"></span>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;font-size:15px;color:#6b655c;">
            <span>{r3}</span><span class="status-dot" style="background:#8a8277;"></span>
          </div>
        </div>"""
    elif g in ("Navigation", "导航"):
        items = ("概览", "组件", "规范") if lang == "zh" else ("Overview", "Components", "Rules")
        crumbs = ("文档", "组件") if lang == "zh" else ("Docs", "Components")
        inner = f"""
        <div class="raised-panel" style="padding:24px;display:flex;flex-direction:column;gap:18px;">
          <div style="font-size:13px;color:#6b655c;display:flex;gap:8px;">
            <span>{crumbs[0]}</span><span>/</span><span style="color:#14110f;font-weight:500;">{crumbs[1]}</span>
          </div>
          <div class="seg">
            <span>{items[0]}</span>
            <span class="active">{items[1]}</span>
            <span>{items[2]}</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;padding-top:4px;">
            <div style="padding:9px 14px;border-radius:12px;background:#f3eee6;font-size:14px;color:#14110f;font-weight:500;">Button</div>
            <div style="padding:8px 14px;font-size:14px;color:#6b655c;">Segmented</div>
            <div style="padding:8px 14px;font-size:14px;color:#6b655c;">Tabs</div>
          </div>
        </div>"""
    else:  # Display / 展示
        lbl = "状态" if lang == "zh" else "Status"
        ok = "运行正常" if lang == "zh" else "Healthy"
        inner = f"""
        <div class="raised-panel" style="padding:24px;display:flex;flex-direction:column;gap:18px;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:36px;height:36px;border-radius:999px;background:#14110f;color:#faf8f5;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:600;">AF</div>
              <div>
                <div style="font-size:15px;font-weight:600;color:#14110f;">Sunbeam</div>
                <div class="mono" style="font-size:12px;color:#6b655c;">v0.3.0</div>
              </div>
            </div>
            <span style="display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;background:#efeae2;font-size:12px;color:#3d3730;">
              <span class="status-dot" style="background:#2d8a4e;"></span>{ok}
            </span>
          </div>
          <div style="display:flex;flex-direction:column;gap:9px;">
            <div style="display:flex;justify-content:space-between;font-size:13px;color:#6b655c;"><span>{lbl}</span><span class="mono" style="color:#14110f;">92%</span></div>
            <div class="bar-track"><div class="bar-fill" style="width:92%;"></div></div>
          </div>
          <div style="display:flex;gap:8px;">
            <div style="flex:1;height:12px;border-radius:6px;background:#ece6dc;"></div>
            <div style="width:68px;height:12px;border-radius:6px;background:#e0d9ce;"></div>
          </div>
        </div>"""

    return f"""
    <div class="poster-stage">
      <img class="bg" src="{poster_b64}" />
      <div class="scrim"></div>
      <div class="poster-inner">{inner}</div>
    </div>"""


def render_component(
    font_css: str,
    lang: str,
    slug: str,
    group: str,
    title: str,
    desc: str,
    import_line: str,
    poster_b64: str,
) -> str:
    title_size = 104 if len(title) <= 9 else (86 if len(title) <= 12 else (68 if len(title) <= 16 else 56))
    body = f"""
    <div class="canvas">
      <div class="dot-grid"></div>
      <div class="paper-frame">
        {brand_header()}
        <div style="display:flex;align-items:center;justify-content:space-between;gap:52px;margin-top:24px;">
          <div style="flex:1;max-width:600px;display:flex;flex-direction:column;gap:26px;min-width:0;">
            <h1 class="display" style="font-size:{title_size}px;letter-spacing:-0.032em;line-height:1.02;">{html.escape(title)}</h1>
            <div>
              <span class="import-chip">{html.escape(import_line)}</span>
            </div>
          </div>
          {component_specimen(group, lang, poster_b64)}
        </div>
      </div>
    </div>"""
    return wrap_doc(font_css, body)


def save_jpeg(png_bytes: bytes, dest: pathlib.Path) -> int:
    dest.parent.mkdir(parents=True, exist_ok=True)
    im = Image.open(io.BytesIO(png_bytes)).convert("RGB")
    if im.size != (W, H):
        im = im.resize((W, H), Image.Resampling.LANCZOS)
    im.save(dest, format="JPEG", quality=JPEG_QUALITY, optimize=True, progressive=True)
    return dest.stat().st_size


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--sample", action="store_true", help="Render representative sample cards")
    parser.add_argument("--only", nargs="+", default=None, help="Render only specific relative paths (e.g. zh/avatars.jpg)")
    parser.add_argument("--out", type=str, default=None, help="Override output directory")
    args = parser.parse_args()

    out_root = pathlib.Path(args.out) if args.out else OUT_DIR
    only_set = set(args.only) if args.only else None
    font_css = load_font_css()
    icon_count, cat_count = get_icon_counts()
    print(f"Fonts embedded: {font_css.count('@font-face')}, Icons: {icon_count}, Categories: {cat_count}")

    need_avatars = only_set is None or any(p.endswith("/avatars.jpg") for p in only_set)
    avatar_imgs = [(n, load_avatar_b64(n)) for n in AVATAR_NAMES] if need_avatars else []
    need_others = only_set is None or any(not p.endswith("/avatars.jpg") for p in only_set)

    posters = {p.name: load_poster_b64(p.name) for p in sorted(POSTERS.glob("*.jpg"))} if need_others else {}
    icon_names = [
        "bell", "globe", "search", "link",
        "layers", "download", "lock", "sparkle",
        "check", "terminal", "command", "compass",
    ]
    icon_svgs = [(n, load_icon_svg(n, 36)) for n in icon_names] if need_others else []

    foundations_order = {
        "zh": parse_meta_groups(CONTENT / "foundations/meta.json")[0],
        "en": parse_meta_groups(CONTENT / "foundations/meta.en.json")[0],
    } if need_others else {}
    comp_meta = {
        "zh": parse_meta_groups(CONTENT / "components/meta.json"),
        "en": parse_meta_groups(CONTENT / "components/meta.en.json"),
    } if need_others else {}
    comp_count = len(comp_meta["zh"][0]) if need_others else 0

    jobs: List[Tuple[pathlib.Path, str]] = []
    for lang in ("zh", "en"):
        ext = ".mdx" if lang == "zh" else ".en.mdx"

        if need_others:
            # Level 0: Home
            jobs.append((
                out_root / lang / "home.jpg",
                render_home(font_css, lang, posters["pink-gladiolus-poster.jpg"], comp_count, icon_count),
            ))

            # Level 1: Icons
            jobs.append((
                out_root / lang / "icons.jpg",
                render_icons(font_css, lang, icon_count, cat_count, icon_svgs),
            ))

        if need_avatars:
            # Level 1: Avatars
            jobs.append((
                out_root / lang / "avatars.jpg",
                render_avatars(font_css, lang, avatar_imgs),
            ))

        if need_others:
            # Level 1: Docs index
            t, d, _ = parse_frontmatter(CONTENT / f"index{ext}")
            jobs.append((
                out_root / lang / "docs/index.jpg",
                render_docs_index(font_css, lang, t, d, posters["ocean-reed-poster.jpg"]),
            ))

            # Level 2: Foundations
            f_list = foundations_order[lang]
            for i, slug in enumerate(f_list, start=1):
                t, d, _ = parse_frontmatter(CONTENT / f"foundations/{slug}{ext}")
                jobs.append((
                    out_root / lang / f"docs/foundations/{slug}.jpg",
                    render_foundation(font_css, lang, slug, i, len(f_list), t, d, posters),
                ))

            # Level 2: Components
            c_list, c_groups = comp_meta[lang]
            for slug in c_list:
                t, d, body = parse_frontmatter(CONTENT / f"components/{slug}{ext}")
                group = c_groups.get(slug, "Components" if lang == "en" else "组件")
                imp = extract_import_line(slug, body)
                poster_file = GROUP_POSTERS.get(group, "pink-gladiolus-poster.jpg")
                jobs.append((
                    out_root / lang / f"docs/components/{slug}.jpg",
                    render_component(font_css, lang, slug, group, t, d, imp, posters[poster_file]),
                ))

    if only_set is not None:
        jobs = [(p, h) for p, h in jobs if str(p.relative_to(out_root)) in only_set]
    elif args.sample:
        keep = {
            "zh/home.jpg",
            "en/home.jpg",
            "zh/icons.jpg",
            "zh/avatars.jpg",
            "zh/docs/index.jpg",
            "zh/docs/foundations/color.jpg",
            "zh/docs/foundations/material.jpg",
            "zh/docs/foundations/motion.jpg",
            "zh/docs/foundations/typography.jpg",
            "zh/docs/components/button.jpg",
            "zh/docs/components/command.jpg",
            "en/docs/components/date-picker.jpg",
            "zh/docs/components/sidebar.jpg",
        }
        jobs = [(p, h) for p, h in jobs if str(p.relative_to(out_root)) in keep]

    total_bytes = 0
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={"width": W, "height": H}, device_scale_factor=2)
        page = context.new_page()
        for idx, (dest, doc_html) in enumerate(jobs, start=1):
            page.set_content(doc_html, wait_until="load")
            page.evaluate("() => document.fonts.ready")
            png = page.screenshot(type="png", full_page=False)
            size = save_jpeg(png, dest)
            total_bytes += size
            if args.sample or only_set is not None or idx % 20 == 0 or idx == len(jobs):
                print(f"[{idx}/{len(jobs)}] {dest.relative_to(out_root)} ({size/1024:.1f} KB)")
        browser.close()

    print(f"Done: {len(jobs)} images, {total_bytes/1024/1024:.2f} MB total -> {out_root}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
