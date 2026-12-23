import { pose, score, trace } from "./score.mjs";
import { writeLabel } from "./readings.mjs";
pose(
  "track",
  2520,
  [
    [0, 0],
    [13, -0.68],
    [32, 1.39],
    [47, -0.27],
    [67, 1.53],
    [83, -0.43],
    [100, 0],
  ],
  (offset) => [
    "M4 15L15 4M20 9L9 20" +
      [5, 8.5, 12].map((x) => `M${x + offset} ${17 - x - offset}l7 7`).join(""),
  ],
);
{
  const { move } = score("traffic-lights", 2930);
  for (const [i, t] of [
    [2, 0],
    [3, 25],
    [4, 50],
  ]) {
    move(
      i,
      `${t + 3}%{transform:scale(.67);opacity:.42}${t + 13}%,${t + 21}%{transform:scale(1.48);opacity:1}${t + 31}%{transform:scale(.72);opacity:.42}94%{transform:none;opacity:1}`,
    );
  }
}
// Follow the branch line from the right terminal to the denomination.
// Render each currency's crossing strokes with a single guide.
for (const [kind, order, times] of [
  ["bitcoin", [3, 1, 2, 4, 5], [32, 43, 63, 70, 76, 82]],
  ["dollar", [1, 2], [32, 65, 82]],
  ["euro", [1, 2], [32, 71, 82]],
  ["pound", [1, 2], [32, 70, 82]],
  ["rupee", [1, 2], [32, 69, 82]],
  ["yen", [2, 3, 1, 4], [32, 44, 61, 72, 82]],
  ["yuan", [2, 3, 1], [32, 47, 68, 82]],
]) {
  const { move } = writeLabel("transaction-" + kind, order, times, [], 2930);
  const i = order.length;
  trace(move, i + 3, 15, 10, true);
  trace(move, i + 4, 24, 16);
  move(
    i + 1,
    "12%{transform:scale(.71)}24%{transform:scale(1.19)}35%{transform:scale(.88)}49%{transform:none}",
    7,
    5,
  );
  move(
    i + 2,
    "12%{transform:scale(1.24)}22%{transform:scale(.71)}34%{transform:none}",
    15,
    5,
  );
}
for (const incoming of [true, false]) {
  const name = "transfer-" + (incoming ? "in" : "out");
  const { move } = pose(
    name,
    2630,
    [
      [0, 0, 0],
      [14, -1.51, -0.16],
      [32, 3.31, 0.21],
      [49, -0.82, -0.14],
      [68, 2.45, 0.12],
      [84, -0.32, -0.06],
      [100, 0, 0],
    ],
    (slide, k) => {
      const x = incoming ? 13 + slide : 4 - slide * 0.58;
      const tail = incoming ? 4 + slide * 0.84 : 13 - slide;
      const h = x + (incoming ? -1 : 1) * (3 + k);
      return [`M${tail} 14H${x}`, `M${h} ${11 - k}L${x} 14L${h} ${17 + k}`];
    },
    [2, 3],
  );
  move(
    1,
    "14%{transform:scaleX(.89)}34%{transform:scaleX(1.04)}51%{transform:scaleX(.93)}70%{transform:scaleX(1.01)}",
    12,
    12,
  );
}

{
  const { move, carry } = score("transform", 2810);
  move(
    [1, 4],
    "15%{transform:scale(.61)}39%{transform:scale(1.09)}54%{transform:scale(.53)}74%{transform:scale(1.04)}",
  );
  move(
    [2, 3],
    "13%{transform:scale(.83)}35%{transform:scale(1.01)}56%{transform:scale(.89)}72%{transform:scale(.99)}",
    12,
    12,
  );
  carry(
    "13%{transform:rotate(-7deg)}36%{transform:rotate(69deg) scale(.85)}58%{transform:rotate(108deg) scale(.92)}78%{transform:rotate(183deg)}100%{transform:rotate(180deg)}",
    12,
    12,
  );
}
for (const [dir, horizontal, d] of [
  ["bottom", false, 1],
  ["top", false, -1],
  ["right", true, 1],
  ["left", true, -1],
]) {
  const frames = [
    [0, 0, 0],
    [15, -0.73, -2.76],
    [34, 3.38, 1.26],
    [51, 0.68, -1.42],
    [69, 2.81, 0.84],
    [82, 0.46, -0.69],
    [100, 0, 0],
  ];
  const { move } = pose(
    "transition-" + dir,
    2680,
    frames,
    (x, y) => {
      const point = (u, v) =>
        horizontal ? `${12 + d * v} ${12 + u}` : `${12 + u} ${12 + d * v}`;
      const tip = point(0, 5 + y);
      return [
        `M${point(0, -3 + x)}L${tip}`,
        `M${point(-3, 2 + y)}L${tip}L${point(3, 2 + y)}`,
      ];
    },
    [3, 4],
  );
  move(
    2,
    frames
      .map(([t, x]) => `${t}%{transform:translate${horizontal ? "X" : "Y"}(${x * d}px)}`)
      .join(""),
  );
}

{
  const { move } = pose(
    "transform-point-bottom-left",
    2690,
    [
      [0, 19, 5],
      [15, 16.83, 6.45],
      [34, 20.86, 3.73],
      [52, 17.64, 7.22],
      [71, 19.82, 4.28],
      [84, 18.35, 5.41],
      [100, 19, 5],
    ],
    (x, y) => {
      const knob = (i, j) =>
        `M${i - 2} ${j - 1}a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-2`;
      return [
        knob(5, y),
        knob(x, y),
        knob(x, 19),
        `M${(5 + x) / 2 - 1} ${y}h2`,
        `M5 ${(y + 19) / 2 - 1}v2`,
        `M${x} ${(y + 19) / 2 - 1}v2`,
        `M${(5 + x) / 2 - 1} 19h2`,
      ];
    },
    [1, 3, 4, 5, 6, 7, 8],
  );
  move(
    2,
    "14%{transform:scale(.74)}34%{transform:scale(1.15)}54%{transform:scale(.79)}73%{transform:scale(1.09)}",
  );
}
