// Languages: a low card behind a raised one with an A knocked out.
import { rect } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "communication",
  zh: "语言",
  tags: ["translate", "locale", "i18n", "翻译"],
  parts: [
    { body: rect(2.75, 2.75, 11.5, 11.5, 2.5), tone: "lo" },
    { body: rect(9.75, 9.75, 11.5, 11.5, 2.5) },
    { mark: "M12.5 19 15.5 12.5l3 6.5M13.6 16.75h3.8" },
  ],
};
