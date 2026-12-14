import { iconCatalog } from "@astrafoundry/design/icons/catalog";
import { highlight } from "fumadocs-core/highlight";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CodeBlock } from "@/components/code-block";
import { IconDetail } from "@/components/icons/detail";
import { goName, ICON_COPY, reactName } from "@/lib/icon-copy";
import { findIcon, readIconSvg } from "@/lib/icons";
import { toLang } from "@/lib/lang";

type Params = Promise<{ lang: string; name: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return iconCatalog.map(({ name }) => ({ name }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { lang, name } = await params;
  const icon = findIcon(name);
  if (!icon) return {};
  const t = ICON_COPY[toLang(lang)];
  return {
    title: `${name} · ${t.icons}`,
    description: `${icon.zh} · ${icon.tags.join(", ")}`,
  };
}

const code = (source: string, lang: string) =>
  highlight(source, {
    lang,
    themes: { light: "github-light", dark: "github-dark-default" },
    defaultColor: false,
    components: { pre: (props) => <CodeBlock wrap {...props} /> },
  });

export default async function IconPage({ params }: { params: Params }) {
  const { name } = await params;
  if (!findIcon(name)) notFound();
  const svg = await readIconSvg(name);
  const react = reactName(name);
  return (
    <IconDetail
      name={name}
      svg={svg}
      code={{
        react: await code(
          `import { ${react} } from "@astrafoundry/design/icons";\n\n<${react} size={20} aria-hidden />`,
          "tsx",
        ),
        go: await code(`ui.Icon(c, sunbeam.${goName(name)}).Size(20, 20)`, "go"),
        svg: await code(
          svg.replace(/><path/g, ">\n  <path").replace("</svg>", "\n</svg>"),
          "html",
        ),
      }}
    />
  );
}
