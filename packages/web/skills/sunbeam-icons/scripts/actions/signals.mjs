import { score } from "./score.mjs";
import line from "../data/line.json" with { type: "json" };
{
  const { move } = score("shower", 2180);
  for (const [i, x, y, lag] of [
    [1, 13, 16, 0],
    [2, 19, 16, 9],
    [3, 16, 20, 16],
  ]) {
    const drop = (t) =>
      `${t}%{transform:translateY(${21.46 - y}px) scale(.86,1.24);opacity:0}${t + 2}%{transform:translateY(${14.54 - y}px) scale(.52);opacity:0}${t + 9}%{opacity:1;transform:translateY(${16 - y}px)}${t + 20}%{opacity:1;transform:translateY(${19.56 - y}px) scale(.86,1.21)}`;
    move(
      i,
      drop(9 + lag) +
        drop(36 + lag) +
        `${63 + lag}%{opacity:0;transform:translateY(${21.46 - y}px)}${65 + lag}%{opacity:0;transform:translateY(${14.54 - y}px) scale(.56)}`,
      x,
      y,
    );
  }
}
{
  const { move } = score("shrink", 1840);
  for (const i of [1, 2]) {
    const s = i === 1 ? 1 : -1;
    move(
      i,
      `16%{transform:translate(${-s}px,${-s}px)}39%,54%{transform:translate(${s * 0.72}px,${s * 0.72}px) scale(.57)}77%{transform:translate(${-s * 0.72}px,${-s * 0.72}px) scale(1.02)}`,
      i === 1 ? 10 : 14,
      i === 1 ? 10 : 14,
    );
  }
}
{
  const { move, mask } = score("shuffle", 2390, { separateStrokes: true });
  // Let the first route cross before the nearer route draws over it.
  // The cutout opens only as the second stroke reaches the crossing.
  for (let j = 0; j < 2; j++) {
    const t = 5 + j * 38;
    move(
      1 + 2 * j,
      `0%,100%{stroke-dasharray:1.24;stroke-dashoffset:0}${t}%{opacity:1;stroke-dashoffset:0}${t + 12}%{opacity:0;stroke-dashoffset:1.17}${t + 16}%{opacity:1}${t + 39}%{stroke-dashoffset:0}`,
    );
    move(
      2 + 2 * j,
      `${t}%{transform:none;opacity:1}${t + 6}%,${t + 32}%{transform:scale(.13);opacity:0}${t + 41}%{transform:scale(1.13);opacity:1}${t + 51}%{transform:none}`,
      20.5,
      j === 0 ? 18 : 6,
    );
  }
  mask("front", 3);
}
{
  const { move, ink } = score("sidebar", 2050);
  move(
    1,
    "18%{transform:translateX(-4.24px)}39%,66%{transform:translateX(4.87px)}81%{transform:translateX(-.51px)}",
  );
  for (const y of [8.67, 12, 15.33]) {
    const t = 31 + (y - 8.67) * 2.1;
    ink(
      `M5.89 ${y}H10.41`,
      `${t}%{transform:scaleX(.07);opacity:0}${t + 14}%,63%{transform:none;opacity:1}72%{transform:scaleX(.07);opacity:0}`,
      5.89,
      y,
      1.23,
    );
  }
}
{
  const { move } = score("sigma", 1940);
  // Fold the diagonals while the serifs stay anchored.
  move(
    1,
    [
      [0, 12.75, 12],
      [22, 8.14, 8.6],
      [47, 17.35, 12],
      [69, 10.31, 15.4],
      [85, 13.81, 12],
      [100, 12.75, 12],
    ]
      .map(([t, x, y]) => `${t}%{d:path("M19 6L19 3L5 3L${x} ${y}L5 21L19 21L19 18")}`)
      .join(""),
  );
}
for (const [count, name] of [
  "signal-zero",
  "signal-low",
  "signal-medium",
  "signal-high",
  "signal",
].entries()) {
  const { move } = score(name, 2180);
  // Never promote a dormant dot to a bar. Shift just the top two
  // corners of each active bar to keep its cap radius unchanged.
  const paths = [...line[name].matchAll(/<path d="([^"]+)"/g)];
  paths.forEach(([, d], j) => {
    const index = (j + count) % 4;
    const t = 8 + index * 11;
    if (index >= count) {
      move(
        j + 1,
        `${t - 4}%{opacity:1;transform:none}${t + 5}%{opacity:.45;transform:scale(.68)}${t + 14}%{opacity:1;transform:translateY(-3.25px)}${t + 25}%{transform:none}${t + 34}%{transform:translateY(-.82px)}${t + 47}%{transform:none}`,
        2.5 + 6 * index,
        20.5,
      );
      return;
    }
    const [top, bottom] = d.split("L" + (4 + index * 6) + " 20.5");
    if (!bottom) throw Error("Missing bar base in " + name);
    const bar = (dy) =>
      top.replace(/([.0-9]+) ([.0-9]+)/g, (_, x, y) => x + " " + +(+y + dy).toFixed(3)) +
      "L" +
      (4 + index * 6) +
      " 20.5" +
      bottom;
    move(
      j + 1,
      [
        [0, 0],
        [t - 3, 0],
        [t + 10, 4.63 + index * 3.74],
        [t + 24, -0.68],
        [t + 36, 1.4],
        [t + 48, 0],
        [100, 0],
      ]
        .map(([time, dy]) => `${time}%{d:path("${bar(dy)}")}`)
        .join(""),
    );
  });
}
{
  const { move, dot } = score("signature", 2480);
  // SVG dash and nib use the same cubic path, distance and easing.
  const path = [...line.signature.matchAll(/<path d="([^"]+)"/g)][1][1];
  move(
    2,
    "0%,100%{stroke-dasharray:1.21;stroke-dashoffset:0}12%{opacity:0;stroke-dashoffset:1.16}16%{opacity:1;stroke-dashoffset:1;animation-timing-function:cubic-bezier(.32,.1,.22,1)}73%{stroke-dashoffset:0}",
  );
  dot(
    0,
    0,
    1.35,
    `0%,100%{offset-path:path("${path}");offset-rotate:0deg;offset-anchor:0 0;opacity:0}14%{opacity:0;offset-distance:0%}16%{opacity:1;offset-distance:0%;animation-timing-function:cubic-bezier(.32,.1,.22,1)}73%{opacity:1;offset-distance:100%}77%{opacity:0;offset-distance:100%}`,
  );
  move(
    1,
    "25%{transform:scaleX(.89)}65%{transform:scaleX(.27)}88%{transform:none}",
    3,
    21,
  );
}
for (const big of [false, true]) {
  const { move, mask } = score(big ? "signpost-big" : "signpost", 2240);
  for (let i = 0; i <= (big ? 1 : 0); i++) {
    const s = i === 0 ? 1 : -1;
    const t = 9 + i * 18;
    move(
      2 + i,
      `${t - 6}%{transform:none}${t + 9}%{transform:skewY(${-s * 8}deg) scaleX(.51)}${t + 27}%{transform:translateX(${1.49 * s}px) skewY(${s * 4}deg) scaleX(1.01)}${t + 45}%{transform:translateX(${-0.69 * s}px) scaleX(.88)}${t + 64}%{transform:none}`,
      big ? 12 : 11,
      big ? 5.5 + 9 * i : 9,
    );
    mask(big ? "b" + (i + 1) : "board", i + 2);
  }
}
{
  const { move, ink } = score("sim-card", 2190);
  move(
    1,
    "17%{transform:translateY(-2px) scale(.74)}42%,68%{transform:translateY(.32px)}",
  );
  ink(
    "M10.93 12.57V16.07M13.07 12.57V16.07",
    "29%{opacity:0;transform:scale(.17)}46%,61%{opacity:1;transform:none}77%{opacity:0;transform:scale(.22)}",
    12,
    14.32,
    1.26,
  );
}
{
  const { move } = score("siren", 2080);
  move(1, "15%,58%{transform:translateX(-2.86px)}39%,79%{transform:translateX(2.86px)}");
  for (let j = 0; j < 3; j++) {
    const t = 14 + j * 11;
    move(
      2 + j,
      [t, t + 42]
        .map(
          (u) =>
            `${u - 10}%{transform:scale(.25);opacity:.19}${u}%{transform:scale(1.74);opacity:1}${u + 12}%{transform:none;opacity:1}`,
        )
        .join(""),
      [4.84, 12, 19.16][j],
      j === 1 ? 4 : 7.34,
    );
  }
}
{
  const { move, mask } = score("sitemap", 2240);
  // Position every branch under the center of the corresponding page.
  const poses = [
    [0, 0, 1, 12],
    [21, -3.72, 0.73, 10.92],
    [47, 0.42, 1, 12.7],
    [68, -0.7, 0.92, 11.94],
    [100, 0, 1, 12],
  ];
  move(
    1,
    poses
      .map(([t, y, k, h]) => {
        const a = 12 - 8 * k,
          b = 12 + 8 * k,
          end = 20 + y - 2 * k;
        return `${t}%{d:path("M${a} ${end}V${h + 2}A2 2 0 0 1 ${a + 2} ${h}H${b - 2}A2 2 0 0 1 ${b} ${h + 2}V${end}M12 8V${end}")}`;
      })
      .join(""),
  );
  move(
    3,
    poses.map(([t, y, k]) => `${t}%{transform:translateY(${y}px) scale(${k})}`).join(""),
    12,
    20,
  );
  mask("pages", 3);
}
