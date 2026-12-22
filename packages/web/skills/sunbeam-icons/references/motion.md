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

为每枚图标写一句能观察到的动作，指出哪些部件保持不动、哪里先动、哪里跟上。先看静态轮廓是否能支持这个动作，再定时间和旋转中心。同一操作可以跨图标族复用，同一分类里的不同物体要分别判断。

| 图标 | 动作 | 固定或约束 |
| --- | --- | --- |
| `eye` | 瞳孔左右扫视，最后闭眼再睁开 | 眼睑闭合时瞳孔同步压扁 |
| `battery`、`wifi` | 电量从左往右逐格点亮，信号由点向外传播 | 电池壳和接点不动，信号弧不偏移 |
| `coffee`、`cloud-rain` | 蒸汽交错上升，雨滴错时下落 | 杯碟和云保持完整 |
| `book-open`、`mail` | 书页绕书脊翻过，封口沿折痕掀起 | 书封和信封本体固定 |
| `alarm-clock`、`wind-turbine` | 分针先走，铃铛随后响。叶片绕轴旋转 | 表盘和支架固定，轴心按局部坐标设置 |
| `folder-clock`、`folder-lock` | 指针转动，锁梁抬起再扣回 | 角标外壳、文件夹和裁剪区固定 |

### 添加或修订动作

先按默认目录顺序翻页。每页 42 枚，在 `Page` 输入页码，点 `Play page` 看整体节奏。逐枚悬停或点击，再用 0.35× 检查转折。按 16、24 和 56 像素分别看语义、线重和接缝。只记录实际看过的页。像素变化量可以找出没动的图标，无法判断动作是否合理。

- 用 `messages` 检查叙事。谁先回应，前一条消息何时离开，最后一条如何归位。
- 用 `pencil` 检查因果。笔尖位置决定线条画到哪里，其他部件跟随接触点。
- 用 `globe` 检查结构。外壳稳定，经线自转，线头在外圈内交接。轮廓、遮罩和动件的接缝必须在中间帧成立。

#### 逐枚编排

在 [actions](../scripts/actions/index.mjs) 注册模块。调用 `score(name, ms)` 定义一次播放，返回的 `move` 给已有图元分配关键帧，`ink` 和 `dot` 增加默认隐藏的线条与圆点。这里从 **1** 数绘制区内的 path、rect、circle 和 ellipse，跳过 defs。每个部件只分配一次，局部坐标用原画的 16 或 24 格。不同部件共用时间轴，通过百分比安排停顿、响应和回位。

检查 [光圈与扶手椅](../scripts/actions/objects.mjs) 的路径插值。各帧采用相同的路径命令，拐角与端点保持连接。遮罩不会随图元自动移动。移动前景时，要同步调整遮罩或保持遮挡轮廓静止。例如给 `bot-off` 的第 6 笔注册动作后，用 `mask("slash", 6)` 让五个同名遮罩共用这条时间轴。核对斜杠完全收起时外框是否闭合。用原样导出的 SVG 验证禁用 CSS 后的画面。

对含多个绝对 `M` 命令的开放描边，先确认笔顺。浏览器会在每个子路径开头重新计算虚线，直接描线会让多笔同时出现。需要分笔时用 `score(name, ms, { separateStrokes: true })`，按拆分后的顺序编号。原来的透明度留在父组上。参考[货币符号](../scripts/actions/currency.mjs)里英镑的弧线、竖笔、横笔和底线。不要拆开依赖填充规则的复合轮廓。勾和叉继续走专用的笔顺时间表。

部件绕铰链转向时，宽度随透视改变，轮廓的笔画粗细保持稳定。检查[门扇](../scripts/actions/d.mjs)侧转时的门边和把手。门轴不动，把手位置随门宽按比例移动，圆点保持正圆。检查两条曲线相接时，给接点选取固定的曲线参数，用同一组控制点计算每个关键帧。可参考[玉米叶片](../scripts/actions/kitchen.mjs)。

#### 共享动作和状态

1. 从 [subjects.mjs](../scripts/subjects.mjs) 查找具体部件或动作。为轮廓图明确选择动作，避免按所属分类分配整体位移。图标本身确实需要滚动、抛起或飞行时才整体运动。对线稿优先保留已有部件。要替换已有动作时，把名字加入 `redraw` 或 `scores` 并重建数据。
2. 在 [animate.mjs](../scripts/animate.mjs) 选定部件，在 [collection-motion.mjs](../scripts/collection-motion.mjs) 定义轨迹。索引从 0 开始，跳过定义区内的蒙版。时间差用 `data-beat` 表示，一拍 75 ms。动画专用的细节在静态 SVG 中保持透明。检查首帧、转折、结束、重复触发和中途移开。
3. 保留 `data-motion`、`data-step`、`data-part`、`data-beat`、`data-mark`、`data-ink`、`pathLength`、遮罩和裁剪引用。一个页面插入同名图标多次时，为每个副本分配不同的本地 ID，同时更新对应的 `url(#…)`。用当前版本同时导出 SVG 和 CSS。
4. 角标版本移除底图的动作。勾与叉支持悬停、键盘聚焦及显式的 `complete` 和 `error` 反馈。每一笔用独立路径，叉号两笔之间留 45 ms。新增部件时给 [回归测试](../scripts/regression.test.mjs) 补上静止部件与动作顺序的断言。

## 动画中的接缝和轨迹

- **浅色层**　遵守[浅色交点](drawing.md#浅色交点)规范。透明度施加在稳定的外组，变形、错时和遮罩放在内部。`ad` 的 A 两笔只同步改变形状，D 稍后翻转。临时加上的扫光、轨迹、残影也要检查与原有笔画相交时的亮度。必要时先收起旧线，或把两者合成同一层。

- **描线与遮罩**　同一笔的可见路径和遮罩副本要用相同的起点、方向、`pathLength` 和缓动。[闪电](../scripts/actions/weather.mjs)用 `mask("bolt", 1)` 同步云底的缺口。`move` 对使用 `stroke-dashoffset` 的笔画及其遮罩路径补上 `pathLength="1"`。临时添加的 `ink` 仍用原图单位。放慢到 0.35×，检查笔尖进入、穿过、离开交点三个时刻，云底应随闪电逐段让开和闭合。
- **笔尖与轨迹**　从同一条原图路径计算笔尖位置和已画长度。[阶梯图](../scripts/actions/plots.mjs)按累计弧长给每个拐角分配时间，笔尖与描边在每段共用缓动。曲线需要沿弧线采样。慢放时笔尖应经过每个拐角，始终压住描边的末端。
- **整体移动**　需要连同内部遮罩一起移动时用 `carry`。例如[汽车](../scripts/actions/vehicles.mjs)颠簸时，车轮与轮拱遮罩跟随车身，路面标线留在移动的组外。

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
