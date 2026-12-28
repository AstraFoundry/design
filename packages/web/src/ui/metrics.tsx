"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { focusRing } from "./styles.js";

type Sample = number | null;
type Point = [number, number];

export interface SparklineProps {
  label: string;
  values: readonly Sample[];
  /** Fixed vertical bounds for live data. Adjacent missing samples leave gaps. */
  domain?: readonly [number, number];
  area?: boolean;
  endPoint?: boolean;
  className?: string;
  empty?: ReactNode;
}

function defined(n: Sample): n is number {
  return n !== null && Number.isFinite(n);
}

const clamp = (n: number, low = 0, high = 1) => Math.max(low, Math.min(high, n));

/** A static snapshot or a sliding window. The owner supplies a readable summary. */
export function Sparkline({
  label,
  values,
  domain,
  area,
  endPoint,
  className,
  empty,
}: SparklineProps) {
  const data = values.filter(defined);
  if (!data.length)
    return (
      <span className={className} role="img" aria-label={label}>
        {empty}
      </span>
    );
  const [lo, hi] = domain?.every(Number.isFinite)
    ? domain
    : [data.reduce((m, v) => Math.min(m, v)), data.reduce((m, v) => Math.max(m, v))];
  const segments: Point[][] = [];
  values.forEach((v, i) => {
    if (!defined(v)) return;
    if (!i || !defined(values[i - 1])) segments.push([]);
    const t = values.length === 1 ? 0.5 : i / (values.length - 1);
    segments[segments.length - 1].push([
      3 + t * 194,
      hi > lo ? 46 - 42 * clamp((v - lo) / (hi - lo)) : 25,
    ]);
  });
  const last = segments.at(-1)!.at(-1)!;
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 200 50"
      preserveAspectRatio="none"
      className={cn("h-12 w-full overflow-visible", className)}
    >
      {segments.map((pts, i) => {
        const path = "M" + pts.map((p) => p.join(" ")).join(" L");
        const [x, y] = pts[0];
        return (
          <g key={i}>
            {area && (
              <path
                d={path + " L" + pts.at(-1)![0] + " 50 L" + x + " 50 Z"}
                fill="var(--flat-face-hover)"
              />
            )}
            {pts.length === 1 ? (
              <circle cx={x} cy={y} r={2} fill="currentColor" />
            ) : (
              <path
                d={path}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            )}
          </g>
        );
      })}
      {endPoint && defined(values.at(-1)!) && (
        <circle
          cx={last[0]}
          cy={last[1]}
          r={3}
          fill="currentColor"
          className="stroke-card"
          strokeWidth={1.5}
          data-endpoint=""
        />
      )}
    </svg>
  );
}

export interface DotMatrixChartProps {
  label: string;
  values: readonly number[];
  rows?: number;
  max?: number;
  /** Columns before this index are visually muted. */
  mutedUntil?: number;
  className?: string;
}

export function DotMatrixChart({
  label,
  values,
  rows = 8,
  max,
  mutedUntil = 0,
  className,
}: DotMatrixChartProps) {
  const height = Number.isFinite(rows) ? clamp(Math.floor(rows), 1, 64) : 8;
  const peak = max ?? values.reduce((m, v) => (defined(v) ? Math.max(m, v) : m), 0);
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${Math.max(1, values.length) * 6} ${height * 6}`}
      preserveAspectRatio="none"
      className={cn("material-well h-12 w-full rounded-continuous-xl p-2", className)}
    >
      {values.map((v, i) => (
        <g key={i} opacity={i < mutedUntil ? 0.21 : 1}>
          {Array.from(
            { length: defined(v) && peak > 0 ? Math.round(clamp(v / peak) * height) : 0 },
            (_, j) => (
              <circle
                key={j}
                cx={i * 6 + 3}
                cy={(height - 1 - j) * 6 + 3}
                r={1.65}
                fill="currentColor"
              />
            ),
          )}
        </g>
      ))}
    </svg>
  );
}

export interface MiniBarChartProps {
  label: string;
  items: readonly {
    label: string;
    value: number;
    valueText?: string;
    caption?: ReactNode;
  }[];
  selected?: number;
  onSelect?: (index: number) => void;
  className?: string;
}

export function MiniBarChart({
  label,
  items,
  selected,
  onSelect,
  className,
}: MiniBarChartProps) {
  const peak = items.reduce(
    (m, item) => (defined(item.value) ? Math.max(m, item.value) : m),
    0,
  );
  return (
    <div role="group" aria-label={label} className={cn("flex h-24 gap-1", className)}>
      {items.map(({ value, label, caption, valueText }, i) => {
        const ratio = peak > 0 && defined(value) ? clamp(value / peak) : 0;
        const name = label + " " + (valueText ?? value);
        const classes = cn(
          "group/bar flex min-w-0 flex-1 flex-col justify-end gap-1 rounded-md text-center text-xs",
          selected === i
            ? "material-text font-medium text-foreground"
            : "text-muted-foreground",
          onSelect &&
            "transition-colors duration-(--duration-press) ease-out hover:text-foreground",
          focusRing,
        );
        const content = (
          <>
            <span aria-hidden className="flex w-full flex-1 items-end">
              <span
                data-bar=""
                className={cn(
                  "material-bar w-full rounded-md transition-[height,background-color] duration-(--duration-indicator) ease-out motion-reduce:transition-none",
                  selected === i ? "bg-foreground" : "bg-muted-foreground/35",
                  onSelect && selected !== i && "group-hover/bar:bg-muted-foreground/60",
                )}
                style={{ height: ratio * 100 + "%" }}
              />
            </span>
            <span>{caption ?? label}</span>
          </>
        );
        return onSelect ? (
          <button
            type="button"
            key={i}
            className={classes}
            aria-label={name}
            aria-pressed={selected === i}
            onClick={() => onSelect(i)}
          >
            {content}
          </button>
        ) : (
          <span role="img" key={i} className={classes} aria-label={name}>
            {content}
          </span>
        );
      })}
    </div>
  );
}

export interface CountdownProps {
  label: string;
  /** Absolute Unix time in milliseconds. */
  deadline: number;
  onComplete?: () => void;
  className?: string;
  format?: (seconds: number) => ReactNode;
}

export function formatCountdown(total: number) {
  const seconds = Number.isFinite(total) ? Math.max(0, Math.ceil(total)) : 0;
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
}

export function Countdown({
  label,
  deadline,
  onComplete,
  className,
  format = formatCountdown,
}: CountdownProps) {
  const [left, setLeft] = useState<number | null>(null);
  const finished = useRef<number | null>(null);
  useEffect(() => {
    if (!Number.isFinite(deadline)) return;
    if (finished.current !== deadline) finished.current = null;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      clearTimeout(timer);
      const ms = Math.max(0, deadline - Date.now());
      setLeft(Math.ceil(ms / 1000));
      if (ms > 0) timer = setTimeout(tick, ms % 1000 || 1000);
      else if (finished.current !== deadline) {
        finished.current = deadline;
        onComplete?.();
      }
    };
    tick();
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [deadline, onComplete]);
  return (
    <span
      role="timer"
      aria-label={label}
      className={cn("material-text tabular-nums", className)}
    >
      {left === null || !Number.isFinite(deadline) ? "--:--:--" : format(left)}
    </span>
  );
}
