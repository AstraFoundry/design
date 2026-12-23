import { score, trace } from "./score.mjs";
import line from "../data/line.json" with { type: "json" };
{
  const { move, ink } = score("puzzle", 2110);
  // Seat the outside tab into a receiving arc. Rotate first, then slide in.
  move(
    1,
    "18%{transform:translate(-1.21px,-.38px) rotate(-19deg) scale(.72)}36%{transform:translate(-2.6px,0) scale(.68)}57%,69%{transform:scale(.68)}83%{transform:translateX(-.87px) scale(.76)}",
    11,
    13,
  );
  ink(
    "M17.55 8.4V10.18A3.21 3.21 0 1 1 17.55 15.82V17.6",
    "16%{opacity:0;transform:translateX(2.28px)}37%,69%{opacity:1;transform:none}81%{opacity:0;transform:translateX(1.9px)}",
    17.55,
    13,
    1.46,
  );
}
{
  const { move, mask } = score("pyramid", 2200);
  // Project the shared base corner onto a rotating square. The apex
  // remains fixed while the two visible faces exchange width.
  const rim = line.pyramid
    .split("</defs>")
    .at(-1)
    .match(/<path d="(M10.23[^"]+)"/)[1];
  const poses = [
    [0, 0],
    [23, -4.17],
    [51, 5.12],
    [69, 3.83],
    [86, -1.04],
    [100, 0],
  ];
  move(
    2,
    poses
      .map(([t, x]) => {
        const d = rim.replace(/([.\d]+) ([.\d]+)/g, (_, u, v) => {
          if (v < 10) return u + " " + v;
          if (v > 19)
            return +(+u + x).toFixed(3) + " " + +(+v - x * x * 0.044).toFixed(3);
          return u + " " + +(+v + (u < 12 ? -1 : 1) * x * 0.44).toFixed(3);
        });
        return `${t}%{d:path("${d}")}`;
      })
      .join(""),
  );
  mask(1, 2);
  move(
    1,
    poses
      .map(
        ([t, x]) =>
          `${t}%{d:path("M12 2.239L${12 + x} ${+(21.821 - x * x * 0.044).toFixed(3)}")}`,
      )
      .join(""),
  );
}
{
  const { move, ink } = score("qr-code", 2110);
  // Pass the read line down the code. Each finder reacts on contact.
  ink(
    "M2 12H22",
    "9%{opacity:0;transform:translateY(-10px)}19%{opacity:1;transform:translateY(-8px);animation-timing-function:linear}69%{opacity:1;transform:translateY(8px)}77%{opacity:0;transform:translateY(10px)}",
    12,
    12,
    1.41,
  );
  for (const [i, t] of [
    [4, 25],
    [5, 25],
    [6, 63],
  ])
    move(
      i,
      `${t - 7}%{transform:none}${t}%{transform:scale(.72)}${t + 12}%{transform:scale(1.08)}${t + 22}%{transform:none}`,
    );
  for (let i = 1; i < 4; i++)
    move(
      i,
      `${30 + 5 * i}%{transform:none}${43 + 5 * i}%{transform:scale(.16)}${57 + 5 * i}%{transform:scale(1.16)}${70 + 5 * i}%{transform:none}`,
    );
}
for (const quiz of [false, true]) {
  const { move } = score(quiz ? "quiz" : "question-mark", 1830, {
    separateStrokes: true,
  });
  const head = quiz ? 2 : 1;
  // Keep the point present until the hook is legible again.
  trace(move, head, 16, 42);
  const h = quiz ? 1.16 : 2.64;
  move(
    head + 1,
    `21%{transform:translateY(${-h}px) scale(1.21)}43%{transform:none}54%{transform:translateY(${-h}px) scale(.54)}69%{transform:scale(1.46,.81)}83%{transform:scale(.94)}`,
  );
}
{
  const { move } = score("quote", 1860);
  for (const [i, t, x] of [
    [1, 16, 6.5],
    [3, 39, 17.5],
  ])
    move(
      [i, i + 1],
      `${t - 9}%{transform:none}${t}%{transform:translateY(1.75px) scale(.74) rotate(-16deg)}${t + 16}%{transform:translateY(-1.4px) rotate(9deg)}${t + 31}%{transform:translateY(.64px)}${t + 45}%{transform:none}`,
      x,
      14,
    );
}
{
  const { move } = score("rabbit", 2250);
  // Ears pivot behind the head at different times. The second twitch
  // is smaller. Keep the two eyes in the same blink.
  for (const [i, x, t, s] of [
    [3, 10.144, 14, -1],
    [4, 13.856, 33, 1],
  ])
    move(
      i,
      `${t - 9}%{transform:none}${t}%{transform:rotate(${s * 27}deg)}${t + 15}%{transform:rotate(${-s * 12}deg)}${t + 26}%{transform:rotate(${s * 11}deg)}${t + 41}%{transform:none}`,
      x,
      11.892,
    );
  move(
    [1, 2],
    "16%{transform:translateX(-1.12px)}27%{transform:scaleY(.13)}36%,60%{transform:translateX(1.22px) scale(1.29)}72%{transform:scaleY(.12)}83%{transform:none}",
    12,
    15.123,
  );
}
{
  const { move, dot } = score("radar", 2490);
  move(
    2,
    "0%{transform:rotate(0deg);animation-timing-function:linear}100%{transform:rotate(360deg)}",
    12,
    12,
  );
  for (const [t, r] of [
    [17, 6.98],
    [46, 4.14],
    [75, 6.97],
  ]) {
    const angle = (t / 50 - 0.25) * Math.PI;
    dot(
      12 + r * Math.cos(angle),
      12 + r * Math.sin(angle),
      1.37,
      `${t - 2}%{opacity:0;transform:scale(.16)}${t + 4}%{opacity:1;transform:scale(1.12)}${t + 21}%{opacity:0;transform:scale(.53)}`,
    );
  }
}
{
  const { move } = score("radiation", 2180);
  move(
    [2, 3, 4],
    "12%{transform:rotate(-9deg) scale(.92)}58%{transform:rotate(125deg) scale(.97)}74%{transform:rotate(118deg)}100%{transform:rotate(120deg)}",
    12,
    12,
  );
  move(1, "22%,61%{transform:scale(1.85)}43%,80%{transform:scale(.73)}", 12, 12);
}
{
  const { move } = score("radio", 2220, { separateStrokes: true });
  move(
    4,
    "18%{transform:rotate(12deg) scaleX(.64)}39%,61%{transform:rotate(-3deg) scaleX(1.18)}77%{transform:rotate(6deg) scaleX(.8)}",
    6,
    7,
  );
  move(1, "26%,52%,73%{transform:scale(1.24)}38%,63%{transform:scale(.68)}", 8.5, 13.5);
  for (let i = 0; i < 2; i++)
    move(
      2 + i,
      `${16 + 12 * i}%,${49 + 12 * i}%{transform:scaleX(.62)}${31 + 12 * i}%,${64 + 12 * i}%{transform:scaleX(1.52)}`,
      16.5,
      12 + 4 * i,
    );
}
{
  const { move } = score("radio-tower", 2090);
  for (const i of [1, 2])
    move(
      i,
      [5 + (i - 1) * 12, 46 + (i - 1) * 12]
        .map(
          (t) =>
            `${t}%{transform:none;opacity:1}${t + 6}%{opacity:0;transform:scale(1.05)}${t + 12}%{transform:scale(.53);opacity:0}${t + 23}%{transform:scale(.87);opacity:1}${t + 33}%{transform:none}`,
        )
        .join(""),
      12,
      8.5,
    );
  move(4, "9%,50%{transform:scale(1.33)}23%,64%{transform:scale(.72)}", 12, 8.5);
}
{
  const { move, ink } = score("rain-barrel", 1950, { separateStrokes: true });
  move(
    4,
    "14%{transform:translateY(-1px) scale(.58)}37%{transform:translateY(2.24px) scale(1.38,.51)}49%{transform:translateY(1.1px) scale(.81,.68)}72%{transform:none}",
    8,
    9,
  );
  ink(
    "M5.26 12.58Q8 11.26 10.74 12.58",
    "28%{opacity:0;transform:scaleX(.09)}43%{opacity:1;transform:none}67%{opacity:0;transform:scaleX(1.19)}",
    8,
    12.5,
    0.91,
  );
}
{
  const { move } = score("rainbow", 2210);
  // Stagger the three arcs so at least one is always recognizable.
  for (let i = 1; i <= 3; i++) {
    const t = 4 + 21 * (i - 1);
    move(
      i,
      `0%,100%{stroke-dasharray:1.21 1.21;stroke-dashoffset:0}${t}%{stroke-dashoffset:0;opacity:1}${t + 10}%{opacity:0;stroke-dashoffset:1.15}${t + 15}%{opacity:1}${t + 38}%{stroke-dashoffset:0}`,
    );
  }
}
{
  const { carry, ink } = score("rake", 2160);
  carry(
    "19%{transform:translate(2.52px,-2.11px) scale(.63)}52%{transform:translate(-3px,3px) scale(.68)}71%{transform:translate(-1.94px,1.41px) scale(.65) rotate(-7deg)}",
    12,
    12,
  );
  for (const [x, y] of [
    [14, 5],
    [17, 8],
    [20, 11],
  ])
    ink(
      `M${x} ${y}l-4.1 4.1`,
      "0%,100%{stroke-dasharray:7}22%{opacity:0;stroke-dashoffset:6}37%{opacity:1}52%{stroke-dashoffset:0;opacity:1}70%{opacity:0;stroke-dashoffset:-6}",
      x,
      y,
      1.37,
    );
}
