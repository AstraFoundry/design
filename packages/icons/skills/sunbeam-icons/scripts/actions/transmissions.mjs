import { family } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { score, trace, drawSlash } from "./score.mjs";
family("utensils", "clock heart plus star");

// The hose follows the nozzle along the floor. The other end stays
// attached to the canister for the entire sweep.
const sweep = [
  [0, 0],
  [13, -0.55],
  [32, 1.92],
  [51, -0.81],
  [68, 1.21],
  [81, 0.41],
  [100, 0],
];
hinged("vacuum", "check clock cog", sweep, (k) => {
  const x = 11.04 + k;
  return [
    "M4.54 8.33A2.83 2.83 0 1 1 4.54 13.99A2.83 2.83 0 1 1 4.54 8.33ZM4.54 11.16h.05",
    `M4.54 8.33V5.93C4.54 1.04 ${x} 1.04 ${x} 5.93V7.12M${x - 1.19} 7.12h2.38`,
  ];
});
{
  const { move } = family("vault", "check lock x", {
    drawing:
      '<path d="M7.25 12.74H4.05Q1.92 12.74 1.92 10.61V4.11Q1.92 1.98 4.05 1.98H11.95Q14.08 1.98 14.08 4.11V7.23M4.16 12.74V14.44"/><circle cx="6.18" cy="7.34" r="2.74"/><path d="M6.18 4.6V5.91"/>',
  });
  move(
    3,
    "12%{transform:rotate(-47deg)}33%{transform:rotate(157deg)}46%{transform:rotate(84deg)}68%{transform:rotate(386deg)}100%{transform:rotate(360deg)}",
    6.18,
    7.34,
  );
}
{
  const { move } = family("vhs-tape", "check heart plus x", {
    drawing:
      '<path d="M7.19 11.91H3.22Q1.69 11.91 1.69 10.38V4.15Q1.69 2.62 3.22 2.62H12.78Q14.31 2.62 14.31 4.15V7.24M4.1 2.62L5 4.04H7.07L7.97 2.62"/><circle cx="5" cy="8.31" r="1.47"/><circle cx="11.27" cy="6.11" r=".89"/>',
  });
  move(
    2,
    "15%{transform:scale(1.1)}43%,53%{transform:scale(.49)}76%{transform:scale(1.05)}",
  );
  move(
    3,
    "15%{transform:scale(.79)}43%,53%{transform:translate(-.56px,-.29px) scale(1.26)}76%{transform:scale(.91)}",
  );
}
const focus =
  "13%{transform:scale(.71,.88)}34%{transform:scale(1.07,.67)}49%{transform:scale(.64,.92)}68%{transform:scale(1,.69)}";
for (const call of [true, false]) {
  const { move } = family(
    call ? "video-call" : "video",
    call ? "clock lock off plus x" : "check lock plus sparkle x",
    {
      drawing: (_, mark) =>
        '<path d="M7.31 11.61H4.26Q1.81 11.61 1.81 9.16V6.22Q1.81 3.77 4.26 3.77H6.08Q8.53 3.77 8.53 6.22V7.61' +
        (mark === "off" ? "V9.16Q8.53 11.61 6.08 11.61H4.26" : "") +
        '"/><path d="M10.92 5.26L14.03 3.81V7.29L10.92 6.62Z"/>' +
        (call
          ? '<circle cx="4.54" cy="7.46" r=".93" fill="currentColor" stroke="none"/>'
          : ""),
    },
  );
  move(2, focus, 10.92, 5.88);
  if (call)
    move(
      3,
      "12%,42%,73%{transform:scale(.49)}24%,55%{transform:translateX(.74px) scale(1.14)}",
    );
}
{
  const { move } = score("video-minus", 2490);
  move(1, focus, 15, 12);
  trace(move, 3, 23, 34);
}
{
  const a = score("video-off", 2530);
  a.move(1, focus, 17, 12);
  a.move(3, "12%,49%{transform:scale(.64)}27%{transform:translate(.98px,1.27px)}");
  drawSlash(a, 4, 38, 42);
}
{
  const { move } = score("virus-search", 2810);
  const roots = [
    [12, 7],
    [15.536, 8.464],
    [17, 12],
    [12, 17],
    [8.465, 15.536],
    [7, 12],
    [8.464, 8.464],
  ];
  roots.forEach(([x, y], i) =>
    move(
      [2 + 2 * i, 3 + 2 * i],
      `${9 + 5 * i}%,${39 + 5 * i}%{transform:scale(.62)}${21 + 5 * i}%,${53 + 5 * i}%{transform:none}`,
      x,
      y,
    ),
  );
  move(
    [16, 17],
    "14%{transform:translate(-.48px,1px) rotate(21deg) scale(.76)}32%{transform:translate(1.19px,-.63px) rotate(-24deg) scale(.79)}49%{transform:translate(.61px,.42px) rotate(17deg) scale(.88)}68%{transform:translate(-.47px,-.48px) rotate(-16deg) scale(.77)}82%{transform:translate(.38px,.37px) scale(.87)}",
    17.5,
    17.5,
  );
}
hinged("voicemail", "alert check", sweep, (k) => {
  const r = 2.26 - 0.32 * k,
    s = 2.26 + 0.32 * k;
  const reel = (x, r) =>
    `M${x} 7.21a${r} ${r} 0 1 1 0 -${2 * r}a${r} ${r} 0 1 1 0 ${2 * r}Z`;
  return [reel(4.27, r), reel(11.73, s), "M4.27 7.21H11.73"];
});
const pulse = "11%,43%,73%{transform:scale(.79,.87)}23%,56%{transform:scale(1.05,1.16)}";
for (const mark of ["minus", "plus", "x"]) {
  const { move } = score("volume-" + mark, 2420);
  move(mark === "x" ? 1 : 3, pulse, 6, 12);
  if (mark === "x") continue;
  move(
    1,
    "13%,44%{transform:scale(.66)}29%,63%{transform:translateX(1.32px) scale(1.4)}",
  );
  if (mark === "minus") trace(move, 2, 26, 31, true);
  else
    move(
      2,
      "17%{transform:scaleY(.51)}36%{transform:scale(1,.82)}53%{transform:scaleX(.5)}72%{transform:scale(1.08)}",
    );
}
{
  const { move } = family("volume", "off");
  move(4, pulse, 6, 12);
  for (let i = 1; i <= 3; i++)
    move(
      i,
      `${7 + 6 * i}%,${41 + 6 * i}%{transform:scaleY(.34);opacity:.18}${20 + 6 * i}%,${56 + 6 * i}%{transform:none;opacity:1}`,
    );
}
{
  const { move } = family("vote", "check clock lock", {
    drawing:
      '<path d="M7.24 13.81H2.14V6.21Q2.14 2.14 6.21 2.14H9.79Q13.86 2.14 13.86 6.21V7.27M1.51 13.81H7.24"/><path d="M4.42 7.79L6.28 9.65L10.09 5.59"/>',
  });
  trace(move, 2, 16, 38);
}
{
  const { move } = family("vr-headset", "check cog plus sparkle", {
    drawing:
      '<path d="M7.35 9.34Q6.33 9.34 5.72 10.36Q5.04 11.51 3.82 11.51Q1.69 11.51 1.69 9.38V6.37Q1.69 4.11 3.95 4.11H12.05Q14.31 4.11 14.31 6.37V7.2"/><path d="M4.73 6.59V7.58"/><path d="M10.72 6.59V7.24"/>',
  });
  move(
    [2, 3],
    "15%{transform:translateX(-.96px)}31%{transform:scaleY(.22)}49%{transform:translateX(1.24px)}66%{transform:translateX(.71px) scaleY(.24)}81%{transform:translateX(-.39px)}",
  );
}
{
  const { move, ink } = family("walkie-talkie", "check off", {
    drawing: (_, mark) =>
      '<path d="M7.32 14.17H5.81Q3.32 14.17 3.32 11.68V7.88Q3.32 5.39 5.81 5.39H10.17Q12.66 5.39 12.66 7.26' +
      (mark === "off" ? "V11.68Q12.66 14.17 10.17 14.17H7.32" : "") +
      '"/><path d="M5.47 5.39V1.86"/><path d="M5.49 8.21H8.32M5.49 10.61H7.21"/>',
  });
  move(
    2,
    "14%{transform:scaleY(.45)}31%{transform:none}51%{transform:scaleY(.78)}",
    5.47,
    5.39,
  );
  ink(
    "M8.12 2.82H10.21",
    "14%,47%,81%{opacity:0;transform:scaleX(.39)}29%,66%{opacity:1;transform:translateX(1.23px) scaleX(1.64)}",
  );
}
