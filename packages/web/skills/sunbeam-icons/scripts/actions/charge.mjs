import { family } from "./badges.mjs";
import { score, trace } from "./score.mjs";

// Reserve space for the result at the right of the cell. Keep the last
// visible bar whole, even when an alert or a bolt fills the corner.
const shell =
  '<path d="M7.25 11.8H4.4Q1.75 11.8 1.75 9.1V6.9Q1.75 4.2 4.4 4.2H10.4Q13 4.2 13 6.9V7.35M13 6.73H14.35V7.35"/>';
for (const [level, marks, count] of [
  ["empty", "alert bolt x", 0],
  ["low", "alert bolt", 1],
  ["medium", "bolt", 2],
  ["full", "bolt check", 3],
]) {
  const bars = ["M4.22 6.64V9.36", "M6.52 6.64V9.36", "M8.82 6.64V8.44"];
  const { move, ink } = family("battery-" + level, marks, {
    drawing:
      shell +
      bars
        .slice(0, count)
        .map((d) => `<path d="${d}"/>`)
        .join(""),
  });
  // Drain from the terminal end and refill from the left. Hidden bars
  // must receive their opacity directly so the static export remains empty.
  bars.forEach((d, j) => {
    const on = j < count;
    const times = [
      [0, on],
      [6 + (2 - j) * 6, on],
      [11 + (2 - j) * 6, false],
      [25 + j * 7, false],
      [31 + j * 7, true],
      [52 + (2 - j) * 6, true],
      [58 + (2 - j) * 6, false],
      [73 + j * 7, false],
      [79 + j * 7, on],
      [100, on],
    ];
    const keys = times
      .map(
        ([t, full]) =>
          `${t}%{opacity:${full ? 1 : 0};transform:scaleY(${full ? 1 : 0.12})}`,
      )
      .join("");
    if (on) move(2 + j, keys, 8, 8);
    else ink(d, keys, 8, 8);
  });
}
{
  const { move } = family("battery-backup", "alert bolt check x", {
    drawing: shell + '<path d="M7.12 6L5.29 8.18H7.94L6.35 10.1"/>',
  });
  trace(move, 2, 18, 42);
}
{
  const { move } = family("battery-charging", "alert", {
    drawing:
      shell +
      '<path d="M7.65 5.86L5.32 8.24H6.72L6.18 10.22L8.53 7.74H7.1Z" fill="currentColor" stroke-width=".75"/>',
  });
  move(
    2,
    "13%{transform:translate(.54px,-.72px) scale(.52)}31%{transform:translate(-.59px,.18px)}48%{transform:translate(.73px,-.48px) scale(.64)}67%{transform:translate(-.45px,.24px) scale(.94)}",
    6.9,
    8,
  );
}
{
  const { move, ink } = score("battery-plus", 2830, { separateStrokes: true });
  move(
    [1, 2],
    "13%{transform:translateX(-3px) scale(.81)}30%,42%{transform:translateX(3.3px)}53%{transform:translateX(-2.7px) scale(.76)}69%,81%{transform:translateX(3.32px) scale(.96)}",
    11,
    12,
  );
  for (const [x, t] of [
    [5.75, 24],
    [9.03, 29],
  ])
    ink(
      `M${x} 10V14`,
      `${t}%{opacity:0;transform:scaleY(.15)}${t + 4}%,37%{opacity:1;transform:none}42%{opacity:0}${t + 38}%{opacity:0;transform:scaleY(.15)}${t + 42}%,76%{opacity:1;transform:none}81%{opacity:0}`,
      x,
      12,
      1.85,
    );
}
{
  const { move, dot } = family("beaker", "alert check sparkle");
  move(
    1,
    [
      [0, 14, 14, 14, 14],
      [14, 15, 12, 18, 16],
      [31, 8, 12, 7, 10],
      [48, 12, 8, 14, 9],
      [67, 7, 11, 6, 10],
      [83, 13, 10, 15, 14],
      [100, 14, 14, 14, 14],
    ]
      .map(([t, y, a, b, v]) => `${t}%{d:path("M6 ${y}C10 ${a} 14 ${b} 18 ${v}")}`)
      .join(""),
  );
  for (const [x, t] of [
    [6.42, 14],
    [8.23, 27],
    [6.9, 49],
  ])
    dot(
      x,
      7.3,
      0.63,
      `${t}%{opacity:0;transform:scale(.31)}${t + 6}%{opacity:1}${t + 20}%{opacity:1;transform:translateY(-2.34px)}${t + 28}%{opacity:0;transform:translateY(-3.3px) scale(.5)}`,
    );
}
{
  const { move } = family("bed", "check clock plus");
  move(
    1,
    "14%{transform:scale(1.14,.57)}34%{transform:translate(1.67px,-2.53px) rotate(12deg) scale(.91,1.08)}50%{transform:translateX(1.23px) scale(1.09,.62)}68%{transform:translate(.48px,-1.36px) rotate(-6deg)}82%{transform:scale(1.09,.81)}",
    9,
    10,
  );
}
{
  const { move } = family("bed-double", "check clock plus", { separateStrokes: true });
  for (const [i, x, t, s] of [
    [1, 9, 0, 1],
    [2, 15, 12, -1],
  ])
    move(
      i,
      `${t + 12}%{transform:scale(1.15,.56)}${t + 28}%{transform:translate(${-s * 0.63}px,-1.47px) rotate(${s * 14}deg) scale(.94)}${t + 42}%{transform:scale(1.07,.72)}${t + 58}%{transform:translateY(-.94px) rotate(${-s * 7}deg)}${t + 71}%{transform:scale(1.06,.87)}${t + 85}%{transform:none}`,
      x,
      11,
    );
}
