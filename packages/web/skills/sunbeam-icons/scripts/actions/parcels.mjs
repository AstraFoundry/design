import { family } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { score, drawSlash } from "./score.mjs";
import { destination } from "./destinations.mjs";
family("server", "x");
{
  const { move } = family("share", "check lock plus", {
    drawing:
      '<path d="M6.71 3.19V10.63M3.71 6.19L6.71 3.19L9.71 6.19"/><path d="M2.17 8.46V10.84Q2.17 13.64 4.97 13.64H7.21"/>',
  });
  move(
    1,
    "14%{transform:translateY(1.04px) scaleY(.72)}36%{transform:translateY(-1.54px)}54%{transform:translateY(-.84px) scaleY(.74)}69%{transform:translateY(-1.32px)}84%{transform:translateY(.36px)}",
    6.71,
    7,
  );
  move(
    2,
    "19%{transform:scaleY(.61)}41%{transform:scaleY(1.23)}63%{transform:scaleY(.86)}",
    2.17,
    13.64,
  );
}
// The inner bevel follows the left edge as the shield turns.
hinged(
  "shield",
  "alert bolt info lock minus plus star x",
  [
    [0, 6.47, 2.86],
    [17, 4.75, 1.94],
    [37, 8.79, 3.64],
    [52, 7.64, 3.11],
    [68, 5.13, 2.14],
    [82, 6.91, 2.99],
    [100, 6.47, 2.86],
  ],
  (x, l) => [
    `M7.14 14.13Q${l} 12.01 ${l} 8.22V4.42Q${l} 2.24 ${l + 2.18} 2.24H${l + 7.22}Q${l + 9.4} 2.24 ${l + 9.4} 4.42V7.06`,
    `M${x + 1.33} 4.94H${l + 3.79}Q${l + 2.53} 4.94 ${l + 2.53} 6.2V7.66Q${l + 2.53} 8.99 6.95 10.02`,
  ],
);
const brace =
  "16%{transform:scale(.83,.89) skewY(-5deg)}34%{transform:scale(1.13,.97) skewY(2deg)}52%{transform:scale(.94,1.03)}76%{transform:scale(1.04,.98)}";
for (const mark of ["check", "heart", "search", "off"]) {
  const action = score("shield-" + mark, 2560);
  const { move } = action;
  move({ check: 1, heart: 2, search: 3, off: 1 }[mark], brace, 12, 12);
  if (mark === "off") drawSlash(action, 2, 34, 40);
  if (mark === "heart")
    move(
      1,
      "18%,53%{transform:scale(.62)}31%,65%{transform:scale(1.21)}41%,76%{transform:scale(.89)}",
      12,
      11,
    );
  if (mark === "search")
    move(
      [1, 2],
      "16%{transform:translate(-1.23px,1.74px) rotate(-19deg) scale(.81)}33%{transform:translate(1.58px,-1.13px) rotate(23deg)}52%{transform:translate(.62px,1.91px) rotate(-11deg) scale(.9)}69%{transform:translate(-1.39px,-.27px) rotate(-24deg)}82%{transform:translate(-.72px,1.47px) rotate(16deg)}",
      11.5,
      9.75,
    );
}
{
  const { move } = family("shield-user", "alert check lock x", {
    drawing:
      '<path d="M7.15 14.18Q2.34 12.26 2.34 7.96V4.62Q2.34 2.07 4.89 2.07H10.83Q13.38 2.07 13.38 4.62V7.21"/><circle cx="6.71" cy="5.61" r="1.32"/><path d="M2.98 10.84Q4.36 8.47 7.68 9.23"/>',
  });
  move(
    2,
    "15%{transform:translate(-.76px,.36px) scale(.91)}36%{transform:translate(1.68px,-.28px)}55%{transform:translate(1.26px,.44px) scale(.94)}74%{transform:translate(-.37px,-.29px)}",
  );
  move(
    3,
    "17%{transform:scaleX(.76)}42%{transform:scaleX(1.07)}64%{transform:scaleX(.96)}",
    2.98,
    10.84,
  );
}
{
  const { move, ink } = family("ship", "check clock", {
    drawing:
      '<path d="M1.97 7.19H9.84L8.04 9.46H4.08Q2.77 9.46 1.97 7.19ZM3.39 7.19V5.32Q3.39 4.48 4.23 4.48H7.49Q8.33 4.48 8.33 5.32V7.19M5.62 4.48V2.31"/><path d="M1.74 12.44q1.37-1.32 2.74 0t2.74 0"/>',
  });
  move(
    1,
    "15%{transform:translate(-.19px,.25px) rotate(8deg) scale(.91)}37%{transform:translate(1.21px,-.54px) rotate(-11deg) scale(.89)}55%{transform:translate(.52px,.12px) rotate(4deg) scale(.84)}76%{transform:translate(.27px,-.39px) rotate(-6deg) scale(.98)}",
    5,
    7,
  );
  move(
    2,
    "16%,53%{transform:translateX(-.33px) scaleX(.74)}35%,77%{transform:translate(.34px,-.44px) scaleX(.84)}",
  );
  ink(
    "M6.89 2.19h1.27",
    "14%,60%{opacity:0;transform:translate(1.11px,0)}31%{opacity:1}55%{transform:translate(4.11px,-.57px)}",
  );
}
hinged(
  "shipping-label",
  "alert check search x",
  [
    [0, 6.81, 7.01, 4.67],
    [17, 5.02, 6.17, 3.94],
    [38, 8.23, 7.23, 5.92],
    [56, 6.22, 6.67, 4.54],
    [73, 7.42, 7.26, 5.36],
    [100, 6.81, 7.01, 4.67],
  ],
  (x, y, u) => [
    `M7.19 13.41H4.24Q1.91 13.41 1.91 11.08V4.91Q1.91 2.58 4.24 2.58H11.76Q14.09 2.58 14.09 4.91V${y}`,
    `M1.91 ${y}H14.09M${x} ${y}L6.81 13.41`,
    `M${u} ${(y + 2.58) / 2}h2.67`,
  ],
);
hinged(
  "shirt",
  "check heart plus star",
  [
    [0, 1.67, 3.32],
    [16, 3.11, 4.14],
    [38, 1.37, 2.03],
    [57, 2.92, 3.82],
    [76, 1.58, 2.76],
    [100, 1.67, 3.32],
  ],
  (x, y) => [
    `M7.16 13.97H5.84Q4.66 13.97 4.66 12.79V7.33L${x} ${y + 2.11}V${y}L5.49 2.18Q7.78 ${y + 3.4} 10.07 2.18L${15.56 - x} ${y}V${y + 2.11}L10.9 7.24`,
  ],
);

const lift = [
  [0, 0, 0],
  [13, 0.52, 1.39],
  [32, -0.89, -0.41],
  [47, -0.37, 0.62],
  [64, -0.8, -0.67],
  [81, 0.37, 0.46],
  [100, 0, 0],
];
hinged("shopping-bag", "clock heart minus", lift, (d, h) => [
  `M7.23 13.72H4.59Q2.31 13.72 2.31 11.44V${7.95 + d}Q2.31 ${5.67 + d} 4.59 ${5.67 + d}H11.41Q13.69 ${5.67 + d} 13.69 7.24`,
  `M5.34 ${5.67 + d}V${4.12 + h * 0.62}C5.34 ${1.04 + h * 0.62} 10.66 ${1.04 + h * 0.62} 10.66 ${4.12 + h * 0.62}V${5.67 + d}`,
]);
export function liftBags(marks) {
  for (const mark of marks.split(" ")) {
    const round = mark === "check" || mark === "plus";
    const { move } = score("shopping-bag-" + mark, 2630);
    const path = (h) =>
      round
        ? `M8 9V${6 + h}A4 4 0 0 1 16 ${6 + h}V9`
        : `M9 11V${6 + h}A3 3 0 0 1 15 ${6 + h}V11`;
    const ride = [
      "none",
      "translateY(.41px) scaleY(.94)",
      "translate(-1.04px,-1.48px) rotate(-6deg) scale(.89)",
      "translate(.21px,-.62px) rotate(3deg) scale(.92)",
      "translate(-.63px,-1.24px) rotate(-4deg) scale(.91)",
      "scaleY(.93)",
      "none",
    ];
    // Lift the bag from both ends of its flexible handle. Keep the mark on its own clock.
    for (const handle of [false, true])
      move(
        handle === round ? 1 : 2,
        lift
          .map(
            ([t, , h], i) =>
              `${t}%{${handle ? 'd:path("' + path(h) + '");' : ""}transform:${ride[i]}}`,
          )
          .join(""),
        12,
        12,
      );
    if (mark === "edit")
      move(
        3,
        "16%{transform:translate(-.61px,-.31px) rotate(-9deg) scale(.73)}32%{transform:translate(1.11px,-1.76px) rotate(13deg) scale(.8)}47%{transform:translate(-.39px,-1.04px) rotate(-6deg) scale(.72)}68%{transform:translate(1.73px,-.43px) scale(.74)}",
        18,
        18,
      );
    else if (mark === "plus")
      move(
        3,
        "21%{transform:scale(.64) rotate(-15deg)}47%{transform:scale(.91) rotate(105deg)}65%{transform:scale(.72) rotate(78deg)}100%{transform:rotate(90deg)}",
        17,
        19,
      );
    else if (mark === "dollar")
      move(
        [3, 4, 5],
        "18%{transform:scaleX(.64)}37%{transform:scaleX(.18) skewY(-14deg)}53%{transform:none}72%{transform:scaleX(.42) skewY(11deg)}",
        19,
        18,
      );
    else if (mark !== "check") destination(move, mark, 3);
  }
}
liftBags("bolt check code cog dollar down edit exclamation pause");
