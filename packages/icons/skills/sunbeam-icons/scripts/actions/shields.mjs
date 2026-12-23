import { score, trace } from "./score.mjs";

{
  const { move } = score("server", 2110, { separateStrokes: true });
  for (let i = 0; i < 2; i++) {
    const t = 12 + 33 * i;
    move(
      2 + i,
      `${t - 10}%{transform:none}${t}%{transform:scale(1.62)}${t + 10}%{transform:scale(.44)}${t + 26}%{transform:none}`,
      8,
      8 + 8 * i,
    );
    move(
      4 + i,
      `${t - 5}%{transform:none}${t + 7}%{transform:scaleX(.15)}${t + 23}%{transform:scaleX(1.13)}${t + 35}%{transform:none}`,
      i ? 17 : 12,
      8 + i * 8,
    );
  }
}
{
  const { move } = score("server-nas", 2190, { separateStrokes: true });
  // The light on each bay follows the corresponding disk as it seats.
  for (let i = 0; i < 2; i++) {
    const t = i * 29 + 17;
    move(
      i + 1,
      `${t - 12}%{transform:none}${t}%{transform:scaleY(.32)}${t + 15}%{transform:scaleY(1.23)}${t + 24}%{transform:none}`,
      10 + 4 * i,
      6,
    );
    move(
      i + 3,
      `${t}%{transform:none}${t + 8}%{transform:scale(.25)}${t + 16}%{transform:scale(1.55)}${t + 26}%{transform:none}`,
      10 + 4 * i,
      18,
    );
  }
}
{
  const { move } = score("server-rack", 1970);
  for (let i = 1; i <= 3; i++) trace(move, i, 16 + 16 * (i - 1), 27, i === 2);
}
{
  const { move } = score("settings-hexagon", 2100);
  // Index by two flats and let the center detent land after each turn.
  move(
    2,
    "11%{transform:rotate(-8deg)}29%{transform:rotate(64deg)}42%{transform:rotate(60deg)}62%{transform:rotate(125deg)}76%{transform:rotate(119deg)}100%{transform:rotate(120deg)}",
    12,
    12,
  );
  move(
    1,
    "17%,55%{transform:scale(.55)}34%,69%{transform:scale(1.23)}47%,84%{transform:none}",
    12,
    12,
  );
}
{
  const { move, ink } = score("sewing-machine", 2350, { separateStrokes: true });
  const strokes = [14, 33, 49, 65];
  move(
    2,
    strokes
      .map((t) => `${t - 7}%{d:path("M4.5 7V8.41")}${t}%{d:path("M4.5 7V11.41")}`)
      .join("") + '78%{d:path("M4.5 7V8.41")}',
  );
  // Feed only while the needle is up. New stitches enter under its tip.
  for (const t of strokes.slice(0, 3)) {
    const remaining = strokes.filter((u) => u >= t);
    const feed = remaining
      .map(
        (u, j) =>
          `${u}%{transform:translateX(${-1.04 * j}px);opacity:${j === 0 ? 0 : 1}}${u + 3}%{opacity:1}`,
      )
      .join("");
    ink(
      "M4.19 11.18h.62",
      feed + `69%{transform:translateX(${-1.04 * (remaining.length - 1)}px);opacity:0}`,
      4.5,
      11.18,
      0.65,
    );
  }
  move(3, "16%,49%{transform:scaleY(1.98)}33%,65%{transform:scaleY(.51)}", 11.5, 6.5);
}
{
  const { move } = score("shapes", 2640);
  // Exchange positions along a circular track, preserving orientation.
  const order = [
    [12, 7.36],
    [18, 18],
    [6, 18],
  ];
  for (const [i, [x, y]] of order.entries()) {
    const [u, v] = order[(i + 1) % 3];
    const [r, s] = order[(i + 2) % 3];
    const waypoints = [
      [18.18, 10.63],
      [12, 20],
      [5.82, 10.63],
    ];
    const stops = [
      [0, x, y, 1],
      [12, x, y, 0.72],
      [24, ...waypoints[i], 0.68],
      [36, u, v, 0.8],
      [46, u, v, 0.9],
      [55, ...waypoints[(i + 1) % 3], 0.68],
      [65, r, s, 0.77],
      [73, r, s, 0.83],
      [82, ...waypoints[(i + 2) % 3], 0.68],
      [92, x, y, 0.75],
      [100, x, y, 1],
    ];
    move(
      [1, 3, 2][i],
      stops
        .map(
          ([t, a, b, k]) =>
            `${t}%{transform:translate(${a - x}px,${b - y}px) scale(${k})}`,
        )
        .join(""),
      x,
      y,
    );
  }
}
{
  const { move, mask } = score("share-2", 2220);
  // Slide each recipient along its own branch. Both copies of the node
  // in the masks move with it. Keep the end of the line on the rim.
  for (const [j, s] of [
    [0, -1],
    [1, 1],
  ]) {
    const frames = [
      [0, 0],
      [9 + 25 * j, 0],
      [23 + 25 * j, -5.64],
      [41 + 25 * j, 1.31],
      [57 + 25 * j, 0],
      [100, 0],
    ];
    move(
      1 + j,
      frames
        .map(
          ([t, q]) =>
            `${t}%{d:path("M7.626 ${12 + s * 1.163}L${15.574 + q} ${12 + s * (5.137 + q / 2)}")}`,
        )
        .join(""),
    );
    move(
      4 + j,
      frames
        .map(([t, q]) => `${t}%{transform:translate(${q}px,${(q * s) / 2}px)}`)
        .join(""),
    );
    mask(j ? "bottom" : "top", 4 + j);
  }
}
{
  const { move } = score("sheet", 2180);
  // Header height determines where the column divider begins.
  const poses = [
    [0, 9, 9],
    [19, 12.5, 9],
    [41, 12.5, 14.4],
    [62, 7, 14.4],
    [82, 7, 8.5],
    [100, 9, 9],
  ];
  move(1, poses.map(([t, y]) => `${t}%{d:path("M4 ${y}L20 ${y}")}`).join(""));
  move(2, poses.map(([t, y, x]) => `${t}%{d:path("M${x} ${y}L${x} 20")}`).join(""));
}
{
  const { move } = score("shell", 2270);
  // Wind the inner spiral out from its center, retaining the outer lip.
  move(
    1,
    "0%,100%{stroke-dasharray:1.23;stroke-dashoffset:0;transform:none}32%{stroke-dashoffset:-.32;transform:rotate(-52deg) scale(.87)}39%{stroke-dashoffset:-.32;transform:rotate(-48deg) scale(.86)}78%{stroke-dashoffset:0;transform:rotate(7deg) scale(.95)}",
    12,
    12,
  );
}
{
  const { move, ink } = score("shield", 2090);
  // Project the two sides independently as the face turns to deflect
  // an impact. The outline always closes at the moving bottom point.
  const poses = [
    [0, 0, 0],
    [18, -1.84, 0.87],
    [32, 2.33, 2.61],
    [49, -0.94, 0.83],
    [66, 0.54, 0.39],
    [100, 0, 0],
  ];
  move(
    1,
    poses
      .map(
        ([t, x, k]) =>
          `${t}%{d:path("M${4 + k} 5.25A3.25 3.25 0 0 1 ${7.25 + k} 2H${16.75 - k}A3.25 3.25 0 0 1 ${20 - k} 5.25V12A${(10.25 * (8 - k - x)) / 8} 10.25 0 0 1 ${12 + x} 22A${(10.25 * (8 - k + x)) / 8} 10.25 0 0 1 ${4 + k} 12Z")}`,
      )
      .join(""),
  );
  ink(
    "M2.46 6.73L1.26 5.6M3.28 10H1.35M2.46 13.27L1.26 14.4",
    "21%{opacity:0;transform:translateX(2.64px) scale(.26)}32%{opacity:1;transform:none}46%{opacity:0;transform:scale(.74)}",
    3,
    10,
    1.56,
  );
}
{
  const { move } = score("shield-ban", 2030);
  // Fit the bar after the circle has been redrawn.
  trace(move, 1, 15, 34);
  trace(move, 2, 46, 22);
}
{
  const { move } = score("shield-half", 2080);
  move(
    2,
    [
      [0, 12],
      [23, 6.13],
      [54, 17.87],
      [71, 10.39],
      [86, 12.58],
      [100, 12],
    ]
      .map(([t, x]) => `${t}%{d:path("M12 2C${x} 7 ${x} 16 12 22")}`)
      .join(""),
  );
}
{
  const { move } = score("shield-keyhole", 1990);
  move(
    1,
    "13%{transform:scale(.69)}36%,56%{transform:scale(1.32)}75%{transform:none}",
    12,
    9.5,
  );
  move(
    2,
    "16%{transform:rotate(-11deg)}41%,56%{transform:rotate(90deg) scaleY(.84)}77%{transform:rotate(-9deg)}",
    12,
    9.5,
  );
}
{
  const { move } = score("shield-question-mark", 1850);
  trace(move, 1, 16, 43);
  move(
    2,
    "18%{transform:translateY(-2.88px)}42%{transform:translateY(.47px) scale(1.24,.81)}68%{transform:scale(.54)}77%{transform:scale(1.19)}",
    12,
    16,
  );
}
{
  const { move } = score("shield-user", 2180);
  move(
    1,
    "17%{transform:translate(1.54px,-.73px)}35%{transform:translate(.67px,2px) scale(.81)}59%{transform:translate(-1.52px,0)}79%{transform:translateY(-.83px)}",
  );
  move(
    2,
    "19%{transform:translateX(1px)}39%{transform:translateY(1.29px) scaleX(.78)}64%{transform:translateX(-1px)}",
    12,
    16,
  );
}
