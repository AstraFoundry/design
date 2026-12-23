import { score } from "./score.mjs";

{
  const { move } = score("angle", 2290);
  // Follow the moving ray with the original four points on its arc.
  const poses = [
    [0, 0],
    [19, -24],
    [42, 14],
    [53, 11],
    [74, -13],
    [89, 5],
    [100, 0],
  ];
  const round = (x) => +x.toFixed(3);
  const rotate = (x, y, degrees) => {
    const a = (degrees * Math.PI) / 180;
    return `${round(3 + x * Math.cos(a) - y * Math.sin(a))} ${round(19 + x * Math.sin(a) + y * Math.cos(a))}`;
  };
  move(
    1,
    poses.map(([t, r]) => `${t}%{d:path("M21 19H3L${rotate(9, -15, r)}")}`).join(""),
  );
  for (const [i, [x, y]] of [
    [20.615, 15.171],
    [19.515, 11.771],
    [17.715, 8.671],
    [15.415, 5.971],
  ].entries()) {
    move(
      i + 2,
      poses
        .map(
          ([t, r]) =>
            `${t}%{d:path("M${rotate(x - 3, y - 19, (r * (i + 1)) / 5)}h.015")}`,
        )
        .join(""),
    );
  }
}
{
  const { move, dot } = score("api", 2110);
  // Request under the baseline, reply above the capitals.
  for (const [i, x, t] of [
    [[1, 4], 6.5, 2],
    [2, 14.5, 18],
    [3, 20, 34],
  ]) {
    const b = 77 - t;
    move(
      i,
      `${t}%{transform:none}${t + 7}%{transform:translateY(-2.55px)}${t + 14}%{transform:none}${b + 6}%{transform:translateY(2px)}${b + 17}%{transform:none}`,
      x,
      12,
    );
  }
  dot(
    5,
    19.5,
    1.2,
    "5%{opacity:0}12%{opacity:1;transform:none;animation-timing-function:linear}40%{opacity:1;transform:translateX(15px)}46%,100%{opacity:0;transform:translateX(15px)}",
  );
  dot(
    20,
    4.5,
    1.2,
    "42%{opacity:0}49%{opacity:1;transform:none;animation-timing-function:linear}80%{opacity:1;transform:translateX(-15px)}87%,100%{opacity:0;transform:translateX(-15px)}",
  );
}
{
  const { move, carry } = score("api-app", 2180);
  // Pull the four hooks apart before engaging the next quarter turn.
  carry(
    "17%{transform:rotate(-11deg) scale(.86)}46%{transform:rotate(94deg) scale(.88)}56%{transform:rotate(90deg)}82%{transform:rotate(-4deg) scale(.91)}",
    12,
    12,
  );
  for (const [i, [x, y]] of [
    [-1, 0],
    [0, 1],
    [1, 0],
    [0, -1],
  ].entries()) {
    const slide = (k) => `translate(${x * k}px,${y * k}px)`;
    move(
      i + 1,
      `17%,31%{transform:${slide(2.3)}}49%{transform:${slide(-0.39)}}56%{transform:none}71%{transform:${slide(1.52)}}90%{transform:none}`,
    );
  }
}
{
  const { move, ink } = score("api-book", 2520);
  move(
    [6, 7, 8, 9, 10, 11, 12],
    "12%{transform:rotate(-18deg)}37%{transform:rotate(146deg)}63%{transform:rotate(312deg)}83%{transform:rotate(371deg)}100%{transform:rotate(360deg)}",
    19.001,
    19,
  );
  for (const i of [0, 1, 2]) {
    const t = 9 + i * 19;
    ink(
      `M6 ${9 + i * 3}h${i === 2 ? 1.5 : 3}`,
      `${t}%{opacity:0;transform:scaleX(.12)}${t + 15}%,${67 + i * 6}%{opacity:1;transform:none}${81 + i * 6}%{opacity:0;transform:translateX(1px)}`,
      6,
      9 + i * 3,
      1.48,
    );
  }
}
{
  const { move, ink } = score("apps", 2160);
  // Install the fourth tile, then restore its add affordance.
  move(
    [4, 5],
    "17%{transform:scale(1.24)}35%,63%{transform:rotate(90deg) scale(.3);opacity:0}84%{transform:rotate(180deg) scale(1.1);opacity:1}100%{transform:rotate(180deg)}",
    17,
    7,
  );
  ink(
    "M15 4H19Q20 4 20 5V9Q20 10 19 10H15Q14 10 14 9V5Q14 4 15 4Z",
    "21%{opacity:0;transform:scale(.35)}36%{opacity:1;transform:scale(1.12)}48%,63%{opacity:1;transform:none}78%{opacity:0;transform:scale(.5)}",
    17,
    7,
    2.08,
  );
  for (const [i, x, y] of [
    [1, -1, 0],
    [2, -1, 1],
    [3, 0, 1],
  ]) {
    const t = i === 2 ? 40 : 30;
    move(
      i,
      `${t}%{transform:none}${t + 9}%{transform:translate(${x * 1.35}px,${y * 1.35}px)}${t + 20}%{transform:none}`,
    );
  }
}
{
  const { move } = score("archive-restore", 2290);
  move(
    1,
    "13%{transform:translateY(.66px)}27%,58%{transform:translateY(-3.2px) rotate(-3deg)}72%{transform:none}79%{transform:translateY(-.85px)}89%{transform:none}",
    12,
    6,
  );
  move(
    [3, 4],
    "15%{transform:translateY(1.2px)}38%{transform:translateY(-4.45px)}49%{transform:translateY(-3.8px)}57%{transform:translateY(-4.3px)}74%{transform:translateY(1.18px)}91%{transform:none}",
  );
}
