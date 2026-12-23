import { score, trace } from "./score.mjs";

for (const flat of [false, true]) {
  // The tail clears the tip of the fold. Keep the paper and fold under
  // one transform so the cutout follows the flight, even at full speed.
  const { carry, ink } = score(flat ? "send-horizontal" : "send", flat ? 1990 : 2240);
  carry(
    flat
      ? "17%{transform:translate(-3.6px,1.15px) rotate(8deg) scale(.69)}28%{transform:translate(-3.9px,1px) scale(.67)}56%{transform:translate(4.68px,-1.43px) rotate(-8deg) scale(.58)}70%{transform:translate(4.36px,-.58px) scale(.61)}"
      : "16%{transform:translate(-2.82px,2.37px) rotate(-13deg) scale(.69)}28%{transform:translate(-3.44px,3.44px) scale(.65)}57%{transform:translate(4.86px,-4.86px) scale(.54)}71%{transform:translate(3.52px,-3.52px) rotate(12deg) scale(.61)}",
    12,
    12,
  );
  ink(
    flat ? "M2 12H10.12" : "M3.47 20.53L12.88 11.12",
    "28%{transform:scale(.04);opacity:0}39%{opacity:1}57%{transform:none;opacity:1}68%{transform:scale(.76);opacity:0}",
    flat ? 2 : 3.47,
    flat ? 12 : 20.53,
    1.58,
  );
}
{
  const { move, mask } = score("send-to-back", 2260);
  // Separate the corners, pass the middle sheet through it and close the
  // foreground around it. Each foreground square owns its cutout.
  for (const i of [2, 3]) {
    const s = i === 2 ? 1 : -1;
    move(
      i,
      `19%{transform:translate(${-1.62 * s}px,${-1.62 * s}px) scale(.77)}43%{transform:translate(${-2.22 * s}px,${-2.22 * s}px) scale(.62)}60%{transform:translate(${-0.9 * s}px,${-0.9 * s}px) scale(.78)}81%{transform:translate(${1.0 * s}px,${-0.91 * s}px) scale(.96)}`,
      s === 1 ? 7 : 17,
      s === 1 ? 7 : 17,
    );
    mask(i === 2 ? "upper" : "lower", i);
  }
  move(
    1,
    "18%{transform:scale(1.18)}44%{transform:rotate(-12deg) scale(.65)}66%{transform:rotate(3deg) scale(1.18)}",
    12,
    12,
  );
}
{
  const { move } = score("screen-share", 1930);
  move(
    1,
    "18%{transform:translate(-6px,2.71px) scale(.71)}32%{transform:translate(-6px,2.71px) scale(.94)}57%{transform:translate(1.2px,-1.5px)}74%{transform:translate(-1.18px,1.18px)}",
    18,
    7,
  );
}
{
  const { move, carry } = score("screw", 2450, { separateStrokes: true });
  carry(
    "14%{transform:translate(2.4px,-2.4px) scale(.73)}55%{transform:translate(-2.5px,2.5px) scale(.72)}75%{transform:translate(-2px,2px) scale(.78)}",
    12,
    12,
  );
  // Follow each ridge down the shaft. Retire the last thread before
  // introducing it at the head for the next turn.
  const stations = [
    [6, 13, 21],
    [10, 9, 19],
    [14, 13, 15],
  ];
  for (const [k, idx] of [5, 1, 2].entries()) {
    const at = (t, [x, y, b], o = 1) => `${t}%{d:path("M${x} ${y}V${b}");opacity:${o}}`;
    let keys = at(0, stations[k]);
    for (const [j, t] of [29, 49, 77].entries()) {
      const pos = (k - j + 3) % 3;
      if (!pos) keys += at(t - 12, [4, 16, 21], 0) + at(t - 11, [14, 11, 12], 0);
      keys += at(t, stations[(pos + 2) % 3]);
    }
    move(idx, keys);
  }
}
{
  const { carry, move } = score("screwdriver", 2140);
  // Turn the grip around a planted tip. The collar sweeps with the wrist.
  carry(
    "15%{transform:rotate(-21deg) scale(.78)}34%{transform:rotate(6deg) scale(.86)}52%{transform:rotate(-14deg) scale(.78)}74%{transform:rotate(4deg) scale(.89)}",
    2.08,
    21.92,
  );
  move(
    1,
    "18%,57%{transform:translate(2px,-2px)}35%,72%{transform:translate(-1.08px,1.08px)}",
  );
}
{
  const { move } = score("scroll", 2160);
  const poses = [
    [0, 0, 0],
    [21, 2.67, -2.24],
    [46, -0.83, 0.76],
    [62, -0.62, 0.4],
    [79, 1.43, -0.58],
    [100, 0, 0],
  ];
  move(
    2,
    poses
      .map(
        ([t, u, b]) =>
          `${t}%{d:path("M5 ${8 + u}L5 ${16 + b}M19 ${8 + u}L19 ${16 + b}")}`,
      )
      .join(""),
  );
  for (const i of [3, 4])
    move(
      i,
      poses
        .map(([t, u, b]) => `${t}%{transform:translateY(${i === 3 ? u : b}px)}`)
        .join(""),
    );
  move(
    1,
    "12%,29%{opacity:0;transform:scaleX(.02)}55%{transform:none;opacity:1}78%{transform:scaleX(.58)}",
    8.5,
    12,
  );
}
{
  const { carry, move, ink } = score("sd-card", 2220, { separateStrokes: true });
  carry(
    "18%{transform:translateY(-3px) scale(.67)}36%,61%{transform:translateY(1.28px) scale(.68)}75%{transform:translateY(-1.96px) scale(.69)}",
    12,
    12,
  );
  ink(
    "M3 22H21",
    "8%{opacity:0;transform:scaleX(.3)}17%,69%{opacity:1;transform:none}79%{opacity:0;transform:scaleX(.38)}",
    12,
    22,
    1.54,
  );
  for (const i of [1, 2])
    move(
      i,
      `${26 + i * 6}%,${45 + i * 6}%{transform:scaleY(1.98)}${35 + i * 6}%,${54 + i * 6}%{transform:scaleY(.69)}`,
      4 + i * 4,
      6,
    );
}
for (const code of [false, true]) {
  const { move, carry } = score(code ? "search-code" : "search-slash", 2320, {
    separateStrokes: code,
  });
  const path = [
    [0, 0, 0, 0, 1],
    [14, -2.68, 1.08, 24, 0.73],
    [32, 0.69, -3.14, -16, 0.71],
    [48, 3.15, 0.49, 31, 0.71],
    [64, -0.88, 3.17, -21, 0.68],
    [81, -1.64, -0.98, 13, 0.81],
    [100, 0, 0, 0, 1],
  ];
  carry(
    path
      .map(
        ([t, x, y, a, k]) =>
          `${t}%{transform:translate(${x}px,${y}px) rotate(${a}deg) scale(${k})}`,
      )
      .join(""),
    11,
    11,
  );
  // Counter-rotate the code so the brackets stay readable as we scan.
  if (code)
    for (const i of [1, 2])
      move(
        i,
        path
          .map(
            ([t, , , a]) =>
              `${t}%{transform:rotate(${-a}deg) translateX(${(i === 1 ? 1 : -1) * ({ 14: 0.36, 32: -1.12, 48: 0.44, 64: -1.19 }[t] ?? 0)}px)}`,
          )
          .join(""),
        11,
        11,
      );
  else trace(move, 1, 38, 29);
}
{
  const { move } = score("search-sparkle", 2270);
  move(
    [1, 2],
    "16%{transform:translate(-1.24px,.76px) rotate(22deg) scale(.78)}34%{transform:translate(.38px,-1.91px) rotate(-12deg) scale(.73)}51%{transform:translate(2.6px,.2px) rotate(27deg) scale(.68)}71%{transform:translate(.25px,2px) rotate(-16deg) scale(.72)}85%{transform:translate(-.6px,-.23px) scale(.83)}",
    6.9,
    7.5,
  );
  move(
    3,
    "20%{transform:rotate(79deg) scale(1.37)}37%,61%{transform:rotate(135deg) scale(.08)}77%{transform:rotate(201deg) scale(1.27)}100%{transform:rotate(360deg)}",
    13,
    3.5,
  );
}
{
  const { move } = score("section", 2240);
  // Keep one of the two crossing loops legible during the handoff.
  for (const i of [1, 2]) {
    const t = i === 1 ? 5 : 43;
    move(
      i,
      `0%,100%{stroke-dasharray:1.26;stroke-dashoffset:0}${t}%{opacity:1;stroke-dashoffset:0}${t + 11}%{opacity:0;stroke-dashoffset:1.19}${t + 17}%{opacity:1}${t + 45}%{stroke-dashoffset:0}`,
    );
  }
}
{
  const { move, carry, ink } = score("security-key", 2070);
  carry(
    "15%{transform:translateX(-3px) scale(.7)}37%,63%{transform:translateX(1px) scale(.7)}78%{transform:translateX(-2.1px) scale(.72)}",
    12,
    12,
  );
  ink(
    "M21.54 6.55V17.45",
    "7%{transform:scaleY(.15);opacity:0}18%,69%{transform:none;opacity:1}79%{opacity:0}",
    21.54,
    12,
    1.61,
  );
  move(
    1,
    "32%{transform:none}43%{transform:scale(.37)}55%{transform:scale(1.33)}69%{transform:none}",
    8,
    12,
  );
}
{
  const { move } = score("seed-packet", 2050);
  move(2, "19%{transform:translateY(-1.21px)}59%{transform:translateY(-.96px)}");
  move(
    3,
    "16%{transform:scale(.49) rotate(-38deg)}46%{transform:scale(1.11) rotate(-10deg)}68%{transform:scale(1.03) rotate(9deg)}",
    6,
    12,
  );
}
{
  const { move } = score("seesaw", 2340, { separateStrokes: true });
  // Preserve plank length. Both handles stay upright at the moving ends.
  const poses = [
    [0, 4],
    [22, -3.8],
    [46, 3.13],
    [66, -1.9],
    [83, 0.68],
    [100, 4],
  ].map(([t, y]) => [t, +Math.sqrt(52 - y * y).toFixed(4), y]);
  move(
    1,
    poses
      .map(([t, x, y]) => `${t}%{d:path("M${8 - x} ${8 + y}L${8 + x} ${8 - y}")}`)
      .join(""),
  );
  for (const i of [2, 3])
    move(
      i,
      poses
        .map(
          ([t, x, y]) =>
            `${t}%{transform:translate(${(i === 2 ? -1 : 1) * (x - 6)}px,${(i === 2 ? 1 : -1) * (y - 4)}px)}`,
        )
        .join(""),
    );
}
{
  const { move, ink } = score("semicircle", 2130);
  // Rise above a stationary horizon with a constant stroke weight.
  move(
    1,
    [
      [0, 10],
      [16, 3.16],
      [46, 11.35],
      [65, 10.94],
      [82, 8.46],
      [100, 10],
    ]
      .map(
        ([t, h]) =>
          `${t}%{d:path("M2 17C2 ${17 - 0.5523 * h} 6.477 ${17 - h} 12 ${17 - h}L12 ${17 - h}C17.523 ${17 - h} 22 ${17 - 0.5523 * h} 22 17L22 17L2 17Z")}`,
      )
      .join(""),
  );
  ink(
    "M12 1.36V2.63M3.58 3.5L4.66 4.75M20.42 3.5L19.34 4.75",
    "29%{opacity:0;transform:translateY(2px)}49%,64%{opacity:1;transform:none}78%{opacity:0;transform:translateY(1px)}",
    12,
    12,
    1.61,
  );
}
for (const horizontal of [true, false]) {
  const { move } = score("separator-" + (horizontal ? "horizontal" : "vertical"), 1950);
  const axis = horizontal ? "Y" : "X";
  for (const i of [2, 3]) {
    const s = i === 2 ? 1 : -1;
    move(
      i,
      `23%{transform:translate${axis}(${s * 1.42}px)}43%{transform:translate${axis}(${-s * 0.63}px)}62%{transform:translate${axis}(${s * 1.32}px)}77%{transform:none}`,
    );
  }
  move(
    1,
    `22%,61%{transform:scale${horizontal ? "X" : "Y"}(.39)}42%,81%{transform:none}`,
    12,
    12,
  );
}
