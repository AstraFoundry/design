import { score, trace } from "./score.mjs";

{
  const { move, ink } = score("phone", 2040);
  move(
    1,
    "13%{transform:translateY(.46px) scale(.83)}32%,61%{transform:translate(-1.16px,-1.61px) rotate(-12deg) scale(.67)}78%{transform:translateY(.61px) scale(.9)}",
    12,
    12,
  );
  for (const [i, d] of [
    "M13.4 8.12q2.56 0 2.56 2.56",
    "M13.4 4.48q6.12 0 6.12 6.12",
  ].entries()) {
    const t = 23 + i * 11;
    ink(
      d,
      `${t}%{opacity:0;transform:scale(.44)}${t + 15}%{opacity:1;transform:none}${t + 34}%{opacity:0;transform:scale(1.18)}`,
      13.4,
      10.68,
      1.83,
    );
  }
}
{
  const { move } = score("phone-call", 2130);
  // Two outgoing sound waves from the receiver, a pause between rings.
  for (const i of [1, 2]) {
    const t = i === 1 ? 6 : 16;
    move(
      i,
      [t, t + 37]
        .map(
          (p) =>
            `${p}%{transform:scale(.83);opacity:1}${p + 11}%{transform:scale(1.02);opacity:1}${p + 19}%{transform:scale(1.07);opacity:0}${p + 23}%{transform:scale(.52);opacity:0}${p + 32}%{transform:scale(.79);opacity:1}`,
        )
        .join(""),
      22,
      2,
    );
  }
  move(
    3,
    "16%,53%{transform:scale(.86) rotate(-6deg)}29%,68%{transform:scale(.91) rotate(4deg)}",
    12,
    12,
  );
}
for (const dir of ["forwarded", "incoming", "outgoing"]) {
  const { move } = score("phone-" + dir, 1850);
  const incoming = dir === "incoming",
    forward = dir === "forwarded";
  const s = incoming ? -1 : 1;
  const poses = [
    [0, 0, 1],
    [17, -1.58, 0.7],
    [36, 1.37, 0.84],
    [45, 2.51, 0.51],
    [54, -1.68, 0.41],
    [77, 0.32, 1.04],
    [100, 0, 1],
  ];
  move(
    1,
    poses
      .map(
        ([t, d, k]) =>
          `${t}%{transform:translate(${s * d}px,${forward ? 0 : -s * d}px) scale(${k});opacity:${t === 45 || t === 54 ? 0 : 1}}`,
      )
      .join(""),
    17.5,
    forward ? 6 : 6.5,
  );
  move(
    2,
    incoming
      ? "27%{transform:scale(.98)}45%{transform:translate(-1px,1px) scale(.74)}61%{transform:scale(.94)}"
      : "17%{transform:scale(.79)}36%{transform:scale(1.025)}54%{transform:scale(.89)}",
    12,
    12,
  );
}
{
  const { move, ink } = score("phone-hang-up", 1810);
  move(
    1,
    "18%{transform:translateY(-4.17px) rotate(-7deg) scale(.86)}42%{transform:translateY(4.15px)}53%{transform:translateY(2.51px)}67%{transform:translateY(3.92px)}",
    12,
    12,
  );
  ink(
    "M4 21.84H20",
    "24%{opacity:0;transform:scaleX(.27)}39%,63%{opacity:1;transform:none}84%{opacity:0;transform:scaleX(.57)}",
    12,
    21.84,
    1.82,
  );
}
{
  const { move } = score("phone-log", 1930, { separateStrokes: true });
  for (const i of [1, 2, 3]) trace(move, i, 18 * i, 19);
}
{
  const { move } = score("phone-vibrate", 1930);
  const events = [[0, 0]];
  for (const t of [9, 52])
    for (const [i, x] of [1, -1.14, 1.17, -0.96, 0.82, -0.53, 0].entries())
      events.push([t + i * 5, x]);
  move(
    [1, 2],
    events
      .map(
        ([t, x]) =>
          `${t}%{transform:translateX(${x}px) rotate(${x * 3.68}deg) scale(${1 - Math.abs(x) * 0.06})}`,
      )
      .join(""),
    12,
    12,
  );
  for (const [i, x] of [
    [3, 2],
    [4, 22],
  ])
    move(
      i,
      "13%,56%{transform:scaleY(1.59)}27%,71%{transform:scaleY(.61)}40%,84%{transform:scaleY(1.22)}",
      x,
      12,
    );
}
{
  const { move } = score("photo-frame", 2310, { separateStrokes: true });
  // Hold the easel and sweep daylight above the ridge.
  move(
    5,
    "18%{transform:translate(.83px,.79px) scale(1.26)}46%{transform:translate(3.42px,-.55px)}61%{transform:translate(3.74px,1.68px) scale(.75)}78%{transform:translate(1.76px,-.52px)}",
    6,
    5,
  );
  move(
    4,
    '0%,100%{d:path("M5.5 10L8 7.5L10.5 10")}31%{d:path("M5.5 10L9.11 8.15L10.5 10")}58%{d:path("M5.5 10L6.76 6.71L10.5 10")}',
  );
}
