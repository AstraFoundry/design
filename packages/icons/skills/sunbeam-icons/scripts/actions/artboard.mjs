import { score } from "./score.mjs";
import outline from "../data/outline.json" with { type: "json" };

// Interpolate frame edges, not the whole drawing. The radius and line
// weight stay constant even in the narrowest portrait pose.
function box(x, y, r) {
  const w = 2 * (x - r),
    h = 2 * (y - r);
  return `M${12 - x} ${12 - y + r}a${r} ${r} 0 0 1 ${r} ${-r}h${w}a${r} ${r} 0 0 1 ${r} ${r}v${h}a${r} ${r} 0 0 1 ${-r} ${r}h${-w}a${r} ${r} 0 0 1 ${-r} ${-r}Z`;
}
{
  const { move } = score("artboard", 2240);
  const poses = [
    [0, 4, 4],
    [18, 6.25, 3],
    [32, 6, 3],
    [48, 3.25, 6],
    [61, 3.5, 5.75],
    [78, 5.5, 5.5],
    [91, 3.75, 3.75],
    [100, 4, 4],
  ];
  move(1, poses.map(([t, x, y]) => `${t}%{d:path("${box(x, y, 1)}")}`).join(""));
  for (const [i, [u, v]] of [
    [-1, -1],
    [-1, 1],
    [-1, -1],
    [1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
    [1, 1],
  ].entries()) {
    const vertical = i % 4 > 1;
    move(
      2 + i,
      poses
        .map(([t, x, y]) => {
          const point = (a) =>
            vertical ? `${12 + x * u} ${12 + a * v}` : `${12 + a * u} ${12 + y * v}`;
          return `${t}%{d:path("M${point(t && t < 100 ? 9.87 : 9)}L${point(Math.max(8, (vertical ? y : x) + 3.1))}")}`;
        })
        .join(""),
    );
  }
}
{
  const { move } = score("aspect-ratio", 2250);
  const poses = [
    [0, 9, 7],
    [22, 6, 9.5],
    [33, 6.25, 9.25],
    [57, 10, 6.75],
    [70, 9.75, 6.75],
    [84, 7.75, 7.75],
    [100, 9, 7],
  ];
  move(1, poses.map(([t, x, y]) => `${t}%{d:path("${box(x, y, 2)}")}`).join(""));
  for (const i of [0, 1]) {
    const sign = i ? 1 : -1;
    move(
      2 + i,
      poses
        .map(([t, x, y]) => {
          const a = 12 + sign * (x - 4),
            b = 12 + sign * (y - 4);
          return `${t}%{d:path("M${a} ${b - sign * 3}V${b}H${a - sign * 3}")}`;
        })
        .join(""),
    );
  }
}
{
  const { move } = score("article", 2310);
  // Reflow the final line and scroll one row. The departing line
  // collapses at the inner margin before it wraps to the bottom.
  move(
    2,
    "0%,100%{transform:none;opacity:1}17%{transform:scaleX(.56)}34%{transform:translateY(-1px) scale(.17,.63);opacity:0}45%{transform:translateY(8px) scaleX(.12);opacity:0}63%,71%{transform:translateY(8px) scaleX(.72);opacity:1}78%{transform:translateY(8px) scaleX(.11);opacity:0}79%{transform:scaleX(.11);opacity:0}",
    7,
    8,
  );
  move(
    3,
    "15%{transform:none}40%,70%{transform:translateY(-4px)}89%{transform:translateY(.29px)}",
    7,
    12,
  );
  move(
    4,
    "12%{transform:scaleX(.37)}24%{transform:scaleX(.66)}43%,66%{transform:translateY(-4px) scaleX(.98)}86%{transform:translateY(.16px) scaleX(.56)}",
    7,
    16,
  );
}
{
  const { move } = score("assembly", 2090);
  move(
    1,
    "15%{transform:rotate(-9deg)}43%{transform:rotate(34deg)}62%{transform:rotate(30deg)}85%{transform:rotate(-4deg)}",
    12,
    12,
  );
  move(
    2,
    "13%{transform:rotate(8deg) scale(.74)}41%{transform:rotate(-82deg) scale(1.24)}60%{transform:rotate(-90deg)}83%{transform:rotate(-315deg) scale(.91)}100%{transform:rotate(-360deg)}",
    12,
    12,
  );
}
{
  const { move, carry } = score("asterisk-simple", 1940);
  carry(
    "17%{transform:rotate(-15deg)}62%{transform:rotate(190deg)}84%{transform:rotate(365deg)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
  for (const [j, i] of [1, 3, 4, 5, 2].entries()) {
    const t = 7 + j * 8;
    const [x, y] = [
      [0, -9],
      [-9, -2.5],
      [9, -2.5],
      [6, 8.5],
      [-6, 8.5],
    ][i - 1];
    const ray = (k) =>
      `d:path("M12 12L${+(12 + k * x).toFixed(3)} ${+(12 + k * y).toFixed(3)}")`;
    move(
      i,
      `0%,${t}%,100%{${ray(1)}}${t + 11}%{${ray(0.35)}}${t + 25}%{${ray(1.07)}}${t + 39}%{${ray(1)}}`,
    );
  }
}
for (const name of ["at", "backslash"]) {
  const at = name === "at";
  const { move, ink, dot } = score(name, at ? 2260 : 1410);
  const d = [...outline[name].matchAll(/<path d="([^"]+)"/g)].at(-1)[1];
  const ease = "cubic-bezier(.37,.05,.21,.98)";
  ink(d, "12%,74%{opacity:.36}86%{opacity:0}", 12, 12, 2.0833);
  move(
    at ? 2 : 1,
    `0%,100%{stroke-dasharray:1.3 1.3;stroke-dashoffset:0}13%{opacity:0;stroke-dashoffset:1}18%{opacity:1;stroke-dashoffset:1;animation-timing-function:${ease}}76%{stroke-dashoffset:0}`,
  );
  dot(
    0,
    0,
    1.74,
    `0%,100%{opacity:0;offset-anchor:0 0;offset-rotate:0deg;offset-path:path("${d}")}12%{offset-distance:0%;opacity:0}18%{offset-distance:0%;opacity:1;animation-timing-function:${ease}}76%{offset-distance:100%;opacity:1}86%{offset-distance:100%;opacity:0}`,
  );
  if (at)
    move(
      1,
      "16%{transform:scale(.67)}29%{transform:scale(1.07)}49%{transform:none}",
      16,
      12,
    );
}
{
  const { move, dot } = score("auth-2fa", 2370);
  for (const [i, [shapes, x]] of [
    [1, 5],
    [[2, 3], 12],
    [[4, 5], 19],
  ].entries()) {
    const t = 6 + 9 * i;
    move(
      shapes,
      `${t}%{transform:none;opacity:1}${t + 12}%,${51 + i * 8}%{transform:scale(.23);opacity:0}${71 + i * 8}%{transform:scale(1.11);opacity:1}${83 + i * 8}%{transform:none}`,
      x,
      12,
    );
    dot(
      x,
      12,
      2.17,
      `${t + 6}%{opacity:0;transform:scale(.23)}${t + 17}%{opacity:1;transform:scale(1.18)}${t + 25}%,${52 + i * 8}%{opacity:1;transform:none}${63 + i * 8}%{opacity:0;transform:scale(.3)}`,
    );
  }
}
{
  const { move } = score("axis-y", 1990);
  const poses = [
    [0, 4],
    [21, 13],
    [32, 12.5],
    [51, 2.23],
    [65, 6.3],
    [78, 3.45],
    [100, 4],
  ];
  move(5, poses.map(([t, y]) => `${t}%{d:path("M7 20V${y}")}`).join(""));
  move(4, poses.map(([t, y]) => `${t}%{transform:translateY(${y - 4}px)}`).join(""));
  for (const i of [0, 1, 2]) {
    const t = 3 + i * 10;
    move(
      3 - i,
      `${t}%{transform:none}${t + 10}%{transform:translateY(-3.4px)}${t + 21}%{transform:none}`,
    );
  }
}
{
  const { move } = score("background", 1950);
  // Sweep the hatching in its own perpendicular direction.
  for (let i = 0; i < 5; i++) {
    const t = i * 9 + 3;
    move(
      i + 1,
      `${t}%{transform:none}${t + 12}%{transform:translate(-1.37px,-1.37px) scale(.54)}${t + 26}%{transform:translate(.51px,.51px) scale(1.06)}${t + 41}%{transform:none}`,
      6 + 3 * i,
      6 + 3 * i,
    );
  }
}
for (const [kind, lines] of [
  ["large", [4, 20]],
  ["medium", [20, 12, 4]],
  ["small", [3, 9, 15, 21]],
]) {
  const { move } = score("baseline-density-" + kind, 2180);
  for (const [i, y] of lines.entries()) {
    const step = (y - 12) / (lines.length === 4 ? 6 : lines.length === 3 ? 8 : 16);
    const t = lines.length === 2 ? 8 : lines.length === 3 ? 6 : 4;
    const dx = step === 0 ? 4.6 : Math.sign(step) * 1.41;
    move(
      i + 1,
      `19%,31%{transform:translateY(${step * t - (y - 12)}px)}52%,66%{transform:translateY(${(step * 19) / (lines.length - 1) - (y - 12)}px) scaleX(${step === 0 ? 0.58 : 0.91})}82%{transform:translateY(${step * 3.6 - (y - 12)}px) scaleX(.83)}`,
      12 + dx,
      y,
    );
  }
}
