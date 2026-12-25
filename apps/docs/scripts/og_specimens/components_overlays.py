"""Bespoke A2 macro specimens for 11 Sunbeam overlay, menu, toast, and preview components."""

from __future__ import annotations

from typing import Callable, Dict

from .core import a2_card, icon_svg, load_avatar_b64, txt


def comp_dialog(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    """Exact approved 02_dialog_en.jpg design, localized for both en and zh."""
    ico_x = icon_svg(icons, "x", 28, 1.35)
    d_title = txt(lang, "Publish release", "发布新版本")
    d_desc = txt(lang, "Changes go live for all workspaces.", "更改将同步到全部工作区。")
    d_val = txt(lang, "Autumn release", "秋季版本")
    d_cancel = txt(lang, "Cancel", "取消")
    d_ok = txt(lang, "Confirm", "确认")

    extra = """
.dialog-backdrop-stage {
  position: absolute;
  left: 516px;
  top: 46px;
  width: 740px;
  height: 630px;
  border-radius: 44px 0 0 0;
  background-color: color-mix(in srgb, var(--scrim) 9%, var(--background));
  border-top: 1px solid var(--border);
  border-left: 1px solid var(--border);
  overflow: hidden;
}
.stage-chrome-bar {
  position: absolute;
  top: 26px;
  left: 36px;
  display: flex;
  align-items: center;
  gap: 12px;
  opacity: 0.45;
}
.chrome-dot {
  width: 14px;
  height: 14px;
  border-radius: 9999px;
  background: var(--ink-300);
}
/* Exact concentric corners: r_outer=52px, padding=36px -> inner field r=16px */
.dialog-popup {
  position: absolute;
  left: 486px;
  top: 114px;
  width: 660px;
  border-radius: 52px;
  padding: 36px;
}
.dialog-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}
.dialog-title {
  font-size: 38px;
  font-weight: 500;
  line-height: 1.18;
  letter-spacing: -0.015em;
  color: var(--foreground);
}
.dialog-close {
  width: 52px;
  height: 52px;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--muted-foreground);
  flex-shrink: 0;
}
.dialog-desc {
  margin-top: 12px;
  font-size: 25px;
  line-height: 1.45;
  color: var(--muted-foreground);
}
.dialog-field {
  margin-top: 28px;
  height: 68px;
  border-radius: 16px;
  padding: 0 24px;
  display: flex;
  align-items: center;
  font-size: 25px;
  color: var(--foreground);
}
.dialog-divider {
  margin: 28px 0 26px 0;
}
.dialog-footer {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 16px;
}
.dialog-btn {
  height: 70px;
  padding: 0 36px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  font-weight: 500;
}
"""
    specimen = f"""
<div class="dialog-backdrop-stage">
  <div class="stage-chrome-bar">
    <div class="chrome-dot"></div>
    <div class="chrome-dot"></div>
    <div class="chrome-dot"></div>
  </div>
</div>
<div class="material-panel dialog-popup">
  <div class="dialog-head">
    <div class="dialog-title material-text">{d_title}</div>
    <div class="dialog-close">{ico_x}</div>
  </div>
  <div class="dialog-desc">{d_desc}</div>
  <div class="material-well-raised dialog-field">{d_val}</div>
  <div class="material-groove dialog-divider"></div>
  <div class="dialog-footer">
    <div class="material-face-raised dialog-btn">{d_cancel}</div>
    <div class="material-face-primary-raised dialog-btn">{d_ok}</div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_alert_dialog(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_warn = icon_svg(icons, "triangle-alert", 32, 1.6)
    a_title = txt(lang, "Delete workspace?", "确认删除工作区？")
    a_desc = txt(lang, "This action cannot be undone.", "删除后将无法恢复数据。")
    a_cancel = txt(lang, "Cancel", "取消")
    a_del = txt(lang, "Delete", "确认删除")

    extra = """
.ad-stage {
  position: absolute;
  left: 520px;
  top: 46px;
  width: 720px;
  height: 630px;
  border-radius: 44px 0 0 0;
  background-color: color-mix(in srgb, var(--scrim) 11%, var(--background));
  border-top: 1px solid var(--border);
  border-left: 1px solid var(--border);
}
.ad-popup {
  position: absolute;
  left: 486px;
  top: 132px;
  width: 656px;
  border-radius: 48px;
  padding: 40px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.ad-head {
  display: flex;
  align-items: center;
  gap: 18px;
}
.ad-icon {
  width: 64px;
  height: 64px;
  border-radius: 9999px;
  background: color-mix(in srgb, var(--danger) 12%, transparent);
  color: var(--danger);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.ad-title {
  font-size: 36px;
  font-weight: 500;
  color: var(--foreground);
}
.ad-desc {
  font-size: 26px;
  color: var(--muted-foreground);
  line-height: 1.4;
}
.ad-foot {
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  padding-top: 4px;
}
.ad-btn {
  height: 70px;
  padding: 0 34px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  font-weight: 500;
}
.ad-danger {
  background: var(--danger);
  color: var(--card);
  box-shadow: var(--raised-shadow);
}
"""
    specimen = f"""
<div class="ad-stage"></div>
<div class="material-panel ad-popup">
  <div class="ad-head">
    <div class="ad-icon">{ico_warn}</div>
    <div class="ad-title material-text">{a_title}</div>
  </div>
  <div class="ad-desc">{a_desc}</div>
  <div class="material-groove"></div>
  <div class="ad-foot">
    <div class="material-face-raised ad-btn">{a_cancel}</div>
    <div class="ad-btn ad-danger">{a_del}</div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_drawer(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_x = icon_svg(icons, "x", 26, 1.5)
    h_title = txt(lang, "Details", "详情面板")
    r1_k, r1_v = txt(lang, "Status", "状态"), txt(lang, "Published", "已发布")
    r2_k, r2_v = txt(lang, "Material", "材质"), txt(lang, "Raised", "浮起层")
    cta = txt(lang, "Done", "完成")

    extra = """
.dr-backdrop {
  position: absolute;
  left: 500px;
  top: 46px;
  width: 720px;
  height: 600px;
  border-radius: 44px 0 0 0;
  background-color: color-mix(in srgb, var(--scrim) 11%, var(--background));
  border-top: 1px solid var(--border);
  border-left: 1px solid var(--border);
}
/* Right-docked slide-over Drawer bleeding cleanly off right and bottom edges */
.dr-sheet {
  position: absolute;
  left: 626px;
  top: 46px;
  width: 600px;
  height: 600px;
  border-radius: 44px 0 0 0;
  padding: 36px 44px 76px 44px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.dr-grab {
  position: absolute;
  left: 16px;
  top: 230px;
  width: 6px;
  height: 84px;
  border-radius: 9999px;
  background: var(--ink-300);
}
.dr-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-right: 30px;
}
.dr-title {
  font-size: 36px;
  font-weight: 500;
  color: var(--foreground);
}
.dr-rows {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding-right: 30px;
}
.dr-row {
  display: flex;
  justify-content: space-between;
  font-size: 27px;
}
.dr-k { color: var(--muted-foreground); }
.dr-v { color: var(--foreground); font-weight: 500; }
.dr-cta {
  align-self: flex-start;
  height: 68px;
  padding: 0 36px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  font-size: 26px;
  font-weight: 500;
}
"""
    specimen = f"""
<div class="dr-backdrop"></div>
<div class="material-panel dr-sheet">
  <div class="dr-grab"></div>
  <div class="dr-head">
    <span class="dr-title material-text">{h_title}</span>
    <span style="color: var(--muted-foreground); display: flex;">{ico_x}</span>
  </div>
  <div class="material-groove"></div>
  <div class="dr-rows">
    <div class="dr-row"><span class="dr-k">{r1_k}</span><span class="dr-v">{r1_v}</span></div>
    <div class="dr-row"><span class="dr-k">{r2_k}</span><span class="dr-v">{r2_v}</span></div>
  </div>
  <div class="material-face-primary-raised dr-cta">{cta}</div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_popover(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_filter = icon_svg(icons, "sliders", 26, 1.5)
    lbl_btn = txt(lang, "Filter", "筛选")
    lbl_opt1 = txt(lang, "Compact grid", "紧凑视图")
    lbl_opt2 = txt(lang, "Show labels", "显示标签")

    extra = """
.pop-wrap {
  position: absolute;
  left: 508px;
  top: 86px;
  width: 620px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
}
.pop-trigger {
  height: 74px;
  padding: 0 30px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 27px;
  font-weight: 500;
  background: var(--foreground);
  color: var(--background);
}
.pop-card {
  width: 100%;
  border-radius: 40px;
  padding: 36px 40px;
  display: flex;
  flex-direction: column;
  gap: 28px;
}
.pop-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 28px;
  color: var(--foreground);
}
.pop-sw-on {
  width: 92px;
  height: 50px;
  border-radius: 9999px;
  background: var(--foreground);
  padding: 5px;
  display: flex;
  justify-content: flex-end;
}
.pop-sw-off {
  width: 92px;
  height: 50px;
  border-radius: 9999px;
  padding: 5px;
  display: flex;
  justify-content: flex-start;
}
.pop-knob {
  width: 40px;
  height: 40px;
  border-radius: 9999px;
}
"""
    specimen = f"""
<div class="pop-wrap">
  <div class="pop-trigger">{ico_filter}<span>{lbl_btn}</span></div>
  <div class="material-panel pop-card">
    <div class="pop-row">
      <span class="material-text">{lbl_opt1}</span>
      <div class="pop-sw-on"><div class="material-thumb-raised pop-knob"></div></div>
    </div>
    <div class="material-groove"></div>
    <div class="pop-row">
      <span style="color: var(--muted-foreground);">{lbl_opt2}</span>
      <div class="material-well-raised pop-sw-off"><div class="material-thumb-raised pop-knob"></div></div>
    </div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_tooltip(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_copy = icon_svg(icons, "copy", 34, 1.5)
    tip = txt(lang, "Copy share link", "复制分享链接")

    extra = """
.tt-stage {
  position: absolute;
  left: 500px;
  top: 120px;
  width: 630px;
  height: 390px;
  border-radius: 44px;
  background: var(--background);
  border: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 26px;
}
.tt-bubble {
  position: relative;
  padding: 22px 34px;
  border-radius: 22px;
  background: var(--foreground);
  color: var(--background);
  font-size: 28px;
  font-weight: 500;
  box-shadow: var(--shadow-4);
}
.tt-arrow {
  position: absolute;
  left: 50%;
  bottom: -10px;
  width: 20px;
  height: 20px;
  background: var(--foreground);
  transform: translateX(-50%) rotate(45deg);
  border-radius: 3px;
}
.tt-target {
  width: 96px;
  height: 96px;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--foreground);
}
"""
    specimen = f"""
<div class="tt-stage">
  <div class="tt-bubble">
    <span>{tip}</span>
    <div class="tt-arrow"></div>
  </div>
  <div class="material-face-flat tt-target">{ico_copy}</div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_menu(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_more = icon_svg(icons, "more-horizontal", 28, 1.6)
    ico_edit = icon_svg(icons, "pencil", 26, 1.5)
    ico_copy = icon_svg(icons, "copy", 26, 1.5)
    ico_arch = icon_svg(icons, "archive", 26, 1.5)
    btn_lbl = txt(lang, "Actions", "操作")
    m1 = txt(lang, "Edit", "编辑")
    m2 = txt(lang, "Duplicate", "创建副本")
    m3 = txt(lang, "Archive", "归档")

    extra = """
.mn-wrap {
  position: absolute;
  left: 508px;
  top: 72px;
  width: 616px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
}
.mn-btn {
  height: 72px;
  padding: 0 28px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 26px;
  font-weight: 500;
}
/* Concentric menu panel: r_outer=36px, pad 12px -> row r=24px */
.mn-panel {
  width: 100%;
  border-radius: 36px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.mn-row {
  height: 76px;
  border-radius: 24px;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 27px;
  color: var(--foreground);
}
.mn-row.active {
  background: var(--well-face);
  font-weight: 500;
}
.mn-left {
  display: inline-flex;
  align-items: center;
  gap: 16px;
}
.mn-key {
  font-size: 23px;
  color: var(--muted-foreground);
}
.mn-sep {
  margin: 6px 14px;
}
"""
    specimen = f"""
<div class="mn-wrap">
  <div class="material-face-flat mn-btn">{ico_more}<span>{btn_lbl}</span></div>
  <div class="material-panel mn-panel">
    <div class="mn-row active"><span class="mn-left">{ico_edit}<span>{m1}</span></span><span class="mono mn-key">E</span></div>
    <div class="mn-row"><span class="mn-left">{ico_copy}<span>{m2}</span></span><span class="mono mn-key">D</span></div>
    <div class="material-groove mn-sep"></div>
    <div class="mn-row"><span class="mn-left">{ico_arch}<span>{m3}</span></span><span class="mono mn-key">A</span></div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_context_menu(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_copy = icon_svg(icons, "copy", 26, 1.5)
    ico_edit = icon_svg(icons, "pencil", 26, 1.5)
    ico_trash = icon_svg(icons, "trash", 26, 1.5)
    m1 = txt(lang, "Copy", "复制")
    m2 = txt(lang, "Rename", "重命名")
    m3 = txt(lang, "Delete", "删除")

    extra = """
/* Dotted target canvas region being right-clicked */
.cm-zone {
  position: absolute;
  left: 496px;
  top: 76px;
  width: 636px;
  height: 478px;
  border-radius: 40px;
  background: var(--background);
  border: 2px dashed var(--ink-300);
}
.cm-cursor {
  position: absolute;
  left: 550px;
  top: 122px;
  z-index: 6;
  filter: drop-shadow(0 6px 12px rgb(20 18 14 / 0.24));
}
.cm-panel {
  position: absolute;
  left: 598px;
  top: 150px;
  width: 496px;
  border-radius: 34px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  z-index: 5;
}
.cm-row {
  height: 74px;
  border-radius: 22px;
  padding: 0 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 27px;
  color: var(--foreground);
}
.cm-row.active {
  background: var(--well-face);
  font-weight: 500;
}
.cm-row.danger {
  color: var(--danger);
}
.cm-sep {
  margin: 6px 14px;
}
"""
    specimen = f"""
<div class="cm-zone"></div>
<svg class="cm-cursor" width="44" height="44" viewBox="0 0 28 28" fill="none">
  <path d="M5 3L22 14L13.5 16.2L9.5 24L5 3Z" fill="var(--foreground)" stroke="var(--card)" stroke-width="2" stroke-linejoin="round" />
</svg>
<div class="material-panel cm-panel">
  <div class="cm-row active">{ico_copy}<span>{m1}</span></div>
  <div class="cm-row">{ico_edit}<span>{m2}</span></div>
  <div class="material-groove cm-sep"></div>
  <div class="cm-row danger">{ico_trash}<span>{m3}</span></div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_command(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_search = icon_svg(icons, "search", 28, 1.5)
    ico_sun = icon_svg(icons, "sun", 26, 1.5)
    ico_layers = icon_svg(icons, "layers", 26, 1.5)
    ico_moon = icon_svg(icons, "moon", 26, 1.5)
    q = txt(lang, "sun", "主题")
    r1 = txt(lang, "Open tokens", "打开设计令牌")
    r2 = txt(lang, "Switch theme", "切换明暗外观")
    r3 = txt(lang, "Browse icons", "浏览图标库")

    extra = """
.cmd-panel {
  position: absolute;
  left: 492px;
  top: 84px;
  width: 644px;
  border-radius: 40px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.cmd-search {
  height: 76px;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.cmd-left {
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 29px;
  color: var(--foreground);
}
.cmd-caret {
  width: 3px;
  height: 32px;
  background: var(--foreground);
}
.cmd-kbd {
  height: 48px;
  padding: 0 16px;
  border-radius: 12px;
  display: inline-flex;
  align-items: center;
  font-size: 23px;
  font-weight: 500;
}
.cmd-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
/* Concentric inner rows: panel r=40, pad 18 -> row r=22px */
.cmd-row {
  height: 74px;
  border-radius: 22px;
  padding: 0 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 27px;
  color: var(--foreground);
}
.cmd-row.active {
  background: var(--well-face);
  font-weight: 500;
}
"""
    specimen = f"""
<div class="material-panel cmd-panel">
  <div class="cmd-search">
    <div class="cmd-left">
      <span style="color: var(--muted-foreground); display: flex;">{ico_search}</span>
      <span>{q}</span><span class="cmd-caret"></span>
    </div>
    <div class="material-kbd cmd-kbd">⌘K</div>
  </div>
  <div class="material-groove"></div>
  <div class="cmd-list">
    <div class="cmd-row active">{ico_sun}<span>{r1}</span></div>
    <div class="cmd-row">{ico_moon}<span>{r2}</span></div>
    <div class="cmd-row">{ico_layers}<span>{r3}</span></div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_toast(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_ok = icon_svg(icons, "circle-check", 32, 1.6)
    t_title = txt(lang, "Changes saved", "更改已保存")
    t_sub = txt(lang, "Synced across workspaces", "已同步至全部工作区")
    t_undo = txt(lang, "Undo", "撤销")

    extra = """
/* Stacked Base UI toast deck (back 2 peeking upward just like material.css toast-motion) */
.toast-stack {
  position: absolute;
  left: 492px;
  top: 170px;
  width: 644px;
  height: 280px;
}
.t-back-2 {
  position: absolute;
  left: 44px;
  right: 44px;
  top: 0;
  height: 140px;
  border-radius: 34px;
  opacity: 0.65;
}
.t-back-1 {
  position: absolute;
  left: 22px;
  right: 22px;
  top: 26px;
  height: 160px;
  border-radius: 38px;
  opacity: 0.85;
}
.t-front {
  position: absolute;
  left: 0;
  right: 0;
  top: 56px;
  border-radius: 42px;
  padding: 32px 34px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
.t-left {
  display: flex;
  align-items: center;
  gap: 18px;
}
.t-icon {
  color: var(--success);
  display: flex;
  flex-shrink: 0;
}
.t-title {
  font-size: 30px;
  font-weight: 500;
  color: var(--foreground);
}
.t-sub {
  font-size: 24px;
  color: var(--muted-foreground);
  margin-top: 4px;
}
.t-undo {
  height: 62px;
  padding: 0 28px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  font-size: 24px;
  font-weight: 500;
  flex-shrink: 0;
}
"""
    specimen = f"""
<div class="toast-stack">
  <div class="material-panel t-back-2"></div>
  <div class="material-panel t-back-1"></div>
  <div class="material-panel t-front">
    <div class="t-left">
      <div class="t-icon">{ico_ok}</div>
      <div>
        <div class="t-title material-text">{t_title}</div>
        <div class="t-sub">{t_sub}</div>
      </div>
    </div>
    <div class="material-face-raised t-undo">{t_undo}</div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_preview_card(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    mina_src = load_avatar_b64("mina")
    trigger = "@mina"
    name = txt(lang, "Mina Sato", "林溪")
    role = txt(lang, "Design Systems · Tokyo", "设计系统 · 东京")
    bio = txt(lang, "Maintains Sunbeam tokens and icons.", "负责 Sunbeam 令牌与图标库。")

    extra = """
.pc-wrap {
  position: absolute;
  left: 496px;
  top: 86px;
  width: 636px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
}
.pc-trigger {
  font-size: 30px;
  font-weight: 500;
  color: var(--foreground);
  border-bottom: 2px solid var(--foreground);
  padding-bottom: 4px;
}
.pc-card {
  width: 100%;
  border-radius: 42px;
  padding: 36px 40px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.pc-head {
  display: flex;
  align-items: center;
  gap: 22px;
}
.pc-avatar {
  width: 92px;
  height: 92px;
  border-radius: 9999px;
  object-fit: cover;
  border: 1px solid var(--image-outline);
  flex-shrink: 0;
}
.pc-name {
  font-size: 32px;
  font-weight: 500;
  color: var(--foreground);
}
.pc-role {
  font-size: 24px;
  color: var(--muted-foreground);
  margin-top: 4px;
}
.pc-bio {
  font-size: 26px;
  line-height: 1.45;
  color: var(--ink-700);
}
"""
    specimen = f"""
<div class="pc-wrap">
  <div class="pc-trigger">{trigger}</div>
  <div class="material-panel pc-card">
    <div class="pc-head">
      <img class="pc-avatar" src="{mina_src}" alt="" />
      <div>
        <div class="pc-name material-text">{name}</div>
        <div class="pc-role">{role}</div>
      </div>
    </div>
    <div class="pc-bio">{bio}</div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_link_preview(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_ext = icon_svg(icons, "arrow-up-right", 26, 1.55)
    prose_pre = txt(lang, "Read the ", "请参阅 ")
    link_lbl = txt(lang, "Material guide", "材质规范指南")
    card_title = txt(lang, "Flat and raised layers", "平面与浮起分层")
    card_desc = txt(lang, "A layer holds one material; controls inherit it.", "每层只取一种材质，控件自动继承。")

    extra = """
.lp-wrap {
  position: absolute;
  left: 496px;
  top: 90px;
  width: 636px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}
.lp-prose {
  font-size: 30px;
  color: var(--muted-foreground);
  padding-left: 6px;
}
.lp-link {
  color: var(--foreground);
  font-weight: 500;
  border-bottom: 2px solid var(--ink-400);
  padding-bottom: 3px;
}
.lp-card {
  border-radius: 40px;
  padding: 36px 40px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.lp-domain {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 23px;
  color: var(--muted-foreground);
}
.lp-title {
  font-size: 33px;
  font-weight: 500;
  color: var(--foreground);
}
.lp-desc {
  font-size: 25px;
  line-height: 1.45;
  color: var(--muted-foreground);
}
"""
    specimen = f"""
<div class="lp-wrap">
  <div class="lp-prose">{prose_pre}<span class="lp-link">{link_lbl}</span></div>
  <div class="material-panel lp-card">
    <div class="lp-domain">
      <span class="mono">sunbeam.design</span>
      {ico_ext}
    </div>
    <div class="lp-title material-text">{card_title}</div>
    <div class="lp-desc">{card_desc}</div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


OVERLAY_BUILDERS: Dict[str, Callable[[str, str, str, Dict[str, str]], str]] = {
    "dialog": comp_dialog,
    "alert-dialog": comp_alert_dialog,
    "drawer": comp_drawer,
    "popover": comp_popover,
    "tooltip": comp_tooltip,
    "menu": comp_menu,
    "context-menu": comp_context_menu,
    "command": comp_command,
    "toast": comp_toast,
    "preview-card": comp_preview_card,
    "link-preview": comp_link_preview,
}
