import { letter } from "./letters.mjs";
import { score } from "./score.mjs";

// Each pair specifies the signed path index and writing time.
// A negative index starts at the other end of that contour.
// Leave two beats for each pen lift, including dots and accents.
function write(name, ms, ...pairs) {
  let t = 1;
  const order = [];
  for (let i = 0; i < pairs.length; i += 2) {
    const path = pairs[i],
      duration = pairs[i + 1];
    order.push([Math.abs(path), t, duration, path < 0]);
    t += duration + 2;
  }
  if (t > 91) throw Error("Unfinished currency strokes for " + name);
  letter("currency-" + name, ms, order);
}

// Start with the stem. The baht's two bowls precede the short bars.
write("baht", 2210, 3, 17, 1, 19, 2, 23, 4, 7, 5, 7);
// Right-to-left forms. Keep punctuation with the glyph it belongs to.
write("dinar", 2430, -4, 21, 1, 7, -3, 31, -2, 21);
write("dirham", 2370, -4, 21, 5, 6, 3, 20, 2, 16, 1, 10);
write("iranian-rial", 2450, 3, 17, 2, 22, 1, 23, 5, 6, 4, 6);
write("lyd", 2170, 2, 32, 1, 8, 3, 33);
write("riyal", 2190, 3, 21, 2, 7, 1, 46);
write("rufiyaa", 2060, -2, 44, 3, 19, 1, 8);
write("rupee-nepalese", 2360, 1, 18, 2, 34, -3, 24);

// The same dollar flourish follows a different prefix in each case.
// Draw its S in one sweep, then cross the top and bottom terminals.
write("dollar-australian", 2330, 1, 25, 5, 9, 2, 25, -4, 7, -3, 7);
write("dollar-brunei", 2570, 4, 12, 5, 15, 6, 12, 1, 23, -3, 7, -2, 7);
write("dollar-canadian", 2130, -2, 32, 1, 30, -4, 8, -3, 8);
write("dollar-guyanese", 2290, 2, 36, 1, 26, -4, 7, -3, 7);
write("dollar-singapore", 2260, 2, 29, 1, 31, -4, 9, -3, 9);
write("dollar-zimbabwean", 2230, 4, 34, 1, 27, -3, 8, -2, 8);
write("paanga", 2230, 4, 13, 5, 17, 1, 29, -3, 8, -2, 8);
write("real", 2540, 2, 12, 3, 15, 4, 12, 1, 23, -5, 7, -6, 7);

// Diacritics, crossbars and terminal strokes have independent timing.
write("dong", 2240, -2, 27, 3, 20, 4, 11, 1, 15);
write("dram", 2070, 1, 46, 3, 15, 2, 15);
write("florin", 1910, -2, 53, 1, 21);
write("forint", 2320, 1, 28, -2, 13, 3, 24, -4, 10);
write("frank", 2040, 1, 36, 3, 22, 2, 15);
write("guarani", 2130, 1, 51, -2, 25);
write("hryvnia", 2280, 1, 46, 2, 16, 3, 16);
write("kip", 2060, 2, 22, -3, 34, 1, 19);
write("krone-czech", 2460, 1, 16, -2, 16, 3, 14, 5, 18, -4, 11);
write("krone-danish", 2520, 1, 15, -2, 13, 3, 13, 4, 13, -5, 11, 6, 7);
write("krone-swedish", 2240, 1, 18, -2, 15, 3, 15, 4, 13, -5, 14);
write("lari", 2320, 1, 35, 2, 18, 3, 12, -4, 12);
write("leu", 1770, -1, 69);
write("manat", 2060, 1, 48, 2, 25);
write("naira", 2320, 1, 43, 2, 15, 3, 15);
write("peso", 2340, 1, 19, 2, 23, -3, 16, -4, 16);
write("quetzal", 2020, 1, 56, 2, 19);
// 元: both horizontals, the falling stroke, then the hooked stroke.
write("renminbi", 2220, -3, 19, -2, 19, 4, 15, 1, 21);

{
  const { move } = score("currency-shekel", 2380);
  // Unthread the hooks by drawing the stems toward opposite corners.
  // Wind them back together with the outside uprights still visible.
  const stops = [
    [0, 6, 18, 14, 14],
    [18, 5, 19, 12, 13],
    [36, 4, 20, 10, 10],
    [52, 4, 20, 10, 10],
    [72, 6.43, 17.57, 14.57, 15],
    [83, 5.64, 18.36, 13.57, 13],
    [100, 6, 18, 14, 14],
  ];
  for (const s of [1, -1]) {
    move(
      s === 1 ? 1 : 2,
      stops
        .map(([t, x, y, u, v]) => {
          const p = (n) => +(s === 1 ? n : 24 - n).toFixed(3);
          return `${t}%{d:path("M${p(x)} ${p(y)}V${p(x)}H${p(u - 4)}A4 4 0 0 1 ${p(u)} ${p(x + 4)}V${p(v)}")}`;
        })
        .join(""),
    );
  }
}
{
  const { move, ink } = score("currency-ethereum", 2410);
  // Tip the central facet toward the viewer. Share the side vertices
  // with the outer diamond even when the whole gem narrows.
  const stops = [
    [0, 6, 12, 0, 9, 14],
    [17, 7.27, 10.8, -1.74, 7.5, 14.1],
    [35, 4, 12, 2.1, 8.9, 15],
    [47, 3.61, 13.4, 1, 10.1, 15.7],
    [65, 7.72, 13, -1.15, 9.2, 17],
    [82, 5.68, 11.2, 0.2, 8.3, 13.82],
    [100, 6, 12, 0, 9, 14],
  ];
  for (const i of [1, 2])
    move(
      i,
      stops
        .map(([t, w, y, k, a, b]) => {
          const x = +(12 - w).toFixed(2),
            u = +(12 + w).toFixed(2),
            v = +(12 + k).toFixed(2);
          return `${t}%{d:path("M${x} ${y}L${v} ${i === 1 ? 3 : a}L${u} ${y}L${v} ${i === 1 ? 21 : b}Z")}`;
        })
        .join(""),
    );
  ink(
    "M19.52 2V6M17.52 4H21.52",
    "49%{opacity:0;transform:scale(.32)}61%{opacity:1;transform:none}75%{opacity:0;transform:scale(.41)}",
    19.52,
    4,
    1.52,
  );
}
{
  const { move } = score("currency-ripple", 2490);
  // Send one pulse to the fork. Keep each spoke attached to the
  // moving rim as the two receiving nodes answer in succession.
  const stops = [
    [0, 3, 3, 3],
    [14, 4.53, 2.55, 2.55],
    [27, 2.13, 3.15, 2.6],
    [39, 2.64, 4.38, 2.27],
    [53, 2.77, 2.52, 4.48],
    [67, 3.94, 2.69, 2.69],
    [79, 2.68, 3.75, 3.75],
    [100, 3, 3, 3],
  ];
  for (const [i, x, y] of [
    [1, 7, 12],
    [2, 17, 7],
    [3, 17, 17],
  ]) {
    move(
      i,
      stops
        .map((row) => {
          const radius = row[i];
          return `${row[0]}%{d:path("M${+(x - radius).toFixed(3)} ${y}a${radius} ${radius} 0 1 0 ${2 * radius} 0a${radius} ${radius} 0 1 0 -${2 * radius} 0")}`;
        })
        .join(""),
    );
  }
  const r = (x) => +x.toFixed(3);
  move(
    4,
    stops
      .map(
        ([t, a, b]) =>
          `${t}%{d:path("M${r(7 + a)} 12H13L${r(17 - (2 * b) / 3)} ${r(7 + (2.5 * b) / 3)}")}`,
      )
      .join(""),
  );
  move(
    5,
    stops
      .map(
        ([t, , , c]) =>
          `${t}%{d:path("M${r(17 - (2 * c) / 3)} ${r(17 - (2.5 * c) / 3)}L13 12")}`,
      )
      .join(""),
  );
}
{
  const { move } = score("currency-monero", 2240);
  const stops = [
    [0, 6, 7, 14],
    [16, 7.82, 10.2, 16.3],
    [37, 4.72, 5.28, 11.62],
    [53, 5.9, 6.3, 9.14],
    [73, 6.8, 8.5, 15.9],
    [86, 5.8, 6.37, 13.52],
    [100, 6, 7, 14],
  ];
  move(
    1,
    stops
      .map(
        ([t, x, y, h]) =>
          `${t}%{d:path("M3 18H${x}V${y}L12 ${h}L${+(24 - x).toFixed(3)} ${y}V18H21")}`,
      )
      .join(""),
  );
}
{
  const { move } = score("currency-husd", 2190);
  const stops = [
    [0, 12],
    [17, 8.45],
    [38, 15.44],
    [51, 11],
    [66, 14.38],
    [83, 10.37],
    [100, 12],
  ];
  move(
    3,
    stops
      .map(
        ([t, y]) =>
          `${t}%{d:path("M17 20V${y + 2}a2 2 0 0 0 -2 -2H9a2 2 0 0 1 -2 -2V4")}`,
      )
      .join(""),
  );
  for (const i of [1, 2])
    move(
      i,
      stops
        .map(
          ([t, y]) =>
            `${t}%{d:path("M${i === 1 ? 7 : 17} ${i === 1 ? 20 : 4}V${i === 1 ? y + 3 : y - 3}")}`,
        )
        .join(""),
    );
}
write("nano", 2230, -4, 22, -1, 21, 2, 16, 3, 16);
write("litecoin", 2060, -1, 49, -2, 25);
write("dogecoin", 2180, 2, 19, -3, 38, 1, 18);

write("som", 2390, -1, 32, 2, 15, 3, 16, 4, 12);
write("taka", 2090, 2, 50, 1, 10, 3, 17);
write("tenge", 1950, 1, 21, 2, 21, 3, 26);
write("tugrik", 2150, 1, 19, 2, 21, -4, 16, 3, 16);
write("yen", 2150, 1, 18, 2, 26, 4, 14, 3, 14);
write("zcash", 2050, 1, 52, 2, 11, 3, 11);
write("zloty", 2160, -1, 36, -2, 22, 3, 17);
{
  const { move } = score("currency-solana", 2260);
  // Spread the layers along their opposing diagonals.
  for (const [i, x, y, t] of [
    [3, 2, -3.7, 8],
    [2, -2.32, 0, 16],
    [1, 2, 3.7, 24],
  ]) {
    move(
      i,
      `${t}%{transform:none}${t + 14}%{transform:translate(${x}px,${y}px)}${t + 35}%{transform:translate(${-x * 0.89}px,${y * 0.81}px)}${t + 51}%{transform:translate(${x * 0.48}px,${y * 0.64}px)}${t + 69}%{transform:none}`,
    );
  }
}
{
  const { move } = score("currency-tether", 2420);
  const stops = [
    [0, 8, 2, 11],
    [17, 5.87, 3.4, 15],
    [36, 9.88, 1.57, 8.41],
    [58, 7.2, 3.67, 14.84],
    [76, 8.67, 2.23, 10.25],
    [100, 8, 2, 11],
  ];
  move(
    1,
    stops
      .map(
        ([t, w, h, y]) =>
          `${t}%{d:path("M${12 - w} ${y}a${w} ${h} 0 1 0 ${w * 2} 0a${w} ${h} 0 1 0 -${w * 2} 0")}`,
      )
      .join(""),
  );
  move(
    3,
    "17%{transform:scaleX(.72)}36%{transform:scaleX(1.19)}58%{transform:scaleX(.83)}",
    12,
    4,
  );
}
{
  const { move } = score("currency-xrp", 2260);
  for (const s of [-1, 1]) {
    const poses = [
      [0, 0, 1],
      [13, 1.69, 0.86],
      [34, -2.42, 1.29],
      [49, 0.84, 1.04],
      [65, -1.84, 0.71],
      [82, 0.41, 1.06],
      [100, 0, 1],
    ];
    move(
      s < 0 ? 1 : 2,
      poses
        .map(([t, d, k]) => `${t}%{transform:translateY(${s * d}px) scaleX(${k})}`)
        .join(""),
      12,
      12,
    );
  }
}
