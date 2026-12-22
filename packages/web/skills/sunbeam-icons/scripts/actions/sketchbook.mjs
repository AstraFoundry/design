import { pose, score, trace } from "./score.mjs";
import outline from "../data/outline.json" with { type: "json" };
// A single compound path under the pen avoids bright joins at K, A
// and the crossings of the section mark.
for (const [name, order, times] of [
  ["sdk", [1, 5, 2, 4, 3], [17, 36, 54, 63, 69, 86]],
  ["seo", [1, 2, 3, 4], [17, 37, 51, 59, 81]],
  ["sort-a-z", [2, 3, 4, 1], [17, 39, 47, 56, 79]],
  ["sort-z-a", [1, 4, 2, 3], [17, 40, 49, 72, 83]],
  ["section-sign", [2, 3, 1], [17, 36, 61, 83]],
  ["sketching", [1], [16, 81]],
  ["slash", [1], [19, 66]],
]) {
  const { move, ink } = score(name, name === "slash" ? 2090 : 2750);
  const ds = [...outline[name].matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]);
  ink(ds.join(""), "0%{opacity:0}13%,79%{opacity:.36}94%{opacity:0}", 12, 12, 2.0833);
  order.forEach((id, k) =>
    trace(
      move,
      id,
      times[k],
      times[k + 1] - times[k] - 1,
      name === "section-sign" && id === 1,
    ),
  );
  if (name === "slash")
    ink(
      "M3 11h4M17 13h4",
      "28%{opacity:0;transform:scale(.96)}47%{opacity:.69;transform:scale(1.06)}63%{opacity:0;transform:scale(.96)}",
      12,
      12,
      1.61,
    );
}
{
  const { move } = score("sort-ascending", 2670);
  for (const [j, i] of [3, 2, 1].entries()) {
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
    "14%{transform:translateY(2.13px) scale(.89,.64)}34%{transform:translateY(-1.94px) scale(.94,1.12)}51%{transform:translateY(1.12px) scale(.94,.79)}72%{transform:translateY(-1.09px)}",
    18,
    12,
  );
}
{
  // Hatching sweeps around the centre. Clip the projected lengths
  // analytically so the light edge never touches the perimeter.
  pose(
    "shadow",
    2800,
    [
      [0, 1],
      [17, 3.71],
      [38, -2.41],
      [54, -3.32],
      [72, 2.86],
      [85, 0.13],
      [100, 1],
    ],
    (x) =>
      [6, 5, 2, 5, 2].map((end, j) => {
        const y = [12, 15, 18, 9, 6][j];
        return `M${12 + (x * end) / 6 + 1 - end / 6} ${y}H${12 + end}`;
      }),
    [2, 3, 4, 5, 6],
  );
}
pose(
  "shape",
  2880,
  [
    [0, 5, 19, 5, 19],
    [17, 4, 13, 6, 18],
    [35, 6, 19, 4, 13],
    [51, 11, 20, 7, 19],
    [68, 5, 16, 10, 20],
    [84, 4, 19, 5, 17],
    [100, 5, 19, 5, 19],
  ],
  (l, r, t, b) => [
    ...[
      [l, t],
      [r, t],
      [l, b],
      [r, b],
    ].map(([x, y]) => `M${x - 2} ${y}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`),
    `M${l} ${t + 2}V${b - 2}`,
    `M${l + 2} ${t}H${r - 2}`,
    `M${l + 2} ${b}H${r - 2}`,
    `M${r} ${t + 2}V${b - 2}`,
  ],
);
{
  const { move, ink } = score("shareplay", 2780);
  move(
    2,
    "16%{transform:translateY(1.49px) scale(.61)}35%{transform:translateY(-6.77px) rotate(90deg) scale(1.17)}59%{transform:translateY(-6.77px) rotate(90deg)}74%{transform:translateY(.71px) rotate(-6deg) scale(.81)}",
    12,
    17.5,
  );
  ink(
    "M9 21h6",
    "27%{opacity:0;transform:scaleX(.11)}41%,58%{opacity:.7}72%{opacity:0;transform:scaleX(.21)}",
    12,
    21,
    1.85,
  );
}
{
  const { move, carry } = score("shirt-sport", 2520);
  carry(
    "14%{transform:translateY(1.37px) rotate(-9deg) scale(.81)}31%{transform:translateY(-.81px) rotate(7deg) scale(.94)}48%{transform:rotate(-5deg) scale(1.04,.91)}67%{transform:rotate(3deg)}",
    12,
    12,
  );
  trace(move, 2, 23, 48);
}
{
  const { carry, ink } = score("shoe", 2570);
  carry(
    "14%{transform:translate(-2px,.84px) rotate(12deg) scale(.78)}37%{transform:translate(-.76px,-3.32px) rotate(-22deg) scale(.76)}54%{transform:translate(2px,-1.78px) rotate(-14deg) scale(.79)}68%{transform:translate(1px,1.33px) rotate(3deg) scale(.83)}82%{transform:rotate(-3deg) scale(.94)}",
    12,
    12,
  );
  ink(
    "M5 22H19",
    "22%{opacity:0;transform:scaleX(.36)}44%{opacity:.39;transform:scaleX(.64)}68%{opacity:.76;transform:scaleX(1.16)}84%{opacity:0;transform:scaleX(.91)}",
    12,
    22,
    1.67,
  );
}
for (const name of [
  "shopping-bag-discount",
  "shopping-cart-discount",
  "shopping-cart-copy",
]) {
  const bag = name.includes("bag");
  const { move } = score(name, 2710);
  if (bag) {
    move(
      [1, 2],
      "16%{transform:translate(-1.41px,1px) rotate(-14deg) scale(.79)}36%{transform:translate(-.64px,-1.53px) rotate(8deg) scale(.89)}52%{transform:rotate(-6deg) scale(.91)}71%{transform:rotate(4deg) scale(.91)}",
      12,
      12,
    );
  } else
    move(
      [1, 2, 3],
      "14%{transform:translate(-2px,.84px) rotate(-6deg) scale(.76)}35%{transform:translate(-.21px,-1.37px) rotate(-6deg) scale(.91)}54%{transform:translate(-.98px,-.56px) rotate(-2deg) scale(.81)}72%{transform:translate(.43px,-.84px) scale(.92)}",
      12,
      12,
    );
  if (name.endsWith("copy")) {
    move(
      4,
      "16%{transform:translate(-.86px,-.87px) scale(.86)}33%{transform:translate(1px,1px) scale(.74)}54%{transform:translate(-.57px,-.28px) scale(.87)}72%{transform:translate(.36px,.14px)}",
    );
    move(
      5,
      "16%{transform:translate(-.78px,-.84px) scale(.81)}33%{transform:translate(1.18px,1.23px) scale(.8)}53%{transform:translate(.62px,.52px) scale(.89)}72%{transform:scale(.82)}",
    );
  } else {
    const i = bag ? 3 : 4;
    trace(move, i, 24, 48);
    for (const j of [1, 2])
      move(
        i + j,
        `${j * 10}%{transform:scale(.46)}${j * 10 + 19}%{transform:scale(1.32)}${j * 10 + 32}%{transform:scale(.64)}${j * 10 + 53}%{transform:scale(1.09)}`,
      );
  }
}
{
  const { move } = score("shovel-pitchforks", 2830);
  for (const [j, idx] of [
    [0, [1, 2, 3]],
    [17, [4, 5]],
  ]) {
    const l = j === 0 ? 1 : -1;
    move(
      idx,
      `${j + 11}%{transform:translateY(-2px) rotate(${l * -9}deg) scale(.75)}${j + 26}%{transform:translateY(1.91px) rotate(${l * 8}deg) scale(.82)}${j + 39}%{transform:translateY(.94px) rotate(${l * -7}deg) scale(.91)}${j + 57}%{transform:translateY(-1.44px) scale(.81)}${j + 70}%{transform:none}`,
      j === 0 ? 7 : 17,
      12,
    );
  }
}
for (const side of ["left", "right"]) {
  const s = side === "right" ? 1 : -1;
  const { move } = score("sign-" + side, 2600);
  move(
    4,
    `16%{transform:translateX(${-s * 2.36}px) scaleX(.81)}35%{transform:translateX(${s * 3.31}px) scaleX(1.08)}52%{transform:translateX(${-s * 0.97}px) scaleX(.86)}68%{transform:translateX(${s * 1.74}px)}83%{transform:translateX(${-s * 0.51}px)}`,
    12,
    8.5,
  );
}
{
  const { move } = score("skew-y", 2630);
  move(
    1,
    "16%{transform:skewY(-18deg) scale(.82,.84)}36%{transform:skewY(24deg) scale(.93,.76)}58%{transform:skewY(-12deg) scale(1.06,.88)}75%{transform:skewY(7deg) scale(.87,1.03)}",
  );
}
