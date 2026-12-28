"use client";

import { useRef, type KeyboardEvent } from "react";
import { cn } from "../lib/cn.js";
import { SegmentThumb } from "./segment-thumb.js";
import { focusRing } from "./styles.js";

export interface DateStripProps {
  label: string;
  /** A window of local calendar days. Re-render with new bounds to page across months. */
  start: Date;
  count?: number;
  value?: Date;
  locale?: string;
  disabled?: (day: Date) => boolean;
  onValueChange: (day: Date) => void;
  className?: string;
}

export function DateStrip({
  label,
  start,
  count = 7,
  value,
  locale,
  disabled,
  onValueChange,
  className,
}: DateStripProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  if (!Number.isSafeInteger(count) || count <= 0 || !Number.isFinite(start.getTime()))
    return null;
  const dayAt = (offset: number) => {
    const day = new Date(start);
    day.setHours(0, 0, 0, 0);
    day.setDate(day.getDate() + offset);
    return day;
  };
  if (!Number.isFinite(dayAt(count - 1).getTime())) return null;
  const days = Array.from({ length: count }, (_, i) => dayAt(i));
  const fmt = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, options);
  const full = fmt({ dateStyle: "full" }),
    weekday = fmt({ weekday: "short" }),
    date = fmt({ day: "2-digit" });
  const active = days.findIndex((day) => value?.toDateString() === day.toDateString());
  const blocked = days.map((day) => Boolean(disabled?.(day)));
  const enabled = days.map((_, i) => i).filter((i) => !blocked[i]);
  const tabStop = active >= 0 && !blocked[active] ? active : enabled[0];
  function keyDown(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const dir = getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1;
    const delta: Record<string, number> = {
      ArrowRight: dir,
      ArrowLeft: -dir,
      ArrowUp: -1,
      ArrowDown: 1,
    };
    if (e.key !== "Home" && e.key !== "End" && !Object.hasOwn(delta, e.key)) return;
    const next =
      e.key === "Home"
        ? enabled[0]
        : e.key === "End"
          ? enabled.at(-1)
          : enabled[
              (enabled.indexOf(i) + delta[e.key] + enabled.length) % enabled.length
            ];
    if (next === undefined) return;
    e.preventDefault();
    refs.current[next]?.focus();
    onValueChange(days[next]);
  }
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn(
        "min-w-0 overflow-x-auto scroll-px-1 rounded-continuous-2xl",
        className,
      )}
    >
      <div
        data-slot="track"
        className="material-well relative isolate grid min-w-max auto-cols-fr grid-flow-col gap-1 rounded-continuous-2xl p-1"
      >
        <SegmentThumb
          index={active}
          count={count}
          className="-z-10 rounded-continuous-xl"
        />
        {days.map((day, i) => (
          <button
            ref={(el) => {
              refs.current[i] = el;
            }}
            key={day.getTime()}
            role="radio"
            type="button"
            disabled={blocked[i]}
            tabIndex={i === tabStop ? 0 : -1}
            aria-checked={active === i}
            aria-label={full.format(day)}
            onFocus={(e) =>
              e.currentTarget.scrollIntoView?.({ block: "nearest", inline: "nearest" })
            }
            onKeyDown={(e) => keyDown(e, i)}
            onClick={() => onValueChange(day)}
            className={cn(
              "flex min-w-9 select-none flex-col items-center gap-1 rounded-continuous-xl px-1 py-2 text-sm font-medium whitespace-nowrap disabled:opacity-50",
              "transition-colors duration-(--duration-press) ease-out",
              focusRing,
              i === active
                ? "material-text text-foreground"
                : "text-muted-foreground enabled:hover:text-foreground",
            )}
          >
            <span className="text-xs">{weekday.format(day)}</span>
            <span className="tabular-nums">
              {date.formatToParts(day).find((part) => part.type === "day")?.value}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
