import { score, trace } from "./score.mjs";
{
  const { move, ink } = score("cursor", 1680);
  move(
    1,
    "19%{transform:translate(2.21px,1.56px) rotate(7deg) scale(.9)}39%{transform:translate(-1.1px,-.71px)}48%{transform:translate(-.82px,-.42px) scale(.78)}62%{transform:translate(-.94px,-.56px) scale(1.04)}78%{transform:translate(.47px,.29px)}",
    4,
    4,
  );
  ink(
    "M3 6.2A3 3 0 1 1 6.3 3",
    "39%,78%{opacity:0;transform:scale(.14)}55%{opacity:.85;transform:scale(.93)}",
    4.5,
    4.5,
    1.41,
  );
}
{
  const { move } = score("curtains", 2140);
  for (const i of [2, 3]) {
    const t = (i - 2) * 5;
    move(
      i,
      `${t + 14}%{transform:scaleX(.72)}${t + 39}%,${t + 51}%{transform:scaleX(1.39)}${t + 76}%{transform:scaleX(.83)}${t + 87}%{transform:scaleX(1.07)}`,
      i === 2 ? 3 : 21,
      3,
    );
  }
}
{
  const { move, ink } = score("cutting-board", 1760);
  const a = "M5.5 9V11";
  move(
    2,
    `0%,100%{d:path("${a}")}18%{d:path("M5.5 8V12")}41%{d:path("M7.9 8V12")}62%{d:path("M10.5 8V12")}79%{d:path("M10.5 9V11")}`,
  );
  for (const i of [0, 1])
    ink(
      `M${5.5 + 2.4 * i} 8.41V11.59`,
      `${19 + i * 23}%{opacity:0}${31 + i * 23}%,69%{opacity:.53}78%{opacity:0}`,
      6,
      10,
      0.86,
    );
}
{
  const { move, ink } = score("cylinder", 1920);
  const body = (y) =>
    `d:path("M4 ${y}V19.5A8 2.5 0 0 0 20 19.5V${y}A8 2.5 0 0 0 4 ${y}Z")`;
  const offsets = [
    [0, 0],
    [19, 3.5],
    [39, 10],
    [54, 9],
    [78, 0.14],
    [89, 1.34],
    [100, 0],
  ];
  move(1, offsets.map(([t, dy]) => `${t}%{transform:translateY(${dy}px)}`).join(""));
  move(2, offsets.map(([t, dy]) => `${t}%{${body(4.5 + dy)}}`).join(""));
  ink(
    "M4 4.5A8 2.5 0 1 0 20 4.5A8 2.5 0 1 0 4 4.5",
    "24%,69%{opacity:0}39%,54%{opacity:.32}",
    12,
    4.5,
    1.48,
  );
}
{
  const { move, mask } = score("dartboard", 1730);
  // The point meets the target first. Settle the tail around the embedded point.
  move(
    1,
    "17%{transform:translate(3.17px,-3.17px) scale(.61)}32%{transform:translate(6.18px,-6.18px) scale(.36)}48%{transform:translate(-.65px,.65px) scale(.95)}56%{transform:rotate(5deg) scale(.91)}65%{transform:rotate(-4deg) scale(.92)}74%{transform:rotate(2deg) scale(.97)}86%{transform:none}",
    11.5,
    12.5,
  );
  mask("dart", 1);
  move(
    3,
    "39%{transform:none}51%{transform:scale(.7)}67%{transform:scale(1.18)}79%{transform:scale(.91)}",
  );
}
{
  const { move } = score("database", 1920);
  // Insert another row at the top while the previous one scrolls down.
  move(
    2,
    "17%{transform:translateY(4px);opacity:0}19%{transform:translateY(-5px);opacity:0}34%{transform:translateY(-1px);opacity:1}56%{transform:translateY(4px);opacity:0}58%{transform:translateY(-5px);opacity:0}79%{transform:translateY(.44px);opacity:1}",
  );
  move(1, "16%,54%{transform:scaleY(.41)}34%,72%{transform:scaleY(1.27)}", 12, 5.25);
}
{
  const { move, ink } = score("dental-chair", 2090);
  const chair = (x, y, h) =>
    `d:path("M${x} ${y}L5 ${h}H10L14 ${h + 3}M7 ${h}V14M5 14H9")`;
  move(
    1,
    `0%,100%{${chair(2, 3, 10)}}23%{${chair(1.32, 5.26, 10)}}44%,61%{${chair(1.29, 3.16, 8.34)}}81%{${chair(2, 2.7, 9.33)}}`,
  );
  move(
    2,
    "19%{transform:rotate(12deg)}41%,64%{transform:rotate(-17deg)}82%{transform:none}",
    13,
    6,
  );
  ink("M6.82 5.6L5.75 6.82", "33%,79%{opacity:0}46%,61%{opacity:.76}", 7, 6, 0.82);
}
{
  const { move, ink } = score("desk-lamp", 1890);
  // Slide the pivot and the shade together. Keep the base foot at (8,21).
  const poses = [
    [0, 4, 13, 0, 0, 0],
    [18, 3.3, 14.7, -0.72, 1.81, 8],
    [41, 6.9, 12, 1.68, -0.39, -13],
    [63, 5.7, 12.8, 0.69, 1.2, -4],
    [83, 3.55, 13.4, -0.3, 0.44, 3],
    [100, 4, 13, 0, 0, 0],
  ];
  move(
    2,
    poses
      .map(
        ([t, x, y, a, b]) =>
          `${t}%{d:path("M8 21L${x} ${y}L${+(10.58 + a).toFixed(3)} ${+(6.73 + b).toFixed(3)}")}`,
      )
      .join(""),
  );
  move(
    3,
    poses
      .map(
        ([t, , , a, b, r]) => `${t}%{transform:translate(${a}px,${b}px) rotate(${r}deg)}`,
      )
      .join(""),
    10.58,
    6.73,
  );
  ink(
    "M16.3 16.43L15.11 18.84M19.4 16.23L20.16 18.22",
    "32%,82%{opacity:0;transform:scale(.45)}48%,65%{opacity:.7;transform:none}",
    17,
    16,
    1.45,
  );
}
{
  const { move, ink } = score("desktop", 1810);
  move(
    1,
    "16%{transform:translateY(1.07px)}38%{transform:translateY(-5.27px)}67%{transform:translateY(.12px)}",
  );
  for (let i = 0; i < 3; i++)
    ink(
      `M${6.5 + 4 * i} 6.9H${9.53 + 4 * i}`,
      `${48 + 7 * i}%,96%{opacity:0;transform:scaleX(.11)}${64 + 7 * i}%,83%{opacity:.73;transform:none}`,
      6.5 + 4 * i,
      7,
      1.39,
    );
}
{
  const { move, ink } = score("detective", 1990);
  move(
    [1, 2],
    "15%{transform:translateX(-.82px)}37%{transform:translateX(.82px)}51%,66%{transform:translateY(1.06px) scaleY(.81)}80%{transform:none}",
    12,
    17,
  );
  move(
    [3, 4],
    "13%{transform:rotate(-4deg)}36%{transform:rotate(4deg)}55%,67%{transform:translateY(-2px) rotate(-4deg)}79%{transform:none}",
    12,
    12,
  );
  ink(
    "M7.1 13.53H7.4M15.75 13.53H16.05",
    "41%,80%{opacity:0}54%,67%{opacity:1}",
    12,
    13,
    1.8,
  );
}
for (const horiz of [true, false]) {
  const name = "diagram-flow-" + (horiz ? "horizontal" : "vertical");
  const { move, mask } = score(name, 2050);
  move(3, "12%{transform:scale(.63)}24%{transform:scale(1.15)}39%{transform:none}");
  trace(move, 1, 25, 17);
  // Start both branches at the junction. Write from the junction outwards.
  const pair = (x, y) => (horiz ? `${x} ${y}` : `${y} ${x}`);
  const branch = (a, b, c, d) =>
    `d:path("M${pair(11, 12)}L${pair(11, a)}L${pair(b, a)}M${pair(11, 12)}L${pair(11, c)}L${pair(d, c)}")`;
  move(
    2,
    `0%,100%{${branch(5, 16, 19, 16)}}18%,41%{opacity:0;${branch(12, 11, 12, 11)}}56%{opacity:1;${branch(5, 11, 16, 11)}}64%{${branch(5, 16, 19, 11)}}77%{${branch(5, 16, 19, 16)}}`,
  );
  for (let i = 0; i < 2; i++) {
    move(
      4 + i,
      `19%,${55 + 14 * i}%{transform:scale(.49);opacity:.27}${67 + 14 * i}%{transform:scale(1.24);opacity:1}${81 + 14 * i}%{transform:none}`,
      horiz ? 18 : 5 + i * 14,
      horiz ? 5 + i * 14 : 18,
    );
    mask("n" + (i + 1), 4 + i);
  }
}
{
  const { move } = score("diagram-sankey", 1980);
  for (let i = 0; i < 3; i++) trace(move, 1 + i, 17 + i * 12, 39 + 4 * i);
}
{
  const { move } = score("dial-pad", 1810);
  for (const [j, i] of [1, 5, 9, 6, 2, 4, 8, 10, 7, 3].entries()) {
    const t = j * 8;
    move(
      i,
      `${t}%{transform:none}${t + 6}%{transform:scale(.31);opacity:.27}${t + 13}%{transform:scale(1.3);opacity:1}${t + 23}%{transform:none}`,
    );
  }
}
