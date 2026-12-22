import { score } from "./score.mjs";
{
  const { carry, ink } = score("guitar", 2030);
  carry(
    "13%{transform:rotate(-9deg) scale(.92)}32%{transform:rotate(7deg) scale(.89)}51%{transform:rotate(-6deg) scale(.95)}67%{transform:rotate(4deg) scale(.94)}83%{transform:rotate(-2deg) scale(.97)}",
    12,
    12,
  );
  for (const [i, t] of [
    [1, 9],
    [2, 29],
    [3, 49],
  ]) {
    ink(
      "M16.5 20.4Q19.9 19 20.36 15.64",
      `${t}%{transform:scale(.56);opacity:0}${t + 10}%{transform:none;opacity:1}${t + 29}%{transform:scale(1.27);opacity:0}`,
      12,
      12,
      1.9 - i * 0.16,
    );
  }
}
{
  const { move, dot } = score("gumball-machine", 2140, { separateStrokes: true });
  move(
    [3, 4, 5],
    "35%{transform:rotate(242deg)}57%{transform:rotate(360deg)}100%{transform:rotate(360deg)}",
    8,
    6.5,
  );
  dot(
    8,
    12.41,
    0.65,
    "49%{transform:scale(.21);opacity:0}62%{transform:none;opacity:1}76%{transform:translate(1.25px,2.53px)}89%{transform:translate(4.92px,2.53px);opacity:1}98%{transform:translate(6.41px,2.53px) scale(.21);opacity:0}",
  );
}
{
  const { move } = score("hair-clipper", 1700, { separateStrokes: true });
  const passes = Array.from(
    { length: 13 },
    (_, j) => `${19 + j * 5}%{transform:translateX(${j % 2 ? 0.79 : -0.79}px)}`,
  ).join("");
  move([1, 3, 4], "9%{transform:none}" + passes + "87%{transform:none}");
  move(5, "15%,78%{transform:translateY(-1.34px)}89%{transform:none}");
}
{
  const { carry, ink } = score("hair-dryer", 1870);
  carry("17%,73%{transform:translateX(-3.3px) scaleX(.84)}", 8, 9);
  for (const [y, t] of [
    [7, 13],
    [11, 23],
    [9, 35],
    [7, 50],
    [11, 58],
  ]) {
    ink(
      `M16 ${y}q1.42 -.8 3.33 0`,
      `${t}%{transform:scaleX(.1);opacity:0}${t + 8}%{transform:translateX(.72px);opacity:1}${t + 21}%{transform:translateX(3.29px);opacity:0}`,
      16,
      y,
      1.35,
    );
  }
}
{
  const { carry, ink } = score("hammer", 1710);
  carry(
    "18%{transform:rotate(-22deg) scale(.8)}35%{transform:rotate(24deg) scale(.79)}55%{transform:rotate(-12deg) scale(.86)}68%{transform:rotate(24deg) scale(.79)}78%{transform:rotate(7deg) scale(.91)}",
    2.116,
    21.884,
  );
  ink(
    "M14.1 21.3l-1.68 .69M19.55 21.13l1.4 1.01",
    "31%,63%{opacity:0;transform:scale(.7)}37%,70%{opacity:1;transform:none}48%,82%{opacity:0;transform:scale(1.23)}",
    17,
    20,
    1.53,
  );
}
{
  const { move } = score("hammock", 2240, { separateStrokes: true });
  move(
    3,
    [
      [0, 8, 10],
      [21, 4.5, 7.53],
      [38, 8, 12.9],
      [57, 11.45, 8],
      [72, 8, 11.6],
      [86, 6.45, 9.1],
      [100, 8, 10],
    ]
      .map(([t, x, y]) => `${t}%{d:path("M2 5Q${x} ${y} 14 5Q${x} ${y + 7} 2 5Z")}`)
      .join(""),
  );
}
{
  const { carry, ink } = score("hand", 1920);
  carry(
    "17%{transform:rotate(-21deg) scale(.81)}34%{transform:rotate(14deg) scale(.76)}53%{transform:rotate(-17deg) scale(.83)}68%{transform:rotate(11deg) scale(.81)}84%{transform:rotate(-5deg) scale(.92)}",
    12,
    21,
  );
  ink(
    "M4.4 8Q4.4 5 7.2 3.4",
    "25%,60%{opacity:0}36%,70%{opacity:1}48%,83%{opacity:0}",
    undefined,
    undefined,
    1.67,
  );
}
{
  const { move } = score("hand-coins", 2090);
  move(
    [1, 2],
    "23%{transform:translateY(.57px)}43%{transform:translateY(-.61px)}63%{transform:translateY(.59px)}",
  );
  move(
    4,
    "21%{transform:translate(2.4px,2.56px) scale(.76)}35%{transform:translate(3.3px,.19px) scale(.13,.71)}53%{transform:translate(.91px,-.34px) scale(.86)}",
  );
  move(
    3,
    "28%{transform:none}45%{transform:translate(-1px,-1.47px)}57%{transform:translate(-2.79px,.55px) scale(.16,.84)}73%{transform:translate(-.91px,-.57px) scale(.89)}",
  );
}
{
  const { move, mask } = score("hand-grab", 1850);
  const squeeze =
    "16%{transform:scale(.98,1.025)}39%,57%{transform:scale(.88,.71)}78%{transform:scale(1.01,1.02)}";
  move(2, squeeze, 12, 22);
  mask(1, 2);
  move(
    1,
    "16%{transform:scale(.98,1.025)}39%,57%{transform:translateY(2.755px) scale(.88,.46)}78%{transform:scale(1.01,1.02)}",
    12,
    12.5,
  );
}
{
  const { move, mask } = score("hand-tap", 1660);
  move(
    [1, 2],
    "17%{transform:scale(.87,.86)}31%{transform:scale(1.025,1.064)}49%{transform:scale(.97,.94)}69%{transform:none}",
    12,
    22,
  );
  mask("hand", 2);
  move(
    3,
    "14%{opacity:0;transform:translateY(2.34px) scale(.52)}31%{opacity:0;transform:translateY(1px) scale(.37)}45%{opacity:1;transform:none}68%{opacity:0;transform:scale(1.54,1.17)}73%{opacity:0;transform:scale(.7)}89%{opacity:1;transform:none}",
    10.5,
    6,
  );
}
{
  const { move, carry } = score("handbag", 2000);
  move(
    2,
    "19%{transform:scaleY(.49)}39%{transform:scaleY(1.07)}59%{transform:scaleY(.82)}81%{transform:none}",
    12,
    10,
  );
  carry(
    "19%{transform:translateY(.8px)}41%{transform:rotate(9deg) scale(.9)}61%{transform:rotate(-9deg) scale(.91)}81%{transform:rotate(4deg) scale(.97)}",
    12,
    7,
  );
}
{
  const { move } = score("hanger", 2140);
  move(
    2,
    "19%{transform:rotate(23deg)}41%{transform:rotate(-18deg)}61%{transform:rotate(11deg)}77%{transform:rotate(-6deg)}91%{transform:rotate(2deg)}",
    12,
    10.262,
  );
}
{
  const { move } = score("hard-drive", 1760);
  // The LED responds to each read, with a shorter second burst.
  move(
    1,
    "12%,46%,68%{transform:scale(.45);opacity:.41}21%,57%,75%{transform:scale(1.61);opacity:1}88%{transform:none}",
  );
  move(
    2,
    "0%,100%{stroke-dasharray:1 1;stroke-dashoffset:0}17%{stroke-dashoffset:1}39%{stroke-dashoffset:0}54%{stroke-dashoffset:-1}72%{stroke-dashoffset:0}81%{stroke-dashoffset:.52}",
  );
}
