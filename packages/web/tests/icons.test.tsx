import { render } from "@testing-library/react";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import * as icons from "../src/icons/index.js";
import { FolderIcon, ICON_LO } from "../src/icons/index.js";

const manifest = JSON.parse(
  readFileSync(path.join(__dirname, "../icons/manifest.json"), "utf8"),
) as { icons: { name: string; react: string }[] };

describe("icon components", () => {
  it("export one component per icon of the manifest", () => {
    for (const { react } of manifest.icons) expect(icons, react).toHaveProperty(react);
  });

  it("draw the low tone translucent and the high tone opaque, in the current color", () => {
    const { container } = render(<FolderIcon />);
    const svg = container.querySelector("svg")!;
    expect(svg.getAttribute("fill")).toBe("currentColor");
    expect(svg.getAttribute("viewBox")).toBe("0 0 24 24");
    const paths = svg.querySelectorAll("path");
    expect(paths).toHaveLength(2);
    expect(paths[0].getAttribute("fill-opacity")).toBe(String(ICON_LO));
    expect(paths[1].hasAttribute("fill-opacity")).toBe(false);
  });

  it("are decoration unless titled", () => {
    const { container, rerender } = render(<FolderIcon />);
    expect(container.querySelector("svg")!.getAttribute("aria-hidden")).toBe("true");
    rerender(<FolderIcon title="Projects" />);
    const svg = container.querySelector("svg")!;
    expect(svg.getAttribute("role")).toBe("img");
    expect(svg.hasAttribute("aria-hidden")).toBe(false);
    expect(svg.querySelector("title")!.textContent).toBe("Projects");
  });

  it("take a size and pass other props through", () => {
    const { container } = render(<FolderIcon size={16} className="size-4" data-x="y" />);
    const svg = container.querySelector("svg")!;
    expect(svg.getAttribute("width")).toBe("16");
    expect(svg.getAttribute("class")).toBe("size-4");
    expect(svg.dataset.x).toBe("y");
  });
});
