import { score } from "./score.mjs";

function poses(stops, draw) {
  return stops.map(([t, ...args]) => `${t}%{d:path("${draw(...args)}")}`).join("");
}

{
  const { move } = score("freeze-row", 2360);
  const rows = [
    [0, 9],
    [16, 7.23],
    [42, 14.45],
    [58, 13],
    [72, 14.04],
    [100, 9],
  ];
  move(
    2,
    poses(rows, (y) => `M21 ${y}H3`),
  );
  for (const [j, x] of [15, 9.5, 20].entries()) {
    const y = j === 2 ? 3.5 : 3;
    move(
      j + 3,
      poses(rows, (v) => `M${x} ${y}L${x - 9 + y} ${v}`),
    );
  }
}
{
  const { move } = score("freeze-row-column", 2620);
  // Pin the row, then the column. The long diagonal stays inside
  // the union of both stripes as the inner elbow changes direction.
  const stops = [
    [0, 9, 9],
    [17, 7, 9],
    [35, 7, 13],
    [54, 13, 13],
    [71, 13, 8],
    [85, 9.84, 8],
    [100, 9, 9],
  ];
  move(
    6,
    poses(stops, (x, y) => `M21 ${y}H${x}V21`),
  );
  move(
    2,
    poses(stops, (x, y) => `M${x + 6} 3L3 ${y + 6}`),
  );
  move(
    3,
    poses(stops, (x, y) => `M${x + 0.5} 3L3.5 ${y}`),
  );
  move(
    4,
    poses(stops, (x, y) => `M20 3.5L${14.5 + (x - 9) * 0.58} ${y}`),
  );
  move(
    5,
    poses(stops, (x, y) => `M${x} ${15 + (y - 9) * 0.61}L3.58 20.42`),
  );
}

{
  const { move } = score("frustum", 2630);
  // Project the top and bottom centres along the same sloping edge.
  // The two quadratic midpoints are where the front seam terminates.
  const yaw = [
    [0, 0, 0, 0],
    [17, -1.7, -2.45, 1],
    [38, 3.41, 4.56, -0.36],
    [57, 1.34, 1.87, 0.48],
    [78, -2.37, -3.17, -0.17],
    [100, 0, 0, 0],
  ];
  move(
    1,
    poses(
      yaw,
      (x, b) =>
        `M18.4 5.5L21 16Q21.34 17.32 19.87 18L${12.84 + b} 21.31Q${12 + b} 21.7 ${11.16 + b} 21.31L4.13 18Q2.66 17.32 3 16L5.6 5.5Q5.83 4.57 6.71 4.18L${11.2 - x} 2.17Q${12 - x} 1.81 ${12.8 - x} 2.17L17.29 4.18Q18.17 4.57 18.4 5.5`,
    ),
  );
  move(
    2,
    poses(
      yaw,
      (x, b, y) =>
        `M18.03 4.77L${12.8 + x} ${7.14 + y}Q${12 + x} ${7.5 + y} ${11.2 + x} ${7.14 + y}L5.97 4.77`,
    ),
  );
  move(
    3,
    poses(yaw, (x, b, y) => `M${12 + x} ${7.32 + y}L${12 + b} 21.505`),
  );
}
{
  const { move, carry, ink } = score("garden-cart", 2590);
  // Lift the legs off the ground about the axle, then roll.
  move(
    [2, 3],
    "13%{transform:rotate(-6deg) scale(.93)}31%,51%{transform:rotate(18deg) scale(.86)}68%{transform:rotate(12deg) scale(.92)}85%{transform:rotate(-2deg)}",
    17.5,
    17.5,
  );
  carry(
    "17%{transform:translateX(-.8px)}39%{transform:translateX(.95px)}52%{transform:translate(1.14px,-.71px)}65%{transform:translateX(.83px)}84%{transform:translateX(-.6px)}",
  );
  ink(
    "M4 21h8",
    "21%{opacity:0;transform:scaleX(.1)}37%{opacity:1;transform:none}57%{opacity:1;transform:translateX(-2px)}74%{opacity:0;transform:scaleX(.13)}",
    8,
    21,
    1.52,
  );
}
{
  const { move, ink } = score("gas-station", 2550);
  // The nozzle is attached to the hose. Move its elbow and the
  // return bend in step, then fill the gauge from the bottom up.
  const fill = [
    [0, 0, 0],
    [18, 1.71, -1.54],
    [39, 2.03, 2.72],
    [56, 1.46, 1.4],
    [74, 0.61, -0.71],
    [100, 0, 0],
  ];
  move(
    1,
    poses(
      fill,
      (x, y) =>
        `M14 11h1a2 2 0 0 1 2 2V${16 + y}a${1.5 + x / 2} 1.5 0 0 0 ${3 + x} 0V${9 + y}l-3 -3`,
    ),
  );
  move(4, fill.map(([t, x, y]) => `${t}%{transform:translate(${x}px,${y}px)}`).join(""));
  ink(
    "M7 17H11",
    "14%{opacity:0;transform:scaleX(.17)}32%{opacity:1;transform:none}66%{opacity:1}82%{opacity:0}",
    9,
    17,
    1.63,
  );
  ink(
    "M7 14H11",
    "29%{opacity:0;transform:scaleX(.17)}49%{opacity:1;transform:none}62%{opacity:1}76%{opacity:0}",
    9,
    14,
    1.63,
  );
}
{
  const { move, dot } = score("gaussian-distribution", 2640);
  // Keep the marker on the mode as both the mean and spread change.
  const curve = [
    [0, 12, 4, 3.5],
    [19, 8.31, 5, 2.13],
    [39, 12, 9.68, 6.7],
    [61, 15.87, 4.37, 2.09],
    [81, 10.82, 6.13, 4.1],
    [100, 12, 4, 3.5],
  ];
  move(
    1,
    poses(
      curve,
      (x, y, w) => `M3 16C${x - w} 16 ${x - w} ${y} ${x} ${y}S${x + w} 16 21 16`,
    ),
  );
  dot(
    12,
    4,
    1.58,
    curve
      .map(
        ([t, x, y]) =>
          `${t}%{transform:translate(${x - 12}px,${y - 4}px);opacity:${t === 0 || t === 100 ? 0 : 1}}`,
      )
      .join(""),
  );
}

{
  const { move } = score("geometry", 2420);
  // Open the drafting compass, both arms sharing the same hinge.
  const arc = [
    [0, 0],
    [16, -11],
    [36, 16],
    [54, 12],
    [74, -8],
    [87, 4],
    [100, 0],
  ];
  for (const side of [-1, 1])
    move(
      side < 0 ? 1 : 2,
      arc.map(([t, a]) => `${t}%{transform:rotate(${-side * a}deg)}`).join(""),
      12,
      7,
    );
  move(
    4,
    "0%,100%{stroke-dasharray:1.5 1.5;stroke-dashoffset:0}18%,23%{stroke-dashoffset:1.24}62%{stroke-dashoffset:0}",
  );
}
{
  const { move } = score("gift-open", 2540);
  // A lid and bow leave as one piece. Lift the left rim as soon
  // as the tilted lid clears it. Three rays follow the opening.
  move(
    [3, 4],
    "15%{transform:translate(1.46px,.19px) rotate(15deg) scale(.87)}34%{transform:translate(-.83px,-2.73px) rotate(-17deg) scale(.84)}49%{transform:translate(1.31px,-2.37px) rotate(7deg) scale(.89)}66%{transform:translateY(-1.21px) rotate(-7deg) scale(.93)}83%{transform:translate(.48px,.19px) rotate(4deg)}",
    9,
    10,
  );
  move(
    1,
    poses(
      [
        [0, 17],
        [16, 16.46],
        [34, 16.38],
        [47, 14.5],
        [63, 15.6],
        [81, 17.22],
        [100, 17],
      ],
      (y) => `M5 ${y}V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1 -1v-7`,
    ),
  );
  for (const [j, [x, y]] of [
    [0, -1],
    [1, -1],
    [1, 0],
  ].entries()) {
    const t = 25 + j * 6;
    move(
      5 + j,
      `13%,${t}%{opacity:0;transform:scale(.26)}${t + 13}%{opacity:1;transform:translate(${x}px,${y}px) scale(1.28)}${t + 26}%{opacity:0;transform:translate(${x * 1.52}px,${y * 1.52}px) scale(.39)}82%{opacity:1;transform:none}`,
    );
  }
}
{
  const { move } = score("gizmo", 2600);
  // Project a rotating horizontal pair of axes. The third axis
  // tips towards the viewer, with its handle fixed to the end.
  const frames = [
    [0, 4, 19, 20, 19, 12, 4],
    [18, 3, 14, 17, 21, 11, 3],
    [37, 7, 21, 21, 11, 13, 6],
    [58, 13, 22, 21, 16, 9, 3],
    [81, 3, 17, 19, 21, 13, 4],
    [100, 4, 19, 20, 19, 12, 4],
  ];
  move(
    1,
    poses(frames, (l, y, r, v) => `M${r} ${v}L12 13.5L${l} ${y}`),
  );
  move(
    2,
    poses(frames, (l, y, r, v, x, h) => `M${x} ${h}L12 13.5`),
  );
  for (const [j, k, x, y] of [
    [3, 5, 12, 4],
    [4, 1, 4, 19],
    [5, 3, 20, 19],
  ])
    move(
      j,
      frames
        .map((p) => `${p[0]}%{transform:translate(${p[k] - x}px,${p[k + 1] - y}px)}`)
        .join(""),
    );
}
{
  const { move, mask } = score("go-game", 2660);
  // Intersections are continuous under each stone. Lift four stones
  // in reverse play order and set them down on alternating turns.
  for (const [j, k] of [0, 2, 1, 3].entries()) {
    const a = 4 + (3 - j) * 6,
      b = 36 + j * 12;
    move(
      7 + k,
      `${a}%{transform:none}${a + 11}%,${b}%{transform:scale(.01)}${b + 10}%{transform:scale(1.27)}${b + 18}%{transform:none}`,
      ...[
        [6, 6],
        [12, 12],
        [6, 18],
        [18, 18],
      ][k],
    );
    mask("stone" + k, 7 + k);
  }
}
{
  const { move, dot } = score("golf", 2570);
  move(
    1,
    poses(
      [
        [0, 19, 7],
        [17, 16, 6],
        [35, 20, 5.31],
        [54, 17, 8.43],
        [72, 20, 6],
        [100, 19, 7],
      ],
      (x, y) => `M12 18V3L${x} ${y}L12 11`,
    ),
  );
  dot(
    3,
    18,
    1.13,
    "4%{opacity:0}13%{opacity:1}24%{transform:translate(2px,-5px)}40%{transform:translate(5px,-2.1px)}55%{transform:translate(6.47px,-3.51px)}67%{transform:translate(7.38px,1px);opacity:1}75%{transform:translate(7.38px,1.68px) scale(.07);opacity:0}",
  );
}
{
  const { move } = score("gps", 2480);
  move(
    2,
    "13%{transform:rotate(-35deg)}39%{transform:rotate(176deg) scale(.84)}61%{transform:rotate(393deg)}74%{transform:rotate(347deg)}86%{transform:rotate(364deg)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
}
{
  const { move, carry } = score("gradienter", 2430);
  carry(
    "16%{transform:rotate(24deg)}39%{transform:rotate(-26deg)}61%{transform:rotate(14deg)}74%{transform:rotate(-6deg)}86%{transform:none}",
    12,
    12,
  );
  move(
    3,
    "19%{transform:translateX(-4.61px)}43%{transform:translateX(4.64px)}64%{transform:translateX(-2.54px)}79%{transform:translateX(1.15px)}",
    12,
    12,
  );
}
