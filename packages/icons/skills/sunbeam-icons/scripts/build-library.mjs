import { scores } from "./actions/index.mjs";
import { keepDrawings } from "./lib/keep-drawings.mjs";
import library from "./data/library.json" with { type: "json" };
import localLine from "./data/line.json" with { type: "json" };
import outline from "./data/outline.json" with { type: "json" };
import { useLineLayers } from "./subjects.mjs";
import { collectTracks } from "./line-tracks.mjs";
import console from "node:console";
// Maintainer-only import. Normal use reads the checked-in snapshots offline.
// See references/coverage.md for the four pinned, trusted source directories.
import fs from "node:fs";
import process from "node:process";
import { resolve } from "node:path";
import { URL, pathToFileURL } from "node:url";
import { catalog } from "./catalog.mjs";

const [kubai, tabler, lucide, lab] = process.argv.slice(2);
if (!lab) throw Error("Expected Kubai, Tabler, Lucide and Lucide Lab directories");
const load = (path) => import(pathToFileURL(resolve(kubai, path)).href);
const { EFFECTS } = await load("packages/core/src/line-motion.js");
const tracks = {};
const { lineMarkup } = await load("packages/core/src/line.js");
const json = (dir, file) => JSON.parse(fs.readFileSync(resolve(dir, file), "utf8"));
const dir = new URL("./data/", import.meta.url);
fs.copyFileSync(resolve(kubai, "icons/categories.json"), new URL("categories.json", dir));
const save = (file, data) =>
  fs.writeFileSync(
    new URL(file + ".json", dir),
    "{\n" +
      Object.keys(data)
        .sort()
        .map((k) => "  " + JSON.stringify(k) + ": " + JSON.stringify(data[k]))
        .join(",\n") +
      "\n}\n",
  );
const icons = (folder) =>
  fs
    .readdirSync(resolve(kubai, folder))
    .filter((n) => n.endsWith(".json"))
    .map((n) => json(kubai, folder + "/" + n));
const line = icons("icons-line");
const duo = icons("icons-duotone");
const words = json(kubai, "icons/keywords.json");
const list = {};
const pairs = {};
const add = (i, base, mark) => {
  const name = i.name;
  if (!list[name]) {
    const kw = words[name] ?? {};
    const tags = [...new Set([...(i.tags ?? []), ...Object.values(kw).flat()])].join(" ");
    list[name] = { category: i.category, zh: i.zh, tags };
  }
  if (base) pairs[name] = { base, mark };
};
const roots = fs
  .readdirSync(resolve(kubai, "icons"))
  .filter((f) => /^[a-z].*\.js$/.test(f));
let count = 0;
for (const file of roots) {
  const { default: i } = await load("icons/" + file);
  add(i);
  count++;
  for (const mark of [...(i.variants ?? []), ...(i.off ? ["off"] : [])]) {
    add({ ...i, name: i.name + "-" + mark }, i.name, mark);
    count++;
  }
}
for (const i of line) add(i);
for (const i of duo) add(i);
const benchmark = Object.keys(list).length;
const reference = Object.groupBy(Object.keys(list), (n) => list[n].category);
for (const ids of Object.values(reference)) ids.sort();
save("reference", reference);
console.log({ layered: count, line: line.length, duotone: duo.length, benchmark });
if (benchmark !== 3739 || count !== 3168 || line.length !== 1463 || duo.length !== 822)
  throw Error("Unexpected input revision");
for (const [name, category, zh, tags] of [
  ["more", "interface", "更多", "ellipsis overflow options 省略号 菜单"],
  ["rotate", "arrows", "旋转", "rotate refresh 重试 刷新"],
  ["message", "communication", "消息", "chat bubble comment 留言 单气泡 对话"],
])
  add({ name, category, zh, tags: [tags] });
list.messages.tags += " 双气泡 聊天 会话 回复 对话 conversation";
for (const name of Object.keys(catalog)) list[name].source = "core";

// Keep masks, occlusion and split strokes from the MIT line geometry. Neutral
// placeholders let each SVG supply its own local IDs and Sunbeam ink strength.
const geometry = {};
for (const i of line) {
  const e = list[i.name];
  if (e.source || (pairs[i.name] && (catalog[pairs[i.name].base] || !i.base))) continue;
  // Leave a visible counter above the A crossbar at Sunbeam's stroke weight.
  // The bar ends on the legs' centrelines so the grouped ink is continuous.
  if (i.name === "ad") {
    for (const part of i.w[2].o) {
      if (part.key === "a1") part.d = "M6 15.6L8.7 8.4L11.4 15.6";
      if (part.key === "a2") part.d = "M6.825 13.4H10.575";
    }
  }
  const marks = [];
  const cross =
    /-x$|^(x-small|delete|git-pull-request-closed|git-merge-conflict|phone-missed|remove-formatting|screen-share-off|function|variable|subscript|superscript)$/.test(
      i.name,
    );
  const check = /check|^badge-verified$|^vote$/.test(i.name);
  if (cross || check) {
    for (const l of i.w[2].o) {
      if (!/^(x|check|mark|badge|c1|c2)$/.test(l.key)) continue;
      for (const d of l.d.split(/(?=M)/)) marks.push(d);
      l.lit = false;
    }
  }
  const sampled = marks.length ? {} : collectTracks(i, EFFECTS, tracks);
  const bindings = useLineLayers(i.name, sampled) ? sampled : {};
  let art = lineMarkup(i, {
    variant: "line-duo",
    colors: { dark: "currentColor", light: "SECONDARY", badge: "currentColor" },
  })
    .replaceAll(
      / data-vc="[^"]*"| stroke-linejoin="round"| stroke-linecap="round"| fill="none" stroke="currentColor"| stroke-width="2"(?=[ />])/g,
      "",
    )
    .replaceAll(/ data-l="([^"]+)"/g, (_, key) =>
      bindings[key] ? ` data-step="${bindings[key]}" data-part="${key}"` : "",
    )
    .replaceAll('fill="none" stroke="SECONDARY"', 'opacity="TONE"')
    .replaceAll('fill="SECONDARY"', 'fill="currentColor" stroke="none" opacity="TONE"')
    .replaceAll('fill="currentColor"', 'fill="currentColor" stroke="none"')
    .replaceAll('stroke="none" stroke="none"', 'stroke="none"')
    .replaceAll(/<g>(<path [^>]+\/>)<\/g>/g, "$1");
  if (!Object.values(bindings).some((id) => tracks[id].draw))
    art = art.replaceAll(' pathLength="1"', "");
  // Split each X into two independently timed strokes. Do not animate masks.
  if (marks.length) {
    let j = 0;
    const cut = art.lastIndexOf("</defs>") + 7;
    const start = cut === 6 ? 0 : cut;
    art =
      art.slice(0, start) +
      art.slice(start).replace(/<path d="([^"]+)"([^>]*)\/>/g, (path, d, attrs) => {
        if (!marks.includes(d.split(/(?=M)/)[0])) return path;
        return d
          .split(/(?=M)/)
          .map(
            (part) =>
              `<path d="${part}"${attrs} pathLength="1" data-ink="${cross ? "x" : "check"}${j++}"/>`,
          )
          .join("");
      });
    if (j !== marks.length || (cross && j !== 2)) throw Error("Stroke order: " + i.name);
  }
  geometry[i.name] = art;
  e.source = "line";
  if (marks.length) e.ink = cross ? "x" : "check";
  if (i.base) {
    e.family = i.base;
    e.zh = i.zh;
  }
}
const tab = json(tabler, "tabler-nodes-outline.json"),
  meta = json(tabler, "icons.json");
const other = [
  ["lucide", json(lucide, "icons.json").icons],
  ["lab", json(lab, "icons.json").icons],
];
const mapped = {
  "battery-full": "battery-4",
  cassette: "device-audio-tape",
  "construction-crane": "crane",
  "file-pdf": "file-type-pdf",
  "mic-vocal": "microphone-2",
  museum: "building-bank",
  noodles: "bowl-chopsticks",
  "pet-bowl": "dog-bowl",
  "pump-bottle": "hand-sanitizer",
  "rice-bowl": "bowl",
  "roller-skate": "roller-skating",
  swimmer: "swimming",
  "vr-headset": "device-vision-pro",
  "wind-turbine": "building-wind-turbine",
  necktie: "tie",
  "handheld-console": "device-nintendo",
};
const drawing = {};
function tabArt(n) {
  return tab[n]
    .map(([type, { d }]) => {
      if (type !== "path" || !d) throw Error(n);
      return '<path d="' + d + '"/>';
    })
    .join("");
}
for (const [n, e] of Object.entries(list)) {
  if (e.source) continue;
  if (pairs[n]) {
    Object.assign(e, { source: "badge" }, pairs[n]);
    delete e.zh;
    delete e.tags;
    continue;
  }
  const key = mapped[n] ?? n;
  if (tab[key]) {
    e.source = "tabler";
    drawing[n] = tabArt(key);
    continue;
  }
  for (const [source, set] of other)
    if (set[n]) {
      e.source = source;
      drawing[n] = set[n].body.replaceAll(
        / fill="none"| stroke="currentColor"| stroke-linecap="round"| stroke-linejoin="round"| stroke-width="2"/g,
        "",
      );
      break;
    }
  if (!e.source) e.source = "original";
}
const categories = {
  Arrows: "arrows",
  Text: "text",
  Math: "science",
  Logic: "science",
  Charts: "charts",
  Nature: "nature",
  Animals: "nature",
  Weather: "weather",
  Food: "food",
  Health: "health",
  Sport: "sports",
  Games: "sports",
  Vehicles: "transport",
  Map: "travel",
  Buildings: "travel",
  Gestures: "people",
  Mood: "people",
  Gender: "people",
  Photography: "media",
  Media: "media",
  Development: "development",
  "Version control": "development",
  Database: "development",
  Electrical: "devices",
  Computers: "devices",
  Currencies: "commerce",
  "E-commerce": "commerce",
  Shapes: "shapes",
  Design: "layout",
  Document: "files",
  Communication: "communication",
};
const used = new Set([...Object.values(mapped), ...Object.keys(list)]);
const seen = new Set(Object.values(drawing));
for (const [name, info] of Object.entries(meta)) {
  const category = categories[info.category];
  if (
    !category ||
    used.has(name) ||
    !tab[name] ||
    !/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name)
  )
    continue;
  if (
    /(-off|-check|-x|-cancel|-checks|-filled|-\d+)$|^(brand-|check|x-)|-check-|checkbox|checkup/.test(
      name,
    )
  )
    continue;
  const art = tabArt(name);
  if (seen.has(art)) continue;
  seen.add(art);
  drawing[name] = art;
  list[name] = { source: "tabler", category, tags: info.tags.join(" ") };
}
// The upstream zero-config outline repeats math-avg with the paths reversed.
// Use Sunbeam's crossed-out settings sliders instead.
delete drawing["zero-config"];
list["zero-config"].source = "original";
list["zero-config"].zh = "零配置";
drawing["text-spellcheck"] = drawing["text-spellcheck"].replace(
  'd="M10 18l3',
  'data-ink="check0" pathLength="1" d="M10 18l3',
);
list["text-spellcheck"].ink = "check";
drawing["phone-done"] = drawing["phone-done"].replace(
  'd="M15 5l2',
  'data-ink="check0" pathLength="1" d="M15 5l2',
);
list["phone-done"].ink = "check";
// A number of outline symbols contain an X without an "-x" suffix. Match
// only these symbols, never spokes, blades, seams or Bluetooth strokes.
// Normalize relative diagonals (some run upwards) to two top-down strokes.
const crosses = [
  "phone-end",
  "backspace",
  "circuit-breaker",
  "circuit-bulb",
  "clear-formatting",
  "column-remove",
  "deaf",
  "git-branch-deleted",
  "git-pull-request-closed-ai",
  "git-pull-request-conflict",
  "icons",
  "location-broken",
  "map-route",
  "math",
  "math-function",
  "math-symbols",
  "math-x-divide-y",
  "math-x-floor-divide-y",
  "math-x-minus-y",
  "math-x-plus-y",
  "math-xy",
  "mood-crazy-happy",
  "mood-sad-dizzy",
  "mood-smile-dizzy",
  "multiplier-0-5x",
  "multiplier-1-5x",
  "multiplier-1x",
  "multiplier-2x",
  "row-remove",
  "tic-tac",
];
for (const name of crosses) {
  let count = 0;
  // Backspace and clear-formatting join both strokes with a relative move.
  const source = drawing[name].replace(
    /M([\d.]+) ([\d.]+)l4 4m0 -4l-4 4/g,
    (_, x, y) => `M${x} ${y}l4 4"/><path d="M${+x + 4} ${y}l-4 4`,
  );
  const paths = source.match(/<path [^>]*\/>/g);
  if (paths.join("") !== source) throw Error("Unexpected markup for " + name);
  function diagonal(s) {
    const m = s.match(/^<path d="M([\d.]+) ([\d.]+)l(-?[\d.]+) (-?[\d.]+)"\/>$/);
    if (!m) return;
    const [x, y, dx, dy] = m.slice(1).map(Number);
    if (Math.abs(dx) === Math.abs(dy)) return [x, y, dx, dy];
  }
  for (let i = 1; i < paths.length; i++) {
    const first = diagonal(paths[i - 1]),
      second = diagonal(paths[i]);
    if (!first || !second) continue;
    const [x, y, dx, dy] = first,
      [u, v, du, dv] = second;
    if (
      Math.abs(dx) !== Math.abs(du) ||
      dx * dy * du * dv >= 0 ||
      2 * x + dx !== 2 * u + du ||
      2 * y + dy !== 2 * v + dv
    )
      continue;
    const left = Math.min(x, x + dx),
      right = Math.max(x, x + dx),
      top = Math.min(y, y + dy),
      bottom = Math.max(y, y + dy);
    count++;
    paths[i - 1] =
      `<path d="M${left} ${top}L${right} ${bottom}" data-ink="x0" pathLength="1"/>`;
    paths[i] =
      `<path d="M${right} ${top}L${left} ${bottom}" data-ink="x1" pathLength="1"/>`;
  }
  drawing[name] = paths.join("");
  if (count !== (/^(mood-|tic-tac)/.test(name) ? 2 : 1))
    throw Error("Unexpected X geometry for " + name);
  list[name].ink = "x";
}
list["oven-mitt"].ink = "x";
for (const [n, e] of Object.entries(list)) {
  if (e.source === "badge" || e.family || e.source === "core") continue;
  const root = n.slice(0, n.lastIndexOf("-"));
  if (
    [
      "car-key",
      "arrow-up-right",
      "currency-dollar",
      "file-code",
      "map-pin",
      "shield-user",
    ].includes(n)
  )
    continue;
  if (
    n.includes("-") &&
    list[root] &&
    !list[root].base &&
    !list[root].family &&
    list[root].category === e.category &&
    /-(up|down|left|right|alert|warning|check|x|star|heart|off|on|plus|minus|spark|lock|code|bolt|search|clock|cog|pin|share|pause|question|exclamation|dollar|key|ai|edit|flame|user)$/.test(
      n,
    )
  )
    e.family = root;
}

// For the most visible product families, retain the actual Sunbeam base
// whenever the variant describes a corner badge or disabled state.
for (const [n, e] of Object.entries(list)) {
  if (
    !e.family ||
    ![
      "folder",
      "file-text",
      "message",
      "camera",
      "image",
      "calendar",
      "monitor",
      "globe",
      "lock",
      "bell",
    ].includes(e.family)
  )
    continue;
  if (n === "bell-circle") continue;
  const mark = n.split("-").at(-1);
  list[n] = {
    category: e.category,
    base: pairs[n]?.base ?? e.family,
    source: "badge",
    mark,
  };
  delete drawing[n];
  delete geometry[n];
}
console.log(
  Object.entries(Object.groupBy(Object.values(list), (v) => v.source)).map(([k, v]) => [
    k,
    v.length,
  ]),
  Object.keys(list).length,
);
keepDrawings(
  { library: list, line: geometry, outline: drawing },
  { library, line: localLine, outline },
  scores,
);
// Imported knockouts can be offset from the final rounded slash. Use its
// actual centreline for every black stroke, leaving filled masks untouched.
for (const [name, svg] of Object.entries(geometry)) {
  if (!svg.includes('data-part="slash"')) continue;
  const split = svg.lastIndexOf("</defs>") + 7;
  const art = svg.slice(split);
  const slash = art.match(/data-part="slash"><path d="([^"]+)"/)?.[1];
  if (!slash) throw Error("Missing visible slash: " + name);
  const masks = svg
    .slice(0, split)
    .replaceAll(
      /data-part="slash"><path d="([^"]+)" fill="none" stroke="#000" stroke-width="([\d.]+)"/g,
      (path, d, width) =>
        d === slash
          ? path
          : path
              .replace(d, slash)
              .replace('stroke-width="' + width + '"', 'stroke-width="4.75"'),
    );
  geometry[name] = masks + art;
}
save("library", list);
save("line", geometry);
save("outline", drawing);

const usedTracks = new Set(
  Object.values(geometry).flatMap((s) =>
    Array.from(s.matchAll(/data-step="([^"]+)"/g), (m) => m[1]),
  ),
);
save("tracks", Object.fromEntries([...usedTracks].map((id) => [id, tracks[id]])));
