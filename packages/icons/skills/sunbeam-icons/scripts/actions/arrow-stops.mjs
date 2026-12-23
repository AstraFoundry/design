import { score } from "./score.mjs";

{
  const { carry, ink } = score("archery-arrow", 2090);
  carry(
    "23%,31%{transform:translate(2.46px,-2.46px) rotate(4deg) scale(.91)}42%{transform:translate(-3px,3px) scale(.97)}51%{transform:translate(-2.5px,2.5px) rotate(-3deg)}62%{transform:translate(-2.5px,2.5px) rotate(1.5deg)}76%{transform:translate(-2.5px,2.5px)}",
    5,
    19,
  );
  for (const d of ["M5 10L10 5", "M14 19L19 14"])
    ink(
      d,
      "29%{opacity:0;transform:translate(3px,-3px)}38%{opacity:1}52%{opacity:0;transform:translate(-2px,2px)}",
      12,
      12,
      1.5,
    );
}
for (const forward of [true, false])
  for (const double of [true, false]) {
    const { move } = score(
      "arrow-" + (forward ? "forward" : "back") + (double ? "-up-double" : ""),
      2090,
    );
    const xPos = (x) => (forward ? +(24 - x).toFixed(2) : x);
    const sign = forward ? -1 : 1;
    const poses = double
      ? [
          [0, 9],
          [22, 11.8],
          [34, 11.4],
          [49, 7.6],
          [58, 9.45],
          [72, 8.16],
          [89, 9],
        ]
      : [
          [0, 5],
          [23, 10.4],
          [35, 9.8],
          [51, 2.5],
          [62, 5.6],
          [78, 4.1],
          [95, 5],
        ];
    const y = double ? 10 : 15;
    move(
      double ? 3 : 2,
      poses
        .map(
          ([t, x]) =>
            `${t}%{d:path("M${xPos(x)} ${y}H${xPos(16)}A4 4 0 1 ${double !== forward ? 1 : 0} ${xPos(16)} ${double ? 18 : 7}H${xPos(15)}")}`,
        )
        .join(""),
    );
    move(
      1,
      poses
        .map(
          ([t, x]) =>
            `${t}%{transform:translateX(${+(sign * (x - poses[0][1])).toFixed(2)}px)}`,
        )
        .join(""),
    );
    if (double)
      move(
        2,
        [
          [17, 1],
          [33, 2.62],
          [49, -2],
          [61, 0.04],
          [75, -1.55],
        ]
          .map(([t, d]) => `${t}%{transform:translateX(${d * sign}px)}`)
          .join(""),
      );
  }
for (const [direction, dx, dy] of [
  ["down", 0, 1],
  ["left", -1, 0],
  ["right", 1, 0],
  ["up", 0, -1],
]) {
  const point = (a, b) =>
    `${+(12 + dx * a - dy * b).toFixed(2)} ${+(12 + dy * a + dx * b).toFixed(2)}`;
  {
    const { move, ink } = score("arrow-badge-" + direction, 1900);
    // Fold the two wings toward the spine before the badge springs out.
    const poses = [
      [0, 5, 5],
      [19, 1, 3.55],
      [36, 8.2, 5.6],
      [48, 6.8, 5],
      [59, 7.36, 5.2],
      [78, 4.2, 4.7],
      [100, 5, 5],
    ];
    move(
      1,
      poses
        .map(
          ([t, z, w]) =>
            `${t}%{d:path("M${point(z, 0)}L${point(z - 4, w)}L${point(z - 10, w)}L${point(z - 6, 0)}L${point(z - 10, -w)}L${point(z - 4, -w)}Z")}`,
        )
        .join(""),
    );
    ink(
      `M${point(-8, -4)}L${point(-5, 0)}L${point(-8, 4)}`,
      `28%{opacity:0;transform:translate(${-dx * 2}px,${-dy * 2}px)}42%{opacity:1}65%{opacity:0;transform:translate(${dx * 1.6}px,${dy * 1.6}px)}`,
      12,
      12,
      1.75,
    );
  }
  // Bar arrows launch from a rail. Arrows pointing to a bar stop
  // with the round cap just touching the surface before rebounding.
  for (const stop of ["from", "to", "dashed"]) {
    const toward = stop !== "from";
    const { move } = score(
      "arrow-bar-" +
        (toward ? "to-" : "") +
        direction +
        (stop === "dashed" ? "-dashed" : ""),
      toward ? 2080 : 1930,
    );
    const rail = direction === "down" && stop === "to" ? 1 : 4;
    const first = rail === 1 ? 2 : 1;
    const steps = toward
      ? [
          [0, 2, -8],
          [16, 0.1, -9.5],
          [35, 5.92, -6],
          [48, 2, -7.5],
          [62, 5.92, -5],
          [76, 3.4, -6.9],
          [100, 2, -8],
        ]
      : [
          [0, 8, -2],
          [20, 1.25, -5.92],
          [29, 1.06, -5.92],
          [46, 10, -2.7],
          [57, 8.3, 0.3],
          [71, 8.7, -1.35],
          [100, 8, -2],
        ];
    move(
      first,
      steps
        .map(([t, z, b]) => `${t}%{d:path("M${point(b, 0)}L${point(z, 0)}")}`)
        .join(""),
    );
    move(
      [first + 1, first + 2],
      steps
        .map(
          ([t, z]) =>
            `${t}%{transform:translate(${+(dx * (z - steps[0][1])).toFixed(2)}px,${+(dy * (z - steps[0][1])).toFixed(2)}px)}`,
        )
        .join(""),
    );
    const axis = dx ? "Y" : "X";
    move(
      rail,
      toward
        ? `29%{transform:none}39%{transform:scale${axis}(1.24)}51%{transform:scale${axis}(.86)}67%{transform:scale${axis}(1.16)}82%{transform:none}`
        : `21%,29%{transform:scale${axis}(.64)}44%{transform:scale${axis}(1.2)}63%{transform:scale${axis}(.9)}`,
      12,
      12,
    );
  }
}
{
  const { move } = score("arrow-bar-both", 2110);
  move(
    5,
    "21%{transform:scaleY(.56)}43%{transform:scaleY(1.21)}71%{transform:scaleY(.81)}",
    12,
    12,
  );
  for (const [i, sign] of [
    [1, -1],
    [3, 1],
  ]) {
    const steps = [
      [0, 10, 4],
      [19, 6.5, 2.2],
      [29, 6.5, 2.2],
      [44, 10, 3],
      [60, 8.55, 3.25],
      [74, 10, 3.85],
      [100, 10, 4],
    ];
    move(
      i,
      steps
        .map(([t, z, b]) => `${t}%{d:path("M${12 + sign * b} 12H${12 + sign * z}")}`)
        .join(""),
    );
    move(
      i + 1,
      steps
        .map(
          ([t, z]) => `${t}%{transform:translateX(${+(sign * (z - 10)).toFixed(2)}px)}`,
        )
        .join(""),
    );
  }
}
