import type { Metadata } from "next";
import { IconBrowser } from "@/components/icons/browser";
import { ICON_COPY } from "@/lib/icon-copy";
import { toLang } from "@/lib/lang";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const t = ICON_COPY[toLang((await params).lang)];
  return { title: t.icons, description: t.lead };
}

export default function IconsPage() {
  return <IconBrowser />;
}
