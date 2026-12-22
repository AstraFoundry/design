import { letter } from "./letters.mjs";
import { score } from "./score.mjs";

// Number strokes in the source contours, then give each pen lift its
// own time. Long bowls take more time than the short horizontal bars.
for (const [unit, order] of [
  [
    "cent",
    [
      [1, 20, 42, true],
      [2, 65, 19],
    ],
  ],
  [
    "dollar",
    [
      [1, 19, 49],
      [2, 70, 18],
    ],
  ],
  [
    "euro",
    [
      [1, 18, 38, true],
      [2, 58, 14],
      [3, 74, 13],
    ],
  ],
  [
    "franc",
    [
      [1, 18, 35],
      [2, 56, 12],
      [3, 70, 18],
    ],
  ],
  [
    "lira",
    [
      [1, 18, 38],
      [2, 58, 12],
      [3, 73, 12],
    ],
  ],
  [
    "pound",
    [
      [1, 17, 27, true],
      [2, 44, 17],
      [3, 62, 12],
      [4, 76, 14],
    ],
  ],
  [
    "ruble",
    [
      [1, 17, 50],
      [2, 70, 16],
    ],
  ],
  [
    "rupee",
    [
      [1, 16, 14],
      [2, 32, 15],
      [3, 48, 40],
    ],
  ],
  [
    "won",
    [
      [1, 18, 41],
      [2, 60, 14],
      [3, 76, 14],
    ],
  ],
  [
    "yuan",
    [
      [1, 17, 27],
      [2, 45, 13],
      [3, 60, 15],
      [4, 76, 14],
    ],
  ],
]) {
  const { move } = score("currency-" + unit, order.length === 4 ? 1940 : 1760, {
    separateStrokes: true,
  });
  for (const [i, t, duration, reverse] of order) {
    const sign = reverse ? -1 : 1;
    // Lift the auxiliary strokes before writing the main contour.
    const fade = i === 1 ? t - 1 : 16 - i * 2;
    move(
      i,
      `0%,100%{stroke-dasharray:1.24 1.24;stroke-dashoffset:0;opacity:1}${fade}%,${t}%{opacity:0;stroke-dashoffset:${1.24 * sign}}${t + 4}%{opacity:1}${t + duration}%{stroke-dashoffset:0}`,
    );
  }
}

letter("currency-afghani", 2070, [
  [1, 1, 51],
  [2, 55, 12],
  [3, 71, 14],
]);
letter("currency-bahraini", 2190, [
  [4, 1, 29, true],
  [3, 33, 9],
  [1, 45, 26, true],
  [2, 74, 9],
]);
