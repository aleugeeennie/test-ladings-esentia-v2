
const CFG=window.ESENTIA_CONFIG||{};
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];

const toast=$("#toast");
function showToast(message){
  if(!toast)return;
  toast.textContent=message;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer=setTimeout(()=>toast.classList.remove("show"),3600);
}
const validUrl=u=>/^https?:\/\//i.test(String(u||"").trim());
const validWA=u=>/^https:\/\/(wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com)\//i.test(String(u||"").trim());

const mobileBtn=$(".menu-btn"),mobileMenu=$(".mobile-menu");
mobileBtn?.addEventListener("click",()=>{
  const open=mobileMenu?.classList.toggle("open");
  mobileBtn.setAttribute("aria-expanded",String(open));
  mobileBtn.innerHTML=open?'<i class="fa-solid fa-xmark"></i>':'<i class="fa-solid fa-bars"></i>';
});
$$(".mobile-menu a").forEach(a=>a.addEventListener("click",()=>mobileMenu?.classList.remove("open")));

$$(".faq button").forEach(btn=>btn.addEventListener("click",()=>{
  const item=btn.closest(".faq");
  const open=item.classList.toggle("open");
  btn.setAttribute("aria-expanded",String(open));
  const icon=btn.querySelector("i");
  if(icon)icon.className=open?"fa-solid fa-minus":"fa-solid fa-plus";
}));

const modal=$("#leadModal");
function openModal(){
  modal?.classList.add("open");
  modal?.setAttribute("aria-hidden","false");
  document.body.classList.add("modal-open");
  setTimeout(()=>$("#leadName")?.focus(),100);
}
function closeModal(){
  modal?.classList.remove("open");
  modal?.setAttribute("aria-hidden","true");
  document.body.classList.remove("modal-open");
}
$$("[data-open-modal]").forEach(el=>el.addEventListener("click",openModal));
$$("[data-close-modal]").forEach(el=>el.addEventListener("click",closeModal));
addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});

$$("[data-checkout]").forEach(link=>{
  if(validUrl(CFG.checkoutUrl)){
    link.href=CFG.checkoutUrl;
    link.target="_self";
  }else{
    link.href="#";
    link.addEventListener("click",e=>{
      e.preventDefault();
      showToast("Déjanos tus datos y te enviamos el acceso de inscripción.");
      openModal();
    });
  }
});

$$("[data-whatsapp]").forEach(link=>{
  if(validWA(CFG.whatsappUrl)){
    link.href=CFG.whatsappUrl;
    link.target="_blank";
    link.rel="noopener";
  }else{
    link.href="#";
    link.addEventListener("click",e=>{
      e.preventDefault();
      showToast("El canal de WhatsApp se activa al publicar la campaña.");
    });
  }
});

$$("[data-community]").forEach(link=>{
  if(validWA(CFG.communityUrl)){
    link.href=CFG.communityUrl;
    link.target="_blank";
    link.rel="noopener";
  }else{
    link.href="#";
    link.addEventListener("click",e=>{
      e.preventDefault();
      showToast("Recibirás el acceso a la comunidad después de registrarte.");
      openModal();
    });
  }
});

const vsl=$("#vslFrame");
if(vsl && validUrl(CFG.vslUrl)){
  const u=CFG.vslUrl;
  let embed="";
  const yt=u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{6,})/i);
  const vm=u.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
  if(yt)embed=`https://www.youtube.com/embed/${yt[1]}?rel=0`;
  else if(vm)embed=`https://player.vimeo.com/video/${vm[1]}`;
  if(embed)vsl.innerHTML=`<iframe src="${embed}" title="Video de ESENTIA" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
}

$$("[data-lead-form]").forEach(form=>form.addEventListener("submit",e=>{
  e.preventDefault();
  if(!form.reportValidity())return;
  const data=Object.fromEntries(new FormData(form).entries());
  Object.assign(data,{
    programa:CFG.program||"ESENTIA",
    route:data.route||CFG.defaultRoute||"",
    communityUrl:CFG.communityUrl||"",
    createdAt:new Date().toISOString()
  });
  sessionStorage.setItem("esentiaLead",JSON.stringify(data));
  location.href="gracias.html";
}));

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}
}),{threshold:.08});
$$(".reveal").forEach(el=>observer.observe(el));
