"use client";

import { LinkPreview } from "@astrafoundry/design/ui";

export default function LinkPreviewBasic() {
  return (
    <p className="max-w-md text-sm leading-7 text-foreground">
      Read the{" "}
      <LinkPreview
        href="https://design.astrafoundry.si/en/docs/foundations/material/"
        title="Material"
        description="Flat and raised layers share one token set so controls adapt to the surface they sit on."
        favicon="/icon.svg"
      >
        material guidelines
      </LinkPreview>{" "}
      before adding new cards, or jump to{" "}
      <LinkPreview
        href="https://github.com/AstraFoundry/design"
        title="AstraFoundry/design"
        description="Shared components, icons, and design tokens for web and desktop apps."
      >
        the repository
      </LinkPreview>
      .
    </p>
  );
}
