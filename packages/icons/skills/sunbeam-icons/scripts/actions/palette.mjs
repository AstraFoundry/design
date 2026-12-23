import { score } from "./score.mjs";
{
  const { move, mask } = score("color-filter", 2440);
  // Stack the lenses on a shared axis, then separate them. Each
  // underlying circumference is clipped by every lens above it.
  move(
    1,
    "10%{transform:translateY(-.83px)}32%,51%{transform:translateY(4px)}69%{transform:translateY(-.72px)}83%{transform:translateY(.45px)}",
    12,
    8,
  );
  for (const s of [1, -1]) {
    const t = s > 0 ? 21 : 12;
    move(
      s > 0 ? 2 : 3,
      `${t}%{transform:translate(${-0.7 * s}px,.27px)}${t + 22}%,52%{transform:translate(${4 * s}px,-4px)}${78 - t / 3}%{transform:translate(${-0.76 * s}px,.39px)}86%{transform:translate(${0.35 * s}px,-.31px)}`,
    );
  }
  mask("disc0", 1);
  mask("disc1", 2);
}
{
  const { move, ink } = score("color-picker", 2370);
  move(
    [1, 2],
    "17%{transform:translate(2px,-.6px) rotate(5deg)}31%,47%{transform:translate(3.54px,-1.81px) rotate(-10deg) scale(.87)}59%{transform:translate(2.74px,-2.35px) rotate(-6deg) scale(.87)}74%{transform:translate(.38px,-.32px) scale(.94)}",
    4,
    20,
  );
  // The meniscus climbs the pipette before it releases one drop.
  ink(
    "M7 17L12 12",
    "9%{opacity:0;transform:translate(1px,1px) scale(.12)}17%{opacity:1;transform:translate(2px,-.6px) rotate(5deg) scale(.42)}31%{opacity:1;transform:translate(3.54px,-1.81px) rotate(-10deg) scale(.84)}45%{opacity:0;transform:translate(3.54px,-1.81px) rotate(-10deg) scale(.28)}",
    4,
    20,
    1.59,
  );
  ink(
    "M7.54 18.9Q4.78 22.32 7.54 22.32Q10.3 22.32 7.54 18.9Z",
    "46%{opacity:0;transform:translateY(-1px) scale(.2)}56%{opacity:1;transform:none}68%{opacity:0;transform:translateY(1px) scale(1.43,.46)}",
    7.54,
    21,
    1.55,
  );
}
{
  const { move, mask } = score("color-swatch", 2580);
  // All three leaves turn around the rivet. Keep their full outlines
  // behind the masking leaves so no truncated edge can swing into view.
  move(
    1,
    "16%{transform:rotate(-5deg)}34%,53%{transform:rotate(-26deg)}72%{transform:rotate(3deg)}83%{transform:rotate(-2deg)}",
    17,
    17,
  );
  move(
    2,
    "12%{transform:rotate(-6deg)}34%,53%{transform:rotate(19deg)}69%{transform:rotate(-6deg)}84%{transform:rotate(3deg)}",
    17,
    17,
  );
  move(
    3,
    "9%{transform:rotate(-4deg)}34%,48%{transform:rotate(64deg)}64%{transform:rotate(-4deg)}79%{transform:rotate(4deg)}",
    17,
    17,
  );
  mask("fan0", 1);
  mask("fan1", 2);
}
for (const left of [true, false]) {
  const { move, ink } = score("column-insert-" + (left ? "left" : "right"), 2240);
  const x = left ? 7 : 17;
  move(
    [2, 3],
    "15%{transform:rotate(-18deg) scale(1.25)}32%,69%{transform:rotate(90deg) scale(.23);opacity:0}80%{transform:rotate(90deg) scale(1.11);opacity:1}100%{transform:rotate(90deg)}",
    x,
    12,
  );
  ink(
    `M${x - 2} 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-14a1 1 0 0 1 1 -1Z`,
    "27%{opacity:0;transform:scale(.21,.15)}43%{opacity:1;transform:scale(1,1.07)}52%,61%{opacity:1;transform:none}74%{opacity:0;transform:scale(.43,.16)}",
    x,
    12,
    2.0833,
  );
  move(
    1,
    `21%{transform:none}39%,61%{transform:translateX(${left ? 1 : -1}px)}79%{transform:none}`,
  );
}
{
  const { move } = score("column-remove", 2160);
  move(
    1,
    "21%{transform:none}36%{transform:scale(1.12,1.07)}57%,65%{opacity:0;transform:scale(.56,.12)}82%{opacity:1;transform:scale(1,1.06)}",
    8,
    12,
  );
}
for (const balanced of [true, false]) {
  const { move } = score(balanced ? "columns-balanced" : "columns-unbalanced", 2390);
  // Transfer a real line of text across the gutter. The right stack
  // shifts down to receive it, or up to release it on the return.
  const flight =
    "15%{transform:scaleX(.55)}39%,59%{transform:translate(10.5px,4px)}81%{transform:scaleX(.67)}";
  if (balanced) {
    move(3, flight, 6.75, 14);
    move(
      [4, 5, 6],
      "24%{transform:translateY(-1px)}41%,57%{transform:none}74%{transform:translateY(.77px)}",
    );
  } else {
    move(
      4,
      "12%{transform:scaleX(.55)}35%,62%{transform:translate(10.5px,-4px)}84%{transform:scaleX(.74)}",
      6.75,
      18,
    );
    move(
      [5, 6],
      "16%{transform:translateY(-1.7px)}41%,58%{transform:none}78%{transform:translateY(-1.3px)}",
    );
  }
  move(
    1,
    "12%{transform:scaleX(.51)}26%{transform:none}66%{transform:scaleX(.63)}82%{transform:none}",
    4,
    6,
  );
  move(
    2,
    "19%{transform:scaleX(.48)}36%{transform:none}72%{transform:scaleX(.43)}93%{transform:none}",
    4,
    10,
  );
}
