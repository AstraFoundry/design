import { score } from "./score.mjs";
{
  const { move, ink } = score("current-location", 2350);
  move(
    1,
    "16%{transform:translate(2.22px,-2.3px) scale(.67)}33%{transform:translate(-2.76px,-.61px) scale(.73)}48%{transform:translate(.83px,1.77px) scale(.75)}63%{transform:none}73%{transform:scale(1.27)}84%{transform:none}",
    12,
    12,
  );
  move(
    [3, 4, 5, 6],
    "14%{transform:rotate(-16deg)}48%{transform:rotate(77deg)}69%{transform:rotate(96deg)}100%{transform:rotate(90deg)}",
    12,
    12,
  );
  ink(
    "M6 12a6 6 0 1 1 12 0a6 6 0 1 1 -12 0",
    "59%{opacity:0;transform:scale(.54)}71%{opacity:1;transform:none}87%{opacity:0;transform:scale(1.24)}",
    12,
    12,
    1.27,
  );
}
{
  const { move, ink } = score("cursor-text", 2510);
  // Advance a full cell for each letter, then backspace.
  const stops = [
    [0, 0],
    [12, -6.45],
    [29, 0],
    [46, 6.45],
    [59, 6.45],
    [73, 0],
    [87, -6.45],
    [100, 0],
  ];
  move([1, 2, 3], stops.map(([t, d]) => `${t}%{transform:translateX(${d}px)}`).join(""));
  for (const [j, d] of [
    "M4 15L6 9L8 15M5 13H7",
    "M11 9V15H13a1.5 1.5 0 0 0 0 -3H11H13a1.5 1.5 0 0 0 0 -3Z",
  ].entries()) {
    const t = 22 + j * 17;
    ink(
      d,
      `${t}%{opacity:0;transform:scale(.46)}${t + 8}%,${70 - j * 14}%{opacity:1;transform:none}${74 - j * 14}%{opacity:0;transform:scale(.41)}`,
      6 + j * 6,
      12,
      1.43,
    );
  }
}
{
  const { move } = score("cut", 2240);
  // The two blades share a pin. Keep handle centres farther apart
  // than both outside radii combined, even on the second snip.
  for (const s of [-1, 1]) {
    const poses = [
      [0, 0],
      [13, -6],
      [27, 7],
      [44, -6],
      [58, 7],
      [71, 1],
      [82, 6],
      [100, 0],
    ];
    move(
      s < 0 ? 1 : 2,
      poses.map(([t, a]) => `${t}%{transform:rotate(${s * a}deg)}`).join(""),
      12,
      11.36,
    );
    // Angled shanks let the blade tips meet before the handles touch.
    move(
      s < 0 ? 3 : 4,
      poses
        .map(([t, a]) => {
          const rad = (s * a * Math.PI) / 180;
          const x = 12 + 2.85 * s * Math.cos(rad) - 3.49 * Math.sin(rad);
          const y = 11.36 + 2.85 * s * Math.sin(rad) + 3.49 * Math.cos(rad);
          const angle = ((a >= 0 ? 39.19 * (1 - a / 7) : 39.19 - a) * Math.PI) / 180;
          const tx = 12 - s * 9.496 * Math.sin(angle),
            ty = 11.36 - 9.496 * Math.cos(angle);
          const r = (v) => +v.toFixed(3);
          return `${t}%{d:path("M${r(x)} ${r(y)}L12 11.36L${r(tx)} ${r(ty)}")}`;
        })
        .join(""),
    );
  }
}
for (const out of [false, true]) {
  const { move, mask } = score("database-" + (out ? "export" : "import"), 2290);
  const frames = out
    ? [
        [0, 0],
        [17, -3.61],
        [36, 0.74],
        [48, -0.32],
        [62, -2.93],
        [78, 0.73],
        [100, 0],
      ]
    : [
        [0, 0],
        [15, 0.71],
        [36, -3.48],
        [47, -2.75],
        [62, 0.74],
        [78, -3.24],
        [100, 0],
      ];
  move(
    [4, 5],
    frames
      .map(([t, d]) => `${t}%{transform:translate(${out ? d : 0}px,${out ? 0 : d}px)}`)
      .join(""),
  );
  mask("clear", 4);
  move(
    1,
    out
      ? "18%{transform:scaleY(.57)}36%{transform:scaleY(1.14)}62%{transform:scaleY(.56)}78%{transform:none}"
      : "18%{transform:scaleY(.93)}36%{transform:scaleY(1.36)}52%{transform:none}78%{transform:scaleY(1.29)}",
    12,
    6,
  );
}
{
  const { move, ink } = score("database-leak", 2540);
  const r = (x) => +x.toFixed(3);
  const frames = Array.from({ length: 21 }, (_, i) => {
    const d = Array.from({ length: 25 }, (_, j) => {
      const y =
        14 -
        Math.sin((Math.PI * i) / 10) +
        (2.34 * i) / 20 +
        Math.cos(Math.PI * (j / 6 - i / 5));
      return `${j ? "L" : "M"}${r(4 + (j * 2) / 3)} ${r(y)}`;
    }).join("");
    return `${i * 4}%{d:path("${d}");animation-timing-function:linear}`;
  });
  const rest = frames[0].replace("0%", "100%");
  move(3, frames.join("") + rest);
  for (const t of [14, 48])
    ink(
      "M20.92 14Q17.94 18 20.92 18Q23.9 18 20.92 14Z",
      `${t}%{opacity:0;transform:translateX(-.93px) scale(.26)}${t + 12}%{opacity:1;transform:translate(1px,2px) scale(.81)}${t + 24}%{opacity:1;transform:translate(1px,4.65px) scale(.72)}${t + 32}%{opacity:0;transform:translate(1px,6.28px) scale(1.12,.28)}`,
      20.92,
      16,
      1.54,
    );
}
for (const enter of [true, false]) {
  const { move, mask } = score(enter ? "door-enter" : "door-exit", 2450);
  const frames = enter
    ? [
        [0, 0],
        [14, 1.03],
        [34, -4.27],
        [53, -3.71],
        [72, 1.11],
        [86, -1.89],
        [100, 0],
      ]
    : [
        [0, 0],
        [17, -4.26],
        [38, 1.06],
        [51, -0.35],
        [66, -3.72],
        [82, 1.11],
        [100, 0],
      ];
  move(4, frames.map(([t, d]) => `${t}%{transform:translateX(${d}px)}`).join(""));
  mask("clear", 4);
  // Swing the latch about the left jamb while keeping its height.
  move(
    1,
    "17%{transform:translateX(-1px)}39%,57%{transform:translateX(-4.26px)}76%{transform:translateX(.51px)}",
  );
}
{
  const { carry, move } = score("door-hanger", 2540);
  carry(
    "15%{transform:rotate(19deg)}36%{transform:rotate(-18deg)}55%{transform:rotate(12deg)}72%{transform:rotate(-7deg)}85%{transform:rotate(3deg)}",
    12,
    6,
  );
  move(
    2,
    "19%{transform:scale(.68)}37%{transform:scale(1.63)}53%{transform:scale(.77)}69%{transform:scale(1.39)}",
    12,
    17,
  );
}
{
  const { move, mask } = score("drag-drop", 2500);
  const travel = [
    [0, 0],
    [15, -0.74],
    [28, -0.74],
    [47, -4],
    [63, -4],
    [81, 0],
    [100, 0],
  ];
  for (const i of [1, 2])
    move(
      i,
      travel
        .map(([t, d]) => {
          const k = i === 2 && [15, 63].includes(t) ? 0.78 : 1;
          return `${t}%{transform:translate(${d}px,${d}px) scale(${k})}`;
        })
        .join(""),
      13,
      13,
    );
  mask("clear", 2);
  move([3, 4, 5, 6, 7, 8, 9], "30%{opacity:1}43%,66%{opacity:0}83%{opacity:1}");
}
