import { score, trace } from "./score.mjs";

// Drive the graphite and the pen tip from the same knots. Pivot at
// the nib so the changing angle of the barrel cannot lift the tip off
// the line. Repeating the last vertex keeps the path interpolable.
function write(key, ms = 2830) {
  const a = score("pencil-" + key, ms);
  const inset = ["ai", "flame", "heart"].includes(key) ? 1 : 0;
  const tipX = 4 - inset,
    tipY = 20 - inset;
  const marks = [
    [3.3, 20.9],
    [5.31, 17.69],
    [6.84, 20.4],
    [9.37, 16.63],
  ];
  const beats = [17, 31, 42, 58];
  const pose = (i, angle, k) => {
    const [x, y] = marks[i];
    return `${beats[i]}%{transform:translate(${x - tipX}px,${y - tipY}px) rotate(${angle}deg) scale(${k})}`;
  };
  a.move(
    [1, 2],
    "9%{transform:translate(-.48px,-1.88px) rotate(-6deg) scale(.83)}" +
      pose(0, -9, 0.76) +
      pose(1, -7, 0.71) +
      pose(2, -17, 0.69) +
      pose(3, -18, 0.58) +
      "72%{transform:translate(1.51px,-3.1px) rotate(-5deg) scale(.68)}84%{transform:translate(-.56px,-1.39px) rotate(3deg) scale(.87)}",
    tipX,
    tipY,
  );
  const lineAt = (i) =>
    "M" + marks.map((_, j) => marks[Math.min(i, j)].join(" ")).join("L");
  const line = beats
    .map((t, i) => {
      return `${t}%{d:path("${lineAt(i)}");opacity:${i === 0 ? 0 : 1}}`;
    })
    .join("");
  a.ink(
    lineAt(marks.length - 1),
    line + "69%{opacity:1}82%,100%{opacity:0}",
    4,
    20,
    1.66,
  );
  return a;
}
{
  const { move, ink } = write("ai", 2960);
  ink(
    "M14 21v-4a2 2 0 1 1 4 0v4M14 19h4M21 15v6",
    "0%{opacity:0}11%,73%{opacity:.36}88%{opacity:0}",
    12,
    12,
    2.0833,
  );
  trace(move, 3, 16, 28);
  trace(move, 4, 46, 12);
  trace(move, 5, 60, 15);
}
{
  const { move } = write("bolt");
  move(
    3,
    "17%{transform:scale(.67)}32%{transform:translateY(-2.61px) skewX(-13deg) scale(1.2)}44%{transform:translateY(-.34px) scale(.83)}59%{transform:translateY(-1.46px) skewX(-9deg) scale(1.12)}76%{transform:scale(.93)}",
  );
}
{
  const { move } = write("code");
  for (const s of [1, -1])
    move(
      s === 1 ? 3 : 4,
      `17%{transform:translateX(${-s * 0.78}px) scale(.77)}33%{transform:translate(${s * 0.32}px,-1.71px) scale(.93,1.18)}46%{transform:translateX(${-s * 0.36}px) scale(.81)}60%{transform:translateY(-1.13px) scale(.91,1.29)}76%{transform:scaleY(.9)}`,
    );
}
{
  const { move } = write("cog", 2950);
  move(
    [3, 4, 5, 6, 7, 8, 9],
    "16%{transform:rotate(-21deg) scale(.81)}32%{transform:translate(-.42px,-.86px) rotate(86deg) scale(.91)}45%{transform:rotate(148deg) scale(.76)}59%{transform:translate(-.47px,-.6px) rotate(268deg) scale(.94)}78%{transform:rotate(313deg) scale(.87)}100%{transform:rotate(300deg)}",
    19,
    19,
  );
}
{
  const { move } = write("discount");
  trace(move, 3, 32, 29);
  for (const [i, t] of [
    [4, 44],
    [5, 17],
  ])
    move(
      i,
      `${t}%{transform:scale(.57)}${t + 14}%{transform:translateY(-.86px) scale(1.41)}${t + 29}%{transform:scale(.86)}`,
    );
}
{
  const { move } = write("dollar");
  trace(move, 3, 18, 43);
  move(
    4,
    "16%,48%{opacity:0;transform:scaleY(.52)}63%{opacity:1;transform:scaleY(1.12)}76%{transform:scaleY(.91)}",
    19,
    18,
  );
}
{
  const { move } = write("down");
  move(
    [3, 4],
    "16%{transform:translateY(-1.17px) scale(.84)}31%{transform:translateY(.44px) scale(.97)}44%{transform:translateY(-2.43px) scale(.87)}59%{transform:translateY(.27px)}73%{transform:translateY(-.87px) scale(.93)}",
    19,
    19,
  );
}
{
  const { move } = write("exclamation");
  move(
    3,
    "16%{transform:scaleY(.57)}34%{transform:translateY(-1.54px) scaleY(1.27)}46%{transform:scaleY(.82)}61%{transform:translateY(-1px) scaleY(1.36)}76%{transform:scaleY(.81)}",
  );
  move(
    4,
    "23%{transform:scale(.66)}39%{transform:translateY(-1px) scale(1.18)}53%{transform:scale(.81)}68%{transform:translateY(-.72px) scale(1.22)}",
  );
}
{
  const { move } = write("flame", 2950);
  move(
    3,
    "16%{transform:scale(.81,.71)}31%{transform:skewX(-6deg) scale(.94,1.13)}45%{transform:skewX(8deg) scale(.83,.87)}59%{transform:skewX(-4deg) scale(.84,1.19)}69%{transform:skewX(5deg) scale(.95,.84)}82%{transform:scale(.91,1.07)}",
    18,
    22,
  );
}
{
  const { move } = write("heart");
  move(
    3,
    "17%{transform:scale(.67)}31%{transform:translateY(-.74px) rotate(-8deg) scale(1.1)}46%{transform:scale(.81)}59%{transform:translate(.61px,-.55px) rotate(6deg) scale(1.02)}73%{transform:scale(.92)}",
    18,
    18,
  );
}
