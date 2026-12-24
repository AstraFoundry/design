"use client";

import {
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
  Tooltip,
  TooltipProvider,
} from "@astrafoundry/design/ui";
import { Bold } from "@astrafoundry/design/icons/bold";
import { Code } from "@astrafoundry/design/icons/code";
import { Italic } from "@astrafoundry/design/icons/italic";
import { Link } from "@astrafoundry/design/icons/link";
import { List } from "@astrafoundry/design/icons/list";

const tools = [
  { label: "Bold", icon: Bold },
  { label: "Italic", icon: Italic },
  { label: "Code", icon: Code },
];

export default function ToolbarBasic() {
  return (
    <TooltipProvider>
      <Toolbar aria-label="Formatting">
        {tools.map(({ label, icon: Icon }) => (
          <Tooltip key={label} content={label}>
            <ToolbarButton aria-label={label} iconOnly>
              <Icon aria-hidden />
            </ToolbarButton>
          </Tooltip>
        ))}
        <ToolbarSeparator />
        <ToolbarButton>
          <Link aria-hidden /> Link
        </ToolbarButton>
        <ToolbarButton>
          <List aria-hidden /> List
        </ToolbarButton>
      </Toolbar>
    </TooltipProvider>
  );
}
