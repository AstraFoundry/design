import { score, trace } from "./score.mjs";
const r = (x) => +x.toFixed(3);
{
  const { move } = score("brightness", 2460);
  // Slide the terminator on a disk. The three parallel hatch marks
  // begin on that chord and end at the circle's positive intersection.
  const poses = [
    [0, 12],
    [16, 15.81],
    [31, 16.66],
    [38, 14.71],
    [43, 11.52],
    [48, 8.37],
    [54, 6.8],
    [66, 7.31],
    [74, 10.68],
    [82, 13.48],
    [100, 12],
  ].map(([t, x]) => [t, x, Math.sqrt(81 - (x - 12) ** 2)]);
  move(
    2,
    poses
      .map(
        ([t, x, h]) =>
          `${t}%{d:path("M${x} ${r(12 - h)}V${r(12 + h)}");animation-timing-function:linear}`,
      )
      .join(""),
  );
  for (const [j, s] of [-3, 2.3, 7.6].entries()) {
    move(
      j + 3,
      poses
        .map(([t, x, h]) => {
          const y = 12 + (s * h) / 9,
            k = x + y - 24;
          const u = (k + Math.sqrt(162 - k * k)) / 2;
          return `${t}%{d:path("M${x} ${r(y)}L${r(12 + u)} ${r(12 + k - u)}");animation-timing-function:linear}`;
        })
        .join(""),
    );
  }
}
{
  const { move, ink } = score("brightness-auto", 2250);
  move(
    1,
    "16%{transform:scale(.92) rotate(-13deg)}39%{transform:scale(1.18) rotate(48deg)}52%{transform:scale(1.12) rotate(41deg)}73%{transform:scale(1.21) rotate(97deg)}86%{transform:scale(.96) rotate(87deg)}100%{transform:rotate(90deg)}",
    12,
    12,
  );
  ink(
    "M10 14.5V11A2 2 0 1 1 14 11V14.5M10 13H14",
    "14%,67%{opacity:.36}78%{opacity:0}",
    12,
    12,
    2.0833,
  );
  trace(move, 2, 24, 26);
  trace(move, 3, 52, 14);
}
{
  const { move } = score("brightness-half", 2340);
  move(
    2,
    "15%{transform:rotate(13deg)}37%{transform:rotate(-53deg) scale(1.14)}55%{transform:rotate(-41deg) scale(1.1)}77%{transform:rotate(-99deg) scale(1.17)}100%{transform:rotate(-90deg)}",
    12,
    12,
  );
  // Roll the shadow across the face without collapsing the crescent.
  const poses = [
    [0, 0, 0],
    [18, -1.9, 0],
    [39, 4, 0],
    [52, 4, 0.46],
    [76, 0, 180],
    [100, 0, 360],
  ];
  move(
    1,
    poses
      .map(
        ([t, x, a]) =>
          `${t}%{d:path("M12 9A3 3 0 0 0 12 15C${12 + x} 15 ${12 + x} 9 12 9");transform:rotate(${a}deg)}`,
      )
      .join(""),
    12,
    12,
  );
}
{
  const { move, dot } = score("bubble", 2420);
  move(
    1,
    "12%{transform:translate(-.78px,.52px) scale(.89,.78)}27%{transform:translate(.5px,-.82px) scale(1.03,1.08)}44%{transform:translate(.17px,.44px) scale(1.03,.93)}62%{transform:translate(-.44px,-.68px) scale(1.07,1.1)}81%{transform:scale(.94,.96)}",
    12,
    12,
  );
  for (const [i, x] of [8, 12, 16].entries()) {
    const t = 6 + i * 14;
    dot(
      x,
      12,
      1.12,
      `${t}%{opacity:0;transform:translateY(1.6px) scale(.31)}${t + 11}%{opacity:1;transform:translateY(-2.43px) scale(1.19)}${t + 22}%{transform:translateY(.43px)}${t + 31}%{transform:translateY(-.65px)}${t + 42}%{opacity:1;transform:none}${t + 56}%{opacity:0;transform:translateY(-2px) scale(.36)}`,
    );
  }
}
{
  const { move } = score("bubble-text", 2320);
  move(
    3,
    "15%{transform:scale(.94,.85)}33%{transform:scale(1.09,1.08)}49%{transform:scale(.98,.94)}68%{transform:scale(1.04,1.05)}",
    12,
    12,
  );
  // Scroll one sentence up, then type the next one into the vacant row.
  move(
    1,
    "15%{transform:scaleX(.74);opacity:1}29%{transform:translateY(-2px) scaleX(.35);opacity:0}31%{transform:translateY(4px) scaleX(.16);opacity:0}45%{opacity:1;transform:translateY(4px) scaleX(.62)}58%{transform:translateY(4px) scaleX(.79);opacity:1}76%{transform:translateY(0) scaleX(.92)}92%{opacity:1;transform:none}",
    12,
    10,
  );
  move(
    2,
    "13%{transform:none}32%{transform:translate(.5px,-4px) scaleX(1.74)}56%{transform:translate(.5px,-4px) scaleX(1.9);opacity:1}66%{transform:translateY(-5px) scaleX(.44);opacity:0}71%{transform:translateY(.37px) scaleX(.12);opacity:0}92%{transform:none;opacity:1}",
    11.5,
    14,
  );
}
{
  const { carry, move } = score("bubble-tea", 2430);
  carry(
    "16%{transform:rotate(-8deg)}36%{transform:rotate(6deg)}56%{transform:rotate(-6deg)}74%{transform:rotate(4deg)}",
    12,
    15,
  );
  move(
    4,
    "17%{transform:rotate(14deg)}36%{transform:rotate(-26deg) scale(.9)}58%{transform:rotate(16deg)}78%{transform:rotate(-11deg)}",
    12,
    9,
  );
  const pearls = [
    [10.01, 14],
    [11.02, 18],
    [13.02, 16],
  ];
  // Stir in one direction. Even the chord between adjacent poses
  // keeps the pearls apart, including the two slow settling beats.
  const poses = [0, 11, 19, 26, 32, 38, 44, 50, 56, 62, 68, 74, 81, 89, 100].map(
    (t, j) => {
      if (t === 0 || t === 100) return [t, ...pearls];
      return [
        t,
        ...[220, 100, -20].map((phase) => {
          const a = ((phase + 30 * (j - 1)) * Math.PI) / 180;
          return [11.96 + 2.02 * Math.cos(a), 15.1 + 2.94 * Math.sin(a)];
        }),
      ];
    },
  );
  for (const [i, [x, y]] of pearls.entries())
    move(
      5 + i,
      poses
        .map(
          ([t, ...p]) =>
            `${t}%{transform:translate(${r(p[i][0] - x)}px,${r(p[i][1] - y)}px)}`,
        )
        .join(""),
    );
}
{
  const { move, ink } = score("bucket", 2340);
  // Tip toward the viewer. The rim and both walls meet on y=7.
  const poses = [
    [0, 4, 21],
    [19, 2.1, 22],
    [37, 5.26, 19],
    [54, 5.37, 18.66],
    [72, 2.62, 21.6],
    [88, 4.37, 20.6],
    [100, 4, 21],
  ];
  move(
    1,
    poses
      .map(([t, h]) => `${t}%{d:path("M4 7A8 ${h} 0 1 0 20 7A8 ${h} 0 1 0 4 7")}`)
      .join(""),
  );
  move(
    2,
    poses.map(([t, , y]) => `${t}%{transform:scaleY(${r((y - 7) / 14)})}`).join(""),
    12,
    7,
  );
  ink(
    "M7.81 7.42Q10.2 5.41 12 7T16.19 6.58",
    "19%{opacity:0;transform:scaleX(.2)}36%{opacity:1;transform:none}55%{opacity:1;transform:scaleY(-1)}71%{opacity:0;transform:scale(.26)}",
    12,
    7,
    1.61,
  );
}
{
  const { move } = score("bucket-droplet", 2460);
  move(
    [2, 3],
    "14%{transform:rotate(-10deg)}36%,49%{transform:rotate(24deg)}62%{transform:rotate(13deg)}74%{transform:rotate(21deg)}87%{transform:rotate(-6deg)}",
    7.492,
    11.818,
  );
  move(
    1,
    "12%{transform:translateY(1.19px) scale(.87,1.05);opacity:1}22%{transform:translateY(3px) scale(.37);opacity:0}26%{transform:translate(2.44px,-6.7px) scale(.21);opacity:0}38%{transform:translate(1.66px,-4.7px) scale(.58);opacity:1}49%{transform:translate(.4px,-1px) scale(.94,1.12)}57%{transform:translateY(2.08px) scale(.69);opacity:1}63%{transform:translateY(3px) scale(.23);opacity:0}66%{transform:translate(2.44px,-6.7px) scale(.19);opacity:0}78%{opacity:1;transform:translate(1.22px,-3.84px) scale(.66)}93%{transform:translateY(.29px) scale(1.04,.91)}",
    5,
    19,
  );
}
