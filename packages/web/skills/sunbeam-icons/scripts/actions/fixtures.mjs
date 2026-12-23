import { family } from "./badges.mjs";
import { drawSlash, pose, score, trace } from "./score.mjs";

{
  // The shade follows the tip of the forearm. Keep the elbow free
  // to flex while the foot stays on the desk.
  const { move } = family("desk-lamp", "off");
  const joints = [
    [0, 4, 13, 0, 0, 0],
    [15, 5.3, 13.45, 1.5, 1.94, 8],
    [34, 3.37, 11.75, -0.52, -0.82, -7],
    [53, 5.86, 14.1, 2, 2.41, 11],
    [72, 3.5, 12.1, -0.61, -0.54, -5],
    [100, 4, 13, 0, 0, 0],
  ];
  move(
    2,
    joints
      .map(
        ([t, x, y, dx, dy]) =>
          `${t}%{d:path("M8 21L${x} ${y}L${10.58 + dx} ${6.73 + dy}")}`,
      )
      .join(""),
  );
  move(
    3,
    joints
      .map(
        ([t, , , dx, dy, r]) =>
          `${t}%{transform:translate(${dx}px,${dy}px) rotate(${r}deg)}`,
      )
      .join(""),
    10.58,
    6.73,
  );
}
{
  // The scan line expands from a point. Its reflection lags behind.
  const { move } = family(
    "desktop",
    "alert check cog down lock plus search sparkle sync x",
    {
      drawing:
        '<path d="M7.18 11.12H3.69Q1.45 11.12 1.45 8.88V4.41Q1.45 2.17 3.69 2.17H12.31Q14.55 2.17 14.55 4.41V7.26"/><path d="M5.29 11.12V13.91M3.04 13.91H7.29"/><path d="M3.53 6.97H12.47"/><path d="M4.09 4.32H6.63"/>',
    },
  );
  move(
    3,
    "14%{transform:translateY(-.5px) scaleX(.19)}33%{transform:translateY(.38px)}51%{transform:translateY(-.56px) scaleX(.57)}71%{transform:translateY(.33px)}",
  );
  move(
    4,
    "13%{transform:scaleX(.53)}36%{transform:translateX(5.52px) scaleX(1.24)}51%{transform:translateX(1.26px) scaleX(.65)}69%{transform:translateX(4.41px)}",
  );
}
{
  // A wobble passes down to the waist. Use the same pair of points
  // to draw both sloping walls and the arc that joins them.
  const { move } = pose(
    "diabolo-plus",
    2630,
    [
      [0, 6, 12],
      [14, 6.8, 10.81],
      [35, 4.6, 13.91],
      [54, 7.39, 11.47],
      [73, 5.4, 13.04],
      [100, 6, 12],
    ],
    (x, y) => [
      `M4 6v.143a1 1 0 0 0 .048 .307L${x} ${y}L4.036 17.67a1 1 0 0 0 -.036 .265v.065c0 1.657 3.582 3 8 3c.17 0 .34 -.002 .508 -.006M${x + 12} ${y}L19.952 6.45a1 1 0 0 0 .048 -.307v-.143`,
      `M${x} ${y}c0 1.105 2.686 2 6 2s6 -.895 6 -2`,
    ],
    [2, 3],
  );
  trace(move, 4, 19, 22);
  trace(move, 5, 42, 21);
}
{
  const pads = [
    [2.85, 2.81],
    [7.65, 2.81],
    [12.45, 2.81],
    [2.85, 6.59],
    [7.65, 6.59],
    [12.45, 6.59],
    [2.85, 10.37],
    [6.48, 10.37],
    [6.48, 13.87],
  ];
  const { move } = family("dial-pad", "x", {
    drawing: pads
      .map(
        ([x, y]) =>
          `<circle cx="${x}" cy="${y}" r="1.07" stroke="none" fill="currentColor"/>`,
      )
      .join(""),
  });
  for (const [j, id] of [1, 5, 3, 6, 2, 4, 7, 8, 9].entries()) {
    const t = j * 8;
    move(
      id,
      `${t}%{transform:none}${t + 7}%{transform:scale(.47)}${t + 15}%{transform:scale(1.36)}${t + 23}%{transform:none}`,
    );
  }
}
{
  const { move } = family("digital-pet", "heart plus", {
    drawing:
      '<path d="M7.23 14.1Q1.73 14.1 1.73 9.88C1.73 4.93 4.57 1.64 7.72 1.64Q11.85 1.64 13.39 7.2"/><rect x="4.36" y="4.95" width="5.04" height="3.12" rx="1"/><path d="M5.64 11.35h.11"/>',
  });
  move(
    2,
    "14%{transform:scaleY(.26)}25%{transform:scale(.98)}39%{transform:translateX(-.23px) scale(.82)}56%{transform:translateX(.86px) scale(.86)}67%{transform:scaleY(.26)}79%{transform:none}",
  );
  move(
    3,
    "18%{transform:scale(.62)}34%{transform:scale(1.46)}47%{transform:scale(.82)}64%{transform:scale(1.31)}",
  );
}
{
  const { move } = family("disc", "check down lock plus up x", {
    drawing:
      '<circle cx="7.28" cy="7.41" r="5.91"/><circle cx="7.28" cy="7.41" r="1.26"/><path d="M3.67 7.41A3.61 3.61 0 0 1 7.28 3.8"/>',
  });
  move(
    3,
    "11%{transform:rotate(-15deg)}27%{transform:rotate(126deg)}43%{transform:rotate(344deg)}57%{transform:rotate(545deg)}74%{transform:rotate(709deg)}83%{transform:rotate(734deg)}100%{transform:rotate(720deg)}",
    7.28,
    7.41,
  );
  move(
    2,
    "14%{transform:scale(.73)}34%{transform:scale(1.12)}51%{transform:scale(.78)}72%{transform:scale(1.05)}",
  );
}
{
  const { move, dot } = family("dishwasher", "check clock cog", {
    drawing:
      '<path d="M7.18 14.18H4.19Q1.72 14.18 1.72 11.71V4.29Q1.72 1.82 4.19 1.82H11.81Q14.28 1.82 14.28 4.29V7.21M1.72 5.26H14.28"/><path d="M4.2 8.16H8.03"/><path d="M11.63 3.58h.08"/>',
  });
  move(
    2,
    "16%{transform:translateY(.9px) scaleX(.68)}34%{transform:translateY(-.83px) scaleX(1.12)}52%{transform:translateY(.53px) scaleX(.78)}69%{transform:translateY(-.44px)}",
  );
  move(3, "16%,47%{transform:scale(.41)}33%,69%{transform:scale(1.11)}");
  for (const [x, t] of [
    [4.37, 6],
    [6.66, 16],
    [4.69, 40],
    [6.92, 54],
  ])
    dot(
      x,
      12.34,
      0.61,
      `${t}%{opacity:0}${t + 8}%{opacity:1}${t + 19}%{opacity:1;transform:translateY(-1.59px)}${t + 26}%,100%{opacity:0;transform:translateY(-2.13px) scale(.64)}`,
    );
}
{
  const a = score("dna-off", 2560, { separateStrokes: true });
  for (const i of [1, 2, 3, 4]) trace(a.move, i, 16 + 7 * (i - 1), 18, i > 2);
  drawSlash(a, 7, 54, 28);
}

{
  // The ears perk up at different times. Their roots stay on the crown.
  const { move } = family("dog", "heart", {
    drawing:
      '<path d="M7.18 13.76Q3.41 13.76 3.41 10.01V6.93Q3.41 2.04 7.55 2.04Q11.69 2.04 11.69 6.93V7.26"/><path d="M4.83 2.86Q2.01 3.56 1.52 7.62Q1.42 8.94 3.41 8.35"/><path d="M10.27 2.86Q13.09 3.56 13.63 6.1Q13.87 7.12 11.69 6.93"/><path d="M5.86 6.89v.41M9.13 6.89v.41"/><path d="M6.37 9.69h1.08l-.54 .52Z"/>',
  });
  move(
    2,
    "14%{transform:rotate(-4deg)}28%{transform:rotate(17deg) scale(.84)}43%{transform:rotate(1deg)}59%{transform:rotate(19deg) scale(.86)}78%{transform:none}",
    4.83,
    2.86,
  );
  move(
    3,
    "19%{transform:rotate(4deg)}36%{transform:rotate(-25deg) scale(.89)}51%{transform:none}68%{transform:rotate(-21deg) scale(.86)}",
    10.27,
    2.86,
  );
  move(
    4,
    "21%{transform:scaleY(.24)}31%{transform:none}51%{transform:translateX(-.46px)}69%{transform:translateX(.45px)}",
  );
  move(
    5,
    "16%{transform:translateY(-.32px) scale(.81)}34%{transform:translateY(.45px)}53%{transform:translateY(-.24px) scale(.87)}73%{transform:translateY(.39px)}",
  );
}
{
  const { move } = family("donut", "heart", {
    drawing:
      '<circle cx="7.36" cy="7.37" r="5.95"/><circle cx="7.36" cy="7.37" r="1.68"/><path d="M4.23 5.19l.56 -.58M8.31 3.71l.65 .18M10.83 6.19l.22 .77M3.85 8.95l.31 .62M6.44 10.86l.72 .19"/>',
  });
  move(
    3,
    "14%{transform:rotate(-18deg)}34%{transform:rotate(93deg)}53%{transform:rotate(137deg)}74%{transform:rotate(374deg)}100%{transform:rotate(360deg)}",
    7.36,
    7.37,
  );
  move(
    2,
    "14%{transform:scale(.69)}35%{transform:scale(1.16)}58%{transform:scale(.73)}75%{transform:scale(1.09)}",
  );
}
// The frame starts where the panel ends. Never draw the lintel across
// the moving door. The knob tracks the projected width of the leaf.
for (const open of [false, true]) {
  const poses = open
    ? [
        [0, 6.54, 1.59],
        [15, 5.68, 2.35],
        [34, 7.26, 1.19],
        [52, 5.81, 2.06],
        [72, 7.13, 1.33],
        [100, 6.54, 1.59],
      ]
    : [
        [0, 12.43, 2.83],
        [17, 8.36, 2],
        [34, 5.88, 1.35],
        [55, 7.04, 1.86],
        [71, 5.83, 1.27],
        [100, 12.43, 2.83],
      ];
  const leaf = (w, h) => [
    `M${w} 2.83H12.43V7.24`,
    `M2.26 2.83L${w} ${h}V${16 - h}L2.26 13.17Z`,
    `M${Math.min(6.81, w - 1.77)} 8.15v.19`,
  ];
  const { move } = family(open ? "door-open" : "door", open ? "check" : "check lock", {
    drawing: leaf(...poses[0].slice(1))
      .map((d) => `<path d="${d}"/>`)
      .join(""),
  });
  for (let i = 0; i < 3; i++)
    move(i + 1, poses.map(([t, w, h]) => `${t}%{d:path("${leaf(w, h)[i]}")}`).join(""));
}
