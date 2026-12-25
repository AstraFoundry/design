"""Bespoke A2 macro specimens for 10 Sunbeam navigation, disclosure, and reading components."""

from __future__ import annotations

from typing import Callable, Dict

from .core import a2_card, icon_svg, txt


def comp_tabs(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    t1 = txt(lang, "Overview", "概览")
    t2 = txt(lang, "Tokens", "令牌")
    t3 = txt(lang, "Motion", "动效")
    body_h = txt(lang, "Warm ink & single yellow", "暖墨与单一主色黄")
    body_p = txt(lang, "Controls inherit their layer material.", "控件自动继承所在层的材质。")

    extra = """
.tabs-card {
  position: absolute;
  left: 492px;
  top: 112px;
  width: 644px;
  border-radius: 44px;
  padding: 40px 44px;
  display: flex;
  flex-direction: column;
  gap: 32px;
}
.tab-bar {
  display: flex;
  align-items: center;
  gap: 38px;
  border-bottom: 2px solid var(--border);
}
.tab-item {
  position: relative;
  padding: 0 4px 20px 4px;
  font-size: 30px;
  font-weight: 500;
  color: var(--muted-foreground);
}
.tab-item.active {
  color: var(--foreground);
}
.tab-item.active::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 4px;
  border-radius: 9999px;
  background: var(--foreground);
}
.tab-panel {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.tab-h {
  font-size: 32px;
  font-weight: 500;
  color: var(--foreground);
}
.tab-p {
  font-size: 25px;
  color: var(--muted-foreground);
  line-height: 1.45;
}
.tab-bars {
  display: flex;
  gap: 14px;
  margin-top: 8px;
}
.tab-bar-block {
  height: 18px;
  border-radius: 9999px;
  background: var(--secondary);
}
"""
    specimen = f"""
<div class="flat-card-surface tabs-card">
  <div class="tab-bar">
    <div class="tab-item active">{t1}</div>
    <div class="tab-item">{t2}</div>
    <div class="tab-item">{t3}</div>
  </div>
  <div class="tab-panel">
    <div class="tab-h">{body_h}</div>
    <div class="tab-p">{body_p}</div>
    <div class="tab-bars">
      <div class="tab-bar-block" style="width: 46%;"></div>
      <div class="tab-bar-block" style="width: 28%;"></div>
    </div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_breadcrumb(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_sep = icon_svg(icons, "chevron-right", 26, 1.55)
    ico_home = icon_svg(icons, "home", 26, 1.45)
    c1 = txt(lang, "Docs", "文档")
    c2 = txt(lang, "Components", "组件")
    c3 = "Button"
    sub1 = txt(lang, "Foundations", "基础规范")
    sub2 = txt(lang, "Material", "材质")

    extra = """
.bc-stage {
  position: absolute;
  left: 492px;
  top: 156px;
  width: 650px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.bc-bar {
  border-radius: 30px;
  padding: 30px 36px;
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 29px;
  white-space: nowrap;
}
.bc-link {
  color: var(--muted-foreground);
  display: inline-flex;
  align-items: center;
  gap: 10px;
}
.bc-sep {
  color: var(--faint);
  display: inline-flex;
}
.bc-cur {
  color: var(--foreground);
  font-weight: 500;
}
"""
    specimen = f"""
<div class="bc-stage">
  <div class="flat-card-surface bc-bar">
    <span class="bc-link">{ico_home}<span>{c1}</span></span>
    <span class="bc-sep">{ico_sep}</span>
    <span class="bc-link">{c2}</span>
    <span class="bc-sep">{ico_sep}</span>
    <span class="bc-cur">{c3}</span>
  </div>
  <div class="flat-card-surface bc-bar" style="opacity: 0.72;">
    <span class="bc-link">{c1}</span>
    <span class="bc-sep">{ico_sep}</span>
    <span class="bc-link">{sub1}</span>
    <span class="bc-sep">{ico_sep}</span>
    <span class="bc-cur">{sub2}</span>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_pagination(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_l = icon_svg(icons, "chevron-left", 28, 1.65)
    ico_r = icon_svg(icons, "chevron-right", 28, 1.65)
    lbl_page = txt(lang, "Page 3 of 9", "第 3 页，共 9 页")

    extra = """
.pg-panel {
  position: absolute;
  left: 492px;
  top: 162px;
  width: 646px;
  border-radius: 48px;
  padding: 46px 38px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
}
.pg-row {
  display: flex;
  align-items: center;
  gap: 10px;
}
.pg-btn {
  width: 72px;
  height: 72px;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  font-weight: 500;
  color: var(--foreground);
}
.pg-cur {
  background: var(--foreground);
  color: var(--background);
  box-shadow: var(--shadow-2);
}
.pg-dots {
  width: 48px;
  text-align: center;
  font-size: 28px;
  color: var(--faint);
}
.pg-meta {
  font-size: 25px;
  color: var(--muted-foreground);
}
"""
    specimen = f"""
<div class="material-panel pg-panel">
  <div class="pg-row tabular">
    <div class="material-face-raised pg-btn">{ico_l}</div>
    <div class="pg-btn">1</div>
    <div class="pg-btn">2</div>
    <div class="pg-btn pg-cur">3</div>
    <div class="pg-btn">4</div>
    <div class="pg-dots">…</div>
    <div class="pg-btn">9</div>
    <div class="material-face-raised pg-btn">{ico_r}</div>
  </div>
  <div class="pg-meta tabular">{lbl_page}</div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_menubar(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    m_file = txt(lang, "File", "文件")
    m_edit = txt(lang, "Edit", "编辑")
    m_view = txt(lang, "View", "视图")
    i1 = txt(lang, "Undo", "撤销")
    i2 = txt(lang, "Redo", "重做")
    i3 = txt(lang, "Find", "查找")

    extra = """
.mb-stage {
  position: absolute;
  left: 492px;
  top: 76px;
  width: 642px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
/* Concentric menubar strip: outer r=28px, pad 8px -> active pill r=20px */
.mb-bar {
  height: 76px;
  border-radius: 28px;
  padding: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.mb-item {
  height: 60px;
  padding: 0 28px;
  border-radius: 20px;
  display: inline-flex;
  align-items: center;
  font-size: 27px;
  font-weight: 500;
  color: var(--muted-foreground);
}
.mb-item.active {
  background: var(--foreground);
  color: var(--background);
}
.mb-drop {
  margin-left: 112px;
  width: 440px;
  border-radius: 34px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.mb-row {
  height: 72px;
  border-radius: 22px;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 27px;
  color: var(--foreground);
}
.mb-row.active {
  background: var(--well-face);
  font-weight: 500;
}
.mb-key {
  font-size: 23px;
  color: var(--muted-foreground);
}
.mb-sep {
  margin: 6px 14px;
}
"""
    specimen = f"""
<div class="mb-stage">
  <div class="flat-card-surface mb-bar">
    <div class="mb-item">{m_file}</div>
    <div class="mb-item active">{m_edit}</div>
    <div class="mb-item">{m_view}</div>
  </div>
  <div class="material-panel mb-drop">
    <div class="mb-row active"><span>{i1}</span><span class="mono mb-key">⌘Z</span></div>
    <div class="mb-row"><span>{i2}</span><span class="mono mb-key">⇧⌘Z</span></div>
    <div class="material-groove mb-sep"></div>
    <div class="mb-row"><span>{i3}</span><span class="mono mb-key">⌘F</span></div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_navigation_menu(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_dn = icon_svg(icons, "chevron-down", 24, 1.6)
    ico_layers = icon_svg(icons, "layers", 26, 1.45)
    ico_sun = icon_svg(icons, "sun", 26, 1.45)
    n1 = txt(lang, "Foundations", "基础规范")
    n2 = txt(lang, "Components", "组件")
    n3 = txt(lang, "Icons", "图标")
    c1_t, c1_d = txt(lang, "Material", "材质规范"), txt(lang, "Flat & raised layers", "平面与浮起分层")
    c2_t, c2_d = txt(lang, "Color", "色彩体系"), txt(lang, "Warm ink & yellow", "暖墨与唯一主色黄")

    extra = """
.nm-stage {
  position: absolute;
  left: 492px;
  top: 76px;
  width: 650px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.nm-bar {
  height: 76px;
  border-radius: 9999px;
  padding: 8px 12px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  align-self: flex-start;
}
.nm-link {
  height: 60px;
  padding: 0 24px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 25px;
  font-weight: 500;
  color: var(--muted-foreground);
  white-space: nowrap;
}
.nm-link.active {
  background: var(--secondary);
  color: var(--foreground);
}
/* Concentric dropdown panel: r_outer=38px, pad 18px -> tile r=20px */
.nm-panel {
  border-radius: 38px;
  padding: 18px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
.nm-tile {
  border-radius: 20px;
  padding: 26px 24px;
  background: var(--well-face);
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.nm-tile.alt {
  background: transparent;
}
.nm-ico {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.nm-t {
  font-size: 27px;
  font-weight: 500;
  color: var(--foreground);
}
.nm-d {
  font-size: 23px;
  color: var(--muted-foreground);
  line-height: 1.35;
}
"""
    specimen = f"""
<div class="nm-stage">
  <div class="flat-card-surface nm-bar">
    <div class="nm-link active"><span>{n1}</span>{ico_dn}</div>
    <div class="nm-link">{n2}</div>
    <div class="nm-link">{n3}</div>
  </div>
  <div class="material-panel nm-panel">
    <div class="nm-tile">
      <div class="material-face-raised nm-ico">{ico_layers}</div>
      <div class="nm-t material-text">{c1_t}</div>
      <div class="nm-d">{c1_d}</div>
    </div>
    <div class="nm-tile alt">
      <div class="material-face-raised nm-ico">{ico_sun}</div>
      <div class="nm-t material-text">{c2_t}</div>
      <div class="nm-d">{c2_d}</div>
    </div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_sidebar(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_home = icon_svg(icons, "home", 26, 1.5)
    ico_layers = icon_svg(icons, "layers", 26, 1.5)
    ico_sun = icon_svg(icons, "sun", 26, 1.5)
    ico_set = icon_svg(icons, "settings", 26, 1.5)
    ico_sb = icon_svg(icons, "sidebar", 26, 1.5)
    n1 = txt(lang, "Overview", "总览")
    n2 = txt(lang, "Components", "组件")
    n3 = txt(lang, "Tokens", "设计令牌")
    n4 = txt(lang, "Settings", "设置")

    extra = """
/* Macro-cropped app shell bleeding right & bottom: left flat Sidebar rail + main content frame */
.sb-shell {
  position: absolute;
  left: 492px;
  top: 56px;
  width: 740px;
  height: 590px;
  border-radius: 40px 0 0 0;
  background: var(--card);
  border-top: 1px solid var(--border);
  border-left: 1px solid var(--border);
  display: flex;
  overflow: hidden;
  box-shadow: var(--shadow-3);
}
.sb-rail {
  width: 390px;
  background: var(--background);
  border-right: 1px solid var(--border);
  padding: 32px 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex-shrink: 0;
}
.sb-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 16px 20px 16px;
  border-bottom: 1px solid var(--border);
  margin-bottom: 10px;
  color: var(--muted-foreground);
}
.sb-brand {
  font-family: "Fraunces", serif;
  font-size: 28px;
  color: var(--foreground);
}
.sb-item {
  height: 68px;
  border-radius: 18px;
  padding: 0 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 27px;
  color: var(--muted-foreground);
}
.sb-item.active {
  background: var(--secondary);
  color: var(--foreground);
  font-weight: 500;
}
.sb-main {
  flex: 1;
  padding: 44px 36px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.sb-bar {
  height: 22px;
  border-radius: 9999px;
  background: var(--secondary);
}
"""
    specimen = f"""
<div class="sb-shell">
  <div class="sb-rail">
    <div class="sb-top">
      <span class="sb-brand">Sunbeam</span>
      {ico_sb}
    </div>
    <div class="sb-item">{ico_home}<span>{n1}</span></div>
    <div class="sb-item active">{ico_layers}<span>{n2}</span></div>
    <div class="sb-item">{ico_sun}<span>{n3}</span></div>
    <div class="sb-item">{ico_set}<span>{n4}</span></div>
  </div>
  <div class="sb-main">
    <div class="sb-bar" style="width: 72%; background: var(--ink-200);"></div>
    <div class="sb-bar" style="width: 100%;"></div>
    <div class="sb-bar" style="width: 86%;"></div>
    <div class="sb-bar" style="width: 64%;"></div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_accordion(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_up = icon_svg(icons, "chevron-up", 28, 1.6)
    ico_dn = icon_svg(icons, "chevron-down", 28, 1.6)
    q1 = txt(lang, "Two materials", "两种表面材质")
    a1 = txt(lang, "Flat controls sit on the page; raised panels float above.", "平面控件位于页面，浮起面板悬浮其上。")
    q2 = txt(lang, "Concentric corners", "同心圆角规律")
    q3 = txt(lang, "Single primary yellow", "单一主操作黄")

    extra = """
.acc-card {
  position: absolute;
  left: 492px;
  top: 86px;
  width: 644px;
  border-radius: 40px;
  padding: 16px 40px;
  display: flex;
  flex-direction: column;
}
.acc-item {
  padding: 28px 0;
  border-bottom: 1px solid var(--border);
}
.acc-item:last-child {
  border-bottom: none;
}
.acc-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 29px;
  font-weight: 500;
  color: var(--foreground);
}
.acc-body {
  margin-top: 14px;
  font-size: 24px;
  line-height: 1.48;
  color: var(--muted-foreground);
}
"""
    specimen = f"""
<div class="flat-card-surface acc-card">
  <div class="acc-item">
    <div class="acc-head"><span>{q1}</span>{ico_up}</div>
    <div class="acc-body">{a1}</div>
  </div>
  <div class="acc-item">
    <div class="acc-head"><span>{q2}</span><span style="color: var(--muted-foreground); display: flex;">{ico_dn}</span></div>
  </div>
  <div class="acc-item">
    <div class="acc-head"><span>{q3}</span><span style="color: var(--muted-foreground); display: flex;">{ico_dn}</span></div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_collapsible(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_up = icon_svg(icons, "chevron-up", 28, 1.6)
    hdr = txt(lang, "Advanced tokens", "高级令牌选项")
    r1_k, r1_v = txt(lang, "Grid unit", "网格基准"), "4px"
    r2_k, r2_v = txt(lang, "Stroke weight", "图标线宽"), "1.25"

    extra = """
.col-card {
  position: absolute;
  left: 492px;
  top: 112px;
  width: 644px;
  border-radius: 44px;
  padding: 36px 40px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.col-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.col-title {
  font-size: 31px;
  font-weight: 500;
  color: var(--foreground);
}
.col-toggle {
  width: 58px;
  height: 58px;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.col-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.col-row {
  height: 76px;
  border-radius: 20px;
  background: var(--background);
  border: 1px solid var(--border);
  padding: 0 26px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 26px;
}
.col-k { color: var(--muted-foreground); }
.col-v { color: var(--foreground); font-weight: 500; }
"""
    specimen = f"""
<div class="flat-card-surface col-card">
  <div class="col-head">
    <span class="col-title">{hdr}</span>
    <div class="material-face-flat col-toggle">{ico_up}</div>
  </div>
  <div class="col-body">
    <div class="col-row"><span class="col-k">{r1_k}</span><span class="mono col-v tabular">{r1_v}</span></div>
    <div class="col-row"><span class="col-k">{r2_k}</span><span class="mono col-v tabular">{r2_v}</span></div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_scroll_area(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    items = [
        txt(lang, "Color tokens", "色彩令牌"),
        txt(lang, "Typography scale", "字体标尺"),
        txt(lang, "Material layers", "材质分层"),
        txt(lang, "Concentric shape", "同心圆角"),
        txt(lang, "Spring motion", "弹簧动效"),
    ]
    rows_html = "".join(
        f'<div class="sa-row {"sa-dim" if i == 4 else ""}"><span>{it}</span><span class="mono sa-idx">0{i+1}</span></div>'
        for i, it in enumerate(items)
    )

    extra = """
.sa-frame {
  position: relative;
  position: absolute;
  left: 496px;
  top: 86px;
  width: 636px;
  height: 458px;
  border-radius: 42px;
  padding: 24px 58px 24px 36px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.sa-row {
  height: 88px;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 28px;
  color: var(--foreground);
  flex-shrink: 0;
}
.sa-row:last-child {
  border-bottom: none;
}
.sa-dim {
  opacity: 0.42;
}
.sa-idx {
  font-size: 24px;
  color: var(--faint);
}
/* Crisp visible scrollbar track & warm-ink thumb */
.sa-track {
  position: absolute;
  right: 20px;
  top: 32px;
  bottom: 32px;
  width: 14px;
  border-radius: 9999px;
  background: var(--secondary);
  padding: 2px;
}
.sa-thumb {
  width: 10px;
  height: 146px;
  margin-top: 66px;
  border-radius: 9999px;
  background: var(--ink-500);
}
.sa-fade {
  position: absolute;
  left: 0;
  right: 48px;
  bottom: 0;
  height: 76px;
  background: linear-gradient(180deg, transparent 0%, var(--card) 92%);
  pointer-events: none;
}
"""
    specimen = f"""
<div class="flat-card-surface sa-frame">
  {rows_html}
  <div class="sa-fade"></div>
  <div class="sa-track"><div class="sa-thumb"></div></div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_glossary_term(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    prose_pre = txt(lang, "Nested radii follow ", "嵌套圆角遵循 ")
    term = txt(lang, "concentric", "同心圆角")
    prose_post = txt(lang, " math.", " 规律。")
    defn = txt(
        lang,
        "Inner radius equals outer radius minus the padding between them.",
        "内层圆角等于外层圆角减去两层之间的内边距。",
    )
    term_cls = "title-zh" if lang == "zh" else "title-latin"

    extra = """
.gt-wrap {
  position: absolute;
  left: 492px;
  top: 90px;
  width: 644px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.gt-prose {
  font-size: 31px;
  line-height: 1.4;
  color: var(--muted-foreground);
  padding-left: 6px;
}
.gt-term-inline {
  color: var(--foreground);
  font-weight: 500;
  border-bottom: 3px dotted var(--ink-400);
  padding-bottom: 3px;
}
.gt-card {
  border-radius: 40px;
  padding: 38px 42px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.gt-heading {
  font-size: 46px;
  line-height: 1.1;
  color: var(--foreground);
}
.gt-def {
  font-size: 25px;
  line-height: 1.5;
  color: var(--muted-foreground);
}
"""
    specimen = f"""
<div class="gt-wrap">
  <div class="gt-prose">{prose_pre}<span class="gt-term-inline">{term}</span>{prose_post}</div>
  <div class="material-panel gt-card">
    <div class="{term_cls} gt-heading">{term}</div>
    <div class="material-groove"></div>
    <div class="gt-def">{defn}</div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


NAV_BUILDERS: Dict[str, Callable[[str, str, str, Dict[str, str]], str]] = {
    "tabs": comp_tabs,
    "breadcrumb": comp_breadcrumb,
    "pagination": comp_pagination,
    "menubar": comp_menubar,
    "navigation-menu": comp_navigation_menu,
    "sidebar": comp_sidebar,
    "accordion": comp_accordion,
    "collapsible": comp_collapsible,
    "scroll-area": comp_scroll_area,
    "glossary-term": comp_glossary_term,
}
