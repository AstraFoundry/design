import { pose, score } from "./score.mjs";
{
  const { move, carry } = pose(
    "pumpkin-scary",
    2890,
    [
      [0, 15, 16],
      [16, 14.4, 15.31],
      [29, 15.31, 16.8],
      [45, 14.11, 16.57],
      [63, 15.61, 16.25],
      [77, 14.33, 16.61],
      [100, 15, 16],
    ],
    (y, v) => [`M9 ${y}L10.5 ${v}L12 ${y}L13.5 ${v}L15 ${y}`],
  );
  carry(
    "14%{transform:translateY(1px) scale(1.09,.83)}32%{transform:translateY(-.83px) rotate(-12deg) scale(.92,1.05)}49%{transform:rotate(9deg) scale(.96)}61%{transform:rotate(-6deg)}76%{transform:rotate(3deg)}",
    12,
    12,
  );
  for (const i of [2, 3])
    move(
      i,
      `12%{transform:translateX(-.71px) scale(1.12)}24%{transform:scale(1.29,.2)}34%{transform:translateX(.81px) scale(.96,1.29)}49%{transform:translateX(-.23px) scale(1.17)}62%{transform:scale(1.25,${i === 2 ? 0.21 : 1.21})}75%{transform:scale(.94)}`,
    );
  move(
    5,
    "12%{transform:rotate(-28deg)}33%{transform:rotate(21deg)}53%{transform:rotate(-13deg)}71%{transform:rotate(14deg)}",
    12,
    6,
  );
}
{
  const { move } = score("pyramid-plus", 2640);
  move(
    [1, 2],
    "17%{transform:translate(1px,.9px) scale(.87,.78)}39%{transform:translate(-.44px,-.51px) scale(.94,1)}58%{transform:scale(1.09,.83)}74%{transform:scale(.91,.96)}",
    12,
    12,
  );
  move(
    [3, 4],
    "14%{transform:scale(.61) rotate(-17deg)}35%{transform:translate(.51px,.28px) scale(1.05) rotate(93deg)}53%{transform:scale(.7) rotate(137deg)}72%{transform:rotate(192deg)}100%{transform:rotate(180deg)}",
    19,
    19,
  );
}
{
  // Slide the arrow and its parcel as one, keeping the upper left
  // corner clear of the receiving slot.
  const { move } = score("queue-pop-in", 2710);
  move(
    [2, 3, 4],
    "14%{transform:translate(1.7px,-1.51px) scale(.73)}32%{transform:translate(-2.4px,2.4px) scale(.76)}49%{transform:translate(.46px,-.46px) scale(.96)}65%{transform:translate(-1.26px,1.26px) scale(.89)}79%{transform:translate(.38px,-.38px) scale(.96)}",
    14,
    10,
  );
  move(
    1,
    "14%{transform:translate(-.61px,.61px) scale(.83)}32%{transform:translate(-.59px,.59px) scale(1.04)}47%{transform:scale(.94)}68%{transform:scale(1.02)}",
  );
}
{
  const { move } = pose(
    "queue-pop-out",
    2650,
    [
      [0, 8],
      [16, 5.21],
      [32, 10.98],
      [51, 5.23],
      [68, 9.67],
      [82, 7.19],
      [100, 8],
    ],
    (s) => [`M3 ${21 - s}h${s - 2}a2 2 0 0 1 2 2V21`],
    [2],
  );
  move(
    [3, 4],
    "16%{transform:translate(-3.13px,3.13px) scale(.73)}32%{transform:translate(1.31px,-1.31px) scale(.72)}46%{transform:translate(-2.96px,2.96px) scale(.81)}64%{transform:translate(.84px,-.84px) scale(.84)}81%{transform:translate(-1px,1px)}",
    18,
    6,
  );
}
{
  const { move } = score("quote-open", 2440);
  for (const i of [2, 1]) {
    const t = i === 2 ? 0 : 13;
    move(
      i,
      `${t + 12}%{transform:translateY(1.72px) rotate(-17deg) scale(.78,.63)}${t + 28}%{transform:translateY(-2px) rotate(9deg) scale(.93,1.14)}${t + 41}%{transform:translateY(.91px) rotate(-9deg) scale(1.02,.89)}${t + 58}%{transform:translateY(-.64px) rotate(4deg)}${t + 73}%{transform:none}`,
    );
  }
}
{
  const { move, ink } = score("quotes", 2710);
  for (const i of [1, 2, 3, 4]) {
    const t = i < 3 ? 0 : 13,
      s = i < 3 ? -1 : 1;
    move(
      i,
      `${t + 13}%{transform:translate(${-s * 1.73}px,${-s * 1.6}px) scaleY(.61)}${t + 29}%{transform:translate(${s * 0.42}px,${s * 1.4}px) scaleY(1.18)}${t + 47}%{transform:translateY(${s * 0.67}px) scaleY(.91)}${t + 63}%{transform:none}`,
    );
  }
  for (const [i, d] of ["M12 8h7", "M5 16h7"].entries())
    ink(
      d,
      `${26 + i * 13}%{opacity:0;transform:scaleX(.12)}${42 + i * 13}%{opacity:.65;transform:scaleX(1.06)}${57 + i * 13}%{opacity:.65;transform:scaleX(.92)}${71 + i * 13}%{opacity:0;transform:scaleX(.17)}`,
      i ? 5 : 12,
      i ? 16 : 8,
      1.76,
    );
}
// Increase and relax the radius, keeping both endpoints fixed. Rotate
// this construction, including its temporary corner guide, as a unit.
for (const [i, corner] of [
  "bottom-left",
  "top-left",
  "top-right",
  "bottom-right",
].entries()) {
  const pt = (x, y) =>
    [
      [x, y],
      [24 - y, x],
      [24 - x, 24 - y],
      [y, 24 - x],
    ][i].join(" ");
  const { ink } = pose(
    "radius-" + corner,
    2590,
    [
      [0, 8],
      [15, 2.21],
      [35, 13.71],
      [54, 4.18],
      [72, 10.92],
      [84, 7.12],
      [100, 8],
    ],
    (r) => [
      `M${pt(19, 19)}L${pt(5 + r, 19)}A${r} ${r} 0 0 1 ${pt(5, 19 - r)}L${pt(5, 5)}`,
    ],
  );
  ink(
    `M${pt(5, 16)}L${pt(5, 19)}L${pt(8, 19)}`,
    "25%{opacity:0}35%{opacity:.58}45%,63%{opacity:0}72%{opacity:.46}80%{opacity:0}",
    12,
    12,
    1.46,
  );
}
{
  const { carry, move } = score("razor", 2650);
  carry(
    "15%{transform:translate(-2px,-1.53px) rotate(21deg) scale(.84)}33%{transform:translate(-3px,2.32px) rotate(13deg) scale(.83)}49%{transform:translate(2px,-1.42px) rotate(-8deg) scale(.89)}68%{transform:translate(2.34px,2.33px) rotate(-19deg) scale(.81)}82%{transform:rotate(4deg)}",
    12,
    12,
  );
  move(
    1,
    "14%{transform:rotate(-24deg)}31%{transform:rotate(-9deg)}47%{transform:rotate(19deg)}68%{transform:rotate(9deg)}",
    12,
    7,
  );
}
{
  const { carry, move } = score("razor-electric", 2690);
  carry(
    "14%{transform:translate(-2px,1.66px) rotate(-12deg) scale(.8)}36%{transform:translate(-1.08px,-1.3px) rotate(13deg) scale(.84)}50%{transform:translate(2.34px,1.66px) rotate(-7deg) scale(.84)}69%{transform:translate(1.71px,-1.43px) rotate(11deg) scale(.84)}81%{transform:rotate(-5deg)}",
    12,
    12,
  );
  move(
    [1, 2, 3, 5],
    Array.from(
      { length: 17 },
      (_, k) => `${9 + 4 * k}%{transform:translateX(${k % 2 ? 0.92 : -0.92}px)}`,
    ).join(""),
    12,
    5,
  );
  move(
    6,
    "12%{transform:translateY(-2px)}63%{transform:translateY(-2px)}75%{transform:translateY(.5px)}",
  );
}
