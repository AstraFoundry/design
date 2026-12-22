import { score } from "./score.mjs";
import line from "../data/line.json" with { type: "json" };

// Clip each streak to its own lane. The visible endpoints trace the line in
// the source drawing, including its angle, through entry, fall and exit.
function shower(move, name, first, count, cycles, lag) {
  const paths = [
    ...line[name]
      .split("</defs>")
      .at(-1)
      .matchAll(/<path d="([^"]+)"/g),
  ];
  for (let j = 0; j < count; j++) {
    const d = paths[first - 1 + j][1];
    const [, x, y, u, v] = d.match(/^M([.\d]+) ([.\d]+)L([.\d]+) ([.\d]+)$/).map(Number);
    const at = (t) => `${+(x + (u - x) * t).toFixed(3)} ${+(y + (v - y) * t).toFixed(3)}`;
    const frame = (t, a, b, alpha) =>
      `${+t.toFixed(2)}%{d:path("M${at(a)}L${at(b)}");opacity:${alpha}}`;
    const start = lag * j,
      period = (98 - lag * (count - 1)) / cycles;
    let keys = frame(start, 0, 1, 1);
    for (let k = 0; k < cycles; k++) {
      const t = start + period * k;
      keys +=
        frame(t + period * 0.24, 0.94, 1, 0) +
        frame(t + period * 0.28, -0.35, -0.33, 0) +
        frame(t + period * 0.48, -0.28, 0.22, 1) +
        frame(t + period, 0, 1, 1);
    }
    move(first + j, keys);
  }
}
for (const [type, cycles, lag, n] of [
  ["drizzle", 2, 12, 3],
  ["rain", 3, 9, 3],
  ["rain-heavy", 4, 5, 4],
  ["rain-wind", 3, 8, 3],
]) {
  const name = "cloud-" + type;
  const { move } = score(name, type === "drizzle" ? 2120 : 1820);
  shower(move, name, 1, n, cycles, lag);
  if (type === "rain-wind")
    move(
      4,
      "17%{transform:translateX(1.56px)}43%{transform:translateX(-2.46px) skewX(-9deg)}62%{transform:translateX(-.69px)}76%{transform:translateX(-1.64px)}",
      12,
      7,
    );
  else
    move(
      n + 1,
      `24%{transform:translateX(${n === 4 ? 1.72 : 0.88}px)}68%{transform:translateX(-1.33px)}`,
    );
}
for (const rain of [false, true]) {
  const name = rain ? "cloud-lightning-rain" : "cloud-lightning";
  const { move, mask } = score(name, 1860);
  // The cutout in the cloud opens only at the leading edge of the bolt.
  move(
    1,
    "0%,100%{stroke-dasharray:1.2 1.2;stroke-dashoffset:0}17%,28%{stroke-dashoffset:1.18;opacity:0}30%{opacity:1}41%{stroke-dashoffset:0}53%{stroke-dashoffset:.42}61%{stroke-dashoffset:0}73%{stroke-dashoffset:.2}81%{stroke-dashoffset:0}",
  );
  mask("bolt", 1);
  if (rain) shower(move, name, 2, 2, 3, 8);
}
for (const sun of [true, false])
  for (const wet of [true, false]) {
    const name = "cloud-" + (sun ? "sun" : "moon") + (wet ? "-rain" : "");
    const { move, mask } = score(name, 2070);
    const i = sun ? 3 : 2;
    if (wet) shower(move, name, i + 1, 3, 2, 10);
    else {
      move(
        i,
        "19%{transform:translateX(-.84px)}49%{transform:translate(2.7px,-.44px)}69%{transform:translate(2px,-.33px)}86%{transform:translateX(-.45px)}",
      );
      mask("cloud", i);
    }
    if (sun) {
      move(
        2,
        "19%{transform:rotate(-9deg) scale(.86)}47%{transform:rotate(25deg) scale(1.05)}67%{transform:rotate(8deg) scale(.89)}84%{transform:rotate(14deg)}",
        wet ? 15.5 : 14.9,
        wet ? 8.5 : 9.1,
      );
      move(
        1,
        "18%{transform:scale(.78)}46%{transform:scale(1.18)}69%{transform:scale(.89)}",
        wet ? 15.5 : 14.9,
        wet ? 8.5 : 9.1,
      );
    } else
      move(
        1,
        "21%{transform:translate(-.48px,.3px) rotate(11deg)}54%{transform:translate(-.38px,.36px) rotate(-14deg)}74%{transform:rotate(5deg)}",
        wet ? 17 : 16,
        wet ? 7 : 8,
      );
  }
{
  const { move, mask } = score("clouds", 2160);
  move(
    1,
    "34%{transform:translate(-2.16px,-.38px)}61%{transform:translate(-1.24px,.16px)}85%{transform:translate(.56px,0)}",
  );
  move(
    2,
    "11%{transform:translateX(-.66px)}48%{transform:translate(2.56px,-.2px)}84%{transform:translateX(-.35px)}",
  );
  mask("front", 2);
}
{
  const { move, ink } = score("cloud", 1830);
  const bank = (r, y, s) =>
    `d:path("M17 19H9.25A${r} ${r} 0 1 1 15.958 ${y}H17A${s} ${s} 0 0 1 17 19Z")`;
  move(
    1,
    `0%,100%{${bank(7.25, 9, 5)}}23%{${bank(6, 11, 4)}}54%{${bank(7.65, 8.66, 5.17)}}76%{${bank(6.68, 9.56, 4.72)}}`,
  );
  for (const i of [0, 1])
    ink(
      i ? "M8 22H14" : "M12 22H18",
      i
        ? "9%,62%{opacity:0;transform:translateX(6px)}28%{opacity:.65;transform:none}45%{opacity:0;transform:translateX(-5px)}"
        : "45%{opacity:0;transform:translateX(2px)}66%{opacity:.52;transform:none}82%{opacity:0;transform:translateX(-6px)}",
      12,
      12,
      1.58,
    );
}
for (const up of [false, true]) {
  const { move } = score(up ? "cloud-upload" : "cloud-download", 1640);

  move(
    1,
    up
      ? "14%{transform:translateY(1.54px)}35%{transform:translateY(-6.1px) scale(.77)}50%{transform:translateY(-3.5px) scale(.91)}66%{transform:translateY(-5.33px) scale(.84)}84%{transform:translateY(.92px)}"
      : "13%{transform:translateY(-4.23px) scale(.81)}33%{transform:translateY(2.3px)}52%{transform:translateY(-3.7px) scale(.85)}71%{transform:translateY(1.67px)}86%{transform:translateY(-.74px)}",
    12,
    17,
  );
  move(
    2,
    up
      ? "32%{transform:none}48%{transform:translateY(-1.31px)}67%{transform:translateY(.74px)}"
      : "19%{transform:translateY(-1.08px)}36%{transform:translateY(.96px)}59%{transform:translateY(-.56px)}",
  );
}
{
  const { move } = score("cloud-fog", 2150);
  for (let i = 0; i < 2; i++) {
    const dir = i ? -1 : 1;
    move(
      i + 1,
      `${i * 11 + 16}%{transform:translateX(${-dir * 2}px) scaleX(.72)}${i * 9 + 42}%{transform:translateX(${dir * 5.3}px) scaleX(1.14)}${i * 5 + 72}%{transform:translateX(${dir * 1.25}px) scaleX(.62)}`,
    );
  }
  move(3, "46%{transform:translateY(2px) scaleY(.88)}74%{transform:translateY(.55px)}");
}
{
  const { move } = score("cloud-hail", 1670);
  for (let i = 0; i < 2; i++) {
    const t = i * 16;
    move(
      i + 1,
      `${t}%{transform:none}${t + 13}%{transform:translateY(-3.41px) scale(.46);animation-timing-function:ease-in}${t + 29}%{transform:translateY(1px) scale(1.14,.8);animation-timing-function:ease-out}${t + 39}%{transform:translateY(-2.75px) scale(.87);animation-timing-function:ease-in}${t + 52}%{transform:translateY(.81px) scale(1.09,.86)}${t + 62}%{transform:translateY(-.84px)}${t + 78}%{transform:none}`,
    );
  }
}
for (const sleet of [true, false]) {
  const { move } = score(sleet ? "cloud-sleet" : "cloud-snow", 2170);
  if (sleet) {
    shower(move, "cloud-sleet", 1, 1, 3, 0);
    shower(move, "cloud-sleet", 3, 1, 2, 0);
  }
  for (const i of sleet ? [2] : [1, 2, 3]) {
    const t = sleet ? 8 : (i - 1) * 9,
      low = sleet || i === 3,
      dir = i === 1 ? -1 : 1;
    move(
      i,
      `${t}%{transform:none;opacity:1}${t + 16}%{transform:translate(${dir}px,${low ? 0.72 : 3.3}px) scale(.49);opacity:0}${t + 19}%{transform:translate(${-dir}px,${low ? -5.65 : -2.63}px) scale(.38);opacity:0}${t + 38}%{transform:translate(${dir * 1.11}px,${low ? -4.36 : -1.64}px) scale(.81);opacity:1}${t + 58}%{transform:translate(${-dir * 1.3}px,${low ? -2.13 : -0.62}px)}${t + 80}%{transform:none}`,
    );
  }
}
