# 图标目录

一个名字对应一份可单独导出的 SVG。普通色、弱化色、不同尺寸和同一图标的动效不增加数量。基础图标可以单独使用，变体通过 `base` 指向所属图标，包含角标、禁用状态、边框或构图变化。

## 分类与覆盖

以 [Kubai Icons 2cf0133](https://github.com/kubai087/kubai-icons/tree/2cf01336e6e0abf3b69fe451627fae6aa4757a5c) 为基准。分层风格 3,168 项、线性 1,463 项、双色 822 项，合计 5,453 项。同名合并后有 3,739 个名字，全部可以在 Sunbeam 里按原名找到。分类沿用其 26 个标识和中英文标题。同名跨风格的分类冲突按分层、线性、双色的顺序取首个分类。Sunbeam 每个名字只保留一套画法。对照清单保存在 [reference.json](../scripts/data/reference.json)。

| 标识 | 分类 | Kubai 去重 | 基础 | 变体 | Sunbeam 合计 |
| --- | --- | ---: | ---: | ---: | ---: |
| `files` | 文件与文档 · Files & Documents | 439 | 180 | 408 | 588 |
| `text` | 文本与编辑 · Text & Editing | 97 | 205 | 27 | 232 |
| `interface` | 界面 · Interface | 147 | 101 | 47 | 148 |
| `layout` | 布局 · Layout | 83 | 316 | 23 | 339 |
| `arrows` | 箭头 · Arrows | 103 | 303 | 56 | 359 |
| `communication` | 通信 · Communication | 204 | 97 | 201 | 298 |
| `people` | 人物 · People | 129 | 119 | 91 | 210 |
| `security` | 安全 · Security | 86 | 36 | 50 | 86 |
| `devices` | 设备 · Devices | 533 | 199 | 416 | 615 |
| `media` | 媒体 · Media | 221 | 135 | 208 | 343 |
| `charts` | 图表 · Charts | 126 | 61 | 82 | 143 |
| `commerce` | 商务与金融 · Commerce & Finance | 313 | 186 | 343 | 529 |
| `time` | 时间 · Time | 63 | 20 | 43 | 63 |
| `weather` | 天气 · Weather | 69 | 62 | 42 | 104 |
| `nature` | 自然 · Nature | 52 | 69 | 10 | 79 |
| `home` | 家居生活 · Home & Life | 255 | 99 | 156 | 255 |
| `food` | 餐饮 · Food & Drink | 142 | 97 | 79 | 176 |
| `travel` | 出行与地图 · Travel & Maps | 129 | 221 | 168 | 389 |
| `transport` | 交通工具 · Transport | 132 | 107 | 81 | 188 |
| `tools` | 工具 · Tools | 61 | 56 | 5 | 61 |
| `development` | 开发 · Development | 127 | 135 | 108 | 243 |
| `science` | 科学 · Science | 34 | 85 | 10 | 95 |
| `education` | 教育 · Education | 57 | 23 | 34 | 57 |
| `health` | 健康医疗 · Health | 56 | 77 | 22 | 99 |
| `sports` | 运动与游戏 · Sports & Games | 54 | 118 | 15 | 133 |
| `shapes` | 形状 · Shapes | 27 | 101 | 31 | 132 |
| 合计 | 26 类 | 3,739 | 3,208 | 2,756 | 5,964 |

## 查找与导出

命令从 Skill 根目录执行。用 `--kind base` 或 `--kind variants` 限制结果。空格分隔的多个关键词需要同时命中。所有基准名称都有中文名称，额外的 Tabler 图标部分依赖英文名字、标签及中英文分类检索。桌面预览用侧栏，手机用下拉菜单，每页最多 42 项。

```sh
node scripts/icons.mjs categories --json
node scripts/icons.mjs list --category files --query "文件夹 完成"
node scripts/icons.mjs list --family folder-check --json
node scripts/icons.mjs preview --family folder --out folder.html
node scripts/icons.mjs export --category arrows --kind base --out arrows
node scripts/icons.mjs demo --out motion.html
```

## 来源与维护

| `source` | 数量 | 图形与许可 |
| --- | ---: | --- |
| core | 50 | [Sunbeam 核心画法](../scripts/catalog.mjs)及独立动效 |
| original | 148 | [补画的 16 格图形](../scripts/data/original.json)，包括折叠手机、手风琴和零配置 |
| badge | 2,167 | [Sunbeam 角标和禁用斜线](../scripts/library.mjs)，底图继承所属图标的许可 |
| line | 1,332 | [Kubai 的 MIT 线稿数据](../licenses/Kubai.txt)，使用其公开图标包生成轮廓，适配 Sunbeam 线宽、层次和笔顺 |
| tabler | 2,223 | [Tabler Icons 3.60.0](../licenses/Tabler.txt) 的轮廓数据，按用途归入同一套分类 |
| lucide | 27 | [Lucide](../licenses/Lucide.txt) 的轮廓数据 |
| lab | 17 | [Lucide Lab](../licenses/Lucide-Lab.txt) 的轮廓数据 |

分类、基准名字、标签和中文检索词来自 Kubai 的 MIT 图标目录。另见 [Kubai 的许可边界](https://github.com/kubai087/kubai-icons/blob/2cf01336e6e0abf3b69fe451627fae6aa4757a5c/LICENSING.md)。只使用 MIT 范围内的图标定义、线稿、词表和包。网页和 Skill 引擎未打包。分发 Skill 时保留 [LICENSE](../LICENSE) 与 [licenses](../licenses)。命令行导出会在输出目录附上 LICENSE.txt。预览中的单枚下载将许可写入 SVG 元数据。

日常使用只需 Node.js 24。维护者重建数据时，准备可信的上述 Kubai 仓库快照、`@tabler/icons@3.60.0`、`@iconify-json/lucide@1.2.168` 和 `@iconify-json/lucide-lab@1.2.3` 解包目录。重建时，[线稿导入脚本](../scripts/line-tracks.mjs) 调用 Kubai MIT 包的 [line-motion.js](https://github.com/kubai087/kubai-icons/blob/2cf01336e6e0abf3b69fe451627fae6aa4757a5c/packages/core/src/line-motion.js)，采样部件轨迹并为遮罩和对应笔画绑定相同的关键帧。重复轨迹在 `tracks.json` 中只保存一次。日常导出使用离线数据，无需运行上游包。手绘的 original.json 单独维护。

从包含 `scripts/data` 的工作副本重建。脚本会更新分类和搜索词，并保留已有分部动效或手写笔顺的本地线稿。动效按路径序号绑定，直接替换上游图形可能让笔尖或遮罩跟错部件。需要采用新轮廓时，同步修订对应的 `line.json` 或 `outline.json`、动作和笔顺，在预览中检查首帧、接触点和回位。重建后检查 `git diff`，确认本地修订没有丢失。

```sh
node scripts/build-library.mjs /path/kubai-icons /path/tabler /path/lucide /path/lucide-lab
node --test scripts/regression.test.mjs
node scripts/icons.mjs check
```

检查时区分几何定义和已展开的 SVG。核心图标和外部新增模块使用网格检查器。扩展图标检查分类、图标族、局部引用、部件动作、笔顺及两档渲染。浏览器里另行检查可见墨迹、边缘留白和动效中间帧。
