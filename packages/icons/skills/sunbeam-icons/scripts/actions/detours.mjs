import { score, pose, trace } from "./score.mjs";
import outline from "../data/outline.json" with { type: "json" };

// A faint, continuous road remains visible while the darker line travels.
// Include the tips in the same paint pass even if they arrive later.
function map(name, ink, parts) {
  const lines = [...outline[name].matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]);
  ink(
    parts.map((i) => lines[i - 1]).join(""),
    "0%{opacity:0}13%,73%{opacity:.36}86%{opacity:0}",
    12,
    12,
    2.0833,
  );
}
for (const dir of ["up", "right", "down", "left"]) {
  const name = "s-turn-" + dir;
  const { move, ink } = score(name, 2760);
  map(name, ink, [2, 3]);
  trace(move, 2, 18, 48);
  trace(move, 3, 64, 13);
  move(
    1,
    "14%{transform:scale(.83)}25%{transform:scale(1.08)}41%{transform:scale(.84)}62%{transform:none}",
  );
}
for (const side of ["left", "right"]) {
  const name = "route-alt-" + side;
  const { move, ink } = score(name, 2760);
  map(name, ink, [1, 3]);
  trace(move, 3, 26, 42, true);
  trace(move, 1, 66, 14);
  for (const i of [6, 5, 4]) {
    const t = (6 - i) * 9;
    move(
      i,
      `${t + 11}%{transform:scale(.31)}${t + 23}%{transform:scale(1.26)}${t + 36}%{transform:scale(.56)}${t + 52}%{transform:scale(1.06)}`,
    );
  }
  move(
    2,
    "14%{transform:scale(.73)}36%{transform:translateY(-.41px) scale(.87)}51%{transform:scale(1.08)}72%{transform:scale(.94)}",
  );
}
{
  const { move, ink } = score("route-square", 2820);
  map("route-square", ink, [3]);
  trace(move, 3, 19, 52);
  for (const i of [1, 2]) {
    const t = i === 1 ? 0 : 45;
    move(
      i,
      `${t + 11}%{transform:scale(.74) rotate(-15deg)}${t + 24}%{transform:scale(.94) rotate(64deg)}${t + 37}%{transform:scale(1.08) rotate(99deg)}${t + 51}%,100%{transform:rotate(90deg)}`,
    );
  }
}
{
  const { move, ink } = score("route-text", 2880);
  map("route-text", ink, [3, 4]);
  trace(move, 3, 14, 31);
  trace(move, 4, 42, 34, true);
  trace(move, 5, 22, 22);
  trace(move, 6, 45, 21);
}
for (const name of ["row-insert-bottom", "row-insert-top", "row-remove"]) {
  const s = name === "row-insert-top" ? -1 : 1;
  const remove = name === "row-remove";
  const { move, ink } = score(name, 2660);
  move(
    1,
    `13%{transform:translateY(${s * 1.34}px) scale(.75,.91)}32%{transform:translateY(${-s * 2.4}px) scale(.94,.74)}51%{transform:translateY(${-s * 2.47}px) scale(.98,.76)}69%{transform:translateY(${-s * 2.26}px) scale(.97,.81)}83%{transform:translateY(${s * 0.36}px) scale(.94)}`,
  );
  // Open a slot, slide the new row in below the first, then close it.
  const y = remove ? 11.91 : s === 1 ? 12.68 : 11.32;
  ink(
    `M6 ${y - 1.63}h12a1 1 0 0 1 1 1v1.26a1 1 0 0 1 -1 1h-12a1 1 0 0 1 -1 -1v-1.26a1 1 0 0 1 1 -1`,
    remove
      ? "29%{opacity:0;transform:scaleX(.84)}41%{opacity:.61}52%{opacity:.61}67%{opacity:0;transform:translateX(-6px) scaleX(.13)}"
      : "27%{opacity:0;transform:translateX(-6px) scaleX(.14)}42%{opacity:.76}54%{opacity:.76}67%{opacity:0;transform:scale(.78,.14)}",
    12,
    y,
    1.65,
  );
  if (!remove)
    move(
      [2, 3],
      `13%{transform:translateY(${s * 0.84}px) scale(.78)}33%{transform:translateY(${s * 2.31}px) scale(.91) rotate(64deg)}54%{transform:translateY(${s * 2.55}px) rotate(96deg)}73%{transform:translateY(${s * 0.56}px) rotate(85deg)}100%{transform:rotate(90deg)}`,
      12,
      12 + s * 5,
    );
}
{
  const { move } = score("rubber-stamp", 2720);
  move(
    1,
    "15%{transform:translateY(-3px) rotate(-13deg) scale(.71)}29%{transform:translateY(2.04px) scale(1.04,.86)}35%{transform:translateY(1.87px) scale(1.07,.78)}48%{transform:translateY(-2.11px) rotate(7deg) scale(.83)}61%{transform:translateY(-.67px) rotate(-4deg) scale(.91)}76%{transform:translateY(-1.28px) scale(.89)}",
    12,
    13,
  );
  move(
    2,
    "15%,26%{opacity:0;transform:scaleX(.21)}36%{opacity:1;transform:scaleX(1.21)}54%{transform:scaleX(.86)}72%{transform:scaleX(1.06)}",
  );
}
{
  const { move } = pose(
    "ruler-measure",
    2850,
    [
      [0, 3, 21],
      [14, 7, 17],
      [33, 4, 12],
      [51, 9, 20],
      [67, 5, 15],
      [82, 2.41, 21.59],
      [100, 3, 21],
    ],
    (l, r) => [`M${l} 3V7`, `M${l} 5H${r}`, `M${r} 3V7`],
    [7, 8, 9],
  );
  for (const [j, i] of [3, 2, 4, 6, 5].entries()) {
    const t = j * 9;
    move(
      i,
      `${t + 10}%{transform:scaleY(.31)}${t + 25}%{transform:scaleY(1.51)}${t + 38}%{transform:scaleY(.76)}${t + 54}%{transform:none}`,
      6 + j * 3,
      12,
    );
  }
}
{
  pose(
    "schema",
    2980,
    [
      [0, 7.5, 17.5, 12],
      [16, 5, 15, 11.03],
      [39, 9, 19, 13.12],
      [56, 8.5, 16.76, 10.94],
      [74, 5.31, 19.23, 12.81],
      [100, 7.5, 17.5, 12],
    ],
    (x, u, y) => {
      const node = (cx, cy) => `M${cx - 2.5} ${cy - 2}h5v4h-5z`;
      return [
        node(x, 4),
        node(u, y),
        node(x, 20),
        node(x, y),
        `M${x + 2.5} ${y}H${u - 2.5}`,
        `M${x} 6V${y - 2}`,
        `M${x} ${y + 2}V18`,
      ];
    },
  );
}
