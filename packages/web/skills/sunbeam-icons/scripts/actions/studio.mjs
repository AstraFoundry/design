import { family, symbol } from "./badges.mjs";
import { score, pose, trace, drawSlash } from "./score.mjs";

for (const dir of [1, -1]) {
  const { move } = score(dir > 0 ? "circle-fast-forward" : "circle-rewind", 2440);
  const strides = [
    [0, 0, 0, 1, 1],
    [12, -1.21, -0.82, 0.74, 0.59],
    [27, 0.54, 1.76, 0.66, 0.91],
    [41, 1.43, 1.34, 0.89, 0.75],
    [53, -1.14, -0.42, 0.74, 0.64],
    [69, 0.52, 1.45, 0.82, 0.87],
    [82, 1.04, 1.08, 0.87, 0.8],
    [100, 0, 0, 1, 1],
  ];
  for (const i of [1, 2])
    move(
      i,
      strides
        .map((v) => `${v[0]}%{transform:translateX(${dir * v[i]}px) scale(${v[i + 2]})}`)
        .join(""),
      12 + dir * (i === 1 ? -3.7 : 3.3),
      12,
    );
}
{
  const { move } = score("circle-heart", 2250);
  move(
    2,
    "12%{transform:scale(.67)}24%{transform:scale(1.26)}34%{transform:scale(.84)}44%{transform:scale(1.19)}58%{transform:scale(.75)}71%{transform:scale(1.13)}82%{transform:scale(.89)}",
    12,
    12,
  );
  move(
    1,
    "16%{transform:scale(.93)}29%{transform:scale(1.1)}39%{transform:scale(.97)}49%{transform:scale(1.08)}64%{transform:scale(.96)}77%{transform:scale(1.05)}",
    12,
    12,
  );
}
{
  const { move } = score("circle-key", 2520);
  move(
    [1, 3, 4],
    "14%{transform:rotate(-17deg) scale(.89)}32%{transform:rotate(62deg) scale(.96)}47%{transform:rotate(49deg) scale(.82)}64%{transform:rotate(94deg) scale(1.03)}77%{transform:rotate(85deg)}91%{transform:rotate(-7deg)}",
    12,
    12,
  );
}
{
  const { move, mask } = score("circle-off", 2460);
  move(
    1,
    "14%{transform:none}27%{transform:scale(.78)}43%{transform:scale(1.055)}54%{transform:none}",
    12,
    12,
  );
  drawSlash({ move, mask }, 2, 54, 29);
}
{
  const { move } = score("circle-pause", 2110);
  for (const [i, t] of [
    [1, 0],
    [2, 13],
  ])
    move(
      i,
      `${t}%{transform:none}${13 + t}%{transform:scaleY(.39)}${29 + t}%{transform:scaleY(1.14)}${44 + t}%{transform:scaleY(.57)}${61 + t}%{transform:scaleY(1.07)}${81 + t}%{transform:none}`,
      12,
      15.84,
    );
}
{
  const { move } = score("circle-stop", 2210);
  move(
    1,
    "14%{transform:rotate(-11deg) scale(.71)}33%{transform:rotate(54deg) scale(.93)}47%{transform:rotate(96deg) scale(1.13)}59%{transform:rotate(85deg) scale(.86)}77%{transform:rotate(92deg) scale(1.04)}100%{transform:rotate(90deg)}",
    12,
    12,
  );
  move(
    2,
    "34%{transform:none}51%{transform:scale(1.1)}65%{transform:scale(.94)}79%{transform:scale(1.02)}",
    12,
    12,
  );
}
{
  const { move } = pose(
    "circuit-cell-plus",
    2510,
    [
      [0, 11, 15, 5, 9],
      [13, 12, 16.6, 6.59, 9.55],
      [33, 10.07, 13.55, 3.19, 7.16],
      [49, 11.7, 17.28, 5.64, 10.3],
      [68, 10.84, 14.11, 3.89, 7.62],
      [84, 11.38, 15.68, 5.32, 9.54],
      [100, 11, 15, 5, 9],
    ],
    (l, r, a, b) => [
      `M2 12H${l}`,
      `M${r} 12H22`,
      `M${l} ${a}V${24 - a}`,
      `M${r} ${b}V${24 - b}`,
    ],
  );
  trace(move, 5, 19, 19);
  trace(move, 6, 39, 20);
}
{
  const { move } = family("clapperboard", "check plus", {
    drawing:
      '<path d="M7.32 13.94H4.35Q1.96 13.94 1.96 11.55V7.24H13.91"/><rect x="1.96" y="4.36" width="11.95" height="2.88" rx=".59"/><path d="M4.26 4.36L5.78 7.24M7.52 4.36L9.04 7.24M10.78 4.36L12.3 7.24"/>',
  });
  move(
    [2, 3],
    "22%,28%{transform:rotate(-15deg)}38%{transform:rotate(0)}45%{transform:rotate(-5deg)}51%{transform:rotate(0)}67%{transform:rotate(-12deg)}78%{transform:rotate(0)}84%{transform:rotate(-3deg)}",
    1.96,
    7.24,
  );
}
{
  const { move } = family("claw-machine", "heart star", {
    drawing:
      '<path d="M7.26 14.24H4.31Q1.71 14.24 1.71 11.64V4.43Q1.71 1.83 4.31 1.83H11.69Q14.29 1.83 14.29 4.43V7.37M1.71 11.37H7.49"/><path d="M6.44 1.83V4.82L4.26 7L5.31 8.56M6.44 4.82L8.62 7L7.57 8.56"/>',
  });
  const grab = [
    [0, 6.44, 4.82, 2.18, 1.13],
    [15, 8.24, 3.48, 2.43, 1.57],
    [32, 6.04, 5.04, 2.51, 1.78],
    [46, 5.88, 5.68, 1.97, 0.93],
    [63, 6.21, 3.86, 1.88, 0.72],
    [78, 7.48, 3.93, 2.48, 1.45],
    [100, 6.44, 4.82, 2.18, 1.13],
  ];
  move(
    2,
    grab
      .map(
        ([t, x, y, r, g]) =>
          `${t}%{d:path("M${x} 1.83V${y}L${x - r} ${y + 2.18}L${x - g} ${y + 3.74}M${x} ${y}L${x + r} ${y + 2.18}L${x + g} ${y + 3.74}")}`,
      )
      .join(""),
  );
}
{
  const { move } = family(
    "clipboard",
    "alert clock down info lock minus plus right search sparkle star sync up x",
    {
      drawing:
        '<path d="M5.57 3.55H4.46Q2.29 3.55 2.29 5.72V11.92Q2.29 14.09 4.46 14.09H7.3M10.43 3.55H11.54Q13.71 3.55 13.71 5.72V7.36"/><rect x="5.57" y="1.89" width="4.86" height="3.32" rx="1.38"/><path d="M5.04 7.94H9.39"/><path d="M5.04 10.87H7.12"/>',
    },
  );
  move(
    2,
    "13%{transform:scaleY(.62)}29%{transform:scaleY(1.18)}43%{transform:scaleY(.88)}54%{transform:none}71%{transform:scaleY(.72)}85%{transform:scaleY(1.07)}",
    8,
    3.55,
  );
  trace(move, 3, 24, 20);
  trace(move, 4, 47, 17);
}
for (const heart of [true, false]) {
  const { move } = score(heart ? "clipboard-heart" : "clipboard-check", 2320);
  move(
    2,
    "13%{transform:scaleY(.63)}29%{transform:scaleY(1.23)}46%{transform:scaleY(.91)}61%{transform:none}73%{transform:scaleY(.69)}86%{transform:scaleY(1.07)}",
    12,
    heart ? 5 : 4,
  );
  if (heart)
    move(
      3,
      "12%{transform:scale(.6)}26%{transform:scale(1.06)}38%{transform:scale(.82)}47%{transform:scale(1.04)}63%{transform:scale(.68)}76%{transform:scale(1.06)}",
      12,
      14,
    );
}
{
  const { move } = family("clock", "alert check minus plus x", {
    drawing:
      '<path d="M13.03 7.14A5.89 5.89 0 1 0 7.14 13.03"/><path d="M7.14 7.14V4.02"/><path d="M7.14 7.14L8.77 8.12"/>',
  });
  // Shorten the minute hand only where it passes the corner cut.
  const turn = [
    [0, 0],
    [12, -17],
    [29, 80],
    [35, 110],
    [40, 135],
    [45, 160],
    [51, 205],
    [62, 290],
    [74, 375],
    [100, 360],
  ];
  move(
    2,
    turn
      .map(([t, angle]) => {
        const r = Math.abs(angle - 135) <= 25 ? 2.1 : 3.12;
        return `${t}%{d:path("M7.14 7.14V${+(7.14 - r).toFixed(2)}");transform:rotate(${angle}deg);animation-timing-function:${t >= 29 && t < 62 ? "linear" : "ease-in-out"}}`;
      })
      .join(""),
    7.14,
    7.14,
  );
  move(
    3,
    "15%{transform:rotate(-21deg)}37%{transform:rotate(17deg)}57%{transform:rotate(36deg)}75%{transform:rotate(42deg)}",
    7.14,
    7.14,
  );
}
{
  const { move } = symbol("backup");
  move(
    [1, 2],
    "12%{transform:rotate(14deg) scale(.76)}37%{transform:rotate(-136deg) scale(.85)}58%{transform:rotate(-268deg) scale(.77)}78%{transform:rotate(-374deg)}100%{transform:rotate(-360deg)}",
    12,
    12,
  );
}
{
  const cloud = (x, y, z) =>
    `M7.25 12.39H5.09C.36 12.39 .36 ${y} 4.86 ${y}C5.3 ${x} 11.87 ${x} 11.88 ${z}Q13.49 ${z} 14.18 7.38`;
  const { move } = family("cloud", "alert backup bolt check cog down", {
    drawing: `<path d="${cloud(1.16, 6.29, 5.59)}"/>`,
  });
  move(
    1,
    [
      [0, 1.16, 6.29, 5.59],
      [14, 2.84, 7.86, 6.47],
      [32, -0.02, 5.26, 4.88],
      [47, 1.26, 7.31, 6.42],
      [68, 0.26, 5.51, 5.14],
      [82, 1.79, 6.81, 5.72],
      [100, 1.16, 6.29, 5.59],
    ]
      .map(([t, ...v]) => `${t}%{d:path("${cloud(...v)}")}`)
      .join(""),
  );
}
export function cloudMark(mark, parts = 1) {
  const motion = score("cloud-" + mark, 2750);
  motion.move(
    parts,
    "14%{transform:translate(-.48px,.67px) scale(.91,.77)}34%{transform:translate(.55px,-1.19px) scale(.99,1.13)}51%{transform:translate(-.54px,.35px) scale(.95,.88)}69%{transform:translate(.61px,-.73px) scale(1,1.06)}84%{transform:scale(.98,.93)}",
    10,
    13,
  );
  return motion;
}
{
  const { move } = cloudMark("code");
  for (const [i, s] of [
    [2, 1],
    [3, -1],
  ])
    move(
      i,
      `14%{transform:translateX(${-s * 0.17}px) scaleY(.61)}33%{transform:translateX(${s * 0.41}px) scaleY(1.14)}52%{transform:translateX(${-s * 0.13}px) scaleY(.69)}71%{transform:translateX(${s * 0.28}px)}`,
    );
}
{
  const { move } = cloudMark("dollar");
  trace(move, 2, 19, 37);
  trace(move, 3, 54, 21);
}
{
  const { move } = cloudMark("exclamation");
  trace(move, 2, 19, 23);
  move(
    3,
    "14%,42%{transform:scale(.13)}54%{transform:scale(1.18)}68%{transform:scale(.72)}",
  );
}
