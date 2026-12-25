"use client";

import { IconButton, ScrollArea, Tooltip } from "@astrafoundry/design/ui";
import { Check } from "@astrafoundry/icons/check";
import { Copy } from "@astrafoundry/icons/copy";
import { WrapText } from "@astrafoundry/icons/wrap-text";
import { useEffect, useRef, useState, type ComponentProps } from "react";
import { UI } from "@/lib/i18n-ui";
import { useDocsLang } from "./lang";

export interface CodeBlockProps extends ComponentProps<"pre"> {
  /**
   * `card` (the default) is a block in running text: a card with a
   * hairline. `flush` fills its container, as the code view of a demo.
   */
  variant?: "card" | "flush";
  /**
   * Where the wrap and copy buttons go. `overlay` (the default) floats them
   * at the block's top end (or inline in the header when `title` is set); a
   * container with its own toolbar renders CodeActions and passes `none`.
   */
  actions?: "overlay" | "none";
  /** Wrap long lines, when the actions live elsewhere. */
  wrap?: boolean;
  /** Optional title from a fenced code block's `title="..."` meta. */
  title?: string;
  /** Forwarded by fumadocs `noCopy` meta to hide copy/wrap controls. */
  allowCopy?: boolean | string;
}

/** The wrap-lines and copy buttons of a code block. */
export function CodeActions({
  wrap,
  onWrapChange,
  getText,
}: {
  wrap: boolean;
  onWrapChange: (wrap: boolean) => void;
  getText: () => string;
}) {
  const t = UI[useDocsLang()];
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getText());
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex items-center gap-1">
      <Tooltip content={wrap ? t.unwrap : t.wrap}>
        <IconButton
          label={wrap ? t.unwrap : t.wrap}
          variant="ghost"
          size="sm"
          aria-pressed={wrap}
          className="aria-pressed:bg-flat-face-pressed aria-pressed:text-foreground"
          onClick={() => onWrapChange(!wrap)}
        >
          <WrapText aria-hidden />
        </IconButton>
      </Tooltip>
      <Tooltip content={copied ? t.copied : t.copy}>
        <IconButton
          label={copied ? t.copied : t.copy}
          variant="ghost"
          size="sm"
          onClick={handleCopy}
        >
          {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
        </IconButton>
      </Tooltip>
    </div>
  );
}

/**
 * A highlighted code block. Its scrollbars float and show only while it
 * scrolls. Fences with `title="..."` render a clean header bar with the
 * actions at the end; untitled blocks show them at the top end on hover or
 * focus.
 */
export function CodeBlock({
  children,
  className,
  variant = "card",
  actions = "overlay",
  wrap: wrapProp,
  title,
  allowCopy,
  ...rest
}: CodeBlockProps) {
  const ref = useRef<HTMLPreElement>(null);
  const [wrapState, setWrap] = useState(false);
  const wrap = wrapProp ?? wrapState;
  const flush = variant === "flush";
  const showActions =
    actions === "overlay" && allowCopy !== false && allowCopy !== "false";
  const hasHeader = !flush && Boolean(title);

  return (
    <div
      className={
        "group not-prose relative " +
        (flush
          ? "bg-card"
          : "my-5 overflow-hidden rounded-continuous-xl border border-border bg-card")
      }
    >
      {hasHeader ? (
        <div className="flex items-center justify-between gap-3 border-b border-border ps-4 pe-2 py-1.5">
          <span className="truncate text-start font-mono text-xs text-muted-foreground">
            {title}
          </span>
          {showActions ? (
            <CodeActions
              wrap={wrap}
              onWrapChange={setWrap}
              getText={() => ref.current?.textContent ?? ""}
            />
          ) : null}
        </div>
      ) : null}
      {showActions && !hasHeader ? (
        <div className="flex justify-end px-2 pt-2 -mb-2 [@media(hover:hover)]:absolute [@media(hover:hover)]:top-2.5 [@media(hover:hover)]:end-2.5 [@media(hover:hover)]:z-20 [@media(hover:hover)]:m-0 [@media(hover:hover)]:rounded-lg [@media(hover:hover)]:bg-card/95 [@media(hover:hover)]:p-0.5 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:shadow-[0_0_0_1px_var(--border)] [@media(hover:hover)]:backdrop-blur-xs [@media(hover:hover)]:transition-opacity [@media(hover:hover)]:duration-(--duration-press) [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:focus-within:opacity-100 [&_button]:size-7 [&_svg]:size-3.5">
          <CodeActions
            wrap={wrap}
            onWrapChange={setWrap}
            getText={() => ref.current?.textContent ?? ""}
          />
        </div>
      ) : null}
      <ScrollArea viewportClassName={flush ? "max-h-[32rem]" : "max-h-[36rem]"}>
        <pre
          ref={ref}
          className={
            "shiki m-0 px-5 py-4 text-start font-mono text-[13px] leading-relaxed [&_code]:font-mono " +
            (showActions && !hasHeader ? "[@media(hover:hover)]:pe-24 " : "") +
            (wrap ? "whitespace-pre-wrap break-words" : "w-max min-w-full") +
            " " +
            (className ?? "")
          }
          {...rest}
        >
          {children}
        </pre>
      </ScrollArea>
    </div>
  );
}
