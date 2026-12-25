"use client";

import { Backdrop } from "@astrafoundry/design/mock";
import { Button } from "@astrafoundry/design/ui";

export default function BackdropDemoZh() {
  return (
    <div className="relative flex h-80 w-full items-center overflow-hidden rounded-continuous-3xl p-8">
      <Backdrop id="gladiolus" />
      <div className="relative flex max-w-sm flex-col gap-3 rounded-continuous-2xl bg-substrate-focus p-5 text-substrate-focus-ink shadow-5">
        <p className="text-lg">把单个实心焦点面放在剑兰背景上。</p>
        <Button className="self-start">应用</Button>
      </div>
      <p className="absolute bottom-8 left-8 text-lg text-substrate-tint-muted">
        柔和循环背景，而非刺眼渐变
      </p>
    </div>
  );
}
