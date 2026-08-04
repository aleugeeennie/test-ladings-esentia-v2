
const C=window.ESENTIA_CONFIG||{};
let lead={};
try{lead=JSON.parse(sessionStorage.getItem("esentiaLead")||"{}")}catch(e){}
document.querySelectorAll("[data-name]").forEach(n=>n.textContent=lead.nombre||"");
document.querySelectorAll("[data-program]").forEach(n=>n.textContent=C.program||"ESENTIA");
document.querySelectorAll("[data-route]").forEach(n=>n.textContent=lead.route||C.defaultRoute||"Ruta ESENTIA");
document.querySelectorAll("[data-live-date]").forEach(n=>n.textContent=C.liveDate||"Próxima edición online");
document.querySelectorAll("[data-live-platform]").forEach(n=>n.textContent=C.livePlatform||"Acceso enviado por WhatsApp");

const validUrl=u=>/^https?:\/\//i.test(String(u||"").trim());
const validWA=u=>/^https:\/\/(wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com)\//i.test(String(u||"").trim());
document.querySelectorAll("[data-community]").forEach(a=>{
  if(validWA(C.communityUrl)){a.href=C.communityUrl;a.target="_blank";a.rel="noopener"}
  else{a.href="../masterclass/index.html";a.textContent="Volver al ciclo ESENTIA"}
});
document.querySelectorAll("[data-checkout]").forEach(a=>{
  if(validUrl(C.checkoutUrl)){a.href=C.checkoutUrl}
  else{a.href="index.html";a.textContent="Volver al programa"}
});
document.querySelectorAll("[data-whatsapp]").forEach(a=>{
  if(validWA(C.whatsappUrl)){a.href=C.whatsappUrl;a.target="_blank";a.rel="noopener"}
  else{a.href="index.html";a.textContent="Volver"}
});
