import { score, trace } from "./score.mjs";
{
  const { move } = score("joystick", 1850);
  move(
    [1, 2],
    "16%{transform:rotate(-32deg)}29%{transform:rotate(-22deg)}52%{transform:rotate(34deg)}72%{transform:rotate(-13deg)}86%{transform:rotate(5deg)}",
    12,
    17,
  );
}
{
  const { move, ink } = score("jukebox", 2040, { separateStrokes: true });
  move(
    3,
    "17%{transform:scale(1.4)}29%{transform:scale(.77)}44%{transform:scale(1.32)}58%{transform:scale(.89)}73%{transform:scale(1.28)}",
  );
  for (const [x, t] of [
    [1.4, 12],
    [14.6, 23],
    [1.4, 43],
    [14.6, 56],
  ])
    ink(
      `M${x} 8v2.17`,
      `${t}%{transform:scaleY(.18);opacity:0}${t + 12}%{transform:none;opacity:1}${t + 29}%{transform:translateY(-3px) scaleY(1.31);opacity:0}`,
      undefined,
      undefined,
      0.91,
    );
}
{
  const { move } = score("jump-rope", 2140);
  // Project a loop into the front and back half of each swing. Hold
  // both grips still and preserve the stroke through the edge-on pose.
  const loop = (k) => {
    const h = (y) => +(15 + k * (y - 15)).toFixed(3);
    if (k < 0) return `M5 15V15C7 15 7 ${h(2)} 12 ${h(2)}C17 ${h(2)} 17 15 19 15V15`;
    return `M5 15V${h(9)}C5 ${h(5.134)} 8.134 ${h(2)} 12 ${h(2)}C15.866 ${h(2)} 19 ${h(5.134)} 19 ${h(9)}V15`;
  };
  move(
    2,
    [
      [0, 1],
      [23, -0.45],
      [45, 1],
      [62, -0.4],
      [79, 1],
      [89, 0.83],
      [100, 1],
    ]
      .map(([t, k]) => `${t}%{d:path("${loop(k)}")}`)
      .join(""),
  );
}
{
  const { move } = score("kanban", 2200);
  const rows = [
    [0, 16, 12.48, 14.48],
    [19, 12, 16.48, 14.48],
    [41, 12, 13.48, 17.48],
    [59, 16, 13.48, 13.48],
    [79, 13, 16.48, 13.48],
    [100, 16, 12.48, 14.48],
  ];
  for (let i = 1; i <= 3; i++) {
    const x = 2 + 5 * i;
    move(i, rows.map((row) => `${row[0]}%{d:path("M${x} 8V${row[i]}")}`).join(""));
  }
}
{
  const { carry, ink } = score("kettle", 2130);
  carry(
    "14%{transform:rotate(4deg) scale(.95)}38%,58%{transform:translate(1px,-2px) rotate(-29deg) scale(.8)}81%{transform:rotate(3deg) scale(.97)}",
    12,
    12,
  );
  // The stream starts at the tip of the tilted spout.
  ink(
    "M5.735 11.74Q2.1 12.9 2.1 20.83",
    "37%{opacity:0;stroke-dasharray:13;stroke-dashoffset:13}46%{opacity:1}51%,57%{stroke-dashoffset:0}67%{opacity:0;stroke-dashoffset:-13;stroke-dasharray:13}",
    undefined,
    undefined,
    1.54,
  );
}
{
  const { carry, ink } = score("kettlebell", 2120);
  carry(
    "13%{transform:translateY(1px) scaleY(.93)}38%{transform:translateY(-2.12px) rotate(9deg) scale(.75)}51%{transform:translateY(-2.12px) rotate(-7deg) scale(.75)}69%{transform:translateY(.76px) scaleY(.91)}81%{transform:translateY(-.56px) scale(.94)}",
    12,
    12,
  );
  ink(
    "M7 22.18H17",
    "17%{opacity:0}39%,51%{transform:scaleX(.48);opacity:.45}68%{transform:none;opacity:1}84%{opacity:0}",
    12,
    22,
    1.47,
  );
}
// As the key turns, project its bow and its teeth onto the same plane.
// The shaft does not slide through the ring. A negative projection puts
// the teeth on the opposite side without mirroring the whole icon.
for (const round of [false, true]) {
  const { move } = score(round ? "key-round" : "key", 2020);
  const [x, y, r] = round ? [15.1, 8.9, 5.9] : [8.4, 15.6, 5.4];
  const poses = [
    [0, 1],
    [12, 0.83],
    [28, 0.04],
    [46, -1],
    [58, -1],
    [73, 0.05],
    [90, 1],
    [100, 1],
  ];
  move(
    1,
    poses
      .map(([t, k]) => {
        const b = (round ? 2.43 : 1.11) + (r - (round ? 2.43 : 1.11)) * Math.abs(k);
        return `${t}%{transform:rotate(-45deg);d:path("M${x - r} ${y}A${r} ${b} 0 1 1 ${x + r} ${y}A${r} ${b} 0 1 1 ${x - r} ${y}Z")}`;
      })
      .join(""),
    x,
    y,
  );
  const shaft = round ? "M10.928 13.072L2.266 21.734" : "M12.218 11.782L21.729 2.271";
  const teeth = round
    ? [
        [4.352, 19.648],
        [6.615, 17.385],
      ]
    : [
        [19.572, 4.428],
        [17.31, 6.69],
      ];
  move(
    round ? 3 : 2,
    poses
      .map(
        ([t, k]) =>
          `${t}%{d:path("${shaft + teeth.map(([a, b]) => `M${a} ${b}L${a + k * 1.697} ${b + k * 1.697}`).join("")}")}`,
      )
      .join(""),
  );
}
{
  const { move, carry, ink } = score("key-card", 1930);
  carry(
    "19%{transform:translateY(-2.13px) rotate(5deg) scale(.89)}43%,57%{transform:translateY(2.68px) scale(.88)}78%{transform:translateY(-.68px) scale(.98)}",
    12,
    12,
  );
  move(
    2,
    "22%{transform:none}43%{transform:scaleX(.13)}64%{transform:scaleX(1.68)}",
    6,
    16,
  );
  ink(
    "M3 21.77H21",
    "12%{opacity:0;transform:scaleX(.17)}32%,61%{opacity:1;transform:none}79%{opacity:0;transform:scaleX(.67)}",
    12,
    21.77,
    1.72,
  );
}
{
  const { move } = score("key-skeleton", 1900);
  const poses = [
    [0, 1],
    [15, 0.83],
    [33, -0.04],
    [49, -1],
    [64, -0.88],
    [82, 0.39],
    [100, 1],
  ];
  move(
    1,
    poses
      .map(([t, k]) => {
        const h = 1.19 + 2.81 * Math.abs(k);
        return `${t}%{d:path("M2 12A4 ${h} 0 1 1 10 12A4 ${h} 0 1 1 2 12Z")}`;
      })
      .join(""),
  );
  move(
    2,
    poses
      .map(
        ([t, k]) =>
          `${t}%{d:path("M10 12L22 12M18 12L18 ${12 + 4.5 * k}M22 12L22 ${12 + 3.5 * k}")}`,
      )
      .join(""),
  );
}
{
  const { move } = score("key-square", 1820);
  move(
    [2, 3],
    "18%{transform:rotate(-11deg)}46%,58%{transform:rotate(98deg)}77%{transform:rotate(-7deg)}88%{transform:rotate(3deg)}",
    12,
    12,
  );
}
{
  const { move } = score("keyboard", 1830);
  for (const [i, t] of [
    [1, 1],
    [3, 14],
    [2, 26],
    [4, 37],
  ])
    move(
      i,
      `${t}%{transform:none}${t + 8}%{transform:translateY(2.28px) scale(.73)}${t + 15}%{transform:scale(1.4)}${t + 25}%{transform:none}`,
    );
  move(
    5,
    "51%{transform:none}64%{transform:translateY(1.36px) scaleX(.79)}74%{transform:translateY(-.73px) scaleX(1.06)}89%{transform:none}",
  );
}
{
  const { move, carry } = score("kite", 2380);
  carry(
    "21%{transform:translate(-1.69px,1.17px) rotate(-17deg) scale(.78)}51%{transform:translate(1.51px,-.51px) rotate(11deg) scale(.89)}71%{transform:translate(.12px,.6px) rotate(-8deg) scale(.94)}",
    8,
    7,
  );
  move(
    2,
    '0%,100%{d:path("M9 12Q9 15 5 13")}24%{d:path("M9 12Q9 15 13 13")}52%{d:path("M9 12Q7 16 2.13 12")}76%{d:path("M9 12Q10 15 8 14.45")}',
  );
}
{
  const { move } = score("ladder", 2020);
  // Slide each rung through one pitch and wrap only the lowest one.
  for (let i = 0; i < 4; i++) {
    const y = 18 - i * 4;
    const steps = [
      [0, y, 1],
      [5 + 21 * i, 18, 1],
      [11 + 21 * i, 20.2, 0],
      [14 + 21 * i, 3.8, 0],
      [20 + 21 * i, 6, 1],
      [88, y, 1],
      [100, y, 1],
    ];
    move(
      i + 2,
      steps
        .map(
          ([t, h, a]) =>
            `${t}%{transform:translateY(${h - y}px);opacity:${a};animation-timing-function:linear}`,
        )
        .join(""),
    );
  }
}
{
  const { move, carry } = score("ladybug", 2270);
  // The wing seam stays on a diameter. Both spots move with it.
  move(
    [1, 2, 3],
    "18%{transform:rotate(9deg)}41%{transform:rotate(-8deg)}65%{transform:rotate(6deg)}83%{transform:rotate(-4deg)}",
    12,
    12.5,
  );
  carry(
    "18%{transform:translate(-1.56px,1.19px) rotate(-9deg) scale(.91)}41%{transform:translate(-.41px,-1.46px) rotate(11deg) scale(.85)}63%{transform:translate(1.51px,-1.03px) rotate(-3deg) scale(.92)}81%{transform:translate(.71px,.38px) rotate(-5deg)}",
    12,
    12.5,
  );
}
{
  const { move } = score("lambda", 1670);
  // Keep the descending stroke visible as its foot extends.
  move(1, "17%{transform:translateX(-1.44px) scale(.82,.91)}44%{transform:none}");
  trace(move, 2, 44, 29);
}
{
  const { move, ink } = score("lamp", 1940);
  move(
    2,
    "16%{transform:rotate(11deg)}39%{transform:rotate(-13deg)}56%{transform:rotate(6deg)}71%{transform:rotate(-3deg)}",
    12,
    11,
  );
  for (const side of [-1, 1])
    ink(
      `M${12 + side * 4.6} 15l${side * 2.1} 3.22`,
      "19%{opacity:0;transform:scale(.21)}32%,53%{opacity:1;transform:none}66%{opacity:.13}77%{opacity:1}94%{opacity:0;transform:scale(.6)}",
      12,
      11,
      1.69,
    );
}
{
  const { carry, move } = score("lamp-ceiling", 2250);
  carry(
    "17%{transform:rotate(16deg)}39%{transform:rotate(-12deg)}58%{transform:rotate(8deg)}74%{transform:rotate(-4deg)}87%{transform:rotate(2deg)}",
    12,
    3,
  );
  move(
    [1, 2, 3],
    "14%,43%{transform:scale(.7);opacity:0}31%,58%{transform:scale(1.09);opacity:1}74%{transform:scale(.84)}",
    12,
    14,
  );
}
{
  const { move, mask } = score("landmark", 2120);
  // Raise a rigid pediment on four columns, then lower the whole row.
  const poses = [
    [0, 0],
    [17, -1.19],
    [42, 6.19],
    [54, 6.19],
    [76, -1.28],
    [89, 0.61],
    [100, 0],
  ];
  move(5, poses.map(([t, y]) => `${t}%{transform:translateY(${y}px)}`).join(""));
  mask("roof", 5);
  for (let i = 1; i <= 4; i++) {
    const x = 2 + 4 * i;
    move(i, poses.map(([t, y]) => `${t}%{d:path("M${x} 21L${x} ${9 + y}")}`).join(""));
  }
}
{
  const { move } = score("languages", 2310, { separateStrokes: true });
  // Write the source glyph first, then the translated capital.
  for (const [i, t, d] of [
    [1, 17, 7],
    [2, 24, 13],
    [3, 37, 14],
    [4, 51, 10],
  ])
    trace(move, i, t, d);
  for (const [i, t, d] of [
    [5, 62, 18],
    [6, 81, 9],
  ])
    move(
      i,
      `0%,40%,100%{stroke-dasharray:1.24 1.24;stroke-dashoffset:0}40%{opacity:1}56%,${t}%{opacity:0;stroke-dashoffset:1.21}${t + 5}%{opacity:1}${t + d}%{stroke-dashoffset:0}`,
    );
}
{
  const { move, carry } = score("lantern", 2120);
  carry(
    "19%{transform:rotate(12deg) scale(.88)}42%{transform:rotate(-11deg) scale(.89)}61%{transform:rotate(8deg) scale(.92)}81%{transform:rotate(-4deg) scale(.97)}",
    8,
    1.8,
  );
  const flame = (x, y) => `M${x} ${y}Q${16 - x} 8.5 8 10`;
  move(
    3,
    [
      [0, 8, 7],
      [18, 9.1, 8.1],
      [35, 7.49, 6.12],
      [46, 7.16, 7.81],
      [58, 9.25, 6.53],
      [73, 8, 8.21],
      [87, 7.54, 6.42],
      [100, 8, 7],
    ]
      .map(([t, x, y]) => `${t}%{d:path("${flame(x, y)}")}`)
      .join(""),
  );
}
