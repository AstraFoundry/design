import { score, trace } from "./score.mjs";
import line from "../data/line.json" with { type: "json" };

// Read the same M/L/C centerline as the exported plot. Use chord lengths
// for the pen's timetable so vertical steps and peaks are never cut across.
function samplePlot(name, part) {
  const d = line[name]
    .split("</defs>")
    .at(-1)
    .match(/<path d="[^"]+"/g)
    .at(part - 1)
    .split('"')[1];
  const points = [];
  for (const piece of d.match(/[A-Za-z][^A-Za-z]*/g)) {
    const p = piece.slice(1).trim().split(/\s+/).map(Number);
    if (piece.startsWith("C")) {
      const start = points.at(-1);
      for (let j = 1; j <= 14; j++) {
        const t = j / 14,
          u = 1 - t;
        points.push(
          start.map(
            (v, k) =>
              u ** 3 * v +
              3 * u * u * t * p[k] +
              3 * u * t * t * p[k + 2] +
              t ** 3 * p[k + 4],
          ),
        );
      }
    } else if (/^[ML]/.test(piece)) points.push(p);
    else throw Error("Unhandled plot segment: " + piece);
  }
  return points;
}
for (const type of [
  "line",
  "line-dots",
  "combined",
  "bell-curve",
  "spline",
  "step",
  "contract",
  "file-chart",
]) {
  const signing = type === "contract";
  const name = signing || type === "file-chart" ? type : "chart-" + type;
  const { move, dot } = score(name, type === "step" ? 2010 : 1820);
  const combined = type === "combined",
    markers = type === "line-dots";
  const part = signing ? 2 : combined ? 5 : 1;
  if (signing) trace(move, 1, 19, 20);
  const points = samplePlot(name, part);
  const round = (x) => +x.toFixed(4);
  const length = [0];
  for (let i = 1; i < points.length; i++) {
    const [x, y] = points[i],
      [u, v] = points[i - 1];
    length.push(length[i - 1] + Math.hypot(u - x, v - y));
  }
  const start = signing ? 42 : combined ? 35 : 21;
  const at = (i) => round(start + ((85 - start) * length[i]) / length.at(-1));
  const stroke = [
    "0%,100%{stroke-dasharray:1.14 1.14;stroke-dashoffset:0}15%{stroke-dashoffset:1.14;opacity:0}",
  ];
  const pen = [];
  points.forEach(([x, y], i) => {
    const t = at(i),
      s = round(length[i] / length.at(-1));
    const timing =
      signing || type === "spline" || type === "bell-curve"
        ? "linear"
        : "cubic-bezier(.35,.09,.51,1)";
    stroke.push(
      `${t}%{opacity:1;stroke-dashoffset:${round(1 - s)};animation-timing-function:${timing}}`,
    );
    if (markers) {
      move(
        3 + i,
        `14%,${round(t - 5)}%{opacity:.12;transform:scale(.36)}${round(t + 4)}%{opacity:1;transform:scale(1.23)}${round(t + 13)}%{transform:none}`,
      );
    } else
      pen.push(
        `${t}%{opacity:1;transform:translate(${round(x - points[0][0])}px,${round(y - points[0][1])}px);animation-timing-function:${timing}}`,
      );
  });
  move(part, stroke.join(""));
  if (!markers)
    dot(
      ...points[0],
      1.48,
      `${start - 3}%{opacity:0}` +
        pen.join("") +
        `94%{opacity:0;transform:translate(${points.at(-1)[0] - points[0][0]}px,${points.at(-1)[1] - points[0][1]}px)}`,
    );
  if (combined)
    for (let i = 0; i < 3; i++)
      move(
        i + 1,
        `14%{transform:scaleY(.19)}${31 + i * 9}%{transform:scaleY(1.09)}${48 + i * 9}%{transform:none}`,
        6 + i * 6,
        18,
      );
}
