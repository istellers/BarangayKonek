(function(){
var K="bc_layout",d=document,h=d.documentElement;
function mode(){try{return localStorage.getItem(K)||"auto"}catch(e){return"auto"}}
function eff(){var m=mode();return m==="auto"?(window.innerWidth<=820?"phone":"desktop"):m}
function closeMenu(){h.classList.remove("menu");var b=d.querySelector(".burger");if(b)b.setAttribute("aria-expanded","false")}
function apply(){var e=eff(),v=d.querySelector("meta[name=viewport]");
 h.classList.toggle("ph",e==="phone");h.classList.toggle("dk",e==="desktop");if(e!=="phone")closeMenu();
 if(v)v.setAttribute("content",mode()==="desktop"?"width=1280":"width=device-width,initial-scale=1");
 var c=d.getElementById("lycur");if(c)c.textContent="Current layout: "+(e==="phone"?"Phone":"Windows / Laptop")+(mode()==="auto"?" (auto)":"");
 [].forEach.call(d.querySelectorAll(".lyopts button"),function(b){b.classList.toggle("on",b.dataset.m===mode())})}
apply();
var rt;window.addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(function(){if(mode()==="auto")apply()},120)});
function init(){
 var side=d.querySelector(".side"),app=d.querySelector(".app");
 var m=d.createElement("div");m.className="modal";m.id="lymodal";m.hidden=true;
 m.innerHTML='<div class="mbox"><button class="x" type="button" aria-label="Close">×</button><h3>Settings</h3><p class="meta">Choose how BarangayKonek is displayed on this device.</p><div class="lyopts"><button type="button" data-m="auto"><b>Auto</b><small>Fits your screen</small></button><button type="button" data-m="phone"><b>Phone</b><small>Mobile layout</small></button><button type="button" data-m="desktop"><b>Windows / Laptop</b><small>Full layout</small></button></div><p class="meta" id="lycur"></p></div>';
 d.body.appendChild(m);
 var open=function(e){if(e)e.preventDefault();closeMenu();m.hidden=false;apply()};
 m.onclick=function(e){if(e.target===m)m.hidden=true};m.querySelector(".x").onclick=function(){m.hidden=true};
 [].forEach.call(m.querySelectorAll(".lyopts button"),function(b){b.onclick=function(){try{localStorage.setItem(K,b.dataset.m)}catch(e){}apply();m.hidden=true}});
 if(side&&app){
  var t=d.createElement("header");t.className="mtop";
  t.innerHTML='<button class="burger" type="button" aria-label="Menu" aria-expanded="false"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/></svg></button><img src="images/logo.svg" alt=""><span>Barangay<b>Konek</b></span>';
  app.parentNode.insertBefore(t,app);
  var sc=d.createElement("div");sc.className="scrim";d.body.appendChild(sc);sc.onclick=closeMenu;
  t.querySelector(".burger").onclick=function(){var o=h.classList.toggle("menu");this.setAttribute("aria-expanded",o)};
  var s=d.createElement("button");s.type="button";s.className="stgbtn";s.innerHTML='<span><i class="i ic-gear"></i></span>Settings';s.onclick=open;
  var lo=side.querySelector(".logout");side.insertBefore(s,lo||null);
  d.addEventListener("keydown",function(e){if(e.key==="Escape")closeMenu()});
 }else{var f=d.createElement("button");f.type="button";f.className="fabset";f.setAttribute("aria-label","Settings");f.innerHTML='<i class="i ic-gear"></i>';f.onclick=open;d.body.appendChild(f)}
 apply()}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",init);else init();
})();
