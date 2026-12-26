"use client";

import { ArrowUp } from "@astrafoundry/icons/arrow-up";
import { Stop } from "@astrafoundry/icons/stop";
import {
  useImperativeHandle,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { cn } from "../lib/cn.js";
import { IconButton } from "./icon-button.js";
import { fieldClasses } from "./styles.js";
import { Spinner } from "./toggle.js";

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
  /** Allow sending an attachment without any text. */
  allowEmpty?: boolean;
  /** By default, Enter sends on desktop and inserts a new line on touchscreens. */
  submitOnEnter?: boolean | "desktop";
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
  label,
  sendLabel,
  value,
  defaultValue = "",
  onValueChange,
  onSend,
  allowEmpty = false,
  submitOnEnter = "desktop",
  loading = false,
  onStop,
  stopLabel,
  context,
  actions,
  disabled,
  readOnly,
  onKeyDown,
  className,
  ...rest
}: ChatComposerProps) {
  const input = useRef<HTMLTextAreaElement>(null);
  useImperativeHandle(ref, () => input.current!, []);
  const [draft, setDraft] = useState(defaultValue);
  const text = value ?? draft;
  const canSend = !disabled && !readOnly && !loading && (allowEmpty || !!text.trim());
  const canStop = loading && !!onStop && !!stopLabel;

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
      className={cn(
        fieldClasses,
        "grid grid-cols-[minmax(0,1fr)_auto] items-end gap-2 rounded-continuous-xl p-2",
        "outline-solid outline-0 outline-offset-1 has-[>textarea:focus-visible]:outline-2 has-[>textarea:focus-visible]:outline-ring",
        "has-[>textarea[aria-invalid=true]]:outline-2 has-[>textarea[aria-invalid=true]]:outline-danger",
        className,
      )}
      onClick={(event) => {
        if (event.target === event.currentTarget) input.current?.focus();
      }}
    >
      {context && <div className="col-span-2 min-w-0">{context}</div>}
      <textarea
        ref={input}
        aria-label={label}
        rows={1}
        readOnly={readOnly}
        value={text}
        className={cn(
          "field-sizing-content max-h-[min(8lh,40dvh)] min-h-8 w-full min-w-0 resize-none bg-transparent px-1.5 py-1.5 leading-5 outline-none",
          "placeholder:text-muted-foreground/80 pointer-coarse:text-base",
          actions && "col-span-2",
        )}
        onChange={(event) => change(event.currentTarget.value)}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (
            !submitOnEnter ||
            event.defaultPrevented ||
            event.key !== "Enter" ||
            event.shiftKey ||
            event.nativeEvent.isComposing ||
            event.nativeEvent.keyCode === 229 ||
            (submitOnEnter === "desktop" &&
              window.matchMedia?.("(pointer: coarse)").matches)
          ) {
            return;
          }
          event.preventDefault();
          send();
        }}
        {...rest}
      />
      {actions && (
        <div className="flex min-w-0 flex-wrap items-center gap-1">{actions}</div>
      )}
      <IconButton
        size="sm"
        label={canStop ? stopLabel : sendLabel}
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
