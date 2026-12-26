# Sunbeam Sounds

页面、侧栏和工具栏用 `flat`。弹窗、浮动面板和其中的控件用 `raised`。同一个动作沿用相同的接触声。平面更快收住，浮层保留短促的边缘共振。明暗主题切换不改变音色。

## 接入

在应用层共享一个播放器。默认静音，音量为 0.65。让用户在设置中选择是否开启，并由应用保存偏好。首次播放应在点击或键盘操作中同步触发，以便浏览器解锁音频。

```ts
import { createSoundPlayer } from "@astrafoundry/design/sounds";

const audio = createSoundPlayer();

export function changeSoundPreference(on: boolean) {
  audio.setEnabled(on);
  if (on) audio.play("toggleOn");
}

export function commitSelection(inPopover: boolean) {
  audio.play("select", inPopover ? "raised" : "flat");
}

export function teardown() {
  audio.dispose();
}
```

用 `audio.stop()` 停止当前声音，保留偏好。用 `audio.setVolume(0.5)` 调整音量，范围为 0 到 1。关闭或音量归零会停止当前发声。销毁后需新建播放器。播放失败不影响操作。模块支持服务端导入，首次启用并播放时才创建 AudioContext，无网络音频请求。

## 绑定组件

在界面挂载后调用 `const unbind = bindSounds(root, audio)`，卸载时执行 `unbind()`。`bindSounds` 与播放器从同一个入口导出。它监听指定容器内的按钮、选项、开关和滑块等控件，从最近的 `data-material` 读取材质。容器之外的弹出层需单独绑定或使用共同祖先。详见[绑定规则](sound-bindings.md)。

在控件上写 `data-sound="undo"` 可以指定动作。`data-sound="off"` 会让整个子树静音。异步任务、拖放和通知需由应用在对应的时机主动调用 `play`。如果按钮已经手动播放结果音，建议先关闭该按钮的自动反馈。

## 交互映射

| 分类 | 动作 | 平面 / 浮层时长（约 ms） | 触发时机 |
| --- | --- | --- | --- |
| 控件 | `press` | 43 / 60 | 按住按钮，按键触底 |
| 控件 | `release` | 30 / 42 | 松开按键，取消时省略 |
| 控件 | `tap` | 35 / 48 | 普通按钮或链接激活，替代成对的按下和回弹 |
| 控件 | `select` | 43 / 60 | 分段控件、单选项或标签页的值改变 |
| 控件 | `tick` | 17 / 24 | 跨过离散刻度，连续调整音量时静音 |
| 控件 | `toggleOn` | 78 / 100 | 开关吸合，第二声稍高 |
| 控件 | `toggleOff` | 68 / 86 | 开关归位，第二声下沉 |
| 控件 | `check` | 48 / 61 | 勾选复选框 |
| 控件 | `uncheck` | 40 / 52 | 清除勾选 |
| 导航 | `open` | 118 / 150 | 浮层开始展开 |
| 导航 | `close` | 92 / 115 | 主动关闭浮层 |
| 导航 | `expand` | 98 / 113 | 展开折叠项 |
| 导航 | `collapse` | 86 / 103 | 收起折叠项 |
| 导航 | `forward` | 70 / 87 | 进入下一步或下一页 |
| 导航 | `back` | 69 / 92 | 退回上一步 |
| 对象 | `grab` | 55 / 70 | 拖动正式开始 |
| 对象 | `drop` | 78 / 96 | 对象落位，放下后轻微回弹 |
| 对象 | `snap` | 49 / 64 | 对象吸附到新的对齐点 |
| 对象 | `remove` | 101 / 121 | 移除操作完成 |
| 对象 | `undo` | 100 / 118 | 恢复上一步 |
| 反馈 | `success` | 217 / 272 | 重要任务确认完成 |
| 反馈 | `error` | 152 / 186 | 提交失败，同时说明修复方式 |
| 反馈 | `warning` | 158 / 187 | 操作需要注意，等待用户决定 |
| 反馈 | `info` | 125 / 174 | 一条值得打断当前任务的提示 |
| 反馈 | `confirm` | 102 / 132 | 确认已作出的选择 |
| 反馈 | `cancel` | 58 / 73 | 放弃待执行操作 |
| 任务与消息 | `start` | 142 / 182 | 用户发起的任务已启动 |
| 任务与消息 | `finish` | 147 / 184 | 操作结束，如结束录制 |
| 任务与消息 | `send` | 119 / 148 | 消息提交成功 |
| 任务与消息 | `receive` | 157 / 196 | 接收到用户已订阅的消息 |
| 任务与消息 | `copy` | 79 / 92 | 剪贴板写入成功 |
| 任务与消息 | `refresh` | 130 / 148 | 手动刷新完成，不用于后台轮询 |

一次操作选一种反馈。开关已有到位声，可省略按钮声。悬停、焦点移动、逐字输入和重复选择保持安静。避免把指针和 click 两套监听同时绑定到同一动作。保留键盘操作、可见状态、错误文字和必要的读屏提示。

同名声音间隔至少 35 ms，刻度至少 50 ms。最多同时播放四声。按材质和名称缓存。用 `soundNames` 枚举，或调用 `renderSound("press", "raised", 48000)` 获取单声道 Float32Array，供波形、离线渲染和原生端导出使用。采样率支持 8000 至 192000 Hz 的整数。

## 导出

调用 `encodeWav("tap", "raised")` 获取完整 WAV 文件的 Uint8Array。导出固定为 48 kHz、16 位单声道，不受播放器音量或静音偏好影响。`soundCatalog[name]` 提供分类及中英文标签。

在仓库根目录执行以下命令，即可在输出目录取得两套 WAV 和包含路径、名称及毫秒时长的 `manifest.json`，供原生端或设计工具使用。再次导出会覆盖同名文件。

```sh
pnpm build
node packages/web/scripts/export-sounds.mjs ./dist/sunbeam-sounds
```

## 选型与参考

- [Button Sounds](https://github.com/joshwcomeau/button-sounds) 和[试听台](https://buttons.joshwcomeau.com/)展示了真实按键的细微差别。本库使用 Sound 生成的原创拟音。按键触底、回弹、木珠、磨砂玻璃、毡面摩擦和滑块卡点构成六个短采样。用不同的播放速率、触点间隔和阻尼塑造各个动作。
- [use-sound](https://github.com/joshwcomeau/use-sound) 将开关、音量和打断策略暴露给 React 应用。[Howler](https://howlerjs.com/) 适合管理外部音频、音频精灵和多种播放后端。本库只需六个内嵌采样和短时合成，采用原生 Web Audio，独立入口不依赖 React。
- [Apple Designing Sound](https://developer.apple.com/videos/play/wwdc2017/803/) 强调声音和动作的同步。把接触声放到控件触底的瞬间，裁掉前导空白，尾部自然衰减。[Google Design](https://design.google/library/ux-sound-haptic-material-design) 将声音与触觉和动效一起设计。这里让浮层的余振延长，维持同一动作的辨识度。
- [MDN Web Audio 最佳实践](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices) 说明用户手势和音量控制。[WCAG 2.2 1.4.2](https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html) 讨论超过三秒的自动播放音频。本库默认静音、限制连击是针对短反馈的设计选择。
