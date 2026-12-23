import { score } from "./score.mjs";
const r = (v) => +v.toFixed(3);
{
  const { move, ink } = score("bulldozer", 2530);
  // Hinge the blade at the end of the hydraulic arm. Keep its heel
  // vertical while the arm travels on a circle around the track.
  const poses = [
    [0, 0, 0],
    [18, 0.31, 7],
    [27, -0.14, 10],
    [34, -0.72, 12],
    [42, -1.13, 13],
    [55, -1.05, 16],
    [60, -0.61, 9],
    [65, -0.06, -4],
    [71, 0.44, -12],
    [83, -0.27, 4],
    [100, 0, 0],
  ].map(([t, a, k]) => [t, r(3 * Math.cos(a)), r(3 * Math.sin(a)), k]);
  move(
    8,
    poses
      .map(([t, x, y]) => `${t}%{d:path("M${r(16 + x)} ${r(17 + y)}L16 17")}`)
      .join(""),
  );
  move(
    3,
    poses
      .map(
        ([t, x, y, k]) =>
          `${t}%{transform:translate(${r(x - 3)}px,${y}px) rotate(${k}deg)}`,
      )
      .join(""),
    19,
    17,
  );
  ink(
    "M8.23 17H9.77",
    "8%{opacity:0;transform:scaleX(.3)}21%{opacity:1;transform:translateX(1px)}41%{transform:translateX(-1px)}61%{transform:translateX(1px)}78%{transform:translateX(-1px)}91%{opacity:0}",
    9,
    17,
    1.46,
  );
}
{
  const { move, ink } = score("bus-stop", 2590);
  // The sign stays put while the bus pulls out from behind it.
  move(
    [2, 3, 4, 5, 6, 7],
    "19%{transform:translate(-1.8px,-.48px) scale(.7)}34%{transform:translate(-1.72px,.31px) scale(.85)}46%{transform:translate(.48px,.43px) scale(.97)}59%{transform:translateY(-.31px)}74%{transform:translate(-1.42px,-.12px) scale(.79)}",
    15,
    19,
  );
  ink(
    "M10 13H12.81",
    "23%{opacity:0;transform:scaleX(.27)}43%,57%{opacity:1;transform:none}72%{opacity:0;transform:scaleX(.19)}",
    10,
    13,
    1.53,
  );
}
{
  const { move } = score("car-crane", 2480);
  // Retract the telescopic boom before raising the jib. The cable
  // stays vertical in world space, independent of the boom angle.
  const poses = [
    [0, 22, 3, 5],
    [19, 16, 2.51, 4.31],
    [37, 8.83, 2.14, 5.47],
    [53, 9.54, 2.21, 4.91],
    [68, 15.76, 2.94, 4.28],
    [83, 21.66, 3.7, 6.21],
    [100, 22, 3, 5],
  ];
  move(
    6,
    poses.map(([t, x, y, z]) => `${t}%{d:path("M4 12V6L${x} ${y}V${z}")}`).join(""),
  );
}
{
  const { move } = score("car-4wd", 2290);
  const poses = [
    [0, 0, 0, 0],
    [16, -0.81, 0.62, -23],
    [34, 1.51, -1.34, 25],
    [48, 1.11, -1.13, 21],
    [66, -1.55, 1.35, -27],
    [82, 0.48, -0.64, 8],
    [100, 0, 0, 0],
  ];
  for (const [i, x, y] of [
    [1, 7, 6],
    [2, 7, 18],
    [3, 17, 6],
    [4, 17, 18],
  ]) {
    move(
      i,
      poses
        .map(
          ([t, a, b, k]) =>
            `${t}%{transform:translateY(${(x === 7 ? 1 : -1) * (y === 6 ? a : b)}px) rotate(${y === 6 ? k : -k * 0.34}deg)}`,
        )
        .join(""),
      x,
      y,
    );
  }
  for (const [i, y] of [
    [5, 18],
    [6, 6],
  ])
    move(
      i,
      poses
        .map(
          ([t, a, b]) =>
            `${t}%{d:path("M9 ${y + (i === 5 ? b : a)}L15 ${y - (i === 5 ? b : a)}")}`,
        )
        .join(""),
    );
}
{
  const { move } = score("car-crash", 1940);
  move(
    [1, 2],
    "16%{transform:translateX(-1.33px)}33%{transform:translateX(1.57px) scaleX(.97)}38%{transform:translateX(1.35px) scale(.82,1.08)}52%{transform:translate(-.65px,-.62px) rotate(7deg)}66%{transform:translateY(.63px) rotate(-4deg)}77%{transform:rotate(2deg)}",
    14,
    17,
  );
  for (const [i, x, y] of [
    [3, 0, -1],
    [4, 1, 0],
    [5, 0.71, 0.71],
    [6, 0.71, -0.71],
  ]) {
    const t = (i % 3) * 3;
    move(
      i,
      `16%,${26 + t}%{opacity:0;transform:scale(.36)}${36 + t}%{opacity:1;transform:none}${53 + t}%{opacity:0;transform:translate(${1.38 * x}px,${1.38 * y}px)}71%{opacity:0;transform:scale(.71)}89%{opacity:1;transform:none}`,
      15,
      12,
    );
  }
}
{
  const { move, carry } = score("car-door", 2460);
  // The sash slides down the inclined leading edge, never outside it.
  const poses = [
    [0, 10],
    [14, 10.61],
    [36, 6.14],
    [48, 6.37],
    [58, 7.45],
    [74, 10.46],
    [100, 10],
  ];
  move(
    2,
    poses
      .map(
        ([t, y]) => `${t}%{d:path("M19 ${y}H${r(3 + Math.max(0, ((9 - y) * 2) / 3))}")}`,
      )
      .join(""),
  );
  move(
    1,
    "14%{transform:rotate(-26deg)}33%{transform:none}61%{transform:rotate(17deg)}",
    13,
    14,
  );
  carry(
    "18%{transform:none}42%,53%{transform:translateX(.42px) scaleX(.67) skewY(-7deg)}74%{transform:none}",
    3,
    10,
  );
}
for (const auto of [false, true]) {
  const { move } = score(auto ? "car-fan-auto" : "car-fan", auto ? 2780 : 2350);
  const poses = [
    [0, 0, 1, 0],
    [13, -18, 0.9, -0.56],
    [22, 18, 0.7, -2.46],
    [34, 145, 0.7, -2.46],
    [43, 297, 0.7, -2.46],
    [52, 449, 0.7, -2.46],
    [61, 583, 0.7, -2.46],
    [73, 674, 0.7, -2.46],
    [81, 708, 0.7, -2.46],
    [89, 721, 0.84, -1.27],
    [100, 720, 1, 0],
  ];
  const keys = poses
    .map(
      ([t, a, s, d]) =>
        `${t}%{transform:translate(${auto ? d : 0}px,${auto ? d : 0}px) rotate(${a}deg) scale(${auto ? s : 1});animation-timing-function:linear}`,
    )
    .join("");
  if (!auto) move([1, 2, 3, 4], keys, 12, 12);
  else {
    move([1, 3, 4], keys, 12, 12);
    // Unfold the clipped blade only after the rotor has cleared the A.
    const short = "M16 12H16L16 12Q16 12 16 12L12 12L14.044 14.624";
    const full = "M12 12H21L19.086 16.912Q18.22 19.19 16.161 17.34L12 12L12 12";
    move(
      2,
      keys + `0%,13%,89%,100%{d:path("${short}")}22%,81%{d:path("${full}")}`,
      12,
      12,
    );
    move(
      [5, 6],
      "19%{transform:scale(.81)}43%{transform:scale(1.08)}60%{transform:scale(.94)}78%{transform:scale(1.08)}",
      19,
      18,
    );
  }
}
{
  const { move } = score("car-garage", 2320);
  move(
    [1, 2, 3],
    "16%{transform:translate(-1.52px,-.62px) scale(.86)}39%,51%{transform:translate(.92px,-2.3px) scale(.52)}64%{transform:translate(1.13px,-1.45px) scale(.69)}82%{transform:translateY(.12px) scale(.97)}",
    12,
    21,
  );
  move(
    4,
    "16%{transform:scaleY(.78)}43%,56%{transform:translateY(1.84px) scaleX(.86)}75%{transform:translateY(-.42px)}",
    12,
    6,
  );
}
{
  const { move } = score("car-lifter", 2630);
  // Each crossing arm spans sqrt(149) units. Solve half-width
  // at every height and slide the two shoes along their rails.
  const poses = [
    [0, 7],
    [14, 8.41],
    [27, 10.43],
    [38, 12.71],
    [49, 13.09],
    [61, 11.06],
    [74, 8.06],
    [81, 6.34],
    [89, 7.45],
    [100, 7],
  ].map(([t, y]) => [t, y, (y + 21) / 2, r(Math.sqrt(149 - ((21 - y) / 2) ** 2) / 2)]);
  for (const [i, s] of [
    [1, -1],
    [2, 1],
  ]) {
    move(
      i,
      poses
        .map(
          ([t, y, m, w]) =>
            `${t}%{d:path("M${r(12 + s * w)} 21L${r(12 - s * w)} ${m}L${r(12 + s * w)} ${y}")}`,
        )
        .join(""),
    );
  }
  move(3, poses.map(([t, y]) => `${t}%{transform:translateY(${r(y - 7)}px)}`).join(""));
}
{
  const { move } = score("car-suspension", 2210);
  const poses = [
    [0, 16],
    [15, 13.67],
    [26, 16.43],
    [39, 12.74],
    [52, 16.6],
    [64, 13.35],
    [75, 16.39],
    [86, 15.21],
    [100, 16],
  ];
  move(1, poses.map(([t, y]) => `${t}%{transform:translateY(${r(y - 16)}px)}`).join(""));
  move(2, poses.map(([t, y]) => `${t}%{d:path("M12 ${y}V4")}`).join(""));
  for (const [i, y0] of [
    [4, 11],
    [5, 14],
    [6, 8],
  ]) {
    move(
      i,
      poses
        .map(
          ([t, y]) => `${t}%{transform:translateY(${r(((y - 16) * (y0 - 3)) / 12)}px)}`,
        )
        .join(""),
    );
  }
}
{
  const { move, ink } = score("car-turbine", 2470);
  move(
    [5, 6, 7, 8, 9],
    "0%{transform:rotate(0deg)}18%{transform:rotate(67deg);animation-timing-function:linear}39%{transform:rotate(401deg);animation-timing-function:linear}61%{transform:rotate(827deg);animation-timing-function:linear}81%{transform:rotate(1041deg)}100%{transform:rotate(1080deg)}",
    11,
    13,
  );
  for (const t of [8, 30, 50])
    ink(
      "M11.64 7H14.67",
      `${t}%{opacity:0;transform:scaleX(.28)}${t + 11}%{opacity:1;transform:none}${t + 20}%{opacity:0;transform:translateX(1.21px) scaleX(.38)}`,
      13,
      7,
      1.24,
    );
}

{
  const { move } = score("car-suv", 2470);
  const poses = [
    [0, 0, 0, 0, 0],
    [16, 0, -2.47, -1.03, -5],
    [28, 0, -0.68, -1.74, -8],
    [39, 0, 0.53, -0.53, 3],
    [51, -2.61, 0, -1.39, 7],
    [64, -0.39, 0, -1.62, 6],
    [74, 0.81, 0, 0.12, -3],
    [88, -0.31, 0, -0.24, 1],
    [100, 0, 0, 0, 0],
  ];
  move(
    [3, 4, 5, 6, 7],
    poses
      .map(([t, , , y, a]) => `${t}%{transform:translateY(${y}px) rotate(${a}deg)}`)
      .join(""),
    12,
    12,
  );
  for (const i of [1, 2])
    move(i, poses.map((p) => `${p[0]}%{transform:translateY(${p[i]}px)}`).join(""));
}
{
  const { carry, ink } = score("car-off-road", 2550);
  carry(
    "12%{transform:translateY(.84px)}28%{transform:translateY(-1.72px) rotate(-14deg)}42%{transform:translateY(-3.34px) rotate(-3deg)}53%{transform:translateY(-2px) rotate(12deg)}66%{transform:translateY(.89px) rotate(-4deg)}79%{transform:translateY(-.57px) rotate(3deg)}",
    12,
    17,
  );
  ink(
    "M21 21L17 18.82L13 21",
    "11%{opacity:0;transform:translate(1.2px,1px) scale(.41)}25%{opacity:1;transform:none;animation-timing-function:linear}55%{opacity:1;transform:translateX(-10px)}69%{opacity:0;transform:translate(-12px,1px) scale(.54)}",
    17,
    21,
    1.58,
  );
}
{
  const { move, ink } = score("camper", 2370);
  const poses = [
    [0, 8],
    [17, 6.71],
    [38, 9.79],
    [55, 9.76],
    [73, 7.13],
    [87, 8.34],
    [100, 8],
  ];
  move(
    3,
    poses
      .map(
        ([t, y]) =>
          `${t}%{d:path("M5 18H4A1 1 0 0 1 3 17V${y - 2}a2 2 0 0 1 2 -2h12a4 4 0 0 1 4 4H3")}`,
      )
      .join(""),
  );
  move(
    5,
    poses
      .map(([t, y]) => `${t}%{d:path("M19 18H20A1 1 0 0 0 21 17V13L18 ${y}")}`)
      .join(""),
  );
  move(7, poses.map(([t, y]) => `${t}%{d:path("M14 ${y}V18")}`).join(""));
  ink(
    "M6.64 13.53H10.1",
    "11%{opacity:0;transform:scaleX(.1)}27%,56%{opacity:1;transform:none}79%{opacity:0;transform:scaleX(.17)}",
    7,
    13,
    1.51,
  );
}
{
  const { move } = score("caravan", 2350);
  move(
    3,
    [
      [0, 4],
      [16, 5.62],
      [36, 2.07],
      [52, 2.37],
      [74, 5.37],
      [86, 3.59],
      [100, 4],
    ]
      .map(([t, y]) => `${t}%{d:path("M8 7L15 ${y}L16 7")}`)
      .join(""),
  );
  move(
    4,
    "14%{transform:translateX(-1.67px)}39%,53%{transform:translateX(-6.21px) scaleX(1.28)}72%{transform:translateX(-2.11px)}85%{transform:translateX(.38px)}",
    14.5,
    12.5,
  );
}
