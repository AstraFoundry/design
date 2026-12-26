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
