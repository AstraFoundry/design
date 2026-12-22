import { score } from "./score.mjs";
import line from "../data/line.json" with { type: "json" };
{
  const { carry, ink } = score("pen", 2000);
  // Set the nib down, drag it across the baseline and lift.
  carry(
    "17%{transform:translate(-4.91px,-3.08px) scale(.71) rotate(-12deg)}29%{transform:translate(-4.91px,-.82px) scale(.69)}62%{transform:translate(5.13px,-.82px) scale(.69) rotate(-17deg)}74%{transform:translate(5.13px,-3.21px) scale(.71) rotate(-17deg)}",
    12,
    21.815,
  );
  ink(
    "M7.09 20.995h10.04",
    "0%,100%{stroke-dasharray:12}29%{opacity:0;stroke-dashoffset:10.04}33%{opacity:1}62%,74%{opacity:1;stroke-dashoffset:0}91%{opacity:0;stroke-dashoffset:-10.04}",
    7.09,
    20.995,
    1.84,
  );
}
{
  const { carry, ink } = score("pen-tool", 2310);
  // Draw a Bézier segment from the first anchor. Each displayed curve
  // is the left segment of the same quadratic, split at the tip.
  const poses = [
    [0, 0, 1, 0],
    [16, 0, 0.78, 0],
    [26, 0, 0.66, 0],
    [73, 1, 0.55, -32],
    [82, 1, 0.47, -29],
    [100, 0, 1, 0],
  ];
  for (let j = 1; j < 12; j++)
    poses.push([26 + (47 * j) / 12, j / 12, 0.66 - (0.11 * j) / 12, (-32 * j) / 12]);
  poses.sort((a, b) => a[0] - b[0]);
  const mark = [],
    path = [];
  for (const [t, p, k, a] of poses) {
    const dx = 9.84 * p,
      dy = -11 * p * (1 - p);
    const easing = "animation-timing-function:linear";
    mark.push(
      `${t}%{transform:translate(${dx}px,${dy - (t === 82 ? 2 : 0)}px) rotate(${a}deg) scale(${k});${easing}}`,
    );
    const f = t === 100 ? 1 : p;
    path.push(
      `${t}%{opacity:${t > 26 && t <= 73 ? 1 : 0};d:path("M2.32 21.68Q${2.32 + 4.92 * f} ${21.68 - 5.5 * f} ${2.32 + 9.84 * f} ${21.68 - 11 * f * (1 - f)}");${easing}}`,
    );
  }
  carry(mark.join(""), 2.32, 21.68);
  ink("M2.32 21.68Q2.32 21.68 2.32 21.68", path.join(""), 2.32, 21.68, 1.69);
}
{
  const { move } = score("pencil-case", 2070);
  move(
    2,
    "14%{transform:rotate(-28deg)}47%,58%{transform:translateX(-10px) rotate(-37deg)}77%{transform:rotate(32deg)}88%{transform:rotate(-11deg)}",
    17,
    11,
  );
}
{
  const { move } = score("pencil-cup", 2160, { separateStrokes: true });
  for (const [i, x, a, t] of [
    [1, 8.5, -16, 15],
    [2, 12, 8, 27],
    [3, 15.5, 16, 41],
  ])
    move(
      i,
      `${t}%{transform:scaleY(.69)}${t + 18}%{transform:rotate(${a}deg) scaleY(1.06)}${t + 34}%{transform:rotate(${-a * 0.32}deg) scaleY(.93)}${t + 51}%{transform:none}`,
      x,
      11,
    );
}
{
  const { move } = score("pencil-line", 2070);
  move(
    [2, 3],
    "18%{transform:translate(1px,-2.45px) scale(.76)}29%{transform:translate(1px,.447px) scale(.73)}59%{transform:translate(11px,.447px) rotate(-23deg) scale(.66)}71%{transform:translate(11px,-2.33px) rotate(-23deg) scale(.63)}",
    2.447,
    21.553,
  );
  move(
    1,
    '0%,100%{d:path("M14 22L22 22")}15%{d:path("M14 22L14 22");opacity:0}29%{d:path("M3.447 22L3.447 22");opacity:0}34%{opacity:1}59%,71%{d:path("M3.447 22L13.447 22")}',
  );
}
{
  const { move, mask } = score("pencil-ruler", 2010);
  // The pencil and its knockouts travel across a stationary ruler.
  move(
    3,
    "17%{transform:translate(-2.66px,-1.47px) rotate(-12deg) scale(.79)}43%{transform:translate(2px,2.45px) rotate(17deg) scale(.72)}62%{transform:translate(1.74px,1.4px) rotate(9deg) scale(.76)}79%{transform:translate(-.61px,-.65px) scale(.93)}",
    12,
    12,
  );
  mask("pencil", 3);
}
{
  const { move, mask } = score("pencil-sparkles", 1920);
  move(
    [1, 2],
    "16%{transform:translate(-2.71px,-.39px) scale(.88)}37%{transform:translate(2px,-3.54px) rotate(-11deg) scale(.72)}57%{transform:translate(-1.79px,-.27px) scale(.91)}76%{transform:translate(1.41px,-1.58px) scale(.86)}",
    13,
    13,
  );
  mask("pencil", 2);
  move(
    3,
    "23%{transform:rotate(-18deg) scale(.39)}47%{transform:rotate(90deg) scale(1.13)}67%{transform:rotate(167deg) scale(.78)}100%{transform:rotate(180deg)}",
    6.4,
    6.4,
  );
}
{
  const { move } = score("pentagon", 2120);
  move(
    1,
    "15%{transform:rotate(-7deg) scale(.93)}44%{transform:rotate(66deg) scale(.76)}69%{transform:rotate(39deg) scale(.81)}84%{transform:rotate(-9deg) scale(.89)}",
    12,
    12.6,
  );
}
{
  const { move } = score("percent", 2130);
  move(
    [1, 2, 3],
    "0%{transform:rotate(0deg);animation-timing-function:cubic-bezier(.4,0,.22,1)}100%{transform:rotate(180deg)}",
    12,
    12,
  );
}
{
  const { move } = score("perfume", 2090);
  // Two presses. Shorten the plunger by exactly the travel of its head.
  const poses = [
    [0, 0],
    [16, 3.45],
    [34, 0.32],
    [51, 3.11],
    [69, 0],
    [100, 0],
  ];
  move([3, 4], poses.map(([t, y]) => `${t}%{transform:translateY(${y}px)}`).join(""));
  move(2, poses.map(([t, y]) => `${t}%{d:path("M12 ${4 + y}L12 11")}`).join(""));
  const mist = line.perfume.match(/<path d="([^"]+)"/)[1];
  move(
    1,
    `0%,100%{d:path("${mist}");opacity:0}` +
      [14, 49]
        .map(
          (t) =>
            `${t}%{opacity:0;transform:translate(-3.76px,3.12px) scale(.25)}${t + 10}%{opacity:1;transform:translate(-1.47px,1.8px) scale(.87)}${t + 24}%{opacity:0;transform:translate(.31px,.32px) scale(1.06)}`,
        )
        .join(""),
    21,
    3,
  );
}
{
  const { move, ink } = score("periodic-table", 2150);
  for (const [i, x, y] of [
    [0, 3.5, 4],
    [1, 3.5, 7.53],
    [2, 8, 7.53],
    [3, 12.5, 7.53],
    [4, 12.5, 4],
  ]) {
    const t = 6 + 13 * i;
    ink(
      `M${x - 0.39} ${y}h.78`,
      `${t}%{opacity:0;transform:scale(.14)}${t + 8}%{opacity:1;transform:none}${t + 19}%{opacity:0;transform:scale(.41)}`,
      x,
      y,
      0.93,
    );
  }
  move(
    2,
    "16%{transform:translateX(-4.31px) scaleX(.42)}40%{transform:scaleX(.61)}68%{transform:translateX(4.31px) scaleX(.42)}",
    8,
    14,
  );
}
