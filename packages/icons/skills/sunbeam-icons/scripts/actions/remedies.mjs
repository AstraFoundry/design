import outline from "../data/outline.json" with { type: "json" };
import { score, pose, trace } from "./score.mjs";
{
  const { move, ink } = score("mcp", 2660);
  const paths = [...outline.mcp.matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]);
  ink(paths.join(""), "0%{opacity:0}7%,81%{opacity:.36}96%{opacity:0}", 12, 12, 2.0833);
  trace(move, 1, 14, 32);
  trace(move, 2, 32, 34);
  trace(move, 3, 51, 30, true);
}
{
  const { carry, ink } = score("meat", 2640);
  carry(
    "17%{transform:translate(.81px,-.73px) rotate(12deg) scale(.87)}36%{transform:translate(.62px,-.87px) rotate(54deg) scale(.78)}51%{transform:translate(.53px,.56px) rotate(43deg) scale(.82)}69%{transform:translate(.26px,-.51px) rotate(-8deg) scale(.88)}83%{transform:rotate(4deg) scale(.94)}",
    12,
    12,
  );
  for (const [x, t] of [
    [7, 14],
    [11, 23],
  ])
    ink(
      `M${x} 7q-1.1 -1.3 0 -2.4t0 -2.1`,
      `${t}%{opacity:0;transform:translateY(2px)}${t + 13}%{opacity:.86;transform:none}${t + 24}%{opacity:0;transform:translateY(-.76px)}`,
      x,
      5,
      1.5,
    );
}
for (const circle of [false, true]) {
  const { move } = score(circle ? "medical-cross-circle" : "medical-cross", 2460);
  move(
    circle ? [2, 3, 4] : 1,
    `13%{transform:scale(.82) rotate(-9deg)}29%{transform:scale(${circle ? 1.32 : 1.12}) rotate(31deg)}42%{transform:scale(.79) rotate(62deg)}56%{transform:scale(${circle ? 1.25 : 1.08}) rotate(94deg)}72%{transform:scale(.91) rotate(126deg)}85%{transform:rotate(117deg)}100%{transform:rotate(120deg)}`,
    12,
    12,
  );
  if (circle)
    move(
      1,
      "15%{transform:scale(.97)}30%{transform:scale(1.11)}44%{transform:scale(.93)}58%{transform:scale(1.09)}",
      12,
      12,
    );
}
{
  const { carry, move } = score("medicine-syrup", 2510);
  carry(
    "14%{transform:translateY(.87px) rotate(-7deg) scale(.91)}27%{transform:translate(1.36px,-.73px) rotate(23deg) scale(.96)}39%{transform:translate(-1.43px,.72px) rotate(-22deg) scale(.91)}51%{transform:translate(1.1px,-.52px) rotate(16deg) scale(.96)}64%{transform:translate(-.83px,.5px) rotate(-11deg)}78%{transform:rotate(5deg)}",
    12,
    12,
  );
  move(
    [2, 3],
    "16%{transform:scale(.83)}34%{transform:rotate(-23deg) scale(1.13)}48%{transform:rotate(17deg)}66%{transform:scale(.84)}",
    12,
    14,
  );
}
{
  const { carry, ink } = score("meeple", 2610);
  carry(
    "15%{transform:translate(-1.03px,1px) rotate(-6deg) scale(.94,.79)}34%{transform:translate(1.47px,-1.89px) rotate(11deg) scale(.82,.89)}49%{transform:translate(1.34px,1.9px) scale(1,.81)}66%{transform:translate(-.54px,-1.08px) rotate(-7deg) scale(.91)}81%{transform:translateY(.78px) scale(1.04,.91)}",
    12,
    12,
  );
  ink(
    "M7 22H17",
    "13%,55%,87%{opacity:0;transform:scaleX(1.16)}34%,67%{opacity:.56;transform:scaleX(.54)}",
    12,
    22,
    1.61,
  );
}
{
  const { move, dot } = score("melon", 2700);
  move(
    1,
    "16%{transform:translate(.57px,-.84px) rotate(17deg) scale(.91)}36%{transform:translate(2.12px,-1.46px) rotate(45deg) scale(.94)}56%{transform:translate(1px,.74px) rotate(57deg) scale(.93)}76%{transform:translate(-.61px,.7px) rotate(-6deg) scale(.91)}",
    10,
    10,
  );
  for (const [i, x] of [9, 12, 15].entries()) {
    const t = 21 + i * 7;
    dot(
      x,
      8.31,
      0.88,
      `${t}%{opacity:0;transform:translateY(2.2px)}${t + 13}%{opacity:1;transform:translate(${i - 1}px,-4px)}${t + 26}%{opacity:0;transform:translate(${(i - 1) * 1.74}px,-1.15px)}`,
    );
  }
}
// The two curved meridians flex together. Their ends stay on the
// boundary and their control polygons stay in the same order.
pose(
  "mesh",
  2680,
  [
    [0, 3.5, 2, 9, 15],
    [16, 1.34, 0.42, 7.7, 13.54],
    [37, -2.43, -3.5, 10.57, 16.22],
    [57, -0.54, 0.44, 8.54, 14.35],
    [76, 3.9, 2.92, 7.63, 15.57],
    [100, 3.5, 2, 9, 15],
  ],
  (a, b, y, z) => {
    const arc = (x, d) => `M${x} 4Q${x + d * 2} 12 ${x} 20`;
    return [`M3 ${y}H21`, `M3 ${z}H21`, arc(8, a), arc(15, b)];
  },
  [1, 2, 3, 4],
);
{
  const { move, carry } = score("message-chatbot", 2750);
  carry(
    "16%{transform:translateY(.87px) scale(1.04,.89)}34%{transform:translateY(-1.13px) rotate(-7deg) scale(.96)}55%{transform:rotate(5deg)}72%{transform:rotate(-3deg)}",
    12,
    12,
  );
  for (const i of [2, 3])
    move(
      i,
      `15%{transform:translateX(-1.21px)}30%{transform:translateX(1.18px)}43%{transform:none}51%{transform:scale(1.48,.29)}62%{transform:none}72%{transform:scale(1.34,${i === 3 ? 0.28 : 1.05})}82%{transform:none}`,
    );
  move(
    4,
    "15%{transform:scale(.61,.43)}32%{transform:scale(.73,.58)}55%{transform:scale(1.24,1.28)}74%{transform:rotate(-8deg) scale(.92,1.13)}",
    12,
    13,
  );
}
