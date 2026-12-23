import { score, trace } from "./score.mjs";
{
  const { move } = score("list", 1850);
  for (let i = 0; i < 3; i++) {
    const t = i * 18;
    move(
      i + 1,
      `${t}%{transform:none}${t + 12}%{transform:translateX(2.63px) scale(.68)}${t + 29}%{transform:scale(1.16)}${t + 43}%{transform:none}`,
    );
    move(
      i + 4,
      `${t}%{transform:none}${t + 13}%{transform:scaleX(.21)}${t + 37}%{transform:scaleX(1.12)}${t + 52}%{transform:none}`,
      11,
      4 + 8 * i,
    );
  }
}
{
  const { move } = score("list-ordered", 2190);
  trace(move, 1, 17, 18);
  trace(move, 2, 47, 27);
  for (const [i, t] of [
    [3, 8],
    [4, 14],
    [5, 37],
    [6, 45],
  ])
    move(
      i,
      `${t}%{transform:none}${t + 14}%{transform:scaleX(.19)}${t + 38}%{transform:none}`,
      11,
      3 + (i - 3) * 6,
    );
}
{
  const { move } = score("list-tree", 2040, { separateStrokes: true });
  // Open each child only after its branch reaches it.
  trace(move, 1, 17, 24);
  trace(move, 2, 39, 22);
  trace(move, 4, 41, 17);
  trace(move, 5, 62, 19);
}
{
  const { move } = score("list-video", 2060);
  // Play the middle entry, then scrub along the next track.
  move(
    1,
    "17%{transform:scale(.72)}34%,51%{transform:translateY(-4.5px)}71%{transform:translateY(4.12px) scale(.77)}85%{transform:translateY(3.1px) scale(.86)}",
  );
  move(3, "13%{transform:scaleX(.1)}49%{transform:none}", 3, 12);
  move(4, "46%{transform:none}58%{transform:scaleX(.1)}88%{transform:none}", 3, 21);
}
{
  const { move } = score("list-view", 1950);
  // Scroll a pair of intact rows. Reset the outgoing row while hidden.
  for (const i of [0, 1]) {
    const y = 10 + 4 * i,
      dt = i * 39;
    const frames = [
      [0, y, 1],
      [7 + dt, 10, 1],
      [18 + dt, 7, 0],
      [22 + dt, 17, 0],
      [33 + dt, 14, 1],
      [78, y, 1],
      [100, y, 1],
    ];
    move(
      [i + 1, i + 3],
      frames
        .map(
          ([t, h, a]) =>
            `${t}%{transform:translateY(${h - y}px);opacity:${a};animation-timing-function:linear}`,
        )
        .join(""),
    );
  }
}
{
  const { move, dot } = score("litter-box", 2060, { separateStrokes: true });
  move(
    2,
    '0%,100%{d:path("M3 8Q5 4 7 5Q10 2 13 8")}21%{d:path("M3 8Q5 6 7 7Q10 6 13 8")}46%{d:path("M3 8Q5 .79 7 4Q10 4 13 8")}68%{d:path("M3 8Q5 5 7 5Q10 1.38 13 8")}',
  );
  for (const [x, t, y] of [
    [5.7, 6, 4.4],
    [8.88, 18, 4.86],
    [10.84, 32, 4.67],
  ])
    dot(
      x,
      1.45,
      0.72,
      `${t}%{opacity:0}${t + 7}%{opacity:1}${t + 21}%{opacity:1;transform:translateY(${y - 1.45}px)}${t + 24}%{opacity:0;transform:translateY(${y - 0.52}px)}`,
    );
}
{
  const { move } = score("live", 2010);
  move(1, "14%,53%{transform:scale(1.46)}33%,74%{transform:scale(.84)}");
  for (const [i, t] of [
    [2, 5],
    [3, 15],
  ]) {
    const small = i === 2 ? 0.6 : 0.71;
    move(
      i,
      `${t}%{transform:none;opacity:1}${t + 9}%,${t + 48}%{transform:scale(${small});opacity:0}${t + 25}%,${t + 64}%{transform:none;opacity:1}${t + 35}%{transform:scale(1.04);opacity:1}`,
      12,
      12,
    );
  }
}
{
  const { move } = score("live-photo", 2170, { separateStrokes: true });
  for (let j = 0; j < 12; j++) {
    const t = 4 * j;
    move(
      1 + j,
      `${t}%{transform:none;opacity:1}${t + 12}%{transform:translate(${(-2.06 * Math.cos((j * Math.PI) / 6)).toFixed(3)}px,${(-2.06 * Math.sin((j * Math.PI) / 6)).toFixed(3)}px) scale(.58);opacity:.16}${t + 26}%{transform:none;opacity:1}`,
    );
  }
  move(
    13,
    "21%{transform:scale(1.37)}42%{transform:scale(.51)}61%{transform:scale(1.46)}79%{transform:none}",
  );
  move(14, "23%{transform:scale(.84)}43%{transform:scale(.58)}67%{transform:none}");
}
{
  const { move } = score("loader", 1840);
  // The bright spoke advances clockwise twice, accelerating in the middle.
  const ticks = [3, 10, 17, 23, 29, 34, 38, 42, 46, 50, 54, 58, 63, 68, 74, 81];
  for (let i = 0; i < 8; i++) {
    const spoke = (t) =>
      `${t - 3}%{opacity:1;transform:none}${t}%{opacity:.18;transform:scale(.68)}${t + 11}%{opacity:1;transform:none}`;
    move(i + 1, spoke(ticks[i]) + spoke(ticks[i + 8]), 12, 12);
  }
}
{
  const { move } = score("loader-circle", 2170);
  move(
    1,
    "0%{stroke-dasharray:1 1;stroke-dashoffset:0;transform:none}26%{stroke-dasharray:.27 1;stroke-dashoffset:-.73}54%{stroke-dasharray:.93 1;stroke-dashoffset:-.07}73%{stroke-dasharray:.39 1;stroke-dashoffset:-.61}100%{stroke-dasharray:1 1;stroke-dashoffset:0;transform:rotate(720deg)}",
    12,
    12,
  );
}
{
  const { move } = score("loader-pinwheel", 2220);
  // Wind up, freewheel, then stop in the same phase of the sixfold rotor.
  move(
    1,
    "13%{transform:rotate(-13deg)}43%{transform:rotate(153deg);animation-timing-function:linear}69%{transform:rotate(411deg)}92%,100%{transform:rotate(540deg)}",
    12,
    12,
  );
}
{
  const { move, dot } = score("locate", 2040);
  move(1, "19%{transform:rotate(-24deg)}58%,100%{transform:rotate(180deg)}", 12, 12);
  dot(
    12,
    12,
    1.85,
    "8%{opacity:0;transform:translate(-2.84px,2.41px)}23%{opacity:1;transform:translate(-2.17px,-2.19px)}43%{transform:translate(3.51px,.52px)}61%{transform:none;opacity:1}72%{transform:scale(1.34)}91%{opacity:0;transform:scale(.31)}",
  );
}
{
  const { move } = score("locate-fixed", 1790, { separateStrokes: true });
  // Pull each sight in towards a fixed target, keeping the rim untouched.
  for (const [i, x, y] of [
    [3, 0, 1],
    [4, 0, -1],
    [5, 1, 0],
    [6, -1, 0],
  ])
    move(
      i,
      `13%{transform:translate(${-x * 0.71}px,${-y * 0.71}px)}37%,50%{transform:translate(${x * 2.61}px,${y * 2.61}px)}73%{transform:translate(${-x * 0.67}px,${-y * 0.67}px)}`,
    );
  move(1, "19%{transform:scale(.64)}48%{transform:scale(1.09)}65%{transform:scale(.94)}");
}
{
  const { carry, ink } = score("location-arrow", 2090);
  carry(
    "17%{transform:translate(-1.31px,1.31px) scale(.71) rotate(-37deg)}38%{transform:translate(-2.6px,2.6px) scale(.68)}62%{transform:translate(2.26px,-2.26px) scale(.84)}82%{transform:translate(-.53px,.53px) scale(.93)}",
    12,
    12,
  );
  ink(
    "M4.21 19.79L8.64 15.36",
    "42%{opacity:0;transform:scale(.1)}61%{opacity:1;transform:none}81%{opacity:0;transform:scale(.16)}",
    4.21,
    19.79,
    1.81,
  );
}
{
  const { move } = score("lock-keyhole", 2050);
  move(
    [1, 2],
    "15%{transform:rotate(-9deg)}32%,64%{transform:rotate(90deg)}78%{transform:rotate(-8deg)}",
    12,
    15.6,
  );
  move(
    3,
    '0%,21%,87%,100%{d:path("M8 9V6A4 4 0 0 1 16 6V9")}41%,58%{d:path("M8 9V5.58A4 4 0 0 1 16 5.58V5.58")}71%{d:path("M8 9V6.51A4 4 0 0 1 16 6.51V9")}',
  );
}
