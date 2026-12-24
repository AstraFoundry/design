"use client";

import { Toggle } from "@astrafoundry/design/ui";
import { Bold } from "@astrafoundry/icons/bold";
import { Italic } from "@astrafoundry/icons/italic";
import { Underline } from "@astrafoundry/icons/underline";

export default function ToggleBasic() {
  return (
    <div className="flex gap-1">
      <Toggle aria-label="Bold" defaultPressed>
        <Bold aria-hidden />
      </Toggle>
      <Toggle aria-label="Italic">
        <Italic aria-hidden />
      </Toggle>
      <Toggle aria-label="Underline">
        <Underline aria-hidden />
      </Toggle>
    </div>
  );
}
