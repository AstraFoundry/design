import { score } from "./score.mjs";
{
  const { move, ink } = score("dumpling", 2490);
  move(
    1,
    "15%{transform:translateY(.88px) rotate(7deg) scale(.93)}36%,58%{transform:translateY(3.06px) rotate(36deg) scale(.81)}78%{transform:translateY(.23px) rotate(-6deg) scale(.96)}",
    12,
    12,
  );
  for (let j = 0; j < 3; j++) {
    const t = 18 + j * 8;
    ink(
      `M${7.6 + j * 4.4} 6q1.47 -1.26 .16 -2.51t.1 -2.16`,
      `${t}%{opacity:0;transform:translateY(1.39px) scale(.38)}${t + 13}%{opacity:1;transform:scale(.87)}${t + 27}%{opacity:.75;transform:translateX(.48px) skewX(-11deg) scale(.83)}${t + 39}%{opacity:0;transform:translateY(-.93px) scale(.51)}`,
      8 + j * 4.4,
      4,
      1.43,
    );
  }
}
{
  const { move, carry } = score("egg-cracked", 2320);
  // Each tap drives the crack exactly one segment farther.
  move(
    2,
    "0%,100%{stroke-dasharray:1.25 1.25;stroke-dashoffset:0}11%,17%{opacity:0;stroke-dashoffset:1.16}22%{opacity:1}29%,36%{stroke-dashoffset:.612}45%,55%{stroke-dashoffset:.298}64%{stroke-dashoffset:0}73%{transform:scale(1.32,1.24)}",
    12,
    3,
  );
  carry(
    "16%{transform:rotate(-8deg)}25%{transform:rotate(5deg)}35%{transform:rotate(-11deg)}45%{transform:rotate(9deg)}54%{transform:rotate(-7deg)}64%{transform:translateY(.74px) scale(1.1,.87)}81%{transform:rotate(3deg)}",
    12,
    15,
  );
}
{
  const { move, carry, ink } = score("egg-fried", 2340);
  carry(
    "13%{transform:translate(-1px,1px) scale(.94)}33%{transform:translateY(-2px) rotate(25deg) scale(.84)}47%{transform:translateY(-2px) rotate(42deg) scale(.89)}62%{transform:translateY(1.48px) rotate(16deg) scale(1.05,.82)}76%{transform:rotate(-6deg)}",
    12,
    12,
  );
  move(
    1,
    "12%{transform:translate(1.32px,1px)}32%{transform:translate(-1.41px,1.04px)}49%{transform:translate(-1px,-1.34px)}64%{transform:translate(1px,.57px) scale(1.17,.81)}81%{transform:translateX(-.61px)}",
    12,
    12,
  );
  ink(
    "M4 20.5Q12 24 20 20.5",
    "18%{opacity:0;transform:scaleX(.54)}36%,52%{opacity:1;transform:none}65%{opacity:0;transform:scaleX(.51)}",
    12,
    21,
    1.53,
  );
}
{
  const { move, mask } = score("eggs", 2460);
  move(
    1,
    "18%{transform:translate(.87px,-.23px) rotate(-9deg)}41%{transform:translate(.61px,-3.27px) rotate(-86deg)}54%{transform:translate(-.38px,-3.31px) rotate(-99deg)}72%{transform:translate(-1px,-.23px) rotate(6deg)}85%{transform:translateY(-.46px) rotate(-4deg)}",
    14,
    17,
  );
  move(
    2,
    "21%{transform:rotate(-15deg)}48%{transform:rotate(16deg)}65%{transform:rotate(8deg)}81%{transform:rotate(-6deg)}",
    8.5,
    13,
  );
  mask("front", 1);
}
{
  const { move, ink } = score("elevator", 2470);
  // The car rises and the doors slide in from both jambs.
  move(
    [2, 3],
    "17%{transform:translateY(1px)}28%{opacity:1}36%,64%{opacity:0;transform:translateY(-1.36px) scale(.75)}74%{opacity:1}79%{transform:translateY(.71px)}",
    12,
    12,
  );
  for (const s of [-1, 1])
    ink(
      `M${12 + 6 * s} 6V18`,
      `18%{opacity:0}27%{opacity:1;transform:translateX(${-s}px)}44%,56%{opacity:1;transform:translateX(${-s * 5.17}px)}71%{opacity:0;transform:none}`,
      12,
      12,
      1.6,
    );
}
{
  const { carry, ink } = score("email-stamp", 2330);
  carry(
    "17%{transform:translate(-1px,-1.4px) rotate(-13deg) scale(1.07)}31%{transform:translate(.27px,1.37px) rotate(5deg) scale(.72)}44%,68%{transform:translate(-2px,-2.33px) rotate(-9deg) scale(.65)}83%{transform:rotate(5deg) scale(.94)}",
    12,
    12,
  );
  ink(
    "M10 17.5Q13 16 16 17.5T22 17.5M10 21Q13 19 16 21T22 21",
    "33%{opacity:0;transform:scaleX(.21)}52%,68%{opacity:1;transform:none}79%{opacity:0;transform:translateX(.73px)}",
    10,
    17,
    1.52,
  );
}
{
  const { move, ink } = score("empathize", 2380);
  move(
    1,
    "18%{transform:translateY(1.26px) scale(.94)}36%{transform:translateY(-.66px)}55%{transform:translateY(.94px)}75%{transform:none}",
    12,
    5.5,
  );
  move(
    2,
    "14%{transform:scale(.77)}29%{transform:scale(1.11)}45%{transform:scale(.83)}61%{transform:scale(1.09)}73%{transform:scale(.94)}",
    12,
    16,
  );
  for (const t of [19, 49])
    ink(
      "M6 8L3.42 6M18 8L20.58 6",
      `${t}%{opacity:0;transform:scale(.62)}${t + 13}%{opacity:1;transform:none}${t + 26}%{opacity:0;transform:translateY(-2px) scale(1.12)}`,
      12,
      9,
      1.69,
    );
}
{
  const { move } = score("emphasis", 2260);
  move(
    1,
    "14%{transform:scale(.86)}32%,56%{transform:translateY(-.66px) scale(1.22);stroke-width:2.54}78%{transform:none;stroke-width:2.0833}",
    12,
    10,
  );
  for (let j = 0; j < 4; j++) {
    const t = 10 + j * 12;
    move(
      j + 2,
      `${t}%{transform:none}${t + 11}%{transform:translateY(-1.48px) scale(1.57)}${t + 24}%{transform:translateY(.86px) scale(.84)}${t + 37}%{transform:none}`,
      6 + j * 4,
      20,
    );
  }
}
{
  const { move, carry } = score("engine", 2270);
  const beats = [0, -0.52, 0.85, -1, 1, -1, 1, -1, 1, -0.8, 0.58, -0.31, 0];
  const frames = (fn) => beats.map((k, i) => `${i * 8}%{transform:${fn(k)}}`).join("");
  carry(
    frames((k) => `translateY(${0.84 * k}px) rotate(${2 * k}deg)`),
    12,
    12,
  );
  move(
    1,
    frames((k) => `translateX(${k * 1.57}px) scaleY(${1 + 0.21 * k})`),
    3,
    13,
  );
  move(
    4,
    frames((k) => `scaleX(${1 - 0.785 * k})`),
    5,
    13,
  );
  move(
    3,
    frames((k) => `translateY(${-k * 1.77}px)`),
  );
  move(
    2,
    frames((k) => `scaleY(${1 + 0.59 * k})`),
    12,
    8,
  );
}
{
  const { move } = score("equal-double", 2240);
  // Trade line lengths in pairs. Stop the ends short of the gutter.
  for (const [i, x, s] of [
    [1, 3, 1],
    [2, 3, -1],
    [3, 21, -1],
    [4, 21, 1],
  ]) {
    const stops = [
      [0, 0],
      [21, 1],
      [41, -1],
      [59, 0.64],
      [77, -0.42],
      [100, 0],
    ];
    move(
      i,
      stops
        .map(([t, k]) => {
          const y = i % 2 === 1 ? 10 : 14;
          return `${t}%{d:path("M${x} ${y}h${(x === 3 ? 1 : -1) * (7 + 4.13 * k * s)}")}`;
        })
        .join(""),
    );
  }
}
{
  const { move, dot } = score("escalator", 2420);
  move(
    1,
    "12%{transform:translateY(.74px)}28%,73%{transform:translateY(2.12px)}89%{transform:none}",
  );
  for (const t of [15, 38])
    dot(
      5,
      12,
      2.01,
      `${t}%{opacity:0}${t + 9}%{opacity:1;transform:translateX(1px);animation-timing-function:linear}${t + 35}%{opacity:1;transform:translate(9px,-8px)}${t + 44}%{opacity:0;transform:translate(12px,-8px)}`,
    );
}
{
  const { carry } = score("exercise-ball", 2490);
  // The seams roll with the ball. Compress about the contact point.
  carry(
    "11%{transform:translate(-1px,1.46px) rotate(-12deg) scale(1.08,.81)}31%{transform:translate(.98px,-2.26px) rotate(46deg) scale(.81)}49%{transform:translate(1.92px,1.34px) rotate(87deg) scale(.74,1.03)}68%{transform:translate(-.87px,-1.92px) rotate(29deg) scale(.87)}82%{transform:translate(-1.67px,1px) rotate(-17deg) scale(.98,.88)}",
    12,
    12,
  );
}

{
  const { move, carry } = score("emergency-bed", 2430);
  // Lift the platform, then fold the scissor legs. The wheel
  // brackets terminate exactly on the moving central pivot.
  const stops = [
    [0, 0],
    [13, 0.7],
    [32, -1.84],
    [56, -1.84],
    [78, 0.93],
    [91, -0.38],
    [100, 0],
  ];
  carry(
    "14%{transform:translateX(-2.36px)}42%{transform:translateX(1.64px)}68%{transform:translateX(2.16px)}85%{transform:translateX(-.62px)}",
  );
  move([3, 4, 5], stops.map(([t, d]) => `${t}%{transform:translateY(${d}px)}`).join(""));
  move(6, stops.map(([t, d]) => `${t}%{d:path("M12 ${12 + d}v2L9.5 16.5")}`).join(""));
  move(7, stops.map(([t, d]) => `${t}%{d:path("M14.5 16.5L12 ${14 + d}")}`).join(""));
}
