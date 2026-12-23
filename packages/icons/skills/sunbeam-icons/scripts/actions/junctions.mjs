import { pose } from "./score.mjs";

// Pull back the tail before opening the vanes. Build each V around
// the same point as the shaft so that the tips stay closed.
for (const [dir, sx, sy] of [
  ["down-left", -1, 1],
  ["down-right", 1, 1],
  ["up-left", -1, -1],
]) {
  pose(
    "arrow-" + dir,
    2680,
    [
      [0, 7, 8, 10.607],
      [14, 2.91, 8.63, 7.14],
      [32, 9.28, 3.91, 11.23],
      [49, 5.11, 7.39, 8.51],
      [69, 8.82, 5.14, 10.83],
      [84, 6.39, 8.21, 9.73],
      [100, 7, 8, 10.607],
    ],
    (reach, tail, v) => {
      const x = 12 + sx * reach,
        y = 12 + sy * reach;
      return [
        `M${12 - sx * tail} ${12 - sy * tail}L${x} ${y}M${x - sx * v} ${y}L${x} ${y}L${x} ${y - sy * v}`,
      ];
    },
  );
}
for (const forward of [false, true]) {
  const at = (x) => (forward ? 24 - x : x);
  pose(
    forward ? "arrow-forward-up" : "arrow-back-up",
    2750,
    [
      [0, 5, 10, 16, 4],
      [16, 10.82, 9.42, 17.4, 3.12],
      [34, 2.74, 8.26, 14.5, 4.56],
      [51, 7.84, 11.52, 15.91, 3.24],
      [71, 3.47, 8.95, 16.82, 4.23],
      [84, 5.6, 10.47, 15.66, 3.72],
      [100, 5, 10, 16, 4],
    ],
    (x, y, b, v) => {
      const r = (18 - y) / 2;
      return [
        `M${at(x + v)} ${y + v}L${at(x)} ${y}L${at(x + v)} ${y - v}`,
        `M${at(x)} ${y}H${at(b)}a${r} ${r} 0 1 ${forward ? 0 : 1} 0 ${2 * r}H${at(b - 1)}`,
      ];
    },
  );
}
for (const dir of ["left", "right"]) {
  const sign = dir === "left" ? -1 : 1;
  pose(
    "arrow-merge-" + dir,
    2830,
    [
      [0, 4, 8, 6, 18],
      [16, 8.1, 12.14, 8.48, 20.31],
      [34, 2.61, 5.87, 4.19, 13.16],
      [51, 6.5, 10.2, 7.14, 18.99],
      [69, 3.38, 6.4, 5.23, 15.44],
      [83, 4.72, 8.59, 6.34, 18.73],
      [100, 4, 8, 6, 18],
    ],
    (top, meet, w, bottom) => {
      const h = bottom - meet;
      return [
        `M8 ${top + 4}L12 ${top}L16 ${top + 4}`,
        `M12 20V${top}`,
        `M${12 + sign * w} ${bottom}C${12 + (sign * w) / 3} ${bottom - 0.1333 * h} 12 ${meet + 0.5333 * h} 12 ${meet}`,
      ];
    },
  );
}
// Alternating flows. Each row has its own anticipation and settle.
// Wide two-way arrows are single compound paths in the line source.
for (const dir of [
  "arrow-left-right",
  "arrow-up-down",
  "arrows-down-up",
  "arrows-up-down",
  "arrows-left-right",
  "arrows-right-left",
]) {
  const vertical = dir.includes("up"),
    wide = dir.startsWith("arrow-");
  const first = dir === "arrows-right-left" ? -1 : 1;
  const point = (x, y) => (vertical ? `${y} ${x}` : `${x} ${y}`);
  const flow = (y, s, a, b) => {
    const x = s > 0 ? a : 24 - a,
      u = s > 0 ? 24 - b : b;
    const w = (wide ? 4.5 : 3) * Math.min(1.04, 1 - (a - 3) * 0.077);
    return [
      `M${point(u, y)}L${point(x, y)}`,
      `M${point(x + s * w, y - w)}L${point(x, y)}L${point(x + s * w, y + w)}`,
    ];
  };
  pose(
    dir,
    2860,
    [
      [0, 3, 3, 3, 3],
      [13, 8.36, 2.8, 4.55, 3.1],
      [27, 2.45, 7.92, 8.83, 2.69],
      [42, 4.16, 3.74, 2.24, 7.31],
      [55, 7.21, 2.6, 4.6, 3.18],
      [68, 2.61, 6.94, 7.36, 2.71],
      [82, 3.79, 3.2, 2.61, 6.19],
      [100, 3, 3, 3, 3],
    ],
    (a, b, c, d) => {
      const [p, q] = flow(7, first, a, b),
        [u, v] = flow(17, -first, c, d);
      if (wide) return [p + q, u + v];
      if (dir === "arrows-up-down") return [p, q, v, u];
      if (vertical || dir === "arrows-left-right") return [u, q, p, v];
      return [p, q, v, u];
    },
  );
}
for (const up of [false, true])
  for (const right of [false, true]) {
    const level = (y) => (up ? 24 - y : y);
    const at = (x) => (right ? 24 - x : x);
    pose(
      up
        ? right
          ? "arrows-up-right"
          : "arrows-up-left"
        : right
          ? "arrows-right-down"
          : "arrows-left-down",
      2780,
      [
        [0, 3, 21, 3],
        [14, 8.46, 18.43, 3.7],
        [32, 2.35, 15.44, 2.6],
        [49, 6.48, 21.3, 4.7],
        [65, 2.73, 16.83, 3],
        [81, 4.31, 21.81, 3.94],
        [100, 3, 21, 3],
      ],
      (x, y, r) => {
        const h = `M${at(x + 4)} ${level(3)}L${at(x)} ${level(7)}L${at(x + 4)} ${level(11)}`;
        const bend = `M${at(x)} ${level(7)}H${at(17 - r)}a${r} ${r} 0 0 ${right === up ? 1 : 0} ${right ? -r : r} ${up ? -r : r}V${level(y)}`;
        const v = `M${at(13)} ${level(y - 4)}L${at(17)} ${level(y)}L${at(21)} ${level(y - 4)}`;
        return right !== up ? [v, bend, h] : [h, bend, v];
      },
    );
  }
