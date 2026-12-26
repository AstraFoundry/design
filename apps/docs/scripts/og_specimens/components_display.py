"""Bespoke A2 macro specimens for Sunbeam display, feedback, and data components."""

from __future__ import annotations

from typing import Callable, Dict

from .core import a2_card, icon_svg, load_avatar_b64, txt


def comp_card(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_arrow = icon_svg(icons, "arrow-up-right", 26, 1.55)
    c1_t = txt(lang, "Default card", "常规卡片")
    c1_d = txt(lang, "Warm surface with hairline border.", "暖白底面配 1px 细线边框。")
    c2_t = txt(lang, "Focus card", "焦点卡片")
    c2_d = txt(lang, "Lifted when awaiting action.", "等待响应时采用浮起质感。")
    cta = txt(lang, "Review", "查看")

    extra = """
.crd-stack {
  position: absolute;
  left: 492px;
  top: 84px;
  width: 644px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.crd-default {
  border-radius: 38px;
  padding: 32px 38px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.crd-focus {
  border-radius: 40px;
  padding: 34px 38px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
.crd-h {
  font-size: 31px;
  font-weight: 500;
  color: var(--foreground);
}
.crd-p {
  font-size: 24px;
  color: var(--muted-foreground);
  line-height: 1.4;
}
.crd-cta {
  height: 64px;
  padding: 0 28px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 24px;
  font-weight: 500;
  flex-shrink: 0;
}
"""
    specimen = f"""
<div class="crd-stack">
  <div class="flat-card-surface crd-default">
    <div class="crd-h">{c1_t}</div>
    <div class="crd-p">{c1_d}</div>
  </div>
  <div class="material-focus crd-focus">
    <div style="display: flex; flex-direction: column; gap: 10px;">
      <div class="crd-h material-text">{c2_t}</div>
      <div class="crd-p">{c2_d}</div>
    </div>
    <div class="material-face-raised crd-cta"><span>{cta}</span>{ico_arrow}</div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_badge(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    b1 = txt(lang, "Published", "已发布")
    b2 = txt(lang, "Draft", "草稿")
    b3 = txt(lang, "Healthy", "运行正常")
    b4 = txt(lang, "Warning", "需关注")
    b5 = txt(lang, "Outline", "描边样式")

    extra = """
.bdg-stage {
  position: absolute;
  left: 492px;
  top: 122px;
  width: 644px;
  border-radius: 46px;
  padding: 50px 44px;
  display: flex;
  flex-direction: column;
  gap: 26px;
}
.bdg-row {
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
}
.bdg {
  height: 70px;
  padding: 0 30px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  gap: 14px;
  font-size: 27px;
  font-weight: 500;
}
.bdg-solid {
  background: var(--foreground);
  color: var(--background);
}
.bdg-soft {
  background: var(--secondary);
  color: var(--secondary-foreground);
}
.bdg-outline {
  background: var(--card);
  border: 2px solid var(--border);
  color: var(--foreground);
}
.s-dot {
  width: 16px;
  height: 16px;
  border-radius: 9999px;
}
"""
    specimen = f"""
<div class="flat-card-surface bdg-stage">
  <div class="bdg-row">
    <span class="bdg bdg-solid">{b1}</span>
    <span class="bdg bdg-soft">{b2}</span>
    <span class="bdg bdg-outline">{b5}</span>
  </div>
  <div class="bdg-row">
    <span class="bdg bdg-soft"><span class="s-dot" style="background: var(--success);"></span><span>{b3}</span></span>
    <span class="bdg bdg-soft"><span class="s-dot" style="background: var(--danger);"></span><span>{b4}</span></span>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_avatar(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    mina = load_avatar_b64("mina")
    otis = load_avatar_b64("otis")
    iris = load_avatar_b64("iris")
    lbl_team = txt(lang, "Workspace members", "工作区成员")

    extra = """
.av-card {
  position: absolute;
  left: 492px;
  top: 122px;
  width: 644px;
  border-radius: 48px;
  padding: 46px 44px;
  display: flex;
  flex-direction: column;
  gap: 34px;
}
.av-label {
  font-size: 27px;
  font-weight: 500;
  color: var(--muted-foreground);
}
.av-row {
  display: flex;
  align-items: center;
  gap: 24px;
}
.av-stack {
  display: flex;
  align-items: center;
}
.av-ring {
  width: 128px;
  height: 128px;
  border-radius: 9999px;
  border: 5px solid var(--card);
  overflow: hidden;
  background: var(--secondary);
  box-shadow: var(--shadow-2);
  flex-shrink: 0;
}
.av-ring + .av-ring {
  margin-left: -26px;
}
.av-ring img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.av-fallback {
  width: 128px;
  height: 128px;
  border-radius: 9999px;
  background: var(--foreground);
  color: var(--background);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40px;
  font-weight: 500;
  letter-spacing: 0.02em;
  flex-shrink: 0;
}
.av-online {
  position: relative;
}
.av-dot {
  position: absolute;
  right: 4px;
  bottom: 4px;
  width: 28px;
  height: 28px;
  border-radius: 9999px;
  background: var(--success);
  border: 5px solid var(--card);
}
"""
    specimen = f"""
<div class="flat-card-surface av-card">
  <div class="av-label">{lbl_team}</div>
  <div class="av-row">
    <div class="av-stack">
      <div class="av-ring"><img src="{mina}" alt="" /></div>
      <div class="av-ring"><img src="{otis}" alt="" /></div>
      <div class="av-ring"><img src="{iris}" alt="" /></div>
    </div>
    <div class="av-online">
      <div class="av-fallback">AF</div>
      <div class="av-dot"></div>
    </div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_progress(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    """Exact approved 03_progress_zh.jpg design, localized for both en and zh."""
    l1 = txt(lang, "Syncing assets", "同步资源")
    l2 = txt(lang, "Build result", "构建结果")

    extra = """
.progress-panel {
  position: absolute;
  left: 492px;
  top: 98px;
  width: 646px;
  border-radius: 48px;
  padding: 54px 54px;
  display: flex;
  flex-direction: column;
  gap: 44px;
}
.track-group {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.track-meta {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}
.track-label {
  font-size: 30px;
  color: var(--muted-foreground);
}
.track-val {
  font-family: "IBM Plex Sans", sans-serif;
  font-size: 36px;
  font-weight: 500;
  color: var(--foreground);
}
.prog-track {
  width: 100%;
  height: 28px;
  border-radius: 9999px;
  overflow: hidden;
}
.prog-bar {
  height: 100%;
  border-radius: 9999px;
}
.prog-bar-ink {
  width: 62%;
  background: var(--foreground);
}
.prog-bar-result {
  width: 86%;
  background: linear-gradient(var(--raised-primary-from), var(--raised-primary-to));
  box-shadow:
    inset 0 1.5px 0 var(--raised-primary-highlight),
    inset 0 0 0 1px var(--raised-primary-edge);
}
"""
    specimen = f"""
<div class="material-panel progress-panel">
  <div class="track-group">
    <div class="track-meta">
      <span class="track-label material-text">{l1}</span>
      <span class="track-val tabular material-text">62%</span>
    </div>
    <div class="material-well-raised prog-track">
      <div class="material-bar prog-bar prog-bar-ink"></div>
    </div>
  </div>
  <div class="material-groove"></div>
  <div class="track-group">
    <div class="track-meta">
      <span class="track-label material-text">{l2}</span>
      <span class="track-val tabular material-text">86%</span>
    </div>
    <div class="material-well-raised prog-track">
      <div class="prog-bar prog-bar-result"></div>
    </div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_alert(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_info = icon_svg(icons, "info", 32, 1.6)
    ico_warn = icon_svg(icons, "triangle-alert", 32, 1.6)
    a1_t = txt(lang, "Update ready", "更新已就绪")
    a1_d = txt(lang, "Reload to apply the latest tokens.", "刷新页面即可应用最新令牌。")
    a2_t = txt(lang, "Token mismatch", "令牌配置冲突")
    a2_d = txt(lang, "Check contrast before publishing.", "发布前请核对对比度。")

    extra = """
.al-stack {
  position: absolute;
  left: 492px;
  top: 106px;
  width: 644px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.al-box {
  border-radius: 34px;
  padding: 32px 36px;
  display: flex;
  align-items: flex-start;
  gap: 22px;
}
.al-icon {
  width: 56px;
  height: 56px;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.al-info {
  background: color-mix(in srgb, var(--info) 12%, transparent);
  color: var(--info);
}
.al-danger {
  background: color-mix(in srgb, var(--danger) 12%, transparent);
  color: var(--danger);
}
.al-t {
  font-size: 30px;
  font-weight: 500;
  color: var(--foreground);
}
.al-d {
  font-size: 24px;
  color: var(--muted-foreground);
  margin-top: 6px;
  line-height: 1.4;
}
"""
    specimen = f"""
<div class="al-stack">
  <div class="flat-card-surface al-box">
    <div class="al-icon al-info">{ico_info}</div>
    <div>
      <div class="al-t">{a1_t}</div>
      <div class="al-d">{a1_d}</div>
    </div>
  </div>
  <div class="flat-card-surface al-box">
    <div class="al-icon al-danger">{ico_warn}</div>
    <div>
      <div class="al-t">{a2_t}</div>
      <div class="al-d">{a2_d}</div>
    </div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_empty(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    ico_inbox = icon_svg(icons, "inbox", 46, 1.35)
    ico_plus = icon_svg(icons, "plus", 26, 1.65)
    e_h = txt(lang, "No drafts yet", "暂无草稿")
    e_d = txt(lang, "Start a new document to begin.", "新建一份文档即可开始。")
    e_cta = txt(lang, "New draft", "新建草稿")

    extra = """
.em-card {
  position: absolute;
  left: 492px;
  top: 84px;
  width: 644px;
  height: 462px;
  border-radius: 44px;
  padding: 48px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 20px;
}
.em-well {
  width: 104px;
  height: 104px;
  border-radius: 30px;
  background: var(--secondary);
  color: var(--muted-foreground);
  display: flex;
  align-items: center;
  justify-content: center;
}
.em-h {
  font-size: 36px;
  font-weight: 500;
  color: var(--foreground);
}
.em-d {
  font-size: 25px;
  color: var(--muted-foreground);
}
.em-cta {
  margin-top: 8px;
  height: 70px;
  padding: 0 34px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 26px;
  font-weight: 500;
}
"""
    specimen = f"""
<div class="flat-card-surface em-card">
  <div class="em-well">{ico_inbox}</div>
  <div class="em-h">{e_h}</div>
  <div class="em-d">{e_d}</div>
  <div class="material-face-flat em-cta">{ico_plus}<span>{e_cta}</span></div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_skeleton(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    extra = """
.sk-card {
  position: absolute;
  left: 492px;
  top: 86px;
  width: 644px;
  height: 458px;
  border-radius: 44px;
  padding: 42px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.sk-head {
  display: flex;
  align-items: center;
  gap: 24px;
}
.sk-pulse {
  background: linear-gradient(90deg, var(--secondary) 0%, var(--background) 50%, var(--secondary) 100%);
}
.sk-circle {
  width: 92px;
  height: 92px;
  border-radius: 9999px;
  flex-shrink: 0;
}
.sk-lines {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.sk-bar {
  height: 26px;
  border-radius: 9999px;
}
.sk-media {
  height: 176px;
  border-radius: 26px;
}
.sk-foot {
  display: flex;
  gap: 18px;
}
"""
    specimen = """
<div class="flat-card-surface sk-card">
  <div class="sk-head">
    <div class="sk-pulse sk-circle"></div>
    <div class="sk-lines">
      <div class="sk-pulse sk-bar" style="width: 64%;"></div>
      <div class="sk-pulse sk-bar" style="width: 42%; height: 20px;"></div>
    </div>
  </div>
  <div class="sk-pulse sk-media"></div>
  <div class="sk-foot">
    <div class="sk-pulse sk-bar" style="width: 46%; height: 22px;"></div>
    <div class="sk-pulse sk-bar" style="width: 28%; height: 22px;"></div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_separator(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    h_top = txt(lang, "Sunbeam Design", "Sunbeam 设计系统")
    h_sub = txt(lang, "Warm paper, ink, and crisp rules.", "暖石纸面、暖墨色阶与克制细线。")
    b1 = txt(lang, "Tokens", "令牌")
    b2 = txt(lang, "Icons", "图标")
    b3 = txt(lang, "Motion", "动效")

    extra = """
.sep-panel {
  position: absolute;
  left: 492px;
  top: 122px;
  width: 644px;
  border-radius: 46px;
  padding: 46px 48px;
  display: flex;
  flex-direction: column;
  gap: 34px;
}
.sep-h {
  font-size: 34px;
  font-weight: 500;
  color: var(--foreground);
}
.sep-p {
  font-size: 25px;
  color: var(--muted-foreground);
  margin-top: 8px;
}
.sep-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 52px;
}
.sep-item {
  font-size: 28px;
  font-weight: 500;
  color: var(--foreground);
}
.sep-v {
  height: 36px;
}
"""
    specimen = f"""
<div class="material-panel sep-panel">
  <div>
    <div class="sep-h material-text">{h_top}</div>
    <div class="sep-p">{h_sub}</div>
  </div>
  <div class="material-groove"></div>
  <div class="sep-row">
    <span class="sep-item material-text">{b1}</span>
    <div class="material-groove-v sep-v"></div>
    <span class="sep-item material-text">{b2}</span>
    <div class="material-groove-v sep-v"></div>
    <span class="sep-item material-text">{b3}</span>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_table(css: str, lang: str, title: str, _icons: Dict[str, str]) -> str:
    h1 = txt(lang, "Token", "令牌")
    h2 = txt(lang, "Layer", "层级")
    h3 = txt(lang, "Value", "数值")
    rows = [
        ("--canvas", txt(lang, "Stage", "画布"), "#F5F3EF"),
        ("--ink-900", txt(lang, "Text", "正文"), "#14110F"),
        ("--primary", txt(lang, "Action", "主操作"), "#FFCC00"),
    ]
    rows_html = "".join(
        f"""<div class="tbl-row">
          <span class="mono tbl-k">{k}</span>
          <span class="tbl-l">{ly}</span>
          <span class="mono tbl-v tabular">{v}</span>
        </div>"""
        for k, ly, v in rows
    )

    extra = """
/* Macro-cropped warm-paper table bleeding cleanly off right edge */
.tbl-card {
  position: absolute;
  left: 492px;
  top: 102px;
  width: 730px;
  border-radius: 40px 0 0 40px;
  border-right: none;
  padding: 20px 0 20px 38px;
  overflow: hidden;
}
.tbl-head, .tbl-row {
  display: grid;
  grid-template-columns: 236px 190px 1fr;
  align-items: center;
  padding-right: 40px;
}
.tbl-head {
  height: 76px;
  border-bottom: 2px solid var(--border);
  font-size: 24px;
  font-weight: 500;
  color: var(--muted-foreground);
}
.tbl-row {
  height: 104px;
  border-bottom: 1px solid var(--border);
  font-size: 26px;
}
.tbl-row:last-child {
  border-bottom: none;
}
.tbl-k { color: var(--foreground); font-weight: 500; }
.tbl-l { color: var(--muted-foreground); }
.tbl-v { color: var(--ink-700); }
"""
    specimen = f"""
<div class="flat-card-surface tbl-card">
  <div class="tbl-head">
    <span>{h1}</span>
    <span>{h2}</span>
    <span>{h3}</span>
  </div>
  {rows_html}
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


_PORTRAITS = """
.portrait { width: 64px; height: 64px; border-radius: 50%; flex-shrink: 0;
  outline: 2px solid var(--image-outline); outline-offset: -2px; }
.author { display: flex; align-items: center; gap: 12px; font-size: 24px; font-weight: 500; }
"""


def comp_chat(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    request = txt(lang, "Camera, film, spare battery", "相机、胶卷、备用电池")
    items = txt(lang, "Camera,Film,Spare battery", "相机,胶卷,备用电池").split(",")
    role = txt(lang, "Packing assistant", "打包助手")
    rows = "".join(f"<div><i>{icon_svg(icons, 'check', 24, 2) if i == 0 else ''}</i>{item}</div>"
                   for i, item in enumerate(items))
    extra = _PORTRAITS + """
.chat { position: absolute; left: 508px; right: 180px; top: 138px; font-size: 28px; }
.chat .question { display: flex; justify-content: flex-end; align-items: center; gap: 16px; }
.chat .question span { background: var(--foreground); color: var(--background);
  padding: 18px 28px; border-radius: 36px; }
.chat .author { margin: 36px 0 14px; }
.chat .author span { color: var(--muted-foreground); font-weight: 400; }
.chat .items > div { display: flex; gap: 16px; align-items: center; height: 56px; }
.chat i { display: grid; place-items: center; width: 34px; height: 34px;
  border-radius: 10px; background: var(--flat-face); border: 2px solid var(--border); }
.chat .items > div:first-child { color: var(--muted-foreground); text-decoration: line-through; }
.chat .items > div:first-child i { background: var(--foreground); color: var(--background);
  border-color: var(--foreground); }
"""
    specimen = f"""
<div class="chat">
  <div class="question">
    <span>{request}</span><img class="portrait" src="{load_avatar_b64('mina')}" alt="" />
  </div>
  <div class="author">
    <img class="portrait" src="{load_avatar_b64('ren')}" alt="" />Pico<span>{role}</span>
  </div>
  <div class="items">{rows}</div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_chat_composer(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    file = txt(lang, "shoot-plan.md", "拍摄计划.md")
    meta = txt(lang, "MD · 47 B", "MD · 54 B")
    draft = txt(lang, "Make a packing list for the shoot.", "按拍摄计划整理一份器材清单。")
    extra = """
.composer { position: absolute; left: 508px; right: 64px; top: 158px;
  padding: 24px; border-radius: 36px; font-size: 24px; background-color: var(--muted); }
.composer .file { display: flex; align-items: center; gap: 16px; padding: 12px 22px 12px 12px;
  width: fit-content; border-radius: 20px; margin-bottom: 22px; font-size: 26px;
  font-weight: 500; background-color: color-mix(in srgb, var(--card) 75%, transparent); }
.composer .thumbnail { display: grid; place-items: center; width: 64px; height: 64px;
  color: var(--muted-foreground); }
.composer .file small { display: block; font-size: 24px; font-weight: 400;
  color: var(--muted-foreground); font-variant-numeric: tabular-nums; }
.composer .file > svg { color: var(--muted-foreground); margin-left: 14px; }
.composer .tools { display: flex; justify-content: space-between; margin-top: 36px; }
.composer .tools span { display: grid; place-items: center; width: 68px; height: 68px;
  border-radius: 50%; }
"""
    specimen = f"""
<div class="material-well-raised composer">
  <div class="file">
    <span class="thumbnail">{icon_svg(icons, 'file-text', 32)}</span>
    <span>{file}<small>{meta}</small></span>
    {icon_svg(icons, 'x', 28)}
  </div>
  {draft}
  <div class="tools">
    <span class="material-face-raised">{icon_svg(icons, 'plus', 34)}</span>
    <span class="material-face-primary-raised">{icon_svg(icons, 'arrow-up', 34)}</span>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


def comp_agent(css: str, lang: str, title: str, icons: Dict[str, str]) -> str:
    read = txt(lang, "Read shoot plan", "读取拍摄计划")
    export = txt(lang, "Export as Markdown", "导出 Markdown")
    prompt = txt(lang, "Create gear.md?", "生成器材清单.md？")
    skip = txt(lang, "Skip", "跳过")
    create = txt(lang, "Create file", "生成文件")
    extra = _PORTRAITS + """
.run { position: absolute; left: 508px; right: 64px; top: 76px; font-size: 28px; }
.run .author { margin-bottom: 12px; }
.run .step { display: flex; gap: 18px; align-items: center; height: 72px; position: relative; }
.run .done svg { color: var(--success); }
.run .done::after { content: ""; position: absolute; top: 58px;
  left: 16px; height: 28px; width: 2px; background: var(--border); }
.run .ask { margin-top: 30px; padding: 36px; border-radius: 44px; font-weight: 500;
  font-size: 32px; }
.run .actions { display: flex; justify-content: flex-end; gap: 16px; margin-top: 40px; }
.run .actions span { padding: 16px 28px; border-radius: 40px; font-size: 26px; }
"""
    specimen = f"""
<div class="run">
  <div class="author"><img class="portrait" src="{load_avatar_b64('ren')}" alt="" />Pico</div>
  <div class="step done">{icon_svg(icons, 'circle-check', 34)}{read}</div>
  <div class="step">{icon_svg(icons, 'clock', 34)}{export}</div>
  <div class="material-focus ask">{prompt}
    <div class="actions">
      <span class="material-face-raised">{skip}</span>
      <span class="material-face-primary-raised">{create}</span>
    </div>
  </div>
</div>
"""
    return a2_card(css, lang, title, extra, specimen)


DISPLAY_BUILDERS: Dict[str, Callable[[str, str, str, Dict[str, str]], str]] = {
    "chat": comp_chat,
    "chat-composer": comp_chat_composer,
    "agent": comp_agent,
    "card": comp_card,
    "badge": comp_badge,
    "avatar": comp_avatar,
    "progress": comp_progress,
    "alert": comp_alert,
    "empty": comp_empty,
    "skeleton": comp_skeleton,
    "separator": comp_separator,
    "table": comp_table,
}
