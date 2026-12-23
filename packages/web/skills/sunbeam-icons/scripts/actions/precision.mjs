import { score, pose } from "./score.mjs";
{
  const { move } = score("icons", 2480);
  // The X uses its own two-stroke clock. Pass the other shapes
  // around the three free corners without disturbing the pen.
  move(
    1,
    "14%{transform:translateY(1px) scale(1.1,.75)}31%{transform:translateY(-1.7px) scale(.71,1)}51%{transform:translateY(.75px) scale(1.13,.74)}69%{transform:translateY(-.86px)}",
  );
  move(
    2,
    "17%{transform:translateY(.86px) scale(.91)}39%{transform:translateY(-1.34px) rotate(131deg) scale(.84)}57%{transform:rotate(111deg) scale(.94)}82%,100%{transform:rotate(120deg)}",
    6.5,
    18.67,
  );
  move(
    5,
    "29%{transform:none}45%{transform:scale(.68) rotate(-16deg)}63%{transform:rotate(101deg) scale(1.06)}80%{transform:rotate(85deg)}100%{transform:rotate(90deg)}",
    17.5,
    17.5,
  );
}
pose(
  "icosahedron",
  2730,
  [
    [0, 12, 9, 12, 17],
    [16, 11, 8, 11, 15.43],
    [36, 13.64, 10.42, 14.24, 17.8],
    [57, 10.28, 8.4, 9.7, 16.35],
    [76, 12.83, 9.65, 12.7, 17.25],
    [100, 12, 9, 12, 17],
  ],
  (u, v, x, y) => {
    const l = u - 4.5,
      r = u + 4.5;
    return [
      `M12 2L21 7V${y}L12 22L3 ${y}V7Z`,
      `M3 7L${l} ${v}H${r}L21 7M3 ${y}L${l} ${v}L12 2L${r} ${v}L21 ${y}H3M${l} ${v}L${x} ${y}L${r} ${v}M${x} ${y}L12 22`,
    ];
  },
);
pose(
  "irregular-polyhedron",
  2590,
  [
    [0, 12, 8, 14, 6],
    [17, 9.6, 7.28, 14.6, 6.7],
    [38, 14.84, 10, 15.6, 4],
    [58, 11.57, 6.6, 12.7, 6.6],
    [76, 12.86, 8.9, 14.6, 5.2],
    [100, 12, 8, 14, 6],
  ],
  (x, y, b, l) => [
    `M12 2L20 5L${24 - l} 12L20 19L${x} 22L4 19L${l} 12L4 5Z`,
    `M4 5L${x} ${y}L20 5M${l} 12L${x} ${b}L${24 - l} 12M${x} 22V${y}`,
  ],
);
{
  const { move, ink } = score("image-generation", 2720);
  move(
    [1, 2, 3, 4],
    "15%{transform:translate(1.21px,-1.64px) rotate(-6deg) scale(.81)}25%{transform:translate(.25px,.7px) scale(.88)}48%{transform:translate(4.41px,-1.43px) rotate(-12deg) scale(.72)}62%{transform:translate(3.88px,-4.3px) rotate(4deg) scale(.68)}81%{transform:translate(-.21px,-.32px) rotate(-3deg) scale(.9)}",
    3,
    21,
  );
  ink(
    "M3.25 21.7Q6 21.7 7.41 19.57",
    "24%{opacity:0;transform:scale(.01)}27%{opacity:1}48%,66%{opacity:1;transform:none}82%{opacity:0}",
    3.25,
    21.7,
    2.06,
  );
  move(
    5,
    "28%{transform:scale(.5)}52%{transform:translate(1px,.43px) scale(1.21) rotate(109deg)}70%{transform:scale(.61) rotate(155deg)}100%{transform:rotate(180deg)}",
  );
  move(
    6,
    "16%{transform:rotate(-13deg) scale(.71)}34%{transform:rotate(61deg) scale(1.22)}54%{transform:rotate(133deg) scale(.41)}77%,100%{transform:rotate(180deg)}",
  );
}
{
  const { move } = score("image-in-picture", 2530);
  move(
    [1, 2],
    "14%{transform:scale(.74)}34%{transform:translate(2.7px,-2.7px) scale(1.04)}53%{transform:translate(3.47px,-3.47px) scale(1.11)}72%{transform:translate(.52px,-.52px) scale(.89)}85%{transform:scale(1.04)}",
    8.5,
    15.5,
  );
  for (let i = 3; i <= 7; i++) {
    const t = 6 + (i - 3) * 6;
    move(
      i,
      `${t}%{transform:none}${t + 13}%{transform:scale(1.18)}${t + 28}%{transform:scale(1.04)}${t + 44}%{transform:none}`,
      12,
      12,
    );
  }
}
for (const dir of ["increase", "decrease"]) {
  const right = dir === "increase",
    s = right ? 1 : -1;
  const { move } = score("indent-" + dir, 2420);
  for (const i of [1, 2, 3]) {
    const t = 11 + 6 * (i - 1);
    const x = right ? (i === 2 ? 13 : 9) : i === 2 ? 11 : 13,
      y = 6 * i;
    move(
      i,
      [
        [0, x],
        [t, x],
        [t + 19, x + s * (right ? 3.8 : 3.18)],
        [t + 38, x + s * (right ? 3 : 2.41)],
        [t + 57, x - s * 0.55],
        [100, x],
      ]
        .map(([p, l]) => `${p}%{d:path("M20 ${y}H${l}")}`)
        .join(""),
    );
  }
  move(
    4,
    `16%{transform:translateX(${-1.54 * s}px) scaleX(.77)}34%{transform:translateX(${2.35 * s}px) scaleX(1.14)}50%{transform:translateX(${1.33 * s}px)}69%{transform:translateX(${-0.66 * s}px)}`,
  );
}
for (const [i, dir] of [
  "bottom",
  "left",
  "right",
  "top",
  "bottom-left",
  "bottom-right",
  "top-left",
  "top-right",
].entries()) {
  const { move } = score("inner-shadow-" + dir, 2500);
  const s = i % 2 ? 1 : -1;
  move(
    2,
    `13%{transform:rotate(${-s * 18}deg) scale(.78)}32%{transform:rotate(${s * 105}deg)}51%{transform:rotate(${s * 251}deg) scale(.69)}71%{transform:rotate(${s * 376}deg)}85%{transform:rotate(${s * 354}deg) scale(.94)}100%{transform:rotate(${s * 360}deg)}`,
    12,
    12,
  );
}
{
  const { move, ink } = score("input-search", 2780);
  move(
    [2, 3],
    "14%{transform:translate(1px,-1.82px) rotate(28deg) scale(.88)}28%{transform:translate(-1.91px,1.43px) rotate(64deg) scale(.89)}42%{transform:translate(-1.72px,-2.45px) rotate(-31deg) scale(.94)}57%{transform:translate(1.6px,-1.3px) rotate(36deg) scale(.91)}71%{transform:translate(-1.31px,.36px) rotate(-14deg)}84%{transform:translate(-.81px,-1.23px) rotate(17deg)}",
    18,
    18,
  );
  move(
    1,
    "21%,52%{transform:translate(-1.53px,-1.68px) scale(.91)}75%{transform:translateY(.42px)}",
  );
  ink(
    "M7 10.5h4",
    "11%,74%{opacity:0;transform:scaleX(.03)}28%,52%{opacity:1;transform:none}",
    7,
    10.5,
    1.72,
  );
}
pose(
  "jacket",
  2540,
  [
    [0, 8],
    [18, 6.4],
    [41, 15.16],
    [52, 14.6],
    [69, 6.1],
    [83, 9.27],
    [100, 8],
  ],
  (y) => [`M16 3L12 ${y}L8 3`, `M12 19V${y}`],
  [1, 5],
);
{
  // Let the points of the upper and lower triangles open in
  // succession. The valleys stay on a continuous closed path.
  const { carry } = pose(
    "jewish-star",
    2570,
    [
      [0, 1, 1],
      [16, 0.68, 0.93],
      [34, 1.02, 0.67],
      [53, 0.69, 1.01],
      [72, 1, 0.92],
      [100, 1, 1],
    ],
    (u, d) => [
      `M12 ${12 - 10 * u}L15 7L${12 + 9 * d} ${12 - 5 * d}L18 12L${12 + 9 * u} ${12 + 5 * u}L15 17L12 ${12 + 10 * d}L9 17L${12 - 9 * u} ${12 + 5 * u}L6 12L${12 - 9 * d} ${12 - 5 * d}L9 7Z`,
    ],
  );
  carry(
    "16%{transform:rotate(-10deg) scale(.9)}34%{transform:rotate(28deg) scale(.97)}53%{transform:rotate(65deg) scale(.92)}72%{transform:rotate(108deg)}86%{transform:rotate(124deg)}100%{transform:rotate(120deg)}",
    12,
    12,
  );
}

// Vary the two sides of the join as a single continuous outline.
// Both corner controls stay tangent to the rails in the round variant.
for (const [name, rest] of [
  ["bevel", 7],
  ["round", 8],
  ["straight", 2],
]) {
  const poses =
    name === "straight"
      ? [
          [0, rest, 4, 20],
          [18, rest, 7.9, 18.8],
          [34, rest, 1.95, 16.77],
          [55, rest, 4.68, 22],
          [73, rest, 3.7, 19.1],
          [100, rest, 4, 20],
        ]
      : [
          [0, rest, 4, 20],
          [17, 2, 5.6, 18.4],
          [37, 10.4, 2.43, 21.57],
          [57, 4, 3.6, 20.4],
          [74, rest + 1.5, 4.6, 19.4],
          [100, rest, 4, 20],
        ];
  pose("join-" + name, 2490, poses, (r, x, y) => {
    const k = name === "bevel" ? 0.16 : 0.5523;
    const a = +(4 + r).toFixed(3),
      b = +(20 - r).toFixed(3),
      c = +(r * k).toFixed(3);
    return [
      `M6 ${x}H9Q11 ${x} 11 ${x + 2}V12Q11 13 12 13H${y - 2}Q${y} 13 ${y} 15V18Q${y} 20 ${y - 2} 20H${a}C${a - c} 20 4 ${b + c} 4 ${b}V${x + 2}Q4 ${x} 6 ${x}Z`,
    ];
  });
}
pose(
  "joker",
  2630,
  [
    [0, 0, 0, 0],
    [16, 2.48, -1.45, -1.12],
    [35, -2.56, 2.25, 1.51],
    [52, 1.71, -2.34, -0.81],
    [68, -1.36, 1.22, 0.54],
    [82, 0.56, -0.52, -0.32],
    [100, 0, 0, 0],
  ],
  (l, r, x) => {
    const ear = (s, d) =>
      `M12 16Q${12 + 2.5 * s} ${8 + d} ${12 + 6 * s} ${8 + d}Q${12 + 8.5 * s} ${8 + d} ${12 + 9 * s} ${10 + d}Q${12 + 6.5 * s} ${10 + d} ${12 + 5 * s} 16`;
    return [
      "M5 17.5Q5 16 6.5 16H17.5Q19 16 19 17.5Q19 19 17.5 19H6.5Q5 19 5 17.5Z",
      ear(-1, l),
      ear(1, r),
      `M9.0084 ${9.6928 + l * 0.7884}Q${12 + x} 1.6 14.9916 ${9.6928 + r * 0.7884}`,
    ];
  },
);
{
  const { move } = score("kerning", 2380);
  for (const i of [1, 2]) {
    const s = i === 1 ? 1 : -1;
    move(
      i,
      `15%{transform:translateX(${s * 1.31}px)}32%{transform:translateX(${-s * 2.7}px)}53%{transform:translateX(${-s * 2.23}px)}72%{transform:translateX(${s * 0.65}px)}`,
    );
  }
  move(
    3,
    "12%{transform:scaleY(.87)}27%,56%{transform:scaleY(.05);opacity:0}76%{transform:scaleY(1.13);opacity:1}",
  );
}
{
  const { move, dot } = score("keyframe", 2490);
  move(
    1,
    "15%{transform:translateX(-3.7px) scale(.76)}36%{transform:translateX(3.7px) scale(.86)}58%{transform:translateX(-1.51px) scale(1.16)}77%{transform:translateX(.43px) scale(.93)}",
  );
  dot(2.7, 12, 1.16, "18%,52%{opacity:0}29%,39%{opacity:1}");
  dot(21.3, 12, 1.16, "45%,80%{opacity:0}55%,66%{opacity:1}");
}
for (const dir of ["center", "horizontal", "vertical"]) {
  const { move } = score("keyframe-align-" + dir, 2520);
  const center = dir === "center",
    x = dir === "vertical" ? 0 : 2.62,
    y = dir === "horizontal" ? 0 : -2.28;
  move(
    dir === "horizontal" ? 1 : 2,
    `17%{transform:translate(${x}px,${y}px) scale(.79)}37%{transform:translate(${-x * 0.76}px,${-y * 0.76}px) scale(.82)}56%{transform:translate(${x * 0.15}px,${y * 0.15}px)}71%{transform:scale(.87)}85%{transform:scale(1.05)}`,
    12,
    12,
  );
  for (const j of center ? [1, 3, 4, 5] : dir === "horizontal" ? [2, 3] : [1, 3]) {
    const t = j > 3 ? 9 : 0;
    move(
      j,
      `12%,${42 + t}%{opacity:.5;transform:scale(.61)}${55 + t}%{opacity:1;transform:scale(1.12)}${71 + t}%{transform:scale(.83)}`,
    );
  }
}
