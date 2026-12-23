import { family } from "./badges.mjs";
import { score, drawSlash } from "./score.mjs";
import { pin, atlas, dropPin } from "./waypoints.mjs";
import { hinged } from "./pockets.mjs";

for (const mark of "dollar down exclamation flame key minus pause pin plus question share spark up x".split(
  " ",
))
  pin(mark);
dropPin(
  family("map-pin", "heart lock search star", {
    drawing:
      '<g transform="translate(.5 .5) scale(.625)" stroke-width="2"><path d="M6.57 9.24A2.23 2.23 0 1 1 11.03 9.24A2.23 2.23 0 1 1 6.57 9.24Z"/><path d="M8.8 20.33L3.62 12.67A6.21 6.21 0 1 1 13.98 12.67Z"/></g>',
  }),
  true,
);
{
  const a = score("map-pin-off", 2470);
  a.move(
    1,
    "13%{transform:scale(1.07,.77)}31%{transform:translateY(-3.92px) rotate(-8deg) scale(.76)}45%{transform:scale(1.09,.73)}57%{transform:translateY(-1.16px) scale(.93)}68%{transform:none}",
    12,
    21.9,
  );
  a.ink(
    "M6.17 21.91H17.83",
    "19%,43%{opacity:0;transform:scaleX(.27)}29%,35%{opacity:1;transform:none}",
    12,
    21.91,
    1.65,
  );
  drawSlash(a, 2, 66, 24);
}
{
  const { move } = family("map-pinned", "check plus search star x", {
    drawing:
      '<path d="M6.32 10.86L3.43 8.03A4.09 4.09 0 1 1 9.21 8.03Z"/><circle cx="6.32" cy="5.14" r="1.18"/><path d="M7.21 13.92Q1.62 13.92 1.62 11.78Q1.62 11.31 2.53 10.93"/>',
  });
  move(
    [1, 2],
    "14%{transform:scale(1.06,.84)}32%{transform:translate(2.71px,-1.86px) rotate(12deg) scale(.72)}46%{transform:translate(.89px,-1.17px) rotate(-4deg) scale(.88)}57%{transform:scale(1.06,.75)}72%{transform:translateY(-.72px) scale(.88)}",
    6.32,
    10.86,
  );
  move(
    3,
    "23%,74%{transform:scale(.61)}49%{transform:scale(.8)}61%{transform:scale(1.11)}",
    6.32,
    11.78,
  );
}
family("map", "search star x");
for (const mark of ["plus", "question", "share", "spark", "up"]) atlas(mark);
{
  const { move, ink } = family("megaphone", "off", {
    drawing:
      '<path d="M5.14 6.25H3.24Q1.44 6.25 1.44 8Q1.44 9.75 3.24 9.75H5.14ZM3.19 9.75L4.42 13.79Q4.86 14.88 6.25 14.14L7.07 13.71L6.01 10.22"/><path d="M5.14 6.25L10.52 2.87V13.13L5.14 9.75"/>',
  });
  // Only the bell changes size. Its short edge stays seated on the driver.
  move(
    2,
    [
      [0, 10.52, 2.87],
      [12, 8.79, 3.86],
      [23, 10.72, 2.03],
      [34, 9.77, 3.28],
      [45, 8.84, 4.18],
      [58, 10.82, 1.91],
      [72, 9.73, 3.78],
      [100, 10.52, 2.87],
    ]
      .map(([at, x, y]) => `${at}%{d:path("M5.14 6.25L${x} ${y}V${16 - y}L5.14 9.75")}`)
      .join(""),
  );
  ink(
    "M12.67 5.45Q15.76 8 12.67 10.55",
    "11%,38%,48%,76%{opacity:0;transform:scale(.26)}23%,61%{opacity:1;transform:none}",
    13.44,
    8,
    1.11,
  );
}
{
  const { move, ink } = family("memory-card", "alert check lock plus x", {
    drawing:
      '<path d="M7.24 14.26H4.58Q2.31 14.26 2.31 11.99V4.01Q2.31 1.74 4.58 1.74H10.53Q12.34 1.74 12.34 3.55V5.72L13.78 7.16"/><path d="M5.09 4.34V7.32"/><path d="M7.48 4.34V7.32"/><path d="M9.87 4.34V7.32"/>',
  });
  for (const i of [0, 1, 2]) {
    const t = i * 6;
    move(
      2 + i,
      `${14 + t}%,${51 + t}%{transform:scaleY(.36)}${31 + t}%,${68 + t}%{transform:scaleY(1.11)}`,
      5,
      4.34,
    );
  }
  ink(
    "M4.86 11.27H7.09",
    "12%,46%,79%{opacity:0;transform:scaleX(.16)}32%,62%{opacity:1;transform:none}",
    4.86,
    11.27,
  );
}
// Pulse the banks in sequence, then retract the contact fingers.
hinged(
  "memory-stick",
  "alert check down plus",
  [
    [0, 0, 0, 0],
    [13, 0.58, 0, 0.21],
    [28, 1, 0.58, 0.39],
    [41, 0.26, 1, 0.82],
    [52, 0, 0.44, 1],
    [68, 0.68, 0, 0.34],
    [82, 0, 0.58, 0.15],
    [100, 0, 0, 0],
  ],
  (a, b, t) => [
    "M7.22 10.13H3.62Q1.58 10.13 1.58 8.09V5.12Q1.58 3.08 3.62 3.08H12.38Q14.42 3.08 14.42 5.12V7.23",
    `M4.32 5.47V${7.65 - a * 1.91}M6.76 5.47V${7.65 - b * 1.91}M9.2 5.47V${7.12 - a * 1.39}M11.64 5.47V${6.9 - b * 1.17}`,
    `M4.32 10.13V${13.5 - t * 2.54}M6.76 10.13V${13.5 - t * 2.54}`,
  ],
);
