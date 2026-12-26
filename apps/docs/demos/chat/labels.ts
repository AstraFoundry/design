export const imageLabels = {
  preview: "预览图片",
  close: "关闭",
  zoomIn: "放大",
  zoomOut: "缩小",
  reset: "适应窗口",
  unavailable: "图片不可用",
  previous: "上一张",
  next: "下一张",
  generating: "正在生成",
  failed: "生成失败",
  cancel: "取消",
  retry: "重试",
};

const copy = { copied: "已复制", copyError: "复制失败" };
export const markdownLabels = {
  imageLabels,
  tableCopyLabels: { ...copy, copy: "复制表格" },
  codeLabels: {
    ...copy,
    copy: "复制代码",
    language: "代码",
    wrap: "自动换行",
    unwrap: "取消换行",
  },
  footnoteLabel: "脚注",
  footnoteBackLabel: "返回正文",
};
