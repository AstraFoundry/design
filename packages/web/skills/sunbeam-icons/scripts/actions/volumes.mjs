import { family } from "./badges.mjs";
import { score, trace, drawSlash } from "./score.mjs";

family("boarding-pass", "clock plus x");
{
  const { move, ink } = family("bomb", "alert x");
  // Light the fuse from its base while the glint crosses the shell.
  trace(move, 2, 16, 22);
  move(
    3,
    "14%{transform:rotate(-18deg)}36%{transform:rotate(32deg)}51%{transform:rotate(-13deg)}72%{transform:rotate(17deg)}",
    10.5,
    13.5,
  );
  ink(
    "M12.93 2.07L13.02 1.29M14.22 2.42L14.83 1.86M14.41 3.82L15.03 4.05",
    "33%{opacity:0;transform:scale(.38)}44%{opacity:1;transform:scale(.92)}54%{opacity:0;transform:scale(.42)}66%{opacity:1;transform:scale(1)}79%{opacity:0;transform:scale(.74)}",
    13.36,
    3.04,
    0.85,
  );
}

// Keep the left edge fixed while the cover swings inwards. The lower
// edge follows the original mark clearance in each drawing.
for (const [mark, end, bottom] of [
  ["check", 13.35, 11.5],
  ["minus", 15.25, 11.75],
  ["plus", 13.75, 11.75],
  ["x", 12.85, 10.85],
  ["", 11.27, 11.49],
]) {
  const cover = (x, y) =>
    `M${bottom} 22L8.5 22C6.643 22 5.464 22 4.732 21.268C4 20.536 4 19.357 4 17.5L4 7.4C4 5.171 4 3.757 4.879 2.879C5.757 2 7.171 2 9.4 2L${x - 3.6} ${y}C${x - 2.114} ${y} ${x - 1.172} ${y} ${x - 0.586} ${y + 0.586}C${x} ${y + 1.172} ${x} ${y + 2.114} ${x} ${y + 3.6}L${x} ${end + y - 2 - (mark === "plus" ? 0.35 * Math.max(0, 20 - x) : 0)}`;
  const { move, ink } = mark
    ? score("book-" + mark, 2740, { separateStrokes: mark === "plus" })
    : family("book", "clock down heart lock search sparkle star", {
        drawing: `<g transform="translate(.5 .5) scale(.625)" stroke-width="2"><path d="M11.48 17H6.5A2.5 2.5 0 0 0 4 19.5"/><path d="${cover(20, 2)}"/></g>`,
      });
  const poses = [
    [0, 20, 2],
    [13, 21.21, 2.92],
    [34, 13.29, 1.55],
    [53, 20.62, 2.61],
    [71, 15.75, 1.75],
    [85, 20.44, 2.19],
    [100, 20, 2],
  ];
  move(2, poses.map(([t, x, y]) => `${t}%{d:path("${cover(x, y)}")}`).join(""));
  // Two lines on the inside leaf appear as the cover opens.
  for (const [j, t] of [
    [0, 18],
    [1, 23],
  ]) {
    const y = 6.7 + j * 3.45;
    const path = mark
      ? `M7.58 ${y}h${3.21 - 0.64 * j}`
      : `M5.24 ${0.5 + 0.625 * y}h${2.01 - 0.4 * j}`;
    ink(
      path,
      `${t}%{opacity:0;transform:scaleX(.31)}${t + 8}%,39%{opacity:1;transform:none}49%{opacity:0;transform:scaleX(.47)}${t + 39}%{opacity:0;transform:scaleX(.31)}${t + 48}%,74%{opacity:1;transform:none}84%{opacity:0;transform:scaleX(.35)}`,
      mark ? 7.58 : 5.24,
      mark ? y : 0.5 + 0.625 * y,
      mark ? 1.58 : 1.06,
    );
  }
  if (mark === "plus") {
    trace(move, 5, 21, 18);
    trace(move, 4, 40, 21);
  }
  if (mark === "minus") trace(move, 4, 22, 37, true);
}
{
  const { move } = family("book-marked", "check plus x");
  move(
    2,
    [
      [0, 12, 11.5],
      [15, 12.8, 6],
      [34, 10.65, 14.04],
      [53, 11.43, 7.81],
      [72, 12.37, 12.36],
      [86, 11.48, 10.26],
      [100, 12, 11.5],
    ]
      .map(
        ([t, x, y]) =>
          `${t}%{d:path("M10 2L${x - 2} ${y}L${x} ${y - 2}L${x + 2} ${y}L14 2")}`,
      )
      .join(""),
  );
}
{
  // Curl the page over the binding. Keep its endpoints on the centrefold.
  const { ink } = family("book-open", "check clock plus star", {
    drawing:
      '<path d="M7.18 5.07Q6.41 3.07 4.71 3.07H2.86Q1.65 3.07 1.65 4.34V10.93Q1.65 12.06 2.87 12.06H4.86Q6.64 12.06 7.18 13.59V5.07Q8.32 3.07 10.31 3.07H13.14Q14.35 3.07 14.35 4.34V7.27"/>',
  });
  // The upper corner crosses first. Keep some width until the
  // lower corner has followed it over the spine.
  const sweep = [
    [0, 6.27, 6.27, 3.2, 0],
    [12, 4.2, 5.31, 2.84, 1],
    [22, 1.64, 3.38, 2.09, 1],
    [30, -1.65, 0.72, 1.85, 1],
    [42, -4.46, -3.13, 2.55, 1],
    [51, -5.42, -5.3, 3.1, 0],
    [54, 6.52, 6.52, 3.13, 0],
    [64, 4.02, 5.02, 2.5, 1],
    [73, 1.37, 3.25, 2.11, 1],
    [80, -1.86, 0.56, 1.84, 1],
    [91, -4.65, -3.55, 2.51, 1],
    [100, -5.34, -5.33, 3.1, 0],
  ];
  ink(
    "M7.18 5.07V13.59",
    sweep
      .map(
        ([t, u, v, h, alpha]) =>
          `${t}%{d:path("M7.18 5.07Q${7.18 + u * 0.24} ${h} ${7.18 + u} ${h}Q${7.18 + u} ${h + 4.4} ${7.18 + v} ${h + 8.3}Q${7.18 + v * 0.32} ${h + 8.3} 7.18 13.59");opacity:${alpha}}`,
      )
      .join(""),
  );
}
{
  const { move } = family("book-stack", "check plus star");
  for (const [i, delay, s] of [
    [3, 0, 1],
    [2, 9, -1],
    [1, 17, 1],
  ])
    move(
      i,
      `${delay + 10}%{transform:translateX(${-s * 1.08}px)}${delay + 27}%{transform:translateX(${s * (i === 3 ? 3.54 : 1.68)}px)}${delay + 43}%{transform:translateX(${-s * 1.32}px)}${delay + 61}%{transform:translateX(${s * 1.16}px)}${delay + 81}%{transform:none}`,
    );
}
{
  const { move } = family("bookmark", "check minus plus x", {
    drawing:
      '<path d="M11.6 7.32V4.5Q11.6 1.92 9.05 1.92H5.65Q3.11 1.92 3.11 4.5V12.95Q3.11 14.7 4.31 13.52L7.38 10.55L9.84 13.01"/>',
  });
  move(
    1,
    [
      [0, 0, 0],
      [15, 0.48, -0.34],
      [33, -0.61, 1.86],
      [52, 0.47, -0.55],
      [70, -0.4, 1.31],
      [84, 0.12, -0.22],
      [100, 0, 0],
    ]
      .map(
        ([t, x, y]) =>
          `${t}%{d:path("M11.6 7.32V4.5Q11.6 1.92 9.05 1.92H5.65Q3.11 1.92 3.11 4.5L${3.11 + x} ${12.95 - y}Q${3.11 + x} ${14.7 - y} ${4.31 + x} ${13.52 - y}L${7.38 + x} ${10.55 - y}L${9.84 + x} ${13.01 - y}")}`,
      )
      .join(""),
  );
}
{
  const { move, mask } = score("bookmark-off", 2740);
  move(
    1,
    "14%{transform:scaleY(.81)}34%{transform:scaleY(1.03)}51%{transform:scaleY(.74)}71%{transform:scaleY(1.02)}",
    12,
    2,
  );
  drawSlash({ move, mask }, 2, 34, 33);
}

for (const side of ["bottom", "left", "right", "top"]) {
  const { move } = score("border-" + side + "-plus", 2720);
  const vertical = ["left", "right"].includes(side);
  const rows = vertical
    ? [[2, 9], [3, 10], [4, 11], [5, 12], [6, 8], [7]]
    : side === "top"
      ? [[2, 3], [4, 5], [6, 9], [10, 14], [11, 13], [12]]
      : [[2, 3], [4, 5], [6, 7], [8, 12], [9, 11], [10]];
  const i = side === "top" ? 7 : 13;
  trace(move, i, 19, 18);
  trace(move, i + 1, 38, 18);
  const offset = ["left", "top"].includes(side) ? -1.6 : 1.6;
  move(
    1,
    `0%,34%,100%{stroke-dasharray:1.4 1.4;stroke-dashoffset:0}53%{stroke-dasharray:1.4 1.4;stroke-dashoffset:${offset}}79%{stroke-dasharray:1.4 1.4;stroke-dashoffset:0}`,
  );
  rows.forEach((points, j) => {
    const t = j * 6;
    move(
      points,
      `${8 + t}%{transform:scale(.43)}${22 + t}%{transform:scale(1.39)}${39 + t}%{transform:scale(.76)}${56 + t}%{transform:none}`,
    );
  });
}
{
  const { move } = family("bot", "alert bolt check cog heart plus sparkle", {
    drawing:
      '<path d="M7.18 12.76H5.55Q2.12 12.76 2.12 9.46V8.24Q2.12 4.65 5.55 4.65H10.45Q13.88 4.65 13.88 7.44"/><path d="M7.11 4.65V1.92"/><circle cx="5.27" cy="8.34" r=".92" stroke="none" fill="currentColor"/><circle cx="8.64" cy="8.34" r=".92" stroke="none" fill="currentColor"/>',
  });
  move(
    2,
    "13%{transform:rotate(-27deg)}33%{transform:rotate(34deg)}46%{transform:rotate(19deg)}61%{transform:rotate(-21deg)}77%{transform:rotate(14deg)}",
    7.11,
    4.65,
  );
  move(
    [3, 4],
    "11%{transform:translateX(-.82px)}18%{transform:translateX(-.82px) scaleY(.19)}23%{transform:translateY(-.18px)}34%,45%{transform:translate(.73px,-.76px)}55%{transform:translate(-.69px,.21px)}66%{transform:translateX(-.68px) scaleY(.16)}72%{transform:translateX(-.64px)}83%{transform:translate(.3px,-.41px)}",
    7,
    8.34,
  );
}
