"use client";

import { Button, IconButton, Panel, Segmented, Switch } from "@astrafoundry/design/ui";
import { Download } from "@astrafoundry/icons/download";
import { useState } from "react";

function Controls() {
  const [mode, setMode] = useState<"photo" | "video">("photo");
  const [timer, setTimer] = useState(true);

  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex flex-wrap gap-2">
        <Button>拍摄</Button>
        <Button variant="secondary">取消</Button>
        <IconButton label="下载">
          <Download aria-hidden />
        </IconButton>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Segmented
          label="模式"
          value={mode}
          onValueChange={setMode}
          options={[
            { value: "photo", label: "照片" },
            { value: "video", label: "视频" },
          ]}
        />
        <Switch aria-label="定时" checked={timer} onCheckedChange={setTimer} />
      </div>
    </div>
  );
}

export default function MaterialsZh() {
  return (
    <div className="grid w-full gap-6 @container [grid-template-columns:repeat(auto-fit,minmax(18rem,1fr))]">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium text-muted-foreground">平面</p>
        <div
          data-material="flat"
          className="w-fit max-w-full rounded-continuous-tile p-2"
        >
          <Controls />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium text-muted-foreground">浮起</p>
        <Panel className="w-fit max-w-full">
          <Controls />
        </Panel>
      </div>
    </div>
  );
}
