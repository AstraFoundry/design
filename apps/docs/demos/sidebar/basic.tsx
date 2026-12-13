"use client";

import { Sidebar, SidebarItem, SidebarSection } from "@astrafoundry/design/ui";
import {
  FolderIcon,
  HomeIcon,
  InboxIcon,
  SettingsIcon,
} from "@astrafoundry/design/icons";

export default function SidebarBasic() {
  return (
    <div className="h-80 overflow-hidden rounded-2xl border border-border bg-background">
      <Sidebar aria-label="Workspace">
        <SidebarSection>
          <SidebarItem href="#" icon={<HomeIcon aria-hidden />} current>
            Home
          </SidebarItem>
          <SidebarItem href="#" icon={<InboxIcon aria-hidden />} badge="4">
            Inbox
          </SidebarItem>
        </SidebarSection>
        <SidebarSection title="Projects">
          <SidebarItem href="#" icon={<FolderIcon aria-hidden />}>
            Atlas
          </SidebarItem>
          <SidebarItem href="#" icon={<FolderIcon aria-hidden />}>
            Beacon
          </SidebarItem>
        </SidebarSection>
        <SidebarSection className="mt-auto">
          <SidebarItem href="#" icon={<SettingsIcon aria-hidden />}>
            Settings
          </SidebarItem>
        </SidebarSection>
      </Sidebar>
    </div>
  );
}
