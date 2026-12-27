"use client";

import { Check } from "@astrafoundry/icons/check";
import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { StatusDot, type Tone } from "./display.js";
import { focusRing } from "./styles.js";

export interface TimelineItem {
  id: string;
  title: ReactNode;
  detail?: ReactNode;
  time?: ReactNode;
  tone?: Tone;
}

export interface TimelineProps {
  label: string;
  items: readonly TimelineItem[];
  className?: string;
}

/** An ordered history. Each title describes the status even without the colored marker. */
export function Timeline({ label, items, className }: TimelineProps) {
  return (
    <ol aria-label={label} className={cn("text-sm text-foreground", className)}>
      {items.map((item) => (
        <li key={item.id} className="relative flex items-start gap-3 pb-5 last:pb-0">
          <span
            aria-hidden
            className="absolute inset-s-2 top-4 bottom-0 w-px bg-border"
            hidden={item === items.at(-1)}
          />
          <span className="relative grid size-4 shrink-0 place-items-center self-start mt-0.5">
            <StatusDot tone={item.tone} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <span className="font-medium">{item.title}</span>
              {item.time != null && (
                <span className="text-xs tabular-nums text-muted-foreground">
                  {item.time}
                </span>
              )}
            </div>
            {item.detail != null && (
              <div className="mt-1 text-muted-foreground">{item.detail}</div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

export interface StatProps {
  label: ReactNode;
  value: ReactNode;
  detail?: ReactNode;
  className?: string;
}

/** Accept preformatted values so currencies, units and percentages follow the caller's locale. */
export function Stat({ label, value, detail, className }: StatProps) {
  return (
    <dl className={cn("min-w-0 text-foreground", className)}>
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="mt-1 text-3xl font-medium tracking-tight tabular-nums">{value}</dd>
      {detail != null && (
        <dd className="mt-1.5 text-sm text-muted-foreground">{detail}</dd>
      )}
    </dl>
  );
}

export interface StepperProps {
  label: string;
  items: readonly { id: string; label: string; disabled?: boolean }[];
  /** The active step id. Application state owns validation and progression. */
  value: string;
  /** Leave out for read-only progress. */
  onValueChange?: (id: string) => void;
  className?: string;
}

export function Stepper({ label, items, value, onValueChange, className }: StepperProps) {
  const active = items.findIndex((item) => item.id === value);
  return (
    <ol
      aria-label={label}
      className={cn("flex flex-wrap items-center gap-1.5 text-sm", className)}
    >
      {items.map((item, index) => {
        const current = active === index;
        const content = (
          <>
            <span
              aria-hidden
              className={cn(
                "grid size-6 shrink-0 place-items-center rounded-full bg-flat-face text-xs font-medium tabular-nums",
                current && "bg-foreground text-background",
              )}
            >
              {index < active ? <Check className="size-3.5" /> : index + 1}
            </span>
            {item.label}
          </>
        );
        const style = cn(
          "inline-flex min-h-9 items-center gap-1.5 rounded-full px-1.5 text-muted-foreground",
          current && "font-medium text-foreground",
        );
        return (
          <li key={item.id} className="flex items-center gap-1.5">
            {index > 0 && <span aria-hidden className="h-px w-4 bg-border" />}
            {onValueChange ? (
              <button
                type="button"
                className={cn(
                  style,
                  focusRing,
                  "hover:bg-flat-face-hover disabled:pointer-events-none disabled:opacity-50",
                )}
                aria-current={current ? "step" : undefined}
                disabled={item.disabled}
                onClick={() => onValueChange(item.id)}
              >
                {content}
              </button>
            ) : (
              <span aria-current={current ? "step" : undefined} className={style}>
                {content}
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
