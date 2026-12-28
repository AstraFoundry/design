"use client";

import { Avatar, AvatarGroup } from "@astrafoundry/design/ui";
import { useEffect, useState } from "react";
import { avatarURL } from "@/lib/avatars";
import { AudioLines } from "@astrafoundry/icons/audio-lines";

const names = ["林溪", "周宁", "陈远", "石榴", "袁枚", "蓝山", "薄茶"];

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
      label="房间成员"
      maxVisible={4}
      overflowLabel={(n) => `显示另外 ${n} 位成员`}
      collapseLabel="收起成员名单"
    >
      {names.map((name, i) => (
        <Avatar
          key={name}
          name={name}
          src={portraits[i]}
          status={
            i === 2
              ? { label: "发言中", icon: <AudioLines /> }
              : i === 4
                ? { label: "在线", tone: "success" }
                : undefined
          }
        />
      ))}
    </AvatarGroup>
  );
}
