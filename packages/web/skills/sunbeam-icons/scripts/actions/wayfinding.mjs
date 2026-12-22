import { family } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { song } from "./turntable.mjs";
import { score, trace, drawSlash } from "./score.mjs";
import { destination, destinations } from "./destinations.mjs";

family("music", "star");
song("up");
// The brush retracts through the neck, then dips below the rim.
hinged(
  "nail-polish",
  "check heart plus",
  [
    [0, 0],
    [12, 0.24],
    [30, -1.43],
    [44, -1.19],
    [61, 0.38],
    [74, -0.81],
    [100, 0],
  ],
  (t) => [
    "M7.17 14.29H4.54Q2.39 14.29 2.39 12.14V10.13Q2.39 7.98 4.54 7.98H9.12",
    `M5.39 ${3.04 + t}h3.86q.82 0 .82 .82v1.69q0 .82 -.82 .82H5.39q-.82 0 -.82 -.82V${3.86 + t}q0 -.82 .82 -.82ZM7.32 ${6.37 + t}V7.98M7.32 7.98V${11.17 + t}`,
  ],
);

// Sweep through two headings before moving north. The travel marks
// appear only after the lower notch has passed them.
for (const mark of destinations()) {
  const { move, ink, dot } = score("navigation-" + mark, 2510);
  move(
    1,
    "14%{transform:translate(.42px,1.13px) rotate(-32deg) scale(.76)}30%{transform:translate(-.38px,1.22px) rotate(27deg) scale(.79)}43%{transform:translate(-.57px,2.19px) rotate(-7deg) scale(.73)}59%{transform:translateY(-1.09px) rotate(0deg) scale(.9)}74%{transform:translateY(.45px) rotate(6deg) scale(.89)}86%{transform:rotate(-2deg) scale(.97)}",
    8.11,
    9.8,
  );
  ink(
    "M8.11 15.89V18.41",
    "48%,81%{opacity:0;transform:scaleY(.16)}60%,68%{opacity:1;transform:none}",
    8.11,
    15.89,
    1.83,
  );
  dot(
    8.11,
    21.58,
    0.96,
    "55%,87%{opacity:0;transform:scale(.21)}69%,77%{opacity:1;transform:none}",
  );
  destination(move, mark, 2);
}
{
  const a = score("navigation-off", 2570);
  a.move(
    1,
    "15%{transform:rotate(-21deg) scale(.77)}31%{transform:rotate(39deg) scale(.71)}46%{transform:rotate(-16deg) scale(.86)}61%{transform:rotate(5deg) scale(.95)}71%{transform:none}",
    12,
    12,
  );
  drawSlash(a, 2, 72, 21);
}
// Pass the chain through both upper facets of the moving pendant.
hinged(
  "necklace",
  "check heart plus",
  [
    [0, 5.44, 10.32],
    [14, 4.31, 9.86],
    [32, 6.83, 8.57],
    [49, 4.57, 10.06],
    [64, 6.12, 9.38],
    [79, 5.14, 10.54],
    [100, 5.44, 10.32],
  ],
  (x, y) => [
    `M1.65 2.05Q1.87 6.44 ${x - 1.04} ${y - 1.04}M13.84 2.05Q11.54 6.91 ${x + 1.04} ${y - 1.04}`,
    `M${x} ${y - 2.08}l2.08 2.08l-2.08 2.08l-2.08 -2.08Z`,
  ],
);
hinged(
  "necktie",
  "check plus",
  [
    [0, 5.51, 14.27],
    [14, 4.19, 13.36],
    [33, 6.02, 11.11],
    [46, 5.93, 11.48],
    [61, 3.91, 13.04],
    [76, 5.78, 13.72],
    [100, 5.51, 14.27],
  ],
  (x, y) => [
    "M4.47 5.42L3.62 2.81Q3.28 1.78 4.44 1.78H8.21Q9.37 1.78 9.03 2.81L8.18 5.42ZM8.18 5.42L11.02 7.01",
    `M4.47 5.42L${x - 1.84} ${y - 1.92}L${x} ${y}L${x + 1.84} ${y - 1.92}L8.18 5.42`,
  ],
);
{
  const { move } = family("network", "check cog plus search x", {
    drawing:
      '<rect x="1.62" y="1.85" width="4.28" height="3.83" rx="1.21"/><path d="M5.9 3.765H10.1"/><rect x="10.1" y="1.85" width="4.28" height="3.83" rx="1.21"/><path d="M3.76 5.68V10.32"/><rect x="1.62" y="10.32" width="4.28" height="3.83" rx="1.21"/>',
  });
  move(1, "13%,48%{transform:scale(.73)}24%,61%{transform:scale(1.09)}", 5.9, 5.68);
  trace(move, 2, 24, 19);
  trace(move, 4, 48, 19);
  move(
    3,
    "31%{transform:scale(.49)}44%{transform:scale(1.07)}61%{transform:none}",
    10.1,
    3.765,
  );
  move(
    5,
    "54%{transform:scale(.49)}68%{transform:scale(1.07)}84%{transform:none}",
    3.76,
    10.32,
  );
}
// As the rolled edge unfurls, the column and its two lines travel
// with the crease. Preserve the gutter at the narrowest position.
hinged(
  "newspaper",
  "alert check clock heart plus search sparkle",
  [
    [0, 5.02, 3.93, 1.61],
    [16, 6.34, 1.04, 0.35],
    [32, 6.08, 2.43, 0.57],
    [48, 4.16, 4.63, 2.56],
    [62, 4.34, 3.16, 1.21],
    [77, 5.75, 2.62, 1.19],
    [100, 5.02, 3.93, 1.61],
  ],
  (x, a, b) => [
    `M7.24 14.11H${(1.52 + x) / 2}Q1.52 14.11 1.52 12.36V6.31H${x}M${(1.52 + x) / 2} 14.11Q${x} 14.11 ${x} 12.43V3.57Q${x} 1.89 ${x + 1.68} 1.89H12.8Q14.48 1.89 14.48 3.57V7.17`,
    `M${x + 2.52} 4.78h${a}M${x + 2.52} 7.31h${b}`,
  ],
);
