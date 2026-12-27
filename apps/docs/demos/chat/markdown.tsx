"use client";

import { ChatMessage, Reveal, Slider } from "@astrafoundry/design/ui";
import { ChatMarkdown } from "@astrafoundry/design/ui/chat-markdown";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { useDocsLang } from "@/components/lang";
import { mina, ren } from "@/lib/avatars/portraits";
import { markdownLabels } from "./labels";
import { useReply } from "./use-reply";

function titleSize(width: number) {
  return Math.min(48, Math.max(24, width / 20));
}

function reply(zh: boolean) {
  return [
    zh
      ? "让**字号**跟着屏宽变化。用 `5vw` 取视口宽度的 5%，再用 `clamp()` 把字号限制在 24 到 48px 之间。"
      : "Set the **font size** to 5% of the viewport width (`5vw`). Use `clamp()` to keep it between 24px and 48px.",
    "",
    zh ? "| 屏宽 | 5vw | 字号 |" : "| Viewport | 5vw | Font size |",
    "| --- | --- | --- |",
    ...[360, 720, 1280].map(
      (width) => `| ${width}px | ${width / 20}px | ${titleSize(width)}px |`,
    ),
    "",
    "```css",
    ".book-title {",
    "  font-size: clamp(",
    "    24px, 5vw, 48px",
    "  );",
    "}",
    "```",
  ].join("\n");
}

function TitlePreview({ zh }: { zh: boolean }) {
  const [width, setWidth] = useState(720);
  const size = titleSize(width);

  return (
    <Reveal className="mt-3 grid gap-1">
      <div className="flex flex-wrap justify-between gap-x-2 text-xs text-muted-foreground tabular-nums">
        <span>
          {zh ? "模拟屏宽" : "Viewport"} {width}px
        </span>
        <output>
          {zh ? "字号" : "Font size"} {size}px
        </output>
      </div>
      <Slider
        aria-label={zh ? "模拟屏宽（像素）" : "Viewport width in pixels"}
        min={320}
        max={1280}
        step={20}
        value={width}
        onValueChange={(value) => setWidth(Array.isArray(value) ? value[0] : value)}
      />
      <p
        className="grid min-h-16 place-items-center text-center font-display leading-tight text-balance text-foreground"
        style={{ fontSize: size }}
      >
        {zh ? "风的形状" : "The Shape of Wind"}
      </p>
    </Reveal>
  );
}

export default function MarkdownReply() {
  const zh = useDocsLang() === "zh";
  const preview = useRef(null);
  const inView = useInView(preview, { once: true, amount: 0.15 });
  const { text, streaming, done } = useReply(reply(zh), inView);

  return (
    <div ref={preview} className="w-full min-w-0 max-w-xl space-y-5">
      <ChatMessage
        name={zh ? "我" : "You"}
        kind="person"
        avatarSrc={mina.src}
        animateIn={false}
        own
      >
        {zh
          ? "《风的形状》的书名在手机上显得太大，放到电脑上又太小。CSS 怎么写？"
          : "The title of The Shape of Wind looks huge on my phone and tiny on my laptop. How can I fix that in CSS?"}
      </ChatMessage>
      <div className="min-h-[36rem] sm:min-h-[33rem]">
        <ChatMessage
          name="Pico"
          kind="agent"
          avatarSrc={ren.src}
          animateIn={false}
          variant="plain"
          typingLabel={zh ? "正在回复" : "Responding"}
          after={done && <TitlePreview zh={zh} />}
        >
          {text && (
            <ChatMarkdown {...(zh ? markdownLabels : {})} streaming={streaming}>
              {text}
            </ChatMarkdown>
          )}
        </ChatMessage>
      </div>
    </div>
  );
}
