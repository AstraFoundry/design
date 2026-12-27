"use client";

import { ArrowDown } from "@astrafoundry/icons/arrow-down";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "../beui/lib/hooks/use-reduced-motion.js";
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
  const reduce = useReducedMotion();
  // Last scroll position we wrote, or null while the reader browses history.
  const followed = useRef<number | null>(0);
  const [showJump, setShowJump] = useState(false);

  function trackPosition(element: HTMLDivElement) {
    // scrollTop can be fractional while the other two measurements are integers.
    const atEnd = element.scrollHeight - element.clientHeight - element.scrollTop <= 1;
    followed.current = atEnd ? element.scrollTop : null;
    setShowJump(!atEnd);
  }

  useLayoutEffect(() => {
    const element = viewport.current!;
    const messages = content.current!;
    const sync = () => {
      if (followOutput && followed.current !== null)
        element.scrollTop = element.scrollHeight;
      trackPosition(element);
    };
    sync();
    if (typeof ResizeObserver === "undefined") return;

    let frame: number | undefined;
    let time: number;
    let position: number;
    let target: number;
    const step = (now: number) => {
      frame = undefined;
      if (followed.current === null) return;
      const top = element.scrollTop;
      // A wheel or touch scroll can land before its scroll event is dispatched.
      if (top < followed.current) {
        trackPosition(element);
        return;
      }
      const end = element.scrollHeight - element.clientHeight;
      // Ease both the destination and the viewport. New lines can extend the
      // same motion without restarting it, even when an image arrives mid-line.
      const elapsed = Math.max(0, Math.min(now - time, 40));
      time = now;
      const amount = 1 - Math.exp(-elapsed / 38);
      target += (end - target) * amount;
      position += (target - position) * amount;
      if (end - Math.max(top, position) <= 1) return sync();
      element.scrollTop = Math.max(top, position);
      followed.current = element.scrollTop;
      frame = requestAnimationFrame(step);
    };
    const observer = new ResizeObserver(() => {
      // A shrinking message can clamp scrollTop. Record that new end before
      // the next chunk grows the log and the browser delivers its scroll event.
      if (followed.current !== null && element.scrollTop < followed.current)
        return trackPosition(element);
      if (
        !followOutput ||
        followed.current === null ||
        reduce ||
        typeof requestAnimationFrame === "undefined"
      )
        return sync();
      if (frame !== undefined) return;
      position = target = element.scrollTop;
      time = performance.now();
      frame = requestAnimationFrame(step);
    });
    observer.observe(messages);
    observer.observe(element);
    return () => {
      observer.disconnect();
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, [followOutput, reduce]);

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
          if (followed.current === null || currentTarget.scrollTop < followed.current) {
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
