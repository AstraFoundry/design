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
