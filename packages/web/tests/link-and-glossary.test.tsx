import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { GlossaryTerm, LinkPreview } from "../src/ui/index.js";

afterEach(cleanup);

describe("LinkPreview", () => {
  it("renders a raised preview card with host, title, description, and favicon on hover", async () => {
    const user = userEvent.setup();
    render(
      <p>
        See{" "}
        <LinkPreview
          href="https://www.example.com/docs/tokens"
          title="Design Tokens"
          description="Shared spacing, color, and motion values."
          favicon="https://www.example.com/favicon.ico"
          delay={0}
          closeDelay={0}
        >
          token docs
        </LinkPreview>
        .
      </p>,
    );

    const link = screen.getByRole("link", { name: "token docs" });
    expect(link.getAttribute("href")).toBe("https://www.example.com/docs/tokens");
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.className).toContain("decoration-foreground/28");
    expect(link.className).toContain("hover:decoration-foreground");

    await user.hover(link);
    const title = await screen.findByText("Design Tokens");
    expect(title.closest("[data-material]")?.getAttribute("data-material")).toBe("raised");
    expect(screen.getByText("example.com")).toBeTruthy();
    expect(screen.getByText("Shared spacing, color, and motion values.")).toBeTruthy();
  });

  it("renders a plain inline link when neither title nor description is supplied", () => {
    render(<LinkPreview href="/docs/foundations/color">Color</LinkPreview>);
    const link = screen.getByRole("link", { name: "Color" });
    expect(link.getAttribute("target")).toBeNull();
    expect(link.className).toContain("decoration-foreground/28");
  });
});

describe("GlossaryTerm", () => {
  it("opens on click and displays display-font term, aliases, definition, and source", async () => {
    const user = userEvent.setup();
    render(
      <p>
        Keep corners{" "}
        <GlossaryTerm
          term="Concentric radius"
          aliases={[{ name: "同心圆角", lang: "zh" }]}
          definition="Inner radius equals outer radius minus the padding between them."
          source="https://www.astrafoundry.si/docs/shape"
          delay={0}
          closeDelay={0}
        >
          concentric
        </GlossaryTerm>
        .
      </p>,
    );

    const trigger = screen.getByRole("button", { name: "concentric" });
    expect(trigger.className).toContain("decoration-dotted");
    expect(trigger.className).toContain("data-popup-open:bg-accent");

    await user.click(trigger);
    const dialog = await screen.findByRole("dialog", { name: "Concentric radius" });
    expect(dialog.closest("[data-material]")?.getAttribute("data-material")).toBe("raised");
    expect(screen.getByText("同心圆角").getAttribute("lang")).toBe("zh");
    expect(
      screen.getByText("Inner radius equals outer radius minus the padding between them."),
    ).toBeTruthy();
    const sourceLink = screen.getByRole("link", { name: "astrafoundry.si" });
    expect(sourceLink.getAttribute("href")).toBe("https://www.astrafoundry.si/docs/shape");

    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
});
