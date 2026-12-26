"use client";

import {
  AgentThought,
  ChatCitation,
  ChatMessage,
  ChatSources,
  ChatSuggestions,
} from "@astrafoundry/design/ui";
import { useState } from "react";
import { ren } from "@/lib/avatars/portraits";

const sources = [
  {
    title: "头像工坊",
    href: "/zh/avatars/",
    description: "选择发型、服装和背景，导出头像。",
  },
  {
    title: "ChatMessage",
    href: "/zh/docs/components/chat/",
    description: "为对话双方设置头像。",
  },
] as const;
const questions = ["怎么把头像放到对话里？", "我自己发的消息也能用头像吗？"];

export default function Sources() {
  const [question, setQuestion] = useState(questions[0]);
  return (
    <div className="w-full min-w-0 max-w-lg space-y-3">
      <ChatMessage
        name="Pico"
        avatarSrc={ren.src}
        kind="agent"
        variant="plain"
        animateIn={false}
      >
        <AgentThought label="查看思考摘要">
          先确认头像的导出格式，再核对消息支持的图片属性。
        </AgentThought>
        <p aria-live="polite">
          {question === questions[0] ? (
            <>
              在头像工坊导出 PNG
              <ChatCitation index={1} source={sources[0]} />
              ，把图片地址传给 <code>avatarSrc</code>
            </>
          ) : (
            <>
              可以。在同一条消息上设置 <code>own</code> 和 <code>avatarSrc</code>
            </>
          )}
          <ChatCitation index={2} source={sources[1]} />。
        </p>
        <ChatSources label="2 个来源" sources={sources} />
      </ChatMessage>
      <ChatSuggestions
        label="继续提问"
        suggestions={questions.filter((item) => item !== question)}
        onSelect={setQuestion}
      />
    </div>
  );
}
