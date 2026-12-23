import { pose, score, trace } from "./score.mjs";
{
  const { carry, move } = score("skull", 2710);
  carry(
    "14%{transform:translateY(1.64px) rotate(-9deg) scale(.87)}34%{transform:translateY(-1.61px) rotate(11deg) scale(.94)}54%{transform:rotate(-7deg) scale(1.06,.89)}73%{transform:rotate(4deg)}",
    12,
    12,
  );
  for (const j of [4, 5])
    move(
      j,
      `14%{transform:translateX(-1px) scale(.71)}31%{transform:translateX(.68px) scale(1.19)}48%{transform:scale(1,.14)}59%{transform:scale(1.18)}72%{transform:scale(1,${j === 5 ? 0.19 : 1})}83%{transform:scale(.94)}`,
    );
  for (const i of [2, 3])
    move(
      i,
      "14%{transform:scaleY(.54)}33%{transform:scaleY(1.36)}49%{transform:scaleY(.73)}62%{transform:scaleY(1.18)}76%{transform:scaleY(.83)}",
      i === 2 ? 10 : 14,
      20,
    );
}
{
  const { carry, ink } = score("slice", 2720);
  carry(
    "16%{transform:translate(.71px,-2.87px) rotate(-17deg) scale(.71)}31%{transform:translate(-.51px,.54px) rotate(-4deg) scale(.87)}47%{transform:translate(1.36px,-1.81px) rotate(-21deg) scale(.76)}61%{transform:translate(-1.23px,.86px) rotate(7deg) scale(.89)}78%{transform:rotate(-6deg) scale(.86)}",
    12,
    12,
  );
  ink(
    "M3 22H19",
    "19%{opacity:0;transform:scaleX(.12)}32%{opacity:.72;transform:scaleX(.94)}48%{opacity:.31;transform:scaleX(.68)}62%{opacity:.86;transform:scaleX(1.16)}77%{opacity:0;transform:scaleX(.34)}",
    12,
    22,
    1.42,
  );
}
{
  const { ink } = pose(
    "smart-home",
    2790,
    [
      [0, 1.333],
      [16, -0.87],
      [31, -1.61],
      [52, 1.91],
      [69, -1.38],
      [81, 0.33],
      [100, 1.333],
    ],
    (a) => [`M16 15c-2.21 ${a} -5.792 ${a} -8 0`],
    [2],
  );
  for (const [j, x] of [9, 15].entries())
    ink(
      `M${x} 10.5v.76`,
      `13%{opacity:0;transform:scaleY(.14)}25%{opacity:1;transform:scaleY(1)}43%{transform:translateX(.54px)}57%{transform:scaleY(${j ? 0.07 : 1})}69%{opacity:1;transform:scaleY(.9)}83%{opacity:0;transform:scaleY(.21)}`,
      x,
      11,
      1.93,
    );
}
for (const no of [false, true]) {
  const { move } = pose(
    no ? "smoking-no" : "smoking",
    2820,
    [
      [0, 16, 5, 18],
      [17, 20, 3.73, 17],
      [35, 15, 3.11, 18.91],
      [51, 18, 5.41, 16.93],
      [69, 15.51, 3.48, 19.33],
      [86, 17, 4.67, 17.39],
      [100, 16, 5, 18],
    ],
    (x, y, c) => [
      `M${x} ${y}v.5C${x} ${y + 1.6} ${c - 1.1} 7.5 ${c} 7.5C${c + 1.1} 7.5 20 8.4 20 9.5V10`,
    ],
    [no ? 2 : 3],
  );
  if (no) trace(move, 3, 27, 47);
}
{
  const { move, carry } = score("sock", 2820);
  carry(
    "13%{transform:translateY(-.84px) rotate(-14deg) scale(.81)}33%{transform:translateY(1.13px) rotate(19deg) scale(.89)}52%{transform:translateY(-.83px) rotate(-12deg) scale(.93)}71%{transform:rotate(7deg) scale(.96)}",
    9,
    6,
  );
  move(
    [1, 2],
    "16%{transform:scale(1.11,.8)}34%{transform:scale(.83,1.06)}49%{transform:scale(1.06,.84)}63%{transform:scale(.94,1.02)}78%{transform:scale(1,.93)}",
    9,
    12,
  );
}
