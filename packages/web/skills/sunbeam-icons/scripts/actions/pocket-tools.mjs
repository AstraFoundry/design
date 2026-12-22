import { score, pose, trace, drawSlash } from "./score.mjs";
import { family } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { destination } from "./destinations.mjs";
family("package", "clock down heart lock minus plus right search sync up x");
{
  const { move, carry } = family("pager", "alert check off x", {
    drawing: (_, mark) =>
      `<path d="M7.21 13.4H4.44Q1.69 13.4 1.69 10.65V5.35Q1.69 2.6 4.44 2.6H11.56Q14.31 2.6 14.31 5.35V7.13${mark === "off" ? "V10.65Q14.31 13.4 11.56 13.4H7.21" : ""}"/><rect x="4.21" y="5.21" width="7.03" height="3.01" rx=".85"/><path d="M4.41 10.79h.07"/><path d="M6.78 10.79h.07"/>`,
  });
  carry(
    "12%,26%,49%,63%{transform:rotate(-5deg)}19%,33%,56%,70%{transform:rotate(5deg)}40%,80%{transform:none}",
    7.1,
    7.5,
  );
  move(2, "17%,54%{transform:scaleY(.48)}31%,69%{transform:none}");
  for (const i of [3, 4])
    move(
      i,
      `${7 * i}%,${37 + 7 * i}%{transform:scale(1.39)}${7 * i + 14}%,${51 + 7 * i}%{transform:scale(.51)}`,
    );
}
// The hip leads the step while the cuff swings in the opposite direction.
hinged(
  "pants",
  "check heart plus",
  [
    [0, 0, 0],
    [15, -1, 0.64],
    [34, 1.04, -1.47],
    [49, 0, 0],
    [69, -1.16, 1.27],
    [83, 0.53, -0.68],
    [100, 0, 0],
  ],
  (s, y) => [
    `M${3.71 + s} 2H${11.71 + s}V5L${11.32 + s * 0.7} 7.36M${8.74 + s * 0.25} 9.11L${7.17 + s * 0.51} 6.87L${5.38 - s * 0.57} ${13.91 + y * 0.64}h-2.84L${3.71 + s} 5V2M${3.71 + s} 5H${11.71 + s}`,
  ],
);
{
  const a = score("parking-off", 2390);
  drawSlash(a, 3, 56, 29);
  trace(a.move, 1, 18, 33);
  a.move(
    2,
    "14%{transform:scale(.86)}32%{transform:none}56%{transform:scale(.93)}",
    12,
    12,
  );
}
{
  const { move } = score("parking-pin", 2540);
  trace(move, 2, 16, 37);
  destination(move, "pin", 3);
}
{
  const { move } = family("passkey", "check plus x", {
    drawing:
      '<path d="M7.24 13.69H2.11Q2.11 9.58 5.47 9.58H6.54"/><circle cx="5.13" cy="4.51" r="2.36"/><path d="M11.096 6.824l2.82-2.82m-1.17 1.17l1.15 1.15"/><circle cx="10.24" cy="7.68" r="1.21"/>',
  });
  move(
    2,
    "17%{transform:translate(-.9px,.39px)}38%{transform:translate(.73px,-.31px)}56%{transform:translate(.48px,.67px)}77%{transform:none}",
  );
  move(
    [3, 4],
    "16%{transform:translate(-.79px,.21px) scale(.77)}35%{transform:translate(.61px,-.68px) scale(.91)}54%{transform:translate(.61px,-.68px) rotate(13deg) scale(.81)}70%{transform:translate(.61px,-.68px) scale(.91)}",
    10.24,
    7.68,
  );
}
{
  const { move } = family("passport", "check clock x", {
    drawing:
      '<path d="M7.15 14.27H4.79Q2.67 14.27 2.67 12.15V3.85Q2.67 1.73 4.79 1.73H11.21Q13.33 1.73 13.33 3.85V7.11"/><circle cx="7.49" cy="6.32" r="2.18"/><path d="M5.31 6.32h4.36"/><path d="M5.16 11.18H7.26"/>',
  });
  move(
    [2, 3],
    "14%{transform:translateY(-.84px) scale(.62)}31%{transform:translateY(.58px) scale(1.06,.86)}46%{transform:translateY(-.36px) scale(.81)}61%{transform:translateY(.14px)}",
    7.49,
    6.32,
  );
  trace(move, 4, 39, 28);
}
{
  const { move } = family("password", "lock x", {
    drawing:
      '<path d="M7.18 12.31H4.64Q1.54 12.31 1.54 9.21V6.79Q1.54 3.69 4.64 3.69H11.36Q14.46 3.69 14.46 6.79V7.25"/>' +
      [4, 6.42, 8.84]
        .map(
          (x) =>
            `<circle cx="${x}" cy="7.72" r=".77" stroke="none" fill="currentColor"/>`,
        )
        .join("") +
      '<path d="M11.26 6.17v1.31"/>',
  });
  for (let j = 0; j < 3; j++)
    move(
      j + 2,
      `13%,${25 + j * 17}%{transform:scale(.09);opacity:0}${36 + j * 17}%{transform:scale(1.18);opacity:1}${45 + j * 17}%{transform:none}`,
    );
  move(
    5,
    "16%,25%{transform:translate(-7.26px,.87px)}35%,42%{transform:translate(-4.84px,.87px)}52%,59%{transform:translate(-2.42px,.87px)}69%,78%{transform:none}87%{opacity:0}",
  );
}
{
  const { move } = family("paw", "heart", {
    drawing:
      [
        [2.61, 7.23],
        [5.49, 3.55],
        [9.49, 2.98],
        [13.09, 5.77],
      ]
        .map(
          ([x, y]) =>
            `<circle cx="${x}" cy="${y}" r="1.43" stroke="none" fill="currentColor"/>`,
        )
        .join("") +
      '<path d="M7.15 13.66H4.69Q1.62 13.66 4.16 10.61L6.34 8.01Q7.61 6.37 9.43 8.21"/>',
  });
  for (let i = 0; i < 4; i++)
    move(
      i + 1,
      `${10 + i * 6}%{transform:translateY(-.71px) scale(.41)}${27 + i * 6}%{transform:translateY(.61px) scale(1.13,.84)}${43 + i * 6}%{transform:none}${60 + i * 5}%{transform:translateY(-.58px) scale(.69)}`,
    );
  move(
    5,
    "17%{transform:scale(.48)}37%{transform:scale(1.07,.81)}53%{transform:none}71%{transform:scale(.71)}",
  );
}
{
  const { move, ink } = family("pda", "check lock sync x", {
    drawing:
      '<path d="M7.23 14.39H4.42Q2.72 14.39 2.72 12.69V3.31Q2.72 1.61 4.42 1.61H11.58Q13.28 1.61 13.28 3.31V7.24"/><path d="M8.17 8.97H5.27V4.11H10.73V7.68"/><path d="M5.62 11.6H7.22"/>',
  });
  move(3, "13%,54%{transform:translateY(.72px) scaleX(.58)}28%,71%{transform:none}");
  move(
    2,
    "13%{transform:scaleY(.16)}31%{transform:none}67%{transform:scaleY(.71)}86%{transform:none}",
  );
  ink(
    "M6.64 6.52H9.34",
    "20%,68%{opacity:0;transform:scaleX(.19)}35%,52%{opacity:1;transform:none}",
    6.64,
    6.52,
  );
}
{
  const a = score("pen-off", 2640);
  drawSlash(a, 4, 64, 23);
  a.move(
    [1, 2, 3],
    "17%{transform:translate(-3px,-3px) rotate(-9deg) scale(.7)}31%{transform:translate(-3px,-.34px) rotate(-6deg) scale(.76)}49%{transform:translate(3px,-.34px) rotate(7deg) scale(.76)}61%{transform:translate(3px,-3px) rotate(9deg) scale(.7)}",
    12,
    21.815,
  );
  a.ink(
    "M9 21.475H15",
    "28%,68%{opacity:0;transform:scaleX(0)}31%{opacity:1;transform:scaleX(0)}49%,57%{opacity:1;transform:none}",
    9,
    21.475,
    2,
  );
}
hinged(
  "pencil-case",
  "check plus",
  [
    [0, 7.91, 0],
    [12, 8.28, 0.28],
    [35, 4.18, 1.67],
    [49, 4.61, 1.31],
    [72, 8.37, 0.06],
    [87, 7.49, 0.1],
    [100, 7.91, 0],
  ],
  (x, h) => [
    "M7.23 12.34H5.83Q1.67 12.34 1.67 8.18Q1.67 4.02 5.83 4.02H10.17Q13.51 4.02 14.17 7.33",
    `M1.67 8.18H${x}Q${(x + 14.17) / 2} ${7.76 - h * 1.68} 14.17 7.33M${x} 8.18l-1.02 1.55`,
  ],
);
// Keep both corners of the sharpened end inside the notch, even at full reach.
hinged(
  "pencil",
  "check lock off plus",
  [
    [0, 1.98, 12.41],
    [14, 1.74, 10.84, 1.98, 12.41],
    [26, 1.98, 12.41],
    [43, 3.07, 11.16],
    [51, 3.41, 11.59],
    [69, 4.81, 10.39],
    [81, 3.55, 9.86, 4.81, 10.39],
    [100, 1.98, 12.41],
  ],
  (x, y, end = x, height = y) => [
    `M${x} ${y}l.49-2.48l4.92-4.92q.995-.995 1.99 0q.995.995 0 1.99l-4.92 4.92ZM${x + 4.17} ${y - 6.16}l1.99 1.99`,
    `M1.98 12.41L${end} ${height}`,
  ],
);
{
  const { move } = pose(
    "package-pin",
    2620,
    [
      [0, 7.5],
      [14, 8.11],
      [36, 6.02],
      [49, 6.38],
      [63, 7.99],
      [81, 7.07],
      [100, 7.5],
    ],
    (y) => [
      `M12.539 20.697L12 21L4 16.5V${y}L12 ${y - 4.5}L20 ${y}V11.072`,
      `M12 ${y + 4.5}L20 ${y}`,
      `M12 ${y + 4.5}V21`,
      `M12 ${y + 4.5}L4 ${y}`,
      `M16 ${y - 2.25}L8 ${y + 2.25}`,
    ],
  );
  destination(move, "pin", 6);
}
{
  const { move } = score("password-check", 2380);
  for (let j = 0; j < 3; j++)
    move(
      j + 1,
      `13%,${19 + j * 15}%{transform:scale(.12);opacity:0}${30 + j * 15}%{transform:scale(1.28);opacity:1}${39 + j * 15}%{transform:none}`,
    );
}
