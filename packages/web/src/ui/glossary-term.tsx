"use client";

import { ArrowUpRight } from "@astrafoundry/icons/arrow-up-right";
import { Popover as BasePopover } from "@base-ui/react/popover";
import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { useSchemeClass } from "./scheme.js";
import { glossaryTermClasses, popupClasses } from "./styles.js";

function hostnameFrom(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export interface GlossaryAlias {
  name: string;
  lang?: string;
}

export interface GlossaryTermProps {
  /** Heading displayed inside the explanation card (set in the display face). */
  term: ReactNode;
  /** Inline text rendered inside running prose. */
  children: ReactNode;
  /** Definition copy shown inside the floating card. */
  definition: ReactNode;
  /** Optional alternate or translated names displayed beside `term`. */
  aliases?: ReadonlyArray<string | GlossaryAlias>;
  /** Optional reference URL linked at the foot of the card. */
  source?: string;
  /** Optional text for the source link; defaults to the source URL's hostname. */
  sourceLabel?: string;
  /** Milliseconds to wait before opening on hover; 450 by default. */
  delay?: number;
  /** Milliseconds to wait before closing after leaving; 220 by default. */
  closeDelay?: number;
  side?: "top" | "bottom" | "left" | "right" | "inline-start" | "inline-end";
  align?: "start" | "center" | "end";
  sideOffset?: number;
  alignOffset?: number;
  className?: string;
  popupClassName?: string;
}

/**
 * An inline glossary term with a dotted underline that opens its explanation
 * card on hover, keyboard activation, or touch tap — modeled after stvlynn/stv.
 */
export function GlossaryTerm({
  term,
  children,
  definition,
  aliases,
  source,
  sourceLabel,
  delay = 450,
  closeDelay = 220,
  side = "bottom",
  align = "center",
  sideOffset = 8,
  alignOffset,
  className,
  popupClassName,
}: GlossaryTermProps) {
  const scheme = useSchemeClass();

  return (
    <BasePopover.Root>
      <BasePopover.Trigger
        openOnHover
        delay={delay}
        closeDelay={closeDelay}
        className={cn(glossaryTermClasses, className)}
      >
        {children}
      </BasePopover.Trigger>
      <BasePopover.Portal>
        <BasePopover.Positioner
          className="z-50"
          side={side}
          align={align}
          sideOffset={sideOffset}
          alignOffset={alignOffset}
        >
          <BasePopover.Popup
            data-material="raised"
            className={cn(
              scheme,
              popupClasses,
              "w-[min(340px,calc(100vw-24px))] rounded-continuous-[22px] px-3.5 pt-3 pb-3.5",
              popupClassName,
            )}
          >
            <div className="flex flex-col gap-1.5">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <BasePopover.Title className="font-display text-[19px] leading-[1.25] font-normal text-balance text-foreground">
                  {term}
                </BasePopover.Title>
                {aliases?.map((alias, index) => {
                  const entry = typeof alias === "string" ? { name: alias } : alias;
                  return (
                    <span
                      key={`${index}-${entry.name}`}
                      lang={entry.lang}
                      className="text-xs text-muted-foreground"
                    >
                      {entry.name}
                    </span>
                  );
                })}
              </div>
              <BasePopover.Description className="text-sm leading-[1.65] text-pretty text-foreground">
                {definition}
              </BasePopover.Description>
              {source ? (
                <a
                  href={source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-flex items-center gap-0.5 self-start text-xs text-muted-foreground no-underline transition-colors duration-(--duration-toggle) ease-out hover:text-accent-foreground"
                >
                  <span>{sourceLabel ?? hostnameFrom(source)}</span>
                  <ArrowUpRight aria-hidden className="size-[13px]" />
                </a>
              ) : null}
            </div>
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
}
