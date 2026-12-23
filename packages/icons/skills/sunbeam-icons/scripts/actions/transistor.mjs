import { score } from "./score.mjs";
const r = (x) => +x.toFixed(3);
{
  const { move } = score("circuit-source-ac", 2440);
  // Alternate polarity. Both zero crossings stay inside the source.
  const frames = Array.from({ length: 17 }, (_, i) => {
    const theta = (i * Math.PI) / 4;
    const d = Array.from(
      { length: 17 },
      (_, j) =>
        `${j ? "L" : "M"}${r(7.66 + 0.5425 * j)} ${r(12 - 2.42 * Math.sin((Math.PI * j) / 8 - theta))}`,
    ).join("");
    return `${10 + i * 5}%{d:path("${d}");animation-timing-function:linear}`;
  });
  const wave = "M9 12C9.6 9.6 11.4 9.6 12 12S14.4 14.4 15 12";
  move(
    4,
    `0%,7%,93%,100%{d:path("${wave}")}7%,10%,90%,93%{opacity:0}0%,16%,84%,100%{opacity:1}${frames.join("")}`,
  );
}
{
  const { move, dot } = score("circuit-source-current", 2140);
  move(
    [4, 5],
    "12%{transform:translateX(-1.31px) scale(.76)}26%{transform:translateX(1.06px) scale(.88)}38%{transform:none}53%{transform:translateX(-1.37px) scale(.72)}67%{transform:translateX(1.1px) scale(.86)}82%{transform:none}",
    12,
    12,
  );
  for (const t of [21, 62])
    dot(
      19,
      12,
      1.9,
      `${t}%{opacity:0;transform:scale(.52)}${t + 7}%{opacity:1;transform:none}${t + 21}%{opacity:1;transform:translateX(2.27px)}${t + 27}%{opacity:0;transform:translateX(3px) scale(.43)}`,
    );
}
{
  const { move, ink } = score("circuit-source-dc", 2320);
  move(
    [4, 5],
    "16%{transform:translateY(1.16px) scale(.83)}35%,67%{transform:translateY(-.21px) scale(1.21)}81%{transform:translateY(.6px) scale(.92)}",
    12,
    9.5,
  );
  move(
    6,
    "16%{transform:translateY(-1.16px) scaleX(.72)}35%,67%{transform:translateY(.71px) scaleX(1.58)}81%{transform:none}",
    12,
    15,
  );
  ink(
    "M8.6 12.49H15.4",
    "21%{opacity:0;transform:scaleX(.22)}37%,64%{opacity:1;transform:none}79%{opacity:0;transform:scaleX(.19)}",
    12,
    12.49,
    1.51,
  );
}
for (const npn of [true, false]) {
  const { move, dot } = score("circuit-transistor-" + (npn ? "npn" : "pnp"), 2480);
  dot(
    3,
    12,
    1.88,
    "4%{opacity:0}11%{opacity:1;transform:none}26%{opacity:1;transform:translateX(8px)}32%{opacity:0;transform:translateX(8px)}",
  );
  move(
    2,
    "12%{transform:scaleY(.71)}29%,65%{transform:scaleY(1.36)}81%{transform:scaleY(.82)}",
    11,
    12,
  );
  const points = [
    [19, 3],
    [19, 4],
    [11, 8],
    [11, 16],
    [19, 20],
    [19, 21],
  ];
  if (!npn) points.reverse();
  dot(
    19,
    points[0][1],
    1.99,
    points
      .map(
        ([x, y], i) =>
          `${[26, 30, 44, 57, 71, 75][i]}%{opacity:1;transform:translate(${x - 19}px,${y - points[0][1]}px);animation-timing-function:linear}`,
      )
      .join("") + "19%,82%{opacity:0}",
  );
  move(
    5,
    npn
      ? "27%{transform:translate(-2px,-1px)}46%{transform:none}55%{transform:translate(-3px,-1.5px)}71%{transform:none}"
      : "26%{transform:translate(3px,1.5px)}43%{transform:none}61%{transform:translate(2px,1px)}76%{transform:none}",
  );
}
{
  const { move } = score("circuit-transformer", 2490);
  // Windings face one another. Keep a clearance on both sides of
  // the magnetic core as the oscillation couples into the secondary.
  for (const side of [1, -1]) {
    const stops = [
      [0, 0],
      [14, 0.95],
      [28, -0.61],
      [43, 1],
      [57, -0.52],
      [71, 0.85],
      [88, 0],
    ];
    move(
      side === 1 ? 1 : 2,
      stops
        .map(([t, k]) => {
          const x = 12 - side * 6;
          const d = Array.from(
            { length: 4 },
            (_, i) =>
              `A${r(2 + k * (i % 2 ? 1.24 : 1.06))} 2 0 0 ${side === 1 ? 1 : 0} ${x} ${8 + 4 * i}`,
          ).join("");
          return `${t + (side === 1 ? 0 : 8)}%{d:path("M${12 - side * 10} 4H${x}${d}H${12 - side * 10}")}`;
        })
        .join(""),
    );
  }
  move(
    3,
    "13%{transform:scaleY(.62)}29%{transform:scaleY(1.29)}43%{transform:scaleY(.69)}57%{transform:scaleY(1.25)}71%{transform:scaleY(.72)}",
    12,
    12,
  );
}
for (const two of [false, true]) {
  const { move, dot } = score(two ? "circuit-triac" : "circuit-thyristor", 2360);
  const x = two ? 19 : 20,
    y = two ? 20 : 21;
  dot(
    x,
    y,
    1.79,
    `4%{opacity:0}10%{opacity:1;transform:none}16%{opacity:1;transform:translateY(-${y - x + 1}px)}25%{opacity:1;transform:translate(${16 - x}px,${15 - y}px)}31%{opacity:0;transform:translate(${16 - x}px,${13 - y}px)}`,
  );
  if (two) {
    move(
      5,
      "16%{transform:none}31%,46%{transform:scaleY(.72)}61%{transform:none}",
      12,
      6.5,
    );
    move(
      6,
      "41%{transform:none}55%,70%{transform:scaleY(.72)}84%{transform:none}",
      12,
      13.5,
    );
    for (const j of [0, 1]) {
      const t = 20 + j * 26;
      dot(
        j ? 20 : 4,
        10,
        1.94,
        `${t}%{opacity:0}${t + 5}%{opacity:1;transform:none}${t + 12}%{opacity:1;transform:translate(${j ? -6 : 6}px,${j ? 3.5 : -3.5}px)}${t + 24}%{opacity:1;transform:translateX(${j ? -16 : 16}px)}${t + 29}%{opacity:0;transform:translateX(${j ? -17 : 17}px)}`,
      );
    }
  } else {
    move(
      3,
      "19%{transform:scaleY(.64)}34%,68%{transform:scaleY(1.53)}82%{transform:scaleY(.89)}",
      8,
      10,
    );
    for (const t of [25, 49])
      dot(
        3,
        10,
        1.88,
        `${t}%{opacity:0}${t + 6}%{opacity:1;transform:none}${t + 26}%{opacity:1;transform:translateX(18px)}${t + 31}%{opacity:0;transform:translateX(18px)}`,
      );
  }
}
