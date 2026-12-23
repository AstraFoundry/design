import { pose, score } from "./score.mjs";
import { writeLabel } from "./readings.mjs";
{
  const { move } = writeLabel("uv-index", [4, 3], [19, 45, 69]);
  move(
    [1, 2],
    "15%{transform:scale(.68)}36%{transform:scale(1.1)}51%{transform:scale(.79)}72%{transform:scale(1.03)}",
    12,
    12,
  );
}
{
  const { move } = writeLabel("ux-circle", [2], [16, 67]);
  move(
    1,
    "14%{transform:scale(1.06,.91)}35%{transform:scale(.92,1.09)}52%{transform:scale(1.03,.94)}72%{transform:scale(.97,1.03)}",
  );
}
{
  const { move, carry } = score("vaccine", 2670);
  move(
    1,
    "17%{transform:translate(1.34px,-1.34px)}39%{transform:translate(-2.38px,2.38px)}52%{transform:translate(-1.44px,1.44px)}69%{transform:translate(-2.39px,2.39px)}",
    19,
    5,
  );
  move(
    2,
    "17%{transform:scale(1.298)}39%{transform:scale(.471)}52%{transform:scale(.68)}69%{transform:scale(.469)}",
    14.5,
    9.5,
  );
  carry(
    "17%{transform:translate(-.74px,.74px)}39%{transform:translate(.87px,-.87px)}52%{transform:translate(.54px,-.54px)}69%{transform:translate(.43px,-.43px)}",
    12,
    12,
  );
}
{
  const { move, carry } = score("vaccine-bottle", 2630);
  move(
    [3, 4, 5],
    "15%{transform:translateY(-1.01px)}34%{transform:translateY(.86px)}53%{transform:translateY(-1.06px)}69%{transform:translateY(.42px)}",
    12,
    15,
  );
  carry(
    "14%{transform:rotate(-15deg)}32%{transform:rotate(17deg)}49%{transform:rotate(-11deg)}66%{transform:rotate(9deg)}82%{transform:rotate(-3deg)}",
    12,
    12,
  );
}
for (const add of [true, false]) {
  const { move } = writeLabel(
    add ? "variable-plus" : "variable-minus",
    [2, 3],
    [17, 41, 68],
  );
  move(
    1,
    "15%{transform:scaleX(1.09)}35%{transform:scaleX(.94)}53%{transform:scaleX(1.08)}74%{transform:scaleX(.96)}",
    12,
    12,
  );
  move(
    add ? [4, 5] : 4,
    add
      ? "13%{transform:scale(.69)}36%{transform:rotate(-93deg) scale(.89)}53%{transform:rotate(-72deg) scale(.56)}74%{transform:rotate(-187deg)}100%{transform:rotate(-180deg)}"
      : "15%{transform:scaleX(.39)}33%{transform:translateY(-.56px) scaleX(1.11)}53%{transform:scaleX(.53)}71%{transform:translateY(.91px) scaleX(.92)}",
    19,
    19,
  );
}

// A handle occupies a four-unit box. Compute every adjacent curve
// from the handle center and trim it by its two-unit radius.
const box = (x, y) =>
  `M${x - 2} ${y - 1}a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-2`;
const node = (x, y) => `M${x - 1} ${y}a1 1 0 1 0 2 0a1 1 0 1 0 -2 0`;
pose(
  "vector",
  2730,
  [
    [0, 5, 5],
    [15, 7.31, 3.89],
    [34, 3.87, 7.18],
    [52, 6.33, 4.51],
    [69, 4.26, 5.92],
    [84, 5.42, 4.83],
    [100, 5, 5],
  ],
  (x, y) => {
    const u = 24 - x,
      v = 24 - y;
    return [
      box(x, y),
      box(u, y),
      box(u, v),
      box(x, v),
      `M${x} ${y + 2}V${v - 2}`,
      `M${u} ${y + 2}V${v - 2}`,
      `M${x + 2} ${y}H${u - 2}`,
      `M${x + 2} ${v}H${u - 2}`,
    ];
  },
);
pose(
  "vector-bezier",
  2920,
  [
    [0, 8, 0],
    [16, 6.76, 2.42],
    [36, 5.85, -1.73],
    [53, 8.81, 0.74],
    [71, 6.14, 2.13],
    [86, 8.62, -0.54],
    [100, 8, 0],
  ],
  (y, s) => {
    const a = 16 - s * 0.5,
      b = 16 + s * 0.5;
    return [
      box(5, a),
      box(19, b),
      box(12, y),
      `M10 ${y + 0.5}C7 ${y + 0.9 - s * 0.45} 5.32 ${a - 4.7} 5 ${a - 2}`,
      `M14 ${y + 0.5}C17 ${y + 0.9 + s * 0.45} 18.68 ${b - 4.7} 19 ${b - 2}`,
      `M10 ${y}L4 ${y - s}`,
      `M20 ${y + s}L14 ${y}`,
      node(3, y - s),
      node(21, y + s),
    ];
  },
);
for (const arc of [true, false]) {
  const { carry } = pose(
    arc ? "vector-bezier-arc" : "vector-bezier-circle",
    2890,
    [
      [0, 7, 7],
      [14, 5.14, 8.21],
      [33, 8.12, 5.25],
      [52, 5.41, 7.66],
      [71, 7.61, 6.35],
      [85, 6.44, 7.52],
      [100, 7, 7],
    ],
    (a, b) => {
      const l = 12 - a,
        r = 12 + a,
        u = 12 - b,
        d = 12 + b;
      const curve = (x, y, z, w, s) => `M${x} ${y}a${a - 2} ${b - 2} 0 0 ${s} ${z} ${w}`;
      return [
        box(l, 12),
        box(r, 12),
        box(12, u),
        box(12, d),
        curve(r, 10, 2 - a, 2 - b, 0),
        ...(arc ? [] : [curve(r, 14, 2 - a, b - 2, 1)]),
        curve(l, 14, a - 2, b - 2, 0),
        curve(l, 10, a - 2, 2 - b, 1),
      ];
    },
  );
  if (arc)
    carry(
      "16%{transform:rotate(-22deg)}37%{transform:rotate(36deg)}56%{transform:rotate(18deg)}72%{transform:rotate(-9deg)}",
      12,
      12,
    );
}
pose(
  "vector-spline",
  2830,
  [
    [0, 10.373, 10.373],
    [14, 14, 4.36],
    [34, 4.9, 5.29],
    [52, 15.2, 14.65],
    [71, 4.53, 12.5],
    [84, 11.92, 9.71],
    [100, 10.373, 10.373],
  ],
  (x, y) => [`M17 5C${x} 5 5 ${y} 5 17`],
  [3],
);
pose(
  "vector-triangle",
  2650,
  [
    [0, 12, 6, 5],
    [16, 8.45, 7.51, 4.25],
    [35, 15.74, 4.86, 5.91],
    [53, 10.53, 8.93, 4.28],
    [69, 13.71, 4.61, 5.69],
    [84, 11.62, 6.41, 4.76],
    [100, 12, 6, 5],
  ],
  (x, y, l) => [
    box(x, y),
    box(l, 19),
    box(24 - l, 19),
    `M${l + 1.5} 17.1L${x - 0.5} ${y + 2}`,
    `M${22.5 - l} 17.1L${x + 0.5} ${y + 2}`,
    `M${l + 2} 19H${22 - l}`,
  ],
);
