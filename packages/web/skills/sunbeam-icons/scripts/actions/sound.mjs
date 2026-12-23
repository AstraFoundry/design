import { score } from "./score.mjs";
{
  const { move, dot } = score("atom", 2040);
  move(1, "18%,64%{transform:scale(.72)}39%,78%{transform:scale(1.25)}");
  move(2, "9%,81%{opacity:.44}");
  // Two electrons on opposite inclinations, with the orbital planes
  // stationary. Sample their positions in the drawing's local grid.
  for (const sign of [1, -1]) {
    const path = Array.from({ length: 41 }, (_, i) => {
      const a = (2 * Math.PI * i) / 40 + (sign * Math.PI) / 3;
      const u = 10 * Math.cos(a),
        v = 4.4 * Math.sin(a);
      const dx = (u - sign * v) / Math.SQRT2,
        dy = (sign * u + v) / Math.SQRT2;
      return `${i * 2.5}%{transform:translate(${dx.toFixed(3)}px,${dy.toFixed(3)}px);opacity:${Math.min(1, i / 3, (40 - i) / 4)};animation-timing-function:linear}`;
    });
    dot(12, 12, 1.7, path.join(""));
  }
}
{
  const { move } = score("audio-lines", 1620);
  const bars = [
    [1, 0.51, 1.91, 0.81, 1.44, 0.56, 1],
    [1, 1.15, 0.37, 0.91, 1.31, 0.52, 1],
    [1, 0.75, 0.31, 1.08, 0.46, 0.72, 1],
    [1, 0.38, 1.32, 0.53, 1.76, 0.66, 1],
    [1, 1.73, 0.73, 2.45, 0.94, 1.32, 1],
  ];
  bars.forEach((values, i) =>
    move(
      i + 1,
      values
        .map((v, j) => `${[0, 13, 29, 44, 62, 78, 100][j]}%{transform:scaleY(${v})}`)
        .join(""),
      4 * (1 + i),
      12,
    ),
  );
}
{
  const { move } = score("audio-waveform", 1560);
  // Pass a crest from left to right. Adjacent half-arcs always share a tangent.
  const wave = ([a, b, c, d]) =>
    `d:path("M4 13L4 ${a}a2 2 0 0 1 4 0L8 ${b}a2 2 0 0 0 4 0L12 ${c}a2 2 0 0 1 4 0L16 ${d}a2 2 0 0 0 4 0L20 11")`;
  move(
    1,
    [
      [0, 9, 19, 5, 16],
      [17, 4, 15, 11, 14],
      [32, 10, 19, 9, 13],
      [49, 11, 14, 4, 15],
      [64, 9, 13, 10, 20],
      [81, 7, 14, 11, 14],
      [100, 9, 19, 5, 16],
    ]
      .map(([t, ...p]) => `${t}%{${wave(p)}}`)
      .join(""),
  );
}
{
  const { move, ink } = score("award", 1660);
  move(
    1,
    "14%{transform:scaleY(.37)}35%{transform:scaleY(1.05) skewX(-6deg)}53%{transform:skewX(5deg)}76%{transform:skewX(-2deg)}",
    12,
    14.8,
  );
  ink(
    "M12 5.2L13 7.6L15.6 8L13.65 9.9L14.18 12.4L12 11.1L9.82 12.4L10.35 9.9L8.4 8L11 7.6Z",
    "9%,91%{opacity:0;transform:rotate(-22deg) scale(.16)}36%{opacity:1;transform:rotate(9deg) scale(1.12)}51%,72%{opacity:1;transform:rotate(0deg) scale(1)}",
    12,
    9,
    1.33,
  );
}
{
  const { move, ink } = score("axe", 1410);
  move(
    [1, 2],
    "23%{transform:translate(-1px,1px) rotate(-17deg) scale(.89)}42%{transform:translate(-1px,-1px) rotate(16deg)}52%{transform:rotate(6deg)}67%{transform:rotate(10deg)}",
    10,
    16,
  );
  ink(
    "M17 17L19 20M19 15L22 16",
    "37%,68%{opacity:0;transform:scale(.27)}46%{opacity:1;transform:scale(1)}",
    16,
    14,
    1.55,
  );
}
{
  const { move, dot } = score("axis-3d", 1580);
  for (let i = 0; i < 3; i++) {
    const t = 12 * i;
    move(
      i + 1,
      `${t}%{transform:none}${t + 11}%{transform:scale(.24);opacity:.13}${t + 23}%{transform:scale(1.52);opacity:1}${t + 37}%{transform:none}`,
    );
  }
  dot(
    4,
    20,
    1.44,
    "0%{opacity:0}10%{opacity:1}52%{transform:translate(16.5px,-16.5px);opacity:1}70%{transform:translate(16.5px,-16.5px) scale(.6);opacity:0}",
  );
}
