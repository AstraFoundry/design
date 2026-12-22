import { score } from "./score.mjs";
{
  const { move } = score("border-all", 2070);
  // Drag a grid intersection around each quadrant before centring it.
  const poses = [
    [0, 12, 12],
    [19, 8.1, 8.4],
    [36, 15.66, 8.4],
    [55, 15.66, 15.81],
    [71, 8.68, 15.81],
    [87, 12.3, 11.71],
    [100, 12, 12],
  ];
  move(2, poses.map(([t, , y]) => `${t}%{d:path("M4 ${y}H20")}`).join(""));
  move(3, poses.map(([t, x]) => `${t}%{d:path("M${x} 4V20")}`).join(""));
}
for (const [side, x, y] of [
  ["bottom", 0, 1],
  ["left", -1, 0],
  ["right", 1, 0],
  ["top", 0, -1],
]) {
  const { move } = score("border-all-open-" + side, 2170);
  // Canonical open edge faces downward. All three open ends remain
  // on one line. The perpendicular divider follows the moving boundary.
  const p = (a, b) =>
    `${+(12 + a * y + b * x).toFixed(2)} ${+(12 + b * y - a * x).toFixed(2)}`;
  const poses = [
    [0, 5, 0],
    [17, 1.71, -3.17],
    [32, 2.47, -2.37],
    [53, 9.72, 2.9],
    [68, 7.31, 1.47],
    [84, 4.25, -0.83],
    [100, 5, 0],
  ];
  const edge = y ? 2 : 3,
    bar = y ? 3 : 2;
  move(
    1,
    poses
      .map(
        ([t, z]) =>
          `${t}%{d:path("M${p(-8, z)}L${p(-8, -6)}A2 2 0 0 1 ${p(-6, -8)}L${p(6, -8)}A2 2 0 0 1 ${p(8, -6)}L${p(8, z)}")}`,
      )
      .join(""),
  );
  move(
    edge,
    poses.map(([t, , v]) => `${t}%{d:path("M${p(-8, v)}L${p(8, v)}")}`).join(""),
  );
  move(bar, poses.map(([t, z]) => `${t}%{d:path("M${p(0, -8)}L${p(0, z)}")}`).join(""));
}
for (const horizontal of [true, false]) {
  const { move } = score(
    "border-all-split-" + (horizontal ? "horizontal" : "vertical"),
    2180,
  );
  for (const i of [0, 1]) {
    const s = i ? 1 : -1;
    const p = (a, b) =>
      horizontal ? `${12 + a} ${12 + b * s}` : `${12 + b * s} ${12 + a}`;
    const arc = `A2 2 0 0 ${horizontal === !!i ? 0 : 1} `;
    const poses = [
      [0, 3, 8, 0],
      [19, 1.61, 8.44, 0],
      [37, 5.85, 10.21, -3 * s],
      [53, 4.71, 9.46, -3 * s],
      [74, 1.7, 7.51, 2.38 * s],
      [87, 3.32, 8.25, -0.74 * s],
      [100, 3, 8, 0],
    ];
    move(
      1 + 2 * i,
      poses
        .map(
          ([t, b, z]) =>
            `${t}%{d:path("M${p(-8, b)}L${p(-8, z - 2)}${arc}${p(-6, z)}L${p(6, z)}${arc}${p(8, z - 2)}L${p(8, b)}")}`,
        )
        .join(""),
    );
    move(
      2 + 2 * i,
      poses.map(([t, b, z, x]) => `${t}%{d:path("M${p(x, z)}L${p(x, b)}")}`).join(""),
    );
  }
}

import outline from "../data/outline.json" with { type: "json" };
// The guide dots are control points on the same sheet as each rule.
// Compress only the cells between the dragged rule and its opposite rail.
function points(name, start = 2) {
  return [...outline[name].matchAll(/ d="M([\d.]+) ([\d.]+)/g)]
    .slice(start - 1)
    .map(([, x, y], i) => [start + i, +x, +y]);
}
const round = (v) => +v.toFixed(3);
for (const [side, vertical, at] of [
  ["top", false, 4],
  ["bottom", false, 20],
  ["left", true, 4],
  ["right", true, 20],
  ["horizontal", false, 12],
  ["vertical", true, 12],
]) {
  const name = "border-" + side;
  const { move } = score(name, 2180);
  const dir = at === 20 ? -1 : 1;
  const poses =
    at === 12
      ? [
          [0, 0],
          [18, -2.67],
          [32, -2.45],
          [55, 2.91],
          [72, 1.62],
          [86, -0.59],
          [100, 0],
        ]
      : [
          [0, 0],
          [16, -1.17],
          [41, 4.96],
          [54, 4.62],
          [69, -0.9],
          [83, 0.68],
          [100, 0],
        ];
  const axis = vertical ? "X" : "Y";
  function drag(i, f) {
    move(
      i,
      poses
        .map(([t, d]) => `${t}%{transform:translate${axis}(${round(dir * d * f)}px)}`)
        .join(""),
    );
  }
  drag(1, 1);
  for (const [i, x, y] of points(name)) {
    const v = vertical ? x : y;
    const f = 1 - Math.abs(v - at) / (at === 12 ? 8 : 16);
    if (f) drag(i, f);
  }
}
{
  const { move } = score("border-inner", 2270);
  const poses = [
    [0, 0, 0],
    [18, -2.7, -2.5],
    [36, 2.6, -2.5],
    [55, 2.6, 2.5],
    [71, -2.35, 2.5],
    [86, 0.46, -0.54],
    [100, 0, 0],
  ];
  for (const [i, x, y] of [[1, 4, 12], [2, 12, 4], ...points("border-inner", 3)]) {
    const a = i === 1 ? 0 : 1 - Math.abs(x - 12) / 8,
      b = i === 2 ? 0 : 1 - Math.abs(y - 12) / 8;
    if (a || b)
      move(
        i,
        poses
          .map(([t, u, v]) => `${t}%{transform:translate(${a * u}px,${b * v}px)}`)
          .join(""),
      );
  }
}
{
  const { move } = score("border-outer", 2240);
  move(
    1,
    "16%{transform:scale(1.19,.85)}36%{transform:scale(.83,1.17)}57%{transform:scale(1.14)}78%{transform:scale(.91)}",
    12,
    12,
  );
  move(
    [2, 3, 4, 5, 6],
    "16%{transform:scale(1.1,.71)}36%{transform:scale(.71,1.1)}57%{transform:scale(1.43)}78%{transform:scale(.81)}",
    12,
    12,
  );
}
{
  const { move } = score("border-none", 2200);
  for (const [i, x, y] of points("border-none", 1)) {
    const t = 4 + Math.round(Math.hypot(x - 4, y - 4) * 1.93);
    move(
      i,
      `${t}%{transform:none}${t + 10}%{transform:scale(1.39)}${t + 21}%{transform:scale(.19)}${t + 35}%{transform:scale(1.16)}${t + 47}%{transform:none}`,
      x,
      y,
    );
  }
}
for (const [kind, radius, peak] of [
  ["square", 1, 12],
  ["rounded", 6, 14],
  ["pill", 11, 15.6],
  ["radius", 4, 7.9],
]) {
  const name = kind === "radius" ? "border-radius" : "border-corner-" + kind;
  const { move, dot } = score(name, 2200);
  const end = kind === "radius" ? 12 : 20;
  // Slide a radius handle along the corner bisector. The arc stays
  // tangent to the two bearing edges, even at the smallest radius.
  const poses = [
    [0, radius],
    [17, radius === 1 ? 3.5 : 1],
    [32, 1],
    [56, peak],
    [68, peak - 0.23],
    [83, radius * 0.81],
    [100, radius],
  ];
  move(
    1,
    poses
      .map(
        ([t, r]) =>
          `${t}%{d:path("M4 ${end}V${4 + r}A${r} ${r} 0 0 1 ${r + 4} 4H${end}")}`,
      )
      .join(""),
  );
  dot(
    0,
    0,
    1.25,
    poses
      .map(
        ([t, r]) =>
          `${t}%{opacity:${t === 0 || t > 82 ? 0 : 1};transform:translate(${round(7.7 + r * 0.32)}px,${round(7.7 + r * 0.32)}px)}`,
      )
      .join(""),
  );
}
{
  const { move, ink } = score("border-corner-ios", 2270);
  // Vary the length of the tangent sections of a continuous corner.
  const poses = [
    [0, 6.559, 9.838, 1.628, 12.162, 9, 2.21],
    [20, 10, 13, 0.52, 14.25, 2.58, 1.23],
    [31, 10, 13, 0.52, 14.25, 2.58, 1.23],
    [55, 3.42, 7.53, 3.65, 10.18, 15, 2.17],
    [70, 4.05, 8.03, 3.11, 10.42, 12, 2.47],
    [87, 7.6, 10.66, 1.23, 12.7, 7, 2.07],
    [100, 6.559, 9.838, 1.628, 12.162, 9, 2.21],
  ];
  move(
    1,
    poses
      .map(
        ([t, h, k, x, y, r, a]) =>
          `${t}%{d:path("M4 20C4 ${20 - h} 4 ${20 - k} ${4 + x} ${20 - y}A${r} ${r} 0 0 1 ${4 + x + a} ${20 - y - a}C${20 - k} 4 ${20 - h} 4 20 4")}`,
      )
      .join(""),
  );
  ink(
    "M9 20V18Q9 9 18 9H20",
    "0%,100%{opacity:0;stroke-dasharray:23 23;stroke-dashoffset:23}24%{opacity:.56;stroke-dashoffset:23}51%{opacity:.56;stroke-dashoffset:0}80%{opacity:0;stroke-dashoffset:-23}",
    12,
    12,
    1.54,
  );
}
{
  const { move, dot } = score("border-corners", 2190);
  for (const [i, x, y] of [
    [1, 1, -1],
    [2, 1, 1],
    [3, -1, 1],
    [4, -1, -1],
  ]) {
    move(
      i,
      `16%{transform:translate(${x * 1.28}px,${y * 1.28}px)}36%{transform:translate(${-x * 2.7 - 1.72}px,${-y * 2.7 + 1.45}px)}55%{transform:translate(${-x * 2.7 + 2.26}px,${-y * 2.7 - 2.69}px)}73%{transform:translate(${-x * 2.47}px,${-y * 2.47}px)}`,
    );
  }
  dot(
    12,
    12,
    1.56,
    "10%{opacity:0}36%{opacity:1;transform:translate(-1.72px,1.45px)}55%{transform:translate(2.26px,-2.69px)}73%{opacity:1;transform:none}86%{opacity:0}",
  );
}
{
  const { move } = score("border-sides", 2230);
  for (const [i, x, y] of [
    [1, -1, 0],
    [2, 1, 0],
    [3, 0, -1],
    [4, 0, 1],
  ]) {
    const length = x ? "Y" : "X";
    const t = x ? 0 : 17;
    move(
      i,
      `${t}%{transform:none}${t + 15}%{transform:translate(${x * 1.68}px,${y * 1.68}px) scale${length}(1.7)}${t + 36}%{transform:translate(${-x * 3.44}px,${-y * 3.44}px) scale${length}(.67)}${t + 54}%{transform:translate(${x * 1.4}px,${y * 1.4}px) scale${length}(1.23)}${t + 73}%{transform:none}`,
      12,
      12,
    );
  }
}
{
  const { move } = score("border-style", 2120);
  move(
    1,
    "0%,100%{stroke-dasharray:1.2 1.2;stroke-dashoffset:0}19%{stroke-dasharray:.12 .1}43%,54%{stroke-dasharray:.01 .15}77%{stroke-dasharray:.27 .13}",
  );
  for (const [i, x, y] of points("border-style")) {
    const vertical = x === 20;
    const s = vertical ? "Y" : "X";
    const t = 7 + Math.round((40 - x - y) * 1.4);
    move(
      i,
      `${t}%{transform:none}${t + 16}%,${t + 32}%{transform:scale${s}(1.92)}${t + 46}%{transform:scale${s}(.58)}${t + 62}%{transform:none}`,
      x,
      y,
    );
  }
}
