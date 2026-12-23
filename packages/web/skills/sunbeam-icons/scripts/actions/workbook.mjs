import { family } from "./badges.mjs";
import { paper } from "./paperwork.mjs";
import { variants } from "./records.mjs";
import { score, trace } from "./score.mjs";

family(
  "file-diff",
  "clock down info lock minus plus right search sparkle star sync up x",
);
family("file", "down heart info lock minus plus right search sparkle");
{
  const { move } = score("file-dollar", 2610);
  trace(move, 1, 16, 23);
  trace(move, 3, 31, 26);
  // Both terminals belong to one pen stroke. Reveal only after the S.
  move(
    4,
    "12%,56%{opacity:0}64%{opacity:1}73%{transform:scaleY(1.09)}84%{transform:none}",
    12,
    14,
  );
}
{
  const { move } = score("file-spark", 2540);
  trace(move, 2, 24, 39);
  move(
    1,
    "15%{transform:rotate(-19deg) scale(.54)}35%{transform:rotate(88deg) scale(1.02)}51%{transform:rotate(157deg) scale(.62)}72%{transform:rotate(281deg) scale(.91)}100%{transform:rotate(360deg)}",
    19,
    19,
  );
}
{
  // Pan the hill beneath a rising sun. Its left end stays on the
  // bottom of the page and its right end slides down the right edge.
  const hill = (x, y, h) => `M${x} 14.12Q${x + 1.21} ${h} 12.67 ${y}`;
  const { move } = family("file-image", variants, {
    drawing:
      paper +
      `<path d="${hill(5.37, 6.74, 7.59)}"/><circle cx="5.88" cy="6.13" r="1.36"/>`,
  });
  const frames = [
    [0, 5.37, 6.74, 7.59],
    [13, 6.13, 7.13, 9.42],
    [33, 4.68, 6.21, 6.94],
    [51, 5.67, 6.75, 8.89],
    [68, 4.83, 6.43, 7.06],
    [82, 5.72, 7.11, 8.18],
    [100, 5.37, 6.74, 7.59],
  ];
  move(2, frames.map(([t, ...v]) => `${t}%{d:path("${hill(...v)}")}`).join(""));
  move(
    3,
    "13%{transform:translate(.68px,1.45px) scale(.83)}33%{transform:translate(-.75px,-1.29px) scale(.92)}51%{transform:translate(1.23px,.54px) scale(.74)}68%{transform:translate(-.54px,-.85px)}82%{transform:translate(.17px,.39px) scale(.87)}",
  );
}
{
  // Resize the selected row and column together. All grid lines meet
  // the border, even at the extremes of the drag.
  const grid = (x, y) => `M1.99 ${y}H12.67M1.99 10.15H7.21M${x} ${y}V14.12`;
  const { move, dot } = family("file-spreadsheet", "alert check", {
    drawing: paper + `<path d="${grid(5.55, 5.69)}"/>`,
  });
  const stages = [
    [0, 5.55, 5.69],
    [16, 6.82, 5.69],
    [32, 6.82, 4.51],
    [48, 5.03, 4.51],
    [62, 5.03, 6.61],
    [77, 6.19, 6.61],
    [100, 5.55, 5.69],
  ];
  move(2, stages.map(([t, x, y]) => `${t}%{d:path("${grid(x, y)}")}`).join(""));
  dot(
    0,
    0,
    0.98,
    stages
      .map(
        ([t, x, y]) =>
          `${t}%{opacity:${t === 0 || t === 100 ? 0 : 1};transform:translate(${x}px,${y}px)}`,
      )
      .join(""),
  );
}
