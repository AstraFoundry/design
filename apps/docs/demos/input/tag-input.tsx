"use client";

import { TagInput } from "@astrafoundry/design/ui";

export default function TagInputDemo() {
  return (
    <TagInput
      label="Topics"
      placeholder="Add a tag"
      name="topic"
      defaultValue={["Design", "Docs"]}
      removeLabel={(tag) => `Remove ${tag}`}
      className="max-w-sm"
    />
  );
}
