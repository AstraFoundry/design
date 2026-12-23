import { family } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { pose } from "./score.mjs";

// Each branch follows its own node along the horizontal bus.
const spread = [
  [0, 0, 0],
  [16, 0.79, 0.51],
  [34, -0.71, -0.84],
  [53, 0.51, 0.34],
  [72, -0.44, -0.34],
  [100, 0, 0],
];
hinged("sitemap", "check cog plus search x", spread, (d, h) => {
  const x = 3.84 + d,
    y = 6.59 + h;
  return [
    "M6.32 1.64h3.36q.76 0 .76 .76v1.4q0 .76-.76 .76H6.32q-.76 0-.76-.76V2.4q0-.76 .76-.76Z",
    `M8 4.56V${y}M${x} 10.88V${y + 1.08}Q${x} ${y} ${x + 1.08} ${y}H11.84Q12.86 ${y} 12.86 7.26`,
    `M${x - 1.39} 10.88h2.78q.94 0 .94 .94v1.39q0 .94-.94 .94h-2.78q-.94 0-.94-.94v-1.39q0-.94 .94-.94Z`,
  ];
});
{
  const { move } = pose(
    "sitemap-minus",
    2630,
    spread,
    (d, h) => [
      `M${3 + d} 17a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2l0 -2`,
      `M${6 + d} 15V${13.5 + h}Q${6 + d} ${12 + h} ${7.5 + d} ${12 + h}H16.5Q18 ${12 + h} 18 ${13.5 + h}V15`,
      `M12 9V${12 + h}`,
    ],
    [1, 3, 4],
  );
  move(
    5,
    "14%{transform:scaleX(.41)}37%{transform:translateX(-1px)}58%{transform:translateX(.96px) scaleX(.7)}",
  );
}
{
  const { move } = family("slideshow", "check plus", {
    drawing:
      '<path d="M7.22 10.86H5.22Q1.93 10.86 1.93 7.57V5.82Q1.93 2.53 5.22 2.53H10.78Q14.07 2.53 14.07 5.82V7.22"/><path d="M5.73 5.08V8.22L8.51 6.65Z"/><circle cx="3.14" cy="13.44" r=".71" fill="currentColor" stroke="none"/><circle cx="6.31" cy="13.44" r=".71" fill="currentColor" stroke="none"/>',
  });
  move(
    2,
    "15%,55%{transform:translateX(-.71px) scale(.76)}32%,71%{transform:translateX(1.7px) scale(.83)}",
  );
  for (let j = 0; j < 2; j++)
    move(
      j + 3,
      `${12 + j * 18}%,${53 + j * 18}%{transform:scale(1.43)}${31 + j * 18}%,${71 + j * 18}%{transform:scale(.57)}`,
    );
}
{
  const { move } = family("smart-bulb", "check clock cog off x", {
    drawing: (_, mark) =>
      mark === "off"
        ? '<path d="M5.5 11Q5.5 10 4.5 9A4.1 4.1 0 1 1 11.5 9Q10.5 10 10.5 11Z"/><path d="M6 14H10"/><path d="M6.24 6.13Q8 4.31 9.76 6.13"/><path d="M8 8.28H8.1"/>'
        : '<path d="M5.12 11.43Q5.12 10.19 3.66 9.14A4.28 4.28 0 1 1 10.92 7.36"/><path d="M5.14 14.1H7.12"/><path d="M5.31 6.02Q7.19 4.22 9.07 6.02"/><path d="M7.19 8.17H7.29"/>',
  });
  move(
    2,
    "21%{transform:scaleX(.56)}43%{transform:scaleX(1.09)}61%{transform:scaleX(.69)}",
  );
  move(
    3,
    "13%,51%{opacity:.16;transform:translateY(.42px) scale(.36)}33%,74%{opacity:1;transform:translateY(-.08px) scale(1.04)}",
  );
  move(4, "12%,49%{transform:scale(1.47)}29%,66%{transform:scale(.63)}");
}
{
  // Keep both lenses intact. Fold the temples above the hinges as
  // the miniature readout passes through the left lens.
  const { move } = family("smart-glasses", "check off sparkle x", {
    drawing:
      '<rect x="1.65" y="6.86" width="5.12" height="4.81" rx="1.64"/><rect x="9.14" y="3.83" width="5.13" height="3.42" rx="1.45"/><path d="M6.77 8.38Q7.19 6.33 9.14 5.54"/><path d="M1.65 8.21L2.71 3.81L4.61 3.23"/><path d="M14.27 5.28L11.74 1.67H9.47"/><path d="M4.15 9.32h.1"/>',
  });
  move(
    4,
    "19%{transform:rotate(19deg)}42%{transform:rotate(-11deg)}62%{transform:rotate(11deg)}",
    1.65,
    8.21,
  );
  move(
    5,
    "22%{transform:rotate(-8deg)}45%{transform:rotate(4deg)}69%{transform:rotate(-6deg)}",
    14.27,
    5.28,
  );
  move(
    6,
    "17%{transform:translateX(-.84px)}34%{transform:translate(.81px,-.31px)}53%{transform:translate(.25px,.71px)}71%{transform:translate(-.62px,-.17px)}",
  );
}

{
  const { move } = family("smart-lock", "alert check x", {
    drawing:
      '<path d="M7.19 14.22Q5.02 13.75 5.02 10.99V5.31Q5.02 1.86 8.47 1.86H9.62Q13.07 1.86 13.07 5.31V7.21"/><path d="M1.57 10.73H7.24"/>' +
      [7.71, 10.43]
        .flatMap((x) =>
          [4.43, 6.77].map(
            (y) =>
              `<circle cx="${x}" cy="${y}" r=".67" fill="currentColor" stroke="none"/>`,
          ),
        )
        .join(""),
  });
  move(
    2,
    "31%{transform:none}49%,62%{transform:rotate(-32deg)}73%{transform:rotate(5deg)}",
    7.24,
    10.73,
  );
  for (const [i, part] of [3, 6, 4, 5].entries())
    move(
      part,
      `${8 + 8 * i}%{transform:scale(.42)}${15 + 8 * i}%{transform:scale(1.41)}${21 + 8 * i}%{transform:none}`,
    );
}
{
  const { move } = family("smart-speaker", "check cog off plus sparkle x", {
    drawing: (_, m) =>
      (m === "off"
        ? '<rect x="2.42" y="1.79" width="11.53" height="12.42" rx="4.33"/>'
        : '<path d="M7.21 14.21H6.75Q2.42 14.21 2.42 9.88V6.12Q2.42 1.79 6.75 1.79H9.62Q13.95 1.79 13.95 6.12V7.21"/>') +
      '<circle cx="7.16" cy="5.04" r=".92"/><circle cx="6.07" cy="10.07" r="1.41"/>',
  });
  move(2, "16%,49%{transform:scale(.57)}29%,63%{transform:scale(1.21)}");
  move(3, "11%,42%,71%{transform:scale(1.09)}22%,55%,82%{transform:scale(.53)}");
}
{
  const { move } = family("smartphone", "alert bolt check cog down lock off sync up x", {
    drawing: (_, m) =>
      (m === "off"
        ? '<rect x="3.99" y="1.81" width="8.02" height="12.38" rx="3.07"/>'
        : '<path d="M7.21 14.19Q3.99 14.19 3.99 10.97V5.03Q3.99 1.81 7.21 1.81H8.79Q12.01 1.81 12.01 5.03V7.21"/>') +
      '<path d="M6.83 4.41h2.34"/><path d="M1.51 6.71v3.49"/><path d="M14.49 4.01v3.11"/>',
  });
  move(
    [1, 2],
    "11%,32%,57%{transform:translateX(-.41px) rotate(-3deg) scale(.92)}21%,42%,66%{transform:translateX(.39px) rotate(3deg) scale(.93)}78%{transform:none}",
    8,
    8,
  );
  for (let i = 0; i < 2; i++)
    move(
      i + 3,
      `${12 + 6 * i}%,${39 + 6 * i}%,${64 + 6 * i}%{transform:scaleY(.29);opacity:.27}${21 + 6 * i}%,${51 + 6 * i}%,${76 + 6 * i}%{transform:none;opacity:1}`,
    );
}
{
  const { move } = family("smoke-detector", "alert check", {
    drawing:
      '<path d="M1.79 3.02H14.21M3.12 3.02Q3.12 7.03 7.13 7.03H8.87Q12.88 7.03 12.88 3.02"/><path d="M3.87 9.72Q5.28 10.73 6.69 9.72"/><path d="M2.89 12.72Q4.91 14.21 6.93 12.72"/>',
  });
  for (let i = 0; i < 2; i++)
    move(
      i + 2,
      `${11 + i * 9}%,${47 + i * 9}%{opacity:.11;transform:translateY(-.84px) scale(.51)}${28 + i * 9}%,${66 + i * 9}%{opacity:1;transform:translateY(.49px) scale(1.13)}`,
    );
}
// A flex at the ankle raises the toe while the cuff holds its shape.
hinged(
  "sock",
  "check heart plus",
  [
    [0, 0, 0],
    [16, 0.22, 0.13],
    [38, -0.41, -1.74],
    [56, 0.23, -0.29],
    [73, -0.17, -1.22],
    [100, 0, 0],
  ],
  (x, y) => [
    `M6.02 1.94H11.07V6.43Q11.07 6.63 9.31 6.76L${5.46 + x} ${13.37 + y}Q${3.89 + x} ${15.02 + y} ${2.49 + x} ${13.41 + y}Q${1.22 + x} ${11.84 + y} ${2.62 + x} ${10.14 + y}L6.02 6.36Z`,
    `M6.02 4.26H11.07M${2.62 + x} ${10.14 + y}Q${5.52 + x} ${9.91 + y} ${5.46 + x} ${13.37 + y}`,
  ],
);
{
  const { move } = family("socket", "bolt", {
    drawing: (_, mark) =>
      mark === "off"
        ? '<rect x="2.04" y="2.04" width="11.92" height="11.92" rx="4.45"/><path d="M5.93 5.11V7.74"/><path d="M10.07 5.11V7.74"/><circle cx="8" cy="10.84" r=".72" fill="currentColor" stroke="none"/>'
        : '<path d="M7.21 13.96H6.49Q2.04 13.96 2.04 9.51V6.49Q2.04 2.04 6.49 2.04H9.51Q13.96 2.04 13.96 6.49V7.21"/><path d="M5.44 5.11V7.74"/><path d="M9.58 5.11V7.74"/><circle cx="6.34" cy="10.84" r=".72" fill="currentColor" stroke="none"/>',
  });
  for (let j = 0; j < 2; j++)
    move(
      j + 2,
      `${14 + 8 * j}%,${51 + 8 * j}%{transform:scaleY(.24)}${31 + 8 * j}%,${68 + 8 * j}%{transform:scaleY(1.16)}`,
    );
  move(4, "21%,61%{transform:scale(.41)}39%,76%{transform:scale(1.34)}");
}
