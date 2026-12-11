// ====== CONFIGURACIÓN (edita aquí) ======
var CONFIG={
  tagsEnTarjeta:3,        // etiquetas visibles en la tarjeta; el resto se muestra como "…"
  maxTagsPorProducto:12   // máximo de etiquetas que puede tener un producto
};


// Productos de ejemplo. "t" = etiquetas/categorías: un producto puede estar en varias (p. ej. Hogar y Cocina)
var CATALOGO=[
{n:"Persona 1",e:'<img src="Perfil.png" alt="Perfil de la persona" width="200" height="200">',t:["Psicologos","Asesor Juridico","Deportista"],d:"Persona 1"},
{n:"Persona 2",e:'<img src="Perfil.png" alt="Perfil de la persona" width="200" height="200">',t:["Veterinario","Musico","Abogados"],d:"Persona 2"},
{n:"Persona 3",e:'<img src="Perfil.png" alt="Perfil de la persona" width="200" height="200">',t:["Veterinario","Deportista","Abogados"],d:"Persona 3"},
{n:"Persona 4",e:'<img src="Perfil.png" alt="Perfil de la persona" width="200" height="200">',t:["Abogados","Contador","Asesor Juridico"],d:"Persona 4"},
{n:"Persona 5",e:'<img src="Perfil.png" alt="Perfil de la persona" width="200" height="200">',t:["Veterinario","Fotografía","Fisioterapeuta"],d:"Persona 5"},
{n:"Persona 6",e:'<img src="Perfil.png" alt="Perfil de la persona" width="200" height="200">',t:["Medico","Ingenieria"],d:"Persona 6"},
{n:"Persona 7",e:'<img src="Perfil.png" alt="Perfil de la persona" width="200" height="200">',t:["Chef","Nutricionista"],d:"Persona 7"},
{n:"Persona 8",e:'<img src="Perfil.png" alt="Perfil de la persona" width="200" height="200">',t:["Electricista","Animador","Asesor Juridico"],d:"Persona 8"},
{n:"Persona 9",e:'<img src="Perfil.png" alt="Perfil de la persona" width="200" height="200">',t:["Profesor","Chef"],d:"Persona 9"},
{n:"Persona 10",e:'<img src="Perfil.png" alt="Perfil de la persona" width="200" height="200">',t:["Electricista","Asesor Juridico"],d:"Persona 10"},
{n:"Persona 11",e:'<img src="Perfil.png" alt="Perfil de la persona" width="200" height="200">',t:["Asesor Juridico","Abogados"],d:"Persona 11"},
{n:"Persona 12",e:'<img src="Perfil.png" alt="Perfil de la persona" width="200" height="200">',t:["Asesor Juridico","Abogados"],d:"Persona 12"},
{n:"Persona 13",e: '<img src="Perfil.png" alt="Perfil de la persona" width="200" height="200">',t:["Veterinario","Contador","Abogados"],d:"Persona 13"},
{n:"Persona 14",e:'<img src="Perfil.png" alt="Perfil de la persona" width="200" height="200">',t:["Veterinario","Cajeros","Programador"],d:"Persona 14"},
{n:"Persona 15",e:'<img src="Perfil.png" alt="Perfil de la persona" width="200" height="200">',t:["Cajeros","Fisioterapeuta","Veterinario"],d:"Persona 15"},
{n:"Persona 16",e:'<img src="Perfil.png" alt="Perfil de la persona" width="200" height="200">',t:["Cajeros","Fisioterapeuta","Veterinario"],d:"Persona 16"},
{n:"Persona 17",e:'<img src="Perfil.png" alt="Perfil de la persona" width="200" height="200">',t:["Cajeros","Fisioterapeuta","Veterinario"],d:"Persona 17"},
{n:"Persona 18",e:'<img src="Perfil.png" alt="Perfil de la persona" width="200" height="200">',t:["Veterinario", "Chef", "Programador", "Fisioterapeuta", "Administrador"],d:"Persona 18"},
{n:"Persona 19",e:'<img src="Perfil.png" alt="Perfil de la persona" width="200" height="200">',t:["Veterinario", "Chef", "Programador", "Fisioterapeuta", "Administrador"],d:"Persona 19"}
];

var colors=["#888888","#888888","#888888","#888888","#888888"];
var productos=[];
for(var i=0;i<32;i++){
  var b=CATALOGO[i%CATALOGO.length];
  productos.push({id:i,nombre:b.n,tags:b.t.slice(0,CONFIG.maxTagsPorProducto),emoji:b.e,desc:b.d,color:colors[i%5],star:(i%8===0),resenas:[]}); //este cambia los numeros de los destacados
}
function prom(p){var r=p.resenas;return r.length?r.reduce(function(a,x){return a+x.c},0)/r.length:0}
function estrellas(v){return '<span class="stars" style="--v:'+(v/5*100)+'%" role="img" aria-label="'+v.toFixed(1)+' de 5">★★★★★</span>'}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function lsGet(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var DEF={tema:"auto",color:"verde",texto:"normal",porPag:12,carrusel:true,etiquetas:true};
var AJ=Object.assign({},DEF,lsGet("aj",{}));
var vistos=lsGet("vistos",[]).filter(function(i){return productos[i]});
var RES=lsGet("resenas",{});
productos.forEach(function(p){p.resenas=Array.isArray(RES[p.id])?RES[p.id]:[]});
function guardarRes(){var o={};productos.forEach(function(p){if(p.resenas.length)o[p.id]=p.resenas});lsSet("resenas",o)}
var POR_PAG=AJ.porPag,pagina=1,q="",orden="",filtro=[];
var grid=document.getElementById("grid"),pager=document.getElementById("pager");

function coincide(p){return (p.nombre+" "+p.tags.join(" ")).toLowerCase().indexOf(q)>-1&&(!filtro.length||p.tags.some(function(t){return filtro.indexOf(t)>-1}))}
function tagsTarjeta(p){if(!AJ.etiquetas)return"";var v=p.tags.slice(0,CONFIG.tagsEnTarjeta);return v.map(function(t){return '<span class="tag">'+t+'</span>'}).join("")+(p.tags.length>v.length?'<span class="tag more" title="'+p.tags.slice(v.length).join(", ")+'">…</span>':"")}
function tarjeta(p){var n=p.resenas.length,v=prom(p);return '<article class="card'+(p.star?' destacado':'')+'" data-id="'+p.id+'"><div class="thumb" style="background:'+p.color+'">'+(p.star?'<span class="badge">Destacado</span>':'')+p.emoji+'</div><div><h3>'+p.nombre+'</h3><div class="tags">'+tagsTarjeta(p)+'</div></div><div class="row"><span>'+(n?estrellas(v)+' <small class="cat">'+v.toFixed(1)+' ('+n+')</small>':'<small class="cat">Sin calificaciones</small>')+'</span><a class="add" href="#producto-'+p.id+'" aria-label="Ver detalle de '+p.nombre+'">Ver detalle</a></div></article>'}
function renderChips(){
  var c={};productos.forEach(function(p){p.tags.forEach(function(t){c[t]=1})});
  document.getElementById("chips").innerHTML='<button class="chip" data-tag="" aria-pressed="'+!filtro.length+'">Todos</button>'+Object.keys(c).sort(function(a,b){return a.localeCompare(b)}).map(function(t){return '<button class="chip" data-tag="'+t+'" aria-pressed="'+(filtro.indexOf(t)>-1)+'">'+t+'</button>'}).join("");
}
function renderStar(){
  var s=productos.filter(function(p){return p.star&&coincide(p)}).slice(0,10); //idk, pero marcalo
  document.getElementById("destacados").hidden=!s.length;
  document.getElementById("gridStar").innerHTML=s.map(tarjeta).join("");
}
function lista(){
  var r=productos.filter(function(p){return !p.star&&coincide(p)});
  if(orden==="top")r.sort(function(a,b){return prom(b)-prom(a)});else if(orden==="az")r.sort(function(a,b){return a.nombre.localeCompare(b.nombre)});
  return r;
}
function fmt(n){return "$"+n.toLocaleString("es-CO")}
function render(){
  renderStar();renderChips();
  var r=lista(),total=Math.max(1,Math.ceil(r.length/POR_PAG));
  if(pagina>total)pagina=total;
  var trozo=r.slice((pagina-1)*POR_PAG,pagina*POR_PAG);
  grid.innerHTML=trozo.length?trozo.map(tarjeta).join(""):'<p class="empty">No encontramos productos con esa búsqueda. Prueba con otra palabra o quita los filtros.</p>';
  var h='<button '+(pagina===1?'disabled':'')+' data-p="'+(pagina-1)+'" aria-label="Página anterior">‹</button>';
  for(var i=1;i<=total;i++)h+='<button data-p="'+i+'"'+(i===pagina?' aria-current="page"':'')+'>'+i+'</button>';
  h+='<button '+(pagina===total?'disabled':'')+' data-p="'+(pagina+1)+'" aria-label="Página siguiente">›</button>';
  pager.innerHTML=h;
}
pager.addEventListener("click",function(e){var b=e.target.closest("button");if(!b||b.disabled)return;pagina=+b.dataset.p;render();window.scrollTo({top:0,behavior:"smooth"})});
document.addEventListener("click",function(e){var c=e.target.closest(".card[data-id]");if(c&&!e.target.closest("a"))irA("#producto-"+c.dataset.id)});
document.getElementById("q").addEventListener("input",function(e){q=e.target.value.trim().toLowerCase();pagina=1;render();if(/^#producto-/.test(location.hash))irA("#productos")});

// Filtrar
var fbtn=document.getElementById("fbtn"),fpanel=document.getElementById("fpanel");
fbtn.addEventListener("click",function(){var o=fpanel.classList.toggle("open");fbtn.setAttribute("aria-expanded",o)});
document.addEventListener("click",function(e){if(!e.target.closest(".filter-wrap")){fpanel.classList.remove("open");fbtn.setAttribute("aria-expanded","false")}});
fpanel.addEventListener("change",function(e){if(e.target.name==="ord"){orden=e.target.value;pagina=1;render()}});

// Carrusel
var idx=0,slides=document.getElementById("slides"),n=slides.children.length,dots=document.getElementById("dots"),timer;
for(var i=0;i<n;i++){var d=document.createElement("button");d.setAttribute("aria-label","Ir a la pantalla "+(i+1));d.dataset.i=i;dots.appendChild(d)}
function ir(i){idx=(i+n)%n;slides.style.transform="translateX(-"+idx*100+"%)";[].forEach.call(dots.children,function(d,j){d.setAttribute("aria-current",j===idx)})}
function auto(){clearInterval(timer);if(AJ.carrusel&&!matchMedia("(prefers-reduced-motion:reduce)").matches)timer=setInterval(function(){ir(idx+1)},5000)}
document.getElementById("prev").onclick=function(){ir(idx-1);auto()};
document.getElementById("next").onclick=function(){ir(idx+1);auto()};
dots.onclick=function(e){if(e.target.dataset.i){ir(+e.target.dataset.i);auto()}};
ir(0);auto();

var tt;function toast(m){var t=document.getElementById("toast");t.textContent=m;t.classList.add("show");clearTimeout(tt);tt=setTimeout(function(){t.classList.remove("show")},1600)}
render();

// Menú lateral
var drawer=document.getElementById("drawer"),scrim=document.getElementById("scrim"),menuBtn=document.getElementById("menuBtn");
function menu(o){drawer.classList.toggle("open",o);scrim.classList.toggle("open",o);menuBtn.setAttribute("aria-expanded",o);drawer.setAttribute("aria-hidden",!o);if(o)document.getElementById("closeMenu").focus();else menuBtn.focus()}
menuBtn.onclick=function(){menu(true)};
document.getElementById("closeMenu").onclick=function(){menu(false)};
scrim.onclick=function(){menu(false)};
drawer.addEventListener("click",function(e){var a=e.target.closest("[data-close]");if(a){drawer.classList.remove("open");scrim.classList.remove("open");menuBtn.setAttribute("aria-expanded","false");drawer.setAttribute("aria-hidden","true")}});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&drawer.classList.contains("open"))menu(false)});
document.getElementById("top")||document.body.setAttribute("id","top");

// Diálogos
var loginDlg=document.getElementById("loginDlg"),regDlg=document.getElementById("regDlg"),sellDlg=document.getElementById("sellDlg"),setDlg=document.getElementById("setDlg"),profDlg=document.getElementById("profDlg");
function abrirAuth(t){document.getElementById("loginErr").textContent="";document.getElementById("regErr").textContent="";menu(false);loginDlg.close();regDlg.close();(t==="login"?loginDlg:regDlg).showModal()}
document.addEventListener("click",function(e){
  var a=e.target.closest("[data-auth]");if(a){abrirAuth(a.dataset.auth);return}
  if(e.target.closest("[data-dclose]")){e.target.closest("dialog").close()}
});
document.addEventListener("click",function(e){if(e.target.closest("[data-sell]")){menu(false);profDlg.close();loginDlg.close();regDlg.close();var f=document.getElementById("sellForm");if(cuenta){if(!f.nombre.value)f.nombre.value=usuario;if(!f.email.value)f.email.value=cuenta}sellDlg.showModal()}});
document.getElementById("sellForm").onsubmit=function(e){e.preventDefault();sellDlg.close();this.reset();toast("Solicitud enviada. Te contactaremos pronto")};
document.getElementById("openSettings").onclick=function(){menu(false);setDlg.showModal()};

// Cuentas y sesión (se guardan solo en este navegador; aún no hay servidor)
var USUARIOS=lsGet("usuarios",{}),usuario=null,cuenta=null;
function hex(b){return [].map.call(new Uint8Array(b),function(x){return("0"+x.toString(16)).slice(-2)}).join("")}
function sha256js(str){
  var P=[],i,j,n=2;while(P.length<64){for(j=2;j*j<=n;j++)if(n%j===0)break;if(j*j>n)P.push(n);n++}
  var fr=function(x){return((x-Math.floor(x))*4294967296)|0};
  var K=P.map(function(q){return fr(Math.cbrt(q))}),H=P.slice(0,8).map(function(q){return fr(Math.sqrt(q))});
  var ror=function(x,k){return(x>>>k)|(x<<(32-k))};
  var m=unescape(encodeURIComponent(str)),l=m.length,N=(((l+8)>>6)+1)*16,W=[];
  for(i=0;i<N;i++)W[i]=0;
  for(i=0;i<l;i++)W[i>>2]|=m.charCodeAt(i)<<(24-(i%4)*8);
  W[l>>2]|=0x80<<(24-(l%4)*8);W[N-1]=l*8;
  for(var o=0;o<N;o+=16){
    var w=W.slice(o,o+16),a=H[0],b=H[1],c=H[2],d=H[3],e=H[4],f=H[5],g=H[6],h=H[7];
    for(i=16;i<64;i++){var s0=ror(w[i-15],7)^ror(w[i-15],18)^(w[i-15]>>>3),s1=ror(w[i-2],17)^ror(w[i-2],19)^(w[i-2]>>>10);w[i]=(w[i-16]+s0+w[i-7]+s1)|0}
    for(i=0;i<64;i++){
      var t1=(h+(ror(e,6)^ror(e,11)^ror(e,25))+((e&f)^(~e&g))+K[i]+w[i])|0,t2=((ror(a,2)^ror(a,13)^ror(a,22))+((a&b)^(a&c)^(b&c)))|0;
      h=g;g=f;f=e;e=(d+t1)|0;d=c;c=b;b=a;a=(t1+t2)|0}
    H=[(H[0]+a)|0,(H[1]+b)|0,(H[2]+c)|0,(H[3]+d)|0,(H[4]+e)|0,(H[5]+f)|0,(H[6]+g)|0,(H[7]+h)|0];
  }
  return H.map(function(x){return("00000000"+(x>>>0).toString(16)).slice(-8)}).join("")
}
function hashPass(pass,sal){
  var t=sal+pass;
  try{if(window.crypto&&crypto.subtle)return crypto.subtle.digest("SHA-256",new TextEncoder().encode(t)).then(hex).catch(function(){return sha256js(t)})}catch(x){}
  return Promise.resolve(sha256js(t));
}
function sesion(email){
  var u=email&&USUARIOS[email];
  editando=false;cuenta=u?email:null;usuario=u?u.nombre:null;lsSet("sesion",cuenta);
  document.getElementById("who").textContent=usuario||"Perfil";
  document.getElementById("drawerFoot").innerHTML=usuario?'<div class="who-row"><span class="avatar sm">'+avatarHTML()+'</span><div><b>'+esc(usuario)+'</b><br><small>'+esc(cuenta)+'</small></div></div><button class="btn" id="drProf">Mi perfil</button><button class="btn ghost" id="logout">Cerrar sesión</button>':'<button class="btn" data-auth="login">Iniciar sesión</button><button class="btn ghost" data-auth="register">Registrarme</button>';
  var lo=document.getElementById("logout");if(lo)lo.onclick=function(){sesion(null);menu(false);toast("Sesión cerrada")};
  var dp=document.getElementById("drProf");if(dp)dp.onclick=function(){menu(false);abrirPerfil()};
  pintarAvatar();
  if(prodActual&&!det.hidden)detalle(prodActual);
}
document.getElementById("profBtn").onclick=function(){if(usuario)abrirPerfil();else abrirAuth("login")};
document.getElementById("loginForm").onsubmit=function(e){
  e.preventDefault();var f=this,err=document.getElementById("loginErr"),em=f.email.value.trim().toLowerCase(),u=USUARIOS[em];
  if(!u){err.textContent="No existe una cuenta con ese correo. Regístrate primero.";return}
  hashPass(f.pass.value,u.sal).then(function(h){
    if(h!==u.hash){err.textContent="Contraseña incorrecta.";return}
    err.textContent="";sesion(em);loginDlg.close();f.reset();toast("Bienvenido de nuevo")}).catch(function(){err.textContent="No se pudo iniciar sesión. Inténtalo de nuevo."});
};
document.getElementById("regForm").onsubmit=function(e){
  e.preventDefault();var f=this,err=document.getElementById("regErr"),em=f.email.value.trim().toLowerCase();
  if(f.pass.value!==f.pass2.value){err.textContent="Las contraseñas no coinciden.";return}
  if(USUARIOS[em]){err.textContent="Ya existe una cuenta con ese correo. Inicia sesión.";return}
  var sal;try{sal=hex(crypto.getRandomValues(new Uint8Array(8)))}catch(x){sal=Math.random().toString(16).slice(2,10)+Date.now().toString(16)}
  hashPass(f.pass.value,sal).then(function(h){
    USUARIOS[em]={nombre:f.nombre.value.trim(),sal:sal,hash:h,desde:Date.now()};lsSet("usuarios",USUARIOS);
    err.textContent="";sesion(em);regDlg.close();f.reset();toast("Cuenta creada")}).catch(function(){err.textContent="No se pudo crear la cuenta. Inténtalo de nuevo."});
};
document.getElementById("cform").onsubmit=function(e){e.preventDefault();this.reset();toast("Mensaje enviado")};

// Página de producto
var editando=false,notaSel=0,det=document.getElementById("detalle");
document.getElementById("chips").addEventListener("click",function(e){var b=e.target.closest(".chip");if(!b)return;var t=b.dataset.tag;if(!t)filtro=[];else{var k=filtro.indexOf(t);if(k>-1)filtro.splice(k,1);else filtro.push(t)}pagina=1;render()});
det.addEventListener("click",function(e){var t=e.target.closest("button.tag");if(!t)return;filtro=[t.dataset.tag];pagina=1;irA("#productos")});
function fila(s,n,total){return '<div class="dist"><span>'+s+'</span><div class="bar"><i style="width:'+(total?n/total*100:0)+'%"></i></div></div>'}
function fecha(t){return new Date(t).toLocaleDateString("es",{day:"numeric",month:"short",year:"numeric"})}
function detalle(p){
  var r=p.resenas,n=r.length,pr=prom(p),yo=cuenta?r.filter(function(x){return x.u===cuenta})[0]:null;
  notaSel=yo?yo.c:0;
  var bars=[5,4,3,2,1].map(function(s){return fila(s,r.filter(function(x){return x.c===s}).length,n)}).join("");
  var tags=p.tags.map(function(t){return '<button type="button" class="tag" data-tag="'+t+'">'+t+'</button>'}).join("");
  var btns=[1,2,3,4,5].map(function(v){return '<button type="button" class="star-btn'+(v<=notaSel?' on':'')+'" role="radio" aria-checked="'+(v===notaSel)+'" aria-label="'+v+(v===1?' estrella':' estrellas')+'" data-v="'+v+'">★</button>'}).join("");
  var form;
  if(!cuenta){
    form='<div class="rmine"><p><b>Califica este producto</b></p><p class="cat">Inicia sesión para dejar tu reseña.</p><div><button class="btn" type="button" data-auth="login">Iniciar sesión</button></div></div>';
  }else if(yo&&!editando){
    form='<div class="rmine"><p><b>✅ Ya enviaste tu reseña</b></p><div>'+estrellas(yo.c)+' <small class="cat">'+fecha(yo.f)+'</small></div>'+(yo.t?'<p>'+esc(yo.t)+'</p>':'')+'<div><button class="btn ghost" type="button" id="rAgain">Escribir otra reseña</button></div></div>';
  }else{
    form='<form class="rmine" id="rform"><p><b>'+(yo?'Editar tu reseña':'Califica este producto')+'</b></p><div class="bigstars" role="radiogroup" aria-label="Tu calificación">'+btns+'</div><textarea class="field" name="coment" rows="3" placeholder="Cuéntanos tu experiencia (opcional)" aria-label="Tu reseña">'+(yo?esc(yo.t):'')+'</textarea><p id="rErr" role="alert" style="color:var(--err);font-size:.9rem"></p><div class="btns"><button class="btn" type="submit">'+(yo?'Guardar cambios':'Enviar reseña')+'</button>'+(yo?'<button class="btn ghost" type="button" id="rCancel">Cancelar</button><button class="btn ghost" type="button" id="rDel">Eliminar mi reseña</button>':'')+'</div></form>';
  }
  var revs=r.slice().sort(function(a,b){return b.f-a.f}).map(function(x){return '<div class="rev">'+(x.u===cuenta&&fotoActual()?'<span class="av"><img src="'+fotoActual()+'" alt=""></span>':'<span class="av">U</span>')+'<div><b>'+(x.u===cuenta?esc(usuario):'Usuario')+'</b>'+(x.u===cuenta?' <small class="mine">Tu reseña</small>':'')+'<div>'+estrellas(x.c)+' <small>'+fecha(x.f)+'</small></div>'+(x.t?'<p>'+esc(x.t)+'</p>':'')+'</div></div>'}).join("");
  det.innerHTML='<a class="back" href="#productos">‹ Volver a productos</a>'+
  '<div class="pd"><div class="pd-img" style="background:'+p.color+'">'+p.emoji+'</div><div class="pd-info"><h1>'+p.nombre+'</h1><div class="tags" aria-label="Categorías">'+tags+'</div><p>'+(n?estrellas(pr)+' <b>'+pr.toFixed(1)+'</b> <small class="cat">('+n+')</small>':'<small class="cat">Sin calificaciones todavía</small>')+'</p><p>'+p.desc+'</p><a class="btn" href="chatty.html">Consultar disponibilidad</a></div></div>'+
  '<section class="panelbox compact" id="comentarios"><h2>Calificaciones y reseñas</h2><div class="rhead"><div class="ravg"><b>'+(n?pr.toFixed(1):'–')+'</b>'+(n?estrellas(pr):'')+'<small class="cat">'+(n?n+(n===1?' reseña':' reseñas'):'Aún no hay reseñas')+'</small></div><div class="rbars">'+bars+'</div></div>'+form+(n?'<div class="rlist">'+revs+'</div>':'')+'</section>';
}
det.addEventListener("click",function(e){
  var s=e.target.closest(".star-btn");
  if(s){notaSel=+s.dataset.v;[].forEach.call(det.querySelectorAll(".star-btn"),function(b){b.classList.toggle("on",+b.dataset.v<=notaSel);b.setAttribute("aria-checked",+b.dataset.v===notaSel)});return}
  if(e.target.closest("#rAgain")){document.getElementById("confDlg").showModal();return}
  if(e.target.closest("#rCancel")){editando=false;detalle(prodActual);return}
  if(e.target.closest("#rDel")){editando=false;prodActual.resenas=prodActual.resenas.filter(function(x){return x.u!==cuenta});guardarRes();detalle(prodActual);render();toast("Reseña eliminada")}
});
det.addEventListener("submit",function(e){
  e.preventDefault();var p=prodActual,err=det.querySelector("#rErr");
  if(!cuenta)return;
  if(!notaSel){err.textContent="Elige de 1 a 5 estrellas.";return}
  var t=e.target.coment.value.trim(),yo=p.resenas.filter(function(x){return x.u===cuenta})[0];
  if(yo){yo.c=notaSel;yo.t=t;yo.f=Date.now()}else p.resenas.unshift({u:cuenta,c:notaSel,t:t,f:Date.now()});
  guardarRes();editando=false;detalle(p);render();toast(yo?"Reseña actualizada":"Reseña enviada, ¡gracias!");
});
document.getElementById("confYes").onclick=function(){document.getElementById("confDlg").close();editando=true;detalle(prodActual);var t=det.querySelector("textarea");if(t)t.focus()};
var prodActual=null,VISTAS=["catalogo","detalle","visitados","nosotros","blog"];
function renderVistos(){
  var l=vistos.map(function(i){return productos[i]});
  document.getElementById("gridVistos").innerHTML=l.length?l.map(tarjeta).join(""):'<p class="empty">Aún no has visto ningún producto. <a href="#top">Explora el catálogo</a>.</p>';
  document.getElementById("clearVistos").hidden=!l.length;
}
function limpiarVistos(){vistos=[];lsSet("vistos",vistos);renderVistos();toast("Historial borrado")}
document.getElementById("clearVistos").onclick=limpiarVistos;
function ruta(x){
  var h=typeof x==="string"?x:location.hash,m=/^#producto-(\d+)$/.exec(h),v;
  if(h==="#contacto"){var f=document.getElementById("contacto");if(f)f.scrollIntoView();return}
  if(m&&productos[+m[1]])v="detalle";
  else if(h==="#visitados"||h==="#nosotros"||h==="#blog")v=h.slice(1);
  else v="catalogo";
  VISTAS.forEach(function(id){document.getElementById(id).hidden=id!==v});
  if(v==="detalle"){prodActual=productos[+m[1]];editando=false;vistos=[prodActual.id].concat(vistos.filter(function(x){return x!==prodActual.id})).slice(0,12);lsSet("vistos",vistos);detalle(prodActual);window.scrollTo(0,0)}
  else if(v==="visitados"){renderVistos();window.scrollTo(0,0)}
  else if(v==="catalogo"){render();var el=h.length>1&&document.getElementById(h.slice(1));if(el)el.scrollIntoView();else window.scrollTo(0,0)}
  else window.scrollTo(0,0);
}
// Ajustes
var PALETA={verde:["#1f6f68","#4fb8ad"],azul:["#2b5fb4","#7aa7f0"],morado:["#7a45b5","#b891e6"],naranja:["#c4571a","#f0a070"],rosa:["#b83a6b","#ef8fb3"]};
var TXT={pequeno:"14px",normal:"16px",grande:"18px"};
function oscuro(){return AJ.tema==="dark"||(AJ.tema==="auto"&&matchMedia("(prefers-color-scheme: dark)").matches)}
function aplicarAJ(){
  var r=document.documentElement,d=oscuro(),c=PALETA[AJ.color]||PALETA.verde;
  if(AJ.tema==="auto")r.removeAttribute("data-theme");else r.setAttribute("data-theme",AJ.tema);
  r.style.setProperty("--brand",c[d?1:0]);r.style.setProperty("--brand-ink",d?"#0c1514":"#ffffff");
  r.style.fontSize=TXT[AJ.texto]||"16px";
  document.getElementById("setTema").value=AJ.tema;
  document.getElementById("setTexto").value=AJ.texto;
  document.getElementById("setPag").value=String(AJ.porPag);
  document.getElementById("setCar").checked=AJ.carrusel;
  document.getElementById("setTags").checked=AJ.etiquetas;
  [].forEach.call(document.querySelectorAll(".swb"),function(b){b.setAttribute("aria-checked",b.dataset.c===AJ.color)});
  lsSet("aj",AJ);
}
function recargarVista(){render();if(!document.getElementById("visitados").hidden)renderVistos()}
document.getElementById("setTema").onchange=function(){AJ.tema=this.value;aplicarAJ()};
document.querySelector(".sw").addEventListener("click",function(e){var b=e.target.closest(".swb");if(b){AJ.color=b.dataset.c;aplicarAJ()}});
document.getElementById("setTexto").onchange=function(){AJ.texto=this.value;aplicarAJ()};
document.getElementById("setPag").onchange=function(){AJ.porPag=+this.value;POR_PAG=AJ.porPag;pagina=1;aplicarAJ();recargarVista()};
document.getElementById("setCar").onchange=function(){AJ.carrusel=this.checked;aplicarAJ();auto()};
document.getElementById("setTags").onchange=function(){AJ.etiquetas=this.checked;aplicarAJ();recargarVista()};
document.getElementById("setClear").onclick=limpiarVistos;
document.getElementById("setReset").onclick=function(){AJ=Object.assign({},DEF);POR_PAG=AJ.porPag;pagina=1;aplicarAJ();recargarVista();auto();toast("Ajustes restablecidos")};
try{matchMedia("(prefers-color-scheme: dark)").addEventListener("change",function(){if(AJ.tema==="auto")aplicarAJ()})}catch(x){}
aplicarAJ();
// Perfil
var ICON_USER=document.getElementById("profBtn").innerHTML;
function fotoActual(){var u=cuenta&&USUARIOS[cuenta];return(u&&u.foto)||""}
function avatarHTML(){var f=fotoActual();return f?'<img src="'+f+'" alt="Tu foto de perfil">':esc((usuario||"?").trim().charAt(0).toUpperCase())}
function pintarAvatar(){var b=document.getElementById("profBtn"),f=fotoActual();if(f){b.classList.add("has-photo");b.innerHTML='<img src="'+f+'" alt="">'}else{b.classList.remove("has-photo");b.innerHTML=ICON_USER}}
function pintarPerfil(){
  if(!cuenta)return;
  var u=USUARIOS[cuenta],f=fotoActual();
  document.getElementById("pAvatar").innerHTML=avatarHTML();
  document.getElementById("pHint").textContent=f?"✅ Esta es tu foto. Puedes cambiarla cuando quieras.":"📸 Por favor pon una foto de tu rostro";
  document.getElementById("pDel").hidden=!f;
  document.getElementById("pName").value=usuario;
  document.getElementById("pMail").textContent=cuenta+(u.desde?" · Miembro desde "+fecha(u.desde):"");
  var mis=[];productos.forEach(function(p){p.resenas.forEach(function(x){if(x.u===cuenta)mis.push({p:p,x:x})})});
  document.getElementById("pStats").innerHTML='<div><b>'+mis.length+'</b>reseñas</div><div><b>'+vistos.length+'</b>productos vistos</div>';
  document.getElementById("pRevs").innerHTML=mis.length?mis.map(function(m){return '<a class="mi-res" href="#producto-'+m.p.id+'" data-pclose><span>'+m.p.emoji+' '+m.p.nombre+'</span>'+estrellas(m.x.c)+'</a>'}).join(""):'<p class="cat" style="margin:0">Aún no has escrito reseñas.</p>';
}
function abrirPerfil(){pintarPerfil();profDlg.showModal()}
function procesarFoto(file){
  if(!file)return;
  if(!/^image\//.test(file.type)){toast("Elige un archivo de imagen");return}
  var r=new FileReader();
  r.onerror=function(){toast("No se pudo leer esa imagen")};
  r.onload=function(){var im=new Image();
    im.onerror=function(){toast("No se pudo leer esa imagen")};
    im.onload=function(){
      var S=256,c=document.createElement("canvas");c.width=c.height=S;
      var m=Math.min(im.width,im.height);
      c.getContext("2d").drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,S,S);
      USUARIOS[cuenta].foto=c.toDataURL("image/jpeg",.85);lsSet("usuarios",USUARIOS);
      sesion(cuenta);pintarPerfil();toast("Foto guardada");
    };
    im.src=r.result};
  r.readAsDataURL(file);
}
document.getElementById("pUp").onclick=function(){document.getElementById("pFile").click()};
document.getElementById("pSelfie").onclick=function(){document.getElementById("pCam").click()};
["pFile","pCam"].forEach(function(id){var i=document.getElementById(id);i.onchange=function(){procesarFoto(i.files[0]);i.value=""}});
document.getElementById("pDel").onclick=function(){if(!cuenta)return;delete USUARIOS[cuenta].foto;lsSet("usuarios",USUARIOS);sesion(cuenta);pintarPerfil();toast("Foto quitada")};
document.getElementById("pForm").onsubmit=function(e){e.preventDefault();var n=document.getElementById("pName").value.trim();if(n.length<2){toast("Escribe un nombre de al menos 2 letras");return}USUARIOS[cuenta].nombre=n;lsSet("usuarios",USUARIOS);sesion(cuenta);pintarPerfil();toast("Nombre actualizado")};
document.getElementById("pSet").onclick=function(){profDlg.close();setDlg.showModal()};
document.getElementById("pOut").onclick=function(){sesion(null);profDlg.close();toast("Sesión cerrada")};
document.addEventListener("click",function(e){if(e.target.closest("[data-pclose]"))profDlg.close()});

var salto=null;
function irA(h){salto=h;try{if(location.hash!==h)location.hash=h}catch(x){}setTimeout(function(){salto=null},150);ruta(h)}
document.addEventListener("click",function(e){var a=e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey)return;var h=a.getAttribute("href");if(h.length<2)return;e.preventDefault();irA(h)});
window.addEventListener("hashchange",function(){if(salto&&salto===location.hash){salto=null;return}ruta()});
sesion(lsGet("sesion",null));ruta();