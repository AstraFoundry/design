import { useEffect, useRef, useState } from "react";
import { paintRequested, sampleReply } from "./covers";

type Reply = ReturnType<typeof sampleReply>;
type Turn = {
  id: number;
  text: string;
  files: File[];
  replies: Reply[];
  index: number;
  previousIndex?: number;
  state: "waiting" | "ready" | "stopped";
};

function patchTurn(turns: Turn[], id: number, patch: Partial<Turn>) {
  return turns.map((turn) => (turn.id === id ? { ...turn, ...patch } : turn));
}

export function useConversation(zh: boolean) {
  const next = useRef(1);
  const [model, setModel] = useState("Pico");
  const [tools, setTools] = useState<string[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [turns, setTurns] = useState<Turn[]>(() => {
    const text = zh
      ? "给《风的形状》画两张横版封面，想要油画的质感。"
      : "Paint two landscape covers for The Shape of Wind in oils.";
    return [
      {
        id: 0,
        text,
        files: [],
        index: 0,
        state: "ready",
        replies: [0, 1].map((pair) => sampleReply(zh, text, "Pico", [], pair)),
      },
    ];
  });
  const pending = turns.find((turn) => turn.state === "waiting");
  const id = pending?.id;
  const reply = pending?.replies[pending.index];
  const [visible, setVisible] = useState(0);

  // Stream the local sample, then keep the image placeholder up until both covers are ready.
  useEffect(() => {
    if (id === undefined || !reply) return;
    const { markdown, images } = reply;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = reduce ? markdown.length : Math.ceil(markdown.length / 24);
    let count = 0;
    let timer: number;
    const write = () => {
      count = Math.min(count + step, markdown.length);
      setVisible(count);
      if (count < markdown.length) {
        timer = window.setTimeout(write, 45);
      } else {
        timer = window.setTimeout(
          () => {
            setTurns((list) => patchTurn(list, id, { state: "ready" }));
          },
          images ? 3200 : 300,
        );
      }
    };
    timer = window.setTimeout(write, 400);
    return () => window.clearTimeout(timer);
  }, [id, reply]);

  function update(id: number, patch: Partial<Turn>) {
    setTurns((list) => patchTurn(list, id, patch));
  }

  function send(text: string, attachments = files) {
    if (pending) return;
    const last = turns.findLast(
      (turn) => turn.state === "ready" && turn.replies[turn.index].images,
    );
    const previous = last?.replies[last.index].pair;
    const pair =
      previous === undefined ? 0 : paintRequested(text) ? 1 - previous : previous;
    const version = sampleReply(zh, text, model, tools, pair, attachments.length);
    setVisible(0);
    setTurns([
      ...turns,
      {
        id: next.current++,
        text,
        files: attachments,
        index: 0,
        state: "waiting",
        replies: [version],
      },
    ]);
    if (attachments === files) setFiles([]);
  }

  function retry(turn: Turn, text = turn.text) {
    if (pending) return;
    const versions = text === turn.text && turn.state === "ready" ? turn.replies : [];
    const current = turn.replies[turn.index];
    const pair = current.images && versions.length ? 1 - current.pair : current.pair;
    setVisible(0);
    update(turn.id, {
      text,
      state: "waiting",
      previousIndex: turn.index,
      index: versions.length,
      replies: [
        ...versions,
        sampleReply(zh, text, model, tools, pair, turn.files.length),
      ],
    });
  }

  function stop() {
    if (!pending) return;
    const { id, replies, previousIndex } = pending;
    update(
      id,
      replies.length > 1
        ? {
            state: "ready",
            replies: replies.slice(0, -1),
            index: previousIndex ?? 0,
          }
        : { state: "stopped" },
    );
  }

  return {
    turns,
    send,
    retry,
    stop,
    visible,
    model,
    setModel,
    tools,
    setTools,
    files,
    setFiles,
    waiting: !!pending,
    select: (id: number, index: number) => update(id, { index }),
    remove: (id: number) => setTurns((list) => list.filter((turn) => turn.id !== id)),
  };
}
