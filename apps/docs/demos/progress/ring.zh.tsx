"use client";

import { AnimatedNumber, Meter, Slider } from "@astrafoundry/design/ui";
import { useState } from "react";

export default function ProgressRing() {
  const [used, setUsed] = useState(136);
  return (
    <div className="flex w-full max-w-64 items-center gap-5">
      <Meter
        aria-label="云存储空间"
        shape="ring"
        value={used}
        max={200}
        ringLabel={
          <AnimatedNumber
            value={used / 200}
            locale="zh-CN"
            format={{ style: "percent" }}
          />
        }
      />
      <div className="min-w-0 flex-1">
        <p className="font-medium">云存储空间</p>
        <p className="mt-1 mb-2 text-sm text-muted-foreground tabular-nums">
          已用 {used} / 200 GB
        </p>
        <Slider
          aria-label="已用空间，单位 GB"
          value={used}
          max={200}
          step={2}
          onValueChange={(v) => {
            if (typeof v === "number") setUsed(v);
          }}
        />
      </div>
    </div>
  );
}
