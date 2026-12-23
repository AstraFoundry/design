import { score } from "./score.mjs";
for (const staff of [false, true]) {
  const { move, ink } = score(staff ? "clef-staff" : "clef", 2510);
  // Keep the clef visible while the curled stroke winds into place.
  move(
    staff ? 4 : 1,
    "0%,100%{stroke-dasharray:1.21 1.21;stroke-dashoffset:0}19%{stroke-dashoffset:.93;transform:rotate(-11deg)}51%{stroke-dashoffset:0;transform:translateX(-1.22px) rotate(4deg)}66%{transform:translateX(-1.1px) rotate(-4deg)}79%{transform:none}",
    staff ? 7 : 12,
    12,
  );
  if (staff) {
    for (const [j, i] of [3, 1, 2].entries()) {
      const t = 19 + j * 13;
      move(
        i,
        `${t}%{transform:scaleX(.23)}${t + 12}%{transform:scaleX(1.15)}${t + 28}%{transform:none}`,
        21,
        0,
      );
    }
  }
  for (const j of [0, 1]) {
    const t = 21 + j * 27;
    ink(
      "M17.5 10a.87 .74 0 1 0 1.74 0a.87 .74 0 1 0 -1.74 0M19.24 10V5L21.55 6.16",
      `${t}%{opacity:0;transform:translate(.39px,${staff ? -1 : 4}px) scale(.61)}${t + 11}%{opacity:1;transform:translate(.2px,${staff ? -2 : 1}px)}${t + 23}%{opacity:1;transform:translate(.64px,-2px)}${t + 35}%{opacity:0;transform:translate(.54px,-3.55px) scale(.76)}`,
      19,
      8,
      1.61,
    );
  }
}
{
  const { move, ink } = score("cliff-jumping", 2390);
  // Crouch, reach the apex then tuck on the way down. The cliff
  // and the water stay in their own coordinate system.
  move(
    [2, 3, 5],
    "14%{transform:translate(-.64px,1px) rotate(-7deg) scale(.88)}33%{transform:translate(-.2px,-3.22px) rotate(7deg) scale(.85)}47%{transform:translate(.67px,-2.64px) rotate(13deg) scale(.81)}62%{transform:translate(.77px,4.23px) rotate(7deg) scale(.59);opacity:1}69%{transform:translate(.77px,6.61px) scale(.33);opacity:0}76%{opacity:0;transform:translateY(-1.83px) scale(.86)}89%{opacity:1;transform:none}",
    15,
    12,
  );
  move(
    1,
    "47%{transform:none}64%{transform:translate(2px,1px) scale(1.74,.56)}79%{transform:translateX(1px) scale(1.24,1.21)}",
    13,
    19,
  );
  ink(
    "M12 16L10 13M16 14.5V11M19 16L21.5 13",
    "64%{opacity:0;transform:translateY(2px) scale(.46)}73%{opacity:1;transform:none}83%{opacity:0;transform:translateY(-2px) scale(1.07)}",
    16,
    19,
    1.64,
  );
}
