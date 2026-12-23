import { score, pose } from "./score.mjs";
{
  const { move } = score("keyframes", 2530);
  // Keep all three tips in the same order as the ripple passes.
  const phases = [
    [0, 0, 1, 1, 1],
    [15, -0.72, 0.82, 0.94, 0.99],
    [32, 0.44, 1.23, 0.83, 0.91],
    [46, 0.92, 0.96, 1.17, 0.82],
    [63, -0.55, 0.93, 0.94, 1.19],
    [80, 0.32, 1.04, 0.93, 0.92],
    [100, 0, 1, 1, 1],
  ];
  for (const [i, x] of [
    [1, 8],
    [3, 18],
    [2, 22],
  ]) {
    move(
      i,
      phases
        .map(
          ([t, dx, a, b, c]) =>
            `${t}%{transform:translateX(${dx}px) scale(${i === 1 ? 1 - Math.abs(dx) * 0.21 : 1},${i === 1 ? a : i === 3 ? b : c})}`,
        )
        .join(""),
      x,
      12,
    );
  }
}
{
  const { carry, move, dot } = score("ladle", 2790);
  carry(
    "15%{transform:translate(1px,1.23px) rotate(-9deg) scale(.93)}36%{transform:translate(.4px,-2.23px) rotate(13deg) scale(.84)}52%{transform:translate(.56px,-2.26px) rotate(-29deg) scale(.82)}70%{transform:translate(-.43px,-2.36px) rotate(-16deg) scale(.88)}84%{transform:translateY(.42px) rotate(5deg) scale(.92)}",
    12,
    12,
  );
  move(
    2,
    "15%{transform:scaleY(1.45)}36%{transform:scaleY(.61)}52%{transform:scaleY(1.26)}75%{transform:scaleY(.88)}",
    9,
    14,
  );
  dot(
    6.93,
    14.75,
    1.05,
    "49%{opacity:0}53%{opacity:1;transform:translate(-.78px,.39px)}62%{opacity:1;transform:translate(-2.86px,1.43px)}72%,100%{opacity:0;transform:translate(-3.35px,6px)}",
  );
}
{
  const { move, ink } = score("lane", 2570);
  for (const s of [-1, 1])
    move(
      s === 1 ? 2 : 1,
      [
        [0, 8, 8, 0],
        [17, 6.5, 9, -1],
        [36, 3.26, 10, 1.6],
        [54, 4.4, 9.5, -1.93],
        [72, 3.4, 10, 0.32],
        [100, 8, 8, 0],
      ]
        .map(([t, a, b, x]) => `${t}%{d:path("M${12 + s * a + x} 6L${12 + s * b} 19")}`)
        .join(""),
    );
  for (const t of [11, 29, 47])
    ink(
      "M12 6V9",
      `${t}%{opacity:0;transform:scale(.65)}${t + 6}%{opacity:1}${t + 24}%{opacity:1;transform:translateY(9px)}${t + 30}%{opacity:0;transform:translateY(12px)}`,
      12,
      6,
      1.77,
    );
}
{
  const { move } = score("lasso-polygon", 2690);
  move(
    1,
    "0%{stroke-dasharray:1 0;stroke-dashoffset:0}14%{stroke-dasharray:.72 .28;stroke-dashoffset:0}47%{stroke-dasharray:.42 .58;stroke-dashoffset:-.43}78%{stroke-dasharray:.85 .15;stroke-dashoffset:-.87}94%,100%{stroke-dasharray:1 0;stroke-dashoffset:-1}",
  );
  move(
    3,
    "19%{transform:rotate(-28deg)}39%{transform:rotate(42deg)}56%{transform:rotate(-16deg)}73%{transform:rotate(25deg)}",
    5,
    17,
  );
}
{
  const { move } = score("laurel-wreath", 2620);
  for (const [i, x, y, s, j] of [
    [3, 17.5, 8, 1, 2],
    [4, 18.08, 12.9, 1, 1],
    [5, 16, 16.636, 1, 0],
    [6, 8, 16.636, -1, 0],
    [7, 5.92, 12.9, -1, 1],
    [8, 6.5, 8, -1, 2],
  ]) {
    const t = 4 + 9 * j + (s === 1 ? 7 : 0);
    move(
      i,
      `${t}%{transform:none}${t + 12}%{transform:rotate(${-s * 23}deg) scale(.41)}${t + 29}%{transform:rotate(${s * 11}deg) scale(1.17)}${t + 44}%{transform:rotate(${-s * 6}deg) scale(.86)}${t + 60}%{transform:none}`,
      x,
      y,
    );
  }
  move(
    2,
    "21%{transform:scaleX(.61)}43%{transform:scaleX(1.5)}61%{transform:scaleX(.87)}",
    12,
    18,
  );
}
// Fold the overlapping pair into a single contour without painting
// the shared square twice. Its four corners move with both sheets.
for (const mode of ["union", "difference"]) {
  const ticks = mode === "difference";
  pose(
    "layers-" + mode,
    2570,
    [
      [0, 4],
      [16, 5.84],
      [36, 2.6],
      [54, 4.93],
      [74, 3.25],
      [100, 4],
    ],
    (d) => {
      const l = 6 - d / 2,
        m = 6 + d / 2,
        n = 18 - d / 2,
        r = 18 + d / 2;
      const outline = `M${n} ${n}V${r - 2}q0 2 -2 2H${l + 2}q-2 0 -2 -2V${m + 2}q0 -2 2 -2H${m}V${l + 2}q0 -2 2 -2H${r - 2}q2 0 2 2V${n - 2}q0 2 -2 2Z`;
      const a = +(3 - d / 4).toFixed(2);
      return ticks
        ? [
            outline,
            `M${m + a} ${m}H${m}v${a}M${m} ${n - a}V${n}h${a}M${n - a} ${m}H${n}v${a}M${n} ${n - a}V${n}h-${a}`,
          ]
        : [outline];
    },
  );
}
{
  // Place the opening over the travelling bar of the other link.
  pose(
    "layers-linked",
    2470,
    [
      [0, 0],
      [15, -0.12],
      [35, 1.42],
      [54, 0.58],
      [68, 1.14],
      [100, 0],
    ],
    (d) => {
      const a = 4 - d,
        b = 8 + d,
        c = 16 - d,
        e = 20 + d;
      return [
        `M${c + 2.7} ${b}H${e - 1}Q${e} ${b} ${e} ${b + 1}V${e - 2}q0 2 -2 2H${b + 2}q-2 0 -2 -2V${b + 2}q0 -2 2 -2H${c - 2.7}`,
        `M${b - 2.7} ${c}H${a + 1}Q${a} ${c} ${a} ${c - 1}V${a + 2}q0 -2 2 -2H${c - 2}q2 0 2 2V${c - 2}q0 2 -2 2H${b + 2.7}`,
      ];
    },
  );
}
{
  const { move } = score("layers-intersect", 2530);
  for (const s of [-1, 1])
    move(
      s === 1 ? 1 : 2,
      `16%{transform:translate(${s * 1.47}px,${-s * 0.32}px)}38%{transform:translate(${-s * 0.32}px,${-s * 2.1}px)}58%{transform:translate(${s * 1.83}px,${-s * 0.27}px)}78%{transform:translate(${-s * 0.33}px,${s * 0.2}px)}`,
    );
}
// Back sheet and hatching share a group. The mask tracks the
// actual front outline, including the corners at intermediate poses.
for (const suffix of ["selected", "selected-bottom", "subtract"]) {
  const { move, mask } = score("layers-" + suffix, 2640);
  const lower = suffix === "selected-bottom";
  const front = lower ? 5 : 2;
  const pull =
    "16%{transform:translate(-.45px,.3px)}38%{transform:translate(1.92px,-1.96px)}54%{transform:translate(1.44px,-.23px)}71%{transform:translate(-.36px,.47px)}";
  const follow =
    "19%{transform:translate(.41px,-.41px)}42%{transform:translate(-1.76px,1.91px)}58%{transform:translate(-.31px,1.42px)}76%{transform:translate(.3px,-.24px)}";
  move(
    lower ? [1, 2, 3, 4] : 1,
    lower
      ? "15%{transform:translate(.35px,-.55px)}33%{transform:translate(-2.02px,2.04px)}52%{transform:translate(-1.68px,1.18px)}71%{transform:translate(.26px,-.42px)}"
      : follow,
    12,
    12,
  );
  move(
    suffix === "selected" ? [2, 3, 4, 5] : front,
    suffix === "subtract"
      ? "15%{transform:translate(.7px,-.7px)}36%{transform:translate(-.8px,.91px) scale(.9)}51%{transform:translate(-.62px,.74px) scale(.96)}69%{transform:translate(1px,-1px)}"
      : pull,
    14,
    10,
  );
  mask("sheet", front);
}
