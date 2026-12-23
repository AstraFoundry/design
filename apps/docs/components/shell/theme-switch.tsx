"use client";

import { ActionSwapIcon } from "@astrafoundry/design/beui/motion/action-swap";
import {
  useThemeToggle,
  type RectStart,
} from "@astrafoundry/design/beui/motion/theme-toggle";
import { Moon } from "@astrafoundry/design/icons/moon";
import { Sun } from "@astrafoundry/design/icons/sun";
import { IconButton, Tooltip } from "@astrafoundry/design/ui";
import { UI } from "@/lib/i18n-ui";
import { useDocsLang } from "../lang";

/**
 * Light / dark switch powered by Sunbeam's `useThemeToggle`, expanding a
 * circular View Transition reveal from `start` (matching Arion's landing page).
 * Uses `IconButton` directly so `Tooltip`'s merged `onClick` never overrides
 * `ThemeToggle`'s internal handler.
 */
export function ThemeSwitch({
  className,
  start = "top-right",
}: {
  className?: string;
  start?: RectStart;
}) {
  const t = UI[useDocsLang()];
  const { isDark, mounted, toggle } = useThemeToggle({
    variant: "circle",
    start,
  });
  const label = mounted && isDark ? t.themeToLight : t.themeToDark;

  return (
    <Tooltip content={label}>
      <IconButton
        label={label}
        variant="ghost"
        size="sm"
        className={className}
        onClick={toggle}
      >
        {mounted ? (
          <ActionSwapIcon
            value={isDark ? "dark" : "light"}
            animation="blur"
            className="size-[18px]"
          >
            {isDark ? (
              <Sun aria-hidden className="size-[18px]" />
            ) : (
              <Moon aria-hidden className="size-[18px]" />
            )}
          </ActionSwapIcon>
        ) : (
          <span className="size-[18px]" aria-hidden />
        )}
      </IconButton>
    </Tooltip>
  );
}
