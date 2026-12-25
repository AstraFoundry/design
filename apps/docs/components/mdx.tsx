import { Hash } from "@astrafoundry/icons/hash";
import {
  GlossaryTerm,
  LinkPreview,
  TableBody,
  TableHeader,
  TableRow,
} from "@astrafoundry/design/ui";
import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { ComponentProps } from "react";
import type { DocsLang } from "@/lib/lang";
import { resolveLinkPreview } from "@/lib/link-previews";
import { CodeBlock } from "./code-block";
import { Demo, type DemoProps } from "./demo";
import { DoDont } from "./do-dont";
import { KeyTable } from "./key-table";
import {
  Callout,
  MdxTable,
  MdxTableCell,
  MdxTableHead,
  Step,
  Steps,
  TypeTable,
} from "./mdx-parts";
import { MotionTable } from "./motion-table";
import { TokenSwatches } from "./token-swatches";

function Heading({
  as: Tag,
  id,
  children,
  ...rest
}: ComponentProps<"h2"> & { as: "h2" | "h3" }) {
  return (
    <Tag id={id} className="group" {...rest}>
      {children}
      {id ? (
        <a
          href={`#${id}`}
          aria-label={typeof children === "string" ? `#${children}` : id}
          className="ms-2 inline-flex size-5 items-center justify-center rounded-sm align-middle text-faint no-underline opacity-0 transition-opacity duration-(--duration-press) group-hover:opacity-100 hover:text-foreground focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-ring"
        >
          <Hash aria-hidden className="size-3.5" />
        </a>
      ) : null}
    </Tag>
  );
}

function renderLink(
  { href = "", children, ...rest }: ComponentProps<"a">,
  lang: DocsLang = "zh",
) {
  const preview = resolveLinkPreview(href, lang);
  if (preview) {
    return (
      <LinkPreview
        href={href}
        title={preview.title}
        description={preview.description}
        site={preview.site}
        favicon={preview.favicon}
        showInlineFavicon={false}
        external={preview.external}
      >
        {children}
      </LinkPreview>
    );
  }
  return href.startsWith("/") || href.startsWith("#") || href.startsWith(".") ? (
    <Link href={href} {...rest}>
      {children}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}

function Pre(props: ComponentProps<"pre"> & { "data-title"?: string }) {
  return <CodeBlock {...props} />;
}

export function getMDXComponents(components?: MDXComponents, lang?: DocsLang) {
  return {
    h2: (props: ComponentProps<"h2">) => <Heading as="h2" {...props} />,
    h3: (props: ComponentProps<"h3">) => <Heading as="h3" {...props} />,
    a: (props: ComponentProps<"a">) => renderLink(props, lang),
    pre: Pre,
    table: MdxTable,
    thead: TableHeader,
    tbody: TableBody,
    tr: TableRow,
    th: MdxTableHead,
    td: MdxTableCell,
    Callout,
    Demo: (props: DemoProps) => <Demo lang={lang} {...props} />,
    DoDont,
    GlossaryTerm,
    KeyTable,
    LinkPreview,
    MotionTable,
    Step,
    Steps,
    TokenSwatches,
    TypeTable,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
