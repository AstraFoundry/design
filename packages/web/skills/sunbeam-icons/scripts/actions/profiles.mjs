import { family } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { score, pose, drawSlash } from "./score.mjs";
family("tv", "plus star x");

const tuck = [
  [0, 0],
  [14, -0.11],
  [34, 0.71],
  [49, 0.48],
  [65, 0.09],
  [77, 0.23],
  [100, 0],
];
{
  const a = pose("umbrella-off", 2690, tuck, (k) => {
    const r = 9 - 5.34 * k,
      y = 13 + 3.41 * k;
    return [
      `M${12 - r} ${y}A${r} ${9 + 3.41 * k} 0 0 1 ${12 + r} ${y}Z`,
      `M12 ${y}V19.75A2.25 2.25 0 0 1 7.5 19.75`,
    ];
  });
  drawSlash(a, 3, 39, 44);
}
{
  const a = pose(
    "unplug",
    2530,
    tuck,
    (k) => [`M9 ${2 + 6.39 * k}V9M15 ${2 + 6.39 * k}V9`],
    [1],
  );
  drawSlash(a, 4, 32, 47);
}
hinged("usb", "alert check down lock plus sync up x", tuck, (k) => {
  const y = 2.03 + k * 3.4;
  return [
    "M7.22 13.92H6.02Q3.19 13.92 3.19 11.09V9.65Q3.19 7.13 5.71 7.13H12.7",
    `M5.57 7.13V${y + 0.68}Q5.57 ${y} 6.25 ${y}H9.75Q10.43 ${y} 10.43 ${y + 0.68}V7.13`,
  ];
});
{
  const { move, ink } = family("usb-c-port", "alert check x", {
    drawing:
      '<path d="M7.21 10.34H4.54A2.71 2.71 0 1 1 4.54 4.92H11.46A2.71 2.71 0 0 1 14.14 7.23"/><path d="M4.56 7.6H9.65"/>',
  });
  move(
    2,
    "17%,51%{transform:scaleX(.39)}32%,69%{transform:translateX(.98px) scaleX(.74)}",
  );
  ink(
    "M5.23 1.85H10.77",
    "14%,66%{opacity:0;transform:translateY(-.36px)}32%,49%{opacity:1;transform:translateY(1.14px)}",
  );
}
// The shoulder on a circular portrait stays attached to its rim.
// Let the head turn towards the action, keeping the pen surface still.
const nod =
  "15%{transform:translate(-1.41px,.54px) scale(.91,.84)}34%{transform:translate(.91px,-.51px) scale(.87,1)}51%{transform:translate(.45px,.86px) scale(.91,.79)}69%{transform:translate(-.76px,-.47px) scale(.88,.99)}82%{transform:translate(.29px,.34px) scale(.98,.94)}";
export function portrait(round, marks) {
  for (const mark of marks.split(" ")) {
    const name = (round ? "user-round-" : "user-") + mark;
    const { move } = score(name, 2540);
    const head = round || mark !== "check" ? 2 : 1;
    move(head, nod);
    if (!round)
      move(
        3 - head,
        "18%{transform:scaleX(.74)}39%{transform:scaleY(.87)}57%{transform:scaleX(.89)}74%{transform:none}",
        4,
        21,
      );
    const i = round ? 4 : 3;
    if (mark === "cog")
      move(
        i,
        "17%{transform:rotate(-13deg) scale(.73)}39%{transform:rotate(109deg) scale(.91)}54%{transform:rotate(88deg) scale(.83)}78%{transform:rotate(195deg) scale(.89)}100%{transform:rotate(180deg)}",
        18,
        18,
      );
    if (mark === "lock")
      move(
        i + 1,
        "17%{transform:scaleY(.47)}39%,59%{transform:rotate(29deg) scale(.89)}76%{transform:scaleY(.79)}",
        20,
        17,
      );
    if (mark === "minus" && !round)
      move(
        i,
        "15%{transform:scaleX(.43)}35%{transform:translateY(-1.19px)}54%{transform:scaleX(.76)}74%{transform:translateY(1.39px)}",
      );
    if (mark === "minus" && round)
      move(
        i,
        "15%{transform:scaleX(.43)}35%{transform:translateY(-1.01px) scaleX(.83)}54%{transform:scaleX(.76)}74%{transform:translateY(1.03px) scaleX(.86)}",
      );
    if (mark === "plus")
      move(
        i,
        "14%{transform:scale(.23,1)}32%{transform:scale(1,.39)}54%{transform:scale(.61,1)}78%{transform:scale(1,.72)}",
        18,
        18,
      );
    if (mark === "pen")
      move(
        i,
        "14%{transform:translate(-.39px,.21px) rotate(-21deg) scale(.79)}33%{transform:translate(1.06px,-.94px) rotate(11deg) scale(.84)}49%{transform:translate(-.64px,-.1px) scale(.73)}72%{transform:translate(1.23px,-.74px) rotate(13deg) scale(.83)}",
        18,
        18,
      );
    if (mark === "search")
      move(
        [i, i + 1],
        "15%{transform:translate(-.78px,.82px) rotate(-19deg) scale(.81)}32%{transform:translate(1.36px,-.92px) rotate(23deg) scale(.83)}49%{transform:translate(.52px,.77px) rotate(-14deg) scale(.94)}68%{transform:translate(-.54px,-.66px) rotate(17deg) scale(.79)}82%{transform:translate(.61px,.16px) rotate(-13deg)}",
        17.25,
        17.25,
      );
    if (mark === "shield")
      move(
        i,
        "14%{transform:scaleX(.64) skewY(-11deg)}38%{transform:scale(1.08,.93)}51%{transform:scaleX(.8) skewY(7deg)}73%{transform:none}",
      );
    if (mark === "star")
      move(
        i,
        "18%{transform:rotate(-23deg) scale(.59)}41%{transform:rotate(121deg) scale(.9)}57%{transform:rotate(163deg) scale(.73)}81%{transform:rotate(371deg) scale(.96)}100%{transform:rotate(360deg)}",
        18,
        18,
      );
  }
}
portrait(false, "check cog lock minus pen plus");
portrait(true, "check cog");
{
  const { move } = family("user", "alert bolt clock heart", {
    drawing:
      '<circle cx="7.38" cy="4.87" r="2.82"/><path d="M7.21 14.08H3.52Q2.21 14.08 2.21 12.77Q2.21 9.61 5.37 9.61H7.63"/>',
  });
  move(1, nod);
  move(
    2,
    "16%{transform:scaleX(.74)}37%{transform:scaleY(.84)}53%{transform:scaleX(.91)}",
    2.21,
    14.08,
  );
}
{
  const { move } = family("user-round", "alert clock", {
    drawing:
      '<path d="M7.19 14.03A6.13 6.13 0 1 1 14.03 7.19"/><circle cx="7.47" cy="5.93" r="1.71"/><path d="M3.04 11.29Q4.61 9.39 7.61 9.77"/>',
  });
  move(2, nod);
}
{
  const { move } = family(
    "user-group",
    "alert check cog heart info lock minus plus search star sync x",
    {
      drawing:
        '<circle cx="3.31" cy="5.51" r="1.23"/><circle cx="8" cy="3.68" r="1.49"/><circle cx="12.69" cy="5.51" r="1.23"/><path d="M3.82 13.41H2.97Q1.82 13.41 1.82 12.26V10.51Q1.82 8.76 3.57 8.76"/><path d="M7.21 14.24Q6.02 14.24 6.02 13.05V9.17Q6.02 7.44 7.75 7.44H9.24"/>',
    },
  );
  for (let i = 0; i < 3; i++)
    move(
      i + 1,
      `${10 + i * 8}%,${49 + i * 7}%{transform:translateY(.48px) scale(.77)}${23 + i * 8}%,${62 + i * 7}%{transform:translateY(-.81px) scale(1.03)}`,
    );
}
