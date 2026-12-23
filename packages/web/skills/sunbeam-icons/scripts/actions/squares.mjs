import { score, trace } from "./score.mjs";
import line from "../data/line.json" with { type: "json" };

const path = (name, i = 0) =>
  [
    ...line[name]
      .split("</defs>")
      .at(-1)
      .matchAll(/<path d="([^"]+)"/g),
  ][i][1];
const round = (x) => +x.toFixed(3);
function mapXY(d, f) {
  return d.replace(/([\d.]+) ([\d.]+)/g, (_, x, y) => round(f(+x)) + " " + round(f(+y)));
}
// At full union keep the two outer corners rounded. The intermediate
// ledges flatten into straight sides of one rounded square.
function union(d, q) {
  if (q <= 0) return mapXY(d, (v) => overlap(v, q));
  return "M6.5 10.55C6.5 8.878 6.5 7.818 7.159 7.159C7.818 6.5 8.878 6.5 10.55 6.5L12 6.5C12 6.5 12 6.5 12 6.5C12 6.5 12 6.5 12 6.5L12 6.5L13.45 6.5C15.122 6.5 16.182 6.5 16.841 7.159C17.5 7.818 17.5 8.878 17.5 10.55L17.5 13.45C17.5 15.122 17.5 16.182 16.841 16.841C16.182 17.5 15.122 17.5 13.45 17.5L12 17.5C12 17.5 12 17.5 12 17.5C12 17.5 12 17.5 12 17.5L12 17.5L10.55 17.5C8.878 17.5 7.818 17.5 7.159 16.841C6.5 16.182 6.5 15.122 6.5 13.45Z";
}
// Both corners of the cutout in exclude share the same coordinates as the rim.
function overlap(x, q) {
  if (x < 10) return x + q * (1 - (2 * (x - 3)) / 7);
  if (x > 14) return x + q * (1 - (2 * (x - 14)) / 7);
  return x + (q * (x - 12)) / 2;
}
for (const op of ["exclude", "unite", "intersect"]) {
  const name = "squares-" + op;
  const { move } = score(name, 2270);
  const steps = [
    [0, 0],
    [18, -0.66],
    [43, op === "unite" ? 3.5 : 1.76],
    [61, op === "unite" ? 3.5 : 1.76],
    [79, -0.36],
    [100, 0],
  ];
  if (op === "intersect") {
    for (const s of [1, -1])
      move(
        s === 1 ? 1 : 2,
        steps
          .map(
            ([t, q]) => `${t}%{transform:translate(${s * q * 0.31}px,${s * q * 0.31}px)}`,
          )
          .join(""),
      );
  }
  for (const i of op === "intersect" ? [3] : op === "exclude" ? [1, 2] : [1]) {
    const d = path(name, i - 1);
    move(
      i,
      steps
        .map(
          ([t, q]) =>
            `${t}%{d:path("${op === "unite" ? union(d, q) : mapXY(d, (v) => overlap(v, q))}")}`,
        )
        .join(""),
    );
  }
}
{
  const { move, carry } = score("squares-subtract", 2270);
  const d = path("squares-subtract", 1);
  const steps = [
    [0, 0],
    [20, 2.46],
    [39, 2.19],
    [56, -1.22],
    [74, 0.65],
    [100, 0],
  ];
  // Follow the cutter by resizing the notch while keeping the 2-unit
  // clearance between the edge of the cut and its construction lines.
  carry(
    steps
      .map(
        ([t, q]) =>
          `${t}%{transform:translate(${-q / 2}px,${-q / 2}px) scale(${q <= 0 ? 1 : 18 / (18 + q)})}`,
      )
      .join(""),
    13,
    13,
  );
  move(1, steps.map(([t, q]) => `${t}%{transform:translate(${q}px,${q}px)}`).join(""));
  move(
    2,
    steps
      .map(
        ([t, q]) =>
          `${t}%{d:path("${mapXY(d, (v) => v + q * (v <= 9 ? (v - 4) / 5 : (15 - v) / 6))}")}`,
      )
      .join(""),
  );
}
{
  const { move } = score("square", 2010);
  const d = path("square");
  move(
    1,
    [
      [0, 1],
      [21, 0.27],
      [37, 0.44],
      [58, 1.45],
      [77, 0.79],
      [100, 1],
    ]
      .map(([t, q]) => {
        // Change corner radius without scaling the sides or line weight.
        const shape = mapXY(d, (v) => (v < 12 ? 3 + (v - 3) * q : 21 - (21 - v) * q));
        return `${t}%{d:path("${shape}")}`;
      })
      .join(""),
  );
}
{
  const { move } = score("squircle", 2250);
  move(
    1,
    [
      [0, 7.2],
      [21, 4.971],
      [38, 4.971],
      [62, 8.93],
      [79, 6.76],
      [100, 7.2],
    ]
      .map(([t, r]) => {
        const h = round(12 + r),
          l = round(12 - r);
        return `${t}%{d:path("M12 3C${h} 3 21 ${l} 21 12C21 ${h} ${h} 21 12 21C${l} 21 3 ${h} 3 12C3 ${l} ${l} 3 12 3Z")}`;
      })
      .join(""),
  );
}
{
  const { move } = score("square-activity", 2210);
  move(
    1,
    "13%,51%{transform:scaleY(.28)}23%,59%{transform:scaleY(1.42)}31%,68%{transform:scaleY(.68)}39%,76%{transform:scaleY(1.14)}",
    12,
    12,
  );
}
{
  const { move } = score("square-code", 1850);
  for (let i = 1; i <= 2; i++) {
    const s = i === 1 ? -1 : 1;
    move(
      i,
      `13%{transform:translateX(${s * 0.61}px) scaleY(.44)}30%{transform:translateX(${s * 1.12}px) scaleY(1.12)}52%{transform:translateX(${s * 0.87}px)}74%{transform:translateX(${-s * 0.39}px) scaleY(.78)}`,
      12,
      12,
    );
  }
}
{
  const { move } = score("square-dashed", 2180, { separateStrokes: true });
  // A traveling dash grows into each corner and recedes behind it.
  for (const [j, i] of [1, 5, 2, 6, 3, 7, 4, 8].entries()) {
    const t = j * 9 + 6;
    move(
      i,
      `0%,100%{stroke-dasharray:1.25;stroke-dashoffset:0}${t}%{stroke-dashoffset:0;opacity:1}${t + 7}%{stroke-dashoffset:${i >= 7 ? -1.18 : 1.18};opacity:0}${t + 13}%{opacity:1}${t + 24}%{stroke-dashoffset:0}`,
    );
  }
}
{
  const { move } = score("square-dot", 1930);
  move(
    1,
    "17%{transform:translate(-3.89px,-3.43px) scale(.86)}38%{transform:translate(1.25px,4.96px) scale(1.14,.78)}56%{transform:translate(4.91px,-.71px) scale(.84,1.08)}73%{transform:translate(1.92px,-3.5px) scale(.94)}",
    12,
    12,
  );
}
{
  const { move } = score("square-minus", 1800);
  move(
    1,
    "18%{transform:translateX(2.92px) scaleX(.46)}41%{transform:translateX(-3.15px) scaleX(.32)}65%{transform:scaleX(1.22)}83%{transform:scaleX(.91)}",
    12,
    12,
  );
}
{
  const { move, mask, ink } = score("square-pen", 2380);
  // Keep the nib fixed at its local origin. Sample both the visible
  // stroke and the displacement of the pencil from the same points.
  const poses = [
    [0, 8.891, 15.109, 1, 0],
    [16, 7.12, 14.48, 0.65, 0],
    [24, 7.12, 16.52, 0.65, 0],
    [34, 8.91, 15.5, 0.67, 1],
    [43, 10.55, 16.55, 0.66, 1],
    [58, 13.18, 15.21, 0.59, 1],
    [69, 13.77, 13.41, 0.54, 1],
    [81, 11.02, 13.89, 0.63, 0],
    [100, 8.891, 15.109, 1, 0],
  ];
  move(
    [1, 3],
    poses
      .map(
        ([t, x, y, k]) =>
          `${t}%{transform:translate(${round(x - 8.891)}px,${round(y - 15.109)}px) scale(${k})}`,
      )
      .join(""),
    8.891,
    15.109,
  );
  mask("pencil", 3);
  const stroke = poses
    .map(([t, , , , alpha], i) => {
      const end = Math.min(5, Math.max(2, i));
      const d = [2, 3, 4, 5]
        .map((j) => {
          const [, x, y] = poses[Math.min(j, end)];
          return (j === 2 ? "M" : "L") + x + " " + y;
        })
        .join("");
      return `${t}%{d:path("${d}");opacity:${alpha}}`;
    })
    .join("");
  ink("M7.12 16.52H13.18", stroke, 7.12, 16.52, 1.48);
}
{
  const { move } = score("square-root", 2070);
  move(
    1,
    [
      [0, 0, 0],
      [21, -2, -5],
      [34, -1, -3],
      [55, 3, 0],
      [74, -0.84, -1],
      [100, 0, 0],
    ]
      .map(
        ([t, x, y]) =>
          `${t}%{d:path("M2 12L5 12L${9.5 + x} ${22 + y}L${14.5 + x} 2L22 2")}`,
      )
      .join(""),
  );
}
{
  const { move } = score("square-slash", 1610);
  trace(move, 1, 23, 43);
}
for (const horizontal of [true, false]) {
  const { move } = score(
    "square-split-" + (horizontal ? "horizontal" : "vertical"),
    2090,
  );
  const axis = horizontal ? "X" : "Y";
  const poses = [
    [0, 0],
    [19, 3.05],
    [47, -3.14],
    [67, 1.74],
    [82, -0.64],
    [100, 0],
  ];
  move(1, poses.map(([t, q]) => `${t}%{transform:translate${axis}(${q}px)}`).join(""));
  // Shift the open ends with the divider. Adapt the corner radii
  // of the narrower pane so the ends never double back.
  for (const s of [-1, 1]) {
    move(
      s === -1 ? 2 : 3,
      poses
        .map(([t, q]) => {
          const p = 12 + 4 * s + q;
          const edge = 12 + 9 * s,
            r = Math.min(4, Math.abs(p - edge) * 0.8);
          const near = edge - s * r;
          const turn = +(horizontal ? s > 0 : s < 0);
          const point = (x, y) =>
            horizontal ? round(x) + " " + round(y) : round(y) + " " + round(x);
          const arc = `A${round(r)} ${round(r)} 0 0 ${turn} `;
          const d = `M${point(p, 3)}L${point(near, 3)}${arc}${point(edge, 3 + r)}L${point(edge, 21 - r)}${arc}${point(near, 21)}L${point(p, 21)}`;
          return `${t}%{d:path("${d}")}`;
        })
        .join(""),
    );
  }
}
{
  const { move } = score("square-terminal", 2250);
  move(
    1,
    "13%,53%{transform:translateX(-.79px)}26%,67%{transform:translateX(1.09px)}",
    9,
    12,
  );
  move(
    2,
    "9%,47%,78%{opacity:0;transform:scaleX(.13)}25%,59%,91%{opacity:1;transform:none}",
    13.5,
    16,
  );
}
