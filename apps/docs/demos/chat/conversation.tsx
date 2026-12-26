"use client";

import {
  ChatActions,
  ChatAttachment,
  ChatBranch,
  ChatComposer,
  ChatImageGeneration,
  ChatImageGroup,
  ChatMessage,
  ChatMessageEditor,
  ChatModelPicker,
  ChatSuggestions,
  ChatThread,
  ChatToolPicker,
} from "@astrafoundry/design/ui";
import { ChatMarkdown } from "@astrafoundry/design/ui/chat-markdown";
import { Fragment, useState } from "react";
import { useDocsLang } from "@/components/lang";
import { mina, ren } from "@/lib/avatars/portraits";
import { imageLabels, markdownLabels } from "./labels";
import { useConversation } from "./use-conversation";

export default function Conversation() {
  const zh = useDocsLang() === "zh";
  const chat = useConversation(zh);
  const [editing, setEditing] = useState<number>();
  const busy = chat.waiting || editing !== undefined;
  const previewLabels = zh ? imageLabels : undefined;

  return (
    <div className="w-full min-w-0 max-w-xl space-y-4">
      <ChatThread
        label={zh ? "封面设计" : "Cover design"}
        busy={chat.waiting}
        jumpToLatestLabel={zh ? "回到最新消息" : "Jump to latest"}
        className="max-h-[30rem]"
      >
        {chat.turns.map((turn) => {
          const { id, text, index, replies, files, state } = turn;
          const answer = replies[index];
          const pending = state === "waiting";
          const ready = state === "ready";
          const content = pending
            ? answer.markdown.slice(0, chat.visible)
            : answer.markdown;
          return (
            <Fragment key={id}>
              {editing === id ? (
                <ChatMessageEditor
                  label={zh ? "编辑消息" : "Edit message"}
                  defaultValue={text}
                  saveLabel={zh ? "保存并发送" : "Save and send"}
                  cancelLabel={zh ? "取消" : "Cancel"}
                  onCancel={() => setEditing(undefined)}
                  onSave={(next) => {
                    setEditing(undefined);
                    chat.retry(turn, next);
                  }}
                />
              ) : (
                <ChatMessage
                  name={zh ? "我" : "You"}
                  kind="person"
                  own
                  avatarSrc={mina.src}
                  animateIn={id > 0}
                  after={
                    files.length > 0 && (
                      <div className="flex flex-wrap justify-end gap-1.5">
                        {files.map((file, i) => (
                          <ChatAttachment
                            key={i}
                            file={file}
                            imageLabels={previewLabels}
                          />
                        ))}
                      </div>
                    )
                  }
                  actions={
                    !pending && (
                      <ChatActions
                        edit={{
                          label: zh ? "编辑消息" : "Edit message",
                          disabled: busy,
                          onClick: () => setEditing(id),
                        }}
                        more={{
                          label: zh ? "更多操作" : "More actions",
                          remove: {
                            label: zh ? "删除本轮对话" : "Delete turn",
                            disabled: busy,
                            onClick: () => chat.remove(id),
                          },
                        }}
                      />
                    )
                  }
                >
                  {text}
                </ChatMessage>
              )}
              <ChatMessage
                name={answer.model}
                avatarSrc={ren.src}
                kind="agent"
                variant="plain"
                animateIn={id > 0}
                typingLabel={zh ? "正在回复" : "Responding"}
                after={
                  state !== "stopped" &&
                  answer.images &&
                  content === answer.markdown &&
                  (ready ? (
                    <ChatImageGroup
                      images={answer.images}
                      labels={previewLabels}
                      className="mt-1"
                    />
                  ) : (
                    <div className="mt-1 grid grid-cols-2 gap-2">
                      {answer.images.map(({ alt, width, height }) => (
                        <ChatImageGeneration
                          key={alt}
                          status="generating"
                          alt={alt}
                          width={width}
                          height={height}
                          labels={zh ? imageLabels : { generating: "Painting" }}
                        />
                      ))}
                    </div>
                  ))
                }
                actions={
                  !pending && (
                    <ChatActions
                      copy={
                        ready
                          ? {
                              text: answer.markdown,
                              label: zh ? "复制回复" : "Copy reply",
                              copiedLabel: zh ? "已复制" : "Copied",
                              errorLabel: zh ? "复制失败" : "Copy failed",
                            }
                          : undefined
                      }
                      retry={{
                        label: zh ? "重新生成" : "Regenerate",
                        disabled: busy,
                        onClick: () => chat.retry(turn),
                      }}
                    >
                      {ready && (
                        <ChatBranch
                          index={index}
                          count={replies.length}
                          onIndexChange={(i) => chat.select(id, i)}
                          previousLabel={zh ? "上一版" : "Previous version"}
                          nextLabel={zh ? "下一版" : "Next version"}
                        />
                      )}
                    </ChatActions>
                  )
                }
              >
                {state === "stopped" ? (
                  zh ? (
                    "已停止"
                  ) : (
                    "Stopped"
                  )
                ) : content ? (
                  <ChatMarkdown
                    {...(zh ? markdownLabels : {})}
                    streaming={pending && content !== answer.markdown}
                  >
                    {content}
                  </ChatMarkdown>
                ) : null}
              </ChatMessage>
            </Fragment>
          );
        })}
      </ChatThread>
      <ChatSuggestions
        className="flex flex-wrap gap-x-2 px-1 sm:gap-x-4 max-sm:[&_button]:gap-1 max-sm:[&_svg]:size-3.5"
        label={zh ? "继续提问" : "Follow up"}
        suggestions={
          zh
            ? ["再画一组", "对比配色", "写成 CSS"]
            : ["Paint again", "Compare", "Write CSS"]
        }
        onSelect={(text) => chat.send(text, [])}
        disabled={busy}
      />
      <ChatComposer
        label={zh ? "消息" : "Message"}
        placeholder={zh ? "给 Pico 发消息" : "Message Pico"}
        sendLabel={zh ? "发送" : "Send"}
        attachments={{
          files: chat.files,
          onFilesChange: chat.setFiles,
          menuLabel: zh ? "添加" : "Add",
          addLabel: zh ? "上传文件" : "Upload files",
          imageLabel: zh ? "添加图片" : "Add images",
          imageLabels: previewLabels,
          removeLabel: (file) => (zh ? `移除${file.name}` : `Remove ${file.name}`),
        }}
        expandLabel={zh ? "展开输入框" : "Expand editor"}
        collapseLabel={zh ? "收起输入框" : "Collapse editor"}
        actions={
          <>
            <ChatModelPicker
              label={zh ? "模型" : "Model"}
              options={[
                {
                  value: "Pico",
                  label: "Pico",
                  description: zh ? "附上设计建议" : "Include design notes",
                },
                {
                  value: "Pico Mini",
                  label: "Pico Mini",
                  description: zh ? "简短回复" : "Short replies",
                },
              ]}
              value={chat.model}
              onValueChange={chat.setModel}
            />
            <ChatToolPicker
              label={zh ? "工具" : "Tools"}
              options={[
                { value: "table", label: zh ? "附上配色表" : "Include palette table" },
                { value: "css", label: zh ? "附上 CSS" : "Include CSS" },
              ]}
              value={chat.tools}
              onValueChange={chat.setTools}
            />
          </>
        }
        onSend={chat.send}
        disabled={editing !== undefined}
        loading={chat.waiting}
        stopLabel={zh ? "停止" : "Stop"}
        onStop={chat.stop}
      />
    </div>
  );
}
