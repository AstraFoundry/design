"use client";

import { TreeView } from "@astrafoundry/design/ui";
import { Folder } from "@astrafoundry/icons/folder";
import { File } from "@astrafoundry/icons/file";

export default function TreeViewDemo() {
  return (
    <TreeView
      label="Project files"
      className="w-full max-w-xs"
      defaultExpanded={["app", "ui"]}
      defaultValue="button"
      items={[
        {
          id: "app",
          label: "src",
          icon: <Folder aria-hidden />,
          children: [
            {
              id: "ui",
              label: "ui",
              icon: <Folder aria-hidden />,
              children: [
                { id: "button", label: "button.tsx", icon: <File aria-hidden /> },
                { id: "card", label: "card.tsx", icon: <File aria-hidden /> },
              ],
            },
            { id: "index", label: "index.ts", icon: <File aria-hidden /> },
          ],
        },
        { id: "readme", label: "README.md", icon: <File aria-hidden /> },
      ]}
    />
  );
}
