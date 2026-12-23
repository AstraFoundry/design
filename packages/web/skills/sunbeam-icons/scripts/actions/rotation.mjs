import { score, trace } from "./score.mjs";
{
  const { move, carry } = score("rotate-3d", 2480, { separateStrokes: true });
  carry("10%,86%{transform:scale(.79)}", 12, 11);
  // Project constant angular travel onto a tilted ellipse. Its tangent
  // sets the angle of the head, including the short turns at either end.
  const poses = Array.from({ length: 37 }, (_, i) => {
    const a = ((60 - i * 10) * Math.PI) / 180;
    const point = (r) =>
      [12 + 10 * Math.cos(r), 10.8 + 5.5 * Math.sin(r)].map((x) => +x.toFixed(3));
    const [x, y] = point(a);
    let angle =
      (Math.atan2(-5.5 * Math.cos(a), 10 * Math.sin(a)) * 180) / Math.PI + 17.62;
    if (i > 15) angle -= 360;
    const size = 1 - 0.31 * Math.abs(Math.cos(a)) ** 4 - 0.23 * Math.sin(a) ** 10;
    return {
      t: +((i * 100) / 36).toFixed(3),
      from: point(a - (50 * Math.PI) / 180),
      x,
      y,
      angle: +angle.toFixed(2),
      size: i === 0 || i === 36 ? 1 : +size.toFixed(3),
    };
  });
  move(
    1,
    poses
      .map(
        ({ t, from, x, y }) =>
          `${t}%{d:path("M${from.join(" ")}A10 5.5 0 1 0 ${x} ${y}");animation-timing-function:linear}`,
      )
      .join(""),
  );
  move(
    2,
    poses
      .map(
        ({ t, x, y, angle, size }) =>
          `${t}%{transform:translate(${+(x - 17).toFixed(3)}px,${+(y - 15.563).toFixed(3)}px) rotate(${angle}deg) scale(${size});animation-timing-function:linear}`,
      )
      .join(""),
    17,
    15.563,
  );
}
for (const s of [-1, 1]) {
  const { carry } = score(s === 1 ? "rotate-cw" : "rotate-ccw", 1920);
  carry(
    [
      [0, 0, 1],
      [12, -8, 0.92],
      [29, 88, 0.81],
      [68, 303, 0.81],
      [83, 368, 0.9],
      [100, 360, 1],
    ]
      .map(
        ([t, a, k]) =>
          `${t}%{transform:translateY(${(k - 1) * 7}px) rotate(${s * a}deg) scale(${k})}`,
      )
      .join(""),
    12,
    13.37,
  );
}
{
  const { move } = score("route", 2410);
  move(1, "12%{transform:scale(.58)}26%{transform:scale(1.04)}41%{transform:none}", 6, 6);
  trace(move, 3, 18, 53);
  move(
    2,
    "51%{transform:none}65%{transform:scale(.58)}77%{transform:scale(1.17)}",
    18,
    18,
  );
}
{
  const { move } = score("router", 2170);
  for (let i = 1; i <= 3; i++) {
    const t = 8 * i;
    move(
      i,
      `${t}%{transform:scale(.32)}${t + 10}%,${t + 48}%{transform:scale(1.54)}${t + 26}%{transform:scale(.48)}${t + 63}%{transform:none}`,
      4 + 4 * i,
      17,
    );
  }
  for (let i = 5; i <= 6; i++) {
    const t = 18 + 14 * (i - 5);
    move(
      i,
      `${t - 10}%{opacity:1}${t}%{opacity:0}${t + 4}%{transform:translateY(3px) scale(.38);opacity:0}${t + 23}%{transform:none;opacity:1}${t + 35}%{opacity:0}${t + 39}%{transform:translateY(3px) scale(.38);opacity:0}${t + 62}%{transform:none;opacity:1}`,
      12,
      8,
    );
  }
}
{
  const { move } = score("rows", 1900);
  move(
    1,
    "19%{transform:translateY(-3.82px)}35%{transform:translateY(-3.82px)}59%,67%{transform:translateY(3.82px)}86%{transform:translateY(-.68px)}",
  );
}
{
  const { move } = score("rss", 2070);
  move(1, "11%,52%{transform:scale(1.43)}25%,68%{transform:scale(.74)}", 3.84, 19.26);
  for (const i of [2, 3]) {
    const t = (i - 2) * 12;
    move(
      i,
      [t, 42 + t]
        .map(
          (j) =>
            `${j}%{opacity:1;transform:none}${j + 9}%{opacity:0;transform:none}${j + 12}%{opacity:0;transform:scale(.37)}${j + 28}%{opacity:1;transform:scale(.9)}${j + 37}%{transform:none}`,
        )
        .join(""),
      3,
      20,
    );
  }
}
{
  const { move } = score("ruby-text", 1970, { separateStrokes: true });
  // Add the reading marks above the base characters in reading order.
  for (let i = 5; i <= 7; i++) {
    const t = 15 + (i - 5) * 18;
    move(
      i,
      `9%,${t}%{opacity:0;transform:translateY(1.68px) scaleX(.21)}${t + 13}%{opacity:1;transform:translateY(-.46px) scaleX(1.33)}${t + 23}%{transform:none}`,
      3.25 + (i - 5) * 4.5,
      2.5,
    );
  }
  trace(move, 3, 23, 26);
  trace(move, 4, 48, 14);
}
{
  const { move, ink } = score("ruler", 2170);
  for (let i = 1; i <= 3; i++) {
    const t = 10 + 19 * (i - 1);
    move(
      i,
      `${t}%{transform:none}${t + 10}%{transform:scaleY(1.55)}${t + 24}%{transform:none}`,
      6 * i,
      7,
    );
  }
  ink(
    "M6 20H18",
    "11%{opacity:0;transform:scaleX(.02)}19%{opacity:1;transform:scaleX(.02);animation-timing-function:linear}59%,72%{opacity:1;transform:none}88%{opacity:0}",
    6,
    20,
    1.56,
  );
}
{
  const { carry, ink } = score("running-shoe", 2220);
  carry(
    "14%{transform:translate(-1px,.35px) rotate(8deg) scale(.83)}32%{transform:translate(-2.89px,-3px) rotate(29deg) scale(.65)}57%{transform:translate(2.44px,-1px) rotate(-12deg) scale(.72)}71%{transform:translate(1px,1.69px) scale(.89,.81)}",
    12,
    12,
  );
  ink(
    "M5 21H19",
    "11%{opacity:0;transform:translateX(2px)}28%{opacity:1;transform:translateX(-3px)}46%{opacity:0;transform:translateX(-3px)}56%{opacity:0;transform:translateX(3px)}73%{opacity:1;transform:none}88%{opacity:0}",
    12,
    21,
    1.46,
  );
}
{
  const { move, reveal } = score("safe", 2350);
  move(1, "16%,52%{transform:scale(1.23)}66%{transform:scale(.89)}", 10, 11);
  reveal(
    "dial",
    "9%{opacity:0;transform:rotate(0deg)}18%{opacity:1;transform:rotate(0deg)}35%{opacity:1;transform:rotate(145deg)}51%{opacity:1;transform:rotate(54deg)}66%{opacity:0;transform:rotate(54deg)}",
    10,
    11,
  );
  move(
    3,
    "49%{transform:none}64%,77%{transform:rotate(90deg) translateY(.86px)}",
    17,
    11,
  );
}
{
  const { move } = score("safety-vest", 1890, { separateStrokes: true });
  // Slide the zip and change the neck opening from the same coordinate.
  const steps = [
    [0, 7],
    [23, 10.4],
    [42, 9.3],
    [68, 4.89],
    [84, 7.48],
    [100, 7],
  ];
  move(
    1,
    steps
      .map(([t, y]) => `${t}%{d:path("M3 2H5L8 ${y}L11 2H13L12 6L14 8V14H2V8L4 6Z")}`)
      .join(""),
  );
  move(2, steps.map(([t, y]) => `${t}%{d:path("M8 ${y}V14")}`).join(""));
  move(3, "19%{transform:translateY(1.61px)}63%{transform:translateY(-1.22px)}", 8, 10);
}
{
  const { carry, move, mask } = score("sailboat", 2580);
  carry(
    "17%{transform:translate(.44px,-.49px) rotate(8deg) scale(.87)}44%{transform:translate(-1.55px,.69px) rotate(-11deg) scale(.82)}68%{transform:translate(.93px,-.82px) rotate(6deg) scale(.88)}85%{transform:rotate(-3deg) scale(.97)}",
    12,
    12,
  );
  move(
    3,
    "14%{transform:scaleX(.48)}44%{transform:scaleX(1.26)}75%{transform:scaleX(.78)}",
    12,
    12,
  );
  move(
    4,
    "22%{transform:scaleX(1.23)}51%{transform:scaleX(.42)}79%{transform:scaleX(1.16)}",
    12,
    12,
  );
  mask("sail0", 3);
  mask("sail1", 4);
  // Both clips use different numeric suffixes. Their upright mast edges
  // remain stationary while the sails billow out to either side.
}
{
  const { move } = score("salad", 2040);
  for (const [i, t, s] of [
    [1, 16, -1],
    [2, 33, 1],
  ])
    move(
      i,
      `${t - 10}%{transform:none}${t}%{transform:translate(${s}px,2.25px) rotate(${s * 37}deg) scale(.71)}${t + 19}%{transform:translate(${-1.61 * s}px,-.46px) rotate(${-s * 14}deg) scale(.89)}${t + 46}%{transform:none}`,
      12 + 2 * s,
      7.5,
    );
  move(
    3,
    "20%{transform:translateY(1px) scaleY(.88)}43%{transform:translateY(-1px)}62%{transform:translateY(.88px)}",
    12,
    12,
  );
}
{
  const { carry, dot } = score("salt-shaker", 2370);
  carry(
    "21%{transform:translate(-1.66px,-2px) rotate(124deg) scale(.63)}33%,59%{transform:translate(-1px,-1.68px) rotate(133deg) scale(.61)}45%,72%{transform:translate(-1.74px,-2.51px) rotate(127deg) scale(.68)}",
    8,
    8,
  );
  for (const [x, t] of [
    [11, 29],
    [13, 42],
    [10.28, 55],
  ])
    dot(
      x,
      9,
      0.63,
      `${t}%{opacity:0;transform:none}${t + 6}%{opacity:1}${t + 16}%{opacity:1;transform:translateY(4.8px)}${t + 21}%{opacity:0;transform:translateY(5.7px)}`,
    );
}
