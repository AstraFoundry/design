import { family } from "./badges.mjs";
import { score, drawSlash, trace } from "./score.mjs";

family("door-open", "lock x");
family("door", "x");
{
  const { move } = family("doorbell", "check off x", {
    drawing:
      '<rect x="2.35" y="1.52" width="9.32" height="12.96" rx="4.66"/><path d="M6.93 4.55h.16"/><circle cx="6.31" cy="9.24" r="1.53"/>',
  });
  move(
    3,
    "15%{transform:scale(.56)}26%{transform:scale(1.04)}41%{transform:scale(.71)}52%{transform:none}69%{transform:scale(.88)}",
  );
  move(
    2,
    "14%,43%{transform:scale(.6)}24%,55%{transform:scale(1.58)}71%{transform:scale(.73)}",
  );
  move(
    1,
    "14%,40%,67%{transform:none}21%,48%{transform:rotate(-4deg)}29%,56%{transform:rotate(4deg)}",
  );
}
{
  // Write a rising stroke, briefly lifting the stylus on the return.
  const { move, ink } = family("drawing-tablet", "check cog x", {
    drawing:
      '<path d="M7.26 13H3.79Q1.51 13 1.51 10.72V5.28Q1.51 3 3.79 3H12.21Q14.49 3 14.49 5.28V7.28"/><path d="M4.06 5.8V10.24"/><path d="M6.64 9.59L10.44 5.79"/>',
  });
  const run = [
    [0, 10.44, 5.79],
    [17, 6.73, 9.5],
    [29, 7.43, 8.8],
    [42, 8.9, 7.33],
    [56, 9.19, 7.04],
    [69, 10.44, 5.79],
    [100, 10.44, 5.79],
  ];
  move(3, run.map(([t, x, y]) => `${t}%{d:path("M6.64 9.59L${x} ${y}")}`).join(""));
  ink(
    "M0 0l.56 -1.07",
    run
      .map(
        ([t, x, y]) =>
          `${t}%{opacity:${t >= 17 && t < 69 ? 1 : 0};transform:translate(${x}px,${y}px)}`,
      )
      .join(""),
    0,
    0,
    1.71,
  );
  move(
    2,
    "16%{transform:scaleY(.46)}37%{transform:scaleY(1)}51%{transform:scaleY(.61)}71%{transform:none}",
  );
}
{
  // Pin the bodice at the waist. The lower folds follow the hem with a lag.
  const hem = (x, y, b) =>
    `M3.27 7.05Q3.23 9.74 ${x} ${y}Q4.6 ${b} 7.28 ${y - 0.49}Q6.36 9.6 7.25 7.05Z`;
  const { move } = family("dress", "check heart plus star", {
    drawing: `<path d="M3.01 1.56V3.33Q2.47 5.02 3.27 7.05M7.51 1.56V3.33Q8.05 5.02 7.25 7.05M3.01 3.33Q4.54 3.33 5.26 4.76Q5.98 3.33 7.51 3.33"/><path d="${hem(1.41, 13.14, 14.82)}"/>`,
  });
  move(
    2,
    [
      [0, 1.41, 13.14, 14.82],
      [15, 2.39, 13.61, 14.1],
      [34, 1.02, 11.71, 15.52],
      [52, 2.76, 13.28, 14.29],
      [71, 1.37, 12.1, 15.54],
      [100, 1.41, 13.14, 14.82],
    ]
      .map(([t, ...p]) => `${t}%{d:path("${hem(...p)}")}`)
      .join(""),
  );
}
{
  // Keep all rotor centres tied to the arms. Adjacent blades counter-rotate.
  const hubs = [
    [3.43, 3.55],
    [12.29, 3.55],
    [3.43, 12.46],
  ];
  const { move, carry } = family("drone", "alert check cog plus x", {
    drawing: `<rect x="6.16" y="6.19" width="3.26" height="3.26" rx=".82"/><path d="M6.46 6.49L5.15 5.22M9.12 6.49L10.53 5.18M6.46 9.15L5.05 10.69"/>${hubs.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4"/><path d="M${x - 0.89} ${y}h1.78" stroke-width=".94"/>`).join("")}`,
  });
  hubs.forEach(([x, y], i) => {
    const dir = i === 0 ? 1 : -1;
    move(
      4 + 2 * i,
      [
        [0, 0],
        [13, 34],
        [29, 225],
        [45, 482],
        [61, 786],
        [76, 994],
        [91, 1091],
        [100, 1080],
      ]
        .map(
          ([t, r]) =>
            `${t}%{transform:rotate(${r * dir}deg);animation-timing-function:linear}`,
        )
        .join(""),
      x,
      y,
    );
  });
  carry(
    "14%{transform:translateY(.34px) scale(.95)}37%{transform:translateY(-.46px) scale(.94)}57%{transform:translateY(-.16px) scale(.94)}73%{transform:translateY(-.44px) scale(.94)}",
    8,
    8,
  );
}
{
  // Keep both free ends clear of the badge as the drop flattens.
  const drop = (x, y, u, b) =>
    `M${x} ${y}C${x - 1.22} ${y + 2.64} ${u} 7.78 ${u} 9.59Q${u} ${b} 7.21 ${b}M${x} ${y}Q${x + 0.63} ${y + 1.83} 11.38 7.14`;
  const land = [
    [0, 7.1, 1.49, 2.04, 14.16],
    [14, 6.52, 1.14, 2.41, 13.51],
    [32, 7.18, 4.09, 1.22, 14.39],
    [48, 7.68, 1.26, 2.44, 13.92],
    [65, 6.84, 2.92, 1.6, 14.31],
    [81, 7.21, 1.22, 2.17, 14.05],
    [100, 7.1, 1.49, 2.04, 14.16],
  ];
  const { move } = family("droplet", "alert minus plus", {
    drawing: `<path d="${drop(...land[0].slice(1))}"/><path d="M4.98 9.33Q4.98 10.79 6.42 11.18"/>`,
  });
  move(1, land.map(([t, ...a]) => `${t}%{d:path("${drop(...a)}")}`).join(""));
  move(
    2,
    "15%{transform:translate(.24px,-.37px)}33%{transform:translate(-.71px,.41px) scale(.74)}48%{transform:translate(.41px,-.15px)}65%{transform:translate(-.37px,.47px)}",
  );
}
{
  const a = score("droplet-off", 2480);
  a.move(
    1,
    "15%{transform:translateY(-.8px) scaleX(.92)}32%{transform:scale(1.17,.69)}47%{transform:scale(.88,1.04)}63%{transform:scale(1.09,.81)}76%{transform:none}",
    12,
    21.99,
  );
  drawSlash(a, 2, 52, 29);
}
{
  const { move } = family("e-reader", "check down plus", {
    drawing:
      '<path d="M7.26 14.22H4.36Q2.19 14.22 2.19 12.05V3.95Q2.19 1.78 4.36 1.78H11.64Q13.81 1.78 13.81 3.95V7.24"/><path d="M4.79 4.55H11.21V7.22M4.79 4.55V9.82H7.25"/><path d="M5.73 12h.34"/>',
  });
  move(
    2,
    "14%{transform:scaleX(.36)}31%{transform:scaleX(1.02)}48%{transform:scaleX(.46)}68%{transform:none}",
    4.79,
    7,
  );
  move(3, "12%,48%{transform:scale(.62)}25%,63%{transform:scale(1.26)}");
}
{
  const a = score("ear-off", 2630);
  drawSlash(a, 3, 47, 34);
  // Both open tips lie behind the slash at rest. Let them extend
  // only while the knockout has cleared their end caps.
  const fold = (v, h) => `M16 9.25A3 3 0 0 0 10 9.25V${v}A1.75 1.75 0 0 1 10 ${h}`;
  const ear = (x, y) =>
    `M${x} ${y}A7.25 7.25 0 0 1 20 9.25C20 14.75 14 14.25 14 18A3.75 3.75 0 0 1 6.5 18`;
  a.move(
    1,
    `0%,57%,100%{d:path("${fold(9.95, 9.95)}")}22%,43%{d:path("${fold(11.25, 14.75)}")}`,
  );
  a.move(
    2,
    `0%,52%,100%{d:path("${ear(6.196, 6.15)}")}17%,40%{d:path("${ear(5.5, 9.25)}")}`,
  );
  for (const [x, t] of [
    [1.66, 0],
    [4.08, 9],
  ])
    a.ink(
      `M${x} 11.59q1.26 1.81 0 3.62`,
      `${t + 5}%{opacity:0}${t + 15}%,${t + 29}%{opacity:1}${t + 37}%{opacity:0}`,
      x,
      13.4,
      1.46,
    );
}
{
  const { move } = family("earbuds", "bolt check plus x", {
    drawing:
      '<circle cx="4.14" cy="4.96" r="2.33"/><path d="M5.48 6.87V13.62"/><circle cx="11.86" cy="4.96" r="2.33"/><path d="M10.52 6.87V8.05"/>',
  });
  move(
    [1, 2],
    "14%{transform:translateY(.68px) rotate(12deg)}31%{transform:translateY(-1.11px) rotate(-11deg)}48%{transform:translateY(.62px) rotate(12deg)}68%{transform:translateY(-.93px) rotate(-9deg)}",
    4.14,
    4.96,
  );
  move(
    [3, 4],
    "13%{transform:translateY(-.91px) rotate(-9deg)}31%{transform:translateY(.4px) rotate(14deg)}48%{transform:translateY(-1.21px) rotate(-12deg)}68%{transform:translateY(.54px) rotate(7deg)}",
    11.86,
    4.96,
  );
}
{
  const { carry, move } = family("egg", "plus", {
    drawing:
      '<path d="M7.63 1.71C4.92 1.71 2.37 6.22 2.37 9.45A5.26 4.81 0 1 0 12.89 9.45C12.89 6.22 10.34 1.71 7.63 1.71Z"/><path d="M5.09 8.57Q5.34 6.95 6.58 5.96"/>',
  });
  carry(
    "13%{transform:rotate(-8deg)}25%{transform:rotate(14deg)}38%{transform:rotate(-13deg)}51%{transform:rotate(10deg)}66%{transform:rotate(-7deg)}79%{transform:rotate(4deg)}",
    7.63,
    14.26,
  );
  trace(move, 2, 24, 39);
}
{
  // Break the three rails at their knobs. The gap follows the knob
  // exactly, including on the short rail above the status mark.
  const knobs = [
    [2.03, 9.84, 14.1],
    [6.1, 5.58, 13.71],
    [11.71, 5.64, 7.29],
  ];
  const track = (x, y, b) => `M${x} 1.86V${y - 1.17}M${x} ${y + 1.17}V${b}`;
  const { move } = family("equalizer", "check cog", {
    drawing: knobs
      .map(
        ([x, y, b]) =>
          `<path d="${track(x, y, b)}"/><circle cx="${x}" cy="${y}" r="1.17"/>`,
      )
      .join(""),
  });
  for (const [j, [x, base, b]] of knobs.entries()) {
    const heights = [
      [base, 11.36, 4.22, 7.94, 5.12, base],
      [base, 4.26, 10.87, 7.28, 11.14, base],
      [base, 4.41, 5.82, 4.18, 5.7, base],
    ][j];
    const stages = [0, 14, 33, 52, 71, 100];
    move(
      2 * j + 1,
      stages.map((t, k) => `${t}%{d:path("${track(x, heights[k], b)}")}`).join(""),
    );
    move(
      2 * j + 2,
      stages
        .map((t, k) => `${t}%{transform:translateY(${heights[k] - base}px)}`)
        .join(""),
    );
  }
}
for (const up of [false, true]) {
  const { move, dot } = score("escalator-" + (up ? "up" : "down"), 2570);
  const d = up ? -1 : 1;
  move(
    [2, 3],
    `14%{transform:translateY(${-d * 1.23}px) scale(.76)}33%{transform:translateY(${d * 1.14}px)}49%{transform:translateY(${-d * 0.83}px) scale(.83)}69%{transform:translateY(${d * 0.91}px)}`,
    up ? 6 : 18,
    6.5,
  );
  for (const start of [1, 32]) {
    const stops = up
      ? [
          [5.13, 18.51],
          [7.94, 18.51],
          [16.94, 9.53],
          [19, 9.53],
        ]
      : [
          [4.72, 9.51],
          [6.65, 9.51],
          [16.7, 18.53],
          [19, 18.53],
        ];
    dot(
      0,
      0,
      0.63,
      stops
        .map(
          ([x, y], j) =>
            `${start + [0, 9, 43, 52][j]}%{transform:translate(${x}px,${y}px);opacity:${j === 0 || j === 3 ? 0 : 1}}`,
        )
        .join(""),
    );
  }
}
{
  const { move } = family("ethernet-port", "alert check x", {
    drawing:
      '<path d="M7.23 13.68H5.16V10.91H3.82Q1.56 10.91 1.56 8.65V5.14Q1.56 2.88 3.82 2.88H12.18Q14.44 2.88 14.44 5.14V7.26"/><path d="M4.67 5.62V7.96"/><path d="M7.85 5.62V7.96"/><path d="M11.03 5.62V7.19"/>',
  });
  for (let i = 2; i <= 4; i++) {
    const t = (i - 2) * 9;
    move(
      i,
      `${t + 10}%{transform:scaleY(.37)}${t + 22}%{transform:scaleY(1.08)}${t + 36}%{transform:scaleY(.54)}${t + 53}%{transform:none}`,
      8,
      5.62,
    );
  }
}
{
  const { move } = family("ev-charger", "alert clock", {
    drawing:
      '<path d="M7.23 14H3.51Q1.43 14 1.43 11.92V4.08Q1.43 2 3.51 2H7.48Q9.56 2 9.56 4.08V8.18"/><path d="M6.02 4.93L4.16 8H6.77L4.91 11.07"/><path d="M12.97 7.23V4.96"/><rect x="11.88" y="2.77" width="2.18" height="2.19" rx=".46"/>',
  });
  trace(move, 2, 24, 32);
  move(
    [3, 4],
    "15%{transform:translateY(-1.22px)}31%{transform:translateY(.31px)}47%{transform:translateY(-.84px)}65%{transform:none}",
    12.97,
    4.96,
  );
}
{
  const { move } = score("ev-charger-check", 2490);
  trace(move, 1, 16, 37);
}
{
  const a = score("ev-charger-off", 2630);
  trace(a.move, 1, 16, 31);
  const lift = [
    [0, 0],
    [17, -1.64],
    [32, 1.79],
    [48, -0.97],
    [66, 0.83],
    [81, -0.27],
    [100, 0],
  ];
  a.move(
    3,
    lift
      .map(([t, y]) => `${t}%{d:path("M15 16H18A2 2 0 0 0 20 14V${9.5 + y}")}`)
      .join(""),
  );
  a.move(4, lift.map(([t, y]) => `${t}%{transform:translateY(${y}px)}`).join(""));
  drawSlash(a, 5, 43, 36);
}
