import outline from "../data/outline.json" with { type: "json" };
import { score } from "./score.mjs";

// The numbers describe relative pen travel. A short pause separates
// strokes within a letter, and a longer lift separates letters.
const letters = {
  a: [14, 3],
  b: [6, 8, 8],
  c: [13],
  d: [18],
  e: [12, 3],
  g: [15],
  h: [6, 6, 3],
  i: [6],
  j: [12],
  l: [9],
  m: [20],
  n: [19],
  o: [16],
  p: [6, 8],
  q: [17, 3],
  r: [6, 8, 4],
  s: [-17],
  t: [3, 6],
  u: [14],
  v: [13],
  x: [7, 7],
  z: [13],
};
const languageLabels = {
  "math-sec": [[-17], [12, 3], [13]],
  "math-sin": [[-17], [8], [24]],
  "math-tg": [[4, 8], [15]],
  "math-cos": [[13], [16], [-17]],
  "math-ctg": [[13], [4, 8], [15]],
  "math-integral": [[-25]],
  "math-integrals": [[-25], [-25]],
  "math-pi": [[-16], [16], [16]],
  "math-not": [[19]],
  language: [
    [1.5, 7, 9, 8],
    [17, 6],
  ],
  "language-hiragana": [
    [7, 8, 22],
    [17, 6],
  ],
  "language-katakana": [
    [11, 6],
    [17, 6],
  ],
};
for (const name of Object.keys(outline).filter(
  (key) =>
    key.startsWith("file-type-") ||
    key.startsWith("http-") ||
    Object.hasOwn(languageLabels, key),
)) {
  const skip = name.startsWith("file-type-") ? 2 : 0;
  const suffix = skip ? name.slice(10) : name.slice(5, 8);
  const strokes = languageLabels[name] ?? [...suffix].map((c) => letters[c]);
  const order = [];
  let time = 0;
  for (const glyph of strokes) {
    for (const travel of glyph) {
      const end = time + Math.abs(travel);
      order.push([time, end, travel < 0]);
      time = end + 1.55;
    }
    time += 1.65;
  }
  const model = [...outline[name].matchAll(/<path d="([^"]+)"/g)]
    .slice(skip)
    .map(([, d]) => d);
  if (order.length !== model.length) throw Error("Missing letter stroke in " + name);
  const { move, ink } = score(name, Math.round(1780 + time * 14));
  // Keep the label legible. Union all the guide strokes before
  // fading them so that crossing diagonals never produce bright spots.
  const guideAt = name.startsWith("math-") ? 5 : 13;
  ink(
    model.join(""),
    `0%{opacity:0}${guideAt}%,86%{opacity:.36}97%{opacity:0}`,
    12,
    12,
    2.0833,
  );
  const at = (t) => Math.round(120 + (765 * t) / time) / 10;
  for (const [j, [start, end, reverse]] of order.entries()) {
    move(
      j + 1 + skip,
      `0%,100%{stroke-dasharray:2.2 2.2;stroke-dashoffset:0}11%,${at(start)}%{stroke-dashoffset:${reverse ? -1.6 : 2.8};animation-timing-function:cubic-bezier(.27,.12,.38,.96)}${at(end)}%{stroke-dashoffset:0}`,
    );
  }
}
