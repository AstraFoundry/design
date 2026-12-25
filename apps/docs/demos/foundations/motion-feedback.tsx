"use client";

import {
  Button,
  Popover,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
  Switch,
} from "@astrafoundry/design/ui";
import { useState } from "react";

export default function MotionFeedbackDemo() {
  const [checked, setChecked] = useState(true);
  const [pressCount, setPressCount] = useState(0);

  return (
    <div className="grid w-full max-w-xl gap-3 sm:grid-cols-3">
      <div className="flex flex-col justify-between gap-4 rounded-continuous-xl border border-border bg-card p-4">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-muted-foreground">Press</span>
          <code className="font-mono text-xs text-foreground">scale 0.97</code>
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setPressCount((n) => n + 1)}
        >
          {pressCount > 0 ? `Pressed ${pressCount}` : "Hold me"}
        </Button>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-continuous-xl border border-border bg-card p-4">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-muted-foreground">Detent</span>
          <code className="font-mono text-xs text-foreground">--ease-spring</code>
        </div>
        <div className="flex h-8 items-center justify-between gap-2">
          <span className="text-sm text-foreground">{checked ? "On" : "Off"}</span>
          <Switch
            checked={checked}
            onCheckedChange={setChecked}
            aria-label="Spring detent switch"
          />
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-continuous-xl border border-border bg-card p-4">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-muted-foreground">Origin</span>
          <code className="font-mono text-xs text-foreground">from trigger</code>
        </div>
        <Popover>
          <PopoverTrigger render={<Button variant="secondary" size="sm" />}>
            Open popup
          </PopoverTrigger>
          <PopoverPopup className="w-60">
            <PopoverTitle>Anchored popup</PopoverTitle>
            <PopoverDescription>
              Expands from the button on a spring.
            </PopoverDescription>
          </PopoverPopup>
        </Popover>
      </div>
    </div>
  );
}
