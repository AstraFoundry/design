# Sunbeam 头像

输入一个名字或账户 ID 即可得到一张头像。同一版本中，相同种子和相同手动选项会选出同一套部件。点击「随机」会换一个种子，已锁定的部件会保留。「按种子还原」清除手动调整。「复制配方」包含种子和锁定项，粘贴回种子栏即可重现。

<p>
  <img src="images/mina.webp" width="72" alt="Mina" />
  <img src="images/otis.webp" width="72" alt="Otis" />
  <img src="images/iris.webp" width="72" alt="Iris" />
  <img src="images/ren.webp" width="72" alt="Ren" />
  <img src="images/lou.webp" width="72" alt="Lou" />
  <img src="images/sol.webp" width="72" alt="Sol" />
  <img src="images/jun.webp" width="72" alt="Jun" />
  <img src="images/aya.webp" width="72" alt="Aya" />
</p>

## 快速开始

在仓库根目录使用 Node 24 和 Python 3 构建生成器并运行测试。

```sh
node packages/avatars/build.mjs
node --test packages/avatars/src/avatar.test.mjs
```

打开 `packages/avatars/dist/avatar.html` 即可离线试用。默认种子为「初夏」。浏览器运行时不需要 Python、Blender 或外部服务。[示例图片](images/) 可直接用作头像，每张都是 384 × 384 的 WebP。裁切形状由界面控制。

## 调整头像

| 面板 | 选项                   | 可选值                                                                                                                          |
| ---- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| 造型 | 齐切 Bob 刘海 `fringe` | 斜分 `swept`、空气刘海 `airy`、齐刘海 `straight`、中分 `parted`                                                                 |
| 配色 | 齐切 Bob 染法 `dye`    | 发束挑染 `streaks`、内层染 `inner`、内层与发束 `both`。先选一种挑染色。                                                         |
| 表情 | 瞳色 `eyeColor`        | 墨黑 `dark`、海蓝 `ocean`、榛棕 `hazel`、松绿 `jade`、琥珀 `honey`、紫罗兰 `lilac`、玫瑰 `rose`、灰蓝 `slate`。笑眼会隐藏瞳色。 |
| 穿搭 | 框型 `frame`           | 经典框 `classic`、细框 `fine`，圆框和方框均可选。                                                                               |

发色可选霜白 `frost` 和樱粉 `sakura`，肤色可选象牙白 `ivory`，四款衣服都可选雪白 `snow` 和墨黑 `ink`。

## 帽子与帽色

在「造型」里分别选择发型、帽子和帽色。试试「知禾」的酒红贝雷帽、薄荷绿挑染和金色圆框，或用「薄茶」看奶油色贝雷帽搭配高领毛衣。未戴帽时点帽色会戴上贝雷帽。选「无」即可摘帽，发型与挑染会保留。姿态可在「造型」里调整。

| 选项                     | 取值                                                                                                                                                                                              |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 帽子 `hat`               | 无 `none`、贝雷帽 `beret`、棒球帽 `cap`、针织帽 `beanie`                                                                                                                                          |
| 帽色 `hatColor`          | 朱红 `poppy`、明黄 `sun`、松绿 `jade`、天蓝 `sky`、鸢尾 `iris`、藏青 `navy`、奶油 `cream`、莓粉 `pink`、墨黑 `ink`、午夜蓝 `midnight`、珊瑚橘 `coral`、酒红 `wine`、焦糖 `camel`、鼠尾草绿 `sage` |
| 随衣 `hatColor: "match"` | 戴帽时帽身跟随上衣颜色。棒球帽保留奶白色顶扣与徽章，针织帽保留黄色绒球。                                                                                                                          |

[帽子模型](art/hats.py)与[发型](art/avatar.py)共用头部坐标。贝雷帽有向一侧垂下的毛毡帽身、包边和短柄。棒球帽和针织帽有两种帽围，按发型自动选择。戴帽后按发型调整刘海和丸子头。十款造型都可配三种帽子。

## 齐切 Bob、挑染和眼镜

试试种子「蓝山」，可以看到霜白齐切 Bob、珍珠白内层染和金色圆框。「青希」则是黑发配樱红挑染。

- 在「造型」里选「齐切 Bob Cut」(`bobCut`)，发尾齐下颌，可单独选择刘海。原来的「齐刘海波波头」(`bob`) 也保留了。
- 在「配色」里单独选「挑染」(`highlights`)。挑染沿各款造型的发束走向延伸。选 `none` 可恢复纯色，另有蜜糖金 `honey`、珍珠白 `pearl`、樱花粉 `rose`、樱红 `cherry`、薰衣草紫 `lilac`、晴空蓝 `sky` 和薄荷绿 `mint`。
- 在「穿搭」里选圆框 `round` 或方框 `square`，再选「镜色」(`glassesColor`)。两款镜框都可选曜黑 `black`、蜂蜜棕 `amber`、金色 `gold`、银色 `silver`、蔷薇粉 `rose`、酒红 `wine`、松绿 `jade` 和藏蓝 `navy`。金色与银色带金属反光。未戴眼镜时点镜色会自动戴上圆框。

## 旧配方

新配方以 `avatar:5?` 开头。旧配方可直接粘贴到种子栏，复制时会转换为新格式。旧版的 `style: "cap"` 和 `style: "beanie"` 会转成短发、对应帽子和随衣配色。旧的 `glasses: "amber"` 会转为蜂蜜棕圆框。

## 主流头像库如何从种子生成头像

| 库与源码                                                                                                                                                                                                                     | 如何从输入得到结果                                                                                            | 设计选择                                                   |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| [DiceBear 11.x · Prng.ts](https://github.com/dicebear/dicebear/blob/11.x/src/js/core/src/Prng.ts)                                                                                                                            | 对 `seed:key` 做 FNV-1a，再用 Mulberry32 取随机值。普通选项去重、排序后抽取，也支持带权选择。                 | 给每个属性一个独立的键，生成次序不会改变结果。             |
| [Boring Avatars · Beam](https://github.com/boringdesigners/boring-avatars/blob/master/src/lib/components/avatar-beam.tsx) 与 [utilities](https://github.com/boringdesigners/boring-avatars/blob/master/src/lib/utilities.ts) | 将名字转为一个 32 位整数，用取余、十进制数位和奇偶控制颜色、旋转、位置与表情。                                | 一个小函数即可复现抽象图形。多个细节依赖同一数位时会联动。 |
| [Multiavatar · multiavatar.js](https://github.com/multiavatar/Multiavatar/blob/main/multiavatar.js#L691-L771)                                                                                                                | 从 SHA-256 的十六进制结果中取前 12 个数字，两位一组，分别映射到背景、衣服、头部、嘴、眼和顶部造型，再选主题。 | 把部件和材质分开定义，给它们统一的空间坐标。               |
| [Jdenticon · hashUtils](https://github.com/dmester/jdenticon/blob/master/src/common/hashUtils.js) 与 [iconGenerator](https://github.com/dmester/jdenticon/blob/master/src/renderer/iconGenerator.js)                         | 接收已有哈希或把输入值转为哈希，从不同位置读取形状、旋转、色相和配色，排除部分难以辨认的颜色组合。            | 随机选择后仍要检查相互遮挡、前景对比和小尺寸表现。         |

## 种子与部件选择

1. **按属性独立抽取。** `traits.mjs` 把种子规范化为 Unicode NFC，保留大小写和空格。对「版本、属性 ID、候选 ID、种子」分别计算 FNV-1a，再混合高低位，得到 0 到 1 之间的值 U。每个候选以 `−ln(U) / 权重` 计分，最低分获选。同分时按候选 ID 决定。这样，调整排列、翻译名称或插入其他属性都不影响现有选择。增加候选只会改变选中新候选的那部分种子。
2. **先抽取，后搭配。** 20 个属性分为造型、表情、穿搭和配色四组。手动选项优先，其次使用指定种子的预设，其余属性按权重抽取。眼睛与微笑等有权重，常规表情出现得更多。两款波波头、双辫和耳机遮住耳饰，切换到其他造型会恢复原来的选择。深肤色适配唇色和腮红。只有选「随衣」时，帽色才随衣服一起改变。
3. **实时组合立体部件。** Python 建模源导出局部坐标、材质槽和姿态。浏览器计算曲面、深度、遮挡、光照和阴影，在本地画出新头像。生成过程不依赖示例图片，种子只在本地使用。Blender 读取同一份部件清单和姿态，使用 Cycles 渲染，光影和网页预览略有差异。
4. **复现和唯一性是两件事。** 在 v5 中，用 `user-0` 到 `user-9999` 逐一测试，得到 10,000 种不同的属性组合，所有候选都被选中过。这个数字统计的是配置，不能保证每张缩略图在视觉上都不同。产品里建议使用稳定的内部 ID，避免昵称变更导致换脸。配方可读，请勿将邮箱等个人信息写进要公开的配方。
5. **长期保存。** 固定版本时可以只存种子和覆盖项。如果要跨版本保留外观，保存全部选项并保留对应版本的生成器。要求逐像素一致时保存导出的图片。

## 接入

把生成的 `dist/avatar.mjs` 复制到站点，直接导入即可。以下示例在浏览器中运行。

```js
import { avatarURL, avatarCode, parseAvatarCode } from "./avatar.mjs";

const src = avatarURL("member-42", { size: 96 });
const code = avatarCode("知禾", { eyes: "open", outfit: "knit" });
const { seed, overrides } = parseAvatarCode(code);
const edited = avatarURL(seed, { ...overrides, size: 96 });
```

将 `src` 或 `edited` 传给 Sunbeam 的 `Avatar`。头像名称仍然用真实的可访问标签。生成是同步的，列表建议按种子、选项与尺寸缓存结果。大批量生成可在 Worker 里使用 `avatarPixels`。

| 导出                                                    | 用途                                                   |
| ------------------------------------------------------- | ------------------------------------------------------ |
| `randomSeed()`                                          | 生成新的可保存种子                                     |
| `options`、`palettes`                                   | 查看允许的选项 ID 和色值                               |
| `avatarTraits(seed, overrides?)`                        | 获取 20 个确定的选项                                   |
| `avatarScene(seed, overrides?)`                         | 获取部件、材质与姿态                                   |
| `avatarPixels(seed, { size, antialias, ...overrides })` | 返回 RGBA 字节数组，可用于 Node 和 Worker。默认 384 px |
| `avatarURL(seed, { size, antialias, ...overrides })`    | 在浏览器中返回 PNG 数据地址。默认 128 px               |

尺寸支持 16 到 1024 的整数。128 px 及以下默认使用两倍采样。网页的下载按钮输出 768 × 768 方形 PNG，圆形裁切留给界面。

## Blender 成图

用 Blender 4.3.2 与 Node 24 从仓库根目录运行。将 `知禾` 换成种子或从网页复制的整段配方。配方包含特殊字符，请用引号包住。文件写入指定目录的 `portrait.webp`，重复使用同一目录会覆盖上次输出。

```sh
blender -b --python-exit-code 1 -P packages/avatars/art/render.py -- --seed '知禾' --size 512 --out packages/avatars/dist/example
```

要重新渲染示例，可将 `--seed '知禾'` 替换成 `mina` 等示例名。省略种子和示例名会渲染全部八张，建议用 `--out` 指定单独的目录。

## 服装与材质

点击网页中的圆形主头像可放大查看方形原图。

| 服装 ID  | 细节                               |
| -------- | ---------------------------------- |
| `knit`   | V 形针目、翻折罗纹高领             |
| `hoodie` | 双层帽沿、绒面、编织抽绳与金属扣眼 |
| `crew`   | 细针棉布、对比色领边与插肩缝       |
| `polo`   | 珠地纹、独立翻领、门襟与双孔纽扣   |

[服装建模](art/wardrobe.py)使用一圈圈闭合的控制点定义衣身和衣领。浏览器和 Blender 都会细分这些曲面。材质名中斜线前的部分指定色槽，后面指定织法。例如 `milk/cord` 表示使用奶白色的编织抽绳。衣身使用 `top/body`，随服装自动切换织法。帽子跟随头部转动。网页按输出分辨率逐渐减弱细纹，避免小尺寸头像出现摩尔纹。[Cycles 材质](art/textiles.py)用程序节点计算颜色、凹凸和绒面反光。

如需编辑网格和材质，追加 `--wardrobe`。命令会同时生成 `portrait.webp` 和 `wardrobe.blend`。模型按正面半身构图制作，衣身在画面底边以下截断。

```sh
blender -b --python-exit-code 1 -P packages/avatars/art/render.py -- --seed '知禾' --wardrobe --size 704 --samples 80 --out packages/avatars/dist/example
```

在 Blender 的大纲视图中保留 `Head`，在四个 `Wear · …` 集合中只开启一套。切换时同时调整显示器与相机图标，分别控制视口和最终渲染。若图标未显示，可通过大纲视图的过滤器开启。每套衣服在相同的姿态和配色下生成，材质和几何都可离线编辑。

## 发束与高光

[发型建模](art/avatar.py)为每束头发指定独立的方向、弯曲、扭转和起始位置。短发贴合发际线，分缝处的刘海向两边铺开，编发逐节改变方向。`hair` 控制底色，`highlights` 控制挑染。每束头发的 `streaks` 指定挑染中心和半宽，单位为弧度。每条主色带旁配一条细束，两者随发丝一起弯曲。

齐切 Bob 的后层保留平切线，贴脸的发束长短错开。参数 `curl` 指定发梢横向移动的距离，沿发束下半段按二次曲线逐渐内收。网页和 Blender 共用这一曲线，挑染、发丝和高光沿弧度转向。内层染藏在下颌后方，不改变圆脸模型。

[浏览器渲染器](src/renderer.mjs)在发束的局部坐标中计算发丝和带状高光，随姿态一起转动。发丝间距缩到像素大小时，细纹逐渐淡出。点击主头像可放大查看。

[Blender 发束](art/strands.py)使用独立网格。打开 `wardrobe.blend` 的 `Head` 集合，选择名称含 `hair` 的发束。`Flow` UV 控制细丝和高光方向，`Strands` 顶点属性控制发束明暗。带挑染的发束用 `Highlights` 顶点属性控制颜色的混合比例。材质的各向异性、底色和凹凸可在着色器编辑器内调整。
