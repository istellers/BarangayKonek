(function(){
var L=localStorage,d=document;
var raw=Storage.prototype.setItem,rawRm=Storage.prototype.removeItem,LOCAL=/^(bc_session|bc_layout|bc_barangay)$/,online=false,ver=0,mine={};
var call=function(m,u,b){try{var x=new XMLHttpRequest();x.open(m,u,false);if(b)x.setRequestHeader("Content-Type","application/json");x.send(b?JSON.stringify(b):null);return x.status===200?JSON.parse(x.responseText):null}catch(e){return null}};
var apply=function(r,ev){var ks=[];if(!r)return ks;for(var k in r.c){var o=r.c[k];if((mine[k]||0)>=o.v||LOCAL.test(k))continue;if(o.val==null)rawRm.call(L,k);else raw.call(L,k,o.val);ks.push(k)}ver=r.v;if(ev)ks.forEach(function(k){window.dispatchEvent(new StorageEvent("storage",{key:k}))});return ks};
Storage.prototype.setItem=function(k,v){raw.call(this,k,v);if(this===L&&online&&!LOCAL.test(k)){var r=call("POST","api/set",{key:k,value:String(v)});if(r)mine[k]=r.v}};
var first=call("GET","api/sync?v=0");if(first){online=true;apply(first,false)}
var SU="admin.barangay@konek.com";
var g=function(k,v){try{var x=JSON.parse(L.getItem(k));return x==null?v:x}catch(e){return v}};
var s=function(k,v){try{L.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
var norm=function(e){return String(e||"").trim().toLowerCase()};
var hs=function(t){var a=3735928559,b=1103547991,c;for(var i=0;i<t.length;i++){c=t.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36)};
var LEG={Pending:"Requested",Received:"Requested","In Review":"Approved","Ready for PickUp":"Finished",Completed:"Finished"};
var CLS={Requested:"pend",Approved:"ready",Finished:"ok",Rejected:"rej"};
var subs=[];
var B=window.BCS={ST:["Requested","Approved","Finished","Rejected"],get:g,set:s,norm:norm,
 cls:function(x){return CLS[x]||"recv"},
 users:function(){return g("bc_users",{})},
 sess:function(){return g("bc_session",null)},
 me:function(){var x=B.sess();return x&&x.email?B.users()[x.email]||null:null},
 name:function(){var u=B.me(),p=u&&u.p;return p?(p.first+" "+p.last).trim():u?(u.first+" "+u.last).trim():"Resident"},
 patch:function(o){B.fresh();var x=B.sess(),u=B.users();if(!x||!u[x.email])return false;for(var k in o)u[x.email][k]=o[k];return s("bc_users",u)},
 admin:function(a){var x=B.sess();if(x){x.admin=!!a;s("bc_session",x)}},
 fresh:function(){if(online)apply(call("GET","api/sync?v="+ver),true)},
 setUser:function(e,fn){B.fresh();var u=B.users();if(!u[e])return false;fn(u[e]);return s("bc_users",u)},
 register:function(r){B.fresh();var e=norm(r.email),u=B.users();if(u[e])return"An account with this email already exists. Please log in.";
  u[e]={email:e,pw:hs(e+":"+r.pw),first:r.first,last:r.last,phone:r.phone,p:null};
  if(!s("bc_users",u))return"Could not save your account. Browser storage may be full.";s("bc_session",{email:e,admin:false});return""},
 login:function(email,pw,adm){var e=norm(email),u=B.users()[e];if(!u)return{err:"No account found for this email."};
  if(u.pw!==hs(e+":"+pw))return{err:"Incorrect password."};
  if(u.su){s("bc_session",{email:e,admin:false});return{user:u}}var a=!!(u.p&&u.p.role==="admin");
  if(adm&&!a)return{err:u.p&&u.p.ap==="pending"?"Your admin request is still waiting for approval.":u.p&&u.p.ap==="rejected"?"Your admin request was not approved.":"This account does not have admin access."};s("bc_session",{email:e,admin:a});return{user:u}},
 logout:function(){try{L.removeItem("bc_session")}catch(e){}},
 key:function(k){var x=B.sess();return k+":"+(x?x.email:"")},
 photo:function(){try{return L.getItem(B.key("bc_photo"))}catch(e){return null}},
 setPhoto:function(v){try{L.setItem(B.key("bc_photo"),v)}catch(e){}},
 health:function(){return g(B.key("bc_health"),{v:{},i:[]})},
 setHealth:function(v){return s(B.key("bc_health"),v)},
 items:function(k){var a=g(k,[]),c=false;a.forEach(function(x){if(LEG[x.s]){x.s=LEG[x.s];c=true}});if(c)s(k,a);return a},
 save:function(k,a){return s(k,a)},
 mutate:function(k,fn){B.fresh();var a=B.items(k);a.forEach(fn);return s(k,a)},
 listen:function(fn){subs.push(fn)},
 toast:function(m){var t=d.querySelector(".toast");if(!t)return;t.textContent=m;t.classList.add("show");clearTimeout(B.tm);B.tm=setTimeout(function(){t.classList.remove("show")},3200)},
 badges:function(){var m=B.me(),p=m&&m.p;if(!p||!p.barangay)return;var c=p.barangay.code,adm=!!d.querySelector('nav a[href="admin-documents.html"]');
  var map=adm?{"admin-documents.html":["bc_docs","na"],"admin-complaints.html":["bc_complaints","na"]}:{"document-request.html":["bc_docs","ru"],"complaints.html":["bc_complaints","ru"]};
  Object.keys(map).forEach(function(h){var a=d.querySelector('nav a[href="'+h+'"]');if(!a)return;var f=map[h][1],n=B.items(map[h][0]).filter(function(x){return x.b===c&&(adm||x.u===m.email)&&x[f]}).length,b=a.querySelector(".nb");
   if(!n){if(b)b.remove();return}if(!b){b=d.createElement("b");b.className="nb";a.appendChild(b)}b.textContent=n})}
};
var pg=location.pathname.split("/").pop()||"index.html",pub={"index.html":1,"register.html":1,"admin-login.html":1,"onboarding.html":1};
var go=function(u){d.documentElement.hidden=true;location.replace(u)};
var us=B.users();if(!us[SU]){us[SU]={email:SU,pw:"2fmpmhalem9",first:"Barangay",last:"Super Admin",phone:"",su:true,p:null};s("bc_users",us)}
var m=B.me(),a=m&&m.p&&m.p.role==="admin";
if(m&&m.su){if(pg!=="super-admin.html")go("super-admin.html")}
else if(pg==="super-admin.html")go("index.html");
else if(!pub[pg]){if(!m)go("index.html");else if(!m.p)go("onboarding.html");else if(pg.indexOf("admin-")===0&&!a)go("admin-login.html")}
else if(pg==="onboarding.html"&&(!m||m.p))go(m?a?"admin-dashboard.html":"dashboard.html":"index.html");
var AP={pending:"Your admin account request is waiting for approval from the Barangay Super Admin. You can use the resident features in the meantime.",approved:"Your admin account was approved. Use the role switch beside your name to open the Admin dashboard.",rejected:"Your admin account request was not approved.",ended:"Your admin term has ended. Your account is now a resident account."};
var run=function(){B.badges();var mn=d.querySelector(".main"),ap=m&&m.p&&m.p.ap;
 if(mn&&ap&&AP[ap]&&(ap==="pending"||B.get(B.key("bc_apseen"),"")!==ap)){var bn=d.createElement("div"),b=d.createElement("button");bn.className="alb info";bn.textContent=AP[ap];if(ap!=="pending"){b.type="button";b.textContent="Dismiss";b.onclick=function(){s(B.key("bc_apseen"),ap);bn.remove()};bn.appendChild(b)}mn.insertBefore(bn,mn.firstChild)}
 if(!m||!m.p||!m.p.barangay)return;var c=m.p.barangay.code,hs2=[];
 [["bc_docs","document request","document-request.html","admin-documents.html"],["bc_complaints","complaint","complaints.html","admin-complaints.html"]].forEach(function(k){if(pg===k[2]||pg===k[3])return;var n=B.items(k[0]).filter(function(x){return x.b===c&&(a&&d.querySelector('nav a[href^="admin-"]')?x.na:x.u===m.email&&x.ru)});if(n.length)hs2.push(n.length+" "+(a&&d.querySelector('nav a[href^="admin-"]')?"new ":"updated ")+k[1]+(n.length>1?"s":""))});
 if(hs2.length&&!d.querySelector(".toast.show"))B.toast(hs2.join(" and ")+".")};
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",run);else run();
window.addEventListener("storage",function(e){if(e.key==="bc_docs"||e.key==="bc_complaints"){B.badges();subs.forEach(function(f){f()})}});
function recheck(){var x=B.sess();if(!x)return;var u=B.users()[x.email];if(!u){B.logout();location.replace("index.html");return}if(u.su)return;var ad=!!(u.p&&u.p.role==="admin");if(!!x.admin!==ad){B.admin(ad);location.reload()}}
if(online)setInterval(function(){var x=new XMLHttpRequest();x.open("GET","api/sync?v="+ver);x.onload=function(){if(x.status!==200)return;try{if(apply(JSON.parse(x.responseText),true).indexOf("bc_users")>-1)recheck()}catch(e){}};x.send()},2500);
})();
