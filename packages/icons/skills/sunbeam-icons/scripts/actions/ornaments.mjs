import { score } from "./score.mjs";

{
  const { carry, ink } = score("chisel", 2250);
  // Two cuts along the bevel. The shaving appears only after impact.
  carry(
    "16%{transform:translate(2.02px,2.41px) rotate(-7deg) scale(.91)}28%{transform:translate(-1px,-1.02px) rotate(2deg)}37%{transform:translate(.42px,.41px)}53%{transform:translate(2.27px,1.88px) rotate(7deg) scale(.89)}64%{transform:translate(-.92px,-.87px) rotate(-2deg)}76%{transform:translate(.41px,.63px)}",
    12,
    12,
  );
  for (const [t, x, y] of [
    [27, 4, 10],
    [63, 10, 4],
  ]) {
    ink(
      `M${x} ${y}q${x === 4 ? -2 : 3} ${y === 4 ? -2 : 3} ${x === 4 ? -0.5 : 4} ${y === 4 ? -0.5 : 4}`,
      `${t}%{opacity:0;transform:scale(.14)}${t + 9}%{opacity:1;transform:none}${t + 23}%{opacity:0;transform:translate(${x === 4 ? -0.8 : 2}px,${y === 4 ? -0.8 : 2}px) scale(.74)}`,
      x,
      y,
      1.57,
    );
  }
}
{
  const { move, dot } = score("chocolate", 2440);
  // The bite grows from the top corner. Its two endpoints also
  // determine where the grid seams end.
  const poses = [
    [0, 10.05, 9.95, 5, 16.5],
    [20, 12, 9, 3, 18],
    [36, 10.05, 9.95, 5, 16.5],
    [55, 8.63, 12.56, 6.78, 13.51],
    [71, 8.63, 12.56, 6.78, 13.51],
    [88, 10.37, 9.86, 4.97, 16.61],
    [100, 10.05, 9.95, 5, 16.5],
  ];
  move(1, poses.map(([t, , , z]) => `${t}%{d:path("M12 21V${z}")}`).join(""));
  move(3, poses.map(([t, , , , x]) => `${t}%{d:path("M6 9H${x}")}`).join(""));
  move(
    4,
    poses
      .map(([t, x, y, z, u]) => {
        const deep = t === 55 || t === 71;
        const a = deep ? 12.83 : 14.037,
          b = deep ? 6.37 : 4.47;
        const c = deep ? 13.72 : 16.084,
          d = deep ? 8.07 : 6.857;
        // Split the outline exactly at the two grid endpoints.
        return `${t}%{d:path("M${x} 3Q${x + 0.17} ${z} 12 ${z}Q${(12 + a) / 2} ${z + 0.16} ${a} ${b}Q${a - 0.1} ${d - 0.36} ${c} ${d}Q${c - 0.69} ${(9 + d) / 2} ${u} 9Q${u + 0.14} ${y - 0.11} 18 ${y}V19a2 2 0 0 1 -2 2H8a2 2 0 0 1 -2 -2V5a2 2 0 0 1 2 -2Z")}`;
      })
      .join(""),
  );
  for (const t of [27, 49])
    dot(
      16,
      5,
      0.93,
      `${t}%{opacity:0;transform:scale(.41)}${t + 9}%{opacity:1;transform:translate(2.14px,-1.55px)}${t + 21}%{opacity:0;transform:translate(4.64px,2.43px) scale(.61)}`,
    );
}
{
  const { carry, move } = score("christmas-ball", 2970);
  // A damped pendulum pivots at the hook. The painted stripes
  // twist on the sphere, independently of the swinging string.
  carry(
    "12%{transform:rotate(-16deg)}29%{transform:rotate(15deg)}46%{transform:rotate(-10deg)}63%{transform:rotate(6.66deg)}79%{transform:rotate(-3.51deg)}91%{transform:rotate(1.18deg)}",
    12,
    3,
  );
  move(
    [3, 4],
    "17%{transform:rotate(19deg)}39%{transform:rotate(-21deg)}57%{transform:rotate(14deg)}73%{transform:rotate(-8deg)}89%{transform:rotate(3deg)}",
    12,
    13,
  );
}
{
  const { move, dot } = score("christmas-tree", 2610);
  const poses = [
    [0, 3, 7, 12, 17],
    [15, 6, 9.32, 13.12, 17],
    [32, 2.68, 6.12, 10.62, 16.21],
    [53, 2.23, 6.71, 11.75, 17.39],
    [74, 3.52, 7.93, 12.83, 17.72],
    [87, 2.61, 6.68, 11.48, 16.74],
    [100, 3, 7, 12, 17],
  ];
  move(
    1,
    poses
      .map(
        ([t, a, b, c, d]) =>
          `${t}%{d:path("M12 ${a}L16 ${b}L14 ${b + 1}L18 ${c}L15 ${c + 1}L19 ${d}H5L9 ${c + 1}L6 ${c}L10 ${b + 1}L8 ${b}Z")}`,
      )
      .join(""),
  );
  move(
    2,
    poses
      .map(
        ([t, , , , y]) =>
          `${t}%{d:path("M14 ${y}V20a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1V${y}")}`,
      )
      .join(""),
  );
  for (const [i, x, y] of [
    [0, 10.46, 13.46],
    [1, 13.32, 11.65],
    [2, 11.93, 7.74],
  ]) {
    const t = 21 + i * 13;
    dot(
      x,
      y,
      0.86,
      `${t}%{opacity:0;transform:scale(.12)}${t + 10}%{opacity:1;transform:scale(1.14)}${t + 19}%{transform:scale(.76)}${t + 27}%{opacity:1;transform:none}${t + 39}%{opacity:0;transform:scale(.18)}`,
    );
  }
}
