import { pose, score, trace } from "./score.mjs";
import outline from "../data/outline.json" with { type: "json" };
// A finger presses, drags, then releases. The tail starts on the
// fingertip circle and terminates at the tip of the arrow.
for (const [j, side] of ["down", "left", "up", "right"].entries()) {
  const point = (x, y) =>
    [
      [x, y],
      [24 - y, x],
      [24 - x, 24 - y],
      [y, 24 - x],
    ][j].join(" ");
  pose(
    "swipe-" + side,
    2640,
    [
      [0, 8, 4, 20, 3],
      [13, 6.73, 3.41, 17.63, 3.36],
      [34, 12.88, 2.93, 21.81, 2.51],
      [47, 12.26, 3.21, 20.83, 2.97],
      [61, 7.12, 3.53, 17.61, 3.41],
      [78, 9.31, 4.16, 21.11, 3.01],
      [100, 8, 4, 20, 3],
    ],
    (y, r, k, w) => [
      `M${point(12, y - r)}A${r} ${r} 0 1 1 ${point(12, y + r)}A${r} ${r} 0 1 1 ${point(12, y - r)}`,
      `M${point(12, y + r)}L${point(12, k)}`,
      `M${point(12 - w, k - w)}L${point(12, k)}L${point(12 + w, k - w)}`,
    ],
  );
}
{
  const { move, ink } = score("switch", 2690);
  const lines = [...outline.switch.matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]);
  ink(lines.join(""), "0%{opacity:0}13%,79%{opacity:.36}94%{opacity:0}", 12, 12, 2.0833);
  trace(move, 5, 16, 29);
  trace(move, 4, 42, 13);
  trace(move, 3, 48, 11);
  trace(move, 2, 59, 12);
  trace(move, 1, 70, 12);
}
for (const h of [false, true]) {
  const { move } = score("switch-" + (h ? "horizontal" : "vertical"), 2570);
  for (const [j, ids] of [
    [1, 2],
    [3, 4],
  ].entries()) {
    const s = (h ? 1 : -1) * (j ? -1 : 1),
      t = j * 10;
    const shift = (x, k) =>
      `translate${h ? "X" : "Y"}(${x * s}px) scale(${h ? k : 0.52 + 0.48 * k},${h ? 0.52 + 0.48 * k : k})`;
    move(
      ids,
      `${t + 12}%{transform:${shift(-3.71, 0.53)}}${t + 29}%{transform:${shift(1.15, 0.96)}}${t + 47}%{transform:${shift(-2.71, 0.69)}}${t + 64}%{transform:${shift(0.87, 0.93)}}${t + 77}%{transform:none}`,
      h ? (j ? 8.5 : 15) : j ? 17 : 7,
      h ? (j ? 17 : 7) : j ? 15 : 8.5,
    );
  }
}
{
  const { carry, ink } = score("sword", 2620);
  carry(
    "16%{transform:translate(-.41px,-.89px) rotate(-37deg) scale(.77)}32%{transform:translate(1px,1.64px) rotate(29deg) scale(.74)}43%{transform:translate(1px,2.31px) rotate(44deg) scale(.7)}61%{transform:translate(-.47px,.51px) rotate(-18deg) scale(.79)}77%{transform:rotate(8deg) scale(.91)}",
    12,
    12,
  );
  ink(
    "M10 3Q17 2 21 7",
    "24%{opacity:0;transform:rotate(-31deg)}39%{opacity:.61;transform:rotate(-3deg)}48%{opacity:0;transform:rotate(4deg)}",
    12,
    12,
    1.51,
  );
}
{
  const { carry, ink } = score("swords", 2750);
  carry(
    "16%{transform:scale(.74) rotate(-9deg)}32%{transform:translateY(1.53px) scale(.86) rotate(7deg)}51%{transform:scale(.97) rotate(-4deg)}69%{transform:translateY(1px) scale(.84) rotate(6deg)}82%{transform:scale(.96)}",
    12,
    12,
  );
  ink(
    "M12 1.64v1.83M9.34 2.24l.83 1.27M14.66 2.24l-.83 1.27",
    "27%{opacity:0;transform:translateY(.31px)}33%{opacity:1;transform:none}39%{opacity:0;transform:translateY(-.41px)}",
    12,
    7,
    1.5,
  );
}
for (const suffix of ["ai", "alias", "bolt", "code"]) {
  const name = "table-" + suffix;
  const end = { ai: 17, alias: 13, bolt: 21, code: 13.355 }[suffix];
  const { move, ink } = pose(
    name,
    2830,
    [
      [0, 10, 10],
      [14, 7, 8],
      [32, 11.49, 10.74],
      [49, 8.42, 7.36],
      [67, 10.76, 10.34],
      [81, 9.12, 9.23],
      [100, 10, 10],
    ],
    (x, y) => [`M3 ${y}H21`, `M${x} 3V${end}`],
    [2, 3],
  );
  if (suffix === "ai") {
    ink(
      "M14 21v-4a2 2 0 1 1 4 0v4M14 19h4M21 15v6",
      "0%{opacity:0}13%,74%{opacity:.36}89%{opacity:0}",
      12,
      12,
      2.0833,
    );
    trace(move, 4, 19, 29);
    trace(move, 5, 48, 11);
    trace(move, 6, 59, 17);
  } else if (suffix === "alias") {
    move(
      4,
      "15%{transform:translate(.26px,-.31px) scale(.71)}36%{transform:translate(1.46px,-.71px) rotate(49deg) scale(.81)}52%{transform:translateY(.61px) rotate(95deg) scale(.84)}69%{transform:translate(.46px,-.47px) rotate(84deg) scale(.93)}100%{transform:rotate(90deg)}",
    );
  } else if (suffix === "bolt") trace(move, 4, 23, 48);
  else
    for (const i of [4, 5]) {
      const s = i === 4 ? 1 : -1;
      move(
        i,
        `16%{transform:translateX(${s * 0.13}px) scale(.68)}34%{transform:translateX(${s * 0.72}px) scale(.93)}51%{transform:translateX(${-s * 0.29}px) scale(.76)}69%{transform:translateX(${s * 0.5}px) scale(1.01)}`,
      );
    }
}
pose(
  "table-column",
  2720,
  [
    [0, 10, 10],
    [15, 7.37, 7.47],
    [37, 15.74, 13.11],
    [52, 11.33, 9.64],
    [71, 13.64, 7.91],
    [84, 9.31, 10.68],
    [100, 10, 10],
  ],
  (x, y) => {
    const at = (n) => 3 + ((x - 3) * n) / 7;
    return [
      `M${x} ${y}H21`,
      `M${x} 3V21`,
      `M${at(6)} 3L3 9`,
      `M${x} 7L3 14`,
      `M${x} 12L3 19`,
      `M${x} 17L${at(3)} 21`,
    ];
  },
  [2, 3, 4, 5, 6, 7],
);
