import { family, symbol } from "./badges.mjs";
import { score, trace, drawSlash } from "./score.mjs";

family("calendar-week", "star sync");
family("calendar", "x");
{
  const { move } = symbol("ai");
  trace(move, 1, 19, 28);
  trace(move, 2, 46, 12);
  trace(move, 3, 59, 19);
}
{
  const { move } = symbol("code");
  for (const [i, s] of [
    [1, -1],
    [2, 1],
  ])
    move(
      i,
      `13%{transform:translateX(${-s * 0.24}px) scaleY(.58)}32%{transform:translateX(${s * 0.29}px) scaleY(1.04)}51%{transform:translateX(${-s * 0.21}px) scaleY(.69)}72%{transform:translateX(${s * 0.18}px)}`,
    );
}
{
  const { move } = symbol("dollar");
  trace(move, 1, 18, 36);
  trace(move, 2, 52, 12);
  trace(move, 3, 64, 12);
}
{
  const { move } = symbol("exclamation");
  trace(move, 3, 16, 37);
  trace(move, 1, 39, 14);
  move(
    2,
    "14%,53%{transform:scale(.24)}63%{transform:scale(1.09)}73%{transform:scale(.68)}",
  );
}
{
  const { move } = symbol("flame");
  move(
    1,
    "13%{transform:skewX(9deg) scale(.88,.64)}29%{transform:skewX(-6deg) scale(.96,1.04)}43%{transform:skewX(8deg) scale(.79,.71)}56%{transform:skewX(-5deg) scale(.96,1.03)}71%{transform:skewX(4deg) scale(.87,.78)}",
    12,
    14.3,
  );
}
{
  const { move } = symbol("key");
  move(
    [1, 2, 3],
    "13%{transform:rotate(-17deg) scale(.72)}33%{transform:rotate(36deg) scale(.79)}49%{transform:rotate(18deg) scale(.75)}67%{transform:rotate(39deg) scale(.8)}82%{transform:rotate(-8deg) scale(.91)}",
    12,
    12,
  );
}
{
  const { move } = symbol("pause");
  for (const [i, t] of [
    [1, 0],
    [2, 12],
  ])
    move(
      i,
      `${t + 12}%{transform:scaleY(.32)}${t + 29}%{transform:scaleY(1.18)}${t + 46}%{transform:scaleY(.49)}${t + 66}%{transform:scaleY(1.09)}${t + 82}%{transform:none}`,
      12,
      13.8,
    );
}
{
  const { move } = symbol("pin");
  move(
    [1, 2],
    "13%{transform:scale(1.06,.74)}32%{transform:translateY(-1.29px) scale(.81,.89)}49%{transform:scale(1.04,.78)}66%{transform:translateY(-.71px) scale(.91,.96)}82%{transform:scaleY(.91)}",
    12,
    14.5,
  );
}
{
  const { move } = symbol("question");
  trace(move, 1, 18, 33);
  move(
    2,
    "14%,49%{transform:scale(.12)}59%{transform:scale(1.28)}72%{transform:scale(.71)}",
  );
}
{
  const { move } = symbol("share");
  const tip = [
    [0, 14, 11.5, 1.5],
    [14, 12.46, 12.16, 0.97],
    [34, 14.61, 10.97, 1.42],
    [51, 13.21, 11.73, 1.16],
    [73, 14.48, 11.15, 1.52],
    [100, 14, 11.5, 1.5],
  ];
  move(1, tip.map(([t, x, y]) => `${t}%{d:path("M10 13.6Q10 ${y} ${x} ${y}")}`).join(""));
  move(
    2,
    tip
      .map(
        ([t, x, y, r]) =>
          `${t}%{d:path("M${x - r} ${y - r}L${x} ${y}L${x - r} ${y + r}")}`,
      )
      .join(""),
  );
}
{
  const { move } = symbol("spark");
  move(
    [1, 2, 3],
    "13%{transform:rotate(-13deg) scale(.46)}32%{transform:rotate(68deg) scale(1.08)}51%{transform:rotate(96deg) scale(.67)}72%{transform:rotate(192deg)}100%{transform:rotate(180deg)}",
    12,
    12,
  );
}
{
  const { move, ink } = family("camcorder", "clock lock off x");
  move(
    2,
    "14%{transform:scale(.58)}35%{transform:scale(1.24)}52%{transform:scale(.74)}73%{transform:scale(1.13)}",
    8,
    10,
  );
  ink(
    "M5.5 4.39V3.15M7.86 6.75H9.1M5.5 9.11V10.35M3.14 6.75H1.9",
    "0%{opacity:0}14%{opacity:1;transform:rotate(-13deg)}42%{opacity:1;transform:rotate(317deg)}73%{opacity:1;transform:rotate(671deg)}92%,100%{opacity:0;transform:rotate(720deg)}",
    5.5,
    6.75,
    0.91,
  );
}
{
  // Move the iris clear of the badge, then sweep focus and fire once.
  const { move, dot } = family(
    "camera",
    "ai bolt check code cog dollar down exclamation flame heart key lock minus off pause pin plus question search share spark sparkle star sync up x",
    {
      drawing: (body) =>
        body.replace(
          /<path d="M9\.95 8\.75[^>]+\/>/,
          '<circle cx="6.6" cy="7.85" r="1.73" stroke-width="1.16"/>',
        ),
    },
  );
  move(
    2,
    "13%{transform:translate(-.61px,.32px) scale(.83);stroke-width:1.56}29%{transform:translate(.44px,-.42px) scale(1.04);stroke-width:1.04}43%{transform:translate(-.14px,.11px) scale(.88);stroke-width:1.42}53%{transform:scale(.59);stroke-width:3.62}62%{transform:scale(1.1);stroke-width:1.05}77%{transform:scale(.9);stroke-width:1.51}",
    6.6,
    7.85,
  );
  dot(
    11.22,
    6.69,
    0.7,
    "14%{opacity:0}24%{opacity:1}34%{opacity:0}46%{opacity:0;transform:scale(.46)}54%{opacity:1;transform:scale(1.19)}68%{opacity:0;transform:scale(.53)}",
  );
}

{
  const { move } = family("candle", "heart");
  move(
    1,
    "12%{transform:skewX(16deg) scale(.74,.65)}25%{transform:skewX(-9deg) scale(.91,1.08)}39%{transform:skewX(12deg) scale(.84,.76)}54%{transform:skewX(-15deg) scale(.82,.99)}68%{transform:skewX(9deg) scale(.86,.73)}82%{transform:skewX(-6deg) scale(.98,1.05)}",
    12,
    9.5,
  );
}
{
  const { carry } = family("candy-cane", "heart star");
  carry(
    "14%{transform:translate(-.49px,.42px) rotate(8deg)}33%{transform:translate(.69px,-.57px) rotate(-13deg)}49%{transform:rotate(6deg)}68%{transform:translate(.61px,-.37px) rotate(-8deg)}83%{transform:rotate(4deg)}",
    8,
    8,
  );
}
{
  const { move, carry } = family("candy", "heart star");
  carry(
    "14%{transform:rotate(-9deg) scale(.9)}33%{transform:rotate(13deg)}49%{transform:rotate(-11deg) scale(.89)}68%{transform:rotate(7deg) scale(.98)}",
    8,
    8,
  );
  for (const [i, x, y, t] of [
    [2, 15.22, 8.11, 0],
    [3, 8.11, 15.22, 6],
  ])
    move(
      i,
      `${12 + t}%{transform:scale(.69)}${29 + t}%{transform:scale(1.08)}${47 + t}%{transform:scale(.67)}${68 + t}%{transform:scale(1.02)}`,
      x,
      y,
    );
}
{
  const { move } = family("candy-jar", "heart plus", {
    drawing:
      '<path d="M7.2 13.93H5.11Q2.31 13.93 2.31 11.13V7.55Q2.31 4.75 5.11 4.75H10.89Q13.69 4.75 13.69 7.55"/><rect x="3.68" y="1.98" width="8.64" height="2.77" rx="1.29"/><circle cx="5.39" cy="10.82" r=".98"/><circle cx="8.06" cy="7.84" r=".79"/>',
  });
  move(
    2,
    "13%{transform:scaleY(.82)}32%{transform:translateY(-.58px) rotate(4deg)}46%{transform:scaleY(.86)}66%{transform:translateY(-.52px) rotate(-3deg)}",
    8,
    4.75,
  );
  move(
    3,
    "16%{transform:translateY(.48px) scaleY(.77)}35%{transform:translate(-.16px,-2.36px) scale(.87)}51%{transform:translateY(.61px) scaleY(.72)}70%{transform:translate(.04px,-1.4px) scale(.89)}",
  );
  move(
    4,
    "15%{transform:translate(.46px,.83px)}34%{transform:translate(.61px,-.29px) scale(.79)}53%{transform:translate(-.03px,.66px)}69%{transform:translate(.51px,-.16px) scale(.92)}",
  );
}
{
  const { move, mask } = score("captions-off", 2750);
  trace(move, 1, 18, 19);
  trace(move, 2, 38, 22);
  drawSlash({ move, mask }, 4, 58, 26);
}
{
  const { move, carry, ink } = family("car", "alert", {
    drawing:
      '<path d="M3.43 7.04H12.24M7.51 3.06V7.04"/><path d="M3.31 11.57H2.94Q1.4 11.57 1.4 10.05V8.65Q1.4 7.04 3.43 7.04L4.66 4.27Q5.21 3.06 6.42 3.06H8.78Q9.98 3.06 10.67 4.15L12.24 7.04Q13.61 7.04 14.08 7.82M6.53 11.57H8.73"/><circle cx="4.92" cy="11.57" r="1.61"/>',
  });
  carry(
    "13%{transform:translate(-.28px,.64px) rotate(-3deg)}34%{transform:translate(1.14px,-.61px) rotate(4deg)}49%{transform:translate(.53px,.34px)}68%{transform:translate(-.25px,-.32px) rotate(-4deg)}",
    4.92,
    11.57,
    { includeExtras: true },
  );
  move(
    3,
    "13%{transform:scaleY(.77)}31%{transform:scaleY(1.06)}51%{transform:scaleY(.84)}68%{transform:none}",
    4.92,
    11.57,
  );
  ink(
    "M4.92 11.57H6.13",
    "0%{opacity:0}14%{opacity:1;transform:rotate(-18deg)}41%{opacity:1;transform:rotate(333deg)}72%{opacity:1;transform:rotate(670deg)}94%,100%{opacity:0;transform:rotate(720deg)}",
    4.92,
    11.57,
    0.87,
  );
}
