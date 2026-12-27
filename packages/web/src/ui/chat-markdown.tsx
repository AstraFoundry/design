"use client";

import { CornerUpLeft } from "@astrafoundry/icons/corner-up-left";
import { useSmoothStreamContent } from "@lobehub/streamdown";
import type { Root, Element } from "hast";
import remend from "remend";
import { useReducedMotion } from "../beui/lib/hooks/use-reduced-motion.js";
import { revealText, stablePrefix, useStreamFade } from "./chat-stream.js";
import { createContext, memo, useContext, useId } from "react";
import Markdown, { defaultUrlTransform, type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "../lib/cn.js";
import { ChatActions } from "./chat-actions.js";
import { ChatCodeBlock, type ChatCodeBlockLabels } from "./chat-code-block.js";
import { ChatImage, type ChatImageLabels } from "./chat-image.js";
import { Checkbox } from "./choice.js";

export {
  ChatCodeBlock,
  type ChatCodeBlockLabels,
  type ChatCodeBlockProps,
} from "./chat-code-block.js";

export interface ChatMarkdownProps {
  children: string;
  /** Pass the full reply so far, including any unfinished code fence. */
  streaming?: boolean;
  codeLabels?: ChatCodeBlockLabels;
  imageLabels?: Partial<ChatImageLabels>;
  tableCopyLabels?: Pick<ChatCodeBlockLabels, "copy" | "copied" | "copyError">;
  footnoteLabel?: string;
  footnoteBackLabel?: string;
  className?: string;
}

// Stable renderers preserve code wrapping, scroll position and open image previews
// while the parent appends text or passes new translations.
const Reply = createContext<ChatMarkdownProps & { prefix: string; from: number }>({
  children: "",
  prefix: "",
  from: Infinity,
});
const InLink = createContext(false);
const TaskLabel = createContext<string | undefined>(undefined);

// Mark only text near the open end. The original HAST positions are still
// available for copying tables, and each fenced block owns its own reveal.
function markTail(from: number, source: string) {
  return () => {
    function visit(parent: Root | Element) {
      parent.children.forEach((child, i) => {
        if (child.type === "element" && child.tagName !== "pre") {
          if ((child.position?.end.offset ?? Infinity) > from) visit(child);
        }
        if (child.type !== "text") return;
        let at = child.position?.start.offset;
        if (at === undefined || at + child.value.length <= from || !child.value.trim())
          return;
        if (parent.type === "element" && parent.tagName === "code") {
          at += source.slice(at).match(/^`+ ?/)?.[0].length ?? 0;
        }
        parent.children[i] = {
          type: "element",
          tagName: "span",
          properties: { dataChatOffset: at },
          children: [child],
        };
      });
    }
    return visit;
  };
}

const components: Components = {
  span: function Text({ node, children }) {
    const at = node?.properties.dataChatOffset;
    const { from } = useContext(Reply);
    return typeof at === "number" && typeof children === "string"
      ? revealText(children, at, from)
      : children;
  },
  pre: function Code({ node }) {
    const { codeLabels, streaming, children: source } = useContext(Reply);
    const code = node?.children[0];
    if (code?.type !== "element") return null;
    const text = code.children[0];
    const language = String(code.properties.className ?? "").match(
      /^language-(\S+)/,
    )?.[1];
    return (
      <ChatCodeBlock
        language={language}
        labels={codeLabels}
        streaming={streaming && (node?.position?.end.offset ?? Infinity) >= source.length}
      >
        {text?.type === "text" ? text.value.replace(/\n$/, "") : ""}
      </ChatCodeBlock>
    );
  },
  code: ({ children }) => (
    <code className="rounded bg-flat-face px-1 py-0.5 font-mono text-[0.925em]">
      {children}
    </code>
  ),
  img: function Image({ src, alt = "", title }) {
    const { imageLabels } = useContext(Reply);
    const linked = useContext(InLink);
    if (typeof src !== "string" || !src) return alt;
    if (linked) {
      return (
        <img
          src={src}
          alt={alt}
          title={title}
          loading="lazy"
          className="max-w-full rounded-lg"
        />
      );
    }
    return <ChatImage src={src} alt={alt} title={title} labels={imageLabels} />;
  },
  a: function Link({ node, href, children, ...props }) {
    const { prefix } = useContext(Reply);
    if (!href) return children;
    const external = /^https?:/i.test(href);
    return (
      <a
        {...props}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        aria-describedby={
          node?.properties.dataFootnoteRef ? prefix + "footnote-label" : undefined
        }
        className="underline decoration-current/35 underline-offset-4 outline-none hover:decoration-current focus-visible:decoration-current focus-visible:decoration-2"
      >
        {node?.properties.dataFootnoteBackref != null && (
          <CornerUpLeft aria-hidden className="inline size-3.5 rtl:-scale-x-100" />
        )}
        <InLink value>{children}</InLink>
      </a>
    );
  },
  h2: function Heading({ children, className, id }) {
    const { prefix } = useContext(Reply);
    return (
      <h2 id={id && prefix + id} className={className}>
        {children}
      </h2>
    );
  },
  li: function Item({ children, className, id }) {
    const label = useId();
    if (className !== "task-list-item") return <li id={id}>{children}</li>;
    return (
      <li id={label} className="list-none">
        <TaskLabel value={label}>{children}</TaskLabel>
      </li>
    );
  },
  input: function Task({ checked }) {
    const label = useContext(TaskLabel);
    return (
      <Checkbox
        aria-labelledby={label}
        checked={checked}
        disabled
        className="-ms-5 me-1 size-4 align-middle data-disabled:opacity-100"
      />
    );
  },
  table: function Table({ node, children }) {
    const { children: source, tableCopyLabels: labels } = useContext(Reply);
    const position = node?.position;
    return (
      <div
        tabIndex={0}
        className="group/table max-w-full overflow-x-auto overscroll-x-contain outline-none focus-visible:[scrollbar-color:var(--muted-foreground)_transparent]"
      >
        <div className="relative w-fit min-w-full">
          <table
            className={cn(
              "w-full border-collapse text-start tabular-nums wrap-break-word",
              "[&_tr:not(:last-child)]:material-groove-b [&_thead]:material-groove-b",
              "[&_th]:h-10 [&_th]:px-1.5 [&_th]:text-start [&_th]:text-xs [&_th]:font-medium [&_th]:text-muted-foreground [&_th:last-child]:pe-10",
              "[&_td]:min-w-[9ch] [&_td]:max-w-[40ch] [&_td]:p-1.5 [&_td]:align-top",
            )}
          >
            {children}
          </table>
          {position && (
            <ChatActions
              className={cn(
                "absolute end-0 top-1 [&_[role=status]]:sr-only",
                "pointer-fine:opacity-0 group-hover/table:opacity-100 group-focus-within/table:opacity-100",
                "[&_button:focus-visible]:bg-flat-face-hover [&_button:focus-visible]:outline-none",
              )}
              copy={{
                text: source.slice(position.start.offset, position.end.offset),
                label: labels?.copy ?? "Copy table",
                copiedLabel: labels?.copied ?? "Copied",
                errorLabel: labels?.copyError ?? "Copy failed",
              }}
            />
          )}
        </div>
      </div>
    );
  },
};

/** GitHub-flavored Markdown for a reply. Raw HTML is never mounted. */
export const ChatMarkdown = memo(function ChatMarkdown({
  className,
  footnoteLabel,
  footnoteBackLabel,
  ...reply
}: ChatMarkdownProps) {
  const prefix = useId() + "-";
  const reduce = useReducedMotion();
  const active = !!reply.streaming && !reduce;
  const buffered = useSmoothStreamContent(reply.children, { enabled: active });
  const shown =
    active && reply.children.startsWith(buffered)
      ? stablePrefix(buffered, reply.children)
      : reply.children;
  const { root, from } = useStreamFade<HTMLDivElement>(shown, active);
  const content = reply.streaming
    ? remend(shown, { pendingInlineMarkers: true, linkMode: "text-only" })
    : shown;
  return (
    <div
      ref={root}
      aria-busy={reply.streaming}
      className={cn(
        "flex min-w-0 max-w-full flex-col gap-3 text-sm leading-6 wrap-anywhere",
        "[&_h1]:text-lg [&_h2]:text-base [&_:is(h1,h2,h3,h4,h5,h6)]:font-semibold [&_strong]:font-semibold",
        "[&_ol]:list-decimal [&_ul]:list-disc [&_:is(ol,ul)]:space-y-1 [&_:is(ol,ul)]:ps-5 [&_li]:space-y-1",
        "[&_blockquote]:space-y-2 [&_blockquote]:border-s-2 [&_blockquote]:border-current/20 [&_blockquote]:ps-3 [&_blockquote]:text-muted-foreground",
        "[&_hr]:material-groove [&_hr]:h-px [&_hr]:border-0 [&_.footnotes]:text-xs [&_.footnotes]:text-muted-foreground",
        className,
      )}
    >
      <Reply value={{ ...reply, children: shown, prefix, from }}>
        <Markdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={Number.isFinite(from) ? [markTail(from, content)] : undefined}
          remarkRehypeOptions={{
            clobberPrefix: prefix,
            footnoteLabel,
            footnoteBackLabel,
            footnoteBackContent: (_, index) => (index > 1 ? String(index) : ""),
          }}
          components={components}
          skipHtml
          urlTransform={(url, key) => {
            if (/^[/\\]{2}/.test(url)) return "";
            if (key === "href" && /^mailto:/i.test(url)) return url;
            if (/^[^/?#]*:/.test(url) && !/^https?:\/\//i.test(url)) return "";
            return defaultUrlTransform(url);
          }}
        >
          {content}
        </Markdown>
      </Reply>
    </div>
  );
});
