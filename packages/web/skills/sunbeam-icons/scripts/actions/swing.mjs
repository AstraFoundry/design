import { pose, score, trace } from "./score.mjs";
{
  const { move } = score("pendulum", 2930);
  // The string and bob share a pivot and velocity at the support.
  move(
    [1, 2],
    "18%{transform:rotate(-52deg)}39%{transform:rotate(11deg)}59%{transform:rotate(-43deg)}78%{transform:rotate(5deg)}91%{transform:rotate(-8deg)}",
    12,
    3,
  );
}
pose(
  "pennant",
  2600,
  [
    [0, 19, 8, 0],
    [15, 17.4, 9, 1.68],
    [34, 21, 6.41, -1.92],
    [51, 16.6, 9.73, 1.86],
    [68, 20.5, 7.21, -1.37],
    [86, 18, 8.32, 0.84],
    [100, 19, 8, 0],
  ],
  (x, y, d) => {
    const edge = (a, b) =>
      `C13 ${a + (y - a) / 3 + d} ${x - 2.5} ${a + (2 * (y - a)) / 3 - d} ${x} ${b}`;
    return [`M10 4${edge(4, y)}M10 12${edge(12, y)}`];
  },
  [3],
);
{
  const { move } = score("pentagram", 2620);
  move(
    2,
    "14%{transform:rotate(-14deg) scale(.82)}37%{transform:rotate(102deg) scale(.57)}53%{transform:rotate(219deg) scale(.81)}72%{transform:rotate(326deg) scale(.65)}87%{transform:rotate(373deg) scale(.92)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
}
{
  const { move, carry } = score("pepper", 2450);
  carry(
    "16%{transform:rotate(13deg) scale(.86)}33%{transform:translateY(-1px) rotate(-23deg) scale(1,.91)}47%{transform:translateY(1px) rotate(9deg) scale(1.04,.88)}62%{transform:rotate(-17deg) scale(.97)}76%{transform:rotate(6deg) scale(.94)}",
    12,
    12,
  );
  move(
    2,
    "19%{transform:rotate(-22deg) scale(.74)}38%{transform:rotate(31deg) scale(1.04)}54%{transform:rotate(-26deg) scale(.87)}71%{transform:rotate(18deg)}",
    16,
    8,
  );
}
{
  const { move } = score("percentage", 2490);
  trace(move, 3, 23, 31);
  for (const [i, t] of [
    [1, 25],
    [2, 7],
  ])
    move(
      i,
      `${t}%{transform:scale(.76)}${t + 15}%{transform:translate(${i === 1 ? -2.13 : 2.13}px,${i === 1 ? 0.42 : -0.42}px) scale(1.52)}${t + 27}%{transform:scale(.77)}${t + 43}%{transform:translateY(${i === 1 ? -1.27 : 1.27}px) scale(1.18)}${t + 58}%{transform:none}`,
    );
}
pose(
  "perspective",
  2810,
  [
    [0, 4.16, 5.88, 5, 19],
    [16, 2.83, 7.68, 4, 17],
    [33, 5.14, 5.14, 6.14, 17.86],
    [52, 7.63, 3.12, 6.43, 20.12],
    [69, 5.86, 4.01, 5.12, 19.13],
    [84, 3.71, 6.38, 4.53, 18.58],
    [100, 4.16, 5.88, 5, 19],
  ],
  (a, b, l, r) => [
    `M${l + 1} ${a}L${r - 1} ${b}Q${r} ${b} ${r} ${b + 1}V${23 - b}Q${r} ${24 - b} ${r - 1} ${24 - b}L${l + 1} ${24 - a}Q${l} ${24 - a} ${l} ${23 - a}V${a + 1}Q${l} ${a} ${l + 1} ${a}`,
  ],
);
{
  const { move } = score("pet-bowl", 2670);
  for (const i of [1, 2]) {
    const t = i === 1 ? 0 : 12;
    move(
      i,
      `${t + 14}%{transform:scaleY(.76)}${t + 32}%{transform:scaleY(1.36)}${t + 49}%{transform:scaleY(.84)}${t + 66}%{transform:scaleY(1.13)}${t + 82}%{transform:none}`,
      12,
      15,
    );
  }
}
for (const key of ["done", "end", "ringing"]) {
  const ring = key === "ringing",
    done = key === "done";
  const { move } = score("phone-" + key, ring ? 2490 : 2270);
  move(
    ring ? 4 : 1,
    ring
      ? "14%{transform:rotate(-11deg) scale(.91)}22%{transform:rotate(9deg) scale(.89)}31%{transform:rotate(-7deg) scale(.95)}44%{transform:rotate(4deg) scale(.92)}57%{transform:rotate(-9deg) scale(.94)}65%{transform:rotate(6deg) scale(.93)}76%{transform:rotate(-4deg)}"
      : done
        ? "13%{transform:scale(.83)}31%{transform:translate(-.84px,-.97px) rotate(-21deg) scale(.91)}46%{transform:rotate(-12deg) scale(.94)}61%{transform:translateY(-.77px) rotate(-19deg) scale(.93)}78%{transform:rotate(4deg) scale(.96)}"
        : "17%{transform:translate(-.72px,-1px) rotate(-18deg) scale(.87)}37%{transform:translateY(1.81px) rotate(39deg) scale(.79)}56%{transform:translateY(1px) rotate(32deg) scale(.78)}76%{transform:rotate(-6deg) scale(.93)}",
    12,
    12,
  );
  if (ring)
    for (const [j, i] of [3, 1, 2].entries()) {
      const t = j * 5;
      move(
        i,
        `${t + 11}%{transform:scale(.29)}${t + 24}%{transform:scale(1.21)}${t + 38}%{transform:scale(.46)}${t + 52}%{transform:scale(1.18)}${t + 66}%{transform:scale(.32)}${t + 80}%{transform:none}`,
      );
    }
}
