import { family, symbol } from "./badges.mjs";
import { score, trace } from "./score.mjs";

family("album", "x");
{
  const { move } = symbol("lock");
  // Lift the open end around the right foot. Keep that foot on
  // the top edge of the lock throughout the return.
  move(
    2,
    "13%{transform:rotate(-9deg) scaleY(.68)}34%,46%{transform:rotate(41deg)}61%{transform:rotate(-4deg) scaleY(.76)}72%{transform:rotate(8deg)}",
    13.2,
    11.5,
  );
}
{
  const { move } = symbol("info");
  move(
    1,
    "12%{transform:scale(.46)}31%{transform:translateY(-.6px) scale(1.27)}48%{transform:translateY(.41px) scale(.71)}67%{transform:translateY(-.28px) scale(1.16)}",
  );
  trace(move, 2, 21, 35);
}
{
  const { move } = symbol("sparkle");
  move(
    1,
    "13%{transform:rotate(-19deg) scale(.49)}31%{transform:rotate(54deg) scale(1.06)}47%{transform:rotate(101deg) scale(.63)}69%{transform:rotate(192deg) scale(1.03)}100%{transform:rotate(180deg)}",
    12,
    12,
  );
}
{
  const { move } = symbol("sync");
  move(
    [1, 2],
    "11%{transform:rotate(-21deg) scale(.81)}34%{transform:rotate(108deg) scale(.93)}56%{transform:rotate(243deg) scale(.82)}74%{transform:rotate(379deg)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
}
for (const dir of ["up", "right"]) {
  const { move } = symbol(dir);
  const p = dir === "up" ? -1 : 1;
  move(
    [1, 2],
    [
      [14, -0.49, 0.71],
      [33, 0.85, 0.84],
      [47, -0.31, 0.9],
      [66, 0.57, 0.94],
      [82, -0.23, 0.97],
    ]
      .map(
        ([t, d, k]) =>
          `${t}%{transform:translate${p < 0 ? "Y" : "X"}(${d * p}px) scale(${k})}`,
      )
      .join(""),
    12,
    12,
  );
}
{
  const { move } = family("antenna", "off");
  for (const [i, t] of [
    [1, 0],
    [2, 9],
  ]) {
    move(
      i,
      `${t + 5}%{transform:scale(.84);opacity:.75}${t + 19}%{transform:scale(1.06);opacity:1}${t + 41}%{transform:scale(.83);opacity:.69}${t + 63}%{transform:scale(1.04);opacity:1}${t + 78}%{transform:none}`,
      12,
      9,
    );
  }
  move(
    4,
    "15%{transform:scale(1.37)}32%{transform:scale(.64)}49%{transform:scale(1.21)}65%{transform:scale(.82)}",
  );
}
{
  const { move } = family("app-window", "cog lock plus x");
  move(
    1,
    "15%{transform:translateY(-1.82px)}34%{transform:translateY(1.71px)}51%{transform:translateY(.41px)}69%{transform:translateY(1.46px)}",
  );
}
{
  const { move } = family("apple", "check heart plus");
  move(
    2,
    "13%{transform:rotate(-16deg) scale(.71)}33%{transform:rotate(17deg) scale(1.07)}48%{transform:rotate(-23deg) scale(.78)}68%{transform:rotate(11deg) scale(1.02)}82%{transform:rotate(-6deg)}",
    15.66,
    5.69,
  );
}
{
  const { move } = family("arcade-machine", "star", { separateStrokes: true });
  move(
    4,
    "12%{transform:translateX(-1.24px)}29%{transform:translate(1.65px,-.52px)}46%{transform:translate(-1.04px,.21px)}61%{transform:translateX(1.57px)}78%{transform:translate(-.67px,-.51px)}",
  );
  move(
    2,
    "15%{transform:scaleX(.52)}33%{transform:scaleX(1.13)}52%{transform:scaleX(.63)}72%{transform:scaleX(.89)}",
    5,
    7,
  );
}
for (const standalone of [false, true]) {
  const { move } = standalone
    ? score("archive-x", 2740)
    : family(
        "archive",
        "alert check clock cog down info lock minus plus right search sparkle star sync up",
        {
          drawing:
            '<g transform="translate(.5 .5) scale(.625)" stroke-width="2"><path d="M8.25 12H12.35"/><path d="M4 7V18A3 3 0 0 0 7 21H11.5M20 11.5V7"/><rect x="3" y="3" width="18" height="4" rx="2"/></g>',
        },
      );
  const end = standalone ? 11.85 : 11.5;
  const frames = [
    [0, 7],
    [13, 8.65],
    [34, 5.74],
    [52, 8.21],
    [71, 6.08],
    [85, 7.36],
    [100, 7],
  ];
  // The lid and both sidewalls use precisely the same contact height.
  move(
    standalone ? 1 : 3,
    frames.map(([t, y]) => `${t}%{transform:translateY(${y - 7}px)}`).join(""),
    12,
    7,
  );
  move(
    2,
    frames
      .map(([t, y]) => `${t}%{d:path("M4 ${y}V18A3 3 0 0 0 7 21H${end}M20 ${end}V${y}")}`)
      .join(""),
  );
  if (!standalone)
    move(
      1,
      frames.map(([t, y]) => `${t}%{transform:translateY(${(y - 7) * 0.8}px)}`).join(""),
      12,
      12,
    );
}
{
  const { move } = family("armchair", "check plus");
  move(
    1,
    "16%{transform:scaleY(.61)}35%{transform:scaleY(1.12)}52%{transform:scaleY(.74)}69%{transform:scaleY(1.06)}",
    12,
    10,
  );
  move(
    2,
    "16%{transform:scaleY(.71)}35%{transform:scaleY(1.34)}52%{transform:scaleY(.89)}69%{transform:scaleY(1.17)}",
    12,
    18,
  );
}
