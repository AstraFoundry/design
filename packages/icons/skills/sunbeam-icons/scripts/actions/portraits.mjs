import { family, symbol } from "./badges.mjs";
import { score } from "./score.mjs";
import { hinged } from "./pockets.mjs";

family("home", "lock plus search sparkle star x");
{
  const { move } = family("hospital", "check clock heart search", {
    drawing:
      '<path d="M1.53 14.12H7.18M2.63 14.12V3.77Q2.63 1.84 4.56 1.84H11.44Q13.37 1.84 13.37 3.77V7.27"/><path d="M5.72 6.15H9.89M7.805 4.06V8.24"/><path d="M4.82 14.12V11.82Q4.82 10.61 6.03 10.61H7.19"/>',
  });
  move(
    2,
    "12%{transform:scale(.68)}26%{transform:scale(1.12)}39%{transform:scale(.82)}46%{transform:scale(1.06)}62%{transform:scale(.73)}76%{transform:none}",
  );
  move(
    3,
    "16%{transform:scaleX(.78)}35%,49%{transform:scaleX(1.24)}68%{transform:scaleX(.84)}",
    7.19,
    14.12,
  );
}
// A short, long and short beat travels from the centre of the medical cross.
const pulse =
  "14%{transform:scale(.64,.85)}26%{transform:scale(1.07,.95)}36%{transform:scale(.83,.68)}49%{transform:scale(.97,1.09)}64%{transform:scale(.64,.79)}74%{transform:scale(1.03)}86%{transform:scale(.94)}";
for (const frame of ["circle", "square"])
  score("hospital-cross-" + frame, 2520).move(1, pulse, 12, 12);
{
  const { move } = family("hospital-cross", "alert check plus", {
    drawing:
      '<path d="M5.36 5.36V2.6Q5.36 1.54 6.42 1.54H8.1Q9.16 1.54 9.16 2.6V5.36H11.92Q12.98 5.36 12.98 6.42V7.29M7.24 12.98H6.42Q5.36 12.98 5.36 11.92V9.16H2.6Q1.54 9.16 1.54 8.1V6.42Q1.54 5.36 2.6 5.36H5.36"/>',
  });
  move(1, pulse, 7.26, 7.26);
}
hinged(
  "hotel",
  "check heart plus search star x",
  [
    [0, 0, 0],
    [14, 0.75, -0.39],
    [31, -0.82, 0.48],
    [47, 0.41, -0.88],
    [62, -0.72, 0.44],
    [78, 0.26, -0.38],
    [100, 0, 0],
  ],
  (l, r) => [
    "M2.82 8.38V4.74Q2.82 2.94 4.62 2.94H11.38Q13.18 2.94 13.18 4.74V7.31M7.31 8.38H3.22A1.89 1.89 0 0 0 3.22 12.16H7.19M2.64 12.06V14.05",
    `M5.06 ${6.16 + l}Q6.08 ${5.49 + l} 7.1 ${6.16 + l}`,
    `M8.9 ${6.16 + r}Q9.92 ${5.49 + r} 10.94 ${6.16 + r}`,
  ],
);
hinged(
  "ice-cream",
  "heart",
  [
    [0, 8.58, 8.19],
    [14, 9.61, 8.24],
    [31, 8.07, 10.1],
    [49, 10.79, 8.09],
    [65, 8.61, 9.48],
    [81, 9.02, 8.28],
    [100, 8.58, 8.19],
  ],
  (a, b) => [
    `M3.44 ${(7.28 + a) / 2}L5.57 13.43Q6.29 15.24 7.02 13.43L10.96 ${(7.28 + b) / 2}`,
    `M1.51 7.28A5.65 5.65 0 0 1 12.81 7.28Q10.96 ${b} 9.11 7.28Q7.24 9.18 5.37 7.28Q3.44 ${a} 1.51 7.28Z`,
  ],
);
{
  const { move, ink } = family(
    "id-badge",
    "alert check clock lock plus search star sync x",
    {
      drawing:
        '<path d="M7.23 13.36H3.99Q1.56 13.36 1.56 10.93V5.07Q1.56 2.64 3.99 2.64H12.01Q14.44 2.64 14.44 5.07V7.22"/><circle cx="5.35" cy="7.04" r="1.57"/><path d="M3.55 13.32V12.38A1.8 1.8 0 0 1 7.15 12.38V13.36"/><path d="M9.24 5.67H12.12"/>',
    },
  );
  // The scanner passes across the portrait. Reveal the badge's
  // details in sequence, then let the line leave through the bottom.
  ink(
    "M3.06 4.17H12.94",
    "10%,71%{opacity:0}17%{opacity:1;transform:none}41%{opacity:1;transform:translateY(3.07px)}61%{opacity:1;transform:translate(-1.46px,7.58px) scaleX(.57)}71%{transform:translate(-1.46px,7.88px) scaleX(.57)}",
    8,
    4.17,
    0.81,
  );
  move(
    2,
    "13%,24%{transform:scale(.53);opacity:.18}42%{transform:scale(1.1);opacity:1}55%{transform:scale(.92)}71%{transform:none}",
  );
  move(
    3,
    "16%,35%{transform:scaleY(.34);opacity:.22}54%{transform:none;opacity:1}68%{transform:scaleY(.86)}",
    5.35,
    13.36,
  );
  move(
    4,
    "13%{transform:scaleX(.1)}31%{transform:none}52%{transform:scaleX(.37)}74%{transform:none}",
    9.24,
    5.67,
  );
}
{
  const { move } = symbol("play");
  move(
    1,
    "15%{transform:translateX(-.37px) scale(.65)}36%{transform:translateX(.76px) scale(.92)}51%{transform:translateX(-.37px) scale(.73)}73%{transform:translateX(.54px) scale(.91)}",
    12,
    12,
  );
}
{
  // Keep both ends on the straight portions of the frame. The off
  // variant restores its full lower corner behind the moving knockout.
  const ridge = (x, y) =>
    `M4.89 13.91L${x - 1.04} ${y + 0.92}Q${x} ${y} ${x + 1.04} ${y + 0.92}L14.08 7.27`;
  const { move } = family(
    "image",
    "alert check down heart lock minus off play plus search sparkle",
    {
      drawing: (_, mark) =>
        `<path d="M7.24 13.91H4.73Q1.92 13.91 1.92 11.1V4.9Q1.92 2.09 4.73 2.09H11.27Q14.08 2.09 14.08 4.9V7.27${mark === "off" ? "V11.1Q14.08 13.91 11.27 13.91H7.24" : ""}"/><path d="M5.02 5.41h.08" stroke-width="2.19"/><path d="${ridge(10.08, 5.11)}"/>`,
    },
  );
  move(
    2,
    "13%{transform:translate(-.46px,1.31px) scale(.68)}36%{transform:translate(1.8px,-.81px)}51%{transform:translate(2.08px,-.46px) scale(.82)}68%{transform:translate(.61px,.73px)}81%{transform:translate(-.31px,-.46px) scale(.9)}",
  );
  move(
    3,
    [
      [0, 10.08, 5.11],
      [14, 8.92, 5.88],
      [34, 11.18, 4.34],
      [51, 10.97, 5.42],
      [68, 9.66, 4.71],
      [83, 10.39, 5.47],
      [100, 10.08, 5.11],
    ]
      .map(([t, x, y]) => `${t}%{d:path("${ridge(x, y)}")}`)
      .join(""),
  );
}
