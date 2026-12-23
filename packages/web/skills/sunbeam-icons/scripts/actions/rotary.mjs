import { score } from "./score.mjs";
import { journey } from "./arrow-turns.mjs";

const round = (x) => +x.toFixed(3);

// Drive from the bottom entry along the circumference up to the exit.
// The arc length determines the time spent turning, with a common
// exit point for the arc and the last segment.
for (const [which, cx, cy, start, angle, endX, endY] of [
  ["first-left", 16, 7, 20, 45, 5, 18],
  ["first-right", 8, 7, 20, -45, 19, 18],
  ["left", 16, 7, 20, 90, 3, 7],
  ["right", 8, 7, 20, -90, 21, 7],
  ["last-left", 15, 12, 21, 135, 6, 3],
  ["last-right", 9, 12, 21, -135, 18, 3],
  ["straight", 13, 13, 21, 180, 13, 3],
]) {
  const name = "arrow-rotary-" + which;
  const { carry, move, ink, dot } = score(name, 2350 + Math.abs(angle) * 2);
  const r = 3,
    a = (angle * Math.PI) / 180;
  const u = round(cx - r * Math.sin(a)),
    v = round(cy + r * Math.cos(a));
  const path = `M${cx} ${start}V${cy + r}A3 3 0 0 ${angle > 0 ? 1 : 0} ${u} ${v}L${endX} ${endY}`;
  const entry = start - cy - r,
    arc = r * Math.abs(a),
    exit = Math.hypot(endX - u, endY - v);
  const length = round(entry + arc + exit);
  const split = round((100 * entry) / length),
    turn = round((100 * (entry + arc)) / length);
  const begin = angle === 180 ? 26 : cy === 7 ? 38 : 29;
  const leave = begin + Math.round(Math.abs(angle) * 0.15);
  const head = which === "right" ? 3 : 4;
  carry("13%,70%{opacity:.35}81%{opacity:1}", 12, 12);
  move(
    head,
    "18%,67%{transform:scale(.74)}79%{transform:scale(1.24)}91%{transform:scale(.92)}",
    endX,
    endY,
  );
  // The foreground and its marker use the same piecewise clock.
  const poses = [
    [13, 0, "ease-in"],
    [begin, split, "linear"],
    [leave, turn, "ease-out"],
    [78, 100, "linear"],
  ];
  let dash = `0%,100%{stroke-dasharray:${length} ${length};opacity:0}10%{stroke-dashoffset:${length};opacity:0}`;
  let point = `0%,100%{offset-path:path("${path}");offset-anchor:0 0;offset-rotate:0deg;opacity:0}10%{offset-distance:0%;opacity:0}`;
  for (const [t, f, ease] of poses) {
    const timing = `opacity:1;animation-timing-function:${ease}`;
    point += `${t}%{offset-distance:${f}%;${timing}}`;
    dash += `${t}%{stroke-dashoffset:${round(length * (1 - f / 100))};${timing}}`;
  }
  ink(
    path,
    dash + "90%{opacity:1;stroke-dashoffset:0}98%{opacity:0;stroke-dashoffset:0}",
    12,
    12,
    2.0833,
  );
  dot(0, 0, 1.8, point + "85%{opacity:0;offset-distance:100%}");
}

for (const [side, x] of [
  ["left", 3],
  ["right", 21],
]) {
  journey("arrow-loop-" + side, 2430, 1, 2, x === 3 ? 4 : 21, 12, [
    [14, 0, "ease-in"],
    [36, 29],
    [68, 71, "ease-out"],
    [86, 100],
  ]);
  journey(
    "arrow-roundabout-" + side,
    2510,
    1,
    2,
    x,
    9,
    [
      [14, 0, "ease-in"],
      [33, 18.15],
      [70, 79.26, "ease-out"],
      [86, 100],
    ],
    true,
  );
  journey("arrow-sharp-turn-" + side, 2030, 1, 2, x === 3 ? 6 : 18, 16, [
    [18, 0, "ease-in"],
    [41, 42.17],
    [49, 48.31, "ease-out"],
    [78, 100],
  ]);
  const right = side === "right";
  const name = "arrow-ramp-" + side;
  const move = journey(name, 2390, 4, 3, x, 10, [
    [24, 0, "ease-in"],
    [56, 55],
    [68, 85.2, "ease-out"],
    [82, 100],
  ]);
  // The short straight exits first, leaving the bend clear.
  move(
    1,
    "0%,100%{stroke-dasharray:1.25 1.25;stroke-dashoffset:0}15%{stroke-dashoffset:-.42;opacity:.57}19%{opacity:1}41%{stroke-dashoffset:0}",
  );
  move(
    2,
    "15%{transform:scale(.68)}38%{transform:scale(1.23)}51%{transform:none}",
    right ? 7 : 17,
    3,
  );
}
