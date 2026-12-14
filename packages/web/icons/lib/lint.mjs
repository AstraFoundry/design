// The icon linter: the rules of the style that geometry can check. Each
// finding is { level: "error" | "warn", rule, message }. Errors fail
// `node scripts/icons.mjs --check`; warnings ask an author, or an agent, to
// look at the contact sheet before keeping the icon.

import { CATEGORIES, SPEC } from "../spec.mjs";
import { area, bounds, difference, grow, kindOf, SCALE, union } from "./compile.mjs";

const fmt = (n) => +n.toFixed(2);

export function lint(icon, compiled) {
  const findings = [];
  const add = (level, rule, message) => findings.push({ level, rule, message });
  const all = union(compiled.lo, compiled.hi);

  if (!["object", "symbol"].includes(icon.kind)) {
    add(
      "error",
      "kind",
      `kind must be "object" or "symbol", not ${JSON.stringify(icon.kind)}`,
    );
  }
  if (!icon.zh || !Array.isArray(icon.tags)) {
    add("error", "meta", "an icon needs zh (its Chinese name) and tags (search words)");
  }
  if (!Object.hasOwn(CATEGORIES, icon.category)) {
    add(
      "error",
      "category",
      `category must be one of ${Object.keys(CATEGORIES).join(", ")}, not ${JSON.stringify(icon.category)}`,
    );
  }
  if (!all.length) {
    add("error", "empty", "the icon draws nothing");
    return findings;
  }

  // Parts: how many, their widths and tones.
  if (icon.parts.length > SPEC.maxParts) {
    add(
      "warn",
      "parts",
      `${icon.parts.length} parts; more than ${SPEC.maxParts} will not read at 16px`,
    );
  }
  for (const part of icon.parts) {
    const kind = kindOf(part);
    if (
      kind === "stroke" &&
      part.width !== undefined &&
      !SPEC.strokes.includes(part.width)
    ) {
      add(
        "error",
        "width",
        `stroke width ${part.width}; use ${SPEC.strokes.join(" or ")}`,
      );
    }
    if (kind === "mark" && part.width !== undefined && !SPEC.marks.includes(part.width)) {
      add("error", "width", `mark width ${part.width}; use ${SPEC.marks.join(" or ")}`);
    }
    if ((kind === "hole" || kind === "mark") && part.tone) {
      add("error", "tone", `a ${kind} cuts and has no tone`);
    }
  }

  // Bounds: inside the inset, and big enough.
  const [x0, y0, x1, y1] = bounds(all);
  const lo = SPEC.inset;
  const hi = SPEC.grid - SPEC.inset;
  const tol = 0.02;
  if (x0 < lo - tol || y0 < lo - tol || x1 > hi + tol || y1 > hi + tol) {
    add(
      "error",
      "bounds",
      `reaches ${fmt(x0)},${fmt(y0)} to ${fmt(x1)},${fmt(y1)}; keep inside ${lo} to ${hi}`,
    );
  }
  const extent = Math.max(x1 - x0, y1 - y0);
  if (icon.kind === "object" && extent < SPEC.minExtent) {
    add(
      "warn",
      "extent",
      `spans ${fmt(extent)}; an object should span at least ${SPEC.minExtent}`,
    );
  }
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  if (Math.abs(cx - 12) > 1 || Math.abs(cy - 12) > 1) {
    add(
      "warn",
      "center",
      `its box is centered at ${fmt(cx)},${fmt(cy)}; center it on 12,12 unless the mass asks otherwise`,
    );
  }

  // Tones: a symbol is one tone; an object never only the low one.
  const loArea = area(compiled.lo);
  const hiArea = area(compiled.hi);
  if (icon.kind === "symbol" && loArea > 0) {
    add("warn", "tone", "a symbol is drawn in the high tone only");
  }
  if (icon.kind === "object" && hiArea === 0) {
    add(
      "error",
      "tone",
      "an object needs a part in the high tone: only low reads as disabled",
    );
  }

  // Details: nothing thinner than minDetail, no specks.
  for (const [name, region] of [
    ["lo", compiled.lo],
    ["hi", compiled.hi],
  ]) {
    if (!region.length) continue;
    const half = SPEC.minDetail / 2 - 0.02;
    const opened = grow(grow(region, -half), half);
    const thin = difference(region, grow(opened, 0.05));
    // A thin piece is a sliver when it runs on: a taper where two edges
    // meet at an angle is short, and stays.
    const slivers = thin.filter((path) => {
      const [px0, py0, px1, py1] = bounds([path]);
      return Math.abs(area([path])) > 0.35 && Math.max(px1 - px0, py1 - py0) > 2.5;
    });
    for (const sliver of slivers) {
      const [sx0, sy0, sx1, sy1] = bounds([sliver]);
      add(
        "warn",
        "detail",
        `the ${name} tone is thinner than ${SPEC.minDetail} near ${fmt(sx0)},${fmt(sy0)} to ${fmt(sx1)},${fmt(sy1)}: widen the part or move the gap`,
      );
    }
    for (const path of region) {
      const a = area([path]);
      if (a > 0 && a < 1.2) {
        const [px, py] = bounds([path]);
        add(
          "warn",
          "speck",
          `a speck of ${fmt(a)} square units in the ${name} tone at ${fmt(px)},${fmt(py)}`,
        );
      }
    }
  }
  return findings;
}

export { SCALE };
