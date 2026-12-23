import { score } from "./score.mjs";
{
  const { move } = score("comet", 2250);
  // The nucleus stays solid, even when the three streamers vanish.
  const poses = [
    [0, 0, 1],
    [21, -6.58, 0.84],
    [29, -6.94, 0.78],
    [48, 2.32, 1.04],
    [58, 1.35, 1],
    [72, -1.82, 0.92],
    [83, 0.38, 1.02],
    [100, 0, 1],
  ];
  move(
    1,
    poses
      .map(([t, d, s]) => `${t}%{transform:translate(${d}px,${d}px) scale(${s})}`)
      .join(""),
    15.5,
    15.5,
  );
  for (const [j, x, y] of [
    [2, 11, 11],
    [3, 12.5, 7.5],
    [4, 7.5, 12.5],
  ]) {
    // Tail tips share the head's travel at every stop. Shorten
    // each streamer independently as the nucleus winds back.
    const lengths = [1, 0.16, 0.15, 1.31, 1.18, 0.44, 0.97, 1];
    move(
      j,
      poses
        .map(([t, d], i) => {
          const k = lengths[i],
            alpha = [1, 0, 0, 1, 1, 0.4, 1, 1][i];
          return `${t}%{opacity:${alpha};transform:translate(${d}px,${d}px) scale(${k})}`;
        })
        .join("") + `${31 + j * 2}%{opacity:0}`,
      x,
      y,
    );
  }
}
{
  const { move } = score("components", 2470);
  // Send the diamonds around the hub in quarter steps. Counter-
  // rotate the facets so the tile edges remain aligned on every stop.
  const stops = [
    [0, 0, 6, 1],
    [14, -0.15, 5.82, 0.79],
    [20, 0.08, 6.53, 0.9],
    [27, 0.48, 7.61, 0.88],
    [32, 0.84, 7.6, 0.93],
    [36, 1, 7.54, 1],
    [51, 1, 5.74, 0.81],
    [56, 1.16, 6.93, 0.89],
    [62, 1.51, 7.44, 0.9],
    [68, 1.83, 7.32, 0.93],
    [73, 2, 7.11, 1.09],
    [85, 2.09, 6.19, 0.93],
    [100, 2, 6, 1],
  ];
  for (const [i, x, y] of [
    [1, -1, 0],
    [2, 1, 0],
    [3, 0, -1],
    [4, 0, 1],
  ]) {
    const r = (v) => +v.toFixed(3);
    const frame = ([t, a, d, k]) => {
      const s = Math.sin((a * Math.PI) / 2),
        c = Math.cos((a * Math.PI) / 2);
      return `${t}%{transform:translate(${r(d * (c * x - s * y) - 6 * x)}px,${r(d * (s * x + c * y) - 6 * y)}px) scale(${k})}`;
    };
    move(i, stops.map(frame).join(""), 12 + 6 * x, 12 + 6 * y);
  }
}
{
  const { move } = score("confetti", 2520);
  move(
    10,
    "17%{transform:scale(.76)}29%{transform:scale(1.1)}42%{transform:scale(.91)}61%{transform:none}",
    3.6,
    20.4,
  );
  // Burst on independent parabolas from the mouth of the cone.
  for (const [i, x, y, u, v, s] of [
    [[1, 2], 5, 5, 4.3, 4.6, -1],
    [3, 11.25, 5, 9.11, 2.7, 1],
    [[4, 5], 19, 5, 20, 3.56, 1],
    [6, 14.5, 9.5, 15.1, 5.45, -1],
    [7, 19, 12.75, 21.45, 10.35, 1],
    [[8, 9], 19, 19, 20.1, 15.66, -1],
  ]) {
    const t = Math.round(24 + ((y + x) % 7));
    move(
      i,
      `14%{opacity:0;transform:scale(.41)}${t}%{opacity:0;transform:translate(${10.75 - x}px,${13.25 - y}px) rotate(${-180 * s}deg) scale(.37)}${t + 7}%{opacity:1}${t + 21}%{transform:translate(${u - x}px,${v - y}px) rotate(${112 * s}deg) scale(1.19)}${t + 44}%{opacity:1;transform:translate(.45px,2.21px) rotate(${245 * s}deg) scale(.87)}${t + 53}%{opacity:0;transform:translate(-.21px,2.53px) rotate(${324 * s}deg) scale(.34)}100%{opacity:1;transform:rotate(${360 * s}deg)}`,
      x,
      y,
    );
  }
}
{
  const { move } = score("congruent-to", 2270);
  const wave = [
    [0, 7.686, 2.624],
    [19, 6.41, 4.11],
    [39, 7, -3.45],
    [57, 6.84, 3.49],
    [73, 7.61, -1.61],
    [100, 7.686, 2.624],
  ];
  move(
    3,
    wave
      .map(
        ([t, y, h]) =>
          `${t}%{d:path("M5 ${y}c2.333 ${-h} 4.667 ${+(-h * 0.707).toFixed(3)} 7 .064s4.667 ${+(h * 1.0244).toFixed(3)} 7 .064")}`,
      )
      .join(""),
  );
  for (const j of [0, 1]) {
    const t = 9 + j * 11;
    move(
      1 + j,
      `${t}%{transform:scaleX(.61)}${t + 17}%{transform:scaleX(1.29)}${t + 37}%{transform:scaleX(.71)}${t + 58}%{transform:scaleX(1.11)}`,
      12,
      13 + j * 4,
    );
  }
}
{
  const { move, dot } = score("connection", 2400);
  // Trim the connector by the radius at both moving sockets.
  const stops = [
    [0, 6.5, 6.5],
    [17, 4.63, 9.12],
    [36, 4.5, 12],
    [52, 5.38, 15.75],
    [71, 4.44, 10.4],
    [84, 6.86, 6.26],
    [100, 6.5, 6.5],
  ];
  for (const s of [1, -1])
    move(
      s > 0 ? 1 : 2,
      stops
        .map(
          ([t, x, y]) =>
            `${t}%{transform:translate(${(6.5 - x) * s}px,${(y - 6.5) * s}px)}`,
        )
        .join(""),
    );
  const point = (x, y, s) => {
    const k = 1 - 2.5 / Math.hypot(12 - x, 12 - y);
    return `${+(12 + s * k * (12 - x)).toFixed(3)} ${+(12 + s * k * (y - 12)).toFixed(3)}`;
  };
  move(
    3,
    stops
      .map(([t, x, y]) => `${t}%{d:path("M${point(x, y, -1)}L${point(x, y, 1)}")}`)
      .join(""),
  );
  dot(
    12,
    12,
    1.94,
    "19%{opacity:0;transform:translate(-3.5px,1px)}36%{opacity:1;transform:none}47%{opacity:0;transform:translate(4px,2px)}55%{opacity:0;transform:translate(3px,1.6px)}67%{opacity:1;transform:none}76%{opacity:0;transform:translate(-3px,1px)}",
  );
}
