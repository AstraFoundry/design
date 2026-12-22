import { score } from "./score.mjs";
{
  const { move, mask } = score("solar-panel", 2270);
  // Tilt the cells together on the post. The post and foot stay fixed.
  move(
    [1, 2, 3, 4],
    "19%{transform:rotate(-19deg) scale(.86, .74)}47%{transform:rotate(17deg) scale(.87,.9)}68%{transform:rotate(9deg) scale(.92,.78)}87%{transform:rotate(-4deg) scale(.96)}",
    12,
    14,
  );
  for (const n of [1, 2, 3]) mask(n, 4);
}
{
  const { move } = score("sort", 1920, { separateStrokes: true });
  for (const j of [0, 1]) {
    const s = j === 0 ? 1 : -1,
      x = 7 + 10 * j;
    const poses = [
      [0, 0],
      [20, 6.5],
      [36, 8.69],
      [56, -0.74],
      [74, 1.4],
      [100, 0],
    ];
    move(
      1 + j * 2,
      poses
        .map(
          ([t, v]) =>
            `${t}%{d:path("M${x} ${12 + s * (v - 9)}L${x} ${12 + s * (9 - v * 0.38)}")}`,
        )
        .join(""),
    );
    move(
      2 + j * 2,
      poses.map(([t, v]) => `${t}%{transform:translateY(${s * v}px)}`).join(""),
    );
  }
}
{
  const { move } = score("soup", 2470);
  for (let i = 1; i <= 3; i++) {
    const x = 2 + 5 * i;
    const puff = (t, h, w, o) =>
      `${t}%{d:path("M${x} ${2.5 + h}C${x + w} ${4 + h} ${x - w} ${6 + h} ${x} ${7.5 + h}");opacity:${o}}`;
    const k = (i - 1) * 8;
    move(
      i,
      puff(0, 0, 0, 1) +
        puff(12 + k, -1.18, 2.36, 0) +
        puff(13 + k, 2.2, -1.34, 0) +
        puff(24 + k, 0.43, -2.45, 1) +
        puff(43 + k, -1.2, 2.35, 0) +
        puff(44 + k, 2.2, -1.35, 0) +
        puff(58 + k, 0.15, -2.41, 1) +
        puff(100, 0, 0, 1),
    );
  }
}
{
  const { move, ink } = score("space", 1740);
  move(
    1,
    "17%{transform:translateY(-1.15px)}32%,41%{transform:translateY(4.34px)}58%{transform:translateY(-1.18px)}77%{transform:translateY(.57px)}",
  );
  ink(
    "M5.2 21.43H18.8",
    "17%{opacity:0;transform:scaleX(.27)}33%,45%{opacity:1;transform:none}69%{opacity:0;transform:scaleX(.53)}",
    12,
    21.43,
    1.49,
  );
}
{
  const { move, carry } = score("space-station", 2510, { separateStrokes: true });
  carry(
    "21%{transform:rotate(-18deg) scale(.83)}54%{transform:rotate(21deg) scale(.79)}78%{transform:rotate(12deg) scale(.86)}",
    8,
    8,
  );
  for (const i of [1, 2]) {
    const t = 11 + 12 * (i - 1);
    move(
      [i, i + 5],
      `${t}%{transform:none}${t + 14}%{transform:scaleX(.51)}${t + 37}%{transform:scaleX(1.12)}${t + 57}%{transform:none}`,
      i === 1 ? 5.2 : 10.8,
      8,
    );
  }
}
{
  const { move } = score("spade", 2090);
  // A card turns on its center axis. The stem stays planted.
  move(
    2,
    "15%{transform:scale(.86,.92)}37%{transform:scale(.54,1.04)}59%{transform:scale(.98,1)}77%{transform:scale(.84,.91)}",
    12,
    15.8,
  );
  move(1, "35%{transform:scaleY(.54)}62%{transform:none}", 12, 15.8);
}
{
  const { move, ink } = score("sparkle", 2190);
  move(
    1,
    "12%{transform:rotate(-8deg) scale(.76)}34%{transform:rotate(46deg) scale(.64,1.04)}58%{transform:rotate(89deg) scale(.86)}77%{transform:rotate(93deg) scale(1.04)}100%{transform:rotate(90deg)}",
    12,
    12,
  );
  for (const [x, t] of [
    [5, 9],
    [19, 28],
  ])
    ink(
      `M${x - 2} ${x}h4M${x} ${x - 2}v4`,
      `${t}%{opacity:0;transform:scale(.12) rotate(-34deg)}${t + 13}%{opacity:1;transform:none}${t + 36}%{opacity:0;transform:scale(.12) rotate(44deg)}`,
      x,
      x,
      1.44,
    );
}
{
  const { carry, ink } = score("spatula", 2170);
  carry(
    "21%{transform:translate(1px,2.21px) rotate(-26deg) scale(.62)}41%{transform:translate(-1.45px,.45px) rotate(-29deg) scale(.65)}59%{transform:translate(1.4px,-1.82px) rotate(23deg) scale(.61)}75%{transform:translate(.44px,-.45px) rotate(6deg) scale(.82)}",
    8,
    8,
  );
  ink(
    "M2.13 12.57H8.65",
    "12%{opacity:0;transform:scaleX(.45)}29%{opacity:1;transform:none}48%{opacity:0;transform:scaleX(.83)}",
    5,
    12.57,
    0.95,
  );
}
{
  const { move, ink } = score("speaker", 2010);
  move(
    1,
    "14%,69%{transform:translateX(-4.66px)}33%,57%{transform:translateX(-4.83px) scale(1.09)}",
    11.5,
    12,
  );
  for (const [d, t] of [
    ["M14.39 8.75A4.72 4.72 0 0 1 14.39 15.25", 12],
    ["M18.2 5.68A9.51 9.51 0 0 1 18.2 18.32", 25],
  ]) {
    ink(
      d,
      [t, t + 33]
        .map(
          (v) =>
            `${v}%{opacity:0;transform:translateX(-.61px) scaleY(.46)}${v + 12}%{opacity:1;transform:none}${v + 24}%{opacity:0;transform:translateX(.62px) scaleY(1.16)}`,
        )
        .join(""),
      14,
      12,
      1.76,
    );
  }
}
{
  const { move } = score("speech", 2180);
  move(
    3,
    "12%,47%{transform:translate(.78px,.93px) scale(.93)}28%,61%{transform:translateY(-1.16px)}",
    8,
    8.75,
  );
  for (const i of [1, 2]) {
    const t = 9 + (i - 1) * 14;
    move(
      i,
      [t, t + 37]
        .map(
          (u) =>
            `${u - 7}%{opacity:1;transform:none}${u}%{opacity:0}${u + 3}%{opacity:0;transform:translateX(-1.41px) scaleY(.46)}${u + 19}%{opacity:1;transform:none}`,
        )
        .join(""),
      14,
      8.5,
    );
  }
}
{
  const { carry, move } = score("spirit-level", 2260);
  carry(
    "19%{transform:rotate(-24deg) scale(.88)}47%{transform:rotate(23deg) scale(.88)}68%{transform:rotate(-8deg) scale(.95)}84%{transform:rotate(3deg)}",
    12,
    12,
  );
  move(
    2,
    "26%{transform:translateX(5.78px)}54%{transform:translateX(-5.79px)}73%{transform:translateX(1.95px)}88%{transform:translateX(-.67px)}",
  );
}
{
  const { move } = score("spline", 2320);
  // Bend the curve through the diagonal. Keep clear space at both nodes.
  const steps = [
    [0, 5.973, 13.872, 7.39],
    [24, 7.96, 14.62, 10.08],
    [53, 10.11, 17.28, 15.87],
    [75, 7.46, 14.36, 9.38],
    [100, 5.973, 13.872, 7.39],
  ];
  move(
    3,
    steps
      .map(([t, a, b, c]) => `${t}%{d:path("M${a} ${b}Q${c} ${c} ${b} ${a}")}`)
      .join(""),
  );
  move(1, "21%{transform:scale(1.49)}43%{transform:none}", 5, 19);
  move(2, "41%{transform:none}58%{transform:scale(1.49)}79%{transform:none}", 19, 5);
}
{
  const { move } = score("spline-pointer", 2570);
  // The midpoint lies at 12 + 3*(p-r)/8 on both axes. Drag the
  // curve by that point, keeping both handles inside the two knots.
  const steps = [
    [0, 0, 9.941, 13.647],
    [20, 0, 9.941],
    [44, 0, 2.1],
    [64, 6.31, 0],
    [82, 0, 9.941],
    [100, 0, 9.941, 13.647],
  ];
  move(
    1,
    steps
      .map(
        ([t, p, r]) =>
          `${t}%{d:path("M3 21C${3 + p} ${21 - r} ${21 - r} ${3 + p} 21 3")}`,
      )
      .join(""),
  );
  move(
    3,
    steps
      .map(
        ([t, p, r, n = 12 + (3 * (p - r)) / 8]) =>
          `${t}%{transform:translate(${n - 13.647}px,${n - 13.647}px) scale(${n > 14 ? 0.78 : 1})}`,
      )
      .join(""),
    13.647,
    13.647,
  );
}
{
  const { move } = score("split", 2040, { separateStrokes: true });
  for (const j of [0, 1]) {
    const s = j === 0 ? -1 : 1;
    const poses = [
      [0, 0],
      [9 + 13 * j, 0],
      [24 + 13 * j, 3.87],
      [44 + 13 * j, -0.59],
      [63 + 13 * j, 0],
      [100, 0],
    ];
    move(
      j ? 4 : 2,
      poses
        .map(([t, q]) => `${t}%{d:path("M12 14L${12 + s * (9 - q)} ${5 + q}")}`)
        .join(""),
    );
    move(
      j ? 5 : 3,
      poses
        .map(([t, q]) => {
          const x = 12 + s * (9 - q),
            y = 5 + q,
            h = 6.364 - q * 0.79;
          return `${t}%{d:path("M${x} ${y + h}L${x} ${y}L${x - s * h} ${y}")}`;
        })
        .join(""),
    );
  }
}
{
  const { move, mask } = score("split-view", 2110);
  for (const i of [1, 2]) {
    const t = (i - 1) * 22 + 17;
    move(
      [i, i + 2],
      `${t - 11}%{transform:none}${t}%{transform:translateY(-1.63px) scaleY(.72)}${t + 19}%{transform:translateY(.76px) scaleY(1.04)}${t + 36}%{transform:none}`,
      i === 1 ? 6 : 18,
      12,
    );
    mask(i === 1 ? "left" : "right", i + 2);
  }
}
{
  const { move } = score("spotlight", 2150, { separateStrokes: true });
  move(
    [1, 2, 3],
    "18%{transform:rotate(-26deg) scale(.86)}44%{transform:rotate(-4deg) scale(.83)}64%{transform:rotate(6deg) scale(.86)}82%{transform:rotate(-12deg) scale(.93)}",
    8,
    9,
  );
}
{
  const { move } = score("spray-can", 1990);
  move(5, "13%,49%{transform:translateY(1.61px)}29%,64%{transform:none}");
  for (const i of [1, 2, 3]) {
    const x = i === 1 ? 8.5 : 2.75,
      y = [0, 6, 3.6, 8.4][i];
    const t = 13 + i * 3;
    move(
      i,
      [t, t + 37]
        .map(
          (u) =>
            `${u - 9}%{opacity:0}${u}%{opacity:0;transform:translate(${11.84 - x}px,${6 - y}px) scale(.34)}${u + 11}%{opacity:1;transform:none}${u + 22}%{opacity:0;transform:translateX(-1px) scale(.61)}`,
        )
        .join(""),
      x,
      y,
    );
  }
}
{
  const { move } = score("sprout", 2460);
  const poses = [
    [0, 0, 1, 1],
    [19, 3.98, 0.56, 0.43],
    [39, 2.51, 0.92, 0.49],
    [61, 0.26, 1.02, 0.87],
    [77, -0.37, 0.91, 1.04],
    [100, 0, 1, 1],
  ];
  move(1, poses.map(([t, y]) => `${t}%{d:path("M12 21L12 ${12 + y}")}`).join(""));
  for (const i of [2, 3])
    move(
      i,
      poses
        .map(
          ([t, y, a, b]) =>
            `${t}%{transform:translateY(${y}px) scale(${i === 2 ? a : b})}`,
        )
        .join(""),
      12,
      i === 2 ? 12 : 14,
    );
}
