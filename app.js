(()=>{var In={classic:{name:"\u7ECF\u5178",online:8,seconds:240,limit:15,rate:1,icon:"crown",desc:"4 \u5206\u949F\u4E3B\u9898\u642D\u914D\uFF0C\u5B8C\u6210\u540E\u4E92\u8BC4 1 \u81F3 5 \u661F\uFF0C\u8D62\u53D6\u65F6\u5C1A\u73B0\u91D1\u3002"},pro:{name:"\u4E13\u4E1A\u7248",online:7152,seconds:360,limit:20,rate:1.5,icon:"cup",desc:"6 \u5206\u949F\u642D\u914D\u56DE\u5408\uFF0C1.5\xD7 \u73B0\u91D1\u5956\u52B1\uFF0C\u6BCF\u5957\u9020\u578B\u6700\u591A 20 \u4EF6\u3002"},free:{name:"\u81EA\u7531\u6E38\u73A9",online:1376,seconds:1/0,limit:15,rate:1,icon:"hanger",desc:"\u65E0\u56DE\u5408\u3001\u65E0\u5012\u8BA1\u65F6\uFF0C\u968F\u5FC3\u901B\u5E97\u6DD8\u8D27\uFF0C\u5728\u753B\u518C\u4E2D\u521B\u4F5C\u9020\u578B\u3002"}},Si=i=>1+Math.floor(i.xp/250),Nc=i=>i.passes.large?30:In[i.mode].limit,oa=i=>5+(i.vip?5:0)+(i.slots||0),aa=100;var Xe=(i,e="none",t="2.5")=>'<path d="'+i+'" fill="'+e+'" stroke-width="'+t+'"/>',It=(i,e,t,n="none",s=2.5)=>'<circle cx="'+i+'" cy="'+e+'" r="'+t+'" fill="'+n+'" stroke-width="'+s+'"/>',bt=(i,e,t,n,s,r)=>'<rect x="'+i+'" y="'+e+'" width="'+t+'" height="'+n+'" rx="'+s+'" fill="'+r+'"/>',h0=i=>'<g transform="translate(48 0) scale(-1 1)">'+i+"</g>",$t="#ffcb67",At="#fff8e8",sn="#ffadb9",Wn="#df768a",Ad="#99bdd8",hs="#542d25",d0=Xe("M24 12l3 8 9 1-7 6 2 9-7-5-8 5 2-9-7-6 9-1Z",At,1.8),Ed=Xe("M20 5 5 19l15 11v-7c14-1 18 10 4 12-8 0-7 8 0 8 23 0 27-30-4-29Z",At),f0=Xe("M14 22V14a10 10 0 0 1 20 0v8h-6v-8a4 4 0 0 0-8 0v8Z",$t),Rd=bt(19,6,21,20,4,Wn)+bt(12,13,21,20,4,sn)+bt(5,20,21,20,4,At)+Xe("m33 31 1 5m4-6 4 4m-5 5 5 2","none",2.2),Cd=i=>(i?bt(6,3,36,15,5,$t)+bt(10,6,28,10,3,"#833838")+It(15,18,6,At)+It(32,18,6,At):Xe("M4 22v-6q0-10 10-10h20q10 0 10 10v6Z","#ed9171"))+bt(4,21,40,21,4,"#c9644a")+bt(9,i?20:7,6,34,2,$t)+bt(33,i?20:7,6,34,2,$t)+bt(3,20,42,6,2,$t)+bt(18,20,12,13,3,At)+It(24,26,2,hs),p0=Xe("M18 13c0-10 15-9 13 0-1 5-7 3-7 10","none",3)+Xe("M22 20 4 34q-4 6 4 6h32q8 0 4-6L26 20Z M13 34h22L24 26Z",At),m0=Xe("M13 23C12 1 35 1 35 23h-5c-1-16-11-16-12 0Z",$t)+Xe("M10 21q13 6 28 0l6 14q1 8-7 8H11q-8 0-7-8Z",Wn)+It(13,23,3,$t)+It(35,23,3,$t),g0=It(24,24,21,"#ebb356")+It(24,22,19,"#ffdf7a")+It(24,22,15,"#ffca4a",1.4)+d0,bb=It(24,24,11,"#bee886"),x0=Xe("M24 42C-13 17 10-5 24 12 38-5 61 17 24 42Z",At,3),_0=bt(7,18,34,24,4,sn)+bt(4,14,40,9,3,Wn)+Xe("M20 14h8v28h-8z",$t)+Xe("M24 14C-1 13 14-7 24 14c10-21 25-1 0 0Z",$t),y0={cash:'<g transform="rotate(-11 24 24)"><rect x="4" y="13" width="40" height="26" rx="4" fill="#66b678"/><rect x="4" y="9" width="40" height="25" rx="4" fill="#a2e593"/><path d="M9 18q4 0 4-4h22q0 4 4 4v7q-4 0-4 4H13q0-4-4-4Z" fill="#72c87c" stroke-width="1.6"/><circle cx="24" cy="21.5" r="8" fill="#fff1aa"/><path d="M26 18h-3a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-4m3-10v12" stroke-width="1.6"/></g>',crown:'<path d="M5 15l12 7 7-15 7 15 12-7-5 21H10Z" fill="#ffcc53"/><path d="m24 19 5 7-5 6-5-6z" fill="#ff859c"/><rect x="9" y="34" width="30" height="6" rx="3" fill="#ffe29a"/><g fill="#fff1b8"><circle cx="5" cy="13" r="3"/><circle cx="43" cy="13" r="3"/><circle cx="24" cy="6" r="3"/></g>',sparkle:'<path d="M5 24A17 17 0 0 1 34 12m8 12A17 17 0 0 1 13 36M34 5v8h-8m-13 30v-8h8" stroke-width="3.4"/><path d="M24 12q1 10 12 12-11 2-12 12-2-10-12-12 10-2 12-12Z" fill="#ffdf71"/>',jump:'<path d="M4 19h21V9l19 15-19 15V29H4Z" fill="#fff2c1"/>',album:'<rect x="7" y="5" width="34" height="39" rx="5" fill="#ffe9b6"/><rect x="7" y="4" width="34" height="36" rx="5" fill="#ffabc0"/><path d="M13 5v34"/><path d="m28 10 3 8 8 1-6 6 1 8-7-4-7 4 2-8-6-6 8-1Z" fill="#fff4c9" stroke-width="2"/><path d="M4 14h6M4 29h6" stroke-width="4"/>',discover:'<path d="m29 31 12 12" stroke-width="9"/><path d="m29 31 12 12" stroke="#ff9ba4" stroke-width="4.5"/><circle cx="20" cy="20" r="16" fill="#ffd477"/><circle cx="20" cy="20" r="12" fill="#b8e6fa" stroke-width="2"/><path d="M20 11q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9Z" fill="white" stroke-width="1.6"/>',more:["#ffabb2","#ffd678","#b6df9f","#c7baf3"].map((i,e)=>'<rect x="'+(5+21*(e%2))+'" y="'+(5+21*(e>>1))+'" width="17" height="17" rx="6" fill="'+i+'"/>').join(""),cart:'<path d="M10 11h35l-5 19H15Z" fill="#ffaabe"/><path d="M3 5h6l7 30h24M21 17l1 7m7-7v7m8-7-1 7"/><circle cx="19" cy="40" r="4" fill="#ffe486"/><circle cx="36" cy="40" r="4" fill="#ffe486"/>',cup:'<path d="M13 10H3q0 16 14 16m18-16h10q0 16-14 16M21 26h6v13h-6z" fill="#ffda77"/><path d="M10 5h28q-1 26-14 26T10 5Z" fill="#ffce5e"/><path d="m24 9 2 5 6 1-4 4 1 6-5-3-5 3 1-6-4-4 6-1Z" fill="#fff4cc" stroke-width="1.6"/><rect x="12" y="37" width="24" height="7" rx="3" fill="#efa286"/>',fast:Xe("M5 8l18 14V8l19 16-19 16V26L5 40Z",At,3),arrow:Xe("M5 19h19V8Q24 3 29 7L45 22Q47 24 45 26L29 41Q24 45 24 40V29H5Q2 29 2 24T5 19Z",At,3),close:Xe("M9 16Q2 9 11 5Q15 3 19 8L24 14 31 7Q37 1 43 9Q46 13 40 19L34 24 41 31Q47 37 39 43Q34 46 29 40L24 34 17 41Q11 47 5 39Q2 34 8 29L14 24Z",At,3),undo:Ed,redo:h0(Ed),plane:Xe("M3 18 45 4 30 42l-9-12-8 6-1-11Z",sn)+Xe("M3 18 45 4 12 25Z",At)+Xe("M12 25 45 4 21 30l-8 6Z","#dea0a3"),info:It(24,24,20,At,3.2)+It(24,14,2.9,hs,1)+bt(21.5,21,5,14,1.7,hs),clock:Xe("m13 38-3 6m25-6 3 6M24 9V4m-4 0h8","none",3)+It(11,11,7,sn)+It(37,11,7,sn)+It(24,25,17,sn)+It(24,25,13.4,At,1.5)+Xe("M24 16v9l-4 5m11-12 1-1m-16 1-1-1m9 18v1m9-11h1m-20 0h1"),token:Xe("M24 3 43 14v20L24 45 5 34V14Z","#abdc72",3)+Xe("M24 13 34 19v11l-10 6-10-6V19Z","#527033"),back:Rd,front:'<g transform="translate(0 48) scale(1 -1)">'+Rd+"</g>",flip:Xe("M17 11 3 24l14 13v-8h4V19h-4Z M31 11l14 13-14 13v-8h-4V19h4Z",At)+Xe("M24 3v8m0 3v5m0 10v5m0 3v8","none",2),lock:f0+bt(8,20,32,23,5,$t)+It(24,29,3,hs)+Xe("M24 30v6","none",4),unlock:Xe("M14 22V14a10 10 0 0 1 20 0l-5 1a5 5 0 0 0-10-1v8Z",$t)+bt(8,20,32,23,5,$t)+It(24,30,3,hs),trash:Xe("m11 13 2 28q11 4 22 0l2-28Z",sn)+Xe("M18 20v15m6-15v15m6-15v15")+bt(18,4,12,7,2,Wn)+bt(7,10,34,6,2,Wn),scale:'<g stroke-dasharray="2 4">'+bt(9,9,30,30,1,"none")+"</g>"+[9,39].map(i=>[9,39].map(e=>It(i,e,4,"#f8e9c3",2)).join("")).join("")+Xe("M16 32 32 16m-9 0h9v9m-16-2v9h9"),hanger:p0,bag:m0,heart:x0,chest:Cd(!1),chestOpen:Cd(!0),server:[5,19,33].map((i,e)=>bt(4,i,40,11,4,[sn,At,$t][e])+It(12,i+5,1.6,hs)+Xe("M24 "+(i+5)+"h12")).join(""),eye:Xe("M2 24Q24 -5 46 24Q24 53 2 24Z",At)+It(24,24,10,$t)+It(24,24,4,hs),coin:g0,gift:_0,tee:Xe("m9 4 5 1q0 23 20 0l5-1 1 14-5 12v12H13V30L8 18Z",sn)+Xe("M24 33C8 24 20 19 24 24c4-5 16 0 0 9Z",Wn,1.5),skirt:Xe("M14 10h20l11 27q-21 9-42 0Z",Wn)+Xe("m18 14-7 25m12-25-3 28m8-28 2 28m2-28 6 25","none",1.5)+bt(13,7,22,7,2,sn),pants:Xe("M13 4h22l4 39H26l-2-25-2 25H9Z",Ad)+Xe("M13 10h22m-20 2-4 26m21-26 4 26m-12-27v5","none",1.6),dress:Xe("M11 4q13 5 26 0l-4 15q-2 4 2 8l6 14q-17 5-34 0l6-14q4-4 2-8Z",At)+Xe("m15 15 18-6m-18 9 15-3m-16 9 18-2m-21 9q10 3 21 0m-21 5 23 1","none",1.6),coat:Xe("M4 17 16 5h16l12 12 1 21-8 1-4-16 2 19H13l2-19-4 16-8-1Z","#f7ddcb")+Xe("M17 5 24 19l7-14m-16 7 9 9 9-9m-9 9v21m3-12h5m-16 0h5","none",1.9),heel:Xe("M2 36c0-5 6-7 12-8l22-21q12 3 6 16l-2 17h-4l-1-15q-7 0-12 14H4Z",Wn)+Xe("M13 28 36 7 22 28Z",At,1.7),ring:It(15,23,13,$t)+It(15,23,8,At,1.8)+It(31,28,13,$t)+It(31,28,8,At,1.8)+Xe("m11 7 5-5 5 5-5 5Zm17 4 6-5 5 5-5 6Z",At,1.8),glasses:Xe("M3 17q9-4 18 0h6q9-4 18 0l-6 14q-7 9-12-2l-2-6h-2l-3 6q-6 11-12 2Z","#7c525d")+Xe("M8 19h7m16 0h7","none",2).replace('fill="none"','style="stroke:white" fill="none"'),lip:'<g transform="rotate(15 24 24)">'+Xe("M17 20V9q0-6 14-7v18Z",Wn)+bt(15,17,18,15,2,$t)+bt(14,29,20,14,2,Wn)+Xe("M17 14h14m-16 9h18")+"</g>",board:bt(6,6,36,38,5,"#efa18f")+bt(10,9,28,31,3,At)+bt(16,3,16,9,3,sn)+Xe("M15 19h18m-18 5h10m-10 6h6")+Xe("M32 41c-17-10-6-19 0-12 6-7 17 2 0 12Z",Wn),shop:bt(6,15,36,28,3,At)+bt(12,27,9,16,2,Ad)+bt(27,27,10,9,2,sn)+Xe("M3 16 9 5h30l6 11v3q-5 8-10 0-6 8-11 0-6 8-11 0-5 8-10 0Z",sn)+Xe("M16 5 13 19q6 8 11 0V5Zm15 0 4 14q5 8 10 0L38 5",At,1.8),wardrobe:bt(6,7,36,35,4,sn)+bt(10,11,28,27,3,At)+Xe("M24 11v27m-5-14v4m10-4v4M11 42v3m26-3v3M14 7q10-9 20 0",$t,3),sound:Xe("M5 16h8L26 6v36L13 32H5Z",sn)+Xe("M32 17q6 7 0 14M37 11q12 13 0 26","none",3.5),mute:Xe("M5 16h8L26 6v36L13 32H5Z",sn)+Xe("m32 18 11 12m0-12L32 30","none",3),gear:Xe("M20 3h8l2 5 5 2 5-1 4 7-4 4v7l4 4-4 7-6-1-4 3-2 5h-8l-2-5-5-3-5 1-4-7 4-4v-7l-4-4 4-7 5 1 5-2Z",At)+It(24,24,7,sn),plus:Xe("M24 8v32M8 24h32","none",6),cross:Xe("M10 10l28 28m-28 0 28-28","none",6)};function Ie(i,e=38){return i==="bean"?`<span role="img" aria-label="\u91D1\u8C46" class="goldBean" style="--diameter:${e}px;width:${e}px;height:${e}px;background:
    radial-gradient(ellipse 21% 14% at 65% 23%,#fff 4%,#fffef0cb 33%,transparent 92%),
    radial-gradient(ellipse 18% 35% at 15% 40%,#fff4cfb8,transparent 70%),
    radial-gradient(ellipse 36% 15% at 45% 87%,#ffdc83b5,transparent),
    radial-gradient(circle at 61% 36%,#fff9da 2%,#ffe1a1 26%,#e7b267 48%,#b36a2c 64%,#f8c86f 73%,#884214 83%)"></span>`:i==="wheel"?'<span class="wheel" style="width:'+e+"px;height:"+e+'px"></span>':'<svg aria-hidden="true" width="'+e+'" height="'+e+'" viewBox="0 0 48 48" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5">'+y0[i]+"</svg>"}var ot=i=>document.querySelector(i),Vt=i=>i.toLocaleString("en-US"),Ws=i=>Math.floor(i/60)+":"+String(i%60).padStart(2,"0"),lt=i=>String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),le=(i,e,t="",n="")=>`<button class="btn ${t}" data-do="${i}" ${n?'title="'+lt(n)+'"':""}>${e}</button>`,la=i=>le(i,Ie("close",49),"cross","\u5173\u95ED"),mt=(i,e="cash",t=44)=>Ie(e==="cash"?"cash":"bean",t)+"<b>"+Vt(i)+"</b>",ca=(i,e=!1)=>"./"+(e?i.file:i.thumb),Mt=(i,e=!1)=>`<img loading="lazy" decoding="async" src="${lt(ca(i,e))}" alt="${lt(i.name)}" draggable="false">`,ii=["\u4E0A\u8863\u6302\u67B6","\u5916\u5957\u6302\u67B6","\u8FDE\u8863\u88D9\u67B6","\u4E0B\u88C5\u6302\u67B6","\u4E0A\u88C5\u6DD8\u8D27\u7BB1","\u4E0B\u88C5\u6DD8\u8D27\u7BB1","\u7F8E\u5986\u955C\u53F0\u67DC","\u978B\u5C65\u4E13\u67DC","\u5305\u9970\u914D\u9970\u67DC","\u9AD8\u5B9A\u9650\u5B9A\u6A71\u7A97","\u6F6E\u6D41\u7CBE\u9009\u67DC","VIP \u5C0A\u4EAB\u533A"],ua=["tee","hanger","dress","skirt","tee","skirt","sparkle","heel","ring","bean","hanger","crown"],Id=i=>lt(i.badge||i.subCategory||"\u6BCF\u5929");function ha(i,e){return'<div class="collage">'+e.map(t=>Mt(i.get(t))).join("")+"</div>"}function ut(i){let e=ot("#feedback");e.innerHTML=i,e.className="toast",clearTimeout(ut.timer),ut.timer=setTimeout(()=>{e.className="",e.innerHTML=""},3600)}function ds(i,e="cash"){return e==="bean"?le("bean",mt(i.bean,"bean",44)+" \u91D1\u8C46","balance beanBalance","\u6F14\u793A\u53EF\u8BD5\u8D2D"):le(e,mt(i[e],e,48)+'<em class="btn green">'+Ie("plus",29)+"</em>","balance","\u65F6\u5C1A\u73B0\u91D1")}var Xs=[[500,6,"\u7279\u60E0"],[1100,12,"+10%"],[2500,25,"+20%"],[4800,45,"+28%"],[8500,68,"+50%"]],qt={vip:60,pick:8,double:6,global:6,station:3,extend:6,slots:12};function Pd(i,e,t){let n=i,s=c=>Math.round(c.price*(n.vip?.9:1));function r(c,a,l="bean",u){return!u||!["bean","cash"].includes(l)||!Number.isSafeInteger(c)||c<0?{error:"invalid"}:n[l]<c?{error:l,missing:c-n[l]}:(n[l]-=c,a(),t(),{amount:c,unit:l,goodsId:u,currency:l==="bean"?"GOLD_BEAN":"CASH"})}function o(c,a,l=!1){var h;let u=a==null?void 0:a.id;return!((h=e.stock.shelves[c])!=null&&h.includes(u))||n.owned.has(u)?{error:"unavailable"}:(a.vipOnly||c==="vip_lounge"||l)&&!n.vip?{error:"vip"}:l?(n.holds.has(u)?n.holds.delete(u):n.holds.set(u,{station:c,until:e.stock.versions[c]+1}),t(),{held:n.holds.has(u)}):r(s(a),()=>{n.owned.add(u),n.fresh[u]=!0,e.remove(c,u)},a.priceType,"garment."+u)}return{price:s,trade:o,spend:r,exchange:c=>r(Xs[c][1],()=>n.cash+=Xs[c][0],"bean","cash."+c),activate:()=>n.vip?{error:"unavailable"}:r(qt.vip,()=>n.vip=!0,"bean","vip"),refresh:(c,a)=>r(a?qt.station:qt.global,()=>e.refresh(c,a),"bean","refresh."+(a||"all"))}}var wi={large:["30 \u683C\u5927\u7A7F\u642D\u677F",28,"\u753B\u677F\u5BB9\u91CF\u63D0\u5347\u81F3 30 \u4EF6","board"],double:["2x \u73B0\u91D1\u52A0\u6210",48,"\u6BCF\u8F6E\u7ED3\u7B97\u73B0\u91D1\u7FFB\u500D","cash"],lucky:["\u5E78\u8FD0\u6DD8\u8D27",22,"\u7A00\u6709\u4E0E\u53F2\u8BD7\u51FA\u73B0\u6982\u7387\u7FFB\u500D","sparkle"],dye:["\u67D3\u8272\u5957\u88C5",18,"\u6C38\u4E45\u4FDD\u7559\u8BD5\u67D3\u6548\u679C","wheel"],choose:["\u6C38\u4E45\u94A6\u70B9\u4E3B\u9898\u5238\u5305",32,"\u6BCF\u8F6E\u514D\u8D39\u94A6\u70B9\u4E00\u6B21","crown"]},$s=["\u5976\u6CB9\u4E9A\u9EBB","\u7C89\u767D\u857E\u4E1D\u683C\u7EB9","\u8584\u8377\u679C\u51BB\u683C","\u6A31\u82B1\u6C34\u6CE2\u7EB9","\u6CD5\u5F0F\u590D\u53E4\u90AE\u7968\u7EB8","\u4E0B\u5317\u6CFD\u80F6\u7247\u725B\u76AE\u7EB8","\u6697\u591C\u661F\u6CB3\u4E1D\u7ED2","VIP \u7C89\u91D1\u661F\u66DC\u7F0E\u9762"],fs=[0,0,0,0,12,15,19,25],Dc=[["\u73AB\u7470","\u{1F339}",0,10],["\u5E94\u63F4\u68D2","\u{1F4AB}",80,80],["\u8537\u8587\u8DD1\u8F66","\u{1F3CE}\uFE0F",8,1280],["\u661F\u613F\u6469\u5929\u8F6E","\u{1F3A1}",18,3580],["\u9650\u5B9A\u82B1\u793C\u76D2","\u{1F49D}",25,5200]],Uc=[100,150,200,250,300,400,1e3],Oc=[["\u6DD8\u8D27 3 \u4EF6","buys",3,150],["\u5B8C\u6210 1 \u8F6E\u53C2\u8D5B","rounds",1,200],["\u6295\u7968 5 \u6B21","votes",5,125]],da=[50,50,75,75,100,100,150,150,200,200,250,600].map((i,e)=>[(e+1)*5,i]),Ld={SUGAR2026:520,THRIFT888:888},Fc=[10,30,80,180,480];function ps(i=new Date){return Math.floor(Date.UTC(i.getFullYear(),i.getMonth(),i.getDate())/864e5)}function Bc(i,e=ps()){return e===i.lastDay?i.streak-1:e===i.lastDay+1?i.streak%7:0}function Nd(i,e,t){for(let n of t)e.has(n)&&!i.owned.has(n)&&(i.owned.add(n),i.fresh[n]=!0,i.holds.delete(n))}function Dd(i,e,t=ps()){let{player:n,session:s,catalog:{items:r}}=i,o=0;if(e==="daily"&&t!==n.lastDay){let c=Bc(n,t);n.lastDay=t,n.streak=c+1,o=Uc[c]}else if(e==="vip"&&n.vip&&n.vipDay!==t)n.vipDay=t,o=750;else if(e==="group"&&!n.group)n.group=!0,o=250;else if(e.startsWith("task")&&!s.taken[e]){let[,c,a,l]=Oc[+e.slice(4)];s[c]>=a&&(s.taken[e]=!0,o=l)}else if(e.startsWith("time")&&!s.taken[e]){let[c,a]=da[+e.slice(4)];s.seconds>=c*60&&(s.taken[e]=!0,o=a)}else if(e.startsWith("goal")&&!n.redeemed[e]){let c=+e.slice(4);Fc.includes(c)&&n.owned.size>=c&&(n.redeemed[e]=!0,o=c*10)}else Object.hasOwn(Ld,e)&&!n.redeemed[e]&&(n.redeemed[e]=!0,o=Ld[e]);return o&&(n.cash+=o,i.save()),o}var Ys=new Map,kc=new Map;function Od(i){Ys.clear();for(let e of i.allGarments){let[t,n,s,r]=e.thumbBounds??[0,0,256,256];Ys.set(e.id,{g:e,l:t,t:n,w:s,h:r,m:Math.max(s,r)})}}async function Ud(i,e){let t=new Image;if(t.decoding="async",location.protocol==="file:"){let n=document.createElement("script");try{t.src=await new Promise((s,r)=>{n.receive=s,n.onerror=()=>r(new Error("\u7EB9\u7406\u52A0\u8F7D\u5931\u8D25 "+i.id)),n.src="./offline/webgl/"+i.id+".js",document.head.append(n)})}finally{n.remove()}}else t.src=ca(i,e);return await t.decode(),t}var qs=new Map;function fa(i,e=!1){let{g:t}=Ys.get(i);return e&&location.protocol!=="file:"?Ud(t,!0):(qs.has(i)||(qs.size>=108&&qs.delete(qs.keys().next().value),qs.set(i,Ud(t))),qs.get(i))}function pa(i){if(kc.has(i))return kc.get(i);let e=document.createElement("canvas");e.width=e.height=1e3;let t=e.getContext("2d"),n=93,s=()=>(n=n*16807%2147483647)/2147483647,r=t.createLinearGradient(0,0,1e3,800),o=[["#fffaf4","#f9eee3"],["#fff9f7","#fff2ed"],["#ecfff8","#d2f2ea"],["#ffe7ee","#fff5ef","#ffcdd9"],["#f9ecda","#ede1c8"],["#f2ce9b","#d4a476"],["#201d45","#583563","#272449"],["#f49fa7","#ffe6c3","#ffcbc8","#fff6de","#f49ca8","#ffdec6"]][i];if(o.forEach((a,l)=>r.addColorStop(l/(o.length-1),a)),t.fillStyle=r,t.fillRect(0,0,1e3,1e3),i===0||i===4||i===5){for(let a=0;a<1e3;a+=4)t.fillStyle="#86503b08",t.fillRect(a,0,1,1e3),t.fillStyle="#ffffff49",t.fillRect(0,a,1e3,1);for(let a=0;a<22500;a++)t.fillStyle="#8847270b",t.fillRect(s()*1e3,s()*1e3,s()*5,1)}if(i===1||i===2){t.fillStyle=i===1?"#ef8ba734":"#52cdb323";for(let a=0;a<1e3;a+=100)t.fillRect(a+25,0,50,1e3),t.fillRect(0,a+25,1e3,50);t.strokeStyle="#ffffffc9",t.lineWidth=3,t.setLineDash([7,6]);for(let a=0;a<=1e3;a+=100)t.strokeRect(a-6,0,12,1e3),t.strokeRect(0,a-6,1e3,12);t.setLineDash([])}if(i===3){for(let a=-100;a<1100;a+=28)t.beginPath(),t.moveTo(0,a),t.bezierCurveTo(300,a+150,600,a-150,1e3,a),t.lineWidth=9,t.strokeStyle="#ffffff65",t.stroke();for(let a=0;a<72;a++){t.save(),t.translate(s()*1e3,s()*1e3),t.rotate(s()*6);for(let l=0;l<5;l++)t.rotate(Math.PI*.4),t.fillStyle=a%2?"#fffdf8c9":"#ed90a54a",t.beginPath(),t.ellipse(0,-10,6,11,0,0,7),t.fill();t.restore()}}if(i===4){t.textAlign="center",t.font="italic 25px Georgia",t.strokeStyle=t.fillStyle="#92593845";for(let a=0;a<5;a++)for(let l=0;l<5;l++)t.save(),t.translate(a*200+100,l*200+100),t.rotate(s()-.5),t.setLineDash([4,4]),t.lineWidth=5,t.strokeRect(-62,-68,124,136),t.setLineDash([]),t.lineWidth=2,t.strokeRect(-54,-60,108,120),t.font="54px Georgia",t.fillText("\u269C",0,7),t.font="italic 23px Georgia",t.fillText("Paris",0,42),t.restore()}if(i===5){for(let a of[0,944]){t.fillStyle="#47251d",t.fillRect(0,a,1e3,56);for(let l=10;l<1e3;l+=45)t.fillStyle="#f7d5a3",t.fillRect(l,a+14,24,28)}t.fillStyle="#693519",t.font="bold 24px monospace",t.fillText("SHIMOKITAZAWA   35 mm   \u25B8  08",27,94)}if(i>=6)for(let a=0;a<295;a++)t.fillStyle=s()>.5?"#fffdf9c4":"#ffe19fb0",t.font=`${s()**4*42+7}px Georgia`,t.fillText("\u2726",s()*1e3,s()*1e3);if((i===1||i===7||i===6)&&(t.lineWidth=3,t.strokeStyle=i===1?"#ffffffe0":"#ffe1a1",t.strokeRect(24,24,952,952),t.setLineDash([4,8]),t.strokeRect(31,31,938,938),t.setLineDash([]),i===1))for(let a=0;a<4;a++){for(let l=0;l<1e3;l+=40)t.beginPath(),t.arc(l,6,20,0,Math.PI),t.stroke();t.translate(1e3,0),t.rotate(Math.PI/2)}let c={canvas:e,url:e.toDataURL("image/webp",.94)};return kc.set(i,c),c}function Fd(i,e,t,n,s){i.save(),i.drawImage(pa(n.bg).canvas,0,0,e,t),i.translate(0,(t-e)/2),i.scale(e/1e3,e/1e3),i.beginPath(),i.rect(0,0,1e3,1e3),i.clip();for(let r of n.layers){let o=Ys.get(r.id);if(!o)continue;let c=s.get(r.id);if(!(c!=null&&c.naturalWidth))continue;let{l:a,t:l,w:u,h,m:d}=o,f=r.s/d;i.save(),i.translate(r.x,r.y),i.rotate(r.r*Math.PI/180),i.scale(r.flip?-1:1,1),i.filter=`hue-rotate(${r.hue}deg) drop-shadow(1px 6px 5px #47263244)`,i.drawImage(c,(-a-u/2)*f,(-l-h/2)*f,256*f,256*f),i.restore()}i.restore()}function ma(i){let{w:e,h:t,m:n}=Ys.get(i.id);return[e*i.s/n,t*i.s/n]}function jr(i){let[e,t]=ma(i);return`left:${i.x/10}%;top:${i.y/10}%;width:${e/10}%;height:${t/10}%;rotate:${i.r}deg;--hue:${i.hue}deg;--flip:${i.flip?-1:1}`}function Pn(i,e=!1,t=!1){return`<div class="flat ${e?"editable":""}" style="background-image:url(${pa(i.bg).url})">${i.layers.map((n,s)=>{let r=Ys.get(n.id);if(!r)return"";let{g:o,l:c,t:a,w:l,h:u}=r;return`<div class="layer ${n.locked?"fixed":""}" data-layer="${s}" style="--order:${s};${jr(n)}"><div><img loading="${t||e?"eager":"lazy"}" decoding="async" draggable="false" alt="${lt(o.name)}" src="${lt(ca(o,e||t))}" style="width:${25600/l}%;height:${25600/u}%;left:${-100*c/l}%;top:${-100*a/u}%"></div></div>`}).join("")}</div>`}var ms=["\u6211","\u6843\u6843\u9171","Rin","\u5C0F\u718A\u8F6F\u7CD6","Miu","\u96FE\u5C9B\u84DD"],Jr=["\u{1F353}","\u{1F351}","\u{1F337}","\u{1F9F8}","\u{1F352}","\u{1F98B}"],kd={tops:[500,255,350],outerwear:[500,250,380],skirts:[500,585,368],pants:[500,664,500],dresses:[500,410,577],shoes:[494,859,230,5],bags:[804,616,235,11],jewelry:[178,413,220,-12],extras:[201,169,220,-9],beauty:[811,259,187,14]};function gs(i,[e,t,n,s=0]){return{id:i,x:e,y:t,s:n,r:s,hue:0,flip:!1,locked:!1}}function zd(i,e){let t=gs(i.id,kd[i.category]||[500,500,310]);if(e.some(n=>Math.hypot(t.x-n.x,t.y-n.y)<90)&&["extras","beauty","jewelry","bags"].includes(i.category)){let n=[[170,798],[819,805],[825,171],[160,211]].find(([s,r])=>e.every(o=>Math.hypot(s-o.x,r-o.y)>215));n&&([t.x,t.y]=n)}for(let n=0;n<30&&e.some(s=>Math.hypot(t.x-s.x,t.y-s.y)<90);n++)t.x=180+n*167%630,t.y=170+n*297%660;return t}var v0=(i,e)=>[i.color,...i.styles].filter(t=>{var n;return(n=e.tags)==null?void 0:n.includes(t)});function Gd(i,e){return v0(i,e).length+(e.previewIds.includes(i.id)?.85:0)}function Vd({garments:i},e,t=Math.random){let n=new Map;return ms.slice(1).map((s,r)=>{let o=[],c=r===1||r===3,a=r===2&&i.some(u=>u.category==="pants"),l=(u,h)=>{var m;let f=i.filter(p=>u.includes(p.category)&&!o.some(y=>y.id===p.id)).map(p=>({g:p,value:Math.min(3.2,Gd(p,e))+t()*1.55-(n.get(p.id)||0)*1.3+(o.some(y=>y.color===p.color)?.6:0)}));f.sort((p,y)=>y.value-p.value);let g=(m=f[0])==null?void 0:m.g;if(!g)return;n.set(g.id,(n.get(g.id)||0)+1);let _=gs(g.id,h||kd[g.category]);_.color=g.color,r%2&&(_.x=1e3-_.x,_.r*=-1),o.push(_)};return c?l(["dresses"],[500,401,510]):(l(["tops","outerwear"],a?[491,202,292]:[500,232,351]),l(a?["pants"]:["skirts"],a?[494,604,488]:[500,562,369])),l(["shoes"],a?[181,797,225,-9]:[500,846,235,5]),l(["bags"],[823,596,224,10]),l(["jewelry"],[165,463,206,-12]),l(["extras"],[174,176,214,-10]),l(["beauty","extras"],[836,223,191,14]),!a&&r%2===0&&l(["beauty","jewelry"],[181,775,213,-10]),{name:s,board:{layers:o,bg:[1,7,2,6,3][r]}}})}var Bd={red:0,pink:337,blue:213,green:151,yellow:48,brown:29,purple:272};function b0(i,e,t){let n=new Map(i.layers.map(u=>[u.id,u])),s=[...n.keys()].map(u=>e.get(u)).filter(Boolean);if(!s.length)return{match:0,harmony:0,variety:0,score:1};let r=s.reduce((u,h)=>u+Math.min(1.4,Gd(h,t)),0),o=Math.min(1,r/Math.max(4,s.length*.86)),c=Math.min(1,new Set(s.map(u=>u.category)).size/6),a=s.filter(u=>u.color in Bd).map(u=>(Bd[u.color]+n.get(u.id).hue+360)%360),l=a.length?Math.max(...a.map(u=>a.reduce((h,d)=>{let f=Math.abs((d-u+540)%360-180);return h+(f<55?1:f>150?.83:.35)},0)))/a.length:1;return{match:o,harmony:l,variety:c,score:Math.min(5,1+1.95*o+1.35*c+.7*l)}}function Hd(i,e,t,n,s,r){return i.map(({name:o,board:c},a)=>{let{match:l,score:u}=b0(c,t,n),h=Array.from({length:5},(d,f)=>a&&f===0?e[a]??3:Math.max(1,Math.min(5,Math.round(u+[-.56,.2,-.18,.56,0][f])))).reduce((d,f)=>d+f);return{name:o,board:c,i:a,score:u,stars:h,themeBonus:Math.round(20*l),starBonus:h*20}}).sort((o,c)=>c.stars-o.stars||c.themeBonus-o.themeBonus||c.score-o.score).map((o,c)=>{var g;let a=[180,120,75,40,20,10][c],l=80+o.themeBonus+o.starBonus+a,u=l+(o.i?0:r),h=Math.round(u*((((g=In[s.mode])==null?void 0:g.rate)??1)-1)),d=!o.i&&s.vip?Math.round((u+h)*.25):0,f=!o.i&&s.passes.double?u+h+d:0;return{...o,cash:l,rankBonus:a,modeBonus:h,vip:d,extra:f,total:u+h+d+f}})}var M0=["all","tops","skirts","pants","dresses","outerwear","shoes","bags","jewelry","extras","beauty"],S0="\u5168\u90E8 \u4E0A\u88C5 \u534A\u88D9 \u88E4\u88C5 \u8FDE\u8863\u88D9 \u5916\u5957 \u978B\u5C65 \u5305\u888B \u73E0\u5B9D \u914D\u9970 \u7F8E\u5986".split(" "),w0="hanger tee skirt pants dress coat heel bag ring glasses lip".split(" "),T0={pink:"#f776a5",red:"#bf1939",yellow:"#f6c25b",green:"#77c6a4",blue:"#71ade3",purple:"#b990eb",silver:"#babccf",brown:"#a56841",white:"#fff",black:"#292339",orange:"#f69146",beige:"#eddaba",gold:"#d6a136",gray:"#8b8c96",navy:"#23356a"},ga=i=>({\u957F\u9774:"\u9774\u5B50",\u677F\u978B:"\u8FD0\u52A8"})[i.subCategory]||i.subCategory,Yi=(i,e,t)=>Math.max(e,Math.min(t,i)),zc=i=>le("info",lt(i.name)+Ie("info",39),"pink themePill"),Gc=()=>`<div class="btn gold clockPill">${Ie("clock",45)}<b data-round></b></div>`;function xa(i){return`<div class="swatch" style="background-image:url(${pa(i).url})"></div>`}function Wd(i){let{state:e,draw:t,modal:n,open:s,pay:r,audio:o}=i,{player:c,catalog:{allItems:a}}=e,l=-1,u=!1,h="all",d="",f="",g=!1,_=!0,m=[],p=[],y,E,w=()=>e.run.board,b=()=>w().layers[l],M=()=>!c.passes.dye&&w().layers.some(B=>B.hue),x=()=>structuredClone({board:w(),index:l});function S(B){JSON.stringify(B.board)!==JSON.stringify(w())&&(m.push(B),p=[])}function C(B,D){if(!B.length)return;D.push(x());let Q=B.pop();e.run.board=Q.board,l=Q.index,u=!1,y=E=null,L()}function A(B){let D=x();B(),S(D),L()}function L(B=!1){var Se;let D=ot(".closet"),Q=B?0:(D==null?void 0:D.scrollTop)||0,me=((Se=ot(".subtypes"))==null?void 0:Se.scrollLeft)||0;t(),ot(".closet")&&(ot(".closet").scrollTop=Q),ot(".subtypes")&&(ot(".subtypes").scrollLeft=me)}function O(B=-1,D=!1){l=B,u=D,y=E=null,m=[],p=[],h="all",d=f="",g=!1,_=!0}function N(){let B=b();if(!B)return"";let[D,Q]=ma(B),me=B.r*Math.PI/180,Se=(Math.abs(Math.cos(me))*Q+Math.abs(Math.sin(me))*D)/2,_e=B.y-Se-109;_e<8&&(_e=Math.min(888,B.y+Se+42));let ze=Yi(B.x-298,10,394),Ce=["back","front","flip",B.locked?"unlock":"lock","trash","wheel"],Ee=["\u540E\u65B9","\u524D\u65B9","\u6C34\u5E73\u7FFB\u8F6C",B.locked?"\u89E3\u9501":"\u9501\u5B9A","\u5220\u9664","\u67D3\u8272\u8F6E\u76D8"];return`<div class="selection ${B.locked?"locked":""}" style="${jr(B)}"><button class="handle" title="${B.locked?"\u5DF2\u9501\u5B9A":"\u62D6\u52A8\u7F29\u653E\u4E0E\u65CB\u8F6C"}">${Ie(B.locked?"lock":"scale",43)}</button></div>
    <div class="toolbox" style="left:${ze/10}%;top:${_e/10}%">${Ce.map((qe,it)=>le("tool:"+it,Ie(qe,43)+`<span>${Ee[it]}</span>`,it===4?"pink":it===5&&u?"gold":"",Ee[it])).join("")}</div>
    ${u?`<div class="palette" style="left:${Yi(ze+236,10,631)/10}%;top:${(_e>203?_e-190:_e+108)/10}%"><div>${Ie("wheel",32)} \u67D3\u8272\u8BD5\u7528 ${le("tint:0","\u8FD8\u539F")}</div><div>${[325,35,73,142,188,232,280].map(qe=>`<button title="\u8BD5\u67D3" data-do="tint:${qe}" style="background:hsl(${(qe+340)%360} 84% 74%)"></button>`).join("")}</div><input aria-label="\u8272\u76F8" type="range" min="0" max="359" value="${B.hue}" id="hue"></div>`:""}`}function H(B){let D=c.owned.has(B.id),Q=c.fresh[B.id]||B.isNew&&!c.seen[B.id];return`<div class="ward ${D?"owned":"sale"}">
   <button title="${lt(B.name)}" data-do="wear:${B.id}">${Mt(B)}
    <span>${D?lt(B.badge==="\u6BCF\u5929"?"\u65E5\u5E38":B.badge||(B.rarity==="rare"?"\u590D\u53E4":"\u65E5\u5E38")):"\u5728\u5546\u5E97\u91CC"}</span>
    ${D?Q?"<i>NEW</i>":"":`<em>${mt(e.commerce.price(B),B.priceType,30)}</em>`}</button>
   <button class="fav" title="\u6536\u85CF" data-do="fav:${B.id}">${c.favorites[B.id]?"\u2665":"\u2661"}</button></div>`}function J(){let B=Object.values(e.store.stock.shelves).flat().filter(D=>!c.owned.has(D)).sort((D,Q)=>Number(a.get(D).paidCorner)-Number(a.get(Q).paidCorner));return[...new Set([...c.owned,...B])].map(D=>a.get(D)).filter(Boolean)}function Y(){let{practice:B}=e.run,D=w(),Q=J();d&&!Q.some(Ce=>Ce.category===h&&ga(Ce)===d)&&(d="");let me=Q.filter(Ce=>(h==="all"||h===Ce.category)&&(!d||ga(Ce)===d)&&(!f||f===Ce.color)&&(!g||c.favorites[Ce.id])),Se=M0.map((Ce,Ee)=>le("cat:"+Ce,Ie(w0[Ee],42)+S0[Ee]+(Q.some(qe=>(Ee===0||qe.category===Ce)&&(c.fresh[qe.id]||qe.isNew&&!c.seen[qe.id]))?"<u></u>":""),h===Ce?"pink":"")).join(""),_e=h==="all"?[]:["",...new Set(J().filter(Ce=>Ce.category===h).map(ga))],ze=Nc(c);return`<article class="editor">
  <header>${le("undo",Ie("undo",46),"","\u64A4\u9500")}${le("redo",Ie("redo",46),"","\u91CD\u505A")}
   ${zc(e.lastTheme)}${B?'<div class="btn gold">\u81EA\u7531\u642D\u914D</div>':Gc()+le("extend",mt(qt.extend,"bean",36)+" +1 \u5206\u949F","green","\u6D88\u8017 6 \u91D1\u8C46\u52A0\u65F6 60 \u79D2")}
   ${le("shop",Ie("shop",40),"shopMenu","\u65D7\u8230\u5546\u5E97")}${le("done",Ie("plane",46)+(B?"\u4FDD\u5B58\u9020\u578B":"\u5B8C\u6210"),"green done")}</header>
  <div class="studio"><div class="mat">${Pn(D,!0)}<div class="artTools">${N()}</div></div>
   <button class="counter" ${c.passes.large?"disabled":'data-do="capacity" title="\u6269\u5145\u81F3 30 \u683C"'}>${D.layers.length} / ${ze}${c.passes.large?"":" \uFF0B"}</button>
   <div id="trial" ${M()?"":"hidden"}>${le("pass:dye","\u67D3\u8272\u8BD5\u7528\u4E2D \xB7 "+mt(wi.dye[1],"bean",30)+" \u89E3\u9501\u4FDD\u7559","pink")}</div></div>
  <nav>${Se}${le("cat:bg",Ie("board",40)+"\u80CC\u666F",h==="bg"?"pink":"")}</nav>
  <section class="wardrobe">${h==="bg"?`<div class="bgGrid">${$s.map((Ce,Ee)=>le("bg:"+Ee,xa(Ee)+Ce+(!Ee||!fs[Ee]||c.vip||c.passes["bg"+Ee]?Ee===D.bg?" \u2713":"":mt(fs[Ee],"bean",31)),Ee===D.bg?"pink":"")).join("")}</div>`:`<div class="filters"><div class="subtypes">${_e.length?_e.map((Ce,Ee)=>le("sub:"+Ee,lt(Ce||"\u5168\u90E8"),Ce===d?"pink":"")).join(""):Ie("wardrobe",36)+" \u6211\u7684\u8863\u6A71 \xB7 "+c.owned.size}</div>${le("favOnly",g?"\u2665":"\u2661",g?"pink":"","\u53EA\u770B\u6536\u85CF")}${le("colors","<i></i> \u989C\u8272",f?"pink":"")}</div>
  <div class="closet">${me.map(H).join("")||"<p>\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u5355\u54C1</p>"}</div>
  ${_&&!c.passes.dye?`<div class="promo">${Ie("wheel",52)}<div>\u67D3\u8272\u5957\u88C5<small>\u70B9\u51FB\u5355\u54C1\u540E\u70B9\u67D3\u8272\u514D\u8D39\u8BD5\u7528</small></div>${le("pass:dye",mt(wi.dye[1],"bean",38),"green")}${le("dismiss",Ie("close",27),"cross")}</div>`:""}`}</section></article>`}function X(){return`<div class="mini"><div>\u4F60\u7684\u9020\u578B ${e.run.practice?"\u81EA\u7531\u642D\u914D":"<b data-round></b>"}</div>${Pn(w())}${le("returnBoard",Ie("undo",32)+"\u8FD4\u56DE\u67E5\u770B","green")}</div>`}function se(){ot(".artTools").innerHTML=N(),ot("#trial").hidden=!M()}function $(B){if(w().layers.length>=Nc(c)){c.passes.large?ut("\u753B\u677F\u5DF2\u6EE1\uFF0C\u8BF7\u5148\u79FB\u9664\u4E00\u4EF6"):(i.ui.pendingLayer=B.id,n("capacity"));return}c.seen[B.id]=!0,c.fresh[B.id]=!1,e.save(),u=!1,A(()=>{l=w().layers.push(zd(B,w().layers))-1})}function ie(B){let D=b(),Q=w().layers;if(D){if(B==="5"){u=!u,se();return}u=!1,A(()=>{if(B==="4"&&(Q.splice(l,1),l=-1),B==="3"&&(D.locked=!D.locked),B==="2"&&(D.flip=!D.flip),B==="0"||B==="1"){let me=Yi(l+(B==="0"?-1:1),0,Q.length-1);Q.splice(me,0,Q.splice(l,1)[0]),l=me}})}}function F(B){e.modal=null,A(()=>w().bg=B)}function te(){d=f="",g=!1,h="all"}let fe={capacity:()=>{i.ui.pendingLayer=null,n("capacity")},undo:()=>C(m,p),redo:()=>C(p,m),tool:ie,cat:B=>{h=B,d="",L(!0)},sub:B=>{d=["",...new Set(J().filter(D=>D.category===h).map(ga))][B],L(!0)},fav:B=>{c.favorites[B]=!c.favorites[B],e.save(),L()},favOnly:()=>{g=!g,L(!0)},color:B=>{f=B||"",e.modal=null,L(!0)},dismiss:()=>{_=!1,L()},bg:B=>{let D=+B;D<4||c.vip||c.passes["bg"+B]?F(D):(i.ui.background=D,n("unlockBg"))},tint:B=>{o.fx("dye"),A(()=>b().hue=+B)},wear:B=>{let D=a.get(B);if(c.owned.has(B))$(D);else{let Q=Object.keys(c.stock.shelves).find(me=>c.stock.shelves[me].includes(B));Q&&(u=!1,s(Q,B))}},returnBoard:()=>{let B=a.get(e.run.purchased);e.run.purchased=null,te(),s(null),B&&$(B)},done:()=>{M()?n("trial"):i.finish()},strip:()=>i.finish(),extend:()=>r(()=>e.commerce.spend(qt.extend,()=>e.end+=60,"bean","round.extend"),()=>{t(),ut("\u5DF2\u5EF6\u957F 1 \u5206\u949F")})};function W(B){let D=ot(".editable").getBoundingClientRect();return[(B.clientX-D.left)*1e3/D.width,(B.clientY-D.top)*1e3/D.width]}document.addEventListener("pointerdown",B=>{var _e;if(B.button||!B.target.closest(".mat")||B.target.closest(".toolbox,.palette")||y)return;let D=B.target.closest(".handle");D||(l=+(((_e=B.target.closest("[data-layer]"))==null?void 0:_e.dataset.layer)??-1)),u=!1,se();let Q=b();if(!Q||Q.locked)return;let[me,Se]=W(B);y={x:me,y:Se,id:B.pointerId,handle:!!D,prev:x(),a:Q},ot(".mat").setPointerCapture(B.pointerId)}),document.addEventListener("pointermove",B=>{if(!y||B.pointerId!==y.id||!ot(".editable"))return;let{a:D,prev:Q,handle:me}=y,[Se,_e]=W(B),ze=Q.board.layers[l];if(me){let De=y.x-D.x,z=y.y-D.y;D.r=ze.r+(Math.atan2(_e-D.y,Se-D.x)-Math.atan2(z,De))*180/Math.PI,D.s=Yi(ze.s*Math.hypot(Se-D.x,_e-D.y)/Math.hypot(De,z),66,850)}else D.x=Yi(ze.x+Se-y.x,22,978),D.y=Yi(ze.y+_e-y.y,22,978);let[Ce,Ee]=ma(D),qe=Math.abs(Math.sin(D.r*Math.PI/180)),it=Math.abs(Math.cos(D.r*Math.PI/180)),Ke=(Ce*it+Ee*qe)/2,q=(Ee*it+Ce*qe)/2,ye=Math.min(1,468/Math.max(Ke,q));D.s*=ye,D.x=Yi(D.x,32+ye*Ke,968-ye*Ke),D.y=Yi(D.y,32+ye*q,968-ye*q),ot(`[data-layer="${l}"]`).style.cssText=jr(D),ot(".selection").style.cssText=jr(D),ot(".toolbox").hidden=!0});function de(B){!y||B.pointerId!==y.id||(ot(".editable")&&(S(y.prev),se()),y=null)}for(let B of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(B,de);return document.addEventListener("input",B=>{B.target.id==="hue"&&(E??(E=x()),b().hue=+B.target.value,ot(`[data-layer="${l}"]`).style.setProperty("--hue",b().hue+"deg"),ot("#trial").hidden=!M())}),document.addEventListener("change",B=>{B.target.id==="hue"&&E&&(S(E),E=null,o.fx("dye"))}),{render:Y,mini:X,handlers:fe,reset:O,refresh:L,changeBg:F,add:$,colors:()=>le("color","\u5168\u90E8")+Object.entries(T0).map(([B,D])=>le("color:"+B,`<i style="background:${D}"></i>`,B===f?"pink":"",B)).join("")}}var Xd=["\u{1F60D}","\u{1F525}","\u{1F389}","\u{1F451}","\u2728"];function $d(){return'<div class="voteLoad"><section><svg viewBox="0 0 140 140" width="166" height="166"><g stroke="#86384c" stroke-width="5" stroke-linejoin="round" fill="#ff8fac"><rect x="25" y="65" width="90" height="62" rx="10"/><rect x="17" y="54" width="106" height="22" rx="7" fill="#ffcfd5"/><path d="M34 64H106M57 64L36 29 78 6 104 47 74 64" fill="#fff8e0"/><path d="M56 37L70 40 76 22" fill="none"/></g><text x="70" y="115" text-anchor="middle" fill="#fff2d6" font-size="39">\u2665</text></svg><h2>\u6B63\u5728\u52A0\u8F7D\u9020\u578B...</h2><div><i></i></div></section></div>'}function qd(){return'<div class="championSpark">\u7ED3\u679C\u51FA\u6765\u4E86\uFF01</div>'+le("skipReveal","\u8DF3\u8FC7\u63ED\u6653","skipReveal")}var A0='<svg width="98" height="98" viewBox="0 0 100 100"><path d="M44 10 Q50 -1 56 10 L66 31 89 34 Q101 36 92 46 L76 62 80 85 Q82 97 70 91 L50 81 30 91 Q18 97 20 85 L24 62 8 46 Q-1 36 11 34 L34 31Z" stroke-linejoin="round" stroke-width="4"/><path d="M39 36L49 15 M17 43L28 41" stroke="#fffce5" stroke-linecap="round" stroke-width="6"/></svg>';function Yd(i,e,t,n){let s=i.lookbookIds.map(a=>e.lookbookMap.get(a)).filter(Boolean),r=s.find(a=>!n.has(a.id))??s[0],o=i.keywords.slice(0,3).map(a=>"<b>"+lt(a)+"</b>").join(""),c=r?Mt(r,!0):ha(e.allItems,i.previewIds);return r&&n.add(r.id),`<div class="cover"><strong>LOOK\u30000${t+1}</strong>${c}</div><div class="keywords">${o}</div>`}function Vc(i){return Array.from({length:5},(e,t)=>le("rate:"+(t+1),A0,t<i?"lit":"",t+1+" \u661F")).join("")}function _a(i,e=!1){let t=document.querySelector(".air");if(t)for(let n=0;n<6;n++){let s=document.createElement("i");s.textContent=n?["\u2727","\u2665","\u2726"][n%3]:Xd[i],s.style.cssText=`left:${(e?(i*39+15)%78:Math.random()*68)+(n?Math.cos(n*2)*13:0)}%;font-size:${n?14+n*3:68}px;--wind:${Math.random()*120-60}px;animation-delay:${n*.095}s`,e?(s.style.bottom=i*18+5+(n?Math.sin(n*2)*6:0)+"%",s.style.animation="none"):s.onanimationend=()=>s.remove(),t.append(s)}}function Zd(i){let e=i.run,{page:t}=e,n=e.entries[t];return`<article class="review">
  <svg width="0" height="0"><defs><linearGradient id="stargold" x2="0" y2="1"><stop stop-color="#fffba2"/><stop offset=".5" stop-color="#ffdc4e"/><stop offset="1" stop-color="#ff9c25"/></linearGradient></defs></svg>
  <header><div class="btn">\u67E5\u770B\u7B2C <b>${t||e.entries.length}</b> \u9875\uFF0C\u5171 ${e.entries.length} \u9875</div>${zc(i.lastTheme)}${Gc()}</header>
  <div class="ratingCard">${Pn(n.board,!1,!0)}
  <div class="btn pink sticker" hidden>${Ie("heart",39)}\u8D85\u7EDD\uFF01</div></div>
  <section class="author">${Jr[t]}\u3000${lt(n.name)}${!t&&i.player.vip?" \xB7 VIP":""}</section>
  ${t?le("cheer",Ie("gift",44)+" \u9001\u793C\u7269","pink cheerButton"):""}
  <div class="tipCard"><h3>${Ie("board",50)} \u5982\u4F55\u6295\u7968</h3>
  <div>\u2B50 \u6BCF\u9897\u661F\u90FD\u9001\u7ED9\u4F5C\u8005\u73B0\u91D1</div><div>${Ie("cash",39)} \u6BCF\u6B21\u89C2\u770B\u83B7\u5F97 +25 \u73B0\u91D1</div><div>${Ie("clock",39)} \u672A\u70B9\u51FB\u9ED8\u8BA4 3 \u9897\u661F</div></div>
  <div class="rating">${t?Vc(e.ratings[t]??3):'<strong class="selfLook">\u8FD9\u662F\u4F60\u7684\u9020\u578B\uFF01\u4E0D\u80FD\u7ED9\u81EA\u5DF1\u6295\u7968</strong>'}</div>
  <div class="reactions">${Xd.map((s,r)=>le("emoji:"+r,s,"",s)).join("")}</div><div class="air"></div>
  <div class="prizeNote">\u89C2\u770B\u5956\u52B1\u3000+ ${mt(e.watch)}</div>
  ${le("nextPage",(t?"\u4E0B\u4E00\u9875":"\u67E5\u770B\u7ED3\u679C")+Ie("arrow",40),"green nextPage")}
 </article>`}function Kd(i){let{rows:e,me:t,watch:n,saved:s,levelBonus:r,payout:o}=i.run,c=i.player,a=(l,u)=>`<div>${l}<b>+${Vt(u)}</b></div>`;return`<div class="viewWinners">${[1,0,2].map(l=>le("zoom:"+l,["\u51A0\u519B","\u4E9A\u519B","\u5B63\u519B"][l]+" \xB7 "+lt(e[l].name),l?"":"gold")).join("")}</div><div class="result"><div class="resultHead">${Ie("cup",55)} ${lt(i.lastTheme.name)}</div>
 <div class="resultsList"><div><span>\u540D\u6B21</span><span>\u9020\u578B\u5E08</span><span>\u603B\u661F\u6570</span><span>\u83B7\u5F97\u73B0\u91D1</span></div>${e.map(({i:l,stars:u,cash:h},d)=>`<div class="${l?"":"myRow"}"><span>${["\u{1F947}","\u{1F948}","\u{1F949}"][d]||d+1}</span><span>${Jr[l]}\u3000${ms[l]}${!l&&c.vip?" \xB7 VIP":""}</span><span>\u2B50 ${u}</span><span>${mt(h,"cash",33)}</span></div>`).join("")}</div>
 <div class="breakdown">${t?`
  <strong>\u57FA\u7840\u8D5B\u7EE9 <b>+${t.cash}</b></strong>
  <div class="scoreParts">\u53C2\u8D5B +80\u3000\u4E3B\u9898 +${t.themeBonus}\u3000\u661F\u7EA7 +${t.starBonus}\u3000\u540D\u6B21 +${t.rankBonus}</div>
  <strong>\u4E2A\u4EBA\u8865\u8D34 <b>+${o-t.cash}</b></strong>
  <section>${a("\u89C2\u770B\u6295\u7968",n)}${t.modeBonus?a("\u4E13\u4E1A\u7248 +50%",t.modeBonus):""}${t.vip?a("VIP +25%",t.vip):""}${t.extra?a("2x \u73B0\u91D1\u52A0\u6210",t.extra):""}${r?a("\u5347\u7EA7\u5956\u52B1",r):""}</section><div class="earnedXP">\u672C\u8F6E\u7ECF\u9A8C +50</div>`:"\u672C\u8F6E\u672A\u53C2\u8D5B"}</div>
 <div class="totalPrize">\u5B9E\u5F97\u73B0\u91D1\u3000+ ${mt(o??0,"cash",57)}</div>
 <div class="endActions">${t&&c.joined?le("saveLook",Ie("album",38)+(s?"\u5DF2\u4FDD\u5B58":"\u4FDD\u5B58\u81F3\u753B\u518C"),"pink"):""}${le("continue","\u7EE7\u7EED\u6DD8\u8D27","green")}</div></div>`}function wt(i,e,t=""){return`<div class="veil ${t}"><section class="frame" role="dialog" aria-label="${lt(i||"\u6D3B\u52A8\u5927\u5385")}">${i?"<h1>"+lt(i)+"</h1>":""}${la("close")}<div class="inside">${e}</div></section></div>`}function E0({player:i,ballot:e,catalog:t}){let n=new Set,s=e.votes.indexOf(Math.max(...e.votes));return wt("\u6295\u7968\u9009\u62E9\u4E3B\u9898\uFF01",`<div class="cards">${e.choices.map((r,o)=>le("vote:"+o,Yd(r,t,o,n)+`<span>${lt(r.name)}</span>
  <em>${e.votes[o]}</em><i class="leader" ${s!==o?"hidden":""}>${Ie("crown",69)}</i>`,"theme"+(e.choice===o?" voted":""),r.hint)).join("")}</div>
  <div class="controls">
   <div class="countdown"><div></div><b data-count></b></div>
   ${le("pick",e.forced?"\u5DF2\u94A6\u70B9":i.passes.choose?"\u94A6\u70B9\u4E3B\u9898":"\u94A6\u70B9\u4E3B\u9898 \xB7 8 \u91D1\u8C46","pink","\u6D88\u8017 "+(i.passes.choose?0:qt.pick)+" \u91D1\u8C46\u81EA\u9009\u4E3B\u9898")}
   ${le("sit","\u53D6\u6D88\u62A5\u540D")}
   ${le("boost",e.double?"\u5DF2\u5F00\u542F 2x \u6295\u7968":"2x \u6295\u7968 \xB7 6 \u91D1\u8C46","gold","\u6D88\u8017 "+qt.double+" \u91D1\u8C46")}
  </div>`,"voting")}function ya(i){let e=[1,2,3,5,7][i];return`<div class="stack">${Array.from({length:e},(t,n)=>`<i style="--x:${n%2?-21:14}px;--y:${Math.floor(n/2)*21}px;--r:${n%2?11:-13}deg">${Ie("cash",100)}</i>`).join("")}<span>\u2726</span><span>\u2726</span></div>`}function jd(i,e){let{player:t,modal:n,catalog:{allItems:s,themes:r},station:o}=i,c=(l,u,h)=>le(l,u+"\u3000"+mt(h,"bean",36),"green"),a=(l,u)=>'<div class="grid">'+l.map(h=>le(u+":"+h.id,Mt(h)+"<small>"+lt(h.name)+"</small>")).join("")+"</div>";switch(n){case"vote":return E0(i);case"pick":return wt("\u94A6\u70B9\u4E3B\u9898",`<div class="summary">${mt(t.passes.choose?0:qt.pick,"bean")}\u3000\u81EA\u9009\u4E00\u4E2A\u4E3B\u9898\u3000<b data-count></b></div><div class="choices">${r.map((l,u)=>le("select:"+u,lt(l.name),e.pick===u?"pink":"",l.hint)).join("")}</div>${le("cancelPick","\u8FD4\u56DE\u6295\u7968")} ${le("confirmPick",e.pick==null?"\u8BF7\u5148\u9009\u62E9\u4E3B\u9898":"\u94A6\u70B9\u300C"+lt(r[e.pick].name)+"\u300D","green")}`,"choose");case"cash":return wt(e.missing?"\u8D44\u91D1\u4E0D\u8DB3\uFF1F":"\u73B0\u91D1\u5151\u6362",`<div class="short">${e.missing?"\u4F60\u8FD8\u5DEE "+mt(e.missing)+" \u4E2A\uFF01":"\u5F53\u524D\u73B0\u91D1\u3000"+mt(t.cash)}<div>${mt(t.bean,"bean",39)}</div></div>
 <div class="packs">${Xs.map(([l,u,h],d)=>le("exchange:"+d,`<em class="btn ${d?"pink":"gold"}">${h}</em>${ya(d)}<b>${Vt(l)}</b><span class="btn green">${mt(u,"bean",41)}</span>`,"pack")).join("")}</div>`,"topup");case"restock":return wt("\u8D27\u67DC\u4E0A\u65B0",`<div class="summary">${Ie("clock",53)}\u8DDD\u79BB\u5168\u5E97\u4E0A\u65B0 <b data-stock></b></div>
 <p>\u5168\u5E97\u4E0A\u65B0\u4F1A\u91CD\u65B0\u5F00\u59CB 10 \u5206\u949F\u5012\u8BA1\u65F6\u3002</p>${o?c("single","\u53EA\u5237\u65B0\u672C\u67DC",qt.station):""} ${c("global","\u5168\u5E97\u4E0A\u65B0",qt.global)}`);case"preview":return wt("\u9AD8\u5B9A\u8BD5\u770B",`<div class="try">${Mt(s.get(e.preview),!0)}</div>${le("close","\u8FD4\u56DE\u5C55\u67DC","pink")}`);case"holds":return wt("\u6211\u7684\u7559\u8D27",t.holds.size?a([...t.holds.keys()].map(l=>s.get(l)),"held"):"<p>\u5F00\u542F VIP \u540E\uFF0C\u5728\u540A\u724C\u4E0A\u70B9\u51FB\u300C\u7559\u8D27\u300D\u5373\u53EF\u4FDD\u7559\u5355\u54C1\u3002</p>");case"inspect":return wt(s.get(e.id).name,`<div class="try">${Mt(s.get(e.id))}</div>${le(e.inspectBack||"album","\u8FD4\u56DE\u67E5\u770B")}`);default:return""}}var R0=["\u8FDB\u884C\u4E2D","\u83B7\u5956\u699C","\u6211\u7684\u9020\u578B","\u540D\u4EBA\u5802","\u5956\u54C1","\u89C4\u5219"],Jd=["clock","cup","hanger","crown","gift","board"],Qd=7*864e5,ef=Date.UTC(2026,11,24,16),C0=[["\u65B0\u5E74\u4E4B\u591C","rr36_06"],["\u73AB\u7470\u821E\u4F1A","rr44_07"],["\u5B66\u9662\u5047\u65E5","rr28_08"],["\u8212\u9002\u7684\u5C0F\u6728\u5C4B","rr55_07"]],Qr=i=>C0[(i%4+4)%4],Xn=()=>Math.floor((Date.now()-ef)/Qd),Wc=i=>ef+(i+1)*Qd,Hc=["\u6843\u6843\u9171","\u6817\u5B50\u62FF\u94C1","\u5C0F\u718A\u8F6F\u7CD6","\u6708\u5149\u66F2","\u8584\u8377\u7CD6","\u9752\u67E0","\u7425\u73C0","\u6D1B\u6D1B"],I0=["rr44_07","rr55_01","rr36_07","rr28_08","rr36_06","rr12_14","rr44_08","rr50_02","rr36_05"],P0=[["g393","g334","g76","g23","g344","g381"],["g358","g396","g337","g371","g76","g334"],["g338","g380","g357","g393","g344","g81"],["g395","g349","g344","g371","g81","g15"]];function L0(i){let e=Math.min(Wc(i.round+1),Date.now())-Wc(i.round);return Math.max(0,Math.floor(e/23e3))}function tf(i){let{state:e,ui:t,modal:n,draw:s,practice:r}=i,{player:o,catalog:{allItems:c,lookbooks:a,lookbookMap:l}}=e,u=[...new Set([...I0.map(C=>l.get(C)),...a].filter(Boolean))],h=C=>l.get(C)||c.get(C)||c.get("g19"),d=(C,A,L=!0)=>`<div class="fashionPrint tint${A%4}">${Mt(h(C),L)}
   ${P0[A%4].map(O=>Mt(h(O))).join("")}</div>`,f=()=>n("contest"),g=(C=0)=>{t.eventTab=+C,t.eventDetail=null,f()},_=C=>{t.eventDetail=C,f()};function m(C,A){let[L,O]=Qr(C);return`<section class="eventCard"><b>${A?"\u7ACB\u5373\u5F00\u653E":"\u7ACB\u5373\u6295\u7968"}</b>
    ${d(O,(C%4+4)%4)}<h2>${L}</h2>
    <div>${Ie("clock",42)} <span data-deadline="${Wc(A?C:C+1)}"></span></div>
    <small>${A?"\u6295\u7A3F\u622A\u6B62\u540E\u5F00\u59CB\u6295\u7968":"\u4E3A\u4F60\u559C\u6B22\u7684\u9020\u578B\u6295\u7968\uFF0C\u6BCF\u7968\u5956\u52B1 25 \u73B0\u91D1"}</small>
    ${le(A?"enterEvent":"ballotEvent",A?Ie("plane",46)+(o.entries.some(N=>N.round===C)?"\u66F4\u6362\u6295\u7A3F":"\u53C2\u8D5B\u6295\u7A3F"):"\u6295\u7968","pink")}</section>`}function p(){return`<div class="winning">${[1,0,2].map(C=>{var A;return le("eventArt:"+C,'<i class="rosette"><b>'+["1st","2nd","3rd"][C]+"</b></i>"+d((A=u[C])==null?void 0:A.id,C)+"<footer>"+Hc[C]+"<span>\u2661 "+["60,281","34,196","32,087"][C]+"</span></footer>","winner rank"+C)}).join("")}</div>
    <div class="topWall"><header>Top 100</header>
    <div>${u.slice(0,100).map((C,A)=>le("eventArt:"+A,Mt(C)+"<small>"+(A+1)+"</small>")).join("")}</div></div>`}function y(){return o.entries.length?'<div class="entries">'+o.entries.map((C,A)=>`<section>${Pn(C.board)}<h3>${Qr(C.round)[0]}</h3><b data-votes="${A}"></b>
    ${Xn()>C.round+1?le("eventPrize:"+A,C.paid?"\u5DF2\u9886\u53D6":"+500 \u73B0\u91D1","gold"):""}</section>`).join("")+"</div>":'<div class="noEntry"><h2>\u8FD8\u6CA1\u6709\u53C2\u8D5B\u9020\u578B\uFF01</h2>'+le("event:0","\u67E5\u770B\u6BD4\u8D5B","pink")+"</div>"}function E(C){return C===3?'<div class="honors">'+[0,1,2,3].map(A=>{var L;return le("eventArt:"+A,d((L=u[A])==null?void 0:L.id,A)+Ie("crown",38)+Hc[A]+" \xB7 "+["\u51AC\u65E5\u4E4B\u661F","\u4EBA\u6C14\u4E4B\u661F","\u642D\u914D\u4E4B\u661F","\u8272\u5F69\u4E4B\u661F"][A])}).join("")+"</div>":`<section class="eventInfo">${Ie(Jd[C],92)}<h2>${C===4?"\u6BD4\u8D5B\u5956\u54C1":"\u5982\u4F55\u53C2\u8D5B"}</h2>${(C===4?["\u6BCF\u6B21\u4E8C\u9009\u4E00\u6295\u7968\uFF0C\u7ACB\u5373\u83B7\u5F97 25 \u65F6\u5C1A\u73B0\u91D1\u3002","\u6BCF\u671F\u6295\u7A3F\u4F5C\u54C1\u5728\u6295\u7968\u7ED3\u675F\u540E\uFF0C\u53EF\u5728\u300C\u6211\u7684\u9020\u578B\u300D\u9886\u53D6 500 \u73B0\u91D1\u3002","\u83B7\u5956\u699C\u5C55\u793A\u524D\u4E09\u540D\u53CA\u767E\u5F3A\u7CBE\u9009\uFF0C\u540D\u4EBA\u5802\u6536\u5F55\u5386\u5C4A\u4F18\u79C0\u4F5C\u54C1\u3002"]:["\u6BCF\u5468\u4E94\u96F6\u70B9\u5F00\u542F\u65B0\u4E3B\u9898\uFF0C\u6295\u7A3F\u671F\u4E0E\u6295\u7968\u671F\u5404\u6301\u7EED\u4E00\u5468\u3002","\u4ECE\u753B\u518C\u9009\u4E00\u5957\u9020\u578B\uFF0C\u6216\u73B0\u573A\u521B\u4F5C\u3002\u622A\u6B62\u524D\u53EF\u66F4\u6362\uFF0C\u6BCF\u671F\u4FDD\u7559\u4E00\u5957\u3002","\u6295\u7968\u65F6\u4ECE\u4E24\u5957\u9020\u578B\u4E2D\u9009\u51FA\u66F4\u8D34\u9898\u7684\u4E00\u5957\u3002\u4E2A\u4EBA\u4F5C\u54C1\u4E0E\u6295\u7968\u8FDB\u5EA6\u4FDD\u5B58\u5728\u672C\u673A\u3002","\u672C\u5730\u6F14\u793A\u4E2D\uFF0C\u53C2\u8D5B\u8005\u3001\u5F97\u7968\u4E0E\u699C\u5355\u4E3A\u6A21\u62DF\u6570\u636E\u3002"]).map(A=>"<p>"+A+"</p>").join("")}${le("event:0","\u67E5\u770B\u6BD4\u8D5B","pink")}</section>`}function w(C,A){let L=[["rr55_01","rr55_04","rr55_07","rr55_10"],["rr36_06","rr44_07","rr36_04","rr36_07"],["rr44_04","rr44_07","rr50_02","rr44_08"],["rr28_01","rr28_02","rr28_08","rr28_06"]][(C%4+4)%4];return[0,1].map(O=>L[(A+O+Math.floor(A/3))%4])}function b(C){var L,O;let A;if(C==="entry"&&(A=`<h2>\u6295\u7A3F \xB7 ${Qr(Xn())[0]}</h2>
    <div class="submitList">${o.album.map((N,H)=>le("submitEntry:"+H,Pn(N.board)+lt(N.title))).join("")}</div>
    ${le("makeEntry",Ie("plus",34)+" \u7ACB\u5373\u642D\u4E00\u5957","pink")}`),C==="vote"){let N=Xn(),H=((L=o.contestVotes[N])==null?void 0:L.count)||0,J=w(N,H);A=`<h2>${Qr(N-1)[0]} \xB7 \u9009\u51FA\u4F60\u66F4\u559C\u6B22\u7684\u4E00\u5957</h2><div class="duel">${[0,1].map(Y=>le("cast:"+Y,d(J[Y],(H+Y+3)%4)+"\u6295\u7ED9\u8FD9\u5957","pink")).join("")}</div><p>\u6BCF\u7968\u5956\u52B1 ${mt(25)} \u73B0\u91D1</p>`}if(C==="art"){let N=t.eventIndex;A=`<h2>\u7B2C ${N+1} \u540D \xB7 ${Hc[N%8]}</h2>${d((O=u[N])==null?void 0:O.id,N)}
     ${le("eventBack","\u8FD4\u56DE\u5C55\u89C8","pink")}`}return`<div class="eventMask"><section>${le("eventBack",Ie("close",46),"cross")}${A}</section></div>`}let M;function x(C){if(C!=="contest")return null;let A=t.eventTab||0,L=Xn();return M=L,wt(A===1?`\u2726  ${Qr(L-2)[0]} \xB7 \u83B7\u5956\u699C  \u2726`:"",`<nav>${R0.map((O,N)=>le("event:"+N,Ie(Jd[N],48)+O,A===N?"pink":N===4?"gold":"")).join("")}</nav>
    <div class="eventBody">${A===0?'<div class="liveEvents">'+m(L,!0)+m(L-1,!1)+"</div>":A===1?p():A===2?y():E(A)}</div>
    ${t.eventDetail?b(t.eventDetail):""}`,"contest")}function S(C){if(e.modal==="contest"&&M!==Xn())return t.eventDetail=null,f();for(let A of C)if(A.hasAttribute("data-votes")){let L=o.entries[+A.dataset.votes];A.textContent=(Xn()===L.round?"\u7B49\u5F85\u6295\u7968":Xn()===L.round+1?"\u6295\u7968\u4E2D":"\u5DF2\u7ED3\u675F")+" \xB7 \u2661 "+Vt(L0(L))+" \u7968"}else{let L=Math.ceil((+A.dataset.deadline-Date.now())/6e4);if(L<=0){f();break}A.textContent="\u8FD8\u5269 "+Math.floor(L/1440)+" \u5929 "+Math.floor(L%1440/60)+" \u5C0F\u65F6 "+L%60+" \u5206"}}return{dialog:x,update:S,handlers:{contest:()=>g(),event:g,eventBack:()=>_(null),enterEvent:()=>_("entry"),ballotEvent:()=>_("vote"),makeEntry:()=>r(null,!0),submitEntry:C=>{let A=o.album[+C],L=Xn();if(!(A!=null&&A.board.layers.length))return ut("\u8BF7\u5148\u4E3A\u9020\u578B\u6DFB\u52A0\u5355\u54C1");o.entries=o.entries.filter(O=>O.round!==L),o.entries.unshift({board:structuredClone(A.board),round:L}),e.save(),g(2),ut("\u53C2\u8D5B\u6295\u7A3F\u6210\u529F")},cast:C=>{var N,H;let A=(N=o.contestVotes)[H=Xn()]??(N[H]={count:0,sides:[0,0]}),L=w(Xn(),A.count)[+C];if(!L||t.eventDetail!=="vote")return;let O=A.byLook??(A.byLook={});O[L]=(O[L]||0)+1,A.count++,A.sides[+C]++,o.cash+=25,e.session.votes++,e.save(),s(),ut("\u6295\u7968\u6210\u529F\u3000+"+mt(25))},eventPrize:C=>{let A=o.entries[+C];A.paid||Xn()<=A.round+1||(A.paid=!0,o.cash+=500,e.save(),s(),ut("\u53C2\u8D5B\u5956\u52B1\u3000+"+mt(500)))},eventArt:C=>{t.eventIndex=+C,_("art")}}}}var N0='<strong class="brand">SUGAR RACK</strong>',D0='<i class="screws"></i>'.repeat(4),Xc=i=>`<div class="case">${D0}<div class="lining">${i}</div><div class="plaque">\u2726\u3000SUGAR RACK\u3000\u2726</div></div>`;function U0(i,e){let{player:t,commerce:n}=i,s=t.holds.has(e.id),r=e.paidCorner,o=t.owned.has(e.id);return`<section class="tag ${r?"couture":""}">
  <div class="paper"><div class="hole"></div>
   ${r?'<div class="sample">'+Mt(e,!0)+"</div>":""}<div class="ribbon">${Id(e)}</div>
   <h2>${lt(e.name)}</h2>
   <div class="seam"></div>
   <div class="price">${mt(n.price(e),e.priceType,68)}${t.vip?"<s>"+e.price+"</s>":"<small>VIP \u4EF7 "+Math.round(e.price*.9)+(r?" \u91D1\u8C46":" \u73B0\u91D1")+"</small>"}</div>
   ${le("buy",Ie(o?"wardrobe":"cart",55)+(o?"\u5DF2\u5165\u6A71":r?"\u91D1\u8C46\u8D2D\u4E70":"\u8D2D\u4E70"),"green buy")}
   <div class="actions">${r?le("preview",Ie("discover",39)+"\u4E00\u952E\u8BD5\u770B","gold"):le("hold",Ie(s?"lock":"crown",43)+(s?"\u5DF2\u7559\u8D27":"\u7559\u8D27"),"gold","VIP \u9501\u5355\uFF0C\u4FDD\u7559\u81F3\u4E0B\u4E00\u8F6E\u4E0A\u65B0")}${le("put","\u653E\u56DE\u53BB")}</div>
  </div>
 </section>`}function Zs(i,e,t="",n="",s=Mt(i)){return`<button class="piece ${t}" title="${lt(i.name)}" style="--i:${e};${n}" data-do="item:${i.id}">${s}</button>`}function O0(i,e,t){var a;let n=t.station,s=t.store.stock.versions[n],r=t.piles??(t.piles={});((a=r[n])==null?void 0:a.version)!==s&&(r[n]={version:s,front:6,poses:{}});let o=r[n],c=i.length===5?[[21,35,-16],[48,33,8],[77,37,13],[27,62,12],[64,62,-9]]:[[21,36,-15],[47,34,9],[75,36,-10],[28,65,10],[54,63,-12],[78,64,14]];return Xc(i.filter(l=>l!==e).map((l,u)=>{var M,x;let h=i.indexOf(l),[d,f,g]=c[h],_=Math.sin(s*131+h*43+l.id.charCodeAt(1))*2,m=(M=o.poses)[x=l.id]??(M[x]={x:d+_,y:f+_*.4,r:g+2*_,z:h+1}),[p,y,E,w]=l.thumbBounds||[0,0,256,256],b=[y,256-p-E,256-y-w,p].map(S=>Math.max(0,S/2.56-2)+"%").join(" ");return Zs(l,u,"cloth",`left:${m.x}%;top:${m.y}%;rotate:${m.r}deg;z-index:${m.z};--hit:${b}`,Mt(l,!e))}).join(""))+(e?Zs(e,0,"lifted","",Mt(e,!0)):"")}function nf(i,e,t){let n;i.addEventListener("pointerdown",o=>{n&&!n.node.isConnected&&(n=null);let c=o.target.closest(".bin:not(.focused) .cloth");if(!c||n||o.button!==0||!o.isPrimary)return;let a=c.dataset.do.slice(5),l=e.piles[e.station],u=l.poses[a];c.setPointerCapture(o.pointerId),n={node:c,id:a,pile:l,pos:u,pointer:o.pointerId,x:o.clientX,y:o.clientY,px:u.x,py:u.y,start:o.timeStamp,box:c.parentNode.getBoundingClientRect()}});function s(o){if((n==null?void 0:n.pointer)!==o.pointerId)return;let{node:c,pos:a,box:l,pile:u}=n,h=o.clientX-n.x,d=o.clientY-n.y;if(!n.moved&&Math.hypot(h,d)<6)return;n.moved||(n.moved=!0,c.style.zIndex=a.z=++u.front,c.classList.add("dragging"));let f=(g,_)=>Math.min(100-_,Math.max(_,g));a.x=f(n.px+100*h/l.width,18),a.y=f(n.py+100*d/l.height,36),c.style.left=a.x+"%",c.style.top=a.y+"%"}i.addEventListener("pointermove",s);function r(o){if((n==null?void 0:n.pointer)!==o.pointerId)return;o.type==="pointerup"&&s(o);let{node:c,moved:a,id:l,start:u}=n;n=null,c.classList.remove("dragging"),o.type==="pointerup"&&!a&&o.timeStamp-u<500&&t(l)}for(let o of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(o,r);i.addEventListener("click",o=>{o.detail&&o.target.closest(".cloth")&&o.stopPropagation()},!0)}function F0(i,e){return Xc(["\u661F\u3000\u6CB3","\u6708\u3000\u5149","\u6668\u3000\u9732"].map((n,s)=>`<section class="tray"><div class="engraved">\u2726\u3000${n}\u3000\u2726</div>
 ${i.slice(s*2,s*2+2).map((r,o)=>Zs(r,o,"jewel "+(r.id===e.selected?"chosen":""),"",`<div class="velvet">${Mt(r)}<i>\u2726</i></div>
 <em class="btn">${mt(e.commerce.price(r),"cash",39)}</em>`)).join("")}</section>`).join("")+'<div class="glass"></div>')}var B0=`<svg class="silk" viewBox="0 0 200 150"><defs><linearGradient id="silk" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#ffead3"/><stop offset=".25" stop-color="#ffa5ad"/><stop offset=".55" stop-color="#d25372"/><stop offset=".78" stop-color="#ffb7b3"/><stop offset="1" stop-color="#ba435a"/></linearGradient></defs>
 <g fill="url(#silk)" stroke="#bc506c" stroke-width="1.2">
 ${[1,-1].map(i=>`<g transform="translate(${i===1?0:200} 0) scale(${i} 1)">
 <path d="M99 62Q82 114 32 122L50 102 24 95Q71 91 88 56Z"/>
 <path d="M103 63Q36 -9 20 40T35 92Q71 94 103 63Z"/>
 <path d="M97 67Q19 52 23 77Q30 109 97 67Z" fill="#b53c60"/>
 <path d="M94 60Q56 26 33 29M94 63L52 48" fill="none" stroke="#ffd3c7" stroke-width="2"/></g>`).join("")}
 <rect x="86" y="48" width="29" height="37" rx="11"/></g></svg>`;function k0(i,e){return Xc(`<div class="boxes">${i.map((t,n)=>Zs(t,n,"shoebox "+(t===e?"unboxed":""),"",`<div class="tissue">${Mt(t,t===e)}</div>
 <div class="lid"><div class="strap"></div>${B0}${N0}</div><span class="shoeLabel">${Ie(t.category==="shoes"?"heel":"bag",31)} N\xB0 0${n+1}<i></i></span>`)).join("")}</div>`)}function z0(i,e,t){let n=i.indexOf(e);return`<div class="rack">
  <div class="wordmark">\u2726\u3000${t?"EXCLUSIVE \xB7 \u9AD8\u5B9A\u9650\u5B9A\u6A71\u7A97":"SUGAR RACK"}\u3000\u2726</div>
  <div class="pole"></div>
  ${i.map((s,r)=>{let o=i.length,c=(r-n+o+Math.floor(o/2))%o-Math.floor(o/2);return Zs(s,r,"hanger "+(e===s?"focus":""),`--d:${c};--a:${Math.abs(c)};z-index:${6-Math.abs(c)}`,`<svg viewBox="0 0 400 200"><g fill="none" stroke="#b46435" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"><path d="M165 48a36 36 0 1 1 50 31Q200 88 200 111L24 182H376L200 111"/><path d="M165 48a36 36 0 1 1 50 31Q200 88 200 111L24 182H376L200 111" stroke="#ffdf9d" stroke-width="9"/></g></svg>${Mt(s,s===e)}`)}).join("")}
  ${le("slide:-1",Ie("arrow",52),"back","\u4E0A\u4E00\u4EF6")}${le("slide:1",Ie("arrow",52),"","\u4E0B\u4E00\u4EF6")}
 </div>`}function sf(i){let{station:e,store:t,catalog:{items:n}}=i;if(!e)return"";let s=e==="paid_corner",r=e.endsWith("bin")?"bin":e==="shoes_box"?"shoes":["jewelry_case","beauty_vanity"].includes(e)?"jewelry":"rail",o=t.stock.shelves[e].map(l=>n.get(l)),c=o.find(l=>l.id===i.selected),a=r==="bin"?O0(o,c,i):r==="jewelry"?F0(o,i)+(c?Zs(c,0,"lifted","",Mt(c,!0)):""):r==="shoes"?k0(o,c):z0(o,c,s);return`<article class="stage ${r} ${c?"focused":""} ${s?"paid":""}"><div class="desk"></div>${a}
 ${o.length?"":'<div class="empty">\u672C\u67DC\u5DF2\u552E\u7F44\u3000'+le("restock","\u7ACB\u5373\u4E0A\u65B0","green")+"</div>"}
 ${c?U0(i,c):""}</article>`}var si=[{id:"g01",file:"assets/garments/01.png",name:"\u7126\u7CD6\u7F8A\u7F94\u7ED2\u7FFB\u9886\u77ED\u5916\u5957",category:"outerwear",subCategory:"\u77ED\u5916\u5957",badge:"VIP",rarity:"epic",color:"brown",styles:["\u7126\u7CD6","\u7F8E\u62C9\u5FB7","\u6BDB\u7ED2","\u51AC\u65E5","\u76AE\u9769","\u6E29\u67D4","\u5976\u6CB9","\u68D5\u8C03","\u5927\u5730\u8272"],priceType:"cash",price:385,vipOnly:!0,paidCorner:!1,station:"vip_lounge",isNew:!1,thumb:"assets/thumbs/garments/01.webp",styleGroup:"\u97E9\u7CFB\u6E29\u67D4\u5976\u6CB9\u8272",sourceStyles:["\u7126\u7CD6","\u7F8E\u62C9\u5FB7","\u6BDB\u7ED2","\u51AC\u65E5","\u76AE\u9769","\u6E29\u67D4"],releaseWave:"S1_LAUNCH",thumbBounds:[13,12,230,232]},{id:"g02",file:"assets/garments/02.png",name:"\u84DD\u767D\u8D5B\u9053\u77ED\u5939\u514B",category:"outerwear",subCategory:"\u5939\u514B",badge:"",rarity:"rare",color:"blue",styles:["\u7F8E\u5F0F","\u8FD0\u52A8","\u9AD8\u8857","\u673A\u8F66","\u6DF7\u642D","\u672A\u6765","\u8857\u5934","\u673A\u80FD"],priceType:"cash",price:247,vipOnly:!1,paidCorner:!1,station:"tops_bin",isNew:!1,thumb:"assets/thumbs/garments/02.webp",styleGroup:"\u7F8E\u5F0F\u8857\u5934\u8FD0\u52A8",sourceStyles:["\u7F8E\u5F0F","\u8FD0\u52A8","\u9AD8\u8857","\u673A\u8F66","\u6DF7\u642D","\u672A\u6765"],releaseWave:"S1_LAUNCH",thumbBounds:[15,12,226,232]},{id:"g03",file:"assets/garments/03.png",name:"\u82D4\u85D3\u7EFF\u96CF\u83CA\u540A\u5E26",category:"tops",subCategory:"\u540A\u5E26",badge:"",rarity:"common",color:"green",styles:["\u68EE\u7CFB","\u81EA\u7136","\u788E\u82B1","\u7530\u56ED","\u7CBE\u7075","\u590F\u65E5","\u82B1\u56ED","\u6D6A\u6F2B"],priceType:"cash",price:152,vipOnly:!1,paidCorner:!1,station:"tops_bin",isNew:!1,thumb:"assets/thumbs/garments/03.webp",styleGroup:"\u65E5\u7CFB\u68EE\u7CFB\u81EA\u7136",sourceStyles:["\u68EE\u7CFB","\u81EA\u7136","\u788E\u82B1","\u7530\u56ED","\u7CBE\u7075","\u590F\u65E5"],releaseWave:"S1_LAUNCH",thumbBounds:[50,12,156,232]},{id:"g04",file:"assets/garments/04.png",name:"\u6843\u7C89\u683C\u94C6\u9489\u8377\u53F6\u84EC\u88D9",category:"skirts",subCategory:"\u84EC\u88D9",badge:"",rarity:"rare",color:"pink",styles:["\u5343\u79A7","\u751C\u9177","\u683C\u7EB9","\u94C6\u9489","\u5973\u56E2","\u670B\u514B","\u8FA3\u59B9","\u7C89\u8272","\u6447\u6EDA","\u91D1\u5C5E","\u6D6A\u6F2B"],priceType:"cash",price:206,vipOnly:!1,paidCorner:!1,station:"dresses_rack",isNew:!1,thumb:"assets/thumbs/garments/04.webp",styleGroup:"\u5343\u79A7\u8FA3\u59B9 Y2K",sourceStyles:["\u5343\u79A7","\u751C\u9177","\u683C\u7EB9","\u94C6\u9489","\u5973\u56E2","\u670B\u514B"],releaseWave:"S1_LAUNCH",thumbBounds:[12,36,232,184]},{id:"g05",file:"assets/garments/05.png",name:"\u96FE\u84DD\u7EE3\u82B1\u8584\u7EB1\u86CB\u7CD5\u88D9",category:"skirts",subCategory:"\u86CB\u7CD5\u88D9",badge:"",rarity:"rare",color:"blue",styles:["\u65B0\u4E2D\u5F0F","\u523A\u7EE3","\u4ED9\u6C14","\u68A6\u5E7B","\u6D77\u6D0B","\u4F4E\u9971\u548C","\u56FD\u98CE","\u53E4\u5178","\u751C\u7F8E","\u7AE5\u8BDD"],priceType:"cash",price:226,vipOnly:!1,paidCorner:!1,station:"dresses_rack",isNew:!1,thumb:"assets/thumbs/garments/05.webp",styleGroup:"\u65B0\u4E2D\u5F0F\u56FD\u98CE",sourceStyles:["\u65B0\u4E2D\u5F0F","\u523A\u7EE3","\u4ED9\u6C14","\u68A6\u5E7B","\u6D77\u6D0B","\u4F4E\u9971\u548C"],releaseWave:"S1_LAUNCH",thumbBounds:[18,12,220,232]},{id:"g06",file:"assets/garments/06.png",name:"\u51B7\u7070\u659C\u80A9\u6175\u61D2\u536B\u8863",category:"tops",subCategory:"\u536B\u8863",badge:"",rarity:"common",color:"silver",styles:["\u6781\u7B80","\u7070\u8C03","\u6175\u61D2","\u65E5\u5E38","\u4F11\u95F2","\u51B7\u8C03","\u9ED1\u767D","\u6027\u611F","\u8FD0\u52A8"],priceType:"cash",price:138,vipOnly:!1,paidCorner:!1,station:"tops_bin",isNew:!1,thumb:"assets/thumbs/garments/06.webp",styleGroup:"\u6781\u7B80\u9ED1\u767D\u7070",sourceStyles:["\u6781\u7B80","\u7070\u8C03","\u6175\u61D2","\u65E5\u5E38","\u4F11\u95F2","\u51B7\u8C03"],releaseWave:"S1_LAUNCH",thumbBounds:[12,16,232,224]},{id:"g07",file:"assets/garments/07.png",name:"\u66DC\u9ED1\u539A\u5E95\u5207\u5C14\u897F\u957F\u9774",category:"shoes",subCategory:"\u957F\u9774",badge:"",rarity:"rare",color:"black",styles:["\u6781\u7B80","\u9ED1\u767D","\u76AE\u9769","\u4E2D\u6027","\u51AC\u65E5","\u673A\u8F66","\u51B7\u8C03","\u673A\u80FD","\u8857\u5934","\u72EC\u7ACB","\u6469\u767B"],priceType:"cash",price:242,vipOnly:!1,paidCorner:!1,station:"shoes_box",isNew:!1,thumb:"assets/thumbs/garments/07.webp",styleGroup:"\u6781\u7B80\u9ED1\u767D\u7070",sourceStyles:["\u6781\u7B80","\u9ED1\u767D","\u76AE\u9769","\u4E2D\u6027","\u51AC\u65E5","\u673A\u8F66"],releaseWave:"S1_LAUNCH",thumbBounds:[56,12,144,232]},{id:"g08",file:"assets/garments/08.png",name:"\u7389\u5170\u6D41\u82CF\u7EC7\u9526\u978B",category:"shoes",subCategory:"\u7EE3\u82B1\u978B",badge:"",rarity:"rare",color:"blue",styles:["\u56FD\u98CE","\u53E4\u5178","\u523A\u7EE3","\u65B0\u4E2D\u5F0F","\u6C11\u56FD","\u4F18\u96C5","\u6CE2\u897F\u7C73\u4E9A","\u534E\u4E3D","\u793C\u670D"],priceType:"cash",price:259,vipOnly:!1,paidCorner:!1,station:"shoes_box",isNew:!1,thumb:"assets/thumbs/garments/08.webp",styleGroup:"\u65B0\u4E2D\u5F0F\u56FD\u98CE",sourceStyles:["\u56FD\u98CE","\u53E4\u5178","\u523A\u7EE3","\u65B0\u4E2D\u5F0F","\u6C11\u56FD","\u4F18\u96C5"],releaseWave:"S1_LAUNCH",thumbBounds:[12,24,232,208]},{id:"g09",file:"assets/garments/09.png",name:"\u84DD\u767D\u590D\u53E4\u8001\u7239\u978B",category:"shoes",subCategory:"\u8FD0\u52A8\u978B",badge:"",rarity:"common",color:"blue",styles:["\u8FD0\u52A8","\u4F11\u95F2","\u7F8E\u5F0F","\u8857\u5934","\u65E5\u5E38","\u9AD8\u8857","\u590D\u53E4"],priceType:"cash",price:158,vipOnly:!1,paidCorner:!1,station:"shoes_box",isNew:!1,thumb:"assets/thumbs/garments/09.webp",styleGroup:"\u7F8E\u5F0F\u8857\u5934\u8FD0\u52A8",sourceStyles:["\u8FD0\u52A8","\u4F11\u95F2","\u7F8E\u5F0F","\u8857\u5934","\u65E5\u5E38","\u9AD8\u8857"],releaseWave:"S1_LAUNCH",thumbBounds:[12,35,232,186]},{id:"g10",file:"assets/garments/10.png",name:"\u7C89\u4E91\u8936\u76B1\u8774\u8776\u7ED3\u814B\u4E0B\u5305",category:"bags",subCategory:"\u814B\u4E0B\u5305",badge:"",rarity:"common",color:"pink",styles:["\u751C\u7F8E","\u73CD\u73E0","\u8774\u8776\u7ED3","\u6E29\u67D4","\u771F\u4E1D","\u6D6A\u6F2B","\u6CD5\u5F0F","\u590D\u53E4","\u7C89\u8272","\u8774\u8776","\u4ED9\u6C14","\u68A6\u5E7B","\u4F18\u96C5"],priceType:"cash",price:186,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/10.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u751C\u7F8E","\u73CD\u73E0","\u8774\u8776\u7ED3","\u6E29\u67D4","\u771F\u4E1D","\u6D6A\u6F2B"],releaseWave:"S1_LAUNCH",thumbBounds:[16,12,224,232]},{id:"g11",file:"assets/garments/11.png",name:"\u5976\u7EA2\u8774\u8776\u7ED3\u6CE2\u70B9\u957F\u67C4\u5305",category:"bags",subCategory:"\u957F\u67C4\u5305",badge:"\u590D\u53E4",rarity:"common",color:"white",styles:["\u590D\u53E4","\u6CD5\u5F0F","\u7EA6\u4F1A","\u8774\u8776\u7ED3","\u8393\u7EA2","\u5C11\u5973","\u6D6A\u6F2B","\u8774\u8776","\u751C\u7F8E","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:198,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/11.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u590D\u53E4","\u6CD5\u5F0F","\u7EA6\u4F1A","\u8774\u8776\u7ED3","\u8393\u7EA2","\u5C11\u5973"],releaseWave:"S1_LAUNCH",thumbBounds:[22,12,212,232]},{id:"g12",file:"assets/garments/12.png",name:"\u7C89\u68CB\u683C\u5154\u8033\u8774\u8776\u7ED3\u53D1\u7B8D",category:"extras",subCategory:"\u53D1\u7B8D",badge:"",rarity:"common",color:"pink",styles:["\u683C\u7EB9","\u7AE5\u8BDD","\u6D1B\u4E3D\u5854","\u8774\u8776\u7ED3","\u5C11\u5973","\u751C\u7F8E","\u7530\u56ED","\u81EA\u7136","\u7C89\u8272","\u8774\u8776","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:92,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/12.webp",styleGroup:"\u7530\u56ED\u788E\u82B1\u5C11\u5973",sourceStyles:["\u683C\u7EB9","\u7AE5\u8BDD","\u6D1B\u4E3D\u5854","\u8774\u8776\u7ED3","\u5C11\u5973","\u751C\u7F8E"],releaseWave:"S1_LAUNCH",thumbBounds:[24,12,208,232]},{id:"g13",file:"assets/garments/13.png",name:"\u5343\u79A7\u7C89\u6846\u8774\u8776\u7ED3\u773C\u955C",category:"extras",subCategory:"\u773C\u955C",badge:"",rarity:"common",color:"pink",styles:["\u5343\u79A7","\u751C\u9177","\u8774\u8776\u7ED3","\u8857\u5934","\u5973\u56E2","\u6469\u767B","\u8FA3\u59B9","\u7C89\u8272","\u8774\u8776","\u751C\u7F8E","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:106,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/13.webp",styleGroup:"\u5343\u79A7\u8FA3\u59B9 Y2K",sourceStyles:["\u5343\u79A7","\u751C\u9177","\u8774\u8776\u7ED3","\u8857\u5934","\u5973\u56E2","\u6469\u767B"],releaseWave:"S1_LAUNCH",thumbBounds:[12,83,232,90]},{id:"g14",file:"assets/garments/14.png",name:"\u7C89\u7F0E\u8774\u8776\u7ED3\u94F6\u8033\u9489",category:"jewelry",subCategory:"\u8033\u9489",badge:"",rarity:"common",color:"pink",styles:["\u8774\u8776\u7ED3","\u751C\u7F8E","\u7EA6\u4F1A","\u91D1\u5C5E","\u5C11\u5973","\u82AD\u857E","\u7530\u56ED","\u81EA\u7136","\u7C89\u8272","\u8774\u8776","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:129,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/14.webp",styleGroup:"\u7530\u56ED\u788E\u82B1\u5C11\u5973",sourceStyles:["\u8774\u8776\u7ED3","\u751C\u7F8E","\u7EA6\u4F1A","\u91D1\u5C5E","\u5C11\u5973","\u82AD\u857E"],releaseWave:"S1_LAUNCH",thumbBounds:[12,57,232,142]},{id:"g15",file:"assets/garments/15.png",name:"\u5976\u767D\u5C0F\u732B\u8774\u8776\u7ED3\u53D1\u5939",category:"extras",subCategory:"\u53D1\u5939",badge:"",rarity:"common",color:"white",styles:["\u8774\u8776\u7ED3","\u751C\u7F8E","\u5C11\u5973","\u5976\u6CB9","\u6BDB\u7ED2","\u65E5\u5E38","\u6E29\u67D4","\u8774\u8776","\u51AC\u65E5","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:75,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/15.webp",styleGroup:"\u97E9\u7CFB\u6E29\u67D4\u5976\u6CB9\u8272",sourceStyles:["\u8774\u8776\u7ED3","\u751C\u7F8E","\u5C11\u5973","\u5976\u6CB9","\u6BDB\u7ED2","\u65E5\u5E38"],releaseWave:"S1_LAUNCH",thumbBounds:[12,20,232,216]},{id:"g16",file:"assets/garments/16.png",name:"\u5929\u4F7F\u7FBD\u7FFC\u7C89\u5FC3\u6302\u9970",category:"extras",subCategory:"\u6302\u9970",badge:"",rarity:"common",color:"pink",styles:["\u5929\u4F7F","\u7AE5\u8BDD","\u4ED9\u6C14","\u68A6\u5E7B","\u73CD\u73E0","\u534E\u4E3D","\u68EE\u7CFB","\u81EA\u7136","\u7C89\u8272"],priceType:"cash",price:139,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/16.webp",styleGroup:"\u65E5\u7CFB\u68EE\u7CFB\u81EA\u7136",sourceStyles:["\u5929\u4F7F","\u7AE5\u8BDD","\u4ED9\u6C14","\u68A6\u5E7B","\u73CD\u73E0","\u534E\u4E3D"],releaseWave:"S1_LAUNCH",thumbBounds:[22,12,212,232]},{id:"g17",file:"assets/garments/17.png",name:"\u73CD\u73E0\u8774\u8776\u7ED3\u5782\u5760\u6302\u94FE",category:"extras",subCategory:"\u6302\u94FE",badge:"",rarity:"common",color:"white",styles:["\u73CD\u73E0","\u5A5A\u793C","\u8774\u8776\u7ED3","\u53E0\u6234","\u82AD\u857E","\u751C\u7F8E","\u68EE\u7CFB","\u81EA\u7136","\u8774\u8776","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:118,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/17.webp",styleGroup:"\u65E5\u7CFB\u68EE\u7CFB\u81EA\u7136",sourceStyles:["\u73CD\u73E0","\u5A5A\u793C","\u8774\u8776\u7ED3","\u53E0\u6234","\u82AD\u857E","\u751C\u7F8E"],releaseWave:"S1_LAUNCH",thumbBounds:[12,38,232,179]},{id:"g18",file:"assets/garments/18.png",name:"\u751C\u5FC3\u8349\u8393\u7231\u5FC3\u94F6\u624B\u94FE",category:"jewelry",subCategory:"\u624B\u94FE",badge:"",rarity:"common",color:"red",styles:["\u751C\u7F8E","\u5C11\u5973","\u8393\u7EA2","\u4EAE\u8272","\u7EA6\u4F1A","\u91D1\u5C5E","\u7530\u56ED","\u81EA\u7136","\u7AE5\u8BDD"],priceType:"cash",price:162,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/18.webp",styleGroup:"\u7530\u56ED\u788E\u82B1\u5C11\u5973",sourceStyles:["\u751C\u7F8E","\u5C11\u5973","\u8393\u7EA2","\u4EAE\u8272","\u7EA6\u4F1A","\u91D1\u5C5E"],releaseWave:"S1_LAUNCH",thumbBounds:[26,12,204,232]},{id:"g19",file:"assets/garments/19.png",name:"\u7C89\u7F0E\u5FC3\u5F62\u9886\u82AD\u857E\u84EC\u88D9",category:"dresses",subCategory:"\u793C\u670D",badge:"\u9AD8\u5B9A",rarity:"couture",color:"pink",styles:["\u82AD\u857E","\u8774\u8776\u7ED3","\u6D6A\u6F2B","\u6CD5\u5F0F","\u793C\u670D","\u7AE5\u8BDD","\u590D\u53E4","\u7C89\u8272","\u8774\u8776","\u751C\u7F8E","\u4ED9\u6C14","\u68A6\u5E7B","\u534E\u4E3D"],priceType:"bean",price:27,vipOnly:!1,paidCorner:!0,station:"paid_corner",isNew:!1,thumb:"assets/thumbs/garments/19.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u82AD\u857E","\u8774\u8776\u7ED3","\u6D6A\u6F2B","\u6CD5\u5F0F","\u793C\u670D","\u7AE5\u8BDD"],releaseWave:"S1_LAUNCH",thumbBounds:[14,12,228,232]},{id:"g20",file:"assets/garments/20.png",name:"\u6C34\u6D17\u84DD\u8377\u53F6\u8FB9\u6302\u8116\u77ED\u88D9",category:"dresses",subCategory:"\u6302\u8116\u88D9",badge:"\u9AD8\u5B9A",rarity:"couture",color:"blue",styles:["\u6CD5\u5F0F","\u6D6A\u6F2B","\u7EA6\u4F1A","\u5C11\u5973","\u590F\u65E5","\u4ED9\u6C14","\u590D\u53E4","\u6C34\u6D17"],priceType:"bean",price:29,vipOnly:!1,paidCorner:!0,station:"paid_corner",isNew:!1,thumb:"assets/thumbs/garments/20.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u6CD5\u5F0F","\u6D6A\u6F2B","\u7EA6\u4F1A","\u5C11\u5973","\u590F\u65E5","\u4ED9\u6C14"],releaseWave:"S1_LAUNCH",thumbBounds:[36,12,184,232]},{id:"g21",file:"assets/garments/21.png",name:"\u9ED1\u767D\u6CE2\u70B9\u857E\u4E1D\u675F\u8170\u88D9",category:"dresses",subCategory:"\u675F\u8170\u88D9",badge:"\u9AD8\u5B9A",rarity:"couture",color:"black",styles:["\u5343\u79A7","\u8FA3\u59B9","\u675F\u8170","\u6D1B\u4E3D\u5854","\u534E\u4E3D","\u751C\u9177","\u5973\u56E2","\u9ED1\u767D","\u6D6A\u6F2B"],priceType:"bean",price:21,vipOnly:!1,paidCorner:!0,station:"paid_corner",isNew:!1,thumb:"assets/thumbs/garments/21.webp",styleGroup:"\u5343\u79A7\u8FA3\u59B9 Y2K",sourceStyles:["\u5343\u79A7","\u8FA3\u59B9","\u675F\u8170","\u6D1B\u4E3D\u5854","\u534E\u4E3D","\u751C\u9177"],releaseWave:"S1_LAUNCH",thumbBounds:[12,13,232,230]},{id:"g22",file:"assets/garments/22.png",name:"\u9ED1\u7C89\u4EA4\u53C9\u7ED1\u5E26\u9A6C\u4E01\u957F\u9774",category:"shoes",subCategory:"\u957F\u9774",badge:"\u9AD8\u5B9A",rarity:"couture",color:"black",styles:["\u54E5\u7279","\u670B\u514B","\u6697\u9ED1","\u76AE\u9769","\u6447\u6EDA","\u751C\u9177","\u795E\u79D8","\u6027\u611F","\u72EC\u7ACB","\u6469\u767B"],priceType:"bean",price:25,vipOnly:!1,paidCorner:!0,station:"paid_corner",isNew:!1,thumb:"assets/thumbs/garments/22.webp",styleGroup:"\u6697\u9ED1\u54E5\u7279\u98CE",sourceStyles:["\u54E5\u7279","\u670B\u514B","\u6697\u9ED1","\u76AE\u9769","\u6447\u6EDA","\u751C\u9177"],releaseWave:"S1_LAUNCH",thumbBounds:[51,12,154,232]},{id:"g23",file:"assets/garments/23.png",name:"\u7EA2\u5B9D\u77F3\u73CD\u73E0\u7231\u5FC3\u624B\u63D0\u5305",category:"bags",subCategory:"\u624B\u63D0\u5305",badge:"\u9AD8\u5B9A",rarity:"couture",color:"red",styles:["\u73CD\u73E0","\u534E\u4E3D","\u8393\u7EA2","\u5973\u661F","\u793C\u670D","\u590D\u53E4","\u6CD5\u5F0F","\u6D6A\u6F2B","\u751C\u7F8E","\u7AE5\u8BDD"],priceType:"bean",price:30,vipOnly:!1,paidCorner:!0,station:"paid_corner",isNew:!1,thumb:"assets/thumbs/garments/23.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u73CD\u73E0","\u534E\u4E3D","\u8393\u7EA2","\u5973\u661F","\u793C\u670D","\u590D\u53E4"],releaseWave:"S1_LAUNCH",thumbBounds:[38,12,180,232]},{id:"g24",file:"assets/garments/24.png",name:"\u5496\u767D\u857E\u4E1D\u675F\u8170\u82B1\u82DE\u88D9",category:"dresses",subCategory:"\u82B1\u82DE\u88D9",badge:"",rarity:"rare",color:"brown",styles:["\u6CD5\u5F0F","\u590D\u53E4","\u6D6A\u6F2B","\u675F\u8170","\u8336\u4F1A","\u6D1B\u4E3D\u5854","\u68D5\u8C03","\u5927\u5730\u8272"],priceType:"cash",price:360,vipOnly:!1,paidCorner:!1,station:"dresses_rack",isNew:!1,thumb:"assets/thumbs/garments/24.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u6CD5\u5F0F","\u590D\u53E4","\u6D6A\u6F2B","\u675F\u8170","\u8336\u4F1A","\u6D1B\u4E3D\u5854"],releaseWave:"S1_LAUNCH",thumbBounds:[20,12,216,232]},{id:"g25",file:"assets/garments/25.png",name:"\u5976\u767D\u7F0E\u7ED3\u62B9\u80F8\u86CB\u7CD5\u88D9",category:"dresses",subCategory:"\u62B9\u80F8\u88D9",badge:"",rarity:"rare",color:"white",styles:["\u5A5A\u793C","\u5976\u6CB9","\u8774\u8776\u7ED3","\u4ED9\u6C14","\u793C\u670D","\u73CD\u73E0","\u6E29\u67D4","\u8774\u8776","\u751C\u7F8E","\u7AE5\u8BDD","\u68A6\u5E7B","\u534E\u4E3D","\u6027\u611F"],priceType:"cash",price:328,vipOnly:!1,paidCorner:!1,station:"dresses_rack",isNew:!1,thumb:"assets/thumbs/garments/25.webp",styleGroup:"\u97E9\u7CFB\u6E29\u67D4\u5976\u6CB9\u8272",sourceStyles:["\u5A5A\u793C","\u5976\u6CB9","\u8774\u8776\u7ED3","\u4ED9\u6C14","\u793C\u670D","\u73CD\u73E0"],releaseWave:"S1_LAUNCH",thumbBounds:[12,13,232,230]},{id:"g26",file:"assets/garments/26.png",name:"\u975B\u84DD\u6C34\u6D17\u77ED\u725B\u4ED4\u5939\u514B",category:"outerwear",subCategory:"\u5939\u514B",badge:"VIP",rarity:"epic",color:"blue",styles:["\u725B\u4ED4","\u4E39\u5B81","\u6C34\u6D17","\u8857\u5934","\u590D\u53E4","\u673A\u8F66","\u673A\u80FD","\u65E5\u5E38"],priceType:"cash",price:352,vipOnly:!0,paidCorner:!1,station:"vip_lounge",isNew:!1,thumb:"assets/thumbs/garments/26.webp",styleGroup:"\u725B\u4ED4\u98CE\u7A7F\u642D",sourceStyles:["\u725B\u4ED4","\u4E39\u5B81","\u6C34\u6D17","\u8857\u5934","\u590D\u53E4","\u673A\u8F66"],releaseWave:"S1_LAUNCH",thumbBounds:[16,12,224,232]},{id:"g27",file:"assets/garments/27.png",name:"\u7C89\u7F0E\u8774\u8776\u7ED3\u82AD\u857E\u8DDF\u978B",category:"shoes",subCategory:"\u82AD\u857E\u978B",badge:"",rarity:"rare",color:"pink",styles:["\u82AD\u857E","\u6CD5\u5F0F","\u6D6A\u6F2B","\u7EA6\u4F1A","\u73CD\u73E0","\u5A5A\u793C","\u590D\u53E4","\u7C89\u8272","\u8774\u8776\u7ED3","\u8774\u8776","\u751C\u7F8E","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:245,vipOnly:!1,paidCorner:!1,station:"shoes_box",isNew:!1,thumb:"assets/thumbs/garments/27.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u82AD\u857E","\u6CD5\u5F0F","\u6D6A\u6F2B","\u7EA6\u4F1A","\u73CD\u73E0","\u5A5A\u793C"],releaseWave:"S1_LAUNCH",thumbBounds:[12,28,232,201]},{id:"g28",file:"assets/garments/28.png",name:"\u7C89\u718A\u73CD\u73E0\u5F00\u53E3\u6212",category:"jewelry",subCategory:"\u6212\u6307",badge:"VIP",rarity:"epic",color:"pink",styles:["\u73CD\u73E0","\u751C\u7F8E","\u7AE5\u8BDD","\u8774\u8776\u7ED3","\u5C11\u5973","\u7EA6\u4F1A","\u7530\u56ED","\u81EA\u7136","\u7C89\u8272","\u8774\u8776","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:342,vipOnly:!0,paidCorner:!1,station:"vip_lounge",isNew:!1,thumb:"assets/thumbs/garments/28.webp",styleGroup:"\u7530\u56ED\u788E\u82B1\u5C11\u5973",sourceStyles:["\u73CD\u73E0","\u751C\u7F8E","\u7AE5\u8BDD","\u8774\u8776\u7ED3","\u5C11\u5973","\u7EA6\u4F1A"],releaseWave:"S1_LAUNCH",thumbBounds:[14,12,228,232]}];var Ht=["tops_rack","outerwear_rack","dresses_rack","bottoms_rack","tops_bin","bottoms_bin","beauty_vanity","shoes_box","jewelry_case","paid_corner","mezzanine_rack","vip_lounge"];function of(i){if(i.vipOnly||i.paidCorner)return i.station;let e=[...i.id].reduce((t,n)=>31*t+n.charCodeAt(0)>>>0,0);return i.category==="beauty"||/发箍|头花|发饰|发夹|发带|发圈|发卡/.test(i.name)?"beauty_vanity":e%5===0&&i.styles.some(t=>/复古|千禧|甜酷|辣妹|街头|摇滚|朋克|机车/.test(t))?"mezzanine_rack":i.category==="outerwear"?"outerwear_rack":i.category==="tops"?e%2?"tops_rack":"tops_bin":i.station==="bottoms_bin"?e%2?"bottoms_rack":"bottoms_bin":i.station}var Zi=i=>"g"+String(i).padStart(2,"0"),rf=[["\u521A\u521A\u5206\u624B",11,1,4],["\u590D\u4EC7\u5973\u914D",22,20,13],["\u5343\u79A7\u8FA3\u59B9Y2K",16,3,5],["\u6D1B\u4E3D\u5854\u751C\u7F8E",10,19,8],["\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",15,24,18],["\u672A\u6765\u4E4B\u7EA6",16,2,11],["\u8FD0\u52A8\u5C11\u5973",9,6,4],["\u751C\u5FC3\u5C11\u5973",10,5,15],["\u795E\u79D8\u7CBE\u7075",17,25,28],["\u5929\u9E45\u4E4B\u821E",8,21,18],["\u51AC\u65E5\u6D6A\u6F2B",12,1,10],["\u68A6\u4E2D\u7684\u5A5A\u793C",28,24,27]].map(([i,...e],t)=>({id:"base"+t,name:i,group:"story",keywords:[i],tags:[i],hint:"\u7528\u559C\u6B22\u7684\u5355\u54C1\u8BE0\u91CA\u300C"+i+"\u300D\u3002",previewIds:e.map(Zi)})),$c=["tops","skirts","pants","dresses","outerwear","shoes","bags","jewelry","extras","beauty"],Ln=i=>typeof i=="string"&&!!i.trim(),xs=i=>Array.isArray(i)&&i.every(Ln),V0=i=>Array.isArray(i)&&i.length>0&&i.every(e=>Ln(e==null?void 0:e.id))&&new Set(i.map(e=>e.id)).size===i.length;function af(i){let e=new Set(i.map(t=>t.id));return si.every(t=>e.has(t.id))&&Ht.every(t=>i.filter(n=>n.station===t).length>=6)}function H0(i){return i.every(e=>Ln(e.file)&&Ln(e.name)&&$c.includes(e.category)&&xs(e.styles)&&e.styles.length&&Ln(e.color)&&Ln(e.rarity)&&Ht.includes(e.station)&&Number.isSafeInteger(e.price)&&e.price>0&&e.priceType===(e.station==="paid_corner"?"bean":"cash")&&e.vipOnly===(e.station==="vip_lounge")&&e.paidCorner===(e.station==="paid_corner")&&Ln(e.thumb)&&["S1_LAUNCH","S2_SEASON","S3_SEASON","S4_SEASON"].includes(e.releaseWave))&&af(i.map(e=>({...e,station:of(e)})))}function qc(i,e){if(!e)return!1;let t=e.tags??e.keywords??[];if(t.length===1)return i.styles.includes(t[0]);let n=Number(t.includes(i.color));for(let s of i.styles)if(t.includes(s)&&++n>=2)return!0;return!1}function Yc(i,e){if(!["all","s1_launch"].includes(e))throw new RangeError("\u672A\u77E5\u8D27\u6C60 "+e);let t=i.allGarments??i.garments;if(e==="all"||t===si)return t;let n=t.filter(s=>s.releaseWave==="S1_LAUNCH");if(!af(n))throw new RangeError("\u9996\u53D1\u6C60\u7F3A\u5C11\u57FA\u7840\u6B3E\u6216\u8D27\u67DC\u5E93\u5B58\u4E0D\u8DB3");return n}async function lf(i=globalThis.fetch,e=null,t={}){let n=typeof t=="string"?t:t.poolMode??(e==null?void 0:e.poolMode)??"all";async function s(_,m,p){try{let y=e==null?void 0:e[_];if(!e||!e.garments&&!e.themes&&!e.lookbooks){let E=await i("./data/"+_+".json",{cache:"no-store",signal:AbortSignal.timeout(1e4)});if(!E.ok)return p;y=await E.json()}if(V0(y)&&m(y))return y}catch{}return p}let[r,o,c]=await Promise.all([s("garments",H0,si),s("themes",_=>_.length>=3&&_.every(m=>Ln(m.name)&&xs(m.tags)&&xs(m.keywords)&&xs(m.previewIds)&&m.previewIds.length===3&&(!m.lookbookIds||xs(m.lookbookIds))),rf),s("lookbooks",_=>_.every(m=>Ln(m.name)&&Number.isInteger(m.refIndex)&&Ln(m.file)&&Ln(m.thumb)&&xs(m.styles)&&Ln(m.color)&&xs(m.splitItemIds)),[])]),a=r===si?r:r.map(_=>({..._,station:of(_)})),l=Yc({allGarments:a},n),u=new Map(l.map(_=>[_.id,_])),h=c.filter(_=>!u.has(_.id)),d=new Map(h.map(_=>[_.id,_])),f=o.map((_,m)=>({..._,previewIds:_.previewIds.map((p,y)=>u.has(p)?p:rf[m%12].previewIds[y]),lookbookIds:(_.lookbookIds??[]).filter(p=>d.has(p)).slice(0,3)})),g=new Map(a.map(_=>[_.id,_]));return{garments:l,allGarments:a,allItems:g,themes:f,items:u,lookbooks:h,lookbookMap:d,poolMode:n}}var $n=i=>mt(i,"bean",36),W0=["\u9AD8\u5B9A\u76F4\u552E","\u9053\u5177","\u80CC\u666F","\u793C\u7269","\u73B0\u91D1"],X0=["\u6BCF\u65E5","\u5728\u7EBF\u65F6\u957F","\u4EFB\u52A1"],$0=["bean","board","wheel","gift","cash"],q0=["clock","gift","board"];function cf(i,e,t,n,s,r,o=""){return wt(i,`<nav>${e.map((c,a)=>le(s+":"+a,Ie(t[a],46)+c,n===a?"pink":"")).join("")}</nav><section class="page">${r}</section>${o}`,"club")}var uf=(i,e)=>`<div class="ribbonTitle">${i}<div>${ds(e,"bean")}</div></div>`;function hf(i){let{state:e,ui:t,draw:n,open:s,modal:r,pay:o,editor:c,audio:a}=i,{player:l,commerce:u,session:h,catalog:{allItems:d,allGarments:f,lookbooks:g,lookbookMap:_}}=e,m=()=>oa(l),p=(F=0)=>{t.tab=+F,r("shop")},y=(F=0)=>{t.reward=+F,r("gift")};function E(){let F=_.get("rr43_11")??d.get("g19");return`<div class="vipPage">
   <div class="showcase"><div>${Ie("crown",56)} VIP \u5C0A\u4EAB\u5178\u85CF</div>${F?Mt(F,!0)+"<small>\u2726 \u68A6\u5E7B\u9AD8\u5B9A\u793C\u670D \u2726</small>":"<small>\u672C\u671F\u5DF2\u552E\u7F44</small>"}</div>
   <div class="features"><h2>${Ie("crown",60)} \u8D35\u5BBE\u4E13\u4EAB\u7279\u6743</h2>
   ${["\u8FDB\u5165 VIP \u5C55\u5385\uFF0C\u9009\u8D2D\u9650\u5B9A\u5355\u54C1","\u5168\u5E97\u5546\u54C1\u4EAB\u53D7 10% \u6298\u6263","\u7559\u8D27\u9501\u5355\uFF0C\u4FDD\u7559\u81F3\u4E0B\u6B21\u4E0A\u65B0","\u6BCF\u65E5\u9886\u53D6 750 \u73B0\u91D1","\u7ED3\u7B97\u73B0\u91D1\u989D\u5916 +25%","VIP \u4E13\u5C5E\u94ED\u724C\u4E0E 5 \u4E2A\u989D\u5916\u753B\u518C\u680F\u4F4D"].map((te,fe)=>`<div>${Ie(["shop","cash","lock","gift","cup","album"][fe],43)} ${te}</div>`).join("")}
   ${l.vip?le("open:vip_lounge","\u8FDB\u5165 VIP \u5C55\u5385","green"):le("activate",$n(qt.vip)+" \u5F00\u901A VIP","green")}</div></div>`}function w(F){if(!F){let fe=e.store.stock.shelves.paid_corner;return uf("\u672C\u671F\u9AD8\u5B9A\u63A8\u8350",l)+'<div class="coutureGrid">'+fe.map(W=>{let de=d.get(W);return le("find:"+W,Mt(de)+"<strong>"+lt(de.name)+"</strong>"+$n(u.price(de)))}).join("")+(fe.length?"":"<p>\u672C\u671F\u5DF2\u552E\u7F44</p>")+"</div>"}let te=uf(["","\u5B9E\u7528\u9053\u5177","\u7A7F\u642D\u677F\u80CC\u666F","\u4EBA\u6C14\u793C\u7269","\u65F6\u5C1A\u73B0\u91D1\u5305"][F],l);return F===1?te+`<div class="passes">${Object.entries(wi).map(([fe,[W,de,B,D]])=>`<div>${Ie(D,54)}<div>${W}<small>${B}</small></div>${le("pass:"+fe,l.passes[fe]?"\u2713 \u5DF2\u5F00\u901A":$n(de),l.passes[fe]?"":"green")}</div>`).join("")}</div>`:F===4?te+`<div class="cashLine">\u73B0\u91D1\u4F59\u989D\u3000${mt(l.cash)}</div><div class="packs">${Xs.map(([fe,W,de],B)=>le("exchange:"+B,`<em class="btn ${B?"pink":"gold"}">${de}</em>${ya(B)}<b>${Vt(fe)}</b><span class="btn green">${$n(W)}</span>`,"pack")).join("")}</div>`:F===2?te+`<div class="bgGrid">${$s.slice(4).map((fe,W)=>le("paper:"+(W+4),xa(W+4)+fe+(l.vip||l.passes["bg"+(W+4)]?'<span class="bgStatus">'+((e.phase==="edit"?e.run.board.bg:l.background)===W+4?"\u4F7F\u7528\u4E2D":"\u5DF2\u62E5\u6709")+"</span>":'<span class="btn green">'+$n(fs[W+4])+"</span>"))).join("")}</div>`:te+`<div class="presents">${Dc.map(([fe,W,de,B],D)=>le("send:"+D,`<b>${W}</b>${fe}<small>\u4EBA\u6C14 +${Vt(B)}</small><span class="btn green">${D>1?$n(de):D===0?"\u6BCF\u65E5\u514D\u8D39":mt(de)}</span>`)).join("")}</div><p>\u9001\u7ED9\u672C\u573A\u9020\u578B\u5E08\uFF0C\u4E3A\u81EA\u5DF1\u7D2F\u79EF\u4EBA\u6C14\u3002\u91D1\u8C46\u793C\u7269\u9644\u5E26\u5168\u5C4F\u64AD\u62A5\u3002</p>`}function b(F){let te=ps(),fe=Bc(l,te),W=l.lastDay===te;if(F===1){let de=da.reduce((B,[,D])=>B+D,0);return`<div class="ribbonTitle">\u5728\u7EBF\u65F6\u957F</div><div class="timeRewards">
        <aside>${Ie("gift",146)}<strong data-elapsed></strong>\u5DF2\u5728\u7EBF
        <small>\u5168\u90E8\u5956\u52B1</small><b>+${Vt(de)} \u73B0\u91D1</b></aside>
        <section>${da.map(([B,D],Q)=>{let me=h.taken["time"+Q];return le("claim:time"+Q,`<span>${B} \u5206\u949F</span><strong>${Ie(Q===11?"gift":"cash",42)} +${D}</strong>
          <small data-online="${B*60}">${me?"\u2713 \u5DF2\u9886\u53D6":"\u8FDB\u884C\u4E2D"}</small>`,me?"taken":"")}).join("")}</section></div>
        <div class="hourTrack"><i></i><b></b></div>`}return F===2?'<div class="ribbonTitle">\u672C\u5C40\u4EFB\u52A1</div><div class="missions">'+Oc.map(([de,B,D,Q],me)=>{let Se="task"+me,_e=h[B]>=D;return`<div>${Ie("board",61)}<div>${de}<small>${Math.min(h[B],D)} / ${D}</small></div>+${mt(Q)}${le("claim:"+Se,h.taken[Se]?"\u5DF2\u9886\u53D6":_e?"\u9886\u53D6":"\u8FDB\u884C\u4E2D",_e&&!h.taken[Se]?"green":"")}</div>`}).join("")+"</div>":`<div class="ribbonTitle">${Ie("gift",52)} \u8FDE\u7EED\u7B7E\u5230 7 \u5929</div>
  <div class="days">${Uc.map((de,B)=>`<div class="${B===fe?"currentDay":""}"><div>\u7B2C ${B+1} \u5929</div>
   ${ya([0,1,2,2,3,3,4][B])}
   <small>\u65F6\u5C1A\u73B0\u91D1</small>
   <b>+${Vt(de)}</b>${B<fe||B===fe&&W?"<em>\u2713</em>":""}</div>`).join("")}</div>
   ${le("claim:daily",W?"\u4ECA\u65E5\u5DF2\u9886\u53D6":Ie("gift",43)+" \u9886\u53D6","green claimDay")}
   <div class="extras">${le("claim:group",Ie("heart",43)+" \u5173\u6CE8 / \u8BA2\u9605 / \u70B9\u8D5E\u4F5C\u8005 "+(l.group?"\u5DF2\u9886\u53D6":"+"+mt(250,"cash",37)),"pink")}${le("claim:vip",Ie("crown",49)+" VIP \u6BCF\u65E5 "+(l.vipDay===te?"\u5DF2\u9886\u53D6":"+"+mt(750,"cash",37)),"gold")}</div>`}function M(F=!1){let te=!!t.private,fe=(W,de,B)=>le("privacy:"+Number(W),Ie(B,37)+de,te===W?"pink":"");return wt("\u6211\u7684\u9020\u578B\u4E66",`<header class="bookBar">
       <strong>${Ie("album",42)} ${l.album.length} / ${m()} \u9020\u578B</strong>
       ${fe(!1,"\u516C\u5F00","eye")}${fe(!0,"\u79C1\u4EBA","lock")}
       <b>\u2661 ${l.album.reduce((W,de)=>W+(de.likes||0),0)}</b>
       ${l.holds.size?le("holds","\u6211\u7684\u7559\u8D27 \xB7 "+l.holds.size,"gold"):""}
       ${le("slots",Ie("album",40)+"\u66F4\u591A\u680F\u4F4D","green")}
      </header><div class="books">
        ${le("board",'<span><i class="btn pink">'+Ie("plus",45)+"</i></span>\u5168\u65B0\u9020\u578B","newLook")}
        ${l.album.map((W,de)=>!!W.private===te?le("read:"+de,Pn(W.board,!1,!0)+lt(W.title)):"").join("")}
      </div>
      ${F?`<section class="expandAlbum" role="dialog" aria-label="\u6269\u5C55\u753B\u518C"><h2>\u6269\u5C55\u753B\u518C</h2>
        <p>\u6C38\u4E45\u589E\u52A0 5 \u4E2A\u9020\u578B\u680F\u4F4D\uFF0C\u5F53\u524D\u5171 ${m()} \u4E2A\u3002</p>
        ${le("album","\u53D6\u6D88")}${le("addSlots",$n(qt.slots)+" \u786E\u8BA4\u6269\u5C55","green")}</section>`:""}`,"library"+(F?" expanding":""))}function x(){return wt("\u670D\u52A1\u5668",`<div class="serverCards">${Object.entries(In).map(([F,te])=>{let fe=l.mode===F,W=F==="pro"&&Si(l)<15;return`<section><h2><i>${Ie(te.icon,65)}</i>${te.name}</h2>
      <p>${te.desc}</p><strong>${fe?"\u5F53\u524D\u6240\u5728 \xB7 ":""}${Vt(te.online)} \u4EBA\u5728\u7EBF</strong>
      ${le("mode:"+F,W?Ie("lock",39)+" Lv.15 \u89E3\u9501":fe?"\u2713 \u5F53\u524D\u6240\u5728":"\u5207\u6362\u8D5B\u573A",W?"locked":fe?"green":"pink")}</section>`}).join("")}</div>`,"servers")}let S={tab:"items",wave:"all",cat:"all",page:0},C={common:"\u666E\u901A",rare:"\u7A00\u6709",epic:"\u53F2\u8BD7",couture:"\u9AD8\u5B9A"},A="\u5168\u90E8 \u4E0A\u88C5 \u534A\u88D9 \u88E4\u88C5 \u8FDE\u8863\u88D9 \u5916\u5957 \u978B\u5C65 \u5305\u888B \u73E0\u5B9D \u914D\u9970 \u7F8E\u5986".split(" "),L=F=>l.owned.has(F.id);function O(F,te=!1){let fe=L(F)?"\u5DF2\u62E5\u6709":te?"\u5F85\u6DD8\u8D27":"\u672A\u89E3\u9501",W=ii[Ht.indexOf(F.station)];return le("find:"+F.id,Mt(F)+`<div><b>${C[F.rarity]}</b> \xB7 ${fe}</div><small>${lt(F.name)}</small><span>${W}</span>`,"itemCard "+F.rarity+(F.name.length>16?" longName":"")+(L(F)?" collected":""),F.name)}function N(F){return le("look:"+F.id,Mt(F)+"<small>"+lt(F.name)+"</small>","inspiration")}function H(){let F=_.get(t.lookId),te=[...new Set([...F.splitItemIds,...F.nativeItemIds??[]])].map(fe=>d.get(fe)).filter(Boolean);return wt(F.name,`<div class="outfit">
      <div>${Mt(F,!0)}<strong>${F.styles.slice(0,3).map(lt).join(" \xB7 ")}</strong></div>
      <section><div class="partsTitle">\u5173\u8054\u5355\u54C1\u3000${te.length} \u4EF6\u3000\xB7\u3000\u5DF2\u62E5\u6709 ${te.filter(L).length}</div>
      <div class="parts">${te.map(fe=>O(fe,!0)).join("")||"<p>\u8FD9\u5957\u7A7F\u642D\u4EC5\u4F9B\u7075\u611F\u53C2\u8003\uFF0C\u6682\u65E0\u5173\u8054\u5355\u54C1\u3002</p>"}</div></section>
    </div>${le("discover","\u8FD4\u56DE\u56FE\u9274","pink")}`,"lookDetail")}function J(){let{tab:F,wave:te,cat:fe}=S,W=F==="looks",de=f.filter(L).length,B=W?g:f.filter(Ke=>(te==="all"||te==="s1"==(Ke.releaseWave==="S1_LAUNCH"))&&(fe==="all"||Ke.category===fe)),D=W?12:24,Q=Math.max(1,Math.ceil(B.length/D)),me=S.page=Math.max(0,Math.min(Q-1,S.page)),Se=B.slice(me*D,(me+1)*D),_e=`<nav class="discoveryTabs">
      ${le("catalogTab:items",Ie("wardrobe",37)+"\u5355\u54C1\u56FE\u9274\uFF08"+Vt(f.length)+"\uFF09",W?"":"pink")}
      ${le("catalogTab:looks",Ie("album",37)+"\u7A7F\u642D\u7075\u611F\uFF08"+g.length+" \u5957\uFF09",W?"pink":"")}
      <strong>\u5DF2\u62E5\u6709 ${Vt(de)}\u3000\xB7\u3000\u672A\u89E3\u9501 ${Vt(f.length-de)}</strong>
      <progress value="${de}" max="${f.length}"></progress></nav>`,Ce=`<div class="waves">${[["all","\u5168\u90E8 "+Vt(f.length)],["s1","\u7ECF\u5178\u5E38\u9A7B"],["reserve","\u5178\u85CF\u6269\u5145"]].slice(0,f.length<480?1:3).map(([Ke,q])=>le("wave:"+Ke,q,te===Ke?"pink":"")).join("")}
      <span>\u6536\u96C6\u5956\u52B1</span>${Fc.filter(Ke=>Ke<=f.length).map(Ke=>le("claim:goal"+Ke,Ie(l.redeemed["goal"+Ke]?"chestOpen":"chest",36)+Ke+" \u4EF6"+(l.redeemed["goal"+Ke]?" \u2713":""),de>=Ke&&!l.redeemed["goal"+Ke]?"green readyChest":"","\u9886\u53D6 "+Ke*10+" \u73B0\u91D1")).join("")}</div>
      <nav class="catList">${["all",...$c].map((Ke,q)=>le("catalogCat:"+Ke,A[q],fe===Ke?"pink":"")).join("")}</nav>`,Ee=`<footer class="pager">\u5171 ${Vt(B.length)} ${W?"\u5957":"\u4EF6"}
      ${le("turn:0","\u9996\u9875")} ${le("turn:"+(me-1),"\u4E0A\u4E00\u9875")}<b>${me+1} / ${Q}</b>
      ${le("turn:"+(me+1),"\u4E0B\u4E00\u9875")} ${le("turn:"+(Q-1),"\u672B\u9875")}</footer>`,qe=[0,1].map(Ke=>g[(me*2+Ke+(Ke?28:6))%g.length]).filter(Boolean),it=W?'<div class="inspirations">'+Se.map(N).join("")+"</div>":Ce+`<div class="catalogSpread"><div class="discovery">${Se.map(Ke=>O(Ke)).join("")||"<p>\u6682\u65E0\u8BE5\u7C7B\u5355\u54C1</p>"}</div>
      <aside><b>\u2726\u3000\u7075\u611F\u7CBE\u9009\u3000\u2726</b>${qe.map(N).join("")}${le("catalogTab:looks","\u5168\u90E8\u7A7F\u642D \u203A","gold")}</aside></div>`;return wt("\u56FE\u9274",_e+it+Ee,"catalogView")}function Y(F,te){S[F]=te,F!=="page"&&(S.page=0),r("discover")}function X(F){let te=ms.map((fe,W)=>({name:fe,i:W,value:F?W?[0,1890,3588,977,2286,680][W]:l.popularity:W?l.scores[fe]||0:l.stars})).sort((fe,W)=>W.value-fe.value);return wt("\u6392\u884C\u699C",`<div class="summary">${le("rankTab:0","\u672C\u670D\u9B45\u529B\u661F\u699C",F?"":"pink")}${le("rankTab:1","\u5168\u670D\u4EBA\u6C14\u699C",F?"pink":"")}</div><div class="leaders">${te.map(({name:fe,i:W,value:de},B)=>`<div>${["\u{1F947}","\u{1F948}","\u{1F949}"][B]||B+1}\u3000${Jr[W]}\u3000${fe}${!W&&l.vip?" \xB7 VIP":""}<b>${F?"\u2665":"\u2605"} ${Vt(de)}</b></div>`).join("")}</div><small>\u79BB\u7EBF\u6A21\u62DF\u699C \xB7 ${F?"\u8D60\u9001\u793C\u7269\u63D0\u5347\u4EBA\u6C14":"\u53C2\u8D5B\u8D62\u53D6\u9B45\u529B\u661F"}</small>`)}function se(F){switch(F){case"albumFull":return wt("\u753B\u518C\u5DF2\u6EE1","<p>\u53EF\u8FD4\u56DE\u7EE7\u7EED\u7F16\u8F91\uFF0C\u6216\u653E\u5F03\u672C\u6B21\u521B\u4F5C\u3002</p>"+le("continue","\u653E\u5F03\u521B\u4F5C"));case"info":return wt(e.lastTheme.name,`<div class="summary">${e.lastTheme.keywords.map(lt).join(" \xB7 ")}</div><p>${lt(e.lastTheme.hint)}</p>${le("close","\u77E5\u9053\u4E86","pink")}`);case"colors":return wt("\u9009\u62E9\u989C\u8272",'<div class="colorBox">'+c.colors()+"</div>");case"capacity":return wt("30 \u683C\u5927\u7A7F\u642D\u677F","<p>\u6C38\u4E45\u6269\u5145\u81F3 30 \u4EF6\uFF0C\u4FDD\u7559\u5F53\u524D\u642D\u914D\uFF0C\u7EE7\u7EED\u6DFB\u52A0\u5355\u54C1\u3002</p>"+le("pass:large",$n(wi.large[1])+" \u5F00\u901A","green"));case"trial":return wt("\u4FDD\u7559\u8BD5\u7528\u67D3\u8272\uFF1F","<p>\u89E3\u9501\u67D3\u8272\u5957\u88C5\u5373\u53EF\u6C38\u4E45\u4FDD\u7559\uFF0C\u4E5F\u53EF\u4EE5\u8FD8\u539F\u539F\u8272\u540E\u7EE7\u7EED\u3002</p>"+le("strip","\u6E05\u9664\u8BD5\u67D3\u5E76\u7EE7\u7EED")+le("pass:dye",$n(wi.dye[1])+" \u89E3\u9501\u5E76\u7EE7\u7EED","green"));case"unlockBg":return wt($s[t.background],xa(t.background)+le("vip","\u5F00\u901A VIP","gold")+le("paper:"+t.background,$n(fs[t.background])+" \u89E3\u9501\u80CC\u666F","green"));case"vip":return wt("\u8D35\u5BBE VIP \u4E13\u4EAB\u7279\u6743",E(),"vipOnly");case"cheer":return wt("\u9001\u7ED9 "+e.run.entries[e.run.page].name,w(3),"cheerPanel");case"shop":return cf("\u65D7\u8230\u5546\u5E97",W0,$0,t.tab??0,"tab",w(t.tab??0));case"gift":return cf("\u5956\u52B1",X0,q0,t.reward,"rewards",b(t.reward));case"bean":return wt(t.gap?"\u91D1\u8C46\u4E0D\u8DB3":"\u91D1\u8C46\u4F59\u989D",`<div class="summary">${$n(l.bean)} \u91D1\u8C46</div>
        <p>${t.gap?"\u8FD8\u5DEE "+t.gap+" \u91D1\u8C46\u3002":""}\u5F53\u524D\u4E3A\u6F14\u793A\u94B1\u5305\uFF0C\u53EF\u8BD5\u8D2D\u5546\u54C1\uFF0C\u4E0D\u6D89\u53CA\u771F\u5B9E\u4ED8\u6B3E\u3002</p>${le("close","\u77E5\u9053\u4E86","pink")}`);case"servers":return x();case"slots":return M(!0);case"zoom":{let te=l.top3Looks[t.zoom];return wt(["\u51A0\u519B","\u4E9A\u519B","\u5B63\u519B"][t.zoom]+" \xB7 "+lt(te.name),'<div class="enlarged">'+Pn(te.board,!1,!0)+"</div>"+[1,0,2].map(fe=>le("zoom:"+fe,["\u51A0\u519B","\u4E9A\u519B","\u5B63\u519B"][fe],t.zoom===fe?"gold":"")).join(""))}case"album":return M();case"read":case"removeLook":{let te=l.album[t.look];return wt(F==="read"?te.title:"\u786E\u5B9A\u79FB\u9664\u8FD9\u5F20\u9020\u578B\uFF1F",`<div class="readLook">${Pn(te.board,!1,!0)}</div>${le("album","\u8FD4\u56DE\u753B\u518C")}${le("visibility",te.private?"\u8BBE\u4E3A\u516C\u5F00":"\u8BBE\u4E3A\u79C1\u4EBA","gold")}${le("remix","\u7F16\u8F91\u9020\u578B","pink")}${le(F==="read"?"removeLook":"erase",F==="read"?"\u79FB\u9664":"\u786E\u8BA4\u79FB\u9664")}`)}case"lookDetail":return H();case"discover":return J();case"rank":return X(0);case"popular":return X(1);case"settings":case"more":return wt("\u66F4\u591A\u4E0E\u8BBE\u7F6E",`<div class="level"><b>${Ie("cup",56)} \u7B49\u7EA7 Lv.${Si(l)}</b><span>\u7ECF\u9A8C ${l.xp%250} / 250</span>
          <progress value="${l.xp%250}" max="250"></progress>
          <p>\u8FBE\u5230 Lv.15 \u89E3\u9501\u300C\u4E13\u4E1A\u7248\u300D\u8D5B\u573A \xB7 6 \u5206\u949F / 1.5\xD7 \u73B0\u91D1 / 20 \u4EF6\u5BB9\u91CF</p>
          <small>\u6BCF\u8F6E\u53C2\u8D5B +50 \u7ECF\u9A8C\uFF0C\u6BCF\u6B21\u5347\u7EA7\u8D60\u9001 ${aa} \u73B0\u91D1</small></div>
          <div class="settingsGrid">${[["music","\u80CC\u666F\u97F3\u4E50"],["effects","\u4EA4\u4E92\u97F3\u6548"]].map(([te,fe])=>le("setting:"+te,fe+"\u3000"+(l.settings[te]?"\u5F00":"\u5173"),l.settings[te]?"green":"")).join("")}
          ${l.mode==="free"?le("servers","\u5207\u6362\u8D5B\u573A","pink"):le("toggle",l.joined?"\u53D6\u6D88\u62A5\u540D":"\u62A5\u540D\u4E0B\u8F6E","pink")}</div>
          <input id="coupon" placeholder="\u8F93\u5165\u5151\u6362\u7801" maxlength="24">${le("redeem","\u5151\u6362","green")}`,"settingsPanel");default:return null}}function $(F){if(F==="vip"&&!l.vip)return r("vip");let te=Dd(e,F);te?(a.fx("buy"),n(),ut("\u5DF2\u9886\u53D6\u3000+"+mt(te))):ut("\u5C1A\u672A\u8FBE\u6210\u6216\u5DF2\u7ECF\u9886\u53D6")}return{handlers:{shop:()=>p(),tab:p,gift:()=>y(),rewards:y,claim:$,mode:F=>{if(F==="pro"&&Si(l)<15)return ut("\u8FBE\u5230 Lv.15 \u5373\u53EF\u8FDB\u5165\u4E13\u4E1A\u7248");e.switchMode(F,Date.now()/1e3)?ut("\u5DF2\u5207\u6362\u81F3"+In[F].name):r(null)},privacy:F=>{t.private=!!+F,r("album")},visibility:()=>{let F=l.album[t.look];t.private=F.private=!F.private,e.save(),r("read")},addSlots:()=>o(()=>u.spend(qt.slots,()=>l.slots+=5,"bean","album.slots"),()=>{e.modal="album",n(),ut("\u5DF2\u589E\u52A0 5 \u4E2A\u9020\u578B\u680F\u4F4D")}),pass:F=>{if(l.passes[F])return ut("\u5DF2\u62E5\u6709\u6B64\u9053\u5177");let te=e.modal==="trial";o(()=>u.spend(wi[F][1],()=>l.passes[F]=!0,"bean","pass."+F),()=>{if(a.fx("buy"),te)return i.finish();let fe=e.modal==="capacity"&&F==="large"&&d.get(t.pendingLayer);if(t.pendingLayer=null,e.modal!=="shop"&&(e.modal=null),fe)return c.add(fe);n(),ut("\u5DF2\u5F00\u901A \xB7 "+wi[F][0])})},paper:F=>{let te=+F,fe=()=>{l.background=te,e.save(),e.phase==="edit"?c.changeBg(te):n()};if(l.vip||l.passes["bg"+F])return fe();o(()=>u.spend(fs[te],()=>l.passes["bg"+F]=!0,"bean","bg."+F),()=>{a.fx("buy"),fe(),ut("\u5DF2\u89E3\u9501 \xB7 "+$s[te])})},send:F=>{let[te,fe,W,de]=Dc[F],B=ps();if(+F==0&&l.roseDay===B)return ut("\u4ECA\u5929\u5DF2\u8D60\u9001\u514D\u8D39\u73AB\u7470");o(()=>u.spend(W,()=>{l.popularity+=de,+F||(l.roseDay=B)},+F>1?"bean":"cash","gift."+F),()=>{e.modal==="cheer"?r(null):n(),a.fx("cheer");let D=e.phase==="review"?"\u9001\u7ED9"+e.run.entries[e.run.page].name:"\u9001\u51FA";ut(`<span class="broadcast">${fe}\u3000${D}\u300C${te}\u300D\u3000\u4EBA\u6C14 +${Vt(de)}\u3000${fe}</span>`)})},redeem:()=>{let F=ot("#coupon").value.trim().toUpperCase();if(!["THRIFT888","SUGAR2026"].includes(F))return ut("\u5151\u6362\u7801\u65E0\u6548");$(F)},setting:F=>{l.settings[F]=!l.settings[F],a.sync(),e.save(),i.debugBar(),n()},read:F=>{t.look=+F,r("read")},erase:()=>{l.album.splice(t.look,1),e.save(),r("album")},remix:()=>i.practice(l.album[t.look]),catalogTab:F=>Y("tab",F),wave:F=>Y("wave",F),catalogCat:F=>Y("cat",F),turn:F=>Y("page",Number(F)),look:F=>{t.lookId=F,r("lookDetail")},find:F=>{if(l.owned.has(F)){t.inspectBack=e.modal,t.id=F,r("inspect");return}let te=d.get(F).station;l.stock.shelves[te].includes(F)?s(te,F):ut("\u6682\u672A\u5230\u8D27\uFF0C\u8BF7\u7B49\u4E0B\u6B21\u4E0A\u65B0")},rankTab:F=>r(+F?"popular":"rank"),saveLook:()=>{let F=e.run;if(!F||F.saved||!F.practice&&(!F.me||e.phase!=="result"))return;if(!F.board.layers.length)return ut("\u8BF7\u5148\u4E3A\u9020\u578B\u6DFB\u52A0\u5355\u54C1");if(!F.editing&&l.album.length>=m())return ut("\u753B\u518C\u5DF2\u6EE1\uFF0C\u8BF7\u5148\u79FB\u9664\u65E7\u9020\u578B");let te=structuredClone(F.practice?F.board:F.me.board);F.editing?F.editing.board=te:(F.practice||(t.private=!1),l.album.unshift({title:F.practice?"\u81EA\u7531\u642D\u914D "+(l.album.length+1):e.lastTheme.name,theme:e.lastTheme.id,board:te,private:!!t.private})),F.saved=!0;let fe=e.save();n(),ut(fe?"\u5DF2\u4FDD\u5B58\u81F3\u6211\u7684\u9020\u578B\u4E66":"\u5B58\u50A8\u4E0D\u53EF\u7528\uFF0C\u4EC5\u672C\u6B21\u4F1A\u8BDD\u53EF\u67E5\u770B")}},dialog:se}}var df=[[53,57,60,64,67],[52,55,59,62,67],[50,53,57,60,64],[48,53,55,58,62],[53,57,60,64,69],[52,55,59,62,65],[50,53,57,60,65],[48,52,55,59,62]],Y0=[[69,67],[64,62],[65,69],[67,62],[72,69],[67,65],[64,60],[62,64]];function ff(i){let e,t,n,s,r,o=0;function c(){e&&(t.gain.setTargetAtTime(i.music?.31:0,e.currentTime,.03),n.gain.setTargetAtTime(i.effects?.55:0,e.currentTime,.02))}function a(){if(window.AudioContext){if(!e){e=new AudioContext;let g=e.createBiquadFilter(),_=e.createDynamicsCompressor();g.type="lowpass",g.frequency.value=1390,g.Q.value=.36,g.connect(_).connect(e.destination),t=e.createGain(),n=e.createGain(),t.connect(g),n.connect(g),s=e.createBuffer(1,e.sampleRate,e.sampleRate);let m=s.getChannelData(0);for(let p=0;p<m.length;p++)m[p]=Math.random()*2-1;r=e.currentTime+.08,c(),d(),setInterval(d,180)}e.state==="suspended"&&e.resume()}}for(let g of["pointerdown","keydown"])window.addEventListener(g,a,{capture:!0});document.addEventListener("visibilitychange",()=>{document.hidden?e==null||e.suspend():e==null||e.resume()});function l(g,_,m,p,y,E=.022){let w=e.createGain();w.gain.setValueAtTime(0,m),w.gain.linearRampToValueAtTime(p,m+E),w.gain.exponentialRampToValueAtTime(1e-4,m+y),g.connect(w).connect(_),g.start(m),g.stop(m+y+.03)}function u(g,_,m,p,y){let E=440*2**((g-69)/12);for(let[w,b,M]of[[1,1,1],[2.003,.19,.43],[3.01,.05,.22]]){let x=e.createOscillator();x.frequency.value=E*w,l(x,y,_,m*b,p*M)}}function h(g,_,m){let p=e.createBufferSource();p.buffer=s,l(p,m,g,_,.32,.056)}function d(){if(r<e.currentTime&&(r=e.currentTime+.05),r>e.currentTime+.45)return;let g=60/76,_=o++%8;if(i.music){df[_].forEach((m,p)=>u(m,r+p*.021,p?.083:.155,3.5,t)),u(df[_][0],r+g*2.04,.092,1.87,t),Y0[_].forEach((m,p)=>u(m,r+g*(1.56+p*1.27),.085,1.95,t));for(let m of[1.01,3.02])h(r+g*m,.048,t)}r+=4*g}function f(g,_){if(!e||!i.effects)return;let m=e.currentTime+.008;(g==="cloth"||g==="lid")&&(h(m,.26,n),h(m+.104,.18,n));let p={buy:[60,64,69],dye:[62,67,71],lid:[48,55],rate:[[53,57,60,64,67][_-1]],cheer:[53,57,60,64,67,72],tap:[57]}[g];p==null||p.forEach((y,E)=>u(y,m+E*.073,g==="tap"?.057:.153,g==="cheer"?2.35:g==="tap"?.17:.86,n))}return{fx:f,sync:c,get context(){return e}}}var pf=10,Z0=1.2,_s=5.98;function mf(i,e,t){let{player:n,catalog:s}=i;function r(d,f,g=0){Object.assign(i,{phase:d,modal:null,station:null,selected:null,end:f+g}),i.onChange("phase")}function o(d,f,g=!1,_={layers:[],bg:n.background}){n.starter||(Nd(n,s.allItems,["g03","g05","g09","g10","g14","g15","g13","g75"]),n.starter=!0,i.save()),i.lastTheme=d,i.run={board:structuredClone(_),practice:g,page:0,ratings:{},watch:0,saved:!1},r("edit",f,g?1/0:In[n.mode].seconds),i.onBoard(d)}function c(d){if(i.phase!=="edit")return;let f=i.run;if(!n.passes.dye)for(let g of f.board.layers)g.hue=0;if(f.practice)return u(d);f.entries=[{name:ms[0],board:structuredClone(f.board)},...Vd(s,i.lastTheme,e)],r("loading",d,Z0)}function a(d){let f=i.run;return i.phase!=="review"||!f.page||!Number.isInteger(d)||d<1||d>5?!1:(f.ratings[f.page]||i.session.votes++,f.ratings[f.page]=d,!0)}function l(d){if(i.phase!=="review")return;let f=i.run;if(f.page){f.page=(f.page+1)%f.entries.length,f.watch+=25,r("review",d,pf);return}f.rows=Hd(f.entries,f.ratings,s.allItems,i.lastTheme,n,f.watch),f.me=f.rows.find(p=>!p.i);let g=Si(n);n.xp+=50,f.levelBonus=(Si(n)-g)*aa,f.payout=f.me.total+f.levelBonus,n.cash+=f.payout,n.top3Looks=structuredClone(f.rows.slice(0,3).map(({name:p,board:y,stars:E})=>({name:p,board:y,stars:E}))),n.stars+=f.me.stars,i.session.rounds++;for(let p of f.rows)p.i&&(n.scores[p.name]=(n.scores[p.name]||0)+p.stars);let{name:_,board:m}=f.rows[0];n.champion={name:_,board:m,ids:m.layers.map(p=>p.id)},i.save(),i.onChange("champion"),r("podium",d,_s)}function u(d){i.run=null,r("lobby",d,n.mode==="free"?1/0:t)}function h(d){i.phase==="edit"&&!i.run.practice?c(d):i.phase==="loading"?(i.run.page=1,r("review",d,pf)):i.phase==="review"?l(d):i.phase==="podium"&&r("result",d)}return{begin:o,submit:c,rate:a,nextPage:l,leave:u,advance:h}}var Ks=i=>i.category==="dresses"?0:i.category==="jewelry"?2:i.category==="shoes"?4:i.category==="beauty"||/发箍|头花|发饰|发夹|发带|发圈|发卡/.test(i.name)?5:["bags","extras"].includes(i.category)?3:1,Zc=i=>[0,0,1,1,2,3][Ks(i)],Ma=(i,e,t)=>e.filter((n,s)=>(i.garments===si?[0,0,1,1,2,3][s]:Zc(i.items.get(n)))===t),va=600;function ba(i,e=Math.random){let t=i.slice();for(let n=t.length-1;n>0;n--){let s=Math.floor(e()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t}function K0(i,e){let t=2166136261;for(let n of i){let s=n.id+"@"+n.station+",";for(let r=0;r<s.length;r++)t=Math.imul(t^s.charCodeAt(r),16777619)}return"m4b/"+e+"/"+i.length+"/"+(t>>>0).toString(36)}function gf(i,e,t,n=Math.random,s={}){let{items:r}=i,o,c,a=s.theme,l=e.stock,u={shelves:{},versions:{},next:t+va};function h(b){let M=Yc(i,b);if(M!==i.garments){i.allGarments??(i.allGarments=i.garments),i.garments=M,r.clear();for(let x of M)r.set(x.id,x)}if(i.poolMode=b,c=K0(M,b),o=Object.fromEntries(Ht.map(x=>[x,M.filter(S=>S.station===x)])),M===si)for(let x of Ht){let S=o[x];for(let C of M){if(S.length>=6)break;!C.vipOnly&&!C.paidCorner&&!S.includes(C)&&x!=="paid_corner"&&S.push(C)}}u.stamp=c,u.poolMode=b}h(s.poolMode??i.poolMode??"all");let d=(l==null?void 0:l.stamp)===c&&Number.isFinite(l.next)&&Ht.every(b=>{var x,S;let M=(x=l.shelves)==null?void 0:x[b];return Number.isSafeInteger((S=l.versions)==null?void 0:S[b])&&Array.isArray(M)&&M.length<=6&&new Set(M).size===M.length&&M.every(C=>o[b].includes(r.get(C)))});d?Object.assign(u,l):e.holds.clear(),e.stock=u;function f(){let b=a??s.currentTheme??i.currentTheme??s.upcomingTheme??i.upcomingTheme,M=typeof b=="function"?b():b;return typeof M=="string"?i.themes.find(x=>x.id===M):M}function g(b,M){var L;if(M<=0||!b.length)return[];let x=ba(b,n);if(!((L=e.passes)!=null&&L.lucky)||M>=x.length)return x.slice(0,M);let S=O=>["rare","epic","couture"].includes(O.rarity),C=x.filter(S),A=Math.min(M,C.length,Math.floor(2*M*C.length/x.length+n()));return ba([...C.slice(0,A),...x.filter(O=>!S(O)).slice(0,M-A)],n)}function _(b,M,x,S=1){let C=u.versions[b]=(u.versions[b]||0)+S,A=new Set;for(let[Y,X]of e.holds)X.station===b&&(X.until<C||e.owned.has(Y)||!o[b].includes(r.get(Y))?e.holds.delete(Y):A.size<6&&A.add(Y));let L=Math.min(o[b].length,Math.max(M,A.size)),O=o[b].filter(Y=>!A.has(Y.id)&&!e.owned.has(Y.id)),N=new Set(u.shelves[b]),H=(Y,X)=>{for(let se of g(Y,Math.min(X,L-A.size)))A.add(se.id)};if(b==="vip_lounge"&&i.garments!==si){for(let Y of[0,2,4,5,1,3]){if(A.size>=6||[...A].some($=>Ks(r.get($))===Y))continue;let X=$=>Ks($)===Y,se=O.filter($=>X($)&&!N.has($.id));for(let $ of[se.filter(ie=>qc(ie,x)),se,O.filter(X),o[b].filter(X)])if($.length){A.add(g($,1)[0].id);break}}u.shelves[b]=[...A].sort((Y,X)=>Ks(r.get(Y))-Ks(r.get(X)));return}if(x){let Y=O.filter($=>qc($,x)),X=L===6?3:n()<.5?2:3,se=Y.filter($=>!N.has($.id));H(se.length>=X?se:Y,X)}let J=b==="jewelry_case"?[Y=>Y.category==="bags",Y=>/项链|颈链/.test(Y.subCategory),Y=>/耳环|耳坠|耳钉/.test(Y.subCategory)]:b==="paid_corner"||b==="dresses_rack"?[Y=>Y.category==="dresses"]:[];for(let Y of J){if(A.size>=L||[...A].some($=>Y(r.get($))))continue;let X=O.filter(Y),se=X.filter($=>!N.has($.id));H(se.length?se:X,1)}H(O.filter(Y=>!A.has(Y.id)&&!N.has(Y.id)),L),H(O.filter(Y=>!A.has(Y.id)),L),H(o[b].filter(Y=>e.owned.has(Y.id)&&!A.has(Y.id)),L),u.shelves[b]=[...A]}function m(b){let M=f(),x=new Set(["tops_bin","bottoms_bin","vip_lounge","shoes_box"]);for(let S of Ht)_(S,x.has(S)?6:5,M,b)}function p(b,M){if(M){_(M,M==="shoes_box"||M.endsWith("_bin")||M==="vip_lounge"?6:M==="paid_corner"||n()<.5?5:6,f());return}m(1),u.next=b+va}function y(b,M=t){return b===u.poolMode?!1:(h(b),p(M),!0)}function E(b){if(t=b,i.poolMode!==u.poolMode)return y(i.poolMode,b);if(b<u.next)return!1;let M=1+Math.floor((b-u.next)/va);return m(M),u.next+=M*va,!0}function w(b,M){let x=u.shelves[b];x.includes(M)&&x.splice(x.indexOf(M),1),e.holds.delete(M)}if(!d)p(t);else if(!E(t)){let b=u.shelves.vip_lounge;i.garments!==si&&b.length===6&&new Set(b.map(M=>Ks(r.get(M)))).size<6&&_("vip_lounge",6,f(),0)}return{stock:u,refresh:p,tick:E,remove:w,setPoolMode:y,setTheme(b){a=b}}}var j0=["\u6843\u6843\u9171","Rin","\u5C0F\u718A\u8F6F\u7CD6","Miu","\u6817\u5B50","\u96FE\u5C9B\u84DD"];function xf(i){return j0.map((e,t)=>({name:e,time:1+t*2.38,choice:Math.floor(i()*3)}))}function J0(i,e){let t=[["\u6843\u6843\u9171",7,168,27,10,14,12,17],["\u96FE\u5C9B\u84DD",2,191,320,352,330,332,331],["\u6817\u5B50\u62FF\u94C1",1,174,287,358,338,393,343]],n=[[500,376,556],[500,848,218,4],[838,598,201,9],[157,502,186,-9],[793,215,244,12],[188,188,232,-8]],s=[[19,27,10,14,12,17],[20,9,11,16,15,13],[21,22,23,18,28,17]];return t.map(([r,o,...c],a)=>{var h,d;let l=i==null?void 0:i[a];if((d=(h=l==null?void 0:l.board)==null?void 0:h.layers)!=null&&d.length&&l.board.layers.every(f=>e.has(f.id))&&Number.isInteger(l.board.bg)&&l.board.bg>=0&&l.board.bg<8)return l;let u=c.map((f,g)=>{let _="g"+String(f).padStart(2,"0");return gs(e.has(_)?_:"g"+String(s[a][g]).padStart(2,"0"),n[g])});return{name:r,board:{bg:o,layers:u}}})}var Ti=45,Sa=16;function _f(i,e,t,n=Math.random){let s=e.read(),r=()=>e.save(s);s.top3Looks=J0(s.top3Looks.length?s.top3Looks:[s.champion],i.allItems);let o=i.poolMode,c=gf(i,s,t,n,{poolMode:o}),a=Pd(s,c,r),l={player:s,store:c,commerce:a,catalog:i,station:null,selected:null,phase:"lobby",end:s.mode==="free"?1/0:t+Ti,switchMode(p,y){return!Object.hasOwn(In,p)||l.run||p===s.mode||p==="pro"&&Si(s)<15?!1:(s.mode=p,p!=="free"&&(s.joined=!0),Object.assign(l,{phase:"lobby",end:p==="free"?1/0:y+Ti,modal:null,ballot:null}),r(),l.onChange("phase"),!0)},ballot:null,lastTheme:null,modal:null,history:[],session:{seconds:0,buys:0,rounds:0,votes:0,taken:{}},onBoard:()=>{},onChange:()=>{},save:r};c.setTheme(()=>{let p=l.ballot;return p?p.forced??p.choices[p.votes.indexOf(Math.max(...p.votes))]:l.lastTheme}),Object.assign(l,mf(l,n,Ti)),r();function u(p,y=ba(i.themes,n).slice(0,3)){l.phase!=="lobby"||!s.joined||s.mode==="free"||(l.end=p+Sa,l.phase="vote",l.ballot={choices:y,votes:[0,0,0],choice:null,double:!1,forced:null,ai:xf(n),participating:s.joined},l.station=l.selected=null,l.modal="vote",l.onChange("start"))}function h(p){let y=l.ballot;if(!y||!y.participating||y.forced||!y.choices[p])return;let E=y.double?2:1;y.choice!==null&&(y.votes[y.choice]-=E),y.choice=p,y.votes[p]+=E,l.onChange("vote")}function d(){let p=l.ballot;p&&(p.choice!==null&&(p.votes[p.choice]-=p.double?2:1),p.choice=null,p.participating=!1,s.joined=!1,r(),l.modal=null,l.onChange("sit"))}function f(){let p=l.ballot;return!(p!=null&&p.participating)||p.double||p.forced?{error:"unavailable"}:a.spend(qt.double,()=>{p.double=!0,p.choice!==null&&p.votes[p.choice]++},"bean","round.double")}function g(p){let y=l.ballot;return!(y!=null&&y.participating)||y.forced||!i.themes.includes(p)?{error:"unavailable"}:a.spend(s.passes.choose?0:qt.pick,()=>{y.forced=p},"bean","round.pick")}function _(p){if(c.tick(p)&&(l.selected=null,r(),l.onChange("stock")),l.phase==="lobby"&&(!s.joined||s.mode==="free")){p>=l.end&&(l.end=p+Ti);return}l.phase==="lobby"&&p>=l.end?u(p):p>=l.end&&l.advance(p);let y=l.ballot;if(!y)return;for(;y.ai.length&&y.ai[0].time<=Sa-l.end+p;)y.votes[y.ai.shift().choice]++,l.onChange("vote");if(p<l.end)return;let E=l.lastTheme=y.forced??y.choices[y.votes.indexOf(Math.max(...y.votes))];l.history.unshift(E),l.history.length>10&&l.history.pop(),l.phase="lobby",l.ballot=null,l.end=p+Ti,["vote","pick"].includes(l.modal)&&(l.modal=null),y.participating?l.begin(E,p):l.onChange("finish")}function m(p,y){s.champion={name:p,ids:y.filter(E=>i.allItems.has(E)).slice(0,6)},s.champion.ids.length&&(s.top3Looks[0]={name:p,board:{bg:7,layers:s.champion.ids.map((E,w)=>gs(E,[245+500*(w%2),175+320*Math.floor(w/2),282]))}}),r(),l.onChange("champion")}return Object.assign(l,{tick:_,start:u,choose:h,sit:d,boost:f,pick:g,champion:m})}var yf="sugar-rack.m1.v1";function Kc(i){let e=!0;function t(){var s;try{let r=JSON.parse((i==null?void 0:i.getItem(yf))||"{}"),o=(c,a)=>Number.isSafeInteger(c)&&c>=0?c:a;return{cash:o(r.cash,1760),bean:o(r.bean,180),slots:o(r.slots,0),background:Number.isInteger(r.background)&&r.background>=0&&r.background<8&&(r.background<4||r.vip||(s=r.passes)!=null&&s["bg"+r.background])?r.background:0,top3Looks:Array.isArray(r.top3Looks)?r.top3Looks:[],mode:Object.hasOwn(In,r.mode)&&(r.mode!=="pro"||o(r.xp,0)>=3500)?r.mode:"classic",entries:Array.isArray(r.entries)?r.entries:[],contestVotes:r.contestVotes||{},vip:!!r.vip,owned:new Set(r.owned),holds:new Map(r.holds),stock:r.stock,champion:r.champion,claimed:r.claimed,passes:r.passes||{},fresh:r.fresh||{},favorites:r.favorites||{},seen:r.seen||{},xp:o(r.xp,0),stars:o(r.stars,0),popularity:o(r.popularity,0),album:Array.isArray(r.album)?r.album:[],starter:!!r.starter,settings:{music:!0,effects:!0,...r.settings,firstPerson:!1},streak:o(r.streak,0),roseDay:r.roseDay,lastDay:r.lastDay,vipDay:r.vipDay,group:!!r.group,redeemed:r.redeemed||{},scores:r.scores||{},joined:r.joined!==!1}}catch{return e=!1,Kc(null).read()}}function n(s){try{return i==null||i.setItem(yf,JSON.stringify({...s,owned:[...s.owned],holds:[...s.holds]})),!!i}catch{e=!1}}return{read:t,save:n,get available(){return e}}}var fp=0,Fu=1,pp=2;var Uo=1,mp=2,Ur=3,kn=0,_n=1,nn=2,Os=0,Or=1,Fs=2,Bu=3,ku=4,gp=5;var Bs=100,xp=101,_p=102,yp=103,vp=104,bp=200,Mp=201,Sp=202,wp=203,zu=204,Gu=205,Tp=206,Ap=207,Ep=208,Rp=209,Cp=210,Ip=211,Pp=212,Lp=213,Np=214,rl=0,ol=1,al=2,gr=3,ll=4,cl=5,ul=6,hl=7,Vu=0,Dp=1,Up=2,mi=0,Hu=1,Wu=2,Xu=3,$u=4,qu=5,Yu=6,Zu=7,wu="attached",Op="detached",Ku=300,Hi=301,rs=302,ks=303,Oo=304,li=1e3,Dn=1001,xr=1002,Pt=1003,Fr=1004;var Fo=1005;var Zt=1006,Il=1007;var gi=1008;var Mn=1009,ju=1010,Ju=1011,Br=1012,Pl=1013,jn=1014,rn=1015,Rn=1016,Ll=1017,Nl=1018,zs=1020,Qu=35902,eh=35899,th=1021,nh=1022,Sn=1023,ci=1026,xi=1027,Dl=1028,Ul=1029,os=1030,Ol=1031;var Fl=1033,Bo=33776,ko=33777,zo=33778,Go=33779,Bl=35840,kl=35841,zl=35842,Gl=35843,Vl=36196,Hl=37492,Wl=37496,Xl=37488,$l=37489,Vo=37490,ql=37491,Yl=37808,Zl=37809,Kl=37810,jl=37811,Jl=37812,Ql=37813,ec=37814,tc=37815,nc=37816,ic=37817,sc=37818,rc=37819,oc=37820,ac=37821,lc=36492,cc=36494,uc=36495,hc=36283,dc=36284,Ho=36285,fc=36286;var ws=2300,Ts=2301,il=2302,Tu=2303,Au=2400,Eu=2401,Ru=2402,Fp=2500;var ih=0,Wo=1,kr=2,Bp=3200;var pc=0,kp=1,Jn="",Ot="srgb",pn="srgb-linear",go="linear",St="srgb";var sl=7680;var zp=519,Gp=512,Vp=513,Hp=514,sh=515,Wp=516,Xp=517,rh=518,oh=519,ah=35044;var lh="300 es",Un=2e3,_r=2001;function Q0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var eg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(eg.Float16Array=Float16Array);function tg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $p(){let i=yr("canvas");return i.style.display="block",i}var vf={},vr=null;function xo(...i){let e="THREE."+i.shift();vr?vr("log",e,...i):console.log(e,...i)}function qp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=qp(i);let e="THREE."+i.shift();if(vr)vr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function et(...i){i=qp(i);let e="THREE."+i.shift();if(vr)vr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function On(...i){let e=i.join(" ");e in vf||(vf[e]=!0,Ze(...i))}function Yp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Zp={[rl]:rl,[al]:ul,[ll]:ll,[gr]:cl,[ol]:ol,[ul]:al,[hl]:hl,[cl]:gr},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bf=1234567,po=Math.PI/180,As=180/Math.PI;function _i(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function gt(i,e,t){return Math.max(e,Math.min(t,i))}function ch(i,e){return(i%e+e)%e}function ng(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ig(i,e,t){return i!==e?(t-i)/(e-i):0}function mo(i,e,t){return(1-t)*i+t*e}function sg(i,e,t,n){return mo(i,e,1-Math.exp(-t*n))}function rg(i,e=1){return e-Math.abs(ch(i,e*2)-e)}function og(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ag(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function lg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function cg(i,e){return i+Math.random()*(e-i)}function ug(i){return i*(.5-Math.random())}function hg(i){i!==void 0&&(bf=i);let e=bf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dg(i){return i*po}function fg(i){return i*As}function pg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function mg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Xo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function gg(i,e,t,n,s){let r=Math.cos,o=Math.sin,c=r(t/2),a=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(c*u,a*h,a*d,c*l);break;case"YZY":i.set(a*d,c*u,a*h,c*l);break;case"ZXZ":i.set(a*h,a*d,c*u,c*l);break;case"XZX":i.set(c*u,a*g,a*f,c*l);break;case"YXY":i.set(a*f,c*u,a*g,c*l);break;case"ZYZ":i.set(a*g,a*f,c*u,c*l);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function hh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Wi={DEG2RAD:po,RAD2DEG:As,generateUUID:_i,clamp:gt,euclideanModulo:ch,mapLinear:ng,inverseLerp:ig,lerp:mo,damp:sg,pingpong:rg,smoothstep:og,smootherstep:ag,randInt:lg,randFloat:cg,randFloatSpread:ug,seededRandom:hg,degToRad:dg,radToDeg:fg,isPowerOfTwo:pg,ceilPowerOfTwo:mg,floorPowerOfTwo:Xo,setQuaternionFromProperEuler:gg,normalize:hh,denormalize:uh},gh=class gh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gh.prototype.isVector2=!0;var tt=gh,yn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,c){let a=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(h!==_||a!==d||l!==f||u!==g){let m=a*d+l*f+u*g+h*_;m<0&&(d=-d,f=-f,g=-g,_=-_,m=-m);let p=1-c;if(m<.9995){let y=Math.acos(m),E=Math.sin(y);p=Math.sin(p*y)/E,c=Math.sin(c*y)/E,a=a*p+d*c,l=l*p+f*c,u=u*p+g*c,h=h*p+_*c}else{a=a*p+d*c,l=l*p+f*c,u=u*p+g*c,h=h*p+_*c;let y=1/Math.sqrt(a*a+l*l+u*u+h*h);a*=y,l*=y,u*=y,h*=y}}e[t]=a,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let c=n[s],a=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=c*g+u*h+a*f-l*d,e[t+1]=a*g+u*d+l*h-c*f,e[t+2]=l*g+u*f+c*d-a*h,e[t+3]=u*g-c*h-a*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,c=Math.cos,a=Math.sin,l=c(n/2),u=c(s/2),h=c(r/2),d=a(n/2),f=a(s/2),g=a(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],c=t[5],a=t[9],l=t[2],u=t[6],h=t[10],d=n+c+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-a)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>c&&n>h){let f=2*Math.sqrt(1+n-c-h);this._w=(u-a)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(c>h){let f=2*Math.sqrt(1+c-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(a+u)/f}else{let f=2*Math.sqrt(1+h-n-c);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(a+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,c=t._x,a=t._y,l=t._z,u=t._w;return this._x=n*u+o*c+s*l-r*a,this._y=s*u+o*a+r*c-n*l,this._z=r*u+o*l+n*a-s*c,this._w=o*u-n*c-s*a-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,c=this.dot(e);c<0&&(n=-n,s=-s,r=-r,o=-o,c=-c);let a=1-t;if(c<.9995){let l=Math.acos(c),u=Math.sin(l);a=Math.sin(a*l)/u,t=Math.sin(t*l)/u,this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xh=class xh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,c=e.z,a=e.w,l=2*(o*s-c*n),u=2*(c*t-r*s),h=2*(r*n-o*t);return this.x=t+a*l+o*h-c*u,this.y=n+a*u+c*l-r*h,this.z=s+a*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,c=t.y,a=t.z;return this.x=s*a-r*c,this.y=r*o-n*a,this.z=n*c-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jc.copy(this).projectOnVector(e),this.sub(jc)}reflect(e){return this.sub(jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xh.prototype.isVector3=!0;var G=xh,jc=new G,Mf=new yn,_h=class _h{constructor(e,t,n,s,r,o,c,a,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,c,a,l)}set(e,t,n,s,r,o,c,a,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=c,u[3]=t,u[4]=r,u[5]=a,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],c=n[3],a=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],y=s[1],E=s[4],w=s[7],b=s[2],M=s[5],x=s[8];return r[0]=o*_+c*y+a*b,r[3]=o*m+c*E+a*M,r[6]=o*p+c*w+a*x,r[1]=l*_+u*y+h*b,r[4]=l*m+u*E+h*M,r[7]=l*p+u*w+h*x,r[2]=d*_+f*y+g*b,r[5]=d*m+f*E+g*M,r[8]=d*p+f*w+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8];return t*o*u-t*c*l-n*r*u+n*c*a+s*r*l-s*o*a}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],h=u*o-c*l,d=c*a-u*r,f=l*r-o*a,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(s*l-u*n)*_,e[2]=(c*n-s*o)*_,e[3]=d*_,e[4]=(u*t-s*a)*_,e[5]=(s*r-c*t)*_,e[6]=f*_,e[7]=(n*a-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,c){let a=Math.cos(r),l=Math.sin(r);return this.set(n*a,n*l,-n*(a*o+l*c)+o+e,-s*l,s*a,-s*(-l*o+a*c)+c+t,0,0,1),this}scale(e,t){return On("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jc.makeScale(e,t)),this}rotate(e){return On("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jc.makeRotation(-e)),this}translate(e,t){return On("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};_h.prototype.isMatrix3=!0;var rt=_h,Jc=new rt,Sf=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wf=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xg(){let i={enabled:!0,workingColorSpace:pn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jn?go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pn]:{primaries:e,whitePoint:n,transfer:go,toXYZ:Sf,fromXYZ:wf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:St,toXYZ:Sf,fromXYZ:wf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),i}var dt=xg();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var js,dl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{js===void 0&&(js=yr("canvas")),js.width=e.width,js.height=e.height;let s=js.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=js}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Li(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_g=0,br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=_i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?r.push(Qc(s[o].image)):r.push(Qc(s[o]))}else r=Qc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var yg=0,eu=new G,zt=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Dn,s=Dn,r=Zt,o=gi,c=Sn,a=Mn,l=i.DEFAULT_ANISOTROPY,u=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=_i(),this.name="",this.source=new br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=a,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eu).x}get height(){return this.source.getSize(eu).y}get depth(){return this.source.getSize(eu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ku)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case li:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case li:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=Ku;zt.DEFAULT_ANISOTROPY=1;var yh=class yh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=gt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,a=e.elements,l=a[0],u=a[4],h=a[8],d=a[1],f=a[5],g=a[9],_=a[2],m=a[6],p=a[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,w=(f+1)/2,b=(p+1)/2,M=(u+d)/4,x=(h+_)/4,S=(g+m)/4;return E>w&&E>b?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=M/n,r=x/n):w>b?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=M/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-_)/y,this.z=(d-u)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yh.prototype.isVector4=!0;var _t=yh,fl=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let c=this.textures[r],a=c.images?c.images[0]:c.image;a.width=e,a.height=t,a.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new br(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends fl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_o=class extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pl=class extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Cl=class Cl{constructor(e,t,n,s,r,o,c,a,l,u,h,d,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,c,a,l,u,h,d,f,g,_,m)}set(e,t,n,s,r,o,c,a,l,u,h,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=c,p[13]=a,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Cl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Js.setFromMatrixColumn(e,0).length(),r=1/Js.setFromMatrixColumn(e,1).length(),o=1/Js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),c=Math.sin(n),a=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=c*u,_=c*h;t[0]=a*u,t[4]=-a*h,t[8]=l,t[1]=f+g*l,t[5]=d-_*l,t[9]=-c*a,t[2]=_-d*l,t[6]=g+f*l,t[10]=o*a}else if(e.order==="YXZ"){let d=a*u,f=a*h,g=l*u,_=l*h;t[0]=d+_*c,t[4]=g*c-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-c,t[2]=f*c-g,t[6]=_+d*c,t[10]=o*a}else if(e.order==="ZXY"){let d=a*u,f=a*h,g=l*u,_=l*h;t[0]=d-_*c,t[4]=-o*h,t[8]=g+f*c,t[1]=f+g*c,t[5]=o*u,t[9]=_-d*c,t[2]=-o*l,t[6]=c,t[10]=o*a}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=c*u,_=c*h;t[0]=a*u,t[4]=g*l-f,t[8]=d*l+_,t[1]=a*h,t[5]=_*l+d,t[9]=f*l-g,t[2]=-l,t[6]=c*a,t[10]=o*a}else if(e.order==="YZX"){let d=o*a,f=o*l,g=c*a,_=c*l;t[0]=a*u,t[4]=_-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-c*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-_*h}else if(e.order==="XZY"){let d=o*a,f=o*l,g=c*a,_=c*l;t[0]=a*u,t[4]=-h,t[8]=l*u,t[1]=d*h+_,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=c*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vg,e,bg)}lookAt(e,t,n){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ki.crossVectors(n,wn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ki.crossVectors(n,wn)),Ki.normalize(),wa.crossVectors(wn,Ki),s[0]=Ki.x,s[4]=wa.x,s[8]=wn.x,s[1]=Ki.y,s[5]=wa.y,s[9]=wn.y,s[2]=Ki.z,s[6]=wa.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],c=n[4],a=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],E=n[7],w=n[11],b=n[15],M=s[0],x=s[4],S=s[8],C=s[12],A=s[1],L=s[5],O=s[9],N=s[13],H=s[2],J=s[6],Y=s[10],X=s[14],se=s[3],$=s[7],ie=s[11],F=s[15];return r[0]=o*M+c*A+a*H+l*se,r[4]=o*x+c*L+a*J+l*$,r[8]=o*S+c*O+a*Y+l*ie,r[12]=o*C+c*N+a*X+l*F,r[1]=u*M+h*A+d*H+f*se,r[5]=u*x+h*L+d*J+f*$,r[9]=u*S+h*O+d*Y+f*ie,r[13]=u*C+h*N+d*X+f*F,r[2]=g*M+_*A+m*H+p*se,r[6]=g*x+_*L+m*J+p*$,r[10]=g*S+_*O+m*Y+p*ie,r[14]=g*C+_*N+m*X+p*F,r[3]=y*M+E*A+w*H+b*se,r[7]=y*x+E*L+w*J+b*$,r[11]=y*S+E*O+w*Y+b*ie,r[15]=y*C+E*N+w*X+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],c=e[5],a=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],y=a*f-l*d,E=c*f-l*h,w=c*d-a*h,b=o*f-l*u,M=o*d-a*u,x=o*h-c*u;return t*(_*y-m*E+p*w)-n*(g*y-m*b+p*M)+s*(g*E-_*b+p*x)-r*(g*w-_*M+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],c=e[9],a=e[2],l=e[6],u=e[10];return t*(o*u-c*l)-n*(r*u-c*a)+s*(r*l-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],y=t*c-n*o,E=t*a-s*o,w=t*l-r*o,b=n*a-s*c,M=n*l-r*c,x=s*l-r*a,S=u*_-h*g,C=u*m-d*g,A=u*p-f*g,L=h*m-d*_,O=h*p-f*_,N=d*p-f*m,H=y*N-E*O+w*L+b*A-M*C+x*S;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/H;return e[0]=(c*N-a*O+l*L)*J,e[1]=(s*O-n*N-r*L)*J,e[2]=(_*x-m*M+p*b)*J,e[3]=(d*M-h*x-f*b)*J,e[4]=(a*A-o*N-l*C)*J,e[5]=(t*N-s*A+r*C)*J,e[6]=(m*w-g*x-p*E)*J,e[7]=(u*x-d*w+f*E)*J,e[8]=(o*O-c*A+l*S)*J,e[9]=(n*A-t*O-r*S)*J,e[10]=(g*M-_*w+p*y)*J,e[11]=(h*w-u*M-f*y)*J,e[12]=(c*C-o*L-a*S)*J,e[13]=(t*L-n*C+s*S)*J,e[14]=(_*E-g*b-m*y)*J,e[15]=(u*b-h*E+d*y)*J,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,c=e.y,a=e.z,l=r*o,u=r*c;return this.set(l*o+n,l*c-s*a,l*a+s*c,0,l*c+s*a,u*c+n,u*a-s*o,0,l*a-s*c,u*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,c=t._z,a=t._w,l=r+r,u=o+o,h=c+c,d=r*l,f=r*u,g=r*h,_=o*u,m=o*h,p=c*h,y=a*l,E=a*u,w=a*h,b=n.x,M=n.y,x=n.z;return s[0]=(1-(_+p))*b,s[1]=(f+w)*b,s[2]=(g-E)*b,s[3]=0,s[4]=(f-w)*M,s[5]=(1-(d+p))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(g+E)*x,s[9]=(m-y)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Js.set(s[0],s[1],s[2]).length(),c=Js.set(s[4],s[5],s[6]).length(),a=Js.set(s[8],s[9],s[10]).length();r<0&&(o=-o),qn.copy(this);let l=1/o,u=1/c,h=1/a;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=h,qn.elements[9]*=h,qn.elements[10]*=h,t.setFromRotationMatrix(qn),n.x=o,n.y=c,n.z=a,this}makePerspective(e,t,n,s,r,o,c=Un,a=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,_;if(a)g=r/(o-r),_=o*r/(o-r);else if(c===Un)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(c===_r)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,c=Un,a=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,_;if(a)g=1/(o-r),_=o/(o-r);else if(c===Un)g=-2/(o-r),_=-(o+r)/(o-r);else if(c===_r)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Cl.prototype.isMatrix4=!0;var Qe=Cl,Js=new G,qn=new Qe,vg=new G(0,0,0),bg=new G(1,1,1),Ki=new G,wa=new G,wn=new G,Tf=new Qe,Af=new yn,Ni=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],c=s[8],a=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,f),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(c,f));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Af.setFromEuler(this),this.setFromQuaternion(Af,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mg=0,Ef=new G,Qs=new yn,Ai=new Qe,Ta=new G,eo=new G,Sg=new G,wg=new yn,Rf=new G(1,0,0),Cf=new G(0,1,0),If=new G(0,0,1),Pf={type:"added"},Tg={type:"removed"},er={type:"childadded",child:null},tu={type:"childremoved",child:null},nu=!0,iu=!0,Nt=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Ni,n=new yn,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new rt}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=nu,this.matrixWorldAutoUpdate=iu,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(Rf,e)}rotateY(e){return this.rotateOnAxis(Cf,e)}rotateZ(e){return this.rotateOnAxis(If,e)}translateOnAxis(e,t){return Ef.copy(e).applyQuaternion(this.quaternion),this.position.add(Ef.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rf,e)}translateY(e){return this.translateOnAxis(Cf,e)}translateZ(e){return this.translateOnAxis(If,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ta.copy(e):Ta.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(eo,Ta,this.up):Ai.lookAt(Ta,eo,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(Ai),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pf),er.child=e,this.dispatchEvent(er),er.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tg),tu.child=e,this.dispatchEvent(tu),tu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pf),er.child=e,this.dispatchEvent(er),er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,e,Sg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,wg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,c=r.length;o<c;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,a){return c[a.uuid]===void 0&&(c[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let a=c.shapes;if(Array.isArray(a))for(let l=0,u=a.length;l<u;l++){let h=a[l];r(e.shapes,h)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let a=0,l=this.material.length;a<l;a++)c.push(r(e.materials,this.material[a]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let a=this.animations[c];s.animations.push(r(e.animations,a))}}if(t){let c=o(e.geometries),a=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);c.length>0&&(n.geometries=c),a.length>0&&(n.materials=a),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(c){let a=[];for(let l in c){let u=c[l];delete u.metadata,a.push(u)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),iu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),iu=e}};Nt.DEFAULT_UP=new G(0,1,0);var An=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ag={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,c=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Ag)))}return c!==null&&(c.visible=s!==null),a!==null&&(a.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},ys={h:0,s:0,l:0};function su(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=ch(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=su(o,r,e+1/3),this.g=su(o,r,e),this.b=su(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=Kp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return dt.workingToColorSpace(cn.copy(this),e),Math.round(gt(cn.r*255,0,255))*65536+Math.round(gt(cn.g*255,0,255))*256+Math.round(gt(cn.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(cn.copy(this),t);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),c=Math.min(n,s,r),a,l,u=(c+o)/2;if(c===o)a=0,l=0;else{let h=o-c;switch(l=u<=.5?h/(o+c):h/(2-o-c),o){case n:a=(s-r)/h+(s<r?6:0);break;case s:a=(r-n)/h+2;break;case r:a=(n-s)/h+4;break}a/=6}return e.h=a,e.s=l,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Ot){dt.workingToColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,s=cn.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(ys),Yn.s===0&&(Yn.h=ys.h),ys.s===0&&(ys.h=Yn.h);let n=mo(Yn.h,ys.h,t),s=mo(Yn.s,ys.s,t),r=mo(Yn.l,ys.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Ye;Ye.NAMES=Kp;var yo=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new G,Ei=new G,ru=new G,Ri=new G,tr=new G,nr=new G,Lf=new G,ou=new G,au=new G,lu=new G,cu=new _t,uu=new _t,hu=new _t,wr=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zn.subVectors(s,t),Ei.subVectors(n,t),ru.subVectors(e,t);let o=Zn.dot(Zn),c=Zn.dot(Ei),a=Zn.dot(ru),l=Ei.dot(Ei),u=Ei.dot(ru),h=o*l-c*c;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*a-c*u)*d,g=(o*u-c*a)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,s,r,o,c,a){return this.getBarycoord(e,t,n,s,Ri)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,Ri.x),a.addScaledVector(o,Ri.y),a.addScaledVector(c,Ri.z),a)}static getInterpolatedAttribute(e,t,n,s,r,o){return cu.setScalar(0),uu.setScalar(0),hu.setScalar(0),cu.fromBufferAttribute(e,t),uu.fromBufferAttribute(e,n),hu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(cu,r.x),o.addScaledVector(uu,r.y),o.addScaledVector(hu,r.z),o}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),Ei.subVectors(e,t),Zn.cross(Ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Zn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,c;tr.subVectors(s,n),nr.subVectors(r,n),ou.subVectors(e,n);let a=tr.dot(ou),l=nr.dot(ou);if(a<=0&&l<=0)return t.copy(n);au.subVectors(e,s);let u=tr.dot(au),h=nr.dot(au);if(u>=0&&h<=u)return t.copy(s);let d=a*h-u*l;if(d<=0&&a>=0&&u<=0&&a-u>0)return o=a/(a-u),t.copy(n).addScaledVector(tr,o);lu.subVectors(e,r);let f=tr.dot(lu),g=nr.dot(lu);if(g>=0&&f<=g)return t.copy(r);let _=f*l-a*g;if(_<=0&&l>=0&&g<=0)return c=l/(l-g),t.copy(n).addScaledVector(nr,c);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Lf.subVectors(r,s),c=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(Lf,c);let p=1/(m+_+d);return o=_*p,c=d*p,t.copy(n).addScaledVector(tr,o).addScaledVector(nr,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},En=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,c=r.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Aa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Aa.copy(n.boundingBox)),Aa.applyMatrix4(e.matrixWorld),this.union(Aa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(to),Ea.subVectors(this.max,to),ir.subVectors(e.a,to),sr.subVectors(e.b,to),rr.subVectors(e.c,to),!du(Eg,ir,sr,rr,Ea)))return!1;ji.subVectors(sr,ir),Ji.subVectors(rr,sr),vs.subVectors(ir,rr);let t=[0,-ji.z,ji.y,0,-Ji.z,Ji.y,0,-vs.z,vs.y,ji.z,0,-ji.x,Ji.z,0,-Ji.x,vs.z,0,-vs.x,-ji.y,ji.x,0,-Ji.y,Ji.x,0,-vs.y,vs.x,0];return du(t,ir,sr,rr,Ea)?(Ra.crossVectors(ji,Ji),t=[Ra.x,Ra.y,Ra.z],du(t,ir,sr,rr,Ea)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ci=[new G,new G,new G,new G,new G,new G,new G,new G],Kn=new G,Aa=new En,ir=new G,sr=new G,rr=new G,ji=new G,Ji=new G,vs=new G,to=new G,Ea=new G,Ra=new G,bs=new G,Eg=[1,0,0,0,1,0,0,0,1];function du(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){bs.fromArray(i,r);let c=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),a=e.dot(bs),l=t.dot(bs),u=n.dot(bs);if(Math.max(-Math.max(a,l,u),Math.min(a,l,u))>c)return!1}return!0}var Wt=new G,Ca=new tt,Rg=0,Bt=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ah,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=e!==void 0?mc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hh(e,this.array)}};var Tr=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ar=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var kt=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cg=new En,no=new G,fu=new G,vn=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(no,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(fu)),this.expandByPoint(no.copy(e.center).sub(fu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ig=0,Nn=new Qe,pu=new Nt,or=new G,Tn=new En,io=new En,ri=new G,Ia=new G,Pa=new G,tn=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Q0(e)?Ar:Tr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return pu.lookAt(e),pu.updateMatrix(),this.applyMatrix4(pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ia.addVectors(this.boundingBox.min,Tn.min),Pa.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Ia),this.boundingBox.expandByPoint(Pa)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let c=t[r];io.setFromBufferAttribute(c),this.morphTargetsRelative?(Ia.addVectors(Tn.min,io.min),Pa.addVectors(Tn.max,io.max),Tn.expandByPoint(Ia),Tn.expandByPoint(Pa)):(Tn.expandByPoint(io.min),Tn.expandByPoint(io.max))}Tn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ri.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ri));if(t)for(let r=0,o=t.length;r<o;r++){let c=t[r],a=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)ri.fromBufferAttribute(c,l),a&&(or.fromBufferAttribute(e,l),ri.add(or)),s=Math.max(s,n.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let c=[],a=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)c[C]=new G,a[C]=new G;let u=new G,h=new G,d=new G,f=new tt,g=new tt,_=new tt,m=new G,p=new G;function y(C,A,L){l[C]=l[A]=l[L]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,A),_.fromBufferAttribute(r,L),h.sub(u),d.sub(u),g.sub(f),_.sub(f);let O=1/(g.x*_.y-_.x*g.y);isFinite(O)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(O),p.copy(d).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(O),c[C].add(m),c[A].add(m),c[L].add(m),a[C].add(p),a[A].add(p),a[L].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let C=0,A=E.length;C<A;++C){let L=E[C],O=L.start,N=L.count;for(let H=O,J=Math.min(e.count,O+N);H<J;H+=3)y(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let w=new G,b=new G,M=new G,x=new G;function S(C){M.fromBufferAttribute(s,C),x.copy(M);let A=c[C];w.copy(A),w.sub(M.multiplyScalar(M.dot(A))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),b.crossVectors(x,A);let O=b.dot(a[C])<0?-1:1;o.setXYZW(C,w.x,w.y,w.z,O)}for(let C=0,A=n.count;C<A;++C)l[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,c=new G,a=new G,l=new G,u=new G,h=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),c.fromBufferAttribute(n,g),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),c.add(u),a.add(u),l.add(u),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ri.fromBufferAttribute(e,t),ri.normalize(),e.setXYZ(t,ri.x,ri.y,ri.z)}toNonIndexed(){function e(c,a){let l=c.array,u=c.itemSize,h=c.normalized,d=new l.constructor(a.length*u),f=0,g=0;for(let _=0,m=a.length;_<m;_++){c.isInterleavedBufferAttribute?f=a[_]*c.data.stride+c.offset:f=a[_]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new Bt(d,u,h)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let c in s){let a=s[c],l=e(a,n);t.setAttribute(c,l)}let r=this.morphAttributes;for(let c in r){let a=[],l=r[c];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);a.push(f)}t.morphAttributes[c]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,a=o.length;c<a;c++){let l=o[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[a]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Es=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ah,this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Nf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=_i()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var dn=new G,ts=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?mc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){xo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hh(e,this.data.array)}},mu=new G,Pg=new G,Lg=new rt,fn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=mu.subVectors(n,t).cross(Pg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(mu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lg.getNormalMatrix(e),s=this.coplanarPoint(mu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ng=0,gn=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=_i(),this.name="",this.type="Material",this.blending=Or,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zu,this.blendDst=Gu,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sl,this.stencilZFail=sl,this.stencilZPass=sl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let c in r){let a=r[c];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new fn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new tt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Rs=class extends gn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ar,so=new G,lr=new G,cr=new G,ur=new tt,ro=new tt,jp=new Qe,La=new G,oo=new G,Na=new G,Df=new tt,gu=new tt,Uf=new tt,Er=class extends Nt{constructor(e=new Rs){if(super(),this.isSprite=!0,this.type="Sprite",ar===void 0){ar=new tn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Es(t,5);ar.setIndex([0,1,2,0,2,3]),ar.setAttribute("position",new ts(n,3,0,!1)),ar.setAttribute("uv",new ts(n,2,3,!1))}this.geometry=ar,this.material=e,this.center=new tt(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&et('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),lr.setFromMatrixScale(this.matrixWorld),jp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),cr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&lr.multiplyScalar(-cr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Da(La.set(-.5,-.5,0),cr,o,lr,s,r),Da(oo.set(.5,-.5,0),cr,o,lr,s,r),Da(Na.set(.5,.5,0),cr,o,lr,s,r),Df.set(0,0),gu.set(1,0),Uf.set(1,1);let c=e.ray.intersectTriangle(La,oo,Na,!1,so);if(c===null&&(Da(oo.set(-.5,.5,0),cr,o,lr,s,r),gu.set(0,1),c=e.ray.intersectTriangle(La,Na,oo,!1,so),c===null))return;let a=e.ray.origin.distanceTo(so);a<e.near||a>e.far||t.push({distance:a,point:so.clone(),uv:wr.getInterpolation(so,La,oo,Na,Df,gu,Uf,new tt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Da(i,e,t,n,s,r){ur.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ro.x=r*ur.x-s*ur.y,ro.y=s*ur.x+r*ur.y):ro.copy(ur),i.copy(e),i.x+=ro.x,i.y+=ro.y,i.applyMatrix4(jp)}var Ii=new G,xu=new G,Ua=new G,Oa=new G,ns=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){xu.copy(e).add(t).multiplyScalar(.5),Ua.copy(t).sub(e).normalize(),Oa.copy(this.origin).sub(xu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ua),c=Oa.dot(this.direction),a=-Oa.dot(Ua),l=Oa.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*a-c,d=o*c-a,g=r*u,h>=0)if(d>=-g)if(d<=g){let _=1/u;h*=_,d*=_,f=h*(h+o*d+2*c)+d*(o*h+d+2*a)+l}else d=r,h=Math.max(0,-(o*d+c)),f=-h*h+d*(d+2*a)+l;else d=-r,h=Math.max(0,-(o*d+c)),f=-h*h+d*(d+2*a)+l;else d<=-g?(h=Math.max(0,-(-o*r+c)),d=h>0?-r:Math.min(Math.max(-r,-a),r),f=-h*h+d*(d+2*a)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-a),r),f=d*(d+2*a)+l):(h=Math.max(0,-(o*r+c)),d=h>0?r:Math.min(Math.max(-r,-a),r),f=-h*h+d*(d+2*a)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+c)),f=-h*h+d*(d+2*a)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(xu).addScaledVector(Ua,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ii.subVectors(e.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),c=n-o,a=n+o;return a<0?null:c<0?this.at(a,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,c,a,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(c=(e.min.z-d.z)*h,a=(e.max.z-d.z)*h):(c=(e.max.z-d.z)*h,a=(e.min.z-d.z)*h),n>a||c>s)||((c>n||n!==n)&&(n=c),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,c=this.direction,a=c.x,l=c.y,u=c.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,g=t.x-o.x,_=t.y-o.y,m=t.z-o.z,p=n.x-o.x,y=n.y-o.y,E=n.z-o.z,w=Math.abs(a),b=Math.abs(l),M=Math.abs(u),x,S,C,A,L,O,N,H,J,Y,X,se;if(w>=b&&w>=M?(C=a,O=h,J=g,se=p,a>=0?(x=l,S=u,A=d,L=f,N=_,H=m,Y=y,X=E):(x=u,S=l,A=f,L=d,N=m,H=_,Y=E,X=y)):b>=M?(C=l,O=d,J=_,se=y,l>=0?(x=u,S=a,A=f,L=h,N=m,H=g,Y=E,X=p):(x=a,S=u,A=h,L=f,N=g,H=m,Y=p,X=E)):(C=u,O=f,J=m,se=E,u>=0?(x=a,S=l,A=h,L=d,N=g,H=_,Y=p,X=y):(x=l,S=a,A=d,L=h,N=_,H=g,Y=y,X=p)),C===0)return null;let $=x/C,ie=S/C,F=1/C,te=A-$*O,fe=L-ie*O,W=N-$*J,de=H-ie*J,B=Y-$*se,D=X-ie*se,Q=B*de-D*W,me=te*D-fe*B,Se=W*fe-de*te;if(s){if(Q<0||me<0||Se<0)return null}else if((Q<0||me<0||Se<0)&&(Q>0||me>0||Se>0))return null;let _e=Q+me+Se;if(_e===0)return null;let ze=F*(Q*O+me*J+Se*se);return(_e>0?ze<0:ze>0)?null:this.at(ze/_e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class extends gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Of=new Qe,Ms=new ns,Fa=new vn,Ff=new G,Ba=new G,ka=new G,za=new G,Bf=new G,kf=new G,zf=new G,Ga=new tt,Va=new tt,Ha=new tt,_u=new _t,Wa=new _t,Gf=new G,Xa=new G,Rt=class extends Nt{constructor(e=new tn,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],c=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){Wa.setScalar(0);for(let l=0,u=o.length;l<u;l++){let h=a[l];h!==0&&(_u.fromBufferAttribute(o[l],t),c?Wa.addScaledVector(_u,h):Wa.addScaledVector(_u.sub(n),h))}n.add(Wa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(r),Ms.copy(e.ray).recast(e.near),!(Fa.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(Fa,Ff)===null||Ms.origin.distanceToSquared(Ff)>(e.far-e.near)**2))&&(Of.copy(r).invert(),Ms.copy(e.ray).applyMatrix4(Of),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ms)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,c=r.index,a=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(c!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),E=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let w=y,b=E;w<b;w+=3){let M=c.getX(w),x=c.getX(w+1),S=c.getX(w+2);s=$a(this,p,e,n,l,u,h,M,x,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let y=c.getX(m),E=c.getX(m+1),w=c.getX(m+2);s=$a(this,o,e,n,l,u,h,y,E,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let w=y,b=E;w<b;w+=3){let M=w,x=w+1,S=w+2;s=$a(this,p,e,n,l,u,h,M,x,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let y=m,E=m+1,w=m+2;s=$a(this,o,e,n,l,u,h,y,E,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Dg(i,e,t,n,s,r,o,c){let a;if(e.side===_n?a=n.intersectTriangle(o,r,s,!0,c):a=n.intersectTriangle(s,r,o,e.side===kn,c),a===null)return null;Xa.copy(c),Xa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Xa);return l<t.near||l>t.far?null:{distance:l,point:Xa.clone(),object:i}}function $a(i,e,t,n,s,r,o,c,a,l){i.getVertexAttribute("position",c,Ba),i.getVertexAttribute("position",a,ka),i.getVertexAttribute("position",l,za);let u=Dg(i,e,t,n,Ba,ka,za,Gf);if(u){let h=new G;wr.getBarycoord(Gf,Ba,ka,za,h),s&&(i.getVertexAttribute("uv",c,Ga),i.getVertexAttribute("uv",a,Va),i.getVertexAttribute("uv",l,Ha),u.uv=new tt().addScaledVector(Ga,h.x).addScaledVector(Va,h.y).addScaledVector(Ha,h.z)),r&&(i.getVertexAttribute("uv1",c,Ga),i.getVertexAttribute("uv1",a,Va),i.getVertexAttribute("uv1",l,Ha),u.uv1=new tt().addScaledVector(Ga,h.x).addScaledVector(Va,h.y).addScaledVector(Ha,h.z)),o&&(i.getVertexAttribute("normal",c,Bf),i.getVertexAttribute("normal",a,kf),i.getVertexAttribute("normal",l,zf),u.normal=new G().addScaledVector(Bf,h.x).addScaledVector(kf,h.y).addScaledVector(zf,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:c,b:a,c:l,normal:new G,materialIndex:0};wr.getNormal(Ba,ka,za,d.normal),u.face=d,u.barycoord=h}return u}var ao=new _t,Vf=new _t,Hf=new _t,Wf=new _t,lo=new _t,qa=new G,yu=new vn,Xf=new Qe,vu=new ns,vo=class extends Rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wu,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new En),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qa),this.boundingBox.expandByPoint(qa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qa),this.boundingSphere.expandByPoint(qa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yu.copy(this.boundingSphere),yu.applyMatrix4(s),e.ray.intersectsSphere(yu)!==!1&&(Xf.copy(s).invert(),vu.copy(e.ray).applyMatrix4(Xf),!(this.boundingBox!==null&&vu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vu)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(lo.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,lo),n.x=lo.x,n.y=lo.y,n.z=lo.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Op?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Vf.fromBufferAttribute(s.attributes.skinIndex,e),Hf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ao.copy(t),t.set(0,0,0,0)):(ao.set(t.x,t.y,t.z,1),t.set(0,0,0)),ao.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Hf.getComponent(r);if(o!==0){let c=Vf.getComponent(r);Wf.copy(ao).applyMatrix4(n.boneInverses[c]).applyMatrix4(n.bones[c].matrixWorld),t.addScaledVector(Wf,o)}}return t.isVector4&&(t.w=ao.w),t.applyMatrix4(this.bindMatrixInverse)}},Rr=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},is=class extends zt{constructor(e=null,t=1,n=1,s,r,o,c,a,l=Pt,u=Pt,h,d){super(null,o,c,a,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$f=new Qe,Ug=new Qe,bo=class i{constructor(e=[],t=[]){this.uuid=_i(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let c=e[r]?e[r].matrixWorld:Ug;$f.multiplyMatrices(c,t[r]),$f.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new is(t,e,e,Sn,rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ze("Skeleton: No bone found with UUID:",r),o=new Rr),this.bones.push(o),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let c=n[s];e.boneInverses.push(c.toArray())}return e}},Di=class extends Bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hr=new Qe,qf=new Qe,Ya=[],Yf=new En,Og=new Qe,co=new Rt,uo=new vn,Ui=class extends Rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Og)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new En),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),Yf.copy(e.boundingBox).applyMatrix4(hr),this.boundingBox.union(Yf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),uo.copy(e.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(uo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let c=0;c<n.length;c++)n[c]=s[o+c]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(co.geometry=this.geometry,co.material=this.material,co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(n),e.ray.intersectsSphere(uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hr),qf.multiplyMatrices(n,hr),co.matrixWorld=qf,co.raycast(e,Ya);for(let o=0,c=Ya.length;o<c;o++){let a=Ya[o];a.instanceId=r,a.object=this,t.push(a)}Ya.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new is(new Float32Array(s*this.count),s,this.count,Dl,rn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let c=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=c,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ss=new vn,Fg=new tt(.5,.5),Za=new G,ss=class{constructor(e=new fn,t=new fn,n=new fn,s=new fn,r=new fn,o=new fn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){let s=this.planes,r=e.elements,o=r[0],c=r[1],a=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],y=r[12],E=r[13],w=r[14],b=r[15];if(s[0].setComponents(l-o,f-u,p-g,b-y).normalize(),s[1].setComponents(l+o,f+u,p+g,b+y).normalize(),s[2].setComponents(l+c,f+h,p+_,b+E).normalize(),s[3].setComponents(l-c,f-h,p-_,b-E).normalize(),n)s[4].setComponents(a,d,m,w).normalize(),s[5].setComponents(l-a,f-d,p-m,b-w).normalize();else if(s[4].setComponents(l-a,f-d,p-m,b-w).normalize(),t===Un)s[5].setComponents(l+a,f+d,p+m,b+w).normalize();else if(t===_r)s[5].setComponents(a,d,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(e){Ss.center.set(0,0,0);let t=Fg.distanceTo(e.center);return Ss.radius=.7071067811865476+t,Ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Za.x=s.normal.x>0?e.max.x:e.min.x,Za.y=s.normal.y>0?e.max.y:e.min.y,Za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zf=new Qe,ml=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Zf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ss),n[s].setFromProjectionMatrix(Zf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ss),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Cr=class extends gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gl=new G,xl=new G,Kf=new Qe,ho=new ns,Ka=new vn,bu=new G,jf=new G,Cs=class extends Nt{constructor(e=new tn,t=new Cr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)gl.fromBufferAttribute(t,s-1),xl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=gl.distanceTo(xl);e.setAttribute("lineDistance",new kt(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,e.ray.intersectsSphere(Ka)===!1)return;Kf.copy(s).invert(),ho.copy(e.ray).applyMatrix4(Kf);let c=r/s.getMaxScaleOnAxis(),a=c*c,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){let p=u.getX(_),y=u.getX(_+1),E=ja(this,e,ho,a,p,y,_);E&&t.push(E)}if(this.isLineLoop){let _=u.getX(g-1),m=u.getX(f),p=ja(this,e,ho,a,_,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){let p=ja(this,e,ho,a,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=ja(this,e,ho,a,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function ja(i,e,t,n,s,r,o){let c=i.geometry.attributes.position;if(gl.fromBufferAttribute(c,s),xl.fromBufferAttribute(c,r),t.distanceSqToSegment(gl,xl,bu,jf)>n)return;bu.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(bu);if(!(l<e.near||l>e.far))return{distance:l,point:jf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Jf=new G,Qf=new G,Mo=class extends Cs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Jf.fromBufferAttribute(t,s),Qf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Jf.distanceTo(Qf);e.setAttribute("lineDistance",new kt(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},So=class extends Cs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ir=class extends gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ep=new Qe,Cu=new ns,Ja=new vn,Qa=new G,wo=class extends Nt{constructor(e=new tn,t=new Ir){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(s),Ja.radius+=r,e.ray.intersectsSphere(Ja)===!1)return;ep.copy(s).invert(),Cu.copy(e.ray).applyMatrix4(ep);let c=r/s.getMaxScaleOnAxis(),a=c*c,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let m=l.getX(g);Qa.fromBufferAttribute(h,m),tp(Qa,m,a,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Qa.fromBufferAttribute(h,g),tp(Qa,g,a,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function tp(i,e,t,n,s,r,o){let c=Cu.distanceSqToPoint(i);if(c<t){let a=new G;Cu.closestPointToPoint(i,a),a.applyMatrix4(n);let l=s.ray.origin.distanceTo(a);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(c),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var To=class extends zt{constructor(e=[],t=Hi,n,s,r,o,c,a,l,u){super(e,t,n,s,r,o,c,a,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Is=class extends zt{constructor(e,t,n,s,r,o,c,a,l){super(e,t,n,s,r,o,c,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends zt{constructor(e,t,n=jn,s,r,o,c=Pt,a=Pt,l,u=ci,h=1){if(u!==ci&&u!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,c,a,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ao=class extends Oi{constructor(e,t=jn,n=Hi,s,r,o=Pt,c=Pt,a,l=ci){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,c,a,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Eo=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hi=class i extends tn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let c=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],l=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(h,2));function g(_,m,p,y,E,w,b,M,x,S,C){let A=w/x,L=b/S,O=w/2,N=b/2,H=M/2,J=x+1,Y=S+1,X=0,se=0,$=new G;for(let ie=0;ie<Y;ie++){let F=ie*L-N;for(let te=0;te<J;te++){let fe=te*A-O;$[_]=fe*y,$[m]=F*E,$[p]=H,l.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[p]=M>0?1:-1,u.push($.x,$.y,$.z),h.push(te/x),h.push(1-ie/S),X+=1}}for(let ie=0;ie<S;ie++)for(let F=0;F<x;F++){let te=d+F+J*ie,fe=d+F+J*(ie+1),W=d+(F+1)+J*(ie+1),de=d+(F+1)+J*ie;a.push(te,fe,de),a.push(fe,W,de),se+=6}c.addGroup(f,se,C),f+=se,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Fn=class i extends tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,c=Math.floor(n),a=Math.floor(s),l=c+1,u=a+1,h=e/c,d=t/a,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let y=p*d-o;for(let E=0;E<l;E++){let w=E*h-r;g.push(w,-y,0),_.push(0,0,1),m.push(E/c),m.push(1-p/a)}}for(let p=0;p<a;p++)for(let y=0;y<c;y++){let E=y+l*p,w=y+l*(p+1),b=y+1+l*(p+1),M=y+1+l*p;f.push(E,w,M),f.push(w,b,M)}this.setIndex(f),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(_,3)),this.setAttribute("uv",new kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ro=class i extends tn{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let c=[],a=[],l=[],u=[],h=e,d=(t-e)/s,f=new G,g=new tt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),a.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let _=0;_<s;_++){let m=_*(n+1);for(let p=0;p<n;p++){let y=p+m,E=y,w=y+n+1,b=y+n+2,M=y+1;c.push(E,w,M),c.push(w,b,M)}}this.setIndex(c),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};function Gs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(np(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(np(s[0])){let r=[];for(let o=0,c=s.length;o<c;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=Gs(i[t]);for(let s in n)e[s]=n[s]}return e}function np(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Bg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function dh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var gc={clone:Gs,merge:un},kg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kg,this.fragmentShader=zg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=Bg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_l=class extends Bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fi=class extends gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pc,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xn=class extends Fi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return On('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){On('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var yl=class extends gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vl=class extends gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function es(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function fo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Gg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ip(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let c=t[r]*e;for(let a=0;a!==e;++a)s[o++]=i[c+a]}return s}function Vg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var di=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let c=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(n=2,r=c);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let c=n+o>>>1;e<t[c]?o=c:n=c+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bl=class extends di{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Au,endingEnd:Au}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,c=s[r],a=s[o];if(c===void 0)switch(this.getSettings_().endingStart){case Eu:r=e,c=2*t-n;break;case Ru:r=s.length-2,c=t+s[r]-s[r+1];break;default:r=e,c=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Eu:o=e,a=2*n-t;break;case Ru:o=1,a=n+s[1]-s[0];break;default:o=e-1,a=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(a-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,E=(-1-f)*m+(1.5+f)*_+.5*g,w=f*m-f*_;for(let b=0;b!==c;++b)r[b]=p*o[u+b]+y*o[l+b]+E*o[a+b]+w*o[h+b];return r}},Ml=class extends di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==c;++d)r[d]=o[l+d]*h+o[a+d]*u;return r}},Sl=class extends di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wl=class extends di{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(n-t)/(s-t),_=1-g;for(let m=0;m!==c;++m)r[m]=o[l+m]*_+o[a+m]*g;return r}let d=c*2,f=e-1;for(let g=0;g!==c;++g){let _=o[l+g],m=o[a+g],p=f*d+g*2,y=h[p],E=h[p+1],w=e*d+g*2,b=u[w],M=u[w+1],x=Wg(n,t,y,b,s);r[g]=Jp(x,_,E,M,m)}return r}};function Jp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Hg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Wg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let c=Jp(r,e,t,n,s)-i;if(Math.abs(c)<1e-10)break;let a=Hg(r,e,t,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-c/a))}return r}var bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=es(t,this.TimeBufferType),this.values=es(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:es(e.times,Array),values:es(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),fo(e.settings)&&(n.settings={inTangents:es(e.settings.inTangents,Array),outTangents:es(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ws:t=this.InterpolantFactoryMethodDiscrete;break;case Ts:t=this.InterpolantFactoryMethodLinear;break;case il:t=this.InterpolantFactoryMethodSmooth;break;case Tu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ws;case this.InterpolantFactoryMethodLinear:return Ts;case this.InterpolantFactoryMethodSmooth:return il;case this.InterpolantFactoryMethodBezier:return Tu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;fo(this.settings)&&(sp(this.settings.inTangents,e),sp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;fo(this.settings)&&(rp(this.settings.inTangents,e),rp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==r;c++){let a=n[c];if(typeof a=="number"&&isNaN(a)){et("KeyframeTrack: Time is not a valid number.",this,c,a),e=!1;break}if(o!==null&&o>a){et("KeyframeTrack: Out of order keys.",this,c,a,o),e=!1;break}o=a}if(s!==void 0&&tg(s))for(let c=0,a=s.length;c!==a;++c){let l=s[c];if(isNaN(l)){et("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===il,r=e.length-1,o=1;for(let c=1;c<r;++c){let a=!1,l=e[c],u=e[c+1];if(l!==u&&(c!==1||l!==e[0]))if(s)a=!0;else{let h=c*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let _=t[h+g];if(_!==t[d+g]||_!==t[f+g]){a=!0;break}}}if(a){if(c!==o){e[o]=e[c];let h=c*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let c=r*n,a=o*n,l=0;l!==n;++l)t[a+l]=t[c+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function sp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function rp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Ts;var Bi=class extends bn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=ws;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Co.prototype.ValueTypeName="color";var ki=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};ki.prototype.ValueTypeName="number";var Tl=class extends di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=(n-t)/(s-t),l=e*c;for(let u=l+c;l!==u;l+=4)yn.slerpFlat(r,0,o,l-c,o,l,a);return r}},fi=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Tl(this.times,this.values,this.getValueSize(),e)}};fi.prototype.ValueTypeName="quaternion";fi.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends bn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=ws;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Gi.prototype.ValueTypeName="vector";var Pr=class{constructor(e="",t=-1,n=[],s=Fp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=_i(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,c=n.length;o!==c;++o)t.push($g(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(bn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let c=0;c<r;c++){let a=[],l=[];a.push((c+r-1)%r,c,(c+1)%r),l.push(0,1,0);let u=Gg(a);a=ip(a,1,u),l=ip(l,1,u),!s&&a[0]===0&&(a.push(r),l.push(l[0])),o.push(new ki(".morphTargetInfluences["+t[c].name+"]",a,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let c=0,a=e.length;c<a;c++){let l=e[c],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let o=[];for(let c in s)o.push(this.CreateFromMorphTargetSequence(c,s[c],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Xg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ki;case"vector":case"vector2":case"vector3":case"vector4":return Gi;case"color":return Co;case"quaternion":return fi;case"bool":case"boolean":return Bi;case"string":return zi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function $g(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Xg(i.type);if(i.times===void 0){let n=[],s=[];Vg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),fo(i.settings)&&(t.settings={inTangents:es(i.settings.inTangents,Float32Array),outTangents:es(i.settings.outTangents,Float32Array)}),t}var ai={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(op(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!op(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function op(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Al=class{constructor(e,t,n){let s=this,r=!1,o=0,c=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){c++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,c),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,c),o===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qp=new Al,pi=class{constructor(e){this.manager=e!==void 0?e:Qp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pi={},Iu=class extends Error{constructor(e,t){super(e),this.response=t}},Lr=class extends pi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ai.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Pi[e]!==void 0){Pi[e].push({onLoad:t,onProgress:n,onError:s});return}Pi[e]=[],Pi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),c=this.mimeType,a=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Pi[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,m=new ReadableStream({start(p){y();function y(){h.read().then(({done:E,value:w})=>{if(E)p.close();else{_+=w.byteLength;let b=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let M=0,x=u.length;M<x;M++){let S=u[M];S.onProgress&&S.onProgress(b)}p.enqueue(w),y()}},E=>{p.error(E)})}}});return new Response(m)}else throw new Iu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(a){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,c));case"json":return l.json();default:if(c==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(c),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{ai.add(`file:${e}`,l);let u=Pi[e];delete Pi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=Pi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Pi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var dr=new WeakMap,El=class extends pi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ai.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=dr.get(o);h===void 0&&(h=[],dr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let c=yr("img");function a(){u(),t&&t(this);let h=dr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}dr.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),ai.remove(`image:${e}`);let d=dr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}dr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){c.removeEventListener("load",a,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",a,!1),c.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),ai.add(`image:${e}`,c),r.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var Io=class extends pi{constructor(e){super(e)}load(e,t,n,s){let r=new zt,o=new El(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(c){r.image=c,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ps=class extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Po=class extends Ps{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Mu=new Qe,ap=new G,lp=new G,Nr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ap.setFromMatrixPosition(e.matrixWorld),t.position.copy(ap),lp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Mu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Mu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,c=s?s.w/r.y:1,a=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===_r||e.reversedDepth?t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(Mu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},el=new G,tl=new yn,oi=new G,Lo=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(el,tl,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,tl,oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(el,tl,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,tl,oi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Qi=new G,cp=new tt,up=new tt,Yt=class extends Lo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=As*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return As*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,cp,up),t.subVectors(up,cp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(po*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*n/l,s*=o.width/a,n*=o.height/l}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pu=class extends Nr{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=As*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},No=class extends Ps{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Pu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Lu=class extends Nr{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0}},Ls=class extends Ps{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Lu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ns=class extends Lo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,c=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,c-=u*this.view.offsetY,a=c-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Nu=class extends Nr{constructor(){super(new Ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ds=class extends Ps{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new Nu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Vi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Su=new WeakMap,Do=class extends pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ai.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{Su.has(o)===!0?(s&&s(Su.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let c={};c.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",c.headers=this.requestHeader,c.priority=this.priority,c.cache=this.cache,c.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let a=fetch(e,c).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ai.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Su.set(a,l),ai.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ai.add(`image-bitmap:${e}`,a),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var fr=-90,pr=1,Dr=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(fr,pr,e,t);s.layers=this.layers,this.add(s);let r=new Yt(fr,pr,e,t);r.layers=this.layers,this.add(r);let o=new Yt(fr,pr,e,t);o.layers=this.layers,this.add(o);let c=new Yt(fr,pr,e,t);c.layers=this.layers,this.add(c);let a=new Yt(fr,pr,e,t);a.layers=this.layers,this.add(a);let l=new Yt(fr,pr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,c,a]=t;for(let l of t)this.remove(l);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,c,a,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Rl=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var fh="\\[\\]\\.:\\/",qg=new RegExp("["+fh+"]","g"),ph="[^"+fh+"]",Yg="[^"+fh.replace("\\.","")+"]",Zg=/((?:WC+[\/:])*)/.source.replace("WC",ph),Kg=/(WCOD+)?/.source.replace("WCOD",Yg),jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),Jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),Qg=new RegExp("^"+Zg+Kg+jg+Jg+"$"),ex=["material","materials","bones","map"],nl=["__proto__","constructor","prototype"],Du=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qg,"")}static parseTrackName(e){let t=Qg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ex.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===t||c.uuid===t)return c;let a=n(c.children);if(a)return a}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(nl.includes(n)||nl.includes(t.objectIndex)||nl.includes(s)||nl.includes(r)){et("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;et("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){et("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Du;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var DM=new Float32Array(1);var hp=new Qe,Us=class{constructor(e,t,n=0,s=1/0){this.ray=new ns(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):et("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hp),this}intersectObject(e,t=!0,n=[]){return Uu(e,this,n,t),n.sort(dp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Uu(e[s],this,n,t);return n.sort(dp),n}};function dp(i,e){return i.distance-e.distance}function Uu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,c=r.length;o<c;o++)Uu(r[o],e,t,!0)}}var vh=class vh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};vh.prototype.isMatrix2=!0;var Ou=vh;function mh(i,e,t,n){let s=tx(n);switch(t){case th:return i*e;case Dl:return i*e/s.components*s.byteLength;case Ul:return i*e/s.components*s.byteLength;case os:return i*e*2/s.components*s.byteLength;case Ol:return i*e*2/s.components*s.byteLength;case nh:return i*e*3/s.components*s.byteLength;case Sn:return i*e*4/s.components*s.byteLength;case Fl:return i*e*4/s.components*s.byteLength;case Bo:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zo:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kl:case Gl:return Math.max(i,16)*Math.max(e,8)/4;case Bl:case zl:return Math.max(i,8)*Math.max(e,8)/2;case Vl:case Hl:case Xl:case $l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wl:case Vo:case ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ec:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case rc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case lc:case cc:case uc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hc:case dc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ho:case fc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tx(i){switch(i){case Mn:case ju:return{byteLength:1,components:1};case Br:case Ju:case Rn:return{byteLength:2,components:1};case Ll:case Nl:return{byteLength:2,components:4};case jn:case Pl:case rn:return{byteLength:4,components:1};case Qu:case eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function bm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function rx(i){let e=new WeakMap;function t(a,l){let u=a.array,h=a.usage,d=u.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,u,h),a.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,u){let h=l.array,d=l.updateRanges;if(i.bindBuffer(u,a),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let _=d[f],m=d[g];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,d[f]=m)}d.length=f+1;for(let g=0,_=d.length;g<_;g++){let m=d[g];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a,l){return a.start-l.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function c(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,l),u.version=a.version}}return{get:r,remove:o,update:c}}var ox=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ax=`#ifdef USE_ALPHAHASH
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
#endif`,lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ux=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dx=`#ifdef USE_AOMAP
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
#endif`,fx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,px=`#ifdef USE_BATCHING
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
#endif`,mx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_x=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yx=`#ifdef USE_IRIDESCENCE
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
#endif`,vx=`#ifdef USE_BUMPMAP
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
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cx=`#define PI 3.141592653589793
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
} // validated`,Ix=`vec3 transformedNormal = objectNormal;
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
#endif`,Px=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ux="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ox=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$x=`#ifdef USE_GRADIENTMAP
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
}`,qx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jx=`#ifdef USE_ANISOTROPY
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
#endif`,Jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n_=`PhysicalMaterial material;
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
#endif`,i_=`uniform sampler2D dfgLUT;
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
}`,s_=`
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
#endif`,r_=`#if defined( RE_IndirectDiffuse )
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
#endif`,o_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,l_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m_=`#if defined( USE_POINTS_UV )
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
#endif`,g_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,__=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y_=`#if defined( USE_MORPHCOLORS )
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
#endif`,v_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b_=`#ifdef USE_MORPHTARGETS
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
#endif`,M_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,R_=`#ifdef USE_NORMALMAP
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
#endif`,C_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W_=`float getShadowMask() {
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
}`,X_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$_=`#ifdef USE_SKINNING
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
#endif`,q_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y_=`#ifdef USE_SKINNING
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
#endif`,Z_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q_=`#ifdef USE_TRANSMISSION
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
#endif`,ey=`#ifdef USE_TRANSMISSION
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
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ry=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,oy=`uniform sampler2D t2D;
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
}`,ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ly=`uniform float backgroundBlurriness;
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
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`#include <common>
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
}`,dy=`#if DEPTH_PACKING == 3200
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
}`,fy=`#define DISTANCE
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
}`,py=`#define DISTANCE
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
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`uniform float scale;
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
}`,_y=`uniform vec3 diffuse;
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
}`,yy=`#include <common>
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
}`,vy=`uniform vec3 diffuse;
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
}`,by=`#define LAMBERT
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
}`,My=`#define LAMBERT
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
}`,Sy=`#define MATCAP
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
}`,wy=`#define MATCAP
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
}`,Ty=`#define NORMAL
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
}`,Ay=`#define NORMAL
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
}`,Ey=`#define PHONG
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
}`,Ry=`#define PHONG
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
}`,Cy=`#define STANDARD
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
}`,Iy=`#define STANDARD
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
}`,Py=`#define TOON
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
}`,Ly=`#define TOON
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
}`,Ny=`uniform float size;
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Uy=`#include <common>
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
}`,Oy=`uniform vec3 color;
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
}`,Fy=`uniform float rotation;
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
}`,By=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:ox,alphahash_pars_fragment:ax,alphamap_fragment:lx,alphamap_pars_fragment:cx,alphatest_fragment:ux,alphatest_pars_fragment:hx,aomap_fragment:dx,aomap_pars_fragment:fx,batching_pars_vertex:px,batching_vertex:mx,begin_vertex:gx,beginnormal_vertex:xx,bsdfs:_x,iridescence_fragment:yx,bumpmap_pars_fragment:vx,clipping_planes_fragment:bx,clipping_planes_pars_fragment:Mx,clipping_planes_pars_vertex:Sx,clipping_planes_vertex:wx,color_fragment:Tx,color_pars_fragment:Ax,color_pars_vertex:Ex,color_vertex:Rx,common:Cx,defaultnormal_vertex:Ix,displacementmap_pars_vertex:Px,displacementmap_vertex:Lx,emissivemap_fragment:Nx,emissivemap_pars_fragment:Dx,colorspace_fragment:Ux,colorspace_pars_fragment:Ox,envmap_fragment:Fx,envmap_common_pars_fragment:Bx,envmap_pars_fragment:kx,envmap_pars_vertex:zx,envmap_physical_pars_fragment:jx,envmap_vertex:Gx,fog_vertex:Vx,fog_pars_vertex:Hx,fog_fragment:Wx,fog_pars_fragment:Xx,gradientmap_pars_fragment:$x,lightmap_pars_fragment:qx,lights_lambert_fragment:Yx,lights_lambert_pars_fragment:Zx,lights_pars_begin:Kx,lights_toon_fragment:Jx,lights_toon_pars_fragment:Qx,lights_phong_fragment:e_,lights_phong_pars_fragment:t_,lights_physical_fragment:n_,lights_physical_pars_fragment:i_,lights_fragment_begin:s_,lights_fragment_maps:r_,lights_fragment_end:o_,lightprobes_pars_fragment:a_,logdepthbuf_fragment:l_,logdepthbuf_pars_fragment:c_,logdepthbuf_pars_vertex:u_,logdepthbuf_vertex:h_,map_fragment:d_,map_pars_fragment:f_,map_particle_fragment:p_,map_particle_pars_fragment:m_,metalnessmap_fragment:g_,metalnessmap_pars_fragment:x_,morphinstance_vertex:__,morphcolor_vertex:y_,morphnormal_vertex:v_,morphtarget_pars_vertex:b_,morphtarget_vertex:M_,normal_fragment_begin:S_,normal_fragment_maps:w_,normal_pars_fragment:T_,normal_pars_vertex:A_,normal_vertex:E_,normalmap_pars_fragment:R_,clearcoat_normal_fragment_begin:C_,clearcoat_normal_fragment_maps:I_,clearcoat_pars_fragment:P_,iridescence_pars_fragment:L_,opaque_fragment:N_,packing:D_,premultiplied_alpha_fragment:U_,project_vertex:O_,dithering_fragment:F_,dithering_pars_fragment:B_,roughnessmap_fragment:k_,roughnessmap_pars_fragment:z_,shadowmap_pars_fragment:G_,shadowmap_pars_vertex:V_,shadowmap_vertex:H_,shadowmask_pars_fragment:W_,skinbase_vertex:X_,skinning_pars_vertex:$_,skinning_vertex:q_,skinnormal_vertex:Y_,specularmap_fragment:Z_,specularmap_pars_fragment:K_,tonemapping_fragment:j_,tonemapping_pars_fragment:J_,transmission_fragment:Q_,transmission_pars_fragment:ey,uv_pars_fragment:ty,uv_pars_vertex:ny,uv_vertex:iy,worldpos_vertex:sy,background_vert:ry,background_frag:oy,backgroundCube_vert:ay,backgroundCube_frag:ly,cube_vert:cy,cube_frag:uy,depth_vert:hy,depth_frag:dy,distance_vert:fy,distance_frag:py,equirect_vert:my,equirect_frag:gy,linedashed_vert:xy,linedashed_frag:_y,meshbasic_vert:yy,meshbasic_frag:vy,meshlambert_vert:by,meshlambert_frag:My,meshmatcap_vert:Sy,meshmatcap_frag:wy,meshnormal_vert:Ty,meshnormal_frag:Ay,meshphong_vert:Ey,meshphong_frag:Ry,meshphysical_vert:Cy,meshphysical_frag:Iy,meshtoon_vert:Py,meshtoon_frag:Ly,points_vert:Ny,points_frag:Dy,shadow_vert:Uy,shadow_frag:Oy,sprite_vert:Fy,sprite_frag:By},Yo=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new To(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hi(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Os});r.uniforms.tEquirect.value=t;let o=new Rt(s,r),c=t.minFilter;return t.minFilter===gi&&(t.minFilter=Zt),new Dr(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},yc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Dr(1,10,null),this._boxMesh=new Rt(new hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Hi||e.mapping===rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=tm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=em(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=em(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vc(i,e,t){return new Yo(i,{minFilter:gi,generateMipmaps:e,type:Rn,colorSpace:pn,depthBuffer:t})}function Vr(i,e,t){return new Bn({name:i,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:_n,blending:Os,depthTest:!1,depthWrite:!1})}function em(i){return Vr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tm(i){return Vr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ky=256,nm=256,zy=512,Sh=class{constructor(e){this._cubeMapGenerator=new yc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Xo(6/r),16),ky),c=Math.min(2*o,nm),a=2/c,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-a*a/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=vc(o,!1,!1),n.texture.minFilter=Zt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Gy());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/c),d.sourceSize.value=c,d.radius.value=o>16?Math.ceil(4*u/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Hi||e.mapping===rs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Xo(s),nm),zy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Gy(){return Vr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Be={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},vi={basic:{uniforms:un([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:un([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:un([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:un([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:un([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ye(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:un([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:un([Be.points,Be.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:un([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:un([Be.common,Be.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:un([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:un([Be.sprite,Be.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:un([Be.common,Be.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:un([Be.lights,Be.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};vi.physical={uniforms:un([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var xc={r:0,b:0,g:0},Vy=new Qe,Mm=new rt;Mm.set(-1,0,0,0,1,0,0,0,1);function Hy(i,e,t,n,s,r){let o=new Ye(0),c=s===!0?0:1,a,l,u=null,h=0,d=null,f=new WeakMap,g=null;function _(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture){let x=M.mapping;(x===Hi||x===rs||x===ks||x===Oo)&&b.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(b):M=e.get(M)}return M}function m(b){let M=b.background,x=f.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(b,x));let S=b.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==S){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new Sh(i)),x.renderTarget=g.fromTexture(M,S,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function p(b){let M=!1,x=_(b);x===null?E(o,c):x&&x.isColor&&(E(x,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(b,M){let x=_(M);x&&x.isCubeTexture?(l===void 0&&(l=new Rt(new hi(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:Gs(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Vy.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Mm),l.material.toneMapped=dt.getTransfer(x.colorSpace)!==St,(u!==x||h!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(a===void 0&&(a=new Rt(new Fn(2,2),new Bn({name:"BackgroundMaterial",uniforms:Gs(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=x,a.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,a.material.toneMapped=dt.getTransfer(x.colorSpace)!==St,x.matrixAutoUpdate===!0&&x.updateMatrix(),a.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||d!==i.toneMapping)&&(a.material.needsUpdate=!0,u=x,h=x.version,d=i.toneMapping),a.layers.enableAll(),b.unshift(a,a.geometry,a.material,0,0,null))}function E(b,M){b.getRGB(xc,dh(i)),t.buffers.color.setClear(xc.r,xc.g,xc.b,M,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(b,M=1){o.set(b),c=M,E(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,E(o,c)},render:p,addToRenderList:y,dispose:w}}function Wy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function c(L,O,N,H,J){let Y=!1,X=h(L,H,N,O);r!==X&&(r=X,l(r.object)),Y=f(L,H,N,J),Y&&g(L,H,N,J),J!==null&&e.update(J,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,w(L,O,N,H),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function a(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function h(L,O,N,H){let J=H.wireframe===!0,Y=n[O.id];Y===void 0&&(Y={},n[O.id]=Y);let X=L.isInstancedMesh===!0?L.id:0,se=Y[X];se===void 0&&(se={},Y[X]=se);let $=se[N.id];$===void 0&&($={},se[N.id]=$);let ie=$[J];return ie===void 0&&(ie=d(a()),$[J]=ie),ie}function d(L){let O=[],N=[],H=[];for(let J=0;J<t;J++)O[J]=0,N[J]=0,H[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:N,attributeDivisors:H,object:L,attributes:{},index:null}}function f(L,O,N,H){let J=r.attributes,Y=O.attributes,X=0,se=N.getAttributes();for(let $ in se)if(se[$].location>=0){let F=J[$],te=Y[$];if(te===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(te=L.instanceColor)),F===void 0||F.attribute!==te||te&&F.data!==te.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function g(L,O,N,H){let J={},Y=O.attributes,X=0,se=N.getAttributes();for(let $ in se)if(se[$].location>=0){let F=Y[$];F===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(F=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(F=L.instanceColor));let te={};te.attribute=F,F&&F.data&&(te.data=F.data),J[$]=te,X++}r.attributes=J,r.attributesNum=X,r.index=H}function _(){let L=r.newAttributes;for(let O=0,N=L.length;O<N;O++)L[O]=0}function m(L){p(L,0)}function p(L,O){let N=r.newAttributes,H=r.enabledAttributes,J=r.attributeDivisors;N[L]=1,H[L]===0&&(i.enableVertexAttribArray(L),H[L]=1),J[L]!==O&&(i.vertexAttribDivisor(L,O),J[L]=O)}function y(){let L=r.newAttributes,O=r.enabledAttributes;for(let N=0,H=O.length;N<H;N++)O[N]!==L[N]&&(i.disableVertexAttribArray(N),O[N]=0)}function E(L,O,N,H,J,Y,X){X===!0?i.vertexAttribIPointer(L,O,N,J,Y):i.vertexAttribPointer(L,O,N,H,J,Y)}function w(L,O,N,H){_();let J=H.attributes,Y=N.getAttributes(),X=O.defaultAttributeValues;for(let se in Y){let $=Y[se];if($.location>=0){let ie=J[se];if(ie===void 0&&(se==="instanceMatrix"&&L.instanceMatrix&&(ie=L.instanceMatrix),se==="instanceColor"&&L.instanceColor&&(ie=L.instanceColor)),ie!==void 0){let F=ie.normalized,te=ie.itemSize,fe=e.get(ie);if(fe===void 0)continue;let W=fe.buffer,de=fe.type,B=fe.bytesPerElement,D=de===i.INT||de===i.UNSIGNED_INT||ie.gpuType===Pl;if(ie.isInterleavedBufferAttribute){let Q=ie.data,me=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,Se=ie.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let _e=0;_e<$.locationSize;_e++)p($.location+_e,Q.meshPerAttribute);L.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let _e=0;_e<$.locationSize;_e++)m($.location+_e);i.bindBuffer(i.ARRAY_BUFFER,W);for(let _e=0;_e<$.locationSize;_e++)E($.location+_e,te/$.locationSize,de,F,me*B,(Se+te/$.locationSize*_e)*B,D)}else{if(ie.isInstancedBufferAttribute){for(let Q=0;Q<$.locationSize;Q++)p($.location+Q,ie.meshPerAttribute);L.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Q=0;Q<$.locationSize;Q++)m($.location+Q);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Q=0;Q<$.locationSize;Q++)E($.location+Q,te/$.locationSize,de,F,te*B,te/$.locationSize*Q*B,D)}}else if(X!==void 0){let F=X[se];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv($.location,F);break;case 3:i.vertexAttrib3fv($.location,F);break;case 4:i.vertexAttrib4fv($.location,F);break;default:i.vertexAttrib1fv($.location,F)}}}}y()}function b(){C();for(let L in n){let O=n[L];for(let N in O){let H=O[N];for(let J in H){let Y=H[J];for(let X in Y)u(Y[X].object),delete Y[X];delete H[J]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;let O=n[L.id];for(let N in O){let H=O[N];for(let J in H){let Y=H[J];for(let X in Y)u(Y[X].object),delete Y[X];delete H[J]}}delete n[L.id]}function x(L){for(let O in n){let N=n[O];for(let H in N){let J=N[H];if(J[L.id]===void 0)continue;let Y=J[L.id];for(let X in Y)u(Y[X].object),delete Y[X];delete J[L.id]}}}function S(L){for(let O in n){let N=n[O],H=L.isInstancedMesh===!0?L.id:0,J=N[H];if(J!==void 0){for(let Y in J){let X=J[Y];for(let se in X)u(X[se].object),delete X[se];delete J[Y]}delete N[H],Object.keys(N).length===0&&delete n[O]}}}function C(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:C,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Xy(i,e,t){let n;function s(a){n=a}function r(a,l){i.drawArrays(n,a,l),t.update(l,n,1)}function o(a,l,u){u!==0&&(i.drawArraysInstanced(n,a,l,u),t.update(l,n,u))}function c(a,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=c}function $y(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Sn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(x){let S=x===Rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Mn&&x!==rn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=a(l);u!==l&&(Ze("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:w,maxSamples:b,samples:M}}function qy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new fn,c=new rt,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let y=r?0:n,E=y*4,w=p.clippingState||null;a.value=w,w=u(g,d,E,f);for(let b=0;b!==E;++b)w[b]=t[b];p.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=a.value,g!==!0||m===null){let p=f+_*4,y=d.matrixWorldInverse;c.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,w=f;E!==_;++E,w+=4)o.copy(h[E]).applyMatrix4(y,c),o.normal.toArray(m,w),m[w+3]=o.constant}a.value=m,a.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var im=256,Yy=3,Zy=20,Sm=256,wm=16,Ky=3,jy=new G,Jy=new Ye,Gr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:c=jy}=r,a=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=a.autoClear,d=a.autoClearColor,f=a.autoClearDepth,g=a.autoClearStencil,_=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,_===null&&(e.background=a.getClearColor(Jy));let m=new Dr(n,s,u);return m.position.copy(c),m.update(a,e),a.autoClear=h,a.autoClearColor=d,a.autoClearDepth=f,a.autoClearStencil=g,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(im,Xo(e))}_fromTexture(e,t){e.mapping===Hi||e.mapping===rs?this._setSize(e.image.length===0?im:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=vc(e,!1,!1),n=Math.log2(e)-Yy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Qy(),this._integrationMaterial=ev());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/wm);for(let o=0;o<=n;o++){let c=i.lodToRoughness(o,n);if(o>n-Ky)r.roughness.value=c,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=c>0?Math.log2(t)+.5*Math.log2(6/(Sm*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=tv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Qy(){return Vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sm}u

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
	`)}function ev(){return Vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wm}},`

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
	`)}function tv(){return Vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zy}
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
	`)}function nv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ks||f===Oo)if(e.has(d)){let g=e.get(d).texture;return c(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new Yo(g.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",l),c(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===ks||f===Oo,_=f===Hi||f===rs;if(g||_){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Gr(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return g&&y&&y.height>0||_&&y&&a(y)?(n===null&&(n=new Gr(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function c(d,f){return f===ks?d.mapping=Hi:f===Oo&&(d.mapping=rs),d}function a(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function iv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&On("WebGLRenderer: "+n+" extension not supported."),s}}}function sv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function c(g){a(g.target)}function a(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",c),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",c),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(g){let _=g.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function h(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,E=m.count>=65535?Ar:Tr,w=new E(Math.ceil(y/3)*6,1),b=w.array;if(_!==null){let x=_.array;p=_.version;for(let S=0,C=0;S<y;S+=3){let A=x[S+0],L=x[S+1],O=x[S+2];b[C++]=A,b[C++]=L,b[C++]=L,b[C++]=O,b[C++]=O,b[C++]=A}}else{p=m.version;for(let x=0,S=0;x<y;x+=3){let C=x+0,A=x+1,L=x+2;b[S++]=C,b[S++]=A,b[S++]=A,b[S++]=L,b[S++]=L,b[S++]=C}}w.version=p;let M=r.get(g);M&&e.remove(M),r.set(g,w)}function d(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&h(g)}else h(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&a(_)}}return{get:l,update:u,getWireframeAttribute:d,dispose:f}}function rv(i,e,t){let n;function s(h){n=h}let r,o;function c(h){r=h.type,o=h.bytesPerElement}function a(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function l(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,n,1)}this.setMode=s,this.setIndex=c,this.render=a,this.renderInstances=l,this.renderMultiDraw=u}function ov(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,c){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=c*(r/3);break;case i.LINES:t.lines+=c*(r/2);break;case i.LINE_STRIP:t.lines+=c*(r-1);break;case i.LINE_LOOP:t.lines+=c*r;break;case i.POINTS:t.points+=c*r;break;default:et("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function av(i,e,t){let n=new WeakMap,s=new _t;function r(o,c,a){let l=o.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(c);if(d===void 0||d.count!==h){let C=function(){x.dispose(),n.delete(c),c.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=c.morphAttributes.position!==void 0,g=c.morphAttributes.normal!==void 0,_=c.morphAttributes.color!==void 0,m=c.morphAttributes.position||[],p=c.morphAttributes.normal||[],y=c.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let w=c.attributes.position.count*E,b=1;w>e.maxTextureSize&&(b=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let M=new Float32Array(w*b*4*h),x=new _o(M,w,b,h);x.type=rn,x.needsUpdate=!0;let S=E*4;for(let A=0;A<h;A++){let L=m[A],O=p[A],N=y[A],H=w*b*4*A;for(let J=0;J<L.count;J++){let Y=J*S;f===!0&&(s.fromBufferAttribute(L,J),M[H+Y+0]=s.x,M[H+Y+1]=s.y,M[H+Y+2]=s.z,M[H+Y+3]=0),g===!0&&(s.fromBufferAttribute(O,J),M[H+Y+4]=s.x,M[H+Y+5]=s.y,M[H+Y+6]=s.z,M[H+Y+7]=0),_===!0&&(s.fromBufferAttribute(N,J),M[H+Y+8]=s.x,M[H+Y+9]=s.y,M[H+Y+10]=s.z,M[H+Y+11]=N.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new tt(w,b)},n.set(c,d),c.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=c.morphTargetsRelative?1:1-f;a.getUniforms().setValue(i,"morphTargetBaseInfluence",g),a.getUniforms().setValue(i,"morphTargetInfluences",l)}a.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function lv(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function c(){r=new WeakMap}function a(l){let u=l.target;u.removeEventListener("dispose",a),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:c}}var cv={[Hu]:"LINEAR_TONE_MAPPING",[Wu]:"REINHARD_TONE_MAPPING",[Xu]:"CINEON_TONE_MAPPING",[$u]:"ACES_FILMIC_TONE_MAPPING",[Yu]:"AGX_TONE_MAPPING",[Zu]:"NEUTRAL_TONE_MAPPING",[qu]:"CUSTOM_TONE_MAPPING"};function uv(i,e,t,n,s,r){let o=new mn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,a=null,l=null,u=new tn;u.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new kt([0,2,0,0,2,0],2));let h=new _l({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Rt(u,h),f=new Ns(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,y=null,E=[],w=!1,b=performance.now();this.setSize=function(M,x){o.setSize(M,x),c!==null&&c.setSize(M,x),a!==null&&a.setSize(M,x);for(let S=0;S<E.length;S++){let C=E[S];C.setSize&&C.setSize(M,x)}},this.setEffects=function(M){E=M,w=E.length>0&&E[0].isRenderPass===!0;let x=o.width,S=o.height;E.length>0&&c===null&&(c=new mn(x,S,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),a=new mn(x,S,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&E.some(A=>A.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&l===null&&(l=new Oi(x,S),r===!0&&(l.format=xi,l.type=zs)),o.dispose(),o.depthTexture=C?l:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let A=0;A<E.length;A++){let L=E[A];L.setSize&&L.setSize(x,S),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(M,x){if(m||M.toneMapping===mi&&E.length===0)return!1;if(y=x,x!==null){let S=x.width,C=x.height;(o.width!==S||o.height!==C)&&this.setSize(S,C)}return w===!1&&M.setRenderTarget(o),p=M.toneMapping,M.toneMapping=mi,!0},this.hasRenderPass=function(){return w},this.end=function(M){M.toneMapping=p,m=!0;let x=performance.now(),S=(x-b)/1e3;b=x;let C=o,A=c;for(let L=0;L<E.length;L++){let O=E[L];O.enabled!==!1&&(O.render(M,A,C,S),O.needsSwap!==!1&&(C=A,A=A===c?a:c))}if(g!==M.outputColorSpace||_!==M.toneMapping){g=M.outputColorSpace,_=M.toneMapping,h.defines={},dt.getTransfer(g)===St&&(h.defines.SRGB_TRANSFER="");let L=cv[_];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(y),M.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Tm=new zt,Am=new Oi(1,1),Em=new Ao(1),Rm=new _o,Cm=new pl,Im=new To,sm=[],rm=[],om=new Float32Array(16),am=new Float32Array(9),lm=new Float32Array(4);function Hr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=sm[s];if(r===void 0&&(r=new Float32Array(s),sm[s]=r),e!==0){n.toArray(r,0);for(let o=1,c=0;o!==e;++o)c+=t,i[o].toArray(r,c)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Mc(i,e){let t=rm[e];t===void 0&&(t=new Int32Array(e),rm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function hv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function mv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,n))return;lm.set(n),i.uniformMatrix2fv(this.addr,!1,lm),Jt(t,n)}}function gv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,n))return;am.set(n),i.uniformMatrix3fv(this.addr,!1,am),Jt(t,n)}}function xv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,n))return;om.set(n),i.uniformMatrix4fv(this.addr,!1,om),Jt(t,n)}}function _v(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function Mv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function Tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function Sc(i){return i.version===0&&(i.compareFunction=oh,i.needsUpdate=!0),i}function Av(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Sc(Am):r=Tm,t.setTexture2D(e||r,s)}function Ev(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Cm,s)}function Rv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Sc(Em):r=Im,t.setTextureCube(e||r,s)}function Cv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Rm,s)}function Iv(i){switch(i){case 5126:return hv;case 35664:return dv;case 35665:return fv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return xv;case 5124:case 35670:return _v;case 35667:case 35671:return yv;case 35668:case 35672:return vv;case 35669:case 35673:return bv;case 5125:return Mv;case 36294:return Sv;case 36295:return wv;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Cv}}function Pv(i,e){i.uniform1fv(this.addr,e)}function Lv(i,e){let t=Hr(e,this.size,2);i.uniform2fv(this.addr,t)}function Nv(i,e){let t=Hr(e,this.size,3);i.uniform3fv(this.addr,t)}function Dv(i,e){let t=Hr(e,this.size,4);i.uniform4fv(this.addr,t)}function Uv(i,e){let t=Hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ov(i,e){let t=Hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fv(i,e){let t=Hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Bv(i,e){i.uniform1iv(this.addr,e)}function kv(i,e){i.uniform2iv(this.addr,e)}function zv(i,e){i.uniform3iv(this.addr,e)}function Gv(i,e){i.uniform4iv(this.addr,e)}function Vv(i,e){i.uniform1uiv(this.addr,e)}function Hv(i,e){i.uniform2uiv(this.addr,e)}function Wv(i,e){i.uniform3uiv(this.addr,e)}function Xv(i,e){i.uniform4uiv(this.addr,e)}function $v(i,e,t){let n=this.cache,s=e.length,r=Mc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Sc(Am):o=Tm;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||o,r[c])}function qv(i,e,t){let n=this.cache,s=e.length,r=Mc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Cm,r[o])}function Yv(i,e,t){let n=this.cache,s=e.length,r=Mc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Sc(Em):o=Im;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||o,r[c])}function Zv(i,e,t){let n=this.cache,s=e.length,r=Mc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Rm,r[o])}function Kv(i){switch(i){case 5126:return Pv;case 35664:return Lv;case 35665:return Nv;case 35666:return Dv;case 35674:return Uv;case 35675:return Ov;case 35676:return Fv;case 5124:case 35670:return Bv;case 35667:case 35671:return kv;case 35668:case 35672:return zv;case 35669:case 35673:return Gv;case 5125:return Vv;case 36294:return Hv;case 36295:return Wv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return Zv}}var wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Iv(t.type)}},Th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kv(t.type)}},Ah=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let c=s[r];c.setValue(e,t[c.id],n)}}},bh=/(\w+)(\])?(\[|\.)?/g;function cm(i,e){i.seq.push(e),i.map[e.id]=e}function jv(i,e,t){let n=i.name,s=n.length;for(bh.lastIndex=0;;){let r=bh.exec(n),o=bh.lastIndex,c=r[1],a=r[2]==="]",l=r[3];if(a&&(c=c|0),l===void 0||l==="["&&o+2===s){cm(t,l===void 0?new wh(c,i,e):new Th(c,i,e));break}else{let h=t.map[c];h===void 0&&(h=new Ah(c),cm(t,h)),t=h}}}var zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let c=e.getActiveUniform(t,o),a=e.getUniformLocation(t,c.name);jv(c,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let c=t[r],a=n[c.id];a.needsUpdate!==!1&&c.setValue(e,a.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function um(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Jv=37297,Qv=0;function e1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let c=o+1;n.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return n.join(`
`)}var hm=new rt;function t1(i){dt._getMatrix(hm,dt.workingColorSpace,i);let e=`mat3( ${hm.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case go:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function dm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let c=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+e1(i.getShaderSource(e),c)}else return r}function n1(i,e){let t=t1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var i1={[Hu]:"Linear",[Wu]:"Reinhard",[Xu]:"Cineon",[$u]:"ACESFilmic",[Yu]:"AgX",[Zu]:"Neutral",[qu]:"Custom"};function s1(i,e){let t=i1[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _c=new G;function r1(){dt.getLuminanceCoefficients(_c);let i=_c.x.toFixed(4),e=_c.y.toFixed(4),t=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function a1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function l1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:c}}return t}function qo(i){return i!==""}function fm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var c1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(i){return i.replace(c1,u1)}function u1(i,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Eh(t)}var h1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mm(i){return i.replace(h1,d1)}function d1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var f1={[Uo]:"SHADOWMAP_TYPE_PCF",[Ur]:"SHADOWMAP_TYPE_VSM"};function p1(i){return f1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var m1={[rs]:"ENVMAP_MODE_REFRACTION"};function g1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":m1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var x1={[Vu]:"ENVMAP_BLENDING_MULTIPLY",[Dp]:"ENVMAP_BLENDING_MIX",[Up]:"ENVMAP_BLENDING_ADD"};function _1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":x1[i.combine]||"ENVMAP_BLENDING_NONE"}function y1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,c=t.fragmentShader,a=p1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=g1(t),h=_1(t),d=o1(t),f=a1(r),g=s.createProgram(),_,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qo).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qo).join(`
`),m.length>0&&(m+=`
`)):(_=[gm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),m=[gm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?ht.tonemapping_pars_fragment:"",t.toneMapping!==mi?s1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,n1("linearToOutputTexel",t.outputColorSpace),r1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qo).join(`
`)),o=Eh(o),o=fm(o,t),o=pm(o,t),c=Eh(c),c=fm(c,t),c=pm(c,t),o=mm(o),c=mm(c),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=p+_+o,E=p+m+c,w=um(s,s.VERTEX_SHADER,y),b=um(s,s.FRAGMENT_SHADER,E);s.attachShader(g,w),s.attachShader(g,b),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(w)||"",N=s.getShaderInfoLog(b)||"",H=L.trim(),J=O.trim(),Y=N.trim(),X=!0,se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,b);else{let $=dm(s,w,"vertex"),ie=dm(s,b,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+H+`
`+$+`
`+ie)}else H!==""?Ze("WebGLProgram: Program Info Log:",H):(J===""||Y==="")&&(se=!1);se&&(A.diagnostics={runnable:X,programLog:H,vertexShader:{log:J,prefix:_},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(w),s.deleteShader(b),x=new zr(s,g),S=l1(s,g)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,Jv)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=b,this}var v1=0,Rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ch(e),t.set(e,n)),n}},Ch=class{constructor(e){this.id=v1++,this.code=e,this.usedTimes=0}};function b1(i){return i===os||i===Vo||i===Ho}function M1(i,e,t,n,s,r){let o=new Mr,c=new Rh,a=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return a.add(x),x===0?"uv":`uv${x}`}function g(x,S,C,A,L,O){let N=A.fog,H=L.geometry,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=e.get(x.envMap||J,Y),se=d[x.type],$=n.precision;x.precision!==null&&($=n.getMaxPrecision(x.precision),$!==x.precision&&Ze("WebGLProgram.getParameters:",x.precision,"not supported, using",$,"instead."));let ie=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,F=ie!==void 0?ie.length:0,te=0;H.morphAttributes.position!==void 0&&(te=1),H.morphAttributes.normal!==void 0&&(te=2),H.morphAttributes.color!==void 0&&(te=3);let fe,W,de,B;if(se){let Fe=vi[se];fe=Fe.vertexShader,W=Fe.fragmentShader}else{fe=x.vertexShader,W=x.fragmentShader;let Fe=c.getVertexShaderStage(x),ct=c.getFragmentShaderStage(x);c.update(x,Fe,ct),de=Fe.id,B=ct.id}let D=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),me=L.isInstancedMesh===!0,Se=L.isBatchedMesh===!0,_e=!!x.map,ze=!!x.matcap,Ce=!!X,Ee=Ce&&X.isPMREMTexture===!0,qe=!!x.aoMap,it=!!x.lightMap,Ke=!!x.bumpMap&&x.wireframe===!1,q=!!x.normalMap,ye=!!x.displacementMap,De=!!x.emissiveMap,z=!!x.metalnessMap,P=!!x.roughnessMap,K=x.anisotropy>0,I=x.clearcoat>0,he=x.diffuseRoughness>0,j=x.dispersion>0,pe=x.retroreflectivity>0,V=x.iridescence>0,Re=x.sheen>0,xe=x.transmission>0,Ue=K&&!!x.anisotropyMap,R=I&&!!x.clearcoatMap,v=I&&!!x.clearcoatNormalMap,Z=I&&!!x.clearcoatRoughnessMap,ge=he&&!!x.diffuseRoughnessMap,ce=V&&!!x.iridescenceMap,ve=V&&!!x.iridescenceThicknessMap,Te=Re&&!!x.sheenColorMap,oe=Re&&!!x.sheenRoughnessMap,ae=!!x.specularMap,Ae=!!x.specularColorMap,Ge=!!x.specularIntensityMap,U=xe&&!!x.transmissionMap,ue=xe&&!!x.thicknessMap,be=!!x.gradientMap,we=!!x.alphaMap,Pe=x.alphaTest>0,Oe=!!x.alphaHash,nt=!!x.extensions,Me=mi;x.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Me=i.toneMapping);let at=Ee?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,$e={shaderID:se,shaderType:x.type,shaderName:x.name,vertexShader:fe,fragmentShader:W,defines:x.defines,customVertexShaderID:de,customFragmentShaderID:B,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:$,batching:Se,batchingColor:Se&&L._colorsTexture!==null,instancing:me,instancingColor:me&&L.instanceColor!==null,instancingMorph:me&&L.morphTexture!==null,outputColorSpace:D===null?i.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:_e,matcap:ze,envMap:Ce,envMapMode:Ce&&X.mapping,envMapPMREM:Ee,envMapMaxLod:Ee?at.length-1:null,envMapSize:Ee?at[0].width:null,aoMap:qe,lightMap:it,bumpMap:Ke,normalMap:q,displacementMap:ye,emissiveMap:De,normalMapObjectSpace:q&&x.normalMapType===kp,normalMapTangentSpace:q&&x.normalMapType===pc,packedNormalMap:q&&x.normalMapType===pc&&b1(x.normalMap.format),metalnessMap:z,roughnessMap:P,anisotropy:K,anisotropyMap:Ue,clearcoat:I,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:Z,diffuseRoughness:he,diffuseRoughnessMap:ge,dispersion:j,retroreflection:pe,iridescence:V,iridescenceMap:ce,iridescenceThicknessMap:ve,sheen:Re,sheenColorMap:Te,sheenRoughnessMap:oe,specularMap:ae,specularColorMap:Ae,specularIntensityMap:Ge,transmission:xe,transmissionMap:U,thicknessMap:ue,gradientMap:be,opaque:x.transparent===!1&&x.blending===Or&&x.alphaToCoverage===!1,alphaMap:we,alphaTest:Pe,alphaHash:Oe,combine:x.combine,mapUv:_e&&f(x.map.channel),aoMapUv:qe&&f(x.aoMap.channel),lightMapUv:it&&f(x.lightMap.channel),bumpMapUv:Ke&&f(x.bumpMap.channel),normalMapUv:q&&f(x.normalMap.channel),displacementMapUv:ye&&f(x.displacementMap.channel),emissiveMapUv:De&&f(x.emissiveMap.channel),metalnessMapUv:z&&f(x.metalnessMap.channel),roughnessMapUv:P&&f(x.roughnessMap.channel),anisotropyMapUv:Ue&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:oe&&f(x.sheenRoughnessMap.channel),specularMapUv:ae&&f(x.specularMap.channel),specularColorMapUv:Ae&&f(x.specularColorMap.channel),specularIntensityMapUv:Ge&&f(x.specularIntensityMap.channel),transmissionMapUv:U&&f(x.transmissionMap.channel),thicknessMapUv:ue&&f(x.thicknessMap.channel),alphaMapUv:we&&f(x.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(q||K),vertexNormals:!!H.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!H.attributes.uv&&(_e||we),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||H.attributes.normal===void 0&&q===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Q,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:te,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:_e&&x.map.isVideoTexture===!0&&dt.getTransfer(x.map.colorSpace)===St,decodeVideoTextureEmissive:De&&x.emissiveMap.isVideoTexture===!0&&dt.getTransfer(x.emissiveMap.colorSpace)===St,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===nn,flipSided:x.side===_n,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:nt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&x.extensions.multiDraw===!0||Se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return $e.vertexUv1s=a.has(1),$e.vertexUv2s=a.has(2),$e.vertexUv3s=a.has(3),a.clear(),$e}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)S.push(C),S.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(S,x),p(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function p(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let S=d[x.type],C;if(S){let A=vi[S];C=gc.clone(A.uniforms)}else C=x.uniforms;return C}function E(x,S){let C=u.get(S);return C!==void 0?++C.usedTimes:(C=new y1(i,S,x,s),l.push(C),u.set(S,C)),C}function w(x){if(--x.usedTimes===0){let S=l.indexOf(x);l[S]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){c.remove(x)}function M(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:E,releaseProgram:w,releaseShaderCache:b,programs:l,dispose:M}}function S1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let c=i.get(o);return c===void 0&&(c={},i.set(o,c)),c}function n(o){i.delete(o)}function s(o,c,a){i.get(o)[c]=a}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function w1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function xm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _m(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function c(d,f,g,_,m,p){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:p},i[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=g,y.materialVariant=o(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=m,y.group=p),e++,y}function a(d,f,g,_,m,p,y){y.reversedDepth===!0&&(m=-m);let E=c(d,f,g,_,m,p);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function l(d,f,g,_,m,p){let y=c(d,f,g,_,m,p);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function u(d,f){t.length>1&&t.sort(d||w1),n.length>1&&n.sort(f||xm),s.length>1&&s.sort(f||xm)}function h(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:u}}function T1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new _m,i.set(n,[o])):s>=r.length?(o=new _m,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function A1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Ye};break;case"SpotLight":t={position:new G,direction:new G,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function E1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var R1=0;function C1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function I1(i){let e=new A1,t=E1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Qe,o=new Qe;function c(l){let u=0,h=0,d=0,f=0,g=0,_=0,m=0,p=0,y=0,E=0,w=0,b=0,M=0,x=0,S=0,C=0;l.sort(C1);for(let L=0,O=l.length;L<O;L++){let N=l[L],H=N.color,J=N.intensity,Y=N.distance,X=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===os?X=N.shadow.map.texture:X=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=H.r*J,h+=H.g*J,d+=H.b*J;else if(N.isSunLight){let se=e.get(N);if(se.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,ie=t.get(N);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[g]=ie,n.sunShadowMap[g]=X;let F=$.getViewportCount();for(let te=0;te<F;te++)n.sunShadowMatrix[_+te]=$.getMatrix(te),n.sunShadowCascade[_+te]=$._cascadeData[te];_+=F,g++}n.sun[f]=se,f++}else if(N.isDirectionalLight){let se=e.get(N);if(se.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,ie=t.get(N);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,n.directionalShadow[m]=ie,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=N.shadow.matrix,b++}n.directional[m]=se,m++}else if(N.isSpotLight){let se=e.get(N);se.position.setFromMatrixPosition(N.matrixWorld),se.color.copy(H).multiplyScalar(J),se.distance=Y,se.coneCos=Math.cos(N.angle),se.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),se.decay=N.decay,n.spot[y]=se;let $=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,$.updateMatrices(N),N.castShadow&&C++),n.spotLightMatrix[y]=$.matrix,N.castShadow){let ie=t.get(N);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,n.spotShadow[y]=ie,n.spotShadowMap[y]=X,x++}y++}else if(N.isRectAreaLight){let se=e.get(N);se.color.copy(H).multiplyScalar(J),se.halfWidth.set(N.width*.5,0,0),se.halfHeight.set(0,N.height*.5,0),n.rectArea[E]=se,E++}else if(N.isPointLight){let se=e.get(N);if(se.color.copy(N.color).multiplyScalar(N.intensity),se.distance=N.distance,se.decay=N.decay,N.castShadow){let $=N.shadow,ie=t.get(N);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,ie.shadowCameraNear=$.camera.near,ie.shadowCameraFar=$.camera.far,n.pointShadow[p]=ie,n.pointShadowMap[p]=X,n.pointShadowMatrix[p]=N.shadow.matrix,M++}n.point[p]=se,p++}else if(N.isHemisphereLight){let se=e.get(N);se.skyColor.copy(N.color).multiplyScalar(J),se.groundColor.copy(N.groundColor).multiplyScalar(J),n.hemi[w]=se,w++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==p||A.spotLength!==y||A.rectAreaLength!==E||A.hemiLength!==w||A.numSunShadows!==g||A.numDirectionalShadows!==b||A.numPointShadows!==M||A.numSpotShadows!==x||A.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=E,n.point.length=p,n.hemi.length=w,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,A.sunLength=f,A.directionalLength=m,A.pointLength=p,A.spotLength=y,A.rectAreaLength=E,A.hemiLength=w,A.numSunShadows=g,A.numDirectionalShadows=b,A.numPointShadows=M,A.numSpotShadows=x,A.numSpotMaps=S,n.version=R1++)}function a(l,u){let h=0,d=0,f=0,g=0,_=0,m=0,p=u.matrixWorldInverse;for(let y=0,E=l.length;y<E;y++){let w=l[y];if(w.isSunLight){let b=n.sun[h];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(p),h++}else if(w.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),d++}else if(w.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),g++}else if(w.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(w.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(w.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:c,setupView:a,state:n}}function ym(i){let e=new I1(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function c(h){n.push(h)}function a(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:c}}function P1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),c;return o===void 0?(c=new ym(i),e.set(s,[c])):r>=o.length?(c=new ym(i),o.push(c)):c=o[r],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var L1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N1=`uniform sampler2D shadow_pass;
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
}`,D1=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],U1=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],vm=new Qe,$o=new G,Mh=new G;function O1(i,e,t){let n=new ss,s=new tt,r=new tt,o=new _t,c=new yl,a=new vl,l={},u=t.maxTextureSize,h={[kn]:_n,[_n]:kn,[nn]:nn},d=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:L1,fragmentShader:N1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new tn;g.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Rt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uo;let p=this.type;this.render=function(M,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===mp&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Uo);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Os),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let N=p!==this.type;N&&x.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(J=>J.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,J=M.length;H<J;H++){let Y=M[H],X=Y.shadow;if(X===void 0){Ze("WebGLShadowMap:",Y,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let se=X.getFrameExtents();s.multiply(se),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/se.x),s.x=r.x*se.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/se.y),s.y=r.y*se.y,X.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=$,X.map===null||N===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Ur){if(Y.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new mn(s.x,s.y,{format:os,type:Rn,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),X.map.texture.name=Y.name+".shadowMap",X.map.depthTexture=new Oi(s.x,s.y,rn),X.map.depthTexture.name=Y.name+".shadowMapDepth",X.map.depthTexture.format=ci,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Pt,X.map.depthTexture.magFilter=Pt}else Y.isPointLight?(X.map=new Yo(s.x),X.map.depthTexture=new Ao(s.x,jn)):(X.map=new mn(s.x,s.y),X.map.depthTexture=new Oi(s.x,s.y,jn)),X.map.depthTexture.name=Y.name+".shadowMap",X.map.depthTexture.format=ci,this.type===Uo?(X.map.depthTexture.compareFunction=$?rh:sh,X.map.depthTexture.minFilter=Zt,X.map.depthTexture.magFilter=Zt):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Pt,X.map.depthTexture.magFilter=Pt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let ie=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Y.isPointLight!==!0&&X.updateMatrices(Y,S);let F=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:S.layers;for(let te=0;te<ie;te++){let fe=X.getCamera(te);if(Y.isPointLight){let W=X.camera,de=X.matrix,B=Y.distance||W.far;B!==W.far&&(W.far=B,W.updateProjectionMatrix()),$o.setFromMatrixPosition(Y.matrixWorld),W.position.copy($o),Mh.copy(W.position),Mh.add(D1[te]),W.up.copy(U1[te]),W.lookAt(Mh),W.updateMatrixWorld(),de.makeTranslation(-$o.x,-$o.y,-$o.z),vm.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),X._frustum.setFromProjectionMatrix(vm,W.coordinateSystem,W.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,te),i.clear();else{te===0&&(i.setRenderTarget(X.map),i.clear());let W=X.getViewport(te);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),O.viewport(o)}n=X.getFrustum(te),w(x,S,fe,Y,F,this.type)}X.isPointLightShadow!==!0&&this.type===Ur&&y(X,S),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(C,A,L)};function y(M,x){let S=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new mn(s.x,s.y,{format:os,type:Rn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,S,d,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,S,f,_,null)}function E(M,x,S,C){let A=null,L=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)A=L;else if(A=S.isPointLight===!0?a:c,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=A.uuid,N=x.uuid,H=l[O];H===void 0&&(H={},l[O]=H);let J=H[N];J===void 0&&(J=A.clone(),H[N]=J,x.addEventListener("dispose",b)),A=J}if(A.visible=x.visible,A.wireframe=x.wireframe,C===Ur?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:h[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=i.properties.get(A);O.light=S}return A}function w(M,x,S,C,A,L){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===Ur)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let H=e.update(M),J=M.material;if(Array.isArray(J)){let Y=H.groups;for(let X=0,se=Y.length;X<se;X++){let $=Y[X],ie=J[$.materialIndex];if(ie&&ie.visible){let F=E(M,ie,C,L);M.onBeforeShadow(i,M,x,S,H,F,$),i.renderBufferDirect(S,null,H,F,M,$),M.onAfterShadow(i,M,x,S,H,F,$)}}}else if(J.visible){let Y=E(M,J,C,L);M.onBeforeShadow(i,M,x,S,H,Y,null),i.renderBufferDirect(S,null,H,Y,M,null),M.onAfterShadow(i,M,x,S,H,Y,null)}}let N=M.children;for(let H=0,J=N.length;H<J;H++)w(N[H],x,S,C,A,L)}function b(M){M.target.removeEventListener("dispose",b);for(let S in l){let C=l[S],A=M.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function F1(i,e){function t(){let U=!1,ue=new _t,be=null,we=new _t(0,0,0,0);return{setMask:function(Pe){be!==Pe&&!U&&(i.colorMask(Pe,Pe,Pe,Pe),be=Pe)},setLocked:function(Pe){U=Pe},setClear:function(Pe,Oe,nt,Me,at){at===!0&&(Pe*=Me,Oe*=Me,nt*=Me),ue.set(Pe,Oe,nt,Me),we.equals(ue)===!1&&(i.clearColor(Pe,Oe,nt,Me),we.copy(ue))},reset:function(){U=!1,be=null,we.set(-1,0,0,0)}}}function n(){let U=!1,ue=!1,be=null,we=null,Pe=null;return{setReversed:function(Oe){if(ue!==Oe){let nt=e.get("EXT_clip_control");Oe?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),ue=Oe;let Me=Pe;Pe=null,this.setClear(Me)}},getReversed:function(){return ue},setTest:function(Oe){Oe?Q(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(Oe){be!==Oe&&!U&&(i.depthMask(Oe),be=Oe)},setFunc:function(Oe){if(ue&&(Oe=Zp[Oe]),we!==Oe){switch(Oe){case rl:i.depthFunc(i.NEVER);break;case ol:i.depthFunc(i.ALWAYS);break;case al:i.depthFunc(i.LESS);break;case gr:i.depthFunc(i.LEQUAL);break;case ll:i.depthFunc(i.EQUAL);break;case cl:i.depthFunc(i.GEQUAL);break;case ul:i.depthFunc(i.GREATER);break;case hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=Oe}},setLocked:function(Oe){U=Oe},setClear:function(Oe){Pe!==Oe&&(Pe=Oe,ue&&(Oe=1-Oe),i.clearDepth(Oe))},reset:function(){U=!1,be=null,we=null,Pe=null,ue=!1}}}function s(){let U=!1,ue=null,be=null,we=null,Pe=null,Oe=null,nt=null,Me=null,at=null;return{setTest:function($e){U||($e?Q(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function($e){ue!==$e&&!U&&(i.stencilMask($e),ue=$e)},setFunc:function($e,Fe,ct){(be!==$e||we!==Fe||Pe!==ct)&&(i.stencilFunc($e,Fe,ct),be=$e,we=Fe,Pe=ct)},setOp:function($e,Fe,ct){(Oe!==$e||nt!==Fe||Me!==ct)&&(i.stencilOp($e,Fe,ct),Oe=$e,nt=Fe,Me=ct)},setLocked:function($e){U=$e},setClear:function($e){at!==$e&&(i.clearStencil($e),at=$e)},reset:function(){U=!1,ue=null,be=null,we=null,Pe=null,Oe=null,nt=null,Me=null,at=null}}}let r=new t,o=new n,c=new s,a={},l=new WeakMap,u={},h={},d={},f=new WeakMap,g=[],_=null,m=!1,p=null,y=null,E=null,w=null,b=null,M=null,x=null,S=new Ye(0,0,0),C=0,A=!1,L=null,O=null,N=null,H=null,J=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,se=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec($)[1]),X=se>=1):$.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),X=se>=2);let ie=null,F={},te=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),W=new _t().fromArray(te),de=new _t().fromArray(fe);function B(U,ue,be,we){let Pe=new Uint8Array(4),Oe=i.createTexture();i.bindTexture(U,Oe),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<be;nt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(ue+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return Oe}let D={};D[i.TEXTURE_2D]=B(i.TEXTURE_2D,i.TEXTURE_2D,1),D[i.TEXTURE_CUBE_MAP]=B(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),D[i.TEXTURE_2D_ARRAY]=B(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),D[i.TEXTURE_3D]=B(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),Q(i.DEPTH_TEST),o.setFunc(gr),q(!1),ye(Fu),Q(i.CULL_FACE),it(Os);function Q(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function me(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Se(U,ue){return U===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ue&&d[i.READ_FRAMEBUFFER]===ue?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ue),d[i.DRAW_FRAMEBUFFER]=ue,d[i.READ_FRAMEBUFFER]=ue,!0):d[U]===ue?!1:(i.bindFramebuffer(U,ue),d[U]=ue,!0)}function _e(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),d[U]||null}function ze(U,ue){let be=g,we=!1;if(U){be=f.get(ue),be===void 0&&(be=[],f.set(ue,be));let Pe=U.textures;if(be.length!==Pe.length||be[0]!==i.COLOR_ATTACHMENT0){for(let Oe=0,nt=Pe.length;Oe<nt;Oe++)be[Oe]=i.COLOR_ATTACHMENT0+Oe;be.length=Pe.length,we=!0}}else be[0]!==i.BACK&&(be[0]=i.BACK,we=!0);we&&i.drawBuffers(be)}function Ce(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let Ee={[Bs]:i.FUNC_ADD,[xp]:i.FUNC_SUBTRACT,[_p]:i.FUNC_REVERSE_SUBTRACT};Ee[yp]=i.MIN,Ee[vp]=i.MAX;let qe={[bp]:i.ZERO,[Mp]:i.ONE,[Sp]:i.SRC_COLOR,[zu]:i.SRC_ALPHA,[Cp]:i.SRC_ALPHA_SATURATE,[Ep]:i.DST_COLOR,[Tp]:i.DST_ALPHA,[wp]:i.ONE_MINUS_SRC_COLOR,[Gu]:i.ONE_MINUS_SRC_ALPHA,[Rp]:i.ONE_MINUS_DST_COLOR,[Ap]:i.ONE_MINUS_DST_ALPHA,[Ip]:i.CONSTANT_COLOR,[Pp]:i.ONE_MINUS_CONSTANT_COLOR,[Lp]:i.CONSTANT_ALPHA,[Np]:i.ONE_MINUS_CONSTANT_ALPHA};function it(U,ue,be,we,Pe,Oe,nt,Me,at,$e){if(U===Os){m===!0&&(me(i.BLEND),m=!1);return}if(m===!1&&(Q(i.BLEND),m=!0),U!==gp){if(U!==p||$e!==A){if((y!==Bs||b!==Bs)&&(i.blendEquation(i.FUNC_ADD),y=Bs,b=Bs),$e)switch(U){case Or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fs:i.blendFunc(i.ONE,i.ONE);break;case Bu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ku:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",U);break}else switch(U){case Or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bu:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ku:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",U);break}E=null,w=null,M=null,x=null,S.set(0,0,0),C=0,p=U,A=$e}return}Pe=Pe||ue,Oe=Oe||be,nt=nt||we,(ue!==y||Pe!==b)&&(i.blendEquationSeparate(Ee[ue],Ee[Pe]),y=ue,b=Pe),(be!==E||we!==w||Oe!==M||nt!==x)&&(i.blendFuncSeparate(qe[be],qe[we],qe[Oe],qe[nt]),E=be,w=we,M=Oe,x=nt),(Me.equals(S)===!1||at!==C)&&(i.blendColor(Me.r,Me.g,Me.b,at),S.copy(Me),C=at),p=U,A=!1}function Ke(U,ue){U.side===nn?me(i.CULL_FACE):Q(i.CULL_FACE);let be=U.side===_n;ue&&(be=!be),q(be),U.blending===Or&&U.transparent===!1?it(Os):it(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let we=U.stencilWrite;c.setTest(we),we&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),z(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function q(U){L!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),L=U)}function ye(U){U!==fp?(Q(i.CULL_FACE),U!==O&&(U===Fu?i.cullFace(i.BACK):U===pp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),O=U}function De(U){U!==N&&(X&&i.lineWidth(U),N=U)}function z(U,ue,be){U?(Q(i.POLYGON_OFFSET_FILL),(H!==ue||J!==be)&&(H=ue,J=be,o.getReversed()&&(ue=-ue,be=-be),i.polygonOffset(ue,be))):me(i.POLYGON_OFFSET_FILL)}function P(U){U?Q(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function K(U){U===void 0&&(U=i.TEXTURE0+Y-1),ie!==U&&(i.activeTexture(U),ie=U)}function I(U,ue,be){be===void 0&&(ie===null?be=i.TEXTURE0+Y-1:be=ie);let we=F[be];we===void 0&&(we={type:void 0,texture:void 0},F[be]=we),(we.type!==U||we.texture!==ue)&&(ie!==be&&(i.activeTexture(be),ie=be),i.bindTexture(U,ue||D[U]),we.type=U,we.texture=ue)}function he(){let U=F[ie];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function j(){try{i.compressedTexImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function V(){try{i.texSubImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function Re(){try{i.texSubImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function xe(){try{i.compressedTexSubImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function R(){try{i.texStorage2D(...arguments)}catch(U){et("WebGLState:",U)}}function v(){try{i.texStorage3D(...arguments)}catch(U){et("WebGLState:",U)}}function Z(){try{i.texImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function ge(){try{i.texImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function ce(U){return h[U]!==void 0?h[U]:i.getParameter(U)}function ve(U,ue){h[U]!==ue&&(i.pixelStorei(U,ue),h[U]=ue)}function Te(U){W.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),W.copy(U))}function oe(U){de.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),de.copy(U))}function ae(U,ue){let be=l.get(ue);be===void 0&&(be=new WeakMap,l.set(ue,be));let we=be.get(U);we===void 0&&(we=i.getUniformBlockIndex(ue,U.name),i.uniformBlockBinding(ue,we,we),be.set(U,we))}function Ae(U,ue,be){let Pe=l.get(ue).get(U);a[Pe]!==be&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pe,be),a[Pe]=be)}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},ie=null,F={},d={},a={},f=new WeakMap,g=[],_=null,m=!1,p=null,y=null,E=null,w=null,b=null,M=null,x=null,S=new Ye(0,0,0),C=0,A=!1,L=null,O=null,N=null,H=null,J=null,W.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:Q,disable:me,bindFramebuffer:Se,getBoundFramebuffer:_e,drawBuffers:ze,useProgram:Ce,setBlending:it,setMaterial:Ke,setFlipSided:q,setCullFace:ye,setLineWidth:De,setPolygonOffset:z,setScissorTest:P,activeTexture:K,bindTexture:I,unbindTexture:he,compressedTexImage2D:j,compressedTexImage3D:pe,texImage2D:Z,texImage3D:ge,pixelStorei:ve,getParameter:ce,updateUBOMapping:ae,uniformBlockBinding:Ae,texStorage2D:R,texStorage3D:v,texSubImage2D:V,texSubImage3D:Re,compressedTexSubImage2D:xe,compressedTexSubImage3D:Ue,scissor:Te,viewport:oe,reset:Ge}}function B1(i,e,t,n,s,r,o){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tt,u=new WeakMap,h=new Set,d,f=new WeakMap,g=new Set,_=new FinalizationRegistry(R=>g.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,v){return m?new OffscreenCanvas(R,v):yr("canvas")}function y(R,v,Z){let ge=1,ce=Ue(R);if((ce.width>Z||ce.height>Z)&&(ge=Z/Math.max(ce.width,ce.height)),ge<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ve=Math.floor(ge*ce.width),Te=Math.floor(ge*ce.height);d===void 0&&(d=p(ve,Te));let oe=v?p(ve,Te):d;return oe.width=ve,oe.height=Te,oe.getContext("2d").drawImage(R,0,0,ve,Te),Ze("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ve+"x"+Te+")."),oe}else return"data"in R&&Ze("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),R;return R}function E(R){return R.type===rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function w(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,v,Z,ge,ce,ve=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Te;ge&&(Te=e.get("EXT_texture_norm16"),Te||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=v;if(v===i.RED&&(Z===i.FLOAT&&(oe=i.R32F),Z===i.HALF_FLOAT&&(oe=i.R16F),Z===i.UNSIGNED_BYTE&&(oe=i.R8),Z===i.UNSIGNED_SHORT&&Te&&(oe=Te.R16_EXT),Z===i.SHORT&&Te&&(oe=Te.R16_SNORM_EXT)),v===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.R8UI),Z===i.UNSIGNED_SHORT&&(oe=i.R16UI),Z===i.UNSIGNED_INT&&(oe=i.R32UI),Z===i.BYTE&&(oe=i.R8I),Z===i.SHORT&&(oe=i.R16I),Z===i.INT&&(oe=i.R32I)),v===i.RG&&(Z===i.FLOAT&&(oe=i.RG32F),Z===i.HALF_FLOAT&&(oe=i.RG16F),Z===i.UNSIGNED_BYTE&&(oe=i.RG8),Z===i.UNSIGNED_SHORT&&Te&&(oe=Te.RG16_EXT),Z===i.SHORT&&Te&&(oe=Te.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.RG8UI),Z===i.UNSIGNED_SHORT&&(oe=i.RG16UI),Z===i.UNSIGNED_INT&&(oe=i.RG32UI),Z===i.BYTE&&(oe=i.RG8I),Z===i.SHORT&&(oe=i.RG16I),Z===i.INT&&(oe=i.RG32I)),v===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),Z===i.UNSIGNED_INT&&(oe=i.RGB32UI),Z===i.BYTE&&(oe=i.RGB8I),Z===i.SHORT&&(oe=i.RGB16I),Z===i.INT&&(oe=i.RGB32I)),v===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),Z===i.UNSIGNED_INT&&(oe=i.RGBA32UI),Z===i.BYTE&&(oe=i.RGBA8I),Z===i.SHORT&&(oe=i.RGBA16I),Z===i.INT&&(oe=i.RGBA32I)),v===i.RGB&&(Z===i.UNSIGNED_SHORT&&Te&&(oe=Te.RGB16_EXT),Z===i.SHORT&&Te&&(oe=Te.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),v===i.RGBA){let ae=ve?go:dt.getTransfer(ce);Z===i.FLOAT&&(oe=i.RGBA32F),Z===i.HALF_FLOAT&&(oe=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(oe=ae===St?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Te&&(oe=Te.RGBA16_EXT),Z===i.SHORT&&Te&&(oe=Te.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function x(R,v){let Z;return R?v===null||v===jn||v===zs?Z=i.DEPTH24_STENCIL8:v===rn?Z=i.DEPTH32F_STENCIL8:v===Br&&(Z=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===jn||v===zs?Z=i.DEPTH_COMPONENT24:v===rn?Z=i.DEPTH_COMPONENT32F:v===Br&&(Z=i.DEPTH_COMPONENT16),Z}function S(R,v){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==Pt&&R.minFilter!==Zt?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function C(R){let v=new WeakRef(R);n.get(R).__ref=v,g.add(v),_.register(R,v,v)}function A(R){let v=n.get(R).__ref;v!==void 0&&(g.delete(v),_.unregister(v))}function L(R){N(R.target)}function O(R){H(R.target)}function N(R){R.removeEventListener("dispose",L),A(R),Y(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function H(R){R.removeEventListener("dispose",O),A(R),se(R)}function J(){for(let R of g){let v=R.deref();v!==void 0&&(v.isRenderTarget===!0?H(v):N(v))}g.clear(),h.clear()}function Y(R){let v=n.get(R);if(v.__webglInit===void 0)return;let Z=R.source,ge=f.get(Z);if(ge){let ce=ge[v.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&X(R),Object.keys(ge).length===0&&f.delete(Z)}n.remove(R)}function X(R){let v=n.get(R);i.deleteTexture(v.__webglTexture);let Z=R.source,ge=f.get(Z);delete ge[v.__cacheKey],o.memory.textures--}function se(R){let v=n.get(R);v.__depthDisposeCallback&&v.__depthDisposeCallback();let Z=R.depthTexture;if(Z&&Z.renderTarget===R&&N(Z),R.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(v.__webglFramebuffer[ce]))for(let ve=0;ve<v.__webglFramebuffer[ce].length;ve++)i.deleteFramebuffer(v.__webglFramebuffer[ce][ve]);else i.deleteFramebuffer(v.__webglFramebuffer[ce]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[ce])}else{if(Array.isArray(v.__webglFramebuffer))for(let ce=0;ce<v.__webglFramebuffer.length;ce++)i.deleteFramebuffer(v.__webglFramebuffer[ce]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ce=0;ce<v.__webglColorRenderbuffer.length;ce++)v.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[ce]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ge=R.textures;for(let ce=0,ve=ge.length;ce<ve;ce++){let Te=n.get(ge[ce]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),o.memory.textures--),n.remove(ge[ce])}n.remove(R)}let $=0;function ie(){$=0}function F(){return $}function te(R){$=R}function fe(){let R=$;return R>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,R}function W(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function de(R,v){let Z=n.get(R);if(R.isVideoTexture&&Re(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Z.__version!==R.version){let ge=R.image;if(ge===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{it(Z,R,v);return}}else R.isExternalTexture&&(Z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+v)}function B(R,v){let Z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Z.__version!==R.version){it(Z,R,v);return}else R.isExternalTexture&&(Z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+v)}function D(R,v){let Z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Z.__version!==R.version){it(Z,R,v);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+v)}function Q(R,v){let Z=n.get(R);if(R.version>0&&Z.__version!==R.version){Ke(Z,R,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+v)}let me={[li]:i.REPEAT,[Dn]:i.CLAMP_TO_EDGE,[xr]:i.MIRRORED_REPEAT},Se={[Pt]:i.NEAREST,[Fr]:i.NEAREST_MIPMAP_NEAREST,[Fo]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[Il]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},_e={[Gp]:i.NEVER,[oh]:i.ALWAYS,[Vp]:i.LESS,[sh]:i.LEQUAL,[Hp]:i.EQUAL,[rh]:i.GEQUAL,[Wp]:i.GREATER,[Xp]:i.NOTEQUAL};function ze(R,v){let Z=v.magFilter,ge=v.minFilter;if(v.type===rn&&v.format!==ci&&v.format!==xi&&e.has("OES_texture_float_linear")===!1&&((Z!==Pt||ge!==Pt&&ge!==Fr)&&On("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Pt,ge=ge!==Pt&&ge!==Zt&&v.mipmaps.length>0?Fr:Pt),i.texParameteri(R,i.TEXTURE_WRAP_S,me[v.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,me[v.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,me[v.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Se[Z]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Se[ge]),v.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,_e[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Pt||v.minFilter!==Fo&&v.minFilter!==gi||v.type===rn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let ce=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ce(R,v){let Z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",L),C(v));let ge=v.source,ce=f.get(ge);ce===void 0&&(ce={},f.set(ge,ce));let ve=W(v);if(ve!==R.__cacheKey){ce[ve]===void 0&&(ce[ve]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ce[ve].usedTimes++;let Te=ce[R.__cacheKey];Te!==void 0&&(ce[R.__cacheKey].usedTimes--,Te.usedTimes===0&&X(v)),R.__cacheKey=ve,R.__webglTexture=ce[ve].texture}return Z}function Ee(R,v,Z){return Math.floor(Math.floor(R/Z)/v)}function qe(R,v,Z,ge){let ve=R.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,Z,ge,v.data);else{ve.sort((Ge,U)=>Ge.start-U.start);let Te=0;for(let Ge=1;Ge<ve.length;Ge++){let U=ve[Te],ue=ve[Ge],be=U.start+U.count,we=Ee(ue.start,v.width,4),Pe=Ee(U.start,v.width,4);ue.start<=be+1&&we===Pe&&Ee(ue.start+ue.count-1,v.width,4)===we?U.count=Math.max(U.count,ue.start+ue.count-U.start):(++Te,ve[Te]=ue)}ve.length=Te+1;let oe=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),Ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Ge=0,U=ve.length;Ge<U;Ge++){let ue=ve[Ge],be=Math.floor(ue.start/4),we=Math.ceil(ue.count/4),Pe=be%v.width,Oe=Math.floor(be/v.width),nt=we,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(i.TEXTURE_2D,0,Pe,Oe,nt,Me,Z,ge,v.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function it(R,v,Z){let ge=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ge=i.TEXTURE_3D);let ce=Ce(R,v),ve=v.source;t.bindTexture(ge,R.__webglTexture,i.TEXTURE0+Z);let Te=n.get(ve);if(ve.version!==Te.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let Me=dt.getPrimaries(dt.workingColorSpace),at=v.colorSpace===Jn?null:dt.getPrimaries(v.colorSpace),$e=v.colorSpace===Jn||Me===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ae=y(v.image,!1,s.maxTextureSize);ae=xe(v,ae);let Ae=r.convert(v.format,v.colorSpace),Ge=r.convert(v.type),U=M(v.internalFormat,Ae,Ge,v.normalized,v.colorSpace,v.isVideoTexture);ze(ge,v);let ue,be=v.mipmaps,we=v.isVideoTexture!==!0,Pe=Te.__version===void 0||ce===!0,Oe=ve.dataReady,nt=S(v,ae);if(v.isDepthTexture)U=x(v.format===xi,v.type),Pe&&(we?t.texStorage2D(i.TEXTURE_2D,1,U,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,U,ae.width,ae.height,0,Ae,Ge,null));else if(v.isDataTexture)if(be.length>0){we&&Pe&&t.texStorage2D(i.TEXTURE_2D,nt,U,be[0].width,be[0].height);for(let Me=0,at=be.length;Me<at;Me++)ue=be[Me],we?Oe&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ue.width,ue.height,Ae,Ge,ue.data):t.texImage2D(i.TEXTURE_2D,Me,U,ue.width,ue.height,0,Ae,Ge,ue.data);v.generateMipmaps=!1}else we?(Pe&&t.texStorage2D(i.TEXTURE_2D,nt,U,ae.width,ae.height),Oe&&qe(v,ae,Ae,Ge)):t.texImage2D(i.TEXTURE_2D,0,U,ae.width,ae.height,0,Ae,Ge,ae.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){we&&Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,U,be[0].width,be[0].height,ae.depth);for(let Me=0,at=be.length;Me<at;Me++)if(ue=be[Me],v.format!==Sn)if(Ae!==null)if(we){if(Oe)if(v.layerUpdates.size>0){let $e=mh(ue.width,ue.height,v.format,v.type);for(let Fe of v.layerUpdates){let ct=ue.data.subarray(Fe*$e/ue.data.BYTES_PER_ELEMENT,(Fe+1)*$e/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,Fe,ue.width,ue.height,1,Ae,ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,ue.width,ue.height,ae.depth,Ae,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,U,ue.width,ue.height,ae.depth,0,ue.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?Oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,ue.width,ue.height,ae.depth,Ae,Ge,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,U,ue.width,ue.height,ae.depth,0,Ae,Ge,ue.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{we&&Pe&&t.texStorage2D(i.TEXTURE_2D,nt,U,be[0].width,be[0].height);for(let Me=0,at=be.length;Me<at;Me++)ue=be[Me],v.format!==Sn?Ae!==null?we?Oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,ue.width,ue.height,Ae,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,U,ue.width,ue.height,0,ue.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?Oe&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ue.width,ue.height,Ae,Ge,ue.data):t.texImage2D(i.TEXTURE_2D,Me,U,ue.width,ue.height,0,Ae,Ge,ue.data)}else if(v.isDataArrayTexture)if(we){if(Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,U,ae.width,ae.height,ae.depth),Oe)if(v.layerUpdates.size>0){let Me=mh(ae.width,ae.height,v.format,v.type);for(let at of v.layerUpdates){let $e=ae.data.subarray(at*Me/ae.data.BYTES_PER_ELEMENT,(at+1)*Me/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,ae.width,ae.height,1,Ae,Ge,$e)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Ae,Ge,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,U,ae.width,ae.height,ae.depth,0,Ae,Ge,ae.data);else if(v.isData3DTexture)we?(Pe&&t.texStorage3D(i.TEXTURE_3D,nt,U,ae.width,ae.height,ae.depth),Oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Ae,Ge,ae.data)):t.texImage3D(i.TEXTURE_3D,0,U,ae.width,ae.height,ae.depth,0,Ae,Ge,ae.data);else if(v.isFramebufferTexture){if(Pe)if(we)t.texStorage2D(i.TEXTURE_2D,nt,U,ae.width,ae.height);else{let Me=ae.width,at=ae.height;for(let $e=0;$e<nt;$e++)t.texImage2D(i.TEXTURE_2D,$e,U,Me,at,0,Ae,Ge,null),Me>>=1,at>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Me=i.canvas;if(Me.getAttribute("content")!=="drawable"&&Me.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==Me){Me.appendChild(ae),h.add(v),Me.onpaint=ct=>{let Gt=ct.changedElements;for(let Vn of h)Gt.includes(Vn.image)&&(Vn.needsUpdate=!0)},Me.requestPaint();return}let at;try{at=Me.getElementImageDefaultSize(ae)}catch(ct){if(ct.name!=="InvalidStateError")throw ct;Me.requestPaint();return}let $e=Math.ceil(at.width),Fe=Math.ceil(at.height);if($e===0||Fe===0)return;(Pe||R.__width!==$e||R.__height!==Fe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$e,Fe,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=$e,R.__height=Fe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ae,{width:$e,height:Fe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(we&&Pe){let Me=Ue(be[0]);t.texStorage2D(i.TEXTURE_2D,nt,U,Me.width,Me.height)}for(let Me=0,at=be.length;Me<at;Me++)ue=be[Me],we?Oe&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ae,Ge,ue):t.texImage2D(i.TEXTURE_2D,Me,U,Ae,Ge,ue);v.generateMipmaps=!1}else if(we){if(Pe){let Me=Ue(ae);t.texStorage2D(i.TEXTURE_2D,nt,U,Me.width,Me.height)}Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,Ge,ae)}else t.texImage2D(i.TEXTURE_2D,0,U,Ae,Ge,ae);E(v)&&v.mipmapsAutoUpdate===!0&&w(ge),Te.__version=ve.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Ke(R,v,Z){if(v.image.length!==6)return;let ge=Ce(R,v),ce=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+Z);let ve=n.get(ce);if(ce.version!==ve.__version||ge===!0){t.activeTexture(i.TEXTURE0+Z);let Te=dt.getPrimaries(dt.workingColorSpace),oe=v.colorSpace===Jn?null:dt.getPrimaries(v.colorSpace),ae=v.colorSpace===Jn||Te===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Ae=v.isCompressedTexture||v.image[0].isCompressedTexture,Ge=v.image[0]&&v.image[0].isDataTexture,U=[];for(let Fe=0;Fe<6;Fe++)!Ae&&!Ge?U[Fe]=y(v.image[Fe],!0,s.maxCubemapSize):U[Fe]=Ge?v.image[Fe].image:v.image[Fe],U[Fe]=xe(v,U[Fe]);let ue=U[0],be=r.convert(v.format,v.colorSpace),we=r.convert(v.type),Pe=M(v.internalFormat,be,we,v.normalized,v.colorSpace),Oe=v.isVideoTexture!==!0,nt=ve.__version===void 0||ge===!0,Me=ce.dataReady,at=S(v,ue);ze(i.TEXTURE_CUBE_MAP,v);let $e;if(v.isDepthTexture){if(Pe=x(v.format===xi,v.type),nt)if(Oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pe,ue.width,ue.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Pe,ue.width,ue.height,0,be,we,null)}else if(Ae){Oe&&nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,at,Pe,ue.width,ue.height);for(let Fe=0;Fe<6;Fe++){$e=U[Fe].mipmaps;for(let ct=0;ct<$e.length;ct++){let Gt=$e[ct];v.format!==Sn?be!==null?Oe?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ct,0,0,Gt.width,Gt.height,be,Gt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ct,Pe,Gt.width,Gt.height,0,Gt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ct,0,0,Gt.width,Gt.height,be,we,Gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ct,Pe,Gt.width,Gt.height,0,be,we,Gt.data)}}}else{if($e=v.mipmaps,Oe&&nt){$e.length>0&&at++;let Fe=Ue(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,at,Pe,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(Ge){Oe?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,U[Fe].width,U[Fe].height,be,we,U[Fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Pe,U[Fe].width,U[Fe].height,0,be,we,U[Fe].data);for(let ct=0;ct<$e.length;ct++){let Vn=$e[ct].image[Fe].image;Oe?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ct+1,0,0,Vn.width,Vn.height,be,we,Vn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ct+1,Pe,Vn.width,Vn.height,0,be,we,Vn.data)}}else{Oe?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,be,we,U[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Pe,be,we,U[Fe]);for(let ct=0;ct<$e.length;ct++){let Gt=$e[ct];Oe?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ct+1,0,0,be,we,Gt.image[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ct+1,Pe,be,we,Gt.image[Fe])}}}E(v)&&v.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),ve.__version=ce.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function q(R,v,Z,ge,ce,ve){let Te=r.convert(Z.format,Z.colorSpace),oe=r.convert(Z.type),ae=M(Z.internalFormat,Te,oe,Z.normalized,Z.colorSpace),Ae=n.get(v),Ge=n.get(Z);if(Ge.__renderTarget=v,!Ae.__hasExternalTextures){let U=Math.max(1,v.width>>ve),ue=Math.max(1,v.height>>ve);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,ve,ae,U,ue,v.depth,0,Te,oe,null):t.texImage2D(ce,ve,ae,U,ue,0,Te,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),V(v)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ce,Ge.__webglTexture,0,pe(v)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,ce,Ge.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(R,v,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),v.depthBuffer){let ge=v.depthTexture,ce=ge&&ge.isDepthTexture?ge.type:null,ve=x(v.stencilBuffer,ce),Te=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;V(v)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(v),ve,v.width,v.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(v),ve,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ve,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,R)}else{let ge=v.textures;for(let ce=0;ce<ge.length;ce++){let ve=ge[ce],Te=r.convert(ve.format,ve.colorSpace),oe=r.convert(ve.type),ae=M(ve.internalFormat,Te,oe,ve.normalized,ve.colorSpace);V(v)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(v),ae,v.width,v.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(v),ae,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ae,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(R,v,Z){let ge=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(v.depthTexture);ce.__renderTarget=v;let ve=ge?v.depthTexture.image[0]:v.depthTexture.image;(!ce.__webglTexture||ve.width!==v.width||ve.height!==v.height)&&(ve.width=v.width,ve.height=v.height,v.depthTexture.needsUpdate=!0),ge?Q(v.depthTexture,0):de(v.depthTexture,0);let Te=ce.__webglTexture,oe=pe(v),ae=ge?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Ae=v.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===ci)V(v)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,ae,Te,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,ae,Te,0);else if(v.depthTexture.format===xi)V(v)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,ae,Te,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,ae,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function z(R){let v=n.get(R),Z=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let ge=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ge){let ce=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ge.removeEventListener("dispose",ce)};ge.addEventListener("dispose",ce),v.__depthDisposeCallback=ce}v.__boundDepthTexture=ge}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(Z)for(let ge=0;ge<6;ge++)De(v.__webglFramebuffer[ge],R,ge);else R.texture.mipmaps.length>0?De(v.__webglFramebuffer[0],R,0):De(v.__webglFramebuffer,R,0);else if(Z){v.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ge]),v.__webglDepthbuffer[ge]===void 0)v.__webglDepthbuffer[ge]=i.createRenderbuffer(),ye(v.__webglDepthbuffer[ge],R,!1);else{let ce=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=v.__webglDepthbuffer[ge];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ve)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ye(v.__webglDepthbuffer,R,!1);else{let ce=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function P(R,v,Z){let ge=n.get(R);v!==void 0&&q(ge.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&z(R)}function K(R){let v=R.texture,Z=n.get(R),ge=n.get(v);R.addEventListener("dispose",O),C(R);let ce=R.textures,ve=R.isWebGLCubeRenderTarget===!0,Te=ce.length>1;if(Te||(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=v.version,o.memory.textures++),ve){Z.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(v.mipmaps.length>0){Z.__webglFramebuffer[oe]=[];for(let ae=0;ae<v.mipmaps.length;ae++)Z.__webglFramebuffer[oe][ae]=i.createFramebuffer()}else Z.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(v.mipmaps.length>0){Z.__webglFramebuffer=[];for(let oe=0;oe<v.mipmaps.length;oe++)Z.__webglFramebuffer[oe]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Te)for(let oe=0,ae=ce.length;oe<ae;oe++){let Ae=n.get(ce[oe]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&V(R)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let oe=0;oe<ce.length;oe++){let ae=ce[oe];Z.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[oe]);let Ae=r.convert(ae.format,ae.colorSpace),Ge=r.convert(ae.type),U=M(ae.internalFormat,Ae,Ge,ae.normalized,ae.colorSpace,R.isXRRenderTarget===!0),ue=pe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,U,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,Z.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(Z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),ze(i.TEXTURE_CUBE_MAP,v);for(let oe=0;oe<6;oe++)if(v.mipmaps.length>0)for(let ae=0;ae<v.mipmaps.length;ae++)q(Z.__webglFramebuffer[oe][ae],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ae);else q(Z.__webglFramebuffer[oe],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);E(v)?w(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let oe=0,ae=ce.length;oe<ae;oe++){let Ae=ce[oe],Ge=n.get(Ae),U=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(U=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,Ge.__webglTexture),ze(U,Ae),q(Z.__webglFramebuffer,R,Ae,i.COLOR_ATTACHMENT0+oe,U,0),E(Ae)&&w(U)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,ge.__webglTexture),ze(oe,v),v.mipmaps.length>0)for(let ae=0;ae<v.mipmaps.length;ae++)q(Z.__webglFramebuffer[ae],R,v,i.COLOR_ATTACHMENT0,oe,ae);else q(Z.__webglFramebuffer,R,v,i.COLOR_ATTACHMENT0,oe,0);E(v)?w(oe):v.mipmaps.length>0&&i.texParameteri(oe,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&z(R)}function I(R){let v=R.textures;for(let Z=0,ge=v.length;Z<ge;Z++){let ce=v[Z];if(E(ce)&&ce.mipmapsAutoUpdate===!0){let ve=b(R),Te=n.get(ce).__webglTexture;t.bindTexture(ve,Te),w(ve),t.unbindTexture()}}}let he=[];function j(R){if(R.samples>0){if(V(R)===!1){let v=R.textures,Z=R.width,ge=R.height,ce=i.COLOR_BUFFER_BIT,ve=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(R),oe=v.length>1;if(oe)for(let Ae=0;Ae<v.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ae=0;Ae<v.length;Ae++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Ae]);let Ge=n.get(v[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ge,0)}i.blitFramebuffer(0,0,Z,ge,0,0,Z,ge,ce,i.NEAREST),a===!0&&(he.length=0,he.push(i.COLOR_ATTACHMENT0+Ae),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&he.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Ae=0;Ae<v.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Ae]);let Ge=n.get(v[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,Ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&a){let v=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function pe(R){return Math.min(s.maxSamples,R.samples)}function V(R){let v=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Re(R){let v=o.render.frame;u.get(R)!==v&&(u.set(R,v),R.update())}function xe(R,v){let Z=R.colorSpace,ge=R.format,ce=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Z!==pn&&Z!==Jn&&(dt.getTransfer(Z)===St?(ge!==Sn||ce!==Mn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",Z)),v}function Ue(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=fe,this.resetTextureUnits=ie,this.getTextureUnits=F,this.setTextureUnits=te,this.setTexture2D=de,this.setTexture2DArray=B,this.setTexture3D=D,this.setTextureCube=Q,this.rebindTextures=P,this.setupRenderTarget=K,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=z,this.setupFrameBufferTexture=q,this.useMultisampledRTT=V,this.dispose=J}function k1(i,e){function t(n,s=Jn){let r,o=dt.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ju)return i.BYTE;if(n===Ju)return i.SHORT;if(n===Br)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===rn)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===th)return i.ALPHA;if(n===nh)return i.RGB;if(n===Sn)return i.RGBA;if(n===ci)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===Dl)return i.RED;if(n===Ul)return i.RED_INTEGER;if(n===os)return i.RG;if(n===Ol)return i.RG_INTEGER;if(n===Fl)return i.RGBA_INTEGER;if(n===Bo||n===ko||n===zo||n===Go)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bl||n===kl||n===zl||n===Gl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vl||n===Hl||n===Wl||n===Xl||n===$l||n===Vo||n===ql)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vl||n===Hl)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xl)return r.COMPRESSED_R11_EAC;if(n===$l)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vo)return r.COMPRESSED_RG11_EAC;if(n===ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yl||n===Zl||n===Kl||n===jl||n===Jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ql)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ec)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ic)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ac)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lc||n===cc||n===uc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===lc)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hc||n===dc||n===Ho||n===fc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var z1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G1=`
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

}`,Ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Bn({vertexShader:z1,fragmentShader:G1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ph=class extends ui{constructor(e,t){super();let n=this,s=null,r=1,o=null,c="local-floor",a=1,l=null,u=null,h=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Ih,p={},y=t.getContextAttributes(),E=null,w=null,b=[],M=[],x=new tt,S=null,C=null,A=new Yt;A.viewport=new _t;let L=new Yt;L.viewport=new _t;let O=[A,L],N=new Rl,H=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let de=b[W];return de===void 0&&(de=new Sr,b[W]=de),de.getTargetRaySpace()},this.getControllerGrip=function(W){let de=b[W];return de===void 0&&(de=new Sr,b[W]=de),de.getGripSpace()},this.getHand=function(W){let de=b[W];return de===void 0&&(de=new Sr,b[W]=de),de.getHandSpace()};function Y(W){let de=M.indexOf(W.inputSource);if(de===-1)return;let B=b[de];B!==void 0&&(B.update(W.inputSource,W.frame,l||o),B.dispatchEvent({type:W.type,data:W.inputSource}))}function X(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",se);for(let W=0;W<b.length;W++){let de=M[W];de!==null&&(M[W]=null,b[W].disconnect(de))}H=null,J=null,m.reset();for(let W in p)delete p[W];if(e.setRenderTarget(E),f=null,d=null,h=null,s=null,w=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),C!==null){let W=C.camera;W.fov=C.fov,W.zoom=C.zoom,W.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){c=W,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",X),s.addEventListener("inputsourceschange",se),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let B=null,D=null,Q=null;y.depth&&(Q=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,B=y.stencil?xi:ci,D=y.stencil?zs:jn);let me={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(me),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new mn(d.textureWidth,d.textureHeight,{format:Sn,type:Mn,depthTexture:new Oi(d.textureWidth,d.textureHeight,D,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let B={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,B),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new mn(f.framebufferWidth,f.framebufferHeight,{format:Sn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(a),l=null,o=await s.requestReferenceSpace(c),fe.setContext(s),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(W){for(let de=0;de<W.removed.length;de++){let B=W.removed[de],D=M.indexOf(B);D>=0&&(M[D]=null,b[D].disconnect(B))}for(let de=0;de<W.added.length;de++){let B=W.added[de],D=M.indexOf(B);if(D===-1){for(let me=0;me<b.length;me++)if(me>=M.length){M.push(B),D=me;break}else if(M[me]===null){M[me]=B,D=me;break}if(D===-1)break}let Q=b[D];Q&&Q.connect(B)}}function $(W,de){de===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(de.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let de=W.near,B=W.far;m.texture!==null&&(m.depthNear>0&&(de=m.depthNear),m.depthFar>0&&(B=m.depthFar)),N.near=L.near=A.near=de,N.far=L.far=A.far=B,(H!==N.near||J!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),H=N.near,J=N.far),N.layers.mask=W.layers.mask|6,A.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let D=W.parent,Q=N.cameras;$(N,D);for(let me=0;me<Q.length;me++)$(Q[me],D);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&W.isPerspectiveCamera&&(C={camera:W,fov:W.fov,zoom:W.zoom}),ie(W,N,D)};function ie(W,de,B){B===null?W.matrix.copy(de.matrixWorld):(W.matrix.copy(B.matrixWorld),W.matrix.invert(),W.matrix.multiply(de.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(de.projectionMatrix),W.projectionMatrixInverse.copy(de.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=As*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return a},this.setFoveation=function(W){a=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(W){return p[W]};let F=null;function te(W,de){if(u=de.getViewerPose(l||o),g=de,u!==null){let B=u.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let D=!1;B.length!==N.cameras.length&&(N.cameras.length=0,D=!0);for(let _e=0;_e<B.length;_e++){let ze=B[_e],Ce=null;if(f!==null)Ce=f.getViewport(ze);else{let qe=h.getViewSubImage(d,ze);Ce=qe.viewport,_e===0&&(e.setRenderTargetTextures(w,qe.colorTexture,qe.depthStencilTexture),e.setRenderTarget(w))}let Ee=O[_e];Ee===void 0&&(Ee=new Yt,Ee.layers.enable(_e),Ee.viewport=new _t,O[_e]=Ee),Ee.matrix.fromArray(ze.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(ze.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),_e===0&&(N.matrix.copy(Ee.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),D===!0&&N.cameras.push(Ee)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let _e=h.getDepthInformation(B[0]);_e&&_e.isValid&&_e.texture&&m.init(_e,s.renderState)}if(Q&&Q.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let _e=0;_e<B.length;_e++){let ze=B[_e].camera;if(ze){let Ce=p[ze];Ce||(Ce=new Eo,p[ze]=Ce);let Ee=h.getCameraImage(ze);Ce.sourceTexture=Ee}}}}for(let B=0;B<b.length;B++){let D=M[B],Q=b[B];D!==null&&Q!==void 0&&Q.update(D,de,l||o)}F&&F(W,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),g=null}let fe=new bm;fe.setAnimationLoop(te),this.setAnimationLoop=function(W){F=W},this.dispose=function(){}}},V1=new Qe,Pm=new rt;Pm.set(-1,0,0,0,1,0,0,0,1);function H1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,dh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,E,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,w)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&c(m,p)):p.isPointsMaterial?a(m,p,y,E):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===_n&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===_n&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),E=y.envMap,w=y.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(V1.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Pm),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function c(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function a(m,p,y,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function W1(i,e,t,n){let s={},r={};function o(y,E){let w=E.program;n.uniformBlockBinding(y,w,s[y.id])}function c(y,E){let w=s[y.id];w===void 0&&(g(y),w=a(y),s[y.id]=w,y.addEventListener("dispose",m));let b=E.program;n.updateUBOMapping(y,b);let M=e.render.frame;r[y.id]!==M&&(l(y),r[y.id]=M)}function a(y){let E=i.createBuffer(),w=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,w,b),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(y){let E=s[y.id],w=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let M=0,x=w.length;M<x;M++){let S=w[M];if(Array.isArray(S))for(let C=0,A=S.length;C<A;C++)u(S[C],M,C,b);else u(S,M,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,E,w,b){if(d(y,E,w,b)===!0){let M=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let C=0;C<x.length;C++){let A=x[C],L=_(A,!0);h(A,y.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function h(y,E,w){typeof y=="number"||typeof y=="boolean"?E[w]=y:y.isMatrix3?(E[w]=y.elements[0],E[w+1]=y.elements[1],E[w+2]=y.elements[2],E[w+3]=0,E[w+4]=y.elements[3],E[w+5]=y.elements[4],E[w+6]=y.elements[5],E[w+7]=0,E[w+8]=y.elements[6],E[w+9]=y.elements[7],E[w+10]=y.elements[8],E[w+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-w),w):y.toArray(E,w)}function d(y,E,w,b){let M=y.value,x=E+"_"+w;if(Array.isArray(M)){b[x]===void 0&&(b[x]=[]);let S=b[x],C=!1;for(let A=0;A<M.length;A++)f(M[A],S,A)===!0&&(C=!0);return C}return f(M,b,x)}function f(y,E,w){if(E[w]===void 0)return typeof y=="number"||typeof y=="boolean"?E[w]=y:ArrayBuffer.isView(y)?E[w]=y.slice():E[w]=y.clone(),!0;{let b=E[w];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return E[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function g(y){let E=y.uniforms,w=0,b=16;for(let x=0,S=E.length;x<S;x++){let C=Array.isArray(E[x])?E[x]:[E[x]];for(let A=0,L=C.length;A<L;A++){let O=C[A],N=Array.isArray(O.value)?O.value:[O.value],H=Array.isArray(E[x])||Array.isArray(O.value),J=w;for(let X=0,se=N.length;X<se;X++){let $=N[X],ie=_($,H),F=w%b,te=F%ie.boundary,fe=F+te;w+=te,fe!==0&&b-fe<ie.storage&&(w+=b-fe),X===0&&(J=w),w+=ie.storage}let Y=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Y((w-J)/Float32Array.BYTES_PER_ELEMENT),O.__offset=J}}let M=w%b;return M>0&&(w+=b-M),y.__size=w,y.__cache={},this}function _(y,E){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(y){let E=y.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:c,dispose:p}}var X1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function $1(){return yi===null&&(yi=new is(X1,16,16,os,Rn),yi.name="DFG_LUT",yi.minFilter=Zt,yi.magFilter=Zt,yi.wrapS=Dn,yi.wrapT=Dn,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var bc=class{constructor(e={}){let{canvas:t=$p(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Mn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=f,m=new Set([Fl,Ol,Ul]),p=new Set([Mn,jn,Br,zs,Ll,Nl]),y=new Uint32Array(4),E=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,M=null,x=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,O=null,N=null,H=null,J=null;this._outputColorSpace=Ot;let Y=0,X=0,se=null,$=-1,ie=null,F=new _t,te=new _t,fe=null,W=new Ye(0),de=0,B=t.width,D=t.height,Q=1,me=null,Se=null,_e=new _t(0,0,B,D),ze=new _t(0,0,B,D),Ce=!1,Ee=new ss,qe=new ml,it=!1,Ke=!1,q=new Qe,ye=new G,De=new _t,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},P=!1;function K(){return se===null?Q:1}let I=n;function he(T,k){return t.getContext(T,k)}let j,pe,V,Re,xe,Ue,R,v,Z,ge,ce,ve,Te,oe,ae,Ae,Ge,U,ue,be,we,Pe,Oe;try{let T={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),I===null){let k="webgl2";if(I=he(k,T),I===null)throw he(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(T){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),et("WebGLRenderer: "+T.message),T}function nt(){j=new iv(I),j.init(),we=new k1(I,j),pe=new $y(I,j,e,we),V=new F1(I,j),pe.reversedDepthBuffer&&d&&V.buffers.depth.setReversed(!0),N=I.createFramebuffer(),H=I.createFramebuffer(),J=I.createFramebuffer(),Re=new ov(I),xe=new S1,Ue=new B1(I,j,V,xe,pe,we,Re),R=new nv(A),v=new rx(I),Pe=new Wy(I,v),Z=new sv(I,v,Re,Pe),ge=new lv(I,Z,v,Pe,Re),U=new av(I,pe,Ue),ae=new qy(xe),ce=new M1(A,R,j,pe,Pe,ae),ve=new H1(A,xe),Te=new T1,oe=new P1(j),Ge=new Hy(A,R,V,ge,g,a),Ae=new O1(A,ge,pe),Oe=new W1(I,Re,pe,V),ue=new Xy(I,j,Re),be=new rv(I,j,Re),Re.programs=ce.programs,A.capabilities=pe,A.extensions=j,A.properties=xe,A.renderLists=Te,A.shadowMap=Ae,A.state=V,A.info=Re}_!==Mn&&(C=new uv(_,t.width,t.height,c,s,r));let Me=new Ph(A,I);this.xr=Me,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let T=j.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=j.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(T){T===void 0||T===Q||(Q=T,this.setSize(B,D,!1))},this.getSize=function(T){return T.set(B,D)},this.setSize=function(T,k,re=!0){if(Me.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}B=T,D=k,t.width=Math.floor(T*Q),t.height=Math.floor(k*Q),re===!0&&(t.style.width=T+"px",t.style.height=k+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(B*Q,D*Q).floor()},this.setDrawingBufferSize=function(T,k,re){B=T,D=k,Q=re,t.width=Math.floor(T*re),t.height=Math.floor(k*re),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(_===Mn){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(F)},this.getViewport=function(T){return T.copy(_e)},this.setViewport=function(T,k,re,ee){T.isVector4?_e.set(T.x,T.y,T.z,T.w):_e.set(T,k,re,ee),V.viewport(F.copy(_e).multiplyScalar(K()).round())},this.getScissor=function(T){return T.copy(ze)},this.setScissor=function(T,k,re,ee){T.isVector4?ze.set(T.x,T.y,T.z,T.w):ze.set(T,k,re,ee),V.scissor(te.copy(ze).multiplyScalar(K()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(T){V.setScissorTest(Ce=T)},this.setOpaqueSort=function(T){me=T},this.setTransparentSort=function(T){Se=T},this.getClearColor=function(T){return T.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,re=!0){let ee=0;if(T){let ne=!1;if(se!==null){let Le=se.texture.format;ne=m.has(Le)}if(ne){let Le=se.texture.type,Ve=p.has(Le),Ne=Ge.getClearColor(),ke=Ge.getClearAlpha(),je=Ne.r,st=Ne.g,xt=Ne.b;Ve?(y[0]=je,y[1]=st,y[2]=xt,y[3]=ke,I.clearBufferuiv(I.COLOR,0,y)):(E[0]=je,E[1]=st,E[2]=xt,E[3]=ke,I.clearBufferiv(I.COLOR,0,E))}else ee|=I.COLOR_BUFFER_BIT}k&&(ee|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(ee|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&I.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),C!==null&&C.dispose(),Ge.dispose(),Te.dispose(),oe.dispose(),Ue.dispose(),xe.dispose(),R.dispose(),ge.dispose(),Z.dispose(),Pe.dispose(),Oe.dispose(),ce.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",gd),Me.removeEventListener("sessionend",xd),ls.stop()};function at(T){T.preventDefault(),xo("WebGLRenderer: Context Lost."),L=!0}function $e(){xo("WebGLRenderer: Context Restored."),L=!1;let T=Re.autoReset,k=Ae.enabled,re=Ae.autoUpdate,ee=Ae.needsUpdate,ne=Ae.type;nt(),Re.autoReset=T,Ae.enabled=k,Ae.autoUpdate=re,Ae.needsUpdate=ee,Ae.type=ne}function Fe(T){et("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ct(T){let k=T.target;k.removeEventListener("dispose",ct),Gt(k)}function Gt(T){Vn(T),xe.remove(T)}function Vn(T){let k=xe.get(T).programs;k!==void 0&&(k.forEach(function(re){ce.releaseProgram(re)}),(T.isShaderMaterial||T.isNodeMaterial)&&ce.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,re,ee,ne,Le){k===null&&(k=z);let Ve=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Ne=l0(T,k,re,ee,ne);V.setMaterial(ee,Ve);let ke=re.index,je=1;if(ee.wireframe===!0){if(ke=Z.getWireframeAttribute(re),ke===void 0)return;je=2}let st=re.drawRange,xt=re.attributes.position,We=st.start*je,pt=(st.start+st.count)*je;Le!==null&&(We=Math.max(We,Le.start*je),pt=Math.min(pt,(Le.start+Le.count)*je)),ke!==null?(We=Math.max(We,0),pt=Math.min(pt,ke.count)):xt!=null&&(We=Math.max(We,0),pt=Math.min(pt,xt.count));let Ut=pt-We;if(Ut<0||Ut===1/0)return;Pe.setup(ne,ee,Ne,re,ke);let Ct,Tt=ue;if(ke!==null&&(Ct=v.get(ke),Tt=be,Tt.setIndex(Ct)),ne.isMesh)ee.wireframe===!0?(V.setLineWidth(ee.wireframeLinewidth*K()),Tt.setMode(I.LINES)):Tt.setMode(I.TRIANGLES);else if(ne.isLine){let on=ee.linewidth;on===void 0&&(on=1),V.setLineWidth(on*K()),ne.isLineSegments?Tt.setMode(I.LINES):ne.isLineLoop?Tt.setMode(I.LINE_LOOP):Tt.setMode(I.LINE_STRIP)}else ne.isPoints?Tt.setMode(I.POINTS):ne.isSprite&&Tt.setMode(I.TRIANGLES);if(ne.isBatchedMesh)if(j.get("WEBGL_multi_draw"))Tt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let on=ne._multiDrawStarts,He=ne._multiDrawCounts,hn=ne._multiDrawCount,vt=ke?v.get(ke).bytesPerElement:1,cs=xe.get(ee).currentProgram.getUniforms();for(let an=0;an<hn;an++)cs.setValue(I,"_gl_DrawID",an),Tt.render(on[an]/vt,He[an])}else if(ne.isInstancedMesh)Tt.renderInstances(We,Ut,ne.count);else if(re.isInstancedBufferGeometry){let on=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,He=Math.min(re.instanceCount,on);Tt.renderInstances(We,Ut,He)}else Tt.render(We,Ut)};function md(T,k,re,ee){O!==null&&T.isNodeMaterial&&O.setObject(ee,T),it===!0&&ae.setState(T,re,!1),T.transparent===!0&&T.side===nn&&T.forceSinglePass===!1?(T.side=_n,T.needsUpdate=!0,Kr(T,k,ee),T.side=kn,T.needsUpdate=!0,Kr(T,k,ee),T.side=nn):Kr(T,k,ee)}this.compile=function(T,k,re=null){re===null&&(re=T),O!==null&&O.renderStart(T,k,re),M=oe.get(re),M.init(k),S.push(M),re.traverseVisible(function(ne){ne.isLight&&ne.layers.test(k.layers)&&(M.pushLight(ne),ne.castShadow&&M.pushShadow(ne))}),T!==re&&T.traverseVisible(function(ne){ne.isLight&&ne.layers.test(k.layers)&&(M.pushLight(ne),ne.castShadow&&M.pushShadow(ne))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),Ke=this.localClippingEnabled,it=ae.init(this.clippingPlanes,Ke),it===!0&&ae.setGlobalState(this.clippingPlanes,k),O!==null&&Ae.render(M.state.shadowsArray,re,k);let ee=new Set;return T.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Le=ne.material;if(Le)if(Array.isArray(Le))for(let Ve=0;Ve<Le.length;Ve++){let Ne=Le[Ve];md(Ne,re,k,ne),ee.add(Ne)}else md(Le,re,k,ne),ee.add(Le)}),M=S.pop(),O!==null&&O.renderEnd(),ee},this.compileAsync=function(T,k,re=null){let ee=this.compile(T,k,re);return new Promise(ne=>{function Le(){if(ee.forEach(function(Ve){let ke=xe.get(Ve).currentProgram;(ke===void 0||ke.isReady())&&ee.delete(Ve)}),ee.size===0){ne(T);return}setTimeout(Le,10)}j.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Pc=null;function o0(T){Pc&&Pc(T)}function gd(){ls.stop()}function xd(){ls.start()}let ls=new bm;ls.setAnimationLoop(o0),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(T){Pc=T,Me.setAnimationLoop(T),T===null?ls.stop():ls.start()},Me.addEventListener("sessionstart",gd),Me.addEventListener("sessionend",xd),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(T,k);let re=Me.enabled===!0&&Me.isPresenting===!0,ee=C!==null&&(se===null||re)&&C.begin(A,se);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(k),k=Me.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,k,se),M=oe.get(T,S.length),M.init(k),M.state.textureUnits=Ue.getTextureUnits(),S.push(M),q.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?qe.setFromArrayCamera(k):Ee.setFromProjectionMatrix(q,Un,k.reversedDepth),Ke=this.localClippingEnabled,it=ae.init(this.clippingPlanes,Ke),b=Te.get(T,x.length),b.init(),x.push(b),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let Ve=A.xr.getDepthSensingMesh();Ve!==null&&Lc(Ve,k,-1/0,A.sortObjects)}Lc(T,k,0,A.sortObjects),b.finish(),O!==null&&O.updateLights(M.state.lightsArray),A.sortObjects===!0&&b.sort(me,Se),P=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,P&&Ge.addToRenderList(b,T),this.info.autoReset===!0&&this.info.reset(),it===!0&&ae.beginShadows();let ne=M.state.shadowsArray;if(Ae.render(ne,T,k),it===!0&&ae.endShadows(),(ee&&C.hasRenderPass())===!1){let Ve=b.opaque,Ne=b.transmissive;if(M.setupLights(),k.isArrayCamera){let ke=k.cameras;if(Ne.length>0)for(let je=0,st=ke.length;je<st;je++){let xt=ke[je];yd(Ve,Ne,T,xt)}P&&Ge.render(T);for(let je=0,st=ke.length;je<st;je++){let xt=ke[je];_d(b,T,xt,xt.viewport)}}else Ne.length>0&&yd(Ve,Ne,T,k),P&&Ge.render(T),_d(b,T,k)}se!==null&&X===0&&(Ue.updateMultisampleRenderTarget(se),Ue.updateRenderTargetMipmap(se)),ee&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,k),Pe.resetDefaultState(),$=-1,ie=null,S.pop(),S.length>0?(M=S[S.length-1],Ue.setTextureUnits(M.state.textureUnits),it===!0&&ae.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,O!==null&&O.renderEnd()};function Lc(T,k,re,ee){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)re=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Ve=k.isArrayCamera?qe:Ee;if(!T.frustumCulled||T.intersectsFrustum(Ve)){ee&&De.setFromMatrixPosition(T.matrixWorld).applyMatrix4(q);let Ne=ge.update(T),ke=T.material;ke.visible&&b.push(T,Ne,ke,re,De.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let Ve=k.isArrayCamera?qe:Ee;if(!T.frustumCulled||T.intersectsFrustum(Ve)){let Ne=ge.update(T),ke=T.material;if(ee&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),De.copy(T.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),De.copy(Ne.boundingSphere.center)),De.applyMatrix4(T.matrixWorld).applyMatrix4(q)),Array.isArray(ke)){let je=Ne.groups;for(let st=0,xt=je.length;st<xt;st++){let We=je[st],pt=ke[We.materialIndex];pt&&pt.visible&&b.push(T,Ne,pt,re,De.z,We,k)}}else ke.visible&&b.push(T,Ne,ke,re,De.z,null,k)}}}let Le=T.children;for(let Ve=0,Ne=Le.length;Ve<Ne;Ve++)Lc(Le[Ve],k,re,ee)}function _d(T,k,re,ee){let{opaque:ne,transmissive:Le,transparent:Ve}=T;M.setupLightsView(re),it===!0&&ae.setGlobalState(A.clippingPlanes,re),ee&&V.viewport(F.copy(ee)),ne.length>0&&sa(ne,k,re),Le.length>0&&sa(Le,k,re),Ve.length>0&&sa(Ve,k,re),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function yd(T,k,re,ee){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ee.id]===void 0){let We=j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ee.id]=new mn(1,1,{generateMipmaps:!0,type:We?Rn:Mn,minFilter:gi,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let Le=M.state.transmissionRenderTarget[ee.id],Ve=ee.viewport||F;Le.setSize(Ve.z*A.transmissionResolutionScale,Ve.w*A.transmissionResolutionScale);let Ne=A.getRenderTarget(),ke=A.getActiveCubeFace(),je=A.getActiveMipmapLevel();A.setRenderTarget(Le),A.getClearColor(W),de=A.getClearAlpha(),de<1&&A.setClearColor(16777215,.5),A.clear(),P&&Ge.render(re);let st=A.toneMapping;A.toneMapping=mi;let xt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),M.setupLightsView(ee),it===!0&&ae.setGlobalState(A.clippingPlanes,ee),sa(T,re,ee),Ue.updateMultisampleRenderTarget(Le),Ue.updateRenderTargetMipmap(Le),j.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let pt=0,Ut=k.length;pt<Ut;pt++){let Ct=k[pt],{object:Tt,geometry:on,material:He,group:hn}=Ct;if(He.side===nn&&Tt.layers.test(ee.layers)){let vt=He.side;He.side=_n,He.needsUpdate=!0,vd(Tt,re,ee,on,He,hn),He.side=vt,He.needsUpdate=!0,We=!0}}We===!0&&(Ue.updateMultisampleRenderTarget(Le),Ue.updateRenderTargetMipmap(Le))}A.setRenderTarget(Ne,ke,je),A.setClearColor(W,de),xt!==void 0&&(ee.viewport=xt),A.toneMapping=st}function sa(T,k,re){let ee=k.isScene===!0?k.overrideMaterial:null;for(let ne=0,Le=T.length;ne<Le;ne++){let Ve=T[ne],{object:Ne,geometry:ke,group:je}=Ve,st=Ve.material;st.allowOverride===!0&&ee!==null&&(st=ee),Ne.layers.test(re.layers)&&vd(Ne,k,re,ke,st,je)}}function vd(T,k,re,ee,ne,Le){O!==null&&ne.isNodeMaterial&&O.setObject(T,ne),T.onBeforeRender(A,k,re,ee,ne,Le),T.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ne.onBeforeRender(A,k,re,ee,T,Le),ne.transparent===!0&&ne.side===nn&&ne.forceSinglePass===!1?(ne.side=_n,ne.needsUpdate=!0,A.renderBufferDirect(re,k,ee,ne,T,Le),ne.side=kn,ne.needsUpdate=!0,A.renderBufferDirect(re,k,ee,ne,T,Le),ne.side=nn):A.renderBufferDirect(re,k,ee,ne,T,Le),T.onAfterRender(A,k,re,ee,ne,Le)}function bd(T){let k=0;for(let re of T)re.texture!==null&&k++;return k}function Kr(T,k,re){k.isScene!==!0&&(k=z);let ee=xe.get(T),ne=M.state.lights,Le=M.state.shadowsArray,Ve=ne.state.version,Ne=ce.getParameters(T,ne.state,Le,k,re,M.state.lightProbeGridArray),ke=ce.getProgramCacheKey(Ne),je=ee.programs;ee.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,ee.fog=k.fog;let st=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;ee.envMap=R.get(T.envMap||ee.environment,st),ee.envMapRotation=ee.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,je===void 0&&(T.addEventListener("dispose",ct),je=new Map,ee.programs=je,ee.programVariants=new Map);let xt=je.get(ke);if(xt!==void 0){if(ee.currentProgram===xt&&ee.lightsStateVersion===Ve)return Sd(T,Ne),xt}else Ne.uniforms=ce.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,re,Ne),T.onBeforeCompile(Ne,A),xt=ce.acquireProgram(Ne,ke),je.set(ke,xt),ee.uniforms=Ne.uniforms;let We=ee.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(We.clippingPlanes=ae.uniform),Sd(T,Ne),ee.needsLights=u0(T),ee.lightsStateVersion=Ve,ee.needsLights&&(We.ambientLightColor.value=ne.state.ambient,We.sunLights.value=ne.state.sun,We.sunLightShadows.value=ne.state.sunShadow,We.directionalLights.value=ne.state.directional,We.directionalLightShadows.value=ne.state.directionalShadow,We.spotLights.value=ne.state.spot,We.spotLightShadows.value=ne.state.spotShadow,We.rectAreaLights.value=ne.state.rectArea,We.ltc_1.value=ne.state.rectAreaLTC1,We.ltc_2.value=ne.state.rectAreaLTC2,We.pointLights.value=ne.state.point,We.pointLightShadows.value=ne.state.pointShadow,We.hemisphereLights.value=ne.state.hemi,We.sunShadowMatrix.value=ne.state.sunShadowMatrix,We.sunShadowCascade.value=ne.state.sunShadowCascade,We.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,We.spotLightMatrix.value=ne.state.spotLightMatrix,We.spotLightMap.value=ne.state.spotLightMap,We.pointShadowMatrix.value=ne.state.pointShadowMatrix),ee.numLightProbeGrids=bd(M.state.lightProbeGridArray),ee.currentProgram=xt,ee.uniformsList=null,xt}function a0(T,k,re,ee,ne){let Le=xe.get(T),Ve=Le.currentProgram.id+","+ee+","+ne,Ne=Le.programVariants.get(Ve);return Ne===void 0?(Ne=Kr(T,k,re),Le.programVariants.set(Ve,Ne)):(Le.currentProgram=Ne,Le.uniformsList=null,Le.outputColorSpace=ee,Le.toneMapping=ne),Ne}function Md(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=zr.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Sd(T,k){let re=xe.get(T);re.outputColorSpace=k.outputColorSpace,re.batching=k.batching,re.batchingColor=k.batchingColor,re.instancing=k.instancing,re.instancingColor=k.instancingColor,re.instancingMorph=k.instancingMorph,re.skinning=k.skinning,re.morphTargets=k.morphTargets,re.morphNormals=k.morphNormals,re.morphColors=k.morphColors,re.morphTargetsCount=k.morphTargetsCount,re.numClippingPlanes=k.numClippingPlanes,re.numIntersection=k.numClipIntersection,re.vertexAlphas=k.vertexAlphas,re.vertexTangents=k.vertexTangents,re.toneMapping=k.toneMapping}function l0(T,k,re,ee,ne){k.isScene!==!0&&(k=z),Ue.resetTextureUnits();let Le=k.fog,Ve=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?k.environment:null,Ne=se===null?A.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:dt.workingColorSpace,ke=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,je=R.get(ee.envMap||Ve,ke),st=ee.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,xt=!!re.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),We=!!re.morphAttributes.position,pt=!!re.morphAttributes.normal,Ut=!!re.morphAttributes.color,Ct=mi;ee.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Ct=A.toneMapping);let Tt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,on=Tt!==void 0?Tt.length:0,He=xe.get(ee),hn=M.state.lights;if(it===!0&&(Ke===!0||T!==ie)){let Lt=T===ie&&ee.id===$;ae.setState(ee,T,Lt)}let vt=!1,cs=!1;ee.version===He.__version?He.needsLights&&He.lightsStateVersion!==hn.state.version||ne.isBatchedMesh&&He.batching===!1||!ne.isBatchedMesh&&He.batching===!0||ne.isBatchedMesh&&He.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&He.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&He.instancing===!1||!ne.isInstancedMesh&&He.instancing===!0||ne.isSkinnedMesh&&He.skinning===!1||!ne.isSkinnedMesh&&He.skinning===!0||ne.isInstancedMesh&&He.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&He.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&He.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&He.instancingMorph===!1&&ne.morphTexture!==null||He.envMap!==je||ee.fog===!0&&He.fog!==Le||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ae.numPlanes||He.numIntersection!==ae.numIntersection)||He.vertexAlphas!==st||He.vertexTangents!==xt||He.morphTargets!==We||He.morphNormals!==pt||He.morphColors!==Ut||He.morphTargetsCount!==on||He.numLightProbeGrids!==bd(M.state.lightProbeGridArray)?vt=!0:(He.outputColorSpace!==Ne||He.toneMapping!==Ct)&&(cs=!0):(vt=!0,He.__version=ee.version);let an=He.currentProgram;(vt===!0||cs===!0)&&(an=cs===!0?a0(ee,k,ne,Ne,Ct):Kr(ee,k,ne),O&&ee.isNodeMaterial&&O.onUpdateProgram(ee,an,He));let ra=!1,qi=!1,us=!1,yt=an.getUniforms(),en=He.uniforms;if(V.useProgram(an.program)&&(ra=!0,qi=!0,us=!0),ee.id!==$&&($=ee.id,qi=!0),ra||ie!==T){V.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),yt.setValue(I,"projectionMatrix",T.projectionMatrix),yt.setValue(I,"viewMatrix",T.matrixWorldInverse);let Xt=yt.map.cameraPosition;Xt!==void 0&&Xt.setValue(I,ye.setFromMatrixPosition(T.matrixWorld)),pe.logarithmicDepthBuffer&&yt.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&yt.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),ie!==T&&(ie=T,qi=!0,us=!0)}if(He.needsLights&&(hn.state.sunShadowMap.length>0&&yt.setValue(I,"sunShadowMap",hn.state.sunShadowMap,Ue),hn.state.directionalShadowMap.length>0&&yt.setValue(I,"directionalShadowMap",hn.state.directionalShadowMap,Ue),hn.state.spotShadowMap.length>0&&yt.setValue(I,"spotShadowMap",hn.state.spotShadowMap,Ue),hn.state.pointShadowMap.length>0&&yt.setValue(I,"pointShadowMap",hn.state.pointShadowMap,Ue)),ne.isSkinnedMesh){yt.setOptional(I,ne,"bindMatrix"),yt.setOptional(I,ne,"bindMatrixInverse");let Lt=ne.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),yt.setValue(I,"boneTexture",Lt.boneTexture,Ue))}ne.isBatchedMesh&&(yt.setOptional(I,ne,"batchingTexture"),yt.setValue(I,"batchingTexture",ne._matricesTexture,Ue),yt.setOptional(I,ne,"batchingIdTexture"),yt.setValue(I,"batchingIdTexture",ne._indirectTexture,Ue),yt.setOptional(I,ne,"batchingColorTexture"),ne._colorsTexture!==null&&yt.setValue(I,"batchingColorTexture",ne._colorsTexture,Ue));let Hn=re.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&U.update(ne,re,an),(qi||He.receiveShadow!==ne.receiveShadow)&&(He.receiveShadow=ne.receiveShadow,yt.setValue(I,"receiveShadow",ne.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&k.environment!==null&&(en.envMapIntensity.value=k.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=$1()),qi){if(yt.setValue(I,"toneMappingExposure",A.toneMappingExposure),He.needsLights&&c0(en,us),Le&&ee.fog===!0&&ve.refreshFogUniforms(en,Le),ve.refreshMaterialUniforms(en,ee,Q,D,M.state.transmissionRenderTarget[T.id]),He.needsLights&&He.numLightProbeGrids>0){let Lt=w,Xt=0;for(let ni of M.state.lightProbeGridArray)ni.texture!==null&&(Lt.textures[Xt]=ni.texture,Lt.min[Xt]=ni.boundingBox.min,Lt.max[Xt]=ni.boundingBox.max,Lt.resolution[Xt]=ni.resolution,Lt.intensity[Xt]=ni.intensity,Xt++);for(let ni in Lt)Lt[ni].length=Xt;en.probesSH.value=Lt.textures,en.probesMin.value=Lt.min,en.probesMax.value=Lt.max,en.probesResolution.value=Lt.resolution,en.probesIntensity.value=Lt.intensity}zr.upload(I,Md(He),en,Ue)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(zr.upload(I,Md(He),en,Ue),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&yt.setValue(I,"center",ne.center),yt.setValue(I,"modelViewMatrix",ne.modelViewMatrix),yt.setValue(I,"normalMatrix",ne.normalMatrix),yt.setValue(I,"modelMatrix",ne.matrixWorld),ee.uniformsGroups!==void 0){let Lt=ee.uniformsGroups;for(let Xt=0,ni=Lt.length;Xt<ni;Xt++){let Td=Lt[Xt];Oe.update(Td,an),Oe.bind(Td,an)}}return an}function c0(T,k){T.ambientLightColor.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function u0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(T,k,re){let ee=xe.get(T);ee.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),xe.get(T.texture).__webglTexture=k,xe.get(T.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:re,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let re=xe.get(T);re.__webglFramebuffer=k,re.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,re=0){se=T,Y=k,X=re;let ee=null,ne=!1,Le=!1;if(T){let Ne=xe.get(T);if(Ne.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(I.FRAMEBUFFER,Ne.__webglFramebuffer),F.copy(T.viewport),te.copy(T.scissor),fe=T.scissorTest,V.viewport(F),V.scissor(te),V.setScissorTest(fe),$=-1;return}else if(Ne.__webglFramebuffer===void 0)Ue.setupRenderTarget(T);else if(Ne.__hasExternalTextures)Ue.rebindTextures(T,xe.get(T.texture).__webglTexture,xe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let st=T.depthTexture;if(Ne.__boundDepthTexture!==st){if(st!==null&&xe.has(st)&&(T.width!==st.image.width||T.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(T)}}let ke=T.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Le=!0);let je=xe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(je[k])?ee=je[k][re]:ee=je[k],ne=!0):T.samples>0&&Ue.useMultisampledRTT(T)===!1?ee=xe.get(T).__webglMultisampledFramebuffer:Array.isArray(je)?ee=je[re]:ee=je,F.copy(T.viewport),te.copy(T.scissor),fe=T.scissorTest}else F.copy(_e).multiplyScalar(Q).round(),te.copy(ze).multiplyScalar(Q).round(),fe=Ce;if(re!==0&&(ee=N),V.bindFramebuffer(I.FRAMEBUFFER,ee)&&V.drawBuffers(T,ee),V.viewport(F),V.scissor(te),V.setScissorTest(fe),ne){let Ne=xe.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ne.__webglTexture,re)}else if(Le){let Ne=k;for(let ke=0;ke<T.textures.length;ke++){let je=xe.get(T.textures[ke]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+ke,je.__webglTexture,re,Ne)}}else if(T!==null&&re!==0){let Ne=xe.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ne.__webglTexture,re)}$=-1};function wd(T){let k=xe.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=pe.textureFormatReadable(T.format),k.__typeReadable=pe.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,re,ee,ne,Le,Ve,Ne=0){if(!(T&&T.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ve!==void 0&&(ke=ke[Ve]),Array.isArray(ke)&&(ke=ke[0]),ke){let je=V.getBoundFramebuffer(I.READ_FRAMEBUFFER);V.bindFramebuffer(I.READ_FRAMEBUFFER,ke);try{let st=T.textures[Ne],xt=st.format,We=st.type;T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ne);let pt=wd(st);if(pt.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pt.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-ee&&re>=0&&re<=T.height-ne&&I.readPixels(k,re,ee,ne,we.convert(xt),we.convert(We),Le)}finally{V.bindFramebuffer(I.READ_FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(T,k,re,ee,ne,Le,Ve,Ne=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ve!==void 0&&(ke=ke[Ve]),Array.isArray(ke)&&(ke=ke[0]),ke)if(k>=0&&k<=T.width-ee&&re>=0&&re<=T.height-ne){let je=V.getBoundFramebuffer(I.READ_FRAMEBUFFER);V.bindFramebuffer(I.READ_FRAMEBUFFER,ke);let st=T.textures[Ne],xt=st.format,We=st.type;T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ne);let pt=wd(st);if(pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ut),I.bufferData(I.PIXEL_PACK_BUFFER,Le.byteLength,I.STREAM_READ),I.readPixels(k,re,ee,ne,we.convert(xt),we.convert(We),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),V.bindFramebuffer(I.READ_FRAMEBUFFER,je);let Ct=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Yp(I,Ct,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ut),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Le),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Ut),I.deleteSync(Ct),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,re=0){let ee=Math.pow(2,-re),ne=Math.floor(T.image.width*ee),Le=Math.floor(T.image.height*ee),Ve=k!==null?k.x:0,Ne=k!==null?k.y:0;Ue.setTexture2D(T,0),V.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,re,0,0,Ve,Ne,ne,Le),V.unbindTexture()},this.copyTextureToTexture=function(T,k,re=null,ee=null,ne=0,Le=0){let Ve,Ne,ke,je,st,xt,We,pt,Ut,Ct=T.isCompressedTexture?T.mipmaps[Le]:T.image;if(re!==null)Ve=re.max.x-re.min.x,Ne=re.max.y-re.min.y,ke=re.isBox3?re.max.z-re.min.z:1,je=re.min.x,st=re.min.y,xt=re.isBox3?re.min.z:0;else{let yt=Math.pow(2,-ne);Ve=Math.floor(T.width*yt),Ne=Math.floor(T.height*yt),T.isDataArrayTexture?ke=Ct.depth:T.isData3DTexture?ke=Math.floor(Ct.depth*yt):ke=1,je=0,st=0,xt=0}ee!==null?(We=ee.x,pt=ee.y,Ut=ee.z):(We=0,pt=0,Ut=0);let Tt=we.convert(k.format),on=we.convert(k.type),He;k.isData3DTexture?(Ue.setTexture3D(k,0),He=I.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ue.setTexture2DArray(k,0),He=I.TEXTURE_2D_ARRAY):(Ue.setTexture2D(k,0),He=I.TEXTURE_2D),V.activeTexture(I.TEXTURE0),V.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),V.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),V.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);let hn=V.getParameter(I.UNPACK_ROW_LENGTH),vt=V.getParameter(I.UNPACK_IMAGE_HEIGHT),cs=V.getParameter(I.UNPACK_SKIP_PIXELS),an=V.getParameter(I.UNPACK_SKIP_ROWS),ra=V.getParameter(I.UNPACK_SKIP_IMAGES);V.pixelStorei(I.UNPACK_ROW_LENGTH,Ct.width),V.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ct.height),V.pixelStorei(I.UNPACK_SKIP_PIXELS,je),V.pixelStorei(I.UNPACK_SKIP_ROWS,st),V.pixelStorei(I.UNPACK_SKIP_IMAGES,xt);let qi=T.isDataArrayTexture||T.isData3DTexture,us=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let yt=xe.get(T),en=xe.get(k),Hn=xe.get(yt.__renderTarget),Lt=xe.get(en.__renderTarget);V.bindFramebuffer(I.READ_FRAMEBUFFER,Hn.__webglFramebuffer),V.bindFramebuffer(I.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Xt=0;Xt<ke;Xt++)qi&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xe.get(T).__webglTexture,ne,xt+Xt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xe.get(k).__webglTexture,Le,Ut+Xt)),I.blitFramebuffer(je,st,je+Ve,st+Ne,We,pt,We+Ve,pt+Ne,I.DEPTH_BUFFER_BIT,I.NEAREST);V.bindFramebuffer(I.READ_FRAMEBUFFER,null),V.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(ne!==0||T.isRenderTargetTexture||xe.has(T)){let yt=xe.get(T),en=xe.get(k);V.bindFramebuffer(I.READ_FRAMEBUFFER,H),V.bindFramebuffer(I.DRAW_FRAMEBUFFER,J);for(let Hn=0;Hn<ke;Hn++)qi?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,yt.__webglTexture,ne,xt+Hn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,yt.__webglTexture,ne),us?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,en.__webglTexture,Le,Ut+Hn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,en.__webglTexture,Le),ne!==0?I.blitFramebuffer(je,st,je+Ve,st+Ne,We,pt,We+Ve,pt+Ne,I.COLOR_BUFFER_BIT,I.NEAREST):us?I.copyTexSubImage3D(He,Le,We,pt,Ut+Hn,je,st,Ve,Ne):I.copyTexSubImage2D(He,Le,We,pt,je,st,Ve,Ne);V.bindFramebuffer(I.READ_FRAMEBUFFER,null),V.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else us?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(He,Le,We,pt,Ut,Ve,Ne,ke,Tt,on,Ct.data):k.isCompressedArrayTexture?I.compressedTexSubImage3D(He,Le,We,pt,Ut,Ct.width,Ct.height,ke,Tt,Ct.data):I.texSubImage3D(He,Le,We,pt,Ut,Ve,Ne,ke,Tt,on,Ct):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Le,We,pt,Ve,Ne,Tt,on,Ct.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Le,We,pt,Ct.width,Ct.height,Tt,Ct.data):I.texSubImage2D(I.TEXTURE_2D,Le,We,pt,Ve,Ne,Tt,on,Ct);V.pixelStorei(I.UNPACK_ROW_LENGTH,hn),V.pixelStorei(I.UNPACK_IMAGE_HEIGHT,vt),V.pixelStorei(I.UNPACK_SKIP_PIXELS,cs),V.pixelStorei(I.UNPACK_SKIP_ROWS,an),V.pixelStorei(I.UNPACK_SKIP_IMAGES,ra),Le===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&I.generateMipmap(He),V.unbindTexture()},this.initRenderTarget=function(T){xe.get(T).__webglFramebuffer===void 0&&Ue.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ue.setTextureCube(T,0):T.isData3DTexture?Ue.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ue.setTexture2DArray(T,0):Ue.setTexture2D(T,0),V.unbindTexture()},this.resetState=function(){Y=0,X=0,se=null,V.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};function Lm(){let i=document.querySelector("#nearby"),e=-1;return t=>{e!==t&&(e=t,i.innerHTML=t<0?"":le("open:"+Ht[t],Ie(ua[t],40)+"\u901B\u901B \xB7 "+ii[t],"nearAction"))}}var Wr={gate:[{model:"lintel",x:0,y:0,z:0,scale:1,yaw:0},{model:"portal",x:0,y:0,z:0,scale:1,yaw:0},{model:"pearls",x:0,y:0,z:0,scale:1,yaw:0},{model:"marquee",x:0,y:4.96,z:.46,scale:[1.39,1.26,1],yaw:0},{model:"@text",x:0,y:5.53,z:.516,scale:1,yaw:0,text:"VIP LOUNGE  \xB7  VIP \u5C0A\u4EAB\u533A",w:6.53,h:.72,style:"title"},{model:"jewel",x:-3.68,y:5.54,z:.56,scale:.63,yaw:0},{model:"@spark",x:-3.68,y:5.55,z:.68,scale:.58,yaw:0},{model:"jewel",x:-4.75,y:4.81,z:.51,scale:.33,yaw:0},{model:"@spark",x:-4.75,y:4.81,z:.61,scale:.41,yaw:0},{model:"jewel",x:3.68,y:5.54,z:.56,scale:.63,yaw:0},{model:"@spark",x:3.68,y:5.55,z:.68,scale:.58,yaw:0},{model:"jewel",x:4.75,y:4.81,z:.51,scale:.33,yaw:0},{model:"@spark",x:4.75,y:4.81,z:.61,scale:.41,yaw:0},{model:"jewel",x:0,y:6.2,z:.5,scale:.54,yaw:0},{model:"@spark",x:0,y:6.24,z:.68,scale:.43,yaw:0}],access:[{model:"rope",x:0,y:0,z:0,scale:1,yaw:0},{model:"pass",x:2.95,y:0,z:.56,scale:1,yaw:-13},{model:"@text",x:2.931,y:1.55,z:.638,scale:1,yaw:-13,text:"VIP \u4E13\u5C5E",w:1.04,h:.234,style:"white"},{model:"@text",x:2.931,y:1.27,z:.638,scale:1,yaw:-13,text:"\u72EC\u5BB6\u661F\u66DC\u8D27\u67B6 + \u9884\u7559\u9501\u5355\u7279\u6743",w:1.58,h:.135,style:"white"},{model:"@ao",x:-3.18,y:0,z:0,scale:[.68,.61],yaw:0},{model:"@ao",x:-1.59,y:0,z:0,scale:[.68,.61],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[.68,.61],yaw:0},{model:"@ao",x:1.59,y:0,z:0,scale:[.68,.61],yaw:0},{model:"@ao",x:3.18,y:0,z:0,scale:[.68,.61],yaw:0}],brand:[{model:"@text",x:0,y:4.29,z:0,scale:1,yaw:0,text:"\u2726   S E O U L    /    0 3   \u2726",w:2.2,h:.25,style:"text"},{model:"@text",x:0,y:3.52,z:0,scale:1,yaw:0,text:"SUGAR RACK",w:5.09,h:.99,style:"brand"},{model:"@text",x:0,y:2.77,z:0,scale:1,yaw:0,text:"\u751C \u9177 \u65F6 \u5C1A \u65D7 \u8230 \u9986",w:2.42,h:.38,style:"text"},{model:"marquee",x:0,y:1.35,z:0,scale:[.73,1.24,1],yaw:0},{model:"@text",x:0,y:2.07,z:.04,scale:1,yaw:0,text:"FLASH DROP  \xB7  \u95EA\u8D2D\u4E0A\u65B0",w:3.2,h:.31,style:"text"},{model:"@text",x:0,y:1.68,z:.04,scale:1,yaw:0,text:"08 : 12",w:1.49,h:.36,style:"brand"}],cashier:[{model:"@text",x:-1.52,y:3.45,z:0,scale:1,yaw:0,text:"\u2726",w:.71,h:.81,style:"brand"},{model:"@text",x:-1.6,y:2.77,z:0,scale:1,yaw:0,text:"C A S H I E R",w:1.66,h:.29,style:"text"},{model:"cash",x:-.52,y:0,z:.98,scale:1,yaw:0},{model:"@text",x:-.52,y:.628,z:1.57,scale:1,yaw:0,text:"SUGAR RACK",w:2.34,h:.42,style:"brand"},{model:"@ao",x:-.52,y:0,z:.98,scale:[6,2.45],yaw:0}],exclusive:[{model:"runway",x:0,y:0,z:0,scale:1,yaw:0},{model:"showcase",x:0,y:0,z:0,scale:1,yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[9.8,4.9],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[8.4,3.78],yaw:0},{model:"marquee",x:0,y:3.39,z:.286,scale:1,yaw:0},{model:"@text",x:0,y:3.846,z:.326,scale:1,yaw:0,text:"EXCLUSIVE  \xB7  \u9AD8\u5B9A\u9650\u5B9A\u6A71\u7A97",w:4.73,h:.526,style:"title"},{model:"price",x:-2.1,y:.543,z:.626,scale:1,yaw:0},{model:"@text",x:-2.1,y:.779,z:.666,scale:1,yaw:0,text:"\u2014",w:.77,h:.37,style:"price"},{model:"@art",x:-2.1,y:.946,z:.148,scale:1.39,yaw:0,align:"bottom"},{model:"@text",x:-2.1,y:2.527,z:-.289,scale:1,yaw:0,text:"\u2014",w:.759,h:.177,style:"white"},{model:"@text",x:-2.1,y:2.765,z:-.292,scale:1,yaw:0,text:"N \xB0   0 1",w:.444,h:.127,style:"white"},{model:"@spark",x:-1.835,y:1.76,z:.224,scale:.203,yaw:0},{model:"price",x:-1.05,y:.543,z:.626,scale:1,yaw:0},{model:"@text",x:-1.05,y:.779,z:.666,scale:1,yaw:0,text:"\u2014",w:.77,h:.37,style:"price"},{model:"@art",x:-1.05,y:.946,z:.148,scale:1.026,yaw:0,align:"bottom"},{model:"@text",x:-1.05,y:2.527,z:-.289,scale:1,yaw:0,text:"\u2014",w:.759,h:.177,style:"white"},{model:"@text",x:-1.05,y:2.765,z:-.292,scale:1,yaw:0,text:"N \xB0   0 2",w:.444,h:.127,style:"white"},{model:"@spark",x:-.785,y:1.9327665110968795,z:.224,scale:.203,yaw:0},{model:"price",x:0,y:.543,z:.626,scale:1,yaw:0},{model:"@text",x:0,y:.779,z:.666,scale:1,yaw:0,text:"\u2014",w:.77,h:.37,style:"price"},{model:"@art",x:0,y:.946,z:.148,scale:1.026,yaw:0,align:"bottom"},{model:"@text",x:0,y:2.527,z:-.289,scale:1,yaw:0,text:"\u2014",w:.759,h:.177,style:"white"},{model:"@text",x:0,y:2.765,z:-.292,scale:1,yaw:0,text:"N \xB0   0 3",w:.444,h:.127,style:"white"},{model:"@spark",x:.265,y:1.6162075258914936,z:.224,scale:.203,yaw:0},{model:"price",x:1.05,y:.543,z:.626,scale:1,yaw:0},{model:"@text",x:1.05,y:.779,z:.666,scale:1,yaw:0,text:"\u2014",w:.77,h:.37,style:"price"},{model:"@art",x:1.05,y:.946,z:.148,scale:1.026,yaw:0,align:"bottom"},{model:"@text",x:1.05,y:2.527,z:-.289,scale:1,yaw:0,text:"\u2014",w:.759,h:.177,style:"white"},{model:"@text",x:1.05,y:2.765,z:-.292,scale:1,yaw:0,text:"N \xB0   0 4",w:.444,h:.127,style:"white"},{model:"@spark",x:1.315,y:1.706911055342204,z:.224,scale:.203,yaw:0},{model:"price",x:2.1,y:.543,z:.626,scale:1,yaw:0},{model:"@text",x:2.1,y:.779,z:.666,scale:1,yaw:0,text:"\u2014",w:.77,h:.37,style:"price"},{model:"@art",x:2.1,y:.946,z:.148,scale:1.026,yaw:0,align:"bottom"},{model:"@text",x:2.1,y:2.527,z:-.289,scale:1,yaw:0,text:"\u2014",w:.759,h:.177,style:"white"},{model:"@text",x:2.1,y:2.765,z:-.292,scale:1,yaw:0,text:"N \xB0   0 5",w:.444,h:.127,style:"white"},{model:"@spark",x:2.365,y:1.9479780668584425,z:.224,scale:.203,yaw:0},{model:"gift",x:-2.64,y:.482,z:.52,scale:.736,yaw:-17},{model:"jewel",x:-2.65,y:3.92,z:.4,scale:.348,yaw:0},{model:"@spark",x:-2.65,y:3.9,z:.54,scale:.47,yaw:0},{model:"jewel",x:-2.8,y:1.56,z:-.053,scale:.18,yaw:0},{model:"jewel",x:-2.6599999999999997,y:2,z:-.053,scale:.09,yaw:0},{model:"jewel",x:-2.8,y:2.44,z:-.053,scale:.24,yaw:0},{model:"gift",x:2.64,y:.482,z:.52,scale:.736,yaw:17},{model:"jewel",x:2.65,y:3.92,z:.4,scale:.348,yaw:0},{model:"@spark",x:2.65,y:3.9,z:.54,scale:.47,yaw:0},{model:"jewel",x:2.8,y:1.56,z:-.053,scale:.18,yaw:0},{model:"jewel",x:2.6599999999999997,y:2,z:-.053,scale:.09,yaw:0},{model:"jewel",x:2.8,y:2.44,z:-.053,scale:.24,yaw:0}],star:[{model:"podium",x:0,y:0,z:0,scale:[.84,.85,.84],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[3.2,3.1],yaw:0},{model:"balloon",x:0,y:.49,z:-.1,scale:1.19,yaw:0,tint:"#fb82a9"},{model:"@spark",x:-.27964999999999995,y:1.6204999999999998,z:.26890000000000003,scale:.48789999999999994,yaw:0},{model:"balloon",x:-.69,y:.49,z:.22,scale:.48,yaw:0,tint:"#d2cde7"},{model:"@spark",x:-.8028,y:.946,z:.3688,scale:.19679999999999997,yaw:0},{model:"balloon",x:.71,y:.49,z:.18,scale:.53,yaw:0,tint:"#ffd180"},{model:"@spark",x:.58545,y:.9934999999999999,z:.3443,scale:.2173,yaw:0},{model:"pouf",x:-1.34,y:0,z:.74,scale:.89,yaw:0},{model:"@ao",x:-1.34,y:0,z:.74,scale:[2,2],yaw:0},{model:"pouf",x:.17,y:0,z:1.37,scale:1,yaw:0},{model:"@ao",x:.17,y:0,z:1.37,scale:[2,2],yaw:0}]};var Qn={hanger:{size:[.53368,.246,.13],materials:["silver","rose"],pivot:[-.006157,-.014,0]},ripple:{size:[1.83636,3.11825,.184],materials:["mirror","silver","lit"],pivot:[1e-6,.098746,0]},pouf:{size:[1.26,.669,1.22273],materials:["rose","velvet","pearl"],pivot:[0,0,-94e-6]},shelves:{size:[2.882,2.5,.584],materials:["ice","lit","rose"],pivot:[0,0,.007]},podium:{size:[2.22,.59,2.22],materials:["rose","milk","lit","pink"],pivot:[0,0,0]},halo:{size:[3.088,3.897,3.088],materials:["lit","rose","silver"],pivot:[0,.003,0]},balloon:{size:[1.50992,1.44597,.6976],materials:["silver"],pivot:[0,-.655969,0]},spark:{size:[2.104,2.104,.104],materials:["lit"],pivot:[0,-1.052,0]},label:{size:[3.48,.56,.107],materials:["rose","lit","panel"],pivot:[0,0,-.0245]},marquee:{size:[5.45,.91,.107],materials:["rose","lit","panel"],pivot:[0,0,-.0245]},price:{size:[.9,.47,.107],materials:["rose","lit","panel"],pivot:[0,0,-.0245]},hallFloor:{size:[28,.21,18],materials:["floor"],pivot:[0,-.21,0]},hallCeiling:{size:[28,.2,18],materials:["ceiling"],pivot:[0,0,0]},vipFloor:{size:[15.6,.21,11.5],materials:["marble"],pivot:[0,-.21,0]},vipCeiling:{size:[15.6,.2,11.5],materials:["ceiling"],pivot:[0,0,0]},west:{size:[15.2,6.8,.42],materials:["wall","rose","lit","milk"],pivot:[0,0,-.11]},north:{size:[9,6.8,.42],materials:["wall","rose","lit","milk"],pivot:[0,0,-.11]},south:{size:[25.2,6.8,.42],materials:["wall","rose","lit","milk"],pivot:[0,0,-.11]},diagonal:{size:[12.1758,6.8,.42],materials:["wall","rose","lit","milk"],pivot:[0,0,-.11]},far:{size:[15.6,6.8,.42],materials:["wall","rose","lit","milk"],pivot:[0,0,-.11]},corner:{size:[1.72,6.8,1.72],materials:["wall","rose","lit","milk"],pivot:[.86,0,-.86]},lintel:{size:[7.2,6.8,.32],materials:["wall"],pivot:[0,0,-.16]},portal:{size:[8.584,5.772,.484],materials:["milk","rose","lit","pink"],pivot:[0,0,.062]},pearls:{size:[8.236,5.53399,.157],materials:["pearl"],pivot:[0,.064004,.2775]},alcove:{size:[5.08,5.51,.18],materials:["pink","rose","lit","niche"],pivot:[0,0,.07]},column:{size:[.94,6.8,.94],materials:["milk","rose","pink","lit"],pivot:[0,0,0]},reed:{size:[3.564,5.85,.108],materials:["shell"],pivot:[0,0,0]},atrium:{size:[20.38,1.051,13.98],materials:["milk","lit","rose","silver"],pivot:[0,5.749,0]},spot:{size:[.28,.104,.28],materials:["rose","lit"],pivot:[0,-.014,0]},island:{size:[5,2.67,1.6],materials:["rose","lit","milk","silver"],pivot:[0,0,0]},box_glass:{size:[1.804,.574,.562],materials:["glass","lit","rose","milk"],pivot:[0,0,.004]},box_ice:{size:[1.804,.574,.562],materials:["ice","lit","rose","milk"],pivot:[0,0,.004]},box_lilac:{size:[1.804,.574,.562],materials:["lilac","lit","rose","milk"],pivot:[0,0,.004]},runway:{size:[6.64,3.72,2.51],materials:["rose","lit","milk","gold"],pivot:[0,0,0]},showcase:{size:[5.22,3.14,.232],materials:["tuft","rose","lit","gold"],pivot:[0,.48,-.434]},gift:{size:[.575,.77386,.575],materials:["glass","rose"],pivot:[0,0,0]},carpet:{size:[6.3,.057,9.6],materials:["gold","rug","champ"],pivot:[0,0,0]},cloud:{size:[4.532,1.59,1.792],materials:["rose","plum","satin","velvet"],pivot:[0,0,-.044]},couture:{size:[4.49,4.56,1.17],materials:["rose","lit","tuft","gold"],pivot:[0,0,.42]},vault:{size:[3.844,2.65,.8255],materials:["rose","glass","gold"],pivot:[0,.1,.42275]},chandelier:{size:[5.36555,3.69,5.038],materials:["gold","lit","champ","crystal"],pivot:[.005226,3.11,0]},medallion:{size:[6.952,.366,6.952],materials:["rose","lit","milk"],pivot:[0,6.554,0]},cash:{size:[4.39,1.7275,1.24],materials:["rose","milk","pearl","pink"],pivot:[0,0,0]},rope:{size:[6.756,1.17299,.396],materials:["rose","gold","plum"],pivot:[0,0,0]},pass:{size:[1.76,1.7685,.5],materials:["gold","rose","plum"],pivot:[0,0,0]},jewel:{size:[2,2,.56],materials:["rose","lit"],pivot:[0,-1,0]}};var ei={gala_drapes:{offset:[0,-.02432,.054],size:[7.15819,4.6774,.496]},podium_top3:{offset:[0,0,.28232],size:[5.3513,3.98427,1.26083],unit:.59,stepLift:.34},vip_tea_table:{offset:[0,0,0],size:[1.6,.557,1.6]},vip_lamp:{offset:[0,0,0],size:[.892,1.963,.892]},luxe_quilted_bin:{offset:[0,0,0],size:[4.5,.8,2.45]}};var $i=Math.PI/180,Ac={x:0,y:0,z:3.6,yaw:180},$r={x:13.87,y:0,z:.85,yaw:-90,scale:[1.06,1.13,1.28]},K1=.514,Lh=[],Je=(i,e=0,t=0,n=0,s=1,r=0)=>({model:i,x:e,y:t,z:n,scale:s,yaw:r}),Qt=(i,e,t,n=0,s=[],r=0,o=1)=>(Lh.push({id:i,x:e,z:t,yaw:n,y:r,content:s,scale:o}),s),ti=(i,e,t,n,s,r,o="white",c=0)=>({...Je("@text",e,t,n,1,c),text:i,w:s,h:r,style:o}),Ft={units:"m",groups:Lh,hall:{width:30,depth:19.5,height:8.4},vip:{x:0,width:14.5,depth:11.2,height:8.4,opening:7.2,outline:[[-7.25,-9.75],[7.25,-9.75],[7.25,-20.95],[-7.25,-20.95]]}},bi=Ft.hall.height,Dm=[30/28,1,19.5/18],Um=[14.5/15.6,1,11.2/11.5];Qt("foundation",0,0,0,[Je("hallFloor",0,0,0,Dm),Je("vipFloor",0,0,-15.35,Um)]);var Tc=Qt("roof",0,0,0,[Je("hallCeiling",0,bi,0,Dm),Je("vipCeiling",0,bi,-15.35,Um),Je("atrium",0,bi-6.8,0,[1.1,1,1.06])]);for(let[i,e,t]of[[0,-14.8,.86*1.22],[0,-2.63,.71*1.22],[-10.45,-1.36,.52],[10.45,-1.36,.52]]){for(let n of["medallion","chandelier"])Tc.push(Je(n,i,bi-6.8*t,e,t));for(let n=0;n<9;n++)Tc.push(Je("@spark",i+2*t*Math.sin(n*2),bi-t*(1.7+n%3*.56),e+2*t*Math.cos(n*2),.29))}for(let i=-14;i<=14;i+=4)for(let e of[-9,5,9])Tc.push(Je("spot",i,bi-.09,e));var Xi=Qt("walls",0,0),Ko=Qt("partition",0,0),Om=Qt("facade",0,0),Xr=(i,e,t,n,s=0)=>i.push(Je("north",e,0,t,[n/9,bi/6.8,1],s)),Nm=(i,e,t)=>i.push(Je("column",e,0,t,[1,bi/6.8,1])),qr=(i,e,t,n,s=0)=>i.push(Je("alcove",e,0,t,[n/5.08,1.335,1],s));for(let i of[-1,1]){Xr(Xi,15*i,0,19.5,-90*i),Xr(Xi,7.25*i,-15.35,11.2,-90*i);for(let e of[-12.91,-18.34])Xi.push(Je("reed",i*7.14,.2,e,[1.5,1.33,1],-90*i));Xr(Ko,9.3*i,-9.75,11.4),Xr(Ko,5.425*i,-10.09,3.65,180),Nm(Ko,3.91*i,-9.63),Nm(Xi,14.72*i,-9.42),Xi.push(Je("reed",i*5.33,.2,-20.84,[1.04,1.32,1]))}for(let i of[-6.52,0,6.52])qr(Xi,-14.96,i,6.44,90);for(let[i,e]of[[-6.13,6.58],[.85,7.1],[7.05,5.12]])qr(Xi,14.96,i,e,-90);qr(Ko,9.58,-9.71,9.34);qr(Ko,-9.63,-9.71,9.4);Xr(Om,0,9.75,30,180);for(let i of[-10.43,0,10.43])qr(Om,i,9.71,i?8.86:11.8,180);Xr(Xi,0,-20.95,14.5);qr(Xi,0,-20.91,6.16);Qt("gate",0,-9.75,0,[...Wr.gate.map(i=>["lintel","portal","pearls"].includes(i.model)?{...i,scale:[1,bi/6.8,1]}:{...i,y:i.y+1.25}),Je("gala_drapes",0,0,-.105,[1,1.25,1])]);Qt("access",0,-9.11,0,Wr.access.filter(i=>["rope","@ao"].includes(i.model)));Qt("brand",0,9.33,180,[ti("SUGAR RACK",0,7.38,0,7.25,1.33,"brand"),ti("\u2726   \u751C \u9177 \u65F6 \u5C1A \u65D7 \u8230 \u9986   \u2726",0,6.55,0,4.12,.4,"text"),...Wr.brand.slice(3).map(i=>({...i,x:11.23,y:i.y+4.29}))]);Qt("cashier",-10.64,1.65,90,Wr.cashier.filter(i=>i.y<2),0,1.28);Qt("loungeSeat",0,-17.34,0,[Je("cloud",0,0,0,1.22)]);Qt("loungeSign",0,-20.55,0,[Je("ripple",0,.29,.04,1.22*1.24),Je("marquee",0,5.17,0,[.98,1.2,1]),ti("VIP \u5C0A\u4EAB\u533A",0,5.71,.045,3.55,.73,"title"),...[-1,1].flatMap(i=>[Je("jewel",i*2.39,5.71,.098,.34),Je("@spark",i*2.4,5.76,.2,.49),Je("jewel",i*1.62,3.75,.14,.26),Je("@spark",i*1.62,3.75,.24,.39)])]);Qt("vipCarpet",0,-15.2,0,[Je("carpet",0,0,0,[1.44,1,1.012])]);Qt("tea",0,-12.98,0,[Je("vip_tea_table",0,0,0,[1.24,.99,1.24]),Je("@ao",0,0,0,[3,3])],.04);for(let i of[-1,1])Qt("lamp"+i,i*1.04,-19.65,0,[Je("vip_lamp",0,0,0,1.22),Je("@ao",0,0,0,[1.85,1.85])]),Qt("seat"+i,i*1.66,-12.98,0,[Je("pouf",0,0,0,.74*1.24),Je("@ao",0,0,0,[1.87,1.87])],.04);Qt("vanityMirror",6.86,8.24,180,[Je("ripple",0,0,0,1.16*1.35),Je("@spark",.82,4.24,.18,.51)]);Qt("hallMirror",14.56,-5.96,-90,[Je("ripple",0,0,0,1.36*1.28),Je("@spark",-.89,4.18,.19,.42)]);var j1={tops_rack:[-13.53,-5.88,90,"island",1.3,"glass","TOPS"],outerwear_rack:[-13.53,.98,90,"island",1.3,"ice","OUTERWEAR"],dresses_rack:[-6.94,-8.11,0,"island",1.32,"lilac","DRESSES"],bottoms_rack:[-6.91,-3.77,0,"island",1.32,"glass","BOTTOMS"],tops_bin:[-3.83,.72,0,"bin",1],bottoms_bin:[3.83,.72,0,"bin",1],jewelry_case:[11.47,8.53,180,"case",1.36,"","GEM CLUB"],beauty_vanity:[2.23,8.53,180,"case",1.36,"","BEAUTY"],shoes_box:[-4.34,8.15,180,"shoes",1.35,"","SHOE CLUB"],mezzanine_rack:[-11.465,8.415,180,"island",1.32,"ice","TREND EDIT"],paid_corner:[9.05,-7.03,-9,"runway",1.28],vip_lounge:[0,-9.34,0,"portal",1],vip0:[-4.19,-18.62,32,"case",1.32,"","DREAM GOWNS"],vip1:[4.19,-18.62,-32,"case",1.32,"","PEARL BAR"],vip2:[-6.28,-13.2,90,"case",1.32,"","SHOE CLUB"],vip3:[6.28,-13.2,-90,"case",1.32,"","BEAUTY"]},Zo={island:[5,3.08,1.61],bin:[4.5,.9,2.45],case:Qn.couture.size,shoes:[5,4.32,1.6],runway:[6.64,4.3,2.51],portal:[6.8,6.99,.66]},Cn=[],jo=.265;function J1(i,e,t,n){for(let s=0;s<2;s++){let r=s?.956:1;i.push({...Je("island",0,s*n/2,0,[r*e/5,n/(2*jo),r*t/1.6]),baseOnly:!0})}}function Fm(i,e,t){let[n,s,r,o,c,a,l]=j1[i],u=t!=null,h=u?"vip_lounge":i,d=Zo[o].map(_=>_*c);if(Cn.push({x:n,y:0,z:s,yaw:r,size:d,station:h,id:i,wallIndex:t}),o==="portal")return;if(o==="island"||o==="runway"){let _=o==="runway",m=_?5.87:5.04;Tc.push(Je("halo",n,m,s,[_?2.44:1.44,(bi-m)/3.9,_?1.9:1.44],r))}if(o==="runway"){Qt(i,n,s,r,Wr.exclusive,0,c);return}let f=Qt(i,n,s,r,[Je("@ao",0,0,0,[Zo[o][0]*1.54,Zo[o][2]*2.1]),Je("@ao",0,0,0,[Zo[o][0]*1.36,Zo[o][2]*1.59])],0,c),g=(_,m,p,y,E,w={})=>f.push({...Je("@art",_,m,p,y),align:E,station:h,wallIndex:t,...w});if(o==="island"){f.push(Je("island"),Je("label",0,2.52));for(let _ of[1,-1]){let m=_===1?0:180;f.push(ti(l,0,2.896,_*.09,2.98,.245,"text",m),ti(e,0,2.683,_*.09,1.95,.188,"text",m));for(let p of[-.936,.936])f.push(Je("box_"+a,p,.293,_*.516,1,m),ti("\u2726  SUGAR  \u2726",p,.591,_*.807,.671,.136,"text",m))}for(let _=0;_<8;_++){let m=(_-3.5)*K1;for(let p of[1,-1])f.push(Je("hanger",m,2.166,p*.204,.92,p===1?0:180));g(m,2.257,.286+_%2*.052,1.32,"top",{rail:!0,maxWidth:.63})}f.push(Je("@spark",-1.74,2.358,.27,.5),Je("@spark",1.81,.86,.79,.33))}else if(o==="bin"){f.push(Je("luxe_quilted_bin"));for(let m of[1,-1])f.push(ti(e,0,.437,m*1.211,.932,.202,"text",m===1?0:180));[[-1.55,.08,-17],[-.94,-.4,24],[-.26,.31,-9],[.26,-.46,-23],[1.08,.23,17],[1.59,-.51,-13],[-.96,.61,19],[.51,.57,-18],[-1.59,-.61,-15],[.99,-.52,30],[1.59,.61,-12],[-1.61,.63,-12],[-.06,-.6,-30],[-.15,.64,12],[-.76,.07,-5],[1.56,.1,29]].forEach(([m,p,y],E)=>g(m,0,p,1,"pile",{tier:E<6?2:E<11?1:0,angle:y*(n<0?1:-1)})),f.push(Je("@spark",-1.62,.622,1.2,.185),Je("@spark",1.35,.265,1.2,.14))}else if(o==="shoes"){J1(f,5,1.6,.42),f.push({...Je("shelves",0,.42,0,[1.46,1.4,1.72]),postHeight:3.33},Je("label",0,3.518,-.39,[1.27,1.42,1]),ti(l,0,4.029,-.322,3.39,.418,"brand"),ti(e,0,3.718,-.322,2.01,.23,"text"));for(let _=0;_<12;_++)g((_%4-1.5)*1.012,.562+Math.floor(_/4)*1.007,.11,.893,"bottom",{maxWidth:.945})}else{let _=-Qn.couture.pivot[2];f.push(Je("couture",0,0,_),Je("vault",0,0,_),ti(l,0,3.49,_+.17,3.22,.504),ti(e,0,3.938,_+.17,2.28,.26),Je("@spark",-1.75,2.766,_+.89,.5),Je("@spark",1.212,1.336,_+.934,.335));for(let m=0;m<9;m++)g((m%3-1)*1.22,2.162-Math.floor(m/3)*.774,_+.659,.706,"bottom",{maxWidth:1.1})}}Ht.forEach((i,e)=>Fm(i,ii[e]));["VIP \u793C\u670D\u67B6","VIP \u73E0\u5B9D\u914D\u9970\u67B6","VIP \u978B\u5C65\u5C55\u67DC","VIP \u7F8E\u5986\u9970\u54C1\u67DC"].forEach((i,e)=>Fm("vip"+e,i,e));var Bm=[...new Set(Lh.flatMap(i=>i.content.map(e=>e.model)).filter(i=>!i.startsWith("@"))),"podium_top3","official_avatar_pink"];function Jo(i,{model:e,x:t,y:n=0,z:s,yaw:r=0,scale:o=1}){if(i.scale.set(...Array.isArray(o)?o:[o,o,o]),i.rotation.y=r*$i,i.position.set(t,n,s),Qn[e]&&!["ripple","balloon","pouf","hanger","shelves"].includes(e)){let c=new G().fromArray(Qn[e].pivot);i.position.add(c.multiply(i.scale).applyQuaternion(i.quaternion))}return i}var Yr={background:"#f9ded9",environment:{type:"proceduralStudio",mapping:"PMREM",intensity:.86,resolution:[1024,512]},hemisphere:{sky:"#fff5ef",ground:"#ffddeb",intensity:1.17},directional:[{color:"#fff1e4",intensity:1.02,position:[6,9,5],target:[0,0,0]},{color:"#e6e3ff",intensity:.59,position:[-9,4,6],target:[0,0,0]},{color:"#ffd3ce",intensity:.34,position:[0,1,-9],target:[0,0,0]}],point:{parent:"podium_top3",localPosition:[0,3.2981,.885],color:"#ffdf8a",intensity:0,distance:3.4,decay:2,pulse:{phases:["podium","result"],mean:4,amplitude:1.4,radiansPerMs:1/300}},emissive:{material:"lit",color:"#fff4e9",intensity:.81}};var{hall:Gm,vip:Nh,groups:Q1}=Ft,Qo=-Gm.depth/2,Vs={maxAbsX:Gm.width/2-.55,minZ:Qo-Nh.depth+.55,maxZ:-Qo-.55,vip:{x:Nh.x,gateZ:Qo+1.24,gateHalfWidth:2.32,innerHalfWidth:Nh.width/2-.55}},km=.39;function eb(){let i=(r,{x:o,z:c,yaw:a=0},l,u,h=0)=>({id:r,type:h?"roundedRectXZ":"rectXZ",x:o,z:c,y:0,yaw:a,width:l,depth:u,radius:h}),e={beauty_vanity:.21,jewelry_case:.21,vip0:.21,vip1:.21,tops_bin:.42,bottoms_bin:.42,shoes_box:.42,mezzanine_rack:.42,tops_rack:.42,outerwear_rack:.42,dresses_rack:.42,bottoms_rack:.42,vip2:.28,vip3:.28},t=Cn.filter(r=>r.id!=="vip_lounge").map(r=>i(r.id,r,r.size[0],r.size[2],e[r.id])),[n,,s]=ei.podium_top3.size;t.push(i("podium_top3",$r,n*$r.scale[0],s*$r.scale[2],.34));for(let r of Q1)for(let o of r.content){let c=["vip_tea_table","vip_lamp","pouf","column","podium"].includes(o.model);if(!c&&!["cloud","cash","ripple"].includes(o.model))continue;let a=r.yaw*$i,l=Math.cos(a),u=Math.sin(a),[h,,d]=(ei[o.model]??Qn[o.model]).size,f=(Array.isArray(o.scale)?o.scale[0]:o.scale)*r.scale,g=o.z*r.scale+(o.model==="cloud"?Qn.cloud.pivot[2]*f:0),_={x:r.x+l*o.x*r.scale+u*g,z:r.z-u*o.x*r.scale+l*g,yaw:r.yaw},m=o.model==="column"?r.id+"/"+o.x+"/"+o.z:r.id;t.push(i(m,_,h*f,(c?h:d)*f,c?h*f/2:o.model==="cloud"?.42:0))}return t}function zm({x:i,z:e,yaw:t,width:n,depth:s,size:r,radius:o=0}){let c=t*Math.PI/180,a=Math.cos(c),l=Math.sin(c),u=(n??r[0])/2-o,h=(s??r[2])/2-o;return(d,f)=>Math.hypot(Math.max(0,Math.abs((d-i)*a-(f-e)*l)-u),Math.max(0,Math.abs((d-i)*l+(f-e)*a)-h))-o}function Vm(){let i=Cn.map(zm),e=eb().map(l=>({...l,reach:Math.hypot(l.width,l.depth)/2+km,test:zm(l)}));function t(l,u,h,d=0){if(d!==0||!Number.isFinite(l+u)||u>Vs.maxZ||u<Vs.minZ||Math.abs(l)>Vs.maxAbsX)return!1;let f=Math.abs(l-Vs.vip.x);return u<Qo+.55&&(!h||f>(u>Qo-.86?Vs.vip.gateHalfWidth:Vs.vip.innerHalfWidth))||!h&&u<Vs.vip.gateZ&&f<3.78?!1:!e.some(g=>Math.abs(l-g.x)<g.reach&&Math.abs(u-g.z)<g.reach&&g.test(l,u)<km)}function n(l,u,h=0){let d=-1,f=2.26;return i.forEach((g,_)=>{if(Math.abs(Cn[_].y-h)>.38)return;let m=g(l,u);m<f&&(f=m,d=_)}),d}let s=(l,u,h=0)=>Math.min(11,n(l,u,h));function r(l,u,h,d){return t(u,h,d)?{x:u,y:0,z:h}:null}function o(l,u,h){let d=Math.max(1,Math.ceil(Math.hypot(l.x-u.x,l.z-u.z)*8)),f=l;for(let g=1;g<=d;g++)if(f=r(f,l.x+(u.x-l.x)*g/d,l.z+(u.z-l.z)*g/d,h),!f)return null;return f}let c=(l,u,h)=>{let d=o(l,u,h);return!!d&&Math.abs(d.y-(u.y??0))<.12};function a(l,u,h=!1){let d={...u,y:u.y??0};if(!t(d.x,d.z,h,d.y))return[];if(c(l,d,h))return[d];let f=[{...l,g:0,f:0}],g=new Map;for(;f.length;){let _=0;for(let p=1;p<f.length;p++)f[p].f<f[_].f&&(_=p);let m=f.splice(_,1)[0];if(Math.hypot(m.x-d.x,m.z-d.z)<.82&&c(m,d,h)){let p=[d];for(let y=m;y.from;y=y.from)c(y.from,p[0],h)||p.unshift({x:y.x,z:y.z,y:y.y});return p}for(let p=-.5;p<=.5;p+=.5)for(let y=-.5;y<=.5;y+=.5){if(!p&&!y)continue;let E=m.x+p,w=m.z+y,b=m.g+Math.hypot(p,y),M=Math.round(E*2)*200+Math.round(w*2);if((g.get(M)??1/0)<=b)continue;let x=o(m,{x:E,z:w},h);if(!x)continue;g.set(M,b);let S=Math.hypot(E-d.x,w-d.z);f.push({...x,g:b,f:b+S,from:m})}}return[]}return{clear:t,route:a,nearby:s,nearbyZone:n,line:c,step:r}}function Dh(i,e,t){return i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t}function Hm({avatar:i,scene:e,shadow:t,floorHeight:n}){i.name="official_avatar_pink",i.traverse(c=>{c.isMesh&&(c.material.envMap=e.environment,c.material.envMapIntensity=c.material.name==="dz_socks"?.24:.34)}),e.add(i);let s=["L","R"].map((c,a)=>({sign:a?-1:1,hand:i.getObjectByName("hand_"+c),leg:i.getObjectByName("leg_"+c),sock:i.getObjectByName("socks_"+c)})),r=i.children.filter(c=>!/^(socks|leg|hand)_/.test(c.name));t(i,0,0,0,1.28,.94,.46);for(let c of s)c.contact=t(i,c.sign*.14,.002,0,.52,.61,1);let o=0;return(c,a,l,u)=>{if(i.visible=!u,(i.position.x!==c.x||i.position.z!==c.z)&&i.position.set(c.x,n(c.x,c.z,c.y),c.z),i.rotation.y=c.angle,u)return;o+=a*c.walk*4.5;let h=Math.min(1,c.walk/2.8),d=.024*h*Math.cos(o)**2;for(let f of r)f.position.y=d;for(let{sign:f,hand:g,leg:_,sock:m,contact:p}of s){let y=f*h*Math.sin(o),E=.075*h*Math.max(0,f*Math.cos(o));m.position.z=_.position.z=.104*y,m.position.y=_.position.y=E,p.position.y=.008,p.position.z=m.position.z,p.material.opacity=1-E*7,g.position.y=.64+d,g.rotation.z=-f*(.32+.028*Math.sin(l*2.5)),g.rotation.x=.47*y}}}var tb=new Float64Array(1),QT=new Int32Array(tb.buffer);function Uh(i,e){if(e===ih)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===kr||e===Wo){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)r.push(c);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===kr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Wm(i){let e=new Map,t=new Map,n=i.clone();return Xm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),c=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=c.map(function(a){return t.get(a)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Xm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Xm(i.children[n],e.children[n],t)}var Ec=class extends pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Vh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Rc(t,ft.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Rc(t,ft.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new nd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Vi.extractUrlBase(e);o=Vi.resolveURL(l,this.path)}else o=Vi.extractUrlBase(e);this.manager.itemStart(e);let c=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},a=new Lr(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},c)}catch(u){c(u)}},n,c)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},c={},a=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===Km){try{o[ft.KHR_BINARY_GLTF]=new id(e)}catch(h){s&&s(h);return}r=JSON.parse(o[ft.KHR_BINARY_GLTF].content)}else r=JSON.parse(a.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new ud(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case ft.KHR_MATERIALS_UNLIT:o[h]=new zh;break;case ft.KHR_DRACO_MESH_COMPRESSION:o[h]=new sd(r,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:o[h]=new rd;break;case ft.KHR_MESH_QUANTIZATION:o[h]=new od;break;default:d.indexOf(h)>=0&&c[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(c),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function nb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Dt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},kh=class{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,a=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ye(16777215);a.color!==void 0&&u.setRGB(a.color[0],a.color[1],a.color[2],pn);let h=a.range!==void 0?a.range:0;switch(a.type){case"directional":l=new Ds(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ls(u),l.distance=h;break;case"spot":l=new No(u),l.distance=h,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,l.angle=a.spot.outerConeAngle,l.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return l.position.set(0,0,0),Mi(l,a),a.intensity!==void 0&&(l.intensity=a.intensity),l.name=t.createUniqueName(a.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],c=(r.extensions&&r.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(a){return n._getNodeRef(t.cache,c,a)})}},zh=class{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return Kt}extendParams(e,t,n){let s=[];e.color=new Ye(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],pn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ot))}return Promise.all(s)}},Gh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Vh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new tt(r,r)}return Promise.all(s)}},Hh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Wh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Xh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},$h=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ye(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],pn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ot)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},qh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Yh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ye().setRGB(r[0],r[1],r[2],pn),Promise.all(s)}},Zh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Kh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ye().setRGB(r[0],r[1],r[2],pn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ot)),Promise.all(s)}},jh=class{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Jh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Qh=class{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ed=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],c=s.images[o.source],a=n.textureLoader;if(c.uri){let l=n.options.manager.getHandler(c.uri);l!==null&&(a=l)}return n.loadTextureImage(e,o.source,a)}},td=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],c=s.images[o.source],a=n.textureLoader;if(c.uri){let l=n.options.manager.getHandler(c.uri);l!==null&&(a=l)}return n.loadTextureImage(e,o.source,a)}},Rc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(c){let a=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(c,a,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},nd=class{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==zn.TRIANGLES&&l.mode!==zn.TRIANGLE_STRIP&&l.mode!==zn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,c=[],a={};for(let l in o)c.push(this.parser.getDependency("accessor",o[l]).then(u=>(a[l]=u,a[l])));return c.length<1?null:(c.push(this.parser.createNodeMesh(e)),Promise.all(c).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let g of h){let _=new Qe,m=new G,p=new yn,y=new G(1,1,1),E=new Ui(g.geometry,g.material,d);for(let b=0;b<d;b++)a.TRANSLATION&&m.fromBufferAttribute(a.TRANSLATION,b),a.ROTATION&&p.fromBufferAttribute(a.ROTATION,b),a.SCALE&&y.fromBufferAttribute(a.SCALE,b),E.setMatrixAt(b,_.compose(m,p,y));let w=null;for(let b in a)if(b==="_COLOR_0"){let M=a[b];E.instanceColor=new Di(M.array,M.itemSize,M.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(w===null){let x=E.geometry;w=new tn,w.name=x.name;for(let S in x.attributes)w.setAttribute(S,x.attributes[S]);for(let S in x.morphAttributes)w.morphAttributes[S]=x.morphAttributes[S];x.index!==null&&w.setIndex(x.index),w.morphTargetsRelative=x.morphTargetsRelative;for(let S of x.groups)w.addGroup(S.start,S.count,S.materialIndex);x.boundingBox!==null&&(w.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(w.boundingSphere=x.boundingSphere.clone()),w.drawRange.start=x.drawRange.start,w.drawRange.count=x.drawRange.count,w.userData=Object.assign({},x.userData),E.geometry=w}let M=a[b];w.setAttribute(b,new Di(M.array,M.itemSize,M.normalized))}Nt.prototype.copy.call(E,g),this.parser.assignFinalMaterial(E),f.push(E)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Km="glTF",ea=12,$m={JSON:1313821514,BIN:5130562},id=class{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ea),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Km)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ea,r=new DataView(e,ea),o=0;for(;o<s;){let c=r.getUint32(o,!0);o+=4;let a=r.getUint32(o,!0);if(o+=4,a===$m.JSON){let l=new Uint8Array(e,ea+o,c);this.content=n.decode(l)}else if(a===$m.BIN){let l=ea+o;this.body=e.slice(l,l+c)}o+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},sd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,c={},a={},l={};for(let u in o){let h=ld[u]||u.toLowerCase();c[h]=o[u]}for(let u in e.attributes){let h=ld[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Zr[d.componentType];l[h]=f.name,a[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let _=f.attributes[g],m=a[g];m!==void 0&&(_.normalized=m)}h(f)},c,l,pn,d)})})}},rd=class{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},od=class{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}},Cc=class extends di{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=c*2,l=c*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*l,_=g-l,m=-2*f+3*d,p=f-d,y=1-m,E=p-d+h;for(let w=0;w!==c;w++){let b=o[_+w+c],M=o[_+w+a]*u,x=o[g+w+c],S=o[g+w]*u;r[w]=y*b+E*M+m*x+p*S}return r}},ib=new yn,ad=class extends Cc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return ib.fromArray(r).normalize().toArray(r),r}},zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Zr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},qm={9728:Pt,9729:Zt,9984:Fr,9985:Il,9986:Fo,9987:gi},Ym={33071:Dn,33648:xr,10497:li},Oh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ld={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},as={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},sb={CUBICSPLINE:void 0,LINEAR:Ts,STEP:ws},Fh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function rb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Fi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:kn})),i.DefaultMaterial}function Hs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Mi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ob(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],c=[],a=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;c.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;a.push(d)}}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(a)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function ab(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function lb(i){let e,t=i.extensions&&i.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Bh(t.attributes):e=i.indices+":"+Bh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Bh(i.targets[n]);return e}function Bh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function cd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function cb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ub=new Qe,ud=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new nb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let c=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(c)===!0;let a=c.match(/Version\/(\d+)/);s=n&&a?parseInt(a[1],10):-1,r=c.indexOf("Firefox")>-1,o=r?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Io(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Do(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Lr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let c={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Hs(r,c,s),Mi(c,s),Promise.all(n._invokeAll(function(a){return a.afterRoot&&a.afterRoot(c)})).then(function(){for(let a of c.scenes)a.updateMatrixWorld();e(c)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let c=0,a=o.length;c<a;c++)e[o[c]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,c)=>{let a=this.associations.get(o);a!=null&&this.associations.set(c,a);for(let[l,u]of o.children.entries())r(u,c.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Vi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Oh[s.type],c=Zr[s.componentType],a=s.normalized===!0,l=new c(s.count*o);return Promise.resolve(new Bt(l,o,a))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let c=o[0],a=Oh[s.type],l=Zr[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*a,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,m;if(f&&f!==h){let p=Math.floor(d/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,E=t.cache.get(y);E||(_=new l(c,p*f,s.count*f/u),E=new Es(_,f/u),t.cache.add(y,E)),m=new ts(E,a,d%f/u,g)}else c===null?_=new l(s.count*a):_=new l(c,d,s.count*a),m=new Bt(_,a,g);if(s.sparse!==void 0){let p=Oh.SCALAR,y=Zr[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,w=s.sparse.values.byteOffset||0,b=new y(o[1],E,s.sparse.count*p),M=new l(o[2],w,s.sparse.count*a);c!==null&&(m=new Bt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,S=b.length;x<S;x++){let C=b[x];if(m.setX(C,M[x*a]),a>=2&&m.setY(C,M[x*a+1]),a>=3&&m.setZ(C,M[x*a+2]),a>=4&&m.setW(C,M[x*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],c=this.textureLoader;if(o.uri){let a=n.manager.getHandler(o.uri);a!==null&&(c=a)}return this.loadTextureImage(e,r,c)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],c=r.images[t],a=(c.uri||c.bufferView)+":"+o.sampler;if(this.textureCache[a])return this.textureCache[a];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||c.name||"",u.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(u.name=c.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=qm[d.magFilter]||Zt,u.minFilter=qm[d.minFilter]||gi,u.wrapS=Ym[d.wrapS]||li,u.wrapT=Ym[d.wrapT]||li,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Pt&&u.minFilter!==Zt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[a]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],c=self.URL||self.webkitURL,a=o.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,g){t.parse(d,f,g)})});else{if(o.bufferView!==void 0)a=n.getDependency("bufferView",o.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:o.mimeType});return a=c.createObjectURL(f),a});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(a).then(function(d){return new Promise(function(f,g){let _=f;t.isImageBitmapLoader===!0&&(_=function(m){let p=new zt(m);p.needsUpdate=!0,f(p)}),t.load(Vi.resolveURL(d,r.path),_,void 0,g)})})}let h=u.then(function(d){return l===!0&&c.revokeObjectURL(a),Mi(d,o),d.userData.mimeType=o.mimeType||cb(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ft.KHR_TEXTURE_TRANSFORM]){let c=n.extensions!==void 0?n.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let a=r.associations.get(o);o=r.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(o,c),r.associations.set(o,a)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let c="PointsMaterial:"+n.uuid,a=this.cache.get(c);a||(a=new Ir,gn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,a.sizeAttenuation=!1,this.cache.add(c,a)),n=a}else if(e.isLine){let c="LineBasicMaterial:"+n.uuid,a=this.cache.get(c);a||(a=new Cr,gn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,this.cache.add(c,a)),n=a}if(s||r||o){let c="ClonedMaterial:"+n.uuid+":";s&&(c+="derivative-tangents:"),r&&(c+="vertex-colors:"),o&&(c+="flat-shading:");let a=this.cache.get(c);a||(a=n.clone(),r&&(a.vertexColors=!0),o&&(a.flatShading=!0),s&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(c,a),this.associations.set(a,this.associations.get(n))),n=a}e.material=n}getMaterialType(){return Fi}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,c={},a=r.extensions||{},l=[];if(a[ft.KHR_MATERIALS_UNLIT]){let h=s[ft.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(c,r,t))}else{let h=r.pbrMetallicRoughness||{};if(c.color=new Ye(1,1,1),c.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;c.color.setRGB(d[0],d[1],d[2],pn),c.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(c,"map",h.baseColorTexture,Ot)),c.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,c.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(c,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(c,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,c)})))}r.doubleSided===!0&&(c.side=nn);let u=r.alphaMode||Fh.OPAQUE;if(u===Fh.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,u===Fh.MASK&&(c.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Kt&&(l.push(t.assignTexture(c,"normalMap",r.normalTexture)),c.normalScale=new tt(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;c.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Kt&&(l.push(t.assignTexture(c,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Kt){let h=r.emissiveFactor;c.emissive=new Ye().setRGB(h[0],h[1],h[2],pn)}return r.emissiveTexture!==void 0&&o!==Kt&&l.push(t.assignTexture(c,"emissiveMap",r.emissiveTexture,Ot)),Promise.all(l).then(function(){let h=new o(c);return r.name&&(h.name=r.name),Mi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Hs(s,h,r),h})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(c){return n[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(a){return Zm(a,c,t)})}let o=[];for(let c=0,a=e.length;c<a;c++){let l=e[c],u=lb(l),h=s[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Zm(new tn,l,t),l.mode===zn.TRIANGLE_STRIP?d=d.then(f=>Uh(f,Wo)):l.mode===zn.TRIANGLE_FAN&&(d=d.then(f=>Uh(f,kr))),s[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,c=[];for(let a=0,l=o.length;a<l;a++){let u=o[a].material===void 0?rb(this.cache):this.getDependency("material",o[a].material);c.push(u)}return c.push(t.loadGeometries(o)),Promise.all(c).then(async function(a){let l=a.slice(0,a.length-1),u=a[a.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let _=u[f],m=o[f],p,y=l[f];if(m.mode===zn.TRIANGLES||m.mode===zn.TRIANGLE_STRIP||m.mode===zn.TRIANGLE_FAN||m.mode===void 0){let E=r.isSkinnedMesh===!0,w=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");E&&w===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=E&&w?new vo(_,y):new Rt(_,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===zn.LINES)p=new Mo(_,y);else if(m.mode===zn.LINE_STRIP)p=new Cs(_,y);else if(m.mode===zn.LINE_LOOP)p=new So(_,y);else if(m.mode===zn.POINTS)p=new wo(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&ab(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Mi(p,r),m.extensions&&Hs(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Hs(s,h[0],r),h[0];let d=new An;r.extensions&&Hs(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yt(Wi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ns(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Mi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,c=[],a=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){c.push(h);let d=new Qe;r!==null&&d.fromArray(r.array,l*16),a.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new bo(c,a)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],c=[],a=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],_=f.target,m=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),c.push(this.getDependency("accessor",p)),a.push(this.getDependency("accessor",y)),l.push(g),u.push(_))}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(a),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],_=h[3],m=h[4],p=[];for(let E=0,w=d.length;E<w;E++){let b=d[E],M=f[E],x=g[E],S=_[E],C=m[E];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let A=n._createAnimationTracks(b,M,x,S,C);if(A)for(let L=0;L<A.length;L++)p.push(A[L])}let y=new Pr(r,void 0,p);return Mi(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(c){if(c.isMesh)for(let a=0,l=s.weights.length;a<l;a++)c.morphTargetInfluences[a]=s.weights[a]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],c=s.children||[];for(let l=0,u=c.length;l<u;l++)o.push(n.getDependency("node",c[l]));let a=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),a]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,ub)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,g=h[0];u.pivot=new G().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",c=[],a=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return a&&c.push(a),r.camera!==void 0&&c.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){c.push(l)}),this.nodeCache[e]=Promise.all(c).then(function(l){let u;if(r.isBone===!0?u=new Rr:l.length>1?u=new An:l.length===1?u=l[0]:u=new Nt,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Mi(u,r),r.extensions&&Hs(n,u,r),r.matrix!==void 0){let h=new Qe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new An;n.name&&(r.name=s.createUniqueName(n.name)),Mi(r,n),n.extensions&&Hs(t,r,n);let o=n.nodes||[],c=[];for(let a=0,l=o.length;a<l;a++)c.push(s.getDependency("node",o[a]));return Promise.all(c).then(function(a){for(let u=0,h=a.length;u<h;u++){let d=a[u];d.parent!==null?r.add(Wm(d)):r.add(d)}let l=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof gn||d instanceof zt)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],c=e.name?e.name:e.uuid,a=[];function l(f){f.morphTargetInfluences&&a.push(f.name?f.name:f.uuid)}as[r.path]===as.weights?(l(e),e.isGroup&&e.children.forEach(l)):a.push(c);let u;switch(as[r.path]){case as.weights:u=ki;break;case as.rotation:u=fi;break;case as.translation:case as.scale:u=Gi;break;default:switch(n.itemSize){case 1:u=ki;break;case 2:case 3:default:u=Gi;break}break}let h=s.interpolation!==void 0?sb[s.interpolation]:Ts,d=this._getArrayFromAccessor(n);for(let f=0,g=a.length;f<g;f++){let _=new u(a[f]+"."+as[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=cd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof fi?ad:Cc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function hb(i,e,t){let n=e.attributes,s=new En;if(n.POSITION!==void 0){let c=t.json.accessors[n.POSITION],a=c.min,l=c.max;if(a!==void 0&&l!==void 0){if(s.set(new G(a[0],a[1],a[2]),new G(l[0],l[1],l[2])),c.normalized){let u=cd(Zr[c.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let c=new G,a=new G;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(a.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),a.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),a.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=cd(Zr[d.componentType]);a.multiplyScalar(_)}c.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(c)}i.boundingBox=s;let o=new vn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Zm(i,e,t){let n=e.attributes,s=[];function r(o,c){return t.getDependency("accessor",o).then(function(a){i.setAttribute(c,a)})}for(let o in n){let c=ld[o]||o.toLowerCase();c in i.attributes||s.push(r(n[o],c))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(c){i.setIndex(c)});s.push(o)}return dt.workingColorSpace!==pn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),Mi(i,e),hb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ob(i,e.targets,t):i})}var ta=class i extends Rt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new Ye(t.color):new Ye(8355711),r=t.textureWidth||512,o=t.textureHeight||512,c=t.clipBias||0,a=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new fn,h=new G,d=new G,f=new G,g=new Qe,_=new G(0,0,-1),m=new _t,p=new G,y=new G,E=new _t,w=new Qe,b=new mn(r,o,{samples:l,type:Rn}),M=new Bn({name:a.name!==void 0?a.name:"unspecified",uniforms:gc.clone(a.uniforms),fragmentShader:a.fragmentShader,vertexShader:a.vertexShader});M.uniforms.tDiffuse.value=b.texture,M.uniforms.color.value=s,M.uniforms.textureMatrix.value=w,this.material=M,this.onBeforeRender=function(x,S,C){let A=this.getReflectionCamera(C);if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(C.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(d,f),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(d),g.extractRotation(C.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(f),y.subVectors(d,_),y.reflect(h).negate(),y.add(d),A.position.copy(p),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(h),A.lookAt(y),A.far=C.far,A.updateMatrixWorld(),A.projectionMatrix.copy(C.projectionMatrix),A.projectionMatrix.elements[8]*=-1,A.projectionMatrix.elements[12]*=-1,w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(A.projectionMatrix),w.multiply(A.matrixWorldInverse),w.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(A.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let O=A.projectionMatrix;A.isOrthographicCamera?(E.x=(Math.sign(m.x)+O.elements[8])/O.elements[0],E.y=(Math.sign(m.y)+O.elements[9])/O.elements[5],E.z=-C.far,E.w=1):(E.x=(Math.sign(m.x)+O.elements[8])/O.elements[0],E.y=(Math.sign(m.y)+O.elements[9])/O.elements[5],E.z=-1,E.w=(1+O.elements[10])/O.elements[14]),m.multiplyScalar(2/m.dot(E)),O.elements[2]=m.x,O.elements[6]=m.y,A.isOrthographicCamera?(O.elements[10]=m.z-c,O.elements[14]=m.w-1):(O.elements[10]=m.z+1-c,O.elements[14]=m.w),n.visible=!1;let N=x.getRenderTarget(),H=x.xr.enabled,J=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(b),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(S,A),x.xr.enabled=H,x.shadowMap.autoUpdate=J,x.setRenderTarget(N);let Y=C.viewport;Y!==void 0&&x.state.viewport(Y),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=()=>{super.dispose(),b.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let S=this._reflectionCameras.get(x);return S===void 0&&(S=x.clone(),this._reflectionCameras.set(x,S)),S}}};ta.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var db=Ft.groups.filter(i=>i.content.some(e=>e.model==="@art")),fb=i=>["tops","outerwear","dresses","skirts","pants"].includes(i.category),pb={tops_bin:["sp35_04_01","rr37_07","sp49_01_01","g117","sp49_10_01","g122","sp26_05_02","sp51_23_02","sp51_19_01","sp54_01_01","sp51_20_01","g36"],bottoms_bin:["sp43_15_02","g221","g234","g43","sp51_12_02","sp36_05_03","g278","sp51_21_02","sp43_01_03","g250","sp03_04_02","sp51_17_02"],vip2:["g290","g286","sp35_06_07","g295","sp43_12_04","sp39_06_05","rr56_06","sp43_11_03","sp58_05_03"]};function jm(i,e){let[,,t,n]=i.thumbBounds??[0,0,256,256],s=Math.min(t,n)/Math.max(t,n);return/珍珠|蕾丝|水晶|蝴蝶结|缎|玫瑰|樱粉|蔷薇|钻/.test(i.name)&&(s+=1.5),/粉|红|紫|蓝|银/.test(i.name)&&(s+=.5),e===0&&i.category==="dresses"&&(s+=6),e===1&&["bags","jewelry"].includes(i.category)&&(s+=3),e===3&&/发箍|发夹|头花|美妆|香水/.test(i.name)&&(s+=2),i.station==="dresses_rack"&&i.category==="dresses"&&(s+=4),s}function Jm(i,e){let t=new Set(Object.values(e).flat()),n={};for(let{id:s,content:r}of db){let o=r.filter(g=>g.model==="@art"),c=o[0].wallIndex,a=c==null?s:"vip_lounge",l=c==null?e[s]:Ma(i,e.vip_lounge,c),u=g=>s!=="mezzanine_rack"||fb(g),h=l.filter(g=>u(i.items.get(g))).slice(0,o.length),d=i.garments.filter(g=>g.station===a&&u(g)&&(c==null||c===Zc(g)));d.sort((g,_)=>jm(_,c)-jm(g,c));for(let g of pb[s]??[]){if(h.length>=o.length)break;t.has(g)||!d.some(_=>_.id===g)||(h.push(g),t.add(g))}let f=g=>{let _=g.filter(m=>!t.has(m.id));for(;h.length<o.length&&_.length;){let m=i.items.get(h.at(-1)),p=_.findIndex(w=>w.color!==(m==null?void 0:m.color)&&w.category!==(m==null?void 0:m.category)),y=_.findIndex(w=>w.color!==(m==null?void 0:m.color)),[E]=_.splice(p>=0?p:Math.max(0,y),1);h.push(E.id),t.add(E.id)}};if(f(d),c!=null&&h.length<o.length&&f(i.garments.filter(g=>g.vipOnly)),h.length<o.length){let g=d.length?d:i.garments.filter(_=>_.vipOnly===(c!=null));for(let _=0;h.length<o.length;_++)h.push(g[_%g.length].id)}n[s]=h}return n}var na=new G;function Gn(i,e,t,n,s,r){let o=2*Math.PI*s/4,c=Math.max(r-2*s,0),a=Math.PI/4;na.copy(e),na[n]=0,na.normalize();let l=.5*o/(o+c),u=1-na.angleTo(i)/a;return Math.sign(na[t])===1?u*l:c/(o+c)+l+l*(1-u)}var Ic=class i extends hi{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;let a=new G,l=new G,u=new G(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,_=new G,m=.5/o;for(let p=0,y=0;p<h.length;p+=3,y+=2)switch(a.fromArray(h,p),l.copy(a),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[p+0]=u.x*Math.sign(a.x)+l.x*r,h[p+1]=u.y*Math.sign(a.y)+l.y*r,h[p+2]=u.z*Math.sign(a.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[y+0]=Gn(_,l,"z","y",r,n),f[y+1]=1-Gn(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),f[y+0]=1-Gn(_,l,"z","y",r,n),f[y+1]=1-Gn(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),f[y+0]=1-Gn(_,l,"x","z",r,e),f[y+1]=Gn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),f[y+0]=1-Gn(_,l,"x","z",r,e),f[y+1]=1-Gn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),f[y+0]=1-Gn(_,l,"x","y",r,e),f[y+1]=1-Gn(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),f[y+0]=Gn(_,l,"x","y",r,e),f[y+1]=1-Gn(_,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var mb=new Ic(.406,.118,.432,2,.037);function Qm(i,e){let t=(e<4?-1:1)*.936+(e%4-1.5)*.416,n=new Fi({roughness:.85,metalness:0}),s=new Ui(mb,n,10);s.name="folded";let r=new Nt;for(let o=0;o<10;o++)r.position.set(t,.409+o%5*.111,o<5?.511:-.511),r.rotation.y=Math.sin(e*9+o*1.52)*.061,r.updateMatrix(),s.setMatrixAt(o,r.matrix),s.setColorAt(o,new Ye().setScalar(.55+.095*(o%5)));return i.add(s),s}function e0(i,e){return e(128,128,(t,n,s)=>{t.drawImage(i,0,0,n,s);let r=t.getImageData(0,0,n,s).data,o=0,c=0,a=0,l=0;for(let h=0;h<r.length;h+=16)r[h+3]>192&&(o+=r[h],c+=r[h+1],a+=r[h+2],l++);t.fillStyle=l?"rgb("+[o/l,c/l,a/l].map(Math.round).join(",")+")":"#ecc4cf",t.fillRect(0,0,n,s);let u=i.width;t.drawImage(i,.27*u,.3*u,.46*u,.4*u,0,0,n,s)})}function t0(i,e){var c;let t=document.createElement("canvas");t.width=900,t.height=490;let n=t.getContext("2d",{willReadFrequently:!0});for(let{p:a,edge:l,x:u,z:h,angle:d,tier:f,i:g,current:_}of i){let m=a.material.map.image,[p,y,E,w]=e.items.get(_).thumbBounds,b=d*Math.PI/180,M=Math.cos(b),x=Math.sin(b),S=Math.min(1.47/Math.max(E,w),(f===2?1:1.19)/Math.min(E,w)),C=E*S,A=w*S,L=a.geometry,O=L.attributes.position,N=L.attributes.uv,H=new Float32Array(O.count*3),J=n.getImageData(0,0,900,490).data,Y=L.parameters.widthSegments+1;for(let se=0;se<O.count;se++){let $=se%Y/(Y-1),ie=Math.floor(se/Y)/(Y-1),F=($-.5)*C,te=(ie-.5)*A,fe=u+M*F-x*te,W=h+x*F+M*te,de=(Ee,qe)=>Math.abs(Ee)<qe?Ee:Math.sign(Ee)*(qe+.13*Math.tanh((Math.abs(Ee)-qe)/.13));fe=de(fe,1.94),W=de(W,.96);let B=Math.max(Math.abs(fe)/2.03,Math.abs(W)/1.055),D=.009*Math.sin(17*fe+Math.sin(10*W))+.007*Math.cos(15*W-4*fe),Q=Math.sin(Math.PI*$)*Math.sin(Math.PI*ie),me=.002*Math.sin(21*F+Math.sin(9*te)+g),Se=g-(f===2?0:f===1?6:11),_e=.737+.036*(1-B*B)+f*.044+.02-.007*Se+D+me;O.setXYZ(se,fe,Math.min(.899,_e),W),N.setXY(se,(p+E*$)/256,1-(y+w*ie)/256);let ze=J[4*(Math.round(245+W*200)*900+Math.round(450+fe*200))+3]/255,Ce=(.936+D*6.2+.068*Q+me*20)*(1-.62*ze);H.set([Ce,Ce,Ce],3*se)}L.setAttribute("color",new Bt(H,3)),O.needsUpdate=N.needsUpdate=!0,L.computeBoundingSphere(),L.computeBoundingBox(),l.material.map=a.material.map,n.save(),n.translate(451+u*200,249+h*200),n.rotate(b),n.filter="blur(5px)";let X=m.width/256;n.drawImage(m,p*X,y*X,E*X,w*X,-C*100,-A*100,C*200,A*200),n.restore()}n.globalCompositeOperation="destination-in",n.beginPath(),n.roundRect(43,43,814,404,54),n.fill();let{p:s}=i[0],r=s.parent,o=r.getObjectByName("pileShade");o||(o=new Rt(new Fn(4.5,2.45),new Kt({color:2296089,transparent:!0,opacity:.77,depthWrite:!1})),o.name="pileShade",o.rotation.x=-Math.PI/2,o.position.y=.637,r.add(o)),(c=o.material.map)==null||c.dispose(),o.material.map=new Is(t)}function n0(i){let e=new Fn(1,1,40,40),t=new Kt({vertexColors:!0,side:nn,alphaTest:.24}),n=new Rt(e,t),s=new Rt(e,t.clone());return s.material.color.set("#b7828f"),s.position.y=-.005,i.add(n,s),{p:n,edge:s}}var gb=["1st","2nd","3rd"],ia=[[0,0,3.12,8,0],[.72,0,2.91,6.45,0],[1.32,3.06,2.14,2.8,0],[2.04,3.06,2.14,2.8,0],[2.8,-3.06,2.3,2.86,0],[3.53,-3.06,2.3,2.86,0],[4.15,0,3.02,3.32,0],[4.84,0,3.02,3.32,0],[5.32,0,2.91,6.66,0],[5.54,0,2.91,6.66,0],[_s,0,2.91,7.41,377]],hd=(i,e,t)=>Wi.smoothstep(i,e,t);function i0({model:i,scene:e,camera:t,paint:n,plane:s,shadow:r,glint:o,state:c}){let a=Jo(i,$r);a.name="podium_top3",e.add(a);let{unit:l,stepLift:u,offset:h}=ei.podium_top3,d=h[2];r(a,0,0,0,12*l,4.6*l,1);let f=n(1024,512,E=>{E.scale(1,.5);for(let w of[447,469,482])E.beginPath(),E.arc(512,512,w,0,Math.PI*2),E.strokeStyle=w===469?"#fffde7":"#e29748",E.lineWidth=w===469?7:2,E.shadowColor="#ffae39",E.shadowBlur=18,E.stroke()});s(a,f,10.95*l,4.7*l,0,.015,.1).rotation.x=-Math.PI/2;function g(E,w){return n(1024,186,(b,M,x)=>{let S=[["#fff8b1","#ffc458","#a54510"],["#fff","#f1dcee","#936492"],["#fff1cb","#ffa484","#ad434b"]][E],C=b.createLinearGradient(0,0,0,x);for(let[A,L]of[1,0,1,2].entries())C.addColorStop(A/3,S[L]);b.fillStyle=C,b.beginPath(),b.roundRect(6,6,M-12,x-12,80),b.fill(),b.lineWidth=10,b.strokeStyle=S[2],b.stroke(),b.fillStyle=E?"#71334a":"#772c23",b.textBaseline="middle",b.textAlign="center",b.font="bold 100px Arial,Microsoft YaHei",b.fillText(gb[E]+" \xB7 "+w,M/2,x*.53,680);for(let A of[-1,1]){b.save(),b.translate(M/2+A*354,92),b.scale(A,1),b.fillStyle=S[2],b.strokeStyle=S[2],b.lineWidth=5,b.beginPath(),b.moveTo(-4,56),b.quadraticCurveTo(85,53,96,-49),b.stroke();for(let L=0;L<6;L++){let O=L/6,N=174*O-74*O*O,H=56-6*O-99*O*O;b.save(),b.translate(N,H),b.rotate(-O*1.5);for(let J of[-1,1])b.beginPath(),b.ellipse(12,J*11,6.5,16,J*-.73,0,7),b.fill();b.restore()}b.font="bold 56px Arial",b.fillText("\u2605",20,-16),b.restore()}})}let _=[[0,3,1.62,4.05],[-3.06,2.4,1.23,2.62],[3.06,2.4,1.08,1.16]].map(([E,w,b,M],x)=>{E*=l,w*=l,b=(b+u)*l;let S=b+w/2,C=s(a,null,w,w,E,S,.262*l-d,{transparent:!1,depthWrite:!0}),A=n(768,768,N=>{let H=N.createRadialGradient(384,380,40,384,380,539);H.addColorStop(0,"#fffefa"),H.addColorStop(1,"#ffcdc1"),N.fillStyle=H,N.fillRect(0,0,768,768),N.strokeStyle="#d79757",N.lineWidth=5,N.strokeRect(23,23,722,722),N.textAlign="center",N.font="bold 131px Georgia",N.fillStyle="#bf7435",N.fillText("\u2726  "+(x+1)+"  \u2726",384,246),N.font="bold 300px Georgia",N.fillText("?",384,579)}),L=s(a,A,w,w,E,S,.265*l-d,{transparent:!1,depthWrite:!0}),O=s(a,null,w*.88,w*.16,E,b-.039*l,.605*l-d,{alphaTest:.15});O.renderOrder=4;for(let N of[-1,1])o(a,E+N*(w*.5+.1*l),S+w*.5-.085*l,.35*l-d,.42*l);return{board:C,label:O,cover:L,start:M,i:x}}),m=0;async function p(E){var x,S;let w=++m,b=new Set(E.flatMap(C=>C.board.layers.map(A=>A.id))),M=new Map(await Promise.all([...b].map(async C=>[C,await fa(C,!0)])));if(w===m)for(let{board:C,label:A,i:L}of _){let O=E[L];(x=C.material.map)==null||x.dispose(),C.material.map=n(1080,1080,(N,H,J)=>Fd(N,H,J,O.board,M)),(S=A.material.map)==null||S.dispose(),A.material.map=g(L,O.name),C.material.needsUpdate=A.material.needsUpdate=!0}}function y(E=_s,w=!1){let b=ia.findIndex(C=>C[0]>=E),M=ia[b<0?ia.length-1:Math.max(1,b)],x=ia[ia.indexOf(M)-1],S=hd(E,x[0],M[0]);if(w){let[C,A,L,O,N]=x.map((J,Y)=>Wi.lerp(J,M[Y],S)),H=a.localToWorld(new G(A*l,(L+u)*l,0));t.position.copy(a.localToWorld(new G(A*l,(L+u+.14)*l,O*l*a.scale.y/a.scale.z))),t.setViewOffset(1920,1080,N,0,1920,1080),t.lookAt(H),t.updateMatrixWorld()}for(let{board:C,label:A,cover:L,start:O}of _){let N=hd(E,O,O+.39);L.visible=N<.5,C.visible=!L.visible;let H=Math.PI*N;L.rotation.y=H,C.rotation.y=H-Math.PI,C.position.z=L.position.z=.267*l-d+Math.sin(H)*C.geometry.parameters.width*.502,A.visible=N>.57,A.scale.setScalar(hd(E,O+.21,O+.47))}}return y(),{frame:a,displays:_,present:y,displayChampion:p,board:_[0].board}}var dd=globalThis.SR_PACK;async function xb(i,e){if(!dd)return(await i.loadAsync("assets/models/"+e+".glb")).scene;let t=Uint8Array.fromBase64?Uint8Array.fromBase64(dd.models[e]):new Uint8Array(await(await fetch("data:application/octet-stream;base64,"+dd.models[e])).arrayBuffer()),n=new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"));return(await i.parseAsync(await new Response(n).arrayBuffer(),"")).scene}function _b(i){let e=i.clone();for(let t of[...e.children]){let n=t.geometry;if(n.boundingBox.max.y<=jo+1e-5)continue;if(n.boundingBox.min.y>=jo){t.removeFromParent();continue}let s=n.toNonIndexed(),r=[],o=s.attributes.position;for(let a=0;a<o.count;a+=3)Math.max(o.getY(a),o.getY(a+1),o.getY(a+2))<jo-1e-5&&r.push(a,a+1,a+2);let c=new tn;for(let[a,l]of Object.entries(s.attributes)){let u=new Float32Array(r.length*l.itemSize);r.forEach((h,d)=>{let f=h*l.itemSize;u.set(l.array.subarray(f,f+l.itemSize),d*l.itemSize)}),c.setAttribute(a,new Bt(u,l.itemSize))}t.geometry=c,s.dispose()}return e}async function s0(i,e){performance.mark("showroom");let t=new Ec,n={},s=Bm,r=Promise.all(s.map(async q=>n[q]=await xb(t,q))),o=362;function c(){return o=o*16807%2147483647,o/2147483647}function a(q,ye,De){let z=document.createElement("canvas");z.width=q,z.height=ye;let P=z.getContext("2d");De(P,q,ye);let K=new Is(z);return K.colorSpace=Ot,K.anisotropy=8,K}function l(q){let[ye,De]=Yr.environment.resolution,z=new Float32Array(ye*De*4);for(let he=0;he<De;he++)for(let j=0;j<ye;j++){let pe=j/ye,V=he/De,Re=.16+.31*Math.abs(V-.5);V>.53&&(Re=.89),V>.44&&V<.5&&(Re=.018),V>.54&&V<.85&&pe*7%1<.32&&(Re=3.6),V>.22&&V<.48&&pe*11%1<.23&&(Re=1.45),(V>.68&&V<.69||V>.41&&V<.42||pe*6%1<.025)&&(Re=5);let xe=Math.sin(pe*19);z.set([Re*(1+.21*xe),Re*.91,Re*(1-.23*xe),1],4*(he*ye+j))}let P=new is(z,ye,De,Sn,rn);P.mapping=ks,P.needsUpdate=!0;let K=new Gr(q),I=K.fromEquirectangular(P).texture;return P.dispose(),K.dispose(),I}performance.mark("models-start");let u=new bc({antialias:!0,powerPreference:"high-performance"});u.setSize(1920,1080),i.prepend(u.domElement);let h=new yo,d=new Yt(66,16/9,.04,125);h.background=new Ye(Yr.background),h.environment=l(u),h.environmentIntensity=Yr.environment.intensity,performance.mark("lights");let{hemisphere:f,point:g,emissive:_}=Yr;h.add(new Po(f.sky,f.ground,f.intensity));for(let{color:q,intensity:ye,position:De,target:z}of Yr.directional){let P=new Ds(q,ye);P.position.fromArray(De),P.target.position.fromArray(z),h.add(P,P.target)}let m=a(256,256,q=>{let ye=q.createRadialGradient(128,128,0,128,128,128);ye.addColorStop(0,"#67344aa8"),ye.addColorStop(.6,"#71304875"),ye.addColorStop(1,"#a1435900"),q.fillStyle=ye,q.fillRect(0,0,256,256)});function p(q,ye,De,z,P,K,I,he={}){let j=new Rt(new Fn(De,z),new Kt({map:ye,transparent:!0,side:kn,depthWrite:!1,...he}));return j.position.set(P,K,I),q.add(j),j}function y(q,ye,De,z,P,K,I=.56){let he=p(q,m,P,K,ye,De+.006,z,{opacity:I});return he.rotation.x=-Math.PI/2,he.renderOrder=2,he}let E=a(256,256,q=>{let ye=q.createRadialGradient(128,128,0,128,128,128);ye.addColorStop(0,"#fff7f3"),ye.addColorStop(.23,"#ffd4dfbb"),ye.addColorStop(1,"#ff9abb00"),q.fillStyle=ye,q.fillRect(0,0,256,256)}),w=a(256,256,q=>{q.globalAlpha=.12,q.drawImage(E.image,0,0),q.globalAlpha=1,q.fillStyle="white",q.beginPath(),q.moveTo(128,0);for(let[ye,De]of[[256,128],[128,256],[0,128],[128,0]])q.quadraticCurveTo(128,128,ye,De);q.fill(),q.beginPath(),q.moveTo(128,0),q.bezierCurveTo(136,114,142,120,246,128),q.bezierCurveTo(142,136,136,142,128,256),q.bezierCurveTo(120,142,114,136,10,128),q.bezierCurveTo(114,120,120,114,128,0),q.fill()});function b(q,ye,De,z,P){let K=new Er(new Rs({map:w,depthWrite:!1,blending:Fs}));K.position.set(ye,De,z),K.scale.setScalar(P*.8),K.renderOrder=10,q.add(K)}function M(q,ye,De,z){let P=q.createLinearGradient(0,ye,0,ye+De);return z.forEach((K,I)=>P.addColorStop(I/(z.length-1),K)),P}function x(q,ye,De,z,P,K,I){q.save(),q.translate(ye,De),q.scale(z,P);let he=q.createRadialGradient(0,0,0,0,0,1);he.addColorStop(0,K),he.addColorStop(1,K+"00"),q.globalAlpha=I,q.fillStyle=he,q.fillRect(-1,-1,2,2),q.restore()}let S=new Map;function C(q,ye){return S.has(q)||S.set(q,ye()),S.get(q)}let A=(q,ye)=>ye?A(ye,q%ye):q,L=(q,ye,De,z)=>JSON.stringify([q,ye,De,z]);function O(q,ye,De,z){let P=Math.round(ye*1e3),K=Math.round(De*1e3),I=A(P,K),he=Math.ceil((ye>3?1024:512)*I/P);return C(L(q,ye,De,z),()=>a(P/I*he,K/I*he,(j,pe,V)=>{if(j.textAlign="center",j.textBaseline="middle",z==="price"){j.fillStyle="#963656",j.font="1000 "+V*.536+"px Arial",j.fillText(q,pe*.613,V*.378),j.save(),j.translate(pe*.228,V*.33),j.scale(V*.19,V*.19);let Z=j.createRadialGradient(.34,-.45,.04,0,0,1);["#fffef5","#ffdfa2","#db994e","#9a501e","#ffda8a"].forEach((ge,ce)=>Z.addColorStop([0,.4,.72,.91,1][ce],ge)),j.fillStyle=Z,j.beginPath(),j.arc(0,0,1,0,2*Math.PI),j.fill(),j.restore(),j.fillStyle="#ce6f50",j.font="900 "+V*.177+"px Arial, Microsoft YaHei",j.fillText("\u9650\u65F6\u5178\u85CF / LIMITED",pe*.5,V*.826);return}let Re=z==="brand",xe=z==="title",Ue=Z=>(Re?"italic 1000 ":xe?"900 ":"bold ")+Z+"px "+(Re?"Arial Black, ":"")+"Arial, Microsoft YaHei",R=V*.8;j.font=Ue(R);let v=R*Math.min(1,pe*.917/j.measureText(q).width);if(j.font=Ue(v),j.translate(pe/2,V*.532),Re||xe){let Z=M(j,-V*.312,V*.627,Re?["#bd4976","#ffc7d5","#ffc3d2","#af305c","#e7578c","#ffb6ce"]:["#98421a","#e79876","#e67972","#8e3348","#ca583e","#edaa6e"]);j.lineJoin="round",j.lineWidth=V*.079,j.strokeStyle="#fffaf4",j.shadowColor="#7f2449",j.shadowOffsetY=V*.06,j.shadowBlur=V*.064,j.strokeText(q,0,0),j.shadowColor="transparent",j.fillStyle=Re?"#882948":"#994637",j.fillText(q,0,V*.034),j.fillStyle=Z}else j.fillStyle=z==="white"?"#fffbee":"#91395a",z==="white"&&(j.shadowColor="#aa4c5a",j.shadowBlur=9,j.shadowOffsetY=6);j.fillText(q,0,0)}))}let N={};for(let q of["ceiling","wall","niche","tuft","rug","hall","vip"]){let ye=q==="hall"||q==="vip",De=ye?q==="vip"?1024:2048:1024;N[q]=a(De,De,(z,P,K)=>{if(ye){let I=q==="vip";z.fillStyle=I?"#f5dcc7":"#eacfd7",z.fillRect(0,0,P,K),x(z,P*.5,K*.5,P*.54,K*.65,"#fffcf5",.84);for(let he=0;he<(I?200:36e3);he++){let j=c()*P,pe=c()*K,V=.7+6.2*c()**4;z.fillStyle=["#b59fbb","#bc7c5b","#f3a5ac","#fff","#fff7ed","#dfb16a","#a2647c"][he%7],z.globalAlpha=.28+c()*.58,z.beginPath();for(let Re=0;Re<5;Re++){let xe=Re*1.257;z.lineTo(j+V*Math.cos(xe)*c(),pe+1.39*V*Math.sin(xe)*c())}z.fill()}if(z.globalAlpha=1,I){for(let he=0;he<340;he++){let j=P*c(),pe=K*c();z.beginPath(),z.moveTo(j,pe);for(let V=0;V<93;V++)j+=c()*6-1,pe+=c()*10-2,z.lineTo(j,pe);z.strokeStyle=he%2?"#9958411c":"#ffffff62",z.lineWidth=c()*4,z.stroke()}z.translate(P/2,K/2),z.scale(P/Ft.vip.width,K/Ft.vip.depth),z.rotate(.7854);for(let he=-10;he<=10;he++)for(let j=-10;j<=10;j++)z.lineWidth=.009,z.strokeStyle="#d09b66",z.strokeRect(he,j,1,1),z.fillStyle="#c88d59",z.fillRect(he-.05,j-.05,.1,.1),(he+j)%2===0&&(z.fillStyle="#fffcf662",z.fillRect(he,j,1,1))}else{z.translate(P/2,K/2),z.scale(P/Ft.hall.width,K/Ft.hall.depth);for(let he of[4.83,4.88,5.04])z.beginPath(),z.ellipse(0,0,he*1.966,he*1.04,0,0,6.29),z.lineWidth=he===4.88?.021:.011,z.strokeStyle="#cc8f6ca1",z.stroke();for(let he of[-1,1]){z.save(),z.translate(he*3.83,.72);for(let[j,pe]of[[2.68,.022],[2.78,.044],[2.9,.012]])z.beginPath(),z.ellipse(0,0,j,j*.656,0,0,Math.PI*2),z.lineWidth=pe,z.strokeStyle=j===2.78?"#fffbeb":"#b37447",z.stroke();for(let j of[-1,1]){z.beginPath();for(let pe=0;pe<8;pe++){let V=pe*Math.PI/4,Re=pe%2?.045:.21;z.lineTo(j*2.78+Math.cos(V)*Re,Math.sin(V)*Re)}z.fillStyle="#c58153",z.fill()}z.restore()}for(let he of[-6.7,0,6.7]){z.save(),z.translate(0,he);let j=he?.36:1.01;for(let pe of[.94,1.03])z.beginPath(),z.arc(0,0,j*pe,0,Math.PI*2),z.lineWidth=.018,z.stroke();z.beginPath();for(let pe=0;pe<16;pe++){let V=j*(pe%2?.165:pe%4?.48:1.24),Re=pe*Math.PI/8;z.lineTo(Math.cos(Re)*V,Math.sin(Re)*V)}z.fillStyle="#c4956f",z.fill(),z.restore()}for(let he=0;he<16;he++){let j=he*Math.PI/8;z.save(),z.translate(9.91*Math.cos(j),5.24*Math.sin(j)),z.rotate(-j),z.beginPath();for(let pe=0;pe<8;pe++){let V=pe%2?.037:.152;z.lineTo(V*Math.cos(pe*.7854),V*Math.sin(pe*.7854))}z.fillStyle="#c4956f",z.fill(),z.restore()}}return}if(q==="wall"||q==="niche"){z.fillStyle=M(z,0,K,q==="wall"?["#e99fad","#fff3ee","#f2cad4","#daa4bc","#ffd8dc","#dea7bd","#b0758e"]:["#ffd6ca","#ffdfd1","#ffc0cb","#d996ae","#f3b3c3","#9c627b"]),z.fillRect(0,0,P,K);let I=q==="wall"?6:1;for(let he=0;he<I;he++)x(z,(he+.5)*P/I,K*.289,.61*P/I,K*.49,"#fffdf9",.68),x(z,(he+.5)*P/I,K*.946,.71*P/I,K*.42,"#ffebdd",.65);I===1&&x(z,P/2,K*.57,P*.454,K*.53,"#fff6ef",.82)}else if(q==="ceiling"){z.fillStyle="#dba7b0",z.fillRect(0,0,P,K),x(z,512,512,642,605,"#fff6f1",1);for(let[I,he]of[[365,381],[290,295],[241,232],[178,174]])z.strokeStyle="#fff9ec",z.lineWidth=8,z.shadowColor="#ffefd5",z.shadowBlur=56,z.beginPath(),z.ellipse(512,512,I,he,0,0,Math.PI*2),z.stroke()}else if(z.fillStyle=M(z,0,K,q==="tuft"?["#84324a","#de8597","#edb0b0","#ad4c69"]:["#c87984","#f6bdb8","#e98fa2","#fdccbf","#cc7281"]),z.fillRect(0,0,P,K),q==="tuft"){z.save(),z.translate(512,512),z.rotate(.7854);for(let I=-10;I<10;I++)for(let he=-10;he<10;he++){let j=I*92,pe=he*92;x(z,j+46,pe+46,58,58,"#ffe3c6",.36),z.strokeStyle="#66334244",z.lineWidth=2,z.strokeRect(j,pe,92,92),z.fillStyle="#ffdfb6",z.beginPath(),z.arc(j,pe,5,0,7),z.fill()}z.restore()}else for(let I=0;I<36e4;I++)z.fillStyle=I%2?"#fffaf01a":"#5f26351a",z.fillRect(c()*P,c()*K,1.6,1.6)})}let H,J=[];function Y(q,ye,De){let z=q.geometry.clone();ye&&z.translate(0,-.21,0).rotateX(Math.PI/2);let P=new ta(z,{textureWidth:1024,textureHeight:576,color:ye?8553090:12037300,clipBias:12e-5,multisample:0});if(ye){P.rotation.x=-Math.PI/2,P.position.y=.211;let pe=P.material;pe.uniforms.stone={value:N[De]},pe.vertexShader=`varying vec2 tile;
`+pe.vertexShader.replace("vUv =","tile=uv; vUv ="),pe.fragmentShader=`uniform sampler2D stone; varying vec2 tile;
`+pe.fragmentShader.replace("gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );",`
 vec2 p=vUv.xy/vUv.w;
 vec3 f=texture2D(stone,tile).rgb;
 vec3 v=base.rgb*0.24;
 for(int j=0;j<8;j++){
 float d=float(j)*0.785;
 v+=texture2D(tDiffuse,p+vec2(cos(d)*.00083,sin(d)*.00182)).rgb*.095;
 }
 gl_FragColor=vec4(mix(f,v,0.258),1.);
 `)}else P.position.z=.012;let K=P.onBeforeRender,I=new Qe,he=new Qe,j=-1/0;P.onBeforeRender=function(...pe){if(pe[2]!==d)return;let V=performance.now();if(V-j<100&&e.phase!=="podium"&&d.matrixWorld.equals(I)&&d.projectionMatrix.equals(he))return;j=V,I.copy(d.matrixWorld),he.copy(d.projectionMatrix);let Re=J.filter(xe=>xe.visible);Re.forEach(xe=>xe.visible=!1),K.apply(this,pe),Re.forEach(xe=>xe.visible=!0)},J.push(P),q.parent.add(P),P.userData.zone=ye?De:"mirror"}function X(q,ye,De,z){let P=q.material=q.material.clone(),K=P.name,I=K==="floor"||K==="marble",he=(Qn[ye]||ei[ye]).size;if(K==="mirror"){Y(q,!1);return}if(I||["wall","niche","tuft","ceiling","rug"].includes(K)){let j=q.geometry.attributes.position,pe=[],V=I||["ceiling","rug"].includes(K);if(ye==="vipFloor"||ye==="vipCeiling"){for(let xe=0;xe<j.count;xe++)j.setX(xe,Math.sign(j.getX(xe))*he[0]/2);j.needsUpdate=!0,q.geometry.computeBoundingBox(),q.geometry.computeBoundingSphere()}for(let xe=0;xe<j.count;xe++){let Ue=j.getX(xe),R=j.getY(xe),v=j.getZ(xe);pe.push(Ue/he[0]+.5,V?.5-v/he[2]:R/he[1])}q.geometry.setAttribute("uv",new kt(pe,2));let Re=I?K==="floor"?"hall":"vip":K;q.material=new Kt({map:N[Re]}),I&&Y(q,!0,Re);return}if(ye==="luxe_quilted_bin"){if(K==="brilliant"&&(P.envMapIntensity=.62,P.color.set("#dccade"),P.emissive.set("#675567"),P.flatShading=!0),K==="nappa"||K==="champagne_satin"){let j=K!=="nappa",pe=C("grain"+K,()=>a(256,256,(xe,Ue,R)=>{for(let v=0;v<Ue*R;v++)xe.fillStyle="hsl(0,0%,"+(25+c()*50)+"%)",xe.fillRect(v%Ue,Math.floor(v/Ue),1,1)}));pe.colorSpace=Jn,pe.wrapS=pe.wrapT=li;let V=q.geometry.attributes.position,Re=[];for(let xe=0;xe<V.count;xe++){let Ue=V.getX(xe),R=V.getY(xe),v=V.getZ(xe);Re.push((Ue+v)*(j?.48:2.9),R*3.5+v*(j?.07:1.54))}q.geometry.setAttribute("uv",new kt(Re,2)),P.bumpMap=pe,P.bumpScale=j?38e-5:.00115,P.envMapIntensity=j?.33:.13,P.color.set(j?"#e8b578":"#d2c0c5")}if(K!=="lit")return}K===_.material&&(P.emissive.set(_.color),P.emissiveIntensity=_.intensity),P.metalness>.5?(P.envMap=h.environment,P.envMapIntensity=.71,P.roughness=K==="silver"?.062:.127,K==="rose"&&P.color.set("#e7a07b")):(P.envMap=h.environment,P.envMapIntensity=.192),De&&(P.color.set(De),P.roughness=.122),K==="crystal"&&(P.metalness=.78,P.roughness=.07,P.envMapIntensity=.84,P.emissive.set("#886353"),P.flatShading=!0),["glass","ice","lilac"].includes(K)&&(P.color.set({glass:"#ff70ae",ice:"#56dfdc",lilac:"#a77df7"}[K]),P.transparent=!0,P.opacity=ei[ye]?.15:.405,P.depthWrite=!1,P.roughness=.089,P.metalness=.18,P.side=nn,q.renderOrder=5,P.onBeforeCompile=j=>{j.fragmentShader=j.fragmentShader.replace("#include <opaque_fragment>",`
 float rim=pow(1.0-abs(dot(normal,normalize(vViewPosition))),2.4);
 diffuseColor.a+=rim*.47;
 outgoingLight+=rim*vec3(.96,.85,.97);
 #include <opaque_fragment>
 `)})}performance.mark("walls"),await r,performance.mark("models");let se=_b(n.island),$=q=>Ht.includes(q)?q:q==="exclusive"?"paid_corner":q.startsWith("vip")?"vip_lounge":null,ie=[],F=[],te=[],fe=Ft.groups.find(q=>q.id==="paid_corner").content.filter(q=>q.model==="@art").map(q=>q.x),W=[],de,B;for(let q of Ft.groups){let ye=$(q.id),De=0,z=Jo(new An,q);if(h.add(z),z.name=q.id,q.id==="shoes_box"){let P=p(z,N.tuft,4.15,3.17,0,1.97,-.472,{depthWrite:!0,transparent:!1});P.name="shoeLining"}for(let P of q.content){let{model:K,x:I,y:he,z:j,scale:pe,yaw:V,align:Re,text:xe,w:Ue,h:R,style:v,tint:Z}=P,ge=V*$i;if(K==="@ao"){y(z,I,he,j,...pe,1.03);continue}if(K==="@spark"){b(z,I,he,j,pe);continue}if(K==="@text"){let ve=q.id==="paid_corner"?fe.indexOf(I):-1,Te=ve>=0&&(v==="price"||v==="white"&&!xe.startsWith("N \xB0")),oe=p(z,O(Te?"\u2014":xe,Ue,R,v),Ue,R,I,he,j);if(oe.name="@text",Te&&te.push({p:oe,w:Ue,h:R,style:v,i:ve}),oe.rotation.y=ge,oe.renderOrder=7,xe==="08 : 12"&&(H=oe),["brand","title","white"].includes(v)){let ae=p(z,E,Ue*1.27,R*2.75,I,he,j-.007,{opacity:.23,blending:Fs});ae.rotation.y=ge,ae.renderOrder=3}continue}if(K==="@art"){let ve=De++;if(Re==="pile"){ie.push({...n0(z),x:I,z:j,station:ye,group:q.id,i:ve,align:Re,tier:P.tier,angle:P.angle});continue}let Te=p(z,m,pe,pe,I,he,j,{alphaTest:.24,depthWrite:!0,transparent:!1,side:nn}),oe=p(z,m,pe,pe,I+.027,he-.045,j-.07,{color:6494253,opacity:.34});oe.renderOrder=2;let ae={p:Te,q:oe,station:ye,group:q.id,i:ve,y:he,s:pe,align:Re,rail:P.rail,maxWidth:P.maxWidth,wall:P.wallIndex};if(ae.rail){let Ae=ae.back=Te.clone();if(Ae.rotation.y=Math.PI,Ae.position.z=-j,z.add(Ae),ae.stack=Qm(z,ve),q.id==="mezzanine_rack"&&ve<6){let Ge=p(z,m,.41,.41,(ve<3?-.94:.94)+(ve%3-1)*.543,1.045,.55,{alphaTest:.26,depthWrite:!0,transparent:!1,side:nn});Ge.name="trendAccessory",Ge.rotation.x=-.88,F.push(Ge)}}Re==="bottom"&&(ae.contact=y(z,I,he,j,pe,.41,.92)),ie.push(ae);continue}let ce=Jo((P.baseOnly?se:n[K]).clone(),P);if(P.postHeight){ce.getObjectByName("rose").scale.y=P.postHeight/(Qn[K].size[1]*pe[1]);for(let ve of["ice","lit"])ce.getObjectByName(ve).position.y-=.586}if(ce.name=K,z.add(ce),K==="rope"&&(de=ce),K==="carpet"&&(B=ce.getObjectByName("rug")),ce.traverse(ve=>{ve.isMesh&&(X(ve,K,Z,pe),K==="luxe_quilted_bin"&&ve.material.name==="lit"&&W.push(ve.material))}),K==="cloud"&&(y(z,0,he+.016,j,6.08,2.6,1),y(z,0,he+.019,j+.2,5.4,2.2,1)),(K==="column"||K==="gift")&&y(z,I,he,j,1.45,1.45,.66),K==="spot"||K==="jewel"){let ve=new Er(new Rs({map:E,depthWrite:!1,opacity:.36,blending:Fs}));ve.scale.setScalar(K==="spot"?1.01:pe*3),ve.position.set(I,he-.06,j+.104),z.add(ve)}}}performance.mark("displays"),n.podium_top3.traverse(q=>{q.isMesh&&X(q,"podium_top3")});let D=i0({model:n.podium_top3,scene:h,camera:d,paint:a,plane:p,shadow:y,glint:b,state:e}),{frame:Q}=D;for(let q of h.children.filter(ye=>ye.isGroup&&ye!==Q)){if(q.name==="access")continue;let ye=new Map;q.traverse(z=>{if(!z.isMesh||z.isInstancedMesh||["hanger","chandelier","medallion"].includes(z.parent.name)||!z.material.isMeshStandardMaterial||z.material.transparent||z.material.name==="mirror")return;let P=z.geometry.uuid+z.material.color.getHex();ye.has(P)||ye.set(P,[]),ye.get(P).push(z)}),q.updateWorldMatrix(!0,!0);let De=q.matrixWorld.clone().invert();for(let z of ye.values()){if(z.length<2)continue;let P=new Ui(z[0].geometry,z[0].material,z.length);z.forEach((K,I)=>{P.setMatrixAt(I,new Qe().multiplyMatrices(De,K.matrixWorld)),K.removeFromParent()}),q.add(P)}}let me="",Se=0,_e=new Map;async function ze(){var pe;let q=e.store.stock.shelves,ye=e.player.vip+Ht.map(V=>q[V].join(",")).join("|");if(ye===me)return;me=ye;let De=++Se,z=Jm(e.catalog,q),P=q.mezzanine_rack.filter(V=>!z.mezzanine_rack.includes(V)),K=new Set([...Object.values(z).flat(),...P]),I=new Set([...z.tops_bin,...z.bottoms_bin,...z.paid_corner]),he=await Promise.all([...K].filter(V=>!_e.has(V)).map(async V=>[V,await fa(V,I.has(V))]));if(De!==Se)return;for(let[V,Re]of he){let xe=new zt(Re);xe.colorSpace=Ot,xe.anisotropy=8,xe.needsUpdate=!0,_e.set(V,xe)}for(let[V,Re]of _e)if(!K.has(V)){_e.delete(V),Re.dispose();for(let xe of["silhouette","fabric"])(pe=S.get(xe+V))==null||pe.dispose(),S.delete(xe+V)}for(let V of new Set(te.map(Re=>Re.p.material.map))){for(let[Re,xe]of S)xe===V&&S.delete(Re);V.dispose()}for(let{p:V,w:Re,h:xe,style:Ue,i:R}of te){let v=e.catalog.items.get(z.paid_corner[R]),Z=v.name.length>5?v.subCategory:v.name,ge=!q.paid_corner.includes(v.id);V.material.map=Ue==="price"&&ge?O("\u5178\u85CF\u5C55\u793A",Re,xe,"text"):O(Ue==="price"?String(e.commerce.price(v)):Z,Re,xe,Ue)}F.forEach((V,Re)=>{V.visible=Re<P.length,V.visible&&(V.material.map=_e.get(P[Re]))});let j=new Set;for(let V of ie){let{p:Re,q:xe,group:Ue,i:R,s:v,y:Z,align:ge,back:ce,stack:ve,contact:Te}=V,oe=z[Ue][R];if(V.current===oe)continue;if(V.current=oe,Re.material.map=_e.get(oe),ge==="pile"){j.add(Ue);continue}let ae=Re.material.map.image,[,Ae,Ge,U]=e.catalog.items.get(oe).thumbBounds,ue=ge==="top"?Ae:Ae+U,be=V.maxWidth??(Ue==="paid_corner"?.996:v),we=Math.min(256/U,be*256/(v*Ge));Re.scale.setScalar(we),Re.position.y=Z+v*we*(ue/256-.5),ce&&(ce.position.y=Re.position.y,ce.scale.copy(Re.scale),ve.material.map=C("fabric"+oe,()=>e0(ae,a))),Te&&(Te.scale.x=Math.max(.55,1.35*we*Ge/256)),xe.scale.copy(Re.scale),xe.position.y=Re.position.y-.036,xe.material.map=C("silhouette"+oe,()=>a(128,128,Pe=>{Pe.filter="blur(4px)",Pe.drawImage(ae,0,0,128,128)}))}for(let V of j)t0(ie.filter(Re=>Re.group===V),e.catalog)}await ze();let Ce="",Ee=new Ls(g.color,g.intensity,g.distance,g.decay);Ee.position.fromArray(g.localPosition),Q.add(Ee);function qe(q,ye){let De=g.pulse;Ee.intensity=De.phases.includes(e.phase)?De.mean+Math.sin(performance.now()*De.radiansPerMs)*De.amplitude:g.intensity;for(let P of W)P.emissiveIntensity=.69+.18*Math.sin(performance.now()/970);if(ze(),H&&q!==Ce){let P=H.material;Ce&&(S.delete(L(Ce,1.49,.36,"brand")),P.map.dispose()),P.map=O(q,1.49,.36,"brand"),Ce=q}de&&(de.visible=de.parent.visible=!ye);let z=d.position.z<-Ft.hall.depth/2?"vip":"hall";for(let P of J)P.visible=P.userData.zone===z||P.userData.zone==="vip"&&(d.position.z<-8||d.position.y>8)||P.userData.zone==="mirror"&&d.position.distanceTo(P.getWorldPosition(new G))<19;u.render(h,d)}let it=new Us(new G,new G(0,-1,0),0,.2);function Ke(q,ye,De=0){var z;return!B||ye>-Ft.hall.depth/2?.001:(it.ray.origin.set(q,.2,ye),((z=it.intersectObject(B,!1)[0])==null?void 0:z.point.y)??.001)}return{camera:d,scene:h,renderer:u,paint:a,render:qe,shadow:y,...D,slots:ie,rope:de,frame:Q,floorHeight:Ke,avatar:n.official_avatar_pink}}async function fd(i,e,t,n){let s=await s0(i,e),{camera:r,scene:o,renderer:c}=s,a=c.domElement;await s.displayChampion(e.player.top3Looks);let l=Vm(Ft),u={x:Ac.x,y:0,z:Ac.z,angle:Ac.yaw*$i,walk:0},h=Hm(s),d=Lm(),f=Cn.map(({x:D,y:Q,z:me,yaw:Se,size:_e})=>{let ze=new Rt(new hi(..._e));return ze.position.set(D,Q+_e[1]/2,me),ze.rotation.y=Se*Math.PI/180,ze.updateMatrixWorld(),ze}),g=s.frame,_=new Us,m=new fn(new G(0,1,0),0),p=new Set,y=()=>["lobby","vote"].includes(e.phase)&&!e.station&&!e.modal,E=0,w=.048,b,M=-1,x=[],S=0,C=0,A=new Rt(new Ro(.24,.285,44),new Kt({color:14174841}));A.rotation.x=-Math.PI/2,o.add(A);let L=s.paint(512,512,D=>{let Q=D.createRadialGradient(256,256,0,256,256,256);for(let[me,Se]of[[0,"#ffafb33a"],[.62,"#ffd09466"],[.76,"#ff91b2d0"],[.8,"#fffcd9"],[.819,"#ffc65d"],[.84,"#ffe9b177"],[1,"#ff779300"]])Q.addColorStop(me,Se);D.fillStyle=Q,D.fillRect(0,0,512,512)}),O=new Rt(new Fn(1,1),new Kt({map:L,transparent:!0,depthWrite:!1}));o.add(O),O.renderOrder=5,addEventListener("keydown",D=>{!y()||D.ctrlKey||D.altKey||D.metaKey||["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(D.code)&&(D.preventDefault(),p.add(D.code),M=-1,x=[])}),addEventListener("keyup",D=>p.delete(D.code)),addEventListener("blur",()=>{p.clear(),b=null}),a.oncontextmenu=D=>D.preventDefault();function N(D){let Q=a.getBoundingClientRect();_.setFromCamera({x:2*(D.clientX-Q.left)/Q.width-1,y:1-2*(D.clientY-Q.top)/Q.height},r);let me=_.intersectObjects(f,!1).find(_e=>!(e.player.vip&&_e.object===f[11]&&_e.point.y<3.4)),Se=_.intersectObject(g,!0).find(_e=>_e.object.isMesh&&_e.point.y>.035);if(Se&&(!me||Se.distance<me.distance)){let _e=g.worldToLocal(Se.point.clone()).x/ei.podium_top3.unit;return Cn.length+(_e<-1.63?1:_e>1.63?2:0)}return me?f.indexOf(me.object):-1}a.onpointerdown=D=>{!y()||!D.isPrimary||![0,2].includes(D.button)||(b={id:D.pointerId,x:D.clientX,y:D.clientY,rotating:D.button===2},a.setPointerCapture(D.pointerId))},a.onpointermove=D=>{if(!(!y()||!D.isPrimary))if((b==null?void 0:b.id)===D.pointerId){let Q=D.clientX-b.x,me=D.clientY-b.y;if(!b.rotating&&Math.hypot(Q,me)<7)return;b.rotating=!0;let Se=1920/a.getBoundingClientRect().width;E-=Q*Se*.004,w=Wi.clamp(w+me*Se*.002,-.18,.52),b.x=D.clientX,b.y=D.clientY}else D.pointerType==="mouse"&&(a.style.cursor=N(D)>=0?"pointer":"default")},a.onlostpointercapture=a.onpointercancel=D=>{(b==null?void 0:b.id)===D.pointerId&&(b=null)},a.onpointerup=D=>{if((b==null?void 0:b.id)!==D.pointerId)return;let Q=!b.rotating&&Math.hypot(D.clientX-b.x,D.clientY-b.y)<7;if(b=null,!y()||!Q)return;let me=N(D);if(M=-1,me>=Cn.length)return n(me-Cn.length);if(me>=0)return Y(me);let Se=_.ray.intersectPlane(m,new G);Se&&H({x:Se.x,z:Se.z,y:0})};function H(D){return x=l.route(u,D,e.player.vip),x.length&&A.position.set(D.x,s.floorHeight(D.x,D.z,D.y)+.015,D.z),!!x.length}function J(D){let{station:Q,wallIndex:me}=Cn[D],Se=me==null?null:Ma(e.catalog,e.store.stock.shelves.vip_lounge,me)[0];t(Q,Se)}function Y(D){if(x=[],l.nearbyZone(u.x,u.z,u.y)===D)return J(D);let Q=Cn[D],me=Q.yaw*$i,Se=[];for(let _e of Q.id.endsWith("_bin")?[1,-1]:[1])for(let ze of[0,1.42,-1.42]){let Ce=_e*(Q.size[2]/2+1.08),Ee=Q.x+ze*Math.cos(me)+Ce*Math.sin(me),qe=Q.z-ze*Math.sin(me)+Ce*Math.cos(me);l.nearbyZone(Ee,qe,Q.y)===D&&l.clear(Ee,qe,e.player.vip,Q.y)&&Se.push({x:Ee,z:qe,y:Q.y,d:Math.hypot(Ee-u.x,qe-u.z)})}for(let{x:_e,z:ze,y:Ce}of Se.sort((Ee,qe)=>Ee.d-qe.d))if(H({x:_e,z:ze,y:Ce})){M=D;return}}let X=(D,Q)=>Number(p.has("Key"+D)||p.has("Arrow"+Q));function se(D){let Q=X("D","Right")-X("A","Left"),me=X("S","Down")-X("W","Up"),Se=Q*Math.cos(E)+me*Math.sin(E),_e=me*Math.cos(E)-Q*Math.sin(E),ze=3.75;if(x.length){let it=D*ze;for(;it>0&&x.length;){Se=x[0].x-u.x,_e=x[0].z-u.z;let Ke=Math.hypot(Se,_e),q=Ke?Math.min(1,it/Ke):1,ye=l.step(u,u.x+Se*q,u.z+_e*q,e.player.vip);if(!ye){x=[],M=-1;break}Object.assign(u,ye),it-=Ke,q===1&&x.shift()}u.walk=x.length?ze:0,u.angle=Dh(u.angle,Math.atan2(Se,_e),1-Math.exp(-D*15)),S=C=0;return}let Ce=Math.hypot(Se,_e)||1;S+=(Se*ze/Ce-S)*(1-Math.exp(-D*16)),C+=(_e*ze/Ce-C)*(1-Math.exp(-D*16));let Ee=l.step(u,u.x+S*D,u.z,e.player.vip);Ee?Object.assign(u,Ee):S=0;let qe=l.step(u,u.x,u.z+C*D,e.player.vip);qe?Object.assign(u,qe):C=0,u.walk=Math.hypot(S,C),u.walk>.04&&(u.angle=Dh(u.angle,Math.atan2(S,C),1-Math.exp(-D*15)))}let $=4.3,ie=$,F=Ft.hall.width/2,te=Ft.hall.depth/2,fe=Ft.vip.width/2,W=Ft.vip.opening/2-.54;function de(D,Q,me,Se){let _e=$,ze=(Ce,Ee,qe,it,Ke,q,ye)=>{if(Math.abs(Ee)<1e-8)return;let De=(qe-Ce)/Ee,z=it+Ke*De;De>=0&&z>=q&&z<=ye&&(_e=Math.min(_e,Math.max(0,De-.24)))};ze(Q,Se,te,D,me,-F,F),ze(Q,Se,-te-Ft.vip.depth,D,me,-fe,fe);for(let Ce of[-1,1])ze(D*Ce,me*Ce,F,Q,Se,-te,te),ze(D*Ce,me*Ce,fe,Q,Se,-te-Ft.vip.depth,-te),ze(Q,Se,-te,Ce*D,Ce*me,W,F);return _e}function B(D,Q,me){var z;y()?se(D):(p.clear(),M=-1,x=[],u.walk=S=C=0,b=null);let Se=["podium","result"].includes(e.phase),_e=e.player.settings.firstPerson,ze=Se?66:64;if(r.fov!==ze&&(r.fov=ze,r.updateProjectionMatrix()),Se){O.visible=A.visible=!1;let P=e.phase==="result";h(u,0,Q,!0),s.present(P?_s:Math.max(0,_s-e.end+Date.now()/1e3),!0),s.render(me,e.player.vip);return}(z=r.view)!=null&&z.enabled&&(r.clearViewOffset(),s.present(),D=0),h(u,D,Q,_e);let{x:Ce,z:Ee,y:qe}=u,it=Math.sin(E),Ke=Math.cos(E),q=de(Ce,Ee,it,Ke);ie=D?Math.min(q,ie+(q-ie)*(1-Math.exp(-D*7))):q;let ye=_e?0:ie;r.position.set(Ce+it*ye,qe+(_e?1.14:1.67)+ye*Math.tan(w),Ee+Ke*ye),r.rotation.set(-w,E,0,"YXZ"),r.updateMatrixWorld(),A.visible=!!x.length;let De=l.nearbyZone(Ce,Ee,qe);if(O.visible=De>=0,d(l.nearby(Ce,Ee,qe)),M>=0&&!x.length){let P=M;M=-1,P===De&&J(P)}if(De>=0){let P=Cn[De];O.position.set(P.x,P.y+.026,P.z),O.rotation.set(-Math.PI/2,P.yaw*$i,0,"YXZ"),O.scale.set(P.size[0]*1.37,P.size[2]+1.88,1),O.material.opacity=.89+.11*Math.sin(Q*4)}s.render(me,e.player.vip)}return{frame:B,walk:H,walkTo:Y,visitNearbyVIP(){let D=l.nearbyZone(u.x,u.z);D>=11?J(D):t("vip_lounge")},get viewAngles(){return{yaw:E,elevation:w}},get moving(){return!!x.length},player:u,world:s,camera:r,nav:l,reset:()=>{b=null,u.walk=0,p.clear(),M=-1,x=[],S=C=0}}}function pd(i){let{player:e,catalog:{items:t},station:n,phase:s,store:r,ballot:o}=i,c=Ht.indexOf(n),a=le("vip",Ie("crown",46)+"<i>VIP</i>","gold vip"+(e.vip?" on":""),"\u5168\u5E97\u4E5D\u6298\u4E0E\u7559\u8D27\u7279\u6743");if(n)return`<header class="shop">
   <div class="btn topstrip">
    <div>${Ie(ua[c],50)}${ii[c]}</div>
    <div class="remain">\u8FD8\u5269 <b>${r.stock.shelves[n].length}</b> \u4EF6</div>
    ${le("vip",Ie("crown",44)+(e.vip?"\u5DF2\u4EAB":"")+"\u5168\u5E97\u4F18\u60E0<b>10%</b>","gold discount","VIP \u7279\u6743")}
    ${le("restock",Ie("clock",43)+'<span>\u65B0\u8D27\u5230\u8D27<b data-stock></b></span><em class="btn green">'+Ie("fast",38)+"</em>","restock","\u5FEB\u8FDB\u4E0A\u65B0")}
   </div>
   <div class="wallet">${n==="paid_corner"?ds(e,"bean"):""}${ds(e)}${la("exit")}</div>
  </header>`;let l=s==="lobby",u=l?e.joined:o.participating||e.joined,h=(f,g,_,m=!1)=>le(f,Ie(_,44)+g+(m?"<u>1</u>":""),"entry"+(f==="album"?" pink":"")),d=r.stock.shelves.paid_corner;return`<header class="lobby">
  ${e.mode==="free"?le("servers",Ie("hanger",44)+"\u81EA\u7531\u6E38\u73A9\u6A21\u5F0F","pink"):le("round",Ie("clock",46)+(l?(e.mode==="pro"?"\u4E13\u4E1A\u7248 \xB7 ":"")+"\u4E0B\u4E00\u8F6E\u5C06\u5728 <b data-round></b> \u540E\u5F00\u59CB":"\u6295\u7968\u9009\u62E9\u4E3B\u9898\uFF01 <b data-round></b>"),"timer","\u67E5\u770B\u672C\u8F6E\u4E3B\u9898\u4E0E\u7A7F\u642D\u677F")}
  ${e.mode==="free"?"":le("join",u?l||!o.participating?"\u2713 \u5DF2\u62A5\u540D\u4E0B\u8F6E":"\u2713 \u5DF2\u62A5\u540D\u672C\u8F6E":"\u5DF2\u53D6\u6D88\u62A5\u540D",u?"green":"pink",u?"\u53D6\u6D88\u62A5\u540D":"\u62A5\u540D\u4E0B\u8F6E")}
  ${le("restock",Ie("sparkle",39)+"\u4E0A\u65B0 <b data-stock></b>","green")}
  ${a}${ds(e)}${ds(e,"bean")}${le("settings",Ie("gear",42),"settings","\u8BBE\u7F6E")}
 </header>
 <aside class="menu">${h("album","\u753B\u518C","album")}${h("gift","\u5956\u52B1","gift",e.lastDay!==ps())}${h("discover","\u56FE\u9274","discover")}${h("contest","\u6BD4\u8D5B","cup")}${h("servers","\u670D\u52A1\u5668","server")}${h("more","\u66F4\u591A","more")}</aside>
 <aside class="suggest">${d.length?le("open:paid_corner","\u672C\u671F\u9AD8\u5B9A\u63A8\u8350"+ha(t,d.slice(0,3))+'<em class="btn green">\u9884\u89C8 '+mt(i.commerce.price(t.get(d[0])),"bean",35)+"</em>","recommend"):""}
 ${h("shop","\u5546\u5E97","cart")}
 ${le("rank",Ie("cup",48)+"\u6392\u884C\u699C","ranking")}</aside>`}function r0(i,e){if(i.nodeName!==e.nodeName){i.replaceWith(e);return}if(i.nodeType===3){i.data!==e.data&&(i.data=e.data);return}for(let n of[...i.attributes])e.hasAttribute(n.name)||i.removeAttribute(n.name);for(let n of e.attributes)i.getAttribute(n.name)!==n.value&&i.setAttribute(n.name,n.value);let t=[...e.childNodes];for(;i.childNodes.length>t.length;)i.lastChild.remove();t.forEach((n,s)=>{i.childNodes[s]?r0(i.childNodes[s],n):i.append(n)})}async function yb(){var z;performance.mark("boot");let i=new URLSearchParams(location.search).get("shot"),e=await lf(globalThis.fetch,(z=globalThis.SR_PACK)==null?void 0:z.catalog);Od(e),performance.mark("catalog");let t=e.items,n=()=>Date.now()/1e3,s=null;if(!i)try{s=localStorage}catch{}let r=i==="live"?4988*64879:178,o=()=>(r=r*16807%2147483647)/2147483647,c=Kc(s);if(i==="live"){let P=c.read();P.starter=!0,P.owned=new Set(["sp38_08_01","sp38_08_02","sp38_09_03","sp38_07_04","sp38_06_04","sp49_02_06","sp49_09_05","rr56_10"]),c.read=()=>P}let a=_f(e,c,n(),i?o:Math.random),{store:l,commerce:u,player:h}=a,d=l.stock,f={missing:0,debug:!1},g,_=!0,m="",p="",y,E=ot("#view"),w=ot("#overlay"),b=ot("#hud"),M=ot("#debug"),x=ff(h.settings),S=0,C={state:a,ui:f,modal:ie,draw:$,open:te,pay:fe,audio:x,debugBar:me,finish:H,practice:N},A=C.editor=Wd(C),L=hf(C),O=tf(C);function N(P,K=!1){a.ballot&&(a.sit(),a.ballot=null),a.begin(e.themes.find(I=>I.id===(P==null?void 0:P.theme))||a.lastTheme||e.themes[12]||e.themes[0],n(),!0,P==null?void 0:P.board),a.run.editing=P,a.run.contest=K}function H(){if(a.run.practice&&a.run.board.layers.length){if(!a.run.editing&&h.album.length>=oa(h))return ie("albumFull");if(!h.passes.dye)for(let he of a.run.board.layers)he.hue=0;Se.saveLook()}let{practice:P,contest:K,board:I}=a.run;a.submit(n()),P&&(K&&I.layers.length?O.handlers.submitEntry(0):ie(K?"contest":"album"))}let J=()=>d.shelves[a.station];function Y(P){let K=Ws(Math.max(0,Math.ceil(d.next-P))),I=Math.max(0,Math.ceil(a.end-P)),he=K+I;if(he!==m){for(let j of b.querySelectorAll("[data-stock]"))j.textContent=K;for(let j of document.querySelectorAll("#hud [data-round],#view [data-round]"))j.textContent=Ws(I);m=he}return K}let X;function se(){m="",Y(n()),clearInterval(X);let P=O.dialog(a.modal)??L.dialog(a.modal)??jd(a,f);if(!P){w.firstChild&&w.replaceChildren();return}let K=document.createElement("template");K.innerHTML=P;let I=K.content.firstElementChild;w.firstElementChild?r0(w.firstElementChild,I):w.append(I);let he=w.querySelector("[data-count]"),j=w.querySelector(".countdown div"),pe=w.querySelector("[data-stock]"),V=w.querySelectorAll("[data-online]"),Re=w.querySelectorAll("[data-deadline],[data-votes]");if(he||pe||V.length||Re.length){let xe=()=>{let Ue=n(),R=Math.max(0,Math.ceil(a.end-Ue));if(he&&(he.textContent="\u56DE\u5408\u5C06\u5728 "+R+" \u79D2\u540E\u5F00\u59CB"),j&&(j.style.width=Math.max(0,(a.end-Ue)/Sa*100)+"%"),pe&&(pe.textContent=Ws(Math.max(0,Math.ceil(d.next-Ue)))),V.length){let v=Math.floor(a.session.seconds);w.querySelector("[data-elapsed]").textContent=Ws(v),w.querySelector(".hourTrack i").style.width=Math.min(100,v/36)+"%",w.querySelector(".hourTrack b").textContent=Math.min(60,Math.floor(v/60))+" / 60 \u5206\u949F";for(let Z of V){let ge=Z.closest("button");v>=+Z.dataset.online&&!ge.classList.contains("taken")&&!ge.classList.contains("green")&&(Z.textContent="\u9886\u53D6",ge.classList.add("green"))}}O.update(Re)};xe(),X=setInterval(xe,1e3)}}function $(){var he;let P=a.station;if(!P&&a.run){p="",ot("#nearby").hidden=!0,b.innerHTML="";let j='<div class="confetti">'+Array.from({length:30},(pe,V)=>'<i style="left:'+(a.phase==="podium"?(V%2?84:1)+V*17%15:V*83%59)+"%;top:"+V*61%97+"%;font-size:"+(20+V%5*6)+"px;animation-delay:-"+V*.37+'s">\u2726</i>').join("")+"</div>";E.innerHTML=a.phase==="edit"?A.render():a.phase==="loading"?$d():a.phase==="review"?Zd(a):j+(a.phase==="result"?Kd(a):qd()),se();return}let K=E.firstElementChild,I=sf(a);if(P&&P===p&&K){let j=document.createElement("template");j.innerHTML=I;let pe=j.content.firstElementChild,V=K.querySelectorAll(".piece"),Re=K.querySelector(".boxes,.rack")&&V.length===pe.querySelectorAll(".piece").length&&[...V].every((xe,Ue)=>pe.querySelectorAll(".piece")[Ue].dataset.do===xe.dataset.do);K.className=pe.className,Re?(pe.querySelectorAll(".piece").forEach((xe,Ue)=>{let R=xe.querySelector("img").getAttribute("src"),v=V[Ue].querySelector("img");v.getAttribute("src")!==R&&(v.src=R),V[Ue].className=xe.className,V[Ue].style.cssText=xe.style.cssText}),(he=K.querySelector(".tag"))==null||he.remove(),pe.querySelector(".tag")&&K.append(pe.querySelector(".tag"))):K.replaceChildren(...pe.childNodes)}else E.innerHTML=I;p=P,ot("#nearby").hidden=!!P,b.innerHTML=pd(a)+(a.phase==="edit"?A.mini():""),se()}function ie(P){a.modal=P,se()}function F(){var P;a.selected=(P=a.station)!=null&&P.endsWith("_rack")||["vip_lounge","paid_corner"].includes(a.station)?J()[0]??null:null}function te(P,K){var I;if(P==="vip_lounge"&&!h.vip){f.vipTarget=K?{k:P,id:K}:null,ie("vip");return}g==null||g.reset(),P&&x.fx(P==="shoes_box"?"lid":"cloth"),a.station=P,a.modal=null,F(),K&&((I=J())!=null&&I.includes(K))&&(a.selected=K),$()}function fe(P,K){let I=P();return I.error==="bean"?(f.back=a.modal,f.gap=I.missing,ie("bean"),!1):W(I,K)}function W(P,K){return P.error?(P.error==="cash"?(f.missing=P.missing,ie("cash")):P.error==="vip"?ie("vip"):ut("\u8BE5\u5355\u54C1\u6216\u6743\u76CA\u5DF2\u9886\u53D6"),!1):(K==null||K(P),!0)}function de(P=!1){let K=t.get(a.selected);if(!K)return;let I=a.station;fe(()=>u.trade(I,K,P),he=>{if(P)ut(he.held?"\u5DF2\u9501\u5355\uFF0C\u4FDD\u7559\u5230\u4E0B\u6B21\u4E0A\u65B0":"\u5DF2\u53D6\u6D88\u7559\u8D27");else{x.fx("buy"),a.session.buys++,a.phase==="edit"&&(a.run.purchased=K.id),F();let j="\u2212"+mt(he.amount,he.unit,37)+"\u3000"+lt(K.name)+" \u5DF2\u5165\u6A71";if(_?y=j:ut(j),a.phase==="edit")return A.handlers.returnBoard()}$()})}function B(){let P=a.ballot;if(!P||a.modal!=="vote")return;let K=P.votes.indexOf(Math.max(...P.votes));document.querySelectorAll(".theme").forEach((I,he)=>{I.querySelector("em").innerText=P.votes[he],I.querySelector(".leader").hidden=he!==K,I.classList.toggle("voted",he===P.choice)})}a.onBoard=P=>{window.dispatchEvent(new CustomEvent("sugar:board",{detail:{theme:P,wardrobe:[...h.owned]}}))},a.onChange=P=>{if(P==="phase"){f.vipTarget=null,a.phase==="edit"&&A.reset(),S=0,a.phase==="podium"&&x.fx("cheer"),_||(g==null||g.reset(),ot("#feedback").innerHTML="",ot("#feedback").className="",$(),me());return}if(!_){if(P==="vote")return B();if(P==="stock"){if(F(),ut("\u5168\u5E97\u65B0\u8D27\u5DF2\u5230"),a.phase==="edit"&&!a.station){A.refresh();return}(!a.run||a.station)&&$();return}if(P==="champion"){g==null||g.world.displayChampion(h.top3Looks);return}if(P==="start"&&(g==null||g.reset(),a.modal==="vote"))return $();b.innerHTML=pd(a),m="",P!=="finish"&&se()}};function D(){var P;if(h.mode==="free")return ie("servers");(P=a.ballot)!=null&&P.participating?a.sit():(h.joined=!h.joined,h.joined&&!a.ballot&&(a.end=n()+Ti),a.save(),$()),ut(h.joined?"\u2713 \u5DF2\u62A5\u540D\u4E0B\u8F6E":"\u5DF2\u53D6\u6D88\u62A5\u540D\uFF0C\u53EF\u7EE7\u7EED\u901B\u5E97")}function Q(P){a.modal=null,F(),$(),ut(P?"\u672C\u67DC\u65B0\u8D27\u5DF2\u5230":"\u5168\u5E97\u65B0\u8D27\u5DF2\u5230")}function me(){M.innerHTML=new URLSearchParams(location.search).get("dev")==="1"?'<button data-do="skip">\u8DF3\u8FC7\u672C\u9636\u6BB5</button><button data-do="refresh">\u5237\u65B0\u8D27\u67B6</button>':""}let Se={...A.handlers,...L.handlers,...O.handlers,preview:()=>{f.preview=a.selected,ie("preview")},zoom:P=>{f.zoom=+P,ie("zoom")},bean:()=>{f.back=a.modal,f.gap=0,ie("bean")},rate:P=>{a.rate(+P)&&(ot(".sticker").hidden=+P<4,ot(".rating").innerHTML=Vc(+P),x.fx("rate",+P))},emoji:P=>{_a(+P),x.fx("dye")},skipReveal:()=>{a.phase==="podium"&&a.advance(n())},nextPage:()=>a.nextPage(n()),continue:()=>a.leave(n()),skip:()=>{var P;!((P=a.run)!=null&&P.practice)&&a.phase!=="result"&&(a.end=n(),a.tick(n()))},vip:()=>{f.vipTarget=null,ie("vip")},exit:()=>a.phase==="edit"?Se.returnBoard():te(null),close:()=>{if(a.modal==="bean")return ie(f.back);if(a.modal==="slots")return ie("album");if(a.modal==="contest"&&f.eventDetail)return O.handlers.eventBack();a.modal==="vip"&&(f.vipTarget=null),ie(a.modal==="pick"&&a.ballot?"vote":null)},join:D,toggle:D,item:P=>{var K;(K=J())!=null&&K.includes(P)&&(a.selected=P,x.fx(a.station==="shoes_box"?"lid":"cloth"),$())},slide:P=>{let K=J();K.length&&(a.selected=K[(K.indexOf(a.selected)+Number(P)+K.length)%K.length],$())},put:()=>{a.selected=null,$()},buy:()=>de(),hold:()=>de(!0),cash:()=>{f.missing=0,ie("cash")},exchange:P=>fe(()=>u.exchange(P),()=>{a.modal!=="shop"&&(a.modal=null),$(),ut("\u5151\u6362\u6210\u529F\u3000\u73B0\u91D1\u5DF2\u5230\u8D26")}),activate:()=>fe(()=>u.activate(),()=>{if(x.fx("buy"),f.vipTarget){let{k:P,id:K}=f.vipTarget;return f.vipTarget=null,te(P,K)}$(),ut("VIP \u5DF2\u5F00\u901A\uFF0C\u5168\u5E97\u4EAB\u53D7\u4E5D\u6298")}),global:()=>fe(()=>u.refresh(n()),()=>Q()),single:()=>fe(()=>u.refresh(n(),a.station),()=>Q(!0)),open:P=>P==="vip_lounge"&&g?g.visitNearbyVIP():te(P),held:P=>{let K=h.holds.get(P);K&&te(K.station,P)},inspect:P=>{f.id=P,ie("inspect")},round:()=>{var P;return(P=a.ballot)!=null&&P.participating?ie("vote"):ie("servers")},board:()=>N(),vote:P=>a.choose(+P),sit:D,boost:()=>{var P;(P=a.ballot)!=null&&P.double||fe(()=>a.boost(),()=>{$(),ut("\u672C\u8F6E\u6295\u7968\u6743\u91CD\u5DF2\u7FFB\u500D")})},pick:()=>{var P;(P=a.ballot)!=null&&P.forced||(f.pick=null,ie("pick"))},select:P=>{f.pick=+P;let K=ot(".choices").scrollTop;se(),ot(".choices").scrollTop=K},cancelPick:()=>ie("vote"),confirmPick:()=>{f.pick!=null&&fe(()=>a.pick(e.themes[f.pick]),()=>{a.modal="vote",$(),ut("\u5DF2\u94A6\u70B9\u3000"+lt(a.ballot.forced.name))})},refresh:()=>{l.refresh(n()),a.save(),Q()}};nf(E,a,Se.item),document.addEventListener("click",P=>{var j;let K=(j=P.target.closest("[data-do]"))==null?void 0:j.dataset.do;if(!K)return;let[I,he]=K.split(":");["rate","emoji","item","buy"].includes(I)||x.fx("tap"),Se[I]?Se[I](he):ie(I)}),addEventListener("keydown",P=>{P.key==="Escape"&&(a.modal?Se.close():a.station?Se.exit():a.phase==="edit"&&a.run.practice&&Se.done())});function _e(){let P=t.size>=82;function K(I,he){d.shelves[I]=he.map(Zi).filter(j=>t.has(j))}if(K("tops_bin",P?[6,30,32,2,36,31]:[6,2,26,3,1]),i==="lobby"&&P&&K("tops_bin",[32,2,56,6,33]),K("paid_corner",[19,20,23,21,22]),K("shoes_box",P?[10,27,11,8,59,9]:[9,7,11,10,8]),K("jewelry_case",P?[14,76,70,18,17,15]:[14,15,16,18,17,13]),P&&["lookboard","lookboard_instore","voting","podium_result"].includes(i)){let I=e.themes[12],he=i==="lookboard"?[[30,219,212,334],[4,219,524,318],[22,218,824,249,-6],[16,522,186,215,-13],[14,801,190,210,11],[13,505,422,194,-12],[75,506,815,196,-10],[10,805,788,235,9]]:[[16,166,213,216,-13],[3,481,254,326],[14,801,194,198,13],[4,471,551,377],[13,166,497,201,-12],[9,479,835,279,7],[75,165,804,177,-11],[10,821,757,228,11]];h.owned=new Set(he.map(pe=>Zi(pe[0]))),h.starter=!0,h.fresh=Object.fromEntries([...h.owned].map(pe=>[pe,!0]));let j={bg:0,layers:he.map(([pe,...V])=>gs(Zi(pe),V))};if(a.begin(I,n()-15,!1,j),i==="lookboard"&&(a.run.board.layers[7].hue=325,A.reset(7,!0)),i==="lookboard_instore"&&te("shoes_box",Zi(59)),i==="voting"||i==="podium_result"){a.run.board.bg=1,a.submit(n()),a.advance(n());let pe=i==="voting"?4:6;for(let V=0;V<pe;V++)i==="podium_result"&&a.rate([4,3,2,4,3][V]),a.nextPage(n());i==="podium_result"?a.advance(n()+6):a.rate(5)}}if(i==="shop_vip"&&(a.modal="vip"),i==="rewards_lookbook"&&(f.reward=0,a.modal="gift"),(i==="bin"||i==="vote_theme")&&(te("tops_bin",Zi(P?31:1)),i==="vote_theme")){let I=["\u521A\u521A\u5206\u624B","\u590D\u4EC7\u5973\u914D","\u5343\u79A7\u8FA3\u59B9Y2K"].map(he=>e.themes.find(j=>j.name===he));a.start(n(),I.every(Boolean)?I:e.themes.slice(0,3)),a.ballot.votes=[1,0,2],a.ballot.ai=a.ballot.ai.slice(3)}if(i==="jewelry"&&te("jewelry_case",ze("jewelry_case",5)),i==="shoebox"&&te("shoes_box",Zi(P?59:7)),i==="paid_topup"){h.cash=35;let I=u.trade("tops_bin",t.get(ze("tops_bin",0)));te("paid_corner"),W(I)}}function ze(P,K){return d.shelves[P][K]}if(i&&i!=="live"&&_e(),i&&(d.next=n()+551),!a.run&&h.mode!=="free"&&(a.end=n()+(a.ballot?10:Ti)),$(),me(),i==="voting")for(let P=0;P<5;P++)_a(P,!0);let Ce=ot("#loading"),Ee=!a.station&&!["edit","loading","review"].includes(a.phase);_=!1,Ee&&(Ce.innerHTML="<b>SUGAR RACK</b><span>\u672C\u671F\u4E0A\u65B0</span><section>"+Ht.map((P,K)=>le("open:"+P,(d.shelves[P].length?Mt(t.get(d.shelves[P][0])):"")+ii[K])).join("")+"</section><i></i>",Ce.className="arrivals",await new Promise(P=>requestAnimationFrame(()=>requestAnimationFrame(P))),performance.mark("interactive"),g=await fd(ot("main"),a,te,Se.zoom),g.frame(0,0,Ws(Math.ceil(d.next-n()))),ot("#nearby").hidden=!!a.station||!!a.run),Ce.remove(),y&&ut(y),!i&&!a.player.claimed&&!a.modal&&!a.station&&!a.run&&ut("\u8F7B\u70B9\u5730\u9762\u79FB\u52A8\u3000\xB7\u3000\u6ED1\u52A8\u8F6C\u5411\u3000\xB7\u3000\u70B9\u51FB\u8D27\u67DC\u7FFB\u627E"),i&&(d.next=n()+551,!a.run&&h.mode!=="free"&&(a.end=n()+(a.ballot?10:Ti)));let qe=performance.now(),it=!1,Ke=0,q="",ye=0;function De(P){let K=Math.min(.065,Math.max(0,(P-qe)/1e3)),I=n();if(document.hidden||(a.session.seconds+=Math.min(1,(P-qe)/1e3)),qe=P,a.tick(I),a.phase==="podium"){let j=a.end-I,pe=ot(".championSpark");pe&&(pe.hidden=j<4.94);let V=ot(".confetti");V&&(V.hidden=j>1.68)}a.phase==="review"&&P>S&&!i&&(S=P+900,_a(Math.floor(Math.random()*5)));let he=Y(I);if(!a.station&&!["edit","loading","review"].includes(a.phase))if(g){let j=[a.phase,h.settings.firstPerson,h.vip,d.poolMode].join("/");(!a.modal||q!==j||P-ye>500)&&(Ke+=K,g.frame(K,Ke,he),q=j,ye=P)}else it||(it=!0,ot("#nearby").hidden=!0,fd(ot("main"),a,te,Se.zoom).then(j=>{g=j,ot("#nearby").hidden=!!a.station||!!a.run,g.frame(0,0,he)}));requestAnimationFrame(De)}window.sugarRack={state:a,get lobby(){return g},open:te,audio:x,enterBoard:Se.board,setChampion:a.champion},performance.mark("lobby-ready"),window.ready=!0,requestAnimationFrame(De)}yb().catch(i=>{if(console.error(i),!ot("#loading"))return ut("\u7ACB\u4F53\u5C55\u5385\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00");ot("#loading").className="",ot("#loading").innerText="\u52A0\u8F7D\u672A\u5B8C\u6210\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u8D44\u6E90\u540E\u91CD\u65B0\u6253\u5F00\u3002"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
