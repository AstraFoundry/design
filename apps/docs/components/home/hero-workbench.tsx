"use client";

import { Search } from "@astrafoundry/design/icons/search";
import {
  Avatar,
  AvatarGroup,
  Badge,
  Input,
  InputGroup,
  InputGroupAddon,
  Label,
  Panel,
  Progress,
  Segmented,
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
  Separator,
  Slider,
  Switch,
} from "@astrafoundry/design/ui";
import { useState } from "react";
import type { DocsLang } from "@/lib/lang";

type Channel = "preview" | "staging" | "production";

const COPY = {
  zh: {
    title: "发布面板",
    subtitle: "组件库 v0.3.0",
    reviewers: "协作者",
    people: [
      { initial: "林", name: "林溪" },
      { initial: "周", name: "周宁" },
      { initial: "陈", name: "陈远" },
    ],
    filterLabel: "筛选检查项",
    filterPlaceholder: "筛选环境或备注…",
    channelLabel: "目标环境",
    channels: {
      preview: "预览",
      staging: "预发",
      production: "生产",
    },
    status: {
      preview: "待检查",
      staging: "灰度中",
      production: "已就绪",
    },
    regionLabel: "部署区域",
    regions: {
      hnd: "东京 · ap-northeast-1",
      sin: "新加坡 · ap-southeast-1",
      fra: "法兰克福 · eu-central-1",
    },
    rollout: "发布比例",
    autoRollback: "异常自动回滚",
    liveLogs: "实时访问日志",
    checksSummary: "已启用 {count} / 2 项保护",
  },
  en: {
    title: "Release inspector",
    subtitle: "Design system v0.3.0",
    reviewers: "Reviewers",
    people: [
      { initial: "MS", name: "Mina Sato" },
      { initial: "LP", name: "Leo Park" },
      { initial: "HL", name: "Hana Lin" },
    ],
    filterLabel: "Filter notes",
    filterPlaceholder: "Filter environment or note…",
    channelLabel: "Environment",
    channels: {
      preview: "Preview",
      staging: "Staging",
      production: "Production",
    },
    status: {
      preview: "Review",
      staging: "Canary",
      production: "Ready",
    },
    regionLabel: "Region",
    regions: {
      hnd: "Tokyo · ap-northeast-1",
      sin: "Singapore · ap-southeast-1",
      fra: "Frankfurt · eu-central-1",
    },
    rollout: "Traffic split",
    autoRollback: "Auto rollback",
    liveLogs: "Live access logs",
    checksSummary: "{count} of 2 guards active",
  },
} as const;

const CHANNEL_DEFAULTS: Record<Channel, { rollout: number; region: string }> = {
  preview: { rollout: 25, region: "fra" },
  staging: { rollout: 60, region: "sin" },
  production: { rollout: 100, region: "hnd" },
};

/**
 * The single solid focus surface in the Hero stage. Every control is live,
 * uses warm ink for selected/on states, and keeps yellow exclusive to the
 * Hero's single primary CTA.
 */
export function HeroWorkbench({ lang }: { lang: DocsLang }) {
  const t = COPY[lang];
  const [channel, setChannel] = useState<Channel>("staging");
  const [region, setRegion] = useState<string>(CHANNEL_DEFAULTS.staging.region);
  const [rollout, setRollout] = useState<number>(CHANNEL_DEFAULTS.staging.rollout);
  const [query, setQuery] = useState("");
  const [autoRollback, setAutoRollback] = useState(true);
  const [liveLogs, setLiveLogs] = useState(true);

  const guardsCount = Number(autoRollback) + Number(liveLogs);
  const statusTone =
    channel === "production"
      ? "success"
      : channel === "staging"
        ? "info"
        : "neutral";

  function handleChannelChange(next: Channel) {
    setChannel(next);
    setRollout(CHANNEL_DEFAULTS[next].rollout);
    setRegion(CHANNEL_DEFAULTS[next].region);
  }

  return (
    <Panel
      className="flex w-full flex-col gap-4 rounded-continuous-3xl p-5 shadow-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="truncate text-base font-medium text-foreground">
              {t.title}
            </h2>
            <Badge tone={statusTone}>{t.status[channel]}</Badge>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {t.subtitle}
          </p>
        </div>
        <AvatarGroup
          label={t.reviewers}
          className="shrink-0 -space-x-1 *:ring-2 *:ring-card"
        >
          {t.people.map((person) => (
            <Avatar
              key={person.name}
              name={person.initial}
              title={person.name}
              size="sm"
              className="size-7 bg-secondary text-[10px] leading-none text-secondary-foreground"
            />
          ))}
        </AvatarGroup>
      </div>

      <InputGroup size="sm">
        <InputGroupAddon>
          <Search aria-hidden />
        </InputGroupAddon>
        <Input
          aria-label={t.filterLabel}
          placeholder={t.filterPlaceholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </InputGroup>

      <Segmented
        label={t.channelLabel}
        value={channel}
        onValueChange={handleChannelChange}
        className="w-full"
        options={[
          { value: "preview", label: t.channels.preview },
          { value: "staging", label: t.channels.staging },
          { value: "production", label: t.channels.production },
        ]}
      />

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-foreground">{t.rollout}</span>
          <span className="font-mono text-xs text-muted-foreground tabular-nums">
            {rollout}%
          </span>
        </div>
        <Progress value={rollout} aria-label={t.rollout} />
        <Slider
          aria-label={t.rollout}
          value={rollout}
          min={0}
          max={100}
          step={5}
          onValueChange={(value) => {
            const next = Array.isArray(value) ? value[0] : value;
            if (typeof next === "number") setRollout(next);
          }}
        />
      </div>

      <Select items={t.regions} value={region} onValueChange={(v) => v && setRegion(v)}>
        <SelectTrigger aria-label={t.regionLabel} size="sm" className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          {Object.entries(t.regions).map(([code, label]) => (
            <SelectItem key={code} value={code}>
              {label}
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>

      <Separator />

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <Label htmlFor="hero-rollback" className="cursor-pointer font-normal">
            {t.autoRollback}
          </Label>
          <Switch
            id="hero-rollback"
            size="sm"
            checked={autoRollback}
            onCheckedChange={setAutoRollback}
          />
        </div>
        <div className="flex items-center justify-between gap-3">
          <Label htmlFor="hero-logs" className="cursor-pointer font-normal">
            {t.liveLogs}
          </Label>
          <Switch
            id="hero-logs"
            size="sm"
            checked={liveLogs}
            onCheckedChange={setLiveLogs}
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>{t.checksSummary.replace("{count}", String(guardsCount))}</span>
        <span className="truncate font-mono">
          {query.trim() ? query.trim() : t.regions[region as keyof typeof t.regions]}
        </span>
      </div>
    </Panel>
  );
}
