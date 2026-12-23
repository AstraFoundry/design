/**
 * The candidate styles. Every style draws the same icons on the same grid;
 * a style only says how a stroke ends, how a corner turns, and what becomes
 * of an icon's details.
 *
 *   stroke   stroke width in grid units (one unit is one pixel at 16px)
 *   cap      how a stroke ends: round or square
 *   join     how two strokes meet: round or miter
 *   corner   how a rounded corner turns: continuous (Sunbeam's squircle) or tight
 *   lit      the one spot of an icon is drawn solid
 *   seam     parts keep a clear gap instead of meeting
 *   face     closed bodies take a translucent fill of this opacity
 *   duo      details are drawn at this opacity
 *   beam     the largest closed outline opens this many units toward one o'clock
 */
const base = { stroke: 1, cap: "round", join: "round", corner: "continuous" };

export const STYLES = [
  { ...base, id: "line", name: "Line", note: "one hairline, continuous corners" },
  { ...base, id: "lit", name: "Lit", note: "a hairline with one solid part", lit: true },
  { ...base, id: "duo", name: "Duo", note: "details step back to 45%", duo: 0.45 },
  { ...base, id: "face", name: "Face", note: "bodies take the flat face", face: 0.1 },
  { ...base, id: "seam", name: "Seam", note: "parts keep a gap", seam: true },
  {
    ...base,
    id: "cut",
    name: "Cut",
    note: "square ends, tight corners",
    cap: "square",
    join: "miter",
    corner: "tight",
  },
  {
    ...base,
    id: "beam",
    name: "Beam",
    note: "the outline opens toward the light",
    beam: 2,
  },
];

export const styleById = (id) => STYLES.find((style) => style.id === id);
