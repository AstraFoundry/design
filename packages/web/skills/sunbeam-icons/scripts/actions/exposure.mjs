import { score } from "./score.mjs";
{
  const { move, ink } = score("bulb", 2140);
  move(
    1,
    "13%,37%{transform:scale(.84);opacity:0}21%{transform:scale(1.04);opacity:.8}48%{transform:scale(1.14);opacity:1}61%{transform:scale(.92)}77%{transform:scale(1.12)}",
    12,
    12,
  );
  ink(
    "M10 11L12 13L14 11",
    "0%,100%{opacity:0;stroke-dasharray:7 7;stroke-dashoffset:7}9%{stroke-dashoffset:7;opacity:0}22%,31%{opacity:.85;stroke-dashoffset:0}38%{opacity:.18}48%,73%{opacity:1}88%{opacity:0;stroke-dashoffset:-7}",
    12,
    12,
    1.67,
  );
}
{
  const { move } = score("businessplan", 2370);
  // Translate the upper coin and rebuild all rims at the same levels.
  const poses = [
    [0, 6, 10, 14],
    [17, 9.76, 12.64, 15.31],
    [32, 5.1, 9.1, 13.3],
    [52, 8.53, 11.37, 14.44],
    [71, 5.1, 9.87, 14.04],
    [86, 6.81, 10.43, 14.28],
    [100, 6, 10, 14],
  ];
  move(1, poses.map(([t, y]) => `${t}%{transform:translateY(${y - 6}px)}`).join(""));
  for (const i of [1, 2, 3]) {
    move(
      i + 1,
      poses
        .map(
          (p) =>
            `${p[0]}%{d:path("M11 ${p[i]}V${p[i + 1] ?? 18}c0 1.657 2.239 3 5 3s5 -1.343 5 -3V${p[i]}")}`,
        )
        .join(""),
    );
  }
  move(
    [5, 6],
    "17%{transform:translateY(3.4px) scaleY(.83)}32%{transform:translateY(-4.12px) scaleX(-.91)}53%{transform:translateY(2px) scaleX(.91)}71%{transform:translateY(-1.54px) scale(1.08)}",
    5,
    12,
  );
}
{
  const { move } = score("cake-roll", 2350);
  // Spin the spiral in the plane of the elliptical top. Unproject
  // before each rotation so the outer end stays on the top rim.
  move(
    2,
    [0, -18, 51, 148, 244, 334, 385, 352, 360]
      .map(
        (a, i) =>
          `${[0, 13, 26, 38, 49, 61, 73, 86, 100][i]}%{transform:scaleY(.61111) rotate(${a}deg) scaleY(1.63636)}`,
      )
      .join(""),
    12,
    9.5,
  );
}
for (const moon of [true, false]) {
  const { move, ink } = score(
    moon ? "camera-moon" : "camera-bitcoin",
    moon ? 2590 : 2250,
  );
  move(
    2,
    "12%{transform:scale(1.11)}28%{transform:scale(.54)}41%{transform:scale(1.09)}61%{transform:scale(.86)}79%{transform:none}",
    12,
    13,
  );
  if (moon) {
    move(
      3,
      "16%{transform:scale(.79) rotate(13deg)}38%{transform:translate(-.8px,-1.52px) rotate(-27deg) scale(.92)}58%{transform:translate(.21px,-1.43px) rotate(-14deg)}76%{transform:rotate(12deg) scale(.79)}",
      18.5,
      18.5,
    );
    ink(
      "M6.1 11.1V13.4M5.19 12.25H7.01",
      "24%{opacity:0;transform:scale(.28)}47%,55%{opacity:1;transform:none}73%{opacity:0;transform:scale(.31)}",
      6.5,
      12.25,
      1.48,
    );
  } else {
    move(
      [3, 4, 5, 6, 7, 8],
      "13%{transform:translateY(-.62px) scaleX(.62)}36%{transform:translate(-.41px,-2px) scaleX(-1)}49%{transform:translate(-.43px,-1.42px) scaleX(-.81)}66%{transform:translateY(-.34px) scaleX(1.02)}81%{transform:translateY(-.52px) scaleX(.89)}",
      18.5,
      18,
    );
  }
}
{
  const { move } = score("camera-rotate", 2430);
  move(
    [2, 3, 4],
    "15%{transform:rotate(24deg) scale(.76)}36%{transform:rotate(-143deg) scale(1.19)}49%{transform:rotate(-186deg)}64%{transform:rotate(-289deg) scale(1.2)}77%{transform:rotate(-375deg) scale(1.04)}100%{transform:rotate(-360deg)}",
    12,
    13,
  );
  move(
    1,
    "18%{transform:scaleX(.88)}39%{transform:scaleX(1.08)}52%{transform:scaleX(.91)}69%{transform:scaleX(1.06)}",
    12,
    13,
  );
}
{
  const { move, ink } = score("camera-selfie", 2370);
  move(
    2,
    [
      [0, 2],
      [16, 0.39],
      [35, 3.78],
      [52, 3.44],
      [65, 0.16],
      [79, 3.19],
      [100, 2],
    ]
      .map(([t, h]) => `${t}%{d:path("M9.5 15Q12 ${15 + h} 14.5 15")}`)
      .join(""),
  );
  for (const [i, x] of [
    [3, 15],
    [4, 9],
  ])
    move(
      i,
      `12%{transform:translate(-.69px,.36px)}26%{transform:none}36%,47%{transform:scale(${i === 3 ? 1.53 : 1.1},${i === 3 ? 0.28 : 1.1})}56%{transform:none}65%{transform:scale(1.38,.19)}76%{transform:none}`,
      x,
      11,
    );
  ink(
    "M5.5 4.48L3.8 2.91M18.5 4.48L20.2 2.91",
    "52%{opacity:0;transform:scale(.88)}64%{opacity:1;transform:none}77%{opacity:0;transform:scale(1.11)}",
    12,
    10,
    1.51,
  );
}
{
  const { move, dot } = score("capture", 2230);
  for (const [i, x, y] of [
    [1, -1, -1],
    [2, -1, 1],
    [3, 1, -1],
    [4, 1, 1],
  ]) {
    move(
      i,
      `17%{transform:translate(${x * 1.65}px,${y * 1.65}px)}39%,55%{transform:translate(${-x * 2.11}px,${-y * 2.11}px)}68%{transform:translate(${x * 1.14}px,${y * 1.14}px)}81%{transform:translate(${-x * 0.56}px,${-y * 0.56}px)}`,
    );
  }
  move(
    5,
    "14%{transform:translate(-2.54px,1.27px) scale(.82)}26%{transform:translate(1.52px,-1.41px)}41%{transform:scale(1.13)}54%{transform:scale(.47)}68%{transform:scale(1.39)}79%{transform:scale(.87)}",
    12,
    12,
  );
  dot(
    12,
    12,
    1.38,
    "36%{opacity:0;transform:scale(.2)}53%{opacity:1;transform:none}71%{opacity:0;transform:scale(.51)}",
  );
}
