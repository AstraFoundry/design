// A new folder: the folder with a plus knocked out of its front.
import { rect } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "files",
  zh: "新建文件夹",
  tags: ["new folder", "add", "create", "新建"],
  parts: [
    {
      body: "M3 17.5V6.5a2 2 0 0 1 2-2h3.17a2 2 0 0 1 1.66.89l.84 1.22a2 2 0 0 0 1.66.89H19.75a1.25 1.25 0 0 1 1.25 1.25v8.75a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",
      tone: "lo",
    },
    { body: rect(2.5, 10.5, 19, 9, 2) },
    { mark: "M12 12.75v4.5M9.75 15h4.5", width: 2 },
  ],
};
