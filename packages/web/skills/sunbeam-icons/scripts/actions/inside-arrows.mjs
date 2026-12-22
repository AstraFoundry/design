import { pose } from "./score.mjs";
// Use one local axis for all four directions. The arrow compresses
// at the tip, then extends as the tail catches up.
for (const [i, side] of ["down", "left", "up", "right"].entries()) {
  const p = (x, y) =>
    [
      [x, y],
      [24 - y, x],
      [24 - x, 24 - y],
      [y, 24 - x],
    ][i].join(" ");
  const chevron = (tip, depth, w) =>
    `M${p(12 + w, tip - depth)}L${p(12, tip)}L${p(12 - w, tip - depth)}`;
  pose(
    "square-rounded-arrow-" + side,
    2540,
    [
      [0, 8, 16, 4, 4],
      [15, 6.41, 12.91, 2.11, 4.78],
      [34, 7.74, 17.84, 4.87, 3.47],
      [48, 12.37, 17.92, 2.11, 4.46],
      [63, 7.43, 14.15, 4.41, 3.71],
      [78, 9.91, 16.84, 3.46, 4.3],
      [100, 8, 16, 4, 4],
    ],
    (a, b, d, w) => [chevron(b, d, w), `M${p(12, a)}L${p(12, b)}`],
  );
  pose(
    "square-rounded-chevron-" + side,
    2390,
    [
      [0, 14, 3, 3],
      [14, 10, 1.73, 4.3],
      [33, 17.81, 5.36, 3.61],
      [49, 14.61, 2.19, 4.91],
      [63, 10.31, 3.6, 2.63],
      [79, 15.64, 3.11, 3.77],
      [100, 14, 3, 3],
    ],
    (b, d, w) => [chevron(b, d, w)],
  );
  for (const round of [false, true]) {
    if (round && i >= 2) continue;
    const start = round ? 12 : 11;
    pose(
      "square-" + (round ? "rounded-" : "") + "chevrons-" + side,
      2640,
      [
        [0, start, 16, 3, 3, 3],
        [14, 9.11, 15.43, 2.43, 3.46, 3.16],
        [30, 11.8, 18.06, 3.93, 2.29, 3.4],
        [43, 13.76, 18.27, 2.22, 2.86, 3.47],
        [57, 9.62, 14.23, 2.44, 3.4, 3.73],
        [72, 12.58, 17.56, 3.51, 3.31, 3.14],
        [85, 11.02, 15.48, 2.63, 2.85, 3.16],
        [100, start, 16, 3, 3, 3],
      ],
      (a, b, d, e, w) => [chevron(a, d, w), chevron(b, e, w)],
    );
  }
}
