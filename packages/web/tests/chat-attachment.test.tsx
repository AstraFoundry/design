import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { ChatAttachment } from "../src/ui/chat-attachment.js";

afterEach(cleanup);

it("shows a local file without offering unavailable actions", () => {
  render(<ChatAttachment name="notes.md" meta="128 KB" />);
  expect(screen.getByText("notes.md")).toBeTruthy();
  expect(screen.getByText("128 KB")).toBeTruthy();
  expect(screen.queryByRole("link")).toBeNull();
  expect(screen.queryByRole("button")).toBeNull();
});

it("keeps Remove reachable separately from the file link", async () => {
  const user = userEvent.setup();
  const remove = vi.fn();
  render(
    <ChatAttachment
      name="路线.pdf"
      href="/map.pdf"
      onRemove={remove}
      removeLabel="移除路线"
    />,
  );
  const link = screen.getByRole("link", { name: "路线.pdf" });
  const button = screen.getByRole("button", { name: "移除路线" });
  expect(link.getAttribute("href")).toBe("/map.pdf");
  expect(link.contains(button)).toBe(false);
  await user.tab();
  expect(document.activeElement).toBe(link);
  await user.tab();
  expect(document.activeElement).toBe(button);
  await user.keyboard("{Enter}");
  expect(remove).toHaveBeenCalledOnce();
});

it("shows the local file type and size unless a status is supplied", () => {
  const file = new File([new Uint8Array(1536)], "shot.list.PDF");
  const { rerender } = render(<ChatAttachment file={file} />);
  expect(screen.getByText(file.name)).toBeTruthy();
  expect(screen.getByText("PDF · 1.5 KB")).toBeTruthy();
  rerender(<ChatAttachment file={file} meta="Uploading" />);
  expect(screen.getByText("Uploading")).toBeTruthy();
  expect(screen.queryByText("PDF · 1.5 KB")).toBeNull();
  rerender(<ChatAttachment file={new File([], "README")} />);
  expect(screen.getByText("0 B")).toBeTruthy();
});

it("releases preview URLs when the image changes or is removed", () => {
  const create = vi.fn((file: File) => "blob:" + file.name);
  const revoke = vi.fn();
  vi.stubGlobal(
    "URL",
    Object.assign(class extends URL {}, {
      createObjectURL: create,
      revokeObjectURL: revoke,
    }),
  );
  try {
    const image = new File(["photo"], "lake.png", { type: "image/png" });
    const next = new File(["photo"], "pier.jpg", { type: "image/jpeg" });
    const { container, rerender, unmount } = render(<ChatAttachment file={image} />);
    expect(container.querySelector("img")?.getAttribute("src")).toBe("blob:lake.png");
    rerender(<ChatAttachment file={next} />);
    expect(revoke).toHaveBeenCalledWith("blob:lake.png");
    expect(container.querySelector("img")?.getAttribute("src")).toBe("blob:pier.jpg");
    rerender(<ChatAttachment file={next} thumbnail={<span>Custom</span>} />);
    expect(revoke).toHaveBeenCalledWith("blob:pier.jpg");
    expect(screen.getByText("Custom")).toBeTruthy();
    expect(create).toHaveBeenCalledTimes(2);
    unmount();
  } finally {
    vi.unstubAllGlobals();
  }
});

it("opens a local image without removing the attachment", async () => {
  const user = userEvent.setup();
  const remove = vi.fn();
  const revoke = vi.fn();
  vi.stubGlobal(
    "URL",
    Object.assign(class extends URL {}, {
      createObjectURL: () => "blob:lake",
      revokeObjectURL: revoke,
    }),
  );
  try {
    const file = new File(["photo"], "lake.png", { type: "image/png" });
    const { unmount } = render(
      <ChatAttachment
        file={file}
        imageLabels={{ preview: "查看" }}
        onRemove={remove}
        removeLabel="移除"
      />,
    );
    await user.click(screen.getByRole("button", { name: /查看.*lake.png/ }));
    const dialog = await screen.findByRole("dialog", { name: file.name });
    expect(dialog.querySelector("img")?.getAttribute("src")).toBe("blob:lake");
    expect(remove).not.toHaveBeenCalled();
    expect(revoke).not.toHaveBeenCalled();
    unmount();
    expect(revoke).toHaveBeenCalledWith("blob:lake");
  } finally {
    vi.unstubAllGlobals();
  }
});
