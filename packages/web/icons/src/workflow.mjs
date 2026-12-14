// A workflow: a raised start node joined to a low next one.
import { rect } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "system",
  zh: "流程",
  tags: ["automation", "pipeline", "steps", "自动化"],
  parts: [
    { stroke: "M7 10.5v3.75a2.5 2.5 0 0 0 2.5 2.5h3.75", tone: "lo" },
    { body: rect(3.25, 3.25, 7.5, 7.5, 2) },
    { body: rect(13.25, 13.25, 7.5, 7.5, 2), tone: "lo" },
  ],
};
