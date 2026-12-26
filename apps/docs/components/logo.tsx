import { Brand } from "@astrafoundry/design/ui";
import { siteName } from "@/lib/site";
import { slice } from "../../../packages/icons/skills/sunbeam-icons/scripts/brand.mjs";

export function SunbeamBrand() {
  return (
    <span className="inline-flex items-center gap-1.5 text-foreground">
      <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden className="size-6 shrink-0">
        <path d={slice} />
        <path d={slice} transform="rotate(180 50 50)" />
      </svg>
      <Brand label={siteName} hideMark />
    </span>
  );
}
