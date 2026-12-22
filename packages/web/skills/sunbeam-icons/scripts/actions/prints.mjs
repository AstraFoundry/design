import { family } from "./badges.mjs";
import { score, pose, trace, drawSlash } from "./score.mjs";
import { hinged } from "./pockets.mjs";
import { destination } from "./destinations.mjs";
family("pencil", "sparkle x");
for (const mark of ["minus", "plus"]) {
  const { move } = score("pentagon-" + mark, 2430);
  move(
    1,
    "12%{transform:scale(.86) rotate(-12deg)}34%{transform:scale(.88) rotate(73deg)}52%{transform:scale(.96) rotate(59deg)}72%{transform:scale(.81) rotate(149deg)}87%{transform:scale(.85) rotate(36deg)}",
    9.8,
    9.8,
  );
  destination(move, mark, 2);
}
{
  const { move } = family("perfume", "check heart plus star", {
    drawing:
      '<path d="M7.27 14.24H5.12Q1.84 14.24 1.84 10.96V10.19Q1.84 6.91 5.12 6.91H8.36Q10.14 6.91 10.96 7.36"/><path d="M6.38 6.91V3.75"/><rect x="4.52" y="1.74" width="3.72" height="2.01" rx=".74"/><path d="M8.24 2.74h1.38"/><path d="M12.28 1.81h.19"/><path d="M13.22 4.34h.19"/>',
  });
  move(2, "17%,53%{transform:scaleY(.53)}32%,71%{transform:none}", 6.38, 6.91);
  move(
    [3, 4],
    "17%,53%{transform:translateY(1.4852px)}32%,71%{transform:none}",
    6.38,
    6.91,
  );
  for (let i = 0; i < 2; i++)
    move(
      i + 5,
      `11%,47%{transform:translate(${-2 - i}px,${2 - i * 2}px) scale(.28);opacity:0}25%,61%{transform:translate(-.34px,.81px);opacity:1}37%,74%{transform:translate(${1.65 - i * 0.72}px,${i * 0.71}px) scale(.61);opacity:.49}`,
    );
}
// Bounce the bone twice and seat it on the rim after each hop.
{
  const { move } = family("pet-bowl", "check clock heart plus", {
    drawing:
      '<path d="M7.24 13.63H1.54L2.74 9.17H8.24"/><path d="M4.03 9.17L8.29 4.91Q7.04 2.1 9.34 2.1Q11.26 2.1 11.26 3.77Q13.21 3.77 13.21 5.39Q13.21 7.68 10.56 6.58L7.97 9.17Z"/>',
  });
  move(
    2,
    "15%{transform:scale(.95,.81)}36%{transform:translateY(-1.47px) rotate(-11deg) scale(.76)}49%{transform:scale(1.04,.76)}63%{transform:translateY(-.92px) rotate(-7deg) scale(.82)}76%{transform:none}",
    5.82,
    9.17,
  );
}
hinged(
  "pet-food-bag",
  "check heart plus",
  [
    [0, 0, 0],
    [15, 1.33, 0.88],
    [33, -1.12, -0.32],
    [51, 0.74, 0.61],
    [72, -0.86, -0.14],
    [100, 0, 0],
  ],
  (s, y) => [
    `M7.22 14.17H4.02Q.24 14.17 ${4.07 + s} ${5.14 + y}L${3.19 + s} ${1.93 + y}H${11.93 + s}L${11.05 + s} ${5.14 + y}L${11.94 + s} 7.11M${4.07 + s} ${5.14 + y}H${11.05 + s}`,
    `M${5.44 + s * 0.51} ${8.21 + y * 0.45}h.12M${8.02 + s * 0.34} ${8.21 + y * 0.45}h.12M${5.61 + s * 0.31} ${11.43 + y * 0.35}Q${6.44 + s * 0.31} ${10.38 + y * 0.35} ${7.09 + s * 0.21} ${11.43 + y * 0.35}`,
  ],
);
{
  const { move, ink } = family("phone", "clock lock plus right x", {
    drawing:
      '<path d="M7.14 13.72Q1.87 10.37 1.87 3.26Q1.87 1.76 3.37 1.76H5.41Q6.43 1.76 6.94 4.74Q7.11 5.62 5.32 6.52Q6.07 8.66 7.71 9.18"/>',
  });
  move(
    1,
    "16%,55%{transform:translate(.29px,-.39px) rotate(11deg) scale(.84)}29%,69%{transform:translate(-.27px,.28px) rotate(-9deg) scale(.87)}42%,84%{transform:none}",
    5,
    7,
  );
  for (let i = 0; i < 2; i++)
    ink(
      i ? "M10.11 1.81Q13.67 2.47 14.04 6.41" : "M9.77 4.69Q10.97 4.95 11.16 6.44",
      `${9 + 6 * i}%,${44 + 6 * i}%{opacity:0;transform:scale(.39)}${19 + 6 * i}%,${54 + 6 * i}%{opacity:1;transform:none}${30 + 6 * i}%,${65 + 6 * i}%{opacity:0;transform:scale(1.06)}`,
      9.71,
      6.64,
    );
}
{
  const a = score("phone-off", 2630);
  drawSlash(a, 2, 61, 26);
  a.move(
    1,
    "15%,42%{transform:rotate(-18deg) scale(.72)}28%,54%{transform:rotate(16deg) scale(.74)}70%{transform:none}",
    12,
    12,
  );
  a.ink(
    "M14 5Q18 6 19 10",
    "16%,39%,63%{opacity:0;transform:scale(.37)}28%,52%{opacity:1;transform:none}",
    14,
    10,
    2,
  );
}
{
  const { move } = family("phone-vibrate", "off");
  move(
    [1, 2],
    "17%,33%,49%{transform:rotate(6deg) scale(.89)}25%,41%,57%{transform:rotate(-6deg) scale(.89)}72%{transform:none}",
    12,
    12,
  );
  move(
    [3, 4],
    "14%,37%,58%{transform:scaleY(.26)}25%,47%,69%{transform:scaleY(1.41)}",
    12,
    12,
  );
}
// A closer ridge crosses the frame faster than the sun in the distance.
// The left endpoint is fixed to the actual edge, including the circular crop.
export function photoMark(mark) {
  const circle = mark.startsWith("circle-"),
    edit = mark === "edit";
  const { move } = pose(
    "photo-" + mark,
    2790,
    [
      [0, 8.91, 11.49],
      [15, 10.06, 12.41],
      [36, 7.49, 9.06],
      [54, 8.02, 10.43],
      [73, 10.28, 11.06],
      [87, 9.45, 11.98],
      [100, 8.91, 11.49],
    ],
    (x, y) => [
      `M${circle ? 3.515 : edit ? 4 : 3} ${circle || edit ? 15 : 16}L${x - 1.5} ${y}Q${x} ${y - 1.5} ${x + 1.5} ${y}L12.38 13.46`,
    ],
    [3],
  );
  move(
    1,
    "16%{transform:translate(.64px,.34px) scale(.8)}38%{transform:translate(-1.27px,-.68px) scale(1.29)}53%{transform:translate(-.41px,.91px) scale(.81)}76%{transform:translate(.98px,-.37px) scale(1.14)}",
  );
  if (mark === "ai") {
    trace(move, 4, 22, 28);
    trace(move, 5, 47, 13);
    trace(move, 6, 62, 14);
  } else if (edit)
    move(
      4,
      "16%{transform:translate(-1.53px,.13px) rotate(-9deg) scale(.76)}34%{transform:translate(.29px,-1.49px) scale(.81)}46%{transform:translate(-.83px,.19px) scale(.76)}66%{transform:translate(.94px,-1.41px) rotate(9deg) scale(.74)}",
      18.5,
      18.5,
    );
  else destination(move, mark.replace("circle-", ""), 4);
}
for (const mark of "ai bolt circle-minus circle-plus code cog dollar down edit exclamation flame".split(
  " ",
))
  photoMark(mark);
hinged(
  "photo-frame",
  "check down heart lock plus search star up x",
  [
    [0, 6.51, 9.12],
    [14, 6.79, 9.11],
    [36, 5.41, 7.21],
    [55, 6.14, 8.86],
    [73, 7.04, 8.13],
    [100, 6.51, 9.12],
  ],
  (x, y) => [
    "M7.28 13.01H4.21Q2.39 13.01 2.39 11.19V3.54Q2.39 1.72 4.21 1.72H11.79Q13.61 1.72 13.61 3.54V7.23M4.21 13.01L3.13 14.28",
    `M2.39 10.68L${x - 0.89} ${y}Q${x} ${y - 0.89} ${x + 0.89} ${y}L8.13 9.02`,
    `M${9.66 + (x - 6.51) * 0.47} ${5.09 + (y - 9.12) * 0.29}h.1`,
  ],
);
