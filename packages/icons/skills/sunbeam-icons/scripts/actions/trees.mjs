import { score } from "./score.mjs";
import line from "../data/line.json" with { type: "json" };

const round = (n) => +n.toFixed(3);
// Reposition corner clusters in the original cubic paths, leaving
// their control handles intact and preserving stroke weight.
function reshape(name, poses, map) {
  const { move } = score(name, 2280);
  const rest = line[name].match(/<path d="([^"]+)"/)[1];
  move(
    1,
    poses
      .map(([t, ...p]) => {
        const d = rest.replace(/[\d.]+ [\d.]+/g, (pair) =>
          map(...pair.split(" ").map(Number), ...p)
            .map(round)
            .join(" "),
        );
        return `${t}%{d:path("${d}")}`;
      })
      .join(""),
  );
}
reshape(
  "trapezoid",
  [
    [0, 0, 0],
    [21, -0.89, 2],
    [44, 2.83, -1],
    [57, 2.98, -1],
    [76, -1.15, 1.78],
    [89, 0.61, 0],
    [100, 0, 0],
  ],
  (x, y, delta, drop) => [
    x + Math.sign(x - 12) * delta * (1 - ((y - 5) / 14) * 1.51),
    y + (drop * (19 - y)) / 14,
  ],
);
reshape(
  "triangle",
  [
    [0, 0, 0],
    [19, -2, 2],
    [41, 3.91, -0.16],
    [62, 1.21, 5.42],
    [81, -1.64, 0.28],
    [100, 0, 0],
  ],
  (x, y, dx, dy) => [x + (dx * (20 - y)) / 17.9, y + (dy * (20 - y)) / 17.9],
);
reshape(
  "type-outline",
  [
    [0, 0, 0],
    [19, -1.73, 1.4],
    [39, 1.66, 0],
    [57, 1.56, -1.12],
    [80, -1.27, 0.9],
    [100, 0, 0],
  ],
  (x, y, w, h) => [
    x + Math.sign(x - 12) * (x >= 9 && x <= 15 ? w : w * 0.63),
    y <= 12 ? y + h : y,
  ],
);

{
  const { move, mask } = score("tree", 2300);
  move(
    [1, 2],
    "21%{transform:scale(.68) rotate(-12deg)}46%{transform:scale(1.03) rotate(8deg)}68%{transform:rotate(-9deg) scale(.94)}83%{transform:rotate(4deg)}",
    12,
    17,
  );
  mask(2, 2);
}
{
  const { move } = score("tree-pine", 2410);
  // A gust bends the tip more than the lower branches. Keep the
  // trunk's contact point fixed throughout the gust and rebound.
  const path = line["tree-pine"].match(/<path d="([^"]+)"/)[1];
  const poses = [
    [0, 0],
    [16, -1.5],
    [35, 5.38],
    [48, 3.35],
    [61, 4.67],
    [79, -2.51],
    [91, 0.84],
    [100, 0],
  ];
  move(
    1,
    poses
      .map(([t, wind]) => {
        const d = path.replace(/[\d.]+ [\d.]+/g, (pair) => {
          const [x, y] = pair.split(" ").map(Number);
          const f = ((18 - y) / 16) ** 2;
          return round(x + wind * f) + " " + round(y + (f * wind ** 2) / 28);
        });
        return `${t}%{d:path("${d}")}`;
      })
      .join(""),
  );
}
{
  const { move, mask } = score("tree-palm", 2610);
  // The crown shares one point with the top of the trunk.
  const wind = [
    [0, 0, 0, 1],
    [21, -2.9, -12, 0.76],
    [39, 3.23, 13, 0.71],
    [56, 1.67, 8, 0.78],
    [71, 2.8, 12, 0.76],
    [87, -0.75, -8, 0.92],
    [100, 0, 0, 1],
  ];
  move(
    1,
    wind
      .map(([t, x]) => `${t}%{d:path("M${12 + x} 7Q${12 + x * 0.45} 16.5 15.5 22")}`)
      .join(""),
  );
  for (const i of [2, 3])
    move(
      i,
      wind
        .map(
          ([t, x, r, k]) =>
            `${t}%{transform:translateX(${x}px) rotate(${i === 2 ? r : r * 0.73}deg) scale(${k},${i === 2 ? k : 1})}`,
        )
        .join(""),
      12,
      7,
    );
  mask("low", 3);
}
{
  const { move } = score("trees", 2390);
  for (const i of [0, 1]) {
    const delay = i * 12;
    move(
      [1 + i * 2, 2 + i * 2],
      `${delay}%{transform:none}${delay + 19}%{transform:scale(.56,.37)}${delay + 36}%{transform:scale(.93,1.035)}${delay + 53}%{transform:scale(.86,.81)}${delay + 73}%{transform:none}`,
      7 + 10 * i,
      22,
    );
  }
}
{
  const { move } = score("treemap", 2350);
  const poses = [
    [0, 10, 11, 16],
    [17, 6, 12, 15],
    [34, 7, 16, 11],
    [56, 12, 8, 17],
    [73, 11, 7, 14],
    [85, 8, 12, 16],
    [100, 10, 11, 16],
  ];
  const cuts = [
    (x) => `M${x} 3L${x} 21`,
    (x, y) => `M${x} ${y}L21 ${y}`,
    (x, y, z) => `M${z} ${y}L${z} 21`,
  ];
  for (const [i, cut] of cuts.entries())
    move(i + 1, poses.map(([t, ...p]) => `${t}%{d:path("${cut(...p)}")}`).join(""));
}
for (const up of [true, false]) {
  const { move } = score(up ? "trending-up" : "trending-down", 2220);
  // The head tracks the moving end of the graph, including the
  // counter-move at the middle sample.
  const poses = [
    [0, 9, 11, 13, 15, 21, 7],
    [22, 6, 15, 9, 18, 13, 14],
    [39, 8, 10, 10, 12, 16, 6],
    [55, 8, 14, 12, 18, 17, 13],
    [78, 10, 9, 14, 13, 22, 5],
    [100, 9, 11, 13, 15, 21, 7],
  ];
  const y = (n) => (up ? n : 24 - n);
  move(
    1,
    poses
      .map(
        ([t, a, b, c, d, x, h]) =>
          `${t}%{d:path("M2 ${y(18)}L${a} ${y(b)}L${c} ${y(d)}L${x} ${y(h)}")}`,
      )
      .join(""),
  );
  move(
    2,
    poses
      .map(([t, , , , , x, h]) => {
        const length = Math.min(6, x * 0.35);
        return `${t}%{d:path("M${round(x - length)} ${y(h)}L${x} ${y(h)}L${x} ${round(y(h + length))}")}`;
      })
      .join(""),
  );
}
{
  const { move, carry } = score("triangle-alert", 2010);
  carry(
    "11%{transform:rotate(-5deg)}24%{transform:rotate(7deg)}36%{transform:rotate(-4deg)}51%{transform:none}",
    12,
    14,
  );
  move(
    1,
    "18%{transform:scaleY(.43)}36%{transform:scaleY(1.43)}51%{transform:scaleY(.81)}72%{transform:none}",
    12,
    8,
  );
  move(
    2,
    "23%{transform:translateY(-1.1px) scale(.68)}41%{transform:translateY(1px) scale(1.17)}63%{transform:translateY(-.46px)}",
  );
}
{
  const { carry, ink } = score("triangle-ruler", 2420);
  carry(
    "19%{transform:translate(-1px,-.69px) rotate(-11deg) scale(.82)}36%,68%{transform:translate(0,-2.69px) scale(.84)}84%{transform:translate(.6px,-1px) rotate(6deg) scale(.94)}",
    12,
    12,
  );
  for (let i = 0; i < 5; i++) {
    const t = 26 + 7 * i;
    ink(
      `M${5 + i * 3.5} 20.88v${i % 2 ? -1.42 : -2.48}`,
      `${t}%{opacity:0;transform:scaleY(.05)}${t + 8}%,66%{opacity:1;transform:none}78%{opacity:0}`,
      5 + i * 3.5,
      20.88,
      1.52,
    );
  }
}
{
  const { move } = score("type", 2170);
  const poses = [
    [0, 3, 21],
    [21, 9, 16],
    [46, 2, 20],
    [65, 6, 21],
    [82, 2.61, 19],
    [100, 3, 21],
  ];
  move(1, poses.map(([t, y]) => `${t}%{transform:translateY(${y - 3}px)}`).join(""));
  move(2, poses.map(([t, y, b]) => `${t}%{d:path("M12 ${y}L12 ${b}")}`).join(""));
  move(3, poses.map(([t, , b]) => `${t}%{transform:translateY(${b - 21}px)}`).join(""));
}
