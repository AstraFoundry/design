import { family } from "./badges.mjs";
import { pose, trace } from "./score.mjs";
import { hinged } from "./pockets.mjs";
import { invoiceLines } from "./inboxes.mjs";

family("invoice", "up");
invoiceLines("invoice-x");
{
  // Shift the waist, holding the top face and its ground contact still.
  const { move } = pose(
    "irregular-polyhedron-plus",
    2670,
    [
      [0, 0],
      [14, 1.23],
      [34, -1.84],
      [51, 1.37],
      [69, -0.81],
      [83, 0.47],
      [100, 0],
    ],
    (y) => [
      `M18 ${12 + y}l1.752 ${-6.13 - y}a1 1 0 0 0 -.592 -1.205l-6.282 -2.503a2.46 2.46 0 0 0 -1.756 0l-6.282 2.503a1 1 0 0 0 -.592 1.204l1.752 ${6.131 + y}l-1.752 ${6.13 - y}a1 1 0 0 0 .592 1.205l6.282 2.503a2.46 2.46 0 0 0 1.756 0l.221 -.088`,
      `M6 ${12 + y}l5.21 1.862a2.34 2.34 0 0 0 1.58 0l5.21 -1.862`,
    ],
    [1, 3],
  );
  trace(move, 5, 26, 17);
  trace(move, 6, 45, 19);
}
{
  const { move, ink } = family("item-tracker", "alert check plus search x", {
    drawing:
      '<path d="M7.21 14.17A4.69 4.69 0 1 1 11.13 7.18"/><circle cx="7.21" cy="3.25" r="1.54"/><path d="M6.96 9.43h.07" stroke-width="2.17"/>',
  });
  move(
    3,
    "14%,47%{transform:scale(.52)}27%,61%{transform:scale(1.26)}75%{transform:none}",
  );
  for (const t of [0, 31])
    ink(
      "M4.52 9.52A2.58 2.58 0 0 1 9.27 8.06",
      `${11 + t}%{opacity:0;transform:scale(.73)}${24 + t}%{opacity:1;transform:scale(.99)}${39 + t}%{opacity:0;transform:scale(1.28)}`,
      7,
      9.46,
      0.81,
    );
}
{
  const { move } = family("jetpack", "bolt", {
    drawing:
      '<path d="M6.77 9.14H2.23V4.18A2.27 2.27 0 0 1 6.77 4.18ZM9.23 7.91V4.18A2.27 2.27 0 0 1 13.77 4.18V7.22M6.77 4.8H9.23M6.77 7.53H9.23"/><path d="M3.14 11.13Q3.14 13.24 4.5 14.16Q5.86 13.24 5.86 11.13"/>',
  });
  move(
    2,
    "11%,38%,62%{transform:scale(.71,.37)}21%,53%,78%{transform:scale(1.09,1.12)}",
    4.5,
    11.13,
  );
}
{
  const { move } = family("joystick", "check plus star", {
    drawing:
      '<path d="M7.26 11.42H3.13A1.41 1.41 0 0 0 3.13 14.24H7.22"/><path d="M6.41 11.42V6.22"/><circle cx="6.41" cy="4.07" r="2.15"/>',
  });
  move(
    [2, 3],
    "13%{transform:rotate(-21deg)}33%{transform:rotate(38deg)}45%{transform:rotate(24deg)}59%{transform:rotate(-19deg)}76%{transform:rotate(11deg)}",
    6.41,
    11.42,
  );
}
{
  const { move, ink } = family("jukebox", "heart star", {
    drawing:
      '<path d="M7.21 14.31H2.16V7.35A5.64 5.64 0 0 1 13.44 7.35M5.06 14.31V10.15H8.1"/><path d="M4.96 7.35A2.84 2.84 0 0 1 10.64 7.35"/>',
  });
  move(
    2,
    "14%,49%{transform:scale(.78)}32%,65%{transform:scale(1.18)}78%{transform:scale(.84)}",
    7.8,
    7.35,
  );
  ink(
    "M7.8 7.35L8.51 6.64",
    "12%,82%{opacity:0;transform:rotate(-72deg)}31%,62%{opacity:1;transform:rotate(19deg)}43%{transform:rotate(-44deg)}",
    7.8,
    7.35,
    0.88,
  );
}
{
  const { move } = family("kanban", "check plus", {
    drawing:
      '<path d="M7.27 13.37H4.1Q1.62 13.37 1.62 10.89V5.11Q1.62 2.63 4.1 2.63H11.9Q14.38 2.63 14.38 5.11V7.25"/><path d="M4.71 5.17V10.52"/><path d="M7.99 5.17V8.02"/><path d="M11.27 5.17V7.21"/>',
  });
  for (let i = 0; i < 3; i++) {
    const k = 7 * i;
    move(
      i + 2,
      `${11 + k}%{transform:scaleY(.25)}${28 + k}%{transform:scaleY(1.06)}${49 + k}%{transform:scaleY(.44)}${68 + k}%{transform:none}`,
      4.71,
      5.17,
    );
  }
}
{
  const { move, ink } = family("key-card", "check lock x", {
    drawing:
      '<path d="M7.27 13.15H3.86Q1.61 13.15 1.61 10.9V5.1Q1.61 2.85 3.86 2.85H12.14Q14.39 2.85 14.39 5.1V7.24"/><path d="M5.76 5.78H10.24"/><path d="M4.27 10.21H7.22"/>',
  });
  move(
    2,
    "15%{transform:scaleX(.47)}31%,54%{transform:scaleX(1.62)}65%{transform:scaleX(.73)}",
  );
  move(3, "28%,61%{transform:scaleX(.36)}47%,76%{transform:none}", 4.27, 10.21);
  ink(
    "M4.11 7.99H9.33",
    "12%,71%{opacity:0;transform:scaleX(.16)}37%,51%{opacity:1;transform:none}",
    4.11,
    7.99,
    0.92,
  );
}

// Project the ring, shaft and teeth on the same axis. The end of
// the shaft always meets the ring at the end of its major axis.
for (const round of [false, true]) {
  const x = round ? 10.31 : 4.39,
    y = round ? 4.39 : 10.31;
  const dir = round ? -1 : 1,
    r = 2.89;
  const steps = [
    [0, 1],
    [12, 0.84],
    [28, 0.01],
    [46, -1],
    [58, -1],
    [74, -0.03],
    [89, 1],
    [100, 1],
  ];
  hinged(
    round ? "key-round" : "key",
    round ? "check plus sync x" : "check lock plus search sync x",
    steps,
    (k) => {
      const floor = round ? 1.99 : 1.06,
        b = floor + (r - floor) * Math.abs(k);
      const shaft = `M${x + (dir * r) / Math.SQRT2} ${y - (dir * r) / Math.SQRT2}L${x + dir * 8.57} ${y - dir * 8.57}`;
      const teeth = [4.79, 6.76]
        .map((t) => {
          const a = x + dir * t,
            c = y - dir * t;
          return `M${a} ${c}l${1.19 * k} ${1.19 * k}`;
        })
        .join("");
      const u = r / Math.SQRT2;
      const ring = `M${x - u} ${y + u}a${r} ${b} -45 1 1 ${2 * u} ${-2 * u}a${r} ${b} -45 1 1 ${-2 * u} ${2 * u}Z`;
      return round
        ? [ring, shaft + teeth, `M${x + 0.54 + 0.42 * k} ${y - 0.54 + 0.42 * k}h.06`]
        : [ring, shaft + teeth];
    },
  );
}
{
  const { move } = family("keyboard", "cog lock plus", {
    drawing:
      '<path d="M7.23 12.41H3.64Q1.52 12.41 1.52 10.29V5.71Q1.52 3.59 3.64 3.59H12.36Q14.48 3.59 14.48 5.71V7.23"/><path d="M4.03 6.55h.11M6.65 6.55h.11M9.27 6.55h.11M11.89 6.55h.11" stroke-width="1.67"/><path d="M4.01 9.71H7.17"/>',
    separateStrokes: true,
  });
  for (const [i, k] of [0, 18, 9, 27].entries())
    move(
      i + 2,
      `${12 + k}%,${47 + k}%{transform:translateY(.84px) scale(.58)}${21 + k}%,${56 + k}%{transform:none}`,
    );
  move(6, "38%,79%{transform:translateY(.82px) scaleX(.83)}46%,88%{transform:none}");
}
{
  const { carry, move } = family("lamp-ceiling", "clock cog off plus", {
    drawing: (_, mark) =>
      `<path d="M7.31 1.63V3.09M2.16 7.09A5.15 4 0 0 1 12.46 7.09Z"/><path d="M5.58 7.09A1.73 1.73 0 0 0 9.04 7.09"/><path d="M3.46 10.06L2.61 11.08M6.03 11.92L5.74 13.16${mark === "off" ? "M11.32 11.26L12.24 12.27" : ""}"/>`,
  });
  carry(
    "14%{transform:rotate(4deg)}34%{transform:rotate(-12deg)}53%{transform:rotate(3deg)}71%{transform:rotate(-4deg)}85%{transform:rotate(2deg)}",
    7.31,
    1.63,
  );
  move(
    3,
    "14%,44%{transform:scale(.69);opacity:0}31%,58%{transform:none;opacity:1}74%{transform:scale(.81)}",
    7.31,
    7.09,
  );
}
{
  const { move, ink } = family("lamp", "cog off plus", {
    drawing: (_, mark) =>
      `<path d="M5.29 7.22V13.87M2.51 13.87H${mark === "off" ? 8.07 : 7.29}"/><path d="M1.74 7.22L3.54 1.94H9.44L11.24 7.22Z"/>`,
  });
  move(
    2,
    "15%{transform:rotate(-7deg)}36%{transform:rotate(8deg)}53%{transform:rotate(-5deg)}71%{transform:rotate(3deg)}",
    5.29,
    7.22,
  );
  ink(
    "M2.94 9.03L2.07 11.02",
    "12%,45%,79%{transform:scale(.63);opacity:0}27%,62%{transform:none;opacity:1}",
    2.94,
    9.03,
    1.09,
  );
}
hinged(
  "landmark",
  "check cog lock",
  [
    [0, 6.15],
    [14, 5.32],
    [35, 7.31],
    [49, 7.22],
    [65, 5.44],
    [81, 6.66],
    [100, 6.15],
  ],
  (y) => [
    `M1.63 ${y}L6.07 ${y - 3.47}Q6.94 ${y - 4.17} 7.81 ${y - 3.47}L12.25 ${y}Z`,
    `M3.24 ${y}V13.87M6.41 ${y}V13.87M1.64 13.87H7.24`,
  ],
);
