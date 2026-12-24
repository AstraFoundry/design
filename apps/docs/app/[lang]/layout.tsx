import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { toLang } from "@/lib/lang";
import { Providers } from "@/components/shell/providers";
import { display, mono, sans } from "@/lib/fonts";
import { i18n } from "@/lib/i18n";
import { UI } from "@/lib/i18n-ui";
import { getOgImagePath, OG_HEIGHT, OG_TYPE, OG_WIDTH } from "@/lib/seo";
import { siteName, siteOrg, siteOrgUrl, siteUrl } from "@/lib/site";
import "../global.css";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f5" },
    { media: "(prefers-color-scheme: dark)", color: "#14110f" },
  ],
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = toLang((await params).lang);
  const description = UI[lang].metaDescription;
  const ogUrl = `${siteUrl}${getOgImagePath(lang, "home")}`;

  return {
    metadataBase: new URL(siteUrl),
    title: { default: siteName, template: `%s · ${siteName}` },
    description,
    applicationName: siteName,
    authors: [{ name: siteOrg, url: siteOrgUrl }],
    creator: siteOrg,
    publisher: siteOrg,
    openGraph: {
      type: "website",
      siteName,
      locale: lang === "zh" ? "zh_CN" : "en_US",
      alternateLocale: [lang === "zh" ? "en_US" : "zh_CN"],
      title: siteName,
      description,
      images: [
        {
          url: ogUrl,
          width: OG_WIDTH,
          height: OG_HEIGHT,
          alt: siteName,
          type: OG_TYPE,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: siteName,
      description,
      images: [{ url: ogUrl, alt: siteName }],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function generateStaticParams() {
  return i18n.languages.map((lang) => ({ lang }));
}

export default async function LangLayout({
  params,
  children,
}: {
  params: Promise<{ lang: string }>;
  children: ReactNode;
}) {
  const lang = toLang((await params).lang);
  return (
    <html
      lang={lang === "zh" ? "zh-CN" : "en"}
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#content"
          className="sr-only z-50 rounded-full bg-foreground px-4 py-2 text-sm text-background focus:not-sr-only focus:fixed focus:top-3 focus:start-3"
        >
          {UI[lang].skip}
        </a>
        <Providers lang={lang}>{children}</Providers>
      </body>
    </html>
  );
}
