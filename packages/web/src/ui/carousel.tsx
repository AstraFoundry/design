"use client";

import { ChevronLeft } from "@astrafoundry/icons/chevron-left";
import { ChevronRight } from "@astrafoundry/icons/chevron-right";
import { useRef, type ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { IconButton } from "./icon-button.js";
import { focusRing } from "./styles.js";
import { useManagedValue } from "./use-managed-value.js";

export interface CarouselProps {
  labels: {
    region: string;
    previous: string;
    next: string;
    /** Current position starts at 1. */
    position: (position: number, count: number) => string;
  };
  slides: readonly ReactNode[];
  /** The selected slide index starts at 0. */
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  className?: string;
}

/** A manually advanced carousel. Only the selected slide has live controls. */
export function Carousel({
  labels,
  slides,
  index,
  defaultIndex = 0,
  onIndexChange,
  className,
}: CarouselProps) {
  const [current, change] = useManagedValue(index, defaultIndex, onIndexChange);
  const start = useRef<{ pointer: number; x: number; y: number } | null>(null);
  if (!slides.length) return null;
  const count = slides.length;
  const active = Math.max(0, Math.min(count - 1, Math.trunc(current)));
  function move(delta: number) {
    if (count > 1) change((active + delta + count) % count);
  }
  const direction = (target: HTMLElement) =>
    getComputedStyle(target).direction === "rtl" ? -1 : 1;
  return (
    <section aria-label={labels.region} className={cn("w-full min-w-0", className)}>
      <div
        role="group"
        aria-label={labels.position(active + 1, count)}
        tabIndex={count > 1 ? 0 : undefined}
        className={cn("touch-pan-y touch-pinch-zoom rounded-xl", focusRing)}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          if (event.key === "Home") change(0);
          else if (event.key === "End") change(count - 1);
          else if (event.key === "ArrowRight") move(direction(event.currentTarget));
          else if (event.key === "ArrowLeft") move(-direction(event.currentTarget));
          else return;
          event.preventDefault();
        }}
        onPointerDown={(event) => {
          if (event.pointerType === "mouse" || !event.isPrimary) return;
          start.current = {
            pointer: event.pointerId,
            x: event.clientX,
            y: event.clientY,
          };
        }}
        onPointerCancel={() => {
          start.current = null;
        }}
        onPointerUp={(event) => {
          const origin = start.current;
          if (origin?.pointer !== event.pointerId) return;
          start.current = null;
          const dx = origin.x - event.clientX;
          if (Math.abs(dx) > Math.max(40, Math.abs(origin.y - event.clientY))) {
            move(Math.sign(dx) * direction(event.currentTarget));
          }
        }}
      >
        <div key={active}>{slides[active]}</div>
      </div>
      {count > 1 && (
        <div className="material-well mx-auto mt-3 flex w-fit max-w-full items-center gap-3 rounded-full p-1">
          <IconButton size="sm" label={labels.previous} onClick={() => move(-1)}>
            <ChevronLeft aria-hidden className="rtl:rotate-180" />
          </IconButton>
          <span
            role="status"
            className="text-center text-[13px] font-medium tabular-nums text-foreground"
          >
            {labels.position(active + 1, count)}
          </span>
          <IconButton size="sm" label={labels.next} onClick={() => move(1)}>
            <ChevronRight aria-hidden className="rtl:rotate-180" />
          </IconButton>
        </div>
      )}
    </section>
  );
}
