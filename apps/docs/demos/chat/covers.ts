import flowers from "../../../../packages/web/assets/backdrops-ascii/source/pink-gladiolus.jpg";
import waves from "../../../../packages/web/assets/backdrops-ascii/source/ocean-reed.jpg";
import grasses from "../../../../packages/web/assets/backdrops-ascii/source/sunlit-canopy.jpg";
import meadow from "../../../../packages/web/assets/backdrops-ascii/source/wildflower-meadow.jpg";

function covers(zh: boolean) {
  return [
    {
      images: [
        {
          ...meadow,
          alt: zh ? "风吹过开满野花的草地" : "Wildflowers bending in a breeze",
        },
        {
          ...waves,
          alt: zh ? "阳光下银蓝色的海浪" : "Silver-blue waves catching the light",
        },
      ],
      description: zh
        ? "我用**斜向的笔触**画草地，用**细长的弧线**画海浪。两张画里的风都从左边吹来。"
        : "I used **diagonal strokes** for the meadow and **long arcs** for the waves. In both covers, the wind blows from the left.",
      caption: zh
        ? "第一张是**草地**，第二张是**海浪**。"
        : "**Meadow** on the left, **waves** on the right.",
      colors: [
        [zh ? "草地" : "Meadow", "#474B1F", "#FFF2C8"],
        [zh ? "海浪" : "Waves", "#C9D6DA", "#142B37"],
      ],
    },
    {
      images: [
        {
          ...flowers,
          alt: zh ? "风里摇曳的粉色剑兰" : "Pink gladioli swaying in the wind",
        },
        {
          ...grasses,
          alt: zh ? "阳光下随风弯曲的金色草穗" : "Golden seed heads bending in the sun",
        },
      ],
      description: zh
        ? "这组把视线拉近。第一张让**花瓣**掠过画面，第二张画**草穗**随风打旋。"
        : "A closer view this time. **Petals** sweep across one cover, and **seed heads** swirl across the other.",
      caption: zh
        ? "这组画的是**剑兰**和**草穗**。"
        : "**Gladioli** and **grasses** in close-up.",
      colors: [
        [zh ? "剑兰" : "Gladioli", "#EFAAA0", "#491C25"],
        [zh ? "草穗" : "Grasses", "#354928", "#F9EDC8"],
      ],
    },
  ];
}

export function paintRequested(text: string) {
  return /画|图片|生图|封面|一组|cover|draw|paint|image|pair|generate/i.test(text);
}

export function sampleReply(
  zh: boolean,
  text: string,
  model: string,
  tools: string[],
  pair: number,
  fileCount = 0,
) {
  const set = covers(zh)[pair];
  const table =
    /配色|表格|比较|对比|colou?r|palette|compare|table/i.test(text) ||
    tools.includes("table");
  const css = /CSS|代码|样式|code/i.test(text) || tools.includes("css");
  const images = paintRequested(text);
  const sections: string[] = [];
  if (fileCount) {
    sections.push(
      zh
        ? `已收到 ${fileCount} 个附件，文件只保存在当前页面。`
        : `I have ${fileCount === 1 ? "one attachment" : `${fileCount} attachments`} here in this tab.`,
    );
  }
  if (images) {
    sections.push(model === "Pico" ? set.description : set.caption);
  }
  if (table) {
    const header = zh ? "| 封面 | 底色 | 标题 |" : "| Cover | Base | Title |";
    const rows = set.colors.map(
      ([name, base, title]) => `| ${name} | \`${base}\` | \`${title}\` |`,
    );
    if (model === "Pico")
      sections.push(
        zh
          ? "把标题放在一块**纯色底**上，两张封面都能看清字。"
          : "Use a **solid background** behind the title so it stays legible on both covers.",
      );
    sections.push([header, "| --- | --- | --- |", ...rows].join("\n"));
  }
  if (css) {
    if (model === "Pico")
      sections.push(
        zh
          ? "两张封面共用一个 `.cover` 类，第二张再加 `.alt`。"
          : "Use `.cover` for both designs and add `.alt` to the second.",
      );
    const [first, second] = set.colors;
    sections.push(
      [
        "```css",
        ".cover {",
        `  color: ${first[2]};`,
        `  background: ${first[1]};`,
        "}",
        ".cover.alt {",
        `  color: ${second[2]};`,
        `  background: ${second[1]};`,
        "}",
        "```",
      ].join("\n"),
    );
  }
  if (!sections.length) {
    sections.push(
      zh
        ? "我可以为《风的形状》**再画一组封面**，也可以把这组的配色整理成表格或 CSS。想先看哪个？"
        : "I can **paint another pair** for *The Shape of Wind*, compare the palettes or write the CSS. Which would you like?",
    );
  }
  return {
    model,
    pair,
    markdown: sections.join("\n\n"),
    images: images ? set.images : undefined,
  };
}
