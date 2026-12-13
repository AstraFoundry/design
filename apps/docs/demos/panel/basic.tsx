"use client";

import { Button, IconButton, Panel, Segmented } from "@astrafoundry/design/ui";
import { CameraIcon, DownloadIcon } from "@astrafoundry/design/icons";

export default function PanelBasic() {
  return (
    <Panel className="flex w-72 flex-col gap-2">
      <Segmented
        label="Orientation"
        value="portrait"
        onValueChange={() => {}}
        options={[
          { value: "portrait", label: "Portrait" },
          { value: "landscape", label: "Landscape" },
        ]}
        className="w-full"
      />
      <div className="flex gap-2">
        <Button className="flex-1">
          <CameraIcon aria-hidden className="size-4" /> Capture
        </Button>
        <IconButton label="Download">
          <DownloadIcon aria-hidden />
        </IconButton>
      </div>
    </Panel>
  );
}
