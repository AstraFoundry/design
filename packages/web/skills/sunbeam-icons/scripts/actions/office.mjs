import { score, trace } from "./score.mjs";

function morph(poses, draw) {
  return poses.map(([t, ...p]) => `${t}%{d:path("${draw(...p)}")}`).join("");
}

{
  const { move } = score("file-percent", 2340);
  // Exchange the counters around the slash. Spread them on the
  // horizontal pass, pull them back on the shorter vertical pass.
  const roll = [
    [0, 0, 1],
    [16, -19, 1],
    [36, 46, 1.09],
    [57, 136, 0.97],
    [73, 196, 0.95],
    [88, 174, 1],
    [100, 180, 1],
  ];
  move(
    [1, 4, 5],
    roll.map(([t, a, k]) => `${t}%{transform:rotate(${a}deg) scale(${k})}`).join(""),
    12,
    15,
  );
}
{
  const { move, ink } = score("file-phone", 2350);
  move(
    3,
    "14%{transform:rotate(-8deg)}26%,45%{transform:translate(-.77px,.8px) rotate(18deg) scale(.9)}54%{transform:translate(-.73px,.71px) rotate(7deg)}66%{transform:translate(-.77px,.8px) rotate(16deg) scale(.92)}83%{transform:rotate(-4deg)}",
    12,
    14,
  );
  for (const t of [21, 47]) {
    ink(
      "M13 12Q15 12 15 14",
      `${t}%{opacity:0;transform:scale(.25)}${t + 8}%{opacity:1}${t + 17}%{transform:scale(1.31);opacity:1}${t + 24}%{opacity:0;transform:scale(1.48)}`,
      13,
      14,
      1.48,
    );
  }
}
{
  const { move, ink } = score("file-power", 2220);
  // Current travels along the bolt before the two terminals fire.
  trace(move, 3, 16, 28);
  for (const sign of [-1, 1]) {
    const x = 12 + sign * 3.95;
    ink(
      `M${x} 12.68v1.1`,
      "36%{opacity:0;transform:scaleY(.05)}47%{opacity:1;transform:none}58%{opacity:0;transform:scaleY(.05)}66%{opacity:1;transform:none}83%{opacity:0;transform:scaleY(.05)}",
      x,
      13.23,
      1.29,
    );
  }
}
{
  const { move, ink } = score("file-report", 2520);
  // Pivot the radius about the centre of the chart. The other
  // radius stays vertical while the rows on the sheet fill in.
  move(
    2,
    "17%{transform:rotate(-23deg)}43%{transform:rotate(110deg)}66%{transform:rotate(205deg)}82%{transform:rotate(49deg)}",
    17,
    17,
  );
  for (const [j, y] of [10, 13.5, 17].entries()) {
    const t = 9 + j * 13;
    ink(
      `M6.35 ${y}h${5 - j}`,
      `${t}%{opacity:0;transform:scaleX(.03)}${t + 13}%,${69 + j * 5}%{opacity:1;transform:none}${83 + j * 5}%{opacity:0;transform:scaleX(.03)}`,
      6.35,
      y,
      1.55,
    );
  }
}
{
  const { move } = score("file-rss", 2320);
  // Propagate from the lower left corner. The outer arc always
  // clears the inner one before another wave starts.
  move(
    5,
    "10%{transform:scale(.55)}21%{transform:scale(1.45)}34%{transform:none}50%{transform:scale(.61)}61%{transform:scale(1.38)}75%{transform:none}",
  );
  for (const [j, r] of [3, 6].entries()) {
    const t = 12 + j * 12;
    const at = (k) => `scale(${k / r})`;
    move(
      3 + j,
      `0%{transform:none}${t - 4}%{transform:${at(r + 0.85)};opacity:0}${t}%{transform:${at(1.95)};opacity:0}${t + 12}%{opacity:1;transform:${at(4.3)}}${t + 24}%{transform:${at(6.9)};opacity:0}${t + 35}%{transform:${at(1.95)};opacity:0}${t + 49}%{opacity:1;transform:${at(j ? 5.5 : 3.38)}}${t + 62}%{transform:none}`,
      9,
      17,
    );
  }
}
for (const happy of [true, false]) {
  const { move } = score(happy ? "file-smile" : "file-sad", 2430);
  if (happy) {
    move(
      3,
      "15%{transform:translate(-.72px,-.52px)}27%,44%{transform:translateY(-1px) scale(1.61,.21)}57%{transform:translateY(-.62px)}73%{transform:translate(.8px,-.44px)}",
      10,
      14,
    );
    move(
      4,
      "15%{transform:translate(-.72px,-.52px)}34%,54%{transform:translateY(-1px) scale(1.09)}73%{transform:translate(.8px,-.44px)}",
      14,
      14,
    );
  } else {
    move(
      [3, 4],
      "19%{transform:translate(1.55px,-.53px)}36%{transform:translate(-.93px,-1.67px)}46%,56%{transform:translate(-.93px,-1.11px) scaleY(.16)}70%{transform:translate(-1px,.17px)}",
      12,
      14,
    );
  }
  const mouth = happy
    ? [
        [0, 2, 17, 18.25],
        [18, 1.64, 16.8, 17.1],
        [42, 3.43, 15.42, 20.37],
        [59, 2.75, 16.38, 19.37],
        [74, 3, 16, 19.45],
        [100, 2, 17, 18.25],
      ]
    : [
        [0, 2, 18, 16.75],
        [14, 1.5, 17, 17],
        [37, 3.1, 18, 13.2],
        [51, 2.85, 17.57, 14.19],
        [69, 2.3, 18, 16.28],
        [100, 2, 18, 16.75],
      ];
  move(
    5,
    morph(mouth, (r, y, c) => `M${12 - r} ${y}Q12 ${c} ${12 + r} ${y}`),
  );
}

{
  const { move, ink } = score("file-scissors", 2360);
  // Opposing pairs pivot at the crossing, not at the handles.
  for (const s of [-1, 1]) {
    move(
      s < 0 ? [4, 5] : [3, 6],
      [
        [0, 0, 1],
        [13, -5, 0.91],
        [28, 16.5, 0.81],
        [43, 0, 0.96],
        [60, 16.5, 0.81],
        [78, -4, 0.91],
        [100, 0, 1],
      ]
        .map(([t, a, k]) => `${t}%{transform:rotate(${s * a}deg) scale(${k})}`)
        .join(""),
      12,
      14,
    );
  }
  ink(
    "M9 9.12h2.73",
    "12%{opacity:0}20%{opacity:1}33%{opacity:0;transform:translate(-.6px,-1.12px) rotate(-16deg)}",
    12,
    9,
    1.32,
  );
}
{
  const { move } = score("file-settings", 2380);
  move(
    [1, 2, 3, 4, 5, 6, 7],
    "17%{transform:rotate(-22deg) scale(.89)}39%{transform:rotate(128deg) scale(1.03)}50%{transform:rotate(118deg)}69%{transform:rotate(306deg) scale(.89)}81%{transform:rotate(366deg)}100%{transform:rotate(360deg)}",
    12,
    14,
  );
}
{
  const { move } = score("file-shredder", 2570);
  // Feed the top edge down. Compress the fold so it never crosses
  // the blade, then let the four strips pay out at different rates.
  const feed = [
    [0, 3, 5],
    [14, 1.86, 5],
    [33, 4.18, 5],
    [58, 8.91, 2.34],
    [72, 9.24, 2.19],
    [89, 2.32, 5],
    [100, 3, 5],
  ];
  move(
    1,
    morph(feed, (y, w) => `M${19 - w} ${y}v${w - 1}a1 1 0 0 0 1 1h${w - 1}`),
  );
  move(
    2,
    morph(feed, (y, w) => `M5 12V${y + 2}a2 2 0 0 1 2 -2H${19 - w}l${w} ${w}V12`),
  );
  for (const [j, len] of [2, 6, 2, 4].entries()) {
    const x = 6 + j * 4;
    const t = [24, 16, 33, 28][j];
    const d = (j - 1.5) * 0.83;
    move(
      4 + j,
      morph(
        [
          [0, len, 0],
          [t, 0.48, 0],
          [t + 16, 5.83, d],
          [t + 27, 3.1, -d],
          [t + 41, 6.6, d],
          [87, len * 0.69, 0],
          [100, len, 0],
        ],
        (l, h) => `M${x} 16q0 ${l * 0.65} ${h} ${l}`,
      ),
    );
  }
}
{
  const { move } = score("file-signal", 2280);
  move(
    3,
    "12%{transform:scale(1.67)}28%{transform:scale(.57)}47%{transform:scale(1.54)}62%{transform:scale(.71)}79%{transform:scale(1.25)}",
  );
  for (const s of [-1, 1]) {
    move(
      s < 0 ? 4 : 5,
      `10%{transform:translateX(${-s * 0.42}px)}24%{transform:translateX(${s * 0.64}px) scaleY(1.23);opacity:1}35%{opacity:0;transform:translateX(${s * 0.72}px)}43%{transform:translateX(${-s * 0.79}px) scaleY(.43);opacity:0}55%{transform:none;opacity:1}67%{transform:translateX(${s * 0.69}px) scaleY(1.16)}82%{transform:translateX(${-s * 0.42}px) scaleY(.71)}`,
      12,
      14,
    );
  }
}
{
  const { move } = score("file-text-shield", 2470);
  for (const j of [0, 1, 2]) trace(move, j + 3, 16 + 13 * j, 11);
  move(
    6,
    "17%{transform:translate(.65px,1px) scale(.83)}39%{transform:translate(1.38px,.34px) rotate(8deg)}57%{transform:translate(1.15px,.17px) rotate(-16deg) scale(.9)}72%{transform:translateY(.42px) scale(1.08)}85%{transform:rotate(4deg)}",
    17.5,
    18,
  );
}
{
  const { move } = score("file-time", 2570);
  const times = [
    [0, 0],
    [14, -29],
    [31, 175],
    [49, 417],
    [56, 407],
    [79, -23],
    [89, 9],
    [100, 0],
  ];
  for (const i of [4, 5])
    move(
      i,
      times
        .map(([t, a]) => `${t}%{transform:rotate(${a / (i === 4 ? 1 : 12)}deg)}`)
        .join(""),
      12,
      14,
    );
}

{
  const { move } = score("file-typography", 2290);
  // Change the cap height and serifs on a fixed baseline.
  const type = [
    [0, 11, 3, 1],
    [19, 14, 3.94, 1.84],
    [43, 10.65, 1.77, 0.68],
    [68, 12.38, 3.75, 1.34],
    [84, 10.52, 2.56, 0.93],
    [100, 11, 3, 1],
  ];
  move(
    3,
    morph(type, (y, w, a) => `M${12 - a} 18H${12 + a}`),
  );
  move(
    4,
    morph(type, (y) => `M12 18V${y}`),
  );
  move(
    5,
    morph(type, (y, w, a) => `M${12 - w} ${y + a}V${y}H${12 + w}v${a}`),
  );
}
{
  const { move } = score("file-unknown", 2240);
  trace(move, 4, 18, 36, true);
  move(
    3,
    "12%,44%{opacity:0;transform:translateY(-2px) scale(.5)}56%{opacity:1;transform:translateY(1.1px) scale(1.29,.81)}69%{transform:translateY(-.52px)}81%{transform:translateY(.21px)}",
  );
}
{
  const { move, carry } = score("file-upload", 2350);
  const launch = [
    [0, 11, 17, 2.5],
    [18, 14.5, 18, 2.76],
    [36, 9.71, 18, 1.61],
    [48, 9.71, 12.8, 1.61],
    [67, 12.41, 17, 2.84],
    [82, 10.3, 16, 2.24],
    [100, 11, 17, 2.5],
  ];
  move(
    3,
    morph(launch, (y, b) => `M12 ${y}V${b}`),
  );
  move(
    4,
    morph(launch, (y, b, r) => `M${12 - r} ${y + r}L12 ${y}L${12 + r} ${y + r}`),
  );
  carry(
    "19%{transform:translateY(.83px)}44%{transform:translateY(-1.54px)}64%{transform:translateY(.32px)}",
  );
}
{
  const { move } = score("file-vector", 2480);
  // Pull the two nodes apart vertically and bend the tangent. Both
  // endpoints stay one radius away from the centres of the nodes.
  const poses = [
    [0, 16.5, 12.5],
    [10, 14.5, 14.5],
    [19, 12, 16.38],
    [37, 9, 16.54],
    [58, 13.65, 15.71],
    [66, 14.5, 14.5],
    [76, 16.37, 12.42],
    [88, 15.58, 13.15],
    [100, 16.5, 12.5],
  ];
  for (const i of [2, 3])
    move(
      i,
      poses
        .map(
          ([t, a, b]) =>
            `${t}%{transform:translateY(${i === 2 ? a - 16.5 : b - 12.5}px)}`,
        )
        .join(""),
    );
  move(
    5,
    morph(poses, (a, b) => {
      const angle = Math.min(
        Math.PI / 2,
        Math.max(-Math.PI / 2, ((a - b) * Math.PI) / 8),
      );
      const x = 9.5 + 1.5 * Math.cos(angle);
      const y = a - 1.5 * Math.sin(angle);
      return `M${x} ${y}Q${x} ${b} 12 ${b}H13`;
    }),
  );
}
{
  const { move } = score("file-word", 2300);
  trace(move, 3, 17, 59);
}
{
  const { move } = score("file-zip", 2690);
  // Teeth split before the pull reaches them and mesh again only
  // once it has passed on the return stroke.
  const stops = [
    [0, 0, 1],
    [12, 0, 0.64],
    [24, -2, 0.6],
    [38, -6, 0.6],
    [49, -8, 0.6],
    [56, -8, 0.6],
    [69, -5, 0.6],
    [81, -1, 0.6],
    [92, 0, 0.73],
    [100, 0, 1],
  ];
  move(
    2,
    stops.map(([t, d, k]) => `${t}%{transform:translateY(${d}px) scale(${k})}`).join(""),
    11,
    17,
  );
  for (const [j, t] of [28, 22, 14, 8, 3, 0].entries()) {
    const s = j % 2 ? 1 : -1;
    move(
      3 + j,
      `${t}%{transform:none}${t + 11}%,${87 - t * 0.73}%{transform:translateX(${s * 1.81}px)}${99 - t * 0.73}%{transform:none}`,
    );
  }
}
{
  const { move, reveal } = score("fingerprint-scan", 2490);
  reveal(
    "beam",
    "4%{opacity:0;transform:translateY(-5.94px) scaleX(.21)}13%{opacity:1;transform:translateY(-5.8px) scaleX(.47);animation-timing-function:linear}36%{transform:scaleX(.84);animation-timing-function:linear}59%{opacity:1;transform:translateY(5.8px) scaleX(.47)}66%,100%{opacity:0;transform:translateY(5.94px) scaleX(.21)}",
    12,
    12,
  );
  for (const [j, s, v] of [
    [4, -1, -1],
    [5, -1, 1],
    [6, 1, -1],
    [7, 1, 1],
  ]) {
    move(
      j,
      `11%{transform:translate(${s * 0.82}px,${v * 0.82}px)}56%{transform:none}71%{transform:translate(${-s * 0.97}px,${-v * 0.95}px)}84%{transform:translate(${s * 0.42}px,${v * 0.43}px)}`,
    );
  }
}
