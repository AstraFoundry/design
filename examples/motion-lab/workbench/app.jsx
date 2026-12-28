import { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { LangProvider } from "@/components/lang";
import { SunbeamBrand } from "@/components/logo";
import {
  IconButton,
  Button,
  Panel,
  Segmented,
  SegmentThumb,
} from "@astrafoundry/design/ui";
import { Moon } from "@astrafoundry/icons/moon";
import { Sun } from "@astrafoundry/icons/sun";
import { RotateCcw } from "@astrafoundry/icons/rotate-ccw";
import { Code } from "@astrafoundry/icons/code";
import { Copy } from "@astrafoundry/icons/copy";
import { Search } from "@astrafoundry/icons/search";
import { X } from "@astrafoundry/icons/x";
function Example({ entry, index, lang, open, wide, material }) {
  const [version, setVersion] = useState(0);
  const [[id, group, api, zh, en, helpZh, helpEn], components, sources] = entry;
  const cn = lang === "zh";
  const Widget = components[Number(cn)];
  const title = cn ? zh : en;
  const reset = cn ? "重置" : "Reset";
  const code = cn ? "示例代码" : "Example code";
  return (
    <article data-id={id} className={wide ? "span" : undefined}>
      <Panel material={material} className="sample">
        <header className="sample-header">
          <h2 className="material-text">{title}</h2>
          <div className="buttons">
            <IconButton
              label={reset + " " + title}
              title={reset}
              variant="secondary"
              size="sm"
              onClick={() => setVersion((prev) => prev + 1)}
            >
              <RotateCcw aria-hidden />
            </IconButton>
            <IconButton
              label={title + " " + code}
              title={code}
              variant="secondary"
              size="sm"
              onClick={() => open({ name: title, code: sources[Number(cn)] })}
            >
              <Code aria-hidden />
            </IconButton>
          </div>
        </header>
        <small className="api material-text">{api}</small>
        <div className="sample-space">
          <Widget key={version} />
        </div>
        <footer className="sample-tip material-text">
          <span className="hint">{cn ? helpZh : helpEn}</span>
          <span className="sequence">{String(index + 1).padStart(2, "0")}</span>
        </footer>
      </Panel>
    </article>
  );
}
function Workbench() {
  const [lang, setLang] = useState("zh");
  const z = lang === "zh";
  const [dark, setDark] = useState(false);
  const [query, setQuery] = useState("");
  const [material, setMaterial] = useState("raised");
  const [group, setGroup] = useState(0);
  const [preview, setPreview] = useState(null);
  const [copied, setCopied] = useState(false);
  const modal = useRef(null),
    codeText = useRef(null),
    search = useRef(null);
  const groups = z
    ? ["全部", "数据", "媒体", "表单", "工作区"]
    : ["All", "Data", "Media", "Forms", "Workspace"];
  const title = z ? "组件交互台" : "Component workbench";
  const theme = z
    ? dark
      ? "切换浅色"
      : "切换深色"
    : dark
      ? "Light theme"
      : "Dark theme";
  const close = z ? "关闭" : "Close";
  const copy = z ? "复制代码" : "Copy code";
  const find = z ? "搜索名称或 API" : "Find a component or API";
  const list = demos
    .map(([row], i) => i)
    .filter(
      (i) =>
        (!group || group === demos[i][0][1]) &&
        demos[i][0]
          .join(" ")
          .toLocaleLowerCase()
          .includes(query.trim().toLocaleLowerCase()),
    );
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.classList.toggle("dark", dark);
    document.title = "Sunbeam · " + title;
  }, [lang, dark, title]);
  useEffect(() => {
    function onKey(e) {
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === "k" &&
        !modal.current?.open
      ) {
        e.preventDefault();
        search.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  async function doCopy() {
    try {
      await navigator.clipboard.writeText(preview.code);
      setCopied(true);
    } catch {
      const sel = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(codeText.current);
      sel.removeAllRanges();
      sel.addRange(range);
      if (document.execCommand("copy")) setCopied(true);
    }
  }
  return (
    <LangProvider lang={lang}>
      <div className="container-page">
        <header className="brand-line">
          <div className="wordmark" lang="en">
            <SunbeamBrand />
            <span className="sub-brand">AstraFoundry Design</span>
          </div>
          <div className="buttons">
            <Button
              size="sm"
              variant="ghost"
              className="font-[system-ui]"
              onClick={() => setLang(z ? "en" : "zh")}
            >
              {z ? "English" : "中文"}
            </Button>
            <IconButton
              size="sm"
              variant="secondary"
              label={theme}
              title={theme}
              onClick={() => setDark((v) => !v)}
            >
              {dark ? <Sun aria-hidden /> : <Moon aria-hidden />}
            </IconButton>
          </div>
        </header>
        <main>
          <div className="intro">
            <div>
              <h1>{title}</h1>
              <p>
                {z
                  ? "试用 21 组示例，切换材质，查看组件源码。"
                  : "Try 21 examples, switch materials and inspect the source code."}
              </p>
            </div>
            <div className="material-switch">
              <span>{z ? "控件材质" : "Material"}</span>
              <Segmented
                label={z ? "控件材质" : "Component material"}
                value={material}
                onValueChange={setMaterial}
                options={[
                  { value: "flat", label: z ? "平面" : "Flat" },
                  { value: "raised", label: z ? "浮起" : "Raised" },
                ]}
              />
            </div>
          </div>
          <div className="finder">
            <nav
              className="material-well"
              aria-label={z ? "按功能浏览" : "Browse examples"}
            >
              <SegmentThumb index={group} count={groups.length} className="-z-10" />
              {groups.map((name, g) => (
                <button
                  key={g}
                  type="button"
                  aria-label={name}
                  aria-pressed={group === g}
                  onClick={() => {
                    setGroup(g);
                    setQuery("");
                    window.scrollTo({ top: 0, behavior: "instant" });
                  }}
                >
                  {name === "Workspace" ? (
                    <>
                      Work<span className="max-[432px]:sr-only">space</span>
                    </>
                  ) : (
                    name
                  )}
                </button>
              ))}
            </nav>
            <div className="search-field material-field">
              <Search aria-hidden className="size-4" />
              <input
                type="search"
                ref={search}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setGroup(0);
                }}
                placeholder={find}
                aria-label={find}
              />
              <span className="counter" role="status">
                {list.length}
              </span>
            </div>
          </div>
          <div className="museum" data-single={list.length === 1 ? "1" : "0"}>
            {demos.map(
              (entry, i) =>
                list.includes(i) && (
                  <Example
                    material={material}
                    key={entry[0][0]}
                    index={i}
                    entry={entry}
                    lang={lang}
                    wide={entry[0][0] === "table/data-table" && list.length > 1}
                    open={(v) => {
                      setPreview(v);
                      setCopied(false);
                      modal.current.showModal();
                    }}
                  />
                ),
            )}
            {!list.length && (
              <div className="missing">
                {z ? "没有匹配的组件。" : "No matching components."}
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setQuery("");
                    setGroup(0);
                  }}
                >
                  {z ? "显示全部" : "Show all"}
                </Button>
              </div>
            )}
          </div>
        </main>
        <footer className="tail">
          <span>
            {z ? "文件与语音仅在本地处理。" : "Files and audio stay on this device."}
          </span>
          <button onClick={() => window.scrollTo({ top: 0 })}>
            {z ? "回到顶部 ↑" : "Back to top ↑"}
          </button>
        </footer>
      </div>
      <dialog
        className="source-window material-panel rounded-continuous-tile"
        data-material="raised"
        aria-label={z ? "示例代码" : "Example source"}
        ref={modal}
      >
        <div className="source-bar">
          <strong>{preview?.name}</strong>
          <div className="buttons">
            <Button size="sm" variant="primary" onClick={doCopy}>
              <Copy aria-hidden />
              {copied ? (z ? "已复制" : "Copied") : copy}
            </Button>
            <IconButton
              size="sm"
              variant="ghost"
              label={close}
              onClick={() => modal.current.close()}
            >
              <X aria-hidden />
            </IconButton>
          </div>
        </div>
        <pre tabIndex={0} ref={codeText}>
          <code>{preview?.code}</code>
        </pre>
      </dialog>
    </LangProvider>
  );
}
createRoot(document.querySelector("#root")).render(<Workbench />);
