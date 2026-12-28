"use client";

import { useId, useRef, type ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { focusRing } from "./styles.js";
import { useManagedValue } from "./use-managed-value.js";

export interface ResizablePanelsProps {
  label: string;
  children: [ReactNode, ReactNode];
  /** Axis along which the two panels are laid out. */
  orientation?: "horizontal" | "vertical";
  /** Size of the first panel as a percentage of available space. */
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  onValueChange?: (value: number) => void;
  className?: string;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/** A focusable splitter. The grip owns pointer capture, even outside the two panes. */
export function ResizablePanels({
  label,
  children,
  orientation = "horizontal",
  value,
  defaultValue = 50,
  min = 10,
  max = 90,
  onValueChange,
  className,
}: ResizablePanelsProps) {
  const id = useId();
  const [size, change] = useManagedValue(value, defaultValue, onValueChange);
  const drag = useRef<{
    pointer: number;
    at: number;
    start: number;
    span: number;
  } | null>(null);
  const low = clamp(min, 0, 100);
  const high = clamp(max, low, 100);
  const percent = clamp(size, low, high);
  const columns = orientation === "horizontal";
  const update = (next: number) => change(clamp(next, low, high));
  const direction = (target: HTMLElement) =>
    columns && getComputedStyle(target).direction === "rtl" ? -1 : 1;

  return (
    <div
      className={cn(
        "flex min-h-0 min-w-0",
        columns ? "w-full" : "h-full flex-col",
        className,
      )}
    >
      <div
        id={id}
        className="min-h-0 min-w-0 basis-0 overflow-auto"
        style={{ flexGrow: percent }}
      >
        {children[0]}
      </div>
      <div
        role="separator"
        aria-label={label}
        aria-controls={id}
        aria-orientation={columns ? "vertical" : "horizontal"}
        aria-valuemin={low}
        aria-valuemax={high}
        aria-valuenow={percent}
        tabIndex={0}
        className={cn(
          "group relative flex shrink-0 touch-none items-center justify-center rounded-lg select-none focus-visible:-outline-offset-2",
          focusRing,
          columns ? "w-5 cursor-col-resize" : "h-5 cursor-row-resize",
        )}
        onKeyDown={(event) => {
          const step = (event.shiftKey ? 10 : 1) * direction(event.currentTarget);
          if (event.key === "Home") update(low);
          else if (event.key === "End") update(high);
          else if (event.key === (columns ? "ArrowLeft" : "ArrowUp"))
            update(percent - step);
          else if (event.key === (columns ? "ArrowRight" : "ArrowDown"))
            update(percent + step);
          else return;
          event.preventDefault();
        }}
        onPointerDown={(event) => {
          if (event.button !== 0 || drag.current) return;
          const target = event.currentTarget;
          const rect = target.parentElement!.getBoundingClientRect();
          const grip = target.getBoundingClientRect();
          const span = columns ? rect.width - grip.width : rect.height - grip.height;
          if (span <= 0) return;
          target.focus();
          target.setPointerCapture(event.pointerId);
          drag.current = {
            pointer: event.pointerId,
            at: columns ? event.clientX : event.clientY,
            start: percent,
            span: span * direction(target),
          };
        }}
        onPointerMove={(event) => {
          const active = drag.current;
          if (active?.pointer !== event.pointerId) return;
          const delta = (columns ? event.clientX : event.clientY) - active.at;
          update(Math.round(active.start + (100 * delta) / active.span));
        }}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
      >
        <span
          aria-hidden
          data-orientation={columns ? "vertical" : "horizontal"}
          className={cn(
            "material-groove absolute",
            columns ? "h-full w-px" : "h-px w-full",
          )}
        />
        <span
          aria-hidden
          className={cn(
            "material-face relative grid place-items-center rounded-full",
            "after:rounded-full after:bg-muted-foreground group-hover:after:bg-foreground group-focus-visible:after:bg-foreground",
            columns ? "h-8 w-3 after:h-4 after:w-0.5" : "h-3 w-8 after:h-0.5 after:w-4",
          )}
        />
      </div>
      <div
        className="min-h-0 min-w-0 basis-0 overflow-auto"
        style={{ flexGrow: 100 - percent }}
      >
        {children[1]}
      </div>
    </div>
  );
}
