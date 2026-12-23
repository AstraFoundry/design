import { score, pose } from "./score.mjs";
// Shaft and both wings use the same moving point at the door.
pose(
  "login",
  2480,
  [
    [0, 8, 21],
    [16, 9.37, 22],
    [32, 7.25, 21.81],
    [47, 7.25, 16.32],
    [63, 9.34, 20.71],
    [78, 7.68, 21.7],
    [100, 8, 21],
  ],
  (x, u) => [`M${u} 12H${x}M${x + 3} 9L${x} 12l3 3`],
  [2],
);
{
  const { carry, move } = score("lollipop", 2660);
  carry(
    "15%{transform:rotate(-9deg) scale(.91)}36%{transform:translate(-1px,-1.13px) rotate(10deg) scale(.95)}58%{transform:rotate(-7deg) scale(.93)}76%{transform:rotate(3deg)}",
    12,
    12,
  );
  move(
    [2, 3, 4, 5],
    "13%{transform:rotate(-21deg)}32%{transform:rotate(107deg)}56%{transform:rotate(289deg)}74%{transform:rotate(377deg)}86%{transform:rotate(354deg)}100%{transform:rotate(360deg)}",
    14,
    10,
  );
}
{
  const { move } = score("loop", 2560);
  move(
    [1, 2],
    "15%{transform:rotate(16deg) scale(.94)}36%{transform:rotate(-107deg) scale(.85)}56%{transform:rotate(-264deg) scale(.92)}74%{transform:rotate(-374deg) scale(.96)}87%{transform:rotate(-354deg)}100%{transform:rotate(-360deg)}",
    12,
    12,
  );
}
// Keep the blossom attached to its stem while each petal opens.
pose(
  "macro",
  2740,
  [
    [0, 12, 11, 5, 3],
    [15, 10.7, 12.6, 2.84, 6.23],
    [35, 13.2, 10.5, 6.48, 1.94],
    [51, 11.44, 11.13, 4.16, 4.02],
    [69, 12.6, 10.7, 5.85, 2.2],
    [100, 12, 11, 5, 3],
  ],
  (x, y, w, t) => [
    `M12 21Q12 13 ${x} ${y}`,
    `M${x} ${y}Q${x - w} ${y} ${x - w} ${t + 3}V${t}L${x - w * 0.4} ${t + 2}L${x} ${t}L${x + w * 0.4} ${t + 2}L${x + w} ${t}v3Q${x + w} ${y} ${x} ${y}Z`,
  ],
  [4, 5],
);
{
  const { move } = score("magnetic", 2530);
  for (const s of [-1, 1]) {
    const t = s === 1 ? 15 : 4;
    move(
      s === 1 ? [2, 5] : [3, 4],
      `${t}%{transform:none}${t + 13}%{transform:scale(.61,.83)}${t + 31}%{transform:scale(1.12,1.16)}${t + 46}%{transform:scale(.83,.91)}${t + 62}%{transform:scale(1.06,1.05)}`,
      12,
      12,
    );
  }
}
{
  const { move } = score("mail-bitcoin", 2630);
  move(
    2,
    "19%{transform:scaleY(.42)}38%{transform:scaleY(1.27)}56%{transform:scaleY(.72)}74%{transform:scaleY(1.08)}",
    12,
    7,
  );
  move(
    [3, 4, 5, 6, 7],
    "14%{transform:scale(1.12,.78)}31%{transform:translateY(-1.07px) scale(.21,.92)}46%{transform:translate(-.21px,-.48px) scale(.96)}63%{transform:translateY(-.16px) scale(.32,.92)}78%{transform:scale(1.11,.87)}",
    19,
    18,
  );
}
{
  const { move } = score("mail-fast", 2410);
  move(
    [3, 4],
    "16%{transform:translateX(-.69px) skewX(4deg)}34%{transform:translateX(1.67px) skewX(-16deg) scale(.88)}52%{transform:translateX(1px) skewX(-9deg) scale(.97)}70%{transform:translateX(-.36px) skewX(3deg)}",
    15,
    12,
  );
  for (const j of [1, 2]) {
    const t = j * 7;
    move(
      j,
      `${t}%{transform:scaleX(.24)}${t + 16}%{transform:scaleX(1.29)}${t + 32}%{transform:translateX(1px) scaleX(.63)}${t + 43}%{transform:scaleX(1.28)}${t + 60}%{transform:scaleX(.81)}`,
      3,
      7,
    );
  }
}
{
  const { move } = score("mail-forward", 2430);
  move(
    2,
    "17%{transform:scaleY(1.2)}34%{transform:scaleY(.36)}55%{transform:scaleY(.79)}72%{transform:scaleY(1.1)}",
    12,
    6,
  );
  const stages = [
    [0, 15, 21],
    [17, 14.8, 19.5],
    [35, 15, 22.37],
    [49, 18.14, 22.34],
    [65, 15.42, 20.35],
    [78, 15, 21.57],
    [100, 15, 21],
  ];
  move(3, stages.map(([t, l, r]) => `${t}%{d:path("M${l} 18H${r}")}`).join(""));
  move(4, stages.map(([t, , r]) => `${t}%{transform:translateX(${r - 21}px)}`).join(""));
}
// The two folds meet the moving V exactly two thirds down its sides.
pose(
  "mail-opened",
  2660,
  [
    [0, 3, 15],
    [15, 5.7, 16.1],
    [36, 1.67, 12.3],
    [53, 2.56, 13.5],
    [71, 4.32, 15.7],
    [100, 3, 15],
  ],
  (a, b) => [
    `M3 9L12 ${b}L21 9L12 ${a}Z`,
    `M3 19L9 ${9 + ((b - 9) * 2) / 3}M15 ${9 + ((b - 9) * 2) / 3}L21 19`,
  ],
  [1, 3],
);
pose(
  "man",
  2690,
  [
    [0, 12, 9, 5, 11, 19, 11, 10, 14],
    [16, 11, 9.6, 4, 9, 18, 12, 8, 14],
    [32, 12, 8.85, 5, 6, 21, 6, 7, 17],
    [47, 12.7, 9.6, 6, 12, 20, 4, 10, 16],
    [61, 12, 9, 5, 11, 21, 7, 10, 14],
    [75, 12, 9, 5, 11, 18, 4, 10, 14],
    [100, 12, 9, 5, 11, 19, 11, 10, 14],
  ],
  (x, y, a, b, c, d, l, r) => [
    `M${l} 21L${x - 2} 16H${x + 2}L${r} 21`,
    `M${x - 2} 16L${x - 3} ${y}h6L${x + 2} 16`,
    `M${a} ${b}Q${x - 5} ${y} ${x - 3} ${y}M${x + 3} ${y}Q${x + 6} ${y} ${c} ${d}`,
    `M${x - 2} ${y - 5}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`,
  ],
);
{
  const { dot } = score("manual-gearbox", 2860);
  // Travel through neutral between first, second and third.
  dot(
    5,
    6,
    2.37,
    "7%{opacity:0}16%{opacity:1;transform:none}32%,39%{transform:translateY(12px)}49%{transform:translateY(6px)}62%{transform:translate(7px,6px)}73%,82%{opacity:1;transform:translateX(7px)}93%,100%{opacity:0;transform:translateX(7px)}",
  );
}
