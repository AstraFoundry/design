"use client";

import { GlossaryTerm } from "@astrafoundry/design/ui";

export default function GlossaryTermBasicZh() {
  return (
    <p className="max-w-md text-sm leading-7 text-foreground">
      面板遵循{" "}
      <GlossaryTerm
        term="同心圆角"
        aliases={[{ name: "Concentric radius", lang: "en" }]}
        definition="内圆角等于外圆角减去两者之间的内边距，转角处内外弧线始终平行。"
        source="https://design.astrafoundry.si/zh/docs/foundations/shape/"
      >
        同心圆角
      </GlossaryTerm>
      ，并通过{" "}
      <GlossaryTerm
        term="材质层"
        aliases={[{ name: "Material layer", lang: "en" }]}
        definition="用 flat 或 raised 标记作用域，控件无需改 props 就会自动切换投影与凹槽。"
        source="https://design.astrafoundry.si/zh/docs/foundations/material/"
      >
        材质层
      </GlossaryTerm>
      决定表面质感。
    </p>
  );
}
