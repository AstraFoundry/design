import type { Metadata } from "next";
import { buildHomeMetadata } from "@/lib/seo";

export const metadata: Metadata = buildHomeMetadata("zh");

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
