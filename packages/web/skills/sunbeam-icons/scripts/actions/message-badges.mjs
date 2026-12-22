import { score, trace } from "./score.mjs";
import { attachBadges } from "./bindings.mjs";

// A reply passes through a typing beat. The old lines retract
// before the three dots arrive, and the new line writes last.
function reply(key, ms) {
  const a = score("message-2-" + key, ms + 340);
  a.move(
    3,
    "15%{transform:translate(-.41px,.4px) scale(.91)}34%{transform:translate(-1.12px,-1.65px) scale(.94,.89)}51%{transform:translate(-.74px,-1.18px) scale(.96,.89)}68%{transform:translate(-.51px,-.86px) scale(.97)}82%{transform:translateY(-.13px) scale(.98)}",
    11,
    11,
  );
  a.move(
    1,
    "14%,53%{opacity:0;transform:translateY(-1px) scaleX(.14)}68%{opacity:1;transform:translateY(-1px) scaleX(1.14)}78%{transform:scaleX(.85)}",
    8,
    9,
  );
  a.move(
    2,
    "13%,63%{opacity:0;transform:translateY(-1.1px) scaleX(.15)}79%{opacity:1;transform:translateY(-.36px) scaleX(.86)}",
    8,
    13,
  );
  for (let i = 0; i < 3; i++) {
    const t = 16 + 4 * i;
    a.dot(
      7 + 3.78 * i,
      10,
      1.14,
      `${t}%{opacity:0;transform:translateY(.94px)}${t + 8}%{opacity:1;transform:translateY(-1.66px)}${t + 17}%{transform:translateY(.47px)}${t + 22}%{opacity:1;transform:translateY(-.56px)}${t + 27}%{opacity:0;transform:translateY(-1.54px)}`,
    );
  }
  return a;
}
attachBadges(reply);

{
  const { move, ink } = reply("ai", 2640);
  ink(
    "M14 21v-4a2 2 0 1 1 4 0v4M14 19h4M21 15v6",
    "0%{opacity:0}12%,77%{opacity:.36}89%{opacity:0}",
    12,
    12,
    2.0833,
  );
  trace(move, 4, 16, 26);
  trace(move, 5, 44, 13);
  trace(move, 6, 59, 17);
}
{
  const { move } = reply("flame", 2430);
  move(
    4,
    "14%{transform:scale(.91,.7)}32%{transform:skewX(-8deg) scale(.81,1.13)}45%{transform:skewX(7deg) scale(1,.86)}58%{transform:skewX(-6deg) scale(.78,1.1)}74%{transform:scale(1,.93)}",
    18,
    22,
  );
}
{
  const { move } = reply("key", 2610);
  move(
    [4, 5, 6],
    "15%{transform:translate(.75px,-1.12px) scale(.88)}32%{transform:translate(-1.08px,-.32px) rotate(18deg)}47%{transform:translate(-1.08px,-.32px) rotate(18deg) scale(1,.62)}62%{transform:translate(-1.08px,-.32px) rotate(18deg)}79%{transform:translate(.21px,-.61px) rotate(-6deg)}",
    18,
    19,
  );
}
{
  const { move } = reply("plus", 2420);
  move(
    4,
    "16%{transform:scaleX(.39)}35%{transform:scaleX(1.13)}58%{transform:scaleX(.79)}",
  );
  trace(move, 5, 21, 31);
}
for (const key of ["spark", "sparkle"]) {
  const { move } = reply(key, 2570);
  const s = key === "spark" ? 1 : -1;
  move(
    4,
    `13%{transform:rotate(${-s * 18}deg) scale(.61)}33%{transform:translate(-1.27px,-.95px) rotate(${s * 48}deg) scale(1.26)}48%{transform:rotate(${s * 94}deg) scale(.68)}69%{transform:translateY(-.82px) rotate(${s * 144}deg) scale(1.11)}87%,100%{transform:rotate(${s * 180}deg)}`,
  );
}
