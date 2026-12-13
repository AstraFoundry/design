"use client";

import { Button, IconButton } from "@astrafoundry/design/ui";
import { DownloadIcon, PlusIcon, ShareIcon } from "@astrafoundry/design/icons";

export default function ButtonWithIcon() {
  return (
    <>
      <Button>
        <PlusIcon aria-hidden className="size-4" />
        New project
      </Button>
      <Button variant="secondary">
        <DownloadIcon aria-hidden className="size-4" />
        Export
      </Button>
      <IconButton label="Share">
        <ShareIcon aria-hidden />
      </IconButton>
    </>
  );
}
