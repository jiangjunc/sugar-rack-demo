(()=>{var Ve=(i,e="none",t="2.5")=>'<path d="'+i+'" fill="'+e+'" stroke-width="'+t+'"/>',Ft=(i,e,t,n="none",s=2.5)=>'<circle cx="'+i+'" cy="'+e+'" r="'+t+'" fill="'+n+'" stroke-width="'+s+'"/>',Lt=(i,e,t,n,s,r)=>'<rect x="'+i+'" y="'+e+'" width="'+t+'" height="'+n+'" rx="'+s+'" fill="'+r+'"/>',lm=i=>'<g transform="translate(48 0) scale(-1 1)">'+i+"</g>",vn="#ffcb67",Nt="#fff8e8",jt="#ffadb9",Fn="#df768a",$h="#99bdd8",Da="#542d25",cm=Ve("M24 12l3 8 9 1-7 6 2 9-7-5-8 5 2-9-7-6 9-1Z",Nt,1.8),qh=Ve("M20 5 5 19l15 11v-7c14-1 18 10 4 12-8 0-7 8 0 8 23 0 27-30-4-29Z",Nt),um=Ve("M14 22V14a10 10 0 0 1 20 0v8h-6v-8a4 4 0 0 0-8 0v8Z",vn),Yh=Lt(19,6,21,20,4,Fn)+Lt(12,13,21,20,4,jt)+Lt(5,20,21,20,4,Nt)+Ve("m33 31 1 5m4-6 4 4m-5 5 5 2","none",2.2),hm=Ve("M3 17 12 6h24l9 11-21 24Z","#72bce8")+Ve("M3 17h42L36 6H12Z","#adf3fd",1.7)+Ve("m15 17 9-11 9 11-9 24Z","#d3ffff",1.65)+Ve("M15 17h18"),dm=Ve("M18 13c0-10 15-9 13 0-1 5-7 3-7 10","none",3)+Ve("M22 20 4 34q-4 6 4 6h32q8 0 4-6L26 20Z M13 34h22L24 26Z",Nt),fm=Ve("M13 23C12 1 35 1 35 23h-5c-1-16-11-16-12 0Z",vn)+Ve("M10 21q13 6 28 0l6 14q1 8-7 8H11q-8 0-7-8Z",Fn)+Ft(13,23,3,vn)+Ft(35,23,3,vn),pm=Ft(24,24,21,"#ebb356")+Ft(24,22,19,"#ffdf7a")+Ft(24,22,15,"#ffca4a",1.4)+cm,sv=Ft(24,24,11,"#bee886"),mm=Ve("M24 42C-13 17 10-5 24 12 38-5 61 17 24 42Z",Nt,3),gm=Lt(7,18,34,24,4,jt)+Lt(4,14,40,9,3,Fn)+Ve("M20 14h8v28h-8z",vn)+Ve("M24 14C-1 13 14-7 24 14c10-21 25-1 0 0Z",vn),ym={cash:'<g transform="rotate(-11 24 24)"><rect x="4" y="13" width="40" height="26" rx="4" fill="#66b678"/><rect x="4" y="9" width="40" height="25" rx="4" fill="#a2e593"/><path d="M9 18q4 0 4-4h22q0 4 4 4v7q-4 0-4 4H13q0-4-4-4Z" fill="#72c87c" stroke-width="1.6"/><circle cx="24" cy="21.5" r="8" fill="#fff1aa"/><path d="M26 18h-3a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-4m3-10v12" stroke-width="1.6"/></g>',crown:'<path d="M5 15l12 7 7-15 7 15 12-7-5 21H10Z" fill="#ffcc53"/><path d="m24 19 5 7-5 6-5-6z" fill="#ff859c"/><rect x="9" y="34" width="30" height="6" rx="3" fill="#ffe29a"/><g fill="#fff1b8"><circle cx="5" cy="13" r="3"/><circle cx="43" cy="13" r="3"/><circle cx="24" cy="6" r="3"/></g>',sparkle:'<path d="M5 24A17 17 0 0 1 34 12m8 12A17 17 0 0 1 13 36M34 5v8h-8m-13 30v-8h8" stroke-width="3.4"/><path d="M24 12q1 10 12 12-11 2-12 12-2-10-12-12 10-2 12-12Z" fill="#ffdf71"/>',jump:'<path d="M4 19h21V9l19 15-19 15V29H4Z" fill="#fff2c1"/>',album:'<rect x="7" y="5" width="34" height="39" rx="5" fill="#ffe9b6"/><rect x="7" y="4" width="34" height="36" rx="5" fill="#ffabc0"/><path d="M13 5v34"/><path d="m28 10 3 8 8 1-6 6 1 8-7-4-7 4 2-8-6-6 8-1Z" fill="#fff4c9" stroke-width="2"/><path d="M4 14h6M4 29h6" stroke-width="4"/>',discover:'<path d="m29 31 12 12" stroke-width="9"/><path d="m29 31 12 12" stroke="#ff9ba4" stroke-width="4.5"/><circle cx="20" cy="20" r="16" fill="#ffd477"/><circle cx="20" cy="20" r="12" fill="#b8e6fa" stroke-width="2"/><path d="M20 11q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9Z" fill="white" stroke-width="1.6"/>',more:["#ffabb2","#ffd678","#b6df9f","#c7baf3"].map((i,e)=>'<rect x="'+(5+21*(e%2))+'" y="'+(5+21*(e>>1))+'" width="17" height="17" rx="6" fill="'+i+'"/>').join(""),cart:'<path d="M10 11h35l-5 19H15Z" fill="#ffaabe"/><path d="M3 5h6l7 30h24M21 17l1 7m7-7v7m8-7-1 7"/><circle cx="19" cy="40" r="4" fill="#ffe486"/><circle cx="36" cy="40" r="4" fill="#ffe486"/>',cup:'<path d="M13 10H3q0 16 14 16m18-16h10q0 16-14 16M21 26h6v13h-6z" fill="#ffda77"/><path d="M10 5h28q-1 26-14 26T10 5Z" fill="#ffce5e"/><path d="m24 9 2 5 6 1-4 4 1 6-5-3-5 3 1-6-4-4 6-1Z" fill="#fff4cc" stroke-width="1.6"/><rect x="12" y="37" width="24" height="7" rx="3" fill="#efa286"/>',fast:Ve("M5 8l18 14V8l19 16-19 16V26L5 40Z",Nt,3),arrow:Ve("M5 19h19V8Q24 3 29 7L45 22Q47 24 45 26L29 41Q24 45 24 40V29H5Q2 29 2 24T5 19Z",Nt,3),close:Ve("M9 16Q2 9 11 5Q15 3 19 8L24 14 31 7Q37 1 43 9Q46 13 40 19L34 24 41 31Q47 37 39 43Q34 46 29 40L24 34 17 41Q11 47 5 39Q2 34 8 29L14 24Z",Nt,3),undo:qh,redo:lm(qh),plane:Ve("M3 18 45 4 30 42l-9-12-8 6-1-11Z",jt)+Ve("M3 18 45 4 12 25Z",Nt)+Ve("M12 25 45 4 21 30l-8 6Z","#dea0a3"),info:Ft(24,24,20,Nt,3.2)+Ft(24,14,2.9,Da,1)+Lt(21.5,21,5,14,1.7,Da),clock:Ve("m13 38-3 6m25-6 3 6M24 9V4m-4 0h8","none",3)+Ft(11,11,7,jt)+Ft(37,11,7,jt)+Ft(24,25,17,jt)+Ft(24,25,13.4,Nt,1.5)+Ve("M24 16v9l-4 5m11-12 1-1m-16 1-1-1m9 18v1m9-11h1m-20 0h1"),token:Ve("M24 3 43 14v20L24 45 5 34V14Z","#abdc72",3)+Ve("M24 13 34 19v11l-10 6-10-6V19Z","#527033"),back:Yh,front:'<g transform="translate(0 48) scale(1 -1)">'+Yh+"</g>",flip:Ve("M17 11 3 24l14 13v-8h4V19h-4Z M31 11l14 13-14 13v-8h-4V19h4Z",Nt)+Ve("M24 3v8m0 3v5m0 10v5m0 3v8","none",2),lock:um+Lt(8,20,32,23,5,vn)+Ft(24,29,3,Da)+Ve("M24 30v6","none",4),unlock:Ve("M14 22V14a10 10 0 0 1 20 0l-5 1a5 5 0 0 0-10-1v8Z",vn)+Lt(8,20,32,23,5,vn)+Ft(24,30,3,Da),trash:Ve("m11 13 2 28q11 4 22 0l2-28Z",jt)+Ve("M18 20v15m6-15v15m6-15v15")+Lt(18,4,12,7,2,Fn)+Lt(7,10,34,6,2,Fn),scale:'<g stroke-dasharray="2 4">'+Lt(9,9,30,30,1,"none")+"</g>"+[9,39].map(i=>[9,39].map(e=>Ft(i,e,4,"#f8e9c3",2)).join("")).join("")+Ve("M16 32 32 16m-9 0h9v9m-16-2v9h9"),hanger:dm,bag:fm,heart:mm,gem:hm,coin:pm,gift:gm,tee:Ve("m9 4 5 1q0 23 20 0l5-1 1 14-5 12v12H13V30L8 18Z",jt)+Ve("M24 33C8 24 20 19 24 24c4-5 16 0 0 9Z",Fn,1.5),skirt:Ve("M14 10h20l11 27q-21 9-42 0Z",Fn)+Ve("m18 14-7 25m12-25-3 28m8-28 2 28m2-28 6 25","none",1.5)+Lt(13,7,22,7,2,jt),pants:Ve("M13 4h22l4 39H26l-2-25-2 25H9Z",$h)+Ve("M13 10h22m-20 2-4 26m21-26 4 26m-12-27v5","none",1.6),dress:Ve("M11 4q13 5 26 0l-4 15q-2 4 2 8l6 14q-17 5-34 0l6-14q4-4 2-8Z",Nt)+Ve("m15 15 18-6m-18 9 15-3m-16 9 18-2m-21 9q10 3 21 0m-21 5 23 1","none",1.6),coat:Ve("M4 17 16 5h16l12 12 1 21-8 1-4-16 2 19H13l2-19-4 16-8-1Z","#f7ddcb")+Ve("M17 5 24 19l7-14m-16 7 9 9 9-9m-9 9v21m3-12h5m-16 0h5","none",1.9),heel:Ve("M2 36c0-5 6-7 12-8l22-21q12 3 6 16l-2 17h-4l-1-15q-7 0-12 14H4Z",Fn)+Ve("M13 28 36 7 22 28Z",Nt,1.7),ring:Ft(15,23,13,vn)+Ft(15,23,8,Nt,1.8)+Ft(31,28,13,vn)+Ft(31,28,8,Nt,1.8)+Ve("m11 7 5-5 5 5-5 5Zm17 4 6-5 5 5-5 6Z",Nt,1.8),glasses:Ve("M3 17q9-4 18 0h6q9-4 18 0l-6 14q-7 9-12-2l-2-6h-2l-3 6q-6 11-12 2Z","#7c525d")+Ve("M8 19h7m16 0h7","none",2).replace('fill="none"','style="stroke:white" fill="none"'),lip:'<g transform="rotate(15 24 24)">'+Ve("M17 20V9q0-6 14-7v18Z",Fn)+Lt(15,17,18,15,2,vn)+Lt(14,29,20,14,2,Fn)+Ve("M17 14h14m-16 9h18")+"</g>",board:Lt(6,6,36,38,5,"#efa18f")+Lt(10,9,28,31,3,Nt)+Lt(16,3,16,9,3,jt)+Ve("M15 19h18m-18 5h10m-10 6h6")+Ve("M32 41c-17-10-6-19 0-12 6-7 17 2 0 12Z",Fn),shop:Lt(6,15,36,28,3,Nt)+Lt(12,27,9,16,2,$h)+Lt(27,27,10,9,2,jt)+Ve("M3 16 9 5h30l6 11v3q-5 8-10 0-6 8-11 0-6 8-11 0-5 8-10 0Z",jt)+Ve("M16 5 13 19q6 8 11 0V5Zm15 0 4 14q5 8 10 0L38 5",Nt,1.8),wardrobe:Lt(6,7,36,35,4,jt)+Lt(10,11,28,27,3,Nt)+Ve("M24 11v27m-5-14v4m10-4v4M11 42v3m26-3v3M14 7q10-9 20 0",vn,3),sound:Ve("M5 16h8L26 6v36L13 32H5Z",jt)+Ve("M32 17q6 7 0 14M37 11q12 13 0 26","none",3.5),mute:Ve("M5 16h8L26 6v36L13 32H5Z",jt)+Ve("m32 18 11 12m0-12L32 30","none",3),gear:Ve("M20 3h8l2 5 5 2 5-1 4 7-4 4v7l4 4-4 7-6-1-4 3-2 5h-8l-2-5-5-3-5 1-4-7 4-4v-7l-4-4 4-7 5 1 5-2Z",Nt)+Ft(24,24,7,jt),plus:Ve("M24 8v32M8 24h32","none",6),cross:Ve("M10 10l28 28m-28 0 28-28","none",6)};function Oe(i,e=38){return i==="wheel"?'<span class="wheel" style="width:'+e+"px;height:"+e+'px"></span>':'<svg aria-hidden="true" width="'+e+'" height="'+e+'" viewBox="0 0 48 48" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5">'+ym[i]+"</svg>"}var st=i=>document.querySelector(i),qt=i=>i.toLocaleString("en-US"),ai=i=>Math.floor(i/60)+":"+String(i%60).padStart(2,"0"),ot=i=>String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),fe=(i,e,t="",n="")=>`<button class="btn ${t}" data-do="${i}" ${n?'title="'+ot(n)+'"':""}>${e}</button>`,Ua=i=>fe(i,Oe("close",49),"cross","\u5173\u95ED"),xt=(i,e="cash",t=44)=>Oe(e==="cash"?"cash":"gem",t)+"<b>"+qt(i)+"</b>",Oa=(i,e=!1)=>"./"+(e?i.file:i.thumb),Et=(i,e=!1)=>`<img loading="lazy" decoding="async" src="${ot(Oa(i,e))}" alt="${ot(i.name)}" draggable="false">`,bn=["\u4E0A\u88C5\u4E0E\u5916\u5957\u7BB1","\u8FDE\u8863\u88D9\u4E0E\u534A\u88D9\u67B6","\u4E0B\u88C5\u88E4\u88D9\u7BB1","\u978B\u5C65\u5F00\u7BB1\u4E13\u67DC","\u5305\u9970\u4E0E\u7F8E\u5986\u67DC","VIP \u5C0A\u4EAB\u8863\u67B6","\u9AD8\u5B9A\u661F\u94BB\u6A71\u7A97"],za=["tee","dress","skirt","heel","ring","crown","gem"],Zh=i=>ot(i.badge||i.subCategory||"\u6BCF\u5929");function Ts(i,e){return'<div class="collage">'+e.map(t=>Et(i.get(t))).join("")+"</div>"}function yt(i){let e=st("#feedback");e.innerHTML=i,e.className="toast",clearTimeout(yt.timer),yt.timer=setTimeout(()=>{e.className="",e.innerHTML=""},3600)}function qi(i,e="cash"){return fe(e,xt(i[e],e,48)+'<em class="btn green">'+Oe("plus",29)+"</em>","balance",e==="cash"?"\u5151\u6362\u73B0\u91D1":"\u661F\u94BB")}var Es=new Map,ac=new Map;function Kh(i){Es.clear();for(let e of i.allGarments){let[t,n,s,r]=e.thumbBounds??[0,0,256,256];Es.set(e.id,{g:e,l:t,t:n,w:s,h:r,m:Math.max(s,r)})}}async function xm(i){let e=new Image;if(e.decoding="async",location.protocol==="file:"){let t=document.createElement("script");try{e.src=await new Promise((n,s)=>{t.receive=n,t.onerror=()=>s(new Error("\u7EB9\u7406\u52A0\u8F7D\u5931\u8D25 "+i.id)),t.src="./offline/webgl/"+i.id+".js",document.head.append(t)})}finally{t.remove()}}else e.src=Oa(i);return await e.decode(),e}var As=new Map;function Fa(i){let{g:e}=Es.get(i);return As.has(i)||(As.size>=80&&As.delete(As.keys().next().value),As.set(i,xm(e))),As.get(i)}function Ba(i){if(ac.has(i))return ac.get(i);let e=document.createElement("canvas");e.width=e.height=1e3;let t=e.getContext("2d"),n=93,s=()=>(n=n*16807%2147483647)/2147483647,r=t.createLinearGradient(0,0,1e3,800),a=[["#fffaf4","#f9eee3"],["#fff9f7","#fff2ed"],["#ecfff8","#d2f2ea"],["#ffe7ee","#fff5ef","#ffcdd9"],["#f9ecda","#ede1c8"],["#f2ce9b","#d4a476"],["#201d45","#583563","#272449"],["#f49fa7","#ffe6c3","#ffcbc8","#fff6de","#f49ca8","#ffdec6"]][i];if(a.forEach((o,c)=>r.addColorStop(c/(a.length-1),o)),t.fillStyle=r,t.fillRect(0,0,1e3,1e3),i===0||i===4||i===5){for(let o=0;o<1e3;o+=4)t.fillStyle="#86503b08",t.fillRect(o,0,1,1e3),t.fillStyle="#ffffff49",t.fillRect(0,o,1e3,1);for(let o=0;o<22500;o++)t.fillStyle="#8847270b",t.fillRect(s()*1e3,s()*1e3,s()*5,1)}if(i===1||i===2){t.fillStyle=i===1?"#ef8ba734":"#52cdb323";for(let o=0;o<1e3;o+=100)t.fillRect(o+25,0,50,1e3),t.fillRect(0,o+25,1e3,50);t.strokeStyle="#ffffffc9",t.lineWidth=3,t.setLineDash([7,6]);for(let o=0;o<=1e3;o+=100)t.strokeRect(o-6,0,12,1e3),t.strokeRect(0,o-6,1e3,12);t.setLineDash([])}if(i===3){for(let o=-100;o<1100;o+=28)t.beginPath(),t.moveTo(0,o),t.bezierCurveTo(300,o+150,600,o-150,1e3,o),t.lineWidth=9,t.strokeStyle="#ffffff65",t.stroke();for(let o=0;o<72;o++){t.save(),t.translate(s()*1e3,s()*1e3),t.rotate(s()*6);for(let c=0;c<5;c++)t.rotate(Math.PI*.4),t.fillStyle=o%2?"#fffdf8c9":"#ed90a54a",t.beginPath(),t.ellipse(0,-10,6,11,0,0,7),t.fill();t.restore()}}if(i===4){t.textAlign="center",t.font="italic 25px Georgia",t.strokeStyle=t.fillStyle="#92593845";for(let o=0;o<5;o++)for(let c=0;c<5;c++)t.save(),t.translate(o*200+100,c*200+100),t.rotate(s()-.5),t.setLineDash([4,4]),t.lineWidth=5,t.strokeRect(-62,-68,124,136),t.setLineDash([]),t.lineWidth=2,t.strokeRect(-54,-60,108,120),t.font="54px Georgia",t.fillText("\u269C",0,7),t.font="italic 23px Georgia",t.fillText("Paris",0,42),t.restore()}if(i===5){for(let o of[0,944]){t.fillStyle="#47251d",t.fillRect(0,o,1e3,56);for(let c=10;c<1e3;c+=45)t.fillStyle="#f7d5a3",t.fillRect(c,o+14,24,28)}t.fillStyle="#693519",t.font="bold 24px monospace",t.fillText("SHIMOKITAZAWA   35 mm   \u25B8  08",27,94)}if(i>=6)for(let o=0;o<295;o++)t.fillStyle=s()>.5?"#fffdf9c4":"#ffe19fb0",t.font=`${s()**4*42+7}px Georgia`,t.fillText("\u2726",s()*1e3,s()*1e3);if((i===1||i===7||i===6)&&(t.lineWidth=3,t.strokeStyle=i===1?"#ffffffe0":"#ffe1a1",t.strokeRect(24,24,952,952),t.setLineDash([4,8]),t.strokeRect(31,31,938,938),t.setLineDash([]),i===1))for(let o=0;o<4;o++){for(let c=0;c<1e3;c+=40)t.beginPath(),t.arc(c,6,20,0,Math.PI),t.stroke();t.translate(1e3,0),t.rotate(Math.PI/2)}let l={canvas:e,url:e.toDataURL("image/webp",.94)};return ac.set(i,l),l}function Jh(i,e,t,n,s){i.save(),i.drawImage(Ba(n.bg).canvas,0,0,e,t),i.translate(0,(t-e)/2),i.scale(e/1e3,e/1e3),i.beginPath(),i.rect(0,0,1e3,1e3),i.clip();for(let r of n.layers){let a=Es.get(r.id);if(!a)continue;let l=s.get(r.id);if(!(l!=null&&l.naturalWidth))continue;let{l:o,t:c,w:u,h,m:d}=a,f=r.s/d;i.save(),i.translate(r.x,r.y),i.rotate(r.r*Math.PI/180),i.scale(r.flip?-1:1,1),i.filter=`hue-rotate(${r.hue}deg) drop-shadow(1px 6px 5px #47263244)`,i.drawImage(l,(-o-u/2)*f,(-c-h/2)*f,256*f,256*f),i.restore()}i.restore()}function ka(i){let{w:e,h:t,m:n}=Es.get(i.id);return[e*i.s/n,t*i.s/n]}function Cr(i){let[e,t]=ka(i);return`left:${i.x/10}%;top:${i.y/10}%;width:${e/10}%;height:${t/10}%;rotate:${i.r}deg;--hue:${i.hue}deg;--flip:${i.flip?-1:1}`}function Ai(i,e=!1){return`<div class="flat ${e?"editable":""}" style="background-image:url(${Ba(i.bg).url})">${i.layers.map((t,n)=>{let s=Es.get(t.id);if(!s)return"";let{g:r,l:a,t:l,w:o,h:c}=s;return`<div class="layer ${t.locked?"fixed":""}" data-layer="${n}" style="${Cr(t)}"><div><img loading="lazy" decoding="async" draggable="false" alt="${ot(r.name)}" src="${ot(Oa(r,e))}" style="width:${25600/o}%;height:${25600/c}%;left:${-100*a/o}%;top:${-100*l/c}%"></div></div>`}).join("")}</div>`}var Yi=["\u6211","\u6843\u6843\u9171","Rin","\u5C0F\u718A\u8F6F\u7CD6","Miu","\u96FE\u5C9B\u84DD"],Ir=["\u{1F353}","\u{1F351}","\u{1F337}","\u{1F9F8}","\u{1F352}","\u{1F98B}"],Qh={tops:[500,255,350],outerwear:[500,250,380],skirts:[500,585,368],pants:[500,664,500],dresses:[500,410,577],shoes:[494,859,230,5],bags:[804,616,235,11],jewelry:[178,413,220,-12],extras:[201,169,220,-9],beauty:[811,259,187,14]};function Ga(i,[e,t,n,s=0]){return{id:i,x:e,y:t,s:n,r:s,hue:0,flip:!1,locked:!1}}function ed(i,e){let t=Ga(i.id,Qh[i.category]||[500,500,310]);for(let n=0;n<30&&e.some(s=>Math.hypot(t.x-s.x,t.y-s.y)<90);n++)t.x=180+n*167%630,t.y=170+n*297%660;return t}var _m=(i,e)=>[i.color,...i.styles].filter(t=>{var n;return(n=e.tags)==null?void 0:n.includes(t)});function td(i,e){return _m(i,e).length+(e.previewIds.includes(i.id)?.85:0)}function nd({garments:i},e,t=Math.random){let n=new Map;return Yi.slice(1).map((s,r)=>{let a=[],l=r===1||r===3,o=r===2&&i.some(u=>u.category==="pants"),c=(u,h)=>{var m;let f=i.filter(g=>u.includes(g.category)&&!a.some(_=>_.id===g.id)).map(g=>({g,value:Math.min(3.2,td(g,e))+t()*1.55-(n.get(g.id)||0)*1.3+(a.some(_=>_.color===g.color)?.6:0)}));f.sort((g,_)=>_.value-g.value);let p=(m=f[0])==null?void 0:m.g;if(!p)return;n.set(p.id,(n.get(p.id)||0)+1);let x=Ga(p.id,h||Qh[p.category]);x.color=p.color,r%2&&(x.x=1e3-x.x,x.r*=-1),a.push(x)};return l?c(["dresses"],[500,401,510]):(c(["tops","outerwear"],o?[491,202,292]:[500,232,351]),c(o?["pants"]:["skirts"],o?[494,604,488]:[500,562,369])),c(["shoes"],o?[181,797,225,-9]:[500,846,235,5]),c(["bags"],[823,596,224,10]),c(["jewelry"],[165,463,206,-12]),c(["extras"],[174,176,214,-10]),c(["beauty","extras"],[836,223,191,14]),!o&&r%2===0&&c(["beauty","jewelry"],[181,775,213,-10]),{name:s,board:{layers:a,bg:[1,7,2,6,3][r]}}})}var jh={red:0,pink:337,blue:213,green:151,yellow:48,brown:29,purple:272};function vm(i,e,t){let n=new Map(i.layers.map(u=>[u.id,u])),s=[...n.keys()].map(u=>e.get(u)).filter(Boolean);if(!s.length)return{match:0,harmony:0,variety:0,score:1};let r=s.reduce((u,h)=>u+Math.min(1.4,td(h,t)),0),a=Math.min(1,r/Math.max(4,s.length*.86)),l=Math.min(1,new Set(s.map(u=>u.category)).size/6),o=s.filter(u=>u.color in jh).map(u=>(jh[u.color]+n.get(u.id).hue+360)%360),c=o.length?Math.max(...o.map(u=>o.reduce((h,d)=>{let f=Math.abs((d-u+540)%360-180);return h+(f<55?1:f>150?.83:.35)},0)))/o.length:1;return{match:a,harmony:c,variety:l,score:Math.min(5,1+1.95*a+1.35*l+.7*c)}}function id(i,e,t,n,s,r){return i.map(({name:a,board:l},o)=>{let{match:c,score:u}=vm(l,t,n),h=Array.from({length:5},(g,_)=>o&&_===0?e[o]??3:Math.max(1,Math.min(5,Math.round(u+[-.56,.2,-.18,.56,0][_])))).reduce((g,_)=>g+_),d=Math.round(100*c),f=h*8,p=80+d+f+(o?0:r),x=!o&&s.vip?Math.round(p*.25):0,m=(p+x)*(!o&&s.passes.double?2:1);return{name:a,board:l,i:o,score:u,stars:h,themeBonus:d,starBonus:f,vip:x,cash:m}}).sort((a,l)=>l.stars-a.stars||l.score-a.score)}var Ha={large:["30 \u683C\u5927\u7A7F\u642D\u677F",180,"\u753B\u677F\u5BB9\u91CF\u63D0\u5347\u81F3 30 \u4EF6","board"],double:["2x \u73B0\u91D1\u52A0\u6210",240,"\u6BCF\u8F6E\u7ED3\u7B97\u73B0\u91D1\u7FFB\u500D","cash"],lucky:["\u5E78\u8FD0\u6DD8\u8D27",160,"\u7A00\u6709\u4E0E\u53F2\u8BD7\u51FA\u73B0\u6982\u7387\u7FFB\u500D","sparkle"],dye:["\u67D3\u8272\u5957\u88C5",149,"\u6C38\u4E45\u4FDD\u7559\u8BD5\u67D3\u6548\u679C","wheel"],choose:["\u6C38\u4E45\u94A6\u70B9\u4E3B\u9898\u5238\u5305",120,"\u6BCF\u8F6E\u514D\u8D39\u94A6\u70B9\u4E00\u6B21","crown"]},Rs=["\u5976\u6CB9\u4E9A\u9EBB","\u7C89\u767D\u857E\u4E1D\u683C\u7EB9","\u8584\u8377\u679C\u51BB\u683C","\u6A31\u82B1\u6C34\u6CE2\u7EB9","\u6CD5\u5F0F\u590D\u53E4\u90AE\u7968\u7EB8","\u4E0B\u5317\u6CFD\u80F6\u7247\u725B\u76AE\u7EB8","\u6697\u591C\u661F\u6CB3\u4E1D\u7ED2","VIP \u7C89\u91D1\u661F\u66DC\u7F0E\u9762"],Ki=[0,0,0,0,49,59,79,99],Zi=[[60,0],[195,8],[336,12],[790,16],[1560,22],[3880,30]],oc=[["\u73AB\u7470","\u{1F339}",0,10],["\u5E94\u63F4\u68D2","\u{1F4AB}",80,80],["\u7C89\u94BB\u8DD1\u8F66","\u{1F3CE}\uFE0F",88,1280],["\u661F\u613F\u6469\u5929\u8F6E","\u{1F3A1}",199,3580]],lc=[100,150,200,250,300,400,1e3],cc=[["\u6DD8\u8D27 3 \u4EF6","buys",3,150],["\u5B8C\u6210 1 \u8F6E\u53C2\u8D5B","rounds",1,200],["\u6295\u7968 5 \u6B21","votes",5,125]],uc=[[1,50],[5,100],[15,300]],sd={SUGAR2026:520,THRIFT888:888},hc=[8,20,40,60,82];function Ji(i=new Date){return Math.floor(Date.UTC(i.getFullYear(),i.getMonth(),i.getDate())/864e5)}function dc(i,e=Ji()){return e===i.lastDay?i.streak-1:e===i.lastDay+1?i.streak%7:0}function Va(i,e,t){for(let n of t)e.has(n)&&!i.owned.has(n)&&(i.owned.add(n),i.fresh[n]=!0,i.holds.delete(n))}function rd(i,e,t=Ji()){let{player:n,session:s,catalog:{items:r}}=i,a=0;if(e==="daily"&&t!==n.lastDay){let l=dc(n,t);n.lastDay=t,n.streak=l+1,a=lc[l],l===3&&Va(n,r,["g27"]),l===6&&Va(n,r,["g19","g23","g28"])}else if(e==="vip"&&n.vip&&n.vipDay!==t)n.vipDay=t,a=750;else if(e==="group"&&!n.group)n.group=!0,a=250;else if(e.startsWith("task")&&!s.taken[e]){let[,l,o,c]=cc[+e.slice(4)];s[l]>=o&&(s.taken[e]=!0,a=c)}else if(e.startsWith("time")&&!s.taken[e]){let[l,o]=uc[+e.slice(4)];s.seconds>=l*60&&(s.taken[e]=!0,a=o)}else if(e.startsWith("goal")&&!n.redeemed[e]){let l=+e.slice(4);hc.includes(l)&&n.owned.size>=l&&(n.redeemed[e]=!0,a=l*10)}else Object.hasOwn(sd,e)&&!n.redeemed[e]&&(n.redeemed[e]=!0,a=sd[e]);return a&&(n.cash+=a,i.save()),a}function ad(i){let e=Zi.findIndex(([t])=>t>=i);return[Math.max(0,e),Math.min(Zi.length-1,e+1)].filter((t,n,s)=>s.indexOf(t)===n)}var bm=["all","tops","skirts","pants","dresses","outerwear","shoes","bags","jewelry","extras","beauty"],Mm="\u5168\u90E8 \u4E0A\u88C5 \u534A\u88D9 \u88E4\u88C5 \u8FDE\u8863\u88D9 \u5916\u5957 \u978B\u5C65 \u5305\u888B \u73E0\u5B9D \u914D\u9970 \u7F8E\u5986".split(" "),Sm="hanger tee skirt pants dress coat heel bag ring glasses lip".split(" "),wm={pink:"#f776a5",red:"#bf1939",yellow:"#f6c25b",green:"#77c6a4",blue:"#71ade3",purple:"#b990eb",silver:"#babccf",brown:"#a56841",white:"#fff",black:"#292339",orange:"#f69146",beige:"#eddaba",gold:"#d6a136",gray:"#8b8c96",navy:"#23356a"},Wa=i=>({\u957F\u9774:"\u9774\u5B50",\u677F\u978B:"\u8FD0\u52A8"})[i.subCategory]||i.subCategory,Ei=(i,e,t)=>Math.max(e,Math.min(t,i)),fc=i=>fe("info",ot(i.name)+Oe("info",39),"pink themePill"),pc=()=>`<div class="btn gold clockPill">${Oe("clock",45)}<b data-round></b></div>`;function Xa(i){return`<div class="swatch" style="background-image:url(${Ba(i).url})"></div>`}function od(i){let{state:e,draw:t,modal:n,open:s,pay:r,audio:a}=i,{player:l,catalog:{allItems:o}}=e,c=-1,u=!1,h="all",d="",f="",p=!1,x=!0,m=[],g=[],_,S,T=()=>e.run.board,A=()=>T().layers[c],b=()=>!l.passes.dye&&T().layers.some(D=>D.hue),y=()=>structuredClone({board:T(),index:c});function w(D){JSON.stringify(D.board)!==JSON.stringify(T())&&(m.push(D),g=[])}function N(D,q){if(!D.length)return;q.push(y());let oe=D.pop();e.run.board=oe.board,c=oe.index,u=!1,_=S=null,k()}function R(D){let q=y();D(),w(q),k()}function k(D=!1){var We;let q=st(".closet"),oe=D?0:(q==null?void 0:q.scrollTop)||0,Se=((We=st(".subtypes"))==null?void 0:We.scrollLeft)||0;t(),st(".closet")&&(st(".closet").scrollTop=oe),st(".subtypes")&&(st(".subtypes").scrollLeft=Se)}function W(D=-1,q=!1){c=D,u=q,_=S=null,m=[],g=[],h="all",d=f="",p=!1,x=!0}function B(){let D=A();if(!D)return"";let[q,oe]=ka(D),Se=D.r*Math.PI/180,We=(Math.abs(Math.cos(Se))*oe+Math.abs(Math.sin(Se))*q)/2,Re=D.y-We-109;Re<8&&(Re=Math.min(888,D.y+We+42));let qe=Ei(D.x-298,10,394),Ge=["back","front","flip",D.locked?"unlock":"lock","trash","wheel"],O=["\u540E\u65B9","\u524D\u65B9","\u6C34\u5E73\u7FFB\u8F6C",D.locked?"\u89E3\u9501":"\u9501\u5B9A","\u5220\u9664","\u67D3\u8272\u8F6E\u76D8"];return`<div class="selection ${D.locked?"locked":""}" style="${Cr(D)}"><button class="handle" title="${D.locked?"\u5DF2\u9501\u5B9A":"\u62D6\u52A8\u7F29\u653E\u4E0E\u65CB\u8F6C"}">${Oe(D.locked?"lock":"scale",43)}</button></div>
    <div class="toolbox" style="left:${qe/10}%;top:${Re/10}%">${Ge.map((he,_e)=>fe("tool:"+_e,Oe(he,43)+`<span>${O[_e]}</span>`,_e===4?"pink":_e===5&&u?"gold":"",O[_e])).join("")}</div>
    ${u?`<div class="palette" style="left:${Ei(qe+236,10,631)/10}%;top:${(Re>203?Re-190:Re+108)/10}%"><div>${Oe("wheel",32)} \u67D3\u8272\u8BD5\u7528 ${fe("tint:0","\u8FD8\u539F")}</div><div>${[325,35,73,142,188,232,280].map(he=>`<button title="\u8BD5\u67D3" data-do="tint:${he}" style="background:hsl(${(he+340)%360} 84% 74%)"></button>`).join("")}</div><input aria-label="\u8272\u76F8" type="range" min="0" max="359" value="${D.hue}" id="hue"></div>`:""}`}function Z(D){let q=l.owned.has(D.id),oe=l.fresh[D.id]||D.isNew&&!l.seen[D.id];return`<div class="ward ${q?"owned":"sale"}">
   <button title="${ot(D.name)}" data-do="wear:${D.id}">${Et(D)}
    <span>${q?ot(D.badge==="\u6BCF\u5929"?"\u65E5\u5E38":D.badge||(D.rarity==="rare"?"\u590D\u53E4":"\u65E5\u5E38")):"\u5728\u5546\u5E97\u91CC"}</span>
    ${q?oe?"<i>NEW</i>":"":`<em>${xt(e.commerce.price(D),D.priceType,30)}</em>`}</button>
   <button class="fav" title="\u6536\u85CF" data-do="fav:${D.id}">${l.favorites[D.id]?"\u2665":"\u2661"}</button></div>`}function $(){let D=Object.values(e.store.stock.shelves).flat().filter(q=>!l.owned.has(q));return[...new Set([...l.owned,...D])].map(q=>o.get(q)).filter(Boolean)}function ee(){let{practice:D}=e.run,q=T(),oe=$();d&&!oe.some(Ge=>Ge.category===h&&Wa(Ge)===d)&&(d="");let Se=oe.filter(Ge=>(h==="all"||h===Ge.category)&&(!d||Wa(Ge)===d)&&(!f||f===Ge.color)&&(!p||l.favorites[Ge.id])),We=bm.map((Ge,O)=>fe("cat:"+Ge,Oe(Sm[O],42)+Mm[O]+(oe.some(he=>(O===0||he.category===Ge)&&(l.fresh[he.id]||he.isNew&&!l.seen[he.id]))?"<u></u>":""),h===Ge?"pink":"")).join(""),Re=h==="all"?[]:["",...new Set($().filter(Ge=>Ge.category===h).map(Wa))],qe=l.passes.large?30:15;return`<article class="editor">
  <header>${fe("undo",Oe("undo",46),"","\u64A4\u9500")}${fe("redo",Oe("redo",46),"","\u91CD\u505A")}
   ${fc(e.lastTheme)}${D?'<div class="btn gold">\u81EA\u7531\u7EC3\u4E60</div>':pc()+fe("extend",Oe("gem",39)+"+1 \u5206\u949F","green","\u6D88\u8017 10 \u661F\u94BB\u52A0\u65F6 60 \u79D2")}
   ${fe("shop",Oe("shop",40),"shopMenu","\u65D7\u8230\u5546\u5E97")}${fe("done",Oe("plane",46)+(D?"\u7ED3\u675F\u7EC3\u4E60":"\u5B8C\u6210"),"green done")}</header>
  <div class="studio"><div class="mat">${Ai(q,!0)}<div class="artTools">${B()}</div></div>
   <b class="counter">${q.layers.length} / ${qe}</b>
   <div id="trial" ${b()?"":"hidden"}>${fe("pass:dye","\u67D3\u8272\u8BD5\u7528\u4E2D \xB7 "+xt(149,"diamond",30)+" \u89E3\u9501\u4FDD\u7559","pink")}</div></div>
  <nav>${We}${fe("cat:bg",Oe("board",40)+"\u80CC\u666F",h==="bg"?"pink":"")}</nav>
  <section class="wardrobe">${h==="bg"?`<div class="bgGrid">${Rs.map((Ge,O)=>fe("bg:"+O,Xa(O)+Ge+(!O||!Ki[O]||l.vip||l.passes["bg"+O]?O===q.bg?" \u2713":"":xt(Ki[O],"diamond",31)),O===q.bg?"pink":"")).join("")}</div>`:`<div class="filters"><div class="subtypes">${Re.length?Re.map((Ge,O)=>fe("sub:"+O,ot(Ge||"\u5168\u90E8"),Ge===d?"pink":"")).join(""):Oe("wardrobe",36)+" \u6211\u7684\u8863\u6A71 \xB7 "+l.owned.size}</div>${fe("favOnly",p?"\u2665":"\u2661",p?"pink":"","\u53EA\u770B\u6536\u85CF")}${fe("colors","<i></i> \u989C\u8272",f?"pink":"")}</div>
  <div class="closet">${Se.map(Z).join("")||"<p>\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u5355\u54C1</p>"}</div>
  ${x&&!l.passes.dye?`<div class="promo">${Oe("wheel",52)}<div>\u67D3\u8272\u5957\u88C5<small>\u70B9\u51FB\u5355\u54C1\u540E\u70B9\u67D3\u8272\u514D\u8D39\u8BD5\u7528</small></div>${fe("pass:dye",xt(149,"diamond",38),"green")}${fe("dismiss",Oe("close",27),"cross")}</div>`:""}`}</section></article>`}function X(){return`<div class="mini"><div>\u4F60\u7684\u9020\u578B ${e.run.practice?"\u7EC3\u4E60":"<b data-round></b>"}</div>${Ai(T())}${fe("returnBoard",Oe("undo",32)+"\u8FD4\u56DE\u67E5\u770B","green")}</div>`}function ne(){st(".artTools").innerHTML=B(),st("#trial").hidden=!b()}function z(D){if(T().layers.length>=(l.passes.large?30:15)){l.passes.large?yt("\u753B\u677F\u5DF2\u6EE1\uFF0C\u8BF7\u5148\u79FB\u9664\u4E00\u4EF6"):n("capacity");return}l.seen[D.id]=!0,l.fresh[D.id]=!1,e.save(),u=!1,R(()=>{c=T().layers.push(ed(D,T().layers))-1})}function J(D){let q=A(),oe=T().layers;if(q){if(D==="5"){u=!u,ne();return}u=!1,R(()=>{if(D==="4"&&(oe.splice(c,1),c=-1),D==="3"&&(q.locked=!q.locked),D==="2"&&(q.flip=!q.flip),D==="0"||D==="1"){let Se=Ei(c+(D==="0"?-1:1),0,oe.length-1);oe.splice(Se,0,oe.splice(c,1)[0]),c=Se}})}}function pe(D){e.modal=null,R(()=>T().bg=D)}function P(){d=f="",p=!1,h="all"}let ue={undo:()=>N(m,g),redo:()=>N(g,m),tool:J,cat:D=>{h=D,d="",k(!0)},sub:D=>{d=["",...new Set($().filter(q=>q.category===h).map(Wa))][D],k(!0)},fav:D=>{l.favorites[D]=!l.favorites[D],e.save(),k()},favOnly:()=>{p=!p,k(!0)},color:D=>{f=D||"",e.modal=null,k(!0)},dismiss:()=>{x=!1,k()},bg:D=>{let q=+D;q<4||l.vip||l.passes["bg"+D]?pe(q):(i.ui.background=q,n("unlockBg"))},tint:D=>{a.fx("dye"),R(()=>A().hue=+D)},wear:D=>{let q=o.get(D);if(l.owned.has(D))z(q);else{let oe=Object.keys(l.stock.shelves).find(Se=>l.stock.shelves[Se].includes(D));oe&&(u=!1,s(oe,D))}},returnBoard:()=>{let D=o.get(e.run.purchased);e.run.purchased=null,P(),s(null),D&&z(D)},done:()=>{b()?n("trial"):i.finish()},strip:()=>i.finish(),extend:()=>r(()=>e.commerce.spend(10,()=>e.end+=60),()=>{t(),yt("\u5DF2\u5EF6\u957F 1 \u5206\u949F")})};function V(D){let q=st(".editable").getBoundingClientRect();return[(D.clientX-q.left)*1e3/q.width,(D.clientY-q.top)*1e3/q.width]}document.addEventListener("pointerdown",D=>{var Re;if(D.button||!D.target.closest(".mat")||D.target.closest(".toolbox,.palette")||_)return;let q=D.target.closest(".handle");q||(c=+(((Re=D.target.closest("[data-layer]"))==null?void 0:Re.dataset.layer)??-1)),u=!1,ne();let oe=A();if(!oe||oe.locked)return;let[Se,We]=V(D);_={x:Se,y:We,id:D.pointerId,handle:!!q,prev:y(),a:oe},st(".mat").setPointerCapture(D.pointerId)}),document.addEventListener("pointermove",D=>{if(!_||D.pointerId!==_.id||!st(".editable"))return;let{a:q,prev:oe,handle:Se}=_,[We,Re]=V(D),qe=oe.board.layers[c];if(Se){let I=_.x-q.x,H=_.y-q.y;q.r=qe.r+(Math.atan2(Re-q.y,We-q.x)-Math.atan2(H,I))*180/Math.PI,q.s=Ei(qe.s*Math.hypot(We-q.x,Re-q.y)/Math.hypot(I,H),66,850)}else q.x=Ei(qe.x+We-_.x,22,978),q.y=Ei(qe.y+Re-_.y,22,978);let[Ge,O]=ka(q),he=Math.abs(Math.sin(q.r*Math.PI/180)),_e=Math.abs(Math.cos(q.r*Math.PI/180)),Q=(Ge*_e+O*he)/2,U=(O*_e+Ge*he)/2,de=Math.min(1,468/Math.max(Q,U));q.s*=de,q.x=Ei(q.x,32+de*Q,968-de*Q),q.y=Ei(q.y,32+de*U,968-de*U),st(`[data-layer="${c}"]`).style.cssText=Cr(q),st(".selection").style.cssText=Cr(q),st(".toolbox").hidden=!0});function ae(D){!_||D.pointerId!==_.id||(st(".editable")&&(w(_.prev),ne()),_=null)}for(let D of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(D,ae);return document.addEventListener("input",D=>{D.target.id==="hue"&&(S??(S=y()),A().hue=+D.target.value,st(`[data-layer="${c}"]`).style.setProperty("--hue",A().hue+"deg"),st("#trial").hidden=!b())}),document.addEventListener("change",D=>{D.target.id==="hue"&&S&&(w(S),S=null,a.fx("dye"))}),{render:ee,mini:X,handlers:ue,reset:W,refresh:k,changeBg:pe,colors:()=>fe("color","\u5168\u90E8")+Object.entries(wm).map(([D,q])=>fe("color:"+D,`<i style="background:${q}"></i>`,D===f?"pink":"",D)).join("")}}var ld=["\u{1F60D}","\u{1F525}","\u{1F389}","\u{1F451}","\u2728"],Tm=["\u7ECF\u5178\uFF01","\u7EDD\u7F8E\uFF01","\u8D85\u8D34\u9898\uFF01","\u597D\u6709\u7075\u6C14\uFF01","\u5FC3\u52A8\u4E86\uFF01","\u6EE1\u5206\uFF01"],Am='<svg width="98" height="98" viewBox="0 0 100 100"><path d="M44 10 Q50 -1 56 10 L66 31 89 34 Q101 36 92 46 L76 62 80 85 Q82 97 70 91 L50 81 30 91 Q18 97 20 85 L24 62 8 46 Q-1 36 11 34 L34 31Z" stroke-linejoin="round" stroke-width="4"/><path d="M39 36L49 15 M17 43L28 41" stroke="#fffce5" stroke-linecap="round" stroke-width="6"/></svg>';function cd(i,e,t,n){let s=i.lookbookIds.map(o=>e.lookbookMap.get(o)).filter(Boolean),r=s.find(o=>!n.has(o.id))??s[0],a=i.keywords.slice(0,3).map(o=>"<b>"+ot(o)+"</b>").join(""),l=r?Et(r,!0):Ts(e.allItems,i.previewIds);return r&&n.add(r.id),`<div class="cover"><strong>LOOK\u30000${t+1}</strong>${l}</div><div class="keywords">${a}</div>`}function mc(i){return Array.from({length:5},(e,t)=>fe("rate:"+(t+1),Am,t<i?"lit":"",t+1+" \u661F")).join("")}function $a(i,e=!1){let t=document.querySelector(".air");if(t)for(let n=0;n<6;n++){let s=document.createElement("i");s.textContent=n?["\u2727","\u2665","\u2726"][n%3]:ld[i],s.style.cssText=`left:${(e?(i*39+15)%78:Math.random()*68)+(n?Math.cos(n*2)*13:0)}%;font-size:${n?14+n*3:68}px;--wind:${Math.random()*120-60}px;animation-delay:${n*.095}s`,e?(s.style.bottom=i*18+5+(n?Math.sin(n*2)*6:0)+"%",s.style.animation="none"):s.onanimationend=()=>s.remove(),t.append(s)}}function ud(i){let e=i.run,{page:t}=e,n=e.entries[t];return`<article class="review">
  <svg width="0" height="0"><defs><linearGradient id="stargold" x2="0" y2="1"><stop stop-color="#fffba2"/><stop offset=".5" stop-color="#ffdc4e"/><stop offset="1" stop-color="#ff9c25"/></linearGradient></defs></svg>
  <header><div class="btn">\u67E5\u770B\u7B2C <b>${t+1}</b> \u9875\uFF0C\u5171 6 \u9875</div>${fc(i.lastTheme)}${pc()}</header>
  <div class="ratingCard">${Ai(n.board)}
  <div class="btn pink sticker">${Oe("heart",39)}${Tm[t]}</div></div>
  <section class="author">${Ir[t]}\u3000${ot(n.name)}${!t&&i.player.vip?" \xB7 VIP":""}</section>
  <div class="tipCard"><h3>${Oe("board",50)} \u5982\u4F55\u6295\u7968</h3>
  <div>\u2B50 \u6BCF\u9897\u661F\u90FD\u9001\u7ED9\u4F5C\u8005\u73B0\u91D1</div><div>${Oe("cash",39)} \u6BCF\u6B21\u89C2\u770B\u83B7\u5F97 +25 \u73B0\u91D1</div><div>${Oe("clock",39)} \u672A\u70B9\u51FB\u9ED8\u8BA4 3 \u9897\u661F</div></div>
  <div class="rating">${t?mc(e.ratings[t]??3):"\u6B63\u5728\u5C55\u793A\u4F60\u7684\u7A7F\u642D\uFF0C\u7B49\u5F85\u5176\u4ED6\u73A9\u5BB6\u6253\u5206\u2026"}</div>
  <div class="reactions">${ld.map((s,r)=>fe("emoji:"+r,s,"",s)).join("")}</div><div class="air"></div>
  <div class="prizeNote">\u89C2\u770B\u5956\u52B1\u3000+ ${xt(e.watch)}</div>
  ${fe("nextPage",(t===5?"\u67E5\u770B\u7ED3\u679C":"\u4E0B\u4E00\u9875")+Oe("arrow",40),"green nextPage")}
 </article>`}function hd(i){let{rows:e,me:t,watch:n,saved:s}=i.run,r=i.player,a=(l,o)=>`<div>${l}<b>+${qt(o)}</b></div>`;return`<div class="result"><div class="resultHead">${Oe("cup",55)} ${ot(i.lastTheme.name)}</div>
 <div class="resultsList"><div><span>\u540D\u6B21</span><span>\u9020\u578B\u5E08</span><span>\u603B\u661F\u6570</span><span>\u83B7\u5F97\u73B0\u91D1</span></div>${e.map(({i:l,stars:o,cash:c},u)=>`<div class="${l?"":"myRow"}"><span>${["\u{1F947}","\u{1F948}","\u{1F949}"][u]||u+1}</span><span>${Ir[l]}\u3000${Yi[l]}${!l&&r.vip?" \xB7 VIP":""}</span><span>\u2B50 ${o}</span><span>${xt(c,"cash",33)}</span></div>`).join("")}</div>
 <div class="breakdown">${a("\u53C2\u8D5B\u5956\u52B1",80)}${a("\u4E3B\u9898\u5339\u914D",t.themeBonus)}${a("\u661F\u7EA7\u5956\u52B1",t.starBonus)}${a("\u89C2\u770B\u5956\u91D1",n)}${t.vip?a("VIP \u52A0\u6210 +25%",t.vip):""}${r.passes.double?a("2x \u73B0\u91D1\u52A0\u6210",t.cash/2):""}${a("\u7B49\u7EA7\u7ECF\u9A8C\u503C",50)}</div>
 <div class="totalPrize">\u4F60\u83B7\u5F97\u4E86\u3000+ ${xt(t.cash,"cash",57)}</div>
 <div class="endActions">${fe("saveLook",Oe("album",38)+(s?"\u5DF2\u4FDD\u5B58":"\u4FDD\u5B58\u81F3\u753B\u518C"),"pink")}${fe("continue","\u7EE7\u7EED\u6DD8\u8D27","green")}</div></div>`}var Cs=[[500,12,"\u7279\u60E0!"],[3e3,60,"+19%"],[7500,145,"+22%"],[17500,265,"+56%"],[4e4,530,"+78%"]],pn={vip:399,pick:30,double:10,global:15,station:5};function dd(i,e,t){let n=i,s=l=>Math.round(l.price*(n.vip?.9:1));function r(l,o,c="diamond"){return!Number.isSafeInteger(l)||l<0?{error:"invalid"}:n[c]<l?{error:c,missing:l-n[c]}:(n[c]-=l,o(),t(),{amount:l,unit:c})}function a(l,o,c=!1){var h;let u=o==null?void 0:o.id;return!((h=e.stock.shelves[l])!=null&&h.includes(u))||n.owned.has(u)?{error:"unavailable"}:(o.vipOnly||l==="vip_lounge"||c)&&!n.vip?{error:"vip"}:c?(n.holds.has(u)?n.holds.delete(u):n.holds.set(u,{station:l,until:e.stock.versions[l]+1}),t(),{held:n.holds.has(u)}):r(s(o),()=>{n.owned.add(u),n.fresh[u]=!0,e.remove(l,u)},o.priceType)}return{price:s,trade:a,spend:r,exchange:l=>r(Cs[l][1],()=>n.cash+=Cs[l][0]),activate:()=>n.vip?{error:"unavailable"}:r(pn.vip,()=>n.vip=!0),refresh:(l,o)=>r(o?pn.station:pn.global,()=>e.refresh(l,o))}}function Dt(i,e,t=""){return`<div class="veil ${t}"><section class="frame" role="dialog" aria-label="${ot(i)}"><h1>${ot(i)}</h1>${Ua("close")}<div class="inside">${e}</div></section></div>`}function Em({player:i,ballot:e,catalog:t}){let n=new Set,s=e.votes.indexOf(Math.max(...e.votes));return Dt("\u6295\u7968\u9009\u62E9\u4E3B\u9898\uFF01",`<div class="cards">${e.choices.map((r,a)=>fe("vote:"+a,cd(r,t,a,n)+`<span>${ot(r.name)}</span>
  <em>${e.votes[a]}</em><i class="leader" ${s!==a?"hidden":""}>${Oe("crown",69)}</i>`,"theme"+(e.choice===a?" voted":""),r.hint)).join("")}</div>
  <div class="controls">
   <div class="countdown"><div></div><b data-count></b></div>
   ${fe("pick",e.forced?"\u5DF2\u94A6\u70B9":"\u94A6\u70B9\u4E3B\u9898","pink","\u6D88\u8017 "+(i.passes.choose?0:pn.pick)+" \u661F\u94BB\u81EA\u9009\u4E3B\u9898")}
   ${fe("sit","\u5750\u51FA\u573A")}
   ${fe("boost",e.double?"\u2713 2\xD7 \u7968\u6743":"<b>2x</b> \u6295\u7968","gold","\u6D88\u8017 "+pn.double+" \u661F\u94BB")}
  </div>`,"voting")}function qa(i){let e=[1,2,3,5,7][i];return`<div class="stack">${Array.from({length:e},(t,n)=>`<i style="--x:${n%2?-21:14}px;--y:${Math.floor(n/2)*21}px;--r:${n%2?11:-13}deg">${Oe("cash",100)}</i>`).join("")}<span>\u2726</span><span>\u2726</span></div>`}function fd(i,e){let{player:t,modal:n,catalog:{allItems:s,themes:r},station:a}=i,l=(c,u,h)=>fe(c,u+"\u3000"+xt(h,"diamond",36),"green"),o=(c,u)=>'<div class="grid">'+c.map(h=>fe(u+":"+h.id,Et(h)+"<small>"+ot(h.name)+"</small>")).join("")+"</div>";switch(n){case"vote":return Em(i);case"pick":return Dt("\u94A6\u70B9\u4E3B\u9898",`<div class="summary">${xt(t.passes.choose?0:pn.pick,"diamond")}\u3000\u81EA\u9009\u4E00\u4E2A\u4E3B\u9898\u3000<b data-count></b></div><div class="choices">${r.map((c,u)=>fe("select:"+u,ot(c.name),e.pick===u?"pink":"",c.hint)).join("")}</div>${fe("cancelPick","\u8FD4\u56DE\u6295\u7968")} ${fe("confirmPick",e.pick==null?"\u8BF7\u5148\u9009\u62E9\u4E3B\u9898":"\u94A6\u70B9\u300C"+ot(r[e.pick].name)+"\u300D","green")}`,"choose");case"cash":return Dt(e.missing?"\u8D44\u91D1\u4E0D\u8DB3\uFF1F":"\u73B0\u91D1\u5151\u6362",`<div class="short">${e.missing?"\u4F60\u8FD8\u5DEE "+xt(e.missing)+" \u4E2A\uFF01":"\u5F53\u524D\u73B0\u91D1\u3000"+xt(t.cash)}<div>${xt(t.diamond,"diamond",39)}</div></div>
 <div class="packs">${Cs.map(([c,u,h],d)=>fe("exchange:"+d,`<em class="btn ${d?"pink":"gold"}">${h}</em>${qa(d)}<b>${qt(c)}</b><span class="btn green">${xt(u,"diamond",41)}</span>`,"pack")).join("")}</div>`,"topup");case"restock":return Dt("\u65B0\u8D27\u5230\u8D27",`<div class="summary">${Oe("clock",53)}\u8DDD\u79BB\u5168\u5E97\u4E0A\u65B0 <b data-stock></b></div>
 <p>\u5168\u5E97\u4E0A\u65B0\u4F1A\u91CD\u65B0\u5F00\u59CB 10 \u5206\u949F\u5012\u8BA1\u65F6\u3002</p>${a?l("single","\u53EA\u5237\u65B0\u672C\u67DC",pn.station):""} ${l("global","\u5168\u5E97\u4E0A\u65B0",pn.global)}`);case"preview":return Dt("\u9AD8\u5B9A\u8BD5\u770B",`<div class="try">${Et(s.get(i.selected),!0)}</div>${fe("close","\u8FD4\u56DE\u5C55\u67DC","pink")}`);case"holds":return Dt("\u6211\u7684\u7559\u8D27",t.holds.size?o([...t.holds.keys()].map(c=>s.get(c)),"held"):"<p>\u5F00\u542F VIP \u540E\uFF0C\u5728\u540A\u724C\u4E0A\u70B9\u51FB\u300C\u7559\u8D27\u300D\u5373\u53EF\u4FDD\u7559\u5355\u54C1\u3002</p>");case"inspect":return Dt(s.get(e.id).name,`<div class="try">${Et(s.get(e.id))}</div>${fe(e.inspectBack||"album","\u8FD4\u56DE\u67E5\u770B")}`);default:return""}}var Is=[{id:"g01",file:"assets/garments/01.png",name:"\u7126\u7CD6\u7F8A\u7F94\u7ED2\u7FFB\u9886\u77ED\u5916\u5957",category:"outerwear",subCategory:"\u77ED\u5916\u5957",badge:"VIP",rarity:"epic",color:"brown",styles:["\u7126\u7CD6","\u7F8E\u62C9\u5FB7","\u6BDB\u7ED2","\u51AC\u65E5","\u76AE\u9769","\u6E29\u67D4","\u5976\u6CB9","\u68D5\u8C03","\u5927\u5730\u8272"],priceType:"cash",price:385,vipOnly:!0,paidCorner:!1,station:"vip_lounge",isNew:!1,thumb:"assets/thumbs/garments/01.webp",styleGroup:"\u97E9\u7CFB\u6E29\u67D4\u5976\u6CB9\u8272",sourceStyles:["\u7126\u7CD6","\u7F8E\u62C9\u5FB7","\u6BDB\u7ED2","\u51AC\u65E5","\u76AE\u9769","\u6E29\u67D4"],releaseWave:"S1_LAUNCH",thumbBounds:[13,12,230,232]},{id:"g02",file:"assets/garments/02.png",name:"\u84DD\u767D\u8D5B\u9053\u77ED\u5939\u514B",category:"outerwear",subCategory:"\u5939\u514B",badge:"",rarity:"rare",color:"blue",styles:["\u7F8E\u5F0F","\u8FD0\u52A8","\u9AD8\u8857","\u673A\u8F66","\u6DF7\u642D","\u672A\u6765","\u8857\u5934","\u673A\u80FD"],priceType:"cash",price:247,vipOnly:!1,paidCorner:!1,station:"tops_bin",isNew:!1,thumb:"assets/thumbs/garments/02.webp",styleGroup:"\u7F8E\u5F0F\u8857\u5934\u8FD0\u52A8",sourceStyles:["\u7F8E\u5F0F","\u8FD0\u52A8","\u9AD8\u8857","\u673A\u8F66","\u6DF7\u642D","\u672A\u6765"],releaseWave:"S1_LAUNCH",thumbBounds:[15,12,226,232]},{id:"g03",file:"assets/garments/03.png",name:"\u82D4\u85D3\u7EFF\u96CF\u83CA\u540A\u5E26",category:"tops",subCategory:"\u540A\u5E26",badge:"",rarity:"common",color:"green",styles:["\u68EE\u7CFB","\u81EA\u7136","\u788E\u82B1","\u7530\u56ED","\u7CBE\u7075","\u590F\u65E5","\u82B1\u56ED","\u6D6A\u6F2B"],priceType:"cash",price:152,vipOnly:!1,paidCorner:!1,station:"tops_bin",isNew:!1,thumb:"assets/thumbs/garments/03.webp",styleGroup:"\u65E5\u7CFB\u68EE\u7CFB\u81EA\u7136",sourceStyles:["\u68EE\u7CFB","\u81EA\u7136","\u788E\u82B1","\u7530\u56ED","\u7CBE\u7075","\u590F\u65E5"],releaseWave:"S1_LAUNCH",thumbBounds:[50,12,156,232]},{id:"g04",file:"assets/garments/04.png",name:"\u6843\u7C89\u683C\u94C6\u9489\u8377\u53F6\u84EC\u88D9",category:"skirts",subCategory:"\u84EC\u88D9",badge:"",rarity:"rare",color:"pink",styles:["\u5343\u79A7","\u751C\u9177","\u683C\u7EB9","\u94C6\u9489","\u5973\u56E2","\u670B\u514B","\u8FA3\u59B9","\u7C89\u8272","\u6447\u6EDA","\u91D1\u5C5E","\u6D6A\u6F2B"],priceType:"cash",price:206,vipOnly:!1,paidCorner:!1,station:"dresses_rack",isNew:!1,thumb:"assets/thumbs/garments/04.webp",styleGroup:"\u5343\u79A7\u8FA3\u59B9 Y2K",sourceStyles:["\u5343\u79A7","\u751C\u9177","\u683C\u7EB9","\u94C6\u9489","\u5973\u56E2","\u670B\u514B"],releaseWave:"S1_LAUNCH",thumbBounds:[12,36,232,184]},{id:"g05",file:"assets/garments/05.png",name:"\u96FE\u84DD\u7EE3\u82B1\u8584\u7EB1\u86CB\u7CD5\u88D9",category:"skirts",subCategory:"\u86CB\u7CD5\u88D9",badge:"",rarity:"rare",color:"blue",styles:["\u65B0\u4E2D\u5F0F","\u523A\u7EE3","\u4ED9\u6C14","\u68A6\u5E7B","\u6D77\u6D0B","\u4F4E\u9971\u548C","\u56FD\u98CE","\u53E4\u5178","\u751C\u7F8E","\u7AE5\u8BDD"],priceType:"cash",price:226,vipOnly:!1,paidCorner:!1,station:"dresses_rack",isNew:!1,thumb:"assets/thumbs/garments/05.webp",styleGroup:"\u65B0\u4E2D\u5F0F\u56FD\u98CE",sourceStyles:["\u65B0\u4E2D\u5F0F","\u523A\u7EE3","\u4ED9\u6C14","\u68A6\u5E7B","\u6D77\u6D0B","\u4F4E\u9971\u548C"],releaseWave:"S1_LAUNCH",thumbBounds:[18,12,220,232]},{id:"g06",file:"assets/garments/06.png",name:"\u51B7\u7070\u659C\u80A9\u6175\u61D2\u536B\u8863",category:"tops",subCategory:"\u536B\u8863",badge:"",rarity:"common",color:"silver",styles:["\u6781\u7B80","\u7070\u8C03","\u6175\u61D2","\u65E5\u5E38","\u4F11\u95F2","\u51B7\u8C03","\u9ED1\u767D","\u6027\u611F","\u8FD0\u52A8"],priceType:"cash",price:138,vipOnly:!1,paidCorner:!1,station:"tops_bin",isNew:!1,thumb:"assets/thumbs/garments/06.webp",styleGroup:"\u6781\u7B80\u9ED1\u767D\u7070",sourceStyles:["\u6781\u7B80","\u7070\u8C03","\u6175\u61D2","\u65E5\u5E38","\u4F11\u95F2","\u51B7\u8C03"],releaseWave:"S1_LAUNCH",thumbBounds:[12,16,232,224]},{id:"g07",file:"assets/garments/07.png",name:"\u66DC\u9ED1\u539A\u5E95\u5207\u5C14\u897F\u957F\u9774",category:"shoes",subCategory:"\u957F\u9774",badge:"",rarity:"rare",color:"black",styles:["\u6781\u7B80","\u9ED1\u767D","\u76AE\u9769","\u4E2D\u6027","\u51AC\u65E5","\u673A\u8F66","\u51B7\u8C03","\u673A\u80FD","\u8857\u5934","\u72EC\u7ACB","\u6469\u767B"],priceType:"cash",price:242,vipOnly:!1,paidCorner:!1,station:"shoes_box",isNew:!1,thumb:"assets/thumbs/garments/07.webp",styleGroup:"\u6781\u7B80\u9ED1\u767D\u7070",sourceStyles:["\u6781\u7B80","\u9ED1\u767D","\u76AE\u9769","\u4E2D\u6027","\u51AC\u65E5","\u673A\u8F66"],releaseWave:"S1_LAUNCH",thumbBounds:[56,12,144,232]},{id:"g08",file:"assets/garments/08.png",name:"\u7389\u5170\u6D41\u82CF\u7EC7\u9526\u978B",category:"shoes",subCategory:"\u7EE3\u82B1\u978B",badge:"",rarity:"rare",color:"blue",styles:["\u56FD\u98CE","\u53E4\u5178","\u523A\u7EE3","\u65B0\u4E2D\u5F0F","\u6C11\u56FD","\u4F18\u96C5","\u6CE2\u897F\u7C73\u4E9A","\u534E\u4E3D","\u793C\u670D"],priceType:"cash",price:259,vipOnly:!1,paidCorner:!1,station:"shoes_box",isNew:!1,thumb:"assets/thumbs/garments/08.webp",styleGroup:"\u65B0\u4E2D\u5F0F\u56FD\u98CE",sourceStyles:["\u56FD\u98CE","\u53E4\u5178","\u523A\u7EE3","\u65B0\u4E2D\u5F0F","\u6C11\u56FD","\u4F18\u96C5"],releaseWave:"S1_LAUNCH",thumbBounds:[12,24,232,208]},{id:"g09",file:"assets/garments/09.png",name:"\u84DD\u767D\u590D\u53E4\u8001\u7239\u978B",category:"shoes",subCategory:"\u8FD0\u52A8\u978B",badge:"",rarity:"common",color:"blue",styles:["\u8FD0\u52A8","\u4F11\u95F2","\u7F8E\u5F0F","\u8857\u5934","\u65E5\u5E38","\u9AD8\u8857","\u590D\u53E4"],priceType:"cash",price:158,vipOnly:!1,paidCorner:!1,station:"shoes_box",isNew:!1,thumb:"assets/thumbs/garments/09.webp",styleGroup:"\u7F8E\u5F0F\u8857\u5934\u8FD0\u52A8",sourceStyles:["\u8FD0\u52A8","\u4F11\u95F2","\u7F8E\u5F0F","\u8857\u5934","\u65E5\u5E38","\u9AD8\u8857"],releaseWave:"S1_LAUNCH",thumbBounds:[12,35,232,186]},{id:"g10",file:"assets/garments/10.png",name:"\u7C89\u4E91\u8936\u76B1\u8774\u8776\u7ED3\u814B\u4E0B\u5305",category:"bags",subCategory:"\u814B\u4E0B\u5305",badge:"",rarity:"common",color:"pink",styles:["\u751C\u7F8E","\u73CD\u73E0","\u8774\u8776\u7ED3","\u6E29\u67D4","\u771F\u4E1D","\u6D6A\u6F2B","\u6CD5\u5F0F","\u590D\u53E4","\u7C89\u8272","\u8774\u8776","\u4ED9\u6C14","\u68A6\u5E7B","\u4F18\u96C5"],priceType:"cash",price:186,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/10.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u751C\u7F8E","\u73CD\u73E0","\u8774\u8776\u7ED3","\u6E29\u67D4","\u771F\u4E1D","\u6D6A\u6F2B"],releaseWave:"S1_LAUNCH",thumbBounds:[16,12,224,232]},{id:"g11",file:"assets/garments/11.png",name:"\u5976\u7EA2\u8774\u8776\u7ED3\u6CE2\u70B9\u957F\u67C4\u5305",category:"bags",subCategory:"\u957F\u67C4\u5305",badge:"\u590D\u53E4",rarity:"common",color:"white",styles:["\u590D\u53E4","\u6CD5\u5F0F","\u7EA6\u4F1A","\u8774\u8776\u7ED3","\u8393\u7EA2","\u5C11\u5973","\u6D6A\u6F2B","\u8774\u8776","\u751C\u7F8E","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:198,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/11.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u590D\u53E4","\u6CD5\u5F0F","\u7EA6\u4F1A","\u8774\u8776\u7ED3","\u8393\u7EA2","\u5C11\u5973"],releaseWave:"S1_LAUNCH",thumbBounds:[22,12,212,232]},{id:"g12",file:"assets/garments/12.png",name:"\u7C89\u68CB\u683C\u5154\u8033\u8774\u8776\u7ED3\u53D1\u7B8D",category:"extras",subCategory:"\u53D1\u7B8D",badge:"",rarity:"common",color:"pink",styles:["\u683C\u7EB9","\u7AE5\u8BDD","\u6D1B\u4E3D\u5854","\u8774\u8776\u7ED3","\u5C11\u5973","\u751C\u7F8E","\u7530\u56ED","\u81EA\u7136","\u7C89\u8272","\u8774\u8776","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:92,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/12.webp",styleGroup:"\u7530\u56ED\u788E\u82B1\u5C11\u5973",sourceStyles:["\u683C\u7EB9","\u7AE5\u8BDD","\u6D1B\u4E3D\u5854","\u8774\u8776\u7ED3","\u5C11\u5973","\u751C\u7F8E"],releaseWave:"S1_LAUNCH",thumbBounds:[24,12,208,232]},{id:"g13",file:"assets/garments/13.png",name:"\u5343\u79A7\u7C89\u6846\u8774\u8776\u7ED3\u773C\u955C",category:"extras",subCategory:"\u773C\u955C",badge:"",rarity:"common",color:"pink",styles:["\u5343\u79A7","\u751C\u9177","\u8774\u8776\u7ED3","\u8857\u5934","\u5973\u56E2","\u6469\u767B","\u8FA3\u59B9","\u7C89\u8272","\u8774\u8776","\u751C\u7F8E","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:106,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/13.webp",styleGroup:"\u5343\u79A7\u8FA3\u59B9 Y2K",sourceStyles:["\u5343\u79A7","\u751C\u9177","\u8774\u8776\u7ED3","\u8857\u5934","\u5973\u56E2","\u6469\u767B"],releaseWave:"S1_LAUNCH",thumbBounds:[12,83,232,90]},{id:"g14",file:"assets/garments/14.png",name:"\u7C89\u7F0E\u8774\u8776\u7ED3\u94F6\u8033\u9489",category:"jewelry",subCategory:"\u8033\u9489",badge:"",rarity:"common",color:"pink",styles:["\u8774\u8776\u7ED3","\u751C\u7F8E","\u7EA6\u4F1A","\u91D1\u5C5E","\u5C11\u5973","\u82AD\u857E","\u7530\u56ED","\u81EA\u7136","\u7C89\u8272","\u8774\u8776","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:129,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/14.webp",styleGroup:"\u7530\u56ED\u788E\u82B1\u5C11\u5973",sourceStyles:["\u8774\u8776\u7ED3","\u751C\u7F8E","\u7EA6\u4F1A","\u91D1\u5C5E","\u5C11\u5973","\u82AD\u857E"],releaseWave:"S1_LAUNCH",thumbBounds:[12,57,232,142]},{id:"g15",file:"assets/garments/15.png",name:"\u5976\u767D\u5C0F\u732B\u8774\u8776\u7ED3\u53D1\u5939",category:"extras",subCategory:"\u53D1\u5939",badge:"",rarity:"common",color:"white",styles:["\u8774\u8776\u7ED3","\u751C\u7F8E","\u5C11\u5973","\u5976\u6CB9","\u6BDB\u7ED2","\u65E5\u5E38","\u6E29\u67D4","\u8774\u8776","\u51AC\u65E5","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:75,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/15.webp",styleGroup:"\u97E9\u7CFB\u6E29\u67D4\u5976\u6CB9\u8272",sourceStyles:["\u8774\u8776\u7ED3","\u751C\u7F8E","\u5C11\u5973","\u5976\u6CB9","\u6BDB\u7ED2","\u65E5\u5E38"],releaseWave:"S1_LAUNCH",thumbBounds:[12,20,232,216]},{id:"g16",file:"assets/garments/16.png",name:"\u5929\u4F7F\u7FBD\u7FFC\u7C89\u5FC3\u6302\u9970",category:"extras",subCategory:"\u6302\u9970",badge:"",rarity:"common",color:"pink",styles:["\u5929\u4F7F","\u7AE5\u8BDD","\u4ED9\u6C14","\u68A6\u5E7B","\u73CD\u73E0","\u534E\u4E3D","\u68EE\u7CFB","\u81EA\u7136","\u7C89\u8272"],priceType:"cash",price:139,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/16.webp",styleGroup:"\u65E5\u7CFB\u68EE\u7CFB\u81EA\u7136",sourceStyles:["\u5929\u4F7F","\u7AE5\u8BDD","\u4ED9\u6C14","\u68A6\u5E7B","\u73CD\u73E0","\u534E\u4E3D"],releaseWave:"S1_LAUNCH",thumbBounds:[22,12,212,232]},{id:"g17",file:"assets/garments/17.png",name:"\u73CD\u73E0\u8774\u8776\u7ED3\u5782\u5760\u6302\u94FE",category:"extras",subCategory:"\u6302\u94FE",badge:"",rarity:"common",color:"white",styles:["\u73CD\u73E0","\u5A5A\u793C","\u8774\u8776\u7ED3","\u53E0\u6234","\u82AD\u857E","\u751C\u7F8E","\u68EE\u7CFB","\u81EA\u7136","\u8774\u8776","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:118,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/17.webp",styleGroup:"\u65E5\u7CFB\u68EE\u7CFB\u81EA\u7136",sourceStyles:["\u73CD\u73E0","\u5A5A\u793C","\u8774\u8776\u7ED3","\u53E0\u6234","\u82AD\u857E","\u751C\u7F8E"],releaseWave:"S1_LAUNCH",thumbBounds:[12,38,232,179]},{id:"g18",file:"assets/garments/18.png",name:"\u751C\u5FC3\u8349\u8393\u7231\u5FC3\u94F6\u624B\u94FE",category:"jewelry",subCategory:"\u624B\u94FE",badge:"",rarity:"common",color:"red",styles:["\u751C\u7F8E","\u5C11\u5973","\u8393\u7EA2","\u4EAE\u8272","\u7EA6\u4F1A","\u91D1\u5C5E","\u7530\u56ED","\u81EA\u7136","\u7AE5\u8BDD"],priceType:"cash",price:162,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/18.webp",styleGroup:"\u7530\u56ED\u788E\u82B1\u5C11\u5973",sourceStyles:["\u751C\u7F8E","\u5C11\u5973","\u8393\u7EA2","\u4EAE\u8272","\u7EA6\u4F1A","\u91D1\u5C5E"],releaseWave:"S1_LAUNCH",thumbBounds:[26,12,204,232]},{id:"g19",file:"assets/garments/19.png",name:"\u7C89\u7F0E\u5FC3\u5F62\u9886\u82AD\u857E\u84EC\u88D9",category:"dresses",subCategory:"\u793C\u670D",badge:"\u9AD8\u5B9A",rarity:"couture",color:"pink",styles:["\u82AD\u857E","\u8774\u8776\u7ED3","\u6D6A\u6F2B","\u6CD5\u5F0F","\u793C\u670D","\u7AE5\u8BDD","\u590D\u53E4","\u7C89\u8272","\u8774\u8776","\u751C\u7F8E","\u4ED9\u6C14","\u68A6\u5E7B","\u534E\u4E3D"],priceType:"diamond",price:260,vipOnly:!1,paidCorner:!0,station:"paid_corner",isNew:!1,thumb:"assets/thumbs/garments/19.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u82AD\u857E","\u8774\u8776\u7ED3","\u6D6A\u6F2B","\u6CD5\u5F0F","\u793C\u670D","\u7AE5\u8BDD"],releaseWave:"S1_LAUNCH",thumbBounds:[14,12,228,232]},{id:"g20",file:"assets/garments/20.png",name:"\u6C34\u6D17\u84DD\u8377\u53F6\u8FB9\u6302\u8116\u77ED\u88D9",category:"dresses",subCategory:"\u6302\u8116\u88D9",badge:"\u9AD8\u5B9A",rarity:"couture",color:"blue",styles:["\u6CD5\u5F0F","\u6D6A\u6F2B","\u7EA6\u4F1A","\u5C11\u5973","\u590F\u65E5","\u4ED9\u6C14","\u590D\u53E4","\u6C34\u6D17"],priceType:"diamond",price:196,vipOnly:!1,paidCorner:!0,station:"paid_corner",isNew:!1,thumb:"assets/thumbs/garments/20.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u6CD5\u5F0F","\u6D6A\u6F2B","\u7EA6\u4F1A","\u5C11\u5973","\u590F\u65E5","\u4ED9\u6C14"],releaseWave:"S1_LAUNCH",thumbBounds:[36,12,184,232]},{id:"g21",file:"assets/garments/21.png",name:"\u9ED1\u767D\u6CE2\u70B9\u857E\u4E1D\u675F\u8170\u88D9",category:"dresses",subCategory:"\u675F\u8170\u88D9",badge:"\u9AD8\u5B9A",rarity:"couture",color:"black",styles:["\u5343\u79A7","\u8FA3\u59B9","\u675F\u8170","\u6D1B\u4E3D\u5854","\u534E\u4E3D","\u751C\u9177","\u5973\u56E2","\u9ED1\u767D","\u6D6A\u6F2B"],priceType:"diamond",price:188,vipOnly:!1,paidCorner:!0,station:"paid_corner",isNew:!1,thumb:"assets/thumbs/garments/21.webp",styleGroup:"\u5343\u79A7\u8FA3\u59B9 Y2K",sourceStyles:["\u5343\u79A7","\u8FA3\u59B9","\u675F\u8170","\u6D1B\u4E3D\u5854","\u534E\u4E3D","\u751C\u9177"],releaseWave:"S1_LAUNCH",thumbBounds:[12,13,232,230]},{id:"g22",file:"assets/garments/22.png",name:"\u9ED1\u7C89\u4EA4\u53C9\u7ED1\u5E26\u9A6C\u4E01\u957F\u9774",category:"shoes",subCategory:"\u957F\u9774",badge:"\u9AD8\u5B9A",rarity:"couture",color:"black",styles:["\u54E5\u7279","\u670B\u514B","\u6697\u9ED1","\u76AE\u9769","\u6447\u6EDA","\u751C\u9177","\u795E\u79D8","\u6027\u611F","\u72EC\u7ACB","\u6469\u767B"],priceType:"diamond",price:145,vipOnly:!1,paidCorner:!0,station:"paid_corner",isNew:!1,thumb:"assets/thumbs/garments/22.webp",styleGroup:"\u6697\u9ED1\u54E5\u7279\u98CE",sourceStyles:["\u54E5\u7279","\u670B\u514B","\u6697\u9ED1","\u76AE\u9769","\u6447\u6EDA","\u751C\u9177"],releaseWave:"S1_LAUNCH",thumbBounds:[51,12,154,232]},{id:"g23",file:"assets/garments/23.png",name:"\u7EA2\u5B9D\u77F3\u73CD\u73E0\u7231\u5FC3\u624B\u63D0\u5305",category:"bags",subCategory:"\u624B\u63D0\u5305",badge:"\u9AD8\u5B9A",rarity:"couture",color:"red",styles:["\u73CD\u73E0","\u534E\u4E3D","\u8393\u7EA2","\u5973\u661F","\u793C\u670D","\u590D\u53E4","\u6CD5\u5F0F","\u6D6A\u6F2B","\u751C\u7F8E","\u7AE5\u8BDD"],priceType:"diamond",price:150,vipOnly:!1,paidCorner:!0,station:"paid_corner",isNew:!1,thumb:"assets/thumbs/garments/23.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u73CD\u73E0","\u534E\u4E3D","\u8393\u7EA2","\u5973\u661F","\u793C\u670D","\u590D\u53E4"],releaseWave:"S1_LAUNCH",thumbBounds:[38,12,180,232]},{id:"g24",file:"assets/garments/24.png",name:"\u5496\u767D\u857E\u4E1D\u675F\u8170\u82B1\u82DE\u88D9",category:"dresses",subCategory:"\u82B1\u82DE\u88D9",badge:"",rarity:"rare",color:"brown",styles:["\u6CD5\u5F0F","\u590D\u53E4","\u6D6A\u6F2B","\u675F\u8170","\u8336\u4F1A","\u6D1B\u4E3D\u5854","\u68D5\u8C03","\u5927\u5730\u8272"],priceType:"cash",price:360,vipOnly:!1,paidCorner:!1,station:"dresses_rack",isNew:!1,thumb:"assets/thumbs/garments/24.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u6CD5\u5F0F","\u590D\u53E4","\u6D6A\u6F2B","\u675F\u8170","\u8336\u4F1A","\u6D1B\u4E3D\u5854"],releaseWave:"S1_LAUNCH",thumbBounds:[20,12,216,232]},{id:"g25",file:"assets/garments/25.png",name:"\u5976\u767D\u7F0E\u7ED3\u62B9\u80F8\u86CB\u7CD5\u88D9",category:"dresses",subCategory:"\u62B9\u80F8\u88D9",badge:"",rarity:"rare",color:"white",styles:["\u5A5A\u793C","\u5976\u6CB9","\u8774\u8776\u7ED3","\u4ED9\u6C14","\u793C\u670D","\u73CD\u73E0","\u6E29\u67D4","\u8774\u8776","\u751C\u7F8E","\u7AE5\u8BDD","\u68A6\u5E7B","\u534E\u4E3D","\u6027\u611F"],priceType:"cash",price:328,vipOnly:!1,paidCorner:!1,station:"dresses_rack",isNew:!1,thumb:"assets/thumbs/garments/25.webp",styleGroup:"\u97E9\u7CFB\u6E29\u67D4\u5976\u6CB9\u8272",sourceStyles:["\u5A5A\u793C","\u5976\u6CB9","\u8774\u8776\u7ED3","\u4ED9\u6C14","\u793C\u670D","\u73CD\u73E0"],releaseWave:"S1_LAUNCH",thumbBounds:[12,13,232,230]},{id:"g26",file:"assets/garments/26.png",name:"\u975B\u84DD\u6C34\u6D17\u77ED\u725B\u4ED4\u5939\u514B",category:"outerwear",subCategory:"\u5939\u514B",badge:"VIP",rarity:"epic",color:"blue",styles:["\u725B\u4ED4","\u4E39\u5B81","\u6C34\u6D17","\u8857\u5934","\u590D\u53E4","\u673A\u8F66","\u673A\u80FD","\u65E5\u5E38"],priceType:"cash",price:352,vipOnly:!0,paidCorner:!1,station:"vip_lounge",isNew:!1,thumb:"assets/thumbs/garments/26.webp",styleGroup:"\u725B\u4ED4\u98CE\u7A7F\u642D",sourceStyles:["\u725B\u4ED4","\u4E39\u5B81","\u6C34\u6D17","\u8857\u5934","\u590D\u53E4","\u673A\u8F66"],releaseWave:"S1_LAUNCH",thumbBounds:[16,12,224,232]},{id:"g27",file:"assets/garments/27.png",name:"\u7C89\u7F0E\u8774\u8776\u7ED3\u82AD\u857E\u8DDF\u978B",category:"shoes",subCategory:"\u82AD\u857E\u978B",badge:"",rarity:"rare",color:"pink",styles:["\u82AD\u857E","\u6CD5\u5F0F","\u6D6A\u6F2B","\u7EA6\u4F1A","\u73CD\u73E0","\u5A5A\u793C","\u590D\u53E4","\u7C89\u8272","\u8774\u8776\u7ED3","\u8774\u8776","\u751C\u7F8E","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:245,vipOnly:!1,paidCorner:!1,station:"shoes_box",isNew:!1,thumb:"assets/thumbs/garments/27.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u82AD\u857E","\u6CD5\u5F0F","\u6D6A\u6F2B","\u7EA6\u4F1A","\u73CD\u73E0","\u5A5A\u793C"],releaseWave:"S1_LAUNCH",thumbBounds:[12,28,232,201]},{id:"g28",file:"assets/garments/28.png",name:"\u7C89\u718A\u73CD\u73E0\u5F00\u53E3\u6212",category:"jewelry",subCategory:"\u6212\u6307",badge:"VIP",rarity:"epic",color:"pink",styles:["\u73CD\u73E0","\u751C\u7F8E","\u7AE5\u8BDD","\u8774\u8776\u7ED3","\u5C11\u5973","\u7EA6\u4F1A","\u7530\u56ED","\u81EA\u7136","\u7C89\u8272","\u8774\u8776","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:342,vipOnly:!0,paidCorner:!1,station:"vip_lounge",isNew:!1,thumb:"assets/thumbs/garments/28.webp",styleGroup:"\u7530\u56ED\u788E\u82B1\u5C11\u5973",sourceStyles:["\u73CD\u73E0","\u751C\u7F8E","\u7AE5\u8BDD","\u8774\u8776\u7ED3","\u5C11\u5973","\u7EA6\u4F1A"],releaseWave:"S1_LAUNCH",thumbBounds:[14,12,228,232]}];var vt=["tops_bin","dresses_rack","bottoms_bin","shoes_box","jewelry_case","vip_lounge","paid_corner"],Ri=i=>"g"+String(i).padStart(2,"0"),pd=[["\u521A\u521A\u5206\u624B",11,1,4],["\u590D\u4EC7\u5973\u914D",22,20,13],["\u5343\u79A7\u8FA3\u59B9Y2K",16,3,5],["\u6D1B\u4E3D\u5854\u751C\u7F8E",10,19,8],["\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",15,24,18],["\u672A\u6765\u4E4B\u7EA6",16,2,11],["\u8FD0\u52A8\u5C11\u5973",9,6,4],["\u751C\u5FC3\u5C11\u5973",10,5,15],["\u795E\u79D8\u7CBE\u7075",17,25,28],["\u5929\u9E45\u4E4B\u821E",8,21,18],["\u51AC\u65E5\u6D6A\u6F2B",12,1,10],["\u68A6\u4E2D\u7684\u5A5A\u793C",28,24,27]].map(([i,...e],t)=>({id:"base"+t,name:i,group:"story",keywords:[i],tags:[i],hint:"\u7528\u559C\u6B22\u7684\u5355\u54C1\u8BE0\u91CA\u300C"+i+"\u300D\u3002",previewIds:e.map(Ri)})),gc=["tops","skirts","pants","dresses","outerwear","shoes","bags","jewelry","extras","beauty"],Rn=i=>typeof i=="string"&&!!i.trim(),ji=i=>Array.isArray(i)&&i.every(Rn),Cm=i=>Array.isArray(i)&&i.length>0&&i.every(e=>Rn(e==null?void 0:e.id))&&new Set(i.map(e=>e.id)).size===i.length;function md(i){let e=new Set(i.map(t=>t.id));return Is.every(t=>e.has(t.id))&&vt.every(t=>i.filter(n=>n.station===t).length>=6)}function Im(i){return i.every(e=>Rn(e.file)&&Rn(e.name)&&gc.includes(e.category)&&ji(e.styles)&&e.styles.length&&Rn(e.color)&&Rn(e.rarity)&&vt.includes(e.station)&&Number.isSafeInteger(e.price)&&e.price>0&&e.priceType===(e.station==="paid_corner"?"diamond":"cash")&&e.vipOnly===(e.station==="vip_lounge")&&e.paidCorner===(e.station==="paid_corner")&&Rn(e.thumb)&&["S1_LAUNCH","S2_SEASON","S3_SEASON","S4_SEASON"].includes(e.releaseWave))&&md(i)}function gd(i,e){if(!e)return!1;let t=e.tags??e.keywords??[];if(t.length===1)return i.styles.includes(t[0]);let n=Number(t.includes(i.color));for(let s of i.styles)if(t.includes(s)&&++n>=2)return!0;return!1}function yc(i,e){if(!["all","s1_launch"].includes(e))throw new RangeError("\u672A\u77E5\u8D27\u6C60 "+e);let t=i.allGarments??i.garments;if(e==="all"||t===Is)return t;let n=t.filter(s=>s.releaseWave==="S1_LAUNCH");if(!md(n))throw new RangeError("\u9996\u53D1\u6C60\u7F3A\u5C11\u57FA\u7840\u6B3E\u6216\u8D27\u67DC\u5E93\u5B58\u4E0D\u8DB3");return n}async function yd(i=globalThis.fetch,e=null,t={}){let n=typeof t=="string"?t:t.poolMode??(e==null?void 0:e.poolMode)??"all";async function s(p,x,m){try{let g=e==null?void 0:e[p];if(!e||!e.garments&&!e.themes&&!e.lookbooks){let _=await i("./data/"+p+".json",{cache:"no-store",signal:AbortSignal.timeout(1e4)});if(!_.ok)return m;g=await _.json()}if(Cm(g)&&x(g))return g}catch{}return m}let[r,a,l]=await Promise.all([s("garments",Im,Is),s("themes",p=>p.length>=3&&p.every(x=>Rn(x.name)&&ji(x.tags)&&ji(x.keywords)&&ji(x.previewIds)&&x.previewIds.length===3&&(!x.lookbookIds||ji(x.lookbookIds))),pd),s("lookbooks",p=>p.every(x=>Rn(x.name)&&Number.isInteger(x.refIndex)&&Rn(x.file)&&Rn(x.thumb)&&ji(x.styles)&&Rn(x.color)&&ji(x.splitItemIds)),[])]),o=yc({allGarments:r},n),c=new Map(o.map(p=>[p.id,p])),u=l.filter(p=>!c.has(p.id)),h=new Map(u.map(p=>[p.id,p])),d=a.map((p,x)=>({...p,previewIds:p.previewIds.map((m,g)=>c.has(m)?m:pd[x%12].previewIds[g]),lookbookIds:(p.lookbookIds??[]).filter(m=>h.has(m)).slice(0,3)})),f=new Map(r.map(p=>[p.id,p]));return{garments:o,allGarments:r,allItems:f,themes:d,items:c,lookbooks:u,lookbookMap:h,poolMode:n}}function xc(i){let e=i.store.stock.poolMode==="s1_launch";if(i.catalog.allGarments.length<480)return"";let t=(n,s)=>`<button class="btn ${n===e?"pink":""}" aria-pressed="${n===e}"
      ${n===e?"disabled":'data-do="switchPool"'}>${n===e?"\u2713 ":""}${s}</button>`;return`<div class="poolControl">${Oe("gear",38)} \u8D27\u6E90\u6C60\u6A21\u5F0F
    ${t(!1,"\u5168\u91CF\u5907\u7528\u6C60\uFF082,484 \u4EF6\uFF09")}${t(!0,"\u9996\u53D1\u7CBE\u9009\u6C60\uFF08480 \u4EF6 \xB7 S1 \u9884\u89C8\uFF09")}</div>`}function _c(i){let{player:e,catalog:{items:t},station:n,phase:s,store:r,ballot:a}=i,l=vt.indexOf(n),o=fe("vip",Oe("crown",46)+"<i>VIP</i>","gold vip"+(e.vip?" on":""),"\u5168\u5E97\u4E5D\u6298\u4E0E\u7559\u8D27\u7279\u6743");if(n)return`<header class="shop">
   <div class="btn topstrip">
    <div>${Oe(za[l],50)}${bn[l]}</div>
    <div class="remain">\u8FD8\u5269 <b>${r.stock.shelves[n].length}</b> \u4EF6</div>
    ${fe("vip",Oe("crown",44)+(e.vip?"\u5DF2\u4EAB":"")+"\u6240\u6709\u5546\u54C1\u6298\u6263<b>10%</b>","gold discount","VIP \u7279\u6743")}
    ${fe("restock",Oe("clock",43)+'<span>\u65B0\u8D27\u5230\u8D27<b data-stock></b></span><em class="btn green">'+Oe("fast",38)+"</em>","restock","\u5FEB\u8FDB\u4E0A\u65B0")}
   </div>
   <div class="wallet">${n==="paid_corner"?qi(e,"diamond"):""}${qi(e)}${Ua("exit")}</div>
  </header>
  <div class="paging">${fe("prev",Oe("arrow",56),"back","\u4E0A\u4E00\u67DC")}
   <div class="btn dots">${vt.map((f,p)=>`<button class="${p===l?"current":""}" title="${bn[p]}" data-do="open:${f}"></button>`).join("")}</div>
   ${fe("next",Oe("arrow",56),"","\u4E0B\u4E00\u67DC")}</div>`;let c=s==="lobby",u=c?e.joined:a.participating||e.joined,h=(f,p,x,m=!1)=>fe(f,Oe(x,44)+p+(m?"<u>1</u>":""),"entry"+(f==="album"?" pink":"")),d=r.stock.shelves.paid_corner;return`<header class="lobby">
  ${fe("round",Oe("clock",46)+(c?"\u4E0B\u4E00\u8F6E\u5C06\u5728 <b data-round></b> \u540E\u5F00\u59CB":"\u6295\u7968\u9009\u62E9\u4E3B\u9898\uFF01 <b data-round></b>"),"timer","\u67E5\u770B\u672C\u8F6E\u4E3B\u9898\u4E0E\u7A7F\u642D\u677F")}
  ${fe("join",u?c||!a.participating?"\u2713 \u5DF2\u62A5\u540D\u4E0B\u8F6E":"\u2713 \u5DF2\u62A5\u540D\u672C\u8F6E":"\u52A0\u5165\u4E0B\u8F6E",u?"green":"pink",u?"\u5750\u51FA\u573A":"\u52A0\u5165\u4E0B\u8F6E")}
  ${fe("restock",Oe("sparkle",39)+"\u4E0A\u65B0 <b data-stock></b>","green")}
  ${o}${qi(e)}${qi(e,"diamond")}${fe("settings",Oe("gear",42),"settings","\u8BBE\u7F6E")}
 </header>
 <aside class="menu">${h("album","\u753B\u518C","album")}${h("gift","\u5956\u52B1","gift",e.lastDay!==Ji())}${h("discover","\u53D1\u73B0","discover")}${h("more","\u66F4\u591A","more")}${h("board","\u7EC3\u4E60","board")}</aside>
 <aside class="suggest">${d.length?fe("open:paid_corner","\u672C\u671F\u9AD8\u5B9A\u63A8\u8350"+Ts(t,d.slice(0,3))+'<em class="btn green">\u9884\u89C8 '+xt(i.commerce.price(t.get(d[0])),"diamond",35)+"</em>","recommend"):""}
 ${h("shop","\u5546\u5E97","cart")}</aside>
 ${fe("rank",Oe("cup",48)+"\u6392\u884C\u699C","ranking")}`}var Cn=i=>xt(i,"diamond",36),Pm=["\u8D35\u5BBE VIP","\u901A\u884C\u8BC1","\u73B0\u91D1","\u80CC\u666F","\u793C\u7269","\u661F\u94BB\u9AD8\u5B9A"],Lm=["\u6BCF\u65E5","\u793C\u7269","\u4EFB\u52A1"],Nm=["crown","board","cash","wheel","gift","gem"],Dm=["clock","gift","board"];function xd(i,e,t,n,s,r,a=""){return Dt(i,`<nav>${e.map((l,o)=>fe(s+":"+o,Oe(t[o],46)+l,n===o?"pink":"")).join("")}</nav><section class="page">${r}</section>${a}`,"club")}var _d=(i,e)=>`<div class="ribbonTitle">${i}<div>${qi(e,"diamond")}</div></div>`;function vd(i){let{state:e,ui:t,draw:n,open:s,modal:r,pay:a,editor:l,audio:o}=i,{player:c,commerce:u,session:h,catalog:{allItems:d,allGarments:f,lookbooks:p,lookbookMap:x}}=e,m=()=>c.vip?20:10,g=d.get("g27"),_=(P=0)=>{t.tab=+P,r("shop")},S=(P=0)=>{t.reward=+P,r("gift")};function T(){let P=d.get(e.store.stock.shelves.vip_lounge[0]);return`<div class="vipPage">
   <div class="showcase"><div>${Oe("crown",56)} VIP \u9650\u5B9A</div>${P?Et(P)+"<small>"+ot(P.name)+"</small>":"<small>\u672C\u671F\u5DF2\u552E\u7F44</small>"}</div>
   <div class="features"><h2>${Oe("crown",60)} \u8D35\u5BBE\u4E13\u4EAB\u7279\u6743</h2>
   ${["\u8FDB\u5165\u5317\u4FA7 VIP \u4E13\u5C5E\u5C55\u5385","\u5168\u5E97\u5546\u54C1\u4EAB\u53D7 10% \u6298\u6263","\u70B9\u51FB\u7559\u8D27\u4FDD\u7559\u81F3\u4E0B\u6B21\u4E0A\u65B0","\u6BCF\u65E5\u9886\u53D6 750 \u73B0\u91D1","\u7ED3\u7B97\u73B0\u91D1\u989D\u5916 +25%","VIP \u4E13\u5C5E\u94ED\u724C\u4E0E 10 \u4E2A\u989D\u5916\u753B\u518C\u69FD\u4F4D"].map((ue,V)=>`<div>${Oe(["shop","cash","lock","gift","cup","album"][V],43)} ${ue}</div>`).join("")}
   ${c.vip?fe("open:vip_lounge","\u8FDB\u5165 VIP \u5C55\u5385","green"):fe("activate",Cn(pn.vip)+" \u5F00\u901A VIP","green")}</div></div>`}function A(P){if(!P)return T();if(P===5){let V=e.store.stock.shelves.paid_corner;return _d("\u9AD8\u5B9A\u661F\u94BB\u6A71\u7A97",c)+'<div class="coutureGrid">'+V.map(ae=>{let D=d.get(ae);return fe("find:"+ae,Et(D)+"<strong>"+ot(D.name)+"</strong>"+Cn(u.price(D)))}).join("")+(V.length?"":"<p>\u672C\u671F\u5DF2\u552E\u7F44</p>")+"</div>"}let ue=_d(["","\u6C38\u4E45\u901A\u884C\u8BC1","\u73B0\u91D1\u5151\u6362","\u9AD8\u5B9A\u753B\u677F\u80CC\u666F","\u4EBA\u6C14\u793C\u7269"][P],c);return P===1?ue+`<div class="passes">${Object.entries(Ha).map(([V,[ae,D,q,oe]])=>`<div>${Oe(oe,54)}<div>${ae}<small>${q}</small></div>${fe("pass:"+V,c.passes[V]?"\u2713 \u5DF2\u5F00\u901A":Cn(D),c.passes[V]?"":"green")}</div>`).join("")}</div>`:P===2?ue+`<div class="cashLine">\u73B0\u91D1\u4F59\u989D\u3000${xt(c.cash)}</div><div class="packs">${Cs.map(([V,ae,D],q)=>fe("exchange:"+q,`<em class="btn ${q?"pink":"gold"}">${D}</em>${qa(q)}<b>${qt(V)}</b><span class="btn green">${Cn(ae)}</span>`,"pack")).join("")}</div>`:P===3?ue+`<div class="bgGrid">${Rs.slice(4).map((V,ae)=>fe("paper:"+(ae+4),Xa(ae+4)+V+(c.vip||c.passes["bg"+(ae+4)]?" \u2713":Cn(Ki[ae+4])))).join("")}</div>`:ue+`<div class="presents">${oc.map(([V,ae,D,q],oe)=>fe("send:"+oe,`<b>${ae}</b>${V}<small>\u4EBA\u6C14 +${qt(q)}</small><span class="btn green">${oe>1?Cn(D):oe===0?"\u6BCF\u65E5\u514D\u8D39":xt(D)}</span>`)).join("")}</div><p>\u9001\u7ED9\u672C\u573A\u9020\u578B\u5E08\uFF0C\u4E3A\u81EA\u5DF1\u7D2F\u79EF\u4EBA\u6C14\u3002\u661F\u94BB\u793C\u7269\u9644\u5E26\u5168\u5C4F\u64AD\u62A5\u3002</p>`}function b(P){let ue=Ji(),V=dc(c,ue),ae=c.lastDay===ue;return P?`<div class="ribbonTitle">${P===1?"\u5728\u7EBF\u793C\u7269":"\u672C\u5C40\u4EFB\u52A1"}</div><div class="missions">${(P===1?uc:cc).map((q,oe)=>{let[Se,We,Re,qe]=q,Ge=(P===1?"time":"task")+oe,O=P===1?h.seconds:h[We],he=P===1?Se*60:Re;return`<div>${Oe(P===1?"gift":"board",61)}<div>${P===1?"\u5728\u7EBF "+Se+" \u5206\u949F":Se}<small ${P===1?'data-online="'+he+'"':""}>${P===1?ai(Math.floor(O))+" / "+ai(he):Math.min(O,he)+" / "+he}</small></div>+${xt(P===1?We:qe)}${fe("claim:"+Ge,h.taken[Ge]?"\u5DF2\u9886\u53D6":O>=he?"\u9886\u53D6":"\u8FDB\u884C\u4E2D",O>=he&&!h.taken[Ge]?"green":"")}</div>`}).join("")}</div>`:`<div class="ribbonTitle">${Oe("gift",52)} \u8FDE\u7EED\u7B7E\u5230 7 \u5929</div>
  <div class="days">${lc.map((D,q)=>`<div class="${q===V?"currentDay":""}"><div>\u7B2C ${q+1} \u5929</div>
   ${q===3?Et(g):q===6?Ts(d,["g23","g19","g28"]):qa([0,1,2,0,3,4][q])}
   <small>${q===3?ot(g.name):q===6?"\u9650\u5B9A\u5957\u88C5":"\u73B0\u91D1"}</small>
   <b>+${qt(D)}</b>${q<V||q===V&&ae?"<em>\u2713</em>":""}</div>`).join("")}</div>
   ${fe("claim:daily",ae?"\u4ECA\u65E5\u5DF2\u9886\u53D6":Oe("gift",43)+" \u9886\u53D6","green claimDay")}
   <div class="extras">${fe("claim:group",Oe("heart",43)+" \u5173\u6CE8 / \u5C0F\u7EC4\u5956\u52B1 "+(c.group?"\u5DF2\u9886\u53D6":"+"+xt(250,"cash",37)),"pink")}${fe("claim:vip",Oe("crown",49)+" VIP \u6BCF\u65E5 "+(c.vipDay===ue?"\u5DF2\u9886\u53D6":"+"+xt(750,"cash",37)),"gold")}</div>`}function y(){var V;let P=(V=t.pending)==null?void 0:V.missing,ue=ae=>{let[D,q]=Zi[ae];return fe("charge:"+ae,Oe("gem",62)+`<b>${qt(D)}</b><small>${q?"\u52A0\u8D60 "+q+"%":"\u57FA\u7840\u5305"}</small>`,"green")};return Dt("\u661F\u94BB\u8865\u7ED9",`<div class="summary">${P?"\u8FD8\u5DEE "+Cn(P):"\u6211\u7684\u661F\u94BB\u3000"+Cn(c.diamond)}</div>${P?`<div class="recommendGems">${ad(P).map(ue).join("")}</div>`:""}<div class="gems">${Zi.map((ae,D)=>ue(D)).join("")}</div><small>\u79BB\u7EBF\u6A21\u62DF\u5145\u503C \xB7 \u6570\u91CF\u5DF2\u542B\u52A0\u8D60 \xB7 ${P?"\u5230\u8D26\u540E\u81EA\u52A8\u7EE7\u7EED\u672C\u6B21\u8D2D\u4E70":"\u4E0D\u6D89\u53CA\u771F\u5B9E\u4ED8\u6B3E"}</small>`,"recharge")}function w(){return Dt("\u6211\u7684\u9020\u578B\u4E66",`<div class="summary">${Oe("album",49)} ${c.album.length} / ${m()} ${fe("holds","\u6211\u7684\u7559\u8D27 \xB7 "+c.holds.size,"gold")} ${fe("board","\u81EA\u7531\u7EC3\u4E60","pink")}</div>
   <div class="books">${c.album.map(({board:P,title:ue},V)=>fe("read:"+V,Ai(P)+ot(ue))).join("")||"<p>\u5728\u7ED3\u7B97\u9875\u4FDD\u5B58\u7A7F\u642D\uFF0C\u6216\u5728\u81EA\u7531\u7EC3\u4E60\u4E2D\u6536\u85CF\u7B2C\u4E00\u5F20\u9020\u578B\u3002</p>"}</div>`)}let N={tab:"items",wave:"all",cat:"all",page:0},R={common:"\u666E\u901A",rare:"\u7A00\u6709",epic:"\u53F2\u8BD7",couture:"\u9AD8\u5B9A"},k="\u5168\u90E8 \u4E0A\u88C5 \u534A\u88D9 \u88E4\u88C5 \u8FDE\u8863\u88D9 \u5916\u5957 \u978B\u5C65 \u5305\u888B \u73E0\u5B9D \u914D\u9970 \u7F8E\u5986".split(" "),W=P=>c.owned.has(P.id);function B(P,ue=!1){let V=W(P)?"\u5DF2\u62E5\u6709":ue?"\u5F85\u6DD8\u8D27":"\u672A\u89E3\u9501",ae=bn[vt.indexOf(P.station)];return fe("find:"+P.id,Et(P)+`<div><b>${R[P.rarity]}</b> \xB7 ${V}</div><small>${ot(P.name)}</small><span>${ae}</span>`,"itemCard "+P.rarity+(P.name.length>16?" longName":"")+(W(P)?" collected":""),P.name)}function Z(P){return fe("look:"+P.id,Et(P)+"<small>"+ot(P.name)+"</small>","inspiration")}function $(){let P=x.get(t.lookId),ue=[...new Set([...P.splitItemIds,...P.nativeItemIds??[]])].map(V=>d.get(V)).filter(Boolean);return Dt(P.name,`<div class="outfit">
      <div>${Et(P,!0)}<strong>${P.styles.slice(0,3).map(ot).join(" \xB7 ")}</strong></div>
      <section><div class="partsTitle">\u5173\u8054\u5355\u54C1\u3000${ue.length} \u4EF6\u3000\xB7\u3000\u5DF2\u62E5\u6709 ${ue.filter(W).length}</div>
      <div class="parts">${ue.map(V=>B(V,!0)).join("")||"<p>\u8FD9\u5957\u7A7F\u642D\u4EC5\u4F9B\u7075\u611F\u53C2\u8003\uFF0C\u6682\u65E0\u5173\u8054\u5355\u54C1\u3002</p>"}</div></section>
    </div>${fe("discover","\u8FD4\u56DE\u53D1\u73B0","pink")}`,"lookDetail")}function ee(){let{tab:P,wave:ue,cat:V}=N,ae=P==="looks",D=f.filter(W).length,q=ae?p:f.filter(U=>(ue==="all"||ue==="s1"==(U.releaseWave==="S1_LAUNCH"))&&(V==="all"||U.category===V)),oe=ae?12:24,Se=Math.max(1,Math.ceil(q.length/oe)),We=N.page=Math.max(0,Math.min(Se-1,N.page)),Re=q.slice(We*oe,(We+1)*oe),qe=`<nav class="discoveryTabs">
      ${fe("catalogTab:items",Oe("wardrobe",37)+"\u5355\u54C1\u56FE\u9274\uFF08"+qt(f.length)+"\uFF09",ae?"":"pink")}
      ${fe("catalogTab:looks",Oe("album",37)+"\u7A7F\u642D\u7075\u611F\uFF08"+p.length+" \u5957\uFF09",ae?"pink":"")}
      <strong>\u5DF2\u62E5\u6709 ${qt(D)}\u3000\xB7\u3000\u672A\u89E3\u9501 ${qt(f.length-D)}</strong>
      <progress value="${D}" max="${f.length}"></progress></nav>`,O=`<div class="waves">${[["all","\u5168\u90E8 "+qt(f.length)],["s1","S1 \u9996\u53D1 480"],["reserve","S2~S4 \u50A8\u5907"]].slice(0,f.length<480?1:3).map(([U,de])=>fe("wave:"+U,de,ue===U?"pink":"")).join("")}
      <span>\u6536\u96C6\u5956\u52B1</span>${hc.filter(U=>U<=f.length).map(U=>fe("claim:goal"+U,U+" \u4EF6"+(c.redeemed["goal"+U]?" \u2713":""),D>=U&&!c.redeemed["goal"+U]?"green":"","\u9886\u53D6 "+U*10+" \u73B0\u91D1")).join("")}</div>
      <nav class="catList">${["all",...gc].map((U,de)=>fe("catalogCat:"+U,k[de],V===U?"pink":"")).join("")}</nav>`,he=`<footer class="pager">\u5171 ${qt(q.length)} ${ae?"\u5957":"\u4EF6"}
      ${fe("turn:0","\u9996\u9875")} ${fe("turn:"+(We-1),"\u4E0A\u4E00\u9875")}<b>${We+1} / ${Se}</b>
      ${fe("turn:"+(We+1),"\u4E0B\u4E00\u9875")} ${fe("turn:"+(Se-1),"\u672B\u9875")}</footer>`,_e=[0,1].map(U=>p[(We*2+U+(U?28:6))%p.length]).filter(Boolean),Q=ae?'<div class="inspirations">'+Re.map(Z).join("")+"</div>":O+`<div class="catalogSpread"><div class="discovery">${Re.map(U=>B(U)).join("")||"<p>\u672C\u6CE2\u6B21\u6682\u65E0\u8BE5\u7C7B\u5355\u54C1</p>"}</div>
      <aside><b>\u2726\u3000\u7075\u611F\u7CBE\u9009\u3000\u2726</b>${_e.map(Z).join("")}${fe("catalogTab:looks","\u5168\u90E8\u7A7F\u642D \u203A","gold")}</aside></div>`;return Dt("\u53D1\u73B0",qe+Q+he,"catalogView")}function X(P,ue){N[P]=ue,P!=="page"&&(N.page=0),r("discover")}function ne(P){let ue=Yi.map((V,ae)=>({name:V,i:ae,value:P?ae?[0,1890,3588,977,2286,680][ae]:c.popularity:ae?c.scores[V]||0:c.stars})).sort((V,ae)=>ae.value-V.value);return Dt("\u6392\u884C\u699C",`<div class="summary">${fe("rankTab:0","\u672C\u670D\u9B45\u529B\u661F\u699C",P?"":"pink")}${fe("rankTab:1","\u5168\u670D\u4EBA\u6C14\u699C",P?"pink":"")}</div><div class="leaders">${ue.map(({name:V,i:ae,value:D},q)=>`<div>${["\u{1F947}","\u{1F948}","\u{1F949}"][q]||q+1}\u3000${Ir[ae]}\u3000${V}${!ae&&c.vip?" \xB7 VIP":""}<b>${P?"\u2665":"\u2605"} ${qt(D)}</b></div>`).join("")}</div><small>\u79BB\u7EBF\u6A21\u62DF\u699C \xB7 ${P?"\u8D60\u9001\u793C\u7269\u63D0\u5347\u4EBA\u6C14":"\u53C2\u8D5B\u8D62\u53D6\u9B45\u529B\u661F"}</small>`)}function z(P){switch(P){case"albumFull":return Dt("\u753B\u518C\u5DF2\u6EE1","<p>\u53EF\u8FD4\u56DE\u7EE7\u7EED\u7F16\u8F91\uFF0C\u6216\u653E\u5F03\u672C\u6B21\u7EC3\u4E60\u3002</p>"+fe("continue","\u653E\u5F03\u7EC3\u4E60"));case"info":return Dt(e.lastTheme.name,`<div class="summary">${e.lastTheme.keywords.map(ot).join(" \xB7 ")}</div><p>${ot(e.lastTheme.hint)}</p>${fe("close","\u77E5\u9053\u4E86","pink")}`);case"colors":return Dt("\u9009\u62E9\u989C\u8272",'<div class="colorBox">'+l.colors()+"</div>");case"capacity":return Dt("\u753B\u677F\u5DF2\u6EE1","<p>\u89E3\u9501 30 \u683C\u5927\u7A7F\u642D\u677F\uFF0C\u53EF\u4EE5\u7EE7\u7EED\u6DFB\u52A0\u5355\u54C1\u3002</p>"+fe("pass:large",Cn(180)+" \u5F00\u901A","green"));case"trial":return Dt("\u4FDD\u7559\u8BD5\u7528\u67D3\u8272\uFF1F","<p>\u89E3\u9501\u67D3\u8272\u5957\u88C5\u5373\u53EF\u6C38\u4E45\u4FDD\u7559\uFF0C\u4E5F\u53EF\u4EE5\u8FD8\u539F\u539F\u8272\u540E\u7EE7\u7EED\u3002</p>"+fe("strip","\u6E05\u9664\u8BD5\u67D3\u5E76\u7EE7\u7EED")+fe("pass:dye",Cn(149)+" \u89E3\u9501\u5E76\u7EE7\u7EED","green"));case"unlockBg":return Dt(Rs[t.background],Xa(t.background)+fe("vip","\u5F00\u901A VIP","gold")+fe("paper:"+t.background,Cn(Ki[t.background])+" \u89E3\u9501\u80CC\u666F","green"));case"vip":case"shop":return xd("\u65D7\u8230\u5546\u5E97",Pm,Nm,P==="vip"?0:t.tab,"tab",A(P==="vip"?0:t.tab),xc(e));case"gift":return xd("\u5956\u52B1",Lm,Dm,t.reward,"rewards",b(t.reward));case"diamond":return y();case"album":return w();case"read":case"removeLook":{let ue=c.album[t.look];return Dt(P==="read"?ue.title:"\u786E\u5B9A\u79FB\u9664\u8FD9\u5F20\u9020\u578B\uFF1F",`<div class="readLook">${Ai(ue.board)}</div>${fe("album","\u8FD4\u56DE\u753B\u518C")}${fe("remix","\u518D\u6B21\u642D\u914D","pink")}${fe(P==="read"?"removeLook":"erase",P==="read"?"\u79FB\u9664":"\u786E\u8BA4\u79FB\u9664")}`)}case"lookDetail":return $();case"discover":return ee();case"rank":return ne(0);case"popular":return ne(1);case"settings":case"more":return Dt("\u66F4\u591A\u4E0E\u8BBE\u7F6E",`<div class="summary">${Oe("cup",51)} \u7B49\u7EA7 ${1+Math.floor(c.xp/250)}\u3000\u7ECF\u9A8C ${c.xp%250} / 250</div><div class="settingsGrid">
   ${[["music","\u80CC\u666F\u97F3\u4E50"],["effects","\u4EA4\u4E92\u97F3\u6548"],["debug","\u8C03\u8BD5\u8DF3\u9636\u6BB5"]].map(([ue,V])=>fe("setting:"+ue,V+"\u3000"+(c.settings[ue]?"\u5F00":"\u5173"),c.settings[ue]?"green":"")).join("")}
   <button class="btn viewToggle" data-do="setting:firstPerson" role="switch" aria-label="\u7B2C\u4E00\u4EBA\u79F0\u7EAF\u51C0\u89C6\u89D2" aria-checked="${!!c.settings.firstPerson}">
     <span>${c.settings.firstPerson?"\u7B2C\u4E00\u4EBA\u79F0\u7EAF\u51C0\u89C6\u89D2":"\u5B98\u65B9\u89D2\u8272\u89C6\u89D2"}<small>\u5207\u6362${c.settings.firstPerson?"\u5B98\u65B9\u89D2\u8272\u89C6\u89D2":"\u7B2C\u4E00\u4EBA\u79F0\u7EAF\u51C0\u89C6\u89D2"}</small></span><i></i>
   </button>${fe("toggle",c.joined?"\u5750\u51FA\u573A":"\u52A0\u5165\u4E0B\u8F6E","pink")}${fe("board","\u81EA\u7531\u7EC3\u4E60","gold")}</div>
   ${xc(e)}<p>\u8F7B\u70B9\u5730\u9762\u79FB\u52A8\uFF0C\u6ED1\u52A8\u5C4F\u5E55\u8F6C\u5411\u3002\u70B9\u51FB\u8D27\u67DC\u6216\u6C14\u6CE1\u5373\u53EF\u901B\u5E97\u3002</p>
   <input id="coupon" placeholder="\u8F93\u5165\u5151\u6362\u7801" maxlength="24">${fe("redeem","\u5151\u6362","green")}`);default:return null}}function J(P){if(P==="vip"&&!c.vip)return r("vip");let ue=rd(e,P);ue?(o.fx("buy"),n(),yt("\u5DF2\u9886\u53D6\u3000+"+xt(ue))):yt("\u5C1A\u672A\u8FBE\u6210\u6216\u5DF2\u7ECF\u9886\u53D6")}return{handlers:{shop:()=>_(),tab:_,gift:()=>S(),rewards:S,claim:J,diamond:()=>{t.back=e.modal,t.pending=null,r("diamond")},charge:P=>{let ue=t.pending;t.pending=null,c.diamond+=Zi[P][0],e.save(),e.modal=t.back,n(),o.fx("buy"),ue?a(ue.action,ue.after):yt("\u6A21\u62DF\u5145\u503C\u5230\u8D26\u3000+"+Cn(Zi[P][0]))},pass:P=>{if(c.passes[P])return yt("\u5DF2\u62E5\u6709\u6B64\u901A\u884C\u8BC1");let ue=e.modal==="trial";a(()=>u.spend(Ha[P][1],()=>c.passes[P]=!0),()=>{if(o.fx("buy"),ue)return i.finish();e.modal!=="shop"&&(e.modal=null),n(),yt("\u5DF2\u5F00\u901A \xB7 "+Ha[P][0])})},paper:P=>{let ue=+P,V=()=>{e.phase==="edit"?l.changeBg(ue):n()};if(c.vip||c.passes["bg"+P])return V();a(()=>u.spend(Ki[ue],()=>c.passes["bg"+P]=!0),()=>{o.fx("buy"),V(),yt("\u5DF2\u89E3\u9501 \xB7 "+Rs[ue])})},send:P=>{let[ue,V,ae,D]=oc[P],q=Ji();if(+P==0&&c.roseDay===q)return yt("\u4ECA\u5929\u5DF2\u8D60\u9001\u514D\u8D39\u73AB\u7470");a(()=>u.spend(ae,()=>{c.popularity+=D,+P||(c.roseDay=q)},+P>1?"diamond":"cash"),()=>{n(),o.fx("cheer"),yt(`<span class="broadcast">${V}\u3000\u9001\u51FA\u300C${ue}\u300D\u3000\u4EBA\u6C14 +${qt(D)}\u3000${V}</span>`)})},redeem:()=>{let P=st("#coupon").value.trim().toUpperCase();if(!["THRIFT888","SUGAR2026"].includes(P))return yt("\u5151\u6362\u7801\u65E0\u6548");J(P)},setting:P=>{c.settings[P]=!c.settings[P],o.sync(),e.save(),i.debugBar(),n()},read:P=>{t.look=+P,r("read")},erase:()=>{c.album.splice(t.look,1),e.save(),r("album")},remix:()=>i.practice(c.album[t.look]),catalogTab:P=>X("tab",P),wave:P=>X("wave",P),catalogCat:P=>X("cat",P),turn:P=>X("page",Number(P)),look:P=>{t.lookId=P,r("lookDetail")},find:P=>{if(c.owned.has(P)){t.inspectBack=e.modal,t.id=P,r("inspect");return}let ue=d.get(P).station;c.stock.shelves[ue].includes(P)?s(ue,P):yt("\u6682\u672A\u5230\u8D27\uFF0C\u8BF7\u7B49\u4E0B\u6B21\u4E0A\u65B0")},rankTab:P=>r(+P?"popular":"rank"),saveLook:()=>{let P=e.run;if(P.saved)return;if(c.album.length>=m())return yt("\u753B\u518C\u5DF2\u6EE1\uFF0C\u8BF7\u5148\u79FB\u9664\u65E7\u9020\u578B");c.album.unshift({title:e.lastTheme.name,theme:e.lastTheme.id,board:structuredClone(P.board)}),P.saved=!0;let ue=e.save();n(),yt(ue?"\u5DF2\u4FDD\u5B58\u81F3\u6211\u7684\u9020\u578B\u4E66":"\u5B58\u50A8\u4E0D\u53EF\u7528\uFF0C\u4EC5\u672C\u6B21\u4F1A\u8BDD\u53EF\u67E5\u770B")}},dialog:z}}var bd=[[53,57,60,64,67],[52,55,59,62,67],[50,53,57,60,64],[48,53,55,58,62],[53,57,60,64,69],[52,55,59,62,65],[50,53,57,60,65],[48,52,55,59,62]],Um=[[69,67],[64,62],[65,69],[67,62],[72,69],[67,65],[64,60],[62,64]];function Md(i){let e,t,n,s,r,a=0;function l(){e&&(t.gain.setTargetAtTime(i.music?.31:0,e.currentTime,.03),n.gain.setTargetAtTime(i.effects?.55:0,e.currentTime,.02))}function o(){if(window.AudioContext){if(!e){e=new AudioContext;let p=e.createBiquadFilter(),x=e.createDynamicsCompressor();p.type="lowpass",p.frequency.value=1390,p.Q.value=.36,p.connect(x).connect(e.destination),t=e.createGain(),n=e.createGain(),t.connect(p),n.connect(p),s=e.createBuffer(1,e.sampleRate,e.sampleRate);let m=s.getChannelData(0);for(let g=0;g<m.length;g++)m[g]=Math.random()*2-1;r=e.currentTime+.08,l(),d(),setInterval(d,180)}e.state==="suspended"&&e.resume()}}for(let p of["pointerdown","keydown"])window.addEventListener(p,o,{capture:!0});document.addEventListener("visibilitychange",()=>{document.hidden?e==null||e.suspend():e==null||e.resume()});function c(p,x,m,g,_,S=.022){let T=e.createGain();T.gain.setValueAtTime(0,m),T.gain.linearRampToValueAtTime(g,m+S),T.gain.exponentialRampToValueAtTime(1e-4,m+_),p.connect(T).connect(x),p.start(m),p.stop(m+_+.03)}function u(p,x,m,g,_){let S=440*2**((p-69)/12);for(let[T,A,b]of[[1,1,1],[2.003,.19,.43],[3.01,.05,.22]]){let y=e.createOscillator();y.frequency.value=S*T,c(y,_,x,m*A,g*b)}}function h(p,x,m){let g=e.createBufferSource();g.buffer=s,c(g,m,p,x,.32,.056)}function d(){if(r<e.currentTime&&(r=e.currentTime+.05),r>e.currentTime+.45)return;let p=60/76,x=a++%8;if(i.music){bd[x].forEach((m,g)=>u(m,r+g*.021,g?.083:.155,3.5,t)),u(bd[x][0],r+p*2.04,.092,1.87,t),Um[x].forEach((m,g)=>u(m,r+p*(1.56+g*1.27),.085,1.95,t));for(let m of[1.01,3.02])h(r+p*m,.048,t)}r+=4*p}function f(p,x){if(!e||!i.effects)return;let m=e.currentTime+.008;(p==="cloth"||p==="lid")&&(h(m,.26,n),h(m+.104,.18,n));let g={buy:[60,64,69],dye:[62,67,71],lid:[48,55],rate:[[53,57,60,64,67][x-1]],cheer:[53,57,60,64,67,72],tap:[57]}[p];g==null||g.forEach((_,S)=>u(_,m+S*.073,p==="tap"?.057:.153,p==="cheer"?2.35:p==="tap"?.17:.86,n))}return{fx:f,sync:l,get context(){return e}}}var Om=240,Sd=10;function wd(i,e,t){let{player:n,catalog:s}=i;function r(d,f,p=0){Object.assign(i,{phase:d,modal:null,station:null,selected:null,end:f+p}),i.onChange("phase")}function a(d,f,p=!1,x={layers:[],bg:0}){n.starter||(Va(n,s.allItems,["g03","g05","g09","g10","g14","g15","g13","g75"]),n.starter=!0,i.save()),i.lastTheme=d,i.run={board:structuredClone(x),practice:p,page:0,ratings:{},watch:0,saved:!1},r("edit",f,Om),i.onBoard(d)}function l(d){if(i.phase!=="edit")return;let f=i.run;if(!n.passes.dye)for(let p of f.board.layers)p.hue=0;if(f.practice)return u(d);f.entries=[{name:Yi[0],board:f.board},...nd(s,i.lastTheme,e)],r("review",d,Sd)}function o(d){let f=i.run;i.phase!=="review"||!f.page||d<1||d>5||(f.ratings[f.page]||i.session.votes++,f.ratings[f.page]=d)}function c(d){if(i.phase!=="review")return;let f=i.run;if(f.page<5){f.page++,f.watch+=25,r("review",d,Sd);return}f.rows=id(f.entries,f.ratings,s.allItems,i.lastTheme,n,f.watch),f.me=f.rows.find(m=>!m.i),n.cash+=f.me.cash,n.xp+=50,n.stars+=f.me.stars,i.session.rounds++;for(let m of f.rows)m.i&&(n.scores[m.name]=(n.scores[m.name]||0)+m.stars);let{name:p,board:x}=f.rows[0];n.champion={name:p,board:x,ids:x.layers.map(m=>m.id)},i.save(),i.onChange("champion"),r("podium",d,2.6)}function u(d){i.run=null,r("lobby",d,t)}function h(d){i.phase==="edit"&&!i.run.practice?l(d):i.phase==="review"?c(d):i.phase==="podium"&&r("result",d)}return{begin:a,submit:l,rate:o,nextPage:c,leave:u,advance:h}}var Ya=600;function Pr(i,e=Math.random){let t=i.slice();for(let n=t.length-1;n>0;n--){let s=Math.floor(e()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t}function zm(i,e){let t=2166136261;for(let n of i){let s=n.id+"@"+n.station+",";for(let r=0;r<s.length;r++)t=Math.imul(t^s.charCodeAt(r),16777619)}return"m3/"+e+"/"+i.length+"/"+(t>>>0).toString(36)}function Td(i,e,t,n=Math.random,s={}){let{items:r}=i,a,l,o=s.theme,c=e.stock,u={shelves:{},versions:{},next:t+Ya};function h(A){let b=yc(i,A);if(b!==i.garments){i.allGarments??(i.allGarments=i.garments),i.garments=b,r.clear();for(let y of b)r.set(y.id,y)}if(i.poolMode=A,l=zm(b,A),a=Object.fromEntries(vt.map(y=>[y,b.filter(w=>w.station===y)])),b===Is)for(let y of vt){let w=a[y];for(let N of b){if(w.length>=6)break;!N.vipOnly&&!N.paidCorner&&!w.includes(N)&&y!=="paid_corner"&&w.push(N)}}u.stamp=l,u.poolMode=A}h(s.poolMode??i.poolMode??"all");let d=(c==null?void 0:c.stamp)===l&&Number.isFinite(c.next)&&vt.every(A=>{var y,w;let b=(y=c.shelves)==null?void 0:y[A];return Number.isSafeInteger((w=c.versions)==null?void 0:w[A])&&Array.isArray(b)&&b.length<=6&&new Set(b).size===b.length&&b.every(N=>a[A].includes(r.get(N)))});d?Object.assign(u,c):e.holds.clear(),e.stock=u;function f(){let A=o??s.currentTheme??i.currentTheme??s.upcomingTheme??i.upcomingTheme,b=typeof A=="function"?A():A;return typeof b=="string"?i.themes.find(y=>y.id===b):b}function p(A,b){var k;if(b<=0||!A.length)return[];let y=Pr(A,n);if(!((k=e.passes)!=null&&k.lucky)||b>=y.length)return y.slice(0,b);let w=W=>["rare","epic","couture"].includes(W.rarity),N=y.filter(w),R=Math.min(b,N.length,Math.floor(2*b*N.length/y.length+n()));return Pr([...N.slice(0,R),...y.filter(W=>!w(W)).slice(0,b-R)],n)}function x(A,b,y,w=1){let N=u.versions[A]=(u.versions[A]||0)+w,R=new Set;for(let[$,ee]of e.holds)ee.station===A&&(ee.until<N||e.owned.has($)||!a[A].includes(r.get($))?e.holds.delete($):R.size<6&&R.add($));let k=Math.min(a[A].length,Math.max(b,R.size)),W=a[A].filter($=>!R.has($.id)&&!e.owned.has($.id)),B=new Set(u.shelves[A]),Z=($,ee)=>{for(let X of p($,Math.min(ee,k-R.size)))R.add(X.id)};if(y){let $=W.filter(ne=>gd(ne,y)),ee=k===6?3:n()<.5?2:3,X=$.filter(ne=>!B.has(ne.id));Z(X.length>=ee?X:$,ee)}Z(W.filter($=>!R.has($.id)&&!B.has($.id)),k),Z(W.filter($=>!R.has($.id)),k),Z(a[A].filter($=>e.owned.has($.id)&&!R.has($.id)),k),u.shelves[A]=[...R]}function m(A){let b=f(),y=new Set(Pr(vt,n).slice(0,3));for(let w of vt)x(w,y.has(w)?6:5,b,A)}function g(A,b){if(b){x(b,n()<.5?5:6,f());return}m(1),u.next=A+Ya}function _(A,b=t){return A===u.poolMode?!1:(h(A),g(b),!0)}function S(A){if(t=A,i.poolMode!==u.poolMode)return _(i.poolMode,A);if(A<u.next)return!1;let b=1+Math.floor((A-u.next)/Ya);return m(b),u.next+=b*Ya,!0}function T(A,b){let y=u.shelves[A];y.includes(b)&&y.splice(y.indexOf(b),1),e.holds.delete(b)}return d?S(t):g(t),{stock:u,refresh:g,tick:S,remove:T,setPoolMode:_,setTheme(A){o=A}}}var Fm=["\u6843\u6843\u9171","Rin","\u5C0F\u718A\u8F6F\u7CD6","Miu","\u6817\u5B50","\u96FE\u5C9B\u84DD"];function Ad(i){return Fm.map((e,t)=>({name:e,time:1+t*2.38,choice:Math.floor(i()*3)}))}var Ps=45,Za=16;function Ed(i,e,t,n=Math.random){var g;let s=e.read(),r=()=>e.save(s),a=((g=s.stock)==null?void 0:g.poolMode)==="s1_launch"?"s1_launch":i.poolMode,l=Td(i,s,t,n,{poolMode:a}),o=dd(s,l,r),c={player:s,store:l,commerce:o,switchPool(_){let S=l.stock.poolMode==="all"?"s1_launch":"all";l.setPoolMode(S,_),c.selected=null,r(),c.onChange("pool")},catalog:i,station:null,selected:null,phase:"lobby",end:t+Ps,ballot:null,lastTheme:null,modal:null,history:[],session:{seconds:0,buys:0,rounds:0,votes:0,taken:{}},onBoard:()=>{},onChange:()=>{},save:r};l.setTheme(()=>{let _=c.ballot;return _?_.forced??_.choices[_.votes.indexOf(Math.max(..._.votes))]:c.lastTheme}),Object.assign(c,wd(c,n,Ps)),r();function u(_,S=Pr(i.themes,n).slice(0,3)){c.phase==="lobby"&&(c.end=_+Za,c.phase="vote",c.ballot={choices:S,votes:[0,0,0],choice:null,double:!1,forced:null,ai:Ad(n),participating:s.joined},s.joined&&(c.modal="vote"),c.onChange("start"))}function h(_){let S=c.ballot;if(!S||!S.participating||S.forced||!S.choices[_])return;let T=S.double?2:1;S.choice!==null&&(S.votes[S.choice]-=T),S.choice=_,S.votes[_]+=T,c.onChange("vote")}function d(){let _=c.ballot;_&&(_.choice!==null&&(_.votes[_.choice]-=_.double?2:1),_.choice=null,_.participating=!1,c.modal=null,c.onChange("sit"))}function f(){let _=c.ballot;return!(_!=null&&_.participating)||_.double||_.forced?{error:"unavailable"}:o.spend(pn.double,()=>{_.double=!0,_.choice!==null&&_.votes[_.choice]++})}function p(_){let S=c.ballot;return!(S!=null&&S.participating)||S.forced||!i.themes.includes(_)?{error:"unavailable"}:o.spend(s.passes.choose?0:pn.pick,()=>{S.forced=_})}function x(_){l.tick(_)&&(c.selected=null,r(),c.onChange("stock")),c.phase==="lobby"&&_>=c.end?u(_):_>=c.end&&c.advance(_);let S=c.ballot;if(!S)return;for(;S.ai.length&&S.ai[0].time<=Za-c.end+_;)S.votes[S.ai.shift().choice]++,c.onChange("vote");if(_<c.end)return;let T=c.lastTheme=S.forced??S.choices[S.votes.indexOf(Math.max(...S.votes))];c.history.unshift(T),c.history.length>10&&c.history.pop(),c.phase="lobby",c.ballot=null,c.end=_+Ps,["vote","pick"].includes(c.modal)&&(c.modal=null),c.onChange("finish"),S.participating&&c.begin(T,_)}function m(_,S){s.champion={name:_,ids:S.filter(T=>i.allItems.has(T)).slice(0,6)},r(),c.onChange("champion")}return Object.assign(c,{tick:x,start:u,choose:h,sit:d,boost:f,pick:p,champion:m})}var Rd="sugar-rack.m1.v1";function vc(i){let e=!0;function t(){try{let s=JSON.parse((i==null?void 0:i.getItem(Rd))||"{}"),r=(a,l)=>Number.isSafeInteger(a)&&a>=0?a:l;return{cash:r(s.cash,1760),diamond:r(s.diamond,420),vip:!!s.vip,owned:new Set(s.owned),holds:new Map(s.holds),stock:s.stock,champion:s.champion,claimed:s.claimed,passes:s.passes||{},fresh:s.fresh||{},favorites:s.favorites||{},seen:s.seen||{},xp:r(s.xp,0),stars:r(s.stars,0),popularity:r(s.popularity,0),album:Array.isArray(s.album)?s.album:[],starter:!!s.starter,settings:{music:!0,effects:!0,debug:!1,firstPerson:!1,...s.settings},streak:r(s.streak,0),roseDay:s.roseDay,lastDay:s.lastDay,vipDay:s.vipDay,group:!!s.group,redeemed:s.redeemed||{},scores:s.scores||{},joined:s.joined!==!1}}catch{return e=!1,vc(null).read()}}function n(s){try{return i==null||i.setItem(Rd,JSON.stringify({...s,owned:[...s.owned],holds:[...s.holds]})),!!i}catch{e=!1}}return{read:t,save:n,get available(){return e}}}var Sf=0,ou=1,wf=2;var fa=1,Tf=2,gr=3,An=0,fn=1,sn=2,ys=0,yr=1,xs=2,lu=3,cu=4,Af=5;var _s=100,Ef=101,Rf=102,Cf=103,If=104,Pf=200,Lf=201,Nf=202,Df=203,uu=204,hu=205,Uf=206,Of=207,zf=208,Ff=209,Bf=210,kf=211,Gf=212,Vf=213,Hf=214,Lo=0,No=1,Do=2,Js=3,Uo=4,Oo=5,zo=6,Fo=7,du=0,Wf=1,Xf=2,Qn=0,fu=1,pu=2,mu=3,gu=4,yu=5,xu=6,_u=7,Yc="attached",$f="detached",vu=300,Si=301,ki=302,vs=303,pa=304,Di=1e3,Pn=1001,js=1002,Tt=1003,xr=1004;var ma=1005;var Ht=1006,il=1007;var ei=1008;var xn=1009,bu=1010,Mu=1011,_r=1012,sl=1013,Hn=1014,Zt=1015,En=1016,rl=1017,al=1018,bs=1020,Su=35902,wu=35899,Tu=1021,Au=1022,_n=1023,Yn=1026,ti=1027,ol=1028,ll=1029,Gi=1030,cl=1031;var ul=1033,ga=33776,ya=33777,xa=33778,_a=33779,hl=35840,dl=35841,fl=35842,pl=35843,ml=36196,gl=37492,yl=37496,xl=37488,_l=37489,va=37490,vl=37491,bl=37808,Ml=37809,Sl=37810,wl=37811,Tl=37812,Al=37813,El=37814,Rl=37815,Cl=37816,Il=37817,Pl=37818,Ll=37819,Nl=37820,Dl=37821,Ul=36492,Ol=36494,zl=36495,Fl=36283,Bl=36284,ba=36285,kl=36286;var ss=2300,rs=2301,Io=2302,Zc=2303,Kc=2400,Jc=2401,jc=2402,qf=2500;var Eu=0,Ma=1,vr=2,Yf=3200;var Gl=0,Zf=1,wi="",Ut="srgb",cn="srgb-linear",qr="linear",bt="srgb";var Po=7680;var Kf=519,Jf=512,jf=513,Qf=514,Ru=515,ep=516,tp=517,Cu=518,Iu=519,Pu=35044;var Lu="300 es",Ln=2e3,Qs=2001;function Bm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var km={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(km.Float16Array=Float16Array);function Gm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function np(){let i=er("canvas");return i.style.display="block",i}var Cd={},tr=null;function Yr(...i){let e="THREE."+i.shift();tr?tr("log",e,...i):console.log(e,...i)}function ip(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $e(...i){i=ip(i);let e="THREE."+i.shift();if(tr)tr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=ip(i);let e="THREE."+i.shift();if(tr)tr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Nn(...i){let e=i.join(" ");e in Cd||(Cd[e]=!0,$e(...i))}function sp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var rp={[Lo]:Lo,[Do]:zo,[Uo]:Uo,[Js]:Oo,[No]:No,[zo]:Do,[Fo]:Fo,[Oo]:Js},Zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Id=1234567,Xr=Math.PI/180,as=180/Math.PI;function ni(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function Nu(i,e){return(i%e+e)%e}function Vm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Hm(i,e,t){return i!==e?(t-i)/(e-i):0}function $r(i,e,t){return(1-t)*i+t*e}function Wm(i,e,t,n){return $r(i,e,1-Math.exp(-t*n))}function Xm(i,e=1){return e-Math.abs(Nu(i,e*2)-e)}function $m(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function qm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ym(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Zm(i,e){return i+Math.random()*(e-i)}function Km(i){return i*(.5-Math.random())}function Jm(i){i!==void 0&&(Id=i);let e=Id+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jm(i){return i*Xr}function Qm(i){return i*as}function e0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function t0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Sa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function n0(i,e,t,n,s){let r=Math.cos,a=Math.sin,l=r(t/2),o=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(l*u,o*h,o*d,l*c);break;case"YZY":i.set(o*d,l*u,o*h,l*c);break;case"ZXZ":i.set(o*h,o*d,l*u,l*c);break;case"XZX":i.set(l*u,o*p,o*f,l*c);break;case"YXY":i.set(o*f,l*u,o*p,l*c);break;case"ZYZ":i.set(o*p,o*f,l*u,l*c);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Du(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Vl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Uu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Vl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ms={DEG2RAD:Xr,RAD2DEG:as,generateUUID:ni,clamp:dt,euclideanModulo:Nu,mapLinear:Vm,inverseLerp:Hm,lerp:$r,damp:Wm,pingpong:Xm,smoothstep:$m,smootherstep:qm,randInt:Ym,randFloat:Zm,randFloatSpread:Km,seededRandom:Jm,degToRad:jm,radToDeg:Qm,isPowerOfTwo:e0,ceilPowerOfTwo:t0,floorPowerOfTwo:Sa,setQuaternionFromProperEuler:n0,normalize:Uu,denormalize:Du},ku=class ku{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ku.prototype.isVector2=!0;var je=ku,mn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let o=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(h!==x||o!==d||c!==f||u!==p){let m=o*d+c*f+u*p+h*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-l;if(m<.9995){let _=Math.acos(m),S=Math.sin(_);g=Math.sin(g*_)/S,l=Math.sin(l*_)/S,o=o*g+d*l,c=c*g+f*l,u=u*g+p*l,h=h*g+x*l}else{o=o*g+d*l,c=c*g+f*l,u=u*g+p*l,h=h*g+x*l;let _=1/Math.sqrt(o*o+c*c+u*u+h*h);o*=_,c*=_,u*=_,h*=_}}e[t]=o,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=l*p+u*h+o*f-c*d,e[t+1]=o*p+u*d+c*h-l*f,e[t+2]=c*p+u*f+l*d-o*h,e[t+3]=u*p-l*h-o*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(n/2),u=l(s/2),h=l(r/2),d=o(n/2),f=o(s/2),p=o(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],u=t[6],h=t[10],d=n+l+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-o)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>l&&n>h){let f=2*Math.sqrt(1+n-l-h);this._w=(u-o)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(l>h){let f=2*Math.sqrt(1+l-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(o+u)/f}else{let f=2*Math.sqrt(1+h-n-l);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(o+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,u=t._w;return this._x=n*u+a*l+s*c-r*o,this._y=s*u+a*o+r*l-n*c,this._z=r*u+a*c+n*o-s*l,this._w=a*u-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);o=Math.sin(o*c)/u,t=Math.sin(t*c)/u,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Gu=class Gu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*n),u=2*(l*t-r*s),h=2*(r*n-a*t);return this.x=t+o*c+a*h-l*u,this.y=n+o*u+l*c-r*h,this.z=s+o*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bc.copy(this).projectOnVector(e),this.sub(bc)}reflect(e){return this.sub(bc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gu.prototype.isVector3=!0;var G=Gu,bc=new G,Pd=new mn,Vu=class Vu{constructor(e,t,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c)}set(e,t,n,s,r,a,l,o,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=o,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],_=s[1],S=s[4],T=s[7],A=s[2],b=s[5],y=s[8];return r[0]=a*x+l*_+o*A,r[3]=a*m+l*S+o*b,r[6]=a*g+l*T+o*y,r[1]=c*x+u*_+h*A,r[4]=c*m+u*S+h*b,r[7]=c*g+u*T+h*y,r[2]=d*x+f*_+p*A,r[5]=d*m+f*S+p*b,r[8]=d*g+f*T+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8];return t*a*u-t*l*c-n*r*u+n*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],h=u*a-l*c,d=l*o-u*r,f=c*r-a*o,p=t*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(l*n-s*a)*x,e[3]=d*x,e[4]=(u*t-s*o)*x,e[5]=(s*r-l*t)*x,e[6]=f*x,e[7]=(n*o-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return Nn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mc.makeScale(e,t)),this}rotate(e){return Nn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mc.makeRotation(-e)),this}translate(e,t){return Nn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Vu.prototype.isMatrix3=!0;var it=Vu,Mc=new it,Ld=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nd=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i0(){let i={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cn]:{primaries:e,whitePoint:n,transfer:qr,toXYZ:Ld,fromXYZ:Nd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:Ld,fromXYZ:Nd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var ct=i0();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ls,Bo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ls===void 0&&(Ls=er("canvas")),Ls.width=e.width,Ls.height=e.height;let s=Ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ls}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fi(t[n]/255)*255):t[n]=fi(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},s0=0,nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Sc(s[a].image)):r.push(Sc(s[a]))}else r=Sc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Sc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var r0=0,wc=new G,Ot=class i extends Zn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Pn,s=Pn,r=Ht,a=ei,l=_n,o=xn,c=i.DEFAULT_ANISOTROPY,u=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=ni(),this.name="",this.source=new nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wc).x}get height(){return this.source.getSize(wc).y}get depth(){return this.source.getSize(wc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Di:e.x=e.x-Math.floor(e.x);break;case Pn:e.x=e.x<0?0:1;break;case js:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Di:e.y=e.y-Math.floor(e.y);break;case Pn:e.y=e.y<0?0:1;break;case js:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=vu;Ot.DEFAULT_ANISOTROPY=1;var Hu=class Hu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,c=o[0],u=o[4],h=o[8],d=o[1],f=o[5],p=o[9],x=o[2],m=o[6],g=o[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,T=(f+1)/2,A=(g+1)/2,b=(u+d)/4,y=(h+x)/4,w=(p+m)/4;return S>T&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=y/n):T>A?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=b/s,r=w/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=y/r,s=w/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(h-x)/_,this.z=(d-u)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hu.prototype.isVector4=!0;var pt=Hu,ko=class extends Zn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ot({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends ko{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zr=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Go=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var nl=class nl{constructor(e,t,n,s,r,a,l,o,c,u,h,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c,u,h,d,f,p,x,m)}set(e,t,n,s,r,a,l,o,c,u,h,d,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=l,g[13]=o,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),r=1/Ns.setFromMatrixColumn(e,1).length(),a=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,p=l*u,x=l*h;t[0]=o*u,t[4]=-o*h,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-l*o,t[2]=x-d*c,t[6]=p+f*c,t[10]=a*o}else if(e.order==="YXZ"){let d=o*u,f=o*h,p=c*u,x=c*h;t[0]=d+x*l,t[4]=p*l-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-l,t[2]=f*l-p,t[6]=x+d*l,t[10]=a*o}else if(e.order==="ZXY"){let d=o*u,f=o*h,p=c*u,x=c*h;t[0]=d-x*l,t[4]=-a*h,t[8]=p+f*l,t[1]=f+p*l,t[5]=a*u,t[9]=x-d*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let d=a*u,f=a*h,p=l*u,x=l*h;t[0]=o*u,t[4]=p*c-f,t[8]=d*c+x,t[1]=o*h,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let d=a*o,f=a*c,p=l*o,x=l*c;t[0]=o*u,t[4]=x-d*h,t[8]=p*h+f,t[1]=h,t[5]=a*u,t[9]=-l*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-x*h}else if(e.order==="XZY"){let d=a*o,f=a*c,p=l*o,x=l*c;t[0]=o*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=a*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=l*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(a0,e,o0)}lookAt(e,t,n){let s=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Ci.crossVectors(n,Mn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Ci.crossVectors(n,Mn)),Ci.normalize(),Ka.crossVectors(Mn,Ci),s[0]=Ci.x,s[4]=Ka.x,s[8]=Mn.x,s[1]=Ci.y,s[5]=Ka.y,s[9]=Mn.y,s[2]=Ci.z,s[6]=Ka.z,s[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],_=n[3],S=n[7],T=n[11],A=n[15],b=s[0],y=s[4],w=s[8],N=s[12],R=s[1],k=s[5],W=s[9],B=s[13],Z=s[2],$=s[6],ee=s[10],X=s[14],ne=s[3],z=s[7],J=s[11],pe=s[15];return r[0]=a*b+l*R+o*Z+c*ne,r[4]=a*y+l*k+o*$+c*z,r[8]=a*w+l*W+o*ee+c*J,r[12]=a*N+l*B+o*X+c*pe,r[1]=u*b+h*R+d*Z+f*ne,r[5]=u*y+h*k+d*$+f*z,r[9]=u*w+h*W+d*ee+f*J,r[13]=u*N+h*B+d*X+f*pe,r[2]=p*b+x*R+m*Z+g*ne,r[6]=p*y+x*k+m*$+g*z,r[10]=p*w+x*W+m*ee+g*J,r[14]=p*N+x*B+m*X+g*pe,r[3]=_*b+S*R+T*Z+A*ne,r[7]=_*y+S*k+T*$+A*z,r[11]=_*w+S*W+T*ee+A*J,r[15]=_*N+S*B+T*X+A*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],_=o*f-c*d,S=l*f-c*h,T=l*d-o*h,A=a*f-c*u,b=a*d-o*u,y=a*h-l*u;return t*(x*_-m*S+g*T)-n*(p*_-m*A+g*b)+s*(p*S-x*A+g*y)-r*(p*T-x*b+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],u=e[10];return t*(a*u-l*c)-n*(r*u-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],_=t*l-n*a,S=t*o-s*a,T=t*c-r*a,A=n*o-s*l,b=n*c-r*l,y=s*c-r*o,w=u*x-h*p,N=u*m-d*p,R=u*g-f*p,k=h*m-d*x,W=h*g-f*x,B=d*g-f*m,Z=_*B-S*W+T*k+A*R-b*N+y*w;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/Z;return e[0]=(l*B-o*W+c*k)*$,e[1]=(s*W-n*B-r*k)*$,e[2]=(x*y-m*b+g*A)*$,e[3]=(d*b-h*y-f*A)*$,e[4]=(o*R-a*B-c*N)*$,e[5]=(t*B-s*R+r*N)*$,e[6]=(m*T-p*y-g*S)*$,e[7]=(u*y-d*T+f*S)*$,e[8]=(a*W-l*R+c*w)*$,e[9]=(n*R-t*W-r*w)*$,e[10]=(p*b-x*T+g*_)*$,e[11]=(h*T-u*b-f*_)*$,e[12]=(l*N-a*k-o*w)*$,e[13]=(t*k-n*N+s*w)*$,e[14]=(x*S-p*A-m*_)*$,e[15]=(u*A-h*S+d*_)*$,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,o=e.z,c=r*a,u=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,u*l+n,u*o-s*a,0,c*o-s*l,u*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,u=a+a,h=l+l,d=r*c,f=r*u,p=r*h,x=a*u,m=a*h,g=l*h,_=o*c,S=o*u,T=o*h,A=n.x,b=n.y,y=n.z;return s[0]=(1-(x+g))*A,s[1]=(f+T)*A,s[2]=(p-S)*A,s[3]=0,s[4]=(f-T)*b,s[5]=(1-(d+g))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(p+S)*y,s[9]=(m-_)*y,s[10]=(1-(d+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ns.set(s[0],s[1],s[2]).length(),l=Ns.set(s[4],s[5],s[6]).length(),o=Ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bn.copy(this);let c=1/a,u=1/l,h=1/o;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=h,Bn.elements[9]*=h,Bn.elements[10]*=h,t.setFromRotationMatrix(Bn),n.x=a,n.y=l,n.z=o,this}makePerspective(e,t,n,s,r,a,l=Ln,o=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(o)p=r/(a-r),x=a*r/(a-r);else if(l===Ln)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===Qs)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=Ln,o=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(o)p=1/(a-r),x=a/(a-r);else if(l===Ln)p=-2/(a-r),x=-(a+r)/(a-r);else if(l===Qs)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};nl.prototype.isMatrix4=!0;var Qe=nl,Ns=new G,Bn=new Qe,a0=new G(0,0,0),o0=new G(1,1,1),Ci=new G,Ka=new G,Mn=new G,Dd=new Qe,Ud=new mn,pi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Dd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ud.setFromEuler(this),this.setFromQuaternion(Ud,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},l0=0,Od=new G,Ds=new mn,oi=new Qe,Ja=new G,Lr=new G,c0=new G,u0=new mn,zd=new G(1,0,0),Fd=new G(0,1,0),Bd=new G(0,0,1),kd={type:"added"},h0={type:"removed"},Us={type:"childadded",child:null},Tc={type:"childremoved",child:null},Ac=!0,Ec=!0,Rt=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new pi,n=new mn,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new it}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=Ac,this.matrixWorldAutoUpdate=Ec,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(zd,e)}rotateY(e){return this.rotateOnAxis(Fd,e)}rotateZ(e){return this.rotateOnAxis(Bd,e)}translateOnAxis(e,t){return Od.copy(e).applyQuaternion(this.quaternion),this.position.add(Od.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zd,e)}translateY(e){return this.translateOnAxis(Fd,e)}translateZ(e){return this.translateOnAxis(Bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ja.copy(e):Ja.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(Lr,Ja,this.up):oi.lookAt(Ja,Lr,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(oi),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kd),Us.child=e,this.dispatchEvent(Us),Us.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(h0),Tc.child=e,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kd),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,e,c0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,u0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,u=o.length;c<u;c++){let h=o[c];r(e.shapes,h)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(l){let o=[];for(let c in l){let u=l[c];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ac}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ac=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ec}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ec=e}};Rt.DEFAULT_UP=new G(0,1,0);var wn=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},d0={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(d0)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Qi={h:0,s:0,l:0};function Rc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=Nu(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Rc(a,r,e+1/3),this.g=Rc(a,r,e),this.b=Rc(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=ap[e.toLowerCase()];return n!==void 0?this.setHex(n,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return ct.workingToColorSpace(en.copy(this),e),Math.round(dt(en.r*255,0,255))*65536+Math.round(dt(en.g*255,0,255))*256+Math.round(dt(en.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(en.copy(this),t);let n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,u=(l+a)/2;if(l===a)o=0,c=0;else{let h=a-l;switch(c=u<=.5?h/(a+l):h/(2-a-l),a){case n:o=(s-r)/h+(s<r?6:0);break;case s:o=(r-n)/h+2;break;case r:o=(n-s)/h+4;break}o/=6}return e.h=o,e.s=c,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=Ut){ct.workingToColorSpace(en.copy(this),e);let t=en.r,n=en.g,s=en.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(kn),this.setHSL(kn.h+e,kn.s+t,kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(kn),e.getHSL(Qi),kn.s===0&&(kn.h=Qi.h),Qi.s===0&&(Qi.h=kn.h);let n=$r(kn.h,Qi.h,t),s=$r(kn.s,Qi.s,t),r=$r(kn.l,Qi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Ze;Ze.NAMES=ap;var Kr=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gn=new G,li=new G,Cc=new G,ci=new G,Os=new G,zs=new G,Gd=new G,Ic=new G,Pc=new G,Lc=new G,Nc=new pt,Dc=new pt,Uc=new pt,rr=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Gn.subVectors(e,t),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Gn.subVectors(s,t),li.subVectors(n,t),Cc.subVectors(e,t);let a=Gn.dot(Gn),l=Gn.dot(li),o=Gn.dot(Cc),c=li.dot(li),u=li.dot(Cc),h=a*c-l*l;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*o-l*u)*d,p=(a*u-l*o)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,n,s,r,a,l,o){return this.getBarycoord(e,t,n,s,ci)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,ci.x),o.addScaledVector(a,ci.y),o.addScaledVector(l,ci.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return Nc.setScalar(0),Dc.setScalar(0),Uc.setScalar(0),Nc.fromBufferAttribute(e,t),Dc.fromBufferAttribute(e,n),Uc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Nc,r.x),a.addScaledVector(Dc,r.y),a.addScaledVector(Uc,r.z),a}static isFrontFacing(e,t,n,s){return Gn.subVectors(n,t),li.subVectors(e,t),Gn.cross(li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Gn.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;Os.subVectors(s,n),zs.subVectors(r,n),Ic.subVectors(e,n);let o=Os.dot(Ic),c=zs.dot(Ic);if(o<=0&&c<=0)return t.copy(n);Pc.subVectors(e,s);let u=Os.dot(Pc),h=zs.dot(Pc);if(u>=0&&h<=u)return t.copy(s);let d=o*h-u*c;if(d<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(n).addScaledVector(Os,a);Lc.subVectors(e,r);let f=Os.dot(Lc),p=zs.dot(Lc);if(p>=0&&f<=p)return t.copy(r);let x=f*c-o*p;if(x<=0&&c>=0&&p<=0)return l=c/(c-p),t.copy(n).addScaledVector(zs,l);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return Gd.subVectors(r,s),l=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(Gd,l);let g=1/(m+x+d);return a=x*g,l=d*g,t.copy(n).addScaledVector(Os,a).addScaledVector(zs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(e.matrixWorld),this.union(ja)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Nr),Qa.subVectors(this.max,Nr),Fs.subVectors(e.a,Nr),Bs.subVectors(e.b,Nr),ks.subVectors(e.c,Nr),!Oc(f0,Fs,Bs,ks,Qa)))return!1;Ii.subVectors(Bs,Fs),Pi.subVectors(ks,Bs),es.subVectors(Fs,ks);let t=[0,-Ii.z,Ii.y,0,-Pi.z,Pi.y,0,-es.z,es.y,Ii.z,0,-Ii.x,Pi.z,0,-Pi.x,es.z,0,-es.x,-Ii.y,Ii.x,0,-Pi.y,Pi.x,0,-es.y,es.x,0];return Oc(t,Fs,Bs,ks,Qa)?(eo.crossVectors(Ii,Pi),t=[eo.x,eo.y,eo.z],Oc(t,Fs,Bs,ks,Qa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ui=[new G,new G,new G,new G,new G,new G,new G,new G],Vn=new G,ja=new Tn,Fs=new G,Bs=new G,ks=new G,Ii=new G,Pi=new G,es=new G,Nr=new G,Qa=new G,eo=new G,ts=new G,f0=[1,0,0,0,1,0,0,0,1];function Oc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ts.fromArray(i,r);let l=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),o=e.dot(ts),c=t.dot(ts),u=n.dot(ts);if(Math.max(-Math.max(o,c,u),Math.min(o,c,u))>l)return!1}return!0}var Bt=new G,to=new je,p0=0,Yt=class extends Zn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:p0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pu,this.updateRanges=[],this.gpuType=Zt,this.version=0,this._normalizationScale=e!==void 0?Vl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Du(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uu(e,this.array)}};var ar=class extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var or=class extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var kt=class extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},m0=new Tn,Dr=new G,zc=new G,gn=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):m0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Dr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(zc)),this.expandByPoint(Dr.copy(e.center).sub(zc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},g0=0,In=new Qe,Fc=new Rt,Gs=new G,Sn=new Tn,Ur=new Tn,Xn=new G,no=new G,io=new G,tn=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bm(e)?or:ar)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return Fc.lookAt(e),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(no.addVectors(this.boundingBox.min,Sn.min),io.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(no),this.boundingBox.expandByPoint(io)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];Ur.setFromBufferAttribute(l),this.morphTargetsRelative?(no.addVectors(Sn.min,Ur.min),io.addVectors(Sn.max,Ur.max),Sn.expandByPoint(no),Sn.expandByPoint(io)):(Sn.expandByPoint(Ur.min),Sn.expandByPoint(Ur.max))}Sn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Xn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xn));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)Xn.fromBufferAttribute(l,c),o&&(Gs.fromBufferAttribute(e,c),Xn.add(Gs)),s=Math.max(s,n.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)l[N]=new G,o[N]=new G;let u=new G,h=new G,d=new G,f=new je,p=new je,x=new je,m=new G,g=new G;function _(N,R,k){c[N]=c[R]=c[k]=1,u.fromBufferAttribute(n,N),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,k),f.fromBufferAttribute(r,N),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,k),h.sub(u),d.sub(u),p.sub(f),x.sub(f);let W=1/(p.x*x.y-x.x*p.y);isFinite(W)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(W),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(W),l[N].add(m),l[R].add(m),l[k].add(m),o[N].add(g),o[R].add(g),o[k].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let N=0,R=S.length;N<R;++N){let k=S[N],W=k.start,B=k.count;for(let Z=W,$=Math.min(e.count,W+B);Z<$;Z+=3)_(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let T=new G,A=new G,b=new G,y=new G;function w(N){b.fromBufferAttribute(s,N),y.copy(b);let R=l[N];T.copy(R),T.sub(b.multiplyScalar(b.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(y.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(y,T).normalize()),A.crossVectors(y,R);let W=A.dot(o[N])<0?-1:1;a.setXYZW(N,T.x,T.y,T.z,W)}for(let N=0,R=n.count;N<R;++N)c[N]&&w(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,a=new G,l=new G,o=new G,c=new G,u=new G,h=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),l.fromBufferAttribute(n,p),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),l.add(u),o.add(u),c.add(u),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xn.fromBufferAttribute(e,t),Xn.normalize(),e.setXYZ(t,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function e(l,o){let c=l.array,u=l.itemSize,h=l.normalized,d=new c.constructor(o.length*u),f=0,p=0;for(let x=0,m=o.length;x<m;x++){l.isInterleavedBufferAttribute?f=o[x]*l.data.stride+l.offset:f=o[x]*u;for(let g=0;g<u;g++)d[p++]=c[f++]}return new Yt(d,u,h)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);o.push(f)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},os=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pu,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Vd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Vd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Vd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ni()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var on=new G,Ui=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Vl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Yr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Yr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Du(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uu(e,this.data.array)}},Bc=new G,y0=new G,x0=new it,ln=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Bc.subVectors(n,t).cross(y0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Bc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||x0.getNormalMatrix(e),s=this.coplanarPoint(Bc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_0=0,hn=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=yr,this.side=An,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uu,this.blendDst=hu,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Po,this.stencilZFail=Po,this.stencilZPass=Po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ln().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ls=class extends hn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vs,Or=new G,Hs=new G,Ws=new G,Xs=new je,zr=new je,op=new Qe,so=new G,Fr=new G,ro=new G,Hd=new je,kc=new je,Wd=new je,lr=class extends Rt{constructor(e=new ls){if(super(),this.isSprite=!0,this.type="Sprite",Vs===void 0){Vs=new tn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new os(t,5);Vs.setIndex([0,1,2,0,2,3]),Vs.setAttribute("position",new Ui(n,3,0,!1)),Vs.setAttribute("uv",new Ui(n,2,3,!1))}this.geometry=Vs,this.material=e,this.center=new je(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),op.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Ws.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ao(so.set(-.5,-.5,0),Ws,a,Hs,s,r),ao(Fr.set(.5,-.5,0),Ws,a,Hs,s,r),ao(ro.set(.5,.5,0),Ws,a,Hs,s,r),Hd.set(0,0),kc.set(1,0),Wd.set(1,1);let l=e.ray.intersectTriangle(so,Fr,ro,!1,Or);if(l===null&&(ao(Fr.set(-.5,.5,0),Ws,a,Hs,s,r),kc.set(0,1),l=e.ray.intersectTriangle(so,ro,Fr,!1,Or),l===null))return;let o=e.ray.origin.distanceTo(Or);o<e.near||o>e.far||t.push({distance:o,point:Or.clone(),uv:rr.getInterpolation(Or,so,Fr,ro,Hd,kc,Wd,new je),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ao(i,e,t,n,s,r){Xs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(zr.x=r*Xs.x-s*Xs.y,zr.y=s*Xs.x+r*Xs.y):zr.copy(Xs),i.copy(e),i.x+=zr.x,i.y+=zr.y,i.applyMatrix4(op)}var hi=new G,Gc=new G,oo=new G,lo=new G,Oi=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Gc.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),lo.copy(this.origin).sub(Gc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(oo),l=lo.dot(this.direction),o=-lo.dot(oo),c=lo.lengthSq(),u=Math.abs(1-a*a),h,d,f,p;if(u>0)if(h=a*o-l,d=a*l-o,p=r*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+a*d+2*l)+d*(a*h+d+2*o)+c}else d=r,h=Math.max(0,-(a*d+l)),f=-h*h+d*(d+2*o)+c;else d=-r,h=Math.max(0,-(a*d+l)),f=-h*h+d*(d+2*o)+c;else d<=-p?(h=Math.max(0,-(-a*r+l)),d=h>0?-r:Math.min(Math.max(-r,-o),r),f=-h*h+d*(d+2*o)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-o),r),f=d*(d+2*o)+c):(h=Math.max(0,-(a*r+l)),d=h>0?r:Math.min(Math.max(-r,-o),r),f=-h*h+d*(d+2*o)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+l)),f=-h*h+d*(d+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Gc).addScaledVector(oo,d),f}intersectSphere(e,t){if(e.radius<0)return null;hi.subVectors(e.center,this.origin);let n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,o,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(l=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h):(l=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,u=l.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,_=n.y-a.y,S=n.z-a.z,T=Math.abs(o),A=Math.abs(c),b=Math.abs(u),y,w,N,R,k,W,B,Z,$,ee,X,ne;if(T>=A&&T>=b?(N=o,W=h,$=p,ne=g,o>=0?(y=c,w=u,R=d,k=f,B=x,Z=m,ee=_,X=S):(y=u,w=c,R=f,k=d,B=m,Z=x,ee=S,X=_)):A>=b?(N=c,W=d,$=x,ne=_,c>=0?(y=u,w=o,R=f,k=h,B=m,Z=p,ee=S,X=g):(y=o,w=u,R=h,k=f,B=p,Z=m,ee=g,X=S)):(N=u,W=f,$=m,ne=S,u>=0?(y=o,w=c,R=h,k=d,B=p,Z=x,ee=g,X=_):(y=c,w=o,R=d,k=h,B=x,Z=p,ee=_,X=g)),N===0)return null;let z=y/N,J=w/N,pe=1/N,P=R-z*W,ue=k-J*W,V=B-z*$,ae=Z-J*$,D=ee-z*ne,q=X-J*ne,oe=D*ae-q*V,Se=P*q-ue*D,We=V*ue-ae*P;if(s){if(oe<0||Se<0||We<0)return null}else if((oe<0||Se<0||We<0)&&(oe>0||Se>0||We>0))return null;let Re=oe+Se+We;if(Re===0)return null;let qe=pe*(oe*W+Se*$+We*ne);return(Re>0?qe<0:qe>0)?null:this.at(qe/Re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nn=class extends hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xd=new Qe,ns=new Oi,co=new gn,$d=new G,uo=new G,ho=new G,fo=new G,qd=new G,Yd=new G,Zd=new G,po=new je,mo=new je,go=new je,Vc=new pt,yo=new pt,Kd=new G,xo=new G,Ct=class extends Rt{constructor(e=new tn,t=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){yo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=o[c];h!==0&&(Vc.fromBufferAttribute(a[c],t),l?yo.addScaledVector(Vc,h):yo.addScaledVector(Vc.sub(n),h))}n.add(yo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(r),ns.copy(e.ray).recast(e.near),!(co.containsPoint(ns.origin)===!1&&(ns.intersectSphere(co,$d)===null||ns.origin.distanceToSquared($d)>(e.far-e.near)**2))&&(Xd.copy(r).invert(),ns.copy(e.ray).applyMatrix4(Xd),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let T=_,A=S;T<A;T+=3){let b=l.getX(T),y=l.getX(T+1),w=l.getX(T+2);s=_o(this,g,e,n,c,u,h,b,y,w),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=l.getX(m),S=l.getX(m+1),T=l.getX(m+2);s=_o(this,a,e,n,c,u,h,_,S,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let T=_,A=S;T<A;T+=3){let b=T,y=T+1,w=T+2;s=_o(this,g,e,n,c,u,h,b,y,w),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=m,S=m+1,T=m+2;s=_o(this,a,e,n,c,u,h,_,S,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function v0(i,e,t,n,s,r,a,l){let o;if(e.side===fn?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,e.side===An,l),o===null)return null;xo.copy(l),xo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xo);return c<t.near||c>t.far?null:{distance:c,point:xo.clone(),object:i}}function _o(i,e,t,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,uo),i.getVertexAttribute("position",o,ho),i.getVertexAttribute("position",c,fo);let u=v0(i,e,t,n,uo,ho,fo,Kd);if(u){let h=new G;rr.getBarycoord(Kd,uo,ho,fo,h),s&&(i.getVertexAttribute("uv",l,po),i.getVertexAttribute("uv",o,mo),i.getVertexAttribute("uv",c,go),u.uv=new je().addScaledVector(po,h.x).addScaledVector(mo,h.y).addScaledVector(go,h.z)),r&&(i.getVertexAttribute("uv1",l,po),i.getVertexAttribute("uv1",o,mo),i.getVertexAttribute("uv1",c,go),u.uv1=new je().addScaledVector(po,h.x).addScaledVector(mo,h.y).addScaledVector(go,h.z)),a&&(i.getVertexAttribute("normal",l,qd),i.getVertexAttribute("normal",o,Yd),i.getVertexAttribute("normal",c,Zd),u.normal=new G().addScaledVector(qd,h.x).addScaledVector(Yd,h.y).addScaledVector(Zd,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:l,b:o,c,normal:new G,materialIndex:0};rr.getNormal(uo,ho,fo,d.normal),u.face=d,u.barycoord=h}return u}var Br=new pt,Jd=new pt,jd=new pt,Qd=new pt,kr=new pt,vo=new G,Hc=new gn,ef=new Qe,Wc=new Oi,Jr=class extends Ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yc,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Tn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vo),this.boundingBox.expandByPoint(vo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new gn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vo),this.boundingSphere.expandByPoint(vo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hc.copy(this.boundingSphere),Hc.applyMatrix4(s),e.ray.intersectsSphere(Hc)!==!1&&(ef.copy(s).invert(),Wc.copy(e.ray).applyMatrix4(ef),!(this.boundingBox!==null&&Wc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Wc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(kr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,kr),n.x=kr.x,n.y=kr.y,n.z=kr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$f?this.bindMatrixInverse.copy(this.bindMatrix).invert():$e("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Jd.fromBufferAttribute(s.attributes.skinIndex,e),jd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Br.copy(t),t.set(0,0,0,0)):(Br.set(t.x,t.y,t.z,1),t.set(0,0,0)),Br.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=jd.getComponent(r);if(a!==0){let l=Jd.getComponent(r);Qd.copy(Br).applyMatrix4(n.boneInverses[l]).applyMatrix4(n.bones[l].matrixWorld),t.addScaledVector(Qd,a)}}return t.isVector4&&(t.w=Br.w),t.applyMatrix4(this.bindMatrixInverse)}},cr=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},zi=class extends Ot{constructor(e=null,t=1,n=1,s,r,a,l,o,c=Tt,u=Tt,h,d){super(null,a,l,o,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tf=new Qe,b0=new Qe,jr=class i{constructor(e=[],t=[]){this.uuid=ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){$e("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let l=e[r]?e[r].matrixWorld:b0;tf.multiplyMatrices(l,t[r]),tf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new zi(t,e,e,_n,Zt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&($e("Skeleton: No bone found with UUID:",r),a=new cr),this.bones.push(a),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let l=n[s];e.boneInverses.push(l.toArray())}return e}},mi=class extends Yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$s=new Qe,nf=new Qe,bo=[],sf=new Tn,M0=new Qe,Gr=new Ct,Vr=new gn,cs=class extends Ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,M0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$s),sf.copy(e.boundingBox).applyMatrix4($s),this.boundingBox.union(sf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$s),Vr.copy(e.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),e.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),nf.multiplyMatrices(n,$s),Gr.matrixWorld=nf,Gr.raycast(e,bo);for(let a=0,l=bo.length;a<l;a++){let o=bo[a];o.instanceId=r,o.object=this,t.push(o)}bo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zi(new Float32Array(s*this.count),s,this.count,ol,Zt));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},is=new gn,S0=new je(.5,.5),Mo=new G,Fi=class{constructor(e=new ln,t=new ln,n=new ln,s=new ln,r=new ln,a=new ln){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],S=r[13],T=r[14],A=r[15];if(s[0].setComponents(c-a,f-u,g-p,A-_).normalize(),s[1].setComponents(c+a,f+u,g+p,A+_).normalize(),s[2].setComponents(c+l,f+h,g+x,A+S).normalize(),s[3].setComponents(c-l,f-h,g-x,A-S).normalize(),n)s[4].setComponents(o,d,m,T).normalize(),s[5].setComponents(c-o,f-d,g-m,A-T).normalize();else if(s[4].setComponents(c-o,f-d,g-m,A-T).normalize(),t===Ln)s[5].setComponents(c+o,f+d,g+m,A+T).normalize();else if(t===Qs)s[5].setComponents(o,d,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){is.center.set(0,0,0);let t=S0.distanceTo(e.center);return is.radius=.7071067811865476+t,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Mo.x=s.normal.x>0?e.max.x:e.min.x,Mo.y=s.normal.y>0?e.max.y:e.min.y,Mo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rf=new Qe,Vo=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];rf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fi),n[s].setFromProjectionMatrix(rf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Fi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ur=class extends hn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ho=new G,Wo=new G,af=new Qe,Hr=new Oi,So=new gn,Xc=new G,of=new G,us=class extends Rt{constructor(e=new tn,t=new ur){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ho.fromBufferAttribute(t,s-1),Wo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ho.distanceTo(Wo);e.setAttribute("lineDistance",new kt(n,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(s),So.radius+=r,e.ray.intersectsSphere(So)===!1)return;af.copy(s).invert(),Hr.copy(e.ray).applyMatrix4(af);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=u.getX(x),_=u.getX(x+1),S=wo(this,e,Hr,o,g,_,x);S&&t.push(S)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(f),g=wo(this,e,Hr,o,x,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=wo(this,e,Hr,o,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=wo(this,e,Hr,o,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function wo(i,e,t,n,s,r,a){let l=i.geometry.attributes.position;if(Ho.fromBufferAttribute(l,s),Wo.fromBufferAttribute(l,r),t.distanceSqToSegment(Ho,Wo,Xc,of)>n)return;Xc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Xc);if(!(c<e.near||c>e.far))return{distance:c,point:of.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var lf=new G,cf=new G,Qr=class extends us{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)lf.fromBufferAttribute(t,s),cf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+lf.distanceTo(cf);e.setAttribute("lineDistance",new kt(n,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ea=class extends us{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},hr=class extends hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uf=new Qe,Qc=new Oi,To=new gn,Ao=new G,ta=class extends Rt{constructor(e=new tn,t=new hr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(s),To.radius+=r,e.ray.intersectsSphere(To)===!1)return;uf.copy(s).invert(),Qc.copy(e.ray).applyMatrix4(uf);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Ao.fromBufferAttribute(h,m),hf(Ao,m,o,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Ao.fromBufferAttribute(h,p),hf(Ao,p,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function hf(i,e,t,n,s,r,a){let l=Qc.distanceSqToPoint(i);if(l<t){let o=new G;Qc.closestPointToPoint(i,o),o.applyMatrix4(n);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var na=class extends Ot{constructor(e=[],t=Si,n,s,r,a,l,o,c,u){super(e,t,n,s,r,a,l,o,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ia=class extends Ot{constructor(e,t,n,s,r,a,l,o,c){super(e,t,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gi=class extends Ot{constructor(e,t,n=Hn,s,r,a,l=Tt,o=Tt,c,u=Yn,h=1){if(u!==Yn&&u!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,l,o,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sa=class extends gi{constructor(e,t=Hn,n=Si,s,r,a=Tt,l=Tt,o,c=Yn){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,l,o,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ra=class extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bi=class i extends tn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(h,2));function p(x,m,g,_,S,T,A,b,y,w,N){let R=T/y,k=A/w,W=T/2,B=A/2,Z=b/2,$=y+1,ee=w+1,X=0,ne=0,z=new G;for(let J=0;J<ee;J++){let pe=J*k-B;for(let P=0;P<$;P++){let ue=P*R-W;z[x]=ue*_,z[m]=pe*S,z[g]=Z,c.push(z.x,z.y,z.z),z[x]=0,z[m]=0,z[g]=b>0?1:-1,u.push(z.x,z.y,z.z),h.push(P/y),h.push(1-J/w),X+=1}}for(let J=0;J<w;J++)for(let pe=0;pe<y;pe++){let P=d+pe+$*J,ue=d+pe+$*(J+1),V=d+(pe+1)+$*(J+1),ae=d+(pe+1)+$*J;o.push(P,ue,ae),o.push(ue,V,ae),ne+=6}l.addGroup(f,ne,N),f+=ne,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var yi=class i extends tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),o=Math.floor(s),c=l+1,u=o+1,h=e/l,d=t/o,f=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let _=g*d-a;for(let S=0;S<c;S++){let T=S*h-r;p.push(T,-_,0),x.push(0,0,1),m.push(S/l),m.push(1-g/o)}}for(let g=0;g<o;g++)for(let _=0;_<l;_++){let S=_+c*g,T=_+c*(g+1),A=_+1+c*(g+1),b=_+1+c*g;f.push(S,T,b),f.push(T,A,b)}this.setIndex(f),this.setAttribute("position",new kt(p,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},aa=class i extends tn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let l=[],o=[],c=[],u=[],h=e,d=(t-e)/s,f=new G,p=new je;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=h*Math.cos(g),f.y=h*Math.sin(g),o.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}h+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let _=g+m,S=_,T=_+n+1,A=_+n+2,b=_+1;l.push(S,T,b),l.push(T,A,b)}}this.setIndex(l),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};function Ss(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(df(s))s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(df(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function rn(i){let e={};for(let t=0;t<i.length;t++){let n=Ss(i[t]);for(let s in n)e[s]=n[s]}return e}function df(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function w0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ou(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Hl={clone:Ss,merge:rn},T0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T0,this.fragmentShader=A0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=w0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new je().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new it().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Xo=class extends Dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},hs=class extends hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dn=class extends hs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new je(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var $o=class extends hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qo=class extends hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ni(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function E0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ff(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let l=t[r]*e;for(let o=0;o!==e;++o)s[a++]=i[l+o]}return s}function R0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Kn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yo=class extends Kn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kc,endingEnd:Kc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Jc:r=e,l=2*t-n;break;case jc:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Jc:a=e,o=2*n-t;break;case jc:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,S=(-1-f)*m+(1.5+f)*x+.5*p,T=f*m-f*x;for(let A=0;A!==l;++A)r[A]=g*a[u+A]+_*a[c+A]+S*a[o+A]+T*a[h+A];return r}},Zo=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==l;++d)r[d]=a[c+d]*h+a[o+d]*u;return r}},Ko=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Jo=class extends Kn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==l;++m)r[m]=a[c+m]*x+a[o+m]*p;return r}let d=l*2,f=e-1;for(let p=0;p!==l;++p){let x=a[c+p],m=a[o+p],g=f*d+p*2,_=h[g],S=h[g+1],T=e*d+p*2,A=u[T],b=u[T+1],y=I0(n,t,_,A,s);r[p]=lp(y,x,S,b,m)}return r}};function lp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function C0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function I0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=lp(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let o=C0(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ni(t,this.TimeBufferType),this.values=Ni(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ni(e.times,Array),values:Ni(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Wr(e.settings)&&(n.settings={inTangents:Ni(e.settings.inTangents,Array),outTangents:Ni(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Jo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ss:t=this.InterpolantFactoryMethodDiscrete;break;case rs:t=this.InterpolantFactoryMethodLinear;break;case Io:t=this.InterpolantFactoryMethodSmooth;break;case Zc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ss;case this.InterpolantFactoryMethodLinear:return rs;case this.InterpolantFactoryMethodSmooth:return Io;case this.InterpolantFactoryMethodBezier:return Zc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Wr(this.settings)&&(pf(this.settings.inTangents,e),pf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Wr(this.settings)&&(mf(this.settings.inTangents,e),mf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Je("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){Je("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&Gm(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Io,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(s)o=!0;else{let h=l*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let x=t[h+p];if(x!==t[d+p]||x!==t[f+p]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let h=l*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Wr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function mf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=rs;var xi=class extends yn{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="bool";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=ss;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};oa.prototype.ValueTypeName="color";var _i=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};_i.prototype.ValueTypeName="number";var jo=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-t)/(s-t),c=e*l;for(let u=c+l;c!==u;c+=4)mn.slerpFlat(r,0,a,c-l,a,c,o);return r}},Jn=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new jo(this.times,this.values,this.getValueSize(),e)}};Jn.prototype.ValueTypeName="quaternion";Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends yn{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=ss;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};bi.prototype.ValueTypeName="vector";var dr=class{constructor(e="",t=-1,n=[],s=qf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ni(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,l=n.length;a!==l;++a)t.push(L0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(yn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let l=0;l<r;l++){let o=[],c=[];o.push((l+r-1)%r,l,(l+1)%r),c.push(0,1,0);let u=E0(o);o=ff(o,1,u),c=ff(c,1,u),!s&&o[0]===0&&(o.push(r),c.push(c[0])),a.push(new _i(".morphTargetInfluences["+t[l].name+"]",o,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,o=e.length;l<o;l++){let c=e[l],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let a=[];for(let l in s)a.push(this.CreateFromMorphTargetSequence(l,s[l],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function P0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _i;case"vector":case"vector2":case"vector3":case"vector4":return bi;case"color":return oa;case"quaternion":return Jn;case"bool":case"boolean":return xi;case"string":return vi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function L0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=P0(i.type);if(i.times===void 0){let n=[],s=[];R0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Wr(i.settings)&&(t.settings={inTangents:Ni(i.settings.inTangents,Float32Array),outTangents:Ni(i.settings.outTangents,Float32Array)}),t}var qn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(gf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!gf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function gf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Qo=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,l),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cp=new Qo,jn=class{constructor(e){this.manager=e!==void 0?e:cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};jn.DEFAULT_MATERIAL_NAME="__DEFAULT";var di={},eu=class extends Error{constructor(e,t){super(e),this.response=t}},fr=class extends jn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=qn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(di[e]!==void 0){di[e].push({onLoad:t,onProgress:n,onError:s});return}di[e]=[],di[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,o=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&$e("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=di[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,m=new ReadableStream({start(g){_();function _(){h.read().then(({done:S,value:T})=>{if(S)g.close();else{x+=T.byteLength;let A=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let b=0,y=u.length;b<y;b++){let w=u[b];w.onProgress&&w.onProgress(A)}g.enqueue(T),_()}},S=>{g.error(S)})}}});return new Response(m)}else throw new eu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,l));case"json":return c.json();default:if(l==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(l),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{qn.add(`file:${e}`,c);let u=di[e];delete di[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=di[e];if(u===void 0)throw this.manager.itemError(e),c;delete di[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qs=new WeakMap,el=class extends jn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=qn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=qs.get(a);h===void 0&&(h=[],qs.set(a,h)),h.push({onLoad:t,onError:s})}return a}let l=er("img");function o(){u(),t&&t(this);let h=qs.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}qs.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),qn.remove(`image:${e}`);let d=qs.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}qs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){l.removeEventListener("load",o,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),qn.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var la=class extends jn{constructor(e){super(e)}load(e,t,n,s){let r=new Ot,a=new el(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ds=class extends Rt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ca=class extends ds{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},$c=new Qe,yf=new G,xf=new G,pr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;yf.setFromMatrixPosition(e.matrixWorld),t.position.copy(yf),xf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){$c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix($c,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Qs||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply($c)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Eo=new G,Ro=new mn,$n=new G,ua=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Eo,Ro,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,Ro,$n.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Eo,Ro,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,Ro,$n.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Li=new G,_f=new je,vf=new je,Vt=class extends ua{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=as*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return as*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,_f,vf),t.subVectors(vf,_f)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tu=class extends pr{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=as*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ha=class extends ds{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new tu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},nu=class extends pr{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0}},fs=class extends ds{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new nu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ps=class extends ua{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=u*this.view.offsetY,o=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},iu=class extends pr{constructor(){super(new ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ms=class extends ds{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new iu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Mi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var qc=new WeakMap,da=class extends jn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&$e("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&$e("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=qn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{qc.has(a)===!0?(s&&s(qc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return qn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),qc.set(o,c),qn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});qn.add(`image-bitmap:${e}`,o),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ys=-90,Zs=1,mr=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(Ys,Zs,e,t);s.layers=this.layers,this.add(s);let r=new Vt(Ys,Zs,e,t);r.layers=this.layers,this.add(r);let a=new Vt(Ys,Zs,e,t);a.layers=this.layers,this.add(a);let l=new Vt(Ys,Zs,e,t);l.layers=this.layers,this.add(l);let o=new Vt(Ys,Zs,e,t);o.layers=this.layers,this.add(o);let c=new Vt(Ys,Zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},tl=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var zu="\\[\\]\\.:\\/",N0=new RegExp("["+zu+"]","g"),Fu="[^"+zu+"]",D0="[^"+zu.replace("\\.","")+"]",U0=/((?:WC+[\/:])*)/.source.replace("WC",Fu),O0=/(WCOD+)?/.source.replace("WCOD",D0),z0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fu),F0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fu),B0=new RegExp("^"+U0+O0+z0+F0+"$"),k0=["material","materials","bones","map"],Co=["__proto__","constructor","prototype"],su=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(N0,"")}static parseTrackName(e){let t=B0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);k0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(Co.includes(n)||Co.includes(t.objectIndex)||Co.includes(s)||Co.includes(r)){Je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=su;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rb=new Float32Array(1);var bf=new Qe,gs=class{constructor(e,t,n=0,s=1/0){this.ray=new Oi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bf),this}intersectObject(e,t=!0,n=[]){return ru(e,this,n,t),n.sort(Mf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ru(e[s],this,n,t);return n.sort(Mf),n}};function Mf(i,e){return i.distance-e.distance}function ru(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)ru(r[a],e,t,!0)}}var Wu=class Wu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Wu.prototype.isMatrix2=!0;var au=Wu;function Bu(i,e,t,n){let s=G0(n);switch(t){case Tu:return i*e;case ol:return i*e/s.components*s.byteLength;case ll:return i*e/s.components*s.byteLength;case Gi:return i*e*2/s.components*s.byteLength;case cl:return i*e*2/s.components*s.byteLength;case Au:return i*e*3/s.components*s.byteLength;case _n:return i*e*4/s.components*s.byteLength;case ul:return i*e*4/s.components*s.byteLength;case ga:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xa:case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dl:case pl:return Math.max(i,16)*Math.max(e,8)/4;case hl:case fl:return Math.max(i,8)*Math.max(e,8)/2;case ml:case gl:case xl:case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yl:case va:case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ul:case Ol:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Fl:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ba:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function G0(i){switch(i){case xn:case bu:return{byteLength:1,components:1};case _r:case Mu:case En:return{byteLength:2,components:1};case rl:case al:return{byteLength:2,components:4};case Hn:case sl:case Zt:return{byteLength:4,components:1};case Su:case wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Pp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function X0(i){let e=new WeakMap;function t(o,c){let u=o.array,h=o.usage,d=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,h),o.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,u){let h=c.array,d=c.updateRanges;if(i.bindBuffer(u,o),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let x=d[f],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,c),u.version=o.version}}return{get:r,remove:a,update:l}}var $0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,q0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,rg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ag=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,mg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,gg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Og=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,zg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Fg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Hg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Wg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$g=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ey=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ty=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ny=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ry=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ay=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oy=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ly=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,uy=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,py=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,my=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_y=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vy=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,by=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,My=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ty=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ay=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ey=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ry=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Cy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Iy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Py=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ly=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ny=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dy=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Uy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Oy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,By=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ky=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Wy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$y=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ky=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,jy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Qy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ex=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ax=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ox=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ux=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,dx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,px=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,gx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_x=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,vx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,lt={alphahash_fragment:$0,alphahash_pars_fragment:q0,alphamap_fragment:Y0,alphamap_pars_fragment:Z0,alphatest_fragment:K0,alphatest_pars_fragment:J0,aomap_fragment:j0,aomap_pars_fragment:Q0,batching_pars_vertex:eg,batching_vertex:tg,begin_vertex:ng,beginnormal_vertex:ig,bsdfs:sg,iridescence_fragment:rg,bumpmap_pars_fragment:ag,clipping_planes_fragment:og,clipping_planes_pars_fragment:lg,clipping_planes_pars_vertex:cg,clipping_planes_vertex:ug,color_fragment:hg,color_pars_fragment:dg,color_pars_vertex:fg,color_vertex:pg,common:mg,defaultnormal_vertex:gg,displacementmap_pars_vertex:yg,displacementmap_vertex:xg,emissivemap_fragment:_g,emissivemap_pars_fragment:vg,colorspace_fragment:bg,colorspace_pars_fragment:Mg,envmap_fragment:Sg,envmap_common_pars_fragment:wg,envmap_pars_fragment:Tg,envmap_pars_vertex:Ag,envmap_physical_pars_fragment:zg,envmap_vertex:Eg,fog_vertex:Rg,fog_pars_vertex:Cg,fog_fragment:Ig,fog_pars_fragment:Pg,gradientmap_pars_fragment:Lg,lightmap_pars_fragment:Ng,lights_lambert_fragment:Dg,lights_lambert_pars_fragment:Ug,lights_pars_begin:Og,lights_toon_fragment:Fg,lights_toon_pars_fragment:Bg,lights_phong_fragment:kg,lights_phong_pars_fragment:Gg,lights_physical_fragment:Vg,lights_physical_pars_fragment:Hg,lights_fragment_begin:Wg,lights_fragment_maps:Xg,lights_fragment_end:$g,lightprobes_pars_fragment:qg,logdepthbuf_fragment:Yg,logdepthbuf_pars_fragment:Zg,logdepthbuf_pars_vertex:Kg,logdepthbuf_vertex:Jg,map_fragment:jg,map_pars_fragment:Qg,map_particle_fragment:ey,map_particle_pars_fragment:ty,metalnessmap_fragment:ny,metalnessmap_pars_fragment:iy,morphinstance_vertex:sy,morphcolor_vertex:ry,morphnormal_vertex:ay,morphtarget_pars_vertex:oy,morphtarget_vertex:ly,normal_fragment_begin:cy,normal_fragment_maps:uy,normal_pars_fragment:hy,normal_pars_vertex:dy,normal_vertex:fy,normalmap_pars_fragment:py,clearcoat_normal_fragment_begin:my,clearcoat_normal_fragment_maps:gy,clearcoat_pars_fragment:yy,iridescence_pars_fragment:xy,opaque_fragment:_y,packing:vy,premultiplied_alpha_fragment:by,project_vertex:My,dithering_fragment:Sy,dithering_pars_fragment:wy,roughnessmap_fragment:Ty,roughnessmap_pars_fragment:Ay,shadowmap_pars_fragment:Ey,shadowmap_pars_vertex:Ry,shadowmap_vertex:Cy,shadowmask_pars_fragment:Iy,skinbase_vertex:Py,skinning_pars_vertex:Ly,skinning_vertex:Ny,skinnormal_vertex:Dy,specularmap_fragment:Uy,specularmap_pars_fragment:Oy,tonemapping_fragment:zy,tonemapping_pars_fragment:Fy,transmission_fragment:By,transmission_pars_fragment:ky,uv_pars_fragment:Gy,uv_pars_vertex:Vy,uv_vertex:Hy,worldpos_vertex:Wy,background_vert:Xy,background_frag:$y,backgroundCube_vert:qy,backgroundCube_frag:Yy,cube_vert:Zy,cube_frag:Ky,depth_vert:Jy,depth_frag:jy,distance_vert:Qy,distance_frag:ex,equirect_vert:tx,equirect_frag:nx,linedashed_vert:ix,linedashed_frag:sx,meshbasic_vert:rx,meshbasic_frag:ax,meshlambert_vert:ox,meshlambert_frag:lx,meshmatcap_vert:cx,meshmatcap_frag:ux,meshnormal_vert:hx,meshnormal_frag:dx,meshphong_vert:fx,meshphong_frag:px,meshphysical_vert:mx,meshphysical_frag:gx,meshtoon_vert:yx,meshtoon_frag:xx,points_vert:_x,points_frag:vx,shadow_vert:bx,shadow_frag:Mx,sprite_vert:Sx,sprite_frag:wx},Aa=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new na(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Bi(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:ys});r.uniforms.tEquirect.value=t;let a=new Ct(s,r),l=t.minFilter;return t.minFilter===ei&&(t.minFilter=Ht),new mr(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},$l=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new mr(1,10,null),this._boxMesh=new Ct(new Bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Si||e.mapping===ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=hp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=up(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=up(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ql(i,e,t){return new Aa(i,{minFilter:ei,generateMipmaps:e,type:En,colorSpace:cn,depthBuffer:t})}function Sr(i,e,t){return new Dn({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:fn,blending:ys,depthTest:!1,depthWrite:!1})}function up(i){return Sr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function hp(i){return Sr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tx=256,dp=256,Ax=512,qu=class{constructor(e){this._cubeMapGenerator=new $l(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Sa(6/r),16),Tx),l=Math.min(2*a,dp),o=2/l,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ql(a,!1,!1),n.texture.minFilter=Ht);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ex());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/l),d.sourceSize.value=l,d.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Si||e.mapping===ki?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Sa(s),dp),Ax);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ql(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ex(){return Sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ne={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},si={basic:{uniforms:rn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:rn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:rn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:rn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:rn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ze(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:rn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:rn([Ne.points,Ne.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:rn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:rn([Ne.common,Ne.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:rn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:rn([Ne.sprite,Ne.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:rn([Ne.common,Ne.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:rn([Ne.lights,Ne.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};si.physical={uniforms:rn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Wl={r:0,b:0,g:0},Rx=new Qe,Lp=new it;Lp.set(-1,0,0,0,1,0,0,0,1);function Cx(i,e,t,n,s,r){let a=new Ze(0),l=s===!0?0:1,o,c,u=null,h=0,d=null,f=new WeakMap,p=null;function x(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let y=b.mapping;(y===Si||y===ki||y===vs||y===pa)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(A):b=e.get(b)}return b}function m(A){let b=A.background,y=f.get(A);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},f.set(A,y));let w=A.backgroundBlurriness;if(y.texture!==b||y.version!==b.pmremVersion||y.blurriness!==w){let N=b.image;if(!(N&&(b.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;p===null&&(p=new qu(i)),y.renderTarget=p.fromTexture(b,w,y.renderTarget),y.texture!==b&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),b.addEventListener("dispose",y.onTextureDispose),y.texture=b),y.version=b.pmremVersion,y.blurriness=w}return y.renderTarget.texture}function g(A){let b=!1,y=x(A);y===null?S(a,l):y&&y.isColor&&(S(y,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(A,b){let y=x(b);y&&y.isCubeTexture?(c===void 0&&(c=new Ct(new Bi(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Ss(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,N,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lp),c.material.toneMapped=ct.getTransfer(y.colorSpace)!==bt,(u!==y||h!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(o===void 0&&(o=new Ct(new yi(2,2),new Dn({name:"BackgroundMaterial",uniforms:Ss(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=y,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.toneMapped=ct.getTransfer(y.colorSpace)!==bt,y.matrixAutoUpdate===!0&&y.updateMatrix(),o.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||d!==i.toneMapping)&&(o.material.needsUpdate=!0,u=y,h=y.version,d=i.toneMapping),o.layers.enableAll(),A.unshift(o,o.geometry,o.material,0,0,null))}function S(A,b){A.getRGB(Wl,Ou(i)),t.buffers.color.setClear(Wl.r,Wl.g,Wl.b,b,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),l=b,S(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,S(a,l)},render:g,addToRenderList:_,dispose:T}}function Ix(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function l(k,W,B,Z,$){let ee=!1,X=h(k,Z,B,W);r!==X&&(r=X,c(r.object)),ee=f(k,Z,B,$),ee&&p(k,Z,B,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(ee||a)&&(a=!1,T(k,W,B,Z),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function o(){return i.createVertexArray()}function c(k){return i.bindVertexArray(k)}function u(k){return i.deleteVertexArray(k)}function h(k,W,B,Z){let $=Z.wireframe===!0,ee=n[W.id];ee===void 0&&(ee={},n[W.id]=ee);let X=k.isInstancedMesh===!0?k.id:0,ne=ee[X];ne===void 0&&(ne={},ee[X]=ne);let z=ne[B.id];z===void 0&&(z={},ne[B.id]=z);let J=z[$];return J===void 0&&(J=d(o()),z[$]=J),J}function d(k){let W=[],B=[],Z=[];for(let $=0;$<t;$++)W[$]=0,B[$]=0,Z[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:B,attributeDivisors:Z,object:k,attributes:{},index:null}}function f(k,W,B,Z){let $=r.attributes,ee=W.attributes,X=0,ne=B.getAttributes();for(let z in ne)if(ne[z].location>=0){let pe=$[z],P=ee[z];if(P===void 0&&(z==="instanceMatrix"&&k.instanceMatrix&&(P=k.instanceMatrix),z==="instanceColor"&&k.instanceColor&&(P=k.instanceColor)),pe===void 0||pe.attribute!==P||P&&pe.data!==P.data)return!0;X++}return r.attributesNum!==X||r.index!==Z}function p(k,W,B,Z){let $={},ee=W.attributes,X=0,ne=B.getAttributes();for(let z in ne)if(ne[z].location>=0){let pe=ee[z];pe===void 0&&(z==="instanceMatrix"&&k.instanceMatrix&&(pe=k.instanceMatrix),z==="instanceColor"&&k.instanceColor&&(pe=k.instanceColor));let P={};P.attribute=pe,pe&&pe.data&&(P.data=pe.data),$[z]=P,X++}r.attributes=$,r.attributesNum=X,r.index=Z}function x(){let k=r.newAttributes;for(let W=0,B=k.length;W<B;W++)k[W]=0}function m(k){g(k,0)}function g(k,W){let B=r.newAttributes,Z=r.enabledAttributes,$=r.attributeDivisors;B[k]=1,Z[k]===0&&(i.enableVertexAttribArray(k),Z[k]=1),$[k]!==W&&(i.vertexAttribDivisor(k,W),$[k]=W)}function _(){let k=r.newAttributes,W=r.enabledAttributes;for(let B=0,Z=W.length;B<Z;B++)W[B]!==k[B]&&(i.disableVertexAttribArray(B),W[B]=0)}function S(k,W,B,Z,$,ee,X){X===!0?i.vertexAttribIPointer(k,W,B,$,ee):i.vertexAttribPointer(k,W,B,Z,$,ee)}function T(k,W,B,Z){x();let $=Z.attributes,ee=B.getAttributes(),X=W.defaultAttributeValues;for(let ne in ee){let z=ee[ne];if(z.location>=0){let J=$[ne];if(J===void 0&&(ne==="instanceMatrix"&&k.instanceMatrix&&(J=k.instanceMatrix),ne==="instanceColor"&&k.instanceColor&&(J=k.instanceColor)),J!==void 0){let pe=J.normalized,P=J.itemSize,ue=e.get(J);if(ue===void 0)continue;let V=ue.buffer,ae=ue.type,D=ue.bytesPerElement,q=ae===i.INT||ae===i.UNSIGNED_INT||J.gpuType===sl;if(J.isInterleavedBufferAttribute){let oe=J.data,Se=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,We=J.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Re=0;Re<z.locationSize;Re++)g(z.location+Re,oe.meshPerAttribute);k.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Re=0;Re<z.locationSize;Re++)m(z.location+Re);i.bindBuffer(i.ARRAY_BUFFER,V);for(let Re=0;Re<z.locationSize;Re++)S(z.location+Re,P/z.locationSize,ae,pe,Se*D,(We+P/z.locationSize*Re)*D,q)}else{if(J.isInstancedBufferAttribute){for(let oe=0;oe<z.locationSize;oe++)g(z.location+oe,J.meshPerAttribute);k.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let oe=0;oe<z.locationSize;oe++)m(z.location+oe);i.bindBuffer(i.ARRAY_BUFFER,V);for(let oe=0;oe<z.locationSize;oe++)S(z.location+oe,P/z.locationSize,ae,pe,P*D,P/z.locationSize*oe*D,q)}}else if(X!==void 0){let pe=X[ne];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(z.location,pe);break;case 3:i.vertexAttrib3fv(z.location,pe);break;case 4:i.vertexAttrib4fv(z.location,pe);break;default:i.vertexAttrib1fv(z.location,pe)}}}}_()}function A(){N();for(let k in n){let W=n[k];for(let B in W){let Z=W[B];for(let $ in Z){let ee=Z[$];for(let X in ee)u(ee[X].object),delete ee[X];delete Z[$]}}delete n[k]}}function b(k){if(n[k.id]===void 0)return;let W=n[k.id];for(let B in W){let Z=W[B];for(let $ in Z){let ee=Z[$];for(let X in ee)u(ee[X].object),delete ee[X];delete Z[$]}}delete n[k.id]}function y(k){for(let W in n){let B=n[W];for(let Z in B){let $=B[Z];if($[k.id]===void 0)continue;let ee=$[k.id];for(let X in ee)u(ee[X].object),delete ee[X];delete $[k.id]}}}function w(k){for(let W in n){let B=n[W],Z=k.isInstancedMesh===!0?k.id:0,$=B[Z];if($!==void 0){for(let ee in $){let X=$[ee];for(let ne in X)u(X[ne].object),delete X[ne];delete $[ee]}delete B[Z],Object.keys(B).length===0&&delete n[W]}}}function N(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:N,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Px(i,e,t){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),t.update(c,n,1)}function a(o,c,u){u!==0&&(i.drawArraysInstanced(n,o,c,u),t.update(c,n,u))}function l(o,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Lx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==_n&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(y){let w=y===En&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==xn&&y!==Zt&&!w&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=o(c);u!==c&&($e("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:T,maxSamples:A,samples:b}}function Nx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ln,l=new it,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let _=r?0:n,S=_*4,T=g.clippingState||null;o.value=T,T=u(p,d,S,f);for(let A=0;A!==S;++A)T[A]=t[A];g.clippingState=T,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=o.value,p!==!0||m===null){let g=f+x*4,_=d.matrixWorldInverse;l.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,T=f;S!==x;++S,T+=4)a.copy(h[S]).applyMatrix4(_,l),a.normal.toArray(m,T),m[T+3]=a.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var fp=256,Dx=3,Ux=20,Np=256,Dp=16,Ox=3,zx=new G,Fx=new Ze,Mr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $l(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=zx}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=o.autoClear,d=o.autoClearColor,f=o.autoClearDepth,p=o.autoClearStencil,x=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(e.background=o.getClearColor(Fx));let m=new mr(n,s,u);return m.position.copy(l),m.update(o,e),o.autoClear=h,o.autoClearColor=d,o.autoClearDepth=f,o.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fp,Sa(e))}_fromTexture(e,t){e.mapping===Si||e.mapping===ki?this._setSize(e.image.length===0?fp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ql(e,!1,!1),n=Math.log2(e)-Dx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ql(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Bx(),this._integrationMaterial=kx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Dp);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-Ox)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(Np*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Gx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Bx(){return Sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Np}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function kx(){return Sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Gx(){return Sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ux}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Vx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===vs||f===pa)if(e.has(d)){let p=e.get(d).texture;return l(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Aa(p.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),l(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===vs||f===pa,x=f===Si||f===ki;if(p||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Mr(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||x&&_&&o(_)?(n===null&&(n=new Mr(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function l(d,f){return f===vs?d.mapping=Si:f===pa&&(d.mapping=ki),d}function o(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Hx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Nn("WebGLRenderer: "+n+" extension not supported."),s}}}function Wx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function l(p){o(p.target)}function o(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",l),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",l),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.count:m.count-1,S=m.count>=65535?or:ar,T=new S(Math.ceil(_/3)*6,1),A=T.array;if(x!==null){let y=x.array;g=x.version;for(let w=0,N=0;w<_;w+=3){let R=y[w+0],k=y[w+1],W=y[w+2];A[N++]=R,A[N++]=k,A[N++]=k,A[N++]=W,A[N++]=W,A[N++]=R}}else{g=m.version;for(let y=0,w=0;y<_;y+=3){let N=y+0,R=y+1,k=y+2;A[w++]=N,A[w++]=R,A[w++]=R,A[w++]=k,A[w++]=k,A[w++]=N}}T.version=g;let b=r.get(p);b&&e.remove(b),r.set(p,T)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&o(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Xx(i,e,t){let n;function s(h){n=h}let r,a;function l(h){r=h.type,a=h.bytesPerElement}function o(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function $x(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function qx(i,e,t){let n=new WeakMap,s=new pt;function r(a,l,o){let c=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(l);if(d===void 0||d.count!==h){let N=function(){y.dispose(),n.delete(l),l.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let f=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let T=l.attributes.position.count*S,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let b=new Float32Array(T*A*4*h),y=new Zr(b,T,A,h);y.type=Zt,y.needsUpdate=!0;let w=S*4;for(let R=0;R<h;R++){let k=m[R],W=g[R],B=_[R],Z=T*A*4*R;for(let $=0;$<k.count;$++){let ee=$*w;f===!0&&(s.fromBufferAttribute(k,$),b[Z+ee+0]=s.x,b[Z+ee+1]=s.y,b[Z+ee+2]=s.z,b[Z+ee+3]=0),p===!0&&(s.fromBufferAttribute(W,$),b[Z+ee+4]=s.x,b[Z+ee+5]=s.y,b[Z+ee+6]=s.z,b[Z+ee+7]=0),x===!0&&(s.fromBufferAttribute(B,$),b[Z+ee+8]=s.x,b[Z+ee+9]=s.y,b[Z+ee+10]=s.z,b[Z+ee+11]=B.itemSize===4?s.w:1)}}d={count:h,texture:y,size:new je(T,A)},n.set(l,d),l.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=l.morphTargetsRelative?1:1-f;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Yx(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function l(){r=new WeakMap}function o(c){let u=c.target;u.removeEventListener("dispose",o),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:l}}var Zx={[fu]:"LINEAR_TONE_MAPPING",[pu]:"REINHARD_TONE_MAPPING",[mu]:"CINEON_TONE_MAPPING",[gu]:"ACES_FILMIC_TONE_MAPPING",[xu]:"AGX_TONE_MAPPING",[_u]:"NEUTRAL_TONE_MAPPING",[yu]:"CUSTOM_TONE_MAPPING"};function Kx(i,e,t,n,s,r){let a=new un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,u=new tn;u.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new kt([0,2,0,0,2,0],2));let h=new Xo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ct(u,h),f=new ps(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,S=[],T=!1,A=performance.now();this.setSize=function(b,y){a.setSize(b,y),l!==null&&l.setSize(b,y),o!==null&&o.setSize(b,y);for(let w=0;w<S.length;w++){let N=S[w];N.setSize&&N.setSize(b,y)}},this.setEffects=function(b){S=b,T=S.length>0&&S[0].isRenderPass===!0;let y=a.width,w=a.height;S.length>0&&l===null&&(l=new un(y,w,{type:En,depthBuffer:!1,stencilBuffer:!1}),o=new un(y,w,{type:En,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&S.some(R=>R.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new gi(y,w),r===!0&&(c.format=ti,c.type=bs)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let R=0;R<S.length;R++){let k=S[R];k.setSize&&k.setSize(y,w),N&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(b,y){if(m||b.toneMapping===Qn&&S.length===0)return!1;if(_=y,y!==null){let w=y.width,N=y.height;(a.width!==w||a.height!==N)&&this.setSize(w,N)}return T===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Qn,!0},this.hasRenderPass=function(){return T},this.end=function(b){b.toneMapping=g,m=!0;let y=performance.now(),w=(y-A)/1e3;A=y;let N=a,R=l;for(let k=0;k<S.length;k++){let W=S[k];W.enabled!==!1&&(W.render(b,R,N,w),W.needsSwap!==!1&&(N=R,R=R===l?o:l))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,h.defines={},ct.getTransfer(p)===bt&&(h.defines.SRGB_TRANSFER="");let k=Zx[x];k&&(h.defines[k]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=N.texture,b.setRenderTarget(_),b.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Up=new Ot,Op=new gi(1,1),zp=new sa(1),Fp=new Zr,Bp=new Go,kp=new na,pp=[],mp=[],gp=new Float32Array(16),yp=new Float32Array(9),xp=new Float32Array(4);function wr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=pp[s];if(r===void 0&&(r=new Float32Array(s),pp[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Zl(i,e){let t=mp[e];t===void 0&&(t=new Int32Array(e),mp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Jx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function e1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function t1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;xp.set(n),i.uniformMatrix2fv(this.addr,!1,xp),Xt(t,n)}}function n1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;yp.set(n),i.uniformMatrix3fv(this.addr,!1,yp),Xt(t,n)}}function i1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;gp.set(n),i.uniformMatrix4fv(this.addr,!1,gp),Xt(t,n)}}function s1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function r1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function a1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function o1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function l1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function c1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function u1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function h1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function Kl(i){return i.version===0&&(i.compareFunction=Iu,i.needsUpdate=!0),i}function d1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Kl(Op):r=Up,t.setTexture2D(e||r,s)}function f1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bp,s)}function p1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Kl(zp):r=kp,t.setTextureCube(e||r,s)}function m1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Fp,s)}function g1(i){switch(i){case 5126:return Jx;case 35664:return jx;case 35665:return Qx;case 35666:return e1;case 35674:return t1;case 35675:return n1;case 35676:return i1;case 5124:case 35670:return s1;case 35667:case 35671:return r1;case 35668:case 35672:return a1;case 35669:case 35673:return o1;case 5125:return l1;case 36294:return c1;case 36295:return u1;case 36296:return h1;case 35678:case 36198:case 36298:case 36306:case 35682:return d1;case 35679:case 36299:case 36307:return f1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return m1}}function y1(i,e){i.uniform1fv(this.addr,e)}function x1(i,e){let t=wr(e,this.size,2);i.uniform2fv(this.addr,t)}function _1(i,e){let t=wr(e,this.size,3);i.uniform3fv(this.addr,t)}function v1(i,e){let t=wr(e,this.size,4);i.uniform4fv(this.addr,t)}function b1(i,e){let t=wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function M1(i,e){let t=wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function S1(i,e){let t=wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function w1(i,e){i.uniform1iv(this.addr,e)}function T1(i,e){i.uniform2iv(this.addr,e)}function A1(i,e){i.uniform3iv(this.addr,e)}function E1(i,e){i.uniform4iv(this.addr,e)}function R1(i,e){i.uniform1uiv(this.addr,e)}function C1(i,e){i.uniform2uiv(this.addr,e)}function I1(i,e){i.uniform3uiv(this.addr,e)}function P1(i,e){i.uniform4uiv(this.addr,e)}function L1(i,e,t){let n=this.cache,s=e.length,r=Zl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Kl(Op):a=Up;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function N1(i,e,t){let n=this.cache,s=e.length,r=Zl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Bp,r[a])}function D1(i,e,t){let n=this.cache,s=e.length,r=Zl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Kl(zp):a=kp;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function U1(i,e,t){let n=this.cache,s=e.length,r=Zl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Fp,r[a])}function O1(i){switch(i){case 5126:return y1;case 35664:return x1;case 35665:return _1;case 35666:return v1;case 35674:return b1;case 35675:return M1;case 35676:return S1;case 5124:case 35670:return w1;case 35667:case 35671:return T1;case 35668:case 35672:return A1;case 35669:case 35673:return E1;case 5125:return R1;case 36294:return C1;case 36295:return I1;case 36296:return P1;case 35678:case 36198:case 36298:case 36306:case 35682:return L1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return D1;case 36289:case 36303:case 36311:case 36292:return U1}}var Yu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g1(t.type)}},Zu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=O1(t.type)}},Ku=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Xu=/(\w+)(\])?(\[|\.)?/g;function _p(i,e){i.seq.push(e),i.map[e.id]=e}function z1(i,e,t){let n=i.name,s=n.length;for(Xu.lastIndex=0;;){let r=Xu.exec(n),a=Xu.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){_p(t,c===void 0?new Yu(l,i,e):new Zu(l,i,e));break}else{let h=t.map[l];h===void 0&&(h=new Ku(l),_p(t,h)),t=h}}}var br=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);z1(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function vp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var F1=37297,B1=0;function k1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var bp=new it;function G1(i){ct._getMatrix(bp,ct.workingColorSpace,i);let e=`mat3( ${bp.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case qr:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Mp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+k1(i.getShaderSource(e),l)}else return r}function V1(i,e){let t=G1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var H1={[fu]:"Linear",[pu]:"Reinhard",[mu]:"Cineon",[gu]:"ACESFilmic",[xu]:"AgX",[_u]:"Neutral",[yu]:"Custom"};function W1(i,e){let t=H1[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xl=new G;function X1(){ct.getLuminanceCoefficients(Xl);let i=Xl.x.toFixed(4),e=Xl.y.toFixed(4),t=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function q1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Y1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Ta(i){return i!==""}function Sp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Z1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ju(i){return i.replace(Z1,K1)}function K1(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ju(t)}var J1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tp(i){return i.replace(J1,j1)}function j1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ap(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Q1={[fa]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};function e_(i){return Q1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var t_={[ki]:"ENVMAP_MODE_REFRACTION"};function n_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":t_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var i_={[du]:"ENVMAP_BLENDING_MULTIPLY",[Wf]:"ENVMAP_BLENDING_MIX",[Xf]:"ENVMAP_BLENDING_ADD"};function s_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":i_[i.combine]||"ENVMAP_BLENDING_NONE"}function r_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=e_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=n_(t),h=s_(t),d=$1(t),f=q1(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ta).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ta).join(`
`),m.length>0&&(m+=`
`)):(x=[Ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),m=[Ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?lt.tonemapping_pars_fragment:"",t.toneMapping!==Qn?W1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,V1("linearToOutputTexel",t.outputColorSpace),X1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),a=Ju(a),a=Sp(a,t),a=wp(a,t),l=Ju(l),l=Sp(l,t),l=wp(l,t),a=Tp(a),l=Tp(l),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+a,S=g+m+l,T=vp(s,s.VERTEX_SHADER,_),A=vp(s,s.FRAGMENT_SHADER,S);s.attachShader(p,T),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(R){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(p)||"",W=s.getShaderInfoLog(T)||"",B=s.getShaderInfoLog(A)||"",Z=k.trim(),$=W.trim(),ee=B.trim(),X=!0,ne=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,T,A);else{let z=Mp(s,T,"vertex"),J=Mp(s,A,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+Z+`
`+z+`
`+J)}else Z!==""?$e("WebGLProgram: Program Info Log:",Z):($===""||ee==="")&&(ne=!1);ne&&(R.diagnostics={runnable:X,programLog:Z,vertexShader:{log:$,prefix:x},fragmentShader:{log:ee,prefix:m}})}s.deleteShader(T),s.deleteShader(A),y=new br(s,p),w=Y1(s,p)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,F1)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=B1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=A,this}var a_=0,ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Qu(e),t.set(e,n)),n}},Qu=class{constructor(e){this.id=a_++,this.code=e,this.usedTimes=0}};function o_(i){return i===Gi||i===va||i===ba}function l_(i,e,t,n,s,r){let a=new ir,l=new ju,o=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return o.add(y),y===0?"uv":`uv${y}`}function p(y,w,N,R,k,W){let B=R.fog,Z=k.geometry,$=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,ee=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,X=e.get(y.envMap||$,ee),ne=d[y.type],z=n.precision;y.precision!==null&&(z=n.getMaxPrecision(y.precision),z!==y.precision&&$e("WebGLProgram.getParameters:",y.precision,"not supported, using",z,"instead."));let J=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,pe=J!==void 0?J.length:0,P=0;Z.morphAttributes.position!==void 0&&(P=1),Z.morphAttributes.normal!==void 0&&(P=2),Z.morphAttributes.color!==void 0&&(P=3);let ue,V,ae,D;if(ne){let Pe=si[ne];ue=Pe.vertexShader,V=Pe.fragmentShader}else{ue=y.vertexShader,V=y.fragmentShader;let Pe=l.getVertexShaderStage(y),at=l.getFragmentShaderStage(y);l.update(y,Pe,at),ae=Pe.id,D=at.id}let q=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),Se=k.isInstancedMesh===!0,We=k.isBatchedMesh===!0,Re=!!y.map,qe=!!y.matcap,Ge=!!X,O=Ge&&X.isPMREMTexture===!0,he=!!y.aoMap,_e=!!y.lightMap,Q=!!y.bumpMap&&y.wireframe===!1,U=!!y.normalMap,de=!!y.displacementMap,I=!!y.emissiveMap,H=!!y.metalnessMap,le=!!y.roughnessMap,be=y.anisotropy>0,C=y.clearcoat>0,Le=y.diffuseRoughness>0,De=y.dispersion>0,mt=y.retroreflectivity>0,ve=y.iridescence>0,nt=y.sheen>0,ze=y.transmission>0,Ye=be&&!!y.anisotropyMap,E=C&&!!y.clearcoatMap,v=C&&!!y.clearcoatNormalMap,Y=C&&!!y.clearcoatRoughnessMap,me=Le&&!!y.diffuseRoughnessMap,ce=ve&&!!y.iridescenceMap,xe=ve&&!!y.iridescenceThicknessMap,we=nt&&!!y.sheenColorMap,ie=nt&&!!y.sheenRoughnessMap,se=!!y.specularMap,Te=!!y.specularColorMap,Fe=!!y.specularIntensityMap,L=ze&&!!y.transmissionMap,re=ze&&!!y.thicknessMap,ge=!!y.gradientMap,Me=!!y.alphaMap,Ce=y.alphaTest>0,Ie=!!y.alphaHash,et=!!y.extensions,ye=Qn;y.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(ye=i.toneMapping);let rt=O?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Xe={shaderID:ne,shaderType:y.type,shaderName:y.name,vertexShader:ue,fragmentShader:V,defines:y.defines,customVertexShaderID:ae,customFragmentShaderID:D,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:z,batching:We,batchingColor:We&&k._colorsTexture!==null,instancing:Se,instancingColor:Se&&k.instanceColor!==null,instancingMorph:Se&&k.morphTexture!==null,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Re,matcap:qe,envMap:Ge,envMapMode:Ge&&X.mapping,envMapPMREM:O,envMapMaxLod:O?rt.length-1:null,envMapSize:O?rt[0].width:null,aoMap:he,lightMap:_e,bumpMap:Q,normalMap:U,displacementMap:de,emissiveMap:I,normalMapObjectSpace:U&&y.normalMapType===Zf,normalMapTangentSpace:U&&y.normalMapType===Gl,packedNormalMap:U&&y.normalMapType===Gl&&o_(y.normalMap.format),metalnessMap:H,roughnessMap:le,anisotropy:be,anisotropyMap:Ye,clearcoat:C,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:Y,diffuseRoughness:Le,diffuseRoughnessMap:me,dispersion:De,retroreflection:mt,iridescence:ve,iridescenceMap:ce,iridescenceThicknessMap:xe,sheen:nt,sheenColorMap:we,sheenRoughnessMap:ie,specularMap:se,specularColorMap:Te,specularIntensityMap:Fe,transmission:ze,transmissionMap:L,thicknessMap:re,gradientMap:ge,opaque:y.transparent===!1&&y.blending===yr&&y.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ce,alphaHash:Ie,combine:y.combine,mapUv:Re&&f(y.map.channel),aoMapUv:he&&f(y.aoMap.channel),lightMapUv:_e&&f(y.lightMap.channel),bumpMapUv:Q&&f(y.bumpMap.channel),normalMapUv:U&&f(y.normalMap.channel),displacementMapUv:de&&f(y.displacementMap.channel),emissiveMapUv:I&&f(y.emissiveMap.channel),metalnessMapUv:H&&f(y.metalnessMap.channel),roughnessMapUv:le&&f(y.roughnessMap.channel),anisotropyMapUv:Ye&&f(y.anisotropyMap.channel),clearcoatMapUv:E&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:we&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:ie&&f(y.sheenRoughnessMap.channel),specularMapUv:se&&f(y.specularMap.channel),specularColorMapUv:Te&&f(y.specularColorMap.channel),specularIntensityMapUv:Fe&&f(y.specularIntensityMap.channel),transmissionMapUv:L&&f(y.transmissionMap.channel),thicknessMapUv:re&&f(y.thicknessMap.channel),alphaMapUv:Me&&f(y.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(U||be),vertexNormals:!!Z.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Z.attributes.uv&&(Re||Me),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||Z.attributes.normal===void 0&&U===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:oe,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:P,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:Re&&y.map.isVideoTexture===!0&&ct.getTransfer(y.map.colorSpace)===bt,decodeVideoTextureEmissive:I&&y.emissiveMap.isVideoTexture===!0&&ct.getTransfer(y.emissiveMap.colorSpace)===bt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===sn,flipSided:y.side===fn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:et&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&y.extensions.multiDraw===!0||We)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Xe.vertexUv1s=o.has(1),Xe.vertexUv2s=o.has(2),Xe.vertexUv3s=o.has(3),o.clear(),Xe}function x(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)w.push(N),w.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(m(w,y),g(w,y)),w.push(y.customProgramCacheKey),w.join()}function m(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function g(y,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function _(y){let w=d[y.type],N;if(w){let R=si[w];N=Hl.clone(R.uniforms)}else N=y.uniforms;return N}function S(y,w){let N=u.get(w);return N!==void 0?++N.usedTimes:(N=new r_(i,w,y,s),c.push(N),u.set(w,N)),N}function T(y){if(--y.usedTimes===0){let w=c.indexOf(y);c[w]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function A(y){l.remove(y)}function b(){l.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:S,releaseProgram:T,releaseShaderCache:A,programs:c,dispose:b}}function c_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function u_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ep(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Rp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function l(d,f,p,x,m,g){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=a(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=m,_.group=g),e++,_}function o(d,f,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let S=l(d,f,p,x,m,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):t.push(S)}function c(d,f,p,x,m,g){let _=l(d,f,p,x,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function u(d,f){t.length>1&&t.sort(d||u_),n.length>1&&n.sort(f||Ep),s.length>1&&s.sort(f||Ep)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:u}}function h_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Rp,i.set(n,[a])):s>=r.length?(a=new Rp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function d_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Ze};break;case"SpotLight":t={position:new G,direction:new G,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function f_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var p_=0;function m_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function g_(i){let e=new d_,t=f_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Qe,a=new Qe;function l(c){let u=0,h=0,d=0,f=0,p=0,x=0,m=0,g=0,_=0,S=0,T=0,A=0,b=0,y=0,w=0,N=0;c.sort(m_);for(let k=0,W=c.length;k<W;k++){let B=c[k],Z=B.color,$=B.intensity,ee=B.distance,X=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Gi?X=B.shadow.map.texture:X=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)u+=Z.r*$,h+=Z.g*$,d+=Z.b*$;else if(B.isSunLight){let ne=e.get(B);if(ne.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let z=B.shadow,J=t.get(B);J.shadowIntensity=z.intensity,J.shadowBias=z.bias,J.shadowNormalBias=z.normalBias,J.shadowRadius=z.radius,J.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[p]=J,n.sunShadowMap[p]=X;let pe=z.getViewportCount();for(let P=0;P<pe;P++)n.sunShadowMatrix[x+P]=z.getMatrix(P),n.sunShadowCascade[x+P]=z._cascadeData[P];x+=pe,p++}n.sun[f]=ne,f++}else if(B.isDirectionalLight){let ne=e.get(B);if(ne.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let z=B.shadow,J=t.get(B);J.shadowIntensity=z.intensity,J.shadowBias=z.bias,J.shadowNormalBias=z.normalBias,J.shadowRadius=z.radius,J.shadowMapSize=z.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=B.shadow.matrix,A++}n.directional[m]=ne,m++}else if(B.isSpotLight){let ne=e.get(B);ne.position.setFromMatrixPosition(B.matrixWorld),ne.color.copy(Z).multiplyScalar($),ne.distance=ee,ne.coneCos=Math.cos(B.angle),ne.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),ne.decay=B.decay,n.spot[_]=ne;let z=B.shadow;if(B.map&&(n.spotLightMap[w]=B.map,w++,z.updateMatrices(B),B.castShadow&&N++),n.spotLightMatrix[_]=z.matrix,B.castShadow){let J=t.get(B);J.shadowIntensity=z.intensity,J.shadowBias=z.bias,J.shadowNormalBias=z.normalBias,J.shadowRadius=z.radius,J.shadowMapSize=z.mapSize,n.spotShadow[_]=J,n.spotShadowMap[_]=X,y++}_++}else if(B.isRectAreaLight){let ne=e.get(B);ne.color.copy(Z).multiplyScalar($),ne.halfWidth.set(B.width*.5,0,0),ne.halfHeight.set(0,B.height*.5,0),n.rectArea[S]=ne,S++}else if(B.isPointLight){let ne=e.get(B);if(ne.color.copy(B.color).multiplyScalar(B.intensity),ne.distance=B.distance,ne.decay=B.decay,B.castShadow){let z=B.shadow,J=t.get(B);J.shadowIntensity=z.intensity,J.shadowBias=z.bias,J.shadowNormalBias=z.normalBias,J.shadowRadius=z.radius,J.shadowMapSize=z.mapSize,J.shadowCameraNear=z.camera.near,J.shadowCameraFar=z.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=B.shadow.matrix,b++}n.point[g]=ne,g++}else if(B.isHemisphereLight){let ne=e.get(B);ne.skyColor.copy(B.color).multiplyScalar($),ne.groundColor.copy(B.groundColor).multiplyScalar($),n.hemi[T]=ne,T++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==S||R.hemiLength!==T||R.numSunShadows!==p||R.numDirectionalShadows!==A||R.numPointShadows!==b||R.numSpotShadows!==y||R.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=S,n.point.length=g,n.hemi.length=T,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+w-N,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=N,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=_,R.rectAreaLength=S,R.hemiLength=T,R.numSunShadows=p,R.numDirectionalShadows=A,R.numPointShadows=b,R.numSpotShadows=y,R.numSpotMaps=w,n.version=p_++)}function o(c,u){let h=0,d=0,f=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let T=c[_];if(T.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(g),h++}else if(T.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(T.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(T.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(T.width*.5,0,0),A.halfHeight.set(0,T.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(T.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(g),f++}else if(T.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:l,setupView:o,state:n}}function Cp(i){let e=new g_(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function l(h){n.push(h)}function o(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function y_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Cp(i),e.set(s,[l])):r>=a.length?(l=new Cp(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var x_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,__=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,v_=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],b_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Ip=new Qe,wa=new G,$u=new G;function M_(i,e,t){let n=new Fi,s=new je,r=new je,a=new pt,l=new $o,o=new qo,c={},u=t.maxTextureSize,h={[An]:fn,[fn]:An,[sn]:sn},d=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:x_,fragmentShader:__}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new tn;p.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ct(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fa;let g=this.type;this.render=function(b,y,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Tf&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fa);let N=i.getRenderTarget(),R=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),W=i.state;W.setBlending(ys),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let B=g!==this.type;B&&y.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach($=>$.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,$=b.length;Z<$;Z++){let ee=b[Z],X=ee.shadow;if(X===void 0){$e("WebGLShadowMap:",ee,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ne=X.getFrameExtents();s.multiply(ne),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ne.x),s.x=r.x*ne.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ne.y),s.y=r.y*ne.y,X.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=z,X.map===null||B===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===gr){if(ee.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new un(s.x,s.y,{format:Gi,type:En,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),X.map.texture.name=ee.name+".shadowMap",X.map.depthTexture=new gi(s.x,s.y,Zt),X.map.depthTexture.name=ee.name+".shadowMapDepth",X.map.depthTexture.format=Yn,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Tt,X.map.depthTexture.magFilter=Tt}else ee.isPointLight?(X.map=new Aa(s.x),X.map.depthTexture=new sa(s.x,Hn)):(X.map=new un(s.x,s.y),X.map.depthTexture=new gi(s.x,s.y,Hn)),X.map.depthTexture.name=ee.name+".shadowMap",X.map.depthTexture.format=Yn,this.type===fa?(X.map.depthTexture.compareFunction=z?Cu:Ru,X.map.depthTexture.minFilter=Ht,X.map.depthTexture.magFilter=Ht):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Tt,X.map.depthTexture.magFilter=Tt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let J=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();ee.isPointLight!==!0&&X.updateMatrices(ee,w);let pe=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:w.layers;for(let P=0;P<J;P++){let ue=X.getCamera(P);if(ee.isPointLight){let V=X.camera,ae=X.matrix,D=ee.distance||V.far;D!==V.far&&(V.far=D,V.updateProjectionMatrix()),wa.setFromMatrixPosition(ee.matrixWorld),V.position.copy(wa),$u.copy(V.position),$u.add(v_[P]),V.up.copy(b_[P]),V.lookAt($u),V.updateMatrixWorld(),ae.makeTranslation(-wa.x,-wa.y,-wa.z),Ip.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Ip,V.coordinateSystem,V.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,P),i.clear();else{P===0&&(i.setRenderTarget(X.map),i.clear());let V=X.getViewport(P);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),W.viewport(a)}n=X.getFrustum(P),T(y,w,ue,ee,pe,this.type)}X.isPointLightShadow!==!0&&this.type===gr&&_(X,w),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(N,R,k)};function _(b,y){let w=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new un(s.x,s.y,{format:Gi,type:En}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(y,null,w,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(y,null,w,f,x,null)}function S(b,y,w,N){let R=null,k=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(k!==void 0)R=k;else if(R=w.isPointLight===!0?o:l,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let W=R.uuid,B=y.uuid,Z=c[W];Z===void 0&&(Z={},c[W]=Z);let $=Z[B];$===void 0&&($=R.clone(),Z[B]=$,y.addEventListener("dispose",A)),R=$}if(R.visible=y.visible,R.wireframe=y.wireframe,N===gr?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:h[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let W=i.properties.get(R);W.light=w}return R}function T(b,y,w,N,R,k){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&k===gr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let Z=e.update(b),$=b.material;if(Array.isArray($)){let ee=Z.groups;for(let X=0,ne=ee.length;X<ne;X++){let z=ee[X],J=$[z.materialIndex];if(J&&J.visible){let pe=S(b,J,N,k);b.onBeforeShadow(i,b,y,w,Z,pe,z),i.renderBufferDirect(w,null,Z,pe,b,z),b.onAfterShadow(i,b,y,w,Z,pe,z)}}}else if($.visible){let ee=S(b,$,N,k);b.onBeforeShadow(i,b,y,w,Z,ee,null),i.renderBufferDirect(w,null,Z,ee,b,null),b.onAfterShadow(i,b,y,w,Z,ee,null)}}let B=b.children;for(let Z=0,$=B.length;Z<$;Z++)T(B[Z],y,w,N,R,k)}function A(b){b.target.removeEventListener("dispose",A);for(let w in c){let N=c[w],R=b.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function S_(i,e){function t(){let L=!1,re=new pt,ge=null,Me=new pt(0,0,0,0);return{setMask:function(Ce){ge!==Ce&&!L&&(i.colorMask(Ce,Ce,Ce,Ce),ge=Ce)},setLocked:function(Ce){L=Ce},setClear:function(Ce,Ie,et,ye,rt){rt===!0&&(Ce*=ye,Ie*=ye,et*=ye),re.set(Ce,Ie,et,ye),Me.equals(re)===!1&&(i.clearColor(Ce,Ie,et,ye),Me.copy(re))},reset:function(){L=!1,ge=null,Me.set(-1,0,0,0)}}}function n(){let L=!1,re=!1,ge=null,Me=null,Ce=null;return{setReversed:function(Ie){if(re!==Ie){let et=e.get("EXT_clip_control");Ie?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),re=Ie;let ye=Ce;Ce=null,this.setClear(ye)}},getReversed:function(){return re},setTest:function(Ie){Ie?oe(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(Ie){ge!==Ie&&!L&&(i.depthMask(Ie),ge=Ie)},setFunc:function(Ie){if(re&&(Ie=rp[Ie]),Me!==Ie){switch(Ie){case Lo:i.depthFunc(i.NEVER);break;case No:i.depthFunc(i.ALWAYS);break;case Do:i.depthFunc(i.LESS);break;case Js:i.depthFunc(i.LEQUAL);break;case Uo:i.depthFunc(i.EQUAL);break;case Oo:i.depthFunc(i.GEQUAL);break;case zo:i.depthFunc(i.GREATER);break;case Fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=Ie}},setLocked:function(Ie){L=Ie},setClear:function(Ie){Ce!==Ie&&(Ce=Ie,re&&(Ie=1-Ie),i.clearDepth(Ie))},reset:function(){L=!1,ge=null,Me=null,Ce=null,re=!1}}}function s(){let L=!1,re=null,ge=null,Me=null,Ce=null,Ie=null,et=null,ye=null,rt=null;return{setTest:function(Xe){L||(Xe?oe(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(Xe){re!==Xe&&!L&&(i.stencilMask(Xe),re=Xe)},setFunc:function(Xe,Pe,at){(ge!==Xe||Me!==Pe||Ce!==at)&&(i.stencilFunc(Xe,Pe,at),ge=Xe,Me=Pe,Ce=at)},setOp:function(Xe,Pe,at){(Ie!==Xe||et!==Pe||ye!==at)&&(i.stencilOp(Xe,Pe,at),Ie=Xe,et=Pe,ye=at)},setLocked:function(Xe){L=Xe},setClear:function(Xe){rt!==Xe&&(i.clearStencil(Xe),rt=Xe)},reset:function(){L=!1,re=null,ge=null,Me=null,Ce=null,Ie=null,et=null,ye=null,rt=null}}}let r=new t,a=new n,l=new s,o={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,S=null,T=null,A=null,b=null,y=null,w=new Ze(0,0,0),N=0,R=!1,k=null,W=null,B=null,Z=null,$=null,ee=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ne=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(z)[1]),X=ne>=1):z.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),X=ne>=2);let J=null,pe={},P=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),V=new pt().fromArray(P),ae=new pt().fromArray(ue);function D(L,re,ge,Me){let Ce=new Uint8Array(4),Ie=i.createTexture();i.bindTexture(L,Ie),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<ge;et++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(re+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Ie}let q={};q[i.TEXTURE_2D]=D(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=D(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=D(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=D(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),oe(i.DEPTH_TEST),a.setFunc(Js),U(!1),de(ou),oe(i.CULL_FACE),_e(ys);function oe(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Se(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function We(L,re){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===re&&d[i.READ_FRAMEBUFFER]===re?!1:(i.bindFramebuffer(i.FRAMEBUFFER,re),d[i.DRAW_FRAMEBUFFER]=re,d[i.READ_FRAMEBUFFER]=re,!0):d[L]===re?!1:(i.bindFramebuffer(L,re),d[L]=re,!0)}function Re(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function qe(L,re){let ge=p,Me=!1;if(L){ge=f.get(re),ge===void 0&&(ge=[],f.set(re,ge));let Ce=L.textures;if(ge.length!==Ce.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let Ie=0,et=Ce.length;Ie<et;Ie++)ge[Ie]=i.COLOR_ATTACHMENT0+Ie;ge.length=Ce.length,Me=!0}}else ge[0]!==i.BACK&&(ge[0]=i.BACK,Me=!0);Me&&i.drawBuffers(ge)}function Ge(L){return x!==L?(i.useProgram(L),x=L,!0):!1}let O={[_s]:i.FUNC_ADD,[Ef]:i.FUNC_SUBTRACT,[Rf]:i.FUNC_REVERSE_SUBTRACT};O[Cf]=i.MIN,O[If]=i.MAX;let he={[Pf]:i.ZERO,[Lf]:i.ONE,[Nf]:i.SRC_COLOR,[uu]:i.SRC_ALPHA,[Bf]:i.SRC_ALPHA_SATURATE,[zf]:i.DST_COLOR,[Uf]:i.DST_ALPHA,[Df]:i.ONE_MINUS_SRC_COLOR,[hu]:i.ONE_MINUS_SRC_ALPHA,[Ff]:i.ONE_MINUS_DST_COLOR,[Of]:i.ONE_MINUS_DST_ALPHA,[kf]:i.CONSTANT_COLOR,[Gf]:i.ONE_MINUS_CONSTANT_COLOR,[Vf]:i.CONSTANT_ALPHA,[Hf]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(L,re,ge,Me,Ce,Ie,et,ye,rt,Xe){if(L===ys){m===!0&&(Se(i.BLEND),m=!1);return}if(m===!1&&(oe(i.BLEND),m=!0),L!==Af){if(L!==g||Xe!==R){if((_!==_s||A!==_s)&&(i.blendEquation(i.FUNC_ADD),_=_s,A=_s),Xe)switch(L){case yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xs:i.blendFunc(i.ONE,i.ONE);break;case lu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",L);break}else switch(L){case yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lu:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cu:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",L);break}S=null,T=null,b=null,y=null,w.set(0,0,0),N=0,g=L,R=Xe}return}Ce=Ce||re,Ie=Ie||ge,et=et||Me,(re!==_||Ce!==A)&&(i.blendEquationSeparate(O[re],O[Ce]),_=re,A=Ce),(ge!==S||Me!==T||Ie!==b||et!==y)&&(i.blendFuncSeparate(he[ge],he[Me],he[Ie],he[et]),S=ge,T=Me,b=Ie,y=et),(ye.equals(w)===!1||rt!==N)&&(i.blendColor(ye.r,ye.g,ye.b,rt),w.copy(ye),N=rt),g=L,R=!1}function Q(L,re){L.side===sn?Se(i.CULL_FACE):oe(i.CULL_FACE);let ge=L.side===fn;re&&(ge=!ge),U(ge),L.blending===yr&&L.transparent===!1?_e(ys):_e(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Me=L.stencilWrite;l.setTest(Me),Me&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),H(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function U(L){k!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),k=L)}function de(L){L!==Sf?(oe(i.CULL_FACE),L!==W&&(L===ou?i.cullFace(i.BACK):L===wf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),W=L}function I(L){L!==B&&(X&&i.lineWidth(L),B=L)}function H(L,re,ge){L?(oe(i.POLYGON_OFFSET_FILL),(Z!==re||$!==ge)&&(Z=re,$=ge,a.getReversed()&&(re=-re,ge=-ge),i.polygonOffset(re,ge))):Se(i.POLYGON_OFFSET_FILL)}function le(L){L?oe(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function be(L){L===void 0&&(L=i.TEXTURE0+ee-1),J!==L&&(i.activeTexture(L),J=L)}function C(L,re,ge){ge===void 0&&(J===null?ge=i.TEXTURE0+ee-1:ge=J);let Me=pe[ge];Me===void 0&&(Me={type:void 0,texture:void 0},pe[ge]=Me),(Me.type!==L||Me.texture!==re)&&(J!==ge&&(i.activeTexture(ge),J=ge),i.bindTexture(L,re||q[L]),Me.type=L,Me.texture=re)}function Le(){let L=pe[J];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function De(){try{i.compressedTexImage2D(...arguments)}catch(L){Je("WebGLState:",L)}}function mt(){try{i.compressedTexImage3D(...arguments)}catch(L){Je("WebGLState:",L)}}function ve(){try{i.texSubImage2D(...arguments)}catch(L){Je("WebGLState:",L)}}function nt(){try{i.texSubImage3D(...arguments)}catch(L){Je("WebGLState:",L)}}function ze(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Je("WebGLState:",L)}}function Ye(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Je("WebGLState:",L)}}function E(){try{i.texStorage2D(...arguments)}catch(L){Je("WebGLState:",L)}}function v(){try{i.texStorage3D(...arguments)}catch(L){Je("WebGLState:",L)}}function Y(){try{i.texImage2D(...arguments)}catch(L){Je("WebGLState:",L)}}function me(){try{i.texImage3D(...arguments)}catch(L){Je("WebGLState:",L)}}function ce(L){return h[L]!==void 0?h[L]:i.getParameter(L)}function xe(L,re){h[L]!==re&&(i.pixelStorei(L,re),h[L]=re)}function we(L){V.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),V.copy(L))}function ie(L){ae.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ae.copy(L))}function se(L,re){let ge=c.get(re);ge===void 0&&(ge=new WeakMap,c.set(re,ge));let Me=ge.get(L);Me===void 0&&(Me=i.getUniformBlockIndex(re,L.name),i.uniformBlockBinding(re,Me,Me),ge.set(L,Me))}function Te(L,re,ge){let Ce=c.get(re).get(L);o[Ce]!==ge&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,ge),o[Ce]=ge)}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},J=null,pe={},d={},o={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,S=null,T=null,A=null,b=null,y=null,w=new Ze(0,0,0),N=0,R=!1,k=null,W=null,B=null,Z=null,$=null,V.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:oe,disable:Se,bindFramebuffer:We,getBoundFramebuffer:Re,drawBuffers:qe,useProgram:Ge,setBlending:_e,setMaterial:Q,setFlipSided:U,setCullFace:de,setLineWidth:I,setPolygonOffset:H,setScissorTest:le,activeTexture:be,bindTexture:C,unbindTexture:Le,compressedTexImage2D:De,compressedTexImage3D:mt,texImage2D:Y,texImage3D:me,pixelStorei:xe,getParameter:ce,updateUBOMapping:se,uniformBlockBinding:Te,texStorage2D:E,texStorage3D:v,texSubImage2D:ve,texSubImage3D:nt,compressedTexSubImage2D:ze,compressedTexSubImage3D:Ye,scissor:we,viewport:ie,reset:Fe}}function w_(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(E=>p.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return m?new OffscreenCanvas(E,v):er("canvas")}function _(E,v,Y){let me=1,ce=Ye(E);if((ce.width>Y||ce.height>Y)&&(me=Y/Math.max(ce.width,ce.height)),me<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let xe=Math.floor(me*ce.width),we=Math.floor(me*ce.height);d===void 0&&(d=g(xe,we));let ie=v?g(xe,we):d;return ie.width=xe,ie.height=we,ie.getContext("2d").drawImage(E,0,0,xe,we),$e("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+xe+"x"+we+")."),ie}else return"data"in E&&$e("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),E;return E}function S(E){return E.type===Zt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function T(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(E,v,Y,me,ce,xe=!1){if(E!==null){if(i[E]!==void 0)return i[E];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let we;me&&(we=e.get("EXT_texture_norm16"),we||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=v;if(v===i.RED&&(Y===i.FLOAT&&(ie=i.R32F),Y===i.HALF_FLOAT&&(ie=i.R16F),Y===i.UNSIGNED_BYTE&&(ie=i.R8),Y===i.UNSIGNED_SHORT&&we&&(ie=we.R16_EXT),Y===i.SHORT&&we&&(ie=we.R16_SNORM_EXT)),v===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.R8UI),Y===i.UNSIGNED_SHORT&&(ie=i.R16UI),Y===i.UNSIGNED_INT&&(ie=i.R32UI),Y===i.BYTE&&(ie=i.R8I),Y===i.SHORT&&(ie=i.R16I),Y===i.INT&&(ie=i.R32I)),v===i.RG&&(Y===i.FLOAT&&(ie=i.RG32F),Y===i.HALF_FLOAT&&(ie=i.RG16F),Y===i.UNSIGNED_BYTE&&(ie=i.RG8),Y===i.UNSIGNED_SHORT&&we&&(ie=we.RG16_EXT),Y===i.SHORT&&we&&(ie=we.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ie=i.RG16UI),Y===i.UNSIGNED_INT&&(ie=i.RG32UI),Y===i.BYTE&&(ie=i.RG8I),Y===i.SHORT&&(ie=i.RG16I),Y===i.INT&&(ie=i.RG32I)),v===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),Y===i.UNSIGNED_INT&&(ie=i.RGB32UI),Y===i.BYTE&&(ie=i.RGB8I),Y===i.SHORT&&(ie=i.RGB16I),Y===i.INT&&(ie=i.RGB32I)),v===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ie=i.RGBA32UI),Y===i.BYTE&&(ie=i.RGBA8I),Y===i.SHORT&&(ie=i.RGBA16I),Y===i.INT&&(ie=i.RGBA32I)),v===i.RGB&&(Y===i.UNSIGNED_SHORT&&we&&(ie=we.RGB16_EXT),Y===i.SHORT&&we&&(ie=we.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),v===i.RGBA){let se=xe?qr:ct.getTransfer(ce);Y===i.FLOAT&&(ie=i.RGBA32F),Y===i.HALF_FLOAT&&(ie=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ie=se===bt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&we&&(ie=we.RGBA16_EXT),Y===i.SHORT&&we&&(ie=we.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function y(E,v){let Y;return E?v===null||v===Hn||v===bs?Y=i.DEPTH24_STENCIL8:v===Zt?Y=i.DEPTH32F_STENCIL8:v===_r&&(Y=i.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Hn||v===bs?Y=i.DEPTH_COMPONENT24:v===Zt?Y=i.DEPTH_COMPONENT32F:v===_r&&(Y=i.DEPTH_COMPONENT16),Y}function w(E,v){return S(E)===!0||E.isFramebufferTexture&&E.minFilter!==Tt&&E.minFilter!==Ht?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function N(E){let v=new WeakRef(E);n.get(E).__ref=v,p.add(v),x.register(E,v,v)}function R(E){let v=n.get(E).__ref;v!==void 0&&(p.delete(v),x.unregister(v))}function k(E){B(E.target)}function W(E){Z(E.target)}function B(E){E.removeEventListener("dispose",k),R(E),ee(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&h.delete(E)}function Z(E){E.removeEventListener("dispose",W),R(E),ne(E)}function $(){for(let E of p){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?Z(v):B(v))}p.clear(),h.clear()}function ee(E){let v=n.get(E);if(v.__webglInit===void 0)return;let Y=E.source,me=f.get(Y);if(me){let ce=me[v.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&X(E),Object.keys(me).length===0&&f.delete(Y)}n.remove(E)}function X(E){let v=n.get(E);i.deleteTexture(v.__webglTexture);let Y=E.source,me=f.get(Y);delete me[v.__cacheKey],a.memory.textures--}function ne(E){let v=n.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let Y=E.depthTexture;if(Y&&Y.renderTarget===E&&B(Y),E.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(v.__webglFramebuffer[ce]))for(let xe=0;xe<v.__webglFramebuffer[ce].length;xe++)i.deleteFramebuffer(v.__webglFramebuffer[ce][xe]);else i.deleteFramebuffer(v.__webglFramebuffer[ce]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[ce])}else{if(Array.isArray(v.__webglFramebuffer))for(let ce=0;ce<v.__webglFramebuffer.length;ce++)i.deleteFramebuffer(v.__webglFramebuffer[ce]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ce=0;ce<v.__webglColorRenderbuffer.length;ce++)v.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[ce]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let me=E.textures;for(let ce=0,xe=me.length;ce<xe;ce++){let we=n.get(me[ce]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),a.memory.textures--),n.remove(me[ce])}n.remove(E)}let z=0;function J(){z=0}function pe(){return z}function P(E){z=E}function ue(){let E=z;return E>=s.maxTextures&&$e("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,E}function V(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function ae(E,v){let Y=n.get(E);if(E.isVideoTexture&&nt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&Y.__version!==E.version){let me=E.image;if(me===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(Y,E,v);return}}else E.isExternalTexture&&(Y.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+v)}function D(E,v){let Y=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&Y.__version!==E.version){_e(Y,E,v);return}else E.isExternalTexture&&(Y.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+v)}function q(E,v){let Y=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&Y.__version!==E.version){_e(Y,E,v);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+v)}function oe(E,v){let Y=n.get(E);if(E.version>0&&Y.__version!==E.version){Q(Y,E,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+v)}let Se={[Di]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[js]:i.MIRRORED_REPEAT},We={[Tt]:i.NEAREST,[xr]:i.NEAREST_MIPMAP_NEAREST,[ma]:i.NEAREST_MIPMAP_LINEAR,[Ht]:i.LINEAR,[il]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},Re={[Jf]:i.NEVER,[Iu]:i.ALWAYS,[jf]:i.LESS,[Ru]:i.LEQUAL,[Qf]:i.EQUAL,[Cu]:i.GEQUAL,[ep]:i.GREATER,[tp]:i.NOTEQUAL};function qe(E,v){let Y=v.magFilter,me=v.minFilter;if(v.type===Zt&&v.format!==Yn&&v.format!==ti&&e.has("OES_texture_float_linear")===!1&&((Y!==Tt||me!==Tt&&me!==xr)&&Nn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Tt,me=me!==Tt&&me!==Ht&&v.mipmaps.length>0?xr:Tt),i.texParameteri(E,i.TEXTURE_WRAP_S,Se[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Se[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Se[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,We[Y]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,We[me]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Re[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Tt||v.minFilter!==ma&&v.minFilter!==ei||v.type===Zt&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let ce=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ge(E,v){let Y=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",k),N(v));let me=v.source,ce=f.get(me);ce===void 0&&(ce={},f.set(me,ce));let xe=V(v);if(xe!==E.__cacheKey){ce[xe]===void 0&&(ce[xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ce[xe].usedTimes++;let we=ce[E.__cacheKey];we!==void 0&&(ce[E.__cacheKey].usedTimes--,we.usedTimes===0&&X(v)),E.__cacheKey=xe,E.__webglTexture=ce[xe].texture}return Y}function O(E,v,Y){return Math.floor(Math.floor(E/Y)/v)}function he(E,v,Y,me){let xe=E.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,Y,me,v.data);else{xe.sort((Fe,L)=>Fe.start-L.start);let we=0;for(let Fe=1;Fe<xe.length;Fe++){let L=xe[we],re=xe[Fe],ge=L.start+L.count,Me=O(re.start,v.width,4),Ce=O(L.start,v.width,4);re.start<=ge+1&&Me===Ce&&O(re.start+re.count-1,v.width,4)===Me?L.count=Math.max(L.count,re.start+re.count-L.start):(++we,xe[we]=re)}xe.length=we+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),Te=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Fe=0,L=xe.length;Fe<L;Fe++){let re=xe[Fe],ge=Math.floor(re.start/4),Me=Math.ceil(re.count/4),Ce=ge%v.width,Ie=Math.floor(ge/v.width),et=Me,ye=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(i.TEXTURE_2D,0,Ce,Ie,et,ye,Y,me,v.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function _e(E,v,Y){let me=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(me=i.TEXTURE_3D);let ce=Ge(E,v),xe=v.source;t.bindTexture(me,E.__webglTexture,i.TEXTURE0+Y);let we=n.get(xe);if(xe.version!==we.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ye=ct.getPrimaries(ct.workingColorSpace),rt=v.colorSpace===wi?null:ct.getPrimaries(v.colorSpace),Xe=v.colorSpace===wi||ye===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let se=_(v.image,!1,s.maxTextureSize);se=ze(v,se);let Te=r.convert(v.format,v.colorSpace),Fe=r.convert(v.type),L=b(v.internalFormat,Te,Fe,v.normalized,v.colorSpace,v.isVideoTexture);qe(me,v);let re,ge=v.mipmaps,Me=v.isVideoTexture!==!0,Ce=we.__version===void 0||ce===!0,Ie=xe.dataReady,et=w(v,se);if(v.isDepthTexture)L=y(v.format===ti,v.type),Ce&&(Me?t.texStorage2D(i.TEXTURE_2D,1,L,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,L,se.width,se.height,0,Te,Fe,null));else if(v.isDataTexture)if(ge.length>0){Me&&Ce&&t.texStorage2D(i.TEXTURE_2D,et,L,ge[0].width,ge[0].height);for(let ye=0,rt=ge.length;ye<rt;ye++)re=ge[ye],Me?Ie&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,re.width,re.height,Te,Fe,re.data):t.texImage2D(i.TEXTURE_2D,ye,L,re.width,re.height,0,Te,Fe,re.data);v.generateMipmaps=!1}else Me?(Ce&&t.texStorage2D(i.TEXTURE_2D,et,L,se.width,se.height),Ie&&he(v,se,Te,Fe)):t.texImage2D(i.TEXTURE_2D,0,L,se.width,se.height,0,Te,Fe,se.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Me&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,L,ge[0].width,ge[0].height,se.depth);for(let ye=0,rt=ge.length;ye<rt;ye++)if(re=ge[ye],v.format!==_n)if(Te!==null)if(Me){if(Ie)if(v.layerUpdates.size>0){let Xe=Bu(re.width,re.height,v.format,v.type);for(let Pe of v.layerUpdates){let at=re.data.subarray(Pe*Xe/re.data.BYTES_PER_ELEMENT,(Pe+1)*Xe/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,Pe,re.width,re.height,1,Te,at)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,re.width,re.height,se.depth,Te,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,L,re.width,re.height,se.depth,0,re.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,re.width,re.height,se.depth,Te,Fe,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,L,re.width,re.height,se.depth,0,Te,Fe,re.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Me&&Ce&&t.texStorage2D(i.TEXTURE_2D,et,L,ge[0].width,ge[0].height);for(let ye=0,rt=ge.length;ye<rt;ye++)re=ge[ye],v.format!==_n?Te!==null?Me?Ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,re.width,re.height,Te,re.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,L,re.width,re.height,0,re.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Ie&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,re.width,re.height,Te,Fe,re.data):t.texImage2D(i.TEXTURE_2D,ye,L,re.width,re.height,0,Te,Fe,re.data)}else if(v.isDataArrayTexture)if(Me){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,L,se.width,se.height,se.depth),Ie)if(v.layerUpdates.size>0){let ye=Bu(se.width,se.height,v.format,v.type);for(let rt of v.layerUpdates){let Xe=se.data.subarray(rt*ye/se.data.BYTES_PER_ELEMENT,(rt+1)*ye/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,se.width,se.height,1,Te,Fe,Xe)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Te,Fe,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,se.width,se.height,se.depth,0,Te,Fe,se.data);else if(v.isData3DTexture)Me?(Ce&&t.texStorage3D(i.TEXTURE_3D,et,L,se.width,se.height,se.depth),Ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Te,Fe,se.data)):t.texImage3D(i.TEXTURE_3D,0,L,se.width,se.height,se.depth,0,Te,Fe,se.data);else if(v.isFramebufferTexture){if(Ce)if(Me)t.texStorage2D(i.TEXTURE_2D,et,L,se.width,se.height);else{let ye=se.width,rt=se.height;for(let Xe=0;Xe<et;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,L,ye,rt,0,Te,Fe,null),ye>>=1,rt>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ye=i.canvas;if(ye.getAttribute("content")!=="drawable"&&ye.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==ye){ye.appendChild(se),h.add(v),ye.onpaint=at=>{let zt=at.changedElements;for(let On of h)zt.includes(On.image)&&(On.needsUpdate=!0)},ye.requestPaint();return}let rt;try{rt=ye.getElementImageDefaultSize(se)}catch(at){if(at.name!=="InvalidStateError")throw at;ye.requestPaint();return}let Xe=Math.ceil(rt.width),Pe=Math.ceil(rt.height);if(Xe===0||Pe===0)return;(Ce||E.__width!==Xe||E.__height!==Pe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xe,Pe,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Xe,E.__height=Pe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,se,{width:Xe,height:Pe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ge.length>0){if(Me&&Ce){let ye=Ye(ge[0]);t.texStorage2D(i.TEXTURE_2D,et,L,ye.width,ye.height)}for(let ye=0,rt=ge.length;ye<rt;ye++)re=ge[ye],Me?Ie&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Te,Fe,re):t.texImage2D(i.TEXTURE_2D,ye,L,Te,Fe,re);v.generateMipmaps=!1}else if(Me){if(Ce){let ye=Ye(se);t.texStorage2D(i.TEXTURE_2D,et,L,ye.width,ye.height)}Ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Fe,se)}else t.texImage2D(i.TEXTURE_2D,0,L,Te,Fe,se);S(v)&&v.mipmapsAutoUpdate===!0&&T(me),we.__version=xe.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Q(E,v,Y){if(v.image.length!==6)return;let me=Ge(E,v),ce=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+Y);let xe=n.get(ce);if(ce.version!==xe.__version||me===!0){t.activeTexture(i.TEXTURE0+Y);let we=ct.getPrimaries(ct.workingColorSpace),ie=v.colorSpace===wi?null:ct.getPrimaries(v.colorSpace),se=v.colorSpace===wi||we===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Te=v.isCompressedTexture||v.image[0].isCompressedTexture,Fe=v.image[0]&&v.image[0].isDataTexture,L=[];for(let Pe=0;Pe<6;Pe++)!Te&&!Fe?L[Pe]=_(v.image[Pe],!0,s.maxCubemapSize):L[Pe]=Fe?v.image[Pe].image:v.image[Pe],L[Pe]=ze(v,L[Pe]);let re=L[0],ge=r.convert(v.format,v.colorSpace),Me=r.convert(v.type),Ce=b(v.internalFormat,ge,Me,v.normalized,v.colorSpace),Ie=v.isVideoTexture!==!0,et=xe.__version===void 0||me===!0,ye=ce.dataReady,rt=w(v,re);qe(i.TEXTURE_CUBE_MAP,v);let Xe;if(v.isDepthTexture){if(Ce=y(v.format===ti,v.type),et)if(Ie)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,re.width,re.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ce,re.width,re.height,0,ge,Me,null)}else if(Te){Ie&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Ce,re.width,re.height);for(let Pe=0;Pe<6;Pe++){Xe=L[Pe].mipmaps;for(let at=0;at<Xe.length;at++){let zt=Xe[at];v.format!==_n?ge!==null?Ie?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,at,0,0,zt.width,zt.height,ge,zt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,at,Ce,zt.width,zt.height,0,zt.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,at,0,0,zt.width,zt.height,ge,Me,zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,at,Ce,zt.width,zt.height,0,ge,Me,zt.data)}}}else{if(Xe=v.mipmaps,Ie&&et){Xe.length>0&&rt++;let Pe=Ye(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Ce,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(Fe){Ie?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,L[Pe].width,L[Pe].height,ge,Me,L[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ce,L[Pe].width,L[Pe].height,0,ge,Me,L[Pe].data);for(let at=0;at<Xe.length;at++){let On=Xe[at].image[Pe].image;Ie?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,at+1,0,0,On.width,On.height,ge,Me,On.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,at+1,Ce,On.width,On.height,0,ge,Me,On.data)}}else{Ie?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,ge,Me,L[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ce,ge,Me,L[Pe]);for(let at=0;at<Xe.length;at++){let zt=Xe[at];Ie?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,at+1,0,0,ge,Me,zt.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,at+1,Ce,ge,Me,zt.image[Pe])}}}S(v)&&v.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),xe.__version=ce.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function U(E,v,Y,me,ce,xe){let we=r.convert(Y.format,Y.colorSpace),ie=r.convert(Y.type),se=b(Y.internalFormat,we,ie,Y.normalized,Y.colorSpace),Te=n.get(v),Fe=n.get(Y);if(Fe.__renderTarget=v,!Te.__hasExternalTextures){let L=Math.max(1,v.width>>xe),re=Math.max(1,v.height>>xe);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,xe,se,L,re,v.depth,0,we,ie,null):t.texImage2D(ce,xe,se,L,re,0,we,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),ve(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,ce,Fe.__webglTexture,0,mt(v)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,ce,Fe.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(E,v,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){let me=v.depthTexture,ce=me&&me.isDepthTexture?me.type:null,xe=y(v.stencilBuffer,ce),we=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(v),xe,v.width,v.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(v),xe,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,xe,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,E)}else{let me=v.textures;for(let ce=0;ce<me.length;ce++){let xe=me[ce],we=r.convert(xe.format,xe.colorSpace),ie=r.convert(xe.type),se=b(xe.internalFormat,we,ie,xe.normalized,xe.colorSpace);ve(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(v),se,v.width,v.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(v),se,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,se,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function I(E,v,Y){let me=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(v.depthTexture);ce.__renderTarget=v;let xe=me?v.depthTexture.image[0]:v.depthTexture.image;(!ce.__webglTexture||xe.width!==v.width||xe.height!==v.height)&&(xe.width=v.width,xe.height=v.height,v.depthTexture.needsUpdate=!0),me?oe(v.depthTexture,0):ae(v.depthTexture,0);let we=ce.__webglTexture,ie=mt(v),se=me?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Te=v.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Yn)ve(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,se,we,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Te,se,we,0);else if(v.depthTexture.format===ti)ve(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,se,we,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Te,se,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function H(E){let v=n.get(E),Y=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let me=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),me){let ce=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,me.removeEventListener("dispose",ce)};me.addEventListener("dispose",ce),v.__depthDisposeCallback=ce}v.__boundDepthTexture=me}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(Y)for(let me=0;me<6;me++)I(v.__webglFramebuffer[me],E,me);else E.texture.mipmaps.length>0?I(v.__webglFramebuffer[0],E,0):I(v.__webglFramebuffer,E,0);else if(Y){v.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[me]),v.__webglDepthbuffer[me]===void 0)v.__webglDepthbuffer[me]=i.createRenderbuffer(),de(v.__webglDepthbuffer[me],E,!1);else{let ce=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=v.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,xe)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),de(v.__webglDepthbuffer,E,!1);else{let ce=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(E,v,Y){let me=n.get(E);v!==void 0&&U(me.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&H(E)}function be(E){let v=E.texture,Y=n.get(E),me=n.get(v);E.addEventListener("dispose",W),N(E);let ce=E.textures,xe=E.isWebGLCubeRenderTarget===!0,we=ce.length>1;if(we||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=v.version,a.memory.textures++),xe){Y.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(v.mipmaps.length>0){Y.__webglFramebuffer[ie]=[];for(let se=0;se<v.mipmaps.length;se++)Y.__webglFramebuffer[ie][se]=i.createFramebuffer()}else Y.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(v.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ie=0;ie<v.mipmaps.length;ie++)Y.__webglFramebuffer[ie]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(we)for(let ie=0,se=ce.length;ie<se;ie++){let Te=n.get(ce[ie]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ve(E)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ie=0;ie<ce.length;ie++){let se=ce[ie];Y.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ie]);let Te=r.convert(se.format,se.colorSpace),Fe=r.convert(se.type),L=b(se.internalFormat,Te,Fe,se.normalized,se.colorSpace,E.isXRRenderTarget===!0),re=mt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,L,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),de(Y.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),qe(i.TEXTURE_CUBE_MAP,v);for(let ie=0;ie<6;ie++)if(v.mipmaps.length>0)for(let se=0;se<v.mipmaps.length;se++)U(Y.__webglFramebuffer[ie][se],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else U(Y.__webglFramebuffer[ie],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);S(v)?T(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(we){for(let ie=0,se=ce.length;ie<se;ie++){let Te=ce[ie],Fe=n.get(Te),L=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(L=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Fe.__webglTexture),qe(L,Te),U(Y.__webglFramebuffer,E,Te,i.COLOR_ATTACHMENT0+ie,L,0),S(Te)&&T(L)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ie=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,me.__webglTexture),qe(ie,v),v.mipmaps.length>0)for(let se=0;se<v.mipmaps.length;se++)U(Y.__webglFramebuffer[se],E,v,i.COLOR_ATTACHMENT0,ie,se);else U(Y.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,ie,0);S(v)?T(ie):v.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&H(E)}function C(E){let v=E.textures;for(let Y=0,me=v.length;Y<me;Y++){let ce=v[Y];if(S(ce)&&ce.mipmapsAutoUpdate===!0){let xe=A(E),we=n.get(ce).__webglTexture;t.bindTexture(xe,we),T(xe),t.unbindTexture()}}}let Le=[];function De(E){if(E.samples>0){if(ve(E)===!1){let v=E.textures,Y=E.width,me=E.height,ce=i.COLOR_BUFFER_BIT,xe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(E),ie=v.length>1;if(ie)for(let Te=0;Te<v.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Te=0;Te<v.length;Te++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Te]);let Fe=n.get(v[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,Y,me,0,0,Y,me,ce,i.NEAREST),o===!0&&(Le.length=0,Le.push(i.COLOR_ATTACHMENT0+Te),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Le.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Te=0;Te<v.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,we.__webglColorRenderbuffer[Te]);let Fe=n.get(v[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&o){let v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function mt(E){return Math.min(s.maxSamples,E.samples)}function ve(E){let v=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function nt(E){let v=a.render.frame;u.get(E)!==v&&(u.set(E,v),E.update())}function ze(E,v){let Y=E.colorSpace,me=E.format,ce=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||Y!==cn&&Y!==wi&&(ct.getTransfer(Y)===bt?(me!==_n||ce!==xn)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",Y)),v}function Ye(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=ue,this.resetTextureUnits=J,this.getTextureUnits=pe,this.setTextureUnits=P,this.setTexture2D=ae,this.setTexture2DArray=D,this.setTexture3D=q,this.setTextureCube=oe,this.rebindTextures=le,this.setupRenderTarget=be,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=H,this.setupFrameBufferTexture=U,this.useMultisampledRTT=ve,this.dispose=$}function T_(i,e){function t(n,s=wi){let r,a=ct.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bu)return i.BYTE;if(n===Mu)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===sl)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===Zt)return i.FLOAT;if(n===En)return i.HALF_FLOAT;if(n===Tu)return i.ALPHA;if(n===Au)return i.RGB;if(n===_n)return i.RGBA;if(n===Yn)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===ol)return i.RED;if(n===ll)return i.RED_INTEGER;if(n===Gi)return i.RG;if(n===cl)return i.RG_INTEGER;if(n===ul)return i.RGBA_INTEGER;if(n===ga||n===ya||n===xa||n===_a)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hl||n===dl||n===fl||n===pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ml||n===gl||n===yl||n===xl||n===_l||n===va||n===vl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ml||n===gl)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xl)return r.COMPRESSED_R11_EAC;if(n===_l)return r.COMPRESSED_SIGNED_R11_EAC;if(n===va)return r.COMPRESSED_RG11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bl||n===Ml||n===Sl||n===wl||n===Tl||n===Al||n===El||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Nl||n===Dl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ml)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Al)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===El)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Il)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ll)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ul||n===Ol||n===zl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ul)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fl||n===Bl||n===ba||n===kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var A_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ra(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dn({vertexShader:A_,fragmentShader:E_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},th=class extends Zn{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new eh,g={},_=t.getContextAttributes(),S=null,T=null,A=[],b=[],y=new je,w=null,N=null,R=new Vt;R.viewport=new pt;let k=new Vt;k.viewport=new pt;let W=[R,k],B=new tl,Z=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ae=A[V];return ae===void 0&&(ae=new sr,A[V]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(V){let ae=A[V];return ae===void 0&&(ae=new sr,A[V]=ae),ae.getGripSpace()},this.getHand=function(V){let ae=A[V];return ae===void 0&&(ae=new sr,A[V]=ae),ae.getHandSpace()};function ee(V){let ae=b.indexOf(V.inputSource);if(ae===-1)return;let D=A[ae];D!==void 0&&(D.update(V.inputSource,V.frame,c||a),D.dispatchEvent({type:V.type,data:V.inputSource}))}function X(){s.removeEventListener("select",ee),s.removeEventListener("selectstart",ee),s.removeEventListener("selectend",ee),s.removeEventListener("squeeze",ee),s.removeEventListener("squeezestart",ee),s.removeEventListener("squeezeend",ee),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ne);for(let V=0;V<A.length;V++){let ae=b[V];ae!==null&&(b[V]=null,A[V].disconnect(ae))}Z=null,$=null,m.reset();for(let V in g)delete g[V];if(e.setRenderTarget(S),f=null,d=null,h=null,s=null,T=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(y.width,y.height,!1),N!==null){let V=N.camera;V.fov=N.fov,V.zoom=N.zoom,V.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){l=V,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",ee),s.addEventListener("selectstart",ee),s.addEventListener("selectend",ee),s.addEventListener("squeeze",ee),s.addEventListener("squeezestart",ee),s.addEventListener("squeezeend",ee),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let D=null,q=null,oe=null;_.depth&&(oe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,D=_.stencil?ti:Yn,q=_.stencil?bs:Hn);let Se={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Se),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),T=new un(d.textureWidth,d.textureHeight,{format:_n,type:xn,depthTexture:new gi(d.textureWidth,d.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,D),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let D={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,D),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new un(f.framebufferWidth,f.framebufferHeight,{format:_n,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(V){for(let ae=0;ae<V.removed.length;ae++){let D=V.removed[ae],q=b.indexOf(D);q>=0&&(b[q]=null,A[q].disconnect(D))}for(let ae=0;ae<V.added.length;ae++){let D=V.added[ae],q=b.indexOf(D);if(q===-1){for(let Se=0;Se<A.length;Se++)if(Se>=b.length){b.push(D),q=Se;break}else if(b[Se]===null){b[Se]=D,q=Se;break}if(q===-1)break}let oe=A[q];oe&&oe.connect(D)}}function z(V,ae){ae===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ae.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let ae=V.near,D=V.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(D=m.depthFar)),B.near=k.near=R.near=ae,B.far=k.far=R.far=D,(Z!==B.near||$!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),Z=B.near,$=B.far),B.layers.mask=V.layers.mask|6,R.layers.mask=B.layers.mask&-5,k.layers.mask=B.layers.mask&-3;let q=V.parent,oe=B.cameras;z(B,q);for(let Se=0;Se<oe.length;Se++)z(oe[Se],q);B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&V.isPerspectiveCamera&&(N={camera:V,fov:V.fov,zoom:V.zoom}),J(V,B,q)};function J(V,ae,D){D===null?V.matrix.copy(ae.matrixWorld):(V.matrix.copy(D.matrixWorld),V.matrix.invert(),V.matrix.multiply(ae.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ae.projectionMatrix),V.projectionMatrixInverse.copy(ae.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=as*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return o},this.setFoveation=function(V){o=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(V){return g[V]};let pe=null;function P(V,ae){if(u=ae.getViewerPose(c||a),p=ae,u!==null){let D=u.views;f!==null&&(e.setRenderTargetFramebuffer(T,f.framebuffer),e.setRenderTarget(T));let q=!1;D.length!==B.cameras.length&&(B.cameras.length=0,q=!0);for(let Re=0;Re<D.length;Re++){let qe=D[Re],Ge=null;if(f!==null)Ge=f.getViewport(qe);else{let he=h.getViewSubImage(d,qe);Ge=he.viewport,Re===0&&(e.setRenderTargetTextures(T,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(T))}let O=W[Re];O===void 0&&(O=new Vt,O.layers.enable(Re),O.viewport=new pt,W[Re]=O),O.matrix.fromArray(qe.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(qe.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),Re===0&&(B.matrix.copy(O.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),q===!0&&B.cameras.push(O)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Re=h.getDepthInformation(D[0]);Re&&Re.isValid&&Re.texture&&m.init(Re,s.renderState)}if(oe&&oe.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Re=0;Re<D.length;Re++){let qe=D[Re].camera;if(qe){let Ge=g[qe];Ge||(Ge=new ra,g[qe]=Ge);let O=h.getCameraImage(qe);Ge.sourceTexture=O}}}}for(let D=0;D<A.length;D++){let q=b[D],oe=A[D];q!==null&&oe!==void 0&&oe.update(q,ae,c||a)}pe&&pe(V,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),p=null}let ue=new Pp;ue.setAnimationLoop(P),this.setAnimationLoop=function(V){pe=V},this.dispose=function(){}}},R_=new Qe,Gp=new it;Gp.set(-1,0,0,0,1,0,0,0,1);function C_(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ou(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,S,T){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,T)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?o(m,g,_,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===fn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===fn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),S=_.envMap,T=_.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(R_.makeRotationFromEuler(T)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Gp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function o(m,g,_,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===fn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function I_(i,e,t,n){let s={},r={};function a(_,S){let T=S.program;n.uniformBlockBinding(_,T,s[_.id])}function l(_,S){let T=s[_.id];T===void 0&&(p(_),T=o(_),s[_.id]=T,_.addEventListener("dispose",m));let A=S.program;n.updateUBOMapping(_,A);let b=e.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function o(_){let S=i.createBuffer(),T=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],T=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,y=T.length;b<y;b++){let w=T[b];if(Array.isArray(w))for(let N=0,R=w.length;N<R;N++)u(w[N],b,N,A);else u(w,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,S,T,A){if(d(_,S,T,A)===!0){let b=_.__offset,y=_.value;if(Array.isArray(y)){let w=0;for(let N=0;N<y.length;N++){let R=y[N],k=x(R,!0);h(R,_.__data,w),w+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function h(_,S,T){typeof _=="number"||typeof _=="boolean"?S[T]=_:_.isMatrix3?(S[T]=_.elements[0],S[T+1]=_.elements[1],S[T+2]=_.elements[2],S[T+3]=0,S[T+4]=_.elements[3],S[T+5]=_.elements[4],S[T+6]=_.elements[5],S[T+7]=0,S[T+8]=_.elements[6],S[T+9]=_.elements[7],S[T+10]=_.elements[8],S[T+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-T),T):_.toArray(S,T)}function d(_,S,T,A){let b=_.value,y=S+"_"+T;if(Array.isArray(b)){A[y]===void 0&&(A[y]=[]);let w=A[y],N=!1;for(let R=0;R<b.length;R++)f(b[R],w,R)===!0&&(N=!0);return N}return f(b,A,y)}function f(_,S,T){if(S[T]===void 0)return typeof _=="number"||typeof _=="boolean"?S[T]=_:ArrayBuffer.isView(_)?S[T]=_.slice():S[T]=_.clone(),!0;{let A=S[T];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return S[T]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function p(_){let S=_.uniforms,T=0,A=16;for(let y=0,w=S.length;y<w;y++){let N=Array.isArray(S[y])?S[y]:[S[y]];for(let R=0,k=N.length;R<k;R++){let W=N[R],B=Array.isArray(W.value)?W.value:[W.value],Z=Array.isArray(S[y])||Array.isArray(W.value),$=T;for(let X=0,ne=B.length;X<ne;X++){let z=B[X],J=x(z,Z),pe=T%A,P=pe%J.boundary,ue=pe+P;T+=P,ue!==0&&A-ue<J.storage&&(T+=A-ue),X===0&&($=T),T+=J.storage}let ee=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new ee((T-$)/Float32Array.BYTES_PER_ELEMENT),W.__offset=$}}let b=T%A;return b>0&&(T+=A-b),_.__size=T,_.__cache={},this}function x(_,S){let T={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(T.boundary=4,T.storage=4):_.isVector2?(T.boundary=8,T.storage=8):_.isVector3||_.isColor?(T.boundary=16,T.storage=12):_.isVector4?(T.boundary=16,T.storage=16):_.isMatrix3?(T.boundary=16,T.storage=48):_.isMatrix4?(T.boundary=16,T.storage=64):_.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(T.boundary=16,T.storage=_.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(_){let S=_.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:l,dispose:g}}var P_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function L_(){return ii===null&&(ii=new zi(P_,16,16,Gi,En),ii.name="DFG_LUT",ii.minFilter=Ht,ii.magFilter=Ht,ii.wrapS=Pn,ii.wrapT=Pn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var Yl=class{constructor(e={}){let{canvas:t=np(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=xn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,m=new Set([ul,cl,ll]),g=new Set([xn,Hn,_r,bs,rl,al]),_=new Uint32Array(4),S=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,y=[],w=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,k=!1,W=null,B=null,Z=null,$=null;this._outputColorSpace=Ut;let ee=0,X=0,ne=null,z=-1,J=null,pe=new pt,P=new pt,ue=null,V=new Ze(0),ae=0,D=t.width,q=t.height,oe=1,Se=null,We=null,Re=new pt(0,0,D,q),qe=new pt(0,0,D,q),Ge=!1,O=new Fi,he=new Vo,_e=!1,Q=!1,U=new Qe,de=new G,I=new pt,H={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function be(){return ne===null?oe:1}let C=n;function Le(M,F){return t.getContext(M,F)}let De,mt,ve,nt,ze,Ye,E,v,Y,me,ce,xe,we,ie,se,Te,Fe,L,re,ge,Me,Ce,Ie;try{let M={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),C===null){let F="webgl2";if(C=Le(F,M),C===null)throw Le(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(M){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),Je("WebGLRenderer: "+M.message),M}function et(){De=new Hx(C),De.init(),Me=new T_(C,De),mt=new Lx(C,De,e,Me),ve=new S_(C,De),mt.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),B=C.createFramebuffer(),Z=C.createFramebuffer(),$=C.createFramebuffer(),nt=new $x(C),ze=new c_,Ye=new w_(C,De,ve,ze,mt,Me,nt),E=new Vx(R),v=new X0(C),Ce=new Ix(C,v),Y=new Wx(C,v,nt,Ce),me=new Yx(C,Y,v,Ce,nt),L=new qx(C,mt,Ye),se=new Nx(ze),ce=new l_(R,E,De,mt,Ce,se),xe=new C_(R,ze),we=new h_,ie=new y_(De),Fe=new Cx(R,E,ve,me,p,o),Te=new M_(R,me,mt),Ie=new I_(C,nt,mt,ve),re=new Px(C,De,nt),ge=new Xx(C,De,nt),nt.programs=ce.programs,R.capabilities=mt,R.extensions=De,R.properties=ze,R.renderLists=we,R.shadowMap=Te,R.state=ve,R.info=nt}x!==xn&&(N=new Kx(x,t.width,t.height,l,s,r));let ye=new th(R,C);this.xr=ye,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let M=De.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=De.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(M){M===void 0||M===oe||(oe=M,this.setSize(D,q,!1))},this.getSize=function(M){return M.set(D,q)},this.setSize=function(M,F,te=!0){if(ye.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}D=M,q=F,t.width=Math.floor(M*oe),t.height=Math.floor(F*oe),te===!0&&(t.style.width=M+"px",t.style.height=F+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(D*oe,q*oe).floor()},this.setDrawingBufferSize=function(M,F,te){D=M,q=F,oe=te,t.width=Math.floor(M*te),t.height=Math.floor(F*te),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,M,F)},this.setEffects=function(M){if(x===xn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let F=0;F<M.length;F++)if(M[F].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(pe)},this.getViewport=function(M){return M.copy(Re)},this.setViewport=function(M,F,te,K){M.isVector4?Re.set(M.x,M.y,M.z,M.w):Re.set(M,F,te,K),ve.viewport(pe.copy(Re).multiplyScalar(be()).round())},this.getScissor=function(M){return M.copy(qe)},this.setScissor=function(M,F,te,K){M.isVector4?qe.set(M.x,M.y,M.z,M.w):qe.set(M,F,te,K),ve.scissor(P.copy(qe).multiplyScalar(be()).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(M){ve.setScissorTest(Ge=M)},this.setOpaqueSort=function(M){Se=M},this.setTransparentSort=function(M){We=M},this.getClearColor=function(M){return M.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,te=!0){let K=0;if(M){let j=!1;if(ne!==null){let Ae=ne.texture.format;j=m.has(Ae)}if(j){let Ae=ne.texture.type,Be=g.has(Ae),Ee=Fe.getClearColor(),Ue=Fe.getClearAlpha(),Ke=Ee.r,tt=Ee.g,ft=Ee.b;Be?(_[0]=Ke,_[1]=tt,_[2]=ft,_[3]=Ue,C.clearBufferuiv(C.COLOR,0,_)):(S[0]=Ke,S[1]=tt,S[2]=ft,S[3]=Ue,C.clearBufferiv(C.COLOR,0,S))}else K|=C.COLOR_BUFFER_BIT}F&&(K|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(K|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&C.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),W=M},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),N!==null&&N.dispose(),Fe.dispose(),we.dispose(),ie.dispose(),Ye.dispose(),ze.dispose(),E.dispose(),me.dispose(),Y.dispose(),Ce.dispose(),Ie.dispose(),ce.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Oh),ye.removeEventListener("sessionend",zh),Wi.stop()};function rt(M){M.preventDefault(),Yr("WebGLRenderer: Context Lost."),k=!0}function Xe(){Yr("WebGLRenderer: Context Restored."),k=!1;let M=nt.autoReset,F=Te.enabled,te=Te.autoUpdate,K=Te.needsUpdate,j=Te.type;et(),nt.autoReset=M,Te.enabled=F,Te.autoUpdate=te,Te.needsUpdate=K,Te.type=j}function Pe(M){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function at(M){let F=M.target;F.removeEventListener("dispose",at),zt(F)}function zt(M){On(M),ze.remove(M)}function On(M){let F=ze.get(M).programs;F!==void 0&&(F.forEach(function(te){ce.releaseProgram(te)}),(M.isShaderMaterial||M.isNodeMaterial)&&ce.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,te,K,j,Ae){F===null&&(F=H);let Be=j.isMesh&&j.matrixWorld.determinantAffine()<0,Ee=rm(M,F,te,K,j);ve.setMaterial(K,Be);let Ue=te.index,Ke=1;if(K.wireframe===!0){if(Ue=Y.getWireframeAttribute(te),Ue===void 0)return;Ke=2}let tt=te.drawRange,ft=te.attributes.position,He=tt.start*Ke,ht=(tt.start+tt.count)*Ke;Ae!==null&&(He=Math.max(He,Ae.start*Ke),ht=Math.min(ht,(Ae.start+Ae.count)*Ke)),Ue!==null?(He=Math.max(He,0),ht=Math.min(ht,Ue.count)):ft!=null&&(He=Math.max(He,0),ht=Math.min(ht,ft.count));let Pt=ht-He;if(Pt<0||Pt===1/0)return;Ce.setup(j,K,Ee,te,Ue);let wt,Mt=re;if(Ue!==null&&(wt=v.get(Ue),Mt=ge,Mt.setIndex(wt)),j.isMesh)K.wireframe===!0?(ve.setLineWidth(K.wireframeLinewidth*be()),Mt.setMode(C.LINES)):Mt.setMode(C.TRIANGLES);else if(j.isLine){let Kt=K.linewidth;Kt===void 0&&(Kt=1),ve.setLineWidth(Kt*be()),j.isLineSegments?Mt.setMode(C.LINES):j.isLineLoop?Mt.setMode(C.LINE_LOOP):Mt.setMode(C.LINE_STRIP)}else j.isPoints?Mt.setMode(C.POINTS):j.isSprite&&Mt.setMode(C.TRIANGLES);if(j.isBatchedMesh)if(De.get("WEBGL_multi_draw"))Mt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Kt=j._multiDrawStarts,ke=j._multiDrawCounts,an=j._multiDrawCount,_t=Ue?v.get(Ue).bytesPerElement:1,Xi=ze.get(K).currentProgram.getUniforms();for(let Jt=0;Jt<an;Jt++)Xi.setValue(C,"_gl_DrawID",Jt),Mt.render(Kt[Jt]/_t,ke[Jt])}else if(j.isInstancedMesh)Mt.renderInstances(He,Pt,j.count);else if(te.isInstancedBufferGeometry){let Kt=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,ke=Math.min(te.instanceCount,Kt);Mt.renderInstances(He,Pt,ke)}else Mt.render(He,Pt)};function Uh(M,F,te,K){W!==null&&M.isNodeMaterial&&W.setObject(K,M),_e===!0&&se.setState(M,te,!1),M.transparent===!0&&M.side===sn&&M.forceSinglePass===!1?(M.side=fn,M.needsUpdate=!0,Rr(M,F,K),M.side=An,M.needsUpdate=!0,Rr(M,F,K),M.side=sn):Rr(M,F,K)}this.compile=function(M,F,te=null){te===null&&(te=M),W!==null&&W.renderStart(M,F,te),b=ie.get(te),b.init(F),w.push(b),te.traverseVisible(function(j){j.isLight&&j.layers.test(F.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),M!==te&&M.traverseVisible(function(j){j.isLight&&j.layers.test(F.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),b.setupLights(),W!==null&&W.updateLights(b.state.lightsArray),Q=this.localClippingEnabled,_e=se.init(this.clippingPlanes,Q),_e===!0&&se.setGlobalState(this.clippingPlanes,F),W!==null&&Te.render(b.state.shadowsArray,te,F);let K=new Set;return M.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ae=j.material;if(Ae)if(Array.isArray(Ae))for(let Be=0;Be<Ae.length;Be++){let Ee=Ae[Be];Uh(Ee,te,F,j),K.add(Ee)}else Uh(Ae,te,F,j),K.add(Ae)}),b=w.pop(),W!==null&&W.renderEnd(),K},this.compileAsync=function(M,F,te=null){let K=this.compile(M,F,te);return new Promise(j=>{function Ae(){if(K.forEach(function(Be){let Ue=ze.get(Be).currentProgram;(Ue===void 0||Ue.isReady())&&K.delete(Be)}),K.size===0){j(M);return}setTimeout(Ae,10)}De.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let sc=null;function im(M){sc&&sc(M)}function Oh(){Wi.stop()}function zh(){Wi.start()}let Wi=new Pp;Wi.setAnimationLoop(im),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(M){sc=M,ye.setAnimationLoop(M),M===null?Wi.stop():Wi.start()},ye.addEventListener("sessionstart",Oh),ye.addEventListener("sessionend",zh),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;W!==null&&W.renderStart(M,F);let te=ye.enabled===!0&&ye.isPresenting===!0,K=N!==null&&(ne===null||te)&&N.begin(R,ne);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(F),F=ye.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,F,ne),b=ie.get(M,w.length),b.init(F),b.state.textureUnits=Ye.getTextureUnits(),w.push(b),U.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?he.setFromArrayCamera(F):O.setFromProjectionMatrix(U,Ln,F.reversedDepth),Q=this.localClippingEnabled,_e=se.init(this.clippingPlanes,Q),A=we.get(M,y.length),A.init(),y.push(A),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let Be=R.xr.getDepthSensingMesh();Be!==null&&rc(Be,F,-1/0,R.sortObjects)}rc(M,F,0,R.sortObjects),A.finish(),W!==null&&W.updateLights(b.state.lightsArray),R.sortObjects===!0&&A.sort(Se,We),le=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,le&&Fe.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),_e===!0&&se.beginShadows();let j=b.state.shadowsArray;if(Te.render(j,M,F),_e===!0&&se.endShadows(),(K&&N.hasRenderPass())===!1){let Be=A.opaque,Ee=A.transmissive;if(b.setupLights(),F.isArrayCamera){let Ue=F.cameras;if(Ee.length>0)for(let Ke=0,tt=Ue.length;Ke<tt;Ke++){let ft=Ue[Ke];Bh(Be,Ee,M,ft)}le&&Fe.render(M);for(let Ke=0,tt=Ue.length;Ke<tt;Ke++){let ft=Ue[Ke];Fh(A,M,ft,ft.viewport)}}else Ee.length>0&&Bh(Be,Ee,M,F),le&&Fe.render(M),Fh(A,M,F)}ne!==null&&X===0&&(Ye.updateMultisampleRenderTarget(ne),Ye.updateRenderTargetMipmap(ne)),K&&N.end(R),M.isScene===!0&&M.onAfterRender(R,M,F),Ce.resetDefaultState(),z=-1,J=null,w.pop(),w.length>0?(b=w[w.length-1],Ye.setTextureUnits(b.state.textureUnits),_e===!0&&se.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?A=y[y.length-1]:A=null,W!==null&&W.renderEnd()};function rc(M,F,te,K){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)te=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)b.pushLight(M),M.castShadow&&b.pushShadow(M);else if(M.isSprite){let Be=F.isArrayCamera?he:O;if(!M.frustumCulled||M.intersectsFrustum(Be)){K&&I.setFromMatrixPosition(M.matrixWorld).applyMatrix4(U);let Ee=me.update(M),Ue=M.material;Ue.visible&&A.push(M,Ee,Ue,te,I.z,null,F)}}else if(M.isMesh||M.isLine||M.isPoints){let Be=F.isArrayCamera?he:O;if(!M.frustumCulled||M.intersectsFrustum(Be)){let Ee=me.update(M),Ue=M.material;if(K&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),I.copy(M.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),I.copy(Ee.boundingSphere.center)),I.applyMatrix4(M.matrixWorld).applyMatrix4(U)),Array.isArray(Ue)){let Ke=Ee.groups;for(let tt=0,ft=Ke.length;tt<ft;tt++){let He=Ke[tt],ht=Ue[He.materialIndex];ht&&ht.visible&&A.push(M,Ee,ht,te,I.z,He,F)}}else Ue.visible&&A.push(M,Ee,Ue,te,I.z,null,F)}}}let Ae=M.children;for(let Be=0,Ee=Ae.length;Be<Ee;Be++)rc(Ae[Be],F,te,K)}function Fh(M,F,te,K){let{opaque:j,transmissive:Ae,transparent:Be}=M;b.setupLightsView(te),_e===!0&&se.setGlobalState(R.clippingPlanes,te),K&&ve.viewport(pe.copy(K)),j.length>0&&La(j,F,te),Ae.length>0&&La(Ae,F,te),Be.length>0&&La(Be,F,te),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Bh(M,F,te,K){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[K.id]===void 0){let He=De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[K.id]=new un(1,1,{generateMipmaps:!0,type:He?En:xn,minFilter:ei,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let Ae=b.state.transmissionRenderTarget[K.id],Be=K.viewport||pe;Ae.setSize(Be.z*R.transmissionResolutionScale,Be.w*R.transmissionResolutionScale);let Ee=R.getRenderTarget(),Ue=R.getActiveCubeFace(),Ke=R.getActiveMipmapLevel();R.setRenderTarget(Ae),R.getClearColor(V),ae=R.getClearAlpha(),ae<1&&R.setClearColor(16777215,.5),R.clear(),le&&Fe.render(te);let tt=R.toneMapping;R.toneMapping=Qn;let ft=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),b.setupLightsView(K),_e===!0&&se.setGlobalState(R.clippingPlanes,K),La(M,te,K),Ye.updateMultisampleRenderTarget(Ae),Ye.updateRenderTargetMipmap(Ae),De.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let ht=0,Pt=F.length;ht<Pt;ht++){let wt=F[ht],{object:Mt,geometry:Kt,material:ke,group:an}=wt;if(ke.side===sn&&Mt.layers.test(K.layers)){let _t=ke.side;ke.side=fn,ke.needsUpdate=!0,kh(Mt,te,K,Kt,ke,an),ke.side=_t,ke.needsUpdate=!0,He=!0}}He===!0&&(Ye.updateMultisampleRenderTarget(Ae),Ye.updateRenderTargetMipmap(Ae))}R.setRenderTarget(Ee,Ue,Ke),R.setClearColor(V,ae),ft!==void 0&&(K.viewport=ft),R.toneMapping=tt}function La(M,F,te){let K=F.isScene===!0?F.overrideMaterial:null;for(let j=0,Ae=M.length;j<Ae;j++){let Be=M[j],{object:Ee,geometry:Ue,group:Ke}=Be,tt=Be.material;tt.allowOverride===!0&&K!==null&&(tt=K),Ee.layers.test(te.layers)&&kh(Ee,F,te,Ue,tt,Ke)}}function kh(M,F,te,K,j,Ae){W!==null&&j.isNodeMaterial&&W.setObject(M,j),M.onBeforeRender(R,F,te,K,j,Ae),M.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),j.onBeforeRender(R,F,te,K,M,Ae),j.transparent===!0&&j.side===sn&&j.forceSinglePass===!1?(j.side=fn,j.needsUpdate=!0,R.renderBufferDirect(te,F,K,j,M,Ae),j.side=An,j.needsUpdate=!0,R.renderBufferDirect(te,F,K,j,M,Ae),j.side=sn):R.renderBufferDirect(te,F,K,j,M,Ae),M.onAfterRender(R,F,te,K,j,Ae)}function Gh(M){let F=0;for(let te of M)te.texture!==null&&F++;return F}function Rr(M,F,te){F.isScene!==!0&&(F=H);let K=ze.get(M),j=b.state.lights,Ae=b.state.shadowsArray,Be=j.state.version,Ee=ce.getParameters(M,j.state,Ae,F,te,b.state.lightProbeGridArray),Ue=ce.getProgramCacheKey(Ee),Ke=K.programs;K.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,K.fog=F.fog;let tt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;K.envMap=E.get(M.envMap||K.environment,tt),K.envMapRotation=K.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,Ke===void 0&&(M.addEventListener("dispose",at),Ke=new Map,K.programs=Ke,K.programVariants=new Map);let ft=Ke.get(Ue);if(ft!==void 0){if(K.currentProgram===ft&&K.lightsStateVersion===Be)return Hh(M,Ee),ft}else Ee.uniforms=ce.getUniforms(M),W!==null&&M.isNodeMaterial&&W.build(M,te,Ee),M.onBeforeCompile(Ee,R),ft=ce.acquireProgram(Ee,Ue),Ke.set(Ue,ft),K.uniforms=Ee.uniforms;let He=K.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(He.clippingPlanes=se.uniform),Hh(M,Ee),K.needsLights=om(M),K.lightsStateVersion=Be,K.needsLights&&(He.ambientLightColor.value=j.state.ambient,He.sunLights.value=j.state.sun,He.sunLightShadows.value=j.state.sunShadow,He.directionalLights.value=j.state.directional,He.directionalLightShadows.value=j.state.directionalShadow,He.spotLights.value=j.state.spot,He.spotLightShadows.value=j.state.spotShadow,He.rectAreaLights.value=j.state.rectArea,He.ltc_1.value=j.state.rectAreaLTC1,He.ltc_2.value=j.state.rectAreaLTC2,He.pointLights.value=j.state.point,He.pointLightShadows.value=j.state.pointShadow,He.hemisphereLights.value=j.state.hemi,He.sunShadowMatrix.value=j.state.sunShadowMatrix,He.sunShadowCascade.value=j.state.sunShadowCascade,He.directionalShadowMatrix.value=j.state.directionalShadowMatrix,He.spotLightMatrix.value=j.state.spotLightMatrix,He.spotLightMap.value=j.state.spotLightMap,He.pointShadowMatrix.value=j.state.pointShadowMatrix),K.numLightProbeGrids=Gh(b.state.lightProbeGridArray),K.currentProgram=ft,K.uniformsList=null,ft}function sm(M,F,te,K,j){let Ae=ze.get(M),Be=Ae.currentProgram.id+","+K+","+j,Ee=Ae.programVariants.get(Be);return Ee===void 0?(Ee=Rr(M,F,te),Ae.programVariants.set(Be,Ee)):(Ae.currentProgram=Ee,Ae.uniformsList=null,Ae.outputColorSpace=K,Ae.toneMapping=j),Ee}function Vh(M){if(M.uniformsList===null){let F=M.currentProgram.getUniforms();M.uniformsList=br.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function Hh(M,F){let te=ze.get(M);te.outputColorSpace=F.outputColorSpace,te.batching=F.batching,te.batchingColor=F.batchingColor,te.instancing=F.instancing,te.instancingColor=F.instancingColor,te.instancingMorph=F.instancingMorph,te.skinning=F.skinning,te.morphTargets=F.morphTargets,te.morphNormals=F.morphNormals,te.morphColors=F.morphColors,te.morphTargetsCount=F.morphTargetsCount,te.numClippingPlanes=F.numClippingPlanes,te.numIntersection=F.numClipIntersection,te.vertexAlphas=F.vertexAlphas,te.vertexTangents=F.vertexTangents,te.toneMapping=F.toneMapping}function rm(M,F,te,K,j){F.isScene!==!0&&(F=H),Ye.resetTextureUnits();let Ae=F.fog,Be=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?F.environment:null,Ee=ne===null?R.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:ct.workingColorSpace,Ue=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Ke=E.get(K.envMap||Be,Ue),tt=K.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,ft=!!te.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),He=!!te.morphAttributes.position,ht=!!te.morphAttributes.normal,Pt=!!te.morphAttributes.color,wt=Qn;K.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(wt=R.toneMapping);let Mt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Kt=Mt!==void 0?Mt.length:0,ke=ze.get(K),an=b.state.lights;if(_e===!0&&(Q===!0||M!==J)){let At=M===J&&K.id===z;se.setState(K,M,At)}let _t=!1,Xi=!1;K.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==an.state.version||j.isBatchedMesh&&ke.batching===!1||!j.isBatchedMesh&&ke.batching===!0||j.isBatchedMesh&&ke.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&ke.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&ke.instancing===!1||!j.isInstancedMesh&&ke.instancing===!0||j.isSkinnedMesh&&ke.skinning===!1||!j.isSkinnedMesh&&ke.skinning===!0||j.isInstancedMesh&&ke.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&ke.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&ke.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&ke.instancingMorph===!1&&j.morphTexture!==null||ke.envMap!==Ke||K.fog===!0&&ke.fog!==Ae||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==se.numPlanes||ke.numIntersection!==se.numIntersection)||ke.vertexAlphas!==tt||ke.vertexTangents!==ft||ke.morphTargets!==He||ke.morphNormals!==ht||ke.morphColors!==Pt||ke.morphTargetsCount!==Kt||ke.numLightProbeGrids!==Gh(b.state.lightProbeGridArray)?_t=!0:(ke.outputColorSpace!==Ee||ke.toneMapping!==wt)&&(Xi=!0):(_t=!0,ke.__version=K.version);let Jt=ke.currentProgram;(_t===!0||Xi===!0)&&(Jt=Xi===!0?sm(K,F,j,Ee,wt):Rr(K,F,j),W&&K.isNodeMaterial&&W.onUpdateProgram(K,Jt,ke));let Na=!1,Ti=!1,$i=!1,gt=Jt.getUniforms(),$t=ke.uniforms;if(ve.useProgram(Jt.program)&&(Na=!0,Ti=!0,$i=!0),K.id!==z&&(z=K.id,Ti=!0),Na||J!==M){ve.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),gt.setValue(C,"projectionMatrix",M.projectionMatrix),gt.setValue(C,"viewMatrix",M.matrixWorldInverse);let Gt=gt.map.cameraPosition;Gt!==void 0&&Gt.setValue(C,de.setFromMatrixPosition(M.matrixWorld)),mt.logarithmicDepthBuffer&&gt.setValue(C,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&gt.setValue(C,"isOrthographic",M.isOrthographicCamera===!0),J!==M&&(J=M,Ti=!0,$i=!0)}if(ke.needsLights&&(an.state.sunShadowMap.length>0&&gt.setValue(C,"sunShadowMap",an.state.sunShadowMap,Ye),an.state.directionalShadowMap.length>0&&gt.setValue(C,"directionalShadowMap",an.state.directionalShadowMap,Ye),an.state.spotShadowMap.length>0&&gt.setValue(C,"spotShadowMap",an.state.spotShadowMap,Ye),an.state.pointShadowMap.length>0&&gt.setValue(C,"pointShadowMap",an.state.pointShadowMap,Ye)),j.isSkinnedMesh){gt.setOptional(C,j,"bindMatrix"),gt.setOptional(C,j,"bindMatrixInverse");let At=j.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),gt.setValue(C,"boneTexture",At.boneTexture,Ye))}j.isBatchedMesh&&(gt.setOptional(C,j,"batchingTexture"),gt.setValue(C,"batchingTexture",j._matricesTexture,Ye),gt.setOptional(C,j,"batchingIdTexture"),gt.setValue(C,"batchingIdTexture",j._indirectTexture,Ye),gt.setOptional(C,j,"batchingColorTexture"),j._colorsTexture!==null&&gt.setValue(C,"batchingColorTexture",j._colorsTexture,Ye));let zn=te.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&L.update(j,te,Jt),(Ti||ke.receiveShadow!==j.receiveShadow)&&(ke.receiveShadow=j.receiveShadow,gt.setValue(C,"receiveShadow",j.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&F.environment!==null&&($t.envMapIntensity.value=F.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=L_()),Ti){if(gt.setValue(C,"toneMappingExposure",R.toneMappingExposure),ke.needsLights&&am($t,$i),Ae&&K.fog===!0&&xe.refreshFogUniforms($t,Ae),xe.refreshMaterialUniforms($t,K,oe,q,b.state.transmissionRenderTarget[M.id]),ke.needsLights&&ke.numLightProbeGrids>0){let At=T,Gt=0;for(let Wn of b.state.lightProbeGridArray)Wn.texture!==null&&(At.textures[Gt]=Wn.texture,At.min[Gt]=Wn.boundingBox.min,At.max[Gt]=Wn.boundingBox.max,At.resolution[Gt]=Wn.resolution,At.intensity[Gt]=Wn.intensity,Gt++);for(let Wn in At)At[Wn].length=Gt;$t.probesSH.value=At.textures,$t.probesMin.value=At.min,$t.probesMax.value=At.max,$t.probesResolution.value=At.resolution,$t.probesIntensity.value=At.intensity}br.upload(C,Vh(ke),$t,Ye)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(br.upload(C,Vh(ke),$t,Ye),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&gt.setValue(C,"center",j.center),gt.setValue(C,"modelViewMatrix",j.modelViewMatrix),gt.setValue(C,"normalMatrix",j.normalMatrix),gt.setValue(C,"modelMatrix",j.matrixWorld),K.uniformsGroups!==void 0){let At=K.uniformsGroups;for(let Gt=0,Wn=At.length;Gt<Wn;Gt++){let Xh=At[Gt];Ie.update(Xh,Jt),Ie.bind(Xh,Jt)}}return Jt}function am(M,F){M.ambientLightColor.needsUpdate=F,M.sunLights.needsUpdate=F,M.sunLightShadows.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function om(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(M,F,te){let K=ze.get(M);K.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ze.get(M.texture).__webglTexture=F,ze.get(M.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:te,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){let te=ze.get(M);te.__webglFramebuffer=F,te.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(M,F=0,te=0){ne=M,ee=F,X=te;let K=null,j=!1,Ae=!1;if(M){let Ee=ze.get(M);if(Ee.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(C.FRAMEBUFFER,Ee.__webglFramebuffer),pe.copy(M.viewport),P.copy(M.scissor),ue=M.scissorTest,ve.viewport(pe),ve.scissor(P),ve.setScissorTest(ue),z=-1;return}else if(Ee.__webglFramebuffer===void 0)Ye.setupRenderTarget(M);else if(Ee.__hasExternalTextures)Ye.rebindTextures(M,ze.get(M.texture).__webglTexture,ze.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let tt=M.depthTexture;if(Ee.__boundDepthTexture!==tt){if(tt!==null&&ze.has(tt)&&(M.width!==tt.image.width||M.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(M)}}let Ue=M.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ae=!0);let Ke=ze.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ke[F])?K=Ke[F][te]:K=Ke[F],j=!0):M.samples>0&&Ye.useMultisampledRTT(M)===!1?K=ze.get(M).__webglMultisampledFramebuffer:Array.isArray(Ke)?K=Ke[te]:K=Ke,pe.copy(M.viewport),P.copy(M.scissor),ue=M.scissorTest}else pe.copy(Re).multiplyScalar(oe).round(),P.copy(qe).multiplyScalar(oe).round(),ue=Ge;if(te!==0&&(K=B),ve.bindFramebuffer(C.FRAMEBUFFER,K)&&ve.drawBuffers(M,K),ve.viewport(pe),ve.scissor(P),ve.setScissorTest(ue),j){let Ee=ze.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ee.__webglTexture,te)}else if(Ae){let Ee=F;for(let Ue=0;Ue<M.textures.length;Ue++){let Ke=ze.get(M.textures[Ue]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ue,Ke.__webglTexture,te,Ee)}}else if(M!==null&&te!==0){let Ee=ze.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ee.__webglTexture,te)}z=-1};function Wh(M){let F=ze.get(M);return(F.__readFormat!==M.format||F.__readType!==M.type)&&(F.__readFormat=M.format,F.__readType=M.type,F.__formatReadable=mt.textureFormatReadable(M.format),F.__typeReadable=mt.textureTypeReadable(M.type)),F}this.readRenderTargetPixels=function(M,F,te,K,j,Ae,Be,Ee=0){if(!(M&&M.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Be!==void 0&&(Ue=Ue[Be]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let Ke=ve.getBoundFramebuffer(C.READ_FRAMEBUFFER);ve.bindFramebuffer(C.READ_FRAMEBUFFER,Ue);try{let tt=M.textures[Ee],ft=tt.format,He=tt.type;M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ee);let ht=Wh(tt);if(ht.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-K&&te>=0&&te<=M.height-j&&C.readPixels(F,te,K,j,Me.convert(ft),Me.convert(He),Ae)}finally{ve.bindFramebuffer(C.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(M,F,te,K,j,Ae,Be,Ee=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Be!==void 0&&(Ue=Ue[Be]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(F>=0&&F<=M.width-K&&te>=0&&te<=M.height-j){let Ke=ve.getBoundFramebuffer(C.READ_FRAMEBUFFER);ve.bindFramebuffer(C.READ_FRAMEBUFFER,Ue);let tt=M.textures[Ee],ft=tt.format,He=tt.type;M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ee);let ht=Wh(tt);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Pt),C.bufferData(C.PIXEL_PACK_BUFFER,Ae.byteLength,C.STREAM_READ),C.readPixels(F,te,K,j,Me.convert(ft),Me.convert(He),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(C.READ_FRAMEBUFFER,Ke);let wt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await sp(C,wt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Pt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Ae),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(Pt),C.deleteSync(wt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,F=null,te=0){let K=Math.pow(2,-te),j=Math.floor(M.image.width*K),Ae=Math.floor(M.image.height*K),Be=F!==null?F.x:0,Ee=F!==null?F.y:0;Ye.setTexture2D(M,0),ve.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,te,0,0,Be,Ee,j,Ae),ve.unbindTexture()},this.copyTextureToTexture=function(M,F,te=null,K=null,j=0,Ae=0){let Be,Ee,Ue,Ke,tt,ft,He,ht,Pt,wt=M.isCompressedTexture?M.mipmaps[Ae]:M.image;if(te!==null)Be=te.max.x-te.min.x,Ee=te.max.y-te.min.y,Ue=te.isBox3?te.max.z-te.min.z:1,Ke=te.min.x,tt=te.min.y,ft=te.isBox3?te.min.z:0;else{let gt=Math.pow(2,-j);Be=Math.floor(M.width*gt),Ee=Math.floor(M.height*gt),M.isDataArrayTexture?Ue=wt.depth:M.isData3DTexture?Ue=Math.floor(wt.depth*gt):Ue=1,Ke=0,tt=0,ft=0}K!==null?(He=K.x,ht=K.y,Pt=K.z):(He=0,ht=0,Pt=0);let Mt=Me.convert(F.format),Kt=Me.convert(F.type),ke;F.isData3DTexture?(Ye.setTexture3D(F,0),ke=C.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ye.setTexture2DArray(F,0),ke=C.TEXTURE_2D_ARRAY):(Ye.setTexture2D(F,0),ke=C.TEXTURE_2D),ve.activeTexture(C.TEXTURE0),ve.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,F.flipY),ve.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ve.pixelStorei(C.UNPACK_ALIGNMENT,F.unpackAlignment);let an=ve.getParameter(C.UNPACK_ROW_LENGTH),_t=ve.getParameter(C.UNPACK_IMAGE_HEIGHT),Xi=ve.getParameter(C.UNPACK_SKIP_PIXELS),Jt=ve.getParameter(C.UNPACK_SKIP_ROWS),Na=ve.getParameter(C.UNPACK_SKIP_IMAGES);ve.pixelStorei(C.UNPACK_ROW_LENGTH,wt.width),ve.pixelStorei(C.UNPACK_IMAGE_HEIGHT,wt.height),ve.pixelStorei(C.UNPACK_SKIP_PIXELS,Ke),ve.pixelStorei(C.UNPACK_SKIP_ROWS,tt),ve.pixelStorei(C.UNPACK_SKIP_IMAGES,ft);let Ti=M.isDataArrayTexture||M.isData3DTexture,$i=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){let gt=ze.get(M),$t=ze.get(F),zn=ze.get(gt.__renderTarget),At=ze.get($t.__renderTarget);ve.bindFramebuffer(C.READ_FRAMEBUFFER,zn.__webglFramebuffer),ve.bindFramebuffer(C.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Gt=0;Gt<Ue;Gt++)Ti&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ze.get(M).__webglTexture,j,ft+Gt),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ze.get(F).__webglTexture,Ae,Pt+Gt)),C.blitFramebuffer(Ke,tt,Ke+Be,tt+Ee,He,ht,He+Be,ht+Ee,C.DEPTH_BUFFER_BIT,C.NEAREST);ve.bindFramebuffer(C.READ_FRAMEBUFFER,null),ve.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(j!==0||M.isRenderTargetTexture||ze.has(M)){let gt=ze.get(M),$t=ze.get(F);ve.bindFramebuffer(C.READ_FRAMEBUFFER,Z),ve.bindFramebuffer(C.DRAW_FRAMEBUFFER,$);for(let zn=0;zn<Ue;zn++)Ti?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,gt.__webglTexture,j,ft+zn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,gt.__webglTexture,j),$i?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,$t.__webglTexture,Ae,Pt+zn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,$t.__webglTexture,Ae),j!==0?C.blitFramebuffer(Ke,tt,Ke+Be,tt+Ee,He,ht,He+Be,ht+Ee,C.COLOR_BUFFER_BIT,C.NEAREST):$i?C.copyTexSubImage3D(ke,Ae,He,ht,Pt+zn,Ke,tt,Be,Ee):C.copyTexSubImage2D(ke,Ae,He,ht,Ke,tt,Be,Ee);ve.bindFramebuffer(C.READ_FRAMEBUFFER,null),ve.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else $i?M.isDataTexture||M.isData3DTexture?C.texSubImage3D(ke,Ae,He,ht,Pt,Be,Ee,Ue,Mt,Kt,wt.data):F.isCompressedArrayTexture?C.compressedTexSubImage3D(ke,Ae,He,ht,Pt,wt.width,wt.height,Ue,Mt,wt.data):C.texSubImage3D(ke,Ae,He,ht,Pt,Be,Ee,Ue,Mt,Kt,wt):M.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Ae,He,ht,Be,Ee,Mt,Kt,wt.data):M.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Ae,He,ht,wt.width,wt.height,Mt,wt.data):C.texSubImage2D(C.TEXTURE_2D,Ae,He,ht,Be,Ee,Mt,Kt,wt);ve.pixelStorei(C.UNPACK_ROW_LENGTH,an),ve.pixelStorei(C.UNPACK_IMAGE_HEIGHT,_t),ve.pixelStorei(C.UNPACK_SKIP_PIXELS,Xi),ve.pixelStorei(C.UNPACK_SKIP_ROWS,Jt),ve.pixelStorei(C.UNPACK_SKIP_IMAGES,Na),Ae===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&C.generateMipmap(ke),ve.unbindTexture()},this.initRenderTarget=function(M){ze.get(M).__webglFramebuffer===void 0&&Ye.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ye.setTextureCube(M,0):M.isData3DTexture?Ye.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ye.setTexture2DArray(M,0):Ye.setTexture2D(M,0),ve.unbindTexture()},this.resetState=function(){ee=0,X=0,ne=null,ve.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};function Hp(i){let e=document.querySelector("#stations"),t=i.map(({x:s,z:r,yaw:a},l)=>{let o=l===5,c=document.createElement("button");c.hidden=!0,c.dataset.do="open:"+vt[l],c.className="stationPin"+(o?" royal":l===6?" couturePin":""),c.innerHTML="<i>"+Oe(l===0?"discover":za[l],39)+"</i>"+bn[l],e.append(c);let u=a*Math.PI/180;return{i:l,button:c,x:s,z:r,anchor:new G(s+Math.sin(u),o?2.48:0,r+Math.cos(u))}}),n=new G;return(s,r,a)=>{let l=[];for(let o of t)o.dist=Math.hypot(r.x-o.x,r.z-o.z);t.sort((o,c)=>+(c.i===a)-+(o.i===a)||o.dist-c.dist);for(let{i:o,anchor:c,button:u,dist:h}of t){n.copy(c).project(s);let d=o===a,f=Math.round(960*(1+n.x)),p=Math.round(540*(1-n.y))+(o===5?0:63),x=n.z>1||n.z<-1||f<-110||f>2030||p<175||p>870,m=!d&&(r.z<-9||h>16||l.length>=3);d&&x&&(f=960,p=480),f=Math.max(185,Math.min(1735,f)),f<460&&p>730&&(f=460),f<330&&p<520&&(f=330),f>1510&&(p<380||p>795)&&(f=1510),Math.abs(f-960)<285&&(p=Math.min(p,510));let g=!d&&x||m||l.some(_=>Math.abs(_.x-f)<316&&Math.abs(_.y-p)<100);u.hidden!==g&&(u.hidden=g),!g&&(u.style.left=f+"px",u.style.top=p+"px",u.classList.toggle("nearest",d),l.push({x:f,y:p}))}}}var jl={x:4.98,y:0,z:-5.58,yaw:-17,scale:.89},Jl={maxAbsX:12.89,minZ:-19.75,maxZ:8.38,vip:{gateZ:-7.95,gateHalfWidth:3.03,innerZ:-8.64,innerHalfWidth:2.98,flareZ:-9.7,slope:.34}},N_=.39;function D_(i){let e=(t,{x:n,z:s,yaw:r=0},a,l)=>({id:t,type:"rectXZ",x:n,z:s,yaw:r,width:a,depth:l});return[...i.racks.map(t=>e("island"+t.id,t,5,1.6)),e("exclusive",i.exclusive,6.64,2.51),e("champion_frame",jl,2.94,1.07),e("westPodium",{x:-5.7,z:-5.85},2.6,1.9),e("westSeat",{x:-6.6,z:-4.95},1.1,1.2),e("eastPodium",{x:11.4,z:.25},2.7,2.8),e("cashier",{x:7.7,z:-7.72},4.4,1.25),e("suite",{x:0,z:-18},5.7,2.55),e("vipBack",{x:0,z:-20.1},15,2),e("vip3",{x:-4.46,z:-15.19,yaw:69},4.5,1.23),e("vip4",{x:4.46,z:-15.19,yaw:-69},4.5,1.23),e("pass",{x:2.95,z:-7.8},.94,.35)]}function Wp(i){let e=D_(i).map(({x:o,z:c,yaw:u,width:h,depth:d})=>{let f=u*Math.PI/180,p=Math.cos(f),x=Math.sin(f);return(m,g)=>Math.hypot(Math.max(0,Math.abs((m-o)*p-(g-c)*x)-h/2),Math.max(0,Math.abs((m-o)*x+(g-c)*p)-d/2))}),t=e.slice(0,i.racks.length),n=e[i.racks.length];function s(o,c,u){let h=Jl.vip;return c>Jl.maxZ||c<Jl.minZ||Math.abs(o)>Jl.maxAbsX||c<h.innerZ&&(!u||Math.abs(o)>h.innerHalfWidth+Math.max(0,h.flareZ-c)*h.slope)||c<h.gateZ&&(!u||Math.abs(o)>h.gateHalfWidth)?!1:!e.some(d=>d(o,c)<N_)}function r(o,c){let u=t.map(d=>d(o,c));u.push(c<-9?0:Math.hypot(Math.max(0,Math.abs(o)-3.4),c+8.35),n(o,c));let h=Math.min(...u);return h<2.4?u.indexOf(h):-1}function a(o,c,u){let h=Math.ceil(Math.hypot(o.x-c.x,o.z-c.z)*9);for(let d=1;d<=h;d++)if(!s(o.x+(c.x-o.x)*d/h,o.z+(c.z-o.z)*d/h,u))return!1;return!0}function l(o,c,u=!1){if(a(o,c,u))return[c];if(!s(c.x,c.z,u))return[];let h=[{x:o.x,z:o.z,g:0,f:0}],d=new Map;for(;h.length;){let f=0;for(let x=1;x<h.length;x++)h[x].f<h[f].f&&(f=x);let p=h.splice(f,1)[0];if(Math.hypot(p.x-c.x,p.z-c.z)<.8&&a(p,c,u)){let x=[c];for(let m=p;m.from;m=m.from)a(m.from,x[0],u)||x.unshift(m);return x}for(let x=-.5;x<=.5;x+=.5)for(let m=-.5;m<=.5;m+=.5){let g=p.x+x,_=p.z+m,S=p.g+Math.hypot(x,m),T=Math.round(g*2)*200+Math.round(_*2);(d.get(T)??1/0)<=S||!a(p,{x:g,z:_},u)||(d.set(T,S),h.push({x:g,z:_,g:S,f:S+Math.hypot(g-c.x,_-c.z),from:p}))}}return[]}return{clear:s,route:l,nearby:r,line:a}}function Xp(i,e,t){return i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t}function $p({avatar:i,scene:e,shadow:t,floorHeight:n}){i.name="official_avatar_pink",i.traverse(l=>{l.isMesh&&(l.material.envMap=e.environment,l.material.envMapIntensity=l.material.name==="dz_socks"?.24:.34)}),e.add(i);let s=["L","R"].map((l,o)=>({sign:o?-1:1,hand:i.getObjectByName("hand_"+l),leg:i.getObjectByName("leg_"+l),sock:i.getObjectByName("socks_"+l)})),r=i.children.filter(l=>!/^(socks|leg|hand)_/.test(l.name));t(i,0,0,0,1.28,.94,.46);for(let l of s)l.contact=t(i,l.sign*.14,.002,0,.52,.61,1);let a=0;return(l,o,c,u)=>{if(i.visible=!u,(i.position.x!==l.x||i.position.z!==l.z)&&i.position.set(l.x,n(l.x,l.z),l.z),i.rotation.y=l.angle,u)return;a+=o*l.walk*4.5;let h=Math.min(1,l.walk/2.8),d=.024*h*Math.cos(a)**2;for(let f of r)f.position.y=d;for(let{sign:f,hand:p,leg:x,sock:m,contact:g}of s){let _=f*h*Math.sin(a),S=.075*h*Math.max(0,f*Math.cos(a));m.position.y=x.position.y=S,m.position.z=x.position.z=.104*_,g.position.z=m.position.z,g.material.opacity=1-S*7,p.position.y=.64+d,p.rotation.z=-f*(.32+.028*Math.sin(c*2.5)),p.rotation.x=.47*_}}}var U_=new Float64Array(1),pw=new Int32Array(U_.buffer);function nh(i,e){if(e===Eu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===vr||e===Ma){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===vr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function qp(i){let e=new Map,t=new Map,n=i.clone();return Yp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),l=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=l.map(function(o){return t.get(o)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Yp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Yp(i.children[n],e.children[n],t)}var Ql=class extends jn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ch(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new ec(t,ut.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ec(t,ut.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Sh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Mi.extractUrlBase(e);a=Mi.resolveURL(c,this.path)}else a=Mi.extractUrlBase(e);this.manager.itemStart(e);let l=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},o=new fr(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},l)}catch(u){l(u)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},l={},o=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===Qp){try{a[ut.KHR_BINARY_GLTF]=new wh(e)}catch(h){s&&s(h);return}r=JSON.parse(a[ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(o.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ph(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case ut.KHR_MATERIALS_UNLIT:a[h]=new oh;break;case ut.KHR_DRACO_MESH_COMPRESSION:a[h]=new Th(r,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:a[h]=new Ah;break;case ut.KHR_MESH_QUANTIZATION:a[h]=new Eh;break;default:d.indexOf(h)>=0&&l[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(l),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function O_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function It(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ah=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,o=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ze(16777215);o.color!==void 0&&u.setRGB(o.color[0],o.color[1],o.color[2],cn);let h=o.range!==void 0?o.range:0;switch(o.type){case"directional":c=new ms(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new fs(u),c.distance=h;break;case"spot":c=new ha(u),c.distance=h,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return c.position.set(0,0,0),ri(c,o),o.intensity!==void 0&&(c.intensity=o.intensity),c.name=t.createUniqueName(o.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],l=(r.extensions&&r.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(o){return n._getNodeRef(t.cache,l,o)})}},oh=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return nn}extendParams(e,t,n){let s=[];e.color=new Ze(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],cn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ut))}return Promise.all(s)}},lh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ch=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return It(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new je(r,r)}return Promise.all(s)}},uh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return It(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},hh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){return It(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},dh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return It(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},fh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){return It(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ze(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],cn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ut)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},ph=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return It(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},mh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){return It(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ze().setRGB(r[0],r[1],r[2],cn),Promise.all(s)}},gh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){return It(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},yh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){return It(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ze().setRGB(r[0],r[1],r[2],cn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ut)),Promise.all(s)}},xh=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){return It(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},_h=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return It(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},vh=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},bh=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],l=s.images[a.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,a.source,o)}},Mh=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],l=s.images[a.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,a.source,o)}},ec=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(l){let o=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(l,o,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Sh=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Un.TRIANGLES&&c.mode!==Un.TRIANGLE_STRIP&&c.mode!==Un.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,l=[],o={};for(let c in a)l.push(this.parser.getDependency("accessor",a[c]).then(u=>(o[c]=u,o[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let p of h){let x=new Qe,m=new G,g=new mn,_=new G(1,1,1),S=new cs(p.geometry,p.material,d);for(let A=0;A<d;A++)o.TRANSLATION&&m.fromBufferAttribute(o.TRANSLATION,A),o.ROTATION&&g.fromBufferAttribute(o.ROTATION,A),o.SCALE&&_.fromBufferAttribute(o.SCALE,A),S.setMatrixAt(A,x.compose(m,g,_));let T=null;for(let A in o)if(A==="_COLOR_0"){let b=o[A];S.instanceColor=new mi(b.array,b.itemSize,b.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(T===null){let y=S.geometry;T=new tn,T.name=y.name;for(let w in y.attributes)T.setAttribute(w,y.attributes[w]);for(let w in y.morphAttributes)T.morphAttributes[w]=y.morphAttributes[w];y.index!==null&&T.setIndex(y.index),T.morphTargetsRelative=y.morphTargetsRelative;for(let w of y.groups)T.addGroup(w.start,w.count,w.materialIndex);y.boundingBox!==null&&(T.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(T.boundingSphere=y.boundingSphere.clone()),T.drawRange.start=y.drawRange.start,T.drawRange.count=y.drawRange.count,T.userData=Object.assign({},y.userData),S.geometry=T}let b=o[A];T.setAttribute(A,new mi(b.array,b.itemSize,b.normalized))}Rt.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),f.push(S)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Qp="glTF",Ea=12,Zp={JSON:1313821514,BIN:5130562},wh=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ea),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Qp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ea,r=new DataView(e,Ea),a=0;for(;a<s;){let l=r.getUint32(a,!0);a+=4;let o=r.getUint32(a,!0);if(a+=4,o===Zp.JSON){let c=new Uint8Array(e,Ea+a,l);this.content=n.decode(c)}else if(o===Zp.BIN){let c=Ea+a;this.body=e.slice(c,c+l)}a+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Th=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,l={},o={},c={};for(let u in a){let h=Ch[u]||u.toLowerCase();l[h]=a[u]}for(let u in e.attributes){let h=Ch[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Tr[d.componentType];c[h]=f.name,o[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let p in f.attributes){let x=f.attributes[p],m=o[p];m!==void 0&&(x.normalized=m)}h(f)},l,c,cn,d)})})}},Ah=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Eh=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},tc=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=l*2,c=l*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,p=e*c,x=p-c,m=-2*f+3*d,g=f-d,_=1-m,S=g-d+h;for(let T=0;T!==l;T++){let A=a[x+T+l],b=a[x+T+o]*u,y=a[p+T+l],w=a[p+T]*u;r[T]=_*A+S*b+m*y+g*w}return r}},z_=new mn,Rh=class extends tc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return z_.fromArray(r).normalize().toArray(r),r}},Un={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Tr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Kp={9728:Tt,9729:Ht,9984:xr,9985:il,9986:ma,9987:ei},Jp={33071:Pn,33648:js,10497:Di},ih={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ch={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Vi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},F_={CUBICSPLINE:void 0,LINEAR:rs,STEP:ss},sh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function B_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new hs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:An})),i.DefaultMaterial}function ws(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ri(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function k_(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],l=[],o=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;l.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;o.push(d)}}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(o)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function G_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function V_(i){let e,t=i.extensions&&i.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+rh(t.attributes):e=i.indices+":"+rh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+rh(i.targets[n]);return e}function rh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ih(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function H_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var W_=new Qe,Ph=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new O_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let o=l.match(/Version\/(\d+)/);s=n&&o?parseInt(o[1],10):-1,r=l.indexOf("Firefox")>-1,a=r?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new la(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new da(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new fr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let l={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ws(r,l,s),ri(l,s),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(l)})).then(function(){for(let o of l.scenes)o.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let l=0,o=a.length;l<o;l++)e[a[l]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,l)=>{let o=this.associations.get(a);o!=null&&this.associations.set(l,o);for(let[c,u]of a.children.entries())r(u,l.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Mi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=ih[s.type],l=Tr[s.componentType],o=s.normalized===!0,c=new l(s.count*a);return Promise.resolve(new Yt(c,a,o))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let l=a[0],o=ih[s.type],c=Tr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*o,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,m;if(f&&f!==h){let g=Math.floor(d/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,S=t.cache.get(_);S||(x=new c(l,g*f,s.count*f/u),S=new os(x,f/u),t.cache.add(_,S)),m=new Ui(S,o,d%f/u,p)}else l===null?x=new c(s.count*o):x=new c(l,d,s.count*o),m=new Yt(x,o,p);if(s.sparse!==void 0){let g=ih.SCALAR,_=Tr[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,T=s.sparse.values.byteOffset||0,A=new _(a[1],S,s.sparse.count*g),b=new c(a[2],T,s.sparse.count*o);l!==null&&(m=new Yt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,w=A.length;y<w;y++){let N=A[y];if(m.setX(N,b[y*o]),o>=2&&m.setY(N,b[y*o+1]),o>=3&&m.setZ(N,b[y*o+2]),o>=4&&m.setW(N,b[y*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],l=this.textureLoader;if(a.uri){let o=n.manager.getHandler(a.uri);o!==null&&(l=o)}return this.loadTextureImage(e,r,l)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],l=r.images[t],o=(l.uri||l.bufferView)+":"+a.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||l.name||"",u.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(u.name=l.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=Kp[d.magFilter]||Ht,u.minFilter=Kp[d.minFilter]||ei,u.wrapS=Jp[d.wrapS]||Di,u.wrapT=Jp[d.wrapT]||Di,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Tt&&u.minFilter!==Ht,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],l=self.URL||self.webkitURL,o=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)o=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return o=l.createObjectURL(f),o});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(o).then(function(d){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(m){let g=new Ot(m);g.needsUpdate=!0,f(g)}),t.load(Mi.resolveURL(d,r.path),x,void 0,p)})})}let h=u.then(function(d){return c===!0&&l.revokeObjectURL(o),ri(d,a),d.userData.mimeType=a.mimeType||H_(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ut.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let o=r.associations.get(a);a=r.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(a,l),r.associations.set(a,o)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new hr,hn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(l,o)),n=o}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new ur,hn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(l,o)),n=o}if(s||r||a){let l="ClonedMaterial:"+n.uuid+":";s&&(l+="derivative-tangents:"),r&&(l+="vertex-colors:"),a&&(l+="flat-shading:");let o=this.cache.get(l);o||(o=n.clone(),r&&(o.vertexColors=!0),a&&(o.flatShading=!0),s&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(l,o),this.associations.set(o,this.associations.get(n))),n=o}e.material=n}getMaterialType(){return hs}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,l={},o=r.extensions||{},c=[];if(o[ut.KHR_MATERIALS_UNLIT]){let h=s[ut.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(l,r,t))}else{let h=r.pbrMetallicRoughness||{};if(l.color=new Ze(1,1,1),l.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;l.color.setRGB(d[0],d[1],d[2],cn),l.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",h.baseColorTexture,Ut)),l.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,l.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,l)})))}r.doubleSided===!0&&(l.side=sn);let u=r.alphaMode||sh.OPAQUE;if(u===sh.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,u===sh.MASK&&(l.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==nn&&(c.push(t.assignTexture(l,"normalMap",r.normalTexture)),l.normalScale=new je(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;l.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==nn&&(c.push(t.assignTexture(l,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==nn){let h=r.emissiveFactor;l.emissive=new Ze().setRGB(h[0],h[1],h[2],cn)}return r.emissiveTexture!==void 0&&a!==nn&&c.push(t.assignTexture(l,"emissiveMap",r.emissiveTexture,Ut)),Promise.all(c).then(function(){let h=new a(l);return r.name&&(h.name=r.name),ri(h,r),t.associations.set(h,{materials:e}),r.extensions&&ws(s,h,r),h})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(l){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(o){return jp(o,l,t)})}let a=[];for(let l=0,o=e.length;l<o;l++){let c=e[l],u=V_(c),h=s[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=jp(new tn,c,t),c.mode===Un.TRIANGLE_STRIP?d=d.then(f=>nh(f,Ma)):c.mode===Un.TRIANGLE_FAN&&(d=d.then(f=>nh(f,vr))),s[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,l=[];for(let o=0,c=a.length;o<c;o++){let u=a[o].material===void 0?B_(this.cache):this.getDependency("material",a[o].material);l.push(u)}return l.push(t.loadGeometries(a)),Promise.all(l).then(async function(o){let c=o.slice(0,o.length-1),u=o[o.length-1],h=[];for(let f=0,p=u.length;f<p;f++){let x=u[f],m=a[f],g,_=c[f];if(m.mode===Un.TRIANGLES||m.mode===Un.TRIANGLE_STRIP||m.mode===Un.TRIANGLE_FAN||m.mode===void 0){let S=r.isSkinnedMesh===!0,T=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");S&&T===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=S&&T?new Jr(x,_):new Ct(x,_),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Un.LINES)g=new Qr(x,_);else if(m.mode===Un.LINE_STRIP)g=new us(x,_);else if(m.mode===Un.LINE_LOOP)g=new ea(x,_);else if(m.mode===Un.POINTS)g=new ta(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&G_(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),ri(g,r),m.extensions&&ws(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&ws(s,h[0],r),h[0];let d=new wn;r.extensions&&ws(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vt(Ms.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ps(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ri(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,l=[],o=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){l.push(h);let d=new Qe;r!==null&&d.fromArray(r.array,c*16),o.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new jr(l,o)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],l=[],o=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],p=s.samplers[f.sampler],x=f.target,m=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),l.push(this.getDependency("accessor",g)),o.push(this.getDependency("accessor",_)),c.push(p),u.push(x))}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(o),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],p=h[2],x=h[3],m=h[4],g=[];for(let S=0,T=d.length;S<T;S++){let A=d[S],b=f[S],y=p[S],w=x[S],N=m[S];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let R=n._createAnimationTracks(A,b,y,w,N);if(R)for(let k=0;k<R.length;k++)g.push(R[k])}let _=new dr(r,void 0,g);return ri(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(l){if(l.isMesh)for(let o=0,c=s.weights.length;o<c;o++)l.morphTargetInfluences[o]=s.weights[o]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],l=s.children||[];for(let c=0,u=l.length;c<u;c++)a.push(n.getDependency("node",l[c]));let o=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),o]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,W_)});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,p=h[0];u.pivot=new G().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",l=[],o=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return o&&l.push(o),r.camera!==void 0&&l.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let u;if(r.isBone===!0?u=new cr:c.length>1?u=new wn:c.length===1?u=c[0]:u=new Rt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),ri(u,r),r.extensions&&ws(n,u,r),r.matrix!==void 0){let h=new Qe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new wn;n.name&&(r.name=s.createUniqueName(n.name)),ri(r,n),n.extensions&&ws(t,r,n);let a=n.nodes||[],l=[];for(let o=0,c=a.length;o<c;o++)l.push(s.getDependency("node",a[o]));return Promise.all(l).then(function(o){for(let u=0,h=o.length;u<h;u++){let d=o[u];d.parent!==null?r.add(qp(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof hn||d instanceof Ot)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],l=e.name?e.name:e.uuid,o=[];function c(f){f.morphTargetInfluences&&o.push(f.name?f.name:f.uuid)}Vi[r.path]===Vi.weights?(c(e),e.isGroup&&e.children.forEach(c)):o.push(l);let u;switch(Vi[r.path]){case Vi.weights:u=_i;break;case Vi.rotation:u=Jn;break;case Vi.translation:case Vi.scale:u=bi;break;default:switch(n.itemSize){case 1:u=_i;break;case 2:case 3:default:u=bi;break}break}let h=s.interpolation!==void 0?F_[s.interpolation]:rs,d=this._getArrayFromAccessor(n);for(let f=0,p=o.length;f<p;f++){let x=new u(o[f]+"."+Vi[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ih(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Jn?Rh:tc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function X_(i,e,t){let n=e.attributes,s=new Tn;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],o=l.min,c=l.max;if(o!==void 0&&c!==void 0){if(s.set(new G(o[0],o[1],o[2]),new G(c[0],c[1],c[2])),l.normalized){let u=Ih(Tr[l.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let l=new G,o=new G;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(o.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),o.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),o.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=Ih(Tr[d.componentType]);o.multiplyScalar(x)}l.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(l)}i.boundingBox=s;let a=new gn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function jp(i,e,t){let n=e.attributes,s=[];function r(a,l){return t.getDependency("accessor",a).then(function(o){i.setAttribute(l,o)})}for(let a in n){let l=Ch[a]||a.toLowerCase();l in i.attributes||s.push(r(n[a],l))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(l){i.setIndex(l)});s.push(a)}return ct.workingColorSpace!==cn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),ri(i,e),X_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?k_(i,e.targets,t):i})}var Ra=class i extends Ct{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new Ze(t.color):new Ze(8355711),r=t.textureWidth||512,a=t.textureHeight||512,l=t.clipBias||0,o=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new ln,h=new G,d=new G,f=new G,p=new Qe,x=new G(0,0,-1),m=new pt,g=new G,_=new G,S=new pt,T=new Qe,A=new un(r,a,{samples:c,type:En}),b=new Dn({name:o.name!==void 0?o.name:"unspecified",uniforms:Hl.clone(o.uniforms),fragmentShader:o.fragmentShader,vertexShader:o.vertexShader});b.uniforms.tDiffuse.value=A.texture,b.uniforms.color.value=s,b.uniforms.textureMatrix.value=T,this.material=b,this.onBeforeRender=function(y,w,N){let R=this.getReflectionCamera(N);if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(N.matrixWorld),p.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(p),g.subVectors(d,f),g.dot(h)>0===!0&&this.forceUpdate===!1)return;g.reflect(h).negate(),g.add(d),p.extractRotation(N.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(f),_.subVectors(d,x),_.reflect(h).negate(),_.add(d),R.position.copy(g),R.up.set(0,1,0),R.up.applyMatrix4(p),R.up.reflect(h),R.lookAt(_),R.far=N.far,R.updateMatrixWorld(),R.projectionMatrix.copy(N.projectionMatrix),R.projectionMatrix.elements[8]*=-1,R.projectionMatrix.elements[12]*=-1,T.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),T.multiply(R.projectionMatrix),T.multiply(R.matrixWorldInverse),T.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(R.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let W=R.projectionMatrix;R.isOrthographicCamera?(S.x=(Math.sign(m.x)+W.elements[8])/W.elements[0],S.y=(Math.sign(m.y)+W.elements[9])/W.elements[5],S.z=-N.far,S.w=1):(S.x=(Math.sign(m.x)+W.elements[8])/W.elements[0],S.y=(Math.sign(m.y)+W.elements[9])/W.elements[5],S.z=-1,S.w=(1+W.elements[10])/W.elements[14]),m.multiplyScalar(2/m.dot(S)),W.elements[2]=m.x,W.elements[6]=m.y,R.isOrthographicCamera?(W.elements[10]=m.z-l,W.elements[14]=m.w-1):(W.elements[10]=m.z+1-l,W.elements[14]=m.w),n.visible=!1;let B=y.getRenderTarget(),Z=y.xr.enabled,$=y.shadowMap.autoUpdate;y.xr.enabled=!1,y.shadowMap.autoUpdate=!1,y.setRenderTarget(A),y.state.buffers.depth.setMask(!0),y.autoClear===!1&&y.clear(),y.render(w,R),y.xr.enabled=Z,y.shadowMap.autoUpdate=$,y.setRenderTarget(B);let ee=N.viewport;ee!==void 0&&y.state.viewport(ee),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=()=>{super.dispose(),A.dispose(),n.material.dispose()},this.getReflectionCamera=function(y){let w=this._reflectionCameras.get(y);return w===void 0&&(w=y.clone(),this._reflectionCameras.set(y,w)),w}}};Ra.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Hi={units:"m",axes:"Y up, north = -Z, yaw in degrees",hall:{width:28,depth:18,height:6.8,radius:1.4},vip:{outline:[[-3.8,-9],[3.8,-9],[7.8,-20.5],[-7.8,-20.5]],opening:7.2},racks:[{id:1,x:-9.8,z:-5.2,angle:38,yaw:38,name:"\u4E0A\u88C5\u4E0E\u5916\u5957",en:"TOPS & OUTERWEAR",jelly:"glass",items:[3,2,1,6,26]},{id:2,x:-10.6,z:2.4,angle:90,yaw:90,name:"\u8FDE\u8863\u88D9\u4E0E\u751C\u7F8E\u5957\u88C5",en:"DRESSES & SETS",jelly:"lilac",items:[25,3,24,6,19]},{id:3,x:-4.6,z:6.4,angle:0,yaw:0,name:"\u4E0B\u88C5\u4E0E\u77ED\u88D9",en:"BOTTOMS & SKIRTS",jelly:"ice",items:[4,5,4,5,4]},{id:4,x:3.6,z:6.4,angle:0,yaw:0,name:"\u978B\u5C65\u4E0E\u5305\u5305",en:"SHOES & BAGS",jelly:"glass",items:[7,10,8,11,9]},{id:5,x:10,z:4.4,angle:-38,yaw:38,name:"\u914D\u9970\u3001\u5E3D\u9970\u4E0E\u6F6E\u73A9",en:"ACCESSORIES & EXTRAS",jelly:"ice",items:[16,13,12,17,15]}],angleNote:"\u2464 \u6807\u6CE8 -38\xB0 \u6309\u53F3\u4FA7\u5C40\u90E8\u8F74\u6362\u7B97\uFF0C\u4E16\u754C\u957F\u8F74\u4E0E\u53C2\u8003\u56FE\u4E00\u6837\u7531\u897F\u5357\u6307\u5411\u4E1C\u5317\u3002",exclusive:{x:9.6,z:-4.8,yaw:-34,items:[22,20,19,21,23],prices:[120,180,260,180,120]},orthoHeight:31.65,paidFront:[[7.18,2.13,-1.05],[9.67,2.15,-4.8],65],cameras:{grand_hero:[[-.46,2.93,7.49],[0,1.8,-5.5],67],grand_hud:[[-.46,2.67,7.42],[0,1.73,-6],69],topdown_45:[[0,50,23.9],[0,0,-7.35],58],vip_interior:[[0,1.72,-9.14],[0,2.95,-17.7],78],paid_closeup:[[4.19,2.09,-2.11],[9.6,2.12,-3.17],72.5]},groups:[{id:"foundation",x:0,z:0,yaw:0,mode:"normal",content:[{model:"hallFloor",x:0,y:0,z:0,scale:1,yaw:0},{model:"vipFloor",x:0,y:0,z:-14.75,scale:1,yaw:0}]},{id:"roof",x:0,z:0,yaw:0,mode:"ceiling",content:[{model:"hallCeiling",x:0,y:6.8,z:0,scale:1,yaw:0},{model:"vipCeiling",x:0,y:6.8,z:-14.75,scale:1,yaw:0},{model:"atrium",x:0,y:0,z:0,scale:1,yaw:0},{model:"spot",x:-12,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:-12,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:-10,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:-10,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:-8,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:-8,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:-6,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:-6,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:-4,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:-4,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:-2,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:-2,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:0,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:0,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:2,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:2,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:4,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:4,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:6,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:6,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:8,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:8,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:10,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:10,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:12,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:12,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:-11.9,y:6.71,z:-5,scale:1,yaw:0},{model:"spot",x:-11.9,y:6.71,z:-3,scale:1,yaw:0},{model:"spot",x:-11.9,y:6.71,z:-1,scale:1,yaw:0},{model:"spot",x:-11.9,y:6.71,z:1,scale:1,yaw:0},{model:"spot",x:-11.9,y:6.71,z:3,scale:1,yaw:0},{model:"spot",x:-11.9,y:6.71,z:5,scale:1,yaw:0},{model:"spot",x:11.9,y:6.71,z:-5,scale:1,yaw:0},{model:"spot",x:11.9,y:6.71,z:-3,scale:1,yaw:0},{model:"spot",x:11.9,y:6.71,z:-1,scale:1,yaw:0},{model:"spot",x:11.9,y:6.71,z:1,scale:1,yaw:0},{model:"spot",x:11.9,y:6.71,z:3,scale:1,yaw:0},{model:"spot",x:11.9,y:6.71,z:5,scale:1,yaw:0},{model:"spot",x:-6,y:6.71,z:-18.7,scale:1,yaw:0},{model:"spot",x:-4.5,y:6.71,z:-18.7,scale:1,yaw:0},{model:"spot",x:-3,y:6.71,z:-18.7,scale:1,yaw:0},{model:"spot",x:-1.5,y:6.71,z:-18.7,scale:1,yaw:0},{model:"spot",x:0,y:6.71,z:-18.7,scale:1,yaw:0},{model:"spot",x:1.5,y:6.71,z:-18.7,scale:1,yaw:0},{model:"spot",x:3,y:6.71,z:-18.7,scale:1,yaw:0},{model:"spot",x:4.5,y:6.71,z:-18.7,scale:1,yaw:0},{model:"spot",x:6,y:6.71,z:-18.7,scale:1,yaw:0},{model:"halo",x:-9.8,y:4.38,z:-5.2,scale:[1.18,.6205128205128205,1.18],yaw:0},{model:"halo",x:-10.6,y:4.38,z:2.4,scale:[1.18,.6205128205128205,1.18],yaw:0},{model:"halo",x:-4.6,y:4.38,z:6.4,scale:[1.18,.6205128205128205,1.18],yaw:0},{model:"halo",x:3.6,y:4.38,z:6.4,scale:[1.18,.6205128205128205,1.18],yaw:0},{model:"halo",x:10,y:4.38,z:4.4,scale:[1.18,.6205128205128205,1.18],yaw:0},{model:"halo",x:9.6,y:4.85,z:-4.8,scale:[2,.5000000000000001,1.56],yaw:0},{model:"medallion",x:0,y:0,z:-15.42,scale:1,yaw:0},{model:"chandelier",x:0,y:.415,z:-15.42,scale:1,yaw:0},{model:"@spark",x:.46,y:4.15,z:-15.42,scale:.12,yaw:0},{model:"@spark",x:-.5189408273121515,y:4.37,z:-14.944642786687128,scale:.24,yaw:0},{model:"@spark",x:.08290528680887546,y:4.590000000000001,z:-16.36386596687196,scale:.36,yaw:0},{model:"@spark",x:.724698503436549,y:4.8100000000000005,z:-14.474543157189697,scale:.48,yaw:0},{model:"@spark",x:-1.4130270730645722,y:5.03,z:-15.670158931054976,scale:.12,yaw:0},{model:"@spark",x:1.416619833222171,y:5.25,z:-16.32077178609323,scale:.24,yaw:0},{model:"@spark",x:-.4994988673209423,y:5.470000000000001,z:-13.563522924584014,scale:.36,yaw:0},{model:"@spark",x:-.9979449899798641,y:4.15,z:-17.342692086495934,scale:.48,yaw:0},{model:"@spark",x:2.263521035539459,y:4.37,z:-14.592611021544052,scale:.12,yaw:0},{model:"@spark",x:-.42525701646049535,y:4.590000000000001,z:-15.244624773838726,scale:.24,yaw:0},{model:"@spark",x:.2985159764134116,y:4.8100000000000005,z:-16.05730077226216,scale:.36,yaw:0},{model:"@spark",x:.28320576628033683,y:5.03,z:-14.51581487296817,scale:.48,yaw:0},{model:"@spark",x:-1.0304191979095518,y:5.25,z:-16.017756504840754,scale:.12,yaw:0},{model:"@spark",x:1.4016768616942947,y:5.470000000000001,z:-15.7274523953246,scale:.24,yaw:0},{model:"@spark",x:-.9662053652805048,y:4.15,z:-14.047174900213736,scale:.36,yaw:0},{model:"@spark",x:-.24601019330868548,y:4.37,z:-17.32669484574439,scale:.48,yaw:0},{model:"@spark",x:1.655599279430983,y:4.590000000000001,z:-14.022992452258181,scale:.12,yaw:0},{model:"@spark",x:-2.4080037641068226,y:4.8100000000000005,z:-15.321929249786825,scale:.24,yaw:0},{model:"@spark",x:.3262762176038348,y:5.03,z:-15.744258893210556,scale:.36,yaw:0},{model:"@spark",x:-.03299836179810659,y:5.25,z:-14.717024061138192,scale:.48,yaw:0},{model:"@spark",x:-.6065367616470667,y:5.470000000000001,z:-16.147921291604174,scale:.12,yaw:0},{model:"@spark",x:1.1804884261575055,y:4.15,z:-15.26023880881711,scale:.24,yaw:0},{model:"@spark",x:-1.178594319308585,y:4.37,z:-14.601378945730362,scale:.36,yaw:0},{model:"@spark",x:.36983934472264857,y:4.590000000000001,z:-17.0575043271989,scale:.48,yaw:0},{model:"@spark",x:.9543578274310474,y:4.8100000000000005,z:-13.751105938886147,scale:.12,yaw:0},{model:"@spark",x:-2.0631646188243327,y:5.03,z:-16.080296007962676,scale:.24,yaw:0},{model:"@spark",x:2.1887419920679787,y:5.25,z:-16.428716259489406,scale:.36,yaw:0},{model:"@spark",x:-.17800929154047196,y:5.470000000000001,z:-14.995838837085172,scale:.48,yaw:0},{model:"@spark",x:-.2375038682119037,y:4.15,z:-16.082462055580834,scale:.12,yaw:0},{model:"@spark",x:.8382464669007209,y:4.37,z:-14.978299750137655,scale:.24,yaw:0},{model:"@spark",x:-1.1522372632812623,y:4.590000000000001,z:-15.117632919109724,scale:.36,yaw:0},{model:"@spark",x:.7774775028555153,y:4.8100000000000005,z:-16.626131722720846,scale:.48,yaw:0},{model:"@spark",x:.28239329438284994,y:5.03,z:-13.765172036196027,scale:.12,yaw:0},{model:"@spark",x:-1.5185435559480234,y:5.25,z:-16.598996063898745,scale:.24,yaw:0},{model:"@spark",x:2.1590756347781115,y:5.470000000000001,z:-15.596157502841905,scale:.36,yaw:0},{model:"@spark",x:-1.6388566243654865,y:4.15,z:-13.653011328623366,scale:.48,yaw:0},{model:"@spark",x:.0028529137994128453,y:4.37,z:-15.879991153048461,scale:.12,yaw:0},{model:"@spark",x:.4721296069877669,y:4.590000000000001,z:-14.898120994189672,scale:.24,yaw:0},{model:"@spark",x:-.9433336364953296,y:4.8100000000000005,z:-15.508757536336343,scale:.36,yaw:0}]},{id:"walls",x:0,z:0,yaw:0,mode:"wall",content:[{model:"west",x:-14,y:0,z:0,scale:1,yaw:90},{model:"north",x:-8.1,y:0,z:-9,scale:1,yaw:0},{model:"corner",x:-12.6,y:0,z:-7.6,scale:1,yaw:90},{model:"corner",x:-12.6,y:0,z:7.6,scale:1,yaw:180},{model:"diagonal",x:-5.8,y:0,z:-14.75,scale:1,yaw:109.17900802581073},{model:"column",x:-4.58,y:0,z:-8.87,scale:1,yaw:0},{model:"column",x:-11.9,y:0,z:-8.87,scale:1,yaw:0},{model:"column",x:-13.89,y:0,z:-7.1,scale:1,yaw:0},{model:"column",x:-13.89,y:0,z:0,scale:1,yaw:0},{model:"column",x:-13.89,y:0,z:7.1,scale:1,yaw:0},{model:"column",x:-7.37,y:0,z:-20.37,scale:1,yaw:0},{model:"column",x:-2.24,y:0,z:-20.37,scale:1,yaw:0},{model:"column",x:-4.458260869565217,y:0,z:-11.18,scale:1,yaw:0},{model:"column",x:-6.934782608695652,y:0,z:-18.3,scale:1,yaw:0},{model:"alcove",x:-8.22,y:0,z:-8.985,scale:[1.23,1,.94],yaw:0},{model:"alcove",x:-13.98,y:0,z:-3.56,scale:[1.19,1,1],yaw:90},{model:"alcove",x:-13.98,y:0,z:3.56,scale:[1.19,1,1],yaw:90},{model:"reed",x:-5.19,y:0,z:-8.97,scale:[.275,1,1],yaw:0},{model:"reed",x:-11.25,y:0,z:-8.97,scale:[.275,1,1],yaw:0},{model:"reed",x:-5.74,y:0,z:-14.75,scale:[1.16,1,1],yaw:109.18},{model:"reed",x:-7.183478260869565,y:0,z:-18.9,scale:[1.16,1,1],yaw:109.18},{model:"reed",x:-4.331304347826087,y:0,z:-10.7,scale:[1.16,1,1],yaw:109.18},{model:"west",x:14,y:0,z:0,scale:1,yaw:-90},{model:"north",x:8.1,y:0,z:-9,scale:1,yaw:0},{model:"corner",x:12.6,y:0,z:-7.6,scale:1,yaw:0},{model:"corner",x:12.6,y:0,z:7.6,scale:1,yaw:-90},{model:"diagonal",x:5.8,y:0,z:-14.75,scale:1,yaw:-109.17900802581073},{model:"column",x:4.58,y:0,z:-8.87,scale:1,yaw:0},{model:"column",x:11.9,y:0,z:-8.87,scale:1,yaw:0},{model:"column",x:13.89,y:0,z:-7.1,scale:1,yaw:0},{model:"column",x:13.89,y:0,z:0,scale:1,yaw:0},{model:"column",x:13.89,y:0,z:7.1,scale:1,yaw:0},{model:"column",x:7.37,y:0,z:-20.37,scale:1,yaw:0},{model:"column",x:2.24,y:0,z:-20.37,scale:1,yaw:0},{model:"column",x:4.458260869565217,y:0,z:-11.18,scale:1,yaw:0},{model:"column",x:6.934782608695652,y:0,z:-18.3,scale:1,yaw:0},{model:"alcove",x:8.22,y:0,z:-8.985,scale:[1.23,1,.94],yaw:0},{model:"alcove",x:13.98,y:0,z:-3.56,scale:[1.19,1,1],yaw:-90},{model:"alcove",x:13.98,y:0,z:3.56,scale:[1.19,1,1],yaw:-90},{model:"reed",x:5.19,y:0,z:-8.97,scale:[.275,1,1],yaw:0},{model:"reed",x:11.25,y:0,z:-8.97,scale:[.275,1,1],yaw:0},{model:"reed",x:5.74,y:0,z:-14.75,scale:[1.16,1,1],yaw:-109.18},{model:"reed",x:7.183478260869565,y:0,z:-18.9,scale:[1.16,1,1],yaw:-109.18},{model:"reed",x:4.331304347826087,y:0,z:-10.7,scale:[1.16,1,1],yaw:-109.18},{model:"far",x:0,y:0,z:-20.5,scale:1,yaw:0},{model:"alcove",x:0,y:0,z:-20.48,scale:[.8,1,1],yaw:0}]},{id:"south",x:0,z:0,yaw:0,mode:"south",content:[{model:"south",x:0,y:0,z:9,scale:1,yaw:180}]},{id:"gate",x:0,z:-9,yaw:0,mode:"portal",content:[{model:"lintel",x:0,y:0,z:0,scale:1,yaw:0},{model:"portal",x:0,y:0,z:0,scale:1,yaw:0},{model:"pearls",x:0,y:0,z:0,scale:1,yaw:0},{model:"marquee",x:0,y:4.96,z:.46,scale:[1.39,1.26,1],yaw:0},{model:"@text",x:0,y:5.53,z:.516,scale:1,yaw:0,text:"VIP LOUNGE  \xB7  \u661F\u8000\u5C0A\u4EAB\u9986",w:6.53,h:.72,style:"title"},{model:"jewel",x:-3.68,y:5.54,z:.56,scale:.63,yaw:0},{model:"@spark",x:-3.68,y:5.55,z:.68,scale:.58,yaw:0},{model:"jewel",x:-4.75,y:4.81,z:.51,scale:.33,yaw:0},{model:"@spark",x:-4.75,y:4.81,z:.61,scale:.41,yaw:0},{model:"jewel",x:3.68,y:5.54,z:.56,scale:.63,yaw:0},{model:"@spark",x:3.68,y:5.55,z:.68,scale:.58,yaw:0},{model:"jewel",x:4.75,y:4.81,z:.51,scale:.33,yaw:0},{model:"@spark",x:4.75,y:4.81,z:.61,scale:.41,yaw:0},{model:"jewel",x:0,y:6.2,z:.5,scale:.54,yaw:0},{model:"@spark",x:0,y:6.24,z:.68,scale:.43,yaw:0}]},{id:"access",x:0,z:-8.35,yaw:0,mode:"normal",content:[{model:"rope",x:0,y:0,z:0,scale:1,yaw:0},{model:"pass",x:2.95,y:0,z:.56,scale:1,yaw:-13},{model:"@text",x:2.931,y:1.55,z:.638,scale:1,yaw:-13,text:"VIP \u4E13\u5C5E",w:1.04,h:.234,style:"white"},{model:"@text",x:2.931,y:1.27,z:.638,scale:1,yaw:-13,text:"\u72EC\u5BB6\u661F\u66DC\u8D27\u67B6 + \u9884\u7559\u9501\u5355\u7279\u6743",w:1.58,h:.135,style:"white"},{model:"@ao",x:-3.18,y:0,z:0,scale:[.68,.61],yaw:0},{model:"@ao",x:-1.59,y:0,z:0,scale:[.68,.61],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[.68,.61],yaw:0},{model:"@ao",x:1.59,y:0,z:0,scale:[.68,.61],yaw:0},{model:"@ao",x:3.18,y:0,z:0,scale:[.68,.61],yaw:0}]},{id:"brand",x:-7.86,z:-8.74,yaw:0,mode:"decor",content:[{model:"@text",x:0,y:4.29,z:0,scale:1,yaw:0,text:"\u2726   S E O U L    /    0 3   \u2726",w:2.2,h:.25,style:"text"},{model:"@text",x:0,y:3.52,z:0,scale:1,yaw:0,text:"SUGAR RACK",w:5.09,h:.99,style:"brand"},{model:"@text",x:0,y:2.77,z:0,scale:1,yaw:0,text:"\u751C \u9177 \u65F6 \u5C1A \u65D7 \u8230 \u9986",w:2.42,h:.38,style:"text"},{model:"marquee",x:0,y:1.35,z:0,scale:[.73,1.24,1],yaw:0},{model:"@text",x:0,y:2.07,z:.04,scale:1,yaw:0,text:"FLASH DROP  \xB7  \u95EA\u8D2D\u4E0A\u65B0",w:3.2,h:.31,style:"text"},{model:"@text",x:0,y:1.68,z:.04,scale:1,yaw:0,text:"08 : 12",w:1.49,h:.36,style:"brand"}]},{id:"cashier",x:8.22,z:-8.7,yaw:0,mode:"decor",content:[{model:"@text",x:-1.52,y:3.45,z:0,scale:1,yaw:0,text:"\u2726",w:.71,h:.81,style:"brand"},{model:"@text",x:-1.6,y:2.77,z:0,scale:1,yaw:0,text:"C A S H I E R",w:1.66,h:.29,style:"text"},{model:"cash",x:-.52,y:0,z:.98,scale:1,yaw:0},{model:"@text",x:-.52,y:.628,z:1.57,scale:1,yaw:0,text:"SUGAR RACK",w:2.34,h:.42,style:"brand"},{model:"@ao",x:-.52,y:0,z:.98,scale:[6,2.45],yaw:0}]},{id:"shopwall-1-1",x:-13.7,z:-3.56,yaw:90,mode:"decor",content:[{model:"shelves",x:0,y:0,z:.19,scale:[1.46,1.16,1],yaw:0},{model:"@art",x:-1.5,y:.795,z:.276,scale:.76,yaw:0,id:7,align:"bottom"},{model:"@art",x:-.5,y:.795,z:.276,scale:.76,yaw:0,id:8,align:"bottom"},{model:"@art",x:.5,y:.795,z:.276,scale:.76,yaw:0,id:9,align:"bottom"},{model:"@art",x:1.5,y:.795,z:.276,scale:.76,yaw:0,id:27,align:"bottom"},{model:"@art",x:-1.5,y:1.629,z:.276,scale:.76,yaw:0,id:11,align:"bottom"},{model:"@art",x:-.5,y:1.629,z:.276,scale:.76,yaw:0,id:10,align:"bottom"},{model:"@art",x:.5,y:1.629,z:.276,scale:.76,yaw:0,id:7,align:"bottom"},{model:"@art",x:1.5,y:1.629,z:.276,scale:.76,yaw:0,id:9,align:"bottom"},{model:"@art",x:-1.5,y:2.463,z:.276,scale:.76,yaw:0,id:8,align:"bottom"},{model:"@art",x:-.5,y:2.463,z:.276,scale:.76,yaw:0,id:22,align:"bottom"},{model:"@art",x:.5,y:2.463,z:.276,scale:.76,yaw:0,id:27,align:"bottom"},{model:"@art",x:1.5,y:2.463,z:.276,scale:.76,yaw:0,id:11,align:"bottom"},{model:"@text",x:0,y:3.88,z:.1,scale:1,yaw:0,text:"SHOE CLUB",w:3.98,h:.75,style:"brand"}]},{id:"shopwall-11",x:-13.7,z:3.56,yaw:90,mode:"decor",content:[{model:"ripple",x:0,y:0,z:.15,scale:1.32,yaw:0},{model:"@spark",x:.8,y:2.91,z:.31,scale:.5,yaw:0},{model:"@text",x:0,y:4.48,z:.15,scale:1,yaw:0,text:"\u2726   FITTING   \u2726",w:2.1,h:.25,style:"text"}]},{id:"shopwall1-1",x:13.7,z:-3.56,yaw:-90,mode:"decor",content:[{model:"ripple",x:0,y:0,z:.15,scale:1.32,yaw:0},{model:"@spark",x:.8,y:2.91,z:.31,scale:.5,yaw:0},{model:"@text",x:0,y:4.48,z:.15,scale:1,yaw:0,text:"\u2726   FITTING   \u2726",w:2.1,h:.25,style:"text"}]},{id:"shopwall11",x:13.7,z:3.56,yaw:-90,mode:"decor",content:[{model:"shelves",x:0,y:0,z:.19,scale:[1.46,1.16,1],yaw:0},{model:"@art",x:-1.5,y:.795,z:.276,scale:.76,yaw:0,id:7,align:"bottom"},{model:"@art",x:-.5,y:.795,z:.276,scale:.76,yaw:0,id:8,align:"bottom"},{model:"@art",x:.5,y:.795,z:.276,scale:.76,yaw:0,id:9,align:"bottom"},{model:"@art",x:1.5,y:.795,z:.276,scale:.76,yaw:0,id:27,align:"bottom"},{model:"@art",x:-1.5,y:1.629,z:.276,scale:.76,yaw:0,id:11,align:"bottom"},{model:"@art",x:-.5,y:1.629,z:.276,scale:.76,yaw:0,id:10,align:"bottom"},{model:"@art",x:.5,y:1.629,z:.276,scale:.76,yaw:0,id:7,align:"bottom"},{model:"@art",x:1.5,y:1.629,z:.276,scale:.76,yaw:0,id:9,align:"bottom"},{model:"@art",x:-1.5,y:2.463,z:.276,scale:.76,yaw:0,id:8,align:"bottom"},{model:"@art",x:-.5,y:2.463,z:.276,scale:.76,yaw:0,id:22,align:"bottom"},{model:"@art",x:.5,y:2.463,z:.276,scale:.76,yaw:0,id:27,align:"bottom"},{model:"@art",x:1.5,y:2.463,z:.276,scale:.76,yaw:0,id:11,align:"bottom"},{model:"@text",x:0,y:3.88,z:.1,scale:1,yaw:0,text:"SHOE CLUB",w:3.98,h:.75,style:"brand"}]},{id:"star",x:-5.56,z:-6.19,yaw:21,mode:"normal",content:[{model:"podium",x:0,y:0,z:0,scale:[.84,.85,.84],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[3.2,3.1],yaw:0},{model:"balloon",x:0,y:.49,z:-.1,scale:1.19,yaw:0,tint:"#fb82a9"},{model:"@spark",x:-.27964999999999995,y:1.6204999999999998,z:.26890000000000003,scale:.48789999999999994,yaw:0},{model:"balloon",x:-.69,y:.49,z:.22,scale:.48,yaw:0,tint:"#d2cde7"},{model:"@spark",x:-.8028,y:.946,z:.3688,scale:.19679999999999997,yaw:0},{model:"balloon",x:.71,y:.49,z:.18,scale:.53,yaw:0,tint:"#ffd180"},{model:"@spark",x:.58545,y:.9934999999999999,z:.3443,scale:.2173,yaw:0},{model:"pouf",x:-1.34,y:0,z:.74,scale:.89,yaw:0},{model:"@ao",x:-1.34,y:0,z:.74,scale:[2,2],yaw:0},{model:"pouf",x:.17,y:0,z:1.37,scale:1,yaw:0},{model:"@ao",x:.17,y:0,z:1.37,scale:[2,2],yaw:0}]},{id:"star",x:11.38,z:.03,yaw:-77,mode:"normal",content:[{model:"podium",x:0,y:0,z:0,scale:[.84,.85,.84],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[3.2,3.1],yaw:0},{model:"balloon",x:0,y:.49,z:-.1,scale:1.19,yaw:0,tint:"#fb82a9"},{model:"@spark",x:-.27964999999999995,y:1.6204999999999998,z:.26890000000000003,scale:.48789999999999994,yaw:0},{model:"balloon",x:-.69,y:.49,z:.22,scale:.48,yaw:0,tint:"#d2cde7"},{model:"@spark",x:-.8028,y:.946,z:.3688,scale:.19679999999999997,yaw:0},{model:"balloon",x:.71,y:.49,z:.18,scale:.53,yaw:0,tint:"#ffd180"},{model:"@spark",x:.58545,y:.9934999999999999,z:.3443,scale:.2173,yaw:0},{model:"pouf",x:-1.34,y:0,z:.74,scale:.89,yaw:0},{model:"@ao",x:-1.34,y:0,z:.74,scale:[2,2],yaw:0},{model:"pouf",x:.17,y:0,z:1.37,scale:1,yaw:0},{model:"@ao",x:.17,y:0,z:1.37,scale:[2,2],yaw:0}]},{id:"island1",x:-9.8,z:-5.2,yaw:38,mode:"normal",content:[{model:"island",x:0,y:0,z:0,scale:1,yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[7.78,3.38],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[6.9,2.55],yaw:0},{model:"label",x:0,y:2.52,z:0,scale:1,yaw:0},{model:"@text",x:0,y:2.87,z:.09,scale:1,yaw:0,text:"TOPS & OUTERWEAR",w:2.96,h:.214,style:"text"},{model:"@text",x:0,y:2.675,z:.09,scale:1,yaw:0,text:"\u4E0A\u88C5\u4E0E\u5916\u5957",w:1.61,h:.15,style:"text"},{model:"box_glass",x:-.936,y:.293,z:.516,scale:1,yaw:0},{model:"@text",x:-.936,y:.591,z:.807,scale:1,yaw:0,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:-1.546,y:.7954388124253788,z:.474,scale:1,yaw:0,id:3},{model:"@card",x:-1.241,y:.8229513602256763,z:.502,scale:1,yaw:0,id:2},{model:"@card",x:-.936,y:.8373956247641261,z:.53,scale:1,yaw:0,id:1},{model:"@card",x:-.631,y:.7910002742165803,z:.5579999999999999,scale:1,yaw:0,id:6},{model:"@card",x:-.32600000000000007,y:.8372080595243993,z:.586,scale:1,yaw:0,id:26},{model:"box_glass",x:.936,y:.293,z:.516,scale:1,yaw:0},{model:"@text",x:.936,y:.591,z:.807,scale:1,yaw:0,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:.32600000000000007,y:.8425611875746211,z:.474,scale:1,yaw:0,id:1},{model:"@card",x:.631,y:.7921501203094321,z:.502,scale:1,yaw:0,id:6},{model:"@card",x:.936,y:.8305393175867691,z:.53,scale:1,yaw:0,id:26},{model:"@card",x:1.241,y:.8307646770311459,z:.5579999999999999,scale:1,yaw:0,id:3},{model:"@card",x:1.546,y:.7920808702273724,z:.586,scale:1,yaw:0,id:2},{model:"hanger",x:-1.57,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:-1.57,y:2.257,z:.286,scale:.88,yaw:0,id:3,align:"top"},{model:"hanger",x:-.785,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:-.785,y:2.257,z:.286,scale:.88,yaw:0,id:2,align:"top"},{model:"hanger",x:0,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:0,y:2.257,z:.286,scale:.88,yaw:0,id:1,align:"top"},{model:"hanger",x:.785,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:.785,y:2.257,z:.286,scale:.88,yaw:0,id:6,align:"top"},{model:"hanger",x:1.57,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:1.57,y:2.257,z:.286,scale:.792,yaw:0,id:26,align:"top"},{model:"@text",x:0,y:2.87,z:-.09,scale:1,yaw:180,text:"TOPS & OUTERWEAR",w:2.96,h:.214,style:"text"},{model:"@text",x:0,y:2.675,z:-.09,scale:1,yaw:180,text:"\u4E0A\u88C5\u4E0E\u5916\u5957",w:1.61,h:.15,style:"text"},{model:"box_glass",x:-.936,y:.293,z:-.516,scale:1,yaw:180},{model:"@text",x:-.936,y:.591,z:-.807,scale:1,yaw:180,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:-1.546,y:.7954388124253788,z:-.474,scale:1,yaw:180,id:3},{model:"@card",x:-1.241,y:.8229513602256763,z:-.502,scale:1,yaw:180,id:2},{model:"@card",x:-.936,y:.8373956247641261,z:-.53,scale:1,yaw:180,id:1},{model:"@card",x:-.631,y:.7910002742165803,z:-.5579999999999999,scale:1,yaw:180,id:6},{model:"@card",x:-.32600000000000007,y:.8372080595243993,z:-.586,scale:1,yaw:180,id:26},{model:"box_glass",x:.936,y:.293,z:-.516,scale:1,yaw:180},{model:"@text",x:.936,y:.591,z:-.807,scale:1,yaw:180,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:.32600000000000007,y:.8425611875746211,z:-.474,scale:1,yaw:180,id:1},{model:"@card",x:.631,y:.7921501203094321,z:-.502,scale:1,yaw:180,id:6},{model:"@card",x:.936,y:.8305393175867691,z:-.53,scale:1,yaw:180,id:26},{model:"@card",x:1.241,y:.8307646770311459,z:-.5579999999999999,scale:1,yaw:180,id:3},{model:"@card",x:1.546,y:.7920808702273724,z:-.586,scale:1,yaw:180,id:2},{model:"hanger",x:-1.57,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:-1.57,y:2.257,z:-.286,scale:.88,yaw:180,id:3,align:"top"},{model:"hanger",x:-.785,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:-.785,y:2.257,z:-.286,scale:.88,yaw:180,id:2,align:"top"},{model:"hanger",x:0,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:0,y:2.257,z:-.286,scale:.88,yaw:180,id:1,align:"top"},{model:"hanger",x:.785,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:.785,y:2.257,z:-.286,scale:.88,yaw:180,id:6,align:"top"},{model:"hanger",x:1.57,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:1.57,y:2.257,z:-.286,scale:.792,yaw:180,id:26,align:"top"},{model:"@spark",x:-1.74,y:2.358,z:.27,scale:.5,yaw:0},{model:"@spark",x:1.81,y:.86,z:.79,scale:.33,yaw:0}]},{id:"island2",x:-10.6,z:2.4,yaw:90,mode:"normal",content:[{model:"island",x:0,y:0,z:0,scale:1,yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[7.78,3.38],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[6.9,2.55],yaw:0},{model:"label",x:0,y:2.52,z:0,scale:1,yaw:0},{model:"@text",x:0,y:2.87,z:.09,scale:1,yaw:0,text:"DRESSES & SETS",w:2.96,h:.214,style:"text"},{model:"@text",x:0,y:2.675,z:.09,scale:1,yaw:0,text:"\u8FDE\u8863\u88D9\u4E0E\u751C\u7F8E\u5957\u88C5",w:1.61,h:.15,style:"text"},{model:"box_lilac",x:-.936,y:.293,z:.516,scale:1,yaw:0},{model:"@text",x:-.936,y:.591,z:.807,scale:1,yaw:0,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:-1.546,y:.7954388124253788,z:.474,scale:1,yaw:0,id:25},{model:"@card",x:-1.241,y:.8229513602256763,z:.502,scale:1,yaw:0,id:3},{model:"@card",x:-.936,y:.8373956247641261,z:.53,scale:1,yaw:0,id:24},{model:"@card",x:-.631,y:.7910002742165803,z:.5579999999999999,scale:1,yaw:0,id:6},{model:"@card",x:-.32600000000000007,y:.8372080595243993,z:.586,scale:1,yaw:0,id:19},{model:"box_lilac",x:.936,y:.293,z:.516,scale:1,yaw:0},{model:"@text",x:.936,y:.591,z:.807,scale:1,yaw:0,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:.32600000000000007,y:.8425611875746211,z:.474,scale:1,yaw:0,id:24},{model:"@card",x:.631,y:.7921501203094321,z:.502,scale:1,yaw:0,id:6},{model:"@card",x:.936,y:.8305393175867691,z:.53,scale:1,yaw:0,id:19},{model:"@card",x:1.241,y:.8307646770311459,z:.5579999999999999,scale:1,yaw:0,id:25},{model:"@card",x:1.546,y:.7920808702273724,z:.586,scale:1,yaw:0,id:3},{model:"hanger",x:-1.57,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:-1.57,y:2.257,z:.286,scale:.792,yaw:0,id:25,align:"top"},{model:"hanger",x:-.785,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:-.785,y:2.257,z:.286,scale:.88,yaw:0,id:3,align:"top"},{model:"hanger",x:0,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:0,y:2.257,z:.286,scale:.792,yaw:0,id:24,align:"top"},{model:"hanger",x:.785,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:.785,y:2.257,z:.286,scale:.88,yaw:0,id:6,align:"top"},{model:"hanger",x:1.57,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:1.57,y:2.257,z:.286,scale:.792,yaw:0,id:19,align:"top"},{model:"@text",x:0,y:2.87,z:-.09,scale:1,yaw:180,text:"DRESSES & SETS",w:2.96,h:.214,style:"text"},{model:"@text",x:0,y:2.675,z:-.09,scale:1,yaw:180,text:"\u8FDE\u8863\u88D9\u4E0E\u751C\u7F8E\u5957\u88C5",w:1.61,h:.15,style:"text"},{model:"box_lilac",x:-.936,y:.293,z:-.516,scale:1,yaw:180},{model:"@text",x:-.936,y:.591,z:-.807,scale:1,yaw:180,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:-1.546,y:.7954388124253788,z:-.474,scale:1,yaw:180,id:25},{model:"@card",x:-1.241,y:.8229513602256763,z:-.502,scale:1,yaw:180,id:3},{model:"@card",x:-.936,y:.8373956247641261,z:-.53,scale:1,yaw:180,id:24},{model:"@card",x:-.631,y:.7910002742165803,z:-.5579999999999999,scale:1,yaw:180,id:6},{model:"@card",x:-.32600000000000007,y:.8372080595243993,z:-.586,scale:1,yaw:180,id:19},{model:"box_lilac",x:.936,y:.293,z:-.516,scale:1,yaw:180},{model:"@text",x:.936,y:.591,z:-.807,scale:1,yaw:180,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:.32600000000000007,y:.8425611875746211,z:-.474,scale:1,yaw:180,id:24},{model:"@card",x:.631,y:.7921501203094321,z:-.502,scale:1,yaw:180,id:6},{model:"@card",x:.936,y:.8305393175867691,z:-.53,scale:1,yaw:180,id:19},{model:"@card",x:1.241,y:.8307646770311459,z:-.5579999999999999,scale:1,yaw:180,id:25},{model:"@card",x:1.546,y:.7920808702273724,z:-.586,scale:1,yaw:180,id:3},{model:"hanger",x:-1.57,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:-1.57,y:2.257,z:-.286,scale:.792,yaw:180,id:25,align:"top"},{model:"hanger",x:-.785,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:-.785,y:2.257,z:-.286,scale:.88,yaw:180,id:3,align:"top"},{model:"hanger",x:0,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:0,y:2.257,z:-.286,scale:.792,yaw:180,id:24,align:"top"},{model:"hanger",x:.785,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:.785,y:2.257,z:-.286,scale:.88,yaw:180,id:6,align:"top"},{model:"hanger",x:1.57,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:1.57,y:2.257,z:-.286,scale:.792,yaw:180,id:19,align:"top"},{model:"@spark",x:-1.74,y:2.358,z:.27,scale:.5,yaw:0},{model:"@spark",x:1.81,y:.86,z:.79,scale:.33,yaw:0}]},{id:"island3",x:-4.6,z:6.4,yaw:0,mode:"normal",content:[{model:"island",x:0,y:0,z:0,scale:1,yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[7.78,3.38],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[6.9,2.55],yaw:0},{model:"label",x:0,y:2.52,z:0,scale:1,yaw:0},{model:"@text",x:0,y:2.87,z:.09,scale:1,yaw:0,text:"BOTTOMS & SKIRTS",w:2.96,h:.214,style:"text"},{model:"@text",x:0,y:2.675,z:.09,scale:1,yaw:0,text:"\u4E0B\u88C5\u4E0E\u77ED\u88D9",w:1.61,h:.15,style:"text"},{model:"box_ice",x:-.936,y:.293,z:.516,scale:1,yaw:0},{model:"@text",x:-.936,y:.591,z:.807,scale:1,yaw:0,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:-1.546,y:.7954388124253788,z:.474,scale:1,yaw:0,id:4},{model:"@card",x:-1.241,y:.8229513602256763,z:.502,scale:1,yaw:0,id:5},{model:"@card",x:-.936,y:.8373956247641261,z:.53,scale:1,yaw:0,id:4},{model:"@card",x:-.631,y:.7910002742165803,z:.5579999999999999,scale:1,yaw:0,id:5},{model:"@card",x:-.32600000000000007,y:.8372080595243993,z:.586,scale:1,yaw:0,id:4},{model:"box_ice",x:.936,y:.293,z:.516,scale:1,yaw:0},{model:"@text",x:.936,y:.591,z:.807,scale:1,yaw:0,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:.32600000000000007,y:.8425611875746211,z:.474,scale:1,yaw:0,id:4},{model:"@card",x:.631,y:.7921501203094321,z:.502,scale:1,yaw:0,id:5},{model:"@card",x:.936,y:.8305393175867691,z:.53,scale:1,yaw:0,id:4},{model:"@card",x:1.241,y:.8307646770311459,z:.5579999999999999,scale:1,yaw:0,id:4},{model:"@card",x:1.546,y:.7920808702273724,z:.586,scale:1,yaw:0,id:5},{model:"hanger",x:-1.57,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:-1.57,y:2.257,z:.286,scale:.88,yaw:0,id:4,align:"top"},{model:"hanger",x:-.785,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:-.785,y:2.257,z:.286,scale:.88,yaw:0,id:5,align:"top"},{model:"hanger",x:0,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:0,y:2.257,z:.286,scale:.88,yaw:0,id:4,align:"top"},{model:"hanger",x:.785,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:.785,y:2.257,z:.286,scale:.88,yaw:0,id:5,align:"top"},{model:"hanger",x:1.57,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:1.57,y:2.257,z:.286,scale:.88,yaw:0,id:4,align:"top"},{model:"@text",x:0,y:2.87,z:-.09,scale:1,yaw:180,text:"BOTTOMS & SKIRTS",w:2.96,h:.214,style:"text"},{model:"@text",x:0,y:2.675,z:-.09,scale:1,yaw:180,text:"\u4E0B\u88C5\u4E0E\u77ED\u88D9",w:1.61,h:.15,style:"text"},{model:"box_ice",x:-.936,y:.293,z:-.516,scale:1,yaw:180},{model:"@text",x:-.936,y:.591,z:-.807,scale:1,yaw:180,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:-1.546,y:.7954388124253788,z:-.474,scale:1,yaw:180,id:4},{model:"@card",x:-1.241,y:.8229513602256763,z:-.502,scale:1,yaw:180,id:5},{model:"@card",x:-.936,y:.8373956247641261,z:-.53,scale:1,yaw:180,id:4},{model:"@card",x:-.631,y:.7910002742165803,z:-.5579999999999999,scale:1,yaw:180,id:5},{model:"@card",x:-.32600000000000007,y:.8372080595243993,z:-.586,scale:1,yaw:180,id:4},{model:"box_ice",x:.936,y:.293,z:-.516,scale:1,yaw:180},{model:"@text",x:.936,y:.591,z:-.807,scale:1,yaw:180,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:.32600000000000007,y:.8425611875746211,z:-.474,scale:1,yaw:180,id:4},{model:"@card",x:.631,y:.7921501203094321,z:-.502,scale:1,yaw:180,id:5},{model:"@card",x:.936,y:.8305393175867691,z:-.53,scale:1,yaw:180,id:4},{model:"@card",x:1.241,y:.8307646770311459,z:-.5579999999999999,scale:1,yaw:180,id:4},{model:"@card",x:1.546,y:.7920808702273724,z:-.586,scale:1,yaw:180,id:5},{model:"hanger",x:-1.57,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:-1.57,y:2.257,z:-.286,scale:.88,yaw:180,id:4,align:"top"},{model:"hanger",x:-.785,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:-.785,y:2.257,z:-.286,scale:.88,yaw:180,id:5,align:"top"},{model:"hanger",x:0,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:0,y:2.257,z:-.286,scale:.88,yaw:180,id:4,align:"top"},{model:"hanger",x:.785,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:.785,y:2.257,z:-.286,scale:.88,yaw:180,id:5,align:"top"},{model:"hanger",x:1.57,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:1.57,y:2.257,z:-.286,scale:.88,yaw:180,id:4,align:"top"},{model:"@spark",x:-1.74,y:2.358,z:.27,scale:.5,yaw:0},{model:"@spark",x:1.81,y:.86,z:.79,scale:.33,yaw:0}]},{id:"island4",x:3.6,z:6.4,yaw:0,mode:"normal",content:[{model:"island",x:0,y:0,z:0,scale:1,yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[7.78,3.38],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[6.9,2.55],yaw:0},{model:"label",x:0,y:2.52,z:0,scale:1,yaw:0},{model:"@text",x:0,y:2.87,z:.09,scale:1,yaw:0,text:"SHOES & BAGS",w:2.96,h:.214,style:"text"},{model:"@text",x:0,y:2.675,z:.09,scale:1,yaw:0,text:"\u978B\u5C65\u4E0E\u5305\u5305",w:1.61,h:.15,style:"text"},{model:"box_glass",x:-.936,y:.293,z:.516,scale:1,yaw:0},{model:"@text",x:-.936,y:.591,z:.807,scale:1,yaw:0,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:-1.546,y:.7954388124253788,z:.474,scale:1,yaw:0,id:7},{model:"@card",x:-1.241,y:.8229513602256763,z:.502,scale:1,yaw:0,id:10},{model:"@card",x:-.936,y:.8373956247641261,z:.53,scale:1,yaw:0,id:8},{model:"@card",x:-.631,y:.7910002742165803,z:.5579999999999999,scale:1,yaw:0,id:11},{model:"@card",x:-.32600000000000007,y:.8372080595243993,z:.586,scale:1,yaw:0,id:9},{model:"box_glass",x:.936,y:.293,z:.516,scale:1,yaw:0},{model:"@text",x:.936,y:.591,z:.807,scale:1,yaw:0,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:.32600000000000007,y:.8425611875746211,z:.474,scale:1,yaw:0,id:8},{model:"@card",x:.631,y:.7921501203094321,z:.502,scale:1,yaw:0,id:11},{model:"@card",x:.936,y:.8305393175867691,z:.53,scale:1,yaw:0,id:9},{model:"@card",x:1.241,y:.8307646770311459,z:.5579999999999999,scale:1,yaw:0,id:7},{model:"@card",x:1.546,y:.7920808702273724,z:.586,scale:1,yaw:0,id:10},{model:"hanger",x:-1.57,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:-1.57,y:2.257,z:.286,scale:.88,yaw:0,id:7,align:"top"},{model:"hanger",x:-.785,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:-.785,y:2.257,z:.286,scale:.88,yaw:0,id:10,align:"top"},{model:"hanger",x:0,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:0,y:2.257,z:.286,scale:.88,yaw:0,id:8,align:"top"},{model:"hanger",x:.785,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:.785,y:2.257,z:.286,scale:.88,yaw:0,id:11,align:"top"},{model:"hanger",x:1.57,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:1.57,y:2.257,z:.286,scale:.88,yaw:0,id:9,align:"top"},{model:"@text",x:0,y:2.87,z:-.09,scale:1,yaw:180,text:"SHOES & BAGS",w:2.96,h:.214,style:"text"},{model:"@text",x:0,y:2.675,z:-.09,scale:1,yaw:180,text:"\u978B\u5C65\u4E0E\u5305\u5305",w:1.61,h:.15,style:"text"},{model:"box_glass",x:-.936,y:.293,z:-.516,scale:1,yaw:180},{model:"@text",x:-.936,y:.591,z:-.807,scale:1,yaw:180,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:-1.546,y:.7954388124253788,z:-.474,scale:1,yaw:180,id:7},{model:"@card",x:-1.241,y:.8229513602256763,z:-.502,scale:1,yaw:180,id:10},{model:"@card",x:-.936,y:.8373956247641261,z:-.53,scale:1,yaw:180,id:8},{model:"@card",x:-.631,y:.7910002742165803,z:-.5579999999999999,scale:1,yaw:180,id:11},{model:"@card",x:-.32600000000000007,y:.8372080595243993,z:-.586,scale:1,yaw:180,id:9},{model:"box_glass",x:.936,y:.293,z:-.516,scale:1,yaw:180},{model:"@text",x:.936,y:.591,z:-.807,scale:1,yaw:180,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:.32600000000000007,y:.8425611875746211,z:-.474,scale:1,yaw:180,id:8},{model:"@card",x:.631,y:.7921501203094321,z:-.502,scale:1,yaw:180,id:11},{model:"@card",x:.936,y:.8305393175867691,z:-.53,scale:1,yaw:180,id:9},{model:"@card",x:1.241,y:.8307646770311459,z:-.5579999999999999,scale:1,yaw:180,id:7},{model:"@card",x:1.546,y:.7920808702273724,z:-.586,scale:1,yaw:180,id:10},{model:"hanger",x:-1.57,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:-1.57,y:2.257,z:-.286,scale:.88,yaw:180,id:7,align:"top"},{model:"hanger",x:-.785,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:-.785,y:2.257,z:-.286,scale:.88,yaw:180,id:10,align:"top"},{model:"hanger",x:0,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:0,y:2.257,z:-.286,scale:.88,yaw:180,id:8,align:"top"},{model:"hanger",x:.785,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:.785,y:2.257,z:-.286,scale:.88,yaw:180,id:11,align:"top"},{model:"hanger",x:1.57,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:1.57,y:2.257,z:-.286,scale:.88,yaw:180,id:9,align:"top"},{model:"@spark",x:-1.74,y:2.358,z:.27,scale:.5,yaw:0},{model:"@spark",x:1.81,y:.86,z:.79,scale:.33,yaw:0}]},{id:"island5",x:10,z:4.4,yaw:38,mode:"normal",content:[{model:"island",x:0,y:0,z:0,scale:1,yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[7.78,3.38],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[6.9,2.55],yaw:0},{model:"label",x:0,y:2.52,z:0,scale:1,yaw:0},{model:"@text",x:0,y:2.87,z:.09,scale:1,yaw:0,text:"ACCESSORIES & EXTRAS",w:2.96,h:.214,style:"text"},{model:"@text",x:0,y:2.675,z:.09,scale:1,yaw:0,text:"\u914D\u9970\u3001\u5E3D\u9970\u4E0E\u6F6E\u73A9",w:1.61,h:.15,style:"text"},{model:"box_ice",x:-.936,y:.293,z:.516,scale:1,yaw:0},{model:"@text",x:-.936,y:.591,z:.807,scale:1,yaw:0,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:-1.546,y:.7954388124253788,z:.474,scale:1,yaw:0,id:16},{model:"@card",x:-1.241,y:.8229513602256763,z:.502,scale:1,yaw:0,id:13},{model:"@card",x:-.936,y:.8373956247641261,z:.53,scale:1,yaw:0,id:12},{model:"@card",x:-.631,y:.7910002742165803,z:.5579999999999999,scale:1,yaw:0,id:17},{model:"@card",x:-.32600000000000007,y:.8372080595243993,z:.586,scale:1,yaw:0,id:15},{model:"box_ice",x:.936,y:.293,z:.516,scale:1,yaw:0},{model:"@text",x:.936,y:.591,z:.807,scale:1,yaw:0,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:.32600000000000007,y:.8425611875746211,z:.474,scale:1,yaw:0,id:12},{model:"@card",x:.631,y:.7921501203094321,z:.502,scale:1,yaw:0,id:17},{model:"@card",x:.936,y:.8305393175867691,z:.53,scale:1,yaw:0,id:15},{model:"@card",x:1.241,y:.8307646770311459,z:.5579999999999999,scale:1,yaw:0,id:16},{model:"@card",x:1.546,y:.7920808702273724,z:.586,scale:1,yaw:0,id:13},{model:"hanger",x:-1.57,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:-1.57,y:2.257,z:.286,scale:.88,yaw:0,id:16,align:"top"},{model:"hanger",x:-.785,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:-.785,y:2.257,z:.286,scale:.88,yaw:0,id:13,align:"top"},{model:"hanger",x:0,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:0,y:2.257,z:.286,scale:.88,yaw:0,id:12,align:"top"},{model:"hanger",x:.785,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:.785,y:2.257,z:.286,scale:.88,yaw:0,id:17,align:"top"},{model:"hanger",x:1.57,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:1.57,y:2.257,z:.286,scale:.88,yaw:0,id:15,align:"top"},{model:"@text",x:0,y:2.87,z:-.09,scale:1,yaw:180,text:"ACCESSORIES & EXTRAS",w:2.96,h:.214,style:"text"},{model:"@text",x:0,y:2.675,z:-.09,scale:1,yaw:180,text:"\u914D\u9970\u3001\u5E3D\u9970\u4E0E\u6F6E\u73A9",w:1.61,h:.15,style:"text"},{model:"box_ice",x:-.936,y:.293,z:-.516,scale:1,yaw:180},{model:"@text",x:-.936,y:.591,z:-.807,scale:1,yaw:180,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:-1.546,y:.7954388124253788,z:-.474,scale:1,yaw:180,id:16},{model:"@card",x:-1.241,y:.8229513602256763,z:-.502,scale:1,yaw:180,id:13},{model:"@card",x:-.936,y:.8373956247641261,z:-.53,scale:1,yaw:180,id:12},{model:"@card",x:-.631,y:.7910002742165803,z:-.5579999999999999,scale:1,yaw:180,id:17},{model:"@card",x:-.32600000000000007,y:.8372080595243993,z:-.586,scale:1,yaw:180,id:15},{model:"box_ice",x:.936,y:.293,z:-.516,scale:1,yaw:180},{model:"@text",x:.936,y:.591,z:-.807,scale:1,yaw:180,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:.32600000000000007,y:.8425611875746211,z:-.474,scale:1,yaw:180,id:12},{model:"@card",x:.631,y:.7921501203094321,z:-.502,scale:1,yaw:180,id:17},{model:"@card",x:.936,y:.8305393175867691,z:-.53,scale:1,yaw:180,id:15},{model:"@card",x:1.241,y:.8307646770311459,z:-.5579999999999999,scale:1,yaw:180,id:16},{model:"@card",x:1.546,y:.7920808702273724,z:-.586,scale:1,yaw:180,id:13},{model:"hanger",x:-1.57,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:-1.57,y:2.257,z:-.286,scale:.88,yaw:180,id:16,align:"top"},{model:"hanger",x:-.785,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:-.785,y:2.257,z:-.286,scale:.88,yaw:180,id:13,align:"top"},{model:"hanger",x:0,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:0,y:2.257,z:-.286,scale:.88,yaw:180,id:12,align:"top"},{model:"hanger",x:.785,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:.785,y:2.257,z:-.286,scale:.88,yaw:180,id:17,align:"top"},{model:"hanger",x:1.57,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:1.57,y:2.257,z:-.286,scale:.88,yaw:180,id:15,align:"top"},{model:"@spark",x:-1.74,y:2.358,z:.27,scale:.5,yaw:0},{model:"@spark",x:1.81,y:.86,z:.79,scale:.33,yaw:0}]},{id:"exclusive",x:9.6,z:-4.8,yaw:-34,mode:"normal",content:[{model:"runway",x:0,y:0,z:0,scale:1,yaw:0},{model:"showcase",x:0,y:0,z:0,scale:1,yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[9.8,4.9],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[8.4,3.78],yaw:0},{model:"marquee",x:0,y:3.39,z:.286,scale:1,yaw:0},{model:"@text",x:0,y:3.846,z:.326,scale:1,yaw:0,text:"EXCLUSIVE  \xB7  \u9AD8\u5B9A\u9650\u5B9A\u4E13\u533A",w:4.73,h:.526,style:"title"},{model:"price",x:-2.1,y:.543,z:.626,scale:1,yaw:0},{model:"@text",x:-2.1,y:.779,z:.666,scale:1,yaw:0,text:"120",w:.77,h:.37,style:"price"},{model:"@art",x:-2.1,y:.946,z:.148,scale:1.39,yaw:0,id:22,align:"bottom"},{model:"@text",x:-2.1,y:2.527,z:-.289,scale:1,yaw:0,text:"\u661F\u8292\u6218\u9774",w:.759,h:.177,style:"white"},{model:"@text",x:-2.1,y:2.765,z:-.292,scale:1,yaw:0,text:"N \xB0   0 1",w:.444,h:.127,style:"white"},{model:"@spark",x:-1.835,y:1.76,z:.224,scale:.203,yaw:0},{model:"price",x:-1.05,y:.543,z:.626,scale:1,yaw:0},{model:"@text",x:-1.05,y:.779,z:.666,scale:1,yaw:0,text:"180",w:.77,h:.37,style:"price"},{model:"@art",x:-1.05,y:.946,z:.148,scale:1.026,yaw:0,id:20,align:"bottom"},{model:"@text",x:-1.05,y:2.527,z:-.289,scale:1,yaw:0,text:"\u6DB2\u6001\u661F\u6CB3",w:.759,h:.177,style:"white"},{model:"@text",x:-1.05,y:2.765,z:-.292,scale:1,yaw:0,text:"N \xB0   0 2",w:.444,h:.127,style:"white"},{model:"@spark",x:-.785,y:1.9327665110968795,z:.224,scale:.203,yaw:0},{model:"price",x:0,y:.543,z:.626,scale:1,yaw:0},{model:"@text",x:0,y:.779,z:.666,scale:1,yaw:0,text:"260",w:.77,h:.37,style:"price"},{model:"@art",x:0,y:.946,z:.148,scale:1.026,yaw:0,id:19,align:"bottom"},{model:"@text",x:0,y:2.527,z:-.289,scale:1,yaw:0,text:"\u661F\u8000\u82AD\u857E",w:.759,h:.177,style:"white"},{model:"@text",x:0,y:2.765,z:-.292,scale:1,yaw:0,text:"N \xB0   0 3",w:.444,h:.127,style:"white"},{model:"@spark",x:.265,y:1.6162075258914936,z:.224,scale:.203,yaw:0},{model:"price",x:1.05,y:.543,z:.626,scale:1,yaw:0},{model:"@text",x:1.05,y:.779,z:.666,scale:1,yaw:0,text:"180",w:.77,h:.37,style:"price"},{model:"@art",x:1.05,y:.946,z:.148,scale:1.026,yaw:0,id:21,align:"bottom"},{model:"@text",x:1.05,y:2.527,z:-.289,scale:1,yaw:0,text:"\u7C89\u94BB\u8774\u8776",w:.759,h:.177,style:"white"},{model:"@text",x:1.05,y:2.765,z:-.292,scale:1,yaw:0,text:"N \xB0   0 4",w:.444,h:.127,style:"white"},{model:"@spark",x:1.315,y:1.706911055342204,z:.224,scale:.203,yaw:0},{model:"price",x:2.1,y:.543,z:.626,scale:1,yaw:0},{model:"@text",x:2.1,y:.779,z:.666,scale:1,yaw:0,text:"120",w:.77,h:.37,style:"price"},{model:"@art",x:2.1,y:.946,z:.148,scale:1.026,yaw:0,id:23,align:"bottom"},{model:"@text",x:2.1,y:2.527,z:-.289,scale:1,yaw:0,text:"\u94BB\u77F3\u5FC3\u5305",w:.759,h:.177,style:"white"},{model:"@text",x:2.1,y:2.765,z:-.292,scale:1,yaw:0,text:"N \xB0   0 5",w:.444,h:.127,style:"white"},{model:"@spark",x:2.365,y:1.9479780668584425,z:.224,scale:.203,yaw:0},{model:"gift",x:-2.64,y:.482,z:.52,scale:.736,yaw:-17},{model:"jewel",x:-2.65,y:3.92,z:.4,scale:.348,yaw:0},{model:"@spark",x:-2.65,y:3.9,z:.54,scale:.47,yaw:0},{model:"jewel",x:-2.8,y:1.56,z:-.053,scale:.18,yaw:0},{model:"jewel",x:-2.6599999999999997,y:2,z:-.053,scale:.09,yaw:0},{model:"jewel",x:-2.8,y:2.44,z:-.053,scale:.24,yaw:0},{model:"gift",x:2.64,y:.482,z:.52,scale:.736,yaw:17},{model:"jewel",x:2.65,y:3.92,z:.4,scale:.348,yaw:0},{model:"@spark",x:2.65,y:3.9,z:.54,scale:.47,yaw:0},{model:"jewel",x:2.8,y:1.56,z:-.053,scale:.18,yaw:0},{model:"jewel",x:2.6599999999999997,y:2,z:-.053,scale:.09,yaw:0},{model:"jewel",x:2.8,y:2.44,z:-.053,scale:.24,yaw:0}]},{id:"suite",x:0,z:-15.05,yaw:0,mode:"normal",content:[{model:"carpet",x:0,y:0,z:0,scale:1,yaw:0},{model:"cloud",x:0,y:.044,z:-2.96,scale:1,yaw:0},{model:"@ao",x:0,y:.063,z:-2.96,scale:[6.83,3.35],yaw:0},{model:"ripple",x:0,y:0,z:-5.05,scale:1.29,yaw:0},{model:"pouf",x:-2.29,y:0,z:-1.82,scale:1,yaw:0},{model:"@ao",x:-2.29,y:.06,z:-1.82,scale:[2.11,2.11],yaw:0},{model:"jewel",x:-1.44,y:3.6,z:-5.12,scale:.296,yaw:0},{model:"@spark",x:-1.44,y:3.6,z:-5,scale:.45,yaw:0},{model:"pouf",x:2.29,y:0,z:-1.82,scale:1,yaw:0},{model:"@ao",x:2.29,y:.06,z:-1.82,scale:[2.11,2.11],yaw:0},{model:"jewel",x:1.44,y:3.6,z:-5.12,scale:.296,yaw:0},{model:"@spark",x:1.44,y:3.6,z:-5,scale:.45,yaw:0},{model:"@text",x:0,y:4.57,z:-5.1,scale:1,yaw:0,text:"SUGAR RACK",w:3.04,h:.57,style:"brand"}]},{id:"vip1",x:-4.86,z:-20.32,yaw:0,mode:"normal",content:[{model:"couture",x:0,y:0,z:0,scale:1,yaw:0},{model:"@ao",x:0,y:0,z:.53,scale:[6.82,2.39],yaw:0},{model:"@text",x:0,y:3.5,z:.17,scale:1,yaw:0,text:"DREAM GOWNS",w:3,h:.45,style:"white"},{model:"@text",x:0,y:3.94,z:.17,scale:1,yaw:0,text:"\u2726    V I P     /     0 1    \u2726",w:1.79,h:.18,style:"white"},{model:"hanger",x:-1.21,y:2.713,z:.726,scale:1.3,yaw:0},{model:"@art",x:-1.21,y:2.817,z:.819,scale:1.254,yaw:0,id:19,align:"top"},{model:"gift",x:-1.24,y:.61,z:.415,scale:.718,yaw:-13},{model:"hanger",x:0,y:2.713,z:.726,scale:1.3,yaw:0},{model:"@art",x:0,y:2.817,z:.819,scale:1.254,yaw:0,id:24,align:"top"},{model:"gift",x:0,y:.61,z:.415,scale:.718,yaw:0},{model:"hanger",x:1.21,y:2.713,z:.726,scale:1.3,yaw:0},{model:"@art",x:1.21,y:2.817,z:.819,scale:1.254,yaw:0,id:25,align:"top"},{model:"gift",x:1.24,y:.61,z:.415,scale:.718,yaw:13},{model:"@spark",x:-1.75,y:2.766,z:.89,scale:.5,yaw:0},{model:"@spark",x:1.212,y:1.336,z:.934,scale:.335,yaw:0}]},{id:"vip2",x:4.86,z:-20.32,yaw:0,mode:"normal",content:[{model:"couture",x:0,y:0,z:0,scale:1,yaw:0},{model:"@ao",x:0,y:0,z:.53,scale:[6.82,2.39],yaw:0},{model:"@text",x:0,y:3.5,z:.17,scale:1,yaw:0,text:"LIQUID SILVER",w:3,h:.45,style:"white"},{model:"@text",x:0,y:3.94,z:.17,scale:1,yaw:0,text:"\u2726    V I P     /     0 2    \u2726",w:1.79,h:.18,style:"white"},{model:"hanger",x:-1.21,y:2.713,z:.726,scale:1.3,yaw:0},{model:"@art",x:-1.21,y:2.817,z:.819,scale:1.254,yaw:0,id:2,align:"top"},{model:"gift",x:-1.24,y:.61,z:.415,scale:.718,yaw:-13},{model:"hanger",x:0,y:2.713,z:.726,scale:1.3,yaw:0},{model:"@art",x:0,y:2.817,z:.819,scale:1.254,yaw:0,id:26,align:"top"},{model:"gift",x:0,y:.61,z:.415,scale:.718,yaw:0},{model:"hanger",x:1.21,y:2.713,z:.726,scale:1.3,yaw:0},{model:"@art",x:1.21,y:2.817,z:.819,scale:1.254,yaw:0,id:20,align:"top"},{model:"gift",x:1.24,y:.61,z:.415,scale:.718,yaw:13},{model:"@spark",x:-1.75,y:2.766,z:.89,scale:.5,yaw:0},{model:"@spark",x:1.212,y:1.336,z:.934,scale:.335,yaw:0}]},{id:"vip3",x:-4.46,z:-15.19,yaw:69,mode:"normal",content:[{model:"couture",x:0,y:0,z:0,scale:1,yaw:0},{model:"@ao",x:0,y:0,z:.53,scale:[6.82,2.39],yaw:0},{model:"@text",x:0,y:3.5,z:.17,scale:1,yaw:0,text:"GEM CLUB",w:3,h:.45,style:"white"},{model:"@text",x:0,y:3.94,z:.17,scale:1,yaw:0,text:"\u2726    V I P     /     0 3    \u2726",w:1.79,h:.18,style:"white"},{model:"vault",x:0,y:0,z:0,scale:1,yaw:0},{model:"@art",x:-1.18,y:.614,z:.659,scale:.668,yaw:0,id:22,align:"bottom"},{model:"@art",x:0,y:.614,z:.659,scale:.668,yaw:0,id:27,align:"bottom"},{model:"@art",x:1.18,y:.614,z:.659,scale:.668,yaw:0,id:23,align:"bottom"},{model:"@art",x:-1.18,y:1.388,z:.659,scale:.668,yaw:0,id:8,align:"bottom"},{model:"@art",x:0,y:1.388,z:.659,scale:.668,yaw:0,id:11,align:"bottom"},{model:"@art",x:1.18,y:1.388,z:.659,scale:.668,yaw:0,id:9,align:"bottom"},{model:"@art",x:-1.18,y:2.162,z:.659,scale:.668,yaw:0,id:10,align:"bottom"},{model:"@art",x:0,y:2.162,z:.659,scale:.668,yaw:0,id:7,align:"bottom"},{model:"@art",x:1.18,y:2.162,z:.659,scale:.668,yaw:0,id:27,align:"bottom"},{model:"@spark",x:-1.75,y:2.766,z:.89,scale:.5,yaw:0},{model:"@spark",x:1.212,y:1.336,z:.934,scale:.335,yaw:0}]},{id:"vip4",x:4.46,z:-15.19,yaw:-69,mode:"normal",content:[{model:"couture",x:0,y:0,z:0,scale:1,yaw:0},{model:"@ao",x:0,y:0,z:.53,scale:[6.82,2.39],yaw:0},{model:"@text",x:0,y:3.5,z:.17,scale:1,yaw:0,text:"PEARL BAR",w:3,h:.45,style:"white"},{model:"@text",x:0,y:3.94,z:.17,scale:1,yaw:0,text:"\u2726    V I P     /     0 4    \u2726",w:1.79,h:.18,style:"white"},{model:"vault",x:0,y:0,z:0,scale:1,yaw:0},{model:"@art",x:-1.18,y:.614,z:.659,scale:.668,yaw:0,id:15,align:"bottom"},{model:"@art",x:0,y:.614,z:.659,scale:.668,yaw:0,id:28,align:"bottom"},{model:"@art",x:1.18,y:.614,z:.659,scale:.668,yaw:0,id:17,align:"bottom"},{model:"@art",x:-1.18,y:1.388,z:.659,scale:.668,yaw:0,id:13,align:"bottom"},{model:"@art",x:0,y:1.388,z:.659,scale:.668,yaw:0,id:18,align:"bottom"},{model:"@art",x:1.18,y:1.388,z:.659,scale:.668,yaw:0,id:16,align:"bottom"},{model:"@art",x:-1.18,y:2.162,z:.659,scale:.668,yaw:0,id:14,align:"bottom"},{model:"@art",x:0,y:2.162,z:.659,scale:.668,yaw:0,id:12,align:"bottom"},{model:"@art",x:1.18,y:2.162,z:.659,scale:.668,yaw:0,id:23,align:"bottom"},{model:"@spark",x:-1.75,y:2.766,z:.89,scale:.5,yaw:0},{model:"@spark",x:1.212,y:1.336,z:.934,scale:.335,yaw:0}]}]};var Ca={hanger:{size:[.53368,.246,.13],materials:["silver","rose"],pivot:[-.006157,-.014,0]},ripple:{size:[1.83636,3.11825,.184],materials:["mirror","silver","lit"],pivot:[1e-6,.098746,0]},pouf:{size:[1.26,.669,1.22273],materials:["rose","velvet","pearl"],pivot:[0,0,-94e-6]},shelves:{size:[2.882,2.5,.584],materials:["ice","lit","rose"],pivot:[0,0,.007]},podium:{size:[2.22,.59,2.22],materials:["rose","milk","lit","pink"],pivot:[0,0,0]},halo:{size:[3.088,3.897,3.088],materials:["lit","rose","silver"],pivot:[0,.003,0]},balloon:{size:[1.50992,1.44597,.6976],materials:["silver"],pivot:[0,-.655969,0]},spark:{size:[2.104,2.104,.104],materials:["lit"],pivot:[0,-1.052,0]},label:{size:[3.48,.56,.107],materials:["rose","lit","panel"],pivot:[0,0,-.0245]},marquee:{size:[5.45,.91,.107],materials:["rose","lit","panel"],pivot:[0,0,-.0245]},price:{size:[.9,.47,.107],materials:["rose","lit","panel"],pivot:[0,0,-.0245]},hallFloor:{size:[28,.21,18],materials:["floor"],pivot:[0,-.21,0]},hallCeiling:{size:[28,.2,18],materials:["ceiling"],pivot:[0,0,0]},vipFloor:{size:[15.6,.21,11.5],materials:["marble"],pivot:[0,-.21,0]},vipCeiling:{size:[15.6,.2,11.5],materials:["ceiling"],pivot:[0,0,0]},west:{size:[15.2,6.8,.42],materials:["wall","rose","lit","milk"],pivot:[0,0,-.11]},north:{size:[9,6.8,.42],materials:["wall","rose","lit","milk"],pivot:[0,0,-.11]},south:{size:[25.2,6.8,.42],materials:["wall","rose","lit","milk"],pivot:[0,0,-.11]},diagonal:{size:[12.1758,6.8,.42],materials:["wall","rose","lit","milk"],pivot:[0,0,-.11]},far:{size:[15.6,6.8,.42],materials:["wall","rose","lit","milk"],pivot:[0,0,-.11]},corner:{size:[1.72,6.8,1.72],materials:["wall","rose","lit","milk"],pivot:[.86,0,-.86]},lintel:{size:[7.2,6.8,.32],materials:["wall"],pivot:[0,0,-.16]},portal:{size:[8.584,5.772,.484],materials:["milk","rose","lit","pink"],pivot:[0,0,.062]},pearls:{size:[8.236,5.53399,.157],materials:["pearl"],pivot:[0,.064004,.2775]},alcove:{size:[5.08,5.51,.18],materials:["pink","rose","lit","niche"],pivot:[0,0,.07]},column:{size:[.94,6.8,.94],materials:["milk","rose","pink","lit"],pivot:[0,0,0]},reed:{size:[3.564,5.85,.108],materials:["shell"],pivot:[0,0,0]},atrium:{size:[20.38,1.051,13.98],materials:["milk","lit","rose","silver"],pivot:[0,5.749,0]},spot:{size:[.28,.104,.28],materials:["rose","lit"],pivot:[0,-.014,0]},island:{size:[5,2.67,1.6],materials:["rose","lit","milk","silver"],pivot:[0,0,0]},box_glass:{size:[1.804,.574,.562],materials:["glass","lit","rose","milk"],pivot:[0,0,.004]},box_ice:{size:[1.804,.574,.562],materials:["ice","lit","rose","milk"],pivot:[0,0,.004]},box_lilac:{size:[1.804,.574,.562],materials:["lilac","lit","rose","milk"],pivot:[0,0,.004]},runway:{size:[6.64,3.72,2.51],materials:["rose","lit","milk","gold"],pivot:[0,0,0]},showcase:{size:[5.22,3.14,.232],materials:["tuft","rose","lit","gold"],pivot:[0,.48,-.434]},gift:{size:[.575,.77386,.575],materials:["glass","rose"],pivot:[0,0,0]},carpet:{size:[6.3,.057,9.6],materials:["gold","rug","champ"],pivot:[0,0,0]},cloud:{size:[4.532,1.59,1.792],materials:["rose","plum","satin","velvet"],pivot:[0,0,-.044]},couture:{size:[4.49,4.56,1.17],materials:["rose","lit","tuft","gold"],pivot:[0,0,.42]},vault:{size:[3.844,2.65,.8255],materials:["rose","glass","gold"],pivot:[0,.1,.42275]},chandelier:{size:[5.36555,3.69,5.038],materials:["gold","lit","champ","crystal"],pivot:[.005226,3.11,0]},medallion:{size:[6.952,.366,6.952],materials:["rose","lit","milk"],pivot:[0,6.554,0]},cash:{size:[4.39,1.7275,1.24],materials:["rose","milk","pearl","pink"],pivot:[0,0,0]},rope:{size:[6.756,1.17299,.396],materials:["rose","gold","plum"],pivot:[0,0,0]},pass:{size:[1.76,1.7685,.5],materials:["gold","rose","plum"],pivot:[0,0,0]},jewel:{size:[2,2,.56],materials:["rose","lit"],pivot:[0,-1,0]}};var Ar=Math.PI/180,nc={x:-.26,y:.001,z:3.5,yaw:-.78/Ar},em=[-1,1].map(i=>({x:1.02*i,y:4.24,z:.04,scale:.29}));function Ia(i,{model:e,x:t,y:n=0,z:s,yaw:r=0,scale:a=1}){if(i.scale.set(...Array.isArray(a)?a:[a,a,a]),i.rotation.y=r*Ar,i.position.set(t,n,s),e&&!["ripple","balloon","pouf","hanger","shelves"].includes(e)){let l=new G().fromArray(Ca[e].pivot);i.position.add(l.multiply(i.scale).applyQuaternion(i.quaternion))}return i}var Er={background:"#f9ded9",environment:{type:"proceduralStudio",mapping:"PMREM",intensity:.86,resolution:[1024,512]},hemisphere:{sky:"#fff5ef",ground:"#ffddeb",intensity:1.17},directional:[{color:"#fff1e4",intensity:1.02,position:[6,9,5],target:[0,0,0]},{color:"#e6e3ff",intensity:.59,position:[-9,4,6],target:[0,0,0]},{color:"#ffd3ce",intensity:.34,position:[0,1,-9],target:[0,0,0]}],point:{parent:"champion_frame",localPosition:[0,4.55,1.2],color:"#ffdf8a",intensity:0,distance:3.4,decay:2,pulse:{phases:["podium","result"],mean:4,amplitude:1.4,radiansPerMs:1/300}},emissive:{material:"lit",color:"#fff4e9",intensity:.81}},ic=[...Hi.racks,{x:0,z:-8.25,yaw:0},Hi.exclusive].map(({x:i,z:e,yaw:t},n)=>({x:i,z:e,yaw:t,size:n===5?[7,4,.65]:n===6?[6.56,4,2.55]:[5,2.76,1.64]}));var Lh=globalThis.SR_PACK;async function Y_(i,e){if(!Lh)return(await i.loadAsync("assets/models/"+e+".glb")).scene;let t=Uint8Array.fromBase64?Uint8Array.fromBase64(Lh.models[e]):new Uint8Array(await(await fetch("data:application/octet-stream;base64,"+Lh.models[e])).arrayBuffer()),n=new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"));return(await i.parseAsync(await new Response(n).arrayBuffer(),"")).scene}async function tm(i,e){performance.mark("showroom");let t=new Ql,n={},s=[...Object.keys(Ca),"champion_frame","official_avatar_pink"],r=Promise.all([...s.map(async O=>n[O]=await Y_(t,O)),...Object.values(e.store.stock.shelves).flat().map(O=>Fa(O))]),a=362;function l(){return a=a*16807%2147483647,a/2147483647}function o(O,he,_e){let Q=document.createElement("canvas");Q.width=O,Q.height=he;let U=Q.getContext("2d");_e(U,O,he);let de=new ia(Q);return de.colorSpace=Ut,de.anisotropy=8,de}function c(O){let[he,_e]=Er.environment.resolution,Q=new Float32Array(he*_e*4);for(let H=0;H<_e;H++)for(let le=0;le<he;le++){let be=le/he,C=H/_e,Le=.16+.31*Math.abs(C-.5);C>.53&&(Le=.89),C>.44&&C<.5&&(Le=.018),C>.54&&C<.85&&be*7%1<.32&&(Le=3.6),C>.22&&C<.48&&be*11%1<.23&&(Le=1.45),(C>.68&&C<.69||C>.41&&C<.42||be*6%1<.025)&&(Le=5);let De=Math.sin(be*19);Q.set([Le*(1+.21*De),Le*.91,Le*(1-.23*De),1],4*(H*he+le))}let U=new zi(Q,he,_e,_n,Zt);U.mapping=vs,U.needsUpdate=!0;let de=new Mr(O),I=de.fromEquirectangular(U).texture;return U.dispose(),de.dispose(),I}performance.mark("models-start");let u=new Yl({antialias:!0,powerPreference:"high-performance"});u.setSize(1920,1080),i.prepend(u.domElement);let h=new Kr,d=new Vt(66,16/9,.04,65);h.background=new Ze(Er.background),h.environment=c(u),h.environmentIntensity=Er.environment.intensity,performance.mark("lights");let{hemisphere:f,point:p,emissive:x}=Er;h.add(new ca(f.sky,f.ground,f.intensity));for(let{color:O,intensity:he,position:_e,target:Q}of Er.directional){let U=new ms(O,he);U.position.fromArray(_e),U.target.position.fromArray(Q),h.add(U,U.target)}let m=o(256,256,O=>{let he=O.createRadialGradient(128,128,0,128,128,128);he.addColorStop(0,"#67344aa8"),he.addColorStop(.6,"#71304875"),he.addColorStop(1,"#a1435900"),O.fillStyle=he,O.fillRect(0,0,256,256)});function g(O,he,_e,Q,U,de,I,H={}){let le=new Ct(new yi(_e,Q),new nn({map:he,transparent:!0,side:An,depthWrite:!1,...H}));return le.position.set(U,de,I),O.add(le),le}function _(O,he,_e,Q,U,de,I=.56){let H=g(O,m,U,de,he,_e+.006,Q,{opacity:I});return H.rotation.x=-Math.PI/2,H.renderOrder=2,H}let S=o(256,256,O=>{let he=O.createRadialGradient(128,128,0,128,128,128);he.addColorStop(0,"#fff7f3"),he.addColorStop(.23,"#ffd4dfbb"),he.addColorStop(1,"#ff9abb00"),O.fillStyle=he,O.fillRect(0,0,256,256)}),T=o(256,256,O=>{O.globalAlpha=.12,O.drawImage(S.image,0,0),O.globalAlpha=1,O.fillStyle="white",O.beginPath(),O.moveTo(128,0);for(let[he,_e]of[[256,128],[128,256],[0,128],[128,0]])O.quadraticCurveTo(128,128,he,_e);O.fill(),O.beginPath(),O.moveTo(128,0),O.bezierCurveTo(136,114,142,120,246,128),O.bezierCurveTo(142,136,136,142,128,256),O.bezierCurveTo(120,142,114,136,10,128),O.bezierCurveTo(114,120,120,114,128,0),O.fill()});function A(O,he,_e,Q,U){let de=new lr(new ls({map:T,depthWrite:!1,blending:xs}));de.position.set(he,_e,Q),de.scale.setScalar(U*.8),de.renderOrder=10,O.add(de)}function b(O,he,_e,Q){let U=O.createLinearGradient(0,he,0,he+_e);return Q.forEach((de,I)=>U.addColorStop(I/(Q.length-1),de)),U}function y(O,he,_e,Q,U,de,I){O.save(),O.translate(he,_e),O.scale(Q,U);let H=O.createRadialGradient(0,0,0,0,0,1);H.addColorStop(0,de),H.addColorStop(1,de+"00"),O.globalAlpha=I,O.fillStyle=H,O.fillRect(-1,-1,2,2),O.restore()}let w=new Map;function N(O,he){return w.has(O)||w.set(O,he()),w.get(O)}function R(O,he,_e,Q){return N(Q+O+he,()=>o(he>3?1024:512,Math.round((he>3?1024:512)*_e/he),(U,de,I)=>{if(U.textAlign="center",U.textBaseline="middle",Q==="price"){U.fillStyle="#963656",U.font="1000 "+I*.536+"px Arial",U.fillText(O,de*.613,I*.378),U.save(),U.translate(de*.228,I*.33),U.scale(de*.118,I*.191);for(let[be,C]of[["#7a69de",[-1,-.25,1,-.25,0,1.2]],["#84eeff",[-1,-.25,-.56,-1,.56,-1,1,-.25]],["#b5faff",[-.46,-.25,0,1.2,.46,-.25]],["#6cb7eb",[-.46,-.25,0,-1,.46,-.25]]]){U.beginPath();for(let Le=0;Le<C.length;Le+=2)U.lineTo(C[Le],C[Le+1]);U.fillStyle=be,U.fill()}U.restore(),U.fillStyle="#ce6f50",U.font="900 "+I*.213+"px Arial, Microsoft YaHei",U.fillText("\u9650\u65F6\u5178\u85CF / LIMITED",de*.5,I*.826);return}let H=Q==="brand",le=Q==="title";if(U.font=(H?"italic 1000 ":le?"900 ":"bold ")+I*.775+"px "+(H?"Arial Black, ":"")+"Arial, Microsoft YaHei",U.translate(de/2,I*.532),U.scale(de*.91/U.measureText(O).width,1),H||le){let be=b(U,-I*.312,I*.627,H?["#bd4976","#ffc7d5","#ffc3d2","#af305c","#e7578c","#ffb6ce"]:["#98421a","#e79876","#e67972","#8e3348","#ca583e","#edaa6e"]);U.lineJoin="round",U.lineWidth=I*.079,U.strokeStyle="#fffaf4",U.shadowColor="#7f2449",U.shadowOffsetY=I*.06,U.shadowBlur=I*.064,U.strokeText(O,0,0),U.shadowColor="transparent",U.fillStyle=H?"#882948":"#994637",U.fillText(O,0,I*.034),U.fillStyle=be}else U.fillStyle=Q==="white"?"#fffbee":"#91395a",Q==="white"&&(U.shadowColor="#aa4c5a",U.shadowBlur=9,U.shadowOffsetY=6);U.fillText(O,0,0)}))}let k={};for(let O of["ceiling","wall","niche","tuft","rug","hall","vip"]){let he=O==="hall"||O==="vip",_e=he?O==="vip"?1024:2048:1024;k[O]=o(_e,_e,(Q,U,de)=>{if(he){let I=O==="vip";Q.fillStyle=I?"#f5dcc7":"#eacfd7",Q.fillRect(0,0,U,de),y(Q,U*.5,de*.5,U*.54,de*.65,"#fffcf5",.84);for(let H=0;H<(I?200:36e3);H++){let le=l()*U,be=l()*de,C=.7+6.2*l()**4;Q.fillStyle=["#b59fbb","#bc7c5b","#f3a5ac","#fff","#fff7ed","#dfb16a","#a2647c"][H%7],Q.globalAlpha=.28+l()*.58,Q.beginPath();for(let Le=0;Le<5;Le++){let De=Le*1.257;Q.lineTo(le+C*Math.cos(De)*l(),be+1.39*C*Math.sin(De)*l())}Q.fill()}if(Q.globalAlpha=1,I){for(let H=0;H<340;H++){let le=U*l(),be=de*l();Q.beginPath(),Q.moveTo(le,be);for(let C=0;C<93;C++)le+=l()*6-1,be+=l()*10-2,Q.lineTo(le,be);Q.strokeStyle=H%2?"#9958411c":"#ffffff62",Q.lineWidth=l()*4,Q.stroke()}Q.translate(U/2,de/2),Q.scale(U/15.6,de/11.5),Q.rotate(.7854);for(let H=-10;H<=10;H++)for(let le=-10;le<=10;le++)Q.lineWidth=.009,Q.strokeStyle="#d09b66",Q.strokeRect(H,le,1,1),Q.fillStyle="#c88d59",Q.fillRect(H-.05,le-.05,.1,.1),(H+le)%2===0&&(Q.fillStyle="#fffcf662",Q.fillRect(H,le,1,1))}else{Q.translate(U/2,de/2),Q.scale(U/28,de/18);for(let H of[4.83,4.88,5.04])Q.beginPath(),Q.ellipse(0,0,H*1.25,H*.906,0,0,6.29),Q.lineWidth=H===4.88?.021:.011,Q.strokeStyle="#cc8f6ca1",Q.stroke();for(let H=0;H<16;H++){let le=H*Math.PI/8;Q.save(),Q.translate(6.3*Math.cos(le),4.566*Math.sin(le)),Q.rotate(-le),Q.beginPath();for(let be=0;be<8;be++){let C=be%2?.037:.152;Q.lineTo(C*Math.cos(be*.7854),C*Math.sin(be*.7854))}Q.fillStyle="#c4956f",Q.fill(),Q.restore()}}return}if(O==="wall"||O==="niche"){Q.fillStyle=b(Q,0,de,O==="wall"?["#e99fad","#fff3ee","#f2cad4","#daa4bc","#ffd8dc","#dea7bd","#b0758e"]:["#ffd6ca","#ffdfd1","#ffc0cb","#d996ae","#f3b3c3","#9c627b"]),Q.fillRect(0,0,U,de);let I=O==="wall"?6:1;for(let H=0;H<I;H++)y(Q,(H+.5)*U/I,de*.289,.61*U/I,de*.49,"#fffdf9",.68),y(Q,(H+.5)*U/I,de*.946,.71*U/I,de*.42,"#ffebdd",.65);I===1&&y(Q,U/2,de*.57,U*.454,de*.53,"#fff6ef",.82)}else if(O==="ceiling"){Q.fillStyle="#dba7b0",Q.fillRect(0,0,U,de),y(Q,512,512,642,605,"#fff6f1",1);for(let[I,H]of[[365,381],[290,295],[241,232],[178,174]])Q.strokeStyle="#fff9ec",Q.lineWidth=8,Q.shadowColor="#ffefd5",Q.shadowBlur=56,Q.beginPath(),Q.ellipse(512,512,I,H,0,0,Math.PI*2),Q.stroke()}else if(Q.fillStyle=b(Q,0,de,O==="tuft"?["#84324a","#de8597","#edb0b0","#ad4c69"]:["#c87984","#f6bdb8","#e98fa2","#fdccbf","#cc7281"]),Q.fillRect(0,0,U,de),O==="tuft"){Q.save(),Q.translate(512,512),Q.rotate(.7854);for(let I=-10;I<10;I++)for(let H=-10;H<10;H++){let le=I*92,be=H*92;y(Q,le+46,be+46,58,58,"#ffe3c6",.36),Q.strokeStyle="#66334244",Q.lineWidth=2,Q.strokeRect(le,be,92,92),Q.fillStyle="#ffdfb6",Q.beginPath(),Q.arc(le,be,5,0,7),Q.fill()}Q.restore()}else for(let I=0;I<36e4;I++)Q.fillStyle=I%2?"#fffaf01a":"#5f26351a",Q.fillRect(l()*U,l()*de,1.6,1.6)})}let W,B=[];function Z(O,he,_e){let Q=O.geometry.clone();he&&Q.translate(0,-.21,0).rotateX(Math.PI/2);let U=new Ra(Q,{textureWidth:he?1024:384,textureHeight:he?576:256,color:he?8553090:12037300,clipBias:12e-5,multisample:0});if(he){U.rotation.x=-Math.PI/2,U.position.y=.211;let I=U.material;I.uniforms.stone={value:k[_e]},I.vertexShader=`varying vec2 tile;
`+I.vertexShader.replace("vUv =","tile=uv; vUv ="),I.fragmentShader=`uniform sampler2D stone; varying vec2 tile;
`+I.fragmentShader.replace("gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );",`
 vec2 p=vUv.xy/vUv.w;
 vec3 f=texture2D(stone,tile).rgb;
 vec3 v=base.rgb*0.24;
 for(int j=0;j<8;j++){
 float d=float(j)*0.785;
 v+=texture2D(tDiffuse,p+vec2(cos(d)*.00083,sin(d)*.00182)).rgb*.095;
 }
 gl_FragColor=vec4(mix(f,v,0.258),1.);
 `)}else U.position.z=.012;let de=U.onBeforeRender;U.onBeforeRender=function(...I){if(I[2]!==d)return;let H=B.filter(le=>le.visible);H.forEach(le=>le.visible=!1),de.apply(this,I),H.forEach(le=>le.visible=!0)},B.push(U),O.parent.add(U),U.userData.zone=he?_e:"mirror"}function $(O,he,_e,Q){let U=O.material=O.material.clone(),de=U.name,I=de==="floor"||de==="marble",H=Ca[he].size;if(de==="mirror"){Z(O,!1);return}if(I||["wall","niche","tuft","ceiling","rug"].includes(de)){let le=O.geometry.attributes.position,be=[],C=I||["ceiling","rug"].includes(de);for(let De=0;De<le.count;De++){let mt=le.getX(De),ve=le.getY(De),nt=le.getZ(De);be.push(mt/H[0]+.5,C?.5-nt/H[2]:ve/H[1])}O.geometry.setAttribute("uv",new kt(be,2));let Le=I?de==="floor"?"hall":"vip":de;O.material=new nn({map:k[Le]}),I&&Z(O,!0,Le);return}de===x.material&&(U.emissive.set(x.color),U.emissiveIntensity=x.intensity),U.metalness>.5?(U.envMap=h.environment,U.envMapIntensity=.71,U.roughness=de==="silver"?.062:.127,de==="rose"&&U.color.set("#e7a07b")):(U.envMap=h.environment,U.envMapIntensity=.192),_e&&(U.color.set(_e),U.roughness=.122),de==="crystal"&&(U.metalness=.78,U.roughness=.07,U.envMapIntensity=.84,U.emissive.set("#886353"),U.flatShading=!0),["glass","ice","lilac"].includes(de)&&(U.color.set({glass:"#ff70ae",ice:"#56dfdc",lilac:"#a77df7"}[de]),U.transparent=!0,U.opacity=.405,U.depthWrite=!1,U.roughness=.089,U.metalness=.18,U.side=sn,O.renderOrder=5,U.onBeforeCompile=le=>{le.fragmentShader=le.fragmentShader.replace("#include <opaque_fragment>",`
 float rim=pow(1.0-abs(dot(normal,normalize(vViewPosition))),2.4);
 diffuseColor.a+=rim*.47;
 outgoingLight+=rim*vec3(.96,.85,.97);
 #include <opaque_fragment>
 `)})}function ee(O,he){return N("card"+O,()=>o(256,320,(_e,Q,U)=>{_e.beginPath(),_e.roundRect(4,4,Q-8,U-8,24),_e.fillStyle="#fff5f8",_e.fill(),_e.strokeStyle="#f3a7b8",_e.lineWidth=6,_e.stroke(),_e.drawImage(he,7,54,242,242),_e.fillStyle="#ce5a77",_e.font="italic 900 23px Arial",_e.fillText("\u2726   SUGAR RACK",28,40)}))}performance.mark("walls"),await r,performance.mark("models");let X=[],ne=[],z=Hi.groups.find(O=>O.id==="exclusive").content.filter(O=>O.model==="@art").map(O=>O.x),J,pe;for(let O of Hi.groups){let he=O.id.startsWith("island"),_e=O.id.startsWith("vip"),Q=he?vt[Number(O.id.slice(-1))-1]:_e?"vip_lounge":O.id.startsWith("shopwall")?"shoes_box":null,U=_e&&["vip2","vip4"].includes(O.id)?3:0,de=0,I=Ia(new wn,O);h.add(I),I.name=O.id;for(let H of O.content){let{model:le,x:be,y:C,z:Le,scale:De,yaw:mt,id:ve,align:nt,text:ze,w:Ye,h:E,style:v,tint:Y}=H,me=mt*Ar;if(le==="@ao"){_(I,be,C,Le,...De,1.03);continue}if(le==="@spark"){A(I,be,C,Le,De);continue}if(le==="@text"){he&&/[\u4e00-\u9fff]/.test(ze)&&(ze=bn[vt.indexOf(Q)]),he&&/^[A-Z]/.test(ze)&&(ze=["TOPS & OUTERWEAR","DRESSES & SKIRTS","BOTTOMS","SHOES","BAGS & BEAUTY"][vt.indexOf(Q)]),ze.startsWith("EXCLUSIVE")&&(ze="EXCLUSIVE  \xB7  "+bn[6]),ze.startsWith("VIP LOUNGE")&&(ze="VIP LOUNGE  \xB7  "+bn[5]);let xe=O.id==="exclusive"?z.indexOf(be):-1,we=xe>=0&&(v==="price"||v==="white"&&!ze.startsWith("N \xB0")),ie=g(I,R(ze,Ye,E,v),Ye,E,be,C,Le);if(we&&ne.push({p:ie,w:Ye,h:E,style:v,i:xe}),ie.rotation.y=me,ie.renderOrder=7,ze==="08 : 12"&&(W=ie),["brand","title","white"].includes(v)){let se=g(I,S,Ye*1.27,E*2.75,be,C,Le-.007,{opacity:.23,blending:xs});se.rotation.y=me,se.renderOrder=3}continue}if(le==="@card"){let xe=g(I,m,.396,.499,be,C,Le,{alphaTest:.42,depthWrite:!0,transparent:!1,side:sn});xe.rotation.set(-.239,me,(l()-.5)*.44,"YXZ"),X.push({p:xe,station:Q,cardSlot:!0,i:de++%10});continue}if(le==="@art"){let xe=g(I,m,De,De,be,C,Le,{alphaTest:.29,depthWrite:!0,transparent:!1,side:O.id.startsWith("island")?An:sn});xe.rotation.y=me;let we={p:xe,station:Q,i:he?U++:U++%6,y:C,s:De,align:nt,id:ve,paid:O.id==="exclusive"};(Q||we.paid)&&X.push(we);let ie=O.id==="exclusive"?-.313:O.id.startsWith("vip")?.092:null;if(ie!=null){let se=g(I,m,De*1.31,De*1.31,be+.024,xe.position.y-.052,ie,{color:6628923,opacity:.19});se.renderOrder=2,we.q=se,(O.id==="exclusive"||["vip3","vip4"].includes(O.id))&&_(I,be,C-.012,Le,De*.96,.542,.99)}continue}let ce=Ia(n[le].clone(),H);ce.name=le,I.add(ce),le==="rope"&&(J=ce),le==="carpet"&&(pe=ce.getObjectByName("rug"));for(let xe of[...ce.children])$(xe,le,Y,De);if(le==="cloud"&&(_(I,0,C+.016,Le,6.08,2.6,1),_(I,0,C+.019,Le+.2,5.4,2.2,1)),(le==="column"||le==="gift")&&_(I,be,C,Le,1.45,1.45,.66),le==="spot"||le==="jewel"){let xe=new lr(new ls({map:S,depthWrite:!1,opacity:.36,blending:xs}));xe.scale.setScalar(le==="spot"?1.01:De*3),xe.position.set(be,C-.06,Le+.104),I.add(xe)}}}performance.mark("displays");let P=Ia(n.champion_frame,jl);P.name="champion_frame";for(let O of em){let he=Ia(n.spark.clone(),O);he.name="spark",P.add(he)}h.add(P),P.traverse(O=>{O.isMesh&&(O.material.envMapIntensity=.7)}),_(P,0,0,0,4.6,2,.96);let ue=g(P,null,2.358,2.51,0,2.477,.346),V=g(P,null,2.17,.31,0,.876,.437);async function ae({name:O,ids:he,board:_e}={name:"\u6843\u6843\u9171",ids:["g03","g04","g07","g10","g15","g18"]}){let Q=he.filter(H=>e.catalog.allItems.has(H)),U=await Promise.all(Q.map(H=>Fa(H))),de=new Map(Q.map((H,le)=>[H,U[le]]));function I(H,le){var be;(be=H.material.map)==null||be.dispose(),H.material.map=le,H.material.needsUpdate=!0}I(ue,o(1080,1150,(H,le,be)=>{if(_e)return Jh(H,le,be,_e,de);H.scale(1.44,1.4375),le=750,be=800,H.fillStyle="#ffede0",H.fillRect(0,0,le,be),H.strokeStyle="#eaa879",H.lineWidth=8,H.setLineDash([13,9]),H.strokeRect(11,11,le-22,be-22),H.fillStyle="#ae385b",H.textAlign="center",H.font="900 64px Microsoft YaHei",H.fillText("\u2726 \u4E0A\u8F6E\u51A0\u519B \u2726",375,95),H.shadowColor="#6e224a55",H.shadowBlur=10,H.shadowOffsetY=10;let C=[[370,275,405],[370,480,416],[383,661,223],[600,499,224],[140,239,203],[150,532,249]];U.forEach((Le,De)=>{let[mt,ve,nt]=C[De];H.drawImage(Le,mt-nt/2,ve-nt/2,nt,nt)})})),I(V,R("\u2605  "+O+"  \u2605",2.17,.31,"white"))}for(let O of h.children.filter(he=>he.isGroup&&he!==P)){if(O.name==="access")continue;let he=new Map;O.traverse(Q=>{if(!Q.isMesh||!Q.material.isMeshStandardMaterial||Q.material.transparent||Q.material.name==="mirror")return;let U=Q.geometry.uuid+Q.material.color.getHex();he.has(U)||he.set(U,[]),he.get(U).push(Q)}),O.updateWorldMatrix(!0,!0);let _e=O.matrixWorld.clone().invert();for(let Q of he.values()){if(Q.length<2)continue;let U=new cs(Q[0].geometry,Q[0].material,Q.length);Q.forEach((de,I)=>{U.setMatrixAt(I,new Qe().multiplyMatrices(_e,de.matrixWorld)),de.removeFromParent()}),O.add(U)}}let D="",q=new Map;function oe(){var Q;let O=e.store.stock.shelves,he=e.player.vip+vt.map(U=>O[U].join(",")).join("|");if(he===D)return;D=he;let _e=new Set(Object.values(O).flat());for(let[U,de]of q)if(!_e.has(U)){q.delete(U),de.dispose();for(let I of["card","silhouette"])(Q=w.get(I+U))==null||Q.dispose(),w.delete(I+U)}for(let U of new Set(ne.map(de=>de.p.material.map))){for(let[de,I]of w)I===U&&w.delete(de);U.dispose()}for(let{p:U,w:de,h:I,style:H,i:le}of ne){let be=e.catalog.items.get(O.paid_corner[le]);if(U.visible=!!be,!be)continue;let C=be.name.length>5?be.subCategory:be.name;U.material.map=R(H==="price"?String(e.commerce.price(be)):C,de,I,H)}for(let U of X){let{p:de,q:I,station:H,i:le,s:be,y:C,align:Le,cardSlot:De,paid:mt}=U,ve=O[mt?"paid_corner":H],nt=ve[H!=null&&H.endsWith("lounge")||mt?le:le%ve.length];nt&&U.current===nt&&de.visible||(U.current=nt,de.visible=!1,I&&(I.visible=!1),nt&&Fa(nt).then(ze=>{if(U.current!==nt)return;if(!q.has(nt)){let Y=new Ot(ze);Y.colorSpace=Ut,Y.needsUpdate=!0,q.set(nt,Y)}if(de.visible=!0,de.material.map=De?ee(nt,ze):q.get(nt),De)return;let[,Ye,,E]=e.catalog.items.get(nt).thumbBounds??[0,0,256,256],v=Le==="top"?Ye:Ye+E;de.position.y=C+be*(v/256-.5),I&&(I.visible=!0,I.position.y=de.position.y-.052,I.material.map=N("silhouette"+nt,()=>o(256,256,Y=>{Y.filter="blur(11px)",Y.drawImage(ze,32,32,192,192)})))}))}}let Se="",We=new fs(p.color,p.intensity,p.distance,p.decay);We.position.fromArray(p.localPosition),P.add(We);function Re(O,he){let _e=p.pulse;if(We.intensity=_e.phases.includes(e.phase)?_e.mean+Math.sin(performance.now()*_e.radiansPerMs)*_e.amplitude:p.intensity,oe(),O!==Se){let U=W.material;Se&&(w.delete("brand"+Se+1.49),U.map.dispose()),U.map=R(O,1.49,.36,"brand"),Se=O}J&&(J.visible=!he);let Q=d.position.z<-8.9?"vip":"hall";for(let U of B)U.visible=U.userData.zone===Q||U.userData.zone==="mirror"&&d.position.distanceTo(U.getWorldPosition(new G))<7;u.render(h,d)}let qe=new gs(new G,new G(0,-1,0),0,.2);function Ge(O,he){var _e;return!pe||he>-10?.001:(qe.ray.origin.set(O,.2,he),((_e=qe.intersectObject(pe,!1)[0])==null?void 0:_e.point.y)??.001)}return{camera:d,scene:h,renderer:u,paint:o,render:Re,shadow:_,displayChampion:ae,board:ue,rope:J,frame:P,floorHeight:Ge,avatar:n.official_avatar_pink}}async function Nh(i,e,t){let n=await tm(i,e),{camera:s,scene:r,renderer:a}=n,l=a.domElement;await n.displayChampion(e.player.champion);let o=Wp(Hi),c={x:nc.x,z:nc.z,angle:nc.yaw*Ar,walk:0},u=$p(n),h=Hp(ic),d=ic.map(({x:z,z:J,yaw:pe,size:P})=>{let ue=new Ct(new Bi(...P));return ue.position.set(z,P[1]/2,J),ue.rotation.y=pe*Math.PI/180,ue.updateMatrixWorld(),ue}),f=new gs,p=new ln(new G(0,1,0),0),x=new Set,m=()=>["lobby","vote"].includes(e.phase)&&!e.station&&!e.modal,g=0,_=.073,S,T=[],A=0,b=0,y=new Ct(new aa(.24,.285,44),new nn({color:14174841}));y.rotation.x=-Math.PI/2,r.add(y);let w=n.paint(512,512,z=>{let J=z.createRadialGradient(256,256,0,256,256,256);for(let[pe,P]of[[0,"#ffafb33a"],[.62,"#ffd09466"],[.76,"#ff91b2d0"],[.8,"#fffcd9"],[.819,"#ffc65d"],[.84,"#ffe9b177"],[1,"#ff779300"]])J.addColorStop(pe,P);z.fillStyle=J,z.fillRect(0,0,512,512)}),N=new Ct(new yi(1,1),new nn({map:w,transparent:!0,depthWrite:!1}));r.add(N),N.renderOrder=5,addEventListener("keydown",z=>{!m()||z.ctrlKey||z.altKey||z.metaKey||["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(z.code)&&(z.preventDefault(),x.add(z.code),T=[])}),addEventListener("keyup",z=>x.delete(z.code)),addEventListener("blur",()=>{x.clear(),S=null}),l.oncontextmenu=z=>z.preventDefault();function R(z){let J=l.getBoundingClientRect();f.setFromCamera({x:2*(z.clientX-J.left)/J.width-1,y:1-2*(z.clientY-J.top)/J.height},s);let pe=f.intersectObjects(d,!1)[0];return pe?d.indexOf(pe.object):-1}l.onpointerdown=z=>{!m()||!z.isPrimary||![0,2].includes(z.button)||(S={id:z.pointerId,x:z.clientX,y:z.clientY,rotating:z.button===2},l.setPointerCapture(z.pointerId))},l.onpointermove=z=>{if(!(!m()||!z.isPrimary))if((S==null?void 0:S.id)===z.pointerId){let J=z.clientX-S.x,pe=z.clientY-S.y;if(!S.rotating&&Math.hypot(J,pe)<7)return;S.rotating=!0;let P=1920/l.getBoundingClientRect().width;g-=J*P*.004,_=Ms.clamp(_+pe*P*.002,-.18,.52),S.x=z.clientX,S.y=z.clientY}else z.pointerType==="mouse"&&(l.style.cursor=R(z)>=0?"pointer":"default")},l.onlostpointercapture=l.onpointercancel=z=>{(S==null?void 0:S.id)===z.pointerId&&(S=null)},l.onpointerup=z=>{if((S==null?void 0:S.id)!==z.pointerId)return;let J=!S.rotating&&Math.hypot(z.clientX-S.x,z.clientY-S.y)<7;if(S=null,!m()||!J)return;let pe=R(z);if(pe>=0)return t(vt[pe]);let P=f.ray.intersectPlane(p,new G);P&&(T=o.route(c,{x:P.x,z:P.z},e.player.vip),T.length&&y.position.set(P.x,n.floorHeight(P.x,P.z)+.013,P.z))};let k=(z,J)=>Number(x.has("Key"+z)||x.has("Arrow"+J));function W(z){let J=k("D","Right")-k("A","Left"),pe=k("S","Down")-k("W","Up"),P=J*Math.cos(g)+pe*Math.sin(g),ue=pe*Math.cos(g)-J*Math.sin(g),V=3.75;for(;T.length>1&&Math.hypot(T[0].x-c.x,T[0].z-c.z)<.13;)T.shift();T.length&&(P=T[0].x-c.x,ue=T[0].z-c.z,Math.hypot(P,ue)<.14?(T.shift(),P=ue=A=b=0):V=Math.min(V,Math.hypot(P,ue)*7));let ae=Math.hypot(P,ue)||1;A+=(P*V/ae-A)*(1-Math.exp(-z*16)),b+=(ue*V/ae-b)*(1-Math.exp(-z*16)),o.clear(c.x+A*z,c.z,e.player.vip)?c.x+=A*z:A=0,o.clear(c.x,c.z+b*z,e.player.vip)?c.z+=b*z:b=0,c.walk=Math.hypot(A,b),c.walk>.04&&(c.angle=Xp(c.angle,Math.atan2(A,b),1-Math.exp(-z*15)))}let B=new G,Z=new G,$=3.86,ee=$,X;function ne(z,J,pe){var oe;if(m()?W(z):(x.clear(),T=[],c.walk=A=b=0,S=null),["podium","result"].includes(e.phase)){N.visible=y.visible=!1;let Se=e.phase==="result";u(c,0,J,!0);let We=n.frame.localToWorld(new G(0,Se?2.38:2.63,0));s.position.copy(n.frame.localToWorld(new G(0,2.62,Se?4.72:5.05))),s.setViewOffset(1920,1080,Se?380:0,0,1920,1080),s.lookAt(We),n.render(pe,e.player.vip);return}(oe=s.view)!=null&&oe.enabled&&(s.clearViewOffset(),z=0);let P=e.player.settings.firstPerson;X!==P&&(z=0,X=P),u(c,z,J,P);let{x:ue,z:V}=c,ae=Math.sin(g),D=Math.cos(g);if(P)s.position.set(ue,1.14,V),B.set(ue-ae,1.14-Math.tan(_),V-D);else{let Se=$;for(let qe=.7;qe<=$;qe+=.11){let Ge=ue+qe*ae,O=V+qe*D;if(O>8.68||O<-20||Math.abs(Ge)>(O<-8.6?3.31+Math.max(0,-O-9.7)*.33:13.4)){Se=qe-.14;break}if(qe>1.3&&!o.clear(Ge,O,!0)&&O>-7.95){Se=qe-.42;break}}ee=z?Math.min(Se,ee+(Se-ee)*(1-Math.exp(-z*6))):Se;let We=1-Ms.smoothstep(ee,.6,$),Re=1.09+.19*ee-.44*We;B.set(ue,Re,V),Z.set(ue+ae*ee,Re+Math.tan(_)*ee+3.88*We,V+D*ee),s.position.lerp(Z,z?1-Math.exp(-z*18):1)}s.lookAt(B),s.updateMatrixWorld(),y.visible=!!T.length;let q=o.nearby(ue,V);if(N.visible=q>=0,h(s,c,q),q>=0){let Se=ic[q],We=q===5;N.position.set(Se.x,.026,Se.z),N.rotation.set(-Math.PI/2,Se.yaw*Math.PI/180,0,"YXZ"),N.scale.set(We||q===6?9:7.3,We?3.4:q===6?5:3.7,1),N.material.opacity=.89+.11*Math.sin(J*4)}n.render(pe,e.player.vip)}return{frame:ne,player:c,world:n,camera:s,nav:o,reset:()=>{S=null,c.walk=0,x.clear(),T=[],A=b=0}}}var Z_='<strong class="brand">SUGAR RACK</strong>',K_='<i class="screws"></i>'.repeat(4),Dh=i=>`<div class="case">${K_}<div class="lining">${i}</div><div class="plaque">\u2726\u3000SUGAR RACK\u3000\u2726</div></div>`;function J_(i,e){let{player:t,commerce:n}=i,s=t.holds.has(e.id),r=e.paidCorner,a=t.owned.has(e.id);return`<section class="tag ${r?"couture":""}">
  <div class="paper"><div class="hole"></div>
   ${r?'<div class="sample">'+Et(e,!0)+"</div>":""}<div class="ribbon">${Zh(e)}</div>
   <h2>${ot(e.name)}</h2>
   <div class="seam"></div>
   <div class="price">${xt(n.price(e),e.priceType,68)}${t.vip?"<s>"+e.price+"</s>":""}</div>
   ${fe("buy",Oe(a?"wardrobe":"cart",55)+(a?"\u5DF2\u5165\u6A71":r?"\u661F\u94BB\u8D2D\u4E70":"\u8D2D\u4E70"),"green buy")}
   <div class="actions">${r?fe("preview",Oe("discover",39)+"\u4E00\u952E\u8BD5\u770B","gold"):fe("hold",Oe(s?"lock":"crown",43)+(s?"\u5DF2\u7559\u8D27":"\u7559\u8D27"),"gold","VIP \u9501\u5355\uFF0C\u4FDD\u7559\u81F3\u4E0B\u4E00\u8F6E\u4E0A\u65B0")}${fe("put","\u653E\u56DE\u53BB")}</div>
  </div>
 </section>`}function Pa(i,e,t="",n="",s=Et(i)){return`<button class="piece ${t}" title="${ot(i.name)}" style="--i:${e};${n}" data-do="item:${i.id}">${s}</button>`}function j_(i,e){let t=e?[[16,19,-7],[16,50,6],[16,81,-6],[84,27,7],[84,73,-6]]:[[18,26,-17],[48,29,9],[80,28,-9],[21,73,12],[50,70,-14],[80,70,15]];return Dh(i.filter(n=>n!==e).map((n,s)=>{let[r,a,l]=t[s];return e&&i.length<=5&&(r=s<2?16:84,a=s%2?74:26),i.length===5&&!e&&s>2&&(r+=12),Pa(n,s,"cloth",`left:${r}%;top:${a}%;rotate:${l}deg`)}).join(""))+(e?Pa(e,0,"lifted","",Et(e,!0)):"")}function Q_(i,e){return Dh(["\u661F\u3000\u6CB3","\u6708\u3000\u5149","\u6668\u3000\u9732"].map((n,s)=>`<section class="tray"><div class="engraved">\u2726\u3000${n}\u3000\u2726</div>
 ${i.slice(s*2,s*2+2).map((r,a)=>Pa(r,a,"jewel "+(r.id===e.selected?"chosen":""),"",`<div class="velvet">${Et(r)}<i>\u2726</i></div>
 <em class="btn">${xt(e.commerce.price(r),"cash",39)}</em>`)).join("")}</section>`).join("")+'<div class="glass"></div>')}var ev=`<svg class="silk" viewBox="0 0 200 150"><defs><linearGradient id="silk" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#ffead3"/><stop offset=".25" stop-color="#ffa5ad"/><stop offset=".55" stop-color="#d25372"/><stop offset=".78" stop-color="#ffb7b3"/><stop offset="1" stop-color="#ba435a"/></linearGradient></defs>
 <g fill="url(#silk)" stroke="#bc506c" stroke-width="1.2">
 ${[1,-1].map(i=>`<g transform="translate(${i===1?0:200} 0) scale(${i} 1)">
 <path d="M99 62Q82 114 32 122L50 102 24 95Q71 91 88 56Z"/>
 <path d="M103 63Q36 -9 20 40T35 92Q71 94 103 63Z"/>
 <path d="M97 67Q19 52 23 77Q30 109 97 67Z" fill="#b53c60"/>
 <path d="M94 60Q56 26 33 29M94 63L52 48" fill="none" stroke="#ffd3c7" stroke-width="2"/></g>`).join("")}
 <rect x="86" y="48" width="29" height="37" rx="11"/></g></svg>`;function tv(i,e){return Dh(`<div class="boxes">${i.map((t,n)=>Pa(t,n,"shoebox "+(t===e?"unboxed":""),"",`<div class="tissue">${Et(t,t===e)}</div>
 <div class="lid"><div class="strap"></div>${ev}${Z_}</div><span class="shoeLabel">${Oe(t.category==="shoes"?"heel":"bag",31)} N\xB0 0${n+1}<i></i></span>`)).join("")}</div>`)}function nv(i,e,t){let n=i.indexOf(e);return`<div class="rack">
  <div class="wordmark">\u2726\u3000${t?"EXCLUSIVE \xB7 \u9AD8\u5B9A\u661F\u94BB\u6A71\u7A97":"SUGAR RACK"}\u3000\u2726</div>
  <div class="pole"></div>
  ${i.map((s,r)=>{let a=i.length,l=(r-n+a+Math.floor(a/2))%a-Math.floor(a/2);return Pa(s,r,"hanger "+(e===s?"focus":""),`--d:${l};--a:${Math.abs(l)};z-index:${6-Math.abs(l)}`,`<svg viewBox="0 0 400 200"><g fill="none" stroke="#b46435" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"><path d="M165 48a36 36 0 1 1 50 31Q200 88 200 111L24 182H376L200 111"/><path d="M165 48a36 36 0 1 1 50 31Q200 88 200 111L24 182H376L200 111" stroke="#ffdf9d" stroke-width="9"/></g></svg>${Et(s,s===e)}`)}).join("")}
  ${fe("slide:-1",Oe("arrow",52),"back","\u4E0A\u4E00\u4EF6")}${fe("slide:1",Oe("arrow",52),"","\u4E0B\u4E00\u4EF6")}
 </div>`}function nm(i){let{station:e,store:t,catalog:{items:n}}=i;if(!e)return"";let s=e==="paid_corner",r=e.endsWith("bin")?"bin":e==="shoes_box"?"shoes":e==="jewelry_case"?"jewelry":"rail",a=t.stock.shelves[e].map(c=>n.get(c)),l=a.find(c=>c.id===i.selected),o=r==="bin"?j_(a,l):r==="jewelry"?Q_(a,i):r==="shoes"?tv(a,l):nv(a,l,s);return`<article class="stage ${r} ${l?"focused":""} ${s?"paid":""}"><div class="desk"></div>${o}
 ${a.length?"":'<div class="empty">\u672C\u67DC\u5DF2\u552E\u7F44\u3000'+fe("restock","\u7ACB\u5373\u4E0A\u65B0","green")+"</div>"}
 ${l?J_(i,l):""}</article>`}async function iv(){var de;performance.mark("boot");let i=new URLSearchParams(location.search).get("shot"),e=await yd(globalThis.fetch,(de=globalThis.SR_PACK)==null?void 0:de.catalog);Kh(e),performance.mark("catalog");let t=e.items,n=()=>Date.now()/1e3,s=null;if(!i)try{s=localStorage}catch{}let r=i==="live"?4988*64879:178,a=()=>(r=r*16807%2147483647)/2147483647,l=vc(s);if(i==="live"){let I=l.read();I.starter=!0,I.owned=new Set(["sp38_08_01","sp38_08_02","sp38_09_03","sp38_07_04","sp38_06_04","sp49_02_06","sp49_09_05","rr56_10"]),l.read=()=>I}let o=Ed(e,l,n(),i?a:Math.random),{store:c,commerce:u,player:h}=o,d=c.stock,f={missing:0,debug:!1},p,x=!0,m="",g="",_,S=st("#view"),T=st("#overlay"),A=st("#hud"),b=st("#debug"),y=Md(h.settings),w=0,N={state:o,ui:f,modal:ne,draw:X,open:J,pay:pe,audio:y,debugBar:q,finish:B,practice:W},R=N.editor=od(N),k=vd(N);function W(I){o.ballot&&(o.sit(),o.ballot=null),o.begin(e.themes.find(H=>H.id===(I==null?void 0:I.theme))||o.lastTheme||e.themes[12]||e.themes[0],n(),!0,I==null?void 0:I.board)}function B(){if(o.run.practice&&o.run.board.layers.length){if(h.album.length>=(h.vip?20:10))return ne("albumFull");if(!h.passes.dye)for(let I of o.run.board.layers)I.hue=0;oe.saveLook()}o.submit(n())}let Z=()=>d.shelves[o.station];function $(I){let H=ai(Math.max(0,Math.ceil(d.next-I))),le=Math.max(0,Math.ceil(o.end-I)),be=H+le;if(be!==m){for(let Le of document.querySelectorAll("[data-stock]"))Le.textContent=H;for(let Le of document.querySelectorAll("[data-round]"))Le.textContent=ai(le);for(let Le of document.querySelectorAll("[data-count]"))Le.textContent="\u56DE\u5408\u5C06\u5728 "+le+" \u79D2\u540E\u5F00\u59CB";m=be}let C=st(".countdown div");return C&&(C.style.width=Math.max(0,(o.end-I)/Za*100)+"%"),H}function ee(){T.innerHTML=k.dialog(o.modal)??fd(o,f),m="",$(n())}function X(){var be;let I=o.station;if(!I&&o.run){g="",st("#stations").hidden=!0,A.innerHTML="";let C='<div class="confetti">'+Array.from({length:30},(Le,De)=>'<i style="left:'+De*83%59+"%;top:"+De*61%97+"%;font-size:"+(20+De%5*6)+"px;animation-delay:-"+De*.37+'s">\u2726</i>').join("")+"</div>";S.innerHTML=o.phase==="edit"?R.render():o.phase==="review"?ud(o):C+(o.phase==="result"?hd(o):'<div class="championSpark">\u{1F3C6}\u3000\u606D\u559C '+ot(h.champion.name)+" \u83B7\u5F97\u51A0\u519B\uFF01</div>"),ee();return}let H=S.firstElementChild,le=nm(o);if(I&&I===g&&H){let C=document.createElement("template");C.innerHTML=le;let Le=C.content.firstElementChild,De=H.querySelectorAll(".piece"),mt=H.querySelector(".boxes,.rack")&&De.length===Le.querySelectorAll(".piece").length&&[...De].every((ve,nt)=>Le.querySelectorAll(".piece")[nt].dataset.do===ve.dataset.do);H.className=Le.className,mt?(Le.querySelectorAll(".piece").forEach((ve,nt)=>{let ze=ve.querySelector("img").getAttribute("src"),Ye=De[nt].querySelector("img");Ye.getAttribute("src")!==ze&&(Ye.src=ze),De[nt].className=ve.className,De[nt].style.cssText=ve.style.cssText}),(be=H.querySelector(".tag"))==null||be.remove(),Le.querySelector(".tag")&&H.append(Le.querySelector(".tag"))):H.replaceChildren(...Le.childNodes)}else S.innerHTML=le;g=I,st("#stations").hidden=!!I,A.innerHTML=_c(o)+(o.phase==="edit"?R.mini():""),ee()}function ne(I){o.modal=I,ee()}function z(){o.selected=["vip_lounge","dresses_rack","paid_corner"].includes(o.station)?Z()[0]??null:null}function J(I,H){var le;if(I==="vip_lounge"&&!h.vip){f.vipTarget=H?{k:I,id:H}:null,ne("vip");return}p==null||p.reset(),I&&y.fx(I==="shoes_box"?"lid":"cloth"),o.station=I,o.modal=null,z(),H&&((le=Z())!=null&&le.includes(H))&&(o.selected=H),X()}function pe(I,H){let le=I();return le.error==="diamond"?(f.back=o.modal,f.pending={action:I,after:H,missing:le.missing},ne("diamond"),!1):P(le,H)}function P(I,H){return I.error?(I.error==="cash"?(f.missing=I.missing,ne("cash")):I.error==="vip"?ne("vip"):yt("\u8BE5\u5355\u54C1\u6216\u6743\u76CA\u5DF2\u9886\u53D6"),!1):(H==null||H(I),!0)}function ue(I=!1){let H=t.get(o.selected);if(!H)return;let le=o.station;pe(()=>u.trade(le,H,I),be=>{if(I)yt(be.held?"\u5DF2\u9501\u5355\uFF0C\u4FDD\u7559\u5230\u4E0B\u6B21\u4E0A\u65B0":"\u5DF2\u53D6\u6D88\u7559\u8D27");else{y.fx("buy"),o.session.buys++,o.phase==="edit"&&(o.run.purchased=H.id),z();let C="\u2212"+xt(be.amount,be.unit,37)+"\u3000"+ot(H.name)+" \u5DF2\u5165\u6A71";if(x?_=C:yt(C),o.phase==="edit")return R.handlers.returnBoard()}X()})}function V(){let I=o.ballot;if(!I||o.modal!=="vote")return;let H=I.votes.indexOf(Math.max(...I.votes));document.querySelectorAll(".theme").forEach((le,be)=>{le.querySelector("em").innerText=I.votes[be],le.querySelector(".leader").hidden=be!==H,le.classList.toggle("voted",be===I.choice)})}o.onBoard=I=>{window.dispatchEvent(new CustomEvent("sugar:board",{detail:{theme:I,wardrobe:[...h.owned]}}))},o.onChange=I=>{if(I==="phase"){f.pending=f.vipTarget=null,o.phase==="edit"&&R.reset(),w=0,o.phase==="podium"&&y.fx("cheer"),x||(p==null||p.reset(),st("#feedback").innerHTML="",st("#feedback").className="",X(),q());return}if(!x){if(I==="vote")return V();if(I==="pool"){z(),X(),yt("\u5DF2\u5207\u6362\u81F3"+(d.poolMode==="all"?"\u5168\u91CF\u5907\u7528\u6C60":"\u9996\u53D1\u7CBE\u9009\u6C60")+"\uFF0C7 \u4E2A\u8D27\u67DC\u5DF2\u4E0A\u65B0");return}if(I==="stock"){if(z(),o.modal==="preview"&&(o.modal=null),yt("\u5168\u5E97\u65B0\u8D27\u5DF2\u5230"),o.phase==="edit"&&!o.station){R.refresh();return}(!o.run||o.station)&&X();return}if(I==="champion"){p==null||p.world.displayChampion(h.champion);return}I==="start"&&(p==null||p.reset(),o.modal==="vote"&&(f.pending=null)),A.innerHTML=_c(o),ee()}};function ae(){o.phase==="vote"&&o.ballot.participating?o.sit():(h.joined=!h.joined,o.save(),yt(h.joined?"\u2713 \u5DF2\u62A5\u540D\u4E0B\u8F6E":"\u5DF2\u5750\u51FA\u573A\uFF0C\u53EF\u7EE7\u7EED\u901B\u5E97")),o.modal=null,X()}function D(I){o.modal=null,z(),X(),yt(I?"\u672C\u67DC\u65B0\u8D27\u5DF2\u5230":"\u5168\u5E97\u65B0\u8D27\u5DF2\u5230")}function q(){i||(b.innerHTML=h.settings.debug?'<button data-do="skip">\u8DF3\u8FC7\u672C\u9636\u6BB5</button><button data-do="refresh">\u5237\u65B0\u8D27\u67B6</button>':"")}let oe={switchPool:()=>o.switchPool(n()),...R.handlers,...k.handlers,rate:I=>{o.rate(+I),st(".rating").innerHTML=mc(+I),y.fx("rate",+I)},emoji:I=>{$a(+I),y.fx("dye")},nextPage:()=>o.nextPage(n()),continue:()=>o.leave(n()),skip:()=>{var I;!((I=o.run)!=null&&I.practice)&&o.phase!=="result"&&(o.end=n(),o.tick(n()))},vip:()=>{f.vipTarget=null,ne("vip")},exit:()=>o.phase==="edit"?oe.returnBoard():J(null),close:()=>{if(o.modal==="diamond")return f.pending=null,ne(f.back);o.modal==="vip"&&(f.vipTarget=null),ne(o.modal==="pick"&&o.ballot?"vote":null)},join:ae,toggle:ae,prev:()=>J(vt[(vt.indexOf(o.station)+vt.length-1)%vt.length]),next:()=>J(vt[(vt.indexOf(o.station)+1)%vt.length]),item:I=>{var H;(H=Z())!=null&&H.includes(I)&&(o.selected=I,y.fx(o.station==="shoes_box"?"lid":"cloth"),o.station==="jewelry_case"&&o.phase!=="edit"?ue():X())},slide:I=>{let H=Z();H.length&&(o.selected=H[(H.indexOf(o.selected)+Number(I)+H.length)%H.length],X())},put:()=>{o.selected=null,X()},buy:()=>ue(),hold:()=>ue(!0),cash:()=>{f.missing=0,ne("cash")},exchange:I=>pe(()=>u.exchange(I),()=>{o.modal=null,X(),yt("\u5151\u6362\u6210\u529F\u3000\u73B0\u91D1\u5DF2\u5230\u8D26")}),activate:()=>pe(()=>u.activate(),()=>{if(y.fx("buy"),f.vipTarget){let{k:I,id:H}=f.vipTarget;return f.vipTarget=null,J(I,H)}o.modal=null,X(),yt("VIP \u5DF2\u5F00\u901A\uFF0C\u5168\u5E97\u4EAB\u53D7\u4E5D\u6298")}),global:()=>pe(()=>u.refresh(n()),()=>D()),single:()=>pe(()=>u.refresh(n(),o.station),()=>D(!0)),open:I=>J(I),held:I=>{let H=h.holds.get(I);H&&J(H.station,I)},inspect:I=>{f.id=I,ne("inspect")},round:()=>{var I;return(I=o.ballot)!=null&&I.participating?ne("vote"):W()},board:()=>W(),vote:I=>o.choose(+I),sit:()=>o.sit(),boost:()=>{var I;(I=o.ballot)!=null&&I.double||pe(()=>o.boost(),()=>{X(),yt("\u672C\u8F6E\u6295\u7968\u6743\u91CD\u5DF2\u7FFB\u500D")})},pick:()=>{var I;(I=o.ballot)!=null&&I.forced||(f.pick=null,ne("pick"))},select:I=>{f.pick=+I;let H=st(".choices").scrollTop;ee(),st(".choices").scrollTop=H},cancelPick:()=>ne("vote"),confirmPick:()=>{f.pick!=null&&pe(()=>o.pick(e.themes[f.pick]),()=>{o.modal="vote",X(),yt("\u5DF2\u94A6\u70B9\u3000"+ot(o.ballot.forced.name))})},refresh:()=>{c.refresh(n()),o.save(),D()}};document.addEventListener("click",I=>{var C;let H=(C=I.target.closest("[data-do]"))==null?void 0:C.dataset.do;if(!H)return;let[le,be]=H.split(":");["rate","emoji","item","buy"].includes(le)||y.fx("tap"),oe[le]?oe[le](be):ne(le)}),addEventListener("keydown",I=>{I.key==="Escape"&&(o.modal?oe.close():o.station?oe.exit():o.phase==="edit"&&o.run.practice&&oe.done())});function Se(){let I=t.size>=82;function H(le,be){d.shelves[le]=be.map(Ri).filter(C=>t.has(C))}if(H("tops_bin",I?[6,30,32,2,36,31]:[6,2,26,3,1]),i==="lobby"&&I&&H("tops_bin",[32,2,56,6,33]),H("paid_corner",[19,20,23,21,22]),H("shoes_box",I?[10,27,11,8,59,9]:[9,7,11,10,8]),H("jewelry_case",I?[14,76,70,18,17,15]:[14,15,16,18,17,13]),I&&["lookboard","lookboard_instore","voting","podium_result"].includes(i)){let le=e.themes[12],be=i==="lookboard"?[[30,219,212,334],[4,219,524,318],[22,218,824,249,-6],[16,522,186,215,-13],[14,801,190,210,11],[13,505,422,194,-12],[75,506,815,196,-10],[10,805,788,235,9]]:[[16,166,213,216,-13],[3,481,254,326],[14,801,194,198,13],[4,471,551,377],[13,166,497,201,-12],[9,479,835,279,7],[75,165,804,177,-11],[10,821,757,228,11]];h.owned=new Set(be.map(Le=>Ri(Le[0]))),h.starter=!0,h.fresh=Object.fromEntries([...h.owned].map(Le=>[Le,!0]));let C={bg:0,layers:be.map(([Le,...De])=>Ga(Ri(Le),De))};if(o.begin(le,n()-15,!1,C),i==="lookboard"&&(o.run.board.layers[7].hue=325,R.reset(7,!0)),i==="lookboard_instore"&&J("shoes_box",Ri(59)),i==="voting"||i==="podium_result"){o.run.board.bg=1,o.submit(n());let Le=i==="voting"?4:6;for(let De=0;De<Le;De++)i==="podium_result"&&De&&o.rate([0,4,3,2,4,3][De]),o.nextPage(n());i==="podium_result"?o.advance(n()+3):o.rate(5)}}if(i==="shop_vip"&&(o.modal="vip"),i==="rewards_lookbook"&&(f.reward=0,o.modal="gift"),(i==="bin"||i==="vote_theme")&&(J("tops_bin",Ri(I?31:1)),i==="vote_theme")){let le=["\u521A\u521A\u5206\u624B","\u590D\u4EC7\u5973\u914D","\u5343\u79A7\u8FA3\u59B9Y2K"].map(be=>e.themes.find(C=>C.name===be));o.start(n(),le.every(Boolean)?le:e.themes.slice(0,3)),o.ballot.votes=[1,0,2],o.ballot.ai=o.ballot.ai.slice(3)}if(i==="jewelry"&&(J("jewelry_case",We("jewelry_case",5)),ue()),i==="shoebox"&&J("shoes_box",Ri(I?59:7)),i==="paid_topup"){h.cash=35;let le=u.trade("tops_bin",t.get(We("tops_bin",0)));J("paid_corner"),P(le)}}function We(I,H){return d.shelves[I][H]}if(i&&i!=="live"&&Se(),i&&(d.next=n()+551),o.run||(o.end=n()+(o.ballot?10:Ps)),X(),q(),i==="voting")for(let I=0;I<5;I++)$a(I,!0);let Re=st("#loading"),qe=!o.station&&!["edit","review"].includes(o.phase);x=!1,qe&&(Re.innerHTML="<b>SUGAR RACK</b><span>\u672C\u671F\u4E0A\u65B0</span><section>"+vt.map((I,H)=>fe("open:"+I,(d.shelves[I].length?Et(t.get(d.shelves[I][0])):"")+bn[H])).join("")+"</section><i></i>",Re.className="arrivals",await new Promise(I=>requestAnimationFrame(()=>requestAnimationFrame(I))),performance.mark("interactive"),p=await Nh(st("main"),o,J),p.frame(0,0,ai(Math.ceil(d.next-n()))),st("#stations").hidden=!!o.station||!!o.run),Re.remove(),_&&yt(_),!i&&!o.player.claimed&&!o.modal&&!o.station&&!o.run&&yt("\u8F7B\u70B9\u5730\u9762\u79FB\u52A8\u3000\xB7\u3000\u6ED1\u52A8\u8F6C\u5411\u3000\xB7\u3000\u70B9\u51FB\u8D27\u67DC\u7FFB\u627E"),i&&(d.next=n()+551,o.run||(o.end=n()+(o.ballot?10:Ps)));let Ge=performance.now(),O=!1,he=0,_e="",Q=0;function U(I){let H=Math.min(.065,Math.max(0,(I-Ge)/1e3)),le=n();if(document.hidden||(o.session.seconds+=Math.min(1,(I-Ge)/1e3)),Ge=I,o.tick(le),o.modal==="gift"&&f.reward===1)for(let C of document.querySelectorAll("[data-online]")){let Le=+C.dataset.online,De=ai(Math.floor(o.session.seconds))+" / "+ai(Le);C.textContent!==De&&(C.textContent=De),o.session.seconds>=Le&&C.parentElement.parentElement.querySelector("button").textContent==="\u8FDB\u884C\u4E2D"&&ee()}o.phase==="review"&&I>w&&!i&&(w=I+900,$a(Math.floor(Math.random()*5)));let be=$(le);if(!o.station&&!["edit","review"].includes(o.phase))if(p){let C=[o.phase,h.settings.firstPerson,h.vip,d.poolMode].join("/");(!o.modal||_e!==C||I-Q>500)&&(he+=H,p.frame(H,he,be),_e=C,Q=I)}else O||(O=!0,st("#stations").hidden=!0,Nh(st("main"),o,J).then(C=>{p=C,st("#stations").hidden=!!o.station||!!o.run,p.frame(0,0,be)}));requestAnimationFrame(U)}window.sugarRack={state:o,get lobby(){return p},open:J,audio:y,enterBoard:oe.board,setChampion:o.champion},performance.mark("lobby-ready"),window.ready=!0,requestAnimationFrame(U)}iv().catch(i=>{if(console.error(i),!st("#loading"))return yt("\u7ACB\u4F53\u5C55\u5385\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00");st("#loading").className="",st("#loading").innerText="\u52A0\u8F7D\u672A\u5B8C\u6210\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u8D44\u6E90\u540E\u91CD\u65B0\u6253\u5F00\u3002"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
