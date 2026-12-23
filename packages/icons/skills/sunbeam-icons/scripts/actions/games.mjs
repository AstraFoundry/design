import { score } from "./score.mjs";
import line from "../data/line.json" with { type: "json" };
{
  const { move, carry, ink } = score("game-cartridge", 1830);
  carry(
    "18%{transform:translateY(-.71px)}42%,60%{transform:translateY(.39px) scaleY(.81)}78%{transform:translateY(-.67px)}",
    8,
    14,
  );
  move(3, "21%{transform:none}43%,62%{transform:translateY(-1.35px) scaleX(.47)}");
  ink(
    "M1.45 14.32H14.55",
    "8%{opacity:0;transform:scaleX(.5)}31%,64%{opacity:1;transform:none}83%{opacity:0;transform:scaleX(.61)}",
  );
}
{
  const { move, dot } = score("game-console", 2020);
  move(
    2,
    "13%{transform:translateX(-1px)}29%{transform:translateX(1.32px)}47%{transform:none}",
  );
  move(
    3,
    "29%{transform:none}39%{transform:scale(.52)}47%{transform:scale(1.38)}62%{transform:none}",
  );
  dot(
    12,
    8.5,
    0.89,
    "6%{opacity:0}18%{opacity:1;transform:translateX(-1.99px)}34%{transform:translateX(-.94px)}48%{transform:translate(.42px,-.63px)}64%{transform:translateX(1.94px);opacity:1}80%{opacity:0}",
  );
}
{
  const { move, carry } = score("gamepad", 1830);
  move(
    1,
    "16%{transform:translateX(-1.6px)}32%{transform:translate(1.3px,1.4px)}53%{transform:translateY(-1.68px)}69%{transform:none}",
  );
  for (const [i, t] of [
    [2, 20],
    [3, 43],
  ])
    move(
      i,
      `${t}%{transform:none}${t + 9}%{transform:scale(.51)}${t + 18}%{transform:scale(1.75)}${t + 34}%{transform:none}`,
    );
  carry(
    "16%{transform:rotate(-7deg)}36%{transform:rotate(5deg)}55%{transform:rotate(-3deg)}74%{transform:rotate(2deg)}",
    12,
    12,
  );
}
{
  const { move } = score("gamepad-directional", 1890);
  for (const [i, x, y, t] of [
    [1, 0, 1, 1],
    [2, -1, 0, 19],
    [3, 0, -1, 33],
    [4, 1, 0, 45],
  ]) {
    const press = (t) =>
      `${t}%{transform:none}${t + 10}%{transform:translate(${x * 2.31}px,${y * 2.31}px) scale(.74)}${t + 18}%{transform:translate(${x * -0.4}px,${y * -0.4}px) scale(1.04)}${t + 29}%{transform:none}`;
    move(i, press(t) + (i === 1 ? press(64) : ""));
  }
}
{
  const { move, ink } = score("garage", 2170, { separateStrokes: true });
  // Each slat rolls into the lintel. Keep the tracks upright.
  move(
    2,
    "14%{transform:translateY(.36px)}29%,72%{transform:translateY(-3px)}88%{transform:translateY(.2px)}",
  );
  move(
    3,
    "14%{transform:translateY(.36px)}42%,61%{transform:translateY(-6px)}88%{transform:translateY(.2px)}",
  );
  ink(
    "M9 18h.45M14.55 18H15",
    "36%,65%{opacity:0}46%,55%{opacity:1}",
    undefined,
    undefined,
    2.06,
  );
}
{
  const { move, carry } = score("garbage-truck", 2130, { separateStrokes: true });
  // Tilt the hopper around its rear axle, carrying the emblem with it.
  move(
    [3, 6],
    "23%{transform:none}48%{transform:rotate(-15deg)}55%{transform:rotate(-11deg)}62%{transform:rotate(-15deg)}79%{transform:none}",
    2,
    10,
  );
  carry("20%,77%{transform:translateX(.61px)}86%{transform:translateX(-.62px)}");
}
{
  const { move } = score("gauge", 1870);
  move(
    1,
    "12%{transform:rotate(-42deg)}35%{transform:rotate(113deg)}48%{transform:rotate(91deg)}62%{transform:rotate(145deg)}83%{transform:rotate(-12deg)}92%{transform:rotate(6deg)}",
    12,
    14,
  );
}
{
  const { move, carry } = score("gem", 2070);
  // The crown and girdle refract at different speeds around a fixed point.
  const cut = (x, y) =>
    `d:path("M${10 + x * 0.56} 3L${8 + x} ${y}L12 21.781M${14 + x * 0.56} 3L${16 + x} ${y}L12 21.781")`;
  const poses = [
    [0, 0, 9],
    [23, -3.78, 10],
    [54, 3.78, 8.5],
    [80, -1.43, 9.3],
    [100, 0, 9],
  ];
  move(1, poses.map(([t, , y]) => `${t}%{transform:translateY(${y - 9}px)}`).join(""));
  move(2, poses.map(([t, x, y]) => `${t}%{${cut(x, y)}}`).join(""));
  carry(
    "23%{transform:rotate(-8deg)}54%{transform:rotate(9deg)}80%{transform:rotate(-3deg)}",
    12,
    12,
  );
}
{
  const { move, carry } = score("ghost", 2200);
  move(
    1,
    "13%{transform:translateX(-1.9px)}27%{transform:translateX(-1.9px) scaleY(.14)}41%,61%{transform:translate(1.97px,-.84px)}73%{transform:scaleY(.16)}82%{transform:translateX(-.7px)}",
  );
  const outline = line.ghost.match(/<path d="(M4 10[^"]+)"/)[1];
  const hem = (phase) =>
    outline.replace(/([.\d]+) ([.\d]+)/g, (m, x, y) =>
      +y < 18 ? m : x + " " + (+y + 0.78 * Math.sin(x * 0.63 + phase)).toFixed(3),
    );
  move(
    2,
    [0, 1, 2, 3, 4, 5, 6, 7, 8]
      .map(
        (i) =>
          `${12.5 * i}%{d:path("${i === 0 || i === 8 ? outline : hem((i * Math.PI) / 2)}")}`,
      )
      .join(""),
  );
  carry(
    "21%{transform:translate(-1.69px,.31px) rotate(-4deg)}52%{transform:translate(1.81px,-.71px) rotate(5deg)}79%{transform:translate(-.61px,.29px) rotate(-2deg)}",
    12,
    12,
  );
}
{
  const { move, mask, ink } = score("gift", 1960);
  // Compress the bow to make room at the top as the lid separates.
  move(
    4,
    "16%{transform:translateY(.54px)}39%,54%{transform:translateY(-2.21px)}72%{transform:translateY(.57px)}84%{transform:translateY(-.56px)}",
  );
  mask("lid", 4);
  move(
    2,
    "16%{transform:translateY(.54px) scale(.98,.76)}39%,54%{transform:translateY(-2.21px) scale(1.12,.74)}72%{transform:translateY(.57px) scale(1.07,.67)}84%{transform:translateY(-.56px) scale(.94,1.07)}",
    12,
    6,
  );
  move(
    [1, 3],
    "16%{transform:none}39%,54%{transform:translateY(.89px)}72%{transform:none}",
  );
  ink(
    "M4 10H20",
    "16%,72%{opacity:0;transform:none}39%,54%{opacity:1;transform:translateY(.89px)}",
    undefined,
    undefined,
    2,
  );
}
{
  const { move, carry } = score("gift-bag", 1980);
  move(
    3,
    "17%{transform:scaleY(.42)}39%{transform:scaleY(1.06)}65%{transform:scaleY(.78)}82%{transform:scaleY(1.02)}",
    12,
    9,
  );
  carry(
    "18%{transform:translateY(.45px)}39%{transform:rotate(-9deg)}58%{transform:rotate(8deg)}79%{transform:rotate(-4deg)}",
    12,
    9,
  );
  move(
    2,
    "21%{transform:scale(.61,.56)}46%{transform:scale(1.32,1.53)}68%{transform:scale(.92,.75)}",
    12,
    15.5,
  );
}
