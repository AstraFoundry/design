import { build } from "esbuild";
import { compile } from "@tailwindcss/node";
import { Scanner } from "@tailwindcss/oxide";
import { access, readFile, writeFile, readdir, mkdir } from "node:fs/promises";
import { resolve } from "node:path";
const base = resolve(import.meta.dirname, "../../../packages/web");
const docs = resolve(import.meta.dirname, "../../../apps/docs");
const dist = resolve(import.meta.dirname, "../dist");
await mkdir(dist, { recursive: true });
const list = [
  [
    "progress/ring",
    1,
    "Meter · AnimatedNumber",
    "用量圆环",
    "Storage usage",
    "拖动滑杆调整已用空间。",
    "Drag the slider to adjust storage use.",
  ],
  [
    "animated-number/basic",
    1,
    "AnimatedNumber",
    "动态数值",
    "Animated totals",
    "切换统计周期，观察数字滚动。",
    "Switch the time range to update the total.",
  ],
  [
    "image-gallery/basic",
    2,
    "ImageGallery · PhotoStack",
    "照片堆叠",
    "Photo stack",
    "打开相册并逐张浏览，按 Esc 关闭。",
    "Open the gallery to browse. Press Escape to close.",
  ],
  [
    "slider/vertical",
    3,
    "Slider",
    "纵向滑杆",
    "Vertical sliders",
    "拖动滑块或用上下键调整数值。",
    "Drag a thumb or use the arrow keys.",
  ],
  [
    "number-field/dial",
    3,
    "Dial · NumberField",
    "温度旋钮",
    "Temperature dial",
    "旋转刻度或输入目标温度。",
    "Turn the dial or enter a temperature.",
  ],
  [
    "avatar/overflow",
    4,
    "AvatarGroup · Avatar",
    "成员与状态",
    "Team members",
    "点击人数按钮展开成员名单。",
    "Open the count to reveal all members.",
  ],
  [
    "voice-message/basic",
    2,
    "VoiceMessage · Waveform",
    "语音留言",
    "Voice note",
    "播放内置语音，点击波形定位。",
    "Play the sample and seek on the waveform.",
  ],
  [
    "file-upload/basic",
    2,
    "FileUpload · AttachmentList",
    "添加附件",
    "Attachments",
    "选择或拖入文件，仅在本地处理。",
    "Choose or drop a file. It stays on this device.",
  ],
  [
    "file-upload/queue",
    2,
    "UploadQueue",
    "模拟上传",
    "Transfer simulation",
    "尝试恢复、取消和重试，进度为模拟数据。",
    "Resume, cancel or retry a simulated transfer.",
  ],
  [
    "metrics/basic",
    1,
    "Sparkline · DotMatrixChart · MiniBarChart",
    "迷你图表",
    "Mini charts",
    "选择底部柱条查看某一天的数据。",
    "Choose a bar to see the duration for that day.",
  ],
  [
    "table/data-table",
    4,
    "DataTable",
    "项目表格",
    "Projects",
    "搜索项目、排序、翻页或批量标记。",
    "Search, sort, change pages and mark rows.",
  ],
  [
    "calendar/date-strip",
    3,
    "DateStrip",
    "横向日期条",
    "Date strip",
    "翻周或用方向键选择日期。",
    "Change week or use the arrow keys to pick a day.",
  ],
  [
    "date-picker/date-range-picker",
    3,
    "DateRangePicker",
    "日期区间",
    "Date range",
    "先选起始日，再选结束日。",
    "Pick a start date and an end date.",
  ],
  [
    "input/tag-input",
    3,
    "TagInput",
    "标签输入",
    "Topic tags",
    "输入后按回车，或粘贴逗号分隔的标签。",
    "Press Enter or paste comma-separated values.",
  ],
  [
    "sidebar/tree-view",
    4,
    "TreeView",
    "文件树",
    "File browser",
    "点击文件夹，或用左右键展开和收起。",
    "Click a folder or use Left and Right to explore.",
  ],
  [
    "panel/resizable-panels",
    4,
    "ResizablePanels",
    "可调整分栏",
    "Resizable panes",
    "拖动分隔条，或聚焦后按方向键。",
    "Drag the divider or focus it and use arrow keys.",
  ],
  [
    "breadcrumb/timeline",
    4,
    "Timeline",
    "事件记录",
    "Activity history",
    "用文字与时间标记各环节的状态。",
    "Follow the events in chronological order.",
  ],
  [
    "breadcrumb/stepper",
    4,
    "Stepper",
    "发布流程",
    "Publishing steps",
    "选择一个步骤更改当前位置。",
    "Choose a step to change the current stage.",
  ],
  [
    "card/stat",
    1,
    "Stat",
    "关键指标",
    "Key figures",
    "查看显示值、单位和比较周期。",
    "Read the values, units and comparison periods.",
  ],
  [
    "pagination/carousel",
    4,
    "Carousel",
    "按月浏览",
    "Monthly reports",
    "点击翻页、触摸滑动或使用左右键。",
    "Use the controls, swipe or press Left and Right.",
  ],
  [
    "countdown/basic",
    1,
    "Countdown",
    "倒计时",
    "Countdown",
    "开始十秒倒计时，可随时重新开始。",
    "Start a ten-second countdown or restart at any time.",
  ],
];
const demos = [],
  imports = [],
  files = [];
for (let i = 0; i < list.length; i++) {
  const [path, ...rest] = list[i];
  const sources = [],
    components = [];
  for (const lang of ["", "zh"]) {
    const en = docs + "/demos/" + path + ".tsx";
    const dest = docs + "/demos/" + path + ".zh.tsx";
    const chosen =
      lang &&
      (await access(dest).then(
        () => true,
        () => false,
      ))
        ? dest
        : en;
    const n = "D" + i + (lang ? "CN" : "EN");
    files.push(chosen);
    imports.push("import " + n + " from " + JSON.stringify(chosen) + ";");
    sources.push(
      (await readFile(chosen, "utf8"))
        .replaceAll("/backdrops/", "__AFT_BG__")
        .replaceAll("/media/field-notes.mp3", "__AFT_NOTE__"),
    );
    components.push(n);
  }
  demos.push(
    "[" +
      JSON.stringify([path, ...rest]) +
      ",[" +
      components.join(",") +
      "]," +
      JSON.stringify(sources) +
      "]",
  );
}
const styles = await readFile(resolve(import.meta.dirname, "style.css"), "utf8");
const shell = await readFile(resolve(import.meta.dirname, "app.jsx"), "utf8");
const code = imports.join("\n") + "\nconst demos=[" + demos.join(",") + "];\n" + shell;
const output = await build({
  stdin: { contents: code, loader: "tsx", resolveDir: docs },
  bundle: true,
  write: false,
  minify: true,
  jsx: "automatic",
  alias: { "@": docs },
  define: { "process.env.NODE_ENV": '"production"' },
});
const compiler = await compile('@import "tailwindcss";\n@import "./styles.css";\n', {
  base,
  onDependency() {},
});
const src = await readdir(base + "/src/ui");
const texts = await Promise.all(
  [
    ...files,
    ...src.filter((name) => name.match(/\.tsx?$/)).map((n) => base + "/src/ui/" + n),
  ].map((f) => readFile(f, "utf8")),
);
const scanner = new Scanner({ sources: [] });
const classes = scanner.scanFiles(
  [...texts, shell].map((content) => ({ content, extension: "tsx" })),
);
let css = compiler.build(classes);
let js = output.outputFiles[0].text;
const data = async (f, m) => "data:" + m + ";base64," + (await readFile(f)).toString("base64");
const inline = async (path, file, mime) => {
  const uri = await data(file, mime);
  const anchor = '"' + path + '"';
  if (!js.includes(anchor)) throw new Error(path);
  js = js.replaceAll(anchor, '"' + uri + '"');
};
for (let item of JSON.parse(await readFile(base + "/assets/backdrops.json", "utf8"))
  .backdrops) {
  let path = "/backdrops/" + item.id + "/wide-1200.webp";
  if (js.includes('"' + path + '"')) {
    let outfile = docs + "/public" + path;
    if (
      await access(outfile).then(
        () => true,
        () => false,
      )
    )
      await inline(path, outfile, "image/webp");
    else await inline(path, base + "/assets/" + item.source, "image/jpeg");
  }
}
await inline("/media/field-notes.mp3", docs + "/public/media/field-notes.mp3", "audio/mpeg");
js = js
  .replaceAll("__AFT_BG__", "/backdrops/")
  .replaceAll("__AFT_NOTE__", "/media/field-notes.mp3");
let licenses = "";
for (const file of [
  base + "/LICENSE",
  base + "/NOTICE.md",
  base + "/../icons/dist/LICENSE.txt",
  ...[
    "react",
    "react-dom",
    "@base-ui/react",
    "react-day-picker",
    "clsx",
    "motion",
    "tailwind-merge",
  ].map((f) => base + "/node_modules/" + f + "/LICENSE"),
]) {
  try {
    licenses +=
      "\n" +
      file.split("/").slice(-2).join("/") +
      "\n" +
      (await readFile(file, "utf8")).replaceAll("--", "—");
  } catch {}
}
const html =
  '<!doctype html><html lang="zh"><head><link rel="icon" href="data:,"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><title>Sunbeam · 组件交互台</title><style>' +
  css +
  styles +
  '</style></head><body><div id="root"></div><script>' +
  js.replaceAll("</script", "<\\/script") +
  "</script><!--" +
  licenses +
  "--></body></html>";
await writeFile(resolve(dist, "workbench.html"), html);
console.log(html.length, "bytes", list.length, "demos");
