"use client";

import {
  ChatAttachment,
  ChatComposer,
  ChatMessage,
  IconButton,
} from "@astrafoundry/design/ui";
import { Paperclip } from "@astrafoundry/icons/paperclip";
import { useRef, useState } from "react";

export default function ComposeWithFile() {
  const picker = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState("shoot-plan.pdf");
  const [sent, setSent] = useState<{ text: string; file: string }>();

  return (
    <div className="grid w-full min-w-0 max-w-xl gap-5">
      {sent && (
        <ChatMessage
          name="You"
          kind="person"
          own
          after={sent.file && <ChatAttachment className="ms-auto" name={sent.file} />}
        >
          {sent.text}
        </ChatMessage>
      )}
      <input
        hidden
        type="file"
        ref={picker}
        onChange={(event) => {
          const next = event.target.files?.[0];
          if (next) setFile(next.name);
          event.target.value = "";
        }}
      />
      <ChatComposer
        label="Message"
        defaultValue="Make a packing list for the shoot."
        placeholder="Write a message"
        context={
          file && (
            <ChatAttachment
              name={file}
              removeLabel={`Remove ${file}`}
              onRemove={() => setFile("")}
            />
          )
        }
        actions={
          <IconButton
            size="sm"
            label="Attach a file"
            onClick={() => picker.current?.click()}
          >
            <Paperclip aria-hidden />
          </IconButton>
        }
        allowEmpty={!!file}
        sendLabel="Send"
        onSend={(text) => {
          setSent({ text, file });
          setFile("");
        }}
      />
    </div>
  );
}
