import { family } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { score, drawSlash } from "./score.mjs";
import { destination } from "./destinations.mjs";

family("mic", "sparkle x");
{
  const { carry, ink } = family("mic-vocal", "off");
  carry(
    "12%{transform:translate(-.73px,.84px) rotate(-16deg) scale(.92)}31%{transform:translate(-1.61px,1.38px) rotate(19deg) scale(.76)}53%{transform:translate(-.81px,.92px) rotate(-6deg) scale(.84)}72%{transform:rotate(9deg) scale(.95)}",
    8,
    8,
  );
  for (const [i, d] of [
    "M9.64 1.59L9.1 3.19",
    "M13.84 2.63L12.51 3.85",
    "M14.55 6.43L13.14 6.56",
  ].entries()) {
    const t = 5 * i;
    ink(
      d,
      `${18 + t}%,${49 + t}%{opacity:0;transform:scale(.26)}${28 + t}%,${38 + t}%{opacity:1;transform:none}`,
      undefined,
      undefined,
      1.04,
    );
  }
}
// Foreshorten the door about its left hinge. The interior plate
// comes into view only after the handle has cleared its leading edge.
{
  const { move, ink } = family("microwave", "check clock", {
    drawing:
      '<path d="M7.17 12.81H3.64Q1.58 12.81 1.58 10.75V5.24Q1.58 3.18 3.64 3.18H12.36Q14.42 3.18 14.42 5.24V7.19"/><path d="M7.22 3.18V12.81"/><path d="M4.61 6.74V9.25"/><path d="M11.78 5.66h.08" stroke-width="1.55"/>',
  });
  move(
    [2, 3],
    "13%{transform:scaleX(.96)}34%,57%{transform:scaleX(.64)}73%{transform:scaleX(1.01)}82%{transform:scaleX(.93)}",
    1.58,
    8,
  );
  move(4, "14%,61%{transform:scale(.57)}27%,77%{transform:scale(1.12)}");
  ink(
    "M7.31 6.21H9.49",
    "31%,63%{opacity:0;transform:scaleX(.13)}41%,55%{opacity:1;transform:none}",
    7.31,
    6.21,
  );
}
hinged(
  "milk",
  "check plus",
  [
    [0, 0],
    [16, -0.87],
    [31, 1.16],
    [45, -0.63],
    [58, 0.88],
    [72, -0.41],
    [86, 0.21],
    [100, 0],
  ],
  (a) => [
    "M7.29 14.28H4.32Q2.53 14.28 2.53 12.49V5.91L5.27 1.72H9.61L12.35 5.91V7.17M2.53 5.91H12.35M5.27 1.72L8.01 5.91",
    `M2.53 ${9.93 + a}Q4.79 ${9.93 - a * 1.57} 7.59 ${9.93 - a * 0.46}`,
  ],
);
{
  const { move } = family("mitten", "check heart plus", {
    drawing:
      '<path d="M7.29 13.88H4.76V10.82H7.34M4.76 10.82Q2.48 8.83 2.48 6.87V5.62Q2.48 1.49 6.08 1.49Q9.68 1.49 9.68 5.62V6.18L11.22 4.64Q12.27 3.59 13.31 4.63Q14.35 5.67 13.31 6.71L12.74 7.28"/>',
  });
  move(
    1,
    "14%{transform:rotate(9deg) scale(.92)}29%{transform:rotate(-16deg) scale(.78)}43%{transform:rotate(19deg) scale(.74)}57%{transform:rotate(-14deg) scale(.82)}74%{transform:rotate(9deg) scale(.91)}",
    6.08,
    10.82,
  );
}
{
  const { move } = family("modem", "alert check off x", {
    drawing: (_, mark) =>
      `<path d="M7.18 14.13H4.17A2.52 2.52 0 0 1 4.17 9.09H${mark === "off" ? "11.83A2.52 2.52 0 0 1 11.83 14.13H7.18" : "7.67"}"/><path d="M4.72 11.61h.08"/><path d="M4.49 6.64V1.94M2.3 4.13L4.49 1.94L6.68 4.13"/><path d="M11.51 1.94V6.64M9.32 4.45L11.51 6.64L13.7 4.45"/>`,
  });
  move(2, "14%,47%,77%{transform:scale(.53)}31%,61%{transform:scale(1.36)}");
  for (const dir of [-1, 1])
    move(
      dir === -1 ? 3 : 4,
      `16%,51%{transform:translateY(${-dir * 1.11}px) scale(.63)}31%,68%{transform:translateY(${dir * 0.86}px) scale(.81)}`,
    );
}
{
  const { carry } = family("molecule", "sparkle", {
    drawing:
      '<circle cx="5.85" cy="6.32" r="1.39"/><path d="M5.85 4.93V3.14M4.646 7.015L3.096 7.91M7.054 7.015L8.604 7.91"/><circle cx="5.85" cy="2.14" r="1"/><circle cx="2.23" cy="8.41" r="1"/><circle cx="9.47" cy="8.41" r="1"/>',
  });
  carry(
    "12%{transform:rotate(-14deg) scale(.83)}32%{transform:rotate(81deg) scale(.71)}45%{transform:rotate(125deg) scale(.8)}58%{transform:rotate(109deg) scale(.79)}80%{transform:rotate(247deg) scale(.73)}100%{transform:rotate(240deg)}",
    5.85,
    6.32,
  );
}
for (const mark of ["edit", "heart", "minus", "plus"]) {
  const { move, ink } = score("moneybag-" + mark, 2440);
  move(
    1,
    "17%{transform:scale(.62,1.13)}32%{transform:scale(1.25,.68)}53%{transform:scale(.78,1.12)}73%{transform:scale(1.06,.89)}",
    12,
    8,
  );
  ink(
    "M7.74 15.62a1.87 1.87 0 1 1 3.74 0a1.87 1.87 0 1 1 -3.74 0",
    "11%,76%{opacity:0;transform:scale(.32)}28%{opacity:1;transform:translateY(-1.38px) scaleX(.61)}46%{opacity:1;transform:scale(1.09)}61%{opacity:1;transform:translateY(-.61px) scaleX(.47)}",
    9.61,
    15.62,
    1.63,
  );
  if (mark === "edit")
    move(
      3,
      "18%,53%{transform:translate(.24px,-1.18px) rotate(18deg) scale(.84)}34%,74%{transform:translate(-.56px,.23px) rotate(-13deg) scale(.81)}",
      18,
      19,
    );
  else destination(move, mark, 3);
}
{
  const { ink } = family(
    "monitor",
    "alert check cog down info lock off pause plus search sparkle sync up x",
    {
      drawing: (_, mark) =>
        `<path d="M7.22 11.14H4.2Q1.62 11.14 1.62 8.56V4.53Q1.62 1.95 4.2 1.95H11.8Q14.38 1.95 14.38 4.53V7.14${mark === "off" ? "V8.56Q14.38 11.14 11.8 11.14H7.22" : ""}M6.21 11.14V14.01M3.56 14.01H7.22"/>`,
    },
  );
  // Raster sweep and a fresh pair of text rows on the display.
  ink(
    "M4.32 4.59V8.51",
    "7%{opacity:0;transform:scaleY(.14)}19%{opacity:1;transform:none}36%{opacity:1;transform:translate(6.88px,-.79px) scaleY(.53)}42%{opacity:0;transform:translate(7px,-.79px) scaleY(.21)}",
  );
  ink(
    "M4.3 5.13H10.74",
    "23%,82%{opacity:0;transform:scaleX(.12)}41%,69%{opacity:1;transform:none}",
    4.3,
    5.13,
    1.07,
  );
  ink(
    "M4.3 7.94H7.21",
    "40%,77%{opacity:0;transform:scaleX(.13)}51%,65%{opacity:1;transform:none}",
    4.3,
    7.94,
    1.07,
  );
}
{
  const { move, ink } = family("monorail", "check clock", {
    drawing:
      '<path d="M7.21 10.47H3.34Q1.69 10.47 1.69 8.82V4.37Q1.69 2.72 3.34 2.72H7.24Q10.89 2.72 14.03 7.22M5.13 10.47V13.72M1.5 13.72H7.22"/><path d="M4.55 6.36H10.44"/>',
  });
  move(
    2,
    "18%,55%{transform:translateX(1.12px) scaleX(.58)}36%,73%{transform:translateX(-1.48px) scaleX(.71)}",
  );
  for (const t of [0, 34])
    ink(
      "M4.38 8.57h.19",
      `${8 + t}%{opacity:0;transform:translateX(2.38px)}${16 + t}%{opacity:1;transform:translateX(1.85px)}${33 + t}%{opacity:1;transform:translateX(-.89px)}${41 + t}%{opacity:0;transform:translateX(-1.46px)}`,
      undefined,
      undefined,
      0.86,
    );
}
{
  const { move, ink } = family("moon", "clock", {
    drawing: '<path d="M7.23 14.18A6.23 6.23 0 0 1 7.53 1.72Q5.67 7.22 11.97 7.22"/>',
  });
  move(
    1,
    "17%{transform:rotate(-13deg) scale(.86)}38%{transform:rotate(9deg) scale(.77)}57%{transform:rotate(-11deg) scale(.88)}78%{transform:rotate(6deg) scale(.91)}",
    7.35,
    7.71,
  );
  ink(
    "M12.87 2.03v2.42M11.66 3.24h2.42",
    "12%,48%,83%{opacity:0;transform:rotate(-54deg) scale(.27)}29%,65%{opacity:1;transform:rotate(90deg) scale(1.11)}",
    12.87,
    3.24,
    1.05,
  );
  const star = score("moon-star", 2500);
  star.move(
    1,
    "15%{transform:translate(-1.08px,1.12px) rotate(-26deg) scale(.64)}34%{transform:translate(-1.54px,.49px) rotate(75deg) scale(.69)}51%{transform:translate(-.49px,2.14px) rotate(152deg) scale(.51)}73%{transform:rotate(279deg) scale(1.11)}100%{transform:rotate(360deg)}",
    18.4,
    5.6,
  );
  star.move(
    2,
    "21%{transform:rotate(-16deg) scale(.91)}43%{transform:rotate(13deg) scale(.98)}62%{transform:rotate(-7deg) scale(.95)}",
    12,
    12,
  );
}
{
  const { move, ink } = family("motorcycle", "check clock", {
    drawing:
      '<circle cx="4.4" cy="10.89" r="2.86"/><path d="M4.4 10.89L8.03 7.26H11.85L10.54 2.64H8.32M11.85 7.26H14.26M2.14 5.76H6.53L8.03 7.26"/>',
  });
  move(
    2,
    "15%,53%{transform:rotate(-12deg) scale(.85)}34%,74%{transform:rotate(4deg)}",
    4.4,
    10.89,
  );
  ink(
    "M4.4 10.89V8.03",
    "9%{opacity:0;transform:rotate(-24deg)}21%{opacity:1;transform:rotate(53deg)}43%{opacity:1;transform:rotate(216deg)}64%{opacity:1;transform:rotate(427deg)}82%{opacity:0;transform:rotate(551deg)}",
    4.4,
    10.89,
    1.04,
  );
}
{
  const { move } = family("mouse", "check cog", {
    drawing:
      '<path d="M7.24 14.14Q2.48 14.14 2.48 9.38V6.62Q2.48 1.86 7.24 1.86Q12 1.86 12 6.62V7.19"/><path d="M7.24 4.64V6.87"/>',
  });
  move(
    2,
    "14%,48%{transform:translateY(3.33px) scaleY(.69)}31%,66%{transform:translateY(.33px) scaleY(.86)}78%{transform:translateY(1.39px)}",
  );
  const a = score("mouse-off", 2380);
  a.ink(
    "M12 5.93v3.14",
    "14%,64%{opacity:0;transform:scaleY(.41)}24%,48%{opacity:1;transform:translateY(6.79px)}37%,57%{opacity:1;transform:none}",
    12,
    7.5,
    2,
  );
  drawSlash(a, 2, 65, 25);
}
