import { pose } from "./score.mjs";
import { family } from "./badges.mjs";

// Keep an uninterrupted silhouette above the corner mark. Each chart
// has a different number of plotted paths but shares the same time axis.
const path = (d) => '<path d="' + d + '"/>';
const axis = path("M1.88 13.89H7.34");
function plot(type, marks, frames, draw, base = axis) {
  const poses = frames.map(([t, ...row]) => [t, draw(...row)]);
  const { move } = family("chart-" + type, marks, {
    drawing: poses[0][1].map(path).join("") + base,
  });
  poses[0][1].forEach((_, j) =>
    move(j + 1, poses.map(([t, d]) => t + '%{d:path("' + d[j] + '")}').join("")),
  );
}
const waves = [
  [0, 9.51, 4.24, 6.77, 2.34],
  [12, 7.81, 6.62, 6.13, 4.61],
  [29, 9.13, 2.25, 6.44, 4.81],
  [47, 6.78, 4.71, 4.75, 1.51],
  [65, 8.74, 6.06, 6.84, 4.36],
  [80, 6.83, 3.48, 6.24, 1.92],
  [100, 9.51, 4.24, 6.77, 2.34],
];
const edge = (a, b, c, d) => `M1.9 ${a}L5.94 ${b}L9.53 ${c}L13.94 ${d}`;
plot("line", "plus search sparkle x", waves, (...row) => [edge(...row)]);
plot("area", "plus search sparkle x", waves, (a, b, c, d) => [
  edge(a, b - 0.68, c - 1.82, d - 0.26) +
    "V7.24H10.86Q7.25 7.24 7.25 11.24H3.09Q1.9 11.24 1.9 10.05Z",
]);
plot(
  "bar",
  "check cog down plus search sparkle up x",
  [
    [0, 6.24, 2.07, 4.42, 3.61],
    [14, 9.86, 5.31, 2.08, 4.32],
    [32, 2.03, 7.51, 4.84, 2.4],
    [48, 5.75, 1.53, 3.15, 5.91],
    [66, 8.38, 4.86, 1.77, 2.15],
    [82, 5.31, 2.46, 4.73, 4.22],
    [100, 6.24, 2.07, 4.42, 3.61],
  ],
  (a, b, c, d) => [
    `M2.57 11.16V${a}`,
    `M6.22 11.16V${b}`,
    `M9.87 7.44V${c}`,
    `M13.52 7.08V${d}`,
  ],
);
plot(
  "column-stacked",
  "plus search sparkle x",
  [
    [0, 7.21, 3.76, 5.66, 1.54, 4.66, 1.52],
    [14, 9.04, 5.41, 6.46, 3.07, 4.87, 1.76],
    [32, 5.54, 1.33, 8.67, 4.36, 4.66, 1.58],
    [49, 8.35, 3.8, 5.61, 1.82, 5.08, 1.96],
    [67, 6.68, 2.1, 7.75, 3.37, 4.43, 1.42],
    [81, 8.41, 4.27, 5.27, 1.66, 5.02, 1.77],
    [100, 7.21, 3.76, 5.66, 1.54, 4.66, 1.52],
  ],
  (a, b, c, d, e, f) =>
    [
      [2.48, 11.24, a, b],
      [6.57, 11.24, c, d],
      [11.58, 7.33, e, f],
    ].map(([x, y, cut, top]) => `M${x} ${y}V${cut}M${x} ${cut - 2.16}V${top}`),
);

// A candle has two exposed wicks and a closed body. Project both wick
// roots from the body so a moving high cannot cross the candle.
function candle(x, top, bottom, h, lo) {
  const l = x - 1.16,
    r = x + 1.16;
  return `M${x} ${h}V${top}M${x} ${bottom}V${lo}M${x} ${top}Q${r} ${top} ${r} ${top + 0.82}V${bottom - 0.82}Q${r} ${bottom} ${x} ${bottom}Q${l} ${bottom} ${l} ${bottom - 0.82}V${top + 0.82}Q${l} ${top} ${x} ${top}Z`;
}
plot(
  "candlestick",
  "down plus search up x",
  [
    [0, 4.74, 9.23, 3.52, 7.64, 2.92, 5.95],
    [15, 6.24, 9.66, 2.34, 5.57, 3.16, 5.49],
    [33, 2.87, 7.78, 5.84, 8.65, 2.21, 5.31],
    [49, 5.74, 9.31, 3.02, 6.63, 3.73, 6.16],
    [69, 3.29, 6.23, 4.29, 7.37, 2.66, 4.98],
    [84, 5.24, 9.36, 2.45, 6.32, 3.24, 6.12],
    [100, 4.74, 9.23, 3.52, 7.64, 2.92, 5.95],
  ],
  (a, b, c, d, e, f) => [
    candle(2.81, a, b, a - 1.39, b + 1.48),
    candle(7.16, c, d, c - 1.01, d + 1.19),
    candle(12.22, e, f, e - 1.03, f + 1.04),
  ],
);
plot(
  "gantt",
  "check clock plus search",
  [
    [0, 1.74, 8.33, 4.17, 13.82, 2.69, 7.45],
    [13, 2.57, 4.68, 3.83, 10.16, 4.59, 7.39],
    [32, 4.88, 12.49, 1.71, 5.75, 1.8, 4.48],
    [51, 1.78, 7.34, 7.62, 13.69, 4.32, 7.57],
    [71, 3.35, 10.48, 2.81, 8.46, 1.64, 6.45],
    [100, 1.74, 8.33, 4.17, 13.82, 2.69, 7.45],
  ],
  (a, b, c, d, e, f) => [`M${a} 2.35H${b}`, `M${c} 6.18H${d}`, `M${e} 10.11H${f}`],
);

// Keep the moving dividers on the tapered sides of the funnel.
plot(
  "funnel",
  "plus search sparkle x",
  [
    [0, 5.94, 9.06],
    [14, 4.49, 7.51],
    [34, 6.81, 10.82],
    [52, 5.14, 8.64],
    [73, 6.48, 10.22],
    [100, 5.94, 9.06],
  ],
  (a, b) =>
    [a, b].map((y) => `M${1.76 + (y - 3.24) * 0.23} ${y}H${11.92 - (y - 3.24) * 0.48}`),
  path(
    "M4.244 14.04L1.76 3.24Q1.44 1.89 2.98 1.89H10.85Q12.56 1.89 11.92 3.24L6.736 14.04Z",
  ),
);
for (const pie of [true, false]) {
  const { move } = family(
    pie ? "chart-pie" : "chart-donut",
    "cog plus search" + (pie ? "" : " x"),
    {
      drawing: pie
        ? path("M8.66 2.13Q13.12 2.84 13.91 7.1H8.66Z") +
          path("M6.13 2.35V9.45H7.13V13.75Q1.93 13.75 1.93 8Q1.93 3.67 6.13 2.35Z")
        : path("M8.66 2.13Q13.12 2.84 13.91 7.1H10.48Q10.03 5.94 8.66 5.46Z") +
          path("M6.13 2.35V5.65Q4.41 6.58 5.19 8.67L2.54 10.03Q.35 4.93 6.13 2.35Z") +
          path("M4.12 12.2L6.54 10.13Q7.1 10.41 7.24 10.4V13.87Q5.61 13.61 4.12 12.2Z"),
    },
  );
  move(
    1,
    "14%{transform:translate(-.54px,.46px) scale(.9)}31%{transform:translate(.65px,-.79px) rotate(9deg)}48%{transform:translate(-.24px,.46px) rotate(-6deg)}69%{transform:translate(.31px,-.52px) rotate(4deg)}",
    10.5,
    5.2,
  );
  move(
    2,
    "17%{transform:translate(.61px,.21px) scale(.85)}36%{transform:translate(-.67px,-.31px) rotate(-6deg)}54%{transform:translate(.21px,.22px) scale(.91)}73%{transform:translate(-.36px,-.16px)}",
    5.4,
    7.7,
  );
  if (!pie)
    move(
      3,
      "22%{transform:translate(.22px,-.42px) scale(.87)}39%{transform:translate(-.64px,.69px) rotate(-7deg)}58%{transform:translate(.13px,-.15px) scale(.9)}76%{transform:translate(-.32px,.33px)}",
      6,
      12,
    );
}
for (const up of [true, false]) {
  pose(
    "chart-line-" + (up ? "up" : "down"),
    2740,
    [
      [0, 14, 10, 13, 21, 6, 4.5],
      [13, 12, 8, 11, 18.4, 6.6, 3.3],
      [32, 15.8, 12.6, 14.5, 21.78, 3, 4.2],
      [51, 13.4, 7.2, 12.3, 19.14, 7.16, 3.48],
      [71, 15.7, 11.41, 13.23, 21.42, 4.11, 4.04],
      [100, 14, 10, 13, 21, 6, 4.5],
    ],
    (a, b, c, x, y, r) => {
      const height = (v) => (up ? v : 19 - v);
      return [
        `M7 ${height(a)}L11 ${height(b)}L14 ${height(c)}L${x} ${height(y)}`,
        `M${x - r} ${height(y)}L${x} ${height(y)}L${x} ${height(y + r)}`,
      ];
    },
  );
}
