(function(){
var U=BCS.me(),P=U&&U.p;if(!P||!P.barangay)return;
var K={d:"bc_docs",c:"bc_complaints"},code=P.barangay.code,wide=!!document.getElementById("aDoc");
function mine(k){return BCS.items(K[k]).filter(function(x){return x.b===code&&(wide||x.u===U.email)})}
function iso(){var d=new Date(),p=function(n){return(n<10?"0":"")+n};return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())}
function fmt(t){var a=t.split("-");return new Date(+a[0],a[1]-1,+a[2]).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}
function td(tr,txt){var c=document.createElement("td");c.textContent=txt;tr.appendChild(c);return c}
function openM(it){var m=document.getElementById("md");document.getElementById("mt").textContent=it.n;document.getElementById("mm").textContent=fmt(it.t)+" - "+it.s;
 var b=document.getElementById("mb");b.innerHTML="";var h=function(l,t){var d=document.createElement("div");d.className="blk2";var s=document.createElement("small");s.textContent=l;var p=document.createElement("p");p.textContent=t;d.appendChild(s);d.appendChild(p);b.appendChild(d)};
 h("Description",it.x||"No description provided.");h("Barangay reply",it.r||"No reply yet. The barangay office will respond once your complaint is reviewed.");m.hidden=false;m.querySelector(".x").focus()}
function cancel(k,it){if(!confirm("Cancel this "+(k==="d"?"request":"complaint")+"?"))return;BCS.fresh();BCS.save(K[k],BCS.items(K[k]).filter(function(x){return x.id!==it.id}));render();BCS.toast("Cancelled.")}
function render(){var tb=document.getElementById("hist");
 if(tb){var k=tb.dataset.k,a=mine(k).sort(function(x,y){return y.id-x.id});tb.innerHTML="";
  if(!a.length){var r=document.createElement("tr"),c=td(r,k==="d"?"No document requests yet. Your requests will appear here.":"No complaints filed yet. Your complaints will appear here.");c.colSpan=4;c.className="none";tb.appendChild(r)}
  a.forEach(function(it){var r=document.createElement("tr");td(r,it.n);td(r,fmt(it.t));var c=td(r,""),sp=document.createElement("span");sp.className="bd "+BCS.cls(it.s);sp.textContent=it.s;c.appendChild(sp);
   var ac=td(r,""),l=document.createElement("a");l.href="#";l.className="lk";l.textContent=(k==="c"&&it.r)?"View Reply":"View";l.onclick=function(e){e.preventDefault();if(k==="c")openM(it);else if(window.BCDoc)BCDoc(it)};ac.appendChild(l);
   if(it.s==="Requested"){var z=document.createElement("a");z.href="#";z.className="lk red";z.style.marginLeft="10px";z.textContent="Cancel";z.onclick=function(e){e.preventDefault();cancel(k,it)};ac.appendChild(z)}
   tb.appendChild(r)});
  var up=a.filter(function(x){return x.ru});
  if(up.length){BCS.toast(up.length>1?up.length+" of your "+(k==="d"?"requests were":"complaints were")+" updated.":"Update: \""+up[0].n+"\" is now "+up[0].s+".");
   BCS.mutate(K[k],function(x){if(x.u===U.email&&x.ru)x.ru=false});BCS.badges()}}
 var d=document.getElementById("cDoc"),c=document.getElementById("cComp");if(d)d.textContent=mine("d").length;if(c)c.textContent=mine("c").length;
 var ad=document.getElementById("aDoc"),ac2=document.getElementById("aComp");if(ad)ad.textContent=mine("d").filter(function(x){return x.s==="Requested"}).length;if(ac2)ac2.textContent=mine("c").filter(function(x){return x.s==="Requested"||x.s==="Approved"}).length;
 var t=document.getElementById("tDate");if(t){var n=new Date();t.textContent=n.toLocaleDateString("en-US",{month:"long",day:"2-digit",year:"numeric"});document.getElementById("tDay").textContent=n.toLocaleDateString("en-US",{weekday:"long"})}}
window.BC={save:function(f){var k,it,nm=BCS.name();
 if(f.classList.contains("cform")){k="c";it={n:f.querySelector("input").value.trim(),s:"Requested",x:f.querySelector("textarea").value.trim(),r:"",by:nm}}
 else{k="d";var v=f.querySelectorAll("input:not([type=hidden]):not([type=file])"),o=document.querySelector(".opt.on b"),p=f.querySelector("select"),vid=document.getElementById("validIdFile");
  it={n:document.getElementById("dv").value,s:"Requested",by:v[0].value.trim()||nm,p:v[1].value.trim(),pay:p?p.value:"",m:o?o.textContent:"",idFile:vid&&vid.files&&vid.files[0]?vid.files[0].name:"Uploaded"}}
 BCS.fresh();it.id=Date.now();it.t=iso();it.b=code;it.u=U.email;it.na=true;var a=BCS.items(K[k]);a.push(it);if(!BCS.save(K[k],a))return false;render();return true},render:render};
var m=document.getElementById("md");if(m){var cl=function(){m.hidden=true};m.querySelector(".x").onclick=cl;m.onclick=function(e){if(e.target===m)cl()}}
BCS.listen(render);render();
})();
