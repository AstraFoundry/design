import type { DocsLang } from "./lang";

/**
 * Visual alt descriptions for every generated 1200×630 Open Graph card
 * (`public/og/<lang>/<key>.jpg`), keyed by canonical route key.
 *
 * Kept as flat string literals so both Next.js metadata builders and the
 * pure-Node `scripts/check-og.mjs` static gate can read and verify every
 * route deterministically.
 */
export const OG_IMAGE_ALT = {
  home: {
    zh: "柔化花卉背景上的 Sunbeam 焦点面板，展示平面与浮起控件及唯一黄色主按钮。",
    en: "Sunbeam focus panel with flat and raised controls and a yellow primary button over a soft floral backdrop.",
  },
  icons: {
    zh: "暖灰画布上的 Sunbeam 单色线性图标微距网格展示。",
    en: "Macro grid of monochrome Sunbeam stroke icons set on warm stone canvas.",
  },
  avatars: {
    zh: "暖浅底面上整齐排布的圆角 Sunbeam 人物头像阵列。",
    en: "Grid of rounded Sunbeam portrait avatars arranged on a warm stone surface.",
  },
  "docs/index": {
    zh: "暖石纸底上的 Sunbeam 文档封面卡片，采用衬线大字排版与宽裕留白。",
    en: "Sunbeam documentation editorial card set in Fraunces display type on warm stone paper.",
  },
  "docs/foundations/agents": {
    zh: "恒暗底面上的浮起终端卡片，以等宽字体展示 Sunbeam Agent Skill 与规范指令。",
    en: "Always-dark substrate card displaying oversized JetBrains Mono lines for the Sunbeam Agent Skill.",
  },
  "docs/foundations/color": {
    zh: "暖墨中性色阶与单一品牌黄色块的比例样本图。",
    en: "Sunbeam warm-ink neutral ramp paired with a single yellow primary accent swatch.",
  },
  "docs/foundations/copy": {
    zh: "暖浅纸底上的 Sunbeam 界面文案对照卡，并排展示克制命名与动作表达。",
    en: "Editorial Sunbeam microcopy comparison card on warm paper showing concise object titles and action verbs.",
  },
  "docs/foundations/language": {
    zh: "暖浅底面上的 Sunbeam 设计语言图解，呈现暖墨控件、分层材质与单一黄色主操作。",
    en: "Sunbeam design language specimen showing warm-ink controls, layered surfaces, and one yellow primary action.",
  },
  "docs/foundations/material": {
    zh: "左侧无边平面控件与右侧带顶光和暖阴影的浮起面板并排材质对照。",
    en: "Side-by-side comparison of Sunbeam flat borderless controls and a raised panel with warm shadow.",
  },
  "docs/foundations/motion": {
    zh: "暖浅底面上的 Sunbeam 动效缓动曲线与中文时长标尺图样。",
    en: "Sunbeam motion specimen plotting easing curves alongside clear duration tokens on warm stone paper.",
  },
  "docs/foundations/sounds": {
    zh: "暖灰画布上的浮起试听面板，深色屏幕显示两段金黄色波形和开关动作名称。",
    en: "Raised listening panel with two golden waveform peaks and a switch label on a dark display.",
  },
  "docs/foundations/photographs": {
    zh: "柔化深色自然摄影背景上叠放单一纯白实心焦点面的构图示例。",
    en: "Solid white focus surface resting over a soft dark nature backdrop with restrained scrim.",
  },
  "docs/foundations/shape": {
    zh: "暖浅底面上的同心嵌套圆角几何图示，清晰标注外圆角、内边距与内圆角关系。",
    en: "Concentric nested corner diagram on warm stone paper illustrating outer radius minus padding equals inner radius.",
  },
  "docs/foundations/typography": {
    zh: "暖浅底面上的中文字体与标尺排版样张，展示衬线大字与等宽数字。",
    en: "Type specimen showing Fraunces display heading paired with IBM Plex Sans and JetBrains Mono.",
  },
  "docs/components/file-upload": {
    zh: "虚线拖放区下方，一份野外笔记正沿墨色进度条上传。",
    en: "A dashed file drop area above a PDF with a warm ink progress bar at 64 percent.",
  },
  "docs/components/voice-message": {
    zh: "语音留言的播放键和时间读数，波形左侧显示已播放的墨色片段。",
    en: "A round play button and elapsed time next to a waveform with its played portion in ink.",
  },
  "docs/components/image-gallery": {
    zh: "白边照片呈扇形叠放，依次展示草地、海边芦苇和粉红色剑兰。",
    en: "A fan of framed photographs showing a meadow, reeds by the sea and pink gladiolus flowers.",
  },
  "docs/components/accordion": {
    zh: "暖点阵画布上的折叠面板微距标本，展示展开行与暖墨分隔细线。",
    en: "Macro Sunbeam accordion specimen on warm dot canvas showing one expanded row and warm-ink hairlines.",
  },
  "docs/components/alert": {
    zh: "暖点阵画布上的平面提示条微距标本，带单一状态圆点与暖墨正文。",
    en: "Macro Sunbeam alert bar on warm dot canvas with a single status dot and warm-ink message.",
  },
  "docs/components/alert-dialog": {
    zh: "暖点阵画布上的确认对话框微距标本，展示后果标题、取消钮与醒目确认钮。",
    en: "Macro raised Sunbeam confirmation dialog showing consequence copy, cancel control, and primary confirm action.",
  },
  "docs/components/autocomplete": {
    zh: "暖点阵画布上的自动补全输入框与下方浮起候选列表微距标本。",
    en: "Macro Sunbeam autocomplete input paired with a raised suggestion list on warm dot canvas.",
  },
  "docs/components/avatar": {
    zh: "暖点阵画布上的圆形 Sunbeam 头像与首字母回退微距标本。",
    en: "Macro Sunbeam circular portrait avatars alongside a warm-ink initials fallback on warm dot canvas.",
  },
  "docs/components/badge": {
    zh: "暖点阵画布上的单色圆角状态徽章微距标本，含状态圆点与中性暖墨胶囊。",
    en: "Macro Sunbeam status and category badges in warm neutral ink with restrained status dots.",
  },
  "docs/components/beui": {
    zh: "暖点阵画布上的文字流式显现与状态动效微距标本，呈现暖墨排版层次。",
    en: "Macro Sunbeam beUI animated text and agent status specimen rendered in warm ink on dot canvas.",
  },
  "docs/components/breadcrumb": {
    zh: "暖点阵画布上的面包屑层级路径微距标本，当前页以深暖墨突出。",
    en: "Macro Sunbeam breadcrumb trail on warm dot canvas with muted ancestor links and warm-ink current page.",
  },
  "docs/components/button": {
    zh: "暖点阵画布上的按钮微距标本，展示黄色主按钮与暖墨次级按钮。",
    en: "Macro Sunbeam button specimen showing a yellow primary action next to a neutral raised control.",
  },
  "docs/components/calendar": {
    zh: "暖点阵画布上的月历网格微距标本，今日带暖墨环圈，选中日期以暖墨填充。",
    en: "Macro Sunbeam monthly calendar grid with today ringed in warm ink and selected dates filled.",
  },
  "docs/components/card": {
    zh: "暖点阵画布上的实心内容卡片微距标本，展示平面细线边框与浮起高亮态。",
    en: "Macro Sunbeam solid content card showing a hairline flat surface next to a raised emphasized card.",
  },
  "docs/components/checkbox": {
    zh: "暖点阵画布上的复选框微距标本，展示暖墨实心勾选态与未选凹槽态。",
    en: "Macro Sunbeam checkbox specimen showing a warm-ink checked mark beside an unchecked control.",
  },
  "docs/components/collapsible": {
    zh: "暖点阵画布上的可折叠区域微距标本，展示展开触发器与受控内容区。",
    en: "Macro Sunbeam collapsible region with a quiet toggle trigger and revealed content panel.",
  },
  "docs/components/combobox": {
    zh: "暖点阵画布上的可筛选下拉选择框与浮起选项列表微距标本。",
    en: "Macro Sunbeam combobox search trigger paired with a raised filtered option list on warm dot canvas.",
  },
  "docs/components/command": {
    zh: "暖点阵画布上的浮起命令面板微距标本，含顶置搜索框与首项高亮命令。",
    en: "Macro raised Sunbeam command palette with a top search field and first matching action highlighted.",
  },
  "docs/components/context-menu": {
    zh: "暖点阵画布上的右键浮起菜单微距标本，展示分组动作项与快捷键提示。",
    en: "Macro raised Sunbeam context menu anchored at a pointer target with grouped actions and shortcuts.",
  },
  "docs/components/date-picker": {
    zh: "DatePicker 触发框与浮起月历弹层微距标本，当前选中日以暖墨高亮。",
    en: "Macro DatePicker trigger and raised calendar popover highlighting the selected day in warm ink.",
  },
  "docs/components/dialog": {
    zh: "暖点阵画布上的浮起对话框微距标本，含取消按钮与黄色主确认按钮。",
    en: "Macro view of a raised Sunbeam dialog with title, cancel button, and yellow primary confirm button.",
  },
  "docs/components/drawer": {
    zh: "暖点阵画布上的边缘滑入浮起抽屉微距标本，顶部带拖动手柄与内容行。",
    en: "Macro raised Sunbeam drawer sliding in from the edge with a top grab handle and clean content rows.",
  },
  "docs/components/empty": {
    zh: "暖点阵画布上的空状态占位微距标本，含线性图标、短标题与起始按钮。",
    en: "Macro Sunbeam empty-state layout with a monochrome icon, short prompt, and primary start action.",
  },
  "docs/components/field": {
    zh: "暖点阵画布上的表单字段微距标本，成组展示标签、输入框与底部校验提示。",
    en: "Macro Sunbeam form field combining a label, recessed input control, helper text, and validation message.",
  },
  "docs/components/form": {
    zh: "暖点阵画布上的结构化表单微距标本，含字段校验提示与单一黄色提交按钮。",
    en: "Macro Sunbeam form layout with labeled inputs, inline error feedback, and one yellow submit button.",
  },
  "docs/components/glossary-term": {
    zh: "暖点阵画布上的虚线下划线行内术语与浮起名词解释卡片微距标本。",
    en: "Macro inline Sunbeam glossary term with dotted underline opening a raised explanation card.",
  },
  "docs/components/input": {
    zh: "暖点阵画布上的单行文本输入框微距标本，展示细线实心面与聚焦光环。",
    en: "Macro Sunbeam single-line text input showing warm-ink typography, hairline border, and clear focus state.",
  },
  "docs/components/input-group": {
    zh: "暖点阵画布上的组合输入框微距标本，在单一字段面内整合前缀图标与后缀按钮。",
    en: "Macro Sunbeam input group uniting a text field with leading icon and trailing action inside one surface.",
  },
  "docs/components/kbd": {
    zh: "暖点阵画布上的浮起键帽微距标本，以等宽字符展示组合快捷键。",
    en: "Macro raised Sunbeam keycaps rendered in JetBrains Mono showing a crisp keyboard shortcut combination.",
  },
  "docs/components/link-preview": {
    zh: "暖点阵画布上的正文链接与浮起目标站点摘要预览卡片微距标本。",
    en: "Macro Sunbeam link preview showing an underlined link paired with a raised destination summary card.",
  },
  "docs/components/menu": {
    zh: "暖点阵画布上的浮起下拉菜单微距标本，呈同心圆角行高亮与暖墨分隔线。",
    en: "Macro raised Sunbeam dropdown menu with concentrically rounded highlighted rows and hairline dividers.",
  },
  "docs/components/menubar": {
    zh: "暖点阵画布上的平面应用菜单栏与向下展开的浮起菜单微距标本。",
    en: "Macro flat Sunbeam application menubar strip with an open raised dropdown menu below.",
  },
  "docs/components/navigation-menu": {
    zh: "暖点阵画布上的顶部导航栏与展开的浮起多列链接面板微距标本。",
    en: "Macro Sunbeam top navigation bar opening a raised multi-link panel on warm dot canvas.",
  },
  "docs/components/animated-number": {
    zh: "暖色面板上显示带千位分隔符的活跃人数和本周的增幅。",
    en: "An active user count with a thousands separator and weekly growth on a warm panel.",
  },
  "docs/components/metrics": {
    zh: "周报中的七根圆角柱按天排列，墨色柱标出本周选中的一天。",
    en: "Seven rounded daily bars on a weekly report with the selected day marked in ink.",
  },
  "docs/components/countdown": {
    zh: "三个独立数字框用冒号隔开，显示倒计时的小时、分钟和秒数。",
    en: "Three separate digit pairs divided by colons show the hours, minutes and seconds left.",
  },
  "docs/components/number-field": {
    zh: "暖点阵画布上的数字步进输入框微距标本，带等宽数字与两侧加减按钮。",
    en: "Macro Sunbeam numeric input with tabular figures flanked by decrement and increment stepper buttons.",
  },
  "docs/components/otp-field": {
    zh: "暖点阵画布上的一次性验证码方格微距标本，逐格展示等宽数字与当前焦点框。",
    en: "Macro Sunbeam one-time code slots displaying tabular digits with a clear focus outline on the active cell.",
  },
  "docs/components/pagination": {
    zh: "暖点阵画布上的等宽页码导航条微距标本，当前页以实心平面块标示。",
    en: "Macro Sunbeam pagination bar of equal-width page buttons with the active page marked as a solid flat face.",
  },
  "docs/components/panel": {
    zh: "暖点阵画布上的浮起控件面板微距标本，呈连续圆角外框与同心圆角按钮组。",
    en: "Macro raised Sunbeam control panel with warm shadow and concentrically inset pill controls.",
  },
  "docs/components/popover": {
    zh: "暖点阵画布上的触发按钮与浮起内容弹层微距标本，带清晰层次与暖阴影。",
    en: "Macro Sunbeam trigger button opening a raised content popover with subtle warm shadow.",
  },
  "docs/components/preview-card": {
    zh: "暖点阵画布上的悬停预览卡片微距标本，展示链接触发词与浮起详情摘要。",
    en: "Macro Sunbeam hover preview card rising from a text trigger to display destination details.",
  },
  "docs/components/progress": {
    zh: "浮起面板中的 Sunbeam 进度条微距标本，呈现暖墨填充轨道。",
    en: "Macro Sunbeam progress bar inside a raised surface showing a warm-ink fill track.",
  },
  "docs/components/radio-group": {
    zh: "暖点阵画布上的单选组微距标本，已选圆环内嵌暖墨实心圆点。",
    en: "Macro Sunbeam radio group specimen showing a warm-ink selected indicator beside unselected choices.",
  },
  "docs/components/scroll-area": {
    zh: "暖点阵画布上的滚动区域容器微距标本，右侧显现克制的细长暖墨滚动条。",
    en: "Macro Sunbeam scroll container displaying stacked items and a slim warm-ink overlay scrollbar.",
  },
  "docs/components/segmented": {
    zh: "暖点阵画布上的分段切换控件微距标本，凹槽轨道中唯一浮起当前选中项。",
    en: "Macro Sunbeam segmented control showing a single raised active face inside a recessed track.",
  },
  "docs/components/select": {
    zh: "暖点阵画布上的选择器触发框与浮起选项列表微距标本，含当前勾选标记。",
    en: "Macro Sunbeam select trigger and raised option menu with a warm-ink checkmark on the chosen item.",
  },
  "docs/components/separator": {
    zh: "暖点阵画布上的单像素暖墨分隔细线微距标本，清晰区隔相邻内容块。",
    en: "Macro Sunbeam hairline separator cleanly dividing adjacent warm-ink content blocks on warm dot canvas.",
  },
  "docs/components/sidebar": {
    zh: "暖点阵画布上的平面侧边导航栏微距标本，当前导航项以实心底面高亮。",
    en: "Macro flat Sunbeam sidebar navigation rail with grouped links and a solid flat active item.",
  },
  "docs/components/skeleton": {
    zh: "暖点阵画布上的加载骨架占位微距标本，以柔和暖灰块勾勒头像与文本行轮廓。",
    en: "Macro Sunbeam loading skeleton blocks outlining an avatar circle and text lines in warm neutral fill.",
  },
  "docs/components/slider": {
    zh: "暖点阵画布上的滑块微距标本，暖墨填充凹槽轨道并托起圆形浮起拖块。",
    en: "Macro Sunbeam slider with a warm-ink filled recessed track and a raised circular thumb.",
  },
  "docs/components/spinner": {
    zh: "暖点阵画布上的单色暖墨旋转加载环微距标本，线条利落克制。",
    en: "Macro monochrome warm-ink Sunbeam loading spinner ring centered on a calm warm dot canvas.",
  },
  "docs/components/switch": {
    zh: "暖点阵画布上的拨动开关微距标本，开启态以暖墨填满凹槽并托起白色浮起旋钮。",
    en: "Macro Sunbeam toggle switch showing a raised knob resting in a warm-ink active recessed track.",
  },
  "docs/components/table": {
    zh: "暖点阵画布上的卡片数据表微距标本，行间以细线分隔并采用等宽数字右对齐。",
    en: "Macro Sunbeam data table on a solid card with hairline row dividers and aligned tabular numbers.",
  },
  "docs/components/tabs": {
    zh: "暖点阵画布上的标签页切换微距标本，展示暖墨下划线指示条与分段视图样式。",
    en: "Macro Sunbeam tabs specimen highlighting an active section with a crisp warm-ink underline indicator.",
  },
  "docs/components/textarea": {
    zh: "暖点阵画布上的多行文本域微距标本，展示清晰暖墨行距与细线圆角边界。",
    en: "Macro Sunbeam multi-line textarea with comfortable warm-ink line height and clean hairline border.",
  },
  "docs/components/toast": {
    zh: "暖点阵画布上的浮起堆叠通知卡片微距标本，含状态圆点、简短正文与关闭动作。",
    en: "Macro stacked raised Sunbeam toast notifications with a status dot, brief message, and dismiss action.",
  },
  "docs/components/toggle": {
    zh: "暖点阵画布上的切换按钮微距标本，并排对比按下激活态与默认静息态。",
    en: "Macro Sunbeam toggle button comparing a pressed active state beside a resting neutral control.",
  },
  "docs/components/toggle-group": {
    zh: "暖点阵画布上的等宽切换按钮组微距标本，全部选项收束于同一凹槽轨道内。",
    en: "Macro Sunbeam equal-width toggle group set inside a single recessed track with one active item.",
  },
  "docs/components/toolbar": {
    zh: "暖点阵画布上的平面工具栏微距标本，整齐排布图标动作、分隔线与分段控件。",
    en: "Macro flat Sunbeam toolbar strip arranging icon actions, hairline dividers, and inline controls.",
  },
  "docs/components/tooltip": {
    zh: "暖点阵画布上的深暖墨悬浮提示气泡微距标本，紧贴纯图标按钮显示简短标签。",
    en: "Macro dark warm-ink Sunbeam tooltip hovering cleanly above an icon-only button.",
  },
} as const satisfies Record<string, Record<DocsLang, string>>;

export type OgRouteKey = keyof typeof OG_IMAGE_ALT;

/**
 * Resolve the localized visual alt text for a canonical OG route key.
 * Falls back to the docs index card alt rather than repeating a page title.
 */
export function getOgImageAlt(ogKey: string, lang: DocsLang): string {
  const clean = ogKey.replace(/^\/+|\/+$/g, "") as OgRouteKey;
  return OG_IMAGE_ALT[clean]?.[lang] ?? OG_IMAGE_ALT["docs/index"][lang];
}
