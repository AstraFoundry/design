import { family } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { score, pose, drawSlash } from "./score.mjs";

family("socket", "check off x");
const settle = [
  [0, 0],
  [15, -0.34],
  [31, 1.19],
  [44, 0.71],
  [61, 1.11],
  [78, -0.16],
  [100, 0],
];
hinged("sofa", "heart plus", settle, (d) => [
  `M3.54 7.04V${5.42 + d}Q3.54 ${3.14 + d} 5.82 ${3.14 + d}H10.18Q12.46 ${3.14 + d} 12.46 ${5.42 + d}V7.21`,
  `M7.21 12.27H3.48Q1.86 12.27 1.86 10.65V8.72A1.68 1.68 0 0 1 5.22 8.72V${9.3 + d}H7.24M3.51 12.27V13.94`,
]);
hinged("solar-panel", "bolt check", settle, (d) => {
  const y = 6.02 + d;
  return [
    `M2.04 4.1Q2.04 2.67 3.47 2.67H12.53Q13.96 2.67 13.96 4.1V7.19M2.04 4.1V9.13Q2.04 10.56 3.47 10.56H7.21`,
    `M2.04 ${y}H13.96M6.14 2.67V10.56M10.13 2.67V${y}`,
    "M6.14 10.56V13.64M3.82 13.64H7.16",
  ];
});
{
  const { move } = family("soup", "clock heart", {
    drawing:
      '<path d="M7.21 13.53Q2.38 12.73 1.75 7.24H13.98"/><path d="M4.31 2.47v2.31"/><path d="M7.93 2.47v2.31"/><path d="M11.55 2.47v2.31"/>',
  });
  for (let i = 0; i < 3; i++)
    move(
      2 + i,
      `${10 + i * 6}%,${45 + i * 6}%{transform:translate(-.52px,.65px) scaleY(.43) skewX(-13deg);opacity:.34}${26 + i * 6}%,${61 + i * 6}%{transform:translate(.57px,-.65px) skewX(17deg);opacity:1}`,
    );
}
{
  const a = score("speaker-off", 2570);
  drawSlash(a, 2, 47, 37);
  a.move(
    1,
    "15%{transform:translateX(-2.36px)}31%{transform:translateX(-4.51px) scaleY(1.14)}48%{transform:translateX(-3.42px)}67%{transform:none}",
    12,
    12,
  );
  for (let i = 0; i < 2; i++)
    a.ink(
      i ? "M18 5Q24 12 18 19" : "M14.56 8Q18 12 14.56 16",
      `${12 + i * 7}%,${46 + i * 6}%{opacity:0;transform:translateX(-.61px) scale(.54)}${21 + i * 8}%,${38 + i * 4}%{opacity:1;transform:none}`,
      16,
      12,
      1.9,
    );
}
{
  const { move } = family("speech", "off");
  for (let j = 0; j < 2; j++)
    move(
      j + 1,
      `${10 + j * 8}%,${44 + j * 8}%{opacity:.13;transform:translateX(-1.07px) scale(.54)}${24 + j * 8}%,${61 + j * 8}%{opacity:1;transform:none}`,
    );
  move(
    3,
    "21%,53%{transform:translate(.52px,.67px) scaleY(.9)}37%,69%{transform:translate(-.63px,-.67px) scaleX(.91)}",
  );
}
{
  const { move } = pose(
    "sphere-plus",
    2610,
    [
      [0, 3],
      [18, -1.36],
      [37, -4.58],
      [58, 0.67],
      [75, 3.93],
      [100, 3],
    ],
    (h) => [
      `M3 12C3 ${12 + 0.552 * h} 7.03 ${12 + h} 12 ${12 + h}Q13.7 ${12 + h} 15.17 ${12 + 0.93 * h}M20.9 ${12 + 0.15 * h}L21 12`,
    ],
  );
  move(3, "18%,51%{transform:scaleX(.41)}36%,73%{transform:none}");
  move(4, "26%,59%{transform:scaleY(.41)}44%,81%{transform:none}");
}
hinged("split-view", "plus x", settle, (d) => {
  const x = 6.62 + 0.48 * d;
  return [
    `M1.67 5.31Q1.67 3.14 3.84 3.14H${x - 2.17}Q${x} 3.14 ${x} 5.31V10.69Q${x} 12.86 ${x - 2.17} 12.86H3.84Q1.67 12.86 1.67 10.69ZM1.67 ${6.72 + d}H${x}`,
    `M${x + 2.47} 7.88V5.31Q${x + 2.47} 3.14 ${x + 4.64} 3.14H12.16Q14.33 3.14 14.33 5.31V7.22M${x + 2.47} ${5.81 + d}H14.33`,
  ];
});
for (const [dir, x, y] of [
  ["left", -1, 0],
  ["right", 1, 0],
  ["up", 0, -1],
  ["down", 0, 1],
  ["up-right", 0.71, -0.71],
]) {
  for (const kind of dir === "up-right" ? ["arrow"] : ["arrow", "chevron"]) {
    const { move } = score("square-" + kind + "-" + dir, 2320);
    const steps =
      kind === "arrow"
        ? [
            [15, -1.79, 0.77],
            [33, 2.19, 0.85],
            [48, 1.09, 0.97],
            [67, -1.17, 0.74],
            [81, 1.51, 0.93],
          ]
        : [
            [13, -1.64, 0.68],
            [28, 1.83, 0.97],
            [42, -0.74, 0.78],
            [62, 2.1, 0.91],
            [76, 0.52, 1.04],
          ];
    move(
      1,
      steps
        .map(
          ([t, d, k]) => `${t}%{transform:translate(${x * d}px,${y * d}px) scale(${k})}`,
        )
        .join(""),
      12,
      12,
    );
    move(
      2,
      `16%{transform:scale(.93)}34%{transform:translate(${x * 0.61}px,${y * 0.61}px)}51%{transform:none}71%{transform:scale(.96)}`,
      12,
      12,
    );
  }
}
{
  const { move } = score("square-key", 2540);
  move(
    [1, 2, 3],
    "16%{transform:rotate(-15deg) scale(.81)}39%{transform:rotate(61deg) scale(.91)}54%{transform:rotate(48deg) scale(.87)}71%{transform:rotate(84deg) scale(.82)}86%{transform:rotate(-7deg)}",
    12,
    12,
  );
}
{
  const { move } = score("square-pause", 2290);
  for (let i = 0; i < 2; i++)
    move(
      1 + i,
      `${13 + i * 11}%,${48 + i * 11}%{transform:scaleY(.29)}${28 + i * 11}%,${66 + i * 11}%{transform:none}`,
      12,
      17,
    );
}
{
  const { move } = score("square-play", 2320);
  move(
    1,
    "15%{transform:translateX(-1.46px) scale(.72)}34%{transform:translateX(1.64px) scale(.91)}51%{transform:translateX(.59px) scale(.78)}71%{transform:translateX(1.51px) scale(.84)}",
    12,
    12,
  );
}
for (const [n, i] of [
  ["square-plus", 1],
  ["square-rounded-plus", 2],
  ["square-rounded-minus", 1],
  ["stack-minus", 4],
  ["stack-plus", 4],
]) {
  const { move } = score(n, 2390);
  move(
    i,
    "14%{transform:scaleX(.33)}34%{transform:none}57%{transform:scaleX(.57)}76%{transform:none}",
  );
  if (n.endsWith("plus"))
    move(
      i + 1,
      "24%{transform:scaleY(.18)}46%{transform:none}65%{transform:scaleY(.58)}",
    );
  else
    move(
      i === 4 ? 3 : 2,
      "19%{transform:translateY(.82px) scaleY(.91)}42%{transform:translateY(-.63px)}67%{transform:scaleY(.93)}",
    );
  if (n.startsWith("stack")) {
    move(
      1,
      "16%{transform:translateY(.81px)}37%{transform:translateY(-2.38px)}56%{transform:translateY(-1.09px)}74%{transform:translateY(-1.94px)}",
    );
    move(
      2,
      "24%{transform:translateY(.68px)}46%{transform:translateY(-1.34px)}61%{transform:none}78%{transform:translateY(-.73px)}",
    );
  } else if (n.endsWith("plus"))
    move(
      i === 1 ? 3 : 1,
      "17%{transform:scale(.9)}39%{transform:scale(1.07)}57%{transform:scale(.97)}",
    );
}

hinged("stadium", "check clock star", settle, (d) => {
  const y = 4.82 + 0.46 * d;
  return [
    `M1.89 ${y}C1.89 ${y - 2.61} 14.11 ${y - 2.61} 14.11 ${y}C14.11 ${y + 2.61} 1.89 ${y + 2.61} 1.89 ${y}Z`,
    `M1.89 ${y}L3.16 11.58Q4.88 13.04 7.18 13.38M14.11 ${y}L13.89 7.21M8 ${y - 1.9575}V1.47`,
    `M5.333 ${y + 1.781325}L5.77 13.07`,
  ];
});
for (const dir of ["up", "down"]) {
  const { move, dot } = score("stairs-" + dir, 2580);
  const dy = dir === "up" ? -1 : 1;
  move(
    [2, 3],
    `15%{transform:translateY(${-dy * 0.78}px) scale(.78)}35%{transform:translateY(${dy * 1.57}px) scale(.88)}54%{transform:translateY(${-dy * 0.72}px) scale(.71)}73%{transform:translateY(${dy * 1.37}px) scale(.87)}`,
    dir === "up" ? 6 : 18,
    6.5,
  );
  dot(
    4,
    dir === "up" ? 18.41 : 3.41,
    1.01,
    [0, 1, 2, 3]
      .map(
        (j) =>
          `${4 + 20 * j}%{opacity:0;transform:translate(${5 * j}px,${dy * 5 * j}px) scale(.34)}${13 + 20 * j}%{opacity:1;transform:translate(${5 * j}px,${dy * 5 * j}px)}${22 + 20 * j}%{opacity:0;transform:translate(${5 * j}px,${dy * 5 * j}px) scale(.34)}`,
      )
      .join(""),
  );
}
{
  const { move } = family("stamp", "check clock lock plus star x", {
    drawing:
      '<path d="M3.01 8.23V6.47a2.41 2.41 0 1 1 3.01 0V8.23"/><path d="M2.01 11.04V9.81Q2.01 8.23 3.59 8.23H7.06V11.04Z"/><path d="M2.01 13.83H7.06"/>',
  });
  move(
    [1, 2],
    "15%{transform:translateY(-.56px) scale(.87)}33%,41%{transform:translateY(2.79px)}57%{transform:translateY(-.48px) scale(.91)}72%{transform:translateY(.42px)}",
    4.515,
    6.07,
  );
  move(
    3,
    "19%{transform:scaleX(.22);opacity:0}32%{opacity:0}37%{opacity:1;transform:none}",
  );
}
