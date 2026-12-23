import { score, trace } from "./score.mjs";

{
  const { move, carry } = score("sandwich", 2070, { separateStrokes: true });
  // Squeeze the bread against its filling. The crust and cheese share
  // the lower edge of the filling throughout the compression.
  move(
    1,
    "19%{transform:scaleY(.55)}39%{transform:scaleY(1.23)}58%{transform:scaleY(.76)}76%{transform:scaleY(1.11)}",
    12,
    11.223,
  );
  move(
    [2, 3, 4],
    "25%{transform:scaleY(.61)}45%{transform:scaleY(1.12)}63%{transform:scaleY(.76)}83%{transform:scaleY(1.04)}",
    12,
    15,
  );
  carry(
    "19%{transform:translateY(1px) scale(.96)}41%{transform:translateY(-1.17px) scale(.91) rotate(-6deg)}63%{transform:translateY(.75px) scale(.92) rotate(4deg)}",
    12,
    12,
  );
}
{
  const { move, carry } = score("satellite", 2520);
  carry(
    "20%{transform:rotate(-29deg) scale(.8)}49%{transform:rotate(15deg) scale(.77)}69%{transform:rotate(28deg) scale(.8)}",
    11.85,
    11.8,
  );
  move(
    1,
    [11, 45]
      .map(
        (t) =>
          `${t}%{opacity:0;transform:scale(.62)}${t + 13}%{opacity:1;transform:scale(1)}${t + 29}%{opacity:0;transform:scale(1.32)}`,
      )
      .join("") + "76%{opacity:0;transform:scale(.68)}",
    11.85,
    11.8,
  );
}
{
  const { move, mask } = score("satellite-dish", 2170);
  move(
    [1, 4],
    "16%{transform:rotate(-22deg) scale(.91)}38%{transform:rotate(9deg) scale(.95)}57%{transform:rotate(-6deg)}76%{transform:none}",
    8.5,
    15.5,
  );
  mask(1, 4);
  for (let i = 2; i <= 3; i++) {
    const start = 16 + (3 - i) * 13;
    move(
      i,
      [start, start + 33]
        .map(
          (t) =>
            `${t - 9}%{opacity:1;transform:none}${t}%{opacity:0;transform:scale(.61)}${t + 2}%{opacity:0;transform:scale(1.05)}${t + 15}%{opacity:1;transform:none}`,
        )
        .join(""),
      12,
      12,
    );
  }
}
{
  const { move } = score("save", 1970);
  move(
    1,
    "21%{transform:translateX(2.02px)}39%{transform:translateX(-1.24px)}58%{transform:none}",
    11,
    3,
  );
  move(
    2,
    "19%{transform:scaleY(.48)}41%{transform:scaleY(1.28)}66%{transform:scaleY(.86)}",
    12,
    21,
  );
}
{
  const { move, mask } = score("save-all", 2180);
  move(
    [1, 3],
    "19%{transform:translate(-2.73px,-2.73px) scale(.79)}42%{transform:translate(.78px,.78px)}63%{transform:translate(-1px,-1px) scale(.86)}79%{transform:none}",
    14.5,
    14.5,
  );
  mask("front", 3);
  trace(move, 2, 21, 43);
}
{
  const { carry, ink } = score("saw", 2290);
  carry(
    "14%,48%{transform:translate(-2.34px,1px) rotate(-9deg) scale(.61)}31%,64%{transform:translate(2.61px,-1px) rotate(-9deg) scale(.61)}80%{transform:translate(-1.49px,.6px) rotate(-6deg) scale(.75)}",
    8,
    8,
  );
  ink(
    "M6.8 10.44L13.4 7.5",
    "12%{opacity:0}21%,68%{opacity:1}80%{opacity:0}",
    10,
    9,
    1.04,
  );
}
{
  const { carry, move, ink } = score("saxophone", 2090);
  carry(
    "13%{transform:rotate(-9deg) scale(.9)}35%{transform:rotate(9deg) scale(.91)}57%{transform:rotate(-6deg) scale(.93)}79%{transform:rotate(6deg) scale(.89)}",
    8,
    8,
  );
  move(2, "12%,42%,68%{transform:scale(1.68)}28%,55%,82%{transform:scale(.56)}", 4, 8);
  for (const t of [11, 46])
    ink(
      "M10 2.64l-.72 -.85M12 2.05v-.9M14 2.64l.74 -.85",
      `${t}%{opacity:0;transform:translateY(2.25px) scale(.36)}${t + 16}%{opacity:1;transform:translateY(.74px) scale(.93)}${t + 33}%{opacity:0;transform:none}`,
      12,
      3,
      1.17,
    );
}
{
  const { move } = score("scale-3d", 2190, { separateStrokes: true });
  const steps = [
    [0, 0],
    [23, 4.44],
    [44, 3.21],
    [60, -0.76],
    [78, 1.18],
    [100, 0],
  ];
  move(1, steps.map(([t, q]) => `${t}%{transform:translateY(${q}px)}`).join(""));
  move(2, steps.map(([t, q]) => `${t}%{transform:translateX(${-q}px)}`).join(""));
  move(
    3,
    steps
      .map(
        ([t, q]) =>
          `${t}%{d:path("M5 ${9.75 + q}V16.75A2.25 2.25 0 0 0 7.25 19H${14.25 - q}")}`,
      )
      .join(""),
  );
  move(
    4,
    steps
      .map(([t, q]) => `${t}%{d:path("M5.7 18.3L${12 - q * 0.56} ${12 + q * 0.56}")}`)
      .join(""),
  );
}
{
  const { move } = score("scaling", 2020);
  move(
    2,
    "22%{transform:translate(-2.46px,2.46px) scale(.72)}45%{transform:scale(.71)}62%{transform:scale(.68)}",
    21,
    3,
  );
  move(
    1,
    "19%{transform:scale(.66)}48%,61%{transform:scale(1.29)}82%{transform:scale(.86)}",
    7,
    17,
  );
}
{
  const { carry, ink } = score("scalpel", 2150);
  // The tip follows the incision from right to left.
  carry(
    "20%{transform:translate(4.16px,-4.16px) scale(.53)}58%{transform:translate(-3px,3px) scale(.69)}74%{transform:translate(-2px,1px) scale(.71)}",
    12,
    12,
  );
  ink(
    "M11.09 12.11L2.39 20.49",
    "18%{opacity:0;transform:scale(.01)}24%{opacity:1}58%{opacity:1;transform:none}77%{opacity:0}",
    11.09,
    12.11,
    1.42,
  );
}
{
  const { move } = score("scarf", 2440, { separateStrokes: true });
  // Keep the knot pinned. Curve both sides of the hanging end with
  // the fringe at slightly different phases.
  const poses = [
    [0, 0],
    [18, -2.38],
    [43, 0.82],
    [62, -2.1],
    [83, 0.51],
    [100, 0],
  ];
  move(4, poses.map(([t, x]) => `${t}%{d:path("M21 8.2Q21 15 ${21 + x} 20")}`).join(""));
  move(
    3,
    poses
      .map(
        ([t, x]) =>
          `${t}%{d:path("M${13 + x} 20l${x * 0.23} 2M16 6H8M17 12.1Q17 16 ${17 + x} 20l${x * 0.23} 2M${17 + x * 0.58} 18h4M${17 + x} 20H${9 + x}l${x * 0.23} 2")}`,
      )
      .join(""),
  );
}
