"use client";

import { Sidebar, SidebarItem } from "@astrafoundry/design/ui";
import { Shapes } from "@astrafoundry/design/icons/shapes";
import type * as PageTree from "fumadocs-core/page-tree";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { UI } from "@/lib/i18n-ui";
import { useDocsLang } from "../lang";

const normalize = (url: string) => url.replace(/\/$/, "");

interface SidebarGroup {
  key: string;
  kind: "root" | "folder" | "separator";
  title?: ReactNode;
  items: PageTree.Item[];
}

function buildGroups(nodes: PageTree.Node[], prefix = "root"): SidebarGroup[] {
  const groups: SidebarGroup[] = [];
  let current: SidebarGroup = {
    key: `${prefix}-items`,
    kind: "root",
    items: [],
  };
  groups.push(current);

  nodes.forEach((node, idx) => {
    if (node.type === "separator") {
      current = {
        key: `${prefix}-sep-${idx}-${String(node.name ?? "")}`,
        kind: "separator",
        title: node.name,
        items: [],
      };
      groups.push(current);
    } else if (node.type === "page") {
      current.items.push(node);
    } else if (node.type === "folder") {
      const folderKey = `${prefix}-folder-${idx}-${String(node.name ?? "")}`;
      const childGroups = buildGroups(node.children, folderKey);
      const folderItems: PageTree.Item[] = node.index ? [node.index] : [];
      const firstChild = childGroups[0];
      if (firstChild && firstChild.kind === "root") {
        folderItems.push(...firstChild.items);
        childGroups.shift();
      }
      groups.push({
        key: folderKey,
        kind: "folder",
        title: node.name,
        items: folderItems,
      });
      groups.push(...childGroups);
      current = {
        key: `${folderKey}-after`,
        kind: "root",
        items: [],
      };
      groups.push(current);
    }
  });

  return groups.filter((group) => group.items.length > 0 || group.kind === "folder");
}

/**
 * The docs' side navigation built from the page tree: flat Sunbeam chrome,
 * distinct folder headings vs. muted section separators, a crisp ink active
 * indicator bar, and a cross-link to the icon library.
 */
export function DocsSidebar({
  tree,
  onNavigate,
  className,
}: {
  tree: PageTree.Root;
  onNavigate?: () => void;
  className?: string;
}) {
  const lang = useDocsLang();
  const t = UI[lang];
  const path = normalize(usePathname());
  const groups = buildGroups(tree.children);
  const iconsHref = `/${lang}/icons/`;
  const iconsActive = normalize(iconsHref) === path;

  // Scroll the active item into view only when it is outside the viewport.
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = ref.current;
    if (!nav) return;
    const active = nav.querySelector<HTMLElement>('[aria-current="page"]');
    if (!active) return;

    // Find the nearest vertically scrollable ancestor (ScrollArea viewport or drawer).
    let scroller: HTMLElement | null = active.parentElement;
    while (scroller) {
      const style = getComputedStyle(scroller);
      if (
        (style.overflowY === "auto" || style.overflowY === "scroll") &&
        scroller.scrollHeight > scroller.clientHeight
      ) {
        break;
      }
      scroller = scroller.parentElement;
    }
    const bounds = scroller?.getBoundingClientRect();
    const itemBounds = active.getBoundingClientRect();
    if (
      !bounds ||
      itemBounds.top < bounds.top + 8 ||
      itemBounds.bottom > bounds.bottom - 8
    ) {
      active.scrollIntoView({ block: "nearest" });
    }
  }, [path]);

  const itemClassName =
    "relative ps-3 pe-2.5 text-start " +
    "before:pointer-events-none before:absolute before:inset-y-1.5 before:start-0 before:w-0.5 before:rounded-full before:bg-foreground before:opacity-0 before:transition-opacity before:duration-(--duration-indicator) " +
    "aria-[current=page]:before:opacity-100";

  return (
    <Sidebar ref={ref} aria-label={t.nav} className={className}>
      {groups.map((group) => (
        <div
          key={group.key}
          className={
            group.kind === "folder"
              ? "flex flex-col gap-0.5 pt-2 first:pt-0"
              : group.kind === "separator"
                ? "flex flex-col gap-0.5 pt-2"
                : "flex flex-col gap-0.5"
          }
        >
          {group.title ? (
            group.kind === "folder" ? (
              <div className="px-3 pb-1 text-[13px] font-semibold text-foreground text-start">
                {group.title}
              </div>
            ) : (
              <div
                className={
                  "px-3 pt-1 pb-1 text-xs font-medium text-muted-foreground text-start " +
                  (lang === "zh" ? "tracking-normal" : "uppercase tracking-[0.06em]")
                }
              >
                {group.title}
              </div>
            )
          ) : null}
          {group.items.map((node) => (
            <SidebarItem
              key={node.url}
              href={node.url}
              current={normalize(node.url) === path}
              onClick={onNavigate}
              className={itemClassName}
              render={<Link href={node.url} prefetch={false} />}
            >
              {node.name}
            </SidebarItem>
          ))}
        </div>
      ))}

      <div className="mt-1 border-t border-border pt-3">
        <SidebarItem
          href={iconsHref}
          current={iconsActive}
          onClick={onNavigate}
          icon={<Shapes aria-hidden />}
          className={itemClassName}
          render={<Link href={iconsHref} prefetch={false} />}
        >
          {t.icons}
        </SidebarItem>
      </div>
    </Sidebar>
  );
}
