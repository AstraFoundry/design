"use client";

import { ChevronDown } from "@astrafoundry/icons/chevron-down";
import { Sliders } from "@astrafoundry/icons/sliders";
import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { Button } from "./button.js";
import { Switch } from "./choice.js";
import { Label } from "./field.js";
import { Menu, MenuPopup, MenuRadioGroup, MenuRadioItem, MenuTrigger } from "./menu.js";
import { Popover, PopoverPopup, PopoverTitle, PopoverTrigger } from "./popover.js";

export interface ChatPickerOption<V extends string = string> {
  value: V;
  label: string;
  description?: string;
  icon?: ReactNode;
  disabled?: boolean;
}

interface PickerProps<V extends string> {
  label: string;
  options: readonly ChatPickerOption<V>[];
  disabled?: boolean;
  className?: string;
}

export interface ChatModelPickerProps<V extends string = string> extends PickerProps<V> {
  value: V;
  onValueChange: (value: V) => void;
}

export interface ChatToolPickerProps<V extends string = string> extends PickerProps<V> {
  value: readonly V[];
  onValueChange: (value: V[]) => void;
}

function OptionLabel({ option }: { option: ChatPickerOption }) {
  return (
    <>
      {option.icon && (
        <span aria-hidden className="shrink-0 text-muted-foreground [&_svg]:size-4">
          {option.icon}
        </span>
      )}
      <span className="min-w-0 flex-1 leading-5 wrap-anywhere">
        {option.label}
        {option.description && (
          <span className="block text-xs leading-4 font-normal text-muted-foreground">
            {option.description}
          </span>
        )}
      </span>
    </>
  );
}

const popup =
  "max-h-(--available-height) w-64 min-w-0 max-w-(--available-width) overflow-y-auto overscroll-contain";
const pickerFocus =
  "focus-visible:bg-flat-face-hover focus-visible:underline focus-visible:underline-offset-4 focus-visible:outline-transparent forced-colors:focus-visible:outline-[Highlight]";

/** Choose the model for a conversation. */
export function ChatModelPicker<V extends string>({
  label,
  options,
  value,
  onValueChange,
  disabled,
  className,
}: ChatModelPickerProps<V>) {
  const selected = options.find((option) => option.value === value);
  return (
    <Menu>
      <MenuTrigger
        disabled={disabled || !options.length}
        aria-label={selected ? `${label} ${selected.label}` : label}
        render={<Button variant="ghost" size="sm" />}
        className={cn(
          pickerFocus,
          "max-w-full text-foreground",
          "@max-[17rem]:max-w-1/2 @max-[17rem]:gap-1! @max-[17rem]:px-1! @max-[17rem]:text-[13px]",
          className,
        )}
      >
        {selected?.icon && (
          <span aria-hidden className="shrink-0 @max-[17rem]:hidden [&_svg]:size-4">
            {selected.icon}
          </span>
        )}
        <span className="truncate">{selected?.label ?? label}</span>
        <ChevronDown aria-hidden className="text-muted-foreground" />
      </MenuTrigger>
      <MenuPopup side="top" aria-label={label} className={popup}>
        <MenuRadioGroup value={value} onValueChange={(next: V) => onValueChange(next)}>
          {options.map((option) => (
            <MenuRadioItem
              key={option.value}
              value={option.value}
              label={option.label}
              disabled={option.disabled}
              closeOnClick
              className="h-auto min-h-8 py-1.5"
            >
              <OptionLabel option={option} />
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuPopup>
    </Menu>
  );
}

/** Turn individual tools on and off without closing the picker. */
export function ChatToolPicker<V extends string>({
  label,
  options,
  value,
  onValueChange,
  disabled,
  className,
}: ChatToolPickerProps<V>) {
  return (
    <Popover>
      <PopoverTrigger
        disabled={disabled || !options.length}
        aria-label={value.length ? `${label} ${value.length}` : label}
        render={<Button variant="ghost" size="sm" />}
        title={label}
        className={cn(
          pickerFocus,
          "max-w-full px-2",
          value.length && "text-foreground",
          className,
        )}
      >
        <Sliders aria-hidden />
        <span className="truncate @max-[17rem]:sr-only">{label}</span>
        {value.length > 0 && <span className="text-xs tabular-nums">{value.length}</span>}
      </PopoverTrigger>
      <PopoverPopup side="top" className={cn(popup, "p-2")}>
        <PopoverTitle className="px-2 pt-1 pb-1.5 text-xs text-muted-foreground">
          {label}
        </PopoverTitle>
        {options.map((option) => (
          <Label
            key={option.value}
            className="flex min-h-9 rounded-lg px-2 py-1.5 hover:bg-flat-face-hover has-[:focus-visible]:bg-flat-face-hover"
          >
            <OptionLabel option={option} />
            <Switch
              size="sm"
              checked={value.includes(option.value)}
              disabled={option.disabled}
              onCheckedChange={(checked) =>
                onValueChange(
                  checked
                    ? [...value, option.value]
                    : value.filter((item) => item !== option.value),
                )
              }
            />
          </Label>
        ))}
      </PopoverPopup>
    </Popover>
  );
}
