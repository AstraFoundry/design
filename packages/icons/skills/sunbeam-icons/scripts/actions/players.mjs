import { family } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { score, trace } from "./score.mjs";
family("plane-takeoff", "clock");
family("plane", "x");
// Place the roots of both leaves on the stem as it bends toward the light.
hinged(
  "plant",
  "check heart plus",
  [
    [0, 6.67, 4.66, 1],
    [13, 5.91, 5.39, 0.61],
    [34, 7.91, 4.24, 0.93],
    [48, 7.28, 4.69, 0.84],
    [66, 6.53, 4.42, 1.04],
    [85, 6.98, 4.54, 0.92],
    [100, 6.67, 4.66, 1],
  ],
  (x, y, w) => [
    "M7.19 14.24H4.47Q3.11 14.24 2.87 12.88L2.41 10.21H7.59",
    `M6.67 10.21L${x} ${y + 1.73}V${y}`,
    `M${x} ${y}q.21 -2.56 ${5.46 * w} -2.56q-.29 3.81 ${-5.46 * w} 2.56Z`,
    `M${x} ${y + 1.73}q-.21 -2.56 ${-4.61 * w} -2.56q.29 3.81 ${4.61 * w} 2.56Z`,
  ],
);
{
  const { move } = family("plasma-ball", "bolt", {
    drawing:
      '<path d="M6.74 12.05A5.14 5.14 0 1 1 11.88 6.91"/><path d="M3.37 14.42H7.16"/><path d="M3.105 3.275L6.74 6.91L10.375 3.275M6.74 6.91L4.57 11.57"/>',
  });
  move(
    3,
    "12%{transform:rotate(12deg)}25%{transform:rotate(-31deg)}39%{transform:rotate(-13deg)}52%{transform:rotate(12deg)}68%{transform:rotate(-20deg)}85%{transform:rotate(-5deg)}",
    6.74,
    6.91,
  );
}
{
  const { move, carry } = score("play-card-star", 2600);
  carry(
    "13%{transform:rotate(-9deg) scale(.88)}31%{transform:rotate(8deg) scale(.36,.94)}50%{transform:rotate(9deg) scale(.91)}67%{transform:rotate(-5deg) scale(.94)}",
    12,
    12,
  );
  move(
    4,
    "26%{transform:scale(.41) rotate(-44deg)}58%{transform:scale(1.18) rotate(161deg)}78%{transform:scale(.79) rotate(241deg)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
  move([2, 3], "29%{transform:scale(.36)}49%{transform:scale(1.21)}74%{transform:none}");
}
{
  const { move } = score("play-circle", 2440);
  move(
    1,
    "14%{transform:translateX(-.88px) scale(.78)}34%{transform:translateX(1.37px) scale(.94)}52%{transform:translateX(-.71px) scale(.72)}72%{transform:translateX(.86px) scale(.98)}",
    12,
    12,
  );
  move(
    2,
    "0%,100%{stroke-dasharray:1 1;stroke-dashoffset:0}19%{stroke-dasharray:1 1;stroke-dashoffset:.66}72%{stroke-dasharray:1 1;stroke-dashoffset:0}",
  );
}
{
  const { move } = score("play-pause", 2420);
  move(
    1,
    "16%{transform:translateX(.86px) scale(.91)}32%{transform:translateX(2.48px) scale(.71)}48%{transform:translateX(-.47px) scale(.92)}66%{transform:translateX(1.27px) scale(.8)}",
  );
  for (let j = 0; j < 2; j++)
    move(
      2 + j,
      `${14 + j * 9}%,${47 + j * 9}%{transform:scaleY(.26)}${31 + j * 9}%,${65 + j * 9}%{transform:none}`,
    );
}
{
  const { move } = family(
    "playlist",
    "check clock down heart lock minus plus search sparkle star up x",
    {
      drawing:
        '<path d="M1.64 4.12H7.41"/><path d="M1.64 8.06H5.97"/><path d="M1.64 12.01H5.61"/><path d="M11.26 6.32V1.84L14.19 3.51"/><ellipse cx="9.89" cy="6.32" rx="1.37" ry="1.11"/>',
    },
  );
  for (let j = 0; j < 3; j++)
    move(
      j + 1,
      `${12 + 6 * j}%{transform:scaleX(.43)}${28 + 6 * j}%{transform:scaleX(1.04)}${46 + 6 * j}%{transform:scaleX(.62)}${66 + 6 * j}%{transform:none}`,
      1.64,
      8,
    );
  move(
    [4, 5],
    "13%{transform:translateX(-.61px) rotate(9deg) scale(.81)}32%{transform:translateX(-.83px) rotate(-14deg) scale(.83)}48%{transform:rotate(11deg) scale(.88)}69%{transform:translateX(-.38px) rotate(-11deg) scale(.92)}",
    11.26,
    6.32,
  );
}
{
  const { move } = family("plug", "alert bolt check off x", {
    drawing: (_, mark) =>
      `<path d="M3.7 1.73V5.91M8.89 1.73V5.91"/><path d="M6.29 14.27V11.02Q1.64 11.02 1.64 5.91H10.94${mark === "off" ? "Q10.94 11.02 6.29 11.02" : "V7.26"}"/>`,
  });
  move(1, "15%,54%{transform:scaleY(.24)}32%,72%{transform:none}", 6.29, 5.91);
}
{
  const { move } = score("plug-zap", 2420);
  move(1, "17%,56%{transform:scaleY(.29)}34%,72%{transform:none}", 12, 9);
  trace(move, 3, 29, 28);
}
{
  const { move } = family("podcast", "check down plus", {
    drawing:
      '<path d="M3.38 10.82A6.12 6.12 0 1 1 13.91 7.19"/><path d="M5.6 8.72A3.11 3.11 0 1 1 10.77 7.19"/><circle cx="7.55" cy="6.67" r="1.01" fill="currentColor" stroke="none"/><path d="M7.24 9.76V14.24"/>',
  });
  for (let i = 0; i < 3; i++)
    move(
      3 - i,
      `${8 + 7 * i}%,${42 + 7 * i}%{transform:scale(.82);opacity:.51}${23 + 7 * i}%,${57 + 7 * i}%{transform:none;opacity:1}`,
      7.55,
      6.67,
    );
}

// Feed the paper from the slot. The crease never crosses the keypad.
hinged(
  "pos-terminal",
  "check clock sync x",
  [
    [0, 1.81, 0],
    [14, 4.42, 0.16],
    [33, 3.41, -0.09],
    [48, 3.81, 0.12],
    [69, 1.59, -0.16],
    [85, 2.14, 0.12],
    [100, 1.81, 0],
  ],
  (y, s) => [
    `M5.24 7.51V${y}L6.61 ${y + 0.38 + s}L8 ${y}L9.39 ${y + 0.38 - s}L10.76 ${y}V7.51Z`,
    "M7.22 14.24H4.01Q2.07 14.24 2.07 12.3V7.22Q2.07 5.28 4.01 5.28H5.24M10.76 5.28H11.99Q13.93 5.28 13.93 7.22M4.31 7.51H10.89",
    `M4.63 10.72h${0.19 + 4 * Math.abs(s)}M7.17 10.72h.09`,
  ],
);
{
  const { move } = family("power-bank", "alert check clock", {
    drawing:
      '<path d="M7.24 14.17H5.28Q2.73 14.17 2.73 11.62V4.38Q2.73 1.83 5.28 1.83H10.72Q13.27 1.83 13.27 4.38V7.22"/><path d="M8.42 6.53L6.01 9.24H8.11L6.37 11.49"/><path d="M5.41 4.18h.18"/><path d="M7.91 4.18h.18"/><path d="M10.41 4.18h.18"/>',
  });
  trace(move, 2, 17, 31);
  for (let i = 0; i < 3; i++)
    move(
      3 + i,
      `17%,${34 + i * 10}%{transform:scale(.31);opacity:.24}${48 + i * 10}%{transform:scale(1.42);opacity:1}${64 + i * 10}%{transform:none}`,
    );
}
{
  const { move } = family("power", "clock", {
    drawing:
      '<path d="M7.19 14.21A6.03 6.03 0 0 1 4.37 3.39"/><path d="M11.39 3.39Q13.61 4.41 14.12 7.21"/><path d="M7.92 1.62V7.34"/>',
  });
  move(
    3,
    "17%{transform:translateY(1.72px) scaleY(.51)}35%{transform:translateY(-.43px) scaleY(.91)}53%{transform:translateY(.96px) scaleY(.68)}77%{transform:none}",
  );
  move(
    1,
    "0%,100%{stroke-dasharray:1 1;stroke-dashoffset:0}23%{stroke-dasharray:1 1;stroke-dashoffset:-.68}66%{stroke-dasharray:1 1;stroke-dashoffset:0}",
  );
  trace(move, 2, 29, 24);
}
{
  const { move } = family("presentation", "check plus search", {
    drawing:
      '<path d="M1.58 1.89H14.42M2.69 1.89V8.88Q2.69 10.37 4.18 10.37H7.57M13.31 1.89V7.19M6.72 10.37L4.39 14.16"/><path d="M4.96 7.48L6.69 5.34L8.21 6.92L10.89 4.29"/>',
  });
  trace(move, 2, 18, 55);
}
// The extruder follows the exposed end of each layer and steps up
// before the return pass. Both rails end at the traveling head.
hinged(
  "printer-3d",
  "check",
  [
    [0, 6.94, 8.51],
    [16, 4.47, 8.51],
    [37, 7.21, 8.51],
    [49, 7.21, 7.01],
    [69, 4.46, 7.01],
    [82, 4.46, 8.51],
    [100, 6.94, 8.51],
  ],
  (x, y) => [
    "M7.24 14.19H1.71V3.66Q1.71 1.75 3.62 1.75H12.38Q14.29 1.75 14.29 3.66V7.21",
    `M1.71 ${y - 1.89}H${x - 1.16}M${x + 1.16} ${y - 1.89}H14.29`,
    `M${x} ${y}l-1.16-1.16v-1.46h2.32v1.46Z`,
    `M4.22 11.96H7.13M4.22 10.01H${x}`,
  ],
);
