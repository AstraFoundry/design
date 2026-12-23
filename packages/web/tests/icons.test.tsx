import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { IconProvider } from "@astrafoundry/design/icons/runtime";
import { ActivityPlus } from "@astrafoundry/design/icons/activity-plus";
import { CircleCheck } from "@astrafoundry/design/icons/circle-check";
import { Globe } from "@astrafoundry/design/icons/globe";
import { items, loadPage, downloadSVG } from "@astrafoundry/design/icons/_catalog";

afterEach(cleanup);

it("isolates mask references and inherits the icon theme", () => {
  const { container } = render(
    <IconProvider size={24} color="red" strokeWidth={1.5} animated={false}>
      <ActivityPlus />
      <ActivityPlus title="Activity" />
    </IconProvider>,
  );
  const ids = [...container.querySelectorAll("clipPath")].map((p) => p.id);
  expect(new Set(ids).size).toBe(2);
  container.querySelectorAll("svg").forEach((el, i) => {
    expect(el.getAttribute("color")).toBe("red");
    expect(el.getAttribute("width")).toBe("24");
    expect(el.querySelector("[clip-path]")?.getAttribute("clip-path")).toBe(
      "url(#" + ids[i] + ")",
    );
    expect(el.parentElement?.hasAttribute("data-still")).toBe(true);
  });
  expect(container.querySelector('[aria-label="Activity"]')?.getAttribute("role")).toBe(
    "img",
  );
});

it("preserves hover media queries and result state triggers", () => {
  const { container } = render(
    <>
      <CircleCheck state="complete" />
      <Globe />
    </>,
  );
  expect(container.querySelector('[data-state="complete"]')).toBeTruthy();
  const css = Array.from(document.querySelectorAll("style"))
    .map((el) => el.textContent)
    .join("");
  expect(css).toContain("@media (hover:hover)");
  expect(css).toContain("sb-longitude");
});

it("exports the same size, color and weight as the live drawing", async () => {
  const entry = items.find((item) => item.name === "globe")!;
  const drawing = (await loadPage(entry.page)).find((row) => row.name === entry.name)!;
  const svg = downloadSVG(drawing, 32, 1.4, "#1267ab");
  expect(svg).toContain('width="32" height="32"');
  expect(svg).toContain('color="#1267ab"');
  expect(svg).toContain('stroke-width="1.4"');
});
