"use client";

import { Avatar, AvatarGroup } from "@astrafoundry/design/ui";
import { AudioLines } from "@astrafoundry/icons/audio-lines";

const names = ["Nia", "Kai", "Elle", "Jax", "Theo", "June", "Milo"];

export default function AvatarOverflow() {
  return (
    <AvatarGroup
      label="Room members"
      maxVisible={4}
      overflowLabel={(n) => `Show ${n} more members`}
      collapseLabel="Collapse member list"
    >
      {names.map((name, i) => (
        <Avatar
          key={name}
          name={name}
          size="lg"
          status={
            i === 2
              ? { label: "Speaking", icon: <AudioLines /> }
              : i === 4
                ? { label: "Online", tone: "success" }
                : undefined
          }
        />
      ))}
    </AvatarGroup>
  );
}
