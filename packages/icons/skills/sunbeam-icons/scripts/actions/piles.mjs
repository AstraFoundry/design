import { pose, score, trace } from "./score.mjs";
import outline from "../data/outline.json" with { type: "json" };
for (const h of [false, true]) {
  // Extend the solid edge two units past the thumb. Keep the dashed
  // half on its original side as the thumb traverses the panel.
  pose(
    h ? "square-toggle-horizontal" : "square-toggle",
    2760,
    [
      [0, 12],
      [14, 8.13],
      [34, 13.12],
      [49, 11.9],
      [67, 7.14],
      [84, 13.46],
      [100, 12],
    ],
    (n) =>
      h
        ? [`M22 ${n}H2`, `M4 ${n + 2}V6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2V${n + 2}`]
        : [`M${n} 2V22`, `M${n + 2} 20H6a2 2 0 0 1 -2 -2V6a2 2 0 0 1 2 -2H${n + 2}`],
  );
}
for (const suffix of ["", "-diagonal", "-selected"]) {
  const w = suffix ? 12 : 13;
  // Only the exposed edges of the rear tile are drawn. Derive the two
  // ends from the front tile's actual left and top edges.
  pose(
    "squares" + suffix,
    2850,
    [
      [0, 8, 8],
      [17, 9.31, 7.76],
      [36, 7.57, 9.41],
      [54, 9.42, 8.43],
      [71, 7.71, 7.64],
      [84, 8.41, 8.61],
      [100, 8, 8],
    ],
    (x, y) => {
      const a = 24 - w - x,
        b = 24 - w - y;
      const front = `M${x} ${y + 2}a2 2 0 0 1 2 -2h${w - 4}a2 2 0 0 1 2 2v${w - 4}a2 2 0 0 1 -2 2h-${w - 4}a2 2 0 0 1 -2 -2V${y + 2}`;
      const rear = `M${a + w} ${y}V${b + 2}a2 2 0 0 0 -2 -2h-${w - 4}a2 2 0 0 0 -2 2v${w - 4}a2 2 0 0 0 2 2H${x}`;
      const diag = `M${x + 0.586} ${y + 11.414}l10.828 -10.828`;
      if (!suffix) return [front, rear];
      if (suffix === "-diagonal") return [front, rear, diag];
      return [
        front,
        `M${x} ${y + 6.5}l6.5 -6.5`,
        `M${x + 5.5} ${y + 12}l6.5 -6.5`,
        diag,
        rear,
      ];
    },
  );
}
{
  pose(
    "stack",
    2700,
    [
      [0, 0, 0],
      [16, 1.51, 0.81],
      [36, -4.36, 1.74],
      [52, -1.16, 0.87],
      [69, -2.52, 0.64],
      [84, 0.34, 0.53],
      [100, 0, 0],
    ],
    (dy, z) => [`M12 ${6 + dy}l-8 4l8 4l8 -4Z`, `M4 ${14 + z}l8 4l8 -4`],
  );
}
for (const pop of [true, false]) {
  const { move } = score(pop ? "stack-pop" : "stack-push", 2640);
  move(
    [1, 2],
    pop
      ? "15%{transform:translateY(1px) scale(.87)}32%{transform:translateY(-1.21px) scale(1.07,.82)}49%{transform:translateY(.83px) scale(.96)}67%{transform:translateY(-.61px) scale(.91)}"
      : "16%{transform:translateY(-.67px) scale(1.06,.91)}36%{transform:translateY(2.11px) scale(1.14,.78)}55%{transform:translateY(.44px) scale(.91)}71%{transform:translateY(1.14px) scale(1.06,.87)}",
    12,
    15,
  );
  move(
    [3, 4],
    pop
      ? "15%{transform:translateY(1.73px) scale(.73)}34%{transform:translateY(-1.53px) scale(.94)}53%{transform:translateY(.56px) scale(.89)}71%{transform:translateY(-1.34px) scale(.76)}"
      : "16%{transform:translateY(-1.11px) scale(.88)}36%{transform:translateY(2.77px) scale(1.08,.84)}53%{transform:translateY(-.77px) scale(.91)}71%{transform:translateY(1.11px) scale(.84)}",
    12,
    8,
  );
}
{
  const { dot, carry } = score("stairs", 3090);
  carry(
    "5%{transform:none}19%,76%{transform:translateY(2.46px) scaleY(.84)}91%{transform:none}",
    12,
    12,
  );
  dot(
    4,
    17,
    1.19,
    "6%{opacity:0;transform:scale(.38)}15%{opacity:1;transform:none}23%{transform:translate(.16px,-4.37px)}30%{transform:translate(5px,-3.49px)}39%{transform:translate(5.17px,-8.61px)}46%{transform:translate(10px,-7.69px)}55%{transform:translate(10.17px,-12.86px)}64%{transform:translate(15px,-11.67px)}74%{opacity:1;transform:translate(15.27px,-12.23px)}83%{opacity:0;transform:translate(16.8px,-14.46px) scale(.41)}",
  );
}
for (const up of [false, true]) {
  const { move } = score(up ? "step-out" : "step-into", 2470);
  move(
    [1, 2, 3],
    up
      ? "17%{transform:translateY(3.1px) scale(.83,.66)}34%{transform:translateY(-.78px) scale(1.08,.94)}51%{transform:translateY(1.73px) scale(.91,.81)}68%{transform:translateY(-.56px) scale(.96)}"
      : "15%{transform:translateY(-.77px) scale(.91,.83)}33%{transform:translateY(3.66px) scale(1.08,.61)}51%{transform:translateY(-.77px) scale(.93)}68%{transform:translateY(2.13px) scale(.89,.84)}",
    12,
    9,
  );
  move(
    4,
    up
      ? "14%{transform:scale(.59)}28%{transform:scale(1.52)}47%{transform:scale(.76)}71%{transform:scale(1.12)}"
      : "16%{transform:scale(1.19)}35%{transform:scale(.58)}51%{transform:scale(1.43)}68%{transform:scale(.74)}",
  );
}
for (const n of ["stroke-curved", "stroke-dynamic", "stroke-straight", "sum"]) {
  const { move, ink } = score(n, n === "sum" ? 2930 : 2540);
  ink(
    outline[n].split('"')[1],
    "0%{opacity:0}12%,77%{opacity:.36}88%{opacity:0}",
    12,
    12,
    2.0833,
  );
  trace(move, 1, 17, n === "stroke-straight" ? 44 : 61, n === "sum");
}
