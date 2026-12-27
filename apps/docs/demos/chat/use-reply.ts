import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

// Feed the renderer small bursts, as they would arrive from a streaming response.
// Keep the table delimiter with its header and the language with its fence.
function chunks(source: string) {
  const parts: string[] = [];
  const lines = source.match(/[^\n]*\n|[^\n]+$/g) ?? [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\|\s*:?-/.test(lines[i + 1] ?? "")) {
      parts.push(line + lines[++i]);
    } else if (/^(```|\|)/.test(line)) {
      parts.push(line);
    } else {
      parts.push(...(line.match(/(?:\*\*|.){1,5}/gsu) ?? []));
    }
  }
  return parts;
}

export function useReply(source: string, active: boolean) {
  const reduce = useReducedMotion();
  const [frame, setFrame] = useState({ source: "", text: "", done: false });
  useEffect(() => {
    if (!active || reduce || !source) {
      setFrame({ source: "", text: "", done: false });
      return;
    }
    const queue = chunks(source);
    let text = "";
    let i = 0;
    let timer: number;
    function read() {
      const chunk = queue[i++];
      if (!chunk) {
        setFrame({ source, text, done: true });
        return;
      }
      text += chunk;
      setFrame({ source, text, done: false });
      const delay = /[。！？.!?]\s*$/.test(chunk)
        ? 225
        : /[\u3400-\u9fff]/.test(chunk)
          ? 155
          : 78;
      timer = window.setTimeout(read, i === 1 ? 50 : i < queue.length ? delay : 600);
    }
    timer = window.setTimeout(read, 250);
    return () => clearTimeout(timer);
  }, [source, active, reduce]);

  const current = active && frame.source === source;
  const done = !!active && (!!reduce || !!(current && frame.done));
  const text = active && reduce ? source : current ? frame.text : "";
  return { text, streaming: active && !done, done };
}
