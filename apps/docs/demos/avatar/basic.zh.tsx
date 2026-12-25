"use client";

import { useEffect, useState } from "react";
import { Avatar, AvatarGroup } from "@astrafoundry/design/ui";
import { avatarURL } from "@/lib/avatars";

const team = ["初夏", "知禾", "蓝山", "薄茶"];
const portraitCache = new Map<string, string>();

export default function AvatarBasicZh() {
  const [srcs, setSrcs] = useState<Record<string, string>>(() =>
    Object.fromEntries(portraitCache),
  );

  useEffect(() => {
    let cancelled = false;
    const missing = team.filter((name) => !portraitCache.has(name));
    if (missing.length === 0) return;

    const timer = window.setTimeout(() => {
      if (cancelled) return;
      const next: Record<string, string> = {};
      for (const name of missing) {
        const url = avatarURL(name, { size: 96, antialias: true });
        portraitCache.set(name, url);
        next[name] = url;
      }
      setSrcs((prev) => ({ ...prev, ...next }));
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="flex items-center gap-6">
      <div className="flex items-center gap-3">
        <Avatar name="初夏" src={srcs["初夏"]} size="sm" />
        <Avatar name="知禾" src={srcs["知禾"]} />
        <Avatar name="蓝山" src={srcs["蓝山"]} size="lg" />
      </div>
      <AvatarGroup
        label="审阅人"
        style={{ ["--avatar-cutout" as string]: "var(--canvas)" }}
      >
        {team.map((name) => (
          <Avatar key={name} name={name} src={srcs[name]} />
        ))}
      </AvatarGroup>
    </div>
  );
}
