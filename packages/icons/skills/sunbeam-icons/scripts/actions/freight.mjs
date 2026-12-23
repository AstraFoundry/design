import { family } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { score, pose, drawSlash } from "./score.mjs";
import { destination } from "./destinations.mjs";

const travel = [
  [0, 0],
  [15, -0.57],
  [34, 1.21],
  [48, 0.59],
  [65, -0.88],
  [82, 0.37],
  [100, 0],
];
hinged("toolbox", "check lock plus search", travel, (d) => {
  const y = 6.21 - d * 0.46;
  return [
    `M7.23 13.17H4.13Q1.92 13.17 1.92 10.96V${y + 1.96}Q1.92 ${y} 3.88 ${y}H12.12Q14.08 ${y} 14.08 7.34M1.92 ${y + 2.68}H7.42`,
    `M5.27 ${y}V${y - 1.16}Q5.27 ${y - 2.87 - d * 0.44} 7 ${y - 2.87 - d * 0.44}H9Q10.73 ${y - 2.87 - d * 0.44} 10.73 ${y - 1.16}V${y}`,
    `M5.19 ${y + 2.68}v1.41`,
  ];
});
{
  const { move } = family("toy-robot", "heart star", {
    drawing:
      '<path d="M7.31 9.82H3.83Q1.87 9.82 1.87 7.86V5.92Q1.87 3.96 3.83 3.96H10.94Q12.9 3.96 12.9 5.92V7.21M4.23 9.82V13.84H7.22M1.83 11.98V13.53"/><path d="M7.38 3.96V1.61"/><path d="M5.11 6.43v.83M9.11 6.43v.83"/>',
  });
  move(
    2,
    "13%{transform:rotate(-42deg)}34%{transform:rotate(34deg)}52%{transform:rotate(-19deg)}72%{transform:rotate(13deg)}",
    7.38,
    3.96,
  );
  move(
    3,
    "17%{transform:translateX(-.74px)}35%{transform:translateX(1.14px)}52%,68%{transform:scaleY(.11)}60%,77%{transform:none}",
  );
}
{
  const { move, ink } = family("trackpad", "check cog", {
    drawing:
      '<path d="M7.22 13.14H5.32Q1.84 13.14 1.84 9.66V6.34Q1.84 2.86 5.32 2.86H10.68Q14.16 2.86 14.16 6.34V7.23"/><path d="M1.84 9.67H7.71M5.12 9.67V13.14"/>',
  });
  move(2, "13%,53%{transform:scaleX(.79)}32%,74%{transform:none}", 1.84, 9.67);
  ink(
    "M4.81 7.39l2.14-2.13",
    "12%,49%,83%{opacity:0;transform:translate(-.51px,.58px) scale(.41)}31%,66%{opacity:1;transform:translate(1.4px,.06px)}",
  );
}
for (const tram of [false, true])
  hinged(
    tram ? "tram" : "train",
    tram ? "check clock" : "alert check clock",
    travel,
    (d) => {
      const l = 2.92 + 0.51 * d,
        r = l + 10.16,
        y = tram ? 4.43 : 1.74;
      return [
        `M7.21 12.17H${l + 2.26}Q${l} 12.17 ${l} 9.91V${y + 2.18}Q${l} ${y} ${l + 2.18} ${y}H${r - 2.18}Q${r} ${y} ${r} ${y + 2.18}V7.17M${l} 7.17H${r}M${l + 2.26} 12.17L${l + 0.69 - d * 0.51} 14.36`,
        `M${l + 2.45} 9.64h${0.77 + 0.43 * d}`,
        tram ? `M${l + 5.08} ${y}L8 1.74M5.28 1.74H10.72` : `M${l + 3.18} 4.34h3.8`,
      ];
    },
  );
{
  const { move } = family("trash", "clock x", {
    drawing:
      '<path d="M3.47 5.33L4.11 12.11Q4.29 14.04 6.22 14.04H7.24M11.84 5.33L11.65 7.28"/><path d="M1.84 5.33H13.47M5.57 5.33V3.97Q5.57 2.51 7.03 2.51H8.28Q9.74 2.51 9.74 3.97V5.33"/><path d="M6.74 8.27V11.1"/>',
  });
  move(
    2,
    "13%{transform:rotate(3deg)}32%,48%{transform:rotate(-19deg)}65%{transform:rotate(2deg)}79%{transform:rotate(-4deg)}",
    3.47,
    5.33,
  );
  move(3, "32%{transform:scaleY(.39)}57%{transform:none}", 6.74, 11.1);
}
hinged("treemap", "plus search sparkle x", travel, (d) => {
  const x = 6.32 + d * 0.73,
    y = 6.16 + d * 0.73;
  return [
    "M7.26 13.88H4.62Q2.12 13.88 2.12 11.38V4.62Q2.12 2.12 4.62 2.12H11.38Q13.88 2.12 13.88 4.62V7.21",
    `M${x} 2.12V13.88M${x} ${y}H13.88M10.23 ${y}V7.49`,
  ];
});
for (const up of [false, true]) {
  hinged(
    up ? "trending-up" : "trending-down",
    up ? "check plus sparkle" : "alert plus x",
    travel,
    (d) => {
      const x = 13.18 + d * 0.91,
        y = (up ? 2.92 : 6.93) + (up ? -0.59 : 0.33) * d;
      return [
        `M1.71 ${up ? 12.17 : 3.12}L5.76 ${(up ? 7.42 : 7.13) - d}L${up ? 7.58 : 8.62} ${(up ? 8.91 : 4.89) - 0.67 * d}L${x} ${y}`,
        `M${x - 3.14} ${y}H${x}V${y + (up ? 3.14 : -3.14)}`,
      ];
    },
  );
}
pose("trending-up-down", 2630, travel, (d) => {
  const x = 21 + d * 0.71,
    y = 3 - d * 0.61,
    u = 18 - d * 1.33,
    v = 22 - d * 0.42;
  return [
    `M2 14L6 10L10 14L${x} ${y}`,
    `M${x - 5} ${y}H${x}V${y + 5}`,
    `M13 17L${u} ${v}`,
    `M${u - 5} ${v}H${u}V${v - 5}`,
  ];
});

for (const mark of ["minus", "plus"]) {
  const { move } = score("triangle-" + mark, 2460);
  move(
    2,
    "16%{transform:scaleX(.47)}35%{transform:translateY(1.83px)}57%{transform:scaleX(.57)}77%{transform:translateY(-.71px)}",
  );
  if (mark === "plus")
    move(
      3,
      "16%{transform:scaleY(.24)}35%{transform:translateY(1.83px) scaleY(.83)}57%{transform:scaleY(.46)}77%{transform:translateY(-.71px) scaleY(.68)}",
    );
}
pose("triangle-right", 2350, travel, (d) => {
  const h = 1.48 * d,
    w = 1.22 * d;
  return [
    `M4 ${5.31 + h}C4 ${3.516 + h} 4 ${2.71 + h} 4.617 ${2.455 + h}C5.235 ${2.199 + h} 5.804 ${2.769 + h} 7.073 ${4.037 + h}L${19.963 - w} 16.927C${21.231 - w} 18.196 ${21.801 - w} 18.765 ${21.545 - w} 19.383C${21.29 - w} 20 ${20.484 - w} 20 ${18.69 - w} 20L7.6 20C6.114 20 5.172 20 4.586 19.414C4 18.828 4 17.886 4 16.4Z`,
  ];
});
{
  const { move, ink } = family("trophy", "check star", {
    drawing:
      '<path d="M3.81 3.16H9.78V5.26Q9.78 8.43 6.795 9.31Q3.81 8.43 3.81 5.26ZM3.81 4.29H1.47Q1.47 7.39 4.22 7.39M9.78 4.29H12.12Q12.12 6.61 9.59 6.61"/><path d="M6.795 9.31V13.69M4.18 13.69H7.22"/>',
  });
  const rise =
    "14%{transform:scaleY(.94)}34%{transform:scaleY(1.09)}48%{transform:scaleY(.96)}71%{transform:scaleY(1.06)}";
  move([1, 2], rise, 6.795, 13.69);
  ink("M12.01 2.19l.94-.87", "18%,48%,78%{opacity:0}31%,62%{opacity:1}");
}
{
  const { move } = family("truck", "alert check clock plus search x", {
    drawing:
      '<path d="M3.23 10.82H1.92V5.26Q1.92 3.38 3.8 3.38H8.34V8.07M6.95 10.82H7.07M8.34 4.39H11.84L13.94 6.87H8.34"/><circle cx="5.09" cy="10.82" r="1.86"/><path d="M1.43 13.98H6.83"/>',
  });
  move(
    [1, 2],
    "14%{transform:translateX(-.33px) scale(.94)}37%{transform:translateX(.24px) rotate(-5deg)}54%{transform:translateX(-.16px) scale(.91)}71%{transform:translateX(.06px) rotate(-3deg)}",
    5.09,
    10.82,
  );
  move(3, "14%,52%{transform:scaleX(.21)}33%,71%{transform:none}", 1.43, 13.98);
}
{
  const { move } = score("truck-delivery-pin", 2640);
  move(
    [1, 2, 3, 4, 5, 6],
    "16%{transform:translateX(-.47px) scale(.93)}36%{transform:translateX(.96px) rotate(-6deg) scale(.88)}57%{transform:translateX(-.34px)}74%{transform:rotate(-4deg) scale(.94)}",
    7,
    17,
  );
  move(7, "11%,49%{transform:scaleX(.16)}31%,72%{transform:none}", 3, 9);
  destination(move, "pin", 8);
}
const tune = [
  [0, 0],
  [17, -1.84],
  [36, 1.61],
  [53, -0.92],
  [71, 0.74],
  [100, 0],
];
hinged("tv", "check clock heart", tune, (d) => [
  "M7.21 13.81H4.43Q1.85 13.81 1.85 11.23V8.43Q1.85 5.85 4.43 5.85H11.57Q14.15 5.85 14.15 7.24",
  `M${4.78 + d} 1.89L8 5.85L${11.22 + d} 1.89`,
]);
{
  const action = pose("tv-off", 2610, tune, (d) => [`M${8 + d} 3L12 8L${16 + d} 3`], [2]);
  drawSlash(action, 3, 33, 44);
}
