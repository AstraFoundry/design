import { score } from "./score.mjs";
const r = (x) => +x.toFixed(3);
// Derive every moving junction from one table. Interpolation then
// keeps the same point on both paths, including between keyframes.
function paths(move, poses, draw, linear = false) {
  const rows = poses.map(([t, ...p]) => [t, draw(...p)]);
  rows[0][1].forEach((path, i) => {
    if (path)
      move(
        i + 1,
        rows
          .map(
            ([t, row]) =>
              `${t}%{d:path("${row[i]}")${linear ? ";animation-timing-function:linear" : ""}}`,
          )
          .join(""),
      );
  });
}
const ring = (x, y) => `M${r(x - 2)} ${y}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`;
{
  const { move } = score("chart-arcs", 2510);
  move(
    2,
    "16%{transform:rotate(-19deg)}43%{transform:rotate(216deg)}69%{transform:rotate(379deg)}85%{transform:rotate(351deg)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
  move(
    3,
    "14%{transform:rotate(24deg)}38%{transform:rotate(-159deg)}61%{transform:rotate(-297deg)}78%{transform:rotate(-375deg)}100%{transform:rotate(-360deg)}",
    12,
    12,
  );
  move(1, "23%,59%{transform:scale(1.42)}41%,76%{transform:scale(.71)}", 12, 12);
}
{
  const { move } = score("chart-area-line", 2370);
  paths(
    move,
    [
      [0, 12, 8, 10, 4, 8],
      [18, 6, 9, 11, 7, 11],
      [37, 10, 5, 7, 10, 6],
      [54, 12, 8, 4, 8, 3],
      [72, 8, 11, 8, 4, 6],
      [87, 11, 7, 10, 5, 9],
      [100, 12, 8, 10, 4, 8],
    ],
    (a, b, c, d, e) => [
      `M4 ${a + 7}L8 ${b + 5}L12 ${c + 5}L16 ${d + 6}L20 ${e + 6}V19H4`,
      `M4 ${a}L7 ${b}L11 ${c}L16 ${d}L20 ${e}`,
    ],
  );
}
for (const vertical of [false, true]) {
  const { move } = score("chart-arrows" + (vertical ? "-vertical" : ""), 2310);
  for (const [j, [bar, head, h, rest]] of [
    [7, 6, 6, 21],
    [5, 2, 12, 12],
    [1, 3, 18, 17],
  ].entries()) {
    const t = j * 9;
    const poses = [
      [0, rest],
      [t + 12, rest - 0.64],
      [t + 29, 9.76 + j * 1.18],
      [t + 46, 21.36 - j * 2.65],
      [t + 61, rest - 1.64],
      [t + 77, rest],
      [100, rest],
    ];
    move(
      bar,
      poses
        .map(
          ([k, v]) =>
            `${k}%{d:path("${vertical ? `M${h} 21V${24 - v}` : `M3 ${h}H${v}`}")}`,
        )
        .join(""),
    );
    // Shorten the wings while the arrows exchange lengths. The
    // three rows are six units apart, with a stroke just over two.
    move(
      head,
      poses
        .map(([k, v]) => {
          const w = k === 0 || k === 100 ? 3 : 1.7;
          const d = vertical
            ? `M${h - w} ${24 - v + w}L${h} ${24 - v}L${h + w} ${24 - v + w}`
            : `M${v - w} ${h - w}L${v} ${h}L${v - w} ${h + w}`;
          return `${k}%{d:path("${d}")}`;
        })
        .join(""),
    );
  }
}
{
  const { move } = score("chart-bar-popular", 2380);
  paths(
    move,
    [
      [0, 12, 8, 4],
      [16, 15, 12, 6],
      [34, 4, 9, 14],
      [51, 8, 3, 11],
      [68, 13, 6, 3],
      [83, 11, 9, 5],
      [100, 12, 8, 4],
    ],
    (...ys) =>
      ys.map(
        (y, i) =>
          `M${3 + 6 * i} ${y + 1}a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1V19a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1Z`,
      ),
  );
}
{
  const { move } = score("chart-candle", 2470);
  // Keep highs and lows fixed and trim both wicks to the body.
  paths(
    move,
    [
      [0, 6, 11, 14, 19, 5, 11],
      [16, 11, 17, 12, 18, 7, 12],
      [31, 14, 19, 7, 14, 11, 16],
      [48, 6, 14, 5, 9, 14, 19],
      [65, 5, 9, 12, 16, 7, 15],
      [81, 7, 13, 13, 18, 6, 9],
      [100, 6, 11, 14, 19, 5, 11],
    ],
    (...p) =>
      [6, 12, 18].flatMap((x, i) => {
        const y = p[2 * i],
          z = p[2 * i + 1];
        return [
          `M${x - 2} ${y + 1}a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1V${z - 1}a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1Z`,
          `M${x} 4V${y}`,
          `M${x} ${z}V20`,
        ];
      }),
  );
}
{
  const { move } = score("chart-circles", 2260);
  for (const i of [1, 2]) {
    const s = i === 1 ? 1 : -1;
    move(
      i,
      [
        [0, 0, 0, 1],
        [18, -1.33, -1.33, 0.84],
        [37, -0.61, 4.34, 1.06],
        [53, 2.48, 6.1, 0.96],
        [72, 5.49, 1.13, 1.06],
        [87, 1.39, -0.74, 0.93],
        [100, 0, 0, 1],
      ]
        .map(
          ([t, x, y, k]) =>
            `${t}%{transform:translate(${x * s}px,${y * s}px) scale(${k})}`,
        )
        .join(""),
      12 - 2.5 * s,
      12 - 2.5 * s,
    );
  }
}
{
  const { move } = score("chart-cohort", 2380);
  paths(
    move,
    [
      [0, 9, 15, 9, 15],
      [19, 6.41, 12.14, 12.16, 16.53],
      [37, 11.43, 16.97, 7.11, 11.66],
      [58, 7.25, 16.21, 6.47, 16.53],
      [76, 10.71, 14.22, 11, 14.57],
      [100, 9, 15, 9, 15],
    ],
    (x, u, y, v) => [`M3 ${y}H21V3H3V21H${x}V3`, `M3 ${v}H${u}V3`],
  );
}
{
  const { move } = score("chart-column", 2300);
  for (let i = 0; i < 12; i++) {
    const row = Math.floor(i / 3),
      col = [0, 2, 1][i % 3];
    const t = col * 6 + row * 5;
    move(
      i + 1,
      `${t}%{opacity:1;transform:none}${t + 11}%{opacity:.24;transform:scaleX(.41)}${t + 23}%{opacity:1;transform:scaleX(1.23)}${t + 33}%{transform:none}${t + 44}%{opacity:.43;transform:scaleX(.67)}${t + 58}%{opacity:1;transform:none}`,
      5.5 + col * 6.5,
      20 - 4 * row,
    );
  }
}
{
  const { move } = score("chart-covariate", 2330);
  const poses = [
    [0, 0, 0],
    [18, -3.7, 1.71],
    [39, 2.61, -0.74],
    [58, -1.13, -1.01],
    [75, 1.57, 0.51],
    [100, 0, 0],
  ];
  move(5, poses.map(([t, z]) => `${t}%{d:path("M3 21L20 ${4 - z * 0.61}")}`).join(""));
  for (const [i, x, s] of [
    [1, 18, 1],
    [2, 14, 1],
    [3, 12, -1],
    [4, 8, -1],
  ]) {
    move(
      i,
      poses
        .map(
          ([t, z, d]) =>
            `${t}%{transform:translateY(${r((-0.61 * z * (x - 3)) / 17 + s * d)}px)}`,
        )
        .join(""),
    );
  }
}
{
  const { move } = score("chart-dots", 2460);
  // When two series change order, spread their centres before
  // crossing. Sample the normal along each edge as the slope changes.
  const knots = [
    [0, 9, 15, 7, 5],
    [9, 10, 14.7, 6.8, 6.28],
    [20, 14, 12, 5.4, 6.28],
    [36, 15.4, 7.64, 12.43, 6.28],
    [53, 8.17, 5.32, 15.48, 6.28],
    [71, 6.11, 13.54, 10.69, 6.28],
    [86, 9.3, 14.92, 6.14, 6.28],
    [100, 9, 15, 7, 5],
  ];
  const poses = knots
    .slice(1)
    .flatMap((row, j) =>
      [0, 0.25, 0.5, 0.75].map((t) =>
        row.map((v, i) => r(knots[j][i] + (v - knots[j][i]) * t)),
      ),
    );
  poses.push(knots.at(-1));
  paths(
    move,
    poses,
    (a, b, c, w) => {
      function edge(x, y, z) {
        const h = 2 / Math.hypot(w, z - y);
        return `M${r(x + w * h)} ${r(y + h * (z - y))}L${r(x + w - w * h)} ${r(z - h * (z - y))}`;
      }
      return [
        null,
        ring(14 - w, a),
        ring(14 + w, c),
        ring(14, b),
        edge(14 - w, a, b),
        edge(14, b, c),
      ];
    },
    true,
  );
}
{
  const { move } = score("chart-grid-dots", 2540);
  // Moving rails stop one radius short of all four nodes.
  paths(
    move,
    [
      [0, 6, 12, 18, 6, 12, 18],
      [17, 5.36, 10.18, 17.43, 7.46, 13.14, 18.68],
      [36, 8.23, 13.81, 18.67, 5.41, 10.26, 16.34],
      [55, 5.48, 11.9, 16.94, 5.27, 13.83, 18.47],
      [76, 6.73, 11.38, 18.62, 6.81, 11.69, 17.08],
      [100, 6, 12, 18, 6, 12, 18],
    ],
    (a, b, c, h, k, m) => [
      ring(c, h),
      ring(a, k),
      ring(a, m),
      ring(c, m),
      `M${a + 2} ${m}H${c - 2}`,
      `M${c} ${m + 2}V21`,
      `M${c} 3V${h - 2}`,
      `M${a} ${m + 2}V21`,
      `M${a} ${k - 2}V3`,
      `M${b} 3V21`,
      `M${c} ${h + 2}V${m - 2}`,
      `M${a + 2} ${k}H21`,
      `M21 ${h}H${c + 2}`,
      `M${c - 2} ${h}H3`,
      `M3 ${k}H${a - 2}`,
      `M${c + 2} ${m}H21`,
      `M3 ${m}H${a - 2}`,
      `M${a} ${k + 2}V${m - 2}`,
    ],
  );
}

{
  const { move } = score("chart-infographic", 2410);
  const poses = [
    [0, 0, 17, 14, 13, 12],
    [17, -42, 14, 10, 16, 17],
    [36, 93, 15, 14, 11, 8],
    [56, 168, 18, 7, 14, 10],
    [76, 312, 15, 10, 12, 6],
    [88, 371, 18, 15, 15, 13],
    [100, 360, 17, 14, 13, 12],
  ];
  move(2, poses.map(([t, a]) => `${t}%{transform:rotate(${a}deg)}`).join(""), 7, 7);
  for (const [i, x] of [9, 17, 13, 21].entries())
    move(i + 3, poses.map((p) => `${p[0]}%{d:path("M${x} ${p[i + 2]}V21")}`).join(""));
}
{
  const { move, dot } = score("chart-ppf", 2360);
  // A marker travels on the actual cubic, pausing at each intercept.
  const d = "M19 17C19 10.925 13.627 6 7 6";
  dot(
    0,
    0,
    1.89,
    `0%,100%{offset-path:path("${d}");offset-anchor:0 0;offset-rotate:0deg;opacity:0;offset-distance:100%}10%{opacity:1;offset-distance:100%}31%{offset-distance:57%}56%,66%{opacity:1;offset-distance:0%}86%{opacity:1;offset-distance:72%}`,
  );
  move(
    1,
    "0%,100%{stroke-dasharray:1.24 1.24;stroke-dashoffset:0}12%{opacity:.42}51%,67%{opacity:1}83%{opacity:.58}",
  );
}
{
  const { move } = score("chart-sankey", 2610);
  // The source and sink heights are fixed. Vary the positions of
  // the bends to move the confluence without shifting either end.
  paths(
    move,
    [
      [0, 10.944, 13.056, 10.37, 13.63, 12.474, 12.095],
      [17, 5, 9, 5, 7, 7, 5],
      [41, 14, 18.5, 16.7, 18.8, 19, 15],
      [62, 6, 11, 4.93, 10, 7.4, 5.6],
      [81, 13.81, 16.78, 12.56, 17, 16.64, 14],
      [100, 10.944, 13.056, 10.37, 13.63, 12.474, 12.095],
    ],
    (a, b, c, d, e, f) => [
      `M4 6C${a} 6 ${b} 14 20 14`,
      `M4 12C${c} 12 ${d} 20 20 20`,
      `M20 6C${e} 6 ${f} 18 4 18`,
    ],
  );
}
{
  const { move } = score("chart-scatter-3d", 2580);
  // Orbit the view about the vertical axis. Each sample has its own
  // depth, so the front and back points have different parallax.
  const poses = [
    [0, 0],
    [17, -0.23],
    [37, 0.45],
    [55, 0.38],
    [74, -0.38],
    [87, 0.1],
    [100, 0],
  ];
  paths(move, poses, (a) => {
    const side = (s) =>
      `${r(12 + 9 * s * Math.cos(a) + 4.3 * Math.sin(a))} ${r(13 + 7 * Math.cos(a) - 4.1 * s * Math.sin(a))}`;
    return [`M${side(-1)}L12 13`, `M12 3V13L${side(1)}`];
  });
  for (const [i, [x, d]] of [
    [17, 5],
    [17, 7.2],
    [21, 1],
    [12, 7.41],
    [3, -1],
    [7, 4.4],
    [3, -2.5],
  ].entries()) {
    move(
      i + 3,
      poses
        .map(
          ([t, a]) =>
            `${t}%{transform:translate(${r((x - 12) * (Math.cos(a) - 1) + d * Math.sin(a))}px,${r(0.47 * (d * (Math.cos(a) - 1) - (x - 12) * Math.sin(a)))}px)}`,
        )
        .join(""),
    );
  }
}
{
  const { move } = score("chart-treemap", 2470);
  paths(
    move,
    [
      [0, 12, 15, 12, 16, 16],
      [21, 8, 9, 7, 14.5, 12],
      [38, 12.39, 11, 10, 16.11, 15.24],
      [57, 7.83, 16, 13, 12, 16.47],
      [74, 10, 8.11, 8, 16, 13.5],
      [100, 12, 15, 12, 16, 16],
    ],
    (a, b, c, d, e) => [
      null,
      `M${a} 4V20`,
      `M4 ${b}H${a}`,
      `M${a} ${c}H20`,
      `M${d} ${c}V20`,
      `M${d} ${e}H20`,
    ],
  );
}
