import { score } from "./score.mjs";
import line from "../data/line.json" with { type: "json" };

{
  const { move } = score("foldable-phone", 1860);
  // Both halves foreshorten as the screens fold in towards the spine.
  move(
    1,
    "17%{transform:scaleX(.87)}42%,56%{transform:scaleX(.46)}79%{transform:scaleX(1.035)}",
    8,
    8,
  );
  move(
    3,
    '0%,100%{d:path("M4.8 11H5M11 11H11.2")}17%{d:path("M5.23 11H5.43M10.57 11H10.77")}42%,56%{d:path("M6.42 11H6.62M9.38 11H9.58")}79%{d:path("M4.69 11H4.89M11.11 11H11.31")}',
  );
}
{
  const { move } = score("folder-archive", 1900);
  // The slot rides the centre of the front panel as its top edge descends.
  const poses = [
    [0, 0],
    [16, -0.71],
    [38, 3.36],
    [55, 3.36],
    [76, -0.45],
    [89, 0.42],
    [100, 0],
  ];
  for (const i of [1, 2])
    move(i, poses.map(([t, h]) => `${t}%{transform:translateY(${h / i}px)}`).join(""));
}
{
  const { move } = score("folder-bookmark", 1860);
  // Keep both anchors on the folder shoulder. The notch follows the tip.
  const ribbon = (y, x) =>
    `d:path("M13 6L${13 + x} ${y}Q${13 + x} ${y + 0.6} ${13.6 + x} ${y + 0.3}L${15.5 + x} ${y - 1.9}L${17.4 + x} ${y + 0.3}Q${18 + x} ${y + 0.6} ${18 + x} ${y}L18 6")`;
  move(
    1,
    `0%,100%{${ribbon(16.4, 0)}}23%{${ribbon(10.46, 0)}}46%{${ribbon(17.79, -1.72)}}63%{${ribbon(15.41, 0.31)}}81%{${ribbon(16.76, -0.59)}}`,
  );
}
{
  const { move } = score("folder-git", 1920);
  const positions = [
    [0, 0],
    [18, -3.46],
    [47, 3.41],
    [60, 2.69],
    [76, -1.34],
    [89, 0.44],
    [100, 0],
  ];
  move(
    1,
    positions
      .map(([t, x]) => `${t}%{d:path("M6 14L${10 + x} 14M${14 + x} 14L18 14")}`)
      .join(""),
  );
  move(2, positions.map(([t, x]) => `${t}%{transform:translateX(${x}px)}`).join(""));
}
{
  const { move } = score("folder-kanban", 1960);
  // Pass the item left to right, with the total workload held constant.
  const poses = [
    [0, 17, 12.8, 15.25],
    [21, 13.5, 16.3, 15.25],
    [40, 13.5, 13.35, 18.2],
    [55, 13.5, 13.35, 18.2],
    [76, 13.5, 17.3, 14.25],
    [100, 17, 12.8, 15.25],
  ];
  for (let i = 1; i <= 3; i++) {
    const x = 4 + i * 4;
    move(i, poses.map((row) => `${row[0]}%{d:path("M${x} 10L${x} ${row[i]}")}`).join(""));
  }
}
{
  const { move } = score("folder-network", 1870, { separateStrokes: true });
  move(1, "15%{transform:scaleY(.19)}32%{transform:none}", 12, 16);
  move(4, "15%{transform:scale(.74)}36%{transform:scale(1.16)}53%{transform:none}");
  for (const i of [2, 3]) {
    const t = (i - 2) * 12;
    move(
      i,
      `${t + 18}%,${t + 34}%{transform:scaleX(.15);opacity:.24}${t + 59}%{transform:scaleX(1.07);opacity:1}${t + 74}%{transform:none}`,
      i === 2 ? 7.5 : 16.5,
      21,
    );
  }
}
{
  const { move } = score("folder-open", 1910);
  // Keep the shoulder and the two bottom curves stationary. Move the lip
  // down and to the right, sliding its left end along the bottom curve.
  const outline = line["folder-open"].match(/<path d="([^"]+)"/)[1];
  const a = outline.indexOf("L19 11L"),
    b = outline.indexOf("L19.77 18.434");
  if (a < 0 || b < a) throw Error("Missing folder lip");
  const round = (v) => +v.toFixed(3);
  const rim = (offset) =>
    outline.slice(0, a) +
    outline
      .slice(a, b)
      .replace(/([.\d]+) ([.\d]+)/g, (_, x, y) => `${x} ${round(+y + offset)}`) +
    outline.slice(b);
  const bottom = [
    [7.85, 21],
    [5.435, 21],
    [3.904, 21],
    [2.952, 20.048],
    [2, 19.096],
    [2, 17.565],
    [2, 15.15],
  ];
  function edge(p) {
    const t = p % 1,
      u = 1 - t,
      i = p < 1 ? 0 : 3;
    return [0, 1]
      .map((k) =>
        round(
          u ** 3 * bottom[i][k] +
            3 * u * u * t * bottom[i + 1][k] +
            3 * u * t * t * bottom[i + 2][k] +
            t ** 3 * bottom[i + 3][k],
        ),
      )
      .join(" ");
  }
  const poses = [
    [0, 0],
    [13, 0.13],
    [23, 0.34],
    [32, 0.66],
    [44, 1],
    [57, 1],
    [68, 0.66],
    [75, 0.34],
    [83, 0.13],
    [94, 0],
    [100, 0],
  ];
  const timed = (fn) =>
    poses
      .map(([t, k]) => `${t}%{d:path("${fn(k)}");animation-timing-function:linear}`)
      .join("");
  move(
    1,
    timed((k) => rim(2.69 * k)),
  );
  move(
    2,
    timed(
      (k) =>
        `M19 ${round(11 + 2.69 * k)}H${round(5 + 2.89 * k)}L${k ? edge(1.202 - 0.79 * k) : "2.47 19.433"}`,
    ),
  );
}
{
  const { move, mask } = score("folders", 2030);
  // The front face scales towards its bottom-right corner, carrying its
  // knockout with it. The back tab stays behind the front sheet.
  move(
    2,
    "14%{transform:scale(.96,.94)}41%,54%{transform:scale(.72,.79)}75%{transform:scale(1.025,1.036)}88%{transform:scale(.97,.98)}",
    17.5,
    21,
  );
  mask("front", 2);
  move(
    1,
    "24%{transform:translateY(.58px)}47%{transform:translateY(-.74px)}72%{transform:none}",
  );
}
