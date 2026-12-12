// Sunbeam icon exploration engine (round 1).
// One source per icon, made of semantic parts; each direction is a renderer.
//
// Part kinds (shape list, used by the solid and layered directions):
//   body  closed shape, filled. t: 'lo' | 'hi' (two-tone), c: 'paper' | 'shade' | 'band' | 'lit'
//   free  open stroke (handles, arrows, shackles). c: 'tube' | 'deep'
//   mark  detail on a body: knocked out in solid, drawn in ink when layered
//   hole  cut through the body before it
// Each later body (and each free stroke with cut) cuts a gap into the bodies drawn before it.
// `line` holds the centerline paths of the line directions; `tint` the bodies a tinted line fills.

const f = (n) => +n.toFixed(3);

export const rr = (x, y, w, h, r) =>
  `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`;

export const circle = (cx, cy, r) =>
  `M${f(cx - r)} ${f(cy)}a${r} ${r} 0 1 0 ${f(2 * r)} 0a${r} ${r} 0 1 0 ${f(-2 * r)} 0Z`;

// A polyline whose inner corners are rounded with quadratic fillets.
export function rounded(points, radius, closed = false) {
  const n = points.length;
  const at = (i) => points[(i + n) % n];
  const rad = (i) => (Array.isArray(radius) ? radius[i] : radius);
  let d = "";
  for (let i = 0; i < n; i++) {
    const p = at(i);
    const r = rad(i);
    const isEnd = !closed && (i === 0 || i === n - 1);
    if (isEnd || !r) {
      d += `${i === 0 ? "M" : "L"}${f(p[0])} ${f(p[1])}`;
      continue;
    }
    const a = at(i - 1), b = at(i + 1);
    const la = Math.hypot(a[0] - p[0], a[1] - p[1]);
    const lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
    const ca = Math.min(r, la / 2), cb = Math.min(r, lb / 2);
    const p1 = [p[0] + ((a[0] - p[0]) / la) * ca, p[1] + ((a[1] - p[1]) / la) * ca];
    const p2 = [p[0] + ((b[0] - p[0]) / lb) * cb, p[1] + ((b[1] - p[1]) / lb) * cb];
    d += `${i === 0 ? "M" : "L"}${f(p1[0])} ${f(p1[1])}Q${f(p[0])} ${f(p[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + (closed ? "Z" : "");
}

// A gear: n teeth, centerline radii rTip / rRoot, half-angles of the tooth at tip and base.
export function gear(cx, cy, { n = 8, rTip = 9, rRoot = 7, tipHalf = 9, baseHalf = 14, fTip = 1, fRoot = 0.8 } = {}) {
  const P = (r, deg) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)];
  const pitch = 360 / n;
  const pts = [], rs = [];
  for (let k = 0; k < n; k++) {
    const c = -90 + k * pitch;
    // root arc points between teeth are added as a few samples
    pts.push(P(rRoot, c - baseHalf)); rs.push(fRoot);
    pts.push(P(rTip, c - tipHalf)); rs.push(fTip);
    pts.push(P(rTip, c + tipHalf)); rs.push(fTip);
    pts.push(P(rRoot, c + baseHalf)); rs.push(fRoot);
    const gapStart = c + baseHalf, gapEnd = c + pitch - baseHalf;
    for (let s = 1; s <= 2; s++) {
      pts.push(P(rRoot, gapStart + ((gapEnd - gapStart) * s) / 3)); rs.push(0.01);
    }
  }
  return rounded(pts, rs, true);
}

// ---------------------------------------------------------------------------
// The ten icons

const folderBack =
  "M3 17.5V6.5a2 2 0 0 1 2-2h3.17a2 2 0 0 1 1.66.89l.84 1.22a2 2 0 0 0 1.66.89H19a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z";
const bellBody =
  "M6 10.5a6 6 0 0 1 12 0v4.1c0 .85.36 1.66.99 2.23l.43.39a.75.75 0 0 1-.5 1.28H5.08a.75.75 0 0 1-.5-1.28l.43-.39A3 3 0 0 0 6 14.6Z";
const chatBubble =
  "M5.5 4.5h13A2.5 2.5 0 0 1 21 7v7.5a2.5 2.5 0 0 1-2.5 2.5h-7.2l-3.85 3.06A.6.6 0 0 1 6.5 20.6V17h-1A2.5 2.5 0 0 1 3 14.5V7a2.5 2.5 0 0 1 2.5-2.5Z";
const ridge = [[3.5, 16.5], [8.5, 11.5], [13.5, 16.5], [16.75, 13.25], [20.5, 17]];
const ridgeLine = rounded(ridge, [0, 1.3, 1.1, 1.2, 0]);
const ridgeShape = ridgeLine + "L20.5 17A2.5 2.5 0 0 1 18 19.5H6A2.5 2.5 0 0 1 3.5 17Z";
const trayShape =
  "M3 15h4.36a1.2 1.2 0 0 1 .95.47l.9 1.16a1.2 1.2 0 0 0 .95.47h3.68a1.2 1.2 0 0 0 .95-.47l.9-1.16a1.2 1.2 0 0 1 .95-.47H21v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z";
const gearPath = gear(12, 12);

export const ICONS = [
  {
    id: "folder",
    zh: "文件夹",
    line: [folderBack, { d: "M3 10.5h18", p: "front" }],
    tint: [rr(3, 10.5, 18, 9, 2)],
    shape: [
      { k: "body", d: folderBack, t: "lo", c: "shade" },
      { k: "body", d: rr(3, 10, 18, 9.5, 2), t: "hi", c: "paper", p: "front" },
    ],
  },
  {
    id: "search",
    zh: "搜索",
    line: [circle(10.5, 10.5, 6.75), { d: "M15.5 15.5 20.25 20.25", p: "handle" }],
    tint: [circle(10.5, 10.5, 6.75)],
    shape: [
      { k: "body", d: circle(10.5, 10.5, 6.6), t: "lo", c: "paper", only: ["D", "C"] },
      { k: "free", d: circle(10.5, 10.5, 6.6), w: 2, only: ["D"] },
      { k: "free", d: circle(10.5, 10.5, 6.5), w: 2.4, only: ["Bsel"] },
      { k: "mark", d: "M7.3 10.2a3.2 3.2 0 0 1 2.9-2.9", w: 1.5, only: ["C"] },
      { k: "free", d: "M15.7 15.7 20.4 20.4", w: 2.4, c: "tube", p: "handle" },
    ],
  },
  {
    id: "download",
    zh: "下载",
    line: [
      { d: "M12 3.75v10.5", p: "arrow" },
      { d: "M7.5 10 12 14.5 16.5 10", p: "arrow" },
      "M3.75 15.5v2.25a2 2 0 0 0 2 2h12.5a2 2 0 0 0 2-2V15.5",
    ],
    tint: [],
    shape: [
      { k: "body", d: trayShape, t: "lo", c: "paper" },
      { k: "free", d: "M12 3.5v9", w: 2.25, c: "deep", cut: true, p: "arrow" },
      { k: "free", d: "M8 9.25 12 13.25 16 9.25", w: 2.25, c: "deep", cut: true, p: "arrow" },
    ],
  },
  {
    id: "bell",
    zh: "通知",
    line: [{ d: bellBody, p: "bell" }, { d: "M10 20.75a2.25 2.25 0 0 0 4 0", p: "clapper" }],
    tint: [bellBody],
    shape: [
      { k: "body", d: bellBody, t: "hi", c: "paper", p: "bell" },
      { k: "body", d: "M9.9 20.1h4.2a2.1 2.1 0 0 1-4.2 0Z", t: "hi", c: "lit", p: "clapper" },
    ],
  },
  {
    id: "calendar",
    zh: "日历",
    line: [
      rr(3.5, 5, 17, 15, 2.5),
      "M3.5 9.75h17",
      "M8 3v3.5",
      "M16 3v3.5",
      { d: "M8 13.5h.01M12 13.5h.01M16 13.5h.01M8 16.75h.01M12 16.75h.01", p: "days" },
    ],
    tint: ["M3.5 9.75h17V7.5A2.5 2.5 0 0 0 18 5H6a2.5 2.5 0 0 0-2.5 2.5Z"],
    shape: [
      { k: "body", d: rr(3.25, 5, 17.5, 15, 2.5), t: "lo", c: "paper" },
      { k: "body", d: "M3.25 7.5A2.5 2.5 0 0 1 5.75 5h12.5a2.5 2.5 0 0 1 2.5 2.5v2.25H3.25Z", t: "hi", c: "band" },
      { k: "body", d: rr(13.25, 12.75, 3.75, 3.75, 1), t: "hi", c: "lit", p: "today", nocut: true, not: ["Bsel"] },
      { k: "hole", d: rr(13.25, 12.75, 3.75, 3.75, 1), only: ["Bsel"] },
      { k: "free", d: "M8 2.75v4.25", w: 2, c: "tube", cut: true },
      { k: "free", d: "M16 2.75v4.25", w: 2, c: "tube", cut: true },
    ],
  },
  {
    id: "lock",
    zh: "锁",
    line: [
      { d: "M8 11V8a4 4 0 0 1 8 0v3", p: "shackle" },
      rr(4.5, 11, 15, 9.5, 2.5),
      "M12 14.75v2",
    ],
    tint: [rr(4.5, 11, 15, 9.5, 2.5)],
    shape: [
      { k: "free", d: "M8.1 11.5V8.1a3.9 3.9 0 0 1 7.8 0v3.4", w: 2.2, c: "tube", t: "hi", p: "shackle" },
      { k: "body", d: rr(4.5, 11, 15, 9.25, 2.5), t: "lo", c: "paper" },
      { k: "mark", d: "M12 14.6v1.9", w: 1.75, not: ["D"] },
      { k: "body", d: rr(11.1, 14, 1.8, 3.2, 0.9), t: "hi", only: ["D"], nocut: true },
    ],
  },
  {
    id: "chat",
    zh: "对话",
    line: [chatBubble, { d: "M7.5 9h9", p: "l1" }, { d: "M7.5 12.5h5.5", p: "l2" }],
    tint: [chatBubble],
    shape: [
      { k: "body", d: chatBubble, t: "lo", c: "paper" },
      { k: "mark", d: "M7.5 9h9", w: 1.75, p: "l1", not: ["D"] },
      { k: "mark", d: "M7.5 12.5h5.5", w: 1.75, p: "l2", not: ["D"] },
      { k: "free", d: "M7.6 9h8.8", w: 2, only: ["D"], p: "l1" },
      { k: "free", d: "M7.6 12.5h5.4", w: 2, only: ["D"], p: "l2" },
    ],
  },
  {
    id: "settings",
    zh: "设置",
    line: [{ d: gearPath, p: "gear" }, circle(12, 12, 3)],
    tint: [gearPath],
    shape: [
      { k: "body", d: gearPath, t: "hi", c: "paper", p: "gear" },
      { k: "hole", d: circle(12, 12, 2.9) },
      { k: "body", d: circle(12, 12, 1.2), t: "lo", c: "shade", only: ["C"] },
    ],
  },
  {
    id: "image",
    zh: "图片",
    line: [rr(3.5, 4.5, 17, 15, 2.5), ridgeLine, { d: circle(15.25, 8.75, 1.6), p: "sun" }],
    tint: [ridgeShape],
    shape: [
      { k: "body", d: rr(3.25, 4.5, 17.5, 15, 2.5), t: "lo", c: "paper" },
      { k: "body", d: ridgeShape, t: "hi", c: "shade" },
      { k: "body", d: circle(15.25, 8.75, 1.6), t: "hi", c: "lit", p: "sun", nocut: true, not: ["Bsel"] },
      { k: "hole", d: circle(15.25, 8.75, 2.1), only: ["Bsel"] },
    ],
  },
  {
    id: "mic",
    zh: "麦克风",
    line: [{ d: rr(9, 3, 6, 11.25, 3), p: "capsule" }, "M5.5 11a6.5 6.5 0 0 0 13 0", "M12 17.5v3.25"],
    tint: [rr(9, 3, 6, 11.25, 3)],
    shape: [
      { k: "free", d: "M5.4 11a6.6 6.6 0 0 0 13.2 0", w: 2, c: "tube", t: "lo", cut: true },
      { k: "free", d: "M12 17.75v3", w: 2, c: "tube", t: "lo" },
      { k: "body", d: rr(9, 2.75, 6, 11.5, 3), t: "hi", c: "paper", p: "capsule" },
      { k: "mark", d: "M10.5 6.75h3M10.5 9.25h3", w: 1.4, p: "capsule" },
    ],
  },
];

// Lucide 1.91 (ISC), the set the components use today, for comparison.
export const LUCIDE = {
  folder: ['<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>'],
  search: ['<path d="m21 21-4.34-4.34"/>', '<circle cx="11" cy="11" r="8"/>'],
  download: ['<path d="M12 15V3"/>', '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>', '<path d="m7 10 5 5 5-5"/>'],
  bell: ['<path d="M10.268 21a2 2 0 0 0 3.464 0"/>', '<path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>'],
  calendar: ['<path d="M8 2v4"/>', '<path d="M16 2v4"/>', '<rect width="18" height="18" x="3" y="4" rx="2"/>', '<path d="M3 10h18"/>'],
  lock: ['<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>', '<path d="M7 11V7a5 5 0 0 1 10 0v4"/>'],
  chat: ['<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>'],
  settings: ['<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/>', '<circle cx="12" cy="12" r="3"/>'],
  image: ['<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>', '<circle cx="9" cy="9" r="2"/>', '<path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>'],
  mic: ['<path d="M12 19v3"/>', '<path d="M19 10v2a7 7 0 0 1-14 0v-2"/>', '<rect x="9" y="2" width="6" height="13" rx="3"/>'],
};

export const byId = Object.fromEntries(ICONS.map((i) => [i.id, i]));

// ---------------------------------------------------------------------------
// Renderers. Each returns the inner markup of a 24×24 viewBox.

let uid = 0;
export const resetIds = (prefix = "x") => {
  uid = 0;
  idPrefix = prefix;
};
let idPrefix = "x";
const nid = () => `${idPrefix}${(++uid).toString(36)}`;

const lineEntry = (e) => (typeof e === "string" ? { d: e } : e);
const wrapPart = (p, inner) => (p ? `<g class="pt-${p}">${inner}</g>` : inner);

function forStyle(icon, style) {
  return icon.shape.filter(
    (e) => (!e.only || e.only.includes(style)) && (!e.not || !e.not.includes(style)),
  );
}

/** Lucide as shipped, at a given stroke. */
export function lucide(icon, { w = 2 } = {}) {
  return `<g stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${LUCIDE[icon.id].join("")}</g>`;
}

/** A · Ink line. B (rest) · line with a tinted body. */
export function line(icon, { w = 1.5, tint = 0 } = {}) {
  let s = "";
  if (tint && icon.tint.length)
    s += icon.tint.map((d) => `<path d="${d}" fill="currentColor" fill-opacity="${tint}"/>`).join("");
  s += `<g stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">`;
  for (const raw of icon.line) {
    const e = lineEntry(raw);
    s += wrapPart(e.p, `<path d="${e.d}"/>`);
  }
  return s + "</g>";
}

/** D · Two-tone solid, and B (chosen) · single-tone solid. */
export function solid(icon, { style = "D", inflate = 0.75, gap = 0.85, lo = 0.36, freeW = 2 } = {}) {
  const els = forStyle(icon, style);
  const base = nid();
  let defs = "", out = "";
  els.forEach((e, i) => {
    if (e.k === "mark" || e.k === "hole") return;
    const cutters = els
      .slice(i + 1)
      .filter((c) => c.k === "mark" || c.k === "hole" || (c.k === "body" && !c.nocut) || (c.k === "free" && c.cut));
    let mask = "";
    if (cutters.length) {
      const id = `${base}m${i}`;
      defs +=
        `<mask id="${id}" maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28"><rect x="-2" y="-2" width="28" height="28" fill="#fff"/>` +
        cutters
          .map((c) => {
            if (c.k === "mark")
              return `<path d="${c.d}" stroke="#000" stroke-width="${c.w ?? 1.5}" stroke-linecap="round" stroke-linejoin="round"/>`;
            if (c.k === "hole") return `<path d="${c.d}" fill="#000"/>`;
            if (c.k === "body")
              return `<path d="${c.d}" fill="#000" stroke="#000" stroke-width="${f(2 * inflate + 2 * gap)}" stroke-linejoin="round"/>`;
            return `<path d="${c.d}" stroke="#000" stroke-width="${f((c.w ?? freeW) + 2 * gap)}" stroke-linecap="round" stroke-linejoin="round"/>`;
          })
          .join("") +
        `</mask>`;
      mask = ` mask="url(#${id})"`;
    }
    const tone = style === "Bsel" ? 1 : e.t === "lo" ? lo : 1;
    const op = tone < 1 ? ` opacity="${tone}"` : "";
    const shape =
      e.k === "body"
        ? `<path d="${e.d}" fill="currentColor" stroke="currentColor" stroke-width="${f(2 * inflate)}" stroke-linejoin="round"/>`
        : `<path d="${e.d}" stroke="currentColor" stroke-width="${e.w ?? freeW}" stroke-linecap="round" stroke-linejoin="round"/>`;
    out += wrapPart(e.p, `<g${mask}${op}>${shape}</g>`);
  });
  return (defs ? `<defs>${defs}</defs>` : "") + out;
}

// Layered paper: the raised material made into a small object. Colors per scheme.
export const PAPER = {
  light: {
    paper: ["#ffffff", "hsl(40 14% 93.5%)"],
    shade: ["hsl(36 16% 86%)", "hsl(34 12% 78%)"],
    band: ["hsl(26 9% 34%)", "hsl(24 11% 20%)"],
    lit: ["hsl(48 100% 64%)", "hsl(46 100% 49%)"],
    well: ["hsl(34 12% 74%)", "hsl(36 16% 84%)"],
    edge: "hsl(32 8% 54%)",
    litEdge: "hsl(42 70% 34%)",
    mark: "hsl(30 6% 36%)",
    deep: "hsl(26 10% 22%)",
    tube: "hsl(36 10% 70%)",
    hl: "rgb(255 255 255 / 0.95)",
    bandHl: "rgb(255 255 255 / 0.22)",
    shadow: ["rgb(20 18 14 / 0.16)", "rgb(20 18 14 / 0.10)"],
  },
  dark: {
    paper: ["hsl(32 5% 42%)", "hsl(30 4% 32%)"],
    shade: ["hsl(30 4% 27%)", "hsl(30 4% 21%)"],
    band: ["hsl(36 14% 88%)", "hsl(34 10% 74%)"],
    lit: ["hsl(48 100% 62%)", "hsl(46 100% 47%)"],
    well: ["hsl(30 5% 11%)", "hsl(30 4% 17%)"],
    edge: "hsl(30 8% 5%)",
    litEdge: "hsl(40 80% 14%)",
    mark: "hsl(36 14% 82%)",
    deep: "hsl(38 22% 92%)",
    tube: "hsl(32 5% 56%)",
    hl: "rgb(255 255 255 / 0.22)",
    bandHl: "rgb(255 255 255 / 0.6)",
    shadow: ["rgb(0 0 0 / 0.55)", "rgb(0 0 0 / 0.4)"],
  },
};

/** Shared defs for the layered direction, one set per scheme. */
export function paperDefs(scheme) {
  const P = PAPER[scheme];
  const g = (name, [a, b]) =>
    `<linearGradient id="ic-${scheme}-${name}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const hl = (name, color) =>
    `<filter id="ic-${scheme}-${name}" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feOffset in="SourceAlpha" dy="0.7" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="e"/><feFlood flood-color="${color}"/><feComposite in2="e" operator="in" result="h"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="h"/></feMerge></filter>`;
  return (
    g("paper", P.paper) + g("shade", P.shade) + g("band", P.band) + g("lit", P.lit) + g("well", P.well) +
    hl("hl", P.hl) + hl("bandhl", P.bandHl) +
    `<filter id="ic-${scheme}-sh" x="-20%" y="-20%" width="140%" height="150%" color-interpolation-filters="sRGB"><feDropShadow dx="0" dy="0.35" stdDeviation="0.25" flood-color="${P.shadow[0]}"/><feDropShadow dx="0" dy="1.1" stdDeviation="0.9" flood-color="${P.shadow[1]}"/></filter>`
  );
}

/** C · Paper layers. Needs paperDefs(scheme) somewhere in the document. */
export function paper(icon, { scheme = "light", lit = false, inflate = 0.45, ow = 0.85, scale = 0.92 } = {}) {
  const P = PAPER[scheme];
  const id = (n) => `url(#ic-${scheme}-${n})`;
  let out = "";
  for (const e of forStyle(icon, "C")) {
    let s = "";
    if (e.k === "body") {
      const c = e.c === "lit" && !lit ? "shade" : e.c ?? "paper";
      const edge = c === "lit" ? P.litEdge : P.edge;
      s += `<path d="${e.d}" fill="${edge}" stroke="${edge}" stroke-width="${f(2 * (inflate + ow))}" stroke-linejoin="round"/>`;
      s += `<path d="${e.d}" fill="${id(c)}" stroke="${id(c)}" stroke-width="${f(2 * inflate)}" stroke-linejoin="round" filter="${id(c === "band" ? "bandhl" : "hl")}"/>`;
    } else if (e.k === "hole") {
      s += `<path d="${e.d}" fill="${id("well")}" stroke="${P.edge}" stroke-width="${ow}"/>`;
    } else if (e.k === "mark") {
      s += `<path d="${e.d}" stroke="${P.mark}" stroke-width="${e.w ?? 1.5}" stroke-linecap="round" stroke-linejoin="round"/>`;
    } else if (e.k === "free") {
      const w = e.w ?? 2;
      if (e.c === "tube") {
        s += `<path d="${e.d}" stroke="${P.edge}" stroke-width="${f(w + 2 * ow)}" stroke-linecap="round" stroke-linejoin="round"/>`;
        s += `<path d="${e.d}" stroke="${P.tube}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
      } else {
        s += `<path d="${e.d}" stroke="${P.deep}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
      }
    }
    out += wrapPart(e.p, s);
  }
  const t = scale === 1 ? "" : ` transform="translate(12 12) scale(${scale}) translate(-12 -12)"`;
  return `<g filter="${id("sh")}"${t}>${out}</g>`;
}

export function svg(inner, { size = 24, cls = "", style = "" } = {}) {
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" aria-hidden="true"${cls ? ` class="${cls}"` : ""}${style ? ` style="${style}"` : ""}>${inner}</svg>`;
}

export const DIRECTIONS = {
  lucide: (icon) => lucide(icon),
  A: (icon) => line(icon, { w: 1.5 }),
  B: (icon) => line(icon, { w: 1.75, tint: 0.12 }),
  Bsel: (icon) => solid(icon, { style: "Bsel" }),
  C: (icon, o = {}) => paper(icon, o),
  D: (icon) => solid(icon, { style: "D" }),
};
