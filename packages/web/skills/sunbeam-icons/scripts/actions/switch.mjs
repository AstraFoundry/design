import { score } from "./score.mjs";
const r = (x) => +x.toFixed(3);
for (const closed of [false, true]) {
  const { move, dot } = score("circuit-switch-" + (closed ? "closed" : "open"), 2250);
  const poses = closed
    ? [
        [0, 0],
        [13, 0],
        [26, -54],
        [39, -41],
        [49, -48],
        [68, 0],
        [77, -11],
        [86, 0],
        [100, 0],
      ]
    : [
        [0, -38],
        [9, -47],
        [29, 0],
        [39, -12],
        [46, 0],
        [68, 0],
        [83, -45],
        [100, -38],
      ];
  // The pivot is the centre of the hollow left contact. Trim two
  // units from each end so the blade never enters either ring.
  const to = ([t, a]) => {
    const angle = (a * Math.PI) / 180;
    const point = (d) => `${r(6 + d * Math.cos(angle))} ${r(12 + d * Math.sin(angle))}`;
    if (!closed && (t === 0 || t === 100)) return `${t}%{d:path("M7.5 10.5L15 5")}`;
    return `${t}%{d:path("M${point(2)}L${point(10)}")}`;
  };
  move(5, poses.map(to).join(""));
  const t = closed ? 0 : 43;
  dot(
    9,
    12,
    1.74,
    closed
      ? "0%{opacity:0}4%{opacity:1;transform:none}11%{opacity:1;transform:translateX(5px)}13%{opacity:0;transform:translateX(6px)}"
      : `${t}%{opacity:0}50%{opacity:1;transform:none}65%{opacity:1;transform:translateX(6px)}68%{opacity:0;transform:translateX(7px)}`,
  );
}
{
  const { move } = score("circuit-switch-dpst", 2210);
  const poses = [
    [0, 15, -4],
    [14, 14, -5.91],
    [31, 17, 0],
    [41, 16.37, -1.93],
    [49, 17, 0],
    [66, 17, 0],
    [81, 14.39, -5.38],
    [100, 15, -4],
  ];
  for (const y of [9, 19])
    move(
      y === 9 ? 1 : 3,
      poses.map(([t, x, dy]) => `${t}%{d:path("M2 ${y}H7L${x} ${r(y + dy)}")}`).join(""),
    );
  move(
    5,
    poses
      .map(
        ([t, x, dy]) =>
          `${t}%{d:path("M${(7 + x) / 2} ${r(9 + dy / 2)}V${r(19 + dy / 2)}")}`,
      )
      .join(""),
  );
}
{
  const { move, mask } = score("circuit-wire-crossing", 2420);
  // A lifting bridge, never a four-way junction. Keep the insulating
  // cutout on the vertical line in sync with the overpass.
  const poses = [
    [0, 4, 4],
    [17, 3.38, 2.11],
    [36, 6, 5.61],
    [52, 4.66, 3.86],
    [68, 5.95, 5.27],
    [84, 3.72, 3.51],
    [100, 4, 4],
  ];
  move(
    2,
    poses
      .map(
        ([t, w, h]) =>
          `${t}%{d:path("M2 12H${r(12 - w)}A${w} ${h} 0 0 1 ${r(12 + w)} 12H22")}`,
      )
      .join(""),
  );
  mask("bridge", 2);
}
{
  const { move, dot } = score("circuit-terminal", 2170);
  dot(
    2,
    12,
    1.99,
    "4%{opacity:0}12%{opacity:1;transform:translateX(1px)}28%{opacity:1;transform:translateX(9px)}35%{opacity:0;transform:translateX(10px)}",
  );
  const poses = [
    [0, 17, 4],
    [19, 17, 4],
    [34, 15.3, 6.25],
    [46, 16.82, 3.71],
    [57, 16.34, 4.73],
    [76, 17, 4],
    [100, 17, 4],
  ];
  move(1, poses.map(([t, x, h]) => `${t}%{d:path("M2 12H${r(x - h)}")}`).join(""));
  move(
    2,
    poses
      .map(
        ([t, x, h]) =>
          `${t}%{d:path("M${r(x - h)} 12a${h} ${h} 0 1 0 ${2 * h} 0a${h} ${h} 0 1 0 -${2 * h} 0")}`,
      )
      .join(""),
  );
  dot(
    16,
    12,
    1.55,
    "25%{opacity:0;transform:scale(.27)}38%{opacity:1;transform:none}58%{opacity:1;transform:scale(.84)}73%{opacity:0;transform:scale(.23)}",
  );
}
{
  const { move, ink } = score("circuit-speaker", 2250);
  const stops = [
    [0, 20, 3],
    [14, 17.46, 5],
    [24, 20.82, 2.16],
    [38, 16.6, 5.81],
    [51, 20.51, 2.35],
    [65, 17.18, 5],
    [77, 20.64, 2.55],
    [100, 20, 3],
  ];
  move(
    2,
    stops
      .map(([t, x, y]) => `${t}%{d:path("M14 16V8L${x} ${y}V${r(24 - y)}L14 16")}`)
      .join(""),
  );
  for (const t of [9, 33, 60])
    ink(
      "M21.72 7.71Q23.51 12 21.72 16.29",
      `${t}%{opacity:0;transform:translateX(-2px) scaleY(.54)}${t + 6}%{opacity:1;transform:translateX(-.93px)}${t + 14}%{opacity:0;transform:translateX(.42px) scaleY(1.39)}`,
      22,
      12,
      1.44,
    );
}
