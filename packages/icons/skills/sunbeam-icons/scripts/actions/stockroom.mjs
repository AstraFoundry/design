import { family } from "./badges.mjs";
import { trace, pose } from "./score.mjs";

// Project the face and the inset with the same horizontal radius
// ratio. Keep the stroke weight constant as the coin turns edge-on.
{
  const oval = (x, y, rx, ry) =>
    `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
  const coin = (x, y, k) => [
    oval(x, y, +(5.75 * k).toFixed(3), 5.75),
    oval(x, y, +(1.98 * k).toFixed(3), 1.98),
  ];
  const { move } = family("coin", "check minus plus star", {
    drawing: coin(6.98, 7.23, 1)
      .map((d) => `<path d="${d}"/>`)
      .join(""),
  });
  const flip = [
    [0, 6.98, 7.23, 1],
    [13, 6.74, 7.72, 0.86],
    [28, 7.69, 6.91, 0.49],
    [43, 7.11, 7.35, 0.98],
    [55, 6.76, 7.54, 0.83],
    [68, 7.44, 6.98, 0.53],
    [81, 6.94, 7.29, 1.01],
    [100, 6.98, 7.23, 1],
  ];
  for (const i of [0, 1])
    move(
      i + 1,
      flip.map(([t, x, y, k]) => `${t}%{d:path("${coin(x, y, k)[i]}")}`).join(""),
    );
}
{
  const { move } = family("coins", "check clock down minus plus sync up x", {
    drawing:
      '<path d="M5.64 4.19C7.08 -.13 14.43 .61 13.87 7.23"/><circle cx="4.62" cy="9.53" r="3.28"/><circle cx="4.62" cy="9.53" r="1.05" fill="currentColor" stroke="none"/>',
  });
  move(
    1,
    "14%{transform:translate(.26px,.39px) scale(.91)}32%{transform:translate(.34px,-.35px) scale(.97)}48%{transform:translate(.42px,.32px) scale(.9)}67%{transform:translate(.25px,-.38px)}",
    9.1,
    4.13,
  );
  const roll = [
    [0, 0, 0, 1],
    [14, 0.14, 0.38, 0.91],
    [33, 1.14, -0.44, 0.59],
    [48, 0.09, 0.17, 0.93],
    [68, 0.92, -0.23, 0.69],
    [83, -0.13, 0.22, 0.97],
    [100, 0, 0, 1],
  ];
  move(
    [2, 3],
    roll
      .map(([t, x, y, k]) => `${t}%{transform:translate(${x}px,${y}px) scaleX(${k})}`)
      .join(""),
    4.62,
    9.53,
  );
}
{
  const { move } = family("combination-lock", "check x", {
    drawing:
      '<path d="M4.61 6.92V5.21A3.39 3.39 0 0 1 11.39 5.21V6.92"/><path d="M7.35 14.05H4.53Q1.89 14.05 1.89 11.41V9.56Q1.89 6.92 4.53 6.92H13.57"/><path d="M4.11 10.42h.08"/><path d="M6.6 10.42h.08"/>',
  });
  for (const [i, t] of [
    [3, 0],
    [4, 13],
  ])
    move(
      i,
      `${10 + t}%{transform:translateY(-.84px) scale(.71)}${19 + t}%{transform:translateY(.88px) scale(.68)}${28 + t}%{transform:none}${40 + t}%{transform:translateY(-.67px) scale(.74)}${54 + t}%{transform:none}`,
    );
  move(
    1,
    "21%,39%{transform:scaleY(.8)}54%,67%{transform:rotate(-17deg) scaleY(.91)}79%{transform:scaleY(.89)}89%{transform:scaleY(1.04)}",
    4.61,
    6.92,
  );
}

{
  // Fold the tiles in around their own centres, then unfold in clockwise order.
  const tiles = [
    [6.95, 3.26],
    [11.56, 5.65],
    [5.62, 11.88],
    [2.99, 7.32],
  ];
  const { move } = family("component", "check plus x", {
    drawing: tiles
      .map(
        ([x, y]) =>
          `<path d="M${x - 0.44} ${y - 1.44}q.44 -.44 .88 0l1 1q.44 .44 0 .88l-1 1q-.44 .44 -.88 0l-1 -1q-.44 -.44 0 -.88Z"/>`,
      )
      .join(""),
  });
  tiles.forEach(([x, y], i) => {
    const t = i * 8;
    move(
      i + 1,
      `${t + 10}%{transform:rotate(-18deg) scale(.83)}${t + 24}%{transform:rotate(46deg) scale(.62, .88)}${t + 39}%{transform:rotate(100deg) scale(1.03)}${t + 49}%{transform:rotate(84deg) scale(.88)}${t + 67}%,100%{transform:rotate(90deg)}`,
      x,
      y,
    );
  });
}
{
  // The tip can rock but the foot never slides.
  const { move } = pose(
    "cone-plus",
    2590,
    [
      [0, 12, 2.507],
      [16, 10.48, 3.76],
      [34, 13.91, 2.21],
      [48, 11.95, 3.13],
      [64, 10.05, 2.19],
      [81, 12.62, 2.93],
      [100, 12, 2.507],
    ],
    (x, y) => [
      `M18.03 12.022L${x + 0.87} ${y}a1 1 0 0 0 -1.74 0L3 17.497v.5c0 1.66 4.03 3.003 9 3.003c.17 0 .34 -.002 .508 -.005`,
    ],
  );
  trace(move, 2, 21, 21);
  trace(move, 3, 43, 21);
}
{
  const { move } = family(
    "contact-book",
    "check cog down heart lock minus plus search star sync up x",
    {
      drawing:
        '<path d="M7.41 14.27H5.62Q3.31 14.27 3.31 11.96V4.04Q3.31 1.73 5.62 1.73H11.86Q14.17 1.73 14.17 4.04V7.3"/><path d="M1.11 4.64H3.31"/><path d="M1.11 8H3.31"/><path d="M1.11 11.36H3.31"/><circle cx="7.64" cy="6.04" r="1.59"/><path d="M5.65 11.49Q5.65 9.32 7.17 9.32Q7.98 9.32 8.35 9.86"/>',
    },
  );
  for (const i of [2, 3, 4]) {
    const t = (i - 2) * 6;
    move(
      i,
      `${10 + t}%{transform:scaleX(.38)}${24 + t}%{transform:scaleX(1.06)}${38 + t}%{transform:scaleX(.52)}${56 + t}%{transform:none}`,
      3.31,
      8,
    );
  }
  move(
    5,
    "14%{transform:translate(.76px,.48px) scale(.71)}33%{transform:translate(1.47px,-.66px) scale(.96)}47%{transform:translate(1.18px,.32px) scale(.82)}67%{transform:translate(-.48px,-.45px)}82%{transform:translate(.13px,.19px) scale(.91)}",
  );
  trace(move, 6, 26, 36);
}
{
  // Lift the container from its top rail. Leave both free ends behind the cut.
  const { move } = family("container", "check down lock minus plus sync up x", {
    drawing:
      '<path d="M8.91 12.73H3.72Q1.48 12.73 1.48 10.49V5.51Q1.48 3.27 3.72 3.27H12.28Q14.52 3.27 14.52 5.51V9.4"/><path d="M4.35 6.04V9.96"/><path d="M7.24 6.04V9.96"/><path d="M10.13 6.04V7.34"/>',
  });
  move(
    1,
    "14%{transform:translateY(.81px) scaleY(.87)}34%{transform:translateY(-1.49px) scaleY(1.12)}50%{transform:translateY(.71px) scaleY(.93)}68%{transform:translateY(-.96px) scaleY(1.12)}81%{transform:translateY(.29px) scaleY(.96)}",
    8,
    3.27,
  );
  for (const i of [2, 3, 4]) {
    const t = (i - 2) * 5;
    move(
      i,
      `${13 + t}%{transform:translateY(.51px) scaleY(.59)}${29 + t}%{transform:translateY(-1.19px) scaleY(1.04)}${45 + t}%{transform:translateY(.33px) scaleY(.59)}${63 + t}%{transform:translateY(-.81px) scaleY(1.12)}${78 + t}%{transform:none}`,
    );
  }
}
{
  // Resample the signature at its bends. A small nib travels with the last
  // written point even when the pen doubles back on itself.
  const sign = [
    [4, 10.77],
    [4.74, 9.76],
    [5.44, 8.41],
    [5.42, 9.73],
    [5.68, 10.8],
    [6.4, 10.11],
    [7.35, 10.02],
  ];
  const stroke = (i) =>
    sign
      .map(([x, y], j) => (j ? "L" : "M") + (j > i ? sign[i] : [x, y]).join(" "))
      .join("");
  const { move, dot } = family("contract", "alert check clock info", {
    drawing: `<path d="M7.28 14H4.12Q1.33 14 1.33 11.21V4.79Q1.33 2 4.12 2H10.55Q13.34 2 13.34 4.79V7.29"/><path d="M4.18 5.24H10.49"/><path d="${stroke(6)}"/>`,
  });
  trace(move, 2, 16, 19);
  const times = [36, 42, 51, 55, 62, 67, 75];
  move(
    3,
    `0%,100%{d:path("${stroke(6)}");opacity:1}16%{opacity:0}31%{opacity:0;d:path("${stroke(0)}")}` +
      times.map((t, i) => `${t}%{d:path("${stroke(i)}");opacity:1}`).join(""),
  );
  dot(
    0,
    0,
    0.84,
    "0%,31%{opacity:0;transform:translate(4px,10.77px)}" +
      times
        .map(
          (t, i) =>
            `${t}%{opacity:1;transform:translate(${sign[i][0]}px,${sign[i][1]}px)}`,
        )
        .join("") +
      "82%,100%{opacity:0;transform:translate(7.35px,10.02px)}",
  );
}
