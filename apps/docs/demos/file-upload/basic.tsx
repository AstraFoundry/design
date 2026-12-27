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
        label="Choose or drop files"
        description="Images or PDFs up to 5 MB each"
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
                const feedback =
                  reason === "size" ? "Too large" : "Unsupported file type";
                return file.name + " · " + feedback;
              })
              .join(", "),
          )
        }
      />
      <AttachmentList
        label="Attachments"
        items={items}
        removeLabel={({ name }) => "Remove " + name}
        onRemove={({ id }) => setItems((old) => old.filter((item) => item.id !== id))}
      />
    </div>
  );
}
