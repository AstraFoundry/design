import { score } from "./score.mjs";
const r = (v) => +v.toFixed(3);
for (const [dir, x, y] of [
  ["up", 0, -1],
  ["down", 0, 1],
  ["left", -1, 0],
  ["right", 1, 0],
]) {
  const { move, ink } = score("caret-" + dir, 1960);
  // Broaden the base to load the tip, then extend along the indicated axis.
  const p = (a, b) => `${r(12 + x * a - y * b)} ${r(12 + y * a + x * b)}`;
  const poses = [
    [0, -2, 4, 6],
    [15, -3.7, 0.89, 6.8],
    [34, 0.68, 8.37, 5.27],
    [49, -0.34, 6.72, 5.6],
    [63, -2.69, 2.66, 6.36],
    [76, -0.38, 5.64, 5.78],
    [100, -2, 4, 6],
  ];
  move(
    1,
    poses
      .map(([t, b, z, w]) => `${t}%{d:path("M${p(b, -w)}L${p(z, 0)}L${p(b, w)}Z")}`)
      .join(""),
  );
  ink(
    `M${p(-7, -4.1)}L${p(-4.17, 0)}L${p(-7, 4.1)}`,
    `15%{opacity:0;transform:translate(${-x}px,${-y}px) scale(.67)}33%{opacity:.58;transform:none}45%{opacity:.58;transform:translate(${x * 0.83}px,${y * 0.83}px)}57%{opacity:0;transform:scale(.8)}`,
    12 - 6 * x,
    12 - 6 * y,
    1.78,
  );
}
{
  const { move } = score("caret-left-right", 2140);
  for (const [i, s] of [
    [1, 1],
    [2, -1],
  ]) {
    const poses = [
      [0, 2, 8, 6],
      [14, 1.65, 6.46, 5.08],
      [33, 4.37, 10.47, 6.93],
      [46, 4.11, 10.02, 6.66],
      [61, 1.59, 6.98, 5.47],
      [76, 3.66, 9.12, 5.92],
      [100, 2, 8, 6],
    ];
    move(
      i,
      poses
        .map(
          ([t, b, z, h]) =>
            `${t}%{d:path("M${12 + s * b} ${12 - h}L${12 + s * z} 12L${12 + s * b} ${12 + h}Z")}`,
        )
        .join(""),
    );
  }
}
for (const vertical of [true, false]) {
  const { move } = score("carousel-" + (vertical ? "vertical" : "horizontal"), 2620);
  // One pitch is 12 units. Include the next neighbour on the same
  // strip so the viewport is never empty when a card changes sides.
  const poses = [
    [0, 0],
    [12, 0.058],
    [24, -0.32],
    [36, -0.89],
    [44, -1],
    [58, -1],
    [69, -0.74],
    [83, -0.12],
    [90, 0.02],
    [100, 0],
  ];
  const p = (a, b) => (vertical ? `${r(24 - b)} ${r(a)}` : `${r(a)} ${r(b)}`);
  function panel(i, shift) {
    const u = i + shift,
      active = Math.max(0, 1 - Math.abs(u));
    const x = 12 + 12 * u,
      w = 4 + active,
      h = 5 + active * 2;
    const l = x - w,
      b = 12 + h,
      t = 12 - h,
      k = x + w;
    return `M${p(l, t + 1)}Q${p(l, t)} ${p(l + 1, t)}L${p(k - 1, t)}Q${p(k, t)} ${p(k, t + 1)}L${p(k, b - 1)}Q${p(k, b)} ${p(k - 1, b)}L${p(l + 1, b)}Q${p(l, b)} ${p(l, b - 1)}Z`;
  }
  for (const [i, j] of [
    [1, 0],
    [2, 1],
    [3, -1],
  ]) {
    move(
      i,
      poses
        .map(
          ([t, shift]) =>
            `${t}%{d:path("${panel(j, shift)}${j === 1 ? panel(2, shift) : ""}")}`,
        )
        .join(""),
    );
  }
}
