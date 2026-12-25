"""Bespoke A2 macro specimens for 12 Sunbeam form, input, picker, and calendar components."""

from __future__ import annotations

from typing import Callable, Dict

from .core import a2_card, icon_svg, txt


def comp_input(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    lbl = txt(lang, "Workspace name", "工作区名称")
    val = txt(lang, "AstraFoundry", "星铸设计")
    ph = txt(lang, "Optional subtitle", "可选副标题")

    extra = """
.inp-stage {
  position: absolute;
  left: 492px;
  top: 130px;
  width: 642px;
  border-radius: 44px;
  padding: 46px;
  display: flex;
  flex-direction: column;
  gap: 28px;
}
.inp-lbl {
  font-size: 26px;
  font-weight: 500;
  color: var(--foreground);
  margin-bottom: 12px;
}
.inp-box {
  height: 82px;
  border-radius: 20px;
  background: var(--card);
  border: 2px solid var(--input);
  padding: 0 26px;
  display: flex;
  align-items: center;
  font-size: 29px;
  color: var(--foreground);
}
.inp-focused {
  border-color: var(--foreground);
  box-shadow: 0 0 0 4px var(--ring);
}
.caret {
  display: inline-block;
  width: 3px;
  height: 36px;
  background: var(--foreground);
  margin-left: 4px;
  border-radius: 2px;
}
.inp-ph {
  color: var(--faint);
}
"""
    specimen = f"""
<div class="flat-card-surface inp-stage">
  <div>
    <div class="inp-lbl">{lbl}</div>
    <div class="inp-box inp-focused"><span>{val}</span><span class="caret"></span></div>
  </div>
  <div class="inp-box inp-ph">{ph}</div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_textarea(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    lbl = txt(lang, "Release notes", "发布说明")
    line1 = txt(lang, "Crisp controls on warm paper.", "暖石纸面上的克制控件。")
    line2 = txt(lang, "Flat layers stay on the page,", "平面归于页面，浮起归于")
    line3 = txt(lang, "raised layers float above it.", "悬浮层，层次清晰自然。")

    extra = """
.ta-card {
  position: absolute;
  left: 492px;
  top: 108px;
  width: 642px;
  border-radius: 44px;
  padding: 42px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.ta-lbl {
  font-size: 26px;
  font-weight: 500;
  color: var(--foreground);
}
.ta-box {
  position: relative;
  height: 286px;
  border-radius: 22px;
  background: var(--background);
  border: 2px solid var(--input);
  padding: 26px 28px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 27px;
  line-height: 1.45;
  color: var(--foreground);
}
.ta-caret {
  display: inline-block;
  width: 3px;
  height: 30px;
  background: var(--foreground);
  vertical-align: -5px;
  margin-left: 3px;
}
.ta-grip {
  position: absolute;
  right: 18px;
  bottom: 18px;
}
"""
    specimen = f"""
<div class="flat-card-surface ta-card">
  <div class="ta-lbl">{lbl}</div>
  <div class="ta-box">
    <div>{line1}</div>
    <div>{line2}</div>
    <div>{line3}<span class="ta-caret"></span></div>
    <svg class="ta-grip" width="22" height="22" viewBox="0 0 22 22" fill="none">
      <line x1="20" y1="6" x2="6" y2="20" stroke="var(--ink-300)" stroke-width="2.5" stroke-linecap="round" />
      <line x1="20" y1="13" x2="13" y2="20" stroke="var(--ink-300)" stroke-width="2.5" stroke-linecap="round" />
    </svg>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_input_group(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_globe = icon_svg(icons, "globe", 28, 1.45)
    ico_search = icon_svg(icons, "search", 28, 1.45)
    lbl_copy = txt(lang, "Copy", "复制")
    lbl_search = txt(lang, "Search tokens…", "搜索设计令牌…")

    extra = """
.ig-stage {
  position: absolute;
  left: 492px;
  top: 136px;
  width: 644px;
  border-radius: 44px;
  padding: 44px;
  display: flex;
  flex-direction: column;
  gap: 28px;
}
/* Concentric joined group: outer r=24px, pad 8px -> inner action r=16px */
.ig-row {
  height: 88px;
  border-radius: 24px;
  background: var(--card);
  border: 2px solid var(--input);
  padding: 8px 8px 8px 24px;
  display: flex;
  align-items: center;
  gap: 14px;
}
.ig-addon {
  color: var(--muted-foreground);
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 25px;
  flex-shrink: 0;
}
.ig-divider {
  width: 1px;
  height: 36px;
  background: var(--border);
}
.ig-val {
  flex: 1;
  font-size: 26px;
  color: var(--foreground);
  white-space: nowrap;
  overflow: hidden;
}
.ig-ph {
  color: var(--faint);
}
.ig-btn {
  height: 70px;
  padding: 0 28px;
  border-radius: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 500;
  flex-shrink: 0;
}
"""
    specimen = f"""
<div class="material-panel ig-stage">
  <div class="ig-row">
    <span class="ig-addon">{ico_globe}<span class="mono">https://</span></span>
    <span class="ig-divider"></span>
    <span class="ig-val">sunbeam.design</span>
    <div class="material-face-flat ig-btn">{lbl_copy}</div>
  </div>
  <div class="ig-row">
    <span class="ig-addon">{ico_search}</span>
    <span class="ig-val ig-ph">{lbl_search}</span>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_field(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_ok = icon_svg(icons, "circle-check", 26, 1.55)
    lbl = txt(lang, "Work email", "工作邮箱")
    val = "mina@astrafoundry.si"
    help_txt = txt(lang, "Used for release alerts.", "用于接收版本发布通知。")

    extra = """
.fld-card {
  position: absolute;
  left: 492px;
  top: 138px;
  width: 642px;
  border-radius: 44px;
  padding: 46px 48px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.fld-label {
  font-size: 28px;
  font-weight: 500;
  color: var(--foreground);
}
.fld-input {
  height: 84px;
  border-radius: 20px;
  background: var(--background);
  border: 2px solid var(--input);
  padding: 0 26px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 27px;
  color: var(--foreground);
}
.fld-ok {
  color: var(--success);
  display: flex;
}
.fld-help {
  font-size: 24px;
  color: var(--muted-foreground);
}
"""
    specimen = f"""
<div class="flat-card-surface fld-card">
  <div class="fld-label">{lbl}</div>
  <div class="fld-input">
    <span>{val}</span>
    <span class="fld-ok">{ico_ok}</span>
  </div>
  <div class="fld-help">{help_txt}</div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_form(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    l1 = txt(lang, "Project", "项目名称")
    v1 = txt(lang, "Sunbeam Web", "Sunbeam 文档站")
    l2 = txt(lang, "Owner", "负责人")
    v2 = txt(lang, "Mina", "林溪")
    cta = txt(lang, "Create", "创建")

    extra = """
.fm-card {
  position: absolute;
  left: 492px;
  top: 84px;
  width: 642px;
  border-radius: 44px;
  padding: 40px 44px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.fm-field {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.fm-lbl {
  font-size: 24px;
  font-weight: 500;
  color: var(--muted-foreground);
}
.fm-in {
  height: 70px;
  border-radius: 18px;
  background: var(--background);
  border: 2px solid var(--input);
  padding: 0 22px;
  display: flex;
  align-items: center;
  font-size: 26px;
  color: var(--foreground);
}
.fm-foot {
  display: flex;
  justify-content: flex-end;
  padding-top: 8px;
}
.fm-cta {
  height: 72px;
  padding: 0 38px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  font-weight: 500;
}
"""
    specimen = f"""
<div class="flat-card-surface fm-card">
  <div class="fm-field">
    <div class="fm-lbl">{l1}</div>
    <div class="fm-in">{v1}</div>
  </div>
  <div class="fm-field">
    <div class="fm-lbl">{l2}</div>
    <div class="fm-in">{v2}</div>
  </div>
  <div class="fm-foot">
    <div class="material-face-primary-flat fm-cta">{cta}</div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_number_field(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_min = icon_svg(icons, "minus", 34, 1.7)
    ico_pls = icon_svg(icons, "plus", 34, 1.7)
    lbl = txt(lang, "Corner radius", "圆角半径")

    extra = """
.nf-panel {
  position: absolute;
  left: 496px;
  top: 146px;
  width: 636px;
  border-radius: 48px;
  padding: 46px 48px;
  display: flex;
  flex-direction: column;
  gap: 28px;
}
.nf-lbl {
  font-size: 28px;
  font-weight: 500;
  color: var(--muted-foreground);
}
/* Concentric stepper: outer height 108px (r=54), pad 10px -> buttons 88px (r=44) */
.nf-stepper {
  height: 108px;
  padding: 10px;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.nf-btn {
  width: 88px;
  height: 88px;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.nf-val {
  font-size: 52px;
  font-weight: 500;
  color: var(--foreground);
}
.nf-unit {
  font-size: 28px;
  color: var(--muted-foreground);
  margin-left: 6px;
}
"""
    specimen = f"""
<div class="material-panel nf-panel">
  <div class="nf-lbl material-text">{lbl}</div>
  <div class="material-well-raised nf-stepper">
    <div class="material-face-raised nf-btn">{ico_min}</div>
    <div class="mono tabular"><span class="nf-val">24</span><span class="nf-unit">px</span></div>
    <div class="material-face-raised nf-btn">{ico_pls}</div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_otp_field(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    lbl = txt(lang, "Verification code", "输入验证码")

    extra = """
.otp-panel {
  position: absolute;
  left: 492px;
  top: 152px;
  width: 646px;
  border-radius: 48px;
  padding: 46px 40px;
  display: flex;
  flex-direction: column;
  gap: 32px;
}
.otp-lbl {
  font-size: 27px;
  font-weight: 500;
  color: var(--muted-foreground);
}
.otp-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.otp-slot {
  width: 82px;
  height: 104px;
  border-radius: 22px;
  background: var(--card);
  border: 2px solid var(--input);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 46px;
  font-weight: 500;
  color: var(--foreground);
}
.otp-active {
  border-color: var(--foreground);
  box-shadow: 0 0 0 4px var(--ring);
}
.otp-caret {
  width: 3px;
  height: 44px;
  border-radius: 2px;
  background: var(--foreground);
}
.otp-dash {
  width: 16px;
  height: 4px;
  border-radius: 9999px;
  background: var(--ink-300);
  flex-shrink: 0;
}
"""
    specimen = f"""
<div class="material-panel otp-panel">
  <div class="otp-lbl material-text">{lbl}</div>
  <div class="otp-row mono tabular">
    <div class="otp-slot">4</div>
    <div class="otp-slot">8</div>
    <div class="otp-slot">2</div>
    <div class="otp-dash"></div>
    <div class="otp-slot otp-active"><div class="otp-caret"></div></div>
    <div class="otp-slot"></div>
    <div class="otp-slot"></div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_select(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_chev = icon_svg(icons, "chevrons-up-down", 28, 1.5)
    ico_chk = icon_svg(icons, "check", 26, 1.8)
    o1 = txt(lang, "Tokyo", "东京")
    o2 = txt(lang, "Zurich", "苏黎世")
    o3 = txt(lang, "Kyoto", "京都")

    extra = """
.sel-wrap {
  position: absolute;
  left: 504px;
  top: 76px;
  width: 620px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.sel-trigger {
  height: 80px;
  border-radius: 22px;
  background: var(--card);
  border: 2px solid var(--foreground);
  padding: 0 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 28px;
  font-weight: 500;
  color: var(--foreground);
}
/* Concentric raised popover: r_outer=34px, pad 12px -> item r=22px */
.sel-popup {
  border-radius: 34px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.sel-item {
  height: 78px;
  border-radius: 22px;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 28px;
  color: var(--foreground);
}
.sel-item.active {
  background: var(--well-face);
  font-weight: 500;
}
"""
    specimen = f"""
<div class="sel-wrap">
  <div class="sel-trigger">
    <span>{o1}</span>
    <span style="color: var(--muted-foreground); display: flex;">{ico_chev}</span>
  </div>
  <div class="material-panel sel-popup">
    <div class="sel-item active"><span>{o1}</span>{ico_chk}</div>
    <div class="sel-item"><span>{o2}</span></div>
    <div class="sel-item"><span>{o3}</span></div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_combobox(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_search = icon_svg(icons, "search", 26, 1.5)
    ico_chk = icon_svg(icons, "check", 26, 1.8)
    query = txt(lang, "Sun", "日光")
    i1 = txt(lang, "Sunbeam Web", "日光网页组件")
    i2 = txt(lang, "Sunbeam Icons", "日光线性图标")
    i3 = txt(lang, "Sunbeam Tokens", "日光语义令牌")

    extra = """
.cbx-wrap {
  position: absolute;
  left: 504px;
  top: 76px;
  width: 620px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.cbx-in {
  height: 80px;
  border-radius: 22px;
  background: var(--card);
  border: 2px solid var(--foreground);
  box-shadow: 0 0 0 4px var(--ring);
  padding: 0 26px;
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 28px;
  color: var(--foreground);
}
.cbx-caret {
  width: 3px;
  height: 32px;
  background: var(--foreground);
  border-radius: 2px;
}
.cbx-popup {
  border-radius: 34px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.cbx-opt {
  height: 76px;
  border-radius: 22px;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 27px;
  color: var(--foreground);
}
.cbx-opt.active {
  background: var(--well-face);
  font-weight: 500;
}
"""
    specimen = f"""
<div class="cbx-wrap">
  <div class="cbx-in">
    <span style="color: var(--muted-foreground); display: flex;">{ico_search}</span>
    <span>{query}</span><span class="cbx-caret"></span>
  </div>
  <div class="material-panel cbx-popup">
    <div class="cbx-opt active"><span>{i1}</span>{ico_chk}</div>
    <div class="cbx-opt"><span>{i2}</span></div>
    <div class="cbx-opt"><span>{i3}</span></div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_autocomplete(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_search = icon_svg(icons, "search", 26, 1.5)
    ico_arrow = icon_svg(icons, "arrow-up-right", 24, 1.5)
    q = txt(lang, "Mat", "材质")
    m1_a, m1_b = txt(lang, "Mat", "材质"), txt(lang, "erial tokens", "设计令牌")
    m2_a, m2_b = txt(lang, "Mat", "材质"), txt(lang, "erial layers", "分层规范")
    m3_a, m3_b = txt(lang, "Mat", "材质"), txt(lang, "erial surface", "表面材质")

    extra = """
.ac-wrap {
  position: absolute;
  left: 504px;
  top: 76px;
  width: 620px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.ac-in {
  height: 80px;
  border-radius: 9999px;
  background: var(--card);
  border: 2px solid var(--input);
  padding: 0 28px;
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 28px;
  color: var(--foreground);
}
.ac-caret {
  width: 3px;
  height: 32px;
  background: var(--foreground);
}
.ac-list {
  border-radius: 34px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.ac-row {
  height: 76px;
  border-radius: 22px;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 27px;
  color: var(--muted-foreground);
}
.ac-row.active {
  background: var(--well-face);
}
.ac-match {
  color: var(--foreground);
  font-weight: 500;
}
"""
    specimen = f"""
<div class="ac-wrap">
  <div class="ac-in">
    <span style="color: var(--muted-foreground); display: flex;">{ico_search}</span>
    <span>{q}</span><span class="ac-caret"></span>
  </div>
  <div class="material-panel ac-list">
    <div class="ac-row active"><span><span class="ac-match">{m1_a}</span>{m1_b}</span>{ico_arrow}</div>
    <div class="ac-row"><span><span class="ac-match">{m2_a}</span>{m2_b}</span>{ico_arrow}</div>
    <div class="ac-row"><span><span class="ac-match">{m3_a}</span>{m3_b}</span>{ico_arrow}</div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_calendar(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_l = icon_svg(icons, "chevron-left", 26, 1.6)
    ico_r = icon_svg(icons, "chevron-right", 26, 1.6)
    month = txt(lang, "October 2026", "2026 年 10 月")
    days_hdr = (
        ["日", "一", "二", "三", "四", "五", "六"]
        if lang == "zh"
        else ["S", "M", "T", "W", "T", "F", "S"]
    )
    # 3 crisp rows of dates (Oct 4..24) macro-scaled so every digit is >= 25px!
    dates = [
        (4, ""), (5, ""), (6, ""), (7, ""), (8, ""), (9, ""), (10, ""),
        (11, ""), (12, ""), (13, ""), (14, "today"), (15, ""), (16, ""), (17, ""),
        (18, "selected"), (19, ""), (20, ""), (21, ""), (22, ""), (23, ""), (24, ""),
    ]
    hdr_html = "".join(f'<div class="cal-dow">{d}</div>' for d in days_hdr)
    cells_html = "".join(
        f'<div class="cal-day {cls}">{n}</div>' for n, cls in dates
    )

    extra = """
.cal-card {
  position: absolute;
  left: 496px;
  top: 76px;
  width: 636px;
  border-radius: 44px;
  padding: 36px 38px 38px 38px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.cal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.cal-month {
  font-size: 30px;
  font-weight: 500;
  color: var(--foreground);
}
.cal-nav {
  display: flex;
  gap: 10px;
}
.cal-nav-btn {
  width: 54px;
  height: 54px;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.cal-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 10px;
  text-align: center;
}
.cal-dow {
  font-size: 23px;
  font-weight: 500;
  color: var(--muted-foreground);
  padding-bottom: 6px;
}
.cal-day {
  height: 66px;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  color: var(--foreground);
}
.cal-day.today {
  background: var(--secondary);
  font-weight: 500;
}
.cal-day.selected {
  background: var(--foreground);
  color: var(--background);
  font-weight: 500;
}
"""
    specimen = f"""
<div class="flat-card-surface cal-card">
  <div class="cal-head">
    <span class="cal-month">{month}</span>
    <div class="cal-nav">
      <div class="material-face-flat cal-nav-btn">{ico_l}</div>
      <div class="material-face-flat cal-nav-btn">{ico_r}</div>
    </div>
  </div>
  <div class="cal-grid tabular">
    {hdr_html}
    {cells_html}
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_date_picker(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_cal = icon_svg(icons, "calendar", 28, 1.45)
    val = txt(lang, "Oct 18, 2026", "2026 年 10 月 18 日")
    month = txt(lang, "October", "十月")
    dates = [
        (11, ""), (12, ""), (13, ""), (14, ""), (15, ""), (16, ""), (17, ""),
        (18, "selected"), (19, ""), (20, ""), (21, ""), (22, ""), (23, ""), (24, ""),
    ]
    cells = "".join(f'<div class="dp-day {cls}">{n}</div>' for n, cls in dates)

    extra = """
.dp-wrap {
  position: absolute;
  left: 496px;
  top: 76px;
  width: 636px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.dp-trigger {
  height: 82px;
  border-radius: 22px;
  background: var(--card);
  border: 2px solid var(--foreground);
  box-shadow: 0 0 0 4px var(--ring);
  padding: 0 28px;
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 28px;
  font-weight: 500;
  color: var(--foreground);
}
.dp-popover {
  border-radius: 38px;
  padding: 32px 34px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}
.dp-month {
  font-size: 27px;
  font-weight: 500;
  color: var(--foreground);
}
.dp-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 10px;
}
.dp-day {
  height: 66px;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 25px;
  color: var(--foreground);
}
.dp-day.selected {
  background: var(--foreground);
  color: var(--background);
  font-weight: 500;
}
"""
    specimen = f"""
<div class="dp-wrap">
  <div class="dp-trigger">
    <span style="color: var(--muted-foreground); display: flex;">{ico_cal}</span>
    <span class="tabular">{val}</span>
  </div>
  <div class="material-panel dp-popover">
    <div class="dp-month material-text">{month}</div>
    <div class="dp-grid tabular">{cells}</div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


FORM_BUILDERS: Dict[str, Callable[[str, str, str, Dict[str, str]], str]] = {
    "input": comp_input,
    "textarea": comp_textarea,
    "input-group": comp_input_group,
    "field": comp_field,
    "form": comp_form,
    "number-field": comp_number_field,
    "otp-field": comp_otp_field,
    "select": comp_select,
    "combobox": comp_combobox,
    "autocomplete": comp_autocomplete,
    "calendar": comp_calendar,
    "date-picker": comp_date_picker,
}
