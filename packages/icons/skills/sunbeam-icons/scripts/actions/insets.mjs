import { pose, score, trace } from "./score.mjs";
for (const side of ["top", "bottom"])
  for (const end of ["left", "right"]) {
    const { move } = score(`square-corner-${side}-${end}`, 2730);
    const x = end === "left" ? 1 : -1,
      y = side === "top" ? 1 : -1;
    move(
      2,
      `13%{transform:translate(${-x * 1.12}px,${-y * 1.12}px) scale(.73)}34%{transform:translate(${x * 5.41}px,${y * 5.41}px) scale(.81)}49%{transform:translate(${x * 3.72}px,${y * 3.72}px) scale(.67)}65%{transform:translate(${x * 0.37}px,${y * 0.37}px) scale(1.01)}81%{transform:translate(${x * 1.47}px,${y * 1.47}px) scale(.89)}`,
      12 - 4 * x,
      12 - 4 * y,
    );
    move(
      1,
      `14%{transform:translate(${x * 0.57}px,${y * 0.57}px) scale(.91)}36%{transform:scale(1.08)}53%{transform:scale(.89)}73%{transform:scale(1.03)}`,
      12,
      12,
    );
  }
{
  const { move, carry } = score("square-dashed-top-solid", 2790);
  // Fold the frame towards the bottom edge. The dashes fade in
  // travelling pairs, with the top edge always fully opaque.
  carry(
    "14%{transform:translateY(1.14px) scale(.78,1.05)}34%{transform:scale(1.04,.59)}54%{transform:translateY(-1px) scale(.87,.96)}71%{transform:scale(.96,.78)}84%{transform:scale(1.02,1.04)}",
    12,
    18,
  );
  for (const [j, ids] of [
    [7, 4],
    [5, 2],
    [8, 3],
    [9, 1],
  ].entries()) {
    const t = j * 8;
    move(
      ids,
      `${t + 5}%{opacity:1}${t + 17}%{opacity:.21;transform:scale(.65)}${t + 33}%{opacity:1;transform:scale(1.12)}${t + 47}%{transform:none}`,
    );
  }
}
{
  // Keep each hatch anchored at the divider or inside the outer
  // outline. The footprint expands smoothly as the divider moves.
  pose(
    "square-half",
    2860,
    [
      [0, 12],
      [14, 15.72],
      [34, 6.62],
      [53, 13.91],
      [69, 8.11],
      [84, 12.87],
      [100, 12],
    ],
    (x) => [
      `M${x} 4V20`,
      `M${x} 13L19.5 5.5`,
      `M${x} 18L20 10`,
      `M${x + (20 - x) * 0.375} 20L20 15`,
      `M${x} 8L${(x + 20) / 2} 4`,
    ],
    [1, 3, 4, 5, 6],
  );
}
for (const rotated of [false, true]) {
  const prefix = rotated ? "square-rotated-" : "square-";
  {
    const { move } = score(prefix + "asterisk", 2670);
    move(
      [2, 3, 4],
      "14%{transform:rotate(-26deg) scale(.63)}32%{transform:rotate(82deg) scale(1.29)}51%{transform:rotate(212deg) scale(.74)}69%{transform:rotate(377deg) scale(1.16)}81%{transform:rotate(353deg) scale(.94)}100%{transform:rotate(360deg)}",
      12,
      12,
    );
    move(
      1,
      rotated
        ? "16%{transform:rotate(9deg) scale(.86)}39%{transform:rotate(-51deg) scale(1.06)}57%{transform:rotate(-39deg)}73%{transform:rotate(-96deg) scale(.91)}100%{transform:rotate(-90deg)}"
        : "16%{transform:scale(.88)}38%{transform:scale(1.04,.89)}56%{transform:scale(.89,1.06)}71%{transform:scale(1.04)}",
      12,
      12,
    );
  }
  {
    const { move, carry } = score(prefix + "forbid", 2390);
    carry(
      "14%{transform:scale(.87)}33%{transform:translateX(-1.89px) rotate(-7deg) scale(.86)}48%{transform:translateX(1.61px) rotate(5deg) scale(.92)}62%{transform:translateX(-.81px) rotate(-3deg)}76%{transform:translateX(.39px)}",
      12,
      12,
    );
    trace(move, 2, 16, 43, rotated);
  }
}
for (const name of ["square-percentage", "square-rounded-percentage"]) {
  const { move } = score(name, 2710);
  trace(move, 2, 28, 41);
  for (const [j, i] of [3, 4].entries()) {
    const t = j * 21;
    move(
      i,
      `${t + 12}%{transform:scale(.43)}${t + 24}%{transform:scale(1.64)}${t + 41}%{transform:scale(.67)}${t + 56}%{transform:scale(1.12)}${t + 71}%{transform:none}`,
    );
  }
  move(
    1,
    "14%{transform:scale(.89) rotate(-7deg)}37%{transform:scale(1.03) rotate(8deg)}53%{transform:scale(.96) rotate(-4deg)}73%{transform:rotate(2deg)}",
  );
}
{
  const { move, ink } = score("square-rotated", 2870);
  move(
    1,
    "16%{transform:rotate(-12deg) scale(.83)}34%{transform:rotate(51deg) scale(.89,1.16)}53%{transform:rotate(89deg) scale(.76)}71%{transform:rotate(186deg) scale(1.03)}84%{transform:rotate(176deg) scale(.94)}100%{transform:rotate(180deg)}",
    12,
    12,
  );
  ink(
    "M7 12l5 -5l5 5l-5 5Z",
    "17%{opacity:0;transform:scale(.17)}39%{opacity:.65;transform:rotate(-45deg) scale(.81)}58%{opacity:.89;transform:rotate(-91deg) scale(.61)}73%{opacity:0;transform:scale(.28) rotate(-135deg)}",
    12,
    12,
    1.66,
  );
}
pose(
  "square-rounded",
  2770,
  [
    [0, 9, 9, 0.8],
    [14, 9.89, 5.32, 0.89],
    [35, 6.51, 10.37, 0.62],
    [51, 7.86, 7.86, 0.55228],
    [68, 9.69, 8.52, 0.94],
    [83, 8.49, 9.34, 0.74],
    [100, 9, 9, 0.8],
  ],
  (x, y, k) => [
    `M12 ${12 - y}C${12 + x * k} ${12 - y} ${12 + x} ${12 - y * k} ${12 + x} 12S${12 + x * k} ${12 + y} 12 ${12 + y}S${12 - x} ${12 + y * k} ${12 - x} 12S${12 - x * k} ${12 - y} 12 ${12 - y}`,
  ],
);
