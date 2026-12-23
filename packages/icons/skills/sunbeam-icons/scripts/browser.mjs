import { appearance, weightScale, limits } from "./lib/appearance.mjs";
import { categories, library, render, filterIcons } from "./library.mjs";

export function browserData() {
  const byName = Object.keys(library).sort((a, b) => {
    const rank = (e) =>
      e.source === "core" ? 0 : e.base ? 3 : e.source === "tabler" ? 2 : 1;
    return rank(library[a]) - rank(library[b]) || a.localeCompare(b, "en");
  });
  const items = byName.map((n) => {
    const { name, category, tags, zh, base } = library[n];
    return { name, category, tags, zh, base, svg: render(library[n], 40) };
  });
  return JSON.stringify(items).replaceAll("<", "\\u003c");
}

export function browserControls() {
  const items = Object.values(library);
  const groups = [{ id: "", zh: "全部", en: "All icons" }, ...categories].map((c) => ({
    ...c,
    count: items.filter((e) => !c.id || e.category === c.id).length,
  }));
  return `
<div class="browse">
<aside aria-label="Categories">
 ${groups.map((c) => `<button type="button" data-category="${c.id}" aria-pressed="${!c.id}" title="${c.en} · ${c.zh}">${c.en}<small>${c.count}</small></button>`).join("")}
</aside>
<div class="results">
<div class="find">
 <input id="search" type="search" autocomplete="off" aria-label="Find an icon" placeholder="Search icons · 名称、用途或形状">
 <select id="category" aria-label="Category">${groups.map((c) => `<option value="${c.id}">${c.en} · ${c.zh} (${c.count})</option>`).join("")}</select>
 <select id="kind" aria-label="Icon type"><option value="">All types</option><option value="base">Base icons</option><option value="variants">Variants</option></select>
</div>
<div class="line summary"><strong id="matches" role="status"></strong><label>Page <input id="jump" type="number" min="1" step="1" aria-label="Go to page"></label><button id="clear" hidden>Reset filters</button></div>
<article aria-label="Icon results"></article>
<p id="empty" hidden>Try a shorter keyword or reset the filters.</p>
<div class="line pager"><button id="prev">Previous</button><span id="page"></span><button id="next">Next</button></div>
</div></div>`;
}

export const paintControls = `
<div class="tools"><div class="paint" role="group" aria-label="Icon appearance">
 <label for="weight">Stroke</label>
 <input type="range" id="weight" title="Nominal weight on a 16-unit grid. Dense details adjust more gently." min="0.85" max="1.5" value="1.25" step="any">
 <output for="weight" id="weight-value">1.25</output>
 <label class="swatch">Color <input type="color" id="color" value="#14120e"></label>
 <input id="hex" type="text" placeholder="Auto" maxlength="7" aria-label="Icon color in hex" spellcheck="false" autocomplete="off">
 <button type="button" id="paint-reset" aria-label="Reset stroke and color">Reset</button>
</div></div>`;

export const browserCSS = `
.tools{position:sticky;top:0;z-index:4;margin:12px -2px -8px;padding:8px 2px;background:var(--background)}
.paint{display:flex;gap:12px;align-items:center;background:var(--card);padding:12px 16px;border-radius:18px;box-shadow:var(--shadow-2),0 0 0 1px var(--art-ring);font-size:14px}
.paint output,.paint #hex{font:13px ui-monospace,monospace;font-variant-numeric:tabular-nums}
.paint output{min-width:4.7em}
#weight{flex:1;min-width:44px;width:100%;cursor:pointer;accent-color:var(--accent-foreground)}
.swatch{display:flex;align-items:center;gap:10px}
#color{width:32px;height:32px;padding:2px;background:var(--card);border:1px solid var(--art-ring);border-radius:50%;cursor:pointer}
#color::-webkit-color-swatch-wrapper{padding:0}
#color::-webkit-color-swatch{border:0;border-radius:50%}
#color::-moz-color-swatch{border:0;border-radius:50%}
#hex{width:84px;background:var(--background);color:inherit;border:1px solid var(--art-ring);border-radius:10px;padding:8px;text-align:center}
#hex[aria-invalid=true]{border-color:var(--danger)}
#paint-reset{height:34px}
#catalog{scroll-margin-top:64px}.find,.tile,section button{scroll-margin-top:88px}
@media(max-width:570px){.paint{display:grid;grid-template-columns:auto 1fr auto;gap:6px 10px;padding:9px 12px}.paint output{text-align:right}.swatch{gap:6px}#paint-reset{padding:0 12px}#catalog{scroll-margin-top:90px}.find,.tile,section button{scroll-margin-top:110px}}

[hidden]{display:none!important}
.browse{display:grid;grid-template-columns:202px minmax(0,1fr);gap:24px;margin-top:24px}
aside{display:flex;flex-direction:column;gap:2px;max-height:calc(100vh - 108px);position:sticky;top:88px;overflow:auto;scrollbar-width:thin;padding-right:5px}
aside button{flex-shrink:0;justify-content:space-between;background:transparent;height:36px;padding:0 11px;font-size:13px}
aside button:hover{background:var(--muted)}
aside button[aria-pressed=true]{background:var(--primary);color:var(--primary-foreground)}
aside small{display:block;margin:0;font-size:11px;color:inherit;opacity:.74}
.find{display:flex;gap:10px;flex-wrap:wrap}
.find input,.find select{background:var(--card);border:1px solid var(--art-ring);padding:10px 16px;border-radius:20px;color:inherit;font:inherit;min-width:0}
.find input{flex:1 1 190px}
#category{display:none}
.summary,.pager{color:var(--muted-foreground);font-size:13px;min-height:36px;margin-top:12px}
.summary input{width:68px;border:1px solid var(--art-ring);padding:4px 6px;background:var(--card);color:inherit;font:inherit;border-radius:9px}
.summary strong{font-weight:500}
#clear{background:transparent;text-decoration:underline;padding:0;height:28px;font-size:13px}
.results{min-width:0}
.results article{grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px;margin:6px 0}
.tile{position:relative;background:var(--card);border-radius:16px;min-width:0}
article .tile button[data-sunbeam]{width:100%;height:126px;padding:0 0 24px}
.tile [data-sunbeam] span{font-size:10px;line-height:13px;bottom:9px;left:5px;right:5px;overflow-wrap:anywhere;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;text-align:center}
.tile .save{position:absolute;top:4px;left:4px;width:25px;height:24px;padding:0;background:transparent;color:var(--muted-foreground);border-radius:9px}
.tile .save:hover,.tile .save:focus-visible{background:var(--accent);color:var(--accent-foreground)}
@media(hover:hover){.tile:not(:hover,:focus-within) .save{opacity:0}}
header a{font-size:14px;color:inherit;text-decoration:none;background:var(--muted);border-radius:30px;padding:10px 16px}
header a:hover{background:var(--accent);color:var(--accent-foreground)}
@media(max-width:410px){header a{font-size:12px;padding:9px}header h1{font-size:20px}header .group{gap:5px}}
.tile .related{position:absolute;top:4px;right:4px;min-width:26px;height:23px;padding:0 5px;border-radius:12px;font:11px system-ui;color:var(--muted-foreground)}
.tile .related:hover,.tile .related:focus-visible{background:var(--accent);color:var(--accent-foreground)}
.pager{margin-top:22px}.pager button{font-size:13px}
button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent-foreground);outline-offset:2px}
#empty{padding:36px 0}
@media(max-width:800px){.browse{display:block;margin-top:16px}aside{display:none}#category{display:block;flex:1}.find input{flex-basis:100%}.find select{max-width:100%;padding:8px;font-size:13px}.results article{grid-template-columns:repeat(auto-fill,minmax(98px,1fr))}}
@media(max-width:370px){.results article{grid-template-columns:repeat(2,minmax(0,1fr))}.pager{gap:4px}.pager button{padding:0 9px}}
`;

export const browserJS = `
const limits=${JSON.stringify(limits)}
const weightScale=${weightScale.toString()}
const appearance=${appearance.toString()}
const weight=get('#weight'),picker=get('#color'),hex=get('#hex')
let inkColor=''
const autoInk=()=>document.documentElement.classList.contains('dark')?'#faf8f5':'#14120e'
const original=new WeakMap()
function paint(host){
 const svg=host.firstElementChild
 const name=host.dataset.sunbeam
 // Keep the same animated nodes during a drag. Match the width attributes
 // in source order, including nested masks and temporary strokes.
 const {source,widths,solids}=original.get(svg)
 const markup=appearance(source,name,weight.valueAsNumber,inkColor,true)
 let i=0
 for(const [,v] of markup.matchAll(/stroke-width="([^"]+)"/g))widths[i++].setAttribute('stroke-width',v)
 i=0
 for(const [,m] of markup.matchAll(/<g transform="(matrix[^"]+)"/g))solids[i++].setAttribute('transform',m)
 svg.style.setProperty('--sb-weight',weightScale(name,weight.valueAsNumber))
 if(inkColor)svg.setAttribute('color',inkColor)
 else svg.removeAttribute('color')
}
function mount(host,source){
 const box=document.createElement('div')
 box.innerHTML=appearance(source,host.dataset.sunbeam,1.25,'',true)
 if(host.firstElementChild)host.firstElementChild.replaceWith(box.firstElementChild)
 else host.append(box.firstElementChild)
 const svg=host.firstElementChild
 original.set(svg,{source,widths:[svg,...svg.querySelectorAll('[stroke-width]')],solids:svg.querySelectorAll('g[transform^="matrix"]')})
 paint(host)
}
function repaint(){
 get('#weight-value').value=weight.valueAsNumber.toFixed(3).replace(/0$/,'')
 for(const el of document.querySelectorAll('[data-sunbeam]'))paint(el)
}
weight.oninput=repaint
picker.oninput=()=>{
 hex.removeAttribute('aria-invalid')
 inkColor=hex.value=picker.value
 repaint()
}
hex.oninput=()=>{
 const v=hex.value.trim().replace(/^#/,'')
 if(v&&!/^[0-9a-f]{6}$/i.test(v)){hex.setAttribute('aria-invalid','true');return}
 hex.removeAttribute('aria-invalid')
 inkColor=v?'#'+v:''
 picker.value=inkColor||autoInk()
 repaint()
}
hex.onchange=()=>{hex.value=inkColor;hex.removeAttribute('aria-invalid')}
get('#paint-reset').onclick=()=>{weight.value='1.25';hex.value='';hex.oninput()}
for(const el of document.querySelectorAll('[data-sunbeam]'))mount(el,el.firstElementChild.outerHTML)
const filterIcons=${filterIcons.toString()}
const items=JSON.parse(get("#icons-data").textContent)
const perPage=42,counts=new Map()
const query=get('#search'),category=get('#category'),kind=get('#kind')
const jump=get('#jump')
let page=0,family="",size=40,buttons=[]
for(const e of items)if(e.base)counts.set(e.base,(counts.get(e.base)||0)+1)
function show(){
 stop()
 for(const [b,timer] of timers)if(!b.isConnected||b.closest("article")){clearTimeout(timer);timers.delete(b)}
 const rows=filterIcons(items,{category:category.value,query:query.value,kind:kind.value,family})
 const total=Math.max(1,Math.ceil(rows.length/perPage))
 page=Math.max(0,Math.min(page,total-1))
 const visible=rows.slice(page*perPage,(page+1)*perPage)
 get('article').replaceChildren(...visible.map(e=>{
  const tile=document.createElement('div'),b=document.createElement('button'),label=document.createElement('span')
  tile.className="tile"
  b.dataset.sunbeam=e.name
  b.setAttribute('aria-label',e.name)
  b.title=e.name+(e.zh?' · '+e.zh:'')
  mount(b,e.svg)
  for(const k of ['width','height'])b.firstElementChild.setAttribute(k,size)
  label.textContent=e.name
  b.append(label)
  b.onclick=()=>{stop();pulse(b)}
  b.onpointerenter=ev=>{if(ev.pointerType==='mouse')stop()}
  const save=document.createElement('button')
  save.className='save'
  save.setAttribute('aria-label','Download '+e.name+'.svg')
  save.title='Download SVG'
  save.innerHTML='<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2V10M5 7L8 10L11 7M2.5 10.5V11Q2.5 13.5 5 13.5H11Q13.5 13.5 13.5 11V10.5"/></svg>'
  save.onclick=()=>{
   const box=document.createElement('div')
   box.innerHTML=appearance(e.svg,e.name,weight.valueAsNumber,inkColor)
   const svg=box.firstElementChild
   for(const k of ['width','height'])svg.setAttribute(k,size)
   const notice=document.createElementNS(svg.namespaceURI,"metadata")
   notice.textContent=get('#licenses').textContent
   svg.append(notice)
   const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml'}))
   const link=document.createElement('a')
   link.download=e.name+'.svg'
   link.href=url
   link.click()
   setTimeout(()=>URL.revokeObjectURL(url),1500)
  }
  tile.append(b,save)
  const root=e.base||e.name
  if(!family&&counts.has(root)){
   const related=document.createElement('button')
   related.className='related'
   related.title='View '+root+' family'
   related.setAttribute('aria-label',related.title)
   related.textContent='+'+counts.get(root)
   related.onclick=()=>{family=root;query.value=category.value=kind.value='';page=0;show();get('#clear').focus()}
   tile.append(related)
  }
  return tile
 }))
 buttons=[...document.querySelectorAll('article [data-sunbeam]')]
 get('#matches').textContent=(family?family+' · ':category.value?category.selectedOptions[0].textContent.split(' (')[0]+' · ':'')+rows.length.toLocaleString('en')+' results'
 jump.value=page+1
 jump.max=total
 jump.parentElement.hidden=total===1
 get('#page').textContent=(page+1)+' / '+total
 get('#empty').hidden=!!rows.length
 get('#clear').hidden=!(query.value||category.value||kind.value||family)
 get('#prev').disabled=page===0
 get('#next').disabled=page+1===total
 get('.pager').hidden=total===1
 play.disabled=reduced.matches||!rows.length
 for(const b of get('aside').children)b.setAttribute('aria-pressed',b.dataset.category===category.value)
}
function change(){page=0;family="";show()}
query.oninput=category.onchange=kind.onchange=change
for(const b of get('aside').children)b.onclick=()=>{category.value=b.dataset.category;change();get('.find').scrollIntoView({block:"nearest"})}
get('#clear').onclick=()=>{query.value=category.value=kind.value="";change();query.focus()}
function turn(by){page+=by;show();get('.find').scrollIntoView({block:'start'});buttons[0]?.focus({preventScroll:true})}
get('#next').onclick=()=>turn(1)
get('#prev').onclick=()=>turn(-1)
jump.onchange=()=>{
 if(!jump.checkValidity()||!jump.value){jump.value=page+1;return}
 page=jump.valueAsNumber-1
 show()
}
jump.onkeydown=e=>{if(e.key==='Enter')jump.blur()}
show()
`;
