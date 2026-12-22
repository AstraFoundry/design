import { family } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { score, pose, trace } from "./score.mjs";
import { destination } from "./destinations.mjs";

family("rss", "off plus");
{
  const { move } = family("ruby-text", "off", { separateStrokes: true });
  // Stagger the erase as well as the return so the other letter stays legible.
  for (let i = 0; i < 4; i++) {
    const start = 7 + i * 16;
    move(
      i + 1,
      `0%,${start}%,100%{stroke-dasharray:1.24 1.24;stroke-dashoffset:0}${start + 8}%{opacity:0;stroke-dashoffset:1.21}${start + 11}%{opacity:1}${start + 26}%{stroke-dashoffset:0}`,
    );
  }
  for (let i = 0; i < 3; i++)
    move(
      i + 5,
      `${15 + 9 * i}%{transform:translateY(1.02px) scaleX(.33)}${32 + 9 * i}%{transform:translateY(-.67px)}${49 + 9 * i}%{transform:none}`,
    );
}
{
  const { move } = family("safe", "check lock plus x", {
    drawing:
      '<path d="M7.26 12.53H4.4Q1.72 12.53 1.72 9.85V4.82Q1.72 2.14 4.4 2.14H11.6Q14.28 2.14 14.28 4.82V7.22M3.87 12.53V14.27"/><circle cx="6.16" cy="7.19" r="2.26"/><path d="M6.16 4.93v1.24"/><path d="M11.43 4.73V7.19"/>',
  });
  move(
    3,
    "18%{transform:rotate(103deg)}36%{transform:rotate(-48deg)}56%{transform:rotate(207deg)}69%{transform:rotate(183deg)}89%,100%{transform:rotate(360deg)}",
    6.16,
    7.19,
  );
  move(
    4,
    "39%{transform:none}53%,69%{transform:rotate(87deg)}82%{transform:rotate(-11deg)}",
    11.43,
    5.96,
  );
}
hinged(
  "sailboat",
  "check",
  [
    [0, 7.44, 1.73, 0],
    [14, 6.39, 2.46, 0.14],
    [31, 8.09, 2.01, -0.51],
    [46, 7.92, 2.49, 0.07],
    [67, 6.24, 1.87, -0.33],
    [83, 7.63, 2.47, 0.08],
    [100, 7.44, 1.73, 0],
  ],
  (x, y, d) => [
    `M${x} ${y}L7.26 ${11.62 + d}M7.26 ${11.62 + d}H1.62Q2.47 ${14.19 + d} 4.21 ${14.19 + d}H7.12`,
    `M${x} ${y}L13.71 6.68L${x + 0.65 * (7.26 - x)} ${y + 0.65 * (11.62 + d - y)}`,
    `M${x + 0.32 * (7.26 - x)} ${y + 0.32 * (11.62 + d - y)}L2.96 9.22L${x + 0.77 * (7.26 - x)} ${y + 0.77 * (11.62 + d - y)}`,
  ],
);
{
  const { move } = family("sandwich", "plus", {
    drawing:
      '<path d="M1.67 7.09L7.04 3.08Q8 2.37 8.96 3.08L14.33 7.09Z"/><path d="M2.02 10.12H7.29"/><path d="M2.02 12.96H7.14"/>',
  });
  move(
    1,
    "18%{transform:translateY(-1.01px) rotate(-4deg) scale(.89)}37%{transform:translateY(.19px) scaleY(.72)}56%{transform:translateY(-.68px) rotate(3deg) scale(.93)}74%{transform:translateY(.13px)}",
    8,
    7.09,
  );
  move(
    2,
    "15%{transform:translateX(.28px)}42%{transform:translateY(.47px)}66%{transform:translateY(-.42px)}",
  );
}
{
  const { move } = family("save", "alert check clock down lock sync up x", {
    drawing:
      '<path d="M7.19 14.34H4.28Q1.72 14.34 1.72 11.78V4.22Q1.72 1.66 4.28 1.66H10.93L14.28 5.01V7.19"/><path d="M4.81 1.66V4.27Q4.81 5.66 6.2 5.66H9.08Q10.47 5.66 10.47 4.27V1.66"/><path d="M4.89 14.34V10.21Q4.89 8.82 6.28 8.82H7.31"/>',
  });
  move(
    2,
    "17%{transform:scaleY(.21)}34%{transform:scaleY(1.16)}47%{transform:none}71%{transform:scaleY(.68)}",
    8,
    1.66,
  );
  move(
    3,
    "16%,31%{transform:scaleY(.52)}53%{transform:none}69%{transform:scaleY(.86)}",
    4.89,
    14.34,
  );
}
// The reader bar uses a shorter pass at the lower right, where a
// corner action occupies part of the page. It returns to the top edge.
const brackets =
  "M1.83 5.41V3.89Q1.83 1.78 3.94 1.78H5.46M10.54 1.78H12.06Q14.17 1.78 14.17 3.89V5.41M1.83 10.59V12.11Q1.83 14.22 3.94 14.22H5.46";
for (const [suffix, marks, content] of [
  ["-barcode", "check x", ["M4.61 4.57V10.83", "M7.26 4.57V9.56", "M9.91 4.57V7.21"]],
  ["", "check x", []],
  [
    "-qr",
    "check search x",
    [
      "M4.51 4.48h1.94v1.94H4.51Z",
      "M9.07 4.48h1.94v1.94H9.07Z",
      "M4.51 9.02h1.94v1.94H4.51Z",
    ],
  ],
  ["-text", "check x", ["M4.44 4.88H9.76", "M4.44 7.72H10.01", "M4.44 10.56H7.47"]],
]) {
  const { move } = family("scan" + suffix, marks, {
    drawing: [brackets, ...content, "M3.39 7.21H12.86"]
      .map(
        (d, i) =>
          `<path d="${d}"${i === content.length + 1 && content.length ? ' opacity="0"' : ""}/>`,
      )
      .join(""),
  });
  move(
    1,
    "14%{transform:scale(.91)}33%{transform:none}64%{transform:scale(.94)}83%{transform:none}",
    7.15,
    7.15,
  );
  move(
    2 + content.length,
    [
      [0, 7.21, 12.86, 0],
      [14, 3.71, 10.69, 1],
      [32, 6.46, 12.13, 1],
      [42, 7.52, 9.21, 1],
      [53, 10.26, 7.24, 1],
      [65, 9.61, 7.57, 1],
      [74, 7.69, 9.14, 0.35],
      [82, 4.12, 10.98, 0],
      [100, 7.21, 12.86, 0],
    ]
      .map(
        ([t, y, x, a]) =>
          `${t}%{d:path("M${y < 6.9 || y > 9 ? 3.96 : 3.39} ${y}H${x}");opacity:${content.length ? a : 1}}`,
      )
      .join(""),
  );
  if (suffix === "-barcode") {
    for (let j = 0; j < 3; j++)
      move(
        j + 2,
        `${18 + j * 6}%{transform:scaleY(.32)}${38 + j * 6}%{transform:none}${57 + j * 6}%{transform:scaleY(.67)}91%{transform:none}`,
      );
  } else if (suffix === "-qr") {
    for (let j = 0; j < 3; j++)
      move(
        j + 2,
        j === 2
          ? "38%,79%{opacity:1;transform:none}45%,68%{opacity:0;transform:scale(.39)}"
          : "7%,41%{opacity:0;transform:scale(.39)}52%,68%{opacity:1;transform:none}78%,85%{opacity:0;transform:scale(.39)}",
      );
  } else if (suffix === "-text") {
    for (let j = 0; j < 3; j++)
      move(
        j + 2,
        `${6 + j * 14}%,${28 + j * 17}%{opacity:0;transform:scaleX(.09)}${39 + j * 16}%{opacity:1;transform:none}`,
        4.44,
        7.72,
      );
  }
}
{
  const { move } = family("scanner", "alert check cog plus up x", {
    drawing:
      '<path d="M7.26 13.69H4.68Q1.71 13.69 1.71 10.72V9.81Q1.71 6.84 4.68 6.84H14.26"/><path d="M4.68 6.84L13.42 2.11"/><path d="M4.29 10.21H7.56"/>',
  });
  move(
    2,
    "15%{transform:rotate(19deg)}32%{transform:rotate(3deg)}51%,66%{transform:rotate(28.42deg)}82%{transform:rotate(-2deg)}",
    4.68,
    6.84,
  );
  trace(move, 3, 36, 29);
}

hinged(
  "scarf",
  "check heart plus",
  [
    [0, 0],
    [15, -1.08],
    [35, 1.07],
    [52, 0.18],
    [67, -0.94],
    [81, 0.53],
    [100, 0],
  ],
  (s) => [
    "M11.44 1.86H4.41L2.12 5.63L5.76 9.02M11.44 1.86L13.62 5.63L11.91 7.21",
    `M11.44 1.86L5.76 9.02L${3.76 + s} 13.39L${6.32 + s * 0.48} 14.34L7.78 8.83`,
    `M${4.36 + s * 0.7} 12.079L${6.758 + s * 0.336} 12.687`,
  ],
);
{
  const { move, ink } = family("school", "check search star", {
    drawing:
      '<path d="M7.18 14.28H3.55Q1.74 14.28 1.74 12.47V9.48Q1.74 7.67 3.55 7.67H4.61V5.07L7.96 1.72L11.31 5.07V7.32"/><circle cx="7.96" cy="5.99" r="1.1"/><path d="M4.71 14.28V11.64Q4.71 10.27 6.08 10.27H7.31"/>',
  });
  move(2, "17%,48%{transform:scale(.67)}33%,63%{transform:scale(1.09)}");
  move(
    3,
    "26%{transform:scaleX(.41)}49%{transform:none}69%{transform:scaleX(.71)}",
    4.71,
    14.28,
  );
  for (let i = 0; i < 2; i++)
    ink(
      i ? "M12.76 2.92l1.21-1.15" : "M3.07 2.92L1.86 1.77",
      "11%,46%,83%{opacity:0;transform:scale(.19)}26%,62%{opacity:1;transform:none}",
    );
}
// A front wheel climbs first. Keep the axle, deck and handlebars connected.
hinged(
  "scooter",
  "check clock",
  [
    [0, 0, 0],
    [15, -0.21, 0.26],
    [32, 0.37, -0.92],
    [45, 0.52, -0.48],
    [59, 0.11, -0.31],
    [71, -0.51, -0.84],
    [86, 0.17, 0.07],
    [100, 0, 0],
  ],
  (dx, h) => [
    "M1.87 10.11a1.57 1.57 0 1 0 3.14 0a1.57 1.57 0 1 0-3.14 0Z",
    `M${8.44 + dx} ${5.94 + h}a1.57 1.57 0 1 0 3.14 0a1.57 1.57 0 1 0-3.14 0Z`,
    `M3.44 10.11L6.76 8.78L${10.01 + dx} ${5.94 + h}L${8.73 + dx} ${1.91 + h * 0.12}m-1.71 0h3.42`,
  ],
);
{
  pose(
    "screen-share-off",
    2590,
    [
      [0, 16],
      [16, 18.43],
      [37, 13.95],
      [56, 14.84],
      [74, 17.36],
      [100, 16],
    ],
    (y) => [
      `M12.5 3H4.5A2.5 2.5 0 0 0 2 5.5V${y - 2.5}A2.5 2.5 0 0 0 4.5 ${y}H19.5A2.5 2.5 0 0 0 22 ${y - 2.5}V${Math.min(y - 2.5, 12.5)}`,
      `M12 ${y}V21M8 21H16`,
    ],
  );
}
export function rollScript(mark) {
  const { move } = pose(
    "script-" + mark,
    2550,
    [
      [0, 4, 14],
      [16, 6.61, 13.72],
      [35, 8.41, 14.71],
      [58, 2.44, 13.94],
      [79, 5.19, 14.41],
      [100, 4, 14],
    ],
    (y, h) => [
      `M14 ${h + 6}H6A3 3 0 0 1 6 ${h}H17A3 3 0 0 0 14 ${h + 3}M21 ${mark === "minus" ? 15 : 14}V${y + 2}Q21 ${y} 19 ${y}H9Q7 ${y} 7 ${y + 2}V${h}`,
    ],
    [2],
  );
  if (mark === "plus") {
    trace(move, 1, 27, 22);
    trace(move, 3, 51, 24);
  } else destination(move, "minus", 1);
}
rollScript("minus");
