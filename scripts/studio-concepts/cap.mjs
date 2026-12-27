// node cap.mjs <dpr> <page.html[?q]> ... : captures every [data-shot] element to out/<name>.png
import { spawn } from "node:child_process"; import { writeFileSync, readFileSync, existsSync, rmSync } from "node:fs";
import http from "node:http"; import path from "node:path"; import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const types = { ".html":"text/html", ".png":"image/png", ".js":"text/javascript", ".css":"text/css" };
const srv = http.createServer((q,r)=>{ const f=path.join(here,decodeURIComponent(q.url.split("?")[0])); if(!f.startsWith(here)||!existsSync(f)){r.writeHead(404);return r.end();} r.writeHead(200,{"content-type":types[path.extname(f)]||"application/octet-stream"}); r.end(readFileSync(f)); });
await new Promise(r=>srv.listen(0,"127.0.0.1",r)); const base=`http://127.0.0.1:${srv.address().port}/`;
const dpr=Number(process.argv[2]); const port=20000+process.pid%20000; const prof=path.join(here,"prof"+port);
const p=spawn("C:/Program Files/Google/Chrome/Application/chrome.exe",["--headless=new",`--remote-debugging-port=${port}`,`--user-data-dir=${prof}`,"--hide-scrollbars","--no-first-run","--ignore-gpu-blocklist","about:blank"],{stdio:"ignore"});
const sleep=ms=>new Promise(r=>setTimeout(r,ms)); let t;
for(let i=0;i<60&&!t;i++){await sleep(250);t=await fetch(`http://127.0.0.1:${port}/json`).then(r=>r.json()).then(l=>l.find(x=>x.type==="page")).catch(()=>null);}
const ws=new WebSocket(t.webSocketDebuggerUrl); await new Promise(r=>ws.onopen=r); let id=0; const pend=new Map();
ws.onmessage=e=>{const m=JSON.parse(e.data); if(m.id)pend.get(m.id)?.(m); if(m.method==="Runtime.exceptionThrown")console.log("ERR",m.params.exceptionDetails.exception?.description?.slice(0,300)); if(m.method==="Runtime.consoleAPICalled")console.log("LOG",m.params.args.map(a=>a.value??a.description).join(" ").slice(0,300));};
const send=(method,params={})=>new Promise(r=>{pend.set(++id,r);ws.send(JSON.stringify({id,method,params}))});
const ev=async x=>(await send("Runtime.evaluate",{expression:x,returnByValue:true,awaitPromise:true})).result?.result?.value;
await send("Runtime.enable"); await send("Page.enable"); await send("Emulation.setDeviceMetricsOverride",{width:1800,height:1300,deviceScaleFactor:dpr,mobile:false});
await send("Emulation.setDefaultBackgroundColorOverride",{color:{r:0,g:0,b:0,a:0}});
for(const pg of process.argv.slice(3)){ const t0=Date.now();
 await send("Page.navigate",{url:base+pg}); await sleep(900);
 for(let i=0;i<240;i++){ if(await ev("document.readyState==='complete'&&(!('__wait' in window)||window.__done===true)"))break; await sleep(250);}
 await ev("document.fonts.ready.then(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>0))))"); await sleep(400);
 const els=await ev("[...document.querySelectorAll('[data-shot]')].map(e=>{const r=e.getBoundingClientRect();return{n:e.dataset.shot,x:r.x+scrollX,y:r.y+scrollY,w:r.width,h:r.height,o:[...e.querySelectorAll('*')].filter(c=>!c.closest('[data-bleed]')&&c.children.length===0&&c.textContent.trim()&&(c.scrollWidth>c.clientWidth+2&&getComputedStyle(c).display!=='inline')).map(c=>c.textContent.trim().slice(0,30)).slice(0,6)}})");
 for(const e of els||[]){ const s=await send("Page.captureScreenshot",{format:"png",captureBeyondViewport:true,clip:{x:e.x,y:e.y,width:e.w,height:e.h,scale:1}}); writeFileSync(path.join(here,"out",e.n+".png"),Buffer.from(s.result.data,"base64")); console.log(e.n,Math.round(e.w)+"x"+Math.round(e.h),e.o.length?"overflow:"+JSON.stringify(e.o):"");}
 console.log(pg,(Date.now()-t0)+"ms"); }
const gone=new Promise(r=>p.once("exit",r)); send("Browser.close"); await Promise.race([gone,sleep(4000)]); p.kill(); await sleep(300); try{rmSync(prof,{recursive:true,force:true,maxRetries:5})}catch{} process.exit(0);
