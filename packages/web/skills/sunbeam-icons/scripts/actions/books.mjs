import { score } from "./score.mjs";

{
  const { ink } = score("bluetooth", 1640);
  for (const side of [1, -1]) {
    const wave = side > 0 ? "M20 8Q23 12 20 16" : "M4 8Q1 12 4 16";
    ink(
      wave,
      "0%,42%,87%{transform:scale(.61);opacity:0}21%,66%{transform:scale(.92);opacity:1}35%,81%{transform:scale(1.09);opacity:0}",
      12,
      12,
      1.87,
    );
  }
}
{
  const { move } = score("bluetooth-connected", 1600);
  for (let i = 0; i < 2; i++) {
    const dx = i ? -1 : 1;
    move(
      i + 1,
      `18%{transform:translateX(${dx * 1.8}px) scale(.64)}34%{transform:translateX(${dx * 3.6}px) scale(.81)}53%{transform:scale(1.22)}67%{transform:translateX(${dx * 0.72}px)}`,
    );
  }
  move(3, "21%{opacity:1}34%{opacity:.42}46%{opacity:1}");
}
{
  const { move } = score("bluetooth-searching", 1750);
  for (let i = 1; i <= 2; i++) {
    const t = (i - 1) * 11;
    move(
      i,
      `${t}%{transform:none}${t + 8}%,${t + 45}%{transform:scale(.77);opacity:.12}${t + 24}%,${t + 62}%{transform:scale(1.05);opacity:1}${t + 36}%,${t + 77}%{transform:scale(1.12);opacity:.31}`,
      12,
      12,
    );
  }
}
{
  const { move, ink } = score("boarding-pass", 1690);
  move(
    1,
    "18%{transform:translate(-.5px,1.5px) rotate(10deg) scale(.84)}47%{transform:translate(2.3px,-1.14px) rotate(-18deg) scale(.88)}63%{transform:translate(2.32px,-.93px) scale(.93)}81%{transform:translateX(-.27px)}",
    8.5,
    12,
  );
  for (let i = 0; i < 3; i++) {
    const t = 22 + 9 * i;
    ink(
      `M16 ${8.3 + 3.3 * i}v1`,
      `${t}%,${t + 48}%{opacity:0}${t + 12}%,${t + 35}%{opacity:1}`,
      16,
      12,
      1.69,
    );
  }
}
{
  const { move } = score("bold", 1350);
  move(
    1,
    "16%{stroke-width:1.15}41%,59%{stroke-width:3.62}76%{stroke-width:1.83}88%{stroke-width:2.19}",
  );
}
{
  const { move, ink } = score("bone", 1650);
  move(
    1,
    "14%{transform:rotate(-14deg) scale(.88)}46%{transform:translateY(-1.24px) rotate(145deg) scale(.93)}65%{transform:translateY(1.76px) rotate(191deg)}81%{transform:rotate(175deg)}100%{transform:rotate(180deg)}",
    12,
    12,
  );
  ink(
    "M6 19L4 21M18 19L20 21",
    "55%{opacity:0}68%{opacity:.91}85%{opacity:0;transform:translateY(1.37px)}",
    12,
    19,
    1.47,
  );
}
{
  const { move, ink } = score("book", 1770);
  move(1, "25%,62%{transform:translateY(-2px)}77%{transform:translateY(.38px)}");
  for (let i = 0; i < 2; i++) {
    const t = 8 + i * 14;
    ink(
      `M8 ${17.5 + i * 2.3}H17.5`,
      `${t}%,${t + 65}%{transform:scaleX(.06);opacity:0}${t + 29}%,${t + 38}%{transform:scaleX(1);opacity:.82}`,
      8,
      18,
      1.32,
    );
  }
}
{
  const { move } = score("book-a", 1340);
  // Both pieces of A pivot on the same baseline inside a shared ink group.
  move(
    [2, 3],
    "18%{transform:scale(.52)}41%,53%{transform:scale(1.21)}72%{transform:scale(.91)}",
    12,
    13.5,
  );
  move(1, "38%{transform:none}51%{transform:translateY(1px)}71%{transform:none}");
}
{
  const { move } = score("book-marked", 1440);
  move(
    2,
    "17%{transform:scaleY(.39)}39%,53%{transform:scaleY(1.29)}72%{transform:scaleY(.86)}87%{transform:scaleY(1.06)}",
    12,
    2,
  );
  move(
    1,
    "32%{transform:none}46%{transform:translateY(1px)}63%{transform:translateY(-.56px)}",
  );
}
{
  const { move, ink } = score("book-open-text", 1940);
  // Each half of the page rotates about the gutter. Keep the frame still
  // and clear the lines before the turning edge reaches their column.
  move(
    3,
    "12%{transform:none}28%,54%{opacity:0;transform:scaleX(.03)}78%{opacity:1;transform:none}",
    14.5,
    12,
  );
  move(
    2,
    "31%{transform:none}51%,69%{opacity:0;transform:scaleX(.03)}89%{opacity:1;transform:none}",
    9.5,
    12,
  );
  const leaf = (x) =>
    `d:path("M12 8Q${(12 + x) / 2} 5.35 ${x} 5.2V17.92Q${x} 17.92 12 20.4")`;
  ink(
    "M12 8V20.4",
    `9%{${leaf(20)};opacity:0}31%{${leaf(17)};opacity:1}46%{${leaf(12.3)}}67%{${leaf(6.46)};opacity:1}77%{${leaf(4)};opacity:0}`,
    12,
    12,
    1.6,
  );
}
{
  const { move } = score("book-stack", 1610);
  for (const [i, dx, t] of [
    [3, 4.47, 0],
    [2, -3, 11],
    [1, 1.4, 21],
  ]) {
    move(
      i,
      `${t}%{transform:none}${t + 23}%,${t + 32}%{transform:translateX(${dx}px)}${t + 53}%{transform:translateX(${-dx * 0.1}px)}${t + 71}%{transform:none}`,
    );
  }
}
{
  const { move } = score("book-text", 1590);
  for (let i = 0; i < 2; i++) {
    const t = 8 * i;
    move(
      i + 2,
      `0%,100%{stroke-dasharray:1.4 1.4;stroke-dashoffset:0}${t + 14}%{stroke-dashoffset:-1.4;opacity:0}${t + 15}%,${t + 25 + i * 17}%{stroke-dashoffset:1.4;opacity:0}${t + 31 + i * 17}%{opacity:1}${t + 52 + i * 17}%{stroke-dashoffset:0}`,
    );
  }
  move(1, "58%{transform:none}76%{transform:translateY(-1.58px)}89%{transform:none}");
}
{
  const { move, ink } = score("bookmark", 1470);
  move(
    1,
    "18%{transform:scaleY(.57)}45%{transform:scaleY(1.038)}63%{transform:scaleY(.92)}80%{transform:none}",
    12,
    2,
  );
  ink(
    "M8.7 9H15.3",
    "24%,88%{opacity:0;transform:scaleX(.14)}47%,66%{opacity:.92;transform:scaleX(1)}",
    12,
    9,
    1.81,
  );
}
{
  const { move } = score("bookshelf", 1700);
  const stand = (y, x) =>
    `d:path("M7 ${y}L7 ${y + 2.5}M12 ${y}L12 ${y + 2.5}M${x} ${y}L17 ${y + 2.5}")`;
  move(
    2,
    `0%,100%{${stand(6, 17)}}21%,36%{${stand(6, 14.4)}}54%{${stand(6, 17.8)}}68%{${stand(6, 17)}}`,
  );
  move(
    3,
    "25%{transform:none}49%{transform:skewX(28deg)}65%{transform:skewX(-12deg)}78%{transform:skewX(6deg)}",
    12,
    18,
  );
}
{
  const { move } = score("boombox", 1750);
  for (const i of [2, 3]) {
    const beats =
      i === 2
        ? [1, 1.37, 0.76, 1.24, 0.81, 1.38, 0.79, 1.05, 1]
        : [1, 0.84, 1.29, 0.91, 1.38, 1.12, 0.74, 1.21, 1];
    move(
      i,
      beats
        .map(
          (n, j) => `${[0, 12, 21, 31, 44, 57, 67, 82, 100][j]}%{transform:scale(${n})}`,
        )
        .join(""),
    );
  }
  move(
    4,
    "11%,42%{transform:scaleY(.7)}26%,59%{transform:scaleY(1.16)}73%{transform:scaleY(.87)}",
    8,
    5,
  );
}
{
  const { move, dot } = score("bot-message-square", 1940);
  move(
    1,
    "15%,76%{transform:scaleY(.16);opacity:0}91%{transform:scaleY(1.11);opacity:1}",
    12,
    14,
  );
  move(3, "12%,39%,69%{transform:scale(.7)}23%,51%,79%{transform:scale(1.18)}");
  for (let i = 0; i < 3; i++) {
    const t = i * 6 + 12;
    dot(
      8 + i * 4,
      14,
      1.25,
      `${t}%{opacity:0}${t + 11}%,${t + 36}%{opacity:1;transform:translateY(-1.66px)}${t + 22}%,${t + 44}%{transform:translateY(.55px)}${t + 51}%{opacity:0}`,
    );
  }
}
{
  const { move, mask } = score("bot-off", 1490);
  move(
    1,
    "16%,59%{transform:scaleY(.09);opacity:.13}78%{transform:scaleY(1.2);opacity:1}",
  );
  move(3, "14%,38%{opacity:.19}23%{opacity:1}55%{opacity:.29}73%{opacity:1}");
  move(
    6,
    "0%,100%{stroke-dasharray:1.18 1.18;stroke-dashoffset:0}21%,37%{stroke-dashoffset:1.18;opacity:0}48%{opacity:1}79%{stroke-dashoffset:0}",
  );
  mask("slash", 6);
}
{
  const { move, ink } = score("bowling", 1720);
  move(
    1,
    "14%{transform:rotate(-25deg)}57%{transform:rotate(327deg)}74%{transform:rotate(371deg)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
  ink(
    "M6 12A6 6 0 0 0 7 15.316",
    "12%{opacity:0;transform:rotate(-10deg)}26%,56%{opacity:.79}77%{opacity:0;transform:rotate(364deg)}",
    12,
    12,
    1.52,
  );
}
{
  const { move, ink } = score("boxing-glove", 1500);
  move(
    [1, 2],
    "18%{transform:translateY(1.7px) scaleY(.88)}36%{transform:translateY(-.71px) scaleY(1.01)}53%{transform:translateY(.7px) scaleY(.87)}67%{transform:translateY(-.71px)}82%{transform:translateY(.29px)}",
    12,
    15,
  );
  move(
    3,
    "18%,51%{transform:scaleX(1.17)}39%,69%{transform:scaleX(.88) translateY(-1.83px)}",
    14,
    20,
  );
  ink("M5 6L3 4M19 4L21 2", "27%,53%,83%{opacity:0}38%,69%{opacity:1}", 12, 9, 1.66);
}
for (const curl of [true, false]) {
  const { move, ink } = score(curl ? "braces" : "brackets", 1570);
  for (const side of [-1, 1])
    move(
      side < 0 ? 1 : 2,
      `22%{transform:translateX(${-side * (curl ? 0.74 : 2.28)}px)}43%{transform:translateX(${side * 1.26}px)}64%{transform:translateX(${-side * 0.36}px)}83%{transform:none}`,
    );
  if (curl)
    ink(
      "M13 8L11 16",
      "21%,91%{opacity:0;transform:scaleY(.14)}53%,71%{opacity:1;transform:none}",
      12,
      12,
      1.84,
    );
  else
    for (let i = 0; i < 2; i++)
      ink(
        `M9 ${10 + i * 4}H15`,
        `${23 + i * 12}%,${77 + i * 12}%{opacity:0;transform:scaleX(.02)}${42 + i * 13}%,${58 + i * 12}%{opacity:1;transform:scaleX(1)}`,
        9,
        12,
        1.66,
      );
}
{
  const { dot } = score("brain", 1880);
  for (const [x, y, t] of [
    [7, 14.8, 0],
    [7, 9, 12],
    [12, 6.5, 23],
    [16.8, 9, 34],
    [16.8, 14.8, 46],
    [12, 17, 57],
  ]) {
    dot(
      x,
      y,
      1.39,
      `${t}%{opacity:0;transform:scale(.23)}${t + 12}%{opacity:1;transform:scale(1.13)}${t + 28}%{opacity:.61}${t + 38}%{opacity:0;transform:scale(.39)}`,
    );
  }
}
{
  const { move, ink } = score("brick-phone", 1740);
  move(2, "18%,62%{transform:scaleY(.26)}37%,79%{transform:scaleY(1.23)}", 5, 4);
  move(3, "17%,48%,77%{opacity:.16}34%,64%{opacity:1}");
  ink(
    "M8 2Q9.3 2 10 2.52",
    "3%,46%,83%{opacity:0;transform:scale(.22)}24%,67%{opacity:1;transform:scale(1.38)}",
    6,
    3,
    1.1,
  );
}
{
  const { move } = score("brick-wall", 1860);
  // Build from the footing up. A joint only grows when the course below
  // it is in place. The mask and the outer frame remain stationary.
  for (const [i, t, x, y, axis] of [
    [6, 15, 12, 21, "Y"],
    [2, 25, 3, 15, "X"],
    [4, 37, 7, 15, "Y"],
    [5, 45, 17, 15, "Y"],
    [1, 54, 21, 9, "X"],
    [3, 67, 12, 9, "Y"],
  ]) {
    move(
      i,
      `14%,${t}%{transform:scale${axis}(0)}${t + 19}%{transform:scale${axis}(1)}`,
      x,
      y,
    );
  }
}
