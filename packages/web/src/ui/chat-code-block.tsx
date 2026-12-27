"use client";

import { WrapText } from "@astrafoundry/icons/wrap-text";
import { useDeferredValue, useEffect, useMemo, useState, type ReactNode } from "react";
import type { HighlighterCore } from "shiki/core";
import { cn } from "../lib/cn.js";
import { revealText, useStreamFade } from "./chat-stream.js";
import { ChatActions } from "./chat-actions.js";
import { IconButton } from "./icon-button.js";
import { Tooltip } from "./popover.js";

export interface ChatCodeBlockLabels {
  /** Title for a fence without a language. */
  language?: string;
  copy?: string;
  copied?: string;
  copyError?: string;
  wrap?: string;
  unwrap?: string;
}

export interface ChatCodeBlockProps {
  children: string;
  language?: string;
  filename?: string;
  streaming?: boolean;
  defaultWrap?: boolean;
  labels?: ChatCodeBlockLabels;
  className?: string;
}

// Explicit imports keep the full Shiki bundle and its WASM engine out of chat.
const grammars = {
  css: () => import("shiki/langs/css.mjs"),
  diff: () => import("shiki/langs/diff.mjs"),
  go: () => import("shiki/langs/go.mjs"),
  html: () => import("shiki/langs/html.mjs"),
  java: () => import("shiki/langs/java.mjs"),
  javascript: () => import("shiki/langs/javascript.mjs"),
  json: () => import("shiki/langs/json.mjs"),
  jsx: () => import("shiki/langs/jsx.mjs"),
  python: () => import("shiki/langs/python.mjs"),
  rust: () => import("shiki/langs/rust.mjs"),
  shellscript: () => import("shiki/langs/shellscript.mjs"),
  sql: () => import("shiki/langs/sql.mjs"),
  tsx: () => import("shiki/langs/tsx.mjs"),
  typescript: () => import("shiki/langs/typescript.mjs"),
  yaml: () => import("shiki/langs/yaml.mjs"),
};

type Grammar = keyof typeof grammars;
const aliases = new Map<string, Grammar>([
  ["js", "javascript"],
  ["ts", "typescript"],
  ["py", "python"],
  ["rs", "rust"],
  ["yml", "yaml"],
  ["bash", "shellscript"],
  ["sh", "shellscript"],
  ["shell", "shellscript"],
  ["zsh", "shellscript"],
]);

async function createHighlighter() {
  const [{ createHighlighterCore }, { createJavaScriptRegexEngine }, light, dark] =
    await Promise.all([
      import("shiki/core"),
      import("shiki/engine/javascript"),
      import("shiki/themes/github-light-high-contrast.mjs"),
      import("shiki/themes/github-dark-high-contrast.mjs"),
    ]);
  return createHighlighterCore({
    engine: createJavaScriptRegexEngine({ forgiving: true }),
    themes: [light.default, dark.default],
    langs: [],
  });
}

let engine: Promise<HighlighterCore> | undefined;
async function loadGrammar(lang: Grammar) {
  const [highlighter, grammar] = await Promise.all([
    (engine ??= createHighlighter()),
    grammars[lang](),
  ]);
  if (!highlighter.getLoadedLanguages().includes(lang)) {
    await highlighter.loadLanguage(grammar.default);
  }
  return { highlighter, lang };
}

function highlight(
  highlighter: HighlighterCore,
  lang: Grammar,
  code: string,
  from: number,
) {
  const lines = highlighter.codeToTokensWithThemes(code, {
    lang,
    themes: { light: "github-light-high-contrast", dark: "github-dark-high-contrast" },
    tokenizeMaxLineLength: 4096,
  });
  const output: ReactNode[] = [];
  let offset = 0;
  for (const line of lines) {
    for (const token of line) {
      // Use the original gaps, including empty lines and CRLFs.
      if (token.offset > offset) output.push(code.slice(offset, token.offset));
      const { light, dark } = token.variants;
      const color =
        light?.color && dark?.color
          ? `light-dark(${light.color}, ${dark.color})`
          : undefined;
      output.push(
        <span key={token.offset} style={{ color }}>
          {revealText(token.content, token.offset, from)}
        </span>,
      );
      offset = token.offset + token.content.length;
    }
  }
  output.push(code.slice(offset));
  return output;
}

function useCode(code: string, language: string, streaming: boolean, from: number) {
  const name = language.trim().toLowerCase();
  const lang =
    aliases.get(name) ?? (Object.hasOwn(grammars, name) ? (name as Grammar) : undefined);
  const [loaded, setLoaded] = useState<Awaited<ReturnType<typeof loadGrammar>>>();

  useEffect(() => {
    if (!lang) return;
    let current = true;
    loadGrammar(lang)
      .then((result) => {
        if (current) setLoaded(result);
      })
      .catch(() => {
        // The source stays readable if a grammar chunk fails to load.
      });
    return () => {
      current = false;
    };
  }, [lang]);

  // Render every chunk immediately. Only re-tokenize after a complete line arrives.
  const prefix = useDeferredValue(
    streaming ? code.slice(0, code.lastIndexOf("\n") + 1) : code,
  );
  const tokens = useMemo(() => {
    if (!loaded || loaded.lang !== lang || !prefix || prefix.length > 50_000) return;
    try {
      return highlight(loaded.highlighter, lang, prefix, from);
    } catch {
      return;
    }
  }, [loaded, lang, prefix, from]);
  return tokens && code.startsWith(prefix) ? (
    <>
      {tokens}
      {revealText(code.slice(prefix.length), prefix.length, from)}
    </>
  ) : (
    revealText(code, 0, from)
  );
}

/** A code fence with a language title, line wrapping and exact-source copying. */
export function ChatCodeBlock({
  children,
  language = "",
  filename,
  streaming = false,
  defaultWrap = false,
  labels = {},
  className,
}: ChatCodeBlockProps) {
  const { root, from } = useStreamFade<HTMLPreElement>(children, streaming);
  const source = useCode(children, language, streaming, from);
  const [wrap, setWrap] = useState(defaultWrap);
  const title = language.trim() || labels.language || "Code";
  const wrapLabel = wrap
    ? (labels.unwrap ?? "Unwrap lines")
    : (labels.wrap ?? "Wrap lines");

  return (
    <figure
      aria-label={filename || title}
      className={cn(
        "not-prose m-0 min-w-0 max-w-full rounded-continuous-xl bg-flat-face text-foreground",
        className,
      )}
    >
      <figcaption className="flex items-center gap-2 py-1 ps-4 pe-2 text-xs text-muted-foreground underline-offset-4 has-[+pre:focus-visible]:underline">
        {filename && (
          <span className="truncate font-mono text-foreground">{filename}</span>
        )}
        <span className="min-w-0 truncate font-medium">{title}</span>
        <ChatActions
          className="ms-auto shrink-0 justify-end [&_button:focus-visible]:bg-flat-face-hover [&_button:focus-visible]:outline-transparent forced-colors:[&_button:focus-visible]:outline-[Highlight]"
          copy={{
            text: children,
            label: labels.copy ?? "Copy code",
            copiedLabel: labels.copied ?? "Copied",
            errorLabel: labels.copyError ?? "Copy failed",
          }}
        >
          <Tooltip content={wrapLabel}>
            <IconButton
              label={wrapLabel}
              variant="ghost"
              size="sm"
              aria-pressed={wrap}
              className="aria-pressed:bg-flat-face-pressed aria-pressed:text-foreground"
              onClick={() => setWrap(!wrap)}
            >
              <WrapText aria-hidden />
            </IconButton>
          </Tooltip>
        </ChatActions>
      </figcaption>
      <pre
        ref={root}
        dir="ltr"
        tabIndex={wrap ? undefined : 0}
        aria-busy={streaming}
        className={cn(
          "m-0 overflow-x-auto overscroll-x-contain px-4 pb-3 text-start font-mono text-[13px] leading-relaxed focus-visible:outline-transparent forced-colors:focus-visible:outline-[Highlight]",
          wrap ? "whitespace-pre-wrap wrap-anywhere" : "whitespace-pre",
        )}
      >
        <code className="font-mono">{source}</code>
      </pre>
    </figure>
  );
}
