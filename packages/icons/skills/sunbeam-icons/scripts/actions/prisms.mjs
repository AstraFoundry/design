import { pose, score, trace } from "./score.mjs";
{
  const { carry, move } = score("plunger", 2590);
  carry(
    "14%{transform:translate(.91px,-.91px) rotate(-8deg) scale(.89)}32%{transform:translate(-1px,1px) scale(.91)}43%{transform:translate(.64px,-.64px) scale(.94)}58%{transform:translate(-.76px,.76px) scale(.93)}74%{transform:rotate(4deg) scale(.95)}",
    12,
    12,
  );
  move(
    1,
    "13%{transform:none}32%{transform:translate(-1.83px,1.83px)}46%{transform:none}59%{transform:translate(-1.29px,1.29px)}74%{transform:none}",
  );
  move(
    2,
    "13%,46%,74%{transform:rotate(45deg) scale(1,1) rotate(-45deg)}32%{transform:rotate(45deg) scale(1,.42) rotate(-45deg)}59%{transform:rotate(45deg) scale(1,.59) rotate(-45deg)}",
    7.25,
    16.75,
  );
}
for (const two of [false, true]) {
  const { move } = score(two ? "plus-equal" : "plus-minus", 2470);
  move(
    [1, 2],
    "15%{transform:rotate(-18deg) scale(.71)}33%{transform:rotate(73deg) scale(1.12)}52%{transform:rotate(121deg) scale(.74)}71%{transform:rotate(194deg)}100%{transform:rotate(180deg)}",
    7,
    7,
  );
  for (let i = 3; i <= (two ? 4 : 3); i++) {
    const t = (i - 3) * 13;
    move(
      i,
      `${t + 16}%{transform:scaleX(.33)}${t + 37}%{transform:scaleX(1.24)}${t + 55}%{transform:scaleX(.71)}${t + 71}%{transform:scaleX(1.06)}`,
    );
  }
  trace(move, two ? 5 : 4, 19, 41);
}
// The inner button and both halves of the seam roll as one,
// then the button depresses about its centre.
{
  const { carry } = pose(
    "pokeball",
    2670,
    [
      [0, 3],
      [23, 2.67],
      [44, 3.12],
      [57, 2.34],
      [74, 3.21],
      [100, 3],
    ],
    (r) => [
      `M${12 - r} 12a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`,
      `M3 12H${12 - r}`,
      `M${12 + r} 12H21`,
    ],
    [2, 3, 4],
  );
  carry(
    "14%{transform:translateX(-1.26px) rotate(-26deg) scale(.91)}34%{transform:translateX(1.33px) rotate(152deg) scale(.88)}52%{transform:translateY(.74px) rotate(193deg) scale(1.04,.89)}74%{transform:rotate(359deg) scale(.97)}87%{transform:rotate(366deg)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
}
{
  const { carry } = score("poker-chip", 2940);
  carry(
    "15%{transform:translateY(.98px) scale(1,.84) rotate(-18deg)}31%{transform:translateY(-3.1px) scale(.93,.27) rotate(68deg)}47%{transform:translateY(-.84px) scale(.97,.92) rotate(163deg)}62%{transform:translateY(.53px) scale(.93,.26) rotate(267deg)}75%{transform:translateY(.73px) scale(1,.93) rotate(368deg)}87%{transform:rotate(354deg)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
}
{
  const { move, carry } = pose(
    "polaroid",
    2810,
    [
      [0, 0, 0],
      [16, 1, 1.18],
      [37, -1.06, -0.89],
      [58, -0.71, 0.66],
      [77, 0.46, -0.31],
      [100, 0, 0],
    ],
    (dx, dy) => {
      const x = 10 + dx,
        y = 9 + dy;
      return [
        `M4 12L${x - 3} ${y}c.928 -.893 2.072 -.893 3 0L14 13`,
        `M${x * 0.25 + 10.5} ${y * 0.25 + 9.75}L${15 + dx * 0.53} ${10 - dy * 0.48}c.928 -.893 2.072 -.893 3 0L20 12`,
      ];
    },
    [3, 4],
  );
  carry(
    "16%{transform:translateY(1.48px) rotate(-8deg) scale(.89)}39%{transform:translateY(-1.14px) rotate(11deg) scale(.94)}61%{transform:rotate(-5deg) scale(1.03)}77%{transform:rotate(3deg)}",
    12,
    12,
  );
  move(
    5,
    "19%{transform:translateX(.71px) scale(.68)}38%{transform:translateX(-.81px) scale(1.12)}56%{transform:translateX(-.26px) scale(.89)}",
  );
}
// Trim both ends of each edge at the circumference, never at
// the centre of the handle. This keeps the four counters clear.
pose(
  "polygon",
  2910,
  [
    [0, 12, 5, 19, 8, 5, 11, 15, 19],
    [17, 9, 6, 19.5, 5, 6, 16, 16, 18],
    [39, 5, 5, 19, 5, 5, 19, 19, 19],
    [53, 6, 7, 17, 4, 8, 17, 19, 14],
    [73, 13, 4, 18, 11, 4, 9, 10, 19],
    [100, 12, 5, 19, 8, 5, 11, 15, 19],
  ],
  (...coords) => {
    const p = [0, 2, 4, 6].map((i) => coords.slice(i, i + 2));
    const wire = (i, j) => {
      const [x, y] = p[i],
        [u, v] = p[j];
      const length = Math.hypot(u - x, v - y),
        dx = ((u - x) * 2) / length,
        dy = ((v - y) * 2) / length;
      return `M${x + dx} ${y + dy}L${u - dx} ${v - dy}`;
    };
    return [
      ...p.map(([x, y]) => `M${x - 2} ${y}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`),
      wire(2, 0),
      wire(0, 1),
      wire(1, 3),
      wire(3, 2),
    ];
  },
);
{
  const { move, carry } = score("poo", 2590);
  carry(
    "14%{transform:translateY(1.36px) scale(1.13,.74)}34%{transform:translateY(-1.23px) rotate(-11deg) scale(.89,1.09)}49%{transform:translateY(.77px) rotate(6deg) scale(1.12,.84)}67%{transform:rotate(-6deg) scale(.94,1.05)}80%{transform:rotate(3deg)}",
    12,
    12,
  );
  for (const j of [1, 2])
    move(
      j,
      `15%{transform:translateX(-.76px)}29%{transform:translateX(.61px)}43%{transform:scale(1.19,.28)}54%{transform:none}68%{transform:scale(1.24,${j === 1 ? 0.34 : 1})}80%{transform:none}`,
    );
  move(
    3,
    "14%{transform:scale(.68,.61)}32%{transform:scale(1.25,1.31)}49%{transform:scaleX(.71)}66%{transform:rotate(-13deg) scale(1.06)}",
  );
}
// The two wave fronts have the same phase. Four pixels of water
// separate the centre lines, including during the return.
{
  const { move } = score("pool", 2960);
  for (const i of [1, 2]) {
    const y = i === 1 ? 20 : 16;
    const frames = Array.from({ length: 25 }, (_, k) => {
      const t = k / 24,
        a = (t * 4 - Math.sin(t * 2 * Math.PI) * 0.29) * Math.PI;
      const level = (x) => y + Math.sin((x * Math.PI) / 4 - a);
      const slope = (x) => (Math.PI / 4) * Math.cos((x * Math.PI) / 4 - a);
      const pt = (x, offset = 0) =>
        [x + offset + 2, level(x) + slope(x) * offset]
          .map((v) => Number(v.toFixed(3)))
          .join(" ");
      let d = "M" + pt(0);
      for (let x = 0; x < 20; x += 2)
        d += `C${pt(x, 2 / 3)} ${pt(x + 2, -2 / 3)} ${pt(x + 2)}`;
      return `${100 * t}%{d:path("${d}");animation-timing-function:linear}`;
    });
    move(i, frames.join(""));
  }
  move(
    [3, 4, 5, 6],
    "16%{transform:translateY(-.56px)}38%{transform:translateY(.37px)}56%{transform:translateY(-.43px)}78%{transform:translateY(.12px)}",
    12,
    9,
  );
}
{
  const { move, ink } = score("prescription", 2490);
  ink(
    "M6 19v-16h4.5a4.5 4.5 0 1 1 0 9h-4.5",
    "0%{opacity:0}12%,66%{opacity:.36}81%{opacity:0}",
    12,
    12,
    2.0833,
  );
  trace(move, 1, 16, 49);
}
{
  const { move } = score("presentation-analytics", 2830);
  const charts = [
    [4, 1, 2],
    [1, 3.4, 1.42],
    [2, 2.38, 4.81],
    [4.96, 1.52, 3.19],
    [1.36, 4.76, 1.1],
    [4.36, 2.45, 3.94],
    [4, 1, 2],
  ];
  for (const [col, id] of [1, 3, 2].entries())
    move(
      id,
      charts
        .map(
          (row, j) =>
            `${[0, 15, 32, 48, 64, 81, 100][j]}%{d:path("M${9 + col * 3} 12v-${row[col]}")}`,
        )
        .join(""),
    );
}
{
  // Carry the central fold to a new horizontal position on both faces.
  pose(
    "prism",
    2890,
    [
      [0, 12, 9],
      [16, 8.18, 7.16],
      [37, 16.61, 8.43],
      [53, 14.58, 10.31],
      [74, 7.82, 8.24],
      [100, 12, 9],
    ],
    (x, y) => [
      `M${x} ${y - 0.1325}V21.9975`,
      `M19 17.17L${x + 1.02} 21.655Q${x} 22.34 ${x - 1.02} 21.655L5 17.17a2.5 2.5 0 0 1 -1 -2V4a1 1 0 0 1 1 -1H19a1 1 0 0 1 1 1V15.17a2.5 2.5 0 0 1 -1 2`,
      `M4.3 3.3L${x - 1.045} ${y - 0.514}Q${x} ${y + 0.249} ${x + 1.045} ${y - 0.514}L19.7 3.3`,
    ],
  );
}
{
  const { move } = score("prison", 2660);
  move(
    [3, 4, 5, 6, 7, 8],
    "16%{transform:translateX(.82px)}37%{transform:translateX(-2.69px)}56%{transform:translateX(-1.48px)}72%{transform:translateX(-2.31px)}",
    8,
    12,
  );
  for (const i of [1, 2])
    move(
      i,
      `18%{transform:translateX(${i === 1 ? 0.84 : 1.32}px)}39%{transform:translateX(${i === 1 ? 2.68 : 3.73}px)}57%{transform:translateX(${i === 1 ? 1.48 : 2.16}px)}76%{transform:translateX(${i === 1 ? 1.16 : 1.48}px)}`,
    );
}
{
  const { move } = score("prompt", 2700);
  move(
    1,
    "14%{transform:translateX(-1.77px) scale(.77)}32%{transform:translateX(1.53px) scale(1.07,.83)}49%{transform:translateX(-.82px) scale(.91)}69%{transform:translateX(1px)}",
  );
  move(
    2,
    "12%,17%{opacity:0;transform:scaleX(.17)}32%{opacity:1;transform:translateX(1.41px)}46%,52%{opacity:0;transform:scaleX(.17)}68%{opacity:1;transform:translateX(.86px)}81%{transform:scaleX(.71)}",
    13,
    17,
  );
}
{
  const { move, carry } = score("prong", 2580);
  carry(
    "16%{transform:rotate(14deg) scale(.86)}33%{transform:translate(-1px,-.51px) rotate(-18deg) scale(.94)}48%{transform:rotate(9deg) scale(.94)}67%{transform:rotate(-8deg)}",
    12,
    12,
  );
  move(
    3,
    "19%{transform:rotate(-14deg)}34%{transform:rotate(18deg)}47%{transform:rotate(-11deg)}61%{transform:rotate(13deg)}78%{transform:rotate(-6deg)}",
    10.2,
    10.2,
  );
}
{
  const { move } = score("propeller", 2860);
  move(
    [2, 3, 4],
    "12%{transform:rotate(-18deg) scale(.95)}22%{transform:rotate(39deg) scale(.94);animation-timing-function:linear}68%{transform:rotate(1031deg) scale(.94)}86%{transform:rotate(1094deg) scale(.94)}100%{transform:rotate(1080deg)}",
    12,
    13,
  );
}
{
  const { move, dot } = pose(
    "pump-bottle",
    2650,
    [
      [0, 3],
      [14, 2.27],
      [31, 5.32],
      [47, 3.62],
      [62, 4.81],
      [78, 2.73],
      [100, 3],
    ],
    (y) => [`M15 ${y}H9a2 2 0 0 0 -2 2`, `M12 ${y}V8`],
    [2, 3],
  );
  move(
    [4, 5],
    "26%{transform:scale(.74)}43%{transform:scale(1.16)}61%{transform:scale(.86)}77%{transform:scale(1.07)}",
    12,
    13,
  );
  dot(
    5.1,
    8,
    1.24,
    "31%{opacity:0;transform:translate(1.66px,-1px) scale(.23)}44%{opacity:1;transform:translate(-.89px,1.67px)}61%{opacity:1;transform:translate(-1.34px,6.33px) scale(.91,1.27)}73%{opacity:0;transform:translate(-1.4px,10px) scale(.51)}",
  );
}
