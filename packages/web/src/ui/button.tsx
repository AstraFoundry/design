import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/cn.js";
import {
  buttonClasses,
  loadingPadStart,
  type ButtonSize,
  type ButtonVariant,
} from "./button-styles.js";
import { iconEdgeProps } from "./icon-edge.js";
import { Spinner } from "./toggle.js";

export interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /**
   * Shows a spinner before the label and stops further presses while the
   * action runs. The label stays, so the button keeps its width, and the
   * button keeps the focus.
   */
  loading?: boolean;
}

/** Native button with the same look as `LinkButton`. */
export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  loading = false,
  disabled,
  children,
  onClick,
  ...rest
}: ButtonProps) {
  const edge = iconEdgeProps(children);
  if (loading) delete edge["data-text-start"];
  // While loading the button stays focusable (aria-disabled, not disabled),
  // so a keyboard user who pressed it keeps their place.
  return (
    <button
      type={type}
      className={buttonClasses(
        variant,
        size,
        cn(loading && ["gap-1.5", loadingPadStart[size]], className),
      )}
      disabled={disabled}
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      onClick={(event) => {
        if (loading) {
          event.preventDefault();
          return;
        }
        onClick?.(event);
      }}
      {...edge}
      {...rest}
    >
      {loading ? <Spinner size={size === "lg" ? "md" : "sm"} /> : null}
      {children}
    </button>
  );
}
