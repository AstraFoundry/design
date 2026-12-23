import { pose, score, trace } from "./score.mjs";
{
  const { move, carry } = pose(
    "sticker-smile",
    2920,
    [
      [0, 4.81, 1],
      [17, 3.34, -0.57],
      [36, 5.32, 1.21],
      [51, 4.51, 0.36],
      [69, 5.41, 1.46],
      [83, 4.1, 0.62],
      [100, 4.81, 1],
    ],
    (r, a) => {
      const edge = 17.81 - r,
        reach = (12 + edge) / 2;
      return [
        `M21 12C20.181 ${reach} 18.777 ${edge} 17.81 ${edge}a${r} ${r} 0 0 0 ${-r} ${r}C${edge} 18.776 ${reach} 20.18 12 21`,
        `M7.81 14q1.42 ${a * 1.76} ${3 - (r - 4.81) * 0.61} ${a * 0.61}`,
      ];
    },
    [1, 5],
  );
  carry(
    "16%{transform:rotate(-11deg) scale(.89)}35%{transform:rotate(12deg)}53%{transform:rotate(-6deg) scale(.92)}73%{transform:rotate(4deg)}",
    12,
    12,
  );
  for (const j of [3, 4])
    move(
      j,
      `15%{transform:translateX(-.82px)}29%{transform:scale(1.16,.19)}42%{transform:translateX(-1.11px)}56%{transform:scale(1.21,${j === 3 ? 0.21 : 1})}71%{transform:translateX(-1.19px)}`,
    );
}
{
  const { carry, move } = score("storm", 3150);
  carry(
    "14%{transform:rotate(-19deg) scale(.83)}26%{transform:rotate(47deg) scale(.89);animation-timing-function:linear}63%{transform:rotate(631deg) scale(.91)}81%{transform:rotate(733deg) scale(.97)}100%{transform:rotate(720deg)}",
    12,
    12,
  );
  move(
    1,
    "12%{transform:scale(.68)}26%{transform:scale(1.18)}41%{transform:scale(.54)}59%{transform:scale(1.11)}72%{transform:scale(.81)}",
  );
}
pose(
  "stretching",
  3210,
  [
    [0, 0, 0, 9.5, 9.5, 11, 11.5],
    [16, -2.35, -0.87, 8.53, 10.31, 10, 12.34],
    [39, 2.74, 1.78, 12.53, 8, 10.84, 4.26],
    [51, 2.03, 1.11, 11.73, 8.72, 10.76, 5.39],
    [67, 3.52, 2.33, 13.37, 7.26, 11.15, 3.71],
    [81, -0.83, 0.13, 9.12, 8.24, 10.11, 10.63],
    [100, 0, 0, 9.5, 9.5, 11, 11.5],
  ],
  (x, y, a, b, u, v) => [
    `M${14 + x} ${5 + y}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`,
    `M5 20L${10 + x * 0.39} 19.5l1 -2`,
    `M18 20V15H${12.5 + x * 0.54}L${15 + x} ${8.5 + y}L${a} ${b}L${u} ${v}`,
  ],
);
{
  const { move } = score("sun-arrow-up", 2600);
  move(
    [1, 2, 3, 4, 5, 6, 7, 8],
    "13%{transform:rotate(-9deg) scale(.84)}33%{transform:rotate(41deg) scale(1.1)}49%{transform:rotate(61deg) scale(.91)}67%{transform:rotate(98deg) scale(1.06)}100%{transform:rotate(90deg)}",
    12,
    12,
  );
  move(
    [9, 10],
    "15%{transform:translateY(1.02px) scale(.81,.59)}34%{transform:translateY(-1.84px) scale(.96)}51%{transform:translateY(.46px) scale(.81,.66)}68%{transform:translateY(-1.06px) scale(.86)}",
    12,
    12,
  );
}
{
  const { move } = score("sun-electricity", 2880);
  move(
    [1, 2, 3, 4, 5, 6],
    "16%{transform:scale(.76)}32%{transform:scale(1.08)}46%{transform:scale(.82)}62%{transform:scale(1.03)}79%{transform:scale(.91)}",
    12,
    12,
  );
  trace(move, 7, 25, 43);
}
for (const high of [false, true]) {
  const { move } = score(high ? "sun-high" : "sun-low", 2810);
  move(
    1,
    high
      ? "14%{transform:scale(.67)}34%{transform:scale(1.16)}53%{transform:scale(.86)}71%{transform:scale(1.11)}"
      : "13%{transform:scale(.87)}32%{transform:scale(.52)}51%{transform:scale(1.07)}73%{transform:scale(.76)}",
  );
  // Keep all eight rays on one clock so neighbouring spokes cannot merge.
  const s = high ? 1 : -1;
  move(
    [2, 3, 4, 5, 6, 7, 8, 9],
    `11%{transform:rotate(${-13 * s}deg) scale(.84)}29%{transform:rotate(${67 * s}deg) scale(1.08)}49%{transform:rotate(${111 * s}deg) scale(.96)}67%{transform:rotate(${188 * s}deg) scale(1.02)}100%{transform:rotate(${180 * s}deg)}`,
    12,
    12,
  );
}
{
  const { move } = score("sun-wind", 2840);
  move(
    [1, 2, 3, 4, 5, 6, 7],
    "14%{transform:translate(1px,.13px) scale(.88)}32%{transform:translate(-1.57px,-.41px) rotate(-3deg) scale(.88)}48%{transform:translate(-.61px,-.53px) scale(.93)}66%{transform:translate(-1.32px,-1px) rotate(-8deg) scale(.84)}",
    11,
    12,
  );
  trace(move, 8, 14, 46);
  trace(move, 9, 31, 47);
}
{
  const { move, carry } = pose(
    "sunglasses",
    2870,
    [
      [0, 0],
      [17, 1.51],
      [35, -1.21],
      [52, 0.37],
      [71, 1.26],
      [84, -0.74],
      [100, 0],
    ],
    (d) =>
      [3, 14].map(
        (x) =>
          `M${x + 1.0 + d * 0.64} 14l${4.5 - Math.abs(d) * 0.57} ${4.5 - Math.abs(d) * 0.57}`,
      ),
    [6, 7],
  );
  carry(
    "14%{transform:translateY(-1.21px) rotate(-8deg) scale(.86)}33%{transform:translateY(2.22px) rotate(5deg) scale(.83)}51%{transform:translateY(1.42px) rotate(-3deg) scale(.97)}72%{transform:translateY(-.73px) rotate(4deg) scale(.92)}",
    12,
    12,
  );
  for (const i of [1, 2])
    move(
      i,
      `14%{transform:scaleY(.71)}36%{transform:scaleY(.47)}53%{transform:scaleY(.66)}71%{transform:scaleY(.9)}`,
      i === 1 ? 3 : 21,
      14,
    );
}
{
  const { move } = pose(
    "swimmer",
    3050,
    [
      [0, 6, 11, 10, 9, 0, 0],
      [15, 6.37, 6.5, 8.41, 4.36, 0.27, -0.91],
      [28, 4.1, 11.46, 8.43, 8.28, -0.93, 0.73],
      [41, 9.2, 13.11, 10.36, 10.91, 0.73, 0.26],
      [55, 8.21, 5.91, 8.85, 4.61, 0.27, -1.12],
      [69, 4.31, 11.83, 8.81, 8.13, -0.87, 0.86],
      [83, 8.53, 12.68, 10.21, 10.13, 0.76, 0.32],
      [100, 6, 11, 10, 9, 0, 0],
    ],
    (x, y, a, b, u, v) => [
      `M${14 + u} ${8 + v}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`,
      `M${x} ${y}L${a} ${b}L${13.5 + u - 0.58 * Math.abs(v)} ${12 + v}L12 14`,
    ],
  );
  // Move the water independently of the recovery stroke.
  move(
    3,
    Array.from({ length: 25 }, (_, j) => {
      const t = j / 24;
      let d = "";
      for (let i = 0; i <= 18; i++) {
        const x = 3 + i,
          a = ((x - 4) * Math.PI) / 4 + t * 4 * Math.PI;
        const y =
            16 +
            Math.cos(a) +
            (1 - Math.cos(4 * Math.PI * t)) * 1.09 +
            0.86 * Math.sin(t * Math.PI),
          slope = (-Math.sin(a) * Math.PI) / 4;
        const point = (offset) =>
          [x + offset, y + offset * slope].map((v) => Number(v.toFixed(3))).join(" ");
        d += i ? " " + point(-1 / 3) + " " + point(0) : "M" + point(0);
        if (i < 18) d += "C" + point(1 / 3);
      }
      return `${100 * t}%{d:path("${d}");animation-timing-function:linear}`;
    }).join(""),
  );
}
