import { score } from "./score.mjs";

{
  const { move } = score("zero-config", 2230);
  // Release the lock, move both controls to opposite stops, and relock.
  move(
    1,
    "0%,100%{stroke-dasharray:1.18 1.18;stroke-dashoffset:0}17%,68%{stroke-dashoffset:1.16;opacity:0}73%{opacity:1}91%{stroke-dashoffset:0}",
  );
  const stops = [
    [0, 10.5, 5.5],
    [14, 10.5, 5.5],
    [28, 12.48, 5.5],
    [39, 12.48, 3.52],
    [51, 9.52, 3.52],
    [62, 9.52, 6.48],
    [73, 10.5, 5.5],
    [100, 10.5, 5.5],
  ];
  move(
    2,
    stops
      .map(
        ([t, a, b]) =>
          `${t}%{d:path("M8 4H${a - 1.5}M${a + 1.5} 4H14M2 12H${b - 1.5}M${b + 1.5} 12H8")}`,
      )
      .join(""),
  );
  for (let j = 0; j < 2; j++)
    move(
      3 + j,
      stops
        .map(
          (row) =>
            `${row[0]}%{transform:translateX(${+(row[j + 1] - stops[0][j + 1]).toFixed(2)}px)}`,
        )
        .join(""),
    );
}
for (const plus of [true, false]) {
  const { move, carry } = score(plus ? "zoom-in" : "zoom-out", 1990);
  // Keep the grip attached to the moving rim. The symbol magnifies
  // a beat after the glass arrives, as if it just came into focus.
  carry(
    "16%{transform:translate(.61px,.68px) rotate(9deg) scale(.88)}44%,58%{transform:translate(.71px,.49px) rotate(-8deg)}77%{transform:rotate(3deg) scale(.95)}",
    11,
    11,
  );
  const steps = plus
    ? [
        [0, 1],
        [16, 0.8],
        [42, 1.17],
        [58, 1.13],
        [79, 0.93],
        [100, 1],
      ]
    : [
        [0, 1],
        [16, 1.05],
        [42, 0.62],
        [58, 0.67],
        [79, 1.03],
        [100, 1],
      ];
  move(
    2,
    steps
      .map(([t, k]) => {
        const r = +(8.5 * k).toFixed(3);
        const a = +(11 - r).toFixed(3),
          b = +(11 + r).toFixed(3);
        return `${t}%{d:path("M${a} 11A${r} ${r} 0 1 1 ${b} 11A${r} ${r} 0 1 1 ${a} 11Z")}`;
      })
      .join(""),
  );
  move(
    3,
    steps
      .map(([t, k]) => {
        const v = +(11 + (k * 8.5) / Math.SQRT2).toFixed(3);
        return `${t}%{d:path("M${v} ${v}L21 21")}`;
      })
      .join(""),
  );
  const pulse = plus
    ? [
        [0, 4.5],
        [18, 2.5],
        [51, 6.2],
        [64, 5.5],
        [84, 4],
        [100, 4.5],
      ]
    : [
        [0, 4.5],
        [14, 4.9],
        [39, 2.8],
        [56, 1.85],
        [84, 4.85],
        [100, 4.5],
      ];
  move(
    1,
    pulse
      .map(([t, r]) => {
        const a = +(11 - r).toFixed(2),
          b = +(11 + r).toFixed(2);
        const vertical = plus ? `M11 ${a}L11 ${b}` : "";
        return `${t}%{d:path("${vertical}M${a} 11L${b} 11")}`;
      })
      .join(""),
  );
}
