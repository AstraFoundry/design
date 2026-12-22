import { score, trace } from "./score.mjs";
import line from "../data/line.json" with { type: "json" };

{
  const { carry } = score("ratio", 2110);
  carry(
    "12%{transform:rotate(-6deg) scale(.94)}28%{transform:rotate(47deg) scale(.76)}44%,57%{transform:rotate(90deg)}75%{transform:rotate(43deg) scale(.8)}89%{transform:rotate(-4deg) scale(.95)}",
    12,
    12,
  );
}
{
  const { move } = score("receipt", 2070);
  // Feed the paper by one full line, then print the new rows in order.
  for (let i = 1; i <= 3; i++) {
    const start = 22 + i * 10;
    move(
      i,
      `10%{transform:none;opacity:1}25%{transform:translateY(-.95px);opacity:.67}31%{transform:translateY(-1.32px);opacity:0}${start}%{transform:scaleX(.09);opacity:0}${start + 5}%{opacity:1}${start + 20}%{transform:none}`,
      8,
      3 + 4 * i,
    );
  }
}
{
  const { move } = score("record", 2180);
  // Match the circular resting contour with four cubic arcs. A short
  // straight section appears on each side as the stop button forms.
  const button = (r, c) => {
    const a = 12 - r,
      b = 12 + r,
      l = a + c,
      h = b - c,
      u = l - c * 0.552285,
      v = h + c * 0.552285;
    return `M${a} ${h}V${l}C${a} ${u} ${u} ${a} ${l} ${a}H${h}C${v} ${a} ${b} ${u} ${b} ${l}V${h}C${b} ${v} ${v} ${b} ${h} ${b}H${l}C${u} ${b} ${a} ${v} ${a} ${h}Z`;
  };
  move(
    1,
    [
      [0, 5, 5],
      [15, 3, 3],
      [29, 5.5, 5.5],
      [47, 3.9, 1],
      [68, 3.9, 1],
      [82, 5.5, 5.5],
      [100, 5, 5],
    ]
      .map(([t, r, c]) => `${t}%{d:path("${button(r, c)}")}`)
      .join(""),
  );
}
{
  const { move } = score("rectangle-ellipsis", 1830);
  for (let i = 1; i <= 3; i++) {
    const t = 12 * i;
    move(
      i,
      `${t - 5}%{transform:none}${t}%{transform:translateY(1px) scale(1.15,.74)}${t + 12}%{transform:translateY(-2.69px) scale(.91,1.25)}${t + 24}%{transform:translateY(.58px) scale(1.21,.81)}${t + 37}%{transform:none}`,
      2 + 5 * i,
      12,
    );
  }
}
for (const name of ["rectangle-vertical", "rectangle-horizontal"]) {
  const { move } = score(name, 2060);
  const rim = line[name].match(/<path d="([^"]+)"/)[1];
  const sign = name.endsWith("vertical") ? -1 : 1;
  // Resize from opposite corners without changing the radius or stroke weight.
  move(
    1,
    [
      [0, 0, 0],
      [20, 3, 0],
      [41, 3, 3],
      [56, 3, 3],
      [77, 0, 3],
      [100, 0, 0],
    ]
      .map(([t, a, b]) => {
        const d = rim.replace(
          /([.\d]+) ([.\d]+)/g,
          (_, x, y) =>
            `${+(+x + sign * (x < 12 ? a : -b)).toFixed(3)} ${+(+y + sign * (y < 12 ? -a : b)).toFixed(3)}`,
        );
        return `${t}%{d:path("${d}")}`;
      })
      .join(""),
  );
}
{
  const { move, ink } = score("rectangle-horizontal-play", 2140);
  move(
    1,
    "15%{transform:scale(.64)}28%,71%{transform:translateY(-1.73px) scale(.86)}",
    12,
    12,
  );
  ink(
    "M6.52 16.18H17.48",
    "17%{transform:scaleX(.04);opacity:0}26%{opacity:1}68%{transform:none;opacity:1}82%{opacity:0}",
    6.52,
    16.18,
    1.37,
  );
}
{
  const { carry } = score("redo", 1900);
  // Rotate around the center of the arc. Leave room below for the arrowhead.
  carry(
    "13%{transform:translate(1.25px,-3.15px) rotate(-15deg) scale(.7)}26%{transform:translate(1.25px,-3.15px) rotate(34deg) scale(.72)}67%{transform:translate(1.25px,-3.15px) rotate(329deg) scale(.72)}85%{transform:translate(.36px,-.65px) rotate(366deg) scale(.93)}100%{transform:rotate(360deg)}",
    10.75,
    15.15,
  );
}
for (const name of ["reply", "reply-all", "redo-2"]) {
  const { move } = score(name, name === "reply-all" ? 2060 : 1790, {
    separateStrokes: true,
  });
  const right = name === "redo-2";
  const both = name === "reply-all";
  const x = right ? 21 : both ? 9 : 3;
  const frames = [
    [0, 0],
    [19, 2],
    [36, 5.2],
    [55, -0.89],
    [67, 0.74],
    [79, -0.24],
    [100, 0],
  ];
  const shaft = right ? "L9 9A6 6 0 0 0 9 21L14 21" : "H15A6 6 0 0 1 21 15V21";
  const travel = frames.map(([t, v]) => [t, right ? -v : both ? v * 0.48 : v]);
  move(1, travel.map(([t, dx]) => `${t}%{d:path("M${x + dx} 9${shaft}")}`).join(""));
  move(2, travel.map(([t, dx]) => `${t}%{transform:translateX(${dx}px)}`).join(""));
  if (both)
    move(
      3,
      "13%{transform:translateX(1px)}30%{transform:translateX(2.91px)}47%{transform:translateX(-.88px)}61%{transform:translateX(.8px)}77%{transform:none}",
    );
}
{
  const { move } = score("regex", 1880);
  move(
    1,
    "19%{transform:rotate(-12deg) scale(.87)}55%{transform:rotate(191deg) scale(1.02)}77%{transform:rotate(176deg)}100%{transform:rotate(180deg)}",
    14,
    10,
  );
  move(
    2,
    "14%{transform:translate(1px,.2px) scale(1,.81)}29%{transform:translate(.25px,-5.67px) scale(.67)}52%{transform:translate(2.97px,.72px) scale(1.12,.68)}71%{transform:translate(.86px,-1.7px) scale(.76)}",
    3.88,
    19.12,
  );
}
{
  const { carry, move, ink } = score("remote", 2190);
  carry("21%,71%{transform:translateY(2.63px) scale(.74)}", 12, 12);
  move(
    2,
    "21%,49%{transform:scale(1.52)}28%,56%{transform:scale(.65)}39%,67%{transform:none}",
    12,
    15,
  );
  for (const t of [24, 52])
    ink(
      "M7 3.57Q12 .56 17 3.57",
      `${t}%{opacity:0;transform:translateY(2.5px) scale(.3)}${t + 10}%{opacity:1;transform:translateY(1px) scale(.75)}${t + 24}%{opacity:0;transform:scale(1.21)}`,
      12,
      3,
      1.52,
    );
}
for (const one of [false, true]) {
  const { move } = score(one ? "repeat-1" : "repeat", 2180, { separateStrokes: true });
  if (one) trace(move, 1, 29, 24);
  // Hand the motion from the upper arrow to the lower at the turn.
  for (let j = 0; j < 2; j++) {
    const i = (one ? 2 : 1) + 2 * j;
    const poses = [
      [0, 0],
      [8, 0],
      [25, 9.4],
      [41, -0.79],
      [50, 0],
    ].map(([t, dx]) => [t + 39 * j, j ? dx : -dx]);
    move(
      i,
      poses
        .map(
          ([t, dx]) =>
            `${t}%{d:path("${j ? "M21 13V14.5A3.5 3.5 0 0 1 17.5 18H" + (3.5 + dx) : "M3 11V9.5A3.5 3.5 0 0 1 6.5 6H" + (20.5 + dx)}")}`,
        )
        .join(""),
    );
    move(i + 1, poses.map(([t, dx]) => `${t}%{transform:translateX(${dx}px)}`).join(""));
  }
}
for (const all of [false, true]) {
  const { move } = score(all ? "replace-all" : "replace", 2110);
  move(
    2,
    "14%{transform:scale(.59)}29%{transform:scale(1.07)}45%{transform:none}",
    all ? 17.5 : 18.5,
    all ? 5.5 : 6.5,
  );
  move(
    1,
    "20%{transform:translate(1.13px,-.62px) scale(.74)}39%{transform:translateY(.97px)}58%{transform:none}",
    all ? 7 : 8,
    6,
  );
  for (let i = 0; i <= (all ? 1 : 0); i++) {
    const t = 39 + 16 * i;
    move(
      3 + i,
      `${t - 9}%{transform:none}${t}%{transform:scale(.78,.4)}${t + 16}%{transform:scale(.9,1.14)}${t + 31}%{transform:none}`,
      all ? 6.5 + i * 11 : 8,
      all ? 16.5 : 17,
    );
  }
}
