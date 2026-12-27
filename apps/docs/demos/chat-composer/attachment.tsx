"use client";

import {
  ChatActions,
  ChatAttachment,
  ChatComposer,
  ChatMessage,
  ChatThread,
  ChatUsage,
  iconButtonClasses,
} from "@astrafoundry/design/ui";
import { Download } from "@astrafoundry/icons/download";
import { useCallback, useState } from "react";
import { useDocsLang } from "@/components/lang";
import { mina } from "@/lib/avatars/portraits";
import { imageLabels } from "../chat/labels";

type Note = { text: string; files: File[] };

function DownloadFile({ file, label }: { file: File; label: string }) {
  const link = useCallback(
    (anchor: HTMLAnchorElement | null) => {
      if (!anchor) return;
      const url = URL.createObjectURL(
        file.slice(0, file.size, "application/octet-stream"),
      );
      anchor.href = url;
      return () => URL.revokeObjectURL(url);
    },
    [file],
  );

  return (
    <a
      ref={link}
      download={file.name}
      aria-label={label}
      title={label}
      className={iconButtonClasses(
        "ghost",
        "sm",
        "focus-visible:bg-flat-face-hover focus-visible:outline-transparent",
      )}
    >
      <Download aria-hidden />
    </a>
  );
}

export default function ComposeWithFile() {
  const zh = useDocsLang() === "zh";
  const [draft, setDraft] = useState(
    zh
      ? "海浪这版就定了。书名再往上挪一点，别挡住浪尖。"
      : "Let’s use the waves. Move the title up a little so it clears the crest.",
  );
  const [files, setFiles] = useState<File[]>(() => {
    const brief = zh
      ? "# 《风的形状》封面\n\n- 选用海浪版，保留原始比例。\n- 书名上移，避开浪尖。\n- 导出印刷用 PDF 和预览用 JPG。\n"
      : "# The Shape of Wind\n\n- Use the waves cover at its original ratio.\n- Move the title above the crest.\n- Export a print PDF and a preview JPG.\n";
    return [
      new File([brief], zh ? "封面需求.md" : "cover-brief.md", { type: "text/markdown" }),
    ];
  });
  const [notes, setNotes] = useState<Note[]>([]);
  const labels = zh ? imageLabels : undefined;

  return (
    <div className="grid w-full min-w-0 max-w-lg gap-5">
      {notes.length > 0 && (
        <ChatThread
          className="max-h-72"
          label={zh ? "发给自己" : "Notes to self"}
          jumpToLatestLabel={zh ? "回到最新消息" : "Jump to latest"}
        >
          {notes.map((note, index) => (
            <ChatMessage
              key={index}
              name={zh ? "我" : "You"}
              kind="person"
              avatarSrc={mina.src}
              own
              after={
                note.files.length > 0 && (
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {note.files.map((file, i) => (
                      <div key={i} className="flex min-w-0 max-w-full items-center">
                        <ChatAttachment file={file} imageLabels={labels} />
                        <DownloadFile
                          file={file}
                          label={zh ? `下载 ${file.name}` : `Download ${file.name}`}
                        />
                      </div>
                    ))}
                  </div>
                )
              }
              actions={
                note.text.trim() && (
                  <ChatActions
                    copy={{
                      text: note.text,
                      label: zh ? "复制消息" : "Copy message",
                      copiedLabel: zh ? "已复制" : "Copied",
                      errorLabel: zh ? "复制失败" : "Copy failed",
                    }}
                  />
                )
              }
            >
              {note.text}
            </ChatMessage>
          ))}
        </ChatThread>
      )}
      <ChatComposer
        label={zh ? "消息" : "Message"}
        value={draft}
        onValueChange={setDraft}
        maxLength={1024}
        actions={
          <ChatUsage
            label={zh ? "字符数" : "Characters"}
            value={draft.length}
            max={1024}
            className="ms-2"
          />
        }
        placeholder={zh ? "发给自己" : "Write a note to yourself"}
        sendLabel={zh ? "发送" : "Send"}
        attachments={{
          files,
          onFilesChange: setFiles,
          menuLabel: zh ? "添加" : "Add",
          addLabel: zh ? "上传文件" : "Upload files",
          imageLabel: zh ? "添加图片" : "Add images",
          imageLabels: labels,
          removeLabel: (file) => (zh ? `移除${file.name}` : `Remove ${file.name}`),
        }}
        expandLabel={zh ? "展开输入框" : "Expand editor"}
        collapseLabel={zh ? "收起输入框" : "Collapse editor"}
        onSend={(text) => {
          setNotes((previous) => [...previous, { text, files }]);
          setDraft("");
          setFiles([]);
        }}
      />
    </div>
  );
}
