import { score } from "./score.mjs";

// Local x follows the exit, local y follows the entry. Trace a partial
// quarter circle and orient both wings along its tangent at every sample.
for (const first of ["down", "up", "left", "right"]) {
  const vertical = first === "down" || first === "up";
  for (const last of vertical ? ["left", "right"] : ["up", "down"]) {
    const { move } = score("corner-" + first + "-" + last, 1570);
    const dx = last === "left" || last === "up" ? -1 : 1;
    const dy = first === "left" || first === "up" ? -1 : 1;
    function point(x, y) {
      const a = +(12 + dx * (x - 12)).toFixed(3);
      const b = +(12 + dy * (y - 12)).toFixed(3);
      return (vertical ? [a, b] : [b, a]).join(" ");
    }
    const sweep = dx * dy === (vertical ? 1 : -1) ? 0 : 1;
    function draw(t, angle, run, wing, linear = false) {
      const s = Math.sin((angle * Math.PI) / 180),
        c = Math.cos((angle * Math.PI) / 180);
      const x = 8.5 - 5.5 * c,
        y = 9.5 + 5.5 * s;
      const tipX = x + run * s,
        tipY = y + run * c;
      const side = (k) => point(tipX - wing * (s + k * c), tipY - wing * (c - k * s));
      const head = point(tipX, tipY);
      return `${t}%{d:path("M${point(3, 3)}L${point(3, 9.5)}A5.5 5.5 0 0 ${sweep} ${point(x, y)}L${head}M${side(-1)}L${head}L${side(1)}")${linear ? ";animation-timing-function:linear" : ""}}`;
    }
    let keys = draw(0, 90, 12.5, 5.5) + draw(17, 90, 5, 4.7);
    for (const [t, a] of [
      [22, 73],
      [27, 57],
      [33, 49],
      [39, 49],
      [45, 57],
      [50, 73],
      [55, 90],
    ]) {
      keys += draw(t, a, 5, a < 58 ? 3.8 : a < 90 ? 4.26 : 4.7, t < 55 && t !== 33);
    }
    move(
      1,
      keys +
        draw(74, 90, 13.6, 5.8) +
        draw(87, 90, 11.53, 5.22) +
        draw(100, 90, 12.5, 5.5),
    );
  }
}
