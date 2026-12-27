"use client";

import { STREAM_FADE_DURATION } from "@lobehub/streamdown";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "../beui/lib/hooks/use-reduced-motion.js";

// A smoothed prefix can split a complete GFM header back into raw pipes.
// Wait for its delimiter so the first paint already uses the table layout.
export function stablePrefix(buffer: string, source: string) {
  const line = buffer.lastIndexOf("\n") + 1;
  const previous = buffer.lastIndexOf("\n", line - 2) + 1;
  for (const start of [previous, line]) {
    if (source[start] !== "|") continue;
    const header = /^\|[^\n]+\n\|[ \t:]*-[ \t:|-]*(?:\n|$)/.exec(source.slice(start));
    if (header && start + header[0].length > buffer.length) return buffer.slice(0, start);
  }
  // remend handles delimiters after whitespace. CJK often has no spaces.
  const marker = buffer.match(/(?<=[\p{Script=Han}。！？，])\*{1,2}$/u);
  if (marker && !buffer.slice(line, marker.index).includes("*")) {
    return buffer.slice(0, marker.index);
  }
  return buffer;
}

// Only the advancing edge needs spans. Completed replies are plain text again.
const TAIL = 80;
const graphemes = new Intl.Segmenter(undefined, { granularity: "grapheme" });

export function revealText(text: string, offset: number, from: number) {
  if (offset + text.length <= from) return text;
  const cut =
    from <= offset ? 0 : (graphemes.segment(text).containing(from - offset)?.index ?? 0);
  return [
    text.slice(0, cut),
    ...Array.from(graphemes.segment(text.slice(cut)), ({ segment, index }) => {
      const at = offset + cut + index;
      return (
        <span data-chat-char={at} key={at}>
          {segment}
        </span>
      );
    }),
  ];
}

interface Frame {
  text: string;
  time: number;
  births: Map<number, number>;
}

// Retokenizing code or closing a Markdown delimiter can replace nodes. Track
// the time at each source offset so a replacement continues its current fade.
export function useStreamFade<T extends HTMLElement>(text: string, streaming: boolean) {
  const root = useRef<T>(null);
  const frame = useRef<Frame>({ text: "", time: 0, births: new Map() });
  const reduce = useReducedMotion();
  const [settled, setSettled] = useState(!streaming);
  if (streaming && settled) setSettled(false);
  const from =
    reduce || settled
      ? Infinity
      : Math.max(0, Math.floor((text.length - TAIL) / 32) * 32);

  useEffect(() => {
    if (streaming || settled) return;
    const timer = setTimeout(() => setSettled(true), STREAM_FADE_DURATION + 180);
    return () => clearTimeout(timer);
  }, [settled, streaming]);

  useLayoutEffect(() => {
    const prev = frame.current;
    const now = performance.now();
    const births = new Map<number, number>();
    frame.current = { text, time: prev.text === text ? prev.time : now, births };
    if (!root.current || !Number.isFinite(from)) return;
    const added = text.length - prev.text.length;
    const append = text.startsWith(prev.text);
    const gap = prev.time ? Math.min(160, Math.max(16, now - prev.time)) : 80;
    const pace = Math.min(18, Math.max(2, gap / Math.max(1, added)));
    let next = now;
    for (const element of root.current.querySelectorAll<HTMLElement>(
      "[data-chat-char]",
    )) {
      if (root.current.tagName !== "PRE" && element.closest("pre")) continue;
      const index = Number(element.dataset.chatChar);
      let birth = prev.births.get(index);
      if (append && index >= prev.text.length) {
        birth = Math.min(next, now + 160);
        next = birth + pace;
      }
      if (!append || birth === undefined || now - birth >= STREAM_FADE_DURATION) continue;
      births.set(index, birth);
      next = Math.max(next, birth + pace);
      if (element.getAnimations?.().length) continue;
      element.animate?.([{ opacity: 0 }, { opacity: 1 }], {
        duration: STREAM_FADE_DURATION,
        easing: "cubic-bezier(.33,0,.67,1)",
        delay: birth - now,
        fill: "backwards",
      });
    }
  });
  return { root, from };
}
