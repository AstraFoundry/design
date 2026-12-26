import corrections from "../data/alignment.json" with { type: "json" };

// [scale, dx, dy] on the 16-unit grid, measured at rest. Keep the canvas,
// hit area and local animation pivots fixed. Scale the pen with the artwork.
export function align(svg, name) {
  if (!Object.hasOwn(corrections, name)) return svg;
  const [scale, dx, dy] = corrections[name];
  const shift = (d) => +(8 * (1 - scale) + d).toFixed(4);
  const transform = `translate(${shift(dx)} ${shift(dy)}) scale(${scale})`;
  const start = svg.indexOf(">") + 1;
  return (
    svg.slice(0, start) +
    `<g transform="${transform}">` +
    svg.slice(start, -6) +
    "</g></svg>"
  );
}
