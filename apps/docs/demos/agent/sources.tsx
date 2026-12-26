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
    title: "Avatar Studio",
    href: "/en/avatars/",
    description: "Pick hair, clothing and a background, then export a portrait.",
  },
  {
    title: "ChatMessage",
    href: "/en/docs/components/chat/",
    description: "Set a portrait for either side of a conversation.",
  },
] as const;
const questions = [
  "How do I use this portrait in chat?",
  "Can my own messages show a portrait?",
];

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
        <AgentThought label="View reasoning summary">
          Checked the export format and the image options available on a message.
        </AgentThought>
        <p aria-live="polite">
          {question === questions[0] ? (
            <>
              Export a PNG in Avatar Studio
              <ChatCitation index={1} source={sources[0]} /> and pass its URL to{" "}
              <code>avatarSrc</code>
            </>
          ) : (
            <>
              Yes. On the same message, set <code>own</code> and <code>avatarSrc</code>
            </>
          )}
          <ChatCitation index={2} source={sources[1]} />.
        </p>
        <ChatSources label="2 sources" sources={sources} />
      </ChatMessage>
      <ChatSuggestions
        label="Follow up"
        suggestions={questions.filter((item) => item !== question)}
        onSelect={setQuestion}
      />
    </div>
  );
}
