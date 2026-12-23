import { score } from "./score.mjs";

const round = (x) => +x.toFixed(3);
for (const name of ["sunrise", "sunset", "sun-horizon"]) {
  const dawn = name === "sunrise";
  const plain = name === "sun-horizon";
  const h = plain ? 17 : 18;
  const { move } = score(name, plain ? 2560 : 2290);
  // Intersect a circle with the horizon. Two short arcs can pass
  // through half visibility continuously without flipping a large-arc flag.
  const poses = (
    plain
      ? [
          [0, 0],
          [21, 3.69],
          [49, -2.74],
          [65, -2.42],
          [83, 0.68],
          [100, 0],
        ]
      : dawn
        ? [
            [0, 0],
            [18, 3.94],
            [28, 3.9],
            [54, -1.08],
            [69, -0.63],
            [84, 0.19],
            [100, 0],
          ]
        : [
            [0, 0],
            [18, -0.85],
            [46, 3.61],
            [58, 3.92],
            [74, 3.48],
            [100, 0],
          ]
  ).map(([t, y]) => {
    const w = Math.sqrt(4.1 ** 2 - y * y);
    return { t, y, w, light: Math.min(1, (4.1 - y) / 2.61) };
  });
  move(
    3,
    poses
      .map(
        ({ t, y, w }) =>
          `${t}%{d:path("M${round(12 - w)} ${h}A4.1 4.1 0 0 1 12 ${round(h + y - 4.1)}A4.1 4.1 0 0 1 ${round(12 + w)} ${h}")}`,
      )
      .join(""),
  );
  move(
    1,
    poses
      .map(
        ({ t, y, light }) =>
          `${t}%{transform:scale(${round(1 - Math.abs(y) * 0.082)},${round(1 - y * 0.14)});opacity:${round(light)}}`,
      )
      .join(""),
    12,
    h,
  );
  if (!plain) {
    const arrow = dawn
      ? [
          [0, 0, 1],
          [18, 4.77, 0.66],
          [39, 1.7, 0.84],
          [54, -0.51, 1],
          [71, 0.78, 0.86],
          [100, 0, 1],
        ]
      : [
          [0, 0, 1],
          [19, -0.57, 0.87],
          [44, 5.22, 0.76],
          [65, 5.26, 0.74],
          [84, 1.19, 0.93],
          [100, 0, 1],
        ];
    move(
      4,
      arrow
        .map(([t, y, k]) => `${t}%{transform:translateY(${y}px) scale(${k})}`)
        .join(""),
      12,
      6,
    );
  }
}
for (const dim of [true, false]) {
  const { move } = score(dim ? "sun-dim" : "sun-medium", 2350);
  // A traveling pulse of light. Preserve every ray's radial orientation.
  for (let i = 1; i <= 8; i++) {
    const a = (Math.PI * (i - 1)) / 4,
      t = 6 + (i - 1) * 7;
    const x = round(Math.cos(a) * -2),
      y = round(Math.sin(a) * -2);
    move(
      i,
      `${t - 3}%{transform:none}${t + 7}%{transform:translate(${x}px,${y}px);opacity:.16}${t + 21}%{transform:none;opacity:1}`,
    );
  }
  move(
    9,
    dim
      ? "21%{transform:scale(.61)}48%{transform:scale(.92)}76%{transform:scale(.67)}"
      : "18%{transform:scale(.87)}39%{transform:scale(.72)}81%{transform:scale(1.31)}",
    12,
    12,
  );
}
{
  const { move } = score("sun-moon", 2550);
  // Keep the outer arc. Swing the recessed part across the disk with
  // a cubic whose handles pass through the chord as the moon fills.
  const poses = [
    [0, 10.45, 11.36, 12.64, 13.55],
    [21, 11.86, 10.54, 13.46, 12.14],
    [44, 14.22, 7.31, 16.69, 9.78],
    [62, 14.22, 7.31, 16.69, 9.78],
    [84, 10.99, 10.87, 13.13, 13.01],
    [100, 10.45, 11.36, 12.64, 13.55],
  ];
  move(
    2,
    poses
      .map(
        ([t, x, y, u, v]) =>
          `${t}%{d:path("M11.271 7.813A4.25 4.25 0 1 0 16.187 12.729C${u} ${v} ${x} ${y} 11.271 7.813Z")}`,
      )
      .join(""),
  );
  move(
    1,
    "18%{transform:rotate(-15deg) scale(.8);opacity:.47}51%{transform:rotate(46deg);opacity:1}77%{transform:rotate(81deg) scale(.91)}100%{transform:rotate(90deg)}",
    12,
    12,
  );
}
{
  const { move, dot } = score("sundial", 2610);
  // A short shadow at noon, longer at either end of the day.
  const poses = [
    [0, 12, 11],
    [18, 4.03, 11.07],
    [38, 5.45, 11.61],
    [52, 8, 11.73],
    [67, 10.59, 11.45],
    [84, 12.21, 10.48],
    [100, 12, 11],
  ];
  move(3, poses.map(([t, x, y]) => `${t}%{d:path("M8 10L${x} ${y}")}`).join(""));
  dot(
    12.3,
    3.21,
    0.98,
    "10%{opacity:0;transform:translate(1.5px,1px)}18%{opacity:1;transform:none}45%{opacity:0;transform:translate(-2.74px,-1px)}59%{opacity:0;transform:translate(-6px,-1px)}76%{opacity:1;transform:translate(-8.92px,.2px)}89%{opacity:0;transform:translate(-9.96px,1px)}",
  );
}
{
  const { move } = score("sunflower", 2360);
  move(
    2,
    "16%{transform:scale(.71) rotate(-11deg)}41%{transform:scale(1.04) rotate(29deg)}63%{transform:scale(.88) rotate(46deg)}84%{transform:rotate(75deg)}100%{transform:rotate(72deg)}",
    12,
    12,
  );
  move(
    1,
    "11%{transform:scale(.61)}37%{transform:scale(1.07)}57%{transform:scale(.63)}77%{transform:scale(1.11)}",
    12,
    12,
  );
}
{
  const { carry, ink } = score("surfboard", 2390);
  carry(
    "18%{transform:translate(-3px,2.14px) rotate(12deg) scale(.61)}42%{transform:translate(-.81px,-2.78px) rotate(-24deg) scale(.6)}61%{transform:translate(3.11px,-.44px) rotate(24deg) scale(.57)}79%{transform:translate(1.07px,2px) rotate(9deg) scale(.69)}",
    12,
    12,
  );
  ink(
    "M4 20.24q2 -2.35 4 0t4 0t4 0t4 0",
    "14%{opacity:0;transform:translate(2px,1px)}35%{opacity:1;transform:translate(.64px,-1.21px)}59%{opacity:1;transform:translate(-.64px,0)}81%{opacity:0;transform:translate(-2px,1px)}",
    12,
    20,
    1.51,
  );
}
{
  const { move, carry } = score("sushi", 2240);
  carry(
    "21%{transform:translate(-2.21px,0) rotate(-32deg) scale(.71)}61%{transform:translate(2.61px,0) rotate(111deg) scale(.66)}81%{transform:translate(.61px,0) rotate(91deg) scale(.81)}100%{transform:rotate(90deg)}",
    12,
    12,
  );
  // Reset the filling before the outside finishes its quarter turn.
  move(
    [2, 3],
    "22%{transform:rotate(14deg)}63%{transform:rotate(-73deg)}100%{transform:rotate(-90deg)}",
    12,
    12,
  );
}
{
  const { move, mask } = score("swatch-book", 2380);
  // Full leaves share the pivot. The middle leaf occludes the rear,
  // including the interval when they nest behind the closed cover.
  move(
    2,
    "18%{transform:rotate(-42deg)}36%{transform:rotate(-88deg)}48%{transform:rotate(-82deg)}72%{transform:rotate(3deg)}85%{transform:rotate(-6deg)}",
    7,
    17,
  );
  move(
    3,
    "13%{transform:rotate(-18deg)}29%,42%{transform:rotate(-44deg)}66%{transform:rotate(3deg)}79%{transform:rotate(-7deg)}",
    7,
    17,
  );
  mask("middle", 3);
}
{
  const { move } = score("switch-camera", 2210);
  move(
    [2, 3],
    "13%{transform:rotate(-7deg) scale(.9)}45%{transform:rotate(91deg) scale(.72)}74%{transform:rotate(186deg) scale(.9)}100%{transform:rotate(180deg)}",
    12,
    12,
  );
  move(
    1,
    "23%{transform:scale(1.38)}49%{transform:scale(.12)}72%{transform:scale(1.17)}",
    12,
    12,
  );
}
{
  const { move } = score("sync", 2190);
  move(
    [1, 2],
    "12%{transform:rotate(-9deg)}56%{transform:rotate(292deg)}79%{transform:rotate(368deg)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
  move(
    [3, 4],
    "12%{transform:rotate(-12deg)}56%{transform:rotate(284deg)}79%{transform:rotate(366deg)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
}
{
  const { move, dot } = score("syringe", 2370, { separateStrokes: true });
  const poses = [
    [0, 0],
    [22, -0.59],
    [44, 2.39],
    [61, 2.39],
    [78, 1.22],
    [100, 0],
  ];
  move(
    6,
    poses
      .map(([t, q]) => `${t}%{d:path("M15.452 8.548L${19.836 - q} ${4.164 + q}")}`)
      .join(""),
  );
  move(7, poses.map(([t, q]) => `${t}%{transform:translate(${-q}px,${q}px)}`).join(""));
  dot(
    2.3,
    21.7,
    1.14,
    "27%{opacity:0;transform:scale(.08)}47%{opacity:1;transform:scale(1.23)}65%{opacity:0;transform:scale(.51)}",
  );
}
