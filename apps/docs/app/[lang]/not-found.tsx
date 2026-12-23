"use client";

import { ArrowLeft } from "@astrafoundry/design/icons/arrow-left";
import { Compass } from "@astrafoundry/design/icons/compass";
import { Container, Empty, LinkButton } from "@astrafoundry/design/ui";
import Link from "next/link";
import { useDocsLang } from "@/components/lang";
import { UI } from "@/lib/i18n-ui";

/** Localized 404 state rendered inside `[lang]/layout.tsx` for static export. */
export default function NotFound() {
  const lang = useDocsLang();
  const t = UI[lang];

  return (
    <main id="content" className="flex flex-1 items-center py-20 sm:py-28">
      <Container size="narrow" className="flex flex-col items-center">
        <p className="font-mono text-xs tracking-wider text-muted-foreground tabular-nums">
          404
        </p>
        <Empty
          className="pt-4"
          icon={<Compass aria-hidden />}
          title={
            <span className="block font-display text-3xl font-normal tracking-tight sm:text-4xl">
              {t.notFound}
            </span>
          }
          description={t.notFoundBody}
          action={
            <div className="flex flex-wrap items-center justify-center gap-2">
              <LinkButton as={Link} href={`/${lang}/`}>
                <ArrowLeft aria-hidden className="size-4 rtl:rotate-180" />
                {t.backHome}
              </LinkButton>
              <LinkButton as={Link} href={`/${lang}/docs/`} variant="secondary">
                {t.docs}
              </LinkButton>
            </div>
          }
        />
      </Container>
    </main>
  );
}
