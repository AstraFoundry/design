import { ArrowUpRight } from "@astrafoundry/icons/arrow-up-right";
import Link from "next/link";
import { UI } from "@/lib/i18n-ui";
import type { DocsLang } from "@/lib/lang";

interface DirectoryItem {
  slug: string;
  label: string;
}

interface DirectoryGroup {
  title: string;
  base: string;
  items: DirectoryItem[];
}

const FOUNDATIONS: Record<DocsLang, DirectoryItem[]> = {
  zh: [
    { slug: "language", label: "设计语言" },
    { slug: "color", label: "颜色" },
    { slug: "typography", label: "字体" },
    { slug: "material", label: "材质" },
    { slug: "shape", label: "形状与间距" },
    { slug: "motion", label: "动效" },
    { slug: "sounds", label: "音效" },
    { slug: "photographs", label: "照片" },
    { slug: "copy", label: "文案" },
    { slug: "agents", label: "给 Agent" },
  ],
  en: [
    { slug: "language", label: "Design language" },
    { slug: "color", label: "Color" },
    { slug: "typography", label: "Typography" },
    { slug: "material", label: "Material" },
    { slug: "shape", label: "Shape and spacing" },
    { slug: "motion", label: "Motion" },
    { slug: "sounds", label: "Sounds" },
    { slug: "photographs", label: "Photographs" },
    { slug: "copy", label: "Copy" },
    { slug: "agents", label: "For agents" },
  ],
};

const COMPONENT_GROUPS: {
  title: Record<DocsLang, string>;
  items: DirectoryItem[];
}[] = [
  {
    title: { zh: "操作", en: "Actions" },
    items: [
      { slug: "button", label: "Button" },
      { slug: "toggle", label: "Toggle" },
      { slug: "toggle-group", label: "ToggleGroup" },
      { slug: "segmented", label: "Segmented" },
      { slug: "toolbar", label: "Toolbar" },
      { slug: "kbd", label: "Kbd" },
      { slug: "spinner", label: "Spinner" },
    ],
  },
  {
    title: { zh: "表单", en: "Forms" },
    items: [
      { slug: "field", label: "Field" },
      { slug: "form", label: "Form" },
      { slug: "input", label: "Input" },
      { slug: "input-group", label: "InputGroup" },
      { slug: "textarea", label: "Textarea" },
      { slug: "number-field", label: "NumberField" },
      { slug: "otp-field", label: "OTPField" },
      { slug: "checkbox", label: "Checkbox" },
      { slug: "radio-group", label: "RadioGroup" },
      { slug: "switch", label: "Switch" },
      { slug: "slider", label: "Slider" },
      { slug: "select", label: "Select" },
      { slug: "combobox", label: "Combobox" },
      { slug: "autocomplete", label: "Autocomplete" },
      { slug: "calendar", label: "Calendar" },
      { slug: "date-picker", label: "DatePicker" },
    ],
  },
  {
    title: { zh: "浮层", en: "Overlays" },
    items: [
      { slug: "popover", label: "Popover" },
      { slug: "tooltip", label: "Tooltip" },
      { slug: "preview-card", label: "PreviewCard" },
      { slug: "menu", label: "Menu" },
      { slug: "context-menu", label: "ContextMenu" },
      { slug: "menubar", label: "Menubar" },
      { slug: "dialog", label: "Dialog" },
      { slug: "alert-dialog", label: "AlertDialog" },
      { slug: "drawer", label: "Drawer" },
      { slug: "toast", label: "Toast" },
      { slug: "command", label: "Command" },
    ],
  },
  {
    title: { zh: "导航", en: "Navigation" },
    items: [
      { slug: "tabs", label: "Tabs" },
      { slug: "accordion", label: "Accordion" },
      { slug: "collapsible", label: "Collapsible" },
      { slug: "breadcrumb", label: "Breadcrumb" },
      { slug: "pagination", label: "Pagination" },
      { slug: "navigation-menu", label: "NavigationMenu" },
      { slug: "sidebar", label: "Sidebar" },
      { slug: "scroll-area", label: "ScrollArea" },
    ],
  },
  {
    title: { zh: "展示", en: "Display" },
    items: [
      { slug: "panel", label: "Panel" },
      { slug: "card", label: "Card" },
      { slug: "alert", label: "Alert" },
      { slug: "badge", label: "Badge" },
      { slug: "avatar", label: "Avatar" },
      { slug: "progress", label: "Progress" },
      { slug: "skeleton", label: "Skeleton" },
      { slug: "separator", label: "Separator" },
      { slug: "table", label: "Table" },
      { slug: "empty", label: "Empty" },
      { slug: "beui", label: "beUI" },
    ],
  },
];

/** Open editorial directory matching content/docs/meta*.json verbatim. */
export function DirectoryIndex({ lang }: { lang: DocsLang }) {
  const t = UI[lang];
  const groups: DirectoryGroup[] = [
    {
      title: t.foundations,
      base: `/${lang}/docs/foundations`,
      items: FOUNDATIONS[lang],
    },
    ...COMPONENT_GROUPS.map((group) => ({
      title: group.title[lang],
      base: `/${lang}/docs/components`,
      items: group.items,
    })),
  ];

  return (
    <div className="mt-10 grid gap-x-8 gap-y-10 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-3">
      {groups.map((group) => (
        <div key={group.title} className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-2 border-b border-border pb-2">
            <h3 className="text-sm font-medium text-foreground">{group.title}</h3>
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              {group.items.length}
            </span>
          </div>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5">
            {group.items.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`${group.base}/${item.slug}/`}
                  prefetch={false}
                  className="group inline-flex items-center gap-1 rounded-sm text-sm text-muted-foreground transition-colors duration-(--duration-press) hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span className="truncate">{item.label}</span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-3 shrink-0 opacity-0 transition-opacity duration-(--duration-press) group-hover:opacity-70"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
