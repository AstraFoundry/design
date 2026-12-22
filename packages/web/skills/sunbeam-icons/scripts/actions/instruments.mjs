import { score, trace } from "./score.mjs";
{
  const { move, ink } = score("doorbell", 1830);
  move(
    2,
    "14%,43%{transform:scale(.51)}24%,56%{transform:scale(1.19)}35%,71%{transform:none}",
  );
  move(
    1,
    "13%,42%{opacity:.12}23%,54%{transform:scale(1.41);opacity:1}34%,78%{transform:none}",
  );
  for (const i of [-1, 1])
    ink(
      `M${12 + 9.12 * i} 9.5q${i * 2.16} 2.5 0 5`,
      "14%,43%,85%{opacity:0;transform:scaleY(.28)}25%,57%{opacity:.88;transform:none}",
      12,
      12,
      1.54,
    );
}
{
  const { move, ink } = score("dot", 1690);
  move(
    1,
    "11%{transform:translateY(1px) scale(1.28,.71)}30%{transform:translateY(-6.21px);animation-timing-function:ease-in}51%{transform:translateY(5.3px) scale(1.34,.72);animation-timing-function:ease-out}64%{transform:translateY(-2.36px)}76%{transform:translateY(1.32px) scale(1.1,.87)}87%{transform:translateY(-.58px)}",
    12,
    12,
  );
  ink(
    "M8 22H16",
    "11%,82%{opacity:0;transform:scaleX(.35)}30%{opacity:.3;transform:scaleX(.36)}51%{opacity:.65;transform:none}64%{opacity:.31;transform:scaleX(.59)}",
    12,
    22,
    1.55,
  );
}
{
  const { move, ink } = score("drawing-tablet", 1820);
  // Ink and nib share an endpoint throughout the stroke.
  const poses = [
    [0, 0, 0],
    [18, -0.43, -2.42],
    [28, -0.54, -2.66],
    [41, 1.42, -0.99],
    [55, 2.91, -2.1],
    [74, 4.46, 0.24],
    [86, 3.6, -0.66],
    [100, 0, 0],
  ];
  const at = (x, y) => `${+(7 + x).toFixed(2)} ${+(10 + y).toFixed(2)}`;
  move(
    2,
    poses
      .map(
        ([t, x, y]) =>
          `${t}%{d:path("M${at(x, y)}L${+(11 + x * 0.25).toFixed(2)} ${+(6 + y * 0.36).toFixed(2)}")}`,
      )
      .join(""),
  );
  const point = (i) => at(...poses[i].slice(1));
  ink(
    "M6.46 7.34L7.2 8.3",
    poses
      .slice(2, 6)
      .map(
        ([t], j) =>
          `${t}%{opacity:${j ? 1 : 0};d:path("M${point(2)}L${point(Math.min(3, 2 + j))}L${point(Math.min(4, 2 + j))}L${point(2 + j)}")}`,
      )
      .join("") + '85%{opacity:0;d:path("M6.46 7.34L8.42 9.01L9.91 7.9L11.46 10.24")}',
    8,
    8,
    0.83,
  );
  move(3, "17%,67%{transform:scaleY(.51)}39%,83%{transform:none}");
}
{
  const { move } = score("dress", 2070);
  // The swinging hem follows the waist with the straps pinned in place.
  const hem = (x, w, y) =>
    `d:path("M16 2v3a5.14 5.14 0 0 1 .7 4.8l-.2.5a7.64 7.64 0 0 0 .4 6.3C17.7 17.9 ${12 + x + w} ${y} ${12 + x + w} ${y}s${-w * 0.44} 2 ${-w} 2s${-w} -2 ${-w} -2s${6.3 - (12 + x - w)} ${17.9 - y} ${7.1 - (12 + x - w)} ${16.5 - y}a7.64 7.64 0 0 0 .4 -6.2l-.2 -.5A5.66 5.66 0 0 1 8 5V2")`;
  move(
    1,
    `0%,100%{${hem(0, 7, 20)}}21%{${hem(-2.6, 7.41, 18.86)}}49%{${hem(2.56, 7.61, 18.91)}}70%{${hem(-1.3, 7.3, 19.61)}}86%{${hem(0.64, 7, 19.86)}}`,
  );
}
{
  const { move, carry } = score("drill", 1690);
  carry(
    "16%{transform:translateX(1px)}34%,74%{transform:translateX(-.85px)}87%{transform:translateX(.38px)}",
  );
  const revs = Array.from(
    { length: 13 },
    (_, i) => `${18 + i * 5}%{transform:scaleY(${i % 2 ? 0.42 : 1})}`,
  ).join("");
  move(1, revs, 8, 8);
  move(2, "17%,79%{transform:scaleX(.48)}36%,67%{transform:scaleX(1.47)}", 3.5, 8);
  move(3, "12%{transform:scaleX(.78)}24%{transform:scaleX(1.03)}81%{transform:none}");
}
{
  const { move } = score("drum", 1970);
  // Rotate each rigid stick about its grip, alternating contact and rebound.
  const stick = (right, angle) => {
    const a = (angle * Math.PI) / 180;
    const d = right ? -1 : 1;
    const p = (r) =>
      `${+((right ? 19 : 5) + d * r * Math.cos(a)).toFixed(3)} ${+(5 + r * Math.sin(a)).toFixed(3)}`;
    return `M${p(-Math.sqrt(18))}L${p(Math.sqrt(50))}`;
  };
  const beats = [
    [0, 45, 45],
    [11, 7, 36],
    [20, 51, 14],
    [30, 21, 50],
    [39, 49, 22],
    [47, 24, 51],
    [54, 51, 23],
    [60, 25, 51],
    [69, 5, 26],
    [78, 51, 45],
    [88, 27, 32],
    [100, 45, 45],
  ];
  move(
    1,
    beats
      .map(([t, l, r]) => `${t}%{d:path("${stick(false, l)}${stick(true, r)}")}`)
      .join(""),
  );
}
{
  const { carry, dot } = score("drumstick", 1820);
  carry(
    "15%{transform:rotate(-6deg) scale(.88)}33%{transform:translate(.33px,-.43px) rotate(4deg) scale(.96)}48%{transform:rotate(-6deg) scale(.87)}63%{transform:rotate(4deg) scale(.96)}",
    7,
    17,
  );
  for (const [t, x, y] of [
    [30, 17, 10],
    [34, 18, 13],
    [59, 15, 11],
  ])
    dot(
      x,
      y,
      0.96,
      `${t}%{opacity:0}${t + 8}%{opacity:1;transform:translate(2.6px,-.3px)}${t + 24}%{opacity:0;transform:translate(3.32px,4.6px) scale(.49)}`,
    );
}
{
  const { carry, ink } = score("dumbbell", 2000);
  carry(
    "15%{transform:translateY(3px)}37%{transform:translateY(-3px) rotate(-3deg)}48%{transform:translateY(-3.22px) rotate(1deg)}62%{transform:translateY(-3px) rotate(-1deg)}82%{transform:translateY(3.2px)}90%{transform:translateY(2.39px)}",
    12,
    12,
  );
  for (const x of [6.5, 17.5])
    ink(
      `M${x - 2.2} 21H${x + 2.2}`,
      "24%,75%{opacity:0}37%,62%{opacity:.46}",
      x,
      21,
      1.4,
    );
}
{
  const { move, ink } = score("e-reader", 2040);
  move(
    1,
    "16%{transform:scaleX(1.09)}39%{transform:scaleX(.19)}62%{transform:scaleX(1.04)}76%{transform:none}",
    8,
    11,
  );
  for (let i = 0; i < 2; i++)
    ink(
      `M10.34 ${9.69 + 2.72 * i}H${i ? 12.43 : 13.66}`,
      `${51 + 11 * i}%,95%{opacity:0;transform:scaleX(.1)}${67 + 11 * i}%,85%{opacity:.85;transform:none}`,
      10.34,
      11,
      1.24,
    );
}
{
  const { move, ink } = score("ear", 1840);
  for (let i = 0; i < 2; i++) {
    const x = 2.02 + i * 2.14,
      t = 12 * i;
    ink(
      `M${x} 10.69q1.63 1.98 0 4.09`,
      `${t}%,${t + 38}%,${t + 77}%{opacity:0;transform:scaleY(.28)}${t + 14}%,${t + 53}%{opacity:1;transform:none}`,
      x,
      12.69,
      1.45,
    );
  }
  move(
    1,
    "18%,58%{transform:none}31%,69%{transform:scale(.7)}43%,80%{transform:scale(1.11)}",
  );
}
{
  const { move, ink } = score("earbuds", 1710);
  for (const s of [-1, 1]) {
    const t = s === 1 ? 14 : 0;
    move(
      s === 1 ? [3, 4] : [1, 2],
      `${t}%{transform:none}${t + 16}%{transform:translateY(-2px) rotate(${-s * 6}deg)}${t + 32}%{transform:translateY(.83px) rotate(${s * 9}deg)}${t + 46}%{transform:translateY(-1.3px)}${t + 63}%{transform:translateY(.69px)}${t + 78}%{transform:none}`,
      12 + s * 5.5,
      7.3,
    );
    ink(
      `M${12 + s * 7.77} 14.43v3.64`,
      `${t}%,${t + 39}%,${t + 82}%{transform:scaleY(.21);opacity:0}${t + 17}%,${t + 55}%{opacity:.7;transform:none}`,
      12 + s * 7.77,
      16,
      1.56,
    );
  }
}
{
  const { move, mask } = score("equalizer", 2140);
  const levels = [
    [14.125, 5, 13, 18, 8, 14.125],
    [9.875, 17, 7, 12, 16, 9.875],
    [13, 9, 18, 6, 14, 13],
  ];
  levels.forEach((heights, i) => {
    move(
      i + 4,
      heights
        .map(
          (h, j) =>
            `${j === 0 || j === 5 ? j * 20 : j * 18 + 4 * i}%{transform:translateY(${h - heights[0]}px)}`,
        )
        .join(""),
    );
    mask("k" + i, i + 4);
  });
}
{
  const { move, mask } = score("eraser", 1940);
  // The baseline begins at the lower corner of the eraser.
  const poses = [
    [0, 0],
    [18, 3.1],
    [31, 0.78],
    [54, 5.32],
    [72, 4],
    [91, -0.51],
    [100, 0],
  ];
  move(
    [1, 3],
    poses
      .map(
        ([t, x]) =>
          `${t}%{transform:translateX(${x}px) scaleX(${1 - Math.max(0, x) * 0.04})}`,
      )
      .join(""),
    7.711,
    21,
  );
  mask("eraser", 3);
  move(
    2,
    poses
      .map(([t, x]) => `${t}%{d:path("M${+(7.711 + x).toFixed(3)} 21L21 21")}`)
      .join(""),
  );
}
{
  const { move } = score("ethernet-port", 1650, { separateStrokes: true });
  for (let i = 0; i < 3; i++) {
    const t = i * 10;
    move(
      i + 1,
      `${t}%{transform:none}${t + 12}%,${t + 49}%{transform:scaleY(.32)}${t + 27}%,${t + 64}%{transform:scaleY(1.72)}${t + 76}%{transform:none}`,
      8 + 4 * i,
      8,
    );
  }
}
{
  const { move } = score("ev-charger", 1830);
  const wire = (y) => `d:path("M15 16H18A2 2 0 0 0 20 14V${y + 9.5}")`;
  const poses = [
    [0, 0],
    [17, 2.75],
    [33, -1.45],
    [51, 0],
    [66, 1.69],
    [77, 0],
    [100, 0],
  ];
  move(3, poses.map(([t, y]) => `${t}%{${wire(y)}}`).join(""));
  move(4, poses.map(([t, y]) => `${t}%{transform:translateY(${y}px)}`).join(""));
  trace(move, 1, 32, 37);
}
