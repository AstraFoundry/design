"use client";

import { IconButton, Panel, Segmented, Tooltip } from "@astrafoundry/design/ui";
import { Layers } from "@astrafoundry/icons/layers";
import { Moon } from "@astrafoundry/icons/moon";
import { RotateCcw } from "@astrafoundry/icons/rotate-ccw";
import { Square } from "@astrafoundry/icons/square";
import { Sun } from "@astrafoundry/icons/sun";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { UI } from "@/lib/i18n-ui";
import { CodeActions, CodeBlock } from "./code-block";
import { useDocsLang } from "./lang";

const WrapContext = createContext(false);

/** The code view of a demo: flush in its card, wrapped as its toolbar says. */
export function DemoCode(props: ComponentProps<"pre">) {
  return (
    <CodeBlock variant="flush" actions="none" wrap={useContext(WrapContext)} {...props} />
  );
}

export interface DemoFrameProps {
  children: ReactNode;
  /** The highlighted source, rendered on the server. */
  code: ReactNode;
  /** The plain source, for the copy button. */
  source: string;
  /** Show a replay button: the demo plays something when it appears. */
  replay?: boolean;
  /** Show a flat/raised switch: the demo is set on the page or in a Panel. */
  material?: boolean;
  /** Which material to start with. */
  defaultMaterial?: "flat" | "raised";
  /** Center the demo, or start it at the top left. */
  align?: "center" | "start";
  /** Minimum height of the stage, in px. */
  height?: number;
}

/**
 * A live demo: the stage, a toolbar to switch to the code, flip the stage
 * to the other scheme, set it in a raised panel, and replay it.
 *
 * The stage uses `Panel` with `scheme` so Base UI popups portaled to `body`
 * inherit the preview frame's color scheme.
 */
export function DemoFrame({
  children,
  code,
  source,
  replay = false,
  material = false,
  defaultMaterial = "flat",
  align = "center",
  height = 240,
}: DemoFrameProps) {
  const t = UI[useDocsLang()];
  const [view, setView] = useState<"preview" | "code">("preview");
  const [dark, setDark] = useState<boolean | null>(null);
  const [layer, setLayer] = useState(defaultMaterial);
  const [key, setKey] = useState(0);
  const [wrap, setWrap] = useState(false);

  // The page's scheme, read on the client; the stage can show the other one.
  const [pageDark, setPageDark] = useState(false);
  useEffect(() => {
    const read = () => setPageDark(document.documentElement.classList.contains("dark"));
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  const showsDark = dark ?? pageDark;
  // Keep the same provider while toggling a preview so its draft and history survive.
  const scheme = showsDark ? "dark" : "light";
  const stage = (
    <div
      key={key}
      className={
        align === "center"
          ? "flex flex-wrap items-center justify-center gap-4"
          : "flex flex-col items-start gap-4"
      }
    >
      {children}
    </div>
  );

  return (
    <div className="not-prose prose-isolate my-6 overflow-hidden rounded-continuous-2xl border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-2">
        <Segmented
          label={t.demoView}
          value={view}
          onValueChange={setView}
          options={[
            { value: "preview", label: t.preview },
            { value: "code", label: t.code },
          ]}
        />
        <div className="flex items-center gap-1">
          {view === "code" ? (
            <CodeActions wrap={wrap} onWrapChange={setWrap} getText={() => source} />
          ) : (
            <>
              {material ? (
                <Segmented
                  label={t.demoMaterial}
                  value={layer}
                  onValueChange={setLayer}
                  iconOnly
                  options={[
                    { value: "flat", label: t.demoFlat, icon: <Square aria-hidden /> },
                    {
                      value: "raised",
                      label: t.demoRaised,
                      icon: <Layers aria-hidden />,
                    },
                  ]}
                />
              ) : null}
              {replay ? (
                <Tooltip content={t.demoReplay}>
                  <IconButton
                    label={t.demoReplay}
                    variant="ghost"
                    size="sm"
                    onClick={() => setKey((k) => k + 1)}
                  >
                    <RotateCcw aria-hidden />
                  </IconButton>
                </Tooltip>
              ) : null}
              <Tooltip content={showsDark ? t.demoPreviewLight : t.demoPreviewDark}>
                <IconButton
                  label={showsDark ? t.demoPreviewLight : t.demoPreviewDark}
                  variant="ghost"
                  size="sm"
                  aria-pressed={dark !== null}
                  className="aria-pressed:bg-flat-face-pressed aria-pressed:text-foreground"
                  onClick={() => {
                    const next = !showsDark;
                    setDark(next === pageDark ? null : next);
                  }}
                >
                  {showsDark ? <Sun aria-hidden /> : <Moon aria-hidden />}
                </IconButton>
              </Tooltip>
            </>
          )}
        </div>
      </div>
      {view === "preview" ? (
        <Panel
          material="flat"
          scheme={scheme}
          className="bg-dot-grid flex w-full items-center justify-center rounded-none border-0 bg-canvas p-6 text-foreground sm:p-8"
          style={{ minHeight: height }}
        >
          {material && layer === "raised" ? (
            <Panel material="raised" scheme={scheme} className="w-full max-w-xl p-5">
              {stage}
            </Panel>
          ) : (
            <div className="w-full">{stage}</div>
          )}
        </Panel>
      ) : (
        <WrapContext.Provider value={wrap}>{code}</WrapContext.Provider>
      )}
    </div>
  );
}
