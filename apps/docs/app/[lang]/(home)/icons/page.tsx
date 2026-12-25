import type { Metadata } from "next";
import { UI } from "@/lib/i18n-ui";
import { toLang } from "@/lib/lang";
import { getOgImageAlt } from "@/lib/og-meta";
import { buildPageMetadata } from "@/lib/seo";
import { IconGallery } from "./gallery";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = toLang((await params).lang);
  const t = UI[lang];

  return buildPageMetadata({
    lang,
    path: "/icons/",
    title: t.iconsMetaTitle,
    description: t.iconsMetaDescription,
    ogImageAlt: getOgImageAlt("icons", lang),
    ogKey: "icons",
    type: "website",
  });
}

export default async function Page({ params }: Props) {
  return <IconGallery lang={toLang((await params).lang)} />;
}
