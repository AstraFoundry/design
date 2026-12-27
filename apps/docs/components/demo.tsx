import { readFile } from "node:fs/promises";
import path from "node:path";
import { highlight } from "fumadocs-core/highlight";
import { demos } from "@/demos";
import type { DocsLang } from "@/lib/lang";
import { DemoCode, DemoFrame, type DemoFrameProps } from "./demo-frame";

export interface DemoProps extends Omit<
  DemoFrameProps,
  "children" | "code" | "source" | "replay"
> {
  /** The demo's path under demos/, without the extension, as "button/variants". */
  name: keyof typeof demos;
  /** The page language; when "zh", prefers `<name>.zh.tsx` if present. */
  lang?: DocsLang;
}

/** A live demo and its source, read from demos/<name>.tsx at build time. */
export async function Demo({ name, lang, ...rest }: DemoProps) {
  const zhName = `${name}.zh` as keyof typeof demos;
  const activeName = lang === "zh" && zhName in demos ? zhName : name;
  const Component = demos[activeName];
  if (!Component) throw new Error(`Demo "${name}" is not registered in demos/index.ts`);
  const file = path.join(process.cwd(), "demos", `${activeName}.tsx`);
  const source = (await readFile(file, "utf8")).trim();
  // Replay is for demos that play something when they appear.
  const replay =
    /useEffect|setTimeout|useReply|useConversation|TextReveal|TextShimmer|ThinkingShimmer/.test(
      source,
    );
  return (
    <DemoFrame
      code={await highlight(source, {
        lang: "tsx",
        themes: { light: "github-light", dark: "github-dark-default" },
        defaultColor: false,
        components: { pre: (props) => <DemoCode {...props} /> },
      })}
      source={source}
      replay={replay}
      {...rest}
    >
      <Component />
    </DemoFrame>
  );
}
