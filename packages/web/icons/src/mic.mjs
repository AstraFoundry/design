// A microphone: a raised capsule with a grille, on a low stand.
import { rect } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "communication",
  zh: "麦克风",
  tags: ["voice", "record", "audio", "语音"],
  parts: [
    { stroke: "M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v3", tone: "lo" },
    { body: rect(9, 2.75, 6, 11.5, 3) },
    { mark: "M10.75 6.25h2.5M10.75 9.25h2.5" },
  ],
};
