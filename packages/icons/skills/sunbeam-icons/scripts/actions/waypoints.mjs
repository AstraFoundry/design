import { family } from "./badges.mjs";
import { score } from "./score.mjs";
import { envelope, roundedMail } from "./postage.mjs";
import { destination } from "./destinations.mjs";

envelope("share");
envelope("spark", 1, 3);
family("mail", "sparkle star sync up");
roundedMail("x");
{
  const move = roundedMail("warning");
  move(3, "17%,56%{transform:scaleY(.38)}34%,72%{transform:scaleY(1.51)}", 19, 15);
  move(
    4,
    "22%,61%{transform:translateY(-.81px) scale(.64)}41%,76%{transform:scale(1.19)}",
  );
}
{
  const { move, ink } = score("mail-unread", 2410);
  move(
    1,
    '0%,100%{d:path("M14.711 7.661A15.35 15.35 0 0 1 2.952 4.952")}17%{d:path("M14.43 8.74A10.41 10.41 0 0 1 2.952 4.952")}36%,54%{d:path("M13.71 12.19A10.47 10.47 0 0 1 2.952 4.952")}74%{d:path("M14.49 7.16A17.81 17.81 0 0 1 2.952 4.952")}',
  );
  move(
    3,
    "16%{transform:scale(.66)}37%{transform:translate(-1.93px,3.09px) scale(1.22)}52%{transform:translate(-1px,2px) scale(.77)}69%{transform:scale(1.13)}82%{transform:scale(.84)}",
  );
  ink(
    "M6.08 15.81h10.54",
    "25%,69%{opacity:0;transform:scaleX(.24)}42%,52%{opacity:1;transform:none}",
    6.08,
    15.81,
    1.75,
  );
}
{
  const { move, ink } = family("mailbox", "alert check plus", {
    drawing:
      '<path d="M7.12 11.09H3.76Q1.67 11.09 1.67 8.96V7.08Q1.67 4.38 4.37 4.38H11.63Q14.33 4.38 14.33 7.08M7.07 11.09V7.08Q7.07 4.38 4.37 4.38M4.37 11.09V14.17"/><path d="M9.86 4.38V1.71H12.04"/>',
  });
  move(
    2,
    "12%{transform:rotate(15deg)}31%,55%{transform:rotate(-86deg)}73%{transform:rotate(10deg)}84%{transform:rotate(-7deg)}",
    9.86,
    4.38,
  );
  ink(
    "M3.54 7.92h1.66",
    "16%,64%{opacity:0;transform:scaleX(.16)}34%,51%{opacity:1;transform:none}",
  );
}
{
  const { move } = family(
    "mails",
    "alert check clock down lock plus right search sync x",
    {
      drawing:
        '<path d="M7.23 13.51H3.53Q1.63 13.51 1.63 11.61V8.8Q1.63 6.9 3.53 6.9H8.89Q10.81 6.9 10.81 8.57M1.93 7.63L5.43 10.07Q6.19 10.6 6.95 10.07L10.44 7.63"/><path d="M5.32 6.9V4.54Q5.32 2.49 7.37 2.49H12.32Q14.37 2.49 14.37 4.54V7.17M5.62 3.36L9.11 5.3Q9.84 5.71 10.57 5.3L14.07 3.36"/>',
    },
  );
  move(
    2,
    "0%,100%{transform:none}16%{transform:scale(1.04,.69)}34%{transform:scale(.72,1.15)}51%{transform:scale(.87,1.05)}68%{transform:scale(1.05,.56)}82%{transform:scale(.94,1.08)}",
    5.32,
    6.9,
  );
  move(
    1,
    "14%{transform:scaleY(.82)}31%{transform:scaleY(1.08)}54%{transform:scaleY(.69)}76%{transform:none}",
    6.19,
    6.9,
  );
}
{
  const { move, ink } = family("makeup-brush", "check heart plus", {
    drawing:
      '<path d="M5.34 6.43Q1.39 7.12 1.8 10.51Q2.34 13.14 5.06 12.3Q7.92 11.39 7.62 8.71ZM4.16 9.86L4.89 9.13"/><path d="M5.34 6.43L10.12 1.97Q11.28 .81 12.42 1.95Q13.56 3.09 12.4 4.25L7.62 8.71"/>',
  });
  move(
    [1, 2],
    "16%{transform:translate(.27px,.56px) rotate(12deg) scale(.83)}32%{transform:translate(.17px,1.92px) rotate(-12deg) scale(.78)}49%{transform:translate(1px,1.48px) rotate(-3deg) scale(.8)}66%{transform:translate(2.04px,-.35px) rotate(17deg) scale(.76)}81%{transform:translate(.81px,-.86px) rotate(9deg) scale(.82)}",
    6,
    7,
  );
  ink(
    "M1.92 14.17Q4.64 14.46 7.14 12.77",
    "32%,89%{opacity:0;transform:scaleX(.14)}55%,71%{opacity:1;transform:none}",
    1.92,
    14.17,
    1.03,
  );
}

// Both creases share their vertices with the perimeter. Narrow
// the left panel first, then let the right one catch up.
function foldMap({ move }) {
  const frames = [
    [0, 0, 0],
    [13, 0.14, -0.09],
    [31, 1, 0.57],
    [47, 0.83, 1],
    [59, 0.44, 0.91],
    [76, -0.07, 0.13],
    [86, 0.12, 0.22],
    [100, 0, 0],
  ];
  const paths = frames.map(([at, a, b]) => {
    const l = 2.22 + a * 3.21,
      x = 8.69 + 0.63 * a,
      y = 4.13 - a * 1.56,
      f = 17.54 - a * 1.1,
      u = 14.78 - b * 1.62,
      v = 6.95 + b * 1.01,
      r = 21.78 - b * 5.09;
    return [
      at,
      [
        `M${11.16 + 0.11 * a} ${18.99 - a * 0.56}L${x} ${f}L${l + 1.5} 19.64Q${l} 20.27 ${l} 18.7V7.84Q${l} 6.87 ${l + 0.97} 6.46L${x} ${y}L${u} ${v}L${r - 1.45} 4.6Q${r} 3.99 ${r} 5.52V9.82`,
        `M${x} ${y}V${f}`,
        `M${u} ${v}V10.39`,
      ],
    ];
  });
  for (const i of [0, 1, 2])
    move(i + 1, paths.map(([at, d]) => `${at}%{d:path("${d[i]}")}`).join(""));
}
const grid = (d) =>
  `<g transform="translate(.5 .5) scale(.625)" stroke-width="2">${d}</g>`;
foldMap(
  family("map", "check heart lock", {
    drawing: grid(
      '<path d="M11.16 18.99L8.69 17.54L3.72 19.64Q2.22 20.27 2.22 18.7V7.84Q2.22 6.87 3.19 6.46L8.69 4.13L14.78 6.95L20.33 4.6Q21.78 3.99 21.78 5.52V9.82"/><path d="M8.69 4.13V17.54"/><path d="M14.78 6.95V10.39"/>',
    ),
  }),
);
export function atlas(mark) {
  const a = score("map-" + mark, 2570, { separateStrokes: mark === "plus" });
  foldMap(a);
  destination(a.move, mark, 4);
}
for (const mark of "bolt code cog dollar down exclamation flame key minus pause".split(
  " ",
))
  atlas(mark);

export function dropPin({ move, ink }, badge = false) {
  const x = 8.8,
    y = 20.33;
  move(
    [1, 2],
    "14%{transform:scale(1.02,.77)}33%{transform:translateY(-4.15px) rotate(-9deg) scale(.71)}44%{transform:translateY(-3.28px) rotate(6deg) scale(.81)}56%{transform:scale(1.01,.73)}69%{transform:translateY(-1.23px) scale(.87,.98)}81%{transform:scale(1.02,.89)}",
    x,
    y,
  );
  ink(
    badge ? "M3.5 13.69h4.9" : "M4.86 21.11h7.88",
    "21%,46%{opacity:0;transform:scaleX(.31)}30%,37%{opacity:1;transform:none}",
    undefined,
    undefined,
    badge ? 1.07 : 1.68,
  );
}
export function pin(mark) {
  const a = score("map-pin-" + mark, 2420, { separateStrokes: mark === "plus" });
  dropPin(a);
  if (!["check", "x"].includes(mark)) destination(a.move, mark, 3);
}
for (const mark of ["bolt", "check", "code", "cog"]) pin(mark);
