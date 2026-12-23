import { score } from "./score.mjs";
{
  const { move } = score("glass-water", 2110);
  // Follow the taper of the glass as the free surface tips and settles.
  const wave = (h, tilt, r) => {
    const start = 4.7 + (h - 9) * 0.1;
    const point = (i) => `${start + ((12 - start) * i) / 2} ${h + (tilt * (i - 2)) / 2}`;
    return (
      `M${point(0)}` +
      [1, 2, 3, 4].map((i) => `A${r} ${r} 0 0 ${i % 2} ${point(i)}`).join("")
    );
  };
  move(
    1,
    [
      [0, 9, 0, 2.3],
      [24, 15.3, -2.3, 2.9],
      [48, 7.84, 1.95, 2.15],
      [67, 10.5, -1.12, 2.72],
      [82, 8.68, 0.52, 2.18],
      [100, 9, 0, 2.3],
    ]
      .map(([t, ...p]) => `${t}%{d:path("${wave(...p)}")}`)
      .join(""),
  );
}
{
  const { carry, ink } = score("glasses", 1820);
  carry(
    "18%{transform:translateY(2.7px) rotate(-5deg)}44%{transform:translateY(-2.6px) rotate(2deg)}61%{transform:translateY(-1.86px)}83%{transform:translateY(.61px)}",
    12,
    12,
  );
  for (const [x, t] of [
    [5.75, 36],
    [18.25, 47],
  ])
    ink(
      `M${x - 0.86} 11.11l1.72 -2.11`,
      `${t}%{opacity:0;transform:translateX(-1.45px)}${t + 9}%{opacity:1;transform:none}${t + 19}%{opacity:0;transform:translate(1.36px,.65px)}`,
      undefined,
      undefined,
      1.46,
    );
}
{
  const { ink } = score("globe-stand", 2190);
  // Project successive half-meridians onto the tilted axis. The two
  // poles stay inside the circular stroke for every longitude.
  for (const start of [0, 19, 44]) {
    const frames = [];
    for (let j = 0; j <= 12; j++) {
      const k = j / 12;
      const longitude = -5.96 * Math.cos(Math.PI * k);
      const arc = `M11 2.29C${11 + 1.325 * longitude} 2.29 ${11 + 1.325 * longitude} 14.21 11 14.21`;
      const opacity = Math.min(1, j / 2, (12 - j) / 2);
      frames.push(
        `${start + j * 4.5}%{d:path("${arc}");transform:rotate(55deg);opacity:${opacity};animation-timing-function:linear}`,
      );
    }
    ink("M11 2.29C11 2.29 11 14.21 11 14.21", frames.join(""), 11, 8.25, 1.64);
  }
}
{
  const { move, carry, dot } = score("glue", 1910);
  carry(
    "15%{transform:translateY(.47px)}37%,46%{transform:translateY(.69px) scaleY(.77)}71%{transform:translateY(.15px)}",
    8,
    14,
  );
  move(3, "19%{transform:none}44%{transform:scaleX(1.97)}70%{transform:scaleX(.68)}");
  dot(
    8,
    1.65,
    0.97,
    "27%{opacity:0;transform:translateY(3.77px) scale(.2)}44%{opacity:1;transform:translateY(2.11px) scaleY(1.22)}56%{transform:none;opacity:1}69%{transform:translateY(-.4px) scale(.42);opacity:0}",
  );
}
{
  const { move, mask, dot } = score("golf-flag", 2170);
  move(
    3,
    "18%{transform:scaleX(.58) skewY(12deg)}37%{transform:scaleX(1.27) skewY(-5deg)}61%{transform:scaleX(.73) skewY(7deg)}81%{transform:scaleX(1.15) skewY(-4deg)}",
    11,
    6,
  );
  mask("flag", 3);
  dot(
    17,
    11,
    1.48,
    "6%{opacity:0;transform:translate(4px,-3px)}21%{opacity:1;transform:translate(3px,5px)}34%{transform:translate(1px,2px)}49%{transform:translate(0px,5px)}58%{transform:translate(-1px,4px)}70%{opacity:1;transform:translate(-2px,7.7px)}82%{opacity:0;transform:translate(-3px,8.2px) scale(.2)}",
  );
}
{
  const { move, carry } = score("graduation-cap", 2010);
  carry(
    "16%{transform:translateY(1.7px)}39%{transform:translateY(-2.31px) rotate(-6deg)}57%{transform:translateY(-1.71px) rotate(4deg)}76%{transform:translateY(1px)}87%{transform:translateY(-.28px)}",
    12,
    12,
  );
  move(
    1,
    '0%,100%{d:path("M20.825 8.764L22 8.75L22 15.5")}23%{d:path("M20.825 8.764L22 8.75L19 14.91")}48%{d:path("M20.825 8.764L22 8.75L22.45 15.48")}69%{d:path("M20.825 8.764L22 8.75L18.9 14.75")}86%{d:path("M20.825 8.764L22 8.75L22.29 15.48")}',
  );
}
{
  const { move } = score("graph-hub", 1960, { separateStrokes: true });
  for (const [i, x, y] of [
    [1, -1, -1],
    [2, 1, -1],
    [3, 1, 1],
    [4, -1, 1],
  ]) {
    const t = i * 8;
    const poses = [
      [0, 0],
      [t, 0],
      [t + 19, -3.21],
      [t + 38, 0.43],
      [t + 51, -0.56],
      [t + 62, 0],
    ];
    move(
      i,
      poses
        .map(
          ([t, r]) =>
            `${t}%{d:path("M${12 + 3.182 * x} ${12 + 3.182 * y}L${12 + (9 + r) * x} ${12 + (9 + r) * y}")}`,
        )
        .join(""),
    );
    move(
      i + 5,
      poses.map(([t, r]) => `${t}%{transform:translate(${r * x}px,${r * y}px)}`).join(""),
    );
  }
}
{
  const { move, ink } = score("graphics-card", 2110);
  ink(
    "M5.02 7.5H7.58M6.3 6.22V8.78",
    "7%{opacity:0;transform:rotate(0deg)}25%,69%{opacity:1}95%,100%{transform:rotate(630deg);opacity:0}",
    6.3,
    7.5,
    0.85,
  );
  move(
    4,
    "17%{transform:scaleY(.31)}36%{transform:scaleY(1.83)}56%{transform:scaleY(.58)}75%{transform:scaleY(1.34)}",
  );
}
{
  const { move, ink } = score("greenhouse", 2180);
  move(2, "16%{transform:none}37%,63%{transform:scaleX(.45)}84%{transform:none}", 6, 14);
  ink(
    "M10.5 13V10.3M10.5 11.4L9 10M10.5 11.4L12 9.5",
    "28%{opacity:0;transform:scale(.1)}51%{opacity:1;transform:scale(1.09)}63%{opacity:1;transform:none}79%{opacity:0;transform:scale(.12)}",
    10.5,
    13,
    1.01,
  );
}
