"use client";

import { AnimatedNumber, Meter, Slider } from "@astrafoundry/design/ui";
import { useState } from "react";

export default function ProgressRing() {
  const [used, setUsed] = useState(136);
  return (
    <div className="flex w-full max-w-64 items-center gap-5">
      <Meter
        aria-label="Cloud storage"
        shape="ring"
        value={used}
        max={200}
        ringLabel={<AnimatedNumber value={used / 200} format={{ style: "percent" }} />}
      />
      <div className="min-w-0 flex-1">
        <p className="font-medium">Cloud storage</p>
        <p className="mt-1 mb-2 text-sm text-muted-foreground tabular-nums">
          {used} of 200 GB
        </p>
        <Slider
          aria-label="Used space in GB"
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
