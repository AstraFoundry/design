import outline from "../data/outline.json" with { type: "json" };
import { pose, score, trace } from "./score.mjs";

{
  const { move, carry } = score("moon-stars", 2790);
  carry(
    "17%{transform:rotate(11deg) scale(.94)}37%{transform:translate(-.62px,.94px) rotate(-19deg) scale(.88)}54%{transform:translateY(.43px) rotate(-11deg) scale(.93)}74%{transform:rotate(8deg) scale(.97)}",
    12,
    12,
  );
  move(
    2,
    "13%{transform:scale(.55)}32%{transform:translate(.43px,-.22px) rotate(63deg) scale(1.18)}48%{transform:translateX(-.33px) rotate(106deg) scale(.62)}65%{transform:rotate(168deg) scale(1.08)}86%,100%{transform:rotate(180deg)}",
    17,
    6,
  );
  move(
    3,
    "23%{transform:translateY(-.51px) scale(.52)}43%{transform:translate(.44px,-.36px) rotate(-63deg) scale(1.21)}62%{transform:rotate(-114deg) scale(.66)}81%{transform:rotate(-168deg) scale(1.1)}100%{transform:rotate(-180deg)}",
    20,
    11,
  );
}
// Compression at the front tyre, then a launch around the rear axle.
// The road marks stay in world coordinates as the suspension settles.
for (const bike of [false, true]) {
  const { carry, ink, move } = score(bike ? "motorbike" : "moped", bike ? 2640 : 2480);
  if (bike)
    carry(
      "13%{transform:translate(.31px,1px) scale(.94,.88)}33%{transform:translate(-.98px,.61px) rotate(-22deg) scale(.9)}49%{transform:translate(-.76px,-.4px) rotate(-14deg) scale(.94)}64%{transform:translate(.25px,1.24px) scale(.96,.84)}77%{transform:translate(-.36px,.18px) rotate(-4deg) scale(.96)}",
      5,
      16,
    );
  else {
    carry(
      "16%{transform:translate(1px,.44px) rotate(12deg) scale(.94)}33%{transform:translate(-1.39px,-1.16px) rotate(-5deg) scale(.88)}51%{transform:translate(1px,.21px) rotate(6deg) scale(.97)}68%{transform:translate(-.76px,-.32px) rotate(-2deg) scale(.93)}",
      18,
      17,
    );
    move(
      3,
      "17%{transform:translateY(.14px) scaleX(.83)}32%{transform:translateY(-1.27px) scaleX(1.28)}53%{transform:translateY(.07px)}68%{transform:translateY(-.47px)}",
    );
  }
  for (const t of [14, 42])
    ink(
      "M13 22H20",
      `${t}%{opacity:0;transform:translateX(2px) scaleX(.4)}${t + 10}%{opacity:.58;transform:translateX(-1px) scaleX(1.14)}${t + 19}%{opacity:.58;transform:translateX(-6px)}${t + 28}%{opacity:0;transform:translateX(-12px) scaleX(.26)}`,
      16,
      22,
      1.48,
    );
}
{
  const { move } = score("mosque", 2870);
  // The crescent, pole and crown share the same vertical displacement.
  const stages = [
    [0, 0],
    [14, 1.94],
    [36, -1.07],
    [53, 0.68],
    [69, -0.42],
    [100, 0],
  ];
  move(
    3,
    stages.map(([t, h]) => `${t}%{transform:scaleY(${(12 - h) / 12})}`).join(""),
    12,
    21,
  );
  move(
    [1, 2],
    stages.map(([t, h]) => `${t}%{transform:translateY(${h}px)}`).join(""),
    12,
    6,
  );
}
{
  const { move } = score("moustache", 2490);
  for (const s of [-1, 1])
    move(
      s === 1 ? 1 : 2,
      `14%{transform:rotate(${s * 14}deg) scale(.83,1.14)}${s === 1 ? 31 : 38}%{transform:rotate(${-s * 31}deg) scale(.97,.91)}${s === 1 ? 46 : 51}%{transform:rotate(${s * 9}deg) scale(.94,1.02)}${s === 1 ? 61 : 67}%{transform:rotate(${-s * 17}deg) scale(.96)}81%{transform:rotate(${s * 3}deg)}`,
      12,
      12,
    );
}
// Draw one extra row at the incoming edge. The outgoing row
// collapses into the opposite border before resetting offscreen.
{
  const { move, ink } = score("movie", 2550);
  const advance = "16%{transform:translateY(.62px)}39%,46%{transform:translateY(-4px)}";
  move(
    [5, 8],
    advance +
      "68%,77%{transform:translateY(-8px)}88%{transform:translateY(-7.65px)}100%{transform:translateY(-8px)}",
  );
  move(6, advance + "46%{opacity:1}67%,100%{transform:translateY(-7px);opacity:0}");
  move(
    [4, 7],
    "16%{transform:translateY(.62px);opacity:1}38%,100%{transform:translateY(-3px);opacity:0}",
  );
  ink(
    "M4 19H20",
    "16%{opacity:0}39%,46%{opacity:1;transform:translateY(-3px)}68%,77%{transform:translateY(-7px)}88%{transform:translateY(-6.65px)}100%{opacity:1;transform:translateY(-7px)}",
    12,
    12,
    2.0833,
  );
  ink(
    "M4 19H8M16 19H20",
    "46%{opacity:0}68%,77%{opacity:1;transform:translateY(-3px)}88%{transform:translateY(-2.65px)}100%{opacity:1;transform:translateY(-3px)}",
    12,
    12,
    2.0833,
  );
}
// The fist draws in while the upper arm flexes. Both branches
// of the silhouette land on the same point at the inside elbow.
pose(
  "muscle-bicep",
  2760,
  [
    [0, 0],
    [16, -0.36],
    [35, 1],
    [46, 0.72],
    [56, 1],
    [67, 0.66],
    [79, 0.95],
    [100, 0],
  ],
  (v) => {
    const x = 9 - v * 0.63,
      y = 15.5 - 0.81 * v,
      f = 10 + v * 2.35,
      h = 8 - 0.52 * v;
    return [
      `M${x} ${y}C10 13.2 ${f + 0.4} 10.7 ${f} ${h}h1.5a2.5 2.5 0 0 0 0 -5h-2.6a3 3 0 0 0 -2.8 1.9C${f - 5.5} ${h + 0.8} 3 12.9 3 16.5C3 19.5 6.5 21 11.5 21C17 21 ${21 + v} 20 ${21 + v} 16C${21 + v} ${13.3 - v} 19.3 ${11.5 - 1.29 * v} 17.3 ${11.5 - 1.29 * v}C16.5 ${11.5 - 1.29 * v} 15.8 ${11.7 - 1.29 * v} 15.2 ${12.2 - 1.29 * v}C13 ${10.8 - 1.29 * v} 10.5 ${11.5 - 1.29 * v} ${x} ${y}`,
    ];
  },
);
{
  const { move } = score("museum", 2800);
  move(
    3,
    "14%{transform:translateY(.92px) scaleX(.86)}35%{transform:translateY(-1px) scaleX(1.13)}56%{transform:translateY(.96px)}79%{transform:translateY(-.48px)}",
  );
  for (let i = 6; i <= 8; i++) {
    const t = (i - 6) * 11;
    move(
      i,
      `${t + 9}%{transform:translateY(1.03px) scaleY(.47)}${t + 25}%{transform:translateY(-.42px) scaleY(1.54)}${t + 41}%{transform:translateY(.65px) scaleY(.73)}${t + 57}%{transform:scaleY(1.16)}${t + 73}%{transform:none}`,
    );
  }
}
function letters(name) {
  return [...outline[name].matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]);
}
// Keep multiplication signs on the two-stroke clock. Draw the
// number in reading order against one lightly painted guide.
for (const [suffix, digits, point] of [
  ["0-5x", [1], 2],
  ["1-5x", [1, 2], 3],
  ["1x", [1]],
  ["2x", [3]],
]) {
  const name = "multiplier-" + suffix,
    { move, ink } = score(name, 2560);
  const paths = letters(name);
  ink(
    digits.map((i) => paths[i - 1]).join(""),
    "0%{opacity:0}12%,71%{opacity:.36}85%{opacity:0}",
    12,
    12,
    2.0833,
  );
  for (const [j, i] of digits.entries())
    trace(move, i, 16 + 27 * j, digits.length === 2 ? 24 : 47, suffix !== "2x");
  if (point)
    move(
      point,
      "11%{transform:scale(.5)}29%{transform:translateY(-3.26px) scale(1.17)}43%{transform:translateY(.12px) scale(1.28,.71)}57%{transform:translateY(-1.41px)}71%{transform:none}",
    );
}
{
  const { move } = score("navigation-discount", 2710);
  move(
    1,
    "13%{transform:translateY(.54px) scale(.92)}36%{transform:translate(-1.95px,-.95px) rotate(19deg) scale(.82)}53%{transform:translate(-1.7px,-.81px) rotate(5deg) scale(.9)}72%{transform:translateX(-.81px) rotate(-8deg) scale(.94)}",
    12,
    13,
  );
  trace(move, 2, 21, 33);
  for (const i of [3, 4]) {
    const t = i === 4 ? 18 : 43;
    move(
      i,
      `${t}%{transform:scale(.37)}${t + 13}%{transform:translateY(-.66px) scale(1.37)}${t + 29}%{transform:scale(.86)}`,
    );
  }
}
for (const [direction, angle, index] of [
  ["east", 90, 3],
  ["north", 0, 1],
  ["south", 180, 2],
  ["west", -90, 2],
]) {
  const name = "navigation-" + direction;
  const { move, ink } = score(name, 2750);
  const letter = letters(name).filter((_, i) => i + 1 !== index);
  ink(letter.join(""), "0%{opacity:0}13%,64%{opacity:.36}78%{opacity:0}", 12, 12, 2.0833);
  trace(move, index === 1 ? 2 : 1, 17, angle === 90 ? 31 : 48, angle === 180);
  if (angle === 90) trace(move, 2, 49, 17);
  const d = angle || -360;
  move(
    index,
    `15%{transform:rotate(${Math.sign(d) * -24}deg) scale(.79)}42%{transform:rotate(${d + Math.sign(d) * 12}deg) scale(1.07)}58%{transform:rotate(${d - Math.sign(d) * 5}deg) scale(.92)}69%{transform:rotate(${d}deg)}87%{transform:rotate(${angle ? -9 : -368}deg) scale(.86)}100%{transform:rotate(${angle ? 0 : -360}deg)}`,
    12,
    17,
  );
}
{
  const { move } = score("navigation-top", 2370);
  move(
    1,
    "16%{transform:translateY(1.34px) scale(.82,.91)}35%{transform:translateY(-4.65px) scale(.93,1.06)}51%{transform:translateY(-.76px)}66%{transform:translateY(-2.56px) scale(1.06,.93)}78%{transform:translateY(.81px)}",
  );
  move(
    2,
    "12%{opacity:1}21%,68%{opacity:0;transform:translateY(-1px)}83%{opacity:1;transform:scaleY(1.21)}",
  );
}
