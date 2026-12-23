import { score } from "./score.mjs";
const r = (x) => +x.toFixed(3);
{
  const { move, ink, dot } = score("circuit-antenna", 2510);
  dot(
    12,
    20,
    1.85,
    "3%{opacity:0}10%{opacity:1;transform:none}26%{opacity:1;transform:translateY(-10px)}33%{opacity:0;transform:translateY(-10px)}",
  );
  move(
    2,
    "18%{transform:scaleX(.63)}31%{transform:scaleX(1.12)}45%{transform:scaleX(.75)}57%{transform:scaleX(1.09)}",
    12,
    10,
  );
  for (const t of [21, 47])
    ink(
      "M5 9Q6 12 9.5 13M14.5 13Q18 12 19 9",
      `${t}%{opacity:0;transform:scale(.53)}${t + 11}%{opacity:1;transform:none}${t + 25}%{opacity:1;transform:scale(1.37) translateY(1px)}${t + 36}%{opacity:0;transform:scale(1.46) translateY(2px)}`,
      12,
      9,
      1.71,
    );
}
{
  const { move, ink } = score("circuit-buzzer", 2170);
  const stops = [0, 1, -1, 1, -1, 0, 0.74, -0.74, 0.74, -0.74, 0];
  move(
    1,
    stops
      .map(
        (k, i) =>
          `${i * 9}%{transform:skewX(${k * 13}deg) scaleY(${r(1 - 0.24 * Math.abs(k))})}`,
      )
      .join(""),
    12,
    13,
  );
  for (const t of [3, 25, 48])
    ink(
      "M4 6Q12 .3 20 6",
      `${t}%{opacity:0;transform:translateY(1.4px) scaleX(.52)}${t + 10}%{opacity:1;transform:none}${t + 21}%{opacity:0;transform:translateY(-1.7px) scaleX(1.26)}`,
      12,
      6,
      1.7,
    );
}
{
  const { move, ink } = score("circuit-microphone", 2320);
  const poses = [
    [0, 17],
    [17, 17],
    [25, 15],
    [34, 17.54],
    [42, 15.9],
    [52, 17],
    [62, 14.72],
    [71, 17.84],
    [79, 16.21],
    [100, 17],
  ];
  move(
    1,
    poses
      .map(
        ([t, x]) =>
          `${t}%{d:path("M7 12A${(x - 7) / 2} 5 0 1 0 ${x} 12A${(x - 7) / 2} 5 0 1 0 7 12")}`,
      )
      .join(""),
  );
  move(2, poses.map(([t, x]) => `${t}%{transform:translateX(${r(x - 17)}px)}`).join(""));
  for (const t of [0, 37])
    ink(
      "M22 6Q17.6 12 22 18",
      `${t}%{opacity:0;transform:translateX(.5px) scaleY(1.24)}${t + 13}%{opacity:1;transform:none}${t + 24}%{opacity:0;transform:translateX(-3px) scaleY(.53)}`,
      22,
      12,
      1.63,
    );
}
for (const kind of ["ground", "ground-chassis", "ground-digital"]) {
  const { move, dot } = score("circuit-" + kind, 2230);
  const x = kind === "ground-chassis" ? 13 : 12;
  for (const t of [0, 38])
    dot(
      x,
      5,
      1.87,
      `${t}%{opacity:0}${t + 8}%{opacity:1;transform:none}${t + 21}%{opacity:1;transform:translateY(6px)}${t + 26}%{opacity:0;transform:translateY(8px)}`,
    );
  if (kind === "ground") {
    for (let i = 0; i < 3; i++) {
      const t = 15 + 6 * i;
      move(
        i + 2,
        `${t}%{transform:none}${t + 9}%{transform:scaleX(${1.25 + i * 0.54})}${t + 23}%{transform:scaleX(.54)}${t + 37}%{transform:none}${t + 47}%{transform:scaleX(${1.16 + i * 0.39})}${t + 62}%{transform:none}`,
        12,
        13 + i * 3,
      );
    }
  } else if (kind === "ground-chassis") {
    for (let i = 0; i < 3; i++) {
      const t = 13 + i * 5;
      move(
        i + 3,
        `${t}%{transform:scaleY(.72)}${t + 13}%{transform:skewX(24deg) scaleY(1.44)}${t + 28}%{transform:none}${t + 45}%{transform:skewX(27deg) scaleY(1.32)}${t + 61}%{transform:none}`,
        7 + i * 6,
        12,
      );
    }
  } else {
    move(
      2,
      "14%{transform:scale(1.41,.52)}29%{transform:scale(.65,1.13)}41%{transform:none}52%{transform:scale(1.33,.64)}67%{transform:scale(.62,1.16)}81%{transform:scale(1.1,.89)}",
      12,
      13,
    );
  }
}
for (const kind of ["diode", "diode-schottky", "diode-zener", "led", "photodiode"]) {
  const { move, dot } = score("circuit-" + kind, 2490);
  const lamp = kind === "led",
    sensor = kind === "photodiode",
    optical = lamp || sensor;
  const y = optical ? 16 : 12;
  const reverse = kind === "diode-zener";
  const t = sensor ? 24 : 0;
  // An LED emits after forward conduction. A photodiode receives
  // light before conduction. The Zener responds under reverse bias.
  const travel = reverse ? -1 : 1;
  for (const k of [t, t + 26]) {
    dot(
      12 - 9 * travel,
      y,
      1.86,
      `${k}%{opacity:0}${k + 6}%{opacity:1;transform:none}${k + 18}%{opacity:1;transform:translateX(${9 * travel}px)}${k + 31}%{opacity:1;transform:translateX(${18 * travel}px)}${k + 37}%{opacity:0;transform:translateX(${18 * travel}px) scale(.36)}`,
    );
  }
  move(
    3,
    `${t + 6}%{transform:scaleY(.74)}${t + 17}%{transform:scaleY(${optical ? 1.2 : 1.58})}${t + 32}%{transform:scaleY(.64)}${t + 45}%{transform:scaleY(${optical ? 1.17 : 1.41})}${t + 62}%{transform:none}`,
    8,
    y,
  );
  if (optical) {
    for (let i = 0; i < 2; i++) {
      const a = (lamp ? 21 : 2) + i * 9;
      const near = "translate(-2.29px,2.29px) scale(.61)";
      const far = "translate(1.5px,-1.5px) scale(.74)";
      move(
        [5 + 2 * i, 6 + 2 * i],
        `${a}%{opacity:0;transform:${lamp ? near : far}}${a + 13}%{opacity:1;transform:none}${a + 24}%{opacity:0;transform:${lamp ? far : near}}${a + 27}%{opacity:0;transform:${lamp ? near : far}}${a + 38}%{opacity:1;transform:none}${a + 49}%{opacity:0;transform:${lamp ? far : near}}${a + 51}%{opacity:0;transform:none}${a + 65}%{opacity:1}`,
        11 + 7 * i,
        5,
      );
    }
  } else {
    const h = kind.endsWith("schottky") ? 1.34 : 1.71;
    move(
      4,
      `${reverse ? 9 : 22}%{transform:scaleY(${h})}${reverse ? 23 : 36}%{transform:scaleY(.63)}${reverse ? 35 : 48}%{transform:scaleY(${h})}${reverse ? 51 : 63}%{transform:scaleY(.8)}`,
      16,
      12,
    );
  }
}
for (const p of [false, true]) {
  const { move, dot } = score("circuit-mosfet-" + (p ? "p" : "n"), 2450);
  // Bias the gate, then conduct along the channel. Reverse the
  // entire route for the complementary device, including its arrow.
  move(
    2,
    "13%{transform:scaleY(.53)}28%,66%{transform:scaleY(1.49)}79%{transform:scaleY(.82)}",
    7,
    12,
  );
  move(3, "12%{transform:scaleY(.68)}27%,68%{transform:scaleY(1.36)}", 11, 12);
  const route = [
    [19, 3],
    [19, 8],
    [11, 8],
    [11, 16],
    [19, 16],
    [19, 21],
  ];
  if (p) route.reverse();
  dot(
    19,
    route[0][1],
    2,
    route
      .map(
        ([x, y], i) =>
          `${17 + i * 11}%{transform:translate(${x - 19}px,${y - route[0][1]}px);opacity:1;animation-timing-function:linear}`,
      )
      .join("") + "12%,79%{opacity:0}",
  );
  move(
    6,
    p
      ? "19%{transform:translateX(2px)}39%{transform:translateX(-1px)}56%{transform:translateX(1.74px)}71%{transform:translateX(-1px)}"
      : "27%{transform:translateX(-1.85px)}43%{transform:translateX(1.31px)}58%{transform:translateX(-1.95px)}73%{transform:translateX(1.25px)}",
    15,
    16,
  );
}
