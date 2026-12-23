import { score } from "./score.mjs";
const r = (x) => +x.toFixed(3);
{
  const { move, ink } = score("circuit-breaker", 2550);
  // The cross finishes its second stroke at 415 ms. Only then is
  // the blade allowed to swing down onto the stationary contact.
  const poses = [
    [0, 15, 6],
    [19, 15, 6],
    [27, 14.72, 5.64],
    [44, 17, 12],
    [59, 17, 12],
    [65, 13.63, 4.52],
    [74, 15.48, 6.73],
    [83, 14.61, 5.51],
    [100, 15, 6],
  ];
  move(1, poses.map(([t, x, y]) => `${t}%{d:path("M2 12H7L${x} ${y}")}`).join(""));
  ink(
    "M16.9 7.44V4.73M20.1 8.2L21.79 6.16M17 16.66V19.26",
    "57%{opacity:0;transform:scale(.74)}64%{opacity:1;transform:none}77%{opacity:0;transform:scale(1.18)}",
    17,
    12,
    1.55,
  );
}
{
  const { ink } = score("circuit-bulb", 2240);
  // All rays belong to a single path, keeping the glow even.
  ink(
    "M12 4.2V1.86M12 19.8V22.14M6.46 6.46L4.63 4.63M17.54 17.54L19.37 19.37M17.54 6.46L19.37 4.63M6.46 17.54L4.63 19.37",
    "21%{opacity:0;transform:scale(.87)}32%{opacity:1;transform:none}43%{opacity:.38;transform:scale(.92)}55%{opacity:1;transform:scale(1.05)}72%{opacity:1;transform:scale(.97)}87%{opacity:0;transform:scale(.86)}",
    12,
    12,
    1.79,
  );
}
{
  const { move } = score("circuit-changeover", 2430);
  // Swing the blade about the common contact. The target pair is
  // symmetric about y=12. The blade length does not change in transit.
  const stop = (2 * Math.atan2(5, 10) * 180) / Math.PI;
  move(
    7,
    [
      [0, 0],
      [13, 0],
      [29, stop],
      [45, stop],
      [57, 29],
      [68, stop],
      [86, 0],
      [100, 0],
    ]
      .map(([t, a]) => `${t}%{transform:rotate(${r(a)}deg)}`)
      .join(""),
    6,
    12,
  );
  move([2, 4], "9%{opacity:1}23%,74%{opacity:.41}85%{opacity:1}");
  move(
    [5, 6],
    "10%{opacity:.41}29%,45%{opacity:1}57%{opacity:.41}68%{opacity:1}83%{opacity:.41}",
  );
}
for (const nc of [false, true]) {
  const { move } = score("circuit-pushbutton" + (nc ? "-nc" : ""), 2140);
  // A normally closed contact rests against the underside of the
  // two terminals and separates when pressed. The open type lands
  // on the top rim. Neither bar travels across a hollow terminal.
  const travel = nc ? 5.76 : 4;
  const poses = [
    [0, 0],
    [15, 0.28],
    [29, 1],
    [47, 1],
    [61, 0.02],
    [71, 0.61],
    [81, 0],
    [100, 0],
  ];
  move(
    [5, 6],
    poses.map(([t, k]) => `${t}%{transform:translateY(${r(k * travel)}px)}`).join(""),
  );
  move(
    [1, 2],
    poses.map(([t, k]) => `${t}%{opacity:${r(0.39 + 0.61 * (nc ? 1 - k : k))}}`).join(""),
  );
}
{
  const { move, ink } = score("circuit-relay", 2460);
  // Coil excitation precedes closure. The vertical linkage follows
  // the exact midpoint of the moving contact, with a fixed air gap.
  const poses = [
    [0, 15, 3],
    [19, 15, 3],
    [34, 17, 7],
    [49, 17, 7],
    [55, 16.32, 5.41],
    [61, 17, 7],
    [72, 17, 7],
    [86, 14.58, 2.52],
    [100, 15, 3],
  ];
  move(4, poses.map(([t, x, y]) => `${t}%{d:path("M2 7H7L${x} ${y}")}`).join(""));
  move(
    6,
    poses
      .map(
        ([t, x, y]) => `${t}%{d:path("M12 14L${r((7 + x) / 2)} ${r((7 + y) / 2 + 4)}")}`,
      )
      .join(""),
  );
  ink(
    "M9.52 17H14.48",
    "7%{opacity:0;transform:scaleX(.15)}19%,49%{opacity:1;transform:none}54%{opacity:.39;transform:scaleX(.52)}61%,68%{opacity:1;transform:none}79%{opacity:0;transform:scaleX(.14)}",
    12,
    17,
    1.52,
  );
}
{
  const { move, dot } = score("circuit-fuse", 2320);
  // Fuse wire parts inside the cartridge, then reforms before reset.
  move(
    1,
    "0%,100%{stroke-dasharray:1 1;stroke-dashoffset:0}22%{stroke-dasharray:1 1}34%,62%{stroke-dasharray:.32 .36}83%{stroke-dasharray:1 1}",
  );
  dot(
    3,
    12,
    1.75,
    "4%{opacity:0}11%{opacity:1;transform:none}26%{opacity:1;transform:translateX(9px)}32%{opacity:0;transform:translateX(9px) scale(.31)}",
  );
  for (const s of [-1, 1])
    dot(
      12,
      12,
      1.11,
      `27%{opacity:0;transform:scale(.3)}38%{opacity:1;transform:translateY(${s * 1.12}px)}52%{opacity:0;transform:translateY(${s * 2.38}px) scale(.35)}`,
    );
}
{
  const { move, dot } = score("circuit-junction", 2300);
  move(
    3,
    "14%{transform:scale(.89)}31%{transform:scale(1.74)}46%{transform:scale(.93)}58%{transform:scale(1.42)}72%{transform:scale(.97)}",
    12,
    12,
  );
  dot(
    3,
    12,
    1.76,
    "2%{opacity:0}12%{opacity:1;transform:none}25%{opacity:1;transform:translateX(6px)}31%{opacity:0;transform:translateX(9px)}",
  );
  for (const [x, y] of [
    [0, -1],
    [1, 0],
    [0, 1],
  ])
    dot(
      12,
      12,
      1.73,
      `30%{opacity:0;transform:translate(${3 * x}px,${3 * y}px)}42%{opacity:1;transform:translate(${4 * x}px,${4 * y}px)}64%{opacity:1;transform:translate(${8.3 * x}px,${8.3 * y}px)}76%{opacity:0;transform:translate(${9 * x}px,${9 * y}px) scale(.52)}`,
    );
}
