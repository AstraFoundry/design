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
  /** Its Chinese name. */
  zh: string;
  /** Words to search it by. */
  tags: readonly string[];
  Icon: ComponentType<IconProps>;
}

export const iconCatalog: readonly CatalogIcon[] = [
  { name: "align-center", kind: "symbol", zh: "居中", tags: ["text","align","center","对齐"], Icon: icons.AlignCenterIcon },
  { name: "align-left", kind: "symbol", zh: "左对齐", tags: ["text","align","对齐"], Icon: icons.AlignLeftIcon },
  { name: "align-right", kind: "symbol", zh: "右对齐", tags: ["text","align","对齐"], Icon: icons.AlignRightIcon },
  { name: "arrow-down", kind: "symbol", zh: "下移", tags: ["down","lower","下降"], Icon: icons.ArrowDownIcon },
  { name: "arrow-left", kind: "symbol", zh: "返回", tags: ["back","previous","后退"], Icon: icons.ArrowLeftIcon },
  { name: "arrow-right", kind: "symbol", zh: "前进", tags: ["next","forward","continue","继续"], Icon: icons.ArrowRightIcon },
  { name: "arrow-up", kind: "symbol", zh: "上移", tags: ["send","submit","up","发送"], Icon: icons.ArrowUpIcon },
  { name: "bell", kind: "object", zh: "通知", tags: ["notification","alert","bell","提醒"], Icon: icons.BellIcon },
  { name: "bold", kind: "symbol", zh: "粗体", tags: ["text","format","strong","格式"], Icon: icons.BoldIcon },
  { name: "book", kind: "object", zh: "文档", tags: ["docs","guide","read","manual","阅读"], Icon: icons.BookIcon },
  { name: "bot", kind: "object", zh: "智能体", tags: ["agent","ai","assistant","robot","机器人"], Icon: icons.BotIcon },
  { name: "calendar", kind: "object", zh: "日历", tags: ["date","schedule","日期"], Icon: icons.CalendarIcon },
  { name: "camera", kind: "object", zh: "拍摄", tags: ["photo","capture","picture","相机"], Icon: icons.CameraIcon },
  { name: "chat", kind: "object", zh: "对话", tags: ["message","comment","conversation","消息"], Icon: icons.ChatIcon },
  { name: "check", kind: "symbol", zh: "勾选", tags: ["done","selected","confirm","完成"], Icon: icons.CheckIcon },
  { name: "chevron-down", kind: "symbol", zh: "向下", tags: ["expand","open","dropdown","展开"], Icon: icons.ChevronDownIcon },
  { name: "chevron-left", kind: "symbol", zh: "向左", tags: ["back","previous","上一个"], Icon: icons.ChevronLeftIcon },
  { name: "chevron-right", kind: "symbol", zh: "向右", tags: ["forward","next","submenu","下一个"], Icon: icons.ChevronRightIcon },
  { name: "chevron-up", kind: "symbol", zh: "向上", tags: ["collapse","close","收起"], Icon: icons.ChevronUpIcon },
  { name: "chevrons-up-down", kind: "symbol", zh: "选择", tags: ["select","sort","toggle","下拉"], Icon: icons.ChevronsUpDownIcon },
  { name: "circle-check", kind: "object", zh: "成功", tags: ["done","complete","ok","status","通过"], Icon: icons.CircleCheckIcon },
  { name: "circle-x", kind: "object", zh: "失败", tags: ["error","failed","clear","status","错误"], Icon: icons.CircleXIcon },
  { name: "clock", kind: "object", zh: "时间", tags: ["time","history","recent","时钟"], Icon: icons.ClockIcon },
  { name: "code", kind: "symbol", zh: "代码", tags: ["source","developer","markup","开发"], Icon: icons.CodeIcon },
  { name: "contrast", kind: "object", zh: "对比度", tags: ["theme","appearance","light and dark","主题"], Icon: icons.ContrastIcon },
  { name: "copy", kind: "object", zh: "复制", tags: ["duplicate","clipboard","拷贝"], Icon: icons.CopyIcon },
  { name: "download", kind: "object", zh: "下载", tags: ["save","export","保存"], Icon: icons.DownloadIcon },
  { name: "external-link", kind: "object", zh: "外部链接", tags: ["open","new tab","outside","新窗口"], Icon: icons.ExternalLinkIcon },
  { name: "file", kind: "object", zh: "文件", tags: ["document","page","text","文档"], Icon: icons.FileIcon },
  { name: "folder-plus", kind: "object", zh: "新建文件夹", tags: ["new folder","add","create","新建"], Icon: icons.FolderPlusIcon },
  { name: "folder", kind: "object", zh: "文件夹", tags: ["directory","files","目录"], Icon: icons.FolderIcon },
  { name: "globe", kind: "object", zh: "网站", tags: ["web","world","internet","language","地球"], Icon: icons.GlobeIcon },
  { name: "hash", kind: "symbol", zh: "标题", tags: ["heading","anchor","number","井号"], Icon: icons.HashIcon },
  { name: "home", kind: "object", zh: "首页", tags: ["house","start","dashboard","主页"], Icon: icons.HomeIcon },
  { name: "image", kind: "object", zh: "图片", tags: ["picture","photo","media","照片"], Icon: icons.ImageIcon },
  { name: "inbox", kind: "object", zh: "收件箱", tags: ["mail","messages","tray","邮件"], Icon: icons.InboxIcon },
  { name: "info", kind: "object", zh: "信息", tags: ["about","help","status","说明"], Icon: icons.InfoIcon },
  { name: "italic", kind: "symbol", zh: "斜体", tags: ["text","format","emphasis","格式"], Icon: icons.ItalicIcon },
  { name: "languages", kind: "object", zh: "语言", tags: ["translate","locale","i18n","翻译"], Icon: icons.LanguagesIcon },
  { name: "layers", kind: "object", zh: "图层", tags: ["stack","levels","material","层级"], Icon: icons.LayersIcon },
  { name: "link", kind: "symbol", zh: "链接", tags: ["url","chain","hyperlink","网址"], Icon: icons.LinkIcon },
  { name: "list", kind: "symbol", zh: "列表", tags: ["bullets","items","条目"], Icon: icons.ListIcon },
  { name: "lock", kind: "object", zh: "锁定", tags: ["secure","private","password","安全"], Icon: icons.LockIcon },
  { name: "maximize", kind: "object", zh: "全屏", tags: ["expand","fullscreen","enlarge","放大"], Icon: icons.MaximizeIcon },
  { name: "megaphone", kind: "object", zh: "公告", tags: ["announce","broadcast","marketing","广播"], Icon: icons.MegaphoneIcon },
  { name: "menu", kind: "symbol", zh: "菜单", tags: ["hamburger","navigation","导航"], Icon: icons.MenuIcon },
  { name: "mic", kind: "object", zh: "麦克风", tags: ["voice","record","audio","语音"], Icon: icons.MicIcon },
  { name: "minus", kind: "symbol", zh: "减少", tags: ["remove","decrease","subtract","最小化"], Icon: icons.MinusIcon },
  { name: "monitor", kind: "object", zh: "跟随系统", tags: ["system","display","screen","desktop","显示器"], Icon: icons.MonitorIcon },
  { name: "moon", kind: "object", zh: "深色", tags: ["dark","night","theme","暗色"], Icon: icons.MoonIcon },
  { name: "more", kind: "symbol", zh: "更多", tags: ["ellipsis","overflow","actions","更多操作"], Icon: icons.MoreIcon },
  { name: "pencil", kind: "object", zh: "编辑", tags: ["edit","write","rename","修改"], Icon: icons.PencilIcon },
  { name: "plus", kind: "symbol", zh: "添加", tags: ["add","new","increase","新建"], Icon: icons.PlusIcon },
  { name: "rotate-ccw", kind: "symbol", zh: "重置", tags: ["undo","reset","replay","撤销"], Icon: icons.RotateCcwIcon },
  { name: "scan", kind: "object", zh: "扫描", tags: ["capture","region","screenshot","识别"], Icon: icons.ScanIcon },
  { name: "search", kind: "object", zh: "搜索", tags: ["find","magnifier","lookup","查找"], Icon: icons.SearchIcon },
  { name: "settings", kind: "object", zh: "设置", tags: ["preferences","gear","options","偏好"], Icon: icons.SettingsIcon },
  { name: "share", kind: "object", zh: "分享", tags: ["send","export","转发"], Icon: icons.ShareIcon },
  { name: "square", kind: "symbol", zh: "最大化", tags: ["maximize","window","stop","方块"], Icon: icons.SquareIcon },
  { name: "sun", kind: "object", zh: "浅色", tags: ["light","day","theme","亮色"], Icon: icons.SunIcon },
  { name: "text", kind: "symbol", zh: "文本", tags: ["paragraph","body","content","正文"], Icon: icons.TextIcon },
  { name: "trash", kind: "object", zh: "删除", tags: ["delete","remove","bin","垃圾桶"], Icon: icons.TrashIcon },
  { name: "underline", kind: "symbol", zh: "下划线", tags: ["text","format","格式"], Icon: icons.UnderlineIcon },
  { name: "upload", kind: "object", zh: "上传", tags: ["import","send","导入"], Icon: icons.UploadIcon },
  { name: "users", kind: "object", zh: "成员", tags: ["team","people","group","members","团队"], Icon: icons.UsersIcon },
  { name: "warning", kind: "object", zh: "警告", tags: ["alert","caution","error","status","注意"], Icon: icons.WarningIcon },
  { name: "workflow", kind: "object", zh: "流程", tags: ["automation","pipeline","steps","自动化"], Icon: icons.WorkflowIcon },
  { name: "wrap-text", kind: "symbol", zh: "自动换行", tags: ["wrap","line break","换行"], Icon: icons.WrapTextIcon },
  { name: "x", kind: "symbol", zh: "关闭", tags: ["close","dismiss","cancel","remove","取消"], Icon: icons.XIcon },
];
