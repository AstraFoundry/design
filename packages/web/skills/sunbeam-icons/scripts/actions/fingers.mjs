import { score } from "./score.mjs";

// Heights are the four fingertip centres, ordered from the thumb side.
// A shared vertical edge starts at the higher of the two neighbours.
// Give it one round cap even when both fingers are curled.
function fingers([a, b, c, d]) {
  return `M8 13V${a}a1.5 1.5 0 0 1 3 0M11 ${b}a1.5 1.5 0 0 1 3 0M14 ${c}a1.5 1.5 0 0 1 3 0M17 ${d}a1.5 1.5 0 0 1 3 0V16M11 ${Math.min(a, b)}V12M14 ${Math.min(b, c)}V12M17 ${Math.min(c, d)}V12`;
}
const index = [4.5, 9.5, 10.5, 11.5];
const fist = [10.5, 10.5, 10.5, 10.5];
function pose(name, ms, rest, beats, motion) {
  const action = score("hand-" + name, ms);
  const frames = [[0, ...rest], ...beats, [100, ...rest]];
  // An exchange of height would interpolate the seam above the knuckles.
  // Pass through an equal-height pose whenever two neighbours trade places.
  const path = frames.map(([t, ...p]) => `${t}%{d:path("${fingers(p)}")}`).join("");
  action.move(1, path);
  if (motion) action.carry(motion, 12, 19);
  return action;
}
{
  const { move } = pose(
    "click",
    2210,
    index,
    [
      [15, 3.76, 9.5, 10.5, 11.5],
      [26, 8.91, 9.44, 10, 11],
      [39, 4, 9.5, 10.5, 11.5],
      [55, 8.36, 9.15, 10.22, 11],
      [71, 3.81, 9.5, 10.5, 11.5],
    ],
    "15%{transform:translateY(-.63px)}26%{transform:translateY(.74px)}39%{transform:translateY(-.48px)}55%{transform:translateY(.71px)}71%{transform:translateY(-.52px)}",
  );
  for (const [j, [x, y]] of [
    [5, 2],
    [4, 7],
    [15, 2],
    [16, 6],
  ].entries()) {
    const s = j < 2 ? -1 : 1;
    move(
      j + 3,
      `13%,24%{opacity:0;transform:scale(.24)}34%{opacity:1;transform:none}46%,54%{opacity:0;transform:translateX(${s}px) scale(.47)}66%{opacity:1;transform:none}78%{opacity:0;transform:translateX(${s}px) scale(.47)}`,
      x,
      y,
    );
  }
}
pose(
  "finger",
  2300,
  index,
  [
    [16, 6.81, 10, 10.5, 11.5],
    [32, 3.59, 9.5, 10.5, 11.5],
    [59, 4.27, 8.33, 10.15, 11],
    [78, 5.4, 9.6, 10.5, 11.5],
  ],
  "16%{transform:rotate(9deg)}34%{transform:rotate(-17deg) scale(.93)}57%{transform:rotate(14deg) scale(.94)}79%{transform:rotate(-6deg)}",
);
pose(
  "little-finger",
  2390,
  [10.5, 10.5, 10.5, 6.5],
  [
    [13, 10, 10, 10, 5.47],
    [33, ...fist],
    [51, 10.5, 10.5, 10.5, 4.93],
    [69, 10.5, 10.5, 10.5, 8.1],
    [82, 10.5, 10.5, 10.5, 6.15],
  ],
  "14%{transform:rotate(4deg)}36%{transform:rotate(-12deg)}54%{transform:rotate(8deg)}74%{transform:rotate(-4deg)}",
);
pose(
  "love-you",
  2480,
  [4.5, 10.5, 10.5, 5.5],
  [
    [16, 7.7, 10.5, 10.5, 9],
    [31, 4, 10, 10, 4.73],
    [46, 5.6, 10, 10, 7.5],
    [60, 3.83, 10.5, 10.5, 4.95],
    [81, 5.34, 10, 10, 6.17],
  ],
  "16%{transform:scale(.86)}31%{transform:rotate(-10deg)}46%{transform:scale(.94)}60%{transform:rotate(9deg)}81%{transform:rotate(-3deg)}",
);
pose(
  "middle-finger",
  2180,
  [10.5, 3.5, 10.5, 11.5],
  [
    [16, 10.5, 6, 10.5, 11.5],
    [32, ...fist],
    [49, 10.5, 3, 10.5, 11],
    [63, 10.4, 4.68, 10, 11],
    [78, 10.5, 3.27, 10.5, 11.5],
  ],
  "31%{transform:translateY(1px) scale(.92)}49%{transform:translateY(-.84px)}66%{transform:translateY(.25px)}",
);
{
  const { move, carry } = pose("move", 2540, index, [
    [14, 6.44, 10, 10.5, 11.5],
    [34, 4.5, 9.5, 10.5, 11.5],
    [61, 4.5, 9.5, 10.5, 11.5],
    [78, 5.44, 10, 10.5, 11.5],
  ]);
  carry(
    "16%{transform:translateX(-1px) scale(.88)}33%{transform:translateX(1.92px) rotate(6deg) scale(.81)}62%{transform:translateX(-1.71px) rotate(-6deg) scale(.83)}81%{transform:translateX(.79px) scale(.94)}",
    12,
    13,
  );
  for (const [i, t] of [
    [3, 50],
    [4, 21],
  ]) {
    move(
      i,
      `${t - 8}%{opacity:0}${t + 4}%{opacity:1;transform:translateY(-1.68px)}${t + 22}%{opacity:0;transform:translateY(-.66px)}`,
    );
  }
}
pose(
  "ring-finger",
  2390,
  [10.5, 9.5, 5.5, 11.5],
  [
    [18, 10.5, 10, 8.55, 11],
    [31, ...fist],
    [53, 10.5, 9.5, 4, 11.5],
    [71, 10.5, 9.5, 7.12, 11.5],
    [87, 10.5, 9.5, 5.11, 11.5],
  ],
  "17%{transform:rotate(-7deg)}39%{transform:rotate(9deg)}56%{transform:rotate(-7deg)}74%{transform:none}",
);
pose(
  "stop",
  2450,
  [5.5, 3.5, 5.5, 7.5],
  [
    [16, 8.5, 7.4, 8.5, 9.5],
    [29, ...fist],
    [46, 5.18, 3.28, 5.18, 6.89],
    [66, 6.5, 4.3, 6.5, 8.3],
    [81, 5.33, 3.41, 5.33, 7.24],
  ],
  "14%{transform:rotate(-9deg) scale(.88)}32%{transform:rotate(8deg) scale(.8)}49%{transform:translateY(-.28px) scale(1.047)}66%{transform:scale(.92)}",
);
for (const three of [false, true]) {
  // Fold down together. Extend the index, middle, then ring finger.
  pose(
    three ? "three-fingers" : "two-fingers",
    three ? 2630 : 2330,
    [4.5, 3.5, three ? 5.5 : 10.5, 11.5],
    [
      [19, ...fist],
      [29, ...fist],
      [42, 4.5, 10.5, 10.5, 11],
      [53, 4.5, 4.5, 10.5, 11],
      [63, 4.5, 3.5, 10.5, 11.5],
      [77, 4.51, 3.42, three ? 4.65 : 10.5, 11.5],
    ],
    "20%{transform:scale(.87)}43%{transform:rotate(-7deg)}63%{transform:rotate(6deg)}80%{transform:rotate(-3deg)}",
  );
}
