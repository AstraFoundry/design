import { score } from "./score.mjs";
const r = (x) => +x.toFixed(3);
{
  const { move, ink } = score("bike", 2540);
  // A two-link leg reaches the crank. Solve from hip to pedal with
  // thigh and shin lengths taken from the resting drawing.
  const poses = Array.from({ length: 17 }, (_, i) => {
    const a = (i * Math.PI) / 4,
      t = [0, 12, 20, 27, 33, 38, 43, 48, 53, 58, 63, 68, 73, 78, 84, 91, 100][i];
    const x = 12 - 2 * Math.sin(a),
      y = 17 + 2 * Math.cos(a);
    const hx = 9,
      hy = 12 + 0.54 * Math.sin(a);
    const dx = x - hx,
      dy = y - hy,
      L = Math.hypot(dx, dy);
    const f = (18 - 16 + L * L) / (2 * L),
      b = Math.sqrt(Math.max(0, 18 - f * f));
    return [
      t,
      r(x),
      r(y),
      r(hx + (dx * f + dy * b) / L),
      r(hy + (dy * f - dx * b) / L),
      r(hy),
    ];
  });
  move(
    3,
    poses
      .map(
        ([t, x, y, u, v, h]) =>
          `${t}%{d:path("M${x} ${y}L${u} ${v}L9 ${h}L14 ${r(h - 4)}L16 11H19");animation-timing-function:linear}`,
      )
      .join(""),
  );
  move(
    4,
    poses
      .map(
        ([t, , , , , h]) =>
          `${t}%{transform:translateY(${r(h - 12)}px);animation-timing-function:linear}`,
      )
      .join(""),
  );
  for (const x of [5, 19]) {
    ink(
      `M${x} 18V15`,
      poses
        .map(
          ([t], i) =>
            `${t}%{opacity:${i === 0 || i === 16 ? 0 : 0.85};transform:rotate(${i * 67.5}deg);animation-timing-function:linear}`,
        )
        .join(""),
      x,
      18,
      1.28,
    );
  }
}
{
  const { move } = score("binary-tree", 2420);
  // Rebalance by moving nodes. Each edge is shortened at both ends
  // by one radius, so its caps meet the circles without entering them.
  const poses = [
    [0, 14, 9, 19, 4, 14],
    [19, 10.3, 5.5, 17, 3.4, 10],
    [32, 10.3, 5.5, 17, 3.4, 10],
    [53, 15.2, 11.6, 20.25, 6.3, 16.9],
    [66, 13.8, 10.1, 19.65, 4.62, 15.2],
    [83, 12.39, 7.65, 18.35, 3.45, 12.1],
    [100, 14, 9, 19, 4, 14],
  ].map(([t, a, b, c, d, e]) => [
    t,
    [
      [d, 20],
      [a, 4],
      [e, 20],
      [b, 12],
      [c, 12],
    ],
  ]);
  for (let i = 0; i < 5; i++)
    move(
      i + 1,
      poses
        .map(
          ([t, p]) => `${t}%{transform:translateX(${r(p[i][0] - poses[0][1][i][0])}px)}`,
        )
        .join(""),
    );
  for (const [i, [a, b]] of [
    [0, 3],
    [3, 1],
    [3, 2],
    [1, 4],
  ].entries())
    move(
      i + 6,
      poses
        .map(([t, p]) => {
          const [x, y] = p[a],
            [u, v] = p[b];
          const k = 2 / Math.hypot(u - x, v - y),
            dx = (u - x) * k,
            dy = (v - y) * k;
          return `${t}%{d:path("M${r(x + dx)} ${r(y + dy)}L${r(u - dx)} ${r(v - dy)}")}`;
        })
        .join(""),
    );
}
{
  const { move } = score("blind", 2480);
  // The short rear shin passes behind the nearer leg. Transfer the
  // visible thigh at the passing pose, with the knees together.
  const poses = [
    [0, 4, 21, 13, 21, 0, 7, 17, 11, 17],
    [14, 5.1, 19.55, 11.8, 21, 0.41, 8.52, 16.54, 10.74, 16.86],
    [24, 7.29, 19.82, 9.04, 21, -0.43, 9.66, 16.29, 9.66, 16.56],
    [33, 6.34, 21, 11.38, 19.78, -0.28, 8.44, 16.91, 11.29, 15.33],
    [46, 4.3, 21, 12.67, 21, 0.28, 7.24, 17, 10.83, 16.9],
    [61, 5.42, 19.53, 11.54, 21, 0.21, 8.48, 16.37, 10.77, 16.64],
    [72, 7.29, 19.86, 9.08, 21, -0.52, 9.7, 16.11, 9.7, 16.54],
    [83, 6.32, 21, 11.37, 19.92, -0.28, 8.37, 16.85, 11.38, 15.48],
    [100, 4, 21, 13, 21, 0, 7, 17, 11, 17],
  ];
  move(
    2,
    poses
      .map(([t, x, y, , , , a, b]) => `${t}%{d:path("M${x} ${y}L${a} ${b}")}`)
      .join(""),
  );
  move(
    3,
    poses
      .map(
        ([t, , , x, y, d, , , a, b]) =>
          `${t}%{d:path("M${x} ${y}L${a} ${b}L8 ${14 + d}L9 ${8 + d}")}`,
      )
      .join(""),
  );
  move(
    4,
    poses.map(([t, , , , , d]) => `${t}%{d:path("M3 12L5 9L9 ${8 + d}L15 12")}`).join(""),
  );
  move(1, poses.map(([t, , , , , d]) => `${t}%{transform:translateY(${d}px)}`).join(""));
  move(
    5,
    "18%{transform:rotate(-14deg)}42%{transform:rotate(19deg)}63%{transform:rotate(-13deg)}84%{transform:rotate(13deg)}",
    16.5,
    14,
  );
}
{
  const { move } = score("blur", 2280);
  const poses = [
    [0, 12],
    [15, 14.7],
    [39, 6.7],
    [54, 7.25],
    [74, 16.63],
    [87, 11.18],
    [100, 12],
  ];
  move(
    2,
    poses
      .map(([t, x]) => {
        const h = Math.sqrt(81 - (x - 12) ** 2);
        return `${t}%{d:path("M${x} ${r(12 - h)}V${r(12 + h)}")}`;
      })
      .join(""),
  );
  for (const [i, y] of [12, 9, 6, 18, 15].entries()) {
    const limit = r(12 + Math.sqrt(81 - (y - 12) ** 2));
    move(3 + i, poses.map(([t, x]) => `${t}%{d:path("M${x} ${y}H${limit}")}`).join(""));
  }
}
{
  const { move } = score("blend-mode", 2320);
  // Sweep two equal disks round a shared centre. Both paths return to
  // their own sides so a second hover starts from the same overlap.
  for (const i of [1, 2]) {
    const s = i === 1 ? 1 : -1;
    move(
      i,
      [
        [0, 0, 0],
        [16, 1.44, 1.46],
        [31, -1.39, 5.81],
        [49, -5, 5],
        [61, -5.93, 0.84],
        [77, -1.83, 1.83],
        [89, 0.51, -0.51],
        [100, 0, 0],
      ]
        .map(([t, x, y]) => `${t}%{transform:translate(${x * s}px,${y * s}px)}`)
        .join(""),
    );
  }
}
{
  const { move, ink } = score("blender", 2310);
  move(5, "13%,62%{transform:scale(1.37)}79%{transform:scale(.72)}", 13, 18);
  move(
    [1, 2, 4],
    "15%{transform:none}23%,37%,51%{transform:rotate(3deg)}30%,44%,58%{transform:rotate(-3deg)}71%{transform:rotate(1deg)}",
    13,
    15,
  );
  ink(
    "M11.38 9Q13.41 7.5 15.39 9M11.86 11.72Q13.35 13.25 14.85 11.72",
    "10%{opacity:0;transform:scale(.44)}21%{opacity:1;transform:rotate(80deg)}43%{transform:rotate(520deg)}63%{transform:rotate(905deg)}74%{opacity:1}87%{opacity:0;transform:rotate(1140deg) scale(.63)}",
    13.4,
    10.5,
    1.45,
  );
}
{
  const { carry, ink } = score("blade", 2170);
  carry(
    "15%{transform:translate(1.5px,-1.52px) scale(.82)}33%{transform:translate(2.6px,-2.6px) scale(.68)}59%{transform:translate(-3.6px,3.6px) scale(.61)}72%{transform:translate(-3.12px,3.11px) scale(.66)}",
    12,
    12,
  );
  ink(
    "M22 7L7 22",
    "0%,100%{stroke-dasharray:24 24;opacity:0;stroke-dashoffset:24}29%{opacity:0}35%{opacity:1;stroke-dashoffset:24}60%{opacity:1;stroke-dashoffset:0}82%{opacity:0;stroke-dashoffset:-24}",
    12,
    12,
    1.38,
  );
}
{
  const { move } = score("blockquote", 2160);
  for (const i of [0, 1]) {
    const t = 6 + i * 14;
    move(
      6 - i,
      `${t}%{transform:none}${t + 14}%{transform:translateY(-1.9px) scale(1.12)}${t + 27}%{transform:translateY(.7px)}${t + 41}%{transform:none}`,
    );
  }
  for (const [j, i] of [4, 3, 1, 2].entries()) {
    const t = 7 + j * 9;
    move(
      i,
      `${t}%{transform:none}${t + 14}%{transform:scaleX(.22)}${t + 31}%{transform:scaleX(1.06)}${t + 47}%{transform:none}`,
      i < 3 ? 6 : 15,
      i === 4 ? 7 : i === 3 ? 11 : i === 1 ? 15 : 19,
    );
  }
}
{
  const { move, ink } = score("bolt", 1810);
  // Compress the charge into the two elbows before releasing it.
  move(
    1,
    [
      [0, 3, 21, 0],
      [17, 8, 16, 1.4],
      [30, 1.77, 22.33, 0],
      [47, 5, 19, -1],
      [61, 2.34, 21.6, 0],
      [76, 3.65, 20.1, 0.78],
      [100, 3, 21, 0],
    ]
      .map(
        ([t, y, z, d]) => `${t}%{d:path("M13 ${y}V10H${19 - d}L11 ${z}V14H${5 + d}Z")}`,
      )
      .join(""),
  );
  for (const [x, y] of [
    [1, -1],
    [-1, 1],
  ])
    ink(
      `M${12 + 5 * x} ${12 + 5 * y}l${3 * x} ${3 * y}`,
      `22%,51%{opacity:0;transform:scale(.52)}32%,62%{opacity:1;transform:translate(${x}px,${y}px)}44%,76%{opacity:0;transform:translate(${1.88 * x}px,${1.88 * y}px)}`,
      12 + 5 * x,
      12 + 5 * y,
      1.51,
    );
}
{
  const { move, ink, dot } = score("bomb", 2230);
  move(
    2,
    "0%,100%{stroke-dasharray:1.25 1.25;stroke-dashoffset:0}14%{stroke-dashoffset:0;animation-timing-function:linear}67%{stroke-dashoffset:1.25;opacity:1}74%{opacity:0}91%{stroke-dashoffset:0;opacity:1}",
  );
  dot(
    0,
    0,
    1.6,
    '0%,100%{offset-path:path("M17 7l1.293 -1.293a2.414 2.414 0 0 0 .707 -1.707a1 1 0 0 1 1 -1h1");offset-anchor:0 0;offset-rotate:0deg;opacity:0}9%{opacity:0;offset-distance:100%}14%{opacity:1;offset-distance:100%;animation-timing-function:linear}67%{opacity:1;offset-distance:0%}73%{opacity:0;offset-distance:0%}',
  );
  for (const d of ["M16 4L15 2", "M20 6L22 5", "M19 3L20 1.8"])
    ink(
      d,
      "58%{opacity:0;transform:scale(.12)}69%{opacity:1;transform:none}81%{opacity:0;transform:scale(1.05)}",
      17,
      7,
      1.46,
    );
  move(
    3,
    "18%{transform:rotate(-24deg)}51%{transform:rotate(18deg)}73%{transform:rotate(-14deg)}",
    10,
    13,
  );
}
{
  const { move, dot } = score("bong", 2360);
  move(
    3,
    "19%{transform:rotate(-9deg) scaleX(.97)}38%{transform:rotate(8deg) scaleX(.98)}59%{transform:rotate(-7deg) scaleX(.97)}76%{transform:rotate(3deg)}",
    11,
    17,
  );
  for (const t of [8, 26, 44])
    dot(
      11,
      16,
      0.83,
      `${t}%{opacity:0;transform:scale(.46)}${t + 8}%{opacity:1;transform:translate(.37px,-1.42px)}${t + 20}%{transform:translate(-.25px,-4.29px)}${t + 36}%{opacity:1;transform:translateY(-9px)}${t + 42}%{opacity:0;transform:translateY(-10px) scale(.48)}`,
    );
}
{
  const { carry, ink } = score("boom", 2030);
  carry(
    "18%{transform:scale(.49) rotate(-13deg)}31%{transform:scale(1.08) rotate(7deg)}45%{transform:scale(.68) rotate(-8deg)}61%{transform:scale(.93) rotate(5deg)}78%{transform:scale(.83) rotate(-4deg)}",
    12,
    12,
  );
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const p = (d) => `${r(12 + d * Math.cos(a))} ${r(12 + d * Math.sin(a))}`;
    ink(
      `M${p(8.8)}L${p(11.1)}`,
      "34%{opacity:0;transform:scale(.65)}46%{opacity:1;transform:none}60%{opacity:0;transform:scale(1.03)}",
      12,
      12,
      1.46,
    );
  }
}
