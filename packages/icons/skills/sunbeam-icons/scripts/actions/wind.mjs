import { score, trace } from "./score.mjs";

{
  const { carry, dot } = score("wheelbarrow", 2470);
  // Tip about the axle and let the load fall past the front lip.
  carry(
    "17%{transform:translate(-1.3px,-.26px) scale(.84)}39%,58%{transform:translate(-2.5px,-.7px) rotate(48deg) scale(.71)}79%{transform:translate(-.82px,-.3px) rotate(-6deg) scale(.86)}",
    11.5,
    12.5,
  );
  for (let i = 0; i < 2; i++) {
    const t = 33 + i * 13;
    dot(
      12.9,
      9.88,
      0.73,
      `${t}%{opacity:0;transform:scale(.18)}${t + 9}%{opacity:1;transform:translate(.86px,.6px)}${t + 19}%{opacity:1;transform:translate(1.23px,3.29px)}${t + 24}%{opacity:0;transform:translate(1.26px,4.3px)}`,
    );
  }
}
{
  const { carry, ink } = score("wheelchair", 2440);
  carry(
    "19%{transform:translateX(-1.24px) scale(.8)}38%{transform:translateX(-.76px) rotate(-11deg) scale(.74)}57%{transform:translateX(3.1px) scale(.76)}73%{transform:translateX(2.82px) rotate(3deg) scale(.78)}88%{transform:translateX(.43px) scale(.91)}",
    8.75,
    15.25,
  );
  ink(
    "M2 8h4M2 11h2",
    "32%{opacity:0;transform:scaleX(.28)}56%{opacity:1;transform:none}73%{opacity:0;transform:scaleX(.2)}",
    2,
    10,
    1.43,
  );
}
{
  const { move, reveal } = score("whistle", 2170);
  move(
    1,
    "15%{transform:translateX(-1.53px)}28%{transform:translate(1.46px,-1.39px)}44%{transform:translate(1.12px,1.68px)}58%{transform:translate(-1.57px,-1.18px)}71%{transform:translate(1.46px,-.93px)}84%{transform:translate(-.66px,1.32px)}",
  );
  reveal(
    "sound",
    "14%{opacity:0;transform:translate(-1px,1.46px) scale(.63)}29%{opacity:1;transform:translateX(-1px)}43%{opacity:0;transform:translate(-1px,1.46px) scale(.63)}61%,72%{opacity:1;transform:translateX(-1px)}91%{opacity:0}",
    19,
    2,
  );
}
{
  const { move, dot } = score("whiteboard", 2290);
  trace(move, 1, 19, 28);
  trace(move, 2, 56, 23);
  dot(
    7,
    8,
    1.1,
    "16%{opacity:0;transform:none}19%{opacity:1;transform:none}47%{transform:translateX(10px)}56%{transform:translateY(4px)}79%{opacity:1;transform:translate(5.5px,4px)}87%{opacity:0;transform:translate(6.6px,3.1px)}",
  );
}
{
  const { move } = score("whole-word", 2180);
  move(
    1,
    '0%,100%{d:path("M3 17V19A2 2 0 0 0 5 21H19A2 2 0 0 0 21 19V17")}21%{d:path("M3 17V19A2 2 0 0 0 5 21H9A2 2 0 0 0 11 19V17")}49%{d:path("M13 17V19A2 2 0 0 0 15 21H19A2 2 0 0 0 21 19V17")}68%{d:path("M13 17V19A2 2 0 0 0 15 21H19A2 2 0 0 0 21 19V17")}',
  );
  move(
    2,
    "21%{transform:translateY(1.39px)}37%{transform:translateY(-1.92px)}51%{transform:none}",
  );
  move(
    3,
    "38%{transform:none}54%{transform:translateY(1.27px)}68%{transform:translateY(-1.04px)}82%{transform:none}",
  );
}
for (const [n, name] of ["wifi-low", "wifi-high", "wifi"].entries()) {
  const { move } = score(name, 1960 + 170 * n);
  move(
    1,
    "11%{transform:scale(1.27)}26%{transform:scale(.73)}44%{transform:scale(1.24)}67%{transform:scale(.81)}",
    12,
    20.8,
  );
  // Pulse outwards twice. Keep the nearest arc legible even at low signal.
  for (let i = 0; i <= n; i++) {
    const t = 8 * i;
    const a = i ? 0.38 : 0.79;
    move(
      i + 2,
      `${t}%{transform:none}${t + 12}%{transform:scale(.69);opacity:${a}}${t + 26}%{transform:scale(1.05);opacity:1}${t + 41}%{transform:scale(.77);opacity:${a}}${t + 59}%{transform:scale(1.03);opacity:1}${t + 74}%{transform:none}`,
      12,
      20.8,
    );
  }
}
{
  const { move } = score("wind", 2290);
  for (const [i, t] of [3, 26, 49].entries()) {
    move(
      i + 1,
      `0%,100%{stroke-dasharray:1.25 1.25;stroke-dashoffset:0}${t}%{stroke-dashoffset:0}${t + 14}%{stroke-dashoffset:-1.22;opacity:0}${t + 15}%{stroke-dashoffset:1.22;opacity:0}${t + 19}%{opacity:1}${t + 37}%{stroke-dashoffset:0}`,
    );
  }
}
{
  const { move } = score("wind-chime", 2660, { separateStrokes: true });
  move(
    [3, 5],
    "17%{transform:rotate(-24deg)}38%{transform:rotate(24deg)}57%{transform:rotate(-19deg)}74%{transform:rotate(13deg)}88%{transform:rotate(-6deg)}",
    8,
    6,
  );
  move(
    2,
    "32%{transform:none}44%{transform:rotate(21deg)}59%{transform:none}79%{transform:rotate(11deg)}",
    4,
    6,
  );
  move(
    4,
    "11%{transform:none}24%{transform:rotate(-24deg)}39%{transform:none}64%{transform:rotate(-15deg)}81%{transform:none}",
    12,
    6,
  );
}
{
  const { move } = score("wind-snow", 2380);
  for (let i = 0; i < 3; i++) {
    const t = 12 * i;
    move(
      i + 1,
      `${t}%{transform:none}${t + 12}%{transform:translate(1px,1px) scale(.41);opacity:0}${t + 13}%{transform:translate(-7px,-2px) scale(.53);opacity:0}${t + 29}%{transform:translate(-4px,-1px) scale(.77);opacity:1}${t + 46}%{transform:translate(.51px,.51px)}${t + 65}%{transform:none}`,
    );
  }
  move(
    4,
    "18%{transform:scaleX(.49)}36%{transform:scaleX(1.12)}68%{transform:scaleX(.76)}",
    3,
    9,
  );
  move(
    5,
    "31%{transform:scaleX(.53)}51%{transform:scaleX(1.15)}77%{transform:scaleX(.81)}",
    3,
    15,
  );
}
{
  const { move } = score("window-frame", 2220, { separateStrokes: true });
  move(
    2,
    "23%{transform:translateY(4.08px)}51%,64%{transform:translateY(-4.73px)}81%{transform:translateY(1.36px)}",
  );
  move(
    1,
    "29%{transform:translateX(-2.41px)}56%{transform:translateX(2.11px)}81%{transform:none}",
  );
}
{
  const { move } = score("wink", 2140);
  move(
    1,
    "24%{transform:none}31%,42%{transform:scale(1.15,.25)}53%{transform:scale(.93,1.16)}67%{transform:none}",
    8.5,
    8.75,
  );
  // Trace both eyelids from the corners to the centre. The lower
  // lid retraces the upper one when closed. The opened eye matches
  // the solid dot on the left, including its outside diameter.
  const poses = [
    [0, 0],
    [17, 1],
    [31, 1],
    [45, 0],
    [57, 0],
    [72, 1],
    [83, 0.92],
    [100, 0],
  ];
  move(
    2,
    poses
      .map(([t, q]) => {
        const mid = 15.25;
        const mix = (a, b) => +(a + (b - a) * q).toFixed(3);
        const radius = mix(1.644, 0.76);
        const left = mid - radius,
          right = mid + radius;
        const edge = mix(9.401, 8.75);
        const top = mix(8.25, 7.99),
          bottom = mix(8.25, 9.51);
        const inner = mix(0.753, 0.42);
        const outer = mix(1.4, 0.76);
        const hi = mix(8.68, 8.33),
          lo = mix(8.68, 9.17);
        return `${t}%{d:path("M${left} ${edge}C${mid - outer} ${hi} ${mid - inner} ${top} ${mid} ${top}C${mid + inner} ${top} ${mid + outer} ${hi} ${right} ${edge}C${mid + outer} ${lo} ${mid + inner} ${bottom} ${mid} ${bottom}C${mid - inner} ${bottom} ${mid - outer} ${lo} ${left} ${edge}Z")}`;
      })
      .join(""),
  );
  move(
    3,
    "26%{transform:scale(.72,.56)}44%,59%{transform:scale(1.15,1.26)}78%{transform:scale(.92,.88)}",
    12,
    13.8,
  );
}

{
  const { move, ink } = score("wireless-charger", 2330);
  move(
    1,
    "19%{transform:translateY(3.47px) scale(.62)}39%{transform:translateY(-1px) scale(1.23)}58%{transform:translateY(2.46px) scale(.8)}76%{transform:translateY(-.61px) scale(1.12)}",
    12,
    8,
  );
  for (let i = 0; i < 2; i++) {
    const t = 12 + 36 * i;
    ink(
      "M7 14H17",
      `${t}%{opacity:0;transform:translateY(1.6px) scaleX(.44)}${t + 11}%{opacity:1;transform:none}${t + 25}%{opacity:0;transform:translateY(-2px) scaleX(.51)}`,
      12,
      14,
      1.46,
    );
  }
}
{
  const { move } = score("wrap-text", 2520, { separateStrokes: true });
  move(1, "22%{transform:scaleX(.71)}41%{transform:none}", 3, 3);
  trace(move, 2, 54, 23);
  const poses = [
    [0, 17, 14],
    [23, 12.84, 8.38],
    [39, 17.3, 14.61],
    [62, 17.3, 12.36],
    [78, 14, 12],
    [100, 17, 14],
  ];
  move(
    3,
    poses
      .map(([t, x, h]) => `${t}%{d:path("M3 11H${x}A4 4 0 0 1 ${x} 19H${h}")}`)
      .join(""),
  );
  move(4, poses.map(([t, , h]) => `${t}%{transform:translateX(${h - 14}px)}`).join(""));
}
{
  const { carry } = score("wrench", 2360);
  // Two turns about the centre of the open jaw.
  carry(
    "13%{transform:translate(-1px,1px) rotate(-12deg) scale(.74)}32%{transform:translate(-.66px,.66px) rotate(29deg) scale(.63)}46%{transform:translate(-1px,1px) rotate(-14deg) scale(.69)}64%{transform:translate(-.66px,.66px) rotate(31deg) scale(.64)}81%{transform:rotate(-6deg) scale(.81)}",
    15.71,
    8.29,
  );
}
{
  const { move, ink } = score("x-ray", 2380, { separateStrokes: true });
  // One secondary layer for all ribs, with the moving scan bar in front.
  for (const i of [2, 3, 4, 5]) {
    const t = i % 2 ? 47 : 25;
    move(
      i,
      `11%,${t}%{transform:scaleX(.16);opacity:.16}${t + 12}%{transform:scaleX(1.11);opacity:1}${t + 24}%{transform:none}`,
      12,
      12,
    );
  }
  ink(
    "M7 6H17",
    "8%{opacity:0}17%{opacity:1;transform:none}69%{opacity:1;transform:translateY(11.25px)}81%{opacity:0;transform:translateY(12px)}",
    12,
    6,
    1.55,
  );
}
{
  const { carry, move } = score("yarn-ball", 2360, { separateStrokes: true });
  // The free end of the yarn stays on the floor while the ball rolls.
  carry(
    "18%{transform:scale(.71)}46%{transform:scale(.72)}71%{transform:scale(.72)}",
    12,
    22,
  );
  const poses = [
    [0, 0],
    [18, 1],
    [29, 0.5],
    [39, -2.11],
    [53, -4.85],
    [68, -3.7],
    [81, -1.19],
    [100, 0],
  ];
  const round = (n) => +n.toFixed(3);
  move(
    [1, 2, 3, 5],
    poses
      .map(([t, x]) => `${t}%{transform:translateX(${x}px) rotate(${x / 10}rad)}`)
      .join(""),
    12,
    12,
  );
  move(
    4,
    poses
      .map(([t, x]) => {
        const a = x / 10;
        const point = (u, v) =>
          round(12 + x + u * Math.cos(a) - v * Math.sin(a)) +
          " " +
          round(12 + v * Math.cos(a) + u * Math.sin(a));
        return `${t}%{d:path("M${point(-8, -6)}L${point(7.3, 9.3)}C${point(7.7, 9.7)} 20.5 22 21 22H22")}`;
      })
      .join(""),
  );
}
{
  const { move } = score("yoga-mat", 2460, { separateStrokes: true });
  const poses = [
    [0, 0],
    [23, 4.56],
    [38, 4.22],
    [64, -0.93],
    [81, 0.96],
    [100, 0],
  ];
  // The curled end slides along the baseline as the mat extends.
  move(
    1,
    poses
      .map(
        ([t, x]) =>
          `${t}%{d:path("M${4.5 + x} 14A2.5 2.5 0 0 1 ${4.5 + x} 9H12V4H${5 + x}Q${2 + x} 4 ${2 + x} 7V11.5Z")}`,
      )
      .join(""),
  );
  move(2, poses.map(([t, x]) => `${t}%{d:path("M12 9L14 14H${4.5 + x}")}`).join(""));
  move(3, poses.map(([t, x]) => `${t}%{transform:translateX(${x}px)}`).join(""));
}
{
  const { carry, ink } = score("zap", 1860);
  carry(
    "17%{transform:translate(.63px,-1.81px) scale(.68)}26%{transform:translate(-.8px,1.24px) scale(.94)}39%{transform:translate(.43px,-1.58px) scale(.67)}52%{transform:translate(-1px,1.46px) scale(.92)}69%{transform:scale(.84)}",
    12,
    12,
  );
  ink(
    "M4 7L2 5M19 17L21 19",
    "19%{opacity:0;transform:scale(.73)}28%{opacity:1;transform:none}45%{opacity:0;transform:scale(.73)}54%{opacity:1;transform:none}73%{opacity:0;transform:scale(1.1)}",
    12,
    12,
    1.6,
  );
}
