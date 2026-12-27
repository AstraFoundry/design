"use client";

import { SiteFooterShell, type FooterColumn } from "@astrafoundry/design/ui";
import Link from "next/link";
import type { ReactNode } from "react";
import { UI } from "@/lib/i18n-ui";
import { gitHubUrl } from "@/lib/site";
import { useDocsLang } from "../lang";
import { SunbeamBrand } from "../logo";
import { DocsLocaleSwitch } from "./locale-switch";
import { ThemeSwitch } from "./theme-switch";

function FooterLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  if (/^https?:\/\//.test(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} prefetch={false} className={className}>
      {children}
    </Link>
  );
}

/**
 * Shared site footer built on Sunbeam's native `SiteFooterShell`: quiet brand
 * statement, four balanced link columns, and a hairline legal row with
 * locale and theme controls.
 */
export function DocsFooter({ className }: { className?: string }) {
  const lang = useDocsLang();
  const t = UI[lang];
  const zh = lang === "zh";

  const columns: readonly FooterColumn[] = [
    {
      title: t.foundations,
      links: [
        {
          label: zh ? "设计语言" : "Design language",
          href: `/${lang}/docs/foundations/language/`,
        },
        { label: zh ? "颜色" : "Color", href: `/${lang}/docs/foundations/color/` },
        {
          label: zh ? "字体" : "Typography",
          href: `/${lang}/docs/foundations/typography/`,
        },
        {
          label: zh ? "材质" : "Material",
          href: `/${lang}/docs/foundations/material/`,
        },
      ],
    },
    {
      title: t.components,
      links: [
        { label: "Button", href: `/${lang}/docs/components/button/` },
        { label: "Card", href: `/${lang}/docs/components/card/` },
        { label: "Dialog", href: `/${lang}/docs/components/dialog/` },
        { label: "Command", href: `/${lang}/docs/components/command/` },
      ],
    },
    {
      title: t.footerResources,
      links: [
        { label: t.icons, href: `/${lang}/icons/` },
        { label: t.avatars, href: `/${lang}/avatars/` },
        { label: zh ? "动效" : "Motion", href: `/${lang}/docs/foundations/motion/` },
        { label: zh ? "音效" : "Sounds", href: `/${lang}/docs/foundations/sounds/` },
        {
          label: zh ? "形状与间距" : "Shape & spacing",
          href: `/${lang}/docs/foundations/shape/`,
        },
        {
          label: zh ? "照片" : "Photographs",
          href: `/${lang}/docs/foundations/photographs/`,
        },
      ],
    },
    {
      title: t.footerProject,
      links: [
        { label: t.docs, href: `/${lang}/docs/` },
        { label: zh ? "文案" : "Copy", href: `/${lang}/docs/foundations/copy/` },
        {
          label: zh ? "给 Agent" : "For agents",
          href: `/${lang}/docs/foundations/agents/`,
        },
        { label: t.github, href: gitHubUrl },
      ],
    },
  ];

  return (
    <SiteFooterShell
      className={className}
      linkAs={FooterLink}
      brand={
        <Link
          href={`/${lang}/`}
          className="inline-flex w-fit items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <SunbeamBrand />
        </Link>
      }
      tagline={
        <span className="block max-w-[26ch] text-pretty">{t.footerTagline}</span>
      }
      columns={columns}
      legal={
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
          <p className="text-xs text-muted-foreground">{t.footerCopyright}</p>
          <div className="flex items-center gap-1">
            <DocsLocaleSwitch />
            <ThemeSwitch start="bottom-right" />
          </div>
        </div>
      }
    />
  );
}
