import { family } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { score, drawSlash } from "./score.mjs";

for (const shape of ["circle", "square", "off"]) {
  const action = score("star-" + shape, 2720);
  action.move(
    1,
    "14%{transform:rotate(-19deg) scale(.71)}34%{transform:rotate(112deg) scale(.93)}51%{transform:rotate(187deg) scale(.67)}73%{transform:rotate(375deg) scale(.94)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
  if (shape === "off") drawSlash(action, 2, 45, 38);
}
{
  const { move } = family("sticker", "heart plus star", {
    drawing:
      '<path d="M7.19 13.81H5.46Q2.09 13.81 2.09 10.44V5.56Q2.09 2.19 5.46 2.19H10.63L13.91 5.47V7.21M10.63 2.19V4.16Q10.63 5.47 11.94 5.47H13.91"/><path d="M5.09 6.07v.97"/><path d="M8.17 6.07v.97"/><path d="M4.64 9.67Q5.87 11.11 7.22 9.67"/>',
  });
  move(
    2,
    "17%{transform:scaleY(.16)}29%{transform:none}51%{transform:translateX(.51px)}",
  );
  move(3, "18%,53%,67%{transform:scaleY(.08)}29%,59%,74%{transform:none}");
  move(
    4,
    "14%{transform:scaleY(.31)}36%,63%{transform:scaleY(1.71)}78%{transform:scaleY(.86)}",
    5.93,
    9.67,
  );
}
const leaf = [
  [0, 0],
  [15, -0.66],
  [33, 1.26],
  [46, 0.89],
  [64, 1.54],
  [81, -0.26],
  [100, 0],
];
hinged("sticky-note", "check clock heart plus star x", leaf, (d) => {
  const x = 10.53 - d,
    y = 5.41 + d;
  return [
    `M7.23 13.83H5.04Q2.12 13.83 2.12 10.91V5.09Q2.12 2.17 5.04 2.17H${x}L13.77 ${y}V7.17`,
    `M${x} 2.17V${y - 1.14}Q${x} ${y} ${x + 1.14} ${y}H13.77`,
    `M4.76 5.38H${7.86 - d * 0.62}M4.76 8.23H${7.44 - d * 0.46}`,
  ];
});
hinged("sticky-notes", "check plus star x", leaf, (d) => {
  const l = 4.95 + 0.63 * d,
    t = 5.09 + 0.32 * d;
  return [
    `M${l} 9.72H3.96Q1.74 9.72 1.74 7.5V3.96Q1.74 1.74 3.96 1.74H7.5Q9.72 1.74 9.72 3.96V${t}`,
    `M7.23 14.09H${l + 1.14}Q${l} 14.09 ${l} 12.95V${t + 1.68}Q${l} ${t} ${l + 1.68} ${t}H12.41Q14.09 ${t} 14.09 ${t + 1.68}V7.27`,
  ];
});
{
  const { move } = family("stone-stack", "check heart plus", {
    drawing:
      '<path d="M7.21 13.92Q1.86 13.92 1.86 12.27Q1.86 10.62 7.21 10.62"/><ellipse cx="5.52" cy="8.49" rx="2.64" ry="1.88"/><ellipse cx="7.64" cy="4.28" rx="2.61" ry="1.89"/>',
  });
  move(
    2,
    "17%{transform:translate(-.47px,-.63px) rotate(-7deg)}38%{transform:translate(.21px,.17px) rotate(4deg)}57%{transform:translate(-.33px,-.26px)}",
  );
  move(
    3,
    "14%{transform:translate(.31px,-.31px) rotate(14deg)}32%{transform:translate(1.33px,-.63px) rotate(36deg)}53%{transform:translate(-1.43px,-.61px) rotate(-23deg)}73%{transform:translate(.36px,.12px) rotate(6deg)}",
  );
}
hinged("store", "check clock cog heart lock plus search star x", leaf, (d) => {
  const y = 5.3 + 0.42 * d;
  return [
    `M7.19 13.69H5.48Q3.28 13.69 3.28 11.49V${y + 1.31}`,
    `M1.91 ${y}V3.51Q1.91 2.07 3.35 2.07H12.65Q14.09 2.07 14.09 3.51V${y}q-2.03 2.69-4.06 0q-2.03 2.69-4.06 0q-2.03 2.69-4.06 0Z`,
    `M5.64 13.69V${10.77 - d * 0.64}h1.67`,
  ];
});
{
  const { move } = family("strawberry", "heart", {
    drawing:
      '<path d="M7.22 12.69L4.08 13.59Q1.64 14.19 2.18 11.53L3.37 6.31Q4.87 1.28 9.36 4.01L11.12 5.81Q11.77 6.68 11.64 7.21"/><path d="M9.99 4.65L13.42 1.53M9.99 1.51V4.65H14.11"/><path d="M5.81 7.16h.01M8.26 7.03h.01M5.24 10.11h.01"/>',
  });
  move(
    2,
    "18%{transform:rotate(-16deg) scale(.69)}39%{transform:rotate(17deg) scale(.88)}61%{transform:rotate(-11deg) scale(.81)}",
    9.99,
    4.65,
  );
  move(
    3,
    "19%{transform:translate(-.21px,.46px)}41%{transform:translate(.41px,-.36px)}67%{transform:scale(.71)}",
  );
}

// The tip and the wet end of the line use the same coordinates.
hinged(
  "stylus",
  "check x",
  [
    [0, 3.11, 11.66, 11.82, 2.95],
    [15, 1.84, 13.72, 9.43, 2.48],
    [31, 3.44, 13.72, 9.47, 2.57],
    [47, 5.43, 13.72, 8.45, 2.91],
    [61, 3.74, 10.69, 10.29, 2.83],
    [82, 2.66, 11.39, 10.91, 2.76],
    [100, 3.11, 11.66, 11.82, 2.95],
  ],
  (x, y, u, v) => {
    const dx = u - x,
      dy = v - y,
      len = Math.hypot(dx, dy),
      a = (-1.21 * dy) / len,
      b = (1.21 * dx) / len;
    const line = y === 13.72 ? x : 5.43;
    return [
      `M${x} ${y}L${x + 0.18 * dx - a} ${y + 0.18 * dy - b}L${u - a} ${v - b}A1.21 1.21 0 0 1 ${u + a} ${v + b}L${x + 0.18 * dx + a} ${y + 0.18 * dy + b}Z`,
      `M${u - 0.19 * dx - a} ${v - 0.19 * dy - b}L${u - 0.19 * dx + a} ${v - 0.19 * dy + b}`,
      `M1.84 13.72H${line}`,
    ];
  },
);
for (const mark of ["ai", "edit"]) {
  const { move } = score("subtitles-" + mark, 2570);
  for (const [j, i] of [4, 3, 2].entries())
    move(
      i,
      `${10 + j * 6}%,${47 + j * 6}%{transform:translateY(-2.71px) scaleX(.19);opacity:.12}${25 + j * 6}%,${63 + j * 6}%{transform:none;opacity:1}`,
    );
  move(
    5,
    mark === "ai"
      ? "16%{transform:rotate(-16deg) scale(.61)}39%{transform:rotate(121deg) scale(.94)}58%{transform:rotate(177deg) scale(.56)}79%{transform:rotate(371deg) scale(.84)}100%{transform:rotate(360deg)}"
      : "14%{transform:translate(-1.29px,-.14px) rotate(-14deg) scale(.72)}32%{transform:translate(.84px,-1.11px) rotate(8deg) scale(.84)}51%{transform:translate(-.42px,.19px) scale(.73)}76%{transform:translate(1.41px,-1.13px) scale(.83)}",
    19,
    19,
  );
}
{
  const { move } = family("subtitles", "off", { separateStrokes: true });
  for (let j = 0; j < 3; j++)
    move(
      j + 1,
      `${14 + j * 7}%,${51 + j * 7}%{transform:translateY(-2.17px) scaleX(.21)}${31 + j * 7}%,${68 + j * 7}%{transform:none}`,
    );
}
hinged("subway", "alert check clock", leaf, (d) => {
  const x = 7.99 + 1.41 * d;
  return [
    "M7.21 12.08H5.57Q2.91 12.08 2.91 9.42V4.51Q2.91 1.85 5.57 1.85H10.43Q13.09 1.85 13.09 4.51V7.21M5.57 12.08L3.64 14.33",
    `M2.91 6.81H13.09M${x} 1.85V6.81`,
    `M5.94 9.47h${1.04 - d * 0.56}`,
  ];
});
{
  const { move } = family("sun", "minus plus", {
    drawing: (body) =>
      '<g transform="translate(.36 .36) scale(.655)" stroke-width="1.85">' +
      body +
      "</g>",
  });
  move(
    [2, 3, 4, 5, 6, 7, 8, 9],
    "15%{transform:rotate(-14deg) scale(.84)}34%{transform:rotate(61deg) scale(1.02)}52%{transform:rotate(83deg) scale(.81)}74%{transform:rotate(152deg)}100%{transform:rotate(180deg)}",
    8,
    8,
  );
  move(1, "16%,55%{transform:scale(.52)}39%,78%{transform:scale(1.13)}");
}
{
  const { move } = family("sunflower", "heart", {
    drawing: (body) =>
      '<g transform="translate(.32 .32) scale(.69)">' +
      body.replace('stroke-width="2"', 'stroke-width="2.67"') +
      "</g>",
  });
  move(
    2,
    "16%{transform:rotate(-17deg) scale(.81)}38%{transform:rotate(94deg)}59%{transform:rotate(137deg) scale(.84)}79%{transform:rotate(229deg)}100%{transform:rotate(216deg)}",
    12,
    12,
  );
  move(1, "14%,54%{transform:scale(.63)}31%,72%{transform:scale(1.13)}");
}
{
  const { move } = family("sunglasses", "check heart", {
    drawing:
      '<path d="M1.73 6.14H7.13V8.19A2.7 2.7 0 0 1 1.73 8.19ZM9.49 6.14H14.21V7.23M7.13 7.38L9.49 6.14"/><path d="M1.73 6.14L3.67 2.27H5.29"/><path d="M14.21 6.14L12.27 2.27H10.65"/><path d="M3.96 7.96L4.97 8.77"/>',
  });
  move(
    2,
    "17%{transform:rotate(21deg)}37%{transform:rotate(-8deg)}61%{transform:rotate(11deg)}",
    1.73,
    6.14,
  );
  move(
    3,
    "23%{transform:rotate(-21deg)}43%{transform:rotate(8deg)}67%{transform:rotate(-11deg)}",
    14.21,
    6.14,
  );
  move(
    4,
    "13%,52%{transform:translateX(-.81px) scale(.49);opacity:.14}37%,71%{transform:translateX(.17px);opacity:1}",
  );
}
