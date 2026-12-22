import { score, trace } from "./score.mjs";

{
  const { move } = score("message-dots", 2360);
  move(
    4,
    "16%{transform:translateY(.23px) scale(1.05,.96)}36%{transform:translateY(-.7px) scale(.92,1.04)}59%{transform:rotate(-5deg) scale(1.04,.95)}75%{transform:rotate(3deg)}",
    12,
    12,
  );
  for (const [j, i] of [2, 1, 3].entries()) {
    const t = 5 + j * 8;
    move(
      i,
      `${t}%{transform:translateY(.76px) scale(.8)}${t + 12}%{transform:translateY(-2.39px) scale(1.24)}${t + 24}%{transform:translateY(1.7px) scale(1.1,.78)}${t + 38}%{transform:translateY(-1.82px) scale(1.2)}${t + 51}%{transform:translateY(.8px)}${t + 65}%{transform:none}`,
    );
  }
}
// Both parts leave together, then return from the opposite edge.
for (const s of [1, -1]) {
  const { move } = score("message-" + (s === 1 ? "forward" : "reply"), 2330);
  move(
    1,
    `17%{transform:translateX(${-s * 0.43}px) scaleX(.93)}35%{transform:translateX(${s * 1.44}px) scale(.94,.87)}54%{transform:translateX(${-s * 0.75}px) scaleX(1.04)}71%{transform:translateX(${s * 0.46}px)}`,
    12,
    12,
  );
  move(
    [2, 3],
    `15%{transform:translateX(${-s * 1.64}px) scale(.78,1.08);opacity:1}31%{transform:translateX(${s * 2.43}px) scale(1,.85);opacity:1}39%{transform:translateX(${s * 4.7}px) scale(.54);opacity:0}43%{transform:translateX(${-s * 4.6}px) scale(.47);opacity:0}59%{transform:translateX(${s * 0.94}px) scale(1.18,1.06);opacity:1}76%{transform:translateX(${-s * 0.55}px) scale(.94)}`,
    12,
    11,
  );
}
{
  const { move, ink } = score("message-language", 2560);
  move(
    1,
    "16%{transform:translateY(-.56px) scale(1.11,1.07)}39%{transform:rotate(-7deg) scale(.94,1.04)}62%{transform:rotate(5deg) scale(1.15,1.03)}79%{transform:rotate(-3deg)}",
    12,
    12,
  );
  ink(
    "M10 14v-4a2 2 0 1 1 4 0v4M14 12h-4",
    "0%{opacity:0}13%,67%{opacity:.36}85%{opacity:0}",
    12,
    12,
    2.0833,
  );
  trace(move, 2, 17, 35);
  trace(move, 3, 55, 17, true);
}
{
  const { move, carry } = score("message-report", 2210);
  carry(
    "14%{transform:translateY(1px) scale(1.05,.78)}28%{transform:translateY(-1px) rotate(-7deg) scale(.9,1.03)}41%{transform:rotate(6deg)}53%{transform:rotate(-4deg)}67%{transform:rotate(2deg)}",
    12,
    12,
  );
  move(
    2,
    "14%{transform:translateY(.49px) scaleY(.59)}29%{transform:translateY(-.31px) scaleY(1.18)}45%{transform:translateY(.14px) scaleY(.81)}58%{transform:scaleY(1.16)}",
    12,
    11,
  );
  move(
    3,
    "19%{transform:translateY(.83px) scale(.68)}38%{transform:translateY(.19px) scale(1.16)}54%{transform:translateY(.9px)}71%{transform:scale(1.18)}",
  );
}
{
  const { move, dot } = score("message-sparkle", 2600);
  move(
    3,
    "19%{transform:translate(-.71px,-.75px) scale(.93)}42%{transform:translate(-.61px,-1.24px) scale(.95,.94)}66%{transform:translateY(-.54px) scale(.96)}",
    12,
    12,
  );
  move(
    4,
    "16%{transform:scale(.61)}37%{transform:translate(-.69px,-.97px) rotate(-79deg) scale(1.07)}57%{transform:translate(-.55px,-1px) rotate(-138deg) scale(.69)}79%{transform:translate(-.42px,-.47px) rotate(-188deg) scale(1.06)}100%{transform:rotate(-180deg)}",
  );
  for (const i of [1, 2]) {
    const t = i * 12;
    move(
      i,
      `${t}%{transform:translateY(-.88px) scaleX(.32)}${t + 22}%{transform:translateY(-1.55px) scaleX(.75)}${t + 38}%{transform:translateY(-.66px) scaleX(.94)}${t + 54}%{transform:scaleX(.81)}`,
      8,
      i === 1 ? 9 : 13,
    );
  }
  dot(
    22,
    14.21,
    0.78,
    "24%{opacity:0}38%{opacity:1}57%{opacity:0;transform:translateY(-1.54px)}",
  );
  dot(
    13.73,
    21.52,
    0.76,
    "30%{opacity:0}45%{opacity:1}61%{opacity:0;transform:translateX(-1.57px)}",
  );
}
