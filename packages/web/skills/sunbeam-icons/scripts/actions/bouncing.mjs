import { score, trace } from "./score.mjs";
const r = (x) => +x.toFixed(3);
for (const side of ["left", "right"]) {
  const { move, mask } = score("bounce-" + side, 2430);
  const sign = side === "right" ? 1 : -1;
  // Reverse the printed trajectory, then play it forwards from
  // the far end. Accelerate down into contact, spring back out.
  const poses = [
    [0, 18, 7, 1, 1, 0],
    [14, 19.38, 4.9, 0.89, 1.07, 0],
    [23, 16.4, 9.48, 0.92, 1.1, 0.08],
    [29, 14.69, 12.3, 0.86, 1.2, 0.29],
    [36, 13.17, 16.1, 0.89, 1.19, 0.46],
    [41, 12, 20.59, 1.23, 0.71, 0.57],
    [46, 10.83, 17.9, 0.91, 1.1, 0.71],
    [53, 8.47, 15.95, 1, 1, 0.87],
    [64, 4, 15.5, 1, 1, 1],
    [73, 5.86, 15.22, 1, 1, 0.89],
    [81, 10.41, 17.49, 0.94, 1.12, 0.72],
    [84, 12, 20.46, 1.19, 0.77, 0.57],
    [90, 14.37, 12.88, 0.88, 1.13, 0.33],
    [100, 18, 7, 1, 1, 0],
  ];
  move(
    2,
    poses
      .map(
        ([t, x, y, w, h]) =>
          `${t}%{transform:translate(${r((x - 18) * sign)}px,${r(y - 7)}px) scale(${w},${h});animation-timing-function:linear}`,
      )
      .join(""),
    12 + sign * 6,
    7,
  );
  mask("ball", 2);
  move(
    1,
    poses
      .map(
        ([t, , , , , d]) =>
          `${t}%{opacity:${r(1 - 0.46 * d)};animation-timing-function:linear}`,
      )
      .join(""),
  );
}
{
  const { move } = score("bow", 2200);
  const poses = [
    [0, 0, 0],
    [16, -1.46, -1.46],
    [35, -4.23, -4.23],
    [47, -4.31, -4.31],
    [54, 1.31, 1.31],
    [62, 1.47, -0.74],
    [69, 0.18, 0.41],
    [81, -1.63, -0.12],
    [100, 0, 0],
  ];
  // The string contacts the arrow shaft until release. Only the
  // string rebounds against the riser while the arrow flies on.
  move(
    1,
    poses
      .map(
        ([t, d]) =>
          `${t}%{transform:translate(${d * 0.33}px,${-d * 0.33}px) scale(${r(1 + Math.min(d, 0) * 0.06)})}`,
      )
      .join(""),
    21,
    3,
  );
  const tail = (d) => Math.max(-1.49, d * 0.82);
  move(
    2,
    poses
      .map(
        ([t, d]) =>
          `${t}%{d:path("M${21 + d * 0.33} ${3 - d * 0.33}L${6 + tail(d)} ${18 - tail(d)}")}`,
      )
      .join(""),
  );
  move(
    3,
    poses
      .map(([t, d]) => `${t}%{transform:translate(${tail(d)}px,${-tail(d)}px)}`)
      .join(""),
  );
  move(
    4,
    poses
      .map(([t, , d]) => {
        const k = Math.max(0, -d) * 0.31;
        return `${t}%{d:path("M${16.5 - k} ${20 + k}C18.076 18.424 19 15.905 19 13.5C19 8.69 15.31 5 10.5 5C8.085 5 5.578 5.913 ${4 - k} ${7.5 + k}L${10.25 + d} ${13.75 - d}Z")}`;
      })
      .join(""),
  );
}
{
  const { carry, move } = score("bottle", 2540);
  // A damped wave lags the tilt. The two ends remain on the straight
  // walls below the shoulders. The cap rides the same body.
  const poses = [
    [0, 0, 14.803, 13, 15, 13.195],
    [17, 18, 16.73, 15.44, 13.16, 12.92],
    [31, 12, 15.62, 13.15, 14.64, 13.44],
    [49, -18, 12.91, 13.72, 14.24, 16.7],
    [61, -13, 13.15, 14.84, 13.12, 15.36],
    [74, 9, 15.41, 15.33, 13.26, 12.94],
    [87, -3, 13.45, 13.96, 15.2, 14.91],
    [100, 0, 14.803, 13, 15, 13.195],
  ];
  carry(poses.map(([t, a]) => `${t}%{transform:rotate(${a}deg)}`).join(""), 12, 12);
  move(
    3,
    poses
      .map(
        ([t, , a, b, c, d]) =>
          `${t}%{d:path("M7 ${a}C8 ${a} 8.3 ${b} 10 ${b}C11.81 ${b} 12.19 ${c} 14 ${c}C15.7 ${c} 16 ${d} 17 ${d}")}`,
      )
      .join(""),
  );
}
{
  const { move, dot } = score("bowl-spoon", 2320);
  move(
    [2, 3],
    "16%{transform:translate(2.11px,1.7px) rotate(-11deg)}33%{transform:translate(1.16px,-.61px) rotate(-5deg)}48%{transform:translate(3.48px,.18px) rotate(13deg) scale(.9)}64%{transform:translate(2.86px,-.33px) rotate(18deg) scale(.89)}79%{transform:translate(1.44px,1.51px) rotate(-9deg)}",
    8,
    5,
  );
  for (const t of [43, 56])
    dot(
      11,
      7,
      1,
      `${t}%{opacity:0;transform:scale(.4)}${t + 6}%{opacity:1;transform:translateY(.76px)}${t + 13}%{opacity:1;transform:translateY(3.73px) scale(.71,1.16)}${t + 16}%{opacity:0;transform:translateY(4px)}`,
    );
  move(
    1,
    "53%,67%{transform:none}59%,73%{transform:scale(1.06,.86)}83%{transform:scale(.98,1.03)}",
    12,
    21,
  );
}
{
  const { move, ink } = score("bot-id", 2370);
  for (const [i, x, y] of [
    [5, -1, -1],
    [6, -1, 1],
    [7, 1, -1],
    [8, 1, 1],
  ]) {
    move(
      i,
      `18%{transform:translate(${1.58 * x}px,${1.24 * y}px)}36%,68%{transform:translate(${-0.29 * x}px,${0.27 * y}px)}81%{transform:translate(${0.7 * x}px,${0.58 * y}px)}`,
    );
  }
  move(
    [3, 4],
    "16%{transform:translateX(-.86px)}32%{transform:translateX(.83px)}44%{transform:none}52%{transform:scaleY(.16)}59%{transform:none}74%{transform:scaleY(.16)}81%{transform:none}",
    12,
    12,
  );
  ink(
    "M7.45 6.9H16.55",
    "11%{opacity:0;transform:scaleX(.27)}21%{opacity:1;transform:none}44%{transform:translateY(10.2px)}68%{opacity:1;transform:translateY(.35px)}78%{opacity:0;transform:scaleX(.21)}",
    12,
    6,
    1.52,
  );
}
{
  const { move, ink } = score("braces-if", 2110);
  for (const [i, x] of [
    [1, -1],
    [2, 1],
  ]) {
    move(
      i,
      `17%{transform:translateX(${-1.42 * x}px) scaleY(.63)}34%,62%{transform:translateX(${1.18 * x}px) scaleY(1.1)}78%{transform:translateX(${-0.35 * x}px) scaleY(.91)}`,
      12,
      12,
    );
  }
  ink(
    "M8.5 8V16M12 16V8H15.5M12 12H15.5",
    "12%,66%{opacity:.36}80%{opacity:0}",
    12,
    12,
    2.0833,
  );
  trace(move, 3, 19, 16);
  trace(move, 4, 37, 21);
  trace(move, 5, 60, 13);
}
{
  const { move, ink } = score("brackets-angle", 2080);
  for (const [i, x] of [
    [1, -1],
    [2, 1],
  ])
    move(
      i,
      `16%{transform:translateX(${-2.24 * x}px) scaleY(.68)}38%,62%{transform:translateX(${1.44 * x}px) scaleY(1.17)}79%{transform:translateX(${-0.81 * x}px) scaleY(.88)}`,
      12,
      12,
    );
  ink(
    "M14 6L10 18",
    "0%,100%{opacity:0;stroke-dasharray:15 15;stroke-dashoffset:15}23%{opacity:0;stroke-dashoffset:15}31%{opacity:1}46%,59%{opacity:1;stroke-dashoffset:0}78%{opacity:0;stroke-dashoffset:-15}",
    12,
    12,
    2.08,
  );
}
for (const side of ["", "-start", "-end"]) {
  const { move } = score("brackets-contain" + side, 2220);
  for (const [i, x] of side
    ? [[1, side === "-end" ? 1 : -1]]
    : [
        [1, -1],
        [2, 1],
      ]) {
    move(
      i,
      `18%{transform:translateX(${1.36 * x}px) scaleY(1.15)}42%{transform:translateX(${-1.23 * x}px) scaleY(.93)}64%{transform:translateX(${1.3 * x}px)}81%{transform:translateX(${-0.58 * x}px)}`,
      12,
      12,
    );
  }
  for (const i of [0, 1, 2]) {
    const t = (side ? 2 - i : i) * 13 + 5,
      x = side ? (side === "-end" ? 1 : -1) : 1;
    move(
      i + (side ? 2 : 3),
      `${t}%{transform:none}${t + 12}%{transform:translate(${x * 0.42}px,-6.58px) scale(1.39)}${t + 24}%{transform:translateY(.27px) scale(1.12,.84)}${t + 34}%{transform:translateY(-2.47px)}${t + 48}%{transform:none}`,
      side ? (side === "-end" ? 5 + 4 * i : 18 - 4 * i) : 8 + 4 * i,
      16,
    );
  }
}
{
  const { move } = score("braille", 2390);
  // Raised dots spell MOVE in six-dot Braille.
  for (const [i, x, y, bit] of [
    [1, 16, 5, 8],
    [2, 8, 5, 1],
    [3, 8, 19, 4],
    [4, 16, 12, 16],
    [5, 8, 12, 2],
    [6, 16, 19, 32],
  ]) {
    const raised = i <= 3;
    move(
      i,
      [
        [0, 13],
        [18, 21],
        [32, 21],
        [43, 39],
        [55, 39],
        [68, 17],
        [77, 17],
        [94, 13],
        [100, 13],
      ]
        .map(
          ([t, bits]) =>
            `${t}%{transform:scale(${(bits & bit ? 1 : 0.48) / (raised ? 1 : 0.48)})}`,
        )
        .join(""),
      x,
      y,
    );
  }
}

{
  const { move, dot } = score("brain-circuit", 2380);
  for (const [j, i, y, elbow, end] of [
    [0, 4, 8, 16, 6.414],
    [1, 6, 12, 15, 12],
    [2, 8, 16, 16, 17.586],
  ]) {
    const t = 9 + j * 16,
      cy = 5 + 7 * j;
    dot(
      12,
      y,
      1.52,
      `${t}%{opacity:0;transform:scale(.32)}${t + 5}%{opacity:1;transform:none}${t + 15}%{transform:translateX(${elbow - 12}px)}${t + 20}%{opacity:1;transform:translate(${i === 6 ? 5 : 5.586}px,${r(end - y)}px)}${t + 25}%{opacity:0;transform:translate(7px,${cy - y}px) scale(.48)}`,
    );
    move(
      i + 1,
      `${t + 16}%{transform:none}${t + 24}%{transform:scale(1.37)}${t + 34}%{transform:scale(.87)}${t + 43}%{transform:none}`,
      19,
      cy,
    );
  }
  move(
    [1, 2, 3],
    "12%{transform:scale(1.15,1.09)}26%{transform:scale(.85,.94)}41%{transform:scale(1.11,1.05)}58%{transform:scale(.83,.94)}74%{transform:scale(1.09,1.06)}",
    12,
    12,
  );
}
{
  const { move, ink } = score("bread", 2310);
  move(
    1,
    "14%{transform:scale(1.05,.78)}37%{transform:scale(.96,1.13)}51%{transform:scale(1.06,.94)}65%{transform:scale(.99,1.05)}",
    12,
    20,
  );
  for (const [i, x] of [8, 12, 16].entries()) {
    const t = 12 + i * 13;
    ink(
      `M${x + 1} 8Q${x - 1.2} 10 ${x - 1} 13`,
      `${t}%{opacity:0;transform:scale(.18)}${t + 16}%,${t + 34}%{opacity:1;transform:none}${t + 52}%{opacity:0;transform:translateY(-1.3px) scale(.36)}`,
      x,
      10,
      1.76,
    );
  }
}
{
  const { move } = score("briefcase-pin", 2340);
  move(
    [5, 6],
    "16%{transform:scale(1.06,.78)}36%{transform:translate(-2.55px,-3.55px) rotate(-19deg) scale(.84)}51%{transform:translate(-2.05px,-3.1px) rotate(13deg) scale(.88)}64%{transform:scale(1.11,.79)}76%{transform:translate(-.6px,-2px)}88%{transform:scale(1.05,.9)}",
    19,
    20,
  );
  move(
    4,
    "16%{transform:scaleX(.86)}34%,52%{transform:scaleX(.67)}67%{transform:scaleX(1.06)}",
    3,
    13,
  );
  move(
    2,
    "15%{transform:scaleY(.56)}37%{transform:scaleY(1.22)}62%{transform:scaleY(.66)}",
    12,
    7,
  );
}
