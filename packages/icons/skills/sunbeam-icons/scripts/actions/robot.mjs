import { score } from "./score.mjs";
{
  const { move, ink } = score("retro-computer", 2250);
  // Power switch, CRT collapse, vertical warm-up, cursor.
  move(4, "9%,58%,78%{transform:scaleX(.23)}22%,69%,89%{transform:none}", 10, 9.5);
  move(
    3,
    "15%{transform:scaleY(.12)}24%{transform:scale(.1,.12)}34%{transform:scale(1,.12)}48%{transform:scaleY(1.07)}58%{transform:none}",
    8,
    5.8,
  );
  ink(
    "M6.85 5.85H7.62",
    "49%,65%,80%,89%{opacity:0}54%,61%,72%,76%{opacity:1}",
    7,
    6,
    0.64,
  );
}
{
  const { move, mask } = score("rewind", 1990);
  // Move in two overlapping pulses. The front triangle cuts out the
  // back one even as they contract to let the other shape pass.
  move(
    1,
    "14%,49%{transform:translateX(.45px) scale(.92)}28%,64%{transform:translateX(-4.55px) scale(.88)}42%,83%{transform:none}",
    16,
    12,
  );
  move(
    2,
    "10%,46%{transform:translateX(2.87px) scale(.84)}23%,59%{transform:translateX(-1.61px) scale(.72)}36%,76%{transform:none}",
    8,
    12,
  );
  mask("t2", 2);
}
{
  const { carry, ink } = score("ring", 2080);
  carry(
    "21%{transform:translateX(.3px) rotate(13deg) scaleX(.72)}45%,58%{transform:translateX(-1.31px) rotate(-13deg) scaleX(.96)}78%{transform:rotate(4deg)}",
    8,
    9.5,
  );
  ink(
    "M12.45 1.5V5.5M10.45 3.5H14.45",
    "28%{opacity:0;transform:scale(.05) rotate(-39deg)}46%{opacity:1;transform:none}68%{opacity:0;transform:scale(.12) rotate(57deg)}",
    12.45,
    3.5,
    1.09,
  );
}
{
  const { move } = score("ring-light", 1930);
  move(
    2,
    "17%{transform:rotate(-12deg)}39%,60%{transform:rotate(90deg)}83%{transform:rotate(-6deg)}",
    12,
    10,
  );
  const rays =
    "M20.132 18.132L19.778 17.778M3.868 18.132L4.222 17.778M3.868 1.868L4.222 2.222M20.132 1.868L19.778 2.222";
  const flash =
    "M21.53 18.45L19.62 16.83M2.47 18.45L4.38 16.83M2.47 1.55L4.38 3.17M21.53 1.55L19.62 3.17";
  move(
    3,
    `16%,42%,75%{opacity:0;d:path("${rays}")}29%,57%{opacity:1;d:path("${flash}")}`,
  );
}
{
  const { move } = score("road", 2190);
  // Accelerate through three lane markers. Reset the nearest stripe at
  // the horizon only when its length and opacity are both zero.
  for (let i = 0; i < 3; i++) {
    const lines = [
      [3, 5],
      [9, 13],
      [17, 21],
    ];
    const stripe = (t, a, b, o = 1) =>
      `${t}%{d:path("M12 ${a}L12 ${b}");opacity:${o};animation-timing-function:linear}`;
    let keys = stripe(0, ...lines[i]);
    for (const [j, t] of [35, 59, 100].entries()) {
      const k = (i + j) % 3;
      if (k === 2)
        keys += stripe(t - 14, 21.45, 21.45, 0) + stripe(t - 13, 2.65, 2.65, 0);
      keys += stripe(t, ...lines[(k + 1) % 3]);
    }
    move(i + 1, keys);
  }
}
{
  const { move } = score("robot-arm", 2530, { separateStrokes: true });
  // Both jaws meet the end of the same eight-unit link. Use shared
  // coordinates for the link and wrist so interpolation stays connected.
  const poses = [
    [0, 0, 0],
    [15, 6, -10],
    [32, 32, -8],
    [43, 37, 14],
    [52, 34, 14],
    [68, 7, 14],
    [79, -4, 12],
    [89, 0, -5],
    [100, 0, 0],
  ].map(([t, a, p]) => {
    const r = (a * Math.PI) / 180;
    return {
      t,
      a,
      p,
      x: +(8 * Math.cos(r)).toFixed(4),
      y: +(8 * Math.sin(r)).toFixed(4),
    };
  });
  move(
    4,
    poses
      .map(
        ({ t, x, y }) => `${t}%{d:path("M${6 + x} ${7 + y}L${6 + x / 4} ${7 + y / 4}")}`,
      )
      .join(""),
  );
  for (const i of [2, 3])
    move(
      i,
      poses
        .map(
          ({ t, x, y, a, p }) =>
            `${t}%{transform:translate(${x - 8}px,${y}px) rotate(${a + (i === 2 ? p : -p)}deg)}`,
        )
        .join(""),
      14,
      7,
    );
}
{
  const { carry, dot } = score("robot-vacuum", 2620);
  carry(
    "17%{transform:translate(-4px,3.95px) rotate(43deg) scale(.56)}34%{transform:translate(-2.62px,-2.82px) rotate(74deg) scale(.56)}55%{transform:translate(4px,-3.9px) rotate(131deg) scale(.56)}71%{transform:translate(4.31px,3.93px) rotate(229deg) scale(.56)}87%{transform:translate(-.83px,2.18px) rotate(310deg) scale(.68)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
  for (const [x, y, t] of [
    [6, 5, 21],
    [17.5, 5.3, 36],
    [19, 16.5, 55],
  ])
    dot(x, y, 1.16, `12%{opacity:0}18%,${t - 2}%{opacity:1}${t + 2}%{opacity:0}`);
}
{
  const { carry, move } = score("rocket", 2250);
  carry(
    "16%{transform:translate(-2px,2px) scale(.68)}26%{transform:translate(-2.5px,2.5px) scale(.68)}35%{transform:translate(-1px,1px) scale(.68)}63%{transform:translate(4.57px,-4.57px) scale(.55)}77%{transform:translate(3.78px,-3.78px) scale(.62)}",
    12,
    12,
  );
  move(
    1,
    [
      [0, 4.191],
      [16, 5.4],
      [26, 2.34],
      [31, 3.53],
      [39, -1],
      [47, 1],
      [61, -7.58],
      [71, -2],
      [86, 3],
      [100, 4.191],
    ]
      .map(([t, x]) => `${t}%{d:path("M6.002 17.998L${x} ${24 - x}")}`)
      .join(""),
  );
}
{
  const { carry, ink } = score("rolling-pin", 2250);
  carry(
    "17%{transform:translate(-2.63px,-2.63px) scale(.64)}42%{transform:translate(2.68px,2.68px) scale(.64)}65%{transform:translate(-1.72px,-1.72px) scale(.71)}82%{transform:translate(1.32px,1.32px) scale(.78)}",
    8,
    8,
  );
  for (const [x, y, t] of [
    [4, 9, 21],
    [6, 11, 32],
    [8, 13, 42],
  ])
    ink(
      `M${x} ${y}l5 -5`,
      `${t}%{opacity:0}${t + 6}%{opacity:.88}${101 - t}%{opacity:0}`,
      8,
      8,
      0.84,
    );
}
{
  const { move, ink } = score("rotary-phone", 2510, { separateStrokes: true });
  move(
    1,
    "10%{transform:translateY(-.45px) rotate(-5deg)}18%{transform:translateY(-.45px) rotate(5deg)}32%,76%{transform:translateY(-1.49px) scale(.82)}86%{transform:translateY(-.48px) rotate(-4deg)}",
    8,
    4,
  );
  move(3, "22%{transform:none}36%,69%{transform:scale(1.34)}83%{transform:none}", 8, 10);
  ink(
    "M8 8.76V9.61",
    "29%{opacity:0;transform:rotate(0deg)}37%{opacity:1;transform:rotate(0deg)}53%{opacity:1;transform:rotate(224deg)}70%{opacity:1;transform:rotate(0deg)}77%{opacity:0}",
    8,
    10,
    0.91,
  );
}
