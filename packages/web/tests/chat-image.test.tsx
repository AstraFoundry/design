import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ChatImage, ChatImageGeneration, ChatImageGroup } from "../src/ui/chat-image.js";

afterEach(cleanup);

const lake = { alt: "Lake at dawn", src: "/lake.jpg", width: 960, height: 540 };

describe("ChatImage", () => {
  it("loads the original on demand, zooms and restores focus on Escape", async () => {
    const user = userEvent.setup();
    render(
      <ChatImage {...lake} previewSrc="/original.jpg" labels={{ preview: "查看" }} />,
    );
    const trigger = screen.getByRole("button", { name: "查看 · Lake at dawn" });
    expect(trigger.style.aspectRatio).toBe("960 / 540");
    expect(screen.getByRole("img").getAttribute("src")).toBe("/lake.jpg");
    await user.tab();
    await user.keyboard("{Enter}");
    const view = within(await screen.findByRole("dialog", { name: lake.alt }));
    expect(view.getByRole("img").getAttribute("src")).toBe("/original.jpg");
    await waitFor(() =>
      expect(document.activeElement).toBe(view.getByRole("button", { name: "Close" })),
    );
    const zoomIn = view.getByRole("button", { name: "Zoom in" });
    await user.click(zoomIn);
    expect(view.getByText("150%")).toBeTruthy();
    await user.keyboard("++++++");
    expect(view.getByText("400%")).toBeTruthy();
    expect(zoomIn.getAttribute("aria-disabled")).toBe("true");
    expect(document.activeElement).toBe(zoomIn);
    await user.keyboard("-");
    expect(view.getByText("350%")).toBeTruthy();
    await user.keyboard("0");
    expect(view.getByText("100%")).toBeTruthy();
    await user.keyboard("{Escape}");
    await waitFor(() => expect(document.activeElement).toBe(trigger));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("toggles zoom on tap and closes the preview on a backdrop click", async () => {
    const user = userEvent.setup();
    render(<ChatImage {...lake} />);
    await user.click(screen.getByRole("button"));
    const view = within(await screen.findByRole("dialog"));
    const picture = view.getByRole("img");
    expect(view.queryByRole("button", { name: "Next image" })).toBeNull();
    await user.click(picture);
    expect(view.getByText("200%")).toBeTruthy();
    await user.click(picture);
    expect(view.getByText("100%")).toBeTruthy();
    await user.click(picture.parentElement!);
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("cycles between pictures, resetting zoom and respecting localized controls", async () => {
    const user = userEvent.setup();
    render(
      <ChatImageGroup
        images={[lake, { src: "/pier.jpg", alt: "Pier" }]}
        labels={{ previous: "上一张", next: "下一张", close: "关闭" }}
      />,
    );
    await user.click(screen.getByRole("button", { name: /Pier/ }));
    const view = within(await screen.findByRole("dialog"));
    expect(view.getByRole("img").getAttribute("src")).toBe("/pier.jpg");
    await user.click(view.getByRole("img"));
    expect(view.getByText("200%")).toBeTruthy();
    await user.keyboard("{ArrowLeft}");
    expect(view.getByText("100%")).toBeTruthy();
    expect(view.getByRole("img").getAttribute("src")).toBe("/lake.jpg");
    await user.click(view.getByRole("button", { name: "上一张" }));
    expect(view.getByRole("img").getAttribute("src")).toBe("/pier.jpg");
    await user.click(view.getByRole("button", { name: "下一张" }));
    expect(view.getByRole("img").getAttribute("src")).toBe("/lake.jpg");
    await user.click(view.getByRole("button", { name: "关闭" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("does not load unsafe sources, including when navigating through a gallery", async () => {
    const user = userEvent.setup();
    const invalid = { src: "javascript:alert(1)", alt: "Unsafe" };
    const { container } = render(<ChatImageGroup images={[lake, invalid]} />);
    expect(container.querySelectorAll("img")).toHaveLength(1);
    await user.click(screen.getByRole("button"));
    await screen.findByRole("dialog");
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("alert").textContent).toBe("Image unavailable");
    expect(document.querySelector('img[src^="javascript:"]')).toBeNull();
  });

  it("replaces a broken thumbnail and recovers when the source changes", () => {
    const { rerender } = render(<ChatImage {...lake} />);
    fireEvent.error(screen.getByRole("img"));
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByRole("img", { name: /Image unavailable/ })).toBeTruthy();
    rerender(<ChatImage {...lake} src="blob:replacement" />);
    expect(screen.getByRole("button")).toBeTruthy();
  });

  it("brings each generated thumbnail into focus as it loads", () => {
    render(<ChatImageGroup reveal images={[lake, { src: "/pier.jpg", alt: "Pier" }]} />);
    const [first, second] = screen.getAllByRole("img");
    fireEvent.load(second);
    expect(first.dataset.sbDeveloping).toBe("loading");
    expect(second.dataset.sbDeveloping).toBe("ready");
    fireEvent.error(first);
    expect(screen.getByRole("img", { name: /Image unavailable/ })).toBeTruthy();
    expect(second.dataset.sbDeveloping).toBe("ready");
  });
});

describe("ChatImageGeneration", () => {
  it("preserves the frame and only reveals new results on load", () => {
    const result = <ChatImageGeneration {...lake} status="ready" />;
    const { container, rerender } = render(result);
    const frame = container.firstElementChild as HTMLElement;
    expect(screen.getByRole("img").dataset.sbDeveloping).toBeUndefined();
    rerender(<ChatImageGeneration {...lake} status="generating" />);
    expect(frame.style.aspectRatio).toBe("960 / 540");
    expect(screen.queryByRole("img")).toBeNull();
    rerender(result);
    expect(container.firstElementChild).toBe(frame);
    const picture = screen.getByRole("img");
    expect(picture.dataset.sbDeveloping).toBe("loading");
    fireEvent.load(picture);
    expect(picture.dataset.sbDeveloping).toBe("ready");
  });

  it("keeps the result private until ready and offers retry only after failure", async () => {
    const user = userEvent.setup();
    const retry = vi.fn();
    const image = (status: "generating" | "error" | "ready") => (
      <ChatImageGeneration
        {...lake}
        status={status}
        onRetry={retry}
        error="Try another size"
        labels={{ generating: "绘制中", retry: "重试" }}
      />
    );
    const { container, rerender } = render(image("generating"));
    expect(screen.getByRole("status").textContent).toBe("绘制中");
    expect(container.innerHTML).not.toContain(lake.src);
    expect(screen.queryByRole("button")).toBeNull();
    rerender(image("error"));
    expect(screen.getByRole("alert").textContent).toBe("Try another size");
    expect(container.innerHTML).not.toContain(lake.src);
    await user.click(screen.getByRole("button", { name: "重试" }));
    expect(retry).toHaveBeenCalledOnce();
    rerender(image("ready"));
    expect(screen.getByRole("img", { name: lake.alt }).getAttribute("src")).toBe(
      lake.src,
    );
    expect(screen.queryByRole("alert")).toBeNull();
  });
});
