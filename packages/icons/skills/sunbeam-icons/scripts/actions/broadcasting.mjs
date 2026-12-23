import { score, pose, trace } from "./score.mjs";
{
  const { carry, move, ink } = score("meteor", 2510);
  carry(
    "15%{transform:translate(3px,-3px) scale(.66)}26%{transform:translate(3.7px,-3.7px) scale(.52)}45%{transform:translate(-1.62px,1.62px) scale(.91)}56%{transform:translate(-.82px,.86px) rotate(-12deg) scale(.82)}73%{transform:translate(1.2px,-1.2px) rotate(5deg) scale(.88)}",
    12,
    12,
  );
  move(
    2,
    "23%{transform:scale(.71)}44%{transform:scale(1.37)}61%{transform:scale(.81)}76%{transform:scale(1.13)}",
  );
  ink(
    "M15 4l-3 3M20 9l-3 3",
    "32%{opacity:0}46%{opacity:.6}62%{transform:translate(2px,-2px);opacity:0}",
    12,
    12,
    1.55,
  );
}
{
  const { carry, ink } = score("mic-vocal", 2600);
  carry(
    "15%{transform:translate(-1px,.4px) rotate(7deg) scale(.9)}34%{transform:translate(-.4px,1.32px) rotate(-32deg) scale(.89)}53%{transform:translate(-1.2px,1px) rotate(-13deg) scale(.97)}69%{transform:translate(-.83px,1.35px) rotate(-25deg) scale(.93)}83%{transform:rotate(4deg) scale(.92)}",
    10,
    12,
  );
  for (const t of [20, 48])
    ink(
      "M18.65 2.4Q21.45 3.4 21.75 6.3",
      `${t}%{opacity:0;transform:translate(.14px,-.38px) scale(.65)}${t + 14}%{opacity:1}${t + 26}%{opacity:0;transform:translate(.29px,-.66px) scale(.95)}`,
      18,
      6,
      1.75,
    );
}
{
  const { move, ink } = score("microphone", 2440);
  move(
    1,
    "13%{transform:translateY(.83px) scaleY(.78)}30%{transform:rotate(-12deg)}46%{transform:translateY(1.04px) rotate(7deg) scaleY(.85)}63%{transform:rotate(9deg)}76%{transform:translateY(.54px) scaleY(.89)}",
    12,
    8,
  );
  for (const s of [-1, 1]) {
    const x = 12 + s * 7.1;
    ink(
      `M${x} 3.25q${s * 1.58} 1.75 0 3.5`,
      `10%{opacity:0;transform:scaleY(.31)}24%{opacity:1;transform:scaleY(1.19)}39%{transform:scaleY(.49)}52%{transform:scaleY(1.21)}65%{opacity:1;transform:scaleY(.74)}78%{opacity:0;transform:scaleY(.32)}`,
      x,
      6,
      1.73,
    );
  }
}
{
  const { move, ink } = score("michelin-star", 2680);
  move(
    1,
    "16%{transform:rotate(-18deg) scale(.67)}38%{transform:rotate(36deg) scale(1.03)}54%{transform:rotate(78deg) scale(.83)}72%{transform:rotate(133deg) scale(1.04)}89%{transform:rotate(112deg) scale(.95)}100%{transform:rotate(120deg)}",
    12,
    12,
  );
  ink(
    "M12 8.7v.01M14.86 10.35v.01M14.86 13.65v.01M12 15.3v.01M9.14 13.65v.01M9.14 10.35v.01",
    "17%{opacity:0;transform:rotate(-36deg) scale(.34)}36%{opacity:1;transform:rotate(28deg)}53%{opacity:.87;transform:rotate(63deg) scale(.74)}74%{opacity:0;transform:rotate(116deg) scale(.27)}",
    12,
    12,
    1.91,
  );
}
{
  const { move, carry } = score("michelin-star-green", 2670);
  carry(
    "15%{transform:translateY(1px) rotate(-12deg) scale(.85)}35%{transform:rotate(8deg) scale(.97)}53%{transform:rotate(-8deg) scale(.94)}71%{transform:rotate(4deg)}",
    12,
    12,
  );
  move(
    1,
    "22%{transform:translate(-1px,1px) scale(.56)}49%{transform:scale(1.09)}65%{transform:scale(.87)}",
    12,
    11,
  );
  trace(move, 2, 17, 39);
}
// Pulses run along each wire. Only the node at the receiving
// end lights up, leaving the outline and its connectors joined.
{
  const { move, dot } = score("microfrontends", 2660);
  for (const [i, t] of [
    [7, 4],
    [5, 14],
    [6, 42],
    [4, 52],
  ]) {
    const x = i <= 5 ? 18 : 6,
      y = i % 2 === 0 ? 6 : 18;
    dot(
      x,
      y,
      1.58,
      `${t}%{opacity:0}${t + 7}%,${t + 14}%{opacity:1}${t + 22}%{opacity:0}`,
    );
  }
  for (const s of [-1, 1]) {
    const t = s === 1 ? 19 : 9;
    move(
      s === 1 ? 3 : 2,
      `${t}%{transform:none}${t + 15}%{transform:scaleY(1.88)}${t + 32}%{transform:scaleY(.54)}${t + 51}%{transform:none}`,
      12 + s * 6,
      16,
    );
  }
  move(
    1,
    '0%,100%{d:path("M7.5 7.5L12 12L16.5 7.5")}21%{d:path("M7.5 7.5L12 15.7L16.5 7.5")}43%{d:path("M7.5 7.5L12 6L16.5 7.5")}66%{d:path("M7.5 7.5L12 13.8L16.5 7.5")}',
  );
}
{
  const { move } = score("middleware", 2570);
  move(
    [1, 2, 3, 4, 5, 6, 7, 8],
    "14%{transform:rotate(-13deg) scale(.86)}35%{transform:rotate(48deg) scale(.81)}53%{transform:rotate(98deg) scale(1.05)}76%{transform:rotate(160deg) scale(.82)}90%{transform:rotate(185deg)}100%{transform:rotate(180deg)}",
    12,
    12,
  );
  move(
    9,
    "15%{transform:scale(.67)}32%{transform:scale(1.88)}49%{transform:scale(.82)}69%{transform:scale(1.54)}",
    12,
    12,
  );
}
{
  const { dot, move } = score("model-ai", 2720);
  for (const [i, x, y, t] of [
    [2, 6, 5, 3],
    [1, 6, 19, 16],
    [3, 11, 12, 37],
    [4, 19, 12, 62],
  ]) {
    dot(
      x,
      y,
      1.6,
      `${t}%{opacity:0}${t + 9}%,${t + 15}%{opacity:1}${t + 26}%{opacity:0}`,
    );
    move(
      i,
      `${t}%{transform:none}${t + 10}%{transform:scale(1.31)}${t + 22}%{transform:scale(.88)}${t + 33}%{transform:none}`,
      x,
      y,
    );
  }
  trace(move, 6, 14, 21, true);
  trace(move, 7, 24, 19, true);
  trace(move, 5, 48, 17);
}
{
  const { carry, move } = score("milkshake", 2660);
  carry(
    "13%{transform:translateY(.8px) scale(1.06,.91)}28%{transform:rotate(-14deg) scale(.93)}43%{transform:rotate(12deg) scale(.91)}58%{transform:rotate(-9deg) scale(.96)}71%{transform:rotate(5deg) scale(.97)}",
    12,
    13,
  );
  move(
    4,
    "13%{transform:rotate(-27deg)}30%{transform:rotate(39deg) scaleY(1.85)}46%{transform:rotate(-39deg) scaleY(1.63)}59%{transform:rotate(22deg)}76%{transform:rotate(-12deg)}",
    12,
    5,
  );
}
pose(
  "mist",
  2830,
  [
    [0, 0],
    [19, -1.21],
    [45, 2.54],
    [68, -1.83],
    [86, 0.56],
    [100, 0],
  ],
  (v) =>
    [
      [5, 8, 21],
      [3, 14, 19],
      [5, 10, 21],
      [3, 12, 19],
    ].map(([a, x, b], i) => {
      const l = (i % 2 ? -1 : 1) * v,
        m = x + l * (i === 0 ? 0.96 : i === 1 ? 0.84 : i === 2 ? 0.85 : 1.63),
        y = 5 + i * 5;
      return `M${a + l * 0.56} ${y}H${m}M${m + 4} ${y}H${b + l * 0.59}`;
    }),
);

for (const s of [0, 1, -1]) {
  const { carry, move, dot } = score(
    "moneybag" + (s === 0 ? "" : s === 1 ? "-move" : "-move-back"),
    2580,
  );
  carry(
    `15%{transform:translate(${-s * 0.86}px,1px) scale(.98,.81)}33%{transform:translate(${s * 0.57}px,-1.14px) scale(.87,.92)}49%{transform:translateY(.72px) scale(1,.92)}67%{transform:translate(${-s * 0.56}px,-.46px) scale(.9,.97)}`,
    12,
    12,
  );
  move(
    1,
    "16%{transform:rotate(-8deg) scaleX(1.38)}34%{transform:rotate(17deg) scaleX(.69)}51%{transform:rotate(-9deg) scaleX(1.17)}69%{transform:rotate(5deg)}",
    12,
    8,
  );
  if (s)
    move(
      [3, 4],
      `14%{transform:translateX(${-s * 1.18}px) scale(.59)}36%{transform:translate(${s * 1.2}px,-.6px) scaleX(1.04)}51%{transform:translateX(${-s * 0.85}px) scale(.68)}70%{transform:translate(${s * 0.58}px,-.51px) scale(.89)}`,
      19,
      19,
    );
  else
    dot(
      12,
      15,
      2.36,
      "12%{opacity:0;transform:translateY(-3px) scale(.34)}29%{opacity:1;transform:translateY(.97px)}43%{transform:translateY(-2.61px) scaleX(.27)}56%{transform:translateY(1.74px) scale(1.16,.8)}68%{opacity:1;transform:translateY(-1px)}83%{opacity:0;transform:scale(.56)}",
    );
}
{
  const { move, dot } = score("monkeybar", 2780);
  // The rider clears the curved rail before rolling off its foot.
  move(
    4,
    "16%{transform:translateY(-1.06px)}29%{transform:translateY(1.69px) scaleY(.53)}46%{transform:translateY(-.71px)}67%{transform:translateY(.54px)}",
  );
  dot(
    16,
    10,
    1.51,
    "12%{opacity:0;transform:translate(.21px,1.12px) scale(.52)}27%{opacity:1;transform:translate(.32px,-.92px)}43%{transform:translate(2.53px,1.51px)}55%{transform:translate(4.32px,4.91px)}65%{transform:translate(5.76px,7.64px)}73%{opacity:1;transform:translate(6.31px,6.57px) scale(.86)}82%{opacity:0;transform:translate(6.68px,7px) scale(.53)}",
  );
}
