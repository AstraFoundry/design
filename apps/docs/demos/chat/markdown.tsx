"use client";

import { ChatMessage } from "@astrafoundry/design/ui";
import { ChatMarkdown } from "@astrafoundry/design/ui/chat-markdown";
import { ren } from "@/lib/avatars/portraits";

const reply = [
  "### Where should the title go?",
  "Set the title **below the artwork**. Keep the type size consistent and sample the background from each painting.",
  "",
  "| Cover | Base | Title |",
  "| --- | --- | --- |",
  "| Meadow | `#474B1F` | `#FFF2C8` |",
  "| Waves | `#C9D6DA` | `#142B37` |",
  "",
  "Use `clamp()` to scale the title with its container.",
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
        <ChatMarkdown>{reply}</ChatMarkdown>
      </ChatMessage>
    </div>
  );
}
