"use client";

import { Button, Countdown, formatCountdown } from "@astrafoundry/design/ui";
import { useState } from "react";

export default function Timer() {
  const [deadline, setDeadline] = useState<number>();
  const [done, setDone] = useState(false);
  const label = "Time remaining";
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="text-3xl font-medium tabular-nums">
        {deadline ? (
          <Countdown deadline={deadline} label={label} onComplete={() => setDone(true)} />
        ) : (
          formatCountdown(10)
        )}
      </div>
      <Button
        variant="secondary"
        onClick={() => {
          setDone(false);
          setDeadline(Date.now() + 10000);
        }}
      >
        {deadline ? "Restart" : "Start timer"}
      </Button>
      <span role="status" className="min-h-5 text-sm">
        {done ? "Time is up" : ""}
      </span>
    </div>
  );
}
