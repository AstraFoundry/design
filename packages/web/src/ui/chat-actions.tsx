"use client";

import { Check } from "@astrafoundry/icons/check";
import { ChevronLeft } from "@astrafoundry/icons/chevron-left";
import { ChevronRight } from "@astrafoundry/icons/chevron-right";
import { CircleAlert } from "@astrafoundry/icons/circle-alert";
import { Copy } from "@astrafoundry/icons/copy";
import { MoreHorizontal } from "@astrafoundry/icons/more-horizontal";
import { Pencil } from "@astrafoundry/icons/pencil";
import { RotateCw } from "@astrafoundry/icons/rotate-cw";
import { Trash } from "@astrafoundry/icons/trash";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { Button } from "./button.js";
import { Textarea } from "./field.js";
import { IconButton } from "./icon-button.js";
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from "./menu.js";
import { Tooltip, TooltipProvider } from "./popover.js";

interface Action {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

interface CopyAction {
  text: string;
  label: string;
  copiedLabel: string;
  errorLabel: string;
}

function ActionButton({ children, ...action }: Action & { children: ReactNode }) {
  return (
    <Tooltip content={action.label}>
      <IconButton size="sm" variant="ghost" {...action}>
        {children}
      </IconButton>
    </Tooltip>
  );
}

function CopyButton({ text, label, copiedLabel, errorLabel }: CopyAction) {
  const pending = useRef(false);
  const [result, setResult] = useState<{ text: string; copied: boolean }>();
  const copied = result?.text === text ? result.copied : undefined;
  const feedback = copied === undefined ? "" : copied ? copiedLabel : errorLabel;

  useEffect(() => {
    if (!result) return;
    const timer = window.setTimeout(() => setResult(undefined), 2000);
    return () => window.clearTimeout(timer);
  }, [result]);

  async function copy() {
    if (pending.current) return;
    pending.current = true;
    try {
      await navigator.clipboard.writeText(text);
      setResult({ text, copied: true });
    } catch {
      setResult({ text, copied: false });
    } finally {
      pending.current = false;
    }
  }

  return (
    <>
      <ActionButton label={feedback || label} onClick={copy}>
        {copied === undefined ? (
          <Copy aria-hidden />
        ) : copied ? (
          <Check aria-hidden />
        ) : (
          <CircleAlert aria-hidden />
        )}
      </ActionButton>
      <span
        role="status"
        className={
          copied === false ? "text-xs text-muted-foreground wrap-anywhere" : "sr-only"
        }
      >
        {feedback}
      </span>
    </>
  );
}

export interface ChatActionsProps {
  copy?: CopyAction;
  edit?: Action;
  retry?: Action;
  /** Additional MenuItems followed by the optional delete action. */
  more?: { label: string; items?: ReactNode; remove?: Action };
  /** A branch switcher or custom actions. */
  children?: ReactNode;
  className?: string;
}

/** A row of optional controls for ChatMessage's actions slot. */
export function ChatActions({
  copy,
  edit,
  retry,
  more,
  children,
  className,
}: ChatActionsProps) {
  return (
    <TooltipProvider>
      <div
        data-material="flat"
        className={cn(
          "inline-flex min-w-0 max-w-full flex-wrap items-center gap-1",
          className,
        )}
      >
        {children}
        {copy && <CopyButton {...copy} />}
        {edit && (
          <ActionButton {...edit}>
            <Pencil aria-hidden />
          </ActionButton>
        )}
        {retry && (
          <ActionButton {...retry}>
            <RotateCw aria-hidden />
          </ActionButton>
        )}
        {more && (more.items || more.remove) && (
          <Menu>
            <MenuTrigger
              render={<IconButton label={more.label} size="sm" variant="ghost" />}
            >
              <MoreHorizontal aria-hidden />
            </MenuTrigger>
            <MenuPopup align="end">
              {more.items}
              {more.items && more.remove && <MenuSeparator />}
              {more.remove && (
                <MenuItem disabled={more.remove.disabled} onClick={more.remove.onClick}>
                  <Trash aria-hidden />
                  {more.remove.label}
                </MenuItem>
              )}
            </MenuPopup>
          </Menu>
        )}
      </div>
    </TooltipProvider>
  );
}

export interface ChatMessageEditorProps {
  label: string;
  defaultValue: string;
  saveLabel: string;
  cancelLabel: string;
  onSave: (text: string) => void;
  onCancel: () => void;
  loading?: boolean;
  autoFocus?: boolean;
  className?: string;
}

/** Edit a local draft. Ctrl/Command + Enter saves and Escape cancels. */
export function ChatMessageEditor({
  label,
  defaultValue,
  saveLabel,
  cancelLabel,
  onSave,
  onCancel,
  loading = false,
  autoFocus = true,
  className,
}: ChatMessageEditorProps) {
  const [draft, setDraft] = useState(defaultValue);
  const empty = !draft.trim();
  return (
    <div
      data-material="raised"
      className={cn("flex min-w-0 w-full flex-col gap-2", className)}
      onKeyDown={(event) => {
        if (
          event.defaultPrevented ||
          event.nativeEvent.isComposing ||
          event.nativeEvent.keyCode === 229
        )
          return;
        if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          if (!loading) onCancel();
        } else if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
          event.preventDefault();
          event.stopPropagation();
          if (!loading && !empty && !event.repeat) onSave(draft);
        }
      }}
    >
      <Textarea
        aria-label={label}
        autoFocus={autoFocus}
        rows={2}
        className="max-h-[min(12lh,50dvh)] rounded-continuous-xl pointer-coarse:text-base"
        readOnly={loading}
        value={draft}
        onChange={(event) => setDraft(event.currentTarget.value)}
      />
      <div className="flex flex-wrap justify-end gap-2">
        <Button
          size="sm"
          variant="secondary"
          className="max-w-full"
          disabled={loading}
          onClick={onCancel}
          aria-keyshortcuts="Escape"
        >
          <span className="truncate">{cancelLabel}</span>
        </Button>
        <Button
          size="sm"
          className="max-w-full"
          loading={loading}
          disabled={empty}
          onClick={() => onSave(draft)}
          aria-keyshortcuts="Control+Enter Meta+Enter"
        >
          <span className="truncate">{saveLabel}</span>
        </Button>
      </div>
    </div>
  );
}

export interface ChatBranchProps {
  /** Zero-based index of the visible reply. */
  index: number;
  count: number;
  onIndexChange: (index: number) => void;
  previousLabel: string;
  nextLabel: string;
  className?: string;
}

/** Switch between versions of one reply without wrapping at either end. */
export function ChatBranch({
  index,
  count,
  onIndexChange,
  previousLabel,
  nextLabel,
  className,
}: ChatBranchProps) {
  if (count < 2) return null;
  const current = Math.max(0, Math.min(index, count - 1));
  function step(target: number, label: string, icon: ReactNode) {
    const disabled = target < 0 || target >= count;
    return (
      <IconButton
        label={label}
        size="sm"
        variant="ghost"
        aria-disabled={disabled}
        className="aria-disabled:pointer-events-none aria-disabled:opacity-40"
        onClick={() => {
          if (!disabled) onIndexChange(target);
        }}
      >
        {icon}
      </IconButton>
    );
  }
  return (
    <div
      className={cn(
        "inline-flex items-center text-xs text-muted-foreground tabular-nums",
        className,
      )}
    >
      {step(
        current - 1,
        previousLabel,
        <ChevronLeft className="rtl:rotate-180" aria-hidden />,
      )}
      <output dir="ltr" className="whitespace-nowrap">
        {current + 1} / {count}
      </output>
      {step(
        current + 1,
        nextLabel,
        <ChevronRight className="rtl:rotate-180" aria-hidden />,
      )}
    </div>
  );
}
