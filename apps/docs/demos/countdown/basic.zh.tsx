"use client";

import { Button, Countdown, formatCountdown } from "@astrafoundry/design/ui";
import { useState } from "react";

export default function Timer() {
  const [deadline, setDeadline] = useState<number>();
  const [done, setDone] = useState(false);
  const label = "剩余时间";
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
        {deadline ? "重新开始" : "开始计时"}
      </Button>
      <span role="status" className="min-h-5 text-sm">
        {done ? "时间到" : ""}
      </span>
    </div>
  );
}
