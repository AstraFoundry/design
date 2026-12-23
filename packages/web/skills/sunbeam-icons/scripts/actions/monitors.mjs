import { score } from "./score.mjs";
{
  const { move } = score("minimize", 1740);
  // Leave the tips separated even at the tightest point of the pinch.
  for (const [i, s] of [
    [1, 1],
    [2, -1],
  ]) {
    const poses = [
      [0, 0, 1],
      [18, -1.1, 0.73],
      [42, 0.91, 0.61],
      [57, 0.83, 0.68],
      [79, -0.46, 1.04],
      [100, 0, 1],
    ];
    move(
      i,
      poses
        .map(
          ([t, v, k]) => `${t}%{transform:translate(${v * s}px,${v * s}px) scale(${k})}`,
        )
        .join(""),
      12 - 2 * s,
      12 - 2 * s,
    );
  }
}
{
  const { move } = score("mirror", 1840);
  // Keep both glints parallel as they travel across the glass.
  move(
    1,
    "18%{transform:translateX(1.41px) scale(.45);opacity:0}26%{transform:translateX(-2.28px) scale(.26);opacity:0}43%{transform:translateX(-1.12px) scale(1.21);opacity:1}61%{transform:translateX(2.18px) scale(.74)}83%{transform:none}",
    12,
    10.75,
  );
}
{
  const { carry, move } = score("mitten", 1970);
  // Pin the elastic cuff to the wrist as the thumb folds inward.
  carry(
    "19%,55%{transform:translateY(.45px) rotate(19deg)}36%,71%{transform:translate(1.27px,.3px) rotate(-14deg)}86%{transform:rotate(5deg)}",
    8,
    13,
  );
  move(
    1,
    '0%,100%{d:path("M5 13L2 8Q1 5 4 6L5 7V5C5 1 12 1 12 5V9L11 13Z")}36%,71%{d:path("M5 13L3.51 8.31Q2.86 5.94 4.54 6.33L5 7V5C5 1 12 1 12 5V9L11 13Z")}',
  );
}
{
  const { move } = score("modem", 2210, { separateStrokes: true });
  for (const [i, t] of [
    [1, 5],
    [2, 14],
    [3, 23],
  ])
    move(
      i,
      [t, t + 43]
        .map(
          (p) =>
            `${p}%{transform:none}${p + 8}%{transform:scale(1.54)}${p + 15}%{transform:scale(.53)}${p + 22}%{transform:none}`,
        )
        .join(""),
      4 + 4 * i,
      17.5,
    );
  for (const [i, up] of [
    [4, true],
    [6, false],
  ]) {
    const poses = up
      ? [
          [0, 0, 1],
          [12, 2.1, 0.69],
          [29, -0.4, 1.14],
          [47, 1.51, 0.63],
          [62, -0.26, 1.16],
          [82, 1.58, 0.73],
          [100, 0, 1],
        ]
      : [
          [0, 0, 1],
          [18, -2.84, 0.66],
          [35, 1.32, 1.17],
          [54, -3.6, 0.53],
          [71, 1.31, 1.14],
          [100, 0, 1],
        ];
    move(
      [i, i + 1],
      poses
        .map(([t, y, k]) => `${t}%{transform:translateY(${y}px) scaleY(${k})}`)
        .join(""),
      up ? 7 : 17,
      up ? 2 : 9,
    );
  }
}
{
  const { carry } = score("molecule", 2380);
  // One third turn permutes the three identical atoms. The hub stays
  // fixed, so bonds cannot slip across their circular sockets.
  carry(
    "13%{transform:rotate(-9deg) scale(.94)}42%{transform:rotate(45deg) scale(.79)}65%{transform:rotate(98deg) scale(.82)}82%{transform:rotate(125deg) scale(.96)}100%{transform:rotate(120deg)}",
    12,
    13.25,
  );
}
{
  const { move, ink } = score("monitor-cloud", 2060);
  move(
    1,
    "19%{transform:translateY(1.29px)}43%,64%{transform:translateY(-1.42px) scale(.88)}81%{transform:translateY(.46px)}",
    12,
    9.5,
  );
  for (const [i, x] of [9.75, 12, 14.25].entries()) {
    const t = 32 + i * 7;
    ink(
      `M${x} 12.11v1.16`,
      `${t}%{opacity:0;transform:translateY(1px)}${t + 9}%{opacity:1}${t + 22}%{opacity:0;transform:translateY(-2px)}`,
      x,
      12.5,
      1.26,
    );
  }
}
for (const play of [true, false]) {
  const { move, ink } = score(play ? "monitor-play" : "monitor-stop", play ? 2070 : 1760);
  // Playback advances the position marker. Stop rewinds it and latches.
  move(
    1,
    play
      ? "14%{transform:translateX(-1.4px) scale(.69)}32%{transform:translate(2px,-1.37px) scale(.87)}67%{transform:translate(0,-1.12px) scale(.82)}"
      : "18%{transform:translateY(-.73px) scale(.61)}31%{transform:translateY(-.56px) scale(.91)}65%{transform:translateY(-.81px) scale(.74)}",
    12,
    9.5,
  );
  ink(
    "M6.1 13.55H17.9",
    play
      ? "17%{opacity:0;transform:scaleX(.02)}28%{opacity:1;transform:scaleX(.21)}70%{opacity:1;transform:scaleX(1)}86%{opacity:0;transform:scaleX(.12)}"
      : "7%{opacity:0;transform:scaleX(.94)}19%,33%{opacity:1;transform:scaleX(.94)}57%{opacity:1;transform:scaleX(.16)}68%{opacity:0;transform:scaleX(.03)}",
    6.1,
    13.55,
    1.38,
  );
}
{
  const { move, mask } = score("monitor-smartphone", 2310);
  move(
    1,
    "13%{transform:translateY(-1.1px)}35%{transform:translate(-4px,-4px) rotate(-24deg)}52%,68%{transform:translate(-7px,-7.5px) rotate(-90deg) scale(.87)}85%{transform:translate(-1.43px,-1px) rotate(4deg)}",
    19,
    15.5,
  );
  mask("phone", 1);
}
{
  const { move, ink } = score("monorail", 2110, { separateStrokes: true });
  // The rail stays in the station as the car pulls forward.
  move(
    [1, 3, 4],
    "21%{transform:translateX(-.87px) scaleX(.84)}52%,61%{transform:translateX(2.89px) scaleX(.63)}82%{transform:translateX(-.47px) scaleX(.91)}",
    8,
    11,
  );
  for (const [i, w] of [2.88, 1.71].entries())
    ink(
      `M1.33 ${6 + i * 2.7}h${w}`,
      `${31 + i * 6}%{opacity:0;transform:translateX(1.4px) scaleX(.1)}${48 + i * 5}%{opacity:1;transform:none}69%{opacity:0;transform:scaleX(.53)}`,
      2.5,
      7,
      0.81,
    );
}
{
  const { carry, ink } = score("mop", 2200);
  carry(
    "18%{transform:translate(2px,-.5px) scale(.71) rotate(-11deg)}43%{transform:translate(-2.12px,.31px) scale(.8) rotate(3deg)}68%{transform:translate(3px,.09px) scale(.73) rotate(-4deg)}85%{transform:translate(-1.62px,0) scale(.84)}",
    12,
    12,
  );
  for (const [t, x, s] of [
    [27, 17, -1],
    [50, 3, 1],
  ])
    ink(
      `M${x} 21h${s * 8}`,
      `${t}%{opacity:0;transform:scaleX(.03)}${t + 14}%{opacity:1;transform:scaleX(1)}${t + 32}%{opacity:0;transform:scaleX(.36)}`,
      x,
      21,
      1.56,
    );
}
for (const vertical of [false, true]) {
  const { move } = score("more-" + (vertical ? "vertical" : "horizontal"), 1950);
  // Thread the middle dot between its neighbours, then uncurl.
  for (const [i, x] of [
    [1, 4],
    [2, 12],
    [3, 20],
  ]) {
    const s = i - 2;
    const poses = [
      [0, 0, 0, 1],
      [18, -s * 2.61, 0, 0.78],
      [40, -s * 2.44, s === 0 ? -4.54 : 2.11, 1.13],
      [62, -s * 2.44, s === 0 ? 4.54 : -2.11, 1.13],
      [81, 0.31 * s, 0, 0.84],
      [100, 0, 0, 1],
    ];
    move(
      i,
      poses
        .map(
          ([t, a, b, k]) =>
            `${t}%{transform:translate(${vertical ? b : a}px,${vertical ? a : b}px) scale(${k})}`,
        )
        .join(""),
      vertical ? 12 : x,
      vertical ? x : 12,
    );
  }
}
{
  const { move, mask } = score("mortar-pestle", 2160);
  move(
    1,
    "17%{transform:translate(-2px,.83px) rotate(-28deg)}34%{transform:translate(-2.6px,1.44px) rotate(-53deg)}55%{transform:translate(2.41px,1.36px) rotate(-15deg)}72%{transform:translate(-1.66px,1px) rotate(-45deg)}86%{transform:translateY(-.88px) rotate(-6deg)}",
    13,
    15.5,
  );
  mask("pestle", 1);
}
{
  const { carry, ink } = score("motorcycle", 2160);
  // Front wheel lifts with the fork, pivoting around the rear axle.
  carry(
    "15%{transform:translate(-.46px,.14px) scale(.86)}35%{transform:translate(1.4px,.79px) scale(.78) rotate(-17deg)}51%{transform:translate(2.36px,.41px) scale(.77) rotate(-14deg)}65%{transform:translateX(2.7px) scale(.78)}79%{transform:translateX(1.52px) scale(.85) rotate(-3deg)}",
    5.5,
    15.5,
  );
  for (const t of [16, 36, 57])
    ink(
      "M3 21.47H13",
      `${t}%{opacity:0;transform:translateX(7px) scaleX(.24)}${t + 10}%{opacity:1;transform:translateX(1px)}${t + 24}%{opacity:0;transform:translateX(-1px) scaleX(.63)}`,
      8,
      21.47,
      1.47,
    );
}
