import { score, pose, trace } from "./score.mjs";
{
  const { move } = score("map-discount", 2530);
  move(
    [1, 2, 3],
    "14%{transform:scaleX(.78)}34%{transform:scaleX(.98)}49%{transform:scaleX(.87)}68%{transform:scaleX(.99)}",
    9,
    12,
  );
  move(
    [4, 5, 6],
    "15%{transform:rotate(-18deg) scale(.72)}38%{transform:rotate(95deg) scale(1.03)}61%{transform:rotate(195deg) scale(.94)}80%{transform:rotate(173deg)}100%{transform:rotate(180deg)}",
    18.5,
    18.5,
  );
}
for (const [dir, x, y] of [
  ["east", 1, 0],
  ["west", -1, 0],
  ["south", 0, 1],
  ["north", 0, -1],
]) {
  const { move, ink } = score("map-" + dir, 2460);
  move(
    dir === "east" ? [2, 3] : 2,
    `16%{transform:translate(${-1.37 * x}px,${-1.37 * y}px) scale(.83)}34%{transform:translate(${1.41 * x}px,${1.41 * y}px) scale(1.04)}53%{transform:translate(${-0.74 * x}px,${-0.74 * y}px)}73%{transform:translate(${0.38 * x}px,${0.38 * y}px)}`,
    12,
    12,
  );
  ink(
    `M${12 + 9 * x - 1.6 * y} ${12 + 9 * y + 1.6 * x}L${12 + 11 * x} ${12 + 11 * y}L${12 + 9 * x + 1.6 * y} ${12 + 9 * y - 1.6 * x}`,
    "8%{opacity:0;transform:rotate(-94deg)}19%{opacity:1}36%{transform:rotate(17deg)}53%{transform:rotate(-8deg)}72%{transform:rotate(2deg);opacity:1}84%{opacity:0}",
    12,
    12,
    1.64,
  );
}
{
  const { move } = score("map-pins", 2680);
  for (const j of [0, 1]) {
    const t = 4 + 21 * j;
    move(
      [1 + 2 * j, 2 + 2 * j],
      `${t}%{transform:none}${t + 11}%{transform:scale(1.1,.74)}${t + 26}%{transform:translate(${j ? 1.75 : -0.89}px,${j ? -2.31 : -1.6}px) scale(.89)}${t + 39}%{transform:scale(1.04,.7)}${t + 52}%{transform:translateY(-1px) scale(.95)}${t + 64}%{transform:none}`,
      8 + 8 * j,
      12.65 + 8 * j,
    );
  }
}
{
  const { move } = score("map-route", 2560);
  for (const [i, t] of [
    [3, 3],
    [2, 12],
  ])
    move(
      i,
      `${t}%{opacity:0;transform:scale(.28)}${t + 11}%{opacity:1;transform:translateY(-1.3px) scale(1.35)}${t + 23}%{transform:translateY(.57px)}${t + 36}%{transform:none}`,
    );
  move(
    1,
    "16%{transform:scaleY(.86)}35%{transform:scaleY(1.15)}56%{transform:scaleY(.92)}",
    12,
    12,
  );
}
{
  const { move } = score("map-shield", 2460);
  move(
    [1, 2],
    "17%{transform:translate(-.84px,-.27px) scale(.88)}37%{transform:translate(-.9px,-1.01px) scale(.92)}58%{transform:translateX(-.42px) scale(.98)}",
    12,
    12,
  );
  move(
    3,
    "15%{transform:scale(.61)}36%{transform:translate(.3px,-.71px) scale(1.05)}52%{transform:translate(.43px,-.53px) scale(.54,1.08)}68%{transform:translateY(-.5px) scale(1.06)}81%{transform:scale(.91)}",
  );
}
{
  const { move } = score("markdown", 2430);
  trace(move, 2, 14, 42);
  move(
    3,
    "16%{transform:translateY(1px) scaleY(.72)}34%{transform:translateY(-1.43px) scaleY(.88)}54%{transform:translateY(1.27px)}72%{transform:translateY(-.51px)}",
  );
}
{
  const { move } = score("mask", 2580);
  move(
    1,
    "14%{transform:translate(-2.55px,.84px) scale(.76)}33%{transform:translate(.68px,-2.34px) scale(.87)}48%{transform:translate(2.46px,.87px) scale(.86)}66%{transform:translateY(1.87px) scale(1.07)}82%{transform:scale(1.5)}",
  );
}
{
  const { move, mask } = score("masks-theater", 2750);
  move(
    [1, 2, 3, 4],
    "15%{transform:translate(.7px,1.35px) rotate(8deg) scale(.89)}34%{transform:translate(.4px,-1.17px) rotate(-9deg) scale(1.05)}57%{transform:translate(1.81px,1.31px) rotate(13deg) scale(.82)}78%{transform:translateY(-.68px) rotate(-5deg)}",
    7.5,
    10,
  );
  move(
    [5, 6, 7, 8],
    "15%{transform:translate(-.71px,-.93px) rotate(-7deg) scale(1.08)}34%{transform:translate(-1.61px,-1.18px) rotate(-14deg) scale(.81)}56%{transform:translate(-.93px,-1.57px) rotate(11deg) scale(1.09)}76%{transform:rotate(-4deg) scale(.92)}",
    16.5,
    15,
  );
  mask("face", 5);
}
pose(
  "massage",
  2610,
  [
    [0, 10, 5, 14, 14],
    [15, 11, 3.56, 13.4, 12.31],
    [32, 12.1, 6.54, 14.44, 14.55],
    [48, 10.21, 4.51, 12.62, 12.92],
    [64, 11.5, 6.1, 14.52, 14.41],
    [79, 9.85, 4.48, 13.52, 13.44],
    [100, 10, 5, 14, 14],
  ],
  (x, y, l, r) => [
    `M${x - 2} ${y}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`,
    `M8 ${l}L${x + 1} ${l - 2}L${x + 2} ${y + 3}Q16 ${y + 4} 15 ${r}`,
  ],
  [2, 5],
);
