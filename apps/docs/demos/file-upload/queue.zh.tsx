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

  if (!items.length) return <p role="status">队列已清空</p>;
  return (
    <UploadQueue
      className="w-full max-w-xs"
      label="上传队列"
      items={items}
      statusLabels={{
        queued: "等待中",
        uploading: "上传中",
        paused: "已暂停",
        error: "上传失败",
        complete: "已上传",
      }}
      actions={{
        pause: action("暂停", "paused"),
        resume: action("继续", "uploading"),
        retry: action("重试", "uploading"),
        cancel: action("取消"),
        remove: action("移除"),
      }}
    />
  );
}
