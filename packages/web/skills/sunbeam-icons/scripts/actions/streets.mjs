import { family } from "./badges.mjs";
import { score, trace, drawSlash } from "./score.mjs";
family("bot", "x");
{
  // Both ends of the wave follow the straight sides of the bottle.
  const { move, dot } = family("bottle", "check plus", {
    drawing:
      '<path d="M7.36 13.65H4.88Q3.38 13.65 3.38 12.15V7.15Q3.38 6.14 4.63 4.82L5.29 3.99V2.86Q5.29 2.18 5.97 2.18H7.88Q8.56 2.18 8.56 2.86V3.99L9.22 4.82Q10.47 6.14 10.47 7.15V11.37"/><path d="M5.29 3.99H8.56"/><path d="M3.38 9.74Q5.18 8.68 7.01 9.74T10.47 9.74"/>',
  });
  const wave = [
    [0, 9.74, 8.68],
    [13, 11.37, 12.5],
    [32, 8.79, 7.65],
    [49, 10.86, 12.35],
    [68, 9.11, 7.83],
    [84, 10.42, 10.94],
    [100, 9.74, 8.68],
  ];
  move(
    3,
    wave
      .map(([t, h, c]) => `${t}%{d:path("M3.38 ${h}Q5.18 ${c} 7.01 ${h}T10.47 ${h}")}`)
      .join(""),
  );
  for (const [x, t] of [
    [5.45, 6],
    [7.37, 19],
    [5.81, 41],
    [7.8, 55],
  ])
    dot(
      x,
      9.84,
      0.47,
      `${t}%{opacity:0;transform:scale(.35)}${t + 9}%{opacity:1;transform:translateY(-1.77px)}${t + 20}%{opacity:1;transform:translateY(-3.21px)}${t + 28}%{opacity:0;transform:translateY(-4.37px) scale(.4)}`,
    );
}
for (const y of ["bottom", "top"])
  for (const x of ["left", "right"]) {
    const { move } = score("box-align-" + y + "-" + x, 2780);
    const sx = x === "left" ? 1 : -1,
      sy = y === "top" ? 1 : -1;
    const glide = [
      [0, 0, 0, 1],
      [12, 1.68, 1.04, 0.82],
      [30, 4.5, 4.5, 0.94],
      [44, 3.43, 2.15, 0.82],
      [62, -0.38, 0, 1.04],
      [72, 0.67, 0.56, 0.92],
      [83, 0, -0.27, 1],
      [100, 0, 0, 1],
    ];
    move(
      1,
      glide
        .map(
          ([t, u, v, k]) =>
            `${t}%{transform:translate(${u * sx}px,${v * sy}px) scale(${k})}`,
        )
        .join(""),
    );
    for (const [j, indices] of [
      [0, [2, 6]],
      [1, [3, 10]],
      [2, [4, 9]],
      [3, [5, 8]],
      [4, [7]],
    ]) {
      const t = j * 5;
      move(
        indices,
        `${t + 11}%{transform:scale(.49)}${t + 26}%{transform:scale(1.31)}${t + 43}%{transform:scale(.77)}${t + 65}%{transform:none}`,
      );
    }
  }
{
  const { move } = score("brain-ai", 2810);
  trace(move, 1, 15, 22);
  trace(move, 7, 29, 29);
  trace(move, 8, 58, 12);
  trace(move, 9, 67, 17);
}
{
  // Lift steam above the crown, keeping space at the top of the rise.
  const { move, ink } = family("bread", "plus", {
    drawing:
      '<path d="M7.34 13.47H4.61Q3.28 13.47 3.28 12.14V7.34C1.47 6.65 1.83 3.22 4.68 3.22H11.32C14.17 3.22 14.53 6.65 12.72 7.34"/>',
  });
  move(
    1,
    "13%{transform:scaleY(.69)}31%{transform:scaleY(.86)}47%{transform:scaleY(.74)}66%{transform:scaleY(.88)}83%{transform:scaleY(.78)}",
    8,
    13.47,
  );
  for (const [x, t] of [
    [5.41, 8],
    [8.01, 23],
    [10.63, 39],
    [6.91, 55],
  ]) {
    ink(
      `M${x} 2.93q-.62 -.56 0 -1.41`,
      `${t}%{opacity:0;transform:translateY(.55px) scaleY(.6)}${t + 9}%{opacity:1;transform:none}${t + 22}%{opacity:0;transform:translateY(-.31px)}`,
      x,
      2,
      0.93,
    );
  }
}
{
  const { move, ink } = family("brick-phone", "check sync x", {
    drawing:
      '<path d="M7.37 14H5Q3.12 14 3.12 12.12V5.93Q3.12 3.94 5 3.94H10Q12.12 3.94 12.12 5.93V7.34"/><path d="M4.51 3.94V1.82"/><path d="M5.63 6.88H9.38"/><path d="M5.81 10.14h.36"/>',
  });
  move(
    2,
    "15%{transform:scaleY(.35)}32%{transform:scaleY(1.31)}52%{transform:scaleY(.65)}",
    4.51,
    3.94,
  );
  move(
    3,
    "14%{transform:scaleX(.43)}31%{transform:scaleX(1.07)}44%{transform:scaleX(.37)}61%{transform:scaleX(1.1)}76%{transform:scaleX(.56)}",
  );
  ink(
    "M7.05 1.92Q7.9 2.13 8.26 2.72",
    "15%,49%{opacity:0}28%,62%{opacity:1;transform:translate(.41px,-.31px)}40%,77%{opacity:0;transform:translate(1px,-.68px)}",
    7,
    2,
    0.83,
  );
}
for (const fire of [false, true]) {
  const { move } = score("brick-wall-" + (fire ? "fire" : "shield"), 2740);
  for (const [j, t] of [
    [1, 17],
    [3, 24],
    [2, 31],
    [4, 38],
  ])
    trace(move, j, t, 27);
  if (fire)
    move(
      6,
      "13%{transform:skewX(7deg) scale(.84,.61)}28%{transform:skewX(-7deg) scale(.92,1.09)}44%{transform:skewX(9deg) scale(.76,.67)}57%{transform:skewX(-6deg) scale(.91,1.04)}73%{transform:skewX(4deg) scale(.79,.74)}",
      17.5,
      20.25,
    );
  else {
    trace(move, 5, 46, 20);
    move(
      7,
      "14%{transform:scaleX(.43)}34%{transform:translateY(-.55px) scale(1.13)}51%{transform:scaleX(.55)}72%{transform:scale(1.12)}",
      18,
      16.7,
    );
  }
}
{
  const { move } = family("briefcase", "check clock cog lock plus search star x", {
    drawing:
      '<path d="M2.1 8.55H9.44"/><path d="M5.79 5V3.4Q5.79 2.01 7.18 2.01H8.82Q10.21 2.01 10.21 3.4V5"/><path d="M7.12 13.67H4.55Q2.1 13.67 2.1 11.22V7.45Q2.1 5 4.55 5H11.45Q13.9 5 13.9 7.35"/>',
  });
  move(
    2,
    "15%{transform:scaleY(.45)}33%{transform:scaleY(1.19)}49%{transform:scaleY(.57)}68%{transform:scaleY(1.11)}",
    8,
    5,
  );
  move(
    1,
    [
      [0, 8.55, 9.44],
      [16, 10.62, 7.24],
      [36, 7.1, 13.7],
      [54, 9.88, 7.83],
      [72, 7.39, 12.56],
      [100, 8.55, 9.44],
    ]
      .map(([t, y, end]) => `${t}%{d:path("M2.1 ${y}H${end}")}`)
      .join(""),
  );
}
for (const bright of [false, true]) {
  const { move } = score(bright ? "brightness-up" : "brightness-down", 2830);
  const steps = [
    [0, 1, 1, 0],
    [13, 0.78, 0.92, -9],
    [34, 1.21, 1.12, 26],
    [52, 0.86, 0.96, 32],
    [71, 1.14, 1.06, 50],
    [85, 0.97, 0.99, 41],
    [100, 1, 1, 0],
  ];
  const sign = bright ? 1 : -1;
  move(
    1,
    steps.map(([t, k]) => `${t}%{transform:scale(${1 + sign * (k - 1)})}`).join(""),
    12,
    12,
  );
  move(
    [2, 3, 4, 5, 6, 7, 8, 9],
    steps
      .map(
        ([t, , k, a]) =>
          `${t}%{transform:rotate(${sign * a}deg) scale(${1 + sign * (k - 1)})}`,
      )
      .join(""),
    12,
    12,
  );
}
{
  const { carry, dot } = family("broom", "check");
  carry(
    "14%{transform:rotate(12deg)}33%{transform:translate(1.26px,-.8px) rotate(-8deg)}47%{transform:rotate(8deg)}67%{transform:translate(1.17px,-.44px) rotate(-6deg)}82%{transform:rotate(5deg)}",
    8,
    7,
  );
  for (const [t, x] of [
    [14, 3.77],
    [24, 5.2],
    [49, 4.21],
    [54, 5.52],
  ]) {
    dot(
      x,
      12.3,
      0.51,
      `${t}%{opacity:0}${t + 9}%{opacity:1;transform:translate(-.76px,.43px)}${t + 22}%{opacity:0;transform:translate(-2.1px,-.51px) scale(.53)}`,
    );
  }
}
for (const plus of [false, true]) {
  const { move, dot } = score("bubble-" + (plus ? "plus" : "minus"), 2760);
  move(
    1,
    "12%{transform:scale(.87,.83)}31%{transform:translateY(-.88px) scale(.98,1.03)}49%{transform:scale(.89,.85)}68%{transform:translateY(-.64px) scale(.96,1.01)}",
    10,
    13,
  );
  trace(move, 2, 24, 22);
  if (plus) trace(move, 3, 46, 18);
  for (const [x, t] of [
    [8, 8],
    [11.5, 18],
    [15, 28],
  ])
    dot(
      x,
      11,
      1,
      `${t}%{opacity:0;transform:scale(.35)}${t + 9}%{opacity:1;transform:translateY(-1.22px)}${t + 18}%{opacity:1;transform:none}${t + 38}%{opacity:0;transform:translateY(-.71px) scale(.52)}`,
    );
}
for (const off of [false, true]) {
  const { move, mask } = score(off ? "bug-off" : "bug-play", 2720, {
    separateStrokes: true,
  });
  const anchor = off ? "M17.716 12" : "M18.029 11.752";
  for (const [i, start, x, y, s] of [
    [3, "M6.284 12", 3, 9.4, -1],
    [4, anchor, 21, 9.4, 1],
    [5, "M7 14", 3, 14, 1],
    [6, "M7.063 18.6", 3, 20.5, -1],
  ]) {
    move(
      i,
      [
        [0, 0],
        [13, 1.47],
        [25, -0.83],
        [37, 1.44],
        [50, -0.82],
        [62, 1.42],
        [75, -0.88],
        [86, 0.72],
        [100, 0],
      ]
        .map(([t, v]) => `${t}%{d:path("${start}L${x} ${y + s * v}")}`)
        .join(""),
    );
  }
  if (off) drawSlash({ move, mask }, 8, 49, 31);
  else
    move(
      8,
      "15%{transform:scale(.57)}32%{transform:translateX(1.04px)}51%{transform:scale(.72)}72%{transform:translateX(.84px)}",
      18,
      18,
    );
}
for (const office of [false, true]) {
  // Keep all the windows whole on both sides of the corner crop.
  const windows = office
    ? [
        [4.85, 4.95],
        [4.85, 7.98],
        [4.85, 11.01],
        [10.29, 6.88],
      ]
    : [
        [5.45, 5.23],
        [8.63, 5.23],
        [5.45, 8.44],
        [8.63, 8.44],
      ];
  const walls = office
    ? '<path d="M1.68 13.43H7.28V3.56Q7.28 1.98 5.7 1.98H3.6Q2.02 1.98 2.02 3.56V13.43M7.28 4.48H12.28Q13.97 4.48 13.97 6.16V7.26"/>'
    : '<path d="M1.88 13.43H7.3M3.01 13.43V4.27Q3.01 2.15 5.13 2.15H10.87Q12.99 2.15 12.99 4.27V7.32M5.45 13.43V11.51H7.19"/>';
  const { move } = family(
    office ? "building-office" : "building",
    office ? "check cog lock plus search x" : "check cog lock plus search",
    {
      drawing:
        windows
          .map(
            ([x, y]) =>
              `<circle cx="${x}" cy="${y}" r=".66" fill="currentColor" stroke="none"/>`,
          )
          .join("") + walls,
    },
  );
  for (const [i, t] of [
    [3, 0],
    [1, 9],
    [4, 17],
    [2, 26],
  ]) {
    move(
      i,
      `${t + 6}%{transform:scale(.42);opacity:.25}${t + 19}%{transform:scale(1.22);opacity:1}${t + 35}%{transform:scale(.58);opacity:.43}${t + 56}%{transform:scale(1.13);opacity:1}${t + 70}%{transform:none}`,
    );
  }
}
for (const store of [true, false]) {
  const { move } = score(store ? "building-store-pin" : "building-hospital-pin", 2740);
  move(
    store ? [8, 9] : [6, 7],
    "12%{transform:scale(1.06,.75)}32%{transform:translateY(-1.68px) scale(.78,.93)}48%{transform:scale(1.05,.77)}66%{transform:translateY(-1px) scale(.92,.95)}81%{transform:scale(1.02,.93)}",
    19,
    22,
  );
  if (store)
    move(
      7,
      "14%{transform:scaleX(.58)}32%{transform:scaleX(1.17)}52%{transform:scaleX(.74)}72%{transform:scaleX(1.06)}",
      9,
      21,
    );
  else {
    trace(move, 4, 19, 22);
    trace(move, 5, 42, 22);
  }
}
