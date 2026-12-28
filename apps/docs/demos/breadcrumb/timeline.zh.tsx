"use client";

import { Timeline } from "@astrafoundry/design/ui";

export default function TimelineDemo() {
  return (
    <Timeline
      label="部署记录"
      className="w-full max-w-xs"
      items={[
        { id: "queued", title: "构建已排队", time: "09:12", detail: "周宁发起了构建。" },
        { id: "passed", title: "检查通过", time: "09:14", tone: "success" },
        {
          id: "review",
          title: "等待审核",
          time: "09:15",
          tone: "info",
          detail: "需要一人批准。",
        },
      ]}
    />
  );
}
