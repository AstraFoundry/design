"use client";

import { ToggleGroup, ToggleGroupItem } from "@astrafoundry/design/ui";
import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
} from "@astrafoundry/design/icons";

export default function ToggleGroupBasic() {
  return (
    <ToggleGroup aria-label="Text alignment" defaultValue={["left"]}>
      <ToggleGroupItem value="left" aria-label="Align left">
        <AlignLeftIcon aria-hidden />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Align center">
        <AlignCenterIcon aria-hidden />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Align right">
        <AlignRightIcon aria-hidden />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
