"use client";

import {
  ChatImageGeneration,
  ChatMessage,
  ChatSuggestions,
  LinkButton,
} from "@astrafoundry/design/ui";
import { Download } from "@astrafoundry/icons/download";
import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useDocsLang } from "@/components/lang";
import { mina, ren } from "@/lib/avatars/portraits";
import flowers from "../../../../packages/web/assets/backdrops-ascii/source/pink-gladiolus.jpg";
import grasses from "../../../../packages/web/assets/backdrops-ascii/source/sunlit-canopy.jpg";
import { imageLabels } from "./labels";
import { printCover, type Layout } from "./press";

// Revisiting a previous reply should open its print immediately.
const prints = new WeakMap<Layout, Blob>();

export function CoverPrint({ layout }: { layout: Layout }) {
  const zh = useDocsLang() === "zh";
  const reduce = useReducedMotion();
  const [attempt, setAttempt] = useState(0);
  const [src, setSrc] = useState<string>();
  const [error, setError] = useState(false);
  const { title } = layout;

  useEffect(() => {
    let current = true;
    let url: string | undefined;
    let timer: number;
    const cached = prints.get(layout);
    const reveal = new Promise<void>((resolve) => {
      timer = window.setTimeout(resolve, reduce || cached ? 0 : 2600);
    });
    Promise.all([cached ?? printCover(layout), reveal]).then(
      ([blob]) => {
        if (!current) return;
        prints.set(layout, blob);
        url = URL.createObjectURL(blob);
        setSrc(url);
      },
      () => {
        if (current) setError(true);
      },
    );
    return () => {
      current = false;
      clearTimeout(timer);
      if (url) URL.revokeObjectURL(url);
    };
  }, [attempt, layout, reduce]);

  return (
    <div className="grid max-w-[26rem] justify-items-start gap-2">
      <ChatImageGeneration
        status={error ? "error" : src ? "ready" : "generating"}
        alt={zh ? `《${title}》封面` : `Cover of ${title}`}
        src={src}
        width={1440}
        height={810}
        className="w-full"
        labels={zh ? imageLabels : undefined}
        onRetry={() => {
          setError(false);
          setAttempt((n) => n + 1);
        }}
      />
      {src && (
        <LinkButton variant="ghost" size="sm" href={src} download={`${title}.png`}>
          <Download aria-hidden />
          {zh ? "下载封面" : "Download cover"}
        </LinkButton>
      )}
    </div>
  );
}

export default function Generation() {
  const zh = useDocsLang() === "zh";
  const preview = useRef(null);
  const inView = useInView(preview, { once: true });
  const [art, setArt] = useState(flowers);
  const [centered, setCentered] = useState(true);
  const title = zh ? "盛夏来信" : "Letters from Summer";
  const layout = useMemo(
    () => ({ art: art.src, title, centered }),
    [art, title, centered],
  );
  const floral = art === flowers;
  const change = zh
    ? floral
      ? "换成草穗"
      : "换成剑兰"
    : floral
      ? "Try grasses"
      : "Try flowers";

  return (
    <div ref={preview} className="w-full max-w-[26rem] space-y-4">
      <ChatMessage
        kind="person"
        own
        name={zh ? "我" : "You"}
        avatarSrc={mina.src}
        animateIn={false}
      >
        {zh
          ? `用${floral ? "粉色剑兰" : "金色草穗"}做《${title}》的封面，书名${centered ? "居中" : "放左下角"}。`
          : `Put ${floral ? "pink gladioli" : "golden grasses"} on the cover of ${title}. ${centered ? "Center the title." : "Set the title low on the left."}`}
      </ChatMessage>
      <ChatMessage
        kind="agent"
        name="Pico"
        variant="plain"
        avatarSrc={ren.src}
        animateIn={false}
      >
        {inView ? (
          <CoverPrint key={art.src + centered} layout={layout} />
        ) : (
          <div className="aspect-video" />
        )}
      </ChatMessage>
      <ChatSuggestions
        className="flex flex-wrap gap-x-4"
        label={zh ? "修改封面" : "Revise cover"}
        suggestions={[
          change,
          centered
            ? zh
              ? "移到左下角"
              : "Bottom left"
            : zh
              ? "书名居中"
              : "Center title",
        ]}
        onSelect={(text) =>
          text === change ? setArt(floral ? grasses : flowers) : setCentered(!centered)
        }
      />
    </div>
  );
}
