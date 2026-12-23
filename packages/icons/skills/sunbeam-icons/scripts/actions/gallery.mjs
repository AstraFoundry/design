import { score } from "./score.mjs";
import line from "../data/line.json" with { type: "json" };

// Turn a carousel page edge-on as it enters the stack. Keep the weight
// of all four corners constant as the distance between them changes.
for (const horizontal of [true, false]) {
  const family = horizontal ? "gallery-horizontal" : "gallery-vertical";
  for (const end of [false, true]) {
    const name = family + (end ? "-end" : "");
    const { move } = score(name, end ? 1870 : 2060);
    const card = line[name]
      .split("</defs>")
      .at(-1)
      .match(/<path d="[^"]+"/g)
      .at(-1)
      .split('"')[1];
    const centre = end ? 15 : 12;
    const slide = (x, scale, height = 1) =>
      card.replace(/([.\d]+) ([.\d]+)/g, (_, a, b) => {
        const map = (v) => +(x + (v - centre) * scale).toFixed(3);
        const rise = (v) => +(12 + (v - 12) * height).toFixed(3);
        return horizontal ? map(a) + " " + rise(b) : rise(a) + " " + map(b);
      });
    // Each row specifies a centre, width and height for all three cards.
    // A neighbouring card seen edge-on has zero width and reads as a line.
    const poses = end
      ? [
          [0, [2, 0, 10 / 18], [6, 0, 14 / 18], [15, 1, 1]],
          [14, [2.5, 0, 0.59], [7, 0, 0.81], [16, 1, 1]],
          [40, [2, 0, 0.68], [10, 0.78, 1], [19, 0.32, 0.78]],
          [57, [2, 0, 0.68], [10, 0.78, 1], [19, 0.32, 0.78]],
          [83, [2.28, 0, 0.6], [6.7, 0, 0.8], [15.7, 1.03, 1]],
          [100, [2, 0, 10 / 18], [6, 0, 14 / 18], [15, 1, 1]],
        ]
      : [
          [0, [2, 0, 1], [12, 1, 1], [22, 0, 1]],
          [13, [2.86, 0, 0.91], [13.12, 0.93, 1], [22, 0, 1]],
          [38, [1.68, 0, 0.49], [7, 0.37, 0.81], [17, 0.74, 1]],
          [53, [1.68, 0, 0.49], [7, 0.37, 0.81], [17, 0.74, 1]],
          [78, [6, 0.6, 1], [15, 0.48, 0.89], [21.85, 0, 0.67]],
          [100, [2, 0, 1], [12, 1, 1], [22, 0, 1]],
        ];
    for (const [i, index] of [
      [1, 1],
      [2, end ? 2 : 3],
      [3, end ? 3 : 2],
    ]) {
      move(
        i,
        poses.map((row) => `${row[0]}%{d:path("${slide(...row[index])}")}`).join(""),
      );
    }
  }
}
{
  const { move } = score("gallery-thumbnails", 2130);
  for (let i = 0; i < 3; i++) {
    const t = 4 + i * 24;
    move(
      i + 1,
      `${t}%{transform:none}${t + 9}%,${t + 18}%{transform:scaleX(1.57) translateY(-1px)}${t + 29}%{transform:none}`,
    );
  }
  move(
    4,
    "15%{transform:translateX(-2.1px) scale(.87,.86)}38%{transform:translateY(-.63px)}62%{transform:translateX(2.1px) scale(.87,.86)}82%{transform:scale(1.04,.99)}",
  );
}
{
  const { move } = score("gallery-view", 2200);
  move(1, "21%,36%{transform:translateX(-3px)}56%,70%{transform:translateX(3px)}");
  move(2, "21%,36%{transform:translateX(3px)}56%,70%{transform:translateX(2px)}");
  move(3, "24%,37%{transform:translateY(3.1px)}57%,72%{transform:translateY(-3.1px)}");
}
for (const axis of ["X", "Y"]) {
  const { move } = score(axis === "X" ? "gap-horizontal" : "gap-vertical", 1730);
  // The measured gap always leaves the same clearance at either end.
  const poses = [
    [0, 0],
    [18, 1.54],
    [41, -4],
    [54, -4],
    [75, 1.01],
    [88, -0.42],
    [100, 0],
  ];
  for (const sign of [-1, 1])
    move(
      sign === 1 ? 3 : 2,
      poses.map(([t, w]) => `${t}%{transform:translate${axis}(${w * sign}px)}`).join(""),
    );
  move(
    1,
    poses.map(([t, w]) => `${t}%{transform:scale${axis}(${(5.5 + w) / 5.5})}`).join(""),
  );
}
