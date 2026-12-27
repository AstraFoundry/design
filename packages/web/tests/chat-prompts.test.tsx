import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { ChatSuggestions, ChatUsage } from "../src/ui/chat-prompts.js";

afterEach(cleanup);

it("lets a reader select a follow-up by keyboard and removes empty lists", async () => {
  const user = userEvent.setup();
  const props = { label: "Next", onSelect: vi.fn(), suggestions: ["Why?", "Show me"] };
  const { rerender } = render(<ChatSuggestions {...props} />);
  await user.tab();
  await user.keyboard("{Enter}");
  expect(props.onSelect).toHaveBeenCalledWith("Why?");
  rerender(<ChatSuggestions {...props} disabled />);
  await user.click(screen.getByText("Show me"));
  expect(props.onSelect).toHaveBeenCalledTimes(1);
  rerender(<ChatSuggestions {...props} suggestions={[]} />);
  expect(screen.queryByRole("list")).toBeNull();
});

it("reports the actual count over budget while keeping the meter in range", () => {
  const { rerender } = render(<ChatUsage label="Tokens" value={12} max={10} />);
  const meter = screen.getByRole("meter", { name: "Tokens" });
  expect(meter.getAttribute("aria-valuenow")).toBe("10");
  expect(meter.getAttribute("aria-valuetext")).toBe("12 / 10");
  rerender(<ChatUsage label="Tokens" value={12} max={0} />);
  expect(screen.queryByRole("meter")).toBeNull();
});
