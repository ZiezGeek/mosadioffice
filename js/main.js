const IMG=Object.fromEntries(["office1", "office2", "office3", "office4", "office5", "orange", "ablu1", "ablu2", "ablu3", "scaf1", "scaf2", "civil", "backhoe", "crane", "valves", "logo"].map(k=>[k,"images/"+k+".jpg"]));
/* ---- Configuration: fill in when available ---- */
const WA="27724615900", EMAIL="musadiofficespace@gmail.com";
const GBP_URL="";            /* Google Business Profile review/page link */
const SOCIAL=[];             /* e.g. {name:"Facebook",url:"https://..."} */
const SERV=[
{id:"Office space solutions",img:"ablu2",alt:"Three white ablution trailers",t:"Office space solutions",d:"High-quality, cost-effective site office park units for various business needs. With over 40 office units available, we also offer custom-built office spaces to client specifications.",l:["Office spaces","Kitchen units","Ablution facilities","Storage units"]},
{id:"Scaffolding and construction equipment hire",img:"scaf1",alt:"Scaffolding tower beside a building",t:"Scaffolding & construction equipment hire",d:"Safe and reliable scaffolding solutions that comply with industry standards.",l:["Scaffolding hire & setup","Plant hire & heavy equipment leasing","Civil construction services"]},
{id:"Industrial equipment and general supply",img:"valves",alt:"Assorted industrial valves",t:"Industrial equipment & general supply",d:"High-quality industrial materials sourced and supplied to construction, mining and manufacturing industries.",l:["Pump and valve supply","Crane hire","General engineering supplies"]}];
const GAL=[["office3","Site office park units"],["scaf2","Scaffolding"],["scaf1","Scaffolding tower"],["civil","Civil construction works"],["ablu1","Ablution units"],["office1","Office and storage containers"],["crane","Crane hire"],["office4","Office units"],["backhoe","Plant hire"],["ablu3","Mobile ablution trailer"],["orange","Portable site office"],["office5","Office units with safety equipment"],["office2","Container office yard"]];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
$$("[data-img]").forEach(i=>i.src=IMG[i.dataset.img]);
const card=s=>`<article class="card"><img class="pic" src="${IMG[s.img]}" alt="${s.alt}" loading="lazy"><div class="b"><h3>${s.t}</h3><p>${s.d}</p><ul>${s.l.map(x=>`<li>${x}</li>`).join("")}</ul><a class="btn" href="#quote" data-svc="${s.id}">Request a quote</a></div></article>`;
$("#svc-home").innerHTML=$("#svc-all").innerHTML=SERV.map(card).join("");
$("#feat").innerHTML=["office3","civil","scaf1"].map((k,i)=>`<article class="card"><img class="pic" src="${IMG[k]}" alt="${GAL.find(g=>g[0]==k)?.[1]||''}" loading="lazy"><div class="b"><h3>${GAL.find(g=>g[0]==k)[1]}</h3></div></article>`).join("");
$("#gal").innerHTML=GAL.map(g=>`<figure tabindex="0" role="button" data-k="${g[0]}" aria-label="Enlarge: ${g[1]}"><img src="${IMG[g[0]]}" alt="${g[1]}" loading="lazy"><figcaption>${g[1]}</figcaption></figure>`).join("");
const lb=$("#lb"),lbi=$("img",lb);
function openLb(k,a){lbi.src=IMG[k];lbi.alt=a;lb.classList.add("on");$("#lbx").focus()}
$("#gal").addEventListener("click",e=>{const f=e.target.closest("figure");if(f)openLb(f.dataset.k,f.textContent.trim())});
$("#gal").addEventListener("keydown",e=>{if((e.key=="Enter"||e.key==" ")&&e.target.dataset.k){e.preventDefault();openLb(e.target.dataset.k,e.target.textContent.trim())}});
const closeLb=()=>lb.classList.remove("on");$("#lbx").onclick=closeLb;lb.onclick=e=>{if(e.target==lb)closeLb()};addEventListener("keydown",e=>{if(e.key=="Escape")closeLb()});
if(GBP_URL){$("#gbpa").href=GBP_URL;$("#gbp").hidden=false}
$("#soc").innerHTML=SOCIAL.map(s=>`<a target="_blank" rel="noopener" href="${s.url}">${s.name}</a>`).join(" &middot; ");
/* forms */
const svcOpts=SERV.map(s=>s.id).concat(["Pump and valve supply","Crane hire","Other / not sure"]);
const uniq=[...new Set(svcOpts)];
function field(id,label,type,extra=""){return `<div class="f"><label for="${id}">${label}</label>${type=="area"?`<textarea id="${id}" name="${id}" rows="5" ${extra}></textarea>`:type=="sel"?`<select id="${id}" name="${id}" ${extra}><option value="">Select a service</option>${uniq.map(o=>`<option>${o}</option>`).join("")}</select>`:`<input id="${id}" name="${id}" type="${type}" ${extra}>`}<span class="err" id="${id}-e" aria-live="polite"></span></div>`}
$$("form.qf").forEach((f,n)=>{const q=f.dataset.quote,p="f"+n+"-";
f.insertAdjacentHTML("beforeend",field(p+"name","Your name","text",'required autocomplete="name"')+field(p+"email","Email address","email",'required autocomplete="email"')+field(p+"phone","Phone number","tel",'required autocomplete="tel"')+field(p+"service","Service required","sel","required")+field(p+"loc","Location","text",q?'required autocomplete="address-level2"':"")+field(p+"msg",q?"Project description":"Message","area","required")+`<button class="btn" type="submit">${q?"Send quote request":"Send enquiry"}</button><div class="ok" role="status" tabindex="-1"></div><p class="note" style="margin-top:14px">Your details are used only to prepare your message. Nothing is stored on this website.</p>`)});
const rules={name:v=>v.trim().length>1||"Enter your name.",email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)||"Enter a valid email address, like name@example.com.",phone:v=>/^\+?[0-9 ()-]{9,15}$/.test(v.trim())||"Enter a phone number with 9 to 15 digits.",service:v=>!!v||"Choose the service you need.",loc:v=>v.trim().length>1||"Enter the site location or town.",msg:v=>v.trim().length>9||"Describe what you need in at least 10 characters."};
$$("form.qf").forEach(f=>f.addEventListener("submit",e=>{e.preventDefault();let bad=null;const d={};
$$("input,select,textarea",f).forEach(el=>{const k=el.id.split("-")[1],r=rules[k](el.value),er=$("#"+el.id+"-e");d[k]=el.value.trim();
if(r!==true&&(el.required||el.value)){el.setAttribute("aria-invalid","true");er.textContent=r;bad=bad||el}else{el.removeAttribute("aria-invalid");er.textContent=""}});
if(bad){bad.focus();return}
const b=$("button",f),ok=$(".ok",f);b.disabled=true;b.textContent="Preparing your message...";
const kind=f.dataset.kind,txt=`${kind} from website\nName: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone}\nService: ${d.service}\nLocation: ${d.loc||"-"}\n\n${d.msg}`;
setTimeout(()=>{b.disabled=false;b.textContent=f.dataset.quote?"Send quote request":"Send enquiry";
const wa=`https://wa.me/${WA}?text=${encodeURIComponent(txt)}`,em=`mailto:${EMAIL}?subject=${encodeURIComponent(kind+" - "+d.service)}&body=${encodeURIComponent(txt)}`;
ok.innerHTML=`<strong>Thank you, ${d.name.replace(/[<>&"]/g,"")}. Your ${kind.toLowerCase()} is ready to send.</strong><p>Choose how to send it to Musadi. Your message is filled in for you.</p><a class="btn alt" target="_blank" rel="noopener" href="${wa}">Send on WhatsApp</a> <a class="btn" href="${em}">Send by email</a>`;
ok.classList.add("on");ok.focus();window.open(wa,"_blank","noopener")},700)}));
document.addEventListener("click",e=>{const a=e.target.closest("[data-svc]");if(a)window.__svc=a.dataset.svc});
/* routing */
const META={home:["Musadi Office Space & Scaffolding Hire | Secunda, Mpumalanga","Site office units, scaffolding hire, plant and crane hire, and pump and valve supply from Secunda. Level 1 B-BBEE, 100% Black woman-owned."],about:["About Us | Musadi Office Space & Scaffolding Hire","Established in 2017, Musadi is a Level 1 B-BBEE, 100% Black woman-owned company. Our vision, mission, values and safety standards."],services:["Our Services | Office Units, Scaffolding & Industrial Supply | Musadi","Site office units, kitchen and ablution units, scaffolding hire, plant hire, civil works, pump and valve supply and crane hire."],projects:["Projects & Gallery | Musadi Office Space & Scaffolding Hire","Photos of our site office units, scaffolding and civil works, plus notable client projects."],contact:["Contact Us | Musadi, 31 Copper Street, Secunda","Call 072 461 5900, WhatsApp or email musadiofficespace@gmail.com. 31 Copper Street, Secunda, 2302."],quote:["Request a Quote | Musadi Office Space & Scaffolding Hire","Request a quote for office units, scaffolding hire, plant hire or industrial supply."]};
function route(){let h=(location.hash||"#home").slice(1);if(!META[h])h="home";
$$(".page").forEach(p=>p.classList.toggle("on",p.id=="p-"+h));
$$("nav a:not(.btn)").forEach(a=>a.toggleAttribute("aria-current",a.getAttribute("href")=="#"+h)||a.removeAttribute("aria-current"));
$$("nav a:not(.btn)").forEach(a=>{if(a.getAttribute("href")=="#"+h)a.setAttribute("aria-current","page")});
document.title=META[h][0];$('meta[name=description]').content=META[h][1];
$("#nv").classList.remove("open");$("#mt").setAttribute("aria-expanded","false");
if(h=="quote"&&window.__svc){const s=$("#p-quote select");[...s.options].forEach(o=>{if(o.value==window.__svc)s.value=o.value});window.__svc=null}
scrollTo(0,0)}
addEventListener("hashchange",route);route();
$("#mt").onclick=function(){const o=$("#nv").classList.toggle("open");this.setAttribute("aria-expanded",o)};

document.documentElement.style.setProperty("--bg1",`url(${IMG.office4})`);document.documentElement.style.setProperty("--bg2",`url(${IMG.scaf1})`);
