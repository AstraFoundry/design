import { family } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { score, pose, trace } from "./score.mjs";
import { destination } from "./destinations.mjs";

family("printer-3d", "clock cog x");
// Two opposed paper feeds advance by the same amount, then pause at the rollers.
const feed = [
  [0, 0],
  [16, 0.9],
  [32, 0.63],
  [44, 0.67],
  [66, 0.05],
  [79, 0.3],
  [100, 0],
];
for (const mark of ["check", "x"]) {
  pose("printer-" + mark, 2620, feed, (h) => [
    `M7 9V${4 + 3.81 * h}Q7 ${3 + 3.81 * h} 8 ${3 + 3.81 * h}H16Q17 ${3 + 3.81 * h} 17 ${4 + 3.81 * h}V9`,
    `M11.84 15H7V${20 - 2.83 * h}Q7 ${21 - 2.83 * h} 8 ${21 - 2.83 * h}H11.84`,
  ]);
}
{
  const { move } = family("printer", "alert clock cog off", {
    drawing: (_, mark) => {
      const whole = mark === "off";
      return `<path d="M4.47 6.16V2.62Q4.47 1.68 5.41 1.68H10.59Q11.53 1.68 11.53 2.62V6.16"/><path d="M7.31 9.43H4.47V13.29Q4.47 14.23 5.41 14.23H7.31${whole ? "H10.59Q11.53 14.23 11.53 13.29V9.43H7.31" : ""}"/><path d="M4.47 11.86Q1.61 11.86 1.61 9.01Q1.61 6.16 4.47 6.16H11.53Q13.71 6.16 14.31 7.18${whole ? "Q14.92 11.86 11.53 11.86" : ""}"/>`;
    },
  });
  for (const [i, y] of [
    [1, 6.16],
    [2, 9.43],
  ])
    move(
      i,
      feed
        .map(([t, h]) => `${t}%{transform:scaleY(${1 - h * (i === 1 ? 0.66 : 0.48)})}`)
        .join(""),
      8,
      y,
    );
}
// Derive the projected faces from one movable ridge and a fixed height.
{
  const { move } = pose(
    "prism-plus",
    2690,
    [
      [0, 9.51, 8.31],
      [17, 10.54, 7.51],
      [36, 5.38, 7.83],
      [51, 7.72, 8.24],
      [74, 10.93, 7.68],
      [86, 8.94, 8.13],
      [100, 9.51, 8.31],
    ],
    (x, h) => [
      `M${x} ${h}V${h + 11.12}`,
      `M${x} ${h + 11.12}L2.62 14.24V3.12H15.57V14.24Z`,
      `M2.62 3.12L${x} ${h}L15.57 3.12`,
    ],
  );
  destination(move, "plus", 4);
}
{
  const { move } = family("projector", "check cog plus x", {
    drawing:
      '<path d="M7.24 13.59H3.91Q1.61 13.59 1.61 11.29V9.83Q1.61 7.51 3.91 7.51H4.86M9.02 7.51L14.03 7.16"/><circle cx="6.94" cy="7.51" r="2.08"/><path d="M4.14 4.04L2.86 2.76"/><path d="M6.94 3.06V1.53"/><path d="M9.74 4.04L11.02 2.76"/>',
  });
  move(2, "11%,42%{transform:scale(1,.69)}28%,61%{transform:none}", 6.94, 7.51);
  for (let i = 0; i < 3; i++)
    move(
      3 + i,
      `${15 + i * 4}%,${49 + i * 4}%{transform:scale(.49);opacity:.26}${29 + i * 4}%,${64 + i * 4}%{transform:none;opacity:1}`,
    );
}
hinged(
  "projector-screen",
  "check x",
  [
    [0, 10.82],
    [14, 8.97],
    [34, 5.12],
    [46, 6.01],
    [68, 11.21],
    [81, 10.04],
    [100, 10.82],
  ],
  (h) => [
    "M1.51 2.58H14.49",
    `M2.72 2.58V${h - 1.21}Q2.72 ${h} 3.93 ${h}H7.32M13.28 2.58V${Math.min(h, 7.26)}`,
    `M6.09 ${h}v2.94m-.97 0h1.94`,
  ],
);
hinged(
  "pudding",
  "heart",
  [
    [0, 0, 0],
    [13, -1.21, 0.83],
    [32, 1.67, -0.76],
    [46, -0.82, 0.49],
    [63, 1.01, -0.39],
    [78, -0.36, 0.17],
    [100, 0, 0],
  ],
  (s, y) => [
    "M1.67 13.91H7.14",
    `M7.36 11.31H1.96L${4.36 + s} ${3.57 + y}Q${7.58 + s} ${1.31 + y} ${10.8 + s} ${3.57 + y}L${11.91 + s * 0.43} 7.16`,
    `M${3.64 + s * 0.7} ${5.892 + y * 0.7}Q${7.58 + s * 0.7} ${8.24 + y} ${11.355 + s * 0.715} ${5.365 + y * 0.5}`,
  ],
);
{
  const { move, dot } = family("pump-bottle", "check plus", {
    drawing:
      '<path d="M7.29 14.31H4.91V7.85Q4.91 5.71 7.05 5.71H11.38Q13.28 5.71 13.28 7.23"/><path d="M9.16 5.71V1.84"/><path d="M12.29 1.84H4.64Q2.38 1.84 2.38 4.04"/><path d="M7.29 8.58H8.55"/>',
  });
  move(2, "16%,53%{transform:scaleY(.6)}34%,69%{transform:none}", 9.16, 5.71);
  move(3, "16%,53%{transform:translateY(1.548px)}34%,69%{transform:none}");
  dot(
    2.38,
    6.21,
    0.74,
    "13%,50%{opacity:0;transform:scale(.28)}21%,58%{opacity:1;transform:translateY(.57px)}37%,74%{opacity:0;transform:translateY(6px) scale(.69)}",
  );
}

{
  const { move, ink } = family("puzzle", "check cog minus plus search x", {
    drawing:
      '<path d="M6.57 13.98H4.49Q2.52 13.98 2.52 12.01V10.93A1.84 1.84 0 1 0 2.52 7.67V6.47Q2.52 4.65 4.34 4.65H5.41A1.92 1.92 0 1 1 8.61 4.65H10.41Q12.41 4.65 12.41 6.65V7.19"/>',
  });
  move(
    1,
    "14%{transform:translate(.64px,-.73px) rotate(4deg) scale(.77)}35%{transform:translate(-.09px,-.44px) rotate(-5deg) scale(.82)}47%,66%{transform:translate(.65px,-.66px) scale(.82)}80%{transform:translate(-.39px,.03px) scale(.94)}",
    6.49,
    7.76,
  );
  ink(
    "M1.59 7.03H3.885A1.509 1.509 0 1 1 3.885 9.703H1.59",
    "26%,41%,79%{opacity:0;transform:translateX(-.76px) scale(.68)}48%,66%{opacity:1;transform:none}",
    3.885,
    8.366,
  );
}
{
  const { move } = family("rabbit", "heart", {
    drawing:
      '<path d="M7.29 14.29Q2.71 14.29 2.71 10.93Q2.71 7.52 7.43 7.52Q9.11 7.52 9.54 7.83"/><path d="M5.19 7.85Q.91 2.21 3.34 1.68Q5.67 1.19 6.17 7.6Z"/><path d="M8.26 7.56Q9.02 1.12 11.56 1.71Q13.83 2.22 9.54 7.83Z"/><path d="M5.43 10.71h.12"/>',
  });
  move(
    2,
    "14%{transform:rotate(-23deg) scale(.74)}31%{transform:rotate(8deg)}43%{transform:rotate(-11deg) scale(.92)}71%{transform:rotate(-7deg)}",
    5.19,
    7.85,
  );
  move(
    3,
    "24%{transform:rotate(27deg) scale(.81)}43%{transform:rotate(-7deg)}58%{transform:rotate(14deg) scale(.82)}76%{transform:none}",
    9.54,
    7.83,
  );
  move(4, "26%,57%{transform:scale(.86,.22)}39%,66%{transform:none}");
}
{
  const { move, dot } = family("radar", "off");
  move(
    2,
    "14%{transform:rotate(-19deg)}42%{transform:rotate(145deg)}64%{transform:rotate(252deg)}86%,100%{transform:rotate(360deg)}",
    12,
    12,
  );
  move(1, "22%,64%{transform:scale(.68)}41%,84%{transform:scale(1.24)}", 12, 12);
  dot(
    12.46,
    8.91,
    0.86,
    "24%,62%{opacity:0;transform:scale(.31)}32%,41%{opacity:1;transform:none}",
  );
}
{
  const { move } = family("radio", "off", { separateStrokes: true });
  move(
    4,
    "19%{transform:rotate(9deg) scaleX(.69)}42%{transform:rotate(-15deg) scale(.61)}61%{transform:rotate(11deg) scale(.87)}78%{transform:none}",
    6,
    7,
  );
  move(1, "15%,42%,69%{transform:scale(.69)}26%,54%,82%{transform:scale(1.19)}");
  for (let i = 0; i < 2; i++)
    move(
      2 + i,
      `${18 + i * 8}%,${45 + i * 8}%{transform:scaleX(.27)}${32 + i * 8}%,${59 + i * 8}%{transform:scaleX(1.23)}`,
    );
}
{
  const { move } = family("radio-tower", "off");
  for (let j = 0; j < 2; j++)
    move(
      j + 1,
      `${14 + 9 * j}%,${45 + 9 * j}%{transform:scale(.77);opacity:.36}${31 + 9 * j}%,${62 + 9 * j}%{transform:none;opacity:1}`,
      12,
      8.5,
    );
  move(4, "15%,49%{transform:scale(1.31)}28%,62%{transform:scale(.51)}");
}
hinged(
  "receipt",
  "alert check clock down plus right search sparkle x",
  [
    [0, 14.14, 4.37, 2.18],
    [15, 10.43, 0.22, 0.09],
    [29, 11.21, 4.37, 0.09],
    [46, 12.83, 6.31, 1.71],
    [64, 14.35, 4.91, 2.71],
    [81, 13.56, 5.59, 1.67],
    [100, 14.14, 4.37, 2.18],
  ],
  (h, a, b) => [
    `M7.31 ${h}L5.81 ${h - 1.09}L4.31 ${h}L2.81 ${h - 1.09}V3.43Q2.81 1.71 4.53 1.71H11.47Q13.19 1.71 13.19 3.43V7.24`,
    `M5.31 4.69h${a * 0.81}M5.31 7.68h${b}`,
  ],
);
{
  const { move } = pose(
    "rectangular-prism-plus",
    2660,
    [
      [0, 8.09, 6.02],
      [14, 7.14, 5.41],
      [35, 11.51, 4.13],
      [52, 9.01, 5.63],
      [71, 5.94, 5.17],
      [85, 8.43, 6.31],
      [100, 8.09, 6.02],
    ],
    (x, h) => {
      const y = 3.41 + h,
        z = y + 2.81;
      return [
        `M18.39 6.22L${21 - x} 3.41L2.61 ${y}V${y + 5.21}L${x} ${z + 5.21}L18.39 11.43Z`,
        `M${x} ${z + 5.21}V${z}`,
        `M${x} ${z}L18.39 6.22`,
        `M2.61 ${y}L${x} ${z}`,
      ];
    },
  );
  destination(move, "plus", 5);
}
{
  const { move } = score("refresh-alert", 2520);
  move(
    [1, 2],
    "14%{transform:rotate(-17deg) scale(.98)}46%{transform:rotate(-198deg)}63%{transform:rotate(-245deg) scale(.98)}84%{transform:rotate(-371deg)}100%{transform:rotate(-360deg)}",
    12,
    12,
  );
  move(3, "17%,54%{transform:scaleY(.31)}35%,72%{transform:scaleY(1.09)}");
  move(4, "26%,59%{transform:translateY(-1px) scale(.71)}44%,79%{transform:scale(1.36)}");
}
{
  const { move, ink } = family("remote", "check cog", {
    drawing:
      '<path d="M7.19 14.41Q3.84 14.41 3.84 11.06V6.97Q3.84 3.49 7.32 3.49Q10.8 3.49 10.8 6.97V7.39"/><path d="M4.01 7.19H10.73"/><circle cx="6.72" cy="10.31" r=".93" stroke="none" fill="currentColor"/>',
  });
  move(3, "12%,46%{transform:translateY(.76px) scale(.53)}28%,62%{transform:none}");
  ink(
    "M5.21 1.66Q7.32 .84 9.43 1.66",
    "9%,42%,78%{opacity:0;transform:translateY(.48px) scale(.23)}21%,56%{opacity:1;transform:none}",
    7.32,
    1.66,
  );
}
