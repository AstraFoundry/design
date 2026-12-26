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

用 `audio.setVolume(0.5)` 调整音量，范围为 0 到 1。关闭或音量归零会停止当前发声。销毁后需新建播放器。播放失败不影响操作。模块支持服务端导入，首次启用并播放时才创建 AudioContext，无网络音频请求。

## 交互映射

| 声音 | 平面 / 浮层时长（约 ms） | 触发时机 |
| --- | --- | --- |
| press | 43 / 60 | 按钮触底 |
| release | 30 / 42 | 按钮实际回弹，取消时省略 |
| toggleOn | 78 / 100 | 开关吸合，第二声稍高 |
| toggleOff | 68 / 86 | 开关归位，第二声下沉 |
| select | 43 / 60 | 分段控件或单选项的值改变 |
| tick | 17 / 24 | 拖动跨过离散刻度 |
| open | 118 / 150 | 浮层开始展开 |
| close | 92 / 115 | 浮层收回 |
| success | 217 / 272 | 重要任务确认完成 |
| error | 152 / 186 | 提交失败，需要用户介入 |

一次操作选一种反馈。开关已有到位声，可省略按钮声。悬停、焦点移动、逐字输入和重复选择保持安静。避免把指针和 click 两套监听同时绑定到同一动作。保留键盘操作、可见状态、错误文字和必要的读屏提示。

同名声音间隔至少 35 ms，刻度至少 50 ms。最多同时播放四声。按材质和名称缓存。用 `soundNames` 枚举，或调用 `renderSound("press", "raised", 48000)` 获取单声道 Float32Array，供波形、离线渲染和原生端导出使用。采样率支持 8000 至 192000 Hz 的整数。

## 选型与参考

- [Button Sounds](https://github.com/joshwcomeau/button-sounds) 和[试听台](https://buttons.joshwcomeau.com/)展示了真实按键的细微差别。这里从 Sound 生成的干声中分别截取触底和回弹，保留两个短瞬态，以不同的播放速率和阻尼塑造其余动作。没有复用参考库录音。
- [use-sound](https://github.com/joshwcomeau/use-sound) 将开关、音量和打断策略暴露给 React 应用。[Howler](https://howlerjs.com/) 适合管理外部音频、音频精灵和多种播放后端。本库只需两个内嵌采样和短时合成，采用原生 Web Audio，独立入口不依赖 React。
- [Apple Designing Sound](https://developer.apple.com/videos/play/wwdc2017/803/) 强调声音和动作的同步。把接触声放到控件触底的瞬间，裁掉前导空白，尾部自然衰减。[Google Design](https://design.google/library/ux-sound-haptic-material-design) 将声音与触觉和动效一起设计。这里让浮层的余振延长，维持同一动作的辨识度。
- [MDN Web Audio 最佳实践](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices) 说明用户手势和音量控制。[WCAG 2.2 1.4.2](https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html) 讨论超过三秒的自动播放音频。本库默认静音、限制连击是针对短反馈的设计选择。
