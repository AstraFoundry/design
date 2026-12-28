"use client";

import { Avatar, AvatarGroup } from "@astrafoundry/design/ui";
import { useEffect, useState } from "react";
import { avatarURL } from "@/lib/avatars";
import { AudioLines } from "@astrafoundry/icons/audio-lines";

const names = ["Nia", "Kai", "Elle", "Jax", "Theo", "June", "Milo"];

let cached: string[] | undefined;

export default function AvatarOverflow() {
  const [portraits, setPortraits] = useState<string[]>([]);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      cached ??= names.map((name) => avatarURL(name, { size: 64, antialias: false }));
      setPortraits(cached);
    });
    return () => cancelAnimationFrame(frame);
  }, []);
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
          src={portraits[i]}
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
