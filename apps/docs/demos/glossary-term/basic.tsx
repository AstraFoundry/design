"use client";

import { GlossaryTerm } from "@astrafoundry/design/ui";

export default function GlossaryTermBasic() {
  return (
    <p className="max-w-md text-sm leading-7 text-foreground">
      Panels keep corners{" "}
      <GlossaryTerm
        term="Concentric radius"
        aliases={[{ name: "同心圆角", lang: "zh" }]}
        definition="Inner corner radius equals outer radius minus the padding between them, so edges stay parallel around every turn."
        source="https://design.astrafoundry.si/en/docs/foundations/shape/"
      >
        concentric
      </GlossaryTerm>{" "}
      and paint surfaces through{" "}
      <GlossaryTerm
        term="Material layer"
        aliases={[{ name: "材质层", lang: "zh" }]}
        definition="A scope marked flat or raised that flips control shadows and recessed wells without changing component props."
        source="https://design.astrafoundry.si/en/docs/foundations/material/"
      >
        material layers
      </GlossaryTerm>
      .
    </p>
  );
}
