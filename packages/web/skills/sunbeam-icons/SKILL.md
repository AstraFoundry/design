---
name: sunbeam-icons
description: 为 AstraFoundry 的 Sunbeam 设计系统按中英文关键词、分类和状态查找图标，绘制、修订、检查和导出 SVG 功能图标和可选 CSS 动效。用于新增工具栏、侧栏、菜单和状态图标，设计 hover、状态切换、任务完成反馈和勾叉笔顺，调整连续圆角、实心焦点、前后层次，排查浅色线条相交叠亮、描边越界、接缝或小尺寸识别问题。Use for Sunbeam icon design, SVG export and icon review.
---

# Sunbeam Icons

先看图标在界面里表示什么。用 16 px 画出能认清含义的最少笔画，再选择哪里留白、哪里加重、哪里退后。整套图标共享一套规则。

## 先找可复用的图标

目录包含 5,964 个图标，分为 26 类。先按用途找到图标族，再区分基础图标与变体。[分类表和来源](references/coverage.md)列出每类的数量、标识和许可。

以下命令从本文件所在目录运行，使用 Node.js 24，无需安装依赖。输出路径相对当前目录。实际项目用绝对路径指定源文件和产物，保留用户已有文件。

```sh
node scripts/icons.mjs categories
node scripts/icons.mjs list --category communication --kind base
node scripts/icons.mjs list --query "文件夹 完成" --json
node scripts/icons.mjs list --family folder
node scripts/icons.mjs export --category security --out security-svg
node scripts/icons.mjs demo --out motion.html
node scripts/icons.mjs motion --out sunbeam-motion.css
node scripts/icons.mjs preview search image camera clock copy --out review.html
node scripts/icons.mjs export image camera --size 16 --out svg
```

- **在浏览器里找**　打开生成的 motion.html，选择 Browse icons。按中英文关键词筛选，点击卡片右上角的数量查看同族图形。左上角的下载按钮保存当前尺寸的 SVG。选择 Play page 仅播放当前页。
- **已有合适图标**　复用同名图形。按控件所在环境选择普通或 `--muted`。单独导出时显式列出名字。
- **新增图标**　阅读[绘制与检查](references/drawing.md)和[窗口示例](examples/window.mjs)。在项目里写独立的 `.mjs` 文件，交给 `--source`。只加载自己编写或已审阅的模块，它会在 Node 中执行。
- **修复现有图标**　先用原图复现问题。维护核心 50 枚时修改 `scripts/catalog.mjs`。扩展图标先用 `list 图标名 --json` 查来源，再按[目录维护说明](references/coverage.md)找到原始图形或角标。项目侧试验可以另取名字并排比较。原有对比稿共用 `scripts/lib/set.mjs`，修改它会影响多种候选。
- **接入产品**　沿用项目已有的组件或资源流程。内联 SVG 继承文字颜色。仅有图标的按钮由按钮提供可访问名称。独立传意的图形移除 `aria-hidden` 并提供可访问名称。

## 先确定交互

需要动画时阅读[动效与状态](references/motion.md)。先描述物体的动作，列出动的部件、保持静止的部件和先后次序。例如先转动闹钟指针，再让铃铛响，表盘始终不动。不要给整类图标套用平移、抖动或缩放。悬停提示操作，切换后保持选择，任务等待真实返回值后再写出完成或失败标记。所有勾一笔折向右上，叉先左上到右下，再右上到左下，圆框保持静止。按目录逐页复看。对照 `messages` 的对话节奏、`pencil` 的笔尖接触和 `globe` 的轮廓约束，检查中间帧与减少动态效果。静态 SVG 和动效 CSS 分开交付。

## 画之前做三个判断

| 判断 | 做法 | 对照 |
| --- | --- | --- |
| 哪里需要留白？ | 镜片、气泡和相框保持闭合。用物体内部的空处和前后遮挡留白。 | `search`、`message` 对照 `folder`、`image` |
| 哪一小块最能说明物体？ | 自然焦点可以实心。箭头和加号直接用线。 | `camera` 的镜头、`image` 的太阳 |
| 哪些笔画可以退后？ | 让背景或承托结构退后，保留动作、指针和勾。 | `clock` 的表盘、`copy` 的后页、`layers` 的底层 |

保留 16 × 16 网格、1.25 格线宽、圆头和连续圆角。必要笔画用完整的 `currentColor`。次要笔画默认 58%，图标已处于次要文字色时升至 80%。两档都沿用同一份路径。整枚最多一个实心焦点。16–20 px 功能图标省去装饰性高光和切口。只有对象的实际结构或动作需要时才断开轮廓。

## 全库线宽与颜色

打开离线演示，在顶部拖动 Stroke，点 Color 或输入六位十六进制颜色。Reset 恢复默认线宽和随界面变化的颜色。下载会使用当前尺寸、线宽和颜色。命令行使用同一套参数，例如 `node scripts/icons.mjs export ad globe messages --weight 1.38 --color "#7650BB" --size 24 --out custom-svg`。需要交互动效时，再导出配套 CSS 并内联 SVG。

- 0.85–1.50 是 16 格画布上的标称线宽，默认 1.25。每次从默认图稿计算。对密集图形在[线宽规则](scripts/lib/appearance.mjs)中分别校准细端和粗端，在默认值两侧连续插值。实心点和信号条围绕自己的中心调节。遮罩保留净空，角标和动画临时线条按局部坐标换算。
- 在最细、默认、最粗三档实际渲染。用 96 px 比较独立笔画、封闭留白和画布四边，再用 16 和 24 px 检查辨识度。逐帧查看最大位移、交叉、回程和结果笔顺。颜色只改 SVG 的 `color`，保留 `currentColor`、遮罩黑白和浅色层的合成关系。

## 全库规则 · 浅色交点保持同色

同一浅色层只合成一次。交点、圆头接缝和重叠区域要与相邻笔画同色，深底不能冒亮点，浅底不能结深块。这条规则覆盖核心图标、导入线稿、组合角标、自定义图标和所有动画帧。

- 同步运动的笔画可以合成一条复合路径。需要独立运动、遮罩或笔顺时，在同一个 `<g opacity="0.58">` 内保留独立部件，次要文字色用 `0.8`。组内使用不透明的 `currentColor`。主轮廓留在组外。
- 不要逐笔设置半透明度，也不要在父组上用 `stroke-opacity` 或 `fill-opacity`。动画中的实色线只要淡入淡出，也按浅色层验收。箭杆与箭头、字母与横杠等相接笔画先合组，再统一改变透明度。运动中可能相遇的附加线也要纳入同一层。
- 区分接合、替换和相邻。接合的笔画共用一次透明度。占用同一位置的两种内容错时切换。需要留白的部件在整个动作中都要分开，包括回弹和淡出时仍可见的圆头。
- 用 [AD 交点案例](references/drawing.md#浅色交点)复核两档颜色、黑白底和动画中间帧。运行 `node scripts/icons.mjs check`，处理所有 `tone` 报错。

## 每次交付前

1. 运行检查。新增图标带上 `--source`。先处理越界、断笔和错位，再看视觉重量。
2. 生成预览，选择相同使用场景的邻居并排比较。用浏览器实际渲染，查看浅色和深色、正文色和次要色。先在 16 px 辨认含义，再看 18、20、48 px 和 160 px 的连接细节。若无法渲染，说明哪些检查尚未进行。
3. 放回目标菜单或工具栏，检查它与文字的比例、选中态和禁用态。把次要笔画暂时调成全深，确认没有叠线和误读。遇到线头冒出，按[山线案例](references/drawing.md#山线越界)复查。修正后重新检查、预览并导出。
4. 交付所需 SVG、可编辑的新增图形定义和预览。说明实际验证的范围。独立 SVG 默认用作装饰图形，使用 `<img>` 时由外层提供替代文本，宿主文字色不会自动传入文件内部。

用附带示例演练新增流程，替换文件路径和名称即可用于项目。

```sh
node scripts/icons.mjs check --source examples/window.mjs
node scripts/icons.mjs preview browser-window image terminal --source examples/window.mjs --out review.html
node scripts/icons.mjs export browser-window --source examples/window.mjs --out svg
node scripts/icons.mjs export browser-window --source examples/window.mjs --muted --out svg-muted
```

未指定名字时，命令会处理符合筛选条件的全部图标。不加筛选会处理整个目录，放大审图时宜限定分类或图标族。分发导出文件时保留同目录的 LICENSE.txt。预览和导出会先检查所选图标，失败时退出并指出图标名和规则。输出到新路径，重复运行会覆盖同名文件。
