import { pose, score } from "./score.mjs";
{
  const { move } = score("road-sign", 2660);
  move(
    1,
    "14%{transform:rotate(-12deg) scale(.93)}34%{transform:rotate(9deg) scale(1.04)}51%{transform:rotate(-7deg)}68%{transform:rotate(4deg)}",
    12,
    12,
  );
  move(
    [2, 3],
    "13%{transform:translate(-1.34px,.96px) rotate(-16deg) scale(.83)}32%{transform:translateX(1.86px) rotate(9deg) scale(.93)}51%{transform:translate(-.91px,.46px) rotate(-3deg) scale(.91)}69%{transform:translateX(1.26px) scale(.87)}",
    12,
    12,
  );
}
{
  // The shoulders stay on the sides of the torso as the robot waves.
  const { move, carry } = pose(
    "robot",
    2970,
    [
      [0, 5, 16, 19, 16],
      [15, 4.88, 15.31, 18.16, 17.33],
      [29, 5.11, 16.46, 20.53, 11.23],
      [43, 5.48, 17.21, 21.21, 13.73],
      [56, 5.15, 16.83, 20.78, 10.74],
      [68, 4.64, 15.96, 21.31, 14.16],
      [82, 4.91, 16.45, 19.16, 15.47],
      [100, 5, 16, 19, 16],
    ],
    (x, y, r, v) => [`M${x} ${y}L9 14`, `M15 14L${r} ${v}`],
    [5, 6],
  );
  move(
    [8, 9],
    "14%{transform:translateX(-.64px)}24%{transform:scale(1.11,.26)}38%{transform:translateX(.72px)}62%{transform:translateX(.31px)}74%{transform:scale(1.17,.23)}",
  );
  carry(
    "15%{transform:translate(-1px,1px) rotate(-6deg) scale(.89)}35%{transform:translate(.56px,-.61px) rotate(4deg) scale(.97)}53%{transform:rotate(-5deg) scale(.94)}69%{transform:rotate(5deg) scale(.95)}83%{transform:rotate(-2deg)}",
    12,
    12,
  );
}
{
  const { move } = pose(
    "robot-face",
    2740,
    [
      [0, 0, 1],
      [14, -0.79, -0.67],
      [31, 0.72, 0.16],
      [47, 0.46, 1.76],
      [63, -0.17, 1.06],
      [78, 0, 1.63],
      [100, 0, 1],
    ],
    (x, a) => [`M${9 + x} 16q3 ${2 * a} 6 0`],
    [2],
  );
  for (const s of [-1, 1]) {
    move(
      s === 1 ? 6 : 5,
      `15%{transform:translateX(-1px) scaleY(.51)}32%{transform:translateX(1px) scaleY(1.47)}44%{transform:scaleY(.09)}58%{transform:scaleY(1.43)}72%{transform:scaleY(${s === 1 ? 0.07 : 1.18})}83%{transform:scaleY(1.14)}`,
    );
    move(
      s === 1 ? 4 : 3,
      `15%{transform:rotate(-24deg)}34%{transform:rotate(27deg)}52%{transform:rotate(${s * 22}deg)}65%{transform:rotate(${-s * 18}deg)}77%{transform:rotate(${s * 12}deg)}`,
      12 + s * 3,
      7,
    );
  }
}
{
  const { move, carry } = score("robot-user", 2820);
  carry(
    "13%{transform:translateY(1.91px) scale(.83)}37%{transform:rotate(-8deg) scale(.96)}54%{transform:rotate(7deg) scale(.97)}72%{transform:translateY(.53px) scale(.92)}",
    12,
    12,
  );
  move(
    [1, 2, 3, 4],
    "15%{transform:translateY(1.36px) rotate(4deg)}33%{transform:translate(-1px,-.63px) rotate(-9deg)}55%{transform:translate(1px,.36px) rotate(6deg)}73%{transform:translateY(1.61px) scale(1,.83)}",
    12,
    8,
  );
  move(
    5,
    "16%{transform:scaleX(1.21)}31%{transform:scaleX(.89)}48%{transform:scaleX(1.13)}69%{transform:scaleX(.91)}",
  );
}
{
  const { carry } = score("rocking-chair", 3060);
  // The curved rocker rolls along its base as the seat tilts.
  carry(
    "13%{transform:translate(1.09px,.73px) rotate(14deg) scale(.84)}34%{transform:translate(-1.42px,.84px) rotate(-17deg) scale(.82)}53%{transform:translate(.89px,.64px) rotate(11deg) scale(.89)}71%{transform:translate(-.64px,.48px) rotate(-7deg) scale(.92)}86%{transform:translate(.32px,.26px) rotate(3deg) scale(.98)}",
    12,
    12,
  );
}
