import { family } from "./badges.mjs";
import { score, trace, drawSlash } from "./score.mjs";

family("contract", "lock plus search sparkle sync x");
{
  const { move } = family("control-unit", "alert check cog x", {
    drawing:
      '<path d="M7.27 14H4Q1.61 14 1.61 11.61V4.39Q1.61 2 4 2H11.81Q14.2 2 14.2 4.39V7.3"/><path d="M4.03 5.86H11.65M4.03 10.22H7.51"/><path d="M6.06 4.56V7.16"/><path d="M6.86 8.98V11.46"/>',
  });
  move(
    3,
    "15%{transform:translateX(-1.51px)}34%{transform:translateX(5.08px)}52%{transform:translateX(1.26px)}71%{transform:translateX(3.59px)}",
  );
  move(
    4,
    "18%{transform:none}35%{transform:translateX(-2.57px)}50%{transform:translateX(.35px)}66%{transform:translateX(-1.88px)}82%{transform:translateX(.2px)}",
  );
}
{
  // Chips travel with the bitten edge. Two crumbs break free at the bite.
  const { move, dot } = family("cookie", "check cog x", {
    drawing:
      '<path d="M9 1.72A6.21 6.21 0 1 0 13.34 6.16A3.97 3.97 0 0 1 9 1.72Z"/><circle cx="5.87" cy="5.48" r=".43"/><circle cx="4.85" cy="9.31" r=".41"/><circle cx="8.39" cy="8.1" r=".36"/>',
  });
  move(
    [1, 2, 3, 4],
    "14%{transform:rotate(9deg) scale(.89)}33%{transform:rotate(-21deg) scale(.98)}48%{transform:rotate(7deg) scale(.93)}66%{transform:rotate(-15deg) scale(.97)}81%{transform:rotate(5deg)}",
    7.34,
    7.75,
  );
  dot(
    11.96,
    3.12,
    0.79,
    "12%{opacity:0}22%{opacity:1}38%{opacity:1;transform:translate(.69px,-.83px)}49%,100%{opacity:0;transform:translate(1.68px,-1.62px)}",
  );
  dot(
    13.1,
    4.15,
    0.63,
    "46%{opacity:0}58%{opacity:1}69%{opacity:1;transform:translate(.48px,-.93px)}81%,100%{opacity:0;transform:translate(1.05px,-2.11px)}",
  );
}
{
  // The lid rattles against alternate sides of the rim.
  const { move, dot } = family("cooking-pot", "clock", {
    drawing:
      '<path d="M2.97 7.91V11.53Q2.97 13.79 5.23 13.79H7.28M1.27 7.91H14.72"/><path d="M3.09 7.91Q3.94 4.56 8 4.56Q12.06 4.56 12.91 7.91M8 4.56V2.92"/>',
  });
  move(
    2,
    "13%{transform:translateY(-.514px) rotate(-6deg)}21%{transform:none}38%{transform:translateY(-.937px) rotate(11deg)}49%{transform:none}61%{transform:translateY(-.684px) rotate(-8deg)}70%{transform:none}80%{transform:translateY(-.343px) rotate(4deg)}88%{transform:none}",
    8,
    7.91,
  );
  for (const [x, t] of [
    [12.3, 5],
    [3.68, 28],
    [12.63, 50],
  ])
    dot(
      x,
      5.9,
      0.57,
      `${t}%{opacity:0}${t + 8}%{opacity:1;transform:translate(${x > 8 ? 0.86 : -0.86}px,-1.21px)}${t + 20}%,100%{opacity:0;transform:translate(${x > 8 ? 1.2 : -1.2}px,-3.31px)}`,
    );
}
{
  const { move } = family("copy", "check plus x", {
    drawing:
      '<path d="M2.08 10.73V4.23Q2.08 1.86 4.45 1.86H10.81"/><path d="M7.27 14H7Q5.1 14 5.1 12.1V7Q5.1 5.1 7 5.1H12.1Q14 5.1 14 7V7.3"/>',
  });
  move(
    1,
    "14%{transform:translate(-.53px,-.53px)}34%{transform:translate(.82px,.82px)}55%{transform:translate(-.62px,-.62px)}74%{transform:translate(.32px,.32px)}",
  );
  move(
    2,
    "15%{transform:translate(-1.43px,-1.43px)}32%{transform:translate(.74px,.74px)}49%{transform:translate(-1.22px,-1.22px)}71%{transform:translate(.38px,.38px)}",
  );
}
{
  const { move } = score("copy-minus", 2470);
  move(
    [1, 3],
    "18%{transform:translate(1.41px,1.41px)}37%{transform:translate(.28px,.28px)}55%{transform:translate(1.51px,.97px)}74%{transform:translate(.17px,.31px)}",
  );
  trace(move, 2, 18, 43);
}
{
  // Wind the floss around the stick, keeping its bottom point fixed.
  const { carry, move } = family("cotton-candy", "heart", {
    drawing:
      '<path d="M4.25 9.1C.79 9.54 1.08 5.83 3.48 5.2C3.63 2.44 6.14 1.32 8.5 2.37C11.84 .91 13.92 4.38 12.53 6.41Q11.86 7.12 10.83 7.01Q10.23 8.5 7.42 9.1Z"/><path d="M4.25 9.1L6.11 14L7.42 9.1"/><path d="M5.56 6.26Q6.25 4.41 8.7 5.25"/>',
  });
  carry(
    "14%{transform:rotate(2deg) scale(.94)}34%{transform:rotate(-6deg)}50%{transform:rotate(2deg) scale(.95)}71%{transform:rotate(-5deg)}",
    6.11,
    14,
  );
  trace(move, 3, 22, 39);
}

{
  // A signal arrives on the left pins and propagates up through the die.
  const { move } = family("cpu", "alert bolt check cog sparkle", {
    drawing:
      '<path d="M7.15 11.56H5.58Q3.73 11.56 3.73 9.71V5.48Q3.73 3.63 5.58 3.63H9.85Q11.7 3.63 11.7 5.48V7.12"/><rect x="6.37" y="6.21" width="2.43" height="2.43" rx=".61"/><path d="M3.73 6.03H1.34M3.73 9.07H1.34"/><path d="M6.04 3.63V1.29M9.39 3.63V1.29"/><path d="M11.7 6.03H14.09"/><path d="M6.04 11.56V13.96"/>',
  });
  for (const [i, t, x, y, axis] of [
    [3, 0, 3.73, 7, "X"],
    [4, 15, 7, 3.63, "Y"],
    [5, 24, 11.7, 7, "X"],
    [6, 31, 6, 11.56, "Y"],
  ])
    move(
      i,
      `${t + 10}%{transform:scale${axis}(.36)}${t + 25}%{transform:scale${axis}(1.14)}${t + 38}%{transform:scale${axis}(.59)}${t + 56}%{transform:none}`,
      x,
      y,
    );
  move(
    2,
    "14%{transform:scale(.66)}32%{transform:rotate(90deg) scale(1.11)}48%{transform:rotate(135deg) scale(.58)}68%{transform:rotate(188deg)}100%{transform:rotate(180deg)}",
  );
}
{
  const { move } = family("crash-sensor", "alert check x", {
    drawing:
      '<path d="M1.71 8.17L3.04 5.16H6.03L7.36 8.17V10.99H1.71ZM1.71 8.17H7.36M2.52 10.99V12.47M6.55 10.99V12.47"/><path d="M11.31 1.78L10.13 4.45L14.17 3.35L12.3 6.35L14.16 7.19"/>',
  });
  move(
    1,
    "14%{transform:translateX(-.48px)}29%{transform:translate(.67px,-1.26px)}37%{transform:translate(-.39px,.38px) rotate(-5deg)}46%{transform:translate(.16px,-.39px) rotate(3deg)}57%{transform:translateX(-.21px)}",
  );
  trace(move, 2, 28, 27);
}
{
  const { move } = family("cream-jar", "check heart plus", {
    drawing:
      '<path d="M7.24 13.98H4.94Q2.5 13.98 2.5 11.54V7.46H13.5"/><path d="M2.5 7.46V5.32Q2.5 4.16 3.66 4.16H12.34Q13.5 4.16 13.5 5.32V7.46Z"/><path d="M4.81 10.68H7.04"/>',
  });
  move(
    2,
    "12%{transform:scaleX(.87)}32%{transform:translateY(-2.31px) rotate(-4deg)}49%{transform:translateY(-2.18px) rotate(4deg)}64%{transform:translateY(-2.29px)}78%{transform:none}88%{transform:scaleX(.93)}",
  );
  trace(move, 3, 26, 29);
}
// Read the magnetic stripe across the full width, then reveal the short
// account line. The payment result has its own ordered pen strokes.
{
  const { move } = family("credit-card", "alert clock cog lock minus sync", {
    drawing:
      '<path d="M7.23 13.04H4.33Q1.55 13.04 1.55 10.26V5.74Q1.55 2.96 4.33 2.96H11.67Q14.45 2.96 14.45 5.74V7.27"/><path d="M1.55 6.31H14.45"/><path d="M4.08 9.81H7.01"/>',
  });
  trace(move, 2, 16, 32);
  trace(move, 3, 49, 22);
}
for (const mark of ["check", "off", "plus", "x"]) {
  const a = score("credit-card-" + mark, 2590, { separateStrokes: mark === "plus" });
  trace(a.move, 1, 16, 32);
  if (mark === "off") drawSlash(a, 3, 43, 34);
  else trace(a.move, 2, 49, 22);
  if (mark === "plus") {
    trace(a.move, 5, 32, 18);
    trace(a.move, 4, 51, 21);
  }
}
{
  // The pastry expands out from the base. The scored seams stay attached.
  const { carry, move } = family("croissant", "heart", {
    drawing:
      '<path d="M2.14 12.85C-.19 7.91 3.23 2.71 8.02 2.71Q12.79 2.71 14.07 7.35Q6.41 6.62 2.14 12.85Z"/><path d="M5.06 3.48L6.83 8.68"/><path d="M10.21 3.06L9.38 7.54"/>',
  });
  carry(
    "14%{transform:scale(.96,.78)}35%{transform:scale(1.04,1.12)}49%{transform:scale(.94,.92)}69%{transform:scale(1.02,1.08)}",
    8,
    12.85,
  );
  trace(move, 2, 22, 27);
  trace(move, 3, 43, 26);
}
{
  const { move } = family("crt-monitor", "alert", {
    drawing:
      '<rect x="1.51" y="2.17" width="12.98" height="9.26" rx="2.02"/><path d="M6.38 11.43V14H3.76M6.38 14H10.22"/><rect x="3.82" y="4.5" width="5.32" height="4.37" rx=".79"/><path d="M11.81 6.27v.24"/>',
  });
  move(
    3,
    "16%{transform:scale(.44,.18)}26%{transform:scale(1,.22)}38%{transform:scale(1,1.08)}51%{transform:scale(1,.81)}67%{transform:scale(1,1.03)}",
  );
  move(
    4,
    "12%,32%{transform:scale(.52)}23%,44%{transform:scale(1.21)}59%{transform:scale(.72)}71%{transform:none}",
  );
}
