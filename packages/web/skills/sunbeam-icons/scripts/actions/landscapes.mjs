import { pose, score, trace } from "./score.mjs";
// Only the interior vertices pan. The two outer ends lie on the
// frame, and the far slope starts exactly on the descending ridge.
for (const [suffix, edge] of [
  ["", 3],
  ["-circle", 4],
  ["-hexagon", 3.5],
  ["-pentagon", 4],
  ["-square-rounded", 3.5],
  ["-alt", 3],
]) {
  const alt = suffix === "-alt",
    circle = suffix === "-circle",
    pentagon = suffix === "-pentagon";
  const offset = alt ? -1 : 0,
    base = 19 - edge + offset;
  const { move } = pose(
    "photo" + suffix,
    2860,
    [
      [0, 0, 0, 0],
      [16, 1.09, 0.74, 0.64],
      [36, -1.83, -1.12, 1.67],
      [52, -1.2, -0.47, 0.51],
      [74, 0.76, 0.41, -0.81],
      [86, 0.32, 0.17, 0.38],
      [100, 0, 0, 0],
    ],
    (dx, dy, b) => {
      const x = 11 + dx,
        y = 11 + dy + offset;
      const j = x + 0.6 * (16 - x);
      const h = alt ? 15 : 16 + 0.37 * b;
      const t = y + 0.6 * (h - y);
      const back = 13 + (b > 0 ? b * 0.39 : b) + offset;
      return [
        `M${edge} ${base}L${x - 3} ${y}c.928 -.893 2.072 -.893 3 0L16 ${h}`,
        `M${j} ${t}L${15 + dx * 0.53} ${back}c.928 -.893 2.072 -.893 3 0L${24 - edge} ${base}`,
      ];
    },
    alt ? [5, 6] : circle ? [2, 3] : [3, 4],
  );
  move(
    alt ? 3 : pentagon ? 2 : 1,
    "16%{transform:translate(.76px,.12px) scale(.76)}37%{transform:translate(-1.42px,-.64px) scale(1.27)}56%{transform:translate(-.74px,.56px) scale(.91)}73%{transform:translate(.67px,-.39px) scale(1.17)}",
  );
  if (alt) {
    trace(move, 1, 20, 25);
    trace(move, 2, 48, 26);
  }
}
// The exposed corner reserves space for the badge throughout the pan.
for (const shield of [true, false]) {
  const left = shield ? 4 : 3,
    foot = shield ? 12.5 : 13.5;
  const { move } = pose(
    shield ? "photo-shield" : "photo-bitcoin",
    2840,
    [
      [0, 0, 0],
      [15, 0.76, 0.53],
      [36, -1.34, -1.41],
      [57, -0.77, 0.63],
      [79, 0.34, -0.41],
      [100, 0, 0],
    ],
    (x, y) => [
      `M${left} ${19 - left}L${8 + x} ${11 + y}c.928 -.893 2.072 -.893 3 0L${foot + x * 0.64} ${foot + y * 0.44}`,
    ],
    [shield ? 3 : 4],
  );
  move(
    shield ? 1 : 2,
    "16%{transform:translateX(.83px) scale(.76)}33%{transform:translate(-1.26px,-.88px) scale(1.19)}51%{transform:translate(-.38px,.62px) scale(.78)}72%{transform:translateX(.57px) scale(1.06)}",
  );
  if (shield)
    move(
      4,
      "17%{transform:scale(.78)}37%{transform:translate(-.72px,-.81px) rotate(7deg) scale(1.04)}52%{transform:rotate(-6deg) scale(.86)}72%{transform:translate(-.42px,-.42px) scale(.99)}",
      18.5,
      18,
    );
  else
    move(
      1,
      "16%{transform:translateY(-.31px) scale(.68,.87)}33%{transform:translate(-.78px,-1.12px) scale(.16,.96)}48%{transform:translate(-.15px,-.52px) scale(.98,.94)}62%{transform:translateY(-.86px) scale(.28,.94)}78%{transform:translateY(-.34px) scale(1.06,.87)}",
      19,
      18,
    );
}
// Move the divider and the exposed cut of each ridge from the same x.
{
  const { move } = pose(
    "photo-compare",
    2960,
    [
      [0, 11],
      [15, 9.63],
      [36, 13.89],
      [45, 13.73],
      [66, 7.26],
      [81, 11.9],
      [100, 11],
    ],
    (x) => {
      const w = 17 - x;
      return [
        `M${x} 3H6a3 3 0 0 0 -3 3V18a3 3 0 0 0 3 3H${x}`,
        `M${x + 4} 3H18a3 3 0 0 1 3 3V18a3 3 0 0 1 -3 3H${x + 4}`,
        `M3 16L${x - 3} 11c.928 -.893 2.072 -.893 3 0`,
        `M${x + 4} 13c${w * 0.155} -.893 ${w * 0.345} -.893 ${w * 0.5} 0L21 16`,
        `M${x} 2V22`,
      ];
    },
    [2, 3, 4, 5, 6],
  );
  move(
    1,
    "14%{transform:translateX(-.77px)}35%,45%{transform:translateX(2.95px) scale(.82)}66%{transform:translateX(-3.18px) scale(1.18)}81%{transform:translateX(.71px)}",
  );
}
{
  const { move, ink } = score("photo-sensor", 2590);
  move(
    [1, 2, 3, 4],
    "16%{transform:scale(.8)}33%{transform:scale(1.09)}52%{transform:scale(.91)}68%{transform:scale(1.04)}",
    12,
    12,
  );
  move(
    5,
    "16%{transform:scale(.61)}33%{transform:scale(1.08,1.04)}55%{transform:scale(.88,.83)}71%{transform:scale(1.05)}",
    12,
    12,
  );
  ink(
    "M9.5 12h5",
    "26%{opacity:0;transform:translateY(-1.41px) scaleX(.51)}38%{opacity:1;transform:translateY(-.57px)}51%{opacity:1;transform:translateY(.66px)}64%{opacity:0;transform:translateY(.91px) scaleX(.53)}",
    12,
    12,
    1.52,
  );
}
{
  const { move } = pose(
    "photo-video",
    2820,
    [
      [0, 9],
      [18, 11.23],
      [38, 7.34],
      [55, 7.57],
      [74, 9.83],
      [100, 9],
    ],
    (v) => [
      `M${v} 15H6a3 3 0 0 1 -3 -3V6a3 3 0 0 1 3 -3H12a3 3 0 0 1 3 3V${v}`,
      `M${v} ${v + 3}a3 3 0 0 1 3 -3H18a3 3 0 0 1 3 3V18a3 3 0 0 1 -3 3H${v + 3}a3 3 0 0 1 -3 -3Z`,
      `M3 12L${3 + (v - 3) * 0.38} 9.7Q${3 + (v - 3) * 0.67} 8 ${v + 0.172} ${v + 2}`,
    ],
    [1, 2, 3],
  );
  move(
    4,
    "18%{transform:translate(1.34px,1.28px) scale(.65)}39%{transform:translate(-1px,-1px) scale(1.57)}54%{transform:translate(-.84px,-.83px) scale(1.23)}74%{transform:translate(.41px,.39px) scale(.86)}",
    15,
    15,
  );
  move(
    5,
    "17%{transform:translateX(1.45px)}38%{transform:translateX(-.31px) scale(.69)}57%{transform:translateX(-.23px) scale(.83)}76%{transform:translateX(.73px)}",
  );
}
