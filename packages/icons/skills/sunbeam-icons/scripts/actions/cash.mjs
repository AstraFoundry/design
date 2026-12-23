import { score } from "./score.mjs";
const r = (v) => +v.toFixed(3);
{
  const { move } = score("cash", 2310);
  // Only draw the exposed edge of the back note. Its cut ends follow
  // the left and top edges of the moving note in front.
  const poses = [
    [0, 0, 0, 0],
    [15, -1.25, -1.24, 0],
    [37, 1.47, 2.74, -1.28],
    [54, 1.06, 2.17, -1.22],
    [71, -1.21, -1.19, 0],
    [85, 0.46, 0.67, -0.52],
    [100, 0, 0, 0],
  ];
  move(
    1,
    poses
      .map(
        ([t, x, y, d]) =>
          `${t}%{d:path("M${7 + x} ${15 + d}H4a1 1 0 0 1 -1 -1V${6 + d}a1 1 0 0 1 1 -1H16a1 1 0 0 1 1 1V${9 + y}")}`,
      )
      .join(""),
  );
  move(
    [2, 3],
    poses.map(([t, x, y]) => `${t}%{transform:translate(${x}px,${y}px)}`).join(""),
  );
}
{
  const { move } = score("cash-banknote", 2330);
  // A travelling bend passes across the bill and reaches the seal
  // before the right-hand security dot.
  const poses = [
    [0, 0, 0, 0],
    [19, -2.89, -1.61, 1],
    [36, 1.48, -2.49, -1.88],
    [55, 2.47, 1.18, -2.54],
    [71, -1.05, 2.64, 1.19],
    [85, 0.48, -0.93, 1.24],
    [100, 0, 0, 0],
  ];
  move(
    2,
    poses
      .map(
        ([t, a, b, c]) =>
          `${t}%{d:path("M3 ${8 + a}Q3 ${6 + a} 5 ${6 + a}C8 ${6 + a} 9 ${6 + b} 12 ${6 + b}S16 ${6 + c} 19 ${6 + c}Q21 ${6 + c} 21 ${8 + c}V${16 + c}Q21 ${18 + c} 19 ${18 + c}C16 ${18 + c} 15 ${18 + b} 12 ${18 + b}S8 ${18 + a} 5 ${18 + a}Q3 ${18 + a} 3 ${16 + a}Z")}`,
      )
      .join(""),
  );
  for (const [i, j] of [
    [1, 2],
    [3, 3],
    [4, 1],
  ])
    move(
      i,
      poses
        .map(
          (p) =>
            `${p[0]}%{transform:translateY(${p[j]}px) scaleX(${i === 1 ? r(1 - Math.abs(p[3] - p[1]) * 0.072) : 1})}`,
        )
        .join(""),
      12,
      12,
    );
}
for (const note of [true, false])
  for (const back of [true, false]) {
    const { move } = score(
      "cash" + (note ? "-banknote" : "") + "-move" + (back ? "-back" : ""),
      2370,
    );
    const start = note ? 5 : 4;
    // Drive the arrow by its tip, so the shaft can extend and compress
    // without the chevron coming loose. Lift the notes out of its path.
    const poses = back
      ? [
          [0, 16, 22, 0, 0],
          [16, 17.56, 22.39, 0.37, -1.4],
          [35, 12.14, 21.53, 1, -3.64],
          [48, 10.92, 17.13, -0.71, -3.48],
          [63, 14.64, 20.31, -1.37, -2.11],
          [79, 16.76, 22.19, 0.33, -0.48],
          [100, 16, 22, 0, 0],
        ]
      : [
          [0, 22, 16, 0, 0],
          [17, 18.21, 14.43, -0.64, -1.71],
          [31, 18.26, 10.67, -1.17, -3.31],
          [48, 22.64, 12.36, 0.55, -3.17],
          [61, 22.14, 17.16, 1.16, -1.6],
          [76, 20.77, 15.44, -0.56, -0.43],
          [100, 22, 16, 0, 0],
        ];
    move(
      Array.from({ length: start - 1 }, (_, i) => i + 1),
      poses.map(([t, , , x, y]) => `${t}%{transform:translate(${x}px,${y}px)}`).join(""),
    );
    move(start, poses.map(([t, x, b]) => `${t}%{d:path("M${b} 19H${x}")}`).join(""));
    move(
      start + 1,
      poses
        .map(([t, x]) => `${t}%{transform:translateX(${r(x - poses[0][1])}px)}`)
        .join(""),
    );
  }
{
  const { move } = score("cash-coin", 2410);
  move(
    [1, 2, 3],
    "18%{transform:translate(-.6px,-1.61px)}38%,56%{transform:translate(-.78px,-3.2px)}71%{transform:translate(.23px,-.29px)}",
  );
  const poses = [
    [0, 0, 2],
    [14, 1.28, 1.39],
    [36, -2.61, 2.28],
    [47, -2.29, 1.76],
    [61, 1.57, 1.31],
    [74, -0.46, 1.94],
    [86, 0.51, 1.67],
    [100, 0, 2],
  ];
  move(
    4,
    poses
      .map(
        ([t, d, h]) =>
          `${t}%{d:path("M14 ${15 + d}a4 ${h} 0 1 0 8 0a4 ${h} 0 1 0 -8 0")}`,
      )
      .join(""),
  );
  move(
    5,
    poses
      .map(
        ([t, d, h]) =>
          `${t}%{d:path("M14 ${15 + d}V${r(18 + d * 0.76)}a4 ${h} 0 0 0 8 0V${15 + d}")}`,
      )
      .join(""),
  );
}
{
  const { move, ink } = score("cash-register", 2520);
  for (const [j, i] of [5, 8, 7, 6].entries()) {
    const t = 4 + j * 11;
    move(
      i,
      `${t}%{transform:none}${t + 7}%{transform:translateY(.44px) scale(.41)}${t + 14}%{transform:scale(1.24)}${t + 23}%{transform:none}`,
      i <= 6 ? 8 : 12,
      i % 2 ? 14 : 17,
    );
  }
  move(
    4,
    "14%{transform:scaleY(.66)}29%{transform:scaleY(.77)}43%{transform:scaleY(.84)}56%,74%{transform:scaleY(1.05)}",
    12,
    10,
  );
  ink(
    "M10.69 5.4H13.31",
    "34%{opacity:0;transform:translateY(1.47px) scaleX(.16)}58%,71%{opacity:1;transform:none}88%{opacity:0;transform:translateY(-.65px) scaleX(.61)}",
    12,
    5.4,
    1.58,
  );
  move(
    [1, 2],
    "37%{transform:none}49%{transform:scale(.81)}64%{transform:translateY(-1.31px) scale(1.16)}79%{transform:scale(.95,.91)}",
    19,
    18,
  );
}
