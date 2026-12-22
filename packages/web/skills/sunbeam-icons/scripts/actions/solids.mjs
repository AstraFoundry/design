import { score } from "./score.mjs";
const round = (x) => +x.toFixed(3);

// Compute all incident edges from the same projected vertices. Linear
// interpolation between poses then preserves the joints on every frame.
function pose(name, ms, frames, draw) {
  const a = score(name, ms);
  const states = frames.map(([t, ...v]) => [t, draw(...v)]);
  states[0][1].forEach((_, j) =>
    a.move(j + 1, states.map(([t, row]) => `${t}%{d:path("${row[j]}")}`).join("")),
  );
  return a;
}
{
  const { ink } = pose(
    "helicopter-landing",
    2520,
    [
      [0, 8, 16],
      [18, 6, 13],
      [37, 10.6, 17.3],
      [51, 7.6, 15.3],
      [66, 9.1, 16.6],
      [100, 8, 16],
    ],
    (a, b) => [
      "M3 5Q3 3 5 3H19Q21 3 21 5V19Q21 21 19 21H5Q3 21 3 19Z",
      `M9 ${a}V${b}M15 ${a}V${b}M9 ${(a + b) / 2}H15`,
    ],
  );
  for (const s of [-1, 1])
    ink(
      `M${12 + 5 * s} 16l${s * 1.6} -1.5`,
      `24%,55%,83%{opacity:0;transform:translate(${-s}px,1px)}39%,68%{opacity:1;transform:translate(${s * 0.73}px,-1.3px)}`,
      12,
      16,
      1.55,
    );
}
{
  // Slide the visor along the shell. Both ends follow its radius.
  const rim = (y) => round(12 + Math.sqrt(81 - (13 - y) ** 2));
  pose(
    "helmet",
    2470,
    [
      [0, 9, 16, 10],
      [15, 10, 17, 9.4],
      [40, 6, 10.4, 10.6],
      [56, 6.4, 11.3, 10.2],
      [74, 9.68, 16.8, 9.7],
      [85, 8.57, 15.34, 10],
      [100, 9, 16, 10],
    ],
    (a, b, x) => [
      "M12 4A9 9 0 0 1 17.657 20H6.343A9 9 0 0 1 12 4Z",
      `M${rim(a)} ${a}H${x + 1}Q${x - 0.6} ${a} ${x} ${a + 1.6}Q${x + 1.2} ${b} ${rim(b)} ${b}`,
    ],
  );
}
{
  const { carry } = pose(
    "hemisphere",
    2550,
    [
      [0, 3],
      [17, 1.11],
      [39, 5.82],
      [58, 2.12],
      [76, 3.85],
      [100, 3],
    ],
    (r) => [
      `M3 9C3 ${round(9 - 1.333 * r)} 21 ${round(9 - 1.333 * r)} 21 9C21 ${round(9 + 1.333 * r)} 3 ${round(9 + 1.333 * r)} 3 9Z`,
      "M3 9A9 9 0 0 0 21 9",
    ],
  );
  carry(
    "17%{transform:translateY(1.4px) rotate(-19deg)}39%{transform:translateY(-.28px) rotate(16deg)}58%{transform:rotate(-9deg)}76%{transform:rotate(5deg)}",
    12,
    9,
  );
}
pose(
  "hexagon-3d",
  2690,
  [
    [0, 12, 12, 4],
    [16, 11, 12.5, 3.2],
    [35, 12, 11.2, 5.12],
    [54, 13.7, 12, 3.4],
    [71, 11.22, 12.6, 3.89],
    [100, 12, 12, 4],
  ],
  (x, y, r) => {
    const a = round(x - r),
      b = round(x + r),
      u = round(y - r),
      v = round(y + r),
      c = round(y - r / 2),
      d = round(y + r / 2);
    return [
      "M12 3L20 7.5V16.5L12 21L4 16.5V7.5Z",
      `M4 7.5L${a} ${c}M20 7.5L${b} ${c}M12 21L${x} ${v}`,
      `M${x} ${u}V${y}L${a} ${d}M${x} ${y}L${b} ${d}`,
      `M${x} ${v}L${b} ${d}V${c}L${x} ${u}L${a} ${c}V${d}Z`,
    ];
  },
);
{
  const { move } = score("hexagon-asterisk", 2480);
  move(
    1,
    "17%{transform:rotate(8deg) scale(.91)}49%{transform:rotate(-65deg)}69%{transform:rotate(-56deg) scale(.94)}100%{transform:rotate(-60deg)}",
    12,
    12,
  );
  move(
    [2, 3, 4],
    "16%{transform:rotate(-22deg) scale(.75)}38%{transform:rotate(83deg) scale(1.36)}64%{transform:rotate(201deg) scale(.82)}83%{transform:rotate(174deg)}100%{transform:rotate(180deg)}",
    12,
    12,
  );
}
pose(
  "hexagonal-prism",
  2560,
  [
    [0, 8, 16, 10, 21],
    [16, 9.6, 17.4, 8, 20],
    [37, 6.32, 14, 12.7, 21.5],
    [58, 8.8, 17.68, 10.3, 19.7],
    [76, 7.4, 15.6, 9.3, 21.2],
    [100, 8, 16, 10, 21],
  ],
  (l, r, y, b) => {
    const m = round((y + 3) / 2),
      end = round(b - y + m);
    return [
      `M3 ${m}L${24 - r} 3H${24 - l}L21 ${m}V${end}L${r} ${b}H${l}L3 ${end}Z`,
      `M3 ${m}L${l} ${y}H${r}L21 ${m}M${l} ${y}V${b}M${r} ${y}V${b}`,
    ];
  },
);
pose(
  "hexagonal-pyramid",
  2420,
  [
    [0, 12, 2.4, 7, 17],
    [17, 10, 4.46, 8.3, 17.9],
    [38, 14.4, 1.68, 5.8, 14.4],
    [59, 10.9, 3.45, 9.5, 18.5],
    [78, 12.53, 2.22, 6.4, 16.62],
    [100, 12, 2.4, 7, 17],
  ],
  (x, y, l, r) => [`M${x} ${y}L3 17L${l} 21H${r}L21 17ZM${l} 21L${x} ${y}L${r} 21`],
);
pose(
  "hexagons",
  2570,
  [
    [0, 4, 11, 13, 18, 12],
    [15, 6, 12, 14, 19, 11],
    [33, 1.6, 9, 12, 17, 13],
    [52, 4, 10, 11.7, 18, 10.6],
    [71, 5, 12, 14, 19, 13.1],
    [100, 4, 11, 13, 18, 12],
  ],
  (y, h, j, b, x) => [
    `M4 ${b}V${j}L8 ${h}L${x} ${j}V${b}L8 ${b + 2}ZM8 ${h}V${y + 2}L12 ${y}L16 ${y + 2}V${h}M${x} ${j}L16 ${h}L20 ${j}V${b}L16 ${b + 2}L${x} ${b}`,
  ],
);
{
  const node = (x, y) => `M${x - 2} ${y}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`;
  pose(
    "hierarchy",
    2640,
    [
      [0, 5, 13, 5, 19, 19, 19],
      [15, 7.6, 14.6, 6.7, 19, 17.3, 19],
      [32, 3.6, 10, 4, 15.4, 16.8, 19.4],
      [49, 5.4, 11.5, 6, 20, 20, 15.5],
      [65, 4.45, 13, 4.2, 18, 18, 20],
      [82, 5.2, 12.33, 5.4, 19.38, 19.7, 18.3],
      [100, 5, 13, 5, 19, 19, 19],
    ],
    (a, j, x, y, u, v) => {
      const end = (p, q) => {
        const d = Math.hypot(p - 12, q - j);
        return `${round(p - (2 * (p - 12)) / d)} ${round(q - (2 * (q - j)) / d)}`;
      };
      return [
        node(12, a),
        node(x, y),
        node(u, v),
        `M12 ${a + 2}V${j}L${end(x, y)}M12 ${j}L${end(u, v)}`,
      ];
    },
  );
}
{
  const { move, ink } = score("highlight", 2560);
  move(
    [1, 2, 3],
    "15%{transform:translate(-1px,-1.72px) rotate(-4deg) scale(.9)}24%{transform:translate(-.72px,1.5px) scale(.92)}51%{transform:translate(6.5px,1.5px) rotate(-12deg) scale(.77)}65%{transform:translate(6.2px,-.54px) rotate(-8deg) scale(.79)}82%{transform:translate(-.42px,-.86px) scale(.96)}",
    3,
    19,
  );
  ink(
    "M2.3 20.5H9.5",
    "23%{opacity:0;transform:scaleX(.01)}27%{opacity:1}51%,69%{transform:none;opacity:1}84%{opacity:0}",
    2.3,
    20.5,
    2.02,
  );
  move(
    4,
    "17%,57%{transform:translate(1.3px,1.5px) scale(.87)}76%{transform:translate(-1.6px,-.7px) rotate(8deg)}",
    17,
    17,
  );
}
{
  const { move, carry } = score("horse", 2680);
  carry(
    "14%{transform:translate(.6px,.7px) rotate(5deg) scale(.93)}31%{transform:translate(-.4px,-1.84px) rotate(7deg)}49%{transform:translate(-.95px,.62px) rotate(-7deg) scale(.94)}65%{transform:translate(.38px,-1.19px) rotate(5deg) scale(.97)}81%{transform:translate(.47px,.42px) rotate(-3deg)}",
    12,
    12,
  );
  const stride = [
    [0, 0, 0],
    [14, 1.38, -1.35],
    [31, -2.52, 2.17],
    [49, 1.65, -1.51],
    [65, -1.96, 1.65],
    [81, 0.94, -0.5],
    [100, 0, 0],
  ];
  move(
    1,
    stride
      .map(
        ([t, f, r]) =>
          `${t}%{d:path("M7 10L${6 + f} 18Q${5.9 + f} 20 ${7.5 + f} 20Q${9 + f} 20 ${9.5 + f} 18.7L11 15H15L${16.5 + r} 18.7Q${17 + r} 20 ${18.5 + r} 20Q${20 + r} 20 ${20 + r} 18L19 9H11C11 6 8 4 5 4L2 10L4 12Z")}`,
      )
      .join(""),
  );
  move(
    2,
    "15%{transform:rotate(18deg)}32%{transform:rotate(-38deg) scale(.7)}48%{transform:rotate(21deg)}66%{transform:rotate(-24deg) scale(.85)}82%{transform:rotate(12deg)}",
    19,
    9,
  );
}
{
  const { carry } = score("horse-toy", 2800);
  carry(
    "15%{transform:translate(-.83px,-.55px) rotate(-14deg)}35%{transform:translate(1px,-.81px) rotate(18deg)}54%{transform:translate(-.78px,-.42px) rotate(-12deg)}72%{transform:translate(.56px,-.2px) rotate(8deg)}86%{transform:rotate(-3deg)}",
    12,
    12,
  );
}
{
  const { move, ink } = score("horseshoe", 2650);
  move(
    1,
    "16%{transform:translateY(1px) rotate(15deg) scale(.87)}35%{transform:translateY(-2px) rotate(-93deg) scale(.76)}51%{transform:translateY(-1.65px) rotate(-221deg) scale(.72)}69%{transform:translateY(.6px) rotate(-369deg) scale(.93)}82%{transform:rotate(-356deg) scale(.98)}100%{transform:rotate(-360deg)}",
    12,
    12,
  );
  ink("M2.5 20l1-2M20 21l2-2", "44%,69%{opacity:0}52%,59%{opacity:1}", 12, 12, 1.5);
}
