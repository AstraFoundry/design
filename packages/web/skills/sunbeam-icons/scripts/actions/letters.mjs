import outline from "../data/outline.json" with { type: "json" };
import { score } from "./score.mjs";

{
  const { move } = score("a-b", 2190);
  // Compare A, then B. The divider yields toward the smaller label.
  for (const [part, x, d] of [
    [1, 5.5, 1],
    [3, 18.5, -1],
  ]) {
    const expand = `translateX(${d * 1.95}px) scale(1.39)`;
    const shrink = `translateX(${-d * 0.78}px) scale(.61)`;
    move(
      part,
      `20%,34%{transform:${d === 1 ? expand : shrink}}46%{transform:none}60%,74%{transform:${d === 1 ? shrink : expand}}88%{transform:scale(1.05)}`,
      x,
      12,
    );
  }
  move(
    2,
    "20%,34%{transform:translateX(2.8px)}46%{transform:scaleY(.68)}60%,74%{transform:translateX(-2.8px)}88%{transform:scaleY(.97)}",
    12,
    12,
  );
}

// The faint model is one compound path, including every crossing.
// Hide the pen as a group before resetting its dash, then trace over
// that model. Only the active stroke advances at each pen lift.
export function letter(name, ms, order) {
  const { move, carry, ink } = score(name, ms);
  const model = [...outline[name].matchAll(/<path d="([^"]+)"/g)].map(([, d]) => d);
  if (model.length !== order.length) throw Error("Missing stroke in " + name);
  ink(model.join(""), "8%,89%{opacity:.36}98%{opacity:0}", 12, 12, 2.0833);
  carry("0%,12%,100%{opacity:1}8%,10%{opacity:0}", 12, 12);
  for (const [i, t, duration, reverse = false] of order) {
    // Start wholly in the gap, including the leading round cap.
    const offset = reverse ? -1.12 : 1.38;
    const start = 12 + Math.round(t * 0.94);
    const end = start + Math.round(duration * 0.94);
    move(
      i,
      `0%,8%,100%{stroke-dasharray:1.26 1.26;stroke-dashoffset:0}10%,${start}%{stroke-dashoffset:${offset};animation-timing-function:cubic-bezier(.32,.1,.29,.97)}${end}%{stroke-dashoffset:0}`,
    );
  }
}
letter("abc", 2280, [
  [1, 1, 16],
  [2, 17, 10],
  [3, 28, 25],
  [4, 59, 23],
]);
letter("alphabet-arabic", 2480, [
  [2, 1, 18, true],
  [3, 20, 21],
  [1, 42, 13],
  [4, 58, 23],
]);
letter("alphabet-bangla", 2590, [
  [2, 1, 24, true],
  [1, 25, 13],
  [3, 40, 23],
  [4, 65, 14, true],
]);

// 中 starts at the left edge, folds across the top and down,
// closes the bottom and finishes with the full vertical stroke.
letter("alphabet-chinese", 2310, [
  [1, 1, 11],
  [2, 14, 25],
  [3, 40, 13],
  [4, 57, 22],
]);
letter("alphabet-cyrillic", 2160, [
  [1, 3, 33],
  [2, 41, 38],
]);
letter("alphabet-devanagari", 2530, [
  [3, 1, 24],
  [4, 25, 12],
  [2, 40, 15],
  [1, 57, 22],
]);
letter("alphabet-georgian", 2350, [
  [1, 3, 28],
  [3, 32, 16, true],
  [2, 49, 29],
]);
letter("alphabet-greek", 2360, [
  [2, 1, 22],
  [1, 23, 15],
  [3, 40, 39],
]);
letter("alphabet-hebrew", 2160, [
  [2, 1, 17, true],
  [1, 20, 25],
  [3, 49, 24, true],
]);
letter("alphabet-japanese", 2470, [
  [1, 2, 13],
  [2, 17, 19],
  [3, 39, 43],
]);
letter("alphabet-korean", 2160, [
  [1, 2, 29],
  [2, 30, 23],
  [3, 57, 15],
]);
letter("alphabet-latin", 2230, [
  [1, 2, 27],
  [2, 29, 16],
  [3, 46, 33],
]);
letter("alphabet-polish", 2370, [
  [1, 1, 23],
  [4, 25, 11],
  [2, 40, 17],
  [3, 59, 14, true],
]);
letter("alphabet-runes", 2310, [
  [3, 2, 31],
  [1, 35, 19, true],
  [2, 57, 18],
]);

letter("alphabet-ethiopic", 1810, [[1, 2, 78]]);
letter("alphabet-thai", 1970, [[1, 1, 81]]);
{
  const { move } = score("alt", 1920);
  // Keys depress from left to right and release together.
  for (const [i, x, t] of [
    [[1, 2], 6, 5],
    [3, 13, 22],
    [[4, 5], 18, 39],
  ]) {
    move(
      i,
      `${t}%{transform:none}${t + 10}%{transform:translateY(1.5px) scaleY(.57)}${t + 16}%,62%{transform:translateY(.7px) scaleY(.69)}78%{transform:translateY(-1.35px) scaleY(1.09)}90%{transform:translateY(.38px)}`,
      x,
      16,
    );
  }
}
