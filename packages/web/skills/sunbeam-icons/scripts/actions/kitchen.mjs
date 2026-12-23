import { score } from "./score.mjs";
{
  const { move, dot } = score("cookie", 1780);
  // Deepen the nibble without moving the center of the biscuit.
  const bite = (r) =>
    `d:path("M14.365 2.284A10 10 0 1 0 21.716 9.635A${r} ${r} 0 0 1 14.365 2.284Z")`;
  move(5, `0%,16%,100%{${bite(6.5)}}24%,41%{${bite(5.7)}}48%,71%{${bite(5.23)}}`);
  for (const [x, y, t, dx] of [
    [16, 6, 17, 3.4],
    [17.9, 8, 42, 3.5],
    [15, 6.9, 45, 2.4],
  ]) {
    dot(
      x,
      y,
      0.95,
      `${t}%{opacity:0;transform:none}${t + 11}%{opacity:1;transform:translate(${dx * 0.8}px,-3px)}${t + 29}%{opacity:0;transform:translate(${dx}px,.6px) scale(.28)}`,
    );
  }
}
{
  const { move, ink } = score("cooking-pot", 1870);
  move(
    3,
    "17%{transform:rotate(-5deg)}26%{transform:none}46%{transform:rotate(-12deg)}57%{transform:none}69%{transform:rotate(-6deg)}78%{transform:none}",
    4.75,
    10.12,
  );
  for (const t of [12, 39, 63])
    ink(
      "M20.55 7Q19.6 5.87 21 4.7",
      `${t}%{opacity:0;transform:translateY(1.46px) scale(.26)}${t + 9}%{opacity:.75;transform:none}${t + 22}%{opacity:0;transform:translateY(-2px)}`,
      21,
      6,
      1.35,
    );
}
{
  const { move, carry } = score("cooler", 1880);
  const lift =
    "14%{transform:translateY(1.26px)}40%,58%{transform:translateY(1.82px)}78%{transform:translateY(.63px)}";
  carry(lift);
  move(1, "14%{transform:none}40%,58%{transform:translateY(-3px)}78%{transform:none}");
  const handle = (y, h) => `d:path("M6 ${10 + (y - 4) * 0.31}H10M5 ${y}V${h}H11V${y}")`;
  move(3, `0%,14%,78%,100%{${handle(4, 2)}}40%,58%{${handle(1, -0.4)}}`);
  move(
    2,
    "14%{transform:scaleY(.93)}40%,58%{transform:scaleY(.79)}78%{transform:none}",
    8,
    7,
  );
}
{
  const { move } = score("corn", 1850);
  // Both ends of the cob sit on the husk curve at t=.36 and t=.84.
  // The same parameters are used in all frames, preserving contact under
  // interpolation even when the leaf bends outwards.
  const leaf = (x, y) => {
    const join = (t) => {
      const u = 1 - t;
      return [2 * u * u + 8 * u * t + x * t * t, 14 * u * u + 18 * u * t + y * t * t]
        .map((v) => +v.toFixed(4))
        .join(" ");
    };
    return `d:path("M${join(0.36)}C3 4 10 -.5 13 3C15.7 6 12 9 ${join(0.84)}M2 14Q4 9 ${x} ${y}Q8 14 2 14Z")`;
  };
  move(
    1,
    `0%,100%{${leaf(11, 8)}}16%{${leaf(9, 6.8)}}46%,59%{${leaf(12.54, 10.6)}}77%{${leaf(10.6, 7.7)}}`,
  );
  move(2, "13%{transform:scale(.15)}41%{transform:scale(1.22)}62%{transform:scale(.89)}");
}
{
  const { move } = score("cotton-candy", 1780);
  const puff = (p, q, r) =>
    `d:path("M4 10Q${p} 7 4 5Q5 ${q} 8 ${r}Q12 ${q} 12 5Q${16 - p} 7 12 10ZM5.8 10L8 14L10.2 10")`;
  move(
    1,
    `0%,100%{${puff(0, 1, 2)}}21%{${puff(3.5, 5.9, 5)}}47%{${puff(-1.3, 0.42, 1.64)}}67%{${puff(1, 2, 2.6)}}82%{${puff(-0.51, 0.75, 1.81)}}`,
  );
  move(
    2,
    "21%{transform:translateY(1.46px) scale(.55)}47%{transform:rotate(-18deg)}67%{transform:rotate(7deg)}",
  );
}
{
  const { move, carry, ink } = score("cream-jar", 1900);
  carry("14%{transform:translateY(.55px)}36%,62%{transform:translateY(1.23px)}");
  move(
    2,
    "14%{transform:translateX(.86px)}36%,62%{transform:translate(-.57px,-2.85px) rotate(-5deg)}79%{transform:translateX(-.68px)}",
  );
  ink(
    "M6.11 6.31Q6.91 5.37 8.61 5.29L9.64 6.31",
    "28%,71%{opacity:0;transform:scaleY(.06)}43%,54%{opacity:1;transform:none}",
    8,
    6.31,
    0.94,
  );
}
{
  const { move, ink, carry } = score("croissant", 1870);
  move(
    1,
    "18%{transform:translateX(1.27px)}56%{transform:translateX(-1.17px)}78%{transform:translateX(.46px)}",
  );
  move(
    2,
    "18%{transform:translateX(-1.27px)}56%{transform:translateX(1.17px)}78%{transform:translateX(-.46px)}",
  );
  // Lift the pastry off the tray as the center rises.
  carry(
    "18%{transform:scaleY(.76)}56%{transform:translateY(-.91px) scaleY(1.05)}76%{transform:scaleY(.92)}",
    12,
    19,
  );
  ink(
    "M8 22H16",
    "26%,85%{opacity:0;transform:scaleX(.45)}56%{opacity:.48;transform:none}",
    12,
    22,
    1.45,
  );
}
{
  const { move, dot } = score("cup-soda", 1910);
  move(
    1,
    "21%{transform:rotate(-23deg)}42%,62%{transform:rotate(12deg)}79%{transform:rotate(-6deg)}",
    12.5,
    6.7,
  );
  for (const [x, t] of [
    [9, 0],
    [14.8, 14],
    [11.8, 31],
    [9, 47],
  ])
    dot(
      x,
      17.88,
      0.97,
      `${t}%{opacity:0;transform:scale(.28)}${t + 13}%{opacity:.76;transform:translate(.51px,-1.35px)}${t + 29}%{opacity:.88;transform:translate(-.42px,-3.7px)}${t + 41}%{opacity:0;transform:translateY(-5.6px) scale(.36)}`,
    );
}
