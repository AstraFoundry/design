import { score } from "./score.mjs";
{
  const { move } = score("tab-group", 2230);
  const poses = [
    [0, 10, 16],
    [23, 5.5, 13],
    [42, 6, 11],
    [61, 12, 18],
    [79, 8, 15],
    [100, 10, 16],
  ];
  move(1, poses.map(([t, x]) => `${t}%{d:path("M${x} 4V10H22")}`).join(""));
  move(2, poses.map(([t, , x]) => `${t}%{d:path("M${x} 4L${x} 10")}`).join(""));
}
{
  const { move } = score("table", 2270);
  move(
    3,
    "23%{transform:translateX(-4.32px)}45%{transform:translateX(3.65px)}73%{transform:translateX(3.36px)}88%{transform:translateX(-.61px)}",
  );
  move(1, "31%{transform:translateY(1.3px)}55%,71%{transform:translateY(-2.46px)}");
  move(2, "38%{transform:translateY(2px)}62%,78%{transform:translateY(-3px)}");
}
{
  const { move } = score("table-of-contents", 2310, { separateStrokes: true });
  for (let i = 1; i <= 3; i++) {
    const t = 3 + (i - 1) * 24;
    move(
      i + 3,
      `${t}%{transform:none}${t + 12}%{transform:scaleX(.49)}${t + 27}%{transform:none}`,
      13,
      3 + (i - 1) * 9,
    );
    move(
      i,
      `${t + 7}%{transform:none}${t + 18}%{transform:translateX(-2.6px)}${t + 32}%{transform:none}`,
    );
  }
}
{
  const { carry, ink } = score("tablet", 2430);
  carry(
    "14%{transform:rotate(-7deg) scale(.86)}37%{transform:rotate(93deg) scale(.91)}49%,65%{transform:rotate(90deg)}84%{transform:rotate(-5deg) scale(.86)}",
    12,
    12,
  );
  for (const i of [0, 1]) {
    const t = 35 + 7 * i;
    ink(
      `M8 ${10 + i * 4}h${i ? 4 : 6}`,
      `${t}%{opacity:0;transform:scaleX(.05)}${t + 12}%,63%{opacity:1;transform:none}75%{opacity:0}`,
      9,
      10 + i * 4,
      1.8,
    );
  }
}
{
  const { move, mask } = score("tablet-smartphone", 2410);
  move(
    [1, 3],
    "18%{transform:translate(.66px,-2.27px)}46%,56%{transform:translate(-9.8px,-1.55px) scale(1.03)}79%{transform:translate(-.3px,-.5px) rotate(8deg)}",
    17.5,
    16,
  );
  mask("phone", 3);
  move(
    2,
    "18%{transform:translateY(1.23px) scale(.94)}49%,58%{transform:translateX(6.7px)}83%{transform:translateX(1.18px)}",
  );
}
{
  const { move } = score("taco", 2220, { separateStrokes: true });
  // Lift the filling. Its two ends stay on the shell.
  const poses = [
    [0, 4, 1, 5],
    [21, 5.7, 3.6, 7.25],
    [46, 3.46, 0.14, 3.52],
    [71, 5, 2, 6],
    [100, 4, 1, 5],
  ];
  move(
    2,
    poses
      .map(
        ([t, y, v, k]) =>
          `${t}%{d:path("M4 6Q4 ${y - 1} 7 ${y}Q10 ${v} 12 ${k}Q15 ${k} 14 10L12 12")}`,
      )
      .join(""),
  );
  move(
    3,
    "23%{transform:translateY(.66px)}43%{transform:translateY(-1px)}67%{transform:none}",
  );
  move(
    4,
    "31%{transform:translateY(.71px)}51%{transform:translateY(-.75px)}74%{transform:none}",
  );
}
{
  const { carry } = score("tag", 2330);
  carry(
    "17%{transform:rotate(-17deg) scale(.81)}41%{transform:rotate(28deg) scale(.69)}61%{transform:rotate(-14deg) scale(.82)}79%{transform:rotate(8deg) scale(.9)}",
    7.1,
    7.1,
  );
}
{
  const { move, mask } = score("tags", 2320);
  move(
    [1, 3],
    "23%{transform:translate(1px,-.19px) rotate(14deg) scale(.83)}49%,56%{transform:translate(2px,-2px)}72%{transform:translate(1.45px,-1px) rotate(17deg) scale(.76)}",
    7.1,
    11.1,
  );
  mask("front", 3);
  move(
    2,
    "23%{transform:rotate(-12deg) scale(.86);opacity:1}36%,65%{opacity:0}49%,56%{transform:translate(-2px,2px) scale(.92)}72%{transform:rotate(-17deg) scale(.84);opacity:1}",
    14,
    10,
  );
}
{
  const { move, ink } = score("tape-dispenser", 2210, { separateStrokes: true });
  move(1, "31%{transform:scale(.62)}57%{transform:scale(1.29)}72%{transform:none}");
  move(3, "24%,55%{transform:translateY(-.52px)}66%{transform:none}");
  ink(
    "M10.71 6.34Q12 5.2 14 6",
    "16%{opacity:0;transform:scaleX(.13)}34%,57%{opacity:1;transform:none}78%{opacity:0;transform:translateY(-2.41px) rotate(-14deg)}",
    10.71,
    6.34,
  );
}
{
  const { move, dot } = score("tape-measure", 2370);
  const poses = [
    [0, 22],
    [25, 16],
    [36, 16.27],
    [59, 22.66],
    [71, 20.48],
    [89, 22],
    [100, 22],
  ];
  move(2, poses.map(([t, x]) => `${t}%{d:path("M12 20H${x}V14")}`).join(""));
  move(1, "22%{transform:scale(.72)}58%{transform:scale(1.32)}78%{transform:none}");
  for (const i of [0, 1])
    dot(
      17.53 + i * 2.69,
      17.2,
      0.71,
      `12%{opacity:0}${43 + i * 6}%{opacity:0}${50 + i * 6}%,67%{opacity:1}78%{opacity:0}`,
    );
}
{
  const { move } = score("tape-roll", 2360);
  // The tape leaves the roll at the tangent point.
  const poses = [
    [0, 0],
    [24, 2.62],
    [41, 3.57],
    [69, -0.82],
    [86, 0.42],
    [100, 0],
  ];
  move([1, 3], poses.map(([t, x]) => `${t}%{transform:translateX(${x}px)}`).join(""));
  move(2, poses.map(([t, x]) => `${t}%{d:path("M${10.5 + x} 20H${22 - x}")}`).join(""));
}
{
  const { move } = score("target", 2060);
  move(
    2,
    "21%{transform:translate(-2px,1px) scale(.68)}39%{transform:translate(1px,-1px)}56%{transform:scale(1.56)}72%{transform:scale(.71)}",
    12,
    12,
  );
  move(
    1,
    "46%{transform:scale(.91)}62%{transform:scale(1.38)}78%{transform:scale(.92)}",
    12,
    12,
  );
  move(3, "54%{transform:scale(.93)}73%{transform:scale(1.08)}", 12, 12);
}
{
  const { move } = score("target-arrow", 2160);
  // The shaft and feathers enter together through the gap in both rings.
  move(
    [1, 2],
    "22%,31%{transform:translate(5.56px,-5.56px) scale(.42)}48%{transform:translate(-1px,1px) scale(1.05)}61%{transform:rotate(-11deg)}73%{transform:rotate(6deg)}",
    12,
    12,
  );
  move(
    4,
    "41%{transform:none}53%{transform:scale(.67)}68%{transform:scale(1.16)}",
    12,
    12,
  );
  move(
    3,
    "47%{transform:none}61%{transform:scale(.82)}78%{transform:scale(1.06)}",
    12,
    12,
  );
}
{
  const { carry, move, ink } = score("taxi", 2400);
  carry(
    "21%{transform:translateX(-2.33px) scale(.74)}44%{transform:translate(1px,-1.52px) rotate(-8deg) scale(.68)}62%{transform:translateX(3.43px) scale(.65)}79%{transform:translateX(1px) scale(.86)}",
    12,
    18,
  );
  move(3, "17%{opacity:.16}29%{opacity:1}42%{opacity:.31}56%{opacity:1}");
  for (const i of [0, 1])
    ink(
      `M2 ${13 + i * 3.1}h${i ? 3 : 5}`,
      `${31 + i * 7}%{opacity:0;transform:scaleX(.04)}${47 + i * 6}%{opacity:1;transform:none}72%{opacity:0;transform:scaleX(.04)}`,
      2,
      14,
      1.51,
    );
}
{
  const { carry, dot } = score("teapot", 2510);
  carry(
    "19%{transform:translate(2px,-1px) rotate(7deg) scale(.77)}44%,63%{transform:translate(2px,-2px) rotate(-51deg) scale(.68)}79%{transform:translate(1px,-1px) rotate(-19deg) scale(.83)}",
    12,
    12,
  );
  for (const i of [0, 1]) {
    const t = 43 + i * 12;
    dot(
      9.09,
      13.9,
      1.04,
      `${t}%{opacity:0;transform:scale(.31)}${t + 5}%{opacity:1;transform:translateY(2px)}${t + 15}%{opacity:1;transform:translateY(5px)}${t + 21}%{opacity:0;transform:translateY(7px) scale(.6)}`,
    );
  }
}
{
  const { move, mask } = score("telescope", 2390);
  move(
    [2, 3],
    "19%{transform:rotate(25deg)}46%{transform:rotate(-24deg) scale(.82)}61%{transform:rotate(-17deg) scale(.87)}83%{transform:rotate(11deg)}",
    14.558,
    10.099,
  );
  mask("tube", 3);
}
{
  const { move, carry } = score("tennis-ball", 2270);
  carry(
    "15%{transform:translate(-1.52px,3px) scale(.83,.63)}37%{transform:translate(1.23px,-4px) scale(.63)}57%{transform:translate(2px,3px) scale(.8,.63)}74%{transform:translate(.65px,-1px) scale(.8)}89%{transform:translateY(2px) scale(.94,.79)}",
    12,
    12,
  );
  move(
    1,
    "13%{transform:rotate(-21deg)}49%{transform:rotate(226deg)}78%{transform:rotate(339deg)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
}
{
  const { move, carry } = score("tent", 2270);
  carry(
    "24%{transform:scale(1.06,.52)}43%{transform:scale(.91,1.06)}63%{transform:scale(1,.95)}",
    12,
    21,
  );
  move(
    1,
    "21%{transform:scale(.36,1)}53%,68%{transform:scale(1.43,1.41)}83%{transform:scale(.86,.91)}",
    12,
    21,
  );
}
