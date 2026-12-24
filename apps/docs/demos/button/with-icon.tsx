"use client";

import { Button, IconButton } from "@astrafoundry/design/ui";
import { ArrowRight } from "@astrafoundry/icons/arrow-right";
import { Download } from "@astrafoundry/icons/download";
import { Plus } from "@astrafoundry/icons/plus";
import { Share } from "@astrafoundry/icons/share";

export default function ButtonWithIcon() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button>
          <Plus aria-hidden />
          New project
        </Button>
        <Button variant="secondary">
          <Download aria-hidden />
          Export
        </Button>
        <Button variant="secondary">
          Continue
          <ArrowRight aria-hidden />
        </Button>
        <Button variant="secondary" loading>
          Saving
        </Button>
        <IconButton label="Share">
          <Share aria-hidden />
        </IconButton>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button variant="secondary" size="sm">
          <Download aria-hidden />
          Export
        </Button>
        <Button variant="secondary" size="md">
          <Download aria-hidden />
          Export
        </Button>
        <Button variant="secondary" size="lg">
          <Download aria-hidden />
          Export
        </Button>
      </div>
    </div>
  );
}
