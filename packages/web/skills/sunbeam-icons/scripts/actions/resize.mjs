import { score } from "./score.mjs";

const n = (v) => +v.toFixed(3);
const path = (poses, render) =>
  poses.map(([t, ...args]) => `${t}%{d:path("${render(...args)}")}`).join("");
const axis =
  (x, y) =>
  (a, b = 0) =>
    `${n(12 + x * a - y * b)} ${n(12 + y * a + x * b)}`;

// Project the four corners onto diagonals through the optical centre.
// The short vanes fold as they approach the inner limit. Each pair can
// extend independently without taking the opposite side along with it.
for (const [name, inward, count] of [
  ["diagonal", false, 2],
  ["diagonal-minimize", true, 2],
  ["maximize", false, 4],
  ["minimize", true, 4],
]) {
  const { move } = score("arrows-" + name, 2020);
  const inner = count === 2 ? 2 : 3;
  const poses = inward
    ? [
        [0, inner, inner + 6, 4],
        [19, 5.8, 9.9, 3.2],
        [29, 5.48, 10, 3.34],
        [48, count === 4 ? 2.28 : 1.65, 8.64, 3.64],
        [58, 2.66, 6.83, 3.37],
        [75, inner + 0.7, inner + 6, 4],
        [87, inner - 0.3, inner + 5.6, 3.87],
        [100, inner, inner + 6, 4],
      ]
    : [
        [0, 8, 2, 4],
        [17, 5.62, 2.38, 2.66],
        [27, 5.95, 2.51, 2.84],
        [44, 10.1, 2.75, 4.4],
        [57, 9.18, 4.57, 3.57],
        [71, 7.26, 2.5, 3.9],
        [86, 8.24, 1.95, 4.12],
        [100, 8, 2, 4],
      ];
  const corners =
    name === "minimize"
      ? [
          [-1, -1],
          [-1, 1],
          [1, -1],
          [1, 1],
        ]
      : [
          [1, -1],
          [-1, 1],
          [1, 1],
          [-1, -1],
        ];
  for (const [i, [x, y]] of corners.slice(0, count).entries()) {
    const p = (a, b = a) => `${n(12 + x * a)} ${n(12 + y * b)}`;
    const head = (a, w) => `M${p(a + w, a)}L${p(a)}L${p(a, a + w)}`;
    move(
      1 + 2 * i,
      path(poses, (a, _, w) => head(a, inward ? w : -w)),
    );
    move(
      2 + 2 * i,
      path(poses, (a, b) => `M${p(b)}L${p(a)}`),
    );
  }
}
for (const vertical of [true, false]) {
  const { move } = score(vertical ? "arrows-vertical" : "arrows-horizontal", 2140);
  const p = axis(vertical ? 0 : 1, vertical ? 1 : 0);
  const poses = [
    [0, -9, 9, 4],
    [17, -4.1, 6.6, 3.1],
    [28, -4.43, 4.45, 2.92],
    [45, -10.6, 8.4, 4.4],
    [56, -9.52, 10.6, 4.32],
    [70, -7.65, 8.1, 3.71],
    [86, -9.24, 9.42, 4.1],
    [100, -9, 9, 4],
  ];
  for (const i of [0, 1]) {
    const sign = i ? -1 : 1;
    move(
      i + 1,
      path(poses, (a, b, w) => {
        const z = i ? b : a;
        return `M${p(z + sign * w, -w)}L${p(z)}L${p(z + sign * w, w)}`;
      }),
    );
  }
  move(
    3,
    path(poses, (a, b) => `M${p(a)}L${p(b)}`),
  );
}

for (const mode of ["", "-horizontal", "-vertical"]) {
  const { move, dot } = score("arrows-move" + mode, 2240);
  const dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ].filter(([x, y]) => mode === "" || (mode === "-horizontal" ? x : y));
  // The pointer picks up the centre; the leading arm reaches toward
  // its edge while the trailing arm retracts to keep room for the drag.
  const drag = [
    [0, 0, 0],
    [15, -2.35, 0],
    [31, 2.28, 0],
    [47, 1.15, 2.47],
    [62, -1.1, -2.33],
    [76, 0.63, 0.48],
    [88, -0.33, -0.28],
    [100, 0, 0],
  ].map(([t, x, y], i) => [
    t,
    mode === "-vertical" ? 0 : mode ? [0, -2.3, 2.46, 1.22, -1.43, 0.73, -0.38, 0][i] : x,
    mode === "-horizontal"
      ? 0
      : mode
        ? [0, -2.3, 2.46, 1.22, -1.43, 0.73, -0.38, 0][i]
        : y,
  ]);
  for (const [i, [dx, dy]] of dirs.entries()) {
    const p = axis(dx, dy);
    const poses = drag.map(([t, x, y]) => {
      const d = x * dx + y * dy,
        side = dx * y - dy * x;
      const active = t > 0 && t < 88;
      return [
        t,
        active ? 4.35 + d : 3,
        d < 0 ? 9 + d * 1.36 : 9 + d * 0.63,
        side,
        active ? 2.52 : 3,
      ];
    });
    move(
      1 + 2 * i,
      path(poses, (_, z, b, w) => `M${p(z - w, b - w)}L${p(z, b)}L${p(z - w, b + w)}`),
    );
    move(
      2 + 2 * i,
      path(poses, (a, z, b) => `M${p(a, b)}L${p(z, b)}`),
    );
  }
  dot(
    12,
    12,
    1.55,
    drag
      .map(
        ([t, x, y]) =>
          `${t}%{transform:translate(${x}px,${y}px);opacity:${t > 0 && t < 88 ? 1 : 0}}`,
      )
      .join(""),
  );
}
