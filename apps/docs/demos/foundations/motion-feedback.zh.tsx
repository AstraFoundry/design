"use client";

import {
  Button,
  Popover,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
  Switch,
} from "@astrafoundry/design/ui";
import { useState } from "react";

export default function MotionFeedbackDemoZh() {
  const [checked, setChecked] = useState(true);
  const [pressCount, setPressCount] = useState(0);

  return (
    <div className="grid w-full max-w-xl gap-3 sm:grid-cols-3">
      <div className="flex flex-col justify-between gap-4 rounded-continuous-xl border border-border bg-card p-4">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-muted-foreground">按下</span>
          <code className="font-mono text-xs text-foreground">scale 0.97</code>
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setPressCount((n) => n + 1)}
        >
          {pressCount > 0 ? `已按 ${pressCount} 次` : "按住体验"}
        </Button>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-continuous-xl border border-border bg-card p-4">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-muted-foreground">档位</span>
          <code className="font-mono text-xs text-foreground">--ease-spring</code>
        </div>
        <div className="flex h-8 items-center justify-between gap-2">
          <span className="text-sm text-foreground">{checked ? "开启" : "关闭"}</span>
          <Switch
            checked={checked}
            onCheckedChange={setChecked}
            aria-label="弹性档位开关"
          />
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-continuous-xl border border-border bg-card p-4">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-muted-foreground">原点</span>
          <code className="font-mono text-xs text-foreground">触发点展开</code>
        </div>
        <Popover>
          <PopoverTrigger render={<Button variant="secondary" size="sm" />}>
            打开浮层
          </PopoverTrigger>
          <PopoverPopup className="w-60">
            <PopoverTitle>锚点浮层</PopoverTitle>
            <PopoverDescription>
              以触发按钮为原点按 spring 展开。
            </PopoverDescription>
          </PopoverPopup>
        </Popover>
      </div>
    </div>
  );
}
