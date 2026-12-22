import { score } from "./score.mjs";

// Resize the open side of each container along the dimension being
// measured. The elbow radii and arrowhead sizes stay constant.
const round = (v) => +v.toFixed(3);
function morph(move, index, steps, draw) {
  move(index, steps.map(([t, d]) => `${t}%{d:path("${draw(d)}")}`).join(""));
}
for (const side of ["up", "down", "left", "right"]) {
  const { move } = score("arrow-autofit-" + side, 2070);
  const vertical = side === "up" || side === "down";
  const reverse = side === "up" || side === "left";
  const poses = [
    [0, 0],
    [21, 7],
    [32, 6.4],
    [50, -0.95],
    [61, 1],
    [73, 0],
    [86, 2],
    [100, 0],
  ];
  // Canonical coordinates point down, with the upper edge at y=4.
  const p = (x, y) => {
    const a = round(reverse ? 24 - y : y);
    return vertical ? `${x} ${a}` : `${a} ${x}`;
  };
  const arc = `A2 2 0 0 ${vertical !== reverse ? 1 : 0} `;
  morph(
    move,
    1,
    poses,
    (d) =>
      `M${p(12, 20 - d)}L${p(6, 20 - d)}${arc}${p(4, 18 - d)}L${p(4, 6)}${arc}${p(6, 4)}L${p(14, 4)}`,
  );
  morph(move, 2, poses, (d) => `M${p(18, 4)}L${p(18, 21 - d)}`);
  morph(move, 3, poses, (d) => `M${p(15, 18 - d)}L${p(18, 21 - d)}L${p(21, 18 - d)}`);
}
for (const mode of ["height", "width", "content"]) {
  const { move } = score("arrow-autofit-" + mode, 2160);
  const vertical = mode === "height",
    box = mode === "content";
  const poses = [
    [0, 0],
    [19, 2.8],
    [30, 2.45],
    [48, -0.94],
    [58, 0.71],
    [72, -0.39],
    [85, 0],
    [100, 0],
  ];
  const p = (x, y) => (vertical ? `${y} ${round(x)}` : `${round(x)} ${y}`);
  const y = box ? 7 : 18;
  const arc = `A2 2 0 0 ${vertical ? 0 : 1} `;
  morph(move, box ? 3 : 1, poses, (d) => {
    const left = 4 + d,
      right = 20 - d;
    const upper = box ? 14 : 4;
    const lower = box ? 18 : 12;
    return (
      `M${p(left, lower)}L${p(left, upper + 2)}${arc}${p(left + 2, upper)}L${p(right - 2, upper)}${arc}${p(right, upper + 2)}L${p(right, lower)}` +
      (box ? `${arc}${p(right - 2, 20)}L${p(left + 2, 20)}${arc}${p(left, 18)}Z` : "")
    );
  });
  for (const i of [0, 1]) {
    const sign = i ? 1 : -1;
    const j = vertical ? 1 - i : i;
    morph(
      move,
      box ? 4 + j : 2 + j,
      poses,
      (d) => `M${p(12 + sign * 2, y)}L${p(12 + sign * (9 - d), y)}`,
    );
    morph(
      move,
      box ? 1 + j : 4 + j,
      poses,
      (d) =>
        `M${p(12 + sign * (6 - d), y - 3)}L${p(12 + sign * (9 - d), y)}L${p(12 + sign * (6 - d), y + 3)}`,
    );
  }
}
