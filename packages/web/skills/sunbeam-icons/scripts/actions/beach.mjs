import { score } from "./score.mjs";

{
  const { move, carry } = score("avocado", 2230);
  carry(
    "20%{transform:rotate(-14deg) scale(.92)}44%{transform:rotate(16deg) scale(.91)}64%{transform:rotate(-6deg)}85%{transform:rotate(4deg)}",
    10.5,
    13.5,
  );
  move(
    2,
    "17%{transform:scale(.76)}39%{transform:translate(2.94px,-2.94px) rotate(32deg) scale(.84)}52%{transform:translate(2.61px,-2.61px) rotate(82deg) scale(.71)}71%{transform:translate(-.37px,.37px) scale(1.07)}85%{transform:scale(.9)}",
    10.5,
    13.5,
  );
}
{
  const { carry, ink } = score("baby-bottle", 2280);
  carry(
    "16%{transform:translate(-.4px,-.3px) rotate(-11deg) scale(.87)}42%,61%{transform:translate(.19px,.8px) rotate(22deg) scale(.83)}82%{transform:rotate(-6deg) scale(.94)}",
    12,
    12,
  );
  // A measured fill rises in three steps. The water surface stays level.
  ink(
    "M9.9 18.4H14.1",
    "9%{opacity:0;transform:translateX(1.26px) scaleX(.27)}23%{opacity:1;transform:translate(.3px,-1.1px)}39%{transform:translate(-1.26px,-1.98px)}59%{transform:translate(-1.13px,-3.36px)}76%{opacity:1;transform:translate(.17px,-4.85px)}92%{opacity:0;transform:translate(.13px,-5.43px) scaleX(.43)}",
    12,
    18.4,
    1.48,
  );
}
{
  const { move, carry } = score("baby-carriage", 2470);
  carry(
    "15%{transform:translate(-1.4px,.2px) scale(.86)}43%{transform:translate(3.09px,.1px) scale(.7)}58%{transform:translate(2.58px,.1px) scale(.72)}82%{transform:translate(-1.34px,0) scale(.88)}",
    12,
    21,
  );
  // Fold the hood down towards its hinge, then open it as the pram stops.
  move(
    3,
    [
      [0, 11],
      [16, 10.54],
      [36, 7.73],
      [52, 6.98],
      [73, 10.68],
      [86, 10.12],
      [100, 11],
    ]
      .map(
        ([t, h]) =>
          `${t}%{d:path("M2 5H4.5L6.132 9.897A6 6 0 0 0 11.825 14H14.5A5.5 ${h / 2} 0 0 0 14.5 ${14 - h}H14V9")}`,
      )
      .join(""),
  );
}
{
  const { carry, move } = score("baguette", 2110);
  carry(
    "16%{transform:rotate(-13deg) scale(.91)}46%,57%{transform:rotate(34deg) scale(.76)}81%{transform:rotate(-6deg) scale(.94)}",
    12,
    12,
  );
  for (const [i, index] of [2, 3, 4].entries()) {
    const t = 12 + 9 * i;
    move(
      index,
      `0%,100%{stroke-dasharray:1.28 1.28;stroke-dashoffset:0}8%,${t}%{opacity:0;stroke-dashoffset:1.31}${t + 5}%{opacity:1}${t + 20}%{stroke-dashoffset:0}`,
    );
  }
}
{
  const { carry, ink } = score("ballpen", 2350);
  // Every point of the underline corresponds to a pen pose. Use a
  // linear clock between vertices so the nib never leaves the stroke.
  const points = [
    [17, 3, 18],
    [30, 5, 16],
    [42, 8, 18],
    [53, 11, 15],
    [63, 13, 17],
    [74, 16, 14],
  ];
  let len = 0;
  const dist = points.map(([, x, y], i) => {
    if (i) len += Math.hypot(x - points[i - 1][1], y - points[i - 1][2]);
    return len;
  });
  const d = points.map(([, x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join("");
  carry(
    points
      .map(
        ([t, x, y], i) =>
          `${t}%{transform:translate(${x - 4}px,${y - 20}px) rotate(${[2, -4, -9, -16, -23, -26][i]}deg) scale(${[0.73, 0.68, 0.62, 0.56, 0.5, 0.46][i]});animation-timing-function:linear}`,
      )
      .join("") + "86%{transform:translate(6px,-5px) rotate(-14deg) scale(.57)}",
    4,
    20,
  );
  ink(
    d,
    "0%,100%{stroke-dasharray:21 21;stroke-dashoffset:21;opacity:0}16%{opacity:0;stroke-dashoffset:21}" +
      points
        .map(
          ([t], i) =>
            `${t}%{opacity:1;stroke-dashoffset:${+(21 - dist[i]).toFixed(3)};animation-timing-function:linear}`,
        )
        .join("") +
      "80%{opacity:1;stroke-dashoffset:0}94%{opacity:0;stroke-dashoffset:-19}",
    12,
    12,
    1.52,
  );
}
{
  const { carry, ink } = score("banana", 2300);
  carry(
    "15%{transform:translate(-.6px,.13px) rotate(-5deg) scale(.89)}37%,56%{transform:translate(-1.4px,-.5px) rotate(17deg) scale(.82)}72%{transform:rotate(-9deg) scale(.92)}",
    12,
    12,
  );
  // Trace the seam inside the peel while held in the tilted pose.
  ink(
    "M18 8Q18 17 8 18.23",
    "0%,100%{stroke-dasharray:17 17;opacity:0;transform:translate(-1.4px,-.5px) rotate(17deg) scale(.82)}35%{opacity:0;stroke-dashoffset:17}39%{opacity:1}53%{stroke-dashoffset:0}57%{opacity:1}62%{opacity:0;stroke-dashoffset:-16}",
    12,
    12,
    1.45,
  );
}
{
  const { move, carry } = score("basket-discount", 2090);
  move(
    1,
    "18%,45%{transform:rotate(44deg)}64%{transform:rotate(-13deg)}83%{transform:rotate(6deg)}",
    17,
    10,
  );
  move(
    2,
    "16%,42%{transform:rotate(-44deg)}62%{transform:rotate(13deg)}81%{transform:rotate(-6deg)}",
    7,
    10,
  );
  carry(
    "21%{transform:translateY(1px) scale(.89)}53%{transform:translateY(-1.1px) scale(.91)}71%{transform:scale(1,.94)}",
    12,
    12,
  );
  move(
    [5, 6, 7],
    "21%{transform:scale(.72)}56%{transform:rotate(191deg)}72%{transform:rotate(172deg)}91%,100%{transform:rotate(180deg)}",
    18.5,
    18.5,
  );
}
{
  const { move, carry } = score("bat", 2330);
  // Mirror the wingtips about the ears. The head never scales with them.
  const poses = [
    [0, 1, 0],
    [14, 0.68, 4.75],
    [29, 1, -2.44],
    [42, 0.65, 5.35],
    [55, 1, -2.36],
    [68, 0.77, 3.77],
    [83, 0.98, -1.38],
    [100, 1, 0],
  ];
  carry(
    "14%{transform:translateY(.92px)}32%{transform:translateY(-.84px)}48%{transform:translateY(1.11px)}63%{transform:translateY(-.67px)}",
    12,
    12,
  );
  move(
    1,
    poses
      .map(([t, w, d]) => {
        const p = (x, y) =>
          `${+(12 + x * w).toFixed(2)} ${+(y + (d * Math.abs(x)) / 10).toFixed(2)}`;
        const s = `M${p(5, 16)}C${p(5.74, 13.714)} ${p(7.778, 12.238)} ${p(10, 13)}C${p(9.827, 10.405)} ${p(10.13, 7.686)} ${p(8, 5.5)}Q${p(6.55, 8)} 15 8V4L12 6L9 4V8Q${p(-6.55, 8)} ${p(-8, 5.5)}C${p(-10.13, 7.686)} ${p(-9.827, 10.405)} ${p(-10, 13)}C${p(-7.778, 12.238)} ${p(-5.74, 13.714)} ${p(-5, 16)}Q${p(-1.57, 16)} 12 20Q${p(1.57, 16)} ${p(5, 16)}Z`;
        return `${t}%{d:path("${s}")}`;
      })
      .join(""),
  );
}
{
  const { move } = score("battery-full", 2030);
  for (let j = 0; j < 4; j++) {
    const off = 5 + 6 * (3 - j),
      on = 41 + 10 * j;
    move(
      2 + j,
      `${off}%{transform:none;opacity:1}${off + 11}%,${on}%{transform:scaleY(.19);opacity:0}${on + 9}%{transform:scaleY(1.15);opacity:1}${on + 17}%{transform:none}`,
      7 + j * 3,
      14,
    );
  }
}
{
  const { move, dot } = score("battery-automotive", 2210);
  for (const [j, x] of [
    [0, 6],
    [1, 18],
  ]) {
    const t = 8 + j * 37;
    move(
      j + 2,
      `${t}%{transform:none}${t + 9}%{transform:scaleY(.53)}${t + 16}%{transform:scaleY(1.22)}${t + 29}%{transform:none}`,
      x,
      5,
    );
    move(
      j ? [5, 6] : 4,
      `${t + 1}%{transform:none}${t + 10}%{transform:scale(.65)}${t + 18}%{transform:scale(1.42)}${t + 30}%{transform:none}`,
      j ? 16 : 8,
      12,
    );
  }
  dot(
    8.5,
    3,
    1.05,
    "16%{opacity:0}25%{opacity:1;transform:none}43%{opacity:1;transform:translateX(7px)}51%{opacity:0;transform:translateX(7.3px)}",
  );
}
{
  const { move } = score("beach", 2560);
  move(
    [2, 3, 4],
    "18%{transform:rotate(-22deg)}42%{transform:rotate(11deg)}61%{transform:rotate(-16deg)}80%{transform:rotate(5deg)}",
    12,
    14.196,
  );
  // Keep the water below the island and shift the phase instead of
  // translating cut-off end caps through the sides of the view box.
  move(
    5,
    Array.from({ length: 13 }, (_, j) => {
      const h = (i) => +(20 - Math.sin(((i - (j * 2) / 3) * Math.PI) / 2)).toFixed(3);
      const slope = (i) => -(Math.PI / 4) * Math.cos(((i - (j * 2) / 3) * Math.PI) / 2);
      let d = `M3 ${h(1)}`;
      for (let i = 1; i <= 9; i++)
        d += `C${3 + (i - 1) * 2 + 0.67} ${+(h(i) + slope(i)).toFixed(3)} ${3 + (i - 1) * 2 + 1.33} ${+(h(i + 1) - slope(i + 1)).toFixed(3)} ${3 + 2 * i} ${h(i + 1)}`;
      return `${+((100 * j) / 12).toFixed(2)}%{d:path("${d}");animation-timing-function:linear}`;
    }).join(""),
  );
}
{
  const { move, carry } = score("beach-bag", 2170);
  carry(
    "16%{transform:translateY(1.17px) scale(.88)}35%{transform:translate(-1.62px,-.84px) rotate(13deg) scale(.73)}58%{transform:translate(1.58px,-1.45px) rotate(-12deg) scale(.76)}76%{transform:translateY(.52px) rotate(3deg) scale(.91)}",
    12,
    12,
  );
  move(
    4,
    "17%{transform:scaleY(.37)}37%{transform:scaleY(1.3)}61%{transform:scaleY(1.16)}78%{transform:scaleY(.69)}",
    12,
    8,
  );
}
{
  const { move, ink } = score("bed-flat", 2540);
  move(
    2,
    "20%{transform:scaleY(.86)}48%{transform:scaleY(1.32)}72%{transform:scaleY(.91)}",
    12,
    13,
  );
  move(1, "30%{transform:translateY(-.75px)}70%{transform:none}", 5, 11);
  ink(
    "M5 5H8L5 7H8",
    "14%{opacity:0;transform:scale(.44)}34%{opacity:1;transform:translate(2px,-1px)}56%{opacity:0;transform:translate(4px,-2.7px) scale(1.17)}",
    6.5,
    6,
    1.36,
  );
}
{
  const { move, ink } = score("bed-pin", 2190);
  // Lift the bed on the map to give the marker room to land.
  move(
    [1, 2, 3, 4],
    "16%,30%{transform:translateY(-3px)}44%{transform:translateY(-1.51px)}58%{transform:translateY(-2.51px)}76%{transform:none}",
  );
  ink(
    "M16 22H22",
    "28%{opacity:0;transform:scaleX(.28)}42%{opacity:.78;transform:scaleX(1.21)}55%{opacity:0;transform:none}68%{opacity:.69;transform:scaleX(1.08)}79%{opacity:0;transform:scaleX(.41)}",
    19,
    22,
    1.42,
  );
  move(
    [5, 6],
    "21%{transform:translateY(-4.29px) scale(.73)}37%{transform:translateY(.35px) scale(1.09,.83)}57%{transform:translateY(-2.86px) scale(.91)}71%{transform:scale(1.04,.92)}",
    19,
    18,
  );
}
