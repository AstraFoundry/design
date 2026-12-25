"""Bespoke A2 macro specimens for 13 Sunbeam action, toggle, control, and motion components."""

from __future__ import annotations

from typing import Callable, Dict

from .core import a2_card, icon_svg, txt


def comp_button(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_share = icon_svg(icons, "share", 28, 1.4)
    ico_dl = icon_svg(icons, "download", 28, 1.4)
    ico_plus = icon_svg(icons, "plus", 30, 1.5)
    lbl_save = txt(lang, "Publish", "发布")
    lbl_export = txt(lang, "Export", "导出")
    lbl_cancel = txt(lang, "Cancel", "取消")

    extra = """
.btn-stage {
  position: absolute;
  left: 492px;
  top: 132px;
  width: 650px;
  border-radius: 52px;
  padding: 44px;
  display: flex;
  flex-direction: column;
  gap: 26px;
}
.btn-row {
  display: flex;
  align-items: center;
  gap: 18px;
}
.b-pill {
  height: 82px;
  padding: 0 38px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  font-size: 28px;
  font-weight: 500;
  white-space: nowrap;
}
.b-circle {
  width: 82px;
  height: 82px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.b-ghost {
  height: 76px;
  padding: 0 32px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 27px;
  font-weight: 500;
  color: var(--muted-foreground);
  background: transparent;
}
.b-flat-row {
  border-radius: 28px;
  background: var(--background);
  border: 1px solid var(--border);
  padding: 16px 20px;
  display: flex;
  align-items: center;
  gap: 16px;
}
.b-flat-pill {
  height: 70px;
  padding: 0 32px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 26px;
  font-weight: 500;
}
"""
    specimen = f"""
<div class="material-panel btn-stage">
  <div class="btn-row">
    <div class="material-face-primary-raised b-pill">{ico_share}<span>{lbl_save}</span></div>
    <div class="material-face-raised b-pill">{ico_dl}<span>{lbl_export}</span></div>
    <div class="material-face-raised b-circle">{ico_plus}</div>
  </div>
  <div class="material-groove"></div>
  <div class="b-flat-row">
    <div class="material-face-flat b-flat-pill">{lbl_export}</div>
    <div class="b-ghost">{lbl_cancel}</div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_toggle(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_b = icon_svg(icons, "bold", 34, 1.6)
    ico_i = icon_svg(icons, "italic", 34, 1.5)
    ico_u = icon_svg(icons, "underline", 34, 1.5)
    ico_star = icon_svg(icons, "star", 30, 1.5)
    lbl_pin = txt(lang, "Pinned", "已置顶")
    lbl_fmt = txt(lang, "Format", "文本样式")

    extra = """
.tgl-stage {
  position: absolute;
  left: 496px;
  top: 132px;
  width: 636px;
  border-radius: 48px;
  padding: 44px;
  display: flex;
  flex-direction: column;
  gap: 32px;
}
.tgl-label {
  font-size: 26px;
  font-weight: 500;
  color: var(--muted-foreground);
}
.tgl-row {
  display: flex;
  align-items: center;
  gap: 18px;
}
.tgl-btn {
  width: 96px;
  height: 96px;
  border-radius: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.tgl-on {
  background: var(--foreground);
  color: var(--background);
  box-shadow: var(--shadow-2);
}
.tgl-pill {
  height: 82px;
  padding: 0 34px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  gap: 14px;
  font-size: 27px;
  font-weight: 500;
  background: var(--foreground);
  color: var(--background);
  align-self: flex-start;
}
"""
    specimen = f"""
<div class="material-panel tgl-stage">
  <div class="tgl-label material-text">{lbl_fmt}</div>
  <div class="tgl-row">
    <div class="tgl-btn tgl-on">{ico_b}</div>
    <div class="material-face-raised tgl-btn">{ico_i}</div>
    <div class="material-face-raised tgl-btn">{ico_u}</div>
  </div>
  <div class="material-groove"></div>
  <div class="tgl-pill">{ico_star}<span>{lbl_pin}</span></div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_toggle_group(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_l = icon_svg(icons, "align-left", 34, 1.5)
    ico_c = icon_svg(icons, "align-center", 34, 1.5)
    ico_r = icon_svg(icons, "align-right", 34, 1.5)
    lbl_align = txt(lang, "Alignment", "对齐方式")
    lbl_center = txt(lang, "Center", "居中对齐")

    extra = """
.tg-card {
  position: absolute;
  left: 496px;
  top: 148px;
  width: 636px;
  border-radius: 48px;
  padding: 44px;
  display: flex;
  flex-direction: column;
  gap: 32px;
}
.tg-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}
.tg-k {
  font-size: 26px;
  color: var(--muted-foreground);
}
.tg-v {
  font-size: 26px;
  font-weight: 500;
  color: var(--foreground);
}
/* Concentric track: height 116px (r=34), padding 10px -> thumb height 96px (r=24) */
.tg-well {
  height: 116px;
  padding: 10px;
  border-radius: 34px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.tg-item {
  border-radius: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--muted-foreground);
}
.tg-item.active {
  color: var(--foreground);
}
"""
    specimen = f"""
<div class="material-panel tg-card">
  <div class="tg-head">
    <span class="tg-k material-text">{lbl_align}</span>
    <span class="tg-v material-text">{lbl_center}</span>
  </div>
  <div class="material-well-raised tg-well">
    <div class="tg-item">{ico_l}</div>
    <div class="material-thumb-raised tg-item active">{ico_c}</div>
    <div class="tg-item">{ico_r}</div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_segmented(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    opts = (txt(lang, "Day", "日"), txt(lang, "Week", "周"), txt(lang, "Month", "月"))
    lbl_scale = txt(lang, "View range", "时间范围")

    extra = """
.seg-panel {
  position: absolute;
  left: 492px;
  top: 152px;
  width: 644px;
  border-radius: 52px;
  padding: 46px 42px;
  display: flex;
  flex-direction: column;
  gap: 32px;
}
.seg-cap {
  font-size: 26px;
  font-weight: 500;
  color: var(--muted-foreground);
  padding-left: 8px;
}
/* Concentric pill track: height 108px (r=54), pad 8px -> thumb height 92px (r=46) */
.seg-big-well {
  height: 108px;
  padding: 8px;
  border-radius: 9999px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
}
.seg-big-opt {
  height: 92px;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  font-weight: 500;
  color: var(--muted-foreground);
}
.seg-big-opt.active {
  color: var(--foreground);
}
"""
    specimen = f"""
<div class="material-panel seg-panel">
  <div class="seg-cap material-text">{lbl_scale}</div>
  <div class="material-well-raised seg-big-well">
    <div class="seg-big-opt">{opts[0]}</div>
    <div class="material-thumb-raised seg-big-opt active">{opts[1]}</div>
    <div class="seg-big-opt">{opts[2]}</div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_toolbar(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_b = icon_svg(icons, "bold", 30, 1.55)
    ico_i = icon_svg(icons, "italic", 30, 1.5)
    ico_link = icon_svg(icons, "link", 28, 1.45)
    ico_share = icon_svg(icons, "share", 26, 1.45)
    lbl_pub = txt(lang, "Share", "分享")

    extra = """
/* Quiet flat document page bleeding right, with floating raised Toolbar hovering above it */
.doc-sheet {
  position: absolute;
  left: 520px;
  top: 236px;
  width: 720px;
  height: 440px;
  border-radius: 36px 0 0 0;
  background: var(--card);
  border-top: 1px solid var(--border);
  border-left: 1px solid var(--border);
  padding: 52px 48px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}
.doc-line {
  height: 18px;
  border-radius: 9999px;
  background: var(--secondary);
}
/* Concentric toolbar panel: controls height 80px (r=40), pad 16px -> outer r=56px */
.tb-panel {
  position: absolute;
  left: 486px;
  top: 130px;
  border-radius: 56px;
  padding: 16px;
  display: inline-flex;
  align-items: center;
  gap: 14px;
  z-index: 4;
}
.tb-icon {
  width: 80px;
  height: 80px;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.tb-icon.active {
  background: var(--foreground);
  color: var(--background);
}
.tb-sep {
  height: 46px;
  margin: 0 4px;
}
.tb-cta {
  height: 80px;
  padding: 0 36px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 27px;
  font-weight: 500;
  white-space: nowrap;
}
"""
    specimen = f"""
<div class="doc-sheet">
  <div class="doc-line" style="width: 58%; background: var(--ink-200);"></div>
  <div class="doc-line" style="width: 86%;"></div>
  <div class="doc-line" style="width: 74%;"></div>
  <div class="doc-line" style="width: 62%;"></div>
</div>
<div class="material-panel tb-panel">
  <div class="tb-icon active">{ico_b}</div>
  <div class="material-face-raised tb-icon">{ico_i}</div>
  <div class="material-face-raised tb-icon">{ico_link}</div>
  <div class="material-groove-v tb-sep"></div>
  <div class="material-face-primary-raised tb-cta">{ico_share}<span>{lbl_pub}</span></div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_panel(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_sliders = icon_svg(icons, "sliders", 30, 1.4)
    ico_layers = icon_svg(icons, "layers", 30, 1.4)
    ico_sun = icon_svg(icons, "sun", 30, 1.4)
    lbl_raised = txt(lang, "Raised layer", "浮起面板")
    lbl_apply = txt(lang, "Apply", "应用")
    lbl_reset = txt(lang, "Reset", "重置")

    extra = """
/* Flat page frame beneath to showcase Panel's raised elevation */
.flat-under {
  position: absolute;
  left: 536px;
  top: 76px;
  width: 700px;
  height: 478px;
  border-radius: 36px 0 0 36px;
  background: var(--background);
  border: 1px solid var(--border);
  border-right: none;
}
/* Sunbeam Panel scaled ~2x: tile(28*2=56px), pad 16px -> inner pills 40*2=80px (r=40), 56 - 16 = 40 exact! */
.sb-panel {
  position: absolute;
  left: 488px;
  top: 152px;
  width: 644px;
  border-radius: 56px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.panel-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 10px 0 10px;
}
.panel-title {
  font-size: 28px;
  font-weight: 500;
  color: var(--foreground);
}
.panel-icons {
  display: flex;
  gap: 12px;
}
.p-chip {
  width: 64px;
  height: 64px;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.panel-bar {
  display: flex;
  align-items: center;
  gap: 16px;
}
.p-btn {
  flex: 1;
  height: 80px;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 27px;
  font-weight: 500;
}
"""
    specimen = f"""
<div class="flat-under"></div>
<div class="material-panel sb-panel">
  <div class="panel-top">
    <span class="panel-title material-text">{lbl_raised}</span>
    <div class="panel-icons">
      <div class="material-face-raised p-chip">{ico_sliders}</div>
      <div class="material-face-raised p-chip">{ico_layers}</div>
      <div class="material-face-raised p-chip">{ico_sun}</div>
    </div>
  </div>
  <div class="material-groove"></div>
  <div class="panel-bar">
    <div class="material-face-raised p-btn">{lbl_reset}</div>
    <div class="material-face-primary-raised p-btn">{lbl_apply}</div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_kbd(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    lbl_cmd = txt(lang, "Search", "搜索命令")
    lbl_run = txt(lang, "Run action", "执行操作")

    extra = """
.kbd-stage {
  position: absolute;
  left: 504px;
  top: 112px;
  width: 628px;
  display: flex;
  flex-direction: column;
  gap: 28px;
}
.kbd-card {
  border-radius: 38px;
  padding: 34px 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.kbd-desc {
  font-size: 30px;
  font-weight: 500;
  color: var(--foreground);
}
.kbd-pair {
  display: inline-flex;
  align-items: center;
  gap: 14px;
}
.keycap {
  min-width: 96px;
  height: 96px;
  padding: 0 26px;
  border-radius: 24px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: "IBM Plex Sans", sans-serif;
  font-size: 42px;
  font-weight: 500;
  line-height: 1;
}
.plus-sign {
  font-size: 30px;
  color: var(--faint);
}
"""
    specimen = f"""
<div class="kbd-stage">
  <div class="material-panel kbd-card">
    <span class="kbd-desc material-text">{lbl_cmd}</span>
    <div class="kbd-pair">
      <div class="material-kbd keycap">⌘</div>
      <span class="plus-sign">+</span>
      <div class="material-kbd keycap">K</div>
    </div>
  </div>
  <div class="material-panel kbd-card">
    <span class="kbd-desc material-text">{lbl_run}</span>
    <div class="kbd-pair">
      <div class="material-kbd keycap">⇧</div>
      <span class="plus-sign">+</span>
      <div class="material-kbd keycap">↵</div>
    </div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_switch(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    row1 = txt(lang, "Auto-save", "自动保存")
    row2 = txt(lang, "Reduce motion", "减少动态效果")

    extra = """
.sw-panel {
  position: absolute;
  left: 496px;
  top: 122px;
  width: 636px;
  border-radius: 48px;
  padding: 46px 48px;
  display: flex;
  flex-direction: column;
  gap: 36px;
}
.sw-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}
.sw-lbl {
  font-size: 32px;
  font-weight: 500;
  color: var(--foreground);
}
.sw-lbl.muted {
  color: var(--muted-foreground);
  font-weight: 400;
}
/* Macro switch: 120x66, pad 7px -> knob 52x52 */
.sw-track-on {
  width: 120px;
  height: 66px;
  border-radius: 9999px;
  background: var(--foreground);
  padding: 7px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  box-shadow: inset 0 2px 4px rgb(0 0 0 / 0.25);
  flex-shrink: 0;
}
.sw-track-off {
  width: 120px;
  height: 66px;
  border-radius: 9999px;
  padding: 7px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  flex-shrink: 0;
}
.sw-thumb {
  width: 52px;
  height: 52px;
  border-radius: 9999px;
}
"""
    specimen = f"""
<div class="material-panel sw-panel">
  <div class="sw-row">
    <span class="sw-lbl material-text">{row1}</span>
    <div class="sw-track-on">
      <div class="material-thumb-raised sw-thumb"></div>
    </div>
  </div>
  <div class="material-groove"></div>
  <div class="sw-row">
    <span class="sw-lbl muted">{row2}</span>
    <div class="material-well-raised sw-track-off">
      <div class="material-thumb-raised sw-thumb"></div>
    </div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_checkbox(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_chk = icon_svg(icons, "check", 32, 2.0)
    ico_min = icon_svg(icons, "minus", 32, 2.0)
    r1 = txt(lang, "Email updates", "邮件更新通知")
    r2 = txt(lang, "Weekly digest", "每周摘要汇总")
    r3 = txt(lang, "Beta releases", "测试版本推送")

    extra = """
.cb-panel {
  position: absolute;
  left: 496px;
  top: 98px;
  width: 636px;
  border-radius: 48px;
  padding: 46px 48px;
  display: flex;
  flex-direction: column;
  gap: 32px;
}
.cb-row {
  display: flex;
  align-items: center;
  gap: 24px;
}
.cb-box {
  width: 54px;
  height: 54px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.cb-checked {
  background: var(--foreground);
  color: var(--background);
  box-shadow: var(--shadow-1);
}
.cb-label {
  font-size: 31px;
  font-weight: 500;
  color: var(--foreground);
}
.cb-label.muted {
  color: var(--muted-foreground);
  font-weight: 400;
}
"""
    specimen = f"""
<div class="material-panel cb-panel">
  <div class="cb-row">
    <div class="cb-box cb-checked">{ico_chk}</div>
    <span class="cb-label material-text">{r1}</span>
  </div>
  <div class="material-groove"></div>
  <div class="cb-row">
    <div class="cb-box cb-checked">{ico_min}</div>
    <span class="cb-label material-text">{r2}</span>
  </div>
  <div class="material-groove"></div>
  <div class="cb-row">
    <div class="material-well-raised cb-box"></div>
    <span class="cb-label muted">{r3}</span>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_radio_group(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    r1 = txt(lang, "Light", "浅色外观")
    r2 = txt(lang, "Dark", "深色外观")
    r3 = txt(lang, "System", "跟随系统")

    extra = """
.rg-panel {
  position: absolute;
  left: 496px;
  top: 98px;
  width: 636px;
  border-radius: 48px;
  padding: 46px 48px;
  display: flex;
  flex-direction: column;
  gap: 32px;
}
.rg-row {
  display: flex;
  align-items: center;
  gap: 24px;
}
.rg-circle {
  width: 54px;
  height: 54px;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.rg-on {
  background: var(--foreground);
}
.rg-dot {
  width: 20px;
  height: 20px;
  border-radius: 9999px;
  background: var(--background);
}
.rg-lbl {
  font-size: 31px;
  font-weight: 500;
  color: var(--foreground);
}
.rg-lbl.muted {
  color: var(--muted-foreground);
  font-weight: 400;
}
"""
    specimen = f"""
<div class="material-panel rg-panel">
  <div class="rg-row">
    <div class="rg-circle rg-on"><div class="rg-dot"></div></div>
    <span class="rg-lbl material-text">{r1}</span>
  </div>
  <div class="material-groove"></div>
  <div class="rg-row">
    <div class="material-well-raised rg-circle"></div>
    <span class="rg-lbl muted">{r2}</span>
  </div>
  <div class="material-groove"></div>
  <div class="rg-row">
    <div class="material-well-raised rg-circle"></div>
    <span class="rg-lbl muted">{r3}</span>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_slider(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    lbl_1 = txt(lang, "Opacity", "不透明度")
    lbl_2 = txt(lang, "Blur radius", "柔化半径")

    extra = """
.sl-panel {
  position: absolute;
  left: 492px;
  top: 120px;
  width: 642px;
  border-radius: 48px;
  padding: 50px 52px;
  display: flex;
  flex-direction: column;
  gap: 48px;
}
.sl-group {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.sl-meta {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}
.sl-k {
  font-size: 28px;
  color: var(--muted-foreground);
}
.sl-v {
  font-size: 34px;
  font-weight: 500;
  color: var(--foreground);
}
.sl-track-wrap {
  position: relative;
  height: 54px;
  display: flex;
  align-items: center;
}
.sl-track {
  width: 100%;
  height: 18px;
  border-radius: 9999px;
  overflow: hidden;
}
.sl-fill {
  height: 100%;
  border-radius: 9999px;
  background: var(--foreground);
}
.sl-knob {
  position: absolute;
  top: 0;
  width: 54px;
  height: 54px;
  border-radius: 9999px;
  transform: translateX(-50%);
  box-shadow:
    inset 0 1.5px 0 var(--raised-highlight),
    var(--shadow-3);
}
"""
    specimen = f"""
<div class="material-panel sl-panel">
  <div class="sl-group">
    <div class="sl-meta">
      <span class="sl-k material-text">{lbl_1}</span>
      <span class="sl-v tabular material-text">72%</span>
    </div>
    <div class="sl-track-wrap">
      <div class="material-well-raised sl-track"><div class="sl-fill" style="width: 72%;"></div></div>
      <div class="material-thumb-raised sl-knob" style="left: 72%;"></div>
    </div>
  </div>
  <div class="sl-group">
    <div class="sl-meta">
      <span class="sl-k material-text">{lbl_2}</span>
      <span class="sl-v tabular material-text">36%</span>
    </div>
    <div class="sl-track-wrap">
      <div class="material-well-raised sl-track"><div class="sl-fill" style="width: 36%;"></div></div>
      <div class="material-thumb-raised sl-knob" style="left: 36%;"></div>
    </div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_spinner(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    lbl_sync = txt(lang, "Syncing workspace", "正在同步工作区")

    extra = """
.sp-stage {
  position: absolute;
  left: 504px;
  top: 132px;
  width: 626px;
  height: 366px;
  border-radius: 48px;
  padding: 48px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 34px;
}
.sp-row {
  display: flex;
  align-items: center;
  gap: 44px;
}
.sp-pill {
  height: 76px;
  padding: 0 34px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  gap: 16px;
  font-size: 27px;
  font-weight: 500;
  color: var(--foreground);
}
"""
    specimen = f"""
<div class="material-panel sp-stage">
  <div class="sp-row">
    <svg width="112" height="112" viewBox="0 0 112 112" fill="none">
      <circle cx="56" cy="56" r="44" stroke="var(--ink-200)" stroke-width="10" />
      <path d="M 56 12 A 44 44 0 0 1 100 56" stroke="var(--foreground)" stroke-width="10" stroke-linecap="round" />
    </svg>
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
      <circle cx="36" cy="36" r="28" stroke="var(--ink-200)" stroke-width="7" />
      <path d="M 36 8 A 28 28 0 0 1 64 36" stroke="var(--muted-foreground)" stroke-width="7" stroke-linecap="round" />
    </svg>
  </div>
  <div class="material-face-raised sp-pill">
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
      <circle cx="15" cy="15" r="11" stroke="var(--ink-200)" stroke-width="3.5" />
      <path d="M 15 4 A 11 11 0 0 1 26 15" stroke="var(--foreground)" stroke-width="3.5" stroke-linecap="round" />
    </svg>
    <span>{lbl_sync}</span>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_beui(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_spark = icon_svg(icons, "sparkles", 28, 1.45)
    w1 = txt(lang, "Motion", "流动")
    w2 = txt(lang, "for", "的")
    w3 = txt(lang, "agents", "智能体")
    lbl_think = txt(lang, "Generating tokens…", "正在生成令牌…")
    word_cls = "title-zh" if lang == "zh" else "title-latin"

    extra = """
.beui-stage {
  position: absolute;
  left: 492px;
  top: 108px;
  width: 642px;
  height: 414px;
  border-radius: 44px;
  background: var(--substrate);
  border: 1px solid var(--substrate-edge);
  box-shadow: var(--shadow-5);
  padding: 46px 48px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: var(--substrate-hi);
}
/* Stepped word-by-word TextReveal cascade */
.reveal-row {
  display: flex;
  align-items: baseline;
  gap: 18px;
  flex-wrap: wrap;
}
.rw {
  font-size: 62px;
  line-height: 1.1;
}
.rw-1 { color: var(--substrate-hi); opacity: 1; }
.rw-2 { color: var(--substrate-ink); opacity: 0.74; }
.rw-3 { color: var(--substrate-muted); opacity: 0.52; }
/* Agent ThinkingShimmer bar */
.shimmer-pill {
  border-radius: 24px;
  background: var(--substrate-raised);
  border: 1px solid var(--substrate-line);
  padding: 22px 28px;
  display: flex;
  align-items: center;
  gap: 16px;
}
.shimmer-icon {
  color: var(--primary);
  display: flex;
}
.shimmer-text {
  font-size: 27px;
  font-weight: 500;
  background: linear-gradient(90deg, var(--substrate-muted) 0%, var(--substrate-hi) 48%, var(--substrate-muted) 100%);
  -webkit-background-clip: text;
  color: transparent;
}
"""
    specimen = f"""
<div class="beui-stage">
  <div class="reveal-row">
    <span class="{word_cls} rw rw-1">{w1}</span>
    <span class="{word_cls} rw rw-2">{w2}</span>
    <span class="{word_cls} rw rw-3">{w3}</span>
  </div>
  <div class="shimmer-pill">
    <span class="shimmer-icon">{ico_spark}</span>
    <span class="shimmer-text">{lbl_think}</span>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


ACTION_BUILDERS: Dict[str, Callable[[str, str, str, Dict[str, str]], str]] = {
    "button": comp_button,
    "toggle": comp_toggle,
    "toggle-group": comp_toggle_group,
    "segmented": comp_segmented,
    "toolbar": comp_toolbar,
    "panel": comp_panel,
    "kbd": comp_kbd,
    "switch": comp_switch,
    "checkbox": comp_checkbox,
    "radio-group": comp_radio_group,
    "slider": comp_slider,
    "spinner": comp_spinner,
    "beui": comp_beui,
}
