import { score, trace } from "./score.mjs";

// A two-beat contraction with a longer rest. The badge sets how
// much of the descending contour remains visible on each side.
const clearance = {
  bitcoin: [13, 0.38],
  bolt: [13, 0.88],
  code: [11.78, 1],
  cog: [12, 0.7],
  discount: [13, 0.94],
  dollar: [13, 0.38],
  down: [12, 0.85],
  exclamation: [14.33, 0.84],
  flame: [10.17, 0.19],
  key: [10.69, 0.55],
  pause: [12.89, 1],
  pin: [12, 0.56],
  question: [13.69, 0.55],
  search: [11.74, 0.62],
  share: [12.94, 1],
  spark: [11.54, 0.71],
  star: [9.73, 0.52],
  up: [12, 0.8],
};
const round = (x) => +x.toFixed(3);
function contour(name, k) {
  const [l, r] = clearance[name];
  const x = l - 1.52 * k;
  const t = Math.max(0.08, r - 0.4 * k);
  // Split the quadratic lobe at t. Its round terminal follows the
  // same tangent even when an accent moves back into the heart.
  const first = `M${round(x)} ${round(20 - Math.abs(x - 12) * 0.99)}L${Math.min(12, round(x))} ${round(20 - Math.max(0, 12 - x) * 0.99)}`;
  return (
    first +
    `L4.5 12.575C-.27 7.79 6.52 .36 12 6C15.04 2.06 21 4.17 21 9Q21 ${round(9 + 2.08 * t)} ${round(21 - 1.5 * t * t)} ${round(9 + 4.16 * t - 0.585 * t * t)}`
  );
}
function heart(name, ms) {
  const action = score("heart-" + name, ms);
  const beat = [
    [0, 0, 1, 1],
    [13, 0.35, 0.82, 0.86],
    [24, 0.66, 1.032, 1.014],
    [37, 0.77, 0.89, 0.86],
    [49, 1, 1.07, 1.02],
    [65, 0.51, 0.92, 0.93],
    [79, 0.19, 1.018, 1.012],
    [100, 0, 1, 1],
  ];
  action.move(
    1,
    beat
      .map(
        ([t, k, w, h]) =>
          `${t}%{d:path("${contour(name, k)}");transform:translate(${-1.01 * k}px,${-1.1 * k}px) scale(${w},${h})}`,
      )
      .join(""),
    11,
    12,
  );
  return action;
}
{
  const { move } = heart("bitcoin", 2440);
  move(
    [2, 3, 4, 5, 6],
    "14%{transform:scale(1.13,.87)}33%{transform:scaleX(.14)}49%{transform:scale(1.25,1.08)}64%{transform:scaleX(.17)}81%{transform:scaleX(1.11)}",
    18.5,
    18,
  );
}
{
  const { move } = heart("bolt", 2140);
  move(
    2,
    "12%{transform:translateY(.71px) scale(.81)}25%{transform:translate(-1.44px,-2.41px) scale(1.12)}36%{transform:translateY(.76px) scale(.87)}51%{transform:translate(-1.61px,-2.11px) scale(1.14)}69%{transform:translateY(.64px) scale(1.13,.82)}",
    19,
    19,
  );
}
{
  const { move, ink } = heart("code", 2480);
  for (const s of [-1, 1])
    move(
      s === 1 ? 2 : 3,
      `15%{transform:translateX(${-s * 0.54}px)}32%,63%{transform:translateX(${s * 1.36}px)}79%{transform:translateX(${s * 0.23}px)}`,
    );
  ink(
    "M19.24 16.78L17.76 21.22",
    "26%{opacity:0;transform:scale(.01)}43%,56%{opacity:1;transform:none}69%{opacity:0;transform:scale(.01)}",
    18.5,
    19,
    1.52,
  );
}
{
  const { move } = heart("cog", 2420);
  move(
    [2, 3, 4, 5, 6, 7, 8],
    "13%{transform:rotate(-16deg)}29%{transform:rotate(131deg)}39%{transform:rotate(118deg)}57%{transform:rotate(248deg)}71%{transform:rotate(234deg)}87%{transform:rotate(363deg)}100%{transform:rotate(360deg)}",
    19,
    19,
  );
}
{
  const { move } = heart("discount", 2260);
  move(
    [2, 3, 4],
    "12%{transform:rotate(-16deg) scale(.84)}28%{transform:rotate(46deg)}50%{transform:rotate(157deg) scale(1.19)}69%{transform:rotate(194deg)}83%{transform:rotate(173deg)}100%{transform:rotate(180deg)}",
    18.5,
    18.5,
  );
}
{
  const { move } = heart("dollar", 2360);
  trace(move, 2, 17, 39);
  trace(move, 3, 60, 10);
  trace(move, 4, 74, 11);
}
{
  const { move } = heart("down", 2210);
  const drop = [
    [0, 16, 22],
    [15, 15.68, 19.61],
    [28, 14.61, 22.97],
    [39, 18.33, 22.97],
    [56, 14.24, 20.08],
    [69, 17.57, 22.66],
    [84, 15.46, 21.31],
    [100, 16, 22],
  ];
  move(2, drop.map(([t, a, b]) => `${t}%{d:path("M19 ${a}V${b}")}`).join(""));
  move(3, drop.map(([t, , b]) => `${t}%{transform:translateY(${b - 22}px)}`).join(""));
}
{
  const { move } = heart("exclamation", 2310);
  move(
    2,
    "14%{transform:translateY(.81px) scaleY(.81)}29%{transform:translateY(-1.66px) scaleY(1.4)}42%{transform:translateY(-.2px)}56%{transform:translateY(-1.91px) scaleY(1.36)}76%{transform:translateY(.49px) scaleY(.86)}",
    19,
    17.5,
  );
  move(
    3,
    "18%{transform:translateY(.51px) scale(1.33,.82)}39%{transform:translateY(-.81px)}54%{transform:translateY(.92px) scale(1.42,.91)}72%{transform:translateY(-.63px)}",
  );
}
{
  const { move } = heart("flame", 2380);
  const heat = [
    [0, 18, 13, 15.5, 16],
    [12, 16.64, 14.22, 15, 15.65],
    [26, 18.64, 11.47, 14.25, 14.37],
    [39, 19.41, 13.68, 16.16, 16.83],
    [51, 16.82, 11.62, 14.21, 14.91],
    [62, 18.81, 13.71, 15.69, 16.31],
    [74, 17.19, 12.93, 14.63, 15.27],
    [87, 18.46, 13.88, 15.67, 16.38],
    [100, 18, 13, 15.5, 16],
  ];
  move(
    2,
    heat
      .map(
        ([t, x, y, a, b]) =>
          `${t}%{d:path("M${a} ${b}Q18 18 ${x} ${y + 2}V${y}Q22 ${y + 2} 22 18C22 20 21.5 21.3 20 22C20 19.6 16 19.6 16 22C14.64 21.34 14 20 14 18.5Q14 17 ${a} ${b}")}`,
      )
      .join(""),
  );
}
{
  const { move } = heart("key", 2430);
  move(
    [2, 3, 4],
    "14%{transform:translate(-1.13px,1px)}32%{transform:translate(1px,-1px) rotate(5deg) scale(.93)}49%{transform:rotate(-48deg) scale(.9)}65%{transform:rotate(19deg)}79%{transform:rotate(-7deg)}",
    18,
    19,
  );
}
{
  const { move } = heart("pause", 2380);
  for (const j of [0, 1]) {
    const t = 9 + 12 * j;
    move(
      j + 2,
      `${t}%{transform:none}${t + 14}%{transform:translateY(-1.71px) scaleY(1.21)}${t + 27}%{transform:translateY(.72px) scaleY(.43)}${t + 41}%{transform:translateY(-1.42px) scaleY(1.11)}${t + 59}%{transform:none}`,
      17 + j * 4,
      19.5,
    );
  }
}
{
  const { move } = heart("pin", 2310);
  move(
    [2, 3],
    "14%{transform:scale(1.13,.76)}34%{transform:translate(-1.2px,-2.73px) scale(.88)}49%{transform:scale(1.26,.68)}65%{transform:translateY(-1.24px) scale(.93)}79%{transform:scale(1.12,.89)}",
    19,
    22,
  );
}
{
  const { move } = heart("question", 2350);
  trace(move, 3, 17, 42, true);
  move(
    2,
    "14%,44%{opacity:0;transform:translateY(-2px)}59%{opacity:1;transform:translateY(.78px) scale(1.24,.89)}78%{transform:translateY(-.44px)}",
  );
}
{
  const { move } = heart("search", 2510);
  move(
    [2, 3],
    "15%{transform:translate(1.31px,.47px) rotate(-14deg) scale(.94)}29%{transform:translate(-.72px,1.43px) rotate(39deg) scale(.77)}43%{transform:translate(-2.24px,-.61px) rotate(-7deg) scale(.89)}56%{transform:translate(1.44px,-1.84px) rotate(32deg)}73%{transform:translate(1.3px,.38px) rotate(-16deg) scale(.89)}86%{transform:translate(-.6px,.51px) rotate(9deg)}",
    18,
    18,
  );
}
{
  const { move } = heart("share", 2420);
  const toss = [
    [0, 21, 17, 5],
    [18, 19.55, 18.45, 3.14],
    [37, 22.43, 15.57, 7.1],
    [56, 22.43, 15.57, 3.51],
    [75, 20.2, 17.8, 4.35],
    [100, 21, 17, 5],
  ];
  move(
    2,
    toss.map(([t, x, y, k]) => `${t}%{d:path("M${x - k} ${y + k}L${x} ${y}")}`).join(""),
  );
  move(
    3,
    toss.map(([t, x, y]) => `${t}%{d:path("M${x} ${y + 4.5}v-4.5h-4.5")}`).join(""),
  );
}
{
  const { move, reveal } = score("heart-broken", 2610);
  // Separate two closed halves. Only expose the second copy of the
  // fractured edge while it is clear of the first.
  for (const s of [-1, 1]) {
    const keys = `17%{transform:translateX(${s * 0.34}px)}36%{transform:translate(${s * 2.95}px,.57px) rotate(${s * 5}deg) scale(.88)}51%{transform:translate(${s * 2.58}px,1px) rotate(${s * 3}deg) scale(.92)}69%{transform:translateX(${s * 3.12}px) rotate(${s * 4}deg) scale(.89)}86%{transform:none}`;
    move(s < 0 ? [1, 2] : 3, keys, 12, 12);
    if (s === 1)
      reveal(
        "crack",
        keys + "10%{opacity:0}18%,78%{opacity:1}86%,100%{opacity:0}",
        12,
        12,
      );
  }
}
{
  const { carry, move } = score("heart-handshake", 2460);
  carry(
    "17%{transform:translateY(1.21px) rotate(-6deg) scale(.93)}31%{transform:translateY(-1.65px) rotate(4deg)}44%{transform:translateY(1.4px) rotate(-6deg)}59%{transform:translateY(-1.47px) rotate(3deg)}72%{transform:translateY(.76px) rotate(-2deg)}",
    12,
    12,
  );
  move(
    2,
    "19%{transform:scale(.98)}37%{transform:scale(1.04)}56%{transform:scale(.98)}",
    15,
    9,
  );
}
{
  const { move } = score("heart-rate-monitor", 2520);
  const beats = [
    [0, 0, 1],
    [15, 2.54, 0],
    [21, -2.47, 0],
    [36, -0.71, 1.12],
    [48, 2.51, 0],
    [55, -2.47, 0],
    [71, 0.42, 1.03],
    [82, 1.54, 0.23],
    [100, 0, 1],
  ];
  move(
    5,
    beats
      .map(
        ([t, x, h]) =>
          `${t}%{d:path("M6 10H${9 + x}L${11 + x} ${10 + 3 * h}L${13 + x} ${10 - 3 * h}L${14 + x} 10H18")}`,
      )
      .join(""),
  );
}
{
  const { move } = heart("spark", 2300);
  move(
    2,
    "13%{transform:rotate(-19deg) scale(.71)}26%{transform:rotate(49deg) scale(1.32,.67)}37%{transform:rotate(82deg) scale(.67)}53%{transform:rotate(121deg) scale(.84,1.31)}68%{transform:rotate(189deg)}83%{transform:rotate(174deg)}100%{transform:rotate(180deg)}",
    19,
    19,
  );
}
{
  const { move } = heart("star", 2490);
  move(
    2,
    "14%{transform:rotate(-21deg) scale(.71)}32%{transform:rotate(98deg) scale(1.08)}48%{transform:rotate(243deg) scale(.81)}66%{transform:rotate(378deg) scale(1.13)}79%{transform:rotate(352deg)}100%{transform:rotate(360deg)}",
    18,
    18.5,
  );
}
{
  const { move } = heart("up", 2320);
  const lift = [
    [0, 16, 22],
    [16, 18.12, 22.49],
    [32, 14.41, 22.56],
    [48, 14.16, 18.62],
    [65, 16.63, 21.64],
    [78, 15.37, 22.43],
    [100, 16, 22],
  ];
  move(2, lift.map(([t, a, b]) => `${t}%{d:path("M19 ${b}V${a}")}`).join(""));
  move(3, lift.map(([t, a]) => `${t}%{transform:translateY(${a - 16}px)}`).join(""));
}
{
  const { move } = score("heartbeat", 2420);
  move(
    1,
    "14%{transform:translate(1.54px,-.44px) scale(.87)}27%{transform:translate(.76px,-.68px) scale(1.09)}43%{transform:translate(1.31px,-.37px) scale(.91)}55%{transform:translate(.76px,-.68px) scale(1.08)}75%{transform:translate(.52px,-.19px) scale(.96)}",
    12,
    13,
  );
  const pulse = [
    [0, 0, 1],
    [14, 3, 0],
    [19, -1.68, 0],
    [28, 0.46, 1.19],
    [39, 3, 0],
    [46, -1.64, 0],
    [57, 0.47, 1.21],
    [72, 3, 0],
    [81, -1.6, 0],
    [100, 0, 1],
  ];
  move(
    2,
    pulse
      .map(
        ([t, x, v]) =>
          `${t}%{d:path("M3 13H${5 + x}L${7 + x} ${13 + v * 2.4}L${9 + x} ${13 - 2.55 * v}L${10 + x} 13H14")}`,
      )
      .join(""),
  );
}
{
  const { move, mask } = score("hearts", 2580);
  move(
    1,
    "15%{transform:translate(-.61px,-.64px) scale(1.07)}34%{transform:translate(-.84px,-.9px) scale(.81)}48%{transform:translate(-.64px,-.72px) scale(1.04)}64%{transform:translate(-.41px,-.68px) scale(.91)}",
    12,
    12,
  );
  move(
    2,
    "14%{transform:translate(.91px,1px) scale(.82)}36%{transform:translate(-1.98px,-1.68px) scale(1.4)}49%{transform:translate(.76px,.64px) scale(.84)}62%{transform:translate(-1.15px,-1.24px) scale(1.26)}81%{transform:translate(.47px,.36px) scale(.91)}",
    16,
    15.5,
  );
  mask("front", 2);
}
