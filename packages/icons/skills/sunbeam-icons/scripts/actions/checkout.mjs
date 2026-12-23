import { family } from "./badges.mjs";
import { pose, score, trace } from "./score.mjs";
family("car", "check clock lock plus search x");
{
  const { move, carry } = family("car-front", "check lock plus x", {
    drawing:
      '<path d="M7.18 11.8H4.27Q2 11.8 2 9.53V7.72Q2 6.9 2.47 6.15L4.5 3.17Q5 2.4 6.24 2.4H9.76Q11 2.4 11.5 3.17L13.53 6.15Q14 6.9 14 7.72M2.18 6.8H13.82"/><path d="M2.82 11.68V12.74Q2.82 14.16 4.24 14.16Q5.66 14.16 5.66 12.74V11.8Z" fill="currentColor" stroke="none"/><circle cx="4.92" cy="9.29" r=".88" fill="currentColor" stroke="none"/>',
  });
  // Dive on the suspension, blink the lamp, then settle over the tyre.
  carry(
    "14%{transform:translateY(.39px) scaleY(.86)}32%{transform:translateY(-.58px) scaleY(1.03)}49%{transform:translateY(.24px) scaleY(.93)}70%{transform:translateY(-.37px) scaleY(1.02)}",
    4.24,
    11.8,
  );
  move(
    2,
    "14%{transform:scaleY(.73)}34%{transform:scaleY(1.22)}52%{transform:scaleY(.8)}69%{transform:scaleY(1.14)}",
    4.24,
    11.8,
  );
  move(
    3,
    "13%{transform:scale(1,.37)}26%{transform:scale(1.38)}39%{transform:scale(.71)}54%{transform:scale(1.31)}68%{transform:scale(1,.41)}80%{transform:scale(1.08)}",
  );
}
{
  const { move, carry } = family("car-key", "check lock x", {
    drawing:
      '<rect x="2.87" y="1.94" width="7.06" height="6.55" rx="3.14"/><circle cx="6.4" cy="5.19" r=".85" fill="currentColor" stroke="none"/><path d="M6.4 8.49V14M6.4 12.23H4.22"/>',
  });
  carry(
    "14%{transform:translateY(.22px) rotate(14deg)}31%{transform:translateY(-.52px) rotate(-4deg)}48%{transform:rotate(26deg)}64%{transform:translateY(-.26px) rotate(14deg)}77%{transform:rotate(22deg)}",
    6.4,
    5.19,
  );
  move(
    3,
    [
      [0, 4.22],
      [15, 4.63],
      [32, 7.16],
      [46, 4.09],
      [64, 5.36],
      [78, 4.17],
      [100, 4.22],
    ]
      .map(([t, x]) => `${t}%{d:path("M6.4 8.49V14M6.4 12.23H${x}")}`)
      .join(""),
  );
}
{
  const { move, ink } = pose(
    "car-pin",
    2780,
    [
      [0, 6, 11],
      [13, 7.31, 11.59],
      [33, 4.08, 10.17],
      [48, 6.77, 11.35],
      [69, 4.93, 10.51],
      [83, 6.28, 11.13],
      [100, 6, 11],
    ],
    (roof, sill) => [
      `M5 17H3V${sill}L5 ${roof}H14L18 ${sill}H19.038`,
      `M3 ${sill}H18`,
      `M12 ${sill}V${roof}`,
    ],
    [2, 4, 5],
  );
  move(
    [6, 7],
    "13%{transform:scale(1.05,.71)}33%{transform:translateY(-1.58px) scale(.84,.93)}49%{transform:scale(1.04,.81)}68%{transform:translateY(-1.04px) scale(.92,.95)}82%{transform:scaleY(.89)}",
    19,
    22,
  );
  ink(
    "M7 17H8.91",
    "0%{opacity:0}14%{opacity:1;transform:rotate(-36deg)}44%{opacity:1;transform:rotate(362deg)}72%{opacity:1;transform:rotate(681deg)}92%,100%{opacity:0;transform:rotate(720deg)}",
    7,
    17,
    1.24,
  );
}
{
  const { move } = score("caret-up-down", 2260);
  for (const [i, s, d] of [
    [1, -1, 0],
    [2, 1, 10],
  ])
    move(
      i,
      `${12 + d}%{transform:translateY(${-s * 0.62}px) scale(.81,.61)}${28 + d}%{transform:translateY(${s * 2.24}px) scale(.94,1.08)}${44 + d}%{transform:translateY(${-s * 0.43}px) scale(.91,.8)}${63 + d}%{transform:translateY(${s * 1.58}px) scale(1,1.04)}${82 + d}%{transform:none}`,
    );
}
{
  const { carry, move } = family("carrot", "heart plus", { separateStrokes: true });
  carry(
    "13%{transform:translate(-.35px,.34px) rotate(4deg) scale(.93)}34%{transform:translate(.73px,-.73px) rotate(-7deg) scale(.93)}52%{transform:translate(-.31px,.31px) rotate(6deg) scale(.97)}72%{transform:translate(.39px,-.39px) rotate(-4deg) scale(.96)}",
    8,
    8,
  );
  for (const [i, s, t] of [
    [1, 7, 4],
    [2, 19, 0],
    [3, -19, 7],
  ])
    move(
      i,
      `${12 + t}%{transform:rotate(${s}deg) scale(.69)}${29 + t}%{transform:rotate(${-s * 0.53}deg) scale(.97)}${46 + t}%{transform:rotate(${s * 0.87}deg) scale(.76)}${68 + t}%{transform:rotate(${-s * 0.34}deg)}`,
      14.936,
      9.052,
    );
}
{
  const { move } = family("cars", "check plus search x", {
    drawing:
      '<path d="M7.18 2.04H11.43Q14.19 2.04 14.19 4.8V8.31"/><path d="M7.16 13.41H4.2Q1.83 13.41 1.83 11.04V9.82Q1.83 7.35 4.2 7.35H9.89Q11.19 7.35 11.19 8.65M3.56 7.35L4.42 5.47Q4.76 4.79 5.69 4.79H8.61Q9.54 4.79 9.88 5.47L10.54 7.35"/><path d="M4.52 10.4H5.14"/>',
  });
  move(
    1,
    "12%{transform:translate(-.16px,.49px)}29%{transform:translate(.55px,-.61px)}45%{transform:translate(-.19px,.46px)}68%{transform:translate(.46px,-.47px)}",
  );
  move(
    [2, 3],
    "18%{transform:translate(.72px,.61px)}36%{transform:translate(-.54px,-.47px)}53%{transform:translate(.59px,.32px)}74%{transform:translate(-.33px,-.39px)}",
    5,
    10,
  );
}

// A wave travels from the near corner to the seal. Hold the far
// corner away from the mark, including when the note curls down.
function bill(name, stacked) {
  if (stacked) {
    const motion = pose(
      name,
      2740,
      [
        [0, 2.5, 4],
        [13, 3.49, 5.03],
        [32, 1.11, 1.96],
        [49, 3.25, 4.85],
        [69, 1.63, 2.84],
        [83, 2.82, 4.28],
        [100, 2.5, 4],
      ],
      (x, y) => [
        `M6.25 ${10 + y}H${x + 1.5}Q${x} ${10 + y} ${x} ${8.5 + y}V${y + 1.5}Q${x} ${y} ${x + 1.5} ${y}H${x + 12.5}Q${x + 14} ${y} ${x + 14} ${y + 1.5}V8`,
      ],
    );
    motion.move(
      3,
      "14%{transform:scaleX(.63)}31%{transform:translateX(.82px) scaleX(.41)}48%{transform:scaleX(.98)}67%{transform:translateX(.58px) scaleX(.48)}83%{transform:scaleX(1.03)}",
      11.59,
      13,
    );
    return motion;
  }
  const wide = /-(heart|star|cog|edit|pin|search|code|dollar)$/.test(name);
  const frames = [
    [0, 0, 0, 1],
    [14, 1.53, -0.29, 0.86],
    [31, -2.27, 1.06, 0.55],
    [47, 0.75, -1.52, 0.94],
    [64, -1.73, 0.58, 0.51],
    [81, 0.44, -0.58, 0.89],
    [100, 0, 0, 1],
  ];
  const motion = pose(
    name,
    2740,
    frames,
    (a, b) => [
      `M${wide ? 10.45 : 12.5} ${17 + b}Q8 ${17 + b} 5.8 ${17 + a}Q2.6 ${17 + a} 2.6 ${13.8 + a}V${8.2 + a}Q2.6 ${5 + a} 5.8 ${5 + a}C8 ${5 + a} 9 ${5 + b} 11.4 ${5 + b}S15.5 5 17.8 5Q21 5 21 8.2V${wide ? 10.86 : 12.3}`,
    ],
    [2],
  );
  motion.move(
    1,
    frames
      .map(([t, , b, s]) => `${t}%{transform:translateY(${b}px) scaleX(${s})}`)
      .join(""),
    11.4,
    11,
  );
  motion.move(3, frames.map(([t, a]) => `${t}%{transform:translateY(${a}px)}`).join(""));
  return motion;
}
function payment(mark, stacked = false) {
  const { move, ink } = bill((stacked ? "cash-" : "cash-banknote-") + mark, stacked);
  switch (mark) {
    case "bolt":
      trace(move, 4, 21, 32);
      break;
    case "code":
      for (const [i, s] of [
        [4, 1],
        [5, -1],
      ])
        move(
          i,
          `14%{transform:translateX(${-s * 0.19}px) scaleY(.65)}32%{transform:translateX(${s * 0.41}px) scaleY(1.12)}49%{transform:translateX(${-s * 0.12}px) scaleY(.73)}69%{transform:translateX(${s * 0.29}px)}`,
        );
      break;
    case "cog":
      move(
        [4, 5, 6, 7, 8, 9, 10],
        "13%{transform:rotate(-16deg) scale(.78)}34%{transform:rotate(99deg) scale(.92)}51%{transform:rotate(82deg) scale(.76)}74%{transform:rotate(194deg) scale(.94)}100%{transform:rotate(180deg)}",
        19,
        19,
      );
      break;
    case "dollar":
      trace(move, 4, 17, 37);
      trace(move, 6, 55, 12);
      trace(move, 5, 66, 12);
      break;
    case "down":
    case "up": {
      const s = mark === "down" ? 1 : -1;
      move(
        [4, 5],
        `13%{transform:translateY(${-s * 1.11}px) scale(.71)}34%{transform:translateY(${s * 0.91}px) scale(.87)}49%{transform:translateY(${-s * 0.82}px) scale(.74)}71%{transform:translateY(${s * 0.55}px) scale(.92)}`,
        19,
        19,
      );
      break;
    }
    case "edit": {
      const pen = [
        [0, 15, 22, 1],
        [14, 14, 20.85, 0.78],
        [27, 13.04, 21.69, 0.85],
        [39, 15.12, 20.35, 0.91],
        [49, 16.29, 21.32, 0.79],
        [65, 18.62, 19.46, 0.55],
        [79, 17.19, 18.37, 0.67],
        [100, 15, 22, 1],
      ];
      move(
        4,
        pen
          .map(
            ([t, x, y, s]) =>
              `${t}%{transform:translate(${x - 15}px,${y - 22}px) scale(${s})}`,
          )
          .join(""),
        15,
        22,
      );
      const trail = pen.slice(2, 6);
      ink(
        "M13.04 21.69L15.12 20.35L16.29 21.32L18.62 19.46",
        trail
          .map(
            ([t], j) =>
              `${t}%{d:path("M13.04 21.69${[1, 2, 3]
                .map((n) => {
                  const [, x, y] = trail[Math.min(j, n)];
                  return `L${x} ${y}`;
                })
                .join("")}");opacity:${j ? 1 : 0}}`,
          )
          .join("") + "78%{opacity:0}",
        13,
        22,
        1.44,
      );
      break;
    }
    case "exclamation":
      trace(move, 4, 18, 23);
      move(
        5,
        "14%,42%{transform:scale(.14)}54%{transform:scale(1.18)}68%{transform:scale(.76)}",
      );
      break;
    case "heart":
      move(
        4,
        "13%{transform:scale(.61)}26%{transform:scale(1.04)}36%{transform:scale(.8)}46%{transform:scale(1.07)}62%{transform:scale(.65)}74%{transform:scale(1.02)}85%{transform:scale(.86)}",
        stacked ? 18.6 : 18,
        18.6,
      );
      break;
    case "minus":
      move(
        4,
        "14%{transform:scaleX(.41)}32%{transform:translateY(-1.07px) scaleX(1.11)}53%{transform:scaleX(.6)}72%{transform:translateY(.83px)}",
      );
      break;
    case "pause":
      for (const [i, t] of [
        [4, 0],
        [5, 12],
      ])
        move(
          i,
          `${12 + t}%{transform:scaleY(.31)}${30 + t}%{transform:scaleY(1.29)}${47 + t}%{transform:scaleY(.54)}${68 + t}%{transform:scaleY(1.14)}${81 + t}%{transform:none}`,
          19,
          22,
        );
      break;
    case "pin":
      move(
        [4, 5],
        "13%{transform:scale(1.07,.72)}32%{transform:translateY(-2.27px) scale(.81,.89)}49%{transform:scale(1.05,.8)}68%{transform:translateY(-1.22px) scale(.92,.97)}82%{transform:scaleY(.91)}",
        19,
        22,
      );
      break;
    case "plus":
      trace(move, 4, 20, 18);
      trace(move, 5, 40, 21);
      break;
    case "question":
      trace(move, 5, 19, 36, true);
      move(
        4,
        "14%,54%{transform:scale(.14)}64%{transform:scale(1.22)}77%{transform:scale(.66)}",
      );
      break;
    case "search":
      move(
        [4, 5],
        "13%{transform:translate(-1.31px,.84px) rotate(-25deg) scale(.74)}31%{transform:translate(1.08px,-1.41px) rotate(18deg) scale(.76)}48%{transform:translate(.79px,1.16px) rotate(-16deg) scale(.73)}65%{transform:translate(-.82px,-.55px) rotate(18deg) scale(.83)}79%{transform:translate(.4px,.23px) rotate(-8deg) scale(.9)}",
        18,
        18,
      );
      break;
    case "share":
      move(
        [4, 5],
        "13%{transform:translate(-.83px,.67px) scale(.68)}35%{transform:translate(1.2px,-1.19px) scale(.87)}52%{transform:translate(-.46px,.62px) scale(.74)}73%{transform:translate(.87px,-.79px) scale(.93)}",
        18.5,
        19.5,
      );
      break;
    case "star":
      move(
        4,
        "13%{transform:rotate(-22deg) scale(.57)}34%{transform:rotate(97deg) scale(.86)}51%{transform:rotate(167deg) scale(.65)}73%{transform:rotate(329deg) scale(.91)}100%{transform:rotate(360deg)}",
        stacked ? 18.51 : 18,
        stacked ? 18.75 : 18.25,
      );
      break;
    default:
      throw Error("Missing cash mark " + mark);
  }
}
for (const mark of "bolt code cog dollar down edit exclamation heart minus pause pin plus question search share star up".split(
  " ",
)) {
  payment(mark);
  payment(mark, true);
}
