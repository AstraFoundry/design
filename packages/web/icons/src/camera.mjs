// A camera: a low body, its lens raised.
import { circle } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "files",
  zh: "拍摄",
  tags: ["photo", "capture", "picture", "相机"],
  parts: [
    {
      body: "M3 9a2 2 0 0 1 2-2h2.4l1.2-1.6a2 2 0 0 1 1.6-.9h3.6a2 2 0 0 1 1.6.9L16.6 7H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",
      tone: "lo",
    },
    { body: circle(12, 13, 3.25) },
  ],
};
