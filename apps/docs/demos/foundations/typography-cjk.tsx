"use client";

import { Label, Segmented, Slider, Switch } from "@astrafoundry/design/ui";
import { useState } from "react";

type AutospaceMode = "normal" | "no-autospace";

export default function TypographyCjkDemo() {
  const [autospace, setAutospace] = useState<AutospaceMode>("normal");
  const [protect, setProtect] = useState(true);
  const [width, setWidth] = useState(224);

  const unitSpace = protect ? "\u00A0" : " ";

  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented
          label="text-autospace"
          value={autospace}
          onValueChange={setAutospace}
          options={[
            { value: "normal", label: "normal" },
            { value: "no-autospace", label: "no-autospace" },
          ]}
        />
        <Label className="flex cursor-pointer items-center gap-2 text-xs text-muted-foreground">
          <Switch checked={protect} onCheckedChange={setProtect} />
          <span>Bind units &amp; phrases</span>
        </Label>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs whitespace-nowrap text-muted-foreground">
          Container width
        </span>
        <Slider
          aria-label="Container width"
          min={160}
          max={380}
          step={4}
          value={width}
          onValueChange={(v) => setWidth(Array.isArray(v) ? v[0] : v)}
        />
        <span className="w-14 text-end font-mono text-xs text-foreground tabular-nums">
          {width}
          {"\u00A0"}px
        </span>
      </div>

      <div className="flex flex-col gap-4 rounded-continuous-2xl border border-border bg-card p-6">
        <div
          className={
            "max-w-full rounded-continuous-xl border border-dashed border-foreground/20 p-4 " +
            (autospace === "normal"
              ? "[text-autospace:normal]"
              : "[text-autospace:no-autospace]")
          }
          style={{ width }}
        >
          <p className="text-lg leading-snug font-medium text-foreground">
            Configure Sunbeam{" "}
            <span className={protect ? "whitespace-nowrap" : undefined}>
              排版规范
            </span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {`已导出3个PNG文件，共128${unitSpace}MB，正文建议不低于16${unitSpace}px，剩余配额128${unitSpace}GB。`}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {`Archive quota: 128${unitSpace}GB available, minimum 16${unitSpace}px body copy.`}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted-foreground">
          <span>
            text-autospace:{" "}
            <span className="text-foreground">{autospace}</span> ·{" "}
            {protect ? "128&nbsp;GB + nowrap" : "plain spaces"}
          </span>
          <span>No manual CJK spaces in source</span>
        </div>
      </div>
    </div>
  );
}
