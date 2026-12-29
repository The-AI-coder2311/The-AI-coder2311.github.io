const S=[...document.querySelectorAll("section")],V=[...document.querySelectorAll(".scene")];
const still=matchMedia("(prefers-reduced-motion: reduce)").matches,P=V.map(()=>0);let run=false;
function frame(){const h=innerHeight;let more=false;
let cur=S[0];S.forEach(s=>{if(s.getBoundingClientRect().top<h*.55)cur=s});
const c=getComputedStyle(cur);document.body.style.backgroundColor=c.getPropertyValue("--bg");document.body.classList.toggle("dark",cur.id==="xray");document.body.style.color=c.getPropertyValue("--fg");
V.forEach((v,i)=>{const r=v.getBoundingClientRect();let g=i?Math.min(1,Math.max(0,(h*.85-r.top)/(h*.6))):1;
if(still)P[i]=1;else{P[i]+=(g-P[i])*(i?.09:.028);if(Math.abs(g-P[i])>.0015)more=true;else P[i]=g}
v.style.setProperty("--p",P[i]);const d=v.querySelector(".dot");if(d)d.style.opacity=P[i]>.62?1:0});
run=more;if(more)requestAnimationFrame(frame)}
function go(){if(!run){run=true;requestAnimationFrame(frame)}}
addEventListener("scroll",go,{passive:true});addEventListener("resize",go);go();
