(function(){
var $=function(s){return document.querySelector(s)};
var el=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
var skip={},cur=null,seen=-1,pm=$("#pm");
var nm=function(u){return((u.p?u.p.first+" "+u.p.last:u.first+" "+u.last)||"").trim()};
var loc=function(u){var b=u.p&&u.p.barangay;return b?"Brgy. "+b.name+", "+b.city+", "+b.province:"—"};
var dt=function(t){return t?new Date(t).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}):"—"};
var all=function(f){var u=BCS.users();return Object.keys(u).map(function(k){return u[k]}).filter(function(x){return !x.su&&x.p&&f(x.p)})};
var pend=function(){return all(function(p){return p.ap==="pending"}).sort(function(a,b){return a.p.rq-b.p.rq})};
function btn(t,c,fn){var b=el("button","btn sm "+c,t);b.type="button";b.onclick=fn;return b}
function row(tb,u,cells,acts){var tr=el("tr");cells.forEach(function(c){tr.appendChild(el("td",0,c||"—"))});var a=el("td");acts.forEach(function(b){a.appendChild(b)});tr.appendChild(a);tb.appendChild(tr)}
function decide(u,ok){BCS.setUser(u.email,function(x){x.p.ap=ok?"approved":"rejected";x.p.role=ok?"admin":"resident";x.p.at=Date.now()});BCS.toast((ok?"Approved: ":"Rejected: ")+nm(u));pm.hidden=true;cur=null;render();popup()}
function render(){var tb=$("#preq"),p=pend();tb.innerHTML="";$("#ph").textContent="Pending Requests ("+p.length+")";
 if(!p.length){var r=el("tr"),c=el("td","none","No pending admin requests.");c.colSpan=6;r.appendChild(c);tb.appendChild(r)}
 p.forEach(function(u){row(tb,u,[nm(u),u.email,u.p.position,loc(u),dt(u.p.rq)],[btn("Review","",function(){open(u)})])});
 var q=$("#aq").value.trim().toLowerCase(),a=all(function(p){return p.ap==="approved"&&p.role==="admin"}).filter(function(u){return!q||[nm(u),u.email,u.p.position,loc(u)].join(" ").toLowerCase().indexOf(q)>-1}).sort(function(x,y){return nm(x).localeCompare(nm(y))});
 var lb=$("#alist");lb.innerHTML="";$("#ah").textContent="Admin Accounts ("+a.length+")";
 if(!a.length){var r2=el("tr"),c2=el("td","none",q?"No matching admins.":"No approved admins yet.");c2.colSpan=6;r2.appendChild(c2);lb.appendChild(r2)}
 a.forEach(function(u){row(lb,u,[nm(u),u.email,u.p.position,loc(u),dt(u.p.at)],[btn("Remove (term ended)","alt",function(){if(!confirm("Remove admin access for "+nm(u)+"? Their account becomes a resident account."))return;BCS.setUser(u.email,function(x){x.p.ap="ended";x.p.role="resident";x.p.en=Date.now()});BCS.toast("Admin access removed: "+nm(u));render()})])});
 if(p.length>seen&&seen>=0)BCS.toast("New admin account request received.");seen=p.length}
function open(u){cur=u;var b=$("#pb");b.innerHTML="";[["Name",nm(u)],["Email",u.email],["Contact",u.phone],["Position",u.p.position],["Barangay",loc(u)],["Requested",dt(u.p.rq)]].forEach(function(r){var d=el("div","blk2");d.appendChild(el("small",0,r[0]));d.appendChild(el("p",0,r[1]||"—"));b.appendChild(d)});pm.hidden=false}
function popup(){if(!pm.hidden)return;var n=pend().filter(function(u){return!skip[u.email]})[0];if(n)open(n)}
$("#ap").onclick=function(){if(cur)decide(cur,true)};$("#rj").onclick=function(){if(cur)decide(cur,false)};
var later=function(){if(cur)skip[cur.email]=1;pm.hidden=true;cur=null};
pm.querySelector(".x").onclick=later;pm.onclick=function(e){if(e.target===pm)later()};
$("#aq").oninput=render;
window.addEventListener("storage",function(e){if(e.key==="bc_users"){render();popup()}});
render();popup();
})();
