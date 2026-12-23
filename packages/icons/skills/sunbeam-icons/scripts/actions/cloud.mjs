import { score } from "./score.mjs";
{
  const { move, dot, ink } = score("cloud-computing", 2560);
  move(
    1,
    "13%{transform:scale(.92,.8)}28%{transform:scale(1.02,1.09)}46%{transform:scale(.96,.91)}63%{transform:none}",
    12,
    16,
  );
  ink(
    "M10 11H14M12 9V13",
    "8%{opacity:0;transform:rotate(-90deg) scale(.41)}25%,35%{opacity:1;transform:none}54%{opacity:0;transform:rotate(90deg) scale(.4)}",
    12,
    11,
    1.73,
  );
  for (const j of [-1, 0, 1]) {
    const t = 34 + 7 * (j + 1);
    dot(
      12 + 4 * j,
      16,
      1.89,
      `${t}%{opacity:0}${t + 9}%{opacity:1;transform:translateY(1px)}${t + 19}%{opacity:1;transform:translateY(4.75px)}${t + 29}%{opacity:1;transform:translate(${j * 4.56}px,5px)}${t + 38}%{opacity:0;transform:translate(${j * 5}px,5px) scale(.43)}`,
    );
  }
}
{
  const { move, dot } = score("cloud-data-connection", 2380);
  dot(
    3,
    18,
    1.82,
    "2%{opacity:0}10%{opacity:1;transform:none}24%{opacity:1;transform:translateX(6px)}29%{opacity:0;transform:translateX(7px)}",
  );
  const stops = [
    [0, 2, 0],
    [24, 2, 0],
    [36, 3.46, -1.84],
    [55, 2.61, -1.36],
    [69, 1.88, 0.32],
    [86, 2, 0],
    [100, 2, 0],
  ];
  move(1, stops.map(([t, , y]) => `${t}%{transform:translateY(${y}px)}`).join(""));
  move(2, stops.map(([t, r, y]) => `${t}%{d:path("M12 ${13 + y}V${18 - r}")}`).join(""));
  move(3, stops.map(([t, r]) => `${t}%{transform:scale(${r / 2})}`).join(""), 12, 18);
  for (const s of [-1, 1])
    move(
      s < 0 ? 5 : 4,
      stops.map(([t, r]) => `${t}%{d:path("M${12 + 9 * s} 18H${12 + s * r}")}`).join(""),
    );
  dot(
    12,
    11,
    1.81,
    "34%{opacity:0}43%{opacity:1;transform:translateY(-3px)}53%{opacity:1;transform:translateY(-3px)}64%{opacity:0}",
  );
  dot(
    14,
    18,
    1.82,
    "62%{opacity:0}68%{opacity:1;transform:translateX(1px)}82%{opacity:1;transform:translateX(6px)}89%{opacity:0;transform:translateX(7px)}",
  );
}
{
  const { move, ink } = score("cloud-storm", 2230);
  move(
    1,
    "16%{transform:translateY(1.47px) scaleX(.9)}27%{transform:translateY(-1px)}34%{transform:none}49%{transform:translateY(1.13px) scaleX(.94)}57%{transform:translateY(-1.24px)}66%{transform:none}",
    12,
    12,
  );
  move(
    2,
    "0%,100%{stroke-dasharray:1.23 1.23;stroke-dashoffset:0}14%,46%{opacity:0;stroke-dashoffset:1.2;transform:translateY(-2.8px)}18%,51%{opacity:1}24%,56%{stroke-dashoffset:0;transform:scale(1.43,1.08)}34%,74%{stroke-dashoffset:0;opacity:1;transform:none}",
    12,
    18,
  );
  for (const t of [21, 54])
    ink(
      "M6.8 20.3L5.5 21.84M17.7 20.3L19.42 21.84",
      `${t}%{opacity:0;transform:scale(.69)}${t + 7}%{opacity:1;transform:none}${t + 17}%{opacity:0;transform:scale(1.16)}`,
      12,
      17,
      1.61,
    );
}
