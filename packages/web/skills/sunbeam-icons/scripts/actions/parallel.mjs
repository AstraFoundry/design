import { score } from "./score.mjs";

// Each arrow has a fixed point of departure and a direction. All
// distances along a diagonal use the same units in x and y.
function launch(move, shaft, head, x, y, dx, dy, poses) {
  const point = (d) => `${+(x + d * dx).toFixed(3)} ${+(y + d * dy).toFixed(3)}`;
  move(
    shaft,
    poses.map(([t, z, b]) => `${t}%{d:path("M${point(b)}L${point(z)}")}`).join(""),
  );
  move(
    head,
    poses
      .map(
        ([t, z]) =>
          `${t}%{transform:translate(${+(dx * z).toFixed(2)}px,${+(dy * z).toFixed(2)}px)}`,
      )
      .join(""),
  );
}
function send(delay, len) {
  return [
    [0, 0, -len],
    [15, -len * 0.4, -len - 1],
    [24, -len * 0.39, -len - 0.48],
    [40, 1.33, -len + 2.2],
    [51, 0.25, -len + 4.16],
    [65, -0.85, -len + 1.57],
    [77, 0.32, -len - 0.32],
    [86, 0, -len],
  ].map(([t, z, b]) => [t === 0 ? 0 : t + delay, z, b]);
}
for (const [side, dx, dy] of [
  ["left", -1, 0],
  ["right", 1, 0],
  ["down", 0, 1],
  ["up", 0, -1],
]) {
  const { move } = score("arrows-" + side, 2120);
  for (let i = 0; i < 2; i++) {
    const b = i ? -5 : 5;
    launch(
      move,
      i ? 4 : 1,
      i ? 2 : 3,
      12 + 9 * dx - b * dy,
      12 + 9 * dy + b * dx,
      dx,
      dy,
      send(i * 13, 18),
    );
  }
}
for (const [kind, x, y, dx, dy] of [
  ["ne-sw", 14, 3, 1, -1],
  ["nw-se", 3, 10, -1, -1],
  ["se-nw", 14, 21, 1, 1],
  ["sw-ne", 3, 14, -1, 1],
]) {
  const { move } = score("arrows-double-" + kind, 2040);
  launch(move, 1, 2, x, y, dx, dy, send(0, 11));
  launch(move, 4, 3, 24 - x, 24 - y, -dx, -dy, send(12, 11));
}
{
  const { move } = score("arrows-diff", 2130);
  const steps = [
    [0, 0, -10],
    [13, -1.22, -11],
    [34, 6, -8],
    [50, 8.5, -3.5],
    [61, 6, -2],
    [78, -1.5, -10],
    [90, 0.42, -9.64],
    [100, 0, -10],
  ];
  // Offset both lanes before their inner wings pass through x=12.
  for (const i of [0, 1]) {
    const s = i ? 1 : -1;
    const poses = steps.map(([t, z, b], k) => {
      const gap = [4, 5.8, 6, 5.32, 6, 5.76, 4.25, 4][k];
      return [
        t,
        +(12 + s * (1 + z)).toFixed(2),
        12 - s * gap,
        +(12 + s * (1 + b)).toFixed(2),
      ];
    });
    move(
      i * 3 + 1,
      poses.map(([t, x, y, end]) => `${t}%{d:path("M${x} ${y}H${end}")}`).join(""),
    );
    move(
      [i * 3 + 2, i * 3 + 3],
      poses
        .map(
          ([t, x, y]) =>
            `${t}%{transform:translate(${+(x - 12 - s).toFixed(2)}px,${+(y - 12 + s * 4).toFixed(2)}px)}`,
        )
        .join(""),
    );
  }
}
{
  const { move } = score("arrows-exchange", 2050);
  for (const i of [0, 1]) {
    const x = i ? -1 : 1;
    const poses = [
      [0, 9, -5],
      [16, 2, -9],
      [29, 1, -9.7],
      [46, 10.42, -4.78],
      [61, 9.76, 1],
      [74, 7.65, -3.2],
      [92, 9, -5],
    ];
    move(
      i + 1,
      poses
        .map(
          ([t, a, b]) =>
            `${t}%{d:path("M${12 + x * b} ${12 - 2 * x}H${12 + x * a}L${12 + x * (a - 4)} ${12 - x * 6}")}`,
        )
        .join(""),
    );
  }
}
{
  const { move } = score("arrows-sort", 2170);
  // One key rises while the other drops. Exchange heights in separate lanes.
  for (const i of [0, 1]) {
    const x = i ? 17 : 7;
    const s = i ? -1 : 1;
    const poses = [
      [0, 7, 7],
      [18, 2, 9],
      [31, 1.2, 8.3],
      [53, 10.22, 5],
      [68, 8.7, 1],
      [82, 6.25, 7.9],
      [100, 7, 7],
    ];
    move(
      i + 1,
      poses
        .map(([t, z, b]) => {
          const y = 12 - s * z;
          const w = z < 3 ? 2.45 : 4;
          return `${t}%{d:path("M${x - w} ${y + s * w}L${x} ${y}L${x + w} ${y + s * w}M${x} ${y}V${12 + s * b}")}`;
        })
        .join(""),
    );
  }
}
for (const up of [true, false]) {
  const { move } = score("arrows-transfer-" + (up ? "up" : "down"), 2280);
  const s = up ? -1 : 1,
    x = 12 + s * 5;
  launch(move, 3, 2, 24 - x, 12 + 9 * s, 0, s, send(0, 18));
  // A stream of two packets advances on the return leg.
  const poses = [
    [0, 9, 3, -1, -3, -7, -9],
    [22, 9, 3, -1, -3, -7, -9],
    [42, 4, -1, -3.7, -5.1, -8, -9.5],
    [57, 10.54, 5.7, 2.5, 0.6, -3, -5.5],
    [71, 9.32, 4.7, 1.43, -0.37, -3.6, -5.34],
    [84, 8.46, 2.91, -0.82, -3.65, -7.46, -9.4],
    [100, 9, 3, -1, -3, -7, -9],
  ];
  for (const [index, j] of [
    [1, 1],
    [6, 3],
    [5, 5],
  ]) {
    move(
      index,
      poses
        .map((r) => `${r[0]}%{d:path("M${x} ${12 - s * r[j]}V${12 - s * r[j + 1]}")}`)
        .join(""),
    );
  }
  move(
    4,
    poses
      .map(([t, z]) => `${t}%{transform:translateY(${+((9 - z) * s).toFixed(2)}px)}`)
      .join(""),
  );
}
