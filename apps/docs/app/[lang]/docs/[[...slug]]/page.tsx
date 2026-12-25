import { findNeighbour } from "fumadocs-core/page-tree";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  ScrollArea,
} from "@astrafoundry/design/ui";
import { ArrowLeft } from "@astrafoundry/icons/arrow-left";
import { ArrowRight } from "@astrafoundry/icons/arrow-right";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMDXComponents } from "@/components/mdx";
import { Prose } from "@/components/prose";
import { DocsToc, MobileToc, TocList } from "@/components/shell/toc";
import { getDocsSection } from "@/lib/docs-meta";
import { UI } from "@/lib/i18n-ui";
import { toLang } from "@/lib/lang";
import { getOgImageAlt } from "@/lib/og-meta";
import { buildPageMetadata, getDocsOgKey } from "@/lib/seo";
import { source } from "@/lib/source";

type Params = Promise<{ lang: string; slug?: string[] }>;

export default async function Page({ params }: { params: Params }) {
  const { lang: raw, slug } = await params;
  const lang = toLang(raw);
  const t = UI[lang];
  const page = source.getPage(slug, lang);
  if (!page) notFound();
  const MDX = page.data.body;
  const toc = page.data.toc;
  const { previous, next } = findNeighbour(source.getPageTree(lang), page.url);
  const sectionKey = page.slugs[0];
  const section =
    sectionKey === "components"
      ? { label: t.components, href: `/${lang}/docs/components/button/` }
      : sectionKey === "foundations"
        ? { label: t.foundations, href: `/${lang}/docs/foundations/language/` }
        : null;

  return (
    <DocsToc toc={toc}>
      <div className="flex gap-10 px-5 py-10 sm:px-10 lg:py-12">
        <main id="content" className="mx-auto w-full min-w-0 max-w-3xl">
          <header className="border-b border-border pb-8">
            <Breadcrumb label={t.nav}>
              {page.slugs.length > 0 ? (
                <BreadcrumbItem>
                  <BreadcrumbLink render={<Link href={`/${lang}/docs/`} />}>
                    {t.docs}
                  </BreadcrumbLink>
                </BreadcrumbItem>
              ) : (
                <BreadcrumbItem>
                  <BreadcrumbLink render={<Link href={`/${lang}/`} />}>
                    Sunbeam
                  </BreadcrumbLink>
                </BreadcrumbItem>
              )}
              {section ? (
                <BreadcrumbItem>
                  <BreadcrumbLink render={<Link href={section.href} />}>
                    {section.label}
                  </BreadcrumbLink>
                </BreadcrumbItem>
              ) : null}
              <BreadcrumbItem>
                <BreadcrumbPage>{page.data.title}</BreadcrumbPage>
              </BreadcrumbItem>
            </Breadcrumb>
            <h1
              lang={/^[\x20-\x7E]+$/.test(page.data.title) ? "en" : undefined}
              className="mt-4 font-display text-3xl tracking-tight text-balance sm:text-[2.5rem] sm:leading-[1.15]"
            >
              {page.data.title}
            </h1>
            {page.data.description ? (
              <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-pretty text-muted-foreground sm:text-[17px] [&:is(:lang(zh),:lang(ja))]:max-w-[40ic]">
                {page.data.description}
              </p>
            ) : null}
          </header>
          <MobileToc toc={toc} className="mt-6 xl:hidden" />
          <Prose className="mt-8 lg:mt-10">
            <MDX components={getMDXComponents(undefined, lang)} />
          </Prose>
          <nav
            aria-label={`${t.previous} / ${t.next}`}
            className="mt-16 grid gap-3 border-t border-border pt-8 sm:grid-cols-2"
          >
            {[previous, next].map((item, index) =>
              item ? (
                <Link
                  key={item.url}
                  href={item.url}
                  className={
                    "group flex flex-col gap-1 rounded-continuous-2xl border border-border bg-card p-4 transition-colors duration-(--duration-press) hover:bg-flat-face focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring " +
                    (index === 1
                      ? "items-end text-end sm:col-start-2"
                      : "items-start text-start")
                  }
                >
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    {index === 0 ? (
                      <ArrowLeft aria-hidden className="size-3.5 rtl:rotate-180" />
                    ) : null}
                    {index === 0 ? t.previous : t.next}
                    {index === 1 ? (
                      <ArrowRight aria-hidden className="size-3.5 rtl:rotate-180" />
                    ) : null}
                  </span>
                  <span className="font-medium text-foreground">{item.name}</span>
                </Link>
              ) : (
                <span key={index} />
              ),
            )}
          </nav>
        </main>
        <aside className="sticky top-24 hidden h-fit w-52 shrink-0 xl:block">
          <ScrollArea viewportClassName="max-h-[calc(100dvh-8rem)] ps-3">
            <TocList toc={toc} />
          </ScrollArea>
        </aside>
      </div>
    </DocsToc>
  );
}

export function generateStaticParams() {
  return source.generateParams("slug", "lang");
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { lang: raw, slug } = await params;
  const lang = toLang(raw);
  const page = source.getPage(slug, lang);
  if (!page) notFound();
  const rel =
    page.slugs.length === 0 ? "/docs/" : `/docs/${page.slugs.join("/")}/`;
  const ogKey = getDocsOgKey(page.slugs);
  return buildPageMetadata({
    lang,
    path: rel,
    title: page.data.title,
    description: page.data.description ?? UI[lang].metaDescription,
    ogTitle: page.data.ogTitle,
    ogDescription: page.data.ogDescription,
    ogImageAlt: page.data.ogImageAlt ?? getOgImageAlt(ogKey, lang),
    ogKey,
    type: page.slugs.length === 0 ? "website" : "article",
    section: getDocsSection(page.slugs, lang),
  });
}
