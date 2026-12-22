import { score } from "./score.mjs";

{
  const { carry, ink } = score("glass", 2480);
  // Tilt the stem for a toast. Two short clinks break away from
  // the outer side of the rim at the point of contact.
  carry(
    "16%{transform:translate(-.73px,.67px) rotate(-9deg)}37%{transform:translate(-.62px,-1.31px) rotate(16deg) scale(.91)}49%{transform:rotate(6deg)}61%{transform:translate(-.4px,-.94px) rotate(14deg) scale(.93)}78%{transform:rotate(-5deg)}",
    12,
    16,
  );
  for (const t of [31, 55]) {
    ink(
      "M20 2.45l1.68 -1.13M21.75 5.65l1.85 .14",
      `${t}%{opacity:0;transform:scale(.15)}${t + 7}%{opacity:1;transform:none}${t + 16}%{opacity:0;transform:scale(1.08)}`,
      19,
      5,
      1.39,
    );
  }
}
{
  const { carry, dot } = score("glass-champagne", 2570);
  // The flute rises as three strings of bubbles reach the lip.
  carry(
    "16%{transform:translateY(.94px)}39%,58%{transform:translateY(-1.26px)}78%{transform:translateY(.61px)}",
    12,
    12,
    { includeExtras: true },
  );
  for (const [t, x, d, r] of [
    [7, 11.33, 1.52, 0.91],
    [26, 12.8, -1.77, 0.76],
    [46, 11.76, 1.1, 1.02],
  ]) {
    dot(
      x,
      12.04,
      r,
      `${t}%{opacity:0;transform:scale(.32)}${t + 8}%{opacity:1;transform:translate(.04px,-1.07px)}${t + 21}%{opacity:1;transform:translate(${d * 0.55}px,-2.15px)}${t + 27}%{opacity:0;transform:translate(${d}px,-2.63px)}`,
    );
  }
}
{
  const { carry, ink, dot } = score("glass-cocktail", 2520);
  // Set a pick across the rim. The olive sits on its lower end.
  carry(
    "18%{transform:rotate(-6deg)}41%{transform:translateY(.67px) rotate(7deg)}64%{transform:rotate(-3deg)}81%{transform:rotate(3deg)}",
    12,
    15,
    { includeExtras: true },
  );
  const place =
    "12%{transform:rotate(-22deg) scale(.18);opacity:0}28%{opacity:1}42%{transform:rotate(7deg)}53%{transform:rotate(-5deg)}64%{transform:none;opacity:1}81%,100%{transform:rotate(-22deg) scale(.18);opacity:0}";
  ink("M12 10L18 1.67", place, 12, 10, 1.35);
  dot(12, 10, 1.29, place);
}
{
  const { carry, move } = score("glass-full", 2630);
  // Return past level twice. The liquid lags the change of direction
  // and meets the two side walls on every pose.
  carry(
    "15%{transform:rotate(-11deg)}35%{transform:rotate(16deg)}56%{transform:rotate(-13deg)}74%{transform:rotate(8deg)}88%{transform:rotate(-3deg)}",
    12,
    15,
  );
  const slosh = [
    [0, 10, 10, 6, 14],
    [18, 7.28, 10, 7.14, 11],
    [39, 10, 6.17, 9, 5.8],
    [59, 6.46, 10, 5.31, 9.8],
    [76, 10, 7.61, 9.12, 6.37],
    [89, 9.26, 10, 6.23, 11.74],
    [100, 10, 10, 6, 14],
  ];
  move(
    4,
    slosh
      .map(
        ([t, l, r, a, b]) =>
          `${t}%{d:path("M${6 + (10 - l) / 7} ${l}C10 ${a} 14 ${b} ${18 - (10 - r) / 7} ${r}")}`,
      )
      .join(""),
  );
}
{
  const { dot, carry } = score("glass-gin", 2420);
  carry(
    "16%{transform:rotate(-8deg)}34%{transform:rotate(12deg)}52%{transform:rotate(-11deg)}68%{transform:rotate(7deg)}82%{transform:rotate(-4deg)}",
    12,
    15,
    { includeExtras: true },
  );
  dot(
    12,
    10.06,
    1.34,
    "9%{opacity:0;transform:translateY(-.51px) scale(.22)}19%{opacity:1;transform:translate(2.34px,.01px)}39%{transform:translate(-2.39px,.04px)}57%{transform:translate(2.6px,.21px)}73%{transform:translate(-1.7px,1px);opacity:1}87%{opacity:0;transform:scale(.16)}",
  );
}
