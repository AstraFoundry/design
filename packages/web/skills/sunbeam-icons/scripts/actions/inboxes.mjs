import { family, symbol } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { score } from "./score.mjs";

family("image", "sparkles star up x");
{
  const { move } = symbol("sparkles");
  move(
    [1, 2],
    "14%{transform:rotate(-26deg) scale(.5)}36%{transform:translate(-.19px,.17px) rotate(75deg) scale(.93)}57%{transform:rotate(116deg) scale(.49)}78%{transform:translate(-.12px,.12px) rotate(189deg) scale(.94)}100%{transform:rotate(180deg)}",
    11.3,
    12.4,
  );
  move(
    [3, 4],
    "21%{transform:rotate(18deg) scale(.47)}46%{transform:translate(.14px,-.19px) rotate(-86deg) scale(.97)}66%{transform:rotate(-118deg) scale(.57)}90%,100%{transform:rotate(-180deg)}",
    13.9,
    10.3,
  );
}
// Let the back print rise first. It never crosses the front photo.
// Keep the sun and hillside inside the front border, even as it pans.
hinged(
  "images",
  "check down heart lock minus plus search sparkle star up x",
  [
    [0, 1.61, 5.19, 2.49, 4.34],
    [13, 1.97, 5.62, 1.47, 4.82],
    [34, 1.43, 4.27, 2.03, 4.63],
    [52, 2.46, 5.73, 1.58, 4.46],
    [68, 1.51, 4.63, 2.36, 4.77],
    [83, 1.83, 5.28, 2.08, 4.38],
    [100, 1.61, 5.19, 2.49, 4.34],
  ],
  (x, y, h, s) => [
    `M${x + 3.12} ${y}V${h + 1.83}Q${x + 3.12} ${h} ${x + 5.03} ${h}H12.42Q14.44 ${h} 14.44 ${h + 2}V7.22`,
    `M7.26 13.74H${x + 2.08}Q${x} 13.74 ${x} 11.66V${y + 2.08}Q${x} ${y} ${x + 2.08} ${y}H9.31Q11.31 ${y} 11.31 7.41`,
    `M${s + 0.52} ${y + 2.68}h.19`,
    `M${x + 2.37} 13.74Q${x + 4.22} 10.53 8.52 9.27`,
  ],
);
{
  // The lip catches a descending letter, compresses, then resets
  // before the envelope rises on the next tap.
  const { move, ink } = family(
    "inbox",
    "alert check clock down info lock minus plus right search sparkle star sync up x",
    {
      drawing:
        '<path d="M7.22 13.81H4.32Q1.64 13.81 1.64 11.13V4.87Q1.64 2.19 4.32 2.19H11.68Q14.36 2.19 14.36 4.87V7.27"/><path d="M1.64 7.27H4.11C6.1 7.27 5.07 9.42 7.29 9.42C9.51 9.42 8.48 7.27 10.47 7.27H14.36"/>',
    },
  );
  move(
    2,
    [
      [0, 9.42],
      [16, 8.48],
      [37, 10.73],
      [51, 9.19],
      [68, 10.16],
      [82, 9.12],
      [100, 9.42],
    ]
      .map(
        ([t, y]) =>
          `${t}%{d:path("M1.64 7.27H4.11C6.1 7.27 5.07 ${y} 7.29 ${y}C9.51 ${y} 8.48 7.27 10.47 7.27H14.36")}`,
      )
      .join(""),
  );
  ink(
    "M5.16 4.52L7.29 5.94L9.42 4.52",
    "8%,41%,77%{opacity:0;transform:translateY(-.39px) scale(.61)}17%,54%{opacity:1;transform:none}35%,69%{opacity:0;transform:translateY(2.28px) scale(.62)}",
    7.29,
    5.94,
    1.05,
  );
}
{
  // Reveal the item count, line total and final amount in order.
  const { move } = family("invoice", "alert clock down lock plus right search", {
    drawing:
      '<path d="M7.24 14.23H4.86Q2.29 14.23 2.29 11.66V4.34Q2.29 1.77 4.86 1.77H11.14Q13.71 1.77 13.71 4.34V7.23"/><path d="M4.79 4.82H8.09"/><path d="M4.79 7.47H10.97"/><path d="M4.79 10.74H7.24"/>',
  });
  for (let i = 0; i < 3; i++) {
    const t = i * 12;
    move(
      2 + i,
      `${12 + t}%{transform:scaleX(.12)}${27 + t}%{transform:scaleX(.69)}${36 + t}%{transform:scaleX(.61)}${51 + t}%{transform:none}`,
      4.79,
      4.82,
    );
  }
  invoiceLines("invoice-check");
}
export function invoiceLines(name) {
  const receipt = score(name, 2410);
  receipt.move(
    1,
    "14%{transform:scaleX(.18)}32%{transform:scaleX(1.49)}49%{transform:none}61%{transform:scaleX(1.32)}",
    8,
    8,
  );
  receipt.move(
    2,
    "24%{transform:scaleX(.27)}43%{transform:scaleX(.83)}56%{transform:scaleX(.61)}73%{transform:none}",
    8,
    12,
  );
}
