"use client";

import { Avatar, AvatarGroup } from "@astrafoundry/design/ui";
import { AudioLines } from "@astrafoundry/icons/audio-lines";

const names = ["林溪", "周宁", "陈远", "石榴", "袁枚", "蓝山", "薄茶"];

export default function AvatarOverflow() {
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
          size="lg"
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
