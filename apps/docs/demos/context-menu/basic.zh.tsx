"use client";

import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@astrafoundry/design/ui";

export default function ContextMenuBasicZh() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-40 w-full max-w-sm items-center justify-center rounded-continuous-2xl border border-dashed border-border bg-card/70 text-sm text-muted-foreground select-none">
        在此处右键或长按
      </ContextMenuTrigger>
      <ContextMenuPopup>
        <ContextMenuItem shortcut="⌘V">粘贴</ContextMenuItem>
        <ContextMenuItem>粘贴为纯文本</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem>全选</ContextMenuItem>
      </ContextMenuPopup>
    </ContextMenu>
  );
}
