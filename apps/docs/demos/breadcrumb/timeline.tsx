"use client";

import { Timeline } from "@astrafoundry/design/ui";

export default function TimelineDemo() {
  return (
    <Timeline
      label="Deployment history"
      className="w-full max-w-xs"
      items={[
        { id: "queued", title: "Build queued", time: "09:12", detail: "Started by Ada." },
        { id: "passed", title: "Checks passed", time: "09:14", tone: "success" },
        {
          id: "review",
          title: "Waiting for review",
          time: "09:15",
          tone: "info",
          detail: "One approval required.",
        },
      ]}
    />
  );
}
