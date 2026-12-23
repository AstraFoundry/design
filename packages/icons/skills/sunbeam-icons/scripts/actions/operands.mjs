import outline from "../data/outline.json" with { type: "json" };
import { score, trace } from "./score.mjs";
// X uses its two independent ink strokes. Write the fork of each
// y first, then bring the descender through that junction.
for (const name of [
  "x-divide-y",
  "x-floor-divide-y",
  "x-minus-y",
  "x-plus-y",
  "xy",
  "y-minus-y",
  "y-plus-y",
]) {
  const { move, ink } = score("math-" + name, 2690);
  const both = name.startsWith("y");
  const divided = name.includes("divide"),
    floor = name.includes("floor"),
    plus = name.includes("plus");
  const left = (plus && !both) || name === "xy" ? 1 : 3;
  const paths = [...outline["math-" + name].matchAll(/<path d="([^"]+)"/g)].map(
    (m) => m[1],
  );
  const guide = (both || floor ? [1, 2, left, 4] : [left, 4])
    .map((i) => paths[i - 1])
    .join("");
  ink(guide, "0%{opacity:0}9%,81%{opacity:.36}96%{opacity:0}", 12, 12, 2.0833);
  if (both) {
    trace(move, 1, 13, 12);
    trace(move, 2, 27, 17);
  }
  trace(move, left, 46, 12);
  trace(move, 4, 60, 22);
  if (divided) {
    if (floor) {
      trace(move, 1, 15, 28, true);
      trace(move, 2, 32, 26, true);
    } else
      move(
        5,
        "14%{transform:scaleX(.34)}33%{transform:scaleX(1.24)}49%{transform:scaleX(.76)}68%{transform:scaleX(1.07)}",
      );
  } else if (name !== "xy") {
    move(
      5,
      "17%{transform:scaleX(.53)}37%{transform:scaleX(1.16)}54%{transform:scaleX(.72)}73%{transform:scaleX(1.07)}",
    );
    if (plus) trace(move, 6, 28, 19);
  }
}
{
  const { move } = score("math-symbols", 2600);
  trace(move, 6, 14, 17);
  trace(move, 5, 33, 16);
  trace(move, 9, 48, 19);
  for (const i of [7, 8])
    move(
      i,
      `${i * 6}%{transform:scale(.37)}${i * 6 + 15}%{transform:scale(1.63)}${i * 6 + 29}%{transform:scale(.74)}`,
    );
}
{
  const { move } = score("matrix", 2540);
  for (const [i, j] of [8, 9, 7, 5, 6, 4, 1, 2, 3].entries()) {
    const t = 4 + (Math.floor(i / 3) + (i % 3)) * 10;
    move(
      j,
      `${t}%{transform:none}${t + 11}%{transform:translateY(-.64px) scale(1.48)}${t + 24}%{transform:translateY(.54px) scale(.48)}${t + 38}%{transform:scale(1.09)}${t + 48}%{transform:none}`,
    );
  }
  for (const j of [10, 11])
    move(
      j,
      `19%{transform:translateX(${j === 10 ? -1.2 : 1.2}px) scaleY(.85)}42%{transform:scaleY(1.16)}64%{transform:scaleY(.91)}`,
    );
}
