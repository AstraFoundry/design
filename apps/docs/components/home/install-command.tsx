"use client";

import { Check } from "@astrafoundry/design/icons/check";
import { Copy } from "@astrafoundry/design/icons/copy";
import { IconButton, Segmented, Tooltip, useToast } from "@astrafoundry/design/ui";
import { useEffect, useRef, useState } from "react";
import { UI } from "@/lib/i18n-ui";
import type { DocsLang } from "@/lib/lang";

type PackageManager = "pnpm" | "npm" | "bun";

const COMMANDS: Record<PackageManager, string> = {
  pnpm: "pnpm add @astrafoundry/design",
  npm: "npm i @astrafoundry/design",
  bun: "bun add @astrafoundry/design",
};

const PM_OPTIONS = [
  { value: "pnpm", label: "pnpm" },
  { value: "npm", label: "npm" },
  { value: "bun", label: "bun" },
] as const;

const COPY_LABELS = {
  zh: {
    manager: "包管理器",
    copy: "复制安装命令",
    copied: "安装命令已复制",
    failed: "请手动复制命令",
  },
  en: {
    manager: "Package manager",
    copy: "Copy install command",
    copied: "Install command copied",
    failed: "Select command to copy",
  },
} as const;

/** Interactive install snippet with package-manager switch and clipboard copy. */
export function InstallCommand({ lang }: { lang: DocsLang }) {
  const [pm, setPm] = useState<PackageManager>("pnpm");
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toast = useToast();
  const t = UI[lang];
  const labels = COPY_LABELS[lang];
  const command = COMMANDS[pm];

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      toast.add({ title: labels.copied, description: command, type: "success" });
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.add({ title: labels.failed, description: command, type: "info" });
    }
  }

  return (
    <div
      data-material="flat"
      className="flex w-full max-w-md flex-col gap-2 rounded-continuous-2xl border border-substrate-edge/80 bg-substrate-surface/90 p-2 text-substrate-hi shadow-2"
    >
      <div className="flex items-center justify-between gap-2 px-1">
        <span className="text-xs font-medium text-substrate-muted">
          {t.homeInstallLabel}
        </span>
        <Segmented
          label={labels.manager}
          value={pm}
          onValueChange={setPm}
          options={PM_OPTIONS}
          className="bg-substrate/70 [&_button]:h-6 [&_button]:px-2.5 [&_button]:text-xs"
        />
      </div>
      <div className="flex items-center gap-2 rounded-continuous-xl bg-substrate px-3 py-2">
        <code className="min-w-0 flex-1 overflow-x-auto font-mono text-[13px] whitespace-nowrap text-substrate-hi scrollbar-hide">
          <span aria-hidden className="me-2 select-none text-substrate-muted">
            $
          </span>
          {command}
        </code>
        <Tooltip content={copied ? t.copied : labels.copy}>
          <IconButton
            label={copied ? t.copied : labels.copy}
            variant="ghost"
            size="sm"
            onClick={onCopy}
            className="size-7 shrink-0 text-substrate-ink hover:bg-substrate-raised hover:text-substrate-hi"
          >
            {copied ? (
              <Check aria-hidden className="size-3.5" />
            ) : (
              <Copy aria-hidden className="size-3.5" />
            )}
          </IconButton>
        </Tooltip>
      </div>
    </div>
  );
}
