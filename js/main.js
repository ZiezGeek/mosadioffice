/* ---- Configuration: fill in when available ---- */
const WA="27743359570", EMAIL="musadiofficespace@gmail.com";
const GBP_URL="";            /* Google Business Profile link, e.g. "https://g.page/..." */
const SOCIAL=[];             /* e.g. {name:"Facebook",url:"https://..."} */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* navigation */
const pg=document.body.dataset.page;
$$("nav a:not(.btn)").forEach(a=>{if(a.dataset.p==pg)a.setAttribute("aria-current","page")});
$("#mt").onclick=function(){const o=$("#nv").classList.toggle("open");this.setAttribute("aria-expanded",o)};
/* contact page extras */
if(GBP_URL&&$("#gbpa")){$("#gbpa").href=GBP_URL;$("#gbp").hidden=false}
if($("#soc"))$("#soc").innerHTML=SOCIAL.map(s=>`<a target="_blank" rel="noopener" href="${s.url}">${s.name}</a>`).join(" &middot; ");
/* gallery lightbox */
const lb=$("#lb"),lbi=$("img",lb);
function openLb(k,a){lbi.src="images/"+k+".jpg";lbi.alt=a;lb.classList.add("on");$("#lbx").focus()}
const gal=$("#gal");
if(gal){gal.addEventListener("click",e=>{const f=e.target.closest("figure");if(f)openLb(f.dataset.k,f.textContent.trim())});
gal.addEventListener("keydown",e=>{if((e.key=="Enter"||e.key==" ")&&e.target.dataset.k){e.preventDefault();openLb(e.target.dataset.k,e.target.textContent.trim())}})}
const closeLb=()=>lb.classList.remove("on");$("#lbx").onclick=closeLb;lb.onclick=e=>{if(e.target==lb)closeLb()};addEventListener("keydown",e=>{if(e.key=="Escape")closeLb()});
/* forms */
const svcOpts=["Office space solutions","Scaffolding and construction equipment hire","Industrial equipment and general supply","Pump and valve supply","Crane hire","Other / not sure"];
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

/* preselect service from a "Request a quote" link */
const want=new URLSearchParams(location.search).get("service"),sel=$("form[data-quote] select");
if(want&&sel)[...sel.options].forEach(o=>{if(o.value==want)sel.value=o.value});
