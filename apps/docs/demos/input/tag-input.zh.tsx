"use client";

import { TagInput } from "@astrafoundry/design/ui";

export default function TagInputDemo() {
  return (
    <TagInput
      label="主题"
      placeholder="添加标签"
      name="topic"
      defaultValue={["设计", "文档"]}
      removeLabel={(tag) => `移除标签 ${tag}`}
      className="max-w-sm"
    />
  );
}
