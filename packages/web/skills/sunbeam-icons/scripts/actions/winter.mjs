import { score, pose } from "./score.mjs";
const round = (x) => +x.toFixed(3);
// The hoop alternates its leading rim while the hips counterbalance.
// Keep the feet planted and leave the rear arc open behind the spine.
pose(
  "hula-hoop",
  2760,
  [
    [0, 12, 0, 0],
    [13, 10.4, -1.42, 1.23],
    [25, 12, 0, -0.3],
    [36, 13.64, 1.63, -1.32],
    [49, 12, 0, 0.51],
    [61, 10.6, -1.28, 1.21],
    [76, 13.44, 1.42, -0.95],
    [89, 11.53, -0.48, 0.41],
    [100, 12, 0, 0],
  ],
  (hip, sway, tilt) => {
    const x = round(12 - sway * 0.47),
      c = round(hip + sway),
      l = round(13 - tilt),
      r = round(13 + tilt);
    return [
      `M${x - 2} 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`,
      `M4 ${6 + tilt}L${x - 6} 7.5L${x} 8L${x + 6} 7.5L20 ${6 - tilt}`,
      `M8 21L${hip} 13L16 21M${hip} 13L${x} 8`,
      `M${hip - 3.5} 11Q${c - 7} 11 ${c - 7} ${l}C${c - 7} ${l + 3.4} ${c + 7} ${r + 3.4} ${c + 7} ${r}Q${c + 7} 11 ${hip + 3.5} 11`,
    ];
  },
);
{
  const { carry, ink } = score("ice-skating", 2650);
  carry(
    "14%{transform:translate(-1.51px,.82px) rotate(-4deg) scale(.91)}32%{transform:translate(.83px,-2.21px) rotate(-16deg) scale(.88)}46%{transform:translate(1.77px,-.9px) rotate(7deg) scale(.86)}61%{transform:translate(1.2px,.76px) scale(.98)}81%{transform:translate(-1.41px,.76px) rotate(-2deg) scale(.93)}",
    12,
    12,
  );
  ink(
    "M2.1 22H18",
    "8%,50%{opacity:0;transform:scaleX(.04)}22%,65%{opacity:1;transform:scaleX(.97)}37%,85%{opacity:0;transform:scaleX(.45)}",
    3,
    22,
    1.5,
  );
}
pose(
  "iceberg",
  2670,
  [
    [0, 0, 0, 10],
    [18, -1.46, 1.74, 11.8],
    [38, 1.68, -1.5, 8.11],
    [58, -1.1, 0.71, 10.93],
    [77, 0.77, -0.76, 9.51],
    [100, 0, 0, 10],
  ],
  (tilt, lift, y) => [
    `M19 ${y}L${17 - tilt} ${19 + lift * 0.37}L${13 - tilt} ${22 + lift * 0.35}L10 ${17 + lift}L7 16L5 ${y}L${7 + tilt} ${5 + lift}L${10 + tilt} ${3 + lift}L${13 + tilt} ${6 + lift}L${17 + tilt} ${7 + lift}Z`,
    `M2.5 ${y}H21.5`,
  ],
);
{
  const { carry, move } = score("jetpack", 2560);
  carry(
    "16%{transform:translateY(1px) scale(.93)}35%{transform:translateY(-1.38px) rotate(-8deg) scale(.91)}51%{transform:translateY(-.74px) rotate(5deg) scale(.93)}69%{transform:translateY(-1.15px) rotate(-3deg)}84%{transform:translateY(.38px)}",
    12,
    12,
  );
  for (const [j, x] of [
    [3, 7],
    [4, 17],
  ]) {
    const t = j === 3 ? 9 : 14;
    move(
      j,
      `${t}%{transform:scale(1.2,.47)}${t + 14}%{transform:scale(.88,1.29)}${t + 22}%{transform:scale(1.07,.7)}${t + 32}%{transform:scale(.87,1.46)}${t + 42}%{transform:scale(1.15,.85)}${t + 53}%{transform:scale(.93,1.31)}${t + 67}%{transform:scale(.91,.65)}`,
      x,
      16,
    );
  }
}
{
  const { carry, ink } = score("jetski", 2710);
  carry(
    "16%{transform:translate(-1.56px,1.12px) rotate(5deg) scale(.89)}34%{transform:translate(.25px,-2.38px) rotate(-17deg) scale(.9)}49%{transform:translate(1.32px,-1.2px) rotate(8deg) scale(.88)}63%{transform:translate(.69px,.63px) rotate(2deg) scale(.91)}77%{transform:translate(-.52px,-1.14px) rotate(-7deg)}",
    12,
    12,
  );
  for (const t of [14, 53])
    ink(
      "M4 21.8q2-1.1 4 0t4 0t4 0",
      `${t}%{opacity:0;transform:translateX(4px) scaleX(.4)}${t + 15}%{opacity:1;transform:none}${t + 31}%{opacity:0;transform:translateX(-2px)}`,
      12,
      22,
      1.62,
    );
}
{
  const { move } = score("kayak", 2770);
  move(
    [1, 2, 3],
    "16%{transform:rotate(-21deg) scale(.77)}34%{transform:translate(1px,-.83px) rotate(24deg) scale(.76)}51%{transform:rotate(5deg) scale(.94)}68%{transform:translate(-.88px,.68px) rotate(-24deg) scale(.76)}82%{transform:rotate(9deg) scale(.88)}",
    12,
    12,
  );
  move(
    [4, 5, 6],
    "16%{transform:translate(-.42px,.42px) scale(.91)}34%{transform:translate(.98px,-.74px) scale(.88)}51%{transform:rotate(4deg) scale(.93)}68%{transform:translate(.73px,-.8px) scale(.91)}82%{transform:scale(.94)}",
    12,
    12,
  );
}
// Kicking foot, knee and bent arms share the same hip and shoulder.
// Tuck before the strike and recoil before planting the foot.
pose(
  "karate",
  2580,
  [
    [0, 3, 9, 7.5, 10, 12, 13, 16, 7.5, 8, 4.5, 20, 11],
    [17, 8, 17, 6, 12, 11, 14, 13, 9, 6, 7, 19, 10],
    [33, 1.75, 6, 6.4, 8.6, 12.5, 12, 16.5, 8.7, 9.6, 3.8, 21.7, 11],
    [43, 2.1, 6.5, 6.9, 9, 12.5, 12.5, 16, 8.5, 9, 4, 21, 11.5],
    [59, 8.3, 16, 6, 11, 11.5, 14, 13, 8.5, 6, 6, 19, 10],
    [76, 3.2, 11, 7.4, 11, 12, 13, 15.4, 7.5, 8, 5, 20.4, 11],
    [100, 3, 9, 7.5, 10, 12, 13, 16, 7.5, 8, 4.5, 20, 11],
  ],
  (x, y, k, l, h, v, s, t, u, w, a, b) => [
    `M${x} ${y}L${k} ${l}L${h} ${v}L13 21M${h} ${v}L${s} ${t}`,
    `M${u} ${w}L${s - 4} ${t - 1}L${s} ${t}L${a} ${b}L${a - 2} ${b + 3.5}`,
    `M${s - 1} ${t - 2.65}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`,
  ],
);
