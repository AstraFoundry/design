import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { stablePrefix } from "../src/ui/chat-stream.js";
import { ChatMarkdown } from "../src/ui/chat-markdown.js";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("ChatMarkdown", () => {
  it("renders headings, nesting, task lists and inline formatting as semantic content", () => {
    const { container } = render(
      <ChatMarkdown>
        {
          "## Day 1\n\n> Try **film** with `ISO 400`\n\n3. Pack\n   - [x] Camera\n   - [ ] ~~Flash~~"
        }
      </ChatMarkdown>,
    );
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Day 1");
    expect(container.querySelector("blockquote strong")?.textContent).toBe("film");
    expect(container.querySelector("blockquote code")?.textContent).toBe("ISO 400");
    expect(container.querySelector("pre")).toBeNull();
    expect(container.querySelector("ol[start='3'] ul del")?.textContent).toBe("Flash");
    const tasks = screen.getAllByRole("checkbox");
    expect(screen.getByRole("checkbox", { name: "Camera" })).toBe(tasks[0]);
    expect(tasks.map((task) => task.getAttribute("aria-checked"))).toEqual([
      "true",
      "false",
    ]);
    expect(tasks.every((task) => task.hasAttribute("data-disabled"))).toBe(true);
  });

  it("preserves table alignment and copies only the original table, including escaped pipes", async () => {
    const user = userEvent.setup();
    const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
    const table = "| Lens | mm |\r\n| :---: | ---: |\r\n| A \\| B | 35 |";
    render(
      <ChatMarkdown tableCopyLabels={{ copy: "复制表格", copied: "已复制" }}>
        {"拍摄 📷\r\n\r\n" + table + "\r\n\r\nEnd"}
      </ChatMarkdown>,
    );
    expect(screen.getByRole("columnheader", { name: "Lens" }).style.textAlign).toBe(
      "center",
    );
    expect(screen.getByRole("cell", { name: "35" }).style.textAlign).toBe("right");
    expect(
      screen.getByRole("table").closest(".overflow-x-auto")?.getAttribute("tabindex"),
    ).toBe("0");
    await user.click(screen.getByRole("button", { name: "复制表格" }));
    expect(write).toHaveBeenCalledWith(table);
    expect(screen.getByRole("status").textContent).toBe("已复制");
  });

  it("isolates external links and keeps local navigation and GFM autolinks", () => {
    render(
      <ChatMarkdown>
        {"https://example.org/path [local](/guide) [next](#two) mail@example.org"}
      </ChatMarkdown>,
    );
    const external = screen.getByRole("link", { name: "https://example.org/path" });
    expect(external.getAttribute("rel")).toBe("noopener noreferrer");
    expect(external.getAttribute("target")).toBe("_blank");
    expect(screen.getByRole("link", { name: "local" }).hasAttribute("target")).toBe(
      false,
    );
    expect(screen.getByRole("link", { name: "next" }).getAttribute("href")).toBe("#two");
    expect(
      screen.getByRole("link", { name: "mail@example.org" }).getAttribute("href"),
    ).toBe("mailto:mail@example.org");
  });

  it("keeps unsafe destinations as text, suppresses raw HTML and preserves literal code", () => {
    const { container } = render(
      <ChatMarkdown>
        {
          '[script](javascript:alert%281%29) [external](//example.org) [file](file:///tmp/a) ![blocked](data:image/svg+xml,1)\n\n<img src="/pixel" onerror="alert(1)">\n\n<script>bad()</script>\n\n`<b>Text</b>`'
        }
      </ChatMarkdown>,
    );
    expect(container.querySelector("a, img, script, b, [onerror]")).toBeNull();
    expect(container.textContent).toContain("script external file blocked");
    expect(container.querySelector("code")?.textContent).toBe("<b>Text</b>");
  });

  it("uses localized image previews without nesting a button in a linked image", () => {
    render(
      <ChatMarkdown imageLabels={{ preview: "查看" }}>
        {'![河岸](/river.jpg "日出") [![路线](/map.jpg)](/map)'}
      </ChatMarkdown>,
    );
    expect(screen.getByRole("button", { name: "查看 · 河岸" }).title).toBe("日出");
    const link = screen.getByRole("link", { name: "路线" });
    expect(link.querySelector("img")?.getAttribute("src")).toBe("/map.jpg");
    expect(link.querySelector("button")).toBeNull();
  });

  it("keeps each reply's footnote and return links within that reply", () => {
    const content = "Trip[^1]\n\n[^1]: Check the weather";
    const { container } = render(
      <>
        <ChatMarkdown>{content}</ChatMarkdown>
        <ChatMarkdown footnoteLabel="脚注" footnoteBackLabel="返回">
          {content}
        </ChatMarkdown>
      </>,
    );
    for (const reply of container.children) {
      const links = reply.querySelectorAll("a");
      expect(links).toHaveLength(2);
      for (const link of links) {
        expect(reply.contains(document.getElementById(link.hash.slice(1)))).toBe(true);
      }
      expect(
        reply.contains(
          document.getElementById(links[0].getAttribute("aria-describedby")!),
        ),
      ).toBe(true);
    }
    expect(screen.getByRole("link", { name: "返回" })).toBeTruthy();
  });

  it("reveals graphemes together, preserving inline code positions and a bounded tail", () => {
    const prefix = "风".repeat(250);
    const source = prefix + "👩🏽‍💻 `css`";
    const { container } = render(<ChatMarkdown streaming>{source}</ChatMarkdown>);
    const spans = container.querySelectorAll("[data-chat-char]");
    expect(spans.length).toBeLessThan(115);
    expect([...spans].find((span) => span.textContent === "👩🏽‍💻")).toBeDefined();
    expect(
      container.querySelector("code [data-chat-char]")?.getAttribute("data-chat-char"),
    ).toBe(String(source.indexOf("css")));
    expect(container.textContent).toBe(prefix + "👩🏽‍💻 css");
  });

  it("does not momentarily show a table header as raw pipes or flash a CJK opening marker", () => {
    const lead = "用这个字号。\n\n";
    const table = "| 宽度 | 字号 |\n| --- | ---: |\n";
    const source = lead + table + "| 360 | 24 |";
    for (let i = 1; i < table.length; i++) {
      expect(stablePrefix(source.slice(0, lead.length + i), source)).toBe(lead);
    }
    expect(stablePrefix(lead + table, source)).toBe(lead + table);
    expect(stablePrefix("我选**", "我选**海浪**")).toBe("我选");
    expect(stablePrefix("我选**海浪**", "我选**海浪**")).toBe("我选**海浪**");
  });

  it("finishes highlighting a closed fence before the rest of the message", () => {
    const { container } = render(
      <ChatMarkdown streaming>{"```js\nconst a = 1;\n```\n\nMore"}</ChatMarkdown>,
    );
    expect(container.querySelector("pre")?.getAttribute("aria-busy")).toBe("false");
    expect(container.firstElementChild?.getAttribute("aria-busy")).toBe("true");
  });

  it("keeps the same code block while an unfinished fence streams and closes", () => {
    const code = "  let x = 1;  ";
    const { container, rerender } = render(
      <ChatMarkdown streaming codeLabels={{ copy: "复制代码" }}>
        {"```js\n" + code}
      </ChatMarkdown>,
    );
    const block = container.querySelector("pre");
    expect(block?.textContent).toBe(code);
    expect(container.firstElementChild?.getAttribute("aria-busy")).toBe("true");
    rerender(
      <ChatMarkdown streaming={false} codeLabels={{ copy: "复制代码" }}>
        {"```js\n" + code + "\nx++;\n```"}
      </ChatMarkdown>,
    );
    expect(container.firstElementChild?.getAttribute("aria-busy")).toBe("false");
    expect(container.querySelector("pre")).toBe(block);
    expect(block?.textContent).toBe(code + "\nx++;");
    expect(screen.getByRole("button", { name: "复制代码" })).toBeTruthy();
  });
});
