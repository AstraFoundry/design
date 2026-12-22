import { score, trace } from "./score.mjs";
{
  const { move, ink } = score("crib", 2210);
  const swing =
    "18%{transform:rotate(7deg)}42%{transform:rotate(-7deg)}63%{transform:rotate(4deg)}82%{transform:rotate(-2deg)}";
  move([1, 2], swing, 8, 12);
  ink("M2 13Q8 15.24 14 13", swing + "18%,79%{opacity:1}", 8, 12, 1);
}
{
  const { move, ink } = score("crowbar", 1790);
  move(
    1,
    "18%{transform:rotate(-5deg)}47%{transform:translateY(1.26px) rotate(21deg)}62%{transform:translateY(.92px) rotate(15deg)}82%{transform:rotate(-4deg)}",
    12,
    12,
  );
  ink(
    "M1.74 6.24H5.27",
    "10%,84%{opacity:0;transform:none}18%{opacity:1;transform:translate(-.6px,1px)}47%{opacity:1;transform:translate(3.1px,-1.66px) rotate(18deg)}62%{opacity:1;transform:translate(2.16px,-1.22px) rotate(12deg)}",
    3,
    6,
    1.11,
  );
}
{
  const { move, ink } = score("crown", 1820);
  move(
    1,
    "18%{transform:scaleY(.77)}39%{transform:translateY(-1.67px)}57%{transform:scaleY(.89)}72%{transform:scaleY(1.04)}",
    12,
    17,
  );
  move(
    2,
    "18%{transform:scaleX(1.08)}39%{transform:scaleX(.66)}57%{transform:scaleX(1.07)}",
  );
  for (const i of [-1, 1])
    ink(
      `M${12 + i * 5.41} 4L${12 + i * 6.84} 2.14`,
      "24%,58%{transform:scale(.23);opacity:0}39%{opacity:.84;transform:none}",
      12 + i * 5.41,
      4,
      1.46,
    );
}
{
  const { carry, move } = score("crutch", 1910);
  carry(
    "19%{transform:rotate(-8deg) scaleY(.94)}42%{transform:rotate(8deg) scaleY(.83)}67%{transform:rotate(-5deg) scaleY(.97)}85%{transform:rotate(2deg) scaleY(.97)}",
    12,
    22,
  );
  move(1, "19%{transform:scaleX(.91)}42%{transform:scaleX(1.19)}67%{transform:none}");
  move(
    3,
    "19%{transform:translateY(1.3px) scaleX(.88)}42%{transform:translateY(-2.1px) scaleX(1.24)}67%{transform:translateY(.66px) scaleX(.94)}",
  );
}
// Project the three visible seams from a single vertex. Slide the ends
// along the outline into its mask. No seam can escape past a rounded edge.
for (const cube of [true, false]) {
  const { move, carry } = score(cube ? "cube" : "cuboid", 2040);
  const seams = (x, y) => {
    const left = cube ? [3.402, 7.036 + Math.abs(12 - x) * 0.41] : [2.091, y];
    const right = cube ? [20.598, 7.036 + Math.abs(12 - x) * 0.41] : [21.414, 4.586];
    const bottom = cube ? 21.928 - Math.abs(12 - x) * 0.56 : 19.909 - Math.max(0, x - 16);
    return `d:path("M${left.join(" ")}L${x} ${y}L${right.join(" ")}M${x} ${y}L${cube ? x : x - 0.038} ${bottom}")`;
  };
  const [x, y] = cube ? [12, 12] : [16, 10];
  move(
    1,
    `0%,100%{${seams(x, y)}}21%{${seams(x - 3.85, y + 1.7)}}48%{${seams(x + 2.71, y + 0.82)}}68%{${seams(x - 1.28, y + 1.06)}}85%{${seams(x + 0.43, y + 0.36)}}`,
  );
  carry(
    "21%{transform:rotate(-7deg) scale(.94)}48%{transform:rotate(6deg) scale(.96)}68%{transform:rotate(-3deg)}",
    12,
    12,
  );
}
{
  const { move } = score("currency-bitcoin", 1740);
  trace(move, 1, 19, 46);
  const pins = (n) =>
    `d:path("M10 ${5 - n}L10 5M14 ${5 - n}L14 5M10 19L10 ${19 + n}M14 19L14 ${19 + n}")`;
  move(
    2,
    `0%,100%{${pins(2)}}13%,58%{${pins(0)};opacity:0}73%{${pins(3)};opacity:1}85%{${pins(1.63)}}`,
  );
}
