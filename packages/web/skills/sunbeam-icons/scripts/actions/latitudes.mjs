import { pose, score } from "./score.mjs";

// A longitude moves slowly at the limb and fastest at the centre.
// Use two cubic half-arcs. Their control points follow the
// projected ellipse, even when a meridian collapses to a straight line.
const round = (x) => Number(x.toFixed(3));
function meridian(dx) {
  const a = round(12 + dx * 0.552285),
    b = round(12 + dx);
  return `M12 3C${a} 3 ${b} 7.03 ${b} 12S${a} 21 12 21`;
}
export function spinWorld(move, long = false) {
  const starts = long ? [-5.12, 5.12, 0, -8.53, 8.53] : [-3, 3, -8.12, 8.12];
  for (const [i, x] of starts.entries()) {
    const phi = Math.asin(x / 8.92);
    const keys = [];
    for (let j = 0; j <= 32; j++) {
      const turn = (1 - Math.cos((Math.PI * j) / 32)) / 2;
      const angle = ((phi + Math.PI * (turn + 0.5)) % Math.PI) - Math.PI / 2;
      const dx = 8.92 * Math.sin(angle);
      // Cross to the other limb while fully hidden. The round ends
      // never travel past the poles and the outer rim stays stationary.
      const alpha = round(Math.min(1, Math.max(0, (8.09 - Math.abs(dx)) / 1.49)));
      keys.push(
        `${j * 3.125}%{d:path("${meridian(dx)}");opacity:${alpha};animation-timing-function:linear}`,
      );
    }
    move((long ? 2 : 4) + i, keys.join(""));
  }
}
for (const name of ["world", "world-longitude", "world-download", "world-upload"]) {
  const { move } = score(name, 2930);
  const long = name === "world-longitude";
  spinWorld(move, long);
  if (name === "world-upload")
    move(
      8,
      "15%{transform:translateY(1.02px) scale(.74)}35%{transform:translateY(-.73px) scale(.78)}53%{transform:translateY(.69px) scale(.91)}72%{transform:translateY(-.43px) scale(.87)}",
      18,
      17.5,
    );
  if (name === "world-download")
    move(
      8,
      "15%{transform:translateY(-.9px) scale(.71)}35%{transform:translateY(1.1px) scale(.89)}53%{transform:translateY(-.63px) scale(.78)}72%{transform:translateY(.74px) scale(.97)}",
      18,
      17.5,
    );
}
pose(
  "world-latitude",
  2840,
  [
    [0, 7, 12, 17],
    [15, 5.27, 9.21, 14.62],
    [39, 9.7, 14.48, 18.92],
    [57, 6.18, 10.64, 15.26],
    [76, 8.52, 13.62, 18.13],
    [100, 7, 12, 17],
  ],
  (...heights) =>
    heights.map((y) => {
      const r = round(Math.sqrt(81 - (y - 12) ** 2));
      return `M${round(12 - r)} ${y}H${round(12 + r)}`;
    }),
  [2, 3, 4],
);
{
  const { move } = score("world-map", 2930);
  // Neighbouring sheets share the coastal seam at y=12. Keep the
  // circular crop fixed as the second sheet replaces the first.
  move(
    [1, 2, 3, 4, 5, 6],
    Array.from(
      { length: 21 },
      (_, j) =>
        `${j * 5}%{transform:translateX(${round(12 * (1 - Math.cos((Math.PI * j) / 20)))}px);animation-timing-function:linear}`,
    ).join(""),
    12,
    12,
  );
}
