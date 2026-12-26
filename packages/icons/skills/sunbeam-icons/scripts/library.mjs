import { badgeParts } from "./actions/index.mjs";
import { align } from "./lib/alignment.mjs";
import { compositeTone } from "./lib/tone.mjs";
import { animate, markArt, still } from "./animate.mjs";
import { catalog, svg, style, mutedStyle } from "./catalog.mjs";
import categories from "./data/categories.json" with { type: "json" };
import index from "./data/library.json" with { type: "json" };
import line from "./data/line.json" with { type: "json" };
import outline from "./data/outline.json" with { type: "json" };
import original from "./data/original.json" with { type: "json" };

export { categories };
const marks = {
  ai: ["智能 AI", "M9.9 13.9L11.1 10.3L12.3 13.9M10.5 12.7H11.7M14.2 10.3V13.9"],
  code: ["代码 开发", "M11 10.5L9.5 12L11 13.5M13 10.5L14.5 12L13 13.5"],
  dollar: [
    "金额 价格",
    "M13.5 10.5H11.4C10 10.5 10 12 11.4 12H12.6C14 12 14 13.6 12.6 13.6H10.5M12 9.6V10.5M12 13.6V14.4",
  ],
  exclamation: [
    "警示 注意 warning",
    "M12 11.48V12.19M12 13.5H12.01M9.16 14.78L12 9.08L14.84 14.78Z",
  ],
  flame: ["热门 火焰", "M10 12Q10.4 11 11.4 11.5L12 9.4Q16.2 14 12 14.3Q9.6 14 10 12Z"],
  key: [
    "密钥 钥匙",
    "M11.6 12.4L9.8 14.2M10.4 13.6L11.2 14.4M11.3 11.3a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0",
  ],
  pause: ["暂停", "M10.7 10.2V13.8M13.3 10.2V13.8"],
  pin: [
    "定位 地址",
    "M12 14.5Q10 12.8 10 11.6a2 2 0 1 1 4 0Q14 12.8 12 14.5ZM12 11.6H12.01",
  ],
  question: [
    "问题 帮助 help",
    "M10.5 11C10.5 9.3 13.5 9.3 13.5 11Q13.5 11.7 12 12.4M12 14.3H12.01",
  ],
  share: ["分享 共享", "M10 13.6Q10 11.5 14 11.5M12.5 10L14 11.5L12.5 13"],
  spark: ["闪耀 灵感", "M12 9.6V14.4M9.9 10.8L14.1 13.2M9.9 13.2L14.1 10.8"],
  sparkles: ["闪光 美化", "M11.3 10.4V14.4M9.3 12.4H13.3M13.9 9.6V11M13.2 10.3H14.6"],
  user: [
    "用户 个人 person",
    "M10 14.4Q10 13.17 12 13.17Q14 13.17 14 14.4M10.9 10.32a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0",
  ],
  input: ["导入 import", "M9.8 11.8H14M11.5 10.1L9.8 11.8L11.5 13.5"],
  output: ["导出 export", "M10 14L14 10M11.2 10H14V12.8"],
  symlink: ["快捷方式 shortcut", "M10 14V11.6H14M12.4 10L14 11.6L12.4 13.2"],
  play: ["播放", "M10.5 9.8L14 12L10.5 14.2Z"],
  dot: ["未读 通知 unread", "M10.8 12a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0"],

  check: [
    "完成 确认 成功 对勾 勾选 verified done success",
    "M9.8 12L11.25 13.5L14.2 10.2",
  ],
  x: [
    "关闭 取消 失败 删除 叉号 close remove error",
    "M10.3 10.3L13.9 13.9",
    "M13.9 10.3L10.3 13.9",
  ],
  plus: ["添加 新增 add", "M10 12H14M12 10V14"],
  minus: ["移除 减少 remove", "M10 12H14"],
  alert: ["警告 异常 warning", "M12 9.8V11.8M12 14H12.01"],
  info: ["信息 详情", "M12 10H12.01M12 12V14"],
  search: [
    "搜索 查找",
    "M13 12.8L14.3 14.1M9.7 11.4a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0",
  ],
  clock: [
    "时间 等待 历史 pending",
    "M9.4 12a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0M12 11V12L12.8 12.5",
  ],
  lock: [
    "锁定 加密 安全",
    "M10 12Q10 11.5 11 11.5H13Q14 11.5 14 12V13.4Q14 14.2 13 14.2H11Q10 14.2 10 13.4ZM10.8 11.5V10.8A1.2 1.2 0 0 1 13.2 10.8V11.5",
  ],
  up: ["上移 上传 upload", "M12 14V10M10 12L12 10L14 12"],
  down: ["下移 下载 download", "M12 10V14M10 12L12 14L14 12"],
  right: ["前往 下一步", "M10 12H14M12 10L14 12L12 14"],
  star: [
    "收藏 星标 favorite",
    "M12 9.5L12.85 11L14.5 11.4L13.3 12.6L13.5 14.2L12 13.5L10.5 14.2L10.7 12.6L9.5 11.4L11.15 11Z",
  ],
  sparkle: [
    "智能 魔法 AI",
    "M12 9.5Q12.4 11.6 14.5 12Q12.4 12.4 12 14.5Q11.6 12.4 9.5 12Q11.6 11.6 12 9.5Z",
  ],
  heart: ["喜欢 点赞 收藏", "M12 10.8C10 8.5 7.5 12 12 14C16.5 12 14 8.5 12 10.8Z"],
  sync: ["刷新 同步", "M14 11A2.25 2.25 0 1 0 14 13M12.5 11H14V9.5"],
  backup: ["备份 恢复", "M9.8 11A2.3 2.3 0 1 1 10 13.5M9.8 9.5V11H11.3"],
  bolt: ["闪电 快速", "M12.6 9.6L10 12.3H13.8L11.4 14.4"],
  cog: [
    "设置 配置 settings",
    "M10.2 12a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0M12 9.5V10.2M12 13.8V14.5M9.5 12H10.2M13.8 12H14.5",
  ],
  off: ["禁用 关闭 隐藏 disabled", "M2 2L14 14"],
};

const groups = Object.fromEntries(categories.map((c) => [c.id, c]));
// The core entries retain their hand-authored geometry and animation rules.
export const library = Object.fromEntries(
  Object.entries(index).map(([name, item]) => {
    const category = groups[item.category],
      base = item.base || item.family;
    const parent = index[base],
      mark = marks[item.mark];
    if (item.mark && !mark) throw Error("Missing mark for " + name);
    const zh = mark ? parent.zh + " · " + mark[0].split(" ")[0] : item.zh;
    const tags = [
      name,
      zh,
      item.tags,
      base,
      parent?.zh,
      parent?.tags,
      mark?.[0],
      category.id,
      category.en,
      category.zh,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return [name, { ...item, name, zh, tags, base }];
  }),
);

// Used by the offline browser and the CLI. Exact names precede keyword hits.
export function filterIcons(
  entries,
  { category = "", query = "", family = "", kind = "" } = {},
) {
  const q = query.trim().toLowerCase();
  const parts = q.split(/\s+/).filter(Boolean);
  const rank = (e) =>
    e.name === q || e.zh === q ? 0 : e.name.startsWith(q) || e.zh?.startsWith(q) ? 1 : 2;
  const matches = entries.filter(
    (e) =>
      (!category || e.category === category) &&
      (!family || e.base === family || e.name === family) &&
      (!kind || (kind === "variants" ? !!e.base : !e.base)) &&
      parts.every((term) => e.tags.includes(term)),
  );
  if (q) matches.sort((a, b) => rank(a) - rank(b));
  return matches;
}

function art(e, tone, id, active = true) {
  if (e.source === "core")
    return svg(catalog[e.name], 16, tone === mutedStyle.duo, false).replace(
      /^<svg[^>]*>|<\/svg>$/g,
      "",
    );
  if (e.source === "badge") {
    // Reserve a clear corner before painting the mark. The diagonal cut keeps
    // an off-state transparent on either theme and on arbitrary button fills.
    const off = e.mark === "off";
    const cut = off
      ? "M0 2.7L13.3 16H0ZM2.7 0H16V13.3Z"
      : "M0 0H16V8H12A4 4 0 0 0 8 12V16H0Z";
    const parts = badgeParts(e);
    const offset = off || parts ? "" : "translate(-.3 -.3)";
    const paths = parts?.symbol
      ? parts.symbol(
          marks[e.mark][1]
            .split(/(?=M)/)
            .map((d) => '<path d="' + d + '"/>')
            .join(""),
        )
      : markArt(e.mark, marks[e.mark].slice(1));
    const base = still(art(library[e.base], tone, id + "p", false))
      .replaceAll('stroke-opacity="' + tone + '"', 'stroke-opacity="1"')
      .replaceAll('opacity="' + tone + '"', 'opacity="1"');
    const parent = parts ? parts.subject(base) : base;
    // The live slash and its knockout use one normalized path. A stationary
    // diagonal cut would show through even after the slash retracts.
    const retracting = off && parts;
    const clearance = retracting
      ? `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="16" height="16"><rect width="16" height="16" fill="#fff" stroke="none"/><g stroke="#000" stroke-width="3.82">${paths}</g></mask>`
      : `<clipPath id="${id}"><path d="${cut}"/></clipPath>`;
    return `<defs>${clearance}</defs><g ${retracting ? "mask" : "clip-path"}="url(#${id})" opacity="${tone}">${parent}</g><g data-mark="${e.mark}" stroke-width="${off ? 1.25 : e.mark === "exclamation" ? 0.8 : 1.1}"><g transform="${offset || "translate(0)"}">${paths}</g></g>`;
  }
  const prepare = (body) => (active ? compositeTone(animate(e, body), tone) : body);
  if (e.source === "original") return prepare(original[e.name].replaceAll("TONE", tone));
  const body = (line[e.name] ?? outline[e.name])
    .replaceAll("TONE", tone)
    .replaceAll("__K__", id)
    .replaceAll("<mask ", '<mask stroke="none" ');
  // Some Tabler diagonals reach the edge of the 24-unit viewBox. Reserve
  // a full unit of breathing room, compensating the width after scaling.
  const wide = e.name === "fidget-spinner" || e.name === "math-x-floor-divide-y";
  const ratio = e.source === "tabler" ? (wide ? 0.57 : 0.6) : 0.625;
  const inset = +(8 - 12 * ratio).toFixed(3);
  return `<g transform="translate(${inset} ${inset}) scale(${ratio})" stroke-width="${+(style.stroke / ratio).toFixed(4)}">${prepare(body)}</g>`;
}

export function render(entry, size = 16, muted = false, suffix = "") {
  if (!entry.source) return svg(entry, size, muted);
  if (entry.source === "core") return svg(catalog[entry.name], size, muted);
  const tone = muted ? mutedStyle.duo : style.duo;
  const body = art(entry, tone, "sb-" + entry.name + suffix);
  const markup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-motion="${entry.ink || ["check", "x"].includes(entry.mark) ? "ink" : "parts"}">${body}</svg>`;
  return align(markup, entry.name);
}

// Keep this independent of DOM APIs. The same validation runs for list builds,
// standalone exports and the exhaustive test of the two tone strengths.
export function inspectAsset(e) {
  const issues = [];
  const fail = (rule, message) => issues.push({ rule, message });
  if (!groups[e.category]) fail("category", "unknown category");
  if (e.base && (!library[e.base] || library[e.base].base))
    fail("family", "missing or nested parent");
  const text = render(e);
  if (
    !/<(?:path|circle|rect|ellipse) /.test(text) ||
    /NaN|undefined|Infinity|__K__|TONE|SECONDARY/.test(text)
  )
    fail("geometry", "missing or unresolved drawing");
  if (
    /<(?!\/?(?:svg|g|path|circle|rect|ellipse|mask|clipPath|defs)\b)|\son\w+=|href=|url\((?!#)/i.test(
      text,
    )
  )
    fail("markup", "unexpected SVG markup");
  const ids = [...text.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  if (
    new Set(ids).size !== ids.length ||
    [...text.matchAll(/url\(#([^)]+)\)/g)].some((m) => !ids.includes(m[1]))
  )
    fail("mask", "duplicate or missing local target");
  const ink = e.ink || e.mark;
  if (ink === "x" || ink === "check") {
    const order = [...text.matchAll(/data-ink="([^"]+)"/g)].map((m) => m[1]);
    if (
      ink === "x"
        ? !/^x0,x1(,x0,x1)*$/.test(order.join())
        : !/^check0(,check1)?$/.test(order.join())
    )
      fail("stroke", "incorrect pen order");
  }
  return issues;
}
