import { pose, score } from "./score.mjs";

// At the crossover the bent knee passes the supporting leg. Swap
// feet for the return step so neither shin telescopes backwards.
{
  const stance = [0, 3, 14, 7, 15, 12, 18, 12, 15, 0];
  const plant = [0.49, 5.64, 15.93, 8.91, 15.24, 9.58, 18.09, 10.54, 15.5, 1.5];
  const flight = [-0.51, 10.7, 16.44, 12.49, 13.8, 5.56, 17.56, 8.27, 14.87, 2.8];
  const pass = ([y, a, b, c, d, e, f, g, h, r]) => [y, e, f, g, h, a, b, c, d, r];
  const frames = [stance, plant, flight, pass(stance), pass(plant), pass(flight)];
  pose(
    "treadmill",
    2640,
    Array.from({ length: 13 }, (_, i) => [
      Number(((100 * i) / 12).toFixed(2)),
      ...frames[i % 6],
    ]),
    (y, a, b, c, d, e, f, g, h, r) => [
      `M9 ${4 + y}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`,
      `M${a} ${b}L${c} ${d}L9 ${12.077 + y}`,
      `M${e} ${f}L${g} ${h}L9 ${12.077 + y}L10 ${7 + y}`,
      `M${6 - r * 0.68} ${10 + y - r}L6 ${8 + y + r * 0.69}L10 ${7 + y}L12.5 ${9.5 + y - r * 0.42}L15 ${10 + y - r}`,
    ],
    [],
    "linear",
  );
}
pose(
  "trekking",
  2940,
  [
    [0, 7, 21, 9, 17, 13, 21, 13, 17, 17, 0, 0],
    [13, 8.17, 19.35, 10.26, 17.47, 11.1, 21, 11.37, 17.69, 16.6, 0, 0.42],
    [28, 12.36, 20.47, 13.17, 16.7, 6.52, 21, 8.12, 17.83, 18.57, -0.91, -0.51],
    [43, 12.7, 21, 12.46, 17.11, 6.1, 19.41, 9.31, 17.85, 18.93, -1.87, 0.31],
    [58, 9.69, 21, 10.43, 18.1, 11.12, 19.33, 12.86, 16.73, 19.13, -0.3, 0.4],
    [73, 5.88, 20.2, 8.18, 17.31, 12.91, 21, 13.4, 16.38, 18.83, 0, -0.39],
    [86, 6.34, 19.42, 9, 17.7, 11.24, 21, 11.93, 17.84, 16.75, -1.16, 0.47],
    [100, 7, 21, 9, 17, 13, 21, 13, 17, 17, 0, 0],
  ],
  (a, b, c, d, e, f, g, h, x, y, z) => [
    `M10 ${5 + z}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`,
    `M${a} ${b}L${c} ${d}L10 ${14 + z}`,
    `M${e} ${f}L${g} ${h}L10 ${14 + z}l1 -6L14 ${12 + z + y * 0.45}L${x} ${14 + y}`,
    `M10 ${14 + z}l-1.827 -1.218a2 2 0 0 1 -.831 -2.15l.28 -1.117a2 2 0 0 1 1.939 -1.515h1.439l4 1l3 -2`,
    `M${x} ${12 + y}v9`,
    `M${x - 1} ${20 + y}h2`,
  ],
);
{
  // Lift the arched lid, keeping both bands attached at its crown.
  const { ink } = pose(
    "treasure-chest",
    2810,
    [
      [0, 5, 11, 13],
      [15, 7.26, 12.7, 14.7],
      [33, 2.43, 8.02, 9.19],
      [48, 4, 9, 10.38],
      [67, 2.64, 8.03, 9.39],
      [83, 5.77, 11.91, 13.91],
      [100, 5, 11, 13],
    ],
    (y, b, l) => [
      `M4 19h16a1 1 0 0 0 1 -1V${y + 4}a4 4 0 0 0 -4 -4h-10a4 4 0 0 0 -4 4V18a1 1 0 0 0 1 1`,
      `M3 ${b}H21`,
      `M16 ${y}V19`,
      `M8 ${y}V19`,
      `M12 ${b}V${l}`,
    ],
  );
  ink(
    "M10.6 14h2.8M12 12.6v2.8",
    "19%{opacity:0;transform:scale(.31)}36%{opacity:1;transform:scale(1.13)}51%{opacity:.39;transform:scale(.61) rotate(45deg)}66%{opacity:1;transform:scale(1.12) rotate(90deg)}79%{opacity:0;transform:scale(.23) rotate(125deg)}",
    12,
    14,
    1.48,
  );
}
{
  const { move } = score("triangle-dashed", 2790);
  for (const [j, i] of [1, 3, 4, 5, 2, 8, 6, 7, 9].entries()) {
    const t = j * 6;
    move(
      i,
      `${t}%{transform:none;opacity:1}${t + 12}%{transform:scale(.74);opacity:.37}${t + 24}%{transform:scale(1.02);opacity:1}${t + 38}%{transform:none}`,
      12,
      13,
    );
  }
}
{
  const { move } = score("triangle-inverted", 2610);
  move(
    1,
    "14%{transform:translateY(.67px) scale(.84,.77)}38%{transform:translateY(-.89px) scale(.91,.44) rotate(180deg)}53%{transform:scale(.91,.9) rotate(190deg)}72%{transform:scale(.79,.56) rotate(342deg)}86%{transform:scale(1,.95) rotate(364deg)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
}
{
  const { move, carry } = score("triangle-square-circle", 2810);
  // Orbit the three vertices together. Counterturn each silhouette so
  // it stays upright while the slots trade places.
  const turns = [
    [0, 0, 1],
    [12, 8, 0.84],
    [33, -111, 0.86],
    [46, -122, 0.93],
    [68, -243, 0.81],
    [84, -332, 0.85],
    [100, -360, 1],
  ];
  carry(turns.map(([t, r]) => `${t}%{transform:rotate(${r}deg)}`).join(""), 12, 13.58);
  for (const [i, x, y] of [
    [1, 12, 7],
    [2, 17, 17],
    [3, 7, 17],
  ])
    move(
      i,
      turns.map(([t, r, k]) => `${t}%{transform:rotate(${-r}deg) scale(${k})}`).join(""),
      x,
      y,
    );
}
{
  const { move } = pose(
    "triangles",
    2680,
    [
      [0, 0],
      [17, -3.28],
      [35, 0.84],
      [53, -4.58],
      [72, -0.92],
      [85, -2.61],
      [100, 0],
    ],
    (x) => [
      `M${16.52 + x} 16H19.02c.542 0 .98 -.443 .98 -.989a1 1 0 0 0 -.156 -.534l-7.02 -11.023a.974 .974 0 0 0 -1.648 0l-7.02 11.023a1 1 0 0 0 .294 1.366a.973 .973 0 0 0 .53 .157H${11.48 + x}`,
    ],
    [2],
  );
  move(
    1,
    "17%{transform:translateX(-3.28px)}35%{transform:translateX(.84px)}53%{transform:translateX(-4.58px)}72%{transform:translateX(-.92px)}85%{transform:translateX(-2.61px)}",
  );
}
pose(
  "triangular-distribution",
  2690,
  [
    [0, 12, 4, 6],
    [15, 8.73, 9.3, 4],
    [34, 15.61, 3.21, 7.44],
    [51, 10.2, 7.33, 5.8],
    [71, 13.91, 3.57, 8.49],
    [86, 11.17, 5, 5.43],
    [100, 12, 4, 6],
  ],
  (x, y, l) => [`M3 16H${l}L${x} ${y}L${24 - l} 16H21`],
);
pose(
  "trident",
  2890,
  [
    [0, 4, 3],
    [14, 7, 6],
    [34, 3, 2],
    [49, 5.57, 3.71],
    [68, 3.05, 2.51],
    [83, 4.79, 3.77],
    [100, 4, 3],
  ],
  (t, u) => [
    `M3 ${t + 2}L5 ${t}V7a7 7 0 0 0 14 0V${t}L21 ${t + 2}`,
    `M12 21V${u}l-2 2m4 0l-2 -2`,
  ],
);
