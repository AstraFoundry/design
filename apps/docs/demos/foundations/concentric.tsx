"use client";

import { Label, Segmented, Slider, Switch } from "@astrafoundry/design/ui";
import { useState } from "react";

type Preset = "panel" | "popover" | "card" | "custom";

const PRESETS: Record<Exclude<Preset, "custom">, { outer: number; padding: number }> = {
  panel: { outer: 28, padding: 8 },
  popover: { outer: 14, padding: 4 },
  card: { outer: 24, padding: 12 },
};

export default function ConcentricDemo() {
  const [preset, setPreset] = useState<Preset>("panel");
  const [outer, setOuter] = useState(28);
  const [padding, setPadding] = useState(8);
  const [concentric, setConcentric] = useState(true);

  const inner = concentric ? Math.max(0, outer - padding) : outer;

  const applyPreset = (next: Preset) => {
    setPreset(next);
    if (next !== "custom") {
      setOuter(PRESETS[next].outer);
      setPadding(PRESETS[next].padding);
    }
  };

  return (
    <div className="flex w-full max-w-xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented
          label="Preset"
          value={preset}
          onValueChange={applyPreset}
          options={[
            { value: "panel", label: "Panel" },
            { value: "popover", label: "Popover" },
            { value: "card", label: "Card" },
          ]}
        />
        <Label className="flex items-center gap-2 text-xs text-muted-foreground">
          <Switch checked={concentric} onCheckedChange={setConcentric} />
          <span>Concentric</span>
        </Label>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-8 py-2">
        <div
          className="relative flex size-48 items-stretch border border-foreground/25 bg-card transition-[border-radius,padding] duration-(--duration-toggle) ease-out"
          style={{ borderRadius: outer, padding }}
        >
          <div
            className="flex flex-1 flex-col items-center justify-center gap-1 border border-foreground/45 bg-flat-face transition-[border-radius] duration-(--duration-toggle) ease-out"
            style={{ borderRadius: inner }}
          >
            <span className="font-mono text-2xl font-medium text-foreground tabular-nums">
              {inner}px
            </span>
            <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
              {concentric
                ? `${outer} − ${padding} = ${inner}`
                : `inner = outer = ${outer}`}
            </span>
          </div>
        </div>

        <div className="flex w-full max-w-52 flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Outer radius</span>
              <span className="font-mono text-foreground tabular-nums">{outer}px</span>
            </div>
            <Slider
              aria-label="Outer radius"
              min={8}
              max={40}
              step={2}
              value={outer}
              onValueChange={(v) => {
                setPreset("custom");
                setOuter(Array.isArray(v) ? v[0] : v);
              }}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Padding</span>
              <span className="font-mono text-foreground tabular-nums">{padding}px</span>
            </div>
            <Slider
              aria-label="Padding"
              min={0}
              max={24}
              step={2}
              value={padding}
              onValueChange={(v) => {
                setPreset("custom");
                setPadding(Array.isArray(v) ? v[0] : v);
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
