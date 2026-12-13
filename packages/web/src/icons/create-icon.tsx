import type { ComponentPropsWithRef } from "react";

/** The opacity of an icon's low tone; its high tone is opaque. */
export const ICON_LO = 0.36;

export interface IconProps extends Omit<ComponentPropsWithRef<"svg">, "children"> {
  /** Width and height; 24 by default. CSS that sets the size wins over it. */
  size?: number | string;
  /** Names the icon for assistive technology; without it the icon is decoration. */
  title?: string;
}

/**
 * A Sunbeam icon component from its two compiled outlines: `lo`, drawn in
 * the current color at the low tone's opacity, and `hi`, drawn opaque. The
 * outlines overlap nowhere and need no masks or ids.
 */
export function createIcon(name: string, lo: string, hi: string) {
  function Icon({ size = 24, title, ...props }: IconProps) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden={title ? undefined : true}
        role={title ? "img" : undefined}
        focusable="false"
        data-icon={name}
        {...props}
      >
        {title ? <title>{title}</title> : null}
        {lo ? <path d={lo} fillOpacity={ICON_LO} /> : null}
        {hi ? <path d={hi} /> : null}
      </svg>
    );
  }
  Icon.displayName = `${name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("")}Icon`;
  return Icon;
}
