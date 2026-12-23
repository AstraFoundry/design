import { ScrollArea } from "@astrafoundry/design/ui";
import type * as PageTree from "fumadocs-core/page-tree";
import type { ReactNode } from "react";
import { DocsFooter } from "./footer";
import { DocsHeader } from "./header";
import { DocsSidebar } from "./sidebar";

/**
 * The docs frame: sticky header, sticky sidebar from `lg`, and the main
 * column with `DocsFooter` anchored cleanly at the bottom. All of it is
 * Sunbeam's flat chrome; only demos inside raise anything.
 */
export function DocsLayout({
  tree,
  children,
}: {
  tree: PageTree.Root;
  children: ReactNode;
}) {
  return (
    <>
      <DocsHeader tree={tree} />
      <div className="mx-auto flex w-full max-w-[90rem] flex-1">
        <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-64 shrink-0 border-e border-border lg:block">
          <ScrollArea className="h-full">
            <DocsSidebar tree={tree} className="h-auto w-full overflow-visible py-6" />
          </ScrollArea>
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="min-w-0 flex-1">{children}</div>
          <DocsFooter className="mt-auto" />
        </div>
      </div>
    </>
  );
}
