import { score } from "./score.mjs";
// A pair of chevrons takes the bend together. Project the first
// head onto the exact wire endpoint and let the outer head lead.
for (const first of ["down", "up", "left", "right"]) {
  const vertical = first === "down" || first === "up";
  for (const last of vertical ? ["left", "right"] : ["up", "down"]) {
    const { move } = score("corner-" + first + "-" + last + "-double", 2060);
    const sx = last === "left" || last === "up" ? -1 : 1;
    const sy = first === "left" || first === "up" ? -1 : 1;
    const point = (x, y) => {
      const u = +(sx === 1 ? x : 23 - x).toFixed(3),
        v = +(sy === 1 ? y : 23 - y).toFixed(3);
      return (vertical ? [u, v] : [v, u]).join(" ");
    };
    const frames = [
      [0, 14, 19, 4, 14],
      [15, 10.41, 15.27, 3.2, 12],
      [26, 11.14, 18.62, 3.6, 12.42],
      [38, 16.5, 21.64, 4.37, 14],
      [51, 13.75, 18.31, 3.87, 14],
      [64, 15.12, 21.41, 4, 14],
      [76, 16.39, 21.36, 4.35, 14],
      [87, 13.59, 18.55, 3.8, 14],
      [100, 14, 19, 4, 14],
    ];
    const sweep = sx * sy === (vertical ? 1 : -1) ? 0 : 1;
    move(
      1,
      frames
        .map(
          ([t, x, , , y]) =>
            `${t}%{d:path("M${point(4, 5)}L${point(4, y - 3)}A3 3 0 0 ${sweep} ${point(7, y)}L${point(x, y)}")}`,
        )
        .join(""),
    );
    move(
      2,
      frames
        .map(([t, a, b, w, y]) => {
          const head = (x) =>
            `M${point(x - w, y - w)}L${point(x, y)}L${point(x - w, y + w)}`;
          return `${t}%{d:path("${head(a)}${head(b)}")}`;
        })
        .join(""),
    );
  }
}
