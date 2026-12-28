"use client";

import { AnimatedNumber, Segmented } from "@astrafoundry/design/ui";
import { useState } from "react";

export default function AnimatedNumberBasic() {
  const [period, setPeriod] = useState("7 天");
  const users = { "7 天": 1240, "14 天": 2555, "30 天": 2880 };
  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="text-sm text-muted-foreground">活跃用户</p>
        <AnimatedNumber
          className="text-3xl"
          value={users[period as keyof typeof users]}
          locale="zh-CN"
          aria-live="polite"
        />
      </div>
      <Segmented
        label="时间范围"
        value={period}
        onValueChange={setPeriod}
        options={Object.keys(users).map((value) => ({ value, label: value }))}
      />
    </div>
  );
}
