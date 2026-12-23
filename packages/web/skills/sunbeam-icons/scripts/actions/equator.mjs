import { pose, score } from "./score.mjs";
{
  const { move } = score("sparkle-highlight", 2510);
  move(
    1,
    "14%{transform:rotate(-16deg) scale(.53)}33%{transform:rotate(81deg) scale(1.05)}47%{transform:rotate(96deg) scale(.86)}64%{transform:rotate(156deg) scale(.71)}79%{transform:rotate(187deg) scale(1.09)}100%{transform:rotate(180deg)}",
    12,
    12,
  );
  for (const [j, i] of [2, 5, 3, 4].entries()) {
    const t = j * 4;
    move(
      i,
      `${t + 9}%{transform:scale(.91)}${t + 24}%{transform:scale(1.13)}${t + 39}%{transform:scale(.92)}${t + 56}%{transform:scale(1.04)}${t + 71}%{transform:scale(.92)}`,
      12,
      12,
    );
  }
}
{
  // The diaphragm grows out of the bell. A pressure wave separates
  // from it while the handle and mouthpiece recoil together.
  const { carry, ink } = pose(
    "speakerphone",
    2790,
    [
      [0, 3],
      [17, 1.49],
      [31, 3.51],
      [46, 1.34],
      [61, 3.29],
      [77, 2.22],
      [100, 3],
    ],
    (r) => [`M18 ${11 - r}a${r} ${r} 0 0 1 0 ${2 * r}`],
  );
  carry(
    "14%{transform:translate(-2px,.84px) rotate(-8deg) scale(.76)}31%{transform:translate(-2.81px,-1.16px) rotate(-11deg) scale(.8)}46%{transform:translate(-1.46px,.9px) rotate(6deg) scale(.79)}61%{transform:translate(-2.96px,-.67px) rotate(-7deg) scale(.81)}79%{transform:rotate(3deg) scale(.91)}",
    12,
    12,
  );
  for (const t of [17, 48])
    ink(
      "M20 6Q24 10 20 14",
      `${t}%{opacity:0;transform:translate(-1.64px,.7px) scale(.54)}${t + 12}%{opacity:.84;transform:translate(-.61px,-.34px) scale(.91)}${t + 23}%{opacity:0;transform:translate(.57px,-.91px) scale(1.13)}`,
      21,
      10,
      1.67,
    );
}
{
  const { carry, ink } = score("speedboat", 2970);
  carry(
    "16%{transform:translate(-2.81px,1.21px) rotate(6deg) scale(.73)}33%{transform:translate(-.43px,-1.32px) rotate(-14deg) scale(.89)}47%{transform:translate(1.53px,.17px) rotate(3deg) scale(.83)}63%{transform:translate(3.13px,-1.66px) rotate(-12deg) scale(.69)}77%{transform:translate(.78px,.56px) rotate(2deg) scale(.89)}",
    12,
    12,
  );
  for (const t of [13, 44])
    ink(
      "M5 21q3 -1.51 6 0t6 0",
      `${t}%{opacity:0;transform:translateX(3px) scaleX(.27)}${t + 14}%{opacity:.66;transform:translateX(.47px)}${t + 28}%{opacity:0;transform:translateX(-5px) scaleX(.48)}`,
      11,
      21,
      1.58,
    );
}
{
  // Half of a projected ellipse. Both poles meet the fixed circle even
  // at the horizon, where the arc crosses the centre and reverses.
  const { carry } = pose(
    "sphere",
    3040,
    [
      [0, 3],
      [14, 6.18],
      [35, -6.23],
      [49, -3.18],
      [66, 6.54],
      [81, 1.17],
      [100, 3],
    ],
    (h) => [`M3 12c0 ${h * 0.55228} 4.03 ${h} 9 ${h}s9 ${h * (0.55228 - 1)} 9 ${-h}`],
  );
  carry(
    "15%{transform:rotate(-23deg)}34%{transform:rotate(28deg)}51%{transform:rotate(86deg)}68%{transform:rotate(37deg)}84%{transform:rotate(-9deg)}",
    12,
    12,
  );
}
{
  // Alternate the outer legs and the middle pair. All six hinge at the
  // same two points on the head, independently of the body's travel.
  const { carry } = pose(
    "spider",
    3090,
    [
      [0, 0, 0],
      [12, -1.41, 0.59],
      [25, 1.74, -1.41],
      [37, -1.74, 1.52],
      [48, 1.59, -1.52],
      [58, -1.68, 1.45],
      [69, 1.66, -1.39],
      [82, -0.59, 0.76],
      [100, 0, 0],
    ],
    (a, b) =>
      [-1, 1].flatMap((s, i) => {
        const k = i ? b : a;
        const pt = (d, y) => `${12 + s * d} ${y}`;
        return [
          `M${pt(7 - k, 4 + k * 0.72)}L${pt(7 - k * 0.56, 6 + k)}L${pt(2, 11)}`,
          `M${pt(9.5 - k * 0.36, 9.5 - k)}L${pt(8, 11 - k * 0.86)}L${pt(2, 11)}`,
          `M${pt(8 + k * 0.71, 19 - k)}L${pt(8 + k * 0.53, 17 - k * 0.77)}L${pt(2, 11)}`,
        ];
      }),
  );
  carry(
    "14%{transform:translate(-1.41px,1.83px) rotate(-7deg) scale(.81)}34%{transform:translate(1.53px,-1.72px) rotate(8deg) scale(.76)}51%{transform:translate(-.62px,-3.12px) rotate(-4deg) scale(.73)}68%{transform:translate(1.38px,.77px) rotate(8deg) scale(.83)}81%{transform:translate(-.74px,1.36px) scale(.87)}",
    12,
    12,
  );
}
{
  const { move, carry } = score("sport-billiard", 2920);
  carry(
    "14%{transform:translate(-2.88px,1.61px) rotate(-26deg) scale(.82)}35%{transform:translate(2.57px,-1.88px) rotate(147deg) scale(.86)}51%{transform:translate(3.21px,1.23px) rotate(204deg) scale(.77)}73%{transform:translate(-.86px,-.27px) rotate(367deg) scale(1.03)}85%{transform:rotate(351deg)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
  move(
    [1, 2],
    "16%{transform:translateX(-3.74px) scale(.41,.86)}33%{transform:translateX(.63px) scale(.96)}51%{transform:translateX(3.86px) scale(.38,.81)}68%{transform:translateX(-1.12px) scale(.87)}81%{transform:translateX(.86px) scale(.96)}",
    12,
    12,
  );
}
