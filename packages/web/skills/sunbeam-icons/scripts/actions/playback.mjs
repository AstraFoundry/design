import { score, trace } from "./score.mjs";
import outline from "../data/outline.json" with { type: "json" };

// A changing pitch and a sliding runway distinguish approach from take-off.
for (const [name, flight, ground] of [
  [
    "arrival",
    "16%{transform:translate(-3.99px,-3.31px) rotate(-9deg) scale(.53)}35%{transform:translate(-.64px,1.79px) rotate(5deg) scale(.83)}51%{transform:translate(1.88px,2.92px) rotate(-14deg) scale(.89)}67%{transform:translate(3.1px,2.62px) rotate(-16deg) scale(.73)}82%{transform:translate(.1px,1.14px) rotate(-6deg) scale(.9)}",
    "18%{transform:translateX(4px) scaleX(.45)}45%{transform:translateX(-.46px) scaleX(1.04)}67%{transform:translateX(-4px) scaleX(.58)}",
  ],
  [
    "departure",
    "15%{transform:translate(-3px,2.61px) rotate(14deg) scale(.79)}33%{transform:translate(.35px,1.38px) rotate(4deg) scale(.94)}54%{transform:translate(3.15px,-2.61px) rotate(-16deg) scale(.71)}66%{transform:translate(5.18px,-4px) rotate(-18deg) scale(.49)}82%{transform:translate(.29px,-1.08px) rotate(-4deg) scale(.83)}",
    "18%{transform:translateX(1px) scaleX(.82)}37%{transform:translateX(-1px)}63%{transform:translateX(-5px) scaleX(.36)}",
  ],
  [
    "inflight",
    "16%{transform:translate(-2px,.83px) rotate(4deg) scale(.84)}34%{transform:translate(1.46px,-1.4px) rotate(-8deg) scale(.94)}51%{transform:translate(2px,.73px) rotate(6deg) scale(.82)}69%{transform:translate(-1.16px,-.73px) rotate(-5deg) scale(.93)}",
    "16%{transform:translateX(5px) scaleX(.48)}35%{transform:translateX(-4.51px) scaleX(.54)}46%{transform:translateX(-7px) scaleX(.07);opacity:0}49%{transform:translateX(7px) scaleX(.07);opacity:0}67%{transform:translateX(2px) scaleX(.73);opacity:1}81%{transform:translateX(-3px) scaleX(.71)}",
  ],
]) {
  const { move } = score("plane-" + name, 2840);
  move(1, flight, 12, 11);
  move(2, ground);
}
{
  const { move, ink } = score("plane-tilt", 2770);
  move(
    1,
    "15%{transform:translate(-1.88px,1.56px) rotate(-22deg) scale(.78)}36%{transform:translate(1.21px,-1.3px) rotate(23deg) scale(.93)}58%{transform:translate(4.11px,-4.41px) rotate(-12deg) scale(.51)}74%{transform:translate(1.4px,-1.71px) rotate(-6deg) scale(.81)}",
    12,
    12,
  );
  ink(
    "M3 18l4 -4M6 21l4 -4",
    "34%{opacity:0;transform:translate(-1px,1px) scale(.29)}55%{opacity:.58;transform:translate(1px,-1px) scale(1.25)}71%{opacity:0;transform:translate(-.73px,.73px) scale(.54)}",
    7,
    17,
    1.52,
  );
}
for (const plural of [false, true]) {
  const { move } = score(plural ? "play-bugs" : "play-bug", 2570);
  move(
    [1, 2, 3, 4, 5, 6, 7],
    "15%{transform:translate(.81px,.37px) rotate(-23deg) scale(.77)}31%{transform:translate(-.41px,-1.21px) rotate(16deg) scale(.84)}45%{transform:translate(1.38px,-1.41px) rotate(-13deg) scale(.89)}59%{transform:translate(.41px,-.17px) rotate(21deg) scale(.76)}73%{transform:translate(.11px,.16px) rotate(-8deg) scale(.92)}",
    6,
    18,
  );
  move(
    8,
    "16%{transform:translateX(-.73px) scale(.82)}37%{transform:translate(1px,-1.12px) scale(.94,.91)}49%{transform:translateX(.63px) scale(.76)}66%{transform:translate(.7px,-.34px) scale(1.01)}",
  );
  if (plural)
    move(
      9,
      "17%{transform:translateX(-1.27px) scale(.91)}34%{transform:translateY(-.54px) scale(.86)}52%{transform:translate(-1px,-.48px) scale(.84)}72%{transform:translateX(-.55px) scale(1.05)}",
    );
}
// Deal from the left, then turn the entire card edge-on. The face
// and its faint guide ride on the same surface as both corner pips.
for (const [rank, order] of [
  ["", []],
  ["a", [4, 5]],
  ["j", [4]],
  ["k", [4, 6, 5]],
  ["q", [4, 5]],
]) {
  const name = rank ? "play-card-" + rank : "play-card";
  const { carry, move, ink } = score(name, 2810);
  carry(
    "12%{transform:translate(-1.76px,.91px) rotate(-13deg) scale(.82)}24%{transform:translateY(-.92px) rotate(6deg) scale(.32,.92)}38%{transform:translate(1.13px,-.61px) rotate(9deg) scale(1.05,.93)}57%{transform:rotate(-4deg) scale(.93)}76%{transform:rotate(5deg) scale(1.04,.96)}",
    12,
    12,
    { includeExtras: true },
  );
  if (!rank) {
    move(
      4,
      "17%{transform:scale(.53)}39%{transform:rotate(76deg) scale(1.11)}56%{transform:rotate(109deg) scale(.67)}76%{transform:rotate(193deg) scale(1.01)}100%{transform:rotate(180deg)}",
      12,
      12,
    );
    continue;
  }
  const ds = [...outline[name].matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]);
  ink(
    ds.slice(3).join(""),
    "0%{opacity:0}13%,74%{opacity:.36}89%{opacity:0}",
    12,
    12,
    2.0833,
  );
  const times =
    order.length === 3 ? [26, 44, 52, 76] : order.length === 2 ? [26, 58, 75] : [26, 72];
  for (const [j, i] of order.entries())
    trace(move, i, times[j], times[j + 1] - times[j] - 1);
}
{
  const { move } = score("player-eject", 2360);
  move(
    1,
    "17%{transform:translateY(1.41px) scale(1,.74)}34%{transform:translateY(-2.12px) scale(.84,1.07)}49%{transform:translateY(.94px) scaleY(.87)}66%{transform:translateY(-1.08px) scale(.96)}",
  );
  move(
    2,
    "16%{transform:scale(.78,.61)}37%{transform:translateY(1.52px) scaleX(1.11)}52%{transform:scaleY(.77)}73%{transform:translateY(.63px)}",
  );
}
{
  const { move } = score("player-pause", 2270);
  for (const s of [-1, 1]) {
    const t = s === 1 ? 13 : 3;
    move(
      s === 1 ? 2 : 1,
      `${t}%{transform:none}${t + 14}%{transform:translate(${s * 1.37}px,2px) scaleY(.57)}${t + 29}%{transform:translate(${-s * 0.64}px,-.87px) scaleY(1.12)}${t + 44}%{transform:translateY(1.45px) scaleY(.77)}${t + 61}%{transform:scaleY(1.04)}${t + 73}%{transform:none}`,
    );
  }
}
{
  const { move, ink } = score("player-play", 2410);
  move(
    1,
    "16%{transform:translateX(-2.11px) scale(.84)}36%{transform:translateX(2.41px) scale(1.02,.96)}49%{transform:translateX(1.83px) scale(.81)}67%{transform:translateX(1.94px) scale(1,1.06)}81%{transform:translateX(-.67px) scale(.94)}",
  );
  ink(
    "M4 7v10",
    "22%{opacity:0;transform:translateX(-1.31px) scaleY(.45)}36%{opacity:.58;transform:translateX(1px)}51%{opacity:.26;transform:scaleY(.69)}68%{opacity:.58;transform:translateX(.93px)}79%{opacity:0;transform:scaleY(.46)}",
    4,
    12,
    1.86,
  );
}
{
  const { move, dot } = score("player-record", 2740);
  move(
    1,
    "13%{transform:scale(.86)}32%{transform:scale(1.23)}47%{transform:scale(.96)}61%{transform:scale(1.14)}78%{transform:scale(.92)}",
  );
  dot(
    12,
    12,
    3.94,
    "6%{opacity:0;transform:scale(.23)}22%{opacity:1;transform:scale(1.05)}39%{transform:scale(.74)}56%{transform:scale(1.13)}68%{opacity:1;transform:scale(.67)}82%{opacity:0;transform:scale(.37)}",
  );
}
{
  const { move, ink } = score("player-stop", 2310);
  move(
    1,
    "16%{transform:rotate(-8deg) scale(.89)}35%{transform:rotate(32deg) scale(.62)}52%{transform:rotate(94deg) scale(1.09)}64%{transform:rotate(89deg) scale(.94)}78%,100%{transform:rotate(90deg)}",
  );
  ink(
    "M4 7V4H7M17 4H20V7M20 17V20H17M7 20H4V17",
    "19%{opacity:0;transform:scale(1.21)}33%{opacity:1}46%{opacity:0;transform:scale(1.22)}",
    12,
    12,
    1.76,
  );
}
for (const s of [-1, 1]) {
  const { move } = score("player-skip-" + (s === 1 ? "forward" : "back"), 2250);
  move(
    1,
    `16%{transform:translateX(${-s * 1.47}px) scale(.83)}32%{transform:translateX(${s * 2.48}px) scale(.77,1.05)}46%{transform:translateX(${-s * 0.89}px) scale(.88)}62%{transform:translateX(${s * 1.6}px) scale(.87)}78%{transform:translateX(${-s * 0.52}px)}`,
  );
  move(
    2,
    `17%{transform:scaleY(.71)}35%{transform:translateX(${s * 1.47}px) scaleY(1.16)}51%{transform:scaleY(.87)}67%{transform:translateX(${s * 0.94}px) scaleY(1.06)}`,
  );
  const a = score("player-track-" + (s === 1 ? "next" : "prev"), 2390);
  for (const i of [1, 2]) {
    const t = i === 1 ? 0 : 11;
    a.move(
      i,
      `${t + 12}%{transform:translateX(${-s * 1.21}px) scale(.7,.94)}${t + 25}%{transform:translateX(${s * 1.42}px) scale(.61,.73)}${t + 41}%{transform:translateX(${-s * 0.67}px) scale(.82,1.04)}${t + 59}%{transform:translateX(${s * 0.92}px) scale(.77,.86)}${t + 73}%{transform:none}`,
    );
  }
}
{
  const { move, ink } = score("playlist-add", 2510);
  ink(
    "M19 8h-14M5 12h9M11 16h-6",
    "0%{opacity:0}11%,70%{opacity:.36}85%{opacity:0}",
    12,
    12,
    2.0833,
  );
  for (const i of [1, 2, 3]) trace(move, i, 10 + i * 13, 23, i !== 2);
  move(
    [4, 5],
    "16%{transform:scale(.65) rotate(-12deg)}35%{transform:translateY(-.63px) scale(1.15) rotate(82deg)}51%{transform:scale(.76) rotate(123deg)}71%{transform:scale(1.09) rotate(191deg)}100%{transform:rotate(180deg)}",
    18,
    16,
  );
}
