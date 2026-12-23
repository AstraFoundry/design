import { score, trace } from "./score.mjs";
{
  const { move } = score("exposure", 2390);
  // Slide the exposure boundary along two adjacent edges. Its
  // endpoints always lie on the inside of the rounded square.
  const stops = [
    [0, 3.6, 20.4, 20.4, 3.6],
    [19, 3, 14, 14, 3],
    [29, 3.6, 20.4, 20.4, 3.6],
    [44, 10, 21, 21, 10],
    [54, 3.6, 20.4, 20.4, 3.6],
    [62, 3, 16, 16, 3],
    [71, 3.6, 20.4, 20.4, 3.6],
    [81, 6.6, 21, 21, 6.6],
    [100, 3.6, 20.4, 20.4, 3.6],
  ];
  move(
    1,
    stops.map(([t, x, y, u, v]) => `${t}%{d:path("M${x} ${y}L${u} ${v}")}`).join(""),
  );
  move(
    [2, 3],
    "19%{transform:translate(-1.52px,-1.52px) scale(.59)}29%{transform:none}44%{transform:translate(2px,2px) scale(1.47)}54%{transform:none}62%{transform:translate(-1.26px,-1.26px) scale(.71)}71%{transform:none}81%{transform:translate(.82px,.82px)}",
    8,
    8,
  );
  move(
    4,
    "19%{transform:translate(-2px,-2px) scaleX(1.58)}29%{transform:none}44%{transform:translate(1.78px,1.78px) scaleX(.64)}54%{transform:none}62%{transform:translate(-1px,-1px) scaleX(1.27)}71%{transform:none}81%{transform:translate(1px,1px)}",
    16,
    16,
  );
}
for (const discount of [false, true]) {
  const { move } = score(discount ? "eye-discount" : "eye-bitcoin", 2510);
  // The pupil follows the mark. Pin the two corners of the eyelid
  // while it blinks, then look back to the centre.
  move(
    1,
    "17%{transform:translateX(-2.41px)}25%{opacity:1}30%,34%{opacity:0;transform:scaleY(.13)}41%{opacity:1}49%,66%{transform:translate(1.42px,-.78px) scale(.84)}81%{transform:translateX(-.6px)}",
    12,
    12,
  );
  move(
    2,
    [
      [0, 1],
      [21, 1],
      [31, 0],
      [43, 1.02],
      [56, 1],
      [100, 1],
    ]
      .map(([t, a]) => {
        const d = discount
          ? `M12 ${12 + 6 * a}c-3.6 0 -6.6 ${-2 * a} -9 ${-6 * a}c2.4 ${-4 * a} 5.4 ${-6 * a} 9 ${-6 * a}c3.6 0 6.6 ${2 * a} 9 ${6 * a}`
          : `M13.193 ${12 + 5.924 * a}q-.585 ${0.075 * a} -1.193 ${0.076 * a}q-5.4 0 -9 ${-6 * a}q3.6 ${-6 * a} 9 ${-6 * a}q4.508 0 ${4.7 + 3.061 * a} ${4.181 * a}`;
        return `${t}%{d:path("${d}")}`;
      })
      .join(""),
  );
  if (discount) {
    move(
      [3, 4, 5],
      "32%{transform:none}51%{transform:rotate(113deg) scale(.83)}67%{transform:rotate(193deg)}81%{transform:rotate(173deg)}100%{transform:rotate(180deg)}",
      18.5,
      18.5,
    );
  } else {
    move(
      [3, 4, 5, 6, 7],
      "16%{transform:translateX(.83px) scale(.86)}35%{transform:translateY(-.33px) translateX(.97px) scale(.74,.91)}51%{transform:translateX(.84px) scale(.17,.96)}65%{transform:translateX(.93px) scale(1.13,.92)}82%{transform:translateX(.65px) scale(.86,.97)}",
      19,
      18,
    );
  }
}
{
  const { move } = score("eye-dotted", 2420);
  const ring = [3, 5, 10, 8, 12, 13, 2, 6, 11, 7, 9, 4];
  for (const [j, i] of ring.entries()) {
    const t = 5 + j * 5;
    move(
      i,
      `${t}%{transform:none}${t + 8}%{transform:scale(1.46)}${t + 17}%{transform:scale(.59)}${t + 26}%{transform:none}`,
    );
  }
  move(
    1,
    "11%{transform:translateX(-2.63px)}24%{transform:translateY(-1.02px)}39%{transform:translateX(2.61px)}54%{transform:translateY(1.02px)}69%{transform:translateX(-2.04px)}83%{transform:none}",
    12,
    12,
  );
}
{
  const { move } = score("eye-table", 2410);
  // Test rows from large to small. The upper letter turns on its
  // own optical centre and the lower row lights from left to right.
  move(
    [6, 9],
    "15%{transform:rotate(-18deg)}32%,46%{transform:rotate(90deg)}61%{transform:rotate(-8deg)}77%{transform:none}",
    12,
    9,
  );
  for (const [j, i] of [7, 8, 1, 2, 3].entries()) {
    const t = 14 + j * 12;
    move(
      i,
      `${t}%{transform:none}${t + 9}%{transform:scale(1.46)}${t + 18}%{transform:scale(.62)}${t + 28}%{transform:none}`,
    );
  }
}
{
  const { move, ink } = score("eyeglass", 2380);
  // Fold the temples toward the bridge without moving the lenses.
  for (const s of [-1, 1]) {
    move(
      s < 0 ? 1 : 2,
      `19%{transform:rotate(${-s * 6}deg)}41%,55%{transform:rotate(${-s * 31}deg) scale(.76)}74%{transform:rotate(${s * 3}deg)}`,
      12 + s * 9,
      14,
    );
    const t = s < 0 ? 49 : 61;
    ink(
      `M${11 + 5.5 * s} 17.55l1.53 -1.51`,
      `${t}%{opacity:0;transform:translateX(-.8px)}${t + 10}%{opacity:1;transform:none}${t + 20}%{opacity:0;transform:translateX(1px)}`,
      12 + s * 5.5,
      17,
      1.28,
    );
  }
}
{
  const { move, carry } = score("fall", 2390);
  // Let the feet slide first, then the shoulders follow. The two
  // arms and both legs share the same shoulder and hip at each pose.
  const poses = [
    [0, 8, 8, 11, 12, 11, 21],
    [18, 8, 7, 12, 12, 14, 21],
    [39, 7, 11, 11, 14, 17, 20],
    [56, 7, 13, 12, 15, 19, 21],
    [72, 7, 11, 11, 13, 14, 20],
    [100, 8, 8, 11, 12, 11, 21],
  ];
  const frames = (fn) =>
    poses.map(([t, ...p]) => `${t}%{d:path("${fn(...p)}")}`).join("");
  move(
    1,
    frames(
      (x, y, h, k, u, v) =>
        `M${u} ${v}L${h + 1} ${k + 4}L${h} ${k}L${x} ${y}H${x + 4}L${x + 7} ${y - 3}`,
    ),
  );
  move(
    2,
    frames((x, y) => `M${x - 2} ${y + 8}L${x - 3} ${y + 4}L${x} ${y}`),
  );
  move(
    3,
    poses
      .map(([t, x, y]) => `${t}%{transform:translate(${x - 8}px,${y - 8}px)}`)
      .join(""),
  );
  move(
    4,
    frames((x, y, h, k) => `M${h + 2.5} ${k}H${h + 5}L${h + 9} ${k + 2}`),
  );
  carry(
    "17%{transform:none}48%{transform:translateY(-.6px)}57%{transform:translateY(.43px)}",
  );
}
{
  const { move } = score("favicon", 2260);
  trace(move, 2, 17, 13);
  trace(move, 3, 34, 23);
  trace(move, 4, 61, 24);
}
{
  const { move } = score("fence", 2330);
  // The rail occludes each picket. Extend the tops without letting
  // the bottom stubs or upright ends move through the rail.
  for (const j of [0, 1]) {
    const t = 12 + j * 15;
    const x = 6 + j * 8;
    const poses = [
      [0, 4],
      [t, 8.42],
      [t + 19, 2.17],
      [t + 31, 5.16],
      [t + 48, 3.42],
      [100, 4],
    ];
    move(
      j + 2,
      poses
        .map(
          ([k, y]) =>
            `${k}%{d:path("M${x} 16v4h4v-4M${x + 4} 12V${y + 2}l-2 -2l-2 2V12")}`,
        )
        .join(""),
    );
  }
}
{
  const { move, ink } = score("ferry", 2520);
  move(
    [1, 2, 3],
    "14%{transform:translate(-.53px,-.5px) rotate(6deg) scale(.93)}36%{transform:translate(-1.16px,-2.4px) rotate(-7deg) scale(.89)}59%{transform:translate(1px,-1.41px) rotate(4deg) scale(.94)}78%{transform:translate(.73px,-1.27px) rotate(-4deg) scale(.96)}",
    12,
    12,
  );
  ink(
    "M3 21q2 -1.63 4 0t4 0t4 0t4 0",
    "9%{opacity:0;transform:translateX(3px)}26%{opacity:1;transform:none}48%{transform:translateX(2px)}69%{opacity:1;transform:none}87%{opacity:0;transform:translateX(2px)}",
    12,
    21,
    1.71,
  );
}
{
  const { carry } = score("fidget-spinner", 2560);
  // Wind up and coast down through two full turns around the hub.
  carry(
    "11%{transform:rotate(-24deg)}27%{transform:rotate(111deg);animation-timing-function:linear}52%{transform:rotate(489deg);animation-timing-function:cubic-bezier(.2,.4,.3,1)}84%{transform:rotate(717deg)}100%{transform:rotate(720deg)}",
    12,
    12,
  );
}
