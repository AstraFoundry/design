import { score } from "./score.mjs";

const round = (x) => +x.toFixed(3);
function frames(poses, render) {
  return poses.map(([t, ...args]) => `${t}%{${render(...args)}}`).join("");
}
const path = (d) => `d:path("${d}")`;
const translate = (x, y) => `transform:translate(${round(x)}px,${round(y)}px)`;

// A handle travels with the foot of its shaft. The tip winds up first,
// then pulls the handle along, and releases it on the return stroke.
function drawArrow(name, parts, point, shift, base, tip, poses) {
  const { move } = score(name, 2060);
  const [shaft, head, handle] = parts;
  move(
    shaft,
    frames(poses, (d, h) => path(`M${point(base + h)}L${point(tip + d)}`)),
  );
  move(
    head,
    frames(poses, (d) => shift(d)),
  );
  move(
    handle,
    frames(poses, (_, h) => shift(h)),
  );
}
const pull = [
  [0, 0, 0],
  [16, -5.6, -0.72],
  [26, -5.3, -1.04],
  [44, 1.55, 2.15],
  [54, 0.8, 5.06],
  [65, -0.7, 4.22],
  [79, 0.26, -0.56],
  [89, -0.2, 0.32],
  [100, 0, 0],
];
for (const sx of [-1, 1])
  for (const sy of [-1, 1]) {
    const name = `arrow-${sy === 1 ? "down" : "up"}-${sx === 1 ? "right" : "left"}-circle`;
    drawArrow(
      name,
      [1, 2, 3],
      (a) => `${round(12 + sx * a)} ${round(12 + sy * a)}`,
      (d) => translate(sx * d, sy * d),
      -3.586,
      6,
      pull.map(([t, d, h]) => [t, d * 0.83, h * 0.82]),
    );
  }

for (const [side, x, y] of [
  ["down", 0, 1],
  ["left", -1, 0],
  ["right", 1, 0],
  ["up", 0, -1],
]) {
  const shift = (d) => translate(x * d, y * d);
  const p = (a, b = 0) => `${round(12 + x * a - y * b)} ${round(12 + y * a + x * b)}`;
  const axis = x ? "Y" : "X";
  for (const [kind, base, right] of [
    ["circle", -5, [3, 1, 2]],
    ["square", -5],
    ["rhombus", -4],
    ["tail", -6, [3, 1, 2]],
    ["bar", -9, [2, 1, 3]],
  ]) {
    drawArrow(
      `arrow-${side}-${kind}`,
      side === "right" && right ? right : [1, 2, 3],
      p,
      shift,
      base,
      9,
      pull,
    );
  }
  for (const from of [false, true]) {
    const { move } = score(`arrow-${side}-${from ? "from" : "to"}-arc`, 2120);
    // In local coordinates the arc opens towards the negative axis.
    // Inward travel stops one stroke width short of the arc centreline.
    const steps = from
      ? [
          [0, -9, 3, 1],
          [20, -1.8, 6.85, 0.85],
          [28, -2.5, 6.85, 0.88],
          [45, -10.48, 0.5, 1.12],
          [56, -9.25, -2.9, 1],
          [74, -7.6, 4.6, 0.92],
          [88, -9.37, 2.56, 1.04],
          [100, -9, 3, 1],
        ]
      : [
          [0, 3, -9, 1],
          [16, -0.76, -10, 1],
          [32, 6.917, -5, 1],
          [42, 6.917, 0, 1.16],
          [59, 2.14, -6, 0.93],
          [71, 5, -6.5, 1.05],
          [87, 2.67, -9.32, 1],
          [100, 3, -9, 1],
        ];
    move(
      1,
      frames(steps, (head, foot) => path(`M${p(foot)}L${p(head)}`)),
    );
    move(
      2,
      frames(steps, (head) => shift(head - steps[0][1])),
    );
    move(
      3,
      frames(steps, (_a, _b, w) => `transform:scale${axis}(${w})`),
      12,
      12,
    );
  }
  {
    const { move } = score("arrow-" + side + "-dashed", 1990);
    // Dashes gather behind the tip, then fan out as the arrow fires.
    const steps = [
      [0, 7, 1, -2, -3.5, -6.5, -7],
      [18, 2, -2, -4.6, -5.1, -7.6, -8],
      [31, 3, -1, -4, -5, -7.7, -8.5],
      [49, 10, 3, -1, -3, -7.5, -9],
      [63, 9, 4, 1.4, -0.7, -4.1, -5],
      [77, 6, 0.8, -2.5, -3, -6, -7.8],
      [91, 7.39, 1.4, -1.8, -3.4, -6.7, -7.2],
      [100, 7, 1, -2, -3.5, -6.5, -7],
    ];
    move(
      1,
      frames(steps, (a, b, c, d, e, f) =>
        path(`M${p(a)}L${p(b)}M${p(c)}L${p(d)}M${p(e)}L${p(f)}`),
      ),
    );
    move(
      [2, 3],
      frames(steps, (h) => shift(h - 7)),
    );
  }
  for (const two of [true, false]) {
    const { move } = score(`arrow-big-${side}-${two ? "lines" : "line"}`, 1940);
    // Compress the tail against the two speed lines, keeping clear
    // space between their round caps even at maximum compression.
    const steps = [
      [0, 0, 1, 0, 3],
      [19, -1.39, 0.8, -1.28, 4],
      [28, -1.3, 0.81, -1.18, 4],
      [46, 1.68, 1.05, 0.12, 2.3],
      [56, 1.42, 0.95, 1.61, 1.8],
      [74, -0.64, 0.9, -0.62, 3.38],
      [88, 0.24, 1.01, 0.22, 2.88],
      [100, 0, 1, 0, 3],
    ];
    move(
      1,
      frames(steps, (d, k) => `${shift(d)} scale${x ? "X" : "Y"}(${k})`),
      12,
      12,
    );
    for (let i = 0; i <= (two ? 1 : 0); i++)
      move(
        i + 2,
        frames(steps, (_d, _k, q, w) =>
          path(`M${p(-9 + i * 3 + q, -w)}L${p(-9 + i * 3 + q, w)}`),
        ),
      );
  }
}
