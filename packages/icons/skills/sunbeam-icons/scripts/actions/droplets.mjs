import { score } from "./score.mjs";

// Reserve the space occupied by the badge using two live round caps.
// A moving circular mask would shear the line ends at grazing angles.
// Each pose gives time, the height of the upper end and the horizontal
// position of the lower end in the unscaled droplet.
const clearance = {
  bolt: [
    [0, 12.08, 13.46],
    [14, 9.74, 12.3],
    [25, 11.44, 13.22],
    [49, 9.23, 11.8],
    [66, 12, 13],
  ],
  code: [
    [0, 13.15, 12.1],
    [35, 11, 9.67],
    [55, 12, 11.7],
    [67, 10.91, 10.4],
  ],
  cog: [
    [0, 11.56, 11.66],
    [36, 9.75, 10.41],
    [62, 10.4, 10.25],
  ],
  dollar: [
    [0, 10.29, 10.3],
    [14, 9.29, 12],
    [27, 7.82, 10.04],
    [51, 10.88, 11.03],
    [63, 8.28, 10],
  ],
  down: [
    [0, 12, 12.23],
    [16, 7.93, 12.34],
    [34, 11.82, 12.4],
    [55, 8.47, 12.18],
    [72, 12.2, 12],
  ],
  up: [
    [0, 12, 12.22],
    [13, 11.7, 12.46],
    [34, 7.51, 12],
    [51, 11.61, 12.38],
    [66, 8.6, 12],
  ],
  exclamation: [
    [0, 12, 13.72],
    [29, 10.31, 14],
    [42, 11.58, 13.21],
    [58, 10.33, 14.2],
  ],
  flame: [
    [0, 9.15, 10.3],
    [27, 8.33, 11.1],
    [38, 9.41, 9.82],
    [51, 8.53, 10.5],
  ],
  heart: [
    [0, 11.28, 10.31],
    [12, 10.77, 10.31],
    [20, 7.85, 8.24],
    [39, 11.84, 11.15],
    [50, 8.31, 8.71],
    [68, 11.7, 10.51],
  ],
  key: [
    [0, 11.25, 10.01],
    [18, 12, 11.56],
    [31, 11.51, 9.51],
    [51, 9.53, 10.34],
    [63, 11, 10.56],
  ],
  pause: [
    [0, 13.46, 13],
    [27, 12.46, 13.5],
    [37, 10.85, 12.47],
    [67, 10.85, 12.47],
    [87, 13.9, 13.34],
  ],
  pin: [
    [0, 10.88, 12.2],
    [13, 12, 12.1],
    [29, 7.4, 13.5],
    [46, 11.83, 11.95],
    [59, 9.12, 12.32],
    [71, 11.53, 12.19],
  ],
  question: [
    [0, 10.88, 13.22],
    [16, 10.41, 13],
    [35, 7.9, 12.54],
    [54, 10.16, 13.48],
  ],
  search: [
    [0, 10.88, 12.1],
    [15, 10.77, 9.5],
    [31, 9.22, 9.14],
    [47, 7.45, 11.29],
    [62, 9.6, 11.6],
    [78, 10.52, 9.12],
  ],
  share: [
    [0, 13.02, 12.61],
    [15, 12.1, 11.07],
    [33, 8.32, 13.7],
    [49, 12.01, 10.46],
    [68, 9.02, 13],
  ],
  spark: [
    [0, 11.54, 11.75],
    [14, 13.15, 13],
    [33, 8.33, 9.18],
    [48, 12, 12.71],
    [67, 9.36, 10.03],
  ],
  star: [
    [0, 10.03, 11.05],
    [16, 12, 12],
    [39, 8.27, 9.41],
    [61, 8.67, 9.82],
    [78, 11.22, 11.85],
  ],
};
const r = (x) => +x.toFixed(3);
function outline(y, x) {
  const a = Math.max(0, (y - 10.877) / 3.37);
  const b = Math.min(10.877, y);
  const join = r(13.174 + ((b - 3.617) * 4.89) / 7.26);
  const u = (x - 7.502) / 8.996;
  const upper = `M${r(join + 1.93 * a - a * a)} ${y}Q${r(join + 0.965 * a)} ${r(b + 1.64 * a)} ${join} ${b}L13.174 3.617`;
  // De Casteljau subdivision keeps both end tangents on the belly.
  const lower = `C${r(7.502 + 2.602 * u)} ${r(19.423 + 2.105 * u)} ${r(7.502 + 5.204 * u + 1.19 * u * u)} ${r(19.423 + 2.105 * u * (2 - u))} ${r(7.502 + 7.806 * u + 3.57 * u * u - 2.38 * u * u * u)} ${r(19.423 + 6.315 * u * (1 - u))}`;
  return (
    upper +
    "c-.42 -.625 -1.287 -.803 -1.936 -.397a1.376 1.376 0 0 0 -.41 .397l-4.893 7.26c-1.695 2.838 -1.035 6.441 1.567 8.546" +
    lower
  );
}
function drop(name, ms, poses) {
  const action = score("droplet-" + name, ms);
  const frames = poses.map(
    ([t, w, h, dx = 0]) => `${t}%{transform:translateX(${dx}px) scale(${w},${h})}`,
  );
  const caps = clearance[name];
  const path = [...caps, [100, ...caps[0].slice(1)]]
    .map(([t, y, x]) => `${t}%{d:path("${outline(y, x)}")}`)
    .join("");
  action.move(1, frames.join("") + path, 12, 21);
  return action;
}
{
  const { move, ink } = drop("bolt", 2190, [
    [14, 0.89, 1.06],
    [25, 1.13, 0.82],
    [38, 0.97, 1.02],
    [54, 1.09, 0.88],
    [67, 0.94, 1.04],
  ]);
  move(
    2,
    "14%{transform:translate(-1.35px,-3.26px) scale(.83)}25%{transform:translateY(.6px) scale(1.12)}37%{transform:translate(-1px,-1.44px) scale(.82)}49%{transform:translate(-1.36px,-3px)}54%{transform:translateY(.42px) scale(1.07)}73%{transform:none}",
    19,
    19,
  );
  for (const t of [17, 46])
    ink(
      "M10.3 13.43L10.7 14.33M12.93 12.15V13.14",
      `${t}%{opacity:0;transform:scale(.36)}${t + 10}%{opacity:1;transform:none}${t + 21}%{opacity:0;transform:scale(.74)}`,
      12,
      12,
      1.5,
    );
}
{
  const { move } = drop("code", 2280, [
    [16, 0.86, 0.94],
    [35, 1.19, 0.83],
    [53, 1.1, 0.92],
    [72, 0.9, 1.05],
  ]);
  for (const s of [-1, 1]) {
    move(
      s < 0 ? 3 : 2,
      `16%{transform:translateX(${-s * 0.32}px) scaleY(.76)}35%{transform:translateX(${s * 0.98}px) scaleY(1.44)}52%{transform:translateX(${s * 0.29}px)}67%{transform:translateX(${s * 0.88}px) scaleY(1.36)}`,
      18.5,
      19,
    );
  }
}
{
  const { move } = drop("cog", 2530, [
    [15, 1.09, 0.9],
    [37, 0.87, 1.04],
    [58, 1.05, 0.96],
    [77, 0.97, 1.03],
  ]);
  move(
    [2, 3, 4, 5, 6, 7, 8],
    "13%{transform:rotate(-21deg)}36%{transform:translate(-1.77px,-2.17px) rotate(112deg)}62%{transform:translate(-1.6px,-1.05px) rotate(296deg)}83%{transform:rotate(372deg)}100%{transform:rotate(360deg)}",
    19,
    19,
  );
}
{
  const { move } = drop("dollar", 2340, [
    [12, 0.92, 1.03],
    [23, 1.07, 0.86],
    [43, 0.91, 1.06],
    [68, 1.09, 0.9],
    [82, 0.96, 1.02],
  ]);
  move(
    [2, 3],
    "16%{transform:translateY(.53px) scale(1,.79)}31%{transform:translate(-1.61px,-2.55px) scale(.87,1.03)}51%{transform:translateY(.73px) scale(1.11,.71)}66%{transform:translate(-.57px,-.81px) scale(.97,.91)}79%{transform:none}",
    19,
    18,
  );
}
for (const up of [false, true]) {
  const { move } = drop(
    up ? "up" : "down",
    2220,
    up
      ? [
          [15, 1.09, 0.81],
          [36, 0.9, 1.06],
          [51, 1.04, 0.91],
          [69, 0.94, 1.02],
        ]
      : [
          [15, 0.96, 1.04],
          [36, 1.14, 0.81],
          [52, 0.91, 1.04],
          [71, 1.08, 0.9],
        ],
  );
  const poses = up
    ? [
        [13, 0.55],
        [34, -5.62],
        [51, -0.5],
        [66, -3.7],
        [82, 0.37],
      ]
    : [
        [16, -4.71],
        [34, 0.84],
        [55, -3.73],
        [72, 0.61],
        [83, -0.4],
      ];
  move([2, 3], poses.map(([t, dy]) => `${t}%{transform:translateY(${dy}px)}`).join(""));
}
{
  const { move } = drop("exclamation", 2100, [
    [14, 1.08, 0.85],
    [32, 0.94, 1.05],
    [44, 1.13, 0.83],
    [63, 0.96, 1.03],
  ]);
  move(
    2,
    "13%{transform:translateY(.54px) scaleY(.63)}29%{transform:translateY(-2.87px) scaleY(1.2)}42%{transform:none}58%{transform:translateY(-1.52px)}71%{transform:none}",
    19,
    17.5,
  );
  move(
    3,
    "21%{transform:none}34%{transform:translateY(-1.02px) scale(1.27)}46%{transform:scale(1.61,.89)}64%{transform:translateY(-.53px) scale(1.22)}",
    19,
    22,
  );
}
{
  const { move } = drop("flame", 2370, [
    [19, 0.88, 0.95, -1],
    [42, 1.1, 0.88],
    [62, 0.91, 1.04, -1],
    [80, 1.03, 0.92],
  ]);
  // Keep the foot fixed as the tip flickers from side to side.
  move(
    2,
    "13%{transform:skewX(7deg) scale(.91,.72)}27%{transform:skewX(-8deg) scale(.85,1.23)}38%{transform:skewX(3deg) scale(.87,.85)}51%{transform:skewX(-6deg) scale(.96,1.13)}62%{transform:skewX(5deg) scale(.89,.79)}74%{transform:scale(.93,1.07)}",
    18,
    22,
  );
}
{
  const { move } = score("droplet-half", 2440);
  // The split is a flexible meniscus pinned at both ends.
  const stops = [
    [0, 0],
    [17, -3.61],
    [38, 3.69],
    [54, -2.84],
    [68, 1.95],
    [80, -1.04],
    [100, 0],
  ];
  move(
    2,
    stops
      .map(([t, k]) => `${t}%{d:path("M12 3C12 8 ${12 + k} 9 ${12 + k} 13S12 18 12 21")}`)
      .join(""),
  );
}
{
  const { move } = drop("heart", 2240, [
    [16, 1.14, 0.79],
    [31, 0.94, 1.04],
    [49, 1.12, 0.83],
    [63, 0.96, 1.03],
    [77, 1.04, 0.95],
  ]);
  move(
    2,
    "12%{transform:scale(.71)}24%{transform:translate(-.74px,-1.27px) scale(1.16)}39%{transform:scale(.82)}53%{transform:translate(-.61px,-.89px) scale(1.09)}68%{transform:scale(.93)}",
    18,
    18.5,
  );
}
{
  const { move } = drop("key", 2450, [
    [19, 0.93, 1.04],
    [44, 1.09, 0.88, -0.61],
    [64, 1.04, 0.96],
    [81, 0.94, 1.02],
  ]);
  // Slide along the key shaft and twist around the inserted tooth.
  move(
    [2, 3, 4],
    "13%{transform:translate(.61px,-.61px)}31%{transform:translate(-.6px,.6px) scale(.86)}51%{transform:translate(-.5px,0) rotate(-42deg) scale(.87)}63%{transform:translate(-1px,0) rotate(-36deg) scale(.87)}79%{transform:rotate(6deg) scale(.88)}",
    15,
    21,
  );
}
{
  const { move } = drop("pause", 2250, [
    [17, 0.89, 1.03],
    [35, 1.1, 0.83],
    [67, 1.1, 0.83],
    [83, 0.94, 1.03],
  ]);
  for (let j = 0; j < 2; j++) {
    const t = 6 + j * 11;
    move(
      2 + j,
      `${t}%{transform:none}${t + 15}%{transform:scaleY(.36)}${t + 27}%,67%{transform:scaleY(1.22)}${t + 66}%{transform:scaleY(.84)}`,
      17 + 4 * j,
      19.5,
    );
  }
}
{
  const { move } = drop("pin", 2280, [
    [12, 1.07, 0.91],
    [28, 0.89, 1.05],
    [46, 1.13, 0.82],
    [64, 0.94, 1.03],
    [79, 1.05, 0.96],
  ]);
  move(
    [2, 3],
    "13%{transform:scale(1.09,.76)}29%{transform:translate(-1.33px,-4px) scale(.86,.91)}46%{transform:scale(1.11,.74)}59%{transform:translate(-.69px,-2.09px)}71%{transform:scale(1.06,.88)}",
    19,
    22,
  );
}
{
  const { move } = drop("question", 2320, [
    [21, 0.86, 0.94, -0.67],
    [46, 1.03, 0.84],
    [67, 0.94, 1.04],
  ]);
  move(
    3,
    "16%{transform:translateY(-1px) rotate(-18deg)}35%{transform:translate(-.95px,-1.44px) rotate(21deg) scale(1.19)}54%{transform:translateY(-1px) rotate(-12deg)}73%{transform:rotate(6deg)}",
    19,
    18,
  );
  move(
    2,
    "24%{transform:scale(.62)}42%{transform:translateY(-1.52px) scale(1.46)}59%{transform:none}72%{transform:scale(1.34)}",
    19,
    22,
  );
}
{
  const { move } = drop("search", 2570, [
    [22, 0.95, 1.02],
    [38, 1.04, 0.93],
    [58, 0.93, 1.05],
    [78, 1.06, 0.92],
  ]);
  move(
    [2, 3],
    "15%{transform:translate(-3px,-1px) rotate(12deg)}31%{transform:translate(-4.1px,-2.5px) rotate(-26deg) scale(.83)}47%{transform:translate(-2.37px,-4.21px) rotate(13deg) scale(.82)}62%{transform:translate(-1px,-2.11px) rotate(-21deg)}78%{transform:translate(-3.21px,-.48px) rotate(9deg)}",
    18,
    18,
  );
}
{
  const { move } = drop("share", 2160, [
    [15, 1.06, 0.87],
    [36, 0.87, 1.04],
    [52, 1.02, 0.93],
    [71, 0.94, 1.01],
  ]);
  move(
    [2, 3],
    "15%{transform:translate(-1px,.61px) scale(.86)}33%{transform:translate(1.1px,-4.98px)}49%{transform:translate(-1.51px,.43px) scale(.84)}68%{transform:translate(.62px,-2.75px)}83%{transform:none}",
    19,
    19,
  );
}
for (const star of [true, false]) {
  const { move } = drop(star ? "star" : "spark", 2370, [
    [13, 1.04, 0.91],
    [36, 0.88, 1.04, -0.5],
    [53, 1.06, 0.87],
    [74, 0.92, 1.03],
  ]);
  move(
    2,
    star
      ? "16%{transform:rotate(-14deg) scale(.69)}39%{transform:translate(-1px,-2.19px) rotate(134deg) scale(.96)}61%{transform:translate(-.91px,-1.11px) rotate(301deg) scale(.94)}78%{transform:rotate(367deg) scale(.83)}100%{transform:rotate(360deg)}"
      : "14%{transform:scale(.54)}33%{transform:translate(-1.74px,-2.15px) scale(1.39) rotate(45deg)}48%{transform:scale(.77) rotate(90deg)}67%{transform:translate(-1.04px,-1.46px) scale(1.21) rotate(135deg)}88%,100%{transform:rotate(180deg)}",
    star ? 18 : 19,
    star ? 18.4 : 19,
  );
}
