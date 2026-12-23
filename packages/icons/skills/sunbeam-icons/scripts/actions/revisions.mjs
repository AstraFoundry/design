import { score, trace } from "./score.mjs";

{
  const { move } = score("git-branch-deleted", 2210);
  // After the two X strokes land, withdraw the rejected branch
  // into the lower node, head first. Keep the main rail intact.
  move(
    5,
    "22%{transform:none;opacity:1}34%{transform:translateY(3px) scale(.62);opacity:0}71%{transform:translateY(2.3px) scale(.64);opacity:0}84%{opacity:1;transform:none}",
    17,
    11,
  );
  move(
    4,
    "0%,26%,100%{stroke-dasharray:1.34 1.34;stroke-dashoffset:0}48%,55%{stroke-dashoffset:1.17}83%{stroke-dashoffset:0}",
  );
  move(
    1,
    "38%{transform:none}51%{transform:scale(1.47)}63%{transform:scale(.84)}78%{transform:none}",
    7,
    18,
  );
}
{
  const { move, dot } = score("git-cherry-pick", 2420);
  // Lift a commit from the side and send it along the target rail.
  move(
    [4, 5],
    "16%{transform:translateX(1.95px)}34%{transform:translateX(-.52px) scale(.81)}52%{transform:translateX(2.38px) scale(.94)}73%{transform:none}",
    17,
    12,
  );
  dot(
    11.5,
    12,
    1.12,
    "25%{opacity:0;transform:scale(.13)}36%{opacity:1;transform:translateX(.31px)}53%{opacity:1;transform:translateX(-4.5px)}65%{opacity:0;transform:translateX(-4.5px) scale(.08)}",
  );
  const steps = [
    [0, 12],
    [44, 12],
    [55, 13.56],
    [73, 8.2],
    [85, 12.61],
    [100, 12],
  ];
  move(1, steps.map(([t, y]) => `${t}%{transform:translateY(${y - 12}px)}`).join(""));
  for (const i of [2, 3])
    move(
      i,
      steps
        .map(
          ([t, y]) => `${t}%{d:path("M7 ${i === 2 ? 3 : 21}V${y + (i === 2 ? -3 : 3)}")}`,
        )
        .join(""),
    );
}
{
  const { move } = score("git-merge-queue", 2530);
  // First the leading commit enters the queue. Its successor takes
  // the vacated slot. Reset each dot only while it is hidden.
  move(
    4,
    "11%{transform:translateY(-1px)}32%{transform:translateY(6.5px);opacity:1}41%{transform:translateY(10px) scale(.3);opacity:0}51%{opacity:0;transform:translate(6px,-1px)}69%{opacity:1;transform:none}",
  );
  move(
    5,
    "16%{transform:none}39%{transform:translate(-4.5px,-5px)}61%{transform:translate(-4.5px,2px);opacity:1}72%{opacity:0;transform:translate(-4.5px,6px) scale(.24)}78%{opacity:0;transform:translate(4px,0)}91%{opacity:1;transform:none}",
  );
  move(
    1,
    "27%{transform:none}39%{transform:scale(1.47)}51%{transform:none}68%{transform:scale(1.31)}79%{transform:none}",
    6,
    18,
  );
  move(
    2,
    "18%{transform:translate(-1.81px,-1.03px)}36%{transform:translate(-3.52px,-2.41px)}69%{transform:translate(-1.51px,-1.44px)}",
  );
}
{
  const { move } = score("git-pull-request-conflict", 2240);
  // Halt the incoming edge just short of the handwritten cross.
  const stops = [
    [0, 11, 11],
    [23, 11, 11],
    [39, 16, 15],
    [58, 10.75, 10.75],
    [71, 13, 13],
    [84, 11, 11],
    [100, 11, 11],
  ];
  move(2, stops.map(([t, x]) => `${t}%{d:path("M${x} 6H16a2 2 0 0 1 2 2v8")}`).join(""));
  move(4, stops.map(([t, , y]) => `${t}%{d:path("M6 ${y}V16")}`).join(""));
  for (const i of [1, 3])
    move(
      i,
      `${i === 1 ? 19 : 28}%{transform:none}${i === 1 ? 36 : 47}%{transform:scale(1.49)}${i === 1 ? 53 : 65}%{transform:scale(.86)}79%{transform:none}`,
      i === 1 ? 18 : 6,
      18,
    );
}
{
  const { move } = score("git-pull-request-locked", 2450);
  // Unlatch at the left foot, swing out from the right and snap shut.
  move(
    7,
    "14%{transform:rotate(9deg)}34%,45%{transform:rotate(83deg)}59%{transform:rotate(-3deg)}69%{transform:rotate(8deg)}79%{transform:none}",
    19,
    16,
  );
  const slide = [
    [0, 11],
    [21, 11.63],
    [43, 12.66],
    [61, 12],
    [73, 11],
    [100, 11],
  ];
  move(4, slide.map(([t, x]) => `${t}%{d:path("M${x} 6H16a2 2 0 0 1 2 2v1")}`).join(""));
  move(
    5,
    slide
      .map(
        ([t, x]) =>
          `${t}%{transform:translateX(${x - 11}px) scale(${1 - (x - 11) * 0.14})}`,
      )
      .join(""),
    11,
    6,
  );
}
{
  const { move } = score("git-pull-request-unlisted", 2330);
  for (const j of [0, 1]) {
    const t = 10 + 21 * j;
    move(
      j + 1,
      `${t}%{transform:none}${t + 15}%{transform:translate(-3.45px,1.84px) scale(.57);opacity:.22}${t + 29}%{transform:translate(1px,.54px) scale(1.31);opacity:1}${t + 47}%{transform:none}`,
    );
  }
  trace(move, 6, 59, 22);
}
