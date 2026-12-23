import { score } from "./score.mjs";

// Work along the shaft. Hold the head rigid on transfers and use the
// distance to the stop (not the box centre) to measure compression.
for (const [side, x, y] of [
  ["left", -1, 0],
  ["up", 0, -1],
  ["right", 1, 0],
  ["down", 0, 1],
]) {
  const axis = x ? "X" : "Y",
    perpendicular = x ? "Y" : "X";
  const shift = (n) => `translate(${x * n}px,${y * n}px)`;
  const pose = (n, s = 1) => `transform:${shift(n)} scale${axis}(${s})`;
  const point = (a, b) => [12 + a * x - b * y, 12 + a * y + b * x];
  const streak = (u, v, b) => "M" + point(u, b).join(" ") + "L" + point(v, b).join(" ");
  for (const dash of y ? [false, true] : [false]) {
    const { move, ink } = score("arrow-big-" + side + (dash ? "-dash" : ""), 1190);
    move(
      dash ? 2 : 1,
      `17%{${pose(-1.1, 0.74)}}38%{${pose(1.49, 1.06)}}55%{${pose(-0.33, 0.94)}}72%{${pose(0.22, 1.02)}}`,
      ...point(9, 0),
    );
    if (dash)
      move(
        1,
        `19%{transform:scaleX(1.42)}42%{transform:${shift(1.46)} scaleX(.56);opacity:.34}64%{transform:${shift(-0.22)} scaleX(1.14)}`,
        ...point(-9, 0),
      );
    else
      for (const dir of [-1, 1])
        ink(
          streak(-10, -7, dir * 6),
          `12%{opacity:0;transform:${shift(0.42)}}28%{opacity:1}49%{opacity:0;transform:${shift(3.24)}}`,
          12,
          12,
          1.55,
        );
  }
  if (side === "down" || side === "left") {
    const { move, ink } = score("arrow-" + side, 900);
    move(
      1,
      `20%{${pose(-1.7, 0.68)}}46%{${pose(2.48, 1.16)}}66%{${pose(-0.46, 0.93)}}82%{${pose(0.19, 1.02)}}`,
      ...point(7.3, 0),
    );
    ink(
      streak(-9, -5, -3.6) + streak(-7, -2.5, 3.6),
      `15%{opacity:0;transform:${shift(-0.56)}}35%{opacity:.78}57%{opacity:0;transform:${shift(2.56)}}`,
      12,
      12,
      1.48,
    );
  }
  for (const from of [false, true]) {
    const { move } = score(
      "arrow-" + side + (from ? "-from-line" : "-to-line"),
      from ? 1180 : 1260,
    );
    if (from) {
      // Wind against the rail, then release the tail.
      move(
        1,
        `16%{${pose(-1.17, 0.75)}}35%{${pose(1.42, 0.66)}}57%{${pose(0.75, 1.04)}}76%{${pose(-0.28, 0.96)}}`,
        ...point(-5, 0),
      );
      move(
        2,
        `15%{transform:${shift(-0.8)} scale${perpendicular}(.7)}30%{transform:${shift(1.02)} scale${perpendicular}(1.18)}51%{transform:${shift(-0.25)}}`,
        ...point(-9, 0),
      );
    } else {
      // The stop yields under impact, then pushes the tip away.
      move(
        1,
        `15%{${pose(-0.81, 0.87)}}39%{${pose(2.35, 0.71)}}54%{${pose(1.04, 0.82)}}72%{${pose(-0.32, 1.01)}}`,
        ...point(4, 0),
      );
      move(
        2,
        `31%{transform:none}44%{transform:${shift(1.52)} scale${perpendicular}(1.14)}62%{transform:${shift(-0.4)} scale${perpendicular}(.91)}79%{transform:none}`,
        ...point(8, 0),
      );
    }
  }
}
for (const az of ["a-z", "z-a"]) {
  const { move } = score("arrow-down-" + az, 1640);
  // Two lanes let the glyphs pass without touching. The second exchange
  // restores alphabetical (or reverse alphabetical) order on the downbeat.
  move(
    1,
    "18%,62%{transform:translateY(-1px) scaleY(.76)}42%,83%{transform:translateY(1.3px)}",
    6,
    3,
  );
  for (const i of [0, 1]) {
    const at = (x, y, s) =>
      `transform:translate(${x * (i ? 1 : -1)}px,${y * (i ? -1 : 1)}px) scale(${s})`;
    move(
      i + 2,
      `12%{${at(3.4, 0, 0.54)}}26%{${at(3.4, 11, 0.54)}}38%,47%{${at(0, 11, 1)}}59%{${at(3.4, 11, 0.54)}}73%{${at(3.4, 0, 0.54)}}86%{${at(0, 0, 1)}}`,
      17.5,
      6.5 + 11 * i,
    );
  }
}
{
  const { move, ink } = score("arrow-down-to-dot", 1330);
  move(
    1,
    "13%{transform:translateY(-.77px)}36%{transform:translateY(2.71px) scaleY(.7)}55%{transform:translateY(-.37px)}72%{transform:translateY(.26px)}",
    12,
    14.6,
  );
  move(
    2,
    "25%{transform:none}37%{transform:scale(1.35,.7)}54%{transform:scale(.87,1.16)}77%{transform:none}",
  );
  ink(
    "M6 19.8H8M16 19.8H18",
    "32%{opacity:0;transform:scaleX(.6)}45%{opacity:1}70%{opacity:0;transform:scaleX(1.72)}",
    12,
    19.8,
    1.5,
  );
}
{
  const { move, ink } = score("arrow-up-from-dot", 1330);
  move(
    2,
    "12%{transform:scale(1.33,.8)}25%{transform:scale(.77,1.22)}43%{transform:scale(1.15,.87)}56%{transform:none}",
  );
  move(
    1,
    "16%{transform:translateY(1.28px) scaleY(.61)}37%{transform:translateY(-4.54px) scaleY(.78)}58%{transform:translateY(-.77px)}75%{transform:translateY(.38px)}",
    12,
    15.1,
  );
  ink(
    "M9 18L7 16M15 18L17 16",
    "11%{opacity:0;transform:scale(.33)}27%{opacity:1}51%{opacity:0;transform:scale(1.52)}",
    12,
    20,
    1.55,
  );
}
{
  const { move, ink } = score("arrow-up-right", 1120);
  move(
    1,
    "18%{transform:translate(-1.5px,1.5px) scale(.78)}41%{transform:translate(2.31px,-2.31px) scale(1.04)}61%{transform:translate(-.49px,.49px)}82%{transform:translate(.2px,-.2px)}",
    19,
    5,
  );
  ink(
    "M3 14L6 11M10 21L13 18",
    "14%{opacity:0}34%{opacity:1}57%{opacity:0;transform:translate(4px,-4px)}",
    12,
    12,
    1.5,
  );
}
for (const from of [true, false]) {
  const { move } = score("arrows-" + (from ? "from" : "to") + "-axis-horizontal", 1260);
  move(
    1,
    from
      ? "18%{transform:scaleY(.6)}39%{transform:scaleY(1.16)}60%{transform:scaleY(.92)}"
      : "27%{transform:none}44%{transform:scaleY(.66)}66%{transform:scaleY(1.14)}81%{transform:scaleY(.95)}",
    12,
    12,
  );
  for (const sign of [-1, 1]) {
    const at = (n, s) => `transform:translateX(${sign * n}px) scaleX(${s})`;
    move(
      sign === -1 ? 2 : 3,
      from
        ? `17%{${at(-1.12, 0.66)}}42%{${at(1.15, 0.94)}}61%{${at(-0.39, 0.93)}}`
        : `15%{${at(0.6, 0.83)}}39%{${at(-1.58, 0.69)}}61%{${at(0.38, 0.96)}}78%{${at(-0.27, 1)}}`,
      12 + sign * 3.5,
      12,
    );
  }
}
{
  const { move } = score("arrows-up-from-line", 1310);
  for (let i = 0; i < 2; i++) {
    const t = i * 14;
    move(
      i + 1,
      `${t}%{transform:none}${t + 12}%{transform:translateY(1.17px) scaleY(.64)}${t + 29}%{transform:translateY(-4px) scaleY(.8)}${t + 51}%{transform:translateY(.41px) scaleY(.94)}${t + 71}%{transform:none}`,
      6 + i * 12,
      17,
    );
  }
  move(
    3,
    "9%{transform:rotate(-6deg)}26%{transform:rotate(7deg)}43%{transform:rotate(-3deg)}60%{transform:none}",
    12,
    21,
  );
}
