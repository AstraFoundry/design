import { score } from "./score.mjs";
{
  const { move, carry } = score("stacking-rings", 2330);
  // Separate the three rings, then drop them in order. Compress the one
  // beneath on impact and keep the top cap attached to the last ring.
  carry("17%,66%{transform:translateY(1.37px) scale(.72)}", 8, 8);
  move(
    1,
    "16%{transform:scaleY(.83)}28%{transform:none}39%,65%{transform:scaleY(.71)}54%,77%{transform:none}",
    8,
    14,
  );
  move(
    2,
    "17%,24%{transform:translateY(-2px)}39%,65%{transform:translateY(1.16px) scaleY(.87)}54%,77%{transform:none}",
    8,
    10,
  );
  move(
    [3, 4],
    "17%,47%{transform:translateY(-4.61px)}65%{transform:translateY(1.61px) scaleY(.87)}77%{transform:none}88%{transform:translateY(-.55px)}",
    8,
    6.5,
  );
}
{
  const { move, dot } = score("stadium", 2470, { separateStrokes: true });
  // Follow the inner oval. The turn at the far side is foreshortened.
  const lap = Array.from({ length: 33 }, (_, i) => {
    const a = (i * Math.PI) / 16;
    const t = 10 + 2.5 * i;
    const x = +(3.53 * Math.sin(a)).toFixed(3);
    const y = +(-0.74 * Math.cos(a)).toFixed(3);
    return `${t}%{transform:translate(${x}px,${y}px) scale(${0.83 + y * 0.15});opacity:${i === 0 || i === 32 ? 0 : 1};animation-timing-function:linear}`;
  });
  dot(8, 6, 0.85, lap.join(""));
  move(3, "12%,65%{transform:rotate(-29deg)}29%,79%{transform:rotate(21deg)}", 8, 3.5);
}
{
  const { move, mask } = score("stamp", 2220);
  // The imprint begins at contact. The stamp lifts off before its
  // left and right edges finish developing.
  const beats = [
    [0, 0],
    [17, -0.69],
    [34, 3.48],
    [42, 3.48],
    [54, -0.28],
    [70, 0.51],
    [100, 0],
  ];
  move([2, 3], beats.map(([t, y]) => `${t}%{transform:translateY(${y}px)}`).join(""));
  mask("pad", 3);
  move(
    1,
    "15%,32%{opacity:0;transform:scaleX(.15)}43%{opacity:1;transform:scaleX(.59)}59%{transform:scaleX(1.12)}78%{transform:none}",
    12,
    22,
  );
}
{
  const { move } = score("standing-desk", 2240, { separateStrokes: true });
  const stops = [
    [0, 0],
    [14, 0.69],
    [39, 4.7],
    [59, 4.7],
    [86, -0.27],
    [100, 0],
  ];
  move([1, 6], stops.map(([t, y]) => `${t}%{transform:translateY(${y}px)}`).join(""));
  for (const x of [4, 12])
    move(
      x === 4 ? 2 : 3,
      stops.map(([t, y]) => `${t}%{d:path("M${x} ${6 + y}V14")}`).join(""),
    );
}
{
  const { move, ink } = score("stapler", 1960);
  // Rotate the jaw down to the base with a fixed hinge at the back.
  move(
    1,
    [
      [0, 0],
      [16, -0.92],
      [35, 5.19],
      [42, 5.19],
      [58, -0.82],
      [73, 0.91],
      [100, 0],
    ]
      .map(
        ([t, y]) =>
          `${t}%{d:path("M2 13H14L12 5L3 ${3 + 0.9 * y}Q2 ${3 + y} 2 ${5 + y}V${7 + y}L11 ${9 + 0.1 * y}L12 13Z")}`,
      )
      .join(""),
  );
  ink(
    "M2.37 14.91H6.16",
    "37%{opacity:0;transform:scaleX(.13)}58%{opacity:1;transform:none}80%{opacity:0;transform:translateX(4px)}",
    4,
    14.91,
    0.82,
  );
}
