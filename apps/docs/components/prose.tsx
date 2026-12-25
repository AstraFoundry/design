import type { ComponentProps } from "react";
import { cn } from "@astrafoundry/design";

/**
 * Running text of a docs page in Sunbeam's type: Plex Sans body at 15px/1.75
 * with a `65ch` measure (`40ic` in CJK) on running text, medium headings,
 * inline code, subtle blockquotes, and ink links with a hairline underline.
 * Prose is content, so nothing in it takes a material.
 *
 * The rules live in `app/global.css` under `.docs-prose` and stop at any
 * `.not-prose` subtree, so demos, tables and callouts keep their own layout.
 */
export function Prose({ className, ...rest }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "docs-prose max-w-none text-start text-[15px] leading-[1.75] text-foreground",
        className,
      )}
      {...rest}
    />
  );
}
