import { score, trace } from "./score.mjs";
import line from "../data/line.json" with { type: "json" };

{
  const { move } = score("map", 2250);
  // Re-project the three panels together. Each crease and its two
  // neighbours use exactly the same points along the hinge.
  const folds = [
    [0, 2, 9, 15, 22, 0],
    [16, 2, 8.4, 16, 22, -0.52],
    [35, 5, 9, 16, 20, 1.13],
    [51, 5.8, 10.3, 13.7, 18.2, 1.52],
    [69, 3, 10.4, 14, 22, 0.56],
    [85, 1.8, 8.5, 15.4, 22.2, -0.47],
    [100, 2, 9, 15, 22, 0],
  ];
  const project = (d, [t, l, a, b, r, bend]) => {
    const shape = d.replace(/([.\d]+) ([.\d]+)/g, (_, x, y) => {
      const u = x <= 9 ? (x - 2) / 7 : x <= 15 ? (x - 9) / 6 : (x - 15) / 7;
      const v = x <= 9 ? l + (a - l) * u : x <= 15 ? a + (b - a) * u : b + (r - b) * u;
      return (
        +v.toFixed(3) +
        " " +
        (+y + bend * (x <= 9 || x > 15 ? 1 - u * 2 : u * 2 - 1)).toFixed(3)
      );
    });
    return `${t}%{d:path("${shape}")}`;
  };
  Array.from(line.map.matchAll(/<path d="([^"]+)"/g), (m) => m[1]).forEach((d, i) =>
    move(i + 1, folds.map((f) => project(d, f)).join("")),
  );
}
for (const home of [false, true]) {
  const { move, carry, ink } = score(
    home ? "map-pin-house" : "map-pin",
    home ? 2180 : 1830,
  );
  carry(
    "13%{transform:translateY(.24px) scale(1.08,.9)}31%{transform:translateY(-3.14px) scale(.76,.81)}46%{transform:scale(1.13,.82)}58%{transform:translateY(-1.8px) scale(.92,.95)}71%{transform:scale(1.04,.94)}83%{transform:none}",
    12,
    21.6,
  );
  move(
    1,
    home
      ? "29%{transform:translateY(1.2px) scale(.68)}52%{transform:translateY(-1.62px) scale(1.09);opacity:1}65%{transform:translateY(.89px) scale(1.04,.86)}81%{transform:none}"
      : "29%{transform:scale(.64)}47%{transform:scale(1.42)}65%{transform:scale(.88)}84%{transform:none}",
    12,
    10,
  );
  ink(
    "M3 21Q12 18.9 21 21Q12 23.1 3 21Z",
    "43%{opacity:0;transform:scale(.08)}53%{opacity:1;transform:scale(.66)}72%{opacity:0;transform:scale(1.09)}",
    12,
    21,
    1.46,
  );
}
{
  const { move, mask } = score("map-pinned", 2070);
  move(
    [1, 3],
    "19%{transform:translate(-3.68px,-1.1px) scale(.85) rotate(-17deg)}39%{transform:translate(3.84px,-1.26px) scale(.85) rotate(14deg)}56%{transform:translateY(1.58px) scale(1.1,.86)}73%{transform:translateY(-.74px)}",
    12,
    9,
  );
  mask("pin", 3);
  move(
    2,
    "19%{transform:translateX(-2.6px) scale(.71)}39%{transform:translateX(2.64px) scale(.7)}56%{transform:scale(1.15,1.2)}76%{transform:scale(.9)}",
    12,
    18,
  );
}
{
  const { move } = score("margin", 2040);
  move(
    2,
    "17%{transform:translateX(-2.61px) scale(.78,1.27)}38%{transform:translateX(2.61px) scale(.78,1.27)}60%{transform:scale(1.26,.65)}78%{transform:scale(1.26)}",
    12,
    12,
  );
}
{
  const { move } = score("mars", 1650);
  move(
    2,
    [
      [0, 21, 5.5],
      [21, 17.57, 3.64],
      [43, 22.24, 6.21],
      [60, 20.04, 5.21],
      [78, 21.56, 5.59],
      [100, 21, 5.5],
    ]
      .map(
        ([t, x, w]) =>
          `${t}%{d:path("M14.096 9.904L${x} ${24 - x}M${x - w} ${24 - x}L${x} ${24 - x}L${x} ${24 - x + w}")}`,
      )
      .join(""),
  );
}
{
  const { move, ink, carry } = score("mars-rover", 2440, { separateStrokes: true });
  // Ridge moves under each axle in turn. Suspension follows half the travel.
  carry(
    "12%{transform:translateX(-.41px)}55%{transform:translateX(.41px)}84%{transform:none}",
  );
  for (let i = 0; i < 3; i++) {
    const t = 25 + 21 * i;
    move(
      3 - i,
      `${t - 12}%{transform:none}${t}%{transform:translateY(-1.53px)}${t + 13}%{transform:translateY(.3px)}${t + 21}%{transform:none}`,
    );
  }
  const pitch =
    "25%{transform:translateY(-.91px) rotate(-8deg)}46%{transform:translateY(-.68px)}67%{transform:translateY(-.91px) rotate(8deg)}82%{transform:translateY(.21px) rotate(-2deg)}";
  move([4, 5], pitch, 8, 10);
  move(
    6,
    "25%{transform:translate(-.3px,-1.17px) rotate(-32deg)}46%{transform:translateY(-.68px) rotate(-11deg)}67%{transform:translate(.27px,-.64px) rotate(21deg)}82%{transform:translate(.07px,.14px) rotate(-9deg)}",
    10,
    8,
  );
  ink(
    "M6.34 14.55L8 13L9.66 14.55",
    "12%{opacity:0;transform:translateX(5.67px)}25%{opacity:1;transform:translateX(4.9px);animation-timing-function:linear}67%{opacity:1;transform:translateX(-4.61px)}79%{opacity:0;transform:translateX(-5.67px)}",
    8,
    13,
    0.82,
  );
}
{
  const { move, ink } = score("matchbox", 1890, { separateStrokes: true });
  move(
    3,
    "15%{transform:translate(-2.6px,.1px) rotate(-9deg)}33%{transform:translate(1.69px,.91px) rotate(3deg)}49%,62%{transform:translate(2px,-.42px) rotate(-10deg)}",
    8.5,
    2.5,
  );
  for (const [i, d] of [
    "M4 2.9L2.16 1.27",
    "M3.89 3.26H1.65",
    "M5.12 2.99L5.44 1.09",
  ].entries())
    ink(
      d,
      `${31 + i * 3}%{opacity:0;transform:scale(.16)}${41 + i * 3}%{opacity:1;transform:scale(.93)}${57 + i * 3}%{opacity:0;transform:scale(1.06)}`,
      4,
      3,
      0.91,
    );
}
{
  const { move } = score("medal", 2320);
  const swing = [
    [0, 0, 0],
    [17, -3.76, -1.13],
    [39, 4.47, -1.48],
    [58, -2.6, -0.62],
    [74, 1.66, -0.31],
    [88, -0.72, -0.11],
    [100, 0, 0],
  ];
  move(
    [1, 3],
    swing.map(([t, x, y]) => `${t}%{transform:translate(${x}px,${y}px)}`).join(""),
  );
  move(
    2,
    swing
      .map(
        ([t, x, y]) =>
          `${t}%{d:path("M6 2L${9.434 + x} ${8.499 + y}M18 2L${14.566 + x} ${8.499 + y}")}`,
      )
      .join(""),
  );
}
{
  const { move } = score("meh", 2360);
  move(
    1,
    "12%{transform:scaleY(.14)}21%,43%{transform:translate(-1.81px,-.27px)}52%{transform:scaleY(.17)}61%,78%{transform:translate(1.51px,.21px) scaleY(.72)}",
    12,
    8.75,
  );
  move(
    2,
    "22%{transform:translateX(-.63px)}45%{transform:translateX(-.92px) scaleX(.71) rotate(9deg)}68%,77%{transform:translateX(.97px) scaleX(.61) rotate(-11deg)}",
    12,
    15,
  );
}
{
  const { carry, move, ink } = score("memory-card", 2180);
  carry(
    "18%{transform:translateY(-1.7px) scale(.72)}40%,62%{transform:translateY(2.72px) scale(.67)}76%{transform:translateY(-1.61px) scale(.72)}",
    12,
    12,
  );
  move(
    1,
    "38%{transform:none}48%{transform:scaleY(2)}56%{transform:scaleY(.72)}67%{transform:scaleY(1.42)}78%{transform:none}",
    10,
    6,
  );
  ink(
    "M3 21.57H21",
    "5%,88%{opacity:0;transform:scaleX(.29)}19%,75%{opacity:1;transform:none}",
    12,
    21.57,
    2,
  );
}
{
  const { move } = score("memory-stick", 1920, { separateStrokes: true });
  for (const [i, t] of [8, 20, 44, 56].entries())
    move(
      i + 3,
      `${t}%{transform:none}${t + 9}%{transform:scaleY(.3)}${t + 19}%{transform:scaleY(1.27)}${t + 29}%{transform:none}`,
      6 + 4 * i,
      15,
    );
  for (const [i, t] of [18, 52].entries())
    move(
      i + 1,
      `${t}%{transform:none}${t + 8}%{transform:scale(.33)}${t + 19}%{transform:scale(1.32)}${t + 32}%{transform:none}`,
      7.5 + 9 * i,
      10,
    );
}
{
  const { move } = score("merge", 1860, { separateStrokes: true });
  trace(move, [1, 2], 19, 29);
  trace(move, 3, 48, 19);
  move(
    4,
    "14%,58%{opacity:0;transform:translateY(3.71px) scale(.26)}71%{opacity:1;transform:scale(1.15)}83%{transform:scale(.93)}",
    12,
    2.5,
  );
}
