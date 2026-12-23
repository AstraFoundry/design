import { score } from "./score.mjs";
{
  const { move, ink } = score("deaf", 2210);
  move(
    2,
    "21%{transform:none}39%{transform:scale(.62)}56%{transform:scale(1.18)}73%{transform:scale(.83)}",
    13,
    10,
  );
  for (const t of [23, 49])
    ink(
      "M1.9 5Q4 7.3 1.9 9.6",
      `${t}%{opacity:0;transform:translateX(-.61px) scale(.54)}${t + 11}%{opacity:1;transform:none}${t + 25}%{opacity:0;transform:translateX(1.57px) scaleY(.81)}`,
      3,
      7,
      1.55,
    );
}
{
  const { carry, ink } = score("decagram", 2260);
  carry(
    "14%{transform:rotate(-12deg) scale(.76)}36%{transform:rotate(98deg) scale(1.01)}56%{transform:rotate(166deg) scale(.93)}72%{transform:rotate(192deg)}86%{transform:rotate(176deg)}100%{transform:rotate(180deg)}",
    12,
    12,
  );
  ink(
    "M12 7Q12 12 7 12Q12 12 12 17Q12 12 17 12Q12 12 12 7Z",
    "16%{opacity:0;transform:scale(.21) rotate(-45deg)}34%{opacity:1;transform:none}52%{opacity:1;transform:scale(.54) rotate(45deg)}68%{opacity:1;transform:scale(.89) rotate(90deg)}85%{opacity:0;transform:scale(.14) rotate(135deg)}",
    12,
    12,
    1.62,
  );
}
{
  const { move } = score("decimal", 2180);
  // The decimal point advances by one place. Lift the digit over
  // the travelling point while the units digit stays on its baseline.
  move(
    3,
    "14%{transform:scale(1.51)}37%,57%{transform:translateX(7.9px)}78%{transform:scale(1.4)}",
    5,
    16,
  );
  move(
    2,
    "19%{transform:translate(-.36px,-3.61px)}37%,57%{transform:translateX(-3.96px)}69%{transform:translate(-2px,-3.42px)}84%{transform:none}",
  );
  move(
    1,
    "19%{transform:translateY(-1px)}38%,55%{transform:translateX(1.37px)}71%{transform:translateY(-1.18px)}",
    17,
    16,
  );
}
{
  const { move, carry } = score("deer", 2500);
  carry(
    "17%{transform:rotate(-9deg) scale(.89)}34%{transform:translateY(1px) scale(.91)}56%{transform:rotate(11deg) scale(.88)}76%{transform:rotate(-4deg) scale(.97)}",
    12,
    12,
  );
  for (const s of [-1, 1]) {
    const t = s < 0 ? 10 : 29;
    move(
      s < 0 ? 7 : 8,
      `${t}%{transform:none}${t + 8}%{transform:rotate(${s * 24}deg)}${t + 16}%{transform:none}${t + 26}%{transform:rotate(${-s * 17}deg)}${t + 36}%{transform:none}`,
      12 + 5 * s,
      6,
    );
  }
  move(
    11,
    "17%{transform:translateX(-1.34px)}39%{transform:scale(1.4)}57%{transform:translateX(1.29px)}76%{transform:none}",
    12,
    15,
  );
}
{
  const { carry, ink } = score("dental", 2210);
  carry(
    "14%{transform:rotate(-7deg) scale(.91)}36%{transform:translate(-1.84px,1px) rotate(6deg) scale(.86)}64%{transform:translate(-1.73px,.72px) scale(.93)}82%{transform:rotate(-4deg)}",
    12,
    12,
  );
  for (const [x, y, t] of [
    [20, 4, 21],
    [21.04, 11, 42],
  ])
    ink(
      `M${x} ${y - 2.31}V${y + 2.31}M${x - 2.31} ${y}H${x + 2.31}`,
      `${t}%{opacity:0;transform:scale(.24) rotate(-45deg)}${t + 14}%{opacity:1;transform:none}${t + 29}%{opacity:0;transform:scale(.46) rotate(45deg)}`,
      x,
      y,
      1.67,
    );
}
{
  const { move, carry } = score("dental-broken", 2320);
  move(
    2,
    "0%,100%{stroke-dasharray:1.23 1.23;stroke-dashoffset:0}13%,21%{opacity:0;stroke-dashoffset:1.19}25%{opacity:1}32%{stroke-dashoffset:.66}48%{stroke-dashoffset:.32}61%{stroke-dashoffset:0}71%{transform:scale(1.31,1.27)}",
    12,
    5.5,
  );
  carry(
    "28%{transform:none}34%{transform:rotate(-6deg)}42%{transform:rotate(5deg)}52%{transform:none}61%{transform:rotate(-7deg)}68%{transform:rotate(5deg)}76%{transform:rotate(-2deg)}",
    12,
    12,
  );
}
{
  const { move, ink } = score("desk", 2360);
  const poses = [
    [0, 6],
    [15, 8.41],
    [38, 3],
    [59, 3],
    [79, 6.51],
    [100, 6],
  ];
  move(
    [1, 4, 5],
    poses.map(([t, y]) => `${t}%{transform:translateY(${y - 6}px)}`).join(""),
  );
  for (const s of [-1, 1])
    move(
      s < 0 ? 2 : 3,
      poses.map(([t, y]) => `${t}%{d:path("M${12 + s * 8} ${y}V19")}`).join(""),
    );
  ink(
    "M5 21.88H19",
    "14%{opacity:0;transform:scaleX(.46)}32%,61%{opacity:1;transform:none}76%{opacity:0;transform:scaleX(.74)}",
    12,
    22,
    1.44,
  );
}
{
  const { carry, move } = score("diabolo", 2530);
  carry(
    "13%{transform:translateY(2px) scale(.8)}32%{transform:translateY(-1.54px) rotate(68deg) scale(.81)}52%{transform:translateY(-2px) rotate(251deg) scale(.75)}69%{transform:translateY(1px) rotate(364deg) scale(.89)}84%{transform:rotate(351deg)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
  move(
    1,
    "18%{transform:scaleY(.49)}51%{transform:scaleY(1.23)}72%{transform:scaleY(.63)}",
    12,
    6,
  );
}
{
  const { move } = score("diaper", 2190);
  for (const s of [-1, 1]) {
    const t = s < 0 ? 2 : 21;
    move(
      s < 0 ? 3 : 2,
      `${t}%{transform:none}${t + 14}%{transform:rotate(${s * 37}deg)}${t + 26}%{transform:rotate(${s * 6}deg) scaleX(1.84)}${t + 40}%{transform:scaleX(1.34)}${t + 61}%{transform:none}`,
      12 + 9 * s,
      9,
    );
  }
  move(
    [1, 4, 5],
    "16%{transform:none}39%,61%{transform:scaleY(1.13)}79%{transform:scaleY(.91)}",
    12,
    9,
  );
}
{
  const { carry, move } = score("disabled", 2400);
  carry(
    "12%{transform:translateX(-2px) scale(.91)}43%{transform:translateX(2.72px) scale(.94)}58%{transform:translateX(2.91px) scale(.94)}85%{transform:translateX(-.5px)}",
    12,
    20,
  );
  move(
    4,
    "12%{transform:rotate(-19deg)}43%,58%{transform:rotate(23deg)}85%{transform:rotate(-7deg)}",
    9,
    16,
  );
  move(
    3,
    "11%{transform:rotate(29deg)}31%{transform:rotate(-15deg)}55%{transform:none}78%{transform:rotate(22deg)}",
    11,
    11,
  );
}
