import { score, trace } from "./score.mjs";
{
  const { move } = score("notebook-tabs", 2290);
  // One tab opens into the adjacent space, then the next takes its place.
  const poses = [
    [0, 16, 8, 16],
    [18, 13, 11, 16],
    [42, 13, 6, 18],
    [63, 13, 8, 12],
    [81, 16.67, 8.35, 16.34],
    [100, 16, 8, 16],
  ];
  for (const i of [1, 2, 3])
    move(
      i,
      poses
        .map(([t, x, y, v]) => {
          const d =
            i === 1
              ? `M${x} 2L${x} 22`
              : `M${x} ${i === 2 ? y : v}L20 ${i === 2 ? y : v}`;
          return `${t}%{d:path("${d}")}`;
        })
        .join(""),
    );
}
{
  const { move } = score("notebook-text", 2090);
  for (const [i, t] of [
    [1, 19],
    [2, 41],
    [3, 62],
  ])
    trace(move, i, t, i === 3 ? 14 : 19);
}
{
  const { move } = score("notepad", 2180);
  // Lift both lines toward the top binding and feed a fresh note in.
  for (const i of [1, 2])
    move(
      i,
      `${5 * i}%{transform:none}${17 * i}%{opacity:0;transform:translateY(${-3 - 4 * (i - 1)}px) scaleX(.52)}${21 * i}%{opacity:0;transform:translateY(${9 - 4 * (i - 1)}px) scaleX(.61)}${42 + 21 * i}%{opacity:1;transform:none}`,
    );
}
{
  const { move } = score("nut-bolt", 2060);
  // A hex nut advances by one flat per ratchet stroke.
  move(
    2,
    "12%{transform:rotate(-6deg)}29%,41%{transform:rotate(60deg)}57%,69%{transform:rotate(120deg)}85%{transform:rotate(183deg)}100%{transform:rotate(180deg)}",
    12,
    12,
  );
  move(
    1,
    "29%,41%{transform:scale(.81)}57%,69%{transform:scale(.62)}87%{transform:scale(1.03)}",
    12,
    12,
  );
}
{
  const { move } = score("octagon", 1930);
  move(
    1,
    "14%{transform:rotate(-5deg) scale(.93)}47%{transform:rotate(46deg) scale(.71)}72%{transform:rotate(94deg) scale(.94)}100%{transform:rotate(90deg)}",
    12,
    12,
  );
}
{
  const { move } = score("octagon-alert", 1690);
  move(
    1,
    "16%{transform:translateY(1px) scaleY(.67)}31%{transform:translateY(-.71px) scaleY(1.22)}45%{transform:translateY(1.85px) scaleY(.74)}62%{transform:translateY(-.43px)}",
    12,
    9.5,
  );
  move(
    2,
    "28%{transform:translateY(1.23px) scale(1.34,.73)}42%{transform:translateY(-1.63px) scale(.83,1.27)}57%{transform:translateY(.47px)}",
    12,
    17,
  );
}
{
  const { move } = score("octagon-minus", 1620);
  move(
    1,
    "16%{transform:scaleX(.6)}32%{transform:translateX(-1.25px) scaleX(.27)}57%{transform:translateX(1px) scaleX(1.16)}74%{transform:scaleX(.86)}",
    12,
    12,
  );
}
{
  const { move } = score("octagon-pause", 1840);
  for (const [i, x, s] of [
    [1, 10, -1],
    [2, 14, 1],
  ])
    move(
      i,
      `17%{transform:translateX(${s * 1.57}px) scaleY(.6)}35%{transform:translateY(${s * 2}px) scaleY(.86)}54%{transform:translateY(${-s * 2}px) scaleY(.86)}69%{transform:scaleY(1.17)}81%{transform:none}`,
      x,
      12,
    );
}
{
  const { move } = score("office-chair", 1980, { separateStrokes: true });
  // The piston compresses between the moving seat and stationary feet.
  const poses = [
    [0, 0],
    [23, 1.96],
    [43, 1.96],
    [59, -0.63],
    [72, 0.58],
    [87, -0.24],
    [100, 0],
  ];
  move([1, 2], poses.map(([t, y]) => `${t}%{transform:translateY(${y}px)}`).join(""));
  move(3, poses.map(([t, y]) => `${t}%{d:path("M8 ${9.5 + y}V13")}`).join(""));
}
{
  const { move } = score("oil-can", 2190, { separateStrokes: true });
  move(3, "17%,55%{transform:scaleY(.28)}34%,72%{transform:scaleY(1.54)}", 8, 10);
  move(4, "17%,55%{transform:translateY(1.44px)}34%,72%{transform:translateY(-1.08px)}");
  move(
    1,
    "9%{transform:translateY(4.1px) scale(.64);opacity:0}16%{transform:translate(-1px,-5.5px) scale(.16);opacity:0}26%{opacity:1;transform:translate(-.77px,-2.85px) scale(.86,1.32)}44%{transform:translateY(6.5px) scale(.8);opacity:0}54%{transform:translate(-1px,-5.5px) scale(.16);opacity:0}69%{opacity:1;transform:translate(-.43px,-2px) scale(.81,1.22)}82%{transform:translateY(1px)}",
    21.5,
    14.5,
  );
}
{
  const { move, mask, ink } = score("ointment", 2230);
  move(
    3,
    "16%{transform:translateY(1px)}36%,66%{transform:translate(-1.44px,7px) rotate(75deg)}84%{transform:translateY(-.43px)}",
    21,
    12,
  );
  move(
    [1, 2],
    "24%{transform:none}43%{transform:scale(.73,.84)}63%{transform:scale(.58,.74)}87%{transform:none}",
    16,
    12,
  );
  mask("tube", 2);
  ink(
    "M16 12C20 14 22 11 20.5 8.5",
    "28%{opacity:0;stroke-dashoffset:9}40%,61%{opacity:1}63%{stroke-dashoffset:0}78%{opacity:0;stroke-dashoffset:9}0%,100%{stroke-dasharray:10}",
    16,
    12,
    1.86,
  );
}
{
  const { move } = score("option", 1710);
  // Press the raised key and fold both arms toward the baseline.
  move(
    1,
    "19%{transform:translateY(-1px)}39%,56%{transform:translateY(7.34px)}73%{transform:translateY(-.6px)}",
  );
  move(
    2,
    '0%,100%{d:path("M3 4L9 4L15 22L21 22")}39%,56%{d:path("M3 11.34L9 11.34L15 22L21 22")}',
  );
}
{
  const { move } = score("orbit", 2360);
  // Advance the arcs and their satellites by exactly half an orbit.
  move(
    [1, 2, 3],
    "0%{transform:rotate(0deg);animation-timing-function:cubic-bezier(.36,0,.32,1)}100%{transform:rotate(180deg)}",
    12,
    12,
  );
}
{
  const { move } = score("outdent", 1980);
  move(
    1,
    "17%{transform:translateX(1.48px)}34%{transform:translateX(-1.07px)}46%,72%{opacity:0;transform:translateX(-1px) scale(.28)}87%{opacity:1;transform:none}",
    4,
    12,
  );
  for (const i of [3, 4])
    move(
      i,
      `${i * 4 + 17}%{transform:none}${i * 4 + 36}%,62%{transform:scaleX(1.79)}78%{transform:none}`,
      21,
      12,
    );
}
{
  const { move } = score("oval", 2160);
  // Keep the stroke weight as the two radii exchange along the axes.
  move(
    1,
    [
      [0, 10, 7],
      [17, 10, 4.2],
      [36, 8.52, 8.52],
      [56, 5.34, 10],
      [77, 9.37, 7.8],
      [88, 10, 6.23],
      [100, 10, 7],
    ]
      .map(
        ([t, a, b]) =>
          `${t}%{d:path("M${12 - a} 12A${a} ${b} 0 0 1 ${12 + a} 12A${a} ${b} 0 0 1 ${12 - a} 12Z")}`,
      )
      .join(""),
  );
}
{
  const { move, ink } = score("oven", 2380);
  move(
    1,
    "16%{transform:translateY(.84px)}36%,62%{transform:translateY(4.6px)}79%{transform:translateY(-.41px)}",
  );
  move(2, "16%{transform:none}36%,62%{transform:scaleY(.53)}82%{transform:none}", 12, 17);
  for (const [i, x] of [9, 12, 15].entries()) {
    const t = 27 + i * 7;
    ink(
      `M${x} 9c-2-1.56 2-2.26 0-3.84`,
      `${t}%{transform:translateY(1px) scaleY(.36);opacity:0}${t + 12}%{transform:none;opacity:1}${t + 29}%{transform:translateY(-1px) scaleY(.47);opacity:0}`,
      x,
      7,
      1.38,
    );
  }
}
{
  const { move } = score("overline", 1620);
  trace(move, 1, 28, 39);
  move(
    2,
    "22%{transform:translateY(1.25px) scale(.69)}49%{transform:translateY(-1.17px) scale(1.08)}68%{transform:scale(.94)}",
    12,
    14,
  );
}
{
  const { move } = score("owl", 2540);
  // Look to the side, blink and tilt the head as the eyes reopen.
  move(
    [1, 2],
    "13%,27%{transform:translate(-1.15px,.18px)}35%{transform:scaleY(.11)}46%,66%{transform:translateX(1.38px) rotate(12deg)}75%{transform:scaleY(.11)}86%{transform:none}",
    12,
    11.25,
  );
  move(
    3,
    "16%{transform:translateX(-.71px)}46%,66%{transform:translateX(.71px) scaleY(1.32)}",
    12,
    17.34,
  );
}
