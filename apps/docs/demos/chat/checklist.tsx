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
  { value: "Pico", label: "Pico", description: "Interactive checklist" },
  { value: "Pico Mini", label: "Pico Mini", description: "One-line summary" },
];
const options = [
  { value: "unique", label: "Remove duplicates" },
  { value: "sort", label: "Sort by name" },
];

export default function PackingList() {
  const chat = usePackingList("Camera, film, spare battery");
  const [editing, setEditing] = useState<number>();
  const busy = chat.waiting || editing !== undefined;

  return (
    <div className="w-full min-w-0 max-w-xl space-y-5">
      <ChatThread
        label="Packing lists"
        busy={chat.waiting}
        jumpToLatestLabel="Jump to latest"
        className="max-h-96"
      >
        {chat.turns.map((turn) => {
          const { id, text, index, replies, files, state } = turn;
          const { items, model } = replies[index]!;
          const summary = items.join(", ");
          return (
            <Fragment key={id}>
              {editing === id ? (
                <ChatMessageEditor
                  label="Edit message"
                  defaultValue={text}
                  saveLabel="Save and send"
                  cancelLabel="Cancel"
                  onCancel={() => setEditing(undefined)}
                  onSave={(next) => {
                    setEditing(undefined);
                    chat.retry(turn, next);
                  }}
                />
              ) : (
                <ChatMessage
                  name="You"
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
                          label: "Edit message",
                          disabled: busy,
                          onClick: () => setEditing(id),
                        }}
                        more={{
                          label: "More actions",
                          remove: {
                            label: "Delete turn",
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
                role="Packing assistant"
                kind="agent"
                variant="plain"
                animateIn={id > 0}
                typingLabel="Making a list"
                actions={
                  state !== "waiting" && (
                    <ChatActions
                      copy={
                        state === "ready"
                          ? {
                              text: model === "Pico" ? items.join("\n") : summary,
                              label: "Copy reply",
                              copiedLabel: "Copied",
                              errorLabel: "Copy failed",
                            }
                          : undefined
                      }
                      retry={{
                        label: "Regenerate",
                        disabled: busy,
                        onClick: () => chat.retry(turn),
                      }}
                    >
                      {state === "ready" && (
                        <ChatBranch
                          index={index}
                          count={replies.length}
                          onIndexChange={(i) => chat.select(id, i)}
                          previousLabel="Previous version"
                          nextLabel="Next version"
                        />
                      )}
                    </ChatActions>
                  )
                }
              >
                {state === "stopped" ? (
                  "Stopped"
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
        label="What to pack"
        placeholder="Separate items with commas"
        defaultValue="Charger, card reader, Charger"
        sendLabel="Send"
        attachments={{
          files: chat.files,
          onFilesChange: chat.setFiles,
          menuLabel: "Add",
          addLabel: "Upload files",
          imageLabel: "Add images",
          removeLabel: (file) => `Remove ${file.name}`,
        }}
        expandLabel="Expand editor"
        collapseLabel="Collapse editor"
        actions={
          <>
            <ChatModelPicker
              label="Model"
              options={models}
              value={chat.model}
              onValueChange={chat.setModel}
            />
            <ChatToolPicker
              label="Tools"
              options={options}
              value={chat.tools}
              onValueChange={chat.setTools}
            />
          </>
        }
        onSend={chat.send}
        disabled={editing !== undefined}
        loading={chat.waiting}
        stopLabel="Stop"
        onStop={chat.stop}
      />
    </div>
  );
}
