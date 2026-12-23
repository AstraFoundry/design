import type { Metadata } from "next";
import { UI } from "@/lib/i18n-ui";
import { toLang } from "@/lib/lang";
import { IconGallery } from "./gallery";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = toLang((await params).lang);
  const t = UI[lang];
  return {
    title: t.icons,
    description: t.iconsSubtitle,
  };
}

export default async function Page({ params }: Props) {
  return <IconGallery lang={toLang((await params).lang)} />;
}
