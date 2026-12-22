import { score } from "./score.mjs";
{
  const { move } = score("border-all", 2070);
  // Drag a grid intersection around each quadrant before centring it.
  const poses = [
    [0, 12, 12],
    [19, 8.1, 8.4],
    [36, 15.66, 8.4],
    [55, 15.66, 15.81],
    [71, 8.68, 15.81],
    [87, 12.3, 11.71],
    [100, 12, 12],
  ];
  move(2, poses.map(([t, , y]) => `${t}%{d:path("M4 ${y}H20")}`).join(""));
  move(3, poses.map(([t, x]) => `${t}%{d:path("M${x} 4V20")}`).join(""));
}
for (const [side, x, y] of [
  ["bottom", 0, 1],
  ["left", -1, 0],
  ["right", 1, 0],
  ["top", 0, -1],
]) {
  const { move } = score("border-all-open-" + side, 2170);
  // Canonical open edge faces downward. All three open ends remain
  // on one line. The perpendicular divider follows the moving boundary.
  const p = (a, b) =>
    `${+(12 + a * y + b * x).toFixed(2)} ${+(12 + b * y - a * x).toFixed(2)}`;
  const poses = [
    [0, 5, 0],
    [17, 1.71, -3.17],
    [32, 2.47, -2.37],
    [53, 9.72, 2.9],
    [68, 7.31, 1.47],
    [84, 4.25, -0.83],
    [100, 5, 0],
  ];
  const edge = y ? 2 : 3,
    bar = y ? 3 : 2;
  move(
    1,
    poses
      .map(
        ([t, z]) =>
          `${t}%{d:path("M${p(-8, z)}L${p(-8, -6)}A2 2 0 0 1 ${p(-6, -8)}L${p(6, -8)}A2 2 0 0 1 ${p(8, -6)}L${p(8, z)}")}`,
      )
      .join(""),
  );
  move(
    edge,
    poses.map(([t, , v]) => `${t}%{d:path("M${p(-8, v)}L${p(8, v)}")}`).join(""),
  );
  move(bar, poses.map(([t, z]) => `${t}%{d:path("M${p(0, -8)}L${p(0, z)}")}`).join(""));
}
for (const horizontal of [true, false]) {
  const { move } = score(
    "border-all-split-" + (horizontal ? "horizontal" : "vertical"),
    2180,
  );
  for (const i of [0, 1]) {
    const s = i ? 1 : -1;
    const p = (a, b) =>
      horizontal ? `${12 + a} ${12 + b * s}` : `${12 + b * s} ${12 + a}`;
    const arc = `A2 2 0 0 ${horizontal === !!i ? 0 : 1} `;
    const poses = [
      [0, 3, 8, 0],
      [19, 1.61, 8.44, 0],
      [37, 5.85, 10.21, -3 * s],
      [53, 4.71, 9.46, -3 * s],
      [74, 1.7, 7.51, 2.38 * s],
      [87, 3.32, 8.25, -0.74 * s],
      [100, 3, 8, 0],
    ];
    move(
      1 + 2 * i,
      poses
        .map(
          ([t, b, z]) =>
            `${t}%{d:path("M${p(-8, b)}L${p(-8, z - 2)}${arc}${p(-6, z)}L${p(6, z)}${arc}${p(8, z - 2)}L${p(8, b)}")}`,
        )
        .join(""),
    );
    move(
      2 + 2 * i,
      poses.map(([t, b, z, x]) => `${t}%{d:path("M${p(x, z)}L${p(x, b)}")}`).join(""),
    );
  }
}
