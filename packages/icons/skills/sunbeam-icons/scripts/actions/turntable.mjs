import { family } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { pose, trace, drawSlash } from "./score.mjs";
import { destination } from "./destinations.mjs";

family("mouse", "plus");
{
  const { move } = family("muffin", "heart", {
    drawing:
      '<path d="M7.17 14.01H4.19L3.03 7.81H10.79M6.32 9.91V11.92"/><path d="M3.03 7.81Q.06 5.42 2.81 3.64Q3.77 2.95 5.21 3.65Q7.68 .18 10.16 3.65Q12.55 2.41 13.65 4.65Q14.44 6.46 10.79 7.81"/>',
  });
  move(
    2,
    "16%{transform:scaleY(.42)}37%{transform:scaleY(1.12)}49%{transform:scaleY(.71)}64%{transform:scaleY(1.04)}79%{transform:scaleY(.83)}",
    7,
    7.81,
  );
}
{
  const { ink } = family("mug", "heart plus", {
    drawing:
      '<path d="M7.18 14.02H6.91Q4.46 14.02 4.46 11.57V5.89Q4.46 5.28 5.12 5.28H12.98Q13.61 5.28 13.61 5.89V7.17M4.46 6.73H3.76Q1.41 6.73 1.41 9.15Q1.41 11.57 4.46 11.57"/>',
  });
  for (const [i, x] of [6.42, 8.83, 11.24].entries()) {
    const t = i * 7;
    ink(
      `M${x} 3.21q.57 -.37 0 -.93t0 -.86`,
      `${4 + t}%,${39 + t}%,${78 + t}%{opacity:0;transform:translateY(.58px) scaleY(.61)}${18 + t}%,${54 + t}%{opacity:1;transform:none}${33 + t}%,${69 + t}%{opacity:0;transform:translateY(-.71px) scaleY(.78)}`,
      x,
      2.25,
      1,
    );
  }
}
// The roof lifts first. Both columns follow it, sliding on the plinth.
hinged(
  "museum",
  "check clock heart star",
  [
    [0, 0, 0],
    [14, 0.53, 0.33],
    [33, -1.16, 1.29],
    [49, -1.07, -0.83],
    [66, 0.36, 0.61],
    [82, -0.32, -0.33],
    [100, 0, 0],
  ],
  (y, w) => [
    `M1.7 ${6.54 + y}L8 ${2.68 + y}L14.3 ${6.54 + y}ZM1.61 13.57H7.23`,
    `M${3.08 + w} ${6.54 + y}V13.57M${6.47 + w * 0.43} ${6.54 + y}V13.57`,
  ],
);

// Play a syncopated pair of beats. Share the notehead's tangent
// with its stem and keep both ends of the beams on the stems.
const rhythm = [
  [0, 17, 4, 4],
  [13, 18.62, 5.53, 3.76],
  [26, 12.61, 2.37, 3.54],
  [37, 16.18, 4.26, 2.5],
  [46, 14.1, 3.21, 3.55],
  [64, 18.31, 5.39, 2.72],
  [78, 13.51, 2.53, 3.72],
  [89, 17.42, 4.78, 3.29],
  [100, 17, 4, 4],
];
function notes(y, a, b) {
  return [
    `M3 ${y}A3 3 0 1 0 9 ${y}A3 3 0 1 0 3 ${y}Z`,
    `M9 ${y}V${a}L19 ${b}V9.82`,
    `M9 ${a + 4}L19 ${b + 4}`,
  ];
}
export function song(mark) {
  const { move } = pose("music-" + mark, 2410, rhythm, notes);
  if (mark === "ai") {
    trace(move, 4, 22, 29);
    trace(move, 5, 53, 11);
    trace(move, 6, 69, 16);
  } else destination(move, mark, 4);
}
for (const mark of "ai bolt code cog dollar down exclamation flame key minus pause pin question search share spark".split(
  " ",
))
  song(mark);

{
  const { move } = family("music", "heart plus sparkle", {
    drawing:
      '<g transform="translate(.5 .5) scale(.625)" stroke-width="2">' +
      notes(17, 4, 4)
        .map((d) => `<path d="${d}"/>`)
        .join("") +
      "</g>",
  });
  for (const i of [0, 1, 2])
    move(
      i + 1,
      rhythm.map(([at, ...v]) => `${at}%{d:path("${notes(...v)[i]}")}`).join(""),
    );
}
{
  const a = pose(
    "music-off",
    2480,
    [
      [0, 18, 16],
      [13, 18.46, 13.17],
      [26, 13.33, 17.42],
      [37, 16.61, 11.89],
      [48, 13.76, 17.37],
      [63, 18, 16],
      [100, 18, 16],
    ],
    (l, r) => [
      `M8 ${l}L8 5.5L20 3L20 ${r}`,
      `M2 ${l}A3 3 0 1 1 8 ${l}A3 3 0 1 1 2 ${l}Z`,
      `M14 ${r}A3 3 0 1 1 20 ${r}A3 3 0 1 1 14 ${r}Z`,
    ],
  );
  drawSlash(a, 4, 64, 26);
}
// Slide the rear album along the diagonal while the front cover
// stays put. Keep the small quaver's foot on its stem.
hinged(
  "music-library",
  "check clock down heart lock plus search star sync up x",
  [
    [0, 13.51, 0],
    [14, 12.16, 0.31],
    [31, 14.41, -0.25],
    [49, 12.48, 0.26],
    [63, 13.97, -0.31],
    [79, 12.03, 0.23],
    [100, 13.51, 0],
  ],
  (r, t) => [
    "M4.46 1.46H6.78Q9.8 1.46 9.8 4.48V6.3Q9.8 9.32 6.78 9.32H4.46Q1.44 9.32 1.44 6.3V4.48Q1.44 1.46 4.46 1.46Z",
    `M4.67 9.32V${r - 2.25}Q4.67 ${r} 6.92 ${r}H7.24M9.8 4.43H${r - 2.25}Q${r} 4.43 ${r} 6.68V7.25`,
    `M4.05 ${6.42 + t}a.96 .96 0 1 1 1.92 0a.96 .96 0 1 1 -1.92 0ZM5.97 ${6.42 + t}V3.67H7.21`,
  ],
);
{
  const { move, ink } = family("music-player", "down heart plus", {
    drawing:
      '<path d="M7.24 14.33H5.19Q2.51 14.33 2.51 11.65V4.35Q2.51 1.67 5.19 1.67H10.81Q13.49 1.67 13.49 4.35V7.21"/><path d="M5.14 4.85H10.91"/><path d="M4.94 10.17V7.73L7.22 8.95Z"/>',
  });
  move(
    2,
    "16%{transform:scaleX(.15)}39%{transform:scaleX(.42)}56%{transform:scaleX(.51)}79%{transform:scaleX(.9)}",
    5.14,
    4.85,
  );
  move(3, "13%,72%{transform:none;opacity:1}24%,59%{transform:scale(.24);opacity:0}");
  ink(
    "M5.07 7.98V10.12M7.12 7.98V10.12",
    "25%,58%{opacity:0;transform:scaleY(.32)}36%,49%{opacity:1;transform:none}",
    6.1,
    9.05,
    1.03,
  );
}
