import outline from "../data/outline.json" with { type: "json" };
import { score, pose, trace } from "./score.mjs";
{
  // Generate a kick from hip to fin. The tank is parallel to the diver's
  // back and the reach bends at the elbow as the swimmer exhales.
  const { carry, dot } = pose(
    "scuba-diving",
    3110,
    [
      [0, 2, 2, 5, 5, 6.5, 9, 17, 17, 19.5, 20],
      [15, 2.5, 7.8, 5.7, 7.3, 8.1, 8.6, 18.8, 15.2, 22, 16.53],
      [33, 4.1, 2.42, 5.62, 5.26, 6.4, 9.76, 16, 17.6, 14.22, 20.46],
      [51, 2.07, 8.47, 5.1, 8.79, 7.36, 9.6, 17, 16.64, 20.66, 17.74],
      [68, 3, 3.6, 4.9, 6.71, 6.23, 10.34, 16.35, 17.73, 15.63, 20.68],
      [83, 2.3, 6.3, 5.4, 7, 7.1, 9, 18, 16.23, 21.13, 18.3],
      [100, 2, 2, 5, 5, 6.5, 9, 17, 17, 19.5, 20],
    ],
    (x, y, u, v, a, b, e, f, r, s) => [
      `M${x} ${y}L${u} ${v}L${a} ${b}L10 11L16 13L${e} ${f}L${r} ${s}`,
    ],
    [2],
  );
  carry(
    "16%{transform:translate(-1.37px,1.59px) rotate(9deg) scale(.81)}34%{transform:translateY(-.91px) rotate(-8deg) scale(.86)}53%{transform:translate(1.11px,-.67px) rotate(-5deg) scale(.91)}69%{transform:translate(-1.31px,.61px) rotate(4deg) scale(.89)}",
    12,
    12,
  );
  for (const t of [11, 32, 54])
    dot(
      20.43,
      7,
      1,
      `${t}%{opacity:0;transform:translateY(1.1px) scale(.31)}${t + 9}%{opacity:1;transform:translate(.77px,-1.51px) scale(.77)}${t + 19}%{opacity:.64;transform:translate(-.46px,-3.29px)}${t + 26}%{opacity:0;transform:translate(.32px,-5.16px) scale(1.13)}`,
    );
}
{
  const { move, carry, ink } = score("scuba-diving-tank", 2870);
  carry(
    "14%{transform:rotate(-11deg) scale(.86)}31%{transform:rotate(4deg)}51%{transform:rotate(-3deg) scale(.95)}74%{transform:rotate(6deg) scale(.94)}",
    12,
    12,
    { includeExtras: true },
  );
  move(
    [3, 5, 6],
    "14%{transform:scaleX(.31)}33%{transform:scaleX(-1)}49%{transform:scaleX(-.23)}68%{transform:scaleX(1.12)}83%{transform:scaleX(.81)}",
    12,
    4,
  );
  for (const [i, y] of [13, 10.5].entries())
    ink(
      `M10.82 ${y}h2.36`,
      `${16 + i * 15}%{opacity:0;transform:scaleX(.04)}${30 + i * 15}%{opacity:.88}${59 + i * 11}%{opacity:.88}${71 + i * 11}%{opacity:0;transform:scaleX(.26)}`,
      12,
      y,
      1.47,
    );
}
{
  const { move, carry, ink } = score("scuba-mask", 2670);
  carry(
    "15%{transform:translateY(1.12px) rotate(-6deg) scale(.81)}34%{transform:translateY(-1.1px) rotate(4deg) scale(.95)}51%{transform:translateY(.96px) scale(.91)}71%{transform:rotate(-5deg)}",
    12,
    12,
    { includeExtras: true },
  );
  move(
    2,
    "16%{transform:translateY(1px) scaleY(.84)}39%{transform:translateY(.66px) scaleY(1.06)}63%{transform:translateY(1.76px) scaleY(.79)}",
    15,
    19,
  );
  for (const [i, x] of [6, 14].entries())
    ink(
      `M${x - 0.34} 10.94l.68 -1.22`,
      `${15 + i * 14}%{opacity:0;transform:translateX(-.18px)}${32 + i * 14}%{opacity:.79}${45 + i * 14}%{opacity:.56}${59 + i * 14}%{opacity:0;transform:translateX(.17px)}`,
      x,
      10.67,
      1.24,
    );
}
{
  // Both leaves grow from their own junction. Connect the apex to the
  // first leaf at all scales, then let the second unfold a beat later.
  pose(
    "seedling",
    3040,
    [
      [0, 1, 1, 10],
      [19, 0.39, 0.29, 15],
      [36, 0.84, 0.31, 11],
      [49, 1.08, 0.53, 9.31],
      [65, 0.89, 1.13, 10],
      [80, 1.04, 0.93, 9.47],
      [100, 1, 1, 10],
    ],
    (l, r, y) => {
      const b = y + 2 * l + 2;
      return [
        `M12 ${y}a${6 * l} ${6 * l} 0 0 0 ${-6 * l} ${-6 * l}h${-3 * l}v${2 * l}a${6 * l} ${6 * l} 0 0 0 ${6 * l} ${6 * l}H12`,
        `M12 ${b}a${6 * r} ${6 * r} 0 0 1 ${6 * r} ${-6 * r}h${3 * r}v${r}a${6 * r} ${6 * r} 0 0 1 ${-6 * r} ${6 * r}H12`,
        `M12 20V${y}`,
      ];
    },
  );
}
{
  const { move, carry } = score("segway", 2810);
  carry(
    "15%{transform:translateX(-3.4px) scale(.93)}36%{transform:translateX(.93px) rotate(8deg)}54%{transform:translateX(4.5px) rotate(-6deg) scale(.87)}72%{transform:translateX(-.71px) scale(.96)}",
    12,
    12,
  );
  move(
    1,
    "16%{transform:rotate(-16deg)}34%{transform:rotate(21deg)}53%{transform:rotate(-12deg)}68%{transform:rotate(7deg)}83%{transform:rotate(-3deg)}",
    14.75,
    14,
  );
}
{
  const { move } = pose(
    "select",
    2430,
    [
      [0, 11, 14],
      [14, 9.34, 12.62],
      [32, 15.25, 13.76],
      [54, 12.61, 9.18],
      [72, 10.68, 14.86],
      [85, 11.34, 13.54],
      [100, 11, 14],
    ],
    (y, k) => [`M9 ${y}L12 ${k}L15 ${y}`],
    [2],
  );
  move(
    1,
    "16%{transform:scale(.91,.81)}36%{transform:scale(1.04,1.12)}61%{transform:scale(.93,.88)}76%{transform:scale(1,1.04)}",
  );
}
{
  const { move } = score("selector", 2440);
  for (const i of [1, 2]) {
    const s = i === 1 ? -1 : 1,
      t = i === 1 ? 0 : 21;
    move(
      i,
      `${t + 12}%{transform:translateY(${-s * 1.11}px) scale(.71)}${t + 26}%{transform:translateY(${s * 2.37}px) scale(1.24)}${t + 41}%{transform:translateY(${-s * 0.56}px) scale(.83)}${t + 57}%{transform:translateY(${s * 0.81}px) scale(1.07)}${t + 71}%{transform:none}`,
    );
  }
}
{
  const { move, carry } = score("semi-trailer", 2950);
  carry(
    "14%{transform:translateY(1.61px) scale(.81)}29%{transform:translate(-2.6px,.66px) rotate(-4deg) scale(.71)}52%{transform:translate(3.59px,-1.23px) rotate(-7deg) scale(.69)}69%{transform:translate(.57px,.81px) rotate(4deg) scale(.91)}83%{transform:scale(.97)}",
    12,
    12,
  );
  move(
    5,
    "13%{transform:none}26%,59%{transform:scaleY(.21)}72%{transform:scaleY(1.12)}",
    20,
    14,
  );
}
{
  const { move } = pose(
    "separator",
    2570,
    [
      [0, 7, 17],
      [14, 4.68, 12],
      [31, 11, 19],
      [51, 5, 15],
      [66, 9, 19.34],
      [83, 6, 18],
      [100, 7, 17],
    ],
    (l, r) => [`M${l} 12H${r}`],
    [2],
  );
  for (const i of [1, 3])
    move(
      i,
      i === 1
        ? "14%{transform:translateX(-1.41px) scale(.68)}31%{transform:translateX(4px) scale(1.41)}51%{transform:translateX(-1.09px)}66%{transform:translateX(2px)}83%{transform:translateX(-1px)}"
        : "14%{transform:translateX(-4px) scale(1.42)}31%{transform:translateX(1.11px) scale(.81)}51%{transform:translateX(-2px)}66%{transform:translateX(1.48px) scale(.71)}83%{transform:translateX(.67px)}",
    );
}
{
  const { move, carry, ink } = score("serverless", 2850);
  carry(
    "14%{transform:rotate(-19deg) scale(.89)}38%{transform:rotate(89deg) scale(.69)}62%{transform:rotate(196deg) scale(1.08)}79%{transform:rotate(171deg) scale(.94)}100%{transform:rotate(180deg)}",
    12,
    12,
    { includeExtras: true },
  );
  ink(
    outline.serverless.split('"')[1],
    "0%{opacity:0}14%,72%{opacity:.36}88%{opacity:0}",
    12,
    12,
    2.0833,
  );
  trace(move, 1, 17, 57);
}
