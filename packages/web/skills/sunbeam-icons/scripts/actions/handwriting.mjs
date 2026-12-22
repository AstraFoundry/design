import { pose, score, trace } from "./score.mjs";
import { writeLabel } from "./readings.mjs";
{
  const { move } = writeLabel("world-www", [7, 9, 8], [17, 37, 57, 77], [], 2920);
  // Hold the two poles fixed while the letter row remains clear.
  for (const [part, sign, top] of [
    [2, -1, true],
    [3, 1, true],
    [5, -1, false],
    [6, 1, false],
  ]) {
    const x = 12 + sign * 0.5;
    const frames = [
      [0, 0],
      [14, -0.72],
      [33, 1.54],
      [51, -1.43],
      [70, 1.02],
      [85, -0.4],
      [100, 0],
    ];
    move(
      part,
      frames
        .map(
          ([t, dx]) =>
            `${t}%{d:path("M${x} ${top ? 3 : 21}Q${x + sign * 1.19 + dx * 0.56} ${top ? 4.9 : 19.1} ${x + sign * 1.827 + dx} ${top ? 7 : 17}")}`,
        )
        .join(""),
    );
  }
}
{
  // The chain turns around the pulley and the ball follows its tip.
  const { move, carry } = pose(
    "wrecking-ball",
    2960,
    [
      [0, 0],
      [16, -0.22],
      [36, 0.085],
      [53, -0.19],
      [68, 0.074],
      [82, -0.1],
      [100, 0],
    ],
    (a) => {
      const x = 19 - 7 * Math.sin(a),
        y = 4 + 7 * Math.cos(a);
      return [`M${x - 2} ${y + 2}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`, `M${x} ${y}L19 4L13 11`];
    },
    [1, 8],
  );
  carry(
    "16%{transform:translateX(-.62px)}36%{transform:translateX(.61px)}52%{transform:translateX(-.38px)}71%{transform:translateX(.35px)}",
    12,
    19,
  );
}
{
  const { move, carry } = score("yarn", 2730);
  move(
    [1, 2, 3, 4, 5],
    "16%{transform:rotate(-27deg) scale(.85)}38%{transform:rotate(107deg) scale(.79)}57%{transform:rotate(197deg) scale(.93)}79%{transform:rotate(376deg) scale(.82)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
  carry(
    "16%{transform:translate(-2.23px,1.28px)}38%{transform:translate(2.16px,-1.21px)}57%{transform:translate(.51px,.64px)}79%{transform:translate(-1.24px,1.38px)}",
    12,
    12,
  );
}
pose(
  "yoga",
  2950,
  [
    [0, 12, 8, 10],
    [16, 10.34, 8.84, 11.5],
    [35, 13.48, 7.1, 5.46],
    [54, 12.28, 7.49, 7.87],
    [73, 10.79, 7.31, 5.76],
    [100, 12, 8, 10],
  ],
  (x, y, a) => [
    `M17 20l-1 -5h-5L${x} ${y}`,
    `M${x - 8} ${a}L${x - 4} ${(y + a) / 2}L${x} ${y}L${x + 4} ${(y + a + 1) / 2}L${x + 8} ${a + 1}`,
    `M${x - 1.993} ${y - 3}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`,
  ],
  [2, 3, 4],
);
{
  const { carry, ink } = score("zeppelin", 2960);
  carry(
    "14%{transform:translate(-.43px,.73px) scale(.91)}35%{transform:translate(1.18px,-2px) rotate(-8deg) scale(.83)}57%{transform:translate(.84px,-.35px) rotate(4deg) scale(.96)}75%{transform:translate(-1.31px,1.17px) rotate(-4deg) scale(.82)}",
    12,
    12,
  );
  for (const t of [0, 33])
    ink(
      "M3 22.41h3.5",
      `${t + 9}%{opacity:0;transform:translateX(1.5px) scaleX(.51)}${t + 23}%{opacity:1}${t + 41}%{opacity:0;transform:translateX(-.71px) scaleX(.42)}`,
      6,
      21,
      1.6,
    );
}

import outline from "../data/outline.json" with { type: "json" };
for (const sign of [false, true]) {
  const name = sign ? "writing-sign" : "writing";
  const { move, ink } = score(name, 2950);
  const stroke = sign ? 1 : 3;
  const route = [...outline[name].matchAll(/<path d="([^"]+)"/g)][stroke - 1][1];
  // One geometric path and one easing function drive the nib and
  // the exposed length. The nib retracts for the return to line start.
  ink(route, "0%{opacity:0}13%,75%{opacity:.36}89%{opacity:0}", 12, 12, 2.0833);
  const ease = "cubic-bezier(.38,.05,.31,.98)";
  move(
    stroke,
    `0%,100%{stroke-dasharray:1.25 1.25;stroke-dashoffset:0}19%{stroke-dashoffset:1;animation-timing-function:${ease}}81%{stroke-dashoffset:0}`,
  );
  move(
    sign ? [2, 3] : [1, 2],
    `0%,100%{offset-path:path("${route}");offset-anchor:18px 19px;offset-rotate:0deg;offset-distance:100%;transform:none}4%{transform:scale(.5) rotate(12deg)}19%{offset-distance:0%;transform:scale(.55) rotate(32deg);animation-timing-function:${ease}}81%{offset-distance:100%;transform:scale(.55) rotate(19deg)}`,
    18,
    19,
  );
}
for (const name of ["zoom", "zoom-money", "zoom-replace", "zoom-reset"]) {
  const money = name === "zoom-money";
  const { move, carry } = score(name, 2810);
  carry(
    "14%{transform:translate(-1.56px,1.43px) rotate(-12deg) scale(.87)}31%{transform:translate(2.88px,-1.03px) rotate(17deg) scale(.77)}48%{transform:translate(.94px,2.69px) rotate(-11deg) scale(.79)}64%{transform:translate(-1.39px,-1.38px) rotate(13deg) scale(.87)}80%{transform:translate(1.25px,.68px) rotate(-8deg) scale(.94)}",
    10,
    10,
  );
  if (money)
    move(
      [3, 4],
      "15%{transform:scale(.61)}34%{transform:scale(1.19)}54%{transform:scale(.79)}72%{transform:scale(1.12)}",
      10,
      10,
    );
  if (name === "zoom-reset" || name === "zoom-replace") {
    const reset = name === "zoom-reset";
    move(
      reset ? [2, 3] : [2, 3, 4, 5],
      reset
        ? "14%{transform:rotate(12deg)}38%{transform:rotate(-123deg)}68%{transform:rotate(-381deg)}100%{transform:rotate(-360deg)}"
        : "14%{transform:rotate(-14deg)}42%{transform:rotate(81deg)}72%{transform:rotate(187deg)}100%{transform:rotate(180deg)}",
      10,
      10,
    );
  }
}
for (const plus of [true, false]) {
  const { move } = score(plus ? "zoom-in-area" : "zoom-out-area", 2700);
  move(
    plus ? [1, 2, 3, 4] : [1, 2, 3],
    plus
      ? "15%{transform:translate(1px,-1.68px) scale(.71)}35%{transform:translate(-3px,-2.74px) scale(1.03)}54%{transform:translate(-.11px,-1.28px) scale(.86)}72%{transform:translate(-1.75px,-1.27px) scale(1.1)}"
      : "15%{transform:translate(-2px,-1.8px) scale(1.04)}34%{transform:translate(1.22px,-2.47px) scale(.66)}53%{transform:translate(-2.84px,-1px) scale(.91)}73%{transform:translate(.73px,.93px) scale(.72)}",
    15,
    15,
  );
  for (let i = 0; i < 5; i++) trace(move, (plus ? 5 : 4) + i, 16 + 10 * i, 16);
}
{
  const { move } = score("zoom-pan", 2910);
  move(
    [1, 2],
    "15%{transform:translate(-2.8px,0)}31%{transform:translateY(-2.91px)}47%{transform:translateX(2.42px)}64%{transform:translateY(2.47px)}79%{transform:translate(-1.74px,-.7px)}",
    12,
    12,
  );
  for (const [j, i] of [5, 3, 4, 6].entries()) {
    const t = j * 16;
    move(
      i,
      `${t}%{transform:none}${t + 15}%{transform:scale(1.08)}${t + 29}%{transform:scale(.84)}${t + 43}%{transform:none}`,
      12,
      12,
    );
  }
}
{
  const { move, ink } = score("zsh", 2580);
  trace(move, 1, 23, 38);
  ink(
    "M15 17h2.3",
    "0%,14%{opacity:0}22%,34%{opacity:1}41%,54%{opacity:0}61%,73%{opacity:1}79%,100%{opacity:0}",
    16,
    17,
    1.73,
  );
}
