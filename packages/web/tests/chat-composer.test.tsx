import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { createRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ChatComposer } from "../src/ui/chat-composer.js";
import { Panel } from "../src/ui/panel.js";

afterEach(cleanup);
afterEach(() => vi.unstubAllGlobals());

const labels = { label: "消息", sendLabel: "发送" };

describe("ChatComposer", () => {
  it("keeps indentation and new lines, sends once and clears an uncontrolled draft", async () => {
    const user = userEvent.setup();
    const onSend = vi.fn();
    const onValueChange = vi.fn();
    render(<ChatComposer {...labels} onSend={onSend} onValueChange={onValueChange} />);
    const input = screen.getByRole<HTMLTextAreaElement>("textbox", { name: "消息" });
    const send = screen.getByRole<HTMLButtonElement>("button", { name: "发送" });
    await user.type(input, "  {Enter}");
    expect(send.disabled).toBe(true);
    await user.keyboard("一{Shift>}{Enter}{/Shift}二{Enter}");
    expect(onSend).toHaveBeenCalledTimes(1);
    expect(onSend).toHaveBeenCalledWith("  一\n二");
    expect(input.value).toBe("");
    expect(onValueChange).toHaveBeenLastCalledWith("");
    expect(document.activeElement).toBe(input);
  });

  it("leaves Enter to the IME or a custom shortcut", () => {
    const onSend = vi.fn();
    const props = { ...labels, onSend, defaultValue: "你好" };
    const { rerender } = render(<ChatComposer {...props} />);
    const input = screen.getByRole("textbox");
    expect(fireEvent.keyDown(input, { key: "Enter", isComposing: true })).toBe(true);
    expect(fireEvent.keyDown(input, { key: "Enter", keyCode: 229 })).toBe(true);
    rerender(<ChatComposer {...props} onKeyDown={(event) => event.preventDefault()} />);
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onSend).not.toHaveBeenCalled();
  });

  it("keeps Enter for new lines on touchscreens unless explicitly enabled", async () => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query === "(pointer: coarse)",
    }));
    const user = userEvent.setup();
    const onSend = vi.fn();
    const { rerender } = render(<ChatComposer {...labels} onSend={onSend} />);
    await user.type(screen.getByRole("textbox"), "One{Enter}Two");
    expect(onSend).not.toHaveBeenCalled();
    rerender(<ChatComposer {...labels} onSend={onSend} submitOnEnter />);
    await user.keyboard("{Enter}");
    expect(onSend).toHaveBeenCalledWith("One\nTwo");
  });

  it("can send an attachment alone only when enabled", async () => {
    const user = userEvent.setup();
    const onSend = vi.fn();
    const props = { ...labels, onSend, context: <span>Notes.md</span> };
    const { rerender } = render(<ChatComposer {...props} />);
    await user.click(screen.getByRole("button"));
    expect(onSend).not.toHaveBeenCalled();
    rerender(<ChatComposer {...props} allowEmpty />);
    await user.click(screen.getByRole("button"));
    expect(onSend).toHaveBeenCalledWith("");
  });

  it("lets the owner clear a controlled draft and restores focus after a click", async () => {
    const user = userEvent.setup();
    const onSend = vi.fn();
    const onValueChange = vi.fn();
    const ref = createRef<HTMLTextAreaElement>();
    const props = { ...labels, onSend, onValueChange, submitOnEnter: false, ref };
    const { rerender } = render(<ChatComposer {...props} value="Notes" />);
    const input = screen.getByRole<HTMLTextAreaElement>("textbox");
    expect(ref.current).toBe(input);
    await user.type(input, "{Enter}");
    expect(onValueChange).toHaveBeenCalledWith("Notes\n");
    expect(onSend).not.toHaveBeenCalled();
    await user.click(screen.getByRole("button"));
    expect(onSend).toHaveBeenCalledWith("Notes");
    expect(document.activeElement).toBe(input);
    expect(input.value).toBe("Notes");
    rerender(<ChatComposer {...props} value="" />);
    expect(input.value).toBe("");
  });

  it("lets the next draft survive stopping a response", async () => {
    const user = userEvent.setup();
    const onStop = vi.fn();
    const onSend = vi.fn();
    const props = { ...labels, onSend, onStop, stopLabel: "停止" };
    const { rerender } = render(<ChatComposer {...props} loading />);
    const input = screen.getByRole<HTMLTextAreaElement>("textbox");
    await user.type(input, "继续{Enter}");
    expect(onSend).not.toHaveBeenCalled();
    expect(onStop).not.toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: "停止" }));
    expect(onStop).toHaveBeenCalledTimes(1);
    rerender(<ChatComposer {...props} />);
    expect(input.value).toBe("继续");
    await user.click(screen.getByRole("button", { name: "发送" }));
    expect(onSend).toHaveBeenCalledWith("继续");
  });

  it("shows a busy send button when there is no labelled stop action", () => {
    const props = { ...labels, defaultValue: "Draft", loading: true, onSend: vi.fn() };
    const { rerender } = render(<ChatComposer {...props} onStop={vi.fn()} />);
    expect(screen.getByRole("button", { name: "发送" }).matches(":disabled")).toBe(true);
    rerender(<ChatComposer {...props} stopLabel="停止" />);
    expect(screen.getByRole("button", { name: "发送" }).getAttribute("aria-busy")).toBe(
      "true",
    );
  });

  it("inherits the layer and disables the whole composer including custom tools", () => {
    render(
      <Panel>
        <ChatComposer
          {...labels}
          context={<span>Notes.md</span>}
          actions={<button type="button">Attach</button>}
          disabled
          defaultValue="Draft"
          onSend={vi.fn()}
        />
      </Panel>,
    );
    const group = screen.getByRole("group");
    expect(group.className).toContain("material-field");
    expect(group.closest("[data-material]")?.getAttribute("data-material")).toBe(
      "raised",
    );
    expect(group.contains(screen.getByText("Notes.md"))).toBe(true);
    expect(screen.getByRole("textbox").matches(":disabled")).toBe(true);
    expect(
      screen.getAllByRole("button").every((button) => button.matches(":disabled")),
    ).toBe(true);
  });
});
