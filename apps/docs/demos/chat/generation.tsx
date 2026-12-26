"use client";

import { Button, ChatImageGeneration, ChatMessage } from "@astrafoundry/design/ui";
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useDocsLang } from "@/components/lang";
import { ren } from "@/lib/avatars/portraits";
import flowers from "../../../../packages/web/assets/backdrops-ascii/source/pink-gladiolus.jpg";
import { imageLabels } from "./labels";

export default function Generation() {
  const zh = useDocsLang() === "zh";
  const preview = useRef(null);
  const inView = useInView(preview, { once: true });
  const [state, setState] = useState<"generating" | "ready" | "cancelled">("generating");

  useEffect(() => {
    if (!inView || state !== "generating") return;
    const timer = setTimeout(() => setState("ready"), 4800);
    return () => clearTimeout(timer);
  }, [inView, state]);

  return (
    <div ref={preview} className="w-full max-w-md">
      <ChatMessage
        kind="agent"
        name="Pico"
        variant="plain"
        avatarSrc={ren.src}
        animateIn={false}
        actions={
          state !== "generating" && (
            <Button size="sm" variant="ghost" onClick={() => setState("generating")}>
              {zh ? "重新生成" : "Generate again"}
            </Button>
          )
        }
      >
        {state === "cancelled" ? (
          <span role="status">{zh ? "已取消生成" : "Generation cancelled"}</span>
        ) : (
          <ChatImageGeneration
            status={state}
            src={flowers.src}
            alt={zh ? "风里摇曳的粉色剑兰" : "Pink gladioli swaying in the wind"}
            width={flowers.width}
            height={flowers.height}
            labels={zh ? imageLabels : undefined}
            onCancel={() => setState("cancelled")}
          />
        )}
      </ChatMessage>
    </div>
  );
}
