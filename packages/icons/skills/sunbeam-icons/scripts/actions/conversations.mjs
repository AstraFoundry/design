import { family } from "./badges.mjs";
import { score, trace, drawSlash } from "./score.mjs";
import { conversation } from "./dialogue.mjs";

family("message", "search share spark star up user");
conversation(
  "message-square",
  "alert check plus x",
  "M2.33 7.41Q2.33 3.01 6.73 3.01H10.94Q15.34 3.01 15.34 7.41V9.58Q15.34 13.98 10.94 13.98H2.33Z",
);
{
  const { move } = score("message-square-code", 2320);
  trace(move, 1, 21, 23);
  trace(move, 2, 48, 29);
  move(
    3,
    "19%{transform:scale(.86,.91)}44%{transform:scale(1.03,.96)}64%{transform:scale(.98,1.12)}",
    12,
    12,
  );
}
{
  const { move } = score("message-square-heart", 2380);
  move(
    1,
    "13%,47%{transform:scale(.51)}24%,59%{transform:scale(1.18)}33%,70%{transform:scale(.8)}41%,83%{transform:none}",
    12,
    12,
  );
  move(2, "19%,53%{transform:scale(.91,1.07)}31%,67%{transform:scale(1.03,.96)}", 12, 12);
}
{
  const { move } = score("message-square-warning", 2290);
  move(1, "15%,53%{transform:scaleY(.37)}32%,67%{transform:scaleY(1.32)}", 12, 11);
  move(
    2,
    "21%,59%{transform:translateY(-1.07px) scale(.57)}32%,68%{transform:scale(1.27)}",
  );
  move(
    3,
    "16%,55%{transform:rotate(-4deg) scale(.96)}32%,70%{transform:rotate(5deg) scale(.93)}",
    12,
    12,
  );
}
function write(a) {
  for (const [i, w] of [6.26, 3.78].entries()) {
    const t = i * 9;
    a.ink(
      `M6.46 ${9.44 + i * 4.69}h${w}`,
      `${12 + t}%,${69 - t}%{opacity:0;transform:scaleX(.15)}${27 + t}%,${56 - i * 5}%{opacity:1;transform:none}`,
      6.46,
      12,
      1.87,
    );
  }
}
{
  const a = score("message-square-dot", 2400);
  a.move(
    2,
    "17%{transform:scale(.48)}35%{transform:translate(-1.83px,2.37px) scale(.99)}56%{transform:translate(-1.3px,1.91px) scale(.65)}71%{transform:scale(1.2)}",
  );
  write(a);
}
{
  const a = score("message-square-share", 2440);
  a.move(
    2,
    "16%{transform:translate(-1.46px,1.71px) scale(.82)}33%{transform:translate(.74px,-.74px) scale(.88)}48%{transform:translate(1.6px,-1.6px) scale(.21);opacity:0}51%{opacity:0;transform:translate(-2.63px,2.63px) scale(.42)}72%{transform:translate(.46px,-.46px);opacity:1}",
  );
  write(a);
}
{
  const a = score("message-square-lock", 2530);
  a.move(
    3,
    '0%,14%,73%,100%{d:path("M17 16V14A2 2 0 0 1 21 14V16")}31%,56%{d:path("M17 16V13.94A2 2 0 0 1 21 13.94V13.94")}',
  );
  write(a);
}
{
  const a = score("message-square-off", 2450);
  write(a);
  drawSlash(a, 2, 69, 23);
}
// Stagger the two tails. Each incoming message settles before the
// next one arrives, and neither travels through the status corner.
for (const square of [true, false]) {
  const left = square
    ? "M1.48 9.89V8.13Q1.48 6.5 3.11 6.5H5.54Q7.17 6.5 7.17 8.13V10.42Q7.17 12.05 5.54 12.05H1.48Z"
    : "M1.42 9.25Q1.42 6.59 4.33 6.59Q7.24 6.59 7.24 9.25Q7.24 11.91 4.33 11.91L3.74 11.8L1.57 12.32L1.87 10.56Q1.42 10.1 1.42 9.25Z";
  const right = square
    ? "M8.41 3.49Q8.41 1.74 9.94 1.74H12.81Q14.56 1.74 14.56 3.49V7.26H9.94Q8.41 7.26 8.41 5.51Z"
    : "M14.42 4.38Q14.42 1.61 11.35 1.61Q8.28 1.61 8.28 4.38Q8.28 7.15 11.35 7.15L12.28 7.04L14.22 7.61L13.96 5.91Q14.42 5.29 14.42 4.38Z";
  const { move } = family(
    square ? "messages-square" : "messages",
    square
      ? "alert check clock heart lock off plus search sparkle x"
      : "alert check clock heart lock off plus search sparkle star x",
    { drawing: `<path d="${left}"/><path d="${right}"/>` },
  );
  move(
    1,
    "16%,55%{transform:translate(-.06px,.74px) scale(1.02);opacity:1}29%,68%{transform:translate(-.45px,1.29px) scale(.48);opacity:.51}42%,79%{transform:translate(-.11px,.71px) scale(1.03);opacity:1}",
    4.33,
    9.25,
  );
  move(
    2,
    "8%,43%{transform:translate(.28px,.63px) scale(.38);opacity:.27}22%,58%{transform:translate(-.57px,-.16px) scale(1.01);opacity:1}34%,71%{transform:scale(.92);opacity:1}",
    11.35,
    4.38,
  );
}

{
  const { move, ink } = family("mic", "check lock plus", {
    drawing:
      '<rect x="3.19" y="1.62" width="3.39" height="7.12" rx="1.695"/><path d="M1.46 6.76C1.46 12.74 8.31 12.74 8.31 6.76M4.885 11.245V14.24M2.87 14.24H6.9"/>',
  });
  move(
    1,
    "14%,46%{transform:scaleY(.61)}28%,63%{transform:scaleY(1.04)}38%,76%{transform:scaleY(.82)}",
    4.885,
    8.74,
  );
  for (const [i, x] of [11.18, 13.75].entries()) {
    const t = i * 6;
    ink(
      `M${x} 2.46V6.41`,
      `${6 + t}%,${43 + t}%,${77 + t}%{opacity:0;transform:scaleY(.28)}${23 + t}%,${59 + t}%{opacity:1;transform:scaleY(1.22)}`,
      x,
      4.43,
    );
  }
}
{
  const a = score("mic-off", 2540);
  a.move(3, "17%,43%{transform:scaleY(.72)}29%,56%{transform:none}", 12, 14);
  for (const [i, x] of [5.31, 18.69].entries()) {
    const t = i * 4;
    a.ink(
      `M${x} 3.11V7.29`,
      `${12 + t}%,${39 + t}%,${61 + t}%{opacity:0;transform:scaleY(.16)}${25 + t}%,${52 + t}%{opacity:1;transform:none}`,
      x,
      5.21,
      1.89,
    );
  }
  drawSlash(a, 6, 66, 25);
}
