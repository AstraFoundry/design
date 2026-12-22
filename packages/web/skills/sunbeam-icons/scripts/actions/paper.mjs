import { score, trace } from "./score.mjs";
import line from "../data/line.json" with { type: "json" };
{
  const { move } = score("pants", 1970, { separateStrokes: true });
  // Keep the waistband still and swing each cuff a beat apart.
  const poses = [
    [0, 0, 0, 0, 0],
    [22, -1.27, -1.34, -1, -0.24],
    [43, 0.54, -0.3, 0.71, -1.87],
    [67, 1.61, -1.64, 1.44, -0.24],
    [83, -0.47, 0, -0.47, -0.7],
    [100, 0, 0, 0, 0],
  ];
  move(
    2,
    poses
      .map(([t, x, y, u, v]) => {
        const l = 4 + ((x - 1) * 3) / (12 + y),
          r = 12 + ((1 + u) * 3) / (12 + v);
        return `${t}%{d:path("M${l} 5H${r}")}`;
      })
      .join(""),
  );
  move(
    1,
    poses
      .map(
        ([t, x, y, u, v]) =>
          `${t}%{d:path("M4 2H12L${13 + u} ${14 + v}H${10 + u}L8 7L${6 + x} ${14 + y}H${3 + x}Z")}`,
      )
      .join(""),
  );
}
{
  const { move } = score("paper-shredder", 2220);
  // Strands lengthen as the sheet disappears into the slot.
  move(
    5,
    [
      [0, 3],
      [19, 1.7],
      [34, 4],
      [65, 8.94],
      [72, 8.94],
      [100, 3],
    ]
      .map(
        ([t, y]) =>
          `${t}%{d:path("M7 10V${y + 1}A1 1 0 0 1 8 ${y}H16A1 1 0 0 1 17 ${y + 1}V10")}`,
      )
      .join(""),
  );
  for (let i = 0; i < 4; i++) {
    const t = 36 + i * 6;
    move(
      i + 1,
      `16%{transform:scaleY(.14)}${t}%{transform:scaleY(${i % 2 ? 1.22 : 1.69})}${t + 14}%{transform:scaleY(.61)}${t + 25}%{transform:scaleY(${i % 2 ? 1.28 : 1.76})}${t + 33}%{transform:scaleY(.66)}`,
      6 + i * 4,
      16,
    );
  }
}
{
  const { move } = score("paperclip", 2040);
  // Flex the open end while the inner loop slips up and catches.
  move(
    1,
    [
      [0, 5, 6, 8.5],
      [17, 3.81, 5.16, 11.74],
      [44, 1.83, 8.4, 5.59],
      [63, 5.8, 7.6, 7.42],
      [79, 4.67, 5.63, 10.11],
      [100, 5, 6, 8.5],
    ]
      .map(
        ([t, x, y, h]) =>
          `${t}%{d:path("M14 ${h}V15A2 2 0 0 1 10 15V6.5A4.5 4.5 0 0 1 19 6.5V15A7 7 0 0 1 5 15L${x} ${y}")}`,
      )
      .join(""),
  );
}
{
  const { move, mask } = score("parachute", 2610);
  // The load lags the canopy. All three cords use the transformed
  // attachment points, including the centre of the scalloped hem.
  const poses = [
    [0, 0, 1, 0, 0, 0],
    [19, -1.56, 0.84, 0.59, 1.76, -1.57],
    [43, 1.83, 0.82, 0.25, -1.88, -1.19],
    [64, -1.18, 0.91, 0.52, 1.72, -0.55],
    [83, 0.12, 0.98, 0, -0.93, -0.18],
    [100, 0, 1, 0, 0, 0],
  ];
  move(
    3,
    poses
      .map(([t, x, k, y]) => `${t}%{transform:translate(${x}px,${y}px) scale(${k})}`)
      .join(""),
    12,
    12,
  );
  mask(0, 3);
  move(
    2,
    poses.map(([t, , , , u, v]) => `${t}%{transform:translate(${u}px,${v}px)}`).join(""),
  );
  move(
    1,
    poses
      .map(
        ([t, x, k, y, u, v]) =>
          `${t}%{d:path("M${12 + x - 10 * k} ${12 + y}L${10.5 + u} ${20 + v}M${12 + x} ${12 + y - 1.713 * k}L${12 + u} ${20 + v}M${12 + x + 10 * k} ${12 + y}L${13.5 + u} ${20 + v}")}`,
      )
      .join(""),
  );
}
{
  const { move } = score("parallelogram", 1940);
  const d = line.parallelogram.match(/<path d="([^"]+)"/)[1];
  move(
    1,
    [
      [0, 0],
      [27, 0.45],
      [48, 0.9],
      [66, 0.68],
      [88, 0.03],
      [100, 0],
    ]
      .map(([t, k]) => {
        const shape = d.replace(
          /([.\d]+) ([.\d]+)/g,
          (_, x, y) => +(+x + k * (y - 12)).toFixed(3) + " " + y,
        );
        return `${t}%{d:path("${shape}")}`;
      })
      .join(""),
  );
}
{
  const { move, ink } = score("parentheses", 1850);
  for (const [i, s] of [
    [1, -1],
    [2, 1],
  ])
    move(
      i,
      `17%{transform:translateX(${-s * 2.1}px) scaleY(.82)}38%,61%{transform:translateX(${s * 2.24}px)}78%{transform:translateX(${-s * 0.42}px) scaleY(.86)}`,
      12,
      12,
    );
  ink(
    "M13.64 7L10.36 17",
    "0%,100%{stroke-dasharray:12}28%{opacity:0;stroke-dashoffset:11.5}44%,59%{opacity:1;stroke-dashoffset:0}76%{opacity:0;stroke-dashoffset:-11.5}",
    12,
    12,
    1.86,
  );
}
{
  const { move } = score("parking", 1820);
  trace(move, 1, 23, 52);
}
{
  const { move } = score("party-popper", 2180, { separateStrokes: true });
  move(
    [7, 8, 10],
    "21%{transform:translate(-.22px,.22px) scale(.79)}36%{transform:scale(1.07)}52%{transform:scale(.93)}",
    3,
    21,
  );
  for (const [i, t] of [
    [1, 35],
    [2, 27],
    [3, 39],
    [4, 43],
    [5, 31],
    [6, 36],
    [9, 42],
  ]) {
    move(
      i,
      `16%,${t}%{opacity:0;transform:scale(.07)}${t + 14}%{opacity:1;transform:scale(.94)}${t + 25}%{transform:translateY(.87px) scale(.98)}${t + 37}%{transform:none}`,
      11,
      13,
    );
  }
}
{
  const { move } = score("passkey", 1960);
  move(
    [3, 4],
    "21%{transform:translate(-1.13px,1px) scale(.77)}42%{transform:translate(.51px,-2.45px)}57%{transform:translate(.51px,-2.45px) rotate(39deg)}75%{transform:rotate(-9deg)}",
    18,
    16,
  );
  move(
    2,
    "43%{transform:none}58%{transform:translateY(.96px) scale(.84)}72%{transform:translateY(-.48px)}",
    12,
    7.1,
  );
}
{
  const { move, ink } = score("passport", 2260);
  move(
    [1, 2],
    "18%{transform:translateY(-1.45px) scaleY(.65)}34%,67%{transform:translateY(-2px) scale(.69)}",
    12,
    9,
  );
  ink(
    "M9 17H15",
    "29%{opacity:0;transform:translateY(2px) scaleX(.27)}44%,65%{opacity:1;transform:none}79%{opacity:0;transform:scaleX(.5)}",
    12,
    17,
    1.54,
  );
  move(
    3,
    "15%{transform:rotate(-7deg) scale(.92)}36%,59%{transform:rotate(5deg) scale(.93)}",
    12,
    12,
  );
}
{
  const { move } = score("password", 2380);
  const times = [22, 41, 56];
  for (const [i, t] of times.entries())
    move(
      i + 1,
      `13%,${t}%{transform:scale(.12);opacity:0}${t + 8}%{transform:scale(1.28);opacity:1}${t + 16}%{transform:none}`,
    );
  move(
    4,
    "14%,21%{transform:translateX(-11.5px)}29%,40%{transform:translateX(-7.65px)}48%,55%{transform:translateX(-3.8px)}64%{transform:none}71%,79%{opacity:0}88%{opacity:1}",
  );
}
{
  const { move } = score("pause", 1820);
  for (const [i, s] of [
    [1, -1],
    [2, 1],
  ])
    move(
      i,
      `18%{transform:translateX(${s * 1.42}px) scaleY(.66)}36%{transform:translate(${-s * 1.93}px,${s * 2.08}px) scaleY(.83)}52%{transform:translate(${-s * 1.93}px,${-s * 2.08}px) scaleY(.83)}69%{transform:scaleY(1.08)}84%{transform:none}`,
      12 + 5.5 * s,
      12,
    );
}
{
  const { move } = score("paw", 2090);
  for (const [i, x, y, t] of [
    [1, 3.3, 9.2, 19],
    [2, 8.6, 3.6, 11],
    [3, 15.4, 3.6, 15],
    [4, 20.7, 9.2, 24],
  ])
    move(
      i,
      `${t}%{transform:translateY(2.72px) scale(.51)}${t + 15}%{transform:scale(1.12,.91)}${t + 27}%{transform:translateY(.56px) scale(.82)}${t + 44}%{transform:none}`,
      x,
      y,
    );
  move(
    5,
    "18%{transform:translateY(-1px) scale(.72)}41%{transform:scale(1.19,.86)}58%{transform:scale(.9,1.06)}76%{transform:none}",
    12,
    17,
  );
}
{
  const { move } = score("pc-case", 2010, { separateStrokes: true });
  move(
    3,
    "14%{transform:scale(.38)}26%{transform:scale(1.27)}44%,63%{transform:scale(.71)}",
    12,
    17.24,
  );
  trace(move, 1, 26, 23);
  trace(move, 2, 45, 23);
}
{
  const { move, ink } = score("pda", 1980);
  move(3, "16%{transform:translateY(.58px) scaleX(.54)}31%{transform:none}");
  move(2, "14%{transform:scaleY(.19)}38%,68%{transform:scale(1.41,1.17)}", 8, 6.45);
  for (const [i, y] of [5.56, 7.42].entries())
    ink(
      `M6.79 ${y}h${2.42 - i * 0.96}`,
      `${31 + i * 12}%{opacity:0;transform:scaleX(.1)}${46 + i * 13}%,68%{opacity:1;transform:none}79%{opacity:0;transform:scaleX(.37)}`,
      6.79,
      y,
      0.81,
    );
}
