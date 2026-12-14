// Scan: raised corners and a raised line across a low field.
import { rect } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "actions",
  zh: "扫描",
  tags: ["capture", "region", "screenshot", "识别"],
  parts: [
    { body: rect(8, 8, 8, 8, 1.5), tone: "lo" },
    {
      stroke:
        "M3.5 8V5.5a2 2 0 0 1 2-2H8M16 3.5h2.5a2 2 0 0 1 2 2V8M20.5 16v2.5a2 2 0 0 1-2 2H16M8 20.5H5.5a2 2 0 0 1-2-2V16",
    },
    { stroke: "M5 12h14" },
  ],
};
