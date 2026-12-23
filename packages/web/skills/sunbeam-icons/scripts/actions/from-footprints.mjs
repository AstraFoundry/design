import { score } from "./score.mjs";

{
  const { move } = score("footprints", 1820);
  // Each foot rolls from heel to toe before the other leaves the ground.
  for (const [part, t] of [
    [1, 0],
    [3, 8],
    [2, 36],
    [4, 44],
  ])
    move(
      part,
      `${t}%{transform:none;opacity:1}${t + 13}%{transform:translateY(-.8px) scale(.8);opacity:0}${t + 14}%{transform:translateY(3px) scale(.28);opacity:0}${t + 31}%{transform:scale(1.14);opacity:1}${t + 45}%{transform:none}`,
    );
}
{
  const { move, ink } = score("forklift", 2160);
  const lift =
    "12%{transform:none}43%{transform:translateY(-13.7px)}55%{transform:translateY(-13px)}80%{transform:translateY(-.1px)}86%{transform:translateY(-.67px)}94%{transform:none}";
  move(3, lift);
  ink(
    "M19 20.75V17.8H22V20.75Z",
    lift + "4%,93%{opacity:0}13%,83%{opacity:1}",
    undefined,
    undefined,
    1.46,
  );
}
{
  const { move, ink } = score("form", 2190);
  for (const [y, w, t] of [
    [5.5, 12, 5],
    [14.5, 7, 31],
  ])
    ink(
      `M6 ${y}h${w}`,
      `${t}%{transform:scaleX(0);opacity:0}${t + 6}%{transform:scaleX(.22);opacity:1}${t + 14}%{transform:scaleX(.57)}${t + 23}%,74%{transform:scaleX(1);opacity:1}91%{transform:scaleX(.03);opacity:0}`,
      6,
      y,
      1.64,
    );
  move(
    1,
    "51%{transform:none}66%{transform:scaleX(.56) translateY(.87px)}77%{transform:scaleX(1.13)}",
  );
}
{
  const { move } = score("forward", 1530);
  move(
    1,
    "0%,100%{stroke-dasharray:1.1 1.1;stroke-dashoffset:0}17%{opacity:0;stroke-dashoffset:-1.1}24%{opacity:1}57%{stroke-dashoffset:0}",
  );
  move(
    2,
    "11%{transform:translateX(-3px);opacity:0}34%{transform:translateX(-8px) scale(.57);opacity:0}57%{transform:none;opacity:1}72%{transform:scale(.81,1.17)}87%{transform:scale(1.08,.93)}",
    21,
    9,
  );
}
{
  const { move } = score("frame", 1940, { separateStrokes: true });
  for (const sign of [-1, 1]) {
    move(
      sign === 1 ? 2 : 1,
      `24%,36%{transform:translateY(${sign * 2}px)}63%,73%{transform:translateY(${-sign * 2.46}px)}`,
    );
    move(
      sign === 1 ? 4 : 3,
      `21%,36%{transform:translateX(${-sign * 2.46}px)}59%,73%{transform:translateX(${sign * 2}px)}`,
    );
  }
}
{
  const { move, ink } = score("fridge", 2120, { separateStrokes: true });
  // A door turns around its right hinge, revealing a shelf behind it.
  for (const [i, t, y] of [
    [2, 0, 6.8],
    [3, 38, 16.3],
  ]) {
    move(
      i,
      `${t}%{transform:none}${t + 18}%,${t + 26}%{transform:translateX(7px)}${t + 44}%{transform:translateX(-.37px)}${t + 52}%{transform:none}`,
    );
    ink(
      `M7 ${y}h4.2`,
      `${t + 7}%{opacity:0;transform:scaleX(.05)}${t + 18}%,${t + 26}%{opacity:1;transform:none}${t + 37}%{opacity:0;transform:scaleX(.05)}`,
      7,
      y,
      1.8,
    );
  }
}
{
  const { move } = score("fries", 1870, { separateStrokes: true });
  for (const [i, x, y, h, lean, t] of [
    [2, 4.5, 7.51, 3, -0.5, 2],
    [3, 7.2, 7.97, 1.8, 0, 14],
    [4, 10.7, 7.71, 2.8, 0.3, 26],
  ]) {
    const stick = (top, dx) => `d:path("M${x} ${top === h ? 7 : y}L${x + dx} ${top}")`;
    move(
      i,
      `0%,${t}%,100%{${stick(h, lean)}}${t + 18}%{${stick(6.5, 0)}}${t + 36}%{${stick(1.39, lean * 3 - 0.3)}}${t + 49}%{${stick(h + 0.67, lean * 0.6)}}${t + 63}%{${stick(h, lean)}}`,
    );
  }
  move(
    5,
    "26%{transform:scaleX(1.85)}56%{transform:scaleX(.46)}77%{transform:scaleX(1.27)}",
  );
}
{
  const { carry, ink } = score("frisbee", 1910);
  carry(
    "18%{transform:translate(-1.37px,1.69px) rotate(-12deg) scale(.78)}49%{transform:translate(.5px,-3.41px) rotate(27deg) scale(.64)}71%{transform:translate(2.23px,-1.18px) rotate(46deg) scale(.55)}89%{transform:rotate(-9deg) scale(.92)}",
    8,
    8,
  );
  ink(
    "M5 13.9h6",
    "19%{transform:translateX(-1.37px);opacity:.75}49%{transform:translateX(.5px) scaleX(.38);opacity:.24}71%{transform:translateX(2.23px) scaleX(.64);opacity:.52}",
  );
}
{
  const { move } = score("frown", 1780);
  move(
    1,
    "16%{transform:scaleY(.12)}29%{transform:translateY(.68px)}51%,64%{transform:translateY(1.31px) scaleY(.78)}78%{transform:scaleY(.14)}87%{transform:none}",
  );
  move(
    2,
    '0%,100%{d:path("M8.4 16.25A4.361 4.361 0 0 1 15.6 16.25")}17%{d:path("M8 15.5A18 18 0 0 1 16 15.5")}45%,63%{d:path("M8.8 17.97A3.21 3.21 0 0 1 15.2 17.97")}81%{d:path("M8.21 16A5 5 0 0 1 15.79 16")}',
  );
}
{
  const { move, carry } = score("frying-pan", 1650);
  carry(
    "17%{transform:translateY(1.22px) rotate(6deg)}33%{transform:translateY(-1.94px) rotate(-6deg)}56%{transform:none}72%{transform:translateY(1px)}",
    10,
    13,
  );
  move(
    1,
    "23%{transform:translateY(1.8px)}43%{transform:translateY(-3.18px) scaleY(.16)}51%{transform:translateY(-3.52px) scaleY(-.78)}61%{transform:translateY(-2.7px) scaleY(-.12)}71%{transform:translateY(1.5px) scaleY(1.17)}82%{transform:translateY(-.64px)}",
  );
}
{
  const { move } = score("fuel", 2050);
  move(
    3,
    '0%,100%{d:path("M15 16H19A2 2 0 0 0 21 14V8L19 6")}19%{d:path("M15 16H19A2 2 0 0 0 21 14V11L18 10")}43%,57%{d:path("M15 16H19.7A2 2 0 0 0 21.7 14V4L18 2.7")}81%{d:path("M15 16H19A2 2 0 0 0 21 14V9L18 7")}',
  );
  move(
    1,
    "14%{transform:none}29%{transform:translateY(9px)}65%{transform:translateY(-1px)}80%{transform:translateY(.61px)}",
  );
}
{
  const { move } = score("fullscreen", 1670);
  for (const [i, x, y] of [
    [1, 1, 1],
    [2, -1, 1],
    [3, -1, -1],
    [4, 1, -1],
  ])
    move(
      i,
      `16%{transform:translate(${x * 1.42}px,${y * 1.42}px)}42%,58%{transform:translate(${-x * 1.52}px,${-y * 1.52}px)}79%{transform:translate(${x * 0.55}px,${y * 0.55}px)}`,
    );
  move(
    5,
    "17%{transform:scale(.72);stroke-width:2.5}44%,56%{transform:scale(1.52,1.44);stroke-width:1.42}77%{transform:scale(.91)}",
  );
}
{
  const { move, dot } = score("funnel", 1960);
  for (const [x, t] of [
    [7, 0],
    [16, 16],
    [11, 35],
  ])
    dot(
      x,
      1.5,
      1.14,
      `${t}%{opacity:0}${t + 8}%{opacity:1;transform:translateY(.6px)}${t + 25}%{transform:translate(${12 - x}px,6px)}${t + 40}%{opacity:1;transform:translate(${12 - x}px,11px) scale(.77)}${t + 53}%{opacity:0;transform:translate(${12 - x}px,18px) scale(.34)}`,
    );
  move(
    1,
    "16%{transform:scaleY(.89)}37%{transform:scaleY(1.05)}56%{transform:scaleY(.9)}75%{transform:scaleY(1.04)}",
    12,
    22,
  );
}
