import line from "../data/line.json" with { type: "json" };
import { score, trace } from "./score.mjs";
{
  const { move } = score("diamond", 1680);
  // Set the stone on a corner then tip it over to the next one.
  move(
    1,
    "16%{transform:rotate(-9deg) scale(.93)}43%{transform:rotate(45deg) scale(1.18)}68%{transform:rotate(96deg) scale(.96)}84%{transform:rotate(87deg)}100%{transform:rotate(90deg)}",
    12,
    12,
  );
}
{
  const { move } = score("diamond-alert", 1450);
  move(
    1,
    "16%{transform:scaleY(.62)}31%{transform:scaleY(1.22)}46%{transform:scaleY(.75)}59%{transform:scaleY(1.13)}72%{transform:none}",
    12,
    12.43,
  );
  move(
    2,
    "16%,46%{transform:translateY(-1.4px)}31%,59%{transform:translateY(1.54px) scale(1.14)}75%{transform:translateY(-.73px)}",
  );
}
{
  const { move } = score("diamond-minus", 1500);
  move(
    1,
    '0%,100%{d:path("M6.621 12L17.379 12")}17%{d:path("M6 12L18 12")}38%{d:path("M12 12L12 12")}57%{d:path("M9 12L15 12")}76%{d:path("M5.66 12L18.34 12")}',
  );
  move(
    2,
    "17%{transform:scaleX(1.03)}38%{transform:scaleX(.72)}76%{transform:scaleX(1.05)}",
    12,
    12,
  );
}
{
  const { move } = score("diamond-plus", 1660, { separateStrokes: true });
  move(
    1,
    "17%,46%{transform:scaleY(.01);opacity:0}67%{transform:scaleY(1.23);opacity:1}83%{transform:scaleY(.91)}",
    12,
    12,
  );
  move(
    2,
    "24%{transform:scaleX(.25)}46%{transform:scaleX(1.16)}61%{transform:none}",
    12,
    12,
  );
}
{
  const { move, carry } = score("dice", 1850);
  carry(
    "12%{transform:rotate(-9deg) scale(.91)}34%{transform:rotate(94deg) scale(.87)}54%{transform:rotate(182deg) scale(.91)}73%{transform:rotate(267deg) scale(.88)}89%{transform:rotate(363deg) scale(1.04)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
  // Show only valid faces at the landings, with all pips composited together.
  const roll = [
    [0, [1, 2, 3, 4, 5]],
    [18, [3]],
    [38, [1, 5]],
    [57, [1, 2, 4, 5]],
    [72, [2, 3, 4]],
    [90, [1, 2, 3, 4, 5]],
  ];
  for (let i = 1; i <= 5; i++)
    move(
      i,
      roll
        .map(
          ([t, pips]) =>
            `${t}%{${pips.includes(i) ? "opacity:1;transform:none" : "opacity:0;transform:scale(.16)"}}`,
        )
        .join(""),
    );
}
{
  const { move } = score("diff", 1730, { separateStrokes: true });
  trace(move, 1, 19, 21);
  trace(move, 3, 40, 22);
  trace(move, 2, 61, 21);
}
{
  const { move, dot } = score("digital-pet", 2140);
  move(
    3,
    "13%,58%{transform:scale(.42)}22%,68%{transform:scale(1.38)}36%,79%{transform:none}",
  );
  move(2, "9%,62%{transform:scaleY(.35)}21%,75%{transform:none}", 8, 8);
  for (const i of [-1, 1])
    dot(
      8 + i * 0.94,
      8,
      0.46,
      "15%,64%,89%{opacity:0;transform:scaleY(.09)}24%,54%,77%{opacity:1;transform:none}34%{transform:translateX(-.32px)}46%{transform:translateX(.32px)}",
    );
}
{
  const { move } = score("directions", 1720);
  const bend = (x) =>
    `d:path("M10 15L10 12.5A1.5 1.5 0 0 1 11.5 11L${x} 11M${x - 2} 9L${x} 11L${x - 2} 13")`;
  move(
    1,
    `0%,100%{${bend(16)}}18%,60%{${bend(12.74)}}38%{${bend(17.67)}}78%{${bend(16.88)}}`,
  );
}
{
  const { move, ink } = score("disc", 2000);
  move(2, "0%{transform:none}100%{transform:rotate(720deg)}", 12, 12);
  ink(
    "M16.78 14.32A5.3 5.3 0 0 1 14.32 16.78",
    "0%{transform:none;opacity:0}19%,72%{opacity:.59}100%{transform:rotate(720deg);opacity:0}",
    12,
    12,
    1.66,
  );
}
{
  const { move, dot } = score("dishwasher", 2030);
  move(2, "17%,76%{transform:translateY(3px)}38%,58%{transform:translateY(5.56px)}");
  for (let i = 0; i < 3; i++) {
    const t = i * 8;
    dot(
      7.8 + i * 4.2,
      10.19,
      0.88,
      `${t + 9}%,${t + 42}%,${t + 75}%{opacity:0;transform:scale(.41)}${t + 18}%,${t + 49}%{opacity:1;transform:none}${t + 35}%,${t + 67}%{opacity:.61;transform:translateY(3.69px) scale(.68)}`,
    );
  }
}
{
  const { move } = score("divide", 1610);
  move(
    1,
    "22%{transform:scaleX(.27)}46%{transform:scaleX(1.04)}64%{transform:scaleX(.84)}82%{transform:none}",
    12,
    12,
  );
  for (const i of [-1, 1])
    move(
      i < 0 ? 2 : 3,
      `22%{transform:translateY(${-i * 5.39}px) scale(.78)}46%{transform:translateY(${i * 0.41}px)}64%{transform:translateY(${-i * 1.9}px)}82%{transform:none}`,
    );
}
{
  const { move, carry } = score("dna", 2160, { separateStrokes: true });
  // Compress the helices across their common diagonal, with a wave
  // of bonds closing and reopening along the strand.
  const twist = (k) => `transform:rotate(-45deg) scaleY(${k}) rotate(45deg)`;
  carry(
    `0%,100%{${twist(1)}}31%{${twist(0.67)}}58%{${twist(1.09)}}78%{${twist(0.88)}}`,
    12,
    12,
  );
  for (let i = 0; i < 4; i++) trace(move, i + 1, 22 + 12 * i, 19, i % 2 === 1);
}
{
  const { move, ink } = score("dock", 1800);
  move(1, "27%,59%{transform:translateY(2.31px)}76%{transform:translateY(-.39px)}");
  move(
    2,
    "18%{transform:scaleX(.26)}39%,63%{opacity:0;transform:scaleX(.14)}84%{transform:scaleX(1.05)}",
  );
  for (let i = 0; i < 3; i++)
    ink(
      `M${7 + i * 4} 14.9h1.6`,
      `${19 + i * 6}%,${63 + i * 6}%{opacity:0;transform:translateY(1px)}${32 + i * 6}%{opacity:1;transform:translateY(-.92px)}${45 + i * 6}%{opacity:1;transform:none}`,
      8,
      15,
      1.93,
    );
}
{
  const { move, mask, ink } = score("dog", 2230);
  for (const i of [0, 1]) {
    const t = i * 9,
      s = i ? 1 : -1;
    move(
      5 + i,
      `${t}%{transform:none}${t + 17}%{transform:rotate(${s * 9}deg)}${t + 33}%{transform:rotate(${-s * 9}deg)}${t + 49}%{transform:rotate(${s * 6}deg)}${t + 68}%{transform:rotate(${-s * 3}deg)}${t + 83}%{transform:none}`,
      i ? 16.4 : 7.6,
      3.4,
    );
    mask("ear" + (i + 1), 5 + i);
  }
  move([1, 2], "17%,31%,71%,83%{transform:none}23%,77%{transform:scaleY(.15)}");
  move(
    3,
    "26%{transform:translateY(-.69px)}45%,61%{transform:translateY(-1.06px)}80%{transform:none}",
  );
  ink(
    "M11.11 16.97Q11 19.14 12 19.14Q13 19.14 12.89 16.97",
    "28%,75%{opacity:0;transform:scaleY(.05)}44%,62%{opacity:1;transform:none}53%{transform:scaleY(.67)}",
    12,
    17,
    1.26,
  );
}
{
  const { move } = score("donut", 1870);
  move(2, "100%{transform:rotate(360deg)}", 12, 12);
  move(
    1,
    "21%{transform:scale(.61)}43%{transform:scale(1.41)}65%{transform:scale(.81)}82%{transform:scale(1.13)}",
    12,
    12,
  );
}
{
  // Project x coordinates around the hinge without scaling the pen or knob.
  for (const open of [true, false]) {
    const { move, ink } = score(open ? "door-open" : "door", open ? 2070 : 2120);
    const poses = open
      ? [
          [0, 1],
          [14, 1.18],
          [39, 0.55],
          [54, 0.55],
          [73, 1.09],
          [89, 0.92],
          [100, 1],
        ]
      : [
          [0, 1],
          [14, 0.97],
          [42, 0.42],
          [59, 0.42],
          [75, 0.9],
          [86, 0.84],
          [100, 1],
        ];
    const dist = open ? -4 : 9.5;
    const round = (n) => +n.toFixed(3);
    move(
      1,
      poses
        .map(([t, k]) => `${t}%{transform:translateX(${round(dist * (k - 1))}px)}`)
        .join(""),
    );
    if (open) {
      const leaf = line["door-open"]
        .split('data-part="leaf">')[1]
        .match(/d="([^"]+)"/)[1];
      const project = (k) =>
        leaf.replaceAll(
          /([.\d]+) ([.\d]+)/g,
          (_, x, y) => round(12 + (x - 12) * k) + " " + y,
        );
      move(4, poses.map(([t, k]) => `${t}%{d:path("${project(k)}")}`).join(""));
    } else {
      const leaf = (k) =>
        `M5 2H${round(5 + 11.5 * k)}A${round(2.5 * k)} 2.5 0 0 1 ${round(5 + 14 * k)} 4.5V22`;
      ink(
        leaf(1),
        poses
          .map(([t, k]) => `${t}%{d:path("${leaf(k)}");opacity:${k === 1 ? 0 : 1}}`)
          .join(""),
        5,
        12,
        2,
      );
    }
  }
}
