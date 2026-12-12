// Builds the design canvas (project/*.dc.html + canvas.json) and a local
// preview of each board, from the engine. Usage: node build.mjs <root>
import { mkdirSync, writeFileSync } from "node:fs";
import { ICONS, byId, line, lucide, solid, paper, paperDefs, svg, resetIds } from "./engine.mjs";

const ROOT = process.argv[2] ?? new URL("../canvas", import.meta.url).pathname;
mkdirSync(`${ROOT}/project`, { recursive: true });
mkdirSync(`${ROOT}/preview`, { recursive: true });

// ---------------------------------------------------------------------------
// Directions

const DIRS = {
  lucide: {
    file: "Lucide.dc.html",
    name: "现状 · lucide",
    short: "现状 lucide",
    lead: "组件里现在用的开源线性图标，按组件的默认描边 2 绘制。放在这里作为对照。",
    traits: "24 网格 · 描边 2 · 外部依赖",
    spec: [["网格", "24，活动区 20"], ["描边", "2，圆端圆角"], ["填充", "无"], ["选中", "图标不变，所在行变实"], ["来源", "lucide-react，约 2,500 个"]],
    g: (icon) => lucide(icon),
  },
  A: {
    file: "A.dc.html",
    name: "A · 墨线",
    short: "A 墨线",
    lead: "细线，圆端圆角，笔画和 IBM Plex 正文一样重。最安静，离现状最近。",
    traits: "24 网格 · 描边 1.5 · 纯线",
    spec: [["网格", "24，活动区 18"], ["描边", "1.5，圆端圆角"], ["圆角", "大体 2–2.5，细部 1–1.5"], ["填充", "无，只用 currentColor"], ["选中", "图标不变，所在行变实"]],
    g: (icon) => line(icon, { w: 1.5 }),
  },
  B: {
    file: "B.dc.html",
    name: "B · 线面双态",
    short: "B 线面",
    lead: "平时是线，主体铺一层淡墨；选中时整个变成实心墨，和「选中是墨色」是同一条规则。",
    traits: "描边 1.75 · 主体 12% 墨 · 选中实心",
    spec: [["网格", "24，活动区 18"], ["描边", "1.75，圆端圆角"], ["填充", "主体 12% currentColor"], ["选中", "实心单色，部件间留 0.85 缝，细节镂空"], ["一个图标", "两份：线形 + 实心"]],
    g: (icon) => line(icon, { w: 1.75, tint: 0.12 }),
    sel: (icon) => solid(icon, { style: "Bsel" }),
  },
  C: {
    file: "C.dc.html",
    name: "C · 纸片",
    short: "C 纸片",
    lead: "kubai 分层画法的 Sunbeam 版：浮起材质做成的小物件，纸面渐变、发丝外描边、顶光和暖色投影；结果态可以点亮一个部件。",
    traits: "两层纸片 · 外描边 · 顶光 · 暖影",
    spec: [["网格", "24，整体缩 0.92"], ["层次", "后片（灰纸）+ 前片（白纸），可加一条墨带"], ["边与光", "外描边 0.85，顶光 0.7，暖色双层投影"], ["点亮", "结果态一个部件用黄，每屏最多一处"], ["尺寸", "建议 32px 以上"]],
    g: (icon, o) => paper(icon, o),
  },
  D: {
    file: "D.dc.html",
    name: "D · 双色实心",
    short: "D 双色",
    lead: "实心墨块，两个墨阶：物件本体用浅墨，动作部件用满墨，部件之间留一道缝。",
    traits: "实心 · 36% / 100% 两阶 · 缝 0.85",
    spec: [["网格", "24，实形外扩 0.75"], ["墨阶", "浅 36%，满 100%"], ["缝", "部件之间 0.85，细节镂空 1.5"], ["选中", "图标不变，所在行变实"], ["深色", "同一套墨阶，取亮墨"]],
    g: (icon) => solid(icon, { style: "D" }),
  },
};

function glyph(dir, id, size, { scheme = "light", sel = false, lit = false, color = "", cls = "" } = {}) {
  const d = DIRS[dir];
  const icon = byId[id];
  const inner = sel && d.sel ? d.sel(icon) : d.g(icon, { scheme, lit });
  return svg(inner, { size, cls, style: color ? `color: ${color}; flex: none` : "flex: none" });
}

// ---------------------------------------------------------------------------
// Page frame and the Sunbeam tokens, light (.lt) and dark (.dk)

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400&amp;family=IBM+Plex+Sans:wght@400;500&amp;family=JetBrains+Mono:wght@400&amp;display=swap" rel="stylesheet">`;

const SANS = `'IBM Plex Sans', 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', 'Microsoft YaHei', system-ui, sans-serif`;
const DISPLAY = `Fraunces, 'PingFang SC', 'Noto Sans SC', serif`;
const MONO = `'JetBrains Mono', ui-monospace, monospace`;

const TOKENS = [
  `.lt{--bg:hsl(40 30% 97%);--fg:hsl(22 14% 7%);--mf:hsl(30 6% 40%);--glyph:hsl(30 6% 40%);--card:#fff;--bd:hsl(36 16% 85%);--ff:rgb(20 18 14/.05);--ft:#fff;--rf1:#fff;--rf2:hsl(40 12% 95%);--re:rgb(20 18 14/.08);--rh:rgb(255 255 255/.95);--rs:0 1px 1px rgb(20 18 14/.04),0 2px 6px -1px rgb(20 18 14/.08);--pf1:hsl(40 14% 97.6%);--pf2:hsl(40 10% 95.8%);--pe:rgb(20 18 14/.07);--ph:rgb(255 255 255/.8);--ps:0 1px 2px rgb(20 18 14/.06),0 12px 32px -8px rgb(20 18 14/.16),0 32px 64px -16px rgb(20 18 14/.14);--wf:rgb(20 18 14/.055);--ws:inset 0 1px 2px rgb(20 18 14/.06);--cv:hsl(40 24% 95%);--dot:hsl(34 12% 80%);--sh1:0 1px 0 rgb(20 18 14/.04),0 1px 2px rgb(20 18 14/.06);--sh2:0 1px 0 rgb(20 18 14/.04),0 4px 10px -2px rgb(20 18 14/.08);color:var(--fg)}`,
  `.dk{--bg:hsl(22 18% 3%);--fg:hsl(40 30% 97%);--mf:hsl(34 12% 72%);--glyph:hsl(34 12% 72%);--card:hsl(24 12% 12%);--bd:hsl(26 10% 18%);--ff:rgb(255 255 255/.07);--ft:hsl(26 6% 24%);--rf1:hsl(30 4% 29%);--rf2:hsl(30 4% 23.5%);--re:rgb(0 0 0/.42);--rh:rgb(255 255 255/.15);--rs:0 1px 1px rgb(0 0 0/.2),0 2px 6px -1px rgb(0 0 0/.45);--pf1:hsl(30 3% 22.5%);--pf2:hsl(30 3% 20.5%);--pe:rgb(0 0 0/.4);--ph:rgb(255 255 255/.12);--ps:0 1px 2px rgb(0 0 0/.3),0 12px 32px -8px rgb(0 0 0/.5),0 32px 64px -16px rgb(0 0 0/.45);--wf:rgb(255 255 255/.06);--ws:inset 0 1px 2px rgb(0 0 0/.25);--cv:hsl(24 14% 6%);--dot:hsl(26 10% 17%);--sh1:0 1px 0 rgb(0 0 0/.3),0 1px 2px rgb(0 0 0/.4);--sh2:0 1px 0 rgb(0 0 0/.3),0 4px 10px -2px rgb(0 0 0/.5);color:var(--fg)}`,
  `.face{border:1px solid var(--re);background:linear-gradient(var(--rf1),var(--rf2)) padding-box;box-shadow:inset 0 1px 0 var(--rh),var(--rs)}`,
  `.panel{border:1px solid var(--pe);background:linear-gradient(var(--pf1),var(--pf2)) padding-box;box-shadow:inset 0 1px 0 var(--ph),var(--ps)}`,
  `.prim{border:1px solid rgb(110 70 0/.16);background:linear-gradient(hsl(48 100% 60%),hsl(46 100% 49%)) padding-box;box-shadow:inset 0 1px 0 rgb(255 255 255/.5),var(--rs);color:hsl(22 14% 7%)}`,
  `.dots{background-image:radial-gradient(var(--dot) 1px,transparent 1px);background-size:20px 20px}`,
  `button{font:inherit;color:inherit;cursor:default;white-space:nowrap;flex:none}`,
];

function page({ title, w, h, body, extra = [], interactive = false }) {
  const style = ["body{margin:0}", ...TOKENS, ...extra].join("\n");
  const props = JSON.stringify({ $preview: { width: w, height: h } });
  const dc = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<title>${title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
${FONTS}
<style>
${style}
</style>
</helmet>
${body}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='${props}'>
class Component extends DCLogic {
renderVals() {
return {};
}
}
</script>
</body>
</html>
`;
  const preview = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>${title}</title>${FONTS}<style>${style}</style></head><body>${body}</body></html>`;
  return { dc, preview, interactive };
}

const defsBlock = () =>
  `<svg width="0" height="0" aria-hidden="true" style="position: absolute; width: 0; height: 0; overflow: hidden"><defs>${paperDefs("light")}${paperDefs("dark")}</defs></svg>`;

const root = (w, inner, h = 0) =>
  `<div class="lt" style="width: ${w}px; min-height: ${h}px; box-sizing: border-box; padding: 64px; background: var(--bg); font-family: ${SANS}; position: relative">${defsBlock()}${inner}</div>`;

const h1 = (text) => `<h1 style="margin: 0; font-family: ${DISPLAY}; font-weight: 400; font-size: 48px; line-height: 1.05; letter-spacing: -0.01em">${text}</h1>`;
const lead = (text, max = 720) => `<p style="margin: 12px 0 0; max-width: ${max}px; font-size: 17px; line-height: 1.6; color: var(--mf)">${text}</p>`;
const section = (title, note) =>
  `<div style="display: flex; align-items: baseline; gap: 14px; margin: 48px 0 16px"><h2 style="margin: 0; font-size: 18px; font-weight: 500">${title}</h2><span style="font-size: 13px; color: var(--mf)">${note}</span></div>`;
const caption = (text) => `<div style="font-family: ${MONO}; font-size: 12px; color: var(--mf)">${text}</div>`;

// ---------------------------------------------------------------------------
// Mock contexts

const center = "display: flex; align-items: center; justify-content: center";
const flatIconBtn = (size) =>
  `width: ${size}px; height: ${size}px; border-radius: 999px; border: 0; background: var(--ff); padding: 0; ${center}`;

function flatWindow(dir, scheme) {
  const g = (id, size, o = {}) => glyph(dir, id, size, { scheme, ...o });
  const cls = scheme === "light" ? "lt" : "dk";
  const dot = `<span style="width: 10px; height: 10px; border-radius: 999px; background: var(--bd)"></span>`;
  const nav = [
    ["chat", "对话"],
    ["calendar", "日历"],
    ["folder", "文件夹", true],
    ["image", "图片"],
    ["settings", "设置"],
  ]
    .map(
      ([id, label, on]) =>
        `<button type="button"${on ? ' aria-current="page"' : ""} style="display: flex; align-items: center; gap: 10px; width: 100%; height: 36px; padding: 0 12px; border: 0; border-radius: 999px; text-align: left; font-size: 14px; ${on ? "background: var(--ff); font-weight: 500; color: var(--fg)" : "background: transparent; color: var(--fg)"}">${g(id, 18, { sel: on, color: on ? "var(--fg)" : "var(--mf)" })}<span>${label}</span></button>`,
    )
    .join("");
  return `<div class="${cls}" style="border-radius: 24px; background: var(--cv); padding: 24px">
<div style="border-radius: 18px; border: 1px solid var(--bd); background: var(--bg); overflow: hidden; box-shadow: var(--sh2)">
<div style="height: 52px; display: flex; align-items: center; gap: 12px; padding: 0 10px 0 16px; border-bottom: 1px solid var(--bd)">
<div style="display: flex; gap: 6px">${dot}${dot}${dot}</div>
<div style="display: flex; align-items: center; gap: 6px; margin-left: 10px; font-size: 13px; color: var(--mf)">${g("folder", 16, { color: "var(--mf)" })}<span>素材</span><span>/</span><span style="color: var(--fg)">春季发布</span></div>
<div style="margin-left: auto; display: flex; gap: 6px; align-items: center">
<button type="button" aria-label="搜索" style="${flatIconBtn(32)}">${g("search", 16)}</button>
<button type="button" aria-label="通知" style="${flatIconBtn(32)}">${g("bell", 16)}</button>
<button type="button" style="height: 32px; display: flex; align-items: center; gap: 6px; padding: 0 14px 0 11px; border: 0; border-radius: 999px; background: var(--ff); font-size: 13px; font-weight: 500">${g("chat", 16)}<span>对话</span></button>
</div>
</div>
<div style="display: flex; height: 272px">
<nav aria-label="导航" style="width: 184px; box-sizing: border-box; padding: 10px; border-right: 1px solid var(--bd); display: flex; flex-direction: column; gap: 2px">${nav}</nav>
<div style="flex: 1; ${center}; flex-direction: column; gap: 10px; padding: 24px">
<div style="width: 48px; height: 48px; border-radius: 16px; background: var(--ff); color: var(--mf); ${center}; margin-bottom: 4px">${g("folder", 20)}</div>
<div style="font-size: 15px; font-weight: 500">还没有文件</div>
<div style="font-size: 13px; color: var(--mf)">把文件拖到这里，或者从模板开始。</div>
<button type="button" style="margin-top: 6px; height: 32px; display: flex; align-items: center; gap: 6px; padding: 0 14px 0 11px; border: 0; border-radius: 999px; background: var(--ff); font-size: 13px; font-weight: 500">${g("download", 16)}<span>下载模板</span></button>
</div>
</div>
</div>
</div>`;
}

function raisedLayer(dir, scheme) {
  const g = (id, size, o = {}) => glyph(dir, id, size, { scheme, ...o });
  const cls = scheme === "light" ? "lt" : "dk";
  const rb = (id, label) =>
    `<button type="button" class="face" aria-label="${label}" style="width: 40px; height: 40px; box-sizing: border-box; border-radius: 999px; padding: 0; ${center}">${g(id, 18)}</button>`;
  const rows = [
    ["folder", "打开", ""],
    ["download", "下载", "⌘D", true],
    ["lock", "锁定", "⌘L"],
    ["bell", "提醒我", ""],
    ["settings", "设置", "⌘,"],
  ]
    .map(
      ([id, label, kbd, hi]) =>
        `<button type="button" style="display: flex; align-items: center; gap: 10px; width: 100%; height: 34px; padding: 0 10px; border: 0; border-radius: 8px; font-size: 14px; text-align: left; background: ${hi ? "var(--ff)" : "transparent"}">${g(id, 16, { color: hi ? "var(--fg)" : "var(--mf)" })}<span>${label}</span><span style="margin-left: auto; font-family: ${MONO}; font-size: 12px; color: var(--mf)">${kbd}</span></button>`,
    )
    .join("");
  return `<div class="${cls} dots" style="border-radius: 24px; background-color: var(--cv); padding: 32px; display: flex; gap: 28px; align-items: flex-start; height: 300px; box-sizing: border-box">
<div style="display: flex; flex-direction: column; gap: 20px">
<div class="panel" data-material="raised" style="border-radius: 28px; padding: 7px; display: flex; gap: 8px; align-items: center">
${rb("mic", "录音")}${rb("image", "换背景")}
<div role="radiogroup" aria-label="视图" style="border-radius: 999px; padding: 4px; display: flex; gap: 4px; background: var(--wf); box-shadow: var(--ws)">
<button type="button" role="radio" aria-checked="true" aria-label="日历" class="face" style="width: 40px; height: 32px; box-sizing: border-box; border-radius: 999px; padding: 0; ${center}">${g("calendar", 16, { sel: true })}</button>
<button type="button" role="radio" aria-checked="false" aria-label="对话" style="width: 40px; height: 32px; border: 0; border-radius: 999px; padding: 0; background: transparent; color: var(--mf); ${center}">${g("chat", 16)}</button>
</div>
<button type="button" class="prim" style="height: 40px; box-sizing: border-box; display: flex; align-items: center; gap: 7px; padding: 0 18px 0 14px; border-radius: 999px; font-size: 14px; font-weight: 500">${g("download", 18, { color: "hsl(22 14% 7%)" })}<span>下载</span></button>
</div>
<div style="font-size: 13px; color: var(--mf); max-width: 300px; line-height: 1.5">面板里的按钮是浮起面：渐变、发丝边、顶光和阴影。</div>
</div>
<div class="panel" data-material="raised" role="menu" style="width: 216px; border-radius: 14px; padding: 6px; display: flex; flex-direction: column; gap: 1px">${rows}</div>
</div>`;
}

function objects(dir, scheme) {
  const g = (id, size, o = {}) => glyph(dir, id, size, { scheme, ...o });
  const cls = scheme === "light" ? "lt" : "dk";
  const chip = (id) =>
    `<div style="width: 32px; height: 32px; box-sizing: border-box; border-radius: 10px; border: 1px solid var(--bd); background: var(--card); box-shadow: var(--sh1); color: var(--glyph); ${center}">${g(id, 18)}</div>`;
  const group = (inner, label) =>
    `<div style="display: flex; flex-direction: column; gap: 12px"><div style="display: flex; gap: 12px; align-items: center; height: 64px">${inner}</div>${caption(label)}</div>`;
  return `<div class="${cls}" style="border-radius: 24px; background: var(--cv); padding: 28px 32px; display: flex; gap: 40px; align-items: flex-start">
${group(chip("folder") + chip("calendar") + chip("mic"), "功能卡片 32 · 字形 18")}
${group(`<div style="width: 48px; height: 48px; border-radius: 16px; background: var(--wf); box-shadow: var(--ws); color: var(--mf); ${center}">${g("image", 20)}</div>`, "空状态 48")}
${group(g("folder", 64) + g("calendar", 64, { lit: dir === "C" }) + g("lock", 64), dir === "C" ? "物件 64 · 日历点亮（结果态）" : "物件 64")}
</div>`;
}

const two = (a, b) => `<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px">${a}${b}</div>`;

function directionBoard(key) {
  const d = DIRS[key];
  resetIds(key.toLowerCase() + "x");
  const specRows = d.spec
    .map(
      ([k, v]) =>
        `<div style="display: contents"><dt style="font-size: 13px; color: var(--mf)">${k}</dt><dd style="margin: 0; font-size: 13px">${v}</dd></div>`,
    )
    .join("");
  const header = `<div style="display: flex; gap: 48px; align-items: flex-start; justify-content: space-between">
<div>${h1(d.name)}${lead(d.lead, 640)}</div>
<dl style="margin: 6px 0 0; display: grid; grid-template-columns: auto auto; column-gap: 20px; row-gap: 8px; width: 420px; flex: none">${specRows}</dl>
</div>`;
  const body = root(
    1440,
    header +
      section("扁平", "页面和窗口外框：控件只有一层填充，没有边，没有阴影") +
      two(flatWindow(key, "light"), flatWindow(key, "dark")) +
      section("浮起", "浮在页面上的层：面板、菜单，以及里面的每个控件") +
      two(raisedLayer(key, "light"), raisedLayer(key, "dark")) +
      section("物件尺寸", "功能卡片的图标块、空状态、引导和分类") +
      two(objects(key, "light"), objects(key, "dark")),
    1344,
  );
  return page({ title: d.name, w: 1440, h: 1344, body });
}

// ---------------------------------------------------------------------------
// Overview

function overview() {
  resetIds("ov");
  const rows = [
    ["lucide", false],
    ["A", false],
    ["B", false],
    ["B", true],
    ["C", false],
    ["D", false],
  ];
  const label = ([k, sel]) =>
    `<div style="height: 72px; display: flex; flex-direction: column; justify-content: center; gap: 4px"><div style="font-size: 15px; font-weight: 500">${sel ? "B · 选中态" : DIRS[k].name}</div>${caption(sel ? "实心单色 · 细节镂空" : DIRS[k].traits)}</div>`;
  const names = ICONS.map((i) => `<div style="width: 44px; text-align: center; font-size: 12px; color: var(--mf)">${i.zh}</div>`).join("");
  const card = (scheme) => {
    const cls = scheme === "light" ? "lt" : "dk";
    const r = rows
      .map(
        ([k, sel]) =>
          `<div style="height: 72px; display: flex; align-items: center">${ICONS.map((i) => `<div style="width: 44px; ${center}">${glyph(k, i.id, 24, { scheme, sel })}</div>`).join("")}</div>`,
      )
      .join("");
    return `<div class="${cls}" style="border-radius: 24px; background: ${scheme === "light" ? "var(--card)" : "var(--bg)"}; border: 1px solid var(--bd); padding: 8px 16px 12px"><div style="height: 40px; display: flex; align-items: center">${names}</div>${r}</div>`;
  };
  const body = root(
    1440,
    h1("Sunbeam 图标 · 第 1 轮") +
      lead("同样十个图标，按四种画法各画一遍，24px。第一行是组件里现在用的 lucide，作为对照。每个方向放进扁平和浮起界面的样子在下面一排画板里，悬停动效在右边的画板里。", 760) +
      `<div style="display: flex; gap: 16px; margin-top: 40px; align-items: flex-start">
<div style="width: 290px; flex: none; padding-top: 49px">${rows.map(label).join("")}</div>
${card("light")}${card("dark")}
</div>`,
    780,
  );
  return page({ title: "四个方向总览", w: 1440, h: 780, body });
}

// ---------------------------------------------------------------------------
// Hover motion

const MOTION = [
  `.mv{transition:background-color 120ms}.mv:hover{background-color:var(--ff)}`,
  `.mv g,.mv svg{transition:transform 200ms cubic-bezier(.22,1,.36,1)}.mv:hover g,.mv:hover svg,.mv:focus-visible g,.mv:focus-visible svg{transition-duration:360ms}`,
  `.pt-front{transform-origin:12px 19.5px}.mv:hover .pt-front,.mv:focus-visible .pt-front{transform:skewX(-8deg) scaleY(.82) scaleX(.94)}`,
  `.mv:hover .m-search,.mv:focus-visible .m-search{transform:rotate(-14deg) translate(-1px,-1px)}`,
  `.mv:hover .pt-arrow,.mv:focus-visible .pt-arrow{transform:translateY(1.75px)}`,
  `.pt-bell,.pt-clapper{transform-origin:12px 4px}.mv:hover .pt-bell,.mv:focus-visible .pt-bell{animation:swing 760ms cubic-bezier(.22,1,.36,1)}.mv:hover .pt-clapper,.mv:focus-visible .pt-clapper{animation:swing2 760ms cubic-bezier(.22,1,.36,1)}`,
  `@keyframes swing{20%{transform:rotate(14deg)}45%{transform:rotate(-9deg)}70%{transform:rotate(4deg)}100%{transform:none}}`,
  `@keyframes swing2{25%{transform:rotate(22deg)}50%{transform:rotate(-14deg)}75%{transform:rotate(6deg)}100%{transform:none}}`,
  `.m-calendar{transform-origin:50% 22%}.mv:hover .m-calendar,.mv:focus-visible .m-calendar{animation:flip 620ms cubic-bezier(.22,1,.36,1)}`,
  `@keyframes flip{35%{transform:perspective(60px) rotateX(32deg)}100%{transform:none}}`,
  `.mv:hover .pt-shackle,.mv:focus-visible .pt-shackle{transform:translateY(-2px)}`,
  `.pt-l1,.pt-l2{transform-origin:7.5px 0}.mv:hover .pt-l1,.mv:focus-visible .pt-l1{animation:write 420ms cubic-bezier(.22,1,.36,1) both}.mv:hover .pt-l2,.mv:focus-visible .pt-l2{animation:write 420ms 110ms cubic-bezier(.22,1,.36,1) both}`,
  `@keyframes write{0%{transform:scaleX(0)}100%{transform:none}}`,
  `.pt-gear{transform-origin:12px 12px}.mv:hover .pt-gear,.mv:focus-visible .pt-gear{transform:rotate(45deg);transition-duration:620ms}`,
  `.mv:hover .pt-sun,.mv:focus-visible .pt-sun{transform:translateY(-1.5px)}`,
  `.pt-capsule{transform-origin:12px 15px}.mv:hover .pt-capsule,.mv:focus-visible .pt-capsule{transform:rotate(-12deg)}`,
  `@media (prefers-reduced-motion: reduce){.mv g,.mv svg{animation:none !important;transition:none !important;transform:none !important} }`,
];

const MOTION_NOTE = {
  folder: "前片打开",
  search: "镜片扫一下",
  download: "箭头落进托盘",
  bell: "摆动一次",
  calendar: "翻一页",
  lock: "锁扣弹起",
  chat: "字一行行写出",
  settings: "转一齿",
  image: "太阳升起",
  mic: "收音头抬起",
};

function motionBoard() {
  resetIds("mo");
  const row = (k) => {
    const btns = ICONS.map(
      (i) =>
        `<button type="button" class="mv" aria-label="${i.zh}" style="width: 104px; height: 96px; border: 0; border-radius: 16px; background: transparent; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px">${glyph(k, i.id, 32, { cls: `m-${i.id}` })}<span style="font-size: 12px; color: var(--mf)">${MOTION_NOTE[i.id]}</span></button>`,
    ).join("");
    return `<div style="display: flex; align-items: center; gap: 16px; padding: 8px 16px; border-radius: 24px; background: var(--card); border: 1px solid var(--bd)"><div style="width: 150px; flex: none; font-size: 15px; font-weight: 500">${DIRS[k].name}</div><div style="display: flex; gap: 4px">${btns}</div></div>`;
  };
  const body = root(
    1440,
    h1("悬停动效") +
      lead("把指针放在图标上，或用 Tab 键聚焦，播放一次，离开时回到静止。每个动作都是物件自己会做的事，用 Sunbeam 的 ease-out 曲线，进场 360ms，退场 200ms；开启减弱动态效果时不动。", 820) +
      `<div style="display: flex; flex-direction: column; gap: 12px; margin-top: 36px">${["A", "B", "C", "D"].map(row).join("")}</div>`,
    776,
  );
  return page({ title: "悬停动效", w: 1440, h: 776, body, extra: MOTION, interactive: true });
}

// ---------------------------------------------------------------------------

const boards = {
  "Main.dc.html": overview(),
  "Motion.dc.html": motionBoard(),
  "Lucide.dc.html": directionBoard("lucide"),
  "A.dc.html": directionBoard("A"),
  "B.dc.html": directionBoard("B"),
  "C.dc.html": directionBoard("C"),
  "D.dc.html": directionBoard("D"),
};

for (const [file, b] of Object.entries(boards)) {
  writeFileSync(`${ROOT}/project/${file}`, b.dc);
  writeFileSync(`${ROOT}/preview/${file.replace(".dc.html", ".html")}`, b.preview);
  console.log(file, (b.dc.length / 1024).toFixed(0) + " KB");
}
