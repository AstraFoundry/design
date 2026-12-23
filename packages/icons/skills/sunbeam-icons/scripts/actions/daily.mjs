import { score } from "./score.mjs";
{
  const { move, ink } = score("construction-crane", 2590);
  const stops = [
    [0, 17, 13],
    [17, 18, 15],
    [28, 18, 15],
    [43, 18, 11],
    [61, 15, 11],
    [71, 15, 13],
    [82, 15, 12],
    [100, 17, 13],
  ];
  move(
    4,
    stops.map(([t, x, y]) => `${t}%{d:path("M${x} 9V${y}a2 2 0 1 1 -2 2")}`).join(""),
  );
  // The load shifts horizontally only once it has cleared the ground.
  ink(
    "M14.38 19H17.62V21.5H14.38Z",
    stops
      .map(([t, x, y]) => {
        const dx = (t < 28 ? 18 : t > 71 ? 15 : x) - 18;
        const dy = t < 28 ? 0 : t > 71 ? -2 : y - 15;
        return `${t}%{opacity:${t === 0 || t === 100 ? 0 : 1};transform:translate(${dx}px,${dy}px)}`;
      })
      .join(""),
    16,
    19,
    1.61,
  );
}
{
  const { move, ink } = score("cooker", 2250);
  for (const [j, i] of [3, 1, 2].entries()) {
    const t = 5 + j * 11;
    move(
      i,
      `${t}%{transform:none}${t + 11}%{transform:scale(1.6)}${t + 23}%{transform:none}`,
      9 + j * 3,
      7,
    );
  }
  move(
    5,
    "24%{transform:none}43%,73%{transform:translateY(2.11px) scaleX(1.46)}",
    12,
    15,
  );
  for (const j of [0, 1, 2]) {
    const t = 25 + j * 7;
    ink(
      `M${9 + j * 3} 14.9q1.21 -.93 0 -1.87`,
      `${t}%{opacity:0;transform:scaleY(.26)}${t + 11}%{opacity:1;transform:none}${t + 23}%{opacity:1;transform:skewX(23deg)}${t + 36}%{opacity:0;transform:scaleY(.42)}`,
      9 + j * 3,
      14,
      1.43,
    );
  }
}
{
  const { carry, move } = score("cookie-man", 2490);
  carry(
    "11%{transform:scale(1.09,.79) translateY(2px)}26%{transform:translate(-1.43px,-1.59px) rotate(-16deg) scale(.89)}41%{transform:translateX(-1.15px) scale(1.04,.86)}58%{transform:translate(1.23px,-1.64px) rotate(17deg) scale(.86)}73%{transform:translateX(.95px) scale(1.06,.89)}86%{transform:translateY(-.61px) rotate(-4deg)}",
    12,
    12,
  );
  move(5, "36%{transform:none}46%{transform:scale(1.48,.21)}56%{transform:none}", 14, 7);
  move(
    6,
    "0%,100%{d:path('M12 9Q12 9 12.01 9')}22%,74%{d:path('M10.8 9Q12 10.86 13.2 9')}",
    12,
    9,
  );
}
{
  const { move, ink } = score("credit-card-hand", 2380);
  // Keep both sides of the hand touching the card as it is offered.
  move(
    [1, 2, 3, 4],
    "13%{transform:translate(-1px,-1.38px) rotate(-4deg) scale(.87)}35%,62%{transform:translate(.54px,2.28px) rotate(5deg) scale(.95)}82%{transform:translate(-.59px,-.82px) rotate(-2deg)}",
    12,
    12,
  );
  for (const j of [0, 1]) {
    const t = 23 + j * 13;
    ink(
      `M${15 + j * 3} 8Q${15 + j * 3} 5.42 ${12 + j * 3} 4`,
      `${t}%{opacity:0;transform:scale(.53)}${t + 11}%{opacity:1;transform:none}${t + 23}%{opacity:0;transform:translate(1px,-1px)}`,
      15,
      8,
      1.58,
    );
  }
}
for (const pay of [true, false]) {
  const { move } = score(pay ? "credit-card-pay" : "credit-card-refund", 2320);
  const s = pay ? 1 : -1;
  // The transfer follows the arrow, clearing the card's open corner.
  move(
    pay ? [3, 4] : [5, 6],
    `12%{transform:translateX(${-s * 0.54}px)}27%{opacity:0;transform:translateX(${s * 1.07}px) scale(.62)}31%{opacity:0;transform:translateX(${-s * 2.31}px) scale(.65)}49%{opacity:1;transform:none}65%{opacity:0;transform:translateX(${s * 1.4}px) scale(.55)}68%{opacity:0;transform:translateX(${-s * 2.12}px) scale(.59)}85%{opacity:1;transform:none}`,
    19,
    19,
  );
  move(
    pay ? [5, 6] : [3, 4],
    `12%{transform:translateX(${s * 1.74}px)}29%{transform:translateX(${-s * 0.52}px)}47%{transform:translateX(${s * 1.68}px)}67%{transform:translateX(${-s * 0.51}px)}`,
  );
  move(
    2,
    "13%{transform:translateY(-1.57px)}32%{transform:translateY(1.52px)}49%{transform:translateY(-1.52px)}71%{transform:translateY(1.31px)}",
  );
}
for (const wide of [false, true]) {
  const { move, ink } = score("crop-" + (wide ? "landscape" : "portrait"), 2430);
  const stops = [
    [0, 8, 6],
    [19, 9.76, 8.56],
    [38, 5.52, 8.37],
    [59, 6, 8],
    [78, 8.34, 5.66],
    [100, 8, 6],
  ];
  move(
    1,
    stops
      .map(([t, a, b]) => {
        const [x, y] = wide ? [a, b] : [b, a];
        const r = (v) => +v.toFixed(2);
        return `${t}%{d:path("M${r(12 - x)} ${r(14 - y)}a2 2 0 0 1 2 -2h${r(x * 2 - 4)}a2 2 0 0 1 2 2v${r(y * 2 - 4)}a2 2 0 0 1 -2 2h-${r(x * 2 - 4)}a2 2 0 0 1 -2 -2Z")}`;
      })
      .join(""),
  );
  ink(
    "M10 8V16M14 8V16M8 10H16M8 14H16",
    "11%{opacity:0;transform:scale(.6)}22%,66%{opacity:1;transform:none}76%{opacity:0;transform:scale(.48)}",
    12,
    12,
    1.25,
  );
}
{
  const { move, ink } = score("crutches", 2340);
  move(
    [1, 3, 4, 5],
    "17%{transform:rotate(-21deg)}34%{transform:scaleY(.84)}51%{transform:rotate(23deg)}67%{transform:scaleY(.82)}83%{transform:rotate(-9deg)}",
    12,
    21,
  );
  for (const t of [26, 59])
    ink(
      "M5 18L7.5 20M19 18L16.5 20",
      `${t}%{opacity:0;transform:scale(.48)}${t + 9}%{opacity:1;transform:none}${t + 19}%{opacity:0;transform:scale(1.22)}`,
      12,
      21,
      1.74,
    );
}
{
  const { move, ink } = score("crystal-ball", 2450);
  move(
    3,
    "18%{transform:rotate(-33deg)}48%{transform:rotate(118deg)}71%{transform:rotate(279deg)}87%{transform:rotate(369deg)}100%{transform:rotate(360deg)}",
    12,
    11,
  );
  ink(
    "M12 8Q12 11 9 11Q12 11 12 14Q12 11 15 11Q12 11 12 8Z",
    "9%{opacity:0;transform:scale(.22)}32%{opacity:1;transform:scale(.79) rotate(45deg)}51%{opacity:1;transform:scale(.51) rotate(90deg)}68%{opacity:1;transform:scale(.87) rotate(128deg)}86%{opacity:0;transform:scale(.1) rotate(180deg)}",
    12,
    11,
    1.39,
  );
}
{
  const { move } = score("cube-spark", 2300);
  move(
    [1, 2, 3, 4],
    "16%{transform:translateY(.81px) scale(.94)}35%{transform:translate(-1.81px,-1.36px) scale(.78)}55%{transform:translate(-1.37px,-1.72px) scale(.86)}76%{transform:translate(-.38px,-.61px) scale(.94)}",
    12,
    12,
  );
  move(
    5,
    "16%{transform:scale(.61)}35%{transform:translate(-1.83px,-1.83px) rotate(45deg) scale(1.27)}55%{transform:translate(-1.14px,-1.14px) rotate(90deg) scale(1.12)}76%{transform:rotate(157deg) scale(.72)}100%{transform:rotate(180deg)}",
    19,
    19,
  );
}

{
  const { move, mask } = score("cricket", 2430);
  move(
    [2, 3],
    "17%{transform:rotate(25deg) scale(.77)}34%{transform:rotate(-5deg) scale(.97)}45%{transform:rotate(-15deg) scale(.92)}64%{transform:rotate(8deg) scale(.84)}82%{transform:rotate(-3deg) scale(.96)}",
    17,
    7,
  );
  move(
    1,
    "17%{transform:translate(-3px,.43px)}32%{transform:none}45%{transform:translate(4.61px,-2px)}56%{transform:translate(6px,.72px) scale(1.08,.8)}69%{transform:translate(4.36px,-2.57px)}84%{transform:translate(2px,.68px)}",
    14,
    18,
  );
  mask("ball0", 1);
}
{
  const { carry, move } = score("cup", 2310);
  carry(
    "16%{transform:translateY(1.53px) scale(.89)}37%,51%{transform:translate(-1.18px,.52px) rotate(-17deg) scale(.92)}68%{transform:rotate(9deg) scale(.95)}83%{transform:rotate(-4deg)}",
    12,
    12,
  );
  move(
    4,
    "0%,100%{d:path('M15 5V3L15 3')}25%{d:path('M15 5V2.5L16 2')}36%,53%{d:path('M15 5V2.5L18.31 2.5')}69%{d:path('M15 5V2.5L16.84 1.43')}",
  );
}
{
  const { move, ink } = score("curling", 2450);
  const poses = [
    [0, 0, 1, 1],
    [14, -2.7, 0.86, 0.51],
    [34, -0.19, 0.84, -0.41],
    [52, 3.54, 0.81, -1],
    [69, 2.39, 0.89, -0.36],
    [82, -0.77, 0.95, 0.85],
    [100, 0, 1, 1],
  ];
  move(
    [1, 2],
    poses.map(([t, d, k]) => `${t}%{transform:translateX(${d}px) scale(${k})}`).join(""),
    12,
    19,
  );
  move(
    3,
    poses
      .map(([t, d, k, u]) => {
        const span = 4 * u;
        const r = (v) => +v.toFixed(3);
        return `${t}%{transform:translateX(${d}px) scale(${k});d:path("M${r(12 - span)} 5H${r(12 + span * 0.5)}Q${r(12 + span)} 5 ${r(12 + span)} 7V9")}`;
      })
      .join(""),
    12,
    19,
  );
  ink(
    "M2 21.62H22",
    "7%{opacity:0;transform:scaleX(.14)}31%,62%{opacity:1;transform:none}87%{opacity:0;transform:scaleX(.42)}",
    12,
    21,
    1.43,
  );
}
{
  const { move, carry } = score("currency", 2300);
  carry(
    "13%{transform:rotate(-11deg)}46%{transform:rotate(98deg)}69%{transform:rotate(186deg)}84%{transform:rotate(173deg)}100%{transform:rotate(180deg)}",
    12,
    12,
  );
  move(
    1,
    "14%{transform:scale(.94)}33%{transform:scale(.73)}52%{transform:none}71%{transform:scale(.8)}",
    12,
    12,
  );
  for (const [i, x, y] of [
    [2, 7, 7],
    [3, 17, 7],
    [4, 7, 17],
    [5, 17, 17],
  ]) {
    const point = (d) =>
      [x, y].map((v) => +(12 + Math.sign(v - 12) * d).toFixed(3)).join(" ");
    // Keep the stroke width constant when the four spokes extend.
    const stops = [
      [0, 8, 5],
      [14, 7.1, 4.7],
      [33, 8.22, 3.65],
      [52, 8, 5],
      [71, 8.14, 4],
      [100, 8, 5],
    ];
    move(
      i,
      stops.map(([t, a, b]) => `${t}%{d:path("M${point(a)}L${point(b)}")}`).join(""),
    );
  }
}
