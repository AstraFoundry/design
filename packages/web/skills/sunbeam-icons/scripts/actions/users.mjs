import { score } from "./score.mjs";
for (const name of ["user", "user-round", "user-square"]) {
  const plain = name === "user",
    sign = name === "user-square" ? -1 : 1;
  const { move } = score(name, 2210);
  const poses = [
    [0, 0, 0, 1],
    [17, -1.68, 0.5, 0.93],
    [37, 2.25, -1.07, 1],
    [52, 1.97, -0.42, 0.97],
    [68, 0.18, 1.96, 0.81],
    [82, -0.49, -0.68, 1.03],
    [100, 0, 0, 1],
  ];
  move(
    1,
    poses
      .map(
        ([t, x, y, k]) => `${t}%{transform:translate(${sign * x}px,${y}px) scale(${k})}`,
      )
      .join(""),
  );
  // Keep the shoulders seated inside the frame through both nods.
  if (plain)
    move(
      2,
      "23%{transform:translateX(-1.31px) scale(.87,.95)}44%{transform:translateX(1.47px) scale(.89,1.18)}68%{transform:scale(.94,.71)}82%{transform:scale(1.04,1.07)}",
      12,
      21,
    );
  else
    move(
      2,
      "21%{transform:scaleY(.76)}45%{transform:scaleY(1.08)}67%{transform:scaleY(.66)}83%{transform:scaleY(1.09)}",
      12,
      20,
    );
}
{
  const { move, mask } = score("user-group", 2510);
  for (const [j, i] of [1, 5, 3].entries()) {
    const t = 8 + j * 17;
    move(
      [i, i + 1],
      `${t}%{transform:none}${t + 11}%{transform:translateY(2px) scale(.93,.83)}${t + 24}%{transform:translateY(-2.16px) scale(1.02)}${t + 34}%{transform:translateY(.69px)}${t + 47}%{transform:none}`,
      i === 1 ? 5 : i === 3 ? 19 : 12,
      13,
    );
  }
  mask("head", 5);
  mask("body", 6);
}
{
  const { move, mask } = score("users-round", 2380);
  move(
    [3, 4],
    "21%{transform:translateX(.36px) scale(.91)}45%,55%{transform:translateX(3.61px) scale(1.03)}81%{transform:translateX(-.43px) scale(.96)}",
    8.5,
    20,
  );
  move(
    [1, 2],
    "19%{transform:translate(-.4px,-1.45px)}42%,58%{transform:translate(-5.76px,1px) scale(.62);opacity:0}79%{transform:translate(-.5px,-1.61px);opacity:1}",
    17.5,
    20,
  );
  mask("head1", 3);
  mask("body1", 4);
}
{
  const { move } = score("utensils", 2290);
  for (const sign of [-1, 1]) {
    move(
      sign < 0 ? 1 : [2, 3],
      `17%{transform:translateX(${-sign * 0.51}px) rotate(${sign * 3}deg) scale(.92)}37%{transform:translateX(${-sign * 0.39}px) rotate(${-sign * 16}deg) scale(.8)}53%{transform:translateX(${-sign * 0.38}px) rotate(${-sign * 8}deg) scale(.86)}67%{transform:translateX(${-sign * 0.39}px) rotate(${-sign * 16}deg) scale(.8)}85%{transform:rotate(${sign * 3}deg) scale(.91)}`,
      sign < 0 ? 6 : 19,
      12,
    );
  }
}
{
  const { move, mask } = score("utensils-crossed", 2240);
  move(
    1,
    "17%{transform:rotate(8deg) scale(.83)}38%,55%{transform:translateX(-4.17px) rotate(-45deg) scale(.67)}76%{transform:rotate(12deg) scale(.77)}",
    12,
    12,
  );
  move(
    [2, 3],
    "21%{transform:rotate(-7deg) scale(.83)}43%,57%{transform:translateX(4.36px) rotate(45deg) scale(.71)}79%{transform:rotate(-12deg) scale(.8)}",
    12,
    12,
  );
  mask("blade", 2);
  mask("handle", 3);
}
{
  const { move, dot } = score("vacuum", 2380, { separateStrokes: true });
  const poses = [
    [0, 0],
    [18, -2.84],
    [35, 0.76],
    [57, -3.07],
    [74, 0.68],
    [100, 0],
  ];
  move(
    2,
    poses
      .map(([t, x]) => `${t}%{d:path("M5 8V5C5 1 ${12 + x} 1 ${12 + x} 5V12")}`)
      .join(""),
  );
  move(3, poses.map(([t, x]) => `${t}%{transform:translateX(${x}px)}`).join(""));
  move(
    4,
    "14%{transform:scale(1.58)}43%{transform:scale(.48)}68%{transform:scale(1.36)}",
  );
  for (const i of [0, 1]) {
    const t = 9 + 37 * i;
    dot(
      13.94,
      10,
      0.64,
      `${t}%{opacity:0}${t + 8}%{opacity:1;transform:none}${t + 17}%{opacity:0;transform:translate(-2.25px,2.31px) scale(.31)}`,
    );
  }
}
{
  const { carry, ink } = score("van", 2480);
  carry(
    "19%{transform:translateX(-2.42px) scale(.76)}41%{transform:translateX(1.44px) scale(.79)}57%{transform:translateX(3.55px) rotate(5deg) scale(.63)}72%{transform:translateX(2.48px) rotate(-3deg) scale(.75)}",
    12,
    18,
  );
  ink(
    "M3.5 20.8h16",
    "16%{opacity:0;transform:scaleX(.12)}39%{opacity:1;transform:none}71%{opacity:0;transform:translateX(-2px) scaleX(.51)}",
    12,
    20.8,
    1.37,
  );
}
{
  const { move, reveal, ink } = score("vault", 2690);
  // The combination dial follows the opening door about its left hinge.
  const swing =
    "38%{transform:none}61%,73%{transform:scaleX(.36)}89%{transform:scaleX(1.04)}";
  move(1, swing, 3, 11);
  reveal("door", swing + "30%{opacity:0}41%,81%{opacity:1}92%{opacity:0}", 3, 11);
  ink(
    "M12 8.92V10.47",
    "0%{opacity:0;transform:none}9%{opacity:1;transform:rotate(47deg)}21%{transform:rotate(151deg)}32%{opacity:1;transform:rotate(-31deg)}41%{opacity:0;transform:rotate(75deg)}",
    12,
    11,
    1.67,
  );
}
