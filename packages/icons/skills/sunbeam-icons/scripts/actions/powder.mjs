import { pose, score, trace } from "./score.mjs";
const head = (x, y) => `M${x - 2} ${y}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`;
{
  // Crouch, pop the nose, level the board, land and absorb the impact.
  // The supporting foot stays on the deck, even when the tail pitches up.
  const { carry } = pose(
    "skateboarding",
    2970,
    [
      [0, 0, 0, 5.5, 15, 8, 8, 19, 10],
      [16, -1.33, 3.34, 6.65, 16.13, 5.32, 13.63, 19.73, 13.14],
      [32, 1, 0.91, 7.18, 12.14, 6.87, 6.21, 20.51, 8.27],
      [46, -0.49, 2.32, 6, 11.36, 5.77, 7.21, 21, 7.68],
      [59, 0.33, 0.56, 5.51, 14.57, 7.21, 9.64, 19, 11.26],
      [70, -0.72, 3.13, 6.16, 15.87, 5.56, 13.21, 19.99, 13.45],
      [84, 0.54, 0.28, 6.31, 13.95, 8, 7, 19.48, 9.63],
      [100, 0, 0, 5.5, 15, 8, 8, 19, 10],
    ],
    (x, y, a, b, l, u, r, v) => {
      const sx = 14 + x,
        sy = 7 + y;
      return [
        `M${a} ${b}L${8.81 + x} ${b}L${9.75 + x} ${13.5 + y * 0.51}`,
        `M14 19L${14 + y * 0.61} ${14 + y * 0.57}L${11.5 + x} ${11 + y * 0.66}L${sx} ${sy}`,
        `M${l} ${u}L${sx - 3} ${sy}H${sx + 1}L${sx + 2} ${(sy + v) / 2 + 1.5}L${r} ${v}`,
        head(16.007 + x, 4 + y),
      ];
    },
    [1, 2, 3, 7],
  );
  carry(
    "16%{transform:translate(-2px,1.41px) rotate(4deg) scale(.78)}32%{transform:translate(-.61px,-1.26px) rotate(-21deg) scale(.79)}46%{transform:translate(1px,-2.84px) rotate(-4deg) scale(.76)}59%{transform:translate(2px,-.61px) rotate(11deg) scale(.78)}70%{transform:translate(2px,1.06px) scale(.84)}84%{transform:rotate(-3deg) scale(.97)}",
    12,
    12,
  );
}
{
  const { carry } = pose(
    "snowboarding",
    3130,
    [
      [0, 0, 0, 7, 9, 19, 11],
      [16, -2.41, 2.87, 4.12, 11.81, 18.46, 14.46],
      [31, -0.91, 1.14, 4, 5.36, 21, 8.32],
      [49, 0.57, 2.04, 7.55, 4.35, 21.21, 6],
      [65, -1.31, 3.29, 4.15, 12.19, 19.22, 14.64],
      [82, -0.58, 0.54, 5.48, 7.52, 21, 11],
      [100, 0, 0, 7, 9, 19, 11],
    ],
    (x, y, l, u, r, v) => [
      head(17 + x, 4 + y),
      `M7 19L${11 + x * 0.53} ${16.5 + y * 0.38}l-.5 -1.5`,
      `M16 21L${15 + y * 0.51} ${15 + y * 0.41}L${10.5 + x * 0.63} ${12 + y * 0.78}L${14 + x} ${6 + y}`,
      `M${l} ${u}L${8.5 + x * 0.7} ${6 + y}H${14 + x}L${16 + x} ${(v + 6 + y) / 2 + 1.5}L${r} ${v}`,
    ],
  );
  carry(
    "16%{transform:translate(-1.76px,.77px) rotate(3deg) scale(.82)}32%{transform:translate(-.71px,-1.09px) rotate(-24deg) scale(.8)}49%{transform:translate(1px,-1.51px) rotate(-11deg) scale(.81)}65%{transform:translate(1.81px,.11px) rotate(12deg) scale(.76)}82%{transform:rotate(-6deg) scale(.91)}",
    12,
    12,
  );
}
{
  // Rotate each ski about its boot. Keep both knees attached to the
  // pelvis and extend the arms as the skis fan out.
  const { move, carry } = pose(
    "ski-jumping",
    2940,
    [
      [0, 0, 5, 11],
      [17, 2.16, 3.21, 11.67],
      [35, 0.1, 6.46, 8.87],
      [48, 1.17, 6.26, 7.52],
      [65, 2.04, 3.56, 11.84],
      [81, 0.22, 5.38, 10.14],
      [100, 0, 5, 11],
    ],
    (dy, w, y) => [
      `M17 17.5L12 ${13 + dy * 0.72}V${7 + dy}L${12 + w} ${y}`,
      `M7 17.5L12 ${13 + dy * 0.72}`,
      `M${12 - w} ${y}L12 ${7 + dy}`,
      head(12.007, 4 + dy),
    ],
    [1, 2, 5, 6],
  );
  carry(
    "17%{transform:translateY(1.61px) scale(.77)}35%{transform:translateY(-1.71px) scale(.71)}48%{transform:translateY(-2.36px) scale(.73)}65%{transform:translateY(1.41px) scale(.83)}81%{transform:translateY(-.76px) scale(.91)}",
    12,
    12,
  );
  for (const s of [-1, 1])
    move(
      s === 1 ? 3 : 4,
      `17%{transform:rotate(${-s * 8}deg)}35%{transform:rotate(${s * 11}deg)}48%{transform:rotate(${s * 8}deg)}65%{transform:rotate(${-s * 7}deg)}81%{transform:rotate(${s * 3}deg)}`,
      12 + s * 5,
      17.5,
    );
}
{
  const { carry, ink } = score("sleigh", 2930);
  carry(
    "16%{transform:translate(-2.68px,1.31px) rotate(-7deg) scale(.71)}34%{transform:translate(-.93px,-1.46px) rotate(-18deg) scale(.85)}52%{transform:translate(1.57px,-2.11px) rotate(6deg) scale(.78)}69%{transform:translate(2.57px,1.33px) scale(.73)}82%{transform:translate(.53px,-.41px) rotate(-3deg) scale(.91)}",
    12,
    12,
  );
  ink(
    "M3 22H20",
    "16%{opacity:0;transform:translateX(5px) scaleX(.21)}36%{opacity:.62;transform:scaleX(.84)}52%{opacity:0;transform:translateX(-5px) scaleX(.34)}68%{opacity:.46;transform:translateX(2px) scaleX(.76)}79%{opacity:0;transform:scaleX(.36)}",
    12,
    22,
    1.33,
  );
}
{
  const { move } = pose(
    "snowflake-sun",
    2740,
    [
      [0, 4],
      [16, 1.51],
      [32, 5.11],
      [49, 2.44],
      [68, 4.96],
      [82, 3.43],
      [100, 4],
    ],
    (r) => [`M12 ${12 - r}a${r} ${r} 0 1 1 0 ${2 * r}`],
    [9],
  );
  move(
    [2, 3, 4, 5, 6, 7, 8],
    "14%{transform:scale(.87,.94)}35%{transform:scale(.57,.93)}54%{transform:scale(.94)}72%{transform:scale(.68,.91)}85%{transform:scale(1.04,.96)}",
    12,
    12,
  );
  // Project the ray tips from the same radius as the semicircle.
  move(
    [10, 11, 12],
    "16%{transform:scale(.74)}32%{transform:scale(1.13)}49%{transform:scale(.82)}68%{transform:scale(1.12)}82%{transform:scale(.94)}",
    12,
    12,
  );
}
{
  const { move, carry } = score("soccer-field", 2990);
  carry(
    "15%{transform:scale(.83) rotate(-6deg)}36%{transform:rotate(5deg)}59%{transform:scale(.87) rotate(-3deg)}74%{transform:rotate(2deg)}",
    12,
    12,
  );
  move(
    [1, 5],
    "15%{transform:translateX(-1.37px)}34%{transform:translateX(1.32px)}49%{transform:translateX(-.82px)}68%{transform:translateX(1.06px)}",
    12,
    12,
  );
  for (const s of [-1, 1])
    move(
      s === 1 ? 3 : 2,
      `15%{transform:scaleX(${s === 1 ? 1.18 : 0.51})}34%{transform:scaleX(${s === 1 ? 0.54 : 1.14})}49%{transform:scaleX(${s === 1 ? 1.12 : 0.66})}68%{transform:scaleX(${s === 1 ? 0.54 : 1.18})}`,
      12 + s * 9,
      12,
    );
}
{
  const { move } = score("solar-electricity", 2690);
  move(
    [1, 2, 3],
    "14%{transform:scaleX(.59) skewY(9deg)}36%{transform:scaleX(1.12) skewY(-6deg)}54%{transform:scaleX(.74) skewY(7deg)}71%{transform:scaleX(1.06) skewY(-4deg)}",
    12,
    12,
  );
  trace(move, 4, 27, 48);
}
