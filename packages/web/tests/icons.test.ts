// @vitest-environment node
import { describe, expect, it } from "vitest";
import { check, checkAll, inkBox } from "../icons/check.mjs";
import { draw, kit, render, toD } from "../icons/kit.mjs";
import { ALLOW, ICONS, NAMES } from "../icons/set.mjs";
import { STYLES, styleById } from "../icons/styles.mjs";

type Kit = ReturnType<typeof kit>;
const line = styleById("line")!;

describe("the icon set", () => {
  it("keeps every rule in every style", () => {
    expect(checkAll(ICONS, STYLES, ALLOW)).toEqual([]);
  });

  it("only allows exceptions for icons that exist", () => {
    for (const name of Object.keys(ALLOW)) expect(NAMES).toContain(name);
  });

  it("renders each icon as one SVG on the 16 grid", () => {
    for (const style of STYLES) {
      for (const name of NAMES) {
        const svg = render(draw(ICONS[name as keyof typeof ICONS], style), style);
        expect(svg.startsWith("<svg")).toBe(true);
        expect(svg).toContain('viewBox="0 0 16 16"');
        expect(svg).not.toContain("NaN");
      }
    }
  });
});

describe("the rules", () => {
  const rules = (icon: (k: Kit) => unknown) =>
    check(icon, line).map((finding: { rule: string }) => finding.rule);

  it("pass a plain centered square", () => {
    expect(rules((k) => [k.rect(2.5, 2.5, 11, 11, 2)])).toEqual([]);
  });

  it("catch ink outside the live area", () => {
    expect(rules((k) => [k.rect(0.5, 0.5, 15, 15, 2)])).toContain("canvas");
  });

  it("catch a straight stroke off the pixel grid", () => {
    expect(rules((k) => [k.rect(2, 2, 12, 12, 2)])).toContain("pixel");
  });

  it("catch two parts that nearly touch", () => {
    expect(
      rules((k) => [k.rect(2.5, 2.5, 11, 11, 2), k.line(4, 5.5, 12, 5.5)]),
    ).toContain("clear");
  });

  it("let parts touch or cross", () => {
    expect(
      rules((k) => [k.rect(2.5, 2.5, 11, 11, 2), k.line(2.5, 7.5, 13.5, 7.5)]),
    ).toEqual([]);
  });

  it("catch ink that sits off center", () => {
    expect(rules((k) => [k.rect(1.5, 1.5, 11, 11, 2)])).toContain("center");
  });

  it("catch an icon that is too small", () => {
    expect(rules((k) => [k.rect(4.5, 4.5, 7, 7, 2)])).toContain("extent");
  });

  it("catch a second lit part", () => {
    expect(
      rules((k) => [
        k.rect(1.5, 1.5, 13, 13, 2),
        k.spot(k.circle(5, 8, 1), k.dot(5, 8)),
        k.spot(k.circle(11, 8, 1), k.dot(11, 8)),
      ]),
    ).toContain("spot");
  });
});

describe("the styles", () => {
  const home = (style: (typeof STYLES)[number]) => draw(ICONS.home, style);

  it("draw a continuous corner as one curve and a tight one as an arc", () => {
    const corner = (id: string) =>
      toD(kit(styleById(id)!).rect(2.5, 2.5, 11, 11, 2).shape);
    expect(corner("line")).toMatch(/C/);
    expect(corner("line")).not.toMatch(/A/);
    expect(corner("cut")).toMatch(/A/);
  });

  it("keep a pill a pill", () => {
    const pill = toD(kit(line).rect(2.5, 5.5, 11, 5, 2.5).shape);
    expect(pill).toMatch(/A2\.5 2\.5/);
    expect(pill).not.toMatch(/C/);
  });

  it("light one part in Lit and none elsewhere", () => {
    const lit = home(styleById("lit")!).filter((part: { solid?: boolean }) => part.solid);
    expect(lit).toHaveLength(1);
    expect(home(line).some((part: { solid?: boolean }) => part.solid)).toBe(false);
  });

  it("quiet the details in Duo", () => {
    const duo = styleById("duo")!;
    expect(render(home(duo), duo)).toContain('stroke-opacity="0.45"');
    expect(render(home(line), line)).not.toContain("stroke-opacity");
  });

  it("fill closed bodies in Face", () => {
    const face = styleById("face")!;
    expect(render(home(face), face)).toContain('fill-opacity="0.1"');
  });

  it("keep parts apart in Seam", () => {
    const seam = styleById("seam")!;
    const search = draw(ICONS.search, seam);
    const box = inkBox([search[1]]);
    // The handle starts a clear unit outside the ring's ink.
    expect(Math.hypot(box[0] + 0.5 - 7, box[1] + 0.5 - 7)).toBeCloseTo(6.5, 5);
  });

  it("open one outline at most in Beam", () => {
    const beam = styleById("beam")!;
    for (const name of NAMES) {
      const svg = render(draw(ICONS[name as keyof typeof ICONS], beam), beam);
      expect(svg.match(/stroke-dasharray/g)?.length ?? 0).toBeLessThanOrEqual(1);
    }
  });

  it("name an icon only when it is given a label", () => {
    expect(render(home(line), line)).toContain('aria-hidden="true"');
    const named = render(home(line), line, { label: "Home" });
    expect(named).toContain('role="img"');
    expect(named).toContain('aria-label="Home"');
    expect(named).not.toContain("aria-hidden");
  });
});
