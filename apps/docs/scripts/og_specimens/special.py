"""A1, A4, and A5 fixed-route OG card builders: home, docs/index, icons, avatars."""

from __future__ import annotations

from typing import Dict

from .core import (
    AVATAR_NAMES,
    icon_svg,
    load_avatar_b64,
    load_poster_b64,
    txt,
    wrap_html,
)


def render_home(css: str, lang: str, icons: Dict[str, str]) -> str:
    """A1: Full-bleed pink-gladiolus poster + Fraunces Sunbeam + ONE concentric raised control dock."""
    poster = load_poster_b64("pink-gladiolus-poster.jpg")
    ico_share = icon_svg(icons, "share", 28, 1.35)
    ico_sliders = icon_svg(icons, "sliders", 30, 1.35)
    ico_chat = icon_svg(icons, "message-circle", 28, 1.35)

    lbl_chat = txt(lang, "Chat", "对话")
    lbl_share = txt(lang, "Share", "共享")
    lbl_day = txt(lang, "Day", "日")
    lbl_week = txt(lang, "Week", "周")

    extra = """
.bg-photo {
  position: absolute;
  inset: 0;
  width: 1200px;
  height: 630px;
  object-fit: cover;
  object-position: center;
}
.local-scrim {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 58% 48% at 15% 14%, color-mix(in srgb, var(--scrim) 46%, transparent) 0%, transparent 100%),
    linear-gradient(180deg, color-mix(in srgb, var(--scrim) 30%, transparent) 0%, transparent 38%);
}
.brand-hero {
  position: absolute;
  top: 66px;
  left: 72px;
  font-family: "Fraunces", serif;
  font-weight: 400;
  font-size: 86px;
  line-height: 1;
  letter-spacing: -0.025em;
  color: var(--substrate-hi);
  font-optical-sizing: none;
  font-variation-settings: "opsz" 32;
  text-shadow: 0 2px 28px rgb(20 18 14 / 0.28);
}
/* Concentric dock: inner controls height 82px (r=41), pad 20px -> outer r=61px */
.focus-panel {
  position: absolute;
  left: 72px;
  bottom: 112px;
  border-radius: 61px;
  padding: 20px;
  display: inline-flex;
  align-items: center;
  gap: 18px;
  box-shadow:
    inset 0 1.5px 0 var(--panel-highlight),
    var(--shadow-5);
}
.ctrl-circle {
  width: 82px;
  height: 82px;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.ctrl-btn {
  height: 82px;
  padding: 0 36px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 28px;
  font-weight: 500;
  letter-spacing: -0.01em;
}
/* Recessed segmented control: height 82px (r=41), inset 6px -> thumb height 70px (r=35) */
.seg-well {
  height: 82px;
  padding: 6px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.seg-item {
  height: 70px;
  padding: 0 30px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 27px;
  font-weight: 500;
  color: var(--muted-foreground);
}
.seg-item.active {
  color: var(--foreground);
}
"""
    body = f"""
<div class="canvas-root frame-outline-dark">
  <img class="bg-photo" src="{poster}" alt="" />
  <div class="local-scrim"></div>
  <h1 class="brand-hero">Sunbeam</h1>
  <div id="specimen-stage" class="material-panel focus-panel">
    <div class="material-face-raised ctrl-circle">{ico_sliders}</div>
    <div class="material-face-raised ctrl-btn">{ico_chat}<span>{lbl_chat}</span></div>
    <div class="material-face-primary-raised ctrl-btn">{ico_share}<span>{lbl_share}</span></div>
    <div class="material-well-raised seg-well">
      <div class="material-thumb-raised seg-item active">{lbl_day}</div>
      <div class="seg-item">{lbl_week}</div>
    </div>
  </div>
</div>
"""
    return wrap_html(lang, css, extra, body)


def render_docs_index(css: str, lang: str) -> str:
    """A5: Quiet editorial typographic card matching approved 06_docs_index_en.jpg."""
    line1 = txt(lang, "Design System", "设计系统")
    line2 = txt(lang, "Documentation", "使用文档")
    is_zh = lang == "zh"
    font_size = 86 if is_zh else 96
    line_height = 1.18 if is_zh else 1.03
    tracking = "0" if is_zh else "-0.025em"
    font_family = "var(--font-display)" if is_zh else '"Fraunces", serif'

    extra = f"""
.page-bg {{
  background: var(--canvas);
}}
.arch-frame {{
  position: absolute;
  inset: 64px 72px 84px 72px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}}
.top-bar {{
  padding-bottom: 26px;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
}}
.brand-mark {{
  font-family: "Fraunces", serif;
  font-weight: 400;
  font-size: 32px;
  line-height: 1;
  letter-spacing: -0.018em;
  color: var(--foreground);
  font-optical-sizing: none;
  font-variation-settings: "opsz" 24;
}}
.editorial-lockup {{
  margin-top: auto;
  margin-bottom: auto;
  padding-top: 8px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}}
.lockup-muted, .lockup-ink {{
  font-family: {font_family};
  font-weight: 400;
  font-size: {font_size}px;
  line-height: {line_height};
  letter-spacing: {tracking};
  font-optical-sizing: none;
  font-variation-settings: "opsz" 32;
}}
.lockup-muted {{
  color: var(--muted-foreground);
}}
.lockup-ink {{
  color: var(--foreground);
}}
.bottom-rule {{
  height: 1px;
  background: var(--border);
}}
"""
    body = f"""
<div class="canvas-root page-bg frame-outline-light">
  <div class="arch-frame">
    <div class="top-bar">
      <div class="brand-mark">Sunbeam</div>
    </div>
    <div class="editorial-lockup">
      <div class="lockup-muted">{line1}</div>
      <h1 class="lockup-ink">{line2}</h1>
    </div>
    <div class="bottom-rule"></div>
  </div>
</div>
"""
    return wrap_html(lang, css, extra, body)


def render_icons(css: str, lang: str, icons: Dict[str, str]) -> str:
    """A4: Warm canvas + Icons/图标 + oversized 4x3 real Sunbeam SVG macro grid with raised sun focus tile."""
    grid_icons = [
        "bell", "globe", "search", "folder",
        "layers", "sun", "lock", "sparkles",
        "command", "compass", "zap", "shield",
    ]
    focus_idx = 5  # "sun" in row 2 col 2
    tiles_html = []
    for idx, name in enumerate(grid_icons):
        svg = icon_svg(icons, name, 66, 1.38)
        cls = "icon-tile material-focus is-focus" if idx == focus_idx else "icon-tile material-face-flat"
        tiles_html.append(f'<div class="{cls}">{svg}</div>')

    title = txt(lang, "Icons", "图标")
    t_cls = "title-zh" if lang == "zh" else "title-latin"
    t_size = 88 if lang == "zh" else 96

    extra = """
.page-bg {
  background: var(--canvas);
}
.left-col {
  position: absolute;
  top: 64px;
  left: 68px;
  bottom: 76px;
  width: 360px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.hero-title {
  margin-top: auto;
  margin-bottom: auto;
}
.icon-grid {
  position: absolute;
  left: 516px;
  top: 46px;
  display: grid;
  grid-template-columns: repeat(4, 168px);
  grid-template-rows: repeat(3, 168px);
  gap: 20px;
}
.icon-tile {
  width: 168px;
  height: 168px;
  border-radius: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--ink-700);
}
.icon-tile.is-focus {
  color: var(--foreground);
  box-shadow:
    inset 0 1.5px 0 var(--raised-highlight),
    var(--panel-shadow);
}
"""
    body = f"""
<div class="canvas-root page-bg frame-outline-light">
  <div class="left-col">
    <div class="wordmark">Sunbeam</div>
    <h1 class="{t_cls} hero-title" style="font-size: {t_size}px;">{title}</h1>
    <div class="a2-spacer"></div>
  </div>
  <div id="specimen-stage" class="icon-grid">
    {"".join(tiles_html)}
  </div>
</div>
"""
    return wrap_html(lang, css, extra, body)


def render_avatars(css: str, lang: str) -> str:
    """A4: Warm canvas + Avatars/头像 + oversized 4x2 real Sunbeam portrait grid with one raised focus portrait."""
    focus_idx = 1  # otis lifted cleanly in visual sweet spot
    tiles_html = []
    for idx, name in enumerate(AVATAR_NAMES):
        src = load_avatar_b64(name)
        if idx == focus_idx:
            # Concentric raised focus frame: r_outer=40px, p=10px -> r_inner=30px
            tiles_html.append(
                '<div class="avatar-tile-focus material-focus">'
                f'  <img class="avatar-img-focus" src="{src}" alt="" />'
                "</div>"
            )
        else:
            tiles_html.append(
                '<div class="avatar-tile">'
                f'  <img class="avatar-img" src="{src}" alt="" />'
                "</div>"
            )

    title = txt(lang, "Avatars", "头像")
    t_cls = "title-zh" if lang == "zh" else "title-latin"
    t_size = 88 if lang == "zh" else 90

    extra = """
.page-bg {
  background: var(--canvas);
}
.left-col {
  position: absolute;
  top: 64px;
  left: 68px;
  bottom: 76px;
  width: 376px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.hero-title {
  margin-top: auto;
  margin-bottom: auto;
}
/* Oversized 4x2 portrait catalog bleeding deliberately off right edge (x = 496..1344) */
.avatar-grid {
  position: absolute;
  left: 496px;
  top: 98px;
  display: grid;
  grid-template-columns: repeat(4, 196px);
  grid-template-rows: repeat(2, 196px);
  gap: 22px;
}
.avatar-tile {
  width: 196px;
  height: 196px;
  border-radius: 40px;
  overflow: hidden;
  border: 1px solid var(--image-outline);
  background: var(--secondary);
}
.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
/* Concentric focus frame: r_outer=40px, padding=10px -> r_inner=30px */
.avatar-tile-focus {
  width: 196px;
  height: 196px;
  border-radius: 40px;
  padding: 10px;
  box-shadow:
    inset 0 1.5px 0 var(--raised-highlight),
    var(--panel-shadow);
}
.avatar-img-focus {
  width: 100%;
  height: 100%;
  border-radius: 30px;
  object-fit: cover;
  display: block;
  border: 1px solid var(--image-outline);
}
"""
    body = f"""
<div class="canvas-root page-bg frame-outline-light">
  <div class="left-col">
    <div class="wordmark">Sunbeam</div>
    <h1 class="{t_cls} hero-title" style="font-size: {t_size}px;">{title}</h1>
    <div class="a2-spacer"></div>
  </div>
  <div id="specimen-stage" class="avatar-grid">
    {"".join(tiles_html)}
  </div>
</div>
"""
    return wrap_html(lang, css, extra, body)
