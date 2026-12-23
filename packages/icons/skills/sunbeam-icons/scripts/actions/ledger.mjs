import { pose, score, trace } from "./score.mjs";
// Keep grid rulings inside the open corner, including when an alert
// or a pointer expands into the empty cell.
for (const suffix of [
  "dollar",
  "down",
  "exclamation",
  "export",
  "heart",
  "import",
  "options",
  "pause",
  "pin",
  "question",
  "share",
  "shortcut",
  "spark",
  "star",
  "up",
]) {
  const shortcut = suffix === "shortcut";
  const { move, ink } = pose(
    "table-" + suffix,
    2820,
    [
      [0, 10, 10],
      [15, 7.18, 7.73],
      [34, 10.86, 10.4],
      [51, 8.83, 7.64],
      [72, 10.51, 9.74],
      [84, 9.33, 8.71],
      [100, 10, 10],
    ],
    (x, y) => {
      const rows = [`M3 ${y}H21`, `M${x} 3V${shortcut ? 14 : 21}`];
      return rows;
    },
    suffix === "spark" ? [3, 4] : [2, 3],
  );
  switch (suffix) {
    case "dollar":
      ink(
        "M21 15h-2.5a1.5 1.5 0 0 0 0 3h1a1.5 1.5 0 0 1 0 3h-2.5M19 21v1M19 14v1",
        "0%{opacity:0}14%,76%{opacity:.36}89%{opacity:0}",
        12,
        12,
        2.0833,
      );
      trace(move, 4, 19, 39);
      trace(move, 6, 59, 8);
      trace(move, 5, 68, 9);
      break;
    case "exclamation":
      move(
        4,
        "12%{transform:translateY(1px) scaleY(.51)}29%{transform:translateY(-.56px) scaleY(1.21)}48%{transform:scaleY(.66)}66%{transform:translateY(-.52px) scaleY(1.16)}",
      );
      move(
        5,
        "18%{transform:scale(.46)}36%{transform:scale(1.23)}54%{transform:scale(.74)}76%{transform:scale(1.09)}",
      );
      break;
    case "question":
      trace(move, 5, 14, 48, true);
      move(
        4,
        "12%,35%{transform:scale(.36)}58%{transform:scale(1.24)}71%{transform:scale(.76)}",
      );
      break;
    case "pause":
      for (const i of [4, 5]) {
        const t = i === 4 ? 0 : 14;
        move(
          i,
          `${t + 12}%{transform:scaleY(.42)}${t + 29}%{transform:translateY(-.64px) scaleY(1.16)}${t + 45}%{transform:scaleY(.67)}${t + 59}%{transform:translateY(-.44px)}${t + 71}%{transform:none}`,
        );
      }
      break;
    case "heart":
      move(
        4,
        "14%{transform:scale(.68)}23%{transform:scale(1.09)}34%{transform:scale(.76)}42%{transform:scale(1.04)}62%{transform:scale(.61)}72%{transform:scale(1.09)}82%{transform:scale(.86)}",
        18,
        18.5,
      );
      break;
    case "options":
      move(
        [4, 5, 6, 7, 8, 9, 10],
        "14%{transform:rotate(-17deg) scale(.72)}33%{transform:rotate(87deg) scale(.97)}54%{transform:rotate(142deg) scale(.76)}72%{transform:rotate(191deg) scale(.97)}100%{transform:rotate(180deg)}",
        19,
        19,
      );
      break;
    case "spark":
      move(
        1,
        "14%{transform:rotate(-18deg) scale(.46)}34%{transform:rotate(79deg) scale(1.03)}49%{transform:rotate(114deg) scale(.72)}66%{transform:rotate(192deg) scale(.96)}100%{transform:rotate(180deg)}",
        19,
        19,
      );
      break;
    case "star":
      move(
        4,
        "15%{transform:rotate(-14deg) scale(.61)}37%{transform:rotate(66deg) scale(.91)}54%{transform:rotate(147deg) scale(.68)}71%{transform:rotate(241deg) scale(.89)}100%{transform:rotate(360deg)}",
        17.8,
        18.5,
      );
      break;
    case "pin":
      move(
        [4, 5],
        "15%{transform:translateY(.62px) scale(.73)}36%{transform:translateY(-1.79px) scale(.74,.86)}52%{transform:translateY(.86px) scale(1.09,.77)}68%{transform:translateY(-.73px) scale(.86)}",
        19,
        18,
      );
      break;
    default: {
      const [dx, dy] = {
        down: [0, 1],
        up: [0, -1],
        export: [1, 0],
        import: [0, -1],
        share: [1, -1],
        shortcut: [1, -1],
      }[suffix];
      const slide = (k, s) => `translate(${dx * k}px,${dy * k}px) scale(${s})`;
      move(
        [4, 5],
        `14%{transform:${slide(-1.19, 0.66)}}33%{transform:${slide(1.16, 0.76)}}48%{transform:${slide(-0.68, 0.91)}}66%{transform:${slide(0.83, 0.81)}}81%{transform:${slide(-0.31, 0.94)}}`,
        shortcut ? 4.5 : 19,
        shortcut ? 19.5 : 19,
      );
    }
  }
}
pose(
  "table-row",
  2720,
  [
    [0, 10, 10],
    [15, 7.37, 7.47],
    [37, 15.74, 13.11],
    [52, 11.33, 9.64],
    [71, 13.64, 7.91],
    [84, 9.31, 10.68],
    [100, 10, 10],
  ],
  (y, x) => {
    const at = (n) => 3 + ((y - 3) * n) / 7;
    return [
      `M9 3L3 ${at(6)}`,
      `M14 3L7 ${y}`,
      `M19 3L12 ${y}`,
      `M21 ${at(3)}L17 ${y}`,
      `M3 ${y}H21`,
      `M${x} ${y}V21`,
    ];
  },
  [2, 3, 4, 5, 6, 7],
);

{
  const { move, carry } = score("tag-starred", 2620);
  carry(
    "16%{transform:rotate(9deg)}34%{transform:rotate(-14deg)}53%{transform:rotate(7deg)}71%{transform:rotate(-4deg)}",
    7.5,
    7.5,
  );
  move(
    3,
    "13%{transform:scale(.54) rotate(-12deg)}38%{transform:scale(1.16) rotate(64deg)}59%{transform:scale(.72) rotate(142deg)}79%{transform:scale(1.08) rotate(227deg)}100%{transform:rotate(360deg)}",
    12.5,
    12.8,
  );
}
for (const [dir, axis, sign] of [
  ["down", "Y", 1],
  ["up", "Y", -1],
  ["left", "X", -1],
  ["right", "X", 1],
]) {
  const { move, carry } = score("tags-chevron-" + dir, 2460);
  function slide(a) {
    return a.map(([t, x]) => `${t}%{transform:translate${axis}(${x * sign}px)}`).join("");
  }
  move(
    2,
    slide([
      [14, -2.63],
      [31, 2.94],
      [49, -1.92],
      [66, 2.17],
      [82, -0.69],
    ]),
  );
  carry(
    slide([
      [18, -0.62],
      [37, 1.06],
      [54, -0.43],
      [73, 0.64],
    ]),
  );
}
