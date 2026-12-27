"use client";

import { ArrowDownToLine } from "@astrafoundry/icons/arrow-down-to-line";
import { ArrowUp } from "@astrafoundry/icons/arrow-up";
import { ArrowsMaximize } from "@astrafoundry/icons/arrows-maximize";
import { ArrowsMinimize } from "@astrafoundry/icons/arrows-minimize";
import { FileUp } from "@astrafoundry/icons/file-up";
import { ImagePlus } from "@astrafoundry/icons/image-plus";
import { Plus } from "@astrafoundry/icons/plus";
import { Stop } from "@astrafoundry/icons/stop";
import {
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { cn } from "../lib/cn.js";
import { ChatAttachment, type ChatAttachmentProps } from "./chat-attachment.js";
import { IconButton } from "./icon-button.js";
import { Menu, MenuItem, MenuPopup, MenuTrigger } from "./menu.js";
import { Tooltip } from "./popover.js";
import { fieldClasses } from "./styles.js";
import { Spinner } from "./toggle.js";

const actionFocus =
  "relative focus-visible:outline-transparent focus-visible:after:absolute focus-visible:after:-bottom-1 focus-visible:after:h-0.5 focus-visible:after:w-3 focus-visible:after:rounded-full focus-visible:after:bg-foreground forced-colors:focus-visible:outline-[Highlight]";

export interface ChatComposerAttachments {
  /** Read these in onSend and clear them when the send succeeds. */
  files: readonly File[];
  onFilesChange: (files: File[]) => void;
  /** Names the plus button. */
  menuLabel: string;
  addLabel: string;
  /** Include an image-only picker when provided. */
  imageLabel?: string;
  /** Localize the preview of an attached image. */
  imageLabels?: ChatAttachmentProps["imageLabels"];
  /** Extra MenuItem elements below the file choices. */
  menuItems?: ReactNode;
  removeLabel: (file: File) => string;
}

function AttachmentMenu({
  attachments,
  disabled,
  dragging,
  onFiles,
}: {
  attachments: ChatComposerAttachments;
  disabled: boolean;
  dragging: boolean;
  onFiles: (files: FileList | null) => void;
}) {
  // Keep the input mounted when choosing an item closes the menu.
  const picker = useRef<HTMLInputElement>(null);
  function choose(accept = "") {
    if (!picker.current || disabled) return;
    picker.current.accept = accept;
    picker.current.click();
  }

  return (
    <>
      <input
        ref={picker}
        type="file"
        hidden
        multiple
        disabled={disabled}
        onChange={(event) => {
          onFiles(event.currentTarget.files);
          event.currentTarget.value = "";
        }}
      />
      <Menu>
        <MenuTrigger
          disabled={disabled}
          render={
            <IconButton
              size="sm"
              className={actionFocus}
              label={attachments.menuLabel}
              title={attachments.menuLabel}
            />
          }
        >
          {dragging ? <ArrowDownToLine aria-hidden /> : <Plus aria-hidden />}
        </MenuTrigger>
        <MenuPopup side="top">
          <MenuItem onClick={() => choose()}>
            <FileUp aria-hidden />
            {attachments.addLabel}
          </MenuItem>
          {attachments.imageLabel && (
            <MenuItem onClick={() => choose("image/*")}>
              <ImagePlus aria-hidden />
              {attachments.imageLabel}
            </MenuItem>
          )}
          {attachments.menuItems}
        </MenuPopup>
      </Menu>
    </>
  );
}

export interface ChatComposerProps extends Omit<
  ComponentProps<"textarea">,
  "aria-label" | "children" | "value" | "defaultValue" | "onChange"
> {
  /** Names the draft even when its placeholder is gone. */
  label: string;
  sendLabel: string;
  /** A controlled draft stays until its owner clears it. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onSend: (text: string) => void;
  /** Choose, drop or paste files. Attached files can be sent without text. */
  attachments?: ChatComposerAttachments;
  /** Allow empty messages even without files, e.g. for custom context. */
  allowEmpty?: boolean;
  /** By default, Enter sends on desktop and inserts a new line on touchscreens. */
  submitOnEnter?: boolean | "desktop";
  /** Supply both labels to expand the draft in place for long messages. */
  expandLabel?: string;
  collapseLabel?: string;
  /** Keep the next draft editable while a response is in progress. */
  loading?: boolean;
  /** Supply both onStop and stopLabel to replace Send with Stop while loading. */
  onStop?: () => void;
  stopLabel?: string;
  /** A reply preview or attachments above the draft. */
  context?: ReactNode;
  /** Tools beside Send, on their own row below the draft. */
  actions?: ReactNode;
}

/** A growing message field with the send action always in reach. */
export function ChatComposer({
  ref,
  id,
  label,
  sendLabel,
  value,
  defaultValue = "",
  onValueChange,
  onSend,
  attachments,
  allowEmpty = false,
  submitOnEnter = "desktop",
  expandLabel,
  collapseLabel,
  loading = false,
  onStop,
  stopLabel,
  context,
  actions,
  disabled,
  readOnly,
  onKeyDown,
  onPaste,
  className,
  ...rest
}: ChatComposerProps) {
  const input = useRef<HTMLTextAreaElement>(null);
  const generatedId = useId();
  useImperativeHandle(ref, () => input.current!, []);
  const [draft, setDraft] = useState(defaultValue);
  const [dragging, setDragging] = useState(false);
  const [open, setOpen] = useState(false);
  const expandable = !!expandLabel && !!collapseLabel;
  const expanded = expandable && open;
  const toggleLabel = expanded ? collapseLabel : expandLabel;
  const text = value ?? draft;
  const editable = !disabled && !readOnly;
  const hasFiles = attachments && attachments.files.length > 0;
  const canSend = editable && !loading && (allowEmpty || hasFiles || !!text.trim());
  const canStop = loading && !!onStop && !!stopLabel;

  function addFiles(files: FileList | null) {
    if (!editable || !attachments || !files?.length) return;
    attachments.onFilesChange([...attachments.files, ...files]);
    input.current?.focus({ preventScroll: true });
  }

  function change(next: string) {
    if (value === undefined) setDraft(next);
    onValueChange?.(next);
  }

  function send() {
    if (!canSend) return;
    onSend(text);
    if (value === undefined) change("");
    input.current?.focus({ preventScroll: true });
  }

  return (
    <fieldset
      disabled={disabled}
      data-material="raised"
      data-dragging={dragging || undefined}
      className={cn(
        fieldClasses,
        "@container grid grid-cols-[minmax(0,1fr)_auto] items-end gap-2 rounded-continuous-2xl p-2.5",
        className,
      )}
      onClick={(event) => {
        if (event.target === event.currentTarget) input.current?.focus();
      }}
      onDragOver={(event) => {
        if (
          !attachments ||
          event.defaultPrevented ||
          !event.dataTransfer?.types.includes("Files")
        ) {
          return;
        }
        event.preventDefault();
        event.dataTransfer.dropEffect = editable ? "copy" : "none";
        setDragging(editable);
      }}
      onDragLeave={({ currentTarget, relatedTarget }) => {
        if (!(relatedTarget instanceof Node && currentTarget.contains(relatedTarget))) {
          setDragging(false);
        }
      }}
      onDrop={(event) => {
        setDragging(false);
        if (!attachments || event.defaultPrevented || !event.dataTransfer?.files.length) {
          return;
        }
        event.preventDefault();
        addFiles(event.dataTransfer.files);
      }}
    >
      {context && <div className="col-span-2 min-w-0">{context}</div>}
      {hasFiles && (
        <ul
          aria-live="polite"
          className="col-span-2 -m-1 flex max-h-[min(8rem,30dvh)] min-w-0 flex-wrap gap-1.5 overflow-y-auto overscroll-contain p-1"
        >
          {attachments.files.map((file, index) => (
            <li key={index} className="min-w-0 max-w-full">
              {editable ? (
                <ChatAttachment
                  file={file}
                  imageLabels={attachments.imageLabels}
                  removeLabel={attachments.removeLabel(file)}
                  onRemove={() => {
                    attachments.onFilesChange(
                      attachments.files.filter((_, i) => i !== index),
                    );
                    input.current?.focus({ preventScroll: true });
                  }}
                />
              ) : (
                <ChatAttachment file={file} imageLabels={attachments.imageLabels} />
              )}
            </li>
          ))}
        </ul>
      )}
      <textarea
        ref={input}
        id={id ?? generatedId}
        aria-label={label}
        rows={1}
        readOnly={readOnly}
        value={text}
        className={cn(
          "min-h-8 w-full min-w-0 resize-none bg-transparent px-1.5 py-1.5 leading-5 outline-none",
          expanded
            ? "h-[min(22rem,50dvh)]"
            : "field-sizing-content max-h-[min(8lh,40dvh)]",
          "placeholder:text-muted-foreground/80 pointer-coarse:text-base",
          !expandable && (actions || attachments) && "col-span-2",
        )}
        onChange={(event) => change(event.currentTarget.value)}
        onPaste={(event) => {
          onPaste?.(event);
          if (
            !attachments ||
            event.defaultPrevented ||
            !event.clipboardData?.files.length
          ) {
            return;
          }
          event.preventDefault();
          addFiles(event.clipboardData.files);
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (
            event.defaultPrevented ||
            event.nativeEvent.isComposing ||
            event.nativeEvent.keyCode === 229
          ) {
            return;
          }
          if (expanded && event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            setOpen(false);
            return;
          }
          if (!submitOnEnter || event.key !== "Enter" || event.shiftKey) return;
          if (expanded) {
            if (!event.ctrlKey && !event.metaKey) return;
          } else if (
            submitOnEnter === "desktop" &&
            window.matchMedia?.("(pointer: coarse)").matches
          ) {
            return;
          }
          event.preventDefault();
          send();
        }}
        {...rest}
      />
      {expandable && toggleLabel && (
        <Tooltip content={toggleLabel}>
          <IconButton
            size="sm"
            variant="ghost"
            className={cn(actionFocus, "self-start")}
            label={toggleLabel}
            aria-controls={id ?? generatedId}
            aria-expanded={expanded}
            onClick={() => {
              setOpen(!expanded);
              input.current?.focus();
            }}
          >
            {expanded ? <ArrowsMinimize aria-hidden /> : <ArrowsMaximize aria-hidden />}
          </IconButton>
        </Tooltip>
      )}
      {(actions || attachments) && (
        <div className="flex min-w-0 flex-wrap items-center gap-1">
          {attachments && (
            <AttachmentMenu
              attachments={attachments}
              disabled={!editable}
              dragging={dragging}
              onFiles={addFiles}
            />
          )}
          {actions}
        </div>
      )}
      <IconButton
        size="sm"
        label={canStop ? stopLabel : sendLabel}
        className={cn(actionFocus, expandable && "col-start-2")}
        variant={canSend ? "primary" : "secondary"}
        disabled={!canSend && !canStop}
        aria-busy={(loading && !canStop) || undefined}
        onClick={canStop ? onStop : send}
      >
        {canStop ? (
          <Stop fill="currentColor" aria-hidden />
        ) : loading ? (
          <Spinner />
        ) : (
          <ArrowUp aria-hidden />
        )}
      </IconButton>
    </fieldset>
  );
}
