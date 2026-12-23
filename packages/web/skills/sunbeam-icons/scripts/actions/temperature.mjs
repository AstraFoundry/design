import { score } from "./score.mjs";
const round = (v) => +v.toFixed(3);

for (const tilted of [true, false]) {
  const { move, carry } = score(tilted ? "test-tube-diagonal" : "test-tube", 2460);
  // The fluid surface spans the bore. Counter the tilt in the tube's
  // own coordinates, then damp the last wave as the tube comes to rest.
  const poses = tilted
    ? [
        [0, 0, 1, 14, 0],
        [19, -34, 0.82, 12, 16],
        [41, -4, 0.79, 9, 37],
        [57, -54, 0.84, 8, -5],
        [74, -31, 0.84, 11, 19],
        [88, -9, 0.92, 14, 27],
        [100, 0, 1, 14, 0],
      ]
    : [
        [0, 0, 1, 14, 0],
        [19, 24, 0.86, 11, 17],
        [41, -28, 0.81, 9, -21],
        [59, 13, 0.88, 8, 10],
        [78, -6, 0.96, 12, -7],
        [92, 0, 1, 14, 4],
        [100, 0, 1, 14, 0],
      ];
  carry(
    poses.map(([t, r, k]) => `${t}%{transform:rotate(${r}deg) scale(${k})}`).join(""),
    tilted ? 10.4 : 12,
    tilted ? 13.6 : 12,
  );
  move(
    1,
    poses
      .map(([t, , , y, r]) => {
        const dy = 4 * Math.tan((r * Math.PI) / 180);
        return `${t}%{d:path("M8 ${round(y + dy)}L16 ${round(y - dy)}")}`;
      })
      .join(""),
  );
}
{
  const { move } = score("test-tubes", 2390);
  const levels = [
    [0, 14, 16],
    [17, 8, 16],
    [31, 7.5, 12],
    [52, 16.5, 6],
    [69, 10, 10],
    [84, 12, 16.5],
    [100, 14, 16],
  ];
  for (const i of [1, 2])
    move(
      i,
      levels
        .map((p) => `${p[0]}%{transform:translateY(${p[i] - levels[0][i]}px)}`)
        .join(""),
    );
}
for (const name of ["thermometer", "thermometer-sun", "thermometer-snowflake"]) {
  const { move } = score(name, 2410);
  const cold = name === "thermometer-snowflake";
  const x = name === "thermometer" ? 12 : 17;
  const levels = cold
    ? [
        [0, 17],
        [22, 6],
        [34, 6.75],
        [64, 14],
        [76, 12.5],
        [100, 17],
      ]
    : [
        [0, 17],
        [24, 10],
        [36, 11],
        [58, 5],
        [73, 5.25],
        [100, 17],
      ];
  // Fill the bulb and the column as one contour, including the
  // rounded meniscus. The lower semicircle never changes size.
  move(
    x === 12 ? 1 : 3,
    levels
      .map(([t, y]) => {
        const w = y === 17 ? 0 : 0.68;
        const top = y === 17 ? 15.24 : 15.377;
        return `${t}%{d:path("M${x - 1.76} 17A1.76 1.76 0 0 1 ${x - w} ${top}V${y}Q${x} ${y - 1} ${x + w} ${y}V${top}A1.76 1.76 0 0 1 ${x + 1.76} 17A1.76 1.76 0 0 1 ${x - 1.76} 17Z")}`;
      })
      .join(""),
  );
  if (cold)
    move(
      [1, 2],
      "17%{transform:rotate(-16deg) scale(.71)}51%{transform:rotate(88deg) scale(.9)}78%{transform:rotate(187deg) scale(.98)}100%{transform:rotate(180deg)}",
      6,
      8,
    );
  if (name === "thermometer-sun") {
    move(1, "25%{transform:scale(.68)}59%{transform:scale(1.19)}", 9.25, 10);
    move(
      2,
      "13%{transform:scale(.78);opacity:.3}39%{transform:scale(.96);opacity:1}52%{transform:scale(.86);opacity:.63}68%{transform:scale(1.08);opacity:1}",
      9.25,
      10,
    );
  }
}
{
  const { carry, ink } = score("thermometer-medical", 2270);
  carry(
    "19%{transform:translate(-1px,1px) scale(.78) rotate(14deg)}44%,68%{transform:translate(-1px,1px) scale(.83) rotate(-4deg)}84%{transform:scale(.94) rotate(3deg)}",
    12,
    12,
  );
  for (const i of [0, 1]) {
    const t = i * 10;
    ink(
      `M${18 + i * 3} 13v-3`,
      `${32 + t}%{opacity:0;transform:translateY(4px)}${43 + t}%{opacity:1;transform:translateY(2px)}${63 + t}%{opacity:0;transform:translateY(-2px)}`,
      undefined,
      undefined,
      1.57,
    );
  }
}
{
  const { move } = score("thermos", 2280);
  move(
    2,
    "16%{transform:translateY(-.24px) rotate(-14deg)}34%,54%{transform:translate(3.94px,.38px) rotate(24deg) scale(.84)}73%{transform:translateY(-.53px) rotate(4deg)}87%{transform:none}",
    8,
    3.5,
  );
  move(
    [1, 3],
    "17%{transform:translateY(.51px)}41%,57%{transform:translate(-1.3px,1.18px) rotate(-11deg) scale(.89)}77%{transform:none}",
    8,
    9,
  );
}
{
  const { move } = score("thermostat", 2340);
  move(
    1,
    "12%{transform:rotate(-29deg)}37%{transform:rotate(58deg)}53%{transform:rotate(47deg)}73%{transform:rotate(-52deg)}88%{transform:rotate(8deg)}",
    12,
    15,
  );
}
