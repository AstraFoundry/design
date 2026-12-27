import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ChatCodeBlock } from "../src/ui/chat-code-block.js";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("ChatCodeBlock", () => {
  it("highlights complete lines in both schemes and always shows the unfinished tail", async () => {
    const line = "body {\r\n\r\n\tcolor: red;\r\n";
    const props = { language: "CSS", filename: "main.css" };
    const { rerender } = render(
      <ChatCodeBlock {...props} streaming>
        {line + "  dis"}
      </ChatCodeBlock>,
    );
    const block = screen.getByRole("figure", { name: "main.css" });
    const code = block.querySelector("code")!;
    expect(code.textContent).toBe(line + "  dis");
    expect(block.querySelector("pre")?.getAttribute("aria-busy")).toBe("true");
    await waitFor(
      () => expect(code.querySelector("span")?.style.color).toMatch(/^light-dark\(/),
      { timeout: 4000 },
    );
    expect(code.textContent).toBe(line + "  dis");
    const complete = line + "  display: grid;\r\n}";
    rerender(<ChatCodeBlock {...props}>{complete}</ChatCodeBlock>);
    expect(code.textContent).toBe(complete);
    expect(block.querySelector("pre")?.getAttribute("aria-busy")).toBe("false");
    await waitFor(() => expect(code.lastElementChild?.textContent).toContain("}"));
  });

  it("keeps unfamiliar fences as text, including markup and object property names", () => {
    const source = '<button name="unsafe">Click</button>\n';
    const { rerender } = render(
      <ChatCodeBlock language="__proto__">{source}</ChatCodeBlock>,
    );
    const code = screen.getByRole("figure").querySelector("code")!;
    expect(code.textContent).toBe(source);
    expect(code.childElementCount).toBe(0);
    rerender(<ChatCodeBlock labels={{ language: "代码" }}>{source}</ChatCodeBlock>);
    expect(screen.getByRole("figure", { name: "代码" })).toBeTruthy();
  });

  it("keeps the wrap choice as code grows and copies the exact latest source", async () => {
    const user = userEvent.setup();
    const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
    const source = "  你好\n\n  second line\t";
    const { rerender } = render(<ChatCodeBlock streaming>Draft</ChatCodeBlock>);
    const wrap = screen.getByRole("button", { name: "Wrap lines" });
    fireEvent.click(wrap);
    rerender(<ChatCodeBlock>{source}</ChatCodeBlock>);
    expect(screen.getByRole("button", { name: "Unwrap lines" })).toBe(wrap);
    expect(wrap.getAttribute("aria-pressed")).toBe("true");
    const pre = screen.getByRole("figure").querySelector("pre")!;
    expect(pre.classList.contains("whitespace-pre-wrap")).toBe(true);
    expect(pre.tabIndex).toBe(-1);
    await user.click(screen.getByRole("button", { name: "Copy code" }));
    expect(write).toHaveBeenCalledWith(source);
    expect(screen.getByRole("status").textContent).toBe("Copied");
    fireEvent.click(wrap);
    expect(pre.classList.contains("whitespace-pre")).toBe(true);
    expect(pre.tabIndex).toBe(0);
    expect(pre.textContent).toBe(source);
  });

  it("announces copy failures in the caller's language", async () => {
    const user = userEvent.setup();
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("Denied"));
    render(
      <ChatCodeBlock
        defaultWrap
        labels={{ copy: "复制", copyError: "复制失败", unwrap: "取消换行" }}
      >
        notes
      </ChatCodeBlock>,
    );
    expect(screen.getByRole("button", { name: "取消换行" })).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "复制" }));
    expect(screen.getByRole("status").textContent).toBe("复制失败");
  });
});
