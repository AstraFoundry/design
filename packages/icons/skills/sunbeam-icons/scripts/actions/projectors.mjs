import { score, trace } from "./score.mjs";
import line from "../data/line.json" with { type: "json" };
{
  const { move, ink } = score("presentation", 2190);
  trace(move, 1, 18, 49);
  ink(
    "M14.81 6.46L16.63 4.91",
    "61%{opacity:0;transform:scale(.19)}71%{opacity:1;transform:none}86%{opacity:0;transform:scale(.62)}",
    15,
    6.5,
    1.3,
  );
}
{
  const { move, mask } = score("printer", 2330);
  // Pull the original into the slot in two steps. The copy emerges
  // under the moving cutout, which follows the leading edge of the page.
  const poses = [
    [0, 1, 1],
    [17, 1.23, 0.31],
    [29, 0.79, 0.36],
    [41, 0.74, 0.63],
    [53, 0.27, 0.69],
    [67, 0.15, 1.22],
    [79, 0.41, 1.15],
    [100, 1, 1],
  ];
  move(1, poses.map(([t, k]) => `${t}%{transform:scaleY(${k})}`).join(""), 12, 9);
  move(2, poses.map(([t, , k]) => `${t}%{transform:scaleY(${k})}`).join(""), 12, 15);
  mask("sheet", 2);
}
{
  const { move, ink } = score("printer-3d", 2460, { separateStrokes: true });
  // Keep both rails attached to the nozzle as it lays a new layer.
  const poses = [
    [0, 10],
    [16, 8],
    [39, 16],
    [61, 8],
    [82, 16],
    [100, 10],
  ];
  move(
    [1, 7],
    poses.map(([t, x]) => `${t}%{transform:translateX(${x - 10}px)}`).join(""),
  );
  move(2, poses.map(([t, x]) => `${t}%{d:path("M${x + 2} 8H20")}`).join(""));
  move(6, poses.map(([t, x]) => `${t}%{d:path("M4 8H${x - 2}")}`).join(""));
  ink(
    "M8 14H16",
    "0%,100%{stroke-dasharray:12}16%{opacity:0;stroke-dashoffset:8}21%{opacity:1}39%,60%{opacity:1;stroke-dashoffset:0}82%{opacity:0;stroke-dashoffset:-8}",
    8,
    14,
    1.35,
  );
}
{
  const { move } = score("projector", 2120);
  // Draw the beam from the lens outwards, sweeping left to right.
  for (let i = 0; i < 3; i++)
    move(
      i + 1,
      [i * 8 + 3, i * 8 + 44]
        .map(
          (t) =>
            `${t}%{transform:none}${t + 11}%{transform:scale(.51);opacity:0}${t + 22}%{transform:scale(1.04);opacity:1}${t + 34}%{transform:none}`,
        )
        .join(""),
      11,
      11,
    );
  move(4, "21%,62%{transform:scale(.68)}42%,81%{transform:scale(1.05)}", 11, 11);
}
{
  const { move, mask } = score("projector-screen", 2370);
  const rim = line["projector-screen"]
    .split("</defs>")
    .at(-1)
    .match(/<path d="(M4 4L20[^"]+)"/)[1];
  const poses = [
    [0, 0],
    [12, 0.29],
    [38, -9.98],
    [54, -9.98],
    [74, 0.48],
    [86, -1.39],
    [100, 0],
  ];
  move(
    3,
    poses
      .map(([t, y]) => {
        const d = rim.replace(
          /([.\d]+) ([.\d]+)/g,
          (_, x, h) => x + " " + (+h === 4 ? 4 : +h + y),
        );
        return `${t}%{d:path("${d}")}`;
      })
      .join(""),
  );
  mask("screen", 3, "M-12 -12H36V36H-12Z");
  move(2, poses.map(([t, y]) => `${t}%{transform:translateY(${y}px)}`).join(""));
}
{
  const { ink, move } = score("protractor", 2330);
  // Keep the needle inside the tick marks, rotating about the base.
  ink(
    "M12 17V10.4",
    "6%{transform:rotate(-71deg);opacity:0}18%{transform:rotate(-55deg);opacity:1}41%{transform:rotate(2deg)}57%{transform:rotate(-6deg)}78%{transform:rotate(58deg);opacity:1}92%{transform:rotate(71deg);opacity:0}",
    12,
    17,
    1.56,
  );
  move(1, "14%{opacity:.28}43%{opacity:1}75%{opacity:.37}88%{opacity:1}");
}
{
  const { move } = score("pudding", 1920, { separateStrokes: true });
  const wobble = [
    [0, 0, 0],
    [19, -2.46, 0.94],
    [37, 2.37, 0.53],
    [52, -1.51, 0.29],
    [66, 0.92, 0.14],
    [81, -0.41, 0.07],
    [100, 0, 0],
  ];
  move(
    1,
    wobble
      .map(
        ([t, x, y]) =>
          `${t}%{d:path("M3 11L${5 + x} ${4 + y}Q${8 + x} ${2 + y} ${11 + x} ${4 + y}L13 11Z")}`,
      )
      .join(""),
  );
  move(
    3,
    wobble
      .map(([t, x, y]) => `${t}%{transform:translate(${x * 0.63}px,${y * 0.63}px)}`)
      .join(""),
  );
}
