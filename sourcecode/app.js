(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var toast=BCS.toast,L=localStorage;

var dt=$("#dt"),mn=$("#mn");
if(dt&&mn){
 var close=function(){mn.classList.remove("open");dt.setAttribute("aria-expanded","false")};
 dt.onclick=function(e){e.stopPropagation();mn.classList.toggle("open");dt.setAttribute("aria-expanded",mn.classList.contains("open"))};
 $$("a",mn).forEach(function(a){a.setAttribute("role","option");a.onclick=function(e){e.preventDefault();$$("a",mn).forEach(function(x){x.removeAttribute("aria-selected")});a.setAttribute("aria-selected","true");$("span",dt).textContent=a.textContent;dt.classList.add("chosen");$("#dv").value=a.textContent;close()}});
 document.addEventListener("click",close);document.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
}

$$(".opt").forEach(function(b){b.onclick=function(){$$(".opt").forEach(function(x){x.classList.remove("on")});b.classList.add("on")}});

var resetUp=function(vid){var u=$(".up span");if(u)u.textContent=vid?"Upload Valid ID":"Upload File";var c=$("#validIdChip");if(c)c.hidden=true};
$$("form.form,form.cform").forEach(function(f){f.addEventListener("submit",function(e){e.preventDefault();
 if($("#dv")&&!$("#dv").value){toast("Please select a document type.");return}
 var vid=$("#validIdFile");if(vid&&(!vid.files||!vid.files.length)){toast("Please upload your Valid ID.");return}
 var cf=f.classList.contains("cform");
 if(!BC.save(f)){toast("Could not save. Browser storage may be full.");return}
 toast(cf?"Complaint submitted. The barangay has been notified.":"Request submitted. The barangay has been notified.");f.reset();
 if(dt){$("span",dt).textContent="Select Document";dt.classList.remove("chosen");$("#dv").value=""}
 var fi=$("input:not([type=hidden]):not([type=file])",f);if(fi&&!cf)fi.value=BCS.name();
 resetUp(vid)})});
$$(".up input").forEach(function(inp){
 inp.onchange=function(){
  var lbl=inp.parentElement.querySelector("span"),chip=$("#validIdChip"),nm=$("#validIdName"),def=inp.id==="validIdFile"?"Upload Valid ID":"Upload File";
  if(inp.files&&inp.files.length){
   var file=inp.files[0];
   if(file.size>5*1024*1024){toast("File exceeds 5MB limit.");inp.value="";lbl.textContent=def;if(chip)chip.hidden=true;return}
   lbl.textContent="Change File";
   if(chip&&nm){nm.textContent=file.name;chip.hidden=false}else lbl.textContent=file.name;
  }else{lbl.textContent=def;if(chip)chip.hidden=true}
 };
});
var clr=$("#validIdClear");
if(clr)clr.onclick=function(){var v=$("#validIdFile");if(v)v.value="";$("#validIdLabel").textContent="Upload Valid ID";$("#validIdChip").hidden=true};

var cats=["Clean-up Drive","Liga","Health","Meeting"];
$$(".chips button").forEach(function(b){b.onclick=function(){$$(".chips button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");var c=b.textContent;
 $$(".card").forEach(function(k){var t=k.dataset.tag,cat=cats.indexOf(t)>-1?t:"Other";k.style.display=(c==="All"||c===cat)?"":"none"})}});

var tt=$("#tt");
if(tt){var tips=[["Check Your Blood Pressure","Get a free check at the health center, especially at 40 and above."],["Stay Hydrated","Drink at least 8 glasses of water a day, especially in hot weather."],["Keep Your Vaccines Updated","Visit the health center to check if your next dose is due."],["Move Every Day","Even a 20-minute walk each day is good for your heart."]],i=0,dd=$(".dots");
 var show=function(n){i=(n+tips.length)%tips.length;tt.textContent=tips[i][0];$("#tb").textContent=tips[i][1];$$("i",dd).forEach(function(x,k){x.classList.toggle("on",k===i)})};
 tips.forEach(function(_,n){var x=document.createElement("i");x.onclick=function(){show(n)};dd.appendChild(x)});
 $(".tip .l").onclick=function(){show(i-1)};$(".tip .r").onclick=function(){show(i+1)};show(0);setInterval(function(){show(i+1)},6000)}

var S=BCS.sess(),U=BCS.me(),pr=U&&U.p,uu=$(".user");
if(uu&&S&&S.admin&&!$(".swap"))uu.insertAdjacentHTML("beforeend",'<button class="swap" type="button" aria-label="Switch role"><i class="i ic-chev"></i></button><div class="rmenu"><a href="dashboard.html" class="cur">Resident</a><a href="admin-dashboard.html">Admin</a></div>');
var lo=$(".logout");if(lo)lo.addEventListener("click",BCS.logout);
var sw=$(".swap");if(sw){var rm=$(".rmenu");sw.onclick=function(e){e.stopPropagation();rm.classList.toggle("open")};document.addEventListener("click",function(){rm.classList.remove("open")})}
if(U){var un=$("#uname");if(un)un.textContent=String((pr&&pr.first)||U.first||"").trim().split(/\s+/)[0]}
var ph=BCS.photo(),ai=$(".user i");if(ph&&ai){ai.innerHTML="";ai.style.cssText='width:44px;height:44px;flex:none;border-radius:50%;background:url("'+ph+'") center/cover;border:2px solid #fff'}

var lf=$("#lf");if(lf)lf.onsubmit=function(e){e.preventDefault();var r=BCS.login($("#email").value,$("#pw").value);if(r.err){toast(r.err);return}
 if(r.user.su){location.href="super-admin.html";return}var p=r.user.p;location.href=!p?"onboarding.html":p.role==="admin"?"admin-dashboard.html":"dashboard.html"};
var af=$("#alf");if(af)af.onsubmit=function(e){e.preventDefault();var r=BCS.login($("#aem").value,$("#apw").value,true);if(r.err){toast(r.err);return}location.href=r.user.su?"super-admin.html":"admin-dashboard.html"};
var rf=$("#rf");if(rf)rf.onsubmit=function(e){e.preventDefault();if($("#p1").value!==$("#p2").value){toast("Passwords do not match.");return}
 var err=BCS.register({first:$("#fn").value.trim(),last:$("#ln").value.trim(),email:$("#em").value,phone:$("#ph").value.trim(),pw:$("#p1").value});if(err){toast(err);return}location.href="onboarding.html"};

var wz=$("#wz");if(wz){var role="resident",photo="",stream=null,idx={roleP:1,camP:2,prevP:2,setupP:3,doneP:4};
 var go=function(id){$$(".pane").forEach(function(p){p.classList.toggle("on",p.id===id)});$$(".steps li").forEach(function(l,i){l.classList.toggle("done",i+1<idx[id]);l.classList.toggle("on",i+1===idx[id])})};
 $$(".role").forEach(function(b){b.onclick=function(){$$(".role").forEach(function(x){x.classList.remove("sel")});b.classList.add("sel");role=b.dataset.r}});
 $("#go1").onclick=function(){go("camP")};
 var stop=function(){if(stream){stream.getTracks().forEach(function(t){t.stop()});stream=null}$("#vid").hidden=true;$("#cap").textContent="Capture"};
 var showP=function(src){photo=src;$("#pimg").src=src;stop();go("prevP")};
 $("#cap").onclick=function(){var v=$("#vid");
  if(stream){var c=document.createElement("canvas");c.width=v.videoWidth;c.height=v.videoHeight;c.getContext("2d").drawImage(v,0,0);showP(c.toDataURL("image/jpeg",.85));return}
  if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){navigator.mediaDevices.getUserMedia({video:true}).then(function(s){stream=s;v.srcObject=s;v.hidden=false;$("#cap").textContent="Take photo"}).catch(function(){toast("Camera unavailable. Please choose a photo.");$("#pf").click()})}else $("#pf").click()};
 $("#pf").onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){showP(r.result)};r.readAsDataURL(f)};
 $("#retake").onclick=function(){go("camP")};
 $("#confirm").onclick=function(){$("#sfn").value=U?U.first:"";$("#sln").value=U?U.last:"";$("#posw").hidden=role!=="admin";go("setupP")};
 $("#sf").onsubmit=function(e){e.preventDefault();var p=window.bcCollect(role,$("#pos").value.trim());if(!p)return;
  if(role==="admin"&&!p.position){toast("Please enter your position.");return}
  if(role==="admin"){p.role="resident";p.ap="pending";p.rq=Date.now()}
  if(!BCS.patch({p:p})){toast("Could not save your profile.");return}
  BCS.admin(false);BCS.setPhoto(photo);try{L.setItem("bc_barangay",p.barangay.code)}catch(x){}
  $("#toAdmin").hidden=true;if(role==="admin")$(".wp").textContent="Your admin request was sent to the Barangay Super Admin for approval. You can use the Resident dashboard while you wait.";go("doneP")}}

var ab=$("#alertBtn");if(ab)ab.onclick=function(){BCS.alertAll&&BCS.alertAll()};
})();
(function(){
window.bcSlug=function(x){return String(x||"").toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")};
var q=new URLSearchParams(location.search).get("b");
try{if(q)localStorage.setItem("bc_barangay",bcSlug(q));var b=localStorage.getItem("bc_barangay"),l=document.querySelector(".auth");
 if(l&&b)["jpg","jpeg","png","webp"].forEach(function(x){var im=new Image();im.onload=function(){if(!l.dataset.bg){l.dataset.bg=1;l.style.setProperty("--bgimg","url(images/barangays/"+b+"."+x+")")}};im.src="images/barangays/"+b+"."+x})}catch(e){}
})();
