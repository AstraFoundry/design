import { family } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { score, trace } from "./score.mjs";
import { globeFrame, meridian } from "../lib/globe.mjs";
import { kit, toD } from "../lib/kit.mjs";

{
  // Move the player across the screen on each D-pad press.
  const { move } = family("game-console", "check down plus star", {
    drawing:
      '<path d="M7.25 14.35H5.08Q2.49 14.35 2.49 11.76V4.24Q2.49 1.65 5.08 1.65H10.92Q13.51 1.65 13.51 4.24V7.24"/><rect x="4.82" y="3.85" width="6.36" height="3.23" rx=".73"/><path d="M4.55 10.72H7.19M5.87 9.4V12.04"/><path d="M7.96 5.48h.08"/>',
  });
  move(
    3,
    "13%,48%{transform:translateX(.27px) scale(.63)}24%,58%{transform:none}32%,69%{transform:translateX(-.27px) scale(.63)}41%,79%{transform:none}",
  );
  move(
    4,
    "17%,25%{transform:translateX(1.43px)}37%,43%{transform:none}53%,61%{transform:translateX(-1.43px)}74%{transform:none}",
  );
}
{
  const { move } = family("gamepad", "check heart plus star", {
    drawing:
      '<path d="M7.33 10.72Q6.38 10.72 5.61 12.06C4.02 14.77 1.51 13.51 1.51 11.36V6.47Q1.51 2.97 5.01 2.97H10.99Q14.49 2.97 14.49 6.47V7.28"/><path d="M3.72 6.87H6.82M5.27 5.32V8.42"/><path d="M9.34 7.15h.13"/><path d="M11.66 5.74h.13"/>',
  });
  move(
    2,
    "14%{transform:translateY(-.47px) scale(.68)}31%{transform:translateX(.51px) scale(.91)}48%{transform:translateY(.53px) scale(.69)}64%{transform:translateX(-.45px) scale(.86)}78%{transform:none}",
  );
  for (const [i, d] of [
    [3, 0],
    [4, 13],
  ])
    move(
      i,
      `${13 + d}%,${48 + d}%{transform:scale(1.51)}${21 + d}%,${57 + d}%{transform:scale(.42)}${32 + d}%,${68 + d}%{transform:none}`,
    );
}
{
  const { move } = family("garage", "check lock plus", {
    drawing:
      '<path d="M7.24 13.87H2.04V6.05L7.12 1.98Q8 1.29 8.88 1.98L13.96 6.05V7.19M4.64 13.87V6.03H10.71V7.23"/><path d="M4.64 8.59H8.09"/><path d="M4.64 11.27H7.24"/>',
  });
  move(
    2,
    "15%{transform:translateY(.35px)}33%,49%{transform:translateY(-2.56px);opacity:0}70%{transform:translateY(.32px);opacity:1}81%{transform:none}",
  );
  move(
    3,
    "15%{transform:translateY(.35px)}33%{transform:translateY(-3.19px)}42%,49%{transform:translateY(-5.24px);opacity:0}70%{transform:translateY(.32px);opacity:1}81%{transform:none}",
  );
}
{
  const { move } = score("gas-station-pin", 2510);
  move(
    6,
    "13%{transform:translateY(-3.18px)}31%{transform:translateY(1.69px)}48%{transform:translateY(-.54px)}72%{transform:translateY(-2.26px)}",
  );
  move(
    [7, 8],
    "14%{transform:translateY(-2.51px) scale(.69)}31%{transform:scale(1.04,.81)}44%{transform:translateY(-1.58px) scale(.84)}59%{transform:scale(1.03,.88)}74%{transform:translateY(-.47px)}",
    19,
    22,
  );
}
{
  const { move } = family("gauge", "check cog down plus up", {
    drawing:
      '<path d="M3.85 13.23A6.29 6.29 0 1 1 13.93 7.28"/><path d="M7.25 8.16L4.43 5.49"/><circle cx="7.25" cy="8.16" r=".43"/>',
  });
  move(
    2,
    "12%{transform:rotate(-31deg)}34%{transform:rotate(102deg)}42%{transform:rotate(88deg)}55%{transform:rotate(107deg)}72%{transform:rotate(-15deg)}84%{transform:rotate(6deg)}",
    7.25,
    8.16,
  );
}
hinged(
  "gem",
  "check plus sparkle star",
  [
    [0, 6.95],
    [15, 6.19],
    [36, 8.09],
    [52, 6.52],
    [68, 7.61],
    [100, 6.95],
  ],
  (x) => [
    "M7.04 13.85L1.58 6.65L4.53 2.57H11.47L14.52 6.65H1.58",
    `M${x} 2.57L${x - 1.53} 6.65L7.04 13.85M${x + 1.72} 2.57L${x + 3.12} 6.65`,
  ],
);
{
  const { move } = family("gift-bag", "check heart plus star", {
    drawing:
      '<path d="M7.24 14.23H3.78Q1.7 14.23 1.7 12.15V8.21Q1.7 6.13 3.78 6.13H12.22Q14.3 6.13 14.3 7.29"/><path d="M5.18 6.13V4.47A2.82 2.82 0 0 1 10.82 4.47V6.13"/><path d="M3.74 10.17Q3.74 8.06 5.6 10.17Q7.46 8.06 7.46 10.17M5.6 10.17V12.37"/>',
  });
  move(
    2,
    "14%{transform:scaleY(.44)}34%{transform:scaleY(1.09)}49%{transform:scaleY(.63)}68%{transform:none}",
    8,
    6.13,
  );
  move(
    3,
    "17%{transform:scale(.64) rotate(-19deg)}37%{transform:rotate(11deg)}54%{transform:scale(.71) rotate(-16deg)}74%{transform:rotate(8deg)}",
    5.6,
    10.17,
  );
}
hinged(
  "gift-card",
  "check clock heart plus",
  [
    [0, 5.42, 7.32],
    [14, 4.47, 6.18],
    [33, 7.1, 5.73],
    [51, 6.81, 7.27],
    [69, 4.15, 6.68],
    [100, 5.42, 7.32],
  ],
  (x, y) => [
    "M7.31 12.68H3.96Q1.55 12.68 1.55 10.27V5.73Q1.55 3.32 3.96 3.32H12.04Q14.45 3.32 14.45 5.73V7.32",
    `M${x} 3.32V12.68M1.55 ${y}H14.45`,
  ],
);
{
  const { move, ink } = family("gift", "check clock heart plus sparkle star", {
    drawing:
      '<path d="M7.21 14.12H4.7Q2.74 14.12 2.74 12.16V8.13H10.51M5.93 8.13V14.12"/><rect x="1.59" y="4.51" width="12.82" height="3.02" rx="1.31"/><path d="M3.79 4.51C2.36 .38 7.51 .81 8 4.51C8.49 .81 13.64 .38 12.21 4.51"/>',
  });
  move(
    [2, 3],
    "14%{transform:translateY(.65px) scaleY(.83)}32%,43%{transform:translateY(-2.78px) scaleY(.61)}61%{transform:translateY(.57px) scaleY(.89)}76%{transform:translateY(-.71px) scaleY(.87)}",
    8,
    7.53,
  );
  for (const x of [4, 7, 10])
    ink(`M${x} 6.35v.16`, "29%,47%{opacity:0}34%,42%{opacity:1}", x, 6.35, 0.85);
}

for (const op of ["minus", "plus"]) {
  const { move } = score("git-branch-" + op, 2590, { separateStrokes: true });
  trace(move, 1, 17, 21);
  trace(move, 2, 36, 29);
  trace(move, 4, 57, 20);
  if (op === "plus") trace(move, 5, 78, 16);
}
for (const [name, i] of [
  ["git-merge-ai", 5],
  ["git-pull-request-closed-ai", 7],
  ["git-pull-request-draft-ai", 6],
  ["git-pull-request-locked-ai", 6],
]) {
  const { move } = score(name, 2640);
  trace(move, 3, 16, 18);
  if (name === "git-merge-ai") trace(move, 4, 24, 24, true);
  else if (name === "git-pull-request-closed-ai") trace(move, 4, 36, 17);
  else if (name === "git-pull-request-locked-ai") {
    trace(move, 4, 24, 21, true);
    move(
      5,
      "14%,30%{opacity:0;transform:translateX(4px) scale(.54)}45%{opacity:1;transform:none}",
      11,
      6,
    );
  } else {
    move(4, "16%,39%{transform:scale(.42)}26%,50%{transform:scale(1.24)}");
    move(5, "24%,47%{transform:scale(.42)}34%,57%{transform:scale(1.24)}");
  }
  trace(move, i, 28, 22);
  trace(move, i + 1, 51, 12);
  trace(move, i + 2, 64, 15);
}
{
  // Two passes of the same projected pair used by the core icon.
  // Trade the strokes at the start of the second pass, without a snap.
  const { move } = family("globe", "alert", {
    drawing: (body) => `<g transform="translate(-.23 -.23)">${body}</g>`,
  });
  const k = kit({});
  for (const index of [0, 1]) {
    move(
      3 + index,
      Array.from({ length: 41 }, (_, i) => {
        const lap = i > 20 ? 1 : 0;
        const { dx, opacity } = globeFrame(i / 20 - lap)[(index + lap) % 2];
        return `${i * 2.5}%{d:path("${toD(meridian(k, dx).shape)}");opacity:${opacity.toFixed(3)};animation-timing-function:linear}`;
      }).join(""),
    );
  }
}
