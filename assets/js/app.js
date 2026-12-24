(function(){
"use strict";
let root=document.documentElement,finePointer=window.matchMedia("(hover: hover) and (pointer: fine)"),reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)");
function getEffectiveTheme(){let s=localStorage.getItem("vitb-theme");return s==="light"||s==="dark"?s:window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}
function applyTheme(t){
root.setAttribute("data-theme",t);localStorage.setItem("vitb-theme",t);
document.querySelectorAll("[data-theme-toggle]").forEach(b=>{b.setAttribute("aria-pressed",String(t==="dark"));b.setAttribute("aria-label",t==="dark"?"Switch to light mode":"Switch to dark mode");});
}
document.addEventListener("click",e=>{
let toggle=e.target.closest("[data-theme-toggle]");if(!toggle)return;
let next=getEffectiveTheme()==="dark"?"light":"dark";
if(reducedMotion.matches){applyTheme(next);return;
}
if (document.startViewTransition){
document.startViewTransition(()=>applyTheme(next));
} else {
root.classList.add("theme-transition");
applyTheme(next);
setTimeout(()=>root.classList.remove("theme-transition"), 380);
}
});
let sheet=document.getElementById("mobile-sheet");
function setSheet(open){
if (!sheet) return;
sheet.setAttribute("data-open", String(open));
sheet.setAttribute("aria-hidden", String(!open));
document.body.style.overflow = open ? "hidden" : "";
let trigger=document.querySelector("[data-menu-open]");
if (trigger) trigger.setAttribute("aria-expanded", String(open));
if (open){
let closeBtn=sheet.querySelector("[data-menu-close]");
if (closeBtn) closeBtn.focus();
}
}
document.addEventListener("click",(e)=>{
if (e.target.closest("[data-menu-open]")) setSheet(true);
if (e.target.closest("[data-menu-close]")) setSheet(false);
});
let cmdBackdrop=document.getElementById("cmd-palette");
let cmdInput=document.getElementById("cmd-input");
let cmdResults=document.getElementById("cmd-results");
let cmdIndex = 0;
let currentMatches = [];
function fuzzyScore(text, query){
if (!query) return 1;
let t=text.toLowerCase();
let q=query.toLowerCase().trim();
if (t.includes(q)) return 100 - t.indexOf(q);
let qi = 0;
for (let ti = 0; ti < t.length && qi < q.length; ti++){
if (t[ti] === q[qi]) qi++;
}
return qi === q.length ? 20 : 0;
}
function renderCmdResults(query){
if (!cmdResults || !window.VITB_GAMES) return;
let q=(query || "").trim();
let scored=window.VITB_GAMES
.map((g)=>({
game: g,
score: Math.max(
fuzzyScore(g.title, q),
fuzzyScore(g.category + " " + g.genre.join(" "), q) * 0.6
)
}))
.filter((x)=>x.score > 0)
.sort((a, b)=>b.score - a.score)
.slice(0, 12);
currentMatches = scored.map((x)=>x.game);
cmdIndex = 0;
if (currentMatches.length === 0){
cmdResults.innerHTML =
'<div class="cmd-item" style="color:var(--text-muted);justify-content:center;">No matching titles. <a href="' +
window.VITB_WA_URL(q || "a custom game") +
'" target="_blank" rel="noopener" style="color:var(--accent);text-decoration:underline;margin-inline-start:0.5rem;">Request on WhatsApp</a></div>';
return;
}
cmdResults.innerHTML = currentMatches
.map((g, i)=>{
let tag=g.bundleCount ? g.bundleCount + " games" : g.category;
return (
'<button type="button" class="cmd-item" role="option" aria-selected="' +
(i === 0 ? "true" : "false") +
'" data-cmd-idx="' +
i +
'" data-game-id="' +
escapeHtml(g.id) +
'">' +
'<span><strong>' + escapeHtml(g.title) + '</strong> <span class="eyebrow" style="margin-inline-start:0.5rem;">' + escapeHtml(tag) + '</span></span>' +
'<span class="mono" style="font-size:0.75rem;color:var(--accent);">Details ↗</span>' +
"</button>"
);
})
.join("");
}
function openCmd(){
if (!cmdBackdrop) return;
setSheet(false);
cmdBackdrop.setAttribute("data-open", "true");
cmdBackdrop.setAttribute("aria-hidden", "false");
renderCmdResults(cmdInput ? cmdInput.value : "");
requestAnimationFrame(()=>{
if (cmdInput){
cmdInput.focus();
cmdInput.select();
}
});
}
function closeCmd(){
if (!cmdBackdrop) return;
cmdBackdrop.setAttribute("data-open", "false");
cmdBackdrop.setAttribute("aria-hidden", "true");
}
document.addEventListener("click",(e)=>{
if (e.target.closest("[data-cmd-open]")){
e.preventDefault();
openCmd();
} else if (e.target.closest("[data-cmd-close]") || e.target === cmdBackdrop){
closeCmd();
}
});
if (cmdInput){
cmdInput.addEventListener("input",()=>renderCmdResults(cmdInput.value));
cmdInput.addEventListener("keydown",(e)=>{
if (!currentMatches.length) return;
if (e.key === "ArrowDown" || e.key === "ArrowUp"){
e.preventDefault();
cmdIndex = (cmdIndex + (e.key === "ArrowDown" ? 1 : -1) + currentMatches.length) % currentMatches.length;
cmdResults.querySelectorAll("[data-cmd-idx]").forEach((el, idx)=>{
el.setAttribute("aria-selected", String(idx === cmdIndex));
if (idx === cmdIndex) el.scrollIntoView({ block: "nearest" });
});
} else if (e.key === "Enter"){
let active=cmdResults.querySelector('[data-cmd-idx="' + cmdIndex + '"]');
if (active){
e.preventDefault();
active.click();
closeCmd();
}
}
});
}
document.addEventListener("keydown",(e)=>{
let tag=(e.target && e.target.tagName) || "";
let typing=tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"){
e.preventDefault();
cmdBackdrop && cmdBackdrop.getAttribute("data-open") === "true" ? closeCmd() : openCmd();
} else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "f"){
e.preventDefault();
openCmd();
} else if (e.key === "/" && !typing){
e.preventDefault();
openCmd();
} else if (e.key === "Escape"){
closeCmd();
closeGameModal();
setSheet(false);
}
});
let modalEl=null,detailsCache=null,detailsReq=null;
function loadDetails(){return detailsCache?Promise.resolve(detailsCache):(detailsReq||(detailsReq=fetch("/assets/data/details.json").then(r=>r.ok?r.json():{}).then(d=>(detailsCache=d)).catch(()=>({}))));}
function ensureModal(){
if(modalEl)return modalEl;
modalEl=document.createElement("div");modalEl.className="game-modal-backdrop";modalEl.setAttribute("data-open","false");modalEl.setAttribute("aria-hidden","true");modalEl.setAttribute("role","dialog");modalEl.setAttribute("aria-modal","true");modalEl.innerHTML='<div class="game-modal" id="game-modal-card"></div>';
document.body.appendChild(modalEl);modalEl.addEventListener("click",e=>{if(e.target===modalEl||e.target.closest("[data-modal-close]"))closeGameModal();});return modalEl;
}
function closeGameModal(){if(modalEl){modalEl.setAttribute("data-open","false");modalEl.setAttribute("aria-hidden","true");}}
function bundlePrice(g){let m=g.id.match(/^b-(\d+)$/),c=m?"e..ebebcggbabcbba8a44bca6ccbccbbb8gggg9"[+m[1]-1]:"";return c&&c!=="."?parseInt(c,36)*50:0;}
function renderModalBody(m,g){
let isB=Boolean(g.bundleCount),bp=isB?bundlePrice(g):0,perTitle=isB?(bp?Math.round(bp/g.bundleCount):(g.bundleCount>5?150:Math.round(800/g.bundleCount))):null;
let tier=isB?(bp?"₹"+bp:(g.bundleCount>5?"₹150 / game":"Up to ₹800 (~₹"+perTitle+"/title)")):({latest:"Up to ₹500",popular:"Up to ₹300",indie:"₹100","ps-exclusives":"Up to ₹250"})[g.category]||"Ready";
if(window.VITB_SALE)tier=window.VITB_SALE(tier);
let det=(detailsCache&&detailsCache[g.id])||null;
let sz=det?det[0]:"—",story=det?det[1]:(g.desc||"");
let cov=g.cover?'<img class="modal-cover'+(isB?" modal-cover--bundle":"")+'" src="'+escapeHtml(g.cover)+'" alt="'+escapeHtml(g.title)+'">':"";
m.querySelector("#game-modal-card").innerHTML=
'<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:1rem;">'+
'<div class="modal-hero">'+cov+
'<div><div class="eyebrow">'+escapeHtml(g.category)+(isB?" · "+g.bundleCount+" titles":"")+'</div><h2 style="font-size:1.375rem;line-height:1.15;letter-spacing:-0.02em;margin-block-start:0.2rem;">'+escapeHtml(g.title)+'</h2><p style="font-size:0.8125rem;color:var(--text-muted);margin-block-start:0.35rem;">Tested on 10+ campus laptops · Zero Wi-Fi needed</p></div></div>'+
'<button type="button" class="icon-btn" data-modal-close aria-label="Close details"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>'+
'<div><div class="eyebrow" style="margin-block-end:0.3rem;">Story &amp; Overview</div><p style="color:var(--text-muted);font-size:0.9375rem;line-height:1.55;">'+escapeHtml(story)+"</p></div>"+
(isB&&g.includes?'<p style="font-size:0.875rem;line-height:1.5;"><strong>Includes:</strong> '+g.includes.map(escapeHtml).join(" · ")+"</p>":"")+
'<div class="modal-specs"><div><div class="eyebrow">Size</div><div class="mono" style="font-size:0.8125rem;">'+escapeHtml(sz)+'</div></div><div><div class="eyebrow">Release</div><div class="mono" style="font-size:0.8125rem;">'+g.year+'</div></div><div><div class="eyebrow">Transfer</div><div style="font-size:0.8125rem;">Fast SSD</div></div><div><div class="eyebrow">Price</div><div class="mono" style="font-size:0.8125rem;">'+tier+"</div></div></div>"+
'<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;">'+
'<div class="genre-row">'+g.genre.map(x=>'<span class="chip">'+escapeHtml(x)+"</span>").join("")+"</div>"+
'<span class="status-ready"><span class="status-dot" aria-hidden="true"></span>Activated in person</span></div>'+
'<div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-block-start:0.25rem;">'+
'<a class="btn btn--primary" style="flex:1;" href="'+window.VITB_WA_URL(g.title)+'" target="_blank" rel="noopener"><span>Order on WhatsApp</span><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg></a>'+
'<a class="btn btn--ghost" href="/games/'+g.category+'/">View shelf</a></div>';
}
function openGameModal(id){
let g=(window.VITB_GAMES||[]).find(x=>x.id===id);
if(!g)return;
let m=ensureModal();
renderModalBody(m,g);
m.setAttribute("data-open","true");
m.setAttribute("aria-hidden","false");
let closeBtn=m.querySelector("[data-modal-close]");
if(closeBtn)closeBtn.focus();
if(!detailsCache)loadDetails().then(()=>{if(modalEl.getAttribute("data-open")==="true")renderModalBody(m,g);});
}
document.addEventListener("click",e=>{
let cmdItem=e.target.closest(".cmd-item[data-game-id]");
if(cmdItem){closeCmd();openGameModal(cmdItem.dataset.gameId);return;}
if(e.target.closest("a,button"))return;
let slot=e.target.closest(".game-card-slot[data-id]");
if(slot)openGameModal(slot.dataset.id);
});
function lockScroll(e){
let cmdOpen=cmdBackdrop&&cmdBackdrop.getAttribute("data-open")==="true",modOpen=modalEl&&modalEl.getAttribute("data-open")==="true";
if((cmdOpen||modOpen)&&!e.target.closest(".cmd-results,.game-modal"))e.preventDefault();
}
document.addEventListener("wheel",lockScroll,{passive:false});
document.addEventListener("touchmove",lockScroll,{passive:false});
if(finePointer.matches&&!reducedMotion.matches){
document.addEventListener("pointermove",e=>{
let card=e.target.closest(".game-card");if(!card)return;
let r=card.getBoundingClientRect();
card.style.setProperty("--mx",((e.clientX-r.left)/r.width)*100+"%");
card.style.setProperty("--my",((e.clientY-r.top)/r.height)*100+"%");
},{passive:true});
}
function escapeHtml(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
window.VITB_ESCAPE=escapeHtml;
window.VITB_RENDER_CARD=function(g){
let tone=window.VITB_HASH_COVER(g.title),isB=g.category==="bundles"||Boolean(g.bundleCount),cc=isB?"game-cover game-cover--bundle":"game-cover",tl=isB?g.bundleCount+" GAMES":(g.genre[0]||g.category).toUpperCase(),bp=isB?bundlePrice(g):0,pt=isB?(g.bundleCount>5?150:Math.round(800/g.bundleCount)):0;
let dh=g.desc?'<p style="font-size:0.875rem;color:var(--text-muted);line-height:1.45;">'+escapeHtml(g.desc)+"</p>":"";
let ih=isB&&g.includes?'<p style="font-size:0.875rem;color:var(--text-muted);line-height:1.45;"><strong>Includes:</strong> '+g.includes.map(escapeHtml).join(" · ")+"</p>":"";
let bt=isB?(bp?"₹"+bp:(g.bundleCount>5?"₹150 / game":"~₹"+pt+" / title")):"";
let pl=isB?'<div class="card-meta"><span>'+g.bundleCount+' titles</span><span>'+(window.VITB_SALE?window.VITB_SALE(bt):bt)+'</span></div>':'<div class="genre-row">'+g.genre.slice(0,2).map(x=>'<span class="chip">'+escapeHtml(x)+"</span>").join("")+"</div>";
let ch=g.cover?'<div class="'+cc+' game-cover--img"><img src="'+escapeHtml(g.cover)+'" alt="'+escapeHtml(g.title)+'" loading="lazy" decoding="async"></div>':'<div class="'+cc+'" style="--cover-bg:'+tone.bg+";--cover-fg:"+tone.fg+';"><svg class="game-cover-grain" width="100%" height="100%" aria-hidden="true"><rect width="100%" height="100%" filter="url(#vitb-grain)"/></svg><div class="game-cover-top"><span>'+escapeHtml(tl)+"</span><span>"+g.year+'</span></div><div class="game-cover-title">'+escapeHtml(g.title)+"</div></div>";
return '<article class="game-card-slot" data-id="'+escapeHtml(g.id)+'"><div class="game-card'+((g.id==="p-77"||g.id==="l-26")?" game-card--gtavi":"")+'">'+ch+'<div class="stack-sm" style="flex:1;"><h2 class="card-title">'+escapeHtml(g.title)+"</h2>"+dh+ih+pl+'<div class="card-meta mt-auto" style="padding-block-start:0.375rem;"><span class="status-ready"><span class="status-dot" aria-hidden="true"></span>Ready to play</span><span>'+g.year+'</span></div><a class="btn btn--surface" style="width:100%;" href="'+window.VITB_WA_URL(g.title)+'" target="_blank" rel="noopener"><span>Order on WhatsApp</span><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg></a></div></div></article>';
};
})();
