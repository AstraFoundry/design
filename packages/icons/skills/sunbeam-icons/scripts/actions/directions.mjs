import { family } from "./badges.mjs";
import { pose, score, trace } from "./score.mjs";

family("chart-pie", "x");
{
  const { move } = family("chart-radar", "plus search sparkle x", {
    drawing:
      '<path d="M7.18 13.61H4.78Q3.93 13.61 3.66 12.73L1.74 6.82Q1.46 5.94 2.25 5.37L7.2 1.8Q8 1.23 8.8 1.8L13.75 5.37Q14.54 5.94 14.26 6.82L14.06 7.39"/><path d="M4.65 7.23L7.18 4.75L10.24 6.17L7.61 8.49L5.81 10.47Z"/>',
  });
  move(
    2,
    [
      [0, 7.23, 7.18, 4.75, 10.24, 6.17, 7.61, 8.49, 10.47],
      [14, 6.54, 7.63, 5.4, 9.14, 7.09, 7.2, 8.31, 9.33],
      [32, 7.62, 8.55, 4.12, 11.1, 6.69, 7.27, 9.15, 11.09],
      [51, 6.42, 7.22, 5.43, 9.35, 6.44, 7.45, 8.21, 9.33],
      [71, 7.83, 7.91, 4.17, 10.99, 6.21, 7.2, 9.58, 10.92],
      [100, 7.23, 7.18, 4.75, 10.24, 6.17, 7.61, 8.49, 10.47],
    ]
      .map(
        ([t, a, b, c, d, e, f, g, h]) =>
          `${t}%{d:path("M4.65 ${a}L${b} ${c}L${d} ${e}L${f} ${g}L5.81 ${h}Z")}`,
      )
      .join(""),
  );
}
{
  const dots = [
    [2.51, 10.66],
    [4.65, 5.64],
    [7.21, 8.61],
    [9.18, 2.58],
    [12.86, 5.93],
  ];
  const { move } = family("chart-scatter", "plus search sparkle x", {
    drawing:
      dots
        .map(
          ([x, y]) =>
            `<circle cx="${x}" cy="${y}" r="1.06" fill="currentColor" stroke="none"/>`,
        )
        .join("") + '<path d="M1.88 13.89H7.34"/>',
  });
  for (const [j, [x, y]] of dots.entries()) {
    const t = j * 5;
    const dx = +(2.06 + j * 2.89 - x).toFixed(2),
      dy = +(10.46 - j * 2.01 - y).toFixed(2);
    move(
      j + 1,
      `${t}%{transform:none}${t + 10}%{transform:translateY(-.59px) scale(.62)}${t + 27}%,${t + 37}%{transform:translate(${dx}px,${dy}px) scale(.91)}${t + 54}%{transform:translateY(.65px) scale(1.08)}${t + 71}%{transform:none}`,
    );
  }
}
{
  const bars = (a, b, c) => [
    `M2.14 11.28V${a}`,
    `M5.84 ${a}V${b}`,
    `M9.54 ${b}V${c}`,
    `M13.24 ${c}V7.29`,
  ];
  const frames = [
    [0, 7.33, 1.79, 4.96],
    [14, 9.73, 3.36, 6.1],
    [31, 5.49, 2.28, 3.93],
    [49, 8.75, 3.62, 5.02],
    [69, 6.17, 1.34, 5.97],
    [83, 7.99, 2.42, 4.47],
    [100, 7.33, 1.79, 4.96],
  ];
  const { move } = family("chart-waterfall", "plus search sparkle x", {
    drawing:
      bars(...frames[0].slice(1))
        .map((d) => `<path d="${d}"/>`)
        .join("") + '<path d="M1.88 13.89H7.34"/>',
  });
  for (let i = 0; i < 4; i++)
    move(i + 1, frames.map(([t, ...v]) => `${t}%{d:path("${bars(...v)[i]}")}`).join(""));
}
{
  const { move } = family("chef-hat", "check plus star", {
    drawing:
      '<path d="M7.32 13.62H4.61Q3.61 13.62 3.61 12.62V9.72H8.32"/><path d="M3.61 9.72C.2 8.97 1.18 4.26 4.61 4.95C4.98 .63 11.02 .63 11.39 4.95C13.34 4.58 14.8 6.11 14.35 7.55"/><path d="M5.58 9.72L5.13 7.61M7.9 9.72L8.41 7.31"/>',
  });
  move(
    [2, 3],
    "13%{transform:scaleY(.72)}32%{transform:scaleY(1.09)}49%{transform:scaleY(.86)}69%{transform:scaleY(1.06)}83%{transform:scaleY(.95)}",
    3.61,
    9.72,
  );
}
{
  // Move the stalk ends and their fruit on the same curve.
  const fruit = [
    [0, 4.37, 11.46, 9.17, 5.98],
    [14, 3.51, 11.09, 9.79, 5.84],
    [33, 5.01, 11.6, 8.48, 6.45],
    [49, 3.62, 11.33, 9.84, 5.77],
    [68, 4.93, 11.76, 8.73, 6.27],
    [82, 3.89, 11.41, 9.53, 5.91],
    [100, 4.37, 11.46, 9.17, 5.98],
  ];
  const stalk = (x, y, u, v) =>
    `M${x} ${y - 2.24}Q4.02 4.15 7.1 1.86Q${u - 0.12} 2.89 ${u} ${v - 1.78}`;
  const { move } = family("cherry", "heart", {
    drawing: `<path d="${stalk(...fruit[0].slice(1))}"/><circle cx="4.37" cy="11.46" r="2.24"/><circle cx="9.17" cy="5.98" r="1.78"/><path d="M7.1 1.86Q11.11 .31 14.13 2.82Q10.55 3.35 7.1 1.86Z" fill="currentColor" stroke="none"/>`,
  });
  move(1, fruit.map(([t, ...v]) => `${t}%{d:path("${stalk(...v)}")}`).join(""));
  for (const [i, j] of [
    [2, 1],
    [3, 3],
  ])
    move(
      i,
      fruit
        .map(
          (v) =>
            `${v[0]}%{transform:translate(${v[j] - fruit[0][j]}px,${v[j + 1] - fruit[0][j + 1]}px)}`,
        )
        .join(""),
    );
  move(
    4,
    "16%{transform:rotate(-5deg)}34%{transform:rotate(4deg)}51%{transform:rotate(-4deg)}71%{transform:rotate(3deg)}",
    7.1,
    1.86,
  );
}
{
  // Both layers meet at the top of the opening, even as it unrolls.
  const unwrap = (top, seam) => [
    `M3.01 ${seam}V${top + 1.46}Q3.01 ${top} 4.47 ${top}H9.78Q10.02 ${top + 1.98} 12.07 ${top + 2.28}V7.36M3.01 ${(top + seam) / 2}H12.07M7.27 ${top}V${seam}`,
    `M7.24 11.21H2.89Q1.68 11.21 1.68 ${(11.21 + seam) / 2}Q1.68 ${seam} 2.89 ${seam}H8.66`,
  ];
  const fold = [
    [0, 1.93, 8.52],
    [14, 3.93, 8.73],
    [33, 1.14, 9.13],
    [48, 3.09, 8.16],
    [69, 1.32, 9.06],
    [83, 2.36, 8.33],
    [100, 1.93, 8.52],
  ];
  const { move } = family("chocolate-bar", "heart plus", {
    drawing:
      unwrap(1.93, 8.52)
        .map((d) => `<path d="${d}"/>`)
        .join("") + '<path d="M7.25 13.95H4.04Q3.01 13.95 3.01 12.92V11.21"/>',
  });
  for (const i of [0, 1])
    move(i + 1, fold.map(([t, a, b]) => `${t}%{d:path("${unwrap(a, b)[i]}")}`).join(""));
}

// The leader stretches the spacing first, then pulls the second
// chevron along. Mirror the two tips around the diagonal.
for (const x of [-1, 1])
  for (const y of [-1, 1]) {
    const dir = (y < 0 ? "up" : "down") + "-" + (x < 0 ? "left" : "right");
    const corner = (at, span) => {
      const a = 12 + x * at,
        b = 12 + y * at;
      return `M${a} ${b - y * span}L${a} ${b}L${a - x * span} ${b}`;
    };
    pose(
      "chevron-" + dir,
      2320,
      [
        [0, 4, 8],
        [13, 1.02, 6.2],
        [32, 8.32, 9.06],
        [49, 3.17, 6.54],
        [68, 6.53, 8.31],
        [83, 3.49, 7.58],
        [100, 4, 8],
      ],
      (at, w) => [corner(at, w)],
    );
    const leadingFirst = y < 0;
    pose(
      "chevrons-" + dir,
      2570,
      [
        [0, 5, 1, 8],
        [13, 3.21, -0.33, 6.48],
        [29, 9.31, 2.61, 7.65],
        [43, 7.18, 3.78, 8.52],
        [55, 4.08, 0.51, 6.44],
        [70, 8.23, 2.49, 7.7],
        [84, 5.95, 2.61, 8.13],
        [100, 5, 1, 8],
      ],
      (a, b, w) => [corner(a, w), corner(b, w)],
      leadingFirst ? [1, 2] : [2, 1],
    );
  }
for (const dir of ["down-up", "left-right", "right-left"]) {
  const inward = dir !== "left-right",
    vertical = dir === "down-up";
  const angles = (gap, w) => {
    const side = (s) => {
      const tip = 12 + s * gap;
      const base = tip + s * (inward ? w : -w);
      return vertical
        ? `M${12 + s * w} ${base}L12 ${tip}L${12 - s * w} ${base}`
        : `M${base} ${12 + s * w}L${tip} 12L${base} ${12 - s * w}`;
    };
    return [side(-1), side(1)];
  };
  pose(
    "chevrons-" + dir,
    2450,
    inward
      ? [
          [0, 3, 6],
          [14, 5.83, 4.31],
          [32, 1.79, 6.68],
          [51, 4.38, 5.59],
          [68, 2.01, 6.32],
          [100, 3, 6],
        ]
      : [
          [0, 9, 6],
          [14, 6.12, 4.02],
          [32, 10.49, 6.48],
          [51, 7.03, 4.15],
          [68, 10.12, 6.12],
          [100, 9, 6],
        ],
    angles,
  );
}
for (const [dir, x, y] of [
  ["down", 0, 1],
  ["left", -1, 0],
  ["right", 1, 0],
  ["up", 0, -1],
  ["up-right", 0.707, -0.707],
]) {
  for (const arrow of [true, false]) {
    if (!arrow && dir === "up-right") continue;
    const { move } = score("circle-" + (arrow ? "arrow-" : "chevron-") + dir, 2530);
    const track = arrow
      ? [
          [0, 0, 1],
          [14, -2.53, 0.79],
          [34, dir === "up-right" ? 2.58 : 3.83, 0.93],
          [50, -1.72, 0.76],
          [71, dir === "up-right" ? 1.99 : 2.64, 1.04],
          [84, -0.51, 0.93],
          [100, 0, 1],
        ]
      : [
          [0, 0, 1],
          [13, -1.82, 0.68],
          [31, 3.15, 0.93],
          [47, -1.22, 0.82],
          [68, 2.24, 1],
          [82, -0.48, 0.95],
          [100, 0, 1],
        ];
    move(
      1,
      track
        .map(
          ([t, d, s]) => `${t}%{transform:translate(${x * d}px,${y * d}px) scale(${s})}`,
        )
        .join(""),
      12,
      12,
    );
    // A slight impact at the rim follows the tip on both passes.
    move(
      2,
      `15%{transform:scale(.98)}37%{transform:scale(${1 + 0.056 * Math.abs(x)},${1 + 0.056 * Math.abs(y)})}52%{transform:scale(.96)}74%{transform:scale(${1 + 0.038 * Math.abs(x)},${1 + 0.038 * Math.abs(y)})}`,
      12,
      12,
    );
  }
}
for (const plus of [true, false]) {
  const { move } = score("circle-dashed-" + (plus ? "plus" : "minus"), 2620);
  move(
    [1, 2, 3, 4, 5, 6, 7, 8],
    "14%{transform:rotate(-14deg) scale(.89)}37%{transform:rotate(96deg) scale(1.09)}51%{transform:rotate(87deg) scale(.98)}73%{transform:rotate(186deg) scale(1.04)}100%{transform:rotate(180deg)}",
    12,
    12,
  );
  trace(move, 9, 20, 23);
  if (plus) trace(move, 10, 44, 21);
}

// Keep the double check legible between pen lifts. Only hover gets
// the shared guide. Completion writes the two original marks alone.
score("check-check", 820).ink(
  "M3 12.205L6.795 16L13.81 8.295M12.699 14.714L13.985 16L21 8.295",
  "0%,68%{opacity:.36}96%,100%{opacity:0}",
  12,
  12,
  2,
);
