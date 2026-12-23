import { score } from "./score.mjs";
import line from "../data/line.json" with { type: "json" };

// Project the actual rounded contours onto new bounds. Resizing a screen
// or a pane must not also stretch the stroke or change the gutter.
function panels(name, ms, poses) {
  const { move } = score(name, ms);
  const paths = [...line[name].matchAll(/<path d="([^"]+)"/g)];
  const round = (n) => +n.toFixed(3);
  for (const [i, [, d]] of paths.entries()) {
    const [x0, x1, y0, y1] = poses[0][i + 1];
    move(
      i + 1,
      poses
        .map((row) => {
          const [left, right, top, bottom] = row[i + 1];
          const shape = d.replace(
            /([.\d]+) ([.\d]+)/g,
            (_, x, y) =>
              round(left + ((x - x0) * (right - left)) / (x1 - x0)) +
              " " +
              round(top + ((y - y0) * (bottom - top)) / (y1 - y0)),
          );
          return `${row[0]}%{d:path("${shape}")}`;
        })
        .join(""),
    );
  }
}
{
  const { move, ink } = score("laptop", 2100);
  // The lower hinge stays above the base, even seen edge-on.
  const lid = line.laptop.match(/<path d="([^"]+)"/)[1];
  const frames = [
    [0, 4, 16],
    [12, 3.14, 16],
    [39, 15.1, 17.65],
    [52, 15.1, 17.65],
    [77, 2.63, 16],
    [89, 5.01, 16],
    [100, 4, 16],
  ];
  move(
    1,
    frames
      .map(([t, top, bottom]) => {
        const d = lid.replace(
          /([.\d]+) ([.\d]+)/g,
          (_, x, y) => x + " " + (top + ((y - 4) * (bottom - top)) / 12).toFixed(3),
        );
        return `${t}%{d:path("${d}")}`;
      })
      .join(""),
  );
  ink(
    "M9 10H15",
    "68%{opacity:0;transform:scaleX(.16)}81%{opacity:1;transform:none}96%{opacity:0;transform:scaleX(.61)}",
    12,
    10,
    1.58,
  );
}
{
  const { move } = score("lasso", 2040);
  // Tighten around the knot, then cast the loop wide again.
  const loops = [
    [0, 1],
    [15, 1.02],
    [39, 0.51],
    [49, 0.51],
    [72, 1.04],
    [87, 0.91],
    [100, 1],
  ];
  move(
    1,
    loops
      .map(([t, k]) => {
        const x = 5.05 + (3.171 - 5.05) * k,
          y = 15.95 + (12.595 - 15.95) * k;
        return `${t}%{d:path("M4.25 14.68L${x} ${y}A${10 * k} ${6.7 * k} 0 1 1 ${6.5 + 0.805 * k} ${15.566 - 0.2 * k}L6.5 15.566")}`;
      })
      .join(""),
  );
  move(
    3,
    '0%,100%{d:path("M5.05 17.45Q5.05 20.8 7.9 22")}39%,49%{d:path("M5.05 17.45Q9.5 22 17 20.9")}72%{d:path("M5.05 17.45Q3.1 21.74 6 22")}87%{d:path("M5.05 17.45Q6 20.66 9.14 22")}',
  );
}
{
  const { move, mask } = score("lasso-select", 2260);
  move(
    1,
    "16%{transform:translate(1px,1px)}38%,59%{transform:translate(-4.66px,-5.24px)}47%{transform:translate(-4.66px,-5.24px) scale(.76)}79%{transform:translate(.47px,-.77px)}",
    12.647,
    12.647,
  );
  mask("pointer", 1);
  move(
    2,
    "15%{transform:none}42%,60%{transform:scale(.79,.81)}82%{transform:none}",
    5.05,
    15.95,
  );
  mask("loop", 2);
  move(
    4,
    '0%,100%{d:path("M5.05 17.45Q5.05 20.8 7.9 22")}44%,60%{d:path("M5.05 17.45Q7 22.2 13.5 21")}',
  );
}
{
  const { move } = score("laugh", 1870);
  // Two short laughs with a blink. Keep the face completely still.
  move(
    1,
    "14%{transform:scaleY(.68)}23%,37%{transform:translateY(-.23px) scale(1.18,.28)}47%{transform:scaleY(.81)}58%,69%{transform:translateY(-.32px) scale(1.11,.29)}81%{transform:scaleY(1.07)}",
  );
  const poses = [
    [0, 4.5, 13, 4.5],
    [13, 3.81, 14, 1.94],
    [29, 5.64, 11.83, 6.95],
    [45, 4.66, 13.74, 3.52],
    [60, 5.43, 11.96, 6.39],
    [76, 4.38, 13.27, 3.74],
    [100, 4.5, 13, 4.5],
  ];
  move(
    2,
    poses
      .map(
        ([t, w, y, h]) =>
          `${t}%{d:path("M${12 - w} ${y}H${12 + w}A${w} ${h} 0 0 1 ${12 - w} ${y}Z")}`,
      )
      .join(""),
  );
}
{
  const { move } = score("laundry-basket", 1910, { separateStrokes: true });
  // Tuck the loose fabric below the rim and let it spring back.
  move(
    2,
    '0%,100%{d:path("M4 5Q4 2 7 3Q11 0 12 5")}19%{d:path("M4 5Q5 .37 8 2Q11 1 12 5")}41%,52%{d:path("M4 5Q5 5 8 5Q11 5 12 5")}73%{d:path("M4 5Q4.5 .32 8 1.96Q10 1.11 12 5")}88%{d:path("M4 5Q4 3 7 3.8Q11 1.4 12 5")}',
  );
  move(
    [3, 4],
    "17%{transform:translateY(-.54px)}45%{transform:translateY(1.26px)}71%{transform:translateY(-.32px)}",
  );
}
{
  const { move } = score("layout-dashboard", 2250);
  const slices = [
    [0, 12, 15, 9],
    [22, 16, 9.21, 12.8],
    [43, 16, 9.21, 12.8],
    [66, 7.88, 12.5, 15.22],
    [77, 7.88, 12.5, 15.22],
    [100, 12, 15, 9],
  ];
  for (const i of [1, 2, 3])
    move(
      i,
      slices
        .map(([t, x, a, b]) => {
          const d = [null, `M${x} 5L${x} 19`, `M3 ${a}L${x} ${a}`, `M${x} ${b}L21 ${b}`];
          return `${t}%{d:path("${d[i]}")}`;
        })
        .join(""),
    );
}
panels(
  "layout-grid",
  2310,
  [
    [0, 10, 10],
    [19, 13, 7],
    [37, 13, 13],
    [56, 7, 13],
    [73, 7, 7],
    [89, 10.6, 10.6],
    [100, 10, 10],
  ].map(([t, x, y]) => [
    t,
    [3, x, 3, y],
    [x + 4, 21, 3, y],
    [3, x, y + 4, 21],
    [x + 4, 21, y + 4, 21],
  ]),
);
{
  // Narrow two full rows into columns with a clear gutter, pass
  // them side by side and expand again at the destination.
  const { move } = score("layout-list", 2440);
  const rows = [
    [0, 0, 0],
    [17, 1, 0],
    [34, 1, 11],
    [47, 0, 11],
    [57, 0, 11],
    [69, 1, 11],
    [85, 1, 0],
    [100, 0, 0],
  ];
  for (const i of [0, 1]) {
    const x = i ? 10 : -2;
    const y = i ? 15 : 4;
    const across = i ? -1 : 1;
    const box = [...line["layout-list"].matchAll(/<path d="([^"]+)"/g)][4 + i][1];
    move(
      5 + i,
      rows
        .map(([t, k, h]) => {
          const d = box.replace(/([.\d]+) ([.\d]+)/g, (_, u, v) =>
            [4 + x * k + (u - 4) * (1 - 0.46 * k), +v + across * h]
              .map((value) => +value.toFixed(3))
              .join(" "),
          );
          return `${t}%{d:path("${d}")}`;
        })
        .join(""),
    );
    for (let j = 0; j < 2; j++) {
      const y0 = y + 5 * j;
      move(
        1 + 2 * i + j,
        rows
          .map(([t, k, h]) => {
            const start = 16 + k * (x - 5.9);
            return `${t}%{d:path("M${start} ${y0 + across * h}L${start + 6 - 3.86 * k} ${y0 + across * h}")}`;
          })
          .join(""),
      );
    }
  }
}
for (const left of [true, false]) {
  const rect = (x1, x2, y1, y2) => (left ? [x1, x2, y1, y2] : [y1, y2, x1, x2]);
  const frames = [
    [0, 10, 10],
    [23, 6.6, 10],
    [41, 6.6, 13.27],
    [59, 13.39, 7.51],
    [73, 13.39, 7.51],
    [89, 9.46, 10.43],
    [100, 10, 10],
  ];
  panels(
    left ? "layout-panel-left" : "layout-panel-top",
    2180,
    frames.map(([t, x, y]) => [
      t,
      rect(3, x, 3, 21),
      rect(x + 4, 21, 3, y),
      rect(x + 4, 21, y + 4, 21),
    ]),
  );
}
panels(
  "layout-template",
  2220,
  [
    [0, 10, 12],
    [24, 6.38, 12],
    [46, 6.38, 7.67],
    [67, 12.64, 8.98],
    [83, 9.31, 12.45],
    [100, 10, 12],
  ].map(([t, h, x]) => [t, [3, 21, 3, h], [3, x, h + 4, 21], [x + 4, 21, h + 4, 21]]),
);
