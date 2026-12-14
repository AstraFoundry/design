// Full screen: raised corners around a low screen.
import { rect } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "actions",
  zh: "全屏",
  tags: ["expand", "fullscreen", "enlarge", "放大"],
  parts: [
    { body: rect(8, 8, 8, 8, 1.5), tone: "lo" },
    {
      stroke:
        "M3.5 8V5.5a2 2 0 0 1 2-2H8M16 3.5h2.5a2 2 0 0 1 2 2V8M20.5 16v2.5a2 2 0 0 1-2 2H16M8 20.5H5.5a2 2 0 0 1-2-2V16",
    },
  ],
};
