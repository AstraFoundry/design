import { score, trace } from "./score.mjs";

function frames(stops, fn) {
  return stops.map(([t, ...values]) => `${t}%{d:path("${fn(...values)}")}`).join("");
}

{
  const { move } = score("file-3d", 2500);
  // The front vertical and the rear vertex travel in opposite
  // directions. Use the same projection for all three visible faces.
  const yaw = [
    [0, 12, 11.846, 11.846, 16.2, 16.154],
    [19, 14.61, 12.7, 11.31, 17.2, 15.1],
    [34, 13.52, 12.26, 11.22, 16.91, 15.65],
    [58, 9.2, 10.68, 12.82, 15.1, 17.32],
    [79, 12.79, 12, 11.45, 16.5, 15.95],
    [100, 12, 11.846, 11.846, 16.2, 16.154],
  ];
  move(
    3,
    frames(yaw, (x, l, r) => `M${x} 13.5L16 ${r}`),
  );
  move(
    4,
    frames(
      yaw,
      (x, l, r, a, b) => `M8 ${l}L${x} 13.5V18L16 ${b}V${r}L${24 - x} 10.59L8 ${l}`,
    ),
  );
  move(
    5,
    frames(yaw, (x, l, r, a) => `M8 ${l}V${a}L${x} 18`),
  );
}

{
  const { move } = score("file-analytics", 2380);
  const samples = [
    [0, 12, 16, 14],
    [16, 15, 12, 15],
    [33, 16, 14, 10.97],
    [54, 13, 10.54, 13],
    [71, 8, 12, 16],
    [86, 13, 15, 12],
    [100, 12, 16, 14],
  ];
  for (const [j, x] of [9, 12, 15].entries()) {
    move(
      3 + j,
      frames(samples, (...v) => `M${x} 17V${v[j]}`),
    );
  }
}

for (const s of [-1, 1]) {
  const { move, carry } = score(s < 0 ? "file-arrow-left" : "file-arrow-right", 2160);
  // Pull the head back, accelerate it ahead of the shaft, then let
  // the sheet follow the impulse.
  const slide = [
    [0, 3, -3, 2.5],
    [18, 0.8, -3.88, 1.79],
    [35, 4.12, -4, 2.75],
    [48, 4.12, 0.56, 2.05],
    [69, 1.8, -1.26, 2.38],
    [84, 3.51, -3.55, 2.5],
    [100, 3, -3, 2.5],
  ];
  move(
    3,
    frames(slide, (x, u) => `M${12 + s * u} 15H${12 + s * x}`),
  );
  move(
    4,
    frames(
      slide,
      (x, u, w) =>
        `M${12 + s * (x - w)} ${15 + w}L${12 + s * x} 15L${12 + s * (x - w)} ${15 - w}`,
    ),
  );
  carry(
    `21%{transform:none}44%{transform:translateX(${s * 1.52}px)}66%{transform:translateX(${-s * 0.41}px)}83%{transform:none}`,
  );
}
{
  const { move } = score("file-barcode", 2290);
  for (const [j, x] of [8.5, 12, 15.5].entries()) {
    const t = 8 + j * 10;
    const u = 73 - j * 7;
    move(
      3 + j,
      `${t}%{transform:none}${t + 12}%{transform:scale(1,1.64)}${t + 25}%{transform:scale(.68,.61)}${u + 7}%{transform:scale(1,1.48)}${u + 21}%{transform:none}`,
      x,
      14.5,
    );
  }
}

{
  const { move, carry } = score("file-broken", 2420);
  move(
    [1, 2],
    "16%{transform:rotate(6deg)}33%{transform:translate(-.62px,-1px) rotate(-8deg)}53%{transform:translateY(-.73px) rotate(3deg)}80%{transform:none}",
    12,
    7,
  );
  move(
    3,
    "19%{transform:translateY(.45px)}41%{transform:translate(.82px,1.44px) rotate(10deg)}64%{transform:translateY(1px) rotate(-5deg)}83%{transform:none}",
    12,
    20,
  );
  for (const [j, i] of [6, 7, 5, 8, 4].entries()) {
    const t = 12 + j * 6,
      s = i > 6 ? 1 : -1;
    move(
      i,
      `${t}%{transform:none}${t + 14}%{transform:translateX(${s * ((j % 3) + 1.42)}px)}${t + 28}%{transform:translate(${s * 2}px,1.52px) scale(.65)}${t + 48}%{transform:none}`,
    );
  }
  carry(
    "9%{transform:translateX(.42px)}18%{transform:translateX(-.5px)}28%{transform:none}",
  );
}
{
  const { move, dot } = score("file-certificate", 2470);
  // A ribbon unfolds below the stamped seal.
  move(
    3,
    "14%{transform:translate(3.31px,-1.21px) scale(1.24)}28%{transform:translateY(.34px) scale(.75)}42%{transform:scale(1.07)}55%{transform:none}",
    6,
    14,
  );
  move(
    4,
    "13%,28%{transform:scaleY(.06);opacity:0}39%{opacity:1}48%{transform:rotate(11deg) scaleY(1.21)}62%{transform:rotate(-13deg) scaleY(.87)}76%{transform:rotate(8deg)}",
    6,
    17,
  );
  dot(6, 14, 0.87, "25%{opacity:0}37%,57%{opacity:1}72%{opacity:0}");
}

{
  const { move } = score("file-delta", 2240);
  // Compare a shallow and a steep slope with the baseline fixed.
  move(
    3,
    frames(
      [
        [0, 9, 15, 12, 11],
        [19, 8, 16, 9, 13.61],
        [43, 8, 16, 14.83, 11.46],
        [65, 9.68, 14.32, 10.44, 8.86],
        [83, 8.43, 15.57, 12.7, 12],
        [100, 9, 15, 12, 11],
      ],
      (l, r, x, y) => `M${l} 17H${r}L${x} ${y}Z`,
    ),
  );
}
{
  const { move, ink } = score("file-description", 2450);
  // A typewriter caret leads the rounded ends by a full stroke.
  for (const [j, y] of [13, 17].entries()) {
    const t = 18 + 30 * j;
    move(
      4 - j,
      `0%,100%{stroke-dasharray:1.5 1.5;stroke-dashoffset:0}12%,${t}%{stroke-dashoffset:1.45;opacity:0}${t + 5}%{stroke-dashoffset:1;opacity:1}${t + 23}%{stroke-dashoffset:0}`,
    );
    ink(
      `M10.95 ${y - 1.17}v2.34`,
      `${t - 4}%{opacity:0}${t}%{opacity:1}${t + 5}%{transform:none}${t + 23}%{transform:translateX(6px);opacity:1}${t + 27}%{opacity:0;transform:translateX(6px)}`,
      11,
      y,
      1.14,
    );
  }
}
{
  const { move } = score("file-digit", 2330);
  // Close the left counter before opening the right one.
  const bits = [
    [0, 1.5, 0],
    [17, 0, 0],
    [34, 0, 1.54],
    [49, 0, 1.54],
    [65, 0, 0],
    [79, 1.5, 0],
    [100, 1.5, 0],
  ];
  for (const j of [0, 1]) {
    move(
      j ? 4 : 2,
      frames(bits, (l, r) => {
        const a = j ? r : l;
        const c = j ? 15 - a * 0.08 : 10;
        const w = Math.min(a, 1);
        return `M${c - a} 13Q${c - a} 12 ${c - a + w} 12H${c + a - w}Q${c + a} 12 ${c + a} 13V16Q${c + a} 17 ${c + a - w} 17H${c - a + w}Q${c - a} 17 ${c - a} 16Z`;
      }),
    );
  }
}
for (const up of [true, false]) {
  const { move } = score(up ? "file-like" : "file-dislike", 2360);
  move(
    4,
    frames(
      [
        [0, 10],
        [17, 9],
        [38, 7.25],
        [68, 8.3],
        [100, 10],
      ],
      (y) => `M5 ${y}V5a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2H15.2`,
    ),
  );
  move(
    [1, 2],
    up
      ? "17%{transform:translate(-.7px,1.25px) rotate(9deg)}38%{transform:translate(-.41px,-.83px) rotate(-24deg) scale(.91)}53%{transform:rotate(-9deg)}66%{transform:translate(-.35px,-.91px) rotate(-17deg)}84%{transform:rotate(5deg)}"
      : "16%{transform:translate(-.73px,-.72px) rotate(-11deg) scale(.9)}36%{transform:translate(-.72px,.14px) rotate(24deg) scale(.93)}54%{transform:translate(-.62px,0) rotate(2deg)}68%{transform:translate(-.43px,.22px) rotate(16deg) scale(.94)}83%{transform:translateX(-.46px) rotate(-5deg)}",
    5,
    up ? 18.5 : 16.5,
  );
}
{
  const { move } = score("file-dots", 2380);
  for (const j of [0, 1, 2]) {
    const t = 7 + 11 * j,
      u = 66 - 7 * j;
    move(
      j + 3,
      `${t}%{transform:none}${t + 11}%{transform:translateY(-3.07px) scale(1.2)}${t + 21}%{transform:translateY(.84px) scale(1,.87)}${u}%{transform:none}${u + 11}%{transform:translateY(2.37px)}${u + 22}%{transform:none}`,
    );
  }
}
{
  const { move, carry } = score("file-download", 2290);
  const fall = [
    [0, 17, 11, 2.5],
    [19, 14, 9.33, 2.19],
    [33, 18.02, 9.67, 2.81],
    [45, 18.02, 14.26, 1.8],
    [62, 15.78, 10, 2.5],
    [77, 17.83, 11.5, 2.27],
    [100, 17, 11, 2.5],
  ];
  move(
    3,
    frames(fall, (y, v) => `M12 ${y}V${v}`),
  );
  move(
    4,
    frames(fall, (y, v, w) => `M${12 - w} ${y - w}L12 ${y}L${12 + w} ${y - w}`),
  );
  carry(
    "29%{transform:none}42%{transform:translateY(1.64px)}58%{transform:translateY(-.5px)}76%{transform:none}",
  );
}

// Pen lifts between letters, counters and crossbars.
for (const [name, sequence] of Object.entries({
  bitcoin: [
    [3, 18, 10],
    [4, 29, 20],
    [5, 50, 16],
    [6, 69, 7],
    [7, 78, 7],
  ],
  cv: [
    [3, 17, 34],
    [4, 54, 27],
  ],
  euro: [
    [4, 17, 44],
    [3, 66, 16, true],
  ],
  excel: [
    [3, 18, 23],
    [4, 48, 25],
  ],
  function: [
    [3, 17, 42, true],
    [4, 64, 16],
  ],
  lambda: [
    [4, 17, 41, true],
    [3, 59, 22, true],
  ],
  pdf: [
    [3, 17, 8],
    [4, 26, 14],
    [5, 42, 22],
    [6, 66, 12],
    [7, 80, 7],
  ],
})) {
  const { move } = score("file-" + name, name === "pdf" ? 2680 : 2260);
  for (const row of sequence) trace(move, ...row);
}
for (const incoming of [true, false]) {
  const { move } = score(incoming ? "file-import" : "file-export", 2360);
  // Cut the open corner on its two straight edges. A translating
  // circular mask would shave the page into spikes at its extremes.
  const stops = incoming
    ? [
        [0, 0, 12.75],
        [17, -1.29, 12.1],
        [43, 4.73, 15.68],
        [57, 3.21, 14.9],
        [71, 3.97, 15.41],
        [89, -0.31, 12.42],
        [100, 0, 12.75],
      ]
    : [
        [0, 0, 12.65],
        [14, -2.21, 13.35],
        [28, -4.45, 14.97],
        [53, 1.89, 12.37],
        [69, 0.36, 12.49],
        [81, 1, 12.41],
        [100, 0, 12.65],
      ];
  move([3, 4], stops.map(([t, x]) => `${t}%{transform:translateX(${x}px)}`).join(""));
  move(
    2,
    frames(stops, (x, y) =>
      incoming
        ? `M5 ${y}V5a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2H${11.6 + x}`
        : `M${11.75 + x} 21H7a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5V${y}`,
    ),
  );
}
{
  const { move } = score("file-eye", 2410);
  move(
    3,
    frames(
      [
        [0, 3],
        [23, 3],
        [30, 0],
        [40, 3.56],
        [51, 3],
        [74, 3],
        [81, 0],
        [91, 3.26],
        [100, 3],
      ],
      (a) =>
        `M22 18.5c-1.2 ${a * 0.67} -2.5 ${a} -4.5 ${a}s-3.3 ${-a * 0.33} -4.5 ${-a}c1.2 ${-a * 0.67} 2.5 ${-a} 4.5 ${-a}s3.3 ${a * 0.33} 4.5 ${a}`,
    ),
  );
  move(
    4,
    "15%,23%{transform:translateX(-1.21px)}28%,33%{opacity:0}39%,58%{transform:translateX(1.27px);opacity:1}71%{transform:translateX(-.41px)}78%,84%{opacity:0}92%{opacity:1;transform:none}",
  );
}
{
  const { move } = score("file-horizontal", 2450);
  // Reflow the sheet through square to portrait, keeping the fold
  // attached even as its size changes.
  const layout = [
    [0, 3, 5, 5],
    [16, 2, 6, 4],
    [38, 5, 3, 5],
    [52, 5, 3, 6.5],
    [71, 4, 4, 3.5],
    [83, 2.5, 5.5, 4.5],
    [100, 3, 5, 5],
  ];
  move(
    1,
    frames(layout, (x, y, a) => `M${24 - x - a} ${y}v${a - 1}a1 1 0 0 0 1 1h${a - 1}`),
  );
  move(
    2,
    frames(
      layout,
      (x, y, a) =>
        `M${x} ${y + 2}V${22 - y}a2 2 0 0 0 2 2H${22 - x}a2 2 0 0 0 2 -2V${y + a}l${-a} ${-a}H${x + 2}a2 2 0 0 0 -2 2`,
    ),
  );
}
{
  const { move } = score("file-infinity", 2500);
  // Chase around the two lobes with a moving window of ink. A
  // single closed loop keeps the join continuous at the crossover.
  move(
    1,
    "0%,100%{stroke-dasharray:1 0;stroke-dashoffset:0}18%{stroke-dasharray:.62 .38;stroke-dashoffset:-.16;animation-timing-function:linear}43%{stroke-dasharray:.36 .64;stroke-dashoffset:-.81;animation-timing-function:linear}68%{stroke-dasharray:.54 .46;stroke-dashoffset:-1.46}88%{stroke-dasharray:1 0;stroke-dashoffset:-2}",
  );
}
{
  const { move, ink } = score("file-invoice", 2310);
  trace(move, 3, 17, 10);
  trace(move, 4, 32, 18);
  trace(move, 5, 62, 17);
  ink(
    "M9 10h3.17",
    "19%{opacity:0;transform:scaleX(.01)}36%,69%{opacity:1;transform:none}84%{opacity:0;transform:scaleX(.01)}",
    9,
    10,
    1.35,
  );
}
{
  const { move } = score("file-isr", 2240);
  const send = [
    [0, 12, 8],
    [19, 15.8, 11],
    [42, 7.85, 5],
    [59, 10, 6.45],
    [72, 8.5, 5.5],
    [100, 12, 8],
  ];
  move(
    2,
    frames(
      send,
      (y, v) =>
        `M6 ${v}V5a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2V${y}`,
    ),
  );
  move(
    3,
    frames(send, (y) => `M3 ${y + 3}l3 -3l3 3`),
  );
}
{
  const { move } = score("file-neutral", 2470);
  move(
    [3, 4],
    "14%{transform:translateX(-1.22px)}24%{transform:translateX(-1.22px) scaleY(.12)}34%,47%{transform:translate(1.32px,-.74px)}57%{transform:translateY(-.68px) scaleY(.09)}66%,74%{transform:translateY(-.55px)}",
    12,
    14,
  );
  move(
    5,
    frames(
      [
        [0, 10, 17, 17, 4],
        [19, 8.75, 17.91, 15.12, 4],
        [41, 11.18, 16.9, 17.2, 4],
        [64, 9, 15.86, 20.07, 6],
        [77, 9.5, 16, 19, 5],
        [100, 10, 17, 17, 4],
      ],
      (x, y, v, w) => `M${x} ${y}q${w / 2} ${v - y} ${w} 0`,
    ),
  );
}
{
  const { move } = score("file-orientation", 2320);
  // Trade vertical travel for horizontal travel round the same elbow.
  const stops = [
    [0, 13, 13],
    [16, 14.32, 11.96],
    [37, 10.75, 14.63],
    [62, 14.66, 11.5],
    [79, 11.47, 13.83],
    [100, 13, 13],
  ];
  move(
    3,
    frames(stops, (x, y) => `M${x} 20H18a2 2 0 0 0 2 -2V${y}`),
  );
  move(
    4,
    frames(stops, (x) => `M${x + 2} 22l-2 -2l2 -2`),
  );
  move(
    5,
    frames(stops, (x, y) => `M18 ${y + 2}l2 -2l2 2`),
  );
  move(
    2,
    frames(
      stops,
      (x, y) => `M${x - 3.5} 21H7a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5V${y - 3.5}`,
    ),
  );
}
{
  const { move, ink } = score("file-pencil", 2450);
  // Keep the nib on the emerging mark, lift, and return.
  const scribble = [
    [0, 8, 18, 1],
    [16, 8.21, 14, 0.65],
    [29, 10, 16.82, 0.65],
    [44, 12, 14.64, 0.62],
    [56, 13.38, 17.38, 0.49],
    [69, 13.39, 15.7, 0.46],
    [84, 9.35, 14.73, 0.62],
    [100, 8, 18, 1],
  ];
  move(
    3,
    scribble
      .map(
        ([t, x, y, s]) =>
          `${t}%{transform:translate(${x - 8}px,${y - 18}px) scale(${s})}`,
      )
      .join(""),
    8,
    18,
  );
  ink(
    "M8.21 14L10 16.82L12 14.64L13.38 17.38",
    "15%{opacity:0;stroke-dasharray:11;stroke-dashoffset:11}16%{opacity:1;stroke-dashoffset:9.34}29%{stroke-dashoffset:6}44%{stroke-dashoffset:3.05}56%,70%{stroke-dashoffset:0;opacity:1}83%{opacity:0;stroke-dasharray:11;stroke-dashoffset:-10}",
    10,
    16,
    1.38,
  );
}
