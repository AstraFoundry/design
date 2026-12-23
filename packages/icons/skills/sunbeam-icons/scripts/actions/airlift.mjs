import { score } from "./score.mjs";

{
  const { move } = score("aerial-lift", 2630);
  // Hanger at (12,4) travels along y=5.5-x/8. Rotate the entire
  // cabin there, so the suspension point remains on the cable.
  const track = [
    [0, 0, 0],
    [12, -1.5, 4],
    [33, 3.2, 6],
    [45, 3.3, -4],
    [56, 2.5, 1],
    [73, -2.8, -7],
    [85, -2.6, 4],
    [94, 0, -2],
    [100, 0, 0],
  ];
  move(
    [2, 3, 4],
    track
      .map(
        ([t, x, a]) => `${t}%{transform:translate(${x}px,${-x / 8}px) rotate(${a}deg)}`,
      )
      .join(""),
    12,
    4,
  );
}
{
  const { carry, move } = score("air-balloon", 2570);
  // The envelope floats up in two thermals, then the panels turn
  // inside the outline. The band and basket keep their contact points.
  carry(
    "16%{transform:translate(-.8px,1.38px) scale(.88) rotate(-6deg)}38%{transform:translate(1.35px,-2.75px) scale(.72) rotate(7deg)}52%{transform:translate(2px,-2.36px) scale(.75) rotate(4deg)}72%{transform:translate(-.64px,-1.57px) scale(.81) rotate(-7deg)}89%{transform:translate(-.37px,.42px) scale(.94)}",
    12,
    12,
  );
  for (const i of [0, 1]) {
    const x = i ? 14 : 10;
    const panel = i ? [1.469, 1.19] : [-1.69, -0.924];
    move(
      4 + i,
      [
        [0, 0],
        [16, -1],
        [37, 2.4],
        [49, 1.94],
        [73, -2.1],
        [89, 0.6],
        [100, 0],
      ]
        .map(
          ([t, k]) =>
            `${t}%{d:path("M${x + k} 14C${+(x + panel[0] + k * 1.64).toFixed(3)} ${i ? 10.133 : 9.288} ${+(x + panel[1] + k).toFixed(3)} ${i ? 6.265 : 5.803} ${x} 2.398")}`,
        )
        .join(""),
    );
  }
}
{
  const { move, ink } = score("air-traffic-control", 2220);
  move(
    1,
    "14%{transform:scaleX(.61)}25%,61%{transform:scaleX(1.53)}74%{transform:scaleX(.83)}",
    12,
    3,
  );
  for (const x of [1, -1]) {
    for (let i = 0; i < 2; i++) {
      const t = 10 + i * 31;
      ink(
        `M${12 + x * 4.8} 1.5Q${12 + x * 5.85} 3 ${12 + x * 4.8} 4.5`,
        `${t}%{opacity:0;transform:translateX(${-x * 1.5}px) scale(.65)}${t + 11}%{opacity:1}${t + 25}%{opacity:.89;transform:translateX(${x * 2.5}px)}${t + 38}%{opacity:0;transform:translateX(${x * 4.3}px) scale(1.25)}`,
        12 + x * 4.8,
        3,
        1.54,
      );
    }
  }
}
{
  const { move, carry } = score("alien", 2420);
  carry(
    "23%{transform:rotate(-9deg)}52%{transform:rotate(8deg)}71%{transform:rotate(7deg) translateY(-.5px)}89%{transform:rotate(-2deg)}",
    12,
    16,
  );
  for (const i of [0, 1]) {
    const base = i ? 15 : 9;
    const sign = i ? -1 : 1;
    const poses = [
      [0, 0, 1],
      [18, -1.2, 1],
      [28, -1.2, 0.1],
      [35, -1.2, 1],
      [53, 1.15, 1],
      [64, 1.15, i ? 0.95 : 0],
      [73, 0.81, i ? 0.86 : 0.02],
      [82, 0, 1.17],
      [100, 0, 1],
    ];
    move(
      3 + i,
      poses
        .map(
          ([t, dx, k]) =>
            `${t}%{d:path("M${base + dx - sign} ${12 - k}L${base + dx + sign} ${12 + k}")}`,
        )
        .join(""),
    );
  }
  move(
    1,
    '0%,100%{d:path("M11 17Q12 17.42 13 17")}27%{d:path("M11 16.7Q12 15.9 13 16.7")}61%,73%{d:path("M10 16Q12 18.7 14 16")}',
  );
}
