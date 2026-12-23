"use client";

import { Button, IconButton } from "@astrafoundry/design/ui";
import { Download } from "@astrafoundry/design/icons/download";
import { Plus } from "@astrafoundry/design/icons/plus";
import { Share } from "@astrafoundry/design/icons/share";

export default function ButtonWithIcon() {
  return (
    <>
      <Button>
        <Plus aria-hidden className="size-4" />
        New project
      </Button>
      <Button variant="secondary">
        <Download aria-hidden className="size-4" />
        Export
      </Button>
      <IconButton label="Share">
        <Share aria-hidden />
      </IconButton>
    </>
  );
}
