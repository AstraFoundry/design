"use client";

import { useRef, type KeyboardEvent } from "react";
import { Tooltip, cn } from "@astrafoundry/design";

export interface SwatchOption<V extends string = string> {
  value: V;
  label: string;
  /** Hex color without leading `#`, or `null` for special chip values like None/Match. */
  hex: string | null;
}

export interface SwatchGroupProps<V extends string = string> {
  label: string;
  options: readonly SwatchOption<V>[];
  value: V;
  onValueChange: (value: V) => void;
}

/**
 * Tactile circular color swatch radio group with roving `tabIndex` and
 * arrow-key navigation. Special `null` values render as crisp inline text
 * buttons so rows stay balanced without awkward multi-row spanning.
 */
export function SwatchGroup<V extends string>({
  label,
  options,
  value,
  onValueChange,
}: SwatchGroupProps<V>) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeIndex = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  );

  const selectAt = (index: number) => {
    const count = options.length;
    if (count === 0) return;
    const next = ((index % count) + count) % count;
    const target = options[next];
    if (!target) return;
    onValueChange(target.value);
    refs.current[next]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
    const step = {
      ArrowRight: rtl ? -1 : 1,
      ArrowLeft: rtl ? 1 : -1,
      ArrowDown: 1,
      ArrowUp: -1,
    }[event.key];
    if (step !== undefined) {
      selectAt(activeIndex + step);
    } else if (event.key === "Home") {
      selectAt(0);
    } else if (event.key === "End") {
      selectAt(options.length - 1);
    } else {
      return;
    }
    event.preventDefault();
  };

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="flex flex-wrap items-center gap-1.5"
    >
      {options.map((option, index) => {
        const selected = option.value === value;
        const isSpecial = option.hex === null;

        const button = isSpecial ? (
          <button
            ref={(node) => {
              refs.current[index] = node;
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={index === activeIndex ? 0 : -1}
            onClick={() => onValueChange(option.value)}
            onKeyDown={handleKeyDown}
            className={cn(
              "inline-flex h-6 shrink-0 items-center justify-center rounded-full border px-2 text-xs font-medium whitespace-nowrap select-none",
              "transition-colors duration-(--duration-press) ease-out",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              selected
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-transparent text-muted-foreground hover:border-foreground/40 hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        ) : (
          <button
            ref={(node) => {
              refs.current[index] = node;
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={option.label}
            tabIndex={index === activeIndex ? 0 : -1}
            onClick={() => onValueChange(option.value)}
            onKeyDown={handleKeyDown}
            className={cn(
              "relative flex size-6 shrink-0 items-center justify-center rounded-full",
              "transition-[scale,outline-color] duration-(--duration-press) ease-out",
              "active:scale-95",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              selected &&
                "outline-2 outline-offset-2 outline-ring",
            )}
          >
            <span
              aria-hidden
              className="size-full rounded-full shadow-[inset_0_0_0_1px_var(--image-outline)]"
              style={{ backgroundColor: `#${option.hex}` }}
            />
          </button>
        );

        return isSpecial ? (
          <span key={option.value} className="inline-flex">
            {button}
          </span>
        ) : (
          <Tooltip key={option.value} content={option.label}>
            {button}
          </Tooltip>
        );
      })}
    </div>
  );
}
