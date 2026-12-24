(function(){
"use strict";
const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches,games=window.VITB_GAMES||[],stackTiles=document.querySelectorAll(".hero-stack .stack-tile");
if(stackTiles.length&&games.length){
const pool=games.filter(g=>g.cover&&!g.bundleCount),picks=[];
while(picks.length<stackTiles.length&&pool.length)picks.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
stackTiles.forEach((tile,i)=>{
const g=picks[i];if(!g)return;
tile.classList.add("stack-tile--img");tile.removeAttribute("style");
const tag=g.bundleCount?g.bundleCount+" GAMES":g.category.replace("ps-exclusives","NINTENDO / PS").toUpperCase();
tile.innerHTML='<img class="stack-tile-img" src="'+g.cover+'" alt="" loading="eager" decoding="async"><div class="card-meta" style="color:inherit;opacity:0.9;"><span>'+tag+"</span><span>"+g.year+'</span></div><div class="stack-tile-title">'+window.VITB_ESCAPE(g.title)+"</div>";
});
}
const rotator=document.getElementById("hero-rotator");
if(rotator&&!reducedMotion){
const total=games.length||79,latest=games.filter(g=>g.category==="latest").length||22,bundles=games.filter(g=>g.category==="bundles").length||21;
const lines=[total+" curated PC titles · "+latest+" latest releases",bundles+" multi-game bundles · up to ₹600","VIT Bhopal campus-only · zero Wi-Fi downloads"];
let idx=0;
setInterval(()=>{rotator.classList.add("is-swapping");setTimeout(()=>{idx=(idx+1)%lines.length;rotator.textContent=lines[idx];rotator.classList.remove("is-swapping");},260);},3400);
}
const flowPills=document.querySelectorAll("[data-flow-step]");
if(flowPills.length&&!reducedMotion){let f=0;setInterval(()=>{f=(f+1)%flowPills.length;flowPills.forEach((p,i)=>p.classList.toggle("is-active",i===f));},1400);}
const storySteps=document.querySelectorAll(".story-step[data-step]"),storyPanels=document.querySelectorAll(".story-panel[data-panel]");
if(storySteps.length&&storyPanels.length){
const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const id=e.target.dataset.step;storySteps.forEach(s=>s.classList.toggle("is-active",s.dataset.step===id));storyPanels.forEach(p=>p.classList.toggle("is-active",p.dataset.panel===id));}}),{rootMargin:"-35% 0px -45% 0px",threshold:.1});
storySteps.forEach(s=>obs.observe(s));
}
const ladders=document.querySelectorAll(".ladder[data-animated]");
if(ladders.length){
const animateLadder=l=>{if(l.dataset.animated==="true")return;l.dataset.animated="true";l.querySelectorAll("[data-count-to]").forEach(el=>{const target=+el.dataset.countTo||0;if(reducedMotion){el.textContent="₹"+target;return;}const start=performance.now(),tick=now=>{const t=Math.min(1,(now-start)/650);el.textContent="₹"+Math.round(target*(1-Math.pow(1-t,3)));if(t<1)requestAnimationFrame(tick);};requestAnimationFrame(tick);});};
const lObs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){animateLadder(e.target);lObs.unobserve(e.target);}}),{threshold:.2});
ladders.forEach(l=>lObs.observe(l));
}
})();
