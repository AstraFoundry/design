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
// The chin quivers after the eyes squeeze shut. The crossed eyes
// keep their separate pen cues even when the mouth is laughing.
for (const key of ["sad-dizzy", "smile-dizzy", "xd"]) {
  const { move } = face(key, key === "xd" ? 2370 : 2590);
  const sad = key === "sad-dizzy",
    laugh = key === "xd";
  move(
    1,
    sad
      ? "16%{transform:scale(1.08,.94)}32%{transform:scale(.97,1.05)}53%{transform:scale(1.08,.92)}68%{transform:scale(.96,1.03)}"
      : "16%{transform:scale(.94,1.05)}34%{transform:scale(1.06,.93)}47%{transform:scale(.96,1.08)}63%{transform:scale(1.07,.91)}76%{transform:scale(.98,1.04)}",
  );
  move(
    2,
    sad
      ? "14%{transform:translate(-1.32px,-.5px) rotate(-21deg) scaleX(.63)}34%{transform:translate(1.13px,.42px) rotate(16deg) scale(.81,1.16)}49%{transform:translate(-1.08px,-.53px) rotate(-11deg) scale(1.16,.79)}67%{transform:translateX(.78px) rotate(9deg)}81%{transform:translateX(-.36px)}"
      : laugh
        ? "15%{transform:scale(.89,.51)}32%{transform:scale(1.14,1.04)}47%{transform:scale(.96,.49)}63%{transform:scale(1.12,1.06)}78%{transform:scale(.87,.73)}"
        : "17%{transform:translateX(-1.24px) rotate(18deg) scale(.71,.8)}37%{transform:translate(1.04px,.47px) rotate(-13deg) scale(1.21,1.18)}58%{transform:translateX(-.93px) rotate(12deg) scaleX(.72)}77%{transform:translateX(.41px) rotate(-6deg)}",
  );
}
{
  const { move } = face("neutral", 2750);
  gaze(move, 2, [
    [0, 0, 0],
    [14, 0, 1.23],
    [22, 0, 0.41, 1.09],
    [36, -1.61, -0.72],
    [52, -1.61, -0.72],
    [61, 1.6, -0.72],
    [72, 1.6, -0.72],
    [79, 0.65, 0.23, 1.12],
    [88, 0, 0.54],
    [100, 0, 0],
  ]);
  move(
    1,
    "21%{transform:scale(1.04,.92)}44%{transform:translateX(-.65px) scale(.97,1.03)}68%{transform:translateX(.65px) scale(.97,1.03)}79%{transform:scale(1,.96)}",
  );
}
for (const key of ["nervous", "sick", "wrrr"]) {
  const { move, carry } = face(key, key === "sick" ? 2840 : 2410);
  const growl = key === "wrrr",
    sick = key === "sick";
  if (growl)
    for (const s of [-1, 1])
      move(
        s === 1 ? 4 : 3,
        `13%{transform:translate(${s * 0.49}px,-.38px) scale(.68)}31%{transform:translate(${-s * 0.89}px,.49px) scale(1.2,.75)}49%{transform:translate(${-s * 0.51}px,.19px) scale(.95,1.18)}63%{transform:translate(${-s * 0.74}px,.38px) scale(1.16,.68)}`,
      );
  else
    gaze(
      move,
      2,
      sick
        ? [
            [0, 0, 0],
            [16, -0.61, 1],
            [29, -0.38, 0.35, 1.17, 1.4],
            [45, 0.67, -0.78, 1.21, 1.18],
            [57, 0.75, 0.74],
            [71, 0.33, 0.43, 1, 1.21],
            [86, 0, -0.21],
            [100, 0, 0],
          ]
        : [
            [0, 0, 0],
            [11, -1.71, 0.22],
            [21, 1.81, 0.51],
            [28, 0.13, 0, 1.17],
            [39, -1.36, -1],
            [49, 1.71, -0.89],
            [62, 1.57, -0.79],
            [71, 0, 0.3, 1.2],
            [83, -0.36, 0.61],
            [100, 0, 0],
          ],
    );
  if (sick)
    carry(
      "15%{transform:rotate(-11deg) scale(1,.95)}32%{transform:rotate(6deg) scale(.95,1.08)}51%{transform:rotate(12deg) scale(1.08,.89)}67%{transform:rotate(-7deg) scale(.95,1.03)}81%{transform:rotate(3deg)}",
      12,
      12,
    );
  if (growl)
    carry(
      "15%{transform:scale(.91)}32%{transform:scale(1.09) rotate(-7deg)}39%{transform:scale(1.06) rotate(6deg)}47%{transform:scale(1.08) rotate(-5deg)}55%{transform:scale(1.07) rotate(6deg)}63%{transform:scale(1.04) rotate(-4deg)}79%{transform:scale(.96)}",
      12,
      12,
    );
  const keys = sick
    ? [
        [0, 0, 1],
        [18, -1.25, 0.64],
        [36, 1.18, 0.8],
        [49, 0, 0.6],
        [61, -1.11, 0.74],
        [78, 0.46, 1.02],
        [100, 0, 1],
      ]
    : [
        [0, 0, 1],
        [15, -0.56, 0.79],
        [26, 0.79, 0.8],
        [34, -0.86, 0.86],
        [41, 0.76, 0.87],
        [49, -0.86, 0.85],
        [57, 0.72, 0.87],
        [66, -0.56, 0.92],
        [78, 0.34, 0.81],
        [100, 0, 1],
      ];
  move(
    growl ? 2 : 4,
    keys
      .map(([t, x, k]) => `${t}%{transform:translateX(${x}px) scale(${k},${2 - k})}`)
      .join(""),
  );
}
{
  const { move } = face("sad", 2810);
  gaze(move, 2, [
    [0, 0, 0],
    [16, 0, -0.71],
    [29, -0.61, 0.68],
    [42, -1, 0.41, 1.27, 1.59],
    [59, -0.83, 0.58, 1.24, 1.54],
    [73, -0.68, 1.27],
    [86, -0.32, 1.14],
    [100, 0, 0],
  ]);
  move(
    4,
    "17%{transform:translateY(-.54px) scale(.73,.69)}36%{transform:translateY(1.09px) scale(1.11,1.3)}47%{transform:translate(-.53px,.43px) scaleX(.72)}56%{transform:translate(.54px,.9px) scaleX(.87)}65%{transform:translate(-.31px,.43px) scaleX(.73)}82%{transform:translateY(.86px) scale(1.15,1.14)}",
  );
}
{
  const { move, carry } = face("sad-squint", 2460);
  carry(
    "15%{transform:scale(.96,1.08)}34%{transform:translateY(1px) scale(1.07,.85)}52%{transform:scale(.97,1.03)}66%{transform:translateY(.63px) scale(1.02,.93)}",
    12,
    12,
  );
  for (const s of [-1, 1])
    move(
      s === 1 ? 4 : 3,
      `16%{transform:translateX(${s * 0.8}px) scaleX(.7)}32%{transform:translateX(${-s * 0.61}px) scale(1.19,.61)}51%{transform:translateX(${s * 0.34}px) scale(.87,1.04)}65%{transform:scale(1.14,.74)}`,
    );
  move(
    2,
    "16%{transform:scale(.61,.87)}34%{transform:translateY(-.57px) scale(1.19,1.17)}50%{transform:scaleX(.77)}66%{transform:scale(1.13,1.17)}",
  );
}
for (const [key, eyes, mouth] of [
  ["pin", 2, 4],
  ["plus", 4, 6],
  ["search", 2, 4],
  ["share", 2, 4],
  ["spark", 2, 4],
  ["up", 4, 6],
]) {
  const { move } = face(key, 2670);
  const lens = key === "search",
    pin = key === "pin";
  gaze(move, eyes, [
    [0, 0, 0],
    [14, -0.92, -0.63],
    [27, lens ? 0.22 : 1.23, pin ? -0.24 : 0.76],
    [39, lens ? 1.42 : 1, 1.21],
    [54, lens ? 0.84 : 0.14, lens ? 0.47 : 1.18],
    [64, lens ? 0.51 : 0.72, 0.46, 1.14, -1.18],
    [78, -0.36, -0.57],
    [100, 0, 0],
  ]);
  move(
    mouth,
    "15%{transform:translateX(-.81px) scaleX(.72)}34%{transform:translate(-.36px,.68px) scale(.78,1.06)}53%{transform:translate(-.67px,-.15px) rotate(-12deg) scale(.85,1.21)}71%{transform:scaleX(.89)}",
  );
  if (pin)
    move(
      [5, 6],
      "14%{transform:scale(.91,.74)}32%{transform:translate(-.12px,-1.62px) rotate(-8deg) scale(.82)}48%{transform:translateY(.14px) scale(1.04,.91)}64%{transform:translateY(-1px) scale(.92)}77%{transform:scale(1,.97)}",
      19,
      19,
    );
  if (lens)
    move(
      [5, 6],
      "16%{transform:translate(-.76px,.72px) rotate(21deg) scale(.76)}33%{transform:translate(-.77px,-1.61px) rotate(-31deg) scale(.77)}48%{transform:translate(1.29px,-1.38px) rotate(38deg) scale(.81)}62%{transform:translate(.94px,.82px) rotate(76deg) scale(.71)}78%{transform:translate(-.53px,.14px) rotate(4deg) scale(.88)}",
      18,
      18,
    );
  if (key === "plus") {
    move(
      2,
      "16%{transform:scaleX(.46)}34%{transform:translateY(-.93px) scaleX(1.04)}51%{transform:scaleX(.73)}69%{transform:scaleX(1.06)}",
    );
    trace(move, 3, 23, 32);
  }
  if (key === "share" || key === "up") {
    const diag = key === "share";
    move(
      diag ? [5, 6] : [2, 3],
      `16%{transform:translate(${diag ? -0.64 : 0}px,1px) scale(.67)}36%{transform:translate(${diag ? 1 : 0}px,-1.13px) scale(.91)}53%{transform:translate(${diag ? -0.48 : 0}px,.73px) scale(.74)}72%{transform:translate(${diag ? 0.46 : 0}px,-.67px) scale(.92)}`,
      19,
      19,
    );
  }
  if (key === "spark")
    move(
      5,
      "13%{transform:rotate(-17deg) scale(.61)}32%{transform:translateY(-.62px) rotate(45deg) scale(1.05)}52%{transform:rotate(116deg) scale(.62)}73%{transform:rotate(194deg) scale(.94)}87%{transform:rotate(173deg)}100%{transform:rotate(180deg)}",
      19,
      19,
    );
}
{
  const { move } = face("puzzled", 2720);
  move(
    [2, 3, 4],
    "14%{transform:translate(-.72px,.83px) rotate(-6deg)}32%{transform:translate(.84px,-.62px) rotate(13deg)}54%{transform:translate(.47px,-.32px) rotate(-4deg)}71%{transform:translate(.84px,.21px) rotate(8deg)}",
    12,
    12,
  );
  move(
    5,
    "16%,49%{transform:translateY(-1.53px) scale(.23);opacity:0}62%{transform:translateY(.64px) scale(1.27);opacity:1}78%{transform:scale(.83)}",
  );
  trace(move, 6, 17, 36, true);
}
{
  const { move } = face("silence");
  gaze(move, 2, [
    [0, 0, 0],
    [18, -1.56, 0],
    [41, 1.43, 0.42],
    [59, 0, 1.26],
    [69, 0, 0.63, 1.17, 0.89],
    [79, 0, 0.71],
    [100, 0, 0],
  ]);
  for (const i of [5, 6, 7]) {
    const t = 14 + (i - 5) * 11;
    move(
      i,
      `14%,${t}%{transform:scaleY(.11)}${t + 15}%{transform:scaleY(1.29)}${t + 28}%{transform:scaleY(.86)}${t + 44}%{transform:scaleY(1.08)}`,
    );
  }
}
for (const sing of [false, true]) {
  const { move, carry } = face(sing ? "sing" : "surprised", sing ? 2810 : 2360);
  if (sing) {
    carry(
      "15%{transform:rotate(-12deg)}38%{transform:rotate(13deg) scale(1.04)}59%{transform:rotate(-11deg)}77%{transform:rotate(6deg)}",
      12,
      12,
    );
    gaze(
      move,
      2,
      [
        [0, 0, 0],
        [13, -0.87, 1.12],
        [27, -0.36, 0.91, 1.11, -1.8],
        [44, 1, 0.4, 1.17, -1.61],
        [53, 0, 1.04],
        [67, -0.82, 0.79, 1.12, -1.83],
        [81, 0.54, 0.36],
        [100, 0, 0],
      ],
      9,
    );
    move(
      4,
      "13%{transform:translateX(-1.24px) scale(.61)}29%{transform:translateX(-2.43px) scale(1.17)}42%{transform:translateX(-4.5px) scale(.73,.98)}53%{transform:translateX(-3px) scale(.68)}67%{transform:translateX(-1.27px) scale(.89,1.11)}79%{transform:translateX(-.63px) scale(.81)}",
    );
  } else {
    carry(
      "15%{transform:translateY(1px) scale(1.07,.86)}29%{transform:translateY(-.76px) scale(.95,1.06)}47%{transform:translateY(.61px) scale(1.03,.94)}62%{transform:scale(.97,1.03)}",
      12,
      12,
    );
    move(
      [2, 3],
      "15%{transform:translateY(.97px) scale(1.29,.42)}31%{transform:translateY(-1.1px) scale(1.34)}49%{transform:scale(1.14)}67%{transform:translateY(-.56px) scale(1.2)}",
    );
    move(
      4,
      "16%{transform:scale(.74,.43)}31%{transform:translateY(-1.24px) scale(1.22,1.42)}48%{transform:scale(.76,.96)}64%{transform:translateY(-.69px) scale(1.14,1.21)}",
    );
  }
}
{
  const { move } = face("smile", 2530);
  gaze(move, 2, [
    [0, 0, 0],
    [15, -1.14, 0.52],
    [29, -0.85, 0],
    [42, 0, 0.41, 1.24, -2.08],
    [56, 0.58, 0.53, 1.31, -2.43],
    [71, 0.83, -0.35],
    [100, 0, 0],
  ]);
  move(
    4,
    '0%,100%{d:path("M9.5 15Q12 17.1 14.5 15")}17%{d:path("M9 15Q10.8 15.5 12.6 15")}37%{d:path("M8 14Q12 18.8 16 14")}56%{d:path("M8.6 13.8Q12.2 20 15.8 13.8")}73%{d:path("M10.2 15Q12.6 16.1 15 15")}',
  );
}
for (const smile of [false, true]) {
  const { move, carry } = face(smile ? "smile-beam" : "unamused", 2680);
  const mouth = smile ? 4 : 2;
  carry(
    smile
      ? "16%{transform:translateY(.68px) scale(.94,.86)}33%{transform:translateY(-.79px) rotate(-13deg) scale(1.03)}49%{transform:translateY(.71px) scale(1,.97)}66%{transform:rotate(8deg) scale(1.02)}"
      : "24%{transform:rotate(-18deg)}42%{transform:rotate(-14deg)}65%{transform:rotate(7deg)}",
    12,
    12,
  );
  for (const s of [-1, 1])
    move(
      (smile ? 2 : 3) + (s + 1) / 2,
      smile
        ? `15%{transform:translateY(.86px) scaleY(.58)}33%{transform:translate(${-s * 0.38}px,-.67px) scale(1.04,1.34)}49%{transform:scaleY(.77)}64%{transform:translateY(-.56px) scaleY(1.24)}`
        : `17%{transform:translate(-.72px,-.57px) scaleY(.65)}37%{transform:translate(-.43px,${s * 1.02}px) rotate(${-s * 12}deg)}57%{transform:translate(.66px,-.45px) scale(.91,.44)}71%{transform:translateX(.71px) scaleY(.79)}`,
    );
  move(
    mouth,
    smile
      ? "16%{transform:scale(.72,.6)}33%{transform:translateY(-.54px) scale(1.38,1.25)}49%{transform:scale(.88,.71)}67%{transform:scale(1.24,1.15)}"
      : "19%{transform:translateX(-2.14px) rotate(19deg) scaleX(.68)}38%{transform:translateX(-1.68px) rotate(39deg)}58%{transform:translateX(.76px) rotate(21deg) scaleX(.63)}76%{transform:rotate(-8deg)}",
  );
}
for (const wink of [true, false]) {
  const { move, carry } = face(wink ? "tongue-wink" : "tongue", 2560);
  carry(
    `16%{transform:rotate(${wink ? 8 : -7}deg)}36%{transform:rotate(${wink ? -15 : 12}deg) scale(1.05)}56%{transform:rotate(${wink ? -9 : -13}deg)}74%{transform:rotate(${wink ? 6 : 9}deg)}`,
    12,
    12,
  );
  if (wink) {
    move(
      2,
      "19%{transform:translateX(1px)}32%{transform:scale(1.44,.36)}48%{transform:translateX(-.72px)}67%{transform:scale(1.21,.71)}",
    );
    move(
      5,
      "17%{transform:scale(.73,1.18)}32%{transform:scale(1.19,.52)}51%{transform:scale(.84,1.34)}69%{transform:scale(1,.68)}",
    );
  } else
    gaze(move, 2, [
      [0, 0, 0],
      [16, 1.21, 0.65],
      [35, 0.64, 0.12, 1.1, -1.47],
      [49, -0.91, -0.72],
      [61, -1.1, 0, 1.23, -1.67],
      [78, 0.73, 0],
      [100, 0, 0],
    ]);
  move(
    wink ? [3, 4] : 4,
    "15%{transform:scale(.86,.22)}32%{transform:translateY(-.68px) skewX(-10deg) scale(1,1.14)}49%{transform:skewX(9deg) scale(.94,.63)}66%{transform:translateY(-.46px) skewX(-8deg) scale(1.04,1.09)}78%{transform:scale(.91,.83)}",
    12,
    14,
  );
}
{
  const { move, carry } = face("wink", 2450);
  carry(
    "19%{transform:rotate(7deg)}36%{transform:rotate(-17deg)}53%{transform:rotate(-11deg)}71%{transform:rotate(5deg)}",
    12,
    12,
  );
  move(
    2,
    "18%{transform:translateX(-1.47px)}34%{transform:scale(1.19)}49%{transform:translateX(.7px)}63%{transform:scale(1.3,.36)}78%{transform:scale(1.1)}",
  );
  move(
    4,
    "17%{transform:translateX(-.74px) scale(.71,1.11)}32%{transform:translateX(.43px) scale(1.4,.38)}48%{transform:scale(.89,1.08)}62%{transform:scale(1.2,.52)}",
  );
  move(
    3,
    "18%{transform:scale(.72,.64)}35%{transform:rotate(-14deg) scale(1.24,1.16)}56%{transform:rotate(-8deg) scale(1.06)}71%{transform:scaleX(.84)}",
  );
}
