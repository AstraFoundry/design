import { score } from "./score.mjs";
{
  const { move, ink } = score("smart-bulb", 2220, { separateStrokes: true });
  move(4, "14%,45%{transform:scale(1.61)}28%,64%{transform:scale(.56)}", 8, 8);
  move(
    3,
    "11%,42%{transform:translateY(1.42px) scale(.31);opacity:0}29%,64%{transform:none;opacity:1}",
    8,
    6,
  );
  ink(
    "M1.26 6H2.47M2.16 1.8L3.12 2.74M12.88 2.74L13.84 1.8M13.53 6H14.74",
    "36%{opacity:0;transform:scale(.86)}56%,72%{opacity:1;transform:none}87%{opacity:0;transform:scale(1.06)}",
    8,
    6,
    0.89,
  );
}
{
  const { move, ink } = score("smart-glasses", 2210);
  // Transfer the image between lenses without collapsing the rims.
  move(
    4,
    "12%{transform:scale(1.54)}24%,61%{transform:scale(.11);opacity:0}76%{transform:scale(1.51);opacity:1}",
    11.5,
    9.5,
  );
  ink(
    "M3.64 9.5H5.36",
    "17%{opacity:0;transform:scaleX(.05)}32%,54%{opacity:1;transform:none}67%{opacity:0;transform:scaleX(.14)}",
    4.5,
    9.5,
    1.02,
  );
  ink(
    "M10.67 9.5H12.33",
    "24%{opacity:0;transform:scaleX(.07)}41%,54%{opacity:1;transform:none}61%{opacity:0}",
    11.5,
    9.5,
    1.02,
  );
  move(
    3,
    "21%{transform:scaleY(.68)}52%{transform:scaleY(1.38)}73%{transform:scaleY(.91)}",
    8,
    8,
  );
}
{
  const { move, mask } = score("smart-lock", 2330);
  // Enter four digits, then lower the lever. The escutcheon is fixed.
  for (const [j, i] of [1, 4, 3, 2].entries()) {
    const t = 10 + j * 9;
    move(
      i,
      `${t - 7}%{transform:none}${t}%{transform:scale(1.72)}${t + 5}%{transform:scale(.49)}${t + 12}%{transform:none}`,
      i % 2 ? 12 : 15,
      i > 2 ? 9 : 6,
    );
  }
  move(
    6,
    "39%{transform:none}46%{transform:rotate(5deg)}59%,71%{transform:rotate(-29deg)}84%{transform:rotate(4deg)}",
    13.5,
    16,
  );
  mask("lever", 6);
}
{
  const { move, ink } = score("smart-speaker", 2310);
  move(
    1,
    "11%,41%,61%{transform:scale(1.53)}22%,55%,76%{transform:scale(.63)}",
    12,
    6.44,
  );
  move(2, "9%,39%,60%{transform:scale(.6)}21%,47%,67%{transform:scale(1.32)}", 12, 15);
  for (const t of [16, 54])
    ink(
      "M2.46 11Q.7 15 2.46 19M21.54 11Q23.3 15 21.54 19",
      `${t}%{transform:scaleY(.23);opacity:0}${t + 10}%{opacity:1;transform:none}${t + 25}%{opacity:0;transform:scaleY(1.24)}`,
      12,
      15,
      1.26,
    );
}
{
  const { move, reveal } = score("smartphone", 1840);
  move(
    [1, 2],
    [9, 48]
      .map(
        (t) =>
          `${t - 7}%{transform:none}${t}%{transform:rotate(-5deg) scale(.89)}${t + 6}%{transform:rotate(6deg) scale(.89)}${t + 12}%{transform:rotate(-6deg) scale(.89)}${t + 18}%{transform:rotate(5deg) scale(.89)}${t + 27}%{transform:none}`,
      )
      .join(""),
    12,
    12,
  );
  for (const [name, x] of [
    ["v1", 2],
    ["v2", 22],
  ])
    reveal(
      name,
      [6, 45]
        .map(
          (t) =>
            `${t}%{opacity:0;transform:scaleY(.12)}${t + 8}%{opacity:1;transform:scaleY(1.44)}${t + 16}%{opacity:.45;transform:scaleY(.76)}${t + 22}%{opacity:1;transform:scaleY(1.29)}${t + 31}%{opacity:0;transform:scaleY(.08)}`,
        )
        .join(""),
      x,
      12,
    );
}
{
  const { move } = score("smartphone-charging", 2120);
  move(
    2,
    "15%,47%{transform:translateY(1.91px) scale(.69)}28%,61%{transform:translateY(-1px) scale(1.48)}37%,76%{transform:none}",
    12,
    14,
  );
  move(
    1,
    "18%{transform:scaleX(.48)}37%{transform:scaleX(1.24)}69%,79%{transform:scaleX(1.9)}",
    12,
    6,
  );
}
{
  const { move } = score("smartphone-nfc", 2100);
  move(
    [1, 2],
    "17%{transform:translateX(-1.5px)}34%,63%{transform:translateX(.77px)}",
    8.5,
    12,
  );
  for (const i of [3, 4]) {
    const t = 6 + (i - 3) * 13;
    move(
      i,
      [t, t + 35]
        .map(
          (s) =>
            `${s}%{opacity:1;transform:none}${s + 8}%{opacity:0;transform:translateX(.46px)}${s + 10}%{opacity:0;transform:translateX(-1px) scaleY(.34)}${s + 25}%{opacity:1;transform:none}`,
        )
        .join(""),
      12,
      12,
    );
  }
}
{
  const { move } = score("smile", 2090, { separateStrokes: true });
  move(
    1,
    "18%{transform:translateX(.79px)}29%,38%{transform:scale(1.31,.21)}48%{transform:none}76%{transform:scaleY(.16)}84%{transform:none}",
    8.5,
    8.75,
  );
  move(
    2,
    "18%{transform:translateX(.79px)}34%{transform:scale(1.14)}49%{transform:none}76%{transform:scaleY(.16)}84%{transform:none}",
    15.5,
    8.75,
  );
  move(
    3,
    "19%{transform:scale(.65,.51)}35%,55%{transform:scale(1.23,1.49)}73%{transform:scale(.91,.94)}",
    12,
    13.8,
  );
}
{
  const { move } = score("smoke-detector", 2150);
  for (const i of [1, 2]) {
    const t = 5 + (i - 1) * 14;
    move(
      i,
      [t, t + 37]
        .map(
          (s) =>
            `${s}%{opacity:1;transform:none}${s + 7}%{opacity:0;transform:translateY(.47px)}${s + 9}%{opacity:0;transform:translateY(-2.17px) scaleX(.59)}${s + 21}%{opacity:1;transform:none}`,
        )
        .join(""),
      12,
      16,
    );
  }
}
{
  const { move, carry } = score("snail", 2710);
  carry(
    "13%{transform:translate(-2.26px,.49px) scale(.72)}45%{transform:translate(-.53px,.49px) scale(.72)}79%{transform:translate(2.41px,.49px) scale(.72)}",
    12,
    12,
  );
  // Head extends first. Keep the feelers pinned to it while the foot
  // and shell catch up in two shorter contractions.
  const steps = [
    [0, 0, 0],
    [14, -2.29, -0.9],
    [27, 0.48, -0.69],
    [40, 0.13, 1.22],
    [51, -1.55, 0.44],
    [68, 0.32, -0.55],
    [79, 0.23, 0.84],
    [100, 0, 0],
  ];
  move(
    2,
    steps
      .map(
        ([t, h, x]) =>
          `${t}%{d:path("M${2 + x} 21H${17 + h}A3 3 0 0 0 ${20 + h} 18V11.5")}`,
      )
      .join(""),
  );
  move(
    3,
    steps
      .map(([t, h]) => `${t}%{transform:translateX(${h}px) rotate(${-h * 7}deg)}`)
      .join(""),
    20,
    11.5,
  );
  move(
    [1, 4],
    steps
      .map(([t, , x]) => `${t}%{transform:translateX(${x}px) rotate(${x * 19}deg)}`)
      .join(""),
    10,
    14.5,
  );
}
{
  const { move, carry } = score("snowflake", 2520, { separateStrokes: true });
  carry(
    "19%{transform:translate(-1.81px,-2.75px) rotate(16deg) scale(.63)}44%{transform:translate(2.37px,-.49px) rotate(51deg) scale(.69)}69%{transform:translate(-1.67px,2.92px) rotate(97deg) scale(.67)}100%{transform:rotate(120deg)}",
    12,
    12,
  );
  // Grow each opposing pair outward from the same radius.
  for (let i = 0; i < 6; i++) {
    const t = 14 + (i % 3) * 9;
    move(
      4 + i,
      `${t - 9}%{transform:none}${t}%{transform:scale(.08)}${t + 24}%{transform:scale(1.17)}${t + 38}%{transform:none}`,
      ...[
        [12, 18.1],
        [6.717, 15.05],
        [6.717, 8.95],
        [12, 5.9],
        [17.283, 8.95],
        [17.283, 15.05],
      ][i],
    );
  }
}
{
  const { move, carry, dot } = score("snowman", 2510);
  carry(
    "23%{transform:rotate(-9deg) scale(.86)}46%{transform:rotate(11deg) scale(.84)}69%{transform:rotate(-5deg) scale(.93)}",
    12,
    14,
  );
  for (const [t, x] of [
    [6, 3.42],
    [24, 20.71],
    [51, 4.15],
  ])
    dot(
      x,
      3,
      1.05,
      `${t}%{opacity:0;transform:translateY(-1px)}${t + 7}%{opacity:1}${t + 35}%{opacity:0;transform:translateY(13px)}`,
    );
  for (const i of [1, 2])
    move(
      i,
      `${14 * i}%{transform:scale(.47)}${14 * i + 21}%{transform:scale(1.36)}${14 * i + 37}%{transform:none}`,
      12,
      9.5 + i * 4,
    );
}
{
  const { move } = score("soap", 2300);
  for (const [i, x, y, t] of [
    [2, 6, 3.5, 9],
    [3, 11, 3, 31],
  ]) {
    move(
      i,
      `${t}%{transform:translateY(.52px) scale(.67)}${t + 14}%{transform:translate(-.91px,-.64px) scale(1.14);opacity:1}${t + 22}%{transform:translate(-1px,-1.31px) scale(.12);opacity:0}${t + 24}%{transform:translateY(1.69px) scale(.21);opacity:0}${t + 38}%{opacity:1;transform:none}`,
      x,
      y,
    );
  }
  move(
    4,
    "21%{transform:translateX(1.54px) scaleX(.46)}44%{transform:translateX(-1.31px) scaleX(.73)}69%{transform:translateX(.84px)}",
    8,
    10,
  );
}
{
  const { carry } = score("soccer-ball", 2290);
  // Keep rotation on the ball, not on the ground-space squash.
  carry(
    "14%{transform:translate(-3.31px,3.75px) scale(.65,.56) rotate(11deg)}36%{transform:translate(-1.28px,-4.54px) scale(.57) rotate(104deg)}54%{transform:translate(1.31px,4.41px) scale(.64,.53) rotate(204deg)}67%{transform:translate(2.57px,.67px) scale(.65) rotate(264deg)}78%{transform:translate(2.8px,3.52px) scale(.68,.6) rotate(313deg)}100%{transform:translate(0,0) scale(1) rotate(360deg)}",
    12,
    12,
  );
}
{
  const { move } = score("socket", 2050, { separateStrokes: true });
  move(
    [1, 2],
    "17%{transform:translateY(-.57px) scaleY(.47)}36%,58%{transform:translateY(1.32px) scaleY(1.19)}75%{transform:scaleY(.86)}",
    12,
    10.25,
  );
  move(
    3,
    "21%{transform:scale(.23)}47%{transform:translateY(.92px) scale(1.33)}61%{transform:scale(.73)}",
    12,
    16,
  );
}
{
  const { move } = score("sofa", 2190);
  // Cushion compression changes the seat height between the armrests.
  const poses = [
    [0, 0],
    [19, -1.34],
    [35, 2.88],
    [49, -0.79],
    [62, 1.47],
    [77, -0.56],
    [100, 0],
  ];
  move(
    3,
    poses
      .map(
        ([t, y]) =>
          `${t}%{d:path("M2 17V11A2 2 0 0 1 6 11V13Q12 ${13 + 1.71 * y} 18 13V11A2 2 0 0 1 22 11V17A1 1 0 0 1 21 18H3A1 1 0 0 1 2 17Z")}`,
      )
      .join(""),
  );
  move(
    1,
    poses.map(([t, y]) => `${t}%{transform:scaleY(${1 - y * 0.11})}`).join(""),
    12,
    9,
  );
}
