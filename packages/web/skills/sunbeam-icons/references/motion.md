# 功能图标动效

先写清楚谁改变状态，以及鼠标移开后应该留下什么。导航项可以只响应悬停，持续状态由控件管理，任务结果由业务数据决定。

| 用途 | 触发与结束 | 示例 |
| --- | --- | --- |
| 提示操作 | 悬停、键盘聚焦或短暂添加 `data-active`。移开后复位 | 铃铛轻摆，图片只动太阳 |
| 切换状态 | 控件设置 `aria-pressed="true"` 或 `"false"`。离开仍保持选择 | `folder` 前袋展开或合拢。此规则适用于切换按钮，实际目录树沿用它本身的展开语义 |
| 等待结果 | 在 `circle-check` 或 `circle-x` 宿主设置 `data-state="pending"`。内符号隐藏，只显示进度弧 | 上传中。禁用重复提交，并提供可读的忙碌状态 |
| 完成或出错 | 成功用 `check` 或 `circle-check` 加 `data-state="complete"`。失败用 `x` 或 `circle-x` 加 `data-state="error"` | 结果出现时书写一次，悬停不会重播。保留文字说明与重试入口 |

## 接入

从 Skill 根目录运行，两个导出都使用当前目录的图形定义。

```sh
node scripts/icons.mjs export message messages bell folder search globe link check x circle-check circle-x --out svg
node scripts/icons.mjs motion --out sunbeam-motion.css
```

1. 加载 CSS，把导出的 SVG 作为带 `data-sunbeam="图标英文名"` 的控件或容器的直接子元素。保留 path 方向和顺序。SVG 用作装饰时由宿主提供名称。独立图片文件不继承页面的动效样式。
2. 对普通示例按钮，悬停和键盘焦点由 CSS 处理。触摸设备可在轻触时短暂设置 `data-active`，等当前动画完整播放后移除，卸载时清理计时器。业务动作由点击或键盘激活执行，避免悬停提交。
3. 结果宿主可一直使用同一容器。等待时放入圆框勾并设置 pending。拿到返回值后，同步更新图标名、内联 SVG 和状态，再通过旁边的 `role="status"` 通知结果。相同结果重试前先回到 pending。取消的任务不报告成功，忽略过期请求返回的数据。
4. 已存在的结果、历史列表和纯状态标识增加 `data-still`，避免挂载时重播。尊重系统减少动态效果的偏好，开关、结果和文本始终可识别。最终进度与任务的完成时间相互独立，切勿以动画结束推断业务成功。

## 扩展目录

原有 50 枚沿用各自的动画。扩展图标把动效标识写在 SVG 上，保留 `data-motion`、`data-mark`、`data-ink`、`pathLength`、遮罩和裁剪引用。按物体或方向分配平移、轻摆、缩放等共用反馈。带状态的图标优先动角标，避免主轮廓跟着跳。勾与叉支持悬停、键盘聚焦及显式的 `complete` 和 `error` 反馈。每一笔用独立路径，叉号两笔之间留 45 ms。插入多次时为重复的 SVG 分配不同的局部 ID，同时更新对应的 `url(#…)`。

## 动画中的接缝和轨迹

- `folder` 打开时固定主框的右边和下边，左边向右收 2.35 格，上沿向下收 1.65 格。后页左上角不动，露出左边和标签肩部。两条路径用相同的 350 ms 缓动，逐点插值以保持线宽。打开时后页两端各在主框中心线外停住 0.37 格，圆头藏在描边里。检查开合中途和快速反向，尤其注意浅色选中底。不支持 CSS 路径插值时，两层同步向右收窄，前袋同时向下收。
- `search` 的镜片与手柄一起平移。1.2 秒内沿小圆走两圈，半径从零增至 1.28 格再回零。用相反角度抵消旋转，保持手柄朝右下，线宽和镜片直径不变。
- `globe` 的外圈和赤道始终静止。赤道两端和两条经线的南北端点都向内收 0.4 格，圆头埋入外圈描边。逐帧检查靠近轮廓的弧线。经线按球面投影从左向右移动。临近边缘时淡出，在不可见时换侧，重新从另一侧出现。每次悬停走两段，结束时轮廓与初始状态一致。旧浏览器若不支持 CSS 的 d 属性则保留静态图形。
- `link` 的两端沿对角线向外拉开，中间连接线收回。合拢时从左向右补上连接线，轻微回弹后复位。避免链环末端彼此接触，在 16 px 检查动作能否被辨认。

## 消息与对话

`message` 表示单条消息，`messages` 用于对话入口。对话中两枚气泡各自保持闭合，尾巴朝向各自的说话者。新消息从右下方开始，按右、左、右、左轮流出现。四拍依次用 580、400、340、680 ms。上一条上移变淡，更早一条在完全隐去后才换行。新气泡从尾巴附近长出，轻微回弹。两秒后还原最初的大小、位置和明暗，悬停期间只播放一次。触摸预览保留完整的两秒。

## 笔顺

- 勾一笔到底，从左侧沿短斜线向右下，再连续折向右上，390 ms。保留圆角。
- 叉拆成两条独立路径。左上到右下 185 ms，停 45 ms，右上到左下 185 ms。开始第二笔前第一笔保持完整。
- 普通符号、带框符号和今后新增的角标都遵守同一笔顺。只描绘记号，外框稳定。时间表在 [motion.mjs](../scripts/motion.mjs) 的 `strokes` 中，路径编号从 1 开始。动效样式根据路径长度描线，静态 SVG 保持完整。
- 新增带勾或叉的图标时复用时间表，检查第一帧、转折、两笔之间、结束和重复触发。不要用整体旋转、弹跳或闪烁表示书写。所有动效都要检查 16 px、深浅背景、禁用、触摸、焦点和减少动态效果。

## Kubai Icons 调研记录

查阅版本为 [abbadf7](https://github.com/kubai087/kubai-icons/tree/abbadf7bf8f19ba599a7b6a64cc329d5b97f6e03)。下列内容区分参考库的机制和本项目的决定。

- [触发器与控制器](https://github.com/kubai087/kubai-icons/blob/abbadf7bf8f19ba599a7b6a64cc329d5b97f6e03/packages/core/src/runtime.js#L84-L154)支持图标自身、父级、自动选择交互元素和手动控制。自动模式会跳过部分状态符号。支持 tap 的图标才会在点击时切换 active。[React 组件](https://github.com/kubai087/kubai-icons/blob/abbadf7bf8f19ba599a7b6a64cc329d5b97f6e03/packages/react/src/create.js#L24-L50)可以把状态交给外层控制。
- [线性设计说明第 5 节](https://github.com/kubai087/kubai-icons/blob/abbadf7bf8f19ba599a7b6a64cc329d5b97f6e03/styles/line/GUIDE.md)定义悬停效果、切换目标和目标入场。共享部件保持原位。[该版本线性包](https://github.com/kubai087/kubai-icons/blob/abbadf7bf8f19ba599a7b6a64cc329d5b97f6e03/packages/core/src/line.js#L172-L192)的 tap 为 false，state 方法为空。指南中的切换能力需按实现核对。
- [线性勾](https://github.com/kubai087/kubai-icons/blob/abbadf7bf8f19ba599a7b6a64cc329d5b97f6e03/icons-line/check.json)使用 draw，[线性叉](https://github.com/kubai087/kubai-icons/blob/abbadf7bf8f19ba599a7b6a64cc329d5b97f6e03/icons-line/x.json)使用旋转。[分层完成图标](https://github.com/kubai087/kubai-icons/blob/abbadf7bf8f19ba599a7b6a64cc329d5b97f6e03/icons/circle-check.js)用描边偏移重写勾，complete 是搜索标签。Sunbeam 自行定义 pending、complete、error，并统一勾叉笔顺。
