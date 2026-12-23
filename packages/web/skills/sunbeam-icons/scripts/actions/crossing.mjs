import { score } from "./score.mjs";
import { journey } from "./arrow-turns.mjs";

for (const x of [-1, 1])
  for (const y of [-1, 1]) {
    const name = `arrow-wave-${x < 0 ? "left" : "right"}-${y < 0 ? "up" : "down"}`;
    const { move } = score(name, 2370);
    // Propagate the crest from tail to head. Both cubics at each
    // extremum share a horizontal tangent, even as it changes height.
    const poses = [
      [0, 2, -2, 2],
      [13, 5.5, -1.2, 3],
      [25, 1.3, -5.5, 0.45],
      [37, -0.55, -0.7, 4.91],
      [49, -4, 1.7, 5.41],
      [62, 0.6, -3.29, 0.72],
      [75, 4.6, -3.78, 2.87],
      [88, 1.1, -1.36, 2.38],
      [100, 2, -2, 2],
    ];
    const p = (a, b) => `${+(12 + x * a).toFixed(3)} ${+(12 + y * b).toFixed(3)}`;
    move(
      2,
      poses
        .map(([t, a, b, c]) => {
          const mid = (a + b) * 0.5;
          const d = `M${p(-9, 0)}C${p(-8.113, 0.642 * a)} ${p(-6.52, a)} ${p(-5, a)}C${p(-3.48, a)} ${p(-1.887, mid + (a - b) * 0.321)} ${p(-1, mid)}C${p(-0.113, mid + (b - a) * 0.321)} ${p(1.48, b)} ${p(3, b)}C${p(4.52, b)} ${p(6, c - 3)} ${p(7, c - 2)}L${p(9, c)}`;
          return `${t}%{d:path("${d}")}`;
        })
        .join(""),
    );
    move(
      1,
      poses
        .map(
          ([t, , , c]) => `${t}%{transform:translateY(${+(y * (c - 2)).toFixed(2)}px)}`,
        )
        .join(""),
    );
  }
journey("arrow-zig-zag", 2320, 1, 2, 16, 4, [
  [14, 0, "ease-in"],
  [35, 29.71],
  [59, 64.35, "ease-out"],
  [81, 100],
]);

for (const shuffle of [false, true]) {
  const { carry, move, dot } = score(shuffle ? "arrows-shuffle" : "arrows-cross", 2380);
  const top = shuffle ? "M3 7H6A5 5 0 0 1 11 12A5 5 0 0 0 16 17H21" : "M4 4L20 20";
  const under = shuffle ? "M3 17H6A5 5 0 0 0 11 12A5 5 0 0 1 16 7H21" : "M4 20L20 4";
  // The rear marker disappears before the cut and returns only when
  // its whole disc fits on the visible section past the crossing.
  carry("14%,77%{opacity:.56}91%{opacity:1}", 12, 12);
  for (const [i, route] of [top, under].entries()) {
    const t = i ? 24 : 11;
    const stops = i
      ? [
          [0, 0, 0],
          [4, 4, 1],
          [13, shuffle ? 14 : 19, 1],
          [18, shuffle ? 18 : 23, 0],
          [36, shuffle ? 74 : 77, 0],
          [40, 82, 1],
          [53, 100, 1],
          [58, 100, 0],
        ]
      : [
          [0, 0, 0],
          [5, 3, 1],
          [27, 45, 1],
          [53, 100, 1],
          [58, 100, 0],
        ];
    dot(
      0,
      0,
      1.84,
      `0%,100%{offset-path:path("${route}");offset-anchor:0 0;offset-rotate:0deg;opacity:0}` +
        stops
          .map(
            ([u, f, k]) =>
              `${t + u}%{opacity:${k};offset-distance:${f}%;animation-timing-function:linear}`,
          )
          .join(""),
    );
    const tipY = shuffle ? 17 : 20;
    move(
      i === 1 ? 1 : shuffle ? 2 : 4,
      `${t + 17}%{transform:scale(.69)}${t + 45}%{transform:scale(.78)}${t + 54}%{transform:scale(1.32)}${t + 67}%{transform:scale(.97)}`,
      shuffle ? 21 : 20,
      i ? 24 - tipY : tipY,
    );
  }
}
for (const split of [false, true]) {
  const { move } = score("arrows-" + (split ? "split" : "join"), 2240);
  // Move a single junction. The incoming branch and both outgoing
  // branches share its exact coordinates for the whole interpolation.
  const poses = split
    ? [
        [0, 9.5, 5, 21],
        [20, 13.4, 4.88, 20.9],
        [38, 7.1, 6.7, 22],
        [55, 8.5, 5.86, 19.3],
        [77, 11, 4.81, 20.45],
        [100, 9.5, 5, 21],
      ]
    : [
        [0, 11.5, 5, 21],
        [19, 7.7, 6.83, 17.6],
        [41, 14.42, 3.15, 22.39],
        [60, 12.8, 5.23, 21.7],
        [77, 10.46, 5.78, 20.32],
        [100, 11.5, 5, 21],
      ];
  for (const i of [0, 1]) {
    move(
      1 + i,
      poses
        .map(([t, j, d, z]) => {
          const y = 12 + (i ? -1 : 1) * d;
          const branch = split
            ? `M${z} ${y}H${j + 3.5}L${j} 12`
            : `M3 ${24 - y}H${j - 3.5}L${j} 12`;
          return `${t}%{d:path("${branch}${i ? "" : split ? "H3" : "H" + z}")}`;
        })
        .join(""),
    );
  }
  for (let i = 0; i < (split ? 2 : 1); i++)
    move(
      i + 3,
      poses
        .map(
          ([t, , d, z]) =>
            `${t}%{transform:translate(${+(z - 21).toFixed(2)}px,${split ? +((i ? 1 : -1) * (d - 5)).toFixed(2) : 0}px)}`,
        )
        .join(""),
    );
}
{
  const { move, carry } = score("arrows-random", 2540);
  // Spin a quarter turn, pause in four distinct directions and
  // return to the starting slots. Compress before crossing corners.
  carry(
    "14%{transform:scale(.76)}34%{transform:scale(.7) rotate(90deg)}47%{transform:scale(.87) rotate(90deg)}69%{transform:scale(.66) rotate(-8deg)}84%{transform:scale(.91) rotate(3deg)}",
    12,
    12,
  );
  for (const [j, [x, y, a]] of [
    [18.5, 18.5, -43],
    [6.415, 6.57, 53],
    [6.25, 18, -38],
    [18.25, 6.25, 63],
  ].entries()) {
    const t = 8 + j * 8;
    move(
      [1 + 2 * j, 2 + 2 * j],
      `${t}%{transform:none}${t + 16}%{transform:rotate(${a}deg) scale(.78)}${t + 31}%{transform:rotate(${-a * 0.65}deg)}${t + 54}%{transform:none}`,
      x,
      y,
    );
  }
}
