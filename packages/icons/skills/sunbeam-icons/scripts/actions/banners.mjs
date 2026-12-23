import { score, trace } from "./score.mjs";

// Width of visible lower hem and height of the free corner. The
// different badge silhouettes leave different amounts of cloth.
const hems = {
  bolt: [9.42, 11.9],
  code: [8.3, 13],
  cog: [7.9, 11.5],
  dollar: [8.17, 10.45],
  down: [9.26, 11.7],
  exclamation: [9.9, 11.74],
  flame: [6.92, 9.13],
  heart: [6.52, 10.84],
  key: [8.96, 11.1],
  minus: [9.37, 14],
  pause: [8.54, 13.45],
  pin: [7.81, 11],
  question: [8.5, 11.3],
  search: [7, 10.88],
  share: [8.1, 13],
  spark: [8.97, 11.52],
  star: [6.46, 10.04],
  up: [9.08, 11.87],
};
const round = (n) => +n.toFixed(3);
function cloth(name, turn, strength) {
  const [hem, cap] = hems[name];
  const tau = 2 * Math.PI,
    phase = tau * turn;
  const width = 14 + strength * (0.27 - 1.42 * Math.sin(phase / 2) ** 2);
  const a = 1.45 + 0.76 * strength;
  // Cancel the displacement at the mast. The travelling sine reaches
  // the end later. Both edges use the same value and first derivative.
  const y = (u) =>
    5 - a * (Math.sin(u * tau - phase) + (1 - u) * Math.sin(phase)) - 0.81 * strength * u;
  const slope = (u) =>
    a * (Math.sin(phase) - tau * Math.cos(u * tau - phase)) - 0.81 * strength;
  const point = (u, b, h = 0) =>
    `${round(5 + width * (u + h))} ${round(b + y(u) + h * slope(u))}`;
  function curve(u, v, b) {
    const h = (v - u) / 3;
    return `C${point(u, b, h)} ${point(v, b, -h)} ${point(v, b)}`;
  }
  const cut = (hem - strength * 1.1) / 14;
  let d = "M" + point(cut, 9);
  for (let i = 3; i > 0; i--) d += curve((cut * i) / 3, (cut * (i - 1)) / 3, 9);
  d += "V5";
  for (let i = 0; i < 4; i++) d += curve(i / 4, (i + 1) / 4, 0);
  return d + "V" + round(cap - strength * 1.33 + Math.min(0, y(1) - 5) * 0.37);
}
function flag(name, ms) {
  const action = score("flag-" + name, ms);
  const beats = [
    [0, 0, 0],
    [9, -0.05, 0.2],
    [16, 0.08, 0.59],
    [22, 0.23, 0.9],
    [28, 0.4, 1],
    [34, 0.57, 1],
    [40, 0.75, 0.95],
    [46, 0.92, 0.89],
    [52, 1.1, 0.83],
    [58, 1.28, 0.88],
    [65, 1.46, 0.77],
    [72, 1.62, 0.65],
    [79, 1.77, 0.53],
    [86, 1.9, 0.26],
    [93, 1.98, 0.08],
    [100, 2, 0],
  ];
  action.move(
    1,
    beats
      .map(
        ([t, turn, k]) =>
          `${t}%{d:path("${cloth(name, turn, k)}");animation-timing-function:linear}`,
      )
      .join(""),
  );
  return action;
}
{
  const { move } = flag("bolt", 2170);
  move(
    3,
    "13%{transform:translateX(-.48px) scale(.71)}23%{transform:translateY(-1.52px) scale(1.06)}31%{transform:translateY(.71px) scale(1.14,.86)}43%{transform:translate(-.97px,-1.13px) scale(.81)}53%{transform:translateY(.79px) scale(1.19,.88)}72%{transform:scale(.87)}",
    19,
    19,
  );
}
{
  const { move, ink } = flag("code", 2450);
  for (const s of [-1, 1])
    move(
      s < 0 ? 4 : 3,
      `16%{transform:translateX(${-s * 0.51}px)}35%,61%{transform:translateX(${s * 1.39}px)}82%{transform:translateX(${-s * 0.29}px)}`,
    );
  ink(
    "M19.12 16.74L17.88 21.26",
    "28%{opacity:0;transform:scaleY(.01)}44%,53%{opacity:1;transform:none}68%{opacity:0;transform:scaleY(.01)}",
    18.5,
    19,
    1.53,
  );
}
{
  const { move } = flag("cog", 2520);
  move(
    [3, 4, 5, 6, 7, 8, 9],
    "13%{transform:rotate(-18deg)}31%{transform:rotate(126deg) scale(.91)}45%{transform:rotate(118deg)}68%{transform:rotate(367deg) scale(1.09)}81%{transform:rotate(358deg)}100%{transform:rotate(360deg)}",
    19,
    19,
  );
}
{
  const { move } = flag("dollar", 2380);
  trace(move, 3, 17, 44);
  trace(move, 4, 64, 10);
  trace(move, 5, 77, 10);
}
for (const up of [false, true]) {
  const { move } = flag(up ? "up" : "down", 2230);
  const beats = [
    [0, 16, 22, 3],
    [17, 18, 22.44, 2.21],
    [36, 14.65, 22.64, 3.1],
    [51, 14.87, 19.14, 2.4],
    [71, 17.31, 21.96, 2.61],
    [82, 15.64, 22.33, 3],
    [100, 16, 22, 3],
  ];
  const d = up ? -1 : 1;
  const frames = (fn) =>
    beats
      .map(([t, a, b, r]) => `${t}%{d:path("${fn(up ? a : b, up ? b : a, r)}")}`)
      .join("");
  move(
    3,
    frames((tip, tail) => `M19 ${tail}V${tip}`),
  );
  move(
    4,
    frames(
      (tip, tail, r) => `M${19 + r} ${tip - d * r}L19 ${tip}L${19 - r} ${tip - d * r}`,
    ),
  );
}
{
  const { move } = flag("exclamation", 2190);
  move(
    3,
    "14%{transform:translateY(1px) scaleY(.72)}34%{transform:translateY(-1.43px) scaleY(1.33)}47%{transform:translateY(.21px) scaleY(.71)}66%{transform:translateY(-.74px) scaleY(1.18)}",
    19,
    17.5,
  );
  move(
    4,
    "12%{transform:none}26%{transform:translateY(.83px) scale(1.37,.79)}41%{transform:translateY(-1.55px)}56%{transform:translateY(.47px) scale(1.31,.84)}77%{transform:translateY(-.51px)}",
  );
}
{
  const { move } = flag("heart", 2440);
  move(
    3,
    "14%{transform:scale(.7)}26%{transform:scale(1.19,1.14)}36%{transform:scale(.86)}47%{transform:scale(1.12,1.19)}62%{transform:scale(.92,.84)}76%{transform:scale(1.05)}",
    18,
    18.5,
  );
}
{
  const { move } = flag("key", 2460);
  // The bit turns about the shaft, with a short push into the lock.
  move(
    [3, 4, 5],
    "18%{transform:translate(-1px,1px)}38%{transform:translate(.64px,-.64px) rotate(-29deg) scale(.9)}55%{transform:translate(.64px,-.64px) rotate(42deg) scale(.84)}69%{transform:rotate(24deg)}83%{transform:rotate(-7deg)}",
    18,
    19,
  );
}
{
  const { move } = flag("minus", 2160);
  move(
    3,
    "18%{transform:translateX(1.16px) scaleX(.56)}36%{transform:translateX(-1.45px) scaleX(1.23)}49%{transform:translateX(-2px) scaleX(.21)}71%{transform:translateX(.76px) scaleX(1.09)}",
    19,
    19,
  );
}
{
  const { move } = flag("pause", 2420);
  for (const j of [0, 1]) {
    const t = 12 + j * 11;
    move(
      3 + j,
      `${t}%{transform:none}${t + 13}%{transform:translateY(-1.32px) scaleY(1.19)}${t + 24}%{transform:translateY(.73px) scaleY(.4)}${t + 41}%{transform:translateY(-.7px) scaleY(1.18)}${t + 57}%{transform:none}`,
      17 + j * 4,
      19.5,
    );
  }
}
{
  const { move } = flag("pin", 2310);
  move(
    [3, 4],
    "14%{transform:scale(1.21,.78)}31%{transform:translateY(-2.49px) scale(.81,.88)}47%{transform:scale(1.24,.72)}63%{transform:translateY(-1.1px) scale(.9)}75%{transform:scale(1.09,.92)}",
    19,
    22,
  );
}
{
  const { move } = flag("question", 2380);
  trace(move, 4, 19, 39, true);
  move(
    3,
    "14%,45%{opacity:0;transform:translateY(-1.82px) scale(.41)}58%{opacity:1;transform:translateY(.86px) scale(1.38,.85)}72%{transform:translateY(-.49px)}",
  );
}
{
  const { move } = flag("search", 2610);
  move(
    [3, 4],
    "14%{transform:translate(1.31px,.58px) rotate(-17deg) scale(.89)}29%{transform:translate(-.86px,1.91px) rotate(43deg) scale(.81)}44%{transform:translate(-1.76px,-.69px) rotate(9deg) scale(.82)}59%{transform:translate(1.73px,-1.05px) rotate(40deg) scale(.9)}74%{transform:translate(.5px,1px) rotate(-14deg) scale(.86)}88%{transform:rotate(7deg)}",
    18,
    18,
  );
}
{
  const { move } = flag("share", 2300);
  const poses = [
    [0, 21, 17, 5],
    [18, 19.4, 18.6, 3],
    [37, 22.42, 15.58, 6.74],
    [56, 22.42, 15.58, 3.7],
    [73, 20.32, 17.68, 4.33],
    [100, 21, 17, 5],
  ];
  move(
    3,
    poses.map(([t, x, y, r]) => `${t}%{d:path("M${x - r} ${y + r}L${x} ${y}")}`).join(""),
  );
  move(
    4,
    poses.map(([t, x, y]) => `${t}%{d:path("M${x} ${y + 4.5}v-4.5h-4.5")}`).join(""),
  );
}
{
  const { move } = flag("spark", 2350);
  move(
    3,
    "16%{transform:rotate(-18deg) scale(.76)}34%{transform:rotate(68deg) scale(1.26,.72)}46%{transform:rotate(94deg) scale(.61,1.14)}63%{transform:rotate(158deg) scale(1.17)}81%{transform:rotate(187deg) scale(.91)}100%{transform:rotate(180deg)}",
    19,
    19,
  );
}
{
  const { move } = flag("star", 2590);
  move(
    3,
    "17%{transform:rotate(-24deg) scale(.76)}41%{transform:rotate(206deg) scale(.91)}64%{transform:rotate(374deg) scale(1.16)}84%{transform:rotate(354deg)}100%{transform:rotate(360deg)}",
    18,
    18.6,
  );
}
function flicker(move, i) {
  const poses = [
    [0, 18, 13, 15.5, 16],
    [14, 16.51, 14.2, 15.15, 17.18],
    [28, 19.92, 12.73, 14.41, 14.94],
    [43, 17, 14.73, 15.52, 16.6],
    [57, 18.62, 12.07, 14.48, 15.51],
    [73, 19.42, 13.61, 16.27, 16.13],
    [87, 17.42, 12.92, 15.6, 15.75],
    [100, 18, 13, 15.5, 16],
  ];
  move(
    i,
    poses
      .map(
        ([t, x, y, a, b]) =>
          `${t}%{d:path("M${a} ${b}Q18 18 ${x} ${y + 2}V${y}Q22 ${y + 2} 22 18C22 20 21.5 21.3 20 22C20 19.6 16 19.6 16 22C14.64 21.34 14 20 14 18.5Q14 17 ${a} ${b}")}`,
      )
      .join(""),
  );
}
flicker(flag("flame", 2530).move, 3);
{
  const { move } = score("firewall-flame", 2530);
  flicker(move, 1);
  move(
    2,
    "18%{transform:translateX(-1.75px)}38%{transform:translateX(.9px)}57%{transform:translateX(-1.14px)}76%{transform:translateX(.68px)}",
  );
  move(
    6,
    "17%{transform:translateX(1.38px)}41%{transform:translateX(-1.49px)}68%{transform:translateX(1.25px)}",
  );
}
