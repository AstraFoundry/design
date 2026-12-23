import { score } from "./score.mjs";
{
  const { move, mask } = score("duplicate", 2420);
  // The second sheet is a complete rectangle. Its far edges can
  // emerge as the foreground copy lifts clear of the original.
  move(
    [1, 2, 3],
    "19%{transform:translate(-4px,-4px)}29%{transform:translate(-4px,-4px)}49%{transform:translate(.83px,.69px) rotate(6deg)}64%{transform:translate(-1px,-1px) rotate(-5deg)}79%{transform:translate(.31px,.22px)}",
    14,
    14,
  );
  mask("front", 1);
}
{
  const { move, ink } = score("e-passport", 2410);
  const stops = [
    [0, 3],
    [18, 4.7],
    [35, 2.8],
    [55, 4.9],
    [72, 3.81],
    [86, 2.77],
    [100, 3],
  ];
  move(
    2,
    stops
      .map(
        ([t, r]) =>
          `${t}%{d:path("M${12 - r} 12a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 -${2 * r} 0")}`,
      )
      .join(""),
  );
  for (const s of [-1, 1])
    move(
      s < 0 ? 3 : 4,
      stops.map(([t, r]) => `${t}%{d:path("M${12 + s * r} 12H${12 + s * 10}")}`).join(""),
    );
  ink(
    "M12 10v4",
    "11%{opacity:0;transform:translateX(-2px)}18%{opacity:1;transform:none}32%{opacity:0;transform:translateX(1px)}43%{opacity:0;transform:translateX(-2px)}54%{opacity:1;transform:none}69%{opacity:0;transform:translateX(2px)}",
    12,
    12,
    1.54,
  );
}
for (const round of [false, true]) {
  const { move, mask, ink } = score(round ? "edit-circle" : "edit", 2480);
  // Translate the nib, ferrule and clearance together. The line
  // advances on the exact same stops as the tip of the pencil.
  const stops = round
    ? [
        [0, 9, 15, 1],
        [17, 6.8, 13.4, 0.72],
        [32, 9, 15, 0.71],
        [48, 11.48, 12.63, 0.74],
        [63, 13.4, 13.78, 0.71],
        [74, 13.76, 12.39, 0.69],
        [100, 9, 15, 1],
      ]
    : [
        [0, 9, 15, 1],
        [17, 7.4, 15.66, 0.74],
        [29, 9.24, 13.23, 0.88],
        [42, 10.68, 15.67, 0.76],
        [58, 13.68, 12.59, 0.68],
        [74, 13.51, 11.79, 0.62],
        [100, 9, 15, 1],
      ];
  move(
    [1, 2],
    stops
      .map(
        ([t, x, y, k]) =>
          `${t}%{transform:translate(${x - 9}px,${y - 15}px) scale(${k})}`,
      )
      .join(""),
    9,
    15,
  );
  mask("nib", 1);
  const trail = (i) =>
    stops
      .slice(1, 5)
      .map((_, j) => {
        const [, x, y] = stops[Math.min(i, j + 1)];
        return `${j === 0 ? "M" : "L"}${x} ${y}`;
      })
      .join("");
  ink(
    trail(4),
    stops
      .slice(1, 5)
      .map(([t], j) => `${t}%{d:path("${trail(j + 1)}");opacity:${j ? 1 : 0}}`)
      .join("") + "69%{opacity:1}82%{opacity:0}",
    9,
    15,
    1.54,
  );
}
{
  const { move } = score("edit-bulk", 2580);
  const poses = [
    [0, 11, 16, 0, 1],
    [17, 10, 5, 45, 0.8],
    [27, 10.42, 5.53, 41, 0.77],
    [37, 10, 12, 9, 0.86],
    [48, 10.73, 12.68, 13, 0.83],
    [60, 10, 19, -11, 0.79],
    [71, 10.64, 19.5, -6, 0.82],
    [83, 12, 15, 3, 0.86],
    [100, 11, 16, 0, 1],
  ];
  move(
    [3, 4],
    poses
      .map(
        ([t, x, y, a, k]) =>
          `${t}%{transform:translate(${x - 11}px,${y - 16}px) rotate(${a}deg) scale(${k})}`,
      )
      .join(""),
    11,
    16,
  );
  for (const [j, t] of [17, 37, 60].entries()) {
    move(
      [1, 2, 5][j],
      `${t - 5}%{transform:none}${t + 5}%{transform:scale(.74)}${t + 14}%{transform:scale(1.28)}${t + 24}%{transform:none}`,
      5,
      5 + 7 * j,
    );
  }
}
