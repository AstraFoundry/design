"use client";

import { ChatMessage } from "@astrafoundry/design/ui";
import { ChatMarkdown } from "@astrafoundry/design/ui/chat-markdown";
import { ren } from "@/lib/avatars/portraits";
import { markdownLabels } from "./labels";

const reply = [
  "### 标题怎么排？",
  "建议把**标题放在画面下方**，两张封面共用一套字号，底色从画里取。",
  "",
  "| 封面 | 底色 | 标题 |",
  "| --- | --- | --- |",
  "| 草地 | `#474B1F` | `#FFF2C8` |",
  "| 海浪 | `#C9D6DA` | `#142B37` |",
  "",
  "用 `clamp()` 让标题随容器宽度变化。",
  "```css",
  ".cover h1 {",
  "  font-size: clamp(",
  "    24px, 6cqi, 48px",
  "  );",
  "  line-height: 1.15;",
  "  text-wrap: balance;",
  "}",
  "```",
].join("\n");

export default function MarkdownReply() {
  return (
    <div className="w-full max-w-xl">
      <ChatMessage name="Pico" kind="agent" avatarSrc={ren.src} variant="plain">
        <ChatMarkdown {...markdownLabels}>{reply}</ChatMarkdown>
      </ChatMessage>
    </div>
  );
}
