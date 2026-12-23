"use client";

import { Check } from "@astrafoundry/design/icons/check";
import { Copy } from "@astrafoundry/design/icons/copy";
import { Tooltip } from "@astrafoundry/design/ui";
import { useEffect, useRef, useState } from "react";
import { UI } from "@/lib/i18n-ui";
import { useDocsLang } from "./lang";

/** A row of color tokens, each shown in both light and dark schemes with click-to-copy. */
export function TokenSwatches({ names }: { names: string[] }) {
  const t = UI[useDocsLang()];
  const [copiedName, setCopiedName] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy(name: string) {
    const token = `--${name}`;
    try {
      await navigator.clipboard.writeText(token);
      setCopiedName(name);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setCopiedName((current) => (current === name ? null : current));
      }, 1200);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  }

  return (
    <div className="not-prose my-6 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 lg:grid-cols-3">
      {names.map((name) => {
        const isCopied = copiedName === name;
        const token = `--${name}`;
        const label = isCopied ? `${t.copied}: ${token}` : `${t.copyToken}: ${token}`;

        return (
          <Tooltip key={name} content={isCopied ? t.copied : t.copyToken}>
            <button
              type="button"
              onClick={() => void handleCopy(name)}
              aria-label={label}
              className="group flex w-full min-w-0 cursor-pointer flex-col overflow-hidden rounded-continuous-2xl border border-border bg-card text-start transition-colors duration-(--duration-press) hover:border-foreground/25 focus-visible:outline-2 focus-visible:outline-ring"
            >
              <div className="grid w-full grid-cols-2 border-b border-border text-[10px] font-medium text-muted-foreground">
                <span className="border-e border-border px-2.5 py-1 text-start">
                  {t.lightScheme}
                </span>
                <span className="px-2.5 py-1 text-start">{t.darkScheme}</span>
              </div>
              <div className="grid h-16 w-full grid-cols-2">
                <div className="light bg-background">
                  <div
                    className="size-full border-e border-[var(--image-outline)] shadow-[inset_0_0_0_1px_var(--image-outline)]"
                    style={{ background: `var(${token})` }}
                  />
                </div>
                <div className="dark bg-background">
                  <div
                    className="size-full shadow-[inset_0_0_0_1px_var(--image-outline)]"
                    style={{ background: `var(${token})` }}
                  />
                </div>
              </div>
              <div className="flex w-full min-w-0 items-center justify-between gap-1.5 px-2.5 py-2 font-mono text-[11px]">
                <span className="min-w-0 truncate text-muted-foreground group-hover:text-foreground">
                  {token}
                </span>
                <span
                  aria-hidden
                  className={`flex shrink-0 items-center transition-opacity duration-(--duration-press) ${
                    isCopied
                      ? "text-success opacity-100"
                      : "text-faint opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
                  }`}
                >
                  {isCopied ? (
                    <Check className="size-3.5" />
                  ) : (
                    <Copy className="size-3.5" />
                  )}
                </span>
              </div>
            </button>
          </Tooltip>
        );
      })}
    </div>
  );
}
