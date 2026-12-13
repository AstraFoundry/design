"use client";

import { IconButton, Tooltip, TooltipProvider } from "@astrafoundry/design/ui";
import { CopyIcon, DownloadIcon, TrashIcon } from "@astrafoundry/design/icons";

const actions = [
  { label: "Copy", icon: CopyIcon },
  { label: "Download", icon: DownloadIcon },
  { label: "Move to trash", icon: TrashIcon },
];

export default function TooltipBasic() {
  return (
    <TooltipProvider>
      <div className="flex gap-2">
        {actions.map(({ label, icon: Icon }) => (
          <Tooltip key={label} content={label}>
            <IconButton label={label}>
              <Icon aria-hidden />
            </IconButton>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
