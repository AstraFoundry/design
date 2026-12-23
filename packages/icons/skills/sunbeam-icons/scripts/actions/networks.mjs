import { pose, score, trace } from "./score.mjs";

// Preserve the circular ports. Interpolate the two ends of each
// connector from the same vertex positions that draw its nodes.
const port = (x, y) => `M${x + 2} ${y}a2 2 0 1 0 -4 0a2 2 0 0 0 4 0`;
pose(
  "topology-bus",
  2840,
  [
    [0, 10, 10, 10],
    [14, 5.26, 10.74, 10],
    [28, 10.48, 5.78, 11],
    [43, 9.11, 10.46, 5.15],
    [57, 10.53, 8.36, 10.56],
    [71, 7.25, 10.23, 7.45],
    [84, 10.37, 7.5, 10.37],
    [100, 10, 10, 10],
  ],
  (a, b, c) => [
    port(12, b),
    port(4, a),
    port(20, c),
    "M2 16H22",
    `M4 ${a + 2}V16`,
    `M12 ${b + 2}V16`,
    `M20 ${c + 2}V16`,
  ],
);
const graphs = {
  complex: [
    [1, 1],
    [-1, 1],
    [-1, -1],
    [1, -1],
    [0, 0],
  ],
  full: [
    [1, 1],
    [-1, 1],
    [-1, -1],
    [1, -1],
  ],
  "full-hierarchy": [
    [1, 1],
    [-1, 1],
    [-1, -1],
    [1, -1],
    [0, 0],
  ],
  ring: [
    [0, 1],
    [0, -1],
    [-1, 0],
    [1, 0],
  ],
  star: [
    [-1, 1],
    [1, -1],
    [-1, -1],
    [1, 1],
    [0, 0],
  ],
  "star-ring": [
    [0, 1],
    [0, -1],
    [-1, 0],
    [1, 0],
    [0, 0],
  ],
};
const border = [
  [2, 1],
  [0, 3],
  [2, 3],
  [0, 1],
];
const loop = [
  [1, 3],
  [2, 0],
  [0, 3],
  [1, 2],
];
const edges = {
  complex: [[2, 4], ...border],
  full: [...border, [2, 0], [1, 3]],
  "full-hierarchy": [...border, [2, 4], [4, 0], [3, 4], [4, 1]],
  ring: loop,
  star: [
    [2, 4],
    [0, 4],
    [4, 3],
    [1, 4],
  ],
  "star-ring": [[2, 4], [4, 3], ...loop, [1, 4], [4, 0]],
};
for (const [kind, nodes] of Object.entries(graphs)) {
  const ring = kind.endsWith("ring"),
    r = ring ? 8 : 6;
  const { carry } = pose(
    "topology-" + kind,
    2940,
    [
      [0, r],
      [15, r - 1.07],
      [33, r + (ring ? 0.47 : 1.62)],
      [49, r - 0.88],
      [67, r + (ring ? 0.32 : 1.23)],
      [83, r - 0.57],
      [100, r],
    ],
    (s) => {
      const pts = nodes.map(([x, y]) => [12 + x * s, 12 + y * s]);
      return [
        ...pts.map((p) => port(...p)),
        ...edges[kind].map(([a, b]) => {
          const [x, y] = pts[a],
            [u, v] = pts[b];
          const d = x !== u && y !== v ? 1.5 : 2;
          const dx = Math.sign(u - x) * d,
            dy = Math.sign(v - y) * d;
          return `M${x + dx} ${y + dy}L${u - dx} ${v - dy}`;
        }),
      ];
    },
  );
  if (kind === "complex") {
    carry(
      "15%{transform:rotate(-13deg)}33%{transform:rotate(4deg)}49%{transform:rotate(33deg)}67%{transform:rotate(-6deg)}83%{transform:rotate(4deg)}",
      12,
      12,
    );
    continue;
  }
  const dir = kind.startsWith("star") ? -1 : 1;
  carry(
    `15%{transform:rotate(${-16 * dir}deg)}33%{transform:rotate(${5 * dir}deg)}49%{transform:rotate(${51 * dir}deg)}67%{transform:rotate(${85 * dir}deg)}83%{transform:rotate(${94 * dir}deg)}100%{transform:rotate(${90 * dir}deg)}`,
    12,
    12,
  );
}
{
  const { move } = score("tournament", 2940);
  // Start with the lower elimination round, then connect its winner
  // to the top seed and finally the championship node.
  trace(move, 5, 16, 24, true);
  trace(move, 6, 40, 29, true);
  trace(move, 7, 69, 11);
  move(
    2,
    "48%{transform:scale(.81)}69%{transform:scale(.6)}81%{transform:scale(1.27)}90%{transform:scale(.91)}",
  );
}
