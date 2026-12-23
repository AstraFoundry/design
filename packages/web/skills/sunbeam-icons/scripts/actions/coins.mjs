import { score } from "./score.mjs";
// The two faces carry the same mark. Project both faces onto the
// same ellipse. At grazing angles only the rim is visible.
for (const [name, axis, turn, tilt] of [
  ["bitcoin", "X", 1, -9],
  ["euro", "Y", -1, 6],
  ["monero", "X", -1, 9],
  ["pound", "Y", 1, -6],
  ["rupee", "Y", 1, 8],
  ["taka", "X", -1, -7],
  ["yen", "Y", -1, -8],
  ["yuan", "X", 1, 7],
]) {
  const { carry, ink } = score("coin-" + name, 2420);
  const poses = [
    [0, 0, 0],
    [13, 14, -0.64],
    [27, 68, 0.18],
    [31, 90, 0.42],
    [36, 132, 0.68],
    [46, 180, 1],
    [57, 235, 0.48],
    [63, 270, 0],
    [70, 325, -0.46],
    [81, 370, -0.74],
    [91, 355, 0.15],
    [100, 360, 0],
  ];
  carry(
    poses
      .map(([t, a, k]) => {
        const w = Math.max(0.146, Math.abs(Math.cos((a * Math.PI) / 180)));
        return `${t}%{transform:rotate(${+(tilt * k).toFixed(2)}deg) scale${axis}(${+w.toFixed(3)});animation-timing-function:${t >= 27 && t <= 70 ? "linear" : "ease-in-out"}}`;
      })
      .join(""),
    12,
    12,
  );
  const d = axis === "X" ? "M12 4V20" : "M4 12H20";
  for (const t of [31, 63])
    ink(
      d,
      `${t - 4}%{opacity:0}${t - 1}%,${t + 1}%{opacity:1;transform:rotate(${t === 31 ? tilt * 0.42 : 0}deg)}${t + 4}%{opacity:0}`,
      12,
      12,
      2.34,
    );
  const x = turn === 1 ? 2.53 : 21.47;
  ink(
    `M${x} 1.63V4.93M${x - 1.62} 3.28H${x + 1.62}`,
    "67%{opacity:0;transform:scale(.19)}78%{opacity:1;transform:none}92%{opacity:0;transform:scale(.46)}",
    x,
    3.28,
    1.54,
  );
}
for (const suit of ["clubs", "diamonds"]) {
  const { move, ink } = score(suit, 2360);
  // Deal a card, with its suit settling onto the face.
  move(
    1,
    "14%{transform:translateY(.6px) rotate(-7deg) scale(.91)}32%{transform:translateY(-1px) rotate(9deg) scale(.49)}51%,66%{transform:scale(.6)}83%{transform:rotate(-4deg) scale(1.02)}",
    12,
    12,
  );
  ink(
    "M7 2H17Q20 2 20 5V19Q20 22 17 22H7Q4 22 4 19V5Q4 2 7 2Z",
    "23%{opacity:0;transform:translate(-2px,1px) rotate(-9deg) scale(.76)}39%,65%{opacity:1;transform:none}78%{opacity:0;transform:translate(2px,-1px) rotate(9deg) scale(.79)}",
    12,
    12,
    1.83,
  );
}
{
  const { move, ink } = score("coffin", 2550);
  // Slide the lid and its engraving together. Reveal the inner
  // edge only while the lid is displaced.
  move(
    [1, 2, 3],
    "15%{transform:translateX(.82px)}37%,58%{transform:translateX(-3.28px)}71%{transform:translateX(.51px)}79%{transform:translateX(-.31px)}",
    10,
    12,
  );
  ink(
    "M13 3H8M13 21H8",
    "16%{opacity:0;transform:scaleX(.1)}34%,59%{opacity:1;transform:none}69%{opacity:0;transform:scaleX(.1)}",
    13,
    12,
    2.0833,
  );
  ink(
    "M14.6 8V12.28M13.76 15.7h.01",
    "34%{opacity:0;transform:scaleY(.39)}43%,52%{opacity:1;transform:none}63%{opacity:0;transform:scaleY(.46)}",
    14,
    12,
    1.66,
  );
}
