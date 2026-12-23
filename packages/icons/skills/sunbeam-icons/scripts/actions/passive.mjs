import { score } from "./score.mjs";
const r = (x) => +x.toFixed(3);
{
  // Wind the two loops around their shared axis. Their interruptions
  // are part of the weave and must cross the other loop in register.
  const { carry } = score("circles-relation", 2290);
  carry(
    "15%{transform:rotate(-19deg) scale(.91)}41%{transform:rotate(97deg) scale(1.07)}61%{transform:rotate(197deg) scale(.96)}81%{transform:rotate(354deg)}89%{transform:rotate(366deg)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
}
{
  const { move, dot } = score("circuit-battery", 2390);
  // Fill four plates in succession, from the input to the output.
  for (let i = 0; i < 4; i++) {
    const t = 6 + i * 9;
    move(
      6 - i,
      `${t}%{transform:scaleY(.46)}${t + 15}%{transform:scaleY(${i % 2 ? 1.29 : 1.98})}${t + 26}%,${t + 41}%{transform:scaleY(${i % 2 ? 1.14 : 1.58})}${t + 53}%{transform:none}`,
      6 + 4 * i,
      12,
    );
  }
  dot(
    18,
    12,
    1.91,
    "43%{opacity:0}51%{opacity:1;transform:none}65%{opacity:1;transform:translateX(3px)}72%{opacity:0;transform:translateX(4px) scale(.5)}",
  );
}
// Animate plate spacing and wire length in the same coordinates.
// The outside connection stays fixed even at maximum separation.
for (const kind of ["capacitor", "capacitor-polarized", "capacitor-variable", "cell"]) {
  const { move, ink } = score("circuit-" + kind, kind === "cell" ? 2240 : 2530);
  const cell = kind === "cell",
    variable = kind.endsWith("variable"),
    polar = kind.endsWith("polarized");
  const stops = cell
    ? [
        [0, 2, 1],
        [18, 3.78, 0.72],
        [32, 1.91, 1.24],
        [51, 2, 1],
        [63, 3.21, 0.81],
        [76, 1.84, 1.13],
        [100, 2, 1],
      ]
    : variable
      ? [
          [0, 2, 1],
          [22, 3.91, 0.84],
          [48, 1.75, 1.49],
          [68, 3.44, 0.93],
          [83, 1.88, 1.11],
          [100, 2, 1],
        ]
      : [
          [0, 2, 1],
          [21, 3.72, 0.79],
          [36, 1.8, 1.54],
          [49, 2, 1.39],
          [62, 3.57, 0.88],
          [76, 1.85, 1.29],
          [100, 2, 1],
        ];
  for (const s of [-1, 1]) {
    const left = s < 0,
      i = left ? 1 : 2;
    const x = (d) => r(12 + s * d);
    move(
      cell || variable ? i : 3 - i,
      stops.map(([t, d]) => `${t}%{d:path("M${left ? 2 : 22} 12H${x(d)}")}`).join(""),
    );
    const h = cell ? (left ? 7 : 3) : 5;
    move(
      i + 2,
      stops
        .map(([t, d, k]) => `${t}%{d:path("M${x(d)} ${r(12 - k * h)}V${r(12 + k * h)}")}`)
        .join(""),
    );
  }
  if (variable)
    move(
      [5, 6],
      "22%{transform:rotate(-17deg)}48%{transform:rotate(16deg)}68%{transform:rotate(-13deg)}83%{transform:rotate(7deg)}",
      12,
      12,
    );
  if (polar)
    move(
      [5, 6],
      "18%{transform:rotate(-14deg) scale(.82)}36%{transform:rotate(0deg) scale(1.4)}62%{transform:rotate(-9deg) scale(.78)}76%{transform:rotate(0deg) scale(1.29)}",
      19,
      5,
    );
  if (cell)
    ink(
      "M2.13 6H5.13M3.63 4.5V7.5M18.87 6H21.87",
      "10%{opacity:0;transform:translateY(2px)}28%,57%{opacity:1;transform:none}80%{opacity:0;transform:translateY(-1px)}",
      12,
      6,
      1.61,
    );
}
{
  const { move } = score("circuit-crystal", 2250);
  // Quartz shears between the two stationary electrodes.
  const poses = [0, -0.58, 1, -1, 1, -1, 0.94, -0.86, 0.64, -0.4, 0.17, 0];
  move(
    5,
    poses
      .map(
        (k, i) =>
          `${i * 8}%{transform:translateX(${r(0.59 * k)}px) skewX(${r(5.1 * k)}deg) scaleY(${r(1 + 0.34 * Math.abs(k))})}`,
      )
      .join(""),
    12,
    12,
  );
  for (const s of [-1, 1])
    move(
      s < 0 ? 3 : 4,
      poses.map((k, i) => `${i * 8}%{transform:scaleY(${r(1 + 0.26 * k * s)})}`).join(""),
      12 + 6 * s,
      12,
    );
}
for (const core of [false, true]) {
  const { move } = score("circuit-inductor" + (core ? "-core" : ""), 2480);
  const heights = [
    [0, 0, 0, 0],
    [14, 1, 0.16, 0],
    [25, 0.26, 1, 0.16],
    [36, 0, 0.26, 1],
    [48, 0, 0, 0.16],
    [59, 0, 0.15, 0.82],
    [70, 0.16, 0.82, 0.18],
    [81, 0.77, 0.18, 0],
    [100, 0, 0, 0],
  ];
  move(
    1,
    heights
      .map(([t, a, b, c]) => {
        const h = core ? 2.14 : 4.35;
        return `${t}%{d:path("M2 14H5V12A2 ${r(2 + h * a)} 0 0 1 9 12V14V12.5A2.5 ${r(2.5 + h * b)} 0 0 1 14 12.5V14V12.5A2.5 ${r(2.5 + h * c)} 0 0 1 19 12.5V14H22")}`;
      })
      .join(""),
  );
  if (core)
    move(
      2,
      "14%{transform:translateY(-2.1px) scaleX(.88)}36%{transform:translateY(-2.1px) scaleX(1.26)}48%{transform:none}59%{transform:translateY(-1.9px) scaleX(1.21)}81%{transform:translateY(-1.7px) scaleX(.86)}",
      12,
      6,
    );
}
{
  const { move, ink } = score("circuit-heater", 2550);
  for (let j = 0; j < 3; j++) {
    const t = 6 + j * 7;
    move(
      4 + j,
      `${t}%{transform:scaleY(.35)}${t + 13}%,${t + 45}%{transform:none}${t + 55}%{transform:scaleY(.54)}`,
      8 + j * 4,
      12,
    );
    ink(
      `M${7 + j * 4} 6Q${9 + j * 4} 5.1 ${8 + j * 4} 4T${8 + j * 4} 2`,
      `${t + 8}%{opacity:0;transform:translateY(.6px) scaleY(.48)}${t + 20}%{opacity:1;transform:none}${t + 32}%{opacity:1;transform:translateX(1px) scaleX(-1)}${t + 47}%{opacity:0;transform:translateY(-.35px) scaleY(.71)}`,
      8 + j * 4,
      4,
      1.49,
    );
  }
}
