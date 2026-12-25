"use client";

import { Segmented } from "@astrafoundry/design/ui";
import { useState } from "react";

const CELLS = ["01", "02", "03", "04", "05", "06"];

export default function GridLinesDemo() {
  const [mode, setMode] = useState<"gap" | "double">("gap");

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <Segmented
          label="Hairline technique"
          value={mode}
          onValueChange={setMode}
          options={[
            { value: "gap", label: "1px gap" },
            { value: "double", label: "Cell borders" },
          ]}
        />
        <span className="font-mono text-xs text-muted-foreground tabular-nums">
          {mode === "gap" ? "seam: 1px" : "seam: 2px"}
        </span>
      </div>

      {mode === "gap" ? (
        <div className="grid grid-cols-3 gap-px overflow-hidden rounded-continuous-xl border border-foreground/35 bg-foreground/35">
          {CELLS.map((label) => (
            <div
              key={label}
              className="flex h-16 items-center justify-center bg-card font-mono text-xs text-muted-foreground tabular-nums"
            >
              {label}
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-3 overflow-hidden rounded-continuous-xl">
          {CELLS.map((label) => (
            <div
              key={label}
              className="flex h-16 items-center justify-center border border-foreground/35 bg-card font-mono text-xs text-muted-foreground tabular-nums"
            >
              {label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
