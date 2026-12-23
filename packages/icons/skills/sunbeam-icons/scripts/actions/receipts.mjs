import { pose, score, trace } from "./score.mjs";
import outline from "../data/outline.json" with { type: "json" };

// Feed the paper before lettering. Even the decimal dots and crossed
// strokes are painted in a single pass while the guide is translucent.
function write(name, ink, move, parts, times) {
  const start = times[0],
    end = times.at(-1);
  const ds = [...outline[name].matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]);
  ink(
    parts.map((i) => ds[i - 1]).join(""),
    `${start - 6}%{opacity:0}${start}%,${end}%{opacity:.36}${end + 10}%{opacity:0}`,
    12,
    12,
    2.0833,
  );
  for (const [k, i] of parts.entries())
    trace(move, i, times[k], times[k + 1] - times[k] - 1);
}
for (const [type, [strokes, times]] of Object.entries({
  bitcoin: [
    [4, 2, 3, 5, 6],
    [45, 53, 65, 72, 78, 84],
  ],
  dollar: [
    [2, 3],
    [45, 70, 84],
  ],
  euro: [
    [2, 3],
    [45, 73, 84],
  ],
  pound: [
    [2, 3],
    [45, 71, 84],
  ],
  rupee: [
    [2, 3],
    [45, 72, 84],
  ],
  yen: [
    [4, 5, 2, 3],
    [45, 54, 66, 75, 84],
  ],
  yuan: [
    [3, 4, 2],
    [45, 57, 73, 84],
  ],
  tax: [
    [2, 1, 3],
    [45, 56, 73, 84],
  ],
  refund: [[], []],
})) {
  const name = "receipt-" + type;
  const { carry, move, ink } = pose(
    name,
    2970,
    [
      [0, 21],
      [14, 21],
      [27, 11.6],
      [39, 20.82],
      [47, 21.53],
      [56, 21],
      [100, 21],
    ],
    (y) => [
      `M5 ${y}V5a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2V${y}l-3 -2l-2 2l-2 -2l-2 2l-2 -2l-3 2`,
    ],
    [type === "tax" ? 4 : 1],
  );
  carry(
    "13%{transform:rotate(6deg) scale(.89)}27%{transform:translateY(2px) rotate(-4deg) scale(.93)}42%{transform:translateY(.54px) rotate(2deg) scale(.98)}55%{transform:none}79%{transform:translateY(-.73px) rotate(-4deg) scale(.97)}90%{transform:rotate(2deg)}",
    12,
    12,
    { includeExtras: true },
  );
  if (strokes.length) write(name, ink, move, strokes, times);
  else
    move(
      2,
      "12%,38%{opacity:0;transform:translate(2px,-1px) scale(.47)}53%{opacity:1;transform:translateX(.95px)}64%{transform:translateX(-1.24px) scale(.96)}76%{transform:translateX(.64px) scale(.88)}87%{transform:translateX(-.46px)}",
    );
}
for (const type of ["one-to-one", "one-to-many", "many-to-many"]) {
  const name = "relation-" + type;
  const { move, ink } = score(name, 2630);
  const first = type === "many-to-many" ? 3 : 2;
  write(name, ink, move, [first, 5 - first], [21, type === "one-to-many" ? 42 : 51, 78]);
  for (const i of [4, 5]) {
    const t = i === 4 ? 0 : 14;
    move(
      i,
      `${t + 11}%{transform:scale(.45)}${t + 27}%{transform:scale(1.21)}${t + 45}%{transform:scale(.42)}${t + 57}%{transform:scale(1.14)}${t + 71}%{transform:none}`,
    );
  }
  move(
    1,
    "15%{transform:scale(.96,.77)}33%{transform:scale(1.05,1.11)}49%{transform:scale(.98,.91)}66%{transform:scale(1,1.03)}",
  );
}
{
  const { move } = score("report", 2860);
  trace(move, 6, 16, 29);
  trace(move, 7, 38, 31);
  // The hour hand advances one division per turn before settling back.
  move(
    8,
    "13%{transform:rotate(-1.33deg)}48%{transform:rotate(21.75deg)}66%{transform:rotate(31.17deg)}79%{transform:rotate(29.5deg)}",
    18,
    18,
  );
  move(
    2,
    "13%{transform:rotate(-16deg)}48%{transform:rotate(261deg)}66%{transform:rotate(374deg)}79%{transform:rotate(354deg)}100%{transform:rotate(360deg)}",
    18,
    18,
  );
}
for (const type of ["analytics", "medical", "money"]) {
  const name = "report-" + type;
  const { move, carry, ink } = score(name, 2710);
  carry(
    "14%{transform:translate(-.91px,1px) rotate(-9deg) scale(.87)}32%{transform:translateY(-.6px) rotate(6deg) scale(.95)}52%{transform:rotate(-3deg)}75%{transform:rotate(2deg) scale(.97)}",
    12,
    12,
    { includeExtras: true },
  );
  if (type === "analytics") {
    const series = [
      [5, 1, 3],
      [1, 2, 4],
      [3, 5, 2],
      [4, 1, 5],
      [1, 4, 3],
      [2, 4, 5],
      [5, 1, 3],
    ];
    for (let i = 0; i < 3; i++)
      move(
        i + 3,
        series
          .map(
            (values, k) =>
              `${[0, 15, 33, 49, 63, 78, 100][k]}%{d:path("M${9 + i * 3} 17v-${values[i]}")}`,
          )
          .join(""),
      );
  } else if (type === "money") write(name, ink, move, [3, 4], [24, 59, 73]);
  else
    move(
      [3, 4],
      "14%{transform:scale(.64)}24%{transform:scale(1.34)}36%{transform:scale(.81)}44%{transform:scale(1.16)}62%{transform:scale(.67)}73%{transform:scale(1.27)}84%{transform:scale(.91)}",
      12,
      14,
    );
}
