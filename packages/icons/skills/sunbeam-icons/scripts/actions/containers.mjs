import { score } from "./score.mjs";
const r = (x) => +x.toFixed(3);
{
  const { move } = score("box", 2450);
  // Project two 3D horizontal axes onto the page. When the near
  // corner changes, the incoming seam starts at the silhouette.
  const angles = [0, -11, 0, 20, 36, 45, 54, 70, 90, 108, 126, 135, 144, 161, 180];
  const times = [0, 13, 21, 28, 33, 36, 39, 44, 50, 55, 60, 63, 66, 73, 100];
  function project(angle) {
    const a = (angle * Math.PI) / 180;
    const w = r(8 * Math.cos(a)),
      h = r(4.5 * Math.cos(a));
    const x = r(8 * Math.sin(a)),
      y = r(4.5 * Math.sin(a));
    // Keep the projected top face centred over the body.
    const p = (u, v) => `${r(12 + u)} ${r(7.5 + v)}`;
    return [
      p(-x, -h),
      p(w, -y),
      p(w, 9 - y),
      p(x, 9 + h),
      p(-w, 9 + y),
      p(-w, y),
      p(x, h),
    ];
  }
  // At each quarter turn, project both sides of the handoff and
  // switch discretely. A seam must never slide across the face.
  const poses = angles.flatMap((angle, i) => {
    const a = ((angle + 45) % 90) - 45;
    const t = times[i];
    return [
      ...(a === -45 ? [[t - 0.1, project(45), "step-end"]] : []),
      [t, project(a), "linear"],
    ];
  });
  const paths = [
    ([a, b, c, d, e, f]) => [a, b, c, d, e, f, a],
    ([, b, , , , , g]) => [g, b],
    ([, , , d, , , g]) => [g, d],
    ([, , , , , f, g]) => [g, f],
  ];
  for (const [i, line] of paths.entries())
    move(
      i + 1,
      poses
        .map(
          ([t, p, ease]) =>
            `${t}%{d:path("M${line(p).join("L")}");animation-timing-function:${ease}}`,
        )
        .join(""),
    );
}
for (const [side, x, y] of [
  ["top", 0, -1],
  ["bottom", 0, 1],
  ["left", -1, 0],
  ["right", 1, 0],
]) {
  const { move } = score("box-align-" + side, 2130);
  const axis = x ? "X" : "Y";
  const dir = x || y;
  // Lift a docked panel, compact it, then land it back against
  // the selected rail. Retain a gutter to the nearest two pins.
  const poses = [
    [0, 0, 1],
    [16, 0.84, 1.14],
    [38, -4.7, 0.54],
    [48, -4.82, 0.54],
    [61, 1.51, 1.19],
    [72, -1.31, 0.83],
    [83, 0.27, 1.09],
    [100, 0, 1],
  ];
  move(
    1,
    poses
      .map(
        ([t, d, s]) =>
          `${t}%{transform:translate${axis}(${d * dir}px) scale${axis}(${s})}`,
      )
      .join(""),
    12 + 5 * x,
    12 + 5 * y,
  );
  move(
    [2, 7],
    poses
      .map(([t, d]) => `${t}%{transform:translate${axis}(${r(d * dir * 0.55)}px)}`)
      .join(""),
  );
}
{
  const { move } = score("box-model", 2350);
  const poses = [
    [0, 4, 4],
    [17, 2.31, 5.05],
    [38, 5.26, 2.42],
    [56, 5.26, 5.26],
    [71, 2.58, 2.58],
    [86, 4.32, 4.32],
    [100, 4, 4],
  ];
  move(
    1,
    poses
      .map(
        ([t, w, h]) =>
          `${t}%{d:path("M${12 - w} ${12 - h}H${12 + w}V${12 + h}H${12 - w}V${12 - h}")}`,
      )
      .join(""),
  );
  for (const [i, [x, y]] of [
    [1, 1],
    [1, -1],
    [-1, -1],
    [-1, 1],
  ].entries())
    move(
      i + 3,
      poses
        .map(
          ([t, w, h]) =>
            `${t}%{d:path("M${12 + x * w} ${12 + y * h}L${12 + x * 7.3} ${12 + y * 7.3}")}`,
        )
        .join(""),
    );
}
{
  const { move } = score("box-margin", 2220);
  move(
    1,
    "17%{transform:scale(.74)}37%{transform:scale(1.38,1.06)}55%{transform:scale(.8,1.33)}75%{transform:scale(.68)}88%{transform:scale(1.07)}",
    12,
    12,
  );
  move(
    [2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    "16%{transform:scaleY(.86)}39%{transform:scaleY(1.17)}62%{transform:scaleY(1.24)}80%{transform:scaleY(.83)}",
    12,
    12,
  );
  move(
    [12, 13, 14, 15, 16, 17],
    "19%{transform:scaleX(.83)}37%{transform:scaleX(1.23)}59%{transform:scaleX(.93)}74%{transform:scaleX(.79)}",
    12,
    12,
  );
}
{
  const { move } = score("box-padding", 2270);
  for (const [i, x, y] of [
    [2, -1, 1],
    [3, -1, 0],
    [4, -1, -1],
    [5, 1, 1],
    [6, 1, 0],
    [7, 1, -1],
    [8, 0, -1],
    [9, 0, 1],
  ]) {
    move(
      i,
      `19%{transform:translate(${1.15 * x}px,${-1.28 * y}px)}39%{transform:translate(${-1.36 * x}px,${1.13 * y}px)}57%{transform:translate(${-1.41 * x}px,${-1.41 * y}px)}77%{transform:translate(${1.26 * x}px,${1.26 * y}px)}`,
    );
  }
}
{
  const { move } = score("box-multiple", 2250);
  // Trim the obscured sheet at the front sheet's moving edges.
  const poses = [
    [0, 7, 17, 14],
    [17, 5.4, 18.6, 13.5],
    [43, 10.4, 13.6, 11.6],
    [59, 9.9, 14.1, 11.6],
    [79, 5.8, 18.2, 13.58],
    [100, 7, 17, 14],
  ];
  move(
    1,
    poses
      .map(
        ([t, x, y, w]) =>
          `${t}%{d:path("M${x} ${y - w + 2}a2 2 0 0 1 2 -2h${w - 4}a2 2 0 0 1 2 2v${w - 4}a2 2 0 0 1 -2 2h-${w - 4}a2 2 0 0 1 -2 -2v-${w - 4}")}`,
      )
      .join(""),
  );
  move(
    2,
    poses
      .map(
        ([t, x, y]) =>
          `${t}%{d:path("M17 ${y}V19A2 2 0 0 1 15 21H5A2 2 0 0 1 3 19V9A2 2 0 0 1 5 7H${x}")}`,
      )
      .join(""),
  );
}
{
  const { move } = score("box-shapes", 2260);
  // The cut star rocks on the rim. Keep both truncated points seated.
  const poses = [
    [0, 0, 0],
    [19, -1.43, 1.24],
    [36, 0.72, -2.03],
    [51, 0.13, -1.48],
    [68, -1.24, 0.81],
    [85, 0.35, -0.4],
    [100, 0, 0],
  ];
  move(
    2,
    poses
      .map(
        ([t, x, y]) =>
          `${t}%{d:path("M10.6 13L${11.7 + x * 0.6} ${10.8 + y * 0.62}L${10.1 + x} ${7.6 + y}L${13.6 + x} ${8.1 + y}L${16.2 + x} ${5.6 + y}L${16.8 + x} ${9.2 + y}L${20 + x} ${10.8 + y * 0.75}L${16.8 + x * 0.62} ${12.4 + y * 0.45}L16.7 13")}`,
      )
      .join(""),
  );
  move(
    3,
    "16%{transform:translateY(1.77px) rotate(-22deg) scale(.87)}34%{transform:translate(.51px,-1.35px) rotate(115deg)}57%{transform:translate(.86px,4.52px) rotate(227deg) scale(.89)}71%{transform:translateY(1px) rotate(283deg)}100%{transform:rotate(360deg)}",
    5.5,
    5.5,
  );
  move(
    4,
    "17%{transform:translateY(1px)}37%{transform:translate(-1.21px,-1.66px)}59%{transform:translate(-2.66px,-.3px)}",
    12,
    4,
  );
}
