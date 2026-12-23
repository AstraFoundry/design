import { score, trace } from "./score.mjs";
import line from "../data/line.json" with { type: "json" };
{
  const { move, ink } = score("nail", 2160);
  // Two blows drive the tip through the same surface. Only the part
  // above it remains visible; the head follows the end of the shaft.
  const poses = [
    [0, 0],
    [13, 0.22],
    [24, 5.2],
    [31, 4.88],
    [45, 4.88],
    [56, 10.4],
    [66, 10.1],
    [79, 10.1],
    [100, 0],
  ];
  move(
    1,
    poses
      .map(([t, k]) => `${t}%{d:path("M2.116 21.884L${17.743 - k} ${6.257 + k}")}`)
      .join(""),
  );
  move(2, poses.map(([t, k]) => `${t}%{transform:translate(${-k}px,${k}px)}`).join(""));
  for (const [t, x] of [
    [24, 15],
    [56, 10],
  ])
    for (const s of [-1, 1]) {
      const y = 24 - x;
      ink(
        `M${x + 3.65 * s + 1} ${y + 3.65 * s - 1}l${s * 1.24 + 0.81} ${s * 1.24 - 0.81}`,
        `${t - 2}%{opacity:0;transform:scale(.86)}${t + 5}%{opacity:1;transform:scale(.99)}${t + 14}%{opacity:0;transform:scale(1.14)}`,
        x,
        y,
        1.31,
      );
    }
}
{
  const { move } = score("nail-polish", 2160);
  // The bottle occludes the stem until the cap rises.
  const poses = [
    [0, 0, 1],
    [14, 0, 1.24],
    [36, -3, 0.63],
    [53, 3.25, 0.66],
    [68, -0.72, 0.83],
    [81, 0, 1.2],
    [100, 0, 1],
  ];
  move(
    2,
    poses.map(([t, x, k]) => `${t}%{transform:translateX(${x}px) scaleY(${k})}`).join(""),
    12,
    2,
  );
  move(
    1,
    poses
      .map(
        ([t, x, k]) =>
          `${t}%{d:path("M${12 + x} ${t === 0 || t === 100 ? 12 : 2 + 7 * k}L12 19")}`,
      )
      .join(""),
  );
}
{
  const { move } = score("navigation", 2170);
  move(
    1,
    "14%{transform:rotate(-21deg) scale(.83)}34%{transform:rotate(87deg) scale(.79)}49%{transform:rotate(59deg) scale(.8)}62%{transform:rotate(69deg) scale(.77)}81%{transform:rotate(-8deg) scale(.91)}",
    12,
    12,
  );
}
{
  const { move } = score("necklace", 2470, { separateStrokes: true });
  // The clasp stays put. Slide both chain ends along with the pendant.
  const swing = [
    [0, 0, 0],
    [17, -2.45, -0.56],
    [37, 2.61, -0.66],
    [54, -1.87, -0.34],
    [71, 1.26, -0.16],
    [85, -0.63, -0.05],
    [100, 0, 0],
  ];
  for (const [i, s] of [
    [1, -1],
    [2, 1],
  ]) {
    move(
      i,
      swing
        .map(
          ([t, x, y]) =>
            `${t}%{d:path("M${8 + 6 * s} 3Q${8 + 5 * s + x * 0.31} 9 ${8 + 1.5 * s + x} ${10 + y}")}`,
        )
        .join(""),
    );
  }
  move(3, swing.map(([t, x, y]) => `${t}%{transform:translate(${x}px,${y}px)}`).join(""));
  move(
    4,
    "23%{transform:translateX(-.78px)}42%{transform:translateX(.76px)}61%{transform:translateX(-.42px)}80%{transform:translateX(.25px)}",
  );
}
{
  const { move, dot } = score("network", 2210);
  move(
    2,
    "17%{transform:scale(1.18,.61)}26%{transform:scale(.93,1.08)}46%{transform:none}",
    12,
    7,
  );
  for (const [i, x, t] of [
    [3, 6, 13],
    [4, 18, 34],
  ]) {
    const poses = [
      [0, 12, 7.7, 0],
      [7, 12, 9, 1],
      [13, 12, 11, 1],
      [21, x === 6 ? 7.98 : 16.02, 11, 1],
      [25, x, 13, 1],
      [29, x, 14.46, 0],
    ];
    dot(
      12,
      8,
      1.56,
      poses
        .map(
          ([dt, u, v, a]) =>
            `${t + dt}%{transform:translate(${u - 12}px,${v - 8}px);opacity:${a}}`,
        )
        .join(""),
    );
    move(
      i,
      `${t + 27}%{transform:none}${t + 35}%{transform:scale(1.28,1.23)}${t + 44}%{transform:scale(.91)}${t + 58}%{transform:none}`,
      x,
      15,
    );
  }
}
{
  const { move } = score("newspaper", 2210);
  const shell = line.newspaper.match(/<path d="(M7 8.95[^"]+)"/)[1];
  const poses = [
    [0, 1],
    [19, 0.41],
    [34, 0.55],
    [57, 1.02],
    [77, 0.93],
    [100, 1],
  ];
  move(
    3,
    poses
      .map(([t, k]) => {
        const outline = shell.replace(
          /([.\d]+) ([.\d]+)/g,
          (_, x, y) => (x > 7 ? 7 + (x - 7) * k : x) + " " + y,
        );
        return `${t}%{d:path("${outline}")}`;
      })
      .join(""),
  );
  for (const i of [1, 2])
    move(
      i,
      poses
        .map(
          ([t, k]) =>
            `${t}%{transform:scaleX(${k});opacity:${t === 19 || t === 34 ? 0 : 1}}`,
        )
        .join(""),
      7,
      12,
    );
}
{
  const { move } = score("nfc", 2200);
  for (let i = 0; i < 4; i++) {
    const t = 5 + 6 * i;
    move(
      i + 1,
      [t, t + 39]
        .map(
          (k) =>
            `${k}%{opacity:1;transform:none}${k + 11}%{opacity:.08;transform:translateX(-1.98px) scaleY(.68)}${k + 22}%{opacity:1;transform:translateX(.46px) scaleY(1.02)}${k + 33}%{transform:none}`,
        )
        .join(""),
      5 + 4 * i,
      12,
    );
  }
}
{
  const { move, ink } = score("nightstand", 2080, { separateStrokes: true });
  // Pull the upper drawer forward. The base and legs stay rooted.
  const poses = [
    [0, 0],
    [13, -0.52],
    [38, 1.5],
    [58, 1.5],
    [75, -0.34],
    [87, 0.17],
    [100, 0],
  ];
  for (const [i, k] of [
    [2, 1],
    [5, 0.82],
    [6, 0.44],
  ])
    move(i, poses.map(([t, y]) => `${t}%{transform:translateY(${k * y}px)}`).join(""));
  ink(
    "M3.14 4.23H12.86",
    "17%{opacity:0;transform:translateY(-1px) scaleX(.83)}38%,58%{opacity:1;transform:none}75%{opacity:0;transform:translateY(-1px) scaleX(.83)}",
    8,
    4.23,
    1.06,
  );
}
{
  const { move } = score("notebook", 2080);
  const panel = line.notebook.match(/<path d="(M7 6.95[^"]+)"/)[1];
  const poses = [
    [0, 1],
    [15, 0.85],
    [32, 0.3],
    [44, 0.3],
    [65, 1.09],
    [78, 0.96],
    [100, 1],
  ];
  move(
    3,
    poses
      .map(
        ([t, k]) =>
          `${t}%{d:path("${panel.replace(/([.\d]+) ([.\d]+)/g, (_, x, y) => 7 + (x - 7) * k + " " + y)}")}`,
      )
      .join(""),
  );
  trace(move, 1, 57, 16);
  trace(move, 2, 74, 14);
}
{
  const { move, mask, ink } = score("notebook-pen", 2290);
  // The nib and the visible end of each line share the same travel.
  const poses = [
    [0, 0, 0],
    [16, -1.64, -0.58],
    [26, -1.64, 0],
    [44, 3.37, 0],
    [55, 3.37, -1.8],
    [64, -1.64, 3.4],
    [79, 1.39, 3.4],
    [91, 1.39, 1.71],
    [100, 0, 0],
  ];
  move(1, poses.map(([t, x, y]) => `${t}%{transform:translate(${x}px,${y}px)}`).join(""));
  mask("pencil", 1);
  for (const [t, u, y, length] of [
    [26, 44, 12.644, 5.01],
    [64, 79, 16.044, 3.03],
  ])
    ink(
      `M10.816 ${y}h${length}`,
      `0%,100%{stroke-dasharray:7}${t}%{opacity:0;stroke-dashoffset:${length}}${t + 4}%{opacity:1}${u}%{opacity:1;stroke-dashoffset:0}${u + 10}%{opacity:0;stroke-dashoffset:0}`,
      10.816,
      y,
      1.48,
    );
}
