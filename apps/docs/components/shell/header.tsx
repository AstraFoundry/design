"use client";

import {
  Drawer,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
  IconButton,
  LinkButton,
  iconButtonClasses,
} from "@astrafoundry/design/ui";
import { Menu } from "@astrafoundry/icons/menu";
import type * as PageTree from "fumadocs-core/page-tree";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { UI } from "@/lib/i18n-ui";
import { gitHubUrl } from "@/lib/site";
import { useDocsLang } from "../lang";
import { SunbeamBrand } from "../logo";
import { DocsLocaleSwitch } from "./locale-switch";
import { DocsSearch, DocsSearchTrigger } from "./search";
import { DocsSidebar } from "./sidebar";
import { ThemeSwitch } from "./theme-switch";

function GitHubMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-[18px]" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

/**
 * The docs' header: opaque flat chrome with a bottom hairline when scrolled.
 * Shares one `DocsSearch` dialog across desktop and mobile triggers, and
 * always provides a mobile navigation drawer even when `tree` is omitted.
 */
export function DocsHeader({ tree }: { tree?: PageTree.Root }) {
  const lang = useDocsLang();
  const t = UI[lang];
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const normalized = path.replace(/\/$/, "");
  const homeHref = `/${lang}/`;
  const docsHref = `/${lang}/docs/`;
  const foundationsHref = `/${lang}/docs/foundations/language/`;
  const componentsHref = `/${lang}/docs/components/button/`;
  const iconsHref = `/${lang}/icons/`;
  const avatarsHref = `/${lang}/avatars/`;

  const inDocs = path.startsWith(`/${lang}/docs`);
  const inComponents = path.startsWith(`/${lang}/docs/components`);
  const inFoundations = path.startsWith(`/${lang}/docs/foundations`);
  const inIcons = path.startsWith(`/${lang}/icons`);
  const inAvatars = path.startsWith(`/${lang}/avatars`);
  const isHome = normalized === `/${lang}`;

  const nav = [
    { href: docsHref, label: t.docs, on: inDocs && !inComponents },
    { href: componentsHref, label: t.components, on: inComponents },
    { href: iconsHref, label: t.icons, on: inIcons },
    { href: avatarsHref, label: t.avatars, on: inAvatars },
  ];

  const mobileLinks = [
    { href: homeHref, label: lang === "zh" ? "首页" : "Home", on: isHome },
    {
      href: docsHref,
      label: t.docs,
      on: inDocs && !inFoundations && !inComponents,
    },
    { href: foundationsHref, label: t.foundations, on: inFoundations },
    { href: componentsHref, label: t.components, on: inComponents },
    { href: iconsHref, label: t.icons, on: inIcons },
    { href: avatarsHref, label: t.avatars, on: inAvatars },
  ];

  return (
    <header
      data-material="flat"
      className="sticky top-0 z-40 border-b border-border bg-background"
    >
      <div className="mx-auto flex h-14 max-w-[90rem] items-center gap-1 px-2 min-[375px]:gap-3 min-[375px]:px-4 sm:px-6">
        <Drawer side="left" open={menu} onOpenChange={setMenu}>
          <DrawerTrigger
            render={
              <IconButton
                label={menu ? t.closeMenu : t.openMenu}
                variant="ghost"
                size="sm"
                className={tree ? "lg:hidden" : "md:hidden"}
              />
            }
          >
            <Menu aria-hidden />
          </DrawerTrigger>
          <DrawerPopup closeLabel={t.closeMenu} className="gap-4 p-3 pt-12">
            <DrawerTitle className="sr-only">{t.nav}</DrawerTitle>
            <nav
              aria-label={t.docs}
              className={
                tree ? "flex flex-col gap-0.5 md:hidden" : "flex flex-col gap-0.5"
              }
            >
              {mobileLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={false}
                  aria-current={item.on ? "page" : undefined}
                  onClick={() => setMenu(false)}
                  className={
                    "flex h-9 items-center rounded-lg px-3 text-start text-sm text-muted-foreground transition-colors duration-(--duration-press) " +
                    "hover:bg-flat-face-hover hover:text-foreground " +
                    "focus-visible:outline-2 focus-visible:outline-ring " +
                    "aria-[current=page]:bg-flat-face-hover aria-[current=page]:font-medium aria-[current=page]:text-foreground"
                  }
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            {tree ? (
              <div className="border-t border-border pt-3">
                <DocsSidebar
                  tree={tree}
                  onNavigate={() => setMenu(false)}
                  className="h-auto w-full overflow-visible p-0"
                />
              </div>
            ) : null}
          </DrawerPopup>
        </Drawer>

        <Link
          href={homeHref}
          className="inline-flex shrink-0 items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <SunbeamBrand />
        </Link>

        <nav
          aria-label={t.docs}
          className="ms-4 hidden items-center gap-1 md:flex"
        >
          {nav.map((item) => (
            <LinkButton
              key={item.href}
              prefetch={false}
              href={item.href}
              variant="ghost"
              size="sm"
              aria-current={item.on ? "page" : undefined}
              className="aria-[current=page]:bg-flat-face-hover aria-[current=page]:font-medium aria-[current=page]:text-foreground"
              as={Link}
            >
              {item.label}
            </LinkButton>
          ))}
        </nav>

        <div className="ms-auto flex items-center min-[375px]:gap-1 sm:gap-2">
          <DocsSearchTrigger
            onClick={() => setSearchOpen(true)}
            className="hidden w-56 sm:flex md:max-lg:hidden"
          />
          <DocsSearchTrigger
            compact
            onClick={() => setSearchOpen(true)}
            className="sm:hidden md:max-lg:inline-flex"
          />
          <DocsSearch
            open={searchOpen}
            onOpenChange={setSearchOpen}
            hideTrigger
          />
          <DocsLocaleSwitch />
          <ThemeSwitch />
          <a
            href={gitHubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.github}
            className={iconButtonClasses("ghost", "sm")}
          >
            <GitHubMark />
          </a>
        </div>
      </div>
    </header>
  );
}
