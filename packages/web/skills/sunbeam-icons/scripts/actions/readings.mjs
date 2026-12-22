import { pose, score, trace } from "./score.mjs";
import outline from "../data/outline.json" with { type: "json" };

// A single translucent impression under the nib, even at the
// intersections of the tally, currency signs and letter crossbars.
export function writeLabel(name, order, times, back = [], ms = 2660) {
  const action = score(name, ms);
  const paths = [...outline[name].matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]);
  action.ink(
    order.map((i) => paths[i - 1]).join(""),
    "0%{opacity:0}13%,76%{opacity:.36}92%{opacity:0}",
    12,
    12,
    2.0833,
  );
  order.forEach((i, j) =>
    trace(action.move, i, times[j], times[j + 1] - times[j], back.includes(i)),
  );
  return action;
}
writeLabel("taiwan-dollar", [3, 4, 1, 2], [16, 29, 42, 61, 80], [1]);
writeLabel("tallymarks", [1, 2, 3, 4, 5], [16, 27, 38, 49, 60, 82], [], 2950);
{
  const { move, carry, ink } = score("tank", 2920);
  // Recoil at the turret joint. Two tread marks peel off under the
  // rear wheel as the body advances.
  move(
    3,
    "17%{transform:rotate(-22deg)}32%{transform:rotate(-14deg) scaleX(.57)}42%{transform:rotate(-11deg) scaleX(1.08)}60%{transform:rotate(-18deg)}77%{transform:rotate(6deg) scaleX(.89)}",
    13.2,
    9,
  );
  carry(
    "14%{transform:translateX(-.51px)}27%{transform:translateX(.74px)}33%{transform:translateX(-.92px) rotate(-4deg)}55%{transform:translateX(1.25px)}72%{transform:translateX(.88px) rotate(2deg)}",
    11,
    18,
  );
  for (const t of [0, 19])
    ink(
      "M5 20.73h3.5",
      `${16 + t}%{opacity:0;transform:translateX(5px) scaleX(.5)}${30 + t}%{opacity:.86;transform:translateX(2.1px)}${47 + t}%{opacity:0;transform:translateX(-2.7px) scaleX(.36)}`,
      6,
      20,
      1.5,
    );
}
for (const [name, order, times] of [
  ["tax", [3, 4, 5], [17, 56, 66, 77]],
  ["tax-euro", [4, 3], [17, 61, 77]],
  ["tax-pound", [3, 4], [17, 62, 77]],
]) {
  const { move, carry } = writeLabel(name, order, times, name === "tax-euro" ? [3] : []);
  move(
    2,
    "14%{transform:rotate(-21deg) scale(.77,.63)}32%{transform:rotate(16deg) scale(1.09,1.18)}52%{transform:rotate(-9deg)}72%{transform:scale(.91,.71)}",
    12,
    7,
  );
  carry(
    "13%{transform:scale(1.09,.87)}34%{transform:translateY(-.67px) scale(.93,1.01)}51%{transform:scale(1.04,.95)}72%{transform:scale(.96,1.04)}",
    12,
    21,
    { includeExtras: true },
  );
}
for (const weather of ["", "-snow", "-sun"]) {
  const { move, ink } = score("temperature" + weather, 2800);
  const cold = weather === "-snow",
    x = weather ? 6 : 12;
  const readings = cold
    ? [
        [14, -2.44],
        [39, 4.38],
        [54, 1.51],
        [73, 3.86],
      ]
    : [
        [15, 3.91],
        [37, -2.96],
        [52, 1.41],
        [72, -2.18],
      ];
  move(2, readings.map(([t, y]) => `${t}%{transform:translateY(${y}px)}`).join(""));
  ink(
    `M${x} 17v-8`,
    readings
      .map(([t, y]) => `${t}%{transform:scaleY(${1 - y / 8});opacity:.42}`)
      .join(""),
    x,
    17,
    1.26,
  );
  if (cold)
    move(
      [3, 4, 5, 6, 7, 8, 9],
      "14%{transform:translateY(-1.81px) rotate(-13deg) scale(.72)}38%{transform:translateY(1.6px) rotate(12deg) scale(.91)}56%{transform:translateY(-1.27px) rotate(-6deg) scale(.66)}75%{transform:translateY(1px) rotate(5deg) scale(1.01)}",
      17,
      12,
    );
  else if (weather) {
    move(
      3,
      "15%{transform:scale(.62)}37%{transform:scale(1.08)}52%{transform:scale(.73)}72%{transform:scale(1.05)}",
      13,
      12,
    );
    for (const [j, i] of [4, 7, 5, 8, 6].entries()) {
      const d = j * 3;
      move(
        i,
        `${11 + d}%{transform:rotate(-15deg) scale(.71)}${28 + d}%{transform:rotate(${i === 6 ? -4 : 17}deg) scale(1.04)}${47 + d}%{transform:rotate(-11deg) scale(.78)}${66 + d}%{transform:rotate(${i === 6 ? -3 : 9}deg) scale(1.04)}`,
        13,
        12,
      );
    }
  }
}
for (const f of [true, false]) {
  const { move } = writeLabel(
    f ? "temperature-fahrenheit" : "temperature-celsius",
    f ? [3, 2] : [2],
    f ? [24, 59, 77] : [24, 77],
  );
  move(
    1,
    "14%{transform:translateY(4.2px) scale(.65)}34%{transform:translateY(-2.33px) scale(1.11)}47%{transform:translateY(.97px) scale(.88)}67%{transform:translateY(-1.02px)}",
  );
}
{
  const { move } = pose(
    "test-pipe",
    2930,
    [
      [0, 13],
      [15, 14.77],
      [31, 10.24],
      [47, 12.49],
      [62, 10.93],
      [78, 14.54],
      [100, 13],
    ],
    (y) => [`M${20 - y} ${y}H${28 - y}`],
    [2],
  );
  move(
    3,
    "13%{transform:translateY(-3.28px) scale(.27)}29%{transform:translateY(-1.9px) scale(.86,1.18)}45%{opacity:1;transform:translateY(1.41px) scale(1.12,.62)}58%{opacity:0;transform:translateY(2.22px) scale(.5,.21)}59%{opacity:0;transform:translateY(-3.28px) scale(.12)}74%{opacity:1;transform:translateY(-1.26px) scale(.81,1.14)}86%{transform:translateY(.73px) scale(1.07,.82)}",
    19,
    18,
  );
}
