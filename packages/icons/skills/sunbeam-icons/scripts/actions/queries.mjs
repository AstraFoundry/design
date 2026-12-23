import { family } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { score, trace } from "./score.mjs";
import { rollScript } from "./readers.mjs";
rollScript("plus");
// The leading sheet rolls down as the bottom roller follows it.
hinged(
  "scroll",
  "check lock plus sparkle star x",
  [
    [0, 10.87, 0],
    [14, 9.21, 0.31],
    [33, 11.74, 1.38],
    [52, 9.51, 0.63],
    [74, 11.41, 1.08],
    [100, 10.87, 0],
  ],
  (y, d) => [
    "M3.18 1.68H12.82A1.39 1.39 0 0 1 12.82 4.46H3.18A1.39 1.39 0 0 1 3.18 1.68Z",
    `M3.56 4.46V${y}M12.44 4.46V7.26`,
    `M7.23 ${y}H3.18a1.39 1.39 0 0 0 0 2.78H7.23`,
    `M5.91 ${(y + 4.46) / 2}h${2.42 - d}`,
  ],
);
{
  const { move } = family("sd-card", "alert check lock plus sync x", {
    drawing:
      '<path d="M7.23 14.29H4.96Q2.62 14.29 2.62 11.95V4.05Q2.62 1.71 4.96 1.71H9.77L13.38 5.32V7.19"/><path d="M5.34 4.14V7.38"/><path d="M8.11 4.14V7.38"/>',
  });
  move(2, "14%,49%{transform:scaleY(.31)}32%,67%{transform:scaleY(1.36)}", 5.34, 4.14);
  move(3, "23%,58%{transform:scaleY(.31)}41%,76%{transform:none}", 8.11, 4.14);
}
// Search over a stationary check or cross so the nib has its own clock.
// The spark travels with the opening in the AI lens.
const sweep =
  "13%{transform:translate(-1.12px,.71px) rotate(-21deg) scale(.89)}31%{transform:translate(1.41px,-.64px) rotate(23deg) scale(.94)}48%{transform:translate(1.11px,1.09px) rotate(-9deg) scale(.93)}67%{transform:translate(-.74px,-.93px) rotate(-29deg) scale(.86)}82%{transform:translate(.81px,.11px) rotate(13deg) scale(.96)}";
for (const mark of ["ai", "check", "x"]) {
  const { move, carry } = score("search-" + mark, 2520);
  if (mark === "ai") {
    carry(sweep, 11, 11);
    move(
      1,
      "15%{transform:scale(.54) rotate(-19deg)}37%{transform:scale(.83) rotate(119deg)}49%{transform:scale(.41) rotate(93deg)}76%{transform:scale(.86) rotate(360deg)}100%{transform:rotate(360deg)}",
      18,
      6,
    );
  } else
    move(
      [1, 2],
      "13%{transform:translate(-.91px,.61px) rotate(-21deg)}31%{transform:translate(.94px,-.63px) rotate(19deg)}48%{transform:translate(.82px,.76px) rotate(-9deg)}67%{transform:translate(-.71px,-.87px) rotate(-18deg)}82%{transform:translate(.81px,.11px) rotate(13deg)}",
      11,
      11,
    );
}
{
  const { move } = family("security-key", "check plus x", {
    drawing:
      '<rect x="1.72" y="3.69" width="6.39" height="7.41" rx="2.61"/><circle cx="4.85" cy="7.34" r="1.13"/><path d="M8.11 4.61H13.56Q14.26 4.61 14.26 5.31V6.57Q14.26 7.27 13.56 7.27H8.11"/>',
  });
  move(
    3,
    "19%{transform:scaleX(.17)}41%{transform:none}58%{transform:scaleX(.64)}78%{transform:none}",
    8.11,
    5.94,
  );
  move(2, "17%,54%{transform:scale(.47)}32%,68%{transform:scale(1.14)}");
}
{
  const { move, ink } = family("send", "alert check clock x", {
    drawing:
      '<path d="M2.66 5.54Q1.14 6.08 2.78 6.82L5.97 8.15L6.51 10.91Q6.73 11.82 7.41 10.59L12.17 2.91Q12.86 1.29 11.11 2.01Z"/><path d="M5.97 8.15L9.11 4.99"/>',
  });
  move(
    [1, 2],
    "14%{transform:translate(-.48px,1.07px) rotate(-9deg) scale(.81)}39%{transform:translate(2.12px,-1.07px) rotate(13deg) scale(.74)}53%{transform:translate(1.48px,-.53px) rotate(7deg) scale(.79)}76%{transform:translate(-.41px,.38px) rotate(-5deg) scale(.91)}",
    6,
    7,
  );
  ink(
    "M2.63 13.22l2.47-2.47",
    "14%,61%{opacity:0;transform:scale(.09)}31%,43%{opacity:1;transform:none}",
    2.63,
    13.22,
  );
}
{
  const { move } = family(
    "server",
    "alert bolt check clock cog down info lock minus plus search sync up",
    {
      drawing:
        '<path d="M7.24 13.74H4.93Q1.86 13.74 1.86 10.67V5.33Q1.86 2.26 4.93 2.26H11.07Q14.14 2.26 14.14 5.33V7.21H1.86"/><circle cx="4.52" cy="5.06" r=".81" fill="currentColor" stroke="none"/><circle cx="4.52" cy="10.79" r=".81" fill="currentColor" stroke="none"/><path d="M7.54 5.06H11.29"/>',
    },
  );
  serverLights(move, 7.54, 5.06);
}
function serverLights(move, x, y) {
  for (let i = 0; i < 2; i++)
    move(
      2 + i,
      `${12 + 8 * i}%,${41 + 8 * i}%{opacity:.21;transform:scale(.52)}${25 + 8 * i}%,${56 + 8 * i}%{opacity:1;transform:scale(1.26)}`,
    );
  move(
    4,
    "14%{transform:scaleX(.24)}36%{transform:none}53%{transform:scaleX(.43)}71%{transform:none}",
    x,
    y,
  );
}
{
  const { move } = score("server-crash", 2530);
  serverLights(move, 12, 8);
  trace(move, 6, 31, 39);
}
{
  const { move } = family("server-rack", "alert check cog lock x", {
    drawing:
      '<path d="M7.26 12.88H4.49Q2.39 12.88 2.39 10.78V3.84Q2.39 1.74 4.49 1.74H11.51Q13.61 1.74 13.61 3.84V7.19M4.92 12.88V14.44"/><path d="M5.08 4.61H10.92"/><path d="M5.08 7.37H9.91"/><path d="M5.08 10.13H7.19"/>',
  });
  for (let i = 0; i < 3; i++)
    move(
      i + 2,
      `${11 + 6 * i}%,${43 + 6 * i}%{transform:scaleX(.24)}${27 + 6 * i}%,${59 + 6 * i}%{transform:none}`,
      5.08,
      7.37,
    );
}
