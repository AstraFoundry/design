import { score, pose, trace } from "./score.mjs";
import outline from "../data/outline.json" with { type: "json" };
for (const suffix of ["", "-asterisk", "-discount"]) {
  const { move, ink } = score("rosette" + suffix, 2690);
  move(
    suffix === "-discount" ? 4 : 1,
    "13%{transform:scale(.79) rotate(-16deg)}33%{transform:scale(1.08) rotate(53deg)}47%{transform:scale(.91) rotate(85deg)}63%{transform:scale(1.03) rotate(98deg)}81%{transform:scale(.97) rotate(87deg)}100%{transform:rotate(90deg)}",
    12,
    12,
  );
  if (suffix === "")
    ink(
      "M12 7l1.41 3.59L17 12l-3.59 1.41L12 17l-1.41 -3.59L7 12l3.59 -1.41Z",
      "17%{opacity:0;transform:scale(.12) rotate(-43deg)}37%{opacity:1;transform:scale(.96) rotate(12deg)}56%{opacity:.67;transform:scale(.67) rotate(55deg)}72%{opacity:0;transform:scale(.17) rotate(98deg)}",
      12,
      12,
      1.68,
    );
  else if (suffix === "-asterisk")
    move(
      [2, 3, 4],
      "16%{transform:scale(.54) rotate(21deg)}36%{transform:scale(1.21) rotate(-97deg)}53%{transform:scale(.78) rotate(-159deg)}71%{transform:scale(1.12) rotate(-192deg)}100%{transform:rotate(-180deg)}",
      12,
      12,
    );
  else {
    trace(move, 1, 18, 52);
    move(
      [2, 3],
      "14%{transform:scale(.87) rotate(-12deg)}34%{transform:scale(1.13) rotate(16deg)}55%{transform:scale(.89) rotate(-11deg)}71%{transform:scale(1.08) rotate(7deg)}",
      12,
      12,
    );
  }
}
for (const name of ["rotate-clockwise", "rotate-dot", "rotate-rectangle"]) {
  const { move } = score(name, 2730);
  const s = name === "rotate-clockwise" ? 1 : -1;
  move(
    name === "rotate-rectangle" ? [1, 2] : 1,
    `13%{transform:rotate(${-16 * s}deg) scale(.8)}32%{transform:rotate(${98 * s}deg) scale(.92)}44%{transform:rotate(${89 * s}deg) scale(.85)}65%{transform:rotate(${374 * s}deg) scale(.94)}79%{transform:rotate(${353 * s}deg) scale(.88)}100%{transform:rotate(${360 * s}deg)}`,
    12,
    12,
  );
  if (name === "rotate-dot")
    move(
      2,
      "12%{transform:translateX(-2.76px) scale(.73)}34%{transform:translateY(2.31px) scale(.94)}47%{transform:translateX(1.71px) scale(.68)}61%{transform:translateY(-2.09px)}75%{transform:scale(1.15)}",
    );
}
{
  const { move } = score("roulette", 3070);
  move(
    [1, 2, 3, 4, 5],
    "12%{transform:rotate(-27deg)}22%{transform:rotate(64deg);animation-timing-function:linear}57%{transform:rotate(638deg)}78%{transform:rotate(732deg)}100%{transform:rotate(720deg)}",
    12,
    12,
  );
  move(
    Array.from({ length: 12 }, (_, k) => 6 + k),
    "13%{transform:rotate(11deg)}28%{transform:rotate(-89deg);animation-timing-function:linear}57%{transform:rotate(-287deg)}78%{transform:rotate(-366deg)}100%{transform:rotate(-360deg)}",
    12,
    12,
  );
}
{
  const { carry, move, dot } = score("salt", 2850);
  carry(
    "14%{transform:translate(-2px,-.36px) rotate(-26deg) scale(.76)}33%{transform:translate(-.51px,-1.27px) rotate(114deg) scale(.66)}44%{transform:translate(-1.61px,.38px) rotate(135deg) scale(.73)}57%{transform:translate(-1px,-1.61px) rotate(111deg) scale(.7)}69%{transform:translate(-1px,.46px) rotate(123deg) scale(.71)}84%{transform:rotate(-13deg) scale(.86)}",
    12,
    12,
  );
  for (const [i, x] of [20, 21, 18.88].entries()) {
    const t = 32 + i * 8;
    dot(
      x,
      16,
      0.86,
      `${t}%{opacity:0;transform:translate(-1px,-1px) scale(.36)}${t + 8}%{opacity:1}${t + 18}%{opacity:1;transform:translateY(4px)}${t + 25}%{opacity:0;transform:translateY(6px) scale(.62)}`,
    );
    move(
      i + 1,
      "19%{transform:translateY(-.71px)}41%{transform:translateY(-1.8px)}65%{transform:translateY(-1.92px)}79%{transform:translateY(.48px)}",
    );
  }
}
{
  const { move, carry } = score("sausage", 2710);
  carry(
    "13%{transform:translateY(1px) rotate(-12deg) scale(1,.81)}34%{transform:translateY(-2.36px) rotate(102deg) scale(.73)}52%{transform:translateY(-.96px) rotate(287deg) scale(.81)}67%{transform:translateY(1.56px) rotate(373deg) scale(.89,.74)}84%{transform:rotate(355deg) scale(.91)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
  for (const [i, x, y] of [
    [2, 5.5, 5.52],
    [3, 18.48, 18.53],
  ])
    move(
      i,
      "14%{transform:rotate(19deg)}35%{transform:rotate(-32deg)}54%{transform:rotate(-14deg)}69%{transform:rotate(24deg)}83%{transform:rotate(-11deg)}",
      x,
      y,
    );
}
{
  const { move, ink } = score("scan-traces", 2760);
  for (const [j, i] of [2, 1, 3].entries()) trace(move, i, 17 + j * 15, 19);
  move(
    [4, 5, 6, 7],
    "14%{transform:scale(.86)}32%{transform:scale(1.08)}57%{transform:scale(.96)}76%{transform:scale(1.06)}",
    12,
    12,
  );
  ink(
    "M6 6h12",
    "11%{opacity:0;transform:scaleX(.41)}19%{opacity:.73;transform:translateY(.38px);animation-timing-function:linear}63%{opacity:.73;transform:translateY(12px)}77%{opacity:0;transform:translateY(12px) scaleX(.24)}",
    12,
    6,
    1.37,
  );
}
{
  const { move } = score("school-pin", 2680);
  move(
    [1, 2, 3],
    "16%{transform:translate(-1.36px,.76px) rotate(-14deg) scale(.77)}34%{transform:translate(-.83px,-2px) rotate(-5deg) scale(.87)}57%{transform:translate(-.66px,-.91px) rotate(1deg) scale(.92)}72%{transform:translate(-1px,-.28px) rotate(-4deg) scale(.91)}",
    12,
    12,
  );
  move(
    [4, 5],
    "15%{transform:translateY(.61px) scale(.81)}34%{transform:translate(-.46px,-3.39px) scale(.83)}49%{transform:translateY(.84px) scale(1.06,.76)}62%{transform:translateY(-1.46px) scale(.89)}78%{transform:scale(1.04,.89)}",
    19,
    18,
  );
}
{
  // Each score changes once. Flatten the old and new digits against
  // the same hinge and reset through a second fold.
  const { move, ink } = score("scoreboard", 3010);
  for (const [t, i, x, d] of [
    [0, 8, 16.5, "M15 10.5L16.5 9V15"],
    [16, 9, 7.5, "M8.5 15V9L5.84 13H9"],
  ]) {
    move(
      i,
      `${t + 9}%{transform:none}${t + 21}%,${t + 57}%{transform:scaleY(.01);opacity:0}${t + 70}%{opacity:1;transform:scaleY(1.11)}${t + 81}%{transform:none}`,
      x,
      12,
    );
    ink(
      d,
      `${t + 21}%{opacity:0;transform:scaleY(.01)}${t + 33}%{opacity:1;transform:scaleY(1.09)}${t + 46}%{opacity:1;transform:none}${t + 57}%{opacity:0;transform:scaleY(.01)}`,
      x,
      12,
      2.0833,
    );
  }
}
{
  const { move, ink } = score("screenshot", 2590);
  move(
    [1, 2, 3, 4, 5, 6, 9],
    "15%{transform:scale(.73)}33%{transform:scale(1.18)}51%{transform:scale(.87)}69%{transform:scale(1.04)}",
    12,
    12,
  );
  move(
    [7, 8],
    "15%{transform:translate(-3.47px,-3.47px) scale(.73)}33%{transform:translate(1px,1px)}51%{transform:translate(-.81px,-.81px) scale(.84) rotate(80deg)}72%{transform:rotate(94deg)}100%{transform:rotate(90deg)}",
    19,
    19,
  );
  ink(
    "M9 9h6v6h-6Z",
    "31%{opacity:0;transform:scale(.36)}44%{opacity:.74;transform:scale(1.05)}57%{opacity:.42;transform:scale(.78)}71%{opacity:0;transform:scale(.41)}",
    12,
    12,
    1.48,
  );
}
{
  const { move, ink } = score("scribble", 2710);
  ink(
    outline.scribble.split('"')[1],
    "0%{opacity:0}13%,71%{opacity:.36}87%{opacity:0}",
    12,
    12,
    2.0833,
  );
  trace(move, 1, 17, 62);
}
{
  const { ink } = pose(
    "script",
    2940,
    [
      [0, 14],
      [19, 9.31],
      [38, 15.11],
      [53, 14.21],
      [73, 15.63],
      [100, 14],
    ],
    (y) => [
      `M17 ${y + 6}h-11a3 3 0 0 1 0 -6h11a3 3 0 0 0 0 6h1a3 3 0 0 0 3 -3V6a2 2 0 0 0 -2 -2h-10a2 2 0 0 0 -2 2V${y}`,
    ],
  );
  for (const [i, len] of [6, 4].entries())
    ink(
      `M11 ${8 + i * 3.36}h${len}`,
      `${24 + i * 12}%{opacity:0;transform:scaleX(.04)}${42 + i * 12}%{opacity:1;transform:scaleX(1)}${66 + i * 9}%{opacity:1}${78 + i * 9}%{opacity:0;transform:scaleX(.23)}`,
      11,
      8 + i * 3.36,
      1.67,
    );
}
