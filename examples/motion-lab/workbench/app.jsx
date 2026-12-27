import { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { LangProvider } from "@/components/lang";
import { IconButton, Button, Segmented } from "@astrafoundry/design/ui";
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
    <article
      data-id={id}
      data-material={material}
      className={
        (wide ? "sample span" : "sample") + (material === "raised" ? " material-panel" : "")
      }
    >
      <header className="sample-header">
        <h2>{title}</h2>
        <div className="buttons">
          <IconButton
            label={reset + " " + title}
            title={reset}
            variant="ghost"
            size="sm"
            onClick={() => setVersion((prev) => prev + 1)}
          >
            <RotateCcw aria-hidden />
          </IconButton>
          <IconButton
            label={title + " " + code}
            title={code}
            variant="ghost"
            size="sm"
            onClick={() => open({ name: title, code: sources[Number(cn)] })}
          >
            <Code aria-hidden />
          </IconButton>
        </div>
      </header>
      <small className="api">{api}</small>
      <div className="sample-space">
        <Widget key={version} />
      </div>
      <footer className="sample-tip">
        <span className="hint">{cn ? helpZh : helpEn}</span>
        <span className="sequence">{String(index + 1).padStart(2, "0")}</span>
      </footer>
    </article>
  );
}
function Workbench() {
  const [lang, setLang] = useState("zh");
  const z = lang === "zh";
  const [dark, setDark] = useState(false);
  const [query, setQuery] = useState("");
  const [material, setMaterial] = useState("flat");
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
  const theme = z ? (dark ? "切换浅色" : "切换深色") : dark ? "Light theme" : "Dark theme";
  const close = z ? "关闭" : "Close";
  const copy = z ? "复制代码" : "Copy code";
  const find = z ? "搜索名称或 API" : "Find a component or API";
  const list = demos
    .map(([row], i) => i)
    .filter(
      (i) =>
        (!group || group === demos[i][0][1]) &&
        demos[i][0].join(" ").toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()),
    );
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.classList.toggle("dark", dark);
    document.title = "Sunbeam · " + title;
  }, [lang, dark, title]);
  useEffect(() => {
    function onKey(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && !modal.current?.open) {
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
          <div className="wordmark">
            <svg aria-hidden viewBox="0 0 100 100">
              <path
                d="M84 4H50C27 4 12 18 12 39C12 47 15 54 20 61L62 37C78 28 84 19 84 4Z"
                transform="translate(-0.7 -1.3)"
              />
              <path
                d="M84 4H50C27 4 12 18 12 39C12 47 15 54 20 61L62 37C78 28 84 19 84 4Z"
                transform="rotate(180 50 50) translate(-0.7 -1.3)"
              />
            </svg>
            <span>Sunbeam</span>
            <span className="sub-brand">AstraFoundry Design</span>
          </div>
          <div className="buttons">
            <Button size="sm" variant="ghost" onClick={() => setLang(z ? "en" : "zh")}>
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
                  ? "21 组交互示例，可查看代码或单独重置。文件与语音在本地处理。"
                  : "Explore 21 working examples. View code or reset any example. Files and audio stay local."}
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
            <nav aria-label={z ? "按功能浏览" : "Browse examples"}>
              {groups.map((name, g) => (
                <button
                  key={g}
                  type="button"
                  aria-pressed={group === g}
                  onClick={() => {
                    setGroup(g);
                    setQuery("");
                    window.scrollTo({ top: 0, behavior: "instant" });
                  }}
                >
                  {name}
                </button>
              ))}
            </nav>
            <div className="search-field">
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
          <span>AstraFoundry / Sunbeam</span>
          <button onClick={() => window.scrollTo({ top: 0 })}>
            {z ? "回到顶部 ↑" : "Back to top ↑"}
          </button>
        </footer>
      </div>
      <dialog
        className="source-window"
        aria-label={z ? "示例代码" : "Example source"}
        ref={modal}
      >
        <div className="source-bar">
          <strong>{preview?.name}</strong>
          <div className="buttons">
            <Button size="sm" variant="secondary" onClick={doCopy}>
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
