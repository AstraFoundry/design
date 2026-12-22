import { score, trace } from "./score.mjs";
{
  const { move, carry, dot } = score("ice-pop", 2170);
  move(
    1,
    "18%{transform:scaleY(.51)}42%{transform:scaleY(1.4)}71%{transform:scaleY(.86)}",
  );
  carry(
    "21%{transform:rotate(9deg)}48%,61%{transform:rotate(-13deg)}84%{transform:rotate(3deg)}",
    12,
    12,
  );
  dot(
    6.7,
    18.21,
    1.1,
    "37%{opacity:0;transform:scale(.13)}54%{opacity:1;transform:translateY(.88px) scaleY(1.37)}68%{transform:translateY(3.67px);opacity:1}78%{opacity:0;transform:translateY(4.31px) scale(.17)}",
  );
}
{
  const { move, ink } = score("id-badge", 2110);
  // The scanner passes the portrait before the identity fields appear.
  ink(
    "M4.41 7H5.38M13 7H19.11",
    "8%{opacity:0}17%{opacity:1;transform:none}49%{opacity:1;transform:translateY(9.57px)}57%{opacity:0;transform:translateY(9.57px) scaleX(.92)}",
    12,
    7,
    1.43,
  );
  trace(move, 3, 53, 16);
  trace(move, 4, 70, 15);
}
{
  const { move, carry } = score("id-card", 1970, { separateStrokes: true });
  // Tilt the card towards a reader and write the two fields.
  carry(
    "19%{transform:translateY(-2.61px) rotate(-8deg) scale(.89)}45%,67%{transform:translateY(1.67px)}83%{transform:translateY(-.58px) rotate(3deg) scale(.97)}",
    12,
    12,
  );
  move(
    2,
    "19%{transform:scaleX(.17)}41%{transform:scaleX(1.76)}71%{transform:none}",
    16,
    10,
  );
  move(
    3,
    "32%{transform:scaleX(.17)}56%{transform:scaleX(1.7)}77%{transform:none}",
    16,
    14,
  );
}
{
  const { move } = score("igloo", 2050, { separateStrokes: true });
  // Assemble courses from the foot of the dome to the cap.
  trace(move, [5, 7], 17, 19);
  trace(move, 4, 35, 24);
  trace(move, 3, 55, 15);
  trace(move, 2, 70, 17);
}
{
  const { move } = score("image-upscale", 1990);
  // The arc terminates at the bottom and right of the same moving frame.
  move(
    [2, 3],
    "15%{transform:scale(.92);stroke-width:2.17}43%,59%{transform:scale(1.52);stroke-width:1.32}81%{transform:scale(.96);stroke-width:2.08}",
    3,
    21,
  );
  move(
    1,
    "12%{transform:translate(-1.56px,1.56px);opacity:1}27%{transform:translate(1.42px,-1.42px) scale(.71);opacity:0}66%{transform:none;opacity:0}82%{transform:translate(-.94px,.94px);opacity:1}",
  );
}
{
  const { move, mask } = score("images", 2270);
  // One photograph slides under the other. Carry every copy of each
  // frame, including the knockout in the landscape, along the same path.
  move(
    [1, 2, 4],
    "16%{transform:translate(.66px,.88px) rotate(-4deg)}44%,57%{transform:translate(4px,-4px)}76%{transform:translate(1.71px,.67px) rotate(7deg)}",
    10,
    14,
  );
  move(
    3,
    "16%{transform:translate(-.57px,-.81px) rotate(4deg)}44%,57%{transform:translate(-4px,4px)}76%{transform:translate(-1.97px,-.86px) rotate(-6deg)}",
    14,
    10,
  );
  mask("front", 4);
  mask("back", 3);
}
{
  const { move } = score("import", 1850);
  move(
    1,
    "17%{transform:translateY(-1px) scaleY(.86)}45%{opacity:1;transform:translateY(3.49px) scale(.71,.61)}53%{transform:translateY(5px) scale(.38,.32);opacity:0}63%{transform:translateY(-2.58px) scale(.51);opacity:0}82%{transform:translateY(.81px);opacity:1}",
  );
  move(
    2,
    "26%{transform:none}47%{transform:scaleY(.76)}62%{transform:scaleY(1.1)}82%{transform:none}",
    12,
    21,
  );
}
for (const down of [true, false]) {
  const { move } = score(down ? "inbox-arrow-down" : "inbox-arrow-up", 1830);
  const pos = down
    ? [
        [0, 0, 1, 1],
        [16, -0.94, 0.91, 1],
        [43, 5.25, 0.64, 1],
        [55, 8, 0.34, 0],
        [61, -2, 0.59, 0],
        [83, 0.61, 1, 1],
        [100, 0, 1, 1],
      ]
    : [
        [0, 0, 1, 1],
        [21, 5.41, 0.61, 1],
        [49, -1.15, 0.89, 1],
        [56, -3.38, 0.33, 0],
        [63, 5, 0.45, 0],
        [82, -0.28, 0.96, 1],
        [100, 0, 1, 1],
      ];
  move(
    1,
    pos
      .map(
        ([t, y, s, a]) => `${t}%{transform:translateY(${y}px) scale(${s});opacity:${a}}`,
      )
      .join(""),
    12,
    7,
  );
  const t = down ? 43 : 23;
  move(
    3,
    `0%,100%{d:path("M2 13L6.5 13L9 17L15 17L17.5 13L22 13")}${t}%{d:path("M2 13L4.1 13L7.2 18.27L16.8 18.27L19.9 13L22 13")}${t + 22}%{d:path("M2 13L7.1 13L9.7 15.74L14.3 15.74L16.9 13L22 13")}`,
  );
}
{
  const { move } = score("indent", 1830);
  move(
    1,
    "18%{transform:translateX(-1.04px)}41%,56%{transform:translateX(6.16px)}78%{transform:translateX(-.43px)}",
  );
  for (const [i, t] of [
    [3, 0],
    [4, 6],
  ])
    move(
      i,
      `${t + 16}%{transform:scaleX(1.18)}${t + 41}%,${t + 54}%{transform:scaleX(.43)}${t + 78}%{transform:scaleX(1.06)}`,
      21,
      12,
    );
}
{
  const { move } = score("infinity", 2320);
  // Two fronts chase each other around a continuous figure eight.
  move(
    1,
    "0%{stroke-dasharray:.5 0;stroke-dashoffset:0}19%{stroke-dasharray:.39 .11;stroke-dashoffset:-.13}68%{stroke-dasharray:.39 .11;stroke-dashoffset:-.88}92%,100%{stroke-dasharray:.5 0;stroke-dashoffset:-1}",
  );
}
{
  const { move } = score("info", 1710);
  move(
    1,
    "19%{transform:translateY(4.53px)}37%{transform:translateY(-1.83px)}52%{transform:translateY(1.75px) scale(1.23,.81)}66%{transform:translateY(-.87px)}81%{transform:translateY(.51px)}",
  );
  move(
    2,
    "19%{transform:scaleY(.47)}37%{transform:scaleY(1.21)}52%{transform:scaleY(.74)}66%{transform:scaleY(1.11)}81%{transform:scaleY(.93)}",
    12,
    17.75,
  );
}
{
  const { move, dot, carry } = score("inhaler", 1880);
  carry("15%,77%{transform:translateX(1.51px)}");
  move(
    1,
    "13%{transform:translateY(-.84px)}31%,50%{transform:translateY(3.44px)}71%{transform:translateY(-.41px)}",
  );
  for (const [t, y] of [
    [26, -3.01],
    [34, 0.09],
    [45, 3.16],
  ])
    dot(
      4.48,
      18.46,
      0.91,
      `${t}%{opacity:0;transform:scale(.21)}${t + 10}%{opacity:1;transform:translate(-1.36px,${y * 0.4}px)}${t + 26}%{opacity:0;transform:translate(-3px,${y}px) scale(.67)}`,
    );
}
{
  const { move, ink } = score("inspect", 2020);
  move(
    1,
    "19%{transform:translate(-2.74px,-1.05px)}41%{transform:translate(-6.16px,-6.16px)}50%{transform:translate(-6.16px,-6.16px) scale(.67)}59%{transform:translate(-6.16px,-6.16px)}79%{transform:translate(-1.73px,-3.14px)}",
    13.697,
    13.697,
  );
  ink(
    "M6 11V6H11",
    "45%{opacity:0;transform:scale(.21)}58%{opacity:1;transform:none}72%{opacity:0;transform:scale(1.13)}",
    7.54,
    7.54,
    1.51,
  );
}
{
  const { move } = score("invoice", 1830);
  trace(move, 1, 18, 14);
  trace(move, 2, 33, 23);
  trace(move, 3, 60, 16);
  move(
    4,
    "71%{transform:none}81%{transform:scaleY(.93)}90%{transform:scaleY(1.03)}",
    12,
    22,
  );
}
{
  const { carry, ink } = score("iron", 2160);
  carry(
    "17%{transform:translateX(1.54px) scale(.81)}47%{transform:translateX(-2.4px) scale(.78)}69%{transform:translateX(1.45px) scale(.82)}",
    12,
    20,
  );
  for (const [x, t] of [
    [4, 8],
    [8, 26],
    [12, 48],
  ])
    ink(
      `M${x} 21.69h7`,
      `${t}%{opacity:0;transform:scaleX(.18)}${t + 18}%{opacity:1;transform:none}${t + 37}%{opacity:0;transform:translateX(1px)}`,
      x,
      21.69,
      1.29,
    );
}
{
  const { move } = score("island", 2180, { separateStrokes: true });
  move(
    [2, 3],
    "18%{transform:rotate(-9deg)}42%{transform:rotate(17deg)}62%{transform:rotate(8deg)}75%{transform:rotate(14deg)}",
    7,
    11,
  );
}
{
  const { move } = score("italic", 1770, { separateStrokes: true });
  const poses = [
    [0, 0],
    [19, -2.5],
    [33, -2.5],
    [55, 1.62],
    [74, -0.66],
    [100, 0],
  ];
  for (const sign of [1, -1])
    move(
      sign === 1 ? 1 : 3,
      poses.map(([t, x]) => `${t}%{transform:translateX(${sign * x}px)}`).join(""),
    );
  move(
    2,
    poses.map(([t, x]) => `${t}%{d:path("M${14.5 + x} 3L${9.5 - x} 21")}`).join(""),
  );
}
{
  const { move, ink } = score("item-tracker", 2030);
  move(
    1,
    "17%{transform:translate(-2.59px,1.77px)}40%{transform:translate(.44px,-2.68px)}61%{transform:translate(2.89px,1.16px)}76%{transform:none}",
  );
  ink(
    "M8.34 14.25a3.66 3.66 0 1 1 7.32 0a3.66 3.66 0 1 1 -7.32 0",
    "69%{opacity:0;transform:scale(.45)}78%{opacity:1;transform:none}94%{opacity:0;transform:scale(1.54)}",
    12,
    14.25,
    1.4,
  );
}
for (const dir of ["ccw", "cw"]) {
  const { move } = score("iteration-" + dir, 1910);

  // Wind back the open end of the loop while retracting the arrow.
  // Keep the lower tangent fixed as the tip travels.
  const ccw = dir === "ccw";
  const center = ccw ? 10 : 14,
    sign = ccw ? 1 : -1;
  const poses = [
    [0, 15, 11],
    [21, 78, 6.57],
    [39, 6, 12.06],
    [61, 65, 7.32],
    [78, 11, 11.88],
    [100, 15, 11],
  ];
  move(
    1,
    poses
      .map(([t, a, w]) => {
        const rad = (a * Math.PI) / 180;
        const start = [center + sign * 7 * Math.cos(rad), 10 - 7 * Math.sin(rad)].map(
          (x) => +x.toFixed(3),
        );
        return `${t}%{d:path("M${start.join(" ")}A7 7 0 1 ${ccw ? 0 : 1} ${center} 17L${center + sign * w} 17")}`;
      })
      .join(""),
  );
  move(
    2,
    poses.map(([t, , w]) => `${t}%{transform:translateX(${(w - 11) * sign}px)}`).join(""),
  );
}
