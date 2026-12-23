import { score } from "./score.mjs";
import outline from "../data/outline.json" with { type: "json" };

for (const kind of ["merge", "merge-alt-left", "merge-alt-right", "merge-both"]) {
  const name = "arrow-" + kind;
  const { move, ink, dot } = score(name, 2370);
  const parts = [...outline[name].matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]);
  const both = kind === "merge-both",
    alt = kind.includes("alt");
  // Only one translucent guide under both tributaries, even where they
  // share the same centreline. Time arrivals at the stem a beat apart.
  const branches = both ? [3, 4] : alt ? [6] : [2, 3];
  ink(
    branches.map((i) => parts[i - 1]).join(""),
    "10%,66%{opacity:.36}80%{opacity:0}",
    12,
    12,
    2.0833,
  );
  for (const [j, index] of branches.entries()) {
    const start = 16 + 16 * j;
    const reverse = both ? 1 : -1;
    const finish = both ? start + 34 : start + 46;
    move(
      index,
      `0%,100%{stroke-dasharray:1.25 1.25;stroke-dashoffset:0}10%,${start}%{opacity:0;stroke-dashoffset:${reverse}}${start + 3}%{opacity:1;stroke-dashoffset:${reverse};animation-timing-function:cubic-bezier(.33,.02,.3,.98)}${finish}%{stroke-dashoffset:0}`,
    );
    dot(
      0,
      0,
      1.62,
      `0%,100%{offset-path:path("${parts[index - 1]}");offset-rotate:0deg;offset-anchor:0 0;opacity:0}${start}%{opacity:0;offset-distance:${both ? 0 : 100}%}${start + 3}%{opacity:1;offset-distance:${both ? 0 : 100}%;animation-timing-function:cubic-bezier(.33,.02,.3,.98)}${finish}%{opacity:1;offset-distance:${both ? 100 : 0}%}${finish + 5}%{opacity:0;offset-distance:${both ? 100 : 0}%}`,
    );
  }
  if (alt) {
    for (let i = 0; i < 4; i++) {
      const t = 21 + 9 * i;
      move(
        i + 2,
        `12%,${t}%{opacity:.42;transform:scale(.76)}${t + 7}%{opacity:1;transform:scale(1.52)}${t + 19}%{transform:none}`,
      );
    }
  }
  if (both)
    move(
      2,
      "16%{transform:scaleY(.7)}40%{transform:scaleY(1.04)}66%{transform:scaleY(.92)}",
      12,
      4,
    );
  move(
    1,
    "14%,41%{transform:scale(.68)}62%{transform:scale(1.22)}70%{transform:scale(.87)}81%{transform:scale(1.12)}",
    12,
    both ? 4 : 3,
  );
}

for (const [side, dx, dy] of [
  ["down", 0, 1],
  ["up", 0, -1],
  ["right", 1, 0],
  ["left", -1, 0],
]) {
  const point = (d, b = 0) =>
    `${+(12 + dx * d - dy * b).toFixed(3)} ${+(12 + dy * d + dx * b).toFixed(3)}`;
  const shift = (d) =>
    `transform:translate(${+(dx * d).toFixed(2)}px,${+(dy * d).toFixed(2)}px)`;
  {
    const { move } = score("arrow-move-" + side, 2230);
    // Approach the marker, pull it forward and let it settle back.
    const poses = [
      [0, -1, 9, -7],
      [16, -2.8, 4.1, -8.48],
      [26, -2.2, 4.8, -7.86],
      [46, 3.38, 10.42, -2.57],
      [59, 4.79, 10.1, -0.91],
      [76, -0.44, 8.5, -6.07],
      [89, -1.65, 9.2, -7.37],
      [100, -1, 9, -7],
    ];
    move(
      1,
      poses.map(([t, a, z]) => `${t}%{d:path("M${point(a)}L${point(z)}")}`).join(""),
    );
    move(2, poses.map(([t, , z]) => `${t}%{${shift(z - 9)}}`).join(""));
    move(3, poses.map(([t, , , x]) => `${t}%{${shift(x + 7)}}`).join(""));
  }
  for (const dashed of [false, true]) {
    const { move } = score("arrow-narrow-" + side + (dashed ? "-dashed" : ""), 1850);
    // The folded vanes draw back and spread on release. Leave at least
    // one stroke width between neighbouring dashes at all times.
    const steps = [
      [0, 7, 4, 1, -2, -3.5, -6.5, -7],
      [16, 2.21, 2.73, -2, -4.3, -5, -7.5, -8],
      [27, 2.8, 2.41, -2, -4.5, -5.3, -8.1, -8.6],
      [42, 10.54, 5.6, 2.3, -1.2, -3, -6.5, -8.3],
      [56, 8.57, 3.64, 3, 0.3, -1.2, -4, -4.6],
      [72, 5.33, 3.4, -0.4, -2.9, -4.5, -7, -8],
      [86, 7.6, 4.16, 1.2, -1.7, -3.1, -6, -6.62],
      [100, 7, 4, 1, -2, -3.5, -6.5, -7],
    ];
    move(
      1,
      steps
        .map(([t, z, , b, c, d, e, f]) => {
          const tail = dashed
            ? `L${point(b)}M${point(c)}L${point(d)}M${point(e)}L${point(f)}`
            : `L${point(f)}`;
          return `${t}%{d:path("M${point(z)}${tail}")}`;
        })
        .join(""),
    );
    for (const i of [0, 1]) {
      move(
        i + 2,
        steps
          .map(([t, z, w]) => `${t}%{d:path("M${point(z)}L${point(z - w, i ? w : -w)}")}`)
          .join(""),
      );
    }
  }
}
