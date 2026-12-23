import { score, trace } from "./score.mjs";
import line from "../data/line.json" with { type: "json" };

for (const hole of [false, true]) {
  const { move } = score(hole ? "lock-keyhole-open" : "lock-open", 1840);
  // Press down and latch. The left anchor never leaves the lock body.
  const poses = [
    [0, 6, 6],
    [14, 5.49, 5.49],
    [32, 6.42, 9],
    [51, 6, 9],
    [73, 5.58, 5.58],
    [84, 6.6, 6.6],
    [100, 6, 6],
  ];
  move(
    hole ? 3 : 2,
    poses
      .map(([t, h, end]) => `${t}%{d:path("M8 9V${h}A4 4 0 0 1 16 ${h}V${end}")}`)
      .join(""),
  );
  move(
    hole ? [1, 2] : 1,
    "28%{transform:none}43%,54%{transform:rotate(90deg)}73%{transform:rotate(-12deg)}",
    12,
    15.65,
  );
}
{
  const { move, ink } = score("locker", 2020);
  // A side-hinged door carries its vents and knob as one rigid panel.
  const shell = line.locker.match(/<path d="(M4 7.85[^"]+)"/)[1];
  const poses = [
    [0, 1],
    [14, 0.94],
    [41, 0.46],
    [57, 0.46],
    [78, 1.02],
    [89, 0.95],
    [100, 1],
  ];
  const stretch = (d, k) =>
    d.replace(/([.\d]+) ([.\d]+)/g, (_, x, y) => +(4 + (x - 4) * k).toFixed(3) + " " + y);
  for (const [i, d] of [
    [1, "M8.5 6L15.5 6M8.5 10L15.5 10"],
    [3, shell],
  ])
    move(i, poses.map(([t, k]) => `${t}%{d:path("${stretch(d, k)}")}`).join(""));
  move(
    2,
    poses
      .map(([t, k]) => `${t}%{transform:translateX(${11 * (k - 1)}px) scaleX(${k})}`)
      .join(""),
  );
  ink(
    "M9.94 2H15Q20 2 20 7V17Q20 22 15 22H9.94",
    "19%,72%{opacity:0}39%,58%{opacity:1}",
    undefined,
    undefined,
    1.77,
  );
}
{
  const { carry, move, ink } = score("locomotive", 2110, { separateStrokes: true });
  carry(
    "19%{transform:translateY(-1.43px) scale(.62)}51%{transform:translateY(-.4px) scale(1.026)}68%{transform:translateY(-.83px) scale(.94)}",
    8,
    8,
  );
  move(
    [5, 6],
    "21%{transform:scale(1.41)}44%{transform:scale(.71)}63%{transform:scale(1.17)}",
  );
  for (const t of [9, 27, 46])
    ink(
      "M5.4 13.7h5.2",
      `${t}%{opacity:0;transform:translateY(-2.27px) scaleX(.46)}${t + 15}%{opacity:1}${t + 25}%{transform:translateY(1.27px) scaleX(1.39);opacity:0}`,
      8,
      13.7,
      0.89,
    );
}
for (const enter of [true, false]) {
  const { move } = score(enter ? "log-in" : "log-out", 1720);
  // Keep the head and shaft on the same axis. The jamb catches the
  // incoming arrow and recoils as it leaves in the opposite state.
  const poses = enter
    ? [
        [0, 2, 14, 5.5],
        [19, 1.51, 8.8, 3.6],
        [43, 7, 17.4, 4.69],
        [55, 8, 17, 4.31],
        [78, 1.88, 12.74, 5.31],
        [100, 2, 14, 5.5],
      ]
    : [
        [0, 10, 22, 5.5],
        [19, 6.63, 14.39, 4.29],
        [43, 13.6, 22.45, 4.47],
        [56, 14.2, 22.28, 4.13],
        [78, 8.12, 20.02, 5.28],
        [100, 10, 22, 5.5],
      ];
  move(
    1,
    poses
      .map(
        ([t, x, v, h]) =>
          `${t}%{d:path("M${x} 12L${v} 12M${v - h} ${12 - h}L${v} 12L${v - h} ${12 + h}")}`,
      )
      .join(""),
  );
  move(
    2,
    enter
      ? "17%{transform:translateX(-.57px)}44%{transform:translateX(1.54px)}73%{transform:none}"
      : "23%{transform:translateX(.76px)}48%{transform:translateX(-1.43px)}72%{transform:none}",
  );
}
{
  const { move } = score("logs", 2280, { separateStrokes: true });
  // Top row retires as two rows rise, then re-enters as the newest one.
  for (let i = 0; i < 3; i++) {
    const dt = 28 * i,
      y = 3 + 9 * i;
    const frames = [
      [0, y, 1],
      [dt + 3, 3, 1],
      [dt + 8, 1.46, 0],
      [dt + 14, 22.46, 0],
      [dt + 21, 21, 1],
      [90, y, 1],
      [100, y, 1],
    ];
    move(
      [2 * i + 1, 2 * i + 2, 7 + i],
      frames
        .map(
          ([t, h, a]) =>
            `${t}%{transform:translateY(${h - y}px);opacity:${a};animation-timing-function:linear}`,
        )
        .join(""),
    );
  }
}
{
  const { move, carry } = score("luggage", 2020);
  move(
    3,
    "18%{transform:scaleY(.22)}36%,68%{transform:scaleY(1.08)}84%{transform:scaleY(.78)}",
    12,
    7,
  );
  carry(
    "19%{transform:translateX(-1.63px)}39%{transform:rotate(12deg) scale(.85)}62%{transform:translateX(2.71px) rotate(9deg) scale(.81)}81%{transform:translateX(-.53px) rotate(-3deg) scale(.96)}",
    12,
    12,
  );
}
{
  const { move } = score("lungs", 2630);
  // Expand laterally from the hilum, with a longer, softer exhale.
  for (const [i, x] of [
    [1, 9],
    [2, 15],
  ])
    move(
      i,
      "14%{transform:scale(.81,.88)}42%,49%{transform:scale(1.25,1.13)}83%{transform:scale(.84,.87)}",
      x,
      12,
    );
  move(
    3,
    "14%{transform:translateY(.67px)}44%{transform:translateY(-1.26px)}83%{transform:translateY(.49px)}",
  );
}
{
  const { carry, ink } = score("magnet", 2150);
  carry(
    "17%{transform:translateY(-1.21px) scale(.84)}43%,61%{transform:translateY(-.72px) scale(.79)}78%{transform:translateY(.68px) scale(.97)}",
    12,
    12,
  );
  for (const [x, t] of [
    [6.4, 18],
    [17.6, 27],
  ])
    ink(
      `M${x - 1.52} 22h3.04`,
      `${t}%{opacity:0;transform:rotate(21deg)}${t + 13}%{opacity:1;transform:rotate(-11deg)}${t + 21}%,60%{opacity:1;transform:translateY(-1.97px) rotate(0deg)}74%{opacity:0;transform:translateY(.36px) rotate(-17deg)}`,
      x,
      22,
      1.83,
    );
}
{
  const { move } = score("mail", 2120);
  // Two tangent cubic arcs through the closed, flat and open flap.
  // The fold line follows the rounded upper corners, not the canvas.
  const shell = line.mail
    .split("</defs>")
    .at(-1)
    .match(/<path d="(M2 9.85[^"]+)"/)[1];
  const dx = 9.048,
    r = 9.822,
    dy = Math.sqrt(r * r - dx * dx);
  const k = (4 / 3) * Math.tan(Math.asin(dx / r) / 4);
  const frames = [
    [0, 0, 1],
    [12, 0, 1.13],
    [29, 3.31, 0],
    [46, 5.7, -0.96],
    [61, 5.7, -0.96],
    [75, 3.31, 0],
    [88, 0, 1.08],
    [100, 0, 1],
  ];
  move(
    1,
    frames
      .map(([t, y, b]) => {
        const h = 4.952 + y,
          m = h + (r - dy) * b,
          a = h + dx * k * b;
        return `${t}%{d:path("M21.048 ${h}C${21.048 - k * dy} ${a} ${12 + k * r} ${m} 12 ${m}C${12 - k * r} ${m} ${2.952 + k * dy} ${a} 2.952 ${h}")}`;
      })
      .join(""),
  );
  move(
    2,
    frames
      .map(([t, y]) => {
        const d = shell.replace(
          /([.\d]+) ([.\d]+)/g,
          (_, x, v) => x + " " + (+v + y * Math.max(0, Math.min(1, (14 - v) / 7))),
        );
        return `${t}%{d:path("${d}")}`;
      })
      .join(""),
  );
}
{
  const { move, ink } = score("mail-open", 2090);
  move(
    1,
    '0%,100%{d:path("M21.414 10.586A12.097 12.097 0 0 1 2.586 10.586")}23%{d:path("M21.414 10.586A17 17 0 0 1 2.586 10.586")}44%,62%{d:path("M21.414 10.586A9.71 9.71 0 0 1 2.586 10.586")}',
  );
  for (const [t, y, w] of [
    [11, 9.71, 6],
    [19, 12.47, 3.78],
  ])
    ink(
      `M${12 - w / 2} ${y}h${w}`,
      `${t}%{opacity:0;transform:translateY(1.33px) scaleX(.41)}${t + 28}%,62%{opacity:1;transform:none}82%{transform:translateY(1px) scaleX(.46);opacity:0}`,
      12,
      y,
      1.42,
    );
}
{
  const { move } = score("mail-question-mark", 1810);
  trace(move, 3, 24, 35);
  move(
    4,
    "14%,59%{transform:translateY(-1.75px) scale(.26);opacity:0}72%{transform:scale(1.28);opacity:1}84%{transform:scale(.92)}",
  );
}
{
  const { move } = score("mailbox", 1840);
  move(
    2,
    "17%{transform:rotate(-22deg)}34%,52%{transform:rotate(-39deg)}74%{transform:rotate(9deg)}88%{transform:rotate(-4deg)}",
    18,
    17,
  );
}
{
  const { move, mask } = score("mails", 2210);
  move(
    [1, 3],
    "14%{transform:translateY(1.49px) rotate(-4deg)}29%{transform:translate(5px,1px)}46%,54%{transform:translate(5px,-5px)}72%{transform:translate(0,-6px)}91%{transform:translateY(.4px)}",
    9.5,
    14.5,
  );
  mask("front", 3);
  move(
    2,
    "14%{transform:translateY(-1.34px)}29%{transform:translate(-5px,-1px)}46%,54%{transform:translate(-5px,5px)}72%{transform:translate(0,6px)}91%{transform:translateY(-.4px)}",
    14.5,
    9.5,
  );
}
{
  const { carry, ink } = score("makeup-brush", 1940);
  carry(
    "19%{transform:translate(-.43px,2px) scale(.79) rotate(18deg)}47%{transform:translate(2.21px,1.7px) scale(.73) rotate(-17deg)}68%{transform:translate(-1px,1.34px) scale(.77) rotate(9deg)}",
    8,
    8,
  );
  ink(
    "M2 3.87Q5 1.12 11.11 2.81",
    "14%{opacity:0;stroke-dasharray:11;stroke-dashoffset:11}46%{opacity:1;stroke-dashoffset:0}69%{opacity:0;stroke-dasharray:11;stroke-dashoffset:11}",
    undefined,
    undefined,
    1.37,
  );
}
