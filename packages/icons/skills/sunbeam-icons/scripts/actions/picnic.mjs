import { score, trace } from "./score.mjs";
{
  const { move } = score("pi", 1980);
  // Lay down the curved bar before pulling the two legs from it.
  move(
    1,
    "18%{transform:scaleX(.61)}36%{transform:scaleX(1.04)}54%{transform:none}",
    12,
    4,
  );
  trace(move, 2, 33, 21);
  trace(move, 3, 44, 32);
}
{
  const { carry, ink } = score("pickaxe", 2170);
  // Raise the head about the grip. The right pick meets the stone
  // at the end of each stroke, sending two chips out past the tip.
  carry(
    "16%,53%{transform:translate(-1px,1.1px) rotate(-19deg) scale(.76)}33%,69%{transform:translate(-.5px,.8px) rotate(24deg) scale(.78)}42%,77%{transform:translate(-.62px,.43px) rotate(12deg) scale(.8)}",
    12,
    12,
  );
  for (const [x, y, d] of [
    [17.7, 16.38, "l1.26 1.71"],
    [20.01, 15.34, "l1.78 .91"],
  ])
    ink(
      `M${x} ${y}${d}`,
      [33, 69]
        .map(
          (t) =>
            `${t}%{opacity:0;transform:translate(-.61px,-1px) scale(.36)}${t + 5}%{opacity:1;transform:none}${t + 16}%{opacity:0;transform:translate(.5px,1.67px) scale(.58)}`,
        )
        .join(""),
      x,
      y,
      1.31,
    );
}
{
  const { move, carry } = score("picnic-basket", 2190, { separateStrokes: true });
  // Straighten the folded handle before lifting the basket.
  move(
    2,
    '0%,100%{d:path("M4 7C4 1 12 1 12 7")}19%{d:path("M4 7C4 5.47 12 5.47 12 7")}36%{d:path("M4 7C4 .35 12 .35 12 7")}76%{d:path("M4 7C4 3.3 12 3.3 12 7")}',
  );
  carry(
    "29%{transform:none}43%{transform:translateY(-.65px) rotate(-8deg) scale(.89)}58%{transform:translateY(-.74px) rotate(8deg) scale(.9)}76%{transform:translateY(.34px)}",
    8,
    7,
  );
}
{
  const { move } = score("picture-in-picture", 2180);
  // Slide the inset along the lower edge, then expand from the corner.
  move(
    1,
    "16%{transform:translate(-.6px,.31px) scale(.87)}35%{transform:translateX(-5.2px)}55%,67%{transform:translate(-2.5px,-1.51px) scale(1.81,1.77)}84%{transform:translate(.13px,.16px) scale(.89)}",
    14.5,
    13.5,
  );
}
{
  const { move } = score("pie", 2410, { separateStrokes: true });
  for (const [i, x] of [
    [1, 7],
    [2, 12],
    [3, 17],
  ]) {
    const t = (i - 1) * 9;
    move(
      i,
      [t, t + 39]
        .map(
          (k) =>
            `${k + 7}%{transform:translateY(-.27px);opacity:0}${k + 11}%{transform:translateY(3.68px) scale(.57);opacity:0}${k + 21}%{transform:translateY(1.72px);opacity:1}${k + 33}%{transform:none}`,
        )
        .join(""),
      x,
      5,
    );
  }
}
{
  const { move, ink } = score("piggy-bank", 2230);
  // The coin narrows as it drops into the slot. Keep the ear clear.
  ink(
    "M14.13 3.2a1.84 1.84 0 1 1 3.68 0a1.84 1.84 0 1 1-3.68 0",
    "9%{opacity:0;transform:scale(.26)}21%{opacity:1;transform:none}35%{transform:translate(-2.45px,1.24px) scale(.32,.71)}45%{opacity:0;transform:translate(-3.23px,3.14px) scale(.14)}",
    15.97,
    3.2,
    1.41,
  );
  move(
    1,
    "25%{transform:translateY(2.49px) scaleX(1.36)}48%{transform:scaleX(.72)}71%{transform:none}",
    11,
    9,
  );
  move(
    [2, 3, 5],
    "25%{transform:scaleY(.72)}48%{transform:scaleY(1.025)}64%{transform:scaleY(.91)}",
    11,
    17.9,
  );
}
{
  const { move } = score("pilcrow", 1910, { separateStrokes: true });
  move(
    1,
    "21%{transform:scale(.74)}42%{transform:scale(1.08)}61%{transform:none}",
    13,
    3,
  );
  trace(move, 2, 32, 21);
  trace(move, 3, 61, 18);
}
{
  const { carry } = score("pill", 2020);
  // Roll along the diagonal without reducing a capsule to a hairline.
  carry(
    "15%{transform:translate(-2.15px,2.15px) scale(.72)}36%{transform:translate(-.92px,-.82px) rotate(56deg) scale(.72)}66%{transform:translate(2.21px,-2.21px) rotate(143deg) scale(.67)}84%{transform:rotate(186deg) scale(.9)}100%{transform:rotate(180deg)}",
    12,
    12,
  );
}
{
  const { move } = score("pill-bottle", 1900);
  move(
    2,
    "16%{transform:translateY(2px) rotate(-6deg)}39%,56%{transform:translate(-2.32px,.61px) rotate(13deg) scale(.88)}73%{transform:translateY(3.48px)}85%{transform:translateY(1.74px)}",
    12,
    4,
  );
  move(
    1,
    "22%{transform:scale(.66)}43%{transform:scale(1.43)}67%{transform:scale(.87)}",
    12,
    16,
  );
}
{
  const { move, mask } = score("pills", 2200);
  // Separate the scored tablet and capsule along opposite arcs.
  move(
    [1, 3],
    "16%{transform:translate(-.51px,-.38px) rotate(12deg)}39%{transform:translate(-1.36px,5.86px) rotate(-24deg) scale(.65)}57%{transform:translate(.23px,8.51px) rotate(28deg) scale(.76)}78%{transform:translateY(2.62px) rotate(-10deg)}",
    8.25,
    8.25,
  );
  mask("cap", 3);
  move(
    [2, 4],
    "16%{transform:translate(.46px,.49px) rotate(19deg)}39%{transform:translate(1.44px,-5.3px) rotate(93deg) scale(.74)}57%{transform:translate(.23px,-9.39px) rotate(159deg) scale(.88)}78%{transform:translateY(-2.21px) rotate(62deg)}",
    16.5,
    16.5,
  );
  mask("tab", 4);
}
