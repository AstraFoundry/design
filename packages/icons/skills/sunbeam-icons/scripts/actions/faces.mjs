import { score } from "./score.mjs";
{
  const { move } = score("eye", 2180);
  const lid = (r) => `d:path("M2 12A${r} ${r} 0 0 1 22 12A${r} ${r} 0 0 1 2 12Z")`;
  move(
    1,
    "17%,29%{opacity:1;transform:translateX(-3.43px)}40%,45%{transform:scaleY(.14);opacity:0}54%,68%{opacity:1;transform:translateX(3.56px)}83%{transform:translateX(-.54px)}",
  );
  move(2, `0%,29%,54%,100%{${lid(10.522)}}34%,49%{${lid(13.51)}}40%,45%{${lid(226)}}`);
}
{
  const { move, ink, dot } = score("eye-closed", 1870);
  // Eyelashes are mounted at fixed material points on the lower arc.
  move(
    1,
    "17%{transform:translateY(1.31px) scaleY(.87)}42%,62%{transform:translateY(4.12px) scaleY(.61)}83%{transform:translateY(-.27px)}",
    12,
    6.5,
  );
  const lashes = [
    [4.835, 12.032, 2.36, 14.507],
    [9.378, 14.655, 8.472, 18.035],
    [14.622, 14.655, 15.528, 18.035],
    [19.165, 12.032, 21.64, 14.507],
  ];
  const attach = (dy, k) =>
    `d:path("${lashes.map(([x, y, a, b]) => `M${x} ${6.5 + (y - 6.5) * k + dy}L${a} ${6.5 + (y - 6.5) * k + dy + b - y}`).join("")}")`;
  move(
    2,
    `0%,100%{${attach(0, 1)}}17%{${attach(1.31, 0.87)}}42%,62%{${attach(4.12, 0.61)}}83%{${attach(-0.27, 1)}}`,
  );
  const arc = (y, h) => `d:path("M2 ${y}Q12 ${h} 22 ${y}")`;
  ink(
    "M2 10.62Q12 -1 22 10.62",
    `17%{opacity:0;${arc(7.81, 19)}}42%,62%{opacity:1;${arc(10.62, -1)}}83%{opacity:0;${arc(6.23, 20)}}`,
    12,
    12,
    2,
  );
  dot(
    12,
    10.63,
    2.31,
    "30%,74%{opacity:0;transform:scale(.18)}42%{opacity:1;transform:translateX(-1.86px)}62%{opacity:1;transform:translateX(1.86px)}",
  );
}
{
  const { move, ink } = score("factory", 2130);
  for (let i = 0; i < 3; i++)
    move(
      i + 1,
      `${i * 12}%,${i * 12 + 36}%{transform:scale(.91)}${i * 12 + 13}%{opacity:.12;transform:scale(.71)}${i * 12 + 25}%{opacity:1;transform:scale(1.38)}${i * 12 + 57}%{transform:none}`,
    );
  for (const i of [0, 1]) {
    const t = 7 + i * 32;
    ink(
      "M9 3.7Q10.4 2.36 12.78 3.52T17.51 3.52",
      `${t}%{opacity:0;transform:scale(.16)}${t + 17}%{opacity:.74;transform:translateX(1px) scale(.74)}${t + 41}%{opacity:0;transform:translate(5px,-.78px)}`,
      9,
      3.7,
      1.63,
    );
  }
}
{
  const { move } = score("fan", 2280);
  move(
    1,
    "0%{transform:rotate(0deg);animation-timing-function:cubic-bezier(.5,0,.35,1)}100%{transform:rotate(1080deg)}",
    12,
    12,
  );
  move(2, "23%{transform:scale(.79)}52%{transform:scale(1.1)}79%{transform:scale(.92)}");
}
{
  const { move, mask } = score("fast-forward", 1570);
  move(
    2,
    "14%,51%{transform:translateX(-2.31px)}32%,68%{transform:translateX(.71px) scaleX(.91)}",
    16,
    12,
  );
  mask("t2", 2);
  move(1, "20%,54%{transform:translateX(-1.2px)}38%,72%{transform:translateX(2.62px)}");
}
{
  const { move, ink } = score("fax", 2140);
  move(
    3,
    "20%{transform:scaleY(.09)}38%,62%{transform:scaleY(1.15)}77%{transform:scaleY(.32)}",
    10,
    6,
  );
  move(4, "16%,45%,74%{transform:scaleX(.14)}30%,58%,85%{transform:scaleX(1.42)}", 10, 9);
  ink(
    "M8.64 4.39H11.3",
    "25%,77%{opacity:0;transform:scaleX(.3)}48%,58%{opacity:.88;transform:none}",
    8.64,
    4.39,
    0.73,
  );
}
{
  const { carry, ink } = score("feather", 2140);
  const poses = [
    [0, 0, 0],
    [13, 0.52, -2],
    [21, 0, 0],
    [40, 3.11, 0.44],
    [63, 6.66, -1.11],
    [78, 8.39, -3],
    [100, 0, 0],
  ];
  carry(
    poses
      .map(
        ([t, x, y]) =>
          `${t}%{transform:translate(${x}px,${y}px) scale(${1 - 0.053 * x})}`,
      )
      .join(""),
    2,
    22,
  );
  ink(
    "M2 22L5.11 22.44L8.66 20.89",
    '21%{opacity:0;d:path("M2 22L2 22L2 22")}40%{opacity:1;d:path("M2 22L5.11 22.44L5.11 22.44")}63%,77%{opacity:1;d:path("M2 22L5.11 22.44L8.66 20.89")}94%{opacity:0}',
    2,
    22,
    1.45,
  );
}
{
  const { move, ink } = score("ferris-wheel", 2650);
  // Every cabin hangs upright as its attachment travels along the rim.
  const spin = "0%{transform:rotate(0deg)}100%{transform:rotate(180deg)}";
  move(1, spin, 12, 9.5);
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 4 + (i * Math.PI) / 2;
    const x = 12 + Math.cos(a) * 6.5,
      y = 9.5 + Math.sin(a) * 6.5;
    const pose = (t) =>
      `transform:rotate(${t}deg) translate(${x - 12}px,${y - 9.5}px) rotate(${-t}deg)`;
    ink(
      "M10.81 9.6V10.95Q10.81 11.85 12 11.85Q13.19 11.85 13.19 10.95V9.6",
      `0%{${pose(0)};opacity:0}13%,85%{opacity:1}100%{${pose(180)};opacity:0}`,
      12,
      9.5,
      1.16,
    );
  }
}
