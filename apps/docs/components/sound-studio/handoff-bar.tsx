"use client";

import type { Material, SoundName } from "@astrafoundry/design/sounds";
import { IconButton, Segmented, Tooltip } from "@astrafoundry/design/ui";
import { Check } from "@astrafoundry/icons/check";
import { Copy } from "@astrafoundry/icons/copy";
import { useEffect, useMemo, useRef, useState } from "react";
import type { StudioCopy, StudioLang } from "./copy";

type SnippetTab = "attr" | "api" | "cli";

export interface HandoffBarProps {
  name: SoundName;
  material: Material;
  lang: StudioLang;
  copy: StudioCopy;
}

function buildSnippet(tab: SnippetTab, name: SoundName, material: Material, lang: StudioLang) {
  if (tab === "attr") {
    const label = lang === "zh" ? "按钮" : "Action";
    return `<button data-sound="${name}" data-material="${material}">\n  ${label}\n</button>`;
  }
  if (tab === "api") {
    return [
      `import { createSoundPlayer } from "@astrafoundry/design/sounds";`,
      ``,
      `const player = createSoundPlayer({ enabled: true });`,
      `player.play("${name}", "${material}");`,
    ].join("\n");
  }
  const note =
    lang === "zh"
      ? `# 输出: ./dist/sunbeam-sounds/${name}-${material}.wav (48 kHz 单声道 PCM16)`
      : `# Output: ./dist/sunbeam-sounds/${name}-${material}.wav (48 kHz mono PCM16)`;
  return `node packages/web/scripts/export-sounds.mjs ./dist/sunbeam-sounds\n${note}`;
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to legacy textarea selection copy.
  }
  try {
    const el = document.createElement("textarea");
    el.value = text;
    el.setAttribute("readonly", "");
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    el.remove();
    return ok;
  } catch {
    return false;
  }
}

export function HandoffBar({ name, material, lang, copy }: HandoffBarProps) {
  const [tab, setTab] = useState<SnippetTab>("attr");
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timerRef = useRef<number | undefined>(undefined);

  const snippet = useMemo(() => buildSnippet(tab, name, material, lang), [tab, name, material, lang]);

  useEffect(() => {
    setStatus("idle");
  }, [tab, name, material]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
    };
  }, []);

  const options = useMemo(
    () => [
      { value: "attr" as const, label: copy.tabAttr },
      { value: "api" as const, label: copy.tabApi },
      { value: "cli" as const, label: copy.tabCli },
    ],
    [copy.tabAttr, copy.tabApi, copy.tabCli],
  );

  async function handleCopy() {
    const ok = await copyText(snippet);
    setStatus(ok ? "copied" : "failed");
    if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setStatus("idle"), 1800);
  }

  return (
    <div className="border-t border-border pt-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-xs font-medium text-muted-foreground">
            {copy.handoffTitle}
          </span>
          <Segmented<SnippetTab>
            label={copy.handoffTitle}
            value={tab}
            onValueChange={setTab}
            options={options}
            className="[&_button]:h-7 [&_button]:px-2.5 [&_button]:text-xs"
          />
        </div>
        <div className="flex items-center gap-2">
          {status !== "idle" ? (
            <span
              role="status"
              aria-live="polite"
              className="text-xs text-muted-foreground"
            >
              {status === "copied" ? copy.copied : copy.copyFailed}
            </span>
          ) : null}
          <Tooltip content={status === "copied" ? copy.copied : copy.copy}>
            <IconButton
              label={status === "copied" ? copy.copied : copy.copy}
              variant="ghost"
              size="sm"
              onClick={handleCopy}
            >
              {status === "copied" ? <Check aria-hidden /> : <Copy aria-hidden />}
            </IconButton>
          </Tooltip>
        </div>
      </div>

      <div className="mt-2 overflow-hidden rounded-continuous-xl border border-border bg-card">
        <pre className="m-0 overflow-x-auto px-3.5 py-2.5 text-start font-mono text-[12px] leading-relaxed text-foreground scrollbar-hide">
          <code>{snippet}</code>
        </pre>
      </div>
    </div>
  );
}
