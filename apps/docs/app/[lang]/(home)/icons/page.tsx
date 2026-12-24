import { categories, items } from "@astrafoundry/design/icons/_catalog";
import type { Metadata } from "next";
import { UI } from "@/lib/i18n-ui";
import { toLang } from "@/lib/lang";
import { buildPageMetadata } from "@/lib/seo";
import { IconGallery } from "./gallery";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = toLang((await params).lang);
  const t = UI[lang];
  const counts = t.iconsCountFormat
    .replace("{icons}", items.length.toLocaleString("en-US"))
    .replace("{categories}", String(categories.length));

  return buildPageMetadata({
    lang,
    path: "/icons/",
    title: t.icons,
    description: `${counts} · ${t.iconsSubtitle}`,
    ogKey: "icons",
    type: "website",
  });
}

export default async function Page({ params }: Props) {
  return <IconGallery lang={toLang((await params).lang)} />;
}
