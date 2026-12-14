// A monitor: a low screen on a raised stand; also "follow the system".
import { rect } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "system",
  zh: "跟随系统",
  tags: ["system", "display", "screen", "desktop", "显示器"],
  parts: [
    { body: rect(2.75, 3.5, 18.5, 12.5, 2.5), tone: "lo" },
    { stroke: "M12 17.25v3.25M8 20.5h8" },
  ],
};
