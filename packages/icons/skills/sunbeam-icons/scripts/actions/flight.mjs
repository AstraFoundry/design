import { score } from "./score.mjs";
{
  const { move, mask, ink } = score("pin", 1880);
  // Pin the point at y=22. Only the visible shaft shortens on impact.
  const poses = [
    [0, 0],
    [18, -0.54],
    [36, 3.67],
    [48, 2.86],
    [61, 3.49],
    [79, 3.26],
    [100, 0],
  ];
  move(2, poses.map(([t, y]) => `${t}%{transform:translateY(${y}px)}`).join(""));
  mask(0, 2);
  move(1, poses.map(([t, y]) => `${t}%{d:path("M12 ${17 + y}L12 22")}`).join(""));
  for (const s of [-1, 1])
    ink(
      `M${12 + s * 3.25} 22h${s * 3.2}`,
      "29%{opacity:0;transform:scaleX(.34)}43%{opacity:1;transform:none}64%{opacity:0;transform:scaleX(1.49)}",
      12,
      22,
      1.37,
    );
}
{
  const { move } = score("ping-pong", 2540);
  // Fold the bat under the falling ball, then flick it up on contact.
  move(
    [2, 3],
    "14%{transform:translate(-3.1px,.5px) rotate(29deg) scale(.73)}28%{transform:translate(-1px,5px) rotate(76deg) scale(.66)}43%{transform:translate(-1px,6px) rotate(73deg) scale(.65)}52%{transform:translate(-1px,3px) rotate(84deg) scale(.61)}67%{transform:translate(-2px,4px) rotate(62deg) scale(.69)}84%{transform:translate(-1.63px,0) rotate(13deg) scale(.89)}",
    12,
    12,
  );
  const points = [
    [0, 20.5, 20],
    [13, 20.48, 9.8],
    [24, 17.22, 4.87],
    [30, 15.71, 4.25],
    [36, 14, 5.29],
    [43, 12.55, 9.11],
    [50, 13.47, 5.09],
    [58, 15.15, 3.33],
    [66, 17.68, 4.84],
    [79, 20.53, 12.54],
    [92, 20.5, 20.68],
    [100, 20.5, 20],
  ];
  move(
    1,
    points
      .map(
        ([t, x, y]) =>
          `${t}%{transform:translate(${x - 20.5}px,${y - 20}px);animation-timing-function:linear}`,
      )
      .join(""),
  );
}
{
  const { move } = score("pinwheel", 2560, { separateStrokes: true });
  // The blade tips clear the rim even when they are horizontal.
  move(
    1,
    "0%{transform:rotate(0deg);animation-timing-function:cubic-bezier(.32,.02,.19,1)}100%{transform:rotate(720deg)}",
    8,
    8,
  );
}
{
  const { carry, dot } = score("pipette", 2250);
  carry(
    "19%{transform:translate(5px,-5.3px) scale(.55) rotate(-23deg)}36%,54%{transform:translate(7px,-6.77px) scale(.53) rotate(-24deg)}71%{transform:translate(5.7px,-5.9px) scale(.55) rotate(-21deg)}",
    2.578,
    21.422,
  );
  dot(
    9.578,
    15.27,
    1.64,
    "28%{opacity:0;transform:scale(.12)}46%{opacity:1;transform:scale(.79,1.17)}61%{opacity:1;transform:translateY(4.85px) scale(.71,1.27)}68%{opacity:1;transform:translateY(6px) scale(1.65,.56)}79%{opacity:0;transform:translateY(6px) scale(2,.28)}",
  );
}
{
  const { carry, move } = score("pizza", 2160);
  // The point of the slice sags under the toppings as the crust rises.
  carry(
    "17%{transform:translateY(.34px) scale(.89)}44%,58%{transform:translate(-.7px,-1.96px) rotate(14deg) scale(.72)}77%{transform:translateY(.37px) rotate(-4deg) scale(.94)}",
    12,
    12,
  );
  for (const i of [1, 2, 3])
    move(
      i,
      `${15 + 5 * i}%{transform:none}${33 + 4 * i}%{transform:translateY(1.37px)}${56 + 4 * i}%{transform:none}`,
    );
  move(
    4,
    [
      [0, 12, 22],
      [17, 12, 20.42],
      [44, 13.32, 23.81],
      [61, 12.72, 21.32],
      [78, 11.48, 21.4],
      [100, 12, 22],
    ]
      .map(
        ([t, x, y]) =>
          `${t}%{d:path("M${x} ${y}L3.174 5.401A18.8 18.8 0 0 1 20.826 5.401Z")}`,
      )
      .join(""),
  );
}
{
  const { move, ink } = score("plane", 2320);
  // A bank and climb, with the entire airframe inside the viewport.
  move(
    1,
    "17%{transform:translate(-2.21px,2.05px) scale(.68) rotate(-13deg)}38%{transform:translate(-1.61px,-.57px) scale(.71) rotate(-17deg)}59%{transform:translate(3.19px,-3.16px) scale(.59) rotate(8deg)}75%{transform:translate(1.48px,-1.09px) scale(.81) rotate(11deg)}90%{transform:rotate(-2deg) scale(.96)}",
    12,
    12,
  );
  for (const [i, x, y] of [
    [0, 2.21, 18],
    [1, 5.27, 21.1],
  ])
    ink(
      `M${x} ${y}l5.1-5.1`,
      `0%,100%{stroke-dasharray:10}${36 + i * 4}%{opacity:0;stroke-dashoffset:7.31}${54 + i * 4}%{opacity:1;stroke-dashoffset:0}${69 + i * 4}%{opacity:0;stroke-dashoffset:-7.31}`,
      x,
      y,
      1.43,
    );
}
for (const landing of [false, true]) {
  const { move } = score(landing ? "plane-landing" : "plane-takeoff", 2270);
  // The runway is a reference. At touchdown the fuselage levels out.
  const depart = [
    [0, 0, 0, 1, 0],
    [20, -3.07, 5.62, 0.62, 19],
    [35, -1.58, 5.62, 0.63, 19],
    [51, 1.26, 3.92, 0.72, 4],
    [72, 2.43, -0.93, 0.68, -9],
    [86, 1, -0.3, 0.85, -4],
    [100, 0, 0, 1, 0],
  ];
  const arrive = [
    [0, 0, 0, 1, 0],
    [19, -3.52, -2.8, 0.59, 1],
    [36, -1.43, 0.59, 0.71, -3],
    [55, 1.53, 5.52, 0.64, -21],
    [63, 2.44, 5.18, 0.63, -21],
    [74, 3.19, 5.53, 0.62, -21],
    [100, 0, 0, 1, 0],
  ];
  move(
    2,
    (landing ? arrive : depart)
      .map(
        ([t, x, y, k, a]) =>
          `${t}%{transform:translate(${x}px,${y}px) scale(${k}) rotate(${a}deg)}`,
      )
      .join(""),
    12,
    10,
  );
}
{
  const { carry, move } = score("planet", 2450);
  // Precess the rings together with the occlusion masks. The circular
  // outline is invariant under rotation. Sweep the meridian inside it.
  carry(
    "19%{transform:rotate(-9deg)}55%{transform:rotate(32deg)}79%{transform:rotate(-4deg)}",
    12,
    12,
  );
  const frames = [
    [0, 3.7, 0],
    [12, 5.1, 0],
    [26, 7.2, 1],
    [48, 12, 1],
    [72, 17.1, 1],
    [86, 19, 0],
    [100, 20.3, 0],
  ];
  move(
    2,
    frames
      .map(
        ([t, x, a]) =>
          `${t}%{d:path("M12 4.6C${x} 4.6 ${x} 19.4 12 19.4");opacity:${a};animation-timing-function:linear}`,
      )
      .join(""),
  );
}
{
  const { move } = score("plant", 2460);
  // The seedling unfolds leaf by leaf from the pot. Each leaf tracks
  // its own node rather than a common centre.
  const poses = [
    [0, 0, 1, 1],
    [19, 3.36, 0.46, 0.26],
    [36, 2.36, 0.86, 0.32],
    [59, -0.21, 1.13, 0.95],
    [73, 0.32, 0.94, 1.13],
    [85, -0.07, 1.04, 0.97],
    [100, 0, 1, 1],
  ];
  move(2, poses.map(([t, y]) => `${t}%{d:path("M12 14L12 ${7.5 + y}")}`).join(""));
  for (const [i, y] of [
    [3, 9.5],
    [4, 7.5],
  ])
    move(
      i,
      poses
        .map((p) => `${p[0]}%{transform:translateY(${p[1]}px) scale(${p[i - 1]})}`)
        .join(""),
      12,
      y,
    );
}
{
  const { move } = score("plasma-ball", 2150);
  // Keep each arc just inside the glass. Recompute the two bends in
  // local polar coordinates so none of the tips can poke out.
  const point = (a, r) =>
    +(8 + r * Math.cos(a)).toFixed(3) + " " + +(7 + r * Math.sin(a)).toFixed(3);
  const sparks = Array.from({ length: 31 }, (_, i) => {
    const bolt = (a) => {
      const v = a + i * 0.22 + 0.14 * Math.sin(i * 3 + a);
      return `M8 7L${point(v + 0.28, 2.44)}L${point(v - 0.13, 3.41)}L${point(v, 4.8)}`;
    };
    return `${12 + 2.5 * i}%{d:path("${[-2.21, -0.19, 2.03].map(bolt).join("")}");animation-timing-function:linear}`;
  });
  const rest = "M8 7L6.5 5L5.75 4L5 3M8 7L10.5 6.5L11.75 6.25L13 6M8 7L7 9L6.5 10L6 11";
  move(3, `0%,100%{d:path("${rest}")}` + sparks.join(""));
}
