import type { ReactNode } from "react";
import { DocsFooter } from "@/components/shell/footer";
import { DocsHeader } from "@/components/shell/header";
import { toLang } from "@/lib/lang";
import { source } from "@/lib/source";

export default async function Layout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  const lang = toLang(raw);
  return (
    <div className="flex min-h-dvh flex-col">
      <DocsHeader tree={source.getPageTree(lang)} />
      <div className="flex flex-1 flex-col">{children}</div>
      <DocsFooter />
    </div>
  );
}
