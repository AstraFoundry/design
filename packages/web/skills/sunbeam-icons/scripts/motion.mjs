import {
  catalog,
  globe,
  meridian,
  mutedStyle,
  openFolder,
  replyStep,
  style,
} from "./catalog.mjs";
import { sample, lengthOf, kit, toD } from "./lib/kit.mjs";

import { collectionMotion } from "./collection-motion.mjs";

// Path numbers here are one-based CSS indices. Geometry lives in catalog.mjs.
const rules = [];
const move = (name, part, transform, origin = "8px 8px", time = 320, lag = 0) => {
  const sel = '[data-sunbeam="' + name + '"]';
  const target = " > svg > path" + (part === "*" ? "" : ":nth-of-type(" + part + ")");
  const timing = time + "ms cubic-bezier(.22,.85,.25,1) " + lag + "ms";
  const anim = transform.startsWith("@");
  const playback = name === "globe" ? "linear 2" : "ease-in-out";
  rules.push({
    name,
    sel,
    target,
    origin,
    rest:
      "transform-origin:" +
      origin +
      ";" +
      (anim ? "" : "transition:transform " + timing + ";"),
    active: anim
      ? "animation:sb-" +
        transform.slice(1) +
        " " +
        time +
        "ms " +
        playback +
        " " +
        lag +
        "ms;"
      : "transform:" + transform + ";",
  });
};
const turn = (d) => "rotate(" + d + "deg)",
  shift = (x, y) => "translate(" + x + "px," + y + "px)",
  scale = (n) => "scale(" + n + ")";
move("bell", 1, "@ring", "8px 2.5px", 670);
move("bell", 2, "@chime", "8px 7px", 650, 35);
move("settings", 1, turn(60), undefined, 530);
move("calendar", 5, shift(3.8, 0), undefined, 370);
move("bot", "n+3", "@blink", "8px 9px", 570);
move("bot", 2, turn(14), "7.5px 5.5px", 290);
// Interpolate both outlines together to keep the stroke weight constant.
// Browsers without CSS paths use the same horizontal scale on both layers.
export const folderMotion = [
  { pivot: 13.5, scale: 0.81 },
  { pivot: 1.5, scale: 1.38 },
];
openFolder(kit(style)).forEach(({ shape }, i) => {
  const { pivot, scale } = folderMotion[i];
  const origin = `13.5px ${pivot}px`;
  const timing = "350ms cubic-bezier(.22,.85,.25,1)";
  rules.push({
    name: "folder",
    sel: '[data-sunbeam="folder"]',
    target: ` > svg > path:nth-of-type(${i + 1})`,
    origin,
    rest: `transform-origin:${origin};transition:d ${timing},transform ${timing};`,
    active: `d:path("${toD(shape)}");transform:var(--sb-folder-fit,scale(0.82,${scale}));`,
  });
});
move("image", 2, shift(0.75, -0.86) + " scale(1.11)", "6.25px 6.25px", 420);
move("layers", 1, shift(0, -0.96));
move("layers", 3, shift(0, 0.94));
move("sun", 1, scale(1.15));
move("sun", "n+2", "rotate(45deg) scale(1.05)", undefined, 550);
move("camera", 2, "@shutter", "8px 8.75px", 475);
move("clock", 2, turn(90), "7.5px 7.5px", 520);
move("copy", 1, shift(0.78, 0.78));
move("copy", 2, shift(-0.65, -0.65));
export const replyTimes = [0, 580, 980, 1320, 2000];
const conversationMs = replyTimes.at(-1);
move("messages", 1, "@reply-left", "5.85px 11.19px", conversationMs);
move("messages", 2, "@reply-right", "10.15px 4.09px", conversationMs);
move("message", 2, "scaleX(1.46)", "8px 7.5px");
move("message", 1, turn(-5), "4px 12px");
move("home", 1, "scaleY(1.085)", "8px 13.5px");
// Equal and opposite rotations move both paths in a circle without turning the handle.
move("search", "*", "@search", "8px 8px", 1200);
move("inbox", 2, shift(0, -1.12));
move("file-text", 3, "scaleX(1.75)", "6.25px 10.5px", 300, 75);
move("file-text", 2, "scaleX(.75)", "6.25px 7.5px");
move("trash", "-n+2", turn(10), "12.5px 4.5px");
move("users", 3, shift(0.7, -0.48));
move("users", 4, shift(0.72, 0));
move("lock", 2, "@tug", "8px 6.5px", 500);
move("more", 1, "@hop", undefined, 390);
move("more", 2, "@hop", undefined, 390, 65);
move("more", 3, "@hop", undefined, 390, 130);
move("download", "-n+2", shift(0, 1.85));
move("share", "-n+2", shift(0, -1.15));
move("external-link", "n+2", shift(0.99, -0.99));
move("link", 1, "@link-left", "5.5px 7.5px", 760);
move("link", 2, "@link-right", "10.5px 7.5px", 760);
move("link", 3, "@link-bridge", "8px 7.5px", 760);
move("pencil", "*", "@write", "3px 13px", 610);
move("megaphone", "*", turn(-10), "5.5px 10.5px");
move("workflow", 1, scale(1.17), "4.5px 4.5px");
move("workflow", 2, scale(1.17), "11.5px 11.5px", 320, 105);
move("globe", 3, "@longitude", undefined, 650);
move("globe", 4, "@horizon", undefined, 650);
move("moon", 1, turn(-24));
move("monitor", 1, "scale(1.088,1.095)", "8px 10.5px");
move("scan", "*", scale(0.82));
move("maximize", "-n+2", shift(0.95, -0.95));
move("maximize", "n+3", shift(-0.95, 0.95));
move("sparkles", 1, "rotate(90deg)", "7px 8.5px", 550);
move("sparkles", "n+2", "rotate(-90deg) scale(1.28)", "12.5px 3.5px", 520, 85);
move("contrast", 2, turn(180), "7.5px 8px", 470);
move("code", 1, shift(-0.95, 0));
move("code", 2, shift(0.95, 0));
move("terminal", 3, "@type", undefined, 615);
move("terminal", 2, shift(0.54, 0));
move("rotate", "*", turn(-52), "8px 8px", 450);
move("plus", "*", turn(90), "7.5px 7.5px");
move("minus", 1, "scaleX(.73)", "7.5px 7.5px");
move("chevron-down", 1, shift(0, 1.55));
move("chevron-right", 1, shift(1.55, 0));
move("chevrons-up-down", 1, shift(0, -1));
move("chevrons-up-down", 2, shift(0, 1));
move("arrow-right", "*", shift(1.55, 0));
move("arrow-up", "*", shift(0, -1.32));
move("menu", 1, shift(0.97, 0));
move("menu", 2, shift(-0.97, 0));
move("menu", 3, shift(0.97, 0));
// The middle meridian visibly sweeps left to right. Its neighbor disappears
// behind the rim, then emerges on the opposite side. At the end of a pass
// the two strokes trade places, with no visual reset between passes.
export function globeFrame(t) {
  const radius = globe.radius - globe.inset;
  const angle = Math.asin(globe.halfWidth / radius);
  const x = radius * Math.sin((2 * t - 1) * angle);
  const distance = Math.min(t, 1 - t);
  const side = (t < 0.5 ? 1 : -1) * radius * Math.sin(angle + (distance * Math.PI) / 2);
  const fade = Math.max(0, Math.min(1, (0.4 - distance) / 0.25));
  return [
    { dx: x, opacity: 1 },
    { dx: side, opacity: fade * fade * (3 - 2 * fade) },
  ];
}

function spin(which) {
  const k = kit(style);
  return Array.from({ length: 21 }, (_, i) => {
    const { dx, opacity } = globeFrame(i / 20)[which];
    return `${i * 5}%{d:path("${toD(meridian(k, dx).shape)}");opacity:${opacity.toFixed(3)}}`;
  }).join("\n");
}
// Pull the ends apart, then let the connector catch as they settle.
function linkEnd(direction) {
  return `
    30%, 38% {transform:${shift(direction * 1.38, -direction * 0.72)} rotate(-9deg)}
    63% {transform:${shift(-direction * 0.28, 0)}}
    80% {transform:${shift(direction * 0.13, 0)}}
    100% {transform:none}`;
}
// Four replies, each with a different amount of reading time. A bubble
// changes rows while invisible. The opposite bubble becomes the older one.
export function replyKeyframes(right) {
  const frames = [];
  const older = `var(--sb-history, ${style.duo})`;
  const side = right ? 1 : -1;
  const top = right ? 0 : -replyStep;
  const bottom = right ? replyStep : 0;
  const frame = (ms, x, y, scale, opacity, ink, easing = "ease-in-out") => {
    frames.push({ ms, x, y, scale, opacity, ink, easing });
  };
  frame(0, 0, 0, 1, 1, right ? older : 1);
  for (let i = 0; i < replyTimes.length - 1; i++) {
    const start = replyTimes[i],
      duration = replyTimes[i + 1] - start;
    const at = (f) => start + duration * f;
    if (right === (i % 2 === 0)) {
      frame(at(0.27), 0, top - 0.96, 0.38, 0, older);
      frame(
        at(0.34),
        side * 1.32,
        bottom + 1.35,
        0.2,
        0,
        1,
        "cubic-bezier(.2,.68,.24,1)",
      );
      frame(at(0.77), 0, bottom - 0.09, 1.02, 1, 1);
      frame(at(1), 0, bottom, 1, 1, 1);
    } else {
      frame(at(0.135), 0, bottom, 1, 1, 1, "cubic-bezier(.28,.62,.28,1)");
      frame(at(0.72), 0, top, 1, 1, older);
      frame(at(1), 0, top, 1, 1, older);
    }
  }
  return frames;
}
function replies(right) {
  return replyKeyframes(right)
    .map(({ ms, x, y, scale, opacity, ink, easing }) => {
      const at = Number(((100 * ms) / conversationMs).toFixed(3));
      return `${at}%{transform:translate(${x}px,${y}px) scale(${scale});opacity:${opacity};stroke-opacity:${ink};animation-timing-function:${easing}}`;
    })
    .join("\n");
}
const frames = `/* Sunbeam Icons • Apply data-sunbeam="bell" to a button containing its inline SVG. */
@supports (d:path("M0 0L1 1")) {
[data-sunbeam="folder"] > svg {--sb-folder-fit:none}
@keyframes sb-longitude {
${spin(0)}
}
@keyframes sb-horizon {
${spin(1)}
}
}
@keyframes sb-link-left {${linkEnd(-1)}}
@keyframes sb-link-right {${linkEnd(1)}}
@keyframes sb-link-bridge {
  0%,100% {stroke-dasharray:5.75 5.75;stroke-dashoffset:0;opacity:1}
  23%,38% {stroke-dasharray:5.75 5.75;stroke-dashoffset:5.75;opacity:0}
  45% {opacity:1}
  63% {stroke-dasharray:5.75 5.75;stroke-dashoffset:0}
}
@keyframes sb-reply-left {
${replies(false)}
}
@keyframes sb-reply-right {
${replies(true)}
}
@keyframes sb-search {
  0%   {transform:rotate(0deg) translateX(0px) rotate(0deg);animation-timing-function:ease-in}
  15%  {transform:rotate(72deg) translateX(1.28px) rotate(-72deg);animation-timing-function:linear}
  85%  {transform:rotate(648deg) translateX(1.28px) rotate(-648deg);animation-timing-function:ease-out}
  100% {transform:rotate(720deg) translateX(0px) rotate(-720deg)}
}
@keyframes sb-ring{18%{transform:rotate(16deg)}41%{transform:rotate(-12deg)}62%{transform:rotate(7deg)}83%{transform:rotate(-3deg)}}
@keyframes sb-chime{19%{transform:rotate(-12deg)}41%{transform:rotate(10deg)}62%{transform:rotate(-6deg)}83%{transform:rotate(3deg)}}
@keyframes sb-blink{19%{transform:scaleY(1)}35%,43%{transform:scaleY(.18)}62%{transform:scaleY(1)}85%{transform:translateX(.46px)}}
@keyframes sb-shutter{31%{transform:scale(.38)}67%{transform:scale(1.13)}}
@keyframes sb-tug{32%{transform:scaleY(1.21)}62%{transform:scaleY(.94)}}
@keyframes sb-hop{42%{transform:translateY(-1.77px)}}
@keyframes sb-write{22%{transform:translate(-1px,-.5px) rotate(-8deg)}44%{transform:translate(.2px,-1.38px) rotate(1deg)}67%{transform:translate(.8px,-.2px) rotate(-5deg)}85%{transform:translate(1.19px,-.8px)}}
@keyframes sb-type{25%,65%{opacity:0}45%,85%{opacity:1}}
@keyframes sb-ink {
  from { stroke-dasharray:var(--sb-run) var(--sb-run); stroke-dashoffset:var(--sb-run); opacity:0 }
  3% { opacity:1 }
  to { stroke-dasharray:var(--sb-run) var(--sb-run); stroke-dashoffset:0; opacity:1 }
}
@keyframes sb-progress { to { transform:rotate(360deg) } }
`;

// Keep the check continuous through its corner. Lift the pen between diagonals.
// A small overrun prevents a round cap from peeking through at the far end.
export const strokes = {
  check: [[1, 390, 0]],
  "circle-check": [[2, 390, 0]],
  x: [
    [1, 185, 0],
    [2, 185, 230],
  ],
  "circle-x": [
    [2, 185, 0],
    [3, 185, 230],
  ],
};
for (const [name, plan] of Object.entries(strokes)) {
  for (const [index, duration, delay] of plan) {
    const part = catalog[name].icon()[index - 1];
    const length = Math.ceil(lengthOf(sample(part.shape, 0.01)[0]) * 100) / 100;
    const run = length + 0.75;
    rules.push({
      name,
      sel: '[data-sunbeam="' + name + '"]',
      target: " > svg > path:nth-of-type(" + index + ")",
      rest: "",
      active:
        "--sb-run:" +
        run.toFixed(2) +
        ";stroke-dasharray:var(--sb-run) var(--sb-run);animation:sb-ink " +
        duration +
        "ms cubic-bezier(.32,.1,.55,1) " +
        delay +
        "ms both;",
    });
  }
}
export const motionNames = [...new Set(rules.map((r) => r.name))];

const available = ':not(:disabled,[aria-disabled="true"],[data-still])';
const preview = available + ':not([aria-pressed],[data-state]:not([data-state="idle"]))';
const pending =
  ':is([data-sunbeam="circle-check"],[data-sunbeam="circle-x"])[data-state="pending"]';

function activate(rule, hover) {
  const { sel, name, target, active } = rule;
  const triggers = [
    hover ? preview + ":hover" : preview + ":is(:focus-visible,[data-active])",
  ];
  if (!hover && strokes[name]) {
    const result = name.endsWith("check") ? "complete" : "error";
    triggers.push('[data-state="' + result + '"]:not([data-still])');
  }
  return triggers.map((t) => sel + t + target).join(",\n") + "{" + active + "}";
}

export function motionCSS() {
  const resting = rules
    .filter((r) => r.rest)
    .map((r) => r.sel + ":not([data-still])" + r.target + "{" + r.rest + "}")
    .join("\n");
  const open = rules
    .filter((r) => r.name === "folder")
    .map(
      (r) =>
        r.sel +
        '[aria-pressed="true"]' +
        r.target +
        "{" +
        "transform-origin:" +
        r.origin +
        ";" +
        r.active +
        "}",
    )
    .join("\n");
  return `${frames}
[data-sunbeam] > svg > path {transform-box:view-box}
[data-sunbeam="messages"] > svg:has(> path[stroke-opacity="${mutedStyle.duo}"]) {--sb-history:${mutedStyle.duo}}
${pending} > svg > path:first-child {stroke-dasharray:25 14;transform-origin:8px 8px}
${pending} > svg > path:not(:first-child) {visibility:hidden}
${open}
@media (prefers-reduced-motion: reduce) {
  [data-sunbeam] > svg > path {transition-property:none}
}
@media (prefers-reduced-motion: no-preference) {
${resting}
${collectionMotion(preview)}
${pending}:not([data-still]) > svg > path:first-child {animation:sb-progress .85s linear infinite}
${rules.map((r) => activate(r, false)).join("\n")}
@media (hover:hover) {
${rules.map((r) => activate(r, true)).join("\n")}
}
}`;
}
