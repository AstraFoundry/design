import { score, trace } from "./score.mjs";
import line from "../data/line.json" with { type: "json" };

{
  const { move, ink } = score("play", 1760);
  move(
    1,
    "16%{transform:translateX(-1.32px) scale(.78)}41%,61%{transform:translateX(3.28px) scale(.62)}79%{transform:translateX(-.49px) scale(1.01)}",
    12,
    12,
  );
  ink(
    "M4.5 5.7L9.58 12L4.5 18.3",
    "23%{opacity:0;transform:translateX(-1.6px) scale(.46)}42%,58%{opacity:1;transform:none}75%{opacity:0;transform:translateX(2.38px) scale(.57)}",
    6,
    12,
    1.97,
  );
}
{
  const { move } = score("playing-cards", 2160, { separateStrokes: true });
  // Fan out the back card from the left edge of the face card.
  move(
    2,
    "19%{transform:scaleX(.28)}43%,58%{transform:scaleX(1.16)}77%{transform:scaleX(.77)}",
    7,
    12,
  );
  move(
    1,
    "16%{transform:scale(.87)}34%{transform:rotate(-13deg) scale(.6)}62%{transform:rotate(11deg) scale(1.31)}79%{transform:scale(.91)}",
    14,
    12,
  );
}
{
  const { move } = score("playlist", 2290);
  const poses = [
    [0, 0],
    [15, -3.68],
    [29, 0.43],
    [43, -2.11],
    [58, -4.47],
    [72, 0.3],
    [84, -1.73],
    [100, 0],
  ];
  move(
    1,
    poses
      .map(
        ([t, y]) =>
          `${t}%{d:path("M18 ${18 + y}L18 ${3 + y * 0.26}L21 ${5.5 + y * 0.49}")}`,
      )
      .join(""),
  );
  move(2, poses.map(([t, y]) => `${t}%{transform:translateY(${y}px)}`).join(""));
  for (let i = 0; i < 3; i++)
    move(
      i + 3,
      `${5 + 17 * i}%{transform:none}${17 + 17 * i}%{transform:scaleX(.49)}${34 + 17 * i}%{transform:none}`,
      3,
      5 + 6 * i,
    );
}
{
  const { move, ink } = score("plug", 2090);
  // Show the socket only after withdrawing the prongs. The flexible
  // cable shortens by the same amount that the housing moves down.
  const poses = [
    [0, 0, 0],
    [21, 3.13, 6.12],
    [38, 2.64, 5.51],
    [53, 0.32, 2.36],
    [67, 0.71, 2.42],
    [79, 1.49, 4.37],
    [100, 0, 0],
  ];
  move(2, poses.map(([t, y]) => `${t}%{transform:translateY(${y}px)}`).join(""));
  move(
    1,
    poses
      .map(
        ([t, y, k]) => `${t}%{d:path("M9 ${2 + k}L9 ${9 + y}M15 ${2 + k}L15 ${9 + y}")}`,
      )
      .join(""),
  );
  move(3, poses.map(([t, y]) => `${t}%{d:path("M12 ${18 + y}L12 22")}`).join(""));
  ink(
    "M5 4H19",
    "8%{opacity:0;transform:scaleX(.32)}23%,67%{opacity:1;transform:none}85%{opacity:0;transform:scaleX(.41)}",
    12,
    4,
    2.22,
  );
}
for (const boxed of [false, true]) {
  const { move } = score(boxed ? "plus-square" : "plus-small", 1620, {
    separateStrokes: true,
  });
  // Write the horizontal stroke first. The vertical meets it at centre.
  move(
    2,
    "15%{transform:scaleX(.32)}33%{transform:scaleX(1.16)}56%{transform:none}",
    12,
    12,
  );
  trace(move, 1, 32, 29);
}
{
  const { move } = score("podcast", 2220);
  for (const i of [3, 4]) {
    const offset = (i - 3) * 11;
    move(
      i,
      [offset + 1, offset + 42]
        .map(
          (t) =>
            `${t}%{transform:none;opacity:1}${t + 7}%{transform:scale(1.07);opacity:0}${t + 13}%{transform:scale(.57);opacity:0}${t + 24}%{transform:scale(.86);opacity:1}${t + 33}%{transform:none}`,
        )
        .join(""),
      12,
      11,
    );
  }
  move(1, "14%,55%{transform:scale(1.47)}33%,72%{transform:scale(.67)}", 12, 11);
}
{
  const { move, mask } = score("podium", 2260);
  // The winners rise in bronze, silver, gold order. Keep the crown
  // higher than its neighbours to avoid doubling a vertical stroke.
  const rim = line.podium
    .split("</defs>")
    .at(-1)
    .match(/<path d="(M2 11.8[^"]+)"/)[1];
  const poses = [
    [0, 10, 4, 14],
    [17, 14, 12, 15],
    [29, 14, 10.1, 12],
    [43, 10.5, 8, 14],
    [61, 10, 2.07, 14],
    [76, 10, 5.71, 14],
    [100, 10, 4, 14],
  ];
  move(
    1,
    poses.map(([t, l, , r]) => `${t}%{d:path("M8 ${l}L8 20M16 ${r}L16 20")}`).join(""),
  );
  move(
    2,
    poses
      .map(([t, l, m, r]) => {
        const d = rim.replace(/([.\d]+) ([.\d]+)/g, (_, x, y) => {
          const delta = y < 6 ? m - 4 : y < 12 ? l - 10 : y < 16 ? r - 14 : 0;
          return x + " " + +(+y + delta).toFixed(3);
        });
        return `${t}%{d:path("${d}")}`;
      })
      .join(""),
  );
  mask(1, 2);
}
{
  const { move, mask, ink } = score("pointer", 1840);
  // Only bend the pointing finger. The palm holds its shape.
  const d = line.pointer
    .split("</defs>")
    .at(-1)
    .match(/<path d="(M9 12.297[^"]+)"/)[1];
  const presses = [
    [0, 0],
    [17, 3.95],
    [32, 0.72],
    [47, 4.18],
    [66, 0],
    [79, 1.24],
    [100, 0],
  ];
  move(
    2,
    presses
      .map(
        ([t, y]) =>
          `${t}%{d:path("${d.replace("V3.5", "V" + (3.5 + y)).replace("12 3.5V", "12 " + (3.5 + y) + "V")}")}`,
      )
      .join(""),
  );
  mask(1, 2);
  for (const s of [-1, 1])
    ink(
      `M${10.5 + s * 2.66} 4.37l${s * 2}-1.6`,
      [14, 44]
        .map(
          (t) =>
            `${t}%{opacity:0;transform:scale(.42)}${t + 8}%{opacity:1;transform:none}${t + 18}%{opacity:0;transform:scale(1.19)}`,
        )
        .join(""),
      10.5,
      5,
      1.65,
    );
}
{
  const { move, carry } = score("police-car", 2320);
  carry(
    "17%,61%{transform:translateX(-.85px) scale(.91)}36%,79%{transform:translateX(.82px) scale(.93)}",
    12,
    12,
  );
  const flash = [];
  for (const [t, s] of [
    [8, 1],
    [29, -1],
    [50, 1],
    [71, -1],
  ]) {
    for (const [dt, k] of [
      [0, 0],
      [8, 1],
      [19, 0],
    ]) {
      const a = s > 0 ? k * 2 : 0.32 * k,
        b = s < 0 ? k * 2 : 0.32 * k;
      flash.push(
        `${t + dt}%{opacity:${k};d:path("M${5.894 - a} 2.447L6.106 2.553M${18.606 + b} 2.447L18.394 2.553")}`,
      );
    }
  }
  move(1, flash.join(""));
}
{
  const { move, dot } = score("popcorn", 2240, { separateStrokes: true });
  move(
    1,
    "18%,48%{transform:scaleY(.52)}31%,62%{transform:scaleY(1.08)}78%{transform:scaleY(.79)}",
    12,
    8,
  );
  for (const [t, x, s] of [
    [10, 8, -1],
    [39, 16, 1],
    [60, 11, -1],
  ])
    dot(
      x,
      6,
      1.3,
      `${t}%{opacity:0;transform:scale(.32)}${t + 10}%{opacity:1;transform:translate(${s * 3}px,-3.7px)}${t + 22}%{opacity:0;transform:translate(${s * 6}px,.21px) scale(.78)}`,
    );
}
{
  const { move } = score("pos-terminal", 2340);
  move(
    5,
    "13%{transform:translateY(-.62px)}33%,72%{transform:translateY(3.66px)}88%{transform:translateY(-.18px)}",
  );
  for (let i = 0; i < 3; i++)
    move(
      i + 2,
      `${31 + 9 * i}%{transform:none}${37 + 9 * i}%{transform:scale(1.57)}${44 + 9 * i}%{transform:scale(.62)}${52 + 9 * i}%{transform:none}`,
      8 + i * 4,
      17,
    );
  move(
    1,
    "26%{transform:scaleX(.14)}61%{transform:scaleX(1.14)}76%{transform:scaleX(.85)}",
    12,
    12,
  );
}
{
  const { move } = score("power", 1860);
  move(
    2,
    "22%{transform:translateY(4.27px)}39%{transform:translateY(-.31px)}57%{transform:translateY(.73px)}",
  );
  move(
    1,
    "0%,100%{stroke-dasharray:1.2 1.2;stroke-dashoffset:0}18%{stroke-dashoffset:1.12;opacity:.14}28%{opacity:1}71%{stroke-dashoffset:0}",
  );
}
{
  const { move } = score("power-bank", 1900, { separateStrokes: true });
  trace(move, 2, 18, 37);
  for (const i of [3, 4])
    move(
      i,
      `28%,${32 + 11 * (i - 3)}%{transform:scale(.21);opacity:0}${53 + 11 * (i - 3)}%{opacity:1;transform:scale(1.39)}${71 + 11 * (i - 3)}%{transform:none}`,
    );
}
