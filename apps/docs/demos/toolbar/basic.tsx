"use client";

import {
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
  Tooltip,
  TooltipProvider,
} from "@astrafoundry/design/ui";
import {
  BoldIcon,
  CodeIcon,
  ItalicIcon,
  LinkIcon,
  ListIcon,
} from "@astrafoundry/design/icons";

const tools = [
  { label: "Bold", icon: BoldIcon },
  { label: "Italic", icon: ItalicIcon },
  { label: "Code", icon: CodeIcon },
];

export default function ToolbarBasic() {
  return (
    <TooltipProvider>
      <Toolbar aria-label="Formatting">
        {tools.map(({ label, icon: Icon }) => (
          <Tooltip key={label} content={label}>
            <ToolbarButton aria-label={label} className="w-8 px-0">
              <Icon aria-hidden className="size-4" />
            </ToolbarButton>
          </Tooltip>
        ))}
        <ToolbarSeparator />
        <ToolbarButton>
          <LinkIcon aria-hidden className="size-4" /> Link
        </ToolbarButton>
        <ToolbarButton>
          <ListIcon aria-hidden className="size-4" /> List
        </ToolbarButton>
      </Toolbar>
    </TooltipProvider>
  );
}
