"use client";

import {
  AgentThought,
  Button,
  ChatCitation,
  ChatMessage,
  ChatSources,
  ChatSuggestions,
  ChatThread,
} from "@astrafoundry/design/ui";
import { ChatMarkdown } from "@astrafoundry/design/ui/chat-markdown";
import { Contrast } from "@astrafoundry/icons/contrast";
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useDocsLang } from "@/components/lang";
import { mina, ren } from "@/lib/avatars/portraits";
import { useReply } from "../chat/use-reply";
import { measure } from "./contrast";
import { samples } from "./proof";

type Reading = Awaited<ReturnType<typeof measure>>;

function reading(zh: boolean, data: Reading[], layer: "plain" | "shaded") {
  if (!data.length) return "";
  const [meadow, sea] = data.map((x) => `${x[layer].toFixed(2)}∶1`);
  if (layer === "shaded") {
    const pass = data.every((x) => x.shaded >= 4.5);
    const verdict = pass
      ? zh
        ? "两张都超过了 4.5∶1"
        : "Both exceed 4.5∶1"
      : zh
        ? "建议给书名加实色底"
        : "Try a solid background behind the title";
    return zh
      ? `加上遮罩后，草地约为 ${meadow}，海浪约为 ${sea}。**${verdict}**。`
      : `With the overlay, I get about ${meadow} on the meadow and ${sea} on the waves. **${verdict}.**`;
  }
  const better =
    data[0].plain > data[1].plain ? (zh ? "草地" : "meadow") : zh ? "海浪" : "waves";
  return zh
    ? `**${better}**上的白字更清晰。草地的最低对比度约为 ${meadow}，海浪约为 ${sea}。`
    : `White type stands out more on the **${better}**. I estimate a minimum contrast of ${meadow} on the meadow and ${sea} on the waves.`;
}

export default function Sources() {
  const lang = useDocsLang();
  const zh = lang === "zh";
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true });
  const [readings, setReadings] = useState<Reading[]>([]);
  const [failed, setFailed] = useState(false);
  const [preview, setPreview] = useState<"original" | "overlay">();
  const asked = !!preview;
  const shaded = preview === "overlay";
  const followUp = zh
    ? "两张都加 55% 的墨色遮罩呢？"
    : "What if I add a 55% ink overlay to both?";
  const sources = [
    {
      title: zh ? "WCAG 2.2 · 最低对比度" : "WCAG 2.2 · Contrast (Minimum)",
      href: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
      description: zh
        ? "常规大小文字与背景的对比度至少为 4.5∶1。"
        : "Normal text needs at least 4.5∶1 contrast against its background.",
    },
    {
      title: zh ? "Sunbeam 背景规范" : "Sunbeam backdrops",
      href: `/${lang}/docs/foundations/photographs/`,
      description: zh
        ? "在照片上放文字时，墨色遮罩最深为 55%。"
        : "Use up to 55% ink behind text on a photograph.",
    },
  ];
  useEffect(() => {
    if (!visible) return;
    const ink = getComputedStyle(ref.current!).getPropertyValue("--scrim");
    let active = true;
    Promise.all(samples(zh).map(({ src }) => measure(src, ink))).then(
      (data) => {
        if (active) setReadings(data);
      },
      () => {
        if (active) setFailed(true);
      },
    );
    return () => {
      active = false;
    };
  }, [visible, zh]);
  const first = useReply(reading(zh, readings, "plain"), readings.length > 0);
  const next = useReply(reading(zh, readings, "shaded"), asked);
  const me = {
    kind: "person",
    own: true,
    name: zh ? "我" : "You",
    avatarSrc: mina.src,
  } as const;
  const pico = {
    kind: "agent",
    name: "Pico",
    variant: "plain",
    avatarSrc: ren.src,
  } as const;

  return (
    <div ref={ref} className="w-full min-w-0 max-w-lg space-y-3">
      <ChatThread
        label={zh ? "封面对比度" : "Cover contrast"}
        className="max-h-[32rem]"
        busy={first.streaming || next.streaming}
        jumpToLatestLabel={zh ? "回到最新消息" : "Jump to latest"}
      >
        <ChatMessage {...me} animateIn={false}>
          {zh
            ? "左上角放一行白色小字，哪张封面更清楚？"
            : "Which cover works better for small white text at the top left?"}
        </ChatMessage>
        <ChatMessage {...pico} animateIn={false}>
          <AgentThought
            label={zh ? "查看取样依据" : "How I sampled the images"}
            streaming={!failed && !first.done}
          >
            {zh
              ? "两张原图都缩到 64 × 36，取左上角 32 × 12 区域的最亮点估算。"
              : "I scaled each cover to 64 × 36 and checked the brightest pixel in the upper-left 32 × 12 area."}
          </AgentThought>
          {failed ? (
            <p role="alert">{zh ? "图片暂时无法读取。" : "Could not read the covers."}</p>
          ) : (
            <ChatMarkdown streaming={first.streaming}>{first.text}</ChatMarkdown>
          )}
          {first.done && (
            <>
              <p>
                {zh
                  ? "小字对比度至少要到 4.5∶1"
                  : "Aim for at least 4.5∶1 for small text"}
                <ChatCitation index={1} source={sources[0]} />
                {zh
                  ? "，可以在文字下加一层墨色遮罩"
                  : ". Try an ink overlay behind the text"}
                <ChatCitation index={2} source={sources[1]} />
                {zh ? "。" : "."}
              </p>
              <ChatSources label={zh ? "2 个来源" : "2 sources"} sources={sources} />
            </>
          )}
        </ChatMessage>
        {asked && (
          <>
            <ChatMessage {...me} animateIn>
              {followUp}
            </ChatMessage>
            <ChatMessage {...pico} animateIn typingLabel={zh ? "对比中" : "Comparing"}>
              {next.text ? (
                <ChatMarkdown streaming={next.streaming}>{next.text}</ChatMarkdown>
              ) : null}
            </ChatMessage>
          </>
        )}
      </ChatThread>
      <div className="flex gap-2">
        {samples(zh).map(({ src, alt }) => (
          <div
            className="relative min-w-0 overflow-hidden rounded-continuous-xl"
            key={src}
          >
            <img src={src} alt={alt} width={256} height={144} loading="lazy" />
            <span
              className={`absolute inset-0 bg-scrim transition-opacity motion-reduce:transition-none ${shaded ? "opacity-55" : "opacity-0"}`}
            />
            <span
              aria-hidden
              className="absolute start-3 top-2 text-xs text-substrate-focus"
            >
              {zh ? "风的形状" : "The Shape of Wind"}
            </span>
          </div>
        ))}
      </div>
      {first.done && !asked && (
        <ChatSuggestions
          label={zh ? "继续提问" : "Follow up"}
          suggestions={[followUp]}
          onSelect={() => setPreview("overlay")}
        />
      )}
      {asked && (
        <Button
          size="sm"
          variant="ghost"
          onClick={() => setPreview(shaded ? "original" : "overlay")}
        >
          <Contrast aria-hidden />
          {shaded
            ? zh
              ? "查看原图"
              : "Show originals"
            : zh
              ? "查看遮罩效果"
              : "Show overlay"}
        </Button>
      )}
    </div>
  );
}
