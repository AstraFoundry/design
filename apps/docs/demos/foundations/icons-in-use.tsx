"use client";

import {
  Button,
  IconButton,
  Panel,
  Segmented,
  Sidebar,
  SidebarItem,
  SidebarSection,
} from "@astrafoundry/design/ui";
import {
  CalendarIcon,
  ChatIcon,
  ContrastIcon,
  DownloadIcon,
  FolderIcon,
  ImageIcon,
  SearchIcon,
  SettingsIcon,
} from "@astrafoundry/design/icons";
import { useState } from "react";

function Controls() {
  const [background, setBackground] = useState("theme");
  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary">
          <DownloadIcon aria-hidden />
          Download
        </Button>
        <IconButton label="Search">
          <SearchIcon aria-hidden />
        </IconButton>
        <IconButton label="Settings" variant="ghost">
          <SettingsIcon aria-hidden />
        </IconButton>
      </div>
      <Segmented
        label="Background"
        value={background}
        onValueChange={setBackground}
        options={[
          { value: "theme", label: "Theme", icon: <ContrastIcon aria-hidden /> },
          { value: "image", label: "Image", icon: <ImageIcon aria-hidden /> },
        ]}
      />
    </div>
  );
}

export default function IconsInUse() {
  return (
    <div className="grid w-full gap-6 [grid-template-columns:repeat(auto-fit,minmax(15rem,1fr))]">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium text-muted-foreground">Flat</p>
        <div
          data-material="flat"
          className="flex flex-col gap-4 rounded-continuous-tile p-2"
        >
          <Controls />
          <Sidebar aria-label="Workspace" className="h-auto w-full p-0">
            <SidebarSection>
              <SidebarItem href="#" icon={<FolderIcon aria-hidden />} current>
                Projects
              </SidebarItem>
              <SidebarItem href="#" icon={<ChatIcon aria-hidden />}>
                Messages
              </SidebarItem>
              <SidebarItem href="#" icon={<CalendarIcon aria-hidden />}>
                Schedule
              </SidebarItem>
            </SidebarSection>
          </Sidebar>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium text-muted-foreground">Raised</p>
        <Panel className="w-fit max-w-full">
          <Controls />
        </Panel>
      </div>
    </div>
  );
}
