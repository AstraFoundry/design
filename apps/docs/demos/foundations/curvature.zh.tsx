"use client";

import { Label, Slider, Switch } from "@astrafoundry/design/ui";
import { useState, type CSSProperties } from "react";

export default function CurvatureDemoZh() {
  const [radius, setRadius] = useState(32);
  const [overlay, setOverlay] = useState(false);

  const squircleStyle: CSSProperties = {
    borderRadius: radius,
    ["cornerShape" as string]: "squircle",
  };
  const arcStyle: CSSProperties = {
    borderRadius: radius,
  };

  return (
    <div className="flex w-full max-w-xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-48 flex-1 items-center gap-3">
          <span className="text-xs whitespace-nowrap text-muted-foreground">圆角</span>
          <Slider
            aria-label="圆角"
            min={12}
            max={48}
            step={2}
            value={radius}
            onValueChange={(v) => setRadius(Array.isArray(v) ? v[0] : v)}
          />
          <span className="w-10 text-end font-mono text-xs text-foreground tabular-nums">
            {radius}px
          </span>
        </div>
        <Label className="flex items-center gap-2 text-xs text-muted-foreground">
          <Switch checked={overlay} onCheckedChange={setOverlay} />
          <span>叠放对比</span>
        </Label>
      </div>

      {overlay ? (
        <div className="flex items-center justify-center py-2">
          <div className="relative size-36">
            <div
              className="absolute inset-0 border-2 border-dashed border-muted-foreground/50 bg-transparent"
              style={arcStyle}
            />
            <div
              className="absolute inset-0 border-2 border-foreground bg-card/80"
              style={squircleStyle}
            />
            <span className="absolute inset-x-0 bottom-3 text-center font-mono text-[11px] text-muted-foreground">
              实线连续 · 虚线圆弧
            </span>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-center gap-8 py-2">
          <div className="flex flex-col items-center gap-2">
            <div
              className="flex size-32 items-center justify-center border border-foreground/30 bg-card text-xs font-medium text-foreground"
              style={arcStyle}
            >
              border-radius
            </div>
            <span className="text-xs text-muted-foreground">四分之一圆弧</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div
              className="flex size-32 items-center justify-center border border-foreground/30 bg-card text-xs font-medium text-foreground"
              style={squircleStyle}
            >
              continuous
            </div>
            <span className="text-xs text-muted-foreground">连续曲率（自动回退）</span>
          </div>
        </div>
      )}
    </div>
  );
}
