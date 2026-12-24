"use client";

import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { useSchemeClass } from "./scheme.js";
import { inlineLinkClasses, popupClasses } from "./styles.js";

function hostnameFrom(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function isExternalUrl(url: string): boolean {
  return /^https?:\/\//i.test(url);
}

export interface LinkPreviewProps {
  /** Destination URL for both the inline link and the preview card. */
  href: string;
  /** Inline link text rendered inside running prose. */
  children: ReactNode;
  /** Page title shown inside the hover preview card. */
  title?: string;
  /** Short page description shown inside the hover preview card. */
  description?: string;
  /** Display hostname in the card header; defaults to the URL's hostname. */
  site?: string;
  /** Optional favicon image URL displayed beside the link and in the card header. */
  favicon?: string;
  /** Show the favicon inline before the link text when `favicon` is provided. */
  showInlineFavicon?: boolean;
  /** Open the destination in a new tab; defaults to true for http(s) URLs. */
  external?: boolean;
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
 * An inline link with a raised preview card (site, title, description) on
 * hover or focus, modeled after stvlynn/stv. When neither `title` nor
 * `description` is provided, renders a plain styled link with no empty card.
 */
export function LinkPreview({
  href,
  children,
  title,
  description,
  site,
  favicon,
  showInlineFavicon = true,
  external,
  delay = 450,
  closeDelay = 220,
  side = "bottom",
  align = "center",
  sideOffset = 8,
  alignOffset,
  className,
  popupClassName,
}: LinkPreviewProps) {
  const scheme = useSchemeClass();
  const isExternal = external ?? isExternalUrl(href);
  const linkProps = isExternal
    ? ({ target: "_blank", rel: "noopener noreferrer" } as const)
    : ({} as const);
  const host = site ?? hostnameFrom(href);
  const hasPreview = Boolean(title || description);

  const inlineContent = (
    <>
      {favicon && showInlineFavicon ? (
        <img
          src={favicon}
          alt=""
          aria-hidden="true"
          width={16}
          height={16}
          className="me-[0.32em] inline-block size-[1.05em] rounded-continuous-[5px] bg-substrate-focus object-contain p-[2px] align-[-0.18em] shadow-[inset_0_0_0_1px_rgb(19_29_50/0.1),0_1px_1px_rgb(19_29_50/0.05)]"
        />
      ) : null}
      {children}
    </>
  );

  if (!hasPreview) {
    return (
      <a href={href} className={cn(inlineLinkClasses, className)} {...linkProps}>
        {inlineContent}
      </a>
    );
  }

  return (
    <BasePreviewCard.Root>
      <BasePreviewCard.Trigger
        href={href}
        delay={delay}
        closeDelay={closeDelay}
        className={cn(inlineLinkClasses, className)}
        {...linkProps}
      >
        {inlineContent}
      </BasePreviewCard.Trigger>
      <BasePreviewCard.Portal>
        <BasePreviewCard.Positioner
          className="z-50"
          side={side}
          align={align}
          sideOffset={sideOffset}
          alignOffset={alignOffset}
        >
          <BasePreviewCard.Popup
            data-material="raised"
            className={cn(
              scheme,
              popupClasses,
              "w-[min(340px,calc(100vw-24px))] rounded-continuous-[22px] p-1",
              popupClassName,
            )}
          >
            <a
              href={href}
              tabIndex={-1}
              className="group/preview flex flex-col gap-1 rounded-continuous-[18px] px-3 pt-2.5 pb-3 text-foreground no-underline transition-colors duration-(--duration-press) ease-out hover:bg-flat-face"
              {...linkProps}
            >
              <span className="flex min-w-0 items-center gap-1.5 text-xs leading-4 text-muted-foreground">
                {favicon ? (
                  <img
                    src={favicon}
                    alt=""
                    aria-hidden="true"
                    width={16}
                    height={16}
                    className="size-4 shrink-0 rounded-[4px] bg-substrate-focus object-contain p-0.5"
                  />
                ) : null}
                <span className="truncate">{host}</span>
              </span>
              {title ? (
                <span className="line-clamp-2 text-[15px] leading-[1.4] font-semibold text-pretty text-foreground transition-colors duration-(--duration-toggle) ease-out group-hover/preview:text-accent-foreground">
                  {title}
                </span>
              ) : null}
              {description ? (
                <span className="line-clamp-3 text-[13px] leading-[1.6] text-pretty text-muted-foreground [overflow-wrap:anywhere]">
                  {description}
                </span>
              ) : null}
            </a>
          </BasePreviewCard.Popup>
        </BasePreviewCard.Positioner>
      </BasePreviewCard.Portal>
    </BasePreviewCard.Root>
  );
}
