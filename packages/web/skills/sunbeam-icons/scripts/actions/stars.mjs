import line from "../data/line.json" with { type: "json" };
import { score, trace } from "./score.mjs";

for (const name of ["star", "star-half"]) {
  const { carry, ink } = score(name, 2020);
  // The fill on a half star stays registered to the outline during the turn.
  carry(
    "16%{transform:translateY(1px) rotate(-17deg) scale(.79)}39%{transform:translate(-1.72px,.9px) rotate(9deg) scale(.81)}56%{transform:translate(-1px,1px) rotate(-5deg) scale(.86)}78%{transform:rotate(4deg) scale(1.02)}",
    12,
    12,
  );
  ink(
    "M19.7 1.8V6.6M17.3 4.2H22.1",
    "25%{opacity:0;transform:rotate(-38deg) scale(.1)}41%{opacity:1;transform:rotate(0deg)}52%{opacity:1;transform:rotate(11deg) scale(.8)}69%{opacity:0;transform:rotate(48deg) scale(.1)}",
    19.7,
    4.2,
    1.55,
  );
}
{
  const { move } = score("steering-wheel", 2460);
  move(
    2,
    "11%{transform:rotate(-12deg)}34%{transform:rotate(106deg)}47%{transform:rotate(95deg)}71%{transform:rotate(-62deg)}87%{transform:rotate(9deg)}",
    12,
    12,
  );
}
for (const direction of [-1, 1]) {
  const { move } = score(direction > 0 ? "step-forward" : "step-back", 1930);
  const poses = [
    [0, 0, 1, 1],
    [21, -3.61, 0.69, 0.88],
    [29, -3.5, 0.71, 0.89],
    [53, 3, 0.81, 0.74],
    [69, 1.93, 0.92, 0.98],
    [82, -0.84, 0.95, 1.04],
    [100, 0, 1, 1],
  ];
  move(
    2,
    poses
      .map(
        ([t, x, w, h]) =>
          `${t}%{transform:translateX(${direction * x}px) scale(${w},${h})}`,
      )
      .join(""),
    12 + direction * 2.5,
    12,
  );
  move(
    1,
    `19%{transform:translateX(${direction * 0.2}px) scaleY(.72)}26%{transform:translateX(${direction * 0.2}px) scaleY(.7)}45%{transform:translateX(${-direction * 1.52}px) scaleY(1.12)}74%{transform:none}`,
    12 - direction * 8,
    12,
  );
}
{
  const { move } = score("stethoscope", 2370, { separateStrokes: true });
  // Two heartbeats lift the bell. Its hose always ends on the lower rim.
  const beats = [
    [0, 0],
    [19, -3.85],
    [31, -0.48],
    [39, -2.74],
    [54, 0.84],
    [70, -0.75],
    [81, 0.3],
    [100, 0],
  ];
  move(
    2,
    beats
      .map(([t, y]) => `${t}%{d:path("M7 12.5V15.5A5.5 5.5 0 0 0 18 15.5V${13.5 + y}")}`)
      .join(""),
  );
  move(3, beats.map(([t, y]) => `${t}%{transform:translateY(${y}px)}`).join(""));
}
{
  const { move } = score("sticker", 2140, { separateStrokes: true });
  move(
    1,
    "15%{transform:none}29%{transform:translateY(-.68px)}59%{transform:translateY(-.32px)}75%{transform:none}",
  );
  move(
    2,
    "18%{transform:none}31%,44%{transform:scale(1.22,.26)}55%{transform:scale(.9,1.18)}73%{transform:none}",
    14.25,
    10.75,
  );
  move(
    3,
    "19%{transform:scale(.82,.78)}36%,56%{transform:scale(1.25,1.42)}78%{transform:scale(.96,.98)}",
    11.5,
    15.328,
  );
  const turns = [
    [0, 16, 8],
    [18, 15.34, 8.66],
    [38, 16, 8],
    [62, 17.33, 6.67],
    [82, 15.74, 8.26],
    [100, 16, 8],
  ];
  move(
    5,
    turns
      .map(
        ([t, x, y]) =>
          `${t}%{d:path("M16 3L${x} ${y - 2}Q${x} ${y} ${x + 2} ${y}L21 8")}`,
      )
      .join(""),
  );
}
{
  const { move } = score("sticky-note", 2180);
  trace(move, 2, 21, 25);
  trace(move, 3, 51, 19);
  move(
    1,
    '0%,100%{d:path("M15 20.842V17A2 2 0 0 1 17 15H20.842")}65%{d:path("M15 20.842V17A2 2 0 0 1 17 15H20.842")}79%{d:path("M15 20.842V18.26A2 2 0 0 1 18.26 15H20.842")}',
  );
}
{
  const { move, mask } = score("sticky-notes", 2240);
  move(
    [2, 3],
    "21%{transform:translate(.55px,.17px) rotate(9deg)}45%{transform:translate(-5.7px,-6px) rotate(-7deg)}64%{transform:translate(-5px,-5px) rotate(2deg)}83%{transform:translate(.81px,-.84px) rotate(-5deg)}",
    15,
    15,
  );
  move(
    1,
    "24%{transform:rotate(-8deg)}51%{transform:translate(5.51px,5.73px) rotate(7deg)}69%{transform:translate(4.55px,4.12px)}86%{transform:rotate(-6deg)}",
    9,
    9,
  );
  mask("front", 2);
}
{
  const { move } = score("stone-stack", 2420);
  move(
    2,
    "20%{transform:translateX(2.51px)}47%{transform:translateX(-.34px)}65%{transform:translateX(1.84px)}84%{transform:translateX(.43px)}",
  );
  move(
    3,
    "10%{transform:translateX(-1px)}29%{transform:translateX(2.04px) rotate(9deg)}54%{transform:translateX(-3.66px) rotate(-9deg)}72%{transform:translateX(1.05px) rotate(4deg)}89%{transform:translateX(-.66px)}",
  );
}
{
  const { move } = score("stool", 2120);
  const poses = [
    [0, 6, 3],
    [25, 8, 1.73],
    [44, 4.7, 4.27],
    [63, 6.83, 2.34],
    [82, 5.62, 3.3],
    [100, 6, 3],
  ];
  move(1, poses.map(([t, y]) => `${t}%{transform:translateY(${y - 6}px)}`).join(""));
  move(
    2,
    poses
      .map(([t, y, x]) => `${t}%{d:path("M5 ${y}L${x} 14M11 ${y}L${16 - x} 14")}`)
      .join(""),
  );
  move(
    3,
    poses
      .map(([t, y, x]) => {
        const left = 5 + (x - 5) * 0.625;
        return `${t}%{d:path("M${left} ${y + (14 - y) * 0.625}H${16 - left}")}`;
      })
      .join(""),
  );
}
{
  const { move } = score("stop", 1910);
  // Morph between the rounded stop button and a record disc, keeping
  // eight cubic segments and collapsing the short sides at the poles.
  const rest = line.stop.match(/ d="([^"]+)"/)[1];
  function disc(size) {
    // Control points of a 45 degree circular arc at radius 8.
    const quadrant = [
      [8, 0],
      [8, 2.122],
      [7.157, 4.157],
      [5.657, 5.657],
      [4.157, 7.157],
      [2.122, 8],
      [0, 8],
    ];
    let j = 0;
    return rest.replace(/[\d.]+ [\d.]+/g, () => {
      let [x, y] = quadrant[j % 7];
      for (let k = 0; k < Math.floor(j / 7); k++) [x, y] = [-y, x];
      j++;
      return [x, y].map((v) => +(12 - v * size).toFixed(3)).join(" ");
    });
  }
  move(
    1,
    [
      [0, rest],
      [28, disc(0.67)],
      [43, disc(1.14)],
      [61, disc(1.1)],
      [79, rest],
      [100, rest],
    ]
      .map(([t, d]) => `${t}%{d:path("${d}")}`)
      .join(""),
  );
}
{
  const { move } = score("stopwatch", 2530);
  move(
    2,
    [
      [0, 2],
      [13, 4.13],
      [24, 2],
      [100, 2],
    ]
      .map(([t, y]) => `${t}%{d:path("M10 ${y}L14 ${y}M12 ${y}L12 6")}`)
      .join(""),
  );
  move(
    1,
    "12%{transform:none}44%{transform:rotate(431deg)}64%,76%{transform:rotate(585deg)}89%{transform:rotate(728deg)}100%{transform:rotate(720deg)}",
    12,
    14,
  );
  move(
    3,
    "67%{transform:none}76%{transform:translate(-1.25px,1.25px)}89%{transform:none}",
  );
}
{
  const { move } = score("store", 2310);
  const poses = [
    [0, 8],
    [17, 9.32],
    [43, 5.13],
    [54, 5.62],
    [68, 5.26],
    [84, 8.71],
    [100, 8],
  ];
  move(
    3,
    poses
      .map(
        ([t, y]) =>
          `${t}%{d:path("M3 ${y}V5A2 2 0 0 1 5 3H19A2 2 0 0 1 21 5V${y}A3 3 0 0 1 15 ${y}A3 3 0 0 1 9 ${y}A3 3 0 0 1 3 ${y}Z")}`,
      )
      .join(""),
  );
  move(
    2,
    poses
      .map(
        ([t, y]) =>
          `${t}%{d:path("M5 ${y + 2.828}V18A3 3 0 0 0 8 21H16A3 3 0 0 0 19 18V${y + 2.828}")}`,
      )
      .join(""),
  );
  move(
    1,
    "17%{transform:scaleX(.7)}45%,67%{transform:scaleX(1.64)}84%{transform:scaleX(.94)}",
    12,
    21,
  );
}
