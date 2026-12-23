import { toLang } from "@/lib/lang";
import { IconGallery } from "./gallery";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props) {
  return { title: (await params).lang === "zh" ? "图标" : "Icons" };
}
export default async function Page({ params }: Props) {
  return <IconGallery lang={toLang((await params).lang)} />;
}
