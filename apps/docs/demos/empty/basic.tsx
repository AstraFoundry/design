"use client";

import { Button, Empty } from "@astrafoundry/design/ui";
import { FolderPlusIcon } from "@astrafoundry/design/icons";

export default function EmptyBasic() {
  return (
    <Empty
      icon={<FolderPlusIcon aria-hidden />}
      title="No projects yet"
      description="Projects keep a team's documents, boards and agents together."
      action={<Button>New project</Button>}
    />
  );
}
