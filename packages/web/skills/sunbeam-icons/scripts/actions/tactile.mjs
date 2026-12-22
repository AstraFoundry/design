import { family } from "./badges.mjs";
import { score } from "./score.mjs";
import { hinged } from "./pockets.mjs";

family("globe", "check clock code cog lock off search x");
{
  const { move } = family("graduation-cap", "check plus star", {
    drawing:
      '<path d="M1.55 5.61L7.51 2.26Q8 1.98 8.49 2.26L14.45 5.61L8.49 8.96Q8 9.24 7.51 8.96Z"/><path d="M4.43 7.23V10.33Q4.43 11.91 7.21 12.29"/><path d="M1.55 5.61V11.58"/>',
  });
  // Lift the cap and let the tassel swing through after it lands.
  move(
    [1, 2],
    "13%{transform:translateY(.58px)}32%{transform:translateY(-.88px)}54%{transform:translateY(.77px)}69%{transform:translateY(-.3px)}83%{transform:none}",
    8,
    5.61,
  );
  move(
    3,
    "13%{transform:translateY(.58px) rotate(-10deg)}32%{transform:translateY(-.88px) rotate(2deg)}54%{transform:translateY(.77px) rotate(-11deg)}69%{transform:translateY(-.3px) rotate(2deg)}83%{transform:rotate(-6deg)}",
    1.55,
    5.61,
  );
}
{
  const { move } = family("graphics-card", "alert bolt check", {
    drawing:
      '<path d="M7.23 11.67H3.21Q1.51 11.67 1.51 9.97V4.29Q1.51 2.59 3.21 2.59H12.79Q14.49 2.59 14.49 4.29V7.24M4.15 11.67V14.09H7.24"/><circle cx="6.06" cy="7.13" r="2.61"/><path d="M6.06 7.13Q4.55 6.37 5.56 4.57M6.06 7.13Q7.47 6.23 8.53 7.98M6.06 7.13Q6.13 8.82 4.09 8.84" stroke-width=".87"/><path d="M10.95 5.06V6.95"/>',
  });
  move(
    3,
    "0%{transform:rotate(0deg);animation-timing-function:cubic-bezier(.47,0,.23,1)}84%,100%{transform:rotate(1080deg)}",
    6.06,
    7.13,
  );
  move(4, "13%,46%{transform:scaleY(.36)}24%,64%{transform:none}", 10.95, 5.06);
}
{
  const { move } = family("gumball-machine", "heart star", {
    drawing:
      '<circle cx="6.34" cy="5.63" r="4.14"/><path d="M3.59 8.72L1.89 14.46H7.22"/><path d="M4.65 4.68h.1M7.93 4.68h.1M6.29 7.53h.1" stroke-width="1.94"/><path d="M4.86 12.12H6.42"/>',
  });
  move(
    4,
    "15%{transform:rotate(-31deg) scale(.86)}42%{transform:rotate(191deg) scale(.86)}53%{transform:rotate(164deg) scale(.86)}79%,100%{transform:rotate(360deg)}",
  );
  move(
    3,
    "13%{transform:rotate(-9deg)}43%{transform:rotate(286deg)}52%{transform:rotate(249deg)}78%{transform:rotate(742deg)}100%{transform:rotate(720deg)}",
    6.34,
    5.63,
  );
}
{
  const { move } = family("hair-clipper", "check plus", {
    drawing:
      '<path d="M1.98 2.14H13.96L13.34 6.19H2.61ZM3.58 6.19L4.41 11.92Q4.66 13.86 7.26 13.86M11.93 6.19L11.76 7.34"/><path d="M4.59 2.14V3.97M7.91 2.14V3.97M11.23 2.14V3.97"/><path d="M6.97 9.27V10.98"/>',
  });
  move(3, "15%,71%{transform:translateY(-1.03px)}82%{transform:none}");
  move(
    2,
    Array.from(
      { length: 17 },
      (_, i) =>
        `${14 + 3.5 * i}%{transform:translateX(${i === 0 || i === 16 ? 0 : i % 2 ? 0.88 : -0.88}px)}`,
    ).join(""),
  );
}
{
  const { move } = family("hand-coins", "check heart plus", {
    drawing:
      '<path d="M1.51 10.88L5.06 14.31M2.16 11.46L5.67 8.08Q6.18 7.61 6.95 7.61H8.71C10.46 7.61 10.46 10.08 8.71 10.08H6.91M4.38 13.64L5.46 12.62Q6.02 12.13 7.29 12.13"/><path d="M2.78 3.69a1.54 1.54 0 1 0 3.08 0a1.54 1.54 0 1 0 -3.08 0Z"/><path d="M9.88 3.69a1.54 1.54 0 1 0 3.08 0a1.54 1.54 0 1 0 -3.08 0Z"/>',
  });
  // Foreshorten the coins without thinning the edge. Offset the tosses
  // so one face remains legible and both clear the fingertips.
  for (const [i, poses] of [
    [
      2,
      [
        [0, 4.32, 3.69, 1.54],
        [14, 4.6, 3.12, 0.16],
        [31, 5.19, 4.23, 1.54],
        [49, 6.11, 3.14, 0.14],
        [68, 5.33, 4.28, 1.54],
        [82, 4.53, 3.19, 0.33],
        [100, 4.32, 3.69, 1.54],
      ],
    ],
    [
      3,
      [
        [0, 11.42, 3.69, 1.54],
        [13, 10.8, 4.22, 1.54],
        [31, 9.69, 3.11, 0.14],
        [49, 10.34, 4.28, 1.54],
        [67, 10.54, 3.13, 0.24],
        [81, 11.29, 4.19, 1.54],
        [100, 11.42, 3.69, 1.54],
      ],
    ],
  ]) {
    move(
      i,
      poses
        .map(
          ([t, x, y, r]) =>
            `${t}%{d:path("M${x - r} ${y}a${r} 1.54 0 1 0 ${r * 2} 0a${r} 1.54 0 1 0 ${-r * 2} 0Z")}`,
        )
        .join(""),
    );
  }
}
// Bend just the pointing finger. Shorten its return by the same
// amount so both joints stay attached to the stationary hand.
for (const side of ["down", "left", "right"]) {
  const { move, ink } = score("hand-finger-" + side, 2460);
  const sign = side === "left" ? -1 : 1;
  const d = side === "down" ? "v" : "h";
  const tip = side === "down" ? "3 0" : "0 3";
  move(
    1,
    [
      [0, 8.5],
      [15, 5.87],
      [28, 8.81],
      [43, 6.42],
      [55, 8.84],
      [68, 7.46],
      [81, 8.61],
      [100, 8.5],
    ]
      .map(
        ([t, w]) =>
          `${t}%{d:path("M${d === "v" ? "8 12" : "12 8"}${d}${w * sign}a1.5 1.5 0 0 ${side === "right" ? 1 : 0} ${tip}${d}${(1 - w) * sign}")}`,
      )
      .join(""),
  );
  for (const k of [-1, 1]) {
    const a = 9.5 + 3.96 * k,
      b = 12 + sign * 8.61;
    ink(
      d === "v" ? `M${a} ${b}l${k * 1.53} 1.08` : `M${b} ${a}l${sign * 1.08} ${k * 1.53}`,
      "24%,50%{opacity:0;transform:scale(.52)}30%,57%{opacity:1;transform:scale(1)}39%,69%{opacity:0;transform:scale(.6)}",
      undefined,
      undefined,
      1.68,
    );
  }
}
{
  const { move } = score("hand-heart", 2490);
  // The lower point is nestled between two fingers. Keep both
  // contact points and the cuff fixed while the lobes swell.
  move(
    2,
    [
      [0, 2.75],
      [13, 2.14],
      [27, 3.12],
      [37, 2.48],
      [49, 3.02],
      [63, 2.13],
      [76, 2.97],
      [100, 2.75],
    ]
      .map(
        ([t, r]) =>
          `${t}%{d:path("m14.45 13.39l5.05-4.694C20.196 8 21 6.85 21 5.75a${r} ${r} 0 0 0 -4.797 -1.837a.276.276 0 0 1 -.406 0A${r} ${r} 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95M2 15l6 6")}`,
      )
      .join(""),
  );
}
hinged(
  "handbag",
  "check heart plus star",
  [
    [0, 0],
    [16, -1.16],
    [32, 1.74],
    [48, -1.47],
    [63, 0.98],
    [78, -0.46],
    [100, 0],
  ],
  (x) => [
    "M7.23 13.87H3.06Q1.34 13.87 1.68 12.19L2.84 6.59Q3.1 5.49 4.25 5.49H11.75Q12.9 5.49 13.16 6.59L13.33 7.26",
    `M5.15 7.16V5.49C5.15 3.13 ${6 + x} 1.68 ${8 + x} 1.68S10.85 3.13 10.85 5.49V7.16`,
  ],
);
{
  const { move } = family("handheld-console", "bolt check plus", {
    drawing:
      '<path d="M6.76 13.84H5.03Q2.06 13.84 2.06 10.87V5.13Q2.06 2.16 5.03 2.16H6.76Z"/><path d="M9.24 8.12V2.16H10.97Q13.94 2.16 13.94 5.13V7.27"/><path d="M4.36 6.18h.1"/><path d="M11.54 5.97h.1"/>',
  });
  move(
    [1, 3],
    "14%{transform:translate(-.54px,-.73px)}32%,44%{transform:translate(.31px,.47px)}61%{transform:translate(-.4px,-.71px)}79%{transform:none}",
    4.41,
    8,
  );
  move(
    [2, 4],
    "14%{transform:translate(.54px,.37px)}32%,44%{transform:translate(-.31px,-.23px)}61%{transform:translate(.4px,.34px)}79%{transform:none}",
    11.59,
    5.97,
  );
}
{
  const { move } = family(
    "hard-drive",
    "alert check clock cog down lock minus plus search sync",
    {
      drawing:
        '<path d="M7.19 11.94H4.6Q1.57 11.94 1.57 8.91V7.09Q1.57 4.06 4.6 4.06H11.4Q14.43 4.06 14.43 7.09V7.25"/><path d="M4.39 8.04h.12" stroke-width="1.91"/><path d="M7.03 7.28H11.69"/>',
    },
  );
  move(
    2,
    "14%,39%,72%{transform:scale(.39)}21%,49%,63%{transform:scale(1.16)}30%,56%{transform:scale(.58)}",
  );
  move(
    3,
    "15%{transform:scaleX(.14)}33%{transform:none}44%{transform:scaleX(.32)}57%{transform:scaleX(.84)}69%{transform:scaleX(.16)}82%{transform:none}",
    7.03,
    7.28,
  );
}
