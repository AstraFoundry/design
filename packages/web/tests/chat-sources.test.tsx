import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AgentThought, ChatCitation, ChatSources } from "../src/ui/index.js";

afterEach(cleanup);

const guide = {
  title: "Exposure guide",
  href: "https://www.example.com/guide",
  description: "A tripod keeps the camera still.",
};

describe("ChatCitation", () => {
  it("previews the source on hover and exposes a safe outbound link", async () => {
    const user = userEvent.setup();
    render(
      <p>
        Use a tripod.
        <ChatCitation index={1} source={guide} />
      </p>,
    );
    const marker = screen.getByRole("button", { name: /1.*Exposure guide/ });
    await user.hover(marker);
    const preview = within(await screen.findByRole("dialog"));
    expect(preview.getByText("example.com")).toBeTruthy();
    expect(preview.getByText(guide.description)).toBeTruthy();
    const link = preview.getByRole("link", { name: guide.title });
    expect(link.getAttribute("href")).toBe(guide.href);
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
  });

  it("opens on keyboard focus and dismisses with Escape", async () => {
    const user = userEvent.setup();
    render(<ChatCitation index={2} source={guide} />);
    const marker = screen.getByRole("button");
    await user.tab();
    await screen.findByRole("dialog");
    expect(document.activeElement).toBe(marker);
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole("link", { name: guide.title }));
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(document.activeElement).toBe(marker);
  });

  it("can open and dismiss by touch alone", async () => {
    const user = userEvent.setup();
    render(<ChatCitation index={1} source={guide} />);
    const marker = screen.getByRole("button");
    await user.pointer({ keys: "[TouchA]", target: marker });
    await screen.findByRole("dialog");
    await user.pointer({ keys: "[TouchA]", target: document.body });
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
});

describe("ChatSources", () => {
  it("keeps source order, including unlinked titles when the URL cannot be trusted", async () => {
    const user = userEvent.setup();
    render(
      <ChatSources
        label="Sources"
        sources={[
          guide,
          { title: "Notes", href: "/notes", site: "Studio" },
          { title: "Unsafe", href: "javascript:alert(1)" },
        ]}
      />,
    );
    expect(screen.queryByRole("list")).toBeNull();
    await user.click(screen.getByRole("button", { name: "Sources" }));
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    const links = screen.getAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      guide.href,
      "/notes",
    ]);
    expect(links[1]!.hasAttribute("target")).toBe(false);
    expect(screen.getByText("Studio")).toBeTruthy();
    expect(screen.getByText("Unsafe")).toBeTruthy();
  });

  it("omits an empty list", () => {
    render(<ChatSources label="Sources" sources={[]} />);
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("AgentThought", () => {
  it("preserves the reader's choice while the summary streams and completes", async () => {
    const user = userEvent.setup();
    const { rerender } = render(
      <AgentThought label="Reviewing" streaming>
        Looking up notes
      </AgentThought>,
    );
    const trigger = screen.getByRole("button", { name: "Reviewing" });
    await user.click(trigger);
    expect(screen.getByText("Looking up notes").getAttribute("aria-busy")).toBe("true");
    rerender(
      <AgentThought label="Summary" duration="2 s">
        Compared two sources
      </AgentThought>,
    );
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("2 s")).toBeTruthy();
    expect(screen.getByText("Compared two sources").getAttribute("aria-busy")).toBe(
      "false",
    );
  });

  it("respects a controlled disclosure", async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    render(
      <AgentThought label="Summary" open onOpenChange={change}>
        Ready
      </AgentThought>,
    );
    await user.click(screen.getByRole("button", { name: "Summary" }));
    expect(change).toHaveBeenCalledWith(false);
    expect(screen.getByText("Ready")).toBeTruthy();
  });
});
