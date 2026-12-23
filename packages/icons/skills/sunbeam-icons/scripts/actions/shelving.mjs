import { family } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { score, trace, drawSlash } from "./score.mjs";

family("landmark", "plus search x");
{
  const { move } = family("languages", "check sparkle", {
    drawing:
      '<path d="M5.37 1.55V3.66"/><path d="M1.51 3.66H9.23"/><path d="M7.8 3.66Q6.88 8.87 1.62 12.48"/><path d="M3.11 6.44L7.28 11.59"/><path d="M9.47 7.63L11.96 1.91L14.45 7.31M10.34 5.64H13.54"/>',
  });
  move(1, "14%{transform:scaleY(.59)}26%{transform:none}", 5.37, 3.66);
  move(2, "14%{transform:scaleX(.46)}34%{transform:none}");
  trace(move, 3, 30, 22);
  trace(move, 4, 54, 18);
  move(
    5,
    "16%{transform:translateY(.68px) scale(.68)}35%{transform:scale(1.04)}58%{transform:translateY(-.29px) scale(.73)}78%{transform:none}",
  );
}
// Close the screen toward the keyboard. Both lower corners stay
// fixed as the upper edge foreshortens and moves down.
hinged(
  "laptop",
  "alert check cog down info lock plus search sparkle sync up x",
  [
    [0, 2.63, 0],
    [14, 1.95, 0.15],
    [34, 6.28, 0.41],
    [45, 5.95, 0.38],
    [64, 2.22, -0.19],
    [79, 3.27, 0.29],
    [100, 2.63, 0],
  ],
  (y, w) => [
    `M7.22 10.91H4.67Q2.66 10.91 2.66 8.9L${2.66 + w} ${y + 1.73}Q${2.66 + w} ${y} ${4.39 + w} ${y}H${11.61 - w}Q${13.34 - w} ${y} ${13.34 - w} ${y + 1.73}L13.34 8.9`,
    "M1.52 13.68H7.24",
  ],
);
{
  const { move } = family("laundry-basket", "check", {
    drawing:
      '<path d="M7.21 13.85H3.43L1.54 5.79H14.46L14.14 7.23M5.22 8.44L5.7 11.23"/><path d="M3.53 5.79Q3.53 2.03 7.23 3.13Q10.64 .53 12.47 5.79"/>',
  });
  move(
    2,
    "14%{transform:scaleY(.39)}33%{transform:scaleY(1.19)}47%{transform:scaleY(.73)}64%{transform:scaleY(1.08)}81%{transform:scaleY(.83)}",
    8,
    5.79,
  );
}
{
  const { move } = family("layers", "check lock minus plus search x", {
    drawing:
      '<path d="M1.63 4.89L7.31 1.96Q8 1.61 8.69 1.96L14.37 4.89L8.69 7.82Q8 8.17 7.31 7.82Z"/><path d="M1.95 8.19L7.27 10.94"/><path d="M1.95 11.26L7.27 14.01"/>',
  });
  // Shift the three sheets out of register in sequence.
  for (const [i, dx] of [
    [1, -0.26],
    [2, 0.82],
    [3, 1.41],
  ])
    move(
      i,
      `16%{transform:translate(${dx * 0.31}px,.41px)}36%{transform:translate(${dx}px,-.56px)}53%{transform:translate(${dx * 0.6}px,-.38px)}72%{transform:translate(${-dx * 0.21}px,.51px)}`,
    );
}
hinged(
  "layout-dashboard",
  "cog plus",
  [
    [0, 7.24, 8.97, 5.17],
    [16, 6.53, 8.28, 6.09],
    [34, 4.17, 6.24, 6.71],
    [49, 4.74, 7.37, 5.54],
    [69, 7.17, 10.12, 4.67],
    [81, 6.43, 9.33, 5.49],
    [100, 7.24, 8.97, 5.17],
  ],
  (x, y, v) => [
    "M7.31 13.64H4.34Q1.64 13.64 1.64 10.94V5.06Q1.64 2.36 4.34 2.36H11.66Q14.36 2.36 14.36 5.06V7.31",
    `M${x} 2.36V13.64M1.64 ${y}H${x}M${x} ${v}H14.36`,
  ],
);
{
  const { move, ink } = score("layout-sidebar-right", 2440);
  move(
    2,
    "15%{transform:translateX(2.1px)}36%,51%{transform:translateX(-4.77px)}68%{transform:translateX(.79px)}82%{transform:translateX(-.36px)}",
  );
  for (const [i, w] of [3.41, 2.39, 3.24].entries()) {
    const k = 4 * i;
    ink(
      `M13.59 ${8.04 + i * 3.96}h${w}`,
      `${27 + k}%,58%{opacity:0;transform:scaleX(.19)}${35 + k}%,51%{opacity:1;transform:none}`,
      13.59,
      12,
      1.65,
    );
  }
}
{
  const { move } = family("library", "check heart plus search sparkle star", {
    drawing:
      '<path d="M4.78 14.19H3.09Q1.62 14.19 1.62 12.72V3.28Q1.62 1.81 3.09 1.81H3.31Q4.78 1.81 4.78 3.28ZM4.78 5.07H6.19Q7.26 5.07 7.26 6.14V14.19H4.78"/><rect x="9.78" y="2.61" width="2.88" height="5.02" rx="1.11"/>',
  });
  move(
    2,
    "14%{transform:rotate(-16deg)}31%{transform:rotate(17deg)}51%{transform:rotate(-13deg)}68%{transform:rotate(11deg)}82%{transform:rotate(-4deg)}",
    11.22,
    7.63,
  );
}
{
  const { move, ink } = family("light-switch", "check clock off", {
    drawing: (_, mark) =>
      `<path d="M7.24 14.13H4.35Q1.79 14.13 1.79 11.57V4.43Q1.79 1.87 4.35 1.87H11.65Q14.21 1.87 14.21 4.43V7.27${mark === "off" ? "V11.57Q14.21 14.13 11.65 14.13H7.24" : ""}"/><rect x="3.96" y="4.13" width="4.28" height="7.74" rx="2.14"/><path d="M6.07 6.27h.06" stroke-width="1.66"/>`,
  });
  move(
    3,
    "13%{transform:translateY(.27px)}24%,57%{transform:translateY(3.46px)}68%{transform:translateY(-.23px)}79%{transform:none}",
  );
  ink(
    "M10.52 4.61V6.41",
    "15%,64%{opacity:0;transform:scaleY(.36)}25%,55%{opacity:1;transform:none}",
    10.52,
    5.51,
    0.96,
  );
}
{
  const { move, ink } = family("lightbulb", "bolt check plus sparkle", {
    drawing:
      '<path d="M5.16 10.44C5.16 8.7 2.87 8.78 2.87 5.89A4.24 4.24 0 1 1 11.35 5.89Q11.35 6.68 11.02 7.26M5.16 10.44V12.37Q5.16 14.31 7.24 14.31M5.16 11.93H7.29"/><path d="M5.46 5.62L7.11 7.59L8.76 5.62"/>',
  });
  move(
    2,
    "12%,43%{transform:scale(.49)}27%,61%{transform:scale(1.17)}75%{transform:scale(.75)}",
    7.11,
    7.59,
  );
  ink(
    "M12.94 3.37L14.26 2.45",
    "8%,44%,79%{opacity:0;transform:scale(.43)}25%,61%{opacity:1;transform:none}",
  );
  const a = score("lightbulb-off", 2410);
  a.ink(
    "M9.58 8.53L12 11.26L14.42 8.53",
    "9%,42%,63%{opacity:0;transform:scale(.48)}27%,53%{opacity:1;transform:none}",
    12,
    11.26,
    1.89,
  );
  drawSlash(a, 3, 64, 25);
}
{
  const { move } = family("link-2", "check", {
    drawing:
      '<path d="M4.84 7.25L3.15 8.94A2.84 2.84 0 0 0 7.17 12.96L8.86 11.27"/><path d="M7.14 4.95L8.83 3.26A2.84 2.84 0 0 1 12.85 7.28L11.16 8.97"/><path d="M5.85 10.26L10.15 5.96"/>',
  });
  for (const dir of [-1, 1])
    move(
      dir === -1 ? 1 : 2,
      `13%{transform:translate(${-dir * 0.82}px,${dir * 0.82}px)}32%,46%{transform:translate(${dir * 0.73}px,${-dir * 0.73}px) rotate(${dir * 24}deg) scale(.76)}62%,100%{transform:none}`,
      8 + dir * 2.84,
      8.11 - dir * 2.84,
    );
  trace(move, 3, 62, 27);
}
