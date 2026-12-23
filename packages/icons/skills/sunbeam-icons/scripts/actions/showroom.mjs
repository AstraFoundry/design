import { family } from "./badges.mjs";
import { score, trace } from "./score.mjs";

{
  const { move } = family("cash-register", "check clock cog plus x", {
    drawing:
      '<path d="M7.16 14H4.2Q1.94 14 1.94 11.74V8.75Q1.94 6.49 4.2 6.49H11.8Q13.91 6.49 13.91 8.43"/><path d="M4.59 6.49V3.66Q4.59 2.47 5.78 2.47H10.22Q11.41 2.47 11.41 3.66V6.49"/><path d="M4.49 9.04H4.61"/><path d="M7.21 9.04H7.33"/><path d="M4.49 11.57H4.61"/><path d="M7.21 11.57H7.33"/>',
  });
  // Feed the receipt from the slot without changing the line weight.
  const feed = [
    [0, 2.47],
    [12, 4.18],
    [29, 2.72],
    [41, 3.24],
    [59, 1.21],
    [76, 1.21],
    [90, 2.76],
    [100, 2.47],
  ];
  move(
    2,
    feed
      .map(
        ([t, y]) =>
          `${t}%{d:path("M4.59 6.49V${y + 1.19}Q4.59 ${y} 5.78 ${y}H10.22Q11.41 ${y} 11.41 ${y + 1.19}V6.49")}`,
      )
      .join(""),
  );
  for (const [i, t] of [
    [3, 0],
    [6, 13],
    [4, 24],
    [5, 37],
  ])
    move(
      i,
      `${t + 7}%{transform:scale(1)}${t + 14}%{transform:scale(.34)}${t + 24}%{transform:scale(1.32)}${t + 36}%{transform:scale(1)}`,
    );
}
{
  const { move, ink } = family("cassette-player", "heart", {
    drawing:
      '<path d="M7.22 13.38H4.26Q1.56 13.38 1.56 10.68V5.32Q1.56 2.18 4.26 2.18H11.74Q14.44 2.18 14.44 5.32V7.33M3.85 13.38L4.87 11.16H7.42"/><circle cx="5.11" cy="6.23" r="1.37"/><circle cx="9.92" cy="6.23" r="1.18"/>',
  });
  for (const [i, x, s] of [
    [2, 5.11, 1],
    [3, 9.92, -1],
  ]) {
    move(
      i,
      `17%{transform:scale(${1 + s * 0.13})}53%{transform:scale(${1 - s * 0.17})}75%{transform:scale(${1 - s * 0.11})}`,
      x,
      6.23,
    );
    ink(
      `M${x} 6.23v-1.13`,
      `0%{opacity:0}15%{opacity:1;transform:rotate(-26deg)}52%{opacity:1;transform:rotate(${s > 0 ? 396 : 551}deg)}75%{opacity:1;transform:rotate(179deg)}93%,100%{opacity:0;transform:rotate(0deg)}`,
      x,
      6.23,
      0.78,
    );
  }
}
{
  const { move } = family("cast", "alert check off x");
  move(
    1,
    "13%{transform:scale(.44)}26%{transform:scale(1.22)}41%{transform:scale(.62)}56%{transform:scale(1.1)}72%{transform:scale(.74)}",
  );
  for (const [i, d] of [
    [2, 0],
    [3, 11],
  ])
    move(
      i,
      `0%,100%{stroke-dasharray:1.3 1.3;stroke-dashoffset:0}${12 + d}%{stroke-dashoffset:1.38}${29 + d}%{stroke-dashoffset:0}${46 + d}%{stroke-dashoffset:1.38}${65 + d}%{stroke-dashoffset:0}`,
    );
}
{
  const { move, carry } = family("cat", "heart", {
    drawing:
      '<path d="M7.27 13.06Q1.89 13.06 1.89 8.14V3.34Q1.89 1.38 3.5 2.61L5.76 4.51H9.69L12.04 2.61Q13.65 1.38 13.65 3.34V7.48"/><circle cx="4.85" cy="7.73" r=".89" fill="currentColor" stroke="none"/><circle cx="8.61" cy="7.73" r=".89" fill="currentColor" stroke="none"/><path d="M6.53 10.12H6.92" stroke-width="1.06"/>',
  });
  carry(
    "15%{transform:translate(-.34px,.37px) rotate(-6deg)}33%{transform:translate(.46px,-.34px) rotate(6deg)}53%{transform:translateY(.42px) rotate(4deg)}72%{transform:translate(-.43px,-.32px) rotate(-6deg)}",
    7.7,
    7.6,
  );
  for (const [i, d] of [
    [2, 0],
    [3, 3],
  ])
    move(
      i,
      `13%{transform:translateX(-.38px)}29%{transform:translateX(.48px)}${37 + d}%{transform:translateX(.41px) scale(1.12,.18)}${44 + d}%{transform:translateX(.25px) scale(1.04)}55%{transform:scale(1.13,.19)}64%{transform:translateX(-.31px)}78%{transform:translateX(-.23px)}`,
    );
}
{
  const { move } = family("cat-tree", "heart", {
    drawing:
      '<path d="M1.66 14H7.41M5.87 14V2.33M1.65 2.33H9.25"/><path d="M2.47 2.33V6.86"/><circle cx="2.47" cy="7.82" r=".96" fill="currentColor" stroke="none"/><path d="M8.29 9.18V6.49Q8.29 5.19 9.59 5.19H12.74Q14.04 5.19 14.04 6.49V7.31M5.87 9.18H8.29"/><path d="M11.05 7.36h.04"/>',
  });
  move(
    [2, 3],
    "12%{transform:rotate(10deg)}32%{transform:rotate(-13deg)}49%{transform:rotate(9deg)}66%{transform:rotate(-10deg)}81%{transform:rotate(7deg)}",
    2.47,
    2.33,
  );
  move(
    5,
    "13%{transform:scale(.39)}26%{transform:scale(1.14)}44%{transform:scale(.45)}64%{transform:scale(1.07)}",
  );
}
for (const op of ["plus", "minus"]) {
  const { move } = score("category-" + op, 2560, { separateStrokes: true });
  for (const [i, t] of [
    [1, 0],
    [2, 11],
    [3, 22],
  ])
    move(
      i,
      `${t + 11}%{transform:rotate(-14deg) scale(.68)}${t + 31}%{transform:rotate(52deg) scale(.71)}${t + 49}%{transform:rotate(97deg) scale(.96)}${t + 65}%,100%{transform:rotate(90deg)}`,
    );
  trace(move, 4, 35, 19);
  if (op === "plus") trace(move, 5, 55, 18);
}
{
  const { move, mask } = family("cctv", "off");
  move(
    [1, 2],
    "13%{transform:rotate(8deg)}31%,36%{transform:rotate(-18deg)}55%,61%{transform:rotate(32deg)}79%{transform:rotate(-8deg)}",
    12,
    10.36,
  );
  mask(1, 2);
}
{
  const { ink, dot } = family("cd-player", "check heart x", {
    drawing:
      '<path d="M7.43 14.15H4.82Q1.77 14.15 1.77 11.1V4.9Q1.77 1.85 4.82 1.85H11.18Q14.23 1.85 14.23 4.9V7.41M4.73 11.94H6.84"/><circle cx="6.66" cy="6.72" r="2.94"/>',
  });
  ink(
    "M5.16 5.84Q5.73 4.88 6.84 5M8.16 7.6Q7.59 8.56 6.48 8.44",
    "0%{opacity:0}14%{opacity:1;transform:rotate(-23deg)}42%{opacity:1;transform:rotate(310deg)}71%{opacity:1;transform:rotate(683deg)}95%,100%{opacity:0;transform:rotate(720deg)}",
    6.66,
    6.72,
    0.8,
  );
  dot(
    6.66,
    6.72,
    0.63,
    "14%{opacity:0;transform:scale(.26)}25%,71%{opacity:1;transform:scale(1)}91%{opacity:0;transform:scale(.42)}",
  );
}
{
  const { move } = family("certificate", "check lock search sparkle star x", {
    drawing:
      '<path d="M2.69 11.05Q1.62 10.63 1.62 8.88V4.96Q1.62 2.31 4.27 2.31H11.73Q14.38 2.31 14.38 4.96V7.38"/><path d="M4.39 5.16H11.61"/><path d="M4.39 7.48H8.52"/><circle cx="5.91" cy="10.93" r="1.61"/><path d="M5.16 12.36L4.54 14.24M6.66 12.36L7.28 14.24"/>',
  });
  trace(move, 2, 16, 18);
  trace(move, 3, 35, 16);
  move(
    [4, 5],
    "16%{transform:rotate(-8deg) scale(.86)}35%,46%{transform:translateY(-.49px) rotate(17deg) scale(.54)}57%{transform:scale(1.07,.9)}69%{transform:rotate(-6deg) scale(.91,1.04)}81%{transform:rotate(4deg)}",
    5.91,
    10.93,
  );
}
{
  const { move } = family("chair", "check plus", {
    drawing:
      '<rect x="2.64" y="1.89" width="9.58" height="4.46" rx="2.21"/><path d="M4.94 6.35V9.7M1.68 9.7H8.39"/><path d="M3.14 9.7L2.56 14.02M6.43 9.7L7.01 14.02"/>',
  });
  const rocking = [
    [0, 0],
    [13, 1.28],
    [31, -1.67],
    [48, 1.07],
    [68, -1.2],
    [83, 0.36],
    [100, 0],
  ];
  move(1, rocking.map(([t, d]) => `${t}%{transform:translateX(${d}px)}`).join(""));
  move(
    2,
    rocking
      .map(([t, d]) => `${t}%{d:path("M${4.94 + d} 6.35L4.94 9.7M1.68 9.7H8.39")}`)
      .join(""),
  );
  move(
    3,
    rocking
      .map(
        ([t, d]) =>
          `${t}%{d:path("M3.14 9.7L${2.56 - d * 0.42} 14.02M6.43 9.7L${7.01 - d * 0.42} 14.02")}`,
      )
      .join(""),
  );
}
{
  const { move, carry } = family("charger", "alert check x", {
    drawing:
      '<path d="M7.34 13.84H5.51Q2.47 13.84 2.47 10.8V8.36Q2.47 5.32 5.51 5.32H10.49Q13.5 5.32 13.5 8.33"/><path d="M5.7 5.32V1.62M10.3 5.32V1.62"/><path d="M6.91 7.52L5.52 9.56H7.29L5.9 11.6" stroke-width="1.04"/>',
  });
  carry(
    "14%{transform:translateY(.54px)}32%{transform:translateY(-.69px)}49%{transform:translateY(-.44px)}64%{transform:translateY(-.68px)}81%{transform:translateY(.33px)}",
    8,
    8,
  );
  move(
    2,
    "14%{transform:scaleY(1.13)}32%,64%{transform:scaleY(.44)}82%{transform:scaleY(1.09)}",
    8,
    5.32,
  );
  trace(move, 3, 33, 26);
}
