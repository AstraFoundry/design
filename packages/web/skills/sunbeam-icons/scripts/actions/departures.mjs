import { family } from "./badges.mjs";
import { score, pose } from "./score.mjs";
import { destination } from "./destinations.mjs";
import { hinged } from "./pockets.mjs";
import { photoMark } from "./prints.mjs";
for (const mark of "heart key minus pause pin plus question search share spark star up".split(
  " ",
))
  photoMark(mark);
{
  const { move } = score("picture-in-picture-on", 2460);
  move(
    2,
    "18%{transform:translate(-7.1px,-6.2px) scale(.87)}32%{transform:translate(-6.4px,-5.62px) scale(1.15)}57%{transform:scale(.76)}72%{transform:scale(1.07)}",
    18,
    16.5,
  );
  move(
    [3, 4],
    "10%,38%{opacity:0;transform:translate(-1.32px,-1.32px) scale(.52)}56%{opacity:1;transform:translate(1.09px,1.09px)}72%{transform:translate(-.38px,-.38px) scale(.86)}",
    9,
    11,
  );
}
{
  const { move } = family("pie", "heart", {
    drawing:
      '<path d="M7.21 14.18H3.31L1.64 10.52Q4.62 6.16 10.49 7.53M1.64 10.52q.91-.81 1.82 0t1.82 0t1.82 0"/>' +
      [3.91, 7.49, 11.07]
        .map((x) => `<path d="M${x} 5.61c1.16-1.34-1.16-2.05 0-3.72"/>`)
        .join(""),
  });
  for (let j = 0; j < 3; j++)
    move(
      2 + j,
      `${10 + 6 * j}%,${48 + 6 * j}%{transform:translate(.51px,1.37px) scale(.54);opacity:.29}${29 + 6 * j}%,${66 + 6 * j}%{transform:translate(-.42px,-.49px) skewX(11deg) scale(1,.98);opacity:1}`,
    );
}
{
  const { move, dot } = family("piggy-bank", "check clock down lock minus plus up", {
    drawing:
      '<path d="M7.19 12.94H6.14Q4.1 12.94 3.64 11.31H1.71V8.36H3.41Q3.72 6.27 5.39 5.82L5.84 3.17L8.09 5.29H10.49Q12.97 5.29 13.91 6.03M5.82 12.94V14.38"/><path d="M5.74 8.68h.09"/><path d="M7.71 7.55H9.33"/>',
  });
  move(
    [1, 2, 3],
    "42%{transform:none}51%{transform:scale(1.01,.909)}61%{transform:scale(.93,1.09)}74%{transform:scale(1.01,.93)}",
    5.52,
    14.38,
  );
  dot(
    9.74,
    2.56,
    1.48,
    "9%{opacity:0;transform:scale(.21)}19%{opacity:1;transform:none}29%{transform:translate(-.53px,.22px) scaleX(.31)}35%{opacity:1;transform:translate(-1.22px,1.18px)}43%,100%{opacity:0;transform:translate(-1.22px,5.37px) scale(.17)}",
  );
}
for (const d of [-1, 1]) {
  const { move } = pose(
    "pilcrow-" + (d === 1 ? "right" : "left"),
    2420,
    [
      [0, 9],
      [15, 3],
      [32, 7.81],
      [54, 3.88],
      [76, 9.35],
      [100, 9],
    ],
    (w) => {
      const x = 12 + w * d;
      return [`M${12 - w} 19H${12 + w}M${x - 2 * d} 17L${x} 19L${x - 2 * d} 21`];
    },
  );
  move(
    2,
    `14%{transform:translateX(${-2.72 * d}px) scaleX(.8)}35%{transform:translateX(${2.38 * d}px)}54%{transform:translateX(${-0.92 * d}px) scaleX(.72)}77%{transform:translateX(${1.36 * d}px)}`,
    12,
    8,
  );
}
{
  const { move } = family("pills", "check clock plus", {
    drawing:
      '<path d="M4.11 4.94L10.58 2.07A2.12 2.12 0 0 1 12.3 5.95L5.83 8.82A2.12 2.12 0 0 1 4.11 4.94Z"/><path d="M7.345 3.505l1.72 3.88"/><circle cx="5.29" cy="12.32" r="1.62"/>',
  });
  move(
    [1, 2],
    "18%{transform:translate(-.76px,-.39px) rotate(17deg) scale(.86)}37%{transform:translate(.99px,.37px) rotate(-11deg) scale(.79)}55%{transform:translate(-1.13px,-.59px) rotate(19deg) scale(.85)}78%{transform:translate(.61px,-.18px) scale(.93)}",
    8.205,
    5.445,
  );
  move(
    3,
    "26%{transform:translate(-1.71px,-.29px) scale(.88)}51%{transform:translateX(-.34px)}73%{transform:translate(-2.01px,-.21px)}",
  );
}
{
  const { move } = family("pin", "off", {
    drawing:
      '<path d="M8 11.13V14.25"/><path d="M3.71 11.13Q2.23 11.13 3.17 9.76L6.13 7.46V4.88H5.64Q4.88 4.88 4.88 4.12V2.54Q4.88 1.75 5.67 1.75H10.33Q11.12 1.75 11.12 2.54V4.12Q11.12 4.88 10.36 4.88H9.87V7.46L12.83 9.76Q13.77 11.13 12.29 11.13Z"/>',
  });
  move(
    [1, 2],
    "18%{transform:translate(-1.23px,-2.69px) rotate(-19deg) scale(.68)}36%{transform:translate(.44px,-1.82px) rotate(11deg) scale(.82)}48%{transform:scale(1.12,.74)}62%{transform:translateY(-1px) scale(.94)}76%{transform:scale(1.06,.89)}",
    8,
    14.25,
  );
}
{
  const { move } = family("pizza", "heart plus star", {
    drawing:
      '<path d="M6.63 14.31L1.67 4.21Q7.86-.51 14.22 4.21L11.23 7.12"/><path d="M2.76 6.43Q7.64 2.44 12.53 5.85"/><circle cx="5.89" cy="7.45" r=".69" fill="currentColor" stroke="none"/><circle cx="8.91" cy="7.31" r=".69" fill="currentColor" stroke="none"/><circle cx="6.82" cy="9.84" r=".69" fill="currentColor" stroke="none"/>',
  });
  move(
    [1, 2, 3, 4, 5],
    "14%{transform:rotate(-8deg) scale(.88)}35%{transform:translate(-.49px,-.81px) rotate(9deg) scale(.83)}59%{transform:rotate(-7deg) scale(.93)}78%{transform:translate(-.21px,-.53px) rotate(5deg) scale(.89)}",
    7,
    8,
  );
}

// Bank about the fuselage, keeping both wings inside the badge crop.
{
  const { move, ink } = family("plane", "alert check clock off plus search", {
    drawing: (body, mark) =>
      mark === "off"
        ? body
        : '<g transform="translate(.79 .79) scale(.62)">' +
          body.replace('stroke-width="2"', 'stroke-width="3.03"') +
          "</g>",
  });
  move(
    1,
    "15%{transform:translate(-1.14px,1.17px) rotate(-9deg) scale(.84)}38%{transform:translate(2.93px,-1.08px) rotate(14deg) scale(.77)}54%{transform:translate(2.18px,-1.67px) rotate(-7deg) scale(.74)}74%{transform:translate(-.83px,.92px) rotate(-16deg) scale(.84)}",
    12,
    12,
  );
  ink(
    "M2.45 12.78l2.38-2.38",
    "22%,59%{opacity:0;transform:scale(.21)}38%,43%{opacity:1;transform:none}",
    2.45,
    12.78,
  );
}
// Set the height of the nose and tail independently, keeping the
// runway stationary and the full nose clear of the corner mark.
for (const up of [true, false]) {
  const rest = up ? [10.86, 5.74] : [5.59, 7.18];
  hinged(
    up ? "plane-takeoff" : "plane-landing",
    up ? "alert check" : "alert check clock",
    up
      ? [
          [0, ...rest],
          [13, 8.14, 6.91],
          [27, 9.01, 6.51],
          [55, 10.24, 4.72],
          [69, 9.21, 4.53],
          [86, 10.59, 5.78],
          [100, ...rest],
        ]
      : [
          [0, ...rest],
          [14, 5.34, 6.53],
          [36, 7.15, 7.21],
          [54, 9.71, 6.09],
          [67, 8.73, 6.54],
          [81, 9.01, 6.54],
          [100, ...rest],
        ],
    (t, n) => {
      const edge = (x) => t + ((n - t) * (x - 3.14)) / 11.02;
      const wing = Math.max(1.74, edge(7.04) - 4.39);
      return [
        "M1.73 13.47H7.21",
        `M3.14 ${t}L1.69 ${t - 3.57}H3.17L4.89 ${edge(4.89) - 2.11}L6.94 ${edge(6.94) - 2.11}L5.47 ${wing}H7.13L10.11 ${edge(10.11) - 2.11}L12.12 ${edge(12.12) - 2.11}Q14.16 ${n - 2.11} 14.16 ${n}Z`,
      ];
    },
  );
}
{
  const { move } = score("plane-pin", 2620);
  move(
    1,
    "17%{transform:translate(-1.23px,-1.24px) rotate(-14deg) scale(.71)}38%{transform:translate(1.38px,-2.01px) rotate(-3deg) scale(.74)}55%{transform:translate(-1.42px,-.48px) rotate(12deg) scale(.65)}76%{transform:translate(-.17px,-1.26px) rotate(-6deg) scale(.72)}",
    12,
    12,
  );
  destination(move, "pin", 2);
}
