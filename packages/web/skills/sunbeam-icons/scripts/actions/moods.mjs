import { score, trace } from "./score.mjs";

// Eyes lead the head. Each pose sets the gaze offset, eyelid width
// and curvature. A dot opens into a curved lid without a crossfade.
function gaze(move, first, frames, y = 10) {
  for (const side of [-1, 1]) {
    const x = 12 + 3 * side;
    move(
      first + (side + 1) / 2,
      frames
        .map(([t, dx, dy, w = 0.005, bend = 0, tilt = 0]) => {
          const u = x + dx,
            v = y + dy + side * tilt;
          return `${t}%{d:path("M${u - w} ${v}Q${u} ${v + bend} ${u + w} ${v}")}`;
        })
        .join(""),
    );
  }
}
function face(key, ms = 2590) {
  return score("mood-" + key, ms);
}
{
  const { move, carry } = face("angry", 2440);
  carry(
    "14%{transform:translateY(.72px) scale(.9)}31%{transform:rotate(-6deg) scale(1.09)}39%{transform:rotate(5deg) scale(1.06)}48%{transform:rotate(-4deg) scale(1.07)}59%{transform:rotate(3deg) scale(1.04)}78%{transform:scale(.96)}",
    12,
    12,
  );
  for (const s of [-1, 1])
    move(
      s === 1 ? 3 : 2,
      `16%{transform:translate(${s * 0.42}px,-1.14px) rotate(${s * 24}deg)}33%,58%{transform:translate(${-s * 0.36}px,.64px) rotate(${-s * 22}deg) scale(1.27,1)}76%{transform:rotate(${s * 8}deg)}`,
    );
  move(
    4,
    "16%{transform:scale(.77,.61)}34%{transform:scale(1.26,1.34)}51%{transform:scale(.91,1.23)}67%{transform:scale(1.31,.68)}",
  );
}
{
  const { move } = face("annoyed");
  gaze(move, 3, [
    [0, 0, 0],
    [13, 0.61, 0.54, 1],
    [25, -1.91, 0],
    [39, -0.8, -2.13],
    [53, 1.6, -1.18],
    [64, 1.84, 0.3],
    [75, 0.77, 0.33, 1.25],
    [83, 0.62, 0],
    [100, 0, 0],
  ]);
  move(
    2,
    "18%{transform:translateX(-2.1px) rotate(31deg)}42%{transform:translateX(-1.32px) rotate(-22deg) scaleX(1.14)}59%{transform:translateX(.62px) rotate(21deg)}76%{transform:translateX(-.36px) scaleX(.64)}",
  );
}
{
  const { move, carry } = face("confused", 2830);
  carry(
    "19%{transform:rotate(-19deg)}38%{transform:rotate(-11deg)}56%{transform:rotate(23deg)}71%{transform:rotate(14deg)}89%{transform:rotate(-4deg)}",
    12,
    12,
  );
  gaze(move, 2, [
    [0, 0, 0],
    [16, -1.38, -0.57, 0.01, 0, 0.87],
    [31, -1.53, -1.06],
    [41, 0, 0, 1],
    [53, 1.67, -1, 0.01, 0, -1],
    [71, 0.96, -0.43],
    [100, 0, 0],
  ]);
  move(
    4,
    "17%{transform:translateX(-1.4px) rotate(-6deg) scaleX(.7)}38%{transform:rotate(10deg)}54%{transform:translateX(1px) rotate(32deg) scaleX(.81)}78%{transform:rotate(-8deg)}",
  );
}
{
  const { move } = face("cry", 2820);
  gaze(move, 1, [
    [0, 0, 0],
    [15, -0.27, -0.71],
    [27, 0.29, 0.08, 1.3, 1.4],
    [46, 0.41, -0.52, 1.1, 1.5],
    [62, 0.63, 0.4],
    [73, 0.31, 0.64, 1.11, 1],
    [82, 0, 0],
    [100, 0, 0],
  ]);
  move(
    3,
    "13%{transform:translateY(.93px) scaleX(.61)}27%{transform:translateY(.47px) scale(1.11,1.37)}39%{transform:translate(-.42px,1px)}51%{transform:translate(.32px,.36px) scale(.78,1.41)}65%{transform:translate(-.53px,1px)}81%{transform:scaleX(.84)}",
  );
  move(
    4,
    "13%{transform:translateY(1.7px) scale(.64);opacity:0}23%{transform:translate(-2.86px,-6px) scale(.21);opacity:0}34%{transform:translate(-1.43px,-5.09px) scale(.48);opacity:1}49%{transform:translate(-.81px,-2.21px) scale(.71,.83)}62%{transform:translateY(.96px) scale(1.12,.81)}77%{transform:translateY(-.21px) scale(.94,1.05)}",
    19,
    19,
  );
}
{
  const { move } = face("crazy-happy");
  move(
    6,
    "15%{transform:scale(.6,.88)}34%{transform:scale(1.36,1.31)}46%{transform:scale(.74,.62)}58%{transform:scale(1.28,1.4)}75%{transform:scale(.77,.96)}",
  );
  move(
    1,
    "15%{transform:scale(1.04,.89)}34%{transform:scale(.94,1.08)}47%{transform:scale(1.08,.94)}58%{transform:scale(.97,1.08)}73%{transform:scale(1,.96)}",
  );
}
{
  const { move } = face("empty", 2800);
  gaze(move, 2, [
    [0, 0, 0],
    [19, -1.85, 0],
    [36, -1.85, 0],
    [43, 0, 0, 1.17],
    [51, 1.85, 0],
    [67, 1.85, 0],
    [73, 1, 0, 1.11],
    [81, 0, 0],
    [100, 0, 0],
  ]);
  move(
    4,
    "25%,36%{transform:translateX(-1.41px) scaleX(.42)}56%,69%{transform:translateX(1.42px) scaleX(.42)}82%{transform:scaleX(.15)}",
  );
}
{
  const { move, carry } = face("happy", 2530);
  carry(
    "16%{transform:translateY(1px) scale(1.04,.87)}34%{transform:translateY(-1.1px) rotate(-8deg) scale(.97)}51%{transform:translateY(.78px) scale(1,.91)}67%{transform:translateY(-.66px) rotate(5deg)}",
    12,
    12,
  );
  gaze(
    move,
    2,
    [
      [0, 0, 0],
      [14, 0, 0.51],
      [28, 0, 0.64, 1.21, -2.16],
      [50, 0, 0.76, 1.17, -1.04],
      [66, 0, 0.56, 1.19, -1.87],
      [83, 0, 0],
      [100, 0, 0],
    ],
    9,
  );
  move(
    4,
    "14%{transform:scale(.76,.47)}33%{transform:scale(1.12,1.21)}49%{transform:scale(.96,.71)}68%{transform:scale(1.05,1.21)}",
    12,
    13,
  );
}
for (const boy of [false, true]) {
  const { move, carry } = face(boy ? "boy" : "kid", 2680);
  const s = boy ? 1 : -1;
  carry(
    `15%{transform:translateY(.68px) scale(.94,.9)}32%{transform:rotate(${-s * 14}deg) scale(.94)}52%{transform:rotate(${s * 11}deg) scale(.94)}71%{transform:rotate(${-s * 5}deg) scale(.98)}`,
    12,
    12,
  );
  gaze(
    move,
    boy ? 5 : 2,
    [
      [0, 0, 0],
      [13, -s, 0.27],
      [29, -s, -0.55, 1, -1.29],
      [43, 0, -0.65],
      [56, s, -0.92],
      [67, s, -0.43, 1.1, -1.34],
      [81, 0, 0],
      [100, 0, 0],
    ],
    boy ? 12 : 10,
  );
  move(
    boy ? 2 : 4,
    "14%{transform:scaleX(.54)}31%{transform:scale(1.31,1.26)}52%{transform:scale(.91,.58)}68%{transform:scale(1.21,1.16)}",
  );
  if (boy)
    for (const j of [3, 4])
      move(
        j,
        "17%{transform:rotate(9deg) scaleY(.76)}36%{transform:translateX(.38px) rotate(-3deg) scaleY(.98)}56%{transform:rotate(8deg) scaleY(.81)}76%{transform:translateX(.27px) rotate(-3deg)}",
        j === 3 ? 11 : 14.5,
        7,
      );
  else
    move(
      5,
      "14%{transform:rotate(12deg) scale(.73)}34%{transform:rotate(-27deg) scale(.79)}54%{transform:rotate(19deg) scale(.73)}72%{transform:rotate(-16deg) scale(.85)}",
      12,
      3,
    );
}
// Turn through a front view. The far eye appears only when the
// face has room for it, then disappears behind the cheek.
for (const s of [1, -1]) {
  const { move, dot } = face(s === 1 ? "look-right" : "look-left", 2730);
  move(
    2,
    `15%{transform:translate(${s * 1.16}px,-.65px)}34%{transform:translate(${-s * 6}px,1px)}49%{transform:translate(${-s * 7.5}px,.43px)}60%{transform:translate(${-s * 5}px,1px) scale(1.33,.42)}74%{transform:translate(${s * 0.96}px,-.33px)}`,
  );
  dot(
    12 + s * 3,
    10,
    1.04,
    `17%{opacity:0;transform:translateX(${s * 4}px) scale(.31)}33%{opacity:1}49%{transform:translate(${-s * 1.5}px,-.57px)}60%{opacity:1;transform:translateX(${s}px) scale(1.33,.42)}70%{opacity:0;transform:translateX(${s * 4}px) scale(.24)}`,
  );
  move(
    3,
    `17%{transform:scaleX(.59)}38%{transform:translateX(${-s * 6}px) scaleX(1.26)}52%{transform:translateX(${-s * 7.3}px) scaleX(.61)}65%{transform:translateX(${-s * 3.8}px)}79%{transform:translateX(${-s * 0.54}px) scaleX(.71)}`,
  );
}
for (const s of [-1, 1]) {
  const { move } = face(s === 1 ? "look-down" : "look-up", 2570);
  gaze(
    move,
    2,
    [
      [0, 0, 0],
      [14, 0, 0.63 * s],
      [29, -1, -2.42 * s, 1.05],
      [44, -1.45, -4 * s],
      [56, 0.96, -3.86 * s],
      [68, 0.77, -1.04 * s, 0.91],
      [78, 0.21, 0.59 * s],
      [100, 0, 0],
    ],
    s === 1 ? 13 : 8,
  );
  move(
    4,
    `18%{transform:scaleX(.51)}37%{transform:translate(-.72px,${-s * 3.3}px) scaleX(1.86)}54%{transform:translate(.62px,${-s * 4}px) scaleX(1.35)}75%{transform:translateY(${s * 0.36}px) scaleX(.73)}`,
  );
}

{
  const { move } = face("nerd", 2670);
  // Both temples slide on the rim. All five pieces stay in register.
  move(
    [2, 3, 5, 6, 7],
    "17%{transform:translateY(1.1px) scaleX(1.02)}34%{transform:translateY(1.62px) rotate(-3deg) scaleX(1.05)}49%{transform:translateY(.56px) scaleX(1.03)}62%{transform:translateY(-.73px) scaleX(.95)}78%{transform:translateY(.46px)}",
    12,
    10,
  );
  move(
    4,
    "23%{transform:translateY(.76px) scaleX(.72)}39%{transform:translateY(1.37px) rotate(5deg) scaleX(.58)}63%{transform:scale(1.17,1.25)}79%{transform:scaleX(.9)}",
  );
}
for (const [key, eyes, mouth] of [
  ["bitcoin", 3, 5],
  ["cog", 9, 11],
  ["dollar", 2, 4],
  ["edit", 2, 4],
  ["heart", 2, 4],
  ["minus", 2, 5],
]) {
  const { move } = face(key, 2680);
  const warm = key === "heart",
    stroke = key === "edit";
  gaze(move, eyes, [
    [0, 0, 0],
    [13, -0.76, -0.61],
    [26, 1.18, 0.81],
    [41, stroke ? 0.2 : 1.3, 1.44],
    [53, stroke ? 1.18 : 0.79, 0.42, warm ? 1.14 : 0.02, warm ? -1.83 : 0],
    [62, stroke ? 0.4 : 0.29, 0.7, 1.08, warm ? -1.64 : 0],
    [76, -0.57, -0.34],
    [100, 0, 0],
  ]);
  move(
    mouth,
    `17%{transform:translateX(-.77px) scaleX(.71)}37%{transform:translateY(.91px) rotate(7deg) scale(.83,.77)}58%{transform:translateX(-.45px) rotate(${warm ? -14 : -8}deg) scale(1.13,1.21)}76%{transform:scaleX(.84)}`,
  );
  if (key === "bitcoin")
    move(
      1,
      "15%{transform:translateY(-.4px) scale(.86)}33%{transform:translate(-.14px,-.94px) scale(.19,.87)}46%{transform:translate(.12px,-.36px) scale(.96,.97)}58%{transform:translateY(-1px) scale(.29,.9)}73%{transform:translateY(-.4px) scale(1.09,.91)}",
      19,
      18,
    );
  if (key === "dollar") {
    trace(move, 5, 17, 39);
    move(
      6,
      "14%,47%{opacity:0;transform:scaleY(.41)}63%{opacity:1;transform:scaleY(1.04)}76%{transform:scaleY(.91)}",
      19,
      18,
    );
  }
  if (key === "cog")
    move(
      [2, 3, 4, 5, 6, 7, 8],
      "15%{transform:rotate(-23deg) scale(.81)}34%{transform:translate(.59px,.38px) rotate(84deg) scale(.94)}51%{transform:rotate(158deg) scale(.83)}71%{transform:translate(.42px,.31px) rotate(258deg) scale(.98)}86%{transform:rotate(232deg)}100%{transform:rotate(240deg)}",
      18,
      18,
    );
  if (stroke)
    move(
      5,
      "16%{transform:translate(-1px,-2.26px) rotate(-19deg) scale(.91)}31%{transform:translate(1.21px,-1.31px) rotate(8deg) scale(.83)}44%{transform:translate(-.82px,-.63px) rotate(-17deg) scale(.9)}58%{transform:translate(1.4px,.31px) rotate(9deg) scale(.82)}74%{transform:translate(.48px,-1px) rotate(-9deg) scale(.86)}",
      18,
      19,
    );
  if (warm)
    move(
      5,
      "18%{transform:scale(.67)}34%{transform:translate(-.04px,-.56px) rotate(-11deg) scale(1.13)}46%{transform:scale(.78)}58%{transform:translate(-.21px,-.85px) rotate(6deg) scale(1.11)}71%{transform:scale(.89)}",
      19,
      19,
    );
  if (key === "minus")
    move(
      4,
      "16%{transform:scaleX(.38)}34%{transform:translate(-.76px,.16px) rotate(-59deg) scaleX(.67)}52%{transform:translate(-.53px,.05px) rotate(-158deg) scaleX(.63)}69%{transform:rotate(-188deg)}86%{transform:rotate(-177deg)}100%{transform:rotate(-180deg)}",
    );
}
