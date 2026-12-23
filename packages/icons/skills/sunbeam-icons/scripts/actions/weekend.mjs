import outline from "../data/outline.json" with { type: "json" };
import { score } from "./score.mjs";

{
  const { move } = score("grain", 2390);
  // Pass a change of density diagonally through the lattice.
  for (const [j, x, y] of [
    [1, 4.5, 9.5],
    [2, 9.5, 4.5],
    [3, 9.5, 14.5],
    [4, 4.5, 19.5],
    [5, 14.5, 9.5],
    [6, 19.5, 4.5],
    [7, 14.5, 19.5],
    [8, 19.5, 14.5],
  ]) {
    const t = 6 + (x - 4.5) * 1.55 + (y - 4.5) * 0.97;
    move(
      j,
      `${t}%{transform:none}${t + 11}%{transform:translate(1.09px,-1.07px) scale(1.38)}${t + 22}%{transform:translate(1.65px,1.07px) scale(.41)}${t + 36}%{transform:translate(-1px,.91px) scale(1.16)}${t + 49}%{transform:none}`,
      x,
      y,
    );
  }
}
{
  const { move } = score("grape", 2480);
  const waves = [
    [0, 0],
    [15, 14],
    [36, -21],
    [54, 17],
    [70, -10],
    [85, 5],
    [100, 0],
  ];
  move(
    2,
    "16%{transform:rotate(-24deg)}33%{transform:rotate(21deg)}54%{transform:rotate(-14deg)}74%{transform:rotate(8deg)}",
    12,
    9,
  );
  move(
    [6, 7, 8, 4, 5],
    waves.map(([t, a]) => `${t}%{transform:rotate(${a}deg)}`).join(""),
    12,
    9,
  );
  // Lag the lowest grape by one beat. Rotate its attachment point
  // with the bunch, then let gravity pull it back below the pair.
  move(
    3,
    waves
      .map(([t, a], i) => {
        const theta = (a * Math.PI) / 180,
          lag = ((waves[Math.max(0, i - 1)][1] - a) * Math.PI) / 360;
        return `${t}%{transform:translate(${-6 * Math.sin(theta) - 4 * Math.sin(theta + lag)}px,${6 * Math.cos(theta) + 4 * Math.cos(theta + lag) - 10}px)}`;
      })
      .join(""),
    12,
    19,
  );
}
{
  const { move, ink } = score("grave", 2790);
  // A quiet bow. Two shoots open beside the stone.
  move(2, "27%,43%{transform:scaleY(.73)}68%{transform:scaleY(1.03)}", 12, 16);
  for (const s of [-1, 1])
    ink(
      `M${12 + s * 5.59} 16.37q${s * 3.29} -.84 ${s * 3.68} -3.8`,
      "16%{opacity:0;stroke-dasharray:8;stroke-dashoffset:8}29%{opacity:1}47%,65%{stroke-dashoffset:0;opacity:1}85%{opacity:0;stroke-dasharray:8;stroke-dashoffset:8}",
      12,
      16,
      1.47,
    );
}
{
  const { move } = score("grid-4x4", 2530);
  // Use one set of stops per axis to preserve the order of all lines.
  const grid = [
    [0, 6, 12, 18],
    [18, 4.7, 9, 16.52],
    [36, 8.3, 13.74, 18.02],
    [54, 5.62, 10.73, 14.38],
    [71, 7.61, 14.38, 19.37],
    [90, 6, 12, 18],
  ];
  for (const j of [0, 1, 2]) {
    move(j + 1, grid.map(([t, ...p]) => `${t}%{d:path("M3 ${p[j]}H21")}`).join(""));
    move(
      j + 4,
      grid.map(([t, ...p]) => `${t + 9}%{d:path("M${24 - p[2 - j]} 3V21")}`).join(""),
    );
  }
}
{
  const { move } = score("grid-goldenratio", 2470);
  // Stop on each golden section before reframing the composition.
  const g = (18 * (Math.sqrt(5) - 1)) / 2;
  for (const j of [0, 1]) {
    const start = j ? 14 : 10;
    const x = (j ? 3 + g : 21 - g) - start;
    const s = j ? 1 : -1;
    move(
      j + 1,
      `19%{transform:translateY(${s * 3.48}px)}39%{transform:translateY(${x}px)}61%{transform:translateY(${x - 2.11}px)}79%{transform:translateY(${x}px)}`,
    );
    move(
      j + 3,
      `18%{transform:translateX(${x - 2.33}px)}38%{transform:translateX(${x + 2.33}px)}58%{transform:translateX(${s * 3.5}px)}76%{transform:translateX(${x}px)}`,
    );
  }
}
{
  const { move } = score("grill", 2510);
  // The embers send successive curls upward without disturbing the grate.
  for (const [j, x] of [15, 12, 9].entries()) {
    const t = 5 + j * 9;
    const heat = [
      [0, 0, 1, 0],
      [t, -0.2, 0.86, 0],
      [t + 14, -0.31, 3.85, 1.66],
      [t + 23, -1.46, 2.35, -1.12],
      [t + 34, 0, 1.19, 0.28],
      [t + 48, -0.21, 3.68, -1.36],
      [t + 61, -0.94, 1.75, 0.77],
      [100, 0, 1, 0],
    ];
    move(
      6 + j,
      heat
        .map(
          ([k, y, h, d]) =>
            `${k}%{d:path("M${x} ${5 + y}c${d} ${-h * 0.27} ${-d} ${-h * 0.73} 0 ${-h}")}`,
        )
        .join(""),
    );
  }
}
{
  const { carry, ink } = score("grill-fork", 2260);
  carry(
    "18%{transform:translate(1.86px,-1.07px) rotate(11deg) scale(.86)}33%{transform:translate(-.21px,1.01px) rotate(-14deg) scale(.91)}47%{transform:translate(1px,-1px) rotate(4deg) scale(.91)}61%{transform:translate(-.4px,.72px) rotate(-11deg) scale(.91)}81%{transform:rotate(4deg) scale(.94)}",
    12,
    12,
  );
  for (const t of [29, 57])
    ink(
      "M2 15h4",
      `${t}%{opacity:0;transform:scaleX(.01)}${t + 8}%{opacity:1;transform:none}${t + 18}%{opacity:0;transform:translateY(1px) scaleX(.15)}`,
      4,
      15,
      1.54,
    );
}
{
  const { move, carry } = score("grill-spatula", 2510);
  carry(
    "16%{transform:translateY(1px) rotate(-12deg) scale(.9)}36%{transform:rotate(17deg) scale(.82)}53%{transform:translateY(-1.4px) rotate(9deg) scale(.9)}71%{transform:translateY(1.4px) rotate(-8deg) scale(.9)}",
    12,
    12,
  );
  // Roll the blade on the diagonal shaft, pivoting about its heel.
  move(
    3,
    "19%{transform:rotate(-45deg) scaleX(.73) rotate(45deg)}36%{transform:rotate(-45deg) scaleX(.13) rotate(45deg)}53%{transform:rotate(-45deg) scaleX(1.08) rotate(45deg)}67%{transform:rotate(-45deg) scaleX(.69) rotate(45deg)}",
    10.2,
    10.2,
  );
}
{
  const { move } = score("growth", 2630);
  // Contract to a seedling without extinguishing the stem. Sprout
  // each opposing pair in turn, from the lowest node upwards.
  const stems = [
    [0, 4],
    [18, 11.08],
    [28, 11.08],
    [44, 10.4],
    [62, 6.45],
    [75, 2.91],
    [88, 4.7],
    [100, 4],
  ];
  move(1, stems.map(([t, y]) => `${t}%{d:path("M12 19.5V${y}")}`).join(""));
  for (const j of [0, 1, 2, 3, 4, 5]) {
    const level = Math.floor(j / 2),
      s = j % 2 ? 1 : -1;
    const t = 23 + 16 * level + (j % 2) * 6;
    const y = 19.5 - 4 * level;
    const poses = [
      [0, 1, 1],
      [18, 0.39, 0.57],
      [t, 0.34, 0.46],
      [t + 13, 1.22, 0.88],
      [t + 25, 0.94, 1.09],
      [100, 1, 1],
    ];
    move(
      2 + j,
      poses
        .map(([at, k, h]) => {
          const height = at === 18 ? 19.5 - level * 2.85 : y;
          return `${at}%{d:path("M12 ${height}q0 ${-4.5 * h} ${s * 4.5 * k} ${-4.5 * h}")}`;
        })
        .join(""),
    );
  }
}
{
  const { move, ink } = score("guitar-pick", 2340);
  // Sweep the pointed tip across a pair of vibrating strings.
  move(
    1,
    "14%{transform:translateY(-2.88px) rotate(-17deg) scale(.73)}29%{transform:translateY(.57px) rotate(12deg) scale(.79)}42%{transform:translateY(-2.81px) rotate(-12deg) scale(.73)}59%{transform:translateY(.8px) rotate(10deg) scale(.78)}72%{transform:translateY(-2.53px) rotate(-6deg) scale(.76)}",
    12,
    12,
  );
  for (const [j, y] of [19, 22].entries()) {
    const t = 25 + 4 * j;
    const frames = [
      [8, 0, 0],
      [17, 0, 1],
      [t, 1, 1],
      [t + 5, -0.44, 1],
      [t + 11, 0.41, 1],
      [t + 18, 0, 1],
      [t + 29, 1, 1],
      [t + 35, -0.71, 1],
      [t + 41, 0.46, 1],
      [t + 50, 0, 0],
    ];
    ink(
      `M3 ${y}h18`,
      frames
        .map(
          ([k, a, o]) => `${k}%{opacity:${o};d:path("M3 ${y}Q12 ${y + a * 2} 21 ${y}")}`,
        )
        .join(""),
      12,
      y,
      1.37,
    );
  }
}
{
  const { move } = score("gymnastics", 2590);
  // Keep the standing foot planted. Reach forward as the trailing
  // leg rises, then return to the resting arabesque.
  const poses = [
    [0, 9, 11, 14, 12, 21, 6, 16, 5],
    [18, 10, 8, 13, 12, 19.5, 13, 16, 3],
    [39, 8, 12, 13, 12, 18.2, 3, 11.5, 4.5],
    [56, 8.4, 13, 13, 12, 17.58, 2.61, 11.83, 5.1],
    [76, 10, 9.5, 14, 12.5, 22, 9, 17, 5],
    [100, 9, 11, 14, 12, 21, 6, 16, 5],
  ];
  const path = (fn) => poses.map(([t, ...p]) => `${t}%{d:path("${fn(...p)}")}`).join("");
  move(
    1,
    poses
      .map(([t, x, y]) => `${t}%{transform:translate(${x - 9}px,${y - 11}px)}`)
      .join(""),
  );
  move(
    2,
    path((x, y, u, v, p, q) => `M13 21L${u} ${v}L${p} ${q}`),
  );
  move(
    3,
    path((x, y, u, v) => `M${x - 6} ${y}L${x} ${y}L${u} ${v}`),
  );
  move(
    4,
    path((x, y, u, v, p, q, r, h) => `M${(x + u) / 2} ${(y + v) / 2 - 3}L${r} ${h}`),
  );
}

{
  const { move } = score("handheld-console", 2550);
  // Undock the two sides in succession. The buttons must follow
  // their own shell during both the slide and the press.
  for (const s of [-1, 1]) {
    const t = s < 0 ? 10 : 27;
    const keys = `${t}%{transform:none}${t + 17}%{transform:translate(${s * 2}px,-1.94px) rotate(${s * 9}deg) scale(.91)}${t + 31}%{transform:translate(${s * 1.8}px,1.38px) rotate(${s * 5}deg) scale(.93)}${t + 46}%{transform:translateX(${-s * 0.49}px)}${t + 58}%{transform:none}`;
    move(s < 0 ? [1, 4] : [2, 3], keys, 12 + s * 5.5, 12);
  }
}
{
  const { move } = score("haze-moon", 2580);
  // Slide the mist in opposite directions. Maintain the shared
  // horizon when the crescent rises.
  const horizon = [
    [0, 16, 3, 21],
    [18, 17.25, 1.35, 18.5],
    [42, 14.12, 5.4, 22.64],
    [62, 15, 2.45, 20.64],
    [78, 16.62, 4.28, 21.54],
    [100, 16, 3, 21],
  ];
  move(1, horizon.map(([t, y, a, b]) => `${t}%{d:path("M${a} ${y}H${b}")}`).join(""));
  move(
    2,
    horizon
      .map(([t, y, a, b]) => `${t}%{d:path("M${24 - b} ${y + 4}H${24 - a}")}`)
      .join(""),
  );
  move(
    3,
    horizon
      .map(
        ([t, y, a, b]) =>
          `${t}%{transform:translate(${(a + b - 24) * 0.57}px,${y - 16}px)}`,
      )
      .join(""),
  );
}
{
  const { move, ink, carry } = score("hdr", 2690);
  const model = [...outline.hdr.matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]).join("");
  ink(model, "8%,89%{opacity:.36}98%{opacity:0}", 12, 12, 2.0833);
  carry("0%,12%,100%{opacity:1}8%,10%{opacity:0}", 12, 12);
  for (const [j, [t, d]] of [
    [17, 7],
    [25, 7],
    [33, 5],
    [40, 18],
    [61, 7],
    [69, 11],
    [81, 7],
  ].entries())
    move(
      j + 1,
      `0%,8%,100%{stroke-dasharray:1.8 1.8;stroke-dashoffset:0}10%,${t}%{stroke-dashoffset:2.2}${t + d}%{stroke-dashoffset:0}`,
    );
}
