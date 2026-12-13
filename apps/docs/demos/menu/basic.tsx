"use client";

import {
  Button,
  Menu,
  MenuCheckboxItem,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuSubmenu,
  MenuSubmenuPopup,
  MenuSubmenuTrigger,
  MenuTrigger,
} from "@astrafoundry/design/ui";
import {
  ChevronDownIcon,
  CopyIcon,
  PencilIcon,
  ShareIcon,
  TrashIcon,
} from "@astrafoundry/design/icons";

export default function MenuBasic() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="secondary" />}>
        Actions <ChevronDownIcon aria-hidden className="size-4" />
      </MenuTrigger>
      <MenuPopup>
        <MenuItem shortcut="⌘R">
          <PencilIcon aria-hidden /> Rename
        </MenuItem>
        <MenuItem shortcut="⌘D">
          <CopyIcon aria-hidden /> Duplicate
        </MenuItem>
        <MenuSubmenu>
          <MenuSubmenuTrigger>
            <ShareIcon aria-hidden /> Share
          </MenuSubmenuTrigger>
          <MenuSubmenuPopup>
            <MenuItem>Copy link</MenuItem>
            <MenuItem>Invite people</MenuItem>
          </MenuSubmenuPopup>
        </MenuSubmenu>
        <MenuSeparator />
        <MenuGroup>
          <MenuGroupLabel>View</MenuGroupLabel>
          <MenuCheckboxItem defaultChecked>Show grid</MenuCheckboxItem>
          <MenuCheckboxItem>Snap to grid</MenuCheckboxItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuItem>
          <TrashIcon aria-hidden /> Move to trash
        </MenuItem>
      </MenuPopup>
    </Menu>
  );
}
