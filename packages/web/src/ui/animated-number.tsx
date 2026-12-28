"use client";

import { AnimatePresence, motion } from "motion/react";
import type { ComponentPropsWithoutRef } from "react";
import { useReducedMotion } from "../beui/lib/hooks/use-reduced-motion.js";
import { cn } from "../lib/cn.js";
import { EASE_OUT } from "../lib/ease.js";

export interface AnimatedNumberProps extends Omit<
  ComponentPropsWithoutRef<"span">,
  "children"
> {
  value: number;
  /** Use the same locale on server and client, even when the runtime defaults differ. */
  locale?: Intl.LocalesArgument;
  format?: Intl.NumberFormatOptions;
}

/** A changing figure with stable punctuation and one accessible formatted value. */
export function AnimatedNumber({
  value,
  locale = "en-US",
  format,
  className,
  ...rest
}: AnimatedNumberProps) {
  const reduce = useReducedMotion();
  const parts = new Intl.NumberFormat(locale, format).formatToParts(value);
  const formatted = parts.map(({ value }) => value).join("");
  const glyphs = Array.from(formatted);
  // Anchor to the units so 999 → 1,000 preserves all three existing columns.
  const decimal = parts.find((part) => part.type === "decimal");
  const units = decimal ? glyphs.indexOf(decimal.value) : glyphs.length;
  return (
    <span
      className={cn(
        "material-text inline-block whitespace-nowrap tabular-nums",
        className,
      )}
      {...rest}
    >
      <span className="sr-only">{formatted}</span>
      <span aria-hidden>
        {glyphs.map((glyph, index) =>
          reduce || !/\p{Decimal_Number}/u.test(glyph) ? (
            glyph
          ) : (
            <span
              key={index - units}
              className="inline-grid overflow-hidden align-bottom"
            >
              <AnimatePresence initial={false}>
                <motion.span
                  key={glyph}
                  className="col-start-1 row-start-1"
                  initial={{ y: "70%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-70%", opacity: 0 }}
                  transition={{ duration: 0.22, ease: EASE_OUT }}
                >
                  {glyph}
                </motion.span>
              </AnimatePresence>
            </span>
          ),
        )}
      </span>
    </span>
  );
}
