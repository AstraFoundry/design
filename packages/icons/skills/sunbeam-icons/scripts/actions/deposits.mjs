import { family } from "./badges.mjs";
import { score, pose, trace } from "./score.mjs";

family("crt-monitor", "check off x");
{
  // Project the three visible faces from the same two shoulders. The
  // ridge and the low corner always move as a single vertical edge.
  const box = (x, y) => {
    const apex = 15.4 - x;
    return `M1.68 ${y}L${apex} 1.34L13.72 ${y}L${x} 7.39ZM1.68 ${y}V10.46Q1.68 11.2 2.31 11.61L${x} 14.17V7.39M13.72 ${y}V7.26`;
  };
  const { move } = family("cube", "check minus plus search sparkle x", {
    drawing: `<path d="${box(6.48, 4.36)}"/>`,
  });
  const turns = [
    [0, 6.48, 4.36],
    [14, 5.63, 4.82],
    [33, 7.33, 3.94],
    [51, 6.25, 4.69],
    [68, 4.85, 4.06],
    [82, 6.91, 4.56],
    [100, 6.48, 4.36],
  ];
  move(1, turns.map(([t, x, y]) => `${t}%{d:path("${box(x, y)}")}`).join(""));
}
{
  const { move, dot } = family("cup-soda", "plus star", {
    drawing:
      '<path d="M1.81 7.26H14.19Q13.01 4.13 8 4.13Q2.99 4.13 1.81 7.26ZM2.5 7.26L3.21 11.97Q3.57 14.01 5.98 14.01H7.21"/><path d="M8 4.13L9.11 1.56H12.95"/>',
  });
  move(
    2,
    "14%{transform:rotate(9deg)}32%{transform:rotate(-7deg)}51%{transform:rotate(11deg)}68%{transform:rotate(-6deg)}",
    8,
    4.13,
  );
  for (const [x, t] of [
    [5.22, 0],
    [6.93, 13],
    [5.43, 30],
    [6.92, 47],
  ])
    dot(
      x,
      11.89,
      0.67,
      `${t}%{opacity:0;transform:scale(.38)}${t + 10}%{opacity:1;transform:translateY(-.87px)}${t + 22}%{opacity:1;transform:translateY(-2.15px)}${t + 32}%,100%{opacity:0;transform:translateY(-2.91px) scale(.41)}`,
    );
}
// Each currency has one translucent underdrawing even through both
// horizontal strokes. Hide all nibs together while resetting the pen.
for (const [base, strokes, durations] of [
  [
    "dollar",
    [
      "M10.53 3.44H5.01A2.11 2.11 0 0 0 5.01 7.66H5.85A2.11 2.11 0 0 1 5.85 11.88H2.39",
      "M5.39 1.41V13.93",
    ],
    [40, 23],
  ],
  [
    "euro",
    [
      "M12.38 3.84C9.46 .57 4.68 2.31 4.68 7.9Q4.68 12.65 7.23 13.09",
      "M2.13 6.57H10.72",
      "M2.13 9.19H7.96",
    ],
    [34, 15, 13],
  ],
  [
    "yuan",
    [
      "M1.46 2.59L5.39 7.02L9.32 2.59",
      "M1.88 7.02H9.39",
      "M1.88 10.22H7.3",
      "M5.39 7.02V13.86",
    ],
    [23, 12, 11, 15],
  ],
]) {
  const { move, carry, ink } = family("currency-" + base, "check minus plus sync x", {
    drawing: strokes.map((d) => `<path d="${d}"/>`).join(""),
  });
  ink(strokes.join(""), "8%,88%{opacity:.36}97%{opacity:0}");
  carry("0%,12%,100%{opacity:1}8%,10%{opacity:0}");
  let t = 15;
  durations.forEach((duration, i) => {
    move(
      i + 1,
      `0%,8%,100%{stroke-dasharray:1.4 1.4;stroke-dashoffset:0}10%,${t}%{stroke-dashoffset:1.75}${t + duration}%{stroke-dashoffset:0}`,
    );
    t += duration + 2;
  });
}
{
  const { move } = pose(
    "cylinder-plus",
    2610,
    [
      [0, 6],
      [15, 4.44],
      [31, 8.25],
      [46, 5.83],
      [64, 8.83],
      [82, 5.12],
      [100, 6],
    ],
    (y) => [
      `M5 ${y}a7 3 0 1 0 14 0a7 3 0 1 0 -14 0`,
      `M5 ${y}V18c0 1.657 3.134 3 7 3c.173 0 .345 -.003 .515 -.008M19 12V${y}`,
    ],
  );
  trace(move, 3, 23, 22);
  trace(move, 4, 46, 21);
}

{
  // Keep the dart at full stroke weight in flight. After impact the
  // flights settle on alternating sides of the embedded tip.
  const flights = [
    [0, 6.69, 8.38, 13.14, 2.59],
    [15, 9.04, 6.3, 13.32, 2.89],
    [28, 11.56, 4.34, 13.49, 2.4],
    [43, 6.69, 8.38, 13.14, 2.59],
    [51, 6.69, 8.38, 12.11, 2.41],
    [60, 6.69, 8.38, 13.47, 3.61],
    [69, 6.69, 8.38, 12.88, 2.43],
    [81, 6.69, 8.38, 13.26, 2.84],
    [100, 6.69, 8.38, 13.14, 2.59],
  ];
  const dart = (x, y, u, v) => `M${x} ${y}L${u} ${v}v-1.16M${u} ${v}h1.18`;
  const { move } = family("dartboard", "check star", {
    drawing: `<circle cx="6.69" cy="8.38" r="5.43"/><circle cx="6.69" cy="8.38" r="2.12"/><path d="${dart(...flights[0].slice(1))}"/>`,
  });
  move(3, flights.map(([t, ...p]) => `${t}%{d:path("${dart(...p)}")}`).join(""));
  move(
    2,
    "36%{transform:none}46%{transform:scale(.62)}61%{transform:scale(1.14)}74%{transform:scale(.88)}",
  );
}
function cap(move, x, y, r, h) {
  const times = [
    [0, h],
    [14, 0.64 * h],
    [32, 1.13 * h],
    [50, 0.72 * h],
    [69, 1.09 * h],
    [100, h],
  ];
  move(
    1,
    times
      .map(
        ([t, b]) =>
          `${t}%{d:path("M${x} ${y}a${r} ${b} 0 1 0 ${2 * r} 0a${r} ${b} 0 1 0 ${-2 * r} 0Z")}`,
      )
      .join(""),
  );
}
{
  const { move } = family("database", "alert cog lock search sync", {
    drawing:
      '<path d="M1.87 4.01a5.97 2.33 0 1 0 11.94 0a5.97 2.33 0 1 0 -11.94 0Z"/><path d="M1.87 4.01V11.89Q1.87 14.18 7.27 14.18M13.81 4.01V7.26"/><path d="M1.87 8Q1.87 10.29 7.27 10.29"/>',
  });
  cap(move, 1.87, 4.01, 5.97, 2.33);
  move(
    3,
    "15%{transform:translateY(1.66px)}27%{transform:translateY(2.53px);opacity:0}29%{transform:translateY(-1.9px);opacity:0}46%{transform:translateY(-.58px);opacity:1}63%{transform:translateY(1.29px)}79%{transform:translateY(-.3px)}",
  );
}

// A pulse travels through the stack. The front ellipse narrows at the
// same pivot as its side walls. Keep the result mark on its own clock.
for (const mark of ["backup", "check", "minus", "plus", "x", "zap"]) {
  const { move } = score("database-" + mark, 2630, { separateStrokes: mark === "plus" });
  move(
    1,
    [
      [0, 3.25],
      [15, 1.52],
      [33, 3.83],
      [51, 1.88],
      [69, 3.56],
      [100, 3.25],
    ]
      .map(([t, r]) => `${t}%{d:path("M4 5.25A8 ${r} 0 0 0 20 5.25")}`)
      .join(""),
  );
  move(
    2,
    "14%{transform:translateY(1.37px)}29%{transform:translateY(-1.98px)}48%{transform:translateY(1.17px)}68%{transform:translateY(-1.39px)}",
  );
  if (mark === "minus") trace(move, 4, 23, 38);
  if (mark === "plus") {
    trace(move, 5, 19, 21);
    trace(move, 4, 41, 24);
  }
  if (mark === "zap") trace(move, 4, 23, 37);
  if (mark === "backup")
    move(
      4,
      "15%{transform:rotate(-16deg) scale(.96)}37%{transform:rotate(136deg)}58%{transform:rotate(235deg) scale(.97)}78%{transform:rotate(372deg)}100%{transform:rotate(360deg)}",
      17,
      18,
    );
}
for (const mark of [
  "ai",
  "bolt",
  "code",
  "dollar",
  "down",
  "edit",
  "exclamation",
  "heart",
  "pin",
  "pause",
  "question",
  "share",
  "star",
  "up",
]) {
  const { move } = score("database-" + mark, 2640);
  cap(move, 4, 6, 8, 3);
  // Anchor every tier to y=6 as the body contracts under the cap.
  move(
    mark === "exclamation" ? [2, 3] : mark === "pause" ? [2, 3, 4, 5] : [2, 3, 4],
    "15%{transform:scaleY(.87)}32%{transform:scaleY(1.04)}50%{transform:scaleY(.89)}70%{transform:scaleY(1.03)}",
    12,
    6,
  );
  if (mark === "pin")
    move(
      [5, 6],
      "17%{transform:translateY(-1.34px) scale(.73)}34%{transform:scale(1.06,.77)}52%{transform:translateY(-.87px) scale(.84,1)}69%{transform:scale(1.04,.86)}",
      19,
      22,
    );
  if (mark === "pause")
    for (const [i, t] of [
      [6, 0],
      [7, 10],
    ])
      move(
        i,
        `${t + 11}%{transform:scaleY(.46)}${t + 29}%{transform:scaleY(1.19)}${t + 45}%{transform:scaleY(.66)}${t + 64}%{transform:scaleY(1.09)}`,
        i === 6 ? 17 : 21,
        22,
      );
  if (mark === "question") {
    trace(move, 6, 18, 37, true);
    move(
      5,
      "14%,47%{transform:translateY(-.39px) scale(.48)}62%{transform:scale(1.22)}72%{transform:scale(.83)}",
    );
  }
  if (mark === "share")
    move(
      [5, 6],
      "15%{transform:translate(-.96px,.04px) scale(.76)}35%{transform:translate(1px,-.86px)}52%{transform:translate(-.53px,.32px) scale(.74)}71%{transform:translate(.62px,-.46px)}",
      18.5,
      19.5,
    );
  if (mark === "star")
    move(
      5,
      "14%{transform:rotate(-13deg) scale(.76)}37%{transform:rotate(129deg) scale(.87)}54%{transform:rotate(178deg) scale(.58)}76%{transform:rotate(371deg) scale(.89)}100%{transform:rotate(360deg)}",
      18,
      18.5,
    );
  if (mark === "up")
    move(
      [5, 6],
      "13%{transform:translateY(.65px) scale(.78)}31%{transform:translateY(-1.36px) scale(.9)}51%{transform:translateY(.42px) scale(.75)}73%{transform:translateY(-.82px)}",
      19,
      19,
    );
  if (mark === "ai") {
    trace(move, 5, 16, 27);
    trace(move, 6, 45, 13);
    trace(move, 7, 60, 16);
  }
  if (mark === "bolt") trace(move, 5, 22, 39);
  if (mark === "code") {
    for (const [i, d] of [
      [5, 1],
      [6, -1],
    ])
      move(
        i,
        `15%{transform:translateX(${d * 0.51}px) scale(.72)}33%{transform:translateX(${d * -0.22}px) scale(.82)}53%{transform:translateX(${d * 0.69}px) scale(.81)}71%{transform:translateX(${d * -0.2}px) scale(.88)}`,
      );
  }
  if (mark === "dollar") {
    trace(move, 5, 16, 38);
    move(
      6,
      "14%,51%{transform:scaleY(.78);opacity:0}64%{opacity:1;transform:scaleY(1.04)}",
    );
  }
  if (mark === "down")
    move(
      [5, 6],
      "16%{transform:translateY(-1.38px) scale(.72)}33%{transform:translateY(.44px)}52%{transform:translateY(-.83px) scale(.81)}71%{transform:translateY(.38px)}",
      19,
      19,
    );
  if (mark === "edit")
    move(
      5,
      "16%{transform:translate(.47px,-.61px) rotate(-9deg) scale(.89)}32%{transform:translate(-1.06px,-.85px) rotate(11deg) scale(.81)}45%{transform:translate(-.3px,.32px) rotate(-5deg)}58%{transform:translate(.67px,-1.19px) rotate(7deg) scale(.8)}73%{transform:translate(1px,0) scale(.92)}",
      18.5,
      18.5,
    );
  if (mark === "exclamation") {
    move(
      4,
      "15%{transform:translateY(1px) scaleY(.58)}33%{transform:translateY(-1.32px) scaleY(1.19)}52%{transform:scaleY(.54)}69%{transform:translateY(-.64px)}",
    );
    move(
      5,
      "18%{transform:scale(.53)}36%{transform:scale(1.23)}54%{transform:scale(.71)}73%{transform:scale(1.12)}",
    );
  }
  if (mark === "heart")
    move(
      5,
      "13%{transform:scale(.58)}25%{transform:scale(1.04)}36%{transform:scale(.78)}47%{transform:none}61%{transform:scale(.62)}72%{transform:scale(1.03)}83%{transform:scale(.86)}",
      18,
      18.5,
    );
}
