"use client";

import { Toggle } from "@astrafoundry/design/ui";
import { BoldIcon, ItalicIcon, UnderlineIcon } from "@astrafoundry/design/icons";

export default function ToggleBasic() {
  return (
    <div className="flex gap-1">
      <Toggle aria-label="Bold" defaultPressed>
        <BoldIcon aria-hidden />
      </Toggle>
      <Toggle aria-label="Italic">
        <ItalicIcon aria-hidden />
      </Toggle>
      <Toggle aria-label="Underline">
        <UnderlineIcon aria-hidden />
      </Toggle>
    </div>
  );
}
