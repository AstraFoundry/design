"use client";

import {
  Card,
  ChatComposer,
  ChatMessage,
  ChatThread,
  Checkbox,
  Label,
} from "@astrafoundry/design/ui";
import { Fragment, useEffect, useState } from "react";

function listItems(text: string) {
  const items = text
    .split(/[,，、\n]+/)
    .map((item) => item.trim())
    .filter(Boolean);
  return items.length ? items : [text];
}

type Turn = { text: string; state: "waiting" | "ready" | "stopped" };

export default function PackingList() {
  const [turns, setTurns] = useState<Turn[]>([
    { text: "Camera, film, spare battery", state: "ready" },
  ]);
  const waiting = turns.at(-1)?.state === "waiting";

  function finish(state: "ready" | "stopped") {
    setTurns((items) =>
      items.map((turn) => (turn.state === "waiting" ? { ...turn, state } : turn)),
    );
  }

  useEffect(() => {
    if (!waiting) return;
    const timer = setTimeout(() => finish("ready"), 1800);
    return () => clearTimeout(timer);
  }, [waiting]);

  return (
    <Card className="w-full max-w-lg space-y-4 p-3 sm:p-5">
      <ChatThread
        label="Packing lists"
        busy={waiting}
        jumpToLatestLabel="Jump to latest"
        className="max-h-72"
      >
        {turns.map(({ text, state }, i) => (
          <Fragment key={i}>
            <ChatMessage name="You" kind="person" own animateIn={i > 0}>
              {text}
            </ChatMessage>
            <ChatMessage
              name="Pico"
              role="Packing assistant"
              kind="agent"
              variant="plain"
              animateIn={i > 0}
              typingLabel="Making a list"
            >
              {state === "stopped" ? (
                "Stopped"
              ) : state === "ready" ? (
                <div className="grid gap-2 pt-1">
                  {listItems(text).map((item, j) => (
                    <Label
                      key={j}
                      className="has-[[data-checked]]:text-muted-foreground has-[[data-checked]]:line-through"
                    >
                      <Checkbox />
                      {item}
                    </Label>
                  ))}
                </div>
              ) : null}
            </ChatMessage>
          </Fragment>
        ))}
      </ChatThread>
      <ChatComposer
        label="What to pack"
        placeholder="Separate items with commas"
        defaultValue="Charger, card reader"
        sendLabel="Send"
        onSend={(text) => setTurns([...turns, { text, state: "waiting" }])}
        loading={waiting}
        stopLabel="Stop"
        onStop={() => finish("stopped")}
      />
    </Card>
  );
}
