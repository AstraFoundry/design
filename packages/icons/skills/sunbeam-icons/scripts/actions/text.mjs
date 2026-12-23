import { score, trace } from "./score.mjs";

{
  const { move, ink } = score("text-cursor", 2210);
  move(
    1,
    "13%{transform:translateX(-4.7px) scale(.71)}28%,37%{transform:translateX(-.84px) scale(.71)}49%,63%{transform:translateX(4.7px) scale(.71)}61%{opacity:1}72%{opacity:.52}83%{opacity:1}",
  );
  for (const i of [0, 1]) {
    const t = 23 + 22 * i;
    ink(
      `M${4 + i * 5} 9v6`,
      `${t}%{opacity:0;transform:scaleY(.1)}${t + 6}%,66%{opacity:1;transform:none}77%{opacity:0}`,
      4 + i * 5,
      12,
      1.9,
    );
  }
}
{
  const { move, mask } = score("text-cursor-input", 2190);
  move(
    1,
    "11%{transform:translateX(-2px)}26%,32%{transform:translateX(2px)}48%,56%{transform:translateX(5px)}67%,76%{transform:translateX(8px)}91%{transform:translateX(-.4px)}",
  );
  mask("beam", 1);
}
{
  const { move } = score("text-initial", 2380, { separateStrokes: true });
  move(
    [4, 5],
    "17%{transform:translateY(1.5px) scale(.84)}34%{transform:scale(1.14)}54%{transform:none}",
    7,
    7.5,
  );
  trace(move, 1, 34, 14);
  trace(move, 2, 50, 14);
  trace(move, 3, 65, 24);
}
{
  const { move } = score("text-quote", 2080);
  trace(move, 1, 22, 20);
  move(2, "17%{transform:scaleX(.67)}33%{transform:none}", 3, 3);
  trace(move, 3, 42, 20);
  trace(move, 4, 64, 19);
}
{
  const { move } = score("text-search", 2580);
  move(
    [2, 3],
    "12%{transform:translate(1px,-2px) rotate(-41deg) scale(.91)}35%{transform:translate(-6px,-8px) rotate(39deg) scale(.67)}49%{transform:translate(1px,-7px) rotate(-23deg) scale(.77)}68%{transform:translate(-3px,0) rotate(43deg) scale(.91)}81%{transform:translate(1px,-1px) rotate(-28deg) scale(.97)}",
    16,
    16,
  );
  move(
    1,
    "21%{transform:scaleX(.96)}35%,59%{transform:scaleX(.52)}79%{transform:none}",
    3,
    12,
  );
}
{
  const { move } = score("text-select", 2230);
  for (let i = 0; i < 8; i++) {
    const t = 4 + i * 8;
    move(
      i + 3,
      `${t}%{transform:none}${t + 8}%{transform:scale(.76);opacity:.23}${t + 20}%{transform:scale(1.05);opacity:1}${t + 30}%{transform:none}`,
      12,
      12,
    );
  }
  trace(move, 1, 29, 23);
  trace(move, 2, 57, 18);
}
{
  const { move } = score("text-size", 2110);
  move(
    1,
    "19%{transform:scale(.75)}43%,59%{transform:translate(1px,0) scale(1.45,1.77)}82%{transform:scale(.91)}",
    6,
    21,
  );
  move(
    2,
    "19%{transform:scale(1.04)}43%,59%{transform:translate(1px,0) scale(.63,.57)}82%{transform:scale(1.03)}",
    16,
    21,
  );
}
{
  const { move } = score("text-split", 2170, { separateStrokes: true });
  move(
    [1, 2],
    "19%{transform:translateY(.68px)}42%,61%{transform:translateY(-1.52px)}84%{transform:translateY(.3px)}",
  );
  move(
    [3, 4],
    "19%{transform:translateY(-.68px)}42%,61%{transform:translateY(1.52px)}84%{transform:translateY(-.3px)}",
  );
  move(
    [5, 6],
    "24%{transform:rotate(-16deg) scale(.57)}47%,57%{transform:translateX(-2.63px) rotate(90deg) scale(1.34)}81%{transform:rotate(180deg)}100%{transform:rotate(180deg)}",
    12.5,
    8,
  );
}
for (const up of [true, false]) {
  const { carry, ink } = score(up ? "thumbs-up" : "thumbs-down", 2090);
  const s = up ? 1 : -1;
  carry(
    `18%{transform:translateY(${2.32 * s}px) rotate(${11 * s}deg) scale(.77)}41%{transform:translateY(${-1.98 * s}px) rotate(${-13 * s}deg) scale(.73)}59%{transform:translateY(${-0.84 * s}px) rotate(${-6 * s}deg) scale(.82)}78%{transform:rotate(${4 * s}deg) scale(.91)}`,
    12,
    12,
  );
  ink(
    up ? "M18 5L20 3M19 8H22" : "M18 19L20 21M19 16H22",
    "28%{opacity:0;transform:scale(.18)}44%{opacity:1;transform:none}62%{opacity:0;transform:scale(1.2)}",
    19,
    up ? 6 : 18,
    1.55,
  );
}
{
  const { move, ink } = score("ticket", 2140, { separateStrokes: true });
  for (let i = 1; i <= 3; i++) {
    const t = 8 + i * 14;
    move(
      i,
      `${t}%{transform:none}${t + 10}%{transform:scaleY(.35)}${t + 24}%{transform:none}`,
    );
  }
  ink(
    "M12 8.5V15.5",
    "14%{opacity:0;transform:translateX(-5px)}23%{opacity:1;transform:translateX(-4px)}54%,66%{opacity:1;transform:translateX(.15px)}79%{opacity:0;transform:translateX(-4px)}",
    undefined,
    undefined,
    1.66,
  );
}
{
  const { move, mask } = score("tickets", 2460);
  move(
    1,
    "21%{transform:rotate(7deg) scale(.86);opacity:1}36%,70%{opacity:0}44%,57%{transform:translate(-2px,3.5px) scale(.88)}78%{transform:translateY(.62px) rotate(14deg) scale(.84);opacity:1}",
    14,
    8.5,
  );
  move(
    2,
    "21%{transform:rotate(-8deg) scale(.87)}44%,57%{transform:translate(2px,-3.5px)}78%{transform:translateY(-.93px) rotate(-14deg) scale(.88)}",
    10,
    15.5,
  );
  mask("front", 2);
}
{
  const { move } = score("timeline", 2360, { separateStrokes: true });
  for (let i = 0; i < 3; i++) {
    const t = 18 + i * 23;
    trace(move, i + 1, t + 4, 20);
    move(
      i + 5,
      `${t - 9}%{transform:scale(.64)}${t + 1}%{transform:scale(1.39)}${t + 14}%{transform:none}`,
    );
  }
}
{
  const { move } = score("timer", 2240);
  move(
    3,
    "13%{transform:translateY(2.32px)}24%{transform:none}76%{transform:none}82%{transform:rotate(-14deg)}87%{transform:rotate(13deg)}",
    12,
    3,
  );
  move(
    1,
    "11%{transform:rotate(-23deg)}46%{transform:rotate(212deg)}72%{transform:rotate(405deg)}86%{transform:rotate(405deg)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
}
{
  const { move } = score("timer-reset", 2370);
  move(
    1,
    "19%{transform:rotate(122deg)}31%{transform:rotate(131deg)}68%{transform:rotate(-376deg)}81%{transform:rotate(-354deg)}100%{transform:rotate(-360deg)}",
    12,
    14,
  );
  move(
    [3, 4],
    "24%{transform:none}42%{transform:rotate(-81deg) scale(.83)}72%{transform:rotate(-361deg) scale(.9)}100%{transform:rotate(-360deg)}",
    12,
    14,
  );
  move(2, "18%{transform:none}29%{transform:scaleY(.54)}42%{transform:none}", 12, 6);
}
