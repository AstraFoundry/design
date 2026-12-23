import { score } from "./score.mjs";
// The vertices of the polygon and the centres of the drag handles
// use the very same points, with matching easing between edits.
for (const square of [true, false]) {
  const { move } = score(square ? "vector-square" : "vector-polygon", 2580, {
    separateStrokes: true,
  });
  const start = square
    ? [
        [4, 4],
        [20, 4],
        [20, 20],
        [4, 20],
      ]
    : [
        [12, 3],
        [21, 10],
        [17.5, 21],
        [6.5, 21],
        [3, 10],
      ];
  const poses = square
    ? [
        [0, start],
        [
          21,
          [
            [9, 8],
            [20, 4],
            [20, 20],
            [4, 20],
          ],
        ],
        [
          42,
          [
            [9, 8],
            [19, 10],
            [20, 20],
            [4, 20],
          ],
        ],
        [
          58,
          [
            [4, 4],
            [19, 10],
            [14, 16],
            [4, 20],
          ],
        ],
        [
          76,
          [
            [4, 4],
            [20, 4],
            [14, 16],
            [8, 14],
          ],
        ],
        [100, start],
      ]
    : [
        [0, start],
        [
          19,
          [
            [12, 9],
            [21, 10],
            [17.5, 21],
            [6.5, 21],
            [3, 10],
          ],
        ],
        [
          41,
          [
            [11, 4],
            [20, 7],
            [13, 13],
            [6.5, 21],
            [3, 10],
          ],
        ],
        [
          62,
          [
            [12, 3],
            [21, 10],
            [18, 20],
            [9, 17],
            [7, 9],
          ],
        ],
        [
          81,
          [
            [12, 4],
            [19, 10],
            [17, 19],
            [7, 19],
            [5, 10],
          ],
        ],
        [100, start],
      ];
  move(
    1,
    poses
      .map(
        ([t, points]) => `${t}%{d:path("M${points.map((p) => p.join(" ")).join("L")}Z")}`,
      )
      .join(""),
  );
  for (const [i, [x, y]] of start.entries()) {
    move(
      2 + i,
      poses
        .map(
          ([t, points]) =>
            `${t}%{transform:translate(${points[i][0] - x}px,${points[i][1] - y}px)}`,
        )
        .join(""),
    );
  }
}
{
  const { move } = score("venus", 2260);
  move(
    1,
    "17%{transform:scale(.76)}43%{transform:scale(1.05)}66%{transform:scale(.89)}",
    12,
    15.5,
  );
  move(
    2,
    "17%{transform:rotate(-28deg)}43%{transform:rotate(36deg)}66%{transform:rotate(-14deg)}84%{transform:rotate(6deg)}",
    12,
    15.5,
  );
}
{
  const { move } = score("vhs-tape", 2420);
  // Wind tape onto the second reel and rewind it onto the first.
  for (const i of [0, 1]) {
    const direction = i ? 1 : -1;
    move(
      i + 2,
      `13%{transform:scale(${1 - direction * 0.18})}46%,57%{transform:scale(${i ? 1.18 : 0.56})}81%{transform:scale(${i ? 0.63 : 1.18})}`,
      5.2 + 5.6 * i,
      8,
    );
  }
  move(
    4,
    "16%{transform:scaleY(.17)}39%,68%{transform:scaleY(.68)}83%{transform:scaleY(.8)}",
    8,
    3.5,
  );
}
for (const call of [true, false]) {
  const { move, reveal } = score(call ? "video-call" : "video", 2240);
  reveal(
    "rec",
    "0%,100%{opacity:0}13%,29%,55%,79%{opacity:1}41%{opacity:.08}93%{opacity:0}",
  );
  if (call) {
    move(
      1,
      "16%{transform:scaleX(.56)}31%{transform:scaleX(1.11)}51%{transform:scaleX(.64)}68%{transform:scaleX(1.09)}",
      15,
      12,
    );
    move(
      3,
      "16%{transform:translate(3px,3px)}32%{transform:translate(3px,2px) scale(1.21)}51%{transform:translate(3px,3px)}69%{transform:translate(3px,2px) scale(1.21)}84%{transform:translate(3px,3px)}",
      5.5,
      9,
    );
  } else {
    move(
      1,
      "23%{transform:translateX(-2px) scale(.84)}49%{transform:scale(1.21,1.6)}71%{transform:translateX(-1px) scale(.9)}",
      19.5,
      12,
    );
    move(3, "23%,75%{transform:translate(.5px,1px) scale(1.52)}", 7, 11);
  }
}
{
  const { move } = score("video-library", 2380);
  move(
    1,
    "21%{transform:translateX(-1.56px) scale(.76)}47%{transform:translateX(2.2px) scale(1.14)}72%{transform:translateX(-.76px)}",
    12,
    14,
  );
  move(
    2,
    "16%{transform:scaleX(.52)}42%,57%{transform:scaleX(1.45)}77%{transform:scaleX(.85)}",
    12,
    3,
  );
  move(
    3,
    "23%{transform:translateY(.51px) scale(.88)}53%{transform:scale(1.07)}",
    12,
    14,
  );
}
{
  const { move, carry } = score("virus", 2530);
  carry(
    "18%{transform:rotate(-13deg) scale(.83)}49%{transform:rotate(56deg) scale(.91)}79%{transform:rotate(98deg) scale(.81)}100%{transform:rotate(90deg)}",
    12,
    12,
  );
  move(
    1,
    "33%{transform:rotate(-49deg)}64%{transform:rotate(-9deg)}100%{transform:rotate(-90deg)}",
    12,
    12,
  );
  move(
    [3, 4],
    "13%{transform:scale(.81)}36%{transform:scale(1.04)}67%{transform:scale(.77)}83%{transform:scale(1.12)}",
    12,
    12,
  );
}
{
  const { move } = score("voicemail", 2290);
  // Wind the reels about their lower tangents to keep the tape attached.
  for (const i of [0, 1]) {
    const sign = i ? 1 : -1;
    move(
      1 + 2 * i,
      `18%{transform:scale(${1 - sign * 0.24})}43%,53%{transform:scale(${1 + sign * 0.32})}76%{transform:scale(${1 - sign * 0.28})}`,
      6 + 12 * i,
      16,
    );
  }
  move(
    2,
    '0%,100%{d:path("M6 16Q12 16 18 16")}21%{d:path("M6 16Q12 22 18 16")}51%{d:path("M6 16Q12 16 18 16")}78%{d:path("M6 16Q12 20 18 16")}',
  );
}
{
  const { move } = score("volcano", 2490);
  move(
    4,
    "17%{transform:scale(1.05,.71)}32%{transform:scale(.89,1.11)}52%{transform:scale(1,.83)}66%{transform:scale(.94,1.03)}",
    12,
    20,
  );
  for (const i of [0, -1, 1]) {
    const t = i === 0 ? 0 : i < 0 ? 6 : 11;
    move(
      i === 0 ? 1 : i < 0 ? 2 : 3,
      `${t + 17}%{opacity:0;transform:translate(${-i * 3}px,6px) scale(.36)}${t + 33}%{opacity:1;transform:translate(${i * 2}px,-1.78px)}${t + 55}%{opacity:0;transform:translate(${i * 5}px,2.4px) scale(.38)}${t + 56}%{opacity:0;transform:translate(${-i * 3}px,5px) scale(.36)}${t + 73}%{opacity:1;transform:translate(${i}px,-.45px)}`,
    );
  }
}
{
  const { move, carry } = score("volleyball", 2400);
  carry(
    "16%{transform:translate(-3px,2px) scale(.69,.62)}42%{transform:translate(.41px,-4.22px) scale(.64)}69%{transform:translate(3.32px,2.74px) scale(.69,.6)}84%{transform:translate(1px,-.91px) scale(.84)}",
    12,
    12,
  );
  move(
    1,
    "12%{transform:rotate(-23deg)}51%{transform:rotate(183deg)}82%{transform:rotate(332deg)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
}
for (const n of [1, 2, 3]) {
  const { move } = score(n === 3 ? "volume" : "volume-" + n, 2110 + n * 80);
  for (let i = 1; i <= n; i++) {
    const t = (i - 1) * 8;
    move(
      i,
      `${t}%{transform:none;opacity:1}${t + 13}%{opacity:.13;transform:translateX(-1.18px) scaleY(.51)}${t + 26}%{opacity:1;transform:translateX(.64px) scaleY(1.11)}${t + 43}%{opacity:.18;transform:translateX(-.81px) scaleY(.59)}${t + 61}%{opacity:1;transform:translateX(.71px) scaleY(1.15)}${t + 79}%{transform:none}`,
      12,
      12,
    );
  }
  move(
    n + 1,
    "15%{transform:scale(.81,.88)}26%{transform:scale(1.13,1.06)}44%{transform:scale(.77,.85)}61%{transform:scale(1.09,1.06)}",
    5,
    12,
  );
}
{
  const { carry, move } = score("waffle", 2390);
  carry(
    "17%{transform:translateY(2.41px) scale(.81)}42%{transform:translateY(-3.61px) scale(.68,.33)}59%{transform:translateY(-2.44px) scale(.73,.81)}77%{transform:translateY(1.61px) scale(.92,.71)}",
    12,
    12,
  );
  move(
    2,
    "19%{transform:rotate(-11deg)}47%{transform:rotate(54deg)}73%{transform:rotate(97deg)}100%{transform:rotate(90deg)}",
    12,
    12,
  );
}
{
  const { carry } = score("walker", 2430);
  carry(
    "14%{transform:translateX(-1.93px) scale(.82)}29%{transform:translate(-1px,-2px) rotate(-7deg) scale(.77)}43%{transform:scale(.85)}61%{transform:translate(1.58px,-2px) rotate(6deg) scale(.78)}74%{transform:translateX(2.03px) scale(.84)}",
    12,
    20,
  );
}
