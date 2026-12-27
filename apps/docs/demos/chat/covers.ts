import { samples } from "../agent/proof";
import { palette, type Artwork, type Layout } from "./press";

export type Reply = {
  model: string;
  markdown: string;
  layout: Layout;
  print?: boolean;
};

export function opening(zh: boolean, alternate = false): Reply {
  const [meadow, waves] = samples(zh);
  return {
    model: "Pico",
    layout: {
      title: zh ? "风的形状" : "The Shape of Wind",
      art: alternate ? meadow.src : waves.src,
      centered: false,
    },
    markdown: alternate
      ? zh
        ? "想让人一眼就看出风向，我会选**草地**。草叶全倒向一边，几朵野花又把视线拉了回来。"
        : "I'd pick **the meadow** if you want to show which way the wind blows. The grass leans in one direction and the flowers catch your eye."
      : zh
        ? "我会选**海浪**。水面上那几道亮线，刚好描出了风的形状。\n\n刊名放在左下角的暗处，别挡住浪尖。"
        : "I’d choose **the waves**. Light traces the wind on the water.\n\nSet the title low on the left, clear of the crests.",
  };
}

export async function respond(
  zh: boolean,
  text: string,
  files: File[],
  model: string,
  tools: string[],
  previous: Layout,
  alternate: boolean,
): Promise<Reply> {
  const [meadow, waves] = samples(zh);
  const photo = files.find((file) => file.type.startsWith("image/"));
  const table = /配色|取色|表格|比较|对比|colou?r|palette|compare|table/i.test(text);
  const css = /CSS|代码|样式|code/i.test(text);
  const choice = /海浪|海面|waves?|ocean/i.test(text)
    ? waves.src
    : /草地|草甸|meadow|grass/i.test(text)
      ? meadow.src
      : undefined;
  const art = photo ?? choice ?? previous.art;
  const quoted = text.match(/[《“"]([^》”"]+)[》”"]/u)?.[1];
  const action =
    /居中|左下|换版|做封面|排封面|换成|center|centre|bottom left|make a cover|use the/i.test(
      text,
    );
  const title = (
    quoted ||
    (action || table || css || /^(草地|海浪|waves?|meadow)$/i.test(text)
      ? ""
      : text.trim()) ||
    previous.title
  ).slice(0, 60);
  const centered = alternate
    ? !previous.centered
    : /居中|center|centre/i.test(text) ||
      (!/左下|bottom left/i.test(text) && previous.centered);
  const layout = { art, title, centered };
  const compact = model === "Pico Mini";
  const sections: string[] = [];
  const print = (!table && !css) || !!quoted || action;

  if (files.length && !photo) {
    return {
      model,
      layout: previous,
      markdown: zh
        ? "排封面需要一张图片。点加号，选「添加图片」就可以了。"
        : "I need a picture for the cover. Use the plus button and choose Add images.",
    };
  }
  if (print) {
    const position = zh
      ? centered
        ? "正中"
        : "左下角"
      : centered
        ? "in the center"
        : "at the bottom left";
    sections.push(
      zh
        ? `${compact ? "刊名" : "刊名用了白色衬线字，"}排在**${position}**。`
        : `I set the title **${position}**${compact ? "." : " in a white serif."}`,
    );
  }
  if (table || css || tools.length) {
    const sources: [string, Artwork][] = [
      [zh ? "草地" : "Meadow", meadow.src],
      [zh ? "海浪" : "Waves", waves.src],
    ];
    if (typeof art !== "string") sources.push([zh ? "上传图" : "Upload", art]);
    const colors = await Promise.all(
      sources.map(async ([label, src]) => [label, ...(await palette(src))]),
    );
    if (table || tools.includes("table")) {
      if (!compact)
        sections.push(
          zh
            ? "我从每张图里各取了一组**暗部和亮部**的平均色。可以用暗色做页底，亮色做装饰线。"
            : "I sampled the **shadows and highlights** in each image. Try the darker tone for the page and the lighter one for a rule.",
        );
      sections.push(
        [
          zh ? "| 图片 | 暗部 | 亮部 |" : "| Art | Shadows | Highlights |",
          "| --- | --- | --- |",
          ...colors.map(
            ([label, dark, light]) => `| ${label} | \`${dark}\` | \`${light}\` |`,
          ),
        ].join("\n"),
      );
    }
    if (css || tools.includes("css")) {
      if (!compact)
        sections.push(
          zh
            ? "在页面上加对应的类名，就能切换底色和装饰线。"
            : "Switch the class on the page to change the background and rule together.",
        );
      sections.push(
        [
          "```css",
          ...colors.map(([, dark, light], i) =>
            [
              `.${["meadow", "waves", "upload"][i]} {`,
              `  background: ${dark};`,
              `  border-top: 1px solid ${light};`,
              "}",
            ].join("\n"),
          ),
          "```",
        ].join("\n"),
      );
    }
  }
  return { model, markdown: sections.join("\n\n"), print, layout };
}
