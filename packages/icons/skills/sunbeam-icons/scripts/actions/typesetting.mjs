import { score, pose, trace } from "./score.mjs";
import { writeLabel } from "./readings.mjs";

{
  const { move } = score("template", 2740);
  move(
    1,
    "14%{transform:scaleX(.33)}34%{transform:scaleX(1.06)}51%{transform:scaleX(.96)}",
    4,
    6,
  );
  move(
    2,
    "13%{transform:scale(.52)}32%{transform:scale(1.09)}47%{transform:scale(.89)}65%{transform:none}",
    7,
    16,
  );
  for (const i of [3, 4, 5]) trace(move, i, 29 + (i - 3) * 14, 14);
}
{
  writeLabel("tex", [1, 2, 5, 6], [16, 28, 39, 64, 77], [1, 2]);
  // The two diagonals of X use the ordered pen clock.
}
{
  const { move } = writeLabel("text-caption", [1, 3], [24, 55, 77], [], 2570);
  move(
    2,
    "15%{transform:scale(.63)}33%{transform:scale(1.06)}49%{transform:scale(.82)}68%{transform:none}",
    7,
    7,
  );
}
{
  const { move, ink } = writeLabel("text-color", [1, 2], [16, 47, 58]);
  trace(move, 3, 58, 23);
  ink(
    "M5 19h14",
    "13%{opacity:0}28%,63%{opacity:.31;stroke-width:3.5}86%{opacity:0;stroke-width:2}",
    12,
    19,
    2,
  );
}
{
  const { move } = score("text-decrease", 2460);
  move(
    [1, 2],
    "17%{transform:scale(1.06)}36%{transform:scale(.54)}53%{transform:scale(.78)}69%{transform:scale(.51)}85%{transform:scale(1.02)}",
    7.5,
    19,
  );
  move(
    3,
    "13%{transform:scaleX(.43)}31%{transform:translate(-2px,1.68px) scaleX(1.21)}48%{transform:translateY(-1px) scaleX(.79)}67%{transform:translate(-2px,1.68px)}",
  );
}
for (const rtl of [false, true]) {
  const k = rtl ? 0 : 2;
  const { move } = pose(
    rtl ? "text-direction-rtl" : "text-direction-ltr",
    2620,
    [
      [0, 14],
      [16, 6],
      [37, 16.42],
      [51, 10.74],
      [71, 15.12],
      [100, 14],
    ],
    (w) => {
      const x = rtl ? 19 - w : 5 + w,
        h = x + (rtl ? 2 : -2);
      return [`M${rtl ? x : 5} 19H${rtl ? 19 : x}`, `M${h} 21L${x} 19L${h} 17`];
    },
    rtl ? [4, 5] : [1, 2],
  );
  const s = rtl ? -1 : 1;
  move(
    [k + 1, k + 2, k + 3],
    `6%{transform:translateY(-1.25px)}14%{transform:translate(${-2.55 * s}px,-1.25px)}38%{transform:translate(${2.78 * s}px,-1.25px)}57%{transform:translate(${-0.95 * s}px,-1.25px)}74%{transform:translate(${1.18 * s}px,-1.25px)}91%{transform:translateY(-1.25px)}`,
    12,
    9,
  );
}
{
  const { move } = writeLabel("text-grammar", [2, 3, 1, 4], [16, 33, 41, 56, 63]);
  trace(move, 5, 63, 10);
  trace(move, 6, 73, 8);
}
pose(
  "text-height",
  2670,
  [
    [0, 4, 20],
    [17, 8, 17],
    [33, 2.48, 21.49],
    [53, 6.5, 18],
    [69, 3, 21],
    [84, 4.61, 19.7],
    [100, 4, 20],
  ],
  (a, b) => [
    `M11 ${a + 2}V${a}H21V${a + 2}`,
    `M16 ${a}V${b}`,
    `M14 ${b}H18`,
    `M5 ${a}V${b}`,
    `M3 ${a + 2}L5 ${a}L7 ${a + 2}`,
    `M3 ${b - 2}L5 ${b}L7 ${b - 2}`,
  ],
);

{
  const { move } = score("text-increase", 2460);
  move(
    [1, 2],
    "17%{transform:scale(.57)}39%{transform:scale(1.15)}57%{transform:scale(.83)}71%{transform:scale(1.09)}",
    7.5,
    19,
  );
  move(
    [3, 4],
    "15%{transform:rotate(-17deg) scale(.74)}32%{transform:rotate(96deg) scale(1.04)}48%{transform:rotate(71deg) scale(.69)}68%{transform:rotate(182deg)}100%{transform:rotate(180deg)}",
    18,
    12,
  );
}
{
  const { move } = score("text-orientation", 2640);
  move(
    [1, 2],
    "14%{transform:rotate(-13deg) scale(.86)}37%{transform:rotate(45deg) scale(.84)}53%{transform:rotate(29deg) scale(.78)}73%{transform:rotate(47deg) scale(.87)}",
    8,
    9,
  );
  move(
    [3, 4, 5],
    "14%{transform:translate(-2.4px,1.37px) scale(.69)}33%{transform:translate(1.36px,-1.84px) scale(.79)}55%{transform:translate(-1.26px,1.22px) scale(.86)}72%{transform:translate(.99px,-1.39px) scale(.82)}",
    16,
    16,
  );
}
{
  const { move } = writeLabel("text-outline", [5, 6], [21, 56, 76]);
  for (const [i, d] of [
    [1, -1],
    [2, 1],
  ])
    move(
      i,
      `13%{transform:translateY(${-d * 1.33}px) scaleX(.66)}33%{transform:translateY(${d * 1.25}px)}54%{transform:scaleX(.78)}72%{transform:translateY(${d * 0.71}px)}`,
      12,
      12,
    );
  move(
    [3, 4],
    "15%{transform:scale(.31)}35%{transform:scale(1.17)}59%{transform:scale(.54)}",
  );
}
{
  const { move } = writeLabel("text-plus", [2, 1, 3, 4], [16, 31, 46, 58, 67], [1, 3]);
  move(
    [5, 6],
    "21%{transform:scale(.63)}42%{transform:rotate(-26deg) scale(.84)}65%{transform:rotate(101deg) scale(1.12)}79%{transform:rotate(78deg) scale(.87)}100%{transform:rotate(90deg)}",
    18,
    18,
  );
}
{
  const { move, ink } = score("text-recognition", 2860);
  move(
    [1, 2, 3, 4],
    "15%{transform:scale(.89)}34%{transform:scale(1.14)}55%{transform:scale(.94)}74%{transform:scale(1.06)}",
    12,
    12,
  );
  // The scan bar becomes the crosspiece of the recognized T.
  const steps = [
    [0, 9, 3, 1],
    [13, 8, 3.48, 0],
    [42, 16, 3.87, 0],
    [62, 8.59, 3.87, 1],
    [75, 9.47, 3, 1],
    [100, 9, 3, 1],
  ];
  move(
    6,
    steps.map(([t, y, w]) => `${t}%{d:path("M${12 - w} ${y}H${12 + w}")}`).join(""),
  );
  move(
    5,
    steps.map(([t, y, , a]) => `${t}%{d:path("M12 16V${y}");opacity:${a}}`).join(""),
  );
  ink("M9 9h6M12 9v7", "0%{opacity:0}12%,47%{opacity:.36}64%{opacity:0}", 12, 12, 2.0833);
}
for (const [suffix, order, times, reverse] of [
  ["asterisk", [2, 1, 3, 4, 5], [16, 36, 55, 64, 72, 80], []],
  ["end", [2, 1, 3, 4, 5], [16, 34, 52, 68, 74, 80], [4]],
  ["plus", [2, 1, 3, 4], [16, 38, 61, 71, 81], []],
  ["question", [2, 1, 4, 3], [16, 35, 54, 72, 80], [4]],
  ["start", [3, 2, 1], [16, 31, 55, 80], []],
])
  writeLabel("text-regex-" + suffix, order, times, reverse, 2910);
{
  const { move } = pose(
    "text-resize",
    2720,
    [
      [0, 5, 5],
      [14, 7.35, 6.56],
      [36, 3.6, 4.28],
      [52, 5.91, 7.07],
      [71, 4.21, 3.63],
      [85, 5.35, 5.21],
      [100, 5, 5],
    ],
    (x, y) => {
      const u = 24 - x,
        v = 24 - y;
      const grip = (a, b) => `M${a - 2} ${b}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`;
      return [
        grip(x, y),
        grip(u, y),
        grip(x, v),
        grip(u, v),
        `M${x} ${y + 2}V${v - 2}`,
        `M${x + 2} ${y}H${u - 2}`,
        `M${x + 2} ${v}H${u - 2}`,
        `M${u} ${y + 2}V${v - 2}`,
      ];
    },
  );
  move(
    [9, 10],
    "14%{transform:scale(.56)}36%{transform:scale(1.56)}52%{transform:scale(.78,.49)}71%{transform:scale(1.29)}85%{transform:scale(.96)}",
    12,
    12,
  );
}
writeLabel("text-spellcheck", [1, 2], [15, 53, 72]);
pose(
  "text-width",
  2670,
  [
    [0, 5],
    [16, 8.2],
    [34, 3.59],
    [53, 6.7],
    [69, 4.15],
    [84, 5.6],
    [100, 5],
  ],
  (a) => [
    `M${a} 6V4H${24 - a}V6`,
    "M12 4V13",
    `M${10 + (a - 5) * 0.23} 13H${14 - (a - 5) * 0.23}`,
    `M${a - 1} 19H${25 - a}`,
    `M${23 - a} 21L${25 - a} 19L${23 - a} 17`,
    `M${a + 1} 17L${a - 1} 19L${a + 1} 21`,
  ],
);
{
  const { move } = pose(
    "text-wrap",
    2780,
    [
      [0, 17, 13],
      [14, 14, 12.39],
      [32, 18.5, 15.75],
      [49, 15.73, 9.5],
      [66, 18, 14.93],
      [82, 16, 11.78],
      [100, 17, 13],
    ],
    (x, y) => [`M4 12H${x}a3 3 0 0 1 0 6H${y}l2 -2m0 4l-2 -2`],
    [3],
  );
  move(
    1,
    "14%{transform:scaleX(.38)}32%{transform:scaleX(1.05)}59%{transform:scaleX(.78)}",
    4,
    6,
  );
  move(
    2,
    "14%{transform:scaleX(.38)}32%{transform:scaleX(1.4)}49%{transform:scaleX(.36)}66%{transform:scaleX(1.28)}82%{transform:scaleX(.54)}",
    4,
    18,
  );
}
pose(
  "text-wrap-column",
  2710,
  [
    [0, 3, 14, 10],
    [16, 4.6, 13.14, 10.4],
    [34, 2.52, 15.32, 11.37],
    [53, 4.43, 13, 8.81],
    [72, 2.38, 14.9, 10.5],
    [100, 3, 14, 10],
  ],
  (x, b, a) => [
    `M${x + 4} 9H${b}a3 3 0 0 1 0 6H${a}l2 -2`,
    `M${a + 2} 17l-2 -2`,
    `M${x} 3V21`,
    `M${24 - x} 3V21`,
  ],
);
{
  const { move } = score("text-wrap-disabled", 2550);
  move(
    3,
    "17%{transform:scaleX(.45)}36%{transform:scaleX(1.06)}56%{transform:scaleX(.67)}74%{transform:scaleX(1.02)}",
    4,
    12,
  );
  move(
    1,
    "13%{transform:scaleX(1.4)}37%{transform:scaleX(.59)}49%{transform:scaleX(1.22)}72%{transform:scaleX(.83)}",
    4,
    6,
  );
  move(
    2,
    "17%{transform:scaleX(1.4)}36%{transform:scaleX(.57)}56%{transform:scaleX(1.24)}77%{transform:scaleX(.79)}",
    4,
    18,
  );
}
