const http=require("http"),fs=require("fs"),path=require("path"),os=require("os");
const root=__dirname,file=path.join(root,"data.json"),port=process.env.PORT||3000;
let kv={},ver=0,timer;
try{kv=JSON.parse(fs.readFileSync(file,"utf8"));for(const k in kv)ver=Math.max(ver,kv[k].v)}catch(e){}
const flush=()=>{clearTimeout(timer);timer=setTimeout(()=>fs.writeFile(file,JSON.stringify(kv),()=>{}),300)};
const mime={".html":"text/html",".js":"text/javascript",".css":"text/css",".png":"image/png",".jpg":"image/jpeg",".svg":"image/svg+xml",".txt":"text/plain"};
const send=(r,c,b,t)=>{r.writeHead(c,{"Content-Type":t||"application/json","Cache-Control":"no-store"});r.end(b)};
http.createServer((q,r)=>{
 const u=new URL(q.url,"http://x");
 if(u.pathname==="/api/sync"){const s=+u.searchParams.get("v")||0,c={};for(const k in kv)if(kv[k].v>s)c[k]=kv[k];return send(r,200,JSON.stringify({v:ver,c}))}
 if(u.pathname==="/api/set"&&q.method==="POST"){let b="";q.on("data",d=>{b+=d;if(b.length>2e7)q.destroy()});q.on("end",()=>{try{const j=JSON.parse(b);if(typeof j.key!=="string")throw 0;kv[j.key]={val:j.value,v:++ver};flush();send(r,200,JSON.stringify({v:ver}))}catch(e){send(r,400,"{}")}});return}
 let p=decodeURIComponent(u.pathname);if(p==="/")p="/index.html";
 const f=path.join(root,p);
 if(!f.startsWith(root)||/(server\.js|data\.json)$/.test(f))return send(r,403,"Forbidden","text/plain");
 fs.readFile(f,(e,d)=>e?send(r,404,"Not found","text/plain"):send(r,200,d,mime[path.extname(f)]||"application/octet-stream"));
}).listen(port,"0.0.0.0",()=>{
 console.log("BarangayKonek running.\nThis laptop:  http://localhost:"+port);
 Object.values(os.networkInterfaces()).flat().filter(i=>i.family==="IPv4"&&!i.internal).forEach(i=>console.log("Other laptops: http://"+i.address+":"+port));
});
