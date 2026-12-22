import { play, scores } from "./actions/index.mjs";
import { draw, render } from "./lib/kit.mjs";
import { ICONS, ALLOW } from "./lib/set.mjs";

export const style = {
  stroke: 1.25,
  cap: "round",
  join: "round",
  corner: "continuous",
  lit: true,
  duo: 0.58,
};
export const mutedStyle = { ...style, duo: 0.8 };

// Map the original comparison drawings to Sunbeam's chosen focal points and
// secondary strokes. New drawings can use k.spot and k.det directly.
const lit = new Set([
  "image",
  "camera",
  "sun",
  "settings",
  "bell",
  "bot",
  "sparkles",
  "calendar",
]);
const secondary = {
  inbox: [1],
  folder: [1],
  calendar: [3],
  copy: [1],
  layers: [2],
  users: [2, 3],
  download: [2],
  share: [2],
  "external-link": [0],
  "file-text": [2],
  trash: [3, 4],
  workflow: [2],
  pencil: [1],
  globe: [1],
  terminal: [2],
  "circle-check": [0],
  "circle-x": [0],
  clock: [0],
  sparkles: [1, 2],
  link: [0],
  message: [1],
  messages: [1],
  lock: [1],
  image: [2],
  megaphone: [1],
  monitor: [2],
};
// All three internal strokes end inside the outer stroke. Keep this inset
// for the animated meridians too, including the frames near the horizon.
export const globe = { center: 7.5, radius: 5.85, halfWidth: 2.62, inset: 0.4 };
export function meridian(k, dx) {
  const c = globe.center,
    r = globe.radius - globe.inset;
  const h = (4 * (Math.SQRT2 - 1)) / 3;
  return k.path([
    ["M", c, c - r],
    ["C", c + h * dx, c - r, c + dx, c - h * r, c + dx, c],
    ["C", c + dx, c + h * r, c + h * dx, c + r, c, c + r],
  ]);
}
// Two independent, closed bubbles. Reflect the tail for the other speaker.
export const replyStep = 7.1;
function bubble(k, right) {
  const x = (n) => (right ? 16 - n : n);
  const y = (n) => (right ? n - replyStep : n);
  return k.path([
    ["M", x(5.85), y(8.8)],
    ["C", x(8.78), y(8.8), x(9.86), y(9.56), x(9.86), y(11.19)],
    ["C", x(9.86), y(12.82), x(8.73), y(13.57), x(6.06), y(13.57)],
    ["C", x(4.69), y(13.57), x(4.74), y(13.13), x(2.99), y(14.13)],
    ["Q", x(1.88), y(14.75), x(2.19), y(13.5)],
    ["C", x(2.56), y(12.02), x(1.85), y(12.39), x(1.85), y(11.19)],
    ["C", x(1.85), y(9.56), x(2.94), y(8.8), x(5.85), y(8.8)],
    ["Z"],
  ]);
}
// The pocket retracts toward its fixed bottom right. Both ends of the
// exposed back stop 0.37 units short of the pocket's stroke centerline.
export function openFolder(k) {
  return [
    k.path([
      ["M", 4.85, 9.15],
      ["C", 4.85, 7.58, 5.41, 7.15, 7.85, 7.15],
      ["L", 10.5, 7.15],
      ["C", 13, 7.15, 13.5, 7.8, 13.5, 10.15],
      ["L", 13.5, 10.5],
      ["C", 13.5, 12.8, 12.8, 13.5, 10.5, 13.5],
      ["L", 7.85, 13.5],
      ["C", 5.55, 13.5, 4.85, 12.8, 4.85, 10.5],
      ["Z"],
    ]),
    k.path([
      ["M", 4.48, 10.5],
      ["C", 2.7, 10.5, 2.5, 9.7, 2.5, 7],
      ["C", 2.5, 3.2, 3.12, 2.5, 5.35, 2.5],
      ["C", 7.6, 2.5, 7.4, 4.65, 8.85, 4.65],
      ["C", 10.6, 4.65, 11.3, 4.88, 11.3, 6.78],
    ]),
  ];
}
const drawings = {
  messages: (k) => [bubble(k, false), bubble(k, true)],
  "circle-x": (k) => [
    k.circle(8, 8, 6.1),
    k.line(5.75, 5.75, 10.25, 10.25),
    k.line(10.25, 5.75, 5.75, 10.25),
  ],
  search: (k) => [k.circle(7.25, 7.25, 4.95), k.line(10.75, 10.75, 13.75, 13.75)],
  inbox: (k) => [
    k.rect(2.5, 2.5, 11, 11, 3.4),
    k.path([
      ["M", 2.85, 8.5],
      ["L", 4.6, 8.5],
      ["C", 6.6, 8.5, 5.25, 10.5, 8, 10.5],
      ["C", 10.75, 10.5, 9.4, 8.5, 11.4, 8.5],
      ["L", 13.15, 8.5],
    ]),
  ],
  calendar: (k) => [
    k.rect(2.5, 3.5, 11, 10, 3),
    k.line(5.5, 2.15, 5.5, 4.7),
    k.line(10.5, 2.15, 10.5, 4.7),
    k.line(2.87, 7.5, 13.13, 7.5),
    k.spot([], k.dot(6, 10.5, 1.06)),
  ],
  "file-text": (k) => [
    k.poly(
      [
        [3.5, 2.5],
        [9, 2.5],
        [12.5, 6],
        [12.5, 13.5],
        [3.5, 13.5],
      ],
      { r: [2.65, 1.45, 1.45, 2.65, 2.65], closed: true },
    ),
    k.line(6.25, 7.5, 9.75, 7.5),
    k.line(6.25, 10.5, 8.25, 10.5),
  ],
  users: (k) => [
    k.circle(6.05, 5.05, 2.25),
    k.path([
      ["M", 2, 13.12],
      ["C", 2.12, 8.54, 9.97, 8.54, 10.1, 13.12],
    ]),
    k.arc(10.6, 5.05, 2.25, -75, 75),
    k.path([
      ["M", 11.4, 9.84],
      ["C", 13.22, 10.14, 14.05, 11.05, 14.15, 12.95],
    ]),
  ],
  bell: (k) => [
    k.path([
      ["M", 5, 10.5],
      ["C", 1.5, 10.5, 3.3, 9.5, 3.73, 7.85],
      ["C", 4.02, 6.75, 3.35, 2.45, 8, 2.45],
      ["C", 12.65, 2.45, 11.98, 6.75, 12.27, 7.85],
      ["C", 12.7, 9.5, 14.5, 10.5, 11, 10.5],
      ["Z"],
    ]),
    k.spot(
      [],
      k.path([["M", 6.3, 12.55], ["C", 6.3, 14.61, 9.7, 14.61, 9.7, 12.55], ["Z"]]),
    ),
  ],
  settings: (k) => {
    const points = [];
    for (let i = 0; i < 6; i++) {
      for (const [offset, radius] of [
        [-19, 5.07],
        [-12, 6.34],
        [12, 6.34],
        [19, 5.07],
      ]) {
        const a = ((60 * i + offset - 90) * Math.PI) / 180;
        points.push([8 + radius * Math.cos(a), 8 + radius * Math.sin(a)]);
      }
    }
    return [k.poly(points, { closed: true, r: 0.96 }), k.spot([], k.dot(8, 8, 1.79))];
  },
  bot: (k) => [
    k.rect(2.5, 5.5, 11, 7, 3),
    k.line(7.5, 2.5, 7.5, 5.5),
    k.spot([], [k.dot(6, 9, 0.98), k.dot(10, 9, 0.98)]),
  ],
  link: (k) => [
    k.path([
      ["M", 6.75, 4.5],
      ["L", 5.5, 4.5],
      ["A", 5.5, 7.5, 3, -90, -270],
      ["L", 6.75, 10.5],
    ]),
    k.path([
      ["M", 9.25, 4.5],
      ["L", 10.5, 4.5],
      ["A", 10.5, 7.5, 3, -90, 90],
      ["L", 9.25, 10.5],
    ]),
    k.line(5.5, 7.5, 10.5, 7.5),
  ],
  trash: (k) => [
    k.line(2.5, 4.5, 13.5, 4.5),
    k.path([
      ["M", 5.85, 4.5],
      ["C", 5.85, 1.65, 10.15, 1.65, 10.15, 4.5],
    ]),
    k.poly(
      [
        [3.5, 4.5],
        [3.5, 13.5],
        [12.5, 13.5],
        [12.5, 4.5],
      ],
      { r: [0, 2.7, 2.7, 0] },
    ),
    k.line(6.5, 7.4, 6.5, 10.45),
    k.line(9.5, 7.4, 9.5, 10.45),
  ],
  globe: (k) => [
    k.circle(globe.center, globe.center, globe.radius),
    k.line(
      globe.center - globe.radius + globe.inset,
      globe.center,
      globe.center + globe.radius - globe.inset,
      globe.center,
    ),
    meridian(k, -globe.halfWidth),
    meridian(k, globe.halfWidth),
  ],
  monitor: (k) => [
    k.rect(2.5, 2.5, 11, 8, 2.5),
    k.line(7.5, 10.5, 7.5, 13.5),
    k.line(5, 13.5, 10, 13.5),
  ],
  sun: (k) => [
    k.spot([], k.dot(8, 8, 2.53)),
    ...Array.from({ length: 8 }, (_, i) => {
      const a = Math.PI * (i / 4 + 0.125);
      return k.line(
        8 + 4.75 * Math.cos(a),
        8 + 4.75 * Math.sin(a),
        8 + 6.36 * Math.cos(a),
        8 + 6.36 * Math.sin(a),
      );
    }),
  ],
  "circle-check": (k) => [
    k.circle(8, 8, 6.1),
    k.poly(
      [
        [5.33, 8.1],
        [7.15, 9.92],
        [10.8, 6.28],
      ],
      { r: [0, 0.74, 0] },
    ),
  ],
  contrast: (k) => [
    k.circle(8, 8, 6.1),
    k.path([["M", 7.5, 4.8], ["A", 7.5, 8, 3.2, -90, 90], ["Z"]]),
  ],
  image: (k) => [
    k.path([
      ["M", 9.5, 2.5],
      ["L", 6.5, 2.5],
      ["C", 3.25, 2.5, 2.5, 3.25, 2.5, 6.5],
      ["L", 2.5, 9.5],
      ["C", 2.5, 12.75, 3.25, 13.5, 6.5, 13.5],
      ["L", 9.5, 13.5],
      ["C", 12.75, 13.5, 13.5, 12.75, 13.5, 9.5],
      ["L", 13.5, 6.5],
      ["C", 13.5, 3.25, 12.75, 2.5, 9.5, 2.5],
      ["Z"],
    ]),
    k.spot([], k.dot(6.25, 6.25, 1.25)),
    // Both round caps land inside the frame stroke, about 0.33 units
    // short of its centerline. Keep the two slopes at 45 degrees.
    k.path([
      ["M", 4.85, 13.07],
      ["L", 8.2, 9.72],
      ["Q", 9.65, 8.27, 11.1, 9.72],
      ["L", 12.97, 11.59],
    ]),
  ],
  folder: (k) => [
    k.path([
      ["M", 2.5, 7.5],
      ["C", 2.5, 5.93, 3.06, 5.5, 5.5, 5.5],
      ["L", 10.5, 5.5],
      ["C", 13, 5.5, 13.5, 6.15, 13.5, 8.5],
      ["L", 13.5, 9.5],
      ["C", 13.5, 12.74, 12.8, 13.5, 9.5, 13.5],
      ["L", 6.5, 13.5],
      ["C", 3.2, 13.5, 2.5, 12.74, 2.5, 9.5],
      ["Z"],
    ]),
    k.path([
      ["M", 2.5, 7.5],
      // Match the open back's four curves, even along the straight left edge.
      ["C", 2.5, 7, 2.5, 6.5, 2.5, 6],
      ["C", 2.5, 3.2, 3.12, 2.5, 5.35, 2.5],
      ["C", 6.963, 2.5, 7.394, 2.928, 7.926, 3.93],
      ["C", 8.104, 4.264, 8.293, 4.663, 8.54, 5.13],
    ]),
  ],
  message: (k) => [
    k.path([
      ["M", 8, 2.5],
      ["C", 11.8, 2.5, 13.85, 4.1, 13.85, 7.65],
      ["C", 13.85, 10.95, 11.9, 12.78, 8.12, 12.78],
      ["C", 6.12, 12.78, 6.88, 12.14, 3.63, 13.42],
      ["Q", 2.28, 13.94, 2.62, 12.47],
      ["C", 3.41, 9.24, 2.15, 10.62, 2.15, 7.65],
      ["C", 2.15, 4.1, 4.2, 2.5, 8, 2.5],
      ["Z"],
    ]),
    k.line(5.9, 7.5, 10.1, 7.5),
  ],
  home: (k) => [
    k.path([
      ["M", 6.5, 13.5],
      ["L", 5.5, 13.5],
      ["Q", 2.5, 13.5, 2.5, 10.5],
      ["L", 2.5, 8.5],
      ["C", 2.5, 7.1, 2.66, 6.6, 3.78, 5.62],
      ["L", 6.45, 3.3],
      ["Q", 8, 1.95, 9.55, 3.3],
      ["L", 12.22, 5.62],
      ["C", 13.34, 6.6, 13.5, 7.1, 13.5, 8.5],
      ["L", 13.5, 10.5],
      ["Q", 13.5, 13.5, 10.5, 13.5],
      ["L", 9.5, 13.5],
      ["L", 9.5, 10.5],
      ["A", 8, 10.5, 1.5, 0, -180],
      ["Z"],
    ]),
  ],
  camera: (k) => [
    k.path([
      ["M", 5.5, 13.5],
      ["C", 3.2, 13.5, 2.5, 12.8, 2.5, 9.5],
      ["L", 2.5, 8.5],
      ["C", 2.5, 5.85, 2.98, 4.91, 4.02, 4.65],
      ["C", 5.77, 4.42, 5.03, 2.5, 7.36, 2.5],
      ["L", 8.64, 2.5],
      ["C", 10.97, 2.5, 10.23, 4.42, 11.98, 4.65],
      ["C", 13.02, 4.91, 13.5, 5.85, 13.5, 8.5],
      ["L", 13.5, 9.5],
      ["C", 13.5, 12.8, 12.8, 13.5, 10.5, 13.5],
      ["Z"],
    ]),
    k.spot([], k.dot(8, 8.75, 1.95)),
  ],
  layers: (k) => [
    k.poly(
      [
        [8, 1.75],
        [14.25, 5],
        [8, 8.25],
        [1.75, 5],
      ],
      { r: [1.65, 0.9, 1.65, 0.9], closed: true },
    ),
    ...[8.04, 10.94].map((y) =>
      k.poly(
        [
          [2.5, y],
          [8, y + 2.86],
          [13.5, y],
        ],
        { r: [0, 1.6, 0] },
      ),
    ),
  ],
  clock: (k) => [
    k.circle(7.5, 7.5, 5.85),
    k.poly(
      [
        [7.5, 4.5],
        [7.5, 7.5],
        [10, 9],
      ],
      { r: [0, 0.7, 0] },
    ),
  ],
  copy: (k) => [
    k.rect(5.5, 5.5, 8, 8, 2.6),
    k.path([
      ["M", 2.5, 10],
      ["L", 2.5, 6.5],
      ["C", 2.5, 3.25, 3.25, 2.5, 6.5, 2.5],
      ["L", 10, 2.5],
    ]),
  ],
};
// Outer part first, then the parts that must stay inside it. Only designate
// convex frames here. External features such as calendar pins are excluded.
const framed = {
  image: [0, 1, 2],
  inbox: [0, 1],
  calendar: [0, 3, 4],
  clock: [0, 1],
  "file-text": [0, 1, 2],
  "circle-check": [0, 1],
  "circle-x": [0, 1, 2],
  contrast: [0, 1],
  terminal: [0, 1, 2],
  globe: [0, 1, 2, 3],
  bot: [0, 2, 3],
  lock: [0, 2],
};

const closedOutlines = new Set(["search", "folder", "image", "message", "messages"]);
export const catalog = Object.fromEntries(
  Object.keys({ ...ICONS, ...drawings }).map((name) => {
    const base = drawings[name] ?? ICONS[name];
    return [
      name,
      {
        icon: () =>
          draw(base, { ...style, lit: lit.has(name) }).map((part, i) => ({
            ...part,
            role: secondary[name]?.includes(i) ? "detail" : "main",
          })),
        frame: framed[name],
        outline: closedOutlines.has(name) ? 0 : undefined,
        joins: { image: [2], calendar: [3], inbox: [1], globe: [1, 2, 3] }[name],
        allow: ALLOW[name],
      },
    ];
  }),
);

const names = new WeakMap(Object.entries(catalog).map(([name, entry]) => [entry, name]));
export function svg(entry, size = 16, muted = false, active = true) {
  const ink = muted ? mutedStyle : style;
  const result = render(draw(entry.icon, ink), ink, { size });
  const name = names.get(entry);
  if (!active || !scores.has(name)) return result;
  return result.replace(
    /^(<svg[^>]+)>(.*)<\/svg>$/,
    (_, root, body) => root + ' data-motion="parts">' + play(name, body) + "</svg>",
  );
}
