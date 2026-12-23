import { score } from "./score.mjs";
{
  const { move } = score("dimensions", 2450);
  // Animate the two measurements from the same width and height
  // as the rounded rectangle. The arrow tips mark its actual edges.
  const stops = [
    [0, 14, 10],
    [18, 10.5, 10],
    [34, 13.65, 10],
    [52, 13, 13.47],
    [71, 12.14, 9.61],
    [86, 14.1, 10.27],
    [100, 14, 10],
  ];
  const frames = (fn) =>
    stops.map(([t, x, y]) => `${t}%{d:path("${fn(x, y)}")}`).join("");
  move(
    1,
    frames((x) => `M3 5H${x}`),
  );
  move(
    2,
    frames((x) => `M${x - 2} 7l2 -2l-2 -2`),
  );
  move(
    4,
    frames((x, y) => `M19 ${y}V21`),
  );
  move(
    6,
    frames((x, y) => `M21 ${y + 2}l-2 -2l-2 2`),
  );
  move(
    7,
    frames((x, y) => `M3 ${y + 2}q0 -2 2 -2H${x - 2}q2 0 2 2V19q0 2 -2 2H5q-2 0 -2 -2Z`),
  );
}
for (const horizontal of [true, false]) {
  const { move, ink } = score(horizontal ? "direction-horizontal" : "direction", 2120);
  for (const s of [-1, 1]) {
    const t = s > 0 ? 4 : 0;
    move(
      s > 0 ? 2 : 1,
      `${t + 14}%{transform:translate${horizontal ? "X" : "Y"}(${-s * 1.1}px)}${t + 32}%{transform:translate${horizontal ? "X" : "Y"}(${s * 3.98}px)}${t + 46}%{transform:translate${horizontal ? "X" : "Y"}(${s * 2.55}px)}${t + 63}%{transform:translate${horizontal ? "X" : "Y"}(${s * 4.03}px)}${t + 80}%{transform:translate${horizontal ? "X" : "Y"}(${-s * 0.41}px)}`,
    );
  }
  ink(
    horizontal ? "M8 12H16" : "M12 8V16",
    "23%{opacity:0;transform:scale(.26)}36%,62%{opacity:1;transform:none}75%{opacity:0;transform:scale(.26)}",
    12,
    12,
    1.69,
  );
}
{
  const { move } = score("direction-arrows", 2340);
  for (const [j, x, y] of [
    [0, -1, 0],
    [1, 0, -1],
    [2, 1, 0],
    [3, 0, 1],
  ]) {
    const t = 6 + j * 14;
    move(
      j + 2,
      `${t}%{transform:translate(${-x}px,${-y}px)}${t + 13}%{transform:translate(${0.47 * x}px,${0.47 * y}px) scale(1.45)}${t + 26}%{transform:none}${t + 36}%{transform:translate(${-0.8 * x}px,${-0.8 * y}px)}`,
      12 + x * 5,
      12 + y * 5,
    );
  }
}
{
  const { move } = score("direction-sign", 2520);
  move(
    [2, 3],
    "13%{transform:rotate(-12deg) scale(.82)}32%,42%{transform:rotate(90deg)}58%,67%{transform:rotate(183deg)}78%{transform:rotate(272deg) scale(.91)}92%{transform:rotate(364deg)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
}
{
  const { move, ink } = score("disc-golf", 2340);
  ink(
    "M2 11H7",
    "5%{opacity:0;transform:rotate(-12deg)}14%{opacity:1;transform:rotate(-12deg)}32%{opacity:1;transform:translate(7.5px,-2px) rotate(11deg)}49%{opacity:1;transform:translate(8.43px,4px) rotate(-6deg)}61%{opacity:0;transform:translate(7.5px,5px)}",
    4.5,
    11,
    1.78,
  );
  // Let the four chains move under the fixed bar, with both ends
  // pinned to their mounting points.
  const poses = [
    [0, 0],
    [19, 0],
    [34, 3.42],
    [49, -2.45],
    [61, 1.69],
    [74, -0.83],
    [100, 0],
  ];
  const chains = [
    [6, 6.32, 11.744, 8.74, 14.246],
    [18, 17.68, 11.744, 15.26, 14.246],
    [10, 10, 9.915, 10.552, 11.997],
    [14, 14, 9.915, 13.448, 11.997],
  ];
  for (const [i, [x, a, b, c, d]] of chains.entries()) {
    move(
      i + 2,
      poses
        .map(([t, dx]) => `${t}%{d:path("M${x} 5C${a + dx} ${b} ${c + dx} ${d} 12 15")}`)
        .join(""),
    );
  }
  move(
    8,
    "43%{transform:none}54%{transform:translateY(1.12px) scaleX(1.21)}73%{transform:none}",
    12,
    17,
  );
}
{
  const { move } = score("discount", 2390);
  move(
    1,
    "15%{transform:rotate(21deg) scale(.81)}39%{transform:rotate(123deg) scale(1.37)}56%{transform:rotate(187deg)}78%{transform:rotate(175deg)}100%{transform:rotate(180deg)}",
    12,
    12,
  );
  for (const i of [2, 3])
    move(
      i,
      "15%{transform:rotate(21deg) scale(1.26)}39%{transform:rotate(123deg) scale(.93)}56%{transform:rotate(187deg) scale(1.34)}78%{transform:rotate(175deg)}100%{transform:rotate(180deg)}",
      12,
      12,
    );
}
{
  const { carry, move } = score("dragon", 2510);
  carry(
    "16%{transform:translateY(.84px) scale(.93)}39%{transform:translateY(-1.41px) scale(.88)}57%{transform:translateY(.74px) scale(.95)}75%{transform:translateY(-1.24px) scale(.91)}",
    12,
    12,
  );
  const wing = [
    [0, 5, 5.548, 3, 11.548, 6.5, 9.575, 7, 12.548],
    [16, 4, 10, 2, 16, 5.4, 13.8, 7, 15.31],
    [37, 4, 3.25, 1.6, 7, 5, 6.3, 5.36, 9.62],
    [55, 3.41, 11, 2.46, 15.46, 5.92, 13.53, 6.82, 15.41],
    [73, 4.28, 3.58, 2, 7.84, 5.31, 6.66, 6.19, 9.13],
    [100, 5, 5.548, 3, 11.548, 6.5, 9.575, 7, 12.548],
  ];
  move(
    1,
    wing
      .map(([t, ...p]) => `${t}%{d:path("M10.706 8.849L${p.join(" ")}L10.555 11.163")}`)
      .join(""),
  );
}
{
  const { move, ink } = score("drawbar-trailer", 2350);
  // A road bump acts on the two axles at different times. The
  // trailer, connecting bar and hitch follow the axle line.
  const stops = [
    [0, 0, 0],
    [12, -1, 0],
    [28, 0.27, -11],
    [42, 0.2, 0],
    [55, 0.24, 11],
    [69, 0.53, 0],
    [82, 0, -3],
    [100, 0, 0],
  ];
  move(
    [1, 2, 3, 4, 5],
    stops
      .map(
        ([t, x, a]) =>
          `${t}%{transform:translate(${x}px,${-Math.abs(a) / 9}px) rotate(${a}deg) scale(${1 - Math.abs(a) / 105})}`,
      )
      .join(""),
    10,
    17,
  );
  ink(
    "M3 21.74H18",
    "7%{opacity:0;transform:translateX(3px) scaleX(.43)}22%,59%{opacity:1;transform:none}79%{opacity:0;transform:translateX(-2px) scaleX(.46)}",
    10,
    21,
    1.34,
  );
}
{
  const { carry, ink } = score("drone", 2500);
  carry(
    "16%{transform:translateY(1.29px) scale(.87)}42%{transform:translate(-1.12px,-1.74px) rotate(-8deg) scale(.87)}63%{transform:translate(1.42px,-1.28px) rotate(8deg) scale(.88)}82%{transform:translateY(.72px) scale(.91)}",
    12,
    12,
    { includeExtras: true },
  );
  // Each propeller rotates inside its guard in the aircraft frame.
  // Neighbouring motors spin in opposite directions.
  for (const x of [6.5, 17.5])
    for (const y of [6.5, 17.5]) {
      const s = x === y ? 1 : -1;
      const path = `M${x - 1.64} ${y}h3.28`;
      ink(
        path,
        `6%{opacity:0}15%{opacity:1;transform:rotate(${s * 81}deg)}34%{transform:rotate(${s * 314}deg);animation-timing-function:linear}66%{transform:rotate(${s * 877}deg)}79%{opacity:1;transform:rotate(${s * 1034}deg)}92%{opacity:0;transform:rotate(${s * 1080}deg)}`,
        x,
        y,
        1.46,
      );
    }
}
{
  const { move, ink } = score("drop-circle", 2320);
  move(
    1,
    "13%{transform:translateY(-2.31px) scale(.87)}26%{transform:translateY(1.29px) scale(.88,1.13)}35%{transform:translateY(4.34px) scale(1.46,.35);opacity:1}47%,54%{opacity:0;transform:translateY(4px) scale(1.47,.1)}58%{opacity:0;transform:translateY(-3px) scale(.47)}77%{opacity:1;transform:scale(1.11)}",
    12,
    12,
  );
  ink(
    "M7 15Q9 16 12 15Q15 14 17 15M7 12Q9 13 12 12Q15 11 17 12M10 9L9 8M14 9L15 8",
    "34%{opacity:0;transform:scale(.33)}45%{opacity:1;transform:none}61%{opacity:0;transform:translateY(-1px) scale(1.08)}",
    12,
    15,
    1.47,
  );
}
