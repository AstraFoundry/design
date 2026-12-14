// The numbers of Sunbeam's icon style, in units of the 24-unit grid. The
// compiler, the linter, the outputs and the tables of the icons skill all
// read them here.

export const SPEC = {
  /** The grid: every icon is drawn on a 24 × 24 viewBox. */
  grid: 24,
  /** Nothing may reach past this inset from the edge of the grid. */
  inset: 1,
  /** An object should span at least this much in its larger dimension. */
  minExtent: 14,
  /** A body grows by this on every side, to a line icon's outer edge. */
  inflate: 0.75,
  /** The background a part cuts around itself into the parts before it. */
  gap: 0.85,
  /** The opacity of the low tone; the high tone is opaque. */
  lo: 0.36,
  /** Stroke widths: 2 by default, 2.5 for a heavy handle or a lone symbol. */
  strokes: [2, 2.5],
  /** Widths of marks, details knocked out of a body. */
  marks: [1.5, 2],
  /** No filled region may be thinner than this. */
  minDetail: 1.4,
  /** At most this many parts: more will not read at 16px. */
  maxParts: 6,
};

/** Sizes, in CSS pixels, that icons are drawn and checked at. */
export const SIZES = [16, 18, 20, 24];

/**
 * The categories an icon belongs to, in the order the icon browser lists
 * them. Every icon names one as its `category`.
 */
export const CATEGORIES = {
  navigation: { zh: "导航与箭头", en: "Navigation and arrows" },
  actions: { zh: "操作", en: "Actions" },
  files: { zh: "文件与媒体", en: "Files and media" },
  text: { zh: "文字与格式", en: "Text and formatting" },
  communication: { zh: "沟通与协作", en: "Communication" },
  status: { zh: "状态", en: "Status" },
  system: { zh: "外观与系统", en: "Appearance and system" },
};
