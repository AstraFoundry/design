"use client";

import { LinkPreview } from "@astrafoundry/design/ui";

export default function LinkPreviewBasicZh() {
  return (
    <p className="max-w-md text-sm leading-7 text-foreground">
      新增卡片前先看{" "}
      <LinkPreview
        href="https://design.astrafoundry.si/zh/docs/foundations/material/"
        title="材质"
        description="平面层与浮起层共用一套令牌，控件会根据所在表面自动切换材质。"
        favicon="/icon.svg"
      >
        材质规范
      </LinkPreview>
      ，也可以直接访问{" "}
      <LinkPreview
        href="https://github.com/AstraFoundry/design"
        title="AstraFoundry/design"
        description="Web 与桌面端共用的组件库、图标和设计令牌。"
      >
        源码仓库
      </LinkPreview>
      。
    </p>
  );
}
