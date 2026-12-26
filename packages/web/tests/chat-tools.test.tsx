import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { ChatModelPicker, ChatToolPicker } from "../src/ui/chat-tools.js";

afterEach(cleanup);

it("selects a model by keyboard and returns focus to the current model", async () => {
  const user = userEvent.setup();
  function Picker() {
    const [model, setModel] = useState<"fast" | "deep">("fast");
    return (
      <ChatModelPicker
        label="Model"
        options={[
          { value: "fast", label: "Quick" },
          { value: "deep", label: "Reasoning", description: "For longer tasks" },
        ]}
        value={model}
        onValueChange={setModel}
      />
    );
  }
  render(<Picker />);
  await user.tab();
  await user.keyboard("{Enter}");
  const quick = await screen.findByRole("menuitemradio", { name: "Quick" });
  expect(quick.getAttribute("aria-checked")).toBe("true");
  await user.keyboard("{ArrowDown}{Enter}");
  await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: "Model Reasoning" }),
  );
});

it("keeps multiple tool switches open, reports the count and preserves disabled choices", async () => {
  const user = userEvent.setup();
  function Picker() {
    const [tools, setTools] = useState<string[]>(["files"]);
    return (
      <ChatToolPicker
        label="Tools"
        options={[
          { value: "files", label: "Files" },
          { value: "search", label: "Search" },
          { value: "code", label: "Code", disabled: true },
        ]}
        value={tools}
        onValueChange={setTools}
      />
    );
  }
  render(<Picker />);
  const trigger = screen.getByRole("button", { name: "Tools 1" });
  await user.click(trigger);
  const search = await screen.findByRole("switch", { name: "Search" });
  await user.click(search);
  expect(search.getAttribute("aria-checked")).toBe("true");
  expect(trigger.textContent).toContain("2");
  await user.click(screen.getByText("Files"));
  expect(screen.getByRole("switch", { name: "Files" }).getAttribute("aria-checked")).toBe(
    "false",
  );
  expect(screen.getByRole("switch", { name: "Code" }).hasAttribute("data-disabled")).toBe(
    true,
  );
  await user.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(document.activeElement).toBe(trigger);
  await user.click(trigger);
  expect(
    (await screen.findByRole("switch", { name: "Search" })).getAttribute("aria-checked"),
  ).toBe("true");
});

it("disables triggers without any options", () => {
  render(
    <>
      <ChatModelPicker label="Model" options={[]} value="" onValueChange={vi.fn()} />
      <ChatToolPicker label="Tools" options={[]} value={[]} onValueChange={vi.fn()} />
    </>,
  );
  expect(
    screen.getAllByRole("button").every((button) => button.matches(":disabled")),
  ).toBe(true);
});
