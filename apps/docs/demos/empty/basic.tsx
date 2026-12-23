"use client";

import { Button, Empty } from "@astrafoundry/design/ui";
import { FolderPlus } from "@astrafoundry/design/icons/folder-plus";

export default function EmptyBasic() {
  return (
    <Empty
      icon={<FolderPlus aria-hidden />}
      title="No projects yet"
      description="Projects keep a team's documents, boards and agents together."
      action={<Button>New project</Button>}
    />
  );
}
