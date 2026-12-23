import { score, pose } from "./score.mjs";
{
  const { carry } = score("leaf-maple", 2900);
  carry(
    "13%{transform:translate(.82px,-1.31px) rotate(12deg) scale(.91)}31%{transform:translate(-1.3px,-1.42px) rotate(-29deg) scale(.82)}53%{transform:translate(1.57px,.66px) rotate(27deg) scale(.81)}72%{transform:translate(-1px,1.61px) rotate(-16deg) scale(.9)}87%{transform:translate(.43px,.94px) rotate(5deg) scale(.94)}",
    12,
    12,
  );
}
{
  const { move, carry } = score("lego", 2640);
  carry(
    "15%{transform:translateY(.52px) scale(1.06,.86)}33%{transform:translateY(-1.55px) rotate(-7deg) scale(.94)}49%{transform:translateY(.84px) scale(1.08,.86)}65%{transform:translateY(-.78px) rotate(4deg) scale(.98)}",
    12,
    12,
  );
  for (const i of [1, 2])
    move(
      i,
      i === 1
        ? "13%,26%{transform:translateX(-.9px)}38%{transform:translateX(.73px)}53%{transform:scale(1.42,.32)}69%{transform:translateX(.74px)}"
        : "13%,26%{transform:translateX(-.9px)}38%{transform:translateX(.73px)}53%{transform:scale(1.42,.32)}64%{transform:scaleY(1.08)}72%,79%{transform:scale(1.55,.28)}",
    );
  move(
    3,
    "14%{transform:scale(1,.47)}33%{transform:scale(1.19,1.34)}49%{transform:scale(.83,.69)}72%{transform:rotate(-8deg) scale(1.18,1.23)}",
  );
}
{
  const { carry, dot } = score("lemon", 2580);
  carry(
    "16%{transform:translate(.65px,-1px) rotate(28deg) scale(.87)}31%{transform:translateY(-2.47px) rotate(42deg) scale(.91)}42%{transform:translateY(-2.47px) scale(.67,1.09) rotate(45deg)}56%{transform:translateY(-2.37px) rotate(45deg) scale(.96)}69%{transform:translateY(-2.13px) scale(.76,1.04) rotate(40deg)}84%{transform:translateY(-1.13px) rotate(16deg) scale(.88)}",
    10.46,
    10.46,
  );
  for (const [t, x] of [
    [38, 10.46],
    [65, 11.3],
  ])
    dot(
      x,
      18.15,
      1.1,
      `${t}%{opacity:0;transform:scale(.38)}${t + 6}%{opacity:1;transform:translateY(1.59px)}${t + 13}%{opacity:1;transform:translateY(3.43px)}${t + 18}%,100%{opacity:0;transform:translateY(4.1px) scale(.46)}`,
    );
}
// Project two parallel rays through the glass. They meet at one focus
// for a convex lens and diverge for a concave lens.
for (const convex of [true, false]) {
  const { ink } = pose(
    convex ? "lens-convex" : "lens-concave",
    2740,
    [
      [0, 1],
      [17, 0.46],
      [36, 1.26],
      [51, 1.08],
      [67, 1.19],
      [83, 0.76],
      [100, 1],
    ],
    (k) => {
      const a = convex ? 2 : 5,
        b = convex ? 2 + 2.56 * k : 5 - 2.25 * k;
      const control = +(2 * b - a).toFixed(3);
      return [
        `M${13 - a} 3H${11 + a}q1 0 1 1Q${12 + control} 12 ${12 + a} 20q0 1 -1 1H${13 - a}q-1 0 -1 -1Q${12 - control} 12 ${12 - a} 4q0 -1 1 -1Z`,
      ];
    },
  );
  const top = convex ? 12 : 5.6;
  ink(
    `M1.8 9H12L22 ${top}M1.8 15H12L22 ${24 - top}`,
    "0%,6%{opacity:0;stroke-dasharray:24 24;stroke-dashoffset:24}21%{opacity:.58;stroke-dashoffset:13}38%,58%{opacity:.58;stroke-dashoffset:0}74%{opacity:.58;stroke-dashoffset:-13}85%,100%{opacity:0;stroke-dasharray:24 24;stroke-dashoffset:-24}",
    12,
    12,
    1.63,
  );
}
{
  const { move } = score("license", 2640);
  move(
    1,
    [
      [0, 17],
      [15, 14.65],
      [35, 18.28],
      [51, 16],
      [71, 17.85],
      [100, 17],
    ]
      .map(
        ([t, y]) =>
          `${t}%{d:path("M15 ${y + 4}H6a3 3 0 0 1 -3 -3v-1h10v2a2 2 0 0 0 4 0V5a2 2 0 1 1 2 2h-2M19 3H8a3 3 0 0 0 -3 3V${y}")}`,
      )
      .join(""),
  );
  for (const j of [0, 1]) {
    const t = 12 + j * 12;
    move(
      2 + j,
      `${t}%{transform:scaleX(.38)}${t + 21}%{transform:scaleX(1.56)}${t + 38}%{transform:scaleX(.68)}${t + 52}%{transform:scaleX(1.17)}`,
      10.8,
      7 + 4 * j,
    );
  }
}
const round = (x) => +x.toFixed(3);
// Recompute both tangent ends as the control points move.
pose(
  "line",
  2660,
  [
    [0, 6, 18, 18, 6],
    [17, 5, 12.5, 18.7, 8],
    [35, 6.5, 5.6, 17.5, 17.6],
    [55, 4, 9.7, 19.4, 12.6],
    [74, 7.8, 19, 16, 4.5],
    [100, 6, 18, 18, 6],
  ],
  (x, y, u, v) => {
    const d = Math.hypot(u - x, v - y),
      a = (2 * (u - x)) / d,
      b = (2 * (v - y)) / d;
    return [x, u]
      .map((cx, i) => `M${cx - 2} ${i ? v : y}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`)
      .concat(`M${round(x + a)} ${round(y + b)}L${round(u - a)} ${round(v - b)}`);
  },
);
{
  const { move } = score("line-dashed", 2300);
  for (const [j, i] of [1, 3, 2].entries()) {
    const t = 5 + j * 12;
    move(
      i,
      `${t}%{transform:none}${t + 14}%{transform:translateY(-2.31px) scaleX(1.68)}${t + 26}%{transform:translateY(1.41px) scaleX(.68)}${t + 42}%{transform:translateY(-.67px) scaleX(1.19)}${t + 57}%{transform:none}`,
    );
  }
}
{
  const { move } = score("line-dotted", 2460);
  for (let i = 0; i < 5; i++) {
    const t = 3 + i * 8;
    move(
      i + 1,
      `${t}%{transform:none}${t + 11}%{transform:translateY(-3.13px) scale(1.33)}${t + 22}%{transform:translateY(1.89px) scale(.87)}${t + 35}%{transform:translateY(-1.54px) scale(1.19)}${t + 47}%{transform:translateY(.61px)}${t + 58}%{transform:none}`,
    );
  }
}
