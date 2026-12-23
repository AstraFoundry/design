import { score, trace } from "./score.mjs";
{
  const { ink } = score("file", 1770);
  for (let i = 0; i < 3; i++) {
    const t = 6 + i * 17;
    ink(
      `M8 ${8 + i * 4}H${i === 2 ? 12.16 : 16}`,
      `${t}%,94%{opacity:0;transform:scaleX(.07)}${t + 21}%,${76 - i * 5}%{opacity:.77;transform:none}`,
      8,
      8,
      1.82,
    );
  }
}
{
  const { move } = score("file-archive", 1900, { separateStrokes: true });
  // The slider opens the teeth as it passes, then zips them shut in reverse.
  move(
    5,
    "14%{transform:translateY(2px)}43%,56%{transform:translateY(-7px)}84%{transform:translateY(1px)}",
  );
  for (let i = 0; i < 4; i++) {
    const t = 39 - i * 6;
    move(
      i + 1,
      `${t - 5}%,${100 - t + 5}%{transform:none}${t + 5}%,${100 - t - 5}%{transform:translateX(${i % 2 ? -2.1 : 2.1}px)}`,
    );
  }
}
for (const music of [false, true]) {
  const { move, ink } = score(music ? "file-music" : "file-audio", 1840);
  if (music)
    move(
      [1, 2],
      "16%{transform:translateY(1.28px) rotate(7deg)}33%{transform:translateY(-1.51px) rotate(-9deg)}48%{transform:translateY(1.1px) rotate(5deg)}69%{transform:translateY(-.84px) rotate(-6deg)}",
      12,
      12,
    );
  else {
    move(
      [1, 2],
      "19%,52%{transform:translateY(1.34px)}32%,66%{transform:translateY(-1.53px)}",
      12,
      12,
    );
    ink(
      "M15.21 12.86Q16.79 14.8 15.21 16.63",
      "15%,46%,84%{opacity:0;transform:scale(.34)}31%,66%{opacity:.78;transform:none}",
      15,
      15,
      1.41,
    );
  }
}
{
  const { move } = score("file-box", 1940);
  const shell = (a, b, c) =>
    `d:path("M12 ${a}L15.897 ${b}L15.897 ${c}L12 16.5L8.103 ${c}L8.103 ${b}Z")`;
  const seams = (a, b) =>
    `d:path("M8.103 ${b}L12 ${2 * b - a}L15.897 ${b}M12 ${2 * b - a}L12 16.5")`;
  const poses = [
    [0, 7.5, 9.75, 14.25],
    [20, 10, 12.25, 14.25],
    [46, 5.8, 7.9, 14.4],
    [68, 8.53, 10.78, 14.25],
    [82, 7, 9.25, 14.25],
    [100, 7.5, 9.75, 14.25],
  ];
  for (const [i, draw] of [
    [1, shell],
    [2, seams],
  ])
    move(i, poses.map(([t, ...args]) => `${t}%{${draw(...args)}}`).join(""));
}
{
  const { move, ink } = score("file-code", 1660);
  for (const i of [1, 2]) {
    const s = i === 1 ? 1 : -1;
    move(
      i,
      `19%{transform:translateX(${s * 1.14}px) scaleY(.77)}43%,62%{transform:translateX(${-s * 1.06}px)}76%{transform:translateX(${s * 0.33}px)}`,
    );
  }
  ink(
    "M11 14.84L13 9.16",
    "0%,100%{stroke-dasharray:7 7;stroke-dashoffset:7}31%{opacity:0;stroke-dashoffset:7}48%,63%{opacity:1;stroke-dashoffset:0}77%{opacity:0;stroke-dashoffset:-7}",
    12,
    12,
    1.3,
  );
}
{
  const { move } = score("file-database", 1800);
  // Increase the stack one row at a time.
  const levels = [
    [0, 0],
    [19, 4.5],
    [36, 2.37],
    [53, 2.37],
    [71, -0.73],
    [86, 0.63],
    [100, 0],
  ];
  move(1, levels.map(([t, h]) => `${t}%{transform:translateY(${h}px)}`).join(""));
  move(
    2,
    levels
      .map(
        ([t, h]) => `${t}%{transform:translateY(${h * 0.56}px);opacity:${h > 4 ? 0 : 1}}`,
      )
      .join(""),
  );
  move(
    3,
    levels
      .map(([t, h]) => `${t}%{d:path("M8 ${8 + h}V16A4 2 0 0 0 16 16V${8 + h}")}`)
      .join(""),
  );
}
{
  const { move } = score("file-diff", 1640, { separateStrokes: true });
  move(
    3,
    "18%{transform:scaleX(.47)}39%{transform:scaleX(1.06)}62%{transform:none}",
    8.5,
    17,
  );
  trace(move, 1, 45, 19);
  trace(move, 2, 66, 17);
}
{
  const { move } = score("file-image", 2010);
  // The sun clears the hillside as the horizon rises.
  move(
    1,
    '0%,100%{d:path("M8.881 22A13.3 13.3 0 0 1 20 14.218")}25%{d:path("M11.57 22A13.3 13.3 0 0 1 20 16.36")}57%{d:path("M7.7 22A12.74 12.74 0 0 1 20 12")}',
  );
  move(
    2,
    "15%{opacity:0;transform:translate(3.39px,6.64px) scale(.38)}29%{opacity:0;transform:translate(3.13px,6.16px) scale(.43)}56%{opacity:1;transform:translate(.57px,-1.35px) scale(1.16)}77%{transform:translate(-.3px,.57px)}",
  );
}
for (const inward of [true, false]) {
  const { move, mask } = score(inward ? "file-input" : "file-output", 1750);
  const pose = (x, s) => `transform:translateX(${x}px) scaleX(${s})`;
  move(
    1,
    inward
      ? `14%{${pose(-0.71, 0.84)}}39%,53%{${pose(7.62, 0.73)}}72%{${pose(1.54, 1.12)}}88%{${pose(-0.6, 0.98)}}`
      : `21%{${pose(7.38, 0.65)}}42%{${pose(-0.62, 0.94)}}61%{${pose(4.72, 0.76)}}79%{${pose(-0.48, 0.82)}}`,
    2,
    12,
  );
  mask("arrow", 1);
}
{
  const { move } = score("file-pie-chart", 1920);
  move(
    3,
    "17%{transform:rotate(-56deg)}48%{transform:rotate(221deg)}62%{transform:rotate(191deg)}86%{transform:rotate(-12deg)}",
    12,
    12,
  );
  move(
    2,
    "17%{transform:rotate(-13deg)}48%{transform:rotate(16deg)}86%{transform:rotate(-4deg)}",
    12,
    12,
  );
}
{
  const { move, mask } = score("file-scan", 2180);
  move(
    1,
    "18%{transform:translateY(-6.3px)}48%{transform:translateY(6.3px)}79%{transform:translateY(-5.21px)}",
  );
  mask("bar", 1);
  // Conceal a complete line while the scan crosses it so the moving
  // knockout cannot leave a hairline shaving on either side.
  move(4, "3%,34%,59%,98%{opacity:1}7%,28%,66%,91%{opacity:0}");
  move(5, "25%,68%{opacity:1}33%,58%{opacity:0}");
}
{
  const { move } = score("file-sliders", 1780);
  move(
    2,
    "24%,41%{transform:translateX(5.83px)}62%{transform:translateX(-1.64px)}83%{transform:translateX(.64px)}",
  );
  move(
    3,
    "13%{transform:none}36%,58%{transform:translateX(-5.72px)}73%{transform:translateX(1.12px)}",
  );
}
{
  const { move } = score("file-spreadsheet", 1960);
  const poses = [
    [0, 9, 16, 12],
    [21, 7.1, 13.7, 12],
    [39, 7.1, 13.7, 15.55],
    [59, 11.66, 17.75, 15.55],
    [78, 9, 16, 8.47],
    [100, 9, 16, 12],
  ];
  move(
    1,
    poses.map(([t, y, h]) => `${t}%{d:path("M4 ${y}L20 ${y}M4 ${h}L20 ${h}")}`).join(""),
  );
  move(2, poses.map(([t, y, , x]) => `${t}%{d:path("M${x} ${y}L${x} 22")}`).join(""));
}
{
  const { move } = score("file-stack", 1940);
  for (const [i, t, n] of [
    [1, 0, 7.24],
    [2, 12, 3.66],
  ]) {
    move(
      i,
      `${t}%{transform:none}${t + 23}%,${t + 34}%{transform:translate(${n}px,${n}px);opacity:0}${t + 59}%{transform:translate(-.46px,-.46px);opacity:1}${t + 78}%{transform:none}`,
    );
  }
  move(3, "36%{transform:translate(-1.11px,-1.11px)}58%{transform:none}");
}
{
  const { move } = score("file-symlink", 1710);
  const pose = (x) =>
    `d:path("M9 17.5V14.75A2.75 2.75 0 0 1 11.75 12H${x}M${x - 2.75} 9.25L${x} 12L${x - 2.75} 14.75")`;
  move(
    1,
    `0%,100%{${pose(16)}}25%{${pose(12)}}46%{${pose(16.87)}}68%{${pose(13.5)}}83%{${pose(16.42)}}`,
  );
}
{
  const { move } = score("file-terminal", 1920);
  trace(move, 1, 18, 25);
  move(
    2,
    "14%,38%{opacity:1;transform:translateX(-2px)}61%,81%{opacity:0;transform:translateX(-1px)}49%,72%{opacity:1;transform:translateX(.71px)}94%{opacity:1;transform:none}",
  );
}
{
  const { move } = score("file-type", 1650);
  trace(move, 1, 17, 27);
  trace(move, 2, 46, 32);
}
{
  const { move, ink } = score("file-video", 1840);
  move(
    1,
    "12%,72%{transform:scaleX(.59);opacity:1}20%,64%{transform:scaleX(.19);opacity:0}83%{transform:scaleX(1.11);opacity:1}",
    12,
    12,
  );
  ink(
    "M10.5 9V15M13.5 9V15",
    "11%,74%{transform:scaleY(.16);opacity:0}22%,63%{transform:none;opacity:1}",
    12,
    12,
    1.94,
  );
}
{
  const { move, mask } = score("files", 1950);
  move(
    [1, 2, 4],
    "16%{transform:translate(.76px,.23px)}45%,54%{transform:translate(-3.66px,-3.74px)}76%{transform:translate(.81px,.56px)}",
  );
  mask("front", 4);
  move(
    3,
    "15%,85%{opacity:1;transform:none}25%,69%{opacity:0;transform:translate(.48px,.44px)}34%,58%{opacity:0;transform:translate(3.84px,3.76px)}45%,51%{opacity:1;transform:translate(3.84px,3.76px)}",
  );
}
{
  const { move } = score("filing-cabinet", 2060);
  const levels = [
    [0, 0],
    [18, 3.5],
    [34, 2.84],
    [48, 0],
    [69, -3.59],
    [84, -2.6],
    [100, 0],
  ];
  for (const [i, ratio] of [
    [1, 1],
    [2, 0.64],
    [3, 0.56],
  ])
    move(
      i,
      levels
        .map(([t, y]) => `${t}%{transform:translateY(${+(y * ratio).toFixed(3)}px)}`)
        .join(""),
    );
}
