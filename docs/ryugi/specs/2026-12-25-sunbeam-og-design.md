# Sunbeam OG 图像设计规范

## 意图

Sunbeam 文档站（`apps/docs`）现有 136 张 Open Graph 预览图（中英双语各 68 页：首页、文档索引、图标页、头像页、9 个基础页、55 个组件页）。对现网产物、生成脚本（`apps/docs/scripts/build-og.py`）与元数据层（`apps/docs/lib/seo.ts`）的审计暴露出六类结构性失真，让预览图与分享卡片在社交信息流里直接呈现为模板化「AI slop」：

1. **标本失真与克隆。** `component_specimen()` 仅用 5 套固定假界面套印全部 55 个组件：`dialog.jpg` 画的是命令面板（`sun` + `⌘K`），`date-picker.jpg` 画的是通用表单，`progress.jpg` 把一张 `AF / Sunbeam v0.3.0 / Healthy / 92%` 状态卡原封不动复制到 `Table`、`Avatar`、`Badge`、`Card`、`Skeleton`、`Empty` 等全部展示类组件；`home.jpg` 展示的是与 Sunbeam 无关的部署面板，全图无黄色主动作，与真实首页（`docs/images/hero-light.jpg`）完全脱节。
2. **构图单调、信息空置与冗余微标。** 136 张图里有 134 张套用同一份左右切分：左半区大面积空置，孤零零悬着一个标题，脚本里还残留解析却本就不该入图的 `desc`、`stats`、`pill`、`SITE_DOMAIN` 死字段。组件页副标题槽被 14px 的重复代码胶囊（`import { ... } from "@astrafoundry/design/ui"`）占满，在 300px 预览宽度下缩成一团灰噪；标本内部大量出现 11–14px 微字。
3. **直接违背 Sunbeam 自身的设计规则。** `shape.jpg` 用 `20px` 外圆角 + `34px` 内边距包裹 `42px` 内圆角，内角反而比外角更圆，正面破坏同心圆角公式（`r_inner = r_outer − p`）；`build-og.py` 硬编码了大量不在 `sunbeam.json` 里的颜色（`#6b655c`、`#efeae2`、`#ded8ce`、`#2d8a4e` 等）；`docs/index.jpg` 把 `#ffcc00` 黄色用成列表圆点；`home.jpg` 的暗色遮罩高达 `78%`（超出 `≤ 55%` 上限）；把 16:9 Living-ASCII 照片硬裁进 392×416 竖框，放大了 5×7 字符点阵噪点。
4. **字体加载脆弱与中英混排失衡。** `load_font_css()` 依赖抓取 `apps/docs/.next/static/media/*.p.woff2`，一旦 `.next` 未构建就静默回退到系统默认字体，且把单一字重文件粗暴标为 `100 900`。中文页缺失 `<html lang="zh">`，强行套用 `-0.032em` 负字距，违背 `packages/web/fonts/cjk.css` 的 `letter-spacing: 0` 规定；字号按字符个数而非视觉字宽分段；多张中文基础页泄漏未翻译英文（`Fraunces · Display`、`living-ascii · 16fps`、`4px grid`、`press 120ms`、`agents.jpg` 整卡英文）。
5. **OG Info（HTML / OpenGraph / Twitter 元数据）敷衍失真。** `apps/docs/lib/seo.ts` 把全站 100% 路由的 `og:image:alt` 填成 `og:title` 或 `"Sunbeam"` 占位词；子页在已发 `og:site_name: "Sunbeam"` 的前提下又给 `og:title` 硬拼 `· Sunbeam`，而首页只剩裸 `"Sunbeam"`；`/icons/` 把 `og:description` 拼成 `"5,964 icons · 26 categories · 16px grid, 1.25 stroke weight."` 计数遥测串；文档页把 frontmatter `description` 直接透传为社交摘要，出现 110–128 字符截断、自复述标题开头（`Switch` → `"A switch: …"`）、内部像素/弹簧参数泄漏以及中文页未翻译英文（`vendored`、`sheet`、`spring`、`focus`）。
6. **验收门禁缺位。** `apps/docs/scripts/check-og.mjs` 只检查文件存在与 `1200×630` JPEG 尺寸头，不验证字体嵌入、文件体积、空白或克隆渲染、图内禁令、中英文案一致性与 OG Info 质量。

OG 图不是缩小后的网页截图，也不是换字套模板的占位图。在 X、Slack、Discord、iMessage、LinkedIn、微信与飞书里，1200×630 的图片通常以 280–520px（约 0.25×–0.43×）显示，并且平台自带 `og:title`、`og:description`、`og:site_name` 和域名条。完整链接预览由**互补的两半**组成：**OG 图**负责「300px 宽度下仍清晰可辨的视觉证明 + 单个主标题锚词」（零计数、零标签胶囊、零说明段落），**OG Info**（`og:title` / `og:description` / `og:image:alt`）负责「克制的主题名 + 一句直白事实说明 + 真实的画面替代文本」。先定数字硬规则，再用程序验收，让每一页的预览图与元数据都诚实传达真实内容与 Sunbeam 语言。

## 目标、非目标、反目标

### 目标

- 建立一套通用与 Sunbeam 绑定的 OG 图像与 OG Info 硬规范：每条核心约束都是可测量、可验证的数字，与 `packages/web/skills/sunbeam-og/SKILL.md` 保持 100% 数值、规则与原型一致。
- 彻底清除 OG 图内的一切冗余元数据：**零计数统计、零标签胶囊/遥测条、零说明段落，纯文本眉标默认省略**。
- 为 `apps/docs` 的全部 136 条路由（`zh` + `en`）定义 5 种清晰原型（`A1`–`A5`），确保每类页面与每个组件页展示诚实、可区分的视觉标本。
- 建立可落地的 **OG Info（`og:title` / `og:description` / `og:image:alt`）反敷衍标准**，并给出 `apps/docs/lib/seo.ts` 与相邻路由的改造契约。
- 严格绑定 `packages/web/tokens/sunbeam.json`、`packages/web/tokens/material.css`、`packages/web/DESIGN.md` 与 `packages/web/fonts/cjk.css`，消除全部离谱色值、错位圆角、违规用黄与中英排版缺陷。
- 补齐确定性字体加载与自动化门禁（`check-og.mjs`），在 CI 与本地构建阶段阻断空白图、缺字体、克隆标本、图内禁令违例、未翻译文案与 OG Info 敷衍文案。

### 非目标

- 不改动 `sunbeam.json` 现有颜色、圆角、材质或动效 token 数值。
- 不更改静态 OG 图产物契约：路径保持 `apps/docs/public/og/<lang>/<key>.jpg`，尺寸保持 `1200×630`，格式保持 `image/jpeg`（`apps/docs/lib/seo.ts` 仅扩展 `ogTitle` / `ogDescription` / `ogImageAlt` 元数据能力，不改动图片路径映射）。
- 不引入运行时动态 OG 渲染服务（`apps/docs` 为静态导出站点，OG 图继续通过离线脚本构建并提交或随构建产出）。
- 不为社交媒体之外的广告横幅、应用商店截图或印刷物料定义规范。

### 反目标

出现以下任意一项即判定为不合格：

1. **克隆假标本：** 多个不同组件共用同一张假 UI（如 `Dialog` 展示命令面板、`DatePicker` 展示部署表单）。
2. **微字噪音：** 在 `1200×630` 画布上出现 `≤ 20px` 的任何文字（包括导入语句胶囊、按键微标、版本号、图例标注）。
3. **整页缩图：** 把整屏网页、后台仪表盘、数据表格或 7 行以上代码直接缩进卡片。
4. **图内冗余元数据与复读摘要：** 在 OG 图内出现**任何计数统计或版本号**（如 `"60+ components"`、`"400 icons"`、`"5,964 枚图标"`、`"9 foundations"`、`"136 pages"`、`v0.3.0`）、**任何标签胶囊/分类芯片/遥测条**（如 `Components` 胶囊、`import { ... }` 胶囊、`living-ascii · 16fps`）、**任何 `description` / 副标题说明段落**、完整 URL 或多行属性表；或在标题 + 标本已自明时仍强行塞入冗余眉标/面包屑去填补留白。
5. **元素超载与无留白：** 画面视觉单元超过上限（默认 `2–3` 个，含可选纯文本眉标最多 `4` 个），或安静留白区（calm-field）低于 `40%`。
6. **无边界纯白或纯黑满铺：** 全画布使用纯 `#FFFFFF` 或纯 `#000000` 底色而无色温偏移、照片质感或内嵌细线分离，导致在浅色或深色信息流里融边消失。
7. **AI SaaS 视觉陈词滥调：** 紫粉霓虹外发光、深色卡片配无意义装饰圆点、渐变文字、玻璃磨砂模糊（`backdrop-filter`）、在照片上贴扁平矢量涂鸦。
8. **违背 Sunbeam 规则：** `r_inner ≠ r_outer − p` 的错位嵌套圆角；把 `#ffcc00` 用作列表圆点、徽章、边框或装饰点；照片暗色遮罩超过 `55%`；在同一层混用平面与浮起材质；硬编码非 token 十六进制色值。
9. **双语与字体失真：** 中文页缺失 `<html lang="zh">`、对中文标题施加负字距、标本或角标残留未翻译英文、依赖 `.next/static/media` 抓取字体导致构建环境静默降级。
10. **OG Info 敷衍与陈词滥调：** `og:image:alt` 复制 `og:title` 或 `siteName`；子页 `og:title` 重复拼接 `· Sunbeam` 或首页仅输出裸 `"Sunbeam"`；`og:description` 炫耀计数、堆叠中点遥测、使用营销空话、自复述标题开头、暴露内部像素/弹簧实现琐事或在中文文案中夹带未翻译英文。

## Mobbin 调研结论与范式映射

本规范基于对 Mobbin 上 59 个线上真实界面的逐屏核查（31 个应用与网页分享卡片/信息流展开图 + 28 个营销与编辑视觉区块）。线上高完成度产品在 1.91:1 缩略图约束下的做法高度收敛，可归纳为信息流约束、5 种高完成度原型与明确反例。

### 信息流与裁剪现实

- **多比例裁剪（1.91:1 与 1:1 并存）：** [Mailchimp (web)](https://mobbin.com/screens/bbf72177-b310-4d93-9379-e833f48c1a50?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp) 并排展示了完整 1.91:1 横图与 1:1 方形缩略图。方形裁剪会直接切开偏右主体；由于平台已在图下方渲染标题、摘要与域名，图片内无需重复元数据。
- **小字崩塌与标题重复：** [Canva (web)](https://mobbin.com/screens/66343e74-6ddd-407b-bb15-75a51e069bca?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp) 的社交卡片在 ~300px 宽度下，大号展示标题与高对比底部轮廓一眼可读，但顶部 3 处极小元数据退化为不可辨识的灰线；同时图内标题与下方 `og:title` 完全重复。
- **平台叠加层遮挡：** [Contra (web)](https://mobbin.com/screens/c38a09a7-abc2-4114-94bd-cf14e397cee4?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp) 的真实 X 嵌入卡片显示，左侧极小眉标和右侧图块下微注全部糊成噪点，且平台自身控件（居中播放钮、右上角 `Watch on X` 胶囊与左下角域标）会直接遮挡四角与边缘内容。
- **截断与暗底融边：** [Base44 (web)](https://mobbin.com/screens/2e8706cc-05c8-494d-bac8-cdaacdd00fa0?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp) 与 [Klook (iOS)](https://mobbin.com/screens/73429d6d-6f4a-44dd-85a3-8116fa7e32b4?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp) 在图内硬塞副标题与多行属性，导致出现 `...` 截断；[Open (iOS)](https://mobbin.com/screens/912f8f03-080b-4fb2-8000-d88329111139?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp) 的黑底哑黑卡片在深色背景里几乎隐身，验证了深浅信息流都必须有清晰的边缘分离。

### 5 种高完成度原型与 Mobbin 实证

| 原型编号 | 原型名称 | 核心手法 | 已核查 Mobbin 实证 |
| --- | --- | --- | --- |
| `A1` | Photographic Backdrop + Raised Focus Surface（照片背景 + 实心焦点面） | 用自然安静区或压暗摄影承托大字与单一实心浮层，拒绝整张涂满重遮罩或磨砂玻璃。 | [Oryzo (marketing section)](https://mobbin.com/sites/sections/02dd8a32-d483-44a5-81a5-4f402689df5e?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp)（静区置字无需灰盒）；[Save.design (marketing section)](https://mobbin.com/sites/sections/91bc03ad-15c4-44df-b93c-710288796d65?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp)（照片 + 底部切出单窗口）；[Faire (marketing section)](https://mobbin.com/sites/sections/d5fef3c6-c9d2-4b42-9a62-110252ea5097?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp)（全出血摄影与纯色衬底）；[Stripe (web)](https://mobbin.com/screens/38461fa7-24cc-4b47-a208-c537ebd2971c?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp)（微纹理浅底托起纯白实心卡） |
| `A2` | Macro Component Specimen on Warm Canvas（暖画布微距组件标本） | 放弃缩小整屏，把单一真实组件或 3–6 行代码放大到 1.5×–2.5×，必要时有意裁出画布边缘。 | [Productboard (web)](https://mobbin.com/screens/482ffb84-1f81-48c3-a379-441750fd5837?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp)（180px 缩略图仅放大输入框一角）；[Figma (marketing section)](https://mobbin.com/sites/sections/51dc336d-3865-4850-b854-791726e1f29b?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp)（超大按钮原语 + 单动作卡）；[Framer (marketing section)](https://mobbin.com/sites/sections/146d9223-ecf5-4946-afd5-2880069bd075?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp)（单一放大 Styles 面板）；[Grammarly (marketing section)](https://mobbin.com/sites/sections/d6cbb462-28bd-4e04-8338-e8d7785c04c0?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp)（单组件 + 3 行代码）；[Vercel (marketing section)](https://mobbin.com/sites/sections/6e6109b1-9b59-4cae-8c51-d3cbcfa21b10?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp)（6 行 TypeScript + 60% 留白） |
| `A3` | Two-Tone Editorial Specimen（双色阶编辑标本） | 用同字号或近字号的主次色阶区分栏目与主题，取代彩色胶囊标签；配单一结构化标本块。 | [Frontify (marketing section)](https://mobbin.com/sites/sections/b404b671-cffd-4338-a417-8dda0e513d7a?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp)（暖石底双色阶衬线主副标题 + 裁边规格卡）；[Anchor (marketing section)](https://mobbin.com/sites/sections/c9310efe-b671-4cb9-8c59-0807ff33ab22?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp)（45/55 非对称文字与几何符号）；[Notion (marketing section)](https://mobbin.com/sites/sections/93f38c3d-1200-453f-b1b9-8e1a66aca40b?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp)（单色蓝图统一场 + 单一高亮焦距）；[Superhuman Docs (web)](https://mobbin.com/screens/83f0ac77-8d6d-4cc4-97a4-eeac3b18f857?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp)（浅暖底文档块） |
| `A4` | Visual Catalog Motif（视觉目录矩阵） | 用高对比单主体符号或克制的秩序网格表达图标、头像等资产库，留出 40–65% 平静底面。 | [Linear (marketing section)](https://mobbin.com/sites/sections/44c38fe6-0c18-4730-a93d-0baf7dbd4f50?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp)（单图腾、3 步图标序与微距导航胶囊）；[Wispr Flow (marketing section)](https://mobbin.com/sites/sections/f6d99b4e-8a5d-4bf4-a785-3903e16b7f0c?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp)（暖石底 + 55% 留白居中粗线符号）；[Bento (marketing section)](https://mobbin.com/sites/sections/b1d73576-a835-43c6-9a00-62bc934ec354?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp)（中心大留白标题 + 边缘探出的卡片阵列） |
| `A5` | Quiet Editorial Typographic Card（静谧编辑排版卡） | 无假插画、无修饰光晕，仅凭大字阶、纸石色底面与宽裕留白支撑文档索引、文章与更新日志。 | [Imprint (iOS)](https://mobbin.com/screens/c7541651-9300-4f8f-bc6a-85ef67dff873?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp)（严格 3 元素：角标 + 眉标 + 超大两行标题）；[Cofounder (marketing section)](https://mobbin.com/sites/sections/b0a84797-cf99-4217-9ed7-058fa519c2a6?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp)（纯排版纸卡 + 40% 底部留白）；[Cursor (marketing section)](https://mobbin.com/sites/sections/56c0a44a-16ef-4f35-ae19-dd3f87be370e?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp)（羊皮纸底色块卡 + 克制单强调色）；[ChatGPT (iOS)](https://mobbin.com/screens/f3d92c5f-53b8-4802-854b-46e13fbad5c5?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp)（3 层清晰字阶 + 充足内边距） |

### Mobbin 实证反例（明令禁止）

- **粗暴裁切的整屏应用截图：** [Retool (marketing section)](https://mobbin.com/sites/sections/5ec7c6a2-38e6-43ce-8e99-ef469e7d3417?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp) 把单词从中间截断，[Slite (web)](https://mobbin.com/screens/e518db78-578d-41d2-b47b-c47a8f4aa64f?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp) 缩小整屏应用后侧栏和列表全部化作灰尘。
- **暗底紫粉霓虹外发光：** [Shopify Editions (marketing section)](https://mobbin.com/sites/sections/1a1c2145-71da-40a3-9e78-56b515a907e8?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp) 把模糊紫红光晕包在极小深色仪表盘外围。
- **低对比细线等轴测图与伪播放控件：** [1Password (marketing section)](https://mobbin.com/sites/sections/84ae4767-03c2-40fd-a88b-d10071d797d8?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp) 的细线在缩略图下直接消失。
- **图库照片硬贴扁平矢量涂鸦：** [Oyster (marketing section)](https://mobbin.com/sites/sections/46011dfb-ea4c-4cc9-b263-cbafd95be604?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp) 破坏材质一致性。
- **多图拼贴墙与同图重复：** [Framer (marketing section)](https://mobbin.com/sites/sections/1f4266e0-35bd-4209-8563-b08762435530?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp) 里 8 格拼贴在缩略图下失序；[Photon (marketing section)](https://mobbin.com/sites/sections/ef9c6ae8-88e9-44e3-b923-5ae1c229e028?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp) 连续文章套用同一蓝色方块且 5 行标题顶撞左上角标。

## 通用 OG 硬约束（数字规则）

所有 1200×630 OG 图（不限于 Sunbeam，也适用于任何遵循本规范的站点）必须满足以下数字规则。

### 1. 画布、裁剪与危险区

| 项 | 硬规则 | 来由 |
| --- | --- | --- |
| 画布尺寸 | `1200×630`（比例 `1.91:1`），2× 渲染（`2400×1260`）后 Lanczos 降采样输出 | 匹配主流社交平台 `summary_large_image` 与 `og:image` 标准，保证抗锯齿锐度 |
| 缩略图可读基线 | 必须在 `300px` 宽度（`0.25×`）下验收 | X、Slack、iMessage、微信、飞书常见显示宽度的下界 |
| 1:1 居中裁剪韧性 | 核心视觉锚点或主标题须在居中 `630×630` 内保持语义完整，不被拦腰切半 | 兼容 Facebook 紧凑卡片、LinkedIn 移动端与微信方形转发 |
| 四周安全边距 | `≥ 64px`（画布四边统一基准内边距 `p ≥ 64px`） | 留出呼吸边界，躲避圆角裁剪与容器贴边 |
| 左下角平台危险区 | 底部 `70px` 高度内禁止放置关键文字或小徽标（尤其左下角） | X 会在左下角叠加域名/标题条 |
| 四角圆角裁剪区 | 四个顶角 `8–16px` 半径内不放关键边线或角标 | Slack、iMessage、X 对图片外框施加圆角裁切 |
| 右上角徽标危险区 | 右上角留空或仅放可被局部遮挡的背景延伸 | X 等平台会在右上角叠加状态标签（如 `Watch on X`） |

### 2. 元素预算与留白

| 项 | 硬规则 | 说明 |
| --- | --- | --- |
| 视觉单元上限 | 默认 `2–3` 个（含可选眉标上限 `≤ 4` 个） | 固定组合：1 个克制的品牌锚点 + 1 组短标题 + 1 个不可错认的焦点标本或摄影主体 |
| 安静留白比（calm-field） | `40–65%` | 画布至少 40% 为无文字、无杂乱线条的纯色面、浅点阵底面或自然摄影静区 |
| 标题行数 | `≤ 2–3` 行（英文 2–8 词，中文等视觉宽度） | 严禁折行至 4–5 行去顶撞角标或挤压标本 |
| 计数统计与版本号 | `0` 个 | 严禁任何数量统计与版本标（如 `"60+ components"`、`"400 icons"`、`"5,964 枚图标"`、`"9 foundations"`、`"136 pages"`、`v0.3.0`） |
| 标签胶囊 / 分类芯片 / 遥测条 | `0` 个 | 严禁任何 pill badge、category chip、`import { ... }` 胶囊或 `living-ascii · 16fps` 遥测条 |
| 摘要与副标题段落 | `0` 段 | 严禁在图内写入 `description`、副标题说明段落、完整 URL 或多行键值表（说明属于 `og:description`） |
| 纯文本眉标 / 面包屑 | **默认省略（`0` 条）**，最多 `1` 条 | 标题 + 视觉标本已自明时一律省略；仅在存在真实语义歧义或带日期的文章/更新日志时才允许 1 条纯文本，绝不为填白重复分类词 |

### 3. 排版字阶下限（基于 1200×630 画布）

| 层级 | 字号 | 字重与字距 | 行高 | 说明 |
| --- | --- | --- | --- | --- |
| 拉丁主标题（Display） | `64–96px` | `Fraunces` 仅 `400`；`letter-spacing: -0.02em` 至 `-0.03em` | `0.98–1.05` | 在 300px 宽度下约为 `16–24px`，禁止粗体与斜体 |
| 中文主标题（CJK Display） | `68–88px` | 必须设置 `<html lang="zh">`；`letter-spacing: 0` | `1.15–1.25` | 汉字笔画密集，0.25× 下需要更高起点字号与宽松行距，严禁负字距 |
| 可选眉标 / 次级标签（Kicker / Secondary） | `26–34px` | `IBM Plex Sans` 400/500 或对应中文字体 | `1.3–1.4` | **默认省略**；仅在标题与标本仍需消歧或标注发布日期时使用纯文本（非胶囊、非计数），300px 下约 `6.5–8.5px` |
| 全图绝对字号下限 | `≥ 22px`（**禁止 `≤ 20px`**） | 含标本内部文字、代码、标签、品牌署名 | — | `≤ 20px` 在 300px 缩略图下低于 5px，必然糊成灰噪 |

### 4. 深浅信息流边缘分离

- **禁止纯 `#FFFFFF` 或纯 `#000000` 全出血底色。** 浅色信息流（`#FFFFFF`）会吞掉纯白卡边缘，深色信息流（`#0F0F10`）会吞掉纯黑卡边缘。
- **双端分离方案：** 使用带色温偏移或质感的底面（暖浅底、暖点阵画布、深炭黑衬底或自然摄影），并在需要时叠一层 `1–2px` 内嵌细线框：浅色卡用 `rgba(20, 17, 15, 0.08)`（或 Sunbeam `--image-outline: rgb(0 0 0 / 0.1)`），深色卡用 `rgba(255, 255, 255, 0.12)`（或 Sunbeam 深色 `--image-outline: rgb(255 255 255 / 0.1)`）。
- **必须双背景验收：** 每张图在交付前必须缩小到 `300px` 宽，同时置于 `#FFFFFF` 与 `#0F0F10` 背景上检视轮廓边界。

### 5. 微距标本规则

- **放大倍率：** 展示 UI 组件或原语时，按 `1.5×–2.5×` 比例放大 **1 个真实组件或原语**（而非把一整页缩到 0.5×）。
- **代码标本上限：** 若标本为代码，只截取 `3–6` 行核心代码并放大到 `≥ 22px` 字号，留足内部空白。
- **有意裁边胜过硬塞全貌：** 让微距标本干净地延展并裁切在右侧或底边，视觉上表现为「有意特写」；绝不把完整浏览器窗体硬挤进狭窄竖框。
- **按页诚实：** 每条路由必须渲染该页真正对应的组件、原语或概念标本，严禁多页共用同一套泛化假 UI。

## Sunbeam 视觉绑定与 5 种原型（Archetypes）

### 1. Sunbeam Token 精确绑定

所有色值、圆角、材质与字体必须直接取自 `packages/web/tokens/sunbeam.json`、`packages/web/tokens/material.css`、`packages/web/DESIGN.md` 与 `packages/web/fonts/cjk.css`，禁止手写近似色：

| 类别 | Token 名 | 精确值 | OG 使用规则 |
| --- | --- | --- | --- |
| 暖浅底面 | `--background` (`ink-50`) | `#faf8f5` (`hsl(40 30% 97%)`) | 编辑卡与基础规范卡默认底色，天然与 `#FFFFFF` 信息流分离 |
| 暖点阵画布 | `--canvas` / `--canvas-dot` | `#f5f3ef` / `#cec8c0`（点径 `2px`） | 组件微距标本（`A2`）的舞台底面，禁止在 `#faf8f5` 上自造半透明黑点 |
| 暖墨色阶 | `--foreground` (`ink-900`) / `ink-700` / `--muted-foreground` (`ink-500`) / `--faint` (`ink-400`) / `--border` (`ink-200`) / `--secondary` (`ink-100`) | `#14110f` / `#38322e` / `#6c6660` / `#988f86` / `#dfdad3` / `#efece6` | 所有文字、分隔线与次级控件全部走此暖墨色阶 |
| 单一品牌黄 | `--primary` (`yellow-500`) / `--primary-foreground` | `#ffcc00` / `#14110f` | 全图**最多 1 处**，仅用于唯一主操作按钮或演示结果；无主操作/结果时为 **0 处**。禁止用于圆点、徽章、边框、装饰条或链接 |
| 静谧高亮 | `--accent` (`yellow-100`) / `--accent-foreground` (`yellow-700`) | `#fff3c2` / `#8a6700` | 仅极少用于温和选中提示，不可替代主操作黄 |
| 状态色 | `--success` / `--danger` / `--info` | `#1f9e5e` / `#e03f1f` / `#335ddb` | 仅用于状态圆点与图标，严禁作为正文或大面积底色 |
| 恒暗舞台（Substrate） | `--substrate` / `--substrate-surface` / `--substrate-raised` / `--substrate-line` / `--substrate-edge` | `#0a0907` / `#161410` / `#1f1c16` / `#2d2820` / `#3a342a` | 摄影卡与暗色演示舞台专用，不随明暗模式切换 |
| 摄影前景与焦点面 | `--substrate-focus` / `--substrate-focus-ink` / `--substrate-hi` / `--substrate-tint` / `--substrate-tint-muted` | `#ffffff` / `#14110f` / `#faf8f5` / `hsl(28 34% 78% / 0.46)` (`#dac6b475`) / `hsl(36 30% 94% / 0.72)` (`#f4f1ebb8`) | 照片上仅放 **1 个**纯白实心焦点面（配 `--shadow-5` 与 `rounded.focus` 22px），邻近件用 `--substrate-tint` 且禁止 `backdrop-filter` 磨砂 |
| 照片遮罩 | `--scrim` | `#14110f`（`hsl(22 14% 7%)`），透明度 **`≤ 55%`** 渐隐至透明 | 仅用于照片上文字背后的局部衬托；严禁超出 55% 或把亮照强行涂黑 |
| 平面材质（Flat） | `--flat-face` | `rgb(20 18 14 / 0.05)` | 页面与窗口外框的控件仅用平填，无边线、无渐变、无阴影 |
| 浮起材质（Raised） | `--panel-face-from/to` / `--panel-edge` / `--panel-highlight` / `--panel-shadow`；控件 `--raised-face-from/to` / `--raised-edge` / `--raised-highlight` / `--raised-shadow`；凹槽 `--well-face` / `--well-shadow` | 详见 `sunbeam.json` `material.light` | 浮层（面板、弹窗、菜单、对话框）及内部全部控件统一用浮起材质，严格遵守「一层一材质」，禁止在平面卡片里硬嵌浮起子卡 |
| 同心圆角与缩放 | `r_inner = r_outer − p`；圆角标尺 `xs 2`, `sm 4`, `md 6`, `lg 10`, `xl 14`, `2xl 18`, `chip 20`, `focus 22`, `3xl 24`, `tile 28`, `stage 40`, `full 9999` | 例：`tile(28px)` 外框 + `8px` 内边距 → `20px` 内面板；`stage(40px)` + `16px` → `24px` | 当 `p ≥ r_outer` 时内件保留自身标尺圆角，绝不允许内圆角大于外圆角 |
| 阴影与边线 | `--shadow-1` 至 `--shadow-5`（基于暖墨 `rgb(20 18 14 / α)`）；`--image-outline` (`rgb(0 0 0 / 0.1)` / 暗色 `rgb(255 255 255 / 0.1)`) | 见 `sunbeam.json` | 禁止纯黑阴影、彩色阴影、外发光与双层叠边框 |

### 2. Living-ASCII 照片背景规则

`packages/web/assets/backdrops-ascii/posters/` 内置 6 张 16:9 静态首帧海报：
- **偏暗底（适合放浅色文字 `--substrate-hi`）：** `night-pines-poster.jpg`、`pink-gladiolus-poster.jpg`、`rose-drift-poster.jpg`。
- **偏亮底（仅作远景或独立照片展示，不直接叠白字）：** `ocean-reed-poster.jpg`、`sunlit-canopy-poster.jpg`、`wildflower-meadow-poster.jpg`。

使用规则：
1. **保持横幅比例铺设：** 16:9 海报只用于 1.91:1 全画布或接近 16:9 的宽幅舞台，严禁裁进窄竖条（如 392×416），防止 5×7 ASCII 字符点阵放大成马赛克噪点。
2. **不滤镜、不调色、不加暗角：** 需要白字可读性时优先换偏暗海报，只在文字局部加 `≤ 55%` 的 `--scrim` 渐隐。
3. **遵循 `BackdropCard` 结构：** 统一内边距 `p ≥ 64px`；品牌字标置于左上角；焦点行位于垂直中段（1 个纯白 `--substrate-focus` 焦点面 + 可裁边的 `--substrate-tint` 邻件）；**默认省略左下角说明文字**，绝不在照片上塞入 `description` 段落、数量统计或伪遥测条（`living-ascii · 16fps · loop`），底部 `70px` 危险区保持净空。

### 3. 5 种原型（Archetypes）与 136 条路由映射

| 原型 | 适用路由（总计 136 = 68 × 2） | 版面骨架（1200×630） | Sunbeam 视觉绑定与标本要求 |
| --- | --- | --- | --- |
| **`A1` Photographic Backdrop + Raised Focus Surface** | 首页（`home`，2 张）；基础页 `photographs`（2 张） | 全画布偏暗 Living-ASCII 摄影（`rose-drift` 或 `pink-gladiolus`）+ 局部 `≤ 55%` `--scrim`；左上 `p=64px` 放 Sunbeam 标记；左侧或上侧放主标题（`68–96px`）；右/中景放 **1 个**真实 `--substrate-focus` 焦点面（含 1 个 `#ffcc00` 主动作钮）与 `--substrate-tint` 裁边邻件。**零说明段落、零计数、零遥测条。** | 首页展示 Sunbeam 真实产品语言（暖墨、实心焦点面、唯一黄色主动作），取代假 SaaS 部署面板；`photographs` 页严格按 `BackdropCard` 标准结构呈现，取消伪遥测条（`living-ascii · 16fps · loop`）与多余副标题。 |
| **`A2` Macro Component Specimen on Warm Canvas** | 全部 55 个组件页（`docs/components/*`，110 张） | 底面用 `--canvas`（`#f5f3ef`）配 `--canvas-dot`（`#cec8c0`，2px），内嵌 `1px` `--image-outline`；左区（约 42–46%）保留 `≥ 64px` 边距，默认仅放 **2 项**：左上克制 `Sunbeam` 锚点（`26px`）+ 主标题（`64–88px`），**默认省略 `组件` / `Components` 眉标**；右区（约 54–58%）按 `1.5×–2.5×` 微距放大**该组件专属真实原语**，允许干净裁出右缘或底缘。 | 彻底废除 5 组克隆假图、14px `import` 胶囊与任何计数/版本徽章。所有 55 个组件必须渲染对应真实外观（例如 `dialog` 画浮起对话框与主操作钮、`date-picker` 画真实月历网格与日期焦点、`progress` 画实心进度条与轨道、`kbd` 画 `material-kbd` 键帽、`switch` 画凹槽轨道与墨色开启态、`command` 才画命令面板）；浮层类组件严格用 `material-panel` 浮起材质，页内控件严格用平面材质；黄色仅出现在含明确主确认动作的标本中（如 `button`、`dialog`、`alert-dialog`），其余组件为 0 黄色。 |
| **`A3` Two-Tone Editorial Specimen** | 其余 8 个基础规范页（`docs/foundations/{language,color,typography,material,shape,motion,copy,agents}`，16 张） | 底面用 `--background`（`#faf8f5`）+ `1px` `--image-outline`；左区保留 `≥ 64px` 边距，放克制 `Sunbeam` 锚点与主标题（`68–88px`，`--foreground`）——标题与标本已自明时**默认省略 `基础规范` / `Foundations` 眉标**，仅在确有双段标题语义对照时采用双色阶纯文本排版（绝非胶囊、绝非计数）；右区放 1 块严格遵守该页规范的专属概念标本（所有标注字号 `≥ 22px`）。 | 逐页诚实映射：`language`（暖墨 + 单黄 + 实心焦点核心法则图）、`color`（暖墨 5 阶 + `#ffcc00` 单黄占比图，无套卡、无杂色圆点）、`typography`（中/英对应的大号标尺样张：中文页用中文样字，英文页用 `Fraunces` 样字）、`material`（左右并排真实的 Flat 无边平面与 Raised `--panel-face-from/to` 浮起面板）、`shape`（严格满足 `r_inner = r_outer − p` 的嵌套几何标注，如 `40 − 16 = 24`）、`motion`（四条缓动曲线的粗线图形 + `≥ 22px` 本地化时长数字）、`copy`（单条对照式微文案对比卡）、`agents`（3–5 行放大版 `SKILL.md` / CLI 命令标本，无伪终端与无意义黄点）。 |
| **`A4` Visual Catalog Motif** | 图标页（`icons`，2 张）；头像页（`avatars`，2 张） | 底面 `--background`（`#faf8f5`）或 `--canvas`（`#f5f3ef`）；左区仅放 `Sunbeam` 锚点 + 超大主标题（`图标` / `Icons`、`头像` / `Avatars`），**严禁放置任何图标/头像/分类计数**；右区放高辨识度秩序矩阵，四边留白占 `40–65%` 且同心圆角严格对齐。 | `icons` 从 `packages/icons/dist` 加载真实 Sunbeam SVG（3×3 或 4×3 疏朗网格，图标放大至 `48–56px` 保证 300px 下线条清晰，最多 1 枚当前焦点态）；`avatars` 使用 `packages/avatars/images/*.webp` 真实头像，采用等距大圆角瓦片，保持人脸位于裁切安全区，绝不压小成难以辨认的圆点墙。 |
| **`A5` Quiet Editorial Typographic Card** | 文档总览页（`docs/index`，2 张）及后续文章、更新日志页 | 纯净 `--background`（`#faf8f5`）底面 + `1px` `--image-outline`，留白占 `50–65%`；左上 `p=64px` 放 `Sunbeam` 标志，中段偏左放 1–2 行大号展示标题（`72–96px` Latin / `72–88px` CJK），**零计数统计、零分类胶囊、零说明段落**；`docs/index` 默认省略眉标与底栏元数据，仅带日期的文章或更新日志可在安全区内保留 1 条纯文本日期（`26–34px`）。 | 取消 `docs/index.jpg` 原有的黄绿蓝列表圆点与任何数量汇总；零假插画、零装饰光晕、零段落摘录，仅依靠 Fraunces / 宋体大字阶与暖浅底面建立编辑识别度。 |

### 4. 双语（`zh` / `en`）对等与排版规则

1. **零未翻译泄漏：** `zh` 路径下的 68 张 OG 图，其主标题、可选眉标、标本内部 UI 文案、状态词与代码注释必须全部使用自然中文。仅允许保留真实代码标识符、包名或字体专名（如 `Fraunces`、`@astrafoundry/design`、`Button`），禁止在中文页出现 `Body / UI`、`loop`、`press 120ms`、`4px grid`、`Project name` 等英文残留。
2. **明确语言标记与字距：** 渲染模板必须在根元素显式写入 `<html lang="zh">` 或 `<html lang="en">`，并直接引入 `packages/web/fonts/cjk.css` 规则：`zh` 标题强制 `letter-spacing: 0`、`line-height: 1.15–1.25`；`en` 的 `Fraunces` 标题使用 `letter-spacing: -0.02em` 至 `-0.03em`、`line-height: 0.98–1.05`。
3. **按视觉字宽（em-width）计算字号，禁止用 `len(title)` 一刀切：** 每个全角汉字视觉宽约等于 `1.85` 个平均拉丁小写字母。字号阶梯必须按加权视觉宽度计算（例如中文 `2–4` 字取 `88px`、`5–6` 字取 `76px`、`7–10` 字取 `68px`；英文 `≤ 8` 字符取 `92–96px`、`9–14` 字符取 `76–84px`、`15–22` 字符取 `64–72px`），同时保持全线不低于 `68px`（CJK）/ `64px`（Latin）下限。

## OG Info（`og:title` / `og:description` / `og:image:alt`）反敷衍规范

社交卡片的文字元数据与 OG 图像同等重要。对 `apps/docs/lib/seo.ts`、`app/page.tsx`、`app/[lang]/layout.tsx`、`icons/page.tsx`、`avatars/copy.ts`、`lib/link-previews.ts`、`app/[lang]/not-found.tsx` 与全部 130 篇 MDX frontmatter 的审计表明，现网 OG Info 存在五类硬伤：全站 100% 路由将 `og:image:alt` 填为 `og:title` 或 `"Sunbeam"` 占位词；子页在已有 `og:site_name: "Sunbeam"` 时重复拼接 `· Sunbeam`，首页却只有裸 `"Sunbeam"`；`/icons/` 把 `og:description` 拼成 `"5,964 icons · 26 categories · 16px grid, 1.25 stroke weight."` 计数遥测串；MDX `description` 直出社交摘要导致 110–128 字符截断、自复述标题开头（`Switch` → `"A switch: …"`）、内部像素/弹簧实现琐事与中文页英文夹杂（`vendored`、`sheet`、`spring`、`focus`）；以及多处跨文件命名漂移与 404 页回退首页元数据。

### 1. 图像与 OG Info 的互补分工

- **OG 图像 = 视觉证明 + 单一主标题锚词：** 零说明段落、零计数统计、零标签胶囊、默认省略眉标。
- **OG Info（`og:title` + `og:description` + `og:image:alt`）= 精准主题名 + 一句直白事实说明 + 画面视觉替代文本：** 交代该页做什么、定什么规则或产出什么结果；绝不复读图内锚词充数，也绝不把 `og:description` 倒灌回图片里。

### 2. 字符预算（EN / ZH 社交卡片安全区）

| 元数据字段 | 英文（EN）预算 | 中文（ZH）预算 | 目的 |
| --- | --- | --- | --- |
| `og:title` / `twitter:title` | `≤ 48` 字符（硬上限 `60`） | `≤ 24` 字符（硬上限 `30`） | 防止 X、Slack、微信、iMessage 单行/双行硬截断 |
| `og:description` / `twitter:description` | `55–110` 字符（最佳 `65–100`，硬上限 `120`） | `22–48` 字符（含拉丁专名硬上限 `55`，视觉宽 `≤ 42` CJK-em） | 同时避免移动端省略号截断与 10 字级过短残句 |
| `og:image:alt` / `twitter:image:alt` | `40–125` 字符 | `18–60` 字符 | 准确描述 1200×630 视觉构成，满足无障碍与抓取语义 |

### 3. 标题归属与品牌署名（`<title>` vs `og:title` vs `og:site_name`）

1. **`og:site_name` 唯一承载品牌名：** 全站统一为 `"Sunbeam"`。
2. **HTML `<title>` 保留品牌后缀：** 浏览器标签页与搜索引擎需要归属，子页维持 `%s · Sunbeam`，首页使用 `"Sunbeam — Design System"` / `"Sunbeam — 设计系统"`。
3. **子页 `og:title` / `twitter:title` 去掉 `· Sunbeam` 后缀：** 社交平台已并排展示 `og:site_name`（或域名）且 OG 图自带 `Sunbeam` 标志，子页严禁双倍叠写品牌（不再出现 `Sunbeam` + `Button · Sunbeam`）。
4. **首页与文档索引禁止空泛标题：** 首页 `og:title` 严禁只写裸 `"Sunbeam"`，固定为 `"Sunbeam — Design System"`（EN）/ `"Sunbeam — 设计系统"`（ZH）；文档总览（`docs/index`）禁用泛化的 `"Introduction"` / `"介绍"`，改用 `"Documentation"` / `"设计系统文档"`。
5. **组件规范名双语一致：** 组件页在 EN 与 ZH 的 `og:title` 中均保留规范组件标识（如 `Dialog`、`Button`、`DatePicker`、`Empty`），并在 `og:description` 开头立即给出清晰中文语义。

### 4. 文案反敷衍硬规则

1. **零计数炫耀与中点遥测：** `og:title` 与 `og:description` 同样严禁出现 `"5,964 icons"`、`"26 categories"`、`"60+ components"`、`"9 foundations"`、`v0.3.0` 等统计或中点拼凑的参数串。
2. **零营销空话（Buzzword 禁令）：** 禁用 `"modern"`、`"beautiful"`、`"seamless"`、`"next-gen"`、`"blazing-fast"`、`"effortless"`、`"all-in-one"`、`"elevate"`，以及 `"优雅"`、`"极致"`、`"一站式"`、`"全方位"`。
3. **零自复述开头：** 严禁在 `og:description` 开头重复 `og:title`（遵循 `foundations/copy` 原则：`Switch` 不写 `"A switch: …"`，`Progress` 不写 `"Progress of a task…"`，首页与文档索引不写 `"Sunbeam is…"` / `"Sunbeam 是…"`）。
4. **零内部实现琐事与中文英文夹杂：** 像素推演（`14px - 4px = 10px`）、弹簧缩放系数（`0.96`）、可选 npm 依赖（`react-day-picker`）留在正文，不塞进 `og:description`；中文元数据严禁出现 `vendored`、`sheet`、`spring`、`focus` 等未翻译英文与僵硬翻译腔（仅允许真实专名与技术标识：`Sunbeam`、`AstraFoundry`、`Base UI`、`React`、`Go`、`SVG`、`PNG`、`Fraunces`、`IBM Plex Sans`、`JetBrains Mono`）。
5. **一句现在时事实陈述：** 直接说明具体功能 + Sunbeam 专属约束或输出目标（如平面/浮起分层、单一黄色主操作、键盘/焦点行为、导出格式），拒绝信息量过低的 10 字残句（如 `"A 1px hairline."`）。

### 5. `og:image:alt` 视觉描述规范

- 用当前页面语言客观描述 1200×630 卡片的**真实视觉内容**（底面/材质 + 焦点标本/控件）。
- **硬禁令：** `alt === og:title`、`alt === siteName`，或样板前缀（`"Image of…"`、`"OG image for…"`、`"这是…的预览图"`）。

### 6. 典型路由改写对照（Before vs After）

| 路由 | 语种 | 改写前（`T` = `og:title` / `D` = `og:description` / `A` = `og:image:alt`） | 改写后（合规基线） |
| --- | --- | --- | --- |
| `home` | EN | **T:** `Sunbeam`<br>**D:** `UI components, icons, and tokens shared across Web and MyGo.`<br>**A:** `Sunbeam` | **T:** `Sunbeam — Design System`<br>**D:** `AstraFoundry's design system: React and Go UI components, stroke icons, and semantic tokens.`<br>**A:** `Sunbeam focus panel with flat and raised controls and a yellow primary button over a soft floral backdrop.` |
| `home` | ZH | **T:** `Sunbeam`<br>**D:** `Web 与 MyGo 共用的组件库、图标和设计令牌。`<br>**A:** `Sunbeam` | **T:** `Sunbeam — 设计系统`<br>**D:** `AstraFoundry 设计系统：面向 Web 与原生应用的组件、线性图标与语义 token。`<br>**A:** `柔化花卉背景上的 Sunbeam 焦点面板，展示平面与浮起控件及唯一黄色主按钮。` |
| `docs/index` | EN | **T:** `Introduction · Sunbeam`<br>**D:** `Sunbeam is AstraFoundry's design system: Base UI controls, two materials, and feedback within 100ms.`<br>**A:** `Introduction · Sunbeam` | **T:** `Documentation`<br>**D:** `Foundations, Base UI components, semantic tokens, and install guide for web and native apps.`<br>**A:** `Sunbeam documentation editorial card set in Fraunces display type on warm stone paper.` |
| `docs/index` | ZH | **T:** `介绍 · Sunbeam`<br>**D:** `Sunbeam 是 AstraFoundry 的设计系统：基于 Base UI，提供清晰的控件、两种材质和 100ms 内响应的动效。`<br>**A:** `介绍 · Sunbeam` | **T:** `设计系统文档`<br>**D:** `安装指南、基础规范与 Base UI 组件文档，涵盖色彩、材质、排版与动效规则。`<br>**A:** `暖石纸底上的 Sunbeam 文档封面卡片，采用衬线大字排版与宽裕留白。` |
| `icons` | EN | **T:** `Icons · Sunbeam`<br>**D:** `5,964 icons · 26 categories · 16px grid, 1.25 stroke weight.`<br>**A:** `Icons · Sunbeam` | **T:** `Icons`<br>**D:** `Monochrome stroke icons on a 16px grid with tree-shakeable React, Go, and SVG exports.`<br>**A:** `Macro grid of monochrome Sunbeam stroke icons set on warm stone canvas.` |
| `icons` | ZH | **T:** `图标 · Sunbeam`<br>**D:** `5,964 个图标 · 26 个分类 · 16px 网格，1.25 线宽。`<br>**A:** `图标 · Sunbeam` | **T:** `图标库`<br>**D:** `16px 网格单色线性图标，支持检索、动效预览，以及 React、Go 与 SVG 按需复制。`<br>**A:** `暖灰画布上的 Sunbeam 单色线性图标微距网格展示。` |
| `avatars` | ZH | **T:** `头像 · Sunbeam`<br>**D:** `种子确定、可复现的头像生成器。`<br>**A:** `头像 · Sunbeam` | **T:** `头像`<br>**D:** `输入种子即可稳定复现的头像工具，支持定制细节、复制配方与导出 PNG。`<br>**A:** `暖浅底面上整齐排布的圆角 Sunbeam 人物头像阵列。` |
| `foundations/material` | EN | **T:** `Material · Sunbeam`<br>**D:** `Flat and raised: a layer has one material, and its controls take it.`<br>**A:** `Material · Sunbeam` | **T:** `Material`<br>**D:** `Two surface materials split by layer: flat controls on the page, raised surfaces on floating overlays.`<br>**A:** `Side-by-side comparison of Sunbeam flat borderless controls and a raised panel with warm shadow.` |
| `components/dialog` | EN | **T:** `Dialog · Sunbeam`<br>**D:** `A raised layer that holds the focus until answered; it rises from 0.96 on a spring and leaves faster.`<br>**A:** `Dialog · Sunbeam` | **T:** `Dialog`<br>**D:** `Modal raised overlay that holds focus until confirmed or dismissed, with keyboard and focus-trap support.`<br>**A:** `Macro view of a raised Sunbeam dialog with title, cancel button, and yellow primary confirm button.` |
| `components/dialog` | ZH | **T:** `Dialog · Sunbeam`<br>**D:** `占据焦点直到被回答或关闭的浮起层，从 0.96 用 spring 升起，离开得更快。`<br>**A:** `Dialog · Sunbeam` | **T:** `Dialog`<br>**D:** `保持焦点直至确认或关闭的模态浮起对话框，内置键盘导航与焦点锁定。`<br>**A:** `暖点阵画布上的浮起对话框微距标本，含取消按钮与黄色主确认按钮。` |
| `components/progress` | EN | **T:** `Progress · Sunbeam`<br>**D:** `Progress of a task, and a measure within a range. The bar is ink; it is yellow only when it is the screen's result.`<br>**A:** `Progress · Sunbeam` | **T:** `Progress`<br>**D:** `Tracks task completion or a value within a range; stays warm ink unless the result is the screen's focus.`<br>**A:** `Macro Sunbeam progress bar inside a raised surface showing a warm-ink fill track.` |
| `components/empty` | ZH | **T:** `Empty · Sunbeam`<br>**D:** `一个地方在还没有任何内容时的样子，以及如何开始。`<br>**A:** `Empty · Sunbeam` | **T:** `Empty`<br>**D:** `视图暂无内容时的空状态占位组件，以克制图标、简短提示与下一步操作引导起步。`<br>**A:** `暖点阵画布上的空状态占位微距标本，含线性图标、短标题与起始按钮。` |

### 7. `apps/docs/lib/seo.ts` 与相邻路由结构改造要点

1. **扩展 `PageMetadataInput`（`apps/docs/lib/seo.ts`）：** 新增可选 `ogTitle?: string`、`ogDescription?: string` 与必填（非空）`ogImageAlt: string`，彻底解耦 `<title>` / 页内导语与社交卡片元数据，杜绝 `alt` 静默回退到 `socialTitle` 或 `siteName`。
2. **去除 `socialTitle` 的 `· Sunbeam` 重复拼接：** HTML `<title>` 在子页继续走 `[lang]/layout.tsx` 的 `%s · Sunbeam` 模板（首页用 `{ absolute: homeTitle }`）；`openGraph.title` 与 `twitter.title` 统一使用 `ogTitle ?? (isHome ? homeTitle : title)`；`openGraph.images[0].alt` 与 `twitter.images[0].alt` 统一写入 `ogImageAlt`。
3. **单一首页元数据构建器：** 抽出共享的 `buildHomeMetadata(lang)` 供 `app/page.tsx`、`app/[lang]/layout.tsx` 与 `app/[lang]/(home)/page.tsx` 复用（补齐 `[lang]/layout.tsx` 缺失的 `openGraph.url`），并为 `app/[lang]/not-found.tsx` 提供独立 404 元数据，避免回退首页图与标题。
4. **解耦 `/icons/` 与 `/avatars/` 计数文案并统一命名：** 删除 `app/[lang]/(home)/icons/page.tsx` 的 `${counts} · ${t.iconsSubtitle}` 拼接，改为专用 `iconsMetaDescription` / `iconsOgImageAlt`；在 `avatars/copy.ts` 补齐 `ogDescription` / `ogImageAlt`，并与 `lib/link-previews.ts`、`foundations/meta.json` 对齐栏目命名。
5. **支持 MDX frontmatter 可选覆写：** 在 `apps/docs/lib/source.ts` 通过 `pageSchema.extend(...)` 增加可选 `ogTitle`、`ogDescription`、`ogImageAlt`，并在 `docs/[[...slug]]/page.tsx` 接入按路由/原型本地化的默认 `ogImageAlt` 生成器，确保零页面退化为 `alt === title`。

## 工程实现与验收门禁（build-og / check-og）

### 1. 确定性字体加载（废除 `.next` 抓取）

- **问题根源：** 现有 `build-og.py` 扫描 `apps/docs/.next/static/media/*.p.woff2`，导致未执行 `next build` 时零字体嵌入，且单文件映射 `font-weight: 100 900` 引发伪粗体。
- **目标方案：**
  1. 在仓库可控路径（如 `apps/docs/scripts/og-fonts/` 或从 `@fontsource` / 已锁定的本地字体包路径）固化精确字重文件：`Fraunces` 400、`IBM Plex Sans` 400 与 500、`JetBrains Mono` 400，以及对应的简体中文衬线/黑体（`Noto Serif SC` / `Noto Sans SC` 常规与中等字重，或 CI 容器固定安装的本地字体路径）。
  2. 每个 `@font-face` 只绑定其真实单一字重（如 `font-weight: 400`、`font-weight: 500`），严禁把静态单字重文件声明为 `100 900`。
  3. 渲染器在启动前执行字体断言：若任一必需字族文件缺失或 `document.fonts.check()` 在无头 Chromium 中返回 `false`，`build-og` 立即非零退出，不允许静默降级。

### 2. 构建管线与输出契约

- **单一产物路径：** 保持 `apps/docs/public/og/<lang>/<key>.jpg`（与 `apps/docs/lib/seo.ts` 的 `getOgImagePath()` 完全一致），全量 136 张图。
- **渲染管线：** Playwright 无头 Chromium 以 `device_scale_factor=2`（`2400×1260`）截无损 PNG，再用 Pillow Lanczos 降采样输出 `1200×630`、质量 `88–90` 的基线/渐进 JPEG。
- **Token 单一来源：** `build-og` 运行时直接读取 `packages/web/tokens/sunbeam.json` 与 `packages/web/tokens/material.css`（或生成后的 CSS 变量），禁止在脚本里维护第二份手写色值常量表。
- **命令入口：** 在 `apps/docs/package.json` 增加 `og:build`、`og:sample` 与 `og:contact-sheet` 脚本；`check-og.mjs` 继续作为 `pnpm --filter docs check`（以及根级 `pnpm check`）的必经步骤，保持纯 Node 零重依赖以保证 CI 速度。

### 3. 自动化验收门禁（`apps/docs/scripts/check-og.mjs`）

`check-og.mjs` 须从当前的「存在 + 尺寸检查」升级为 8 道自动化门禁：

| 门禁 | 检查内容 | 失败条件 |
| --- | --- | --- |
| 1. 路由完备性 | 比对 `content/docs/{foundations,components}` 与固定页，生成全部 136 条预期路径 | 缺失任一 `zh`/`en` 图片，或存在未登记的孤儿文件 |
| 2. 尺寸与格式 | 解析 JPEG SOF 标记验证宽高 | 非 JPEG 或宽高不等于 `1200×630` |
| 3. 文件体积预算 | 校验单图字节大小（建议范围 `15 KB–220 KB`） | `< 15 KB`（疑似空白/纯色失败图）或 `> 220 KB`（压缩失控影响社交抓取超时） |
| 4. 画面有效性与边缘检查 | 通过构建清单或轻量采样检查像素方差与四边外框均值 | 方差过低（空白/黑屏）、或全四边落入纯 `#FFFFFF` / `#000000` 融边禁区 |
| 5. 字体与 Token 校验 | 读取 `build-og` 产出的构建元数据清单（记录已加载字体列表与 `sunbeam.json` 哈希） | 缺失 `Fraunces`/`IBM Plex Sans`/`JetBrains Mono`/CJK 任一字族，或与当前 `sunbeam.json` 不一致 |
| 6. 标本唯一性防克隆 | 对 `docs/components/*` 同语种 55 张图的右半标本区计算感知哈希或结构指纹 | 任意两个不同组件页的标本指纹高度重合（阻断 5 组套印回归） |
| 7. 图内禁令与双语审计 | 静态检查 `build-og` 模板数据与构建清单中的卡片字段 | `zh` 卡片缺少 `lang="zh"` 或残留未翻译英文；出现 `≤ 20px` 字号声明；出现计数统计、版本号、标签胶囊、遥测条或 `description` 段落 |
| 8. OG Info 静态审计 | 校验全站路由的 `og:title`、`og:description`、`og:image:alt` | 超出 EN/ZH 字符预算；`alt === og:title` 或 `alt === siteName`；子页 `og:title` 含 `· Sunbeam`；摘要命中计数正则（如 `\d[\d,]*\+?\s*(icons?|components?|categories|foundations?|个图标|个分类|个组件)`）或中文页含 `vendored`/`sheet`/`spring` 泄漏 |

### 4. 交付前人工视觉审查（25% 缩略图 + 1:1 裁剪）

每次修改 OG 模板或新增原型，必须运行接触表生成器并完成 3 项肉眼复核：

1. **双背景 300px（0.25×）接触表检查：** 把代表性样本（至少覆盖 `A1`–`A5`、中英双语、最长与最短标题）缩放至 `300px` 宽，分别并排贴在 `#FFFFFF`（浅色信息流）和 `#0F0F10`（深色信息流）画布上检查：标题是否一眼可读、卡边是否清晰不融边、画面是否干净无灰噪。
2. **1:1 居中裁剪与危险区叠层检查：** 在原图上叠加居中 `630×630` 裁切框、四周 `64px` 安全线、底部 `70px` 危险带及四角 `16px` 圆角遮罩，确认核心锚点与文字全部位于安全区内。
3. **Sunbeam 一致性与极简审计：** 核对黄色出现次数（`0` 或 `1`）、同心圆角数值关系、平面/浮起层边界、`zh` 卡片零英文泄漏，以及**图内零计数、零胶囊标签、零说明段落、无冗余眉标**，并与对应路由的 OG Info 核验互补不重复。

## 相关文件与单一来源

| 文件 | 职责 |
| --- | --- |
| `docs/ryugi/specs/2026-12-25-sunbeam-og-design.md` | 本设计规范（意图、Mobbin 调研、OG 图硬约束、Sunbeam 绑定、OG Info 规范、工程验收） |
| `packages/web/skills/sunbeam-og/SKILL.md` | 面向 coding agent 的可执行 OG 图像与 OG Info 技能（与本规范共用同一套数字阈值与 `A1`–`A5` 原型） |
| `packages/web/skills/sunbeam-og/references/mobbin-patterns.md` | 完整 Mobbin 实证与反例索引 |
| `packages/web/tokens/sunbeam.json` | Sunbeam 颜色、字体、圆角、材质与动效的唯一数值来源 |
| `packages/web/fonts/cjk.css` | CJK 回退字栈与标题 `letter-spacing: 0` 规则 |
| `apps/docs/lib/seo.ts` | `og:title` / `og:description` / `og:image:alt` 与 `/og/<lang>/<key>.jpg` 的元数据映射契约 |
| `apps/docs/scripts/build-og.py` | 136 张 OG 图离线生成器 |
| `apps/docs/scripts/check-og.mjs` | CI 与 `pnpm check` 的自动化 OG 图像与 OG Info 门禁脚本 |
