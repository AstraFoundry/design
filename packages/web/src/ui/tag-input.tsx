"use client";

import { X } from "@astrafoundry/icons/x";
import { useRef, useState } from "react";
import { cn } from "../lib/cn.js";
import { fieldClasses, focusRing } from "./styles.js";
import { useManagedValue } from "./use-managed-value.js";

export interface TagInputProps {
  label: string;
  removeLabel: (tag: string) => string;
  placeholder?: string;
  name?: string;
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (tags: string[]) => void;
  disabled?: boolean;
  className?: string;
}

const delimiter = /[,，\r\n]/;

/** Commit with Enter or a comma. The editable text is kept separate during IME composition. */
export function TagInput({
  label,
  removeLabel,
  name,
  placeholder,
  value,
  defaultValue = [],
  onValueChange,
  disabled,
  className,
}: TagInputProps) {
  const [tags, change] = useManagedValue<readonly string[]>(value, defaultValue, (next) =>
    onValueChange?.([...next]),
  );
  const [text, setText] = useState("");
  const input = useRef<HTMLInputElement>(null);
  function commit(raw: string) {
    const merged = new Set(tags);
    for (const part of raw.split(delimiter)) {
      if (part.trim()) merged.add(part.trim());
    }
    if (merged.size !== tags.length) change([...merged]);
    setText("");
  }
  function remove(tag: string) {
    change(tags.filter((value) => value !== tag));
    input.current?.focus();
  }
  return (
    <div
      className={cn(
        fieldClasses,
        "flex min-h-10 flex-wrap items-center gap-1.5 rounded-xl p-1 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-1 has-[:focus-visible]:outline-ring",
        className,
      )}
      data-disabled={disabled ? "" : undefined}
    >
      {tags.map((tag) => (
        <span
          key={tag}
          className="material-face inline-flex max-w-full items-center rounded-lg ps-2.5 text-sm font-medium"
        >
          <span className="truncate">{tag}</span>
          <button
            type="button"
            aria-label={removeLabel(tag)}
            disabled={disabled}
            onClick={() => remove(tag)}
            className={cn(
              "grid size-7 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-flat-face-hover hover:text-foreground",
              "transition-[scale,background-color,color] duration-(--duration-press) ease-out motion-safe:active:scale-[0.97]",
              focusRing,
            )}
          >
            <X aria-hidden className="size-3.5" />
          </button>
          {name && <input type="hidden" disabled={disabled} name={name} value={tag} />}
        </span>
      ))}
      <input
        ref={input}
        aria-label={label}
        disabled={disabled}
        placeholder={placeholder}
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="h-7 min-w-20 flex-1 bg-transparent px-2 outline-none placeholder:text-muted-foreground"
        onPaste={(event) => {
          const data = event.clipboardData.getData("text");
          if (!delimiter.test(data)) return;
          event.preventDefault();
          const { selectionStart, selectionEnd } = event.currentTarget;
          commit(
            text.slice(0, selectionStart ?? text.length) +
              data +
              text.slice(selectionEnd ?? text.length),
          );
        }}
        onKeyDown={(event) => {
          if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return;
          if ((event.key === "Enter" && text.trim()) || delimiter.test(event.key)) {
            event.preventDefault();
            commit(text);
          } else if (!text && event.key === "Backspace" && tags.length) {
            event.preventDefault();
            remove(tags[tags.length - 1]);
          }
        }}
      />
    </div>
  );
}
