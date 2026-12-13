// Shapes to build icon parts from. Each returns SVG path data on the 24 grid.

const f = (n) => +n.toFixed(3);

/** A rounded rectangle. */
export const rect = (x, y, w, h, r = 0) => {
  r = Math.min(r, w / 2, h / 2);
  if (!r) return `M${f(x)} ${f(y)}H${f(x + w)}V${f(y + h)}H${f(x)}Z`;
  return `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`;
};

/** A circle. */
export const circle = (cx, cy, r) =>
  `M${f(cx - r)} ${f(cy)}A${r} ${r} 0 1 0 ${f(cx + r)} ${f(cy)}A${r} ${r} 0 1 0 ${f(cx - r)} ${f(cy)}Z`;

/** An open arc of a circle from one angle to another, in degrees clockwise from 3 o'clock. */
export const arc = (cx, cy, r, from, to) => {
  const P = (deg) => [
    cx + r * Math.cos((deg * Math.PI) / 180),
    cy + r * Math.sin((deg * Math.PI) / 180),
  ];
  const [x1, y1] = P(from);
  const [x2, y2] = P(to);
  const sweep = to > from ? 1 : 0;
  const large = Math.abs(to - from) > 180 ? 1 : 0;
  return `M${f(x1)} ${f(y1)}A${r} ${r} 0 ${large} ${sweep} ${f(x2)} ${f(y2)}`;
};

/** A point at `deg` degrees clockwise from 3 o'clock on a circle. */
export const polar = (cx, cy, r, deg) => [
  f(cx + r * Math.cos((deg * Math.PI) / 180)),
  f(cy + r * Math.sin((deg * Math.PI) / 180)),
];

/** A polyline through points. */
export const line = (...points) =>
  points.map(([x, y], i) => `${i ? "L" : "M"}${f(x)} ${f(y)}`).join("");

/**
 * A polyline or polygon whose corners are rounded with quadratic fillets.
 * `radius` is one number or one per point; an open line keeps its ends.
 */
export function rounded(points, radius, closed = false) {
  const n = points.length;
  const at = (i) => points[(i + n) % n];
  const rad = (i) => (Array.isArray(radius) ? radius[i] : radius);
  let d = "";
  for (let i = 0; i < n; i++) {
    const p = at(i);
    const r = rad(i);
    const isEnd = !closed && (i === 0 || i === n - 1);
    if (isEnd || !r) {
      d += `${i === 0 ? "M" : "L"}${f(p[0])} ${f(p[1])}`;
      continue;
    }
    const a = at(i - 1);
    const b = at(i + 1);
    const la = Math.hypot(a[0] - p[0], a[1] - p[1]);
    const lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
    const ca = Math.min(r, la / 2);
    const cb = Math.min(r, lb / 2);
    const p1 = [p[0] + ((a[0] - p[0]) / la) * ca, p[1] + ((a[1] - p[1]) / la) * ca];
    const p2 = [p[0] + ((b[0] - p[0]) / lb) * cb, p[1] + ((b[1] - p[1]) / lb) * cb];
    d += `${i === 0 ? "M" : "L"}${f(p1[0])} ${f(p1[1])}Q${f(p[0])} ${f(p[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + (closed ? "Z" : "");
}

/** A regular polygon of n corners, the first at `rotation` degrees, corners rounded by r. */
export const polygon = (cx, cy, radius, n, rotation = -90, r = 0) =>
  rounded(
    Array.from({ length: n }, (_, k) => polar(cx, cy, radius, rotation + (360 / n) * k)),
    r,
    true,
  );

/** A gear of n teeth, with tip and root radii and the half-angles of a tooth at tip and base. */
export function gear(
  cx,
  cy,
  { n = 8, tip = 9, root = 7, tipHalf = 9, baseHalf = 14, fTip = 1, fRoot = 0.8 } = {},
) {
  const pitch = 360 / n;
  const points = [];
  const radii = [];
  for (let k = 0; k < n; k++) {
    const c = -90 + k * pitch;
    points.push(polar(cx, cy, root, c - baseHalf), polar(cx, cy, tip, c - tipHalf));
    points.push(polar(cx, cy, tip, c + tipHalf), polar(cx, cy, root, c + baseHalf));
    radii.push(fRoot, fTip, fTip, fRoot);
    const from = c + baseHalf;
    const to = c + pitch - baseHalf;
    for (let s = 1; s <= 2; s++) {
      points.push(polar(cx, cy, root, from + ((to - from) * s) / 3));
      radii.push(0.01);
    }
  }
  return rounded(points, radii, true);
}

/** Path data of several shapes as one. */
export const join = (...paths) => paths.join("");

/** Points turned by `deg` degrees clockwise around (cx, cy), from coordinates relative to it. */
export const turn = (points, cx, cy, deg) => {
  const cos = Math.cos((deg * Math.PI) / 180);
  const sin = Math.sin((deg * Math.PI) / 180);
  return points.map(([x, y]) => [f(cx + x * cos - y * sin), f(cy + x * sin + y * cos)]);
};

/**
 * A crescent: the circle (cx, cy, r) less the circle (bx, by, br) that
 * overlaps its edge.
 */
export function crescent(cx, cy, r, bx, by, br) {
  const dx = bx - cx;
  const dy = by - cy;
  const d = Math.hypot(dx, dy);
  if (d >= r + br || d <= Math.abs(r - br))
    throw new Error("crescent: the circles must cross");
  const a = (r * r - br * br + d * d) / (2 * d);
  const h = Math.sqrt(r * r - a * a);
  const mx = cx + (a * dx) / d;
  const my = cy + (a * dy) / d;
  const p1 = [mx + (h * dy) / d, my - (h * dx) / d];
  const p2 = [mx - (h * dy) / d, my + (h * dx) / d];
  // The outer arc runs the long way round, away from the cutting circle;
  // the inner one comes back along the cutting circle, inside the first.
  const outerLarge = a > 0 ? 1 : 0;
  const innerLarge = d - a < 0 ? 1 : 0;
  return `M${f(p1[0])} ${f(p1[1])}A${r} ${r} 0 ${outerLarge} 0 ${f(p2[0])} ${f(p2[1])}A${br} ${br} 0 ${innerLarge} 1 ${f(p1[0])} ${f(p1[1])}Z`;
}
