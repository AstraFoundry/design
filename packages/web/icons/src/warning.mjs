// A warning: a low triangle with a raised exclamation mark.
import { circle } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "status",
  zh: "警告",
  tags: ["alert", "caution", "error", "status", "注意"],
  parts: [
    {
      body: "M10.27 4.5a2 2 0 0 1 3.46 0l7.07 12.25a2 2 0 0 1-1.73 3H4.93a2 2 0 0 1-1.73-3Z",
      tone: "lo",
    },
    { stroke: "M12 9v3.75", width: 2.5, join: true },
    { body: circle(12, 16.5, 0.5), join: true },
  ],
};
