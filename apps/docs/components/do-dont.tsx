"use client";

import { Check } from "@astrafoundry/design/icons/check";
import { X } from "@astrafoundry/design/icons/x";
import type { ReactNode } from "react";
import { UI } from "@/lib/i18n-ui";
import { useDocsLang } from "./lang";

export interface DoDontProps {
  doLabel?: string;
  dontLabel?: string;
  /** What to do, with an optional live example in `doExample`. */
  do: ReactNode;
  dont: ReactNode;
  doExample?: ReactNode;
  dontExample?: ReactNode;
}

/** A rule beside the habit it replaces. */
export function DoDont({
  doLabel,
  dontLabel,
  do: doText,
  dont,
  doExample,
  dontExample,
}: DoDontProps) {
  const t = UI[useDocsLang()];

  const column = (ok: boolean, label: string, text: ReactNode, example?: ReactNode) => (
    <div className="flex h-full flex-col overflow-hidden rounded-continuous-2xl border border-border bg-card">
      <div
        aria-hidden
        className={`h-px w-full ${ok ? "bg-success/45" : "bg-danger/45"}`}
      />
      {example ? (
        <div className="bg-dot-grid flex min-h-36 items-center justify-center gap-3 border-b border-border bg-canvas p-6">
          {example}
        </div>
      ) : null}
      <div className="flex flex-1 gap-2.5 p-4 text-start text-sm">
        <span
          className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-border bg-flat-face ${
            ok ? "text-success" : "text-danger"
          }`}
        >
          {ok ? (
            <Check aria-hidden className="size-3" />
          ) : (
            <X aria-hidden className="size-3" />
          )}
        </span>
        <div className="min-w-0">
          <p className="font-medium text-foreground">{label}</p>
          <div className="mt-0.5 text-pretty text-muted-foreground">{text}</div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="not-prose my-6 grid items-stretch gap-4 sm:grid-cols-2">
      {column(true, doLabel ?? t.doLabel, doText, doExample)}
      {column(false, dontLabel ?? t.dontLabel, dont, dontExample)}
    </div>
  );
}
