import { family } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { score } from "./score.mjs";
import { destination } from "./destinations.mjs";
family("sunglasses", "plus");
{
  const { move } = family("sushi", "heart", {
    drawing:
      '<path d="M7.21 13.94Q1.83 13.94 1.83 8V7.14Q1.83 1.83 7.14 1.83H8Q13.94 1.83 13.94 7.21"/><rect x="4.52" y="4.52" width="4.43" height="4.43" rx="1.04"/><path d="M6.735 4.52V8.95M4.52 6.735H6.735"/>',
  });
  move(
    [2, 3],
    "16%{transform:rotate(-17deg) scale(.81)}38%{transform:rotate(106deg)}55%{transform:rotate(179deg) scale(.79)}78%{transform:rotate(374deg) scale(.91)}100%{transform:rotate(360deg)}",
    6.735,
    6.735,
  );
}
{
  const { move } = family("sync", "alert check clock x", {
    drawing:
      '<g transform="translate(-.21 -.21)"><path d="M2.02 6A3.98 3.98 0 0 1 9.2 3.63M9.2 1.96V3.63H7.19"/><path d="M9.98 6A3.98 3.98 0 0 1 2.8 8.37M2.8 10.04V8.37H4.81"/></g>',
  });
  move(
    [1, 2],
    "12%{transform:rotate(-21deg) scale(.87)}33%{transform:rotate(117deg) scale(.77)}46%{transform:rotate(186deg) scale(.91)}56%{transform:rotate(173deg) scale(.78)}79%{transform:rotate(377deg) scale(.79)}100%{transform:rotate(360deg)}",
    6,
    6,
  );
}
const resize = [
  [0, 0, 0],
  [17, -1.41, 0.58],
  [39, 1.23, -0.48],
  [54, 0.76, 0.15],
  [73, -0.61, 0.42],
  [100, 0, 0],
];
hinged("tab-group", "plus x", resize, (d, h) => [
  "M7.23 13.18H5.07Q1.89 13.18 1.89 10V6Q1.89 2.82 5.07 2.82H10.93Q14.11 2.82 14.11 6V7.27",
  `M${6.53 + d} 2.82V${6.58 + h}H14.11M${10.26 + d * 0.68} 2.82V${6.58 + h}`,
]);
hinged("table", "cog minus plus search x", resize, (d, h) => [
  "M7.19 13.74H4.43Q2.24 13.74 2.24 11.55V4.45Q2.24 2.26 4.43 2.26H11.57Q13.76 2.26 13.76 4.45V7.21",
  `M2.24 ${6.19 + h}H13.76M2.24 ${10.02 - h}H7.25M${6.24 + d * 0.62} 2.26V13.74`,
]);
hinged("tablet", "check cog lock plus search sparkle sync x", resize, (d, h) => {
  const l = 3.04 + 0.76 * d,
    r = 12.96 - 0.76 * d,
    y = 1.73 + 0.54 + h;
  return [
    `M7.21 ${16 - y}H${l + 2.32}Q${l} ${16 - y} ${l} ${13.68 - y}V${y + 2.32}Q${l} ${y} ${l + 2.32} ${y}H${r - 2.32}Q${r} ${y} ${r} ${y + 2.32}V7.24`,
    `M${6.61 + d * 0.54} ${y + 2.48}H${9.39 - d * 0.54}`,
  ];
});
hinged("tablet-smartphone", "check cog down sync", resize, (d, h) => {
  const x = 7.39 + 0.48 * d,
    y = 5.62 + 0.62 * h;
  return [
    `M${x - 1.52} 11.73H4.41Q1.76 11.73 1.76 9.08V4.54Q1.76 1.89 4.41 1.89H7.72Q10.37 1.89 10.37 4.54V${y}`,
    `M7.16 14.11Q${x - 1.52} 14.11 ${x - 1.52} 12.29V${y + 1.52}Q${x - 1.52} ${y} ${x} ${y}H12.68Q14.2 ${y} 14.2 7.23`,
  ];
});
// The eyelet stays on its pin. Foreshorten the tag on each turn
// to leave the corner free for the action.
const swing =
  "14%{transform:rotate(-9deg) scale(.71)}33%{transform:rotate(13deg) scale(.68)}49%{transform:rotate(-7deg) scale(.74)}67%{transform:rotate(7deg) scale(.73)}83%{transform:rotate(-3deg) scale(.88)}";
{
  const { move } = family("tag", "check heart minus plus search sparkle star", {
    drawing:
      '<path d="M6.47 13.02L2.61 9.13Q1.91 8.43 1.91 7.44V4.11Q1.91 1.91 4.11 1.91H7.44Q8.43 1.91 9.13 2.61L13.02 6.47"/><circle cx="4.99" cy="4.99" r="1.06"/>',
  });
  move(1, swing, 4.99, 4.99);
}
export function swingTag(mark) {
  const { move } = score("tag-" + mark, 2540);
  move(2, swing, 7.5, 7.5);
  if (mark === "dollar")
    move(
      [3, 4, 5],
      "18%{transform:scaleX(.64)}37%{transform:scaleX(.18) skewY(-14deg)}53%{transform:none}72%{transform:scaleX(.42) skewY(11deg)}",
      19,
      18,
    );
  else destination(move, mark, 3);
}
for (const mark of "bolt code cog dollar down exclamation pause pin question share".split(
  " ",
))
  swingTag(mark);
