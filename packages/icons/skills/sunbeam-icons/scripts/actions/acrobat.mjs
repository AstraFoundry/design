import { score } from "./score.mjs";

{
  const { move } = score("abacus", 2260);
  // One bead slides into the far bank, then the next one follows.
  // Allow the neighbours to take up play without passing one another.
  const poses = [
    [0, 8, 11, 16, 14, 11, 8],
    [13, 8, 11, 16, 16.4, 11, 8],
    [24, 8, 11, 16, 16, 13.5, 8],
    [33, 8, 11, 16, 16.3, 13.45, 10.65],
    [44, 8, 13.6, 16.45, 16.15, 13.2, 10.28],
    [55, 10.61, 13.4, 16.24, 16.15, 13.2, 10.28],
    [66, 7.68, 13.15, 16, 16, 13, 8],
    [76, 8, 10.75, 16, 16, 10.7, 7.73],
    [87, 8, 11, 16, 13.7, 11, 8],
    [100, 8, 11, 16, 14, 11, 8],
  ];
  for (let i = 1; i <= 6; i++)
    move(
      i + 4,
      poses
        .map(
          (row) =>
            `${row[0]}%{transform:translateX(${+(row[i] - poses[0][i]).toFixed(2)}px)}`,
        )
        .join(""),
    );
}
{
  const { move } = score("accessible", 2220);
  // Jumping jack within the fixed circle. Each limb shares a joint.
  const poses = [
    [0, 2, 16.5, 13.5, 11.5, 3, 10.5],
    [15, 1.35, 16.8, 14.3, 12.3, 2.5, 14.5],
    [34, 3.65, 15, 12.75, 10.75, 3.8, 8],
    [44, 3.85, 15.5, 13, 11, 4, 8.3],
    [60, 0.76, 16.65, 13.8, 11.8, 2.1, 14.4],
    [76, 2.9, 15.65, 13, 11, 4.1, 10],
    [100, 2, 16.5, 13.5, 11.5, 3, 10.5],
  ];
  move(
    2,
    poses
      .map(
        ([t, l, y, h, s, a, b]) =>
          `${t}%{d:path("M${12 - l} ${y}L12 ${h}L${12 + l} ${y}M12 ${h}V${s}L${12 + a} ${b}M${12 - a} ${b}L12 ${s}")}`,
      )
      .join(""),
  );
  move(
    3,
    poses
      .map(([t, , , , s]) => `${t}%{transform:translateY(${+(s - 11.5).toFixed(2)}px)}`)
      .join(""),
  );
}
{
  const { move, carry } = score("acorn", 2390);
  // A nut rocks on its tip. The cap lifts with the stem on impact.
  carry(
    "16%{transform:rotate(-19deg) scale(.93)}31%{transform:translateY(-1.8px) rotate(9deg) scale(.84)}46%{transform:scale(1.04,.85)}62%{transform:rotate(17deg) scale(.94)}78%{transform:rotate(-8deg)}91%{transform:rotate(3deg)}",
    12,
    21,
  );
  move(
    [2, 3],
    "15%{transform:none}31%{transform:translateY(-1.5px) rotate(7deg)}44%{transform:none}54%{transform:translateY(-2.9px) rotate(-9deg)}65%{transform:none}72%{transform:translateY(-.5px)}81%{transform:none}",
    12,
    10,
  );
}
{
  const { move, carry } = score("acrobatic", 2480);
  // Keep the palm planted. Counterbalance the trunk with a scissor kick.
  carry(
    "19%{transform:rotate(-12deg)}44%{transform:rotate(13deg) scale(.94)}61%{transform:rotate(8deg) scale(.97)}81%{transform:rotate(-6deg)}",
    12,
    21,
  );
  move(
    1,
    "19%{transform:rotate(-16deg)}42%{transform:rotate(-54deg)}55%{transform:rotate(-43deg)}74%{transform:rotate(-9deg)}",
    8,
    9,
  );
  move(
    2,
    "20%{transform:rotate(-15deg)}46%{transform:rotate(-3deg)}64%{transform:rotate(-46deg)}84%{transform:rotate(-9deg)}",
    10.5,
    8.25,
  );
}
{
  const { move, dot } = score("activity-heartbeat", 2240);
  // The pen tracks the actual polyline on a linear time base.
  const sweep = [
    [0, 3, 12],
    [7, 3, 12],
    [20, 7.5, 12],
    [30, 9, 6],
    [45, 13, 18],
    [57, 15, 9],
    [64, 16.5, 12],
    [79, 21, 12],
    [88, 21, 12],
  ];
  dot(
    3,
    12,
    1.77,
    sweep
      .map(
        ([t, x, y]) =>
          `${t}%{transform:translate(${x - 3}px,${y - 12}px);opacity:${t === 0 || t === 88 ? 0 : 1};animation-timing-function:linear}`,
      )
      .join(""),
  );
  move(
    1,
    // Each peak reaches its full height before the pen runs over it.
    [
      [0, 6, 18, 9],
      [10, 11.5, 12.5, 11.5],
      [20, 6, 12.5, 11.5],
      [30, 6, 18, 11.5],
      [45, 6, 18, 9],
      [57, 10, 18, 9],
      [68, 11, 13, 9],
      [77, 11, 13, 11.5],
      [91, 5, 19, 8.5],
      [100, 6, 18, 9],
    ]
      .map(
        ([t, a, b, c]) =>
          `${t}%{d:path("M3 12L7.5 12L9 ${a}L13 ${b}L15 ${c}L16.5 12L21 12")}`,
      )
      .join(""),
  );
}
{
  const { move, ink } = score("address-book", 2260);
  // Slide the current contact toward the spine while the next one
  // opens from the opposite edge. The rings stay attached to the cover.
  move(
    [2, 3],
    "17%{transform:translateX(1.2px)}35%{transform:translateX(-4.3px) scaleX(.12);opacity:0}67%{transform:translateX(4.3px) scaleX(.12);opacity:0}86%{transform:translateX(-.52px);opacity:1}",
    13,
    12,
  );
  ink(
    "M11 9.5H16.5M11 13H15M11 16.5H13",
    "20%{opacity:0;transform:translateX(4px) scaleX(.1)}39%,60%{opacity:1;transform:none}77%{opacity:0;transform:translateX(-4px) scaleX(.1)}",
    13,
    12,
    1.83,
  );
}
