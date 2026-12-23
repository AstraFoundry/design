import { check, inside } from "./lib/check.mjs";
import { CLEAR, draw, sample } from "./lib/kit.mjs";
import { style } from "./catalog.mjs";

// Signed distance to the nearest supporting line of a convex frame.
// The chord across an opening closes the polygon only for measurement.
function frameInset(part) {
  const [ring] = sample(part.shape, 0.04);
  const edges = [];
  let area = 0;
  for (let i = 0; i < ring.length; i++) {
    const [x, y] = ring[i],
      [u, v] = ring[(i + 1) % ring.length];
    const length = Math.hypot(u - x, v - y);
    if (length < 1e-8) continue;
    area += x * v - y * u;
    edges.push([x, y, (y - v) / length, (u - x) / length]);
  }
  if (part.shape.length !== 1 || Math.abs(area) < 1e-6)
    throw Error("Expected a single convex frame");
  const sign = Math.sign(area);
  return ([u, v]) => {
    let d = Infinity;
    for (const [x, y, nx, ny] of edges)
      d = Math.min(d, sign * ((u - x) * nx + (v - y) * ny));
    return d;
  };
}

export function inspect({ icon, frame, outline, opening, joins = [], allow = [] }) {
  const parts = draw(icon, style);
  if (!parts.length) throw Error("Empty drawing");
  const issues = check(icon, style, allow);
  const report = (rule, message) => issues.push({ rule, message });
  const part = (i) => {
    if (!Number.isInteger(i) || !parts[i]) throw Error("Missing part " + i);
    return parts[i];
  };
  const glints = parts.filter((p) => p.glint);
  if (glints.length > 1) report("glint", "keep one reflection at most");
  if (glints.length && outline === undefined)
    report("glint", "declare its closed outline");
  if (outline !== undefined) {
    const rim = part(outline);
    if (rim.shape.length !== 1 || !rim.closed || rim.solid) {
      report("outline", "keep the silhouette continuous");
    } else if (glints.length) {
      const [ring] = sample(rim.shape, 0.04);
      const min = (CLEAR + style.stroke / 2 - 0.002) ** 2;
      for (const glint of glints) {
        const points = sample(glint.shape, 0.04).flat();
        if (
          !glint.closed ||
          glint.shape.length !== 1 ||
          points.some(
            ([x, y]) =>
              !inside([x, y], ring) ||
              ring.some(([u, v]) => (u - x) ** 2 + (v - y) ** 2 < min),
          )
        ) {
          report("glint", "keep the reflection closed and one clear unit inside the rim");
        }
      }
    }
  }
  if (opening !== undefined) {
    const openPart = part(opening);
    if (openPart.shape.length !== 1 || openPart.closed || openPart.solid)
      throw Error("Expected one open outline");
    const [line] = sample(openPart.shape);
    const [x, y] = line[0],
      [u, v] = line.at(-1);
    const gap = Math.hypot(x - u, y - v) - style.stroke;
    if (gap < 1.5 || gap > 1.9)
      report("opening", "clear gap " + gap.toFixed(3) + " outside 1.5–1.9");
  }
  if (joins.some((i) => !frame?.slice(1).includes(i)))
    throw Error("Declare joined parts inside frame");
  if (frame) {
    const [outer, ...inner] = frame;
    const inset = frameInset(part(outer));
    for (const i of inner) {
      const samples = sample(part(i).shape, 0.04);
      const joined = joins.includes(i);
      const clearance = Math.min(...samples.flat().map(inset));
      if (clearance < (joined ? 0.25 : -0.002)) {
        report(
          "contain",
          "part " + i + " inset " + clearance.toFixed(3) + " from frame " + outer,
        );
      }
      if (joined) {
        for (const line of samples) {
          for (const p of [line[0], line.at(-1)]) {
            const d = inset(p);
            if (d < 0.25 || d > 0.45)
              report(
                "join",
                "part " + i + " end inset " + d.toFixed(3) + " outside 0.25–0.45",
              );
          }
        }
      }
    }
  }
  return issues;
}
