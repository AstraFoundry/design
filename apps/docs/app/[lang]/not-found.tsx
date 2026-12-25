import type { Metadata } from "next";
import { UI } from "@/lib/i18n-ui";
import { NotFoundView } from "./not-found-view";

export const metadata: Metadata = {
  title: "404",
  description: UI.en.notFoundBody,
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "404",
    description: UI.en.notFoundBody,
    images: [],
  },
  twitter: {
    card: "summary",
    title: "404",
    description: UI.en.notFoundBody,
    images: [],
  },
};

/** Localized 404 state rendered inside `[lang]/layout.tsx` for static export. */
export default function NotFound() {
  return <NotFoundView />;
}
