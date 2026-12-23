import { family } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { score, trace } from "./score.mjs";
import { destination } from "./destinations.mjs";

// The fixed carcass shows through behind the door as its width
// in perspective changes. Vents and handle travel on the same plane.
hinged(
  "locker",
  "check lock",
  [
    [0, 1],
    [13, 0.93],
    [33, 0.53],
    [46, 0.61],
    [63, 0.98],
    [78, 0.79],
    [100, 1],
  ],
  (w) => {
    const x = 2.1 + 10.14 * w;
    return [
      "M7.25 14.14H4.22Q2.1 14.14 2.1 12.02V3.98Q2.1 1.86 4.22 1.86H10.12Q12.24 1.86 12.24 3.98V7.22",
      `M${x - 2.12 * w} 1.86Q${x} 1.86 ${x} 3.98V7.22M${2.1 + 3.34 * w} 4.72H${x - 3.34 * w}M${2.1 + 3.34 * w} 7.22H${x - 3.34 * w}`,
      `M${2.1 + 4.03 * w} 10.37h.08`,
    ];
  },
);
{
  const { move, ink, carry } = family("locomotive", "check clock", {
    drawing:
      '<path d="M7.22 11.57H4.85Q2.39 11.57 2.39 9.11V4.38Q2.39 1.92 4.85 1.92H10.76Q13.22 1.92 13.22 4.38V7.22M2.39 7.22H13.22M4.68 11.57L2.11 14.24"/><path d="M5.31 9.4h.08"/>',
  });
  carry(
    "15%{transform:translate(-.45px,.33px) rotate(-4deg) scale(.91)}33%{transform:translate(.56px,-.41px) rotate(3deg) scale(.88)}49%{transform:translate(-.38px,.24px) rotate(-3deg)}64%{transform:translate(.48px,-.23px) rotate(2deg) scale(.93)}79%{transform:translate(-.23px,.14px) rotate(-2deg)}",
    7.8,
    7.22,
    { includeExtras: true },
  );
  move(2, "17%,53%{transform:scale(.56)}34%,71%{transform:scale(1.46)}");
  for (const t of [0, 32])
    ink(
      "M4.18 4.57H5.68",
      `${7 + t}%{opacity:0;transform:translateX(5.3px)}${14 + t}%{opacity:1;transform:translateX(4.2px)}${31 + t}%{opacity:1;transform:translateX(.74px)}${38 + t}%{opacity:0;transform:none}`,
    );
}
hinged(
  "luggage",
  "alert check clock lock plus search x",
  [
    [0, 1.83, 0],
    [16, 3.77, 0],
    [32, 3.29, 0.31],
    [47, 4.18, 0],
    [62, 1.55, -0.34],
    [79, 2.29, 0.15],
    [100, 1.83, 0],
  ],
  (y, dx) => [
    `M5.38 5.79V${y + 1.2}Q5.38 ${y} 6.58 ${y}H9.42Q10.62 ${y} 10.62 ${y + 1.2}V5.79`,
    `M7.18 13.23H4.31Q2.1 13.23 2.1 11.02V8Q2.1 5.79 4.31 5.79H11.69Q13.9 5.79 13.9 7.31M${5.21 + dx} 8.45v2.12M4.53 13.23V14.56`,
  ],
);
const fold = [
  [0, 0],
  [13, 0.08],
  [32, 0.86],
  [46, 1],
  [61, 0.83],
  [78, 0.04],
  [87, 0.16],
  [100, 0],
];
hinged("mail", "alert clock down heart right", fold, (t) => [
  `M7.22 13.45H4.26Q1.77 13.45 1.77 10.96V5.91Q1.77 4.19 3.58 4.19Q8 ${4.19 - t * 5} 12.42 4.19Q14.23 4.19 14.23 5.91V7.21`,
  `M1.8 5.51L7.21 ${8.7 - t * 3.81}Q8 ${9.23 - t * 4.26} 8.79 ${8.7 - t * 3.81}L14.2 5.51`,
]);
hinged(
  "mail-open",
  "alert check clock down heart lock right search star x",
  fold,
  (t) => [
    "M7.27 14.01H4.4Q1.63 14.01 1.63 11.24V7.31L7.32 10.41M14.37 7.31L11.65 8.36",
    `M1.63 7.31L3.91 5.71M14.37 7.31L12.09 5.71`,
    `M3.91 8.55V${5.16 - t * 2.56}Q3.91 ${4.12 - t * 2.56} 5.03 ${4.12 - t * 2.56}H10.97Q12.09 ${4.12 - t * 2.56} 12.09 ${5.16 - t * 2.56}V8.19M6.35 ${6.39 - t * 2.56}H9.65`,
  ],
);

// The envelope stays put. The flap lifts around the two side seams
// and the letter is read one row at a time before it closes.
export function envelope(mark, first = 3, flap = 2) {
  const { move, ink } = score("mail-" + mark, 2520);
  move(
    mark === "spark" ? 2 : 1,
    fold
      .map(
        ([at, t]) =>
          `${at}%{d:path("M10.8 19H5Q3 19 3 17V7Q3 5 5 5Q12 ${5 - t * 6.31} 19 5Q21 5 21 7V10.9")}`,
      )
      .join(""),
  );
  move(
    flap,
    fold.map(([at, t]) => `${at}%{d:path("M3 7L12 ${13 - t * 5.19}L21 7")}`).join(""),
  );
  for (const [i, w] of [6.31, 3.7].entries())
    ink(
      `M5.99 ${11.29 + i * 3.6}h${w}`,
      `${30 + i * 9}%,${66 - i * 7}%{opacity:0;transform:scaleX(.16)}${39 + i * 8}%,${57 - i * 5}%{opacity:1;transform:none}`,
      5.99,
      12,
      1.71,
    );
  if (mark === "ai") {
    trace(move, 3, 31, 25);
    trace(move, 4, 58, 13);
    trace(move, 5, 73, 12);
  } else destination(move, mark, first);
}
for (const mark of ["ai", "bolt", "code", "cog", "exclamation", "flame", "key", "pause"])
  envelope(mark);
for (const mark of ["dollar", "pin", "question"]) envelope(mark, 2, 4);

export function roundedMail(mark) {
  const { move, ink } = score("mail-" + mark, 2520, { separateStrokes: mark === "plus" });
  const radius = mark === "lock" ? 11.127 : 9.822;
  move(
    1,
    fold
      .map(([at, t]) => {
        const r = radius + 9.3 * t;
        return `${at}%{d:path("M21.048 4.952A${r} ${r} 0 0 1 2.952 4.952")}`;
      })
      .join(""),
  );
  for (const [i, w] of [6.21, 3.61].entries())
    ink(
      `M6 ${11.02 + i * 4.27}h${w}`,
      `${30 + i * 9}%,${67 - i * 7}%{opacity:0;transform:scaleX(.16)}${39 + i * 8}%,${59 - i * 5}%{opacity:1;transform:none}`,
      6,
      12,
      1.76,
    );
  return move;
}
roundedMail("check");
destination(roundedMail("plus"), "plus", 3);
destination(roundedMail("minus"), "minus", 3);
roundedMail("lock")(
  4,
  '0%,17%,74%,100%{d:path("M17 16V14A2 2 0 0 1 21 14V16")}36%,56%{d:path("M17 16V13.84A2 2 0 0 1 21 13.84V13.84")}',
);
roundedMail("search")(
  [3, 4],
  "15%{transform:translate(-1.42px,.66px) rotate(-23deg) scale(.76)}31%{transform:translate(.96px,-.62px) rotate(21deg) scale(.81)}49%{transform:translate(.41px,1.61px) rotate(-19deg) scale(.83)}67%{transform:translate(-1.81px,-.81px) rotate(17deg) scale(.81)}82%{transform:translate(.42px,-.53px) rotate(-11deg) scale(.95)}",
  18.25,
  16.25,
);
