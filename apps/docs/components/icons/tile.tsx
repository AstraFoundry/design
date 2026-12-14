import type { CatalogIcon } from "@astrafoundry/design/icons/catalog";
import Link from "next/link";
import type { ReactNode } from "react";
import type { DocsLang } from "@/lib/lang";

/** One icon in a grid: the icon at the chosen size over its name, a link to its page. */
export function IconTile({
  icon,
  lang,
  size,
}: {
  icon: CatalogIcon;
  lang: DocsLang;
  size: number;
}) {
  const { name, zh, Icon } = icon;
  return (
    <li>
      <Link
        href={`/${lang}/icons/${name}/`}
        title={`${name} · ${zh}`}
        className="group flex h-24 flex-col items-center justify-center gap-3 rounded-continuous-xl text-foreground transition-colors duration-(--duration-press) hover:bg-flat-face focus-visible:outline-2 focus-visible:outline-ring"
      >
        <Icon size={size} aria-hidden />
        <span className="max-w-full truncate px-2 font-mono text-[11px] text-muted-foreground group-hover:text-foreground">
          {name}
        </span>
      </Link>
    </li>
  );
}

/** The grid icon tiles sit in. */
export function IconGrid({ children }: { children: ReactNode }) {
  return (
    <ul className="grid gap-1 [grid-template-columns:repeat(auto-fill,minmax(5.5rem,1fr))] sm:[grid-template-columns:repeat(auto-fill,minmax(7rem,1fr))]">
      {children}
    </ul>
  );
}
