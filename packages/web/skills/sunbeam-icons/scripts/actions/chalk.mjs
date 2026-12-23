import { score } from "./score.mjs";
const r = (x) => +x.toFixed(3);
{
  const { move, ink } = score("cassette", 2670);
  // Transfer tape from one hub to the other. Squared spool radii
  // sum to a constant during the transfer, then rewind.
  const frames = [
    [0, 0.5],
    [14, 1],
    [29, 0.86],
    [46, 0.44],
    [62, 0.13],
    [73, 0],
    [87, 0.78],
    [100, 0.5],
  ];
  for (const [i, x] of [
    [3, 7.5],
    [4, 16.5],
  ]) {
    const poses = frames.map(([t, q]) => [
      t,
      t === 0 || t === 100 ? 0.5 : r(Math.sqrt(0.25 + (i === 3 ? q : 1 - q) * 3.53)),
    ]);
    move(
      i,
      poses
        .map(
          ([t, h]) =>
            `${t}%{d:path("M${x - h} 9.5a${h} ${h} 0 1 0 ${2 * h} 0a${h} ${h} 0 1 0 -${2 * h} 0")}`,
        )
        .join(""),
    );
  }
  ink(
    "M10.97 9.5H13.03",
    "12%{opacity:0;transform:scaleX(.18)}26%{opacity:1;transform:translateX(1px)}48%{transform:none}68%{opacity:1;transform:translateX(-1px)}88%{opacity:0;transform:scaleX(.19)}",
    12,
    9.5,
    1.46,
  );
}
{
  const { move } = score("category", 2380);
  // Orbit the grid centre, keeping all tiles upright. Reduce
  // width between the corner poses to clear adjacent tiles.
  for (const [i, x, y] of [
    [1, 7, 7],
    [2, 17, 7],
    [3, 7, 17],
    [4, 17, 17],
  ]) {
    const a = x - 12,
      b = y - 12;
    const times = [0, 11, 20, 27, 33, 38, 43, 48, 53, 58, 63, 68, 73, 79, 85, 92, 100];
    const frames = times.map((t, j) => {
      const theta = (j * Math.PI) / 8;
      const u = r(a * Math.cos(theta) - b * Math.sin(theta) - a);
      const v = r(b * Math.cos(theta) + a * Math.sin(theta) - b);
      const k = [1, 0.82, 0.67, 0.82][j % 4];
      return `${t}%{transform:translate(${u}px,${v}px) scale(${k});animation-timing-function:linear}`;
    });
    move(i, frames.join(""), x, y);
  }
}
{
  const { move } = score("cell", 2410);
  // The top pair and lower cell share a moving Y junction. Every
  // vertex on that junction is computed once for all three contours.
  const poses = [
    [0, 12, 11],
    [18, 9.84, 9.12],
    [34, 14.12, 9.35],
    [53, 13.78, 13.54],
    [71, 10.12, 12.57],
    [86, 12.46, 10.52],
    [100, 12, 11],
  ];
  const paths = poses.map(([t, x, y]) => {
    const a = r((4 + x) / 2),
      b = r((20 + x) / 2),
      h = r(y + 2);
    return [
      t,
      [
        `M${a} 4L4 6V${y}L${a} ${h}L${x} ${y}V6Z`,
        `M${x} ${y}L${b} ${h}L20 ${y}V6L${b} 4L${x} 6`,
        `M${a} ${h}V18L12 20L${b} 18V${h}`,
      ],
    ];
  });
  for (const i of [0, 1, 2])
    move(i + 1, paths.map(([t, p]) => `${t}%{d:path("${p[i]}")}`).join(""));
}
{
  const { move } = score("chair-director", 2450);
  // Sweep feet along the ground as the seat folds. Both struts
  // stay 15 units long and meet halfway up the scissor hinge.
  const poses = [
    [0, 6],
    [15, 6.52],
    [31, 5.12],
    [46, 4.42],
    [58, 4.47],
    [74, 5.93],
    [84, 6.28],
    [100, 6],
  ].map(([t, h]) => [t, 12 - h, 12 + h, r(21 - Math.sqrt(225 - 4 * h * h))]);
  const paths = poses.map(([t, a, b, y]) => [
    t,
    [
      `M${a} 21L${b} ${y}`,
      `M${a} ${y}L${b} 21`,
      `M${a - 1} ${y}H${b + 1}`,
      `M${a} ${r(3 + (y - 12) * 0.48)}V${y}`,
      `M${b} ${r(3 + (y - 12) * 0.48)}V${y}`,
      `M${a} ${r(8 + (y - 12) * 0.72)}H${b}`,
      `M${a} ${r(5 + (y - 12) * 0.6)}H${b}`,
    ],
  ]);
  for (let i = 0; i < 7; i++)
    move(i + 1, paths.map(([t, p]) => `${t}%{d:path("${p[i]}")}`).join(""));
}
{
  const { move, ink } = score("chalkboard", 2420);
  // Erase a chalk line from right to left, bringing the felt edge
  // through each disappearing segment before putting the eraser down.
  move(
    2,
    "25%{transform:none}39%{transform:translate(2.26px,-6.51px) rotate(8deg)}67%{transform:translate(-6px,-6.51px) rotate(-6deg)}78%{transform:translate(-3.58px,-4.76px) rotate(-11deg)}87%{transform:translate(1.4px,-.39px)}",
    14,
    17.5,
  );
  ink(
    "M7 11H16",
    "0%,100%{opacity:0;stroke-dasharray:11 11;stroke-dashoffset:11}5%{opacity:0;stroke-dashoffset:11}13%{opacity:1}29%,39%{opacity:1;stroke-dashoffset:2}67%{opacity:1;stroke-dashoffset:11}70%{opacity:0;stroke-dashoffset:11}",
    12,
    11,
    1.72,
  );
}
{
  const { move, ink } = score("chalkboard-teacher", 2410);
  move(
    [2, 3],
    "19%{transform:translateX(1.12px)}41%{transform:translateX(-.16px)}63%{transform:translateX(1.37px)}83%{transform:translateX(-1.12px)}",
  );
  ink(
    "M6.42 14.82L8.54 10.62L10.48 11.83L13.27 8.22",
    "0%,100%{opacity:0;stroke-dasharray:16 16;stroke-dashoffset:16}11%{opacity:0;stroke-dashoffset:16}19%{opacity:1}33%{stroke-dashoffset:11.3}46%{stroke-dashoffset:9.06}61%,73%{opacity:1;stroke-dashoffset:2}88%{opacity:0;stroke-dashoffset:-13}",
    12,
    11,
    1.62,
  );
}
{
  const { move, ink } = score("charging-pile", 2280);
  const poses = [
    [0, 20, 9, 16],
    [18, 20.92, 13.36, 18],
    [37, 19.63, 8.83, 14.42],
    [57, 20.48, 11.83, 16.54],
    [74, 19.84, 9.32, 15.1],
    [100, 20, 9, 16],
  ];
  move(
    1,
    poses
      .map(([t, x, y]) => `${t}%{transform:translate(${x - 20}px,${y - 9}px)}`)
      .join(""),
  );
  move(
    2,
    poses
      .map(
        ([t, x, y, z]) =>
          `${t}%{d:path("M14 11H15Q17 11 17 13V${z}a${r((x - 17) / 2)} 1.5 0 0 0 ${x - 17} 0V${y}l-3 -3")}`,
      )
      .join(""),
  );
  move(
    4,
    "0%,100%{stroke-dasharray:1.27 1.27;stroke-dashoffset:0}13%{opacity:.2;stroke-dashoffset:1.22}29%{opacity:1;stroke-dashoffset:0}46%{opacity:.39;stroke-dashoffset:-.69}63%{opacity:1;stroke-dashoffset:0}",
  );
  ink(
    "M6.83 6H11.17",
    "11%{opacity:0;transform:scaleX(.11)}27%{opacity:1;transform:scaleX(.24)}49%{transform:scaleX(.59)}68%,79%{opacity:1;transform:none}91%{opacity:0}",
    6.83,
    6,
    1.33,
  );
}
