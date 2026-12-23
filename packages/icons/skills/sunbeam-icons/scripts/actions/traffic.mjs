import { score } from "./score.mjs";

{
  const { carry, move } = score("tire", 2220);
  // Five spokes turn as a single wheel, slowing as it returns.
  carry(
    "18%{transform:translate(-2.35px,1.84px) scale(.76)}52%{transform:translate(3.2px,2.46px) scale(.68)}69%{transform:translate(1.97px,1.74px) scale(.81)}",
    12,
    12,
  );
  move(
    4,
    "18%{transform:rotate(-17deg)}53%{transform:rotate(192deg)}68%{transform:rotate(207deg)}88%{transform:rotate(140deg)}100%{transform:rotate(144deg)}",
    12,
    12,
  );
}
{
  const { carry, dot } = score("tractor", 2680);
  // Lift the front axle over a bump with the exhaust fixed to the chassis.
  carry(
    "17%{transform:translateX(-1.26px) scale(.81)}37%{transform:translateX(-.46px) rotate(-15deg) scale(.69)}56%{transform:translateX(1px) rotate(-2deg) scale(.78)}74%{transform:translateX(3.68px) scale(.71)}88%{transform:translateX(1px) scale(.87)}",
    7,
    17,
  );
  for (const i of [0, 1]) {
    const t = i ? 53 : 16;
    dot(
      i ? 17.76 : 15.46,
      i ? 7.84 : 7.63,
      1.04,
      `${t}%{opacity:0;transform:scale(.3)}${t + 5}%{opacity:1;transform:translate(-.5px,-2px)}${t + 17}%{opacity:.64;transform:translate(-2.8px,-4px) scale(1.2)}${t + 24}%{opacity:0;transform:translate(-5px,-5px) scale(.7)}`,
    );
  }
}
{
  const { carry, move } = score("trailer", 2390);
  // The hitch extends to take up slack. The trailer pitches about its axle.
  move(
    3,
    '0%,100%{d:path("M17 12L22 12")}18%{d:path("M17 12L18 12")}34%,61%{d:path("M17 12L24 12")}79%{d:path("M17 12L20 12")}',
  );
  carry(
    "18%{transform:translateX(-1.21px) rotate(-7deg) scale(.82)}34%{transform:translateX(-.82px) rotate(7deg) scale(.79)}54%{transform:translateX(2.18px) rotate(-8deg) scale(.79)}73%{transform:translateX(1.84px) rotate(4deg) scale(.84)}",
    9.5,
    19.25,
  );
}
{
  const { carry, ink } = score("truck", 2250);
  carry(
    "18%{transform:translateX(-2.4px) scale(.77)}38%{transform:translateX(-1.59px) rotate(-6deg) scale(.74)}57%{transform:translateX(3.64px) scale(.68)}72%{transform:translateX(2.74px) rotate(4deg) scale(.74)}87%{transform:translateX(-.42px) scale(.93)}",
    12,
    18,
  );
  for (const i of [0, 1]) {
    const t = 42 + i * 6;
    ink(
      `M2 ${11 + i * 4}h${4 - i}`,
      `${t}%{opacity:0;transform:scaleX(.1)}${t + 11}%{opacity:1;transform:none}${t + 23}%{opacity:0;transform:scaleX(.15)}`,
      2,
      11 + i * 4,
      1.62,
    );
  }
}
{
  const { carry, ink } = score("truck-front", 2390);
  carry(
    "16%{transform:translateY(-1.28px) scale(.87)}35%,47%{transform:translateY(-4px) scale(.65)}69%{transform:translateY(-.51px) scale(1.02,.96)}82%{transform:scale(.96)}",
    12,
    12,
  );
  for (const sign of [-1, 1]) {
    const x = 12 + sign * 3.5;
    ink(
      `M${x} 14l${sign * 1.6} 4`,
      `25%{opacity:0;transform:scale(.1)}41%{opacity:1;transform:none}57%{opacity:0;transform:translate(${sign * 1.53}px,4px) scale(1.25)}`,
      x,
      14,
      1.68,
    );
  }
}
{
  const { move } = score("train-track", 2230);
  // Each sleeper travels past the viewer, then re-enters at the top.
  // Hide only the sleeper being reset.
  for (let i = 0; i < 3; i++) {
    const y = 5 + i * 7;
    // Advance all three by the same amount at each keyframe. Independent
    // easing between resets would let one tie catch up to the next one.
    const stops = [
      [0, 0],
      [13, 2],
      [19, 3.5],
      [20, 3.5],
      [26, 5],
      [40, 9],
      [45, 10.5],
      [46, 10.5],
      [51, 12],
      [66, 16],
      [72, 17.5],
      [73, 17.5],
      [80, 19],
      [100, 21],
    ].map(([t, d]) => {
      const wrapped = [73, 46, 20][i];
      const h = y + d - (t >= wrapped ? 21 : 0);
      return [t, h, h === 22.5 || h === 1.5 ? 0 : 1, h < 5 ? 0.86 : 1];
    });
    move(
      i + 1,
      stops
        .map(
          ([t, h, a, k]) =>
            `${t}%{opacity:${a};transform:translateY(${h - y}px) scaleX(${k})}`,
        )
        .join(""),
      12,
      y,
    );
  }
}
{
  const { move } = score("traffic-light", 2570);
  for (const i of [0, 1, 2]) {
    const t = 14 + i * 26;
    move(
      i + 1,
      `0%,100%{opacity:1;transform:none}${t - 6}%{opacity:.29;transform:scale(.8)}${t + 4}%,${t + 19}%{opacity:1;transform:scale(1.42)}${t + 25}%{opacity:.22;transform:scale(.75)}93%{opacity:.26;transform:scale(.78)}`,
    );
  }
}
{
  const { move, mask } = score("traffic-cone", 2150);
  // A flexible cone buckles while the base stays planted.
  move(
    [1, 3],
    "19%{transform:skewX(11deg) scaleY(.86)}37%{transform:skewX(-18deg) scaleY(.64)}56%{transform:skewX(12deg) scaleY(1.03)}74%{transform:skewX(-6deg) scaleY(.92)}87%{transform:skewX(3deg)}",
    12,
    21,
  );
  mask("cone", 3);
}
{
  const { move } = score("toll-booth", 2310, { separateStrokes: true });
  move(
    [3, 5],
    "19%{transform:rotate(5deg)}42%{transform:rotate(-61deg)}53%,69%{transform:rotate(-55deg)}87%{transform:rotate(3deg)}",
    8,
    10,
  );
  move(
    4,
    "9%{transform:scale(1.67)}19%{transform:none}32%{transform:scale(1.66)}57%{transform:none}",
  );
}
