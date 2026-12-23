import { pose, score, trace } from "./score.mjs";
// With a more pronounced forward lean the sprinter has less room for
// the leading arm. Alternate the trailing heel and the supporting foot.
for (const sprint of [false, true]) {
  const left = sprint ? 3 : 0;
  const stride = [
    // lean, lift, back foot and knee, front knee and foot, arm swing
    [0, 0, 4, 17, 9, 18, 15, 17, 15, 21, 0],
    [0.63, -0.77, 3.34, 15.38, 8.11, 16.41, 15.37, 14.94, 18.13, 18.65, 0.82],
    [0.39, 0.28, 5.76, 18.1, 9.4, 18.24, 14.23, 17.31, 16.71, 21.09, 0.32],
    [-0.21, 0.91, 8.76, 20.68, 9.25, 18.39, 14.21, 17.24, 12.76, 20.89, -0.7],
    [0.21, -0.32, 8.71, 20.65, 9.45, 17.85, 14.42, 16.67, 12.59, 18.71, -1],
    [0.76, -0.8, 4.88, 19.63, 8.16, 17.31, 15.06, 14.49, 13.77, 18.64, 0.29],
  ];
  const beats = [0, 12, 22, 30, 37, 43, 49, 56, 62, 68, 74, 80, 87, 94, 100].map(
    (t, i) => [t, ...stride[i === 0 || i === 14 ? 0 : i === 13 ? 2 : i % 6]],
  );
  const { move } = pose(
    sprint ? "run-sprint" : "run",
    sprint ? 2340 : 2950,
    beats,
    (x, y, bx, by, kx, ky, u, v, ax, ay, w) => {
      const lean = x * (sprint ? 1.8 : 1),
        sx = 12 + lean + left,
        sy = 8 + y,
        hx = sx + 1.007,
        hy = sy - 3;
      return [
        `M${hx - 2} ${hy}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`,
        `M${bx + left} ${by}L${kx + left} ${ky}L${9.75 + left + x} ${16.5 + y}`,
        `M${ax + left} ${ay}L${u + left} ${v}L${11 + left + x} ${14 + y}L${sx} ${sy}`,
        `M${7 + left - 1.83 * w} ${12 + 1.64 * w + y}L${7 + left + 0.58 * w} ${9 - 1.52 * w + y}L${sx} ${sy}L${15 + left + 0.83 * w} ${11 - 1.24 * w + y}L${18 + left + 0.63 * w} ${12 - 4 * w + y}`,
      ];
    },
  );
  if (sprint)
    for (const j of [5, 6]) {
      const t = j === 5 ? 0 : 9;
      move(
        j,
        `${t + 11}%{transform:translateX(-.34px) scaleX(.56)}${t + 24}%{transform:translateX(${j === 5 ? -0.94 : -0.71}px) scaleX(1.19)}${t + 37}%{transform:translateX(-.44px) scaleX(.48)}${t + 53}%{transform:translateX(${j === 5 ? -1.17 : -0.57}px) scaleX(1.02)}${t + 68}%{transform:scaleX(.51)}${t + 79}%{transform:scaleX(1.08)}`,
      );
    }
}
{
  const { carry, ink } = score("roller-skate", 2740);
  carry(
    "16%{transform:translate(-2.43px,1.32px) rotate(-9deg) scale(.77)}32%{transform:translate(-1px,-1.53px) rotate(-19deg) scale(.94)}47%{transform:translate(2.38px,-2.17px) rotate(8deg) scale(.8)}58%{transform:translate(3.32px,1.46px) rotate(4deg) scale(.73)}74%{transform:translate(.38px,1.26px) rotate(-7deg) scale(.94)}",
    12,
    12,
  );
  ink(
    "M4 22H19",
    "11%{opacity:0;transform:translateX(4px) scaleX(.24)}28%{opacity:.58;transform:translateX(-1px)}45%{opacity:0;transform:translateX(-5px) scaleX(.41)}55%{opacity:.6;transform:translateX(3px) scaleX(.62)}73%{opacity:0;transform:translateX(-4px) scaleX(.47)}",
    12,
    22,
    1.54,
  );
}
{
  // The first car runs down the bank. The second follows it through
  // the same corner with a delay, then they climb back into position.
  const { move } = score("rollercoaster", 3190);
  move(
    7,
    "13%{transform:translate(1.32px,-1.42px) rotate(12deg) scale(.87)}30%{transform:translate(-3.79px,5.06px) rotate(-27deg) scale(.77)}45%{transform:translate(-5.41px,8.52px) rotate(-17deg) scale(.55)}57%{transform:translate(-4.95px,7.17px) rotate(-33deg) scale(.74)}78%{transform:translate(-2.21px,2.45px) rotate(-17deg) scale(.86)}87%{transform:translate(.45px,-.36px) rotate(4deg)}",
    9,
    7.71,
  );
  move(
    6,
    "13%{transform:translateX(1.45px) scale(.82)}29%{transform:translate(-3.16px,.17px) rotate(-14deg)}47%{transform:translate(-8.34px,3.26px) rotate(-49deg) scale(.82)}58%{transform:translate(-9.41px,4.54px) rotate(-50deg) scale(.74)}73%{transform:translate(-4.86px,.98px) rotate(-28deg) scale(.85)}86%{transform:translateX(.56px) scale(.91)}",
    17.5,
    4.5,
  );
}
{
  const { dot, carry } = score("rugby", 2920);
  carry(
    "15%{transform:translateY(.97px) scale(.87)}41%{transform:scale(1.07,.89)}53%{transform:scale(.95,1.04)}71%{transform:scale(1.03,.92)}",
    12,
    12,
  );
  dot(
    12,
    6,
    1.29,
    "13%{opacity:0;transform:translate(-6px,2px) rotate(-67deg) scale(.41,.66)}31%{opacity:1;transform:translate(-2.38px,.41px) rotate(36deg) scale(.92,1.43)}49%{transform:translate(1px,-2.72px) rotate(183deg) scale(.84,1.25)}63%{opacity:1;transform:translate(2px,-2.13px) rotate(296deg) scale(.71,.91)}77%{opacity:0;transform:translate(2.1px,-.47px) rotate(381deg) scale(.29)}",
  );
}
{
  const { move, carry } = score("rv-truck", 2990);
  carry(
    "17%{transform:translate(-2.42px,1.42px) rotate(-4deg) scale(.79)}35%{transform:translate(-.46px,-1.13px) rotate(-11deg) scale(.92)}53%{transform:translate(2.86px,1.31px) rotate(7deg) scale(.77)}72%{transform:translate(.93px,-.73px) rotate(-3deg) scale(.92)}",
    12,
    12,
  );
  move(
    7,
    "15%{transform:scaleX(.62)}36%{transform:translateX(-1.45px) scaleX(.86)}51%{transform:translateX(1.82px) scaleX(.71)}65%{transform:translateX(-.61px)}78%{transform:scaleX(.91)}",
    11,
    7,
  );
}
{
  const { carry, move } = score("scooter-electric", 2590);
  carry(
    "15%{transform:translate(-1.92px,1.11px) scale(.83)}36%{transform:translate(-.62px,-1.42px) rotate(-16deg) scale(.91)}55%{transform:translate(2.8px,.72px) scale(.79)}74%{transform:translate(.38px,-.87px) rotate(-7deg) scale(.93)}",
    12,
    12,
  );
  trace(move, 4, 14, 28);
}
