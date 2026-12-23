import { score } from "./score.mjs";
import outline from "../data/outline.json" with { type: "json" };

// Keep the crown at y=3. Retract the free end of the ribbon before
// the badge moves into it. Preserve each variant's individual cut.
function ribbon(kind, travel, ms = 2140) {
  const name = "bookmark-" + kind;
  const tools = score(name, ms);
  const [, x, y] = outline[name].match(/d="M([.\d]+) ([.\d]+)/).map(Number);
  const [, drop] = outline[name].match(/(?:v|l0 )([\d.]+)"\/>/).map(Number);
  const shift = (v, d) => +(v - d).toFixed(3);
  const poses = [
    [0, 0],
    [18, travel * 0.77],
    [29, travel],
    [58, travel],
    [76, travel * 0.27],
    [87, -0.35],
    [100, 0],
  ];
  tools.move(
    1,
    poses
      .map(([t, d]) => {
        const apex = x > 12 ? `L12 ${shift(17, d)}` : "";
        return `${t}%{d:path("M${x} ${shift(y, d)}${apex}L6 ${shift(21, d)}V7A4 4 0 0 1 10 3H14A4 4 0 0 1 18 7V${shift(7 + drop, Math.min(2.65, d * 0.79))}")}`;
      })
      .join(""),
  );
  return tools;
}
{
  const { move } = ribbon("heart", 2.43, 2080);
  move(
    2,
    "14%{transform:translateY(-.41px) scale(.79)}27%{transform:translateY(-2.41px) scale(1.18)}41%{transform:translateY(-1.3px) scale(.93)}53%{transform:translateY(-2.22px) scale(1.12)}72%{transform:translateY(.18px) scale(.91)}86%{transform:scale(1.04)}",
    18,
    18.5,
  );
}
{
  const { move } = ribbon("cog", 1.62, 2380);
  move(
    [2, 3, 4, 5, 6, 7, 8],
    "14%{transform:rotate(-22deg)}34%{transform:rotate(114deg)}46%{transform:rotate(120deg)}68%{transform:rotate(368deg)}83%{transform:rotate(349deg)}100%{transform:rotate(360deg)}",
    19,
    19,
  );
}
{
  const { move } = ribbon("search", 4.43, 2570);
  // The lens and handle orbit as a unit, with two tightening sweeps.
  move(
    [2, 3],
    "14%{transform:translate(-1.4px,-1.27px) rotate(-19deg)}27%{transform:translate(1px,-3.4px) rotate(22deg)}39%{transform:translate(-2.8px,-4.05px) rotate(-6deg)}52%{transform:translate(-2.45px,.33px) rotate(-21deg)}63%{transform:translate(.41px,-.84px) rotate(16deg)}76%{transform:translate(-.7px,-1.88px) rotate(6deg)}88%{transform:translate(-.6px,.16px) rotate(-8deg)}",
    18,
    18,
  );
}
{
  const { move, ink } = ribbon("edit", 4.5, 2360);
  // Pivot at the nib. The underline has exactly the same displacement.
  const poses = [
    [21, -2.9, -1.38, -9],
    [39, -0.48, -2.84, -20],
    [51, 1.2, -2.05, -14],
    [66, 3.78, -4.29, -24],
  ];
  move(
    2,
    poses
      .map(
        ([t, x, y, r]) =>
          `${t}%{transform:translate(${x}px,${y}px) rotate(${r}deg) scale(.69);animation-timing-function:linear}`,
      )
      .join("") + "77%{transform:translate(1.13px,-4.39px) rotate(-13deg) scale(.76)}",
    15,
    22,
  );
  let d = "",
    s = 0;
  const trace = poses
    .map(([t, x, y], j) => {
      if (j) s += Math.hypot(x - poses[j - 1][1], y - poses[j - 1][2]);
      d += `${j ? "L" : "M"}${15 + x} ${22 + y}`;
      return `${t}%{opacity:1;stroke-dashoffset:${+(12 - s).toFixed(3)};animation-timing-function:linear}`;
    })
    .join("");
  ink(
    d,
    "0%,100%{stroke-dasharray:12 12;opacity:0;stroke-dashoffset:12}20%{opacity:0;stroke-dashoffset:12}" +
      trace +
      "72%{opacity:1;stroke-dashoffset:0}84%{opacity:0;stroke-dashoffset:-10}",
    12,
    20,
    1.64,
  );
}
{
  const { move } = ribbon("star", 2.69, 2140);
  move(
    2,
    "15%{transform:translateY(-.75px) rotate(-15deg) scale(.72)}39%{transform:translate(-.3px,-2.38px) rotate(194deg) scale(1.04)}62%{transform:translateY(-.64px) rotate(370deg) scale(1.05)}79%{transform:rotate(351deg) scale(.89)}100%{transform:rotate(360deg)}",
    18,
    18.43,
  );
}
{
  const { move } = ribbon("dollar", 2.22);
  move(
    [2, 3, 4],
    "18%{transform:translateY(-.35px) scaleX(.32)}35%{transform:translateY(-2.3px) scaleX(-1)}50%{transform:translateY(-2.67px) scaleX(-.22)}66%{transform:translateY(-.8px) scaleX(1.08)}83%{transform:scaleX(.87)}",
    19,
    18,
  );
}
{
  const { move } = ribbon("code", 2.82);
  move(
    2,
    "23%{transform:translate(.43px,-1.72px)}47%{transform:translate(.07px,-1.72px)}69%{transform:translate(.72px,-.3px)}",
  );
  move(
    3,
    "19%{transform:translate(-2.55px,-1.72px)}45%{transform:translate(-.13px,-1.72px)}67%{transform:translate(-1.82px,-.3px)}",
  );
}
{
  const { move } = ribbon("pause", 3.82);
  for (const i of [0, 1]) {
    const t = i * 13;
    move(
      2 + i,
      `${t + 4}%{transform:none}${t + 18}%{transform:translateY(-2px) scaleY(1.26)}${t + 34}%{transform:scaleY(.39)}${t + 48}%{transform:translateY(-1.42px) scaleY(1.42)}${t + 63}%{transform:none}`,
      17 + 4 * i,
      19.5,
    );
  }
}
{
  const { move } = ribbon("pin", 3.37);
  move(
    [2, 3],
    "13%{transform:scale(1.06,.78)}33%{transform:translateY(-3.36px) scale(.84)}48%{transform:translateY(.47px) scale(1.11,.83)}62%{transform:translateY(-1.93px) scale(.95)}77%{transform:scale(1.08,.87)}",
    19,
    18,
  );
}
{
  const { move } = ribbon("exclamation", 2.8, 1860);
  move(
    2,
    "14%{transform:scaleY(.61)}29%{transform:translateY(-2.29px) scaleY(1.42)}47%{transform:translateY(.58px) scaleY(.83)}61%{transform:translateY(-1.3px)}",
    19,
    17.5,
  );
  move(
    3,
    "23%{transform:translateY(-1.63px)}40%{transform:none}52%{transform:scale(1.43)}71%{transform:none}",
    19,
    22,
  );
}
{
  const { move } = ribbon("question", 3.18);
  move(
    3,
    "17%{transform:rotate(-19deg)}38%{transform:translateY(-1.73px) rotate(22deg)}56%{transform:translateY(-1.93px) rotate(15deg)}74%{transform:rotate(-7deg)}",
    19,
    19,
  );
  move(
    2,
    "18%{transform:scale(.56)}41%{transform:translateY(-1.53px) scale(1.21)}67%{transform:none}",
    19,
    22,
  );
}
{
  const { move } = ribbon("bolt", 3.5, 1910);
  move(
    2,
    "0%,100%{stroke-dasharray:1.34 1.34;stroke-dashoffset:0}16%{stroke-dashoffset:1.05;opacity:.41}37%{stroke-dashoffset:0;opacity:1;transform:translateY(-2.52px) scale(1.18)}49%{stroke-dashoffset:-.46}67%{stroke-dashoffset:0;transform:translateY(.26px)}",
    19,
    19,
  );
}
{
  const { move } = ribbon("share", 2.82);
  const poses = [
    [0, 16, 22, 21, 17],
    [21, 15.3, 21.9, 18.95, 18.25],
    [44, 15.4, 21.56, 22.44, 14.52],
    [61, 17.25, 19.91, 21.68, 15.48],
    [75, 16.15, 22.4, 20.22, 18.33],
    [100, 16, 22, 21, 17],
  ];
  move(
    2,
    poses.map(([t, x, y, u, v]) => `${t}%{d:path("M${x} ${y}L${u} ${v}")}`).join(""),
  );
  move(
    3,
    poses
      .map(([t, , , u, v]) => `${t}%{d:path("M${u} ${v + 4.5}V${v}H${u - 4.5}")}`)
      .join(""),
  );
}
for (const up of [true, false]) {
  const { move } = ribbon(up ? "up" : "down", 3.28);
  const poses = up
    ? [
        [0, 16, 22],
        [17, 17.59, 22.28],
        [40, 13.04, 21.46],
        [56, 13.45, 18.15],
        [74, 16.53, 22.35],
        [100, 16, 22],
      ]
    : [
        [0, 22, 16],
        [22, 18, 13.43],
        [34, 18.36, 13.16],
        [50, 22.69, 14.56],
        [63, 21, 16.58],
        [80, 22.36, 15.81],
        [100, 22, 16],
      ];
  move(2, poses.map(([t, z, b]) => `${t}%{d:path("M19 ${b}V${z}")}`).join(""));
  move(
    3,
    poses.map(([t, z]) => `${t}%{transform:translateY(${z - poses[0][1]}px)}`).join(""),
  );
}
for (const mark of [true, false]) {
  const { move, ink, dot } = mark ? ribbon("ai", 2.84, 2230) : score("book-ai", 2230);
  const start = mark ? 2 : 6;
  // A single guide keeps the crossbar the same tone as the legs.
  ink(
    "M14 21V17A2 2 0 1 1 18 17V21M14 19H18M21 15V21",
    "10%,72%{opacity:.36}86%{opacity:0}",
    18,
    18,
    2.0833,
  );
  for (const [i, t, end] of [
    [0, 18, 43],
    [1, 45, 58],
    [2, 61, 75],
  ]) {
    move(
      start + i,
      `0%,100%{stroke-dasharray:1.29 1.29;stroke-dashoffset:0}12%,${t}%{opacity:0;stroke-dashoffset:1.35}${t + 4}%{opacity:1}${end}%{stroke-dashoffset:0}`,
    );
  }
  for (const [i, x, y] of [
    [0, 6.45, 10],
    [1, 8.73, 12.35],
    [2, 6.45, 14.44],
  ]) {
    const t = 8 + i * 16;
    dot(
      mark ? x + 3.2 : x,
      y - 1.16,
      0.91,
      `${t}%{opacity:0;transform:scale(.27)}${t + 9}%,${t + 18}%{opacity:1;transform:translateX(.78px)}${t + 29}%{opacity:0;transform:translateY(-1px)}`,
    );
  }
}
for (const up of [true, false]) {
  const { move, ink } = score(up ? "book-upload" : "book-download", 2310);
  const poses = up
    ? [
        [0, 13, 22],
        [18, 16, 22.65],
        [39, 11.6, 21],
        [57, 12, 16.8],
        [72, 13.5, 22.3],
        [100, 13, 22],
      ]
    : [
        [0, 22, 13],
        [20, 18.3, 11.8],
        [34, 18.2, 11.8],
        [52, 22.61, 12.33],
        [65, 21.46, 15.6],
        [80, 22.29, 13.22],
        [100, 22, 13],
      ];
  if (!up) move(2, "18%,33%{transform:scaleX(.79)}57%{transform:none}", 4, 16);
  move(4, poses.map(([t, z, b]) => `${t}%{d:path("M18 ${z}V${b}")}`).join(""));
  move(
    3,
    poses.map(([t, z]) => `${t}%{transform:translateY(${z - poses[0][1]}px)}`).join(""),
  );
  for (const i of [0, 1]) {
    const t = up ? 6 + 16 * i : 35 + 16 * i;
    ink(
      `M7 ${8 + 4 * i}h${i ? 4.26 : 7}`,
      `${t}%{opacity:0;transform:scaleX(.16)}${t + 13}%,${t + 22}%{opacity:1;transform:none}${t + 38}%{opacity:0;transform:translateX(1.7px) scaleX(.12)}`,
      up ? 13 : 7,
      8 + 4 * i,
      1.63,
    );
  }
}
{
  const { move, ink } = score("book-clone", 2330);
  // Stamp the copy, then transfer a single line of text to it.
  move(
    [4, 5],
    "18%{transform:translate(-1.56px,-1.96px) scale(.82)}39%{transform:translate(.62px,.42px) scale(1.09)}54%{transform:scale(.97)}",
    17,
    16,
  );
  move(3, "18%{transform:scaleX(.36)}42%{transform:none}", 7, 7);
  ink(
    "M15.93 14H18.28",
    "33%{opacity:0;transform:translate(-1.6px,-2.72px) scaleX(.27)}52%,72%{opacity:1;transform:none}91%{opacity:0;transform:scaleX(.13)}",
    17,
    14,
    1.63,
  );
}
{
  const { move } = score("bookmarks", 2010);
  // Open the two ribbons into a fan with independent top hinges.
  move(
    1,
    "16%{transform:translateY(.63px)}39%,55%{transform:translate(-.41px,-1.62px) rotate(9deg)}79%{transform:translateY(.7px) rotate(-2deg)}",
    10,
    7,
  );
  move(
    2,
    "23%{transform:translateX(.4px)}47%,63%{transform:translate(.68px,-.93px) rotate(-8deg)}85%{transform:translateX(-.5px)}",
    16,
    3,
  );
}
{
  const { move } = score("books", 2230);
  move(
    [1, 3],
    "15%,36%{transform:translate(-1.65px,-1.06px)}59%{transform:translate(-1.31px,.68px)}",
    7,
    20,
  );
  move(
    [2, 4],
    "16%{transform:none}34%{transform:translate(-.47px,-2.13px)}48%{transform:translate(-.47px,-2px)}77%{transform:none}",
    11,
    20,
  );
  move(
    [5, 6, 7],
    "19%{transform:rotate(7deg)}42%,58%{transform:translateY(-1.46px) rotate(16deg)}76%{transform:rotate(1deg)}87%{transform:rotate(4deg)}",
    18,
    20,
  );
}
{
  const { move, ink } = score("bible", 2220);
  move(
    3,
    "0%,100%{stroke-dasharray:1.25 1.25;stroke-dashoffset:0}17%{stroke-dashoffset:1;opacity:0}24%{opacity:1}46%{stroke-dashoffset:0}",
  );
  move(
    4,
    "0%,100%{stroke-dasharray:1.25 1.25;stroke-dashoffset:0}15%,43%{stroke-dashoffset:1;opacity:0}49%{opacity:1}63%{stroke-dashoffset:0}",
  );
  ink(
    "M9 4V9L10.5 7.6L12 9V4",
    "5%{opacity:0;transform:scaleY(.11)}17%,29%{opacity:1;transform:none}42%{opacity:0;transform:scaleY(.13)}",
    10.5,
    4,
    1.51,
  );
}
