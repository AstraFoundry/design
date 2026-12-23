import { pose, score, trace } from "./score.mjs";
pose(
  "rectangle",
  2790,
  [
    [0, 9, 7, 2],
    [13, 6, 8, 3],
    [34, 10, 4.4, 1],
    [53, 7.46, 7.46, 7.4],
    [69, 5.21, 8.79, 2],
    [84, 9.37, 6.71, 3.1],
    [100, 9, 7, 2],
  ],
  (w, h, r) => [
    `M${12 - w} ${12 - h + r}a${r} ${r} 0 0 1 ${r} -${r}h${2 * (w - r)}a${r} ${r} 0 0 1 ${r} ${r}v${2 * (h - r)}a${r} ${r} 0 0 1 -${r} ${r}h-${2 * (w - r)}a${r} ${r} 0 0 1 -${r} -${r}v-${2 * (h - r)}`,
  ],
);
for (const top of [false, true]) {
  const s = top ? 1 : -1,
    flag = top ? 1 : 0;
  pose(
    "rectangle-rounded-" + (top ? "top" : "bottom"),
    2690,
    [
      [0, 6, 6],
      [13, 1.4, 4],
      [35, 8.96, 8.38],
      [53, 2.21, 5.35],
      [72, 7.78, 7.34],
      [86, 5.31, 5.56],
      [100, 6, 6],
    ],
    (r, h) => [
      `M${3 + r} ${12 - s * h}H${21 - r}a${r} ${r} 0 0 ${flag} ${r} ${s * r}V${12 + s * 5}a1 1 0 0 ${flag} -1 ${s}H4a1 1 0 0 ${flag} -1 ${-s}V${12 + s * (r - h)}a${r} ${r} 0 0 ${flag} ${r} ${-s * r}`,
    ],
  );
}
// Rotate the block by trading width between the visible faces. The
// three edges of the top fold share a vertex even during a reversal.
pose(
  "rectangular-prism",
  2950,
  [
    [0, 9],
    [16, 7.13],
    [35, 13.91],
    [49, 16.47],
    [68, 10.14],
    [83, 8.17],
    [100, 9],
  ],
  (x) => {
    const a = (x - 9) * 0.5,
      y = 13.5;
    return [
      `M21 ${14.008 + a}v-5.018a1.98 1.98 0 0 0 -1 -1.717L${25 - x} 5.265a2.016 2.016 0 0 0 -2 0L4 ${10.273 - a}c-.619 .355 -1 1.01 -1 1.718v5.018c0 .709 .381 1.363 1 1.717L${x - 1} 20.734a2.016 2.016 0 0 0 2 0L20 ${15.726 + a}c.619 -.355 1 -1.01 1 -1.718`,
      `M${x} 21V${y}`,
      `M${x} ${y}L20.5 ${8 + a}`,
      `M3.5 ${11 - a}L${x} ${y}`,
    ];
  },
);
{
  // Hold the outside ends inside the bezel as the aperture closes.
  const { carry } = pose(
    "reference-image",
    2820,
    [
      [0, 3],
      [19, 4.57],
      [36, 1.53],
      [43, 1.78],
      [59, 4.22],
      [72, 2.41],
      [85, 3.29],
      [100, 3],
    ],
    (r) => {
      const d = r / Math.sqrt(2);
      return [
        `M${12 + d} ${12 - d}L19.071 14.829`,
        `M5 15L12 ${12 + r}`,
        `M12 ${12 - r}L19 9`,
        `M9.172 19.071L${12 + d} ${12 + d}`,
        `M${12 - d} ${12 - d}L14.829 4.929`,
        `M9 5L${12 - r} 12`,
        `M${12 + r} 12L15 19`,
        `M4.93 9.172L${12 - d} ${12 + d}`,
        `M${12 + r} 12a${r} ${r} 0 1 1 ${-2 * r} 0a${r} ${r} 0 1 1 ${2 * r} 0`,
      ];
    },
    [1, 3, 4, 5, 6, 7, 8, 9, 10],
  );
  carry(
    "17%{transform:rotate(-14deg) scale(.93)}39%{transform:rotate(58deg) scale(.91)}58%{transform:rotate(98deg)}73%{transform:rotate(83deg) scale(.97)}100%{transform:rotate(90deg)}",
    12,
    12,
  );
}
for (const name of ["refresh", "refresh-dot"]) {
  const { move } = score(name, 2650);
  const s = -1;
  move(
    [1, 2],
    `13%{transform:rotate(${-s * 26}deg) scale(.86)}26%{transform:rotate(${s * 47}deg) scale(.96)}55%{transform:rotate(${s * 348}deg) scale(.88)}68%{transform:rotate(${s * 385}deg) scale(1.02)}82%{transform:rotate(${s * 354}deg) scale(.95)}100%{transform:rotate(${s * 360}deg)}`,
    12,
    12,
  );
  if (name === "refresh-dot")
    move(
      3,
      "12%{transform:scale(.57)}29%{transform:scale(1.57)}48%{transform:scale(.68)}64%{transform:scale(1.39)}79%{transform:scale(.91)}",
    );
}
{
  const { move } = score("reload", 2830);
  move(
    [1, 2],
    "16%{transform:translateY(2.3px) rotate(-53deg) scale(.84)}32%{transform:translateY(-.64px) rotate(84deg) scale(.88)}57%{transform:translateY(-.43px) rotate(387deg) scale(.91)}73%{transform:rotate(347deg) scale(.94)}86%{transform:rotate(364deg)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
}
{
  const { move } = score("repeat-once", 2640);
  // Half a turn hands the top arrow to the bottom one.
  move(
    [1, 2],
    "16%{transform:rotate(-17deg) scale(.88)}39%{transform:rotate(95deg) scale(.91)}58%{transform:rotate(191deg) scale(1.03)}73%{transform:rotate(175deg)}100%{transform:rotate(180deg)}",
    12,
    12,
  );
  trace(move, 3, 43, 27);
}
pose(
  "resize",
  2670,
  [
    [0, 8],
    [16, 4.19],
    [36, 10.01],
    [53, 6.24],
    [72, 9.66],
    [85, 7.17],
    [100, 8],
  ],
  (s) => [
    `M4 ${19 - s}V19a1 1 0 0 0 1 1H${5 + s}M4 6v-1a1 1 0 0 1 1 -1h1M11 4h2M18 4h1a1 1 0 0 1 1 1v1M20 11v2M20 18v1a1 1 0 0 1 -1 1h-1`,
    `M4 ${20 - s}h${s - 1}a1 1 0 0 1 1 1V20`,
  ],
);
{
  const { move, ink } = score("rice-bowl", 2930);
  move(
    1,
    "14%{transform:translateY(-1.14px) rotate(-6deg) scale(.91)}29%{transform:translateY(2.31px) rotate(6deg) scale(.92)}46%{transform:translateY(1.64px) rotate(-3deg)}67%{transform:translateY(1.31px)}83%{transform:translateY(.73px) scale(.96)}",
  );
  for (const [i, x] of [8, 12, 16].entries()) {
    const t = 14 + i * 9;
    ink(
      `M${x} 6q1.3 -1 0 -2t0 -2`,
      `${t}%{opacity:0;transform:translateY(1.73px) scale(.38)}${t + 14}%{opacity:.58;transform:translateY(.73px)}${t + 27}%{opacity:.87;transform:translate(-.47px,.18px) scale(-1,.95)}${t + 44}%{opacity:0;transform:translateY(-1px) scale(.63)}`,
      x,
      4,
      1.66,
    );
  }
}
{
  const { move } = score("rings", 2910);
  for (const i of [1, 2]) {
    const s = i === 1 ? -1 : 1,
      t = i === 1 ? 0 : 5;
    move(
      [i, i + 2],
      `${t + 12}%{transform:rotate(${s * 2.18}deg)}${t + 31}%{transform:rotate(${-s * 15}deg)}${t + 49}%{transform:rotate(${s * 2.18}deg)}${t + 68}%{transform:rotate(${-s * 9}deg)}${t + 81}%{transform:rotate(${s * 1.43}deg)}`,
      12 + s * 5,
      4,
    );
  }
}
for (const name of ["ripple", "ripple-down", "ripple-up"]) {
  const down = name === "ripple-down";
  const up = name === "ripple-up";
  const { move } = pose(
    name,
    2820,
    Array.from({ length: 17 }, (_, k) => {
      const t = k / 16,
        theta = 2 * Math.PI * (2 * t - 0.16 * Math.sin(2 * Math.PI * t));
      return [100 * t, 3 * Math.cos(theta), 1.5 * Math.sin(theta)];
    }),
    (a, b) =>
      [7, 17, 12].map((y, i) => {
        // A sine and cosine moving a quarter-cycle apart give the wave its
        // direction. Split at each crest, then trim the final span at the arrow.
        const end = down ? [18, 9.427, 13.012][i] : up ? [18, 9.434, 12.882][i] : 18;
        const heights = [b, -a / 2, -b, a / 2, b],
          controls = [b - a / 2, -b - a / 2, -b + a / 2, b + a / 2];
        let path = `M3 ${y + b}`;
        for (let j = 0; 4.5 * j < end; j++) {
          const u = Math.min(1, end / 4.5 - j),
            p = heights[j],
            q = controls[j],
            r = heights[j + 1];
          path += `Q${3 + 4.5 * j + 2.25 * u} ${y + p + (q - p) * u} ${3 + 4.5 * (j + u)} ${y + p * (1 - u) ** 2 + 2 * q * u * (1 - u) + r * u * u}`;
        }
        return path;
      }),
    [],
    "linear",
  );
  if (up)
    move(
      [4, 5],
      "13%{transform:translateY(.41px) scale(.94)}31%{transform:translate(.32px,-1.86px) scale(.78)}47%{transform:translateY(.57px)}64%{transform:translate(.23px,-1.31px) scale(.86)}79%{transform:scale(.94)}",
      19,
      19,
    );
  if (down)
    move(
      [4, 5],
      "14%{transform:translate(.34px,-.82px) scale(.89)}29%{transform:translateY(.67px) scale(.96)}43%{transform:translate(.51px,-.94px) scale(.78)}59%{transform:translateY(.68px)}75%{transform:translate(.34px,-.73px) scale(.91)}",
      19,
      19,
    );
}
