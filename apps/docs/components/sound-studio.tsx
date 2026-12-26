"use client";

import {
  createSoundPlayer,
  encodeWav,
  renderSound,
  soundCatalog,
  soundNames,
  type Material,
  type SoundName,
} from "@astrafoundry/design/sounds";
import { Button, IconButton, Panel, Segmented, Slider } from "@astrafoundry/design/ui";
import { Download } from "@astrafoundry/icons/download";
import { Play } from "@astrafoundry/icons/play";
import { Square } from "@astrafoundry/icons/square";
import { Volume2 } from "@astrafoundry/icons/volume-2";
import { VolumeX } from "@astrafoundry/icons/volume-x";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useDocsLang } from "./lang";

type Group = (typeof soundCatalog)[SoundName]["group"];
const groups = {
  controls: { zh: "控件", en: "Controls" },
  navigation: { zh: "导航", en: "Navigation" },
  objects: { zh: "对象", en: "Objects" },
  feedback: { zh: "反馈", en: "Feedback" },
  activity: { zh: "任务", en: "Activity" },
} satisfies Record<Group, { zh: string; en: string }>;

type Take = { name: SoundName; material: Material };

function waveform({ name, material }: Take) {
  const pcm = renderSound(name, material, 48000);
  // Use the same scale for both materials. Square root preserves the quiet tail.
  const bars = Array.from({ length: 120 }, (_, i) => {
    const end = Math.floor(((i + 1) * pcm.length) / 120);
    let peak = 0;
    for (let j = Math.floor((i * pcm.length) / 120); j < end; j++) {
      peak = Math.max(peak, Math.abs(pcm[j]));
    }
    const height = Math.min(48, Math.round(Math.sqrt(peak) * 96));
    return `M${i * 5 + 2.5} ${50 - height}V${50 + height}`;
  });
  return { path: bars.join(""), duration: Math.round(pcm.length / 48) };
}

function download({ name, material }: Take) {
  const file = new Blob([encodeWav(name, material)], { type: "audio/wav" });
  const link = document.createElement("a");
  link.download = `sunbeam-${name}-${material}.wav`;
  link.href = URL.createObjectURL(file);
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

export function SoundStudio() {
  const lang = useDocsLang();
  const zh = lang === "zh";
  const surfaces = { flat: zh ? "平面" : "Flat", raised: zh ? "浮起" : "Raised" };
  const [name, setName] = useState<SoundName>("toggleOn");
  const [material, setMaterial] = useState<Material>("raised");
  const [volume, setVolume] = useState(65);
  const [muted, setMuted] = useState(false);
  const [playing, setPlaying] = useState<Take | null>(null);
  const current = playing ?? { name, material };
  const cue = soundCatalog[current.name];
  const audible = !muted && volume > 0;
  const padNames = soundNames.filter((key) => soundCatalog[key].group === cue.group);
  const wave = useMemo(
    () => waveform({ name: current.name, material: current.material }),
    [current.name, current.material],
  );
  const player = useRef<ReturnType<typeof createSoundPlayer> | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const stop = useCallback(() => {
    window.clearTimeout(timer.current);
    player.current?.stop();
    setPlaying(null);
  }, []);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) stop();
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") stop();
    };
    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("keydown", onEscape);
      window.clearTimeout(timer.current);
      player.current?.dispose();
      player.current = null;
    };
  }, [stop]);

  function play(queue: Take[]) {
    stop();
    if (!audible) return;
    const audio = (player.current ??= createSoundPlayer({
      enabled: true,
      volume: volume / 100,
    }));
    function next() {
      const take = queue.shift();
      if (!take) return setPlaying(null);
      setPlaying(take);
      audio.play(take.name, take.material);
      timer.current = window.setTimeout(next, queue.length ? 820 : 450);
    }
    next();
  }

  function changeVolume(value: number) {
    setMuted(false);
    setVolume(value);
    if (!value) stop();
    player.current?.setVolume(value / 100);
  }

  return (
    <section
      aria-label={zh ? "音效试听" : "Sound studio"}
      data-sound="off"
      className="not-prose prose-isolate @container text-sm"
    >
      <Panel material={current.material} className="p-3 @md:p-4">
        <div className="rounded-continuous-2xl bg-substrate-surface px-4 py-3 text-substrate-hi @md:px-6 @md:py-4">
          <div
            className="flex flex-wrap items-baseline justify-between gap-1"
            aria-live="polite"
            aria-atomic="true"
          >
            <span className="text-base font-medium">{cue[lang]}</span>
            <span className="font-mono text-xs text-substrate-ink">
              {current.name} · {current.material}
            </span>
          </div>
          <svg
            aria-hidden
            className="my-2 h-24 w-full text-primary"
            viewBox="0 0 600 100"
            preserveAspectRatio="none"
          >
            <path
              d="M150 0V100M300 0V100M450 0V100"
              stroke="var(--substrate-edge)"
              strokeDasharray="3 5"
            />
            <path
              d={wave.path}
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <div className="flex items-center justify-between font-mono text-xs text-substrate-muted tabular-nums">
            <span>0 ms</span>
            <span>48 kHz · {zh ? "单声道" : "Mono"}</span>
            <span>{wave.duration} ms</span>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <Segmented<Material>
            label={zh ? "材质" : "Material"}
            options={[
              { value: "flat", label: surfaces.flat },
              { value: "raised", label: surfaces.raised },
            ]}
            value={current.material}
            onValueChange={(surface) => {
              setMaterial(surface);
              setName(current.name);
              play([{ name: current.name, material: surface }]);
            }}
          />
          <div className="flex min-w-36 flex-1 items-center gap-2 @md:max-w-52">
            <IconButton
              label={audible ? (zh ? "静音" : "Mute") : zh ? "取消静音" : "Unmute"}
              variant="ghost"
              size="sm"
              onClick={() => {
                if (audible) {
                  stop();
                  setMuted(true);
                } else changeVolume(volume || 65);
              }}
            >
              {audible ? <Volume2 aria-hidden /> : <VolumeX aria-hidden />}
            </IconButton>
            <Slider
              aria-label={zh ? "音量" : "Volume"}
              value={audible ? volume : 0}
              onValueChange={(v) => changeVolume(Array.isArray(v) ? v[0] : v)}
            />
            <span className="w-11 shrink-0 text-end font-mono text-xs tabular-nums text-muted-foreground">
              {audible ? volume : 0}%
            </span>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Button
            disabled={!audible}
            onClick={() => (playing ? stop() : play([{ name, material }]))}
          >
            {playing ? <Square aria-hidden /> : <Play aria-hidden />}
            {playing ? (zh ? "停止" : "Stop") : zh ? "播放" : "Play"}
          </Button>
          <Button
            variant="secondary"
            disabled={!audible}
            onClick={() =>
              play([
                { name: current.name, material: "flat" },
                { name: current.name, material: "raised" },
              ])
            }
          >
            {zh ? "对比材质" : "Compare"}
          </Button>
          <Button
            variant="secondary"
            disabled={!audible}
            onClick={() => play(padNames.map((key) => ({ name: key, material })))}
          >
            {zh ? "播放本组" : "Play group"}
          </Button>
          <Button
            variant="ghost"
            className="ms-auto"
            onClick={() => download(current)}
            aria-label={
              zh
                ? `下载 ${cue[lang]} · ${surfaces[current.material]} WAV`
                : `Download ${current.name} · ${current.material} WAV`
            }
          >
            <Download aria-hidden /> WAV
          </Button>
        </div>
        <div
          role="group"
          aria-label={zh ? "分类" : "Categories"}
          className="my-3 flex flex-wrap items-center gap-1 border-t border-border pt-3"
        >
          {(Object.keys(groups) as Group[]).map((key) => (
            <Button
              key={key}
              size="sm"
              variant="ghost"
              aria-pressed={key === cue.group}
              className="aria-pressed:bg-foreground aria-pressed:text-background"
              onClick={() => {
                stop();
                setName(soundNames.find((item) => soundCatalog[item].group === key)!);
              }}
            >
              {groups[key][lang]}
            </Button>
          ))}
        </div>
        <div
          className="grid grid-cols-2 gap-2 @sm:grid-cols-3"
          role="group"
          aria-label={groups[cue.group][lang]}
        >
          {padNames.map((key) => (
            <Button
              key={key}
              variant="secondary"
              aria-pressed={key === current.name}
              onClick={() => {
                setName(key);
                play([{ name: key, material }]);
              }}
              className="h-auto min-h-16 flex-col items-start gap-0.5 rounded-continuous-xl px-3 py-2 text-start whitespace-normal aria-pressed:ring-1 aria-pressed:ring-foreground"
            >
              {soundCatalog[key][lang]}
              <span className="font-mono text-xs font-normal text-muted-foreground">
                {key}
              </span>
            </Button>
          ))}
        </div>
      </Panel>
      <p className="mt-4 text-pretty text-muted-foreground">
        {zh
          ? "点按音效试听。对比时先听平面，再听浮起。按 Esc 停止。"
          : "Choose a cue to hear it. Compare plays flat, then raised. Press Esc to stop."}
      </p>
    </section>
  );
}
