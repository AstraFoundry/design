import { score } from "./score.mjs";

{
  const { move } = score("toaster", 2360, { separateStrokes: true });
  // Sink both slices without pushing the open ends below the rim.
  for (const i of [0, 1]) {
    const t = 49 + i * 7;
    move(
      i + 1,
      `10%{opacity:1}16%,42%{transform:scaleY(.07);opacity:0}49%{opacity:1}${t + 6}%{transform:scaleY(1.23)}${t + 16}%{transform:scaleY(.81)}${t + 29}%{transform:scaleY(1.06)}`,
      7.5 + i * 9,
      9,
    );
  }
  move(
    4,
    "16%,41%{transform:translateY(2.41px)}52%{transform:translateY(-1.47px)}66%{transform:none}",
  );
}
{
  const { move } = score("toggle", 1880);
  move(
    1,
    "12%{transform:translateX(.96px)}25%{transform:translateX(-3px) scale(1.43,.78)}37%{transform:translateX(-7px) scale(.86,1.16)}47%,62%{transform:translateX(-6px)}78%{transform:translateX(-3px) scale(1.42,.76)}88%{transform:translateX(.43px)}",
    15,
    12,
  );
}
{
  const { move, ink } = score("toilet", 2360);
  move(1, "15%,29%{transform:scaleY(.74)}51%{transform:none}", 5.5, 12);
  // Raise and lower the lid around the hinge on the tank.
  ink(
    "M8.2 11.74H20",
    "12%{opacity:0}22%{opacity:1;transform:rotate(-9deg)}47%,64%{opacity:1;transform:rotate(-61deg)}83%{opacity:1;transform:rotate(-6deg)}94%{opacity:0;transform:none}",
    8.2,
    11.74,
    1.91,
  );
}
{
  const { carry, move } = score("toolbox", 2370);
  move(
    2,
    "17%{transform:translateY(1.38px) scaleY(.68)}32%,71%{transform:none}84%{transform:translateY(-.71px)}",
  );
  move(
    3,
    "15%{transform:scaleY(.68)}29%,63%{transform:scaleY(1.17)}81%{transform:scaleY(.74)}",
    12,
    9,
  );
  carry(
    "19%{transform:translateY(1px)}38%{transform:translate(-1px,-1.36px) rotate(-11deg) scale(.8)}59%{transform:translate(.94px,-1.04px) rotate(12deg) scale(.78)}76%{transform:translateY(1.32px) scale(.95)}87%{transform:translateY(-.41px)}",
    12,
    12,
  );
}
{
  const { carry, ink } = score("tooth", 2240);
  carry(
    "22%{transform:translate(-1.9px,1px) rotate(-13deg) scale(.74)}49%{transform:translate(-1.9px,1px) rotate(7deg) scale(.78)}73%{transform:translate(2.26px,.59px) rotate(-5deg) scale(.77)}",
    12,
    12,
  );
  ink(
    "M20 2V7M17.5 4.5H22.5",
    "16%{transform:rotate(-37deg) scale(.12);opacity:0}34%{transform:rotate(0deg);opacity:1}51%{transform:rotate(27deg) scale(.6);opacity:1}63%{transform:rotate(67deg) scale(.12);opacity:0}",
    20,
    4.5,
    1.66,
  );
  ink(
    "M3.22 13V16.5M1.47 14.75H4.97",
    "65%{opacity:0;transform:scale(.14)}73%{opacity:1;transform:none}82%{opacity:0;transform:scale(.14)}",
    3.22,
    14.75,
    1.56,
  );
}
{
  const { carry, dot } = score("toothbrush", 2270);
  const strokes = [
    [0, 0, 0, 1],
    [17, -3, 2, 0.66],
    [29, 1, 1, 0.74],
    [41, -3, 2, 0.69],
    [52, 2, 0, 0.73],
    [65, -3, 2, 0.7],
    [79, 1, 0.3, 0.77],
    [100, 0, 0, 1],
  ];
  carry(
    strokes
      .map(
        ([t, x, y, k]) =>
          `${t}%{transform:translate(${x}px,${y}px) rotate(${x * 4}deg) scale(${k})}`,
      )
      .join(""),
    12,
    12,
  );
  for (let i = 0; i < 3; i++) {
    const t = 16 + i * 17;
    dot(
      12 + i * 3,
      7,
      0.91,
      `${t}%{opacity:0;transform:scale(.13)}${t + 9}%{opacity:1;transform:translate(-.41px,-1.88px)}${t + 21}%{opacity:0;transform:translate(1px,-4.72px) scale(.69)}`,
    );
  }
}
{
  const { move } = score("tornado", 2370);
  // Lower bands trail the upper ones as the funnel crosses the ground.
  for (let i = 0; i < 5; i++) {
    const dx = 1.44 + i * 0.83,
      t = i * 4;
    move(
      i + 1,
      `${t}%{transform:none}${t + 13}%{transform:translateX(${-dx}px) scaleX(.73)}${t + 28}%{transform:translateX(${dx}px) scaleX(.98)}${t + 44}%{transform:translateX(${-dx}px) scaleX(.81)}${t + 56}%{transform:translateX(${dx * 0.75}px) scaleX(1.02)}${t + 71}%{transform:translateX(${-dx * 0.53}px) scaleX(.83)}`,
    );
  }
}
{
  const { move } = score("towel", 2320, { separateStrokes: true });
  // Keep both hems on the rail. The stripe follows the fabric.
  move(
    [2, 3, 4],
    "19%{transform:skewX(-11deg) scaleY(.92)}42%{transform:skewX(18deg) scaleY(.82)}64%{transform:skewX(-9deg)}82%{transform:skewX(5deg)}",
    7.5,
    3,
  );
}
{
  const { move, carry } = score("toy-robot", 2470, { separateStrokes: true });
  carry("14%,84%{transform:translateX(-.41px) scale(.91)}", 8, 10);
  move(
    [1, 2, 6, 7],
    "15%{transform:rotate(-6deg)}36%,57%{transform:rotate(6deg)}73%{transform:rotate(-4deg)}",
    8,
    10,
  );
  move(
    4,
    "18%{transform:rotate(23deg)}39%{transform:rotate(11deg)}67%{transform:none}",
    2,
    11,
  );
  move(
    5,
    "18%{transform:rotate(-37deg)}32%{transform:translateY(-1px) rotate(-161deg)}45%{transform:translateY(-1px) rotate(-122deg)}59%{transform:translateY(-1px) rotate(-168deg)}72%{transform:rotate(-91deg)}",
    14,
    11,
  );
}
{
  const { dot } = score("trackpad", 2270);
  for (const i of [0, 1]) {
    const t = i * 4;
    dot(
      7 + 4 * i,
      10,
      1.21,
      `${t + 6}%{opacity:0;transform:scale(.18)}${t + 19}%{opacity:1;transform:none}${t + 36}%{opacity:1;transform:translate(5px,-2px)}${t + 48}%{opacity:0;transform:translate(6px,-2px) scale(.57)}`,
    );
  }
  dot(
    7.42,
    16.94,
    1.04,
    "54%{opacity:0;transform:scale(.28)}64%{opacity:1;transform:none}72%{opacity:.41;transform:scale(.51)}81%{opacity:1;transform:none}93%{opacity:0}",
  );
}
{
  const { carry, ink } = score("trophy", 2290);
  carry(
    "16%{transform:translateY(1px) scale(.91,.84)}38%{transform:translateY(-2.69px) scale(.73) rotate(-8deg)}55%{transform:translateY(-1.94px) scale(.81) rotate(8deg)}78%{transform:translateY(1.23px) scale(.95,.82)}88%{transform:translateY(-.82px)}",
    12,
    12,
  );
  for (const i of [-1, 1])
    ink(
      `M${12 + i * 8.31} 5.2l${i * 1.74} -2.4M${12 + i * 8.52} 9h${i * 1.8}`,
      "25%{opacity:0;transform:scale(.22)}42%{opacity:1;transform:none}61%{opacity:0;transform:translateY(-1px) scale(.68)}",
      12 + i * 9,
      6,
      1.51,
    );
}
{
  const { carry, dot } = score("trowel", 2470);
  carry(
    "18%{transform:translate(1px,-2px) rotate(-16deg) scale(.74)}37%{transform:translate(-2px,2.94px) rotate(-14deg) scale(.7)}54%{transform:translate(-1px,1.51px) rotate(19deg) scale(.74)}72%{transform:translate(1px,-2px) rotate(14deg) scale(.68)}",
    12,
    12,
  );
  for (let i = 0; i < 3; i++) {
    const t = 51 + i * 5;
    dot(
      6 + i * 2.44,
      15,
      0.95,
      `${t}%{opacity:0}${t + 8}%{opacity:1;transform:translateY(1.5px)}${t + 21}%{opacity:0;transform:translateY(6.88px) scale(.62)}`,
    );
  }
}

{
  const { carry, move, ink } = score("trumpet", 2210, { separateStrokes: true });
  carry("21%,72%{transform:translateX(-2.11px) scale(.71)}", 8, 8);
  for (const i of [2, 3]) {
    const t = i === 2 ? 18 : 34;
    move(
      i,
      `${t}%{transform:none}${t + 9}%{transform:scaleY(.21)}${t + 19}%{transform:none}${t + 29}%{transform:scaleY(.32)}${t + 41}%{transform:none}`,
      i === 2 ? 5 : 8,
      7,
    );
    const f = 20 + (i - 2) * 24;
    ink(
      "M11.81 5Q14 7.5 11.81 10",
      `${f}%{opacity:0;transform:translateX(-1px) scale(.22)}${f + 11}%{opacity:1;transform:translateX(.82px)}${f + 27}%{opacity:0;transform:translateX(2.2px) scale(1.4)}`,
      12,
      7.5,
    );
  }
}
{
  const { move, ink } = score("turntable", 2640, { separateStrokes: true });
  move(
    2,
    "23%{transform:rotate(32deg)}38%{transform:rotate(29deg)}71%{transform:rotate(37deg)}88%{transform:rotate(-4deg)}",
    18,
    8,
  );
  ink(
    "M7.56 12A2.44 2.44 0 0 1 10 9.56",
    "13%{opacity:0;transform:rotate(-19deg)}28%{opacity:1;transform:rotate(91deg)}64%{opacity:1;transform:rotate(473deg)}84%{opacity:0;transform:rotate(651deg)}",
    10,
    12,
    1.16,
  );
}
{
  const { move, carry, mask } = score("turtle", 2750, { separateStrokes: true });
  carry(
    "15%{transform:translateX(-1.52px) scale(.83)}32%{transform:translate(-.77px,-.91px) scale(.83)}49%{transform:translateX(.36px) scale(.83)}62%{transform:translate(1px,-.7px) scale(.83)}77%{transform:translateX(1.53px) scale(.83)}",
    12,
    20,
  );
  for (let i = 0; i < 2; i++) {
    const sign = i ? 1 : -1;
    move(
      i + 2,
      `19%{transform:rotate(${sign * 26}deg)}38%{transform:rotate(${-sign * 31}deg)}56%{transform:rotate(${sign * 29}deg)}76%{transform:rotate(${-sign * 23}deg)}`,
      5 + 8 * i,
      15,
    );
  }
  move(
    4,
    "13%{transform:translate(-3px,1px) scale(.78)}28%{transform:translate(.51px,-1px)}47%{transform:translate(-.57px,.91px)}64%{transform:translate(.1px,-1.12px)}79%{transform:translate(-.41px,.47px)}",
    19.5,
    9.5,
  );
  mask("head", 4);
}
{
  const { move, ink } = score("tv", 2390);
  move(
    2,
    '0%,100%{d:path("M7.5 2L12 8L16.5 2")}18%{d:path("M3.5 5L12 8L13.5 1.71")}41%{d:path("M10 2L12 8L21 5")}63%{d:path("M6 3L12 8L17 2")}',
  );
  ink(
    "M7 13H17M7 16H14",
    "14%{opacity:0}23%{opacity:1;transform:scaleX(.37)}32%{opacity:0}44%{opacity:.78;transform:scaleX(.67)}48%{opacity:0}55%,78%{opacity:1;transform:none}91%{opacity:0}",
    12,
    14.5,
    1.48,
  );
}
{
  const { move, dot } = score("tweezers", 2440);
  const poses = [
    [0, 9.75, 22],
    [17, 7.57, 21],
    [31, 10.13, 21.5],
    [47, 10.2, 18.5],
    [61, 10.16, 17.3],
    [74, 8.19, 17.74],
    [89, 8.65, 21.31],
    [100, 9.75, 22],
  ];
  move(
    1,
    poses
      .map(([t, x, y]) => {
        const a = x - 5.5;
        return `${t}%{d:path("M${x} ${y}L${a} ${y - 5.5}L10 4A2 2 0 0 1 14 4L${24 - a} ${y - 5.5}L${24 - x} ${y}")}`;
      })
      .join(""),
  );
  dot(
    12,
    21.5,
    1.16,
    "8%{opacity:0}19%,31%{opacity:1;transform:none}47%{transform:translateY(-3px)}61%{transform:translateY(-4.2px)}74%{opacity:1;transform:translateY(-3.76px)}89%{opacity:0;transform:translateY(1px)}",
  );
}
{
  const { move } = score("two-factor", 2220);
  // The right leg stays seated as the left leg clears the lock.
  const poses = [
    [0, 10, 12],
    [16, 10, 12],
    [32, 10, 9.76],
    [48, 8.13, 9.76],
    [63, 8.13, 9.76],
    [77, 10, 9.76],
    [86, 10, 12],
    [100, 10, 12],
  ];
  move(
    1,
    poses
      .map(([t, x, y]) => `${t}%{d:path("M${x} ${y}V9A${(14 - x) / 2} 2 0 0 1 14 9V12")}`)
      .join(""),
  );
  move(
    2,
    "17%{transform:scaleX(.8)}36%,75%{transform:scaleX(1.24)}86%{transform:scaleX(.81)}",
    12,
    14,
  );
}
