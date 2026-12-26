"use client";

import {
  ChatAttachment,
  ChatComposer,
  ChatMessage,
  ChatUsage,
} from "@astrafoundry/design/ui";
import { useState } from "react";
import { imageLabels } from "../chat/labels";
import { mina } from "@/lib/avatars/portraits";

export default function ComposeWithFile() {
  const [draft, setDraft] = useState("按拍摄计划整理一份器材清单。");
  const [files, setFiles] = useState<File[]>(() => [
    new File(["清晨 6:30 在湖边拍摄日出，需要长曝光。"], "拍摄计划.md", {
      type: "text/markdown",
    }),
  ]);
  const [sent, setSent] = useState<{ text: string; files: File[] }>();

  return (
    <div className="grid w-full min-w-0 max-w-lg gap-5">
      {sent && (
        <ChatMessage
          name="我"
          kind="person"
          avatarSrc={mina.src}
          own
          after={
            sent.files.length > 0 && (
              <div className="flex flex-wrap justify-end gap-1.5">
                {sent.files.map((file, index) => (
                  <ChatAttachment key={index} file={file} imageLabels={imageLabels} />
                ))}
              </div>
            )
          }
        >
          {sent.text}
        </ChatMessage>
      )}
      <ChatComposer
        label="消息"
        value={draft}
        onValueChange={setDraft}
        maxLength={1024}
        actions={
          <ChatUsage label="字符数" value={draft.length} max={1024} className="ms-2" />
        }
        placeholder="输入消息"
        sendLabel="发送"
        attachments={{
          files,
          onFilesChange: setFiles,
          menuLabel: "添加",
          addLabel: "上传文件",
          imageLabel: "添加图片",
          imageLabels,
          removeLabel: (file) => `移除${file.name}`,
        }}
        expandLabel="展开输入框"
        collapseLabel="收起输入框"
        onSend={(text) => {
          setSent({ text, files });
          setDraft("");
          setFiles([]);
        }}
      />
    </div>
  );
}
