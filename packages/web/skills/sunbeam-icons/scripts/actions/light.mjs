import { score, trace } from "./score.mjs";
import line from "../data/line.json" with { type: "json" };

{
  const { move } = score("leaf", 2170);
  // Bend in a breeze without lifting the base of the stem.
  move(
    [1, 2],
    "19%{transform:rotate(-16deg) scale(.8)}43%{transform:rotate(17deg) scale(.85)}62%{transform:rotate(-8deg) scale(.91)}79%{transform:rotate(5deg) scale(.94)}",
    7,
    17,
  );
}
{
  const { move } = score("letter-spacing", 1930);
  const frames = [
    [0, 1, 0],
    [18, 0.68, 1.43],
    [43, 1.27, -1.58],
    [59, 1.27, -1.58],
    [79, 0.89, 0.51],
    [100, 1, 0],
  ];
  move(3, frames.map(([t, s]) => `${t}%{transform:scaleX(${s})}`).join(""), 12, 12);
  for (const sign of [1, -1])
    move(
      sign === 1 ? 1 : 2,
      frames.map(([t, , x]) => `${t}%{transform:translateX(${sign * x}px)}`).join(""),
    );
}
{
  const { move } = score("letters", 2210, { separateStrokes: true });
  // Form A with a separate crossbar, then write Z in one continuous line.
  trace(move, 1, 17, 28);
  trace(move, 2, 46, 10);
  move(
    3,
    "0%,45%,100%{stroke-dasharray:1.24 1.24;stroke-dashoffset:0;opacity:1}56%,60%{opacity:0;stroke-dashoffset:1.21}64%{opacity:1}90%{stroke-dashoffset:0}",
  );
}
{
  const { move, mask } = score("library", 2130);
  // Take the tilted volume out, align the spine, and let it lean again.
  move(
    1,
    "17%{transform:translateY(-1.48px) rotate(-5deg)}37%,52%{transform:translate(-1.09px,-3.66px) rotate(9.5deg)}69%{transform:translateY(.46px) rotate(9.5deg)}82%{transform:rotate(-4deg)}",
    18.6,
    20.4,
  );
  mask("b3", 1);
}
{
  const { move, carry } = score("lifebuoy", 2300);
  move(
    [3, 4, 5, 6],
    "13%{transform:rotate(-13deg)}76%{transform:rotate(191deg)}94%,100%{transform:rotate(180deg)}",
    12,
    12,
  );
  carry(
    "15%{transform:translateY(1.55px) scale(.83)}45%{transform:translateY(-1.68px) scale(.85)}68%{transform:translateY(1.08px) scale(.94)}85%{transform:translateY(-.37px)}",
    12,
    12,
  );
}
{
  const { move } = score("ligature", 1860, { separateStrokes: true });
  // Join the two capitals along the shared cross stroke.
  const frames = [
    [0, 0, 10.5],
    [21, 0.84, 9],
    [43, -1.43, 14.68],
    [62, -1.43, 14.68],
    [81, 0.33, 10.18],
    [100, 0, 10.5],
  ];
  move(3, frames.map(([t, , x]) => `${t}%{d:path("M4 11L${x} 11")}`).join(""));
  move([4, 5], frames.map(([t, x]) => `${t}%{transform:translateX(${x}px)}`).join(""));
}
{
  const { move } = score("light-switch", 1690);
  // The indicator crosses the rocker as the lower edge is depressed.
  move(
    1,
    "16%{transform:translateY(-.81px) scaleY(.89)}32%,61%{transform:translateY(1.14px)}76%{transform:scaleY(.91)}",
  );
  move(
    2,
    "16%{transform:translateY(-1.21px)}32%,61%{transform:translateY(4.76px) scale(1.22)}76%{transform:translateY(-.37px)}",
  );
}
{
  const { ink } = score("lightbulb", 1930);
  ink(
    "M9.5 10L12 12.8L14.5 10",
    "7%{opacity:0;stroke-dasharray:9;stroke-dashoffset:9}19%,77%{opacity:1;stroke-dashoffset:0}94%{opacity:0;stroke-dasharray:9;stroke-dashoffset:-9}",
    undefined,
    undefined,
    1.6,
  );
  for (const [d, t] of [
    ["M3.3 4.34L2.21 3.29M20.7 4.34L21.79 3.29", 8],
    ["M2.62 9.31H1.17M21.38 9.31H22.83", 16],
    ["M4.18 14.51L2.67 15.59M19.82 14.51L21.33 15.59", 22],
  ]) {
    ink(
      d,
      `${t}%{opacity:0;transform:scale(.84)}${t + 13}%{opacity:1;transform:none}${t + 22}%{opacity:.23}${t + 34}%,71%{opacity:1}89%{opacity:0;transform:scale(.85)}`,
      12,
      9,
      1.62,
    );
  }
}
{
  const { move, ink } = score("lighthouse", 2360);
  // Sweep a beam out to sea on alternating sides. Keep both ends clear
  // of the lantern room when the light crosses the viewing axis.
  for (const sign of [-1, 1]) {
    const poses = [
      [0, 1.5, 0],
      [17, sign === -1 ? 4.61 : 0.28, -1.6],
      [34, sign === -1 ? 4.61 : 0.28, 1.6],
      [47, 0.3, 0],
      [61, sign === 1 ? 4.61 : 0.28, -1.6],
      [79, sign === 1 ? 4.61 : 0.28, 1.6],
      [100, 1.5, 0],
    ];
    move(
      sign === -1 ? 1 : 2,
      poses
        .map(([t, w, v]) => {
          const p = `${12 + 10 * sign} ${5 + v}`,
            q = `${12 + (10 - w) * sign} 5`;
          return `${t}%{d:path("M${sign === -1 ? p : q}L${sign === -1 ? q : p}")}`;
        })
        .join(""),
    );
  }
  ink(
    "M11.81 5.82H12.19",
    "9%,46%,92%{opacity:0}24%,70%{opacity:1}",
    undefined,
    undefined,
    1.51,
  );
}
{
  const { move } = score("line-height", 1980);
  const poses = [
    [0, 3],
    [23, 6.87],
    [38, 6.87],
    [61, 1.48],
    [80, 4.03],
    [100, 3],
  ];
  move(
    1,
    poses
      .map(
        ([t, y]) =>
          `${t}%{d:path("M5 ${y}L5 ${24 - y}M7 ${y + 2}L5 ${y}L3 ${y + 2}M3 ${22 - y}L5 ${24 - y}L7 ${22 - y}")}`,
      )
      .join(""),
  );
  for (const sign of [1, -1])
    move(
      sign === 1 ? 2 : 4,
      poses.map(([t, y]) => `${t}%{transform:translateY(${(y - 3) * sign}px)}`).join(""),
    );
}
{
  const { move } = score("line-squiggle", 2130);
  // Each crest lags its neighbour, leaving both endpoints fixed.
  const frames = Array.from({ length: 17 }, (_, j) => {
    const phase = (j * Math.PI) / 4;
    const wave = (i) => 5.5 * Math.cos(phase - i * 0.76 * Math.sin((Math.PI * j) / 16));
    let d = "M3 12";
    for (let i = 0; i < 4; i++) {
      const offset = j === 0 || j === 16 ? 5.5 : wave(i);
      d += `Q${5.25 + i * 4.5} ${+(12 + (i % 2 ? 1 : -1) * offset).toFixed(3)} ${7.5 + i * 4.5} 12`;
    }
    return `${6.25 * j}%{d:path("${d}");animation-timing-function:linear}`;
  });
  move(1, frames.join(""));
}
{
  const { move } = score("line-style", 2120, { separateStrokes: true });
  trace(move, 1, 17, 24);
  for (let i = 0; i < 3; i++) trace(move, 2 + i, 34 + 7 * i, 11);
  for (let i = 0; i < 5; i++) {
    const t = 46 + 7 * i;
    move(
      i + 5,
      `${t}%{transform:none}${t + 8}%{transform:translateY(-3px) scale(1.37)}${t + 17}%{transform:none}`,
    );
  }
}
{
  const { move } = score("link-2", 1970);
  // Pull the two open ends apart, then reconnect them along the diagonal.
  for (const sign of [-1, 1])
    move(
      sign === -1 ? 1 : 2,
      `12%{transform:translate(${-1.56 * sign}px,${1.56 * sign}px)}34%,47%{transform:translate(${sign * 0.88}px,${-sign * 0.88}px) rotate(${sign * 23}deg) scale(.81)}63%{transform:translate(${-sign * 1.44}px,${sign * 1.44}px)}81%{transform:none}`,
      sign === 1 ? 16 : 8,
      sign === 1 ? 8 : 16,
    );
  trace(move, 3, 48, 31);
}
{
  const { move } = score("lipstick", 1920);
  // Retract the tip without letting the lower corners leave the sleeve.
  const original = line.lipstick
    .split("</defs>")
    .at(-1)
    .match(/<path d="([^"]+)"/)[1];
  move(
    1,
    [
      [0, 0],
      [14, -0.52],
      [41, 8.66],
      [55, 8.66],
      [77, -0.66],
      [88, 0.7],
      [100, 0],
    ]
      .map(([t, h]) => {
        const d = original.replace(
          /([.\d]+) ([.\d]+)/g,
          (_, x, y) => x + " " + (+y === 21 ? 21 : +(+y + h).toFixed(3)),
        );
        return `${t}%{d:path("${d}")}`;
      })
      .join(""),
  );
}
