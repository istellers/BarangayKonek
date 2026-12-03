
(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var get=function(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}},set=function(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
var toast=BCS.toast;
var el=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
var U=BCS.me(),P=U&&U.p,B=P&&P.barangay,key=B?"bc_b_"+B.code:null;
var S=function(){var d=key&&get(key);return d||{o:[],a:{}}},save=function(d){return key&&set(key,d)};

var API="https://psgc.gitlab.io/api",cache={};
function J(u){return cache[u]||(cache[u]=fetch(API+u).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).catch(function(e){delete cache[u];throw e}))}
var srt=function(a){return a.sort(function(x,y){return x.name.localeCompare(y.name)})},mp=function(a){return a.map(function(x){return{code:x.code,name:x.name}})};
function provinces(){return Promise.all([J("/provinces.json"),J("/districts.json").catch(function(){return[]})]).then(function(r){return srt(mp(r[0]).map(function(x){x.k="p";return x})).concat(srt(mp(r[1]).map(function(x){x.k="d";x.name="Metro Manila - "+x.name;return x})))})}
function cities(p){return J("/"+(p.k==="d"?"districts":"provinces")+"/"+p.code+"/cities-municipalities.json").then(function(a){return srt(mp(a))})}
function brgys(c){return J("/cities-municipalities/"+c.code+"/barangays.json").then(function(a){if(a.length)return a;return J("/cities-municipalities/"+c.code+"/sub-municipalities.json").then(function(s){return Promise.all(s.map(function(m){return J("/sub-municipalities/"+m.code+"/barangays.json")})).then(function(r){return[].concat.apply([],r)})})}).then(function(a){return srt(mp(a))})}
function DD(id,ph){var r=$("#"+id);if(!r)return null;var b=$(".field",r),sp=$("span",b),m=$(".menu",r),q=$(".dsrch",r),o=$(".dlist",r),h=$("input[type=hidden]",r),items=[],msg="",d={val:null,onpick:null};
 function draw(){var t=q.value.toLowerCase(),n=0;o.innerHTML="";items.forEach(function(x){if(t&&x.name.toLowerCase().indexOf(t)<0)return;var a=document.createElement("a");a.href="#";a.setAttribute("role","option");a.textContent=x.name;a.onclick=function(e){e.preventDefault();pick(x)};o.appendChild(a);n++});if(!n){var p=document.createElement("p");p.className="dnone";p.textContent=msg||"No results";o.appendChild(p)}}
 function pick(x){d.val=x;h.value=x.code;sp.textContent=x.name;b.classList.add("chosen");m.classList.remove("open");if(d.onpick)d.onpick(x)}
 d.reset=function(dis,text){d.val=null;h.value="";b.classList.remove("chosen");items=[];msg="";b.disabled=!!dis;sp.textContent=dis&&text?text:ph;q.value="";draw()};
 d.set=function(a){items=a;msg="";b.disabled=false;sp.textContent=ph;draw()};
 d.fail=function(){d.reset(false);msg="Could not load the list. Check your internet connection and try again.";draw()};
 b.onclick=function(e){e.stopPropagation();$$(".dd .menu.open").forEach(function(x){if(x!==m)x.classList.remove("open")});m.classList.toggle("open");if(m.classList.contains("open")){q.value="";draw();q.focus()}};
 q.onclick=m.onclick=function(e){e.stopPropagation()};q.oninput=draw;return d}
document.addEventListener("click",function(){$$(".dd .menu.open").forEach(function(x){x.classList.remove("open")})});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){$$(".dd .menu.open").forEach(function(x){x.classList.remove("open")});$$(".modal").forEach(function(m){m.hidden=true})}});
var dp,dc,db;function initDD(){if(dp)return;dp=DD("ddp","Select Province");if(!dp)return;dc=DD("ddc","Select City / Municipality"),db=DD("ddb","Select Barangay");
 dc.reset(true,"Select a province first");db.reset(true,"Select a city / municipality first");dp.reset(true,"Loading provinces...");
 provinces().then(dp.set).catch(dp.fail);
 var tk=0;dp.onpick=function(p){var n=++tk;db.reset(true,"Select a city / municipality first");dc.reset(true,"Loading...");cities(p).then(function(a){if(n===tk)dc.set(a)}).catch(function(){if(n===tk)dc.fail()})};
 dc.onpick=function(c){var n=++tk;db.reset(true,"Loading...");brgys(c).then(function(a){if(n===tk)db.set(a)}).catch(function(){if(n===tk)db.fail()})};
 window.bcCollect=function(role,pos){var p=dp.val,c=dc.val,b=db.val;if(!p||!c||!b){toast("Please select your province, city / municipality and barangay.");return null}
  var g=BCS.me()||{};var y=new Date(),n=Date.now().toString().slice(-6);return{first:$("#sfn").value.trim(),last:$("#sln").value.trim(),middle:$("#smn").value.trim(),civil:$("#scs").value,idno:b.code+"-"+y.getFullYear()+"-"+n,issued:y.toISOString().slice(0,10),email:g.email||"",phone:g.phone||"",role:role,position:pos,dob:$("#sdob").value,sex:$("#ssex").value,house:$("#shouse").value.trim(),barangay:{code:b.code,name:b.name,city:c.name,province:p.name}}}}
if($("#sf"))initDD();

if($("#idn")&&P){var up=function(s){return(s||"").toUpperCase()};
 $("#idd").textContent=P.dob?new Date(P.dob+"T00:00").toLocaleDateString("en-US",{month:"long",day:"2-digit",year:"numeric"}):"—";
 $("#ids").textContent=P.sex||"—";
 $("#ida").textContent=[P.house,B&&"Brgy. "+B.name].filter(Boolean).join(", ");
 var fd=function(d){return new Date(d+"T00:00").toLocaleDateString("en-US",{month:"2-digit",day:"2-digit",year:"numeric"})},is=P.issued||new Date().toISOString().slice(0,10),vu=new Date(is+"T00:00");vu.setFullYear(vu.getFullYear()+3);
 $("#idn").textContent=up(P.last)+", "+up(P.first);
 if($("#idm"))$("#idm").textContent=P.middle?up(P.middle):"—";
 $("#idc").textContent=P.civil||"—";
 if($("#idi"))$("#idi").textContent=fd(is);
 $("#idv").textContent=fd(vu.toISOString().slice(0,10));
 $("#idno").textContent=P.idno||(B?B.code:"")+"-"+is.slice(0,4)+"-000001";
 if($("#idprov"))$("#idprov").textContent=B?"Province of "+B.province:"Province of —";
 if($("#idcity"))$("#idcity").textContent=B?"City / Municipality of "+B.city:"City / Municipality of —";
 if($("#idbrgy"))$("#idbrgy").textContent=B?"BARANGAY "+up(B.name):"BARANGAY —";
 $("#idg").textContent=B?"Province of "+B.province+" • City/Municipality of "+B.city+" • Barangay "+B.name:"—";
 var ph0=BCS.photo();if(ph0)$("#idp").style.background='url("'+ph0+'") center/cover'}

if($('[data-k="name"]')){var a=S().a||{},D={name:B?B.name:"No barangay selected",loc:B?B.city+", "+B.province:"",res:"—",hh:"—",purok:"—",area:"—",phone:"0912 345 6789",email:"barangaykonek@gmail.com",hist:"No history has been added yet.",vision:"Not yet set by the barangay.",mission:"Not yet set by the barangay."};
 $$("[data-k]").forEach(function(e){var k=e.dataset.k;e.textContent=(a[k]!=null&&a[k]!=="")?a[k]:D[k]});
 var ed=$("#ed"),fx=function(e){return e.dataset.k!=="name"&&e.dataset.k!=="loc"};
 if(ed){var tg=function(v){$$("[data-k]").filter(fx).forEach(function(e){e.contentEditable=v})};
  ed.onclick=function(){tg(true);toast("Editing enabled. Click any text to change it.")};
  $("#sv").onclick=function(){var n={};$$("[data-k]").filter(fx).forEach(function(e){var t=e.textContent.trim();if(t!==D[e.dataset.k])n[e.dataset.k]=t});tg(false);var d=S();d.a=n;toast(save(d)?"Changes saved.":"Could not save.")}}}
var TEAM=[["Rhea Diane Bisa","rhea"],["Gian Kristoff Balahadia","gian"],["Cyrun Jhon Ramos","cyrun"],["Cristel Joy Ison","cristel"]];
var os=$("#osecs");
if(os){var h=document.createElement("div");h.className="osec";h.innerHTML="<span>The Team Behind BarangayKonek</span>";var g=document.createElement("div");g.className="off";
TEAM.forEach(function(t){var c=document.createElement("div"),av=document.createElement("div"),im=new Image(),n=document.createElement("b"),r=document.createElement("small");c.className="of";av.className="av tm";im.alt=t[0];im.onerror=function(){av.textContent=t[0].split(" ").map(function(w){return w[0]}).slice(0,2).join("")};im.src="images/team/"+t[1]+".jpg";av.appendChild(im);n.textContent=t[0];r.textContent="Team Member";c.appendChild(av);c.appendChild(n);c.appendChild(r);g.appendChild(c)});os.appendChild(h);os.appendChild(g)}
var cb=$("#cbm");if(cb){$("#chBrgy").onclick=function(){cb.hidden=false;initDD()};$(".x",cb).onclick=function(){cb.hidden=true};cb.onclick=function(e){if(e.target===cb)cb.hidden=true};
 $("#cbs").onclick=function(){if(!dp||!dp.val||!dc.val||!db.val){toast("Please select your province, city / municipality and barangay.");return}
  var q=P||{};q.barangay={code:db.val.code,name:db.val.name,city:dc.val.name,province:dp.val.name};BCS.patch({p:q});try{localStorage.setItem("bc_barangay",q.barangay.code)}catch(e){}location.reload()}}
window.BCX={S:S,save:save,B:B,P:P,el:el,toast:toast,get:get,set:set};
})();
