// A picture: a frame in the low tone, hills and the sun raised.
import { circle, rect, rounded } from "../lib/geometry.mjs";

const ridge = rounded(
  [
    [3.25, 16.5],
    [8.5, 11.5],
    [13.5, 16.5],
    [16.75, 13.25],
    [20.75, 17],
  ],
  [0, 1.3, 1.1, 1.2, 0],
);

export default {
  kind: "object",
  category: "files",
  zh: "图片",
  tags: ["picture", "photo", "media", "照片"],
  parts: [
    { body: rect(3.25, 4.5, 17.5, 15, 2.5), tone: "lo" },
    {
      body: `${ridge}L20.75 17A2.5 2.5 0 0 1 18.25 19.5H5.75A2.5 2.5 0 0 1 3.25 17Z`,
      join: true,
    },
    { body: circle(15.25, 8.75, 1.6), join: true },
  ],
};
