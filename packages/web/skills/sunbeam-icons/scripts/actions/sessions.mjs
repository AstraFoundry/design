import { pose, score, trace } from "./score.mjs";
pose(
  "versions",
  2690,
  [
    [0, 4, 7, 10, 20],
    [14, 3.16, 7.62, 12.4, 21.53],
    [34, 6.22, 9.21, 12.29, 19.32],
    [51, 2.6, 5.88, 10.86, 20.67],
    [70, 4.78, 9.37, 13.64, 21.56],
    [85, 3.73, 6.7, 9.73, 19.79],
    [100, 4, 7, 10, 20],
  ],
  (a, b, x, y) => [
    `M${x} 7a2 2 0 0 1 2 -2H${y - 2}a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2H${x + 2}a2 2 0 0 1 -2 -2V7`,
    `M${b} 7V17`,
    `M${a} 8V16`,
  ],
);
{
  // Participants take the floor in turn. Both shoulders remain on
  // the bottom rail and the outer profiles stay cropped to the glass.
  const { move } = pose(
    "video-conference",
    2910,
    [
      [0, 15, 15, 15],
      [16, 12.36, 16.5, 16.73],
      [33, 15.94, 14, 16.37],
      [53, 16.43, 16.32, 12.28],
      [70, 15.63, 13.94, 16.31],
      [83, 14.42, 15.87, 14.25],
      [100, 15, 15, 15],
    ],
    (left, c, right) => [
      `M8.5 19V${c + 2.5}a2.5 2.5 0 0 1 2.5 -2.5h2a2.5 2.5 0 0 1 2.5 2.5V19`,
      `M3 ${left - 6}a2 2 0 1 1 0 3`,
      `M3 ${left}h1.5a1.5 1.5 0 0 1 1.5 1.5V20`,
      `M21 ${right - 6}a2 2 0 1 0 0 3`,
      `M21 ${right}h-1.5a1.5 1.5 0 0 0 -1.5 1.5V20`,
    ],
    [3, 4, 5, 6, 7],
  );
  move(
    2,
    "16%{transform:translate(-.72px,1.47px) scale(.86)}33%{transform:translateY(-.87px)}53%{transform:translate(.73px,1.21px) scale(.87)}70%{transform:translateY(-.67px)}83%{transform:translateY(.78px)}",
  );
}
{
  const { move } = score("viewfinder", 2680);
  move(
    [2, 3, 4, 5],
    "15%{transform:rotate(-15deg)}33%{transform:rotate(57deg)}53%{transform:rotate(106deg)}74%{transform:rotate(82deg)}",
    12,
    12,
  );
  move(
    6,
    "14%{transform:translate(-2.27px,.6px)}33%{transform:translate(1.86px,-1.56px)}52%{transform:translate(.11px,1.4px)}71%{transform:scale(1.72)}84%{transform:scale(.82)}",
  );
}
{
  const { move } = score("vignette", 2770);
  for (const [j, i] of [3, 7, 4, 8, 5, 9, 2, 6].entries()) {
    const t = j * 5;
    move(
      i,
      `${t}%{transform:none;opacity:1}${t + 13}%{transform:scale(.56);opacity:.38}${t + 31}%{transform:scale(1.23);opacity:1}${t + 47}%{transform:scale(.83)}${t + 59}%{transform:none}`,
      12,
      12,
    );
  }
}
{
  const { move, ink } = score("vinyl", 2920);
  move(
    4,
    "13%{transform:rotate(-4deg)}32%{transform:rotate(2deg)}54%{transform:rotate(-3deg)}71%{transform:rotate(2deg)}85%{transform:rotate(-2deg)}",
    20,
    4,
  );
  ink(
    "M7 12a5 5 0 0 1 4 -4.9M17 12a5 5 0 0 1 -4 4.9",
    "0%{opacity:0;transform:rotate(0deg)}13%{opacity:.57;transform:rotate(23deg)}37%{transform:rotate(192deg)}65%{transform:rotate(427deg)}84%{opacity:.57;transform:rotate(558deg)}100%{opacity:0;transform:rotate(606deg)}",
    12,
    12,
    1.32,
  );
}
{
  const { move, ink } = score("vocabulary", 2910);
  for (const [i, t] of [
    [3, 16],
    [4, 25],
    [5, 48],
    [6, 57],
    [7, 66],
  ])
    trace(move, i, t, 10);
  ink(
    "M12 5Q15 1 21 3V19Q15 17 12 21Z",
    "18%{opacity:0;transform:scaleX(.91)}32%{opacity:1;transform:scaleX(.47)}46%{transform:scaleX(-.66)}57%{opacity:0;transform:scaleX(-.96)}",
    12,
    12,
    1.7,
  );
}
pose(
  "voice",
  2790,
  [
    [0, 12, 19.092, 17.4, 10.2],
    [14, 8, 14, 15, 9.76],
    [27, 14.79, 17, 10.3, 6.31],
    [43, 6.7, 11, 16.9, 13.12],
    [57, 13, 18.76, 7.31, 8.42],
    [72, 8.63, 14.37, 16.31, 11.19],
    [87, 12.95, 18.7, 15.9, 9.14],
    [100, 12, 19.092, 17.4, 10.2],
  ],
  (a, b, c, d) => {
    const w = (y) => Math.sqrt(81 - (12 - y) ** 2);
    return [
      `M${12 - w(a)} ${a}C7 ${a} 12.647 ${b + 1.138} ${12 + w(b)} ${b}`,
      `M${12 - w(c)} ${c}C10.65 ${c} 14.417 ${d} ${12 + w(d)} ${d}`,
    ];
  },
  [2, 3],
);
{
  const { carry, ink } = score("vr-headset", 2810);
  carry(
    "14%{transform:translateX(-1.59px) rotate(-8deg) scaleX(.79)}33%{transform:translateX(1.51px) rotate(6deg) scaleX(.86)}52%{transform:translateX(.41px) rotate(-4deg) scale(.98,1.21)}69%{transform:translateX(-.93px) rotate(-5deg) scaleX(.89)}",
    12,
    12,
    { includeExtras: true },
  );
  ink(
    "M6 11.5h2.4M15.6 11.5H18",
    "0%{opacity:0}18%{opacity:1;transform:translateX(-.86px)}35%{transform:translateX(.95px)}59%{opacity:.58;transform:none}77%{opacity:.99;transform:translateX(-.51px)}95%{opacity:0}",
    12,
    12,
    1.55,
  );
}

{
  const start = [0, 7, 21, 10, 17, 16, 21, 14, 17, 0];
  const heel = [0.32, 8.41, 19.3, 11.49, 16.53, 13.28, 21, 12.73, 17.54, 1.23];
  const reach = [-0.49, 14.1, 20.26, 14.66, 16.78, 9.21, 21, 10.5, 17.31, 2.19];
  const reverse = ([z, x, y, a, b, u, v, c, d, s]) => [z, u, v, c, d, x, y, a, b, s];
  const steps = [start, heel, reach, reverse(start), reverse(heel), reverse(reach)];
  pose(
    "walk",
    2950,
    Array.from({ length: 13 }, (_, j) => [
      Number(((j * 100) / 12).toFixed(2)),
      ...steps[j % 6],
    ]),
    (y, a, b, c, d, e, f, g, h, s) => [
      `M11 ${5 + y}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`,
      `M${a} ${b}L${c} ${d}L11 ${14 + y}`,
      `M${e} ${f}L${g} ${h}L11 ${14 + y}l1 -6`,
      `M${6 + s} ${12 + y + s}L${8 + s * 0.44} ${9 + y + s * 0.73}L12 ${8 + y}L15 ${11 + y - s * 0.84}L${18 + s * 0.6} ${12 + y - s}`,
    ],
    [],
    "linear",
  );
}
pose(
  "wall",
  2820,
  [
    [0, 9, 14, 8, 16, 11],
    [16, 15, 9, 11, 17, 8],
    [34, 8, 16, 7, 12, 16],
    [49, 13, 11, 9, 17, 11],
    [68, 7, 15, 6.9, 13, 15],
    [84, 10, 13, 9, 16.6, 10],
    [100, 9, 14, 8, 16, 11],
  ],
  (a, b, c, d, e) => [
    `M${a} 4V8`,
    `M${b} 8V12`,
    `M${c} 12V16`,
    `M${d} 12V16`,
    `M${e} 16V20`,
  ],
  [5, 6, 7, 8, 9],
);
{
  const { move } = pose(
    "waterpolo",
    2880,
    [
      [0, 5, 8, 6.507, 3.5, 0],
      [16, 4.24, 10.65, 4.53, 6.17, 0.61],
      [31, 7.04, 7.09, 8, 2.83, 0.13],
      [46, 8.6, 8.3, 17.67, 3.12, 0.34],
      [57, 6.9, 10.19, 20.26, 5.63, 0.64],
      [73, 4.86, 8.7, 12.81, 2.84, 0.51],
      [85, 5.3, 9.96, 5.68, 5.63, 0.56],
      [100, 5, 8, 6.507, 3.5, 0],
    ],
    (x, y, u, v, z) => [
      `M${x} ${y}L8 ${12 + z}L13 ${13 + z}L20 ${12 - z}`,
      `M12 16L13 ${13 + z}`,
      `M11.007 ${9 + z}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`,
      `M${u - 1.5} ${v}a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0`,
    ],
    [1, 3, 4, 5],
  );
  move(
    2,
    "14%{transform:translateX(-1.22px)}32%{transform:translateX(1.31px)}49%{transform:translateX(-1.34px)}67%{transform:translateX(1.37px)}83%{transform:translateX(-1.28px)}",
  );
}
{
  const { move } = pose(
    "woman",
    2690,
    [
      [0, 0, 0],
      [14, -1.11, 0.93],
      [31, 1.48, -4.08],
      [44, 1.13, -2],
      [57, 1.36, -4.35],
      [70, 0.72, -1.73],
      [82, -0.47, 0.41],
      [100, 0, 0],
    ],
    (x, k) => [
      `M8 16H16L${14 + x} 9h-4Z`,
      `M${5 + x} ${11 - k * 0.51}Q${7 + x} 9 ${10 + x} 9`,
      `M${19 + x * 0.58} ${11 + k}Q${16 + x} ${9 - k * 0.23} ${14 + x} 9`,
      `M${10 + x} 4a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`,
    ],
    [3, 4, 5, 6],
  );
  move(
    1,
    "14%{transform:rotate(14deg)}34%{transform:rotate(-6deg)}65%{transform:rotate(-4deg)}",
    10,
    16,
  );
}
{
  const { move, carry, ink } = score("wood", 2770);
  move(
    3,
    "16%{transform:translateX(-1.13px)}39%{transform:translateX(1.21px)}57%{transform:translateX(1.26px)}73%{transform:translateX(1.18px)}",
  );
  move(
    4,
    "16%{transform:translateX(.76px)}39%{transform:translateX(-.96px)}57%{transform:translateX(-.64px)}73%{transform:translateX(-.78px)}",
  );
  carry(
    "15%{transform:scale(1.1,.79)}35%{transform:scale(.96,1.04)}52%{transform:scale(1.06,.9)}71%{transform:scale(.97,1.02)}",
    12,
    21,
    { includeExtras: true },
  );
  ink(
    "M10.5 5.5h3",
    "0%{opacity:0}26%{opacity:.72}57%{opacity:.31}71%{opacity:.86}88%{opacity:0}",
    12,
    5.5,
    1,
  );
}
