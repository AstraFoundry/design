import { score, pose, trace } from "./score.mjs";
{
  const { move } = score("math", 2480);
  // Leave the two X strokes on their own writing clock.
  move(
    1,
    '0%{d:path("M19 5H12L8 19L5 13H3")}17%{d:path("M16 7H11L8 16L5 11H3")}39%{d:path("M21 3H13L8 21L5 14H2")}59%{d:path("M18 6H11L8 17L5 12H3")}78%{d:path("M19.5 4.5H12L8 19.6L5 13H3")}100%{d:path("M19 5H12L8 19L5 13H3")}',
  );
}
{
  const { move } = score("math-avg", 2460);
  move(
    2,
    "17%{transform:scale(.79)}38%{transform:scale(1.12)}56%{transform:scale(.91)}74%{transform:scale(1.03)}",
  );
  trace(move, 1, 18, 44);
}
for (const name of ["math-function", "math-function-y"]) {
  const { move } = score(name, 2620);
  move(
    [1, 2],
    "16%{transform:translateX(-.87px) skewX(7deg) scale(.84)}37%{transform:translateX(.43px) skewX(-13deg) scale(.9)}56%{transform:skewX(4deg) scale(.89)}75%{transform:skewX(-4deg)}",
    8,
    12,
  );
  if (name.endsWith("-y")) {
    trace(move, 3, 16, 19);
    trace(move, 4, 39, 27);
  }
}
for (const sign of [1, -1]) {
  for (const equal of [true, false]) {
    const name = "math-" + (equal ? "equal-" : "") + (sign === 1 ? "greater" : "lower");
    const stages = equal
      ? [
          [0, 5, 19, 4],
          [16, 6, 15, 2.6],
          [36, 3, 21, 5.5],
          [58, 7, 18, 3.12],
          [75, 4.5, 19.5, 4.37],
          [100, 5, 19, 4],
        ]
      : [
          [0, 5, 19, 6],
          [16, 6, 15, 3.6],
          [36, 3, 21, 8.2],
          [58, 7, 18, 4.12],
          [75, 4.5, 19.5, 6.87],
          [100, 5, 19, 6],
        ];
    pose(name, 2430, stages, (l, r, h) => {
      const a = sign === 1 ? l : 24 - l,
        b = sign === 1 ? r : 24 - r,
        y = equal ? 10 : 12;
      const angle = `M${a} ${y + h}L${b} ${y}L${a} ${y - h}`;
      return equal ? [`M${a} ${y + h + 4}L${b} ${y + 4}`, angle] : [angle];
    });
  }
}
// End the curve on the circumference of each hollow marker.
// These offsets have length 2, independent of the extrema heights.
for (const variant of ["max", "min", "max-min"]) {
  const high = variant !== "min",
    low = variant !== "max";
  const a = high ? (low ? 5 : 6) : 4,
    b = low ? (high ? 19 : 18) : 20;
  pose(
    "math-" + variant,
    2670,
    [
      [0, a, b, 0],
      [15, 8.1, 15.4, -0.43],
      [34, 4.23, 19.4, 1.42],
      [51, 7.76, 16.5, -1.46],
      [68, 4.41, 20.2, 0.47],
      [100, a, b, 0],
    ],
    (u, v, x) => {
      const q = 7 + x,
        r = 17 + x;
      const circle = (cx, cy) => `M${cx - 2} ${cy}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`;
      const nodes = [];
      if (high) nodes.push(circle(q, u));
      if (low) nodes.push(circle(r, v));
      const start = high
        ? `M3 ${u + 9}Q3.6 ${u + 3} ${q - 1.6} ${u + 1.2}M${q + 1.6} ${u + 1.2}`
        : `M3 ${u + 9}Q4 ${u} ${q} ${u}`;
      const end = low
        ? `${r - 1.6} ${v - 1.2}M${r + 1.6} ${v - 1.2}Q20.4 ${v - 3} 21 ${v - 9}`
        : `${r} ${v}Q20 ${v} 21 ${v - 9}`;
      nodes.push(
        start +
          `C${q + 3.8} ${u + (high ? 3.6 : 0)} ${r - 3.8} ${v - (low ? 3.6 : 0)} ${end}`,
      );
      return nodes;
    },
  );
}
