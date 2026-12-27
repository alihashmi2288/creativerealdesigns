import { contours } from "https://cdn.jsdelivr.net/npm/d3-contour@4/+esm";
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// layered terrace landscape: filled contour bands rising toward the bottom
export function terrain(w,h,seed,cols,{lift=.42,line=null,hills=7}={}){
  const R=rng(seed),n=220,m=Math.round(n*h/w),v=new Float64Array(n*m);
  const g=[...Array(hills)].map(()=>({x:R()*1.2-.1,y:.55+R()*.6,s:.1+R()*.16,a:.5+R()*.7}));
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const x=i/(n-1),y=j/(m-1);let z=(y-lift)*1.15;
    for(const k of g){const dx=(x-k.x)*w/h,dy=(y-k.y);z+=k.a*.62*Math.exp(-(dx*dx+dy*dy*1.7)/(2*k.s*k.s))}
    z+=.05*Math.sin(x*11+seed)+.035*Math.sin(y*17+x*6+seed*2);v[j*n+i]=z}
  const th=cols.map((_,i)=>.12+i*.115);const cs=contours().size([n,m]).thresholds(th)(v);
  const sx=w/n,sy=h/m;const P=c=>c.coordinates.map(p=>p.map(r=>"M"+r.map(q=>(q[0]*sx).toFixed(1)+" "+(q[1]*sy).toFixed(1)).join("L")+"Z").join("")).join("");
  return cs.map((c,i)=>`<path d="${P(c)}" fill="${cols[i]}" fill-rule="evenodd" ${line?`stroke="${line}" stroke-width="1.2"`:""}/>`).join("");
}
export function leaf(a,b="none",n=9){let s="";for(let i=0;i<n;i++){const k=1-i*.107;s+=`<path transform="translate(50 104) scale(${k})" d="M0 0C-52 -28 -46 -74 0 -102C46 -74 52 -28 0 0Z" fill="${i%2?b:a}"/>`}return s}
export const leafSvg=(a,b,size)=>`<svg viewBox="8 0 84 106" width="${size}" style="display:block">${leaf(a,b)}</svg>`;
let uid=0;
export function pmark(c,sun,size){const id="p"+uid++;let s="";for(let i=0;i<9;i++)s+=`<rect x="0" y="${i*14}" width="110" height="10.4"/>`;
 return `<svg viewBox="0 0 96 123" width="${size}" style="display:block"><defs><mask id="${id}"><path d="M0 0H55A40 40 0 0 1 55 80.4H31V123H0Z" fill="#fff"/><circle cx="55" cy="40.2" r="21.5" fill="#000"/></mask></defs><g mask="url(#${id})" fill="${c}">${s}</g><circle cx="55" cy="40.2" r="16.5" fill="${sun}"/></svg>`}
// shutter: slats go from thin (open) to full (shut)
export function slats(w,h,n,c,from,to){let s="";const p=h/n;for(let i=0;i<n;i++){const k=from+(to-from)*i/(n-1);s+=`<rect x="0" y="${(i*p).toFixed(1)}" width="${w}" height="${(p*k).toFixed(1)}" fill="${c}"/>`}return s}
export function dial(c,deg,size,o={}){let s="";for(let i=0;i<=40;i++){const a=(-130+i*6.5)*Math.PI/180,l=i%10===0?9:i%5===0?6:3.5;s+=`<line x1="${50+46*Math.sin(a)}" y1="${50-46*Math.cos(a)}" x2="${50+(46-l)*Math.sin(a)}" y2="${50-(46-l)*Math.cos(a)}"/>`}
 return `<svg viewBox="2 2 96 96" width="${size}" style="display:block"><g stroke="${c}" stroke-width="${o.sw||1.3}" fill="none" stroke-linecap="round">${s}<g transform="rotate(${deg} 50 50)"><line x1="50" y1="62" x2="50" y2="12" stroke-width="${(o.sw||1.3)*1.5}"/><circle cx="50" cy="50" r="4" fill="${c}"/></g></g></svg>`}
export const T={ // teas
 first:{n:"First Terrace",t:"Spring green",m:"410 m",bg:"#dfeadb",ink:"#17402f",c:["#c5dcc3","#a5c9a8","#84b48c","#629d70","#458558","#2e6c45","#205637","#17402f"]},
 fifth:{n:"Fifth Terrace",t:"Roasted oolong",m:"1,120 m",bg:"#ffd9b8",ink:"#6b1d0c",c:["#ffc08d","#ffa264","#fb8343","#ef652a","#d94c1a","#b83a13","#922c10","#6b1d0c"]},
 ninth:{n:"Ninth Terrace",t:"Highland black",m:"1,860 m",bg:"#f3cfe0",ink:"#381028",c:["#eab0cd","#dd8db6","#c96a9b","#ad4b80","#8d3568","#6d2551","#50193d","#381028"]}};
export const W={
 fog:{n:"Fog",hpa:"1031",deg:78,ink:"#3a3f55",liq:"#cfd0dc"},
 downpour:{n:"Downpour",hpa:"987",deg:-84,ink:"#ffffff",liq:"#3d5fb0"},
 heatwave:{n:"Heatwave",hpa:"1018",deg:26,ink:"#5a1230",liq:"#ff8a54"}};
export function sky(k,w,h,seed=3){const R=rng(seed);let d="",id="s"+uid++;
 if(k==="fog"){d=`<defs><linearGradient id="${id}" x2="0" y2="1"><stop offset="0" stop-color="#b9bfd0"/><stop offset=".5" stop-color="#dcd9e2"/><stop offset="1" stop-color="#f3e9e6"/></linearGradient><filter id="${id}f" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="${w*.05} ${h*.012}"/></filter></defs><rect width="${w}" height="${h}" fill="url(#${id})"/><g filter="url(#${id}f)">`;
  for(let i=0;i<13;i++)d+=`<rect x="${(R()*.7-.2)*w}" y="${h*(.1+i*.07)}" width="${w*(.5+R()*.5)}" height="${h*.026}" fill="${i%2?"#8d95ae":"#fff"}" opacity="${.35+R()*.35}"/>`;return d+"</g>"}
 if(k==="downpour"){d=`<defs><linearGradient id="${id}" x2="0" y2="1"><stop offset="0" stop-color="#141d42"/><stop offset=".55" stop-color="#2f4a96"/><stop offset="1" stop-color="#7d9fd8"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#${id})"/><g stroke="#dfe9ff" stroke-linecap="round" stroke-width="${w*.0045}">`;
  for(let i=0;i<150;i++){const x=R()*w*1.3,y=R()*h*1.1-h*.05,l=h*(.03+R()*.11);d+=`<line x1="${x}" y1="${y}" x2="${x-l*.24}" y2="${y+l}" opacity="${.2+R()*.7}"/>`}return d+"</g>"}
 d=`<defs><linearGradient id="${id}" x2="0" y2="1"><stop offset="0" stop-color="#ff5a36"/><stop offset=".5" stop-color="#ff9a5c"/><stop offset="1" stop-color="#ffc9c9"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#${id})"/><g fill="none" stroke="#ffe7c9" stroke-width="${w*.007}" opacity=".75">`;
 for(let i=0;i<16;i++){const y=h*(.58+i*.024),a=h*.013*(i/16+.05);let p="";for(let x=0;x<=w;x+=w/60)p+=(x?"L":"M")+x.toFixed(1)+" "+(y+a*Math.sin(x/w*22+i*.55)).toFixed(1);d+=`<path d="${p}"/>`}return d+"</g>"}
