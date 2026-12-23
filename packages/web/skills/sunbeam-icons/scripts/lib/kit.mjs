import { compositeTone } from "./tone.mjs";

/**
 * Geometry and rendering for Sunbeam icons.
 *
 * An icon is drawn once, as centerlines on a 16-unit grid, and rendered in
 * any style of styles.mjs. At 16px one unit is one pixel, so a stroke one
 * unit wide whose centerline sits on a half unit lands on whole pixels.
 *
 *   const k = kit(style);
 *   const parts = icon(k);            // an icon is (k) => parts
 *   const svg = render(parts, style); // an SVG string
 *
 * A part is a shape (a list of subpaths) with a role. The roles are what the
 * styles read: `detail` marks what sits inside or beside the main outline,
 * `solid` is a filled shape, and `spot` numbers the parts an icon may light
 * (an icon has one spot at most; check.mjs holds it to that).
 */

export const GRID = 16;
/** Ink stays inside these bounds on both axes. */
export const LIVE = [1, 15];
/** The smallest clear space between two strokes that do not touch. */
export const CLEAR = 1;

const rad = (deg) => (deg * Math.PI) / 180;
const fmt = (n) => {
  const rounded = Math.round(n * 1000) / 1000;
  return String(rounded === 0 ? 0 : rounded);
};
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const mul = (a, k) => [a[0] * k, a[1] * k];
const len = (a) => Math.hypot(a[0], a[1]);
const unit = (a) => mul(a, 1 / (len(a) || 1));
const lerp = (a, b, t) => add(a, mul(sub(b, a), t));

/**
 * A quarter superellipse of exponent 4 is what `corner-shape: squircle`
 * draws. One cubic whose handles reach this far toward the corner passes
 * through the same midpoint.
 */
const SQUIRCLE_HANDLE = 0.909;
/** Sunbeam grows a radius by this much when its corner curves continuously. */
const SQUIRCLE_GROW = 1.5;

/* ------------------------------------------------------------------ shapes */

const arcPoint = (seg, a) => [
  seg.c[0] + seg.rx * Math.cos(a),
  seg.c[1] + seg.ry * Math.sin(a),
];

/** The cubic segments of an elliptical arc, in pieces of at most 90°. */
function arcCubics(seg) {
  const pieces = Math.max(1, Math.ceil(Math.abs(seg.a1 - seg.a0) / (Math.PI / 2) - 1e-9));
  const step = (seg.a1 - seg.a0) / pieces;
  const handle = (4 / 3) * Math.tan(step / 4);
  const out = [];
  for (let i = 0; i < pieces; i++) {
    const a = seg.a0 + i * step;
    const b = a + step;
    const from = arcPoint(seg, a);
    const to = arcPoint(seg, b);
    out.push({
      t: "C",
      c1: [
        from[0] - handle * seg.rx * Math.sin(a),
        from[1] + handle * seg.ry * Math.cos(a),
      ],
      c2: [to[0] + handle * seg.rx * Math.sin(b), to[1] - handle * seg.ry * Math.cos(b)],
      p: to,
    });
  }
  return out;
}

/** Points along a shape, about `step` apart: one list per subpath. */
export function sample(shape, step = 0.05) {
  return shape.map((path) => {
    const points = [path.start];
    let at = path.start;
    const segs = path.closed ? [...path.segs, { t: "L", p: path.start }] : path.segs;
    for (const seg of segs) {
      if (seg.t === "L") {
        const n = Math.max(1, Math.ceil(len(sub(seg.p, at)) / step));
        for (let i = 1; i <= n; i++) points.push(lerp(at, seg.p, i / n));
        at = seg.p;
      } else if (seg.t === "C") {
        const rough =
          len(sub(seg.c1, at)) + len(sub(seg.c2, seg.c1)) + len(sub(seg.p, seg.c2));
        const n = Math.max(2, Math.ceil(rough / step));
        for (let i = 1; i <= n; i++) {
          const t = i / n;
          const u = 1 - t;
          points.push([
            u * u * u * at[0] +
              3 * u * u * t * seg.c1[0] +
              3 * u * t * t * seg.c2[0] +
              t * t * t * seg.p[0],
            u * u * u * at[1] +
              3 * u * u * t * seg.c1[1] +
              3 * u * t * t * seg.c2[1] +
              t * t * t * seg.p[1],
          ]);
        }
        at = seg.p;
      } else {
        const sweep = Math.abs(seg.a1 - seg.a0);
        const n = Math.max(2, Math.ceil((sweep * Math.max(seg.rx, seg.ry)) / step));
        for (let i = 1; i <= n; i++) {
          points.push(arcPoint(seg, seg.a0 + ((seg.a1 - seg.a0) * i) / n));
        }
        at = arcPoint(seg, seg.a1);
      }
    }
    return points;
  });
}

/** The length of a list of points. */
export function lengthOf(points) {
  let total = 0;
  for (let i = 1; i < points.length; i++) total += len(sub(points[i], points[i - 1]));
  return total;
}

/** The `d` attribute of a shape. */
export function toD(shape) {
  const out = [];
  for (const path of shape) {
    out.push(`M${fmt(path.start[0])} ${fmt(path.start[1])}`);
    for (const seg of path.segs) {
      if (seg.t === "L") {
        out.push(`L${fmt(seg.p[0])} ${fmt(seg.p[1])}`);
      } else if (seg.t === "C") {
        out.push(
          `C${fmt(seg.c1[0])} ${fmt(seg.c1[1])} ${fmt(seg.c2[0])} ${fmt(seg.c2[1])} ${fmt(seg.p[0])} ${fmt(seg.p[1])}`,
        );
      } else {
        // An arc of more than half a turn is written in two pieces, since an
        // SVG arc cannot say which way round a half turn goes.
        const pieces = Math.abs(seg.a1 - seg.a0) > Math.PI * 0.999 ? 2 : 1;
        for (let i = 1; i <= pieces; i++) {
          const to = arcPoint(seg, seg.a0 + ((seg.a1 - seg.a0) * i) / pieces);
          out.push(
            `A${fmt(seg.rx)} ${fmt(seg.ry)} 0 0 ${seg.a1 > seg.a0 ? 1 : 0} ${fmt(to[0])} ${fmt(to[1])}`,
          );
        }
      }
    }
    if (path.closed) out.push("Z");
  }
  return out.join("");
}

/** A shape with every point passed through `map`; arcs become cubics. */
function mapShape(shape, map) {
  return shape.map((path) => ({
    start: map(path.start),
    closed: path.closed,
    segs: path.segs
      .flatMap((seg) => (seg.t === "A" ? arcCubics(seg) : [seg]))
      .map((seg) =>
        seg.t === "L"
          ? { t: "L", p: map(seg.p) }
          : { t: "C", c1: map(seg.c1), c2: map(seg.c2), p: map(seg.p) },
      ),
  }));
}

/**
 * A run of straight edges through `points`, with the corner at each point
 * rounded by its radius. `corner` is how a style draws a rounded corner:
 *   continuous  the squircle of Sunbeam's panels, 1.5 times the radius
 *   arc         a quarter circle
 *   tight       a quarter circle of a third of the radius
 */
function polyShape(points, radii, closed, corner) {
  const count = points.length;
  const radius = (i) => (Array.isArray(radii) ? (radii[i] ?? 0) : radii);
  const rounded = (i) => (closed || (i > 0 && i < count - 1)) && radius(i) > 0;
  const edge = (i) => len(sub(points[(i + 1) % count], points[i]));

  // How far along its two edges each corner starts to curve.
  const reach = points.map((point, i) => {
    if (!rounded(i)) return 0;
    const before = unit(sub(points[(i - 1 + count) % count], point));
    const after = unit(sub(points[(i + 1) % count], point));
    const angle = Math.acos(
      Math.max(-1, Math.min(1, before[0] * after[0] + before[1] * after[1])),
    );
    const tangent = radius(i) / Math.tan(angle / 2);
    if (corner === "tight") return tangent / 3;
    return corner === "continuous" ? tangent * SQUIRCLE_GROW : tangent;
  });
  // Two corners that share an edge cannot take more than the edge between them.
  const fit = reach.slice();
  for (let i = 0; i < (closed ? count : count - 1); i++) {
    const j = (i + 1) % count;
    const wanted = reach[i] + reach[j];
    if (wanted > edge(i) + 1e-9) {
      fit[i] = Math.min(fit[i], (reach[i] / wanted) * edge(i));
      fit[j] = Math.min(fit[j], (reach[j] / wanted) * edge(i));
    }
  }
  // A continuous corner that had to shrink back to a circle's reach is a
  // pill end, and pills stay pills: draw it as the quarter circle it is.
  const asArc = (i) =>
    corner !== "continuous" || fit[i] < reach[i] / SQUIRCLE_GROW + 1e-6;

  const segs = [];
  let start = null;
  const moveTo = (p) => {
    if (start) segs.push({ t: "L", p });
    else start = p;
  };
  for (let i = 0; i < count; i++) {
    const point = points[i];
    if (!rounded(i) || fit[i] < 1e-6) {
      moveTo(point);
      continue;
    }
    const before = unit(sub(points[(i - 1 + count) % count], point));
    const after = unit(sub(points[(i + 1) % count], point));
    const from = add(point, mul(before, fit[i]));
    const to = add(point, mul(after, fit[i]));
    moveTo(from);
    if (asArc(i)) {
      const angle = Math.acos(
        Math.max(-1, Math.min(1, before[0] * after[0] + before[1] * after[1])),
      );
      const r = fit[i] * Math.tan(angle / 2);
      const c = add(point, mul(unit(add(before, after)), r / Math.sin(angle / 2)));
      const a0 = Math.atan2(from[1] - c[1], from[0] - c[0]);
      let a1 = Math.atan2(to[1] - c[1], to[0] - c[0]);
      while (a1 - a0 > Math.PI) a1 -= Math.PI * 2;
      while (a1 - a0 < -Math.PI) a1 += Math.PI * 2;
      segs.push({ t: "A", c, rx: r, ry: r, a0, a1 });
    } else {
      segs.push({
        t: "C",
        c1: lerp(from, point, SQUIRCLE_HANDLE),
        c2: lerp(to, point, SQUIRCLE_HANDLE),
        p: to,
      });
    }
  }
  return [{ start, segs, closed }];
}

/* --------------------------------------------------------------------- kit */

const part = (shape, extra = {}) => ({ shape, role: "main", ...extra });
const flat = (parts) => parts.flat(Infinity).filter(Boolean);

/**
 * The drawing tools, bound to one style. Icons call these and never look at
 * the style themselves, apart from `k.seam` and `k.lit`.
 */
export function kit(style) {
  const corner = style.corner ?? "continuous";
  let spots = 0;
  const k = {
    /** True when parts keep a clear gap instead of meeting. */
    seam: Boolean(style.seam),
    /** True when an icon's one spot is drawn solid. */
    lit: Boolean(style.lit),

    line: (x1, y1, x2, y2) =>
      part([{ start: [x1, y1], segs: [{ t: "L", p: [x2, y2] }], closed: false }]),

    /** Straight edges through `points`; `r` rounds the corners, one radius or one per point. */
    poly: (points, { r = 0, closed = false } = {}) =>
      part(polyShape(points, r, closed, corner), { closed }),

    /** A rounded rectangle. `r` is one radius, or four from the top left clockwise. */
    rect: (x, y, w, h, r = 0) =>
      part(
        polyShape(
          [
            [x, y],
            [x + w, y],
            [x + w, y + h],
            [x, y + h],
          ],
          r,
          true,
          corner,
        ),
        { closed: true },
      ),

    circle: (cx, cy, r) => k.ellipse(cx, cy, r, r),

    ellipse: (cx, cy, rx, ry) =>
      part(
        [
          {
            start: [cx + rx, cy],
            segs: [{ t: "A", c: [cx, cy], rx, ry, a0: 0, a1: Math.PI * 2 }],
            closed: true,
          },
        ],
        { closed: true },
      ),

    /** Part of a circle, from `a0` to `a1` degrees: 0 is right, 90 is down. */
    arc: (cx, cy, r, a0, a1) => {
      const seg = { t: "A", c: [cx, cy], rx: r, ry: r, a0: rad(a0), a1: rad(a1) };
      return part([{ start: arcPoint(seg, seg.a0), segs: [seg], closed: false }]);
    },

    /**
     * A path of commands: ["M", x, y], ["L", x, y], ["C", x1, y1, x2, y2, x, y],
     * ["Q", x1, y1, x, y], ["A", cx, cy, r, a0, a1] (degrees, from where the
     * pen is) and ["Z"].
     */
    path: (commands) => {
      const shape = [];
      let current = null;
      let at = null;
      for (const [name, ...v] of commands) {
        if (name === "M") {
          current = { start: [v[0], v[1]], segs: [], closed: false };
          shape.push(current);
          at = current.start;
        } else if (name === "L") {
          at = [v[0], v[1]];
          current.segs.push({ t: "L", p: at });
        } else if (name === "C") {
          at = [v[4], v[5]];
          current.segs.push({ t: "C", c1: [v[0], v[1]], c2: [v[2], v[3]], p: at });
        } else if (name === "Q") {
          const control = [v[0], v[1]];
          const to = [v[2], v[3]];
          current.segs.push({
            t: "C",
            c1: lerp(at, control, 2 / 3),
            c2: lerp(to, control, 2 / 3),
            p: to,
          });
          at = to;
        } else if (name === "A") {
          const seg = {
            t: "A",
            c: [v[0], v[1]],
            rx: v[2],
            ry: v[2],
            a0: rad(v[3]),
            a1: rad(v[4]),
          };
          current.segs.push(seg);
          at = arcPoint(seg, seg.a1);
        } else if (name === "Z") {
          current.closed = true;
        }
      }
      return part(shape, { closed: shape.every((path) => path.closed) });
    },

    /** A filled dot. It is square where the style cuts its strokes square. */
    dot: (cx, cy, r = 1) => {
      if (style.cap === "square") {
        const side = r * 0.9;
        return {
          ...k.poly(
            [
              [cx - side, cy - side],
              [cx + side, cy - side],
              [cx + side, cy + side],
              [cx - side, cy + side],
            ],
            { closed: true },
          ),
          solid: true,
        };
      }
      return { ...k.circle(cx, cy, r), solid: true };
    },

    /** A small tapered reflection on the inside of a curved surface. */
    glint: (commands) => ({ ...k.path(commands), solid: true, glint: true }),

    /** Marks parts as details: inside or beside the main outline. */
    det: (...parts) => flat(parts).map((p) => ({ ...p, role: "detail" })),

    /**
     * The one part an icon may light. `outline` is how it is drawn as
     * strokes, `solid` as a filled shape; the style picks.
     */
    spot: (outline, solid) => {
      spots += 1;
      return k.lit
        ? flat([solid]).map((p) => ({ ...p, solid: true, spot: spots }))
        : flat([outline]).map((p) => ({ ...p, spot: spots }));
    },

    /** `joined` where parts may meet, `apart` where the style keeps a seam. */
    j: (joined, apart) => (k.seam ? apart : joined),

    /** Parts turned by `deg` clockwise about a point. */
    rot: (parts, deg, cx = GRID / 2, cy = GRID / 2) => {
      const cos = Math.cos(rad(deg));
      const sin = Math.sin(rad(deg));
      const turn = ([x, y]) => [
        cx + (x - cx) * cos - (y - cy) * sin,
        cy + (x - cx) * sin + (y - cy) * cos,
      ];
      return flat([parts]).map((p) => ({ ...p, shape: mapShape(p.shape, turn) }));
    },
  };
  return k;
}

/** The parts of an icon in a style, as one flat list. */
export function draw(icon, style) {
  return flat(icon(kit(style)));
}

/* ------------------------------------------------------------------ render */

/** A closed outline shorter than this is too small to open. */
const BEAM_MIN = 24;

/**
 * The part a beam is let into: the longest closed outline of the icon, and
 * only that one, so an icon opens in one place at most.
 */
function beamPart(parts) {
  let found = null;
  let longest = BEAM_MIN;
  for (const p of parts) {
    if (p.role !== "main" || !p.closed || p.solid) continue;
    const length = lengthOf(sample(p.shape, 0.05)[0]);
    if (length > longest) {
      longest = length;
      found = p;
    }
  }
  return found;
}

/**
 * Where the beam enters: the point that a ray from the middle of the part,
 * leaving toward one o'clock, meets. Returns the dash attributes that open
 * `gap` units of the centerline there.
 */
function beamDash(shape, gap) {
  const points = sample(shape, 0.02)[0];
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const mid = [
    (Math.min(...xs) + Math.max(...xs)) / 2,
    (Math.min(...ys) + Math.max(...ys)) / 2,
  ];
  const toward = rad(-62);
  let nearest = Infinity;
  let run = 0;
  let runAtNearest = 0;
  for (let i = 1; i < points.length; i++) {
    run += len(sub(points[i], points[i - 1]));
    const angle = Math.atan2(points[i][1] - mid[1], points[i][0] - mid[0]);
    const turn = Math.abs(Math.atan2(Math.sin(angle - toward), Math.cos(angle - toward)));
    if (turn < nearest) {
      nearest = turn;
      runAtNearest = run;
    }
  }
  return {
    pathLength: fmt(run),
    "stroke-dasharray": `${fmt(run - gap)} ${fmt(gap)}`,
    "stroke-dashoffset": fmt(run - gap / 2 - runAtNearest),
  };
}

const attrs = (record) =>
  Object.entries(record)
    .filter(([, value]) => value !== undefined && value !== null)
    .map(([name, value]) => ` ${name}="${value}"`)
    .join("");

/**
 * An icon's parts as an SVG string.
 * @param {object[]} parts the parts that `draw` returns
 * @param {object} style a style of styles.mjs
 * @param {object} [options]
 * @param {number} [options.size] width and height in pixels
 * @param {number} [options.stroke] stroke width in grid units (default: the style's)
 * @param {string} [options.label] the accessible name; without one the icon is hidden
 */
export function render(parts, style, { size = GRID, stroke, label } = {}) {
  const width = stroke ?? style.stroke ?? 1;
  const body = [];
  const open = style.beam ? beamPart(parts) : null;

  if (style.face) {
    for (const p of parts) {
      if (p.role === "main" && p.closed && !p.solid) {
        body.push(
          `<path${attrs({ d: toD(p.shape), fill: "currentColor", "fill-opacity": style.face, stroke: "none" })}/>`,
        );
      }
    }
  }
  for (const p of parts) {
    const d = toD(p.shape);
    if (p.solid) {
      body.push(
        `<path${attrs({ d, fill: "currentColor", "fill-opacity": p.glint ? style.duo : undefined, stroke: "none" })}/>`,
      );
      continue;
    }
    const quiet = style.duo && p.role === "detail" ? style.duo : undefined;
    const beam = p === open ? beamDash(p.shape, style.beam) : {};
    body.push(`<path${attrs({ d, "stroke-opacity": quiet, ...beam })}/>`);
  }

  return `<svg${attrs({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: `0 0 ${GRID} ${GRID}`,
    width: size,
    height: size,
    fill: "none",
    stroke: "currentColor",
    "stroke-width": fmt(width),
    "stroke-linecap": style.cap ?? "round",
    "stroke-linejoin": style.join ?? "round",
    "stroke-miterlimit": style.join === "miter" ? 4 : undefined,
    role: label ? "img" : undefined,
    "aria-label": label,
    "aria-hidden": label ? undefined : "true",
  })}>${compositeTone(body.join(""), style.duo)}</svg>`;
}
