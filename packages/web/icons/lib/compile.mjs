// The icon compiler: an icon's parts, in order, to two plain outlines, the
// low tone and the high tone, with every gap already cut. The outlines
// overlap nowhere and need no masks, so they draw the same in React, in a
// static SVG file and in MyGo.
//
// Parts, drawn in order, each over the ones before it:
//   { body: d, tone }          a closed shape, filled and grown by SPEC.inflate
//   { stroke: d, tone, width } an open or closed line with round caps and joins
//   { hole: d }                a closed shape cut out of everything before it
//   { mark: d, width }         a line cut out of everything before it
// A body or stroke cuts SPEC.gap of background around itself into the parts
// before it, unless it has `join: true`. Tones are "lo" and "hi" (the default).

import { createRequire } from "node:module";
import { SPEC } from "../spec.mjs";
import { flatten, polygonsToPath } from "./path.mjs";

const require = createRequire(import.meta.url);
const ClipperLib = require("clipper-lib");
const { Clipper, ClipperOffset, ClipType, PolyType, PolyFillType, JoinType, EndType } =
  ClipperLib;

/** Clipper works in integers: a unit of the grid is SCALE of them. */
export const SCALE = 1000;
const ARC_TOLERANCE = 0.006 * SCALE;

const toClipper = (points) =>
  points.map(([x, y]) => ({ X: Math.round(x * SCALE), Y: Math.round(y * SCALE) }));

function subpaths(d) {
  return flatten(d, 0.15).map(({ points, closed }) => ({
    path: toClipper(points),
    closed,
  }));
}

function offset(paths, delta, endType) {
  const co = new ClipperOffset(2, ARC_TOLERANCE);
  co.AddPaths(paths, JoinType.jtRound, endType);
  const out = new ClipperLib.Paths();
  co.Execute(out, delta * SCALE);
  return out;
}

/** Polygons normalized under the nonzero rule. */
function simplify(paths) {
  return Clipper.SimplifyPolygons(paths, PolyFillType.pftNonZero);
}

function boolean(type, subject, clip) {
  const c = new Clipper();
  c.AddPaths(subject, PolyType.ptSubject, true);
  c.AddPaths(clip, PolyType.ptClip, true);
  const out = new ClipperLib.Paths();
  c.Execute(type, out, PolyFillType.pftNonZero, PolyFillType.pftNonZero);
  return out;
}

export const union = (a, b) => boolean(ClipType.ctUnion, a, b);
export const difference = (a, b) => boolean(ClipType.ctDifference, a, b);
export const intersection = (a, b) => boolean(ClipType.ctIntersection, a, b);
export const grow = (paths, delta) => offset(paths, delta, EndType.etClosedPolygon);
export const area = (paths) =>
  paths.reduce((sum, path) => sum + Clipper.Area(path), 0) / (SCALE * SCALE);

/** The kind of a part: the key that holds its path data. */
export const kindOf = (part) =>
  ["body", "stroke", "hole", "mark"].find((key) => key in part);

/** The filled region a part covers, in Clipper's integer units. */
export function partGeometry(part) {
  const kind = kindOf(part);
  if (!kind)
    throw new Error(`A part needs body, stroke, hole or mark: ${JSON.stringify(part)}`);
  const paths = subpaths(part[kind]);
  if (kind === "body" || kind === "hole") {
    const open = paths.filter((p) => !p.closed);
    if (open.length)
      throw new Error(`A ${kind} must be closed (end it with Z): ${part[kind]}`);
    const shape = simplify(paths.map((p) => p.path));
    return kind === "body" ? grow(shape, SPEC.inflate) : shape;
  }
  const width = part.width ?? (kind === "mark" ? SPEC.marks[0] : SPEC.strokes[0]);
  const closed = paths.filter((p) => p.closed).map((p) => p.path);
  const open = paths.filter((p) => !p.closed).map((p) => p.path);
  return union(
    closed.length ? offset(closed, width / 2, EndType.etClosedLine) : [],
    open.length ? offset(open, width / 2, EndType.etOpenRound) : [],
  );
}

/**
 * The compiled icon: `lo` and `hi` as Clipper polygons and as compact path
 * data (`loPath`, `hiPath`), and the geometry of each part for the linter.
 */
export function compile(icon) {
  let lo = [];
  let hi = [];
  const parts = [];
  for (const part of icon.parts) {
    const kind = kindOf(part);
    const geometry = partGeometry(part);
    parts.push({ kind, part, geometry });
    if (kind === "hole" || kind === "mark") {
      lo = difference(lo, geometry);
      hi = difference(hi, geometry);
      continue;
    }
    const tone = part.tone ?? "hi";
    if (tone !== "lo" && tone !== "hi")
      throw new Error(`Tone must be "lo" or "hi", not "${tone}"`);
    if (!part.join) {
      const cutter = grow(geometry, SPEC.gap);
      lo = difference(lo, cutter);
      hi = difference(hi, cutter);
    }
    if (tone === "lo") {
      hi = difference(hi, geometry);
      lo = union(lo, geometry);
    } else {
      lo = difference(lo, geometry);
      hi = union(hi, geometry);
    }
  }
  return { lo, hi, parts, loPath: toPath(lo), hiPath: toPath(hi) };
}

/** Polygons as compact path data, in hundredths of a unit. */
export function toPath(paths) {
  const cleaned = Clipper.CleanPolygons(paths, 0.004 * SCALE);
  const rings = [];
  for (const path of cleaned) {
    const ring = [];
    for (const { X, Y } of path) {
      const point = [Math.round((X / SCALE) * 100), Math.round((Y / SCALE) * 100)];
      const last = ring.at(-1);
      if (!last || last[0] !== point[0] || last[1] !== point[1]) ring.push(point);
    }
    while (
      ring.length > 1 &&
      ring[0][0] === ring.at(-1)[0] &&
      ring[0][1] === ring.at(-1)[1]
    )
      ring.pop();
    if (ring.length >= 3) rings.push(ring);
  }
  return polygonsToPath(rings);
}

/** Bounds of polygons in grid units: [minX, minY, maxX, maxY], or null when empty. */
export function bounds(paths) {
  let box = null;
  for (const path of paths) {
    for (const { X, Y } of path) {
      const x = X / SCALE;
      const y = Y / SCALE;
      if (!box) box = [x, y, x, y];
      else
        box = [
          Math.min(box[0], x),
          Math.min(box[1], y),
          Math.max(box[2], x),
          Math.max(box[3], y),
        ];
    }
  }
  return box;
}
