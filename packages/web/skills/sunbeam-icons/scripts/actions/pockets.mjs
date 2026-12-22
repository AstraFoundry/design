import { family, symbol } from "./badges.mjs";
import { score } from "./score.mjs";

{
  const { move } = family("flower", "heart", {
    drawing: (body) =>
      '<g transform="translate(.75 .75) scale(.73)">' +
      body.replace('stroke-width="2"', 'stroke-width="2.54"') +
      "</g>",
  });
  move(
    2,
    "14%{transform:rotate(-13deg) scale(.79)}37%{transform:rotate(44deg) scale(1.04)}56%{transform:rotate(65deg) scale(.87)}74%{transform:rotate(79deg) scale(1.03)}100%{transform:rotate(72deg)}",
    12,
    12,
  );
  move(
    1,
    "21%{transform:scale(.64)}45%{transform:scale(1.24)}63%{transform:scale(.78)}78%{transform:scale(1.09)}",
    12,
    12,
  );
}
{
  const { move } = family("flower-tulip", "heart", {
    drawing:
      '<path d="M6.72 8.64V14.38"/><path d="M6.72 14.05Q2.58 14.05 2.58 10.27Q6.72 10.27 6.72 14.05Z"/><path d="M6.72 8.64Q2.66 8.64 2.66 4.11V2.67L4.91 3.88L6.72 1.64L8.53 3.88L10.78 2.67V4.11Q10.78 8.64 6.72 8.64Z"/>',
  });
  move(
    3,
    "14%{transform:scale(.57,.91)}33%{transform:scale(1.18,.86)}51%{transform:scale(.89,1.04)}72%{transform:scale(1.13,.91)}",
    6.72,
    8.64,
  );
  move(
    2,
    "18%{transform:rotate(19deg) scale(.76)}42%{transform:rotate(-11deg)}56%{transform:rotate(7deg) scale(.91)}76%{transform:rotate(-6deg)}",
    6.72,
    14.05,
  );
}
for (const dir of [1, -1]) {
  const { move } = score(dir === 1 ? "fold-down" : "fold-up", 2410);
  // The crease passes a wave across the paper, followed by the arrow.
  for (const [j, i] of [5, 2, 3, 4].entries()) {
    const k = 4 * (dir === 1 ? j : 3 - j);
    move(
      i,
      `${10 + k}%{transform:translateY(${-2.21 * dir}px)}${28 + k}%{transform:translateY(${1.3 * dir}px)}${44 + k}%{transform:none}${61 + k}%{transform:translateY(${1.51 * dir}px)}${81 + k}%{transform:none}`,
    );
  }
  move(
    1,
    [
      [0, 11, 19],
      [14, 9.02, 15.6],
      [34, 12.74, 21.47],
      [47, 11, 18.33],
      [61, 11.87, 20.5],
      [75, 12.29, 21.16],
      [100, 11, 19],
    ]
      .map(([t, a, b]) => {
        const y = dir === 1 ? a : 24 - a,
          h = dir * (b - a);
        return `${t}%{d:path("M12 ${y}v${h}l${3 * dir} ${-3 * dir}m${-6 * dir} 0l${3 * dir} ${3 * dir}")}`;
      })
      .join(""),
  );
}

// Draw the badge variants from the same coordinates as their animated poses.
// Every attachment shares the easing of its supporting edge.
export function hinged(base, marks, frames, draw) {
  const poses = frames.map(([t, ...params]) => [t, draw(...params)]);
  const drawing = poses[0][1].map((d) => `<path d="${d}"/>`).join("");
  const { move } = family(base, marks, { drawing });
  poses[0][1].forEach((_, i) =>
    move(i + 1, poses.map(([t, paths]) => `${t}%{d:path("${paths[i]}")}`).join("")),
  );
}
hinged(
  "foldable-phone",
  "check lock sync x",
  [
    [0, 1, 0],
    [13, 0.88, 0.28],
    [34, 0.65, 1.39],
    [42, 0.66, 1.27],
    [61, 1.05, -0.17],
    [77, 0.84, 0.36],
    [100, 1, 0],
  ],
  (w, y) => {
    const l = 7.21 - 5.38 * w,
      r = 7.21 + 5.38 * w;
    return [
      `M7.21 2.02L${l + w} ${2.02 + y}Q${l} ${2.02 + y} ${l} ${3.54 + y}V${12.46 - y}Q${l} ${13.98 - y} ${l + w} ${13.98 - y}L7.21 13.98V2.02Z`,
      `M7.21 2.02L${r - w} ${2.02 + y}Q${r} ${2.02 + y} ${r} ${3.54 + y}V7.23`,
      `M${7.21 - 2.78 * w} ${11.28 - y * 0.4}h.08`,
    ];
  },
);
{
  const { move } = symbol("input");
  move(
    [1, 2],
    "14%{transform:translateX(.72px) scale(.8)}35%{transform:translateX(-.74px) scale(.88)}53%{transform:translateX(.49px) scale(.76)}72%{transform:translateX(-.42px) scale(.97)}",
    12,
    11.8,
  );
}
// The lower-right corner is fixed. The tab rises as the pocket shrinks
// down and to the right. Its two ends meet the left seam and the rim.
hinged(
  "folder",
  "ai alert bolt check clock code cog dollar down exclamation flame heart info input key lock minus",
  [
    [0, 1.68, 5.87, 2.63],
    [12, 1.46, 5.61, 2.73],
    [34, 3.68, 7.26, 1.75],
    [43, 3.48, 7.11, 1.89],
    [62, 1.58, 5.7, 2.79],
    [78, 2.34, 6.38, 2.23],
    [100, 1.68, 5.87, 2.63],
  ],
  (x, y, h) => [
    `M7.24 13.68H${x + 2.47}Q${x} 13.68 ${x} 11.21V${y + 1.91}Q${x} ${y} ${x + 2.14} ${y}H12.38Q14.26 ${y} 14.26 7.34`,
    `M${x} ${y + 1.91}V${h + 1.93}Q${x} ${h} ${x + 1.84} ${h}H${x + 2.7}C${x + 4.27} ${h} ${x + 4.44} ${y - 0.93} ${x + 5.71} ${y}`,
  ],
);
// Open cover swings forward, with the rear panel still in view.
hinged(
  "folder-open",
  "alert check clock cog down heart info lock minus plus right search sparkle star sync up x",
  [
    [0, 4.21, 7.24],
    [14, 3.14, 6.53],
    [36, 5.86, 8.62],
    [48, 5.69, 8.52],
    [66, 3.48, 6.67],
    [79, 4.76, 7.74],
    [100, 4.21, 7.24],
  ],
  (x, y) => [
    "M2.33 12.97Q1.54 12.29 1.54 10.68V4.62Q1.54 2.36 3.8 2.36H5.74C7.55 2.36 7.14 4.39 9.12 4.39H11.43Q13.83 4.39 13.83 6.79V7.24",
    `M7.24 13.58H3.73Q2.83 13.58 2.33 12.97L${x - 0.38} ${y + 1.11}C${x} ${y} ${x + 0.28} ${y} ${x + 1.34} ${y - 0.18 * (y - 7.24)}L13.83 7.24`,
  ],
);
