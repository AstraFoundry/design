import { pose, score, trace } from "./score.mjs";
{
  // Project the equator and the central ridge from the same moving
  // point. Keep both poles and both tips fixed to the outer diamond.
  pose(
    "octahedron",
    2910,
    [
      [0, 12, 15],
      [15, 9, 13.6],
      [34, 14.4, 9.31],
      [53, 16.3, 13.13],
      [73, 10.3, 16.42],
      [88, 12.7, 14.42],
      [100, 12, 15],
    ],
    (x, y) => [`M2 12L${x} ${y}L22 12`, `M12 2.12L${x} ${y}L12 21.88`],
    [2, 3],
  );
}
{
  // Transfer weight to the cane, step, then swing the cane forward.
  const { move } = pose(
    "old",
    2960,
    [
      [0, 0, 0, 11, 21, 5, 21, 0],
      [15, -0.5, 0.36, 10, 21, 5, 21, -0.76],
      [32, 0.35, -0.21, 8, 21, 7.33, 19.36, -0.76],
      [46, 1, 0.12, 8.71, 21, 11.92, 21, -0.76],
      [61, 1.4, -0.23, 9.41, 19.34, 12, 21, 1.5],
      [76, 0.81, 0.28, 12.07, 21, 6.48, 20.43, 1.5],
      [100, 0, 0, 11, 21, 5, 21, 0],
    ],
    (x, y, l, a, r, b, c) => [
      `M${l} ${a}L${x + 10} ${17 + y}L${8 + x} ${14 + y}V${8 + y}`,
      `M${x + 5} ${14 + y}l-1 -3l4 -3l3 2L${14 + c} 10.5`,
      `M${7 + x} ${17 + y}L${r} ${b}`,
      `M${16 + c} 21v-8.5a1.5 1.5 0 0 1 3 0v.5`,
    ],
    [1, 2, 4, 5],
  );
  move(
    3,
    "15%{transform:translate(-.5px,.36px)}32%{transform:translate(.35px,-.21px)}46%{transform:translate(1px,.12px)}61%{transform:translate(1.4px,-.23px)}76%{transform:translate(.81px,.28px)}",
  );
}
{
  const { move, carry } = score("olympic-torch", 2630);
  carry(
    "17%{transform:rotate(-8deg) scale(.96)}41%{transform:rotate(12deg) scale(.93)}61%{transform:rotate(-6deg) scale(.94)}78%{transform:rotate(4deg)}",
    12,
    12,
  );
  move(
    2,
    "13%{transform:skewX(-22deg) scale(1.1,.64)}28%{transform:skewX(23deg) scale(.86,1.09)}41%{transform:skewX(-14deg) scale(1.13,.69)}55%{transform:skewX(19deg) scale(.84,1.12)}73%{transform:skewX(-11deg) scale(.97,.84)}",
    12,
    8,
  );
}
{
  const { move, ink } = score("olympics", 2780);
  const guide = [
    [3, 9],
    [15, 9],
    [9, 9],
    [6, 15],
    [12, 15],
  ]
    .map(([x, y]) => `M${x} ${y}a3 3 0 1 0 6 0a3 3 0 1 0 -6 0`)
    .join("");
  ink(guide, "0%{opacity:0}11%,77%{opacity:.36}92%{opacity:0}", 12, 12, 2.0833);
  for (const [i, j] of [1, 4, 3, 5, 2].entries()) {
    const t = i * 8;
    trace(move, j, 16 + t, 25, j > 3);
  }
}
// Closed paths keep both ellipses intact. Opposite phases and the same
// direction keep the two satellites apart at all four crossings.
for (const both of [false, true]) {
  const { move, dot, carry } = score(
    both ? "orbits" : "orbit-vertical",
    both ? 2990 : 2830,
  );
  carry(
    "18%{transform:rotate(-13deg)}46%{transform:rotate(16deg)}71%{transform:rotate(-8deg)}",
    12,
    12,
    { includeExtras: true },
  );
  for (const horizontal of both ? [true, false] : [false]) {
    const rx = horizontal ? 9 : 5,
      ry = horizontal ? 5 : 9;
    const point = (v) => Number(v.toFixed(3));
    const frames = Array.from({ length: 33 }, (_, i) => {
      const p = i / 32,
        phase = 2 * Math.PI * p,
        turn = phase - 0.86 * Math.sin(phase) + (horizontal ? Math.PI : 0);
      const x = point(rx * Math.cos(turn)),
        y = point(ry * Math.sin(turn));
      const alpha = Math.min(1, i / 4, (32 - i) / 4);
      return `${p * 100}%{opacity:${alpha};transform:translate(${x}px,${y}px);animation-timing-function:linear}`;
    });
    dot(12, 12, 1.86, frames.join(""));
  }
  move(
    both ? 1 : 2,
    "15%{transform:scale(.72)}32%{transform:scale(.94)}50%{transform:scale(.72)}66%{transform:scale(.89)}81%{transform:scale(.72)}",
    12,
    12,
  );
}
{
  const { move, ink } = score("oval-vertical", 2620);
  move(
    1,
    "14%{transform:scale(.79,1.16)}37%{transform:scale(.18,1.34)}57%{transform:scale(1.08,.89)}72%{transform:scale(.76,1.15)}",
    12,
    12,
  );
  ink(
    "M12 6v12",
    "12%{opacity:0;transform:translateX(-5px) scaleY(.68)}35%{opacity:.73;transform:translateX(-.7px)}48%{opacity:0;transform:translateX(4px) scaleY(.81)}",
    12,
    12,
    1.61,
  );
}
for (const s of [1, -1]) {
  const { move } = score("package-" + (s === 1 ? "export" : "import"), 2620);
  move(
    [1, 2, 3, 4],
    `15%{transform:translateX(${-s * 0.47}px) scale(.93,.89)}34%{transform:translate(-1.56px,-1.62px) scale(.8)}53%{transform:translate(-.88px,-.72px) scale(.89)}72%{transform:translateX(-.47px) scale(.95,.93)}`,
    12,
    12,
  );
  move(
    [5, 6],
    `14%{transform:translateX(${-s * 0.55}px) scale(.74);opacity:1}32%{transform:translate(${s * 0.88}px,-1.04px) scale(.84);opacity:1}42%{transform:translateX(${s * 2.42}px) scale(.38);opacity:0}45%{transform:translateX(${-s * 2.14}px) scale(.33);opacity:0}61%{transform:translate(${s * 0.85}px,-.51px) scale(.91);opacity:1}76%{transform:translateX(${-s * 0.16}px) scale(.89)}`,
    18.5,
    18,
  );
}
// The three boxes share edges. Compress the lower tier first, so the
// top carton clears it before lifting away and settling back on it.
{
  const { move } = score("packages", 2860);
  move(
    [1, 2, 3, 4, 5, 6],
    "15%{transform:scale(1,.77)}34%{transform:scale(.97,.96)}52%{transform:scale(1,.87)}65%{transform:scale(.97,.71)}81%{transform:scale(1,.96)}",
    12,
    22,
  );
  move(
    [7, 8, 9],
    "15%{transform:translateY(2.65px) scale(1,.81)}34%{transform:translateY(-.55px) scale(.76,.74)}52%{transform:translateY(.41px) scale(.84,.76)}65%{transform:translateY(3.34px) scale(1,.73)}81%{transform:translateY(.46px) scale(1,.95)}",
    12,
    13.5,
  );
}
{
  const { move } = score("page-break", 2580);
  for (const [list, s] of [
    [[1, 4], -1],
    [[2], 1],
  ])
    move(
      list,
      `16%{transform:translateY(${-s * 1.28}px)}35%{transform:translateY(${s * 1.39}px) rotate(${s * 5}deg) scale(.91)}56%{transform:translateY(${s * 0.93}px) rotate(${-s * 4}deg) scale(.97)}77%{transform:translateY(${-s * 0.64}px)}`,
      12,
      s === 1 ? 20 : 6,
    );
  trace(move, 3, 22, 43);
}
{
  const { carry, ink } = score("paint", 2890);
  carry(
    "13%{transform:translate(-1px,1.43px) scale(.92,.88)}32%{transform:translate(-1.35px,-1.25px) scale(.9,.92)}54%{transform:translate(-.51px,4.01px) scale(1,.64)}71%{transform:translate(-.61px,-.74px) scale(.95,.94)}",
    12,
    12,
  );
  ink(
    "M6 3.4H16M6 6.4H16M6 9.4H16",
    "34%{opacity:0;transform:scaleY(.16)}53%{opacity:.45;transform:scaleY(.91)}72%{opacity:0;transform:scaleY(.15)}",
    11,
    3.4,
    2.49,
  );
}
for (const horiz of [true, false]) {
  const { move, ink } = score("panorama-" + (horiz ? "horizontal" : "vertical"), 2890);
  const axis = horiz ? "X" : "Y";
  move(
    1,
    `15%{transform:scale${axis}(.82)}34%{transform:scale${axis}(1.11)}56%{transform:scale${axis}(.93)}75%{transform:scale${axis}(1.04)}`,
  );
  ink(
    horiz ? "M12 7v10" : "M7 12h10",
    `8%{opacity:0;transform:translate${axis}(-5px)}23%{opacity:.58;transform:translate${axis}(-4px)}48%{transform:translate${axis}(4.88px)}62%{transform:translate${axis}(3px)}73%{opacity:.58;transform:translate${axis}(-3.3px)}84%{opacity:0;transform:translate${axis}(-5px)}`,
    12,
    12,
    1.71,
  );
}
{
  const { carry, move } = score("paper-bag", 2680);
  carry(
    "14%{transform:translateY(1px) scale(1.05,.79)}33%{transform:translateY(-1.21px) rotate(-7deg) scale(.93,.95)}49%{transform:translateY(.65px) rotate(6deg) scale(1,.91)}65%{transform:translateY(-.52px) rotate(-3deg)}",
    12,
    12,
  );
  move(
    2,
    "14%{transform:scale(.73)}33%{transform:translate(-1px,-2.29px) scale(.81)}49%{transform:translate(.73px,1.22px)}65%{transform:translate(-.53px,-1px)}",
  );
  move(
    4,
    "14%{transform:scaleX(.67)}35%{transform:scaleX(1.69)}51%{transform:scaleX(.89)}68%{transform:scaleX(1.24)}",
  );
}
{
  const { move, ink } = score("parking-meter", 2670);
  ink(
    "M12 9V6.48",
    "12%{opacity:0;transform:rotate(-76deg)}24%{opacity:1;transform:rotate(-53deg)}43%{transform:rotate(58deg)}56%{transform:rotate(42deg)}70%{opacity:1;transform:rotate(73deg)}83%{opacity:0;transform:rotate(77deg)}",
    12,
    9,
    1.68,
  );
  move(
    5,
    "15%{transform:scaleY(.51)}32%{transform:scaleY(1.26)}54%{transform:scaleY(.63)}68%{transform:scaleY(1.15)}",
    12,
    12,
  );
}
