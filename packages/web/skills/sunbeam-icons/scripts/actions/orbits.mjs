import { family } from "./badges.mjs";
import { score, trace, drawSlash } from "./score.mjs";
import { destinations, destination } from "./destinations.mjs";
import { spinWorld } from "./latitudes.mjs";

{
  const { move } = family("window-frame", "lock", {
    drawing:
      '<path d="M3.06 13.92V4.23Q3.06 2.03 5.26 2.03H10.74Q12.94 2.03 12.94 4.23V7.26M1.71 13.92H7.22"/><path d="M3.06 7.23H7.05"/><path d="M7.05 2.03V13.92M7.05 7.23H12.94"/>',
  });
  move(
    2,
    "12%{transform:translateY(-.63px)}33%,44%{transform:translateY(3.52px)}62%{transform:translateY(-1.38px)}77%{transform:translateY(-.76px)}",
    3.06,
    7.23,
  );
}
{
  const { move } = family("wine", "heart plus star", {
    drawing:
      '<path d="M2.66 2H11.76V6.03Q11.76 7.86 7.21 7.86Q2.66 7.86 2.66 6.03ZM7.21 7.86V14.12H4.14"/><path d="M2.66 4.65H11.76"/>',
  });
  const a = score("wine-off", 2640);
  for (const [animate, i, x, y] of [
    [move, 2, 7.21, 4.65],
    [a.move, 1, 12, 6],
  ]) {
    animate(
      i,
      "14%{transform:skewY(-14deg)}32%{transform:skewY(16deg)}48%{transform:skewY(-11deg)}63%{transform:skewY(8deg)}79%{transform:skewY(-4deg)}",
      x,
      y,
    );
  }
  drawSlash(a, 4, 45, 38);
}
{
  const { move, ink } = family("wireless-charger", "alert check x", {
    drawing:
      '<path d="M8.07 1.74L4.09 6.42H6.72L6.17 9.36L10.62 4.36H7.55Z"/><path d="M7.23 14.32H3.07A1.38 1.38 0 0 1 3.07 11.56H7.21"/>',
  });
  move(
    1,
    "12%{transform:translateY(.79px) scale(.71)}27%{transform:translateY(-.28px)}46%{transform:translateY(.87px) scale(.73)}64%{transform:translateY(-.16px)}",
  );
  ink(
    "M11.32 2.02L12.12 1.42M12.41 4.27H13.79M11.76 6.64L12.63 7.31",
    "12%,43%,78%{opacity:0;transform:scale(.48)}26%,63%{opacity:1;transform:none}",
    10,
    4.36,
    1.05,
  );
}
{
  const { move } = family("workflow", "bolt check clock plus sync x", {
    drawing:
      '<rect x="2.16" y="2.19" width="4.64" height="4.64" rx="1.4"/><path d="M4.48 6.83V10.47Q4.48 12 6.01 12H7.24"/>',
  });
  move(
    1,
    "12%{transform:scale(.71,.87)}27%{transform:scale(1,.68)}44%{transform:none}58%{transform:scale(.76,1)}76%{transform:none}",
    4.48,
    6.83,
  );
  trace(move, 2, 18, 26);
}
// All variants share the same projected longitudes behind a stationary
// aperture. The corner sign sits entirely outside that aperture.
for (const mark of ["ai", ...destinations()]) {
  const { move } = score("world-" + mark, 2930);
  spinWorld(move);
  if (mark === "ai") {
    trace(move, 8, 17, 27);
    trace(move, 9, 44, 15);
    trace(move, 10, 59, 24);
  } else destination(move, mark, 8);
}
{
  const { move } = family("wristwatch", "alert check x", {
    drawing:
      '<path d="M7.21 12.07A4.52 4.52 0 1 1 11.72 7.24M4.86 3.69V1.66H9.56V3.69M4.86 11.41V14.36H7.21"/><path d="M6.76 7.14V5.12"/><path d="M6.76 7.14L8.07 7.87"/>',
  });
  const turn = [
    [0, 0],
    [12, -24],
    [42, 360],
    [53, 348],
    [81, -12],
    [100, 0],
  ];
  for (const [hand, ratio] of [
    [2, 1],
    [3, 12],
  ])
    move(
      hand,
      turn.map(([t, deg]) => `${t}%{transform:rotate(${deg / ratio}deg)}`).join(""),
      6.76,
      7.14,
    );
}
{
  const { move } = family("yarn-ball", "heart", {
    drawing:
      '<g transform="translate(-.09 -.09)"><circle cx="5.89" cy="5.89" r="4.02"/><path d="M3.05 3.05L8.73 8.73M2.42 4.42L7.36 9.36M4.42 2.42L9.36 7.36M6.67 4.67H9.71"/><path d="M5.89 9.91C2.32 9.91 2.32 13.91 5.89 13.91H7.24"/></g>',
  });
  move(
    2,
    "13%{transform:rotate(-21deg)}37%{transform:rotate(161deg)}49%{transform:rotate(134deg)}76%{transform:rotate(372deg)}100%{transform:rotate(360deg)}",
    5.89,
    5.89,
  );
  trace(move, 3, 23, 46);
}
{
  const a = score("zap-off", 2390);
  a.move(
    1,
    "12%{transform:scale(.71) translate(1.59px,-1.5px)}26%{transform:scale(.94) translate(-.49px,.51px)}34%{transform:scale(.82)}49%{transform:none}",
  );
  drawSlash(a, 2, 46, 37);
}
for (const mark of ["code", "question", "exclamation"]) {
  const { carry, move } = score("zoom-" + mark, 2670);
  carry(
    "13%{transform:translate(-.87px,1.38px) rotate(-16deg) scale(.89)}32%{transform:translate(2.78px,-.76px) rotate(19deg) scale(.93)}49%{transform:translate(1.86px,2.76px) rotate(-11deg) scale(.9)}68%{transform:translate(-.54px,1.49px) rotate(17deg) scale(.86)}82%{transform:translate(1.16px,.34px) rotate(-11deg) scale(.95)}",
    10,
    10,
  );
  if (mark === "code") {
    for (const d of [-1, 1])
      move(
        d === 1 ? 4 : 3,
        `17%,57%{transform:translateX(${-d * 1.07}px) scale(.83)}36%,72%{transform:translateX(${d * 0.14}px)}`,
      );
  } else {
    trace(move, 4, 21, 29, mark === "question");
    move(
      3,
      "15%,47%{opacity:0;transform:scale(.48)}56%{opacity:1;transform:scale(1.24)}70%{transform:scale(.87)}",
    );
  }
}
