import { categories, items } from "@astrafoundry/design/icons/_catalog";
import { ArrowRight } from "@astrafoundry/design/icons/arrow-right";
import { Backdrop } from "@astrafoundry/design/mock";
import { Container, LinkButton } from "@astrafoundry/design/ui";
import type { Metadata } from "next";
import Link from "next/link";
import { DirectoryIndex } from "@/components/home/directory-index";
import { FoundationsBand } from "@/components/home/foundations-band";
import { HeroReel } from "@/components/home/hero-reel";
import { IconsPreviewBand } from "@/components/home/icons-preview-band";
import { InstallCommand } from "@/components/home/install-command";
import { Showcase } from "@/components/home/showcase";
import { UI } from "@/lib/i18n-ui";
import { toLang } from "@/lib/lang";
import { buildPageMetadata } from "@/lib/seo";
import { siteName } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return buildPageMetadata({
    lang,
    path: "/",
    title: siteName,
    description: UI[lang].metaDescription,
    ogKey: "home",
    type: "website",
    isHome: true,
  });
}

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  const lang = toLang(raw);
  const t = UI[lang];

  return (
    <main className="flex flex-1 flex-col">
      {/* Hero: 5/7 split on a real Sunbeam Backdrop photograph.
          Left typographic column sits over a restrained --scrim (<=55%) with
          title -> install command -> actions; right column hosts the looping
          HeroReel stage. ONE yellow accent in the viewport: primary LinkButton. */}
      <section className="px-4 pt-4 sm:px-6">
        <Container
          size="wide"
          className="relative overflow-hidden rounded-continuous-3xl px-0 sm:px-0 lg:rounded-continuous-stage"
        >
          <Backdrop id="gladiolus" priority />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 lg:hidden"
            style={{
              background:
                "linear-gradient(180deg, color-mix(in srgb, var(--scrim) 55%, transparent) 0%, color-mix(in srgb, var(--scrim) 50%, transparent) 52%, transparent 82%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden lg:block"
            style={{
              background:
                "linear-gradient(100deg, color-mix(in srgb, var(--scrim) 55%, transparent) 0%, color-mix(in srgb, var(--scrim) 50%, transparent) 38%, color-mix(in srgb, var(--scrim) 28%, transparent) 54%, transparent 80%)",
            }}
          />

          <div className="relative grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-10 lg:p-12 xl:gap-12 xl:p-14">
            <div className="dark flex flex-col gap-6 lg:col-span-5 lg:gap-7">
              <h1 className="font-display text-5xl leading-[1.04] font-normal tracking-tight text-substrate-hi sm:text-6xl lg:text-7xl">
                Sunbeam
              </h1>

              <InstallCommand lang={lang} />

              <div className="flex flex-wrap items-center gap-2.5">
                <LinkButton
                  as={Link}
                  href={`/${lang}/docs/components/button/`}
                  prefetch={false}
                  variant="primary"
                  size="lg"
                >
                  {t.homeBrowseComponents}
                  <ArrowRight aria-hidden className="size-4 rtl:rotate-180" />
                </LinkButton>
                <LinkButton
                  as={Link}
                  href={`/${lang}/docs/`}
                  prefetch={false}
                  variant="ghost"
                  size="lg"
                  className="border-substrate-hi/20 bg-scrim/45 text-substrate-hi hover:bg-scrim/55 hover:text-substrate-hi"
                >
                  {t.homeReadGuide}
                </LinkButton>
              </div>
            </div>

            <div className="lg:col-span-7">
              <HeroReel lang={lang} />
            </div>
          </div>
        </Container>
      </section>

      {/* Section 2: Interactive Component Studio */}
      <section className="py-16 sm:py-20">
        <Container size="wide">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl leading-tight font-normal text-foreground sm:text-4xl">
              {t.homeShowcaseTitle}
            </h2>
            <p className="mt-2.5 text-pretty text-muted-foreground">
              {t.homeShowcaseLead}
            </p>
          </div>
          <div className="mt-8">
            <Showcase lang={lang} />
          </div>
        </Container>
      </section>

      {/* Section 3: Foundations & Craft (open editorial layout) */}
      <section className="border-t border-border py-16 sm:py-20">
        <Container size="wide">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl leading-tight font-normal text-foreground sm:text-4xl">
              {t.homeFoundationsTitle}
            </h2>
            <p className="mt-2.5 text-pretty text-muted-foreground">
              {t.homeFoundationsLead}
            </p>
          </div>
          <FoundationsBand lang={lang} />
        </Container>
      </section>

      {/* Section 4: Sunbeam Icons Preview Band */}
      <section className="border-t border-border py-16 sm:py-20">
        <Container size="wide">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl leading-tight font-normal text-foreground sm:text-4xl">
              {t.homeIconsTitle}
            </h2>
            <p className="mt-2.5 text-pretty text-muted-foreground">
              {t.homeIconsLead}
            </p>
          </div>
          <IconsPreviewBand
            lang={lang}
            iconCount={items.length}
            categoryCount={categories.length}
          />
        </Container>
      </section>

      {/* Section 5: Complete Component & Foundation Directory */}
      <section className="border-t border-border py-16 pb-20 sm:py-20 sm:pb-24">
        <Container size="wide">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl leading-tight font-normal text-foreground sm:text-4xl">
              {t.homeDirectoryTitle}
            </h2>
            <p className="mt-2.5 text-pretty text-muted-foreground">
              {t.homeDirectoryLead}
            </p>
          </div>
          <DirectoryIndex lang={lang} />
        </Container>
      </section>
    </main>
  );
}
