"""Dedicated, honest OG card builders for all Sunbeam foundation routes."""

from __future__ import annotations

from typing import Callable, Dict

from .core import (
    a2_card,
    esc,
    icon_svg,
    load_poster_b64,
    title_font_size,
    txt,
    wrap_html,
)


def foundation_photographs(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    """A1: night-pines full-bleed backdrop + ONE solid #ffffff focus surface + translucent neighbor bleeding right."""
    poster = load_poster_b64("night-pines-poster.jpg")
    ico_sun = icon_svg(icons, "sun", 30, 1.35)
    ico_layers = icon_svg(icons, "layers", 28, 1.35)
    ico_share = icon_svg(icons, "share", 26, 1.35)

    t_size, t_cls, t_html = title_font_size(title, lang)
    focus_title = txt(lang, "Focus surface", "实心焦点面")
    focus_action = txt(lang, "Continue", "继续")

    extra = f"""
.bg-photo {{
  position: absolute;
  inset: 0;
  width: 1200px;
  height: 630px;
  object-fit: cover;
  object-position: center;
}}
/* Local scrim <= 48% behind left text only */
.local-scrim {{
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 56% 70% at 18% 48%, color-mix(in srgb, var(--scrim) 48%, transparent) 0%, transparent 100%),
    linear-gradient(90deg, color-mix(in srgb, var(--scrim) 36%, transparent) 0%, transparent 48%);
}}
.left-col {{
  position: absolute;
  top: 64px;
  left: 68px;
  bottom: 76px;
  width: 390px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  z-index: 10;
}}
.wm-light {{
  color: var(--substrate-tint-muted);
}}
.title-on-photo {{
  margin-top: auto;
  margin-bottom: auto;
  color: var(--substrate-hi);
  text-shadow: 0 2px 24px rgb(20 18 14 / 0.34);
}}
/* Single solid #ffffff focus card (rounded.focus scaled 2x -> 44px) + translucent neighbor bleeding cleanly right */
.backdrop-row {{
  position: absolute;
  left: 492px;
  top: 148px;
  display: flex;
  align-items: stretch;
  gap: 24px;
  z-index: 10;
}}
.focus-card {{
  width: 446px;
  height: 326px;
  border-radius: 44px;
  padding: 36px;
  background: var(--substrate-focus);
  color: var(--substrate-focus-ink);
  box-shadow: var(--shadow-5);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}}
.focus-head {{
  display: flex;
  align-items: center;
  gap: 16px;
}}
.focus-icon {{
  width: 58px;
  height: 58px;
  border-radius: 9999px;
  background: var(--flat-face);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--foreground);
}}
.focus-label {{
  font-size: 32px;
  font-weight: 500;
  color: var(--substrate-focus-ink);
}}
.focus-bars {{
  display: flex;
  flex-direction: column;
  gap: 14px;
}}
.fbar {{
  height: 16px;
  border-radius: 9999px;
  background: var(--secondary);
}}
.focus-cta {{
  align-self: flex-start;
  height: 66px;
  padding: 0 32px;
  border-radius: 9999px;
  background: var(--primary);
  color: var(--primary-foreground);
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 25px;
  font-weight: 500;
}}
/* Quiet translucent tint neighbor (ZERO backdrop-filter blur, per Sunbeam spec) bleeding off right edge */
.tint-card {{
  width: 340px;
  height: 326px;
  border-radius: 40px;
  padding: 36px;
  background: var(--substrate-tint);
  color: var(--substrate-tint-ink);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}}
.tint-head {{
  display: flex;
  align-items: center;
  gap: 16px;
}}
.tint-icon {{
  width: 54px;
  height: 54px;
  border-radius: 9999px;
  background: rgb(255 255 255 / 0.16);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--substrate-tint-ink);
  flex-shrink: 0;
}}
.tint-bar-title {{
  height: 20px;
  width: 150px;
  border-radius: 9999px;
  background: var(--substrate-tint-muted);
  opacity: 0.65;
}}
.tint-bar {{
  height: 16px;
  border-radius: 9999px;
  background: var(--substrate-tint-muted);
  opacity: 0.45;
}}
"""
    body = f"""
<div class="canvas-root frame-outline-dark">
  <img class="bg-photo" src="{poster}" alt="" />
  <div class="local-scrim"></div>
  <div class="left-col">
    <div class="wordmark wm-light">Sunbeam</div>
    <h1 class="{t_cls} title-on-photo" style="font-size: {t_size}px;">{t_html}</h1>
    <div class="a2-spacer"></div>
  </div>
  <div id="specimen-stage" class="backdrop-row">
    <div class="focus-card">
      <div class="focus-head">
        <div class="focus-icon">{ico_sun}</div>
        <div class="focus-label">{focus_title}</div>
      </div>
      <div class="focus-bars">
        <div class="fbar" style="width: 88%;"></div>
        <div class="fbar" style="width: 62%;"></div>
      </div>
      <div class="focus-cta">{ico_share}<span>{focus_action}</span></div>
    </div>
    <div class="tint-card">
      <div class="tint-head">
        <div class="tint-icon">{ico_layers}</div>
        <div class="tint-bar-title"></div>
      </div>
      <div class="focus-bars">
        <div class="tint-bar" style="width: 82%;"></div>
        <div class="tint-bar" style="width: 58%;"></div>
      </div>
    </div>
  </div>
</div>
"""
    return wrap_html(lang, css, extra, body)


def foundation_material(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    """A3: Side-by-side Flat vs Raised comparison matching approved 04_material_zh.jpg."""
    ico_sliders = icon_svg(icons, "sliders", 26, 1.35)
    ico_share = icon_svg(icons, "share", 24, 1.4)

    lbl_share = txt(lang, "Share", "共享")
    lbl_day = txt(lang, "Day", "日")
    lbl_week = txt(lang, "Week", "周")
    lbl_flat = txt(lang, "Flat", "平面")
    lbl_raised = txt(lang, "Raised", "浮起")

    t_cls = "title-zh" if lang == "zh" else "title-latin"
    t_size = 80 if lang == "zh" else 82
    lbl_cls = "title-zh" if lang == "zh" else "title-latin"
    pill_pad = "0 20px" if lang == "en" else "0 24px"
    seg_pad = "0 16px" if lang == "en" else "0 20px"

    extra = f"""
.header {{
  position: absolute;
  top: 52px;
  left: 68px;
  right: 68px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}}
.compare-grid {{
  position: absolute;
  left: 68px;
  right: 68px;
  top: 222px;
  bottom: 76px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
}}
.spec-card {{
  border-radius: 34px;
  background-color: var(--background);
  border: 1px solid var(--border);
  padding: 40px 28px 34px 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}}
.controls-stage {{
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100px;
}}
.flat-row {{
  padding: 12px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
}}
/* Exact concentric raised capsule: inner height 64px (r=32), pad 12px -> outer r=44px */
.raised-capsule {{
  border-radius: 44px;
  padding: 12px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
}}
.btn-icon {{
  width: 64px;
  height: 64px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}}
.btn-pill {{
  height: 64px;
  padding: {pill_pad};
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 24px;
  font-weight: 500;
  white-space: nowrap;
}}
/* Segmented control: height 64px (r=32), pad 6px -> thumb height 52px (r=26) */
.seg-track {{
  height: 64px;
  padding: 6px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}}
.seg-opt {{
  height: 52px;
  padding: {seg_pad};
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 23px;
  font-weight: 500;
  color: var(--muted-foreground);
  white-space: nowrap;
}}
.seg-opt.on {{
  color: var(--foreground);
}}
.spec-label {{
  font-size: 46px;
  padding-left: 8px;
}}
"""
    body = f"""
<div class="canvas-root warm-dot-canvas frame-outline-light">
  <div class="header">
    <div class="wordmark">Sunbeam</div>
    <h1 class="{t_cls}" style="font-size: {t_size}px;">{esc(title)}</h1>
  </div>
  <div id="specimen-stage" class="compare-grid">
    <div class="spec-card">
      <div class="controls-stage">
        <div class="flat-row">
          <div class="material-face-flat btn-icon">{ico_sliders}</div>
          <div class="material-face-flat btn-pill">{ico_share}<span>{lbl_share}</span></div>
          <div class="material-well-flat seg-track">
            <div class="material-thumb-flat seg-opt on">{lbl_day}</div>
            <div class="seg-opt">{lbl_week}</div>
          </div>
        </div>
      </div>
      <div class="{lbl_cls} spec-label">{lbl_flat}</div>
    </div>
    <div class="spec-card">
      <div class="controls-stage">
        <div class="material-panel raised-capsule">
          <div class="material-face-raised btn-icon">{ico_sliders}</div>
          <div class="material-face-primary-raised btn-pill">{ico_share}<span>{lbl_share}</span></div>
          <div class="material-well-raised seg-track">
            <div class="material-thumb-raised seg-opt on">{lbl_day}</div>
            <div class="seg-opt">{lbl_week}</div>
          </div>
        </div>
      </div>
      <div class="{lbl_cls} spec-label">{lbl_raised}</div>
    </div>
  </div>
</div>
"""
    return wrap_html(lang, css, extra, body)


def foundation_language(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    """A3: Core Sunbeam grammar — calm paper, warm-ink state, ONE yellow primary action on a raised focus bar."""
    ico_check = icon_svg(icons, "check", 26, 1.8)
    ico_sun = icon_svg(icons, "sun", 28, 1.35)
    lbl_state = txt(lang, "Warm ink", "暖墨状态")
    lbl_action = txt(lang, "Publish", "发布")
    lbl_cancel = txt(lang, "Draft", "草稿")
    lbl_on = txt(lang, "Active", "已启用")

    extra = """
.lang-stage {
  position: absolute;
  left: 500px;
  top: 72px;
  width: 632px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.flat-band {
  border-radius: 36px;
  background: var(--canvas);
  border: 1px solid var(--border);
  padding: 30px 34px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.band-left {
  display: flex;
  align-items: center;
  gap: 18px;
}
.ink-check {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: var(--foreground);
  color: var(--background);
  display: flex;
  align-items: center;
  justify-content: center;
}
.band-text {
  font-size: 28px;
  font-weight: 500;
  color: var(--foreground);
}
/* Oversized ink switch: height 50px, pad 5px -> knob 40px */
.sw-ink {
  width: 92px;
  height: 50px;
  border-radius: 9999px;
  background: var(--foreground);
  padding: 5px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
}
.sw-knob {
  width: 40px;
  height: 40px;
  border-radius: 9999px;
  background: var(--card);
}
/* Raised layer with exact concentric geometry: inner height 74px (r=37), pad 22px -> outer r=59px */
.raised-layer {
  border-radius: 44px;
  padding: 32px 34px;
  display: flex;
  flex-direction: column;
  gap: 26px;
}
.layer-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.layer-title {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 28px;
  font-weight: 500;
  color: var(--foreground);
}
.layer-status {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 24px;
  color: var(--muted-foreground);
}
.dot-ok {
  width: 14px;
  height: 14px;
  border-radius: 9999px;
  background: var(--success);
}
.action-row {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 16px;
}
.lbtn {
  height: 70px;
  padding: 0 34px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  font-weight: 500;
}
"""
    specimen = f"""
<div class="lang-stage">
  <div class="flat-band">
    <div class="band-left">
      <div class="ink-check">{ico_check}</div>
      <div class="band-text">{lbl_state}</div>
    </div>
    <div class="sw-ink"><div class="sw-knob"></div></div>
  </div>
  <div class="material-panel raised-layer">
    <div class="layer-row">
      <div class="layer-title material-text">{ico_sun}<span>Sunbeam</span></div>
      <div class="layer-status"><span class="dot-ok"></span><span>{lbl_on}</span></div>
    </div>
    <div class="material-groove"></div>
    <div class="action-row">
      <div class="material-face-raised lbtn">{lbl_cancel}</div>
      <div class="material-face-primary-raised lbtn">{lbl_action}</div>
    </div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen, bg_class="warm-paper")


def foundation_color(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    """A3: Warm-ink 5-step tonal ramp + proportional single yellow primary block."""
    lbl_primary = txt(lang, "Primary action", "唯一主操作")
    swatches = [
        ("var(--ink-50)", "var(--border)", "var(--muted-foreground)", "50"),
        ("var(--ink-100)", "var(--border)", "var(--muted-foreground)", "100"),
        ("var(--ink-300)", "transparent", "var(--ink-800)", "300"),
        ("var(--ink-500)", "transparent", "var(--ink-50)", "500"),
        ("var(--ink-900)", "transparent", "var(--ink-50)", "900"),
    ]
    bars = "".join(
        f'<div class="swatch" style="background:{bg};border-color:{bd};color:{fg};">'
        f'<span class="mono sw-num">{num}</span></div>'
        for bg, bd, fg, num in swatches
    )

    extra = """
.color-stage {
  position: absolute;
  left: 500px;
  top: 76px;
  width: 632px;
  height: 478px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}
.ink-ramp {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 14px;
}
.swatch {
  border-radius: 26px;
  border: 1px solid transparent;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
}
.sw-num {
  font-size: 23px;
  font-weight: 400;
}
.primary-strip {
  height: 112px;
  border-radius: 30px;
  background: var(--primary);
  color: var(--primary-foreground);
  padding: 0 34px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.primary-name {
  font-size: 28px;
  font-weight: 500;
}
.primary-hex {
  font-size: 24px;
  color: var(--ink-800);
}
"""
    specimen = f"""
<div class="color-stage">
  <div class="ink-ramp">{bars}</div>
  <div class="primary-strip">
    <span class="primary-name">{lbl_primary}</span>
    <span class="mono primary-hex">#FFCC00</span>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen, bg_class="warm-paper")


def foundation_typography(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    """A3: Localized Sunbeam typography specimen (Fraunces / IBM Plex Sans / JetBrains Mono + CJK)."""
    if lang == "zh":
        glyph = "日光"
        glyph_cls = "title-zh"
        glyph_size = "116px"
        row1_left, row1_right = "IBM Plex Sans", "界面与正文"
        row2_left, row2_right = "JetBrains Mono", "012345"
    else:
        glyph = "Aa"
        glyph_cls = "title-latin"
        glyph_size = "144px"
        row1_left, row1_right = "IBM Plex Sans", "Interface"
        row2_left, row2_right = "JetBrains Mono", "012345"

    extra = f"""
.type-card {{
  position: absolute;
  left: 500px;
  top: 72px;
  width: 632px;
  height: 486px;
  border-radius: 40px;
  padding: 40px 44px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}}
.glyph-row {{
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}}
.big-glyph {{
  font-size: {glyph_size};
  line-height: 0.96;
}}
.glyph-face {{
  font-size: 24px;
  color: var(--muted-foreground);
}}
.spec-rows {{
  display: flex;
  flex-direction: column;
  gap: 22px;
}}
.t-row {{
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}}
.t-sans {{
  font-size: 30px;
  font-weight: 500;
  color: var(--foreground);
}}
.t-mono {{
  font-size: 27px;
  color: var(--foreground);
}}
.t-role {{
  font-size: 24px;
  color: var(--muted-foreground);
}}
"""
    specimen = f"""
<div class="material-panel type-card">
  <div class="glyph-row">
    <div class="{glyph_cls} big-glyph">{glyph}</div>
    <div class="glyph-face">Fraunces</div>
  </div>
  <div class="material-groove"></div>
  <div class="spec-rows">
    <div class="t-row">
      <span class="t-sans">{row1_left}</span>
      <span class="t-role">{row1_right}</span>
    </div>
    <div class="t-row">
      <span class="mono t-mono">{row2_left}</span>
      <span class="mono t-role tabular">{row2_right}</span>
    </div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen, bg_class="warm-paper")


def foundation_shape(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    """A3: Mathematically exact concentric nested radii (r_outer=72, p=24 -> r_mid=48, p=24 -> r_inner=24)."""
    formula_lbl = txt(lang, "Concentric", "同心圆角")

    extra = """
/* Exact concentric math:
   outer: r = 72px, padding = 24px
   mid:   r = 72 - 24 = 48px, padding = 24px
   inner: r = 48 - 24 = 24px */
.shape-outer {
  position: absolute;
  left: 510px;
  top: 72px;
  width: 620px;
  height: 486px;
  border-radius: 72px;
  padding: 24px;
  background: var(--canvas);
  border: 2px solid var(--ink-300);
  display: flex;
}
.shape-mid {
  width: 100%;
  height: 100%;
  border-radius: 48px;
  padding: 24px;
  background: var(--secondary);
  border: 2px solid var(--ink-400);
  display: flex;
}
.shape-inner {
  width: 100%;
  height: 100%;
  border-radius: 24px;
  padding: 36px 40px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.shape-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.shape-caption {
  font-size: 26px;
  font-weight: 500;
  color: var(--muted-foreground);
}
.shape-formula {
  font-size: 56px;
  font-weight: 400;
  color: var(--foreground);
  letter-spacing: -0.02em;
}
.shape-nums {
  display: flex;
  align-items: center;
  gap: 28px;
  font-size: 24px;
  color: var(--muted-foreground);
}
.shape-nums strong {
  font-weight: 500;
  color: var(--foreground);
}
"""
    specimen = f"""
<div class="shape-outer">
  <div class="shape-mid">
    <div class="material-panel shape-inner">
      <div class="shape-top">
        <span class="shape-caption">{formula_lbl}</span>
        <span class="mono shape-caption">p = 24</span>
      </div>
      <div class="mono shape-formula">r − p</div>
      <div class="mono shape-nums tabular">
        <span><strong>72</strong></span>
        <span>→</span>
        <span><strong>48</strong></span>
        <span>→</span>
        <span><strong>24</strong></span>
      </div>
    </div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen, bg_class="warm-paper")


def foundation_motion(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    """A3: Crisp Sunbeam spring & ease-out curve specimen + localized 24px+ duration tokens."""
    lbl_curve = txt(lang, "Spring", "弹簧曲线")
    lbl_press = txt(lang, "Press", "按压")
    lbl_dialog = txt(lang, "Dialog", "对话框")

    extra = """
.motion-card {
  position: absolute;
  left: 500px;
  top: 72px;
  width: 632px;
  height: 486px;
  border-radius: 40px;
  padding: 36px 42px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.motion-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}
.motion-lbl {
  font-size: 26px;
  font-weight: 500;
  color: var(--foreground);
}
.motion-ms {
  font-size: 26px;
  color: var(--muted-foreground);
}
.curve-box {
  width: 100%;
  height: 248px;
}
.motion-foot {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}
.timing-cell {
  border-radius: 18px;
  padding: 18px 24px;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}
.timing-k {
  font-size: 24px;
  color: var(--muted-foreground);
}
.timing-v {
  font-size: 26px;
  font-weight: 500;
  color: var(--foreground);
}
"""
    specimen = f"""
<div class="material-panel motion-card">
  <div class="motion-head">
    <span class="motion-lbl material-text">{lbl_curve}</span>
    <span class="mono motion-ms tabular">&lt; 100ms</span>
  </div>
  <svg class="curve-box" viewBox="0 0 540 240" fill="none">
    <line x1="20" y1="212" x2="520" y2="212" stroke="var(--border)" stroke-width="2" />
    <line x1="20" y1="28" x2="20" y2="212" stroke="var(--border)" stroke-width="2" />
    <line x1="20" y1="54" x2="520" y2="54" stroke="var(--ink-300)" stroke-width="1.5" stroke-dasharray="6 8" />
    <!-- Ease-out exit curve (muted) -->
    <path d="M 20 212 C 110 72, 240 54, 520 54" stroke="var(--ink-400)" stroke-width="3.5" stroke-linecap="round" />
    <!-- Primary spring curve with subtle overshoot settling into detent -->
    <path d="M 20 212 C 90 12, 165 24, 245 48 C 320 68, 395 54, 520 54" stroke="var(--foreground)" stroke-width="5" stroke-linecap="round" />
    <circle cx="20" cy="212" r="8" fill="var(--foreground)" />
    <circle cx="520" cy="54" r="10" fill="var(--primary)" stroke="var(--foreground)" stroke-width="3" />
  </svg>
  <div class="motion-foot">
    <div class="material-well-raised timing-cell">
      <span class="timing-k">{lbl_press}</span>
      <span class="mono timing-v tabular">120ms</span>
    </div>
    <div class="material-well-raised timing-cell">
      <span class="timing-k">{lbl_dialog}</span>
      <span class="mono timing-v tabular">240ms</span>
    </div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen, bg_class="warm-paper")


def foundation_copy(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    """A3: Quiet interface copy rewrite comparison in the card's language."""
    ico_ok = icon_svg(icons, "check", 26, 1.8)
    ico_no = icon_svg(icons, "x", 26, 1.8)

    lbl_ok = txt(lang, "Clear", "简洁")
    lbl_no = txt(lang, "Wordy", "冗余")
    good_text = txt(lang, "Save", "保存")
    bad_text = txt(lang, "Click here to save changes", "点击此处立即保存更改")
    good_cls = "title-zh" if lang == "zh" else "title-latin"

    extra = """
.copy-stack {
  position: absolute;
  left: 500px;
  top: 86px;
  width: 632px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.copy-good {
  border-radius: 36px;
  padding: 36px 40px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.copy-bad {
  border-radius: 36px;
  padding: 32px 40px;
  background: var(--canvas);
  border: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.copy-tag {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 24px;
  font-weight: 500;
}
.tag-ok {
  color: var(--success);
}
.tag-no {
  color: var(--danger);
}
.good-sample {
  font-size: 64px;
  line-height: 1.08;
  color: var(--foreground);
}
.bad-sample {
  font-size: 32px;
  line-height: 1.3;
  color: var(--muted-foreground);
  text-decoration: line-through;
  text-decoration-thickness: 2px;
  text-decoration-color: var(--ink-400);
}
"""
    specimen = f"""
<div class="copy-stack">
  <div class="material-panel copy-good">
    <div class="copy-tag tag-ok">{ico_ok}<span>{lbl_ok}</span></div>
    <div class="{good_cls} good-sample">{good_text}</div>
  </div>
  <div class="copy-bad">
    <div class="copy-tag tag-no">{ico_no}<span>{lbl_no}</span></div>
    <div class="bad-sample">{bad_text}</div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen, bg_class="warm-paper")


def foundation_agents(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    """A3: Always-dark --substrate raised card with 4 oversized lines of JetBrains Mono skill/token text (zero yellow dot)."""
    ico_term = icon_svg(icons, "terminal", 28, 1.4)
    lbl_spec = txt(lang, "Tokens & Skills", "令牌与技能")
    c_tokens = txt(lang, "# semantic tokens", "# 语义设计令牌")
    c_skill = txt(lang, "# component rules", "# 组件使用规范")

    extra = """
.agent-stage {
  position: absolute;
  left: 492px;
  top: 76px;
  width: 642px;
  height: 478px;
  border-radius: 40px;
  background: var(--substrate);
  border: 1px solid var(--substrate-edge);
  box-shadow: var(--shadow-5);
  padding: 36px 40px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: var(--substrate-hi);
}
.agent-head {
  display: flex;
  align-items: center;
  gap: 14px;
  padding-bottom: 22px;
  border-bottom: 1px solid var(--substrate-line);
  color: var(--substrate-muted);
  font-size: 24px;
  font-weight: 500;
}
.code-lines {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin: auto 0;
}
.code-line {
  font-size: 25px;
  line-height: 1.35;
  white-space: nowrap;
}
.c-muted {
  color: var(--ink-300);
}
.c-hi {
  color: var(--substrate-hi);
}
.c-ink {
  color: var(--substrate-ink);
}
"""
    specimen = f"""
<div class="agent-stage">
  <div class="agent-head">
    {ico_term}
    <span>{lbl_spec}</span>
  </div>
  <div class="mono code-lines">
    <div class="code-line c-muted">{c_tokens}</div>
    <div class="code-line c-hi">tokens/sunbeam.json</div>
    <div class="code-line c-muted">{c_skill}</div>
    <div class="code-line c-ink">skills/sunbeam/SKILL.md</div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen, bg_class="warm-paper")


def foundation_sounds(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    """A2: The two impacts of a raised switch on the studio's dark display."""
    switch = txt(lang, "Switch on", "打开开关")
    flat, raised = txt(lang, "Flat", "平面"), txt(lang, "Raised", "浮起")
    # Absolute peaks of toggleOn, grouped into 60 bins for a legible feed preview.
    peaks = [
        23, 39, 38, 11, 10, 11, 12, 5, 6, 2, 2, 2, 1, 47, 59, 41, 27, 25, 23, 21,
        16, 15, 12, 11, 10, 8, 7, 6, 6, 5, 5, 4, 3, 3, 3, 2, 2, 2, 2, 1, 1, 1,
        1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    ]
    bars = "".join(
        f'<path d="M {4 + 8*i} {88 - 11*peak**0.5:.1f} V {88 + 11*peak**0.5:.1f}"/>'
        for i, peak in enumerate(peaks)
    )
    extra = """
.sound-panel {
  position: absolute;
  left: 500px; top: 100px;
  width: 632px;
  padding: 24px;
  border-radius: 52px;
  font-size: 26px;
  font-weight: 500;
}
.sound-screen {
  padding: 26px 34px;
  background: var(--substrate-surface);
  border-radius: 32px;
  color: var(--substrate-hi);
}
.sound-trace { width: 100%; display: block; margin-top: 12px; }
.sound-row { display: flex; align-items: center; justify-content: space-between; }
.sound-footer { margin: 22px 6px 4px; }
.sound-toggle { display: flex; border-radius: 52px; padding: 8px; }
.sound-toggle span { padding: 16px 38px; border-radius: 44px; }
.sound-play { display: grid; place-items: center; border-radius: 50%; width: 84px; height: 84px; }
"""
    specimen = f"""
<div class="material-panel sound-panel">
  <div class="sound-screen">
    <div class="sound-row"><span>{switch}</span><span class="mono">toggleOn</span></div>
    <svg class="sound-trace" viewBox="0 0 480 176" stroke="var(--primary)" stroke-linecap="round" stroke-width="5">{bars}</svg>
  </div>
  <div class="sound-row sound-footer">
    <div class="material-well-raised sound-toggle">
      <span>{flat}</span><span class="material-thumb-raised">{raised}</span>
    </div>
    <div class="sound-play material-face-primary-raised">
      <svg width="38" height="38" viewBox="0 0 38 38"><path d="M8 3L35 19L8 35Z" fill="currentColor"/></svg>
    </div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


FOUNDATION_BUILDERS: Dict[str, Callable[[str, str, str, Dict[str, str]], str]] = {
    "agents": foundation_agents,
    "color": foundation_color,
    "copy": foundation_copy,
    "language": foundation_language,
    "material": foundation_material,
    "motion": foundation_motion,
    "photographs": foundation_photographs,
    "shape": foundation_shape,
    "sounds": foundation_sounds,
    "typography": foundation_typography,
}
