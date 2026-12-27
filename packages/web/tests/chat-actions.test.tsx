import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ChatActions, ChatBranch, ChatMessageEditor } from "../src/ui/chat-actions.js";
import { MenuItem } from "../src/ui/menu.js";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

const button = (name: string) => screen.getByRole<HTMLButtonElement>("button", { name });

describe("ChatActions", () => {
  const copy = {
    text: "One\n  Two",
    label: "复制",
    copiedLabel: "已复制",
    errorLabel: "无法复制",
  };

  it("copies the exact reply and clears the temporary feedback", async () => {
    userEvent.setup();
    const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
    vi.useFakeTimers();
    render(<ChatActions copy={copy} />);
    await act(async () => button("复制").click());
    expect(write).toHaveBeenCalledWith(copy.text);
    expect(screen.getByRole("status").textContent).toBe("已复制");
    act(() => vi.advanceTimersByTime(2100));
    expect(screen.getByRole("status").textContent).toBe("");
    expect(button("复制")).toBeTruthy();
  });

  it("reports a denied clipboard and keeps feedback specific to the current reply", async () => {
    userEvent.setup();
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("Denied"));
    const { rerender } = render(<ChatActions copy={copy} />);
    await act(async () => button("复制").click());
    expect(screen.getByRole("status").textContent).toBe("无法复制");
    rerender(<ChatActions copy={{ ...copy, text: "Another reply" }} />);
    expect(screen.getByRole("status").textContent).toBe("");
  });

  it("keeps custom actions inline and deletion inside the keyboard menu", async () => {
    const user = userEvent.setup();
    const edit = vi.fn();
    const retry = vi.fn();
    const remove = vi.fn();
    render(
      <ChatActions
        edit={{ label: "Edit", onClick: edit }}
        retry={{ label: "Retry", onClick: retry }}
        more={{
          label: "More",
          items: <MenuItem>Pin</MenuItem>,
          remove: { label: "Delete", onClick: remove },
        }}
      >
        <button>Share</button>
      </ChatActions>,
    );
    expect(
      button("Share").closest("[data-material]")?.getAttribute("data-material"),
    ).toBe("flat");
    expect(screen.queryByText("Delete")).toBeNull();
    fireEvent.click(button("Edit"));
    fireEvent.click(button("Retry"));
    expect(edit).toHaveBeenCalledOnce();
    expect(retry).toHaveBeenCalledOnce();
    button("More").focus();
    await user.keyboard("{Enter}");
    expect(await screen.findByRole("menuitem", { name: "Pin" })).toBeTruthy();
    await user.keyboard("{ArrowDown}{Enter}");
    expect(remove).toHaveBeenCalledOnce();
  });
});

describe("ChatMessageEditor", () => {
  const props = {
    label: "Edit",
    defaultValue: "Draft",
    saveLabel: "Save",
    cancelLabel: "Cancel",
  };

  it("keeps a local draft and supports both save shortcuts without intercepting plain Enter", async () => {
    const user = userEvent.setup();
    const save = vi.fn();
    render(<ChatMessageEditor {...props} onSave={save} onCancel={vi.fn()} />);
    const draft = screen.getByRole("textbox", { name: "Edit" });
    expect(document.activeElement).toBe(draft);
    expect(draft.classList.contains("material-field")).toBe(true);
    await user.clear(draft);
    await user.type(draft, "  {Enter}");
    expect(button("Save").disabled).toBe(true);
    await user.keyboard("Notes{Control>}{Enter}{/Control}");
    expect(save).toHaveBeenCalledOnce();
    expect(save).toHaveBeenCalledWith("  \nNotes");
    await user.keyboard("{Meta>}{Enter}{/Meta}");
    expect(save).toHaveBeenCalledTimes(2);
  });

  it("leaves composition alone and handles Escape without closing the parent", () => {
    const save = vi.fn();
    const cancel = vi.fn();
    const parent = vi.fn();
    render(
      <div onKeyDown={parent}>
        <ChatMessageEditor {...props} onSave={save} onCancel={cancel} />
      </div>,
    );
    const draft = screen.getByRole("textbox");
    fireEvent.keyDown(draft, { key: "Enter", ctrlKey: true, isComposing: true });
    fireEvent.keyDown(draft, { key: "Escape", keyCode: 229 });
    expect(save).not.toHaveBeenCalled();
    expect(cancel).not.toHaveBeenCalled();
    parent.mockClear();
    fireEvent.keyDown(draft, { key: "Escape" });
    expect(cancel).toHaveBeenCalledOnce();
    expect(parent).not.toHaveBeenCalled();
  });

  it("saves by button and blocks both controls and shortcuts while pending", () => {
    const save = vi.fn();
    const cancel = vi.fn();
    const editor = (loading: boolean) => (
      <ChatMessageEditor {...props} loading={loading} onSave={save} onCancel={cancel} />
    );
    const { rerender } = render(editor(false));
    fireEvent.click(button("Save"));
    expect(save).toHaveBeenCalledWith("Draft");
    rerender(editor(true));
    fireEvent.click(button("Save"));
    fireEvent.click(button("Cancel"));
    fireEvent.keyDown(screen.getByRole("textbox"), { key: "Enter", ctrlKey: true });
    fireEvent.keyDown(screen.getByRole("textbox"), { key: "Escape" });
    expect(save).toHaveBeenCalledOnce();
    expect(cancel).not.toHaveBeenCalled();
  });
});

describe("ChatBranch", () => {
  it("uses zero-based indexes, preserves keyboard focus at the ends and hides a single reply", async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    const branch = (index: number, count = 2) => (
      <ChatBranch
        index={index}
        count={count}
        previousLabel="Previous"
        nextLabel="Next"
        onIndexChange={change}
      />
    );
    const { rerender } = render(branch(0));
    expect(screen.getByText("1 / 2")).toBeTruthy();
    fireEvent.click(button("Previous"));
    expect(change).not.toHaveBeenCalled();
    button("Next").focus();
    await user.keyboard("{Enter}");
    expect(change).toHaveBeenCalledWith(1);
    rerender(branch(1));
    expect(screen.getByText("2 / 2")).toBeTruthy();
    expect(document.activeElement).toBe(button("Next"));
    await user.keyboard("{Enter}");
    expect(change).toHaveBeenCalledOnce();
    fireEvent.click(button("Previous"));
    expect(change).toHaveBeenLastCalledWith(0);
    rerender(branch(0, 1));
    expect(screen.queryByRole("button")).toBeNull();
  });
});
