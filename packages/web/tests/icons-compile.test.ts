// @vitest-environment node
import { describe, expect, it } from "vitest";
import { area, compile, difference, grow, intersection } from "../icons/lib/compile.mjs";
import { rect } from "../icons/lib/geometry.mjs";
import { lint } from "../icons/lib/lint.mjs";
import { flatten } from "../icons/lib/path.mjs";
import { loadIcons } from "../scripts/icons.mjs";
import { SPEC } from "../icons/spec.mjs";

const icon = (parts: object[], kind = "object") => ({
  kind,
  zh: "测试",
  tags: [],
  parts,
});

describe("icon paths", () => {
  it("reads relative commands, arcs and implicit line-tos", () => {
    const [square] = flatten("m2 2 10 0v10h-10z");
    expect(square.closed).toBe(true);
    expect(square.points).toEqual([
      [2, 2],
      [12, 2],
      [12, 12],
      [2, 12],
    ]);
    const [arc] = flatten("M2 12A10 10 0 0 1 22 12");
    const top = Math.min(...arc.points.map((point: number[]) => point[1]));
    expect(top).toBeCloseTo(2, 2);
  });

  it("reads arc flags written without separators", () => {
    const [a] = flatten("M2 12a10 10 0 0120 0");
    const [b] = flatten("M2 12a10 10 0 0 1 20 0");
    expect(a.points).toEqual(b.points);
  });
});

describe("the icon compiler", () => {
  it("grows a body by the inflation", () => {
    const { hi } = compile(icon([{ body: rect(6, 6, 12, 12) }]));
    expect(area(hi)).toBeCloseTo(
      (12 + 2 * SPEC.inflate) ** 2 - (4 - Math.PI) * SPEC.inflate ** 2,
      1,
    );
  });

  it("cuts a gap around a later part into the parts before it", () => {
    const back = rect(3, 3, 12, 12, 2);
    const front = rect(9, 9, 12, 12, 2);
    const cut = compile(icon([{ body: back, tone: "lo" }, { body: front }]));
    const joined = compile(
      icon([
        { body: back, tone: "lo" },
        { body: front, join: true },
      ]),
    );
    const gap = area(joined.lo) - area(cut.lo);
    expect(gap).toBeGreaterThan(0);
    // Between the tones of the cut icon lies at least the gap.
    expect(area(intersection(grow(cut.hi, SPEC.gap - 0.02), cut.lo))).toBeCloseTo(0, 3);
    // Joined, the tones touch.
    expect(area(intersection(grow(joined.hi, 0.05), joined.lo))).toBeGreaterThan(0);
  });

  it("never lets the tones overlap", async () => {
    for (const { name, compiled } of await loadIcons()) {
      expect(area(intersection(compiled.lo, compiled.hi)), name).toBeCloseTo(0, 3);
    }
  });

  it("knocks marks and holes out of every tone", () => {
    const solid = compile(icon([{ body: rect(4, 4, 16, 16, 2) }]));
    const marked = compile(icon([{ body: rect(4, 4, 16, 16, 2) }, { mark: "M8 12h8" }]));
    const knocked = area(difference(solid.hi, marked.hi));
    expect(knocked).toBeCloseTo(8 * 1.5 + Math.PI * 0.75 ** 2, 1);
  });

  it("refuses a body that is not closed", () => {
    expect(() => compile(icon([{ body: "M4 4h16" }]))).toThrow(/closed/);
  });
});

describe("the icon linter", () => {
  const rules = (parts: object[], kind = "object") =>
    lint(icon(parts, kind), compile(icon(parts, kind))).map((finding) => finding.rule);

  it("finds a part past the inset", () => {
    expect(rules([{ body: rect(0.5, 4, 16, 16) }])).toContain("bounds");
  });

  it("finds an object with only the low tone", () => {
    expect(rules([{ body: rect(4, 4, 16, 16, 2), tone: "lo" }])).toContain("tone");
  });

  it("finds a width off the scale", () => {
    expect(rules([{ stroke: "M5 12h14", width: 3 }], "symbol")).toContain("width");
  });

  it("finds a sliver left by a gap along an edge", () => {
    expect(
      rules([
        { body: rect(3, 3, 18, 18, 1), tone: "lo" },
        { body: rect(3, 4.6, 18, 16.4, 1) },
      ]),
    ).toContain("detail");
  });

  it("passes every icon of the set", async () => {
    for (const each of await loadIcons()) {
      expect(lint(each, each.compiled), each.name).toEqual([]);
    }
  });
});
