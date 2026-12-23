import { score } from "./score.mjs";

{
  const { move, dot } = score("camcorder", 1750);
  move(
    2,
    "16%{transform:scale(.41)}37%{transform:scale(1.56)}52%{transform:scale(.82)}72%{transform:scale(1.1)}",
    8,
    10,
  );
  dot(18, 12, 1.55, "5%,37%,72%{opacity:0}17%,26%,48%,61%{opacity:1}");
}
{
  const { move, dot } = score("camera-retro", 1350);
  move(
    3,
    "11%{transform:scaleY(.3)}24%{transform:scaleY(1.13)}36%{transform:none}",
    5,
    4,
  );
  move(
    2,
    "12%{transform:scale(1.16)}26%{transform:scale(.23)}41%{transform:scale(1.08)}64%{transform:none}",
  );
  dot(
    8,
    8.7,
    1.26,
    "25%,69%{opacity:0;transform:scale(.16)}44%{opacity:1;transform:scale(1)}",
  );
}
{
  const { move, ink } = score("cake", 1820);
  for (let i = 0; i < 3; i++) {
    const t = 11 * i;
    move(
      3 + i,
      `${t}%{transform:none}${t + 12}%,${t + 20}%{transform:translate(.55px,-.8px) scale(.13);opacity:0}${t + 38}%{transform:translateY(.58px) scale(.86,1.38);opacity:1}${t + 54}%{transform:scale(1.11,.89)}${t + 67}%{transform:none}`,
    );
  }
  ink(
    "M7 5Q12 4 17 5",
    "5%,42%{opacity:0;transform:translateY(.52px) scaleX(.4)}23%{opacity:.53;transform:translateX(1px)}",
    12,
    5,
    1.17,
  );
}
{
  const { move, dot } = score("cake-slice", 1510);
  move(
    1,
    "18%{transform:translateY(-1.02px)}39%{transform:translateY(1.75px)}61%{transform:translateY(-.51px)}",
  );
  dot(
    16,
    3.48,
    1.72,
    "0%{opacity:0}17%{opacity:1}34%{transform:translateY(1.33px) scale(1.17,.83)}46%{transform:translateY(-.66px)}59%,71%{transform:translateY(1.2px);opacity:1}86%{opacity:0}",
  );
}
for (const [name, index, base] of [
  ["bunsen-burner", 3, 10.7],
  ["campfire", 2, 13],
  ["candle", 1, 9.5],
]) {
  const { move, dot } = score(name, name === "campfire" ? 1960 : 1730);
  const fire = name === "campfire";
  const poses = fire
    ? [
        [0.73, 0.62, 4],
        [1.08, 1.15, -9],
        [0.8, 0.83, 12],
        [1.22, 1.12, -4],
        [0.94, 0.84, 6],
        [0.81, 1.08, -8],
      ]
    : name === "candle"
      ? [
          [0.84, 0.68, -17],
          [0.97, 1.05, 13],
          [0.58, 0.42, -27],
          [1.09, 0.97, 4],
          [0.83, 1.13, -8],
          [0.95, 0.87, 3],
        ]
      : [
          [0.69, 0.45, 1],
          [1.17, 0.92, -3],
          [0.72, 1.11, 3],
          [0.95, 0.62, 0],
          [0.65, 1.14, -4],
          [1.11, 0.88, 3],
        ];
  move(
    index,
    poses
      .map(
        ([x, y, a], i) =>
          `${[12, 26, 41, 54, 66, 83][i]}%{transform:rotate(${a}deg) scale(${x},${y})}`,
      )
      .join(""),
    12,
    base,
  );
  if (fire) {
    for (const side of [-1, 1]) {
      const t = side > 0 ? 37 : 5;
      dot(
        12 + side * 5,
        12,
        0.92,
        `${t}%{opacity:0}${t + 11}%{opacity:.99}${t + 30}%{transform:translate(${side * 1.87}px,-6px) scale(.71)}${t + 47}%{opacity:0;transform:translate(${side * 0.33}px,-9.44px) scale(.27)}`,
      );
    }
  }
}
{
  const { move } = score("camp-stove", 1710);
  const flame = (x, y) =>
    `d:path("M3 7H13M6 6.8Q5.4 ${y + 2} ${x} ${y}Q${x - 0.3} ${y + 1.3} 10 5.7Q11 6 10 7")`;
  move(
    2,
    `0%,100%{${flame(8.7, 1.9)}}18%{${flame(7.8, 4.75)}}37%{${flame(9.6, 1.42)}}52%{${flame(7.4, 3.15)}}67%{${flame(8.8, 1.55)}}81%{${flame(8, 2.48)}}`,
  );
  move(3, "14%,54%{opacity:.17}33%,72%{opacity:1}");
}
{
  const { move } = score("candy-cane", 1580);
  move(
    1,
    "21%{transform:translateY(.64px) rotate(-11deg) scale(.79)}46%{transform:translateY(-.83px) rotate(18deg) scale(.86)}61%{transform:rotate(8deg) scale(.84)}83%{transform:rotate(-4deg) scale(.96)}",
    12,
    12,
  );
}
{
  const { move } = score("candy-jar", 1540);
  move(
    2,
    "18%{transform:translateY(-.68px) rotate(-6deg)}39%{transform:translateY(.24px)}58%{transform:translateY(-.39px) rotate(3deg)}",
  );
  move(
    3,
    "18%{transform:translate(-.74px,1px)}38%{transform:translate(-.8px,-3.06px)}62%{transform:translate(-.48px,.52px)}78%{transform:translateY(-.75px)}",
  );
  move(
    4,
    "24%{transform:translate(.38px,2.63px)}46%{transform:translate(.21px,3.53px)}68%{transform:translate(.67px,-.62px)}82%{transform:translateY(1.71px)}",
  );
}
