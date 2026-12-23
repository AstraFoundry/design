import { score } from "./score.mjs";
import outline from "../data/outline.json" with { type: "json" };

// Let a travelling point draw the route on top of a single faint guide.
// The dash and point take the same path and use the same easing, including
// at a reversal such as the bounce. A head opens about the actual tip.
export function journey(name, ms, index, head, x, y, stops, reverse = false) {
  const { move, ink, dot } = score(name, ms);
  const paths = [...outline[name].matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]);
  const d = paths[index - 1];
  const first = stops[0][0],
    last = stops.at(-1)[0];
  const dir = reverse ? -1 : 1;
  let trace = `0%,100%{stroke-dasharray:1.26 1.26;stroke-dashoffset:0}${first - 3}%{stroke-dashoffset:${dir};opacity:0}`;
  let travel = `0%,100%{offset-path:path("${d}");offset-anchor:0 0;offset-rotate:0deg;opacity:0}${first - 3}%{offset-distance:${reverse ? 100 : 0}%;opacity:0}`;
  for (const [t, f, ease = "linear"] of stops) {
    const timing = `opacity:1;animation-timing-function:${ease}`;
    trace += `${t}%{stroke-dashoffset:${+(dir * (1 - f / 100)).toFixed(5)};${timing}}`;
    travel += `${t}%{offset-distance:${reverse ? 100 - f : f}%;${timing}}`;
  }
  move(index, trace);
  dot(
    0,
    0,
    1.78,
    travel + `${last + 5}%{opacity:0;offset-distance:${reverse ? 0 : 100}%}`,
  );
  ink(
    d + paths[head - 1],
    `${first - 4}%,${last}%{opacity:.36}${last + 6}%{opacity:0}`,
    12,
    12,
    2.0833,
  );
  move(
    head,
    `${first}%{transform:scale(0);opacity:0}${last - 9}%{transform:scale(0);opacity:0}${last + 3}%{transform:scale(1.18);opacity:1}${last + 12}%{transform:scale(.94)}`,
    x,
    y,
  );
  return move;
}

{
  // Both sides of the elbow have different lengths. The first arc and
  // short vertical end at 50.95% of the path, at the landing pad.
  const move = journey("arrow-bounce", 2240, 2, 3, 20, 6, [
    [16, 0, "ease-in"],
    [43, 50.95, "ease-out"],
    [75, 100],
  ]);
  move(
    1,
    "31%{transform:scaleX(.8)}43%{transform:scaleX(2.14)}58%{transform:scaleX(.87)}71%{transform:scaleX(1.3)}",
    12,
    18,
  );
}
journey("arrow-capsule", 2300, 1, 2, 18, 11, [
  [16, 0, "ease-in"],
  [38, 41.25],
  [55, 54.4, "ease-out"],
  [82, 100],
]);
{
  const move = journey("arrow-guide", 2210, 2, 3, 21, 7, [
    [17, 0, "ease-in"],
    [37, 25.3],
    [56, 58.25, "ease-out"],
    [79, 100],
  ]);
  move(
    1,
    "12%{transform:scale(.75)}20%{transform:scale(1.15)}34%{transform:none}71%{transform:scale(.87)}84%{transform:none}",
    7,
    19,
  );
}
{
  const { move, dot, ink } = score("arrow-iteration", 2430);
  // Follow the loop clockwise from its open end then accelerate along
  // the tangent. The loop stays connected to the horizontal stroke.
  ink(
    "M3 11V10.5A5.5 5.5 0 1 1 8.5 16",
    "8%,59%{opacity:.36}65%{opacity:0}",
    12,
    12,
    2.0833,
  );
  const route = "M3 11V10.5A5.5 5.5 0 1 1 8.5 16H21";
  dot(
    0,
    0,
    1.92,
    `0%,100%{offset-path:path("${route}");offset-anchor:0 0;offset-rotate:0deg;opacity:0}8%{offset-distance:0%;opacity:0}15%{offset-distance:3%;opacity:1;animation-timing-function:linear}60%{offset-distance:67.9%;animation-timing-function:ease-out}80%{offset-distance:100%;opacity:1}85%{offset-distance:100%;opacity:0}`,
  );
  move(
    1,
    "0%,100%{stroke-dasharray:1.25 1.25;stroke-dashoffset:0}10%{stroke-dashoffset:-1;opacity:.25}15%{stroke-dashoffset:-.956;opacity:1;animation-timing-function:linear}60%{stroke-dashoffset:0}",
  );
  move(
    3,
    "49%{transform:scale(.68)}72%{transform:scale(.83)}82%{transform:scale(1.31)}92%{transform:scale(.94)}",
    21,
    16,
  );
}
for (const right of [false, true]) {
  const side = right ? "right" : "left";
  const end = right ? 21 : 3;
  journey(
    "arrow-elbow-" + side,
    1900,
    2,
    1,
    end,
    8,
    [
      [18, 0, "ease-in"],
      [45, 50, "ease-out"],
      [74, 100],
    ],
    true,
  );
  journey(
    "arrow-bear-" + side,
    2150,
    2,
    1,
    right ? 17 : 8,
    3,
    [
      [15, 0, "ease-in"],
      [39, 32.2],
      [49, 50.5, "ease-out"],
      [78, 100],
    ],
    true,
  );
  journey(
    "arrow-curve-" + side,
    2280,
    2,
    1,
    right ? 14 : 10,
    3,
    [
      [14, 0, "ease-in"],
      [30, 12],
      [48, 45],
      [66, 78, "ease-out"],
      [82, 100],
    ],
    true,
  );
}
{
  const { move } = score("arrow-fork", 2180);
  // Branches open from a shared vertical trunk. Each outer diagonal
  // lengthens along its own 45 degree line, then the second one follows.
  for (const i of [0, 1]) {
    const s = i ? -1 : 1;
    const poses = [
      [0, 9],
      [15, 5.45],
      [26, 5.45],
      [40, 10.16],
      [53, 8.1],
      [67, 9.38],
      [81, 9],
    ].map(([t, d]) => [t === 0 ? 0 : t + 13 * i, d]);
    const join = 12 + s * 1.464;
    move(
      i + 3,
      poses
        .map(
          ([t, d]) =>
            `${t}%{d:path("M${+(12 + s * d).toFixed(2)} ${+(12 - d).toFixed(2)}L${join} 10.536A5 5 0 0 ${i} 12 14.07V${i ? 15 : 21}")}`,
        )
        .join(""),
    );
    move(
      i + 1,
      poses
        .map(([t, d]) => {
          const w = Math.min(5, d - 1.95);
          const x = +(12 + s * d).toFixed(2),
            y = +(12 - d).toFixed(2);
          return `${t}%{d:path("M${+(x - s * w).toFixed(2)} ${y}L${x} ${y}V${+(y + w).toFixed(2)}")}`;
        })
        .join(""),
    );
  }
}
{
  const { move } = score("arrow-fork-triple", 2410);
  // Retract the three tips together, then fan out left, top and right.
  // Fold the wings as the tips approach so they never span the centre.
  const fan = [
    [0, 3, 0, 0],
    [19, 7.25, 2.86, 2.86],
    [33, 5.55, -1.03, 2.36],
    [47, 1.76, 0.13, 2.1],
    [61, 3.21, 1.06, -1.06],
    [77, 3.86, 1.21, 1.21],
    [91, 2.63, -0.38, -0.38],
    [100, 3, 0, 0],
  ];
  move(1, fan.map(([t, y]) => `${t}%{d:path("M12 ${y}V21")}`).join(""));
  move(
    2,
    fan
      .map(([t, y]) => {
        const w = y > 4 ? 2.67 : 4;
        return `${t}%{d:path("M${12 + w} ${+(y + w).toFixed(2)}L12 ${y}L${12 - w} ${+(y + w).toFixed(2)}")}`;
      })
      .join(""),
  );
  for (const i of [0, 1]) {
    const s = i ? 1 : -1;
    const poses = fan.map((row) => {
      const d = row[2 + i];
      return [
        row[0],
        +(12 + s * (9 - d)).toFixed(2),
        +(11 + d).toFixed(2),
        Math.min(5, 5 - d * 0.72),
      ];
    });
    move(
      i + 5,
      poses
        .map(
          ([t, x, y]) =>
            `${t}%{d:path("M${x} ${y}L${12 + s * 0.707} 19.293Q12 20 12 21")}`,
        )
        .join(""),
    );
    move(
      4 - i,
      poses
        .map(
          ([t, x, y, w]) =>
            `${t}%{d:path("M${+(x - s * w).toFixed(2)} ${y}L${x} ${y}V${+(y + w).toFixed(2)}")}`,
        )
        .join(""),
    );
  }
}
