"use client";

import { ArrowUpRight } from "@astrafoundry/icons/arrow-up-right";
import { BookOpenText } from "@astrafoundry/icons/book-open-text";
import { ChevronDown } from "@astrafoundry/icons/chevron-down";
import { Lightbulb } from "@astrafoundry/icons/lightbulb";
import { useRef, useState, type ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "./navigation.js";
import {
  Popover,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from "./popover.js";
import { Spinner } from "./toggle.js";

export interface ChatSource {
  title: string;
  /** HTTP(S) address, local path, or fragment. */
  href: string;
  /** Publisher name. Defaults to the host of an external link. */
  site?: string;
  description?: string;
}

/** Untrusted tool output can still be read when its URL is unsafe. */
function destination(href: string) {
  if (/^(?:\/(?![/\\])|#|\.\.?\/)/.test(href)) return { href };
  try {
    const url = new URL(href);
    if (url.protocol === "https:" || url.protocol === "http:") {
      return { href: url.href, host: url.hostname.replace(/^www\./, "") };
    }
  } catch {
    return undefined;
  }
}

function SourceTitle({ source }: { source: ChatSource }) {
  const link = destination(source.href);
  const site = source.site ?? link?.host;
  return (
    <span className="flex flex-wrap items-baseline gap-x-2 text-sm font-medium text-foreground [overflow-wrap:anywhere]">
      {link ? (
        <a
          href={link.href}
          target={link.host ? "_blank" : undefined}
          rel={link.host ? "noopener noreferrer" : undefined}
          className="outline-none hover:underline focus-visible:underline underline-offset-4"
        >
          {source.title}
          {link.host && <ArrowUpRight aria-hidden className="ms-0.5 inline size-3.5" />}
        </a>
      ) : (
        source.title
      )}
      {site && <span className="text-xs font-normal text-muted-foreground">{site}</span>}
    </span>
  );
}

export interface ChatCitationProps {
  /** One-based position in the source list. */
  index: number;
  source: ChatSource;
  className?: string;
}

/** An inline reference with a preview on hover, keyboard focus, or tap. */
export function ChatCitation({ index, source, className }: ChatCitationProps) {
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        ref={trigger}
        openOnHover
        delay={150}
        closeDelay={180}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible:not(:active)")) setOpen(true);
        }}
        aria-label={`${index} · ${source.title}`}
        className={cn(
          "mx-0.5 inline-flex min-w-5 items-center justify-center rounded-full bg-flat-face px-1 align-[0.1em] text-xs leading-5 font-medium text-muted-foreground tabular-nums outline-none",
          "hover:text-foreground focus-visible:bg-foreground focus-visible:text-background pointer-coarse:min-w-6 pointer-coarse:leading-6",
          className,
        )}
      >
        {index}
      </PopoverTrigger>
      <PopoverPopup
        initialFocus={false}
        finalFocus={false}
        onKeyDown={(event) => {
          if (event.key === "Escape") trigger.current?.focus({ preventScroll: true });
        }}
        side="top"
        className="max-h-(--available-height) w-[min(20rem,calc(100vw-2rem))] overflow-y-auto p-3.5 [overflow-wrap:anywhere]"
      >
        <PopoverTitle>
          <SourceTitle source={source} />
        </PopoverTitle>
        {source.description && (
          <PopoverDescription className="mt-1 text-[13px]">
            {source.description}
          </PopoverDescription>
        )}
      </PopoverPopup>
    </Popover>
  );
}

interface DisclosureProps {
  label: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

function Disclosure({
  label,
  icon,
  meta,
  children,
  className,
  onOpenChange,
  ...rest
}: DisclosureProps & { icon: ReactNode; meta?: ReactNode; children: ReactNode }) {
  return (
    <Collapsible
      className={cn(
        "min-w-0 text-sm text-muted-foreground [overflow-wrap:anywhere]",
        className,
      )}
      onOpenChange={(next) => onOpenChange?.(next)}
      {...rest}
    >
      <CollapsibleTrigger className="group/summary min-h-8 max-w-full text-start hover:text-foreground focus-visible:underline underline-offset-4">
        {icon}
        <span aria-live="polite">{label}</span>
        {meta != null && <span className="text-xs font-normal tabular-nums">{meta}</span>}
        <ChevronDown
          aria-hidden
          className="size-3.5 shrink-0 transition-transform duration-(--duration-collapse) group-aria-expanded/summary:rotate-180"
        />
      </CollapsibleTrigger>
      <CollapsiblePanel>
        <div className="ps-5 pb-1">{children}</div>
      </CollapsiblePanel>
    </Collapsible>
  );
}

export interface ChatSourcesProps extends DisclosureProps {
  sources: readonly ChatSource[];
}

/** A numbered list in the same order as the references in the answer. */
export function ChatSources({ sources, ...rest }: ChatSourcesProps) {
  if (!sources.length) return null;
  return (
    <Disclosure
      icon={<BookOpenText aria-hidden className="size-3.5 shrink-0" />}
      {...rest}
    >
      <ol className="list-decimal space-y-1 ps-4 marker:text-xs marker:tabular-nums">
        {sources.map((source, index) => (
          <li key={index} className="py-0.5">
            <SourceTitle source={source} />
          </li>
        ))}
      </ol>
    </Disclosure>
  );
}

export interface AgentThoughtProps extends DisclosureProps {
  streaming?: boolean;
  /** Formatted elapsed time. */
  duration?: ReactNode;
  children: ReactNode;
}

/** A user-facing summary whose disclosure stays put as the answer streams. */
export function AgentThought({
  streaming = false,
  duration,
  children,
  ...rest
}: AgentThoughtProps) {
  return (
    <Disclosure
      icon={
        streaming ? (
          <Spinner size="sm" />
        ) : (
          <Lightbulb aria-hidden className="size-3.5 shrink-0" />
        )
      }
      meta={duration}
      {...rest}
    >
      <div aria-busy={streaming} className="leading-relaxed whitespace-pre-wrap">
        {children}
      </div>
    </Disclosure>
  );
}
