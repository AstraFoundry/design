import { score } from "./score.mjs";

// The box stays put. Separate the rows, shuffle their leading edges,
// then register them against the indicated rail. Move the whole stack
// on the cross axis together so the rows never cut across one another.
for (const edge of ["top", "bottom", "left", "right", "center"]) {
  const columns = edge === "top" || edge === "bottom";
  const sign = edge === "bottom" || edge === "right" ? -1 : 1;
  const centered = edge === "center";
  for (const placement of columns
    ? ["left", "center", "right"]
    : ["top", "middle", "stretch", "bottom"]) {
    const { move } = score(`align-box-${edge}-${placement}`, 2080);
    const stretch = placement === "stretch";
    const cross = { left: -2, right: 2, top: -2, bottom: 2 }[placement] ?? 0;
    for (let i = 0; i < 3; i++) {
      const length = [2, 6, 4][i];
      const lane = (columns ? 1 : -1) * (i - 1);
      const center = centered ? 12 : 12 - sign * (5 - length / 2);
      const travel = centered ? [4, -2, 3][i] : sign * [7.8, 3.7, 5.25][i];
      const rest = 12 + cross + lane * (stretch ? 5 : 3);
      const spread = 12 - cross + lane * (cross ? 3 : stretch ? 2.85 : 5);
      const line = (x, y) => {
        const p = (a, b) => (columns ? `${b} ${a}` : `${a} ${b}`);
        return `d:path("M${p(x - length / 2, y)}L${p(x + length / 2, y)}")`;
      };
      const slot =
        edge === "right" && (stretch || placement === "middle") && i === 0 ? 1 : i + 2;
      const t = 44 + (columns ? i : 2 - i) * 7;
      move(
        slot,
        `0%,100%{${line(center, rest)}}26%,35%{${line(center + travel, spread)}}${t}%{${line(center - Math.sign(travel) * 0.38, spread)}}${t + 8}%{${line(center, spread)}}82%{${line(center, rest + Math.sign(rest - spread) * 0.28)}}93%{${line(center, rest)}}`,
      );
    }
  }
}
for (const [name, x] of [
  ["center", 7],
  ["left", 4],
  ["right", 10],
]) {
  const { move } = score("align-" + name + "-justified", 1990);
  // Break the paragraph into ragged lines, then justify each full line.
  for (let i = 0; i < 3; i++) {
    const y = 6 + 6 * i;
    const line = (start, w) => `d:path("M${start} ${y}L${start + w} ${y}")`;
    const rest = i === 2 ? line(x, 10) : line(4, 16);
    const start =
      name === "right" ? 4 : name === "left" ? 20 - [7, 11, 6][i] : [4, 9, 4][i];
    const w = [7, 11, 6][i];
    const lock = name === "center" ? 12 - w / 2 : name === "left" ? 4 : 20 - w;
    const t = 6 * i;
    move(
      i + 1,
      `0%,100%{${rest}}${19 + t}%,${27 + t}%{${line(start, w)}}${46 + t}%,${55 + t}%{${line(lock, w)}}${74 + t}%{${rest}}`,
    );
  }
}
