import { score } from "./score.mjs";

{
  const { move, ink } = score("walkie-talkie", 2220);
  for (let i = 0; i < 2; i++) {
    const t = i * 9;
    move(
      i + 1,
      `${t + 14}%{transform:scaleX(.37)}${t + 28}%{transform:scaleX(1.33)}${t + 43}%{transform:scaleX(.48)}${t + 57}%{transform:scaleX(1.22)}${t + 74}%{transform:scaleX(.72)}`,
    );
    ink(
      `M${11 + 4 * i} 1.84q2 1.66 0 3.32`,
      `${t + 13}%{opacity:0;transform:translateX(-1px) scale(.33)}${t + 26}%{opacity:1;transform:none}${t + 39}%{opacity:0;transform:translateX(1px)}${t + 42}%{opacity:0;transform:translateX(-1px) scale(.33)}${t + 57}%{opacity:1;transform:none}${t + 76}%{opacity:0;transform:translateX(1px)}`,
      11 + 4 * i,
      3.5,
      1.64,
    );
  }
}
{
  const { move } = score("wallet", 2140);
  // Lengthen the pocket to the left. The snap rides on the flap.
  const poses = [
    [0, 14],
    [16, 16.43],
    [41, 6.41],
    [56, 7.32],
    [72, 9],
    [88, 15.38],
    [100, 14],
  ];
  move(
    1,
    poses
      .map(([t, x]) => `${t}%{d:path("M${x} 4V11A3 3 0 0 0 ${x + 3} 14H22")}`)
      .join(""),
  );
  move(
    2,
    poses.map(([t, x]) => `${t}%{transform:translateX(${(x - 14) * 0.72}px)}`).join(""),
  );
}
{
  const { move } = score("wallet-cards", 2270);
  move(
    1,
    "19%{transform:translateY(2.9px)}39%,54%{transform:translateY(-1.63px)}74%{transform:translateY(1px)}",
  );
  move(
    2,
    "23%{transform:translateY(2px)}43%,64%{transform:translateY(-2.26px)}81%{transform:translateY(.81px)}",
  );
}
{
  const { move } = score("wand", 2330);
  move(
    3,
    "19%{transform:rotate(-31deg) scale(.84)}36%{transform:rotate(8deg) scale(.94)}49%{transform:rotate(-7deg)}67%{transform:rotate(14deg) scale(.86)}",
    2.35,
    21.65,
  );
  move(
    4,
    "22%{transform:translate(-1.61px,1.61px) scale(.54) rotate(-14deg)}41%{transform:translate(-.72px,.72px) scale(1.11) rotate(24deg)}64%{transform:rotate(96deg) scale(.78)}84%{transform:rotate(84deg)}100%{transform:rotate(90deg)}",
    17.4,
    6.6,
  );
  move(
    1,
    "17%{transform:translate(4px,1px) scale(.18);opacity:.2}39%{transform:translate(-1px,-2px) scale(1.33);opacity:1}69%{transform:translate(1.43px,-.45px) scale(.61)}",
  );
  move(
    2,
    "29%{transform:translate(-3px,-4px) scale(.28);opacity:.2}52%{transform:translate(-.31px,1.61px) scale(1.35);opacity:1}81%{transform:translate(-2px,-.81px) scale(.71)}",
  );
}
{
  const { move } = score("wand-sparkles", 2480);
  move(
    1,
    "17%{transform:rotate(-22deg) scale(.68)}38%{transform:rotate(16deg) scale(.74)}62%{transform:rotate(-16deg) scale(.73)}82%{transform:rotate(6deg) scale(.85)}",
    12,
    12,
  );
  for (const i of [0, 1]) {
    const t = i * 24;
    move(
      2 + i,
      `${t + 9}%{transform:scale(.42) rotate(-21deg)}${t + 24}%{transform:scale(1.16) rotate(32deg)}${t + 44}%{transform:scale(.58) rotate(69deg)}${t + 67}%,100%{transform:rotate(90deg)}`,
    );
  }
}
{
  const { move } = score("wardrobe", 2480);
  // Part both doors symmetrically. Both jambs share the same painted
  // path, so closing them never leaves a bright seam.
  const poses = [
    [0, 0],
    [16, 0.17],
    [38, 4.21],
    [51, 3.73],
    [66, 4.01],
    [88, 0],
    [100, 0],
  ];
  move(
    1,
    poses
      .map(
        ([t, x]) => `${t}%{d:path("M${12 - x} 3L${12 - x} 19M${12 + x} 3L${12 + x} 19")}`,
      )
      .join(""),
  );
  for (const i of [0, 1])
    move(
      2 + i,
      poses
        .map(([t, x]) => `${t}%{transform:translateX(${(i ? 1 : -1) * x * 0.53}px)}`)
        .join(""),
    );
}
{
  const { move } = score("warehouse", 2310);
  const poses = [
    [0, 11, 15],
    [16, 12.21, 18],
    [43, 8.29, 10.87],
    [59, 8.29, 10.87],
    [77, 10.22, 16.4],
    [89, 11.63, 14.65],
    [100, 11, 15],
  ];
  move(
    1,
    poses
      .map(
        ([t, y]) =>
          `${t}%{d:path("M7 21V${y + 1.5}A1.5 1.5 0 0 1 8.5 ${y}H15.5A1.5 1.5 0 0 1 17 ${y + 1.5}V21")}`,
      )
      .join(""),
  );
  move(2, poses.map(([t, , y]) => `${t}%{transform:translateY(${y - 15}px)}`).join(""));
}
{
  const { ink } = score("watch", 2570);
  for (const [i, r] of [360, 30].entries()) {
    const d = i ? "M12 12L14 13" : "M12 12V8.5";
    ink(
      d,
      `0%{opacity:0;transform:none}14%{opacity:1;transform:none}63%,77%{opacity:1;transform:rotate(${r}deg)}92%{opacity:0;transform:rotate(${r}deg)}`,
      12,
      12,
      1.71,
    );
  }
}
{
  const { move } = score("wristwatch", 2620);
  // The hour hand advances 30 degrees for one minute-hand revolution.
  for (let i = 0; i < 2; i++)
    move(
      i + 1,
      [
        [0, 0],
        [14, -30],
        [37, 112],
        [58, 360],
        [72, 360],
        [92, -10],
        [100, 0],
      ]
        .map(([t, r]) => `${t}%{transform:rotate(${r / (i ? 12 : 1)}deg)}`)
        .join(""),
      12,
      12,
    );
}
{
  const { move } = score("waypoints", 2570, { separateStrokes: true });
  // Visit each point in path order, then allow the next leg to draw.
  for (let j = 0; j < 4; j++) {
    const t = 5 + 20 * j;
    move(
      4 + j,
      `${t}%{transform:none}${t + 9}%{transform:scale(.59)}${t + 16}%{transform:scale(1.17)}${t + 28}%{transform:none}`,
    );
    if (j < 3)
      move(
        j + 1,
        `0%,100%{stroke-dasharray:1.25 1.25;stroke-dashoffset:0}8%,${t + 9}%{stroke-dashoffset:1.21;opacity:0}${t + 13}%{opacity:1}${t + 29}%{stroke-dashoffset:0}`,
      );
  }
}
{
  const { move } = score("webcam", 2430);
  move(
    1,
    "15%{transform:translateX(-2.57px) scale(.72)}27%{transform:translateX(-2.46px) scale(.96)}48%{transform:translate(2.48px,-1.41px) scale(.84)}62%{transform:translate(2.18px,-.82px)}78%{transform:scale(.32)}89%{transform:scale(1.16)}",
    12,
    10,
  );
}
{
  const { move } = score("webhook", 2370);
  // Circuit of three connections, each handing off to the next one.
  for (let i = 0; i < 3; i++) {
    const t = 4 + i * 22;
    move(
      i + 1,
      `0%,100%{stroke-dasharray:1.25 1.25;stroke-dashoffset:0}${t}%{stroke-dashoffset:0}${t + 12}%{stroke-dashoffset:-1.24;opacity:0}${t + 13}%{stroke-dashoffset:1.24;opacity:0}${t + 19}%{opacity:1}${t + 34}%{stroke-dashoffset:0}`,
    );
  }
}
{
  const { move } = score("weight-scale", 2350);
  move(
    2,
    "16%{transform:rotate(-56deg)}33%{transform:rotate(35deg)}49%{transform:rotate(-34deg)}66%{transform:rotate(15deg)}79%{transform:rotate(-8deg)}92%{transform:rotate(3deg)}",
    12,
    13,
  );
  move(
    1,
    "16%{transform:translateY(.52px)}32%{transform:translateY(-.81px)}55%{transform:translateY(.4px)}",
    12,
    13,
  );
}
