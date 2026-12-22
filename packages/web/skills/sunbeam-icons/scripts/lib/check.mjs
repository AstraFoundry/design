/**
 * The rules every Sunbeam icon is held to, measured on its geometry.
 *
 *   canvas   ink stays inside the live area, one unit in from every edge
 *   pixel    a straight horizontal or vertical stroke has its centerline on
 *            a half unit, keeping a consistent axis across stroke weights
 *   clear    two parts either touch or leave at least one unit between them
 *   center   the ink is centered on the canvas, to within half a unit
 *   extent   the ink is at least 11 units along its longer side
 *   spot     an icon lights one part at most
 *
 * An icon may break a rule it names in ALLOW (set.mjs), with the reason.
 */
import { CLEAR, GRID, LIVE, draw, sample } from "./kit.mjs";

const EPSILON = 0.011;
/** Closer than this, two centerlines meet. */
const TOUCH = 0.3;
const EXTENT = 11;

const frac = (n) => n - Math.floor(n);
const onHalf = (n) => Math.abs(frac(n) - 0.5) < EPSILON;

/** True when `point` is inside the closed polygon `ring`. */
export function inside(point, ring) {
  let within = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (
      yi > point[1] !== yj > point[1] &&
      point[0] < ((xj - xi) * (point[1] - yi)) / (yj - yi) + xi
    ) {
      within = !within;
    }
  }
  return within;
}

/** A part as the check sees it: its sampled outline and how far its ink reaches. */
function measure(part, stroke) {
  const rings = sample(part.shape, 0.1);
  return { part, rings, points: rings.flat(), reach: part.solid ? 0 : stroke / 2 };
}

/** The box around an icon's ink: [left, top, right, bottom]. */
export function inkBox(parts, stroke = 1) {
  const box = [Infinity, Infinity, -Infinity, -Infinity];
  for (const { points, reach } of parts.map((part) => measure(part, stroke))) {
    for (const [x, y] of points) {
      box[0] = Math.min(box[0], x - reach);
      box[1] = Math.min(box[1], y - reach);
      box[2] = Math.max(box[2], x + reach);
      box[3] = Math.max(box[3], y + reach);
    }
  }
  return box;
}

/** The clear space between two measured parts; 0 when they touch. */
function gap(a, b) {
  let nearest = Infinity;
  for (const p of a.points) {
    for (const q of b.points) {
      nearest = Math.min(nearest, Math.hypot(p[0] - q[0], p[1] - q[1]));
    }
  }
  if (nearest < TOUCH) return 0;
  for (const [solid, other] of [
    [a, b],
    [b, a],
  ]) {
    if (!solid.part.solid) continue;
    if (solid.rings.some((ring) => other.points.some((p) => inside(p, ring)))) return 0;
  }
  return Math.max(0, nearest - a.reach - b.reach);
}

/**
 * The findings for one icon in one style: a list of { rule, message }, empty
 * when the icon keeps every rule it is not allowed to break.
 */
export function check(icon, style, allow = []) {
  const stroke = style.stroke ?? 1;
  const parts = draw(icon, style);
  const measured = parts.map((part) => measure(part, stroke));
  const findings = [];
  const report = (rule, message) => {
    if (!allow.includes(rule)) findings.push({ rule, message });
  };
  const n = (value) => Math.round(value * 100) / 100;

  const box = inkBox(parts, stroke);
  if (
    box[0] < LIVE[0] - EPSILON ||
    box[1] < LIVE[0] - EPSILON ||
    box[2] > LIVE[1] + EPSILON ||
    box[3] > LIVE[1] + EPSILON
  ) {
    report("canvas", `ink reaches ${box.map(n).join(", ")}, outside ${LIVE.join("–")}`);
  }

  for (const part of parts) {
    if (part.solid) continue;
    for (const path of part.shape) {
      let at = path.start;
      const segs = path.closed ? [...path.segs, { t: "L", p: path.start }] : path.segs;
      for (const seg of segs) {
        const to =
          seg.t === "A"
            ? [seg.c[0] + seg.rx * Math.cos(seg.a1), seg.c[1] + seg.ry * Math.sin(seg.a1)]
            : seg.p;
        if (seg.t === "L" && Math.hypot(to[0] - at[0], to[1] - at[1]) >= 1) {
          if (Math.abs(to[1] - at[1]) < EPSILON && !onHalf(at[1])) {
            report("pixel", `a horizontal stroke sits at y ${n(at[1])}`);
          }
          if (Math.abs(to[0] - at[0]) < EPSILON && !onHalf(at[0])) {
            report("pixel", `a vertical stroke sits at x ${n(at[0])}`);
          }
        }
        at = to;
      }
    }
  }

  for (let i = 0; i < measured.length; i++) {
    for (let j = i + 1; j < measured.length; j++) {
      const space = gap(measured[i], measured[j]);
      if (space > 0 && space < CLEAR - EPSILON) {
        report("clear", `parts ${i} and ${j} are ${n(space)} apart`);
      }
    }
  }

  const middle = GRID / 2;
  const cx = (box[0] + box[2]) / 2;
  const cy = (box[1] + box[3]) / 2;
  if (Math.abs(cx - middle) > 0.5 + EPSILON || Math.abs(cy - middle) > 0.5 + EPSILON) {
    report("center", `ink is centered on ${n(cx)}, ${n(cy)}`);
  }

  const extent = Math.max(box[2] - box[0], box[3] - box[1]);
  if (extent < EXTENT - EPSILON) {
    report("extent", `ink is ${n(extent)} units along its longer side`);
  }

  const spots = Math.max(0, ...parts.map((part) => part.spot ?? 0));
  if (spots > 1) report("spot", `${spots} parts are marked as the spot`);

  return findings;
}

/** Every finding for a set of icons in a list of styles. */
export function checkAll(icons, styles, allow = {}) {
  const findings = [];
  for (const style of styles) {
    for (const [name, icon] of Object.entries(icons)) {
      for (const finding of check(icon, style, allow[name])) {
        findings.push({ icon: name, style: style.id, ...finding });
      }
    }
  }
  return findings;
}
