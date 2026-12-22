import { score } from "./score.mjs";

// The mask trims the final fraction of a divider at a rounded corner.
// Shorten the line as it approaches the frame so neither end passes
// through the far side of the mask's stroke.
for (const side of ["bottom", "left", "right", "top"]) {
  const vertical = side === "left" || side === "right";
  const sign = side === "bottom" || side === "right" ? 1 : -1;
  for (const action of ["open", "close", ""]) {
    if (!action && sign < 0) continue;
    const { move } = score("panel-" + side + (action ? "-" + action : ""), 1950);
    const extent = vertical ? 3.76 : 2.32;
    const travel = action === "close" ? extent : vertical ? -4.45 : -3.35;
    const poses = [
      [0, 0, 0],
      [14, -0.13, -0.26],
      [29, 0.29, 0.65],
      [46, 1, 0.88],
      [59, 0.96, 0.81],
      [76, -0.06, -0.09],
      [89, 0.04, 0.04],
      [100, 0, 0],
    ];
    move(
      1,
      poses
        .map(([t, k]) => {
          const z = 12 + sign * (3 + travel * k);
          const inset = action === "close" ? Math.max(0, k) * 0.24 : 0;
          const d = vertical
            ? `M${z} ${5 + inset}L${z} ${19 - inset}`
            : `M${3 + inset} ${z}L${21 - inset} ${z}`;
          return `${t}%{d:path("${d}")}`;
        })
        .join(""),
    );
    if (action)
      move(
        2,
        poses
          .map(([t, , k]) => {
            const shift =
              k * travel * sign * (action === "open" ? (vertical ? 0.7 : 0.55) : 1);
            return `${t}%{transform:translate${vertical ? "X" : "Y"}(${shift}px)}`;
          })
          .join(""),
      );
  }
}
for (const side of ["left-bottom", "right-bottom", "top-left"]) {
  const { move } = score("panels-" + side, 2310);
  // Both strokes share their T junction through every resize.
  const top = side === "top-left",
    right = side === "right-bottom";
  const poses = [
    [0, 9, 15],
    [17, 6.21, 15],
    [36, 13.85, 14.36],
    [53, 13.85, 9.7],
    [72, 8.32, 10.51],
    [85, 9.39, 15.47],
    [100, 9, 15],
  ];
  for (const i of [1, 2])
    move(
      i,
      poses
        .map(([t, a, b]) => {
          const x = right ? 24 - a : a,
            y = top ? 24 - b : b;
          const d = top
            ? i === 1
              ? `M3 ${y}L21 ${y}`
              : `M${x} ${y}L${x} 19`
            : i === 1
              ? `M${x} 5L${x} 19`
              : right
                ? `M3 ${y}L${x} ${y}`
                : `M${x} ${y}L21 ${y}`;
          return `${t}%{d:path("${d}")}`;
        })
        .join(""),
    );
}
{
  const { move } = score("panorama", 2410);
  // Pan across the ridgeline while the curved edges stay registered.
  const poses = [
    [0, 0, 0],
    [22, -2.13, 0.5],
    [52, 2.03, -0.72],
    [72, 1.46, -0.3],
    [88, -0.47, 0.18],
    [100, 0, 0],
  ];
  move(
    1,
    poses
      .map(
        ([t, x, y]) =>
          `${t}%{d:path("M${6.5 + x} 13.75L${10 + x} ${10.25 + y}L${13 + x} 13.25L${15.5 + x} ${10.75 - y}L${17.5 + x} 13.75")}`,
      )
      .join(""),
  );
  move(
    2,
    '0%,100%{d:path("M2 4A26 26 0 0 0 22 4V20A26 26 0 0 0 2 20Z")}22%,72%{d:path("M2 3A17 17 0 0 0 22 3V21A17 17 0 0 0 2 21Z")}52%{d:path("M2 4A48 48 0 0 0 22 4V20A48 48 0 0 0 2 20Z")}',
  );
}
