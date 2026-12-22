import { score } from "./score.mjs";

// Adjust text size with the adjacent arrow, keeping the A on its baseline.
for (const smaller of [true, false]) {
  const { move } = score("a-arrow-" + (smaller ? "down" : "up"), 1150);
  move(
    1,
    smaller
      ? "15%{transform:translateY(-.75px)}38%{transform:translateY(1.78px)}57%{transform:translateY(-.42px)}"
      : "15%{transform:translateY(.75px)}38%{transform:translateY(-1.78px)}57%{transform:translateY(.42px)}",
  );
  move(
    2,
    smaller
      ? "11%{transform:scale(1.05)}42%,61%{transform:scale(.62)}83%{transform:scale(1.04)}"
      : "12%{transform:scale(.74)}42%,61%{transform:scale(1.13)}83%{transform:scale(.97)}",
    7.5,
    20,
  );
}
{
  const { move } = score("accessibility", 1470);
  move(
    1,
    "20%{transform:translateY(1.5px)}43%,58%{transform:translateY(-1px)}80%{transform:translateY(.42px)}",
  );
  const body = (armY, shoulder, hip, width, foot) =>
    `d:path("M6.5 ${armY}L12 ${shoulder}L17.5 ${armY}M12 ${shoulder}L12 ${hip}M${12 - width} ${foot}L12 ${hip}L${12 + width} ${foot}")`;
  move(
    2,
    `0%,100%{${body(12, 12, 14.75, 2.475, 17.225)}}20%{${body(15.4, 13.25, 15.7, 1.35, 18)}}43%,58%{${body(7.86, 10.9, 14.29, 4.05, 17.25)}}79%{${body(12.63, 12.35, 15, 2.35, 17.25)}}`,
  );
}
{
  const { move } = score("accordion", 1780);
  const stops = [
    [0, 0],
    [17, 1.55],
    [38, -0.76],
    [54, 1.28],
    [68, -0.53],
    [82, 0.72],
    [100, 0],
  ];
  for (const s of [-1, 1])
    move(
      s < 0 ? 1 : 2,
      stops.map(([p, a]) => `${p}%{transform:translateX(${-s * a}px)}`).join(""),
    );
  move(
    3,
    stops
      .map(
        ([p, a]) =>
          `${p}%{d:path("M${4.8 + a} 4.5Q8 ${2 - a * 0.75} ${11.2 - a} 4.5M${4.8 + a} 11.5Q8 ${14 + a * 0.75} ${11.2 - a} 11.5")}`,
      )
      .join(""),
  );
  move(
    4,
    stops.map(([p, a]) => `${p}%{transform:scaleX(${1 - a / 3.2})}`).join(""),
    8,
    8,
  );
}
{
  const { move, dot } = score("action-camera", 1510);
  move(
    2,
    "16%{transform:scale(1.19)}29%{transform:scale(.62)}46%,74%{transform:scale(1.02)}85%{transform:scale(.87)}",
    10,
    8,
  );
  move(3, "15%,46%,77%{opacity:.15}29%,60%{opacity:1}");
  dot(10, 8, 0.97, "22%,78%{opacity:0}32%,50%,68%{opacity:1}41%,59%{opacity:.3}");
}
{
  const { move, dot } = score("activity", 1620);
  // A moving sample follows each vertex of the ECG at constant x velocity.
  const trace = [
    [2, 12],
    [6.5, 12],
    [9.25, 4],
    [14.75, 20],
    [17.5, 12],
    [22, 12],
  ];
  move(1, "5%{opacity:.23}38%,71%{opacity:1}84%{opacity:.42}");
  dot(
    2,
    12,
    1.56,
    trace
      .map(
        ([x, y], i) =>
          `${8 + (x - 2) * 4}%{transform:translate(${x - 2}px,${y - 12}px);opacity:${i === 0 || i === 5 ? 0 : 1};animation-timing-function:linear}`,
      )
      .join(""),
  );
}
{
  const { move, ink } = score("ad", 1410);
  move(
    [1, 2],
    "17%{transform:translateY(-1.8px) scaleY(.1);opacity:0}18%{transform:translateY(2px) scaleY(.1);opacity:0}48%{transform:scaleY(1.08);opacity:1}61%{transform:none}",
    9,
    12,
  );
  move(
    3,
    "10%{transform:none}27%{transform:translateY(-1.8px) scaleY(.1);opacity:0}28%{transform:translateY(2px) scaleY(.1);opacity:0}58%{transform:scaleY(1.08);opacity:1}72%{transform:none}",
    15,
    12,
  );
  ink(
    "M5 12H19",
    "7%,41%{opacity:0;transform:scaleX(.1)}22%{opacity:.72;transform:scaleX(1)}",
    12,
    12,
    1.2,
  );
}
{
  const { move, ink } = score("adult-content", 1250);
  move(
    1,
    "20%{opacity:.18;transform:scale(.68)}49%{opacity:1;transform:scale(1.09)}73%{transform:none}",
  );
  ink(
    "M6.8 16.9L17.2 7.1",
    "6%{opacity:0;transform:scale(.1)}22%{opacity:1;transform:scale(1)}43%{opacity:0;transform:scale(.8)}",
    12,
    12,
    1.8,
  );
}
{
  const { move } = score("air-conditioner", 1550);
  move(1, "17%,72%{transform:translateY(2px)}87%{transform:translateY(-.46px)}");
  for (let i = 0; i < 3; i++) {
    const n = [6, 0, 10][i];
    move(
      2 + i,
      `${n + 6}%,${n + 43}%{transform:translateY(.7px);opacity:0}${n + 7}%,${n + 44}%{transform:translateY(-2.1px);opacity:0}${n + 23}%,${n + 61}%{transform:translateY(-.65px);opacity:1}${n + 71}%{opacity:.15}`,
      12,
      18,
    );
  }
}
{
  const { move, ink } = score("air-purifier", 1520);
  move(2, "10%,36%,62%{opacity:.2}24%,50%,76%{opacity:1}");
  move(3, "15%,44%{transform:scaleY(.55)}31%,60%{transform:scaleY(1.12)}", 8, 9.75);
  for (let i = 0; i < 2; i++)
    ink(
      `M${5 + i * 4} 3Q${6 + i * 4} 2.2 ${5 + i * 4} 1.25`,
      `${i * 16 + 15}%{transform:translateY(.8px);opacity:0}${i * 16 + 39}%{opacity:1}${i * 16 + 61}%{transform:translateY(-.47px);opacity:0}`,
      8,
      2,
      0.81,
    );
}
{
  const { move, ink } = score("airplay", 1380);
  move(
    1,
    "12%{transform:translateY(1px)}36%,52%{transform:translateY(-2px) scale(.81)}76%{transform:translateY(.35px)}",
  );
  ink(
    "M8 8H16V11H8Z",
    "16%{opacity:0;transform:translateY(5px) scale(.11)}42%,62%{opacity:.76;transform:scale(1.12)}82%{opacity:0;transform:scale(.86)}",
    12,
    10,
    1.5,
  );
}
{
  const { move } = score("airplay-audio", 1530);
  move(1, "12%,47%{transform:translateY(-1.06px)}32%,66%{transform:none}");
  move(
    2,
    "0%,37%,72%{opacity:.12;transform:scale(.5)}19%,55%{opacity:1;transform:scale(1.08)}",
    12,
    12,
  );
  move(
    3,
    "12%,49%{opacity:.12;transform:scale(.76)}31%,66%{opacity:1;transform:scale(1.02)}",
    12,
    12,
  );
}
{
  const { move } = score("alarm-clock", 1650);
  move(
    1,
    "6%{transform:rotate(-15deg)}42%{transform:rotate(367deg)}51%,100%{transform:rotate(360deg)}",
    12,
    13,
  );
  move(
    3,
    "36%{transform:none}42%,54%,66%{transform:rotate(7deg)}48%,60%,72%{transform:rotate(-7deg)}80%{transform:rotate(3deg)}88%{transform:rotate(-2deg)}",
    12,
    7,
  );
  move(
    4,
    "41%,56%,69%{transform:scaleX(1.12)}48%,63%,78%{transform:scaleX(.93)}",
    12,
    20,
  );
}
{
  const { move, ink } = score("album", 1550);
  move(2, "24%,61%{transform:translateY(-.75px) scaleX(.78)}", 12, 3);
  move(1, "18%{transform:scale(.78)}46%{transform:scale(1.19)}72%{transform:scale(.91)}");
  ink(
    "M8 12A4.5 4.5 0 0 1 10 10M16 16A4.5 4.5 0 0 1 14 18",
    "0%{opacity:0;transform:rotate(0)}22%,72%{opacity:1}92%{opacity:0;transform:rotate(540deg)}",
    12,
    14,
    1.1,
  );
}
{
  const { move } = score("alphabet-blocks", 1470);
  move(
    1,
    "6%{opacity:0}7%,41%{opacity:0;transform:translateY(-.72px)}59%{opacity:1;transform:translateY(0)}72%{transform:translateY(-.44px)}",
  );
  for (const s of [-1, 1])
    move(
      s < 0 ? 2 : 3,
      `17%{transform:translateX(${-s * 1.54}px) scale(.4);opacity:0}38%{transform:none;opacity:1}58%{transform:translateX(${s * 0.53}px)}77%{transform:none}`,
    );
  move(4, "6%,62%{opacity:0}83%{opacity:1}");
}
{
  const { move, ink } = score("ambulance", 1550);
  move(1, "13%,41%,69%{opacity:.12}27%,55%,83%{opacity:1}");
  ink("M12 2H14", "6%,34%,62%,90%{opacity:0}20%,48%,76%{opacity:1}", 13, 2, 1.8);
  ink(
    "M3 7H5M2 11H4",
    "5%,39%,77%{opacity:0;transform:translateX(1px)}22%,57%{opacity:.78;transform:translateX(-1px)}",
    4,
    9,
    1.5,
  );
}
{
  const { move } = score("american-football", 1320);
  // Rotate the lacing across the long axis, leaving the envelope rigid.
  move(
    1,
    "16%,56%{transform:rotate(-45deg) translateY(-4px) scaleY(.32) rotate(45deg);opacity:0}17%,57%{transform:rotate(-45deg) translateY(4px) scaleY(.32) rotate(45deg);opacity:0}34%,77%{transform:none;opacity:1}",
    12,
    12,
  );
  move(2, "16%,56%{transform:rotate(-45deg) scaleY(.91) rotate(45deg)}", 12, 12);
}
{
  const { move } = score("ampersand", 1470);
  move(
    1,
    "0%,100%{stroke-dasharray:1.25 1.25;stroke-dashoffset:0}18%{stroke-dashoffset:-1.25;opacity:0}19%{stroke-dashoffset:1.25;opacity:0}25%{opacity:1}82%{stroke-dashoffset:0}",
  );
}
