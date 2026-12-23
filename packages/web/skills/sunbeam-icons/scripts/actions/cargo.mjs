import { score, pose } from "./score.mjs";
import { writeLabel } from "./readings.mjs";
{
  const { move, carry } = score("trolley", 2760);
  move(
    [2, 3, 4, 5],
    "15%{transform:rotate(-12deg)}39%{transform:rotate(11deg) scale(.9)}54%{transform:rotate(4deg)}71%{transform:rotate(9deg) scale(.93)}",
    11,
    19,
  );
  carry(
    "16%{transform:translateX(-.68px)}34%{transform:translateX(1.11px)}54%{transform:translateX(.52px)}73%{transform:translateX(1.16px)}",
    11,
    19,
  );
}
{
  const { move, carry, ink } = score("truck-delivery", 2870);
  move(
    4,
    "12%{transform:translateX(3px) scaleX(.6)}29%{transform:translateX(.38px) scaleX(1.42)}47%{transform:translateX(3.1px) scaleX(.42)}68%{transform:translateX(.64px) scaleX(1.24)}",
  );
  carry(
    "14%{transform:translateX(-.64px) scaleY(.87)}36%{transform:translateX(1.24px) rotate(-3deg)}55%{transform:translateX(.73px) scaleY(.93)}74%{transform:translateX(1.17px)}",
    12,
    17,
  );
  for (const t of [0, 25])
    ink(
      "M5 21.84h5",
      `${11 + t}%{opacity:0;transform:translateX(8px) scaleX(.3)}${29 + t}%{opacity:.88;transform:translateX(2px)}${47 + t}%{opacity:0;transform:translateX(-2.7px) scaleX(.53)}`,
      7,
      22,
      1.56,
    );
}
{
  const { move, carry } = score("truck-loading", 2700);
  move(
    2,
    "15%{transform:translate(-.71px,-1.27px) rotate(-6deg)}31%{transform:translate(1.85px,-3.4px) rotate(9deg) scale(.82)}48%{transform:translateY(.22px) scale(1.06,.94)}61%{transform:translate(-.5px,-1.93px) rotate(-4deg)}74%{transform:translateY(.19px) scale(1.03,.96)}",
    14,
    10,
  );
  carry(
    "29%{transform:translateX(-.38px)}48%{transform:scaleY(.94)}65%{transform:translateX(.49px)}",
    12,
    19,
  );
}
{
  const { carry } = pose(
    "truck-return",
    2830,
    [
      [0, 8],
      [14, 8.25],
      [33, 6.05],
      [49, 8.21],
      [69, 6.16],
      [83, 8.16],
      [100, 8],
    ],
    (x) => [`M5 17h-2v-11a1 1 0 0 1 1 -1h9v6H${x}l2 2m0 -4l-2 2`],
    [3],
  );
  carry(
    "14%{transform:translateX(1.17px) scaleY(.92)}35%{transform:translateX(-1.38px) rotate(3deg)}53%{transform:translateX(.83px) scaleY(.95)}69%{transform:translateX(-1.21px)}",
    12,
    17,
  );
}
pose(
  "twig",
  2910,
  [
    [0, 8, 11, 16, 21],
    [17, 6.9, 8.42, 12.73, 15.29],
    [35, 8.68, 12.28, 17.25, 21.82],
    [53, 7.11, 9.19, 13.22, 17.78],
    [72, 8.46, 11.89, 16.68, 21.57],
    [100, 8, 11, 16, 21],
  ],
  (a, b, c, d) => [
    `M3 21L${a} 17L${b} 12L${c} 10L${d} 3`,
    `M${c} 10h5`,
    `M${b} 12L${b + (b - 11) * 0.82} 4`,
    `M${a} 17h7`,
  ],
);
writeLabel("typeface", [3, 2, 4], [17, 41, 66, 78], [2]);
writeLabel("typography", [5, 4, 3, 1, 2], [16, 43, 56, 66, 72, 81]);
for (const left of [true, false]) {
  const a = left ? 17 : 7,
    b = left ? 8 : 16;
  pose(
    left ? "u-turn-left" : "u-turn-right",
    2620,
    [
      [0, 17, 8.5],
      [15, 12.26, 9.14],
      [36, 20.97, 7.29],
      [52, 15.66, 10.94],
      [69, 19.75, 8.23],
      [83, 16.34, 9],
      [100, 17, 8.5],
    ],
    (y, h) => [
      `M${a} 20V${h}a4.5 4.5 0 1 ${left ? 0 : 1} ${b - a} 0V${y}`,
      `M${b + 3} ${y - 3}L${b} ${y}L${b - 3} ${y - 3}`,
    ],
  );
}
{
  const { move, carry } = score("ufo", 2930);
  for (const [i, t] of [
    [6, 0],
    [5, 10],
    [7, 20],
  ])
    move(
      i,
      `${9 + t}%{opacity:.19}${22 + t}%{opacity:1}${36 + t}%{opacity:.21}${49 + t}%{opacity:1}${62 + t}%{opacity:.37}`,
    );
  for (const [i, x] of [
    [3, 15],
    [4, 8.5],
  ])
    move(
      i,
      "14%{transform:scaleY(.78)}32%,63%{transform:scale(.11);opacity:0}79%{transform:scaleY(1.13);opacity:1}",
      x,
      17,
    );
  carry(
    "13%{transform:translateY(1.24px) scale(.91,.87)}34%{transform:translate(-1.61px,-1.98px) rotate(-11deg) scale(.83)}53%{transform:translate(1.72px,-.24px) rotate(13deg) scale(.81)}67%{transform:translate(-.47px,-1.47px) rotate(-6deg) scale(.91)}82%{transform:translateY(1px) scaleY(.93)}",
    12,
    12,
  );
}
pose(
  "umbrella-closed",
  2700,
  [
    [0, 3, 16, 3],
    [13, 2, 14.44, 4.19],
    [36, 8.97, 12.44, 3],
    [52, 6.25, 14.24, 3.45],
    [69, 8.36, 12.83, 2.51],
    [83, 2.37, 16.51, 3.25],
    [100, 3, 16, 3],
  ],
  (r, b, t) => {
    const open = Math.max(0, (r - 3) / 6);
    const w = r * (0.5 + 0.5 * open),
      y = (t + b) / 2 - (b - t) * 0.5 * open;
    const edge = b - 2.47 * open;
    return [
      `M${12 - r} ${b}Q${12 - w} ${y} 12 ${t}Q${12 + w} ${y} ${12 + r} ${b}Q${12 + r / 2} ${edge} 12 ${b}Q${12 - r / 2} ${edge} ${12 - r} ${b}Z`,
      `M12 ${b}V19c0 2.667 4 2.667 4 0`,
    ];
  },
);
{
  const { move, ink, carry } = score("unicycle", 2890);
  move(
    [2, 3],
    "12%{transform:rotate(-16deg)}36%{transform:rotate(19deg)}51%{transform:rotate(-8deg)}68%{transform:rotate(14deg)}82%{transform:rotate(-4deg)}",
    12,
    16,
  );
  ink(
    "M12 16l2.2 1.2",
    "0%{opacity:0;transform:rotate(0deg)}15%{opacity:1;transform:rotate(-35deg)}43%{transform:rotate(177deg)}76%{transform:rotate(360deg);opacity:1}100%{opacity:0;transform:rotate(408deg)}",
    12,
    16,
    1.62,
  );
  carry(
    "15%{transform:translateX(-2.76px)}38%{transform:translateX(2.45px)}55%{transform:translateX(.73px)}72%{transform:translateX(2.74px)}",
    12,
    16,
    { includeExtras: true },
  );
}
pose(
  "uniform-distribution",
  2710,
  [
    [0, 7, 17, 5],
    [15, 4.81, 18.88, 8.62],
    [35, 11, 18.7, 3.48],
    [54, 6.18, 13.75, 4.18],
    [70, 5.65, 18.32, 7.24],
    [85, 7.39, 16.54, 4.29],
    [100, 7, 17, 5],
  ],
  (x, u, y) => [`M3 16H${x}V${y}H${u}V16H21`],
);
{
  const { move } = score("user-key", 2770);
  move(
    1,
    "16%{transform:translateX(-1.31px)}34%{transform:translateX(1.43px) scale(.92)}53%{transform:translate(.93px,.6px) scale(.88)}72%{transform:translateX(.73px)}",
  );
  move(
    [3, 4, 5],
    "14%{transform:translate(.46px,-.71px) rotate(17deg) scale(.71)}35%{transform:translate(.19px,.67px) rotate(-24deg) scale(.79)}53%{transform:translate(.37px,-.67px) rotate(20deg) scale(.74)}71%{transform:translate(.19px,.13px) rotate(-12deg) scale(.86)}",
    18,
    18,
  );
}
{
  const { move, ink } = score("user-screen", 2810);
  move(
    [2, 3],
    "16%{transform:scale(.71)}35%{transform:translateY(-3.67px) scale(1.14)}52%{transform:translateY(-2.16px) scale(.91)}71%{transform:translateY(-3.04px) scale(1.06)}",
    12,
    18,
  );
  ink(
    "M9 7h6",
    "0%{opacity:0;transform:scaleX(.3)}14%{opacity:.89;transform:none}24%,83%{opacity:0}90%{opacity:.69}100%{opacity:0}",
    12,
    7,
    1.5,
  );
}
{
  const { move, carry, ink } = score("utility-trailer", 2800);
  const pitch =
    "16%{transform:rotate(14deg)}34%{transform:rotate(-12deg)}49%{transform:rotate(6deg)}68%{transform:rotate(-5deg)}";
  move([2, 3], pitch, 10, 17);
  carry(
    "14%{transform:translateX(-1.27px)}34%{transform:translateX(1.89px)}52%{transform:translateX(.37px)}72%{transform:translateX(1.42px)}",
    10,
    17,
    { includeExtras: true },
  );
  ink(
    "M5.5 12V7h9v5",
    pitch +
      "0%{opacity:0;stroke-dasharray:26 26;stroke-dashoffset:24}9%{opacity:1}32%,66%{opacity:1;stroke-dashoffset:0}94%{opacity:0;stroke-dashoffset:-24}",
    10,
    17,
    1.69,
  );
}
