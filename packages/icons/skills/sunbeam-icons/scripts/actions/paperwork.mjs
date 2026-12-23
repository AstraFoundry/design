import { family } from "./badges.mjs";
import { score, trace, drawSlash } from "./score.mjs";

{
  // The iris is tucked into the slash at rest. Look to either side and
  // blink while the mask is fully withdrawn.
  const a = score("eye-off", 2730);
  const gaze = [
    [0, 12, 1.2],
    [15, 12, 2.25],
    [28, 9.05, 2.25],
    [35, 12, 0.22],
    [43, 12, 0.22],
    [50, 14.88, 2.25],
    [61, 12, 2.25],
    [74, 12, 1.2],
    [100, 12, 1.2],
  ];
  a.move(
    1,
    gaze
      .map(
        ([t, x, r]) =>
          `${t}%{d:path("M${x - r} 12a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 -${2 * r} 0Z");opacity:${t === 35 || t === 43 ? 0 : 1}}`,
      )
      .join(""),
  );
  a.move(
    2,
    [
      [0, 10.522],
      [30, 10.522],
      [35, 14.2],
      [39, 104],
      [43, 14.2],
      [50, 10.522],
      [100, 10.522],
    ]
      .map(
        ([t, r]) => `${t}%{d:path("M2 12A${r} ${r} 0 0 1 22 12A${r} ${r} 0 0 1 2 12Z")}`,
      )
      .join(""),
  );
  drawSlash(a, 3, 63, 24);
}
{
  const { move, ink } = family("factory", "check cog plus x", {
    drawing:
      '<path d="M7.21 13.84H3.67Q1.63 13.84 1.63 11.8V3.11Q1.63 1.96 2.78 1.96H3.46Q4.61 1.96 4.61 3.11V8L9.17 5.53V7.93L14.07 5.53V7.35"/><path d="M4.06 10.9h.07"/><path d="M6.71 10.9h.07"/>',
  });
  for (const [i, t] of [
    [2, 0],
    [3, 11],
  ])
    move(
      i,
      `${t + 9}%{transform:scale(.48)}${t + 23}%{transform:scale(1.32)}${t + 41}%{transform:scale(.55)}${t + 56}%{transform:scale(1.24)}`,
    );
  for (const t of [3, 37])
    ink(
      "M6.44 2.71q1 -1.41 2.19 -.41t2.21 -.21",
      `${t}%{opacity:0;transform:scale(.53)}${t + 16}%{opacity:1;transform:translateX(.63px)}${t + 35}%,100%{opacity:0;transform:translate(3px,-.54px)}`,
      6.44,
      2.71,
      1.03,
    );
}
{
  const a = score("fan-off", 2740);
  const { move } = family("fan", "clock cog", {
    drawing: (body) =>
      body
        .replace("translate(0.5 0.5) scale(0.625)", "translate(.59 .59) scale(.45)")
        .replace('stroke-width="2"', 'stroke-width="2.64"'),
  });
  for (const turn of [a.move, move])
    turn(
      1,
      "0%,13%{transform:rotate(0deg);animation-timing-function:cubic-bezier(.46,.01,.19,1)}69%,100%{transform:rotate(1080deg)}",
      12,
      12,
    );
  drawSlash(a, 3, 70, 23);
}
{
  const { move } = family("fax", "alert check clock x", {
    drawing:
      '<path d="M5.3 13.53H3.29Q1.51 13.53 1.51 11.75V8.15Q1.51 6.37 3.29 6.37H4.07M6.55 6.37H12.64Q14.42 6.37 14.42 7.72"/><rect x="4.07" y="3.66" width="2.48" height="9.87" rx="1.2"/><path d="M8.52 6.37V2.09H12.39V6.37"/>',
  });
  move(
    3,
    [
      [0, 2.09],
      [13, 3.85],
      [21, 5.05],
      [36, 1.32],
      [52, 3.51],
      [69, 1.59],
      [100, 2.09],
    ]
      .map(([t, y]) => `${t}%{d:path("M8.52 6.37V${y}H12.39V6.37")}`)
      .join(""),
  );
  move(
    2,
    "18%{transform:none}36%{transform:translateY(-1.23px)}49%{transform:translateY(-.41px)}62%{transform:translateY(-1.52px)}77%{transform:none}",
  );
}
{
  const { move } = score("file-ai", 2660);
  trace(move, 1, 16, 22);
  trace(move, 3, 21, 27);
  trace(move, 4, 49, 14);
  trace(move, 5, 64, 15);
}

export const paper =
  '<path d="M7.22 14.12H4.28Q1.99 14.12 1.99 11.83V4.17Q1.99 1.88 4.28 1.88H10.04Q12.67 1.88 12.67 4.51V7.22"/>';
{
  const fold = (w) =>
    `M7.21 14.12H4.28Q1.99 14.12 1.99 11.83V4.17Q1.99 1.88 4.28 1.88H${12.67 - w}L12.67 ${1.88 + w}V7.22M${12.67 - w} 1.88V${1.38 + w}Q${12.67 - w} ${1.88 + w} ${13.17 - w} ${1.88 + w}H12.67`;
  const { move } = family("file", "alert", {
    drawing: `<path d="${fold(3.54)}"/><path d="M4.52 8.37H7.68"/><path d="M4.52 10.92H6.88"/>`,
  });
  move(
    1,
    [
      [0, 3.54],
      [14, 2.4],
      [32, 4.72],
      [49, 2.28],
      [69, 4.32],
      [100, 3.54],
    ]
      .map(([t, w]) => `${t}%{d:path("${fold(w)}")}`)
      .join(""),
  );
  trace(move, 2, 23, 21);
  trace(move, 3, 45, 23);
}
{
  // Extend the interlocked teeth as the slider travels down the page.
  const zipper = (y) => `M6.24 1.88V${y}M5.19 ${y}h2.1v2.16H5.19Z`;
  const { move } = family(
    "file-archive",
    "alert check clock down heart info lock minus plus right search sparkle star sync up x",
    {
      drawing:
        paper +
        `<path d="${zipper(9.48)}"/><path d="M4.65 3.83H6.24"/><path d="M6.24 5.78H8.04"/><path d="M4.65 7.73H6.24"/>`,
    },
  );
  const teeth = [
    [0, 9.48],
    [15, 9.76],
    [34, 5.52],
    [46, 7.63],
    [58, 5.81],
    [75, 9.59],
    [100, 9.48],
  ];
  move(2, teeth.map(([t, y]) => `${t}%{d:path("${zipper(y)}")}`).join(""));
  for (const [i, y] of [
    [4, 5.78],
    [5, 7.73],
  ])
    move(
      i,
      teeth
        .map(
          ([t, h]) =>
            `${t}%{transform:scaleX(${Math.min(1, Math.max(0.05, (h - y - 0.64) * 1.13))});opacity:${h > y + 1 ? 1 : 0}}`,
        )
        .join(""),
      6.24,
      y,
    );
}
{
  const { move } = family(
    "file-audio",
    "alert check clock down heart info lock minus plus right search sparkle",
    {
      drawing:
        paper +
        '<circle cx="5.74" cy="9.82" r="1.32"/><path d="M7.06 9.82V4.83L9.93 5.96"/>',
    },
  );
  move(
    [2, 3],
    "13%{transform:translateY(.72px) rotate(-10deg)}26%{transform:translateY(-.84px) rotate(10deg)}38%{transform:translateY(.4px) rotate(-4deg)}46%{transform:translateY(-.37px) rotate(6deg)}58%{transform:translateY(.63px) rotate(-12deg)}73%{transform:translateY(-.82px) rotate(9deg)}86%{transform:translateY(.31px) rotate(-3deg)}",
    7.06,
    8.21,
  );
}
