"use client";

import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@astrafoundry/design/ui";
import { ChevronDown } from "@astrafoundry/design/icons/chevron-down";
import { AnchorProvider, TOCItem, type TOCItemType } from "fumadocs-core/toc";
import { useState, type ReactNode } from "react";
import { UI } from "@/lib/i18n-ui";
import { useDocsLang } from "../lang";

/**
 * Provides active heading tracking for both the desktop TOC rail and the
 * compact collapsible TOC shown below `xl`.
 */
export function DocsToc({ toc, children }: { toc: TOCItemType[]; children: ReactNode }) {
  return (
    <AnchorProvider toc={toc} single>
      {children}
    </AnchorProvider>
  );
}

/** Desktop right-rail table of contents with a subtle ink active indicator. */
export function TocList({ toc }: { toc: TOCItemType[] }) {
  const t = UI[useDocsLang()];
  if (toc.length === 0) return null;
  return (
    <nav aria-label={t.onThisPage} className="flex flex-col gap-0.5 text-[13px]">
      <p className="mb-2 text-xs font-medium text-muted-foreground">{t.onThisPage}</p>
      {toc.map((item) => (
        <TOCItem
          key={item.url}
          href={item.url}
          className={
            "relative block rounded-sm py-1 text-start text-muted-foreground transition-colors duration-(--duration-press) hover:text-foreground " +
            "focus-visible:outline-2 focus-visible:outline-ring " +
            "before:absolute before:top-1/2 before:-start-3 before:h-3.5 before:w-0.5 before:-translate-y-1/2 before:rounded-full before:bg-foreground before:opacity-0 before:transition-opacity before:duration-(--duration-indicator) " +
            "data-[active=true]:font-medium data-[active=true]:text-foreground data-[active=true]:before:opacity-100"
          }
          style={{ paddingInlineStart: `${Math.max(0, item.depth - 2) * 12}px` }}
        >
          {item.title}
        </TOCItem>
      ))}
    </nav>
  );
}

/** Compact collapsible table of contents for mobile and tablet viewports. */
export function MobileToc({
  toc,
  className,
}: {
  toc: TOCItemType[];
  className?: string;
}) {
  const t = UI[useDocsLang()];
  const [open, setOpen] = useState(false);
  if (toc.length === 0) return null;
  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className={
        "rounded-continuous-xl border border-border bg-card xl:hidden " +
        (className ?? "")
      }
    >
      <CollapsibleTrigger className="group flex w-full items-center justify-between gap-2 px-4 py-3 text-start text-sm font-medium text-foreground">
        <span>{t.onThisPage}</span>
        <ChevronDown
          aria-hidden
          className="size-4 shrink-0 text-muted-foreground transition-transform duration-(--duration-collapse) ease-in-out group-data-panel-open:rotate-180"
        />
      </CollapsibleTrigger>
      <CollapsiblePanel>
        <nav
          aria-label={t.onThisPage}
          className="flex flex-col gap-0.5 border-t border-border px-4 py-3 text-sm"
        >
          {toc.map((item) => (
            <TOCItem
              key={item.url}
              href={item.url}
              onClick={() => setOpen(false)}
              className={
                "relative block rounded-sm py-1.5 text-start text-muted-foreground transition-colors duration-(--duration-press) hover:text-foreground " +
                "focus-visible:outline-2 focus-visible:outline-ring " +
                "data-[active=true]:font-medium data-[active=true]:text-foreground"
              }
              style={{ paddingInlineStart: `${Math.max(0, item.depth - 2) * 12}px` }}
            >
              {item.title}
            </TOCItem>
          ))}
        </nav>
      </CollapsiblePanel>
    </Collapsible>
  );
}
