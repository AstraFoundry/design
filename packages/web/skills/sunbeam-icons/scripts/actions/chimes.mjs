import { family, symbol } from "./badges.mjs";
import { score, pose, trace } from "./score.mjs";

{
  const { move } = symbol("dot");
  move(
    1,
    "13%{transform:scale(.36)}29%{transform:scale(1.4)}45%{transform:scale(.74)}59%{transform:scale(1.18)}73%{transform:scale(.89)}",
    12,
    12,
  );
}
{
  const { move, dot } = family("beer", "heart plus", {
    drawing:
      '<path d="M2.38 6.45H10.1V9.32M2.38 6.45V10.74Q2.38 13.76 5.25 13.76H7.24M10.1 7H11.97Q13.88 7 13.88 8.91"/><path d="M4.1 6.45A1.56 1.56 0 1 1 5.17 3.74A2.07 2.07 0 0 1 9.26 4A1.24 1.24 0 0 1 9.38 6.45Z"/>',
  });
  move(
    2,
    "13%{transform:scaleY(.62)}34%{transform:scaleY(1.12)}51%{transform:scaleY(.79)}71%{transform:scaleY(1.07)}",
    6,
    6.45,
  );
  for (const [t, x] of [
    [6, 4.47],
    [18, 6.63],
    [37, 5.2],
    [57, 6.9],
  ])
    dot(
      x,
      11.78,
      0.56,
      `${t}%{opacity:0;transform:scale(.38)}${t + 6}%{opacity:1}${t + 20}%{opacity:1;transform:translateY(-2.79px)}${t + 27}%{opacity:0;transform:translateY(-3.73px) scale(.52)}`,
    );
}
for (const circle of [false, true]) {
  const { move } = circle
    ? score("bell-circle", 2740)
    : family("bell", "alert check clock cog dot minus off plus sparkle x", {
        drawing:
          '<path d="M3.2 10.55Q1.88 10.55 2.58 9.52C4.91 6.23 2.9 2.49 7.21 2.49S9.79 6.22 11.76 9.48Q12.53 10.55 11.19 10.55Z"/><path d="M4.76 12.45C4.76 14.45 7.22 14.45 7.22 12.45Z" stroke="none" fill="currentColor"/>',
      });
  const [x, y] = circle ? [12, 10.72] : [7.21, 4.31];
  const angles = [
    [0, 0, 0],
    [12, 12, 4],
    [23, -16, -9],
    [33, 15, 9],
    [43, -13, -8],
    [52, 11, 7],
    [61, -8, -4],
    [71, 6, 3],
    [81, -4, -2],
    [100, 0, 0],
  ];
  move(
    circle ? [1, 2] : 1,
    angles.map(([t, v]) => `${t}%{transform:rotate(${v}deg)}`).join(""),
    x,
    y,
  );
  move(
    circle ? 3 : 2,
    angles
      .map(([t, , v]) => `${t}%{transform:rotate(${circle ? v : v * 0.68}deg)}`)
      .join(""),
    x,
    y,
  );
}
{
  const { ink, carry } = family("bicycle", "check clock", {
    drawing:
      '<circle cx="3.96" cy="10.46" r="2.39"/><path d="M3.96 10.46L6.55 5.48H10.74L12.63 10.46M10.12 9.6A2.42 2.42 0 0 1 14.79 9.92M6.55 5.48L8.21 10.46L10.74 5.48M6.55 5.48L5.87 2.5M4.81 2.5H7.06M10.74 5.48L10.24 2.5H12.57"/>',
  });
  carry(
    "15%{transform:translate(-.21px,.69px) rotate(4deg)}35%{transform:translateX(.91px) rotate(-4deg)}54%{transform:translateX(-.13px) rotate(3deg)}73%{transform:translateX(.58px) rotate(-2deg)}",
    4,
    10.46,
    { includeExtras: true },
  );
  ink(
    "M3.96 10.46H6.29",
    "0%{opacity:0}13%{opacity:1;transform:rotate(-17deg)}43%{opacity:1;transform:rotate(311deg)}71%{opacity:1;transform:rotate(678deg)}89%,100%{opacity:0;transform:rotate(721deg)}",
    3.96,
    10.46,
    0.92,
  );
}
{
  const { move } = pose(
    "bike-pin",
    2740,
    [
      [0, 12, 19, 9, 12],
      [13, 10.62, 17.37, 9.11, 12.53],
      [26, 12, 15.79, 9.68, 11.77],
      [39, 13.32, 17.52, 9.92, 11.4],
      [53, 12, 19, 9, 12],
      [64, 10.72, 17.46, 9.26, 12.5],
      [76, 12, 15.94, 9.62, 11.89],
      [88, 13.12, 17.52, 9.86, 11.37],
      [100, 12, 19, 9, 12],
    ],
    (x, y, u, v) => [
      `M${x} ${y}L${u + 3 + (19 - y) * 0.26} ${v + 3 - (19 - y) * 0.35}L${u} ${v}L14 8L16 11H19`,
    ],
    [2],
  );
  move(
    [4, 5],
    "14%{transform:scale(1.07,.76)}32%{transform:translateY(-1.15px) scale(.84,.91)}48%{transform:scale(1.02,.84)}67%{transform:translateY(-.95px) scale(.97,.93)}81%{transform:scale(1.02,.87)}",
    19,
    22,
  );
}

{
  // The spine stays put. Both labels share the page projection.
  const { move } = family(
    "binder",
    "alert check clock down lock minus plus search star sync up x",
    {
      drawing:
        '<path d="M7.31 14.2H5Q3 14.2 3 12.2V3.8Q3 1.8 5 1.8H6.35V14.2"/><path d="M6.35 1.8H11.5Q13.1 1.8 13.1 3.4V7.31"/><path d="M8.8 4.63H10.66M8.8 7.21H10.24"/>',
    },
  );
  const cover = [
    [0, 1, 0],
    [14, 1.12, 0.05],
    [34, 0.44, -0.104],
    [53, 1.07, 0.09],
    [72, 0.73, -0.095],
    [85, 1.02, 0.03],
    [100, 1, 0],
  ];
  move(
    2,
    cover
      .map(
        ([t, k, a]) =>
          `${t}%{d:path("M6.35 1.8L${6.35 + 5.15 * k} ${1.8 + 5.15 * a}Q${6.35 + 6.75 * k} ${1.8 + 6.75 * a} ${6.35 + 6.75 * k} ${3.4 + 6.75 * a}V7.31")}`,
      )
      .join(""),
  );
  move(
    3,
    cover
      .map(
        ([t, k, a]) =>
          `${t}%{d:path("M${6.35 + 2.45 * k} ${4.63 + 2.45 * a}L${6.35 + 4.31 * k} ${4.63 + 4.31 * a}M${6.35 + 2.45 * k} ${7.21 + 2.45 * a}L${6.35 + 3.89 * k} ${7.21 + 3.89 * a}");opacity:${k < 0.6 ? 0 : 1}}`,
      )
      .join(""),
  );
}
{
  const { carry } = family("bird-cage", "heart");
  carry(
    "14%{transform:rotate(6deg)}33%{transform:rotate(-9deg)}51%{transform:rotate(5deg)}67%{transform:rotate(-4deg)}83%{transform:rotate(2deg)}",
    8,
    1.7,
  );
}
{
  const { move } = family("blocks", "check plus search x");
  move(
    3,
    "14%{transform:translate(1px,-.56px) rotate(13deg) scale(.86)}35%{transform:translate(-3.41px,2.82px) rotate(-91deg) scale(.91)}48%{transform:translate(-1.95px,.45px) rotate(-112deg) scale(.77)}66%{transform:translate(-3.16px,2.52px) rotate(-181deg) scale(.92)}83%{transform:translate(.53px,-.17px) rotate(-264deg)}100%{transform:rotate(-270deg)}",
    18,
    6,
  );
}
{
  const { move } = family("blood-bag", "alert plus", {
    drawing:
      '<path d="M6.36 6.29L7.42 8.23A1.2 1.2 0 1 1 5.3 8.23Z" fill="currentColor" stroke="none"/><path d="M6.5 4.3V2.97a1.4 1.4 0 0 1 2.8 0V4.3M6 11.33V14"/><path d="M7.5 11.33H5.73Q2.8 11.33 2.8 8.4V7.25Q2.8 4.3 5.73 4.3H10.25Q13.2 4.3 13.2 7.25"/>',
  });
  move(
    1,
    "14%{transform:translateY(-1.4px) scale(.49)}32%{transform:translateY(.56px) scale(1.19,.86)}47%{transform:translateY(-.9px) scale(.59)}65%{transform:translateY(.53px) scale(1.13,.87)}82%{transform:translateY(-.43px) scale(.82)}",
    6.36,
    8,
  );
}
{
  const { move, ink } = family("bluetooth", "alert check search sync x", {
    drawing: '<path d="M3.5 4.9L8.04 9.42L5.54 12.02V2.28L8.04 4.9L3.5 9.42"/>',
  });
  move(
    1,
    "13%{transform:scale(.8)}31%{transform:scale(1.01)}48%{transform:scale(.86)}67%{transform:scale(1.02)}",
    5.54,
    7.15,
  );
  for (const [d, t] of [
    ["M1.88 5.33Q.94 7.15 1.88 8.97", 0],
    ["M10.21 4.7Q11.32 6.1 10.93 7.43", 7],
  ]) {
    ink(
      d,
      `${t + 13}%{opacity:0;transform:scaleY(.3)}${t + 26}%{opacity:1;transform:none}${t + 42}%{opacity:0;transform:scaleY(.65)}${t + 58}%{opacity:1;transform:none}${t + 76}%{opacity:0;transform:scaleY(.52)}`,
    );
  }
}
{
  const { move, mask, ink } = score("bluetooth-off", 2740);
  trace(move, 4, 51, 29);
  mask("slash", 4);
  for (const [d, t] of [
    ["M21.063 7.774A10 10 0 0 1 21.063 16.226", 0],
    ["M2.937 16.226A10 10 0 0 1 2.937 7.774", 6],
  ]) {
    ink(
      d,
      `${t + 11}%{opacity:0;transform:scaleY(.33)}${t + 21}%{opacity:1;transform:none}${t + 32}%{opacity:0;transform:scaleY(.5)}${t + 45}%{opacity:1;transform:none}${t + 56}%{opacity:0;transform:scaleY(.6)}`,
      12,
      12,
      2,
    );
  }
}
{
  const { move } = family("boarding-pass", "check");
  move(
    1,
    "14%{transform:translate(-.88px,.86px) rotate(13deg) scale(.76)}35%{transform:translate(4px,-2px) rotate(-19deg) scale(.89)}52%{transform:translate(2.71px,.25px) rotate(8deg) scale(.78)}71%{transform:translate(5.16px,-1.68px) rotate(-9deg) scale(.93)}",
    8,
    12,
  );
}
