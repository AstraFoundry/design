// A page of text: the page low, its folded corner and lines raised.
export default {
  kind: "object",
  category: "files",
  zh: "文件",
  tags: ["document", "page", "text", "文档"],
  parts: [
    {
      body: "M6.75 2.75h7.5l5 5v11.5a2 2 0 0 1-2 2H6.75a2 2 0 0 1-2-2V4.75a2 2 0 0 1 2-2Z",
      tone: "lo",
    },
    { body: "M14.25 2.75v3.5a1.5 1.5 0 0 0 1.5 1.5h3.5Z" },
    { stroke: "M8.25 12.5h7.5M8.25 16.25h4.5", join: true },
  ],
};
