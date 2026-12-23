import { family } from "./badges.mjs";
import { score } from "./score.mjs";

family("building", "x");
{
  const { move } = family("burger", "clock heart plus", {
    drawing: (body) =>
      body.replace(
        /<path d="M3 12[^"]+"/,
        '<path d="M3 12Q4.5 11.13 6 12T9 12T12 12T15 12"',
      ),
  });
  // Compress from both ends. The filling follows a beat later.
  move(
    2,
    "13%{transform:translateY(.56px) scaleY(.83)}32%{transform:translateY(-1.06px) scaleY(1.06)}49%{transform:translateY(.49px) scaleY(.86)}68%{transform:translateY(-.83px)}84%{transform:translateY(.41px) scaleY(.93)}",
    12,
    8,
  );
  move(
    1,
    "17%{transform:translate(1.17px,.18px) scaleX(.96)}35%{transform:translate(-1.29px,-.72px) scaleX(.93)}53%{transform:translate(.84px,.29px)}72%{transform:translate(-.64px,-.67px)}",
    12,
    12,
  );
  move(
    3,
    "15%{transform:translateY(-.27px) scaleY(.88)}36%{transform:translateY(.71px)}50%{transform:translateY(-.22px) scaleY(.85)}69%{transform:translateY(.56px)}",
    12,
    16,
  );
}
{
  const { move, carry, ink } = family("bus", "alert check clock", {
    drawing:
      '<path d="M3.67 11.55H2.69Q1.82 11.55 1.82 10.59V5.5Q1.82 2.83 4.33 2.83H11.67Q14.18 2.83 14.18 5.5V7.34M6.73 11.55H8.96M1.82 7.14H14.18M5.88 2.83V7.14M10.12 2.83V7.14"/><circle cx="5.2" cy="11.55" r="1.53"/>',
  });
  carry(
    "14%{transform:translateX(-.43px)}36%{transform:translate(.78px,-.54px)}51%{transform:translate(.37px,.23px)}73%{transform:translate(-.61px,-.41px)}86%{transform:translateX(.23px)}",
    8,
    11.55,
    { includeExtras: true },
  );
  move(
    2,
    "12%{transform:scaleY(.8)}34%{transform:scaleY(1.06)}49%{transform:scaleY(.77)}69%{transform:none}",
    5.2,
    11.55,
  );
  ink(
    "M5.2 11.55H6.37",
    "0%{opacity:0}12%{opacity:1;transform:rotate(-22deg)}41%{opacity:1;transform:rotate(328deg)}74%{opacity:1;transform:rotate(673deg)}93%,100%{opacity:0;transform:rotate(720deg)}",
    5.2,
    11.55,
    0.86,
  );
}
{
  const { move, ink } = score("bus-pin", 2830);
  const suspension = [
    [0, 5, 10],
    [13, 6.58, 10.74],
    [32, 3.48, 9.21],
    [47, 6.19, 10.56],
    [68, 4.26, 9.55],
    [84, 5.37, 10.18],
    [100, 5, 10],
  ];
  // Keep the sill and all three mullions attached to the sprung roof.
  const glass = (roof, sill) => [
    `M4 17H2V${roof + 1}C2 ${roof + 0.448} 2.448 ${roof} 3 ${roof}H17C19.683 ${roof} 21.872 ${sill - 1.329} 21.995 ${sill + 1.671}Q22 ${sill + 1.84} 22 ${sill + 2}`,
    `M16 ${roof}L17 ${sill}`,
    `M2 ${sill}H17`,
    `M7 ${roof}V${sill}`,
    `M12 ${roof}V${sill}`,
  ];
  for (const [j, index] of [2, 4, 5, 6, 7].entries())
    move(
      index,
      suspension
        .map(([t, roof, sill]) => `${t}%{d:path("${glass(roof, sill)[j]}")}`)
        .join(""),
    );
  move(
    [8, 9],
    "12%{transform:scale(1.05,.76)}32%{transform:translateY(-1.75px) scale(.82,.93)}48%{transform:scale(1.05,.77)}67%{transform:translateY(-.95px) scale(.93,.96)}81%{transform:scaleY(.92)}",
    19,
    22,
  );
  ink(
    "M6 17H8",
    "0%{opacity:0}14%{opacity:1;transform:rotate(-11deg)}44%{opacity:1;transform:rotate(324deg)}73%{opacity:1;transform:rotate(679deg)}92%,100%{opacity:0;transform:rotate(720deg)}",
    6,
    17,
    1.24,
  );
}
{
  // Translate the pivot along the cable before rotating the cabin about it.
  const { move } = family("cable-car", "check clock", {
    drawing:
      '<path d="M1.68 1.97H14.32"/><path d="M8 1.97V5.74"/><path d="M8 5.74V9.61M3.52 9.61H12.48"/><rect x="3.52" y="5.74" width="8.96" height="8.04" rx="2.34"/>',
  });
  move(
    [2, 3, 4],
    "12%{transform:translateX(-.87px) rotate(-5deg)}31%{transform:translateX(1.71px) rotate(8deg)}44%{transform:translateX(1.22px) rotate(-4deg)}63%{transform:translateX(-1.81px) rotate(-8deg)}78%{transform:translateX(-.72px) rotate(5deg)}89%{transform:translateX(.26px) rotate(-2deg)}",
    8,
    1.97,
  );
}
{
  const { move } = family("cable", "check x", {
    drawing:
      '<path d="M5.86 10.21V11.34Q5.86 13.78 8.33 13.78H10.63"/><path d="M4.48 5.11V1.89H7.24V5.11"/><rect x="2.69" y="5.11" width="6.34" height="5.1" rx="1.84"/>',
  });
  const pull = [
    [0, 0, 0],
    [14, 0.9, 1.41],
    [33, -0.43, -0.67],
    [51, -0.9, 1.18],
    [72, 0.24, -0.43],
    [85, -0.04, 0.36],
    [100, 0, 0],
  ];
  move(
    [2, 3],
    pull.map(([t, x, y]) => `${t}%{transform:translate(${x}px,${y}px)}`).join(""),
    5.86,
    5.11,
  );
  move(
    1,
    pull
      .map(
        ([t, x, y]) =>
          `${t}%{d:path("M${5.86 + x} ${10.21 + y}V${11.34 + y}Q${5.86 + x} 13.78 8.33 13.78H10.63")}`,
      )
      .join(""),
  );
}
{
  const { move } = family("cake", "clock heart plus star", {
    drawing:
      '<g transform="translate(.5 .5) scale(.625)" stroke-width="2"><path d="M11.38 21H5.5Q3 21 3 18.5V13.75Q3 11.1 5.53 11.1H20M3 16.13Q5.16 17.8 7.33 16.13T11.66 16.13"/><path d="M6 8.12V11.1M12 8.12V11.1M18 8.12V11.1"/><g fill="currentColor" stroke="none"><circle cx="6" cy="3.8" r="1.51"/><circle cx="12" cy="3.8" r="1.51"/><circle cx="18" cy="3.8" r="1.51"/></g></g>',
  });
  for (const [i, x, t] of [
    [3, 6, 0],
    [4, 12, 7],
    [5, 18, 13],
  ]) {
    move(
      i,
      `${t + 9}%{transform:translate(.54px,.61px) scale(.73,.89)}${t + 21}%{transform:translate(-.67px,-.28px) scale(.85,1.26)}${t + 34}%{transform:translate(.71px,.67px) scale(.88,.64)}${t + 47}%{transform:translate(-.47px,-.31px) scale(.9,1.18)}${t + 59}%{transform:translate(.41px,.72px) scale(.78,.69)}${t + 71}%{transform:translate(-.36px,-.19px) scale(.96,1.12)}${t + 83}%{transform:none}`,
      x,
      3.8,
    );
  }
}

// Split the date grid from the binding. Date marks clear before the
// turned leaf sweeps across their row, then light in reading order.
const frame =
  '<path d="M7.27 13.93H5.17Q2.17 13.93 2.17 10.92V6.28Q2.17 3.29 5.17 3.29H10.83Q13.83 3.29 13.83 6.28V7.36"/><path d="M5.45 1.74V4.53"/><path d="M10.55 1.74V4.53"/><path d="M2.17 6.81H13.83"/>';
for (const [kind, marks] of [
  ["calendar", "alert check clock cog heart lock minus off plus search star sync"],
  ["calendar-days", "alert check clock heart lock minus plus search star sync x"],
  ["calendar-week", "check clock plus"],
]) {
  const day = kind === "calendar",
    week = kind === "calendar-week";
  const cells = day
    ? [[5.93, 10.39, 1.04]]
    : week
      ? [
          [4.86, 11.65, 0.66],
          [7.04, 11.65, 0.66],
        ]
      : [
          [4.74, 9.12, 0.63],
          [7.23, 9.12, 0.63],
          [4.74, 11.59, 0.63],
          [7.23, 11.59, 0.63],
        ];
  const drawing =
    frame +
    cells
      .map(
        ([x, y, r]) =>
          `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" stroke="none"/>`,
      )
      .join("") +
    (week ? '<path d="M4.74 9.09H8.04"/>' : "");
  const { move, ink } = family(kind, marks, { drawing: day ? undefined : drawing });
  for (const [index, x, t] of [
    [2, day ? 5.5 : 5.45, 0],
    [3, day ? 10.5 : 10.55, 5],
  ])
    move(
      index,
      `${t + 13}%{transform:scaleY(.56)}${t + 29}%{transform:scaleY(1.16)}${t + 46}%{transform:scaleY(.68)}${t + 65}%{transform:scaleY(1.11)}${t + 81}%{transform:scaleY(.88)}`,
      x,
      day ? 3.5 : 3.29,
    );
  if (day) {
    move(
      5,
      "12%{transform:scale(1.1)}22%,53%{transform:scale(.36);opacity:0}67%{transform:scale(1.23);opacity:1}78%{transform:scale(.81)}",
    );
    ink(
      "M2.63 7.55H13.37",
      '12%{opacity:0;d:path("M2.63 7.55Q8 7.55 13.37 7.55")}24%{opacity:1;d:path("M2.63 9.1Q8 11.52 13.37 9.1")}36%{opacity:1;d:path("M2.63 10.81Q8 7.64 13.37 10.81")}49%{opacity:1;d:path("M2.63 6.16Q8 3.81 13.37 6.16")}57%{opacity:0;d:path("M2.63 4.19Q8 1.91 13.37 4.19")}',
    );
  } else {
    cells.forEach((_, j) => {
      const t = j * (week ? 11 : 7);
      move(
        5 + j,
        `${t + 8}%{transform:scale(.31);opacity:.22}${t + 21}%{transform:scale(1.23);opacity:1}${t + 34}%{transform:scale(.61);opacity:.51}${t + 51}%{transform:scale(1.17);opacity:1}${t + 66}%{transform:none}`,
      );
    });
    if (week)
      move(
        7,
        "12%{transform:scaleX(.37)}34%{transform:scaleX(1.21)}51%{transform:scaleX(.56)}72%{transform:scaleX(1.08)}",
        4.74,
        9.09,
      );
  }
}
