"use client";

import { AnimatedNumber, Segmented } from "@astrafoundry/design/ui";
import { useState } from "react";

export default function AnimatedNumberBasic() {
  const [period, setPeriod] = useState("7d");
  const users = { "7d": 1240, "14d": 2555, "30d": 2880 };
  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="text-sm text-muted-foreground">Active users</p>
        <AnimatedNumber
          className="text-3xl"
          value={users[period as keyof typeof users]}
          locale="en-US"
          aria-live="polite"
        />
      </div>
      <Segmented
        label="Time range"
        value={period}
        onValueChange={setPeriod}
        options={Object.keys(users).map((value) => ({ value, label: value }))}
      />
    </div>
  );
}
