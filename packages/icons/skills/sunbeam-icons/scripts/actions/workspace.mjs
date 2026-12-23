import { pose, score } from "./score.mjs";
// Resize panes without changing stroke weight or stretching their corners.
function pane(x, y, w, h) {
  const r = Math.min(1.85, w / 3, h / 3);
  return `M${x} ${y + r}q0 -${r} ${r} -${r}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r} -${r} ${r}h-${w - 2 * r}q-${r} 0 -${r} -${r}Z`;
}
pose(
  "layout",
  2590,
  [
    [0, 10, 9],
    [14, 8.78, 10.5],
    [35, 12.82, 12.41],
    [52, 11.4, 7.63],
    [71, 9.15, 10],
    [100, 10, 9],
  ],
  (x, y) => [
    pane(4, 4, x - 4, y - 4),
    pane(4, y + 4, x - 4, 16 - y),
    pane(x + 4, 4, 16 - x, 16),
  ],
);
pose(
  "layout-cards",
  2550,
  [
    [0, 20, 14, 4],
    [16, 17.36, 12, 5.7],
    [36, 13, 20.7, 3.26],
    [57, 16, 18, 6.5],
    [74, 21.5, 13, 4],
    [100, 20, 14, 4],
  ],
  (b, d, t) => [pane(4, 4, 6, b - 4), pane(14, t, 6, d - t)],
);
pose(
  "layout-kanban",
  2610,
  [
    [0, 20, 14],
    [17, 21.3, 13.56],
    [35, 13, 19.6],
    [53, 13.8, 21.67],
    [73, 20.6, 13.45],
    [100, 20, 14],
  ],
  (a, b) => [pane(4, 8, 6, a - 8), pane(14, 8, 6, b - 8)],
  [3, 4],
);
for (const mode of ["board", "board-split"]) {
  const split = mode.endsWith("split");
  pose(
    "layout-" + mode,
    2610,
    [
      [0, 12, 0, 0],
      [17, 10.2, 1.62, -0.87],
      [38, 14.81, 4.23, -2.37],
      [55, 13, 0.52, 1.18],
      [72, 10.92, -0.89, -0.53],
      [100, 12, 0, 0],
    ],
    (x, a, b) => {
      const lines = [`M4 ${(split ? 12 : 9) + a}H${x}`, `M${x} ${15 + b}H20`];
      if (split) lines.push(`M${x} ${9 + b * 0.52}H20`);
      return [...lines, `M${x} 4V20`];
    },
    [2, 3, 4, 5],
  );
}
// The side branch always leaves the divider at its midpoint, so
// endpoint interpolation stays exact even when the divider leans.
pose(
  "layout-collage",
  2550,
  [
    [0, 10, 14, 14],
    [17, 8, 12, 11.9],
    [39, 15.6, 9, 8.6],
    [56, 14, 13, 14.6],
    [75, 9.16, 15.43, 13.1],
    [100, 10, 14, 14],
  ],
  (a, b, y) => [`M${a} 4L${b} 20`, `M${(a + b) / 2} 12L4 ${y}`],
  [2, 3],
);
for (const vertical of [true, false]) {
  const name = "layout-" + (vertical ? "columns" : "rows");
  pose(
    name,
    2360,
    [
      [0, 12],
      [16, 10.21],
      [37, 16.34],
      [56, 8.24],
      [76, 13.35],
      [100, 12],
    ],
    (x) => [vertical ? `M${x} 4V20` : `M4 ${x}H20`],
    [2],
  );
}
// Express all four edges in panel depth. A chevron moves in the
// direction of travel and stays in the open part of the window.
for (const [bar, axis, flip] of [
  ["navbar", "y", false],
  ["bottombar", "y", true],
  ["sidebar", "x", false],
  ["sidebar-right", "x", true],
]) {
  for (const mode of ["", "collapse", "expand"]) {
    if (!mode && bar === "sidebar-right") continue;
    const name =
      "layout-" +
      (bar === "sidebar" && mode ? "sidebar-left" : bar) +
      (mode ? "-" + mode : "");
    const expand = mode === "expand";
    const at = (a, b) => {
      const n = flip ? 24 - a : a;
      return axis === "x" ? `${n} ${b}` : `${b} ${n}`;
    };
    const base = bar === "sidebar" ? 13 : 14;
    const stages = !mode
      ? [
          [0, 9],
          [15, 7.58],
          [39, 14.85],
          [55, 13.59],
          [72, 8.34],
          [100, 9],
        ]
      : expand
        ? [
            [0, 9, 0],
            [15, 8.45, -0.68],
            [34, 12.11, 2.52],
            [51, 11.54, 1.87],
            [72, 8.21, -0.57],
            [100, 9, 0],
          ]
        : [
            [0, 9, 0],
            [17, 10.5, 1.23],
            [37, 7.3, -2.96],
            [52, 7.55, -1.97],
            [71, 9.8, 0.65],
            [100, 9, 0],
          ];
    pose(
      name,
      mode ? 2450 : 2390,
      stages,
      (a, b) => {
        const rail = `M${at(a, 4)}L${at(a, 20)}`;
        if (!mode) return [rail];
        const v = (expand ? 16 : base) + b,
          h = v + (expand ? -2 : 2);
        return [rail, `M${at(h, 10)}L${at(v, 12)}L${at(h, 14)}`];
      },
      [2, 3],
    );
  }
}
for (const dir of ["top", "bottom", "left", "right"]) {
  const side = dir === "left" || dir === "right";
  const flip = dir === "bottom" || dir === "right";
  pose(
    "layout-align-" + dir,
    2370,
    [
      [0, 4, 8, 12],
      [16, 3.1, 10.1, 10.8],
      [35, 4.62, 8.12, 12.75],
      [51, 4.12, 7.65, 10.3],
      [69, 3.5, 9, 11.76],
      [100, 4, 8, 12],
    ],
    (l, a, h) => {
      const v = flip ? 24 - l : l;
      const p = flip ? 24 - a - h : a;
      return side ? [`M${v} 4V20`, pane(p, 9, h, 6)] : [`M4 ${v}H20`, pane(9, p, 6, h)];
    },
  );
}
for (const middle of [true, false]) {
  pose(
    "layout-align-" + (middle ? "middle" : "center"),
    2440,
    [
      [0, 12, 12],
      [17, 10.5, 9],
      [36, 13.08, 14.41],
      [52, 11.23, 11.33],
      [67, 12.56, 12],
      [100, 12, 12],
    ],
    (x, y) =>
      middle
        ? [`M4 ${y}H${x - 3}`, `M${x + 3} ${y}H20`, pane(x - 3, 6, 6, 12)]
        : [`M${y} 4V${x - 3}`, `M${y} ${x + 3}V20`, pane(6, x - 3, 12, 6)],
  );
}
for (const horiz of [true, false]) {
  pose(
    "layout-distribute-" + (horiz ? "horizontal" : "vertical"),
    2470,
    [
      [0, 4, 20, 12],
      [16, 2.5, 21.5, 10],
      [34, 5, 21.5, 14.8],
      [54, 3.7, 18.6, 11.15],
      [71, 3.1, 20.9, 12],
      [100, 4, 20, 12],
    ],
    (a, b, c) =>
      horiz
        ? [`M4 ${a}H20`, `M4 ${b}H20`, pane(6, c - 3, 12, 6)]
        : [`M${a} 4V20`, `M${b} 4V20`, pane(c - 3, 6, 6, 12)],
  );
}
for (const add of [true, false]) {
  const { move, ink } = score("layout-grid-" + (add ? "add" : "remove"), 2590);
  for (const [i, t] of [
    [1, 2],
    [2, 12],
    [3, 20],
  ]) {
    move(
      i,
      `${t}%{transform:none}${t + 13}%{transform:scale(.66)}${t + 27}%{transform:scale(1.11)}${t + 44}%{transform:scale(.96)}`,
    );
  }
  move(
    4,
    add
      ? "15%{transform:rotate(-19deg)}35%,51%{opacity:0;transform:scale(.26) rotate(90deg)}69%{opacity:1;transform:scale(1.14) rotate(180deg)}100%{transform:rotate(180deg)}"
      : "16%,36%{opacity:0;transform:scaleX(.2)}57%{opacity:1;transform:scaleX(1.2)}76%{transform:scaleX(.85)}",
    17,
    17,
  );
  ink(
    "M14 15Q14 14 15 14H19Q20 14 20 15V19Q20 20 19 20H15Q14 20 14 19Z",
    add
      ? "29%,64%{opacity:0;transform:scale(.54)}40%,50%{opacity:1;transform:scale(1.05)}"
      : "8%,48%{opacity:0;transform:scale(.54)}19%{opacity:1;transform:scale(1.05)}31%{opacity:1;transform:scale(.97)}",
    17,
    17,
    2.0833,
  );
}
