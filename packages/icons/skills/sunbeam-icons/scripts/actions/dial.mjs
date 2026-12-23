import { score } from "./score.mjs";
const r = (x) => +x.toFixed(3);
for (const [side, x, y] of [
  ["up", 0, -1],
  ["down", 0, 1],
  ["left", -1, 0],
  ["right", 1, 0],
]) {
  // Author the direction in local coordinates. The transverse vector
  // is a quarter turn so one drawing works for all four orientations.
  const p = (a, b = 0) => `${r(12 + x * a - y * b)} ${r(12 + y * a + x * b)}`;
  const v = (z, w) => `M${p(z - w, -w)}L${p(z)}L${p(z - w, w)}`;
  {
    const { move } = score("chevron-compact-" + side, 1930);
    const poses = [
      [0, -1, 2, 8],
      [16, -3.72, -2.63, 7.14],
      [34, -0.89, 6.76, 6.36],
      [49, 0.81, 4.72, 7.63],
      [64, -1.36, 0.59, 8.26],
      [78, -0.67, 3.41, 7.91],
      [100, -1, 2, 8],
    ];
    move(
      1,
      poses
        .map(([t, b, a, w]) => `${t}%{d:path("M${p(b, -w)}L${p(a)}L${p(b, w)}")}`)
        .join(""),
    );
  }
  {
    const { move } = score("circle-caret-" + side, 2090);
    const i = side === "down" ? 2 : 1;
    const poses = [
      [0, 3, -1, 4],
      [17, 1, -3.24, 3.56],
      [35, 5.78, 0.14, 4.57],
      [49, 4.64, 0.61, 3.78],
      [63, 1.67, -2.21, 4.17],
      [79, 3.86, -0.62, 4.28],
      [100, 3, -1, 4],
    ];
    move(
      i,
      poses
        .map(([t, a, b, h]) => `${t}%{d:path("M${p(a)}L${p(b, -h)}L${p(b, h)}Z")}`)
        .join(""),
    );
    move(
      3 - i,
      "17%{transform:scale(.9)}37%{transform:scale(1.09)}57%{transform:scale(.95)}77%{transform:scale(1.04)}",
      12,
      12,
    );
  }
  {
    const { move } = score("circle-chevrons-" + side, 2150);
    // Move the leading chevron first. As the back one catches it,
    // flatten the wings and keep a gap between the two strokes.
    const poses = [
      [0, 0, 4, 3],
      [15, -1.92, 2.87, 2.21],
      [31, -0.68, 5.62, 3.23],
      [45, 1.85, 5.91, 2.52],
      [57, 0.42, 4.91, 2.97],
      [71, -1.38, 3.02, 2.4],
      [84, 0.23, 4.42, 3.16],
      [100, 0, 4, 3],
    ];
    for (const i of [1, 2])
      move(i, poses.map((q) => `${q[0]}%{d:path("${v(q[i], q[3])}")}`).join(""));
  }
  {
    const { move } = score("circle-open-arrow-" + side, 2310);
    // The free end of the open ring slides along the same nine-unit
    // radius while the end joined to the shaft stays exactly fixed.
    const sweep = x === 1 || y === 1 ? 1 : 0;
    const s = sweep ? 1 : -1;
    const stops = [
      [0, 26.38, 4, 4],
      [18, 49, 0.6, 3.16],
      [36, 78, -1.1, 2.73],
      [52, 21, 5.81, 4.23],
      [65, 18, 5.17, 3.8],
      [79, 38, 2.06, 3.16],
      [100, 26.38, 4, 4],
    ];
    // A long straight interpolation between arc endpoints would
    // pull the centre of the ring off axis. Subdivide at ten degrees.
    const poses = stops.slice(1).flatMap((stop, j) => {
      const prev = stops[j];
      const n = Math.ceil(Math.abs(stop[1] - prev[1]) / 10);
      return Array.from({ length: n }, (_, k) =>
        prev.map((v, i) => r(v + ((stop[i] - v) * k) / n)),
      );
    });
    poses.push(stops.at(-1));
    move(
      1,
      poses
        .map(([t, a, z]) => {
          const angle = (a * Math.PI) / 180;
          return `${t}%{d:path("M${p(-9 * Math.cos(angle), -s * 9 * Math.sin(angle))}A9 9 0 1 ${sweep} ${p(-9)}L${p(z)}");animation-timing-function:linear}`;
        })
        .join(""),
    );
    move(
      2,
      poses
        .map(
          ([t, , z, w]) => `${t}%{d:path("${v(z, w)}");animation-timing-function:linear}`,
        )
        .join(""),
    );
  }
}
for (const right of [false, true]) {
  const { move } = score("chevron-" + (right ? "right" : "left") + "-pipe", 2210);
  const s = right ? 1 : -1;
  const poses = [
    [0, 0, 6, 0],
    [17, -3.74, 4.81, 0],
    [34, 2.74, 5.83, 0.71],
    [43, 4.16, 4.33, 2.23],
    [58, 0.16, 5.97, 0.28],
    [73, 2.24, 5.74, 0.47],
    [86, -0.62, 5.66, -0.28],
    [100, 0, 6, 0],
  ];
  move(
    right ? 1 : 2,
    poses
      .map(
        ([t, a, w]) =>
          `${t}%{d:path("M${r(12 + s * (a - w))} ${r(12 - w)}L${r(12 + s * a)} 12L${r(12 + s * (a - w))} ${r(12 + w)}")}`,
      )
      .join(""),
  );
  move(
    right ? 2 : 1,
    poses.map(([t, , , z]) => `${t}%{transform:translateX(${z * s}px)}`).join(""),
  );
}
for (const [dir, x, y] of [
  ["down-left", -1, 1],
  ["down-right", 1, 1],
  ["up-left", -1, -1],
]) {
  const { move } = score("circle-arrow-" + dir, 2220);
  // Normalise the split of the elbow and shaft across imported drawings.
  const poses = [
    [0, 3, 3, 6],
    [17, 0.61, 4.17, 4.48],
    [34, 3.84, 3.89, 5.63],
    [48, 4.09, 0.47, 5.82],
    [61, 2.53, 1.97, 4.71],
    [77, 3.68, 3.62, 6.21],
    [100, 3, 3, 6],
  ];
  function point(u, v) {
    return `${r(12 + x * u)} ${r(12 + y * v)}`;
  }
  move(
    2,
    poses
      .map(([t, z, b]) => `${t}%{d:path("M${point(-b, -b)}L${point(z, z)}")}`)
      .join(""),
  );
  move(
    3,
    poses
      .map(
        ([t, z, , w]) =>
          `${t}%{d:path("M${point(z - w, z)}L${point(z, z)}L${point(z, z - w)}")}`,
      )
      .join(""),
  );
}

{
  const { move } = score("circle-asterisk", 2210);
  // Keep the spokes at their drawn angles and stagger their radii.
  const spin =
    "0%{transform:rotate(0deg)}16%{transform:rotate(-16deg)}38%{transform:rotate(64deg)}59%{transform:rotate(158deg)}76%{transform:rotate(191deg)}100%{transform:rotate(180deg)}";
  for (const [i, [x, y]] of [
    [0, 3.5],
    [3, 2],
    [3, -2],
  ].entries()) {
    const t = i * 7;
    const d = [
      [0, 1],
      [t + 13, 0.69],
      [t + 29, 1.53],
      [t + 48, 0.77],
      [t + 64, 1.33],
      [t + 77, 0.94],
      [100, 1],
    ]
      .map(
        ([k, h]) =>
          `${k}%{d:path("M${r(12 - x * h)} ${r(12 - y * h)}L${r(12 + x * h)} ${r(12 + y * h)}")}`,
      )
      .join("");
    move(i + 1, spin + d, 12, 12);
  }
}
for (const dashed of [false, true]) {
  const { move } = score(dashed ? "circle-dashed-percentage" : "circle-percentage", 2320);
  if (dashed)
    move(
      [2, 3, 4, 5, 6, 7, 8, 9],
      "16%{transform:rotate(-18deg)}49%{transform:rotate(112deg)}71%{transform:rotate(191deg)}100%{transform:rotate(180deg)}",
      12,
      12,
    );
  move(
    dashed ? 1 : 2,
    "0%,100%{stroke-dasharray:1.27 1.27;stroke-dashoffset:0}13%{stroke-dashoffset:-1.18;opacity:0}18%{stroke-dashoffset:1.18;opacity:0}23%{opacity:1}43%{stroke-dashoffset:0}52%{transform:scale(1.18)}71%{transform:scale(.86)}",
    12,
    12,
  );
  for (const [i, s] of [
    [dashed ? 10 : 3, -1],
    [dashed ? 11 : 4, 1],
  ]) {
    const t = s === 1 ? 14 : 0;
    move(
      i,
      `${t}%{transform:none}${t + 12}%{transform:translate(${-s * 1.41}px,${-s * 1.41}px) scale(.61)}${t + 26}%{transform:translate(${s * 1.17}px,${s * 1.17}px) scale(1.44)}${t + 42}%{transform:translate(${s * 0.17}px,${-s * 0.78}px) scale(.89)}${t + 58}%{transform:translate(${-s * 0.98}px,${s * 0.96}px) scale(1.33)}${t + 77}%{transform:none}`,
      12 + s * 3,
      12 + s * 3,
    );
  }
}
{
  const { move } = score("circle-dotted", 2370);
  // A travelling impulse pushes each successive dot inward, then out.
  for (let i = 0; i < 12; i++) {
    const a = (-(i + 1) * Math.PI) / 6;
    const t = i * 4;
    const x = Math.sin(a),
      y = -Math.cos(a);
    move(
      i + 1,
      [
        [t, 0, 1],
        [t + 11, -3.64, 1.37],
        [t + 22, 0.93, 0.91],
        [t + 34, -1, 1.11],
        [t + 45, 0, 1],
      ]
        .map(
          ([k, d, w]) =>
            `${k}%{transform:translate(${r(x * d)}px,${r(y * d)}px) scale(${w})}`,
        )
        .join(""),
      r(12 + 9 * x),
      r(12 + 9 * y),
    );
  }
}
for (const vertical of [true, false]) {
  const { move } = score(vertical ? "circle-half-vertical" : "circle-half", 2360);
  // A projected semicircle passes through both quarter phases. The
  // tangent at each pole turns with the arc, without exposed caps.
  const p = (u, v) => (vertical ? `${12 + v} ${12 + u}` : `${12 + u} ${12 + v}`);
  const poses = [
    [0, 0],
    [16, 3.63],
    [33, 5.55],
    [45, 4.91],
    [61, -4.93],
    [74, -5.56],
    [89, 0.88],
    [100, 0],
  ];
  move(
    2,
    poses
      .map(
        ([t, h]) =>
          `${t}%{d:path("M${p(0, -9)}C${p(h * 0.552, -9)} ${p(h, -4.97)} ${p(h, 0)}C${p(h, 4.97)} ${p(h * 0.552, 9)} ${p(0, 9)}")}`,
      )
      .join(""),
  );
}
{
  const { move, ink } = score("circle-play", 2520);
  move(
    1,
    "12%{transform:translateX(-1.26px) scale(.82);opacity:1}26%{transform:translateX(1.56px) scale(.71);opacity:1}33%,67%{transform:scaleX(.08);opacity:0}79%{transform:scale(1.14);opacity:1}89%{transform:scale(.94)}",
    12,
    12,
  );
  ink(
    "M10 8.62V15.38M14 8.62V15.38",
    "27%{opacity:0;transform:scale(.23)}39%{opacity:1;transform:scale(1.12)}47%,62%{opacity:1;transform:none}74%{opacity:0;transform:scale(.21)}",
    12,
    12,
    2.08,
  );
  move(
    2,
    "0%,100%{stroke-dasharray:1.17 1.17;stroke-dashoffset:0}23%{stroke-dashoffset:.26}38%{stroke-dashoffset:.38;animation-timing-function:linear}76%{stroke-dashoffset:0}",
    12,
    12,
  );
}
{
  const { move } = score("circle-plus-minus", 2090);
  move(
    2,
    "17%{transform:scaleX(.64)}36%{transform:scaleX(1.41)}59%{transform:scaleX(.83)}76%{transform:scaleX(1.14)}",
    12,
    10,
  );
  move(
    4,
    "14%{transform:scaleY(.29)}29%,48%{transform:scaleY(.01);opacity:0}64%{opacity:1;transform:scaleY(1.12)}79%{transform:scaleY(.86)}",
    12,
    10,
  );
  move(
    3,
    "16%{transform:translateY(-1.91px) scaleX(.83)}32%{transform:translateY(-1.41px) scaleX(1.26)}53%{transform:translateY(.65px) scaleX(.52)}72%{transform:scaleX(1.28)}",
    12,
    16,
  );
}
{
  const { move } = score("circle-rectangle", 2320);
  const poses = [
    [0, 5, 2, 0],
    [15, 3.25, 3.25, -13],
    [36, 2, 5, 0],
    [54, 2, 4.7, 12],
    [73, 3.66, 3.66, 78],
    [87, 2, 4.7, 93],
    [100, 2, 5, 90],
  ];
  move(
    2,
    poses
      .map(
        ([t, x, y, a]) =>
          `${t}%{d:path("M${12 - x} ${12 - y}H${12 + x}V${12 + y}H${12 - x}Z");transform:rotate(${a}deg)}`,
      )
      .join(""),
    12,
    12,
  );
}
{
  const { move } = score("circle-square", 2440);
  const poses = [
    [0, 0, 0, 1, 0],
    [17, -1.19, -1.21, 0.81, -12],
    [36, 5.64, -0.54, 0.89, 35],
    [53, 6.18, 5.83, 0.87, 92],
    [71, 0.29, 6.16, 0.89, 147],
    [86, -0.31, 0.26, 0.86, 185],
    [100, 0, 0, 1, 180],
  ];
  for (const i of [1, 2]) {
    const s = i === 1 ? 1 : -1;
    move(
      i,
      poses
        .map(
          ([t, x, y, k, a]) =>
            `${t}%{transform:translate(${s * x}px,${s * y}px) rotate(${a}deg) scale(${k})}`,
        )
        .join(""),
      i === 1 ? 9.5 : 15.5,
      i === 1 ? 9.5 : 15.5,
    );
  }
}
{
  const { move } = score("circle-triangle", 2230);
  move(
    2,
    "14%{transform:scale(.69) rotate(-15deg)}35%{transform:scale(.57) rotate(65deg)}52%{transform:scale(.73) rotate(138deg)}71%{transform:scale(.56) rotate(210deg)}83%{transform:scale(.81) rotate(248deg)}100%{transform:rotate(240deg)}",
    12,
    12,
  );
}
{
  const { move } = score("circles", 2570);
  // Rotate all three centres about the circumcentre, avoiding a
  // shortcut through the middle when moving between positions.
  move(
    [1, 2, 3],
    "12%{transform:rotate(-11deg) scale(.93)}34%{transform:rotate(109deg) scale(.92)}46%{transform:rotate(121deg) scale(.99)}66%{transform:rotate(252deg) scale(.91)}78%{transform:rotate(237deg) scale(.93)}100%{transform:rotate(360deg)}",
    12,
    13.4875,
  );
}
{
  const { move } = score("circles-dots", 2530);
  // Tuck the inner satellites in before the two rings counter-rotate.
  const poses = [
    [0, 0, 1],
    [12, 0, 0.65],
    [25, 46, 0.62],
    [42, 94, 0.63],
    [50, 90, 0.9],
    [58, 90, 0.63],
    [76, 158, 0.62],
    [86, 180, 0.65],
    [100, 180, 1],
  ];
  for (const [i, s] of [
    [1, 1],
    [2, -1],
  ])
    move(
      i === 1 ? [1, 2, 3, 4] : [5, 6, 7, 8],
      poses
        .map(
          ([t, a, k]) => `${t}%{transform:rotate(${s * a}deg) scale(${i === 1 ? k : 1})}`,
        )
        .join(""),
      12,
      12,
    );
}
