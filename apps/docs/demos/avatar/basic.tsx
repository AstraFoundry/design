"use client";

import { useEffect, useState } from "react";
import { Avatar, AvatarGroup } from "@astrafoundry/design/ui";
import { avatarURL } from "@/lib/avatars";

const team = ["Ada Lovelace", "Grace Hopper", "Alan Turing", "Katherine Johnson"];
const portraitCache = new Map<string, string>();

export default function AvatarBasic() {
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
        <Avatar name="Ada Lovelace" src={srcs["Ada Lovelace"]} size="sm" />
        <Avatar name="Grace Hopper" src={srcs["Grace Hopper"]} />
        <Avatar name="Alan Turing" src={srcs["Alan Turing"]} size="lg" />
      </div>
      <AvatarGroup
        label="Reviewers"
        style={{ ["--avatar-cutout" as string]: "var(--canvas)" }}
      >
        {team.map((name) => (
          <Avatar key={name} name={name} src={srcs[name]} />
        ))}
      </AvatarGroup>
    </div>
  );
}
