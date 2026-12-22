import { score } from "./score.mjs";
{
  const { move, ink } = score("canary", 2400);
  move(
    [2, 3],
    "16%{transform:rotate(-11deg)}34%{transform:rotate(7deg)}49%{transform:rotate(-11deg)}66%{transform:rotate(6deg)}81%{transform:rotate(-6deg)}",
    12,
    18,
  );
  ink(
    "M14 11Q13.7 14.4 10.17 14.24",
    "9%,41%{opacity:0;transform:scale(.34)}21%,56%{opacity:1;transform:rotate(16deg)}34%,73%{opacity:0;transform:rotate(-18deg)}",
    11,
    12,
    1.68,
  );
}
{
  const { move } = score("cancel", 2010);
  move(
    1,
    "18%{transform:scale(.89)}42%{transform:scale(1.08)}69%{transform:scale(.97)}",
    12,
    12,
  );
  move(
    2,
    "0%,100%{stroke-dasharray:1.28 1.28;stroke-dashoffset:0}17%,29%{stroke-dashoffset:-1.18;opacity:0}31%{stroke-dashoffset:1.18;opacity:0}36%{opacity:1}59%{stroke-dashoffset:0}18%{transform:scale(.89)}42%{transform:scale(1.08)}69%{transform:scale(.97)}",
    12,
    12,
  );
}
{
  const { move } = score("candy", 2280);
  // Twist the wrapper ends in opposite directions about their necks.
  for (const [i, x, y, s] of [
    [2, 15.18, 8.1, 1],
    [3, 8.1, 15.18, -1],
  ]) {
    move(
      i,
      [
        [0, 1, 0],
        [17, 0.61, -9],
        [36, 0.32, 14],
        [51, 0.58, 9],
        [69, 1, 0],
        [84, 0.79, -4],
        [100, 1, 0],
      ]
        .map(
          ([t, k, a]) =>
            `${t}%{transform:rotate(${a * s - 45}deg) scaleY(${k}) rotate(45deg)}`,
        )
        .join(""),
      x,
      y,
    );
  }
  move(
    1,
    "17%{transform:scale(.94)}37%{transform:scale(1.05)}56%{transform:scale(.96)}",
    12,
    12,
  );
}
{
  const { move, ink } = score("cane", 2240);
  move(
    1,
    "17%{transform:rotate(-24deg)}31%{transform:translate(1.37px,-1.14px) rotate(-11deg)}46%{transform:translateX(3px) rotate(2deg)}62%{transform:translateX(3px) rotate(-17deg)}78%{transform:translate(.84px,-1.21px) rotate(-11deg)}",
    9,
    21,
  );
  for (const s of [-1, 1])
    ink(
      `M${12 + s * 3} 20L${12 + s * 5} 18`,
      "39%{opacity:0;transform:scale(.26)}49%{opacity:1;transform:none}64%{opacity:0;transform:scale(1.24)}",
      12,
      21,
      1.54,
    );
}
{
  const { move, ink } = score("cannabis", 2510);
  move(
    1,
    "18%{transform:skewX(13deg) scale(.93,.84)}38%{transform:skewX(-11deg) scale(.98,1.03)}56%{transform:skewX(8deg) scale(.93,.89)}74%{transform:skewX(-5deg)}",
    12,
    17,
  );
  ink(
    "M12 17L16 12M12 17L8 12",
    "13%{opacity:0;transform:scale(.26)}36%,52%{opacity:1;transform:scale(.78)}79%{opacity:0;transform:scale(.22)}",
    12,
    17,
    1.31,
  );
}
for (const kind of ["projecting", "rounded", "straight"]) {
  const { move } = score("cap-" + kind, 2330);
  const flat = kind === "straight";
  const start = flat ? 6 : 11;
  const poses = flat
    ? [
        [0, 6],
        [18, 8.4],
        [39, 14.7],
        [52, 14.32],
        [72, 4.21],
        [85, 7.18],
        [100, 6],
      ]
    : [
        [0, 11],
        [16, 9.28],
        [41, 15.74],
        [53, 15.29],
        [74, 8.41],
        [87, 11.47],
        [100, 11],
      ];
  move(
    flat ? 1 : 2,
    poses.map(([t, x]) => `${t}%{transform:translateX(${x - start}px)}`).join(""),
  );
  move(flat ? 2 : 3, poses.map(([t, x]) => `${t}%{d:path("M${x + 2} 12H20")}`).join(""));
  if (flat) {
    for (const [i, s] of [
      [3, -1],
      [4, 1],
    ])
      move(
        i,
        poses
          .map(
            ([t, x]) =>
              `${t}%{d:path("M20 ${12 + s * 6}H${x + 2}Q${x} ${12 + s * 6} ${x} ${12 + s * 4}V${12 + 2 * s}")}`,
          )
          .join(""),
      );
  } else
    move(
      1,
      poses
        .map(([t, x]) => {
          const a = kind === "projecting" ? 2 : 6;
          return `${t}%{d:path("M20 6H${x - 6 + a}A${a} ${a} 0 0 0 ${x - 6} ${6 + a}V${18 - a}A${a} ${a} 0 0 0 ${x - 6 + a} 18H20")}`;
        })
        .join(""),
    );
}
for (const horizontal of [false, true]) {
  const { move, dot } = score("capsule" + (horizontal ? "-horizontal" : ""), 2370);
  const axis = horizontal ? "X" : "Y";
  const poses = [
    [0, 3, 0],
    [15, 1.44, 0],
    [31, 4.67, -5.91],
    [46, 4.32, -4.49],
    [64, 4.56, 5.89],
    [77, 2.14, 2.79],
    [88, 3.36, -0.88],
    [100, 3, 0],
  ];
  const p = (a, b) => (horizontal ? `${12 + b} ${12 - a}` : `${12 + a} ${12 + b}`);
  move(
    1,
    poses
      .map(
        ([t, h]) =>
          `${t}%{d:path("M${p(-6, -h)}A6 6 0 0 1 ${p(6, -h)}L${p(6, h)}A6 6 0 0 1 ${p(-6, h)}L${p(-6, -h)}")}`,
      )
      .join(""),
  );
  dot(
    12,
    12,
    2.12,
    poses
      .map(
        ([t, , d]) =>
          `${t}%{opacity:${t === 0 || t === 100 ? 0 : 1};transform:translate${axis}(${d}px) scale(${t === 0 || t === 100 ? 0.21 : 1})}`,
      )
      .join(""),
  );
}
{
  const { carry, ink } = score("carambola", 2440);
  carry(
    "16%{transform:scale(.76) rotate(-18deg)}37%{transform:scale(.89) rotate(91deg)}61%{transform:scale(.91) rotate(279deg)}79%{transform:scale(.95) rotate(369deg)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
  ink(
    "M12 9.24V10.45M14.77 11.1L13.54 11.5M13.74 14.37L12.92 13.29M10.26 14.37L11.08 13.29M9.23 11.1L10.46 11.5",
    "9%{opacity:0;transform:scale(.31)}32%,63%{opacity:1;transform:none}87%{opacity:0;transform:scale(.23)}",
    12,
    12,
    1.31,
  );
}
{
  const { move } = score("cards", 2340);
  move(
    1,
    "17%{transform:translate(.88px,1.13px) rotate(8deg) scale(.87)}41%,57%{transform:translate(-.8px,-1.68px) rotate(-8deg) scale(.81)}74%{transform:translate(.74px,.41px) rotate(6deg) scale(.91)}",
    10,
    13,
  );
  move(
    2,
    "16%{transform:translate(.54px,.74px) scaleY(.61)}39%,53%{transform:translate(-1px,-1.15px) scaleY(1.59)}78%{transform:translateX(.61px) scaleY(.77)}",
    16,
    4,
  );
  move(
    3,
    "18%{transform:translate(.57px,1.41px) scale(.64)}46%{transform:translate(.23px,-.42px) rotate(-1deg) scaleY(1.28)}73%{transform:translateY(1.12px) scale(.84)}",
    20,
    7,
  );
}
