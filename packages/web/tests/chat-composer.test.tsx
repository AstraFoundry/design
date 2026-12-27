import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { createRef, useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ChatComposer } from "../src/ui/chat-composer.js";
import { MenuItem } from "../src/ui/menu.js";

afterEach(cleanup);
afterEach(() => vi.unstubAllGlobals());

const labels = { label: "消息", sendLabel: "发送" };

describe("ChatComposer", () => {
  it("expands the same editor, keeping the selection and allowing long-form entry", async () => {
    const user = userEvent.setup();
    const onSend = vi.fn();
    render(
      <ChatComposer
        {...labels}
        defaultValue="AB"
        expandLabel="Expand"
        collapseLabel="Collapse"
        onSend={onSend}
      />,
    );
    const input = screen.getByRole<HTMLTextAreaElement>("textbox");
    input.setSelectionRange(1, 1);
    const expand = screen.getByRole("button", { name: "Expand" });
    await user.click(expand);
    expect(expand.getAttribute("aria-expanded")).toBe("true");
    expect(expand.getAttribute("aria-controls")).toBe(input.id);
    expect(document.activeElement).toBe(input);
    await user.keyboard("{Enter}");
    expect(input.value).toBe("A\nB");
    expect(onSend).not.toHaveBeenCalled();
    fireEvent.keyDown(input, { key: "Escape", isComposing: true });
    expect(screen.getByRole("button", { name: "Collapse" })).toBe(expand);
    await user.keyboard("{Escape}");
    expect(expand.getAttribute("aria-expanded")).toBe("false");
    expect(input.value).toBe("A\nB");
    await user.click(expand);
    await user.keyboard("{Control>}{Enter}{/Control}");
    expect(onSend).toHaveBeenCalledWith("A\nB");
  });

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

  it("uses a raised field and disables the whole composer including custom tools", () => {
    render(
      <ChatComposer
        {...labels}
        context={<span>Notes.md</span>}
        actions={<button type="button">Attach</button>}
        disabled
        defaultValue="Draft"
        onSend={vi.fn()}
      />,
    );
    const group = screen.getByRole("group");
    expect(group.className).toContain("material-field");
    expect(group.dataset.material).toBe("raised");
    expect(group.contains(screen.getByText("Notes.md"))).toBe(true);
    expect(screen.getByRole("textbox").matches(":disabled")).toBe(true);
    expect(
      screen.getAllByRole("button").every((button) => button.matches(":disabled")),
    ).toBe(true);
  });
});

describe("ChatComposer attachments", () => {
  const menuLabel = "添加";
  const addLabel = "上传文件";
  const removeLabel = (file: File) => `移除 ${file.name}`;
  const first = new File(["one"], "notes.md");
  const second = new File(["two"], "notes.md");

  it("opens the picker by keyboard, accepts same-name files and permits reselecting", async () => {
    const user = userEvent.setup();
    const onSend = vi.fn();
    let selected: File[] = [];
    function onFilesChange(files: File[]) {
      selected = files;
    }
    const composer = () => (
      <ChatComposer
        {...labels}
        onSend={onSend}
        attachments={{ menuLabel, addLabel, removeLabel, onFilesChange, files: selected }}
      />
    );
    const { container, rerender } = render(composer());
    const picker = container.querySelector<HTMLInputElement>('input[type="file"]')!;
    const opened = vi.spyOn(picker, "click");
    await user.tab();
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: menuLabel }));
    await user.keyboard("{Enter}");
    expect(await screen.findByRole("menuitem", { name: addLabel })).toBe(
      document.activeElement,
    );
    await user.keyboard("{Enter}");
    expect(opened).toHaveBeenCalledOnce();
    await user.upload(picker, [first, second]);
    expect(selected[0]).toBe(first);
    expect(selected[1]).toBe(second);
    expect(picker.value).toBe("");
    rerender(composer());
    const remove = screen.getAllByRole("button", { name: removeLabel(first) });
    expect(remove).toHaveLength(2);
    await user.click(remove[0]);
    expect(selected).toHaveLength(1);
    expect(selected[0]).toBe(second);
    expect(document.activeElement).toBe(screen.getByRole("textbox"));
    rerender(composer());
    await user.upload(picker, first);
    expect(selected[1]).toBe(first);
    rerender(composer());
    await user.type(screen.getByRole("textbox"), "{Enter}");
    expect(onSend).toHaveBeenCalledWith("");
  });

  it("limits the image picker and restores all file types for the upload action", async () => {
    const user = userEvent.setup();
    const custom = vi.fn();
    const { container } = render(
      <ChatComposer
        {...labels}
        onSend={vi.fn()}
        attachments={{
          menuLabel,
          addLabel,
          removeLabel,
          imageLabel: "添加图片",
          menuItems: <MenuItem onClick={custom}>从云盘选择</MenuItem>,
          onFilesChange: vi.fn(),
          files: [],
        }}
      />,
    );
    const picker = container.querySelector<HTMLInputElement>('input[type="file"]')!;
    const opened = vi.spyOn(picker, "click");
    const trigger = screen.getByRole("button", { name: menuLabel });
    await user.click(trigger);
    await user.click(await screen.findByRole("menuitem", { name: "添加图片" }));
    expect(picker.accept).toBe("image/*");
    await user.click(trigger);
    await user.click(await screen.findByRole("menuitem", { name: addLabel }));
    expect(picker.accept).toBe("");
    await user.click(trigger);
    await user.click(await screen.findByRole("menuitem", { name: "从云盘选择" }));
    expect(custom).toHaveBeenCalledOnce();
    expect(opened).toHaveBeenCalledTimes(2);
  });

  it("appends dropped and pasted files to the next draft while a reply is running", async () => {
    const user = userEvent.setup();
    const onStop = vi.fn();
    const onSend = vi.fn();
    function Composer({ loading }: { loading: boolean }) {
      const [files, setFiles] = useState<File[]>([]);
      return (
        <ChatComposer
          {...labels}
          attachments={{
            menuLabel,
            addLabel,
            removeLabel,
            files,
            onFilesChange: setFiles,
          }}
          loading={loading}
          stopLabel="停止"
          onStop={onStop}
          onSend={onSend}
        />
      );
    }
    const { rerender } = render(<Composer loading />);
    const input = screen.getByRole("textbox");
    const group = screen.getByRole("group");
    const dataTransfer = { types: ["Files"], files: [first] };
    expect(fireEvent.dragOver(group, { dataTransfer })).toBe(false);
    expect(group.hasAttribute("data-dragging")).toBe(true);
    expect(fireEvent.drop(group, { dataTransfer })).toBe(false);
    expect(group.hasAttribute("data-dragging")).toBe(false);
    expect(fireEvent.paste(input, { clipboardData: { files: [second] } })).toBe(false);
    await user.paste("对照两个文件");
    await user.click(screen.getByRole("button", { name: "停止" }));
    expect(onStop).toHaveBeenCalledOnce();
    expect(onSend).not.toHaveBeenCalled();
    rerender(<Composer loading={false} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    await user.click(screen.getByRole("button", { name: "发送" }));
    expect(onSend).toHaveBeenCalledWith("对照两个文件");
  });

  it("leaves text drops and paste events handled by the caller alone", () => {
    const onFilesChange = vi.fn();
    render(
      <ChatComposer
        {...labels}
        attachments={{ menuLabel, addLabel, removeLabel, onFilesChange, files: [] }}
        onPaste={(event) => event.preventDefault()}
        onSend={vi.fn()}
      />,
    );
    const input = screen.getByRole("textbox");
    expect(fireEvent.drop(input, { dataTransfer: { files: [] } })).toBe(true);
    fireEvent.paste(input, { clipboardData: { files: [first] } });
    expect(onFilesChange).not.toHaveBeenCalled();
  });

  it.each(["disabled", "readOnly"])("keeps files unchanged when %s", (mode) => {
    const onFilesChange = vi.fn();
    render(
      <ChatComposer
        {...labels}
        disabled={mode === "disabled"}
        readOnly={mode === "readOnly"}
        attachments={{ menuLabel, addLabel, removeLabel, onFilesChange, files: [first] }}
        onSend={vi.fn()}
      />,
    );
    expect(screen.getByRole("button", { name: menuLabel }).matches(":disabled")).toBe(
      true,
    );
    expect(screen.queryByRole("button", { name: removeLabel(first) })).toBeNull();
    fireEvent.drop(screen.getByRole("group"), { dataTransfer: { files: [second] } });
    fireEvent.paste(screen.getByRole("textbox"), { clipboardData: { files: [second] } });
    expect(onFilesChange).not.toHaveBeenCalled();
  });
});
