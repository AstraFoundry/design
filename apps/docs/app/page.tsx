import type { Metadata } from "next";
import { UI } from "@/lib/i18n-ui";
import { absoluteUrl, getOgImagePath, OG_HEIGHT, OG_TYPE, OG_WIDTH } from "@/lib/seo";
import { siteName, siteUrl } from "@/lib/site";

const defaultUrl = absoluteUrl("/zh/");
const ogUrl = `${siteUrl}${getOgImagePath("zh", "home")}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteName,
  description: UI.zh.metaDescription,
  alternates: {
    canonical: defaultUrl,
    languages: {
      "zh-CN": absoluteUrl("/zh/"),
      en: absoluteUrl("/en/"),
      "x-default": defaultUrl,
    },
  },
  openGraph: {
    type: "website",
    siteName,
    locale: "zh_CN",
    alternateLocale: ["en_US"],
    url: defaultUrl,
    title: siteName,
    description: UI.zh.metaDescription,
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
    description: UI.zh.metaDescription,
    images: [{ url: ogUrl, alt: siteName }],
  },
};

/**
 * A static site has no middleware: the root sends the reader to Chinese.
 * The host's _redirects does this before any HTML loads; where it doesn't,
 * this page replaces itself before its first paint, keeping any query and
 * hash, so the reader never sees it. It loads no styles to wait on.
 */
const redirect = `location.replace("/zh/"+location.search+location.hash)`;

export default function Root() {
  return (
    <html lang="zh-CN">
      <head>
        <script dangerouslySetInnerHTML={{ __html: redirect }} />
        <noscript>
          <meta httpEquiv="refresh" content="0; url=/zh/" />
        </noscript>
      </head>
      <body>
        <noscript>
          <a href="/zh/">Sunbeam</a>
        </noscript>
      </body>
    </html>
  );
}
