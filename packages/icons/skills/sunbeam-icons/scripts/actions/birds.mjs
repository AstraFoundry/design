import { score } from "./score.mjs";

{
  const { move } = score("bed-single", 1700);
  move(
    1,
    "18%{transform:scale(1.17,.5)}44%{transform:scale(.88,1.32)}66%{transform:scale(1.09,.72)}",
    12,
    11,
  );
  move(
    2,
    "23%{transform:scaleY(.84)}48%{transform:scaleY(1.07)}77%{transform:scaleY(.94)}",
    12,
    13,
  );
}
{
  const { move } = score("bee", 1550);
  for (const dir of [-1, 1]) {
    const beats = [0, 16, 28, 38, 47, 56, 67, 81, 100];
    move(
      dir < 0 ? 3 : 4,
      beats
        .map(
          (t, i) =>
            `${t}%{transform:rotate(${dir * (i % 2 ? 37 : i === 0 || i === 8 ? 0 : -4)}deg) scaleX(${i % 2 ? 0.78 : 1})}`,
        )
        .join(""),
      12 + dir * 2,
      11,
    );
  }
  move(
    [1, 2],
    "19%{transform:translateX(1px)}46%{transform:translateX(-1.4px)}68%{transform:translateX(.8px)}",
  );
}
{
  const { dot } = score("beehive", 1950);
  dot(
    8,
    13,
    0.9,
    "0%{opacity:0}12%{opacity:1;transform:translateY(-1px)}30%{transform:translate(-2px,-4.7px)}52%{transform:translate(1.76px,-4.8px)}73%{transform:translate(.23px,-.7px);opacity:1}86%{opacity:0}",
  );
}
{
  const { move, dot } = score("beer", 1820);
  move(
    2,
    "18%{transform:scaleY(.56)}45%{transform:scaleY(1.22)}69%{transform:scaleY(.88)}",
    10,
    9,
  );
  for (const [x, t] of [
    [7, 1],
    [11.8, 14],
    [9.4, 36],
    [6.6, 49],
    [12, 57],
  ]) {
    dot(
      x,
      17.8,
      0.93,
      `${t}%{opacity:0;transform:scale(.28)}${t + 8}%{opacity:1}${t + 23}%{transform:translate(-.51px,-3.4px)}${t + 37}%{opacity:0;transform:translate(.44px,-7.45px) scale(1.26)}`,
    );
  }
}
{
  const { move } = score("bell-ring", 1440);
  move(
    [3, 4],
    "13%{transform:rotate(-9deg)}31%{transform:rotate(8deg)}46%{transform:rotate(-7deg)}61%{transform:rotate(6deg)}75%{transform:rotate(-3deg)}89%{transform:rotate(1.5deg)}",
    12,
    9,
  );
  move(
    5,
    "17%{transform:translateX(2.84px)}35%{transform:translateX(-2.65px)}50%{transform:translateX(2.15px)}66%{transform:translateX(-1.47px)}81%{transform:translateX(.69px)}",
  );
  for (let i = 1; i <= 2; i++) {
    const t = 15 * (i - 1);
    move(
      i,
      `${t}%{opacity:1}${t + 7}%,${t + 38}%{transform:scale(.46);opacity:0}${t + 17}%,${t + 49}%{transform:scale(1.21);opacity:1}${t + 28}%,${t + 62}%{transform:scale(.98);opacity:.36}`,
    );
  }
}
{
  const { move } = score("bench", 1540);
  // Keep the legs planted and compress the seat around their contact edge.
  move(
    1,
    "24%,47%{transform:scaleY(.66)}62%{transform:scaleY(1.14)}81%{transform:scaleY(.93)}",
    8,
    11,
  );
  move(
    2,
    "28%,51%{transform:scaleY(.61)}66%{transform:scaleY(1.18)}82%{transform:scaleY(.95)}",
    8,
    6,
  );
  move(
    4,
    "24%,47%{transform:scaleY(1.44)}62%{transform:scaleY(.87)}81%{transform:scaleY(1.11)}",
    8,
    6,
  );
}
{
  const { ink } = score("bicycle", 1850);
  // The wheels roll at the same angular velocity. The crank travels half
  // as far. No movement of the frame or animation on the circular rims.
  for (const x of [5.5, 18.5])
    ink(
      `M${x - 3.3} 15.5h6.6`,
      "0%{opacity:0;transform:rotate(-18deg)}13%,76%{opacity:.77}94%{opacity:0;transform:rotate(702deg)}",
      x,
      15.5,
      1.3,
    );
  ink(
    "M10.3 15.5H13.7",
    "0%{opacity:0}14%,80%{opacity:1}94%{opacity:0;transform:rotate(360deg)}",
    12,
    15.5,
    1.65,
  );
  ink(
    "M2 21H5M13 21H16",
    "10%{opacity:0;transform:translateX(5px)}42%{opacity:.7}67%{opacity:0;transform:translateX(-1.66px)}",
    12,
    21,
    1.5,
  );
}
{
  const { move, ink } = score("binary", 1870);
  for (const [i, x, y, t] of [
    [1, 6, 6.5, 8],
    [2, 18, 6.5, 0],
    [3, 6, 17.5, 24],
    [4, 18, 17.5, 16],
  ]) {
    // Change bits only while the previous glyph is edge on.
    move(
      i,
      `${t}%{transform:none}${t + 12}%,${t + 48}%{transform:scaleX(0)}${t + 63}%{transform:scaleX(1.1)}${t + 74}%{transform:none}`,
      x,
      y,
    );
    const bit =
      i === 1 || i === 4
        ? `M${x - 2} ${y - 2.4}l2 -1.1v7m-2 0h4`
        : `M${x - 2} ${y - 1.5}a2 2 0 0 1 4 0v3a2 2 0 0 1 -4 0Z`;
    ink(
      bit,
      `${t + 12}%,${t + 48}%{opacity:0;transform:scaleX(0)}${t + 22}%,${t + 38}%{opacity:1;transform:scaleX(1)}`,
      x,
      y,
      2,
    );
  }
}
{
  const { move, ink } = score("binder", 1650);
  move(2, "19%,48%{transform:translateX(-1.25px)}67%{transform:translateX(.25px)}");
  move(
    3,
    "21%,39%{transform:translateX(-1.08px) scaleX(.46);opacity:.37}59%{transform:scaleX(1.17)}",
    9,
    8,
  );
  ink(
    "M8.9 11H10.6",
    "24%,92%{opacity:0;transform:scaleX(.15)}52%,69%{opacity:1;transform:scaleX(1)}",
    9,
    11,
    1.16,
  );
}
{
  const { dot, ink } = score("binoculars", 1810);
  for (const x of [6, 18]) {
    dot(
      x,
      15.5,
      1.37,
      "0%{opacity:0}19%{opacity:1;transform:translate(-1.07px,.68px)}42%,53%{transform:translate(1.2px,-.9px)}67%{transform:scale(1.36)}78%{transform:scale(.83);opacity:1}94%{opacity:0}",
    );
    ink(
      `M${x - 2} 9H${x + 2}`,
      "49%,82%{opacity:0;transform:scaleX(.48)}62%{opacity:.87;transform:translateY(-2px) scaleX(1)}",
      x,
      9,
      1.42,
    );
  }
}
{
  const { move, ink } = score("bird", 1810);
  move(1, "18%,38%,72%{transform:scaleY(.13)}26%,53%,85%{transform:none}");
  move(3, "12%,35%,56%{transform:scaleY(1.46)}23%,47%,68%{transform:scaleY(.52)}", 18, 7);
  ink(
    "M9 13Q11 14 13 11",
    "12%,81%{opacity:0;transform:rotate(9deg)}28%,54%{opacity:1;transform:rotate(-25deg)}42%,69%{opacity:1;transform:rotate(13deg)}",
    12,
    12,
    1.49,
  );
}
{
  const { move, dot } = score("bird-cage", 1640);
  move(
    2,
    "19%{transform:scaleX(.84)}42%,63%{transform:scaleX(1.83)}82%{transform:scaleX(.89)}",
    8,
    10,
  );
  dot(
    8,
    11.75,
    0.97,
    "16%{opacity:0;transform:scale(.12)}38%{opacity:1;transform:translateY(-1.23px)}53%{transform:translateY(-.15px)}73%{opacity:0;transform:translateY(-3.7px) scale(.43)}",
  );
}
{
  const { move, ink } = score("birdhouse", 1590);
  move(
    2,
    "18%{transform:scale(.76)}38%,59%{transform:scale(1.32)}78%{transform:scale(.91)}",
    12,
    10,
  );
  ink(
    "M10 15H14",
    "16%,87%{opacity:0;transform:scaleX(.12)}45%,65%{transform:scaleX(1.28);opacity:.9}",
    12,
    15,
    1.63,
  );
}
{
  const { move } = score("blend", 1630);
  // Merge the two outlines, then separate along the other diagonal.
  for (let i = 0; i < 2; i++) {
    const dx = i ? 3.5 : -3.5;
    move(
      i + 1,
      `22%,29%{transform:translate(${-dx}px,${-dx}px)}52%{transform:translate(${-dx * 2}px,0)}78%{transform:translate(${-dx}px,${-dx}px)}`,
    );
  }
}
{
  const { move } = score("blocks", 1600);
  move(
    3,
    "16%{transform:translate(1px,-.7px) rotate(8deg)}44%{transform:translate(-6px,6px) rotate(-90deg)}59%{transform:translate(-6px,5.28px) rotate(-90deg)}71%{transform:translate(-6px,6px) rotate(-90deg)}",
    18,
    6,
  );
  move(1, "39%{opacity:1}49%{opacity:.28}66%{opacity:1}");
}
{
  const { move, dot } = score("blood-bag", 1740);
  move(
    1,
    "19%{transform:translateY(-.92px) scale(.8)}39%{transform:translateY(1.17px) scale(1.08)}54%{transform:translateY(1.85px) scale(.24);opacity:.15}78%{transform:scale(1.12)}",
  );
  dot(
    12,
    17,
    1.51,
    "36%{opacity:0;transform:scale(.4)}52%{opacity:1}75%{transform:translateY(4.15px);opacity:1}87%{transform:translateY(5px) scale(.19);opacity:0}",
  );
}
{
  const { move } = score("blood-pressure", 1920);
  move(
    4,
    "13%,42%{transform:scale(.61,.81)}23%,57%{transform:scale(1.15)}78%{transform:none}",
    17.75,
    20,
  );
  move(
    1,
    "14%{transform:rotate(-102deg)}29%{transform:rotate(9deg)}42%{transform:rotate(-13deg)}57%{transform:rotate(61deg)}78%{transform:rotate(-11deg)}89%{transform:rotate(6deg)}",
    10,
    10,
  );
}
