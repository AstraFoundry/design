import { family } from "./badges.mjs";
import { score, pose, trace } from "./score.mjs";
import { hinged } from "./pockets.mjs";
import { destination } from "./destinations.mjs";

family("newspaper", "star sync x");
// Each wave travels outward after the preceding crest.
{
  const { move } = family("nfc", "alert check lock x", {
    drawing:
      '<path d="M1.59 8.34Q2.44 10.36 1.59 12.38"/><path d="M3.62 5.83Q6.05 9.48 4.14 13.32"/><path d="M6.38 3.68Q8.34 6.22 7.36 10.21"/><path d="M9.42 1.85Q11.51 4.02 11.37 7.21"/>',
  });
  for (let j = 0; j < 4; j++) {
    const t = j * 6;
    move(
      j + 1,
      `${8 + t}%,${47 + t}%{opacity:.47;transform:translateX(-.29px) scale(.68)}${22 + t}%,${61 + t}%{opacity:1;transform:translateX(.49px) scale(.89)}${36 + t}%,${74 + t}%{opacity:.81;transform:none}`,
    );
  }
}
// Both chopsticks lift with the same pinch point on the hanging strands.
hinged(
  "noodles",
  "clock heart",
  [
    [0, 6.74, 0],
    [13, 6.99, -0.27],
    [35, 4.59, 0.76],
    [48, 5.12, -0.43],
    [64, 4.39, 0.24],
    [81, 6.91, -0.46],
    [100, 6.74, 0],
  ],
  (y, s) => [
    "M7.24 14.33H4.41Q1.72 12.61 1.72 9.7H7.43",
    `M2.38 ${y + 0.39}L13.73 ${y + 0.19}M2.38 ${y - 1.37}L13.73 ${y - 2.76}`,
    `M4.71 ${y + 0.35}Q${4.71 + s} ${(y + 9.7) / 2} 4.71 9.7M6.99 ${y + 0.31}Q${6.99 + s} ${(y + 9.7) / 2} 6.99 9.7`,
  ],
);
const spine =
  "M7.26 14.18H6.47Q3.94 14.18 3.94 11.65V4.35Q3.94 1.82 6.47 1.82H11.53Q14.06 1.82 14.06 4.35V7.21M1.56 5.01H3.94M1.56 8.08H3.94M1.56 11.15H3.94";
{
  const { move } = family(
    "notebook",
    "check clock heart lock plus search sparkle star x",
    {
      drawing: `<path d="${spine}"/><path d="M6.49 5.03H11.16"/><path d="M6.49 7.87H8.81"/>`,
    },
  );
  trace(move, 2, 22, 26);
  trace(move, 3, 54, 21);
}
// Keep the tip on the line while the writer slows between words.
hinged(
  "notebook-pen",
  "check lock plus sparkle",
  [
    [0, 7.02],
    [16, 6.69],
    [30, 6.69],
    [49, 8.56],
    [58, 8.78],
    [74, 9.46],
    [86, 8.91],
    [100, 7.02],
  ],
  (x) => [
    spine,
    `M6.53 7.68H${x}`,
    `M${x} 7.68l.31 -1.25l1.59 -1.59q.68 -.68 1.17 -.19q.49 .49 -.19 1.17l-1.59 1.59Z`,
  ],
);
{
  const { move } = family(
    "notepad",
    "alert check clock heart lock minus plus search sparkle star sync x",
    {
      drawing:
        '<path d="M7.23 14.32H4.63Q2 14.32 2 11.69V6.43Q2 3.8 4.63 3.8H11.37Q14 3.8 14 6.43V7.22"/><path d="M4.8 1.53V3.8"/><path d="M8 1.53V3.8"/><path d="M11.2 1.53V3.8"/><path d="M4.81 6.91H9.11"/><path d="M4.81 9.79H7.38"/>',
    },
  );
  for (const i of [0, 1, 2])
    move(
      i + 2,
      `${13 + 6 * i}%{transform:scaleY(.27)}${31 + 6 * i}%{transform:scaleY(1.16)}${51 + 6 * i}%{transform:none}`,
      8,
      3.8,
    );
  trace(move, 5, 32, 21);
  trace(move, 6, 54, 23);
}
{
  const { move } = score("notes-ai", 2520);
  for (const i of [0, 1, 2])
    move(
      i + 2,
      `${14 + 7 * i}%{transform:scaleX(.26)}${34 + 7 * i}%{transform:scaleX(${i === 2 ? 1.62 : 1.09})}${59 + 7 * i}%{transform:none}`,
      9,
      12,
    );
  trace(move, 5, 29, 24);
  trace(move, 6, 54, 12);
  trace(move, 7, 69, 16);
}
{
  const { move } = score("octagon-plus", 2380);
  move(
    1,
    "14%{transform:rotate(-14deg) scale(.86)}33%{transform:rotate(54deg)}51%{transform:rotate(37deg) scale(.92)}78%{transform:rotate(106deg)}100%{transform:rotate(90deg)}",
    12,
    12,
  );
  trace(move, 2, 26, 24);
  trace(move, 3, 51, 22);
}
// Both equatorial edges and the vertical ridge share one moving
// point. Swing it across the face, keeping the poles on the axis.
{
  const { move } = pose(
    "octahedron-plus",
    2640,
    [
      [0, 8, 10, 12.86],
      [14, 7.7, 8.07, 12.31],
      [34, 5.68, 13.59, 11.16],
      [52, 7.93, 11.11, 12.72],
      [71, 5.98, 6.23, 11.09],
      [86, 7.59, 8.24, 12.41],
      [100, 8, 10, 12.86],
    ],
    (w, x, y) => [
      `M10 2.3L${10 + w} 10L10 17.7L${10 - w} 10Z`,
      `M${10 - w} 10L${x} ${y}L${10 + w} 10`,
      `M10 2.3L${x} ${y}L10 17.7`,
    ],
  );
  destination(move, "plus", 4);
}
{
  const { move, ink } = family("ointment", "plus", {
    drawing:
      '<path d="M7.24 12.76L1.59 13.42V3.32L10.41 4.38V7.72M3.92 3.6V13.15"/><path d="M10.41 5.09H13.84V7.08H10.41"/>',
  });
  move(
    2,
    "17%{transform:translate(.81px,-2.96px) scale(.88)}42%{transform:translate(-.68px,-3.43px) scale(.76)}68%{transform:translate(.74px,-3.01px) scale(.87)}83%{transform:none}",
  );
  ink(
    "M10.41 6.05h3.01",
    "19%,65%{opacity:0;transform:scaleX(.27)}33%,52%{opacity:1;transform:none}",
    10.41,
    6.05,
    1.17,
  );
}
{
  const { move, ink } = family("oven", "check clock", {
    drawing:
      '<path d="M7.24 14.12H4.38Q1.68 14.12 1.68 11.42V4.58Q1.68 1.88 4.38 1.88H11.62Q14.32 1.88 14.32 4.58V7.23M4.57 4.51H11.43"/><path d="M7.72 7.21H5.19Q4.28 7.21 4.28 8.12V10.5Q4.28 11.41 5.19 11.41H7.24"/>',
  });
  move(
    2,
    "16%{transform:scaleY(.67)}34%,61%{transform:scaleY(.43)}77%{transform:scaleY(1.02)}",
    4.28,
    11.41,
  );
  ink(
    "M4.31 7.03H8.88",
    "24%,68%{opacity:0;transform:scaleX(.21)}41%,58%{opacity:1;transform:none}",
    4.31,
    7.18,
  );
}
hinged(
  "package",
  "alert check",
  [
    [0, 5.79, 8.8],
    [14, 5.95, 8.96],
    [33, 4.16, 7.17],
    [48, 4.42, 7.43],
    [65, 5.91, 8.92],
    [78, 5.37, 8.38],
    [100, 5.79, 8.8],
  ],
  (y, f) => [
    `M7.21 14.28L1.74 11.36V${y}L7.52 ${f}V9.71M1.74 ${y}L8 ${y - 2.91}L14.26 ${y}L7.52 ${f}M14.26 ${y}V7.24`,
    `M4.87 ${y - 1.455}L10.89 ${y + 1.505}`,
  ],
);
