const names=["Keccak hashing","Inverse NTT","NTT","Polynomial multiply","Hash input and output","Matrix sampling","Noise sampling","Everything else"];
const ops={keygen:[1874282,[71.6,0,8.6,3.7,2.3,2.2,1.1,10.6]],encaps:[2027926,[65.6,11.1,4,4.4,2.2,2,1.2,9.5]],decaps:[2446471,[65.5,11.5,6.6,4.7,2.3,1.6,1,6.7]]};
const list=document.getElementById("prof"),btns=document.querySelectorAll("[data-op]");
names.forEach(n=>{const l=document.createElement("li");l.innerHTML=`<span>${n}<b></b></span><i></i>`;list.append(l)});
function show(op){const [c,p]=ops[op];p.forEach((v,i)=>{const l=list.children[i];l.querySelector("b").textContent=v.toFixed(1)+"%";l.querySelector("i").style.setProperty("--v",v/72*100+"%")});
document.getElementById("tot").textContent=`Total: ${c.toLocaleString("en-US")} cycles, or ${(c/240000).toFixed(1)} ms with the profiler on. Average of 20 runs.`;
btns.forEach(b=>b.setAttribute("aria-pressed",b.dataset.op===op))}
btns.forEach(b=>b.onclick=()=>show(b.dataset.op));show("decaps");
