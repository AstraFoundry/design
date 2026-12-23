import { score, trace } from "./score.mjs";
export const replyTimes = [0, 580, 980, 1320, 2000];

for (const shape of ["circle", "square"]) {
  const { move } = score("message-" + shape, 1990);
  // Two bursts of typing with a short pause to read the first.
  for (let i = 0; i < 3; i++) {
    const frames = [];
    for (const t of [6 + 10 * i, 54 + 7 * i])
      frames.push(
        [t, 0, 1],
        [t + 7, shape === "circle" ? -2.79 : -2.41, 1.28],
        [t + 15, 1.04, 0.84],
        [t + 22, 0, 1],
      );
    move(
      i + 1,
      frames
        .map(([t, y, s]) => `${t}%{transform:translateY(${y}px) scale(${s})}`)
        .join(""),
      7 + i * 5,
      12,
    );
  }
  const reply = score("message-" + shape + "-reply", 1660, { separateStrokes: true });
  trace(reply.move, 1, 19, 42, true);
  reply.move(
    2,
    "14%,49%{opacity:0;transform:translateX(3px) scale(.13)}64%{opacity:1;transform:scale(1.21)}76%{transform:scale(.86)}",
    6.1,
    11,
  );
}
{
  const { move } = score("message-square-diff", 2040);
  // Remove the previous line before adding its replacement.
  move(
    2,
    "16%{transform:scaleX(1.41)}34%,64%{transform:translateX(-3.1px) scaleX(.1);opacity:0}81%{transform:scaleX(1.12);opacity:1}",
    12,
    16,
  );
  move(
    1,
    "21%{transform:scale(.83)}37%{transform:translateY(2px) scale(.21) rotate(-33deg);opacity:0}52%{transform:translateY(1.95px) scale(1.48);opacity:1}72%{transform:scale(.93)}",
    12,
    10,
  );
}
{
  const { move } = score("message-square-quote", 1850);
  for (const [i, t, x] of [
    [1, 18, 8.4],
    [3, 39, 15.6],
  ])
    move(
      [i, i + 1],
      `${t - 11}%{transform:none}${t}%{transform:translateY(1px) scale(.51) rotate(-13deg)}${t + 14}%{transform:translateY(-1.67px) scale(1.3) rotate(11deg)}${t + 26}%{transform:translateY(.47px) scale(.96)}${t + 40}%{transform:none}`,
      x,
      12,
    );
}
{
  const { move } = score("message-square-text", 2060);
  for (const [i, start, stop] of [
    [1, 19, 55],
    [2, 58, 81],
  ]) {
    move(
      i,
      `0%,100%{stroke-dasharray:1.25 1.25;stroke-dashoffset:0}13%,${start}%{stroke-dashoffset:1.23;opacity:0}${start + 4}%{opacity:1}${start + 12}%{stroke-dashoffset:.59}${start + 17}%{stroke-dashoffset:.59}${stop}%{stroke-dashoffset:0}`,
    );
  }
}
{
  const duration = replyTimes.at(-1);
  const { move, mask } = score("messages-square", duration);
  // A speaker's tail always stays on their side. Only change rows
  // invisibly. Leave the end of the slower last beat for settling.
  for (const right of [true, false]) {
    const bottom = right ? 0 : 8,
      top = bottom - 8;
    const frames = [];
    const at = (ms, y, s, opacity = 1) =>
      frames.push(
        `${+((100 * ms) / duration).toFixed(3)}%{transform:translateY(${y}px) scale(${s});opacity:${opacity}}`,
      );
    at(0, 0, 1);
    for (let i = 0; i < 4; i++) {
      const begin = replyTimes[i],
        span = (replyTimes[i + 1] - begin) * (i === 3 ? 0.61 : 1);
      const beat = (fraction, ...pose) => at(begin + span * fraction, ...pose);
      if (right === (i % 2 === 0)) {
        beat(0.24, i === 0 ? -2 : top, 0.39, 0);
        beat(0.33, bottom, 0.16, 0);
        beat(0.74, bottom, 1.045);
        beat(1, bottom, 1);
      } else {
        beat(0.28, i === 0 ? 0 : bottom, 0.93);
        beat(0.79, top, 0.9);
        beat(1, top, 0.93);
      }
    }
    at(1860, right ? -4 : 4, 0.72);
    at(duration, 0, 1);
    move(right ? 2 : 1, frames.join(""), right ? 22 : 2, right ? 22 : 14);
  }
  mask("front", 2);
}
{
  const { move } = score("metronome", 2320);
  move(
    [2, 3],
    "12.5%,62.5%{transform:rotate(15deg)}37.5%,87.5%{transform:rotate(-15deg)}",
    12,
    18,
  );
}
{
  const { ink, move } = score("mic", 1940);
  move(
    3,
    "19%,56%{transform:translateY(1.51px)}36%,71%{transform:translateY(-.42px)}",
    12,
    8,
  );
  for (const sign of [-1, 1])
    for (let i = 0; i < 2; i++) {
      const x = 12 + sign * (5.91 + i * 2.93);
      const t = 9 + i * 9;
      ink(
        `M${x} 4.17Q${x + sign * 1.65} 6.53 ${x} 8.89`,
        [t, t + 38]
          .map(
            (p) =>
              `${p}%{opacity:0;transform:translateX(${-1.27 * sign}px) scale(.62)}${p + 11}%{opacity:1;transform:none}${p + 26}%{opacity:0;transform:translateX(${0.62 * sign}px) scaleY(1.22)}`,
          )
          .join(""),
        x,
        6.53,
        1.46,
      );
    }
}
{
  const { move, ink } = score("microscope", 2390);
  move(
    4,
    "13%{transform:translateY(-1.29px)}34%{transform:translateY(2.68px)}52%{transform:translateY(.27px)}68%{transform:translateY(1.96px)}84%{transform:translateY(.86px)}",
  );
  move(1, "16%{transform:translateX(-2.59px)}45%,69%{transform:translateX(.81px)}");
  ink(
    "M9.15 15.91H11.82",
    "9%,88%{opacity:0;transform:translateX(-2.59px)}27%,72%{opacity:1;transform:none}",
    10.5,
    16,
    1.5,
  );
}
{
  const { move, ink } = score("microwave", 2200);
  move(2, "13%,52%{transform:scale(1.49)}22%,41%{transform:scale(.47)}", 17.5, 10);
  move(
    3,
    "51%{transform:scale(.61)}68%{transform:scale(1.51)}78%{transform:scale(.77)}",
    17.5,
    14,
  );
  for (let i = 0; i < 2; i++) {
    const x = 8.18 + 2.64 * i,
      t = 13 + i * 9;
    ink(
      `M${x} 13.34c-1.28-1.07 1.28-1.61 0-2.68`,
      [t, t + 28]
        .map(
          (p) =>
            `${p}%{opacity:0;transform:translateY(.89px) scaleY(.44)}${p + 11}%{opacity:1;transform:none}${p + 26}%{opacity:0;transform:translateY(-.86px) scaleY(.68)}`,
        )
        .join(""),
      x,
      12,
      1.27,
    );
  }
}
{
  const { move, carry } = score("milk", 2220);
  // Keep the free surface close to horizontal as the bottle tips.
  const poses = [
    [0, 0, 0],
    [17, -12, -1.71],
    [38, 18, 2.11],
    [57, -14, -1.94],
    [74, 8, 1.26],
    [88, -4, -0.67],
    [100, 0, 0],
  ];
  carry(
    poses
      .map(
        ([t, a]) => `${t}%{transform:rotate(${a}deg) scale(${1 - Math.abs(a) * 0.006})}`,
      )
      .join(""),
    12,
    12,
  );
  move(
    1,
    poses.map(([t, , dy]) => `${t}%{d:path("M5 ${9 + dy}L19 ${9 - dy}")}`).join(""),
  );
}
