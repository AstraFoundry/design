---
name: sunbeam-icons
description: Sunbeam's icons, the two-tone solid set of the AstraFoundry design system. Use when an interface built with Sunbeam needs an icon, when choosing between icons, or when drawing a new one (any request to "add an icon", "draw a ___ icon", or an icon @astrafoundry/design/icons does not have yet). Covers using the icons in React, MyGo and static SVG, the style's rules, the part grammar that icon sources are written in, and the draw, check and fix loop with the contact sheet.
---

# Sunbeam icons

Sunbeam's icons are **two-tone solid**: filled shapes in the current text color, a **low tone** (36% of it) for the back, the container or the field, and the **high tone** (all of it) for the subject, the thing you act on. Where a part lies over another, a thin band of background is cut around it, so the parts read apart at 16px without outlines. Symbols (check, chevrons, arrows, plus) are single lines in the high tone.

The set is one source of truth: each icon is a short file of parts in `packages/web/icons/src`, compiled into two plain outlines that draw the same in React, MyGo and static SVG.

## 1. Using an icon

- **React.** `import { FolderIcon, SearchIcon } from "@astrafoundry/design/icons"`. Each takes the SVG props plus `size` (24 by default) and `title` (an accessible name; without one the icon is `aria-hidden`). Inside `Button`, `IconButton` and menus the component's CSS sets the size.
- **MyGo.** `ui.Icon(c, sunbeam.IconFolder).Size(18, 18)`: the same outlines, drawn in the text color.
- **Static SVG.** `@astrafoundry/design/icons/svg/<name>.svg`, `fill="currentColor"`. `@astrafoundry/design/icons/manifest.json` lists every icon with its Chinese name, tags and export names; `@astrafoundry/design/icons/catalog` exports the same list with the components, for pickers and galleries.
- **Sizes.** 14 only for symbols in compact controls (steppers, a toast's close); 16 in dense rows, menus and inputs; 18 in medium buttons; 20 in large buttons and navigation; 24 and up only as illustration. Never between steps.
- **Color.** The icon takes the text color: `foreground` for content, `muted-foreground` for chrome. A status icon (`info`, `warning`, `circle-check`, `circle-x`) may take its status color. Never yellow: yellow is for the one primary action, and an icon is not that action.
- **State.** The icon never changes to show state: no filled or outlined variants. The row, segment or button around it shows the state (a raised face, an ink fill), and the icon follows its text color, on an ink fill turning to the background color with it.
- **One set.** Use these icons only. Do not mix in Lucide, Heroicons, emoji or another set, and do not restyle them (no stroke width, no second color, no gradients, no shadows). If the icon you need is missing, draw it (section 3).

## 2. The style

<!-- icons:spec:start -->

| Rule            | Value                                                          |
| --------------- | -------------------------------------------------------------- |
| Grid            | 24 × 24 viewBox                                                |
| Inset           | nothing past 1 from the edge (live area 1–23)                  |
| Body growth     | 0.75 on every side (a body's path is a line icon's centerline) |
| Gap             | 0.85 of background cut around each later part                  |
| Low tone        | 0.36 opacity of currentColor; the high tone is opaque          |
| Strokes         | 2 or 2.5 wide, round caps and joins                            |
| Marks           | 1.5 or 2 wide, knocked out                                     |
| Smallest detail | 1.4 across                                                     |
| Object extent   | at least 14 in the larger dimension                            |
| Parts           | at most 6                                                      |
| Sizes           | 16, 18, 20, 24 px                                              |

<!-- icons:spec:end -->

1. **Low is the ground, high is the subject.** The folder's back is low and its front high; the lock's body is low and its shackle high; a disc is low under the raised check, clock hands or i. Exactly one idea is high. An object never has only the low tone (it reads as disabled); a single solid object (bell) may be all high.
2. **Parts read apart by gaps, not outlines.** A later part cuts a band of background into what it covers. Small details that sit inside a part (a keyhole, today's square, lines of text) join it instead: `join: true`.
3. **Knock out, do not draw on.** A detail on a body is a `mark` (cut through to the background) or a raised part in the other tone, never a third color.
4. **Round, never sharp.** Round caps and joins; corners of bodies rounded with `rect(..., r)` or `rounded(...)`. A body at the full size of the grid is `rect(3, 3, 18, 18, 2.5)`, which grows to the 2.25 square keyline.
5. **Metaphors stay literal and few.** An object, maybe with one thing happening to it (an arrow into a tray, a plus on a folder). No scenes, no people doing things, no letters except where the letter is the meaning (`languages`, `bold`).
6. **Mass is even.** Discs reach a radius of 9 (`circle(12, 12, 8.25)`), squares 19.5, so a circle and a square look the same size. Center the mass on 12, 12.

## 3. Drawing a new icon

Work in `packages/web`. Repeat steps 4 to 6 until the sheet shows no findings and the icon reads at 16px.

1. **Brief.** Write one line: the object and what it means here ("a padlock: this space is private"). Name the file in kebab-case after the object, not the action it triggers where those differ (`trash`, not `delete`).
2. **Look first.** Search `icons/manifest.json` (names, `zh`, `tags`). Reuse an icon whose object fits; do not draw a near-duplicate.
3. **Nearest example.** Open the closest source and copy its structure:
   - back and front: `folder`, `copy`, `languages`, `users`
   - container and subject: `lock`, `camera`, `home`, `monitor`, `trash`
   - field and sign: `info`, `warning`, `circle-check`, `clock`, `globe`
   - arrow and tray: `download`, `upload`, `share`, `external-link`
   - one mass: `bell`, `settings`, `pencil`
   - symbol, lines only: `check`, `chevron-down`, `arrow-right`, `menu`
4. **Write the parts** in `icons/src/<name>.mjs` (section 4), with `kind`, `category`, `zh` and `tags`. Draw paths as if for a 2-wide line icon: a body's path is the centerline of its edge.
5. **Check.** `pnpm icons:sheet <name>[,<other>]` writes a PNG and its findings (paths printed at the end; `--out file.png`, `--scale 2`). Open both. The sheet shows the icon at 120px on its keylines (red: the inset; blue: the square and circle keyshapes), then at 24/20/18/16 in light and dark, then at 16 on an ink surface (an ink fill, a tooltip). Put the neighbors it will sit beside in the same sheet.
6. **Fix** every finding (section 5), then look again: does it read as the object at 16? Is the subject the high tone? Is it the same weight as its neighbors?
7. **Build.** `pnpm icons:build` writes the SVG, React, MyGo and manifest outputs and the table below. Commit the source with them; `pnpm test` fails when they drift or when an icon has an error.

## 4. Parts

An icon is a list of parts drawn in order, each over the ones before it. Shapes come from `icons/lib/geometry.mjs`: `rect(x, y, w, h, r)`, `circle(cx, cy, r)`, `arc`, `line(...points)`, `rounded(points, radius, closed)`, `polygon`, `gear`, `crescent`, `turn(points, cx, cy, deg)`, `polar`. Plain SVG path data works too.

| Part                             | Draws                                                                          |
| -------------------------------- | ------------------------------------------------------------------------------ |
| `{ body: d, tone }`              | a closed shape, filled, grown by 0.75 on every side                            |
| `{ stroke: d, tone, width }`     | a line, round caps and joins; `width` 2 (default) or 2.5; closed subpaths ring |
| `{ hole: d }`                    | a closed shape cut out of everything before it                                 |
| `{ mark: d, width }`             | a line cut out of everything before it; `width` 1.5 (default) or 2             |
| `join: true` on a body or stroke | no gap: the part sits directly on what it covers                               |

`tone` is `"lo"` or `"hi"` (the default). A symbol has `kind: "symbol"` and only high strokes; everything else is `kind: "object"`. `category` files the icon in the docs' icon browser: one of `navigation`, `actions`, `files`, `text`, `communication`, `status`, `system` (`CATEGORIES` in `icons/spec.mjs`; add one there only when none fits).

```js
// icons/src/lock.mjs
// A padlock: a raised shackle over a low body with a keyhole.
import { rect } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "status",
  zh: "锁定",
  tags: ["secure", "private", "password", "安全"],
  parts: [
    { stroke: "M8 11.5V8a4 4 0 0 1 8 0v3.5" },
    { body: rect(4.5, 11, 15, 9.25, 2.5), tone: "lo" },
    { body: rect(11.1, 14, 1.8, 3.25, 0.9), join: true },
  ],
};
```

## 5. Findings and fixes

| Finding  | Means                                                         | Fix                                                                                                                                                                 |
| -------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `bounds` | a part reaches past the inset                                 | move or shrink it; a body grows by 0.75 and a stroke by half its width                                                                                              |
| `detail` | a sliver thinner than 1.4 runs along an edge                  | the gap of a front part runs close to the edge of the back: make the front a little wider than the back, round the back's corner less, or move the gap off the edge |
| `speck`  | an island too small to see                                    | drop it, enlarge it, or join it to its neighbor                                                                                                                     |
| `extent` | an object smaller than 14                                     | grow it to the keyshapes                                                                                                                                            |
| `center` | the mass sits off 12, 12                                      | move every part by the same amount                                                                                                                                  |
| `tone`   | an object with only the low tone, or a symbol with a low part | raise the subject; a symbol is all high                                                                                                                             |
| `parts`  | more than 6 parts                                             | merge parts or drop a detail: it will not read at 16px                                                                                                              |
| `width`  | a stroke or mark width outside the scale                      | 2 or 2.5 for strokes, 1.5 or 2 for marks                                                                                                                            |

No linter sees meaning. Look at the sheet every time: a lens that reads as a paddle, a sun that reads as a face, a gap ring around a dot are faults however clean the findings.

## 6. The icons

<!-- icons:list:start -->

| Icon               | 中文       | Kind   | Category      | React                | MyGo                 |
| ------------------ | ---------- | ------ | ------------- | -------------------- | -------------------- |
| `align-center`     | 居中       | symbol | text          | `AlignCenterIcon`    | `IconAlignCenter`    |
| `align-left`       | 左对齐     | symbol | text          | `AlignLeftIcon`      | `IconAlignLeft`      |
| `align-right`      | 右对齐     | symbol | text          | `AlignRightIcon`     | `IconAlignRight`     |
| `arrow-down`       | 下移       | symbol | navigation    | `ArrowDownIcon`      | `IconArrowDown`      |
| `arrow-left`       | 返回       | symbol | navigation    | `ArrowLeftIcon`      | `IconArrowLeft`      |
| `arrow-right`      | 前进       | symbol | navigation    | `ArrowRightIcon`     | `IconArrowRight`     |
| `arrow-up`         | 上移       | symbol | navigation    | `ArrowUpIcon`        | `IconArrowUp`        |
| `bell`             | 通知       | object | communication | `BellIcon`           | `IconBell`           |
| `bold`             | 粗体       | symbol | text          | `BoldIcon`           | `IconBold`           |
| `book`             | 文档       | object | files         | `BookIcon`           | `IconBook`           |
| `bot`              | 智能体     | object | communication | `BotIcon`            | `IconBot`            |
| `calendar`         | 日历       | object | files         | `CalendarIcon`       | `IconCalendar`       |
| `camera`           | 拍摄       | object | files         | `CameraIcon`         | `IconCamera`         |
| `chat`             | 对话       | object | communication | `ChatIcon`           | `IconChat`           |
| `check`            | 勾选       | symbol | actions       | `CheckIcon`          | `IconCheck`          |
| `chevron-down`     | 向下       | symbol | navigation    | `ChevronDownIcon`    | `IconChevronDown`    |
| `chevron-left`     | 向左       | symbol | navigation    | `ChevronLeftIcon`    | `IconChevronLeft`    |
| `chevron-right`    | 向右       | symbol | navigation    | `ChevronRightIcon`   | `IconChevronRight`   |
| `chevron-up`       | 向上       | symbol | navigation    | `ChevronUpIcon`      | `IconChevronUp`      |
| `chevrons-up-down` | 选择       | symbol | navigation    | `ChevronsUpDownIcon` | `IconChevronsUpDown` |
| `circle-check`     | 成功       | object | status        | `CircleCheckIcon`    | `IconCircleCheck`    |
| `circle-x`         | 失败       | object | status        | `CircleXIcon`        | `IconCircleX`        |
| `clock`            | 时间       | object | status        | `ClockIcon`          | `IconClock`          |
| `code`             | 代码       | symbol | text          | `CodeIcon`           | `IconCode`           |
| `contrast`         | 对比度     | object | system        | `ContrastIcon`       | `IconContrast`       |
| `copy`             | 复制       | object | actions       | `CopyIcon`           | `IconCopy`           |
| `download`         | 下载       | object | actions       | `DownloadIcon`       | `IconDownload`       |
| `external-link`    | 外部链接   | object | navigation    | `ExternalLinkIcon`   | `IconExternalLink`   |
| `file`             | 文件       | object | files         | `FileIcon`           | `IconFile`           |
| `folder-plus`      | 新建文件夹 | object | files         | `FolderPlusIcon`     | `IconFolderPlus`     |
| `folder`           | 文件夹     | object | files         | `FolderIcon`         | `IconFolder`         |
| `globe`            | 网站       | object | communication | `GlobeIcon`          | `IconGlobe`          |
| `hash`             | 标题       | symbol | text          | `HashIcon`           | `IconHash`           |
| `home`             | 首页       | object | system        | `HomeIcon`           | `IconHome`           |
| `image`            | 图片       | object | files         | `ImageIcon`          | `IconImage`          |
| `inbox`            | 收件箱     | object | files         | `InboxIcon`          | `IconInbox`          |
| `info`             | 信息       | object | status        | `InfoIcon`           | `IconInfo`           |
| `italic`           | 斜体       | symbol | text          | `ItalicIcon`         | `IconItalic`         |
| `languages`        | 语言       | object | communication | `LanguagesIcon`      | `IconLanguages`      |
| `layers`           | 图层       | object | files         | `LayersIcon`         | `IconLayers`         |
| `link`             | 链接       | symbol | actions       | `LinkIcon`           | `IconLink`           |
| `list`             | 列表       | symbol | text          | `ListIcon`           | `IconList`           |
| `lock`             | 锁定       | object | status        | `LockIcon`           | `IconLock`           |
| `maximize`         | 全屏       | object | actions       | `MaximizeIcon`       | `IconMaximize`       |
| `megaphone`        | 公告       | object | communication | `MegaphoneIcon`      | `IconMegaphone`      |
| `menu`             | 菜单       | symbol | navigation    | `MenuIcon`           | `IconMenu`           |
| `mic`              | 麦克风     | object | communication | `MicIcon`            | `IconMic`            |
| `minus`            | 减少       | symbol | actions       | `MinusIcon`          | `IconMinus`          |
| `monitor`          | 跟随系统   | object | system        | `MonitorIcon`        | `IconMonitor`        |
| `moon`             | 深色       | object | system        | `MoonIcon`           | `IconMoon`           |
| `more`             | 更多       | symbol | navigation    | `MoreIcon`           | `IconMore`           |
| `pencil`           | 编辑       | object | actions       | `PencilIcon`         | `IconPencil`         |
| `plus`             | 添加       | symbol | actions       | `PlusIcon`           | `IconPlus`           |
| `rotate-ccw`       | 重置       | symbol | actions       | `RotateCcwIcon`      | `IconRotateCcw`      |
| `scan`             | 扫描       | object | actions       | `ScanIcon`           | `IconScan`           |
| `search`           | 搜索       | object | actions       | `SearchIcon`         | `IconSearch`         |
| `settings`         | 设置       | object | actions       | `SettingsIcon`       | `IconSettings`       |
| `share`            | 分享       | object | actions       | `ShareIcon`          | `IconShare`          |
| `square`           | 最大化     | symbol | actions       | `SquareIcon`         | `IconSquare`         |
| `sun`              | 浅色       | object | system        | `SunIcon`            | `IconSun`            |
| `text`             | 文本       | symbol | text          | `TextIcon`           | `IconText`           |
| `trash`            | 删除       | object | actions       | `TrashIcon`          | `IconTrash`          |
| `underline`        | 下划线     | symbol | text          | `UnderlineIcon`      | `IconUnderline`      |
| `upload`           | 上传       | object | actions       | `UploadIcon`         | `IconUpload`         |
| `users`            | 成员       | object | communication | `UsersIcon`          | `IconUsers`          |
| `warning`          | 警告       | object | status        | `WarningIcon`        | `IconWarning`        |
| `workflow`         | 流程       | object | system        | `WorkflowIcon`       | `IconWorkflow`       |
| `wrap-text`        | 自动换行   | symbol | text          | `WrapTextIcon`       | `IconWrapText`       |
| `x`                | 关闭       | symbol | actions       | `XIcon`              | `IconX`              |

<!-- icons:list:end -->
