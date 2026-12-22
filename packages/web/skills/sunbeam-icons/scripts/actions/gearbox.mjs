import { score } from "./score.mjs";
{
  const { move, mask } = score("automatic-gearbox", 2590);
  // The knob drives the hole in the gate. Follow the complete route
  // between park and drive, stopping briefly in each notch.
  const lever = [
    [0, 5, 5],
    [10, 5, 10],
    [13, 6, 11],
    [23, 11.29, 11],
    [31, 11.29, 11],
    [37, 9, 11],
    [49, 9, 18],
    [52, 10, 19],
    [59, 11.29, 19],
    [68, 11.29, 19],
    [73, 10, 19],
    [76, 9, 18],
    [85, 9, 11],
    [89, 6, 11],
    [92, 5, 10],
    [100, 5, 5],
  ];
  move(
    3,
    lever
      .map(([t, x, y]) => `${t}%{transform:translate(${x - 5}px,${y - 5}px)}`)
      .join(""),
  );
  mask("knob", 3);
  move(
    2,
    "12%,41%{opacity:.55}22%,30%{opacity:1;transform:scale(1.28)}52%,76%{opacity:.44}",
    18.5,
    10.5,
  );
  move(
    1,
    "17%,45%{opacity:.44}57%,69%{opacity:1;transform:scale(1.28)}81%{opacity:.55}",
    18.5,
    19,
  );
}
{
  const { move, carry } = score("backhoe", 2550);
  carry(
    "21%{transform:translate(-.58px,.35px) scale(.94)}48%{transform:translate(.54px,1.41px) scale(.87)}64%{transform:translate(.34px,.63px) scale(.91)}84%{transform:translate(-.55px,.37px) scale(.95)}",
    12,
    19,
  );
  // The two links share the elbow. The scoop rotates around its pin
  // while that pin follows the moving end of the second link.
  const poses = [
    [0, 18, 5, 21.12, 9.88, 0],
    [17, 16.8, 4.02, 21.7, 7.52, -24],
    [36, 19, 6.3, 21.9, 11.5, -18],
    [48, 19.83, 8.25, 21.48, 14.26, -11],
    [60, 19.36, 7.03, 20.76, 12.74, -43],
    [76, 16.7, 4.1, 20.8, 8.63, 11],
    [88, 16.8, 4.36, 21, 8.84, 22],
    [100, 18, 5, 21.12, 9.88, 0],
  ];
  move(
    7,
    poses
      .map(([t, a, b, x, y]) => `${t}%{d:path("M${x} ${y}L${a} ${b}L13 10")}`)
      .join(""),
  );
  move(
    8,
    poses
      .map(
        ([t, , , x, y, r]) =>
          `${t}%{transform:translate(${+(x - 21.12).toFixed(2)}px,${+(y - 9.88).toFixed(2)}px) rotate(${r}deg)}`,
      )
      .join(""),
    21.12,
    9.88,
  );
}
{
  const { move, dot } = score("barrier-block", 2330);
  // Run two full stripe pitches through the fixed rounded panel.
  move(
    3,
    "0%{transform:translateX(0)}24%{transform:translateX(1.7px)}64%{transform:translateX(9.76px)}100%{transform:translateX(12px)}",
  );
  for (const [x, t] of [
    [7, 4],
    [17, 21],
  ]) {
    dot(
      x,
      4.2,
      1.6,
      `${t}%,${t + 31}%,${t + 62}%{opacity:0;transform:scale(.55)}${t + 9}%,${t + 41}%{opacity:1;transform:scale(1.31)}`,
    );
  }
}
{
  const { dot, ink } = score("asset", 2310);
  // Follow the belt over both pulleys. The pair of marks are half a
  // circuit apart. Constant belt speed makes the small wheel turn faster.
  const belt =
    "M14.218 17.975L20.837 5.801A2 2 0 0 0 18.296 3.125L6.079 9.756A6 6 0 1 0 14.218 17.975Z";
  // One circuit is about 55 units. A six-unit drum turns through
  // the same arc length as the marks travelling along the belt.
  ink(
    "M9 13V9M10.732 16L14.196 18M7.268 16L3.804 18",
    "5%{opacity:0;transform:none}15%{opacity:1;transform:rotate(-32deg);animation-timing-function:linear}79%{opacity:1;transform:rotate(-495deg)}94%{opacity:0;transform:rotate(-527deg)}",
    9,
    15,
    1.42,
  );
  for (const d of [0, 50]) {
    dot(
      0,
      0,
      1.69,
      `0%,100%{offset-path:path("${belt}");offset-anchor:0 0;offset-rotate:0deg;opacity:0}5%{offset-distance:${d}%;opacity:0}15%{offset-distance:${d + 6}%;opacity:1;animation-timing-function:linear}79%{offset-distance:${d + 94}%;opacity:1}94%{offset-distance:${d + 100}%;opacity:0}`,
    );
  }
}
{
  const { move, carry } = score("barbell", 2490);
  // The middle lifts first and bows slightly as the plates leave the floor.
  carry(
    "16%{transform:translateY(2.49px)}38%,52%{transform:translateY(-4.33px)}66%{transform:translateY(-3.7px)}83%{transform:translateY(3.5px)}90%{transform:translateY(2.91px)}",
    12,
    12,
  );
  const lift = [
    [0, 0, 0],
    [16, 0, 0],
    [24, 1.05, -1.5],
    [39, 0.6, -1.7],
    [49, -0.64, 0.3],
    [57, 0.33, -0.62],
    [69, 0, 0],
    [83, 0, 1.07],
    [91, 0, -0.65],
    [100, 0, 0],
  ];
  move(
    [1, 2, 3, 5, 6, 7],
    lift.map(([t, d]) => `${t}%{transform:translateY(${d}px)}`).join(""),
  );
  move(
    4,
    lift
      .map(([t, d, b]) => `${t}%{d:path("M9 ${12 + d}Q12 ${12 + b} 15 ${12 + d}")}`)
      .join(""),
  );
}
{
  const { move, carry } = score("barrel", 2340);
  carry(
    "17%{transform:rotate(-8deg) scale(.91)}42%{transform:rotate(6deg) scale(.96)}69%{transform:rotate(-4deg) scale(.98)}86%{transform:rotate(2deg)}",
    12,
    20,
  );
  // Turn the staves between the hoops without sliding past either rim.
  for (const sign of [1, -1]) {
    move(
      sign > 0 ? 2 : 3,
      [
        [0, 0],
        [19, -1.9],
        [41, 2.05],
        [57, 1.49],
        [71, -1.14],
        [87, 0.46],
        [100, 0],
      ]
        .map(([t, d]) => {
          const x = 12 + sign * 2 + d,
            y = 12 + sign * 3 + 1.31 * d;
          return `${t}%{d:path("M${x} 4Q${+(2 * y - x).toFixed(3)} 12 ${x} 20")}`;
        })
        .join(""),
    );
  }
}
{
  const { move, ink } = score("bell-school", 2140);
  // Strike the bell at the inside limit of the hammer's swing.
  move(
    [3, 5],
    "11%{transform:rotate(13deg)}22%,43%,61%{transform:rotate(-14deg)}32%,52%,72%{transform:rotate(7deg)}84%{transform:rotate(-4deg)}",
    16,
    17,
  );
  move(
    1,
    "21%,42%,60%{transform:none}24%,45%,63%{transform:translateX(-.62px)}28%,49%,67%{transform:translateX(.29px)}",
    10,
    10,
  );
  for (const t of [22, 43, 61])
    ink(
      "M3.4 4.9Q5.24 2.4 8.5 2.11",
      `${t}%{opacity:0;transform:translate(.81px,.65px)}${t + 5}%{opacity:1;transform:none}${t + 15}%{opacity:0;transform:translate(-.79px,-.7px)}`,
      10,
      10,
      1.48,
    );
}
