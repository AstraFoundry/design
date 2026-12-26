import { faviconLink, mark } from "./brand.mjs";
import { catalog, svg } from "./catalog.mjs";
import { library, categories } from "./library.mjs";
import {
  paintControls,
  browserData,
  browserControls,
  browserCSS,
  browserJS,
} from "./browser.mjs";
import { motionCSS } from "./motion.mjs";

// Standalone review page. Use only the bundled catalog for the inline markup.
export function demo(notices = "") {
  const icon = (n, s = 16) => svg(catalog[n], s);
  const css = motionCSS();

  const marks = ["check", "x", "circle-check", "circle-x"];
  const lead = [
    "folder",
    "search",
    "globe",
    "link",
    "message",
    "messages",
    "bell",
    "bot",
    "settings",
    "image",
    "layers",
    "camera",
    "sun",
  ];
  const button = (n, s) =>
    '<button data-sunbeam="' +
    n +
    '" aria-label="' +
    n +
    '">' +
    icon(n, s) +
    "<span>" +
    n +
    "</span></button>";
  const body = `<main><header><h1>${mark} Sunbeam Icons</h1><div class="group"><a href="#catalog">Browse icons</a><button id="dark" aria-label="Dark mode" aria-pressed="false">${icon("moon", 19)}${icon("sun", 19)}</button></div></header>
${paintControls}
<section id="featured"><div class="line"><h2>Motion details</h2><button id="again">${icon("rotate")}Replay</button></div>
<div class="quad">${lead
    .slice(0, 4)
    .map((n) => button(n, 70))
    .join("")}</div></section>
<section id="states">
<div class="stage"><h2>Hover</h2><p>Hover or tap for replies.</p>
<button class="big" id="conversation" data-sunbeam="messages" aria-label="Preview conversation">${icon("messages", 62)}</button><span class="caption">Messages</span></div>
<div class="stage"><h2>Toggle</h2><p>Click to open or close.</p>
<button class="big" data-sunbeam="folder" id="folder" aria-label="Open folder" aria-pressed="false">${icon("folder", 62)}</button><span class="caption" id="folder-label">Closed</span></div>
<div class="stage"><h2>Result</h2><p>Simulate an upload.</p>
<div id="result" class="big" data-sunbeam="share" data-state="idle">${icon("share", 62)}</div><span class="caption" role="status" id="status">Ready</span>
<div class="group" id="choices"><button data-outcome="complete">Success</button><button data-outcome="error">Error</button></div></div>
</section>
<section id="order"><div class="line"><div><h2>Stroke order</h2><p>One continuous check. Two separate strokes for the cross.</p></div>
<div class="group"><button id="slow" aria-pressed="false">0.35×</button><button id="replay">${icon("rotate")}Replay</button></div></div>
<div id="writing">${marks.map((n) => button(n, 57)).join("")}</div></section>
<section id="catalog"><div class="line"><div><h2>${Object.keys(library).length.toLocaleString("en")} icons · ${categories.length} categories</h2><p id="hint">Hover, tap or use Tab to play.</p></div>
<div class="group"><div id="sizes">${[16, 24, 40, 56].map((s) => '<button aria-pressed="' + (s === 40) + '" data-size="' + s + '">' + s + "</button>").join("")}</div><button id="page-slow" aria-pressed="false" aria-label="Slow catalog animations">0.35×</button><button id="play">${icon("rotate")}Play page</button></div></div>
${browserControls()}</section>
</main>`;
  const pageCSS = `
:root{--background:#faf8f5;--foreground:#14120e;--card:white;--muted:#eeebe6;--muted-foreground:#6c655e;--primary:#fc0;--primary-foreground:#14120e;--accent:#fff3c2;--accent-foreground:#896700;--art-ring:#14120e16;--art-panel:#faf8f5;--success:#167c56;--danger:#c93822;--shadow-1:0 1px 2px #14120e0e;--shadow-2:0 4px 10px #14120e12}
.dark{color-scheme:dark;--background:#0c0a09;--foreground:#faf8f5;--card:#211e1b;--muted:#37322e;--muted-foreground:#c2b9af;--accent:#504116;--accent-foreground:#ffe38c;--art-ring:#ffffff12;--art-panel:#312c29;--success:#57cd92;--danger:#ff8a71}
*{box-sizing:border-box;margin:0}
body{background:var(--background);color:var(--foreground);font-family:"IBM Plex Sans",system-ui,sans-serif}
button{border:0;font-family:inherit;color:inherit}

main{max-width:1060px;margin:auto;padding:28px clamp(16px,4vw,46px) 80px}header,.group,.line,#sizes,button,h1{display:flex;align-items:center;gap:10px}
#catalog .group{flex-wrap:wrap}
header,.line{justify-content:space-between;flex-wrap:wrap;gap:16px}
h1,h2{font:500 26px/1.1 Fraunces,serif;letter-spacing:-.04em}
h2{font-size:27px}
small{font:12px "JetBrains Mono",monospace;color:var(--muted-foreground);margin-right:8px}
p{font-size:14px;color:var(--muted-foreground);margin-top:7px}
button{border-radius:50px;justify-content:center;font-weight:500;font-size:14px}
button{cursor:pointer;background:var(--muted);height:38px;padding:0 16px}
button:disabled{cursor:default;opacity:.55}
#replay,#play{background:var(--primary);color:var(--primary-foreground)}
#dark{width:38px;height:38px;padding:0}
.dark #dark svg:first-child,html:not(.dark) #dark svg:last-child{display:none}
#featured{margin-top:30px}
.quad{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:14px;padding:8px;background:var(--card);box-shadow:var(--shadow-1),0 0 0 1px var(--art-ring);border-radius:23px}
.quad button{background:none;flex-direction:column;height:135px;gap:12px;border-radius:17px;padding:0}
.quad span{font:12px "JetBrains Mono",monospace;color:var(--muted-foreground)}
.quad button:is(:focus-visible,:hover){background:var(--art-panel)}
#again{background:var(--primary);color:var(--primary-foreground)}
@media(max-width:615px){.quad button{height:102px}.quad svg{width:44px;height:44px}.quad span{font-size:10px}}
#states{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:30px 0 34px}
.stage{display:flex;flex-direction:column;align-items:center;background:var(--card);border-radius:25px;box-shadow:var(--shadow-1),0 0 0 1px var(--art-ring);padding:24px 14px 18px}
.big{display:grid;place-items:center;width:102px;height:98px;border-radius:24px;margin:15px 0 8px;padding:0;background:none}
button.big:is(:hover,:focus-visible,[data-active]){background:var(--art-panel)}
#folder[aria-pressed=true]{background:var(--accent);color:var(--accent-foreground)}
.caption{font:12px "JetBrains Mono",monospace;color:var(--muted-foreground)}
#choices{gap:6px;margin-top:13px}
#choices button{height:32px;font-size:13px;padding:0 14px}
#choices button:hover:not(:disabled),#slow[aria-pressed=true]{background:var(--foreground);color:var(--background)}
[data-state=complete]{color:var(--success)}[data-state=error]{color:var(--danger)}
#writing,article{display:grid;gap:8px;margin-top:16px;grid-template-columns:repeat(4,minmax(0,1fr))}
#writing{background:var(--card);box-shadow:var(--shadow-1),0 0 0 1px var(--art-ring);padding:10px;border-radius:23px}
article button,#writing button{position:relative;height:122px;border-radius:16px;background:none;color:var(--foreground);padding:0 0 18px}
article button:is([data-active],:focus-visible,:hover){background:var(--card);box-shadow:var(--shadow-2)}
#writing button:is(:hover,:focus-visible){background:var(--art-panel)}
article span,#writing span{position:absolute;bottom:10px;font:11px "JetBrains Mono",monospace;color:var(--muted-foreground)}
#catalog{padding-top:36px}
article{grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}
#sizes{gap:1px;padding:4px;border-radius:99px;background:var(--muted)}
#sizes button{width:38px;height:30px;font-size:14px}
#sizes [aria-pressed=true]{background:var(--card);box-shadow:var(--shadow-1)}
@media(max-width:940px){article{grid-template-columns:repeat(6,minmax(0,1fr))}}
@media(max-width:760px){article{grid-template-columns:repeat(4,minmax(0,1fr))}.stage{padding:18px 5px}#states{gap:8px}#choices{gap:4px}#choices button{padding:0 9px}p{font-size:13px}}
@media(max-width:600px){
small{display:none}h1{font-size:22px}h2{font-size:23px}
#states{grid-template-columns:1fr 1fr}.stage:last-child{grid-column:span 2;display:grid;grid-template-columns:84px 1fr;grid-template-rows:auto auto auto auto;text-align:left;padding:18px 24px;column-gap:12px}
.stage:last-child .big{grid-column:1;grid-row:1/4;margin:0;width:80px;height:70px}.stage:last-child .caption{grid-column:1;grid-row:4;text-align:center}.stage:last-child h2,.stage:last-child p,#choices{grid-column:2}
.stage:last-child p{margin-top:5px}#choices{grid-row:3/5}
#writing svg{width:38px;height:38px}#writing{padding:5px;gap:0}#writing button{height:94px}
#writing span{font-size:10px}#sizes button{width:32px}article{grid-template-columns:repeat(3,minmax(0,1fr))}article span{font-size:10px}article button{height:100px}#play{padding:0 12px}}
@media(max-width:390px){#writing{grid-template-columns:1fr 1fr}.stage p{font-size:12px}.stage:last-child{padding:16px 10px}}
`;
  const js = `
const get=s=>document.querySelector(s)
const tiles=[...get('#writing').children]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const featured=[...get('.quad').children],again=get('#again')
const timers=new Map(),play=get('#play'),slow=get('#slow')
let queue=[],pageRate=1
const pageSlow=get("#page-slow")
function stop(){queue.forEach(clearTimeout);queue=[]}
function pulse(b){
 if(reduced.matches||b.hasAttribute('data-still'))return
 clearTimeout(timers.get(b))
 // A short stroke can finish before the active timer expires. Flush the
 // resting state even when hover or keyboard focus keeps the tile active.
 b.setAttribute('data-still','')
 b.getAnimations({subtree:true})
 b.removeAttribute('data-still')
 b.setAttribute('data-active','')
 let duration=1400
 for(const anim of b.getAnimations({subtree:true})){
  if(anim instanceof CSSAnimation){anim.currentTime=0;anim.playbackRate=tiles.includes(b)?rate:b.closest("article")?pageRate:1;anim.play();duration=Math.max(duration,anim.effect.getComputedTiming().endTime/anim.playbackRate)}
 }
 timers.set(b,setTimeout(()=>b.removeAttribute('data-active'),duration))
}
function reset(){
 stop()
 for(const el of [again,play,pageSlow,get('#replay'),slow])el.disabled=reduced.matches
 get('#hint').textContent=reduced.matches?'Reduced motion is on. State changes are instant.':'Hover, tap or use Tab to play.'
}
${browserJS}
reset()
reduced.addEventListener('change',reset)
again.onclick=()=>{stop();featured.forEach(pulse)}
pageSlow.onclick=()=>{
 pageRate=pageRate===1 ? .35 : 1
 pageSlow.setAttribute('aria-pressed',pageRate!==1)
 play.click()
}
get('article').addEventListener('animationstart',ev=>{
 for(const a of ev.target.getAnimations())if(a instanceof CSSAnimation)a.updatePlaybackRate(pageRate)
})
play.onclick=()=>{stop();buttons.forEach((b,i)=>queue.push(setTimeout(()=>pulse(b),i*80)))}
for(const b of [get('#conversation'),...featured,...tiles]){
 b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')stop()})
 b.onclick=()=>{stop();pulse(b)}
}
get('#dark').onclick=e=>{
 e.currentTarget.setAttribute('aria-pressed',document.documentElement.classList.toggle('dark'))
 if(!inkColor)picker.value=autoInk()
}
for(const s of get('#sizes').children)s.onclick=()=>{
 for(const c of get('#sizes').children)c.setAttribute('aria-pressed',c===s)
 size=Number(s.dataset.size)
 buttons.forEach(b=>{for(const k of ['width','height'])b.firstElementChild.setAttribute(k,s.dataset.size)})
}
const folder=get('#folder')
folder.onclick=()=>{
 const open=folder.getAttribute('aria-pressed')!=='true'
 folder.setAttribute('aria-pressed',open)
 get('#folder-label').textContent=open?'Open':'Closed'
}
const result=get('#result'),choices=[...get('#choices').children]
const glyphs=${JSON.stringify({ "circle-check": icon("circle-check", 62), "circle-x": icon("circle-x", 62) })}
function render(state){
 const name=state==='error'?'circle-x':'circle-check'
 if(result.dataset.sunbeam!==name){result.dataset.sunbeam=name;mount(result,glyphs[name])}
 result.dataset.state=state
 get('#status').textContent={pending:'Uploading…',complete:'Uploaded',error:'Failed'}[state]
 choices.forEach(b=>b.disabled=state==='pending')
}
for(const c of choices)c.onclick=async()=>{
 if(result.dataset.state==='pending')return
 render('pending')
 await new Promise(resolve=>setTimeout(resolve,950))
 render(c.dataset.outcome)
}
let rate=1
get('#writing').addEventListener('animationstart',e=>{
 for(const a of e.target.getAnimations())a.updatePlaybackRate(rate)
})
function replay(){tiles.forEach(pulse)}
slow.onclick=()=>{rate=rate === 1 ? 0.35 : 1;slow.setAttribute('aria-pressed',rate!==1);replay()}
get('#replay').onclick=replay
`;
  return `<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
${faviconLink}
<title>Sunbeam Icons · Catalog and motion</title><style>${css}${pageCSS}${browserCSS}</style>
<body>${body}<script type="application/json" id="icons-data">${browserData()}</script><script type="text/plain" id="licenses">${notices}</script><script>${js}</script></body></html>`;
}
