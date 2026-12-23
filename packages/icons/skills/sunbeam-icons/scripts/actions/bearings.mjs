import { destination, destinations } from "./destinations.mjs";
import { family } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { score, trace, drawSlash } from "./score.mjs";

family("link-2", "plus x");
{
  const { move } = family("link", "check lock off plus x", {
    drawing: (_, mark) =>
      `<g transform="translate(0 ${mark === "off" ? 3.27 : 0})"><path d="M6.34 2.23H4.91A2.5 2.5 0 0 0 4.91 7.23H6.34"/><path d="M9.66 2.23H11.09A2.5 2.5 0 0 1 11.09 7.23H9.66"/><path d="M5 4.73H11"/></g>`,
  });
  for (const d of [-1, 1])
    move(
      d === -1 ? 1 : 2,
      `12%{transform:translateX(${-d * 0.71}px)}32%{transform:translate(${d * 0.68}px,${-d * 0.38}px) rotate(${d * 33}deg) scale(.78)}46%{transform:translateX(${d * 0.68}px) rotate(${-d * 17}deg) scale(.81)}62%,100%{transform:none}`,
      8 + d * 3.09,
      4.73,
    );
  trace(move, 3, 62, 27);
}
// Keep both side walls seated in the collar while the slanted tip winds down.
hinged(
  "lipstick",
  "check heart plus star",
  [
    [0, 1.94],
    [13, 1.54],
    [36, 5.99],
    [45, 5.51],
    [62, 2.83],
    [76, 3.74],
    [100, 1.94],
  ],
  (y) => [
    `M3.31 9.73V${y + 3.42}Q3.31 ${y + 2.89} 3.77 ${y + 2.56}L7.33 ${y + 0.12}Q8.19 ${y - 0.41} 8.19 ${y + 0.73}V9.73`,
    "M7.26 14.33H3.62Q1.72 14.33 1.72 12.43V11.63Q1.72 9.73 3.62 9.73H8.18",
  ],
);

for (const [mark, first] of [
  ["check", 1],
  ["x", 1],
  ["minus", 2],
  ["plus", 3],
]) {
  const { move } = score("list-" + mark, 2210, { separateStrokes: true });
  for (const [i, w] of [0.31, 0.48, 0.58].entries()) {
    const t = 6 * i;
    move(
      first + i,
      `${15 + t}%{transform:scaleX(${w})}${34 + t}%{transform:scaleX(1.04)}${47 + t}%{transform:scaleX(.76)}${69 + t}%{transform:none}`,
      3,
      12,
    );
  }
  if (first > 1) trace(move, 1, 34, 23);
  if (first === 3) trace(move, 2, 58, 23);
}
{
  const { move } = score("list-ai", 2330);
  for (const i of [1, 2, 3]) {
    const t = 7 * i;
    move(
      i,
      `${7 + t}%{transform:scaleX(.38)}${27 + t}%{transform:scaleX(${i === 1 ? 1.04 : 1.47})}${54 + t}%{transform:none}`,
      9,
      12,
    );
    move(
      i + 3,
      `${3 + t}%{transform:scale(.57)}${19 + t}%{transform:scale(1.51)}${38 + t}%{transform:none}`,
    );
  }
  trace(move, 7, 28, 28);
  trace(move, 8, 58, 12);
  trace(move, 9, 71, 16);
}
{
  const { move } = score("list-search", 2510);
  move(
    [1, 2],
    "15%{transform:translate(-1px,1.7px) rotate(-24deg) scale(.72)}32%{transform:translate(.79px,-2.43px) rotate(23deg) scale(.83)}51%{transform:translate(2.05px,.38px) rotate(-16deg) scale(.71)}69%{transform:translate(-1.73px,1.46px) rotate(19deg) scale(.76)}83%{transform:translate(.38px,-1.26px) rotate(-9deg) scale(.94)}",
    15,
    15,
  );
  move(
    3,
    "21%{transform:scaleX(.41)}41%{transform:scaleX(.92)}53%{transform:scaleX(.73)}76%{transform:none}",
    4,
    6,
  );
  move(
    4,
    "15%{transform:scaleX(.62)}44%{transform:scaleX(1.31)}72%{transform:scaleX(.86)}",
    4,
    12,
  );
  move(
    5,
    "23%{transform:scaleX(.73)}51%{transform:scaleX(1.36)}64%{transform:scaleX(.56)}",
    4,
    18,
  );
}
hinged(
  "litter-box",
  "check clock",
  [
    [0, 7, 4.66],
    [14, 5.12, 3.35],
    [33, 9.18, 5.81],
    [47, 10.13, 4.73],
    [66, 5.91, 5.28],
    [81, 6.41, 3.96],
    [100, 7, 4.66],
  ],
  (x, y) => [
    "M7.22 13.63H3.44L1.56 7.14H14.44M4.79 10.37H7.05",
    `M2.56 7.14Q${(x + 2.56) / 2} ${y - 2.16} ${x} ${y}Q${(x + 13.44) / 2} ${6.63 - y} 13.44 7.14`,
  ],
);
{
  const { move } = family("live", "off");
  move(
    1,
    "11%,44%{transform:scale(.63)}22%,56%{transform:scale(1.31)}35%,71%{transform:scale(.83)}",
    12,
    12,
  );
  move(
    2,
    "12%,48%{transform:scale(.82)}28%,62%{transform:scale(1.12)}38%,77%{transform:none}",
    12,
    12,
  );
  move(
    3,
    "19%,53%{transform:scale(.94)}36%,70%{transform:scale(1.04)}46%,83%{transform:none}",
    12,
    12,
  );
}
{
  const a = score("locate-off", 2430);
  a.move(
    1,
    "14%{transform:rotate(-17deg)}33%{transform:rotate(52deg)}51%{transform:rotate(99deg)}65%,100%{transform:rotate(90deg)}",
    12,
    12,
  );
  a.ink(
    "M10.46 12a1.54 1.54 0 1 0 3.08 0a1.54 1.54 0 1 0 -3.08 0",
    "16%,60%{opacity:0;transform:scale(.46)}32%{opacity:1;transform:scale(1.29)}48%{opacity:1;transform:scale(.81)}",
    12,
    12,
    1.81,
  );
  drawSlash(a, 3, 60, 29);
}

// Bank, pull back, then fly along the diagonal. Leave room for the
// destination, including the highest flame and the widest points of the star.
function navigate(mark) {
  const { move, ink } = score("location-" + mark, 2440);
  move(
    1,
    "15%{transform:translate(-.77px,.74px) rotate(-24deg) scale(.73)}33%{transform:translate(-2.49px,2.89px) rotate(5deg) scale(.63)}53%{transform:translate(2.43px,-1.14px) rotate(0deg) scale(.78)}71%{transform:translate(-.73px,.73px) rotate(-5deg) scale(.92)}84%{transform:rotate(3deg) scale(.95)}",
    9.17,
    9.17,
  );
  ink(
    "M3.76 18.73L7.89 14.6",
    "40%{opacity:0;transform:scale(.17)}54%{opacity:1;transform:none}68%{opacity:0;transform:scale(.21)}",
    3.76,
    18.73,
    1.79,
  );
  return move;
}
for (const mark of destinations()) destination(navigate(mark), mark, 2);
for (const open of [true, false]) {
  const frames = [
    [0, 0],
    [15, 0.11],
    [36, 1],
    [51, 1],
    [68, 0.04],
    [79, 0.23],
    [100, 0],
  ];
  hinged(open ? "lock-open" : "lock", open ? "check" : "off", frames, (t) => {
    const lift = open ? t : 1 - t;
    const y = 4.83 + lift * 0.48;
    return [
      `M4.45 7.27V${y}A3.55 3.55 0 0 1 11.55 ${y}V${y + 1.96 * lift}`,
      "M7.22 14.37H5.33Q2.42 14.37 2.42 11.46V10.18Q2.42 7.27 5.33 7.27H10.67" +
        (open
          ? "H13.11"
          : "Q12.29 7.27 13.17 8.42Q13.58 9.02 13.58 10.18V11.46Q13.58 14.37 10.67 14.37H7.22"),
      `M${(open ? 5.7 : 8) - t * 0.93} ${9.89 + t * 0.93}L${(open ? 5.7 : 8) + t * 0.93} ${11.75 - t * 0.93}`,
    ];
  });
}
