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
  const [file, setFile] = useState("拍摄计划.pdf");
  const [sent, setSent] = useState<{ text: string; file: string }>();

  return (
    <div className="grid w-full min-w-0 max-w-xl gap-5">
      {sent && (
        <ChatMessage
          name="我"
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
        label="消息"
        defaultValue="按拍摄计划整理一份器材清单。"
        placeholder="输入消息"
        context={
          file && (
            <ChatAttachment
              name={file}
              removeLabel={`移除${file}`}
              onRemove={() => setFile("")}
            />
          )
        }
        actions={
          <IconButton size="sm" label="添加附件" onClick={() => picker.current?.click()}>
            <Paperclip aria-hidden />
          </IconButton>
        }
        allowEmpty={!!file}
        sendLabel="发送"
        onSend={(text) => {
          setSent({ text, file });
          setFile("");
        }}
      />
    </div>
  );
}
