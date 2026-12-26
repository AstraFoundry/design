"use client";

import {
  ChatActions,
  ChatAttachment,
  ChatBranch,
  ChatComposer,
  ChatMessage,
  ChatMessageEditor,
  ChatModelPicker,
  ChatThread,
  ChatToolPicker,
  Checkbox,
  Label,
} from "@astrafoundry/design/ui";
import { Fragment, useState } from "react";
import { mina, ren } from "@/lib/avatars/portraits";
import { usePackingList } from "./use-packing-list";

const models = [
  { value: "Pico", label: "Pico", description: "可勾选的清单" },
  { value: "Pico Mini", label: "Pico Mini", description: "精简成一行" },
];
const options = [
  { value: "unique", label: "合并重复项" },
  { value: "sort", label: "按名称排序" },
];

export default function PackingList() {
  const chat = usePackingList("相机、胶卷、备用电池");
  const [editing, setEditing] = useState<number>();
  const busy = chat.waiting || editing !== undefined;

  return (
    <div className="w-full min-w-0 max-w-xl space-y-5">
      <ChatThread
        label="行李清单"
        busy={chat.waiting}
        jumpToLatestLabel="回到最新消息"
        className="max-h-96"
      >
        {chat.turns.map((turn) => {
          const { id, text, index, replies, files, state } = turn;
          const { items, model } = replies[index]!;
          const summary = items.join("、");
          return (
            <Fragment key={id}>
              {editing === id ? (
                <ChatMessageEditor
                  label="编辑消息"
                  defaultValue={text}
                  saveLabel="保存并发送"
                  cancelLabel="取消"
                  onCancel={() => setEditing(undefined)}
                  onSave={(next) => {
                    setEditing(undefined);
                    chat.retry(turn, next);
                  }}
                />
              ) : (
                <ChatMessage
                  name="我"
                  kind="person"
                  own
                  avatarSrc={mina.src}
                  animateIn={id > 0}
                  after={
                    files.length > 0 && (
                      <div className="flex flex-wrap justify-end gap-1.5">
                        {files.map((file, i) => (
                          <ChatAttachment key={i} file={file} />
                        ))}
                      </div>
                    )
                  }
                  actions={
                    state !== "waiting" && (
                      <ChatActions
                        edit={{
                          label: "编辑消息",
                          disabled: busy,
                          onClick: () => setEditing(id),
                        }}
                        more={{
                          label: "更多操作",
                          remove: {
                            label: "删除本轮对话",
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
                name={model}
                avatarSrc={ren.src}
                role="打包助手"
                kind="agent"
                variant="plain"
                animateIn={id > 0}
                typingLabel="正在整理清单"
                actions={
                  state !== "waiting" && (
                    <ChatActions
                      copy={
                        state === "ready"
                          ? {
                              text: model === "Pico" ? items.join("\n") : summary,
                              label: "复制回复",
                              copiedLabel: "已复制",
                              errorLabel: "复制失败",
                            }
                          : undefined
                      }
                      retry={{
                        label: "重新生成",
                        disabled: busy,
                        onClick: () => chat.retry(turn),
                      }}
                    >
                      {state === "ready" && (
                        <ChatBranch
                          index={index}
                          count={replies.length}
                          onIndexChange={(i) => chat.select(id, i)}
                          previousLabel="上一版"
                          nextLabel="下一版"
                        />
                      )}
                    </ChatActions>
                  )
                }
              >
                {state === "stopped" ? (
                  "已停止"
                ) : state === "waiting" ? null : model === "Pico Mini" ? (
                  summary
                ) : (
                  <div key={index} className="grid gap-2 pt-1">
                    {items.map((item, i) => (
                      <Label
                        key={i}
                        className="has-[[data-checked]]:text-muted-foreground has-[[data-checked]]:line-through"
                      >
                        <Checkbox />
                        {item}
                      </Label>
                    ))}
                  </div>
                )}
              </ChatMessage>
            </Fragment>
          );
        })}
      </ChatThread>
      <ChatComposer
        label="要带的物品"
        placeholder="用逗号分隔物品"
        defaultValue="充电器、读卡器、充电器"
        sendLabel="发送"
        attachments={{
          files: chat.files,
          onFilesChange: chat.setFiles,
          menuLabel: "添加",
          addLabel: "上传文件",
          imageLabel: "添加图片",
          removeLabel: (file) => `移除${file.name}`,
        }}
        expandLabel="展开输入框"
        collapseLabel="收起输入框"
        actions={
          <>
            <ChatModelPicker
              label="模型"
              options={models}
              value={chat.model}
              onValueChange={chat.setModel}
            />
            <ChatToolPicker
              label="工具"
              options={options}
              value={chat.tools}
              onValueChange={chat.setTools}
            />
          </>
        }
        onSend={chat.send}
        disabled={editing !== undefined}
        loading={chat.waiting}
        stopLabel="停止"
        onStop={chat.stop}
      />
    </div>
  );
}
