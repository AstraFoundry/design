import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ChatAttachment } from "../src/ui/chat-attachment.js";
import { ChatMessage } from "../src/ui/chat-message.js";
import { ChatThread } from "../src/ui/chat-thread.js";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("ChatMessage", () => {
  it("keeps the default bubbles and names both sides of the conversation", () => {
    render(
      <ChatThread label="Drafts" busy>
        <ChatMessage name="Me" kind="person" own animateIn={false}>
          {"First line\nSecond line"}
        </ChatMessage>
        <ChatMessage name="Pine" role="Editor" kind="agent" animateIn={false}>
          Done
        </ChatMessage>
      </ChatThread>,
    );
    const log = screen.getByRole("log", { name: "Drafts" });
    expect(log.getAttribute("aria-busy")).toBe("true");
    const [mine, reply] = within(log).getAllByRole("article");
    expect(mine.getAttribute("aria-label")).toBe("Me");
    expect(mine.querySelector("[data-variant=solid]")?.textContent).toBe(
      "First line\nSecond line",
    );
    expect(reply.getAttribute("aria-label")).toBe("Pine");
    expect(within(reply).getByText("Editor")).toBeTruthy();
    expect(reply.querySelector("[data-variant=soft]")?.textContent).toBe("Done");
  });

  it.each(["bubble", "plain"] as const)(
    "shows both portraits in a %s conversation without announcing names twice",
    (variant) => {
      // Base UI preloads each portrait before mounting the image.
      vi.stubGlobal(
        "Image",
        class {
          complete = true;
          naturalWidth = 384;
        },
      );
      render(
        <ChatThread label="Drafts">
          <ChatMessage
            name="Mina"
            kind="person"
            own
            variant={variant}
            avatarSrc="/mina.webp"
            animateIn={false}
          >
            Review my draft
          </ChatMessage>
          <ChatMessage
            name="Ren"
            kind="agent"
            variant={variant}
            avatarSrc="/ren.webp"
            animateIn={false}
          >
            Looks good
          </ChatMessage>
        </ChatThread>,
      );
      for (const name of ["Mina", "Ren"]) {
        const message = screen.getByRole("article", { name });
        const image = within(message).getByAltText(name);
        expect(image.getAttribute("src")).toBe(`/${name.toLowerCase()}.webp`);
        expect(within(message).queryByRole("img")).toBeNull();
      }
    },
  );

  it("lets an attachment-only message shrink in a grid without hiding its file name from readers", () => {
    const name = "x".repeat(140) + ".pdf";
    render(
      <div className="grid">
        <ChatMessage
          name="Me"
          kind="person"
          own
          animateIn={false}
          after={<ChatAttachment name={name} />}
        />
      </div>,
    );
    const message = screen.getByRole("article", { name: "Me" });
    expect(message.classList.contains("min-w-0")).toBe(true);
    expect(within(message).getByText(name).getAttribute("title")).toBe(name);
    expect(message.querySelector("[data-slot=message-bubble]")).toBeNull();
  });

  it("replaces the typing indicator with plain content, activity and actions", () => {
    const copy = vi.fn();
    const props = {
      name: "Pine",
      kind: "agent",
      variant: "plain",
      animateIn: false,
      typingLabel: "正在回复",
    } as const;
    const { rerender } = render(
      <ChatMessage {...props}>{[false, null, ""]}</ChatMessage>,
    );
    expect(screen.getByText("正在回复")).toBeTruthy();
    rerender(
      <ChatMessage
        {...props}
        after={
          <details>
            <summary>Files</summary>draft.md
          </details>
        }
        actions={<button onClick={copy}>Copy</button>}
      >
        <p>Revised draft</p>
      </ChatMessage>,
    );
    const reply = screen.getByRole("article", { name: "Pine" });
    expect(screen.queryByText("正在回复")).toBeNull();
    expect(reply.querySelector("[data-slot=message-bubble]")).toBeNull();
    expect(within(reply).getByText("Revised draft")).toBeTruthy();
    expect(within(reply).getByText("Files")).toBeTruthy();
    fireEvent.click(within(reply).getByRole("button", { name: "Copy" }));
    expect(copy).toHaveBeenCalledOnce();
  });
});

describe("ChatThread", () => {
  // jsdom does not lay out elements. Model a 100px viewport over a growing log.
  function setup(followOutput = true) {
    vi.useFakeTimers();
    let resize: () => void;
    const disconnect = vi.fn();
    vi.stubGlobal(
      "ResizeObserver",
      class {
        constructor(callback: () => void) {
          resize = callback;
        }
        observe() {}
        disconnect = disconnect;
      },
    );
    const view = render(
      <ChatThread label="Chat" jumpToLatestLabel="Latest" followOutput={followOutput}>
        First draft
      </ChatThread>,
    );
    const log = screen.getByRole("log");
    let height = 100;
    let top = 0;
    Object.defineProperties(log, {
      clientHeight: { value: 100 },
      scrollHeight: { get: () => height },
      scrollTop: {
        get: () => top,
        set: (value: number) => {
          top = Math.min(value, height - 100);
        },
      },
    });
    return {
      log,
      view,
      disconnect,
      grow: (amount = 100, delayedScroll = false) =>
        act(() => {
          height += amount;
          top = Math.min(top, height - 100);
          // A scroll event from the last resize can arrive after the next chunk.
          if (delayedScroll) fireEvent.scroll(log);
          resize();
        }),
    };
  }

  function advance(ms = 400) {
    act(() => {
      vi.advanceTimersByTime(ms);
    });
  }

  it("smoothly follows both new lines and images arriving mid-scroll", () => {
    const { log, grow } = setup();
    grow(24);
    expect(log.scrollTop).toBe(0);
    advance(48);
    const first = log.scrollTop;
    expect(first).toBeGreaterThan(0);
    expect(first).toBeLessThan(24);
    grow(320);
    expect(log.scrollTop).toBe(first);
    advance(64);
    expect(log.scrollTop).toBeGreaterThan(first);
    expect(log.scrollTop).toBeLessThan(344);
    expect(screen.queryByRole("button")).toBeNull();
    advance();
    expect(log.scrollTop).toBe(344);
  });

  it("follows a stream even when the previous scroll event arrives late", () => {
    const { log, grow } = setup();
    grow();
    advance(64);
    grow(100, true);
    advance(64);
    grow(100, true);
    advance();
    expect(log.scrollTop).toBe(300);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("continues following when a shrinking message clamps the previous end", () => {
    const { log, grow } = setup();
    grow();
    advance();
    grow(-12);
    grow(24, true);
    advance();
    expect(log.scrollTop).toBe(112);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("stops in flight when the reader scrolls up and resumes at the end", () => {
    const { log, grow } = setup();
    grow(320);
    advance(64);
    expect(log.scrollTop).toBeGreaterThan(60);
    fireEvent.scroll(log, { target: { scrollTop: 60 } });
    grow();
    advance();
    expect(log.scrollTop).toBe(60);
    fireEvent.scroll(log, { target: { scrollTop: 420 } });
    expect(screen.queryByRole("button")).toBeNull();
    grow(24);
    advance();
    expect(log.scrollTop).toBe(444);
  });

  it("respects an upward scroll even before its event reaches React", () => {
    const { log, grow } = setup();
    grow(320);
    advance(64);
    log.scrollTop = 32;
    advance();
    expect(log.scrollTop).toBe(32);
    expect(screen.getByRole("button", { name: "Latest" })).toBeTruthy();
  });

  it("keeps the observer across chunks and stops pending work on unmount", () => {
    const { log, grow, view, disconnect } = setup();
    grow();
    advance(48);
    const top = log.scrollTop;
    view.rerender(
      <ChatThread label="Chat" busy>
        One more word
      </ChatThread>,
    );
    expect(disconnect).not.toHaveBeenCalled();
    expect(log.scrollTop).toBe(top);
    view.unmount();
    expect(disconnect).toHaveBeenCalledOnce();
    advance();
    expect(log.scrollTop).toBe(top);
  });

  it("keeps positioning immediate when the reader prefers reduced motion", () => {
    vi.stubGlobal("matchMedia", () => ({
      matches: true,
      addEventListener() {},
      removeEventListener() {},
    }));
    const { log, grow } = setup();
    grow(320);
    expect(log.scrollTop).toBe(320);
    fireEvent.scroll(log, { target: { scrollTop: 200 } });
    grow();
    expect(log.scrollTop).toBe(200);
  });

  it("pauses when reading history and resumes on a jump without losing focus", () => {
    const { log, grow } = setup();
    grow();
    advance();
    expect(log.scrollTop).toBe(100);
    expect(log.style.overflowAnchor).toBe("none");
    fireEvent.scroll(log, { target: { scrollTop: 80 } });
    grow();
    expect(log.scrollTop).toBe(80);
    expect(log.style.overflowAnchor).toBe("");
    fireEvent.click(screen.getByRole("button", { name: "Latest" }));
    expect(log.scrollTop).toBe(200);
    expect(document.activeElement).toBe(log);
    expect(screen.queryByRole("button")).toBeNull();
    grow();
    advance();
    expect(log.scrollTop).toBe(300);
  });

  it("allows a manual jump even when following is disabled", () => {
    const { log, grow } = setup(false);
    grow();
    expect(log.scrollTop).toBe(0);
    fireEvent.click(screen.getByRole("button", { name: "Latest" }));
    expect(log.scrollTop).toBe(100);
    grow();
    expect(log.scrollTop).toBe(100);
  });
});
