import { score } from "./score.mjs";

// Share the tick marks of a chart with its data, keeping the horizontal
// or vertical axis fixed. Never let the largest value grow past the plot.
function plotBars(move, vertical, baseline, parts, lag = 13) {
  const dim = vertical ? "Y" : "X";
  parts.forEach((i, j) => {
    const t = j * lag;
    move(
      i,
      `${t}%{transform:none}${t + 18}%{transform:scale${dim}(.18)}${t + 42}%{transform:scale${dim}(1.035)}${t + 53}%{transform:scale${dim}(.94)}${t + 67}%{transform:none}`,
      baseline,
      baseline,
    );
  });
}
for (const [type, vertical, base] of [
  ["bar", true, 18],
  ["bar-horizontal", false, 6],
  ["bar-increasing", false, 7],
  ["bar-decreasing", false, 7],
  ["column-increasing", true, 18],
  ["column-decreasing", true, 18],
]) {
  const { move } = score("chart-" + type, 1570);
  plotBars(move, vertical, base, type.endsWith("decreasing") ? [3, 2, 1] : [1, 2, 3]);
}
for (const vertical of [false, true]) {
  const { move } = score(vertical ? "chart-column-stacked" : "chart-bar-stacked", 1780);
  const dim = vertical ? "Y" : "X";
  // Keep the two-unit gutter constant while the first series shrinks.
  // The second series rides the moving endpoint of the first.
  const lengths = vertical ? [5, 8, 4] : [7, 9, 5];
  lengths.forEach((length, i) => {
    const t = i * 11,
      at = vertical ? 18 : 6;
    const first = `${t}%{transform:none}${t + 16}%,${t + 28}%{transform:scale${dim}(.34)}${t + 46}%{transform:none}`;
    move(5 + i, first, at, at);
    const dx = length * 0.66 * (vertical ? 1 : -1);
    const upper = `${t}%{transform:translate${dim}(0px) scale${dim}(1)}${t + 16}%,${t + 28}%{transform:translate${dim}(${dx}px) scale${dim}(.18)}${t + 46}%{transform:translate${dim}(0px) scale${dim}(.18)}${t + 61}%{transform:translate${dim}(0px) scale${dim}(1.06)}${t + 73}%{transform:none}`;
    const pivot = at + (length + 2) * (vertical ? -1 : 1);
    move(i + 1, upper, pivot, pivot);
  });
}
{
  const { move, mask } = score("chart-average", 1760);
  plotBars(move, true, 18, [3, 4, 5], 8);
  move(
    1,
    "16%{transform:translateY(5px)}37%{transform:translateY(2px)}63%{transform:translateY(-3px)}79%{transform:translateY(.61px)}",
  );
  mask("avg", 1);
}
{
  const { move } = score("chart-area", 1710);
  move(
    1,
    "17%{transform:scaleY(.23)}43%{transform:scaleY(.78) skewX(-4deg)}61%{transform:scaleY(1.09)}77%{transform:scaleY(.91)}",
    12,
    17,
  );
}
{
  const { move } = score("chart-boxplot", 1690);
  for (let i = 0; i < 2; i++) {
    const t = i * 16;
    const height = i ? 13 : 11;
    move(
      i + 1,
      `${t}%{transform:none}${t + 16}%{transform:translateY(-2.26px)}${t + 39}%{transform:translateY(2px)}${t + 58}%{transform:translateY(-.6px)}${t + 78}%{transform:none}`,
    );
    move(
      3 + i * 2,
      `${t}%{transform:none}${t + 19}%{transform:scaleY(.76)}${t + 46}%{transform:scaleY(1.09)}${t + 71}%{transform:none}`,
      12,
      height,
    );
  }
}
{
  const { move } = score("chart-bubble", 1850);
  for (const [i, t, s] of [
    [2, 0, 0.46],
    [3, 17, 0.67],
    [4, 35, 1.6],
  ]) {
    move(
      i,
      `${t}%{transform:none}${t + 16}%{transform:scale(${s})}${t + 31}%{transform:scale(${s > 1 ? 0.62 : 1.14})}${t + 46}%{transform:scale(${s > 1 ? 1.16 : 0.92})}${t + 60}%{transform:none}`,
    );
  }
}
{
  const { move } = score("chart-candlestick", 1910);
  for (let i = 0; i < 3; i++) {
    const t = i * 15,
      x = 5 + i * 7,
      y = [11, 7.5, 10][i];
    move(
      i + 1,
      `${t}%{transform:none}${t + 18}%{transform:scaleY(.42)}${t + 45}%{transform:scaleY(1.13)}${t + 61}%{transform:none}`,
      x,
      y,
    );
    move(
      i + 4,
      `${t}%{transform:none}${t + 15}%{transform:scaleY(.26)}${t + 34}%{transform:translateY(1.35px) scaleY(.84)}${t + 48}%{transform:translateY(-.61px) scaleY(1.15)}${t + 65}%{transform:none}`,
      x,
      y,
    );
  }
}
for (const pie of [true, false]) {
  const { move } = score(pie ? "chart-pie" : "chart-donut", 1700);
  // Pull each sector out along its own bisector and reassemble.
  const directions = pie
    ? [
        [1, -1],
        [-1, 1],
      ]
    : [
        [1, -1],
        [0.67, 1],
        [-1, -0.4],
      ];
  directions.forEach(([x, y], i) => {
    const t = i * 10;
    move(
      i + 1,
      `${t}%{transform:none}${t + 19}%{transform:translate(${-x}px,${-y}px)}${t + 39}%,${t + 49}%{transform:translate(${1.32 * x}px,${1.32 * y}px)}${t + 67}%{transform:translate(${-0.24 * x}px,${-0.24 * y}px)}${t + 78}%{transform:none}`,
    );
  });
}
for (const pyramid of [true, false]) {
  const { move, dot } = score(pyramid ? "chart-pyramid" : "chart-funnel", 1690);
  for (let i = 0; i < 2; i++) {
    const t = (pyramid ? 1 - i : i) * 26;
    move(
      i + 1,
      `${t}%{transform:none}${t + 18}%{transform:scaleX(.12)}${t + 38}%{transform:scaleX(1.03)}${t + 58}%{transform:none}`,
      12,
      12,
    );
  }
  for (const side of [-1, 1])
    dot(
      12 + side * 3,
      pyramid ? 18.31 : 7,
      .83,
      `0%{opacity:0}11%{opacity:1}36%{transform:translate(${-side * 1.25}px,${pyramid ? -5 : 6}px)}65%{opacity:.93;transform:translate(${-side * 1.78}px,${pyramid ? -10 : 11}px)}74%{opacity:0;transform:translate(${-side * 1.78}px,${pyramid ? -10 : 11}px)}`,
    );
}
{
  const { move } = score("chart-gantt", 1970);
  // A delayed first task pushes the second one back. The last task
  // compresses against the deadline before all three dates reset.
  move(
    1,
    "18%,42%{transform:scaleX(1.39)}62%{transform:scaleX(.77)}86%{transform:none}",
    2,
    3,
  );
  move(
    2,
    "12%{transform:none}32%,48%{transform:translateX(3.46px)}71%{transform:translateX(-1.6px)}",
    7,
    10,
  );
  move(
    3,
    "28%{transform:none}47%,56%{transform:scaleX(.58)}76%{transform:scaleX(1.17)}",
    22,
    17,
  );
}
{
  const { move } = score("chart-histogram", 1720);
  // The two interior lines start at the tops of the shorter bars.
  const bins = (a, b, c) =>
    `d:path("M3 21V${a + 1.35}Q3 ${a} 4.35 ${a}H9V${b + 1.35}Q9 ${b} 10.35 ${b}H13.65Q15 ${b} 15 ${b + 1.35}V${c}H19.65Q21 ${c} 21 ${c + 1.35}V21Z")`;
  const poses = [
    [0, 12, 3, 8],
    [18, 17, 12, 16],
    [36, 9, 6, 15],
    [57, 12, 4, 6],
    [78, 15, 8, 12],
    [100, 12, 3, 8],
  ];
  move(2, poses.map(([t, a, b, c]) => `${t}%{${bins(a, b, c)}}`).join(""));
  move(1, poses.map(([t, a, , c]) => `${t}%{d:path("M9 ${a}V21M15 ${c}V21")}`).join(""));
}
{
  const { move, dot } = score("chart-network", 1800);
  move(
    1,
    "0%,100%{stroke-dasharray:1.15 1.15;stroke-dashoffset:0}18%{stroke-dashoffset:1.15}77%{stroke-dashoffset:0}",
  );
  for (const [x, y, t] of [
    [12, 5, 3],
    [5, 18, 27],
    [19, 18, 51],
  ]) {
    dot(
      x,
      y,
      1.23,
      `${t}%{opacity:0;transform:scale(.2)}${t + 14}%{opacity:1;transform:scale(1.27)}${t + 31}%{opacity:0;transform:scale(.35)}`,
    );
  }
}
{
  const { move } = score("chart-quadrant", 1700);
  for (const [i, x, y, t] of [
    [1, 6, 5.5, 0],
    [2, -5.5, 7, 10],
    [4, -6, -6.5, 20],
    [3, 7, -5.5, 30],
  ]) {
    move(
      i,
      `${t}%{transform:none}${t + 19}%{transform:translate(${x * 0.51}px,${y * 0.51}px) scale(.52)}${t + 39}%{transform:translate(${-x * 0.19}px,${-y * 0.19}px) scale(1.12)}${t + 59}%{transform:none}`,
    );
  }
}
{
  const { move, ink } = score("chart-radar", 1880);
  move(
    1,
    "15%{transform:scale(.38)}45%{transform:scale(1.52)}72%{transform:scale(.84)}",
    12,
    12,
  );
  ink(
    "M12 12V4.61",
    "0%{opacity:0;transform:rotate(0deg)}12%,76%{opacity:1}91%{opacity:0;transform:rotate(360deg)}",
    12,
    12,
    1.5,
  );
}
{
  const { move } = score("chart-scatter", 1830);
  for (const [i, t, dy] of [
    [1, 0, 3],
    [2, 10, 9],
    [3, 19, 4.5],
    [4, 29, 14.5],
    [5, 34, 9],
  ]) {
    move(
      i,
      `${t}%{transform:none}${t + 16}%{transform:translateY(${dy}px) scale(.48)}${t + 39}%{transform:translateY(-.93px) scale(1.08)}${t + 51}%{transform:translateY(.3px)}${t + 64}%{transform:none}`,
    );
  }
}
{
  const { move } = score("chart-waterfall", 1860);
  for (const [i, base, delay] of [
    [1, 18, 0],
    [2, 11, 16],
    [3, 2, 32],
    [4, 9, 48],
  ]) {
    move(
      i,
      `12%,${delay + 13}%{transform:scaleY(.03)}${delay + 32}%{transform:scaleY(1.02)}${delay + 44}%{transform:none}`,
      12,
      base,
    );
  }
}
