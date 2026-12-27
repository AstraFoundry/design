"use client";

import { UploadQueue, type UploadItem } from "@astrafoundry/design/ui";
import { useEffect, useState } from "react";

export default function Transfers() {
  const [items, setItems] = useState<UploadItem[]>([
    { id: "1", name: "Field notes.pdf", status: "paused", progress: 64 },
    { id: "2", name: "River.jpg", status: "error" },
  ]);
  // Demonstration only. In production these updates come from the uploader.
  const active = items.some((item) => item.status === "uploading");
  useEffect(() => {
    if (!active) return;
    const timer = setInterval(() => {
      setItems((old) =>
        old.map((item) => {
          if (item.status !== "uploading") return item;
          const progress = Math.min((item.progress ?? 0) + 2, 100);
          return {
            ...item,
            progress,
            status: progress === 100 ? "complete" : "uploading",
          };
        }),
      );
    }, 200);
    return () => clearInterval(timer);
  }, [active]);

  function action(label: string, status?: UploadItem["status"]) {
    return {
      label: ({ name }: UploadItem) => label + " " + name,
      onClick: ({ id }: UploadItem) =>
        setItems((old) =>
          status
            ? old.map((item) => (item.id === id ? { ...item, status } : item))
            : old.filter((item) => item.id !== id),
        ),
    };
  }

  if (!items.length) return <p role="status">Queue cleared</p>;
  return (
    <UploadQueue
      className="w-full max-w-xs"
      label="Uploads"
      items={items}
      statusLabels={{
        queued: "Queued",
        uploading: "Uploading",
        paused: "Paused",
        error: "Upload failed",
        complete: "Uploaded",
      }}
      actions={{
        pause: action("Pause", "paused"),
        resume: action("Resume", "uploading"),
        retry: action("Retry", "uploading"),
        cancel: action("Cancel"),
        remove: action("Remove"),
      }}
    />
  );
}
