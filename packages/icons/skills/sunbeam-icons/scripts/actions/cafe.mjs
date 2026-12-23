import { family } from "./badges.mjs";
import { cloudMark } from "./studio.mjs";
import { score, trace, drawSlash, pose } from "./score.mjs";

family("cloud", "lock minus plus search sync up x");
cloudMark("flame", [1, 2]).move(
  3,
  "12%{transform:skewX(9deg) scale(.82,.63)}28%{transform:skewX(-7deg) scale(.91,1.04)}42%{transform:skewX(8deg) scale(.82,.71)}58%{transform:skewX(-4deg) scale(.94,1.05)}73%{transform:skewX(5deg) scale(.88,.76)}",
  18,
  22,
);
cloudMark("heart").move(
  2,
  "14%{transform:scale(.64)}27%{transform:scale(1.04)}39%{transform:scale(.78)}48%{transform:scale(1.08)}64%{transform:scale(.72)}77%{transform:scale(1.04)}",
  18,
  18.6,
);
cloudMark("key", [1, 2]).move(
  [3, 4, 5],
  "13%{transform:rotate(-6deg) scale(.7)}32%{transform:rotate(47deg) scale(.75)}49%{transform:rotate(26deg) scale(.82)}68%{transform:rotate(61deg) scale(.73)}83%{transform:rotate(-6deg) scale(.89)}",
  18,
  19,
);
{
  const { move, mask } = score("cloud-off", 2630);
  move(
    1,
    "13%{transform:none}26%{transform:translateY(.71px) scale(.96,.72)}42%{transform:translateY(-1.31px) scale(1.02,1.12)}58%{transform:none}",
    12,
    12,
  );
  drawSlash({ move, mask }, 2, 55, 27);
}
{
  const { move } = cloudMark("pause");
  for (const [i, t] of [
    [2, 0],
    [3, 11],
  ])
    move(
      i,
      `${12 + t}%{transform:scaleY(.31)}${31 + t}%{transform:scaleY(1.21)}${48 + t}%{transform:scaleY(.59)}${69 + t}%{transform:scaleY(1.09)}${81 + t}%{transform:none}`,
      19,
      22,
    );
}
cloudMark("pin").move(
  [2, 3],
  "13%{transform:scale(1.04,.73)}31%{transform:translateY(-2.21px) scale(.82,.9)}48%{transform:scale(1.06,.76)}67%{transform:translateY(-1.07px) scale(.91,.94)}81%{transform:scaleY(.9)}",
  19,
  22,
);
{
  const { move } = cloudMark("question");
  trace(move, 3, 18, 34, true);
  move(
    2,
    "13%,51%{transform:scale(.13)}63%{transform:scale(1.25)}76%{transform:scale(.73)}",
  );
}
cloudMark("share").move(
  [2, 3],
  "12%{transform:translate(-.91px,.72px) scale(.67)}33%{transform:translate(1.31px,-1.29px) scale(.83)}51%{transform:translate(-.54px,.62px) scale(.73)}72%{transform:translate(.89px,-.83px) scale(.91)}",
  18.5,
  19.5,
);
cloudMark("spark", [1, 2]).move(
  3,
  "13%{transform:rotate(-13deg) scale(.47)}32%{transform:rotate(68deg) scale(.94)}51%{transform:rotate(96deg) scale(.64)}72%{transform:rotate(192deg) scale(.94)}100%{transform:rotate(180deg)}",
  19,
  19,
);
cloudMark("star").move(
  2,
  "13%{transform:rotate(-19deg) scale(.58)}33%{transform:rotate(88deg) scale(.86)}52%{transform:rotate(162deg) scale(.64)}72%{transform:rotate(325deg) scale(.91)}100%{transform:rotate(360deg)}",
  18,
  18.25,
);
{
  const { move } = family("cloud-sun", "alert", {
    drawing:
      '<path d="M7.27 13.73H4.57C.34 13.73 .37 8.21 4.11 8.21Q6.11 4.75 8.68 8.23"/><path d="M8.72 4.81C10.04 1.89 14.41 4.42 12.15 6.87"/><path d="M6.4 2.49L6.81 2.88M10.39 1.11V1.53M14.04 2.64L14.39 2.26"/>',
  });
  move(
    1,
    "14%{transform:translateX(-.41px)}31%{transform:translateX(.38px)}48%{transform:translateX(-.31px)}71%{transform:translateX(.29px)}",
  );
  move(
    2,
    "14%{transform:scale(.71)}32%{transform:translateY(.11px) scale(.97)}51%{transform:scale(.79)}74%{transform:scale(1.03)}",
    10.72,
    5.46,
  );
  move(
    3,
    "14%{transform:rotate(-8deg)}34%{transform:rotate(8deg)}51%{transform:rotate(-6deg)}73%{transform:rotate(9deg)}",
    10.72,
    5.46,
  );
}
{
  const { move } = family("cloud-upload", "alert check clock lock x", {
    drawing:
      '<path d="M2.41 10.63C.22 7.89 1.86 2.38 6.18 2.38Q9.64 2.38 10.73 5.22Q13.31 4.89 14.24 7.31"/><path d="M6.47 13.96V7.63M4.68 9.42L6.47 7.63L8.26 9.42"/>',
  });
  move(
    1,
    "13%{transform:scale(.95,.87)}32%{transform:translateY(-.54px)}54%{transform:scale(.93,.94)}71%{transform:translateY(-.28px)}",
    6.47,
    7.1,
  );
  move(
    2,
    "13%{transform:translateY(.58px) scale(.86,.76)}33%{transform:translateY(-2px) scale(.96,.87)}49%{transform:translateY(.34px) scale(.89,.83)}69%{transform:translateY(-1.36px) scale(.98,.91)}",
    6.47,
    10.7,
  );
}
{
  const surface = (l, r) =>
    `M${1.34 + (4.81 * (l - 2.42)) / 7.12} ${l}L${10.96 - (4.81 * (r - 2.42)) / 7.12} ${r}`;
  const { move } = family("cocktail", "heart star", {
    drawing: `<path d="M1.34 2.42H10.96L6.15 9.54ZM6.15 9.54V13.77M4.77 13.77H7.53"/><path d="${surface(5.45, 5.45)}"/>`,
  });
  const liquid = [
    [0, 5.45, 5.45],
    [14, 4.38, 6.14],
    [31, 6.37, 4.19],
    [48, 4.48, 6.28],
    [66, 5.98, 4.63],
    [83, 5.19, 5.72],
    [100, 5.45, 5.45],
  ];
  move(2, liquid.map(([t, l, r]) => `${t}%{d:path("${surface(l, r)}")}`).join(""));
}
{
  const { move } = family("code", "check lock plus search sparkle x", {
    drawing:
      '<path d="M4.41 5.08L1.8 7.69L4.41 10.3"/><path d="M11.32 2.79L14.02 5.49L11.32 8.19"/><path d="M9.14 2.14L6.1 13.77"/>',
  });
  for (const [i, s] of [
    [1, -1],
    [2, 1],
  ])
    move(
      i,
      `14%{transform:translateX(${-s * 0.46}px) scaleY(.61)}34%{transform:translateX(${s * 0.59}px) scaleY(1.12)}51%{transform:translateX(${-s * 0.42}px) scaleY(.72)}72%{transform:translateX(${s * 0.38}px)}`,
    );
  move(
    3,
    "14%{transform:scale(.72) rotate(6deg)}32%{transform:rotate(-7deg)}48%{transform:rotate(7deg) scale(.81)}68%{transform:rotate(-5deg)}",
    7.62,
    7.96,
  );
}
{
  const { move } = score("code-ai", 2770);
  move(
    1,
    "13%{transform:translateX(1.23px) scaleY(.71)}33%{transform:translateX(-.91px)}52%{transform:translateX(.94px) scaleY(.76)}73%{transform:translateX(-.58px)}",
  );
  move(
    2,
    "13%{transform:translateX(-.62px) scale(.83)}33%{transform:translateX(1.12px)}52%{transform:translateX(-.54px) scale(.81)}73%{transform:translateX(.74px)}",
  );
  trace(move, 3, 15, 22);
  trace(move, 4, 36, 22);
  trace(move, 5, 57, 12);
  trace(move, 6, 69, 14);
}
for (const plus of [true, false]) {
  const { move } = score("code-variable-" + (plus ? "plus" : "minus"), 2470);
  move(
    1,
    "13%{transform:translateY(.77px) scaleX(.74)}32%{transform:translateY(-1.27px) scaleX(1.13)}51%{transform:scaleX(.83)}71%{transform:translateY(-.69px) scaleX(1.08)}",
    12,
    12,
  );
  trace(move, 2, 22, 21);
  if (plus) trace(move, 3, 45, 21);
}
function steam(move, first, scale = 1) {
  for (const [i, d, s] of [
    [first, 0, -1],
    [first + 1, 11, 1],
  ])
    move(
      i,
      `${d + 12}%{transform:translateY(${0.46 * scale}px) scaleY(.56)}${d + 29}%{transform:translate(${s * 0.49 * scale}px,${-0.83 * scale}px) skewX(${s * 14}deg)}${d + 47}%{transform:translateY(${0.51 * scale}px) scaleY(.63)}${d + 66}%{transform:translate(${-s * 0.35 * scale}px,${-0.69 * scale}px) skewX(${s * -12}deg)}${d + 81}%{transform:none}`,
    );
}
{
  const { move } = family("coffee", "check clock heart plus star", {
    drawing:
      '<path d="M5.11 4.7Q4.22 3.48 5.11 2.29"/><path d="M8.42 4.7Q7.53 3.48 8.42 2.29"/><path d="M7.45 11.51Q4.57 11.51 4.57 7.05H13.83M4.57 7.05H3.24C.7 7.05 .7 10.52 3.24 10.52H5.1"/><path d="M1.91 14.17H7.32"/>',
  });
  steam(move, 1);
  move(
    3,
    "14%{transform:translateY(.34px) scaleY(.93)}35%{transform:translateY(-.38px)}49%{transform:translateY(.27px)}69%{transform:translateY(-.19px)}",
    7.5,
    12,
  );
}
{
  const { move, dot } = family("coffee-machine", "check clock", {
    drawing:
      '<rect x="1.85" y="1.94" width="12.3" height="3.49" rx="1.22"/><path d="M2.24 5.43V14.04H7.38M6.23 5.43V6.79M11.44 3.68H11.56"/><path d="M4.49 9.86H7.44V10.53Q7.44 11.99 5.97 11.99Q4.49 11.99 4.49 10.53Z"/>',
  });
  move(
    3,
    "15%{transform:translateY(.16px)}35%{transform:translateY(-.15px)}54%{transform:translateY(.16px)}74%{transform:translateY(-.14px)}",
  );
  for (const t of [0, 29])
    dot(
      6.23,
      7.16,
      0.53,
      `${14 + t}%{opacity:0;transform:scale(.4)}${23 + t}%{opacity:1;transform:translateY(.92px)}${37 + t}%{opacity:1;transform:translateY(2.46px)}${42 + t}%{opacity:0;transform:translateY(2.62px)}`,
    );
}
{
  const { move } = pose(
    "coffee-pin",
    2740,
    [
      [0, 14, 15.9, 13.58],
      [13, 12.78, 12.46, 15.14],
      [34, 15.52, 16.92, 12.93],
      [51, 12.87, 12.53, 15.36],
      [72, 15.19, 16.52, 13.21],
      [100, 14, 15.9, 13.58],
    ],
    (a, b, c) => [`M6.64 ${a}Q9.5 ${b} 12.41 ${c}`],
  );
  steam(move, 2, 1.4);
  move(
    [6, 7],
    "13%{transform:scale(1.04,.74)}32%{transform:translateY(-1.71px) scale(.81,.87)}48%{transform:scale(1.03,.81)}68%{transform:translateY(-.91px) scale(.94,.97)}",
    19,
    22,
  );
}
