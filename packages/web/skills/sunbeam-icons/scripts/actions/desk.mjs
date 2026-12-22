import { score } from "./score.mjs";

function trace(move, i, t, duration = 23, back = false) {
  const dir = back ? -1 : 1;
  move(
    i,
    `0%,100%{stroke-dasharray:1.24 1.24;stroke-dashoffset:0}14%,${t}%{opacity:0;stroke-dashoffset:${dir * 1.21}}${t + 5}%{opacity:1}${t + duration}%{stroke-dashoffset:0}`,
  );
}
for (const type of ["", "-paste", "-copy", "-type", "-list"]) {
  const { move, ink } = score("clipboard" + type, 1690);
  const press = type === "-paste" ? 46 : 9;
  move(
    type === "-copy" ? 3 : 4,
    `${press}%{transform:none}${press + 11}%{transform:scaleY(.56)}${press + 21}%{transform:scaleY(1.12)}${press + 33}%{transform:none}`,
    12,
    4,
  );
  switch (type) {
    case "-paste":
      move(
        [1, 2],
        "19%{opacity:0;transform:translateY(2.43px)}21%{opacity:0;transform:translateY(-4px) scale(.77)}51%{opacity:1;transform:translateY(1.41px)}68%{transform:translateY(-.69px)}82%{transform:none}",
        12,
        14,
      );
      break;
    case "-copy":
      move(
        1,
        "14%{transform:translateX(1.93px)}37%{transform:translateX(-3.44px)}52%{transform:translateX(.58px)}71%{transform:translateX(-2.28px)}",
      );
      break;
    case "-list":
      move(
        1,
        "13%{transform:scaleY(.12);opacity:0}29%{transform:scaleY(1.27);opacity:1}41%{transform:none}",
        8,
        14,
      );
      move(
        2,
        '0%,100%{d:path("M11.5 12L16 12M11.5 16L14 16")}15%,29%{opacity:0;d:path("M11.5 12L11.5 12M11.5 16L11.5 16")}53%{opacity:1;d:path("M11.5 12L16 12M11.5 16L11.5 16")}78%{d:path("M11.5 12L16 12M11.5 16L14 16")}',
      );
      break;
    case "-type":
      trace(move, 1, 22);
      trace(move, 2, 43);
      ink(
        "M16.71 10.5V17.5",
        "54%,79%,97%{opacity:0}62%,71%,89%{opacity:.84}",
        16.71,
        14,
        1.28,
      );
      break;
    default:
      trace(move, 1, 22, 28);
      trace(move, 2, 51, 19);
  }
}
for (const type of ["arrow-up", "arrow-down", "fading"]) {
  const { move } = score("clock-" + type, 1940);
  if (type === "fading") {
    move(1, "100%{transform:rotate(360deg)}", 12, 12);
    move(2, "68%{transform:rotate(28deg)}", 12, 12);
    for (let i = 0; i < 3; i++) {
      const t = i * 12;
      move(
        4 + i,
        `${t}%{opacity:1}${t + 16}%,${t + 36}%{opacity:0}${t + 58}%{opacity:1}`,
      );
    }
  } else {
    const up = type === "arrow-up";
    const angle = up ? 1 : -1;
    // Wind an hour forward or back, then return with both hands geared 12:1.
    for (const [i, k] of [
      [1, 360],
      [2, 30],
    ])
      move(
        i,
        `12%{transform:rotate(${-angle * k * 0.044}deg)}47%,60%{transform:rotate(${angle * k}deg)}88%{transform:rotate(${-angle * k * 0.034}deg)}`,
        12,
        12,
      );
    move(
      4,
      `12%{transform:translateY(${angle * 0.96}px) scaleY(.84)}40%,52%{transform:translateY(${-angle * 1.7}px)}73%{transform:translateY(${angle * 0.73}px) scaleY(.91)}`,
      18,
      17.4,
    );
  }
}
{
  const { move, ink } = score("closed-caption", 1730);
  trace(move, 1, 20, 34, true);
  trace(move, 2, 42, 34, true);
  ink(
    "M5.8 17.4H18.2",
    "16%,92%{opacity:0;transform:scaleX(.12)}72%{opacity:.66;transform:none}",
    5.8,
    17,
    1.15,
  );
}
{
  const { move } = score("clover", 1720);
  move(
    [1, 2, 3],
    "18%{transform:scale(.58) rotate(-13deg)}46%{transform:scale(1.07) rotate(8deg)}65%{transform:scale(.9) rotate(-4deg)}81%{transform:rotate(2deg)}",
    15.478,
    15.478,
  );
}
{
  const { move } = score("club", 1760);
  move(
    1,
    "23%{transform:scaleY(.65)}47%{transform:scaleY(1.08)}69%{transform:scaleY(.88)}",
    12,
    22,
  );
  move(
    2,
    "23%{transform:translateY(2.28px) scale(.74)}47%{transform:translateY(-.52px) scale(1.018)}69%{transform:translateY(.78px) scale(.91)}",
    12,
    15.486,
  );
}
{
  const { move, carry } = score("cocktail", 2010);
  carry(
    "17%{transform:rotate(8deg)}39%{transform:rotate(-12deg)}62%{transform:rotate(6deg)}78%{transform:rotate(-3deg)}",
    12,
    12,
  );
  // Let the free surface lag the bowl as the glass reverses.
  move(
    1,
    "21%{transform:rotate(-13deg)}43%{transform:rotate(16deg)}54%{transform:rotate(9deg)}67%{transform:rotate(-11deg)}82%{transform:rotate(6deg)}",
    12,
    7,
  );
}
{
  const { move } = score("coffee", 2030);
  for (let i = 0; i < 2; i++) {
    const t = i * 14,
      dir = i ? -1 : 1;
    const steam = (x, y, w) =>
      `d:path("M${x} ${y}Q${x + w} ${y - 0.7} ${x} ${y - 1.4}T${x} ${y - 2.8}")`;
    const x = i ? 12 : 8;
    move(
      i + 1,
      `0%,100%{d:path("M${x} 5Q${x} 4.5 ${x} 4T${x} 3")}${t + 11}%{opacity:0;${steam(x, 5.33, dir)}}${t + 14}%{opacity:0;${steam(x, 6.15, dir)}}${t + 33}%{opacity:1;${steam(x, 5.73, -dir * 1.42)}}${t + 51}%{${steam(x, 4.25, dir * 1.33)}}${t + 59}%{opacity:0;${steam(x, 4.14, dir)}}${t + 61}%{opacity:0;${steam(x, 6.15, -dir)}}${t + 78}%{opacity:1;${steam(x, 6, dir)}}`,
    );
  }
  move(
    [3, 4],
    "17%{transform:translateY(1px)}44%,58%{transform:translateY(-.21px) rotate(-4deg)}78%{transform:translateY(1.2px)}",
    11,
    14,
  );
}
{
  const { move, ink, dot } = score("coffee-machine", 2130);
  move(3, "9%,27%,45%{opacity:.19}18%,36%,55%{opacity:1}");
  ink(
    "M8 7.54V9.35",
    "11%,58%{opacity:0;transform:scaleY(.1)}23%,47%{opacity:1;transform:none}",
    8,
    7.54,
    0.68,
  );
  dot(
    8,
    7.86,
    0.44,
    "57%{opacity:0}62%{opacity:1;transform:none}69%{opacity:0;transform:translateY(1.29px)}",
  );
  ink(
    "M8 11.32H11",
    "21%,94%{opacity:0;transform:translateY(.98px) scaleX(.32)}60%,76%{opacity:.74;transform:none}",
    9.5,
    11.32,
    0.8,
  );
}
{
  const { move, ink } = score("coin", 1780);
  move(
    [1, 2],
    "15%{transform:scaleY(.95)}33%{transform:scaleX(.09)}54%{transform:scaleX(1.02)}73%{transform:scaleX(.09)}91%{transform:none}",
    12,
    12,
  );
  ink("M12 2V22", "20%,46%,60%,86%{opacity:0}31%,35%,71%,75%{opacity:1}", 12, 12, 2.22);
}
{
  const { move, mask } = score("coins", 1900);
  move(
    [1, 3],
    "17%{transform:translate(.72px,-.22px)}47%{transform:translate(4.48px,-5.51px)}66%{transform:translate(2.2px,-2px)}84%{transform:translate(-.49px,.34px)}",
  );
  mask("front", 3);
  move(
    2,
    "21%{transform:translate(-.55px,1px)}47%{transform:translate(-4px,5px)}76%{transform:translate(-.44px,.45px)}",
  );
}
for (const dual of [false, true]) {
  const { move } = score(dual ? "columns-2" : "columns", 1800);
  move(
    1,
    dual
      ? "16%{transform:translateX(-4.4px)}49%{transform:translateX(4.77px)}71%{transform:translateX(-1.38px)}84%{transform:translateX(.75px)}"
      : "17%{transform:translateX(-3px)}47%{transform:translateX(3.45px)}74%{transform:translateX(-1.66px)}",
  );
  if (!dual)
    move(
      2,
      "28%{transform:translateX(-2px)}48%{transform:translateX(2.71px)}71%{transform:translateX(2.38px)}88%{transform:translateX(-.82px)}",
    );
}
{
  const { move, carry } = score("comb", 1770);
  carry(
    "15%{transform:translate(-1px,-2px) rotate(-6deg)}44%{transform:translate(1px,2.6px) rotate(5deg)}61%{transform:translate(-1px,-.72px)}78%{transform:translateY(1.47px)}",
    12,
    12,
  );
  const bend = (a) =>
    [3, 7, 12, 17, 21].map((x, i) => `M${x} 10Q${x} 17 ${x + a[i]} 19`).join("");
  move(
    2,
    `0%,100%{d:path("${bend([0, 0, 0, 0, 0])}")}28%{d:path("${bend([-1, -2, -2, -1, 0])}")}48%{d:path("${bend([0, 0, -1, -2, -2])}")}62%{d:path("${bend([1, 1, 1, 1, 1])}")}`,
  );
}
{
  const { move } = score("combination-lock", 2070);
  for (let i = 0; i < 3; i++) {
    const t = i * 13;
    move(
      i + 1,
      `${t}%{transform:none;opacity:1}${t + 9}%{transform:translateY(2.84px);opacity:0}${t + 10}%{transform:translateY(-2.84px);opacity:0}${t + 19}%{transform:translateY(.59px);opacity:1}${t + 26}%{transform:none}`,
    );
  }
  move(
    4,
    '0%,44%,89%,100%{d:path("M8 9V6A4 4 0 0 1 16 6V9")}59%,74%{d:path("M8 9V5.44A4 4 0 0 1 16 5.44V5.94")}',
  );
}
{
  const { move } = score("command", 1900);
  trace(move, 1, 19, 69);
}
for (const large of [false, true]) {
  const { move, ink } = score(large ? "compass-3" : "compass", 2070);
  move(
    1,
    large
      ? "12%{transform:rotate(-31deg)}39%{transform:rotate(401deg)}58%{transform:rotate(341deg)}74%{transform:rotate(369deg)}89%{transform:rotate(357deg)}100%{transform:rotate(360deg)}"
      : "13%{transform:rotate(39deg)}36%{transform:rotate(-159deg)}55%{transform:rotate(67deg)}71%{transform:rotate(-32deg)}84%{transform:rotate(11deg)}",
    12,
    12,
  );
  if (!large)
    ink(
      "M12 4.35V5.38M12 18.62V19.65M4.35 12H5.38M18.62 12H19.65",
      "12%,88%{opacity:0}30%,70%{opacity:.66}",
      12,
      12,
      1.46,
    );
}
{
  const { move, mask } = score("compass-drawing", 1790);
  for (const [side, i, dir] of [
    ["right", 1, 1],
    ["left", 2, -1],
  ]) {
    move(
      [i, i + 2],
      `22%{transform:rotate(${dir * 13}deg)}53%{transform:rotate(${-dir * 4}deg)}72%{transform:rotate(${dir * 5}deg)}`,
      12,
      5,
    );
    mask(side, i + 2);
  }
}
