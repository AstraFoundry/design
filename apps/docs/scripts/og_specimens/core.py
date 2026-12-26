"""Shared tokens, fonts, icons, avatars, typography sizing, and HTML shells for Sunbeam OG images."""

from __future__ import annotations

import base64
import html
import json
import pathlib
import re
import subprocess
from typing import Dict, Iterable, List, Tuple

ROOT = pathlib.Path(__file__).resolve().parents[4]
DOCS_DIR = ROOT / "apps/docs"
CONTENT_DIR = DOCS_DIR / "content/docs"
FONT_DIR = DOCS_DIR / "scripts/og-fonts"
SUNBEAM_JSON = ROOT / "packages/web/tokens/sunbeam.json"
POSTERS_DIR = ROOT / "packages/web/assets/backdrops-ascii/posters"
AVATARS_DIR = ROOT / "packages/avatars/images"

W, H = 1200, 630

REQUIRED_FONTS = (
    ("Fraunces", 400, "fraunces-400.woff2"),
    ("IBM Plex Sans", 400, "ibm-plex-sans-400.woff2"),
    ("IBM Plex Sans", 500, "ibm-plex-sans-500.woff2"),
    ("JetBrains Mono", 400, "jetbrains-mono-400.woff2"),
)

ICON_NAMES = [
    "sun",
    "bell",
    "search",
    "globe",
    "layers",
    "sparkles",
    "compass",
    "lock",
    "command",
    "folder",
    "zap",
    "shield",
    "share",
    "sliders",
    "x",
    "check",
    "terminal",
    "bookmark",
    "arrow-up-right",
    "paperclip",
    "arrow-up",
    "message-circle",
    "chevron-down",
    "chevron-right",
    "chevron-left",
    "chevron-up",
    "chevrons-up-down",
    "plus",
    "minus",
    "trash",
    "edit",
    "copy",
    "calendar",
    "clock",
    "home",
    "settings",
    "user",
    "mail",
    "file-text",
    "file",
    "inbox",
    "info",
    "triangle-alert",
    "circle-check",
    "circle-alert",
    "bold",
    "italic",
    "underline",
    "align-left",
    "align-center",
    "align-right",
    "menu",
    "more-horizontal",
    "star",
    "heart",
    "eye",
    "download",
    "upload",
    "external-link",
    "filter",
    "archive",
    "send",
    "moon",
    "sidebar",
    "pencil",
    "link",
    "loader",
]

AVATAR_NAMES = ["mina", "otis", "iris", "ren", "aya", "jun", "lou", "sol"]

_POSTER_CACHE: Dict[str, str] = {}
_AVATAR_CACHE: Dict[str, str] = {}
_ICONS_CACHE: Dict[str, str] | None = None


def esc(value: str) -> str:
    return html.escape(value, quote=True)


def txt(lang: str, en: str, zh: str) -> str:
    return zh if lang == "zh" else en


def load_sunbeam_tokens_css() -> str:
    """Emit CSS custom properties directly from packages/web/tokens/sunbeam.json."""
    data = json.loads(SUNBEAM_JSON.read_text(encoding="utf-8"))
    lines = [":root {"]
    for section in ("scales", "substrate", "light"):
        for k, v in data[section].items():
            lines.append(f"  --{k}: {v};")
    for k, v in data["material"]["light"].items():
        lines.append(f"  --{k}: {v};")
    for k, v in data["rounded"].items():
        lines.append(f"  --radius-{k}: {v};")
    for k, v in data["motion"].items():
        lines.append(f"  --duration-{k}: {v};")
    lines.append("}")
    return "\n".join(lines)


def load_fonts_css() -> str:
    """Embed vendored SIL-OFL woff2 fonts with exact single-weight declarations."""
    rules: List[str] = []
    for family, weight, fname in REQUIRED_FONTS:
        fpath = FONT_DIR / fname
        if not fpath.exists():
            raise FileNotFoundError(f"Missing vendored OG font: {fpath}")
        b64 = base64.b64encode(fpath.read_bytes()).decode("ascii")
        rules.append(
            f"@font-face {{\n"
            f'  font-family: "{family}";\n'
            f"  font-style: normal;\n"
            f"  font-weight: {weight};\n"
            f"  font-display: block;\n"
            f'  src: url("data:font/woff2;base64,{b64}") format("woff2");\n'
            f"}}"
        )
    return "\n".join(rules)


def load_icons(extra_names: Iterable[str] = ()) -> Dict[str, str]:
    """Load real Sunbeam stroke icon SVGs from packages/icons."""
    global _ICONS_CACHE
    wanted = list(dict.fromkeys([*ICON_NAMES, *extra_names]))
    if _ICONS_CACHE is not None and all(n in _ICONS_CACHE for n in wanted):
        return _ICONS_CACHE

    js = (
        'import("./packages/icons/skills/sunbeam-icons/scripts/browser.mjs").then(m => {'
        "  const items = JSON.parse(m.browserData());"
        "  const byName = new Map(items.map(x => [x.name, x.svg]));"
        f"  const wanted = {json.dumps(wanted)};"
        "  const out = {};"
        '  for (const n of wanted) { if (!byName.has(n)) throw Error("Missing icon: " + n); out[n] = byName.get(n); }'
        "  process.stdout.write(JSON.stringify(out));"
        "});"
    )
    raw = subprocess.check_output(["node", "-e", js], cwd=ROOT, text=True)
    _ICONS_CACHE = json.loads(raw)
    return _ICONS_CACHE


def icon_svg(icons: Dict[str, str], name: str, size: int, stroke_width: float = 1.35) -> str:
    svg = icons[name]
    svg = re.sub(r'width="\d+"', f'width="{size}"', svg, count=1)
    svg = re.sub(r'height="\d+"', f'height="{size}"', svg, count=1)
    svg = re.sub(r'stroke-width="[0-9.]+"', f'stroke-width="{stroke_width}"', svg, count=1)
    return svg


def load_poster_b64(filename: str) -> str:
    if filename not in _POSTER_CACHE:
        data = (POSTERS_DIR / filename).read_bytes()
        _POSTER_CACHE[filename] = "data:image/jpeg;base64," + base64.b64encode(data).decode("ascii")
    return _POSTER_CACHE[filename]


def load_avatar_b64(name: str) -> str:
    if name not in _AVATAR_CACHE:
        path = AVATARS_DIR / f"{name}.webp"
        if not path.exists():
            raise FileNotFoundError(f"Missing avatar portrait: {path}")
        _AVATAR_CACHE[name] = "data:image/webp;base64," + base64.b64encode(path.read_bytes()).decode("ascii")
    return _AVATAR_CACHE[name]


def has_cjk(text: str) -> bool:
    return any("\u4e00" <= ch <= "\u9fff" for ch in text)


def visual_em_width(text: str) -> float:
    """Weighted visual em-width (CJK ~ 1.85x average Latin lowercase)."""
    total = 0.0
    for ch in text:
        if "\u4e00" <= ch <= "\u9fff":
            total += 1.85
        elif ch == " ":
            total += 0.45
        elif ch.isupper():
            total += 1.15
        elif ch in "ilIjtf1.,:;|!":
            total += 0.55
        elif ch in "mwMW":
            total += 1.35
        else:
            total += 0.92
    return total


def split_display_title(title: str) -> List[str]:
    """Break long multi-word or compound PascalCase titles into <=2 crisp lines."""
    if " " in title:
        if visual_em_width(title) <= 9.5:
            return [title]
        words = title.split(" ")
        if len(words) == 2:
            return words
        # Split 3+ words roughly in half
        mid = len(words) // 2
        if len(words) == 3 and len(words[0]) + len(words[1]) <= 10:
            return [f"{words[0]} {words[1]}", words[2]]
        return [" ".join(words[:mid]), " ".join(words[mid:])]

    # Compound PascalCase component names (e.g. NavigationMenu -> Navigation / Menu, OTPField -> OTP / Field)
    if not has_cjk(title) and len(title) >= 9:
        parts = re.findall(r"[A-Z]{2,}(?=[A-Z][a-z])|[A-Z]?[a-z]+|[A-Z]+", title)
        if len(parts) >= 2 and parts[0].lower() != "be":
            if len(parts) == 2:
                return parts
            return ["".join(parts[:-1]), parts[-1]]

    return [title]


def title_font_size(title: str, lang: str) -> Tuple[int, str, str]:
    """Return (font_size_px, title_class, formatted_html) respecting 64-96px Latin / 68-88px CJK."""
    lines = split_display_title(title)
    max_em = max(visual_em_width(line) for line in lines)
    cjk = has_cjk(title)

    if cjk:
        # CJK Display: 68-88px strictly, letter-spacing: 0
        if max_em <= 4.2:
            size = 88
        elif max_em <= 6.2:
            size = 82
        elif max_em <= 8.0:
            size = 76
        else:
            size = 70
        cls = "title-zh"
    else:
        # Latin Fraunces Display: 64-96px strictly
        if len(lines) == 1:
            if max_em <= 5.2:
                size = 94
            elif max_em <= 6.8:
                size = 88
            elif max_em <= 8.2:
                size = 80
            elif max_em <= 9.6:
                size = 72
            elif max_em <= 10.8:
                size = 66
            else:
                size = 64
        else:
            if max_em <= 6.0:
                size = 84
            elif max_em <= 7.8:
                size = 78
            elif max_em <= 9.5:
                size = 72
            else:
                size = 66
        # Slightly tighten if rendered under :lang(zh) where letter-spacing is 0
        if lang == "zh" and max_em > 8.5:
            size = max(64, size - 2)
        cls = "title-latin"

    formatted = "<br />".join(esc(line) for line in lines)
    return size, cls, formatted


def base_css(tokens_css: str, fonts_css: str) -> str:
    return f"""
{fonts_css}
{tokens_css}

* {{
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}}

:root {{
  --font-display: "Fraunces", "Iowan Old Style", serif;
  --font-sans: "IBM Plex Sans", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
}}

:lang(zh) {{
  --font-display: "Fraunces", "Noto Serif CJK SC", "Source Han Serif SC", serif;
  --font-sans: "IBM Plex Sans", "Noto Sans CJK SC", "Source Han Sans SC", sans-serif;
  --font-mono: "JetBrains Mono", "Noto Sans Mono CJK SC", "Noto Sans CJK SC", monospace;
}}

/* Exact packages/web/fonts/cjk.css rule: never crowd CJK headings */
:lang(zh) h1,
:lang(zh) h2,
:lang(zh) h3,
:lang(zh) .title-zh,
:lang(zh) .font-display {{
  letter-spacing: 0;
}}

html, body {{
  width: 1200px;
  height: 630px;
  overflow: hidden;
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans);
}}

.canvas-root {{
  position: relative;
  width: 1200px;
  height: 630px;
  overflow: hidden;
}}

/* Edge separation hairline (2px at 1200px -> crisp 0.5px at 300px feed width) */
.frame-outline-light::after {{
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  box-shadow: inset 0 0 0 2px var(--image-outline);
  z-index: 99;
}}

.frame-outline-dark::after {{
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  box-shadow: inset 0 0 0 2px rgb(255 255 255 / 0.14);
  z-index: 99;
}}

/* Authentic Sunbeam dot canvas */
.warm-dot-canvas {{
  background-color: var(--canvas);
  background-image: radial-gradient(circle, var(--canvas-dot) 1.45px, transparent 1.45px);
  background-size: 24px 24px;
  background-position: 12px 12px;
}}

.warm-paper {{
  background-color: var(--background);
}}

.wordmark {{
  font-family: "Fraunces", serif;
  font-weight: 400;
  font-size: 29px;
  line-height: 1;
  letter-spacing: -0.018em;
  color: var(--muted-foreground);
  font-optical-sizing: none;
  font-variation-settings: "opsz" 24;
}}

.title-latin {{
  font-family: "Fraunces", "Iowan Old Style", serif;
  font-weight: 400;
  line-height: 1.02;
  letter-spacing: -0.025em;
  color: var(--foreground);
  font-optical-sizing: none;
  font-variation-settings: "opsz" 32;
}}

.title-zh {{
  font-family: var(--font-display);
  font-weight: 400;
  line-height: 1.18;
  letter-spacing: 0;
  color: var(--foreground);
}}

.mono {{
  font-family: var(--font-mono);
}}

.tabular {{
  font-variant-numeric: tabular-nums;
}}

/* Sunbeam Material Primitives (1:1 with packages/web/tokens/material.css) */
.material-panel {{
  border: 1px solid var(--panel-edge);
  background-clip: padding-box;
  background-color: var(--panel-face-to);
  background-image:
    radial-gradient(ellipse 90% 55% at 50% 0%, var(--panel-sheen), transparent 72%),
    linear-gradient(var(--panel-face-from), var(--panel-face-to));
  box-shadow:
    inset 0 1.5px 0 var(--panel-highlight),
    var(--panel-shadow);
  color: var(--foreground);
}}

.material-focus {{
  border: 1px solid var(--raised-edge);
  background-clip: padding-box;
  background-color: var(--raised-face-to);
  background-image:
    radial-gradient(ellipse 90% 55% at 50% 0%, var(--panel-sheen), transparent 72%),
    linear-gradient(var(--raised-face-from), var(--raised-face-to));
  box-shadow:
    inset 0 1.5px 0 var(--raised-highlight),
    var(--shadow-3);
}}

.material-face-raised {{
  border: 1px solid var(--raised-edge);
  background-clip: padding-box;
  background-color: var(--raised-face-to);
  background-image: linear-gradient(var(--raised-face-from), var(--raised-face-to));
  box-shadow:
    inset 0 1px 0 var(--raised-highlight),
    var(--raised-shadow);
  text-shadow: var(--raised-text-shadow);
  color: var(--foreground);
}}

.material-face-primary-raised {{
  border: 1px solid var(--raised-primary-edge);
  background-clip: padding-box;
  background-color: var(--raised-primary-to);
  background-image: linear-gradient(var(--raised-primary-from), var(--raised-primary-to));
  box-shadow:
    inset 0 1px 0 var(--raised-primary-highlight),
    var(--raised-shadow);
  color: var(--primary-foreground);
  text-shadow: none;
}}

.material-face-flat {{
  border: 1px solid transparent;
  background-color: var(--flat-face);
  background-image: none;
  box-shadow: none;
  color: var(--foreground);
}}

.material-face-primary-flat {{
  border: 1px solid transparent;
  background-color: var(--primary);
  background-image: none;
  box-shadow: none;
  color: var(--primary-foreground);
}}

.material-well-raised {{
  background-color: var(--well-face);
  box-shadow:
    inset 0 -1.5px 0 var(--groove-light),
    inset 0 2px 4px rgb(20 18 14 / 0.08);
}}

.material-well-flat {{
  background-color: var(--flat-face);
  box-shadow: none;
}}

.material-thumb-raised {{
  border: 1px solid var(--raised-edge);
  background-clip: padding-box;
  background-color: var(--raised-face-to);
  background-image: linear-gradient(var(--raised-face-from), var(--raised-face-to));
  box-shadow:
    inset 0 1px 0 var(--raised-highlight),
    var(--raised-shadow);
  text-shadow: var(--raised-text-shadow);
  color: var(--foreground);
}}

.material-thumb-flat {{
  border: 1px solid transparent;
  background-color: var(--flat-thumb);
  box-shadow: none;
  color: var(--foreground);
}}

.material-groove {{
  height: 1px;
  background-color: var(--groove-dark);
  box-shadow: 0 1px 0 var(--groove-light);
}}

.material-groove-v {{
  width: 1px;
  background-color: var(--groove-dark);
  box-shadow: 1px 0 0 var(--groove-light);
}}

.material-kbd {{
  border: 1px solid var(--raised-edge);
  background-clip: padding-box;
  background-color: var(--raised-face-to);
  background-image: linear-gradient(var(--raised-face-from), var(--raised-face-to));
  box-shadow:
    inset 0 1.5px 0 var(--raised-highlight),
    0 3px 0 var(--border),
    0 6px 14px -4px rgb(20 18 14 / 0.14);
  text-shadow: var(--raised-text-shadow);
  color: var(--foreground);
}}

.material-bar {{
  box-shadow: inset 0 1.5px 0 rgb(255 255 255 / 0.28);
}}

.material-text {{
  text-shadow: var(--raised-text-shadow);
}}

.flat-card-surface {{
  background-color: var(--card);
  border: 1px solid var(--border);
}}

/* Standard A2 left column (safe >=64px top/left, >=76px bottom) */
.a2-left {{
  position: absolute;
  top: 64px;
  left: 68px;
  bottom: 76px;
  width: 400px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  z-index: 10;
}}

.a2-title {{
  margin-top: auto;
  margin-bottom: auto;
}}

.a2-spacer {{
  height: 28px;
}}
"""


def wrap_html(lang: str, css: str, extra_css: str, body: str) -> str:
    return f"""<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="utf-8" />
<style>
{css}
{extra_css}
</style>
</head>
<body>
{body}
</body>
</html>
"""


def a2_card(
    css: str,
    lang: str,
    title: str,
    extra_css: str,
    specimen_html: str,
    *,
    bg_class: str = "warm-dot-canvas",
    left_width: int = 400,
) -> str:
    """Standard A2 warm-dot-canvas card with left title column and right macro specimen."""
    size, cls, title_html = title_font_size(title, lang)
    lw_css = f".a2-left {{ width: {left_width}px; }}" if left_width != 400 else ""
    body = f"""
<div class="canvas-root {bg_class} frame-outline-light">
  <div class="a2-left">
    <div class="wordmark">Sunbeam</div>
    <h1 class="{cls} a2-title" style="font-size: {size}px;">{title_html}</h1>
    <div class="a2-spacer"></div>
  </div>
  <div id="specimen-stage">
    {specimen_html}
  </div>
</div>
"""
    return wrap_html(lang, css, f"{lw_css}\n{extra_css}", body)
