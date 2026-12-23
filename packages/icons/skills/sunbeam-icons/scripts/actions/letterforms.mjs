import { pose } from "./score.mjs";

// The bottom of the lowercase bowl becomes the crossbar. Keep
// both ends of the bar on their stems, even between cases.
function letter(x, t) {
  const r = x + 7,
    y = 15.5 - 7 * t,
    bar = 15.5 - 2.5 * t;
  const foot = 15.5 + 3.5 * t,
    depth = 4.667 * (1 - t),
    stem = y - 3.5 * (1 - t);
  return `M${x} ${foot}V${y}C${x} ${y - 4.667} ${r} ${y - 4.667} ${r} ${y}M${r} ${stem}V19M${x} ${bar}C${x} ${bar + depth} ${r} ${bar + depth} ${r} ${bar}`;
}
for (const [suffix, a, b] of [
  ["", 1, 0],
  ["-toggle", 0, 1],
  ["-upper", 1, 1],
  ["-lower", 0, 0],
]) {
  pose(
    "letter-case" + suffix,
    2630,
    [
      [0, a, b],
      [12, a, b],
      [31, 1 - a, b],
      [47, 1 - a, 1 - b],
      [59, 1 - a, 1 - b],
      [73, a, 1 - b],
      [89, a, b],
      [100, a, b],
    ],
    (u, v) => [letter(3, u), letter(14, v)],
  );
}
