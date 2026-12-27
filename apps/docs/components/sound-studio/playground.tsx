"use client";

import {
  bindSounds,
  createSoundPlayer,
  type Material,
  type SoundName,
} from "@astrafoundry/design/sounds";
import { cn } from "@astrafoundry/design";
import {
  Badge,
  Button,
  Checkbox,
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
  IconButton,
  Panel,
  Popover,
  PopoverClose,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
  Segmented,
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
  Slider,
  Switch,
  Tab,
  TabPanel,
  Tabs,
  TabsList,
  useToast,
} from "@astrafoundry/design/ui";
import { Ban } from "@astrafoundry/icons/ban";
import { Bell } from "@astrafoundry/icons/bell";
import { Sliders } from "@astrafoundry/icons/sliders";
import { Trash } from "@astrafoundry/icons/trash";
import { Volume2 } from "@astrafoundry/icons/volume-2";
import { VolumeX } from "@astrafoundry/icons/volume-x";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { useDocsLang } from "../lang";
import { getStudioCopy, type StudioLang } from "./copy";
import {
  cueMetaByName,
  readStudioPrefs,
  volumeToGain,
  writeStudioPrefs,
  type StudioPrefs,
} from "./data";

const PREFS_EVENT = "sunbeam-studio-prefs";
const MAX_TRACE = 5;

interface TraceEntry {
  id: number;
  name: SoundName;
  material: Material;
  deltaMs: number;
  source: string;
}

export interface SoundPlaygroundProps {
  lang?: StudioLang;
}

export function SoundPlayground({ lang: langProp }: SoundPlaygroundProps = {}) {
  const contextLang = useDocsLang();
  const lang = langProp ?? contextLang;
  const copy = useMemo(() => getStudioCopy(lang), [lang]);
  const toast = useToast();

  const switchId = useId();
  const checkboxId = useId();

  const [prefs, setPrefs] = useState<StudioPrefs>({
    muted: false,
    volume: 0.85,
    material: "flat",
  });
  const [stageMaterial, setStageMaterial] = useState<Material>("flat");
  const [switchOn, setSwitchOn] = useState(true);
  const [checked, setChecked] = useState(false);
  const [density, setDensity] = useState("default");
  const [tab, setTab] = useState("overview");
  const [stepsValue, setStepsValue] = useState(40);
  const [selectValue, setSelectValue] = useState("wav48");
  const [trace, setTrace] = useState<TraceEntry[]>([]);

  const prefsRef = useRef(prefs);
  prefsRef.current = prefs;
  const playerRef = useRef<ReturnType<typeof createSoundPlayer> | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const popupCleanupsRef = useRef<Map<HTMLElement, () => void>>(new Map());
  const traceSeqRef = useRef(0);
  const lastTraceAtRef = useRef<number | null>(null);

  const ensurePlayer = useCallback(() => {
    if (!playerRef.current) {
      playerRef.current = createSoundPlayer({
        enabled: !prefsRef.current.muted,
        volume: volumeToGain(prefsRef.current.volume),
      });
    }
    return playerRef.current;
  }, []);

  const recordCue = useCallback((name: SoundName, material: Material, source: string) => {
    const now = performance.now();
    const prev = lastTraceAtRef.current;
    const deltaMs = prev === null ? 0 : Math.min(99999, Math.round(now - prev));
    lastTraceAtRef.current = now;
    const id = ++traceSeqRef.current;
    setTrace((current) => [{ id, name, material, deltaMs, source }, ...current].slice(0, MAX_TRACE));
  }, []);

  const createTracedPlayer = useCallback(
    (source: string) => ({
      play(name: SoundName, surface: Material = "flat") {
        recordCue(name, surface, source);
        const currentPrefs = prefsRef.current;
        if (currentPrefs.muted || currentPrefs.volume <= 0) return;
        const player = ensurePlayer();
        player.setEnabled(true);
        player.setVolume(volumeToGain(currentPrefs.volume));
        player.play(name, surface);
      },
    }),
    [ensurePlayer, recordCue],
  );

  const updatePrefs = useCallback((patch: Partial<StudioPrefs>) => {
    setPrefs((prev) => {
      const next: StudioPrefs = { ...prev, ...patch };
      writeStudioPrefs(next);
      window.dispatchEvent(new CustomEvent<StudioPrefs>(PREFS_EVENT, { detail: next }));
      if (playerRef.current) {
        playerRef.current.setEnabled(!next.muted);
        playerRef.current.setVolume(volumeToGain(next.volume));
      }
      return next;
    });
  }, []);

  // Hydrate shared mute/volume preferences and listen for updates from SoundStudio.
  useEffect(() => {
    const stored = readStudioPrefs();
    setPrefs(stored);
    setStageMaterial(stored.material);

    const onCustom = (event: Event) => {
      const detail = (event as CustomEvent<StudioPrefs>).detail;
      if (!detail) return;
      setPrefs(detail);
      if (playerRef.current) {
        playerRef.current.setEnabled(!detail.muted);
        playerRef.current.setVolume(volumeToGain(detail.volume));
      }
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key !== "sunbeam-sound-studio-prefs-v1") return;
      const next = readStudioPrefs();
      setPrefs(next);
      if (playerRef.current) {
        playerRef.current.setEnabled(!next.muted);
        playerRef.current.setVolume(volumeToGain(next.volume));
      }
    };
    window.addEventListener(PREFS_EVENT, onCustom);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(PREFS_EVENT, onCustom);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  // Bind the inline interactive stage.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const unbind = bindSounds(el, createTracedPlayer("stage"));
    return () => {
      unbind();
    };
  }, [createTracedPlayer]);

  // Cleanup any portaled popup bindings and dispose the player on unmount.
  useEffect(() => {
    return () => {
      for (const cleanup of popupCleanupsRef.current.values()) cleanup();
      popupCleanupsRef.current.clear();
      playerRef.current?.dispose();
      playerRef.current = null;
    };
  }, []);

  // Track portaled Base UI popup DOM elements so clicks inside Dialog/Select/Popover fire sounds & trace.
  const bindPopup = useCallback(
    (source: string) => (el: HTMLElement | null) => {
      if (!el) {
        // Prune detached nodes from previous portal mounts.
        for (const [node, cleanup] of popupCleanupsRef.current.entries()) {
          if (!node.isConnected) {
            cleanup();
            popupCleanupsRef.current.delete(node);
          }
        }
        return;
      }
      if (popupCleanupsRef.current.has(el)) return;
      const unbind = bindSounds(el, createTracedPlayer(source));
      popupCleanupsRef.current.set(el, unbind);
    },
    [createTracedPlayer],
  );

  const densityOptions = useMemo(
    () => [
      { value: "compact", label: copy.controls.segmentedOptions[0] },
      { value: "default", label: copy.controls.segmentedOptions[1] },
      { value: "relaxed", label: copy.controls.segmentedOptions[2] },
    ],
    [copy.controls.segmentedOptions],
  );

  const selectItems = useMemo(
    () => [
      { value: "wav48", label: copy.controls.selectOptions[0] },
      { value: "wav44", label: copy.controls.selectOptions[1] },
      { value: "json", label: copy.controls.selectOptions[2] },
    ],
    [copy.controls.selectOptions],
  );

  const audible = !prefs.muted && prefs.volume > 0;

  return (
    <section
      aria-label={copy.playgroundTitle}
      className="not-prose prose-isolate @container my-6 text-sm"
    >
      <div className="overflow-hidden rounded-continuous-2xl border border-border bg-card">
        {/* Compact toolbar (excluded from bindSounds via data-sound="off") */}
        <div
          data-material="flat"
          data-sound="off"
          className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-2.5 @md:px-4"
        >
          <div className="flex min-w-0 flex-col gap-0.5">
            <h3 className="text-sm font-medium text-foreground">{copy.playgroundTitle}</h3>
            <p className="text-xs text-muted-foreground">{copy.playgroundLead}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Segmented<Material>
              label={copy.materialToggle}
              value={stageMaterial}
              onValueChange={setStageMaterial}
              options={[
                { value: "flat", label: copy.flat },
                { value: "raised", label: copy.raised },
              ]}
              className="[&_button]:h-7 [&_button]:px-2.5 [&_button]:text-xs"
            />
            <IconButton
              label={audible ? copy.mute : copy.unmute}
              variant="ghost"
              size="sm"
              aria-pressed={!audible}
              onClick={() => {
                if (audible) updatePrefs({ muted: true });
                else updatePrefs({ muted: false, volume: prefs.volume || 0.85 });
              }}
            >
              {audible ? <Volume2 aria-hidden /> : <VolumeX aria-hidden />}
            </IconButton>
          </div>
        </div>

        {/* Quiet inline muted notice */}
        {!audible ? (
          <div
            data-material="flat"
            data-sound="off"
            role="status"
            aria-live="polite"
            className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-flat-face px-3 py-2 text-xs text-muted-foreground @md:px-4"
          >
            <span>{copy.mutedStatus}</span>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => updatePrefs({ muted: false, volume: prefs.volume || 0.85 })}
            >
              {copy.unmuteAction}
            </Button>
          </div>
        ) : null}

        {/* Stage + Live Cue Trace */}
        <div className="grid grid-cols-1 @lg:grid-cols-[minmax(0,1fr)_16.5rem]">
          {/* Interactive stage — bound with bindSounds on native wrapper div */}
          <div
            ref={stageRef}
            data-material={stageMaterial}
            className="bg-dot-grid bg-canvas p-3 @md:p-4"
          >
            <Panel
              material={stageMaterial}
              className="flex flex-col gap-4 p-4"
            >
              {/* Action buttons + Toast */}
              <div className="flex flex-wrap items-center gap-2">
                <Button variant="secondary" data-sound="press">
                  {copy.controls.button}
                </Button>
                <Button variant="secondary">
                  {copy.controls.buttonSecondary}
                </Button>
                <Button
                  variant="ghost"
                  data-sound="success"
                  onClick={() =>
                    toast.add({
                      title: copy.controls.toastTitle,
                      description: copy.controls.toastDesc,
                      type: "success",
                    })
                  }
                >
                  <Bell aria-hidden />
                  {copy.controls.toast}
                </Button>
              </div>

              {/* Switch & Checkbox */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
                <label
                  htmlFor={switchId}
                  className="inline-flex cursor-pointer items-center gap-2 text-sm text-foreground select-none"
                >
                  <Switch
                    id={switchId}
                    size="sm"
                    checked={switchOn}
                    onCheckedChange={setSwitchOn}
                  />
                  <span>{copy.controls.switch}</span>
                </label>
                <label
                  htmlFor={checkboxId}
                  className="inline-flex cursor-pointer items-center gap-2 text-sm text-foreground select-none"
                >
                  <Checkbox
                    id={checkboxId}
                    checked={checked}
                    onCheckedChange={(v) => setChecked(Boolean(v))}
                  />
                  <span>{copy.controls.checkbox}</span>
                </label>
              </div>

              {/* Segmented & Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Segmented
                  label={copy.controls.segmented}
                  value={density}
                  onValueChange={setDensity}
                  options={densityOptions}
                />
              </div>

              <Tabs value={tab} onValueChange={(v) => setTab(String(v))}>
                <TabsList variant="segmented" aria-label={copy.controls.tabs}>
                  <Tab value="overview">{copy.controls.tabOptions[0]}</Tab>
                  <Tab value="specs">{copy.controls.tabOptions[1]}</Tab>
                  <Tab value="logs">{copy.controls.tabOptions[2]}</Tab>
                </TabsList>
                <TabPanel value="overview" className="pt-2 text-xs text-muted-foreground">
                  {lang === "zh"
                    ? `当前舞台材质：${stageMaterial}（切换顶部按钮对比不同共振）`
                    : `Stage material: ${stageMaterial} — flip the switch above to compare resonance.`}
                </TabPanel>
                <TabPanel value="specs" className="pt-2 text-xs text-muted-foreground">
                  {lang === "zh"
                    ? "所有控件复用 bindSounds，无需逐个手写 onClick。"
                    : "All controls share one bindSounds observer with zero per-control wiring."}
                </TabPanel>
                <TabPanel value="logs" className="pt-2 text-xs text-muted-foreground">
                  {lang === "zh"
                    ? `最近触发记录：${trace.length} / ${MAX_TRACE}`
                    : `Recent cues recorded: ${trace.length} / ${MAX_TRACE}`}
                </TabPanel>
              </Tabs>

              {/* Stepped Slider */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Sliders aria-hidden className="size-3.5" />
                    {copy.controls.slider}
                  </span>
                  <span className="font-mono tabular-nums text-foreground">
                    {stepsValue}%
                  </span>
                </div>
                <Slider
                  aria-label={copy.controls.slider}
                  min={0}
                  max={100}
                  step={10}
                  value={stepsValue}
                  onValueChange={(v) => setStepsValue(Array.isArray(v) ? v[0] : v)}
                />
              </div>

              {/* Portaled overlays (raised material + callback ref binding) */}
              <div className="flex flex-wrap items-center gap-2 border-t border-border/80 pt-3">
                <Select
                  items={selectItems}
                  value={selectValue}
                  onValueChange={(v) => {
                    if (v) setSelectValue(v);
                  }}
                >
                  <SelectTrigger size="sm" aria-label={copy.controls.select}>
                    <SelectValue placeholder={copy.controls.selectPlaceholder} />
                  </SelectTrigger>
                  <SelectPopup ref={bindPopup("select")}>
                    {selectItems.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectPopup>
                </Select>

                <Dialog>
                  <DialogTrigger
                    render={<Button size="sm" variant="secondary" />}
                  >
                    {copy.controls.dialog}
                  </DialogTrigger>
                  <DialogPopup
                    ref={bindPopup("dialog")}
                    size="sm"
                    closeLabel={copy.controls.dialogCancel}
                  >
                    <DialogTitle>{copy.controls.dialogTitle}</DialogTitle>
                    <DialogDescription>{copy.controls.dialogBody}</DialogDescription>
                    <DialogFooter>
                      <DialogClose
                        render={<Button variant="secondary" data-sound="cancel" />}
                      >
                        {copy.controls.dialogCancel}
                      </DialogClose>
                      <DialogClose
                        render={<Button variant="secondary" data-sound="confirm" />}
                      >
                        {copy.controls.dialogConfirm}
                      </DialogClose>
                    </DialogFooter>
                  </DialogPopup>
                </Dialog>

                <Popover>
                  <PopoverTrigger
                    render={<Button size="sm" variant="secondary" />}
                  >
                    {copy.controls.popover}
                  </PopoverTrigger>
                  <PopoverPopup ref={bindPopup("popover")} className="w-64">
                    <PopoverTitle>{copy.controls.popover}</PopoverTitle>
                    <PopoverDescription className="mt-1 text-xs">
                      {copy.controls.popoverBody}
                    </PopoverDescription>
                    <div className="mt-3 flex justify-end">
                      <PopoverClose
                        render={<Button size="sm" variant="secondary" data-sound="confirm" />}
                      >
                        {copy.controls.dialogConfirm}
                      </PopoverClose>
                    </div>
                  </PopoverPopup>
                </Popover>
              </div>

              {/* Explicit audible vs data-sound="off" opt-out pair */}
              <div className="flex flex-wrap items-center gap-2 border-t border-border/80 pt-3">
                <Button size="sm" variant="secondary" data-sound="tap">
                  {copy.controls.audibleControl}
                </Button>
                <Button size="sm" variant="ghost" data-sound="off">
                  <Ban aria-hidden />
                  <span>{copy.silentDemoLabel}</span>
                </Button>
                <code className="font-mono text-[11px] text-muted-foreground">
                  {copy.silentDemoNote}
                </code>
              </div>
            </Panel>
          </div>

          {/* Live Cue Trace */}
          <aside
            data-sound="off"
            aria-label={copy.traceTitle}
            className="flex flex-col border-t border-border bg-card @lg:border-s @lg:border-t-0"
          >
            <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-2">
              <span className="text-xs font-medium text-foreground">
                {copy.traceTitle}
              </span>
              <button
                type="button"
                disabled={trace.length === 0}
                onClick={() => {
                  setTrace([]);
                  lastTraceAtRef.current = null;
                }}
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] text-muted-foreground",
                  "transition-colors hover:bg-flat-face-hover hover:text-foreground disabled:opacity-40 disabled:pointer-events-none",
                  "focus-visible:outline-2 focus-visible:outline-ring",
                )}
              >
                <Trash aria-hidden className="size-3" />
                {copy.traceClear}
              </button>
            </div>
            <div className="flex flex-1 flex-col p-2">
              {trace.length === 0 ? (
                <p className="px-2 py-6 text-center text-xs leading-relaxed text-muted-foreground">
                  {copy.traceEmpty}
                </p>
              ) : (
                <ol className="m-0 flex list-none flex-col gap-1 p-0">
                  {trace.map((entry, idx) => (
                    <li
                      key={entry.id}
                      className={cn(
                        "flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs transition-colors",
                        idx === 0 ? "bg-flat-face-pressed" : "bg-flat-face/60",
                      )}
                    >
                      <div className="flex min-w-0 flex-col gap-0.5">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate font-mono font-medium text-foreground">
                            {entry.name}
                          </span>
                          <Badge
                            variant="outline"
                            className="h-4 px-1.5 text-[10px] font-normal"
                          >
                            {entry.material === "flat" ? copy.flat : copy.raised}
                          </Badge>
                        </div>
                        <span className="truncate text-[11px] text-muted-foreground">
                          {cueMetaByName[entry.name][lang]} · {entry.source}
                        </span>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] tabular-nums text-faint">
                        +{entry.deltaMs} ms
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
