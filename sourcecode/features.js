(function(){var X=window.BCX;if(!X)return;
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var el=X.el,toast=X.toast,get=X.get,set=X.set,S=X.S,save=X.save,B=X.B,P=X.P,code=B&&B.code;
var sv=function(fn){BCS.fresh();var d=S();fn(d);save(d)},ld=BCS.items,mine=function(k){return ld(k).filter(function(x){return x.b===code})};
var iso=function(){var d=new Date(),p=function(n){return(n<10?"0":"")+n};return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())};
var fdate=function(t){var a=t.split("-");return new Date(+a[0],a[1]-1,+a[2]).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})};
var ftime=function(t){var a=t.split(":"),h=+a[0];return(h%12||12)+":"+a[1]+" "+(h<12?"AM":"PM")},money=function(n){return"₱ "+Number(n).toLocaleString("en-PH")};
var CATS=["Clean-up Drive","Liga","Health","Meeting","Other"];
function bd(s){return el("span","bd "+BCS.cls(s),s)}
function mutate(k,id,fn){BCS.mutate(k,function(x){if(x.id===id)fn(x)})}
function empty(tb,n,t){var r=el("tr"),c=el("td","none",t);c.colSpan=n;r.appendChild(c);tb.appendChild(r)}
function modal(id,html){var m=$("#"+id);if(!m){m=el("div","modal");m.id=id;m.hidden=true;m.innerHTML=html;document.body.appendChild(m);m.onclick=function(e){if(e.target===m)m.hidden=true};$(".x",m).onclick=function(){m.hidden=true}}return m}
function ask(title,fields,cb,note){var m=modal("gm",'<form class="mbox"><button class="x" type="button" aria-label="Close">×</button><h3></h3><p class="meta"></p><div class="gf"></div><button class="btn" type="submit" style="width:100%">Save</button></form>');
 $("h3",m).textContent=title;$(".meta",m).textContent=note||"";var g=$(".gf",m),ins=[];g.innerHTML="";
 fields.forEach(function(f){var i;if(f.o){i=el("select","sel");f.o.forEach(function(o){i.appendChild(el("option",0,o))})}else if(f.t==="textarea")i=document.createElement("textarea");else{i=document.createElement("input");i.type=f.t||"text"}
  if(f.ph)i.placeholder=f.ph;if(f.req)i.required=true;if(f.v!=null)i.value=f.v;g.appendChild(el("label",0,f.l));g.appendChild(i);ins.push(i)});
 $("form",m).onsubmit=function(e){e.preventDefault();m.hidden=true;cb(ins.map(function(i){return i.value.trim()}))};m.hidden=false;ins[0].focus()}
function info(title,rows){var m=modal("im",'<div class="mbox"><button class="x" type="button" aria-label="Close">×</button><h3></h3><div class="ib"></div></div>');$("h3",m).textContent=title;var b=$(".ib",m);b.innerHTML="";
 rows.forEach(function(r){var d=el("div","blk2");d.appendChild(el("small",0,r[0]));d.appendChild(el("p",0,r[1]||"—"));b.appendChild(d)});m.hidden=false}
var newest=function(a,b){return b.id-a.id},pinned=function(a,b){return(b.pin?1:0)-(a.pin?1:0)||b.id-a.id};
var HL=[["National Emergency","911"]];
var DH=[],DN=[];
(function(){var d=S();if(d.seeded)return;var b=Date.now(),n=new Date();n.setDate(n.getDate()+((6-n.getDay()+7)%7||7));var p=function(x){return(x<10?"0":"")+x};
d.h=HL.map(function(x,i){return{id:b+i,l:x[0],n:x[1]}}).concat(d.h||[]);
d.n=[{id:b+99,cat:"Clean-up Drive",title:"Barangay Clean-up Drive This Saturday",msg:"All residents are invited to join our barangay-wide clean-up drive. Please bring gloves, trash bags, and brooms. Meet at the Barangay Hall.",d:n.getFullYear()+"-"+p(n.getMonth()+1)+"-"+p(n.getDate()),tm:"07:00",pin:true,t:iso()}].concat(d.n||[]);
DH=d.h;DN=d.n;d.seeded=true;save(d)})();

if($("#hb"))$("#hb").textContent=B?B.name+", "+B.city:"No barangay selected";if($("#gn")&&P)$("#gn").textContent=String(P.first||"").trim().split(/\s+/)[0];
var fn=$("#dv")&&$(".form input:not([type=hidden])");if(fn&&P&&!fn.value)fn.value=P.first+" "+P.last;

function rOh(){var o=S().oh||{};if($("#ohv"))$("#ohv").textContent=o.h||"Not set";if($("#ohd"))$("#ohd").textContent=o.d||""}rOh();
if($("#ohEdit"))$("#ohEdit").onclick=function(e){e.preventDefault();var o=S().oh||{};ask("Office hours",[{l:"Hours",req:1,ph:"7:00 AM - 4:00 PM",v:o.h},{l:"Days",ph:"Monday - Saturday",v:o.d}],function(v){sv(function(d){d.oh={h:v[0],d:v[1]}});rOh()})};

var hot=$("#hot"),admH=!!$("#hlAdd");
function row(l,n,id){var r=el("div"),s=el("span",0,l);r.appendChild(s);r.appendChild(document.createTextNode(n));if(admH&&id){var x=el("button","xdel","×");x.type="button";x.setAttribute("aria-label","Delete");x.onclick=function(){sv(function(d){d.h=d.h.filter(function(y){return y.id!==id})});rHot()};r.appendChild(x)}return r}
function rHot(){hot.innerHTML="";(S().h||DH).forEach(function(x){hot.appendChild(row(x.l,x.n,x.id))})}
if(hot){rHot();if(admH)$("#hlAdd").onclick=function(){ask("Add hotline",[{l:"Name",req:1,ph:"e.g. Barangay Hall"},{l:"Number",req:1,ph:"09XXXXXXXXX"}],function(v){sv(function(d){(d.h=d.h||[]).push({id:Date.now(),l:v[0],n:v[1]})});rHot()})}}

function card(x){var c=el("article","card"+(x.pin?" full":"")),d=el("div");c.dataset.tag=x.cat;if(x.pin)c.appendChild(el("span","pin","Pinned"));d.appendChild(el("h4",0,x.title));d.appendChild(document.createTextNode(x.msg));
 if(x.d)d.appendChild(el("span","d",fdate(x.d)));if(x.tm)d.appendChild(el("span","t","Time: "+ftime(x.tm)));c.appendChild(d);var f=el("footer");f.appendChild(el("span",0,"• "+x.cat));f.appendChild(el("small",0,fdate(x.t)));c.appendChild(f);return c}
if($("#acards")){var l=(S().n||DN).sort(pinned);if(!l.length)$("#acards").appendChild(el("p","dnone wide","No announcements yet. Announcements posted by your barangay will appear here."));l.forEach(function(x){$("#acards").appendChild(card(x))})}
if($("#rann")){var r=(S().n||DN).sort(pinned).slice(0,3),h=$("#rann");if(!r.length)h.appendChild(el("p","dnone","No announcements yet."));r.forEach(function(x){var a=el("div","ann"),d=el("div");d.appendChild(el("b",0,x.title));d.appendChild(document.createTextNode(x.msg.length>90?x.msg.slice(0,90)+"…":x.msg));a.appendChild(d);a.appendChild(el("time",0,fdate(x.t)));h.appendChild(a)})}
function rPl(){var p=$("#plist");p.innerHTML="";var n=(S().n||DN).sort(pinned);if(!n.length){p.appendChild(el("p","dnone","No announcements posted yet."));return}
 n.forEach(function(x){var r=el("div","pst"),d=el("div"),a=el("div","acts");d.appendChild(el("b",0,x.title));d.appendChild(el("small",0,x.cat+" · posted "+fdate(x.t)+(x.pin?" · Pinned":"")));
  var e=el("a","lk","Edit"),z=el("a","lk red","Delete");e.href=z.href="#";
  e.onclick=function(ev){ev.preventDefault();ask("Edit announcement",[{l:"Category",o:CATS,v:x.cat},{l:"Title",req:1,v:x.title},{l:"Message",t:"textarea",req:1,v:x.msg},{l:"Pinned",o:["No","Yes"],v:x.pin?"Yes":"No"}],function(v){sv(function(s){s.n.forEach(function(y){if(y.id===x.id){y.cat=v[0];y.title=v[1];y.msg=v[2];y.pin=v[3]==="Yes"}})});rPl()})};
  z.onclick=function(ev){ev.preventDefault();if(confirm("Delete this announcement?")){sv(function(s){s.n=s.n.filter(function(y){return y.id!==x.id})});rPl()}};
  a.appendChild(e);a.appendChild(z);r.appendChild(d);r.appendChild(a);p.appendChild(r)})}
if($("#plist")){rPl();$("#af").onsubmit=function(e){e.preventDefault();sv(function(d){(d.n=d.n||[]).push({id:Date.now(),cat:$("#acat").value,title:$("#atitle").value.trim(),msg:$("#amsg").value.trim(),d:$("#adate").value,tm:$("#atime").value,pin:$("#apin").checked,t:iso()})});this.reset();rPl();toast("Announcement posted.")}}

var fresh={};
function fbar(tb,draw){var p=tb.closest(".scroll"),w=el("div","tbar"),q=document.createElement("input"),s=el("select","sel"),st={q:"",s:""};q.placeholder="Search...";q.setAttribute("aria-label","Search");s.appendChild(el("option",0,"All statuses"));BCS.ST.forEach(function(o){s.appendChild(el("option",0,o))});
 w.appendChild(q);w.appendChild(s);p.parentNode.insertBefore(w,p);q.oninput=function(){st.q=q.value.trim().toLowerCase();draw()};s.onchange=function(){st.s=s.selectedIndex?s.value:"";draw()};return st}
function pass(st,x,txt){return(!st.s||x.s===st.s)&&(!st.q||txt.toLowerCase().indexOf(st.q)>-1)}
function stsel(k,x,after){var s=el("select","sel stsel");BCS.ST.forEach(function(o){var p=el("option",0,o);if(o===x.s)p.selected=true;s.appendChild(p)});s.onchange=function(){x.s=s.value;mutate(k,x.id,function(y){y.s=s.value;y.ru=true});toast("Status updated. The resident has been notified.");if(after)after()};return s}
function news(k,all,what,who){var n=all.filter(function(x){return x.na});if(!n.length)return;n.forEach(function(x){fresh[x.id]=1});toast(n.length>1?n.length+" new "+what+"s.":"New "+what+" from "+who(n[0])+".");BCS.mutate(k,function(x){if(x.b===code&&x.na)x.na=false});BCS.badges()}
function nm(c,x){if(fresh[x.id])c.appendChild(el("span","nw","New"));return c}
var ar=$("#areq"),fd;
function rDocs(){ar.innerHTML="";var all=mine("bc_docs").sort(newest),a=all.filter(function(x){return pass(fd,x,[x.by,x.n,x.p,x.pay].join(" "))});news("bc_docs",all,"document request",function(x){return x.by});
 if(!a.length){empty(ar,6,all.length?"No matching requests.":"No document requests yet.");return}
 a.forEach(function(x){var tr=el("tr"),c0=el("td",0,x.by||"—");nm(c0,x);tr.appendChild(c0);[x.n,fdate(x.t),x.pay||"No Fee"].forEach(function(t){tr.appendChild(el("td",0,t||"—"))});
  var c=el("td");c.appendChild(stsel("bc_docs",x));tr.appendChild(c);
  var v=el("td"),k=el("a","lk","Review");k.href="#";k.onclick=function(e){e.preventDefault();info("Request details",[["Resident",x.by],["Document",x.n],["Valid ID",x.idFile||"Submitted"],["Purpose",x.p],["Printing",x.m],["Payment",x.pay],["Date requested",fdate(x.t)],["Status",x.s]])};v.appendChild(k);
  var vw=el("a","lk","View");vw.href="#";vw.style.marginLeft="10px";vw.onclick=function(e){e.preventDefault();window.BCDoc(x,true)};v.appendChild(vw);
  var dl=el("a","lk red","Delete");dl.href="#";dl.style.marginLeft="10px";dl.onclick=function(e){e.preventDefault();if(confirm("Delete this request?")){BCS.fresh();BCS.save("bc_docs",ld("bc_docs").filter(function(y){return y.id!==x.id}));rDocs()}};v.appendChild(dl);tr.appendChild(v);ar.appendChild(tr)})}
if(ar){fd=fbar(ar,function(){rDocs()});rDocs();BCS.listen(rDocs)}

var ac=$("#acomp"),cur=null,fc;
function rComp(){ac.innerHTML="";var all=mine("bc_complaints").sort(newest),a=all.filter(function(x){return pass(fc,x,[x.by,x.n,x.x].join(" "))});news("bc_complaints",all,"complaint",function(x){return x.by||"a resident"});
 if(!a.length){empty(ac,5,all.length?"No matching complaints.":"No complaints yet.");return}
 a.forEach(function(x){var tr=el("tr"),c0=el("td",0,x.by||"Resident");nm(c0,x);tr.appendChild(c0);tr.appendChild(el("td",0,x.n));tr.appendChild(el("td",0,fdate(x.t)));
  var s=el("td");s.appendChild(stsel("bc_complaints",x,function(){if(cur&&cur.id===x.id)$("#cst").value=x.s}));tr.appendChild(s);
  var c=el("td"),k=el("a","lk",x.r?"Edit reply":"Reply");k.href="#";
  k.onclick=function(e){e.preventDefault();cur=x;$("#ctext").textContent=x.n+" - "+(x.x||"");$("#crep").value=x.r||"";$("#cst").value=x.s;$("#crep").focus()};c.appendChild(k);tr.appendChild(c);ac.appendChild(tr)})}
if(ac){var cs=$("#cst");cs.innerHTML="";BCS.ST.forEach(function(o){cs.appendChild(el("option",0,o))});fc=fbar(ac,function(){rComp()});rComp();BCS.listen(rComp);
 $("#csend").onclick=function(){if(!cur){toast("Select a complaint first.");return}var r=$("#crep").value.trim(),st=cs.value;if(!r&&st==="Finished"){toast("Please write a reply before finishing.");return}
  mutate("bc_complaints",cur.id,function(y){y.r=r;y.s=st;y.ru=true});cur=null;$("#ctext").textContent="Select a complaint and press Reply.";$("#crep").value="";rComp();toast("Saved. The resident has been notified.")}}

function rBud(){var b=S().bud||{},p=$("#bud");p.innerHTML="";p.appendChild(el("small","mut","Total budget"));p.appendChild(el("p","big2",b.total!=null?money(b.total):"Not set"));p.appendChild(el("small","mut","Remaining"));p.appendChild(el("b","big",b.rem!=null?money(b.rem):"—"));
 var e=el("a","more","Edit budget");e.href="#";e.onclick=function(ev){ev.preventDefault();ask("Edit budget",[{l:"Total budget (₱)",t:"number",req:1,v:b.total},{l:"Remaining (₱)",t:"number",req:1,v:b.rem}],function(v){if(+v[1]>+v[0]){toast("Remaining cannot exceed the total budget.");return}sv(function(d){d.bud={total:+v[0],rem:+v[1]}});rBud()})};p.appendChild(e)}
function list(box,key,txt,sub){var l=$(box);l.innerHTML="";var a=S()[key]||[];if(!a.length){l.appendChild(el("p","dnone",txt));return}
 a.forEach(function(x){var r=el("div",key==="td"?"td":"mt"),d=el("div"),t=el("b",0,x.t);if(x.d===true)t.className="done";d.appendChild(t);var g=el("span","tdr");
  if(key==="td"){var s=el("button","bd "+(x.d?"ok":"pend"),x.d?"Done":"To do");s.type="button";s.onclick=function(){sv(function(z){z.td.forEach(function(y){if(y.id===x.id)y.d=!y.d})});list(box,key,txt)};g.appendChild(s)}else if(x.d)d.appendChild(el("small",0,fdate(x.d)));
  var z=el("button","xdel","×");z.type="button";z.setAttribute("aria-label","Delete");z.onclick=function(){sv(function(y){y[key]=y[key].filter(function(w){return w.id!==x.id})});list(box,key,txt)};g.appendChild(z);r.appendChild(d);r.appendChild(g);l.appendChild(r)})}
if($("#bud")){rBud();list("#tdl","td","No tasks yet.");list("#mtl","mt","No meetings scheduled.");
 $("#tdAdd").onclick=function(){ask("Add task",[{l:"Task",req:1,ph:"What needs to be done?"}],function(v){sv(function(d){(d.td=d.td||[]).push({id:Date.now(),t:v[0],d:false})});list("#tdl","td","No tasks yet.")})};
 $("#mtAdd").onclick=function(){ask("Add meeting",[{l:"Meeting",req:1,ph:"e.g. Barangay Council Session"},{l:"Date",t:"date",req:1}],function(v){sv(function(d){(d.mt=d.mt||[]).push({id:Date.now(),t:v[0],d:v[1]})});list("#mtl","mt","No meetings scheduled.")})}}

var H=BCS.health;
function rHealth(){var h=H(),v=h.v||{};$("#hv").textContent=v.h?v.h+"cm":"—";$("#wv").textContent=v.w?v.w+"kg":"—";$("#bv").textContent=v.bt&&v.bt!=="—"?v.bt:"—";$("#en").textContent=v.en||"Not set";$("#ep").textContent=v.ep||"";
 var tb=$("#imm");tb.innerHTML="";if(!h.i.length){empty(tb,5,"No immunization records yet. Use + Add record.");return}
 h.i.slice().sort(newest).forEach(function(x){var tr=el("tr");tr.appendChild(el("td",0,x.vac));tr.appendChild(el("td",0,fdate(x.dg)));tr.appendChild(el("td",0,x.nd?fdate(x.nd):"—"));var s=el("td");s.appendChild(bd(x.st));tr.appendChild(s);
  var r=el("td"),z=el("a","lk red","Remove");z.href="#";z.onclick=function(e){e.preventDefault();var d=H();d.i=d.i.filter(function(y){return y.id!==x.id});BCS.setHealth(d);rHealth()};r.appendChild(z);tr.appendChild(r);tb.appendChild(tr)})}
if($("#imm")){rHealth();
 $("#imAdd").onclick=function(){ask("Add immunization record",[{l:"Vaccine",req:1,ph:"e.g. Hepatitis B"},{l:"Date given",t:"date",req:1},{l:"Next dose (optional)",t:"date"},{l:"Status",o:["Complete","Scheduled"]}],function(v){var d=H();d.i.push({id:Date.now(),vac:v[0],dg:v[1],nd:v[2],st:v[3]});BCS.setHealth(d);rHealth()})};
 $("#hvEdit").onclick=function(){var v=H().v||{};ask("Health information",[{l:"Height (cm)",t:"number",v:v.h},{l:"Weight (kg)",t:"number",v:v.w},{l:"Blood type",o:["—","A+","A-","B+","B-","AB+","AB-","O+","O-"],v:v.bt},{l:"Emergency contact name",v:v.en},{l:"Emergency contact number",ph:"09XXXXXXXXX",v:v.ep}],function(a){var d=H();d.v={h:a[0],w:a[1],bt:a[2],en:a[3],ep:a[4]};BCS.setHealth(d);rHealth()},"Only you can see this record.")}}
var pa=$("#pa");if(!pa){pa=el("div");pa.id="pa";document.body.appendChild(pa)}
window.BCPrint=function(node){pa.innerHTML="";pa.appendChild(node);var im=[].slice.call(pa.querySelectorAll("img")).filter(function(i){return!i.complete}),done=false,go=function(){if(done)return;done=true;setTimeout(function(){window.print()},50)};
 if(!im.length)return go();var n=im.length;im.forEach(function(i){i.onload=i.onerror=function(){if(--n<=0)go()}});setTimeout(go,1500)};
function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var ib=$("#idback");
if(ib&&P){var hv=BCS.health().v||{};
 $("#bkn").textContent=hv.en||"Not set";$("#bkp").textContent=hv.ep||"Not set";
 $("#bka").textContent=[P.house,B&&"Brgy. "+B.name,B&&B.city].filter(Boolean).join(", ")||"—";
 $("#bki").textContent=($("#idi")?$("#idi").textContent:(P.issued||"—"))+" / "+$("#idv").textContent;
 $("#bkb").textContent=B?B.name+", "+B.city:"—";
 var fl=$("#idflip"),sb=false;fl.onclick=function(){sb=!sb;$("#idfront").hidden=sb;ib.hidden=!sb;fl.textContent=sb?"Show Front":"Show Back"};
 var both=function(){var w=el("div","ivw");[$("#idfront"),ib].forEach(function(c){var n=c.cloneNode(true);n.removeAttribute("id");n.hidden=false;[].slice.call(n.querySelectorAll("[id]")).forEach(function(z){z.removeAttribute("id")});w.appendChild(n)});return w};
 $("#idview").onclick=function(){var m=modal("idmodal",'<div class="mbox wide"><button class="x" type="button" aria-label="Close">×</button><h3>Resident ID — Front &amp; Back</h3><div class="vh"></div><button class="btn sm" id="idmp" type="button">Print</button></div>');
  var h=$(".vh",m);h.innerHTML="";h.appendChild(both());$("#idmp",m).onclick=function(){BCPrint(both())};m.hidden=false};
 $("#idprint").onclick=function(){BCPrint(both())}}
var TXT={"Barangay Clearance":"has no derogatory record on file in this barangay as of the date of issuance and is known to be of good moral character.","Certificate of Residency":"is a bona fide resident of this barangay.","Certificate of Indigency":"belongs to an indigent family in this barangay and is in need of assistance.","Good Moral Character":"is of good moral character and has not been involved in any case filed before this barangay.","Business Clearance":"is hereby granted clearance to operate a business within the jurisdiction of this barangay, subject to existing laws and ordinances."};
window.BCDoc=function(it,adm){var ok=it.s==="Approved"||it.s==="Finished",bn=B?B.name:"—",ct=B?B.city:"—",pv=B?B.province:"—";
 var c=el("div","cert"),t=function(tag,txt,cl){return el(tag,cl,txt)};
 var hd=el("div","ch");var i1=el("img");i1.src="images/ph-coat.png";i1.alt="";var tx=el("div");tx.innerHTML="Republic of the Philippines<br>Province of "+esc(pv)+"<br>City / Municipality of "+esc(ct)+"<br><b>BARANGAY "+esc(bn.toUpperCase())+"</b><br><em>Office of the Punong Barangay</em>";var i2=el("img");i2.src="images/logo.svg";i2.alt="";hd.appendChild(i1);hd.appendChild(tx);hd.appendChild(i2);c.appendChild(hd);
 c.appendChild(t("h2",it.n.toUpperCase()));c.appendChild(t("p","TO WHOM IT MAY CONCERN:"));
 var p1=el("p");p1.appendChild(document.createTextNode("This is to certify that "));p1.appendChild(t("b",(it.by||"—").toUpperCase()));p1.appendChild(document.createTextNode(", of legal age, "+(TXT[it.n]||"is a resident of this barangay.")));c.appendChild(p1);
 var p2=el("p");p2.appendChild(document.createTextNode("This certification is issued upon the request of the above-named person for the purpose of: "));p2.appendChild(t("b",it.p||"—"));p2.appendChild(document.createTextNode("."));c.appendChild(p2);
 c.appendChild(t("p","Issued this "+fdate(it.t)+" at Barangay "+bn+", "+ct+", "+pv+"."));
 var sg=el("div","sg");sg.appendChild(el("i"));sg.appendChild(t("b","Punong Barangay"));c.appendChild(sg);
 c.appendChild(t("div","Status: "+it.s+(ok?"":" — preview only, not valid until approved by the barangay."),"stt"));
 if(!ok)c.appendChild(t("div","NOT YET APPROVED","wm"));
 var m=modal("docmodal",'<div class="mbox wide"><button class="x" type="button" aria-label="Close">×</button><h3>Requested Document</h3><div class="dh"></div><div class="dact"></div></div>');
 var h=$(".dh",m),a=$(".dact",m);h.innerHTML="";h.appendChild(c);a.innerHTML="";
 if(ok||adm){var b=el("button","btn sm","Print");b.type="button";b.onclick=function(){var n=c.cloneNode(true);BCPrint(n)};a.appendChild(b)}else a.appendChild(el("small","mut","Printing is available once your request is approved."));
 m.hidden=false};
BCS.alertAll=function(){ask("Emergency alert",[{l:"Message to all residents",t:"textarea",req:1,ph:"What should residents know?"}],function(v){sv(function(d){d.al={m:v[0],id:Date.now()}});toast("Emergency alert sent.")})};
if(!$("#alertBtn")&&B){var al=S().al,sn=BCS.get(BCS.key("bc_alseen"),0),mn=$(".main");
 if(al&&al.id!==sn&&mn){var bn=el("div","alb"),x=el("button",0,"Dismiss");bn.appendChild(el("b",0,"Emergency alert: "));bn.appendChild(document.createTextNode(al.m));x.type="button";x.onclick=function(){BCS.set(BCS.key("bc_alseen"),al.id);bn.remove()};bn.appendChild(x);mn.insertBefore(bn,mn.firstChild)}}
window.addEventListener("storage",function(e){if(e.key===(P&&P.barangay?"bc_b_"+P.barangay.code:"")&&($("#acards")||$("#rann")))location.reload()});
})();
