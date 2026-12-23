import { score } from "./score.mjs";

{
  const { move } = score("carabiner", 1460);
  // Pivot the gate from its lower rivet. The top end frees the latch first.
  const gate = (x, y) => `d:path("M3.5 7L6 8.5M${x} ${y}L4.5 10")`;
  move(
    2,
    `0%,100%{${gate(7, 5.5)}}15%{${gate(6.57, 5.26)}}38%,55%{${gate(9.62, 9.4)}}72%{${gate(6.8, 5.4)}}84%{${gate(7.6, 5.84)}}`,
  );
}
{
  const { move } = score("carrot", 1560);
  move(
    1,
    "17%{transform:rotate(-16deg) scale(.71)}34%{transform:rotate(8deg) scale(1.02)}52%{transform:rotate(-8deg) scale(.94)}78%{transform:rotate(4deg)}",
    14.94,
    9.05,
  );
  move(2, "17%,33%{transform:scale(.14);opacity:0}59%{transform:scale(1.01)}", 11, 13);
  move(3, "11%,21%{transform:scale(.14);opacity:0}44%{transform:scale(1.01)}", 8, 16);
}
{
  const { move } = score("cars", 1590);
  // Move the outline of the second car without dragging the front lights.
  const rear = (x, y) =>
    `d:path("M${x - 7} ${y}H${x - 3}Q${x} ${y} ${x} ${y + 3}V10M4.5 10H5M9 10H9.5")`;
  move(
    3,
    `0%,100%{${rear(14, 2)}}24%,44%{${rear(13.03, 3.09)}}73%{${rear(14.49, 1.38)}}`,
  );
  move(2, "24%,44%{transform:scaleY(.64)}66%{transform:scaleY(1.18)}", 7, 6);
}
// Turn each glyph edge-on before revealing its counterpart. Never crossfade
// two outlines or double the ink at the joins of the letters.
const ab = [
  "M3 15A3.5 3.5 0 1 1 10 15A3.5 3.5 0 1 1 3 15ZM10 11.5L10 18.5",
  "M14 15A3.5 3.5 0 1 1 21 15A3.5 3.5 0 1 1 14 15ZM14 3L14 18.5",
];
const capitals = [
  "M3 21L6.625 3L10.25 21M5.618 16L7.632 16",
  "M14 11H16A4 4 0 0 0 16 3H14V21H16A5 5 0 0 0 16 11H14",
];
for (const [name, alternate] of [
  ["case-lower", capitals],
  ["case-upper", ab],
  ["case-sensitive", [ab[0], "M14 19L17.5 3L21 19M16.1 14L18.9 14"]],
]) {
  const { move, ink } = score(name, 1640);
  const mixed = name === "case-sensitive";
  alternate.forEach((d, i) => {
    const t = i * 11,
      x = i ? 17.5 : 6.5;
    move(
      mixed ? 2 - i : i + 1,
      `${t}%{transform:none;opacity:1}${t + 14}%,${t + 60}%{transform:scaleX(0);opacity:0}${t + 74}%{transform:scaleX(1.09);opacity:1}${t + 87}%{transform:none}`,
      x,
      12,
    );
    ink(
      d,
      `${t + 14}%,${t + 60}%{opacity:0;transform:scaleX(0)}${t + 28}%,${t + 46}%{opacity:${mixed && i ? ".58" : 1};transform:scaleX(1)}`,
      x,
      12,
      2,
    );
  });
}
{
  const { ink, move } = score("cassette-player", 1940);
  // Wind tape off the left hub and onto the right.
  move(3, "11%,78%{opacity:.53}");
  for (let i = 0; i < 2; i++) {
    const x = 6.51 + 2.94 * i;
    ink(
      `M${x - 0.99} 8h1.98`,
      `0%{opacity:0;transform:rotate(0deg) scale(${i ? 0.48 : 1.1})}14%,78%{opacity:1}93%{opacity:0;transform:rotate(${i ? 540 : 720}deg) scale(${i ? 1.16 : 0.48})}`,
      x,
      8,
      0.78,
    );
  }
}
{
  const { move } = score("cast", 1670);
  move(1, "11%,51%{transform:scale(1.26)}25%,63%{transform:scale(.65)}");
  for (let i = 0; i < 2; i++) {
    const wave = (t) =>
      `${t}%{opacity:0;transform:scale(.6)}${t + 14}%{opacity:1;transform:scale(1)}${t + 27}%{opacity:0;transform:scale(1.13)}`;
    move(i + 2, wave(5 + i * 11) + wave(44 + i * 11), 2, 20);
  }
}
{
  const { move } = score("castle", 1710);
  move(
    1,
    "16%{transform:scaleY(.21)}43%,61%{transform:scaleY(1.2)}76%{transform:scaleY(.89)}",
    12,
    21,
  );
  move(
    4,
    "18%,46%,72%{transform:scaleX(.42) skewY(-7deg)}32%,59%,84%{transform:scaleX(1.19) skewY(7deg)}",
    12,
    4,
  );
}
{
  const { move, ink } = score("cat", 1830);
  move(1, "17%,51%{transform:translateX(-.68px)}32%,78%{transform:none}");
  move(
    2,
    "14%,48%,74%{transform:none}26%,35%{transform:scaleY(.16)}57%{transform:translateX(-.76px)}",
  );
  ink(
    "M10.48 17.93Q12 19.19 13.52 17.93",
    "15%,69%{opacity:0;transform:scaleX(.13)}33%,51%{opacity:1;transform:scaleX(1)}",
    12,
    18,
    1.21,
  );
}
{
  const { move } = score("cat-tree", 1740);
  const toy = (x, y) =>
    `d:path("M11 8H11.1M${x} ${y}v.5M2 3L${2 + (x - 2) * 0.6} ${3 + (y - 3) * 0.6}")`;
  move(
    3,
    `0%,100%{${toy(2, 8)}}18%{${toy(3.79, 7.67)}}39%{${toy(1.22, 7.94)}}57%{${toy(3.36, 7.81)}}76%{${toy(1.53, 7.98)}}`,
  );
}
{
  const { move, mask, dot } = score("cctv", 2120);
  move(
    [1, 2],
    "21%,29%{transform:rotate(-16deg)}55%,67%{transform:rotate(28deg)}87%{transform:rotate(-3deg)}",
    12,
    10.36,
  );
  mask("body", 2);
  dot(
    18.5,
    18,
    1.26,
    "42%,79%{opacity:0;transform:scale(.16)}56%,66%{opacity:1;transform:scale(1)}",
  );
}
{
  const { ink, dot } = score("cd-player", 1810);
  const spin =
    "0%{opacity:0;transform:rotate(0deg)}14%,71%{opacity:1}96%{opacity:0;transform:rotate(695deg)}";
  ink("M6.2 6Q6.8 5.25 7.73 5.25M9 8Q8.4 8.75 7.47 8.75", spin, 7.6, 7, 0.81);
  dot(7.6, 7, 0.66, "11%,88%{opacity:0}27%,67%{opacity:1}");
}
{
  const { move, ink } = score("ceiling-fan", 2190);
  move(
    2,
    "0%{transform:rotate(0deg);animation-timing-function:cubic-bezier(.45,0,.31,1)}100%{transform:rotate(720deg)}",
    8,
    8,
  );
  ink(
    "M1.9 6Q2.4 4.3 4 3M14.1 10Q13.6 11.7 12 13",
    "18%,83%{opacity:0}34%,64%{opacity:.54;transform:rotate(31deg)}",
    8,
    8,
    0.89,
  );
}
{
  const { move, mask } = score("certificate", 1750);
  move(1, "9%{transform:scaleX(.09)}33%{transform:none}", 6, 7);
  move(2, "14%,26%{transform:scaleX(.11)}45%{transform:none}", 6, 11);
  move(
    [4, 5],
    "23%,42%{transform:translate(1px,-4.67px) scale(.65)}56%{transform:scale(1.12)}67%{transform:scale(.89)}82%{transform:none}",
    15.5,
    16,
  );
  mask("ribbon", 4);
  mask("seal", 5);
}
{
  const { move } = score("chain", 1450);
  // Both jaws separate along the connecting pin. Retract the pin before
  // the jaws open so it cannot poke through either curved end.
  const links = (x, p) =>
    `d:path("M${8 - 2 * p} ${8 + p}L${8 + 2 * p} ${8 - p}M${6.8 - x} ${11 + x}q-3.8 3 -4.8 -1q-.6 -3 4.1 -4q1.9 -.6 2.6 .7M${9.2 + x} ${5 - x}q3.8 -3 4.8 1q.6 3 -4.1 4q-1.9 .6 -2.6 -.7")`;
  move(
    1,
    `0%,100%{${links(0, 1)}}17%{${links(0, 0.14)}}37%,49%{${links(0.84, 0.01)}}66%{${links(-0.27, 0.44)}}78%{${links(0.1, 1.08)}}`,
  );
}
{
  const { move } = score("chair", 1520);
  move(
    1,
    "23%,49%{transform:scaleY(.68)}63%{transform:scaleY(1.11)}82%{transform:scaleY(.95)}",
    12,
    10,
  );
  const bend = (y) => `d:path("M4 15Q12 ${y} 20 15")`;
  move(3, `0%,100%{${bend(15)}}18%,42%{${bend(21)}}59%{${bend(12)}}74%{${bend(16.3)}}`);
}
{
  const { move, dot } = score("chandelier", 2000);
  const drop = (x, y) => `d:path("M8 12L${x} ${y}")`;
  move(
    2,
    `0%,100%{${drop(8, 14)}}15%{${drop(8, 14.48)}}36%{${drop(9.33, 13.43)}}55%{${drop(7, 13.74)}}72%{${drop(8.61, 13.89)}}`,
  );
  for (const [x, y, t] of [
    [5, 3.39, 10],
    [11, 3.39, 16],
    [2, 4.34, 23],
    [14, 4.34, 29],
  ]) {
    dot(
      x,
      y,
      0.72,
      `${t}%,${t + 68}%{opacity:0;transform:scale(.12)}${t + 13}%,${t + 43}%{opacity:1;transform:scale(1.1)}`,
    );
  }
}
{
  const { move } = score("charger", 1630);
  move(
    2,
    "19%,36%{transform:scaleY(.29)}50%{transform:scaleY(1.12)}63%{transform:scaleY(.93)}",
    12,
    8,
  );
  move(
    1,
    "7%,36%{transform:scale(.38);opacity:.19}52%,78%{transform:scale(1.36);opacity:1}64%{transform:scale(.83);opacity:.42}",
    12,
    14.5,
  );
}
