import { pose, score, trace } from "./score.mjs";
{
  const { move } = score("waveform", 2890);
  for (const [j, height] of [3, 10, 8, 16, 4].entries()) {
    const beats = [4, 8, 17, 5, 11, 3, 14, 7, 15, 4, 9, 5, 12, 6];
    move(
      j + 1,
      Array.from(
        { length: 10 },
        (_, k) =>
          `${9 + k * 8.8}%{transform:scaleY(${(beats[k + 4 - j] / height).toFixed(3)})}`,
      ).join(""),
      8,
      12,
    );
  }
}
{
  const { move, carry } = score("wheat", 2840);
  move(
    [2, 3, 4],
    "15%{transform:rotate(-7deg)}39%{transform:rotate(10deg)}54%{transform:rotate(3deg)}71%{transform:rotate(8deg)}",
    12,
    18,
  );
  carry(
    "16%{transform:rotate(-8deg)}37%{transform:rotate(9deg)}53%{transform:rotate(-6deg)}73%{transform:rotate(7deg)}",
    12,
    21,
  );
}
for (const [name, ids, cy, run] of [
  ["wheel", [2, 3, 4, 5, 6, 7, 8], 12, 360],
  ["whirl", [2, 3, 4, 5], 12, 540],
  ["wind-turbine", [2, 3, 4], 11, 720],
  ["windmill", [1, 2, 3, 4], 12, 540],
]) {
  const { move, mask } = score(name, 2960);
  const slow = name === "wheel";
  const angles = slow
    ? [0, -0.03, 0.13, 0.46, 0.81, 1.02, 1]
    : [0, 0.021, 0.165, 0.47, 0.79, 0.969, 1];
  const times = [0, 14, 29, 46, 64, 83, 100];
  const keys = [];
  for (let j = 0; j < 6; j++) {
    for (let k = 0; k < 5; k++) {
      const t = k / 5,
        a = angles[j],
        b = angles[j + 1],
        v = (b - (angles[j - 1] ?? a)) / 2,
        w = ((angles[j + 2] ?? b) - a) / 2;
      const angle =
        run *
        (a + (b - a) * t * t * (3 - 2 * t) + v * t * (1 - t) ** 2 - w * t * t * (1 - t));
      const scale =
        name === "whirl"
          ? 1 - 0.22 * Math.sin((Math.PI * j) / 3 + (Math.PI * t) / 3) ** 2
          : 1;
      keys.push(
        `${(times[j] + (times[j + 1] - times[j]) * t).toFixed(1)}%{transform:rotate(${angle.toFixed(2)}deg) scale(${scale.toFixed(3)});animation-timing-function:linear}`,
      );
    }
  }
  move(ids, keys.join("") + `100%{transform:rotate(${run}deg) scale(1)}`, 12, cy);
  if (name === "wind-turbine") mask("rotor", 2);
}
{
  const { carry, ink } = score("whisk", 2630);
  carry(
    "11%{transform:translate(1.67px,.23px) rotate(7deg) scale(.87)}24%{transform:translate(-1.74px,-.42px) rotate(-9deg) scale(.84)}37%{transform:translate(1.87px,.72px) rotate(9deg) scale(.82)}49%{transform:translate(-1.7px,-.66px) rotate(-8deg) scale(.8)}61%{transform:translate(1.44px,.54px) rotate(8deg) scale(.85)}77%{transform:translate(-1.37px,-.32px) rotate(-6deg) scale(.92)}",
    12,
    12,
  );
  ink(
    "M13 20q5 0 6 -3",
    "12%{opacity:0}24%{opacity:1}38%{opacity:0}49%{opacity:1}61%{opacity:0}77%{opacity:1}89%{opacity:0}",
    12,
    12,
    1.52,
  );
}
{
  const { move, ink } = score("wind-electricity", 2840);
  ink(
    "M3 16h4a2 2 0 1 1 0 4M3 12h8a2 2 0 1 0 0 -4M3 8h3a2 2 0 1 0 0 -4",
    "0%{opacity:0}13%,68%{opacity:.36}83%{opacity:0}",
    12,
    12,
    2.0833,
  );
  for (const [i, j] of [4, 3, 2].entries()) trace(move, j, 16 + i * 13, 29);
  move(
    1,
    "22%{transform:scale(.47)}38%{transform:scale(1.09)}47%{transform:scale(.74)}57%{transform:scale(1.06)}69%{transform:scale(.77)}",
    19,
    12,
  );
}
pose(
  "window",
  2600,
  [
    [0, 12, 13],
    [16, 12, 17.4],
    [36, 12, 10.12],
    [53, 12, 15.43],
    [72, 12, 11.33],
    [86, 12, 13.67],
    [100, 12, 13],
  ],
  (x, y) => [`M5 ${y}H19`, `M${x} 3V21`],
  [2, 3],
);
pose(
  "windsock",
  2800,
  [
    [0, 18, 0, 0],
    [14, 15.2, 5.16, 1.6],
    [32, 21.06, -2.41, -1.4],
    [46, 19.4, 1.37, -0.83],
    [61, 20.52, -1.12, 1.36],
    [78, 16.75, 3.72, 0.71],
    [100, 18, 0, 0],
  ],
  (x, dy, bulge) => {
    const at = (r, s) => [
      6 + r * (x - 6),
      8 + dy * r + bulge * 4 * r * (1 - r) + s * (3 - r),
    ];
    const edge = (r, s) => at(r, s).join(" ");
    const rule = (t) => `M${edge(t, -1)}L${edge(t, 1)}`;
    return [
      `M6 11Q${at(0.5, 1)[0]} ${at(0.5, 1)[1] + bulge} ${edge(1, 1)}L${edge(1, -1)}Q${at(0.5, -1)[0]} ${at(0.5, -1)[1] + bulge} 6 5`,
      rule(1 / 3),
      rule(2 / 3),
    ];
  },
  [2, 3, 4],
);
for (const wash of [false, true]) {
  const { move } = score(wash ? "wiper-wash" : "wiper", wash ? 2990 : 2650);
  const y = wash ? 20 : 18;
  // Trace the inside of the upper screen arc, shortening the arm
  // toward the corners where the blade is closer to its hinge.
  const offsets = wash
    ? [0, -0.68, 0.31, 0.82, -0.73, 0.53, -0.33, 0]
    : [-0.24, 0.77, -0.8, 0.78, -0.71, 0.65, -0.46, -0.24];
  const times = wash
    ? [0, 24, 35, 45, 59, 73, 86, 100]
    : [0, 15, 29, 43, 58, 72, 86, 100];
  move(
    3,
    offsets
      .map((a, i) => {
        const x = i === 0 || i === 7 ? (wash ? 12 : 9.8) : 12 + 8.57 * a;
        const end =
          i === 0 || i === 7
            ? wash
              ? 6.94
              : 5.2
            : y - 1.06 - Math.sqrt(144 - (x - 12) ** 2);
        return `${times[i]}%{d:path("M12 ${y}L${x} ${end}")}`;
      })
      .join(""),
  );
  if (wash)
    for (const [j, i] of [
      [0, 6],
      [0, 7],
      [1, 5],
      [1, 8],
      [2, 4],
      [2, 9],
    ]) {
      const t = j * 7;
      move(
        i,
        `${t + 3}%{opacity:0}${t + 14}%{opacity:1}${t + 34}%{opacity:.19}${t + 56}%{opacity:1}${t + 65}%{opacity:.33}`,
      );
    }
}
