import type { Metadata } from "next";
import { toLang } from "@/lib/lang";
import { getOgImageAlt } from "@/lib/og-meta";
import { buildPageMetadata } from "@/lib/seo";
import { COPY } from "./copy";
import { AvatarStudio } from "./studio";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = toLang((await params).lang);
  const t = COPY[lang];

  return buildPageMetadata({
    lang,
    path: "/avatars/",
    title: t.title,
    description: t.description,
    ogDescription: t.ogDescription,
    ogImageAlt: getOgImageAlt("avatars", lang),
    ogKey: "avatars",
    type: "website",
  });
}

export default async function Page({ params }: Props) {
  return <AvatarStudio lang={toLang((await params).lang)} />;
}
