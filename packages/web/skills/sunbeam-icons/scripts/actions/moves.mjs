import { score } from "./score.mjs";
import line from "../data/line.json" with { type: "json" };

for (const snow of [true, false]) {
  const name = snow ? "mountain-snow" : "mountain";
  const { move, dot } = score(name, 2410);
  // Offset the peaks, keeping the foothills fixed. Project the snow
  // boundary through the same vertical map as the taller peak.
  const d = line[name]
    .split("</defs>")
    .at(-1)
    .match(/<path d="(M3.758[^"]+)"/)[1];
  const poses = [
    [0, 1, 1],
    [17, 0.52, 0.58],
    [39, 1.11, 0.61],
    [57, 1, 1.22],
    [73, 1.03, 0.93],
    [100, 1, 1],
  ];
  move(
    snow ? 2 : 1,
    poses
      .map(([t, a, b]) => {
        const shape = d.replace(
          /([.\d]+) ([.\d]+)/g,
          (_, x, y) => x + " " + +(20 - (20 - y) * (x < 12.72 ? a : b)).toFixed(3),
        );
        return `${t}%{d:path("${shape}")}`;
      })
      .join(""),
  );
  if (snow) {
    move(
      1,
      poses
        .map(
          ([t, k]) =>
            `${t}%{d:path("M5.943 ${20 - 11 * k}L8.5 ${20 - 9.4 * k}L11.943 ${20 - 11 * k}")}`,
        )
        .join(""),
    );
  } else
    dot(
      16.82,
      4.31,
      1.84,
      "16%{opacity:0;transform:translateY(3px) scale(.34)}35%{opacity:1;transform:none}54%{opacity:0;transform:translateY(-1.41px) scale(.33)}",
    );
}
{
  const { move } = score("mouse", 1950);
  // The wheel travels toward the palm, lifts and resets for a second scroll.
  move(
    1,
    "12%{transform:translateY(-.97px)}29%{transform:translateY(6.45px)}36%{transform:translateY(7px) scaleY(.3);opacity:0}43%{transform:translateY(-.82px) scaleY(.3);opacity:0}51%{opacity:1;transform:none}68%{transform:translateY(5.63px)}82%{transform:translateY(-.57px)}",
    12,
    8,
  );
}
{
  const { move } = score("mouse-pointer-ban", 1890);
  move(
    3,
    "21%{transform:translate(2.82px,2.82px) scale(.81)}36%{transform:translate(-.36px,-.36px)}54%{transform:translate(2px,2px) scale(.83)}66%{transform:none}",
    9,
    9,
  );
  move(
    [1, 2],
    "17%{transform:none}31%{transform:rotate(-36deg) scale(.69)}46%{transform:rotate(16deg) scale(1.08)}63%{transform:rotate(-19deg)}78%{transform:rotate(7deg)}",
    17.5,
    17.5,
  );
}
{
  const { move } = score("mouse-pointer-click", 1800);
  move(
    2,
    "18%,57%{transform:translate(-2px,-2px) scale(.84)}32%,69%{transform:scale(1.035)}",
    10.45,
    10.45,
  );
  move(
    1,
    [17, 56]
      .map(
        (t) =>
          `${t}%{opacity:0;transform:scale(.19)}${t + 9}%{opacity:1;transform:scale(1.06)}${t + 21}%{transform:none}`,
      )
      .join(""),
    9,
    9,
  );
}
{
  const { move } = score("move", 2270);
  // Pass the drag clockwise, keeping every shaft pinned at the centre.
  for (const [i, part] of [1, 4, 2, 3].entries()) {
    const t = 9 + i * 17;
    move(
      part,
      `${t}%{transform:scale(.68)}${t + 10}%{transform:scale(1.04)}${t + 22}%{transform:scale(.54)}${t + 31}%{transform:scale(.82)}90%{transform:none}`,
      12,
      12,
    );
  }
}
for (const dir of ["horizontal", "vertical", "diagonal", "diagonal-2"]) {
  const name = "move-" + dir;
  const { move } = score(name, 1910);
  const d = line[name].match(/<path d="([^"]+)"/)[1];
  // Move one tip at a time. The shaft starts and ends at the same
  // coordinates as the two heads, even during the change of direction.
  const unit = {
    horizontal: [1, 0],
    vertical: [0, 1],
    diagonal: [0.8, -0.8],
    "diagonal-2": [0.8, 0.8],
  }[dir];
  const phases = [
    [0, 0, 0],
    [19, 6, -1],
    [34, 6, 0],
    [53, 0, -6],
    [69, 1, -6],
    [83, 2, -2],
    [100, 0, 0],
  ];
  move(
    1,
    phases
      .map(([t, a, b]) => {
        let n = 0;
        const shape = d.replace(/([.\d]+) ([.\d]+)/g, (_, x, y) => {
          const delta = [a, b, b, b, b, a, a, a][n++];
          return +x + unit[0] * delta + " " + (+y + unit[1] * delta);
        });
        return `${t}%{d:path("${shape}")}`;
      })
      .join(""),
  );
}
{
  const { move } = score("muffin", 1990, { separateStrokes: true });
  // The cake rises out of a stationary paper case.
  move(
    1,
    "18%{transform:scaleY(.37)}44%{transform:scaleY(1.11)}57%{transform:scaleY(.79)}73%{transform:scaleY(1.05)}",
    8,
    8,
  );
}
{
  const { carry, ink } = score("mug", 2510);
  carry("23%,68%{transform:translateY(.81px) scale(.73)}", 12, 21);
  for (const [i, x] of [7.03, 10.17, 13.31].entries()) {
    const t = 18 + i * 9;
    ink(
      `M${x} 6.13c-2.43-1.8 2.11-2.38 .12-4.32`,
      `${t}%{opacity:0;transform:translateY(1.32px) scaleY(.31)}${t + 14}%{opacity:1;transform:none}${t + 32}%{opacity:0;transform:translateY(-1.11px) scaleY(.61)}`,
      x,
      4,
      1.52,
    );
  }
}
{
  const { move } = score("mushroom", 2110);
  const poses = [
    [0, 0, 1],
    [18, 4.53, 0.63],
    [43, -1.06, 0.94],
    [60, 1, 1.09],
    [76, -0.24, 0.98],
    [100, 0, 1],
  ];
  move(
    1,
    poses
      .map(
        ([t, y]) =>
          `${t}%{d:path("M9 ${12 + y}V19A2 2 0 0 0 11 21H13A2 2 0 0 0 15 19V${12 + y}")}`,
      )
      .join(""),
  );
  move(
    2,
    poses.map(([t, y, k]) => `${t}%{transform:translateY(${y}px) scale(${k})}`).join(""),
    12,
    12,
  );
}
{
  const { move } = score("music", 2150);
  // Alternate downbeats. Each stem remains tangent to its note head.
  const beats = [
    [0, 0, 0],
    [17, -4.1, 0.89],
    [34, 0.79, -4.3],
    [48, -3.41, 0.47],
    [62, 0.54, -3.11],
    [79, -1.91, -1.91],
    [100, 0, 0],
  ];
  move(
    1,
    beats
      .map(
        ([t, a, b]) =>
          `${t}%{d:path("M8 ${18 + a}L8 ${5.5 + a * 0.39}L20 ${3 + b * 0.29}L20 ${16 + b}")}`,
      )
      .join(""),
  );
  for (const i of [1, 2])
    move(
      i + 1,
      beats.map((row) => `${row[0]}%{transform:translateY(${row[i]}px)}`).join(""),
    );
}
{
  const { move } = score("music-2", 1860);
  const poses = [
    [0, 0, 2, 21, 8.5],
    [18, -4.7, 2.81, 17.71, 10.47],
    [35, 0, 1.8, 21.66, 6.1],
    [54, -3.8, 3.62, 18.13, 11.5],
    [69, -0.12, 1.9, 21.7, 7.22],
    [81, -1.42, 2.49, 19.4, 9.65],
    [100, 0, 2, 21, 8.5],
  ];
  move(
    1,
    poses
      .map(([t, d, y, x, v]) => `${t}%{d:path("M12 ${18.75 + d}L12 ${y}L${x} ${v}")}`)
      .join(""),
  );
  move(2, poses.map(([t, d]) => `${t}%{transform:translateY(${d}px)}`).join(""));
}
{
  const { move } = score("music-library", 2080);
  move(
    [1, 3, 4],
    "18%{transform:translate(.68px,.65px)}39%{transform:rotate(-17deg) scale(.78)}62%{transform:translate(.43px,.23px) rotate(8deg) scale(.91)}77%{transform:rotate(-4deg)}",
    9.25,
    9.25,
  );
  move(
    2,
    "23%{transform:translate(-.59px,-.59px)}44%{transform:translate(.62px,.62px)}72%{transform:none}",
  );
}
{
  const { move, ink } = score("music-player", 2130);
  move(
    2,
    "17%{transform:scale(.63)}31%{transform:scale(1.19)}53%{transform:scale(.88)}72%{transform:scale(1.04)}",
    12,
    15.5,
  );
  move(
    1,
    "17%,73%{transform:scaleY(.25);opacity:0}86%{transform:none;opacity:1}",
    12,
    7.5,
  );
  for (const [i, x] of [9, 12, 15].entries()) {
    const t = 16 + i * 5;
    ink(
      `M${x} 5.36v4.28`,
      `${t}%{opacity:0;transform:scaleY(.11)}${t + 8}%{opacity:1;transform:scaleY(1.07)}${t + 19}%{transform:scaleY(.32)}${t + 28}%{transform:scaleY(.93)}${t + 36}%{transform:scaleY(.37)}${t + 41}%{transform:scaleY(.84)}${t + 51}%{opacity:0;transform:scaleY(.09)}`,
      x,
      7.5,
      1.65,
    );
  }
}
