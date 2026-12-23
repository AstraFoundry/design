import { family } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { flexBand } from "./head.mjs";
import { score, pose, trace, drawSlash } from "./score.mjs";

family("hard-drive", "up x");
{
  const { move, ink } = family("hdmi-port", "alert check x", {
    drawing:
      '<path d="M7.25 11.66H4.41Q3.5 11.66 3.02 10.77L1.62 8.15V6.55Q1.62 4.34 3.83 4.34H12.17Q14.38 4.34 14.38 6.55V7.27"/><path d="M4.54 7.63H10.26"/>',
  });
  move(
    2,
    "15%{transform:translateY(.46px) scaleX(.71)}34%,46%{transform:translateY(-.79px) scaleX(1.16)}67%{transform:translateY(.51px) scaleX(.68)}",
  );
  for (const [i, x] of [5.17, 7.39, 9.61].entries())
    ink(
      `M${x} 6.84V5.19`,
      `${23 + 4 * i}%,55%{opacity:0;transform:scaleY(.38)}${31 + 4 * i}%,46%{opacity:1;transform:none}`,
      x,
      6.84,
      0.86,
    );
}
{
  const a = score("headphones-off", 2670);
  flexBand(a.move);
  drawSlash(a, 4, 54, 32);
}
hinged(
  "headphones",
  "check x",
  [
    [0, 0],
    [13, -0.25],
    [33, 1.42],
    [49, 0.37],
    [64, 1.47],
    [82, -0.13],
    [100, 0],
  ],
  (x) => [
    `M${1.86 + x} 10.41V7.98A${6.14 - x} 6.14 0 0 1 ${14.14 - x} 7.98`,
    `M${1.86 + x} 10.41a1.53 1.53 0 0 1 3.06 0v2.18a1.53 1.53 0 0 1 -3.06 0Z`,
  ],
);
{
  const { move, ink } = family("headset", "alert check clock heart info off x", {
    drawing: (_, mark) =>
      `<path d="M1.64 9.23V7.93A6.36 6.16 0 0 1 14.36 7.93${mark === "off" ? "V9.23" : ""}"/><rect x="1.64" y="7.75" width="3.29" height="3.61" rx="1.55"/><path d="M3.29 11.36Q3.29 13.74 5.67 13.74H6.75"/><path d="M6.4 13.74H7.03" stroke-width="1.86"/>${mark === "off" ? '<rect x="11.07" y="7.75" width="3.29" height="3.61" rx="1.55"/>' : ""}`,
  });
  move(
    [3, 4],
    "14%{transform:rotate(8deg)}37%,51%{transform:rotate(-39deg)}68%{transform:rotate(8deg)}79%{transform:rotate(-11deg)}",
    3.29,
    11.36,
  );
  for (const [x, t] of [
    [6.29, 0],
    [8.43, 5],
    [10.57, 10],
  ])
    ink(
      `M${x} 5.54V7.24`,
      `${22 + t}%,${56 + t}%{opacity:0;transform:scaleY(.22)}${31 + t}%,${48 + t}%{opacity:1;transform:scaleY(1.42)}${39 + t}%{transform:scaleY(.63)}`,
      x,
      6.39,
      0.93,
    );
}
const beat =
  "13%{transform:scale(.71,.83)}24%{transform:scale(1.05,1.08)}36%{transform:scale(.82,.91)}45%{transform:scale(1.03,1.04)}61%{transform:scale(.68,.84)}73%{transform:scale(1.04,1.06)}84%{transform:scale(.91)}";
family("heart", "check minus off plus x", {
  drawing: (body, mark) =>
    mark === "off"
      ? body
      : '<g transform="translate(.5 .5) scale(.625)" stroke-width="2"><path d="M10.19 20.54L5 14.6C-3.2 6.76 6.9 .71 12 6.52C16.42 1.48 23.13 5.31 21.28 10.29"/></g>',
}).move(1, beat, 12, 12);
score("heart-circle", 2410).move(1, beat, 12, 12);
hinged(
  "heart-pulse",
  "alert plus",
  [
    [0, 5.78, 9.34],
    [14, 7.39, 8.12],
    [27, 5.1, 9.52],
    [38, 7.22, 8.15],
    [48, 5.77, 9.29],
    [63, 7.41, 8.24],
    [75, 5.23, 9.48],
    [100, 5.78, 9.34],
  ],
  (top, base) => [
    "M7.27 13.47L2.98 9.16C-.98 5.09 4.26 .29 8 4.59C11.37 .73 15.84 4.11 13.93 7.38",
    `M2.08 7.77H4.48L5.49 ${top}L7.28 ${base}L8.87 5.98L9.75 7.32H11.74`,
  ],
);
{
  const { move } = family("heater", "check clock cog off", {
    drawing: (_, mark) =>
      `<path d="M7.24 12.14H4.17Q1.64 12.14 1.64 9.61V5.12Q1.64 2.59 4.17 2.59H11.83Q14.36 2.59 14.36 5.12V7.24${mark === "off" ? "V9.61Q14.36 12.14 11.83 12.14H7.24M10.4 12.14V14.13" : ""}M3.89 12.14V14.13"/><path d="M4.52 5.31V9.41"/><path d="M7.74 5.31V8.73"/><path d="M10.96 5.31V7.23"/>`,
  });
  for (let i = 0; i < 3; i++) {
    const x = 4.52 + i * 3.22,
      b = [9.41, 8.73, 7.23][i];
    move(
      i + 2,
      [
        [0, 0, 0],
        [12 + i * 6, 0.49, 1.52],
        [29 + i * 6, -0.6, -1.51],
        [46 + i * 6, 0.41, 1.73],
        [64 + i * 6, -0.54, -1.36],
        [81 + i * 6, 0.21, 0.83],
        [100, 0, 0],
      ]
        .map(
          ([t, y, k]) =>
            `${t}%{d:path("M${x} ${5.31 + y}C${x + k} 5.82 ${x - k} ${b - 1.09} ${x} ${b + y * 0.34}")}`,
        )
        .join(""),
    );
  }
}
{
  const { move } = family("heatmap", "plus search sparkle x", {
    drawing:
      '<path d="M7.24 14.17H4.3Q1.83 14.17 1.83 11.7V4.3Q1.83 1.83 4.3 1.83H11.7Q14.17 1.83 14.17 4.3V7.24M5.94 1.83V14.17M10.06 1.83V7.32M1.83 5.94H14.17M1.83 10.06H7.24"/><path d="M3.89 3.89h.01M8 3.89h.01M12.11 3.89h.01M3.89 8h.01M3.89 12.11h.01" stroke-width="2.13"/>',
    separateStrokes: true,
  });
  for (let i = 0; i < 5; i++) {
    move(
      i + 6,
      [1, 0.32, 0.93, 0.38, 0.84, 0.44, 1]
        .map(
          (r, k) =>
            `${[0, 12 + i * 5, 25 + i * 5, 43 + i * 5, 56 + i * 5, 72 + i * 5, 100][k]}%{transform:scale(${r})}`,
        )
        .join(""),
    );
  }
}
{
  const { move } = score("hemisphere-plus", 2470);
  move(
    1,
    "14%{transform:scaleY(.46)}35%{transform:scaleY(1.62)}53%{transform:scaleY(.67)}72%{transform:scaleY(1.21)}",
    12,
    9,
  );
  trace(move, 3, 25, 20);
  trace(move, 4, 46, 21);
}
for (const op of ["minus", "plus"]) {
  const { move } = score("hexagon-" + op, 2350);
  move(
    1,
    "14%{transform:rotate(-14deg) scale(.84)}35%{transform:rotate(65deg)}51%{transform:rotate(55deg) scale(.87)}76%{transform:rotate(134deg)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
  trace(move, 2, 21, 25);
  if (op === "plus") trace(move, 3, 48, 23);
}
{
  const { move } = pose(
    "hexagonal-prism-plus",
    2540,
    [
      [0, 0],
      [16, -0.91],
      [36, 2.28],
      [49, 2.09],
      [65, -0.76],
      [78, 0.82],
      [100, 0],
    ],
    (v) => [
      `M20.792 ${6.996 + v}l-3.775 2.643a2.005 2.005 0 0 1 -1.147 .361h-7.74c-.41 0 -.81 -.126 -1.146 -.362l-3.774 -2.641`,
      `M8 ${10 + v}v${11 - v}`,
      `M16 ${10 + v}v${3.5 - v}`,
      `M21 12.5v${-5.131 + v}c0 -.655 -.318 -1.268 -.853 -1.643l-3.367 -2.363a2 2 0 0 0 -1.147 -.363h-7.266c-.41 0 -.811 .126 -1.147 .363l-3.367 2.363a2.006 2.006 0 0 0 -.853 1.644v${9.261 - v}c0 .655 .318 1.269 .853 1.644l3.367 2.363a2 2 0 0 0 1.147 .362h4.133`,
    ],
  );
  trace(move, 5, 21, 20);
  trace(move, 6, 42, 23);
}
{
  const { move } = pose(
    "hexagonal-pyramid-plus",
    2510,
    [
      [0, 0],
      [15, 1.26],
      [34, -3.16],
      [51, 2.33],
      [66, -1.35],
      [79, 0.68],
      [100, 0],
    ],
    (x) => [
      `M18.642 12.04l${-5.804 + x} -9.583a.996 .996 0 0 0 -1.676 0l${-7.846 - x} 12.954a1.988 1.988 0 0 0 .267 2.483l2.527 2.523c.374 .373 .88 .583 1.408 .583h4.982`,
      `M${12 + x} 2l${-5 - x} 18.9`,
      `M${12 + x} 2l${3.304 - x} 12.489`,
    ],
  );
  trace(move, 4, 24, 20);
  trace(move, 5, 45, 21);
}
{
  const { move, ink } = family("high-heel", "check heart plus", {
    drawing:
      '<path d="M3.42 3.57C6.94 6.18 7.31 8.77 9.43 7.48Q10.38 6.89 11.58 6.75Q12.93 6.74 13.61 7.28M3.42 3.57Q.37 6.48 2.97 8.24C5.16 9.48 5.27 11.61 7.18 12.76M2.78 8.12Q3.44 9.45 3.44 13.72"/>',
  });
  move(
    1,
    "17%{transform:rotate(10deg)}34%{transform:none}52%{transform:rotate(7deg)}65%{transform:none}",
    13.61,
    7.28,
  );
  ink(
    "M1.65 14.4H5.83",
    "28%,58%,82%{opacity:0;transform:scaleX(.45)}36%,67%{opacity:1;transform:scaleX(1)}",
    3.71,
    14.4,
    0.82,
  );
}
hinged(
  "home",
  "check cog heart",
  [
    [0, 3.44, 0],
    [15, 3.71, 0.31],
    [34, 6.32, 1.21],
    [51, 6.11, 0.95],
    [66, 3.44, 0],
    [79, 4.03, 0.26],
    [100, 3.44, 0],
  ],
  (x, y) => [
    "M7.21 13.86H4.34Q1.84 13.86 1.84 11.36V7.63Q1.84 6.41 2.91 5.46L6.91 2.21Q8 1.33 9.09 2.21L13.09 5.46Q14.16 6.41 14.16 7.31",
    `M4.31 13.86V9.26Q4.31 8.36 5.21 8.36H7.19V13.86M4.31 8.56L${10.63 - x} ${8.56 + y}V${13.86 - y}L4.31 13.86`,
  ],
);
