"use client";

import { AttachmentList, FileUpload, type AttachmentItem } from "@astrafoundry/design/ui";
import { useState } from "react";

export default function Attachments() {
  const [items, setItems] = useState<AttachmentItem[]>([]);
  const [error, setError] = useState("");
  return (
    <div className="w-full max-w-sm">
      <FileUpload
        multiple
        accept="image/*,.pdf"
        maxSize={5 * 1024 * 1024}
        label="选择或拖入文件"
        description="图片或 PDF，每个文件最多 5 MB"
        error={error}
        onFiles={(files) => {
          setError("");
          const added = files.map(({ name, size }) => ({
            id: crypto.randomUUID(),
            name,
            detail: Math.ceil(size / 1024) + " KB",
          }));
          setItems((old) => [...old, ...added]);
        }}
        onReject={(rejected) =>
          setError(
            rejected
              .map(({ file, reason }) => {
                const feedback = reason === "size" ? "文件太大" : "文件类型不支持";
                return file.name + " · " + feedback;
              })
              .join(", "),
          )
        }
      />
      <AttachmentList
        label="附件"
        items={items}
        removeLabel={({ name }) => "移除 " + name}
        onRemove={({ id }) => setItems((old) => old.filter((item) => item.id !== id))}
      />
    </div>
  );
}
