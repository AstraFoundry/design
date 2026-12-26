import { useEffect, useRef, useState } from "react";

type Reply = { model: string; items: string[] };
type Turn = {
  id: number;
  text: string;
  files: File[];
  replies: Reply[];
  index: number;
  previousIndex?: number;
  state: "waiting" | "ready" | "stopped";
};

function reply(text: string, files: File[], model: string, tools: string[]): Reply {
  const items = text
    .split(/[,，、\n]+/)
    .map((item) => item.trim())
    .filter(Boolean);
  items.push(...files.map((file) => file.name));
  if (!items.length) items.push(text);
  if (tools.includes("sort")) items.sort((a, b) => a.localeCompare(b));
  return { model, items: tools.includes("unique") ? [...new Set(items)] : items };
}

/** Local demo responses. Each version keeps the settings used to generate it. */
export function usePackingList(example: string) {
  const next = useRef(1);
  const [model, setModel] = useState("Pico");
  const [tools, setTools] = useState<string[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [turns, setTurns] = useState<Turn[]>(() => [
    {
      id: 0,
      text: example,
      files: [],
      index: 0,
      state: "ready",
      replies: ["Pico", "Pico Mini"].map((name) => reply(example, [], name, [])),
    },
  ]);
  const pending = turns.find((item) => item.state === "waiting")?.id;

  function update(id: number, patch: Partial<Turn>) {
    setTurns((list) =>
      list.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    );
  }

  useEffect(() => {
    if (pending === undefined) return;
    const timer = setTimeout(() => update(pending, { state: "ready" }), 1800);
    return () => clearTimeout(timer);
  }, [pending]);

  function send(text: string) {
    const id = next.current++;
    setTurns([
      ...turns,
      {
        id,
        text,
        files,
        state: "waiting",
        index: 0,
        replies: [reply(text, files, model, tools)],
      },
    ]);
    setFiles([]);
  }

  function retry(turn: Turn, text = turn.text) {
    const versions = text === turn.text && turn.state === "ready" ? turn.replies : [];
    update(turn.id, {
      text,
      state: "waiting",
      previousIndex: turn.index,
      index: versions.length,
      replies: [...versions, reply(text, turn.files, model, tools)],
    });
  }

  return {
    turns,
    send,
    retry,
    model,
    setModel,
    tools,
    setTools,
    files,
    setFiles,
    waiting: pending !== undefined,
    stop: () => {
      const turn = turns.find((item) => item.id === pending);
      if (!turn) return;
      if (turn.replies.length > 1) {
        update(turn.id, {
          state: "ready",
          replies: turn.replies.slice(0, -1),
          index: turn.previousIndex ?? 0,
        });
      } else {
        update(turn.id, { state: "stopped" });
      }
    },
    select: (id: number, index: number) => update(id, { index }),
    remove: (id: number) => setTurns((list) => list.filter((turn) => turn.id !== id)),
  };
}
