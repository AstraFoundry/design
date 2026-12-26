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
    { text: "相机、胶卷、备用电池", state: "ready" },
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
        label="行李清单"
        busy={waiting}
        jumpToLatestLabel="回到最新消息"
        className="max-h-72"
      >
        {turns.map(({ text, state }, i) => (
          <Fragment key={i}>
            <ChatMessage name="我" kind="person" own animateIn={i > 0}>
              {text}
            </ChatMessage>
            <ChatMessage
              name="Pico"
              role="打包助手"
              kind="agent"
              variant="plain"
              animateIn={i > 0}
              typingLabel="正在整理清单"
            >
              {state === "stopped" ? (
                "已停止"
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
        label="要带的物品"
        placeholder="用逗号分隔物品"
        defaultValue="充电器、读卡器"
        sendLabel="发送"
        onSend={(text) => setTurns([...turns, { text, state: "waiting" }])}
        loading={waiting}
        stopLabel="停止"
        onStop={() => finish("stopped")}
      />
    </Card>
  );
}
