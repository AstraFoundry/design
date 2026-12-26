import { appearance, limits, weightScale } from "./lib/appearance.mjs";
import { keepDrawings } from "./lib/keep-drawings.mjs";
import { compositeTone, checkTone } from "./lib/tone.mjs";
import { scores as actions, cues, badgeLayers } from "./actions/index.mjs";
import { browserData } from "./browser.mjs";
import { animate } from "./animate.mjs";
import { categories, library, filterIcons, render, inspectAsset } from "./library.mjs";
import lineData from "./data/line.json" with { type: "json" };
import corrections from "./data/alignment.json" with { type: "json" };
import reference from "./data/reference.json" with { type: "json" };
import assert from "node:assert/strict";
import test from "node:test";
import {
  catalog,
  globe,
  meridian,
  mutedStyle,
  openFolder,
  replyStep,
  style,
  svg,
} from "./catalog.mjs";
import {
  replyKeyframes,
  replyTimes,
  globeFrame,
  folderMotion,
  motionCSS,
  motionNames,
  strokes,
} from "./motion.mjs";
import { kit, sample, toD } from "./lib/kit.mjs";
import { inspect } from "./inspect.mjs";
import example from "../examples/window.mjs";

test("built-ins and the example pass and render both tones", () => {
  for (const [name, entry] of Object.entries({ ...catalog, ...example })) {
    assert.deepEqual(inspect(entry), [], name);
    for (const muted of [false, true]) {
      const markup = svg(entry, 16, muted);
      assert.match(markup, /viewBox="0 0 16 16"/);
      assert.doesNotMatch(markup, /NaN|Infinity|undefined|stroke-dasharray/);
    }
  }
});
test("the original mountain crosses the right corner", () => {
  const entry = catalog.image;
  const icon = () => {
    const parts = entry.icon();
    parts[2].shape[0].segs.at(-1).p = [13.37, 11.99];
    return parts;
  };
  const rules = inspect({ ...entry, icon }).map((issue) => issue.rule);
  assert.ok(rules.includes("contain"));
  assert.ok(rules.includes("join"));
});
test("a detached mountain also fails", () => {
  const entry = catalog.image;
  const icon = () => {
    const parts = entry.icon();
    parts[2].shape[0].segs.at(-1).p = [12, 10.62];
    return parts;
  };
  assert.ok(inspect({ ...entry, icon }).some((issue) => issue.rule === "join"));
});
test("opening uses the distance between round caps", () => {
  const issues = inspect({ icon: (k) => [k.arc(8, 8, 6, -30, 315)], opening: 0 });
  assert.ok(issues.some((issue) => issue.rule === "opening"));
});
test("hands stay prominent when the clock is muted", () => {
  const clock = svg(catalog.clock, 16, true);
  assert.match(clock, /<path [^>]*stroke-opacity="0.8"\/><path d="M7.5 4.5/);
  assert.equal(clock.match(/stroke-opacity/g).length, 1);
});

test("the UI family keeps its silhouettes and has no ornamental highlights", () => {
  for (const [name, entry] of Object.entries(catalog)) {
    assert.match(svg(entry), /stroke-width="1.25"/, name);
    assert.ok(!entry.icon().some((p) => p.glint), name);
  }
  for (const name of ["search", "message", "folder", "image"]) {
    assert.equal(catalog[name].icon()[0].closed, true, name);
  }
  const broken = inspect({ icon: (k) => [k.arc(7, 7, 4.5, -28, 298)], outline: 0 });
  assert.ok(broken.some((f) => f.rule === "outline"));
});

test("supporting layers adapt to their context without changing geometry", () => {
  for (const name of [
    "folder",
    "image",
    "message",
    "messages",
    "copy",
    "clock",
    "layers",
  ]) {
    const normal = svg(catalog[name]);
    assert.match(normal, /stroke-opacity="0.58"/, name);
    assert.equal(
      normal.replaceAll('stroke-opacity="0.58"', 'stroke-opacity="0.8"'),
      svg(catalog[name], 16, true),
      name,
    );
  }
});

test("custom highlights must stay clear of their rim", () => {
  for (const x of [8, 12.5, 14]) {
    const icon = (k) => [
      k.circle(8, 8, 5),
      k.glint([["M", x, 7], ["L", x + 0.5, 8], ["L", x, 9], ["Z"]]),
    ];
    assert.equal(
      inspect({ icon, outline: 0 }).some((f) => f.rule === "glint"),
      x !== 8,
    );
  }
});

test("each built-in has a motion and the CSS separates results from hover", () => {
  assert.deepEqual([...motionNames].sort(), Object.keys(catalog).sort());
  const css = motionCSS();
  assert.match(css, /prefers-reduced-motion: no-preference/);
  for (const phase of ["complete", "error", "pending"])
    assert.ok(css.includes('data-state="' + phase + '"'));
  assert.doesNotMatch(css, /sb-tick|NaN|undefined/);
});

test("checks follow one path from the short arm through the turn", () => {
  for (const name of ["check", "circle-check"]) {
    const parts = catalog[name].icon();
    assert.deepEqual(strokes[name], [[parts.length, 390, 0]]);
    const [path] = parts.at(-1).shape;
    const [x, y] = path.start;
    const [u, v] = path.segs[0].p;
    const [endX, endY] = path.segs.at(-1).p;
    assert.ok(x < u && u < endX && y < v && endY < y);
  }
});

test("crosses put the pen down twice, leaving their rings stationary", () => {
  for (const name of ["x", "circle-x"]) {
    const parts = catalog[name].icon();
    const [first, second] = strokes[name];
    assert.deepEqual(first, [parts.length - 1, 185, 0]);
    assert.deepEqual(second, [parts.length, 185, 230]);
    for (const [i, p] of parts.slice(-2).entries()) {
      const [line] = p.shape;
      const [x, y] = line.start;
      const [u, v] = line.segs[0].p;
      assert.equal(line.segs.length, 1);
      assert.ok(y < v && (i % 2 === 0 ? x < u : x > u));
    }
  }
  assert.deepEqual(catalog["circle-check"].icon()[0], catalog["circle-x"].icon()[0]);
});

test("folder retracts toward the bottom right with both joins covered", () => {
  const closed = catalog.folder.icon().map((part) => part.shape[0]);
  const open = openFolder(kit(style)).map((part) => part.shape[0]);
  const commands = (path) => path.segs.map((s) => s.t);
  assert.deepEqual(open.map(commands), closed.map(commands));
  const [front, back] = open;
  assert.ok(front.start[0] > closed[0].start[0]);
  assert.ok(front.segs[0].p[1] > closed[0].segs[0].p[1]);
  assert.deepEqual(back.segs[1].p, closed[1].segs[1].p);
  // CSS interpolates matching control points with the same easing. These
  // bounds on the two straight edges therefore hold between the poses.
  for (const [face, tab] of [closed, open]) {
    const [left, top] = face.start;
    const [, lip] = face.segs[0].p;
    const [x, y] = tab.start;
    const [u, v] = tab.segs.at(-1).p;
    assert.equal(face.segs[2].p[0], 13.5);
    assert.equal(face.segs[4].p[1], 13.5);
    assert.ok(y >= top && y <= face.segs.at(-1).p[1]);
    assert.ok(left - x >= 0 && left - x < style.stroke / 2);
    assert.ok(u >= face.segs[0].p[0] && u <= face.segs[2].p[0]);
    assert.ok(lip - v > 0 && lip - v < style.stroke / 2);
  }
  const css = motionCSS();
  for (const trigger of [":hover", '[aria-pressed="true"]']) {
    const rule = css
      .split("\n")
      .find(
        (line) =>
          line.startsWith('[data-sunbeam="folder"]') &&
          line.includes(trigger + " > svg path:nth-of-type(1){"),
      );
    assert.match(rule, /d:path\("M4\.85 9\.15/);
  }
});

test("folder transform fallback keeps the tab inside the front lip", () => {
  const [front, back] = catalog.folder.icon().map((part) => part.shape[0]);
  const [x, y] = back.segs.at(-1).p;
  const [left, lip] = front.segs[0].p;
  const [right] = front.segs[1].p;
  const radius = style.stroke / 2;
  assert.ok(x - radius >= left && x + radius <= right);
  // Under a shared interpolation, the clearance is linear in progress.
  // Include the round cap, not just the stroke's centerline.
  for (const progress of [0, 1]) {
    const [face, tab] = folderMotion.map(
      ({ pivot, scale }) =>
        (value) =>
          value + (value - pivot) * (scale - 1) * progress,
    );
    const tip = tab(y + radius);
    assert.ok(tip < face(lip + radius) - 0.1, "back stroke leaks inside pocket");
    assert.ok(tip > face(lip - radius) + 0.1, "tab detached from pocket");
  }
});

test("search moves the whole lens and handle in two turns without spinning", () => {
  const css = motionCSS();
  const frames = css.split("@keyframes sb-search {")[1].split("@keyframes")[0];
  const steps = [
    ...frames.matchAll(
      /rotate\(([\d.]+)deg\) translateX\(([\d.]+)px\) rotate\(([-\d.]+)deg\)/g,
    ),
  ];
  assert.ok(steps.length >= 4);
  for (const [, a, , b] of steps) assert.equal(Number(a) + Number(b), 0);
  assert.equal(Number(steps[0][1]), 0);
  assert.equal(Number(steps.at(-1)[1]), 720);
  assert.equal(Number(steps[0][2]) + Number(steps.at(-1)[2]), 0);
  assert.ok(steps.some((step) => Number(step[2]) > 1));
  assert.match(css, /\[data-sunbeam="search"\].*:hover > svg path\{animation:sb-search /);
});

test("globe meridians travel east, swap only when hidden and loop seamlessly", () => {
  const start = globeFrame(0);
  const end = globeFrame(1).reverse();
  let last = start;
  for (let i = 1; i <= 100; i++) {
    const next = globeFrame(i / 100);
    for (const [j, part] of next.entries()) {
      assert.ok(Math.abs(part.dx) <= globe.radius);
      if (part.opacity || last[j].opacity) assert.ok(part.dx > last[j].dx);
    }
    last = next;
  }
  for (const [i, part] of start.entries()) {
    assert.ok(Math.abs(part.dx - end[i].dx) < 1e-6);
    assert.equal(part.opacity, end[i].opacity);
    assert.ok(Math.abs(Math.abs(part.dx) - globe.halfWidth) < 1e-6);
  }
  const css = motionCSS();
  assert.match(css, /nth-of-type\(3\)\{animation:sb-longitude 650ms linear 2/);
  assert.match(css, /nth-of-type\(4\)\{animation:sb-horizon 650ms linear 2/);
});

test("link separates visibly and then redraws its bridge", () => {
  const css = motionCSS();
  assert.match(css, /sb-link-left \{\s*30%, 38% \{transform:translate\(-1.38px,0.72px\)/);
  assert.match(
    css,
    /sb-link-right \{\s*30%, 38% \{transform:translate\(1.38px,-0.72px\)/,
  );
  assert.match(
    css,
    /sb-link-bridge \{[^]*?23%,38% \{[^}]*opacity:0\}[^]*?63% \{[^}]*stroke-dashoffset:0\}/,
  );
});

test("globe caps stay inside the rim, including every longitude keyframe", () => {
  const entry = catalog.globe;
  const { radius, center } = globe;
  const k = kit(style);
  const old = () => {
    const parts = entry.icon();
    parts[2].shape[0].start[1] = center - radius;
    return parts;
  };
  assert.ok(inspect({ ...entry, icon: old }).some((f) => f.rule === "join"));
  // Consecutive cubic paths have matching commands. CSS interpolates them
  // inside the same convex disk. Test the whole curve, not just the poles.
  for (let step = 0; step <= 100; step++) {
    for (const { dx } of globeFrame(step / 100)) {
      const [line] = sample(meridian(k, dx).shape, 0.03);
      for (const [x, y] of line)
        assert.ok(Math.hypot(x - center, y - center) <= radius - 0.39);
      for (const [x, y] of [line[0], line.at(-1)])
        assert.ok(Math.hypot(x - center, y - center) >= radius - 0.45);
    }
  }
});

test("messages uses two mirrored bubbles and preserves both outlines", () => {
  const [left, right] = catalog.messages.icon();
  assert.ok(left.closed && right.closed);
  assert.equal(left.role, "main");
  assert.equal(right.role, "detail");
  const [a] = sample(left.shape);
  const [b] = sample(right.shape);
  assert.equal(a.length, b.length);
  for (const [i, [x, y]] of a.entries()) {
    assert.ok(Math.abs(x + b[i][0] - 16) < 1e-6);
    assert.ok(Math.abs(y - b[i][1] - replyStep) < 1e-6);
  }
});

test("messages alternates four replies, accelerates, then settles at rest", () => {
  const turns = [];
  for (const right of [false, true]) {
    const frames = replyKeyframes(right);
    const { ms, ...start } = frames[0];
    const { ms: end, ...finish } = frames.at(-1);
    assert.equal(ms, 0);
    assert.equal(end, 2000);
    assert.deepEqual(finish, start);
    for (let i = 1; i < frames.length; i++) {
      const a = frames[i - 1],
        b = frames[i];
      assert.ok(b.ms > a.ms);
      if (a.opacity === 0 && b.opacity === 0) {
        assert.ok(b.y - a.y > replyStep);
        turns.push([b.ms, right]);
      }
    }
  }
  turns.sort((a, b) => a[0] - b[0]);
  assert.deepEqual(
    turns.map(([, right]) => right),
    [true, false, true, false],
  );
  const intervals = replyTimes.slice(1).map((time, i) => time - replyTimes[i]);
  assert.ok(
    intervals[0] > intervals[1] &&
      intervals[1] > intervals[2] &&
      intervals[2] < intervals[3],
  );
});

test("library covers each reference name in its category without counting tones", () => {
  const seen = new Set();
  assert.equal(categories.length, 26);
  assert.deepEqual(categories.map((c) => c.id).sort(), Object.keys(reference).sort());
  for (const { id, en, zh } of categories) {
    assert.ok(en && zh && reference[id].length);
    for (const name of reference[id]) {
      assert.equal(library[name]?.category, id, name);
      assert.ok(library[name].zh, name);
      assert.ok(!seen.has(name), name);
      seen.add(name);
    }
  }
  assert.equal(seen.size, 3739);
  assert.ok(Object.keys(library).length >= 3168 + 1463 + 822);
});

test("each searchable icon has distinct, self-contained geometry and motion", () => {
  const shapes = new Map();
  const css = motionCSS();
  for (const e of Object.values(library)) {
    assert.deepEqual(inspectAsset(e), [], e.name);
    const normal = render(e);
    const muted = render(e, 16, true);
    checkTone(normal, style.duo);
    checkTone(muted, mutedStyle.duo);
    assert.equal(normal.replaceAll('opacity="0.58"', 'opacity="0.8"'), muted, e.name);
    assert.match(normal, /viewBox="0 0 16 16"/);
    if (e.source === "core") assert.equal(normal, svg(catalog[e.name]));
    else {
      const motion = normal.match(/data-motion="([a-z]+)"/)?.[1];
      assert.ok(motion && css.includes('svg[data-motion="' + motion + '"]'), e.name);
    }
    const drawing = normal
      .replaceAll(/sb-[^"]+?([)"])/g, "$1")
      .replace(/ data-motion="[a-z]+"/, "");
    assert.equal(shapes.get(drawing), undefined, e.name);
    shapes.set(drawing, e.name);
  }
});

test("filters compose, bilingual search is ranked and families include their root", () => {
  const items = Object.values(library);
  const match = (criteria) => filterIcons(items, criteria).map((e) => e.name);
  assert.equal(match({ query: "双气泡" })[0], "messages");
  assert.equal(match({ query: "folder" })[0], "folder");
  assert.ok(
    match({ query: "文件夹 完成", category: "files", kind: "variants" }).includes(
      "folder-check",
    ),
  );
  assert.deepEqual(match({ family: "folder", kind: "base" }), ["folder"]);
  assert.ok(match({ family: "folder" }).includes("folder-x"));
  assert.ok(!match({ category: "files", kind: "base" }).includes("folder-x"));
  assert.deepEqual(match({ category: "weather", family: "folder" }), []);
  assert.equal(
    categories.reduce((n, c) => n + match({ category: c.id }).length, 0),
    items.length,
  );
});

test("extension checks and crosses use ordered strokes, including result feedback", () => {
  const css = motionCSS();
  assert.match(css, /data-state="complete".*data-ink\^="check"/);
  assert.match(css, /data-state="error".*data-ink\^="x"/);
  for (const e of Object.values(library)) {
    if (e.source === "core") continue;
    const mark = e.ink || e.mark;
    if (/-check$/.test(e.name)) assert.equal(mark, "check", e.name);
    if (/-x$/.test(e.name)) assert.equal(mark, "x", e.name);
    if (!["check", "x"].includes(mark)) continue;
    const paths = [...render(e).matchAll(/<path [^>]*data-ink="([^"]+)"[^>]*\/>/g)];
    assert.ok(paths.length, e.name);
    for (const [i, [path, key]] of paths.entries()) {
      assert.equal(key, mark + (i % 2));
      assert.match(path, /pathLength="1"/);
      if (mark === "x") {
        const [x, y, u, v] = path
          .match(/ d="([^"]+)"/)[1]
          .match(/[\d.]+/g)
          .map(Number);
        assert.ok(y < v && (i % 2 === 0 ? x < u : x > u), e.name);
      }
    }
  }
});

test("extended motion targets real parts without replacing a core keyframe", () => {
  const css = motionCSS();
  const names = [...css.matchAll(/@keyframes ([^ {]+)/g)].map((m) => m[1]);
  const rules = new Set(names);
  assert.equal(rules.size, names.length);
  for (const e of Object.values(library)) {
    if (e.source === "core") continue;
    const svg = render(e);
    assert.doesNotMatch(
      svg,
      /data-part="all"|data-motion="(lift|wiggle|press|beat|badge)"/,
      e.name,
    );
    const visible = svg.split("</defs>").at(-1);
    if (e.source === "badge") {
      const base = svg.split("data-mark=")[0];
      assert.doesNotMatch(base, /data-ink=/, e.name);
      if (badgeLayers.has(e.name)) {
        assert.match(base, /data-step="act-subject-/, e.name);
        const cut = base.split("</defs>")[0];
        if (e.mark === "off")
          assert.match(cut, /<mask [^>]*>.*data-step="act-symbol-off-1"/, e.name);
        else assert.doesNotMatch(cut, /data-step=/, e.name);
      } else assert.doesNotMatch(base, /data-step=/, e.name);
    }
    if (svg.includes('data-motion="ink"')) {
      assert.match(visible, /data-ink=/, e.name);
      if (!actions.has(e.name) && !badgeLayers.has(e.name))
        assert.doesNotMatch(svg, /data-step=/, e.name);
      for (const [stroke] of visible.matchAll(/<path [^>]*data-ink=[^>]+\/>/g))
        assert.doesNotMatch(stroke, /data-step=/, e.name);
    } else {
      assert.match(visible, /data-step=/, e.name);
    }
    for (const [, step] of svg.matchAll(/data-step="([^"]+)"/g))
      assert.ok(rules.has("sb-motion-" + step), e.name + " " + step);
  }
});

test("mechanisms move independently and sequences follow their objects", () => {
  const steps = (n) =>
    [
      ...render(library[n])
        .split("</defs>")
        .at(-1)
        .matchAll(/data-step="([^"]+)"(?: data-beat="(\d+)")?/g),
    ].map(([, s, b]) => (b ? s + "+" + b : s));
  const parts = (n) =>
    [
      ...render(library[n])
        .split("</defs>")
        .at(-1)
        .matchAll(/data-part="([^"]+)"/g),
    ].map((m) => m[1]);
  assert.deepEqual(steps("eye"), ["act-eye-1", "act-eye-2"]);
  assert.deepEqual(steps("alarm-clock"), [
    "act-alarm-clock-1",
    "act-alarm-clock-2",
    "act-alarm-clock-3",
  ]);
  assert.deepEqual(steps("coffee"), [
    "act-coffee-1",
    "act-coffee-2",
    "act-coffee-3",
    "act-coffee-3",
  ]);
  assert.deepEqual(steps("battery"), ["act-battery-1", "act-battery-2", "act-battery-3"]);
  assert.deepEqual(steps("wifi"), [
    "act-wifi-1",
    "act-wifi-2",
    "act-wifi-3",
    "act-wifi-4",
  ]);
  assert.deepEqual(steps("key"), ["act-key-1", "act-key-2"]);
  assert.deepEqual(steps("folder-clock"), [
    "act-subject-folder-1",
    "act-subject-folder-2",
    "act-symbol-clock-1",
  ]);
  assert.deepEqual(steps("folder-lock"), [
    "act-subject-folder-1",
    "act-subject-folder-2",
    "act-symbol-lock-1",
  ]);
  assert.deepEqual(steps("folder-search"), [
    "act-subject-folder-1",
    "act-subject-folder-2",
    "act-symbol-search-1",
    "act-symbol-search-1",
  ]);
  assert.deepEqual(steps("mail"), ["act-mail-1", "act-mail-2"]);
  assert.deepEqual(steps("printer"), ["act-printer-1", "act-printer-2"]);
  assert.deepEqual(steps("washing-machine"), [
    "act-washing-machine-1",
    "act-washing-machine-2",
    "act-washing-machine-3",
  ]);
  assert.deepEqual(steps("car-fan"), Array(4).fill("act-car-fan-1"));
  assert.deepEqual(steps("car-front"), [
    "act-car-front-1",
    "act-car-front-2",
    "act-car-front-3",
  ]);
  assert.deepEqual(steps("cloud-rain"), [
    "act-cloud-rain-1",
    "act-cloud-rain-2",
    "act-cloud-rain-3",
    "act-cloud-rain-4",
  ]);
  assert.deepEqual(steps("chart-bar"), [
    "act-chart-bar-1",
    "act-chart-bar-2",
    "act-chart-bar-3",
  ]);
  assert.deepEqual(
    steps("keyboard"),
    [1, 3, 2, 4, 5].map((i) => "act-keyboard-" + i),
  );
  assert.deepEqual([...new Set(parts("book-open"))], ["leaf1", "leaf2"]);
  assert.equal(library["phone-done"].ink, "check");
  for (const name of [
    "phone-end",
    "phone-missed",
    "backspace",
    "git-merge-conflict",
    "screen-share-off",
    "row-remove",
    "clear-formatting",
    "mood-crazy-happy",
    "tic-tac",
  ])
    assert.equal(library[name].ink, "x", name);
});

test("a new subject requires a motion decision even in a populated category", () => {
  assert.throws(
    () =>
      animate(
        { name: "unknown-widget", category: "weather", source: "tabler" },
        '<path d="M1 1H2"/>',
      ),
    /Missing motion for unknown-widget/,
  );
});

test("reviewed pages use the intended part animations and preserve the idle silhouette", () => {
  const dedicated = new Set([
    "book-open",
    "search",
    "globe",
    "messages",
    "pencil",
    "bell",
    "folder",
    "link",
    "x",
    "check",
    "circle-x",
    "circle-check",
  ]);
  const demos = JSON.parse(browserData()).slice(0, 5964);
  for (const { name, svg } of demos) {
    if (["mickey", "michelin-bib-gourmand", "pacman"].includes(name)) continue; // Unchanged character artwork.
    if (dedicated.has(name) || (library[name].ink && !actions.has(name))) continue;
    assert.ok(actions.has(name) || badgeLayers.has(name), name);
    const tracks = [...svg.matchAll(/data-step="([^"]+)"/g)].map((m) => m[1]);
    assert.ok(tracks.length, name);
    for (const step of tracks) {
      assert.ok(cues[step], step);
      if (badgeLayers.has(name)) {
        const { base, mark } = library[name];
        assert.ok(
          step.startsWith("act-subject-" + base + "-") ||
            step.startsWith("act-symbol-" + mark + "-"),
          step,
        );
      } else assert.ok(step.startsWith("act-" + name + "-"), step);
    }
  }
  const html = (name) => demos.find((d) => d.name === name).svg;
  assert.equal((html("message").match(/<circle [^>]*opacity="0"/g) || []).length, 3);
  assert.equal(cues["act-alarm-clock-1"].origin, "12px 13px");
  assert.match(cues["act-alarm-clock-1"].keys, /rotate\(360deg\)/);
  assert.match(cues["act-alarm-clock-2"].keys, /36%\{transform:none\}/);
  assert.match(cues["act-lock-2"].keys, /M5.5 6.5L5.5 4.3C/);
  assert.equal((cues["act-activity-2"].keys.match(/linear/g) || []).length, 6);
});

test("aperture blades meet their neighbours and remain under the rim", () => {
  const frames = [...cues["act-aperture-1"].keys.matchAll(/d:path\("([^"]+)"\)/g)].map(
    (m) =>
      [...m[1].matchAll(/M([.\d]+) ([.\d]+)L([.\d]+) ([.\d]+)/g)].map((p) =>
        p.slice(1).map(Number),
      ),
  );
  assert.equal(frames.length, 5);
  for (const [i, frame] of frames.entries()) {
    assert.equal(frame.length, 6);
    for (let tick = 0; tick <= 20; tick++) {
      const pose = frame.map((p, k) =>
        p.map((n, j) => n + (((frames[i + 1] || frame)[k][j] - n) * tick) / 20),
      );
      for (const [k, [x, y, a, b]] of pose.entries()) {
        const radius = Math.hypot(a - 12, b - 12);
        assert.ok(radius >= 9.5 && radius <= 10.01);
        const [u, v] = pose[(k + 1) % 6];
        const cross = (a - x) * (v - y) - (b - y) * (u - x);
        assert.ok(Math.abs(cross) / Math.hypot(a - x, b - y) < 0.003);
        const t = ((u - x) * (a - x) + (v - y) * (b - y)) / ((a - x) ** 2 + (b - y) ** 2);
        assert.ok(t > 0 && t < 1);
      }
    }
  }
});

test("ban draws only the diameter and never exposes either cap", () => {
  const html = render(library.ban);
  const [rim, bar] = [...html.matchAll(/<path [^>]+/g)].map((m) => m[0]);
  assert.doesNotMatch(rim, /data-step/);
  assert.match(bar, /pathLength="1"/);
  assert.match(bar, /data-step="act-ban-1"/);
  const [, x1, y1, x2, y2] = bar
    .match(/d="M([.0-9]+) ([.0-9]+)L([.0-9]+) ([.0-9]+)"/)
    .map(Number);
  for (const [x, y] of [
    [x1, y1],
    [x2, y2],
  ])
    assert.ok(Math.hypot(x - 12, y - 12) <= 10);
  assert.doesNotMatch(cues["act-ban-1"].keys, /transform/);
  assert.match(cues["act-ban-1"].keys, /stroke-dashoffset:1.12/);
});

test("battery cells discharge right to left and recharge left to right", () => {
  for (const [name, count] of [
    ["battery", 3],
    ["battery-low", 1],
    ["battery-medium", 2],
  ]) {
    const html = render(library[name]);
    assert.equal(
      (
        html.match(/<g data-step="act-battery[^"]+"><path [^>]*fill="currentColor"/g) ||
        []
      ).length,
      count,
    );
    for (let i = 0; i < count; i++) {
      const key = cues["act-" + name + "-" + (i + 1)].keys;
      assert.ok(key.startsWith(8 * (count - 1 - i) + "%{transform:none"));
      assert.ok(key.includes(37 + i * 16 + "%{transform:scaleY(.14)"));
    }
  }
});

test("AD composites both arms, the crossbar and D once, with the frame outside", () => {
  for (const [muted, tone] of [
    [false, style.duo],
    [true, mutedStyle.duo],
  ]) {
    const svg = render(library.ad, 64, muted);
    const group = svg.split('<g opacity="' + tone + '">')[1];
    assert.ok(group);
    const [letters, frame] = group.split('</g><path d="M2 9.85');
    assert.ok(frame);
    assert.equal((letters.match(/<path /g) || []).length, 3);
    assert.equal((letters.match(/data-step="act-ad-1"/g) || []).length, 2);
    assert.match(letters, /data-step="act-ad-2"/);
    assert.doesNotMatch(letters, /opacity=/);
    assert.doesNotMatch(cues["act-ad-1"].keys, /opacity/);
  }
});

test("shared secondary ink preserves moving masks and rejects per-path alpha", () => {
  const defs = '<defs><mask id="clip"><path d="M0 0H1" opacity="0.58"/></mask></defs>';
  const parts =
    '<g mask="url(#clip)"><path d="M0 1H2" stroke-opacity="0.58"/></g><g data-step="move"><circle cx="1" cy="1" r="1" fill-opacity="0.58"/></g>';
  const main = '<path d="M0 0H4"/>';
  assert.throws(() => checkTone(defs + parts, 0.58), /tone/);
  assert.throws(
    () => checkTone('<g stroke-opacity="0.58">' + main + main + "</g>", 0.58),
    /tone/,
  );
  const grouped = compositeTone(defs + parts + main, 0.58);
  assert.equal(
    grouped,
    defs +
      '<g opacity="0.58">' +
      parts.replaceAll(/ (stroke|fill)-opacity="0.58"/g, "") +
      "</g>" +
      main,
  );
  assert.equal(compositeTone(grouped, 0.58), grouped);
  checkTone(grouped, 0.58);
});

test("custom crossing lines use the same compositing rule as the catalog", () => {
  const example = {
    icon: (k) => [
      k.det(k.line(4, 8, 12, 8)),
      k.circle(8, 8, 6),
      k.det(k.line(8, 4, 8, 12)),
    ],
  };
  for (const muted of [true, false]) {
    const html = svg(example, 16, muted);
    const tone = muted ? mutedStyle.duo : style.duo;
    checkTone(html, tone);
    assert.ok(
      html.includes(
        '<g opacity="' + tone + '"><path d="M4 8L12 8"/><path d="M8 4L8 12"/></g>',
      ),
    );
  }
});

test("the bot-off slash erases its cutouts in lockstep", () => {
  const [defs, art] = render(library["bot-off"]).split("</defs>");
  const step = art.match(/M2.207 2.207L21.793 21.793"[^>]+data-step="([^"]+)"/)[1];
  const masks = [...defs.matchAll(/<mask [^>]+>(.*?)<\/mask>/g)];
  assert.equal(masks.length, 5);
  for (const [, m] of masks) {
    assert.ok(m.includes('data-step="' + step + '"'));
    assert.match(m, /pathLength="1"/);
  }
  assert.match(cues[step].keys, /stroke-dashoffset/);
});

test("cable car stays attached to the hanger, including both window masks", () => {
  const html = render(library["cable-car"]);
  const [defs, body] = html.split("</defs>");
  assert.equal((defs.match(/data-step="act-cable-car-2"/g) || []).length, 2);
  assert.equal((body.match(/data-step="act-cable-car-2"/g) || []).length, 2);
  const hinge = [
    ...cues["act-cable-car-1"].keys.matchAll(/(\d+)%\{d:path\("M2 2L22 2M([.\d]+) 2V9/g),
  ];
  const cabin = [
    ...cues["act-cable-car-2"].keys.matchAll(
      /(\d+)%\{transform:translateX\(([-.\d]+)px/g,
    ),
  ];
  assert.ok(hinge.length > 4);
  assert.equal(hinge.length, cabin.length);
  hinge.forEach(([, t, x], i) => {
    assert.equal(cabin[i][1], t);
    assert.equal(Number(x), 12 + Number(cabin[i][2]));
  });
});

test("paint follows the brush tip as it moves down the diagonal", () => {
  const tip = [
    ...cues["act-brush-1"].keys.matchAll(
      /(\d+)%\{transform:translate\(([-.\d]+)px,([-.\d]+)px/g,
    ),
  ];
  const paint = [
    ...cues["act-brush-2"].keys.matchAll(/(\d+)%\{d:path\("M6 18L([.\d]+) ([.\d]+)/g),
  ];
  assert.ok(tip.length > 4);
  assert.equal(tip.length, paint.length);
  tip.forEach(([, t, x, y], i) =>
    assert.deepEqual(paint[i].slice(1), [
      t,
      String(6 + Number(x)),
      String(18 + Number(y)),
    ]),
  );
});

test("the chart pen reaches every step at the corresponding dash length", () => {
  const nib = [
    ...cues["act-chart-step-2"].keys.matchAll(
      /([.\d]+)%\{opacity:1;transform:translate\(([-.\d]+)px,([-.\d]+)px\);animation-timing-function:([^}]+)/g,
    ),
  ];
  const path = [
    ...cues["act-chart-step-1"].keys.matchAll(
      /([.\d]+)%\{opacity:1;stroke-dashoffset:([.\d]+);animation-timing-function:([^}]+)/g,
    ),
  ];
  assert.equal(path.length, 8);
  assert.equal(nib.length, path.length);
  let length = 0,
    last = [0, 0];
  nib.forEach(([, t, x, y, ease], i) => {
    assert.equal(path[i][1], t);
    assert.equal(path[i][3], ease);
    assert.ok(last[0] === +x || last[1] === +y);
    length += Math.hypot(+x - last[0], +y - last[1]);
    last = [+x, +y];
    assert.ok(Math.abs(length / 38 + Number(path[i][2]) - 1) < 0.0001);
  });
});
test("stacked bars keep the original gutter as the first series shrinks", () => {
  for (const [type, lengths, sign] of [
    ["column", [5, 8, 4], 1],
    ["bar", [7, 9, 5], -1],
  ]) {
    lengths.forEach((len, i) => {
      const step = "act-chart-" + type + "-stacked-";
      const [, t, scale] = cues[step + (1 + i * 2)].keys.match(
        /(\d+)%\{transform:scale[XY]\(([.\d]+)\)/,
      );
      const [, time, shift] = cues[step + (2 + i * 2)].keys.match(
        /(\d+)%\{transform:translate[XY]\(([-.\d]+)px\) scale[XY]\(\.18\)/,
      );
      assert.equal(time, t);
      assert.ok(Math.abs((1 - scale) * len - sign * shift) < 1e-6);
    });
  }
});

test("the clock for a pen stroke always runs in units of one path", () => {
  for (const name of actions.keys()) {
    const art = render(library[name]).split("</defs>").at(-1);
    for (const [tag, step] of art.matchAll(/<[^>]* data-step="([^"]+)"[^>]*>/g)) {
      if (!/stroke-dasharray:1\./.test(cues[step]?.keys)) continue;
      const target = tag.startsWith("<g ")
        ? art.split(tag)[1].match(/<(?:path|circle|rect|ellipse) [^>]*>/)?.[0]
        : tag;
      assert.match(target, /pathLength="1"/, step);
    }
  }
  for (const name of ["circle", "circle-help"])
    assert.match(render(library[name]), /<path [^>]*pathLength="1"/);
});

test("both halves of the clapper move with the cutouts in the stripes", () => {
  const [defs, body] = render(library.clapperboard).split("</defs>");
  assert.equal((defs.match(/data-step="act-clapperboard-2"/g) || []).length, 2);
  assert.equal((body.match(/data-step="act-clapperboard-2"/g) || []).length, 2);
});

test("a moving bolt and the stroke cut out of its cloud have matching lengths", () => {
  for (const name of ["cloud-lightning", "cloud-lightning-rain"]) {
    const sides = render(library[name]).split("</defs>");
    assert.equal(sides.length, 2);
    const [mask, bolt] = sides.map(
      (s) =>
        s
          .split('data-step="act-' + name + '-1"')[1]
          .match(/<path d="([^"]+)"[^>]*pathLength="1"/)[1],
    );
    assert.equal(mask, bolt);
  }
});
test("wind-driven rain follows the drawn slant and never wraps while visible", () => {
  for (const i of [1, 2, 3]) {
    const { keys } = cues["act-cloud-rain-wind-" + i];
    const frames = [
      ...keys.matchAll(/M([.\d]+) ([.\d]+)L([.\d]+) ([.\d]+)"\);opacity:(\d)/g),
    ];
    assert.equal(frames.length, 13);
    let last = -1,
      alpha = 0;
    for (const [, x, y, u, v, a] of frames) {
      assert.ok(Math.abs(u - x + 0.8 * (v - y)) < 0.002);
      if (+y < last) assert.equal(alpha + Number(a), 0);
      last = +y;
      alpha = +a;
    }
  }
});

test("the arrowhead stays on the shaft through all eight turns", () => {
  const corners = [...actions.keys()].filter((n) =>
    /^corner-(up|down|left|right)-(up|down|left|right)$/.test(n),
  );
  assert.equal(corners.length, 8);
  for (const name of corners) {
    const frames = [...cues["act-" + name + "-1"].keys.matchAll(/d:path\("([^"]+)"\)/g)];
    assert.ok(frames.length > 8);
    for (const [, d] of frames) {
      const [shaft, head] = d.slice(1).split("M");
      assert.equal(shaft.split("L").at(-1), head.split("L")[1], name);
      const [[x, y], [u, v], [a, b]] = head
        .split("L")
        .map((pair) => pair.split(" ").map(Number));
      assert.ok(Math.hypot(x - u, y - v) > 5 && Math.hypot(a - u, b - v) > 5, name);
    }
  }
});

test("the husk and the cob meet at both ends while the leaf bends", () => {
  const frames = [...cues["act-corn-1"].keys.matchAll(/d:path\("([^"]+)"\)/g)];
  assert.ok(frames.length >= 4);
  assert.ok(render(library.corn).includes('d="' + frames[0][1] + '"'));
  for (const [, d] of frames) {
    const [cob, leaf] = d.slice(1).split("M");
    const [x, y] = leaf.split("Q")[1].split(" ").slice(-2).map(Number);
    for (const [t, end] of [
      [0.36, cob.split("C")[0]],
      [0.84, cob.split("C").at(-1)],
    ]) {
      const [a, b] = end.split(" ").slice(-2).map(Number);
      assert.ok(
        Math.hypot(2 + 4 * t + (x - 6) * t * t - a, 14 - 10 * t + (y - 4) * t * t - b) <
          0.0001,
      );
    }
  }
});

test("the contact book cover and its two clipping shapes hinge around the binding", () => {
  const [defs, body] = render(library["contact-book"]).split("</defs>");
  assert.match(
    defs,
    /<g data-step="act-contact-book-1"><path [^>]+\/><path [^>]+\/><\/g>/,
  );
  assert.equal((body.match(/data-step="act-contact-book-1"/g) || []).length, 3);
  assert.equal(cues["act-contact-book-1"].origin, "7px 12px");
});

test("the ten currency signs lift the pen between strokes", () => {
  const units = [
    "cent",
    "dollar",
    "euro",
    "franc",
    "lira",
    "pound",
    "ruble",
    "rupee",
    "won",
    "yuan",
  ];
  for (const u of units) {
    const name = "currency-" + u;
    const body = render(library[name]).split("</defs>").at(-1);
    const paths = [...body.matchAll(/<path d="([^"]+)"[^>]*data-step="([^"]+)"/g)];
    assert.ok(paths.length >= 2, name);
    let last = 0;
    for (const [, d, step] of paths) {
      assert.equal(d.match(/M/g).length, 1);
      const keys = cues[step].keys;
      const start = +keys.match(/(\d+)%\{opacity:0;stroke-dashoffset/)[1];
      assert.ok(start >= last, step);
      last = +keys.match(/(\d+)%\{stroke-dashoffset:0\}$/)[1];
      assert.ok(last > start);
    }
  }
});
test("the handle stays round and at the same fraction of the opening door", () => {
  for (const name of ["door", "door-open"]) {
    const open = name === "door-open";
    const handles = [
      ...cues["act-" + name + "-1"].keys.matchAll(
        /(\d+)%\{transform:translateX\(([-.\d]+)px\)\}/g,
      ),
    ];
    const edges = [
      ...cues["act-" + name + "-2"].keys.matchAll(/(\d+)%\{d:path\("([^"]+)"/g),
    ];
    assert.ok(handles.length >= 7);
    assert.equal(edges.length, handles.length);
    edges.forEach(([, t, d], i) => {
      const x = Number(handles[i][2]) + (open ? 8 : 14.5);
      const edge = open
        ? +d.match(/C([.\d]+) 19.563/)[1]
        : +d.match(/1 ([.\d]+) 4.5V22/)[1];
      const hinge = open ? 12 : 5;
      assert.equal(handles[i][1], t);
      assert.ok(Math.abs((x - hinge) / (edge - hinge) - (open ? 0.5 : 9.5 / 14)) < 0.001);
    });
  }
});
test("separate strokes still share a single secondary layer", () => {
  for (const n of ["diamond-plus", "dna"]) {
    const body = render(library[n]);
    assert.equal(
      body
        .split("</defs>")
        .at(-1)
        .match(/ opacity="0.58"/g).length,
      1,
    );
    assert.match(body, /<g opacity="0.58"><path [^>]+data-step="act-/);
  }
});

test("the eraser and charging plug stay attached across reversals", () => {
  for (const [name, axis, offset, pattern] of [
    ["eraser", "X", 7.711, /(\d+)%\{d:path\("M([.\d]+) 21L21 21/g],
    ["ev-charger", "Y", 9.5, /(\d+)%\{d:path\("M15 16H18A2 2 0 0 0 20 14V([.\d]+)/g],
  ]) {
    const n = axis === "X" ? 1 : 2;
    const key = (i) => cues["act-" + name + "-" + i].keys;
    const frames = [
      ...key(n).matchAll(/(\d+)%\{transform:translate([XY])\(([-.\d]+)px/g),
    ];
    const endpoints = [...key(3 - n).matchAll(pattern)];
    assert.ok(frames.length >= 6);
    assert.equal(frames.length, endpoints.length);
    frames.forEach(([, time, dir, delta], i) => {
      assert.equal(axis, dir);
      assert.equal(time, endpoints[i][1]);
      assert.ok(Math.abs(+endpoints[i][2] - offset - Number(delta)) < 0.001);
    });
  }
});

test("both ends of the eclipse arc track the rim during interpolation", () => {
  const frames = [
    ...cues["act-eclipse-1"].keys.matchAll(
      /M([.\d]+) ([.\d]+)A[.\d]+ [.\d]+ 0 0 1 ([.\d]+) ([.\d]+)/g,
    ),
  ].map((m) => m.slice(1).map(Number));
  assert.ok(frames.length > 20);
  for (let i = 1; i < frames.length; i++) {
    for (const t of [0, 0.25, 0.5, 0.75, 1]) {
      const [x, y, u, v] = frames[i].map((n, j) => n * t + frames[i - 1][j] * (1 - t));
      for (const r of [Math.hypot(x - 12, y - 12), Math.hypot(u - 12, v - 12)])
        assert.ok(Math.abs(10 - r) < 0.014);
    }
  }
});

test("the drawing tablet's stroke ends at the pen tip through every turn", () => {
  const pen = cues["act-drawing-tablet-1"].keys;
  const ink = [
    ...cues["act-drawing-tablet-2"].keys.matchAll(
      /(\d+)%\{opacity:\d;d:path\("([^"]+)"/g,
    ),
  ];
  assert.equal(ink.length, 5);
  const fade = ink.pop();
  assert.equal(fade[2], ink.at(-1)[2]);
  for (const [, t, d] of ink)
    assert.ok(pen.includes(t + '%{d:path("M' + d.split("L").at(-1) + "L"));
});

test("the scan and transfer cutouts follow their markers across a closed file", () => {
  for (const [name, count] of [
    ["file-input", 1],
    ["file-output", 2],
    ["file-scan", 3],
  ]) {
    const [defs, art] = render(library[name]).split("</defs>");
    const attr = 'data-step="act-' + name + '-1"';
    assert.equal(defs.split(attr).length - 1, count);
    assert.equal(art.split(attr).length - 1, 1);
    const outline = [...art.matchAll(/<path d="([^"]+)"/g)]
      .map((m) => m[1])
      .sort((a, b) => b.length - a.length)[0];
    assert.ok(outline.endsWith("Z"), name);
    assert.equal(outline.match(/M/g).length, 1);
  }
});

test("the film strip only wraps one pair of holes at a time and always while hidden", () => {
  const body = render(library.film).split("</defs>").at(-1);
  let last = 0;
  for (const i of [1, 2, 3]) {
    const step = "act-film-" + i;
    assert.equal(body.split('data-step="' + step + '"').length - 1, 2);
    const hidden = [
      ...cues[step].keys.matchAll(/(\d+)%\{opacity:0;transform:translateY\(([-.\d]+)px/g),
    ];
    assert.equal(hidden.length, 2);
    assert.ok(+hidden[0][1] > last);
    last = +hidden[1][1];
    assert.ok(+hidden[1][2] - Number(hidden[0][2]) > 12);
  }
});

test("moving spreadsheet dividers always start on the header rule", () => {
  const rows = [
    ...cues["act-file-spreadsheet-1"].keys.matchAll(/(\d+)%\{d:path\("M4 ([.\d]+)L20/g),
  ];
  const column = [
    ...cues["act-file-spreadsheet-2"].keys.matchAll(
      /(\d+)%\{d:path\("M[.\d]+ ([.\d]+)L/g,
    ),
  ];
  assert.ok(rows.length > 4);
  assert.deepEqual(
    column.map((m) => m.slice(1)),
    rows.map((m) => m.slice(1)),
  );
});

test("folder lip follows the rounded base and stays attached to the right rim", () => {
  const frames = (i) => [
    ...cues["act-folder-open-" + i].keys.matchAll(/(\d+)%\{d:path\("([^"]+)"\)/g),
  ];
  const rim = frames(1);
  const lip = frames(2);
  assert.equal(lip.length, rim.length);
  assert.ok(lip.length > 6);
  const points = [];
  for (const curve of [
    [
      [7.85, 21],
      [5.435, 21],
      [3.904, 21],
      [2.952, 20.048],
    ],
    [
      [2.952, 20.048],
      [2, 19.096],
      [2, 17.565],
      [2, 15.15],
    ],
  ]) {
    for (let j = 0; j <= 300; j++) {
      const t = j / 300,
        u = 1 - t;
      points.push(
        [0, 1].map(
          (k) =>
            u ** 3 * curve[0][k] +
            3 * t * u * u * curve[1][k] +
            3 * t * t * u * curve[2][k] +
            t ** 3 * curve[3][k],
        ),
      );
    }
  }
  let last;
  for (const [i, [, time, d]] of lip.entries()) {
    const [, h, x, y] = d.match(/^M19 ([.\d]+)H[.\d]+L([.\d]+) ([.\d]+)$/);
    assert.equal(time, rim[i][1]);
    assert.ok(rim[i][2].includes("L19 " + h + "L19.823 " + h));
    last ??= [+x, +y];
    for (let j = 0; j <= 20; j++) {
      const a = last[0] + ((x - last[0]) * j) / 20,
        b = last[1] + ((y - last[1]) * j) / 20;
      assert.ok(
        points.some(([u, v]) => Math.hypot(u - a, v - b) < 0.08),
        time + "% " + a + "," + b,
      );
    }
    last = [+x, +y];
  }
});

test("folder git node and wires move on one clock without crossing the hollow centre", () => {
  const wire = [
    ...cues["act-folder-git-1"].keys.matchAll(
      /(\d+)%\{d:path\("M6 14L([.\d]+) 14M([.\d]+) 14L18 14"/g,
    ),
  ];
  const node = [
    ...cues["act-folder-git-2"].keys.matchAll(
      /(\d+)%\{transform:translateX\(([-.\d]+)px/g,
    ),
  ];
  assert.ok(node.length >= 5);
  assert.equal(node.length, wire.length);
  for (const [i, [, time, x]] of node.entries()) {
    const [, t, a, b] = wire[i];
    assert.equal(t, time);
    assert.equal(+a, 10 + Number(x));
    assert.equal(+b, 14 + Number(x));
    assert.ok(+a > 6 && +b < 18);
  }
});

test("gas can draws the cross in order under one translucent parent", () => {
  const entry = library["gas-can"];
  assert.equal(entry.ink, "x");
  for (const muted of [false, true]) {
    const tone = muted ? mutedStyle.duo : style.duo;
    const body = render(entry, 16, muted)
      .split('<g opacity="' + tone + '">')[1]
      .split("</g>")[0];
    assert.deepEqual(
      [...body.matchAll(/data-ink="([^"]+)"/g)].map((m) => m[1]),
      ["x0", "x1"],
    );
    assert.doesNotMatch(body, /opacity/);
  }
});

test("projected meridians on the tilted globe stay within the shell at both poles", () => {
  const tracks = Object.entries(cues).filter(([name]) =>
    name.startsWith("act-globe-stand-"),
  );
  assert.equal(tracks.length, 3);
  for (const [, track] of tracks) {
    assert.equal(track.origin, "11px 8.25px");
    const frames = [
      ...track.keys.matchAll(
        /d:path\("M11 2.29C([.\d]+) 2.29 ([.\d]+) 14.21 11 14.21"\);transform:rotate\(55deg\)/g,
      ),
    ];
    assert.equal(frames.length, 13);
    assert.ok(+frames[0][1] < 11 && +frames.at(-1)[1] > 11);
    for (const [, a, b] of frames) {
      for (let i = 0; i <= 60; i++) {
        const t = i / 60,
          u = 1 - t;
        const x = 3 * u * t * (u * (a - 11) + t * (b - 11)),
          y = 5.96 * (t * t * (t + 3 * u) - u * u * (u + 3 * t));
        assert.ok(Math.hypot(x, y) + 1.64 / 2 < 6.25 + 1);
      }
    }
  }
});

test("commit wires, rings and their cutouts use the same timeline", () => {
  for (const n of ["git-commit", "git-commit-vertical"]) {
    const wire = [
      ...cues["act-" + n + "-1"].keys.matchAll(
        /(\d+)%\{d:path\("M([.\d ]+)L([.\d ]+)M([.\d ]+)L([.\d ]+)"\)/g,
      ),
    ];
    const ring = [
      ...cues["act-" + n + "-2"].keys.matchAll(
        /(\d+)%\{transform:translate[XY]\(([-.\d]+)px/g,
      ),
    ];
    const [defs, body] = render(library[n]).split("</defs>");
    assert.ok(defs.includes("act-" + n + "-2") && body.includes("act-" + n + "-2"));
    assert.ok(wire.length >= 5);
    assert.equal(wire.length, ring.length);
    for (const [i, [, t, a, b, c, d]] of wire.entries()) {
      const axis = n === "git-commit" ? 0 : 1;
      assert.equal(ring[i][1], t);
      assert.deepEqual(
        [a, b, c, d].map((p) => Number(p.split(" ")[axis])),
        [2, 9.25 + Number(ring[i][2]), 14.75 + Number(ring[i][2]), 22],
      );
    }
  }
});

test("headband follows both rigid earcups throughout their travel", () => {
  const bridge = [
    ...cues["act-headphones-1"].keys.matchAll(
      /(\d+)%\{d:path\("M([.\d]+) ([.\d]+)V12A([.\d]+) 10 0 0 1 ([.\d]+) 12V([.\d]+)"/g,
    ),
  ];
  assert.ok(bridge.length >= 6);
  for (const i of [2, 3]) {
    const cups = [
      ...cues["act-headphones-" + i].keys.matchAll(
        /(\d+)%\{transform:translate\(([-.\d]+)px,([-.\d]+)px\)\}/g,
      ),
    ];
    assert.equal(cups.length, bridge.length);
    for (const [k, [, time, dx, dy]] of cups.entries()) {
      const [, t, x, y, r, u, v] = bridge[k];
      assert.equal(time, t);
      assert.ok(Math.abs((u - x) / 2 - r) < 1e-6);
      assert.equal(+(i === 2 ? x : u), (i === 2 ? 2 : 22) + Number(dx));
      assert.equal(+(i === 2 ? y : v), 16 + Number(dy));
    }
  }
  assert.equal(cues["act-headset-1"].origin, "19.5px 18px");
});

test("the highlighter nib and the ink have identical contact points and timing", () => {
  const body = cues["act-highlighter-1"];
  const edge = cues["act-highlighter-2"];
  const [x, y] = body.origin.split(" ").map((v) => parseFloat(v));
  const frames = [
    ...body.keys.matchAll(
      /(\d+)%\{transform:translate\(([-.\d]+)px,([-.\d]+)px\) rotate\(-45deg\)/g,
    ),
  ];
  assert.equal(frames.length, 4);
  for (const [i, [, t, dx, dy]] of frames.entries()) {
    const ink = [...edge.keys.matchAll(/([%,\d]+)\{d:path\("M4 21L([\d.]+) 21"\)/g)].find(
      (m) => m[1].split(",").includes(t + "%"),
    );
    assert.ok(ink);
    assert.ok(Math.abs(x + Number(dx) - Number(ink[2])) < 1e-6);
    assert.equal(y + Number(dy), 21);
    assert.equal(Number(ink[2]), i < 2 ? 4 : 15);
  }
});

test("each column follows the pediment with its own top mask and a stationary foot", () => {
  const [defs] = render(library.landmark).split("</defs>");
  const masks = [...defs.matchAll(/<mask [^>]*-c([1-4])-([01])"[^>]*>(.*?)<\/mask>/g)];
  assert.equal(masks.length, 8);
  for (const [, , slot, body] of masks)
    assert.equal(body.includes('data-step="act-landmark-1"'), slot === "0");
  const top = [
    ...cues["act-landmark-1"].keys.matchAll(/(\d+)%\{transform:translateY\(([-.\d]+)px/g),
  ];
  assert.ok(top.length >= 5);
  for (let i = 2; i <= 5; i++) {
    const column = [
      ...cues["act-landmark-" + i].keys.matchAll(
        /(\d+)%\{d:path\("M(\d+) 21L(\d+) ([.\d]+)"/g,
      ),
    ];
    assert.equal(column.length, top.length);
    for (const [k, [, time, x, u, y]] of column.entries()) {
      assert.equal(time, top[k][1]);
      assert.equal(x, u);
      assert.equal(+y, 9 + Number(top[k][2]));
    }
  }
});

test("stacked photographs move the knockout and the artwork as a unit", () => {
  const [defs, art] = render(library.images).split("</defs>");
  assert.equal((defs.match(/data-step="act-images-1"/g) || []).length, 4);
  assert.equal((defs.match(/data-step="act-images-2"/g) || []).length, 2);
  assert.equal((art.match(/data-step="act-images-1"/g) || []).length, 3);
  assert.equal((art.match(/data-step="act-images-2"/g) || []).length, 1);
  const zoom = render(library["image-upscale"]);
  assert.equal((zoom.match(/data-step="act-image-upscale-1"/g) || []).length, 2);
});

test("a key turns around its shaft while teeth change sides together", () => {
  for (const [name, base] of [
    ["key", 4.428],
    ["key-round", 19.648],
  ]) {
    const teeth = [
      ...cues["act-" + name + "-2"].keys.matchAll(/(\d+)%\{d:path\("([^"]+)"/g),
    ];
    assert.ok(teeth.length >= 6);
    const shaft = teeth[0][2].split("M")[1];
    const offsets = teeth.map(([, t, d]) => {
      const [, stem, a, b] = d.split("M");
      assert.equal(stem, shaft, t);
      const [[, y, u, v], [x2, y2, u2, v2]] = [a, b].map((part) =>
        part.split(/[ L]/).map(Number),
      );
      assert.equal(y, base);
      assert.ok(Math.abs(u + y - 24 - (v - y)) < 1e-6);
      assert.ok(Math.abs(u2 - x2 - (v2 - y2)) < 1e-6);
      assert.ok(Math.abs(v - y - (v2 - y2)) < 1e-6);
      return v - y;
    });
    assert.ok(Math.min(...offsets) < -1.6);
    assert.ok(Math.max(...offsets) > 1.6);
    assert.equal(offsets.at(-1), offsets[0]);
  }
});

test("laugh changes the eyes and mouth without flattening the face", () => {
  const paths = [...render(library.laugh).matchAll(/<path [^>]+\/>/g)].map((m) => m[0]);
  assert.equal(paths.length, 3);
  assert.ok(render(library.laugh).includes('data-step="act-laugh-1">' + paths[0]));
  assert.match(paths[1], /act-laugh-2/);
  assert.doesNotMatch(paths[2], /data-step=/);
  assert.equal(
    (cues["act-laugh-1"].keys.match(/scale\(1\.\d+,\.[23]\d\)/g) || []).length,
    2,
  );
  assert.equal(library["list-todo"].ink, "check");
  assert.match(
    render(library["list-todo"]),
    /M3 18.4L4.8 20.2L7.5 16.2" [^>]*data-ink="check0"/,
  );
});
test("the dashboard shelves meet both sides of the moving divider", () => {
  const tracks = [1, 2, 3].map((i) => [
    ...cues["act-layout-dashboard-" + i].keys.matchAll(
      /(\d+)%\{d:path\("M([.\d]+) ([.\d]+)L([.\d]+) ([.\d]+)"\)/g,
    ),
  ]);
  assert.ok(tracks[0].length >= 5);
  for (const [k, [, t, x, , u]] of tracks[0].entries()) {
    assert.equal(x, u);
    for (const i of [1, 2]) {
      const [, time, a, y, b, v] = tracks[i][k];
      assert.equal(t, time);
      assert.equal(y, v);
      assert.equal(i === 1 ? b : a, x);
    }
  }
});
test("swapping layout rows stay apart even between the authored poses", () => {
  const bounds = Array.from({ length: 6 }, (_, i) =>
    [
      ...cues["act-layout-list-" + (i + 1)].keys.matchAll(/(\d+)%\{d:path\("([^"]+)"\)/g),
    ].map(([, time, d]) => {
      const coords = [...d.matchAll(/([.\d]+) ([.\d]+)/g)].map((m) =>
        m.slice(1).map(Number),
      );
      return [
        +time,
        ...[0, 1].flatMap((axis) => [
          Math.min(...coords.map((p) => p[axis])),
          Math.max(...coords.map((p) => p[axis])),
        ]),
      ];
    }),
  );
  for (const [k, [time]] of bounds[0].entries()) {
    if (k === 0) continue;
    for (let j = 0; j <= 20; j++) {
      const [top, a, b, bottom, c, d] = bounds.map((track) => {
        assert.equal(track[k][0], time);
        return track[k]
          .slice(1)
          .map((n, i) => (n * j) / 20 + (track[k - 1][i + 1] * (20 - j)) / 20);
      });
      for (const [thumb, p, q] of [
        [top, a, b],
        [bottom, c, d],
      ]) {
        assert.ok(thumb[1] + 2 < p[0] && p[0] === q[0]);
        assert.ok(thumb[2] < p[2] && thumb[3] > q[3]);
      }
      assert.ok(a[1] + 2 < bottom[0] || top[3] + 2 < bottom[2] || bottom[3] + 2 < top[2]);
    }
  }
});

test("square replies switch rows only while hidden and take their mask with them", () => {
  const html = render(library["messages-square"]);
  const [defs, art] = html.split("</defs>");
  assert.match(defs, /data-step="act-messages-square-1"/);
  assert.match(art, /M10\.5 14L2 14[^"]+14Z"/);
  assert.match(art, /data-step="act-messages-square-1"/);
  const events = [];
  for (const i of [1, 2]) {
    const { ms, keys } = cues["act-messages-square-" + i];
    assert.equal(ms, replyTimes.at(-1));
    const frames = [
      ...keys.matchAll(
        /([\d.]+)%\{transform:translateY\(([-.\d]+)px\) scale\(([\d.]+)\);opacity:(\d)\}/g,
      ),
    ].map((m) => m.slice(1).map(Number));
    assert.deepEqual(frames.at(-1), [100, 0, 1, 1]);
    for (let j = 1; j < frames.length; j++) {
      const [t, y, , a] = frames[j],
        prev = frames[j - 1];
      if (!a && !prev[3]) {
        assert.equal(y, i === 1 ? 0 : 8);
        events.push([(t * ms) / 100, i]);
      }
    }
  }
  events.sort(([a], [b]) => a - b);
  assert.deepEqual(
    events.map((e) => e[1]),
    [1, 2, 1, 2],
  );
  events.forEach(([t], i) => assert.ok(t > replyTimes[i] && t < replyTimes[i + 1]));
});

test("mail folds around the two moving corners of its envelope", () => {
  const tracks = [1, 2].map((i) => [
    ...cues["act-mail-" + i].keys.matchAll(/(\d+)%\{d:path\("([^"]+)"\)/g),
  ]);
  assert.equal(tracks[0].length, 8);
  tracks[0].forEach(([, t, d], i) => {
    const [, u, body] = tracks[1][i];
    assert.equal(t, u);
    const [[, right, y], ...coords] = [...d.matchAll(/([\d.]+) ([\d.]+)/g)];
    const [, left, end] = coords.at(-1);
    assert.equal(y, end);
    for (const x of [left, right]) assert.ok(body.includes(x + " " + y));
  });
});

test("both map creases share the fold coordinates of the paper", () => {
  const tracks = [1, 2, 3].map((i) => [
    ...cues["act-map-" + i].keys.matchAll(/(\d+)%\{d:path\("([^"]+)"\)/g),
  ]);
  assert.equal(tracks[2].length, 7);
  tracks[2].forEach(([, t, d], i) => {
    const coords = [...d.matchAll(/([\d.]+) ([\d.]+)/g)];
    for (const track of tracks.slice(0, 2)) {
      const [, time, crease] = track[i];
      assert.equal(t, time);
      for (const [, x, y] of crease.matchAll(/([\d.]+) ([\d.]+)/g))
        assert.ok(coords.some(([, u, v]) => x === u && Math.abs(v - y) < 0.03));
    }
  });
});

test("arrowheads remain on the two moving shaft ends", () => {
  for (const name of ["horizontal", "vertical", "diagonal", "diagonal-2"]) {
    const frames = [
      ...cues["act-move-" + name + "-1"].keys.matchAll(/d:path\("([^"]+)"\)/g),
    ];
    assert.equal(frames.length, 7);
    for (const [, d] of frames) {
      const points = d.slice(1).split(/[ML]/);
      assert.equal(points[0], points[6]);
      assert.equal(points[1], points[3]);
    }
  }
});

test("music alternates beats without detaching the two heads", () => {
  const frames = [
    ...cues["act-music-1"].keys.matchAll(
      /(\d+)%\{d:path\("M8 ([\d.]+)L[^"]+L20 ([\d.]+)"\)/g,
    ),
  ];
  assert.equal(frames.length, 7);
  for (const [i, y] of [
    [2, 18],
    [3, 16],
  ]) {
    const heads = [
      ...cues["act-music-" + i].keys.matchAll(
        /(\d+)%\{transform:translateY\(([-.\d]+)px\)/g,
      ),
    ];
    assert.equal(heads.length, frames.length);
    heads.forEach(([, t, dy], k) => {
      assert.equal(t, frames[k][1]);
      assert.equal(y + Number(dy), Number(frames[k][i]));
    });
  }
});

test("notebook ink follows the nib and clears before the next stroke", () => {
  const html = render(library["notebook-pen"]);
  assert.ok(html.split("</defs>")[0].includes('data-step="act-notebook-pen-1"'));
  const poses = new Map(
    [
      ...cues["act-notebook-pen-1"].keys.matchAll(
        /(\d+)%\{transform:translate\(([-.\d]+)px,([-.\d]+)px\)/g,
      ),
    ].map(([, t, x, y]) => [+t, [12.456 + +x, 12.644 + +y]]),
  );
  const marks = [
    ...html.matchAll(/<path d="M([\d.]+) ([\d.]+)h([\d.]+)"[^>]*data-step="([^"]+)"/g),
  ];
  assert.equal(marks.length, 2);
  let clear = 0;
  for (const [, x, y, len, id] of marks) {
    const keys = cues[id].keys;
    const times = [
      ...keys.matchAll(/(\d+)%\{opacity:(?:0|1);stroke-dashoffset:([.\d]+)/g),
    ].map((m) => m.slice(1).map(Number));
    const [[t, length], [u], [v]] = times;
    assert.ok(clear < t);
    assert.equal(length, +len);
    assert.ok(Math.abs(poses.get(t)[0] - x) < 0.001);
    assert.ok(Math.abs(poses.get(u)[0] - x - length) < 0.001);
    for (const time of [t, u]) assert.ok(Math.abs(poses.get(time)[1] - y) < 0.001);
    clear = v;
  }
});

test("panel branches always meet their divider, including while sliding across", () => {
  for (const side of ["left-bottom", "right-bottom", "top-left"]) {
    const [spine, branch] = [1, 2].map((i) =>
      [
        ...cues["act-panels-" + side + "-" + i].keys.matchAll(
          /(\d+)%\{d:path\("M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)"\)/g,
        ),
      ].map((m) => m.slice(1).map(Number)),
    );
    assert.equal(spine.length, 7);
    const horizontal = side === "top-left";
    for (const [i, [t, x, y, u, v]] of spine.entries()) {
      const [tick, a, b, c, d] = branch[i];
      assert.equal(t, tick);
      if (horizontal) {
        assert.equal(y, v);
        assert.equal(y, b);
        assert.ok(x < a && a < u);
        assert.equal(a, c);
      } else {
        assert.equal(x, u);
        assert.equal(x, side === "right-bottom" ? c : a);
        assert.ok(y < b && b < v);
        assert.equal(b, d);
      }
    }
  }
});
test("paint roller bends fit the stem between the axle and the grip", () => {
  const paths = [
    ...cues["act-paint-roller-2"].keys.matchAll(/(\d+)%\{d:path\("([^"]+)"\)/g),
  ];
  assert.equal(paths.length, 7);
  for (const [, t, d] of paths) {
    const [axle, upper, lower, end, grip] = d
      .split(/[AHMV]/)
      .filter((_, i) => [1, 3, 4, 7, 8].includes(i))
      .map((s) => Number(s.split(" ").at(-1)));
    assert.ok(upper <= lower && end <= grip + 0.001, d);
    assert.ok(cues["act-paint-roller-1"].keys.includes(t + "%{transform:translateY("));
    const shift = (track) =>
      Number(
        cues["act-paint-roller-" + track].keys
          .split(t + "%{transform:translateY(")[1]
          .split("px")[0],
      );
    assert.ok(Math.abs(axle - shift(1) - 5) < 0.001);
    assert.ok(Math.abs(grip - shift(3) - 16) < 0.001);
  }
});
test("pigments combine in one layer, including when they share a mixing spot", () => {
  for (const muted of [false, true]) {
    const html = render(library.palette, 16, muted);
    const tone = muted ? "0.8" : "0.58";
    assert.equal(html.split('opacity="' + tone + '"').length, 2);
    const layer = html.split('<g opacity="' + tone + '">')[1];
    let depth = 1;
    const steps = [];
    for (const [tag] of layer.matchAll(/<g(?: [^>]*)?>|<\/g>/g)) {
      if (tag === "</g>") {
        if (!--depth) break;
      } else {
        depth++;
        const step = tag.match(/data-step="([^"]+)"/);
        if (step) steps.push(step[1]);
      }
    }
    assert.deepEqual(steps, ["act-palette-1", "act-palette-2", "act-palette-3"]);
  }
});

test("shoulders and hips stay attached across alternating footfalls", () => {
  for (const [name, count] of [
    ["walking", 4],
    ["running", 6],
  ]) {
    const track = cues["act-person-" + name + "-2"].keys;
    const poses = [...track.matchAll(/([\d.]+)%\{d:path\("([^"]+)"\)/g)];
    assert.equal(poses.length, 4 * count + 1);
    for (const [, time, d] of poses) {
      const [arms, spine, legs] = d
        .split("M")
        .slice(1)
        .map((s) => s.split("L"));
      assert.equal(arms[2], spine[0], name + " shoulder at " + time);
      assert.equal(legs[2], spine[1], name + " hip at " + time);
      assert.ok(parseFloat(arms[3]) - parseFloat(arms[1]) > 4);
    }
    assert.equal(poses[0][2], poses.at(-1)[2]);
    const feet = (i) => poses[i][2].split("M").at(-1).split("L");
    assert.deepEqual(feet(0), feet(4).reverse());
  }
});

test("the pen tool reveals only the part of the curve under the nib", () => {
  const transforms = [
    ...cues["act-pen-tool-1"].keys.matchAll(
      /([\d.]+)%\{transform:translate\(([-.\d]+)px,([-.\d]+)px\)/g,
    ),
  ];
  const lines = [
    ...cues["act-pen-tool-2"].keys.matchAll(
      /([\d.]+)%\{opacity:1;d:path\("M2.32 21.68Q([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+)"\)/g,
    ),
  ];
  assert.equal(lines.length, 12);
  for (const [, t, a, b, x, y] of lines) {
    const [, , dx, dy] = transforms.find((row) => row[1] === t);
    assert.ok(Math.abs(x - 2.32 - dx) < 0.001);
    assert.ok(Math.abs(y - 21.68 - dy) < 0.001);
    const p = dx / 9.84;
    assert.ok(Math.abs(a - 2.32 - 4.92 * p) < 0.001);
    assert.ok(Math.abs(b - 21.68 + 5.5 * p) < 0.001);
  }
});

test("parachute suspension follows the canopy and load separately", () => {
  const html = render(library.parachute);
  assert.match(html.split("</defs>")[0], /data-step="act-parachute-1"/);
  const cords = [
    ...cues["act-parachute-3"].keys.matchAll(/(\d+)%\{d:path\("([^"]+)"\)/g),
  ];
  const loads = [
    ...cues["act-parachute-2"].keys.matchAll(
      /(\d+)%\{transform:translate\(([-.\d]+)px,([-.\d]+)px\)/g,
    ),
  ];
  assert.equal(cords.length, 6);
  for (const [i, [, t, d]] of cords.entries()) {
    const [, tick, x, y] = loads[i];
    assert.equal(t, tick);
    const ends = [...d.matchAll(/L([\d.]+) ([\d.]+)/g)];
    assert.equal(ends.length, 3);
    ends.forEach(([, u, v], j) => {
      assert.ok(Math.abs(u - x - 10.5 - 1.5 * j) < 0.001);
      assert.ok(Math.abs(v - y - 20) < 0.001);
    });
  }
});

test("no animated fade overwrites the secondary paint opacity", () => {
  for (const { name, svg } of JSON.parse(browserData())) {
    const art = svg.split("</defs>").at(-1);
    for (const [tag] of art.matchAll(/<[^>]* opacity="0\.58"[^>]*>/g)) {
      const step = tag.match(/data-step="([^"]+)"/)?.[1];
      if (step && cues[step]) assert.doesNotMatch(cues[step].keys, /opacity\s*:/, name);
    }
  }
  for (const muted of [false, true]) {
    const svg = render(library["pencil-line"], 16, muted);
    const tone = muted ? mutedStyle.duo : style.duo;
    const path = svg.split('<g opacity="' + tone + '">')[1].split("</g>")[0];
    assert.match(path, /<path [^>]*data-step="act-pencil-line-2"/);
    assert.doesNotMatch(path, /opacity=/);
  }
});

test("mask morphs reach path geometry and preserve the outside contour", () => {
  for (const [name, n] of [
    ["package", 2],
    ["podium", 2],
    ["pointer", 2],
    ["projector-screen", 4],
  ]) {
    const defs = render(library[name]).split("</defs>")[0];
    const shapes = [...defs.matchAll(/<path data-step="([^"]+)" d="([^"]+)"/g)];
    assert.equal(shapes.length, n, name);
    for (const [, id, d] of shapes) {
      const frames = [...cues[id].keys.matchAll(/d:path\("([^"]+)"\)/g)];
      assert.equal(frames[0][1], d, name);
      for (const [, path] of frames)
        assert.equal(path.startsWith("M-12"), d.startsWith("M-12"));
    }
  }
  const outside = "M-12 -12H36V36H-12Z";
  assert.equal(
    cues["act-projector-screen-2"].keys.replaceAll(outside, ""),
    cues["act-projector-screen-1"].keys,
  );
  for (const { name, svg } of JSON.parse(browserData())) {
    if (!svg.includes("</defs>")) continue;
    for (const [, step] of svg.split("</defs>")[0].matchAll(/<g data-step="([^"]+)"/g)) {
      if (cues[step]) assert.doesNotMatch(cues[step].keys, /d:path\(/, name);
    }
  }
});
test("pin strikes a fixed point while the stem follows the cap", () => {
  const cap = [
    ...cues["act-pin-1"].keys.matchAll(/(\d+)%\{transform:translateY\(([-.\d]+)px\)/g),
  ];
  const stem = [
    ...cues["act-pin-2"].keys.matchAll(/(\d+)%\{d:path\("M12 ([.\d]+)L12 22"\)/g),
  ];
  assert.equal(cap.length, 7);
  assert.equal(stem.length, cap.length);
  for (const [i, [, t, y]] of cap.entries()) {
    assert.equal(t, stem[i][1]);
    assert.equal(17 + Number(y), Number(stem[i][2]));
    assert.ok(+stem[i][2] < 21);
  }
});
test("air travel and card handling never hide the whole subject", () => {
  for (const name of [
    "plane",
    "plane-landing",
    "plane-takeoff",
    "playing-cards",
    "pill",
  ]) {
    const keys = cues["act-" + name + "-1"].keys;
    assert.doesNotMatch(keys, /opacity:|rotateY|rotateX/);
    assert.ok(keys.includes("transform:"), name);
  }
});

test("both jaws meet the wrist at every arm pose", () => {
  const link = [
    ...cues["act-robot-arm-1"].keys.matchAll(
      /(\d+)%\{d:path\("M([.\d]+) ([.\d]+)L([.\d]+) ([.\d]+)/g,
    ),
  ];
  assert.equal(link.length, 9);
  for (const i of [2, 3]) {
    const jaw = cues["act-robot-arm-" + i];
    assert.equal(jaw.origin, "14px 7px");
    const poses = [
      ...jaw.keys.matchAll(/(\d+)%\{transform:translate\(([-.\d]+)px,([-.\d]+)px\)/g),
    ];
    assert.equal(poses.length, link.length);
    for (const [j, [, t, x, y, u, v]] of link.entries()) {
      const [, tick, dx, dy] = poses[j];
      assert.equal(t, tick);
      assert.ok(Math.abs(x - 14 - dx) < 0.001 && Math.abs(y - 7 - dy) < 0.001);
      assert.ok(Math.abs(Math.hypot(x - 6, y - 7) - 8) < 0.001);
      assert.ok(Math.abs(Math.hypot(u - 6, v - 7) - 2) < 0.001);
    }
  }
});
test("rewind and rotary phone have complete back contours when lifted", () => {
  const [mask, art] = render(library.rewind).split("</defs>");
  assert.match(mask, /data-step="act-rewind-2"/);
  assert.match(art, /<path d="M17\.082 [^"]+Z"/);
  assert.match(render(library["rotary-phone"]), /L11 6\.5H5Z"/);
  assert.doesNotMatch(cues["act-rocket-1"].keys, /opacity:|rotateY/);
});
test("temporary ring light rays stay in the single secondary layer", () => {
  for (const muted of [false, true]) {
    const svg = render(library["ring-light"], 24, muted);
    const tone = (muted ? mutedStyle : style).duo;
    const art = svg.split("</defs>").at(-1);
    assert.equal(art.split('opacity="' + tone + '"').length, 2);
    const layer = art.split('<g opacity="' + tone + '">')[1];
    assert.match(
      layer,
      /<path d="M20\.132 [^"]+" opacity="0" data-step="act-ring-light-2"/,
    );
    assert.match(cues["act-ring-light-2"].keys, /opacity:1;d:path/);
  }
});

test("scanner light and masks travel together inside a stable frame", () => {
  for (const target of ["eye", "face", "fingerprint", "qr", "text", "barcode", "user"]) {
    const name = "scan-" + target;
    const [defs, art] = render(library[name]).split("</defs>");
    const beam = 'data-step="act-' + name + '-1" opacity="0"';
    assert.ok(art.includes(beam));
    const masks = defs.match(/<mask /g);
    assert.ok(masks.length >= 1);
    assert.equal(defs.split(beam).length - 1, masks.length);
    assert.doesNotMatch(art, /-m0\)/);
    assert.match(art, /<path d="M3 [89]V7[^"]+"\/>/);
  }
  for (const muted of [false, true]) {
    const safe = render(library.safe, 24, muted);
    const tone = muted ? mutedStyle.duo : style.duo;
    assert.equal(safe.split('opacity="' + tone + '"').length, 2);
    assert.match(
      safe,
      /<g data-step="act-safe-2" opacity="0"><path d="M10 8V10" stroke-width="1.26"\/>/,
    );
  }
});
test("the projected arrow stays tangent through the angle wrap", () => {
  const arc = [
    ...cues["act-rotate-3d-2"].keys.matchAll(
      /([\d.]+)%\{d:path\("M[^"]+?A10 5.5 0 1 0 ([.\d]+) ([.\d]+)"/g,
    ),
  ];
  const head = [
    ...cues["act-rotate-3d-3"].keys.matchAll(
      /([\d.]+)%\{transform:translate\(([-.\d]+)px,([-.\d]+)px\) rotate\(([-.\d]+)deg\)/g,
    ),
  ];
  assert.equal(arc.length, 37);
  assert.equal(head.length, arc.length);
  for (const [i, [, t, x, y, angle]] of head.entries()) {
    assert.equal(arc[i][1], t);
    assert.ok(Math.abs(arc[i][2] - x - 17) < 0.001);
    assert.ok(Math.abs(arc[i][3] - y - 15.563) < 0.001);
    if (i) assert.ok(Math.abs(angle - head[i - 1][4]) < 20);
  }
});
test("both scissor handles and blades pivot together under the front mask", () => {
  const [defs, art] = render(library.scissors).split("</defs>");
  for (const step of ["act-scissors-1", "act-scissors-2"]) {
    assert.equal(cues[step].origin, "12px 9.256px");
    assert.equal(art.split(step).length, 3);
  }
  assert.equal(defs.split("act-scissors-2").length, 3);
});

test("the plane and its fold travel as a visible unit through the full send", () => {
  for (const name of ["send", "send-horizontal"]) {
    const svg = render(library[name]);
    const step = "act-" + name + "-1";
    const assembly = svg.split('<g data-step="' + step + '">')[1];
    assert.match(assembly, /<g mask=/);
    assert.match(assembly, /opacity="0.58"/);
    assert.equal((assembly.split('opacity="0"')[0].match(/<path /g) || []).length, 3);
    const keys = cues[step].keys;
    assert.doesNotMatch(keys, /opacity:|rotateX|rotateY/);
    const scales = [...keys.matchAll(/scale\(([\d.]+)\)/g)];
    assert.equal(scales.length, 4);
    for (const [, size] of scales) assert.ok(+size >= 0.5);
  }
});
test("share recipients keep their masks and connectors on the same branch", () => {
  const defs = render(library["share-2"]).split("</defs>")[0];
  for (const i of [1, 3]) {
    const step = "act-share-2-" + (i + 1);
    assert.ok(defs.includes('data-step="' + step + '"'));
    const lines = [
      ...cues["act-share-2-" + i].keys.matchAll(
        /([\d.]+)%\{d:path\("M[.\d]+ [.\d]+L([.\d]+) ([.\d]+)/g,
      ),
    ];
    const nodes = [
      ...cues[step].keys.matchAll(
        /([\d.]+)%\{transform:translate\(([-.\d]+)px,([-.\d]+)px\)/g,
      ),
    ];
    assert.equal(nodes.length, 6);
    assert.equal(lines.length, nodes.length);
    for (const [j, [, t, x, y]] of nodes.entries()) {
      const [, tick, u, v] = lines[j];
      assert.equal(t, tick);
      const radius = Math.hypot(
        17.9 + Number(x) - u,
        (i === 1 ? 5.7 : 18.3) + Number(y) - v,
      );
      assert.ok(Math.abs(radius - 2.6) < 0.002);
    }
  }
});
test("shield deflection closes both sides and keeps a vertical tangent at the shoulders", () => {
  const frames = [
    ...cues["act-shield-1"].keys.matchAll(
      /d:path\("M([\d.]+) .*?V12A([\d.]+) 10.25 0 0 1 ([\d.]+) 22A([\d.]+) 10.25 0 0 1 ([\d.]+) 12Z"\)/g,
    ),
  ];
  assert.equal(frames.length, 6);
  for (const [, x, r, tip, l, end] of frames) {
    assert.equal(x, end);
    assert.ok(Math.abs((8 * r) / 10.25 - (24 - x - tip)) < 0.001);
    assert.ok(Math.abs((8 * l) / 10.25 - (tip - x)) < 0.001);
  }
});

test("the nib follows the signed curve at the same speed as its stroke", () => {
  const svg = render(library.signature);
  const curve = svg.match(/<path d="(M3.2 15.3[^"]+)"/)[1];
  const nib = cues["act-signature-2"].keys;
  assert.ok(nib.includes('offset-path:path("' + curve + '")'));
  const pen = cues["act-signature-1"].keys;
  const ease = pen.match(/animation-timing-function:([^}]+)/)[1];
  assert.ok(nib.includes("animation-timing-function:" + ease));
  assert.match(
    nib,
    /16%\{opacity:1;offset-distance:0%.*73%\{opacity:1;offset-distance:100%/,
  );
  assert.match(pen, /16%\{opacity:1;stroke-dashoffset:1;.*73%\{stroke-dashoffset:0/);
});
test("slider rails terminate inside the moving knobs in both orientations", () => {
  for (const vertical of [true, false]) {
    const name = vertical ? "sliders-vertical" : "sliders";
    const defs = render(library[name]).split("</defs>")[0];
    for (const j of [0, 1]) {
      const id = "act-" + name + "-" + (2 * j + 1);
      const knobs = [
        ...cues[id].keys.matchAll(/(\d+)%\{transform:translate[XY]\(([-.\d]+)px\)/g),
      ];
      const rails = [
        ...cues["act-" + name + "-" + (2 * j + 2)].keys.matchAll(
          /(\d+)%\{d:path\("M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)/g,
        ),
      ];
      assert.equal(knobs.length, 7);
      assert.equal(rails.length, knobs.length);
      assert.ok(defs.includes('data-step="' + id + '"'));
      const low = (j === 0) === vertical;
      for (const [k, [, t, v]] of knobs.entries()) {
        const [, tick, x, y, u, w] = rails[k];
        const [a, b] = vertical ? [+y, +w] : [+x, +u];
        assert.equal(t, tick);
        assert.equal(low ? a : b, (low ? 7.5 : 16.5) + Number(v));
        assert.equal(low ? b : a, low ? 21 : 3);
        assert.ok(b - a >= 8);
      }
    }
  }
});
test("shuffle reveals the crossing using the length of the shaft alone", () => {
  const [defs, art] = render(library.shuffle).split("</defs>");
  const path = art.match(/<path d="(M2.5 18[^"]+)"/)[1];
  assert.ok(defs.includes('d="' + path + '"'));
  assert.doesNotMatch(defs, /M17.5 3L20.5/);
  assert.equal(defs.split('data-step="act-shuffle-3"').length, 2);
  assert.match(defs, /pathLength="1"/);
});
test("the smart lock turns the masks for all five cutouts about the hub", () => {
  const defs = render(library["smart-lock"]).split("</defs>")[0];
  assert.equal(defs.split('data-step="act-smart-lock-5"').length - 1, 5);
  assert.equal(cues["act-smart-lock-5"].origin, "13.5px 16px");
});

test("square pen marks follow the nib up to the lift", () => {
  const [defs, art] = render(library["square-pen"]).split("</defs>");
  assert.equal(defs.split("act-square-pen-1").length - 1, 2);
  assert.equal(art.split("act-square-pen-1").length - 1, 2);
  const pencil = cues["act-square-pen-1"];
  assert.equal(pencil.origin, "8.891px 15.109px");
  const nib = [
    ...pencil.keys.matchAll(/(\d+)%\{transform:translate\(([-.\d]+)px,([-.\d]+)px\)/g),
  ];
  const trace = [
    ...cues["act-square-pen-2"].keys.matchAll(/(\d+)%\{d:path\("([^"]+)"\)/g),
  ];
  assert.equal(nib.length, 9);
  assert.equal(trace.length, nib.length);
  for (const [i, [, t, x, y]] of nib.entries()) {
    const [, tick, d] = trace[i];
    assert.equal(t, tick);
    if (+t >= 24 && +t <= 58) {
      const [, u, v] = d.match(/L([\d.]+) ([\d.]+)$/);
      assert.ok(Math.abs(u - 8.891 - x) < 0.001 && Math.abs(v - 15.109 - y) < 0.001);
    }
  }
});
test("both split arrows retain their line weight at full contraction", () => {
  for (const j of [1, 3]) {
    const read = (i) =>
      [
        ...cues["act-split-" + i].keys.matchAll(
          /(\d+)%\{d:path\("M[\d.]+ [\d.]+L([\d.]+) ([\d.]+)/g,
        ),
      ].map((m) => m.slice(1).map(Number));
    const shafts = read(j);
    assert.equal(shafts.length, 6);
    assert.deepEqual(read(j + 1), shafts);
  }
});
test("the boolean cutout meets its rim and union keeps a closed outline", () => {
  const frames = (id) => [
    ...cues["act-squares-" + id].keys.matchAll(/(\d+)%\{d:path\("([^"]+)"\)/g),
  ];
  const outer = frames("exclude-1"),
    inner = frames("exclude-2");
  assert.equal(inner.length, 6);
  for (const [i, [, t, d]] of inner.entries()) {
    const [, tick, rim] = outer[i];
    assert.equal(t, tick);
    const [, x, y] = d.match(/^M([\d.]+) ([\d.]+)/);
    assert.ok(rim.includes("L" + x + " " + y + "L"));
    assert.ok(rim.includes("L" + y + " " + x + "L"));
  }
  const union = frames("unite-1");
  assert.equal(union.length, 6);
  for (const [, , d] of union) {
    assert.ok(d.endsWith("Z"));
    assert.deepEqual(d.match(/[A-Z]/g), union[0][2].match(/[A-Z]/g));
  }
});
test("a spline dragged by the pointer passes through its tip", () => {
  const curve = [
    ...cues["act-spline-pointer-1"].keys.matchAll(
      /(\d+)%\{d:path\("M3 21C([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+) 21 3/g,
    ),
  ];
  const drag = [
    ...cues["act-spline-pointer-2"].keys.matchAll(
      /(\d+)%\{transform:translate\(([-.\d]+)px,([-.\d]+)px\)/g,
    ),
  ];
  assert.equal(curve.length, 6);
  assert.equal(drag.length, 6);
  for (const [i, [, t, x, y]] of drag.entries()) {
    if (t === "0" || t === "100") continue;
    const [, tick, a, b, c, d] = curve[i];
    assert.equal(t, tick);
    assert.ok(Math.abs((24 + 3 * a + 3 * c) / 8 - 13.647 - x) < 0.001);
    assert.ok(Math.abs((24 + 3 * b + 3 * d) / 8 - 13.647 - y) < 0.001);
  }
});

test("a folding swatch keeps the middle leaf and its mask on the same hinge", () => {
  const [defs, art] = render(library["swatch-book"]).split("</defs>");
  for (const layer of [defs, art]) {
    assert.match(layer, /data-step="act-swatch-book-2"/);
    assert.match(layer, /transform="rotate\(45 7 17\)"/);
  }
  assert.match(art, /transform="rotate\(90 7 17\)"/);
  for (const i of [1, 2]) assert.equal(cues["act-swatch-book-" + i].origin, "7px 17px");
});
test("sunrise and sunset keep both arc endpoints on the horizon", () => {
  for (const name of ["sunrise", "sunset", "sun-horizon"]) {
    const samples = [
      ...cues["act-" + name + "-1"].keys.matchAll(
        /M([\d.]+) (\d+)A4.1 4.1 0 0 1 12 ([\d.]+)A4.1 4.1 0 0 1 ([\d.]+) (\d+)/g,
      ),
    ];
    assert.ok(samples.length >= 6);
    for (const [, x, y, top, z, base] of samples) {
      assert.equal(y, base);
      assert.equal(+y, name === "sun-horizon" ? 17 : 18);
      assert.ok(Math.abs(+x + +z - 24) < 0.001);
      assert.ok(Math.abs(Math.hypot(x - 12, +top + 4.1 - y) - 4.1) < 0.001);
    }
  }
});
test("the rails and the train window mask follow the two wheel positions", () => {
  for (const name of ["subway", "train", "tram"]) {
    const key = "act-" + name + "-";
    const [defs] = render(library[name]).split("</defs>");
    assert.equal(defs.split('data-step="' + key + '1"').length - 1, 2);
    const train = [
      ...cues[key + "1"].keys.matchAll(
        /(\d+)%\{transform:(?:translateX\(([-.\d]+)px\) )?translateY\(([-.\d]+)px\) scale\(([\d.]+)\)/g,
      ),
    ];
    const rails = [
      ...cues[key + "2"].keys.matchAll(
        /(\d+)%\{d:path\("M([\d.]+) ([\d.]+)L6 22M([\d.]+) ([\d.]+)L18 22/g,
      ),
    ];
    assert.equal(train.length, name === "train" ? 8 : 7);
    assert.equal(train.length, rails.length);
    for (const [i, [, t, x = "0", y, k]] of train.entries()) {
      const [, tick, left, a, right, b] = rails[i];
      assert.equal(t, tick);
      assert.equal(a, b);
      assert.ok(Math.abs(a - 19 - y) < 0.001);
      assert.ok(
        Math.abs(12 + Number(x) - left - 4 * k) < 0.001 &&
          Math.abs(right - 12 - x - 4 * k) < 0.001,
      );
    }
  }
});
test("the stethoscope bell remains connected throughout the heartbeat", () => {
  const hose = [
    ...cues["act-stethoscope-1"].keys.matchAll(/(\d+)%\{d:path\("[^"]+V([\d.]+)"/g),
  ];
  const bell = [
    ...cues["act-stethoscope-2"].keys.matchAll(
      /(\d+)%\{transform:translateY\(([-.\d]+)px\)/g,
    ),
  ];
  assert.equal(hose.length, 8);
  assert.equal(hose.length, bell.length);
  for (const [i, [, t, y]] of hose.entries()) {
    const [, tick, q] = bell[i];
    assert.equal(t, tick);
    assert.ok(Math.abs(y - 13.5 - q) < 0.001);
  }
});
test("the street lamp reveals its rays without overriding the secondary ink", () => {
  const svg = render(library["street-lamp"]);
  assert.match(
    svg,
    /<g data-step="act-street-lamp-1" opacity="0"><g opacity="0.58"><path [^>]*data-step="act-street-lamp-2"/,
  );
  assert.match(cues["act-street-lamp-1"].keys, /opacity:1/);
});

test("the input field is closed beneath every position of the caret", () => {
  const [defs, art] = render(library["text-cursor-input"]).split("</defs>");
  for (const group of [defs, art])
    assert.match(group, /data-step="act-text-cursor-input-1"/);
  assert.match(art, /<path d="M5.15 8L[^M"]+5.15 8Z"/);
});
test("the rear ticket is complete when the front ticket moves", () => {
  const [defs, art] = render(library.tickets).split("</defs>");
  const outlines = [...art.matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(outlines.length, 2);
  assert.equal(outlines[0], outlines[1]);
  assert.ok(outlines[0].endsWith("Z") && defs.includes(outlines[0]));
  for (const group of [defs, art]) assert.match(group, /data-step="act-tickets-2"/);
});
test("the liquid line stays inside each test tube as the glass tips", () => {
  for (const name of ["test-tube", "test-tube-diagonal"]) {
    const [defs, art] = render(library[name]).split("</defs>");
    assert.ok(defs.includes('id="sb-' + name + '-c2-0"'));
    assert.ok(art.includes('data-step="act-' + name + '-1"'));
    assert.ok(
      art.includes('d="M8 14L16 14" opacity="0.58" data-step="act-' + name + '-2"'),
    );
    const samples = [
      ...cues["act-" + name + "-2"].keys.matchAll(
        /(\d+)%\{d:path\("M8 ([\d.]+)L16 ([\d.]+)"\)/g,
      ),
    ];
    assert.equal(samples.length, 7);
    for (const [, t, y, z] of samples) {
      assert.ok(+y > 3 && +y < 18 && +z > 3 && +z < 18);
      if (t === "0" || t === "100") assert.equal(y + ":" + z, "14:14");
    }
  }
});
test("crossing dividers and snowflake tips share their ink through motion", () => {
  for (const name of ["table", "thermometer-snowflake", "target-arrow"]) {
    for (const muted of [false, true]) {
      const art = render(library[name], 16, muted).split("</defs>").at(-1);
      assert.equal(art.split('opacity="' + (muted ? "0.8" : "0.58") + '"').length - 1, 1);
      assert.ok(art.includes('<g opacity="' + (muted ? "0.8" : "0.58") + '">'));
      assert.doesNotMatch(art, /stroke-opacity=|fill-opacity=/);
    }
  }
});

test("driving keeps the vehicle in view for the whole journey", () => {
  const fallback = motionCSS().match(/@keyframes sb-motion-drive\{[^\n]+/)[0];
  assert.doesNotMatch(fallback, /opacity/);
  for (const name of ["tractor", "trailer", "truck", "truck-front"]) {
    const first = cues["act-" + name + "-" + (name === "trailer" ? 2 : 1)];
    assert.match(first.keys, /translate/);
    assert.doesNotMatch(first.keys, /opacity/);
  }
});
test("a sleeper only wraps when hidden and stays seven units from its neighbours", () => {
  const rows = [1, 2, 3].map((i) =>
    [
      ...cues["act-train-track-" + i].keys.matchAll(
        /(\d+)%\{opacity:(\d);transform:translateY\(([-.\d]+)px\)/g,
      ),
    ].map(([, t, a, y]) => ({ t, alpha: +a, y: +y + 5 + 7 * (i - 1) })),
  );
  assert.ok(rows[0].length > 10);
  for (const [j, frame] of rows[0].entries()) {
    const group = rows.map((r) => r[j]);
    assert.ok(group.every((r) => r.t === frame.t));
    const [a, b, c] = group.map((r) => r.y).sort((x, y) => x - y);
    assert.equal(b - a, 7);
    assert.equal(c - b, 7);
    if (j)
      for (const row of rows)
        if (row[j - 1].y > row[j].y) assert.equal(row[j - 1].alpha + row[j].alpha, 0);
  }
});
test("the trend heads stay registered to the endpoint of the graph", () => {
  for (const name of ["trending-up", "trending-down"]) {
    const frames = (i) => [
      ...cues["act-" + name + "-" + i].keys.matchAll(/(\d+)%\{d:path\("([^"]+)"/g),
    ];
    const shafts = frames(1),
      heads = frames(2);
    assert.equal(shafts.length, 6);
    assert.equal(shafts.length, heads.length);
    for (const [j, [, t, d]] of shafts.entries()) {
      const [, tick, head] = heads[j];
      assert.equal(t, tick);
      assert.equal(d.split("L").at(-1), head.split("L")[1]);
    }
  }
});

test("a dragged vector handle follows the corresponding corner at every keyframe", () => {
  for (const name of ["vector-square", "vector-polygon"]) {
    const edges = [
      ...cues["act-" + name + "-1"].keys.matchAll(/(\d+)%\{d:path\("([^"]+)"\)/g),
    ].map(([, t, d]) => [
      t,
      [...d.matchAll(/[ML]([\d.]+) ([\d.]+)/g)].map((m) => m.slice(1).map(Number)),
    ]);
    assert.equal(edges.length, 6);
    const base = edges[0][1];
    assert.equal(base.length, name === "vector-square" ? 4 : 5);
    for (const [i, [x, y]] of base.entries()) {
      const frames = [
        ...cues["act-" + name + "-" + (i + 2)].keys.matchAll(
          /(\d+)%\{transform:translate\(([-.\d]+)px,([-.\d]+)px\)/g,
        ),
      ];
      assert.equal(frames.length, edges.length);
      for (const [j, [, t, dx, dy]] of frames.entries()) {
        assert.equal(t, edges[j][0]);
        assert.deepEqual([x + Number(dx), y + Number(dy)], edges[j][1][i]);
      }
    }
  }
});
test("the uncovered fork retains a continuous bowl and the knife masks move together", () => {
  const [defs, art] = render(library["utensils-crossed"]).split("</defs>");
  assert.match(art, /L9.751 8.252A[^M"]+14.998 13.499L20.619 7.878/);
  for (const layer of [defs, art])
    assert.equal(layer.split("act-utensils-crossed-2").length - 1, 2);
});
test("the upload arrow tip coincides with its shaft as it accelerates", () => {
  const frames = (i) => [
    ...cues["act-upload-" + i].keys.matchAll(/(\d+)%\{d:path\("([^"]+)"\)/g),
  ];
  const shaft = frames(1),
    head = frames(2);
  assert.equal(shaft.length, 7);
  assert.equal(head.length, shaft.length);
  for (const [i, [, t, d]] of shaft.entries()) {
    assert.equal(t, head[i][1]);
    assert.equal(d.split("L")[1], head[i][2].split("L")[1]);
  }
});
test("the recorder indicators are hidden at rest and appear inside a camera", () => {
  for (const name of ["video", "video-call"]) {
    const id = "act-" + name + "-1";
    const art = render(library[name]).split("</defs>").at(-1);
    assert.ok(art.includes('data-step="' + id + '" opacity="0"'));
    assert.ok(cues[id].keys.includes("opacity:1"));
  }
});

test("the yo-yo cord meets the tangent of the rim through both throws", () => {
  const wheel = [
    ...cues["act-yo-yo-1"].keys.matchAll(
      /(\d+)%\{transform:translate\(([-.\d]+)px,([-.\d]+)px\) scale\(([\d.]+)\)/g,
    ),
  ];
  const cord = [
    ...cues["act-yo-yo-2"].keys.matchAll(/(\d+)%\{d:path\("M([\d.]+) ([\d.]+)L14 2/g),
  ];
  assert.equal(wheel.length, 8);
  assert.equal(cord.length, wheel.length);
  for (const [i, [, t, dx, dy, k]] of wheel.entries()) {
    const [, tick, x, y] = cord[i].map(Number);
    assert.equal(+t, tick);
    const u = x - (7.5 + Number(dx)),
      v = y - (9 + Number(dy));
    assert.ok(Math.abs(Math.hypot(u, v) - k * 5) < 0.001);
    assert.ok(Math.abs((14 - x) * u + (2 - y) * v) < 0.012);
  }
});
test("the wristwatch turns both hands about a single pin at a 12 to 1 ratio", () => {
  const frames = (i) => {
    const { origin, keys } = cues["act-wristwatch-" + i];
    assert.equal(origin, "12px 12px");
    return [...keys.matchAll(/(\d+)%\{transform:rotate\(([-.\d]+)deg\)/g)];
  };
  const minute = frames(1),
    hour = frames(2);
  assert.equal(minute.length, 7);
  assert.equal(hour.length, minute.length);
  for (const [i, [, t, a]] of minute.entries()) {
    assert.equal(t, hour[i][1]);
    assert.ok(Math.abs(a - 12 * hour[i][2]) < 1e-6);
  }
});

test("zoom handles terminate on the lens through both focus pulls", () => {
  for (const name of ["zoom-in", "zoom-out"]) {
    const frames = (i) => [
      ...cues[`act-${name}-${i}`].keys.matchAll(/(\d+)%\{d:path\("([^"]+)"/g),
    ];
    const rim = frames(2),
      handle = frames(3);
    assert.equal(rim.length, 6);
    assert.equal(handle.length, rim.length);
    for (const [i, [, t, d]] of rim.entries()) {
      const r = Number(d.match(/A([\d.]+)/)[1]);
      const [, tick, grip] = handle[i];
      assert.equal(t, tick);
      const [, x, y] = grip.match(/M([\d.]+) ([\d.]+)L21 21/);
      assert.ok(Math.abs(Math.hypot(x - 11, y - 11) - r) < 0.001);
    }
  }
});
test("the cable car suspension follows the incline even when it swings", () => {
  const { keys, origin } = cues["act-aerial-lift-1"];
  assert.equal(origin, "12px 4px");
  const track = [...keys.matchAll(/translate\(([-.\d]+)px,([-.\d]+)px\) rotate\(/g)];
  assert.equal(track.length, 9);
  for (const [, x, y] of track) assert.equal(Number(x), -8 * y || 0);
});
test("all alignment variants keep the outer frame still and the lanes apart", () => {
  const names = [...actions.keys()].filter((n) => n.startsWith("align-box-"));
  assert.equal(names.length, 18);
  for (const name of names) {
    const art = render(library[name]);
    const paths = [...art.matchAll(/<path [^>]+/g)].map(([p]) => p);
    assert.equal(paths.length, 4);
    assert.doesNotMatch(
      paths.find((p) => p.includes("a2 2")),
      /data-step/,
    );
    const lanes = [];
    for (const i of [1, 2, 3]) {
      const poses = [
        ...cues[`act-${name}-${i}`].keys.matchAll(
          /d:path\("M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)"/g,
        ),
      ].map((m) => m.slice(1).map(Number));
      assert.equal(poses.length, 6);
      assert.deepEqual(poses.at(-1), poses[0]);
      const vertical = /^align-box-(top|bottom)-/.test(name);
      const lane = vertical ? 0 : 1;
      for (const pose of poses) {
        assert.ok(
          pose.every((x) => x >= 6 && x <= 18),
          name,
        );
        assert.equal(pose[lane], pose[lane + 2]);
        assert.ok(Math.abs(pose[3 - lane] - pose[1 - lane] - [2, 6, 4][i - 1]) < 1e-6);
      }
      lanes.push(poses.map((p) => p[lane]));
    }
    for (let j = 0; j < lanes[0].length; j++) {
      for (let i = 1; i < 3; i++)
        assert.ok(Math.abs(lanes[i][j] - lanes[i - 1][j]) >= 2.5, name);
    }
  }
});

test("letter guides are one paint pass and waiting strokes have no exposed caps", () => {
  const names = Object.values(library).filter(
    (e) => e.source === "tabler" && (e.name === "abc" || e.name.startsWith("alphabet-")),
  );
  assert.equal(names.length, 16);
  for (const entry of names) {
    const paths = [...render(entry).matchAll(/<path d="([^"]+)"([^>]+)\/>/g)];
    const [, model, attrs] = paths.pop();
    assert.match(attrs, /opacity="0"/);
    assert.equal(model, paths.map((p) => p[1]).join(""), entry.name);
    for (const [, , attrs] of paths) {
      const { keys } = cues[attrs.match(/data-step="([^"]+)"/)[1]];
      const offset = Number(keys.match(/10%,\d+%\{stroke-dashoffset:([-.\d]+)/)[1]);
      // The entire normalized interval must be inside the unpainted half.
      const phase = (offset + 2.52) % 2.52;
      assert.ok(phase > 1.26 && phase + 1 < 2.52, entry.name);
    }
  }
  const starts = [3, 4, 5, 6].map((i) =>
    Number(cues["act-alphabet-chinese-" + i].keys.match(/10%,(\d+)%/)[1]),
  );
  assert.deepEqual(starts, [13, 25, 50, 66]);
});
test("fitting content preserves the connection between each head and its shaft", () => {
  for (const side of ["up", "down", "left", "right", "width", "height", "content"]) {
    const frames = (i) => [
      ...cues[`act-arrow-autofit-${side}-${i}`].keys.matchAll(
        /(\d+)%\{d:path\("([^"]+)"/g,
      ),
    ];
    for (const index of ["height", "width", "content"].includes(side) ? [2, 4] : [2]) {
      const shaft = frames(index),
        head = frames(index + 1);
      assert.equal(shaft.length, 8);
      assert.equal(head.length, shaft.length);
      for (const [i, [, t, d]] of shaft.entries()) {
        assert.equal(head[i][1], t);
        assert.equal(head[i][2].split("L")[1], d.split("L")[1]);
      }
    }
  }
});

test("a route uses a single guide and the pen tracks its dash on every bend", () => {
  const names = [
    "bounce",
    "guide",
    "capsule",
    "curve-left",
    "curve-right",
    "bear-left",
    "bear-right",
    "elbow-left",
    "elbow-right",
  ];
  for (const name of names) {
    const cue = (i) => cues[`act-arrow-${name}-${i}`].keys;
    const trace = [
      ...cue(1).matchAll(
        /(\d+)%\{stroke-dashoffset:([-.\d]+);opacity:1;animation-timing-function:([^}]+)/g,
      ),
    ];
    const dot = [
      ...cue(2).matchAll(
        /(\d+)%\{offset-distance:([\d.]+)%;opacity:1;animation-timing-function:([^}]+)/g,
      ),
    ];
    assert.ok(trace.length >= 3);
    assert.equal(dot.length, trace.length);
    const reverse = Number(trace[0][2]) < 0;
    for (const [i, [, t, d, ease]] of trace.entries()) {
      assert.equal(t, dot[i][1]);
      assert.equal(ease, dot[i][3]);
      assert.ok(Math.abs(Number(dot[i][2]) / 100 - (reverse ? -d : 1 - d)) < 0.0001);
    }
    const svg = render(library["arrow-" + name]);
    const model = svg.match(/<path d="([^"]+)" opacity="0"/)[1];
    assert.equal(model.split("M").length, 3);
    assert.ok(model.startsWith(cue(2).match(/offset-path:path\("([^"]+)"/)[1]));
  }
  assert.match(cues["act-arrow-bounce-2"].keys, /43%\{offset-distance:50\.95%/);
  assert.match(cues["act-arrow-bounce-5"].keys, /43%\{transform:scaleX/);
});
test("fork tips share the shaft endpoint and leave clearance around the stem", () => {
  for (const triple of [false, true]) {
    const frames = (i) => [
      ...cues[`act-arrow-fork${triple ? "-triple" : ""}-${i}`].keys.matchAll(
        /(\d+)%\{d:path\("M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)/g,
      ),
    ];
    for (const [shaft, head] of triple
      ? [
          [3, 4],
          [5, 6],
        ]
      : [
          [1, 2],
          [3, 4],
        ]) {
      const branch = frames(shaft),
        chevron = frames(head);
      assert.ok(branch.length >= 7);
      assert.equal(branch.length, chevron.length);
      for (const [i, [, t, x, y]] of branch.entries()) {
        const [, tick, end, , u, v] = chevron[i];
        assert.deepEqual([t, x, y], [tick, u, v]);
        assert.ok(Math.abs(12 - end) > 1.9);
      }
    }
  }
});

test("all seven rotary paths enter on the rim and track the correct exit", () => {
  for (const kind of [
    "first-left",
    "first-right",
    "left",
    "right",
    "last-left",
    "last-right",
    "straight",
  ]) {
    const name = "arrow-rotary-" + kind;
    const svg = render(library[name]);
    const [, route] = cues[`act-${name}-4`].keys.match(/offset-path:path\("([^"]+)"/);
    const [, cx, , y, sweep, x, v, ex, ey] = route
      .match(
        /^M([\d.]+) ([\d.]+)V([\d.]+)A3 3 0 0 (\d) ([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)$/,
      )
      .map(Number);
    assert.ok(Math.abs(Math.hypot(x - cx, v - (y - 3)) - 3) < 0.001);
    assert.equal(sweep, kind.endsWith("right") ? 0 : 1);
    assert.ok(svg.includes('d="' + route + '" opacity="0"'));
    assert.equal(cues[`act-${name}-2`].origin, `${ex}px ${ey}px`);
    const line = cues[`act-${name}-3`].keys;
    const length = Number(line.match(/stroke-dasharray:([\d.]+)/)[1]);
    const positions = [
      ...cues[`act-${name}-4`].keys.matchAll(
        /(\d+)%\{offset-distance:([\d.]+)%;opacity:1;/g,
      ),
    ];
    assert.equal(positions.length, 4);
    for (const [, t, p] of positions) {
      const dash = Number(line.split(t + "%{stroke-dashoffset:")[1].split(";")[0]);
      assert.ok(Math.abs(length * (1 - p / 100) - dash) < 0.001);
    }
  }
});
test("the moving circle retains an air gap through acceleration and braking", () => {
  for (const side of ["down", "up", "left", "right"]) {
    const cue = (i) => cues[`act-arrow-move-${side}-${i}`].keys;
    const shaft = [...cue(1).matchAll(/(\d+)%\{d:path\("M([\d.]+) ([\d.]+)L/g)];
    const marker = [
      ...cue(3).matchAll(/(\d+)%\{transform:translate\(([-.\d]+)px,([-.\d]+)px\)/g),
    ];
    assert.equal(marker.length, 8);
    assert.equal(shaft.length, marker.length);
    for (const [i, [, t, x, y]] of shaft.entries()) {
      const [, tick, dx, dy] = marker[i];
      assert.equal(t, tick);
      const cx = side === "right" ? 5 : side === "left" ? 19 : 12;
      const cy = side === "down" ? 5 : side === "up" ? 19 : 12;
      assert.ok(Math.hypot(x - dx - cx, y - dy - cy) >= 5.5, side);
    }
  }
});

test("both arms of a join or split terminate at the same moving junction", () => {
  for (const kind of ["join", "split"]) {
    const frames = (i) => [
      ...cues[`act-arrows-${kind}-${i}`].keys.matchAll(
        /(\d+)%\{d:path\("M([\d.]+) ([\d.]+)H[\d.]+L([\d.]+) 12/g,
      ),
    ];
    const primary = frames(1),
      secondary = frames(2);
    assert.equal(primary.length, 6);
    assert.equal(secondary.length, primary.length);
    for (const [i, [, t, , y, u]] of primary.entries()) {
      const [, tick, , v, x] = secondary[i];
      assert.deepEqual([t, u], [tick, x]);
      assert.ok(Math.abs(+y + +v - 24) < 0.001);
      if (kind === "split") assert.ok(Math.abs(y - v) - 6 > 3.5);
    }
  }
});
test("opposing arrows pass with space between the inner vanes", () => {
  const positions = (i) =>
    [
      ...cues[`act-arrows-diff-${i}`].keys.matchAll(
        /(\d+)%\{d:path\("M([\d.]+) ([\d.]+)H/g,
      ),
    ].map((m) => m.slice(1).map(Number));
  const bottom = positions(1),
    top = positions(3);
  assert.equal(bottom.length, 8);
  assert.equal(top.length, 8);
  for (let i = 1; i < 8; i++) {
    assert.equal(bottom[i][0], top[i][0]);
    for (let k = 0; k <= 32; k++) {
      const lerp = (pts, j) => pts[i - 1][j] + ((pts[i][j] - pts[i - 1][j]) * k) / 32;
      const dx = lerp(bottom, 1) - lerp(top, 1);
      const dy = lerp(bottom, 2) - lerp(top, 2);
      // Points on the two inner vanes differ by (dx+t,dy-t) for t in [0,8].
      const t = Math.max(0, Math.min(8, (dy - dx) / 2));
      assert.ok(Math.hypot(dx + t, dy - t) > 2.5);
    }
  }
});

test("sort folds both vanes before passing the opposite arrow", () => {
  const wing = (i) =>
    [
      ...cues["act-arrows-sort-" + i].keys.matchAll(
        /(\d+)%\{d:path\("M([\d.]+) ([\d.]+)L[\d.]+ [\d.]+L([\d.]+) ([\d.]+)M/g,
      ),
    ].map((m) => m.slice(1).map(Number));
  const left = wing(1),
    right = wing(2);
  assert.equal(left.length, 7);
  assert.equal(right.length, left.length);
  for (let i = 1; i < left.length; i++) {
    assert.equal(left[i][0], right[i][0]);
    for (let k = 0; k <= 32; k++) {
      const lerp = (a, j) => a[i - 1][j] + ((a[i][j] - a[i - 1][j]) * k) / 32;
      const dx = lerp(right, 1) - lerp(left, 3);
      const dy = lerp(right, 2) - lerp(left, 4);
      assert.ok(Math.hypot(dx, dy) > 3.5);
    }
  }
});

test("the ball seams share their shell's spin and no bounce sinks through the floor", () => {
  for (const kind of [
    "basketball",
    "football",
    "tennis",
    "volleyball",
    "baseball",
    "bowling",
  ]) {
    const name = "ball-" + kind;
    const poses = [
      ...cues["act-" + name + (kind === "bowling" ? "-2" : "-1")].keys.matchAll(
        /translate\(([-.\d]+)px,([-.\d]+)px\) scale\(([\d.]+)(?:,([\d.]+))?\)/g,
      ),
    ];
    assert.ok(poses.length >= 7);
    for (const [, x, y, w, k = w] of poses) {
      assert.ok(Math.abs(x) + 10.042 * w <= 12, name);
      assert.ok(12 + Number(y) + 9 * k <= 21.001, name);
      assert.ok(12 + Number(y) - 10.042 * k >= 0, name);
    }
    if (kind !== "bowling") {
      const paths = [...render(library[name]).matchAll(/<path [^>]+/g)];
      for (const [path] of paths)
        assert.ok(path.includes('data-step="act-' + name + '-2"'));
    }
  }
});
test("the gear lever masks the track throughout its travel", () => {
  const [defs, body] = render(library["automatic-gearbox"]).split("</defs>");
  assert.match(defs, /data-step="act-automatic-gearbox-1"><circle cx="5" cy="5" r="2"/);
  assert.match(body, /data-step="act-automatic-gearbox-1"/);
  assert.match(body, /mask="url\(#sb-automatic-gearbox-lever\)"/);
});
test("the scoop's rotating pin never leaves the backhoe arm", () => {
  const frames = [
    ...cues["act-backhoe-2"].keys.matchAll(/(\d+)%\{d:path\("M([\d.]+) ([\d.]+)L/g),
  ];
  const { keys, origin } = cues["act-backhoe-3"];
  assert.equal(origin, "21.12px 9.88px");
  const pin = [
    ...keys.matchAll(/(\d+)%\{transform:translate\(([-.\d]+)px,([-.\d]+)px\) rotate/g),
  ];
  assert.equal(pin.length, frames.length);
  assert.equal(pin.length, 8);
  for (const [i, [, t, x, y]] of frames.entries()) {
    const [, tick, dx, dy] = pin[i];
    assert.equal(t, tick);
    assert.ok(Math.hypot(x - dx - 21.12, y - dy - 9.88) < 0.001);
  }
});

test("the bike pedals complete two revolutions without stretching either leg segment", () => {
  const poses = [
    ...cues["act-bike-1"].keys.matchAll(
      /(\d+)%\{d:path\("M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)L9 ([\d.]+)L14 ([\d.]+)L16 11H19/g,
    ),
  ];
  assert.equal(poses.length, 17);
  for (const [i, m] of poses.entries()) {
    const [, x, y, u, v, h, s] = m.slice(1).map(Number);
    assert.ok(Math.abs(x - 12 + 2 * Math.sin((i * Math.PI) / 4)) < 0.001);
    assert.ok(Math.abs(y - 17 - 2 * Math.cos((i * Math.PI) / 4)) < 0.001);
    assert.ok(Math.abs(Math.hypot(x - u, y - v) - 4) < 0.002);
    assert.ok(Math.abs(Math.hypot(9 - u, h - v) - Math.sqrt(18)) < 0.002);
    assert.ok(Math.abs(h - s - 4) < 0.001);
  }
});
test("tree branches stay on their node rims through each rebalance", () => {
  const keys = (i) => cues["act-binary-tree-" + i].keys;
  const nodes = [
    [4, 20],
    [14, 4],
    [14, 20],
    [9, 12],
    [19, 12],
  ].map(
    ([x, y], i) =>
      new Map(
        [...keys(i + 1).matchAll(/(\d+)%\{transform:translateX\(([-.\d]+)px/g)].map(
          ([, t, d]) => [t, [x + Number(d), y]],
        ),
      ),
  );
  for (const [i, pair] of [
    [0, 3],
    [3, 1],
    [3, 2],
    [1, 4],
  ].entries()) {
    const poses = [
      ...keys(i + 6).matchAll(/(\d+)%\{d:path\("M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)/g),
    ];
    assert.equal(poses.length, 7);
    for (const [, t, ...p] of poses)
      for (const [j, k] of pair.entries()) {
        const [x, y] = nodes[k].get(t);
        assert.ok(Math.abs(Math.hypot(p[j * 2] - x, p[j * 2 + 1] - y) - 2) < 0.001);
      }
  }
});
test("bookmark transfer arrows keep the shaft and chevron together", () => {
  for (const [name, rest] of [
    ["up", 16],
    ["down", 22],
  ]) {
    const keys = (i) => cues["act-bookmark-" + name + "-" + i].keys;
    const tip = [...keys(2).matchAll(/(\d+)%\{d:path\("M19 [\d.]+V([\d.]+)/g)];
    const wing = [...keys(3).matchAll(/(\d+)%\{transform:translateY\(([-.\d]+)px/g)];
    assert.ok(tip.length >= 6);
    assert.equal(tip.length, wing.length);
    for (const [i, [, t, y]] of tip.entries()) {
      assert.equal(t, wing[i][1]);
      assert.ok(Math.abs(y - wing[i][2] - rest) < 0.001);
    }
  }
});

test("bounce trajectories are masked by the moving ball in both directions", () => {
  for (const side of ["left", "right"]) {
    const name = "bounce-" + side;
    const [defs, body] = render(library[name]).split("</defs>");
    const motion = 'data-step="act-' + name + '-1"';
    assert.ok(defs.includes(motion + "><circle"));
    assert.ok(body.includes(motion));
    assert.ok(body.includes('mask="url(#sb-' + name + '-ball)"'));
    assert.doesNotMatch(cues["act-" + name + "-2"].keys, /stroke-dashoffset/);
  }
});
test("box seams share projected corners and switch sides at the silhouette", () => {
  const paths = [1, 2, 3, 4].map((i) =>
    [
      ...cues["act-box-" + i].keys.matchAll(
        /([\d.]+)%\{d:path\("M([^"]+)"\);animation-timing-function:([^}]+)/g,
      ),
    ].map(([, t, d, e]) => [t, d.split("L"), e]),
  );
  assert.equal(paths[0].length, 17);
  let swaps = 0;
  for (const [i, [t, p, e]] of paths[0].entries()) {
    assert.equal(p[0], p[6]);
    for (const [k, j] of [
      [1, 1],
      [2, 3],
      [3, 5],
    ]) {
      const [time, [start, end], ease] = paths[k][i];
      assert.equal(time, t);
      assert.equal(ease, e);
      assert.equal(start, paths[1][i][1][0]);
      assert.equal(end, p[j]);
    }
    if (e === "step-end") {
      swaps++;
      const x = (j) => paths[2][j][1][0].split(" ")[0];
      assert.equal(x(i), p[1].split(" ")[0]);
      assert.equal(x(i + 1), paths[0][i + 1][1][5].split(" ")[0]);
    }
  }
  assert.equal(swaps, 2);
});
test("liquid touches both straight bottle walls below the shoulders while tilting", () => {
  const poses = [
    ...cues["act-bottle-2"].keys.matchAll(/M7 ([\d.]+)C[^"]+ 17 ([\d.]+)"/g),
  ];
  assert.equal(poses.length, 8);
  for (const [, left, right] of poses)
    for (const y of [left, right]) assert.ok(y >= 12.801 && y <= 19);
});

test("brightness hatching stays clipped to the moving chord and the disk", () => {
  const poses = (i) =>
    [
      ...cues["act-brightness-" + i].keys.matchAll(
        /([\d.]+)%\{d:path\("M([\d.]+) ([\d.]+)[LV]([\d.]+)(?: ([\d.]+))?/g,
      ),
    ].map((m) => m.slice(1).map(Number));
  const chord = poses(1);
  assert.ok(chord.length >= 7);
  for (const k of [2, 3, 4]) {
    const marks = poses(k);
    assert.equal(marks.length, chord.length);
    for (const [j, [t, x, y, u, v]] of marks.entries()) {
      const [tick, a, b, c] = chord[j];
      assert.equal(t, tick);
      assert.equal(x, a);
      assert.ok(y >= b && y <= c);
      assert.ok(u > x && v < y);
      assert.ok(Math.abs(x + y - u - v) < 0.002);
      assert.ok(Math.abs(Math.hypot(u - 12, v - 12) - 9) < 0.001);
    }
  }
});
test("the three tapioca pearls clear one another throughout every step of the stir", () => {
  const pearls = [
    [10.01, 14],
    [11.02, 18],
    [13.02, 16],
  ].map(([x, y], i) =>
    [
      ...cues["act-bubble-tea-" + (i + 3)].keys.matchAll(
        /(\d+)%\{transform:translate\(([-.\d]+)px,([-.\d]+)px/g,
      ),
    ].map(([, t, u, v]) => [+t, x + Number(u), y + Number(v)]),
  );
  assert.equal(pearls[0].length, 15);
  for (let j = 1; j < pearls[0].length; j++) {
    for (let k = 0; k <= 32; k++) {
      const p = pearls.map((a) =>
        [1, 2].map((i) => a[j - 1][i] + ((a[j][i] - a[j - 1][i]) * k) / 32),
      );
      for (const [i, [x, y]] of p.entries()) {
        const [u, v] = p[(i + 1) % 3];
        assert.ok(Math.hypot(x - u, y - v) > 2.3);
        assert.ok(y > 11.9 && y < 18.3);
      }
    }
  }
});
test("radio waves keep a clear gutter even while one front resets", () => {
  const waves = [2, 3].map((i) =>
    [
      ...cues["act-building-broadcast-tower-" + i].keys.matchAll(
        /([\d.]+)%\{d:path\("M[\d.]+ [\d.]+A([\d.]+) [^"]+"\);opacity:(\d)/g,
      ),
    ].map((m) => m.slice(1).map(Number)),
  );
  assert.ok(waves.every((w) => w.length === 6));
  for (let j = 0; j <= 2000; j++) {
    const t = j / 20;
    const [[a, u], [b, v]] = waves.map((w) => {
      const k = w.findIndex(([tick]) => tick >= t);
      if (!k) return w[0].slice(1);
      const slope = (t - w[k - 1][0]) / (w[k][0] - w[k - 1][0]);
      return [1, 2].map((i) => w[k - 1][i] + slope * (w[k][i] - w[k - 1][i]));
    });
    assert.ok(u === 0 || v === 0 || Math.abs(a - b) > 3.99);
  }
});

test("the lift shoes slide without changing the arm length or leaving the platform", () => {
  const arms = (i) =>
    [
      ...cues["act-car-lifter-" + i].keys.matchAll(
        /(\d+)%\{d:path\("M([\d.]+) 21L([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)/g,
      ),
    ].map((m) => m.slice(1).map(Number));
  const rail = [
    ...cues["act-car-lifter-3"].keys.matchAll(
      /(\d+)%\{transform:translateY\(([-.\d]+)px/g,
    ),
  ];
  assert.equal(rail.length, 10);
  for (const i of [1, 2]) {
    const poses = arms(i);
    assert.equal(poses.length, rail.length);
    for (const [j, [t, x, u, v, b, y]] of poses.entries()) {
      assert.equal(t, +rail[j][1]);
      assert.equal(x, b);
      assert.ok(Math.abs(7 + Number(rail[j][2]) - y) < 0.001);
      assert.ok(Math.abs(2 * v - 21 - y) < 0.001);
      assert.ok(Math.abs(Math.hypot(x - u, 21 - v) - Math.sqrt(149)) < 0.002);
    }
  }
});
test("the bulldozer blade stays pinned to the arm", () => {
  const pins = [
    ...cues["act-bulldozer-1"].keys.matchAll(
      /(\d+)%\{d:path\("M([\d.]+) ([\d.]+)L16 17/g,
    ),
  ];
  const { keys, origin } = cues["act-bulldozer-2"];
  const blade = [
    ...keys.matchAll(/(\d+)%\{transform:translate\(([-.\d]+)px,([-.\d]+)px\) rotate/g),
  ];
  assert.equal(origin, "19px 17px");
  assert.equal(pins.length, 11);
  assert.equal(blade.length, pins.length);
  for (const [j, [, t, x, y]] of pins.entries()) {
    const [, tick, dx, dy] = blade[j];
    assert.equal(t, tick);
    assert.ok(Math.hypot(x - 19 - dx, y - 17 - dy) < 0.001);
    assert.ok(Math.abs(Math.hypot(x - 16, y - 17) - 3) < 0.001);
  }
});
test("the folding fan blade shares rotor motion while the auto mark stays upright", () => {
  const rotor = cues["act-car-fan-auto-1"];
  const blade = cues["act-car-fan-auto-2"];
  assert.equal(rotor.origin, "12px 12px");
  assert.equal(blade.origin, rotor.origin);
  assert.ok(blade.keys.startsWith(rotor.keys));
  assert.match(blade.keys, /22%,81%\{d:path\("M12 12H21/);
  // Bound the complete rotor, including round caps, against the A's
  // upper arch at its largest scale throughout the unfolded interval.
  const frames = [
    ...rotor.keys.matchAll(
      /(\d+)%\{transform:translate\(([-.\d]+)px,([-.\d]+)px\) rotate\([-.\d]+deg\) scale\(([.\d]+)\)/g,
    ),
  ]
    .map((m) => m.slice(1).map(Number))
    .filter(([t]) => t >= 22 && t <= 81);
  assert.equal(frames.length, 7);
  for (const [, dx, dy, scale] of frames) {
    const envelope = (9 + 1.05) * scale;
    assert.ok(Math.hypot(7 - dx, 5 - dy) - 3.3 - envelope > 0.8);
  }
  assert.doesNotMatch(cues["act-car-fan-auto-3"].keys, /rotate/);
});

test("carousel clips the next panel to the viewport in both orientations", () => {
  for (const suffix of ["horizontal", "vertical"]) {
    const name = "carousel-" + suffix;
    const [defs, art] = render(library[name]).split("</defs>");
    assert.ok(defs.includes('id="sb-' + name + '-viewport"'));
    assert.ok(art.includes('clip-path="url(#sb-' + name + '-viewport)"'));
    const paths = (i) =>
      [...cues["act-" + name + "-" + i].keys.matchAll(/(\d+)%\{d:path\("([^"]+)"/g)].map(
        ([, t, d]) => [+t, d.split("Z")[0]],
      );
    const center = paths(1),
      next = paths(2);
    assert.equal(center.length, 10);
    assert.equal(center[0][1], next.find(([t]) => t === 44)[1]);
    assert.equal(center[0][1], center.at(-1)[1]);
  }
});
test("category tiles never touch between corners of their orbit", () => {
  const poses = [
    [7, 7],
    [17, 7],
    [7, 17],
    [17, 17],
  ].map(([x, y], i) =>
    [
      ...cues["act-category-" + (i + 1)].keys.matchAll(
        /translate\(([-.\d]+)px,([-.\d]+)px\) scale\(([\d.]+)\)/g,
      ),
    ].map(([, a, b, s]) => [x + Number(a), y + Number(b), 4.042 * s]),
  );
  assert.equal(poses[0].length, 17);
  for (let j = 1; j < 17; j++)
    for (let k = 0; k <= 20; k++) {
      const p = poses.map((q) =>
        q[j].map((v, i) => q[j - 1][i] + ((v - q[j - 1][i]) * k) / 20),
      );
      for (const [i, [x, y, h]] of p.entries())
        for (const [u, v, w] of p.slice(i + 1))
          assert.ok(Math.max(Math.abs(x - u), Math.abs(y - v)) > h + w + 0.8);
    }
});
test("the candle wicks meet both ends of every candle body", () => {
  const cuesAt = (i) =>
    [...cues["act-chart-candle-" + i].keys.matchAll(/(\d+)%\{d:path\("([^"]+)"/g)].map(
      ([, t, d]) => [t, d],
    );
  for (const i of [1, 4, 7]) {
    const body = cuesAt(i),
      top = cuesAt(i + 1),
      bottom = cuesAt(i + 2);
    assert.equal(body.length, 7);
    for (const [j, [t, d]] of body.entries()) {
      const [, x, y, z] = d.match(/^M(\d+) (\d+)a.*V(\d+)a/);
      assert.deepEqual(top[j], [t, "M" + (+x + 2) + " 4V" + (+y - 1)]);
      assert.deepEqual(bottom[j], [t, "M" + (+x + 2) + " " + (+z + 1) + "V20"]);
    }
  }
});

test("open circle arrows keep a fixed root, a joined tip and radial clearance", () => {
  for (const [name, x, y] of [
    ["up", 0, -1],
    ["down", 0, 1],
    ["left", -1, 0],
    ["right", 1, 0],
  ]) {
    const key = "act-circle-open-arrow-" + name + "-";
    const shaft = [
      ...cues[key + 1].keys.matchAll(
        /([\d.]+)%\{d:path\("M([\d.]+) ([\d.]+)A9 9 0 1 \d ([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)/g,
      ),
    ];
    const tip = [
      ...cues[key + 2].keys.matchAll(
        /([\d.]+)%\{d:path\("M[\d.]+ [\d.]+L([\d.]+) ([\d.]+)/g,
      ),
    ];
    assert.ok(shaft.length >= 7);
    assert.equal(tip.length, shaft.length);
    for (const [i, [, t, a, b, u, v, p, q]] of shaft.entries()) {
      assert.ok(Math.abs(Math.hypot(a - 12, b - 12) - 9) < 0.001);
      if (i) {
        const [, , prevX, prevY] = shaft[i - 1];
        const midRadius = Math.hypot(
          (+prevX + Number(a)) / 2 - 12,
          (+prevY + Number(b)) / 2 - 12,
        );
        assert.ok(Math.abs(midRadius - 9) < 0.036);
      }
      assert.equal(+u, 12 - 9 * x);
      assert.equal(+v, 12 - 9 * y);
      assert.deepEqual(tip[i].slice(1), [t, p, q]);
      assert.ok(Math.hypot(p - 12, q - 12) < 6);
    }
  }
});
test("circle satellites have clearance even while exchanging positions", () => {
  const frames = (i) =>
    [
      ...cues["act-circles-dots-" + i].keys.matchAll(
        /(\d+)%\{transform:rotate\(([-.\d]+)deg\) scale\(([\d.]+)\)/g,
      ),
    ].map((m) => m.slice(1).map(Number));
  const inwards = frames(1),
    outwards = frames(2);
  assert.equal(inwards.length, 9);
  assert.equal(outwards.length, inwards.length);
  for (let j = 1; j < inwards.length; j++)
    for (let k = 0; k <= 32; k++) {
      const lerp = (f, i) => f[j - 1][i] + ((f[j][i] - f[j - 1][i]) * k) / 32;
      const a = lerp(inwards, 1) - lerp(outwards, 1);
      const d = lerp(inwards, 2),
        e = lerp(outwards, 2);
      const theta = ((45 - a) * Math.PI) / 180;
      for (let h = 0; h < 4; h++) {
        const x = theta + (h * Math.PI) / 2;
        const r = 7.5 * Math.SQRT2 * e;
        assert.ok(
          Math.hypot(r * Math.cos(x) - 7 * d, r * Math.sin(x)) >
            3.042 * d + 2.042 * e + 1,
        );
      }
    }
});
test("the seams of the chocolate terminate on the moving bite", () => {
  const paths = (i) =>
    [...cues["act-chocolate-" + i].keys.matchAll(/([\d.]+)%\{d:path\("([^"]+)"/g)].map(
      ([, t, d]) => [t, d],
    );
  const vertical = paths(1),
    horizontal = paths(2),
    edge = paths(3);
  assert.equal(edge.length, 7);
  for (const [j, [t, d]] of edge.entries()) {
    assert.equal(t, vertical[j][0]);
    assert.equal(t, horizontal[j][0]);
    assert.ok(d.includes(" 12 " + vertical[j][1].split("V")[1] + "Q"));
    assert.ok(d.includes(" " + horizontal[j][1].split("H")[1] + " 9Q"));
  }
});

test("arrows, contacts and lettering share one animated opacity at their joints", () => {
  const items = JSON.parse(browserData());
  for (const [name, ...ids] of [
    ["download", 1],
    ["external-link", 1],
    ["circuit-ammeter", 1],
    ["circuit-changeover", 2, 3],
    ["circuit-led", 4, 5],
    ["circuit-photodiode", 4, 5],
    ["circuit-photoresistor", 1, 2],
  ]) {
    const { svg } = items.find((e) => e.name === name);
    for (const i of ids) {
      const attr = `data-step="act-${name}-${i}"`;
      assert.equal(svg.split(attr).length, 2, name);
      assert.match(svg, new RegExp(`<g ${attr}>(?:<path [^>]+/>){2}</g>`), name);
    }
  }
});
test("the breaker arm and bulb rays wait for the complete two-stroke mark", () => {
  const items = JSON.parse(browserData());
  for (const name of ["circuit-breaker", "circuit-bulb"]) {
    const { svg } = items.find((e) => e.name === name);
    assert.match(svg, /data-motion="ink"/);
    assert.deepEqual(
      [...svg.matchAll(/data-ink="([^"]+)"/g)].map((m) => m[1]),
      ["x0", "x1"],
    );
    assert.doesNotMatch(svg, /<path [^>]*data-ink=[^>]*data-step=/);
    const { keys, ms } = cues["act-" + name + "-1"];
    const first = +keys.match(/(?:^|})([1-9]\d*)%/)[1];
    assert.ok((ms * first) / 100 >= 415);
  }
});
test("capacitor plates and leads have the same endpoint at every spacing", () => {
  for (const name of ["capacitor", "capacitor-polarized", "capacitor-variable", "cell"]) {
    const steps = (i) => cues["act-circuit-" + name + "-" + i].keys;
    for (const base of [1, 3]) {
      const tips = [...steps(base).matchAll(/(\d+)%\{d:path\("M\d+ 12H([\d.]+)"/g)].map(
        (m) => m.slice(1),
      );
      const plates = [...steps(base + 1).matchAll(/(\d+)%\{d:path\("M([\d.]+) /g)].map(
        (m) => m.slice(1),
      );
      assert.ok(tips.length >= 6);
      assert.deepEqual(tips, plates, name);
    }
  }
});

test("the overpass always cuts the vertical wire and leaves both ends visible", () => {
  const name = "circuit-wire-crossing";
  const key = "act-" + name + "-1";
  const art = render(library[name]);
  assert.equal(art.split('data-step="' + key + '"').length, 3);
  assert.match(
    art,
    /<mask [^>]*>.*<path data-step="act-circuit-wire-crossing-1"[^>]*stroke-width="5.4".*<\/mask>/,
  );
  assert.match(art, /<g mask="url\([^)]+\)"><path d="M12 2v20"\/><\/g>/);
  const frames = [
    ...cues[key].keys.matchAll(/H([\d.]+)A([\d.]+) ([\d.]+) 0 0 1 ([\d.]+) 12/g),
  ];
  assert.ok(frames.length >= 6);
  for (const [, a, w, h, b] of frames) {
    assert.ok(Math.abs(+a + +w - 12) < 0.001);
    assert.ok(Math.abs(+b - +w - 12) < 0.001);
    assert.ok(12 - h - 5.4 / 2 > 3.5);
  }
});
test("both poles share a moving linkage exactly halfway along each blade", () => {
  const poses = (i) => [
    ...cues["act-circuit-switch-dpst-" + i].keys.matchAll(
      /(\d+)%\{d:path\("M2 (\d+)H7L([\d.]+) ([\d.]+)"/g,
    ),
  ];
  const top = poses(1),
    bottom = poses(2);
  const link = [
    ...cues["act-circuit-switch-dpst-3"].keys.matchAll(
      /(\d+)%\{d:path\("M([\d.]+) ([\d.]+)V([\d.]+)"/g,
    ),
  ];
  assert.ok(link.length >= 6);
  for (const [j, [, t, x, a, b]] of link.entries()) {
    for (const [p, y] of [
      [top[j], a],
      [bottom[j], b],
    ]) {
      assert.equal(p[1], t);
      assert.equal(+x, (7 + +p[3]) / 2);
      assert.ok(Math.abs(+y - (+p[2] + +p[4]) / 2) < 0.001);
    }
  }
});

test("the moving swatches, lenses and cricket ball occlude every underlying edge", () => {
  for (const [name, counts] of [
    ["color-swatch", [2, 1]],
    ["color-filter", [2, 1]],
    ["cricket", [0, 1]],
  ]) {
    const [defs, art] = render(library[name]).split("</defs>");
    for (const [j, n] of counts.entries()) {
      if (!n) continue;
      const tag = `data-step="act-${name}-${j + 1}"`;
      assert.equal(defs.split(tag).length - 1, n);
      assert.equal(art.split(tag).length - 1, 1);
    }
  }
  for (let j = 1; j <= 3; j++)
    assert.equal(cues["act-color-swatch-" + j].origin, "17px 17px");
});
test("the trailing chevron stays on the elbow through both pushes in all eight directions", () => {
  const entries = Object.keys(library).filter((name) =>
    /^corner-(up|down|right|left)-(up|down|right|left)-double$/.test(name),
  );
  assert.equal(entries.length, 8);
  for (const name of entries) {
    const points = (i) =>
      [...cues["act-" + name + "-" + i].keys.matchAll(/(\d+)%\{d:path\("([^"]+)"/g)].map(
        ([, t, d]) => [t, [...d.matchAll(/L([\d.]+) ([\d.]+)/g)].map((m) => m.slice(1))],
      );
    const wire = points(1),
      heads = points(2);
    assert.ok(heads.length >= 6);
    assert.deepEqual(
      wire.map(([t, p]) => [t, p.at(-1)]),
      heads.map(([t, p]) => [t, p[0]]),
      name,
    );
    for (const [, p] of heads)
      assert.ok(Math.hypot(p[0][0] - p[2][0], p[0][1] - p[2][1]) >= 4.4, name);
  }
});
test("the comet keeps an opaque nucleus and its tail follows the flight", () => {
  const offsets = (i) =>
    [...cues["act-comet-" + i].keys.matchAll(/translate\(.*?\)/g)].map((m) => m[0]);
  assert.doesNotMatch(cues["act-comet-1"].keys, /opacity/);
  assert.ok(offsets(1).length >= 6);
  for (const i of [2, 3, 4]) assert.deepEqual(offsets(i), offsets(1));
});

test("currency glyphs never mirror and each wordmark has one guide with distinct pen lifts", () => {
  const entries = JSON.parse(browserData()).slice(2014, 2058);
  assert.equal(entries.length, 44);
  let written = 0;
  for (const { name, svg } of entries) {
    const paths = [...svg.matchAll(/<path d="([^"]+)"([^>]*)\/>/g)];
    const keys = paths.map(
      ([, , attrs]) => cues[attrs.match(/data-step="([^"]+)"/)[1]].keys,
    );
    for (const k of keys) assert.doesNotMatch(k, /rotate[XY]|scale[XY]?\(-/, name);
    if (!keys.some((k) => k.includes("stroke-dashoffset:"))) continue;
    written++;
    const model = paths.pop();
    assert.equal(model[1], paths.map((p) => p[1]).join(""), name);
    assert.match(model[2], /opacity="0"/);
    const order = keys
      .slice(0, -1)
      .map((k, i) => {
        const [, t, offset, end] = k.match(
          /10%,(\d+)%\{stroke-dashoffset:([-.\d]+);[^}]+\}(\d+)%\{stroke-dashoffset:0\}/,
        );
        return { i: i + 1, start: +t, end: +end, offset: +offset };
      })
      .sort((a, b) => a.start - b.start);
    let last = 12;
    for (const { start, end, offset } of order) {
      assert.ok(start >= last && end > start && end <= 97, name);
      const phase = (offset + 2.52) % 2.52;
      assert.ok(phase > 1.26 && phase + 1 < 2.52, name);
      last = end;
    }
    const signed = order.map((p) => p.i * Math.sign(p.offset));
    if (name === "currency-renminbi") assert.deepEqual(signed, [-3, -2, 4, 1]);
    if (name === "currency-dinar") assert.deepEqual(signed, [-4, 1, -3, -2]);
  }
  assert.equal(written, 39);
});
test("both facets of the tilted gem share their side vertices", () => {
  const read = (i) =>
    [
      ...cues["act-currency-ethereum-" + i].keys.matchAll(
        /(\d+)%\{d:path\("M([^L]+)L[^L]+L([^L]+)L/g,
      ),
    ].map((m) => m.slice(1));
  assert.ok(read(1).length >= 6);
  assert.deepEqual(read(1), read(2));
});

test("rotors share the drone body transform and alternate direction inside the guards", () => {
  const assembly = render(library.drone).match(
    /<g data-step="act-drone-1">(.+?)<\/g>/,
  )[1];
  const rotors = [
    ...assembly.matchAll(
      /<path d="M([\d.]+) ([\d.]+)h([\d.]+)" opacity="0" stroke-width="([\d.]+)" data-step="(act-drone-\d+)"/g,
    ),
  ];
  assert.equal(rotors.length, 4);
  for (const [, x, y, w, stroke, key] of rotors) {
    const cx = +x + w / 2;
    assert.equal(cues[key].origin, `${cx}px ${y}px`);
    assert.ok(+w / 2 + stroke / 2 < 3.5 - 2.0833 / 2);
    assert.equal(
      Math.sign(+cues[key].keys.match(/rotate\((-?\d+)deg\)/)[1]),
      cx === +y ? 1 : -1,
    );
  }
});
test("scissor tips meet twice on a fixed hinge without crossing the finger holes", () => {
  const tips = (i) =>
    [
      ...cues["act-cut-" + i].keys.matchAll(
        /(\d+)%\{d:path\("M[\d.]+ [\d.]+L12 11.36L([\d.]+) ([\d.]+)"/g,
      ),
    ].map((m) => m.slice(1).map(Number));
  const a = tips(2),
    b = tips(4);
  assert.equal(a.length, 8);
  assert.deepEqual(
    a.filter(([, x]) => x === 12).map(([t]) => t),
    [27, 58],
  );
  for (const [i, [t, x, y]] of a.entries()) {
    assert.equal(x + b[i][1], 24);
    assert.equal(b[i][0], t);
    assert.equal(b[i][2], y);
  }
  for (const [, degrees] of cues["act-cut-3"].keys.matchAll(/rotate\((-?\d+)deg\)/g)) {
    const angle = (degrees * Math.PI) / 180;
    assert.ok(2 * (5 * Math.cos(angle) - 5.64 * Math.sin(angle)) > 8.0833);
  }
});
test("database, door and selection masks travel with the foreground", () => {
  for (const [name, id] of [
    ["database-import", 1],
    ["database-export", 1],
    ["door-enter", 1],
    ["door-exit", 1],
    ["drag-drop", 2],
  ]) {
    const [defs, art] = render(library[name]).split("</defs>");
    const key = `data-step="act-${name}-${id}"`;
    assert.ok(defs.includes(key) && art.includes(key), name);
    assert.doesNotMatch(cues["act-" + name + "-" + id].keys, /opacity:/);
  }
});

test("badged droplet caps travel on the same open contour and settle exactly on the static shape", () => {
  const list = JSON.parse(browserData())
    .slice(2100, 2118)
    .filter(({ name }) => name !== "droplet-half");
  assert.equal(list.length, 17);
  for (const { name, svg } of list) {
    const { keys } = cues[`act-${name}-1`];
    const shapes = [...keys.matchAll(/d:path\("([^"]+)"/g)].map((m) => m[1]);
    assert.ok(shapes.length >= 4, name);
    assert.equal(shapes[0], shapes.at(-1), name);
    assert.ok(svg.includes(`d="${shapes[0]}"`), name);
    assert.match(svg, /stroke-linecap="round"/);
    for (const d of shapes) assert.equal(d.replace(/[^a-zA-Z]/g, ""), "MQLcalcC", name);
  }
});
test("curve tracers use elapsed horizontal time, including a nearly vertical middle section", () => {
  const list = JSON.parse(browserData())
    .slice(2100, 2142)
    .filter(({ name }) => name.startsWith("ease-"));
  assert.equal(list.length, 6);
  for (const { name } of list) {
    const controls = name.includes("control");
    const key = `act-${name}-${!controls ? 1 : name.endsWith("points") ? 6 : 4}`;
    const frames = [
      ...cues[key].keys.matchAll(
        /([\d.]+)%\{transform:translate\(([\d.]+)px,([-\d.]+)px\);animation-timing-function:linear/g,
      ),
    ];
    assert.equal(frames.length, 33, name);
    let last = -1;
    for (const [i, [, at, x, y]] of frames.entries()) {
      const t = i / 32;
      assert.ok(+at > last, name);
      assert.ok(
        Math.abs((+at - (controls ? 29 : 11)) / (controls ? 49 : 76) - x / 18) < 0.00001,
        name,
      );
      assert.ok(Math.abs(+y + 16 * t * t * (3 - 2 * t)) < 0.0001, name);
      last = +at;
    }
  }
});

test("file cube shares its projected corners across all three faces", () => {
  const faces = [1, 2, 3].map((i) =>
    [...cues["act-file-3d-" + i].keys.matchAll(/(\d+)%\{d:path\("([^"]+)"/g)].map(
      ([, t, d]) => [+t, ...d.match(/[\d.]+/g).map(Number)],
    ),
  );
  assert.equal(faces[0].length, 6);
  for (const [i, [t, x, y, r, v]] of faces[0].entries()) {
    const [k, l, h, u, w, b, right, , height, back, , end, z] = faces[1][i];
    const [j, left, top, , a, base] = faces[2][i];
    assert.deepEqual(
      [k, l, h, u, w, b, right, height, end, z],
      [t, 8, top, x, y, base, r, v, left, top],
    );
    assert.deepEqual([j, left, a, back + x], [t, 8, x, 24]);
  }
});
test("file transfers maintain round page caps and a clear gap at every arrow position", () => {
  for (const name of ["file-import", "file-export"]) {
    const incoming = name === "file-import";
    const svg = render(library[name]);
    assert.doesNotMatch(svg, /<mask/);
    const prefix = "act-" + name + "-";
    const starts = [
      ...cues[prefix + 1].keys.matchAll(/(\d+)%\{transform:translateX\(([-.\d]+)px\)/g),
    ];
    const frame = [
      ...cues[prefix + 2].keys.matchAll(
        /(\d+)%\{d:path\("M([\d.]+) ([\d.]+)[^"]+[VH]([\d.]+)"/g,
      ),
    ];
    assert.equal(starts.length, frame.length);
    assert.ok(frame.length >= 6);
    for (const [i, [, at, x, y, end]] of frame.entries()) {
      const [, t, offset] = starts[i];
      assert.equal(t, at);
      assert.ok(
        incoming ? +end - (9 + Number(offset)) > 2.5 : 14 + Number(offset) - x > 2.2,
      );
      assert.ok((incoming ? +y : +end) <= 16);
    }
  }
});
test("spreadsheet diagonals write in order and ISR draws its fold only once", () => {
  const sheet = render(library["file-excel"]);
  assert.match(sheet, /M10 12L14 17.*M14 12L10 17/);
  assert.match(cues["act-file-excel-1"].keys, /41%\{stroke-dashoffset:0\}/);
  assert.match(cues["act-file-excel-2"].keys, /14%,48%\{opacity:0;/);
  assert.equal(render(library["file-isr"]).split("M15 3v4").length, 2);
});

test("file and HTTP labels share a single guide, clear every resting cap and take one pen lift per stroke", () => {
  const files = Object.values(library).filter(
    (e) => e.name.startsWith("file-type-") || e.name.startsWith("http-"),
  );
  assert.equal(files.length, 32);
  for (const file of files) {
    const paths = [...render(file).matchAll(/<path d="([^"]+)"([^>]*)\/>/g)];
    const [, model, props] = paths.pop();
    assert.match(props, /opacity="0"/);
    const method = file.name.startsWith("http-");
    assert.equal(
      paths.filter((p) => p[1].startsWith("M14 3v4")).length,
      method ? 0 : 1,
      file.name,
    );
    const letters = paths.slice(method ? 0 : 2);
    if (method) {
      const columns = letters.map((p) => Math.floor((parseFloat(p[1].slice(1)) - 3) / 7));
      assert.deepEqual([...new Set(columns)], [0, 1, 2], file.name);
      assert.deepEqual(columns, [...columns].sort(), file.name);
    }
    assert.equal(model, letters.map((p) => p[1]).join(""), file.name);
    let prev = 11;
    for (const [j, [, d, attrs]] of letters.entries()) {
      const { keys } = cues[attrs.match(/data-step="([^"]+)"/)[1]];
      assert.match(attrs, /pathLength="1"/);
      const [, at, offset, end] = keys.match(
        /11%,([\d.]+)%\{stroke-dashoffset:([-\d.]+);[^}]+\}([\d.]+)%/,
      );
      const phase = (+offset + 4.4) % 4.4;
      assert.ok(phase - 2.2 > 0.52 && 4.4 - phase - 1 > 0.52, file.name);
      assert.ok(+at > prev && +end > +at, file.name);
      prev = +end;
      if (/ 15l[34] 6$/.test(d)) assert.match(letters[j + 1][1], / 15l-[34] 6$/);
    }
    assert.ok(prev < 90);
  }
});
test("fingerprint reader keeps its aperture and beam on the same clock", () => {
  const [defs, body] = render(library["fingerprint-scan"]).split("</defs>");
  for (const s of [defs, body])
    assert.match(s, /data-step="act-fingerprint-scan-1" opacity="0"/);
  assert.match(defs, /stroke-width="5.3"/);
  assert.match(body, /stroke-width="1.62"/);
});
test("file clock hands advance and rewind in a twelve to one ratio", () => {
  const series = (i) =>
    [...cues["act-file-time-" + i].keys.matchAll(/rotate\(([-.\d]+)deg\)/g)].map((m) =>
      Number(m[1]),
    );
  const minute = series(1),
    hour = series(2);
  assert.equal(minute.at(-1), 0);
  assert.ok(Math.max(...minute) > 360);
  assert.deepEqual(
    minute.map((v) => v / 12),
    hour,
  );
});

test("flag hems travel as one wave with both corners fixed to the mast", () => {
  const list = JSON.parse(browserData())
    .slice(2226, 2268)
    .filter((e) => e.name.startsWith("flag-"));
  assert.equal(list.length, 18);
  for (const { name, svg } of list) {
    const paths = [...cues["act-" + name + "-1"].keys.matchAll(/d:path\("([^"]+)"/g)].map(
      (m) => m[1],
    );
    assert.equal(paths.length, 16, name);
    assert.equal(paths[0], paths.at(-1), name);
    assert.ok(svg.includes('d="' + paths[0] + '"'), name);
    assert.ok(svg.includes('d="M5 21v-7"'), name);
    for (const d of paths) {
      assert.equal(d.replace(/[^A-Za-z]/g, ""), "MCCCVCCCCV");
      assert.ok(d.includes(" 5 14V5C"));
    }
  }
});
test("the ladder and both moving ribs keep their bearings", () => {
  const pivot = cues["act-firetruck-1"].origin;
  assert.equal(pivot, "6px 6.5px");
  const truck = render(library.firetruck);
  assert.match(truck, /M6 12V6.5/);
  const [a, b, c, d] = truck
    .match(/M3 7.45L21 1.75/)[0]
    .match(/[0-9.]+/g)
    .map(Number);
  assert.equal(b + ((6 - a) * (d - b)) / (c - a), 6.5);
  const spine = [...cues["act-fish-bone-1"].keys.matchAll(/d:path\("([^"]+)"/g)].map(
    (m) => m[1],
  );
  for (const [i, x] of [
    [3, 7],
    [4, 11],
  ]) {
    const heights = [
      ...cues["act-fish-bone-" + i].keys.matchAll(/translateY\(([-\d.]+)px/g),
    ].map((m) => 12 + Number(m[1]));
    assert.equal(heights.length, spine.length);
    for (const [j, y] of heights.entries())
      assert.ok(spine[j].includes(" " + x + " " + y + "S"));
  }
});
test("lifting a Go stone uncovers a continuous intersection with its own mask", () => {
  const [defs, art] = render(library["go-game"]).split("</defs>");
  for (const [i, [x, y]] of [
    [6, 6],
    [6, 18],
    [12, 12],
    [18, 18],
  ].entries()) {
    const step = "act-go-game-" + (i + 1);
    assert.ok(defs.includes(`data-step="${step}"><circle cx="${x}" cy="${y}"`));
    assert.ok(art.includes(`data-step="${step}"`));
    assert.ok(art.includes(`M3 ${y}H21`) && art.includes(`M${x} 3V21`));
    assert.equal(cues[step].origin, `${x}px ${y}px`);
  }
});
test("Git branch actions leave the two error strokes on the independent pen clock", () => {
  for (const name of ["git-pull-request-conflict", "git-branch-deleted"]) {
    const svg = render(library[name]);
    assert.match(svg, /data-motion="ink"/);
    assert.ok(svg.includes("act-" + name + "-1"));
    const ink = [...svg.matchAll(/<path [^>]*data-ink="(x[01])"[^>]*\/>/g)];
    assert.deepEqual(
      ink.map((m) => m[1]),
      ["x0", "x1"],
    );
    for (const [path] of ink) assert.doesNotMatch(path, /data-step=/);
  }
});
test("the sloshing surface follows both walls throughout the tilt", () => {
  const frames = [...cues["act-glass-full-2"].keys.matchAll(/d:path\("([^"]+)"/g)];
  assert.equal(frames.length, 7);
  for (const [, d] of frames) {
    const [x, y, , , , , u, v] = d.match(/[\d.]+/g).map(Number);
    assert.ok(Math.abs((x - 6) * 7 + y - 10) < 1e-6);
    assert.ok(Math.abs((18 - u) * 7 + v - 10) < 1e-6);
  }
});

test("finger seams start at the higher joint through every intermediate pose", () => {
  const list = JSON.parse(browserData())
    .slice(2310, 2352)
    .filter((e) => e.name.startsWith("hand-"));
  assert.equal(list.length, 10);
  for (const { name, svg } of list) {
    const frames = [...cues[`act-${name}-1`].keys.matchAll(/d:path\("([^"]+)"/g)].map(
      (m) => m[1],
    );
    assert.equal(frames[0], frames.at(-1));
    assert.ok(svg.includes('d="' + frames[0] + '"'), name);
    let prior;
    for (const d of frames) {
      const points = [...d.matchAll(/(?:M8 13V|M(?:11|14|17) )([\d.]+)/g)].map((m) =>
        Number(m[1]),
      );
      assert.equal(points.length, 7);
      assert.ok(d.startsWith("M8 13") && d.includes("V16M11"), name);
      for (const t of [0, 0.25, 0.5, 0.75, 1]) {
        const p = points.map((x, j) => t * x + (1 - t) * (prior ?? points)[j]);
        for (let j = 0; j < 3; j++)
          assert.ok(Math.abs(p[4 + j] - Math.min(p[j], p[j + 1])) < 1e-6, name);
      }
      prior = points;
    }
  }
});
test("heart badges trim both ends on one continuous round-ended contour", () => {
  const entries = JSON.parse(browserData())
    .slice(2310, 2355)
    .filter(
      (e) =>
        e.name.startsWith("heart-") &&
        !["heart-broken", "heart-handshake", "heart-rate-monitor"].includes(e.name),
    );
  assert.equal(entries.length, 18);
  for (const { name, svg } of entries) {
    const paths = [...cues[`act-${name}-1`].keys.matchAll(/d:path\("([^"]+)"/g)].map(
      (m) => m[1],
    );
    assert.equal(paths.length, 8, name);
    assert.equal(paths[0], paths.at(-1), name);
    assert.ok(svg.includes('d="' + paths[0] + '"'), name);
    for (const d of paths) assert.equal(d.replace(/[^a-zA-Z]/g, ""), "MLLCCQ", name);
  }
});
test("both grid axes keep clear of parallel neighbours", () => {
  for (const parts of [
    [1, 3, 5],
    [2, 4, 6],
  ]) {
    const tracks = parts.map((i) =>
      [
        ...cues[`act-grid-4x4-${i}`].keys.matchAll(
          /(\d+)%\{d:path\("M([\d.]+) ([\d.]+)/g,
        ),
      ].map((m) => [+m[1], +m[i % 2 ? 3 : 2]]),
    );
    assert.equal(tracks[1].length, 6);
    for (const [j, [t, y]] of tracks[1].entries()) {
      assert.equal(tracks[0][j][0], t);
      assert.equal(tracks[2][j][0], t);
      assert.ok(y - tracks[0][j][1] > 3 && tracks[2][j][1] - y > 3);
    }
  }
});

test("every house keeps its doorway on the foundation while the eaves move", () => {
  const entries = JSON.parse(browserData()).slice(2367, 2391);
  assert.equal(entries.length, 24);
  for (const { name, svg } of entries) {
    assert.ok(name.startsWith("home-"));
    for (const part of [1, 2]) {
      const paths = [
        ...cues[`act-${name}-${part}`].keys.matchAll(/d:path\("([^"]+)"/g),
      ].map((m) => m[1]);
      assert.equal(paths.length, 7);
      assert.equal(paths[0], paths.at(-1));
      assert.ok(svg.includes('d="' + paths[0] + '"'), name);
      for (const d of paths) {
        if (part === 1) assert.ok(Number(d.split("Q5 21 7 21H")[1]) >= 9, name);
        else assert.match(d, /^M9 21V/);
      }
    }
  }
});
test("the visor travels on the radius of the helmet", () => {
  const frames = [...cues["act-helmet-2"].keys.matchAll(/d:path\("([^"]+)"/g)];
  assert.equal(frames.length, 7);
  for (const [, d] of frames) {
    const values = d.match(/[\d.]+/g).map(Number);
    for (const [x, y] of [values.slice(0, 2), values.slice(-2)])
      assert.ok(Math.abs(Math.hypot(x - 12, y - 13) - 9) < 0.001);
  }
});
test("each ridge of the hexagonal prism follows both faces", () => {
  const paths = [1, 2].map((i) =>
    [...cues[`act-hexagonal-prism-${i}`].keys.matchAll(/d:path\("([^"]+)"/g)].map((m) =>
      m[1].match(/[\d.]+/g).map(Number),
    ),
  );
  assert.equal(paths[0].length, 6);
  for (const [i, p] of paths[0].entries()) {
    const [, y, , , , , , end, r, b, l, , z] = p;
    const q = paths[1][i];
    assert.equal(end, z);
    assert.equal(q[1], y);
    assert.equal(q[6], y);
    assert.deepEqual(q.slice(7), [l, q[3], b, r, q[3], b]);
  }
});

test("the jacket slider and both sides of the collar share a single point", () => {
  const [neck, zip] = [1, 2].map((i) => [
    ...cues[`act-jacket-${i}`].keys.matchAll(/(\d+)%\{d:path\("([^"]+)"/g),
  ]);
  assert.equal(neck.length, 7);
  assert.equal(zip.length, neck.length);
  for (const [i, [, t, d]] of neck.entries()) {
    const [, val] = d.match(/^M16 3L12 ([\d.]+)L8 3$/);
    assert.equal(zip[i][1], t);
    assert.equal(zip[i][2], "M12 19V" + val);
    assert.ok(+val >= 6 && +val <= 16);
  }
});
test("the jester's center panel meets the two swinging curves between poses", () => {
  const [left, right, center] = [2, 3, 4].map((i) =>
    [...cues[`act-joker-${i}`].keys.matchAll(/d:path\("([^"]+)"/g)].map((m) =>
      m[1].match(/[\d.]+/g).map(Number),
    ),
  );
  assert.equal(center.length, 7);
  for (const [i, p] of center.entries()) {
    for (const [arr, start] of [
      [left, 0],
      [right, 4],
    ]) {
      const q = arr[i],
        t = 0.54;
      for (const k of [0, 1]) {
        const contact =
          (1 - t) ** 2 * q[k] + 2 * (1 - t) * t * q[k + 2] + t * t * q[k + 4];
        assert.ok(Math.abs(contact - p[start + k]) < 1e-5);
      }
    }
  }
});
test("the outer cross keeps pen order while the other three symbols move", () => {
  const art = render(library.icons);
  assert.match(art, /data-ink="x0".*data-ink="x1"/);
  assert.equal((art.match(/data-step="act-icons-/g) || []).length, 3);
  assert.doesNotMatch(art, /<path [^>]*data-ink="x[01]"[^>]*data-step=/);
});

test("each language label writes both scripts over a single guide", () => {
  for (const [name, count] of [
    ["language", 6],
    ["language-hiragana", 5],
    ["language-katakana", 4],
  ]) {
    const paths = [...render(library[name]).matchAll(/<path d="([^"]+)"([^>]*)\/>/g)];
    const [, d, props] = paths.pop();
    assert.equal(paths.length, count);
    assert.equal(d, paths.map((m) => m[1]).join(""));
    assert.match(props, /opacity="0"/);
    assert.ok(paths.every((m) => m[2].includes('pathLength="1"')));
    assert.equal(paths.at(-1)[1], "M12.89 18H19.11");
  }
});
test("hatching stays on its sheet and the moving mask uses the front contour", () => {
  for (const name of ["layers-selected", "layers-selected-bottom", "layers-subtract"]) {
    const [defs, art] = render(library[name]).split("</defs>");
    const [rear, front] = art.split("</g>");
    const shape = front.match(/<path d="([^"]+)"/)[1];
    assert.ok(defs.includes('d="' + shape + '"'));
    assert.ok(defs.includes("act-" + name + "-2"));
    assert.equal(
      rear.split("act-" + name + "-1").length - 1,
      name.endsWith("-bottom") ? 4 : 1,
    );
    assert.equal(
      front.split("act-" + name + "-2").length - 1,
      name === "layers-selected" ? 4 : 1,
    );
  }
});
test("collage and board dividers follow their junctions as panes resize", () => {
  const frames = (n, i) =>
    [...cues["act-layout-" + n + "-" + i].keys.matchAll(/d:path\("([^"]+)"/g)].map((m) =>
      m[1].match(/[\d.]+/g).map(Number),
    );
  const mid = frames("collage", 2);
  for (const [i, [a, , b]] of frames("collage", 1).entries()) {
    assert.equal(mid[i][0], (a + b) / 2);
    assert.equal(mid[i][1], 12);
  }
  for (const [n, k] of [
    ["board", 3],
    ["board-split", 4],
  ]) {
    const rails = frames(n, k);
    assert.equal(rails.length, 6);
    for (let j = 1; j < k; j++)
      for (const [i, points] of frames(n, j).entries())
        assert.equal(points[j === 1 ? 2 : 0], rails[i][0]);
  }
});

test("all three load balancer heads stay on distinct shafts that start on the hub", () => {
  const frames = (j) =>
    [...cues["act-load-balancer-" + j].keys.matchAll(/d:path\("([^"]+)"/g)].map((m) =>
      m[1].match(/[\d.]+/g).map(Number),
    );
  const hub = frames(1);
  assert.equal(hub.length, 8);
  const rays = [4, 5, 6].map(frames);
  assert.ok(!cues["act-load-balancer-7"]);
  for (const [i, [, , r]] of hub.entries()) {
    const tips = new Set();
    for (const row of rays) {
      const [x, y, a, b, , , u, v] = row[i];
      assert.ok(Math.abs(Math.hypot(x - 12, y - 13) - r) < 0.001);
      assert.deepEqual([a, b], [u, v]);
      assert.ok(Math.hypot(x - a, y - b) > 4);
      tips.add(a);
    }
    assert.equal(tips.size, 3);
  }
});
test("gates only send a pulse on a high output and unary gates have one lead", () => {
  for (const [kind, starts] of Object.entries({
    and: [51],
    nand: [21, 81],
    or: [21, 51],
    nor: [81],
    xor: [21],
    xnor: [51, 81],
    buffer: [25, 85],
    not: [57],
  })) {
    const name = "logic-" + kind;
    const svg = render(library[name]);
    const input = cues["act-" + name + "-2"].keys.split('"')[1];
    assert.equal(
      (input.match(/M/g) || []).length,
      ["buffer", "not"].includes(kind) ? 1 : 2,
    );
    const outputs = [
      ...svg.matchAll(/<circle cx="(?:17|19)" cy="12"[^>]+data-step="([^"]+)"/g),
    ];
    assert.deepEqual(
      outputs.map((m) => parseFloat(cues[m[1]].keys)),
      starts,
      name,
    );
  }
});
test("case changes keep the crossbar endpoints on the moving stems", () => {
  for (const suffix of ["", "-toggle", "-lower", "-upper"]) {
    for (const i of [1, 2]) {
      const paths = [
        ...cues["act-letter-case" + suffix + "-" + i].keys.matchAll(/d:path\("([^"]+)"/g),
      ].map((m) => m[1]);
      assert.equal(paths.length, 8);
      assert.equal(paths[0], paths.at(-1));
      for (const d of paths) {
        const [x, foot, top, , , , , r, , , stem, y, l, bar, , , , , end, h] = d
          .match(/[\d.]+/g)
          .map(Number);
        assert.equal(x, l);
        assert.equal(r, end);
        assert.equal(h, bar);
        assert.ok(bar >= top && bar <= foot && bar >= stem && bar <= y);
      }
    }
  }
});

test("the open envelope joins both diagonals to its flap throughout the fold", () => {
  const [flap, fold] = [1, 2].map((i) =>
    [...cues[`act-mail-opened-${i}`].keys.matchAll(/d:path\("([^"]+)"/g)].map((m) =>
      m[1].match(/[\d.]+/g).map(Number),
    ),
  );
  assert.equal(flap.length, 6);
  for (const [j, [, y, , tip]] of flap.entries()) {
    const expected = y + (2 * (tip - y)) / 3;
    assert.equal(fold[j][3], expected);
    assert.equal(fold[j][5], expected);
  }
});
test("the moving foreground mask cuts out all four parts of the rear face", () => {
  const [defs, art] = render(library["masks-theater"]).split("</defs>");
  const [rear, front] = art.split("</g>");
  assert.match(defs, /act-masks-theater-2/);
  assert.ok(defs.includes(front.match(/d="([^"]+)"/)[1]));
  assert.equal(rear.split("act-masks-theater-1").length - 1, 4);
  assert.equal(front.split("act-masks-theater-2").length - 1, 4);
});
test("extrema sit on the curve and their hollow centers stay clear", () => {
  const frames = (j) =>
    [...cues["act-math-max-min-" + j].keys.matchAll(/d:path\("([^"]+)"/g)].map((m) =>
      m[1].match(/[\d.]+/g).map(Number),
    );
  const high = frames(1),
    low = frames(2),
    graph = frames(3);
  assert.equal(graph.length, 6);
  for (const [i, p] of graph.entries()) {
    for (const [circle, offset] of [
      [high[i], 4],
      [low[i], 12],
    ])
      for (const j of [offset, offset + 2]) {
        assert.ok(
          Math.abs(Math.hypot(p[j] - circle[0] - 2, p[j + 1] - circle[1]) - 2) < 1e-6,
        );
      }
  }
});
test("the math and route crosses stay on the two-stroke pen clock", () => {
  for (const name of ["math", "math-function", "map-route", "location-broken"]) {
    const art = render(library[name]);
    assert.match(art, /data-ink="x0".*data-ink="x1"/);
    assert.ok(art.includes("act-" + name + "-1"));
    assert.doesNotMatch(art, /<path [^>]*data-ink="x[01]"[^>]*data-step=/);
  }
});
test("typing dots fit between the old text and the reply on every message badge", () => {
  const names = Object.keys(library).filter(
    (n) => n.startsWith("message-2-") && actions.has(n),
  );
  assert.equal(names.length, 21);
  for (const name of names) {
    const key = (i) => cues[`act-${name}-${i}`].keys;
    assert.match(key(2), /14%,53%\{opacity:0/);
    assert.match(key(3), /13%,63%\{opacity:0/);
    for (let i = 0; i < 3; i++) {
      const frames = [...key(4 + i).matchAll(/(\d+)%\{opacity:0/g)].map((m) =>
        Number(m[1]),
      );
      assert.deepEqual(frames, [16 + 4 * i, 43 + 4 * i], name);
    }
  }
});
test("algebra keeps both diagonals on the pen clock and paints the Y guide once", () => {
  for (const suffix of [
    "x-divide-y",
    "x-floor-divide-y",
    "x-minus-y",
    "x-plus-y",
    "xy",
    "y-minus-y",
    "y-plus-y",
  ]) {
    const name = "math-" + suffix,
      art = render(library[name]);
    if (suffix.startsWith("x")) {
      assert.match(art, /data-ink="x0".*data-ink="x1"/);
      assert.doesNotMatch(art, /<path [^>]*data-ink="x[01]"[^>]*data-step=/);
    }
    const guide = art.match(/<path d="([^"]+)" opacity="0" stroke-width=/);
    assert.equal(
      guide[1].split("M").length - 1,
      suffix.startsWith("y") || suffix.includes("floor") ? 4 : 2,
      name,
    );
  }
});

test("reply arrows share one fade and the A has one guide across both joints", () => {
  for (const key of ["forward", "reply"]) {
    const id = `act-message-${key}-2`;
    const html = render(library["message-" + key]);
    assert.ok(html.includes(`<g data-step="${id}">`));
    assert.match(
      html.split(`<g data-step="${id}">`)[1],
      /^<path d="[^"]+"\/><path d="[^"]+"\/><\/g>/,
    );
    assert.match(cues[id].keys, /opacity:0/);
  }
  const lang = render(library["message-language"]);
  assert.match(lang, /<path d="M10 14[^"]+M14 12h-4" opacity="0"/);
});
test("paired eyelids keep their spacing and close their motion on the resting pose", () => {
  for (const [key, first] of [
    ["annoyed", 1],
    ["happy", 2],
    ["confused", 2],
    ["cry", 1],
    ["empty", 1],
    ["kid", 2],
    ["boy", 2],
    ["look-up", 1],
    ["look-down", 1],
  ]) {
    const eyes = [first, first + 1].map((i) => [
      ...cues[`act-mood-${key}-${i}`].keys.matchAll(
        /(\d+)%\{d:path\("M([\d.]+) [\d.]+Q([\d.]+) [\d.]+ ([\d.]+)/g,
      ),
    ]);
    const [left, right] = eyes;
    assert.ok(left.length >= 6, key);
    assert.equal(left.length, right.length);
    for (const eye of eyes) assert.deepEqual(eye.at(-1).slice(2), eye[0].slice(2));
    for (const [j, l] of left.entries()) {
      const r = right[j];
      assert.equal(l[1], r[1]);
      assert.ok(Math.abs(r[3] - l[3] - 6) < 1e-6, key);
      assert.ok(r[2] - l[4] > 3, key);
    }
  }
});
test("the bridge, lenses and temples ride together while the mouth moves separately", () => {
  const svg = render(library["mood-nerd"]);
  assert.equal(svg.split('data-step="act-mood-nerd-1"').length - 1, 5);
  assert.equal(cues["act-mood-nerd-1"].origin, "12px 10px");
  assert.match(svg, /data-step="act-mood-nerd-2"/);
  const excited = render(library["mood-crazy-happy"]);
  assert.deepEqual(
    [...excited.matchAll(/data-ink="(x.)"/g)].map((m) => m[1]),
    ["x0", "x1", "x0", "x1"],
  );
});

test("crossed eyes and multipliers retain separate pen strokes during playback", () => {
  for (const name of [
    "mood-xd",
    "mood-sad-dizzy",
    "mood-smile-dizzy",
    "multiplier-0-5x",
    "multiplier-1-5x",
    "multiplier-1x",
    "multiplier-2x",
  ]) {
    const art = render(library[name]);
    const pair = ["x0", "x1"];
    assert.deepEqual(
      [...art.matchAll(/data-ink="(x.)"/g)].map((m) => m[1]),
      name.endsWith("dizzy") ? pair.concat(pair) : pair,
      name,
    );
    assert.doesNotMatch(art, /<path [^>]*data-ink="x[01]"[^>]*data-step=/);
  }
  const wink = render(library["mood-tongue-wink"]);
  assert.equal((wink.match(/a9 9/g) || []).length, 2);
});
test("the crescent and pole track the changing height of the dome", () => {
  const heights = [
    ...cues["act-mosque-1"].keys.matchAll(/(\d+)%\{transform:scaleY\(([\d.]+)/g),
  ];
  const shifts = [
    ...cues["act-mosque-2"].keys.matchAll(/(\d+)%\{transform:translateY\(([-\d.]+)/g),
  ];
  assert.equal(heights.length, 6);
  for (const [i, [, t, scale]] of heights.entries()) {
    const [, time, delta] = shifts[i];
    assert.equal(t, time);
    assert.ok(Math.abs(21 - 12 * scale - (9 + Number(delta))) < 1e-6);
  }
  assert.equal(cues["act-mosque-1"].origin, "12px 21px");
});
test("both curves of the flexing arm close at the elbow throughout the lift", () => {
  const poses = [...cues["act-muscle-bicep-1"].keys.matchAll(/d:path\("([^"]+)"/g)];
  assert.equal(poses.length, 8);
  for (const [, d] of poses) {
    const points = d.match(/-?[\d.]+/g).map(Number);
    assert.deepEqual(points.slice(0, 2), points.slice(-2));
  }
  assert.equal(poses[0][1], poses.at(-1)[1]);
});

test("badge pencils keep the end of the graphite line on the nib until lift-off", () => {
  const names = Object.keys(library).filter(
    (n) =>
      n.startsWith("pencil-") &&
      cues["act-" + n + "-2"]?.keys.includes('d:path("M3.3 20.9'),
  );
  assert.ok(names.length >= 20);
  for (const name of names) {
    const pen = cues["act-" + name + "-1"],
      line = cues["act-" + name + "-2"];
    const tip = pen.origin.match(/[\d.]+/g).map(Number);
    const draws = [...line.keys.matchAll(/(\d+)%\{d:path\("([^"]+)"/g)];
    assert.equal(draws.length, 4);
    assert.equal(pen.ms, line.ms);
    assert.ok(render(library[name]).includes(`d="M${tip[0]} ${tip[1]}h4`), name);
    for (const [, t, d] of draws) {
      const move = pen.keys
        .split(t + "%{transform:translate(")[1]
        .split(")")[0]
        .match(/[-\d.]+/g)
        .map(Number);
      const end = d.split("L").at(-1).split(" ").map(Number);
      assert.equal(d.split("L").length, 4);
      for (const i of [0, 1]) assert.ok(Math.abs(tip[i] + move[i] - end[i]) < 1e-6, name);
    }
  }
});
test("orbiting satellites stay on their own closed paths through the full revolution", () => {
  const paths = [];
  for (const [i, rx, ry] of [
    [2, 9, 5],
    [3, 5, 9],
  ]) {
    const points = [
      ...cues["act-orbits-" + i].keys.matchAll(/translate\(([-\d.]+)px,([-\d.]+)px\)/g),
    ].map((m) => m.slice(1).map(Number));
    assert.equal(points.length, 33);
    for (const [x, y] of points)
      assert.ok(Math.abs((x / rx) ** 2 + (y / ry) ** 2 - 1) < 0.001);
    assert.deepEqual(points[0], points.at(-1));
    paths.push(points);
  }
  for (const [i, [x, y]] of paths[0].entries())
    assert.ok(Math.hypot(x - paths[1][i][0], y - paths[1][i][1]) > 9);
});
test("the folded corner has matching crease endpoints at every size", () => {
  const poses = (i) =>
    [...cues["act-note-" + i].keys.matchAll(/d:path\("([^"]+)"/g)].map((m) => m[1]);
  const folds = poses(1),
    edges = poses(2);
  assert.equal(folds.length, 7);
  for (const [i, fold] of folds.entries()) {
    const [x, bottom, right, y] = fold.match(/[\d.]+/g).map(Number);
    assert.equal(bottom, 20);
    assert.equal(right, 20);
    assert.ok(edges[i].startsWith(`M${x} 20V${y + 1}a1 1 0 0 1 1 -1H20`));
  }
});
test("the missing glyph writes its crossed diagonals separately and keeps the four corners", () => {
  const art = render(library.notdef);
  assert.match(art, /data-ink="x0".*data-ink="x1"/);
  const frame = cues["act-notdef-1"].keys;
  assert.doesNotMatch(frame, /stroke-dash/);
  for (const [, d] of frame.matchAll(/d:path\("([^"]+)"/g))
    assert.equal(d.split("a2 2").length - 1, 4);
});

test("source refresh preserves the local paint order and pen clock but refreshes searchable text", () => {
  const local = {
    library: {
      letter: { source: "tabler", ink: "x" },
      hand: { source: "line" },
      plain: { source: "line" },
    },
    line: { hand: "local fingers", plain: "old" },
    outline: { letter: "two strokes" },
  };
  const fresh = {
    library: {
      letter: { source: "tabler", tags: "updated" },
      hand: { source: "line", ink: "check" },
      plain: { source: "line" },
    },
    line: { hand: "reordered", plain: "upstream" },
    outline: { letter: "one path" },
  };
  const actions = new Set(["hand"]);
  keepDrawings(fresh, local, actions);
  assert.deepEqual(fresh.library.letter, { source: "tabler", tags: "updated", ink: "x" });
  assert.equal(fresh.outline.letter, "two strokes");
  assert.equal(fresh.line.hand, "local fingers");
  assert.equal(fresh.library.hand.ink, undefined);
  assert.equal(fresh.line.plain, "upstream");
  delete fresh.line.hand;
  assert.throws(
    () => keepDrawings(fresh, local, actions),
    /changed drawing source for hand/,
  );
});

function pathPoses(name, cue) {
  return [
    ...cues[`act-${name}-${cue}`].keys.matchAll(/([\d.]+)%\{d:path\("([^"]+)"/g),
  ].map(([, t, d]) => [Number(t), ...d.match(/-?[\d.]+/g).map(Number)]);
}
test("six panning landscapes anchor both ends and keep the rear peak on the front slope", () => {
  for (const [suffix, edge] of [
    ["", 3],
    ["-alt", 3],
    ["-circle", 4],
    ["-pentagon", 4],
    ["-hexagon", 3.5],
    ["-square-rounded", 3.5],
  ]) {
    const name = "photo" + suffix,
      base = 19 - edge - (suffix === "-alt" ? 1 : 0);
    const front = pathPoses(name, 1),
      rear = pathPoses(name, 2);
    assert.equal(front.length, 7);
    assert.equal(front.length, rear.length);
    for (const [i, [t, l, y, x0, y0, ...tail]] of front.entries()) {
      const [time, jx, jy, ...end] = rear[i];
      assert.equal(t, time);
      assert.deepEqual([l, y], [edge, base]);
      assert.deepEqual(end.slice(-2), [24 - edge, base]);
      // A constant interpolation parameter keeps the join valid between keyframes.
      for (const [j, a, b] of [
        [jx, x0 + tail.at(-4), tail.at(-2)],
        [jy, y0 + tail.at(-3), tail.at(-1)],
      ]) {
        assert.ok(Math.abs(j - (0.4 * a + 0.6 * b)) < 1e-6, name);
      }
    }
  }
});
test("the comparison handle follows both crop edges without dragging either far corner", () => {
  const tracks = [1, 2, 3, 4, 5].map((i) => pathPoses("photo-compare", i));
  assert.equal(tracks[4].length, 7);
  for (const [i, [t, x]] of tracks[4].entries()) {
    const [left, right, near, far] = tracks.map((rows) => rows[i]);
    assert.equal(left[0], t);
    assert.equal(left[1], x);
    assert.equal(left.at(-1), x);
    assert.equal(right[1], x + 4);
    assert.equal(right.at(-1), x + 4);
    assert.equal(near[3] + near.at(-2), x);
    assert.equal(far[1], x + 4);
  }
});
test("piano key travel and divider endpoints agree throughout each chord", () => {
  for (const i of [1, 3]) {
    const divider = pathPoses("piano", i),
      key = pathPoses("piano", i + 1);
    assert.equal(key.length, 10);
    for (const [j, [t, x, y, end]] of divider.entries()) {
      assert.equal(y, 19);
      assert.deepEqual(key[j], [t, x - 1, 5, end, 2, 5]);
    }
  }
});
test("sports poses keep the shoulder joint on the torso throughout each play", () => {
  for (const [name, torso, arm] of [
    ["play-football", 2, 3],
    ["play-handball", 1, 2],
    ["play-basketball", 3, 4],
  ]) {
    const body = pathPoses(name, torso),
      limbs = pathPoses(name, arm);
    assert.ok(body.length >= 7);
    for (const [i, row] of body.entries()) {
      const line = limbs[i];
      assert.equal(row[0], line[0]);
      const shoulder =
        name === "play-basketball"
          ? [line[1] + 5.5, line[2] - 4]
          : name === "play-football"
            ? line.slice(4, 6)
            : line.slice(5, 7);
      shoulder.forEach((v, j) => assert.ok(Math.abs(v - row.at(j - 2)) < 1e-6, name));
    }
  }
});
test("the faint rank rides on its card and uses one paint operation across intersections", () => {
  for (const [rank, count] of [
    ["a", 2],
    ["j", 1],
    ["k", 3],
    ["q", 2],
  ]) {
    const name = "play-card-" + rank;
    const card = render(library[name])
      .split(`data-step="act-${name}-1">`)[1]
      .split("</g>")[0];
    const strokes = [...card.matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]).slice(3);
    assert.equal(strokes.length, count + 1);
    assert.equal(strokes.pop(), strokes.join(""));
    assert.match(cues[`act-${name}-2`].keys, /opacity:\.36/);
  }
  assert.match(render(library.prescription), /data-ink="x0".*data-ink="x1"/);
});
test("polygon edges stop at the rim of each moving vertex", () => {
  const nodes = [1, 2, 3, 4].map((j) => pathPoses("polygon", j));
  for (const [j, [a, b]] of [
    [2, 0],
    [0, 1],
    [1, 3],
    [3, 2],
  ].entries()) {
    const edge = pathPoses("polygon", 5 + j);
    assert.equal(edge.length, 6);
    for (const [i, [t, x, y, u, v]] of edge.entries()) {
      for (const [index, r, s] of [
        [a, x, y],
        [b, u, v],
      ]) {
        const [time, l, cy] = nodes[index][i];
        assert.equal(time, t);
        assert.ok(Math.abs(Math.hypot(r - l - 2, s - cy) - 2) < 1e-6);
      }
    }
  }
});
test("the pool waves travel in phase with a constant gap between every pair of controls", () => {
  const low = pathPoses("pool", 1),
    high = pathPoses("pool", 2);
  assert.equal(low.length, 25);
  low.forEach(([t, ...coords], i) => {
    const [time, ...other] = high[i];
    assert.equal(time, t);
    assert.equal(coords.length, 62);
    coords.forEach((v, j) => assert.ok(Math.abs(v - other[j] - (j % 2) * 4) < 1e-6));
  });
});
test("pump stem follows the nozzle while the bottom stays on the bottle", () => {
  const top = pathPoses("pump-bottle", 1),
    stem = pathPoses("pump-bottle", 2);
  assert.equal(top.length, 7);
  top.forEach(([t, , y], i) => assert.deepEqual(stem[i], [t, 12, y, 8]));
});
test("the aperture has eight spokes with one moving end on its rim", () => {
  const ring = pathPoses("reference-image", 9);
  assert.equal(ring.length, 8);
  for (let k = 1; k <= 8; k++) {
    const spoke = pathPoses("reference-image", k);
    ring.forEach(([t, , , r], i) => {
      const [time, x, y, u, v] = spoke[i];
      assert.equal(time, t);
      const radii = [Math.hypot(x - 12, y - 12), Math.hypot(u - 12, v - 12)];
      assert.ok(Math.abs(Math.min(...radii) - r) < 1e-6);
      assert.ok(Math.max(...radii) > 7.5);
    });
  }
});
test("each corner changes radius about two fixed tangent lines", () => {
  for (const side of ["bottom", "top"])
    for (const end of ["left", "right"]) {
      const rows = pathPoses(`radius-${side}-${end}`, 1);
      assert.equal(rows.length, 7);
      for (const [, x, y, a, b, r, s, , , , u, v, l, m] of rows) {
        assert.equal(r, s);
        assert.ok(Math.abs(Math.hypot(a - x, b - y) + r - 14) < 1e-6);
        assert.ok(Math.abs(Math.hypot(u - l, v - m) + r - 14) < 1e-6);
        assert.ok(Math.abs(Math.hypot(a - u, b - v) - Math.SQRT2 * r) < 1e-6);
      }
    }
});
test("receipt guides composite once, after the paper has advanced and before the pen lands", () => {
  for (const type of [
    "bitcoin",
    "dollar",
    "pound",
    "rupee",
    "euro",
    "yen",
    "yuan",
    "tax",
  ]) {
    const name = "receipt-" + type;
    const ds = [...render(library[name]).matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]);
    const guide = ds.pop();
    ds.splice(type === "tax" ? 3 : 0, 1);
    const parts = guide.match(/M[^M]*/g);
    assert.deepEqual(parts.sort(), ds.sort());
    assert.match(cues[`act-${name}-3`].keys, /39%\{opacity:0\}45%,84%\{opacity:\.36\}/);
    let prior = 44;
    for (const k of ds.keys()) {
      const keys = cues[`act-${name}-${k + 4}`].keys;
      const start = Number(keys.match(/14%,(\d+)%/)[1]);
      assert.ok(prior < start, name);
      prior = Number(keys.match(/(\d+)%\{stroke-dashoffset:0\}/)[1]);
    }
    assert.equal(prior, 83);
  }
});
test("both swing ropes meet the outer rim and leave air between the rings", () => {
  const art = render(library.rings);
  const tracks = [1, 2].map((i) => {
    const { origin, keys } = cues[`act-rings-${i}`];
    const x = 10 * i - 3;
    assert.equal(origin, `${x}px 4px`);
    assert.ok(art.includes(`M${x} 14V4`));
    const angles = [...keys.matchAll(/rotate\(([-.\d]+)deg\)/g)].map((m) => Number(m[1]));
    return Math.max(
      0,
      ...angles.map((a) => 13 * Math.sin((a * Math.PI) / 180) * (i === 1 ? -1 : 1)),
    );
  });
  assert.ok(10 - tracks[0] - tracks[1] > 9);
});
test("all three ripples travel together at a steady rate between phase samples", () => {
  const rows = [1, 2, 3].map((j) => pathPoses("ripple", j));
  assert.equal(rows[0].length, 17);
  for (const [k, d] of rows[0].entries()) {
    assert.equal(d.length, 19);
    for (const [j, h] of [
      [1, 10],
      [2, 5],
    ]) {
      d.forEach((p, i) =>
        assert.ok(Math.abs(rows[j][k][i] - p - (i > 0 && i % 2 === 0 ? h : 0)) < 1e-6),
      );
    }
  }
  assert.equal(
    cues["act-ripple-1"].keys.match(/animation-timing-function:linear/g).length,
    17,
  );
});
test("the moving ruler and its end stops share both endpoints", () => {
  const left = pathPoses("ruler-measure", 1),
    right = pathPoses("ruler-measure", 3);
  const span = pathPoses("ruler-measure", 2);
  assert.equal(span.length, 7);
  span.forEach(([t, x, y, u], i) => {
    assert.equal(y, 5);
    assert.ok(u - x >= 8);
    assert.deepEqual(left[i], [t, x, 3, 7]);
    assert.deepEqual(right[i], [t, u, 3, 7]);
  });
});
test("running arm and torso share a shoulder and keep the head the same distance away", () => {
  for (const name of ["run", "run-sprint"]) {
    const torso = pathPoses(name, 3),
      arm = pathPoses(name, 4),
      head = pathPoses(name, 1);
    assert.equal(torso.length, 15);
    for (const [i, v] of torso.entries()) {
      const [t, x, y] = head[i];
      assert.equal(t, v[0]);
      assert.deepEqual(v.slice(-2), arm[i].slice(5, 7));
      assert.ok(Math.abs(v.at(-2) - x - 0.993) < 1e-6);
      assert.equal(v.at(-1), y + 3);
    }
  }
});
test("schema branches end at the moving walls of all four nodes", () => {
  const nodes = Array.from({ length: 7 }, (_, k) => pathPoses("schema", k + 1));
  assert.equal(nodes[0].length, 6);
  nodes[3].forEach(([t, x, y], i) => {
    const [top, right, base, , across, upper, lower] = nodes.map((a) => a[i]);
    assert.equal(x, top[1]);
    assert.equal(x, base[1]);
    assert.equal(y, right[2]);
    assert.deepEqual(across, [t, x + 5, y + 2, right[1]]);
    assert.deepEqual(upper, [t, x + 2.5, 6, y]);
    assert.deepEqual(lower, [t, x + 2.5, y + 4, 18]);
  });
});
test("route and turn guides keep the line and arrowhead in one paint operation", () => {
  for (const name of [
    "route-alt-left",
    "route-alt-right",
    "s-turn-up",
    "s-turn-down",
    "s-turn-left",
    "s-turn-right",
  ]) {
    const body = render(library[name]);
    const guide = body.match(
      /<path d="([^"]+)" opacity="0"[^>]* data-step="act-[^"]+-1"/,
    );
    assert.ok(guide, name);
    assert.equal(guide[1].split("M").length, 3);
    assert.match(cues[`act-${name}-1`].keys, /opacity:\.36/);
  }
});
test("the seedling grows both leaves from the moving stalk", () => {
  const first = pathPoses("seedling", 1),
    second = pathPoses("seedling", 2),
    stalk = pathPoses("seedling", 3);
  assert.equal(first.length, 7);
  for (const [i, [t, x, y, size]] of first.entries()) {
    assert.ok(size > 0);
    assert.deepEqual(stalk[i], [t, 12, 20, y]);
    assert.equal(x, 12);
    assert.equal(first[i].at(-1), x);
    assert.equal(second[i][1], 12);
    assert.equal(second[i].at(-1), 12);
    assert.ok(Math.abs(second[i][2] - (y + size / 3 + 2)) < 1e-6);
  }
});
test("moving resize handles stay hollow and joined on all four sides", () => {
  const rows = Array.from({ length: 8 }, (_, i) => pathPoses("shape", i + 1));
  assert.equal(rows[0].length, 7);
  for (const [i, [t, l, y]] of rows[0].entries()) {
    const [, , base, far, left, top, bottom, right] = rows.map((series) => series[i]);
    const r = far[1] + 2,
      b = base[2];
    assert.deepEqual(left, [t, l + 2, y + 2, b - 2]);
    assert.deepEqual(top, [t, l + 4, y, r - 2]);
    assert.deepEqual(bottom, [t, l + 4, b, r - 2]);
    assert.deepEqual(right, [t, r, y + 2, b - 2]);
  }
});
test("the supporting foot stays planted and both ski boots pivot at the end of a leg", () => {
  for (const [name, idx, foot] of [
    ["snowboarding", 3, [16, 21]],
    ["skateboarding", 2, [14, 19]],
  ]) {
    const body = pathPoses(name, idx);
    assert.equal(body.length, name === "skateboarding" ? 8 : 7);
    for (const frame of body) assert.deepEqual(frame.slice(1, 3), foot);
  }
  const legs = pathPoses("ski-jumping", 1),
    other = pathPoses("ski-jumping", 2);
  for (const [j, [t, x, y, u, v]] of legs.entries()) {
    assert.deepEqual([x, y], [17, 17.5]);
    assert.deepEqual(other[j], [t, 7, 17.5, u, v]);
  }
  for (const [j, x] of [
    [7, 17],
    [6, 7],
  ])
    assert.equal(cues[`act-ski-jumping-${j}`].origin, `${x}px 17.5px`);
});
test("lettering and sketch guides stay a single compound path under the moving strokes", () => {
  for (const [name, count] of [
    ["sdk", 5],
    ["seo", 4],
    ["sort-a-z", 4],
    ["section-sign", 3],
    ["sketching", 1],
  ]) {
    const paths = [...render(library[name]).matchAll(/<path d="([^"]+)"/g)].map(
      (m) => m[1],
    );
    const guide = paths.pop();
    assert.equal(paths.length, count);
    assert.equal(paths.join(""), guide);
  }
});
test("sort labels write the upper glyph first over one composited guide", () => {
  for (const order of ["ascending", "descending"])
    for (const kind of ["letters", "numbers"]) {
      const name = `sort-${order}-${kind}`;
      const paths = [...render(library[name]).matchAll(/<path d="([^"]+)"/g)].map(
        (m) => m[1],
      );
      const guide = paths.pop();
      const ds = kind === "letters" ? paths.slice(0, 3) : paths.slice(2);
      assert.deepEqual(guide.match(/M[^M]*/g).sort(), ds.toSorted());
      assert.ok(Number(guide.match(/^M[\d.]+ ([\d.]+)/)[1]) <= 10);
      if (kind === "letters") assert.match(ds[1], /^M15 (7|18)h4$/);
    }
});
test("all four moving arrowheads meet their stems throughout extension and recoil", () => {
  for (const dir of ["left", "right", "up", "down"]) {
    const name = "square-rounded-arrow-" + dir;
    const head = pathPoses(name, 1),
      stem = pathPoses(name, 2);
    assert.equal(stem.length, 7);
    for (const [i, [t, , , x, y]] of head.entries()) {
      assert.equal(t, stem[i][0]);
      assert.deepEqual(stem[i].slice(3), [x, y]);
    }
  }
});
test("the equator stays pinned at both poles while changing hemisphere", () => {
  const rows = pathPoses("sphere", 1);
  assert.equal(rows.length, 7);
  for (const [, x, y, , , dx, , u, v, , , end, dy] of rows) {
    assert.deepEqual([x, y, u, end], [3, 12, 9, 9]);
    assert.equal(v + dy, 0);
    assert.equal(dx, 4.03);
    assert.ok(Math.abs(v) < 7);
  }
});
test("all six spider legs stay attached to their respective sides of the head", () => {
  for (let j = 1; j <= 6; j++) {
    const rows = pathPoses("spider", j);
    assert.equal(rows.length, 9);
    for (const row of rows) assert.deepEqual(row.slice(-2), [j <= 3 ? 10 : 14, 11]);
  }
});
test("square hatching stays between the moving divider and right edge", () => {
  const [divider, ...lines] = [1, 2, 3, 4, 5].map((i) => pathPoses("square-half", i));
  assert.equal(divider.length, 7);
  for (const [j, [t, x]] of divider.entries())
    for (const line of lines) {
      const [time, u, , v] = line[j];
      assert.equal(t, time);
      assert.ok(x <= u && u < v && v <= 20);
    }
});
test("every swipe joins the fingertip, tail and arrowhead at the same two points", () => {
  for (const dir of ["up", "down", "left", "right"]) {
    const name = "swipe-" + dir;
    const [finger, line, head] = [1, 2, 3].map((j) => pathPoses(name, j));
    assert.equal(finger.length, 7);
    for (const [i, [t, x, y, u, v]] of line.entries()) {
      assert.equal(t, finger[i][0]);
      assert.deepEqual(finger[i].slice(8, 10), [x, y]);
      assert.deepEqual(head[i].slice(3, 5), [u, v]);
    }
  }
});
test("overlapping tiles hide the rear outline up to the front edges", () => {
  for (const name of ["squares", "squares-diagonal", "squares-selected"]) {
    const back = pathPoses(name, name === "squares-selected" ? 5 : 2),
      front = pathPoses(name, 1);
    assert.equal(back.length, 7);
    for (const [i, [t, x, y]] of front.entries()) {
      assert.equal(back[i][0], t);
      assert.equal(back[i].at(-1), x);
      assert.ok(Math.abs(back[i][2] - y + 2) < 1e-6);
      assert.ok(back[i][3] < back[i][2]);
    }
  }
});
test("sun rays share one rotation so the diagonal spokes cannot overtake the axial ones", () => {
  for (const name of ["sun-high", "sun-low"]) {
    const svg = render(library[name]);
    assert.equal(svg.match(new RegExp(`data-step="act-${name}-2"`, "g")).length, 8);
  }
});
test("table column hatches stay pinned to the divider as it moves", () => {
  const edges = Array.from({ length: 6 }, (_, i) => pathPoses("table-column", i + 1));
  assert.equal(edges[1].length, 7);
  for (const [j, [t, x]] of edges[1].entries()) {
    const [top, , first, second, third, last] = edges.map((rows) => rows[j]);
    assert.equal(top[1], x);
    assert.equal(first[0], t);
    assert.ok(first[1] < x);
    assert.ok(last[3] < x);
    for (const line of [second, third, last]) assert.equal(line[1], x);
  }
});
test("sticker smile and fold return to their resting curves", () => {
  for (const j of [1, 2]) {
    const rows = pathPoses("sticker-smile", j);
    assert.equal(rows.length, 7);
    assert.deepEqual(rows[0].slice(1), rows.at(-1).slice(1));
  }
});

test("badge tables retain a continuous divider clear of the open corner", () => {
  for (const suffix of [
    "dollar",
    "down",
    "exclamation",
    "export",
    "heart",
    "import",
    "options",
    "pause",
    "pin",
    "question",
    "share",
    "shortcut",
    "spark",
    "star",
    "up",
  ]) {
    const rows = pathPoses("table-" + suffix, 2);
    assert.equal(rows.length, 7);
    for (const [, x, y, end] of rows) {
      assert.ok(x >= 7 && x <= 11);
      assert.equal(y, 3);
      assert.equal(end, suffix === "shortcut" ? 14 : 21);
    }
  }
});
test("the hatches on the table row land exactly on the horizontal rule", () => {
  const rows = pathPoses("table-row", 5);
  assert.equal(rows.length, 7);
  for (const k of [2, 3, 4, 6])
    for (const [j, [t, , y]] of rows.entries()) {
      const p = pathPoses("table-row", k)[j];
      assert.equal(p[0], t);
      assert.equal(k === 6 ? p[2] : p.at(-1), y);
    }
});
test("the liquid stays horizontal and meets both tube walls", () => {
  const rows = pathPoses("test-pipe", 1);
  assert.equal(rows.length, 7);
  for (const [, x, y, u] of rows) {
    assert.equal(x + y, 20);
    assert.equal(u + y, 28);
  }
});
test("the direction arrow follows its moving endpoint for both writing systems", () => {
  for (const side of ["ltr", "rtl"]) {
    const id = "text-direction-" + side;
    const shaft = pathPoses(id, 1);
    assert.equal(shaft.length, 6);
    for (const [i, [t, , , x, y]] of pathPoses(id, 2).entries()) {
      assert.equal(t, shaft[i][0]);
      assert.equal(y, shaft[i][2]);
      assert.equal(x, shaft[i][side === "rtl" ? 1 : 3]);
    }
  }
});
test("grammar and TeX retain their dedicated pen clocks while the letters draw", () => {
  assert.equal(library["text-grammar"].ink, "check");
  assert.equal(library.tex.ink, "x");
  for (const name of [
    "text-grammar",
    "tex",
    "tallymarks",
    "taiwan-dollar",
    "tax",
    "tax-euro",
    "tax-pound",
  ]) {
    const guide = render(library[name]).match(
      /<path [^>]*opacity="0" [^>]*data-step="[^"]+-1"[^>]*\/>/g,
    );
    assert.equal(guide.length, 1);
    assert.ok(guide[0].match(/M/g).length >= 2);
  }
});

test("scan bar and recognized stem share their moving intersection", () => {
  const bar = pathPoses("text-recognition", 2);
  assert.equal(bar.length, 6);
  for (const [j, [t, x, , y]] of pathPoses("text-recognition", 3).entries()) {
    assert.equal(t, bar[j][0]);
    assert.equal(y, bar[j][2]);
    assert.ok(Math.abs(x * 2 - bar[j][1] - bar[j][3]) < 1e-6);
  }
});
test("resize handles track all four edges of the bounding box", () => {
  const rows = Array.from({ length: 8 }, (_, i) => pathPoses("text-resize", i + 1));
  assert.equal(rows[0].length, 7);
  for (const j of rows[0].keys()) {
    const [a, b, c, d, l, t, u, r] = rows.map((line) => line[j]);
    assert.deepEqual(l.slice(1), [a[1] + 2, a[2] + 2, c[2] - 2]);
    assert.deepEqual(r.slice(1), [b[1] + 2, b[2] + 2, d[2] - 2]);
    assert.deepEqual(t.slice(1), [a[1] + 4, a[2], b[1]]);
    assert.deepEqual(u.slice(1), [c[1] + 4, c[2], d[1]]);
  }
});
test("the two hooks of the wrapping arrow meet between the column rules", () => {
  const bend = pathPoses("text-wrap-column", 1);
  assert.equal(bend.length, 6);
  for (const [j, [t, x, y]] of pathPoses("text-wrap-column", 2).entries()) {
    assert.equal(t, bend[j][0]);
    assert.equal(x, bend[j].at(-3) + 2);
    assert.equal(y, 17);
    assert.ok(x - 2 > pathPoses("text-wrap-column", 3)[j][1] + 3);
    assert.ok(bend[j][3] + 6 < pathPoses("text-wrap-column", 4)[j][1]);
  }
});
test("tic tac toe gives each X two strokes and leaves a turn for each O", () => {
  const css = motionCSS();
  assert.match(css, /tic-tac".+x0"\]\{--sb-delay:1120ms/);
  assert.match(css, /tic-tac".+x1"\]\{--sb-delay:1350ms/);
  assert.match(
    render(library["tic-tac"]),
    /data-ink="x0".*data-ink="x1".*data-ink="x0".*data-ink="x1"/,
  );
  assert.match(cues["act-tic-tac-1"].keys, /21%\{opacity:0/);
  assert.match(cues["act-tic-tac-2"].keys, /71%\{opacity:0/);
});
test("both necks touch the tilting coin jar rim at every keyframe", () => {
  for (const name of ["tip-jar", "tip-jar-pound", "tip-jar-euro"]) {
    const n = name === "tip-jar" ? 5 : 4;
    const wall = pathPoses(name, n),
      rim = pathPoses(name, n + 1);
    assert.equal(wall.length, 7);
    for (const [j, [t, x, y, u, v]] of rim.entries()) {
      const f = (a) => y + ((a - x) * (v - y)) / (u - x);
      assert.equal(t, wall[j][0]);
      assert.ok(Math.abs(wall[j].at(-1) - f(7)) < 1e-6);
      assert.ok(Math.abs(wall[j][2] - f(17)) < 1e-6);
    }
  }
});
test("topology connections start and end on a port, including diagonal spokes", () => {
  for (const [kind, n, m] of [
    ["complex", 5, 5],
    ["full", 4, 6],
    ["full-hierarchy", 5, 8],
    ["ring", 4, 4],
    ["star", 5, 4],
    ["star-ring", 5, 8],
  ]) {
    const all = Array.from({ length: n + m }, (_, i) =>
      pathPoses("topology-" + kind, i + 1),
    );
    assert.equal(all[0].length, 7);
    for (const j of all[0].keys()) {
      const ports = all.slice(0, n).map((rows) => [rows[j][1] - 2, rows[j][2]]);
      for (const line of all.slice(n)) {
        const [, x, y, u, v] = line[j];
        for (const [a, b] of [
          [x, y],
          [u, v],
        ]) {
          const d = Math.min(...ports.map(([p, q]) => Math.hypot(p - a, q - b)));
          assert.ok(d >= 1.999 && d <= 2.13, kind);
        }
      }
    }
  }
});

test("transition and transfer arrows retain a joined stem and tip", () => {
  for (const dir of [
    "transition-top",
    "transition-left",
    "transition-right",
    "transition-bottom",
    "transfer-in",
    "transfer-out",
  ]) {
    const stem = pathPoses(dir, 1),
      tip = pathPoses(dir, 2);
    assert.equal(stem.length, 7);
    for (const [j, [t, , , x, y]] of stem.entries()) {
      assert.equal(t, tip[j][0]);
      assert.deepEqual([x, y ?? stem[j][2]], tip[j].slice(3, 5));
    }
  }
});
test("treadmill and hiking feet articulate at the same hip as the torso", () => {
  for (const name of ["treadmill", "trekking"]) {
    const feet = pathPoses(name, 2),
      body = pathPoses(name, 3);
    assert.equal(feet.length, name === "treadmill" ? 13 : 8);
    for (const [i, row] of feet.entries()) {
      assert.equal(body[i][0], row[0]);
      assert.deepEqual(row.slice(-2), body[i].slice(5, 7));
    }
  }
});
test("the hiking pole grip and tip travel with the hiker's hand", () => {
  const arm = pathPoses("trekking", 3),
    pole = pathPoses("trekking", 5);
  for (const [i, [t, x, y]] of pathPoses("trekking", 6).entries()) {
    assert.equal(pole[i][0], t);
    assert.equal(pole[i][1], x + 1);
    assert.equal(pole[i][1], arm[i].at(-2));
    assert.ok(Math.abs(pole[i][2] + 8 - y) < 1e-6);
    assert.ok(Math.abs(pole[i][2] + 2 - arm[i].at(-1)) < 1e-6);
  }
});
test("the rear triangle breaks precisely behind the nearer peak", () => {
  const edge = pathPoses("triangles", 1);
  assert.equal(edge.length, 7);
  const shifts = [
    ...cues["act-triangles-2"].keys.matchAll(
      /([0-9]+)%\{transform:translateX\(([-.\d]+)px\)/g,
    ),
  ].map((m) => m.slice(1).map(Number));
  assert.equal(shifts.length, 5);
  for (const [j, [t, dx]] of shifts.entries()) {
    const line = edge[j + 1];
    assert.equal(line[0], t);
    assert.equal(line[1], 16.52 + dx);
    assert.equal(line.at(-1), 11.48 + dx);
  }
});
test("the umbrella opens from straight seams to a curved canopy attached at the shaft", () => {
  const cloth = pathPoses("umbrella-closed", 1);
  assert.equal(cloth.length, 7);
  for (const [i, [t, x, y]] of pathPoses("umbrella-closed", 2).entries()) {
    assert.equal(t, cloth[i][0]);
    assert.deepEqual(cloth[i].slice(-6, -4), [x, y]);
    assert.equal(cloth[i][2], y);
  }
});
test("the trailer load and bed pitch around the same axle", () => {
  const a = cues["act-utility-trailer-1"],
    b = cues["act-utility-trailer-3"];
  assert.equal(b.origin, a.origin);
  assert.ok(b.keys.startsWith(a.keys));
});

test("every rotating longitude meets the poles and crosses the seam out of sight", () => {
  for (const name of [
    "world",
    "world-longitude",
    "world-download",
    "world-upload",
    ...JSON.parse(browserData())
      .slice(-42)
      .map((e) => e.name)
      .filter((name) => name.startsWith("world-")),
  ]) {
    const n = name === "world-longitude" ? 5 : 4;
    const lit = Array(33).fill(0);
    for (let i = 1; i <= n; i++) {
      const paths = pathPoses(name, i);
      const alpha = [...cues[`act-${name}-${i}`].keys.matchAll(/opacity:([0-9.]+)/g)].map(
        (m) => Number(m[1]),
      );
      assert.equal(paths.length, 33);
      assert.equal(alpha.length, 33);
      for (const [j, row] of paths.entries()) {
        assert.deepEqual(row.slice(1, 3), [12, 3]);
        assert.deepEqual(row.slice(-2), [12, 21]);
        assert.ok(row[7] > 3 && row[7] < 21);
        if (j && Math.abs(paths[j - 1][7] - row[7]) > 9)
          assert.equal(alpha[j - 1] + alpha[j], 0);
        if (alpha[j] > 0.7) lit[j]++;
      }
    }
    assert.ok(lit.every((n) => n >= 1));
  }
});
test("latitude chords land on the rim at every keyed height", () => {
  for (let i = 1; i <= 3; i++) {
    const rows = pathPoses("world-latitude", i);
    assert.equal(rows.length, 6);
    for (const [, x, y, u] of rows) {
      assert.ok(Math.abs(x + u - 24) < 1e-6);
      assert.ok(Math.abs(Math.hypot(x - 12, y - 12) - 9) < 0.001);
    }
  }
});
test("world map coastlines meet on the same seam exactly one turn apart", () => {
  const svg = render(library["world-map"]);
  assert.ok(svg.includes("translate(-24 0)"));
  assert.equal(svg.match(/data-step="act-world-map-1"/g).length, 6);
  assert.match(cues["act-world-map-1"].keys, /100%\{transform:translateX\(24px\)/);
  assert.ok(svg.includes('clip-path="url(#'));
});
test("wind turbine blades and their mast mask rotate about one hub", () => {
  const svg = render(library["wind-turbine"]);
  assert.equal(svg.match(/data-step="act-wind-turbine-1"/g).length, 4);
  assert.equal(cues["act-wind-turbine-1"].origin, "12px 11px");
  assert.match(svg, /<mask .*?act-wind-turbine-1.*?<\/mask>/);
});
test("windsock stripes meet both curved hems even when the cloth is slack", () => {
  const sock = pathPoses("windsock", 1);
  assert.equal(sock.length, 7);
  const at = (a, b, c, t) => a * (1 - t) ** 2 + 2 * b * t * (1 - t) + c * t * t;
  for (const k of [1, 2])
    for (const [i, [time, x, y, u, v]] of pathPoses("windsock", k + 1).entries()) {
      const s = sock[i],
        t = k / 3;
      assert.equal(time, s[0]);
      assert.equal(x, u);
      assert.ok(Math.abs(x - at(s[1], s[3], s[5], t)) < 1e-5);
      assert.ok(Math.abs(y - at(s[12], s[10], s[8], t)) < 1e-5);
      assert.ok(Math.abs(v - at(s[2], s[4], s[6], t)) < 1e-5);
    }
});
test("each wiper stays inside its windscreen arc", () => {
  for (const y of [18, 20]) {
    const rows = pathPoses(y === 18 ? "wiper" : "wiper-wash", 1);
    assert.equal(rows.length, 8);
    for (const [, x, v, u, w] of rows) {
      assert.deepEqual([x, v], [12, y]);
      assert.ok(Math.hypot(u - 12, w - y + 1.06) <= 12.01);
    }
  }
});
test("the two Bezier tangent arms terminate on the handles", () => {
  const left = pathPoses("vector-bezier", 6),
    right = pathPoses("vector-bezier", 7);
  assert.equal(left.length, 7);
  for (const [i, [t, x, y, u, v]] of left.entries()) {
    assert.deepEqual([x, u], [10, 4]);
    assert.equal(pathPoses("vector-bezier", 8)[i][2], v);
    assert.deepEqual(right[i], [t, 20, pathPoses("vector-bezier", 9)[i][2], 14, y]);
  }
});

test("each reviewed badge has its own subject layer and a stationary corner crop", () => {
  for (const name of badgeLayers) {
    const e = library[name];
    assert.equal(e.source, "badge", name);
    for (const muted of [false, true]) {
      const svg = render(e, 16, muted);
      const [base, mark] = svg.split("data-mark=");
      assert.ok(base.includes('data-step="act-subject-' + e.base + "-"), name);
      assert.equal((base.match(/opacity="0\.(?:58|8)"/g) || []).length, 1, name);
      assert.doesNotMatch(
        base,
        /<clipPath[^>]*data-step|<g clip-path="[^"]+"[^>]*data-step/,
      );
      if (["x", "check"].includes(e.mark)) {
        assert.match(mark, /data-ink=/);
        assert.doesNotMatch(mark, /data-step=/);
      } else assert.ok(mark.includes('data-step="act-symbol-' + e.mark + "-"), name);
    }
  }
});
test("the ECG returns above the cutout instead of exposing a disconnected tail", () => {
  const frames = pathPoses("subject-activity", 1);
  assert.equal(frames.length, 8);
  for (const [, x, y, , peak, high, trough, low, , back, tail] of frames) {
    assert.ok(x < peak && peak < trough && trough < 11);
    assert.ok(high < y && low > y);
    assert.ok(back + 1 < 12 && tail === 22);
  }
});
test("writing and signing bind the nib and dash to the same path and timing", () => {
  for (const name of ["writing", "writing-sign"]) {
    const draw = cues[`act-${name}-2`].keys;
    const pen = cues[`act-${name}-3`].keys;
    const path = pen.match(/offset-path:path\("([^"]+)"\)/)[1];
    assert.ok(render(library[name]).includes('d="' + path + '"'));
    assert.match(pen, /offset-anchor:18px 19px/);
    for (const k of [draw, pen]) {
      assert.ok(k.includes("19%{"));
      assert.ok(k.includes("81%{"));
      assert.ok(k.includes("cubic-bezier(.38,.05,.31,.98)"));
    }
  }
});
test("the wrecking ball hangs exactly one radius below the last link", () => {
  const chain = pathPoses("wrecking-ball", 2);
  assert.equal(chain.length, 7);
  for (const [i, [t, x, y]] of pathPoses("wrecking-ball", 1).entries()) {
    assert.equal(chain[i][0], t);
    assert.ok(Math.abs(x + 2 - chain[i][1]) < 1e-6);
    assert.equal(y, chain[i][2] + 2);
    assert.ok(Math.abs(Math.hypot(x + 2 - 19, y - 6) - 7) < 1e-6);
  }
});

test("the archive lid stays on both walls and neither wall runs under the mark", () => {
  for (const name of ["archive-x", "subject-archive"]) {
    const walls = pathPoses(name, 2);
    const top = [
      ...cues[`act-${name}-1`].keys.matchAll(
        /([\d.]+)%\{transform:translateY\(([-.\d]+)px\)/g,
      ),
    ];
    assert.equal(walls.length, 7);
    assert.equal(top.length, 7);
    for (const [i, row] of walls.entries()) {
      assert.equal(row[0], Number(top[i][1]));
      assert.ok(Math.abs(row[2] - 7 - Number(top[i][2])) < 1e-6);
      assert.equal(row.at(-1), row[2]);
      assert.equal(row.at(-4), row.at(-2));
      assert.ok(row.at(-2) < 12 && row.at(-2) - row[2] > 2.5);
    }
  }
});
test("both halves of a turning arrow meet the shaft through the bend", () => {
  for (const dir of ["arrow-back-up", "arrow-forward-up"]) {
    const stem = pathPoses(dir, 2);
    assert.equal(stem.length, 7);
    for (const [i, [t, , , x, y]] of pathPoses(dir, 1).entries()) {
      assert.deepEqual(stem[i].slice(0, 3), [t, x, y]);
      assert.ok(Math.abs(y + stem[i].at(-2) - 18) < 1e-6);
    }
  }
});
test("diagonal vanes share a single point with the travelling shaft", () => {
  for (const dir of ["down-left", "down-right", "up-left"]) {
    const rows = pathPoses("arrow-" + dir, 1);
    assert.equal(rows.length, 7);
    for (const [, , , x, y, , , a, b] of rows) assert.deepEqual([x, y], [a, b]);
  }
});
test("opposite flows keep each tip on its own shaft at every keyframe", () => {
  for (const [dir, pairs] of [
    [
      "up-down",
      [
        [1, 2],
        [4, 3],
      ],
    ],
    [
      "down-up",
      [
        [1, 4],
        [3, 2],
      ],
    ],
    [
      "left-right",
      [
        [1, 4],
        [3, 2],
      ],
    ],
    [
      "right-left",
      [
        [1, 2],
        [4, 3],
      ],
    ],
  ]) {
    for (const [shaft, head] of pairs) {
      const id = "arrows-" + dir;
      const stems = pathPoses(id, shaft);
      assert.equal(stems.length, 8);
      for (const [j, [t, , , x, y]] of pathPoses(id, head).entries()) {
        assert.equal(stems[j][0], t);
        assert.deepEqual(stems[j].slice(3), [x, y]);
      }
    }
  }
});
test("merging branches feed into the vertical line behind its point", () => {
  for (const dir of ["left", "right"]) {
    const id = "arrow-merge-" + dir;
    const stem = pathPoses(id, 2);
    assert.equal(stem.length, 7);
    for (const [j, [t, , , , , , , x, y]] of pathPoses(id, 3).entries()) {
      assert.equal(t, stem[j][0]);
      assert.equal(stem[j][1], x);
      assert.ok(y > stem[j][3] && y < stem[j][2]);
    }
  }
});
test("the barber pole projects every stripe within both walls and rims", () => {
  const rows = pathPoses("subject-barber-pole", 1);
  assert.equal(rows.length, 33);
  for (const [, ...points] of rows) {
    for (let i = 0; i < points.length; i += 4) {
      const [x, y, u, v] = points.slice(i, i + 4);
      assert.ok(5.35 <= x && x <= u && u <= 10.35);
      assert.ok(4.3 <= v && v <= y && y <= 13.7);
      assert.ok(Math.abs(2 * (y - v) - (u - x)) < 1e-6);
    }
  }
});
test("corner marks leave both percent dots and only the left registration dot on a banknote", () => {
  for (const e of Object.values(library)) {
    if (e.source !== "badge") continue;
    if (e.base === "badge-percent")
      assert.equal(
        render(e)
          .split("<g data-mark")[0]
          .match(/<circle /g)?.length,
        2,
      );
    if (e.base === "banknote") assert.ok(!render(e).includes("ZM17 12A1"));
  }
});
test("both tips of a bent arrow follow the same moving elbow", () => {
  for (const dir of ["left-down", "right-down", "up-left", "up-right"]) {
    const key = "arrows-" + dir;
    const rows = pathPoses(key, 2);
    assert.equal(rows.length, 7);
    const h = ["left-down", "up-right"].includes(dir) ? 1 : 3;
    const a = pathPoses(key, h),
      b = pathPoses(key, 4 - h);
    for (const [i, [t, x, y, u, , , , , , dx, , v]] of rows.entries()) {
      assert.deepEqual([t, x, y], [a[i][0], a[i][3], a[i][4]]);
      assert.deepEqual([t, v], [b[i][0], b[i][4]]);
      assert.ok(Math.abs(u + dx - b[i][3]) < 1e-6);
    }
  }
});

test("battery segments fill from the left, drain in reverse and restore the saved level", () => {
  for (const [count, level] of ["empty", "low", "medium", "full"].entries()) {
    const base = "battery-" + level;
    const body = render(library[base + "-bolt"]).split("<g data-mark")[0];
    const bars = [
      ...body.matchAll(/<path [^>]*data-step="act-subject-battery-[^"]+"[^>]*\/>/g),
    ];
    assert.equal(bars.length, 3);
    bars.forEach(([tag], j) => {
      const id = `act-subject-${base}-${j + 1}`;
      assert.ok(tag.includes(id));
      assert.equal(tag.includes('opacity="0"'), j >= count);
      const keys = cues[id].keys;
      const on = Number(j < count);
      assert.ok(keys.startsWith(`0%{opacity:${on};`));
      assert.ok(keys.includes(`${31 + j * 7}%{opacity:1;`));
      assert.ok(keys.includes(`${58 + (2 - j) * 6}%{opacity:0;`));
      assert.ok(keys.includes(`100%{opacity:${on};`));
    });
  }
  assert.ok(!cues["act-battery-plus-1"].keys.includes("rotate("));
});
test("the large basket marks leave a closed eyelet on their left", () => {
  for (const mark of ["flame", "pin", "search", "share", "star"]) {
    const body = render(library["basket-" + mark]);
    assert.match(body, /M8\.15 14\.35a1\.72[^"]+Z"/);
  }
});
test("the ripple keeps both ends on the beaker walls", () => {
  const rows = pathPoses("subject-beaker", 1);
  assert.equal(rows.length, 7);
  for (const row of rows) {
    assert.equal(row[1], 6);
    assert.equal(row.at(-2), 18);
    for (const y of [row[2], row[4], row[6], row[8]]) assert.ok(y > 2 && y < 22);
  }
});

test("binder labels follow the cover projection around a fixed spine", () => {
  const cover = pathPoses("subject-binder", 1),
    labels = pathPoses("subject-binder", 2);
  assert.equal(cover.length, 7);
  for (const [i, [t, x, y, , , right, top]] of cover.entries()) {
    assert.deepEqual([t, x, y], [labels[i][0], 6.35, 1.8]);
    const k = (right - x) / 6.75,
      slope = (top - y) / 6.75;
    for (const [j, dist] of [2.45, 4.31, 2.45, 3.89].entries()) {
      assert.ok(Math.abs(labels[i][1 + 2 * j] - x - dist * k) < 1e-6);
      assert.ok(
        Math.abs(labels[i][2 + 2 * j] - (j < 2 ? 4.63 : 7.21) - dist * slope) < 1e-6,
      );
    }
  }
});
test("Bluetooth disconnection moves the slash and every mask copy together", () => {
  const [defs, art] = render(library["bluetooth-off"]).split("</defs>");
  const slash = "M4.207 4.207L19.793 19.793";
  assert.equal(defs.split(slash).length, 4);
  assert.ok(art.includes(slash));
  for (const block of [...defs.matchAll(/<mask [^>]+>.*?<\/mask>/g)]
    .map((m) => m[0])
    .concat(art)) {
    assert.match(block, /data-step="act-bluetooth-off-1"/);
    assert.ok(block.includes(`d="${slash}"`));
  }
});
test("the rider pedals twice with a planted hand and a bent knee", () => {
  const poses = pathPoses("bike-pin", 1);
  assert.equal(poses.length, 9);
  for (const [i, [, x, y, kneeX, kneeY, ...rest]] of poses.entries()) {
    assert.deepEqual(rest.slice(-5), [14, 8, 16, 11, 19]);
    assert.ok(y > kneeY + 1 && kneeX > rest[0] + 2.9);
    if (i % 4 === 0) assert.deepEqual([x, y], [12, 19]);
    if (i % 4 === 2) assert.ok(y < 16);
  }
});

test("both turning leaves hold the spine and clear it upper corner first", () => {
  const turns = pathPoses("subject-book-open", 1);
  assert.equal(turns.length, 12);
  let crossings = 0;
  for (const row of turns) {
    assert.deepEqual(row.slice(1, 3), [7.18, 5.07]);
    assert.deepEqual(row.slice(-2), [7.18, 13.59]);
    const upper = row[5],
      lower = row[9];
    assert.ok(lower >= upper);
    if (upper < 7.18 && lower > 7.18) crossings++;
  }
  assert.equal(crossings, 2);
});
test("the moving cover keeps its outer corner clear of the book plus", () => {
  const poses = pathPoses("book-plus", 1);
  assert.equal(poses.length, 7);
  for (let i = 1; i < poses.length; i++) {
    for (let k = 0; k <= 32; k++) {
      const [x, y] = poses[i]
        .slice(-2)
        .map((value, j) => (value * k) / 32 + poses[i - 1].at(j - 2) * (1 - k / 32));
      assert.ok(Math.hypot(x - 17, y - 16) > 2.65);
    }
  }
});
test("the unmuted bookmark is closed under the slash, with matching mask geometry", () => {
  const [defs, body] = render(library["bookmark-off"]).split("</defs>");
  const d = render(library.bookmark).match(/<path d="([^"]+)"/)[1];
  assert.ok(d.endsWith("Z"));
  assert.ok(body.includes(`d="${d}"`));
  for (const part of [defs, body]) {
    assert.ok(part.includes("M4.207 4.207L19.793 19.793"));
    assert.ok(part.includes('data-step="act-bookmark-off-2"'));
  }
});

test("an off stroke retracts its full-strength knockout without cross-fading", () => {
  for (const name of ["bookmark-off", "bluetooth-off"]) {
    const [defs, body] = render(library[name]).split("</defs>");
    const step = body.match(
      /<path d="M4.207 4.207L19.793 19.793"[^>]*data-step="([^"]+)"/,
    )[1];
    assert.ok(defs.includes(`data-step="${step}"`));
    assert.doesNotMatch(cues[step].keys, /opacity:/);
    assert.match(cues[step].keys, /stroke-dashoffset:1.6/);
  }
});
test("the solid border stays visible while the horizontal plus stroke starts", () => {
  for (const side of ["left", "right", "top", "bottom"]) {
    const edge = cues[`act-border-${side}-plus-3`].keys;
    assert.match(edge, /0%,34%,100%\{stroke-dasharray:1.4 1.4;stroke-dashoffset:0/);
  }
});

test("the wave meets both bottle walls throughout the pour", () => {
  const frames = pathPoses("subject-bottle", 1);
  assert.equal(frames.length, 7);
  for (const [, left, h, , , , middle, right, end] of frames) {
    assert.equal(left, 3.38);
    assert.equal(right, 10.47);
    assert.equal(middle, h);
    assert.equal(end, h);
    assert.ok(h >= 7.15 && h <= 11.37);
  }
});
test("the four windows on each facade stay outside the badge cut at maximum scale", () => {
  for (const key of ["building-check", "building-office-check"]) {
    const face = render(library[key]).split("<g data-mark")[0];
    const windows = [
      ...face.matchAll(/<circle cx="([.\d]+)" cy="([.\d]+)" r="([.\d]+)"/g),
    ];
    assert.equal(windows.length, 4);
    for (const [, x, y, r] of windows)
      assert.ok(Math.hypot(12 - x, 12 - y) > 4 + 1.22 * r);
  }
});
test("the walking legs stay anchored and stop before neighboring feet collide", () => {
  for (const name of ["bug-off", "bug-play"]) {
    const feet = [1, 2, 3, 4].map((i) => pathPoses(name, i));
    assert.equal(feet[0].length, 9);
    for (const [i, row] of feet[0].entries()) {
      for (const foot of feet) {
        assert.equal(foot[i][0], row[0]);
        assert.deepEqual(foot[i].slice(1, 3), foot[0].slice(1, 3));
      }
      assert.ok(feet[2][i][4] - row[4] > 2.8);
      assert.ok(feet[3][i][4] - feet[2][i][4] > 3.2);
    }
  }
  const [defs, art] = render(library["bug-off"]).split("</defs>");
  const step = 'data-step="act-bug-off-5"';
  assert.ok(art.includes(step));
  const masks = defs.match(/<mask [^>]+>.*?<\/mask>/g);
  assert.equal(masks.length, 6);
  for (const m of masks)
    assert.ok(m.includes(step) && m.includes("M3.207 3.207L20.793 20.793"));
});
test("each brightness ray starts at the same distance from the hub", () => {
  const paths = [...render(library["brightness-up"]).matchAll(/<path d="M(\d+) (\d+)l/g)];
  assert.equal(paths.length, 8);
  for (const [, x, y] of paths) assert.ok(Math.abs(Math.hypot(x - 12, y - 12) - 7) < 0.1);
});

test("reviewed off badges remove the diagonal cut with the slash", () => {
  const names = [...badgeLayers].filter((n) => library[n].mark === "off");
  assert.ok(names.includes("calendar-off"));
  for (const name of names) {
    const [defs, ...layers] = render(library[name]).split("</defs>");
    const art = layers.join("</defs>");
    assert.doesNotMatch(defs, /<clipPath/);
    const stroke = art.match(/<path [^>]*data-step="act-symbol-off-1"[^>]*\/>/)[0];
    assert.ok(defs.includes(stroke), name);
    assert.match(stroke, /pathLength="1"/);
    assert.match(defs, /stroke="#000" stroke-width="3\.82"/);
    assert.ok(art.startsWith(`<g mask="url(#sb-${name})"`));
  }
  assert.doesNotMatch(cues["act-symbol-off-1"].keys, /opacity:/);
});
test("each bus window shares the exact sill and roof heights", () => {
  const hull = pathPoses("bus-pin", 1);
  const windshield = pathPoses("bus-pin", 2);
  const sill = pathPoses("bus-pin", 3);
  assert.equal(hull.length, 7);
  for (const [i, [t, , y, x]] of sill.entries()) {
    const roof = hull[i][10];
    assert.deepEqual(windshield[i], [t, 16, roof, x, y]);
    for (const j of [4, 5])
      assert.deepEqual(pathPoses("bus-pin", j)[i], [t, j === 4 ? 7 : 12, roof, y]);
  }
});
test("the plug pulls its cable without detaching it from the socket", () => {
  const plug = [
    ...cues["act-subject-cable-1"].keys.matchAll(
      /([\d.]+)%\{transform:translate\(([-.\d]+)px,([-.\d]+)px\)/g,
    ),
  ];
  const wire = pathPoses("subject-cable", 2);
  assert.equal(plug.length, 7);
  for (const [i, [t, x, y]] of wire.entries()) {
    const [, u, dx, dy] = plug[i];
    assert.equal(t, +u);
    assert.equal(x, 5.86 + Number(dx));
    assert.equal(y, 10.21 + Number(dy));
  }
});
test("the cable car travels on a fixed wire with the pivot on the line", () => {
  const body = render(library["cable-car-clock"]);
  assert.match(body, /<path d="M1\.68 1\.97H14\.32"\/>/);
  assert.equal(body.match(/data-step="act-subject-cable-car-1"/g).length, 3);
  const hinge = cues["act-subject-cable-car-1"];
  assert.equal(hinge.origin, "8px 1.97px");
  assert.equal(hinge.keys.match(/translateX\([-.0-9]+px\) rotate/g).length, 6);
});
test("the mute slash clears five unbroken bars and reveals their full height", () => {
  const bars = render(library["audio-lines-off"])
    .split("</defs>")[1]
    .split("<g data-mark")[0];
  assert.equal(bars.match(/<path /g).length, 5);
  for (const i of [1, 2, 3, 4, 5]) {
    const frames = pathPoses("subject-audio-lines", i);
    assert.equal(frames.length, 8);
    for (const [, x, y, v] of frames) {
      assert.ok(y >= 1.2 && v <= 14.8 && v > y);
      if (i === 2) assert.equal(y, x);
      if (i === 3) assert.ok(y < x && v > x);
      if (i === 4) assert.equal(v, x);
    }
  }
});
test("the share vanes and bending stem meet throughout a camera capture", () => {
  const stem = pathPoses("symbol-share", 1),
    head = pathPoses("symbol-share", 2);
  assert.equal(stem.length, 6);
  for (const [i, [t, , , , , x, y]] of stem.entries()) {
    assert.equal(head[i][0], t);
    assert.deepEqual(head[i].slice(3, 5), [x, y]);
  }
});
test("closing the lens keeps it round and the flash in the same paint group", () => {
  const camera = render(library["camera-plus"])
    .split("</defs>")[1]
    .split("<g data-mark")[0];
  assert.match(
    camera,
    /<g [^>]*opacity="0.58"><path [^>]+\/><circle [^>]+act-subject-camera-1"\/><circle [^>]+act-subject-camera-2"\/><\/g>/,
  );
  const focus = cues["act-subject-camera-1"].keys;
  assert.match(focus, /stroke-width:3.62/);
  assert.doesNotMatch(focus, /scale\([^)]+,/);
  const [defs, body] = render(library["captions-off"]).split("</defs>");
  const slash = 'data-step="act-captions-off-3"';
  assert.ok(defs.includes(slash) && body.includes(slash));
});
test("the car window follows the suspension and the key turns around a solid shaft", () => {
  const roof = pathPoses("car-pin", 1);
  assert.equal(roof.length, 7);
  for (const [i, [t, , , , sill, , top, , , edge]] of roof.entries()) {
    assert.equal(edge, sill);
    assert.deepEqual(pathPoses("car-pin", 2)[i], [t, 3, sill, 18]);
    assert.deepEqual(pathPoses("car-pin", 3)[i], [t, 12, sill, top]);
  }
  const tooth = pathPoses("subject-car-key", 2);
  assert.equal(tooth.length, 7);
  assert.ok(tooth.some((row) => row.at(-1) > 6.4));
  for (const row of tooth)
    assert.deepEqual(row.slice(1, -1), [6.4, 8.49, 14, 6.4, 12.23]);
});
test("only the exposed edges of the rear banknote move and the seal stays whole", () => {
  for (const name of [...actions.keys()].filter(
    (n) =>
      n.startsWith("cash-") &&
      n !== "cash-coin" &&
      !n.includes("banknote") &&
      !n.includes("move") &&
      !n.includes("register"),
  )) {
    const poses = pathPoses(name, 1);
    assert.equal(poses.length, 7, name);
    for (const row of poses) {
      assert.equal(row[1], 6.25);
      assert.equal(row.at(-1), 8);
      assert.ok(row[2] >= 10.1 && row[2] <= 15.9);
      assert.ok(row.at(-3) >= 8.35 && row.at(-3) <= 18.9);
    }
    assert.match(
      render(library[name]),
      /M9.81 13a1.78 1.78 0 1 0 3.56 0a1.78 1.78 0 1 0 -3.56 0Z/,
    );
  }
});
test("the signature grows exactly to the bill editor's pencil tip", () => {
  const pen = [
    ...cues["act-cash-banknote-edit-4"].keys.matchAll(
      /([\d.]+)%\{transform:translate\(([-.\d]+)px,([-.\d]+)px\)/g,
    ),
  ];
  const line = pathPoses("cash-banknote-edit", 5);
  assert.equal(line.length, 4);
  for (const row of line) {
    const [, , x, y] = pen.find(([, t]) => Number(t) === row[0]);
    assert.deepEqual(row.slice(-2), [15 + Number(x), 22 + Number(y)]);
  }
});
test("the till feeds paper from the same slot on every beat", () => {
  const sheet = pathPoses("subject-cash-register", 1);
  assert.equal(sheet.length, 8);
  for (const row of sheet) {
    assert.deepEqual(row.slice(1, 3), [4.59, 6.49]);
    assert.equal(row.at(-1), 6.49);
    assert.equal(row[5], row[7]);
    assert.ok(row[5] > 1 && row[5] < 4.3);
  }
});
test("the chair back stays on the joint and both feet stay on the floor", () => {
  const back = [
    ...cues["act-subject-chair-1"].keys.matchAll(
      /([\d.]+)%\{transform:translateX\(([-.\d]+)px\)/g,
    ),
  ];
  assert.equal(back.length, 7);
  for (const [i, [, time, x]] of back.entries()) {
    assert.deepEqual(pathPoses("subject-chair", 2)[i], [
      +time,
      4.94 + Number(x),
      6.35,
      4.94,
      9.7,
      1.68,
      9.7,
      8.39,
    ]);
    const feet = pathPoses("subject-chair", 3)[i];
    assert.equal(feet[4], 14.02);
    assert.equal(feet[8], 14.02);
  }
});
test("both CCTV lens edges turn with the housing and its knockout", () => {
  const body = render(library["cctv-off"]);
  const step = 'data-step="act-subject-cctv-1"';
  assert.equal(body.split(step).length - 1, 3);
  assert.match(body, /<mask [^>]*c1-0[^>]*>.*?act-subject-cctv-1.*?<\/mask>/);
  assert.equal(cues["act-subject-cctv-1"].origin, "12px 10.36px");
});
test("both chart arrowheads share the projected tip at every turn", () => {
  for (const name of ["chart-line-up", "chart-line-down"]) {
    const points = pathPoses(name, 1),
      heads = pathPoses(name, 2);
    assert.equal(points.length, 6);
    for (const [i, row] of points.entries()) {
      assert.equal(row[0], heads[i][0]);
      assert.deepEqual(row.slice(-2), heads[i].slice(3, 5));
    }
  }
});
test("stack gutters remain constant and the funnel bars follow its sloping walls", () => {
  for (const j of [1, 2, 3]) {
    const columns = pathPoses("subject-chart-column-stacked", j);
    assert.equal(columns.length, 7);
    for (const [, x, base, a, u, b, top] of columns) {
      assert.equal(x, u);
      assert.ok(base > a && b > top);
      assert.ok(Math.abs(a - b - 2.16) < 1e-6);
    }
  }
  for (const j of [1, 2]) {
    const bars = pathPoses("subject-chart-funnel", j);
    assert.equal(bars.length, 6);
    for (const [, x, y, r] of bars) {
      const f = (y - 3.24) / (14.04 - 3.24);
      assert.ok(Math.abs(x - (1.76 + f * (4.244 - 1.76))) < 1e-6);
      assert.ok(Math.abs(r - (11.92 + f * (6.736 - 11.92))) < 1e-6);
    }
  }
});
test("each candlestick wick stops at its own body", () => {
  for (const j of [1, 2, 3]) {
    const candles = pathPoses("subject-chart-candlestick", j);
    assert.equal(candles.length, 7);
    for (const [
      ,
      x,
      high,
      top,
      u,
      bottom,
      low,
      cx,
      cy,
      ,
      ty,
      ,
      ,
      ,
      ,
      by,
      bx,
      base,
    ] of candles) {
      assert.ok(high < top && top < bottom && bottom < low);
      assert.equal(u, x);
      assert.equal(cx, x);
      assert.equal(bx, x);
      assert.equal(cy, top);
      assert.equal(ty, top);
      assert.equal(by, bottom);
      assert.equal(base, bottom);
    }
  }
});
test("diagonal chevrons take turns without exchanging their positions", () => {
  for (const x of ["left", "right"])
    for (const y of ["down", "up"]) {
      const name = "chevrons-" + y + "-" + x;
      const a = pathPoses(name, 1),
        b = pathPoses(name, 2);
      assert.equal(a.length, 8);
      const sx = x === "right" ? 1 : -1;
      for (const [i, [t, , , u, v]] of a.entries()) {
        assert.equal(b[i][0], t);
        assert.ok((u - b[i][3]) * sx > 3.2);
        assert.ok((v - b[i][4]) * (y === "up" ? -1 : 1) > 3.2);
      }
    }
  assert.deepEqual(
    [...render(library["check-check"]).matchAll(/data-ink="(check\d)"/g)].map(
      (m) => m[1],
    ),
    ["check0", "check1"],
  );
});
test("each swinging cherry stays on its own stem and away from the corner cut", () => {
  const stems = pathPoses("subject-cherry", 1);
  assert.equal(stems.length, 7);
  for (const [cue, x, y, r, j] of [
    [2, 4.37, 11.46, 2.24, 1],
    [3, 9.17, 5.98, 1.78, 9],
  ]) {
    const motion = [
      ...cues["act-subject-cherry-" + cue].keys.matchAll(
        /([\d.]+)%\{transform:translate\(([-.\d]+)px,([-.\d]+)px\)/g,
      ),
    ];
    assert.equal(motion.length, stems.length);
    for (const [i, [, t, dx, dy]] of motion.entries()) {
      const a = x + Number(dx),
        b = y + Number(dy);
      assert.equal(+t, stems[i][0]);
      assert.ok(Math.abs(a - stems[i][j]) < 1e-6);
      assert.ok(Math.abs(b - r - stems[i][j + 1]) < 1e-6);
      assert.ok(Math.hypot(a - 12, b - 12) > 4.625 + r);
    }
  }
});
test("the chocolate seams follow the edge of the wrapper", () => {
  const top = pathPoses("subject-chocolate-bar", 1),
    fold = pathPoses("subject-chocolate-bar", 2);
  assert.equal(top.length, 7);
  for (const [i, row] of top.entries()) {
    assert.equal(row[0], fold[i][0]);
    assert.equal(row[2], row.at(-1));
    assert.equal(row[2], fold[i].at(-2));
  }
});
test("the second check starts after the first check has lifted", () => {
  const css = motionCSS();
  assert.match(css, /--sb-time,390ms/);
  assert.match(css, /data-ink="check1"\]\{--sb-delay:430ms\}/);
  const marks = [...render(library["check-check"]).matchAll(/<path d="([^"]+)"/g)].map(
    (m) => m[1],
  );
  assert.equal(marks.length, 3);
  assert.equal(marks[2], marks[0] + marks[1]);
});
test("a circle can never vanish while its slash is retracted", () => {
  const [mask, art] = render(library["circle-off"]).split("</defs>");
  for (const layer of [mask, art]) assert.match(layer, /M4.307 4.307L19.693 19.693/);
  assert.match(mask, /stroke-width="5.1"/);
  assert.doesNotMatch(cues["act-circle-off-1"].keys, /opacity|stroke-dash/);
  assert.doesNotMatch(cues["act-circle-off-2"].keys, /opacity/);
  for (const name of ["circle-fast-forward", "circle-rewind"]) {
    const svg = render(library[name]);
    assert.doesNotMatch(svg, /<mask/);
    assert.equal(svg.match(/opacity="0.58"/g).length, 1);
    assert.equal(svg.match(/<path d="[^"]+Z"/g).length, 3);
  }
});
test("both cell terminals stay attached and centered on their leads", () => {
  const paths = [1, 2, 3, 4].map((n) => pathPoses("circuit-cell-plus", n));
  assert.equal(paths[0].length, 7);
  for (const [i, [t, , , x]] of paths[0].entries()) {
    const right = paths[1][i][1];
    assert.ok(right - x >= 3);
    for (const [n, u] of [
      [2, x],
      [3, right],
    ]) {
      const [time, a, y, b] = paths[n][i];
      assert.equal(time, t);
      assert.equal(a, u);
      assert.equal(y + b, 24);
    }
  }
});
test("the claw closes symmetrically without crossing the shelf or the corner cut", () => {
  const jaw = pathPoses("subject-claw-machine", 1);
  assert.equal(jaw.length, 7);
  for (const [, x, , y, l, a, u, b, c, d, r, e, v, f] of jaw) {
    assert.deepEqual([c, d], [x, y]);
    assert.equal(a, e);
    assert.equal(b, f);
    assert.ok(Math.abs(l + r - 2 * x) < 1e-6 && Math.abs(u + v - 2 * x) < 1e-6);
    assert.ok(b < 11.37 - 1.25 && Math.hypot(v - 12, f - 12) > 4.625 && v - u > 1.25);
  }
});
test("the clock hands share one pivot and clear the reserved corner", () => {
  const long = cues["act-subject-clock-1"],
    short = cues["act-subject-clock-2"];
  assert.equal(long.origin, short.origin);
  const turn = [...long.keys.matchAll(/V([.\d]+)"\);transform:rotate\(([-.\d]+)deg/g)];
  assert.equal(turn.length, 10);
  for (let i = 1; i < turn.length; i++)
    for (let j = 0; j <= 20; j++) {
      const lerp = (k) =>
        Number(turn[i - 1][k]) + ((turn[i][k] - turn[i - 1][k]) * j) / 20;
      const r = 7.14 - lerp(1),
        theta = (lerp(2) * Math.PI) / 180;
      assert.ok(
        Math.hypot(7.14 + r * Math.sin(theta) - 12, 7.14 - r * Math.cos(theta) - 12) >
          4.625,
      );
    }
});
test("the liquid line meets both slopes of the cocktail glass", () => {
  const liquid = pathPoses("subject-cocktail", 1);
  assert.equal(liquid.length, 7);
  for (const [, x, l, u, r] of liquid) {
    assert.ok(Math.abs((x - 1.34) * 7.12 - (l - 2.42) * 4.81) < 1e-6);
    assert.ok(Math.abs((10.96 - u) * 7.12 - (r - 2.42) * 4.81) < 1e-6);
    assert.ok(r > 4 && l > 4 && x < u);
  }
});
test("the coffee wave starts on the left wall, clear of the rim and pin", () => {
  const waves = pathPoses("coffee-pin", 1);
  assert.equal(waves.length, 6);
  for (const [, x, y, u, v, end, h] of waves) {
    assert.equal(x, 6.64);
    assert.ok(u > x && u < end);
    assert.ok(Math.min(y, v, h) > 12.3);
    assert.ok(y < 15.9 && end < 12.6);
  }
  assert.deepEqual(waves[0].slice(1), waves.at(-1).slice(1));
});
test("a cloud keeps its base attached and the off mask tracks the slash", () => {
  for (const name of ["flame", "key", "spark"]) {
    const art = render(library["cloud-" + name]);
    assert.equal(art.split('data-step="act-cloud-' + name + '-1"').length, 3);
  }
  const [defs, art] = render(library["cloud-off"]).split("</defs>");
  for (const part of [defs, art]) {
    assert.match(part, /M4.207 4.207L19.793 19.793/);
    assert.ok(part.includes('data-step="act-cloud-off-2"'));
  }
});

test("a turning coin keeps a centred inset with matching foreshortening", () => {
  const face = pathPoses("subject-coin", 1),
    inset = pathPoses("subject-coin", 2);
  assert.equal(face.length, 8);
  for (const [i, [t, x, y, r, h]] of face.entries()) {
    const [at, a, b, u, v] = inset[i];
    assert.deepEqual([t, y], [at, b]);
    assert.ok(Math.abs(x + r - a - u) < 1e-6);
    assert.ok(Math.abs(r / h - u / v) < 0.001 && r - u > 1.75);
  }
});
test("the pointed cone flexes above a fixed foot and stops short of the plus", () => {
  const turns = pathPoses("cone-plus", 1);
  assert.equal(turns.length, 7);
  for (const frame of turns) {
    assert.deepEqual(frame.slice(1, 3), [18.03, 12.022]);
    assert.deepEqual(frame.slice(5), turns[0].slice(5));
  }
});
test("the contract pen tracks the tip of the signature through each reversal", () => {
  const lines = pathPoses("subject-contract", 2);
  const pen = [
    ...cues["act-subject-contract-3"].keys.matchAll(
      /(\d+)%\{opacity:1;transform:translate\(([\d.]+)px,([\d.]+)px\)/g,
    ),
  ];
  assert.equal(pen.length, 7);
  for (const [, t, x, y] of pen) {
    const line = lines.find(([at]) => at === Number(t));
    assert.deepEqual(line.slice(-2), [Number(x), Number(y)]);
  }
});

test("the disabled card retracts every knockout at the same speed as its slash", () => {
  const [defs, art] = render(library["credit-card-off"]).split("</defs>");
  const slash = "M4.207 4.207L19.793 19.793";
  for (const [layer, count] of [
    [defs, 3],
    [art, 1],
  ]) {
    assert.equal(layer.split(slash).length, count + 1);
    assert.equal(layer.split('data-step="act-credit-card-off-2"').length, count + 1);
  }
  assert.equal(defs.split('stroke-width="4.75"').length, 4);
  assert.doesNotMatch(cues["act-credit-card-off-2"].keys, /opacity/);
});
test("each pot lid accent leaves the low end resting on the rim", () => {
  const lid = cues["act-subject-cooking-pot-1"];
  assert.equal(lid.origin, "8px 7.91px");
  const lifts = [
    ...lid.keys.matchAll(/translateY\(([-.\d]+)px\) rotate\(([-.\d]+)deg\)/g),
  ];
  assert.equal(lifts.length, 4);
  for (const [, y, angle] of lifts)
    assert.ok(Math.abs(+y + 4.91 * Math.sin((Math.abs(+angle) * Math.PI) / 180)) < 0.001);
});
test("each array of CPU pins retracts against its own side of the package", () => {
  for (const [i, origin, axis] of [
    [1, "3.73px 7px", "X"],
    [2, "7px 3.63px", "Y"],
    [3, "11.7px 7px", "X"],
    [4, "6px 11.56px", "Y"],
  ]) {
    const { keys, origin: pivot } = cues["act-subject-cpu-" + i];
    assert.equal(pivot, origin);
    assert.ok(keys.includes("scale" + axis + "("));
  }
});

test("currency pens share one underdrawing across every intersection", () => {
  for (const base of ["dollar", "euro", "yuan"]) {
    const art = render(library["currency-" + base + "-check"])
      .split("</defs>")[1]
      .split("data-mark=")[0];
    const paths = [...art.matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]);
    const guide = paths.pop();
    assert.equal(paths.length, { dollar: 2, euro: 3, yuan: 4 }[base]);
    assert.equal(paths.join(""), guide);
    assert.equal(art.split('opacity="0.58"').length, 2);
  }
});
test("the dart enters the bullseye and only its tail oscillates after impact", () => {
  const flight = pathPoses("subject-dartboard", 1);
  assert.equal(flight.length, 9);
  for (const [t, x, y, u, v, , a, b] of flight) {
    assert.deepEqual([u, v], [a, b]);
    if (t >= 43) assert.deepEqual([x, y], [6.69, 8.38]);
    else if (t > 0) assert.ok(x > 6.69 && y < 8.38);
  }
});
test("the cylinder cap travels with both walls and clears the plus", () => {
  const cap = pathPoses("cylinder-plus", 1);
  const body = pathPoses("cylinder-plus", 2);
  assert.equal(cap.length, 7);
  for (const [i, [t, x, y]] of cap.entries()) {
    assert.deepEqual(body[i].slice(0, 3), [t, x, y]);
    assert.equal(body[i].at(-1), y);
    assert.ok(y + 3 < 12);
  }
});

test("the desk lamp hinge travels with the shade, while its foot is fixed", () => {
  const arm = pathPoses("subject-desk-lamp", 1);
  const shade = cues["act-subject-desk-lamp-2"];
  assert.equal(shade.origin, "10.58px 6.73px");
  const turns = [
    ...shade.keys.matchAll(/(\d+)%\{transform:translate\(([-.\d]+)px,([-.\d]+)px\)/g),
  ];
  assert.equal(turns.length, 6);
  for (const [i, [, time, x, y]] of turns.entries()) {
    const [t, u, v, , , end, bottom] = arm[i];
    assert.deepEqual([t, u, v], [+time, 8, 21]);
    assert.equal(end, 10.58 + Number(x));
    assert.equal(bottom, 6.73 + Number(y));
  }
});
test("the door frame never extends through the moving panel and the knob stays inside it", () => {
  for (const base of ["subject-door", "subject-door-open"]) {
    const frame = pathPoses(base, 1);
    const panel = pathPoses(base, 2);
    const knob = pathPoses(base, 3);
    assert.equal(panel.length, 6);
    for (const [i, [t, x, y, w, h, v, a, b]] of panel.entries()) {
      assert.deepEqual([t, w], frame[i].slice(0, 2));
      assert.equal(h + v, 16);
      assert.deepEqual([x, y, a, b], [2.26, 2.83, 2.26, 13.17]);
      assert.ok(knob[i][1] < w - 1.5 && knob[i][1] > x + 1.5);
    }
  }
});
test("all four DNA rungs are written separately behind a single synchronized slash", () => {
  const [defs, art] = render(library["dna-off"]).split("</defs>");
  for (const [layer, count] of [
    [defs, 3],
    [art, 1],
  ]) {
    assert.equal(layer.split("M2.207 2.207L21.793 21.793").length, count + 1);
    assert.equal(layer.split('data-step="act-dna-off-5"').length, count + 1);
  }
  for (const i of [1, 2, 3, 4]) assert.ok(art.includes(`data-step="act-dna-off-${i}"`));
});

test("a retracting slash exposes a complete drop, ear or charging station", () => {
  for (const [name, count, step] of [
    ["droplet", 1, 2],
    ["ear", 2, 1],
    ["ev-charger", 4, 4],
  ]) {
    const [defs, body] = render(library[name + "-off"]).split("</defs>");
    const paths = (s) => [...s.matchAll(/<path [^>]*?\bd="([^"]+)"/g)].map((m) => m[1]);
    const original = paths(render(library[name])).slice(0, count);
    const visible = paths(body);
    if (name === "ear") {
      for (const i of [0, 1]) {
        const keys = cues[`act-ear-off-${i + 2}`].keys;
        assert.ok(keys.includes(visible[i]));
        // Both sweep choices describe the same semicircle at full extension.
        assert.ok(
          keys.includes(original[i].replace("7.25 7.25 0 1 1", "7.25 7.25 0 0 1")),
        );
      }
    } else assert.deepEqual(visible.slice(0, count), original);
    assert.equal(defs.split(visible[count]).length, count + 1);
    assert.equal(defs.split('stroke-width="4.75"').length, count + 1);
    const cue = `act-${name}-off-${step}`;
    assert.equal(defs.split(cue + '"').length, count + 1);
    assert.ok(body.includes(cue + '"'));
  }
});
test("the equalizer knobs always meet the two ends of their respective rails", () => {
  for (let i = 0; i < 3; i++) {
    const rail = pathPoses("subject-equalizer", 1 + 2 * i);
    const offsets = [
      ...cues["act-subject-equalizer-" + (2 + 2 * i)].keys.matchAll(
        /(\d+)%\{transform:translateY\(([-.\d]+)px\)/g,
      ),
    ];
    assert.equal(rail.length, 6);
    const y = [9.84, 5.58, 5.64][i];
    for (const [j, [t, x, , top, u, bottom]] of rail.entries()) {
      const [, at, d] = offsets[j];
      assert.equal(+at, t);
      assert.equal(x, u);
      assert.ok(Math.abs(bottom - top - 2.34) < 1e-6);
      assert.ok(Math.abs((top + bottom) / 2 - y - Number(d)) < 1e-6);
    }
  }
});
test("the charging plug pulls the cable along with it", () => {
  const cable = pathPoses("ev-charger-off", 2);
  const plug = [
    ...cues["act-ev-charger-off-3"].keys.matchAll(
      /(\d+)%\{transform:translateY\(([-.\d]+)px\)/g,
    ),
  ];
  assert.equal(cable.length, 7);
  for (const [i, [, t, dy]] of plug.entries()) {
    assert.equal(+t, cable[i][0]);
    assert.equal(9.5 + Number(dy), cable[i].at(-1));
  }
});

test("an unmasked eye blinks between two fixed corners without thinning the lid", () => {
  const lid = pathPoses("eye-off", 2);
  assert.equal(lid.length, 7);
  for (const [, x, y, r, a, , , , u, v, b, c, , , , end, h] of lid) {
    assert.deepEqual([x, y, u, v, end, h], [2, 12, 22, 12, 2, 12]);
    assert.ok(r > 10 && a === r && b === r && c === r);
  }
  assert.doesNotMatch(cues["act-eye-off-2"].keys, /scale/);
});
test("the fan stops before its slash wipes across the blades", () => {
  for (const [name, step] of [
    ["fan-off", 2],
    ["eye-off", 3],
  ]) {
    const [defs, body] = render(library[name]).split("</defs>");
    const slash = body.match(/<path d="([^"]+)"/g).at(-1);
    assert.equal(defs.split(slash).length, 3);
    assert.equal(defs.split('data-step="act-' + name + "-" + step + '"').length, 3);
  }
  const stop = Number(
    cues["act-fan-off-1"].keys.match(/(\d+)%,100%\{transform:rotate/)[1],
  );
  const start = Number(cues["act-fan-off-2"].keys.match(/14%,(\d+)%/)[1]);
  assert.ok(stop < start);
});
test("the archive pull always meets the end of the zipper", () => {
  const poses = pathPoses("subject-file-archive", 1);
  assert.equal(poses.length, 7);
  for (const [, x, , y, l, u, w, h, r] of poses) {
    assert.equal(y, u);
    assert.ok(Math.abs(l + w / 2 - x) < 0.001 && r === l);
    assert.ok(y + h < 12.7 && l + w < 7.37);
  }
});

test("a file chart writes with its marker locked to the last vertex", () => {
  const line = pathPoses("subject-file-chart", 1);
  const dot = [
    ...cues["act-subject-file-chart-2"].keys.matchAll(
      /(\d+)%\{opacity:\d;transform:translate\(([\d.]+)px,([\d.]+)px\)/g,
    ),
  ];
  assert.equal(dot.length, 8);
  for (const [i, [, t, x, y]] of dot.entries()) {
    assert.deepEqual(line[i].slice(-2), [Number(x), Number(y)]);
    assert.equal(line[i][0], Number(t));
    assert.ok(
      line[i][1] <= line[i][3] && line[i][3] <= line[i][5] && line[i][5] <= Number(x),
    );
  }
});
test("the code caret blinks only between mirrored brackets", () => {
  const direction = (i) => [
    ...cues[`act-subject-file-code-${i}`].keys.matchAll(
      /(\d+)%\{transform:translateX\(([-.\d]+)px\) scale\(([\d.]+)\)/g,
    ),
  ];
  const left = direction(1),
    right = direction(2);
  assert.equal(left.length, 2);
  for (const [j, [, t, x, k]] of left.entries()) {
    assert.equal(t, right[j][1]);
    assert.equal(Number(x), -Number(right[j][2]));
    assert.equal(k, right[j][3]);
  }
  const caret = cues["act-subject-file-code-3"].keys;
  assert.equal(caret.split("opacity:1").length, 3);
  assert.ok(caret.endsWith("63%{opacity:0}"));
});

test("the image horizon stays on the bottom and right sides of its sheet", () => {
  const frames = pathPoses("subject-file-image", 1);
  assert.equal(frames.length, 7);
  for (const [, x, y, u, v, a, b] of frames) {
    assert.ok(4.28 < x && x < u && u < a);
    assert.equal(y, 14.12);
    assert.equal(a, 12.67);
    assert.ok(b <= 7.22 && v > b);
  }
});
test("the spreadsheet handle stays on the moving intersection", () => {
  const frames = pathPoses("subject-file-spreadsheet", 1);
  const handle = [
    ...cues["act-subject-file-spreadsheet-2"].keys.matchAll(
      /(\d+)%\{opacity:\d;transform:translate\(([\d.]+)px,([\d.]+)px\)/g,
    ),
  ];
  assert.equal(handle.length, 7);
  for (const [i, [t, , row, , , , , x, y, b]] of frames.entries()) {
    assert.equal(y, row);
    assert.equal(b, 14.12);
    assert.deepEqual([t, x, row], handle[i].slice(1).map(Number));
    assert.ok(x < 7.21 && row >= 4.17 && row <= 7.22);
  }
});

test("the document caret clears both lines and is hidden for the return", () => {
  const lines = [1, 2].map((n) => pathPoses("subject-file-text", n));
  const caret = [
    ...cues["act-subject-file-text-3"].keys.matchAll(
      /(\d+)%\{transform:translate\(([\d.]+)px,([\d.]+)px\);opacity:(\d)/g,
    ),
  ];
  assert.equal(caret.length, 15);
  let active = 0;
  for (const [i, [, t, x, y, o]] of caret.entries()) {
    const row = Number(y) === 6.79 ? 0 : 1;
    if (active !== row) {
      assert.equal(o, "0");
      assert.equal(caret[i - 1][4], "0");
      active = row;
    }
    const [at, , base, end] = lines[row][i];
    assert.deepEqual([at, base], [Number(t), Number(y)]);
    assert.ok(Math.abs(Number(x) - end - 1.48) < 1e-6);
    if (row) assert.ok(Number(x) < 7.5);
  }
});

test("the play triangle opens into two matching pause bars around its centre line", () => {
  const [left, right] = [1, 2].map((i) => pathPoses("subject-file-video", i));
  assert.equal(left.length, 7);
  for (const [i, [t, , y, a, b, c, , d]] of left.entries()) {
    const [at, x, v, u, m, n, , h] = right[i];
    assert.equal(at, t);
    for (const sum of [y + d, b + c, v + h, m + n])
      assert.ok(Math.abs(sum - 13.36) < 1e-6);
    if (t >= 32 && t <= 58) {
      assert.ok(x - a > 1.75);
      assert.equal(m, b);
      assert.ok(Math.abs(a - 5.27 - u + x) < 1e-6);
    } else assert.deepEqual([x, v], [a, b]);
  }
});
test("the film passes its perforations to the next bar without a blank frame", () => {
  const tracks = [1, 2, 3, 6, 8].map((i) => [
    ...cues[`act-subject-film-${i}`].keys.matchAll(
      /(\d+)%\{transform:translateY\(([-.\d]+)px\);opacity:([\d.]+)/g,
    ),
  ]);
  for (const seq of tracks) assert.equal(seq.length, 8);
  for (let i = 0; i < 8; i++) {
    const alphas = tracks.map((seq) => Number(seq[i][3]));
    assert.ok(alphas.reduce((s, x) => s + x, 0) >= 2);
    for (const seq of tracks) assert.equal(seq[i][2], tracks[0][i][2]);
  }
  for (const seq of tracks) assert.ok(Math.abs(Number(seq.at(-1)[2]) - 5.94) < 1e-6);
});
test("the flag's moving knockout follows both edges, including its inverse", () => {
  const cloth = pathPoses("flag-off", 1);
  const mask = pathPoses("flag-off", 2);
  assert.equal(cloth.length, 7);
  for (const [i, [t, ...points]] of cloth.entries()) {
    assert.deepEqual(mask[i], [t, -12, -12, 36, 36, -12, ...points]);
    assert.deepEqual(points.slice(-2), [4, 14]);
    assert.deepEqual(points.slice(0, 2), [4, 3]);
  }
});
test("the clamshell keeps the hinge and a clear screen opening at full tilt", () => {
  const frames = pathPoses("subject-flip-phone", 1);
  assert.equal(frames.length, 8);
  for (const [, x, y, , bend, , top, , , , , u, , b, right, end] of frames) {
    assert.deepEqual([x, y, right, end], [4.37, 7.61, 8.42, 7.61]);
    assert.ok(top < bend && bend < y && y - top > 1.65);
    assert.equal(u, top);
    assert.equal(b, bend);
  }
});
test("the folder shrinks towards its lower right and the tab stays on the rim", () => {
  const front = pathPoses("subject-folder", 1),
    tab = pathPoses("subject-folder", 2);
  assert.equal(front.length, 7);
  for (const [i, [t, base, bottom, , x, , seam, , y, , rim]] of front.entries()) {
    const [at, left, start, ...back] = tab[i];
    assert.deepEqual([base, bottom], [7.24, 13.68]);
    assert.deepEqual([at, left, start, back.at(-1)], [t, x, y, rim]);
    assert.equal(seam, left);
    assert.ok(back.at(-2) > left + 2.14 && back.at(-2) < 12.38);
  }
  assert.ok(front[2][4] > front[0][4] + 1.9 && front[2][10] > front[0][10] + 1.25);
});
test("the open cover pivots at the lower seam and stops on the rear edge", () => {
  const back = pathPoses("subject-folder-open", 1);
  const front = pathPoses("subject-folder-open", 2);
  assert.equal(front.length, 7);
  for (const [i, [t, , , , , , x, y, ...end]] of front.entries()) {
    const [at, left, start, ...tail] = back[i];
    assert.deepEqual([t, x, y], [at, left, start]);
    assert.deepEqual(end.slice(-2), [tail.at(-3), tail.at(-1)]);
  }
});
test("the rear folder stops on the straight section of the tab below", () => {
  const back = pathPoses("subject-folders", 1),
    front = pathPoses("subject-folders", 2);
  assert.equal(back.length, 7);
  for (const [i, [t, x, y]] of back.entries()) {
    const [at, , , , , , , , , , , left, rim, right] = front[i];
    assert.deepEqual([t, y], [at, rim]);
    assert.ok(x > left && x < right);
  }
});
test("the freezer handle moves with the door and clears the frame", () => {
  const door = pathPoses("subject-fridge", 1);
  const handle = [
    ...cues["act-subject-fridge-2"].keys.matchAll(
      /(\d+)%\{transform:translateX\(([-.\d]+)px\)/g,
    ),
  ];
  assert.equal(handle.length, 7);
  for (const [i, [t, x, bottom]] of door.entries()) {
    const [, at, delta] = handle[i];
    assert.equal(t, +at);
    assert.equal(bottom, 7.42);
    assert.ok(Math.abs(x - 2.58 - Number(delta)) < 1e-6);
    assert.ok(4.97 + Number(delta) < 11.8);
  }
});
test("the frustum lid follows the post and the base stays grounded", () => {
  const top = pathPoses("frustum-plus", 2),
    post = pathPoses("frustum-plus", 3);
  assert.equal(top.length, 7);
  for (const [i, [t, , y]] of top.entries()) {
    const [at, x, start, height] = post[i];
    assert.deepEqual([t, x], [at, 12]);
    assert.ok(Math.abs(start - y - 2.5) < 1e-6);
    assert.ok(Math.abs(start + height - 21.5) < 1e-6);
  }
});
test("the globe badges use the inset meridians on both passes, including the hidden return", () => {
  const k = kit(style);
  for (const [i, n] of [1, 2].entries()) {
    const frames = [
      ...cues["act-subject-globe-" + n].keys.matchAll(
        /([\d.]+)%\{d:path\("([^"]+)"\);opacity:([\d.]+)/g,
      ),
    ];
    assert.equal(frames.length, 41);
    for (const [j, [, t, d, alpha]] of frames.entries()) {
      const pass = j > 20 ? 1 : 0;
      const { dx, opacity } = globeFrame(j / 20 - pass)[(i + pass) % 2];
      assert.equal(+t, 2.5 * j);
      assert.equal(d, toD(meridian(k, dx).shape));
      assert.equal(+alpha, +opacity.toFixed(3));
    }
    assert.deepEqual(frames.at(-1).slice(2), frames[0].slice(2));
  }
});
test("both gem facets turn on the belt and the base stays at the tip", () => {
  const facets = pathPoses("subject-gem", 2);
  assert.equal(facets.length, 6);
  for (const [, x, y, l, h, tip, b, r, v, m, q] of facets) {
    assert.deepEqual([y, h, tip, b, v, q], [2.57, 6.65, 7.04, 13.85, 2.57, 6.65]);
    assert.ok(4.53 < x && x < r && r < 11.47 && l > 1.58 && m < 14.52);
  }
});
test("the fingertips retract without moving either joint", () => {
  for (const side of ["left", "right", "down"]) {
    const frames = pathPoses("hand-finger-" + side, 1);
    assert.equal(frames.length, 8);
    for (const [, x, y, w, , , , , , , , back] of frames) {
      assert.deepEqual([x, y], side === "down" ? [8, 12] : [12, 8]);
      assert.ok(Math.abs(w + back - (side === "left" ? -1 : 1)) < 1e-6);
    }
  }
});
test("the tossed coins clear each other and the palm without losing their edge", () => {
  const tracks = [1, 2].map((i) => pathPoses("subject-hand-coins", i));
  for (const frames of tracks) {
    assert.equal(frames.length, 7);
    for (const [, x, y, r, h, , , , span] of frames) {
      assert.equal(h, 1.54);
      assert.ok(y + h < 6 && x > 1.43);
      assert.ok(Math.abs(span - 2 * r) < 1e-6);
    }
  }
  const right = tracks[0].map(([, x, , r]) => x + 2 * r);
  const left = tracks[1].map(([, x]) => x);
  assert.ok(Math.max(...right) + 1.58 < Math.min(...left));
});
test("both headphone drawings follow the bridge and clear the slash when it retracts", () => {
  for (let i = 1; i <= 3; i++)
    assert.equal(cues["act-headphones-off-" + i].keys, cues["act-headphones-" + i].keys);
  const svg = render(library["headphones-off"]);
  assert.equal(svg.split('data-step="act-headphones-off-4"').length - 1, 4);
  assert.equal(svg.split('d="M4.307 4.307L19.693 19.693"').length - 1, 4);
  assert.doesNotMatch(svg, /M12 12"|M15 12.5L19.7/);
  assert.equal(render(library["headset-off"]).split('rx="1.55"').length - 1, 2);
  assert.equal(render(library["headset-check"]).split('rx="1.55"').length - 1, 1);
});
test("the prism telescopes without moving its base or crossing the addition mark", () => {
  const left = pathPoses("hexagonal-prism-plus", 2),
    right = pathPoses("hexagonal-prism-plus", 3);
  assert.equal(left.length, 7);
  for (const [i, [t, x, y, h]] of left.entries()) {
    const [at, u, v, k] = right[i];
    assert.deepEqual([at, u, v], [t, 16, y]);
    assert.equal(x, 8);
    assert.ok(Math.abs(y + h - 21) < 1e-6 && Math.abs(v + k - 13.5) < 1e-6 && k > 1);
  }
});
test("the picture ridge ends on straight frame edges through the whole pan", () => {
  const frames = pathPoses("subject-image", 2);
  assert.equal(frames.length, 7);
  for (const [, x, y, l, h, peak, top, r, v, u, b] of frames) {
    assert.deepEqual([x, y, u, b], [4.89, 13.91, 14.08, 7.27]);
    assert.ok(4.73 < x && x < l && l < peak && peak < r && r < u);
    assert.ok(4.9 < b && b < 11.1 && b > v && v === h && top < h);
  }
  const off = render(library["image-off"]);
  assert.match(off, /V11.1Q14.08 13.91 11.27 13.91H7.24/);
  assert.doesNotMatch(render(library["image-play"]), /V11.1Q14.08/);
});
test("the cone follows the two moving scallops at their midpoints", () => {
  const cone = pathPoses("subject-ice-cream", 1),
    cap = pathPoses("subject-ice-cream", 2);
  assert.equal(cone.length, 7);
  for (const [i, [t, x, y, , , , , , , u, v]] of cone.entries()) {
    const [at, ...curve] = cap[i];
    assert.equal(t, at);
    for (const [j, a, b] of [
      [17, x, y],
      [9, u, v],
    ]) {
      const [l, h, c, k, r, m] = curve.slice(j - 2, j + 4);
      assert.ok(
        Math.abs((l + 2 * c + r) / 4 - a) < 1e-6 &&
          Math.abs((h + 2 * k + m) / 4 - b) < 1e-6,
      );
    }
  }
});
test("the back print ends on the top edge and the hillside starts on the bottom edge", () => {
  const [back, front, sun, hill] = [1, 2, 3, 4].map((i) =>
    pathPoses("subject-images", i),
  );
  assert.equal(front.length, 7);
  for (const [i, [t, x, y]] of back.entries()) {
    const [at, , b, l, , , , , , , h, left, , right] = front[i];
    assert.deepEqual([t, y], [at, h]);
    assert.ok(x >= left && x <= right);
    assert.equal(hill[i][2], b);
    assert.ok(hill[i][1] > l && hill[i][1] < 7.26);
    assert.ok(sun[i][2] > h + 2);
  }
});
test("both shoulders of the inbox stay attached and meet at the same depth", () => {
  const frames = pathPoses("subject-inbox", 1);
  assert.equal(frames.length, 7);
  for (const [, x, y, , , , , a, , b, , c, , , , , end] of frames) {
    assert.deepEqual([x, y, end], [1.64, 7.27, 14.36]);
    assert.equal(a, b);
    assert.equal(c, b);
  }
});
test("both key shafts meet the projected ring and their teeth stay on axis", () => {
  for (const name of ["subject-key", "subject-key-round"]) {
    const rings = pathPoses(name, 1);
    const shafts = pathPoses(name, 2);
    assert.equal(rings.length, 8);
    for (const [i, [t, x, y, r, b, , , , dx, dy]] of rings.entries()) {
      const [at, u, v, m, n, a, c, h, k, d, e, j, l] = shafts[i];
      assert.equal(t, at);
      assert.ok(b >= 1.06 && b <= r);
      const p = name === "subject-key" ? 1 : 0;
      assert.ok(Math.abs(x + p * dx - u) < 1e-6 && Math.abs(y + p * dy - v) < 1e-6);
      for (const sum of [u + v, a + c, d + e]) assert.ok(Math.abs(sum - m - n) < 1e-6);
      assert.deepEqual([h, h, h], [k, j, l]);
    }
  }
});
test("the pediment lifts both columns without moving the steps", () => {
  const roof = pathPoses("subject-landmark", 1),
    columns = pathPoses("subject-landmark", 2);
  assert.equal(roof.length, 7);
  for (const [i, [t, , y]] of roof.entries()) {
    const [at, , a, b, , c, d, , e] = columns[i];
    assert.deepEqual([at, a, c], [t, y, y]);
    assert.deepEqual([b, d, e], [13.87, 13.87, 13.87]);
  }
});
test("the dashboard dividers land on the same moving rail", () => {
  const frames = pathPoses("subject-layout-dashboard", 2);
  assert.equal(frames.length, 7);
  for (const [, x, y, b, l, a, p, q, c, r] of frames) {
    assert.deepEqual([y, b, l, r], [2.36, 13.64, 1.64, 14.36]);
    assert.deepEqual([p, q], [x, x]);
    assert.ok(x >= 4 && x < 7.4 && c < 7.2 && a < 10.94);
  }
});
test("the bulb knockout retracts with the slash before the filament lights", () => {
  const svg = render(library["lightbulb-off"]);
  assert.equal(svg.split('d="M4.207 4.207L19.793 19.793"').length - 1, 3);
  assert.equal(svg.split('data-step="act-lightbulb-off-2"').length - 1, 3);
  assert.ok(cues["act-lightbulb-off-1"].keys.includes("63%{opacity:0"));
  assert.ok(cues["act-lightbulb-off-2"].keys.includes("64%{stroke-dasharray:"));
});
test("the bevel retracts inside the lipstick collar without moving the walls", () => {
  const frames = pathPoses("subject-lipstick", 1);
  assert.equal(frames.length, 7);
  for (const [, left, base, edge, , , , , , , , , right, top, end] of frames) {
    assert.deepEqual([left, base, right, end], [3.31, 9.73, 8.19, 9.73]);
    assert.ok(top > 1.25 && edge > top && edge < base);
  }
});
test("every location variant flies with a closed pointer and a separate destination", () => {
  const pointers = new Set();
  const variants = Object.values(library).filter((e) => e.family === "location");
  assert.equal(variants.length, 19);
  for (const e of variants) {
    assert.ok(cues["act-" + e.name + "-3"], e.name);
    const svg = render(e);
    const pointer = svg.match(
      /<path d="([^"]+)"[^>]+data-step="act-location-[a-z]+-1"/,
    )?.[1];
    assert.match(pointer, /Z$/, e.name);
    pointers.add(pointer);
  }
  assert.equal(pointers.size, 1);
});
test("the locate slash follows the exact centerline of both knockouts", () => {
  const svg = render(library["locate-off"]);
  assert.equal(svg.split('d="M4.307 4.307L19.693 19.693"').length - 1, 3);
  assert.equal(svg.split('data-step="act-locate-off-3"').length - 1, 3);
});
test("each moving mail flap shares two stationary pivots with its pocket", () => {
  for (const mark of [
    "ai",
    "bolt",
    "code",
    "cog",
    "dollar",
    "exclamation",
    "flame",
    "key",
    "pause",
    "pin",
    "question",
  ]) {
    const base = pathPoses("mail-" + mark, 1);
    const flap = pathPoses("mail-" + mark, 2);
    assert.equal(base.length, 8);
    for (const [i, [time, x, y, m, h, r, b]] of flap.entries()) {
      const outline = base[i];
      assert.deepEqual(
        [time, x, y, r, b],
        [outline[0], outline[6], outline[8], ...outline.slice(-3, -1)],
      );
      assert.ok(m === 12 && h - (outline[14] + 5) / 2 > 3);
    }
  }
});
test("both luggage rails end at the case even when the handle is pushed all the way in", () => {
  const frames = pathPoses("subject-luggage", 1);
  assert.equal(frames.length, 7);
  for (const [, x, y, l, , , a, top, , , , , r, end] of frames) {
    assert.deepEqual([x, y, end], [5.38, 5.79, 5.79]);
    assert.ok(top > 1.3 && l === r && l < y && a > 5.38);
  }
});
test("the map creases stay on their moving vertices and maintain a positive panel width", () => {
  for (const key of ["subject-map", "map-code", "map-minus"]) {
    const outer = pathPoses(key, 1),
      first = pathPoses(key, 2),
      second = pathPoses(key, 3);
    assert.equal(outer.length, 8);
    for (const [i, o] of outer.entries()) {
      assert.deepEqual(first[i], [o[0], o[16], o[17], o[4]]);
      assert.equal(o[3], o[16]);
      assert.deepEqual(second[i], [o[0], o[18], o[19], 10.39]);
      assert.ok(o[16] - o[7] > 3.4 && o[18] - o[16] > 3.4 && o[22] - o[18] > 3.4);
    }
  }
});
test("the pin eye and outer contour lift together and land above the temporary shadow", () => {
  for (const mark of ["bolt", "check", "code", "cog"]) {
    const id = "map-pin-" + mark;
    const svg = render(library[id]);
    assert.equal(svg.split('data-step="act-' + id + '-1"').length - 1, 2);
    assert.ok(svg.includes("13.98 12.67Z"));
    assert.match(cues["act-" + id + "-2"].keys, /46%\{opacity:0/);
  }
});
test("the megaphone horn stays attached to its driver and opens about the centerline", () => {
  const poses = pathPoses("subject-megaphone", 1);
  assert.equal(poses.length, 8);
  for (const [, l, a, x, y, z, r, b] of poses) {
    assert.deepEqual([l, a, r, b], [5.14, 6.25, 5.14, 9.75]);
    assert.ok(x > 8 && Math.abs(y + z - 16) < 0.001);
  }
});
test("the stick contacts retract in parallel from the bottom edge", () => {
  const pins = pathPoses("subject-memory-stick", 3);
  assert.equal(pins.length, 8);
  for (const [, x, a, y, u, b, v] of pins) {
    assert.deepEqual([x, a, u, b], [4.32, 10.13, 6.76, 10.13]);
    assert.ok(y === v && y > 10.9 && y <= 13.5);
  }
});
test("the reply occupies only the two intervals when the sender has made room", () => {
  for (const [name, id] of [
    ["message-heart", "subject-message"],
    ["message-circle-check", "subject-message-circle"],
    ["message-circle-star", "message-circle-star"],
  ]) {
    const svg = render(library[name]);
    const key = "act-" + id;
    const reply = svg.match(/<path [^>]*\/>/g).filter((p) => p.includes(key + "-2"));
    assert.equal(reply.length, 1);
    assert.match(reply[0], /opacity="0"/);
    const sender = cues[key + "-1"].keys;
    const answer = cues[key + "-2"].keys;
    const intervals = [...sender.matchAll(/(\d+)%,(\d+)%\{transform:translate\(-/g)].map(
      (m) => m.slice(1).map(Number),
    );
    assert.equal(intervals.length, 2);
    const times = [...answer.matchAll(/(\d+)%\{opacity:1/g)].map((m) => Number(m[1]));
    assert.equal(times.length, 4);
    assert.ok(
      times.every((t, j) => {
        const [from, to] = intervals[Math.floor(j / 2)];
        return from <= t && t <= to;
      }),
    );
  }
});
test("the typing dots and the left balloon keep one common transform in badge mode", () => {
  const svg = render(library["message-circle-check"]);
  assert.equal(svg.split('data-step="act-subject-message-circle-1"').length - 1, 2);
  assert.match(svg, /data-ink="check0"/);
  assert.equal(
    cues["act-subject-message-circle-1"].ms,
    cues["act-subject-message-circle-2"].ms,
  );
});
test("muting retracts the entire cut before the message or microphone is heard", () => {
  for (const [name, count] of [
    ["message-square-off", 2],
    ["mic-off", 6],
  ]) {
    const svg = render(library[name]);
    const line = "M4.207 4.207L19.793 19.793";
    assert.equal(svg.split(line).length - 1, count);
    const cuts = svg.match(/<path [^>]*d="M4\.207 4\.207L19\.793 19\.793"[^>]*\/>/g);
    for (const path of cuts) assert.ok(path.includes('pathLength="1"'));
  }
  const frame = render(library["message-square-off"]).split("</defs>").at(-1);
  assert.match(frame, /<path d="M2 11\.2[^M"]+Z"/);
});
test("round and square conversations alternate the incoming side twice", () => {
  for (const id of ["subject-messages", "subject-messages-square"]) {
    const a = cues["act-" + id + "-1"],
      b = cues["act-" + id + "-2"];
    assert.equal(a.ms, b.ms);
    const beats = [a, b].flatMap((c, i) =>
      [...c.keys.matchAll(/(\d+)%,(\d+)%\{[^}]+opacity:\.[0-9]+\}/g)].flatMap((m) =>
        m
          .slice(1)
          .map(Number)
          .map((t) => [t, i]),
      ),
    );
    assert.deepEqual(
      beats.sort(([a], [b]) => a - b).map(([, i]) => i),
      [1, 0, 1, 0],
    );
  }
});
test("the milk line flexes without leaving the side of the carton", () => {
  const poses = pathPoses("subject-milk", 2);
  assert.equal(poses.length, 8);
  for (const [, x, y, , h, u, v] of poses) {
    assert.deepEqual([x, u], [2.53, 7.59]);
    assert.ok(Math.min(y, h, v) > 7.5 && Math.max(y, h, v) < 12);
  }
});
test("the mouse wheel clears the slash before the cut is drawn", () => {
  const svg = render(library["mouse-off"]);
  assert.equal(svg.split('d="M4.207 4.207L19.793 19.793"').length - 1, 2);
  assert.ok(cues["act-mouse-off-1"].keys.includes("64%{opacity:0"));
  assert.ok(cues["act-mouse-off-2"].keys.includes("65%{stroke-dasharray:"));
});
test("every imported stroke knockout follows the visible slash, including reverse diagonals", () => {
  let checked = 0;
  for (const [name, svg] of Object.entries(lineData)) {
    if (!svg.includes('data-part="slash"')) continue;
    const [defs, art] = svg.split("</defs>");
    const visible = art.match(/data-part="slash"><path d="([^"]+)"/)?.[1];
    assert.ok(visible, name);
    const masks = [
      ...defs.matchAll(
        /data-part="slash"><path d="([^"]+)" fill="none" stroke="#000" stroke-width="([\d.]+)"/g,
      ),
    ];
    assert.ok(masks.length, name);
    for (const [, d, w] of masks) {
      assert.equal(d, visible, name);
      assert.ok(Number(w) > 2, name);
    }
    checked++;
  }
  assert.ok(checked >= 42);
});
test("every music beam follows both stems and its notehead remains tangent", () => {
  for (const name of [
    "subject-music",
    "music-ai",
    "music-key",
    "music-search",
    "music-spark",
  ]) {
    const heads = pathPoses(name, 1),
      stems = pathPoses(name, 2),
      beams = pathPoses(name, 3);
    assert.equal(heads.length, 9);
    for (const [i, [t, x, y, l, r, h, end]] of stems.entries()) {
      assert.deepEqual(beams[i], [t, x, l + 4, r, h + 4]);
      assert.deepEqual(heads[i].slice(8, 10), [x, y]);
      assert.ok(y > l + 4 && end > h + 4);
    }
  }
});
test("the two muted notes stay on their stems until the slash returns", () => {
  const left = pathPoses("music-off", 2),
    right = pathPoses("music-off", 3);
  const frames = pathPoses("music-off", 1);
  assert.equal(frames.length, 7);
  for (const [i, f] of frames.entries()) {
    assert.deepEqual(f.slice(1, 3), left[i].slice(8, 10));
    assert.deepEqual(f.slice(-2), right[i].slice(8, 10));
  }
  assert.equal(
    render(library["music-off"]).split("M3.207 3.207L20.793 20.793").length - 1,
    4,
  );
});
test("the swinging pendant remains attached at both upper facets", () => {
  const chain = pathPoses("subject-necklace", 1),
    stone = pathPoses("subject-necklace", 2);
  assert.equal(stone.length, 7);
  for (const [i, [t, x, y, dx, dy]] of stone.entries()) {
    const link = chain[i];
    assert.equal(link[0], t);
    assert.ok(Math.abs(link[5] - x + dx / 2) < 1e-6);
    assert.ok(Math.abs(link[11] - x - dx / 2) < 1e-6);
    for (const j of [6, 12]) assert.ok(Math.abs(link[j] - y - dy / 2) < 1e-6);
  }
});
test("a rolled newspaper keeps its gutter as both headlines reflow", () => {
  const roll = pathPoses("subject-newspaper", 1),
    lines = pathPoses("subject-newspaper", 2);
  assert.equal(roll.length, 7);
  for (const [i, [t, x, , w, u, , v]] of lines.entries()) {
    const fold = roll[i];
    assert.equal(fold[0], t);
    assert.equal(fold[3], fold[10]);
    assert.equal(fold[9], fold[14]);
    assert.equal(x, fold[9] + 2.52);
    assert.equal(x, u);
    assert.ok(x + w < 12.38 && u + v < 10.13);
  }
});
test("the notebook line ends at the pen tip throughout the writing motion", () => {
  const word = pathPoses("subject-notebook-pen", 2),
    tip = pathPoses("subject-notebook-pen", 3);
  assert.equal(word.length, 8);
  for (const [i, [t, start, y, x]] of word.entries()) {
    assert.ok(x >= start);
    assert.deepEqual(tip[i].slice(0, 3), [t, x, y]);
  }
});
test("both noodles stay suspended from the angled lower chopstick down to the rim", () => {
  const sticks = pathPoses("subject-noodles", 2),
    strands = pathPoses("subject-noodles", 3);
  assert.equal(sticks.length, 7);
  for (const [i, [t, x1, y1, x2, y2]] of sticks.entries()) {
    const row = strands[i];
    assert.equal(t, row[0]);
    for (const j of [1, 7]) {
      const x = row[j];
      assert.ok(Math.abs(y1 + ((y2 - y1) * (x - x1)) / (x2 - x1) - row[j + 1]) < 0.002);
      assert.deepEqual(row.slice(j + 4, j + 6), [x, 9.7]);
    }
  }
});
test("the rotating octahedron shares a moving vertex between all four faces", () => {
  const outline = pathPoses("octahedron-plus", 1),
    middle = pathPoses("octahedron-plus", 2),
    axis = pathPoses("octahedron-plus", 3);
  assert.equal(axis.length, 7);
  for (const [i, [t, a, b, x, y, c, d]] of axis.entries()) {
    const [u, l, h, v, w, r, k] = middle[i];
    assert.deepEqual([u, v, w], [t, x, y]);
    assert.deepEqual(outline[i], [t, a, b, r, k, c, d, l, h]);
    assert.ok(l < x && x < r && h < y && y < d);
  }
});
test("the pencil leaves the stroke in place when lifting off the page", () => {
  const pencil = pathPoses("subject-pencil", 1),
    line = pathPoses("subject-pencil", 2);
  assert.equal(pencil.length, 8);
  for (const [i, [t, x, y]] of pencil.entries()) {
    const [u, , , a, b] = line[i];
    assert.equal(t, u);
    if (t === 14 || t === 81) {
      assert.deepEqual(line[i].slice(1), line[i - 1].slice(1));
      assert.ok(y < b);
    } else assert.deepEqual([x, y], [a, b]);
  }
});
test("the zipper slider stays on the seam and both ends stay attached to the case", () => {
  const seam = pathPoses("subject-pencil-case", 2);
  assert.equal(seam.length, 7);
  for (const [, l, h, x, , , r, y, a, b] of seam) {
    assert.deepEqual([l, h, r, y], [1.67, 8.18, 14.17, 7.21]);
    assert.deepEqual([x, h], [a, b]);
  }
});
test("the pen slash uncovers the whole nib and barrel", () => {
  const pen = lineData["pen"].split("</defs>")[1].split("</g>").slice(1).join("</g>");
  assert.ok(lineData["pen-off"].includes(pen));
  assert.equal((lineData["pen-off"].match(/data-part="slash"/g) || []).length, 2);
});
test("the diagonal phone mask reveals an uninterrupted handset between rings", () => {
  assert.ok(lineData["phone-off"].includes(lineData.phone.slice(3, -4)));
  assert.equal((lineData["phone-off"].match(/data-part="slash"/g) || []).length, 2);
});
test("the photo ridge stays on each frame and leaves the corner clear", () => {
  for (const mark of "ai bolt circle-minus circle-plus code cog dollar down edit exclamation flame heart key minus pause pin plus question search share spark star up".split(
    " ",
  )) {
    const frames = pathPoses("photo-" + mark, 1);
    assert.equal(frames.length, 7);
    for (const [, x, y, left, , cx, , right, , foot, end] of frames) {
      if (mark.startsWith("circle-"))
        assert.ok(Math.abs(Math.hypot(x - 12, y - 12) - 9) < 0.001);
      else assert.deepEqual([x, y], mark === "edit" ? [4, 15] : [3, 16]);
      assert.ok(x < left && left < cx && cx < right && right < foot);
      assert.deepEqual([foot, end], [12.38, 13.46]);
    }
  }
});
test("the aircraft clear their runways without clipping the nose at the badge", () => {
  for (const key of ["landing", "takeoff"]) {
    const base = "subject-plane-" + key,
      runway = pathPoses(base, 1),
      aircraft = pathPoses(base, 2);
    assert.equal(aircraft.length, 7);
    for (const [i, row] of aircraft.entries()) {
      assert.deepEqual(runway[i], [row[0], 1.73, 13.47, 7.21]);
      const [, x, tail] = row,
        nose = row.at(-1),
        end = row.at(-2);
      assert.ok(tail < 11 && nose < 7.37 && end === 14.16);
      // The badge cutout starts with a radius-four arc at (12,12).
      // Measure clearance to the belly including half the stroke.
      const dx = end - x,
        dy = nose - tail;
      const gap = ((12 - tail) * dx - (12 - x) * dy) / Math.hypot(dx, dy);
      assert.ok(gap > 4.625, key + " at " + row[0]);
    }
    assert.deepEqual(aircraft[0].slice(1), aircraft.at(-1).slice(1));
  }
});
test("the pilcrow direction stays attached as the arrow extends", () => {
  for (const side of ["left", "right"]) {
    const frames = pathPoses("pilcrow-" + side, 1);
    assert.equal(frames.length, 6);
    for (const [, a, y, b, x1, y1, x2, y2, x3, y3] of frames) {
      assert.equal(side === "left" ? a : b, x2);
      assert.equal(x1, x3);
      assert.equal(y, y2);
      assert.equal(y1 + y3, 2 * y);
    }
  }
});
test("the plant keeps both leaves on the bending stem and its root inside the pot", () => {
  const stem = pathPoses("subject-plant", 2),
    tip = pathPoses("subject-plant", 3),
    side = pathPoses("subject-plant", 4);
  assert.equal(stem.length, 7);
  for (const [i, [t, x, y, a, b, c]] of stem.entries()) {
    assert.deepEqual([x, y], [6.67, 10.21]);
    assert.deepEqual(tip[i].slice(0, 3), [t, a, c]);
    assert.deepEqual(side[i].slice(0, 3), [t, a, b]);
  }
});
test("the print head runs along two rails and deposits material directly below its tip", () => {
  const rails = pathPoses("subject-printer-3d", 2),
    head = pathPoses("subject-printer-3d", 3),
    layers = pathPoses("subject-printer-3d", 4);
  assert.equal(head.length, 7);
  for (const [i, [t, x, y, dx]] of head.entries()) {
    const [, l, h, a, b, k, r] = rails[i];
    assert.deepEqual([a, b, h], [x + dx, x - dx, k]);
    assert.ok(a - l > 1.25 && b < r && y > h);
    assert.equal(layers[i][0], t);
    assert.equal(layers[i].at(-1), x);
  }
});
test("the input and output paper stay on the printer and return to full height", () => {
  for (const key of ["printer-check", "printer-x"]) {
    const source = pathPoses(key, 1),
      copy = pathPoses(key, 2);
    assert.equal(source.length, 7);
    for (const [i, [t, l, b, y]] of source.entries()) {
      assert.equal(copy[i][0], t);
      assert.deepEqual([l, b, source[i].at(-1)], [7, 9, 9]);
      assert.ok(y < b && copy[i][4] > 15);
      assert.ok(Math.abs((y - 4) / 3.81 - (20 - copy[i][4]) / 2.83) < 1e-6);
    }
  }
});
test("the two prisms keep every visible ridge attached while turning", () => {
  const front = pathPoses("prism-plus", 1),
    side = pathPoses("prism-plus", 2),
    top = pathPoses("prism-plus", 3);
  assert.equal(front.length, 7);
  for (const [i, [t, x, y, z]] of front.entries()) {
    assert.deepEqual(top[i].slice(3, 5), [x, y]);
    assert.deepEqual(side[i].slice(0, 3), [t, x, z]);
  }
  const shape = pathPoses("rectangular-prism-plus", 1),
    edge = pathPoses("rectangular-prism-plus", 2),
    right = pathPoses("rectangular-prism-plus", 3),
    left = pathPoses("rectangular-prism-plus", 4);
  assert.equal(shape.length, 7);
  for (const [i, [t, x, y, z]] of edge.entries()) {
    assert.deepEqual(shape[i].slice(8, 10), [x, y]);
    assert.deepEqual(right[i], [t, x, z, ...shape[i].slice(1, 3)]);
    assert.deepEqual(left[i], [t, ...shape[i].slice(5, 7), x, z]);
  }
});
test("both robot arm supports and the wrist stay attached to the same elbow", () => {
  const supports = pathPoses("subject-robot-arm", 1),
    joint = pathPoses("subject-robot-arm", 2),
    arm = pathPoses("subject-robot-arm", 3),
    claw = pathPoses("subject-robot-arm", 4);
  assert.equal(arm.length, 7);
  for (const [i, [t, a, b, u, v]] of arm.entries()) {
    const [, left, y] = joint[i],
      x = left + 1.56;
    assert.equal(t, claw[i][0]);
    assert.deepEqual(claw[i].slice(5, 7), [u, v]);
    for (const [j, k] of [[a, b], supports[i].slice(6, 8), supports[i].slice(10, 12)])
      assert.ok(Math.abs(Math.hypot(j - x, k - y) - 1.56) < 1e-6);
  }
});
test("the light ring has a full hoop and two feet when the disabled mark withdraws", () => {
  const body = render(library["ring-light-off"]);
  assert.ok(body.includes("A4.44 4.44 0 0 1 6.72 10.99"));
  assert.ok(body.includes("M6.72 13.09L9.12 14.33"));
});
test("both sails stay tied to the mast as the hull rocks", () => {
  const mast = pathPoses("subject-sailboat", 1),
    main = pathPoses("subject-sailboat", 2),
    jib = pathPoses("subject-sailboat", 3);
  assert.equal(mast.length, 7);
  for (const [i, [t, x, y, u, v, a, b]] of mast.entries()) {
    assert.deepEqual([u, v], [a, b]);
    const along = (f) => [x + f * (u - x), y + f * (v - y)];
    assert.deepEqual(main[i].slice(0, 3), [t, x, y]);
    assert.deepEqual(main[i].slice(-2), along(0.65));
    assert.deepEqual(jib[i].slice(1, 3), along(0.32));
    assert.deepEqual(jib[i].slice(-2), along(0.77));
  }
});
test("a scan bar shortens before reaching the rounded corner of the badge", () => {
  for (const suffix of ["", "-barcode", "-text", "-qr"]) {
    const rows = pathPoses("subject-scan" + suffix, 2);
    assert.equal(rows.length, 9);
    for (const [i, [, x, y, r]] of rows.entries()) {
      assert.ok(x < r && r <= 13);
      const [, , v, b] = rows[Math.max(i - 1, 0)];
      for (let k = 0; k <= 20; k++) {
        const right = b + ((r - b) * k) / 20,
          bottom = v + ((y - v) * k) / 20;
        assert.ok(Math.hypot(Math.max(0, 12 - right), Math.max(0, 12 - bottom)) > 4.625);
      }
    }
  }
});
test("the scooter deck joins both hubs through the lift and landing", () => {
  const wheel = pathPoses("subject-scooter", 2),
    body = pathPoses("subject-scooter", 3);
  assert.equal(wheel.length, 8);
  for (const [i, [t, left, height, r]] of wheel.entries()) {
    assert.deepEqual(body[i].slice(0, 3), [t, 3.44, 10.11]);
    assert.equal(body[i][6], height);
    assert.ok(Math.abs(body[i][5] - left - r) < 1e-6);
  }
});
test("the roller stays on the scroll and the text stays centered on the sheet", () => {
  const page = pathPoses("subject-scroll", 2),
    roller = pathPoses("subject-scroll", 3),
    text = pathPoses("subject-scroll", 4);
  assert.equal(page.length, 6);
  for (const [i, [t, , top, y]] of page.entries()) {
    assert.deepEqual([roller[i][0], roller[i][2]], [t, y]);
    assert.deepEqual([text[i][0], text[i][2]], [t, (top + y) / 2]);
  }
});
test("a moving search rim clears the stationary pen strokes throughout the sweep", () => {
  for (const [mark, radius] of [
    ["x", Math.hypot(3.182, 3.182)],
    ["check", Math.hypot(3.779, 2.272)],
  ]) {
    const cue = cues[`act-search-${mark}-1`];
    assert.equal(cue.origin, "11px 11px");
    const offsets = [
      ...cue.keys.matchAll(/translate\(([-.\d]+)px,([-.\d]+)px\) rotate\(/g),
    ];
    assert.equal(offsets.length, 5);
    for (const [, x, y] of offsets) assert.ok(8.5 - Math.hypot(+x, +y) - radius > 2.65);
  }
});
test("the address panel and both dividers follow the label fold", () => {
  const box = pathPoses("subject-shipping-label", 1),
    seam = pathPoses("subject-shipping-label", 2),
    address = pathPoses("subject-shipping-label", 3);
  assert.equal(box.length, 6);
  for (const [i, [t, , y, , x, v]] of seam.entries()) {
    assert.deepEqual(
      [box[i][0], box[i].at(-1), v, address[i][2]],
      [t, y, y, (y + 2.58) / 2],
    );
    assert.ok(x < 8.3);
  }
});
test("the handle keeps its feet on the bag as the opening flexes", () => {
  const bag = pathPoses("subject-shopping-bag", 1),
    handle = pathPoses("subject-shopping-bag", 2);
  assert.equal(bag.length, 7);
  for (const [i, [t, , y]] of handle.entries()) {
    assert.deepEqual([bag[i][0], bag[i][10], handle[i].at(-1)], [t, y, y]);
  }
});
test("a complete shield sits behind the retracting slash", () => {
  assert.ok(render(library["shield-off"]).includes("A10.25 10.25 0 0 1 4 12Z"));
});
test("cart wheels and the entire basket share an axle while results animate separately", () => {
  for (const [name, count] of [
    ["shopping-cart-check", 3],
    ["shopping-cart-key", 4],
    ["shopping-cart-bolt", 3],
    ["shopping-cart-spark", 4],
  ]) {
    const body = render(library[name]);
    assert.equal(body.split(`data-step="act-${name}-1"`).length - 1, count);
    assert.equal(
      cues[`act-${name}-1`].origin,
      name.endsWith("-check") ? "8px 20.25px" : "6px 19px",
    );
  }
});
test("shortcut arrows bend at the elbow without separating from their heads", () => {
  const rows = pathPoses("subject-shortcut", 2);
  assert.equal(rows.length, 6);
  for (const [, x, , b, l, y, , , u, , , a, v] of rows) {
    assert.deepEqual([x, u, y], [l, a, v]);
    assert.ok(b > y);
  }
});
test("the sitemap routes every branch to the center of its node", () => {
  const bus = pathPoses("subject-sitemap", 2),
    node = pathPoses("subject-sitemap", 3);
  assert.equal(bus.length, 6);
  for (const [i, [t, , top, y, x, b, , u, v]] of bus.entries()) {
    assert.deepEqual([top, x, y], [4.56, u, v]);
    assert.deepEqual([node[i][0], node[i][2]], [t, b]);
    assert.ok(Math.abs(node[i][1] + 1.39 - x) < 1e-8);
  }
  const leaf = pathPoses("sitemap-minus", 1),
    lines = pathPoses("sitemap-minus", 2),
    root = pathPoses("sitemap-minus", 3);
  for (const [i, [t, x, , , u, y]] of lines.entries()) {
    assert.deepEqual([t, x, y], [root[i][0], u, root[i][3]]);
    assert.ok(Math.abs(x - leaf[i][1] - 3) < 1e-8);
  }
});
test("the sock toe seam attaches at both ends through the ankle flex", () => {
  const body = pathPoses("subject-sock", 1),
    seam = pathPoses("subject-sock", 2);
  assert.equal(body.length, 6);
  for (const [i, row] of body.entries()) {
    assert.deepEqual(seam[i].slice(4, 6), row.slice(-4, -2));
    assert.deepEqual(seam[i].slice(-2), row.slice(9, 11));
  }
});
test("the stadium rim carries its mast and both side walls", () => {
  const rim = pathPoses("subject-stadium", 1),
    wall = pathPoses("subject-stadium", 2);
  assert.equal(rim.length, 7);
  for (const [i, [t, x, y, , , , , r, v]] of rim.entries()) {
    assert.deepEqual(wall[i].slice(0, 3), [t, x, y]);
    assert.deepEqual(wall[i].slice(9, 11), [r, v]);
    assert.equal(wall[i].at(-2), y - 1.9575);
  }
});
test("the moving solar panel divider terminates on the crossbar", () => {
  const cells = pathPoses("subject-solar-panel", 2),
    foot = pathPoses("subject-solar-panel", 3);
  assert.equal(cells.length, 7);
  for (const [i, [t, , y, , x, , b]] of cells.entries()) {
    assert.deepEqual(foot[i].slice(0, 3), [t, x, b]);
    assert.equal(cells[i].at(-1), y);
  }
});
test("the stylus tip and the drawn end coincide throughout the writing pass", () => {
  const tip = pathPoses("subject-stylus", 1),
    line = pathPoses("subject-stylus", 3);
  assert.equal(tip.length, 7);
  for (const [i, [t, x, y]] of tip.entries()) {
    const [time, left, base, right] = line[i];
    assert.equal(time, t);
    assert.ok(right >= left);
    if (t >= 15 && t <= 47) assert.deepEqual([x, y], [right, base]);
    else assert.ok(y < base);
  }
});
test("the star behind the slash has no open seam as the mask withdraws", () => {
  assert.ok(
    render(library["star-off"]).includes(lineData.star.match(/<path d="([^"]+)"/)[1]),
  );
});
test("both tablet window bars stay attached as the front phone slides", () => {
  const back = pathPoses("subject-tablet-smartphone", 1),
    front = pathPoses("subject-tablet-smartphone", 2);
  assert.equal(back.length, 6);
  for (const [i, [t, x]] of back.entries()) {
    assert.equal(front[i][0], t);
    assert.equal(front[i][5], x);
    assert.equal(back[i].at(-1), front[i].at(-6));
  }
});
test("a moving tag keeps the pin stationary as the price turns", () => {
  for (const mark of [
    "bolt",
    "code",
    "cog",
    "dollar",
    "down",
    "exclamation",
    "pause",
    "pin",
    "question",
    "share",
  ]) {
    const name = "tag-" + mark;
    assert.equal(cues["act-" + name + "-1"].origin, "7.5px 7.5px");
    assert.ok(!render(library[name]).match(/<path d="M6.5 7.5[^>]+data-step=/));
  }
});
test("both timeline dividers track their moving marker without overshooting", () => {
  for (const mark of ["plus", "minus", "exclamation"]) {
    const name = "timeline-event-" + mark;
    const ring = pathPoses(name, 1),
      left = pathPoses(name, 2),
      right = pathPoses(name, 3);
    assert.equal(ring.length, 7);
    for (const [i, [t, x, y]] of ring.entries()) {
      assert.deepEqual(left[i], [t, x, y, 4]);
      assert.ok(Math.abs(right[i][1] - x - 4) < 1e-7);
      assert.equal(right[i][2], y);
    }
  }
});
test("each trend arrow hinges on the moving end of the chart", () => {
  for (const dir of ["up", "down"]) {
    const k = "subject-trending-" + dir;
    const path = pathPoses(k, 1),
      arrow = pathPoses(k, 2);
    assert.equal(path.length, 7);
    for (const [i, row] of path.entries())
      assert.deepEqual(row.slice(-2), [arrow[i][3], arrow[i][2]]);
  }
});
test("the tv antenna hinges stay on the screen even behind a slash", () => {
  for (const [k, i, x, y] of [
    ["subject-tv", 2, 8, 5.85],
    ["tv-off", 1, 12, 8],
  ]) {
    const rows = pathPoses(k, i);
    assert.equal(rows.length, 6);
    for (const row of rows) assert.deepEqual(row.slice(3, 5), [x, y]);
  }
});
test("the umbrella canopy hinges on the shaft throughout the fold", () => {
  const rim = pathPoses("umbrella-off", 1),
    shaft = pathPoses("umbrella-off", 2);
  assert.equal(rim.length, 7);
  for (const [i, [t, l, y, r, h]] of rim.entries()) {
    assert.deepEqual(shaft[i].slice(0, 3), [t, 12, y]);
    assert.equal(l + r, 12);
    assert.equal(y - h, 4);
  }
});
test("the unplug badge restores both prongs before striking through", () => {
  const rows = pathPoses("unplug", 1);
  assert.equal(rows.length, 7);
  for (const [, x, y, v, b, h, k] of rows)
    assert.deepEqual([x, v, b, h, k], [9, 9, 15, y, 9]);
});
test("both lock portraits stay closed as the head nods", () => {
  for (const key of ["user-lock", "user-round-lock"]) {
    const head = lineData[key].match(/<path d="([^"]+)"/g)[1];
    assert.ok(head.endsWith('Z"'));
  }
});
test("vacuum hinges keep the nozzle centered and both reels tangent to the tape", () => {
  const rows = pathPoses("subject-vacuum", 2);
  assert.equal(rows.length, 7);
  for (const [, x, y, , a, , b, , c, , d, e, f, w] of rows) {
    assert.equal(x, 4.54);
    assert.equal(y, 8.33);
    assert.equal(a, x);
    assert.equal(b, c);
    assert.equal(d, f);
    assert.ok(Math.abs(e + w / 2 - c) < 0.0001);
  }
  const left = pathPoses("subject-voicemail", 1),
    right = pathPoses("subject-voicemail", 2);
  for (const [i, [, x, y, r]] of left.entries()) {
    assert.equal(x, 4.27);
    assert.equal(y, 7.21);
    assert.equal(right[i][2], y);
    assert.ok(Math.abs(r + right[i][3] - 4.52) < 0.001);
  }
  assert.doesNotMatch(lineData["video-off"], /M8 3L16.3|M12 12"/);
});
test("all twenty corner signs keep their own stroke clock outside the rotating world", () => {
  const names = JSON.parse(browserData())
    .slice(-42)
    .map((e) => e.name)
    .filter((n) => n.startsWith("world-"));
  assert.equal(names.length, 20);
  for (const n of names) {
    const s = render(library[n]);
    assert.ok(s.includes("clip-path="));
    assert.ok(s.indexOf("act-" + n + "-5") > s.indexOf("act-" + n + "-4"));
  }
});
test("the bolt stays closed when its strike lifts and the wallet snap stays between the seams", () => {
  assert.match(lineData["zap-off"], /M13\.388 5\.509[^"]+Z"/);
  const flap = pathPoses("subject-wallet", 2);
  for (const [i, [, , top, , , bottom]] of flap.entries()) {
    const [, , y] = pathPoses("subject-wallet", 3)[i];
    assert.ok(Math.abs(y - (top + bottom) / 2) < 0.001);
    assert.ok(y - top > 1.5);
  }
});
test("wristwatch hands stay anchored and keep their ratio during the return", () => {
  const times = (part) =>
    [
      ...cues["act-subject-wristwatch-" + part].keys.matchAll(
        /([\d.]+)%\{transform:rotate\((-?[\d.]+)deg/g,
      ),
    ].map(([, t, a]) => [Number(t), Number(a)]);
  const minute = times(1),
    hour = times(2);
  assert.equal(minute.length, 6);
  assert.deepEqual(
    minute,
    hour.map(([t, a]) => [t, a * 12]),
  );
  assert.deepEqual(minute.at(-1), [100, 0]);
  assert.equal(
    cues["act-subject-wristwatch-1"].origin,
    cues["act-subject-wristwatch-2"].origin,
  );
});

test("optical corrections stay inside the SVG and wrap the complete drawing once", () => {
  for (const [name, values] of Object.entries(corrections)) {
    const [scale, x, y] = values;
    assert.ok(
      library[name] && values.length === 3 && values.every(Number.isFinite),
      name,
    );
    assert.ok(
      scale >= 0.88 && scale <= 1.18 && Math.max(Math.abs(x), Math.abs(y)) <= 1.25,
      name,
    );
    assert.ok(scale !== 1 || x !== 0 || y !== 0, name);
    const drawing = render(library[name], 24);
    const opening = drawing.match(
      /^<svg [^>]*width="24" height="24"[^>]*><g transform="translate\(([-.\d]+) ([-.\d]+)\) scale\(([.\d]+)\)">/,
    );
    assert.ok(opening && drawing.endsWith("</g></svg>"), name);
    assert.equal(+opening[3], scale);
    assert.ok(Math.abs(+opening[1] + 8 * scale - 8 - x) < 0.0001, name);
    assert.ok(Math.abs(+opening[2] + 8 * scale - 8 - y) < 0.0001, name);
  }
  // A second correction on a badge's backing would move it relative to its cutout.
  assert.match(render(library["folder-check"]), /scale\([^)]+\)"><defs>/);
  const pocket = svg(catalog.folder).match(/<g transform="([^"]+)"/)[1];
  assert.ok(!render(library["folder-check"]).includes(pocket));
  assert.doesNotMatch(render(example["browser-window"]), /scale\(/);
});

test("directional controls and level indicators keep a common optical frame", () => {
  for (const family of [
    ["chevron-down", "chevron-left", "chevron-right", "chevron-up"],
    ["plus", "minus"],
    ["signal", "signal-zero", "signal-low", "signal-medium", "signal-high"],
    ["volume", "volume-1", "volume-2"],
    ["wifi", "wifi-low", "wifi-high"],
  ]) {
    for (const name of family) {
      assert.ok(library[name], name);
      assert.deepEqual(corrections[name], corrections[family[0]], name);
    }
  }
  assert.ok(corrections.globe[0] < 1 && corrections.plus[0] > 1);
  assert.ok(motionCSS().includes(" > svg path:first-child {animation:sb-progress"));
});

test("every catalog icon accepts a continuous stroke and color without changing the tone groups", () => {
  for (const side of Object.values(limits))
    for (const key of Object.keys(side)) assert.ok(library[key], key);
  for (const [key, entry] of Object.entries(library)) {
    const source = render(entry);
    assert.equal(appearance(source, key), source);
    const weights = [0.85, 1.121, 1.25, 1.351, 1.5].map((w) => weightScale(key, w));
    assert.ok(
      weights.every((v, i) => !i || v > weights[i - 1]),
      key,
    );
    for (const w of [0.85, 1.5]) {
      const custom = appearance(source, key, w, "#496add");
      assert.match(custom, /^<svg [^>]*color="#496add"/);
      assert.deepEqual(
        custom.match(/(?:opacity|data-step|data-ink|mask|clip-path)="[^"]+"/g),
        source.match(/(?:opacity|data-step|data-ink|mask|clip-path)="[^"]+"/g),
        key,
      );
      const visible = custom.replace(/<defs>.*?<\/defs>/g, "");
      if (!/<(?:path|circle|rect|ellipse)\b(?![^>]*stroke="none")/.test(visible)) {
        assert.match(visible, /matrix\(/, key);
        assert.equal(
          visible.match(/matrix\(/g).length,
          visible.match(/<path /g).length,
          key,
        );
      }
    }
  }
});
test("stroke controls scale nested grids, slash clearances and animated pen widths", () => {
  const ad = appearance(render(library.ad), "ad", 1.5);
  assert.match(ad, /stroke-width="1.5"/);
  assert.match(ad, /stroke-width="2.4"/);
  const off = appearance(render(library["wifi-off"]), "wifi-off", 1.5);
  assert.match(off, /stroke-width="5.15"/);
  assert.match(motionCSS(), /stroke-width:calc\(3\.62 \* var\(--sb-weight,1\)\)/);
  assert.ok(weightScale("file-zip", 1.5) < 1.2);
  for (const weight of [0.1, Infinity, NaN, 2])
    assert.throws(() => appearance("", "ad", weight), /weight/);
  for (const bad of ["red", '#fff"', "url(x)"])
    assert.throws(() => appearance("", "ad", 1, bad), /color/);
});
