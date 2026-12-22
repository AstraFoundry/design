import { family } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { score, pose, drawSlash, trace } from "./score.mjs";
import { swingTag } from "./workpads.mjs";
import { destination } from "./destinations.mjs";
family("tag", "x");
swingTag("up");
const shifts = [
  [0, 0],
  [15, -0.39],
  [35, 1.22],
  [49, 0.84],
  [67, -0.63],
  [81, 0.29],
  [100, 0],
];
hinged("tags", "check minus plus search x", shifts, (d) => [
  "M7.11 13.78L2.41 9.08Q1.82 8.49 1.82 7.56V6.18Q1.82 4.71 3.29 4.71H6.56L9.66 7.81",
  `M4.62 4.71V3.37Q4.62 1.82 6.17 1.82H${9.01 + d}L${13.64 + d * 0.42} ${6.45 - d * 0.58}`,
  "M4.82 7.48h.01",
]);
{
  const { move } = family("target", "check clock star", {
    drawing:
      '<path d="M7.03 13.27A5.83 5.83 0 1 1 13.27 7.03"/><circle cx="6.66" cy="6.66" r="2.63"/><circle cx="6.66" cy="6.66" r=".77" stroke="none" fill="currentColor"/>',
  });
  move(2, "16%,52%{transform:scale(.89)}34%,73%{transform:none}");
  move(3, "14%,51%{transform:scale(.41)}32%,68%{transform:scale(1.23)}");
}
hinged("taxi", "check clock plus x", shifts, (d) => {
  const y = 7.06 + d * 0.29,
    h = 4.27 + d * 0.61;
  return [
    `M3.53 11.72H3.24Q1.84 11.72 1.84 10.32V${y + 1.37}Q1.84 ${y} 3.21 ${y}H13.76M3.21 ${y}L5.42 ${h}H10.79L13.76 ${y}M8.09 ${h}V${y}M6.87 ${h}V${h - 1.79}H9.31V${h}`,
    "M3.53 11.72a1.76 1.76 0 1 1 3.52 0a1.76 1.76 0 1 1-3.52 0Z",
  ];
});
for (const mark of ["minus", "plus"]) {
  const { move } = score("temperature-" + mark, 2460);
  const dir = mark === "plus" ? -1 : 1;
  move(
    2,
    `14%{transform:translateY(${-dir * 1.67}px)}38%{transform:translateY(${dir * 3.59}px)}53%{transform:translateY(${dir * 2.19}px)}72%{transform:translateY(${dir * 3.16}px)}`,
  );
  move(3, "19%,59%{transform:scaleX(.33)}38%,73%{transform:none}");
  if (dir < 0) move(4, "27%,66%{transform:scaleY(.19)}43%,81%{transform:none}");
}
{
  const { move } = pose("tent-pin", 2740, shifts, (d) => [
    "M11 14L12.304 15.956",
    `M${16.25 + d * 0.46} 11.56L${12 + d} 4L3 20H9L13 14`,
  ]);
  destination(move, "pin", 3);
}
{
  const { move } = score("terminal-ai", 2450);
  move(
    1,
    "16%,57%{transform:translateX(-1.66px) scaleX(.67)}37%,74%{transform:translateX(1.56px)}",
  );
  trace(move, 2, 23, 29);
  trace(move, 3, 51, 17);
  trace(move, 4, 69, 18);
}
{
  const { move } = family("terminal", "alert bolt check cog plus x", {
    drawing:
      '<path d="M7.21 13.41H4.62Q1.79 13.41 1.79 10.58V5.42Q1.79 2.59 4.62 2.59H11.38Q14.21 2.59 14.21 5.42V7.21"/><path d="M4.39 6.02L6.42 8.05L4.39 10.08"/><path d="M8.48 5.97H11.13"/>',
  });
  move(
    2,
    "16%,58%{transform:translateX(-.52px) scaleX(.67)}32%,73%{transform:translateX(.81px) scaleY(.81)}",
  );
  move(
    3,
    "14%,49%{transform:scaleX(.19);opacity:.19}32%,68%{transform:none;opacity:1}",
    8.48,
    5.97,
  );
}
{
  const { move } = family("thermometer", "alert minus plus", {
    drawing:
      '<path d="M6.37 8.48A2.74 2.74 0 1 1 2.95 8.48V3.43A1.71 1.71 0 0 1 6.37 3.43V8.48Z"/><path d="M4.66 11.13V5.32"/>',
  });
  move(
    2,
    "14%{transform:scaleY(.26)}37%{transform:scaleY(1.05)}55%{transform:scaleY(.63)}72%{transform:scaleY(1.11)}",
    4.66,
    11.13,
  );
}
{
  const { move } = family("thermostat", "check clock cog off", {
    drawing: (_, m) =>
      (m === "off"
        ? '<circle cx="8" cy="8" r="6.11"/>'
        : '<path d="M7.19 14.03A6.13 6.13 0 1 1 14.03 7.19"/>') +
      '<path d="M6.44 7.67V4.74"/><circle cx="6.44" cy="9.13" r="1.46"/>',
  });
  move(
    2,
    "16%{transform:rotate(-23deg)}38%{transform:rotate(53deg)}53%{transform:rotate(38deg)}71%{transform:rotate(-14deg)}",
    6.44,
    9.13,
  );
}
hinged("ticket", "check clock heart plus star x", shifts, (d) => {
  const x = 6.51 + 0.56 * d;
  return [
    "M7.21 12.71H3.49Q1.94 12.71 1.94 11.16V10.02A2.02 2.02 0 0 0 1.94 5.98V4.84Q1.94 3.29 3.49 3.29H12.51Q14.06 3.29 14.06 4.84V5.98Q12.81 6.04 12.21 7.18",
    `M${x} 3.29V5.31M${x} 7.69V8.31M${x} 10.69V12.71`,
  ];
});
for (const mark of ["exclamation", "minus", "plus"]) {
  const { move } = pose("timeline-event-" + mark, 2560, shifts, (d) => {
    const x = 12 + 3.19 * d;
    return [
      `M${x - 2} 20a2 2 0 1 0 4 0a2 2 0 1 0-4 0`,
      `M${x - 2} 20H4`,
      `M${x + 2} 20H20`,
    ];
  });
  move(
    mark === "minus" ? [4, 5] : [4, 5, 6],
    shifts.map(([t, d]) => `${t}%{transform:translateX(${3.19 * d}px)}`).join(""),
    12,
    12,
  );
}
{
  const a = score("timer-off", 2570);
  drawSlash(a, 3, 46, 42);
  a.move(
    1,
    "14%{transform:translateY(1.74px)}28%{transform:none}43%{transform:translateY(.86px)}62%{transform:none}",
  );
  a.ink(
    "M12 12L8.11 8.11",
    "12%,58%{opacity:0;transform:rotate(-21deg)}21%{opacity:1;transform:rotate(17deg)}46%{opacity:1;transform:rotate(321deg)}",
    12,
    12,
    1.91,
  );
}
{
  const { move } = score("toggle-left", 2320);
  move(
    1,
    "13%{transform:translateX(-.89px) scale(.8,1)}32%{transform:translateX(6.72px) scale(1.07,.84)}44%,56%{transform:translateX(6px)}76%{transform:translateX(-.61px) scale(1.13,.84)}89%{transform:translateX(.24px)}",
  );
}
