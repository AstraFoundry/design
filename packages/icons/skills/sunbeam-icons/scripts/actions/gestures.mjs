import { pose, score } from "./score.mjs";
import { writeLabel } from "./readings.mjs";

{
  // Draw the swags apart and let the fabric settle over the stage.
  const { move } = pose(
    "theater",
    2920,
    [
      [0, 8, 10, 1.333],
      [14, 9.64, 12.9, 1.17],
      [38, 6.41, 6.92, 0.81],
      [54, 7.1, 8, 1.34],
      [73, 6.19, 7.24, 0.86],
      [100, 8, 10, 1.333],
    ],
    (x, y, r) => [
      `M20 16V6a2 2 0 0 0 -2 -2H6a2 2 0 0 0 -2 2V16L${x} ${y}C${x + ((12 - x) * 2) / 3} ${y + r} ${24 - x - ((12 - x) * 2) / 3} ${y + r} ${24 - x} ${y}L20 16`,
    ],
    [2],
  );
  move(
    1,
    "14%{transform:scaleX(.53)}38%{transform:scaleX(1.19)}53%{transform:scaleX(.83)}73%{transform:scaleX(1.11)}",
  );
}
for (const [level, r, peak] of [
  ["low", 1, 2.69],
  ["medium", 2, 3.82],
  ["high", 4, 4.74],
]) {
  const { carry } = pose(
    "thinking-" + level,
    2750,
    [
      [0, r, 13, 11],
      [14, 1.13, 10.5, 12.28],
      [31, peak, 12.86, 10.57],
      [48, 1.68, 15.7, 9.5],
      [67, peak, 13.52, 11.14],
      [83, Math.max(1, r - 0.8), 12.43, 11.67],
      [100, r, 13, 11],
    ],
    (a, x, y) => [
      `M${x - a} ${y}a${a} ${a} 0 1 0 ${2 * a} 0a${a} ${a} 0 1 0 ${-2 * a} 0`,
    ],
    [2],
  );
  carry(
    "17%{transform:rotate(-4deg)}37%{transform:rotate(7deg)}54%{transform:rotate(3deg)}72%{transform:rotate(6deg)}",
    13,
    17,
  );
}
for (const up of [true, false]) {
  // Keep the cuff fixed to the palm while the thumb folds and extends.
  const s = up ? 1 : -1,
    arc = up ? 1 : 0;
  const { carry } = pose(
    up ? "thumb-up" : "thumb-down",
    2530,
    [
      [0, 1, 0],
      [16, 0.18, 1.61],
      [31, 2.41, -0.85],
      [48, 0.46, 1.28],
      [66, 1.89, -0.41],
      [81, 0.72, 0.37],
      [100, 1, 0],
    ],
    (h, x) => {
      const v = (n) => n * s;
      return [
        `M7 ${12 - s}v${v(8)}a1 1 0 0 ${arc} -1 ${s}h-2a1 1 0 0 ${arc} -1 ${-s}v${v(-7)}a1 1 0 0 ${arc} 1 ${-s}h3a4 4 0 0 ${1 - arc} 4 ${v(-4)}l${x} ${v(-h)}a2 2 0 0 ${arc} 4 0l${-x} ${v(4 + h)}h3a2 2 0 0 ${arc} 2 ${v(2)}l-1 ${v(5)}a2 3 0 0 ${arc} -2 ${v(2)}h-7a3 3 0 0 ${arc} -3 ${v(-3)}`,
      ];
    },
  );
  carry(
    `16%{transform:rotate(${9 * s}deg)}31%{transform:rotate(${-9 * s}deg)}48%{transform:rotate(${5 * s}deg)}66%{transform:rotate(${-5 * s}deg)}`,
    7,
    12,
  );
}
{
  const { move } = score("tic-tac", 2310);
  // Each O gets a turn between the independently timed X marks.
  for (const [i, t] of [
    [1, 21],
    [8, 71],
  ])
    move(
      i,
      `0%,100%{stroke-dasharray:1.3 1.3;stroke-dashoffset:0}0%,${t}%{opacity:0;stroke-dashoffset:1.23}${t + 3}%{opacity:1}${t + 21}%{stroke-dashoffset:0}`,
    );
}
{
  const { move } = score("tilt-shift", 2720);
  move(
    [1, 2, 3, 4, 5, 6, 7, 8],
    "15%{transform:rotate(-13deg) scale(.82)}37%{transform:rotate(73deg) scale(1.06)}53%{transform:rotate(115deg) scale(.76)}71%{transform:rotate(191deg) scale(1.04)}100%{transform:rotate(180deg)}",
    12,
    12,
  );
  move(
    9,
    "15%{transform:translate(-2.71px,1.46px) scale(.83)}36%{transform:translate(1.85px,-1.11px) scale(1.61)}54%{transform:translate(.38px,-.28px) scale(.74)}71%{transform:scale(1.48)}",
  );
}
for (const text of [false, true]) {
  const frames = [
    [0, 12, 1],
    [15, 7.5, 0.56],
    [35, 14.93, 0.93],
    [52, 10.17, 0.76],
    [71, 13.71, 1.04],
    [84, 11.52, 0.93],
    [100, 12, 1],
  ];
  const { move } = pose(
    text ? "timeline-event-text" : "timeline-event",
    2830,
    frames,
    (x) => [
      `M${x - 2} 20a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`,
      `M${x - 2} 20H4`,
      `M${x + 2} 20H20`,
    ],
  );
  move(
    text ? [4, 5, 6] : 4,
    frames
      .map(([t, x, k]) => `${t}%{transform:translateX(${x - 12}px) scale(${k})}`)
      .join(""),
    12,
    15,
  );
}
for (const [name, order, times, vessel] of [
  ["tip-jar", [1, 2, 3], [21, 55, 65, 76], 4],
  ["tip-jar-euro", [4, 3], [21, 61, 76], 1],
  ["tip-jar-pound", [3, 4], [21, 62, 76], 1],
]) {
  const { move, carry } = writeLabel(
    name,
    order,
    times,
    name.endsWith("euro") ? [3] : [],
  );
  // Both sides of the neck terminate on the sloping lid. Extend the
  // rim by one unit on either side, using the same slope.
  const tilt = [
    [0, 4, 0],
    [14, 3.36, -0.15],
    [26, 4.9, 0],
    [39, 3.46, 0.14],
    [52, 4.59, -0.052],
    [70, 3.77, 0.026],
    [100, 4, 0],
  ];
  move(
    vessel,
    tilt
      .map(
        ([t, y, k]) =>
          `${t}%{d:path("M17 ${y + 5 * k}V5.882c0 .685 .387 1.312 1 1.618s1 .933 1 1.618v8.882a3 3 0 0 1 -3 3h-8a3 3 0 0 1 -3 -3v-8.882c0 -.685 .387 -1.312 1 -1.618s1 -.933 1 -1.618V${y - 5 * k}")}`,
      )
      .join(""),
  );
  move(
    vessel + 1,
    tilt.map(([t, y, k]) => `${t}%{d:path("M6 ${y - 6 * k}L18 ${y + 6 * k}")}`).join(""),
  );
  carry(
    "14%{transform:scale(1.06,.92)}26%{transform:scale(.97,1.04)}39%{transform:rotate(-4deg)}52%{transform:rotate(3deg)}69%{transform:rotate(-1deg)}",
    12,
    21,
    { includeExtras: true },
  );
}

{
  const { carry, ink } = score("tir", 2860);
  carry(
    "14%{transform:translateX(-.89px) scale(1.02,.89)}32%{transform:translateX(1.19px) rotate(-3deg)}49%{transform:translate(.73px,-1.78px) rotate(3deg)}62%{transform:translateX(.54px) scale(1.03,.87)}76%{transform:translateX(.86px) rotate(-2deg)}",
    12,
    19,
  );
  for (const t of [0, 21])
    ink(
      "M4 22h7",
      `${13 + t}%{opacity:0;transform:translateX(9px) scaleX(.24)}${31 + t}%{opacity:1;transform:translateX(3px)}${48 + t}%{opacity:0;transform:translateX(-2px) scaleX(.38)}`,
      7.5,
      22,
      1.5,
    );
}
{
  const { move } = score("tools", 2790);
  // Slide along each tool's own axis. Both exposed ruler ends stop at
  // the edges of the pencil, leaving the middle hidden under its shaft.
  move(
    [1, 2],
    "14%{transform:translate(1.48px,-1.48px)}32%{transform:translate(-1.16px,1.16px)}48%{transform:translate(1px,-1px)}66%{transform:translate(-.81px,.81px)}",
    12,
    12,
  );
  for (const side of [-1, 1]) {
    const t = side === -1 ? 0 : 7;
    move(
      side === -1 ? [3, 4] : [5, 6],
      `${t + 12}%{transform:translate(${side * 0.28}px,${side * 0.28}px) scale(.86)}${t + 31}%{transform:translate(${side * -0.24}px,${side * -0.24}px) scale(1.12)}${t + 51}%{transform:translate(${side * 0.42}px,${side * 0.42}px) scale(.79)}${t + 68}%{transform:translate(${side * -0.08}px,${side * -0.08}px) scale(1.04)}`,
      12,
      12,
    );
  }
}
{
  const { move } = score("tools-kitchen", 2650);
  move(
    [1, 2, 5],
    "16%{transform:rotate(-6deg)}34%{transform:translateY(.36px) rotate(2deg) scale(.92,.88)}52%{transform:rotate(-5deg)}71%{transform:rotate(1deg) scale(.97,.93)}",
    8,
    18,
  );
  move(
    [3, 4],
    "12%{transform:translateY(1.28px) rotate(-3deg)}29%{transform:translateY(-1.24px) rotate(3deg)}47%{transform:translateY(1.12px) rotate(-3deg)}67%{transform:translateY(-.75px) rotate(2deg)}",
    19,
    16,
  );
}
{
  const { move } = score("tools-kitchen-2-pin", 2630);
  move(
    [2, 3],
    "15%{transform:rotate(-9deg)}37%{transform:translateY(1.31px) rotate(3deg)}56%{transform:translateY(-1.39px) rotate(-6deg)}74%{transform:translateY(.49px)}",
    8,
    16,
  );
  move(
    1,
    "18%{transform:translateY(-.91px) rotate(7deg)}42%{transform:translateY(.73px) scale(.87,.92)}66%{transform:translateY(-.87px) rotate(5deg)}",
    18,
    11,
  );
  move(
    [4, 5],
    "15%{transform:translateY(.47px) scale(.83)}34%{transform:translateY(-1.2px) scale(.74,.85)}51%{transform:translateY(.53px) scale(1.11,.79)}69%{transform:translateY(-.73px) scale(.92)}",
    19,
    18,
  );
}
{
  const { move, carry } = score("tower", 2750);
  move(
    2,
    "17%{transform:scale(1.24,.42)}36%{transform:scale(.83,1.45)}52%{transform:scale(1.12,.76)}68%{transform:scale(.96,1.16)}",
    12,
    21,
  );
  carry(
    "14%{transform:scale(1.1,.74)}33%{transform:scale(.92,1.07)}53%{transform:scale(1.04,.9)}71%{transform:scale(.98,1.03)}",
    12,
    21,
  );
}
