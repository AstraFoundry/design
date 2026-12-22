import { pose, score, trace } from "./score.mjs";
import outline from "../data/outline.json" with { type: "json" };

// The collar stays put while the blade and narrow tail swing out of phase.
pose(
  "necktie",
  2680,
  [
    [0, 0, 0],
    [16, -2.27, 1.03],
    [34, 4.52, -2],
    [52, -3.81, 0.43],
    [69, 1.97, -0.54],
    [83, -0.71, 0.37],
    [100, 0, 0],
  ],
  (x, t) => [
    `M${12 + x} 22l4 -4L13.5 7l.993 -2.649a1 1 0 0 0 -.936 -1.351h-3.114a1 1 0 0 0 -.936 1.351L10.5 7L${8 + x} 18Z`,
    `M10.5 7H13.5L${18.5 + t} ${12.5 - t}`,
  ],
);
{
  const { carry, ink } = score("needle", 2630);
  // Three needle strikes leave three stitches, each starting at
  // its own contact point instead of drawing the whole seam at once.
  const strikes = [
    [22, 3.2, -13, 0.75],
    [42, 9, -26, 0.68],
    [62, 14.8, -28, 0.54],
  ];
  let travel = "";
  for (const [t, x, angle, k] of strikes) {
    travel += `${t - 10}%{transform:translate(${x - 3.22}px,-4.3px) rotate(${angle + 10}deg) scale(${k})}${t}%{transform:translateX(${x - 3}px) rotate(${angle}deg) scale(${k})}`;
    ink(
      `M${x} 21h3`,
      `${t}%{opacity:0;transform:scaleX(.12)}${t + 9}%{opacity:1;transform:scaleX(1)}${t + 17}%{opacity:1}91%{opacity:0}`,
      x,
      21,
      1.68,
    );
  }
  carry(
    travel +
      "76%{transform:translate(6px,-3.71px) rotate(-13deg) scale(.65)}88%{transform:translate(.74px,-1.66px) scale(.9)}",
    3,
    21,
  );
}
{
  const { carry, move } = score("needle-thread", 2840);
  carry(
    "17%{transform:translate(-.68px,.11px) rotate(-14deg) scale(.87)}38%{transform:translate(1.31px,-1.34px) rotate(8deg) scale(.84)}62%{transform:rotate(-6deg) scale(.91)}79%{transform:rotate(3deg) scale(.96)}",
    12,
    12,
  );
  trace(move, 5, 16, 14);
  trace(move, 3, 27, 37);
  trace(move, 4, 63, 17);
}
for (const news of [false, true]) {
  const { move, carry } = score(news ? "news" : "notes", news ? 2480 : 2690);
  if (news)
    carry(
      "14%{transform:translateX(-1.57px) rotate(-7deg) scale(.81,1)}31%{transform:rotate(5deg) scale(1.1,.92)}55%{transform:translateY(-.83px) rotate(-4deg)}74%{transform:rotate(3deg)}",
      12,
      12,
    );
  else
    carry(
      "18%{transform:rotate(-9deg) scale(.91)}48%{transform:rotate(5deg) scale(.96)}71%{transform:rotate(-3deg)}",
      12,
      12,
    );
  for (let i = 2; i <= 4; i++) {
    if (!news) trace(move, i, 17 + 17 * (i - 2), 18);
    else {
      const t = 9 * (i - 2);
      move(
        i,
        `${t + 12}%{transform:translateY(.88px) scaleX(.27)}${t + 26}%{transform:translateY(-.62px) scaleX(1.23)}${t + 45}%{transform:scaleX(.65)}${t + 62}%{transform:scaleX(1.08)}`,
        8,
        i * 4,
      );
    }
  }
}
// A fold has two moving vertices shared by the crease and page edge.
pose(
  "note",
  2700,
  [
    [0, 13],
    [13, 15.23],
    [34, 9.54],
    [51, 10.31],
    [68, 17.27],
    [83, 12.42],
    [100, 13],
  ],
  (v) => [
    `M${v} 20L20 ${v}`,
    `M${v} 20V${v + 1}a1 1 0 0 1 1 -1H20V6a2 2 0 0 0 -2 -2H6a2 2 0 0 0 -2 2V18a2 2 0 0 0 2 2Z`,
  ],
);
{
  // Derive each strand's starting height from the lower chopstick.
  const frames = [
    [0, 8, 7, 5, 2, 0, 0],
    [17, 8.05, 7.83, 6.16, 3.34, 0, 0],
    [36, 5.12, 7.12, 3.37, 2.11, -1.24, 1],
    [48, 4.72, 6.64, 2.74, 2, 1.33, 1],
    [63, 7.65, 7.68, 5.71, 2.6, -0.83, 1],
    [76, 7.86, 7, 5, 2, 0, 0],
    [100, 8, 7, 5, 2, 0, 0],
  ];
  const { ink } = pose(
    "noodles",
    2940,
    frames,
    (left, right, a, b) => [`M19 ${right}L5 ${left}`, `M19 ${b}L5 ${a}`],
    [2, 3],
  );
  function strands(l, r, swing) {
    return [7, 10.5]
      .map((x) => `M${x} ${l + ((r - l) * (x - 5)) / 14}Q${x + swing} 9 ${x} 11`)
      .join("");
  }
  ink(
    strands(8, 7, 0),
    frames
      .map(
        ([t, l, r, , , swing, alpha]) =>
          `${t}%{d:path("${strands(l, r, swing)}");opacity:${alpha}}`,
      )
      .join(""),
    8,
    11,
    1.47,
  );
}
{
  const { move } = score("north-star", 2780);
  move(
    [1, 2],
    "15%{transform:rotate(-18deg) scale(.61)}34%{transform:rotate(41deg) scale(1.12)}53%{transform:rotate(132deg) scale(.72)}72%{transform:rotate(193deg) scale(1.06)}88%{transform:rotate(174deg)}100%{transform:rotate(180deg)}",
    12,
    12,
  );
  move(
    [3, 4],
    "15%{transform:rotate(-18deg) scale(1.24)}34%{transform:rotate(41deg) scale(.63)}53%{transform:rotate(132deg) scale(1.31)}72%{transform:rotate(193deg) scale(.79)}88%{transform:rotate(174deg)}100%{transform:rotate(180deg)}",
    12,
    12,
  );
}
{
  // Flex only between corners. The endpoints of both diagonals stay seated.
  pose(
    "notdef",
    2250,
    [
      [0, 0],
      [16, 1.43],
      [34, -1.29],
      [49, 0.84],
      [67, -0.61],
      [100, 0],
    ],
    (v) => [
      `M5 5a2 2 0 0 1 2 -2Q12 ${3 - v} 17 3a2 2 0 0 1 2 2Q${19 - 2 * v} 12 19 19a2 2 0 0 1 -2 2Q12 ${21 + v} 7 21a2 2 0 0 1 -2 -2Q${5 + 2 * v} 12 5 5`,
    ],
    [3],
  );
}
{
  const { carry, move } = score("nurse", 2420);
  carry(
    "18%{transform:rotate(-7deg) scale(1.04,.84)}32%{transform:rotate(4deg) scale(.95,1.12)}49%{transform:rotate(-4deg) scale(1.04,.91)}66%{transform:scale(.96,1.07)}",
    12,
    12,
  );
  move(
    [2, 3],
    "17%{transform:scale(.7)}29%{transform:scale(1.39)}41%{transform:scale(.91)}54%{transform:scale(1.18)}72%{transform:scale(.94)}",
    12,
    12,
  );
}
{
  const { move, ink } = score("nut", 2720);
  move(
    1,
    "15%{transform:rotate(-15deg)}31%{transform:rotate(114deg) scale(.91)}44%{transform:rotate(101deg)}59%{transform:rotate(253deg) scale(.91)}69%{transform:rotate(238deg)}83%{transform:rotate(368deg) scale(.96)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
  ink(
    "M12 10v4",
    "12%{opacity:0;transform:rotate(-15deg)}31%{opacity:1;transform:rotate(114deg)}44%{transform:rotate(101deg)}59%{transform:rotate(253deg)}69%{transform:rotate(238deg)}83%{opacity:1;transform:rotate(368deg)}94%{opacity:0;transform:rotate(360deg)}",
    12,
    12,
    1.38,
  );
}
{
  const { move, ink } = score("omega", 2610);
  ink(
    outline.omega.split('"')[1],
    "0%{opacity:0}14%,73%{opacity:.36}88%{opacity:0}",
    12,
    12,
    2.0833,
  );
  trace(move, 1, 18, 60);
}
// One diagonal at a time, scan the halftone field. Sound dies away
// from the centre, whereas the opacity swatch fills from its edge.
for (const name of ["opacity", "noise-reduction"]) {
  const { move } = score(name, 2660);
  const swatch = name === "opacity";
  for (const [j, p] of [
    ...outline[name].matchAll(/<path d="M([\d.]+) ([\d.]+)/g),
  ].entries()) {
    if (!j) continue;
    const x = Math.round(Number(p[1])),
      y = Math.round(Number(p[2]));
    const t = swatch ? (36 - x - y) * 3 : (x + y - 28) * 4;
    move(
      j + 1,
      `${t + 4}%{transform:none;opacity:1}${t + 16}%{transform:scale(.21);opacity:.22}${t + 30}%{transform:scale(1.25);opacity:1}${t + 45}%{transform:scale(.83)}${t + 58}%{transform:none}`,
    );
  }
}
