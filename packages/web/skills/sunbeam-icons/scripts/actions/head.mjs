import { score, trace } from "./score.mjs";

for (const download of [true, false]) {
  const { move } = score(download ? "hard-drive-download" : "hard-drive-upload", 1770);
  // Direction determines which end initiates the transfer.
  move(
    1,
    download
      ? "14%{transform:translateY(-.63px)}36%{transform:translateY(2.56px) scaleY(.71);opacity:1}45%{transform:translateY(4.8px) scaleY(.23);opacity:0}63%{transform:translateY(-1px) scaleY(.6);opacity:0}82%{transform:none;opacity:1}"
      : "22%{transform:translateY(2.76px) scaleY(.68)}47%{transform:translateY(-.81px) scaleY(.84);opacity:1}55%{transform:translateY(-2.84px) scaleY(.34);opacity:0}62%{transform:translateY(3.64px) scaleY(.31);opacity:0}82%{transform:translateY(-.39px);opacity:1}",
  );
  const t = download ? 29 : 0;
  move(
    3,
    `${t}%{transform:none}${t + 11}%{transform:scale(1.51)}${t + 22}%{transform:scale(.56)}${t + 34}%{transform:scale(1.32)}${t + 47}%{transform:none}`,
  );
  move(
    4,
    `${t}%{transform:none}${t + 18}%{transform:scaleX(.11)}${t + 46}%{transform:none}`,
    download ? 11 : 18,
    17,
  );
}
{
  const { move, mask, ink } = score("hard-hat", 1790);
  // The crown deflects under an impact, keeping its flange on the brim.
  move(
    [1, 2],
    "16%{transform:none}27%{transform:scaleY(.69)}42%{transform:scaleY(1.17)}58%{transform:scaleY(.93)}75%{transform:scaleY(1.04)}",
    12,
    16,
  );
  mask(1, 2);
  ink(
    "M8.8 5.5L7.38 3.58M12 4.4V1.73M15.2 5.5L16.62 3.58",
    "15%{opacity:0;transform:translateY(1.21px) scale(.65)}28%{opacity:1;transform:none}42%{opacity:0;transform:scaleX(1.5)}",
    12,
    5,
    1.53,
  );
}
{
  const { move } = score("harp", 1910, { separateStrokes: true });
  // Two plucks with smaller excursions after each reversal. Only the
  // middle control point moves, never the anchors on the soundboard.
  for (const [i, x, top, end, t] of [
    [2, 7, 3.821, 12.249, 0],
    [3, 10, 4.278, 13.912, 23],
  ]) {
    const bends = [
      [0, 0],
      [14, -2.41],
      [20, 1.69],
      [26, -1.25],
      [32, 0.9],
      [38, -0.64],
      [45, 0.39],
      [54, 0],
    ];
    move(
      i,
      bends
        .map(([dt, b]) => `${t + dt}%{d:path("M${x} ${top}Q${x + b} 8 ${x} ${end}")}`)
        .join(""),
    );
  }
}
{
  const { move } = score("hash", 1850);
  for (const [index, t] of [
    [3, 17],
    [4, 34],
    [1, 51],
    [2, 68],
  ])
    trace(move, index, t, 15);
}
{
  const { move } = score("hat-glasses", 1910);
  move(
    [1, 2],
    "17%{transform:translateY(.86px)}41%{transform:translateY(-1.32px) rotate(-12deg)}55%{transform:translateY(-1.64px) rotate(-7deg)}77%{transform:translateY(1.13px) rotate(2deg)}",
    12,
    10,
  );
  move(
    [3, 4, 5],
    "20%{transform:translateY(.33px)}46%,55%{transform:translate(-1.67px,-2.13px)}71%{transform:translate(1.44px,-.79px)}86%{transform:translateY(.39px)}",
  );
}
{
  const { move } = score("haze", 2220);
  move(
    1,
    "26%{transform:translateX(6.1px)}55%{transform:translateX(.37px)}78%{transform:translateX(3.82px)}",
  );
  move(
    2,
    "13%{transform:none}43%{transform:translateX(-6.7px)}67%{transform:translateX(-1.14px)}82%{transform:translateX(-3.8px)}",
  );
  move(
    [3, 4],
    "25%{transform:translateY(2.31px) scale(.79)}54%{transform:translateY(-.54px)}78%{transform:translateY(1.3px) scale(.91)}",
    12,
    9.5,
  );
}
{
  const { move } = score("hd", 1970);
  trace(move, 1, 17, 14);
  trace(move, 3, 32, 14);
  trace(move, 2, 47, 12);
  trace(move, 4, 59, 28);
}
{
  const { move, ink } = score("hdmi-port", 1850);
  // A plug slides into the contact and is released.
  ink(
    "M8 15.5V19.7H16V15.5Z M12 19.7V22",
    "7%{opacity:0;transform:translateY(.73px)}21%{opacity:1;transform:none}43%,59%{transform:translateY(-2px);opacity:1}77%{transform:none;opacity:1}91%{transform:translateY(.73px);opacity:0}",
    undefined,
    undefined,
    1.65,
  );
  move(2, "12%{transform:none}29%,74%{transform:translateY(-3.63px)}");
  move(1, "12%{transform:none}29%,74%{transform:translateY(-3.63px)}");
}
{
  const { move } = score("heading", 1680, { separateStrokes: true });
  trace(move, 1, 18, 19);
  trace(move, 2, 36, 19);
  trace(move, 3, 56, 21);
}
for (let level = 1; level <= 6; level++) {
  const { move } = score("heading-" + level, 1830, { separateStrokes: true });
  const two = level === 4 || level === 6;
  const h = two ? 3 : 2;
  // Lower heading levels are visibly shorter, all on the same baseline.
  const size = (0.94 - 0.063 * level).toFixed(3);
  move(
    [h, h + 1, h + 2],
    `22%,57%{transform:scaleY(${size})}78%{transform:scaleY(1.03)}`,
    7,
    21,
  );
  trace(move, 1, 24, two ? 22 : 44);
  if (two) trace(move, 2, 47, 22);
}
{
  const { move } = score("headlights", 1870, { separateStrokes: true });
  for (const [i, t] of [
    [2, 0],
    [1, 7],
    [3, 12],
  ])
    move(
      i,
      `${t}%{transform:none}${t + 15}%{transform:translateX(5.04px) scaleX(.23)}${t + 31}%{transform:translateX(-.51px) scaleX(1.64)}${t + 47}%{transform:translateX(4.91px) scaleX(.36)}${t + 63}%{transform:translateX(-.38px) scaleX(1.61)}${t + 82}%{transform:none}`,
      2,
      12,
    );
}
export function flexBand(move) {
  const poses = [
    [0, 0, 0],
    [15, -0.44, 0],
    [33, 2.89, -1.57],
    [49, 2.51, -0.74],
    [63, 2.85, -1.58],
    [82, -0.31, 0],
    [100, 0, 0],
  ];
  move(
    1,
    poses
      .map(
        ([t, x, y]) =>
          `${t}%{d:path("M${2 + x} ${16 + y}V12A${10 - x} 10 0 0 1 ${22 - x} 12V${16 + y}")}`,
      )
      .join(""),
  );
  for (const sign of [1, -1])
    move(
      sign === 1 ? 2 : 3,
      poses
        .map(([t, x, y]) => `${t}%{transform:translate(${sign * x}px,${y}px)}`)
        .join(""),
    );
}
{
  const { move, ink } = score("headphones", 2090);
  flexBand(move);
  for (const sign of [1, -1])
    ink(
      `M${12 + 9 * sign} 14q${2.37 * sign} 2.25 0 5`,
      "23%,49%,77%{opacity:0}34%,63%{opacity:1}",
      undefined,
      undefined,
      1.43,
    );
}
{
  const { move, ink } = score("headset", 1950);
  // The mic tip and arm have a common pivot inside the earcup.
  move(
    [4, 5],
    "16%{transform:rotate(-3deg)}41%,59%{transform:rotate(53deg)}76%{transform:rotate(9deg)}86%{transform:rotate(16deg)}",
    19.5,
    18,
  );
  for (const [x, t, h] of [
    [10.3, 37, 2.78],
    [13.7, 44, 4.71],
  ])
    ink(
      `M${x} ${8.7 - h / 2}v${h}`,
      `${t - 5}%{opacity:0;transform:scaleY(.17)}${t + 6}%{opacity:1;transform:none}${t + 17}%{opacity:0;transform:scaleY(.22)}`,
      x,
      8.7,
      1.5,
    );
}
{
  const { move, ink } = score("hearing-aid", 1870);
  for (const t of [4, 26])
    ink(
      "M1.83 8.36q1.56 1.27 0 2.92",
      `${t}%{opacity:0;transform:translateX(-.56px)}${t + 11}%{opacity:1;transform:translateX(.61px)}${t + 26}%{opacity:0;transform:translateX(2.81px) scale(.52)}`,
    );
  move(
    2,
    "21%{transform:none}37%{transform:scale(.62)}55%{transform:scale(1.34)}67%{transform:scale(.78)}81%{transform:scale(1.16)}",
  );
}
