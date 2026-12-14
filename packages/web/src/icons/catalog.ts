// Generated from icons/src by `node scripts/icons.mjs`; do not edit.
// Importing the catalog brings in every icon; import single icons from ./index.js.

import type { ComponentType } from "react";
import * as icons from "./index.js";
import type { IconProps } from "./index.js";

export interface CatalogIcon {
  /** The icon's name, as its file in icons/src and its static SVG. */
  name: string;
  /** "object": two tones; "symbol": a line in the high tone. */
  kind: "object" | "symbol";
  /** The category the icon browser files it under: a key of iconCategories. */
  category: IconCategory;
  /** Its Chinese name. */
  zh: string;
  /** Words to search it by. */
  tags: readonly string[];
  Icon: ComponentType<IconProps>;
}

/** The icon browser's categories, in order, with their Chinese and English names. */
export const iconCategories = {
  navigation: {
    zh: "导航与箭头",
    en: "Navigation and arrows"
  },
  actions: {
    zh: "操作",
    en: "Actions"
  },
  files: {
    zh: "文件与媒体",
    en: "Files and media"
  },
  text: {
    zh: "文字与格式",
    en: "Text and formatting"
  },
  communication: {
    zh: "沟通与协作",
    en: "Communication"
  },
  status: {
    zh: "状态",
    en: "Status"
  },
  system: {
    zh: "外观与系统",
    en: "Appearance and system"
  }
} as const;

export type IconCategory = keyof typeof iconCategories;

export const iconCatalog: readonly CatalogIcon[] = [
  { name: "align-center", kind: "symbol", category: "text", zh: "居中", tags: ["text","align","center","对齐"], Icon: icons.AlignCenterIcon },
  { name: "align-left", kind: "symbol", category: "text", zh: "左对齐", tags: ["text","align","对齐"], Icon: icons.AlignLeftIcon },
  { name: "align-right", kind: "symbol", category: "text", zh: "右对齐", tags: ["text","align","对齐"], Icon: icons.AlignRightIcon },
  { name: "arrow-down", kind: "symbol", category: "navigation", zh: "下移", tags: ["down","lower","下降"], Icon: icons.ArrowDownIcon },
  { name: "arrow-left", kind: "symbol", category: "navigation", zh: "返回", tags: ["back","previous","后退"], Icon: icons.ArrowLeftIcon },
  { name: "arrow-right", kind: "symbol", category: "navigation", zh: "前进", tags: ["next","forward","continue","继续"], Icon: icons.ArrowRightIcon },
  { name: "arrow-up", kind: "symbol", category: "navigation", zh: "上移", tags: ["send","submit","up","发送"], Icon: icons.ArrowUpIcon },
  { name: "bell", kind: "object", category: "communication", zh: "通知", tags: ["notification","alert","bell","提醒"], Icon: icons.BellIcon },
  { name: "bold", kind: "symbol", category: "text", zh: "粗体", tags: ["text","format","strong","格式"], Icon: icons.BoldIcon },
  { name: "book", kind: "object", category: "files", zh: "文档", tags: ["docs","guide","read","manual","阅读"], Icon: icons.BookIcon },
  { name: "bot", kind: "object", category: "communication", zh: "智能体", tags: ["agent","ai","assistant","robot","机器人"], Icon: icons.BotIcon },
  { name: "calendar", kind: "object", category: "files", zh: "日历", tags: ["date","schedule","日期"], Icon: icons.CalendarIcon },
  { name: "camera", kind: "object", category: "files", zh: "拍摄", tags: ["photo","capture","picture","相机"], Icon: icons.CameraIcon },
  { name: "chat", kind: "object", category: "communication", zh: "对话", tags: ["message","comment","conversation","消息"], Icon: icons.ChatIcon },
  { name: "check", kind: "symbol", category: "actions", zh: "勾选", tags: ["done","selected","confirm","完成"], Icon: icons.CheckIcon },
  { name: "chevron-down", kind: "symbol", category: "navigation", zh: "向下", tags: ["expand","open","dropdown","展开"], Icon: icons.ChevronDownIcon },
  { name: "chevron-left", kind: "symbol", category: "navigation", zh: "向左", tags: ["back","previous","上一个"], Icon: icons.ChevronLeftIcon },
  { name: "chevron-right", kind: "symbol", category: "navigation", zh: "向右", tags: ["forward","next","submenu","下一个"], Icon: icons.ChevronRightIcon },
  { name: "chevron-up", kind: "symbol", category: "navigation", zh: "向上", tags: ["collapse","close","收起"], Icon: icons.ChevronUpIcon },
  { name: "chevrons-up-down", kind: "symbol", category: "navigation", zh: "选择", tags: ["select","sort","toggle","下拉"], Icon: icons.ChevronsUpDownIcon },
  { name: "circle-check", kind: "object", category: "status", zh: "成功", tags: ["done","complete","ok","status","通过"], Icon: icons.CircleCheckIcon },
  { name: "circle-x", kind: "object", category: "status", zh: "失败", tags: ["error","failed","clear","status","错误"], Icon: icons.CircleXIcon },
  { name: "clock", kind: "object", category: "status", zh: "时间", tags: ["time","history","recent","时钟"], Icon: icons.ClockIcon },
  { name: "code", kind: "symbol", category: "text", zh: "代码", tags: ["source","developer","markup","开发"], Icon: icons.CodeIcon },
  { name: "contrast", kind: "object", category: "system", zh: "对比度", tags: ["theme","appearance","light and dark","主题"], Icon: icons.ContrastIcon },
  { name: "copy", kind: "object", category: "actions", zh: "复制", tags: ["duplicate","clipboard","拷贝"], Icon: icons.CopyIcon },
  { name: "download", kind: "object", category: "actions", zh: "下载", tags: ["save","export","保存"], Icon: icons.DownloadIcon },
  { name: "external-link", kind: "object", category: "navigation", zh: "外部链接", tags: ["open","new tab","outside","新窗口"], Icon: icons.ExternalLinkIcon },
  { name: "file", kind: "object", category: "files", zh: "文件", tags: ["document","page","text","文档"], Icon: icons.FileIcon },
  { name: "folder-plus", kind: "object", category: "files", zh: "新建文件夹", tags: ["new folder","add","create","新建"], Icon: icons.FolderPlusIcon },
  { name: "folder", kind: "object", category: "files", zh: "文件夹", tags: ["directory","files","目录"], Icon: icons.FolderIcon },
  { name: "globe", kind: "object", category: "communication", zh: "网站", tags: ["web","world","internet","language","地球"], Icon: icons.GlobeIcon },
  { name: "hash", kind: "symbol", category: "text", zh: "标题", tags: ["heading","anchor","number","井号"], Icon: icons.HashIcon },
  { name: "home", kind: "object", category: "system", zh: "首页", tags: ["house","start","dashboard","主页"], Icon: icons.HomeIcon },
  { name: "image", kind: "object", category: "files", zh: "图片", tags: ["picture","photo","media","照片"], Icon: icons.ImageIcon },
  { name: "inbox", kind: "object", category: "files", zh: "收件箱", tags: ["mail","messages","tray","邮件"], Icon: icons.InboxIcon },
  { name: "info", kind: "object", category: "status", zh: "信息", tags: ["about","help","status","说明"], Icon: icons.InfoIcon },
  { name: "italic", kind: "symbol", category: "text", zh: "斜体", tags: ["text","format","emphasis","格式"], Icon: icons.ItalicIcon },
  { name: "languages", kind: "object", category: "communication", zh: "语言", tags: ["translate","locale","i18n","翻译"], Icon: icons.LanguagesIcon },
  { name: "layers", kind: "object", category: "files", zh: "图层", tags: ["stack","levels","material","层级"], Icon: icons.LayersIcon },
  { name: "link", kind: "symbol", category: "actions", zh: "链接", tags: ["url","chain","hyperlink","网址"], Icon: icons.LinkIcon },
  { name: "list", kind: "symbol", category: "text", zh: "列表", tags: ["bullets","items","条目"], Icon: icons.ListIcon },
  { name: "lock", kind: "object", category: "status", zh: "锁定", tags: ["secure","private","password","安全"], Icon: icons.LockIcon },
  { name: "maximize", kind: "object", category: "actions", zh: "全屏", tags: ["expand","fullscreen","enlarge","放大"], Icon: icons.MaximizeIcon },
  { name: "megaphone", kind: "object", category: "communication", zh: "公告", tags: ["announce","broadcast","marketing","广播"], Icon: icons.MegaphoneIcon },
  { name: "menu", kind: "symbol", category: "navigation", zh: "菜单", tags: ["hamburger","navigation","导航"], Icon: icons.MenuIcon },
  { name: "mic", kind: "object", category: "communication", zh: "麦克风", tags: ["voice","record","audio","语音"], Icon: icons.MicIcon },
  { name: "minus", kind: "symbol", category: "actions", zh: "减少", tags: ["remove","decrease","subtract","最小化"], Icon: icons.MinusIcon },
  { name: "monitor", kind: "object", category: "system", zh: "跟随系统", tags: ["system","display","screen","desktop","显示器"], Icon: icons.MonitorIcon },
  { name: "moon", kind: "object", category: "system", zh: "深色", tags: ["dark","night","theme","暗色"], Icon: icons.MoonIcon },
  { name: "more", kind: "symbol", category: "navigation", zh: "更多", tags: ["ellipsis","overflow","actions","更多操作"], Icon: icons.MoreIcon },
  { name: "pencil", kind: "object", category: "actions", zh: "编辑", tags: ["edit","write","rename","修改"], Icon: icons.PencilIcon },
  { name: "plus", kind: "symbol", category: "actions", zh: "添加", tags: ["add","new","increase","新建"], Icon: icons.PlusIcon },
  { name: "rotate-ccw", kind: "symbol", category: "actions", zh: "重置", tags: ["undo","reset","replay","撤销"], Icon: icons.RotateCcwIcon },
  { name: "scan", kind: "object", category: "actions", zh: "扫描", tags: ["capture","region","screenshot","识别"], Icon: icons.ScanIcon },
  { name: "search", kind: "object", category: "actions", zh: "搜索", tags: ["find","magnifier","lookup","查找"], Icon: icons.SearchIcon },
  { name: "settings", kind: "object", category: "actions", zh: "设置", tags: ["preferences","gear","options","偏好"], Icon: icons.SettingsIcon },
  { name: "share", kind: "object", category: "actions", zh: "分享", tags: ["send","export","转发"], Icon: icons.ShareIcon },
  { name: "square", kind: "symbol", category: "actions", zh: "最大化", tags: ["maximize","window","stop","方块"], Icon: icons.SquareIcon },
  { name: "sun", kind: "object", category: "system", zh: "浅色", tags: ["light","day","theme","亮色"], Icon: icons.SunIcon },
  { name: "text", kind: "symbol", category: "text", zh: "文本", tags: ["paragraph","body","content","正文"], Icon: icons.TextIcon },
  { name: "trash", kind: "object", category: "actions", zh: "删除", tags: ["delete","remove","bin","垃圾桶"], Icon: icons.TrashIcon },
  { name: "underline", kind: "symbol", category: "text", zh: "下划线", tags: ["text","format","格式"], Icon: icons.UnderlineIcon },
  { name: "upload", kind: "object", category: "actions", zh: "上传", tags: ["import","send","导入"], Icon: icons.UploadIcon },
  { name: "users", kind: "object", category: "communication", zh: "成员", tags: ["team","people","group","members","团队"], Icon: icons.UsersIcon },
  { name: "warning", kind: "object", category: "status", zh: "警告", tags: ["alert","caution","error","status","注意"], Icon: icons.WarningIcon },
  { name: "workflow", kind: "object", category: "system", zh: "流程", tags: ["automation","pipeline","steps","自动化"], Icon: icons.WorkflowIcon },
  { name: "wrap-text", kind: "symbol", category: "text", zh: "自动换行", tags: ["wrap","line break","换行"], Icon: icons.WrapTextIcon },
  { name: "x", kind: "symbol", category: "actions", zh: "关闭", tags: ["close","dismiss","cancel","remove","取消"], Icon: icons.XIcon },
];
