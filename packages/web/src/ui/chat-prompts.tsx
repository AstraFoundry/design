"use client";

import { ArrowUpRight } from "@astrafoundry/icons/arrow-up-right";
import { cn } from "../lib/cn.js";

export interface ChatSuggestionsProps {
  label: string;
  suggestions: readonly string[];
  onSelect: (prompt: string) => void;
  disabled?: boolean;
  className?: string;
}

/** Suggested first messages or follow-up questions. */
export function ChatSuggestions({
  label,
  suggestions,
  onSelect,
  disabled,
  className,
}: ChatSuggestionsProps) {
  if (!suggestions.length) return null;
  return (
    <ul aria-label={label} className={cn("grid min-w-0 gap-1", className)}>
      {suggestions.map((prompt, index) => (
        <li key={index}>
          <button
            type="button"
            disabled={disabled}
            className="inline-flex min-h-8 max-w-full items-center gap-2 text-start text-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground focus-visible:text-foreground focus-visible:underline disabled:opacity-50"
            onClick={() => onSelect(prompt)}
          >
            <ArrowUpRight aria-hidden className="size-4 shrink-0 rtl:-scale-x-100" />
            <span className="wrap-anywhere">{prompt}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export interface ChatUsageProps {
  /** Unit or name of the limit, e.g. characters, tokens or context. */
  label: string;
  value: number;
  max: number;
  className?: string;
}

/** A compact count with an inset-free gauge for a composer's tool row. */
export function ChatUsage({ label, value, max, className }: ChatUsageProps) {
  if (max <= 0 || !Number.isFinite(max) || !Number.isFinite(value)) return null;
  const used = Math.max(0, value);
  const filled = Math.min(used, max);
  return (
    <span
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={filled}
      aria-valuetext={`${used} / ${max}`}
      className={cn(
        "inline-flex items-center gap-1.5 text-xs text-muted-foreground tabular-nums",
        className,
      )}
    >
      <svg
        aria-hidden
        viewBox="0 0 16 16"
        className="size-4 -rotate-90"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="8" cy="8" r="6" opacity="0.2" />
        <circle
          cx="8"
          cy="8"
          r="6"
          pathLength="1"
          strokeDasharray={`${filled / max} 1`}
          className={used > max ? "text-danger" : "text-foreground"}
        />
      </svg>
      <span dir="ltr">
        {used} / {max}
      </span>
    </span>
  );
}
