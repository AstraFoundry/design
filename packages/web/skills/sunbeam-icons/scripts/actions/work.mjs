import { score } from "./score.mjs";

{
  const { ink } = score("bridge", 1880);
  // Two ripples travel under the arch. Both stop before the piers.
  for (const t of [0, 39])
    ink(
      "M9 19.6q1.5 -1.6 3 0t3 0",
      `${t}%{opacity:0;transform:translateX(-1.5px) scaleX(.5)}${t + 14}%{opacity:.95}${t + 31}%{transform:translateX(.5px)}${t + 51}%{transform:translateX(1.86px) scaleX(.4);opacity:0}`,
      12,
      19.6,
      1.52,
    );
}
for (const latch of [false, true]) {
  const { move, ink } = score(
    latch ? "briefcase-business" : "briefcase",
    latch ? 1620 : 1370,
  );
  move(
    latch ? 3 : 2,
    "19%{transform:scaleY(.46)}47%{transform:scaleY(1.23)}64%{transform:scaleY(.92)}",
    12,
    8,
  );
  if (latch) {
    move(
      2,
      "15%{transform:scaleY(.22)}31%,57%{transform:scaleY(-.77)}75%{transform:scaleY(1.11)}88%{transform:scaleY(.89)}",
      12,
      13,
    );
    move(
      1,
      "21%{transform:none}41%,54%{transform:translateY(-1.02px)}71%{transform:translateY(.39px)}",
    );
  } else {
    move(
      1,
      "16%{transform:translateY(1px)}44%,58%{transform:translateY(-2.23px)}75%{transform:translateY(.53px)}",
    );
    ink(
      "M8 15H16",
      "18%,72%{opacity:0;transform:scaleX(.06)}39%,55%{transform:scaleX(1);opacity:.92}",
      8,
      15,
      1.65,
    );
  }
}
{
  const { move, mask } = score("bring-to-front", 1540);
  move(
    3,
    "16%{transform:scale(.63)}42%,56%{transform:scale(1.34)}75%{transform:scale(.91)}88%{transform:scale(1.05)}",
    12,
    12,
  );
  mask("mid", 3);
  for (const sign of [-1, 1]) {
    const n = sign * 1.24;
    move(
      sign === 1 ? 2 : 1,
      `11%{transform:none}37%,51%{transform:translate(${n}px,${n}px);opacity:.58}72%{transform:translate(${-n * 0.24}px,${-n * 0.24}px)}`,
    );
  }
}
{
  const { carry } = score("broccoli", 1540);
  // Grow from the cut end. Keep every lobe attached to the stem.
  carry(
    "16%{transform:rotate(-6deg) scale(.67)}46%{transform:rotate(4deg) scale(1.02)}63%{transform:rotate(-3deg) scale(.92)}82%{transform:rotate(1deg)}",
    4,
    20,
  );
}
{
  const { move, dot } = score("broom", 1470);
  move(
    1,
    "19%{transform:translate(1.52px,-.63px) rotate(11deg) scale(.81)}46%{transform:translate(-1.1px,.6px) rotate(-15deg) scale(.87)}69%{transform:translate(.35px,-.8px) rotate(6deg) scale(.91)}",
    12,
    12,
  );
  for (let i = 0; i < 3; i++) {
    const t = 8 * i;
    dot(
      4 + 3 * i,
      21,
      0.95,
      `${t}%{opacity:0}${t + 12}%,34%{opacity:1}${51 + i * 6}%{opacity:.74;transform:translate(${-2 - 2 * i}px,${-2 - i}px)}${65 + i * 6}%{opacity:0;transform:translate(${-2.7 - 2.8 * i}px,${-4 - i}px) scale(.43)}`,
    );
  }
}
{
  const { move, mask } = score("broom-sparkles", 1660);
  move(
    [1, 3, 4],
    "16%{transform:rotate(-11deg) scale(.95)}42%{transform:translateX(-3.2px) rotate(13deg) scale(.87)}64%{transform:rotate(-3deg) scale(.96)}",
    16,
    11,
  );
  mask("head", 4);
  move(
    2,
    "23%{transform:rotate(-15deg) scale(.11);opacity:.17}47%{transform:rotate(59deg) scale(1.09)}63%{transform:rotate(93deg) scale(.71)}78%{transform:rotate(90deg) scale(1.09)}100%{transform:rotate(90deg)}",
    6,
    6,
  );
}
{
  const { carry, ink } = score("brush", 1680);
  // The bristle midpoint is (6,18). Advance the end of the paint and
  // this point together under the same easing, including the return.
  const sweep = [
    [0, 0, 1],
    [18, 0, 0.76],
    [51, 6, 0.61],
    [68, 5, 0.67],
    [88, 0, 0.95],
    [100, 0, 1],
  ];
  carry(
    sweep
      .map(([t, x, s]) => `${t}%{transform:translate(${x}px,${-x}px) scale(${s})}`)
      .join(""),
    6,
    18,
  );
  ink(
    "M6 18L6 18",
    sweep
      .map(
        ([t, x]) =>
          `${t}%{d:path("M6 18L${6 + x} ${18 - x}");opacity:${t === 51 || t === 68 ? 0.92 : 0}}`,
      )
      .join(""),
    6,
    18,
    4.19,
  );
}
{
  const { move, dot } = score("brush-cleaning", 1530);
  // Recalculate each bristle from its socket. The handle and bar are fixed.
  for (let i = 0; i < 4; i++) {
    const x = 6 + 4 * i,
      y = i === 0 || i === 3 ? 20 : 21,
      t = 2 * i;
    const bend = (n) => `d:path("M${x} 13Q${x} 18 ${x + n} ${y - Math.abs(n) * 0.42}")`;
    move(
      i + 2,
      `0%,100%{${bend(0)}}${18 + t}%{${bend(3.38)}}${39 + t}%{${bend(-3.38)}}${57 + t}%{${bend(2.26)}}${74 + t}%{${bend(-1.08)}}`,
    );
  }
  dot(
    8,
    21.57,
    1,
    "8%{opacity:0}26%{opacity:1}48%{transform:translateX(-5px);opacity:1}62%{transform:translate(-6px,-2px);opacity:0}",
  );
}
{
  const { move } = score("bug", 1810);
  const stride = (n) =>
    `d:path("M6.284 12L3 ${9.4 + n}M17.716 12L21 ${9.4 - n}M3 ${14 - n}L7 14M17 14L21 ${14 + n}M7.063 18.6L3 ${20.5 + n}M16.937 18.6L21 ${20.5 - n}")`;
  move(
    3,
    [0, 13, 24, 34, 43, 52, 63, 76, 89, 100]
      .map((t, i) => `${t}%{${stride(i === 0 || i === 9 ? 0 : (i % 2 ? 1 : -1) * 1.91)}}`)
      .join(""),
  );
  move(2, "16%,68%{transform:scaleY(.69)}35%,79%{transform:scaleY(1.11)}", 12, 9);
}
for (const office of [true, false]) {
  const { move } = score(office ? "building-office" : "building", 1780);
  // First light the ground floor, then climb the two facades.
  const order = office ? [3, 2, 1, 5, 4] : [4, 5, 2, 3];
  order.forEach((i, j) => {
    const t = 14 + 11 * j;
    move(
      i,
      `10%,${t}%{transform:scale(.48);opacity:.2}${t + 14}%{transform:scale(1.41);opacity:1}${t + 28}%{transform:none}`,
    );
  });
  if (!office)
    move(1, "14%,48%{transform:scaleY(.58)}74%{transform:scaleY(1.29)}", 12, 21);
}
{
  const { move } = score("burger", 1490);
  move(
    2,
    "16%{transform:translateY(.81px)}35%,51%{transform:translateY(-1.49px)}68%{transform:translateY(.58px)}82%{transform:translateY(-.29px)}",
  );
  move(
    3,
    "14%{transform:translateY(-.53px)}38%{transform:translateY(1.29px)}59%{transform:translateY(-.59px)}78%{transform:none}",
  );
  move(
    1,
    "13%{transform:scaleX(.7)}38%{transform:scale(1.1,1.51)}58%{transform:scale(.88,.58)}78%{transform:scale(1.05,1.11)}",
    12,
    12,
  );
}
{
  const { move } = score("butterfly", 1820);
  // The small hindwing lags the leading edge by one wingbeat fraction.
  for (let i = 0; i < 4; i++) {
    const lag = i % 2 ? 3 : 0;
    const frames = [0, 16, 26, 35, 43, 51, 61, 74, 87, 96];
    move(
      i + 1,
      frames
        .map(
          (t, j) =>
            `${t + lag}%{transform:scaleX(${[1, 0.31, 1.04, 0.21, 0.92, 0.29, 1.04, 0.47, 1.04, 1][j]})}`,
        )
        .join(""),
      i < 2 ? 11.2 : 12.8,
      12,
    );
  }
}
{
  const { move, mask } = score("cable", 1510);
  const wire = (y) => `d:path("M10 ${16 + y}V18Q10 22 14 22H20")`;
  move(1, `0%,100%{${wire(0)}}19%{${wire(2)}}39%{${wire(-1)}}53%{${wire(0.5)}}`);
  move(
    [2, 3],
    "19%{transform:translateY(2px)}39%{transform:translateY(-1px)}53%{transform:translateY(.5px)}",
    10,
    8,
  );
  mask("plug", 3);
}
{
  const { move, mask } = score("cable-car", 2030);
  // The cabin, divider and both window clips hang from one sliding joint.
  const stops = [
    [0, 0],
    [17, -2.78],
    [48, 3.09],
    [65, 2.71],
    [87, -0.56],
    [100, 0],
  ];
  move(2, stops.map(([t, d]) => `${t}%{d:path("M2 2L22 2M${12 + d} 2V9")}`).join(""));
  move(
    [1, 3],
    stops.map(([t, d]) => `${t}%{transform:translateX(${d}px)}`).join(""),
    12,
    9,
  );
  mask("cabin", 3);
}
{
  const { move, dot } = score("cactus", 1990);
  move(
    2,
    "14%{transform:scale(.24)}43%{transform:scale(1.1)}67%{transform:scale(.95)}",
    10,
    15,
  );
  move(
    3,
    "23%{transform:scale(.2)}56%{transform:scale(1.07)}78%{transform:scale(.97)}",
    14,
    12,
  );
  dot(
    4,
    5.4,
    1.54,
    "35%,86%{opacity:0;transform:scale(.2)}55%,68%{opacity:1;transform:scale(1)}",
  );
}
