# Sunbeam 图标 · 第 1 轮：四个方向

评审画布：<https://claude.ai/artifact/JFcKkPbifc9rPfCPjkYXvF>（私有，只有作者能打开）。

同样十个图标（文件夹、搜索、下载、通知、日历、锁、对话、设置、图片、麦克风），按四种画法各画一遍，并和组件里现在用的 lucide 对照：

| 方向         | 画法                                                                    |
| ------------ | ----------------------------------------------------------------------- |
| A · 墨线     | 24 网格，描边 1.5，圆端圆角，纯线                                       |
| B · 线面双态 | 描边 1.75，主体铺 12% 墨；选中时变成实心单色                            |
| C · 纸片     | kubai 分层画法的 Sunbeam 版：浮起材质做成的小物件，结果态可点亮一个部件 |
| D · 双色实心 | 实心墨块，浅墨 36% 和满墨 100% 两阶，部件之间留缝                       |

**选定：D · 双色实心。** 正式实现见 [`docs/ryugi/specs/2026-12-13-sunbeam-icons-design.md`](../../specs/2026-12-13-sunbeam-icons-design.md)：源文件在 `packages/web/icons/src`，规范在 `packages/web/skills/sunbeam-icons/SKILL.md`。

这里是生成画布用的原型代码，只留作这一轮的记录，不会发布。

- `engine.mjs`：每个图标只画一次，拆成语义部件（本体、后片、细节、自由笔画、可点亮部件），每个方向是一个渲染器。
- `build.mjs`：生成画布的 `.dc.html` 画板和本地预览，`node build.mjs <输出目录>`。
- `preview.mjs`：所有方向在 64px 网格和 24/18/16px 下的对照图，`node preview.mjs <输出.png>`，需要 Playwright。
