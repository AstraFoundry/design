import { score, trace } from "./score.mjs";
{
  const { move } = score("clear-formatting", 2190);
  // Wait for the cross. Remove both serifs as the italic stem
  // straightens, then restore the original letter on the return.
  const poses = [
    [0, 13, 9, 1],
    [21, 13, 9, 1],
    [42, 12, 12, 0],
    [67, 12, 12, 0],
    [83, 13.25, 8.61, 1],
    [100, 13, 9, 1],
  ];
  move(
    3,
    poses
      .map(([t, x, , k]) => `${t}%{d:path("M${x - 6} ${5 + k}V5H${x + 5}V${5 + k}")}`)
      .join(""),
  );
  move(
    4,
    poses
      .map(([t, , x, k]) => `${t}%{d:path("M${x - 2 * k} 19H${x + 2 * k}");opacity:${k}}`)
      .join(""),
  );
  move(5, poses.map(([t, x, b]) => `${t}%{d:path("M${x} 5L${b} 19")}`).join(""));
}
{
  const { move } = score("clipboard-data", 2290);
  const series = [
    [4, 1, 6, 3, 4],
    [1, 6, 2, 5, 1],
    [2, 3, 4, 7, 2],
  ];
  for (const [i, values] of series.entries()) {
    move(
      3 + i,
      values
        .map(
          (v, j) =>
            `${[0, 19 + i * 5, 41 + i * 5, 62 + i * 5, 100][j]}%{d:path("M${9 + 3 * i} 17V${17 - v}")}`,
        )
        .join(""),
    );
  }
}
{
  const { move } = score("clipboard-smile", 2350);
  // Follow a glance with a wink, then a widening smile.
  move(
    1,
    "15%{transform:translate(-1px,-1px)}31%,56%{transform:translate(1px,-1px)}74%{transform:none}",
    10,
    13,
  );
  move(
    2,
    "15%{transform:translate(-1px,-1px)}31%,56%{transform:translate(1px,-1px)}38%,57%{transform:translate(1px,-1px) scale(1.46,.22)}74%{transform:none}",
    14,
    13,
  );
  move(
    3,
    "0%,100%{d:path('M10 16Q12 17.26 14 16')}16%{d:path('M9.4 16Q11 16 13.1 16')}39%,59%{d:path('M9 15Q12.6 20.7 15.5 14.66')}78%{d:path('M9.46 16Q12 18.54 14.54 16')}",
  );
}
{
  const { move, ink } = score("clipboard-text", 2230);
  trace(move, 3, 20, 24);
  trace(move, 4, 49, 26);
  ink(
    "M0 0L1.61 -2.46",
    "12%{opacity:0;transform:translate(9px,12px)}20%{opacity:1;transform:translate(9px,12px)}44%{opacity:1;transform:translate(15px,12px)}49%{opacity:1;transform:translate(9px,16px)}75%{opacity:1;transform:translate(15px,16px)}83%{opacity:0;transform:translate(15.66px,15px)}",
    0,
    0,
    1.73,
  );
}
{
  const { move } = score("clipboard-typography", 2450);
  // Change the type's slant and weight with its baseline held still.
  move(
    [3, 4, 5],
    "14%{transform:skewX(12deg) scale(.82)}33%,49%{transform:skewX(-12deg) scale(.96,1.12);stroke-width:2.26}67%{transform:skewX(6deg) scale(1.12);stroke-width:1.4}81%{transform:none;stroke-width:2.0833}",
    12,
    17,
  );
}
{
  const { move } = score("clothes-rack", 2560);
  // The peg and the curved hooks share the foot as their pivot.
  move(
    [1, 2, 4],
    "16%{transform:rotate(-13deg)}33%{transform:rotate(15deg)}48%{transform:rotate(-9deg)}62%{transform:rotate(6deg)}74%{transform:rotate(-3deg)}84%{transform:rotate(1deg)}",
    12,
    21,
  );
  move(
    3,
    "16%{transform:scaleX(1.28)}33%{transform:scaleX(1.53)}48%{transform:scaleX(1.17)}62%{transform:scaleX(1.08)}",
    12,
    21,
  );
}
