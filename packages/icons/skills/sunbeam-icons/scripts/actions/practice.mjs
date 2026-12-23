import { pose, score } from "./score.mjs";
// The supporting hand and the heel travel together. Keep the
// therapist's shoulders attached to the neck while the knee bends.
pose(
  "physiotherapist",
  3010,
  [
    [0, 0, 0, 0],
    [14, 0.47, 0.48, 0.42],
    [34, -0.63, -1.18, -2.63],
    [47, -1, -1.27, -3.41],
    [65, 0.55, 0.39, -0.74],
    [78, -0.21, -0.72, -1.77],
    [100, 0, 0, 0],
  ],
  (x, y, l) => [
    `M${9 + x} ${15 + y}l-1 -3l4 -2L${16 + l * 0.24} ${11 + l}H${19.5 + l * 0.7}`,
    `M${10 + x} ${7 + y}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`,
    `M12 17L${12 + x} ${10 + y}`,
    `M5 20H15L${16 + l * 0.36} ${16 + l * 0.62}L${20 + l * 0.7} ${14 + l}`,
  ],
  [1, 3, 4, 5],
);
// Slide each key and shorten the matching divider in the same pose.
{
  const { dot } = pose(
    "piano",
    2740,
    [
      [0, 13, 13],
      [12, 15.44, 12.74],
      [22, 12.43, 13.23],
      [34, 13, 15.62],
      [44, 15.42, 12.56],
      [54, 12.44, 13.42],
      [67, 13.42, 15.3],
      [78, 15, 15],
      [86, 12.43, 12.43],
      [100, 13, 13],
    ],
    (l, r) => [`M9 19V${l}`, `M8 5V${l}h2V5`, `M15 19V${r}`, `M14 5V${r}h2V5`],
    [2, 3, 4, 5],
  );
  for (const [x, t] of [
    [6, 14],
    [18, 36],
    [12, 48],
    [6, 74],
  ])
    dot(
      x,
      16.09,
      0.73,
      `${t}%{opacity:0;transform:translateY(.47px)}${t + 7}%{opacity:1}${t + 18}%{opacity:0;transform:translateY(-1.07px)}`,
    );
}
{
  const { carry, ink } = score("pick", 2630);
  carry(
    "18%{transform:translate(-2px,-1px) rotate(-31deg) scale(.83)}34%{transform:translate(1px,2px) rotate(28deg) scale(.87)}43%{transform:translateY(.54px) rotate(11deg) scale(.9)}57%{transform:translate(-1.1px,-.86px) rotate(-18deg) scale(.88)}71%{transform:translate(1px,2px) rotate(28deg) scale(.87)}83%{transform:rotate(8deg) scale(.94)}",
    12,
    13,
  );
  for (const t of [35, 72])
    ink(
      "M22.4 19.5l-.68 1.12M14.5 21.9h-1.86",
      `${t}%{opacity:0;transform:scale(.91)}${t + 6}%{opacity:1}${t + 15}%{opacity:0;transform:scale(1.06)}`,
      18,
      20,
      1.65,
    );
}
pose(
  "picnic-table",
  2680,
  [
    [0, 7, 2],
    [16, 9.47, 4.16],
    [37, 4.82, 0.32],
    [52, 6.83, 2.67],
    [69, 5.28, 0.78],
    [84, 7.51, 2.39],
    [100, 7, 2],
  ],
  (y, d) => [
    `M16 ${y}L${16 + d} 16M8 ${y}L${8 - d} 16M5 ${y}H19M21 ${y + ((16 - y) * 5) / 9}H3`,
  ],
);
{
  pose(
    "picture-in-picture-top",
    2780,
    [
      [0, 15, 10],
      [16, 16.48, 8.62],
      [35, 10.72, 13.86],
      [49, 9.72, 13.84],
      [71, 15.63, 9.43],
      [83, 14.36, 10.68],
      [100, 15, 10],
    ],
    (x, y) => [
      `M${x - 4} 5H5a2 2 0 0 0 -2 2V17a2 2 0 0 0 2 2H19a2 2 0 0 0 2 -2V${y + 3}`,
      `M${x} ${y}H20a1 1 0 0 0 1 -1V6a1 1 0 0 0 -1 -1H${x}a1 1 0 0 0 -1 1V${y - 1}a1 1 0 0 0 1 1`,
    ],
  );
}
{
  const { move, carry, ink } = score("pig", 2760);
  carry(
    "15%{transform:translateY(1.2px) scale(1.04,.81)}33%{transform:translate(.47px,-1.15px) rotate(-8deg) scale(.94,1)}48%{transform:translateY(.92px) rotate(6deg) scale(1,.89)}62%{transform:translate(.64px,-.5px) rotate(-4deg) scale(.95)}77%{transform:translateY(.81px) scale(1.03,.91)}",
    12,
    12,
  );
  move(
    1,
    "16%{transform:scale(1.22,.34)}34%{transform:translateX(.51px) scale(1.16)}49%{transform:scale(1.31,.38)}64%{transform:scale(1.09)}",
  );
  ink(
    "M6 21.8h9",
    "15%{opacity:0}33%{opacity:.42;transform:scaleX(.66)}48%{opacity:0}62%{opacity:.38;transform:scaleX(.76)}77%{opacity:0}",
    11,
    22,
    1.48,
  );
}
{
  const { carry, move } = score("pig-money", 2850);
  carry(
    "18%{transform:translateY(.65px) scale(.97)}38%{transform:translateY(.92px) scale(1.05,.83)}55%{transform:translateY(-.31px) scale(.94,1.02)}73%{transform:translateY(.63px) scale(1,.93)}",
    12,
    12,
  );
  move(
    1,
    "21%{transform:translate(-.63px,-.73px)}41%{transform:scale(1.41,.34)}55%{transform:translateX(.47px) scale(1.16)}73%{transform:scale(1.17,.39)}",
  );
  move(
    2,
    "18%{transform:translate(-.41px,-.41px) scale(.73,1.04);opacity:1}35%,47%{transform:translate(.92px,.28px) scale(.23,.14);opacity:0}51%{transform:translate(-.43px,-4.5px) scale(.18,.22);opacity:0}63%{transform:translate(-.42px,-.46px) scale(.91,1.01);opacity:1}76%{transform:scale(.53,.86)}",
    7,
    7,
  );
}
{
  const { move, carry } = score("pillow", 2850);
  carry(
    "15%{transform:translateY(1px) rotate(-4deg) scale(1,.71)}34%{transform:translateY(-.74px) rotate(6deg) scale(.89,1.19)}52%{transform:rotate(-3deg) scale(.97,.89)}69%{transform:rotate(2deg) scale(.94,1.12)}83%{transform:scale(1,.95)}",
    12,
    12,
  );
  move(
    1,
    "17%{transform:translateX(2.46px) scaleY(.72)}34%{transform:translateX(.36px) scaleY(1.27)}58%{transform:translateX(1.72px) scaleY(.86)}72%{transform:translateX(.27px)}",
  );
}
{
  const { move, carry } = score("pinned", 2430);
  carry(
    "17%{transform:translateY(-1.32px) rotate(16deg) scale(.93)}34%{transform:translateY(1.37px) rotate(-7deg) scale(1,.97)}47%{transform:rotate(5deg)}59%{transform:translateY(.94px) rotate(-3deg)}73%{transform:rotate(2deg)}",
    12,
    12,
  );
  move(
    2,
    "18%{transform:scaleY(1.15)}34%{transform:scaleY(.23)}53%{transform:scaleY(.74)}67%{transform:scaleY(.45)}",
    12,
    16,
  );
}
{
  const { move, dot } = score("pipeline", 2890);
  move(
    5,
    "12%{transform:scaleY(.88)}22%,65%{transform:scaleY(.05)}80%{transform:scaleY(.96)}",
    12,
    9,
  );
  for (const t of [5, 27])
    dot(
      7,
      7,
      1.07,
      `${t}%{opacity:0;transform:translateY(-1.32px)}${t + 9}%{opacity:1;transform:translateY(1px)}${t + 18}%{transform:translate(1px,4px)}${t + 28}%{transform:translate(5px,5px)}${t + 38}%{transform:translate(9px,6px)}${t + 48}%{opacity:1;transform:translate(10px,9px)}${t + 57}%{opacity:0;transform:translate(10px,11.31px)}`,
    );
}
{
  const { move, carry } = score("placeholder", 2660);
  carry(
    "16%{transform:rotate(-11deg) scale(.82)}41%{transform:rotate(121deg) scale(.92)}63%{transform:rotate(281deg) scale(.83)}83%{transform:rotate(374deg) scale(.93)}100%{transform:rotate(360deg)}",
    13,
    13,
  );
  move(
    3,
    "15%{transform:scale(.63)}34%{transform:translateX(5.6px) rotate(75deg) scale(.55)}53%{transform:translateX(6px) rotate(152deg) scale(.57)}68%{transform:translateX(5.63px) rotate(197deg) scale(.58)}83%{transform:translateX(1.67px) rotate(253deg) scale(.65)}100%{transform:rotate(270deg)}",
    7,
    13,
  );
}
