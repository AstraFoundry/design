import { score } from "./score.mjs";

// A timing curve maps horizontal time to vertical progress. Sample
// the cubic parametrically but position each key by its x coordinate.
const r = (x) => +x.toFixed(4);
for (const kind of ["in", "out", "in-out"]) {
  for (const control of [false, true]) {
    const both = kind === "in-out";
    const suffix = control ? (both ? "-control-points" : "-control-point") : "";
    const { move, dot } = score("ease-" + kind + suffix, control ? 2570 : 2270);
    const y = control && !both ? (kind === "in" ? 19 : 21) : 20;
    const left = kind !== "out",
      right = kind !== "in";
    const start = control ? 29 : 11,
      end = control ? 78 : 87;
    const tangent = control ? 16 : 8;
    const at = (k) =>
      `M3 ${y}C${left ? 3 + k : 3} ${y} ${right ? 21 - k : 21} ${y - 16} 21 ${y - 16}`;
    if (control) {
      const stops = [
        [0, 8],
        [12, 5],
        [start, 16],
        [end, 16],
        [91, 6],
        [100, 8],
      ];
      move(both ? 7 : 1, stops.map(([t, k]) => `${t}%{d:path("${at(k)}")}`).join(""));
      // The handle centres coincide with the cubic's control points
      // during the sweep. Keep the dotted guide tied to the handle.
      function handle([handle, line, inner], s) {
        // Retract the last dash before the tangent approaches it.
        move(inner, "8%{opacity:1}20%,84%{opacity:0}96%{opacity:1}");
        move(
          [handle, line],
          "12%{transform:translateX(" +
            -s * 1.86 +
            "px)}29%,78%{transform:none}91%{transform:translateX(" +
            -s * 1.35 +
            "px)}",
        );
      }
      if (left) handle(both ? [1, 2, 6] : [2, 3, 4], 1);
      if (right) handle(both ? [3, 4, 5] : [2, 3, 4], -1);
    }
    const keys = [];
    for (let j = 0; j <= 32; j++) {
      const t = j / 32,
        u = 1 - t;
      const x =
        3 * u ** 3 +
        3 * u * u * t * (left ? 3 + tangent : 3) +
        3 * u * t * t * (right ? 21 - tangent : 21) +
        21 * t ** 3;
      const dy = -16 * t * t * (3 - 2 * t);
      keys.push(
        `${r(start + ((end - start) * (x - 3)) / 18)}%{transform:translate(${r(x - 3)}px,${r(dy)}px);animation-timing-function:linear}`,
      );
    }
    dot(
      3,
      y,
      2.19,
      `${start - 8}%{opacity:0}${start}%,${end}%{opacity:1}${end + 8}%{opacity:0;transform:translate(18px,-16px)}` +
        keys.join(""),
    );
    if (!control) {
      // A second bead reads out the height on the vertical axis.
      dot(
        3,
        y,
        1.33,
        "11%{opacity:0}26%,75%{opacity:.61}87%{opacity:0}" +
          keys.join("").replaceAll(/translate\([\d.]+px,/g, "translate(0px,"),
      );
    }
  }
}
