import { family } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { score, drawSlash } from "./score.mjs";
family("walkie-talkie", "x");

// The snap and free end travel together. The fold stays on the top seam.
hinged(
  "wallet",
  "alert check clock cog down lock minus plus up x",
  [
    [0, 7.08],
    [13, 7.28],
    [32, 6.02],
    [47, 6.31],
    [62, 7.16],
    [78, 6.54],
    [100, 7.08],
  ],
  (y) => [
    "M7.24 13.23H4.37Q1.72 13.23 1.72 10.58V5.43Q1.72 2.36 4.37 2.36H11.63Q14.28 2.36 14.28 5.43V7.25",
    `M8.42 2.36V${y - 1.31}Q8.42 ${y} 9.73 ${y}H14.28`,
    `M11.39 ${(2.36 + y) / 2}h.02`,
  ],
);
{
  const { move } = family("warehouse", "check lock plus search", {
    drawing:
      '<path d="M7.24 13.97H2.07V6.2L8 2.04L13.93 6.2V7.26M4.56 13.97V8.69Q4.56 7.32 5.93 7.32H9.49"/><path d="M4.56 10.6H7.31"/>',
  });
  move(
    2,
    "14%{transform:translateY(.82px)}34%,47%{transform:translateY(-1.61px)}61%{transform:translateY(.94px)}74%{transform:translateY(.43px)}",
  );
}
{
  const { move } = family("washing-machine", "check clock cog", {
    drawing:
      '<path d="M7.21 14.19H4.08Q1.72 14.19 1.72 11.83V4.17Q1.72 1.81 4.08 1.81H11.92Q14.28 1.81 14.28 4.17V7.19M1.72 5.36H14.28"/><circle cx="5.29" cy="9.65" r="2.07"/><path d="M3.22 9.65Q4.26 8.06 5.29 9.65T7.36 9.65"/>',
  });
  move(
    3,
    "12%{transform:rotate(-41deg)}37%{transform:rotate(387deg)}48%{transform:rotate(336deg)}78%{transform:rotate(-25deg)}",
    5.29,
    9.65,
  );
}
{
  const { move } = family("watch", "bolt check heart plus sync", {
    drawing:
      '<path d="M7.32 11.91H5.19Q2.53 11.91 2.53 9.25V6.76Q2.53 4.1 5.19 4.1H9.36Q12.02 4.1 12.02 6.76V7.2M4.97 4.1V1.77H9.6V4.1M4.97 11.91V14.23H7.28"/><path d="M6.42 5.98V8.04H7.89"/>',
  });
  move(
    2,
    "14%{transform:rotate(-24deg)}29%{transform:rotate(95deg)}44%{transform:rotate(83deg)}67%{transform:rotate(366deg)}100%{transform:rotate(360deg)}",
    6.42,
    8.04,
  );
}
{
  const { carry, dot } = family("watering-can", "clock", {
    drawing:
      '<path d="M7.19 10.23H5.88Q4.74 10.23 4.74 9.09V4.63H10.36V7.11M4.74 9.31L1.87 4.39L4.74 6.67M5.66 4.63Q5.66 1.74 7.54 1.74Q9.42 1.74 9.42 4.63"/>',
  });
  carry(
    "14%{transform:rotate(7deg) scale(.89)}32%,54%{transform:rotate(-27deg) scale(.82)}69%{transform:rotate(4deg) scale(.92)}",
    6.12,
    6.32,
  );
  for (const t of [27, 47])
    dot(
      2.2,
      7.92,
      0.71,
      `${t}%{opacity:0;transform:scale(.6)}${t + 6}%{opacity:1;transform:translateY(.48px)}${t + 16}%{opacity:1;transform:translateY(3.1px) scale(.87)}${t + 22}%{opacity:0;transform:translateY(4.7px) scale(.5)}`,
    );
}
const pan =
  "14%{transform:translate(-1.14px,.17px) scaleX(.67)}34%{transform:translate(.76px,-.64px) scale(.91)}49%{transform:translate(.49px,.34px) scale(.73)}68%{transform:translate(-.61px,-.57px) scale(.89)}80%{transform:scale(1.08)}";
{
  const { move } = family("webcam", "alert check cog lock x", {
    drawing:
      '<path d="M7.24 10.79A4.51 4.51 0 1 1 11.64 7.29M7.24 10.79V14.13H4.63"/><circle cx="7.24" cy="6.28" r="1.64"/>',
  });
  move(2, pan);
  const a = score("webcam-off", 2570);
  a.move(1, pan);
  drawSlash(a, 4, 36, 42);
}
{
  const { move } = family("webhook", "bolt check plus x", {
    drawing: (body) =>
      '<g transform="translate(6.71 6.66) rotate(76) scale(.82) translate(-8 -8)">' +
      body
        .replace("1 1 15.207 7.993", "0 1 15.596 4.931")
        .replace("1 1 14.61 18.043", "0 1 17.064 19.904")
        .replace("1 1 6.185 12.481", "0 1 3.34 13.676")
        .replace('stroke-width="2"', 'stroke-width="2.31"') +
      "</g>",
  });
  const a = score("webhook-off", 2910);
  for (let i = 1; i <= 3; i++) {
    // Pass a gap between the three hooks without clearing the silhouette.
    const t = (i - 1) * 14;
    for (const animate of [move, a.move])
      animate(
        i,
        `${t}%,${t + 49}%,100%{stroke-dasharray:1 0;stroke-dashoffset:0}${t + 13}%{stroke-dasharray:.53 .47;stroke-dashoffset:-.46}${t + 29}%{stroke-dasharray:.64 .36;stroke-dashoffset:0}`,
      );
  }
  drawSlash(a, 4, 60, 26);
}
{
  const { move } = family("wifi", "alert check cog lock x", {
    drawing:
      '<circle cx="6.45" cy="13.12" r=".99" fill="currentColor" stroke="none"/><path d="M4.03 10.46Q5.64 9.41 7.52 9.77"/><path d="M3 7.63Q6.24 5.43 9.94 7.34"/><path d="M1.82 4.72Q7.31 1.09 13.98 5.07"/>',
  });
  const a = score("wifi-off", 2680);
  for (const animate of [move, a.move]) {
    animate(1, "12%,47%{transform:scale(1.42)}26%,61%{transform:scale(.68)}");
    for (let i = 2; i <= 4; i++)
      animate(
        i,
        `${5 * i}%,${38 + 5 * i}%{opacity:.36;transform:translateY(.74px) scale(.71)}${5 * i + 12}%,${52 + 5 * i}%{opacity:1;transform:none}`,
      );
  }
  drawSlash(a, 5, 53, 31);
}
{
  const { move } = family("wind-turbine", "bolt", {
    drawing:
      '<path d="M5.91 5.77L4.76 14.12M5.91 5.77L7.19 14.12M2.6 14.12H7.32"/><g transform="translate(.65 .39) scale(.87)"><path d="M6.05 6.18Q4.53 1.82 6.05 1.82Q7.57 1.82 6.05 6.18Q10.61 6.88 9.83 8.36Q9.07 9.58 6.05 6.18Q3.03 9.58 2.27 8.36Q1.49 6.88 6.05 6.18Z"/></g>',
  });
  move(
    2,
    "11%{transform:rotate(-17deg)}44%{transform:rotate(296deg)}79%{transform:rotate(679deg)}100%{transform:rotate(720deg)}",
    6.05,
    6.18,
  );
}
