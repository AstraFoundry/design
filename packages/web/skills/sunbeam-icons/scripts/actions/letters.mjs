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

// Leave the neighbouring letters or strokes in place while the pen
// retraces one segment. The leading cap follows the actual contour.
function letter(name, ms, order) {
  const { move } = score(name, ms);
  for (const [i, t, duration, reverse = false] of order) {
    const offset = reverse ? -1.22 : 1.22;
    move(
      i,
      `0%,100%{stroke-dasharray:1.26 1.26;stroke-dashoffset:0}${t}%{opacity:1;stroke-dashoffset:0}${t + 9}%{opacity:0;stroke-dashoffset:${offset}}${t + 12}%{opacity:1}${t + 9 + duration}%{stroke-dashoffset:0;animation-timing-function:linear}`,
    );
  }
}
letter("abc", 2280, [
  [1, 1, 20],
  [2, 2, 27],
  [3, 28, 25],
  [4, 59, 23],
]);
letter("alphabet-arabic", 2480, [
  [2, 1, 22, true],
  [3, 20, 21],
  [1, 42, 13],
  [4, 58, 23],
]);
letter("alphabet-bangla", 2590, [
  [2, 1, 26, true],
  [1, 25, 13],
  [3, 40, 23],
  [4, 65, 14, true],
]);
