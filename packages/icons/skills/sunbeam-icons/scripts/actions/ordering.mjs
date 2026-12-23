import { score, trace } from "./score.mjs";
import outline from "../data/outline.json" with { type: "json" };
// The first row is written before the second. Follow the pen with
// the sorting arrow rather than turning the letters upside down.
for (const descending of [false, true])
  for (const numeric of [false, true]) {
    const name =
      "sort-" +
      (descending ? "descending" : "ascending") +
      "-" +
      (numeric ? "numbers" : "letters");
    const { move, ink } = score(name, 2900);
    const order = numeric
      ? descending
        ? [4, 5, 3]
        : [3, 4, 5]
      : descending
        ? [3, 1, 2]
        : [1, 2, 3];
    const times = numeric
      ? descending
        ? [17, 35, 47, 79]
        : [17, 46, 64, 79]
      : descending
        ? [17, 43, 68, 79]
        : [17, 39, 49, 79];
    const ds = [...outline[name].matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]);
    ink(
      order.map((i) => ds[i - 1]).join(""),
      "0%{opacity:0}13%,78%{opacity:.36}94%{opacity:0}",
      12,
      12,
      2.0833,
    );
    for (const [k, i] of order.entries())
      trace(move, i, times[k], times[k + 1] - times[k] - 1);
    move(
      numeric ? [1, 2] : [4, 5],
      "16%{transform:translateY(-3.21px) scale(.83,.62)}36%{transform:translateY(-1.31px) scale(1.12,.87)}57%{transform:translateY(3.14px) scale(.89,.79)}72%{transform:translateY(-1px) scale(.94)}84%{transform:translateY(.77px)}",
      7,
      12,
    );
  }
{
  const { move } = score("sort-descending", 2670);
  for (const [j, i] of [1, 2, 3].entries()) {
    const t = j * 10;
    move(
      i,
      `${t + 12}%{transform:scaleX(.37)}${t + 27}%{transform:scaleX(1.21)}${t + 46}%{transform:scaleX(.73)}${t + 59}%{transform:scaleX(1.04)}${t + 71}%{transform:none}`,
      4,
      6 * i,
    );
  }
  move(
    [4, 5],
    "14%{transform:translateY(-2.13px) scale(.89,.64)}34%{transform:translateY(1.94px) scale(.94,1.12)}51%{transform:translateY(-1.12px) scale(.94,.79)}72%{transform:translateY(1.09px)}",
    18,
    12,
  );
}
{
  const { move, ink } = score("source-code", 2720);
  for (const i of [2, 3]) {
    const s = i === 2 ? 1 : -1;
    move(
      i,
      `16%{transform:translate(${0.68 * s}px,-.66px) scale(.71)}33%{transform:translateX(${-0.64 * s}px) scale(1.21)}49%{transform:translateX(${0.62 * s}px) scale(.86)}68%{transform:translateX(${-0.31 * s}px) scale(1.03)}`,
    );
  }
  for (const [j, d] of ["M10 13h6", "M10 16.27h4"].entries())
    ink(
      d,
      `${18 + j * 16}%{opacity:0;transform:scaleX(.12)}${35 + j * 16}%{opacity:.84;transform:scaleX(1)}${57 + j * 14}%{opacity:.84;transform:scaleX(1)}${71 + j * 14}%{opacity:0;transform:scaleX(.17)}`,
      10,
      13,
      1.77,
    );
}
for (const h of [false, true]) {
  const { move } = score("spacing-" + (h ? "horizontal" : "vertical"), 2660);
  for (const i of [1, 2]) {
    const s = i === 1 ? 1 : -1;
    const slide = (x) => `translate${h ? "X" : "Y"}(${s * x}px)`;
    move(
      i,
      `14%{transform:${slide(-0.82)}}31%{transform:${slide(2.27)}}49%{transform:${slide(-0.91)}}67%{transform:${slide(1.74)}}83%{transform:${slide(-0.51)}}`,
    );
  }
  move(
    3,
    `14%{transform:scale${h ? "Y" : "X"}(.51)}33%{transform:scale${h ? "Y" : "X"}(1.64)}53%{transform:scale${h ? "Y" : "X"}(.71)}72%{transform:scale${h ? "Y" : "X"}(1.26)}`,
  );
}
