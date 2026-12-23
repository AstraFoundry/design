import { score, trace } from "./score.mjs";

// Keep the symbol readable while each terminal travels. Animate
// complete branches about the centre of the circle they join.
const symbol = (name, ms) => score("gender-" + name, ms);
{
  const { move } = symbol("agender", 2150);
  move(
    2,
    "14%{transform:rotate(-21deg)}38%{transform:rotate(92deg)}62%{transform:rotate(188deg)}84%{transform:rotate(354deg)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
}
for (const [name, x, y, parts, angles] of [
  ["androgyne", 9, 15, [1, 3, 4], [-14, 39, -31, 11]],
  ["demiboy", 10, 14, [2, 3], [14, -38, 21, -9]],
  ["male", 10, 14, [2, 3, 4], [-23, 37, -24, 8]],
  ["travesti", 15, 15, [2, 3], [17, -39, 32, -12]],
]) {
  const { move, carry } = symbol(name, 2320);
  move(
    parts,
    angles.map((a, j) => `${[16, 37, 61, 79][j]}%{transform:rotate(${a}deg)}`).join(""),
    x,
    y,
  );
  carry(
    "16%{transform:scale(.93)}37%,61%{transform:scale(.84)}79%{transform:scale(.93)}",
    x,
    y,
  );
}
{
  const { move } = symbol("bigender", 2480);
  move(
    [2, 3],
    "17%{transform:rotate(29deg)}38%{transform:rotate(-22deg) scale(.96)}59%{transform:rotate(14deg)}79%{transform:none}",
    11,
    11,
  );
  move(
    [4, 5],
    "17%{transform:rotate(-14deg)}39%{transform:rotate(34deg)}65%{transform:rotate(-13deg)}",
    11,
    11,
  );
}
for (const [name, span] of [
  ["demigirl", 0],
  ["female", 3],
  ["femme", 5],
]) {
  const { move } = symbol(name, 2350 + span * 30);
  const beats =
    span === 0
      ? [
          [0, 18, 21],
          [16, 19, 22],
          [38, 17, 20],
          [58, 20, 23],
          [78, 17.45, 20.5],
          [100, 18, 21],
        ]
      : [
          [0, 18, 21],
          [19, 17, 19.94],
          [39, 20, 23],
          [64, 17, 19.8],
          [82, 18.63, 21.66],
          [100, 18, 21],
        ];
  move(2, beats.map(([t, , b]) => `${t}%{d:path("M12 14V${b}")}`).join(""));
  const left = span === 5 ? 5 : 3;
  move(
    3,
    beats
      .map(([t, y], j) => {
        const k = [1, 0.49, 1.32, 0.67, 1.14, 1][j];
        return `${t}%{d:path("M${12 - left * k} ${y}H${12 + span * k}")}`;
      })
      .join(""),
  );
}
{
  const { move } = symbol("epicene", 2460);
  move(
    [2, 3],
    "14%{transform:rotate(-16deg)}41%{transform:rotate(78deg)}68%{transform:rotate(196deg)}84%{transform:rotate(174deg)}100%{transform:rotate(180deg)}",
    12,
    12,
  );
  move(
    4,
    "16%{transform:scale(.64)}36%{transform:scale(2.31)}52%{transform:scale(.73)}67%{transform:scale(1.63)}",
  );
}
{
  const { move } = symbol("genderfluid", 2590);
  // Rotate all terminals together so the diagonal crossbars
  // never sweep into either tangent.
  move(
    [1, 5, 6, 9, 7, 8, 2, 3],
    "16%{transform:rotate(19deg) scale(.83)}42%{transform:rotate(-29deg) scale(.81)}64%{transform:rotate(27deg) scale(.83)}84%{transform:rotate(-7deg) scale(.94)}",
    12,
    12,
  );
  move(4, "24%{transform:scale(1.75)}41%{transform:scale(.6)}72%{transform:scale(1.55)}");
}
for (const name of ["genderless", "neutrois"]) {
  const { move } = symbol(name, 2280);
  const bar = name === "genderless";
  move(
    2,
    bar
      ? "19%{transform:rotate(-26deg)}42%{transform:rotate(45deg)}68%{transform:rotate(-12deg)}"
      : "17%{transform:rotate(28deg)}36%{transform:rotate(-77deg)}59%{transform:rotate(16deg)}81%{transform:rotate(-9deg)}",
    12,
    15,
  );
  if (bar)
    move(
      3,
      "21%{transform:rotate(-49deg)}43%{transform:rotate(33deg)}72%{transform:rotate(-19deg)}",
      12,
      15,
    );
}
{
  const { move } = symbol("genderqueer", 2390);
  trace(move, 4, 17, 22);
  trace(move, 3, 44, 25, true);
  move(
    2,
    "18%{transform:scaleY(.71)}36%{transform:none}64%{transform:none}78%{transform:scaleY(1.14)}",
    12,
    11,
  );
}
{
  const { move } = symbol("hermaphrodite", 2240);
  move(
    4,
    "18%{transform:scale(1.67,.74)}37%{transform:scale(.61,1.38)}58%{transform:scale(1.39,.87)}77%{transform:scale(.88,1.11)}",
    12,
    6,
  );
  move(
    [1, 2],
    "17%{transform:rotate(14deg)}37%{transform:rotate(-27deg)}57%{transform:rotate(19deg)}76%{transform:rotate(-7deg)}",
    12,
    10,
  );
}
{
  const { move } = symbol("intergender", 2310);
  move(
    [1, 2, 4],
    "17%{transform:rotate(-11deg) scale(.96)}41%{transform:rotate(11deg) scale(.96)}64%{transform:rotate(-10deg) scale(.96)}79%{transform:rotate(8deg)}",
    9,
    9,
  );
}
{
  const { move } = symbol("third", 2310);
  const stops = [
    [0, 8],
    [18, 7],
    [43, 9.02],
    [64, 7],
    [82, 8.6],
    [100, 8],
  ];
  move(2, stops.map(([t, x]) => `${t}%{d:path("M11 12H${x}")}`).join(""));
  move(
    3,
    stops
      .map(
        ([t, x]) =>
          `${t}%{transform:translateX(${x - 8}px) scale(${1 + (x - 8) * 0.17})}`,
      )
      .join(""),
    8,
    12,
  );
}
{
  const { move } = symbol("transgender", 2660);
  for (const [j, parts] of [
    [2, 3],
    [7, 8],
    [4, 5, 6],
  ].entries()) {
    const t = 9 + 14 * j;
    move(
      parts,
      `${t}%{transform:none}${t + 13}%{transform:rotate(17deg) scale(.97)}${t + 27}%{transform:rotate(-19deg) scale(.93)}${t + 41}%{transform:rotate(7deg)}${t + 57}%{transform:none}`,
      12,
      12,
    );
  }
}
