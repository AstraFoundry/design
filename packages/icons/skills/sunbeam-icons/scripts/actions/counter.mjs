import { score } from "./score.mjs";

{
  const { move, ink } = score("chef-hat", 1720);
  // The band stays put while steam inflates the pleats.
  move(
    2,
    "17%{transform:scale(1.027,.65)}42%{transform:scale(.94,1.105)}59%{transform:scale(1,.87)}77%{transform:scale(1,1.04)}",
    12,
    16,
  );
  for (const i of [-1, 1])
    ink(
      `M${12 + i * 2.6} 15q${i * 0.64} -2 ${i * 0.44} -4`,
      "14%{opacity:0;transform:scaleY(.05)}44%,60%{opacity:.64;transform:none}88%{opacity:0;transform:scaleY(.05)}",
      12,
      16,
      1.6,
    );
}
{
  const { move, carry } = score("cherry", 1860);
  carry("14%,39%{transform:scale(.87)}58%{transform:scale(.94)}", 12, 10);
  // Fruit centers track their stems throughout the oscillation.
  move(
    [1, 3, 4],
    "14%{transform:rotate(7deg)}38%{transform:rotate(-10deg)}58%{transform:rotate(5deg)}74%{transform:rotate(-3deg)}88%{transform:rotate(1deg)}",
    13.3,
    2.6,
  );
  move(
    2,
    "19%{transform:rotate(-6deg)}42%{transform:rotate(23deg)}63%{transform:rotate(-7deg)}81%{transform:rotate(7deg)}",
    13.3,
    2.6,
  );
}
{
  const { move, ink } = score("chess-pawn", 1670);
  // A diagonal capture and a shorter hop back. The contact shadow stays on the square.
  move(
    [1, 2],
    "11%{transform:translateX(-2px) scaleY(.88)}32%{transform:translateY(-3.6px) scale(.86,.84)}47%{transform:translateX(3.3px) scale(1.05,.92)}59%{transform:translateX(3.3px)}76%{transform:translate(1px,-2.8px) scale(.93,.89)}89%{transform:scale(1.03,.94)}",
    12,
    22,
  );
  ink(
    "M7 22H17",
    "16%,51%,62%,88%{opacity:0;transform:none}32%,76%{opacity:.45;transform:scaleX(.57)}",
    12,
    22,
    1.7,
  );
}
{
  const { move, dot } = score("chocolate-bar", 1760);
  // Extend the bite in the top corner in two steps. Keep the wrapper and grid in place.
  const bite = (x, y) =>
    `d:path("M12 2V12M17 12V${y}Q${x} ${y} ${x} 2H9A2 2 0 0 0 7 4V12M5 14A2 2 0 0 1 7 12H17A2 2 0 0 1 19 14V16Q19 17 18 17Q17.5 17 17 16.75L15.9 16.2Q15 15.8 14.1 16.2L12.9 16.8Q12 17.2 11.1 16.8L9.9 16.2Q9 15.8 8.1 16.2L7 16.75Q5 17.5 5 16Z")`;
  move(
    1,
    `0%,14%,89%,100%{${bite(15, 4)}}22%,42%{${bite(14.5, 5.2)}}49%,72%{${bite(13.4, 6.5)}}`,
  );
  for (const [x, y, t] of [
    [16, 3, 15],
    [15, 4, 42],
    [16, 5, 46],
  ])
    dot(
      x,
      y,
      0.81,
      `${t}%{transform:none;opacity:0}${t + 9}%{opacity:1;transform:translate(3px,-1px)}${t + 29}%{opacity:0;transform:translate(${x === 15 ? 7 : 4}px,${x === 15 ? 5 : 7}px) scale(.42)}`,
    );
}
for (const [dir, axis, sign] of [
  ["left", "X", -1],
  ["up", "Y", -1],
  ["right", "X", 1],
  ["down", "Y", 1],
]) {
  const offset = (d, k = 1) =>
    `transform:translate${axis}(${sign * d}px) scale${axis}(${k})`;
  if (sign < 0) {
    const { move } = score("chevron-" + dir, 1350);
    move(
      1,
      `18%{${offset(-2.5, 0.79)}}39%{${offset(4.9, 1.23)}}58%{${offset(-0.72, 0.9)}}74%{${offset(1.48, 1.04)}}`,
    );
  }
  const { move } = score("chevrons-" + dir, 1530);
  // Leading tip pulls the tail along; the two tips never change order.
  move(
    2,
    `14%{${offset(-0.78, 0.93)}}33%{${offset(3, 1.11)}}54%{${offset(1.25, 0.86)}}69%{${offset(2.35)}}`,
  );
  move(
    1,
    `19%{${offset(-2.5, 0.85)}}45%{${offset(3.1, 1.1)}}63%{${offset(-1.38, 0.96)}}79%{${offset(1.03)}}`,
  );
  if (axis === "X") {
    const { move } = score(sign < 0 ? "chevron-first" : "chevron-last", 1400);
    move(
      2,
      `15%{${offset(-2.07, 0.8)}}36%{${offset(4)}}45%{${offset(4.3, 0.74)}}67%{${offset(-1.5, 1.06)}}82%{${offset(0.66)}}`,
    );
    move(
      1,
      `36%{transform:none}45%{${offset(1.6)} scaleY(1.21)}61%{${offset(-0.5)} scaleY(.91)}78%{transform:none}`,
    );
  }
}
{
  const { move } = score("circuit-board", 1810);
  for (const [i, t, sign] of [
    [1, 0, -1],
    [2, 23, 1],
  ]) {
    move(
      i,
      `0%,100%{stroke-dasharray:1.25 1.25;stroke-dashoffset:0}${t + 14}%{opacity:0;stroke-dashoffset:${sign * 1.2}}${t + 46}%{opacity:1;stroke-dashoffset:0}`,
    );
    move(
      i + 2,
      `${t + 9}%,${t + 31}%{transform:scale(.44);opacity:.24}${t + 46}%{transform:scale(1.32);opacity:1}${t + 64}%{transform:none}`,
    );
  }
}
{
  const { move, mask, carry } = score("clapperboard", 1680);
  carry(
    "29%,39%{transform:translateY(2.3px) scale(.91)}53%{transform:translateY(1px)}68%{transform:none}",
    12,
    12,
  );
  move(
    [1, 3],
    "7%{transform:none}29%,39%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.64,0,.89,.44)}53%{transform:none}61%{transform:rotate(-4.8deg)}69%{transform:none}",
    3.8,
    8,
  );
  mask("clapper", 3);
}
{
  const { move, dot } = score("claw-machine", 2100);
  const claw = (x, h, w, gap) =>
    `d:path("M${x} 2V${h}L${x - w} ${h + 1.65}L${x - gap} ${h + 3.4}M${x} ${h}L${x + w} ${h + 1.65}L${x + gap} ${h + 3.4}")`;
  move(
    2,
    `0%,100%{${claw(8, 5, 2, 1)}}15%{${claw(9.2, 4, 2.21, 2.44)}}32%{${claw(9.2, 6.65, 2.21, 2.44)}}43%{${claw(9.2, 6.65, 1.86, 0.73)}}59%{${claw(9.2, 3.8, 1.86, 0.73)}}71%{${claw(6.8, 3.8, 1.86, 0.73)}}79%{${claw(6.8, 3.8, 2, 2.54)}}`,
  );
  dot(
    9.2,
    9.37,
    1.02,
    "0%{opacity:0;transform:scale(.25)}15%,43%{opacity:1;transform:none}59%{transform:translateY(-2.85px)}71%,75%{transform:translate(-2.4px,-2.85px)}86%{opacity:1;transform:translate(-2.4px,0)}96%{opacity:0;transform:translate(-2.4px,0) scale(.2)}",
  );
}
