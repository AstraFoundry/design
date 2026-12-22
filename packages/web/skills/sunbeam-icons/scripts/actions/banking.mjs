import { family } from "./badges.mjs";
import { score, pose } from "./score.mjs";
{
  const { move } = family("atm", "check clock lock x");
  move(
    1,
    "14%{transform:scaleX(.51)}34%{transform:scaleX(1.18)}51%{transform:scaleX(.78)}72%{transform:scaleX(1.07)}",
    12,
    8,
  );
  move(
    3,
    "13%{transform:translateY(-1px) scaleY(.52)}34%{transform:translateY(.83px) scaleY(.91)}54%{transform:translateY(-.71px) scaleY(.64)}71%{transform:translateY(.42px) scaleY(.94)}",
    8,
    19.5,
  );
}
{
  // Keep five continuous bars behind the retracting mute slash. The
  // inner pair starts on the diagonal so no clipped tips can emerge.
  const bars = [
    [3, 6.65, 10.64],
    [5.5, 5.5, 12.5],
    [8, 2.19, 13.81],
    [10.5, 3.5, 10.5],
    [13, 5.36, 9.35],
  ];
  const { move } = family("audio-lines", "off", {
    drawing: bars.map(([x, a, b]) => `<path d="M${x} ${a}V${b}"/>`).join(""),
  });
  const wave = [0.42, 1.2, 0.63, 1.32, 0.77, 0.54, 1.13, 0.48, 1.24, 0.76, 1.11, 0.68];
  bars.forEach(([x, a, b], j) => {
    const keys = Array.from({ length: 8 }, (_, k) => {
      const height = wave[k + 4 - j];
      const amplitude = j === 2 ? 0.5 + 0.43 * height : height;
      const pivot = j === 1 || j === 3 ? x : 8;
      const top = pivot + (a - pivot) * amplitude;
      const bottom = pivot + (b - pivot) * amplitude;
      return `${10 + 11 * k}%{d:path("M${x} ${top}V${bottom}")}`;
    });
    move(j + 1, keys.join(""));
  });
}
{
  const { move } = family("award", "check plus");
  move(
    1,
    "15%{transform:rotate(-13deg)}36%{transform:rotate(18deg)}52%{transform:rotate(-11deg)}72%{transform:rotate(7deg)}",
    12,
    13,
  );
}
{
  const { move } = family("baby-bottle", "clock");
  move(
    1,
    "15%{transform:translateY(2.76px)}34%{transform:translateY(-1.01px)}51%{transform:translateY(2.41px)}72%{transform:translateY(.15px)}",
    12,
    10,
  );
  move(
    2,
    "12%{transform:scaleY(.44)}33%{transform:scaleY(1.17)}54%{transform:scaleY(.73)}",
    12,
    4,
  );
}
for (const plus of [true, false]) {
  const { move } = score(plus ? "badge-plus" : "badge-minus", 2790);
  move(
    2,
    "13%{transform:rotate(-9deg) scale(.93)}33%{transform:rotate(54deg)}51%{transform:rotate(78deg) scale(.86)}71%{transform:rotate(143deg)}100%{transform:rotate(135deg)}",
    12,
    12,
  );
  move(
    1,
    plus
      ? "14%{transform:rotate(-14deg) scale(.51)}37%{transform:rotate(97deg) scale(1.13)}53%{transform:rotate(74deg) scale(.77)}72%{transform:rotate(187deg)}100%{transform:rotate(180deg)}"
      : "13%{transform:scaleX(.43)}34%{transform:translateY(-1.05px) scaleX(1.16)}51%{transform:scaleX(.66)}71%{transform:translateY(.72px) scaleX(1.07)}",
    12,
    12,
  );
}
pose(
  "arrows-transfer-up-down",
  2860,
  [
    [0, 21, 3],
    [15, 16.12, 3.88],
    [32, 21.91, 7.54],
    [49, 18.21, 2.49],
    [65, 21.36, 5.82],
    [81, 19, 2.77],
    [100, 21, 3],
  ],
  (a, b) => {
    const d = (a - 3) / 18,
      u = (21 - b) / 18;
    return [
      `M7 ${a}V${3 + 12 * d}`,
      `M20 ${b + 3}L17 ${b}L14 ${b + 3}`,
      `M10 ${a - 3}L7 ${a}L4 ${a - 3}`,
      `M7 3v${2 * d}`,
      `M7 ${3 + 6 * d}v${2 * d}`,
      `M17 ${b}V${21 - 12 * u}`,
      `M17 21v${-2 * u}`,
      `M17 ${21 - 6 * u}v${-2 * u}`,
    ];
  },
);

{
  const { move } = family("badge-percent", "check clock plus x", {
    drawing: (body) =>
      body.replace(
        /<path [^>]+\/><path [^>]+\/>/,
        '<path d="M7.5 13.65L13.65 7.5"/><circle cx="8" cy="8" r="1.3" fill="currentColor" stroke="none"/><circle cx="12.72" cy="12.72" r="1.3" fill="currentColor" stroke="none"/>',
      ),
  });
  move(
    1,
    "13%{transform:scale(.42)}32%{transform:scale(1.12)}54%{transform:scale(.69)}74%{transform:scale(1.06)}",
    10.575,
    10.575,
  );
  move(
    2,
    "14%{transform:scale(.53)}32%{transform:scale(1.23)}51%{transform:scale(.69)}74%{transform:scale(1.05)}",
  );
  move(
    3,
    "24%{transform:scale(.48)}41%{transform:scale(1.09)}63%{transform:scale(.58)}82%{transform:scale(1.04)}",
  );
  move(
    4,
    "16%{transform:rotate(-12deg)}36%{transform:rotate(51deg)}53%{transform:rotate(38deg)}74%{transform:rotate(95deg)}100%{transform:rotate(90deg)}",
    12,
    12,
  );
}
{
  // Turn the medallion edge-on as the banknote passes the reader.
  const { move } = family("banknote", "check clock down minus plus right sync up x", {
    drawing: (body) => body.replace(/ZM17 12A1[^"]+/, "Z"),
  });
  move(
    1,
    "14%{transform:translateX(-1.65px) scaleX(.62)}25%{transform:translateX(-.8px) scaleX(.35)}42%{transform:translate(.61px,-1.68px) scaleX(1.08)}61%{transform:translateX(-1px) scaleX(.36)}78%{transform:translate(-1.22px,.91px) scaleX(.9)}",
    12,
    12,
  );
  move(
    2,
    "15%{transform:scale(.46)}34%{transform:scale(1.38)}57%{transform:scale(.67)}78%{transform:scale(1.08)}",
    6,
    12,
  );
}
{
  // Project the rotating helix onto the cylinder. Shorten each diagonal
  // at the rims so that even a partially entered stripe has two safe ends.
  const y0 = 4.3,
    y1 = 13.7;
  const bars = (offset) =>
    Array.from({ length: 7 }, (_, i) => {
      const y = 7.65 + (i - 2) * 2.8 - offset;
      const clamp = (x) => Math.max(5.35, Math.min(10.35, x));
      const left = clamp(5.35 + 2 * (y - y1)),
        right = clamp(5.35 + 2 * (y - y0));
      const at = (x) => Math.max(y0, Math.min(y1, y - (x - 5.35) / 2));
      return `M${left} ${at(left)}L${right} ${at(right)}`;
    }).join("");
  const { move } = family("barber-pole", "check clock heart", {
    drawing: `<path d="M4.68 4.3H10.97M5.35 13.7V4.3a2.5 2.5 0 0 1 5 0V11M4.68 13.7H7.27"/><path d="${bars(0)}"/>`,
  });
  const speed = (t) => 5.6 * (t - Math.sin(2 * Math.PI * t) / (2 * Math.PI));
  move(
    2,
    Array.from(
      { length: 33 },
      (_, j) =>
        `${j * 3.125}%{d:path("${bars(speed(j / 32))}");animation-timing-function:linear}`,
    ).join(""),
  );
}
for (const scan of [false, true]) {
  const { move } = scan
    ? family("barcode-scanner", "check x", { separateStrokes: true })
    : family("barcode", "check plus search x");
  for (let j = 0; j < (scan ? 3 : 5); j++) {
    const t = j * 5,
      b = (scan ? 2 : 4) - j;
    move(
      scan ? j + 5 : j + 1,
      `${t + 6}%{transform:scaleY(.52)}${t + 21}%{transform:scaleY(1.08)}${b * 5 + 49}%{transform:scaleY(.43)}${b * 5 + 67}%{transform:scaleY(1.02)}`,
      scan ? 8 : 12,
      scan ? 8 : 12,
    );
  }
  if (scan)
    move(
      [1, 2, 3, 4],
      "16%{transform:scale(.84)}36%{transform:scale(1.06)}56%{transform:scale(.89)}73%{transform:scale(1.03)}",
      8,
      8,
    );
}
{
  const { carry } = family("baseball-cap", "check heart plus", {
    drawing:
      '<path d="M2 9.8V8C2 1 12.5 1 12.5 8V8.8L14 10.3Q14.7 12.45 11.8 12L2 9.8L12.5 8.8M7 2.76Q9.6 4 9.5 9.085"/>',
  });
  carry(
    "13%{transform:rotate(9deg)}34%{transform:translateY(-.83px) rotate(-16deg)}53%{transform:rotate(11deg)}73%{transform:translateY(-.52px) rotate(-7deg)}",
    6,
    8,
  );
}
{
  const { move } = family("basket", "check clock", { separateStrokes: true });
  for (const [i, x, s] of [
    [3, 4.5, 1],
    [4, 19.5, -1],
  ]) {
    move(
      i,
      `13%{transform:rotate(${s * 24}deg)}33%{transform:rotate(${-s * 37}deg)}51%{transform:rotate(${s * 17}deg)}72%{transform:rotate(${-s * 25}deg)}`,
      x,
      10,
    );
  }
}
