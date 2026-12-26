"use client";

import { ArrowDown } from "@astrafoundry/icons/arrow-down";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { IconButton } from "./icon-button.js";

export interface ChatThreadProps {
  /** Accessible name of the conversation. */
  label: string;
  /** Delay announcements until the streaming response is complete. */
  busy?: boolean;
  /** Follow new content while the reader is at the end. Defaults to true. */
  followOutput?: boolean;
  /** Show a button with this label when the reader scrolls back. */
  jumpToLatestLabel?: string;
  className?: string;
  children?: ReactNode;
}

/** A conversation that keeps the reader's place as replies arrive. */
export function ChatThread({
  label,
  busy,
  followOutput = true,
  jumpToLatestLabel,
  className,
  children,
}: ChatThreadProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  // The last position at the end, or null while the reader is browsing history.
  const lastEnd = useRef<number | null>(0);
  const [showJump, setShowJump] = useState(false);

  function trackPosition(element: HTMLDivElement) {
    // scrollTop can be fractional while the other two measurements are integers.
    const atEnd = element.scrollHeight - element.clientHeight - element.scrollTop <= 1;
    lastEnd.current = atEnd ? element.scrollTop : null;
    setShowJump(!atEnd);
  }

  useLayoutEffect(() => {
    const element = viewport.current!;
    const messages = content.current!;
    const update = () => {
      if (followOutput && lastEnd.current !== null)
        element.scrollTop = element.scrollHeight;
      trackPosition(element);
    };
    update();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(update);
    observer.observe(messages);
    observer.observe(element);
    return () => observer.disconnect();
  }, [followOutput]);

  return (
    <div className={cn("relative min-h-0 min-w-0", className)}>
      <div
        role="log"
        aria-label={label}
        aria-busy={busy}
        aria-relevant="additions text"
        ref={viewport}
        // Prevent layout shifts above the end from looking like a user scroll.
        style={{ overflowAnchor: followOutput && !showJump ? "none" : undefined }}
        tabIndex={0}
        onScroll={({ currentTarget }) => {
          // A programmatic scroll can fire after the next chunk has arrived.
          // Only scrolling back from the previous end should pause following.
          if (lastEnd.current === null || currentTarget.scrollTop < lastEnd.current) {
            trackPosition(currentTarget);
          }
        }}
        className="h-full max-h-[inherit] overflow-y-auto overscroll-contain outline-none focus-visible:[scrollbar-color:var(--muted-foreground)_transparent]"
      >
        <div ref={content} className="flex flex-col gap-5 p-1">
          {children}
        </div>
      </div>
      {jumpToLatestLabel && showJump ? (
        <IconButton
          data-material="raised"
          size="sm"
          label={jumpToLatestLabel}
          className="absolute bottom-2 left-1/2 -translate-x-1/2"
          onClick={() => {
            const element = viewport.current!;
            element.focus({ preventScroll: true });
            element.scrollTop = element.scrollHeight;
            trackPosition(element);
          }}
        >
          <ArrowDown aria-hidden />
        </IconButton>
      ) : null}
    </div>
  );
}
