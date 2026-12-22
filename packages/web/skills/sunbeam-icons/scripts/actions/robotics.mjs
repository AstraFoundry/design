import { family } from "./badges.mjs";
import { score, trace } from "./score.mjs";
import { hinged } from "./pockets.mjs";
import { destination } from "./destinations.mjs";

family("remote", "plus");
{
  const { move } = score("report-search", 2510);
  trace(move, 4, 17, 22);
  trace(move, 5, 43, 19);
  move(
    [6, 7],
    "14%{transform:translate(-.63px,-1.63px) rotate(-24deg) scale(.71)}33%{transform:translate(1.81px,-.72px) rotate(19deg) scale(.81)}49%{transform:translate(-.34px,-1.13px) rotate(-9deg) scale(.71)}69%{transform:translate(1.04px,-.68px) rotate(29deg) scale(.84)}",
    16.5,
    17.5,
  );
}
{
  const { move, ink } = family("retro-computer", "alert check heart plus x", {
    drawing:
      '<path d="M7.21 11.42H4.17Q2.32 11.42 2.32 9.57V3.52Q2.32 1.67 4.17 1.67H11.83Q13.68 1.67 13.68 3.52V7.18"/><path d="M1.68 14.12H7.19"/><rect x="4.74" y="4.11" width="6.52" height="3.13" rx=".77"/>',
  });
  move(
    3,
    "11%{transform:scale(.51,.17)}25%{transform:scale(1,.4)}41%,71%{transform:none}82%{transform:scaleY(.48)}",
  );
  ink(
    "M6.34 5.71h3.32",
    "32%,69%{opacity:0;transform:scaleX(.12)}47%,58%{opacity:1;transform:none}",
    6.34,
    5.71,
    1.02,
  );
}
hinged(
  "rice-bowl",
  "clock heart",
  [
    [0, 0, 0],
    [15, 1.28, 0.52],
    [36, -0.64, -0.14],
    [49, 0.36, 0.12],
    [67, -0.31, 1.51],
    [81, 0.27, 0.37],
    [100, 0, 0],
  ],
  (a, b) => [
    "M7.19 12.41Q2.26 12.41 1.63 7.03H14.23M4.24 11.77V14.35H7.15",
    `M2.79 7.03Q2.79 ${2.44 + a} 6.28 ${2.44 + a}Q7.55 ${1.24 + b} 9.07 ${2.41 + b}Q12.99 ${2.41 + b} 12.99 7.03`,
  ],
);
{
  const { move } = family("ring", "heart star", {
    drawing:
      '<path d="M7.17 14.29C.92 14.29 .97 5.66 6.82 5.66Q10.03 5.66 10.93 7.29"/><path d="M6.82 5.66L3.99 3.72L5.31 1.68H8.33L9.65 3.72Z"/>',
  });
  move(
    2,
    "11%{transform:scale(.73,.87)}29%{transform:skewX(-16deg) scale(.97)}41%{transform:scale(.24,.94)}58%{transform:skewX(13deg) scale(.92)}79%{transform:scale(.48,1.04)}",
    6.82,
    5.66,
  );
}
{
  const { move } = family("ring-light", "bolt check off x", {
    drawing: (_, mark) =>
      `<path d="M6.72 10.99V13.09L4.32 14.33M6.72 13.09L${mark === "off" ? "9.12 14.33" : "7.29 13.51"}"/><path d="M6.72 10.99A4.44 4.44 0 1 1 11.16 6.55${mark === "off" ? "A4.44 4.44 0 0 1 6.72 10.99" : ""}"/><rect x="5.48" y="5.03" width="2.48" height="3.04" rx=".88"/><path d="M2.68 2.51l-.63-.63M10.76 2.51l.63-.63M2.68 10.59l-.63.63"/>`,
  });
  move(
    3,
    "14%{transform:scale(.71)}34%{transform:rotate(90deg)}57%{transform:rotate(90deg) scale(.79)}78%{transform:rotate(-9deg)}",
    6.72,
    6.55,
  );
  move(
    4,
    "15%,52%{opacity:.12;transform:scale(.88)}34%,71%{opacity:1;transform:scale(1.06)}",
    6.72,
    6.55,
  );
}
{
  const { move } = score("robot-ai", 2590);
  move(
    2,
    "14%{transform:rotate(-39deg)}34%{transform:rotate(38deg)}53%{transform:rotate(-23deg)}",
    12,
    4,
  );
  move(
    4,
    "13%{transform:rotate(-8deg)}31%,61%{transform:rotate(44deg)}47%{transform:rotate(-22deg)}",
    9,
    14,
  );
  move(
    [6, 7],
    "14%{transform:translateX(-.91px)}21%{transform:scaleY(.17)}37%{transform:translateX(1px)}54%{transform:translate(.36px,.48px) scaleY(.26)}72%{transform:translate(-.43px,.24px)}",
    12,
    8,
  );
  trace(move, 8, 23, 24);
  trace(move, 9, 49, 13);
  trace(move, 10, 65, 15);
}
// The jaws meet at the wrist. The inner boom and its support
// terminate at the circular elbow rather than crossing its center.
hinged(
  "robot-arm",
  "check cog sparkle",
  [
    [0, 4.24, 5.22, 10.11, 4.57, 1.49],
    [14, 3.62, 4.83, 9.48, 3.87, 0.46],
    [33, 5.11, 4.11, 11.21, 5.09, 1.46],
    [48, 5.19, 4.56, 11.33, 5.41, 0.48],
    [69, 3.63, 5.41, 9.27, 3.94, 0.48],
    [84, 4.04, 5.24, 9.93, 4.16, 1.21],
    [100, 4.24, 5.22, 10.11, 4.57, 1.49],
  ],
  (x, y, u, v, a) => {
    const r = 1.56;
    const rim = (j, k) => {
      const s = r / Math.hypot(j - x, k - y);
      return `${x + (j - x) * s} ${y + (k - y) * s}`;
    };
    return [
      `M1.68 14.28H7.12M2.72 14.28L${rim(2.72, 14.28)}M6.97 14.28L${rim(6.97, 14.28)}`,
      `M${x - r} ${y}a1.56 1.56 0 1 0 3.12 0a1.56 1.56 0 1 0 -3.12 0Z`,
      `M${rim(u, v)}L${u} ${v}`,
      `M${u + 2.87} ${v - a}L${u + 1.34} ${v - 1.82}L${u} ${v}L${u + 1.34} ${v + 1.82}L${u + 2.87} ${v + a}`,
    ];
  },
);
{
  const { move, ink } = family("robot-vacuum", "bolt check clock x", {
    drawing:
      '<circle cx="6.01" cy="6.04" r="3.68"/><circle cx="6.01" cy="4.91" r="1.06"/><path d="M6.01 7.94h.06"/>',
  });
  move(
    [1, 2, 3],
    "14%{transform:translate(-1.07px,1.54px) rotate(-46deg) scale(.84)}34%{transform:translate(-1.75px,3.31px) rotate(-119deg) scale(.73)}48%{transform:translate(-1.62px,.91px) rotate(-229deg) scale(.79)}71%{transform:translate(1.84px,-.94px) rotate(-321deg) scale(.79)}89%,100%{transform:rotate(-360deg)}",
    6.01,
    6.04,
  );
  ink(
    "M1.99 13.84H6.71",
    "32%,78%{opacity:0;transform:scaleX(.12)}45%,57%{opacity:1;transform:none}",
    2,
    13.84,
  );
}
{
  const { move } = family("rocket", "check clock", {
    drawing: (body) =>
      '<g transform="translate(.64 .64) scale(.63)">' +
      body.replace('stroke-width="2"', 'stroke-width="2.95"') +
      "</g>",
  });
  move(
    [2, 3],
    "13%{transform:translate(-1.29px,1.29px) scale(.91)}39%{transform:translate(5.01px,-1.14px) rotate(7deg) scale(.83)}54%{transform:translate(4.31px,-.49px) scale(.81)}73%{transform:translate(1.53px,-.71px) rotate(-9deg) scale(.91)}",
    12,
    12,
  );
  move(
    1,
    "15%{transform:scale(.51)}36%{transform:translate(2.37px,.87px) scale(2.13)}49%{transform:translate(2.12px,1.33px) scale(.86)}71%{transform:translate(-.26px,1.11px) scale(1.43)}",
  );
}
{
  const { move } = family("rotary-phone", "clock x", {
    drawing:
      '<path d="M1.63 5.01Q1.63 1.76 7.94 1.76Q14.25 1.76 14.25 5.01L11.13 5.62L9.84 4.17H6.04L4.75 5.62Z"/><path d="M7.18 14.17H3.14Q.94 14.17 2.31 11.81L4.75 7.64H9.33"/><circle cx="6" cy="10.87" r="1.36"/><path d="M6 9.51v.73"/>',
  });
  move(
    1,
    "12%,39%{transform:rotate(-6deg) scale(.89)}24%,53%{transform:rotate(6deg) scale(.88)}68%{transform:none}",
    7.94,
    4,
  );
  move(
    4,
    "22%{transform:rotate(-16deg)}48%{transform:rotate(224deg)}60%{transform:rotate(217deg)}81%{transform:rotate(-9deg)}",
    6,
    10.87,
  );
}
{
  const { move } = score("rotate-key", 2610);
  move(
    [1, 2],
    "14%{transform:rotate(-16deg) scale(.89)}43%{transform:rotate(158deg) scale(.74)}57%{transform:rotate(139deg) scale(.79)}85%{transform:rotate(371deg) scale(.92)}100%{transform:rotate(360deg)}",
    9.64,
    9.9,
  );
  destination(move, "key", 3);
}

{
  const { move } = family("route", "check clock plus search star x", {
    drawing:
      '<circle cx="3.76" cy="4.23" r="1.92"/><circle cx="5.58" cy="12.4" r="1.51"/><path d="M5.68 4.23H11.93C14.71 4.23 14.71 7.32 11.93 7.32H4.39C1.03 7.32 1.03 12.4 4.07 12.4"/>',
  });
  move(1, "14%{transform:scale(.82)}27%{transform:none}", 5.68, 4.23);
  move(
    3,
    "0%,100%{stroke-dasharray:1 1;stroke-dashoffset:0}16%{stroke-dasharray:1 1;stroke-dashoffset:.68}38%{stroke-dasharray:1 1;stroke-dashoffset:.31}52%{stroke-dasharray:1 1;stroke-dashoffset:.26}73%{stroke-dasharray:1 1;stroke-dashoffset:0}",
  );
  move(2, "16%,56%{transform:scale(.68)}75%{transform:scale(1.01)}", 4.07, 12.4);
}
{
  const { move } = family("router", "alert check cog lock off sync x", {
    drawing: (_, mark) =>
      `<path d="M7.21 14.01H4.09Q1.72 14.01 1.72 11.64Q1.72 9.27 4.09 9.27H7.96${mark === "off" ? "H11.91Q14.28 9.27 14.28 11.64Q14.28 14.01 11.91 14.01H7.21" : ""}"/><path d="M4.17 11.64h.09"/><path d="M6.67 11.64h.09"/><path d="M5.69 6.63Q8 4.79 10.31 6.63"/><path d="M3.38 3.98Q8 .22 12.62 3.98"/>`,
  });
  for (let i = 0; i < 2; i++) {
    move(
      2 + i,
      `${9 + 9 * i}%,${45 + 9 * i}%{transform:scale(.31);opacity:.21}${25 + 9 * i}%,${62 + 9 * i}%{transform:scale(1.34);opacity:1}`,
    );
    move(
      4 + i,
      `${18 + 8 * i}%,${55 + 8 * i}%{transform:scale(.51) translateY(.53px);opacity:.34}${37 + 8 * i}%,${72 + 8 * i}%{transform:none;opacity:1}`,
    );
  }
}
{
  const { move } = family("rss", "check", {
    drawing: (_, mark) =>
      mark === "off"
        ? '<path d="M2.24 13.71h.11" stroke-width="2.12"/><path d="M2.24 7.81A5.9 5.9 0 0 1 8.14 13.71"/><path d="M2.24 1.91A11.8 11.8 0 0 1 14.04 13.71"/>'
        : '<path d="M2.53 13.42h.11" stroke-width="2.12"/><path d="M2.11 8.31A5.05 5.05 0 0 1 7.16 13.36"/><path d="M2.11 2.03A11.33 11.33 0 0 1 11.74 7.21"/>',
  });
  move(1, "13%,48%{transform:scale(.49)}28%,66%{transform:none}");
  for (let i = 0; i < 2; i++)
    move(
      i + 2,
      `${16 + 8 * i}%,${51 + 8 * i}%{opacity:.62;transform:scale(.84)}${32 + 8 * i}%,${66 + 8 * i}%{opacity:1;transform:none}`,
      2.11,
      8.05,
    );
}
