"use client";

import type { PointerEvent } from "react";
import { cn } from "../lib/cn.js";
import { focusRing } from "./styles.js";

export interface DialProps {
  label: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  format?: (v: number) => string;
  onValueChange: (v: number) => void;
  className?: string;
}

/** A clockwise, 270-degree single-value control. The inactive arc snaps to an end. */
export function Dial({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  disabled,
  format = String,
  onValueChange,
  className,
}: DialProps) {
  const valid = [min, max, value, step].every(Number.isFinite);
  const locked = disabled || !valid || max <= min || step <= 0;
  if (!Number.isFinite(min)) min = 0;
  if (!Number.isFinite(max) || max < min) max = min;
  const bounded = (n: number) => Math.max(min, Math.min(max, n));
  const current = Number.isFinite(value) ? bounded(value) : min;
  const update = (n: number) => {
    if (locked) return;
    const v =
      n >= max
        ? max
        : bounded(Number((min + step * Math.round((n - min) / step)).toPrecision(12)));
    if (v !== current) onValueChange(v);
  };
  const drag = (e: PointerEvent<HTMLSpanElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2,
      y = e.clientY - r.top - r.height / 2;
    if (Math.hypot(x, y) < r.width * 0.12) return;
    const deg = (Math.atan2(x, -y) * 180) / Math.PI;
    update(min + ((max - min) * (deg + 135)) / 270);
  };
  const angle = -135 + (270 * (current - min)) / (max - min || 1);
  return (
    <span
      className={cn(
        "relative inline-grid size-32 touch-none select-none place-items-center rounded-full text-foreground aria-disabled:opacity-50",
        !locked && "cursor-grab active:cursor-grabbing",
        focusRing,
        className,
      )}
      role="slider"
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={current}
      aria-valuetext={format(current)}
      tabIndex={locked ? -1 : 0}
      aria-disabled={locked}
      onKeyDown={(e) => {
        const target: Record<string, number> = {
          ArrowRight: current + step,
          ArrowUp: current + step,
          ArrowLeft: current - step,
          ArrowDown: current - step,
          PageUp: current + step * 10,
          PageDown: current - step * 10,
          Home: min,
          End: max,
        };
        if (Object.hasOwn(target, e.key)) {
          e.preventDefault();
          update(target[e.key]);
        }
      }}
      onPointerDown={(e) => {
        if (!locked && e.button === 0) {
          e.currentTarget.focus();
          e.currentTarget.setPointerCapture(e.pointerId);
          drag(e);
        }
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) drag(e);
      }}
    >
      <svg
        aria-hidden
        viewBox="0 0 120 120"
        className="pointer-events-none absolute inset-0 size-full"
      >
        {Array.from({ length: 49 }, (_, i) => {
          const a = -135 + (270 * i) / 48;
          return (
            <path
              key={i}
              d={i % 6 ? "M60 5v4" : "M60 5v8"}
              transform={`rotate(${a} 60 60)`}
              stroke="currentColor"
              strokeLinecap="round"
              opacity={a <= angle ? 1 : 0.22}
              strokeWidth={i % 6 ? 1 : 2}
            />
          );
        })}
      </svg>
      <span aria-hidden className="material-well absolute inset-[13%] rounded-full p-1">
        <span className="material-thumb relative grid size-full place-items-center rounded-full font-medium tabular-nums">
          <span
            className="absolute inset-0 flex justify-center"
            style={{ transform: `rotate(${angle}deg)` }}
          >
            <span className="material-bar mt-1.5 h-3 w-1 rounded-full bg-foreground" />
          </span>
          {format(current)}
        </span>
      </span>
    </span>
  );
}
