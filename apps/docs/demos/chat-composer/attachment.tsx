"use client";

import {
  ChatAttachment,
  ChatComposer,
  ChatMessage,
  ChatUsage,
} from "@astrafoundry/design/ui";
import { useState } from "react";
import { mina } from "@/lib/avatars/portraits";

export default function ComposeWithFile() {
  const [draft, setDraft] = useState("Make a packing list for the shoot.");
  const [files, setFiles] = useState<File[]>(() => [
    new File(["Sunrise at the lake at 6:30 AM. Bring a tripod."], "shoot-plan.md", {
      type: "text/markdown",
    }),
  ]);
  const [sent, setSent] = useState<{ text: string; files: File[] }>();

  return (
    <div className="grid w-full min-w-0 max-w-lg gap-5">
      {sent && (
        <ChatMessage
          name="You"
          kind="person"
          avatarSrc={mina.src}
          own
          after={
            sent.files.length > 0 && (
              <div className="flex flex-wrap justify-end gap-1.5">
                {sent.files.map((file, index) => (
                  <ChatAttachment key={index} file={file} />
                ))}
              </div>
            )
          }
        >
          {sent.text}
        </ChatMessage>
      )}
      <ChatComposer
        label="Message"
        value={draft}
        onValueChange={setDraft}
        maxLength={1024}
        actions={
          <ChatUsage
            label="Characters"
            value={draft.length}
            max={1024}
            className="ms-2"
          />
        }
        placeholder="Write a message"
        sendLabel="Send"
        attachments={{
          files,
          onFilesChange: setFiles,
          menuLabel: "Add",
          addLabel: "Upload files",
          imageLabel: "Add images",
          removeLabel: (file) => `Remove ${file.name}`,
        }}
        expandLabel="Expand editor"
        collapseLabel="Collapse editor"
        onSend={(text) => {
          setSent({ text, files });
          setDraft("");
          setFiles([]);
        }}
      />
    </div>
  );
}
