import { categories, items } from "@astrafoundry/design/icons/_catalog";
import { ArrowRight } from "@astrafoundry/design/icons/arrow-right";
import { Backdrop } from "@astrafoundry/design/mock";
import { Container, LinkButton } from "@astrafoundry/design/ui";
import Link from "next/link";
import { Fragment } from "react";
import { DirectoryIndex } from "@/components/home/directory-index";
import { FoundationsBand } from "@/components/home/foundations-band";
import { HeroWorkbench } from "@/components/home/hero-workbench";
import { IconsPreviewBand } from "@/components/home/icons-preview-band";
import { InstallCommand } from "@/components/home/install-command";
import { Showcase } from "@/components/home/showcase";
import { UI } from "@/lib/i18n-ui";
import { toLang } from "@/lib/lang";

const HERO_COPY = {
  zh: {
    titleParts: ["清晰，", "明快，", "精确。"],
    titleSep: "",
    lead: "AstraFoundry 的设计系统。基于 Base UI 提供 60 多个组件，区分平面与浮起两种材质，交互在 100ms 内给出反馈。",
  },
  en: {
    titleParts: ["Clear,", "quick,", "and exact."],
    titleSep: " ",
    lead: "AstraFoundry's design system: over 60 Base UI components with flat and raised materials and feedback within 100ms.",
  },
} as const;

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  const lang = toLang(raw);
  const t = UI[lang];
  const hero = HERO_COPY[lang];

  return (
    <main className="flex flex-1 flex-col">
      {/* Hero: 12-col split on a real Sunbeam Backdrop photograph.
          Left typographic column sits over a restrained --scrim (<=55%);
          right column is the single solid crisp focus surface.
          ONE yellow accent in the viewport: the primary LinkButton. */}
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
                "linear-gradient(100deg, color-mix(in srgb, var(--scrim) 55%, transparent) 0%, color-mix(in srgb, var(--scrim) 52%, transparent) 50%, color-mix(in srgb, var(--scrim) 34%, transparent) 66%, transparent 92%)",
            }}
          />

          <div className="relative grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
            <div className="dark flex flex-col gap-6 lg:col-span-7">
              <div className="flex flex-col gap-4">
                <h1 className="font-display text-4xl leading-[1.08] font-normal text-balance text-substrate-hi sm:text-5xl lg:text-6xl">
                  {hero.titleParts.map((part, i) => (
                    <Fragment key={part}>
                      {i > 0 ? hero.titleSep : null}
                      <span className="whitespace-nowrap">{part}</span>
                    </Fragment>
                  ))}
                </h1>
                <p className="max-w-xl text-base leading-relaxed text-pretty text-substrate-ink sm:text-lg">
                  {hero.lead}
                </p>
              </div>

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

              <InstallCommand lang={lang} />
            </div>

            <div className="lg:col-span-5">
              <HeroWorkbench lang={lang} />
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
