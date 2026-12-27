import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { opening, respond, type Reply } from "./covers";
import { useReply } from "./use-reply";

type Turn = {
  id: number;
  text: string;
  files: File[];
  replies: Reply[];
  index: number;
  state: "waiting" | "ready" | "stopped";
};

function patchTurn(turns: Turn[], id: number, patch: Partial<Turn>) {
  return turns.map((turn) => (turn.id === id ? { ...turn, ...patch } : turn));
}

export function useConversation(zh: boolean) {
  const stage = useRef(null);
  const active = useInView(stage, { once: true, amount: 0.25 });
  const next = useRef(1);
  const [model, setModel] = useState("Pico");
  const [tools, setTools] = useState<string[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const question = zh
    ? "《风的形状》创刊号，你会选哪张做封面？"
    : "Which cover for The Shape of Wind?";
  const [turns, setTurns] = useState<Turn[]>(() => [
    {
      id: 0,
      text: question,
      files: [],
      index: 0,
      state: "waiting",
      replies: [opening(zh)],
    },
  ]);
  const pending = turns.find((turn) => turn.state === "waiting");
  const reply = pending?.replies[pending.index];
  const stream = useReply(reply?.markdown ?? "", !!reply && active);
  const current = turns.at(-1);
  const layout = current?.replies[current.index]?.layout ?? opening(zh).layout;

  useEffect(() => {
    if (stream.done && pending) {
      setTurns((list) => patchTurn(list, pending.id, { state: "ready" }));
    }
  }, [stream.done, pending]);

  function update(id: number, patch: Partial<Turn>) {
    setTurns((list) => patchTurn(list, id, patch));
  }

  async function submit(text: string, attachments: File[], turn?: Turn) {
    if (pending) return;
    const id = turn?.id ?? next.current++;
    const previous = turn?.replies[turn.index]?.layout ?? layout;
    const versions = turn?.text === text && turn.state === "ready" ? turn.replies : [];
    const request: Turn = {
      id,
      text,
      files: attachments,
      index: versions.length,
      state: "waiting",
      replies: versions,
    };
    setTurns((list) => (turn ? patchTurn(list, id, request) : [...list, request]));
    if (attachments === files) setFiles([]);

    const answer =
      text === question && !id
        ? opening(zh, versions.length % 2 === 1)
        : await respond(
            zh,
            text,
            attachments,
            model,
            tools,
            previous,
            !!versions.length,
          ).catch(() => ({
            layout: previous,
            model,
            markdown: zh
              ? "读不到图片，换一张再试试。"
              : "I couldn’t read that image. Try another file.",
          }));
    update(id, { replies: [...versions, answer] });
  }

  const toggle = layout.centered
    ? zh
      ? "移到左下角"
      : "Bottom left"
    : zh
      ? "刊名居中"
      : "Center title";
  const suggestions = zh
    ? [current?.id === 0 ? "做封面" : toggle, "对比配色", "写成 CSS"]
    : [current?.id === 0 ? "Make a cover" : toggle, "Compare", "Write CSS"];

  return {
    stage,
    turns,
    model,
    setModel,
    tools,
    setTools,
    files,
    setFiles,
    suggestions,
    content: stream.text,
    waiting: !!pending,
    stop:
      pending && reply && !reply.print
        ? () => {
            if (!pending.index) update(pending.id, { state: "stopped" });
            else
              update(pending.id, {
                state: "ready",
                index: pending.index - 1,
                replies: pending.replies.slice(0, -1),
              });
          }
        : undefined,
    send: (text: string, attachments = files) => submit(text, attachments),
    retry: (turn: Turn, text = turn.text) => submit(text, turn.files, turn),
    select: (id: number, index: number) => update(id, { index }),
    remove: (id: number) => setTurns((list) => list.filter((turn) => turn.id !== id)),
  };
}
