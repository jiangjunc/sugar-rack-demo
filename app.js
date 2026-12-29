(()=>{var Cn={classic:{name:"\u7ECF\u5178",online:8,seconds:240,limit:15,rate:1,icon:"crown",desc:"4 \u5206\u949F\u4E3B\u9898\u642D\u914D\uFF0C\u5B8C\u6210\u540E\u4E92\u8BC4 1 \u81F3 5 \u661F\uFF0C\u8D62\u53D6\u65F6\u5C1A\u73B0\u91D1\u3002"},pro:{name:"\u4E13\u4E1A\u7248",online:7152,seconds:360,limit:20,rate:1.5,icon:"cup",desc:"6 \u5206\u949F\u642D\u914D\u56DE\u5408\uFF0C1.5\xD7 \u73B0\u91D1\u5956\u52B1\uFF0C\u6BCF\u5957\u9020\u578B\u6700\u591A 20 \u4EF6\u3002"},free:{name:"\u81EA\u7531\u6E38\u73A9",online:1376,seconds:1/0,limit:15,rate:1,icon:"hanger",desc:"\u65E0\u56DE\u5408\u3001\u65E0\u5012\u8BA1\u65F6\uFF0C\u968F\u5FC3\u901B\u5E97\u6DD8\u8D27\uFF0C\u5728\u753B\u518C\u4E2D\u521B\u4F5C\u9020\u578B\u3002"}},ui=i=>1+Math.floor(i.xp/250),uc=i=>i.passes.large?30:Cn[i.mode].limit,za=i=>35+(i.vip?10:0)+(i.slots||0),Fa=100;var Xe=(i,e="none",t="2.5")=>'<path d="'+i+'" fill="'+e+'" stroke-width="'+t+'"/>',Rt=(i,e,t,n="none",s=2.5)=>'<circle cx="'+i+'" cy="'+e+'" r="'+t+'" fill="'+n+'" stroke-width="'+s+'"/>',vt=(i,e,t,n,s,r)=>'<rect x="'+i+'" y="'+e+'" width="'+t+'" height="'+n+'" rx="'+s+'" fill="'+r+'"/>',bm=i=>'<g transform="translate(48 0) scale(-1 1)">'+i+"</g>",Vt="#ffcb67",Tt="#fff8e8",Kt="#ffadb9",Bn="#df768a",Jh="#99bdd8",Ji="#542d25",Mm=Xe("M24 12l3 8 9 1-7 6 2 9-7-5-8 5 2-9-7-6 9-1Z",Tt,1.8),Qh=Xe("M20 5 5 19l15 11v-7c14-1 18 10 4 12-8 0-7 8 0 8 23 0 27-30-4-29Z",Tt),Sm=Xe("M14 22V14a10 10 0 0 1 20 0v8h-6v-8a4 4 0 0 0-8 0v8Z",Vt),ed=vt(19,6,21,20,4,Bn)+vt(12,13,21,20,4,Kt)+vt(5,20,21,20,4,Tt)+Xe("m33 31 1 5m4-6 4 4m-5 5 5 2","none",2.2),td=i=>(i?vt(6,3,36,15,5,Vt)+vt(10,6,28,10,3,"#833838")+Rt(15,18,6,Tt)+Rt(32,18,6,Tt):Xe("M4 22v-6q0-10 10-10h20q10 0 10 10v6Z","#ed9171"))+vt(4,21,40,21,4,"#c9644a")+vt(9,i?20:7,6,34,2,Vt)+vt(33,i?20:7,6,34,2,Vt)+vt(3,20,42,6,2,Vt)+vt(18,20,12,13,3,Tt)+Rt(24,26,2,Ji),wm=Xe("M18 13c0-10 15-9 13 0-1 5-7 3-7 10","none",3)+Xe("M22 20 4 34q-4 6 4 6h32q8 0 4-6L26 20Z M13 34h22L24 26Z",Tt),Tm=Xe("M13 23C12 1 35 1 35 23h-5c-1-16-11-16-12 0Z",Vt)+Xe("M10 21q13 6 28 0l6 14q1 8-7 8H11q-8 0-7-8Z",Bn)+Rt(13,23,3,Vt)+Rt(35,23,3,Vt),Am=Rt(24,24,21,"#ebb356")+Rt(24,22,19,"#ffdf7a")+Rt(24,22,15,"#ffca4a",1.4)+Mm,bv=Rt(24,24,11,"#bee886"),Em=Xe("M24 42C-13 17 10-5 24 12 38-5 61 17 24 42Z",Tt,3),Rm=vt(7,18,34,24,4,Kt)+vt(4,14,40,9,3,Bn)+Xe("M20 14h8v28h-8z",Vt)+Xe("M24 14C-1 13 14-7 24 14c10-21 25-1 0 0Z",Vt),Cm={cash:'<g transform="rotate(-11 24 24)"><rect x="4" y="13" width="40" height="26" rx="4" fill="#66b678"/><rect x="4" y="9" width="40" height="25" rx="4" fill="#a2e593"/><path d="M9 18q4 0 4-4h22q0 4 4 4v7q-4 0-4 4H13q0-4-4-4Z" fill="#72c87c" stroke-width="1.6"/><circle cx="24" cy="21.5" r="8" fill="#fff1aa"/><path d="M26 18h-3a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-4m3-10v12" stroke-width="1.6"/></g>',crown:'<path d="M5 15l12 7 7-15 7 15 12-7-5 21H10Z" fill="#ffcc53"/><path d="m24 19 5 7-5 6-5-6z" fill="#ff859c"/><rect x="9" y="34" width="30" height="6" rx="3" fill="#ffe29a"/><g fill="#fff1b8"><circle cx="5" cy="13" r="3"/><circle cx="43" cy="13" r="3"/><circle cx="24" cy="6" r="3"/></g>',sparkle:'<path d="M5 24A17 17 0 0 1 34 12m8 12A17 17 0 0 1 13 36M34 5v8h-8m-13 30v-8h8" stroke-width="3.4"/><path d="M24 12q1 10 12 12-11 2-12 12-2-10-12-12 10-2 12-12Z" fill="#ffdf71"/>',jump:'<path d="M4 19h21V9l19 15-19 15V29H4Z" fill="#fff2c1"/>',album:'<rect x="7" y="5" width="34" height="39" rx="5" fill="#ffe9b6"/><rect x="7" y="4" width="34" height="36" rx="5" fill="#ffabc0"/><path d="M13 5v34"/><path d="m28 10 3 8 8 1-6 6 1 8-7-4-7 4 2-8-6-6 8-1Z" fill="#fff4c9" stroke-width="2"/><path d="M4 14h6M4 29h6" stroke-width="4"/>',discover:'<path d="m29 31 12 12" stroke-width="9"/><path d="m29 31 12 12" stroke="#ff9ba4" stroke-width="4.5"/><circle cx="20" cy="20" r="16" fill="#ffd477"/><circle cx="20" cy="20" r="12" fill="#b8e6fa" stroke-width="2"/><path d="M20 11q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9Z" fill="white" stroke-width="1.6"/>',more:["#ffabb2","#ffd678","#b6df9f","#c7baf3"].map((i,e)=>'<rect x="'+(5+21*(e%2))+'" y="'+(5+21*(e>>1))+'" width="17" height="17" rx="6" fill="'+i+'"/>').join(""),cart:'<path d="M10 11h35l-5 19H15Z" fill="#ffaabe"/><path d="M3 5h6l7 30h24M21 17l1 7m7-7v7m8-7-1 7"/><circle cx="19" cy="40" r="4" fill="#ffe486"/><circle cx="36" cy="40" r="4" fill="#ffe486"/>',cup:'<path d="M13 10H3q0 16 14 16m18-16h10q0 16-14 16M21 26h6v13h-6z" fill="#ffda77"/><path d="M10 5h28q-1 26-14 26T10 5Z" fill="#ffce5e"/><path d="m24 9 2 5 6 1-4 4 1 6-5-3-5 3 1-6-4-4 6-1Z" fill="#fff4cc" stroke-width="1.6"/><rect x="12" y="37" width="24" height="7" rx="3" fill="#efa286"/>',fast:Xe("M5 8l18 14V8l19 16-19 16V26L5 40Z",Tt,3),arrow:Xe("M5 19h19V8Q24 3 29 7L45 22Q47 24 45 26L29 41Q24 45 24 40V29H5Q2 29 2 24T5 19Z",Tt,3),close:Xe("M9 16Q2 9 11 5Q15 3 19 8L24 14 31 7Q37 1 43 9Q46 13 40 19L34 24 41 31Q47 37 39 43Q34 46 29 40L24 34 17 41Q11 47 5 39Q2 34 8 29L14 24Z",Tt,3),undo:Qh,redo:bm(Qh),plane:Xe("M3 18 45 4 30 42l-9-12-8 6-1-11Z",Kt)+Xe("M3 18 45 4 12 25Z",Tt)+Xe("M12 25 45 4 21 30l-8 6Z","#dea0a3"),info:Rt(24,24,20,Tt,3.2)+Rt(24,14,2.9,Ji,1)+vt(21.5,21,5,14,1.7,Ji),clock:Xe("m13 38-3 6m25-6 3 6M24 9V4m-4 0h8","none",3)+Rt(11,11,7,Kt)+Rt(37,11,7,Kt)+Rt(24,25,17,Kt)+Rt(24,25,13.4,Tt,1.5)+Xe("M24 16v9l-4 5m11-12 1-1m-16 1-1-1m9 18v1m9-11h1m-20 0h1"),token:Xe("M24 3 43 14v20L24 45 5 34V14Z","#abdc72",3)+Xe("M24 13 34 19v11l-10 6-10-6V19Z","#527033"),back:ed,front:'<g transform="translate(0 48) scale(1 -1)">'+ed+"</g>",flip:Xe("M17 11 3 24l14 13v-8h4V19h-4Z M31 11l14 13-14 13v-8h-4V19h4Z",Tt)+Xe("M24 3v8m0 3v5m0 10v5m0 3v8","none",2),lock:Sm+vt(8,20,32,23,5,Vt)+Rt(24,29,3,Ji)+Xe("M24 30v6","none",4),unlock:Xe("M14 22V14a10 10 0 0 1 20 0l-5 1a5 5 0 0 0-10-1v8Z",Vt)+vt(8,20,32,23,5,Vt)+Rt(24,30,3,Ji),trash:Xe("m11 13 2 28q11 4 22 0l2-28Z",Kt)+Xe("M18 20v15m6-15v15m6-15v15")+vt(18,4,12,7,2,Bn)+vt(7,10,34,6,2,Bn),scale:'<g stroke-dasharray="2 4">'+vt(9,9,30,30,1,"none")+"</g>"+[9,39].map(i=>[9,39].map(e=>Rt(i,e,4,"#f8e9c3",2)).join("")).join("")+Xe("M16 32 32 16m-9 0h9v9m-16-2v9h9"),hanger:wm,bag:Tm,heart:Em,chest:td(!1),chestOpen:td(!0),server:[5,19,33].map((i,e)=>vt(4,i,40,11,4,[Kt,Tt,Vt][e])+Rt(12,i+5,1.6,Ji)+Xe("M24 "+(i+5)+"h12")).join(""),eye:Xe("M2 24Q24 -5 46 24Q24 53 2 24Z",Tt)+Rt(24,24,10,Vt)+Rt(24,24,4,Ji),coin:Am,gift:Rm,tee:Xe("m9 4 5 1q0 23 20 0l5-1 1 14-5 12v12H13V30L8 18Z",Kt)+Xe("M24 33C8 24 20 19 24 24c4-5 16 0 0 9Z",Bn,1.5),skirt:Xe("M14 10h20l11 27q-21 9-42 0Z",Bn)+Xe("m18 14-7 25m12-25-3 28m8-28 2 28m2-28 6 25","none",1.5)+vt(13,7,22,7,2,Kt),pants:Xe("M13 4h22l4 39H26l-2-25-2 25H9Z",Jh)+Xe("M13 10h22m-20 2-4 26m21-26 4 26m-12-27v5","none",1.6),dress:Xe("M11 4q13 5 26 0l-4 15q-2 4 2 8l6 14q-17 5-34 0l6-14q4-4 2-8Z",Tt)+Xe("m15 15 18-6m-18 9 15-3m-16 9 18-2m-21 9q10 3 21 0m-21 5 23 1","none",1.6),coat:Xe("M4 17 16 5h16l12 12 1 21-8 1-4-16 2 19H13l2-19-4 16-8-1Z","#f7ddcb")+Xe("M17 5 24 19l7-14m-16 7 9 9 9-9m-9 9v21m3-12h5m-16 0h5","none",1.9),heel:Xe("M2 36c0-5 6-7 12-8l22-21q12 3 6 16l-2 17h-4l-1-15q-7 0-12 14H4Z",Bn)+Xe("M13 28 36 7 22 28Z",Tt,1.7),ring:Rt(15,23,13,Vt)+Rt(15,23,8,Tt,1.8)+Rt(31,28,13,Vt)+Rt(31,28,8,Tt,1.8)+Xe("m11 7 5-5 5 5-5 5Zm17 4 6-5 5 5-5 6Z",Tt,1.8),glasses:Xe("M3 17q9-4 18 0h6q9-4 18 0l-6 14q-7 9-12-2l-2-6h-2l-3 6q-6 11-12 2Z","#7c525d")+Xe("M8 19h7m16 0h7","none",2).replace('fill="none"','style="stroke:white" fill="none"'),lip:'<g transform="rotate(15 24 24)">'+Xe("M17 20V9q0-6 14-7v18Z",Bn)+vt(15,17,18,15,2,Vt)+vt(14,29,20,14,2,Bn)+Xe("M17 14h14m-16 9h18")+"</g>",board:vt(6,6,36,38,5,"#efa18f")+vt(10,9,28,31,3,Tt)+vt(16,3,16,9,3,Kt)+Xe("M15 19h18m-18 5h10m-10 6h6")+Xe("M32 41c-17-10-6-19 0-12 6-7 17 2 0 12Z",Bn),shop:vt(6,15,36,28,3,Tt)+vt(12,27,9,16,2,Jh)+vt(27,27,10,9,2,Kt)+Xe("M3 16 9 5h30l6 11v3q-5 8-10 0-6 8-11 0-6 8-11 0-5 8-10 0Z",Kt)+Xe("M16 5 13 19q6 8 11 0V5Zm15 0 4 14q5 8 10 0L38 5",Tt,1.8),wardrobe:vt(6,7,36,35,4,Kt)+vt(10,11,28,27,3,Tt)+Xe("M24 11v27m-5-14v4m10-4v4M11 42v3m26-3v3M14 7q10-9 20 0",Vt,3),sound:Xe("M5 16h8L26 6v36L13 32H5Z",Kt)+Xe("M32 17q6 7 0 14M37 11q12 13 0 26","none",3.5),mute:Xe("M5 16h8L26 6v36L13 32H5Z",Kt)+Xe("m32 18 11 12m0-12L32 30","none",3),gear:Xe("M20 3h8l2 5 5 2 5-1 4 7-4 4v7l4 4-4 7-6-1-4 3-2 5h-8l-2-5-5-3-5 1-4-7 4-4v-7l-4-4 4-7 5 1 5-2Z",Tt)+Rt(24,24,7,Kt),plus:Xe("M24 8v32M8 24h32","none",6),cross:Xe("M10 10l28 28m-28 0 28-28","none",6)};function Ae(i,e=38){return i==="bean"?`<span role="img" aria-label="\u91D1\u8C46" class="goldBean" style="width:${e}px;height:${e}px;background:
    radial-gradient(ellipse 21% 14% at 65% 23%,#fff 4%,#fffef0cb 33%,transparent 92%),
    radial-gradient(ellipse 18% 35% at 15% 40%,#fff4cfb8,transparent 70%),
    radial-gradient(ellipse 36% 15% at 45% 87%,#ffdc83b5,transparent),
    radial-gradient(circle at 61% 36%,#fff9da 2%,#ffe1a1 26%,#e7b267 48%,#b36a2c 64%,#f8c86f 73%,#884214 83%)"></span>`:i==="wheel"?'<span class="wheel" style="width:'+e+"px;height:"+e+'px"></span>':'<svg aria-hidden="true" width="'+e+'" height="'+e+'" viewBox="0 0 48 48" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5">'+Cm[i]+"</svg>"}var at=i=>document.querySelector(i),Ht=i=>i.toLocaleString("en-US"),Yn=i=>Math.floor(i/60)+":"+String(i%60).padStart(2,"0"),rt=i=>String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),se=(i,e,t="",n="")=>`<button class="btn ${t}" data-do="${i}" ${n?'title="'+rt(n)+'"':""}>${e}</button>`,Ba=i=>se(i,Ae("close",49),"cross","\u5173\u95ED"),pt=(i,e="cash",t=44)=>Ae(e==="cash"?"cash":"bean",t)+"<b>"+Ht(i)+"</b>",ka=(i,e=!1)=>"./"+(e?i.file:i.thumb),bt=(i,e=!1)=>`<img loading="lazy" decoding="async" src="${rt(ka(i,e))}" alt="${rt(i.name)}" draggable="false">`,gn=["\u4E0A\u88C5\u5916\u5957\u7BB1","\u8FDE\u8863\u88D9\u534A\u88D9\u67B6","\u4E0B\u88C5\u88E4\u88D9\u7BB1","\u978B\u5C65\u4E13\u67DC","\u5305\u9970\u7F8E\u5986\u67DC","VIP \u5C0A\u4EAB\u533A","\u9AD8\u5B9A\u9650\u5B9A\u6A71\u7A97"],Ga=["tee","dress","skirt","heel","ring","crown","bean"],nd=i=>rt(i.badge||i.subCategory||"\u6BCF\u5929");function Va(i,e){return'<div class="collage">'+e.map(t=>bt(i.get(t))).join("")+"</div>"}function ut(i){let e=at("#feedback");e.innerHTML=i,e.className="toast",clearTimeout(ut.timer),ut.timer=setTimeout(()=>{e.className="",e.innerHTML=""},3600)}function Qi(i,e="cash"){return e==="bean"?se("bean",pt(i.bean,"bean",44)+" \u91D1\u8C46","balance beanBalance","\u6F14\u793A\u53EF\u8BD5\u8D2D"):se(e,pt(i[e],e,48)+'<em class="btn green">'+Ae("plus",29)+"</em>","balance","\u65F6\u5C1A\u73B0\u91D1")}var Ps=[[500,6,"\u7279\u60E0"],[1100,12,"+10%"],[2500,25,"+20%"],[4800,45,"+28%"],[8500,68,"+50%"]],Wt={vip:60,pick:8,double:6,global:6,station:3,extend:6,slots:12};function id(i,e,t){let n=i,s=c=>Math.round(c.price*(n.vip?.9:1));function r(c,o,l="bean",u){return!u||!["bean","cash"].includes(l)||!Number.isSafeInteger(c)||c<0?{error:"invalid"}:n[l]<c?{error:l,missing:c-n[l]}:(n[l]-=c,o(),t(),{amount:c,unit:l,goodsId:u,currency:l==="bean"?"GOLD_BEAN":"CASH"})}function a(c,o,l=!1){var h;let u=o==null?void 0:o.id;return!((h=e.stock.shelves[c])!=null&&h.includes(u))||n.owned.has(u)?{error:"unavailable"}:(o.vipOnly||c==="vip_lounge"||l)&&!n.vip?{error:"vip"}:l?(n.holds.has(u)?n.holds.delete(u):n.holds.set(u,{station:c,until:e.stock.versions[c]+1}),t(),{held:n.holds.has(u)}):r(s(o),()=>{n.owned.add(u),n.fresh[u]=!0,e.remove(c,u)},o.priceType,"garment."+u)}return{price:s,trade:a,spend:r,exchange:c=>r(Ps[c][1],()=>n.cash+=Ps[c][0],"bean","cash."+c),activate:()=>n.vip?{error:"unavailable"}:r(Wt.vip,()=>n.vip=!0,"bean","vip"),refresh:(c,o)=>r(o?Wt.station:Wt.global,()=>e.refresh(c,o),"bean","refresh."+(o||"all"))}}var hi={large:["30 \u683C\u5927\u7A7F\u642D\u677F",28,"\u753B\u677F\u5BB9\u91CF\u63D0\u5347\u81F3 30 \u4EF6","board"],double:["2x \u73B0\u91D1\u52A0\u6210",48,"\u6BCF\u8F6E\u7ED3\u7B97\u73B0\u91D1\u7FFB\u500D","cash"],lucky:["\u5E78\u8FD0\u6DD8\u8D27",22,"\u7A00\u6709\u4E0E\u53F2\u8BD7\u51FA\u73B0\u6982\u7387\u7FFB\u500D","sparkle"],dye:["\u67D3\u8272\u5957\u88C5",18,"\u6C38\u4E45\u4FDD\u7559\u8BD5\u67D3\u6548\u679C","wheel"],choose:["\u6C38\u4E45\u94A6\u70B9\u4E3B\u9898\u5238\u5305",32,"\u6BCF\u8F6E\u514D\u8D39\u94A6\u70B9\u4E00\u6B21","crown"]},Ls=["\u5976\u6CB9\u4E9A\u9EBB","\u7C89\u767D\u857E\u4E1D\u683C\u7EB9","\u8584\u8377\u679C\u51BB\u683C","\u6A31\u82B1\u6C34\u6CE2\u7EB9","\u6CD5\u5F0F\u590D\u53E4\u90AE\u7968\u7EB8","\u4E0B\u5317\u6CFD\u80F6\u7247\u725B\u76AE\u7EB8","\u6697\u591C\u661F\u6CB3\u4E1D\u7ED2","VIP \u7C89\u91D1\u661F\u66DC\u7F0E\u9762"],es=[0,0,0,0,12,15,19,25],hc=[["\u73AB\u7470","\u{1F339}",0,10],["\u5E94\u63F4\u68D2","\u{1F4AB}",80,80],["\u8537\u8587\u8DD1\u8F66","\u{1F3CE}\uFE0F",8,1280],["\u661F\u613F\u6469\u5929\u8F6E","\u{1F3A1}",18,3580],["\u9650\u5B9A\u82B1\u793C\u76D2","\u{1F49D}",25,5200]],dc=[100,150,200,250,300,400,1e3],fc=[["\u6DD8\u8D27 3 \u4EF6","buys",3,150],["\u5B8C\u6210 1 \u8F6E\u53C2\u8D5B","rounds",1,200],["\u6295\u7968 5 \u6B21","votes",5,125]],pc=[[1,50],[5,100],[15,300]],sd={SUGAR2026:520,THRIFT888:888},mc=[10,30,80,180,480];function ts(i=new Date){return Math.floor(Date.UTC(i.getFullYear(),i.getMonth(),i.getDate())/864e5)}function gc(i,e=ts()){return e===i.lastDay?i.streak-1:e===i.lastDay+1?i.streak%7:0}function rd(i,e,t){for(let n of t)e.has(n)&&!i.owned.has(n)&&(i.owned.add(n),i.fresh[n]=!0,i.holds.delete(n))}function ad(i,e,t=ts()){let{player:n,session:s,catalog:{items:r}}=i,a=0;if(e==="daily"&&t!==n.lastDay){let c=gc(n,t);n.lastDay=t,n.streak=c+1,a=dc[c]}else if(e==="vip"&&n.vip&&n.vipDay!==t)n.vipDay=t,a=750;else if(e==="group"&&!n.group)n.group=!0,a=250;else if(e.startsWith("task")&&!s.taken[e]){let[,c,o,l]=fc[+e.slice(4)];s[c]>=o&&(s.taken[e]=!0,a=l)}else if(e.startsWith("time")&&!s.taken[e]){let[c,o]=pc[+e.slice(4)];s.seconds>=c*60&&(s.taken[e]=!0,a=o)}else if(e.startsWith("goal")&&!n.redeemed[e]){let c=+e.slice(4);mc.includes(c)&&n.owned.size>=c&&(n.redeemed[e]=!0,a=c*10)}else Object.hasOwn(sd,e)&&!n.redeemed[e]&&(n.redeemed[e]=!0,a=sd[e]);return a&&(n.cash+=a,i.save()),a}var Ds=new Map,yc=new Map;function od(i){Ds.clear();for(let e of i.allGarments){let[t,n,s,r]=e.thumbBounds??[0,0,256,256];Ds.set(e.id,{g:e,l:t,t:n,w:s,h:r,m:Math.max(s,r)})}}async function Im(i){let e=new Image;if(e.decoding="async",location.protocol==="file:"){let t=document.createElement("script");try{e.src=await new Promise((n,s)=>{t.receive=n,t.onerror=()=>s(new Error("\u7EB9\u7406\u52A0\u8F7D\u5931\u8D25 "+i.id)),t.src="./offline/webgl/"+i.id+".js",document.head.append(t)})}finally{t.remove()}}else e.src=ka(i);return await e.decode(),e}var Ns=new Map;function Ha(i){let{g:e}=Ds.get(i);return Ns.has(i)||(Ns.size>=80&&Ns.delete(Ns.keys().next().value),Ns.set(i,Im(e))),Ns.get(i)}function Wa(i){if(yc.has(i))return yc.get(i);let e=document.createElement("canvas");e.width=e.height=1e3;let t=e.getContext("2d"),n=93,s=()=>(n=n*16807%2147483647)/2147483647,r=t.createLinearGradient(0,0,1e3,800),a=[["#fffaf4","#f9eee3"],["#fff9f7","#fff2ed"],["#ecfff8","#d2f2ea"],["#ffe7ee","#fff5ef","#ffcdd9"],["#f9ecda","#ede1c8"],["#f2ce9b","#d4a476"],["#201d45","#583563","#272449"],["#f49fa7","#ffe6c3","#ffcbc8","#fff6de","#f49ca8","#ffdec6"]][i];if(a.forEach((o,l)=>r.addColorStop(l/(a.length-1),o)),t.fillStyle=r,t.fillRect(0,0,1e3,1e3),i===0||i===4||i===5){for(let o=0;o<1e3;o+=4)t.fillStyle="#86503b08",t.fillRect(o,0,1,1e3),t.fillStyle="#ffffff49",t.fillRect(0,o,1e3,1);for(let o=0;o<22500;o++)t.fillStyle="#8847270b",t.fillRect(s()*1e3,s()*1e3,s()*5,1)}if(i===1||i===2){t.fillStyle=i===1?"#ef8ba734":"#52cdb323";for(let o=0;o<1e3;o+=100)t.fillRect(o+25,0,50,1e3),t.fillRect(0,o+25,1e3,50);t.strokeStyle="#ffffffc9",t.lineWidth=3,t.setLineDash([7,6]);for(let o=0;o<=1e3;o+=100)t.strokeRect(o-6,0,12,1e3),t.strokeRect(0,o-6,1e3,12);t.setLineDash([])}if(i===3){for(let o=-100;o<1100;o+=28)t.beginPath(),t.moveTo(0,o),t.bezierCurveTo(300,o+150,600,o-150,1e3,o),t.lineWidth=9,t.strokeStyle="#ffffff65",t.stroke();for(let o=0;o<72;o++){t.save(),t.translate(s()*1e3,s()*1e3),t.rotate(s()*6);for(let l=0;l<5;l++)t.rotate(Math.PI*.4),t.fillStyle=o%2?"#fffdf8c9":"#ed90a54a",t.beginPath(),t.ellipse(0,-10,6,11,0,0,7),t.fill();t.restore()}}if(i===4){t.textAlign="center",t.font="italic 25px Georgia",t.strokeStyle=t.fillStyle="#92593845";for(let o=0;o<5;o++)for(let l=0;l<5;l++)t.save(),t.translate(o*200+100,l*200+100),t.rotate(s()-.5),t.setLineDash([4,4]),t.lineWidth=5,t.strokeRect(-62,-68,124,136),t.setLineDash([]),t.lineWidth=2,t.strokeRect(-54,-60,108,120),t.font="54px Georgia",t.fillText("\u269C",0,7),t.font="italic 23px Georgia",t.fillText("Paris",0,42),t.restore()}if(i===5){for(let o of[0,944]){t.fillStyle="#47251d",t.fillRect(0,o,1e3,56);for(let l=10;l<1e3;l+=45)t.fillStyle="#f7d5a3",t.fillRect(l,o+14,24,28)}t.fillStyle="#693519",t.font="bold 24px monospace",t.fillText("SHIMOKITAZAWA   35 mm   \u25B8  08",27,94)}if(i>=6)for(let o=0;o<295;o++)t.fillStyle=s()>.5?"#fffdf9c4":"#ffe19fb0",t.font=`${s()**4*42+7}px Georgia`,t.fillText("\u2726",s()*1e3,s()*1e3);if((i===1||i===7||i===6)&&(t.lineWidth=3,t.strokeStyle=i===1?"#ffffffe0":"#ffe1a1",t.strokeRect(24,24,952,952),t.setLineDash([4,8]),t.strokeRect(31,31,938,938),t.setLineDash([]),i===1))for(let o=0;o<4;o++){for(let l=0;l<1e3;l+=40)t.beginPath(),t.arc(l,6,20,0,Math.PI),t.stroke();t.translate(1e3,0),t.rotate(Math.PI/2)}let c={canvas:e,url:e.toDataURL("image/webp",.94)};return yc.set(i,c),c}function ld(i,e,t,n,s){i.save(),i.drawImage(Wa(n.bg).canvas,0,0,e,t),i.translate(0,(t-e)/2),i.scale(e/1e3,e/1e3),i.beginPath(),i.rect(0,0,1e3,1e3),i.clip();for(let r of n.layers){let a=Ds.get(r.id);if(!a)continue;let c=s.get(r.id);if(!(c!=null&&c.naturalWidth))continue;let{l:o,t:l,w:u,h,m:d}=a,f=r.s/d;i.save(),i.translate(r.x,r.y),i.rotate(r.r*Math.PI/180),i.scale(r.flip?-1:1,1),i.filter=`hue-rotate(${r.hue}deg) drop-shadow(1px 6px 5px #47263244)`,i.drawImage(c,(-o-u/2)*f,(-l-h/2)*f,256*f,256*f),i.restore()}i.restore()}function Xa(i){let{w:e,h:t,m:n}=Ds.get(i.id);return[e*i.s/n,t*i.s/n]}function Nr(i){let[e,t]=Xa(i);return`left:${i.x/10}%;top:${i.y/10}%;width:${e/10}%;height:${t/10}%;rotate:${i.r}deg;--hue:${i.hue}deg;--flip:${i.flip?-1:1}`}function Mn(i,e=!1){return`<div class="flat ${e?"editable":""}" style="background-image:url(${Wa(i.bg).url})">${i.layers.map((t,n)=>{let s=Ds.get(t.id);if(!s)return"";let{g:r,l:a,t:c,w:o,h:l}=s;return`<div class="layer ${t.locked?"fixed":""}" data-layer="${n}" style="${Nr(t)}"><div><img loading="lazy" decoding="async" draggable="false" alt="${rt(r.name)}" src="${rt(ka(r,e))}" style="width:${25600/o}%;height:${25600/l}%;left:${-100*a/o}%;top:${-100*c/l}%"></div></div>`}).join("")}</div>`}var ns=["\u6211","\u6843\u6843\u9171","Rin","\u5C0F\u718A\u8F6F\u7CD6","Miu","\u96FE\u5C9B\u84DD"],Dr=["\u{1F353}","\u{1F351}","\u{1F337}","\u{1F9F8}","\u{1F352}","\u{1F98B}"],ud={tops:[500,255,350],outerwear:[500,250,380],skirts:[500,585,368],pants:[500,664,500],dresses:[500,410,577],shoes:[494,859,230,5],bags:[804,616,235,11],jewelry:[178,413,220,-12],extras:[201,169,220,-9],beauty:[811,259,187,14]};function $a(i,[e,t,n,s=0]){return{id:i,x:e,y:t,s:n,r:s,hue:0,flip:!1,locked:!1}}function hd(i,e){let t=$a(i.id,ud[i.category]||[500,500,310]);if(e.some(n=>Math.hypot(t.x-n.x,t.y-n.y)<90)&&["extras","beauty","jewelry","bags"].includes(i.category)){let n=[[170,798],[819,805],[825,171],[160,211]].find(([s,r])=>e.every(a=>Math.hypot(s-a.x,r-a.y)>215));n&&([t.x,t.y]=n)}for(let n=0;n<30&&e.some(s=>Math.hypot(t.x-s.x,t.y-s.y)<90);n++)t.x=180+n*167%630,t.y=170+n*297%660;return t}var Pm=(i,e)=>[i.color,...i.styles].filter(t=>{var n;return(n=e.tags)==null?void 0:n.includes(t)});function dd(i,e){return Pm(i,e).length+(e.previewIds.includes(i.id)?.85:0)}function fd({garments:i},e,t=Math.random){let n=new Map;return ns.slice(1).map((s,r)=>{let a=[],c=r===1||r===3,o=r===2&&i.some(u=>u.category==="pants"),l=(u,h)=>{var g;let f=i.filter(p=>u.includes(p.category)&&!a.some(_=>_.id===p.id)).map(p=>({g:p,value:Math.min(3.2,dd(p,e))+t()*1.55-(n.get(p.id)||0)*1.3+(a.some(_=>_.color===p.color)?.6:0)}));f.sort((p,_)=>_.value-p.value);let m=(g=f[0])==null?void 0:g.g;if(!m)return;n.set(m.id,(n.get(m.id)||0)+1);let x=$a(m.id,h||ud[m.category]);x.color=m.color,r%2&&(x.x=1e3-x.x,x.r*=-1),a.push(x)};return c?l(["dresses"],[500,401,510]):(l(["tops","outerwear"],o?[491,202,292]:[500,232,351]),l(o?["pants"]:["skirts"],o?[494,604,488]:[500,562,369])),l(["shoes"],o?[181,797,225,-9]:[500,846,235,5]),l(["bags"],[823,596,224,10]),l(["jewelry"],[165,463,206,-12]),l(["extras"],[174,176,214,-10]),l(["beauty","extras"],[836,223,191,14]),!o&&r%2===0&&l(["beauty","jewelry"],[181,775,213,-10]),{name:s,board:{layers:a,bg:[1,7,2,6,3][r]}}})}var cd={red:0,pink:337,blue:213,green:151,yellow:48,brown:29,purple:272};function Lm(i,e,t){let n=new Map(i.layers.map(u=>[u.id,u])),s=[...n.keys()].map(u=>e.get(u)).filter(Boolean);if(!s.length)return{match:0,harmony:0,variety:0,score:1};let r=s.reduce((u,h)=>u+Math.min(1.4,dd(h,t)),0),a=Math.min(1,r/Math.max(4,s.length*.86)),c=Math.min(1,new Set(s.map(u=>u.category)).size/6),o=s.filter(u=>u.color in cd).map(u=>(cd[u.color]+n.get(u.id).hue+360)%360),l=o.length?Math.max(...o.map(u=>o.reduce((h,d)=>{let f=Math.abs((d-u+540)%360-180);return h+(f<55?1:f>150?.83:.35)},0)))/o.length:1;return{match:a,harmony:l,variety:c,score:Math.min(5,1+1.95*a+1.35*c+.7*l)}}function pd(i,e,t,n,s,r){return i.map(({name:a,board:c},o)=>{let{match:l,score:u}=Lm(c,t,n),h=Array.from({length:5},(d,f)=>o&&f===0?e[o]??3:Math.max(1,Math.min(5,Math.round(u+[-.56,.2,-.18,.56,0][f])))).reduce((d,f)=>d+f);return{name:a,board:c,i:o,score:u,stars:h,themeBonus:Math.round(20*l),starBonus:h*20}}).sort((a,c)=>c.stars-a.stars||c.themeBonus-a.themeBonus||c.score-a.score).map((a,c)=>{var m;let o=[180,120,75,40,20,10][c],l=80+a.themeBonus+a.starBonus+o,u=l+(a.i?0:r),h=Math.round(u*((((m=Cn[s.mode])==null?void 0:m.rate)??1)-1)),d=!a.i&&s.vip?Math.round((u+h)*.25):0,f=!a.i&&s.passes.double?u+h+d:0;return{...a,cash:l,rankBonus:o,modeBonus:h,vip:d,extra:f,total:u+h+d+f}})}var Nm=["all","tops","skirts","pants","dresses","outerwear","shoes","bags","jewelry","extras","beauty"],Dm="\u5168\u90E8 \u4E0A\u88C5 \u534A\u88D9 \u88E4\u88C5 \u8FDE\u8863\u88D9 \u5916\u5957 \u978B\u5C65 \u5305\u888B \u73E0\u5B9D \u914D\u9970 \u7F8E\u5986".split(" "),Um="hanger tee skirt pants dress coat heel bag ring glasses lip".split(" "),Om={pink:"#f776a5",red:"#bf1939",yellow:"#f6c25b",green:"#77c6a4",blue:"#71ade3",purple:"#b990eb",silver:"#babccf",brown:"#a56841",white:"#fff",black:"#292339",orange:"#f69146",beige:"#eddaba",gold:"#d6a136",gray:"#8b8c96",navy:"#23356a"},qa=i=>({\u957F\u9774:"\u9774\u5B50",\u677F\u978B:"\u8FD0\u52A8"})[i.subCategory]||i.subCategory,Li=(i,e,t)=>Math.max(e,Math.min(t,i)),xc=i=>se("info",rt(i.name)+Ae("info",39),"pink themePill"),_c=()=>`<div class="btn gold clockPill">${Ae("clock",45)}<b data-round></b></div>`;function Ya(i){return`<div class="swatch" style="background-image:url(${Wa(i).url})"></div>`}function md(i){let{state:e,draw:t,modal:n,open:s,pay:r,audio:a}=i,{player:c,catalog:{allItems:o}}=e,l=-1,u=!1,h="all",d="",f="",m=!1,x=!0,g=[],p=[],_,E,w=()=>e.run.board,T=()=>w().layers[l],b=()=>!c.passes.dye&&w().layers.some(O=>O.hue),y=()=>structuredClone({board:w(),index:l});function S(O){JSON.stringify(O.board)!==JSON.stringify(w())&&(g.push(O),p=[])}function I(O,Q){if(!O.length)return;Q.push(y());let ce=O.pop();e.run.board=ce.board,l=ce.index,u=!1,_=E=null,N()}function A(O){let Q=y();O(),S(Q),N()}function N(O=!1){var Oe;let Q=at(".closet"),ce=O?0:(Q==null?void 0:Q.scrollTop)||0,Te=((Oe=at(".subtypes"))==null?void 0:Oe.scrollLeft)||0;t(),at(".closet")&&(at(".closet").scrollTop=ce),at(".subtypes")&&(at(".subtypes").scrollLeft=Te)}function G(O=-1,Q=!1){l=O,u=Q,_=E=null,g=[],p=[],h="all",d=f="",m=!1,x=!0}function U(){let O=T();if(!O)return"";let[Q,ce]=Xa(O),Te=O.r*Math.PI/180,Oe=(Math.abs(Math.cos(Te))*ce+Math.abs(Math.sin(Te))*Q)/2,we=O.y-Oe-109;we<8&&(we=Math.min(888,O.y+Oe+42));let je=Li(O.x-298,10,394),Be=["back","front","flip",O.locked?"unlock":"lock","trash","wheel"],z=["\u540E\u65B9","\u524D\u65B9","\u6C34\u5E73\u7FFB\u8F6C",O.locked?"\u89E3\u9501":"\u9501\u5B9A","\u5220\u9664","\u67D3\u8272\u8F6E\u76D8"];return`<div class="selection ${O.locked?"locked":""}" style="${Nr(O)}"><button class="handle" title="${O.locked?"\u5DF2\u9501\u5B9A":"\u62D6\u52A8\u7F29\u653E\u4E0E\u65CB\u8F6C"}">${Ae(O.locked?"lock":"scale",43)}</button></div>
    <div class="toolbox" style="left:${je/10}%;top:${we/10}%">${Be.map((de,be)=>se("tool:"+be,Ae(de,43)+`<span>${z[be]}</span>`,be===4?"pink":be===5&&u?"gold":"",z[be])).join("")}</div>
    ${u?`<div class="palette" style="left:${Li(je+236,10,631)/10}%;top:${(we>203?we-190:we+108)/10}%"><div>${Ae("wheel",32)} \u67D3\u8272\u8BD5\u7528 ${se("tint:0","\u8FD8\u539F")}</div><div>${[325,35,73,142,188,232,280].map(de=>`<button title="\u8BD5\u67D3" data-do="tint:${de}" style="background:hsl(${(de+340)%360} 84% 74%)"></button>`).join("")}</div><input aria-label="\u8272\u76F8" type="range" min="0" max="359" value="${O.hue}" id="hue"></div>`:""}`}function X(O){let Q=c.owned.has(O.id),ce=c.fresh[O.id]||O.isNew&&!c.seen[O.id];return`<div class="ward ${Q?"owned":"sale"}">
   <button title="${rt(O.name)}" data-do="wear:${O.id}">${bt(O)}
    <span>${Q?rt(O.badge==="\u6BCF\u5929"?"\u65E5\u5E38":O.badge||(O.rarity==="rare"?"\u590D\u53E4":"\u65E5\u5E38")):"\u5728\u5546\u5E97\u91CC"}</span>
    ${Q?ce?"<i>NEW</i>":"":`<em>${pt(e.commerce.price(O),O.priceType,30)}</em>`}</button>
   <button class="fav" title="\u6536\u85CF" data-do="fav:${O.id}">${c.favorites[O.id]?"\u2665":"\u2661"}</button></div>`}function Y(){let O=Object.values(e.store.stock.shelves).flat().filter(Q=>!c.owned.has(Q));return[...new Set([...c.owned,...O])].map(Q=>o.get(Q)).filter(Boolean)}function ee(){let{practice:O}=e.run,Q=w(),ce=Y();d&&!ce.some(Be=>Be.category===h&&qa(Be)===d)&&(d="");let Te=ce.filter(Be=>(h==="all"||h===Be.category)&&(!d||qa(Be)===d)&&(!f||f===Be.color)&&(!m||c.favorites[Be.id])),Oe=Nm.map((Be,z)=>se("cat:"+Be,Ae(Um[z],42)+Dm[z]+(ce.some(de=>(z===0||de.category===Be)&&(c.fresh[de.id]||de.isNew&&!c.seen[de.id]))?"<u></u>":""),h===Be?"pink":"")).join(""),we=h==="all"?[]:["",...new Set(Y().filter(Be=>Be.category===h).map(qa))],je=uc(c);return`<article class="editor">
  <header>${se("undo",Ae("undo",46),"","\u64A4\u9500")}${se("redo",Ae("redo",46),"","\u91CD\u505A")}
   ${xc(e.lastTheme)}${O?'<div class="btn gold">\u81EA\u7531\u642D\u914D</div>':_c()+se("extend",pt(Wt.extend,"bean",36)+" +1 \u5206\u949F","green","\u6D88\u8017 6 \u91D1\u8C46\u52A0\u65F6 60 \u79D2")}
   ${se("shop",Ae("shop",40),"shopMenu","\u65D7\u8230\u5546\u5E97")}${se("done",Ae("plane",46)+(O?"\u4FDD\u5B58\u9020\u578B":"\u5B8C\u6210"),"green done")}</header>
  <div class="studio"><div class="mat">${Mn(Q,!0)}<div class="artTools">${U()}</div></div>
   <b class="counter">${Q.layers.length} / ${je}</b>
   <div id="trial" ${b()?"":"hidden"}>${se("pass:dye","\u67D3\u8272\u8BD5\u7528\u4E2D \xB7 "+pt(hi.dye[1],"bean",30)+" \u89E3\u9501\u4FDD\u7559","pink")}</div></div>
  <nav>${Oe}${se("cat:bg",Ae("board",40)+"\u80CC\u666F",h==="bg"?"pink":"")}</nav>
  <section class="wardrobe">${h==="bg"?`<div class="bgGrid">${Ls.map((Be,z)=>se("bg:"+z,Ya(z)+Be+(!z||!es[z]||c.vip||c.passes["bg"+z]?z===Q.bg?" \u2713":"":pt(es[z],"bean",31)),z===Q.bg?"pink":"")).join("")}</div>`:`<div class="filters"><div class="subtypes">${we.length?we.map((Be,z)=>se("sub:"+z,rt(Be||"\u5168\u90E8"),Be===d?"pink":"")).join(""):Ae("wardrobe",36)+" \u6211\u7684\u8863\u6A71 \xB7 "+c.owned.size}</div>${se("favOnly",m?"\u2665":"\u2661",m?"pink":"","\u53EA\u770B\u6536\u85CF")}${se("colors","<i></i> \u989C\u8272",f?"pink":"")}</div>
  <div class="closet">${Te.map(X).join("")||"<p>\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u5355\u54C1</p>"}</div>
  ${x&&!c.passes.dye?`<div class="promo">${Ae("wheel",52)}<div>\u67D3\u8272\u5957\u88C5<small>\u70B9\u51FB\u5355\u54C1\u540E\u70B9\u67D3\u8272\u514D\u8D39\u8BD5\u7528</small></div>${se("pass:dye",pt(hi.dye[1],"bean",38),"green")}${se("dismiss",Ae("close",27),"cross")}</div>`:""}`}</section></article>`}function Z(){return`<div class="mini"><div>\u4F60\u7684\u9020\u578B ${e.run.practice?"\u81EA\u7531\u642D\u914D":"<b data-round></b>"}</div>${Mn(w())}${se("returnBoard",Ae("undo",32)+"\u8FD4\u56DE\u67E5\u770B","green")}</div>`}function ae(){at(".artTools").innerHTML=U(),at("#trial").hidden=!b()}function j(O){if(w().layers.length>=uc(c)){c.passes.large?ut("\u753B\u677F\u5DF2\u6EE1\uFF0C\u8BF7\u5148\u79FB\u9664\u4E00\u4EF6"):n("capacity");return}c.seen[O.id]=!0,c.fresh[O.id]=!1,e.save(),u=!1,A(()=>{l=w().layers.push(hd(O,w().layers))-1})}function B(O){let Q=T(),ce=w().layers;if(Q){if(O==="5"){u=!u,ae();return}u=!1,A(()=>{if(O==="4"&&(ce.splice(l,1),l=-1),O==="3"&&(Q.locked=!Q.locked),O==="2"&&(Q.flip=!Q.flip),O==="0"||O==="1"){let Te=Li(l+(O==="0"?-1:1),0,ce.length-1);ce.splice(Te,0,ce.splice(l,1)[0]),l=Te}})}}function P(O){e.modal=null,A(()=>w().bg=O)}function $(){d=f="",m=!1,h="all"}let ne={undo:()=>I(g,p),redo:()=>I(p,g),tool:B,cat:O=>{h=O,d="",N(!0)},sub:O=>{d=["",...new Set(Y().filter(Q=>Q.category===h).map(qa))][O],N(!0)},fav:O=>{c.favorites[O]=!c.favorites[O],e.save(),N()},favOnly:()=>{m=!m,N(!0)},color:O=>{f=O||"",e.modal=null,N(!0)},dismiss:()=>{x=!1,N()},bg:O=>{let Q=+O;Q<4||c.vip||c.passes["bg"+O]?P(Q):(i.ui.background=Q,n("unlockBg"))},tint:O=>{a.fx("dye"),A(()=>T().hue=+O)},wear:O=>{let Q=o.get(O);if(c.owned.has(O))j(Q);else{let ce=Object.keys(c.stock.shelves).find(Te=>c.stock.shelves[Te].includes(O));ce&&(u=!1,s(ce,O))}},returnBoard:()=>{let O=o.get(e.run.purchased);e.run.purchased=null,$(),s(null),O&&j(O)},done:()=>{b()?n("trial"):i.finish()},strip:()=>i.finish(),extend:()=>r(()=>e.commerce.spend(Wt.extend,()=>e.end+=60,"bean","round.extend"),()=>{t(),ut("\u5DF2\u5EF6\u957F 1 \u5206\u949F")})};function k(O){let Q=at(".editable").getBoundingClientRect();return[(O.clientX-Q.left)*1e3/Q.width,(O.clientY-Q.top)*1e3/Q.width]}document.addEventListener("pointerdown",O=>{var we;if(O.button||!O.target.closest(".mat")||O.target.closest(".toolbox,.palette")||_)return;let Q=O.target.closest(".handle");Q||(l=+(((we=O.target.closest("[data-layer]"))==null?void 0:we.dataset.layer)??-1)),u=!1,ae();let ce=T();if(!ce||ce.locked)return;let[Te,Oe]=k(O);_={x:Te,y:Oe,id:O.pointerId,handle:!!Q,prev:y(),a:ce},at(".mat").setPointerCapture(O.pointerId)}),document.addEventListener("pointermove",O=>{if(!_||O.pointerId!==_.id||!at(".editable"))return;let{a:Q,prev:ce,handle:Te}=_,[Oe,we]=k(O),je=ce.board.layers[l];if(Te){let pe=_.x-Q.x,fe=_.y-Q.y;Q.r=je.r+(Math.atan2(we-Q.y,Oe-Q.x)-Math.atan2(fe,pe))*180/Math.PI,Q.s=Li(je.s*Math.hypot(Oe-Q.x,we-Q.y)/Math.hypot(pe,fe),66,850)}else Q.x=Li(je.x+Oe-_.x,22,978),Q.y=Li(je.y+we-_.y,22,978);let[Be,z]=Xa(Q),de=Math.abs(Math.sin(Q.r*Math.PI/180)),be=Math.abs(Math.cos(Q.r*Math.PI/180)),W=(Be*be+z*de)/2,V=(z*be+Be*de)/2,ye=Math.min(1,468/Math.max(W,V));Q.s*=ye,Q.x=Li(Q.x,32+ye*W,968-ye*W),Q.y=Li(Q.y,32+ye*V,968-ye*V),at(`[data-layer="${l}"]`).style.cssText=Nr(Q),at(".selection").style.cssText=Nr(Q),at(".toolbox").hidden=!0});function he(O){!_||O.pointerId!==_.id||(at(".editable")&&(S(_.prev),ae()),_=null)}for(let O of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(O,he);return document.addEventListener("input",O=>{O.target.id==="hue"&&(E??(E=y()),T().hue=+O.target.value,at(`[data-layer="${l}"]`).style.setProperty("--hue",T().hue+"deg"),at("#trial").hidden=!b())}),document.addEventListener("change",O=>{O.target.id==="hue"&&E&&(S(E),E=null,a.fx("dye"))}),{render:ee,mini:Z,handlers:ne,reset:G,refresh:N,changeBg:P,colors:()=>se("color","\u5168\u90E8")+Object.entries(Om).map(([O,Q])=>se("color:"+O,`<i style="background:${Q}"></i>`,O===f?"pink":"",O)).join("")}}var gd=["\u{1F60D}","\u{1F525}","\u{1F389}","\u{1F451}","\u2728"],zm=["\u7ECF\u5178\uFF01","\u7EDD\u7F8E\uFF01","\u8D85\u8D34\u9898\uFF01","\u597D\u6709\u7075\u6C14\uFF01","\u5FC3\u52A8\u4E86\uFF01","\u6EE1\u5206\uFF01"],Fm='<svg width="98" height="98" viewBox="0 0 100 100"><path d="M44 10 Q50 -1 56 10 L66 31 89 34 Q101 36 92 46 L76 62 80 85 Q82 97 70 91 L50 81 30 91 Q18 97 20 85 L24 62 8 46 Q-1 36 11 34 L34 31Z" stroke-linejoin="round" stroke-width="4"/><path d="M39 36L49 15 M17 43L28 41" stroke="#fffce5" stroke-linecap="round" stroke-width="6"/></svg>';function yd(i,e,t,n){let s=i.lookbookIds.map(o=>e.lookbookMap.get(o)).filter(Boolean),r=s.find(o=>!n.has(o.id))??s[0],a=i.keywords.slice(0,3).map(o=>"<b>"+rt(o)+"</b>").join(""),c=r?bt(r,!0):Va(e.allItems,i.previewIds);return r&&n.add(r.id),`<div class="cover"><strong>LOOK\u30000${t+1}</strong>${c}</div><div class="keywords">${a}</div>`}function vc(i){return Array.from({length:5},(e,t)=>se("rate:"+(t+1),Fm,t<i?"lit":"",t+1+" \u661F")).join("")}function Za(i,e=!1){let t=document.querySelector(".air");if(t)for(let n=0;n<6;n++){let s=document.createElement("i");s.textContent=n?["\u2727","\u2665","\u2726"][n%3]:gd[i],s.style.cssText=`left:${(e?(i*39+15)%78:Math.random()*68)+(n?Math.cos(n*2)*13:0)}%;font-size:${n?14+n*3:68}px;--wind:${Math.random()*120-60}px;animation-delay:${n*.095}s`,e?(s.style.bottom=i*18+5+(n?Math.sin(n*2)*6:0)+"%",s.style.animation="none"):s.onanimationend=()=>s.remove(),t.append(s)}}function xd(i){let e=i.run,{page:t}=e,n=e.entries[t];return`<article class="review">
  <svg width="0" height="0"><defs><linearGradient id="stargold" x2="0" y2="1"><stop stop-color="#fffba2"/><stop offset=".5" stop-color="#ffdc4e"/><stop offset="1" stop-color="#ff9c25"/></linearGradient></defs></svg>
  <header><div class="btn">\u67E5\u770B\u7B2C <b>${t+1}</b> \u9875\uFF0C\u5171 6 \u9875</div>${xc(i.lastTheme)}${_c()}</header>
  <div class="ratingCard">${Mn(n.board)}
  <div class="btn pink sticker">${Ae("heart",39)}${zm[t]}</div></div>
  <section class="author">${Dr[t]}\u3000${rt(n.name)}${!t&&i.player.vip?" \xB7 VIP":""}</section>
  ${t?se("cheer",Ae("gift",44)+" \u9001\u793C\u7269","pink cheerButton"):""}
  <div class="tipCard"><h3>${Ae("board",50)} \u5982\u4F55\u6295\u7968</h3>
  <div>\u2B50 \u6BCF\u9897\u661F\u90FD\u9001\u7ED9\u4F5C\u8005\u73B0\u91D1</div><div>${Ae("cash",39)} \u6BCF\u6B21\u89C2\u770B\u83B7\u5F97 +25 \u73B0\u91D1</div><div>${Ae("clock",39)} \u672A\u70B9\u51FB\u9ED8\u8BA4 3 \u9897\u661F</div></div>
  <div class="rating">${t?vc(e.ratings[t]??3):"\u6B63\u5728\u5C55\u793A\u4F60\u7684\u7A7F\u642D\uFF0C\u7B49\u5F85\u5176\u4ED6\u73A9\u5BB6\u6253\u5206\u2026"}</div>
  <div class="reactions">${gd.map((s,r)=>se("emoji:"+r,s,"",s)).join("")}</div><div class="air"></div>
  <div class="prizeNote">\u89C2\u770B\u5956\u52B1\u3000+ ${pt(e.watch)}</div>
  ${se("nextPage",(t===5?"\u67E5\u770B\u7ED3\u679C":"\u4E0B\u4E00\u9875")+Ae("arrow",40),"green nextPage")}
 </article>`}function _d(i){let{rows:e,me:t,watch:n,saved:s,levelBonus:r,payout:a}=i.run,c=i.player,o=(u,h)=>`<div>${u}<b>+${Ht(h)}</b></div>`;return`<section class="podium"><h2>\u2726\u3000\u8363\u8000\u5C55\u793A\u53F0\u3000\u2726</h2><div>${[1,0,2].map(u=>se("zoom:"+u,`<header>${u===0?Ae("crown",92):""}<b>${["1st","2nd","3rd"][u]}</b></header>${Mn(e[u].board)}<footer>${rt(e[u].name)}\u3000\u2605 ${e[u].stars}</footer>`,"laureate rank"+u)).join("")}</div><p>${Ae("discover",35)} \u70B9\u51FB\u9020\u578B\uFF0C\u653E\u5927\u6B23\u8D4F</p></section><div class="result"><div class="resultHead">${Ae("cup",55)} ${rt(i.lastTheme.name)}</div>
 <div class="resultsList"><div><span>\u540D\u6B21</span><span>\u9020\u578B\u5E08</span><span>\u603B\u661F\u6570</span><span>\u83B7\u5F97\u73B0\u91D1</span></div>${e.map(({i:u,stars:h,cash:d},f)=>`<div class="${u?"":"myRow"}"><span>${["\u{1F947}","\u{1F948}","\u{1F949}"][f]||f+1}</span><span>${Dr[u]}\u3000${ns[u]}${!u&&c.vip?" \xB7 VIP":""}</span><span>\u2B50 ${h}</span><span>${pt(d,"cash",33)}</span></div>`).join("")}</div>
 <div class="breakdown">${t?`
  <strong>\u57FA\u7840\u8D5B\u7EE9 <b>+${t.cash}</b></strong>
  <div class="scoreParts">\u53C2\u8D5B +80\u3000\u4E3B\u9898 +${t.themeBonus}\u3000\u661F\u7EA7 +${t.starBonus}\u3000\u540D\u6B21 +${t.rankBonus}</div>
  <strong>\u4E2A\u4EBA\u8865\u8D34 <b>+${a-t.cash}</b></strong>
  <section>${o("\u89C2\u770B\u6295\u7968",n)}${t.modeBonus?o("\u4E13\u4E1A\u7248 +50%",t.modeBonus):""}${t.vip?o("VIP +25%",t.vip):""}${t.extra?o("2x \u901A\u884C\u8BC1",t.extra):""}${r?o("\u5347\u7EA7\u5956\u52B1",r):""}</section><div class="earnedXP">\u672C\u8F6E\u7ECF\u9A8C +50</div>`:"\u672C\u8F6E\u672A\u53C2\u8D5B"}</div>
 <div class="totalPrize">\u5B9E\u5F97\u73B0\u91D1\u3000+ ${pt(a??0,"cash",57)}</div>
 <div class="endActions">${t&&c.joined?se("saveLook",Ae("album",38)+(s?"\u5DF2\u4FDD\u5B58":"\u4FDD\u5B58\u81F3\u753B\u518C"),"pink"):""}${se("continue","\u7EE7\u7EED\u6DD8\u8D27","green")}</div></div>`}function St(i,e,t=""){return`<div class="veil ${t}"><section class="frame" role="dialog" aria-label="${rt(i)}"><h1>${rt(i)}</h1>${Ba("close")}<div class="inside">${e}</div></section></div>`}function Bm({player:i,ballot:e,catalog:t}){let n=new Set,s=e.votes.indexOf(Math.max(...e.votes));return St("\u6295\u7968\u9009\u62E9\u4E3B\u9898\uFF01",`<div class="cards">${e.choices.map((r,a)=>se("vote:"+a,yd(r,t,a,n)+`<span>${rt(r.name)}</span>
  <em>${e.votes[a]}</em><i class="leader" ${s!==a?"hidden":""}>${Ae("crown",69)}</i>`,"theme"+(e.choice===a?" voted":""),r.hint)).join("")}</div>
  <div class="controls">
   <div class="countdown"><div></div><b data-count></b></div>
   ${se("pick",e.forced?"\u5DF2\u94A6\u70B9":i.passes.choose?"\u94A6\u70B9\u4E3B\u9898":"\u94A6\u70B9\u4E3B\u9898 \xB7 8 \u91D1\u8C46","pink","\u6D88\u8017 "+(i.passes.choose?0:Wt.pick)+" \u91D1\u8C46\u81EA\u9009\u4E3B\u9898")}
   ${se("sit","\u53D6\u6D88\u62A5\u540D")}
   ${se("boost",e.double?"\u5DF2\u5F00\u542F 2x \u6295\u7968":"2x \u6295\u7968 \xB7 6 \u91D1\u8C46","gold","\u6D88\u8017 "+Wt.double+" \u91D1\u8C46")}
  </div>`,"voting")}function Ka(i){let e=[1,2,3,5,7][i];return`<div class="stack">${Array.from({length:e},(t,n)=>`<i style="--x:${n%2?-21:14}px;--y:${Math.floor(n/2)*21}px;--r:${n%2?11:-13}deg">${Ae("cash",100)}</i>`).join("")}<span>\u2726</span><span>\u2726</span></div>`}function vd(i,e){let{player:t,modal:n,catalog:{allItems:s,themes:r},station:a}=i,c=(l,u,h)=>se(l,u+"\u3000"+pt(h,"bean",36),"green"),o=(l,u)=>'<div class="grid">'+l.map(h=>se(u+":"+h.id,bt(h)+"<small>"+rt(h.name)+"</small>")).join("")+"</div>";switch(n){case"vote":return Bm(i);case"pick":return St("\u94A6\u70B9\u4E3B\u9898",`<div class="summary">${pt(t.passes.choose?0:Wt.pick,"bean")}\u3000\u81EA\u9009\u4E00\u4E2A\u4E3B\u9898\u3000<b data-count></b></div><div class="choices">${r.map((l,u)=>se("select:"+u,rt(l.name),e.pick===u?"pink":"",l.hint)).join("")}</div>${se("cancelPick","\u8FD4\u56DE\u6295\u7968")} ${se("confirmPick",e.pick==null?"\u8BF7\u5148\u9009\u62E9\u4E3B\u9898":"\u94A6\u70B9\u300C"+rt(r[e.pick].name)+"\u300D","green")}`,"choose");case"cash":return St(e.missing?"\u8D44\u91D1\u4E0D\u8DB3\uFF1F":"\u73B0\u91D1\u5151\u6362",`<div class="short">${e.missing?"\u4F60\u8FD8\u5DEE "+pt(e.missing)+" \u4E2A\uFF01":"\u5F53\u524D\u73B0\u91D1\u3000"+pt(t.cash)}<div>${pt(t.bean,"bean",39)}</div></div>
 <div class="packs">${Ps.map(([l,u,h],d)=>se("exchange:"+d,`<em class="btn ${d?"pink":"gold"}">${h}</em>${Ka(d)}<b>${Ht(l)}</b><span class="btn green">${pt(u,"bean",41)}</span>`,"pack")).join("")}</div>`,"topup");case"restock":return St("\u8D27\u67DC\u4E0A\u65B0",`<div class="summary">${Ae("clock",53)}\u8DDD\u79BB\u5168\u5E97\u4E0A\u65B0 <b data-stock></b></div>
 <p>\u5168\u5E97\u4E0A\u65B0\u4F1A\u91CD\u65B0\u5F00\u59CB 10 \u5206\u949F\u5012\u8BA1\u65F6\u3002</p>${a?c("single","\u53EA\u5237\u65B0\u672C\u67DC",Wt.station):""} ${c("global","\u5168\u5E97\u4E0A\u65B0",Wt.global)}`);case"preview":return St("\u9AD8\u5B9A\u8BD5\u770B",`<div class="try">${bt(s.get(e.preview),!0)}</div>${se("close","\u8FD4\u56DE\u5C55\u67DC","pink")}`);case"holds":return St("\u6211\u7684\u7559\u8D27",t.holds.size?o([...t.holds.keys()].map(l=>s.get(l)),"held"):"<p>\u5F00\u542F VIP \u540E\uFF0C\u5728\u540A\u724C\u4E0A\u70B9\u51FB\u300C\u7559\u8D27\u300D\u5373\u53EF\u4FDD\u7559\u5355\u54C1\u3002</p>");case"inspect":return St(s.get(e.id).name,`<div class="try">${bt(s.get(e.id))}</div>${se(e.inspectBack||"album","\u8FD4\u56DE\u67E5\u770B")}`);default:return""}}var km=["\u8FDB\u884C\u4E2D","\u83B7\u5956\u699C","\u6211\u7684\u9020\u578B","\u540D\u4EBA\u5802","\u5956\u54C1","\u89C4\u5219"],bd=["clock","cup","hanger","crown","gift","board"],Md=7*864e5,Sd=Date.UTC(2026,11,24,16),Gm=[["\u65B0\u5E74\u4E4B\u591C","rr36_06"],["\u73AB\u7470\u821E\u4F1A","rr44_07"],["\u5B66\u9662\u5047\u65E5","rr28_08"],["\u8212\u9002\u7684\u5C0F\u6728\u5C4B","rr55_07"]],ja=i=>Gm[(i%4+4)%4],kn=()=>Math.floor((Date.now()-Sd)/Md),Mc=i=>Sd+(i+1)*Md,bc=["\u6843\u6843\u9171","\u6817\u5B50\u62FF\u94C1","\u5C0F\u718A\u8F6F\u7CD6","\u6708\u5149\u66F2","\u8584\u8377\u7CD6","\u9752\u67E0","\u7425\u73C0","\u6D1B\u6D1B"],Vm=["rr44_07","rr55_01","rr36_07","rr28_08","rr36_06","rr12_14","rr44_08","rr50_02","rr36_05"],Hm=[["g393","g334","g76","g23","g344","g381"],["g358","g396","g337","g371","g76","g334"],["g338","g380","g357","g393","g344","g81"],["g395","g349","g344","g371","g81","g15"]];function Wm(i){let e=Math.min(Mc(i.round+1),Date.now())-Mc(i.round);return Math.max(0,Math.floor(e/23e3))}function wd(i){let{state:e,ui:t,modal:n,draw:s,practice:r}=i,{player:a,catalog:{allItems:c,lookbooks:o,lookbookMap:l}}=e,u=[...new Set([...Vm.map(I=>l.get(I)),...o].filter(Boolean))],h=I=>l.get(I)||c.get(I)||c.get("g19"),d=(I,A,N=!0)=>`<div class="fashionPrint tint${A%4}">${bt(h(I),N)}
   ${Hm[A%4].map(G=>bt(h(G))).join("")}</div>`,f=()=>n("contest"),m=(I=0)=>{t.eventTab=+I,t.eventDetail=null,f()},x=I=>{t.eventDetail=I,f()};function g(I,A){let[N,G]=ja(I);return`<section class="eventCard"><b>${A?"\u7ACB\u5373\u5F00\u653E":"\u7ACB\u5373\u6295\u7968"}</b>
    ${d(G,(I%4+4)%4)}<h2>${N}</h2>
    <div>${Ae("clock",42)} <span data-deadline="${Mc(A?I:I+1)}"></span></div>
    <small>${A?"\u6295\u7A3F\u622A\u6B62\u540E\u5F00\u59CB\u6295\u7968":"\u4E3A\u4F60\u559C\u6B22\u7684\u9020\u578B\u6295\u7968\uFF0C\u6BCF\u7968\u5956\u52B1 25 \u73B0\u91D1"}</small>
    ${se(A?"enterEvent":"ballotEvent",A?Ae("plane",46)+(a.entries.some(U=>U.round===I)?"\u66F4\u6362\u6295\u7A3F":"\u53C2\u8D5B\u6295\u7A3F"):"\u6295\u7968","pink")}</section>`}function p(){return`<div class="winning">${[1,0,2].map(I=>{var A;return se("eventArt:"+I,'<i class="rosette"><b>'+["1st","2nd","3rd"][I]+"</b></i>"+d((A=u[I])==null?void 0:A.id,I)+"<footer>"+bc[I]+"<span>\u2661 "+["60,281","34,196","32,087"][I]+"</span></footer>","winner rank"+I)}).join("")}</div>
    <div class="topWall"><header>Top 100 ${se("reveal:2","\u89C2\u770B\u63ED\u6653","gold")}</header>
    <div>${u.slice(0,100).map((I,A)=>se("eventArt:"+A,bt(I)+"<small>"+(A+1)+"</small>")).join("")}</div></div>`}function _(){return a.entries.length?'<div class="entries">'+a.entries.map((I,A)=>`<section>${Mn(I.board)}<h3>${ja(I.round)[0]}</h3><b data-votes="${A}"></b>
    ${kn()>I.round+1?se("eventPrize:"+A,I.paid?"\u5DF2\u9886\u53D6":"+500 \u73B0\u91D1","gold"):""}</section>`).join("")+"</div>":'<div class="noEntry"><h2>\u8FD8\u6CA1\u6709\u53C2\u8D5B\u9020\u578B\uFF01</h2>'+se("event:0","\u67E5\u770B\u6BD4\u8D5B","pink")+"</div>"}function E(I){return I===3?'<div class="honors">'+[0,1,2,3].map(A=>{var N;return se("eventArt:"+A,d((N=u[A])==null?void 0:N.id,A)+Ae("crown",38)+bc[A]+" \xB7 "+["\u51AC\u65E5\u4E4B\u661F","\u4EBA\u6C14\u4E4B\u661F","\u642D\u914D\u4E4B\u661F","\u8272\u5F69\u4E4B\u661F"][A])}).join("")+"</div>":`<section class="eventInfo">${Ae(bd[I],92)}<h2>${I===4?"\u6BD4\u8D5B\u5956\u54C1":"\u5982\u4F55\u53C2\u8D5B"}</h2>${(I===4?["\u6BCF\u6B21\u4E8C\u9009\u4E00\u6295\u7968\uFF0C\u7ACB\u5373\u83B7\u5F97 25 \u65F6\u5C1A\u73B0\u91D1\u3002","\u6BCF\u671F\u6295\u7A3F\u4F5C\u54C1\u5728\u6295\u7968\u7ED3\u675F\u540E\uFF0C\u53EF\u5728\u300C\u6211\u7684\u9020\u578B\u300D\u9886\u53D6 500 \u73B0\u91D1\u3002","\u83B7\u5956\u699C\u5C55\u793A\u524D\u4E09\u540D\u53CA\u767E\u5F3A\u7CBE\u9009\uFF0C\u540D\u4EBA\u5802\u6536\u5F55\u5386\u5C4A\u4F18\u79C0\u4F5C\u54C1\u3002"]:["\u6BCF\u5468\u4E94\u96F6\u70B9\u5F00\u542F\u65B0\u4E3B\u9898\uFF0C\u6295\u7A3F\u671F\u4E0E\u6295\u7968\u671F\u5404\u6301\u7EED\u4E00\u5468\u3002","\u4ECE\u753B\u518C\u9009\u4E00\u5957\u9020\u578B\uFF0C\u6216\u73B0\u573A\u521B\u4F5C\u3002\u622A\u6B62\u524D\u53EF\u66F4\u6362\uFF0C\u6BCF\u671F\u4FDD\u7559\u4E00\u5957\u3002","\u6295\u7968\u65F6\u4ECE\u4E24\u5957\u9020\u578B\u4E2D\u9009\u51FA\u66F4\u8D34\u9898\u7684\u4E00\u5957\u3002\u4E2A\u4EBA\u4F5C\u54C1\u4E0E\u6295\u7968\u8FDB\u5EA6\u4FDD\u5B58\u5728\u672C\u673A\u3002","\u672C\u5730\u6F14\u793A\u4E2D\uFF0C\u53C2\u8D5B\u8005\u3001\u5F97\u7968\u4E0E\u699C\u5355\u4E3A\u6A21\u62DF\u6570\u636E\u3002"]).map(A=>"<p>"+A+"</p>").join("")}${se("event:0","\u67E5\u770B\u6BD4\u8D5B","pink")}</section>`}function w(I,A){let N=[["rr55_01","rr55_04","rr55_07","rr55_10"],["rr36_06","rr44_07","rr36_04","rr36_07"],["rr44_04","rr44_07","rr50_02","rr44_08"],["rr28_01","rr28_02","rr28_08","rr28_06"]][(I%4+4)%4];return[0,1].map(G=>N[(A+G+Math.floor(A/3))%4])}function T(I){var N,G;let A;if(I==="entry"&&(A=`<h2>\u6295\u7A3F \xB7 ${ja(kn())[0]}</h2>
    <div class="submitList">${a.album.map((U,X)=>se("submitEntry:"+X,Mn(U.board)+rt(U.title))).join("")}</div>
    ${se("makeEntry",Ae("plus",34)+" \u7ACB\u5373\u642D\u4E00\u5957","pink")}`),I==="vote"){let U=kn(),X=((N=a.contestVotes[U])==null?void 0:N.count)||0,Y=w(U,X);A=`<h2>${ja(U-1)[0]} \xB7 \u9009\u51FA\u4F60\u66F4\u559C\u6B22\u7684\u4E00\u5957</h2><div class="duel">${[0,1].map(ee=>se("cast:"+ee,d(Y[ee],(X+ee+3)%4)+"\u6295\u7ED9\u8FD9\u5957","pink")).join("")}</div><p>\u6BCF\u7968\u5956\u52B1 ${pt(25)} \u73B0\u91D1</p>`}if(I==="art"||I==="reveal"){let U=t.eventIndex;A=`<h2>\u7B2C ${U+1} \u540D \xB7 ${bc[U%8]}</h2>${d((G=u[U])==null?void 0:G.id,U)}
     ${I==="reveal"&&U?se("reveal:"+(U-1),"\u63ED\u6653\u7B2C "+U+" \u540D","gold"):se("eventBack","\u8FD4\u56DE\u5C55\u89C8","pink")}`}return`<div class="eventMask"><section>${se("eventBack",Ae("close",46),"cross")}${A}</section></div>`}let b;function y(I){if(I!=="contest")return null;let A=t.eventTab||0,N=kn();return b=N,St("\u6BD4\u8D5B",`<nav>${km.map((G,U)=>se("event:"+U,Ae(bd[U],48)+G,A===U?"pink":U===4?"gold":"")).join("")}</nav>
    <div class="eventBody">${A===0?'<div class="liveEvents">'+g(N,!0)+g(N-1,!1)+"</div>":A===1?p():A===2?_():E(A)}</div>
    ${t.eventDetail?T(t.eventDetail):""}`,"contest")}function S(I){if(e.modal==="contest"&&b!==kn())return t.eventDetail=null,f();for(let A of I)if(A.hasAttribute("data-votes")){let N=a.entries[+A.dataset.votes];A.textContent=(kn()===N.round?"\u7B49\u5F85\u6295\u7968":kn()===N.round+1?"\u6295\u7968\u4E2D":"\u5DF2\u7ED3\u675F")+" \xB7 \u2661 "+Ht(Wm(N))+" \u7968"}else{let N=Math.ceil((+A.dataset.deadline-Date.now())/6e4);if(N<=0){f();break}A.textContent="\u8FD8\u5269 "+Math.floor(N/1440)+" \u5929 "+Math.floor(N%1440/60)+" \u5C0F\u65F6 "+N%60+" \u5206"}}return{dialog:y,update:S,handlers:{contest:()=>m(),event:m,eventBack:()=>x(null),enterEvent:()=>x("entry"),ballotEvent:()=>x("vote"),makeEntry:()=>r(null,!0),submitEntry:I=>{let A=a.album[+I],N=kn();if(!(A!=null&&A.board.layers.length))return ut("\u8BF7\u5148\u4E3A\u9020\u578B\u6DFB\u52A0\u5355\u54C1");a.entries=a.entries.filter(G=>G.round!==N),a.entries.unshift({board:structuredClone(A.board),round:N}),e.save(),m(2),ut("\u53C2\u8D5B\u6295\u7A3F\u6210\u529F")},cast:I=>{var U,X;let A=(U=a.contestVotes)[X=kn()]??(U[X]={count:0,sides:[0,0]}),N=w(kn(),A.count)[+I];if(!N||t.eventDetail!=="vote")return;let G=A.byLook??(A.byLook={});G[N]=(G[N]||0)+1,A.count++,A.sides[+I]++,a.cash+=25,e.session.votes++,e.save(),s(),ut("\u6295\u7968\u6210\u529F\u3000+"+pt(25))},eventPrize:I=>{let A=a.entries[+I];A.paid||kn()<=A.round+1||(A.paid=!0,a.cash+=500,e.save(),s(),ut("\u53C2\u8D5B\u5956\u52B1\u3000+"+pt(500)))},eventArt:I=>{t.eventIndex=+I,x("art")},reveal:I=>{t.eventIndex=+I,x("reveal")}}}}var Xm='<strong class="brand">SUGAR RACK</strong>',$m='<i class="screws"></i>'.repeat(4),Sc=i=>`<div class="case">${$m}<div class="lining">${i}</div><div class="plaque">\u2726\u3000SUGAR RACK\u3000\u2726</div></div>`;function qm(i,e){let{player:t,commerce:n}=i,s=t.holds.has(e.id),r=e.paidCorner,a=t.owned.has(e.id);return`<section class="tag ${r?"couture":""}">
  <div class="paper"><div class="hole"></div>
   ${r?'<div class="sample">'+bt(e,!0)+"</div>":""}<div class="ribbon">${nd(e)}</div>
   <h2>${rt(e.name)}</h2>
   <div class="seam"></div>
   <div class="price">${pt(n.price(e),e.priceType,68)}${t.vip?"<s>"+e.price+"</s>":"<small>VIP \u4EF7 "+Math.round(e.price*.9)+(r?" \u91D1\u8C46":" \u73B0\u91D1")+"</small>"}</div>
   ${se("buy",Ae(a?"wardrobe":"cart",55)+(a?"\u5DF2\u5165\u6A71":r?"\u91D1\u8C46\u8D2D\u4E70":"\u8D2D\u4E70"),"green buy")}
   <div class="actions">${r?se("preview",Ae("discover",39)+"\u4E00\u952E\u8BD5\u770B","gold"):se("hold",Ae(s?"lock":"crown",43)+(s?"\u5DF2\u7559\u8D27":"\u7559\u8D27"),"gold","VIP \u9501\u5355\uFF0C\u4FDD\u7559\u81F3\u4E0B\u4E00\u8F6E\u4E0A\u65B0")}${se("put","\u653E\u56DE\u53BB")}</div>
  </div>
 </section>`}function Us(i,e,t="",n="",s=bt(i)){return`<button class="piece ${t}" title="${rt(i.name)}" style="--i:${e};${n}" data-do="item:${i.id}">${s}</button>`}function Ym(i,e,t){var o;let n=t.station,s=t.store.stock.versions[n],r=t.piles??(t.piles={});((o=r[n])==null?void 0:o.version)!==s&&(r[n]={version:s,front:6,poses:{}});let a=r[n],c=i.length===5?[[21,35,-16],[48,33,8],[77,37,13],[27,62,12],[64,62,-9]]:[[21,36,-15],[47,34,9],[75,36,-10],[28,65,10],[54,63,-12],[78,64,14]];return Sc(i.filter(l=>l!==e).map((l,u)=>{var b,y;let h=i.indexOf(l),[d,f,m]=c[h],x=Math.sin(s*131+h*43+l.id.charCodeAt(1))*2,g=(b=a.poses)[y=l.id]??(b[y]={x:d+x,y:f+x*.4,r:m+2*x,z:h+1}),[p,_,E,w]=l.thumbBounds||[0,0,256,256],T=[_,256-p-E,256-_-w,p].map(S=>Math.max(0,S/2.56-2)+"%").join(" ");return Us(l,u,"cloth",`left:${g.x}%;top:${g.y}%;rotate:${g.r}deg;z-index:${g.z};--hit:${T}`,bt(l,!e))}).join(""))+(e?Us(e,0,"lifted","",bt(e,!0)):"")}function Td(i,e,t){let n;i.addEventListener("pointerdown",a=>{n&&!n.node.isConnected&&(n=null);let c=a.target.closest(".bin:not(.focused) .cloth");if(!c||n||a.button!==0||!a.isPrimary)return;let o=c.dataset.do.slice(5),l=e.piles[e.station],u=l.poses[o];c.setPointerCapture(a.pointerId),n={node:c,id:o,pile:l,pos:u,pointer:a.pointerId,x:a.clientX,y:a.clientY,px:u.x,py:u.y,start:a.timeStamp,box:c.parentNode.getBoundingClientRect()}});function s(a){if((n==null?void 0:n.pointer)!==a.pointerId)return;let{node:c,pos:o,box:l,pile:u}=n,h=a.clientX-n.x,d=a.clientY-n.y;if(!n.moved&&Math.hypot(h,d)<6)return;n.moved||(n.moved=!0,c.style.zIndex=o.z=++u.front,c.classList.add("dragging"));let f=(m,x)=>Math.min(100-x,Math.max(x,m));o.x=f(n.px+100*h/l.width,18),o.y=f(n.py+100*d/l.height,36),c.style.left=o.x+"%",c.style.top=o.y+"%"}i.addEventListener("pointermove",s);function r(a){if((n==null?void 0:n.pointer)!==a.pointerId)return;a.type==="pointerup"&&s(a);let{node:c,moved:o,id:l,start:u}=n;n=null,c.classList.remove("dragging"),a.type==="pointerup"&&!o&&a.timeStamp-u<500&&t(l)}for(let a of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(a,r);i.addEventListener("click",a=>{a.detail&&a.target.closest(".cloth")&&a.stopPropagation()},!0)}function Zm(i,e){return Sc(["\u661F\u3000\u6CB3","\u6708\u3000\u5149","\u6668\u3000\u9732"].map((n,s)=>`<section class="tray"><div class="engraved">\u2726\u3000${n}\u3000\u2726</div>
 ${i.slice(s*2,s*2+2).map((r,a)=>Us(r,a,"jewel "+(r.id===e.selected?"chosen":""),"",`<div class="velvet">${bt(r)}<i>\u2726</i></div>
 <em class="btn">${pt(e.commerce.price(r),"cash",39)}</em>`)).join("")}</section>`).join("")+'<div class="glass"></div>')}var Km=`<svg class="silk" viewBox="0 0 200 150"><defs><linearGradient id="silk" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#ffead3"/><stop offset=".25" stop-color="#ffa5ad"/><stop offset=".55" stop-color="#d25372"/><stop offset=".78" stop-color="#ffb7b3"/><stop offset="1" stop-color="#ba435a"/></linearGradient></defs>
 <g fill="url(#silk)" stroke="#bc506c" stroke-width="1.2">
 ${[1,-1].map(i=>`<g transform="translate(${i===1?0:200} 0) scale(${i} 1)">
 <path d="M99 62Q82 114 32 122L50 102 24 95Q71 91 88 56Z"/>
 <path d="M103 63Q36 -9 20 40T35 92Q71 94 103 63Z"/>
 <path d="M97 67Q19 52 23 77Q30 109 97 67Z" fill="#b53c60"/>
 <path d="M94 60Q56 26 33 29M94 63L52 48" fill="none" stroke="#ffd3c7" stroke-width="2"/></g>`).join("")}
 <rect x="86" y="48" width="29" height="37" rx="11"/></g></svg>`;function jm(i,e){return Sc(`<div class="boxes">${i.map((t,n)=>Us(t,n,"shoebox "+(t===e?"unboxed":""),"",`<div class="tissue">${bt(t,t===e)}</div>
 <div class="lid"><div class="strap"></div>${Km}${Xm}</div><span class="shoeLabel">${Ae(t.category==="shoes"?"heel":"bag",31)} N\xB0 0${n+1}<i></i></span>`)).join("")}</div>`)}function Jm(i,e,t){let n=i.indexOf(e);return`<div class="rack">
  <div class="wordmark">\u2726\u3000${t?"EXCLUSIVE \xB7 \u9AD8\u5B9A\u9650\u5B9A\u6A71\u7A97":"SUGAR RACK"}\u3000\u2726</div>
  <div class="pole"></div>
  ${i.map((s,r)=>{let a=i.length,c=(r-n+a+Math.floor(a/2))%a-Math.floor(a/2);return Us(s,r,"hanger "+(e===s?"focus":""),`--d:${c};--a:${Math.abs(c)};z-index:${6-Math.abs(c)}`,`<svg viewBox="0 0 400 200"><g fill="none" stroke="#b46435" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"><path d="M165 48a36 36 0 1 1 50 31Q200 88 200 111L24 182H376L200 111"/><path d="M165 48a36 36 0 1 1 50 31Q200 88 200 111L24 182H376L200 111" stroke="#ffdf9d" stroke-width="9"/></g></svg>${bt(s,s===e)}`)}).join("")}
  ${se("slide:-1",Ae("arrow",52),"back","\u4E0A\u4E00\u4EF6")}${se("slide:1",Ae("arrow",52),"","\u4E0B\u4E00\u4EF6")}
 </div>`}function Ad(i){let{station:e,store:t,catalog:{items:n}}=i;if(!e)return"";let s=e==="paid_corner",r=e.endsWith("bin")?"bin":e==="shoes_box"?"shoes":e==="jewelry_case"?"jewelry":"rail",a=t.stock.shelves[e].map(l=>n.get(l)),c=a.find(l=>l.id===i.selected),o=r==="bin"?Ym(a,c,i):r==="jewelry"?Zm(a,i)+(c?Us(c,0,"lifted","",bt(c,!0)):""):r==="shoes"?jm(a,c):Jm(a,c,s);return`<article class="stage ${r} ${c?"focused":""} ${s?"paid":""}"><div class="desk"></div>${o}
 ${a.length?"":'<div class="empty">\u672C\u67DC\u5DF2\u552E\u7F44\u3000'+se("restock","\u7ACB\u5373\u4E0A\u65B0","green")+"</div>"}
 ${c?qm(i,c):""}</article>`}var Os=[{id:"g01",file:"assets/garments/01.png",name:"\u7126\u7CD6\u7F8A\u7F94\u7ED2\u7FFB\u9886\u77ED\u5916\u5957",category:"outerwear",subCategory:"\u77ED\u5916\u5957",badge:"VIP",rarity:"epic",color:"brown",styles:["\u7126\u7CD6","\u7F8E\u62C9\u5FB7","\u6BDB\u7ED2","\u51AC\u65E5","\u76AE\u9769","\u6E29\u67D4","\u5976\u6CB9","\u68D5\u8C03","\u5927\u5730\u8272"],priceType:"cash",price:385,vipOnly:!0,paidCorner:!1,station:"vip_lounge",isNew:!1,thumb:"assets/thumbs/garments/01.webp",styleGroup:"\u97E9\u7CFB\u6E29\u67D4\u5976\u6CB9\u8272",sourceStyles:["\u7126\u7CD6","\u7F8E\u62C9\u5FB7","\u6BDB\u7ED2","\u51AC\u65E5","\u76AE\u9769","\u6E29\u67D4"],releaseWave:"S1_LAUNCH",thumbBounds:[13,12,230,232]},{id:"g02",file:"assets/garments/02.png",name:"\u84DD\u767D\u8D5B\u9053\u77ED\u5939\u514B",category:"outerwear",subCategory:"\u5939\u514B",badge:"",rarity:"rare",color:"blue",styles:["\u7F8E\u5F0F","\u8FD0\u52A8","\u9AD8\u8857","\u673A\u8F66","\u6DF7\u642D","\u672A\u6765","\u8857\u5934","\u673A\u80FD"],priceType:"cash",price:247,vipOnly:!1,paidCorner:!1,station:"tops_bin",isNew:!1,thumb:"assets/thumbs/garments/02.webp",styleGroup:"\u7F8E\u5F0F\u8857\u5934\u8FD0\u52A8",sourceStyles:["\u7F8E\u5F0F","\u8FD0\u52A8","\u9AD8\u8857","\u673A\u8F66","\u6DF7\u642D","\u672A\u6765"],releaseWave:"S1_LAUNCH",thumbBounds:[15,12,226,232]},{id:"g03",file:"assets/garments/03.png",name:"\u82D4\u85D3\u7EFF\u96CF\u83CA\u540A\u5E26",category:"tops",subCategory:"\u540A\u5E26",badge:"",rarity:"common",color:"green",styles:["\u68EE\u7CFB","\u81EA\u7136","\u788E\u82B1","\u7530\u56ED","\u7CBE\u7075","\u590F\u65E5","\u82B1\u56ED","\u6D6A\u6F2B"],priceType:"cash",price:152,vipOnly:!1,paidCorner:!1,station:"tops_bin",isNew:!1,thumb:"assets/thumbs/garments/03.webp",styleGroup:"\u65E5\u7CFB\u68EE\u7CFB\u81EA\u7136",sourceStyles:["\u68EE\u7CFB","\u81EA\u7136","\u788E\u82B1","\u7530\u56ED","\u7CBE\u7075","\u590F\u65E5"],releaseWave:"S1_LAUNCH",thumbBounds:[50,12,156,232]},{id:"g04",file:"assets/garments/04.png",name:"\u6843\u7C89\u683C\u94C6\u9489\u8377\u53F6\u84EC\u88D9",category:"skirts",subCategory:"\u84EC\u88D9",badge:"",rarity:"rare",color:"pink",styles:["\u5343\u79A7","\u751C\u9177","\u683C\u7EB9","\u94C6\u9489","\u5973\u56E2","\u670B\u514B","\u8FA3\u59B9","\u7C89\u8272","\u6447\u6EDA","\u91D1\u5C5E","\u6D6A\u6F2B"],priceType:"cash",price:206,vipOnly:!1,paidCorner:!1,station:"dresses_rack",isNew:!1,thumb:"assets/thumbs/garments/04.webp",styleGroup:"\u5343\u79A7\u8FA3\u59B9 Y2K",sourceStyles:["\u5343\u79A7","\u751C\u9177","\u683C\u7EB9","\u94C6\u9489","\u5973\u56E2","\u670B\u514B"],releaseWave:"S1_LAUNCH",thumbBounds:[12,36,232,184]},{id:"g05",file:"assets/garments/05.png",name:"\u96FE\u84DD\u7EE3\u82B1\u8584\u7EB1\u86CB\u7CD5\u88D9",category:"skirts",subCategory:"\u86CB\u7CD5\u88D9",badge:"",rarity:"rare",color:"blue",styles:["\u65B0\u4E2D\u5F0F","\u523A\u7EE3","\u4ED9\u6C14","\u68A6\u5E7B","\u6D77\u6D0B","\u4F4E\u9971\u548C","\u56FD\u98CE","\u53E4\u5178","\u751C\u7F8E","\u7AE5\u8BDD"],priceType:"cash",price:226,vipOnly:!1,paidCorner:!1,station:"dresses_rack",isNew:!1,thumb:"assets/thumbs/garments/05.webp",styleGroup:"\u65B0\u4E2D\u5F0F\u56FD\u98CE",sourceStyles:["\u65B0\u4E2D\u5F0F","\u523A\u7EE3","\u4ED9\u6C14","\u68A6\u5E7B","\u6D77\u6D0B","\u4F4E\u9971\u548C"],releaseWave:"S1_LAUNCH",thumbBounds:[18,12,220,232]},{id:"g06",file:"assets/garments/06.png",name:"\u51B7\u7070\u659C\u80A9\u6175\u61D2\u536B\u8863",category:"tops",subCategory:"\u536B\u8863",badge:"",rarity:"common",color:"silver",styles:["\u6781\u7B80","\u7070\u8C03","\u6175\u61D2","\u65E5\u5E38","\u4F11\u95F2","\u51B7\u8C03","\u9ED1\u767D","\u6027\u611F","\u8FD0\u52A8"],priceType:"cash",price:138,vipOnly:!1,paidCorner:!1,station:"tops_bin",isNew:!1,thumb:"assets/thumbs/garments/06.webp",styleGroup:"\u6781\u7B80\u9ED1\u767D\u7070",sourceStyles:["\u6781\u7B80","\u7070\u8C03","\u6175\u61D2","\u65E5\u5E38","\u4F11\u95F2","\u51B7\u8C03"],releaseWave:"S1_LAUNCH",thumbBounds:[12,16,232,224]},{id:"g07",file:"assets/garments/07.png",name:"\u66DC\u9ED1\u539A\u5E95\u5207\u5C14\u897F\u957F\u9774",category:"shoes",subCategory:"\u957F\u9774",badge:"",rarity:"rare",color:"black",styles:["\u6781\u7B80","\u9ED1\u767D","\u76AE\u9769","\u4E2D\u6027","\u51AC\u65E5","\u673A\u8F66","\u51B7\u8C03","\u673A\u80FD","\u8857\u5934","\u72EC\u7ACB","\u6469\u767B"],priceType:"cash",price:242,vipOnly:!1,paidCorner:!1,station:"shoes_box",isNew:!1,thumb:"assets/thumbs/garments/07.webp",styleGroup:"\u6781\u7B80\u9ED1\u767D\u7070",sourceStyles:["\u6781\u7B80","\u9ED1\u767D","\u76AE\u9769","\u4E2D\u6027","\u51AC\u65E5","\u673A\u8F66"],releaseWave:"S1_LAUNCH",thumbBounds:[56,12,144,232]},{id:"g08",file:"assets/garments/08.png",name:"\u7389\u5170\u6D41\u82CF\u7EC7\u9526\u978B",category:"shoes",subCategory:"\u7EE3\u82B1\u978B",badge:"",rarity:"rare",color:"blue",styles:["\u56FD\u98CE","\u53E4\u5178","\u523A\u7EE3","\u65B0\u4E2D\u5F0F","\u6C11\u56FD","\u4F18\u96C5","\u6CE2\u897F\u7C73\u4E9A","\u534E\u4E3D","\u793C\u670D"],priceType:"cash",price:259,vipOnly:!1,paidCorner:!1,station:"shoes_box",isNew:!1,thumb:"assets/thumbs/garments/08.webp",styleGroup:"\u65B0\u4E2D\u5F0F\u56FD\u98CE",sourceStyles:["\u56FD\u98CE","\u53E4\u5178","\u523A\u7EE3","\u65B0\u4E2D\u5F0F","\u6C11\u56FD","\u4F18\u96C5"],releaseWave:"S1_LAUNCH",thumbBounds:[12,24,232,208]},{id:"g09",file:"assets/garments/09.png",name:"\u84DD\u767D\u590D\u53E4\u8001\u7239\u978B",category:"shoes",subCategory:"\u8FD0\u52A8\u978B",badge:"",rarity:"common",color:"blue",styles:["\u8FD0\u52A8","\u4F11\u95F2","\u7F8E\u5F0F","\u8857\u5934","\u65E5\u5E38","\u9AD8\u8857","\u590D\u53E4"],priceType:"cash",price:158,vipOnly:!1,paidCorner:!1,station:"shoes_box",isNew:!1,thumb:"assets/thumbs/garments/09.webp",styleGroup:"\u7F8E\u5F0F\u8857\u5934\u8FD0\u52A8",sourceStyles:["\u8FD0\u52A8","\u4F11\u95F2","\u7F8E\u5F0F","\u8857\u5934","\u65E5\u5E38","\u9AD8\u8857"],releaseWave:"S1_LAUNCH",thumbBounds:[12,35,232,186]},{id:"g10",file:"assets/garments/10.png",name:"\u7C89\u4E91\u8936\u76B1\u8774\u8776\u7ED3\u814B\u4E0B\u5305",category:"bags",subCategory:"\u814B\u4E0B\u5305",badge:"",rarity:"common",color:"pink",styles:["\u751C\u7F8E","\u73CD\u73E0","\u8774\u8776\u7ED3","\u6E29\u67D4","\u771F\u4E1D","\u6D6A\u6F2B","\u6CD5\u5F0F","\u590D\u53E4","\u7C89\u8272","\u8774\u8776","\u4ED9\u6C14","\u68A6\u5E7B","\u4F18\u96C5"],priceType:"cash",price:186,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/10.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u751C\u7F8E","\u73CD\u73E0","\u8774\u8776\u7ED3","\u6E29\u67D4","\u771F\u4E1D","\u6D6A\u6F2B"],releaseWave:"S1_LAUNCH",thumbBounds:[16,12,224,232]},{id:"g11",file:"assets/garments/11.png",name:"\u5976\u7EA2\u8774\u8776\u7ED3\u6CE2\u70B9\u957F\u67C4\u5305",category:"bags",subCategory:"\u957F\u67C4\u5305",badge:"\u590D\u53E4",rarity:"common",color:"white",styles:["\u590D\u53E4","\u6CD5\u5F0F","\u7EA6\u4F1A","\u8774\u8776\u7ED3","\u8393\u7EA2","\u5C11\u5973","\u6D6A\u6F2B","\u8774\u8776","\u751C\u7F8E","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:198,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/11.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u590D\u53E4","\u6CD5\u5F0F","\u7EA6\u4F1A","\u8774\u8776\u7ED3","\u8393\u7EA2","\u5C11\u5973"],releaseWave:"S1_LAUNCH",thumbBounds:[22,12,212,232]},{id:"g12",file:"assets/garments/12.png",name:"\u7C89\u68CB\u683C\u5154\u8033\u8774\u8776\u7ED3\u53D1\u7B8D",category:"extras",subCategory:"\u53D1\u7B8D",badge:"",rarity:"common",color:"pink",styles:["\u683C\u7EB9","\u7AE5\u8BDD","\u6D1B\u4E3D\u5854","\u8774\u8776\u7ED3","\u5C11\u5973","\u751C\u7F8E","\u7530\u56ED","\u81EA\u7136","\u7C89\u8272","\u8774\u8776","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:92,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/12.webp",styleGroup:"\u7530\u56ED\u788E\u82B1\u5C11\u5973",sourceStyles:["\u683C\u7EB9","\u7AE5\u8BDD","\u6D1B\u4E3D\u5854","\u8774\u8776\u7ED3","\u5C11\u5973","\u751C\u7F8E"],releaseWave:"S1_LAUNCH",thumbBounds:[24,12,208,232]},{id:"g13",file:"assets/garments/13.png",name:"\u5343\u79A7\u7C89\u6846\u8774\u8776\u7ED3\u773C\u955C",category:"extras",subCategory:"\u773C\u955C",badge:"",rarity:"common",color:"pink",styles:["\u5343\u79A7","\u751C\u9177","\u8774\u8776\u7ED3","\u8857\u5934","\u5973\u56E2","\u6469\u767B","\u8FA3\u59B9","\u7C89\u8272","\u8774\u8776","\u751C\u7F8E","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:106,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/13.webp",styleGroup:"\u5343\u79A7\u8FA3\u59B9 Y2K",sourceStyles:["\u5343\u79A7","\u751C\u9177","\u8774\u8776\u7ED3","\u8857\u5934","\u5973\u56E2","\u6469\u767B"],releaseWave:"S1_LAUNCH",thumbBounds:[12,83,232,90]},{id:"g14",file:"assets/garments/14.png",name:"\u7C89\u7F0E\u8774\u8776\u7ED3\u94F6\u8033\u9489",category:"jewelry",subCategory:"\u8033\u9489",badge:"",rarity:"common",color:"pink",styles:["\u8774\u8776\u7ED3","\u751C\u7F8E","\u7EA6\u4F1A","\u91D1\u5C5E","\u5C11\u5973","\u82AD\u857E","\u7530\u56ED","\u81EA\u7136","\u7C89\u8272","\u8774\u8776","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:129,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/14.webp",styleGroup:"\u7530\u56ED\u788E\u82B1\u5C11\u5973",sourceStyles:["\u8774\u8776\u7ED3","\u751C\u7F8E","\u7EA6\u4F1A","\u91D1\u5C5E","\u5C11\u5973","\u82AD\u857E"],releaseWave:"S1_LAUNCH",thumbBounds:[12,57,232,142]},{id:"g15",file:"assets/garments/15.png",name:"\u5976\u767D\u5C0F\u732B\u8774\u8776\u7ED3\u53D1\u5939",category:"extras",subCategory:"\u53D1\u5939",badge:"",rarity:"common",color:"white",styles:["\u8774\u8776\u7ED3","\u751C\u7F8E","\u5C11\u5973","\u5976\u6CB9","\u6BDB\u7ED2","\u65E5\u5E38","\u6E29\u67D4","\u8774\u8776","\u51AC\u65E5","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:75,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/15.webp",styleGroup:"\u97E9\u7CFB\u6E29\u67D4\u5976\u6CB9\u8272",sourceStyles:["\u8774\u8776\u7ED3","\u751C\u7F8E","\u5C11\u5973","\u5976\u6CB9","\u6BDB\u7ED2","\u65E5\u5E38"],releaseWave:"S1_LAUNCH",thumbBounds:[12,20,232,216]},{id:"g16",file:"assets/garments/16.png",name:"\u5929\u4F7F\u7FBD\u7FFC\u7C89\u5FC3\u6302\u9970",category:"extras",subCategory:"\u6302\u9970",badge:"",rarity:"common",color:"pink",styles:["\u5929\u4F7F","\u7AE5\u8BDD","\u4ED9\u6C14","\u68A6\u5E7B","\u73CD\u73E0","\u534E\u4E3D","\u68EE\u7CFB","\u81EA\u7136","\u7C89\u8272"],priceType:"cash",price:139,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/16.webp",styleGroup:"\u65E5\u7CFB\u68EE\u7CFB\u81EA\u7136",sourceStyles:["\u5929\u4F7F","\u7AE5\u8BDD","\u4ED9\u6C14","\u68A6\u5E7B","\u73CD\u73E0","\u534E\u4E3D"],releaseWave:"S1_LAUNCH",thumbBounds:[22,12,212,232]},{id:"g17",file:"assets/garments/17.png",name:"\u73CD\u73E0\u8774\u8776\u7ED3\u5782\u5760\u6302\u94FE",category:"extras",subCategory:"\u6302\u94FE",badge:"",rarity:"common",color:"white",styles:["\u73CD\u73E0","\u5A5A\u793C","\u8774\u8776\u7ED3","\u53E0\u6234","\u82AD\u857E","\u751C\u7F8E","\u68EE\u7CFB","\u81EA\u7136","\u8774\u8776","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:118,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/17.webp",styleGroup:"\u65E5\u7CFB\u68EE\u7CFB\u81EA\u7136",sourceStyles:["\u73CD\u73E0","\u5A5A\u793C","\u8774\u8776\u7ED3","\u53E0\u6234","\u82AD\u857E","\u751C\u7F8E"],releaseWave:"S1_LAUNCH",thumbBounds:[12,38,232,179]},{id:"g18",file:"assets/garments/18.png",name:"\u751C\u5FC3\u8349\u8393\u7231\u5FC3\u94F6\u624B\u94FE",category:"jewelry",subCategory:"\u624B\u94FE",badge:"",rarity:"common",color:"red",styles:["\u751C\u7F8E","\u5C11\u5973","\u8393\u7EA2","\u4EAE\u8272","\u7EA6\u4F1A","\u91D1\u5C5E","\u7530\u56ED","\u81EA\u7136","\u7AE5\u8BDD"],priceType:"cash",price:162,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/18.webp",styleGroup:"\u7530\u56ED\u788E\u82B1\u5C11\u5973",sourceStyles:["\u751C\u7F8E","\u5C11\u5973","\u8393\u7EA2","\u4EAE\u8272","\u7EA6\u4F1A","\u91D1\u5C5E"],releaseWave:"S1_LAUNCH",thumbBounds:[26,12,204,232]},{id:"g19",file:"assets/garments/19.png",name:"\u7C89\u7F0E\u5FC3\u5F62\u9886\u82AD\u857E\u84EC\u88D9",category:"dresses",subCategory:"\u793C\u670D",badge:"\u9AD8\u5B9A",rarity:"couture",color:"pink",styles:["\u82AD\u857E","\u8774\u8776\u7ED3","\u6D6A\u6F2B","\u6CD5\u5F0F","\u793C\u670D","\u7AE5\u8BDD","\u590D\u53E4","\u7C89\u8272","\u8774\u8776","\u751C\u7F8E","\u4ED9\u6C14","\u68A6\u5E7B","\u534E\u4E3D"],priceType:"bean",price:27,vipOnly:!1,paidCorner:!0,station:"paid_corner",isNew:!1,thumb:"assets/thumbs/garments/19.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u82AD\u857E","\u8774\u8776\u7ED3","\u6D6A\u6F2B","\u6CD5\u5F0F","\u793C\u670D","\u7AE5\u8BDD"],releaseWave:"S1_LAUNCH",thumbBounds:[14,12,228,232]},{id:"g20",file:"assets/garments/20.png",name:"\u6C34\u6D17\u84DD\u8377\u53F6\u8FB9\u6302\u8116\u77ED\u88D9",category:"dresses",subCategory:"\u6302\u8116\u88D9",badge:"\u9AD8\u5B9A",rarity:"couture",color:"blue",styles:["\u6CD5\u5F0F","\u6D6A\u6F2B","\u7EA6\u4F1A","\u5C11\u5973","\u590F\u65E5","\u4ED9\u6C14","\u590D\u53E4","\u6C34\u6D17"],priceType:"bean",price:29,vipOnly:!1,paidCorner:!0,station:"paid_corner",isNew:!1,thumb:"assets/thumbs/garments/20.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u6CD5\u5F0F","\u6D6A\u6F2B","\u7EA6\u4F1A","\u5C11\u5973","\u590F\u65E5","\u4ED9\u6C14"],releaseWave:"S1_LAUNCH",thumbBounds:[36,12,184,232]},{id:"g21",file:"assets/garments/21.png",name:"\u9ED1\u767D\u6CE2\u70B9\u857E\u4E1D\u675F\u8170\u88D9",category:"dresses",subCategory:"\u675F\u8170\u88D9",badge:"\u9AD8\u5B9A",rarity:"couture",color:"black",styles:["\u5343\u79A7","\u8FA3\u59B9","\u675F\u8170","\u6D1B\u4E3D\u5854","\u534E\u4E3D","\u751C\u9177","\u5973\u56E2","\u9ED1\u767D","\u6D6A\u6F2B"],priceType:"bean",price:21,vipOnly:!1,paidCorner:!0,station:"paid_corner",isNew:!1,thumb:"assets/thumbs/garments/21.webp",styleGroup:"\u5343\u79A7\u8FA3\u59B9 Y2K",sourceStyles:["\u5343\u79A7","\u8FA3\u59B9","\u675F\u8170","\u6D1B\u4E3D\u5854","\u534E\u4E3D","\u751C\u9177"],releaseWave:"S1_LAUNCH",thumbBounds:[12,13,232,230]},{id:"g22",file:"assets/garments/22.png",name:"\u9ED1\u7C89\u4EA4\u53C9\u7ED1\u5E26\u9A6C\u4E01\u957F\u9774",category:"shoes",subCategory:"\u957F\u9774",badge:"\u9AD8\u5B9A",rarity:"couture",color:"black",styles:["\u54E5\u7279","\u670B\u514B","\u6697\u9ED1","\u76AE\u9769","\u6447\u6EDA","\u751C\u9177","\u795E\u79D8","\u6027\u611F","\u72EC\u7ACB","\u6469\u767B"],priceType:"bean",price:25,vipOnly:!1,paidCorner:!0,station:"paid_corner",isNew:!1,thumb:"assets/thumbs/garments/22.webp",styleGroup:"\u6697\u9ED1\u54E5\u7279\u98CE",sourceStyles:["\u54E5\u7279","\u670B\u514B","\u6697\u9ED1","\u76AE\u9769","\u6447\u6EDA","\u751C\u9177"],releaseWave:"S1_LAUNCH",thumbBounds:[51,12,154,232]},{id:"g23",file:"assets/garments/23.png",name:"\u7EA2\u5B9D\u77F3\u73CD\u73E0\u7231\u5FC3\u624B\u63D0\u5305",category:"bags",subCategory:"\u624B\u63D0\u5305",badge:"\u9AD8\u5B9A",rarity:"couture",color:"red",styles:["\u73CD\u73E0","\u534E\u4E3D","\u8393\u7EA2","\u5973\u661F","\u793C\u670D","\u590D\u53E4","\u6CD5\u5F0F","\u6D6A\u6F2B","\u751C\u7F8E","\u7AE5\u8BDD"],priceType:"bean",price:30,vipOnly:!1,paidCorner:!0,station:"paid_corner",isNew:!1,thumb:"assets/thumbs/garments/23.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u73CD\u73E0","\u534E\u4E3D","\u8393\u7EA2","\u5973\u661F","\u793C\u670D","\u590D\u53E4"],releaseWave:"S1_LAUNCH",thumbBounds:[38,12,180,232]},{id:"g24",file:"assets/garments/24.png",name:"\u5496\u767D\u857E\u4E1D\u675F\u8170\u82B1\u82DE\u88D9",category:"dresses",subCategory:"\u82B1\u82DE\u88D9",badge:"",rarity:"rare",color:"brown",styles:["\u6CD5\u5F0F","\u590D\u53E4","\u6D6A\u6F2B","\u675F\u8170","\u8336\u4F1A","\u6D1B\u4E3D\u5854","\u68D5\u8C03","\u5927\u5730\u8272"],priceType:"cash",price:360,vipOnly:!1,paidCorner:!1,station:"dresses_rack",isNew:!1,thumb:"assets/thumbs/garments/24.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u6CD5\u5F0F","\u590D\u53E4","\u6D6A\u6F2B","\u675F\u8170","\u8336\u4F1A","\u6D1B\u4E3D\u5854"],releaseWave:"S1_LAUNCH",thumbBounds:[20,12,216,232]},{id:"g25",file:"assets/garments/25.png",name:"\u5976\u767D\u7F0E\u7ED3\u62B9\u80F8\u86CB\u7CD5\u88D9",category:"dresses",subCategory:"\u62B9\u80F8\u88D9",badge:"",rarity:"rare",color:"white",styles:["\u5A5A\u793C","\u5976\u6CB9","\u8774\u8776\u7ED3","\u4ED9\u6C14","\u793C\u670D","\u73CD\u73E0","\u6E29\u67D4","\u8774\u8776","\u751C\u7F8E","\u7AE5\u8BDD","\u68A6\u5E7B","\u534E\u4E3D","\u6027\u611F"],priceType:"cash",price:328,vipOnly:!1,paidCorner:!1,station:"dresses_rack",isNew:!1,thumb:"assets/thumbs/garments/25.webp",styleGroup:"\u97E9\u7CFB\u6E29\u67D4\u5976\u6CB9\u8272",sourceStyles:["\u5A5A\u793C","\u5976\u6CB9","\u8774\u8776\u7ED3","\u4ED9\u6C14","\u793C\u670D","\u73CD\u73E0"],releaseWave:"S1_LAUNCH",thumbBounds:[12,13,232,230]},{id:"g26",file:"assets/garments/26.png",name:"\u975B\u84DD\u6C34\u6D17\u77ED\u725B\u4ED4\u5939\u514B",category:"outerwear",subCategory:"\u5939\u514B",badge:"VIP",rarity:"epic",color:"blue",styles:["\u725B\u4ED4","\u4E39\u5B81","\u6C34\u6D17","\u8857\u5934","\u590D\u53E4","\u673A\u8F66","\u673A\u80FD","\u65E5\u5E38"],priceType:"cash",price:352,vipOnly:!0,paidCorner:!1,station:"vip_lounge",isNew:!1,thumb:"assets/thumbs/garments/26.webp",styleGroup:"\u725B\u4ED4\u98CE\u7A7F\u642D",sourceStyles:["\u725B\u4ED4","\u4E39\u5B81","\u6C34\u6D17","\u8857\u5934","\u590D\u53E4","\u673A\u8F66"],releaseWave:"S1_LAUNCH",thumbBounds:[16,12,224,232]},{id:"g27",file:"assets/garments/27.png",name:"\u7C89\u7F0E\u8774\u8776\u7ED3\u82AD\u857E\u8DDF\u978B",category:"shoes",subCategory:"\u82AD\u857E\u978B",badge:"",rarity:"rare",color:"pink",styles:["\u82AD\u857E","\u6CD5\u5F0F","\u6D6A\u6F2B","\u7EA6\u4F1A","\u73CD\u73E0","\u5A5A\u793C","\u590D\u53E4","\u7C89\u8272","\u8774\u8776\u7ED3","\u8774\u8776","\u751C\u7F8E","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:245,vipOnly:!1,paidCorner:!1,station:"shoes_box",isNew:!1,thumb:"assets/thumbs/garments/27.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u82AD\u857E","\u6CD5\u5F0F","\u6D6A\u6F2B","\u7EA6\u4F1A","\u73CD\u73E0","\u5A5A\u793C"],releaseWave:"S1_LAUNCH",thumbBounds:[12,28,232,201]},{id:"g28",file:"assets/garments/28.png",name:"\u7C89\u718A\u73CD\u73E0\u5F00\u53E3\u6212",category:"jewelry",subCategory:"\u6212\u6307",badge:"VIP",rarity:"epic",color:"pink",styles:["\u73CD\u73E0","\u751C\u7F8E","\u7AE5\u8BDD","\u8774\u8776\u7ED3","\u5C11\u5973","\u7EA6\u4F1A","\u7530\u56ED","\u81EA\u7136","\u7C89\u8272","\u8774\u8776","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:342,vipOnly:!0,paidCorner:!1,station:"vip_lounge",isNew:!1,thumb:"assets/thumbs/garments/28.webp",styleGroup:"\u7530\u56ED\u788E\u82B1\u5C11\u5973",sourceStyles:["\u73CD\u73E0","\u751C\u7F8E","\u7AE5\u8BDD","\u8774\u8776\u7ED3","\u5C11\u5973","\u7EA6\u4F1A"],releaseWave:"S1_LAUNCH",thumbBounds:[14,12,228,232]}];var Pt=["tops_bin","dresses_rack","bottoms_bin","shoes_box","jewelry_case","vip_lounge","paid_corner"],Ni=i=>"g"+String(i).padStart(2,"0"),Ed=[["\u521A\u521A\u5206\u624B",11,1,4],["\u590D\u4EC7\u5973\u914D",22,20,13],["\u5343\u79A7\u8FA3\u59B9Y2K",16,3,5],["\u6D1B\u4E3D\u5854\u751C\u7F8E",10,19,8],["\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",15,24,18],["\u672A\u6765\u4E4B\u7EA6",16,2,11],["\u8FD0\u52A8\u5C11\u5973",9,6,4],["\u751C\u5FC3\u5C11\u5973",10,5,15],["\u795E\u79D8\u7CBE\u7075",17,25,28],["\u5929\u9E45\u4E4B\u821E",8,21,18],["\u51AC\u65E5\u6D6A\u6F2B",12,1,10],["\u68A6\u4E2D\u7684\u5A5A\u793C",28,24,27]].map(([i,...e],t)=>({id:"base"+t,name:i,group:"story",keywords:[i],tags:[i],hint:"\u7528\u559C\u6B22\u7684\u5355\u54C1\u8BE0\u91CA\u300C"+i+"\u300D\u3002",previewIds:e.map(Ni)})),wc=["tops","skirts","pants","dresses","outerwear","shoes","bags","jewelry","extras","beauty"],In=i=>typeof i=="string"&&!!i.trim(),is=i=>Array.isArray(i)&&i.every(In),e0=i=>Array.isArray(i)&&i.length>0&&i.every(e=>In(e==null?void 0:e.id))&&new Set(i.map(e=>e.id)).size===i.length;function Rd(i){let e=new Set(i.map(t=>t.id));return Os.every(t=>e.has(t.id))&&Pt.every(t=>i.filter(n=>n.station===t).length>=6)}function t0(i){return i.every(e=>In(e.file)&&In(e.name)&&wc.includes(e.category)&&is(e.styles)&&e.styles.length&&In(e.color)&&In(e.rarity)&&Pt.includes(e.station)&&Number.isSafeInteger(e.price)&&e.price>0&&e.priceType===(e.station==="paid_corner"?"bean":"cash")&&e.vipOnly===(e.station==="vip_lounge")&&e.paidCorner===(e.station==="paid_corner")&&In(e.thumb)&&["S1_LAUNCH","S2_SEASON","S3_SEASON","S4_SEASON"].includes(e.releaseWave))&&Rd(i)}function Cd(i,e){if(!e)return!1;let t=e.tags??e.keywords??[];if(t.length===1)return i.styles.includes(t[0]);let n=Number(t.includes(i.color));for(let s of i.styles)if(t.includes(s)&&++n>=2)return!0;return!1}function Tc(i,e){if(!["all","s1_launch"].includes(e))throw new RangeError("\u672A\u77E5\u8D27\u6C60 "+e);let t=i.allGarments??i.garments;if(e==="all"||t===Os)return t;let n=t.filter(s=>s.releaseWave==="S1_LAUNCH");if(!Rd(n))throw new RangeError("\u9996\u53D1\u6C60\u7F3A\u5C11\u57FA\u7840\u6B3E\u6216\u8D27\u67DC\u5E93\u5B58\u4E0D\u8DB3");return n}async function Id(i=globalThis.fetch,e=null,t={}){let n=typeof t=="string"?t:t.poolMode??(e==null?void 0:e.poolMode)??"all";async function s(m,x,g){try{let p=e==null?void 0:e[m];if(!e||!e.garments&&!e.themes&&!e.lookbooks){let _=await i("./data/"+m+".json",{cache:"no-store",signal:AbortSignal.timeout(1e4)});if(!_.ok)return g;p=await _.json()}if(e0(p)&&x(p))return p}catch{}return g}let[r,a,c]=await Promise.all([s("garments",t0,Os),s("themes",m=>m.length>=3&&m.every(x=>In(x.name)&&is(x.tags)&&is(x.keywords)&&is(x.previewIds)&&x.previewIds.length===3&&(!x.lookbookIds||is(x.lookbookIds))),Ed),s("lookbooks",m=>m.every(x=>In(x.name)&&Number.isInteger(x.refIndex)&&In(x.file)&&In(x.thumb)&&is(x.styles)&&In(x.color)&&is(x.splitItemIds)),[])]),o=Tc({allGarments:r},n),l=new Map(o.map(m=>[m.id,m])),u=c.filter(m=>!l.has(m.id)),h=new Map(u.map(m=>[m.id,m])),d=a.map((m,x)=>({...m,previewIds:m.previewIds.map((g,p)=>l.has(g)?g:Ed[x%12].previewIds[p]),lookbookIds:(m.lookbookIds??[]).filter(g=>h.has(g)).slice(0,3)})),f=new Map(r.map(m=>[m.id,m]));return{garments:o,allGarments:r,allItems:f,themes:d,items:l,lookbooks:u,lookbookMap:h,poolMode:n}}var Gn=i=>pt(i,"bean",36),n0=["\u9AD8\u5B9A\u76F4\u552E","\u901A\u884C\u8BC1","\u80CC\u666F","\u793C\u7269","\u73B0\u91D1"],i0=["\u6BCF\u65E5","\u793C\u7269","\u4EFB\u52A1"],s0=["bean","board","wheel","gift","cash"],r0=["clock","gift","board"];function Pd(i,e,t,n,s,r,a=""){return St(i,`<nav>${e.map((c,o)=>se(s+":"+o,Ae(t[o],46)+c,n===o?"pink":"")).join("")}</nav><section class="page">${r}</section>${a}`,"club")}var Ld=(i,e)=>`<div class="ribbonTitle">${i}<div>${Qi(e,"bean")}</div></div>`;function Nd(i){let{state:e,ui:t,draw:n,open:s,modal:r,pay:a,editor:c,audio:o}=i,{player:l,commerce:u,session:h,catalog:{allItems:d,allGarments:f,lookbooks:m,lookbookMap:x}}=e,g=()=>za(l),p=(P=0)=>{t.tab=+P,r("shop")},_=(P=0)=>{t.reward=+P,r("gift")};function E(){let P=d.get(e.store.stock.shelves.vip_lounge[0]);return`<div class="vipPage">
   <div class="showcase"><div>${Ae("crown",56)} VIP \u9650\u5B9A</div>${P?bt(P,!0)+"<small>"+rt(P.name)+"</small>":"<small>\u672C\u671F\u5DF2\u552E\u7F44</small>"}</div>
   <div class="features"><h2>${Ae("crown",60)} \u8D35\u5BBE\u4E13\u4EAB\u7279\u6743</h2>
   ${["\u8FDB\u5165 VIP \u5C55\u5385\uFF0C\u9009\u8D2D\u9650\u5B9A\u5355\u54C1","\u5168\u5E97\u5546\u54C1\u4EAB\u53D7 10% \u6298\u6263","\u7559\u8D27\u9501\u5355\uFF0C\u4FDD\u7559\u81F3\u4E0B\u6B21\u4E0A\u65B0","\u6BCF\u65E5\u9886\u53D6 750 \u73B0\u91D1","\u7ED3\u7B97\u73B0\u91D1\u989D\u5916 +25%","VIP \u4E13\u5C5E\u94ED\u724C\u4E0E 10 \u4E2A\u989D\u5916\u753B\u518C\u69FD\u4F4D"].map(($,ne)=>`<div>${Ae(["shop","cash","lock","gift","cup","album"][ne],43)} ${$}</div>`).join("")}
   ${l.vip?se("open:vip_lounge","\u8FDB\u5165 VIP \u5C55\u5385","green"):se("activate",Gn(Wt.vip)+" \u5F00\u901A VIP","green")}</div></div>`}function w(P){if(!P){let ne=e.store.stock.shelves.paid_corner;return Ld("\u672C\u671F\u9AD8\u5B9A\u63A8\u8350",l)+'<div class="coutureGrid">'+ne.map(k=>{let he=d.get(k);return se("find:"+k,bt(he)+"<strong>"+rt(he.name)+"</strong>"+Gn(u.price(he)))}).join("")+(ne.length?"":"<p>\u672C\u671F\u5DF2\u552E\u7F44</p>")+"</div>"}let $=Ld(["","\u6C38\u4E45\u901A\u884C\u8BC1","\u7A7F\u642D\u677F\u80CC\u666F","\u4EBA\u6C14\u793C\u7269","\u65F6\u5C1A\u73B0\u91D1\u5305"][P],l);return P===1?$+`<div class="passes">${Object.entries(hi).map(([ne,[k,he,O,Q]])=>`<div>${Ae(Q,54)}<div>${k}<small>${O}</small></div>${se("pass:"+ne,l.passes[ne]?"\u2713 \u5DF2\u5F00\u901A":Gn(he),l.passes[ne]?"":"green")}</div>`).join("")}</div>`:P===4?$+`<div class="cashLine">\u73B0\u91D1\u4F59\u989D\u3000${pt(l.cash)}</div><div class="packs">${Ps.map(([ne,k,he],O)=>se("exchange:"+O,`<em class="btn ${O?"pink":"gold"}">${he}</em>${Ka(O)}<b>${Ht(ne)}</b><span class="btn green">${Gn(k)}</span>`,"pack")).join("")}</div>`:P===2?$+`<div class="bgGrid">${Ls.slice(4).map((ne,k)=>se("paper:"+(k+4),Ya(k+4)+ne+(l.vip||l.passes["bg"+(k+4)]?" \u2713":Gn(es[k+4])))).join("")}</div>`:$+`<div class="presents">${hc.map(([ne,k,he,O],Q)=>se("send:"+Q,`<b>${k}</b>${ne}<small>\u4EBA\u6C14 +${Ht(O)}</small><span class="btn green">${Q>1?Gn(he):Q===0?"\u6BCF\u65E5\u514D\u8D39":pt(he)}</span>`)).join("")}</div><p>\u9001\u7ED9\u672C\u573A\u9020\u578B\u5E08\uFF0C\u4E3A\u81EA\u5DF1\u7D2F\u79EF\u4EBA\u6C14\u3002\u91D1\u8C46\u793C\u7269\u9644\u5E26\u5168\u5C4F\u64AD\u62A5\u3002</p>`}function T(P){let $=ts(),ne=gc(l,$),k=l.lastDay===$;return P?`<div class="ribbonTitle">${P===1?"\u5728\u7EBF\u793C\u7269":"\u672C\u5C40\u4EFB\u52A1"}</div><div class="missions">${(P===1?pc:fc).map((O,Q)=>{let[ce,Te,Oe,we]=O,je=(P===1?"time":"task")+Q,Be=P===1?h.seconds:h[Te],z=P===1?ce*60:Oe;return`<div>${Ae(P===1?"gift":"board",61)}<div>${P===1?"\u5728\u7EBF "+ce+" \u5206\u949F":ce}<small ${P===1?'data-online="'+z+'"':""}>${P===1?Yn(Math.floor(Be))+" / "+Yn(z):Math.min(Be,z)+" / "+z}</small></div>+${pt(P===1?Te:we)}${se("claim:"+je,h.taken[je]?"\u5DF2\u9886\u53D6":Be>=z?"\u9886\u53D6":"\u8FDB\u884C\u4E2D",Be>=z&&!h.taken[je]?"green":"")}</div>`}).join("")}</div>`:`<div class="ribbonTitle">${Ae("gift",52)} \u8FDE\u7EED\u7B7E\u5230 7 \u5929</div>
  <div class="days">${dc.map((he,O)=>`<div class="${O===ne?"currentDay":""}"><div>\u7B2C ${O+1} \u5929</div>
   ${Ka([0,1,2,2,3,3,4][O])}
   <small>\u65F6\u5C1A\u73B0\u91D1</small>
   <b>+${Ht(he)}</b>${O<ne||O===ne&&k?"<em>\u2713</em>":""}</div>`).join("")}</div>
   ${se("claim:daily",k?"\u4ECA\u65E5\u5DF2\u9886\u53D6":Ae("gift",43)+" \u9886\u53D6","green claimDay")}
   <div class="extras">${se("claim:group",Ae("heart",43)+" \u5173\u6CE8 / \u8BA2\u9605 / \u70B9\u8D5E\u4F5C\u8005 "+(l.group?"\u5DF2\u9886\u53D6":"+"+pt(250,"cash",37)),"pink")}${se("claim:vip",Ae("crown",49)+" VIP \u6BCF\u65E5 "+(l.vipDay===$?"\u5DF2\u9886\u53D6":"+"+pt(750,"cash",37)),"gold")}</div>`}function b(){let P=!!t.private,$=(ne,k,he)=>se("privacy:"+Number(ne),Ae(he,37)+k,P===ne?"pink":"");return St("\u6211\u7684\u9020\u578B\u4E66",`<header class="bookBar">
       <strong>${Ae("album",42)} ${l.album.length} / ${g()} \u9020\u578B</strong>
       ${$(!1,"\u516C\u5F00","eye")}${$(!0,"\u79C1\u4EBA","lock")}
       <b>\u2661 ${l.album.reduce((ne,k)=>ne+(k.likes||0),0)}</b>
       ${l.holds.size?se("holds","\u6211\u7684\u7559\u8D27 \xB7 "+l.holds.size,"gold"):""}
       ${se("slots",Ae("album",40)+"\u66F4\u591A\u680F\u4F4D","green")}
      </header><div class="books">
        ${se("board",'<span><i class="btn pink">'+Ae("plus",45)+"</i></span>\u5168\u65B0\u9020\u578B","newLook")}
        ${l.album.map((ne,k)=>!!ne.private===P?se("read:"+k,Mn(ne.board)+rt(ne.title)):"").join("")}
      </div>`,"library")}function y(){return St("\u670D\u52A1\u5668",`<div class="serverCards">${Object.entries(Cn).map(([P,$])=>{let ne=l.mode===P,k=P==="pro"&&ui(l)<15;return`<section><h2><i>${Ae($.icon,65)}</i>${$.name}</h2>
      <p>${$.desc}</p><strong>${ne?"\u5F53\u524D\u6240\u5728 \xB7 ":""}${Ht($.online)} \u4EBA\u5728\u7EBF</strong>
      ${se("mode:"+P,k?Ae("lock",39)+" Lv.15 \u89E3\u9501":ne?"\u2713 \u5F53\u524D\u6240\u5728":"\u5207\u6362\u8D5B\u573A",k?"locked":ne?"green":"pink")}</section>`}).join("")}</div>`,"servers")}let S={tab:"items",wave:"all",cat:"all",page:0},I={common:"\u666E\u901A",rare:"\u7A00\u6709",epic:"\u53F2\u8BD7",couture:"\u9AD8\u5B9A"},A="\u5168\u90E8 \u4E0A\u88C5 \u534A\u88D9 \u88E4\u88C5 \u8FDE\u8863\u88D9 \u5916\u5957 \u978B\u5C65 \u5305\u888B \u73E0\u5B9D \u914D\u9970 \u7F8E\u5986".split(" "),N=P=>l.owned.has(P.id);function G(P,$=!1){let ne=N(P)?"\u5DF2\u62E5\u6709":$?"\u5F85\u6DD8\u8D27":"\u672A\u89E3\u9501",k=gn[Pt.indexOf(P.station)];return se("find:"+P.id,bt(P)+`<div><b>${I[P.rarity]}</b> \xB7 ${ne}</div><small>${rt(P.name)}</small><span>${k}</span>`,"itemCard "+P.rarity+(P.name.length>16?" longName":"")+(N(P)?" collected":""),P.name)}function U(P){return se("look:"+P.id,bt(P)+"<small>"+rt(P.name)+"</small>","inspiration")}function X(){let P=x.get(t.lookId),$=[...new Set([...P.splitItemIds,...P.nativeItemIds??[]])].map(ne=>d.get(ne)).filter(Boolean);return St(P.name,`<div class="outfit">
      <div>${bt(P,!0)}<strong>${P.styles.slice(0,3).map(rt).join(" \xB7 ")}</strong></div>
      <section><div class="partsTitle">\u5173\u8054\u5355\u54C1\u3000${$.length} \u4EF6\u3000\xB7\u3000\u5DF2\u62E5\u6709 ${$.filter(N).length}</div>
      <div class="parts">${$.map(ne=>G(ne,!0)).join("")||"<p>\u8FD9\u5957\u7A7F\u642D\u4EC5\u4F9B\u7075\u611F\u53C2\u8003\uFF0C\u6682\u65E0\u5173\u8054\u5355\u54C1\u3002</p>"}</div></section>
    </div>${se("discover","\u8FD4\u56DE\u56FE\u9274","pink")}`,"lookDetail")}function Y(){let{tab:P,wave:$,cat:ne}=S,k=P==="looks",he=f.filter(N).length,O=k?m:f.filter(W=>($==="all"||$==="s1"==(W.releaseWave==="S1_LAUNCH"))&&(ne==="all"||W.category===ne)),Q=k?12:24,ce=Math.max(1,Math.ceil(O.length/Q)),Te=S.page=Math.max(0,Math.min(ce-1,S.page)),Oe=O.slice(Te*Q,(Te+1)*Q),we=`<nav class="discoveryTabs">
      ${se("catalogTab:items",Ae("wardrobe",37)+"\u5355\u54C1\u56FE\u9274\uFF08"+Ht(f.length)+"\uFF09",k?"":"pink")}
      ${se("catalogTab:looks",Ae("album",37)+"\u7A7F\u642D\u7075\u611F\uFF08"+m.length+" \u5957\uFF09",k?"pink":"")}
      <strong>\u5DF2\u62E5\u6709 ${Ht(he)}\u3000\xB7\u3000\u672A\u89E3\u9501 ${Ht(f.length-he)}</strong>
      <progress value="${he}" max="${f.length}"></progress></nav>`,Be=`<div class="waves">${[["all","\u5168\u90E8 "+Ht(f.length)],["s1","\u7ECF\u5178\u5E38\u9A7B"],["reserve","\u5178\u85CF\u6269\u5145"]].slice(0,f.length<480?1:3).map(([W,V])=>se("wave:"+W,V,$===W?"pink":"")).join("")}
      <span>\u6536\u96C6\u5956\u52B1</span>${mc.filter(W=>W<=f.length).map(W=>se("claim:goal"+W,Ae(l.redeemed["goal"+W]?"chestOpen":"chest",36)+W+" \u4EF6"+(l.redeemed["goal"+W]?" \u2713":""),he>=W&&!l.redeemed["goal"+W]?"green readyChest":"","\u9886\u53D6 "+W*10+" \u73B0\u91D1")).join("")}</div>
      <nav class="catList">${["all",...wc].map((W,V)=>se("catalogCat:"+W,A[V],ne===W?"pink":"")).join("")}</nav>`,z=`<footer class="pager">\u5171 ${Ht(O.length)} ${k?"\u5957":"\u4EF6"}
      ${se("turn:0","\u9996\u9875")} ${se("turn:"+(Te-1),"\u4E0A\u4E00\u9875")}<b>${Te+1} / ${ce}</b>
      ${se("turn:"+(Te+1),"\u4E0B\u4E00\u9875")} ${se("turn:"+(ce-1),"\u672B\u9875")}</footer>`,de=[0,1].map(W=>m[(Te*2+W+(W?28:6))%m.length]).filter(Boolean),be=k?'<div class="inspirations">'+Oe.map(U).join("")+"</div>":Be+`<div class="catalogSpread"><div class="discovery">${Oe.map(W=>G(W)).join("")||"<p>\u6682\u65E0\u8BE5\u7C7B\u5355\u54C1</p>"}</div>
      <aside><b>\u2726\u3000\u7075\u611F\u7CBE\u9009\u3000\u2726</b>${de.map(U).join("")}${se("catalogTab:looks","\u5168\u90E8\u7A7F\u642D \u203A","gold")}</aside></div>`;return St("\u56FE\u9274",we+be+z,"catalogView")}function ee(P,$){S[P]=$,P!=="page"&&(S.page=0),r("discover")}function Z(P){let $=ns.map((ne,k)=>({name:ne,i:k,value:P?k?[0,1890,3588,977,2286,680][k]:l.popularity:k?l.scores[ne]||0:l.stars})).sort((ne,k)=>k.value-ne.value);return St("\u6392\u884C\u699C",`<div class="summary">${se("rankTab:0","\u672C\u670D\u9B45\u529B\u661F\u699C",P?"":"pink")}${se("rankTab:1","\u5168\u670D\u4EBA\u6C14\u699C",P?"pink":"")}</div><div class="leaders">${$.map(({name:ne,i:k,value:he},O)=>`<div>${["\u{1F947}","\u{1F948}","\u{1F949}"][O]||O+1}\u3000${Dr[k]}\u3000${ne}${!k&&l.vip?" \xB7 VIP":""}<b>${P?"\u2665":"\u2605"} ${Ht(he)}</b></div>`).join("")}</div><small>\u79BB\u7EBF\u6A21\u62DF\u699C \xB7 ${P?"\u8D60\u9001\u793C\u7269\u63D0\u5347\u4EBA\u6C14":"\u53C2\u8D5B\u8D62\u53D6\u9B45\u529B\u661F"}</small>`)}function ae(P){switch(P){case"albumFull":return St("\u753B\u518C\u5DF2\u6EE1","<p>\u53EF\u8FD4\u56DE\u7EE7\u7EED\u7F16\u8F91\uFF0C\u6216\u653E\u5F03\u672C\u6B21\u521B\u4F5C\u3002</p>"+se("continue","\u653E\u5F03\u521B\u4F5C"));case"info":return St(e.lastTheme.name,`<div class="summary">${e.lastTheme.keywords.map(rt).join(" \xB7 ")}</div><p>${rt(e.lastTheme.hint)}</p>${se("close","\u77E5\u9053\u4E86","pink")}`);case"colors":return St("\u9009\u62E9\u989C\u8272",'<div class="colorBox">'+c.colors()+"</div>");case"capacity":return St("\u753B\u677F\u5DF2\u6EE1","<p>\u89E3\u9501 30 \u683C\u5927\u7A7F\u642D\u677F\uFF0C\u53EF\u4EE5\u7EE7\u7EED\u6DFB\u52A0\u5355\u54C1\u3002</p>"+se("pass:large",Gn(hi.large[1])+" \u5F00\u901A","green"));case"trial":return St("\u4FDD\u7559\u8BD5\u7528\u67D3\u8272\uFF1F","<p>\u89E3\u9501\u67D3\u8272\u5957\u88C5\u5373\u53EF\u6C38\u4E45\u4FDD\u7559\uFF0C\u4E5F\u53EF\u4EE5\u8FD8\u539F\u539F\u8272\u540E\u7EE7\u7EED\u3002</p>"+se("strip","\u6E05\u9664\u8BD5\u67D3\u5E76\u7EE7\u7EED")+se("pass:dye",Gn(hi.dye[1])+" \u89E3\u9501\u5E76\u7EE7\u7EED","green"));case"unlockBg":return St(Ls[t.background],Ya(t.background)+se("vip","\u5F00\u901A VIP","gold")+se("paper:"+t.background,Gn(es[t.background])+" \u89E3\u9501\u80CC\u666F","green"));case"vip":return St("\u8D35\u5BBE VIP \u4E13\u4EAB\u7279\u6743",E(),"vipOnly");case"cheer":return St("\u9001\u7ED9 "+e.run.entries[e.run.page].name,w(3),"cheerPanel");case"shop":return Pd("\u65D7\u8230\u5546\u5E97",n0,s0,t.tab??0,"tab",w(t.tab??0));case"gift":return Pd("\u5956\u52B1",i0,r0,t.reward,"rewards",T(t.reward));case"bean":return St(t.gap?"\u91D1\u8C46\u4E0D\u8DB3":"\u91D1\u8C46\u4F59\u989D",`<div class="summary">${Gn(l.bean)} \u91D1\u8C46</div>
        <p>${t.gap?"\u8FD8\u5DEE "+t.gap+" \u91D1\u8C46\u3002":""}\u5F53\u524D\u4E3A\u6F14\u793A\u94B1\u5305\uFF0C\u53EF\u8BD5\u8D2D\u5546\u54C1\uFF0C\u4E0D\u6D89\u53CA\u771F\u5B9E\u4ED8\u6B3E\u3002</p>${se("close","\u77E5\u9053\u4E86","pink")}`);case"servers":return y();case"slots":return St("\u6269\u5C55\u753B\u518C","<p>\u6C38\u4E45\u589E\u52A0 10 \u4E2A\u9020\u578B\u680F\u4F4D\uFF0C\u5F53\u524D\u5171 "+g()+" \u4E2A\u3002</p>"+se("addSlots",Gn(Wt.slots)+" \u786E\u8BA4\u6269\u5C55","green"));case"zoom":{let $=e.run.rows[t.zoom];return St(["\u51A0\u519B","\u4E9A\u519B","\u5B63\u519B"][t.zoom]+" \xB7 "+$.name,'<div class="enlarged">'+Mn($.board)+"</div>"+[1,0,2].map(ne=>se("zoom:"+ne,["\u51A0\u519B","\u4E9A\u519B","\u5B63\u519B"][ne],t.zoom===ne?"gold":"")).join(""))}case"album":return b();case"read":case"removeLook":{let $=l.album[t.look];return St(P==="read"?$.title:"\u786E\u5B9A\u79FB\u9664\u8FD9\u5F20\u9020\u578B\uFF1F",`<div class="readLook">${Mn($.board)}</div>${se("album","\u8FD4\u56DE\u753B\u518C")}${se("visibility",$.private?"\u8BBE\u4E3A\u516C\u5F00":"\u8BBE\u4E3A\u79C1\u4EBA","gold")}${se("remix","\u7F16\u8F91\u9020\u578B","pink")}${se(P==="read"?"removeLook":"erase",P==="read"?"\u79FB\u9664":"\u786E\u8BA4\u79FB\u9664")}`)}case"lookDetail":return X();case"discover":return Y();case"rank":return Z(0);case"popular":return Z(1);case"settings":case"more":return St("\u66F4\u591A\u4E0E\u8BBE\u7F6E",`<div class="level"><b>${Ae("cup",56)} \u7B49\u7EA7 Lv.${ui(l)}</b><span>\u7ECF\u9A8C ${l.xp%250} / 250</span>
          <progress value="${l.xp%250}" max="250"></progress>
          <p>\u8FBE\u5230 Lv.15 \u89E3\u9501\u300C\u4E13\u4E1A\u7248\u300D\u8D5B\u573A \xB7 6 \u5206\u949F / 1.5\xD7 \u73B0\u91D1 / 20 \u4EF6\u5BB9\u91CF</p>
          <small>\u6BCF\u8F6E\u53C2\u8D5B +50 \u7ECF\u9A8C\uFF0C\u6BCF\u6B21\u5347\u7EA7\u8D60\u9001 ${Fa} \u73B0\u91D1</small></div>
          <div class="settingsGrid">${[["music","\u80CC\u666F\u97F3\u4E50"],["effects","\u4EA4\u4E92\u97F3\u6548"]].map(([$,ne])=>se("setting:"+$,ne+"\u3000"+(l.settings[$]?"\u5F00":"\u5173"),l.settings[$]?"green":"")).join("")}
          ${l.mode==="free"?se("servers","\u5207\u6362\u8D5B\u573A","pink"):se("toggle",l.joined?"\u53D6\u6D88\u62A5\u540D":"\u62A5\u540D\u4E0B\u8F6E","pink")}</div>
          <input id="coupon" placeholder="\u8F93\u5165\u5151\u6362\u7801" maxlength="24">${se("redeem","\u5151\u6362","green")}`,"settingsPanel");default:return null}}function j(P){if(P==="vip"&&!l.vip)return r("vip");let $=ad(e,P);$?(o.fx("buy"),n(),ut("\u5DF2\u9886\u53D6\u3000+"+pt($))):ut("\u5C1A\u672A\u8FBE\u6210\u6216\u5DF2\u7ECF\u9886\u53D6")}return{handlers:{shop:()=>p(),tab:p,gift:()=>_(),rewards:_,claim:j,mode:P=>{if(P==="pro"&&ui(l)<15)return ut("\u8FBE\u5230 Lv.15 \u5373\u53EF\u8FDB\u5165\u4E13\u4E1A\u7248");e.switchMode(P,Date.now()/1e3)?ut("\u5DF2\u5207\u6362\u81F3"+Cn[P].name):r(null)},privacy:P=>{t.private=!!+P,r("album")},visibility:()=>{let P=l.album[t.look];t.private=P.private=!P.private,e.save(),r("read")},addSlots:()=>a(()=>u.spend(Wt.slots,()=>l.slots+=10,"bean","album.slots"),()=>{e.modal="album",n(),ut("\u5DF2\u589E\u52A0 10 \u4E2A\u9020\u578B\u680F\u4F4D")}),pass:P=>{if(l.passes[P])return ut("\u5DF2\u62E5\u6709\u6B64\u901A\u884C\u8BC1");let $=e.modal==="trial";a(()=>u.spend(hi[P][1],()=>l.passes[P]=!0,"bean","pass."+P),()=>{if(o.fx("buy"),$)return i.finish();e.modal!=="shop"&&(e.modal=null),n(),ut("\u5DF2\u5F00\u901A \xB7 "+hi[P][0])})},paper:P=>{let $=+P,ne=()=>{e.phase==="edit"?c.changeBg($):n()};if(l.vip||l.passes["bg"+P])return ne();a(()=>u.spend(es[$],()=>l.passes["bg"+P]=!0,"bean","bg."+P),()=>{o.fx("buy"),ne(),ut("\u5DF2\u89E3\u9501 \xB7 "+Ls[$])})},send:P=>{let[$,ne,k,he]=hc[P],O=ts();if(+P==0&&l.roseDay===O)return ut("\u4ECA\u5929\u5DF2\u8D60\u9001\u514D\u8D39\u73AB\u7470");a(()=>u.spend(k,()=>{l.popularity+=he,+P||(l.roseDay=O)},+P>1?"bean":"cash","gift."+P),()=>{e.modal==="cheer"?r(null):n(),o.fx("cheer");let Q=e.phase==="review"?"\u9001\u7ED9"+e.run.entries[e.run.page].name:"\u9001\u51FA";ut(`<span class="broadcast">${ne}\u3000${Q}\u300C${$}\u300D\u3000\u4EBA\u6C14 +${Ht(he)}\u3000${ne}</span>`)})},redeem:()=>{let P=at("#coupon").value.trim().toUpperCase();if(!["THRIFT888","SUGAR2026"].includes(P))return ut("\u5151\u6362\u7801\u65E0\u6548");j(P)},setting:P=>{l.settings[P]=!l.settings[P],o.sync(),e.save(),i.debugBar(),n()},read:P=>{t.look=+P,r("read")},erase:()=>{l.album.splice(t.look,1),e.save(),r("album")},remix:()=>i.practice(l.album[t.look]),catalogTab:P=>ee("tab",P),wave:P=>ee("wave",P),catalogCat:P=>ee("cat",P),turn:P=>ee("page",Number(P)),look:P=>{t.lookId=P,r("lookDetail")},find:P=>{if(l.owned.has(P)){t.inspectBack=e.modal,t.id=P,r("inspect");return}let $=d.get(P).station;l.stock.shelves[$].includes(P)?s($,P):ut("\u6682\u672A\u5230\u8D27\uFF0C\u8BF7\u7B49\u4E0B\u6B21\u4E0A\u65B0")},rankTab:P=>r(+P?"popular":"rank"),saveLook:()=>{let P=e.run;if(!P||P.saved||!P.practice&&(!P.me||e.phase!=="result"))return;if(!P.editing&&l.album.length>=g())return ut("\u753B\u518C\u5DF2\u6EE1\uFF0C\u8BF7\u5148\u79FB\u9664\u65E7\u9020\u578B");let $=structuredClone(P.practice?P.board:P.me.board);P.editing?P.editing.board=$:(P.practice||(t.private=!1),l.album.unshift({title:P.practice?"\u81EA\u7531\u642D\u914D "+(l.album.length+1):e.lastTheme.name,theme:e.lastTheme.id,board:$,private:!!t.private})),P.saved=!0;let ne=e.save();n(),ut(ne?"\u5DF2\u4FDD\u5B58\u81F3\u6211\u7684\u9020\u578B\u4E66":"\u5B58\u50A8\u4E0D\u53EF\u7528\uFF0C\u4EC5\u672C\u6B21\u4F1A\u8BDD\u53EF\u67E5\u770B")}},dialog:ae}}var Dd=[[53,57,60,64,67],[52,55,59,62,67],[50,53,57,60,64],[48,53,55,58,62],[53,57,60,64,69],[52,55,59,62,65],[50,53,57,60,65],[48,52,55,59,62]],a0=[[69,67],[64,62],[65,69],[67,62],[72,69],[67,65],[64,60],[62,64]];function Ud(i){let e,t,n,s,r,a=0;function c(){e&&(t.gain.setTargetAtTime(i.music?.31:0,e.currentTime,.03),n.gain.setTargetAtTime(i.effects?.55:0,e.currentTime,.02))}function o(){if(window.AudioContext){if(!e){e=new AudioContext;let m=e.createBiquadFilter(),x=e.createDynamicsCompressor();m.type="lowpass",m.frequency.value=1390,m.Q.value=.36,m.connect(x).connect(e.destination),t=e.createGain(),n=e.createGain(),t.connect(m),n.connect(m),s=e.createBuffer(1,e.sampleRate,e.sampleRate);let g=s.getChannelData(0);for(let p=0;p<g.length;p++)g[p]=Math.random()*2-1;r=e.currentTime+.08,c(),d(),setInterval(d,180)}e.state==="suspended"&&e.resume()}}for(let m of["pointerdown","keydown"])window.addEventListener(m,o,{capture:!0});document.addEventListener("visibilitychange",()=>{document.hidden?e==null||e.suspend():e==null||e.resume()});function l(m,x,g,p,_,E=.022){let w=e.createGain();w.gain.setValueAtTime(0,g),w.gain.linearRampToValueAtTime(p,g+E),w.gain.exponentialRampToValueAtTime(1e-4,g+_),m.connect(w).connect(x),m.start(g),m.stop(g+_+.03)}function u(m,x,g,p,_){let E=440*2**((m-69)/12);for(let[w,T,b]of[[1,1,1],[2.003,.19,.43],[3.01,.05,.22]]){let y=e.createOscillator();y.frequency.value=E*w,l(y,_,x,g*T,p*b)}}function h(m,x,g){let p=e.createBufferSource();p.buffer=s,l(p,g,m,x,.32,.056)}function d(){if(r<e.currentTime&&(r=e.currentTime+.05),r>e.currentTime+.45)return;let m=60/76,x=a++%8;if(i.music){Dd[x].forEach((g,p)=>u(g,r+p*.021,p?.083:.155,3.5,t)),u(Dd[x][0],r+m*2.04,.092,1.87,t),a0[x].forEach((g,p)=>u(g,r+m*(1.56+p*1.27),.085,1.95,t));for(let g of[1.01,3.02])h(r+m*g,.048,t)}r+=4*m}function f(m,x){if(!e||!i.effects)return;let g=e.currentTime+.008;(m==="cloth"||m==="lid")&&(h(g,.26,n),h(g+.104,.18,n));let p={buy:[60,64,69],dye:[62,67,71],lid:[48,55],rate:[[53,57,60,64,67][x-1]],cheer:[53,57,60,64,67,72],tap:[57]}[m];p==null||p.forEach((_,E)=>u(_,g+E*.073,m==="tap"?.057:.153,m==="cheer"?2.35:m==="tap"?.17:.86,n))}return{fx:f,sync:c,get context(){return e}}}var Od=10;function zd(i,e,t){let{player:n,catalog:s}=i;function r(d,f,m=0){Object.assign(i,{phase:d,modal:null,station:null,selected:null,end:f+m}),i.onChange("phase")}function a(d,f,m=!1,x={layers:[],bg:0}){n.starter||(rd(n,s.allItems,["g03","g05","g09","g10","g14","g15","g13","g75"]),n.starter=!0,i.save()),i.lastTheme=d,i.run={board:structuredClone(x),practice:m,page:0,ratings:{},watch:0,saved:!1},r("edit",f,m?1/0:Cn[n.mode].seconds),i.onBoard(d)}function c(d){if(i.phase!=="edit")return;let f=i.run;if(!n.passes.dye)for(let m of f.board.layers)m.hue=0;if(f.practice)return u(d);f.entries=[{name:ns[0],board:structuredClone(f.board)},...fd(s,i.lastTheme,e)],r("review",d,Od)}function o(d){let f=i.run;i.phase!=="review"||!f.page||d<1||d>5||(f.ratings[f.page]||i.session.votes++,f.ratings[f.page]=d)}function l(d){if(i.phase!=="review")return;let f=i.run;if(f.page<5){f.page++,f.watch+=25,r("review",d,Od);return}f.rows=pd(f.entries,f.ratings,s.allItems,i.lastTheme,n,f.watch),f.me=f.rows.find(p=>!p.i);let m=ui(n);n.xp+=50,f.levelBonus=(ui(n)-m)*Fa,f.payout=f.me.total+f.levelBonus,n.cash+=f.payout,n.top3Looks=structuredClone(f.rows.slice(0,3).map(({name:p,board:_,stars:E})=>({name:p,board:_,stars:E}))),n.stars+=f.me.stars,i.session.rounds++;for(let p of f.rows)p.i&&(n.scores[p.name]=(n.scores[p.name]||0)+p.stars);let{name:x,board:g}=f.rows[0];n.champion={name:x,board:g,ids:g.layers.map(p=>p.id)},i.save(),i.onChange("champion"),r("podium",d,2.6)}function u(d){i.run=null,r("lobby",d,n.mode==="free"?1/0:t)}function h(d){i.phase==="edit"&&!i.run.practice?c(d):i.phase==="review"?l(d):i.phase==="podium"&&r("result",d)}return{begin:a,submit:c,rate:o,nextPage:l,leave:u,advance:h}}var Ja=600;function Ur(i,e=Math.random){let t=i.slice();for(let n=t.length-1;n>0;n--){let s=Math.floor(e()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t}function o0(i,e){let t=2166136261;for(let n of i){let s=n.id+"@"+n.station+",";for(let r=0;r<s.length;r++)t=Math.imul(t^s.charCodeAt(r),16777619)}return"m3/"+e+"/"+i.length+"/"+(t>>>0).toString(36)}function Fd(i,e,t,n=Math.random,s={}){let{items:r}=i,a,c,o=s.theme,l=e.stock,u={shelves:{},versions:{},next:t+Ja};function h(T){let b=Tc(i,T);if(b!==i.garments){i.allGarments??(i.allGarments=i.garments),i.garments=b,r.clear();for(let y of b)r.set(y.id,y)}if(i.poolMode=T,c=o0(b,T),a=Object.fromEntries(Pt.map(y=>[y,b.filter(S=>S.station===y)])),b===Os)for(let y of Pt){let S=a[y];for(let I of b){if(S.length>=6)break;!I.vipOnly&&!I.paidCorner&&!S.includes(I)&&y!=="paid_corner"&&S.push(I)}}u.stamp=c,u.poolMode=T}h(s.poolMode??i.poolMode??"all");let d=(l==null?void 0:l.stamp)===c&&Number.isFinite(l.next)&&Pt.every(T=>{var y,S;let b=(y=l.shelves)==null?void 0:y[T];return Number.isSafeInteger((S=l.versions)==null?void 0:S[T])&&Array.isArray(b)&&b.length<=6&&new Set(b).size===b.length&&b.every(I=>a[T].includes(r.get(I)))});d?Object.assign(u,l):e.holds.clear(),e.stock=u;function f(){let T=o??s.currentTheme??i.currentTheme??s.upcomingTheme??i.upcomingTheme,b=typeof T=="function"?T():T;return typeof b=="string"?i.themes.find(y=>y.id===b):b}function m(T,b){var N;if(b<=0||!T.length)return[];let y=Ur(T,n);if(!((N=e.passes)!=null&&N.lucky)||b>=y.length)return y.slice(0,b);let S=G=>["rare","epic","couture"].includes(G.rarity),I=y.filter(S),A=Math.min(b,I.length,Math.floor(2*b*I.length/y.length+n()));return Ur([...I.slice(0,A),...y.filter(G=>!S(G)).slice(0,b-A)],n)}function x(T,b,y,S=1){let I=u.versions[T]=(u.versions[T]||0)+S,A=new Set;for(let[Y,ee]of e.holds)ee.station===T&&(ee.until<I||e.owned.has(Y)||!a[T].includes(r.get(Y))?e.holds.delete(Y):A.size<6&&A.add(Y));let N=Math.min(a[T].length,Math.max(b,A.size)),G=a[T].filter(Y=>!A.has(Y.id)&&!e.owned.has(Y.id)),U=new Set(u.shelves[T]),X=(Y,ee)=>{for(let Z of m(Y,Math.min(ee,N-A.size)))A.add(Z.id)};if(y){let Y=G.filter(ae=>Cd(ae,y)),ee=N===6?3:n()<.5?2:3,Z=Y.filter(ae=>!U.has(ae.id));X(Z.length>=ee?Z:Y,ee)}X(G.filter(Y=>!A.has(Y.id)&&!U.has(Y.id)),N),X(G.filter(Y=>!A.has(Y.id)),N),X(a[T].filter(Y=>e.owned.has(Y.id)&&!A.has(Y.id)),N),u.shelves[T]=[...A]}function g(T){let b=f(),y=new Set(Ur(Pt,n).slice(0,3));for(let S of Pt)x(S,y.has(S)?6:5,b,T)}function p(T,b){if(b){x(b,n()<.5?5:6,f());return}g(1),u.next=T+Ja}function _(T,b=t){return T===u.poolMode?!1:(h(T),p(b),!0)}function E(T){if(t=T,i.poolMode!==u.poolMode)return _(i.poolMode,T);if(T<u.next)return!1;let b=1+Math.floor((T-u.next)/Ja);return g(b),u.next+=b*Ja,!0}function w(T,b){let y=u.shelves[T];y.includes(b)&&y.splice(y.indexOf(b),1),e.holds.delete(b)}return d?E(t):p(t),{stock:u,refresh:p,tick:E,remove:w,setPoolMode:_,setTheme(T){o=T}}}var l0=["\u6843\u6843\u9171","Rin","\u5C0F\u718A\u8F6F\u7CD6","Miu","\u6817\u5B50","\u96FE\u5C9B\u84DD"];function Bd(i){return l0.map((e,t)=>({name:e,time:1+t*2.38,choice:Math.floor(i()*3)}))}var di=45,Qa=16;function kd(i,e,t,n=Math.random){let s=e.read(),r=()=>e.save(s),a=i.poolMode,c=Fd(i,s,t,n,{poolMode:a}),o=id(s,c,r),l={player:s,store:c,commerce:o,catalog:i,station:null,selected:null,phase:"lobby",end:s.mode==="free"?1/0:t+di,switchMode(p,_){return!Object.hasOwn(Cn,p)||l.run||p===s.mode||p==="pro"&&ui(s)<15?!1:(s.mode=p,p!=="free"&&(s.joined=!0),Object.assign(l,{phase:"lobby",end:p==="free"?1/0:_+di,modal:null,ballot:null}),r(),l.onChange("phase"),!0)},ballot:null,lastTheme:null,modal:null,history:[],session:{seconds:0,buys:0,rounds:0,votes:0,taken:{}},onBoard:()=>{},onChange:()=>{},save:r};c.setTheme(()=>{let p=l.ballot;return p?p.forced??p.choices[p.votes.indexOf(Math.max(...p.votes))]:l.lastTheme}),Object.assign(l,zd(l,n,di)),r();function u(p,_=Ur(i.themes,n).slice(0,3)){l.phase!=="lobby"||!s.joined||s.mode==="free"||(l.end=p+Qa,l.phase="vote",l.ballot={choices:_,votes:[0,0,0],choice:null,double:!1,forced:null,ai:Bd(n),participating:s.joined},l.station=l.selected=null,l.modal="vote",l.onChange("start"))}function h(p){let _=l.ballot;if(!_||!_.participating||_.forced||!_.choices[p])return;let E=_.double?2:1;_.choice!==null&&(_.votes[_.choice]-=E),_.choice=p,_.votes[p]+=E,l.onChange("vote")}function d(){let p=l.ballot;p&&(p.choice!==null&&(p.votes[p.choice]-=p.double?2:1),p.choice=null,p.participating=!1,s.joined=!1,r(),l.modal=null,l.onChange("sit"))}function f(){let p=l.ballot;return!(p!=null&&p.participating)||p.double||p.forced?{error:"unavailable"}:o.spend(Wt.double,()=>{p.double=!0,p.choice!==null&&p.votes[p.choice]++},"bean","round.double")}function m(p){let _=l.ballot;return!(_!=null&&_.participating)||_.forced||!i.themes.includes(p)?{error:"unavailable"}:o.spend(s.passes.choose?0:Wt.pick,()=>{_.forced=p},"bean","round.pick")}function x(p){if(c.tick(p)&&(l.selected=null,r(),l.onChange("stock")),l.phase==="lobby"&&(!s.joined||s.mode==="free")){p>=l.end&&(l.end=p+di);return}l.phase==="lobby"&&p>=l.end?u(p):p>=l.end&&l.advance(p);let _=l.ballot;if(!_)return;for(;_.ai.length&&_.ai[0].time<=Qa-l.end+p;)_.votes[_.ai.shift().choice]++,l.onChange("vote");if(p<l.end)return;let E=l.lastTheme=_.forced??_.choices[_.votes.indexOf(Math.max(..._.votes))];l.history.unshift(E),l.history.length>10&&l.history.pop(),l.phase="lobby",l.ballot=null,l.end=p+di,["vote","pick"].includes(l.modal)&&(l.modal=null),_.participating?l.begin(E,p):l.onChange("finish")}function g(p,_){s.champion={name:p,ids:_.filter(E=>i.allItems.has(E)).slice(0,6)},r(),l.onChange("champion")}return Object.assign(l,{tick:x,start:u,choose:h,sit:d,boost:f,pick:m,champion:g})}var Gd="sugar-rack.m1.v1";function Ac(i){let e=!0;function t(){try{let s=JSON.parse((i==null?void 0:i.getItem(Gd))||"{}"),r=(a,c)=>Number.isSafeInteger(a)&&a>=0?a:c;return{cash:r(s.cash,1760),bean:r(s.bean,180),slots:r(s.slots,0),top3Looks:Array.isArray(s.top3Looks)?s.top3Looks:[],mode:Object.hasOwn(Cn,s.mode)&&(s.mode!=="pro"||r(s.xp,0)>=3500)?s.mode:"classic",entries:Array.isArray(s.entries)?s.entries:[],contestVotes:s.contestVotes||{},vip:!!s.vip,owned:new Set(s.owned),holds:new Map(s.holds),stock:s.stock,champion:s.champion,claimed:s.claimed,passes:s.passes||{},fresh:s.fresh||{},favorites:s.favorites||{},seen:s.seen||{},xp:r(s.xp,0),stars:r(s.stars,0),popularity:r(s.popularity,0),album:Array.isArray(s.album)?s.album:[],starter:!!s.starter,settings:{music:!0,effects:!0,...s.settings,firstPerson:!1},streak:r(s.streak,0),roseDay:s.roseDay,lastDay:s.lastDay,vipDay:s.vipDay,group:!!s.group,redeemed:s.redeemed||{},scores:s.scores||{},joined:s.joined!==!1}}catch{return e=!1,Ac(null).read()}}function n(s){try{return i==null||i.setItem(Gd,JSON.stringify({...s,owned:[...s.owned],holds:[...s.holds]})),!!i}catch{e=!1}}return{read:t,save:n,get available(){return e}}}var Of=0,fu=1,zf=2;var ya=1,Ff=2,br=3,En=0,mn=1,an=2,Ms=0,Mr=1,Ss=2,pu=3,mu=4,Bf=5;var ws=100,kf=101,Gf=102,Vf=103,Hf=104,Wf=200,Xf=201,$f=202,qf=203,gu=204,yu=205,Yf=206,Zf=207,Kf=208,jf=209,Jf=210,Qf=211,ep=212,tp=213,np=214,Oo=0,zo=1,Fo=2,nr=3,Bo=4,ko=5,Go=6,Vo=7,xu=0,ip=1,sp=2,ii=0,_u=1,vu=2,bu=3,Mu=4,Su=5,wu=6,Tu=7,eu="attached",rp="detached",Au=300,Ci=301,Xi=302,Ts=303,xa=304,Bi=1e3,Ln=1001,ir=1002,Ct=1003,Sr=1004;var _a=1005;var $t=1006,ol=1007;var si=1008;var vn=1009,Eu=1010,Ru=1011,wr=1012,ll=1013,$n=1014,Jt=1015,Rn=1016,cl=1017,ul=1018,As=1020,Cu=35902,Iu=35899,Pu=1021,Lu=1022,bn=1023,Jn=1026,ri=1027,hl=1028,dl=1029,$i=1030,fl=1031;var pl=1033,va=33776,ba=33777,Ma=33778,Sa=33779,ml=35840,gl=35841,yl=35842,xl=35843,_l=36196,vl=37492,bl=37496,Ml=37488,Sl=37489,wa=37490,wl=37491,Tl=37808,Al=37809,El=37810,Rl=37811,Cl=37812,Il=37813,Pl=37814,Ll=37815,Nl=37816,Dl=37817,Ul=37818,Ol=37819,zl=37820,Fl=37821,Bl=36492,kl=36494,Gl=36495,Vl=36283,Hl=36284,Ta=36285,Wl=36286;var cs=2300,us=2301,Do=2302,tu=2303,nu=2400,iu=2401,su=2402,ap=2500;var Nu=0,Aa=1,Tr=2,op=3200;var Xl=0,lp=1,Ii="",Ot="srgb",hn="srgb-linear",jr="linear",Mt="srgb";var Uo=7680;var cp=519,up=512,hp=513,dp=514,Du=515,fp=516,pp=517,Uu=518,Ou=519,zu=35044;var Fu="300 es",Nn=2e3,sr=2001;function c0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var u0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(u0.Float16Array=Float16Array);function h0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mp(){let i=rr("canvas");return i.style.display="block",i}var Vd={},ar=null;function Jr(...i){let e="THREE."+i.shift();ar?ar("log",e,...i):console.log(e,...i)}function gp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=gp(i);let e="THREE."+i.shift();if(ar)ar("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=gp(i);let e="THREE."+i.shift();if(ar)ar("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Dn(...i){let e=i.join(" ");e in Vd||(Vd[e]=!0,qe(...i))}function yp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var xp={[Oo]:Oo,[Fo]:Go,[Bo]:Bo,[nr]:ko,[zo]:zo,[Go]:Fo,[Vo]:Vo,[ko]:nr},Qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hd=1234567,Zr=Math.PI/180,hs=180/Math.PI;function ai(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function Bu(i,e){return(i%e+e)%e}function d0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function f0(i,e,t){return i!==e?(t-i)/(e-i):0}function Kr(i,e,t){return(1-t)*i+t*e}function p0(i,e,t,n){return Kr(i,e,1-Math.exp(-t*n))}function m0(i,e=1){return e-Math.abs(Bu(i,e*2)-e)}function g0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function y0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function x0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function _0(i,e){return i+Math.random()*(e-i)}function v0(i){return i*(.5-Math.random())}function b0(i){i!==void 0&&(Hd=i);let e=Hd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function M0(i){return i*Zr}function S0(i){return i*hs}function w0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function T0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ea(i){return Math.pow(2,Math.floor(Math.log2(i)))}function A0(i,e,t,n,s){let r=Math.cos,a=Math.sin,c=r(t/2),o=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(c*u,o*h,o*d,c*l);break;case"YZY":i.set(o*d,c*u,o*h,c*l);break;case"ZXZ":i.set(o*h,o*d,c*u,c*l);break;case"XZX":i.set(c*u,o*m,o*f,c*l);break;case"YXY":i.set(o*f,c*u,o*m,c*l);break;case"ZYZ":i.set(o*m,o*f,c*u,c*l);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $l(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ku(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=$l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Gu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=$l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Es={DEG2RAD:Zr,RAD2DEG:hs,generateUUID:ai,clamp:mt,euclideanModulo:Bu,mapLinear:d0,inverseLerp:f0,lerp:Kr,damp:p0,pingpong:m0,smoothstep:g0,smootherstep:y0,randInt:x0,randFloat:_0,randFloatSpread:v0,seededRandom:b0,degToRad:M0,radToDeg:S0,isPowerOfTwo:w0,ceilPowerOfTwo:T0,floorPowerOfTwo:Ea,setQuaternionFromProperEuler:A0,normalize:Gu,denormalize:ku},$u=class $u{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$u.prototype.isVector2=!0;var Qe=$u,yn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,c){let o=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(h!==x||o!==d||l!==f||u!==m){let g=o*d+l*f+u*m+h*x;g<0&&(d=-d,f=-f,m=-m,x=-x,g=-g);let p=1-c;if(g<.9995){let _=Math.acos(g),E=Math.sin(_);p=Math.sin(p*_)/E,c=Math.sin(c*_)/E,o=o*p+d*c,l=l*p+f*c,u=u*p+m*c,h=h*p+x*c}else{o=o*p+d*c,l=l*p+f*c,u=u*p+m*c,h=h*p+x*c;let _=1/Math.sqrt(o*o+l*l+u*u+h*h);o*=_,l*=_,u*=_,h*=_}}e[t]=o,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let c=n[s],o=n[s+1],l=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=c*m+u*h+o*f-l*d,e[t+1]=o*m+u*d+l*h-c*f,e[t+2]=l*m+u*f+c*d-o*h,e[t+3]=u*m-c*h-o*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,c=Math.cos,o=Math.sin,l=c(n/2),u=c(s/2),h=c(r/2),d=o(n/2),f=o(s/2),m=o(r/2);switch(a){case"XYZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"YZX":this._x=d*u*h+l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h-d*f*m;break;case"XZY":this._x=d*u*h-l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h+d*f*m;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],c=t[5],o=t[9],l=t[2],u=t[6],h=t[10],d=n+c+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-o)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>c&&n>h){let f=2*Math.sqrt(1+n-c-h);this._w=(u-o)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(c>h){let f=2*Math.sqrt(1+c-n-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(o+u)/f}else{let f=2*Math.sqrt(1+h-n-c);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(o+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=t._x,o=t._y,l=t._z,u=t._w;return this._x=n*u+a*c+s*l-r*o,this._y=s*u+a*o+r*c-n*l,this._z=r*u+a*l+n*o-s*c,this._w=a*u-n*c-s*o-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=this.dot(e);c<0&&(n=-n,s=-s,r=-r,a=-a,c=-c);let o=1-t;if(c<.9995){let l=Math.acos(c),u=Math.sin(l);o=Math.sin(o*l)/u,t=Math.sin(t*l)/u,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},qu=class qu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,c=e.z,o=e.w,l=2*(a*s-c*n),u=2*(c*t-r*s),h=2*(r*n-a*t);return this.x=t+o*l+a*h-c*u,this.y=n+o*u+c*l-r*h,this.z=s+o*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,c=t.y,o=t.z;return this.x=s*o-r*c,this.y=r*a-n*o,this.z=n*c-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ec.copy(this).projectOnVector(e),this.sub(Ec)}reflect(e){return this.sub(Ec.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qu.prototype.isVector3=!0;var H=qu,Ec=new H,Wd=new yn,Yu=class Yu{constructor(e,t,n,s,r,a,c,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,o,l)}set(e,t,n,s,r,a,c,o,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=c,u[3]=t,u[4]=r,u[5]=o,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[3],o=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],_=s[1],E=s[4],w=s[7],T=s[2],b=s[5],y=s[8];return r[0]=a*x+c*_+o*T,r[3]=a*g+c*E+o*b,r[6]=a*p+c*w+o*y,r[1]=l*x+u*_+h*T,r[4]=l*g+u*E+h*b,r[7]=l*p+u*w+h*y,r[2]=d*x+f*_+m*T,r[5]=d*g+f*E+m*b,r[8]=d*p+f*w+m*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8];return t*a*u-t*c*l-n*r*u+n*c*o+s*r*l-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8],h=u*a-c*l,d=c*o-u*r,f=l*r-a*o,m=t*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(c*n-s*a)*x,e[3]=d*x,e[4]=(u*t-s*o)*x,e[5]=(s*r-c*t)*x,e[6]=f*x,e[7]=(n*o-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,c){let o=Math.cos(r),l=Math.sin(r);return this.set(n*o,n*l,-n*(o*a+l*c)+a+e,-s*l,s*o,-s*(-l*a+o*c)+c+t,0,0,1),this}scale(e,t){return Dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rc.makeScale(e,t)),this}rotate(e){return Dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rc.makeRotation(-e)),this}translate(e,t){return Dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Yu.prototype.isMatrix3=!0;var st=Yu,Rc=new st,Xd=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$d=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function E0(){let i={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hn]:{primaries:e,whitePoint:n,transfer:jr,toXYZ:Xd,fromXYZ:$d,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:Xd,fromXYZ:$d,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),i}var ht=E0();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zs,Ho=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zs===void 0&&(zs=rr("canvas")),zs.width=e.width,zs.height=e.height;let s=zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},R0=0,or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(Cc(s[a].image)):r.push(Cc(s[a]))}else r=Cc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ho.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var C0=0,Ic=new H,zt=class i extends Qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ln,s=Ln,r=$t,a=si,c=bn,o=vn,l=i.DEFAULT_ANISOTROPY,u=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=ai(),this.name="",this.source=new or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=o,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ic).x}get height(){return this.source.getSize(Ic).y}get depth(){return this.source.getSize(Ic).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Au)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bi:e.x=e.x-Math.floor(e.x);break;case Ln:e.x=e.x<0?0:1;break;case ir:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bi:e.y=e.y-Math.floor(e.y);break;case Ln:e.y=e.y<0?0:1;break;case ir:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=Au;zt.DEFAULT_ANISOTROPY=1;var Zu=class Zu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=mt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,l=o[0],u=o[4],h=o[8],d=o[1],f=o[5],m=o[9],x=o[2],g=o[6],p=o[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,w=(f+1)/2,T=(p+1)/2,b=(u+d)/4,y=(h+x)/4,S=(m+g)/4;return E>w&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=y/n):w>T?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=b/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=y/r,s=S/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(h-x)/_,this.z=(d-u)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zu.prototype.isVector4=!0;var yt=Zu,Wo=class extends Qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let c=this.textures[r],o=c.images?c.images[0]:c.image;o.width=e,o.height=t,o.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new or(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Wo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qr=class extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xo=class extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var al=class al{constructor(e,t,n,s,r,a,c,o,l,u,h,d,f,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,o,l,u,h,d,f,m,x,g)}set(e,t,n,s,r,a,c,o,l,u,h,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=c,p[13]=o,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new al().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Fs.setFromMatrixColumn(e,0).length(),r=1/Fs.setFromMatrixColumn(e,1).length(),a=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),c=Math.sin(n),o=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,m=c*u,x=c*h;t[0]=o*u,t[4]=-o*h,t[8]=l,t[1]=f+m*l,t[5]=d-x*l,t[9]=-c*o,t[2]=x-d*l,t[6]=m+f*l,t[10]=a*o}else if(e.order==="YXZ"){let d=o*u,f=o*h,m=l*u,x=l*h;t[0]=d+x*c,t[4]=m*c-f,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-c,t[2]=f*c-m,t[6]=x+d*c,t[10]=a*o}else if(e.order==="ZXY"){let d=o*u,f=o*h,m=l*u,x=l*h;t[0]=d-x*c,t[4]=-a*h,t[8]=m+f*c,t[1]=f+m*c,t[5]=a*u,t[9]=x-d*c,t[2]=-a*l,t[6]=c,t[10]=a*o}else if(e.order==="ZYX"){let d=a*u,f=a*h,m=c*u,x=c*h;t[0]=o*u,t[4]=m*l-f,t[8]=d*l+x,t[1]=o*h,t[5]=x*l+d,t[9]=f*l-m,t[2]=-l,t[6]=c*o,t[10]=a*o}else if(e.order==="YZX"){let d=a*o,f=a*l,m=c*o,x=c*l;t[0]=o*u,t[4]=x-d*h,t[8]=m*h+f,t[1]=h,t[5]=a*u,t[9]=-c*u,t[2]=-l*u,t[6]=f*h+m,t[10]=d-x*h}else if(e.order==="XZY"){let d=a*o,f=a*l,m=c*o,x=c*l;t[0]=o*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=a*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=c*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(I0,e,P0)}lookAt(e,t,n){let s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Di.crossVectors(n,Sn),Di.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Di.crossVectors(n,Sn)),Di.normalize(),eo.crossVectors(Sn,Di),s[0]=Di.x,s[4]=eo.x,s[8]=Sn.x,s[1]=Di.y,s[5]=eo.y,s[9]=Sn.y,s[2]=Di.z,s[6]=eo.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[4],o=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],_=n[3],E=n[7],w=n[11],T=n[15],b=s[0],y=s[4],S=s[8],I=s[12],A=s[1],N=s[5],G=s[9],U=s[13],X=s[2],Y=s[6],ee=s[10],Z=s[14],ae=s[3],j=s[7],B=s[11],P=s[15];return r[0]=a*b+c*A+o*X+l*ae,r[4]=a*y+c*N+o*Y+l*j,r[8]=a*S+c*G+o*ee+l*B,r[12]=a*I+c*U+o*Z+l*P,r[1]=u*b+h*A+d*X+f*ae,r[5]=u*y+h*N+d*Y+f*j,r[9]=u*S+h*G+d*ee+f*B,r[13]=u*I+h*U+d*Z+f*P,r[2]=m*b+x*A+g*X+p*ae,r[6]=m*y+x*N+g*Y+p*j,r[10]=m*S+x*G+g*ee+p*B,r[14]=m*I+x*U+g*Z+p*P,r[3]=_*b+E*A+w*X+T*ae,r[7]=_*y+E*N+w*Y+T*j,r[11]=_*S+E*G+w*ee+T*B,r[15]=_*I+E*U+w*Z+T*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],c=e[5],o=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15],_=o*f-l*d,E=c*f-l*h,w=c*d-o*h,T=a*f-l*u,b=a*d-o*u,y=a*h-c*u;return t*(x*_-g*E+p*w)-n*(m*_-g*T+p*b)+s*(m*E-x*T+p*y)-r*(m*w-x*b+g*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],c=e[9],o=e[2],l=e[6],u=e[10];return t*(a*u-c*l)-n*(r*u-c*o)+s*(r*l-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],_=t*c-n*a,E=t*o-s*a,w=t*l-r*a,T=n*o-s*c,b=n*l-r*c,y=s*l-r*o,S=u*x-h*m,I=u*g-d*m,A=u*p-f*m,N=h*g-d*x,G=h*p-f*x,U=d*p-f*g,X=_*U-E*G+w*N+T*A-b*I+y*S;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/X;return e[0]=(c*U-o*G+l*N)*Y,e[1]=(s*G-n*U-r*N)*Y,e[2]=(x*y-g*b+p*T)*Y,e[3]=(d*b-h*y-f*T)*Y,e[4]=(o*A-a*U-l*I)*Y,e[5]=(t*U-s*A+r*I)*Y,e[6]=(g*w-m*y-p*E)*Y,e[7]=(u*y-d*w+f*E)*Y,e[8]=(a*G-c*A+l*S)*Y,e[9]=(n*A-t*G-r*S)*Y,e[10]=(m*b-x*w+p*_)*Y,e[11]=(h*w-u*b-f*_)*Y,e[12]=(c*I-a*N-o*S)*Y,e[13]=(t*N-n*I+s*S)*Y,e[14]=(x*E-m*T-g*_)*Y,e[15]=(u*T-h*E+d*_)*Y,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,c=e.y,o=e.z,l=r*a,u=r*c;return this.set(l*a+n,l*c-s*o,l*o+s*c,0,l*c+s*o,u*c+n,u*o-s*a,0,l*o-s*c,u*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,c=t._z,o=t._w,l=r+r,u=a+a,h=c+c,d=r*l,f=r*u,m=r*h,x=a*u,g=a*h,p=c*h,_=o*l,E=o*u,w=o*h,T=n.x,b=n.y,y=n.z;return s[0]=(1-(x+p))*T,s[1]=(f+w)*T,s[2]=(m-E)*T,s[3]=0,s[4]=(f-w)*b,s[5]=(1-(d+p))*b,s[6]=(g+_)*b,s[7]=0,s[8]=(m+E)*y,s[9]=(g-_)*y,s[10]=(1-(d+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Fs.set(s[0],s[1],s[2]).length(),c=Fs.set(s[4],s[5],s[6]).length(),o=Fs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Vn.copy(this);let l=1/a,u=1/c,h=1/o;return Vn.elements[0]*=l,Vn.elements[1]*=l,Vn.elements[2]*=l,Vn.elements[4]*=u,Vn.elements[5]*=u,Vn.elements[6]*=u,Vn.elements[8]*=h,Vn.elements[9]*=h,Vn.elements[10]*=h,t.setFromRotationMatrix(Vn),n.x=a,n.y=c,n.z=o,this}makePerspective(e,t,n,s,r,a,c=Nn,o=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,x;if(o)m=r/(a-r),x=a*r/(a-r);else if(c===Nn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(c===sr)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,c=Nn,o=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,x;if(o)m=1/(a-r),x=a/(a-r);else if(c===Nn)m=-2/(a-r),x=-(a+r)/(a-r);else if(c===sr)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};al.prototype.isMatrix4=!0;var et=al,Fs=new H,Vn=new et,I0=new H(0,0,0),P0=new H(1,1,1),Di=new H,eo=new H,Sn=new H,qd=new et,Yd=new yn,vi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],c=s[8],o=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,f),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(c,f));break;case"XZY":this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yd.setFromEuler(this),this.setFromQuaternion(Yd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},L0=0,Zd=new H,Bs=new yn,fi=new et,to=new H,Or=new H,N0=new H,D0=new yn,Kd=new H(1,0,0),jd=new H(0,1,0),Jd=new H(0,0,1),Qd={type:"added"},U0={type:"removed"},ks={type:"childadded",child:null},Pc={type:"childremoved",child:null},Lc=!0,Nc=!0,Lt=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new vi,n=new yn,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new st}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=Lc,this.matrixWorldAutoUpdate=Nc,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(Kd,e)}rotateY(e){return this.rotateOnAxis(jd,e)}rotateZ(e){return this.rotateOnAxis(Jd,e)}translateOnAxis(e,t){return Zd.copy(e).applyQuaternion(this.quaternion),this.position.add(Zd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kd,e)}translateY(e){return this.translateOnAxis(jd,e)}translateZ(e){return this.translateOnAxis(Jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?to.copy(e):to.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Or,to,this.up):fi.lookAt(to,Or,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(fi),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qd),ks.child=e,this.dispatchEvent(ks),ks.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(U0),Pc.child=e,this.dispatchEvent(Pc),Pc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qd),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,N0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,D0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,o){return c[o.uuid]===void 0&&(c[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let o=c.shapes;if(Array.isArray(o))for(let l=0,u=o.length;l<u;l++){let h=o[l];r(e.shapes,h)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let o=0,l=this.material.length;o<l;o++)c.push(r(e.materials,this.material[o]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let o=this.animations[c];s.animations.push(r(e.animations,o))}}if(t){let c=a(e.geometries),o=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);c.length>0&&(n.geometries=c),o.length>0&&(n.materials=o),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(c){let o=[];for(let l in c){let u=c[l];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nc=e}};Lt.DEFAULT_UP=new H(0,1,0);var Tn=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},O0={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,c=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(O0)))}return c!==null&&(c.visible=s!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},ss={h:0,s:0,l:0};function Dc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=Bu(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Dc(a,r,e+1/3),this.g=Dc(a,r,e),this.b=Dc(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=_p[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return ht.workingToColorSpace(nn.copy(this),e),Math.round(mt(nn.r*255,0,255))*65536+Math.round(mt(nn.g*255,0,255))*256+Math.round(mt(nn.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(nn.copy(this),t);let n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),c=Math.min(n,s,r),o,l,u=(c+a)/2;if(c===a)o=0,l=0;else{let h=a-c;switch(l=u<=.5?h/(a+c):h/(2-a-c),a){case n:o=(s-r)/h+(s<r?6:0);break;case s:o=(r-n)/h+2;break;case r:o=(n-s)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=Ot){ht.workingToColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,s=nn.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Hn),this.setHSL(Hn.h+e,Hn.s+t,Hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hn),e.getHSL(ss),Hn.s===0&&(Hn.h=ss.h),ss.s===0&&(ss.h=Hn.h);let n=Kr(Hn.h,ss.h,t),s=Kr(Hn.s,ss.s,t),r=Kr(Hn.l,ss.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Ye;Ye.NAMES=_p;var ea=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wn=new H,pi=new H,Uc=new H,mi=new H,Gs=new H,Vs=new H,ef=new H,Oc=new H,zc=new H,Fc=new H,Bc=new yt,kc=new yt,Gc=new yt,ur=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Wn.subVectors(e,t),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Wn.subVectors(s,t),pi.subVectors(n,t),Uc.subVectors(e,t);let a=Wn.dot(Wn),c=Wn.dot(pi),o=Wn.dot(Uc),l=pi.dot(pi),u=pi.dot(Uc),h=a*l-c*c;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*o-c*u)*d,m=(a*u-c*o)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,s,r,a,c,o){return this.getBarycoord(e,t,n,s,mi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,mi.x),o.addScaledVector(a,mi.y),o.addScaledVector(c,mi.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return Bc.setScalar(0),kc.setScalar(0),Gc.setScalar(0),Bc.fromBufferAttribute(e,t),kc.fromBufferAttribute(e,n),Gc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Bc,r.x),a.addScaledVector(kc,r.y),a.addScaledVector(Gc,r.z),a}static isFrontFacing(e,t,n,s){return Wn.subVectors(n,t),pi.subVectors(e,t),Wn.cross(pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Wn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,c;Gs.subVectors(s,n),Vs.subVectors(r,n),Oc.subVectors(e,n);let o=Gs.dot(Oc),l=Vs.dot(Oc);if(o<=0&&l<=0)return t.copy(n);zc.subVectors(e,s);let u=Gs.dot(zc),h=Vs.dot(zc);if(u>=0&&h<=u)return t.copy(s);let d=o*h-u*l;if(d<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(n).addScaledVector(Gs,a);Fc.subVectors(e,r);let f=Gs.dot(Fc),m=Vs.dot(Fc);if(m>=0&&f<=m)return t.copy(r);let x=f*l-o*m;if(x<=0&&l>=0&&m<=0)return c=l/(l-m),t.copy(n).addScaledVector(Vs,c);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return ef.subVectors(r,s),c=(h-u)/(h-u+(f-m)),t.copy(s).addScaledVector(ef,c);let p=1/(g+x+d);return a=x*p,c=d*p,t.copy(n).addScaledVector(Gs,a).addScaledVector(Vs,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},An=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)e.isMesh===!0?e.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),no.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(e.matrixWorld),this.union(no)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(zr),io.subVectors(this.max,zr),Hs.subVectors(e.a,zr),Ws.subVectors(e.b,zr),Xs.subVectors(e.c,zr),!Vc(z0,Hs,Ws,Xs,io)))return!1;Ui.subVectors(Ws,Hs),Oi.subVectors(Xs,Ws),rs.subVectors(Hs,Xs);let t=[0,-Ui.z,Ui.y,0,-Oi.z,Oi.y,0,-rs.z,rs.y,Ui.z,0,-Ui.x,Oi.z,0,-Oi.x,rs.z,0,-rs.x,-Ui.y,Ui.x,0,-Oi.y,Oi.x,0,-rs.y,rs.x,0];return Vc(t,Hs,Ws,Xs,io)?(so.crossVectors(Ui,Oi),t=[so.x,so.y,so.z],Vc(t,Hs,Ws,Xs,io)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gi=[new H,new H,new H,new H,new H,new H,new H,new H],Xn=new H,no=new An,Hs=new H,Ws=new H,Xs=new H,Ui=new H,Oi=new H,rs=new H,zr=new H,io=new H,so=new H,as=new H,z0=[1,0,0,0,1,0,0,0,1];function Vc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){as.fromArray(i,r);let c=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),o=e.dot(as),l=t.dot(as),u=n.dot(as);if(Math.max(-Math.max(o,l,u),Math.min(o,l,u))>c)return!1}return!0}var Bt=new H,ro=new Qe,F0=0,jt=class extends Qn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:F0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zu,this.updateRanges=[],this.gpuType=Jt,this.version=0,this._normalizationScale=e!==void 0?$l(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ku(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gu(e,this.array)}};var hr=class extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var dr=class extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var kt=class extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},B0=new An,Fr=new H,Hc=new H,xn=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):B0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fr.subVectors(e,this.center);let t=Fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fr.copy(e.center).add(Hc)),this.expandByPoint(Fr.copy(e.center).sub(Hc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},k0=0,Pn=new et,Wc=new Lt,$s=new H,wn=new An,Br=new An,Zn=new H,ao=new H,oo=new H,sn=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(c0(e)?dr:hr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return Wc.lookAt(e),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(ao.addVectors(this.boundingBox.min,wn.min),oo.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(ao),this.boundingBox.expandByPoint(oo)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let c=t[r];Br.setFromBufferAttribute(c),this.morphTargetsRelative?(ao.addVectors(wn.min,Br.min),oo.addVectors(wn.max,Br.max),wn.expandByPoint(ao),wn.expandByPoint(oo)):(wn.expandByPoint(Br.min),wn.expandByPoint(Br.max))}wn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Zn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zn));if(t)for(let r=0,a=t.length;r<a;r++){let c=t[r],o=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)Zn.fromBufferAttribute(c,l),o&&($s.fromBufferAttribute(e,l),Zn.add($s)),s=Math.max(s,n.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let c=[],o=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)c[I]=new H,o[I]=new H;let u=new H,h=new H,d=new H,f=new Qe,m=new Qe,x=new Qe,g=new H,p=new H;function _(I,A,N){l[I]=l[A]=l[N]=1,u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,N),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,A),x.fromBufferAttribute(r,N),h.sub(u),d.sub(u),m.sub(f),x.sub(f);let G=1/(m.x*x.y-x.x*m.y);isFinite(G)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(G),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(G),c[I].add(g),c[A].add(g),c[N].add(g),o[I].add(p),o[A].add(p),o[N].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let I=0,A=E.length;I<A;++I){let N=E[I],G=N.start,U=N.count;for(let X=G,Y=Math.min(e.count,G+U);X<Y;X+=3)_(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let w=new H,T=new H,b=new H,y=new H;function S(I){b.fromBufferAttribute(s,I),y.copy(b);let A=c[I];w.copy(A),w.sub(b.multiplyScalar(b.dot(A))).normalize(),w.lengthSq()===0&&(Math.abs(y.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(y,w).normalize()),T.crossVectors(y,A);let G=T.dot(o[I])<0?-1:1;a.setXYZW(I,w.x,w.y,w.z,G)}for(let I=0,A=n.count;I<A;++I)l[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,a=new H,c=new H,o=new H,l=new H,u=new H,h=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),c.fromBufferAttribute(n,m),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.add(u),o.add(u),l.add(u),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zn.fromBufferAttribute(e,t),Zn.normalize(),e.setXYZ(t,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function e(c,o){let l=c.array,u=c.itemSize,h=c.normalized,d=new l.constructor(o.length*u),f=0,m=0;for(let x=0,g=o.length;x<g;x++){c.isInterleavedBufferAttribute?f=o[x]*c.data.stride+c.offset:f=o[x]*u;for(let p=0;p<u;p++)d[m++]=l[f++]}return new jt(d,u,h)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let c in s){let o=s[c],l=e(o,n);t.setAttribute(c,l)}let r=this.morphAttributes;for(let c in r){let o=[],l=r[c];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);o.push(f)}t.morphAttributes[c]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,o=a.length;c<o;c++){let l=a[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)o[l]!==void 0&&(e[l]=o[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ds=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zu,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=tf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=tf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function tf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ai()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var cn=new H,ki=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?$l(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Jr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Jr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ku(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gu(e,this.data.array)}},Xc=new H,G0=new H,V0=new st,un=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Xc.subVectors(n,t).cross(G0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Xc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||V0.getNormalMatrix(e),s=this.coplanarPoint(Xc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},H0=0,fn=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=Mr,this.side=En,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gu,this.blendDst=yu,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uo,this.stencilZFail=Uo,this.stencilZPass=Uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let c in r){let o=r[c];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new un().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Qe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},fs=class extends fn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qs,kr=new H,Ys=new H,Zs=new H,Ks=new Qe,Gr=new Qe,vp=new et,lo=new H,Vr=new H,co=new H,nf=new Qe,$c=new Qe,sf=new Qe,fr=class extends Lt{constructor(e=new fs){if(super(),this.isSprite=!0,this.type="Sprite",qs===void 0){qs=new sn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ds(t,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new ki(n,3,0,!1)),qs.setAttribute("uv",new ki(n,2,3,!1))}this.geometry=qs,this.material=e,this.center=new Qe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ys.setFromMatrixScale(this.matrixWorld),vp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ys.multiplyScalar(-Zs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;uo(lo.set(-.5,-.5,0),Zs,a,Ys,s,r),uo(Vr.set(.5,-.5,0),Zs,a,Ys,s,r),uo(co.set(.5,.5,0),Zs,a,Ys,s,r),nf.set(0,0),$c.set(1,0),sf.set(1,1);let c=e.ray.intersectTriangle(lo,Vr,co,!1,kr);if(c===null&&(uo(Vr.set(-.5,.5,0),Zs,a,Ys,s,r),$c.set(0,1),c=e.ray.intersectTriangle(lo,co,Vr,!1,kr),c===null))return;let o=e.ray.origin.distanceTo(kr);o<e.near||o>e.far||t.push({distance:o,point:kr.clone(),uv:ur.getInterpolation(kr,lo,Vr,co,nf,$c,sf,new Qe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function uo(i,e,t,n,s,r){Ks.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Gr.x=r*Ks.x-s*Ks.y,Gr.y=s*Ks.x+r*Ks.y):Gr.copy(Ks),i.copy(e),i.x+=Gr.x,i.y+=Gr.y,i.applyMatrix4(vp)}var yi=new H,qc=new H,ho=new H,fo=new H,Gi=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){qc.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),fo.copy(this.origin).sub(qc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ho),c=fo.dot(this.direction),o=-fo.dot(ho),l=fo.lengthSq(),u=Math.abs(1-a*a),h,d,f,m;if(u>0)if(h=a*o-c,d=a*c-o,m=r*u,h>=0)if(d>=-m)if(d<=m){let x=1/u;h*=x,d*=x,f=h*(h+a*d+2*c)+d*(a*h+d+2*o)+l}else d=r,h=Math.max(0,-(a*d+c)),f=-h*h+d*(d+2*o)+l;else d=-r,h=Math.max(0,-(a*d+c)),f=-h*h+d*(d+2*o)+l;else d<=-m?(h=Math.max(0,-(-a*r+c)),d=h>0?-r:Math.min(Math.max(-r,-o),r),f=-h*h+d*(d+2*o)+l):d<=m?(h=0,d=Math.min(Math.max(-r,-o),r),f=d*(d+2*o)+l):(h=Math.max(0,-(a*r+c)),d=h>0?r:Math.min(Math.max(-r,-o),r),f=-h*h+d*(d+2*o)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+c)),f=-h*h+d*(d+2*o)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(qc).addScaledVector(ho,d),f}intersectSphere(e,t){if(e.radius<0)return null;yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),c=n-a,o=n+a;return o<0?null:c<0?this.at(o,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,c,o,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(c=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h):(c=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h),n>o||c>s)||((c>n||n!==n)&&(n=c),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,c=this.direction,o=c.x,l=c.y,u=c.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,x=t.y-a.y,g=t.z-a.z,p=n.x-a.x,_=n.y-a.y,E=n.z-a.z,w=Math.abs(o),T=Math.abs(l),b=Math.abs(u),y,S,I,A,N,G,U,X,Y,ee,Z,ae;if(w>=T&&w>=b?(I=o,G=h,Y=m,ae=p,o>=0?(y=l,S=u,A=d,N=f,U=x,X=g,ee=_,Z=E):(y=u,S=l,A=f,N=d,U=g,X=x,ee=E,Z=_)):T>=b?(I=l,G=d,Y=x,ae=_,l>=0?(y=u,S=o,A=f,N=h,U=g,X=m,ee=E,Z=p):(y=o,S=u,A=h,N=f,U=m,X=g,ee=p,Z=E)):(I=u,G=f,Y=g,ae=E,u>=0?(y=o,S=l,A=h,N=d,U=m,X=x,ee=p,Z=_):(y=l,S=o,A=d,N=h,U=x,X=m,ee=_,Z=p)),I===0)return null;let j=y/I,B=S/I,P=1/I,$=A-j*G,ne=N-B*G,k=U-j*Y,he=X-B*Y,O=ee-j*ae,Q=Z-B*ae,ce=O*he-Q*k,Te=$*Q-ne*O,Oe=k*ne-he*$;if(s){if(ce<0||Te<0||Oe<0)return null}else if((ce<0||Te<0||Oe<0)&&(ce>0||Te>0||Oe>0))return null;let we=ce+Te+Oe;if(we===0)return null;let je=P*(ce*G+Te*Y+Oe*ae);return(we>0?je<0:je>0)?null:this.at(je/we,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rn=class extends fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rf=new et,os=new Gi,po=new xn,af=new H,mo=new H,go=new H,yo=new H,of=new H,lf=new H,cf=new H,xo=new Qe,_o=new Qe,vo=new Qe,Yc=new yt,bo=new yt,uf=new H,Mo=new H,Nt=class extends Lt{constructor(e=new sn,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],c=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){bo.setScalar(0);for(let l=0,u=a.length;l<u;l++){let h=o[l];h!==0&&(Yc.fromBufferAttribute(a[l],t),c?bo.addScaledVector(Yc,h):bo.addScaledVector(Yc.sub(n),h))}n.add(bo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(r),os.copy(e.ray).recast(e.near),!(po.containsPoint(os.origin)===!1&&(os.intersectSphere(po,af)===null||os.origin.distanceToSquared(af)>(e.far-e.near)**2))&&(rf.copy(r).invert(),os.copy(e.ray).applyMatrix4(rf),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,c=r.index,o=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(c!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],_=Math.max(g.start,f.start),E=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let w=_,T=E;w<T;w+=3){let b=c.getX(w),y=c.getX(w+1),S=c.getX(w+2);s=So(this,p,e,n,l,u,h,b,y,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=c.getX(g),E=c.getX(g+1),w=c.getX(g+2);s=So(this,a,e,n,l,u,h,_,E,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],_=Math.max(g.start,f.start),E=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let w=_,T=E;w<T;w+=3){let b=w,y=w+1,S=w+2;s=So(this,p,e,n,l,u,h,b,y,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=g,E=g+1,w=g+2;s=So(this,a,e,n,l,u,h,_,E,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function W0(i,e,t,n,s,r,a,c){let o;if(e.side===mn?o=n.intersectTriangle(a,r,s,!0,c):o=n.intersectTriangle(s,r,a,e.side===En,c),o===null)return null;Mo.copy(c),Mo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Mo);return l<t.near||l>t.far?null:{distance:l,point:Mo.clone(),object:i}}function So(i,e,t,n,s,r,a,c,o,l){i.getVertexAttribute("position",c,mo),i.getVertexAttribute("position",o,go),i.getVertexAttribute("position",l,yo);let u=W0(i,e,t,n,mo,go,yo,uf);if(u){let h=new H;ur.getBarycoord(uf,mo,go,yo,h),s&&(i.getVertexAttribute("uv",c,xo),i.getVertexAttribute("uv",o,_o),i.getVertexAttribute("uv",l,vo),u.uv=new Qe().addScaledVector(xo,h.x).addScaledVector(_o,h.y).addScaledVector(vo,h.z)),r&&(i.getVertexAttribute("uv1",c,xo),i.getVertexAttribute("uv1",o,_o),i.getVertexAttribute("uv1",l,vo),u.uv1=new Qe().addScaledVector(xo,h.x).addScaledVector(_o,h.y).addScaledVector(vo,h.z)),a&&(i.getVertexAttribute("normal",c,of),i.getVertexAttribute("normal",o,lf),i.getVertexAttribute("normal",l,cf),u.normal=new H().addScaledVector(of,h.x).addScaledVector(lf,h.y).addScaledVector(cf,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:c,b:o,c:l,normal:new H,materialIndex:0};ur.getNormal(mo,go,yo,d.normal),u.face=d,u.barycoord=h}return u}var Hr=new yt,hf=new yt,df=new yt,ff=new yt,Wr=new yt,wo=new H,Zc=new xn,pf=new et,Kc=new Gi,ta=class extends Nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=eu,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new An),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wo),this.boundingBox.expandByPoint(wo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wo),this.boundingSphere.expandByPoint(wo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zc.copy(this.boundingSphere),Zc.applyMatrix4(s),e.ray.intersectsSphere(Zc)!==!1&&(pf.copy(s).invert(),Kc.copy(e.ray).applyMatrix4(pf),!(this.boundingBox!==null&&Kc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Kc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Wr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Wr),n.x=Wr.x,n.y=Wr.y,n.z=Wr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===eu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rp?this.bindMatrixInverse.copy(this.bindMatrix).invert():qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;hf.fromBufferAttribute(s.attributes.skinIndex,e),df.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Hr.copy(t),t.set(0,0,0,0)):(Hr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Hr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=df.getComponent(r);if(a!==0){let c=hf.getComponent(r);ff.copy(Hr).applyMatrix4(n.boneInverses[c]).applyMatrix4(n.bones[c].matrixWorld),t.addScaledVector(ff,a)}}return t.isVector4&&(t.w=Hr.w),t.applyMatrix4(this.bindMatrixInverse)}},pr=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vi=class extends zt{constructor(e=null,t=1,n=1,s,r,a,c,o,l=Ct,u=Ct,h,d){super(null,a,c,o,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mf=new et,X0=new et,na=class i{constructor(e=[],t=[]){this.uuid=ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let c=e[r]?e[r].matrixWorld:X0;mf.multiplyMatrices(c,t[r]),mf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Vi(t,e,e,bn,Jt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(qe("Skeleton: No bone found with UUID:",r),a=new pr),this.bones.push(a),this.boneInverses.push(new et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let c=n[s];e.boneInverses.push(c.toArray())}return e}},bi=class extends jt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},js=new et,gf=new et,To=[],yf=new An,$0=new et,Xr=new Nt,$r=new xn,ps=class extends Nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),yf.copy(e.boundingBox).applyMatrix4(js),this.boundingBox.union(yf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),$r.copy(e.boundingSphere).applyMatrix4(js),this.boundingSphere.union($r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let c=0;c<n.length;c++)n[c]=s[a+c]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),e.ray.intersectsSphere($r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),gf.multiplyMatrices(n,js),Xr.matrixWorld=gf,Xr.raycast(e,To);for(let a=0,c=To.length;a<c;a++){let o=To[a];o.instanceId=r,o.object=this,t.push(o)}To.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vi(new Float32Array(s*this.count),s,this.count,hl,Jt));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let c=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=c,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ls=new xn,q0=new Qe(.5,.5),Ao=new H,Hi=class{constructor(e=new un,t=new un,n=new un,s=new un,r=new un,a=new un){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){let s=this.planes,r=e.elements,a=r[0],c=r[1],o=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],_=r[12],E=r[13],w=r[14],T=r[15];if(s[0].setComponents(l-a,f-u,p-m,T-_).normalize(),s[1].setComponents(l+a,f+u,p+m,T+_).normalize(),s[2].setComponents(l+c,f+h,p+x,T+E).normalize(),s[3].setComponents(l-c,f-h,p-x,T-E).normalize(),n)s[4].setComponents(o,d,g,w).normalize(),s[5].setComponents(l-o,f-d,p-g,T-w).normalize();else if(s[4].setComponents(l-o,f-d,p-g,T-w).normalize(),t===Nn)s[5].setComponents(l+o,f+d,p+g,T+w).normalize();else if(t===sr)s[5].setComponents(o,d,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);let t=q0.distanceTo(e.center);return ls.radius=.7071067811865476+t,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ao.x=s.normal.x>0?e.max.x:e.min.x,Ao.y=s.normal.y>0?e.max.y:e.min.y,Ao.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xf=new et,$o=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];xf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hi),n[s].setFromProjectionMatrix(xf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Hi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var mr=class extends fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},qo=new H,Yo=new H,_f=new et,qr=new Gi,Eo=new xn,jc=new H,vf=new H,ms=class extends Lt{constructor(e=new sn,t=new mr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)qo.fromBufferAttribute(t,s-1),Yo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=qo.distanceTo(Yo);e.setAttribute("lineDistance",new kt(n,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(s),Eo.radius+=r,e.ray.intersectsSphere(Eo)===!1)return;_f.copy(s).invert(),qr.copy(e.ray).applyMatrix4(_f);let c=r/s.getMaxScaleOnAxis(),o=c*c,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){let p=u.getX(x),_=u.getX(x+1),E=Ro(this,e,qr,o,p,_,x);E&&t.push(E)}if(this.isLineLoop){let x=u.getX(m-1),g=u.getX(f),p=Ro(this,e,qr,o,x,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){let p=Ro(this,e,qr,o,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Ro(this,e,qr,o,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function Ro(i,e,t,n,s,r,a){let c=i.geometry.attributes.position;if(qo.fromBufferAttribute(c,s),Yo.fromBufferAttribute(c,r),t.distanceSqToSegment(qo,Yo,jc,vf)>n)return;jc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(jc);if(!(l<e.near||l>e.far))return{distance:l,point:vf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var bf=new H,Mf=new H,ia=class extends ms{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)bf.fromBufferAttribute(t,s),Mf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bf.distanceTo(Mf);e.setAttribute("lineDistance",new kt(n,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},sa=class extends ms{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},gr=class extends fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sf=new et,ru=new Gi,Co=new xn,Io=new H,ra=class extends Lt{constructor(e=new sn,t=new gr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(s),Co.radius+=r,e.ray.intersectsSphere(Co)===!1)return;Sf.copy(s).invert(),ru.copy(e.ray).applyMatrix4(Sf);let c=r/s.getMaxScaleOnAxis(),o=c*c,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);Io.fromBufferAttribute(h,g),wf(Io,g,o,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let m=d,x=f;m<x;m++)Io.fromBufferAttribute(h,m),wf(Io,m,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function wf(i,e,t,n,s,r,a){let c=ru.distanceSqToPoint(i);if(c<t){let o=new H;ru.closestPointToPoint(i,o),o.applyMatrix4(n);let l=s.ray.origin.distanceTo(o);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(c),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var aa=class extends zt{constructor(e=[],t=Ci,n,s,r,a,c,o,l,u){super(e,t,n,s,r,a,c,o,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},oa=class extends zt{constructor(e,t,n,s,r,a,c,o,l){super(e,t,n,s,r,a,c,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mi=class extends zt{constructor(e,t,n=$n,s,r,a,c=Ct,o=Ct,l,u=Jn,h=1){if(u!==Jn&&u!==ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,c,o,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},la=class extends Mi{constructor(e,t=$n,n=Ci,s,r,a=Ct,c=Ct,o,l=Jn){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,c,o,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ca=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Wi=class i extends sn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],l=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(h,2));function m(x,g,p,_,E,w,T,b,y,S,I){let A=w/y,N=T/S,G=w/2,U=T/2,X=b/2,Y=y+1,ee=S+1,Z=0,ae=0,j=new H;for(let B=0;B<ee;B++){let P=B*N-U;for(let $=0;$<Y;$++){let ne=$*A-G;j[x]=ne*_,j[g]=P*E,j[p]=X,l.push(j.x,j.y,j.z),j[x]=0,j[g]=0,j[p]=b>0?1:-1,u.push(j.x,j.y,j.z),h.push($/y),h.push(1-B/S),Z+=1}}for(let B=0;B<S;B++)for(let P=0;P<y;P++){let $=d+P+Y*B,ne=d+P+Y*(B+1),k=d+(P+1)+Y*(B+1),he=d+(P+1)+Y*B;o.push($,ne,he),o.push(ne,k,he),ae+=6}c.addGroup(f,ae,I),f+=ae,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Si=class i extends sn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,c=Math.floor(n),o=Math.floor(s),l=c+1,u=o+1,h=e/c,d=t/o,f=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let _=p*d-a;for(let E=0;E<l;E++){let w=E*h-r;m.push(w,-_,0),x.push(0,0,1),g.push(E/c),g.push(1-p/o)}}for(let p=0;p<o;p++)for(let _=0;_<c;_++){let E=_+l*p,w=_+l*(p+1),T=_+1+l*(p+1),b=_+1+l*p;f.push(E,w,b),f.push(w,T,b)}this.setIndex(f),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ua=class i extends sn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let c=[],o=[],l=[],u=[],h=e,d=(t-e)/s,f=new H,m=new Qe;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*a;f.x=h*Math.cos(p),f.y=h*Math.sin(p),o.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}h+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let _=p+g,E=_,w=_+n+1,T=_+n+2,b=_+1;c.push(E,w,b),c.push(w,T,b)}}this.setIndex(c),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};function Rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Tf(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Tf(s[0])){let r=[];for(let a=0,c=s.length;a<c;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=Rs(i[t]);for(let s in n)e[s]=n[s]}return e}function Tf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Y0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Vu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var ql={clone:Rs,merge:on},Z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,K0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z0,this.fragmentShader=K0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=Y0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new yt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new st().fromArray(s.value);break;case"m4":this.uniforms[n].value=new et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Zo=class extends Un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gs=class extends fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xl,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pn=class extends gs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Qe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ko=class extends fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jo=class extends fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Yr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function j0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Af(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let c=t[r]*e;for(let o=0;o!==e;++o)s[a++]=i[c+o]}return s}function J0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var ei=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let c=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(n=2,r=c);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let c=n+a>>>1;e<t[c]?a=c:n=c+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jo=class extends ei{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nu,endingEnd:nu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,c=s[r],o=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case iu:r=e,c=2*t-n;break;case su:r=s.length-2,c=t+s[r]-s[r+1];break;default:r=e,c=n}if(o===void 0)switch(this.getSettings_().endingEnd){case iu:a=e,o=2*n-t;break;case su:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(o-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,E=(-1-f)*g+(1.5+f)*x+.5*m,w=f*g-f*x;for(let T=0;T!==c;++T)r[T]=p*a[u+T]+_*a[l+T]+E*a[o+T]+w*a[h+T];return r}},Qo=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==c;++d)r[d]=a[l+d]*h+a[o+d]*u;return r}},el=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},tl=class extends ei{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-t)/(s-t),x=1-m;for(let g=0;g!==c;++g)r[g]=a[l+g]*x+a[o+g]*m;return r}let d=c*2,f=e-1;for(let m=0;m!==c;++m){let x=a[l+m],g=a[o+m],p=f*d+m*2,_=h[p],E=h[p+1],w=e*d+m*2,T=u[w],b=u[w+1],y=eg(n,t,_,T,s);r[m]=bp(y,x,E,b,g)}return r}};function bp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Q0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function eg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let c=bp(r,e,t,n,s)-i;if(Math.abs(c)<1e-10)break;let o=Q0(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-c/o))}return r}var _n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fi(t,this.TimeBufferType),this.values=Fi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fi(e.times,Array),values:Fi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Yr(e.settings)&&(n.settings={inTangents:Fi(e.settings.inTangents,Array),outTangents:Fi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case cs:t=this.InterpolantFactoryMethodDiscrete;break;case us:t=this.InterpolantFactoryMethodLinear;break;case Do:t=this.InterpolantFactoryMethodSmooth;break;case tu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cs;case this.InterpolantFactoryMethodLinear:return us;case this.InterpolantFactoryMethodSmooth:return Do;case this.InterpolantFactoryMethodBezier:return tu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Yr(this.settings)&&(Ef(this.settings.inTangents,e),Ef(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Yr(this.settings)&&(Rf(this.settings.inTangents,e),Rf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let c=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*c,a*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let c=0;c!==r;c++){let o=n[c];if(typeof o=="number"&&isNaN(o)){Je("KeyframeTrack: Time is not a valid number.",this,c,o),e=!1;break}if(a!==null&&a>o){Je("KeyframeTrack: Out of order keys.",this,c,o,a),e=!1;break}a=o}if(s!==void 0&&h0(s))for(let c=0,o=s.length;c!==o;++c){let l=s[c];if(isNaN(l)){Je("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Do,r=e.length-1,a=1;for(let c=1;c<r;++c){let o=!1,l=e[c],u=e[c+1];if(l!==u&&(c!==1||l!==e[0]))if(s)o=!0;else{let h=c*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let x=t[h+m];if(x!==t[d+m]||x!==t[f+m]){o=!0;break}}}if(o){if(c!==a){e[a]=e[c];let h=c*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let c=r*n,o=a*n,l=0;l!==n;++l)t[o+l]=t[c+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Yr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ef(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Rf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=us;var wi=class extends _n{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=cs;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};ha.prototype.ValueTypeName="color";var Ti=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};Ti.prototype.ValueTypeName="number";var nl=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=(n-t)/(s-t),l=e*c;for(let u=l+c;l!==u;l+=4)yn.slerpFlat(r,0,a,l-c,a,l,o);return r}},ti=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}};ti.prototype.ValueTypeName="quaternion";ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends _n{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=cs;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};Ei.prototype.ValueTypeName="vector";var yr=class{constructor(e="",t=-1,n=[],s=ap){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ai(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,c=n.length;a!==c;++a)t.push(ng(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(_n.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let c=0;c<r;c++){let o=[],l=[];o.push((c+r-1)%r,c,(c+1)%r),l.push(0,1,0);let u=j0(o);o=Af(o,1,u),l=Af(l,1,u),!s&&o[0]===0&&(o.push(r),l.push(l[0])),a.push(new Ti(".morphTargetInfluences["+t[c].name+"]",o,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let c=0,o=e.length;c<o;c++){let l=e[c],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let a=[];for(let c in s)a.push(this.CreateFromMorphTargetSequence(c,s[c],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function tg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ti;case"vector":case"vector2":case"vector3":case"vector4":return Ei;case"color":return ha;case"quaternion":return ti;case"bool":case"boolean":return wi;case"string":return Ai}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function ng(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=tg(i.type);if(i.times===void 0){let n=[],s=[];J0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Yr(i.settings)&&(t.settings={inTangents:Fi(i.settings.inTangents,Float32Array),outTangents:Fi(i.settings.outTangents,Float32Array)}),t}var jn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Cf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Cf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Cf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var il=class{constructor(e,t,n){let s=this,r=!1,a=0,c=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){c++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,c),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,c),a===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mp=new il,ni=class{constructor(e){this.manager=e!==void 0?e:Mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ni.DEFAULT_MATERIAL_NAME="__DEFAULT";var xi={},au=class extends Error{constructor(e,t){super(e),this.response=t}},xr=class extends ni{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=jn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(xi[e]!==void 0){xi[e].push({onLoad:t,onProgress:n,onError:s});return}xi[e]=[],xi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),c=this.mimeType,o=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&qe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=xi[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,g=new ReadableStream({start(p){_();function _(){h.read().then(({done:E,value:w})=>{if(E)p.close();else{x+=w.byteLength;let T=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let b=0,y=u.length;b<y;b++){let S=u[b];S.onProgress&&S.onProgress(T)}p.enqueue(w),_()}},E=>{p.error(E)})}}});return new Response(g)}else throw new au(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(o){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,c));case"json":return l.json();default:if(c==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(c),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{jn.add(`file:${e}`,l);let u=xi[e];delete xi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=xi[e];if(u===void 0)throw this.manager.itemError(e),l;delete xi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Js=new WeakMap,sl=class extends ni{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=jn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Js.get(a);h===void 0&&(h=[],Js.set(a,h)),h.push({onLoad:t,onError:s})}return a}let c=rr("img");function o(){u(),t&&t(this);let h=Js.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Js.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),jn.remove(`image:${e}`);let d=Js.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(h)}Js.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){c.removeEventListener("load",o,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",o,!1),c.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),jn.add(`image:${e}`,c),r.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var da=class extends ni{constructor(e){super(e)}load(e,t,n,s){let r=new zt,a=new sl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(c){r.image=c,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ys=class extends Lt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fa=class extends ys{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Jc=new et,If=new H,Pf=new H,_r=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;If.setFromMatrixPosition(e.matrixWorld),t.position.copy(If),Pf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Jc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Jc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,c=s?s.w/r.y:1,o=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===sr||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(Jc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Po=new H,Lo=new yn,Kn=new H,pa=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Po,Lo,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,Lo,Kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Po,Lo,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,Lo,Kn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},zi=new H,Lf=new Qe,Nf=new Qe,Xt=class extends pa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hs*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,Lf,Nf),t.subVectors(Nf,Lf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/l,s*=a.width/o,n*=a.height/l}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ou=class extends _r{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=hs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ma=class extends ys{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ou}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},lu=class extends _r{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0}},xs=class extends ys{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new lu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},_s=class extends pa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,c=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,c-=u*this.view.offsetY,o=c-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cu=class extends _r{constructor(){super(new _s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vs=class extends ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new cu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ri=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Qc=new WeakMap,ga=class extends ni{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&qe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&qe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=jn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Qc.has(a)===!0?(s&&s(Qc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let c={};c.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",c.headers=this.requestHeader,c.priority=this.priority,c.cache=this.cache,c.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,c).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return jn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Qc.set(o,l),jn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});jn.add(`image-bitmap:${e}`,o),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Qs=-90,er=1,vr=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(Qs,er,e,t);s.layers=this.layers,this.add(s);let r=new Xt(Qs,er,e,t);r.layers=this.layers,this.add(r);let a=new Xt(Qs,er,e,t);a.layers=this.layers,this.add(a);let c=new Xt(Qs,er,e,t);c.layers=this.layers,this.add(c);let o=new Xt(Qs,er,e,t);o.layers=this.layers,this.add(o);let l=new Xt(Qs,er,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,c,o]=t;for(let l of t)this.remove(l);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,c,o,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},rl=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Hu="\\[\\]\\.:\\/",ig=new RegExp("["+Hu+"]","g"),Wu="[^"+Hu+"]",sg="[^"+Hu.replace("\\.","")+"]",rg=/((?:WC+[\/:])*)/.source.replace("WC",Wu),ag=/(WCOD+)?/.source.replace("WCOD",sg),og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wu),lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wu),cg=new RegExp("^"+rg+ag+og+lg+"$"),ug=["material","materials","bones","map"],No=["__proto__","constructor","prototype"],uu=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ig,"")}static parseTrackName(e){let t=cg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ug.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let c=r[a];if(c.name===t||c.uuid===t)return c;let o=n(c.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(No.includes(n)||No.includes(t.objectIndex)||No.includes(s)||No.includes(r)){Je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=uu;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lb=new Float32Array(1);var Df=new et,bs=class{constructor(e,t,n=0,s=1/0){this.ray=new Gi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Df.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Df),this}intersectObject(e,t=!0,n=[]){return hu(e,this,n,t),n.sort(Uf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)hu(e[s],this,n,t);return n.sort(Uf),n}};function Uf(i,e){return i.distance-e.distance}function hu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,c=r.length;a<c;a++)hu(r[a],e,t,!0)}}var Ku=class Ku{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ku.prototype.isMatrix2=!0;var du=Ku;function Xu(i,e,t,n){let s=hg(n);switch(t){case Pu:return i*e;case hl:return i*e/s.components*s.byteLength;case dl:return i*e/s.components*s.byteLength;case $i:return i*e*2/s.components*s.byteLength;case fl:return i*e*2/s.components*s.byteLength;case Lu:return i*e*3/s.components*s.byteLength;case bn:return i*e*4/s.components*s.byteLength;case pl:return i*e*4/s.components*s.byteLength;case va:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ma:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:case xl:return Math.max(i,16)*Math.max(e,8)/4;case ml:case yl:return Math.max(i,8)*Math.max(e,8)/2;case _l:case vl:case Ml:case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bl:case wa:case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Bl:case kl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Vl:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ta:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hg(i){switch(i){case vn:case Eu:return{byteLength:1,components:1};case wr:case Ru:case Rn:return{byteLength:2,components:1};case cl:case ul:return{byteLength:2,components:4};case $n:case ll:case Jt:return{byteLength:4,components:1};case Cu:case Iu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function mg(i){let e=new WeakMap;function t(o,l){let u=o.array,h=o.usage,d=u.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,u,h),o.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,u){let h=l.array,d=l.updateRanges;if(i.bindBuffer(u,o),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let x=d[f],g=d[m];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,d[f]=g)}d.length=f+1;for(let m=0,x=d.length;m<x;m++){let g=d[m];i.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o,l){return o.start-l.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function c(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:r,remove:a,update:c}}var gg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yg=`#ifdef USE_ALPHAHASH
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
#endif`,xg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mg=`#ifdef USE_AOMAP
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
#endif`,Sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wg=`#ifdef USE_BATCHING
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
#endif`,Tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Eg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ig=`#ifdef USE_BUMPMAP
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
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bg=`#define PI 3.141592653589793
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
} // validated`,kg=`vec3 transformedNormal = objectNormal;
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
#endif`,Gg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",$g=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qg=`#ifdef USE_ENVMAP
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
#endif`,Yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ey=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ty=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ny=`#ifdef USE_GRADIENTMAP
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
}`,iy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ay=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,oy=`#ifdef USE_ANISOTROPY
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
#endif`,ly=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dy=`PhysicalMaterial material;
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
#endif`,fy=`uniform sampler2D dfgLUT;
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
}`,py=`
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
#endif`,my=`#if defined( RE_IndirectDiffuse )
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
#endif`,gy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_y=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,by=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,My=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ty=`#if defined( USE_POINTS_UV )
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
#endif`,Ay=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ey=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ry=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Iy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Py=`#ifdef USE_MORPHTARGETS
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
#endif`,Ly=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ny=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fy=`#ifdef USE_NORMALMAP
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
#endif`,By=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ky=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$y=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ky=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ex=`float getShadowMask() {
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
}`,tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sx=`#ifdef USE_SKINNING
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
#endif`,rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ox=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cx=`#ifdef USE_TRANSMISSION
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
#endif`,ux=`#ifdef USE_TRANSMISSION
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gx=`uniform sampler2D t2D;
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xx=`uniform float backgroundBlurriness;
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
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`#include <common>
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
}`,Mx=`#if DEPTH_PACKING == 3200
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
}`,Sx=`#define DISTANCE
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
}`,wx=`#define DISTANCE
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ax=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`uniform float scale;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Cx=`#include <common>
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
}`,Ix=`uniform vec3 diffuse;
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
}`,Px=`#define LAMBERT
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
}`,Lx=`#define LAMBERT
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
}`,Nx=`#define MATCAP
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
}`,Dx=`#define MATCAP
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
}`,Ux=`#define NORMAL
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
}`,Ox=`#define NORMAL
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
}`,zx=`#define PHONG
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
}`,Fx=`#define PHONG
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
}`,Bx=`#define STANDARD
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
}`,kx=`#define STANDARD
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
}`,Gx=`#define TOON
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
}`,Vx=`#define TOON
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
}`,Hx=`uniform float size;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,Xx=`#include <common>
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
}`,$x=`uniform vec3 color;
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
}`,qx=`uniform float rotation;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:gg,alphahash_pars_fragment:yg,alphamap_fragment:xg,alphamap_pars_fragment:_g,alphatest_fragment:vg,alphatest_pars_fragment:bg,aomap_fragment:Mg,aomap_pars_fragment:Sg,batching_pars_vertex:wg,batching_vertex:Tg,begin_vertex:Ag,beginnormal_vertex:Eg,bsdfs:Rg,iridescence_fragment:Cg,bumpmap_pars_fragment:Ig,clipping_planes_fragment:Pg,clipping_planes_pars_fragment:Lg,clipping_planes_pars_vertex:Ng,clipping_planes_vertex:Dg,color_fragment:Ug,color_pars_fragment:Og,color_pars_vertex:zg,color_vertex:Fg,common:Bg,defaultnormal_vertex:kg,displacementmap_pars_vertex:Gg,displacementmap_vertex:Vg,emissivemap_fragment:Hg,emissivemap_pars_fragment:Wg,colorspace_fragment:Xg,colorspace_pars_fragment:$g,envmap_fragment:qg,envmap_common_pars_fragment:Yg,envmap_pars_fragment:Zg,envmap_pars_vertex:Kg,envmap_physical_pars_fragment:oy,envmap_vertex:jg,fog_vertex:Jg,fog_pars_vertex:Qg,fog_fragment:ey,fog_pars_fragment:ty,gradientmap_pars_fragment:ny,lightmap_pars_fragment:iy,lights_lambert_fragment:sy,lights_lambert_pars_fragment:ry,lights_pars_begin:ay,lights_toon_fragment:ly,lights_toon_pars_fragment:cy,lights_phong_fragment:uy,lights_phong_pars_fragment:hy,lights_physical_fragment:dy,lights_physical_pars_fragment:fy,lights_fragment_begin:py,lights_fragment_maps:my,lights_fragment_end:gy,lightprobes_pars_fragment:yy,logdepthbuf_fragment:xy,logdepthbuf_pars_fragment:_y,logdepthbuf_pars_vertex:vy,logdepthbuf_vertex:by,map_fragment:My,map_pars_fragment:Sy,map_particle_fragment:wy,map_particle_pars_fragment:Ty,metalnessmap_fragment:Ay,metalnessmap_pars_fragment:Ey,morphinstance_vertex:Ry,morphcolor_vertex:Cy,morphnormal_vertex:Iy,morphtarget_pars_vertex:Py,morphtarget_vertex:Ly,normal_fragment_begin:Ny,normal_fragment_maps:Dy,normal_pars_fragment:Uy,normal_pars_vertex:Oy,normal_vertex:zy,normalmap_pars_fragment:Fy,clearcoat_normal_fragment_begin:By,clearcoat_normal_fragment_maps:ky,clearcoat_pars_fragment:Gy,iridescence_pars_fragment:Vy,opaque_fragment:Hy,packing:Wy,premultiplied_alpha_fragment:Xy,project_vertex:$y,dithering_fragment:qy,dithering_pars_fragment:Yy,roughnessmap_fragment:Zy,roughnessmap_pars_fragment:Ky,shadowmap_pars_fragment:jy,shadowmap_pars_vertex:Jy,shadowmap_vertex:Qy,shadowmask_pars_fragment:ex,skinbase_vertex:tx,skinning_pars_vertex:nx,skinning_vertex:ix,skinnormal_vertex:sx,specularmap_fragment:rx,specularmap_pars_fragment:ax,tonemapping_fragment:ox,tonemapping_pars_fragment:lx,transmission_fragment:cx,transmission_pars_fragment:ux,uv_pars_fragment:hx,uv_pars_vertex:dx,uv_vertex:fx,worldpos_vertex:px,background_vert:mx,background_frag:gx,backgroundCube_vert:yx,backgroundCube_frag:xx,cube_vert:_x,cube_frag:vx,depth_vert:bx,depth_frag:Mx,distance_vert:Sx,distance_frag:wx,equirect_vert:Tx,equirect_frag:Ax,linedashed_vert:Ex,linedashed_frag:Rx,meshbasic_vert:Cx,meshbasic_frag:Ix,meshlambert_vert:Px,meshlambert_frag:Lx,meshmatcap_vert:Nx,meshmatcap_frag:Dx,meshnormal_vert:Ux,meshnormal_frag:Ox,meshphong_vert:zx,meshphong_frag:Fx,meshphysical_vert:Bx,meshphysical_frag:kx,meshtoon_vert:Gx,meshtoon_frag:Vx,points_vert:Hx,points_frag:Wx,shadow_vert:Xx,shadow_frag:$x,sprite_vert:qx,sprite_frag:Yx},Ia=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new aa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wi(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Ms});r.uniforms.tEquirect.value=t;let a=new Nt(s,r),c=t.minFilter;return t.minFilter===si&&(t.minFilter=$t),new vr(1,10,this).update(e,a),t.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Kl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new vr(1,10,null),this._boxMesh=new Nt(new Wi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ci||e.mapping===Xi?(this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jl(i,e,t){return new Ia(i,{minFilter:si,generateMipmaps:e,type:Rn,colorSpace:hn,depthBuffer:t})}function Rr(i,e,t){return new Un({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:mn,blending:Ms,depthTest:!1,depthWrite:!1})}function Sp(i){return Rr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wp(i){return Rr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Zx=256,Tp=256,Kx=512,Qu=class{constructor(e){this._cubeMapGenerator=new Kl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ea(6/r),16),Zx),c=Math.min(2*a,Tp),o=2/c,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-o*o/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=jl(a,!1,!1),n.texture.minFilter=$t);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=jx());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/c),d.sourceSize.value=c,d.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ci||e.mapping===Xi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ea(s),Tp),Kx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function jx(){return Rr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ze={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},li={basic:{uniforms:on([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:on([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:on([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:on([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:on([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Ye(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:on([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:on([ze.points,ze.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:on([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:on([ze.common,ze.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:on([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:on([ze.sprite,ze.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:on([ze.common,ze.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:on([ze.lights,ze.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};li.physical={uniforms:on([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Yl={r:0,b:0,g:0},Jx=new et,Xp=new st;Xp.set(-1,0,0,0,1,0,0,0,1);function Qx(i,e,t,n,s,r){let a=new Ye(0),c=s===!0?0:1,o,l,u=null,h=0,d=null,f=new WeakMap,m=null;function x(T){let b=T.isScene===!0?T.background:null;if(b&&b.isTexture){let y=b.mapping;(y===Ci||y===Xi||y===Ts||y===xa)&&T.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(T):b=e.get(b)}return b}function g(T){let b=T.background,y=f.get(T);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},f.set(T,y));let S=T.backgroundBlurriness;if(y.texture!==b||y.version!==b.pmremVersion||y.blurriness!==S){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new Qu(i)),y.renderTarget=m.fromTexture(b,S,y.renderTarget),y.texture!==b&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),b.addEventListener("dispose",y.onTextureDispose),y.texture=b),y.version=b.pmremVersion,y.blurriness=S}return y.renderTarget.texture}function p(T){let b=!1,y=x(T);y===null?E(a,c):y&&y.isColor&&(E(y,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(T,b){let y=x(b);y&&y.isCubeTexture?(l===void 0&&(l=new Nt(new Wi(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:Rs(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Xp),l.material.toneMapped=ht.getTransfer(y.colorSpace)!==Mt,(u!==y||h!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(o===void 0&&(o=new Nt(new Si(2,2),new Un({name:"BackgroundMaterial",uniforms:Rs(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=y,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.toneMapped=ht.getTransfer(y.colorSpace)!==Mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),o.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||d!==i.toneMapping)&&(o.material.needsUpdate=!0,u=y,h=y.version,d=i.toneMapping),o.layers.enableAll(),T.unshift(o,o.geometry,o.material,0,0,null))}function E(T,b){T.getRGB(Yl,Vu(i)),t.buffers.color.setClear(Yl.r,Yl.g,Yl.b,b,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,b=1){a.set(T),c=b,E(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,E(a,c)},render:p,addToRenderList:_,dispose:w}}function e1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function c(N,G,U,X,Y){let ee=!1,Z=h(N,X,U,G);r!==Z&&(r=Z,l(r.object)),ee=f(N,X,U,Y),ee&&m(N,X,U,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(ee||a)&&(a=!1,w(N,G,U,X),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function o(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function h(N,G,U,X){let Y=X.wireframe===!0,ee=n[G.id];ee===void 0&&(ee={},n[G.id]=ee);let Z=N.isInstancedMesh===!0?N.id:0,ae=ee[Z];ae===void 0&&(ae={},ee[Z]=ae);let j=ae[U.id];j===void 0&&(j={},ae[U.id]=j);let B=j[Y];return B===void 0&&(B=d(o()),j[Y]=B),B}function d(N){let G=[],U=[],X=[];for(let Y=0;Y<t;Y++)G[Y]=0,U[Y]=0,X[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:U,attributeDivisors:X,object:N,attributes:{},index:null}}function f(N,G,U,X){let Y=r.attributes,ee=G.attributes,Z=0,ae=U.getAttributes();for(let j in ae)if(ae[j].location>=0){let P=Y[j],$=ee[j];if($===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&($=N.instanceColor)),P===void 0||P.attribute!==$||$&&P.data!==$.data)return!0;Z++}return r.attributesNum!==Z||r.index!==X}function m(N,G,U,X){let Y={},ee=G.attributes,Z=0,ae=U.getAttributes();for(let j in ae)if(ae[j].location>=0){let P=ee[j];P===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(P=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(P=N.instanceColor));let $={};$.attribute=P,P&&P.data&&($.data=P.data),Y[j]=$,Z++}r.attributes=Y,r.attributesNum=Z,r.index=X}function x(){let N=r.newAttributes;for(let G=0,U=N.length;G<U;G++)N[G]=0}function g(N){p(N,0)}function p(N,G){let U=r.newAttributes,X=r.enabledAttributes,Y=r.attributeDivisors;U[N]=1,X[N]===0&&(i.enableVertexAttribArray(N),X[N]=1),Y[N]!==G&&(i.vertexAttribDivisor(N,G),Y[N]=G)}function _(){let N=r.newAttributes,G=r.enabledAttributes;for(let U=0,X=G.length;U<X;U++)G[U]!==N[U]&&(i.disableVertexAttribArray(U),G[U]=0)}function E(N,G,U,X,Y,ee,Z){Z===!0?i.vertexAttribIPointer(N,G,U,Y,ee):i.vertexAttribPointer(N,G,U,X,Y,ee)}function w(N,G,U,X){x();let Y=X.attributes,ee=U.getAttributes(),Z=G.defaultAttributeValues;for(let ae in ee){let j=ee[ae];if(j.location>=0){let B=Y[ae];if(B===void 0&&(ae==="instanceMatrix"&&N.instanceMatrix&&(B=N.instanceMatrix),ae==="instanceColor"&&N.instanceColor&&(B=N.instanceColor)),B!==void 0){let P=B.normalized,$=B.itemSize,ne=e.get(B);if(ne===void 0)continue;let k=ne.buffer,he=ne.type,O=ne.bytesPerElement,Q=he===i.INT||he===i.UNSIGNED_INT||B.gpuType===ll;if(B.isInterleavedBufferAttribute){let ce=B.data,Te=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,Oe=B.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let we=0;we<j.locationSize;we++)p(j.location+we,ce.meshPerAttribute);N.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let we=0;we<j.locationSize;we++)g(j.location+we);i.bindBuffer(i.ARRAY_BUFFER,k);for(let we=0;we<j.locationSize;we++)E(j.location+we,$/j.locationSize,he,P,Te*O,(Oe+$/j.locationSize*we)*O,Q)}else{if(B.isInstancedBufferAttribute){for(let ce=0;ce<j.locationSize;ce++)p(j.location+ce,B.meshPerAttribute);N.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ce=0;ce<j.locationSize;ce++)g(j.location+ce);i.bindBuffer(i.ARRAY_BUFFER,k);for(let ce=0;ce<j.locationSize;ce++)E(j.location+ce,$/j.locationSize,he,P,$*O,$/j.locationSize*ce*O,Q)}}else if(Z!==void 0){let P=Z[ae];if(P!==void 0)switch(P.length){case 2:i.vertexAttrib2fv(j.location,P);break;case 3:i.vertexAttrib3fv(j.location,P);break;case 4:i.vertexAttrib4fv(j.location,P);break;default:i.vertexAttrib1fv(j.location,P)}}}}_()}function T(){I();for(let N in n){let G=n[N];for(let U in G){let X=G[U];for(let Y in X){let ee=X[Y];for(let Z in ee)u(ee[Z].object),delete ee[Z];delete X[Y]}}delete n[N]}}function b(N){if(n[N.id]===void 0)return;let G=n[N.id];for(let U in G){let X=G[U];for(let Y in X){let ee=X[Y];for(let Z in ee)u(ee[Z].object),delete ee[Z];delete X[Y]}}delete n[N.id]}function y(N){for(let G in n){let U=n[G];for(let X in U){let Y=U[X];if(Y[N.id]===void 0)continue;let ee=Y[N.id];for(let Z in ee)u(ee[Z].object),delete ee[Z];delete Y[N.id]}}}function S(N){for(let G in n){let U=n[G],X=N.isInstancedMesh===!0?N.id:0,Y=U[X];if(Y!==void 0){for(let ee in Y){let Z=Y[ee];for(let ae in Z)u(Z[ae].object),delete Z[ae];delete Y[ee]}delete U[X],Object.keys(U).length===0&&delete n[G]}}}function I(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:I,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function t1(i,e,t){let n;function s(o){n=o}function r(o,l){i.drawArrays(n,o,l),t.update(l,n,1)}function a(o,l,u){u!==0&&(i.drawArraysInstanced(n,o,l,u),t.update(l,n,u))}function c(o,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function n1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==bn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(y){let S=y===Rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==vn&&y!==Jt&&!S&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=o(l);u!==l&&(qe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:w,maxSamples:T,samples:b}}function i1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new un,c=new st,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{let _=r?0:n,E=_*4,w=p.clippingState||null;o.value=w,w=u(m,d,E,f);for(let T=0;T!==E;++T)w[T]=t[T];p.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=o.value,m!==!0||g===null){let p=f+x*4,_=d.matrixWorldInverse;c.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,w=f;E!==x;++E,w+=4)a.copy(h[E]).applyMatrix4(_,c),a.normal.toArray(g,w),g[w+3]=a.constant}o.value=g,o.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Ap=256,s1=3,r1=20,$p=256,qp=16,a1=3,o1=new H,l1=new Ye,Er=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:c=o1}=r,o=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=o.autoClear,d=o.autoClearColor,f=o.autoClearDepth,m=o.autoClearStencil,x=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(e.background=o.getClearColor(l1));let g=new vr(n,s,u);return g.position.copy(c),g.update(o,e),o.autoClear=h,o.autoClearColor=d,o.autoClearDepth=f,o.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ap,Ea(e))}_fromTexture(e,t){e.mapping===Ci||e.mapping===Xi?this._setSize(e.image.length===0?Ap:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=jl(e,!1,!1),n=Math.log2(e)-s1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=c1(),this._integrationMaterial=u1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/qp);for(let a=0;a<=n;a++){let c=i.lodToRoughness(a,n);if(a>n-a1)r.roughness.value=c,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=c>0?Math.log2(t)+.5*Math.log2(6/($p*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=h1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function c1(){return Rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$p}u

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
	`)}function u1(){return Rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qp}},`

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
	`)}function h1(){return Rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${r1}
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
	`)}function d1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ts||f===xa)if(e.has(d)){let m=e.get(d).texture;return c(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new Ia(m.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",l),c(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Ts||f===xa,x=f===Ci||f===Xi;if(m||x){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Er(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return m&&_&&_.height>0||x&&_&&o(_)?(n===null&&(n=new Er(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function c(d,f){return f===Ts?d.mapping=Ci:f===xa&&(d.mapping=Xi),d}function o(d){let f=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&f++;return f===m}function l(d){let f=d.target;f.removeEventListener("dispose",l);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function f1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Dn("WebGLRenderer: "+n+" extension not supported."),s}}}function p1(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function c(m){o(m.target)}function o(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",c),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",c),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(m){let x=m.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function h(m){let x=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let _=x!==null?x.count:g.count-1,E=g.count>=65535?dr:hr,w=new E(Math.ceil(_/3)*6,1),T=w.array;if(x!==null){let y=x.array;p=x.version;for(let S=0,I=0;S<_;S+=3){let A=y[S+0],N=y[S+1],G=y[S+2];T[I++]=A,T[I++]=N,T[I++]=N,T[I++]=G,T[I++]=G,T[I++]=A}}else{p=g.version;for(let y=0,S=0;y<_;y+=3){let I=y+0,A=y+1,N=y+2;T[S++]=I,T[S++]=A,T[S++]=A,T[S++]=N,T[S++]=N,T[S++]=I}}w.version=p;let b=r.get(m);b&&e.remove(b),r.set(m,w)}function d(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&h(m)}else h(m);return r.get(m)}function f(){for(let m in s){let x=s[m].deref();x!==void 0&&o(x)}}return{get:l,update:u,getWireframeAttribute:d,dispose:f}}function m1(i,e,t){let n;function s(h){n=h}let r,a;function c(h){r=h.type,a=h.bytesPerElement}function o(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function l(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,n,1)}this.setMode=s,this.setIndex=c,this.render=o,this.renderInstances=l,this.renderMultiDraw=u}function g1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,c){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=c*(r/3);break;case i.LINES:t.lines+=c*(r/2);break;case i.LINE_STRIP:t.lines+=c*(r-1);break;case i.LINE_LOOP:t.lines+=c*r;break;case i.POINTS:t.points+=c*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function y1(i,e,t){let n=new WeakMap,s=new yt;function r(a,c,o){let l=a.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(c);if(d===void 0||d.count!==h){let I=function(){y.dispose(),n.delete(c),c.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=c.morphAttributes.position!==void 0,m=c.morphAttributes.normal!==void 0,x=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],p=c.morphAttributes.normal||[],_=c.morphAttributes.color||[],E=0;f===!0&&(E=1),m===!0&&(E=2),x===!0&&(E=3);let w=c.attributes.position.count*E,T=1;w>e.maxTextureSize&&(T=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let b=new Float32Array(w*T*4*h),y=new Qr(b,w,T,h);y.type=Jt,y.needsUpdate=!0;let S=E*4;for(let A=0;A<h;A++){let N=g[A],G=p[A],U=_[A],X=w*T*4*A;for(let Y=0;Y<N.count;Y++){let ee=Y*S;f===!0&&(s.fromBufferAttribute(N,Y),b[X+ee+0]=s.x,b[X+ee+1]=s.y,b[X+ee+2]=s.z,b[X+ee+3]=0),m===!0&&(s.fromBufferAttribute(G,Y),b[X+ee+4]=s.x,b[X+ee+5]=s.y,b[X+ee+6]=s.z,b[X+ee+7]=0),x===!0&&(s.fromBufferAttribute(U,Y),b[X+ee+8]=s.x,b[X+ee+9]=s.y,b[X+ee+10]=s.z,b[X+ee+11]=U.itemSize===4?s.w:1)}}d={count:h,texture:y,size:new Qe(w,T)},n.set(c,d),c.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=c.morphTargetsRelative?1:1-f;o.getUniforms().setValue(i,"morphTargetBaseInfluence",m),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function x1(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function c(){r=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:c}}var _1={[_u]:"LINEAR_TONE_MAPPING",[vu]:"REINHARD_TONE_MAPPING",[bu]:"CINEON_TONE_MAPPING",[Mu]:"ACES_FILMIC_TONE_MAPPING",[wu]:"AGX_TONE_MAPPING",[Tu]:"NEUTRAL_TONE_MAPPING",[Su]:"CUSTOM_TONE_MAPPING"};function v1(i,e,t,n,s,r){let a=new dn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,o=null,l=null,u=new sn;u.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new kt([0,2,0,0,2,0],2));let h=new Zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Nt(u,h),f=new _s(-1,1,1,-1,0,1),m=null,x=null,g=!1,p,_=null,E=[],w=!1,T=performance.now();this.setSize=function(b,y){a.setSize(b,y),c!==null&&c.setSize(b,y),o!==null&&o.setSize(b,y);for(let S=0;S<E.length;S++){let I=E[S];I.setSize&&I.setSize(b,y)}},this.setEffects=function(b){E=b,w=E.length>0&&E[0].isRenderPass===!0;let y=a.width,S=a.height;E.length>0&&c===null&&(c=new dn(y,S,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),o=new dn(y,S,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&E.some(A=>A.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new Mi(y,S),r===!0&&(l.format=ri,l.type=As)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let A=0;A<E.length;A++){let N=E[A];N.setSize&&N.setSize(y,S),I&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(b,y){if(g||b.toneMapping===ii&&E.length===0)return!1;if(_=y,y!==null){let S=y.width,I=y.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return w===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=ii,!0},this.hasRenderPass=function(){return w},this.end=function(b){b.toneMapping=p,g=!0;let y=performance.now(),S=(y-T)/1e3;T=y;let I=a,A=c;for(let N=0;N<E.length;N++){let G=E[N];G.enabled!==!1&&(G.render(b,A,I,S),G.needsSwap!==!1&&(I=A,A=A===c?o:c))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,h.defines={},ht.getTransfer(m)===Mt&&(h.defines.SRGB_TRANSFER="");let N=_1[x];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(_),b.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Yp=new zt,Zp=new Mi(1,1),Kp=new la(1),jp=new Qr,Jp=new Xo,Qp=new aa,Ep=[],Rp=[],Cp=new Float32Array(16),Ip=new Float32Array(9),Pp=new Float32Array(4);function Cr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ep[s];if(r===void 0&&(r=new Float32Array(s),Ep[s]=r),e!==0){n.toArray(r,0);for(let a=1,c=0;a!==e;++a)c+=t,i[a].toArray(r,c)}return r}function qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ql(i,e){let t=Rp[e];t===void 0&&(t=new Int32Array(e),Rp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function b1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function M1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function S1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function w1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function T1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Pp.set(n),i.uniformMatrix2fv(this.addr,!1,Pp),Yt(t,n)}}function A1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Ip.set(n),i.uniformMatrix3fv(this.addr,!1,Ip),Yt(t,n)}}function E1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Cp.set(n),i.uniformMatrix4fv(this.addr,!1,Cp),Yt(t,n)}}function R1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function C1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function I1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function P1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function L1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function N1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function D1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function U1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function ec(i){return i.version===0&&(i.compareFunction=Ou,i.needsUpdate=!0),i}function O1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ec(Zp):r=Yp,t.setTexture2D(e||r,s)}function z1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Jp,s)}function F1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ec(Kp):r=Qp,t.setTextureCube(e||r,s)}function B1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||jp,s)}function k1(i){switch(i){case 5126:return b1;case 35664:return M1;case 35665:return S1;case 35666:return w1;case 35674:return T1;case 35675:return A1;case 35676:return E1;case 5124:case 35670:return R1;case 35667:case 35671:return C1;case 35668:case 35672:return I1;case 35669:case 35673:return P1;case 5125:return L1;case 36294:return N1;case 36295:return D1;case 36296:return U1;case 35678:case 36198:case 36298:case 36306:case 35682:return O1;case 35679:case 36299:case 36307:return z1;case 35680:case 36300:case 36308:case 36293:return F1;case 36289:case 36303:case 36311:case 36292:return B1}}function G1(i,e){i.uniform1fv(this.addr,e)}function V1(i,e){let t=Cr(e,this.size,2);i.uniform2fv(this.addr,t)}function H1(i,e){let t=Cr(e,this.size,3);i.uniform3fv(this.addr,t)}function W1(i,e){let t=Cr(e,this.size,4);i.uniform4fv(this.addr,t)}function X1(i,e){let t=Cr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $1(i,e){let t=Cr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function q1(i,e){let t=Cr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Y1(i,e){i.uniform1iv(this.addr,e)}function Z1(i,e){i.uniform2iv(this.addr,e)}function K1(i,e){i.uniform3iv(this.addr,e)}function j1(i,e){i.uniform4iv(this.addr,e)}function J1(i,e){i.uniform1uiv(this.addr,e)}function Q1(i,e){i.uniform2uiv(this.addr,e)}function e_(i,e){i.uniform3uiv(this.addr,e)}function t_(i,e){i.uniform4uiv(this.addr,e)}function n_(i,e,t){let n=this.cache,s=e.length,r=Ql(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ec(Zp):a=Yp;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||a,r[c])}function i_(i,e,t){let n=this.cache,s=e.length,r=Ql(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Jp,r[a])}function s_(i,e,t){let n=this.cache,s=e.length,r=Ql(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ec(Kp):a=Qp;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||a,r[c])}function r_(i,e,t){let n=this.cache,s=e.length,r=Ql(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||jp,r[a])}function a_(i){switch(i){case 5126:return G1;case 35664:return V1;case 35665:return H1;case 35666:return W1;case 35674:return X1;case 35675:return $1;case 35676:return q1;case 5124:case 35670:return Y1;case 35667:case 35671:return Z1;case 35668:case 35672:return K1;case 35669:case 35673:return j1;case 5125:return J1;case 36294:return Q1;case 36295:return e_;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}var eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=k1(t.type)}},th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=a_(t.type)}},nh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let c=s[r];c.setValue(e,t[c.id],n)}}},ju=/(\w+)(\])?(\[|\.)?/g;function Lp(i,e){i.seq.push(e),i.map[e.id]=e}function o_(i,e,t){let n=i.name,s=n.length;for(ju.lastIndex=0;;){let r=ju.exec(n),a=ju.lastIndex,c=r[1],o=r[2]==="]",l=r[3];if(o&&(c=c|0),l===void 0||l==="["&&a+2===s){Lp(t,l===void 0?new eh(c,i,e):new th(c,i,e));break}else{let h=t.map[c];h===void 0&&(h=new nh(c),Lp(t,h)),t=h}}}var Ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let c=e.getActiveUniform(t,a),o=e.getUniformLocation(t,c.name);o_(c,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let c=t[r],o=n[c.id];o.needsUpdate!==!1&&c.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Np(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var l_=37297,c_=0;function u_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let c=a+1;n.push(`${c===e?">":" "} ${c}: ${t[a]}`)}return n.join(`
`)}var Dp=new st;function h_(i){ht._getMatrix(Dp,ht.workingColorSpace,i);let e=`mat3( ${Dp.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case jr:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Up(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let c=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+u_(i.getShaderSource(e),c)}else return r}function d_(i,e){let t=h_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var f_={[_u]:"Linear",[vu]:"Reinhard",[bu]:"Cineon",[Mu]:"ACESFilmic",[wu]:"AgX",[Tu]:"Neutral",[Su]:"Custom"};function p_(i,e){let t=f_[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zl=new H;function m_(){ht.getLuminanceCoefficients(Zl);let i=Zl.x.toFixed(4),e=Zl.y.toFixed(4),t=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function y_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function x_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:c}}return t}function Ca(i){return i!==""}function Op(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function zp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var __=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(i){return i.replace(__,v_)}function v_(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ih(t)}var b_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fp(i){return i.replace(b_,M_)}function M_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var S_={[ya]:"SHADOWMAP_TYPE_PCF",[br]:"SHADOWMAP_TYPE_VSM"};function w_(i){return S_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var T_={[Xi]:"ENVMAP_MODE_REFRACTION"};function A_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":T_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var E_={[xu]:"ENVMAP_BLENDING_MULTIPLY",[ip]:"ENVMAP_BLENDING_MIX",[sp]:"ENVMAP_BLENDING_ADD"};function R_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":E_[i.combine]||"ENVMAP_BLENDING_NONE"}function C_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,c=t.fragmentShader,o=w_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=A_(t),h=R_(t),d=g_(t),f=y_(r),m=s.createProgram(),x,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ca).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ca).join(`
`),g.length>0&&(g+=`
`)):(x=[Bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),g=[Bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ii?"#define TONE_MAPPING":"",t.toneMapping!==ii?ct.tonemapping_pars_fragment:"",t.toneMapping!==ii?p_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,d_("linearToOutputTexel",t.outputColorSpace),m_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ca).join(`
`)),a=ih(a),a=Op(a,t),a=zp(a,t),c=ih(c),c=Op(c,t),c=zp(c,t),a=Fp(a),c=Fp(c),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=p+x+a,E=p+g+c,w=Np(s,s.VERTEX_SHADER,_),T=Np(s,s.FRAGMENT_SHADER,E);s.attachShader(m,w),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(A){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",G=s.getShaderInfoLog(w)||"",U=s.getShaderInfoLog(T)||"",X=N.trim(),Y=G.trim(),ee=U.trim(),Z=!0,ae=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,w,T);else{let j=Up(s,w,"vertex"),B=Up(s,T,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+X+`
`+j+`
`+B)}else X!==""?qe("WebGLProgram: Program Info Log:",X):(Y===""||ee==="")&&(ae=!1);ae&&(A.diagnostics={runnable:Z,programLog:X,vertexShader:{log:Y,prefix:x},fragmentShader:{log:ee,prefix:g}})}s.deleteShader(w),s.deleteShader(T),y=new Ar(s,m),S=x_(s,m)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,l_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=T,this}var I_=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rh(e),t.set(e,n)),n}},rh=class{constructor(e){this.id=I_++,this.code=e,this.usedTimes=0}};function P_(i){return i===$i||i===wa||i===Ta}function L_(i,e,t,n,s,r){let a=new lr,c=new sh,o=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return o.add(y),y===0?"uv":`uv${y}`}function m(y,S,I,A,N,G){let U=A.fog,X=N.geometry,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,ee=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,Z=e.get(y.envMap||Y,ee),ae=d[y.type],j=n.precision;y.precision!==null&&(j=n.getMaxPrecision(y.precision),j!==y.precision&&qe("WebGLProgram.getParameters:",y.precision,"not supported, using",j,"instead."));let B=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,P=B!==void 0?B.length:0,$=0;X.morphAttributes.position!==void 0&&($=1),X.morphAttributes.normal!==void 0&&($=2),X.morphAttributes.color!==void 0&&($=3);let ne,k,he,O;if(ae){let Ue=li[ae];ne=Ue.vertexShader,k=Ue.fragmentShader}else{ne=y.vertexShader,k=y.fragmentShader;let Ue=c.getVertexShaderStage(y),lt=c.getFragmentShaderStage(y);c.update(y,Ue,lt),he=Ue.id,O=lt.id}let Q=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),Te=N.isInstancedMesh===!0,Oe=N.isBatchedMesh===!0,we=!!y.map,je=!!y.matcap,Be=!!Z,z=Be&&Z.isPMREMTexture===!0,de=!!y.aoMap,be=!!y.lightMap,W=!!y.bumpMap&&y.wireframe===!1,V=!!y.normalMap,ye=!!y.displacementMap,pe=!!y.emissiveMap,fe=!!y.metalnessMap,D=!!y.roughnessMap,ie=y.anisotropy>0,C=y.clearcoat>0,Le=y.diffuseRoughness>0,Re=y.dispersion>0,Ze=y.retroreflectivity>0,me=y.iridescence>0,it=y.sheen>0,Ne=y.transmission>0,Ge=ie&&!!y.anisotropyMap,R=C&&!!y.clearcoatMap,v=C&&!!y.clearcoatNormalMap,q=C&&!!y.clearcoatRoughnessMap,ge=Le&&!!y.diffuseRoughnessMap,ue=me&&!!y.iridescenceMap,ve=me&&!!y.iridescenceThicknessMap,Se=it&&!!y.sheenColorMap,re=it&&!!y.sheenRoughnessMap,oe=!!y.specularMap,Ee=!!y.specularColorMap,ke=!!y.specularIntensityMap,L=Ne&&!!y.transmissionMap,le=Ne&&!!y.thicknessMap,xe=!!y.gradientMap,Me=!!y.alphaMap,Pe=y.alphaTest>0,De=!!y.alphaHash,tt=!!y.extensions,_e=ii;y.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(_e=i.toneMapping);let ot=z?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,$e={shaderID:ae,shaderType:y.type,shaderName:y.name,vertexShader:ne,fragmentShader:k,defines:y.defines,customVertexShaderID:he,customFragmentShaderID:O,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:j,batching:Oe,batchingColor:Oe&&N._colorsTexture!==null,instancing:Te,instancingColor:Te&&N.instanceColor!==null,instancingMorph:Te&&N.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:we,matcap:je,envMap:Be,envMapMode:Be&&Z.mapping,envMapPMREM:z,envMapMaxLod:z?ot.length-1:null,envMapSize:z?ot[0].width:null,aoMap:de,lightMap:be,bumpMap:W,normalMap:V,displacementMap:ye,emissiveMap:pe,normalMapObjectSpace:V&&y.normalMapType===lp,normalMapTangentSpace:V&&y.normalMapType===Xl,packedNormalMap:V&&y.normalMapType===Xl&&P_(y.normalMap.format),metalnessMap:fe,roughnessMap:D,anisotropy:ie,anisotropyMap:Ge,clearcoat:C,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:q,diffuseRoughness:Le,diffuseRoughnessMap:ge,dispersion:Re,retroreflection:Ze,iridescence:me,iridescenceMap:ue,iridescenceThicknessMap:ve,sheen:it,sheenColorMap:Se,sheenRoughnessMap:re,specularMap:oe,specularColorMap:Ee,specularIntensityMap:ke,transmission:Ne,transmissionMap:L,thicknessMap:le,gradientMap:xe,opaque:y.transparent===!1&&y.blending===Mr&&y.alphaToCoverage===!1,alphaMap:Me,alphaTest:Pe,alphaHash:De,combine:y.combine,mapUv:we&&f(y.map.channel),aoMapUv:de&&f(y.aoMap.channel),lightMapUv:be&&f(y.lightMap.channel),bumpMapUv:W&&f(y.bumpMap.channel),normalMapUv:V&&f(y.normalMap.channel),displacementMapUv:ye&&f(y.displacementMap.channel),emissiveMapUv:pe&&f(y.emissiveMap.channel),metalnessMapUv:fe&&f(y.metalnessMap.channel),roughnessMapUv:D&&f(y.roughnessMap.channel),anisotropyMapUv:Ge&&f(y.anisotropyMap.channel),clearcoatMapUv:R&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:re&&f(y.sheenRoughnessMap.channel),specularMapUv:oe&&f(y.specularMap.channel),specularColorMapUv:Ee&&f(y.specularColorMap.channel),specularIntensityMapUv:ke&&f(y.specularIntensityMap.channel),transmissionMapUv:L&&f(y.transmissionMap.channel),thicknessMapUv:le&&f(y.thicknessMap.channel),alphaMapUv:Me&&f(y.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(V||ie),vertexNormals:!!X.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!X.attributes.uv&&(we||Me),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||X.attributes.normal===void 0&&V===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ce,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:$,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:we&&y.map.isVideoTexture===!0&&ht.getTransfer(y.map.colorSpace)===Mt,decodeVideoTextureEmissive:pe&&y.emissiveMap.isVideoTexture===!0&&ht.getTransfer(y.emissiveMap.colorSpace)===Mt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===an,flipSided:y.side===mn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:tt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&y.extensions.multiDraw===!0||Oe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return $e.vertexUv1s=o.has(1),$e.vertexUv2s=o.has(2),$e.vertexUv3s=o.has(3),o.clear(),$e}function x(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)S.push(I),S.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(g(S,y),p(S,y)),S.push(y.customProgramCacheKey),S.join()}function g(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function p(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function _(y){let S=d[y.type],I;if(S){let A=li[S];I=ql.clone(A.uniforms)}else I=y.uniforms;return I}function E(y,S){let I=u.get(S);return I!==void 0?++I.usedTimes:(I=new C_(i,S,y,s),l.push(I),u.set(S,I)),I}function w(y){if(--y.usedTimes===0){let S=l.indexOf(y);l[S]=l[l.length-1],l.pop(),u.delete(y.cacheKey),y.destroy()}}function T(y){c.remove(y)}function b(){c.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:E,releaseProgram:w,releaseShaderCache:T,programs:l,dispose:b}}function N_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let c=i.get(a);return c===void 0&&(c={},i.set(a,c)),c}function n(a){i.delete(a)}function s(a,c,o){i.get(a)[c]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function D_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function kp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function c(d,f,m,x,g,p){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:p},i[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=m,_.materialVariant=a(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=g,_.group=p),e++,_}function o(d,f,m,x,g,p,_){_.reversedDepth===!0&&(g=-g);let E=c(d,f,m,x,g,p);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):t.push(E)}function l(d,f,m,x,g,p){let _=c(d,f,m,x,g,p);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function u(d,f){t.length>1&&t.sort(d||D_),n.length>1&&n.sort(f||kp),s.length>1&&s.sort(f||kp)}function h(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:u}}function U_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Gp,i.set(n,[a])):s>=r.length?(a=new Gp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function O_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Ye};break;case"SpotLight":t={position:new H,direction:new H,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function z_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var F_=0;function B_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function k_(i){let e=new O_,t=z_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new et,a=new et;function c(l){let u=0,h=0,d=0,f=0,m=0,x=0,g=0,p=0,_=0,E=0,w=0,T=0,b=0,y=0,S=0,I=0;l.sort(B_);for(let N=0,G=l.length;N<G;N++){let U=l[N],X=U.color,Y=U.intensity,ee=U.distance,Z=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===$i?Z=U.shadow.map.texture:Z=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=X.r*Y,h+=X.g*Y,d+=X.b*Y;else if(U.isSunLight){let ae=e.get(U);if(ae.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let j=U.shadow,B=t.get(U);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[m]=B,n.sunShadowMap[m]=Z;let P=j.getViewportCount();for(let $=0;$<P;$++)n.sunShadowMatrix[x+$]=j.getMatrix($),n.sunShadowCascade[x+$]=j._cascadeData[$];x+=P,m++}n.sun[f]=ae,f++}else if(U.isDirectionalLight){let ae=e.get(U);if(ae.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let j=U.shadow,B=t.get(U);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,n.directionalShadow[g]=B,n.directionalShadowMap[g]=Z,n.directionalShadowMatrix[g]=U.shadow.matrix,T++}n.directional[g]=ae,g++}else if(U.isSpotLight){let ae=e.get(U);ae.position.setFromMatrixPosition(U.matrixWorld),ae.color.copy(X).multiplyScalar(Y),ae.distance=ee,ae.coneCos=Math.cos(U.angle),ae.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ae.decay=U.decay,n.spot[_]=ae;let j=U.shadow;if(U.map&&(n.spotLightMap[S]=U.map,S++,j.updateMatrices(U),U.castShadow&&I++),n.spotLightMatrix[_]=j.matrix,U.castShadow){let B=t.get(U);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=Z,y++}_++}else if(U.isRectAreaLight){let ae=e.get(U);ae.color.copy(X).multiplyScalar(Y),ae.halfWidth.set(U.width*.5,0,0),ae.halfHeight.set(0,U.height*.5,0),n.rectArea[E]=ae,E++}else if(U.isPointLight){let ae=e.get(U);if(ae.color.copy(U.color).multiplyScalar(U.intensity),ae.distance=U.distance,ae.decay=U.decay,U.castShadow){let j=U.shadow,B=t.get(U);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,B.shadowCameraNear=j.camera.near,B.shadowCameraFar=j.camera.far,n.pointShadow[p]=B,n.pointShadowMap[p]=Z,n.pointShadowMatrix[p]=U.shadow.matrix,b++}n.point[p]=ae,p++}else if(U.isHemisphereLight){let ae=e.get(U);ae.skyColor.copy(U.color).multiplyScalar(Y),ae.groundColor.copy(U.groundColor).multiplyScalar(Y),n.hemi[w]=ae,w++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==g||A.pointLength!==p||A.spotLength!==_||A.rectAreaLength!==E||A.hemiLength!==w||A.numSunShadows!==m||A.numDirectionalShadows!==T||A.numPointShadows!==b||A.numSpotShadows!==y||A.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=E,n.point.length=p,n.hemi.length=w,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,A.sunLength=f,A.directionalLength=g,A.pointLength=p,A.spotLength=_,A.rectAreaLength=E,A.hemiLength=w,A.numSunShadows=m,A.numDirectionalShadows=T,A.numPointShadows=b,A.numSpotShadows=y,A.numSpotMaps=S,n.version=F_++)}function o(l,u){let h=0,d=0,f=0,m=0,x=0,g=0,p=u.matrixWorldInverse;for(let _=0,E=l.length;_<E;_++){let w=l[_];if(w.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(p),h++}else if(w.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),d++}else if(w.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),m++}else if(w.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(w.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(p),g++}}}return{setup:c,setupView:o,state:n}}function Vp(i){let e=new k_(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function c(h){n.push(h)}function o(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:c}}function G_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),c;return a===void 0?(c=new Vp(i),e.set(s,[c])):r>=a.length?(c=new Vp(i),a.push(c)):c=a[r],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var V_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H_=`uniform sampler2D shadow_pass;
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
}`,W_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],X_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Hp=new et,Ra=new H,Ju=new H;function $_(i,e,t){let n=new Hi,s=new Qe,r=new Qe,a=new yt,c=new Ko,o=new jo,l={},u=t.maxTextureSize,h={[En]:mn,[mn]:En,[an]:an},d=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:V_,fragmentShader:H_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new sn;m.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Nt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ya;let p=this.type;this.render=function(b,y,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Ff&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ya);let I=i.getRenderTarget(),A=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Ms),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let U=p!==this.type;U&&y.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(Y=>Y.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,Y=b.length;X<Y;X++){let ee=b[X],Z=ee.shadow;if(Z===void 0){qe("WebGLShadowMap:",ee,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let ae=Z.getFrameExtents();s.multiply(ae),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ae.x),s.x=r.x*ae.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ae.y),s.y=r.y*ae.y,Z.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=j,Z.map===null||U===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===br){if(ee.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new dn(s.x,s.y,{format:$i,type:Rn,minFilter:$t,magFilter:$t,generateMipmaps:!1}),Z.map.texture.name=ee.name+".shadowMap",Z.map.depthTexture=new Mi(s.x,s.y,Jt),Z.map.depthTexture.name=ee.name+".shadowMapDepth",Z.map.depthTexture.format=Jn,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Ct,Z.map.depthTexture.magFilter=Ct}else ee.isPointLight?(Z.map=new Ia(s.x),Z.map.depthTexture=new la(s.x,$n)):(Z.map=new dn(s.x,s.y),Z.map.depthTexture=new Mi(s.x,s.y,$n)),Z.map.depthTexture.name=ee.name+".shadowMap",Z.map.depthTexture.format=Jn,this.type===ya?(Z.map.depthTexture.compareFunction=j?Uu:Du,Z.map.depthTexture.minFilter=$t,Z.map.depthTexture.magFilter=$t):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Ct,Z.map.depthTexture.magFilter=Ct);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let B=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();ee.isPointLight!==!0&&Z.updateMatrices(ee,S);let P=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:S.layers;for(let $=0;$<B;$++){let ne=Z.getCamera($);if(ee.isPointLight){let k=Z.camera,he=Z.matrix,O=ee.distance||k.far;O!==k.far&&(k.far=O,k.updateProjectionMatrix()),Ra.setFromMatrixPosition(ee.matrixWorld),k.position.copy(Ra),Ju.copy(k.position),Ju.add(W_[$]),k.up.copy(X_[$]),k.lookAt(Ju),k.updateMatrixWorld(),he.makeTranslation(-Ra.x,-Ra.y,-Ra.z),Hp.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Hp,k.coordinateSystem,k.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,$),i.clear();else{$===0&&(i.setRenderTarget(Z.map),i.clear());let k=Z.getViewport($);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),G.viewport(a)}n=Z.getFrustum($),w(y,S,ne,ee,P,this.type)}Z.isPointLightShadow!==!0&&this.type===br&&_(Z,S),Z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(I,A,N)};function _(b,y){let S=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new dn(s.x,s.y,{format:$i,type:Rn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(y,null,S,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(y,null,S,f,x,null)}function E(b,y,S,I){let A=null,N=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)A=N;else if(A=S.isPointLight===!0?o:c,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let G=A.uuid,U=y.uuid,X=l[G];X===void 0&&(X={},l[G]=X);let Y=X[U];Y===void 0&&(Y=A.clone(),X[U]=Y,y.addEventListener("dispose",T)),A=Y}if(A.visible=y.visible,A.wireframe=y.wireframe,I===br?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:h[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let G=i.properties.get(A);G.light=S}return A}function w(b,y,S,I,A,N){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===br)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let X=e.update(b),Y=b.material;if(Array.isArray(Y)){let ee=X.groups;for(let Z=0,ae=ee.length;Z<ae;Z++){let j=ee[Z],B=Y[j.materialIndex];if(B&&B.visible){let P=E(b,B,I,N);b.onBeforeShadow(i,b,y,S,X,P,j),i.renderBufferDirect(S,null,X,P,b,j),b.onAfterShadow(i,b,y,S,X,P,j)}}}else if(Y.visible){let ee=E(b,Y,I,N);b.onBeforeShadow(i,b,y,S,X,ee,null),i.renderBufferDirect(S,null,X,ee,b,null),b.onAfterShadow(i,b,y,S,X,ee,null)}}let U=b.children;for(let X=0,Y=U.length;X<Y;X++)w(U[X],y,S,I,A,N)}function T(b){b.target.removeEventListener("dispose",T);for(let S in l){let I=l[S],A=b.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function q_(i,e){function t(){let L=!1,le=new yt,xe=null,Me=new yt(0,0,0,0);return{setMask:function(Pe){xe!==Pe&&!L&&(i.colorMask(Pe,Pe,Pe,Pe),xe=Pe)},setLocked:function(Pe){L=Pe},setClear:function(Pe,De,tt,_e,ot){ot===!0&&(Pe*=_e,De*=_e,tt*=_e),le.set(Pe,De,tt,_e),Me.equals(le)===!1&&(i.clearColor(Pe,De,tt,_e),Me.copy(le))},reset:function(){L=!1,xe=null,Me.set(-1,0,0,0)}}}function n(){let L=!1,le=!1,xe=null,Me=null,Pe=null;return{setReversed:function(De){if(le!==De){let tt=e.get("EXT_clip_control");De?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),le=De;let _e=Pe;Pe=null,this.setClear(_e)}},getReversed:function(){return le},setTest:function(De){De?ce(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(De){xe!==De&&!L&&(i.depthMask(De),xe=De)},setFunc:function(De){if(le&&(De=xp[De]),Me!==De){switch(De){case Oo:i.depthFunc(i.NEVER);break;case zo:i.depthFunc(i.ALWAYS);break;case Fo:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case Bo:i.depthFunc(i.EQUAL);break;case ko:i.depthFunc(i.GEQUAL);break;case Go:i.depthFunc(i.GREATER);break;case Vo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=De}},setLocked:function(De){L=De},setClear:function(De){Pe!==De&&(Pe=De,le&&(De=1-De),i.clearDepth(De))},reset:function(){L=!1,xe=null,Me=null,Pe=null,le=!1}}}function s(){let L=!1,le=null,xe=null,Me=null,Pe=null,De=null,tt=null,_e=null,ot=null;return{setTest:function($e){L||($e?ce(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function($e){le!==$e&&!L&&(i.stencilMask($e),le=$e)},setFunc:function($e,Ue,lt){(xe!==$e||Me!==Ue||Pe!==lt)&&(i.stencilFunc($e,Ue,lt),xe=$e,Me=Ue,Pe=lt)},setOp:function($e,Ue,lt){(De!==$e||tt!==Ue||_e!==lt)&&(i.stencilOp($e,Ue,lt),De=$e,tt=Ue,_e=lt)},setLocked:function($e){L=$e},setClear:function($e){ot!==$e&&(i.clearStencil($e),ot=$e)},reset:function(){L=!1,le=null,xe=null,Me=null,Pe=null,De=null,tt=null,_e=null,ot=null}}}let r=new t,a=new n,c=new s,o={},l=new WeakMap,u={},h={},d={},f=new WeakMap,m=[],x=null,g=!1,p=null,_=null,E=null,w=null,T=null,b=null,y=null,S=new Ye(0,0,0),I=0,A=!1,N=null,G=null,U=null,X=null,Y=null,ee=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ae=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(j)[1]),Z=ae>=1):j.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Z=ae>=2);let B=null,P={},$=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),k=new yt().fromArray($),he=new yt().fromArray(ne);function O(L,le,xe,Me){let Pe=new Uint8Array(4),De=i.createTexture();i.bindTexture(L,De),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<xe;tt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(le+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return De}let Q={};Q[i.TEXTURE_2D]=O(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=O(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=O(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=O(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),ce(i.DEPTH_TEST),a.setFunc(nr),V(!1),ye(fu),ce(i.CULL_FACE),be(Ms);function ce(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Te(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Oe(L,le){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===le&&d[i.READ_FRAMEBUFFER]===le?!1:(i.bindFramebuffer(i.FRAMEBUFFER,le),d[i.DRAW_FRAMEBUFFER]=le,d[i.READ_FRAMEBUFFER]=le,!0):d[L]===le?!1:(i.bindFramebuffer(L,le),d[L]=le,!0)}function we(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function je(L,le){let xe=m,Me=!1;if(L){xe=f.get(le),xe===void 0&&(xe=[],f.set(le,xe));let Pe=L.textures;if(xe.length!==Pe.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let De=0,tt=Pe.length;De<tt;De++)xe[De]=i.COLOR_ATTACHMENT0+De;xe.length=Pe.length,Me=!0}}else xe[0]!==i.BACK&&(xe[0]=i.BACK,Me=!0);Me&&i.drawBuffers(xe)}function Be(L){return x!==L?(i.useProgram(L),x=L,!0):!1}let z={[ws]:i.FUNC_ADD,[kf]:i.FUNC_SUBTRACT,[Gf]:i.FUNC_REVERSE_SUBTRACT};z[Vf]=i.MIN,z[Hf]=i.MAX;let de={[Wf]:i.ZERO,[Xf]:i.ONE,[$f]:i.SRC_COLOR,[gu]:i.SRC_ALPHA,[Jf]:i.SRC_ALPHA_SATURATE,[Kf]:i.DST_COLOR,[Yf]:i.DST_ALPHA,[qf]:i.ONE_MINUS_SRC_COLOR,[yu]:i.ONE_MINUS_SRC_ALPHA,[jf]:i.ONE_MINUS_DST_COLOR,[Zf]:i.ONE_MINUS_DST_ALPHA,[Qf]:i.CONSTANT_COLOR,[ep]:i.ONE_MINUS_CONSTANT_COLOR,[tp]:i.CONSTANT_ALPHA,[np]:i.ONE_MINUS_CONSTANT_ALPHA};function be(L,le,xe,Me,Pe,De,tt,_e,ot,$e){if(L===Ms){g===!0&&(Te(i.BLEND),g=!1);return}if(g===!1&&(ce(i.BLEND),g=!0),L!==Bf){if(L!==p||$e!==A){if((_!==ws||T!==ws)&&(i.blendEquation(i.FUNC_ADD),_=ws,T=ws),$e)switch(L){case Mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ss:i.blendFunc(i.ONE,i.ONE);break;case pu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",L);break}else switch(L){case Mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pu:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mu:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",L);break}E=null,w=null,b=null,y=null,S.set(0,0,0),I=0,p=L,A=$e}return}Pe=Pe||le,De=De||xe,tt=tt||Me,(le!==_||Pe!==T)&&(i.blendEquationSeparate(z[le],z[Pe]),_=le,T=Pe),(xe!==E||Me!==w||De!==b||tt!==y)&&(i.blendFuncSeparate(de[xe],de[Me],de[De],de[tt]),E=xe,w=Me,b=De,y=tt),(_e.equals(S)===!1||ot!==I)&&(i.blendColor(_e.r,_e.g,_e.b,ot),S.copy(_e),I=ot),p=L,A=!1}function W(L,le){L.side===an?Te(i.CULL_FACE):ce(i.CULL_FACE);let xe=L.side===mn;le&&(xe=!xe),V(xe),L.blending===Mr&&L.transparent===!1?be(Ms):be(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Me=L.stencilWrite;c.setTest(Me),Me&&(c.setMask(L.stencilWriteMask),c.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),c.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),fe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function V(L){N!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),N=L)}function ye(L){L!==Of?(ce(i.CULL_FACE),L!==G&&(L===fu?i.cullFace(i.BACK):L===zf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),G=L}function pe(L){L!==U&&(Z&&i.lineWidth(L),U=L)}function fe(L,le,xe){L?(ce(i.POLYGON_OFFSET_FILL),(X!==le||Y!==xe)&&(X=le,Y=xe,a.getReversed()&&(le=-le,xe=-xe),i.polygonOffset(le,xe))):Te(i.POLYGON_OFFSET_FILL)}function D(L){L?ce(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function ie(L){L===void 0&&(L=i.TEXTURE0+ee-1),B!==L&&(i.activeTexture(L),B=L)}function C(L,le,xe){xe===void 0&&(B===null?xe=i.TEXTURE0+ee-1:xe=B);let Me=P[xe];Me===void 0&&(Me={type:void 0,texture:void 0},P[xe]=Me),(Me.type!==L||Me.texture!==le)&&(B!==xe&&(i.activeTexture(xe),B=xe),i.bindTexture(L,le||Q[L]),Me.type=L,Me.texture=le)}function Le(){let L=P[B];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Re(){try{i.compressedTexImage2D(...arguments)}catch(L){Je("WebGLState:",L)}}function Ze(){try{i.compressedTexImage3D(...arguments)}catch(L){Je("WebGLState:",L)}}function me(){try{i.texSubImage2D(...arguments)}catch(L){Je("WebGLState:",L)}}function it(){try{i.texSubImage3D(...arguments)}catch(L){Je("WebGLState:",L)}}function Ne(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Je("WebGLState:",L)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Je("WebGLState:",L)}}function R(){try{i.texStorage2D(...arguments)}catch(L){Je("WebGLState:",L)}}function v(){try{i.texStorage3D(...arguments)}catch(L){Je("WebGLState:",L)}}function q(){try{i.texImage2D(...arguments)}catch(L){Je("WebGLState:",L)}}function ge(){try{i.texImage3D(...arguments)}catch(L){Je("WebGLState:",L)}}function ue(L){return h[L]!==void 0?h[L]:i.getParameter(L)}function ve(L,le){h[L]!==le&&(i.pixelStorei(L,le),h[L]=le)}function Se(L){k.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),k.copy(L))}function re(L){he.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),he.copy(L))}function oe(L,le){let xe=l.get(le);xe===void 0&&(xe=new WeakMap,l.set(le,xe));let Me=xe.get(L);Me===void 0&&(Me=i.getUniformBlockIndex(le,L.name),i.uniformBlockBinding(le,Me,Me),xe.set(L,Me))}function Ee(L,le,xe){let Pe=l.get(le).get(L);o[Pe]!==xe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pe,xe),o[Pe]=xe)}function ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},B=null,P={},d={},o={},f=new WeakMap,m=[],x=null,g=!1,p=null,_=null,E=null,w=null,T=null,b=null,y=null,S=new Ye(0,0,0),I=0,A=!1,N=null,G=null,U=null,X=null,Y=null,k.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:ce,disable:Te,bindFramebuffer:Oe,getBoundFramebuffer:we,drawBuffers:je,useProgram:Be,setBlending:be,setMaterial:W,setFlipSided:V,setCullFace:ye,setLineWidth:pe,setPolygonOffset:fe,setScissorTest:D,activeTexture:ie,bindTexture:C,unbindTexture:Le,compressedTexImage2D:Re,compressedTexImage3D:Ze,texImage2D:q,texImage3D:ge,pixelStorei:ve,getParameter:ue,updateUBOMapping:oe,uniformBlockBinding:Ee,texStorage2D:R,texStorage3D:v,texSubImage2D:me,texSubImage3D:it,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Ge,scissor:Se,viewport:re,reset:ke}}function Y_(i,e,t,n,s,r,a){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Qe,u=new WeakMap,h=new Set,d,f=new WeakMap,m=new Set,x=new FinalizationRegistry(R=>m.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,v){return g?new OffscreenCanvas(R,v):rr("canvas")}function _(R,v,q){let ge=1,ue=Ge(R);if((ue.width>q||ue.height>q)&&(ge=q/Math.max(ue.width,ue.height)),ge<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ve=Math.floor(ge*ue.width),Se=Math.floor(ge*ue.height);d===void 0&&(d=p(ve,Se));let re=v?p(ve,Se):d;return re.width=ve,re.height=Se,re.getContext("2d").drawImage(R,0,0,ve,Se),qe("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ve+"x"+Se+")."),re}else return"data"in R&&qe("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),R;return R}function E(R){return R.type===Jt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function w(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,v,q,ge,ue,ve=!1){if(R!==null){if(i[R]!==void 0)return i[R];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Se;ge&&(Se=e.get("EXT_texture_norm16"),Se||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=v;if(v===i.RED&&(q===i.FLOAT&&(re=i.R32F),q===i.HALF_FLOAT&&(re=i.R16F),q===i.UNSIGNED_BYTE&&(re=i.R8),q===i.UNSIGNED_SHORT&&Se&&(re=Se.R16_EXT),q===i.SHORT&&Se&&(re=Se.R16_SNORM_EXT)),v===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(re=i.R8UI),q===i.UNSIGNED_SHORT&&(re=i.R16UI),q===i.UNSIGNED_INT&&(re=i.R32UI),q===i.BYTE&&(re=i.R8I),q===i.SHORT&&(re=i.R16I),q===i.INT&&(re=i.R32I)),v===i.RG&&(q===i.FLOAT&&(re=i.RG32F),q===i.HALF_FLOAT&&(re=i.RG16F),q===i.UNSIGNED_BYTE&&(re=i.RG8),q===i.UNSIGNED_SHORT&&Se&&(re=Se.RG16_EXT),q===i.SHORT&&Se&&(re=Se.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(re=i.RG8UI),q===i.UNSIGNED_SHORT&&(re=i.RG16UI),q===i.UNSIGNED_INT&&(re=i.RG32UI),q===i.BYTE&&(re=i.RG8I),q===i.SHORT&&(re=i.RG16I),q===i.INT&&(re=i.RG32I)),v===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(re=i.RGB8UI),q===i.UNSIGNED_SHORT&&(re=i.RGB16UI),q===i.UNSIGNED_INT&&(re=i.RGB32UI),q===i.BYTE&&(re=i.RGB8I),q===i.SHORT&&(re=i.RGB16I),q===i.INT&&(re=i.RGB32I)),v===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),q===i.UNSIGNED_INT&&(re=i.RGBA32UI),q===i.BYTE&&(re=i.RGBA8I),q===i.SHORT&&(re=i.RGBA16I),q===i.INT&&(re=i.RGBA32I)),v===i.RGB&&(q===i.UNSIGNED_SHORT&&Se&&(re=Se.RGB16_EXT),q===i.SHORT&&Se&&(re=Se.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),v===i.RGBA){let oe=ve?jr:ht.getTransfer(ue);q===i.FLOAT&&(re=i.RGBA32F),q===i.HALF_FLOAT&&(re=i.RGBA16F),q===i.UNSIGNED_BYTE&&(re=oe===Mt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Se&&(re=Se.RGBA16_EXT),q===i.SHORT&&Se&&(re=Se.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function y(R,v){let q;return R?v===null||v===$n||v===As?q=i.DEPTH24_STENCIL8:v===Jt?q=i.DEPTH32F_STENCIL8:v===wr&&(q=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===$n||v===As?q=i.DEPTH_COMPONENT24:v===Jt?q=i.DEPTH_COMPONENT32F:v===wr&&(q=i.DEPTH_COMPONENT16),q}function S(R,v){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ct&&R.minFilter!==$t?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function I(R){let v=new WeakRef(R);n.get(R).__ref=v,m.add(v),x.register(R,v,v)}function A(R){let v=n.get(R).__ref;v!==void 0&&(m.delete(v),x.unregister(v))}function N(R){U(R.target)}function G(R){X(R.target)}function U(R){R.removeEventListener("dispose",N),A(R),ee(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function X(R){R.removeEventListener("dispose",G),A(R),ae(R)}function Y(){for(let R of m){let v=R.deref();v!==void 0&&(v.isRenderTarget===!0?X(v):U(v))}m.clear(),h.clear()}function ee(R){let v=n.get(R);if(v.__webglInit===void 0)return;let q=R.source,ge=f.get(q);if(ge){let ue=ge[v.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&Z(R),Object.keys(ge).length===0&&f.delete(q)}n.remove(R)}function Z(R){let v=n.get(R);i.deleteTexture(v.__webglTexture);let q=R.source,ge=f.get(q);delete ge[v.__cacheKey],a.memory.textures--}function ae(R){let v=n.get(R);v.__depthDisposeCallback&&v.__depthDisposeCallback();let q=R.depthTexture;if(q&&q.renderTarget===R&&U(q),R.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(v.__webglFramebuffer[ue]))for(let ve=0;ve<v.__webglFramebuffer[ue].length;ve++)i.deleteFramebuffer(v.__webglFramebuffer[ue][ve]);else i.deleteFramebuffer(v.__webglFramebuffer[ue]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[ue])}else{if(Array.isArray(v.__webglFramebuffer))for(let ue=0;ue<v.__webglFramebuffer.length;ue++)i.deleteFramebuffer(v.__webglFramebuffer[ue]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ue=0;ue<v.__webglColorRenderbuffer.length;ue++)v.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[ue]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ge=R.textures;for(let ue=0,ve=ge.length;ue<ve;ue++){let Se=n.get(ge[ue]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),a.memory.textures--),n.remove(ge[ue])}n.remove(R)}let j=0;function B(){j=0}function P(){return j}function $(R){j=R}function ne(){let R=j;return R>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,R}function k(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function he(R,v){let q=n.get(R);if(R.isVideoTexture&&it(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let ge=R.image;if(ge===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{be(q,R,v);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+v)}function O(R,v){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){be(q,R,v);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+v)}function Q(R,v){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){be(q,R,v);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+v)}function ce(R,v){let q=n.get(R);if(R.version>0&&q.__version!==R.version){W(q,R,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+v)}let Te={[Bi]:i.REPEAT,[Ln]:i.CLAMP_TO_EDGE,[ir]:i.MIRRORED_REPEAT},Oe={[Ct]:i.NEAREST,[Sr]:i.NEAREST_MIPMAP_NEAREST,[_a]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[ol]:i.LINEAR_MIPMAP_NEAREST,[si]:i.LINEAR_MIPMAP_LINEAR},we={[up]:i.NEVER,[Ou]:i.ALWAYS,[hp]:i.LESS,[Du]:i.LEQUAL,[dp]:i.EQUAL,[Uu]:i.GEQUAL,[fp]:i.GREATER,[pp]:i.NOTEQUAL};function je(R,v){let q=v.magFilter,ge=v.minFilter;if(v.type===Jt&&v.format!==Jn&&v.format!==ri&&e.has("OES_texture_float_linear")===!1&&((q!==Ct||ge!==Ct&&ge!==Sr)&&Dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Ct,ge=ge!==Ct&&ge!==$t&&v.mipmaps.length>0?Sr:Ct),i.texParameteri(R,i.TEXTURE_WRAP_S,Te[v.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Te[v.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Te[v.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Oe[q]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Oe[ge]),v.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,we[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ct||v.minFilter!==_a&&v.minFilter!==si||v.type===Jt&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let ue=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Be(R,v){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",N),I(v));let ge=v.source,ue=f.get(ge);ue===void 0&&(ue={},f.set(ge,ue));let ve=k(v);if(ve!==R.__cacheKey){ue[ve]===void 0&&(ue[ve]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ue[ve].usedTimes++;let Se=ue[R.__cacheKey];Se!==void 0&&(ue[R.__cacheKey].usedTimes--,Se.usedTimes===0&&Z(v)),R.__cacheKey=ve,R.__webglTexture=ue[ve].texture}return q}function z(R,v,q){return Math.floor(Math.floor(R/q)/v)}function de(R,v,q,ge){let ve=R.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,q,ge,v.data);else{ve.sort((ke,L)=>ke.start-L.start);let Se=0;for(let ke=1;ke<ve.length;ke++){let L=ve[Se],le=ve[ke],xe=L.start+L.count,Me=z(le.start,v.width,4),Pe=z(L.start,v.width,4);le.start<=xe+1&&Me===Pe&&z(le.start+le.count-1,v.width,4)===Me?L.count=Math.max(L.count,le.start+le.count-L.start):(++Se,ve[Se]=le)}ve.length=Se+1;let re=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),Ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let ke=0,L=ve.length;ke<L;ke++){let le=ve[ke],xe=Math.floor(le.start/4),Me=Math.ceil(le.count/4),Pe=xe%v.width,De=Math.floor(xe/v.width),tt=Me,_e=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,De),t.texSubImage2D(i.TEXTURE_2D,0,Pe,De,tt,_e,q,ge,v.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function be(R,v,q){let ge=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ge=i.TEXTURE_3D);let ue=Be(R,v),ve=v.source;t.bindTexture(ge,R.__webglTexture,i.TEXTURE0+q);let Se=n.get(ve);if(ve.version!==Se.__version||ue===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let _e=ht.getPrimaries(ht.workingColorSpace),ot=v.colorSpace===Ii?null:ht.getPrimaries(v.colorSpace),$e=v.colorSpace===Ii||_e===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let oe=_(v.image,!1,s.maxTextureSize);oe=Ne(v,oe);let Ee=r.convert(v.format,v.colorSpace),ke=r.convert(v.type),L=b(v.internalFormat,Ee,ke,v.normalized,v.colorSpace,v.isVideoTexture);je(ge,v);let le,xe=v.mipmaps,Me=v.isVideoTexture!==!0,Pe=Se.__version===void 0||ue===!0,De=ve.dataReady,tt=S(v,oe);if(v.isDepthTexture)L=y(v.format===ri,v.type),Pe&&(Me?t.texStorage2D(i.TEXTURE_2D,1,L,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,L,oe.width,oe.height,0,Ee,ke,null));else if(v.isDataTexture)if(xe.length>0){Me&&Pe&&t.texStorage2D(i.TEXTURE_2D,tt,L,xe[0].width,xe[0].height);for(let _e=0,ot=xe.length;_e<ot;_e++)le=xe[_e],Me?De&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,le.width,le.height,Ee,ke,le.data):t.texImage2D(i.TEXTURE_2D,_e,L,le.width,le.height,0,Ee,ke,le.data);v.generateMipmaps=!1}else Me?(Pe&&t.texStorage2D(i.TEXTURE_2D,tt,L,oe.width,oe.height),De&&de(v,oe,Ee,ke)):t.texImage2D(i.TEXTURE_2D,0,L,oe.width,oe.height,0,Ee,ke,oe.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Me&&Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,L,xe[0].width,xe[0].height,oe.depth);for(let _e=0,ot=xe.length;_e<ot;_e++)if(le=xe[_e],v.format!==bn)if(Ee!==null)if(Me){if(De)if(v.layerUpdates.size>0){let $e=Xu(le.width,le.height,v.format,v.type);for(let Ue of v.layerUpdates){let lt=le.data.subarray(Ue*$e/le.data.BYTES_PER_ELEMENT,(Ue+1)*$e/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,Ue,le.width,le.height,1,Ee,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,le.width,le.height,oe.depth,Ee,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,L,le.width,le.height,oe.depth,0,le.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?De&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,le.width,le.height,oe.depth,Ee,ke,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,L,le.width,le.height,oe.depth,0,Ee,ke,le.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Me&&Pe&&t.texStorage2D(i.TEXTURE_2D,tt,L,xe[0].width,xe[0].height);for(let _e=0,ot=xe.length;_e<ot;_e++)le=xe[_e],v.format!==bn?Ee!==null?Me?De&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,le.width,le.height,Ee,le.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,L,le.width,le.height,0,le.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?De&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,le.width,le.height,Ee,ke,le.data):t.texImage2D(i.TEXTURE_2D,_e,L,le.width,le.height,0,Ee,ke,le.data)}else if(v.isDataArrayTexture)if(Me){if(Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,L,oe.width,oe.height,oe.depth),De)if(v.layerUpdates.size>0){let _e=Xu(oe.width,oe.height,v.format,v.type);for(let ot of v.layerUpdates){let $e=oe.data.subarray(ot*_e/oe.data.BYTES_PER_ELEMENT,(ot+1)*_e/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,oe.width,oe.height,1,Ee,ke,$e)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Ee,ke,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,oe.width,oe.height,oe.depth,0,Ee,ke,oe.data);else if(v.isData3DTexture)Me?(Pe&&t.texStorage3D(i.TEXTURE_3D,tt,L,oe.width,oe.height,oe.depth),De&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Ee,ke,oe.data)):t.texImage3D(i.TEXTURE_3D,0,L,oe.width,oe.height,oe.depth,0,Ee,ke,oe.data);else if(v.isFramebufferTexture){if(Pe)if(Me)t.texStorage2D(i.TEXTURE_2D,tt,L,oe.width,oe.height);else{let _e=oe.width,ot=oe.height;for(let $e=0;$e<tt;$e++)t.texImage2D(i.TEXTURE_2D,$e,L,_e,ot,0,Ee,ke,null),_e>>=1,ot>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _e=i.canvas;if(_e.getAttribute("content")!=="drawable"&&_e.setAttribute("content","drawable"),oe.hasAttribute("drawable")||oe.setAttribute("drawable",""),oe.parentNode!==_e){_e.appendChild(oe),h.add(v),_e.onpaint=lt=>{let Ft=lt.changedElements;for(let zn of h)Ft.includes(zn.image)&&(zn.needsUpdate=!0)},_e.requestPaint();return}let ot;try{ot=_e.getElementImageDefaultSize(oe)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;_e.requestPaint();return}let $e=Math.ceil(ot.width),Ue=Math.ceil(ot.height);if($e===0||Ue===0)return;(Pe||R.__width!==$e||R.__height!==Ue)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$e,Ue,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=$e,R.__height=Ue),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,oe,{width:$e,height:Ue}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xe.length>0){if(Me&&Pe){let _e=Ge(xe[0]);t.texStorage2D(i.TEXTURE_2D,tt,L,_e.width,_e.height)}for(let _e=0,ot=xe.length;_e<ot;_e++)le=xe[_e],Me?De&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Ee,ke,le):t.texImage2D(i.TEXTURE_2D,_e,L,Ee,ke,le);v.generateMipmaps=!1}else if(Me){if(Pe){let _e=Ge(oe);t.texStorage2D(i.TEXTURE_2D,tt,L,_e.width,_e.height)}De&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,ke,oe)}else t.texImage2D(i.TEXTURE_2D,0,L,Ee,ke,oe);E(v)&&v.mipmapsAutoUpdate===!0&&w(ge),Se.__version=ve.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function W(R,v,q){if(v.image.length!==6)return;let ge=Be(R,v),ue=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+q);let ve=n.get(ue);if(ue.version!==ve.__version||ge===!0){t.activeTexture(i.TEXTURE0+q);let Se=ht.getPrimaries(ht.workingColorSpace),re=v.colorSpace===Ii?null:ht.getPrimaries(v.colorSpace),oe=v.colorSpace===Ii||Se===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Ee=v.isCompressedTexture||v.image[0].isCompressedTexture,ke=v.image[0]&&v.image[0].isDataTexture,L=[];for(let Ue=0;Ue<6;Ue++)!Ee&&!ke?L[Ue]=_(v.image[Ue],!0,s.maxCubemapSize):L[Ue]=ke?v.image[Ue].image:v.image[Ue],L[Ue]=Ne(v,L[Ue]);let le=L[0],xe=r.convert(v.format,v.colorSpace),Me=r.convert(v.type),Pe=b(v.internalFormat,xe,Me,v.normalized,v.colorSpace),De=v.isVideoTexture!==!0,tt=ve.__version===void 0||ge===!0,_e=ue.dataReady,ot=S(v,le);je(i.TEXTURE_CUBE_MAP,v);let $e;if(v.isDepthTexture){if(Pe=y(v.format===ri,v.type),tt)if(De)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pe,le.width,le.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Pe,le.width,le.height,0,xe,Me,null)}else if(Ee){De&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Pe,le.width,le.height);for(let Ue=0;Ue<6;Ue++){$e=L[Ue].mipmaps;for(let lt=0;lt<$e.length;lt++){let Ft=$e[lt];v.format!==bn?xe!==null?De?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,lt,0,0,Ft.width,Ft.height,xe,Ft.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,lt,Pe,Ft.width,Ft.height,0,Ft.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,lt,0,0,Ft.width,Ft.height,xe,Me,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,lt,Pe,Ft.width,Ft.height,0,xe,Me,Ft.data)}}}else{if($e=v.mipmaps,De&&tt){$e.length>0&&ot++;let Ue=Ge(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Pe,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(ke){De?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,L[Ue].width,L[Ue].height,xe,Me,L[Ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Pe,L[Ue].width,L[Ue].height,0,xe,Me,L[Ue].data);for(let lt=0;lt<$e.length;lt++){let zn=$e[lt].image[Ue].image;De?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,lt+1,0,0,zn.width,zn.height,xe,Me,zn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,lt+1,Pe,zn.width,zn.height,0,xe,Me,zn.data)}}else{De?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,xe,Me,L[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Pe,xe,Me,L[Ue]);for(let lt=0;lt<$e.length;lt++){let Ft=$e[lt];De?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,lt+1,0,0,xe,Me,Ft.image[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,lt+1,Pe,xe,Me,Ft.image[Ue])}}}E(v)&&v.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),ve.__version=ue.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function V(R,v,q,ge,ue,ve){let Se=r.convert(q.format,q.colorSpace),re=r.convert(q.type),oe=b(q.internalFormat,Se,re,q.normalized,q.colorSpace),Ee=n.get(v),ke=n.get(q);if(ke.__renderTarget=v,!Ee.__hasExternalTextures){let L=Math.max(1,v.width>>ve),le=Math.max(1,v.height>>ve);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,ve,oe,L,le,v.depth,0,Se,re,null):t.texImage2D(ue,ve,oe,L,le,0,Se,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),me(v)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ue,ke.__webglTexture,0,Ze(v)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,ue,ke.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(R,v,q){if(i.bindRenderbuffer(i.RENDERBUFFER,R),v.depthBuffer){let ge=v.depthTexture,ue=ge&&ge.isDepthTexture?ge.type:null,ve=y(v.stencilBuffer,ue),Se=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(v)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze(v),ve,v.width,v.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze(v),ve,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ve,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,R)}else{let ge=v.textures;for(let ue=0;ue<ge.length;ue++){let ve=ge[ue],Se=r.convert(ve.format,ve.colorSpace),re=r.convert(ve.type),oe=b(ve.internalFormat,Se,re,ve.normalized,ve.colorSpace);me(v)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze(v),oe,v.width,v.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze(v),oe,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,oe,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(R,v,q){let ge=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=n.get(v.depthTexture);ue.__renderTarget=v;let ve=ge?v.depthTexture.image[0]:v.depthTexture.image;(!ue.__webglTexture||ve.width!==v.width||ve.height!==v.height)&&(ve.width=v.width,ve.height=v.height,v.depthTexture.needsUpdate=!0),ge?ce(v.depthTexture,0):he(v.depthTexture,0);let Se=ue.__webglTexture,re=Ze(v),oe=ge?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Ee=v.depthTexture.format===ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Jn)me(v)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,oe,Se,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,oe,Se,0);else if(v.depthTexture.format===ri)me(v)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,oe,Se,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,oe,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(R){let v=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let ge=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ge){let ue=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ge.removeEventListener("dispose",ue)};ge.addEventListener("dispose",ue),v.__depthDisposeCallback=ue}v.__boundDepthTexture=ge}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(q)for(let ge=0;ge<6;ge++)pe(v.__webglFramebuffer[ge],R,ge);else R.texture.mipmaps.length>0?pe(v.__webglFramebuffer[0],R,0):pe(v.__webglFramebuffer,R,0);else if(q){v.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ge]),v.__webglDepthbuffer[ge]===void 0)v.__webglDepthbuffer[ge]=i.createRenderbuffer(),ye(v.__webglDepthbuffer[ge],R,!1);else{let ue=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=v.__webglDepthbuffer[ge];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ve)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ye(v.__webglDepthbuffer,R,!1);else{let ue=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function D(R,v,q){let ge=n.get(R);v!==void 0&&V(ge.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&fe(R)}function ie(R){let v=R.texture,q=n.get(R),ge=n.get(v);R.addEventListener("dispose",G),I(R);let ue=R.textures,ve=R.isWebGLCubeRenderTarget===!0,Se=ue.length>1;if(Se||(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=v.version,a.memory.textures++),ve){q.__webglFramebuffer=[];for(let re=0;re<6;re++)if(v.mipmaps.length>0){q.__webglFramebuffer[re]=[];for(let oe=0;oe<v.mipmaps.length;oe++)q.__webglFramebuffer[re][oe]=i.createFramebuffer()}else q.__webglFramebuffer[re]=i.createFramebuffer()}else{if(v.mipmaps.length>0){q.__webglFramebuffer=[];for(let re=0;re<v.mipmaps.length;re++)q.__webglFramebuffer[re]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Se)for(let re=0,oe=ue.length;re<oe;re++){let Ee=n.get(ue[re]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&me(R)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let re=0;re<ue.length;re++){let oe=ue[re];q.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[re]);let Ee=r.convert(oe.format,oe.colorSpace),ke=r.convert(oe.type),L=b(oe.internalFormat,Ee,ke,oe.normalized,oe.colorSpace,R.isXRRenderTarget===!0),le=Ze(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,L,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,q.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),je(i.TEXTURE_CUBE_MAP,v);for(let re=0;re<6;re++)if(v.mipmaps.length>0)for(let oe=0;oe<v.mipmaps.length;oe++)V(q.__webglFramebuffer[re][oe],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,oe);else V(q.__webglFramebuffer[re],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);E(v)?w(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let re=0,oe=ue.length;re<oe;re++){let Ee=ue[re],ke=n.get(Ee),L=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,ke.__webglTexture),je(L,Ee),V(q.__webglFramebuffer,R,Ee,i.COLOR_ATTACHMENT0+re,L,0),E(Ee)&&w(L)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(re=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,ge.__webglTexture),je(re,v),v.mipmaps.length>0)for(let oe=0;oe<v.mipmaps.length;oe++)V(q.__webglFramebuffer[oe],R,v,i.COLOR_ATTACHMENT0,re,oe);else V(q.__webglFramebuffer,R,v,i.COLOR_ATTACHMENT0,re,0);E(v)?w(re):v.mipmaps.length>0&&i.texParameteri(re,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&fe(R)}function C(R){let v=R.textures;for(let q=0,ge=v.length;q<ge;q++){let ue=v[q];if(E(ue)&&ue.mipmapsAutoUpdate===!0){let ve=T(R),Se=n.get(ue).__webglTexture;t.bindTexture(ve,Se),w(ve),t.unbindTexture()}}}let Le=[];function Re(R){if(R.samples>0){if(me(R)===!1){let v=R.textures,q=R.width,ge=R.height,ue=i.COLOR_BUFFER_BIT,ve=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(R),re=v.length>1;if(re)for(let Ee=0;Ee<v.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ee=0;Ee<v.length;Ee++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Ee]);let ke=n.get(v[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ke,0)}i.blitFramebuffer(0,0,q,ge,0,0,q,ge,ue,i.NEAREST),o===!0&&(Le.length=0,Le.push(i.COLOR_ATTACHMENT0+Ee),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Le.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Ee=0;Ee<v.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Ee]);let ke=n.get(v[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&o){let v=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Ze(R){return Math.min(s.maxSamples,R.samples)}function me(R){let v=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function it(R){let v=a.render.frame;u.get(R)!==v&&(u.set(R,v),R.update())}function Ne(R,v){let q=R.colorSpace,ge=R.format,ue=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==hn&&q!==Ii&&(ht.getTransfer(q)===Mt?(ge!==bn||ue!==vn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",q)),v}function Ge(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=ne,this.resetTextureUnits=B,this.getTextureUnits=P,this.setTextureUnits=$,this.setTexture2D=he,this.setTexture2DArray=O,this.setTexture3D=Q,this.setTextureCube=ce,this.rebindTextures=D,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=V,this.useMultisampledRTT=me,this.dispose=Y}function Z_(i,e){function t(n,s=Ii){let r,a=ht.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Iu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Eu)return i.BYTE;if(n===Ru)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===ll)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===Jt)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===Pu)return i.ALPHA;if(n===Lu)return i.RGB;if(n===bn)return i.RGBA;if(n===Jn)return i.DEPTH_COMPONENT;if(n===ri)return i.DEPTH_STENCIL;if(n===hl)return i.RED;if(n===dl)return i.RED_INTEGER;if(n===$i)return i.RG;if(n===fl)return i.RG_INTEGER;if(n===pl)return i.RGBA_INTEGER;if(n===va||n===ba||n===Ma||n===Sa)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ml||n===gl||n===yl||n===xl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===vl||n===bl||n===Ml||n===Sl||n===wa||n===wl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_l||n===vl)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ml)return r.COMPRESSED_R11_EAC;if(n===Sl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wa)return r.COMPRESSED_RG11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Tl||n===Al||n===El||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Nl||n===Dl||n===Ul||n===Ol||n===zl||n===Fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===El)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Il)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ll)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ul)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bl||n===kl||n===Gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Bl)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vl||n===Hl||n===Ta||n===Wl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var K_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j_=`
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

}`,ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Un({vertexShader:K_,fragmentShader:j_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new Si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oh=class extends Qn{constructor(e,t){super();let n=this,s=null,r=1,a=null,c="local-floor",o=1,l=null,u=null,h=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new ah,p={},_=t.getContextAttributes(),E=null,w=null,T=[],b=[],y=new Qe,S=null,I=null,A=new Xt;A.viewport=new yt;let N=new Xt;N.viewport=new yt;let G=[A,N],U=new rl,X=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let he=T[k];return he===void 0&&(he=new cr,T[k]=he),he.getTargetRaySpace()},this.getControllerGrip=function(k){let he=T[k];return he===void 0&&(he=new cr,T[k]=he),he.getGripSpace()},this.getHand=function(k){let he=T[k];return he===void 0&&(he=new cr,T[k]=he),he.getHandSpace()};function ee(k){let he=b.indexOf(k.inputSource);if(he===-1)return;let O=T[he];O!==void 0&&(O.update(k.inputSource,k.frame,l||a),O.dispatchEvent({type:k.type,data:k.inputSource}))}function Z(){s.removeEventListener("select",ee),s.removeEventListener("selectstart",ee),s.removeEventListener("selectend",ee),s.removeEventListener("squeeze",ee),s.removeEventListener("squeezestart",ee),s.removeEventListener("squeezeend",ee),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",ae);for(let k=0;k<T.length;k++){let he=b[k];he!==null&&(b[k]=null,T[k].disconnect(he))}X=null,Y=null,g.reset();for(let k in p)delete p[k];if(e.setRenderTarget(E),f=null,d=null,h=null,s=null,w=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),I!==null){let k=I.camera;k.fov=I.fov,k.zoom=I.zoom,k.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){c=k,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",ee),s.addEventListener("selectstart",ee),s.addEventListener("selectend",ee),s.addEventListener("squeeze",ee),s.addEventListener("squeezestart",ee),s.addEventListener("squeezeend",ee),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",ae),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let O=null,Q=null,ce=null;_.depth&&(ce=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,O=_.stencil?ri:Jn,Q=_.stencil?As:$n);let Te={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Te),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new dn(d.textureWidth,d.textureHeight,{format:bn,type:vn,depthTexture:new Mi(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let O={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,O),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new dn(f.framebufferWidth,f.framebufferHeight,{format:bn,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await s.requestReferenceSpace(c),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ae(k){for(let he=0;he<k.removed.length;he++){let O=k.removed[he],Q=b.indexOf(O);Q>=0&&(b[Q]=null,T[Q].disconnect(O))}for(let he=0;he<k.added.length;he++){let O=k.added[he],Q=b.indexOf(O);if(Q===-1){for(let Te=0;Te<T.length;Te++)if(Te>=b.length){b.push(O),Q=Te;break}else if(b[Te]===null){b[Te]=O,Q=Te;break}if(Q===-1)break}let ce=T[Q];ce&&ce.connect(O)}}function j(k,he){he===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(he.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let he=k.near,O=k.far;g.texture!==null&&(g.depthNear>0&&(he=g.depthNear),g.depthFar>0&&(O=g.depthFar)),U.near=N.near=A.near=he,U.far=N.far=A.far=O,(X!==U.near||Y!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),X=U.near,Y=U.far),U.layers.mask=k.layers.mask|6,A.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;let Q=k.parent,ce=U.cameras;j(U,Q);for(let Te=0;Te<ce.length;Te++)j(ce[Te],Q);U.projectionMatrix.copy(A.projectionMatrix),U.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&k.isPerspectiveCamera&&(I={camera:k,fov:k.fov,zoom:k.zoom}),B(k,U,Q)};function B(k,he,O){O===null?k.matrix.copy(he.matrixWorld):(k.matrix.copy(O.matrixWorld),k.matrix.invert(),k.matrix.multiply(he.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(he.projectionMatrix),k.projectionMatrixInverse.copy(he.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=hs*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return o},this.setFoveation=function(k){o=k,d!==null&&(d.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(k){return p[k]};let P=null;function $(k,he){if(u=he.getViewerPose(l||a),m=he,u!==null){let O=u.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let Q=!1;O.length!==U.cameras.length&&(U.cameras.length=0,Q=!0);for(let we=0;we<O.length;we++){let je=O[we],Be=null;if(f!==null)Be=f.getViewport(je);else{let de=h.getViewSubImage(d,je);Be=de.viewport,we===0&&(e.setRenderTargetTextures(w,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(w))}let z=G[we];z===void 0&&(z=new Xt,z.layers.enable(we),z.viewport=new yt,G[we]=z),z.matrix.fromArray(je.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(je.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(Be.x,Be.y,Be.width,Be.height),we===0&&(U.matrix.copy(z.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Q===!0&&U.cameras.push(z)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let we=h.getDepthInformation(O[0]);we&&we.isValid&&we.texture&&g.init(we,s.renderState)}if(ce&&ce.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let we=0;we<O.length;we++){let je=O[we].camera;if(je){let Be=p[je];Be||(Be=new ca,p[je]=Be);let z=h.getCameraImage(je);Be.sourceTexture=z}}}}for(let O=0;O<T.length;O++){let Q=b[O],ce=T[O];Q!==null&&ce!==void 0&&ce.update(Q,he,l||a)}P&&P(k,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),m=null}let ne=new Wp;ne.setAnimationLoop($),this.setAnimationLoop=function(k){P=k},this.dispose=function(){}}},J_=new et,em=new st;em.set(-1,0,0,0,1,0,0,0,1);function Q_(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Vu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,E,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,w)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&c(g,p)):p.isPointsMaterial?o(g,p,_,E):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===mn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===mn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),E=_.envMap,w=_.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(J_.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(em),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function c(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function o(g,p,_,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=E*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===mn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ev(i,e,t,n){let s={},r={};function a(_,E){let w=E.program;n.uniformBlockBinding(_,w,s[_.id])}function c(_,E){let w=s[_.id];w===void 0&&(m(_),w=o(_),s[_.id]=w,_.addEventListener("dispose",g));let T=E.program;n.updateUBOMapping(_,T);let b=e.render.frame;r[_.id]!==b&&(l(_),r[_.id]=b)}function o(_){let E=i.createBuffer(),w=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(_){let E=s[_.id],w=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,y=w.length;b<y;b++){let S=w[b];if(Array.isArray(S))for(let I=0,A=S.length;I<A;I++)u(S[I],b,I,T);else u(S,b,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,E,w,T){if(d(_,E,w,T)===!0){let b=_.__offset,y=_.value;if(Array.isArray(y)){let S=0;for(let I=0;I<y.length;I++){let A=y[I],N=x(A,!0);h(A,_.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function h(_,E,w){typeof _=="number"||typeof _=="boolean"?E[w]=_:_.isMatrix3?(E[w]=_.elements[0],E[w+1]=_.elements[1],E[w+2]=_.elements[2],E[w+3]=0,E[w+4]=_.elements[3],E[w+5]=_.elements[4],E[w+6]=_.elements[5],E[w+7]=0,E[w+8]=_.elements[6],E[w+9]=_.elements[7],E[w+10]=_.elements[8],E[w+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-w),w):_.toArray(E,w)}function d(_,E,w,T){let b=_.value,y=E+"_"+w;if(Array.isArray(b)){T[y]===void 0&&(T[y]=[]);let S=T[y],I=!1;for(let A=0;A<b.length;A++)f(b[A],S,A)===!0&&(I=!0);return I}return f(b,T,y)}function f(_,E,w){if(E[w]===void 0)return typeof _=="number"||typeof _=="boolean"?E[w]=_:ArrayBuffer.isView(_)?E[w]=_.slice():E[w]=_.clone(),!0;{let T=E[w];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return E[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function m(_){let E=_.uniforms,w=0,T=16;for(let y=0,S=E.length;y<S;y++){let I=Array.isArray(E[y])?E[y]:[E[y]];for(let A=0,N=I.length;A<N;A++){let G=I[A],U=Array.isArray(G.value)?G.value:[G.value],X=Array.isArray(E[y])||Array.isArray(G.value),Y=w;for(let Z=0,ae=U.length;Z<ae;Z++){let j=U[Z],B=x(j,X),P=w%T,$=P%B.boundary,ne=P+$;w+=$,ne!==0&&T-ne<B.storage&&(w+=T-ne),Z===0&&(Y=w),w+=B.storage}let ee=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new ee((w-Y)/Float32Array.BYTES_PER_ELEMENT),G.__offset=Y}}let b=w%T;return b>0&&(w+=T-b),_.__size=w,_.__cache={},this}function x(_,E){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=16,w.storage=48):_.isMatrix4?(w.boundary=16,w.storage=64):_.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(_){let E=_.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:c,dispose:p}}var tv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;function nv(){return oi===null&&(oi=new Vi(tv,16,16,$i,Rn),oi.name="DFG_LUT",oi.minFilter=$t,oi.magFilter=$t,oi.wrapS=Ln,oi.wrapT=Ln,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var Jl=class{constructor(e={}){let{canvas:t=mp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=vn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=f,g=new Set([pl,fl,dl]),p=new Set([vn,$n,wr,As,cl,ul]),_=new Uint32Array(4),E=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,b=null,y=[],S=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,G=null,U=null,X=null,Y=null;this._outputColorSpace=Ot;let ee=0,Z=0,ae=null,j=-1,B=null,P=new yt,$=new yt,ne=null,k=new Ye(0),he=0,O=t.width,Q=t.height,ce=1,Te=null,Oe=null,we=new yt(0,0,O,Q),je=new yt(0,0,O,Q),Be=!1,z=new Hi,de=new $o,be=!1,W=!1,V=new et,ye=new H,pe=new yt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},D=!1;function ie(){return ae===null?ce:1}let C=n;function Le(M,F){return t.getContext(M,F)}let Re,Ze,me,it,Ne,Ge,R,v,q,ge,ue,ve,Se,re,oe,Ee,ke,L,le,xe,Me,Pe,De;try{let M={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),C===null){let F="webgl2";if(C=Le(F,M),C===null)throw Le(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(M){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Je("WebGLRenderer: "+M.message),M}function tt(){Re=new f1(C),Re.init(),Me=new Z_(C,Re),Ze=new n1(C,Re,e,Me),me=new q_(C,Re),Ze.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),U=C.createFramebuffer(),X=C.createFramebuffer(),Y=C.createFramebuffer(),it=new g1(C),Ne=new N_,Ge=new Y_(C,Re,me,Ne,Ze,Me,it),R=new d1(A),v=new mg(C),Pe=new e1(C,v),q=new p1(C,v,it,Pe),ge=new x1(C,q,v,Pe,it),L=new y1(C,Ze,Ge),oe=new i1(Ne),ue=new L_(A,R,Re,Ze,Pe,oe),ve=new Q_(A,Ne),Se=new U_,re=new G_(Re),ke=new Qx(A,R,me,ge,m,o),Ee=new $_(A,ge,Ze),De=new ev(C,it,Ze,me),le=new t1(C,Re,it),xe=new m1(C,Re,it),it.programs=ue.programs,A.capabilities=Ze,A.extensions=Re,A.properties=Ne,A.renderLists=Se,A.shadowMap=Ee,A.state=me,A.info=it}x!==vn&&(I=new v1(x,t.width,t.height,c,s,r));let _e=new oh(A,C);this.xr=_e,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let M=Re.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Re.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(M){M===void 0||M===ce||(ce=M,this.setSize(O,Q,!1))},this.getSize=function(M){return M.set(O,Q)},this.setSize=function(M,F,te=!0){if(_e.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}O=M,Q=F,t.width=Math.floor(M*ce),t.height=Math.floor(F*ce),te===!0&&(t.style.width=M+"px",t.style.height=F+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(O*ce,Q*ce).floor()},this.setDrawingBufferSize=function(M,F,te){O=M,Q=F,ce=te,t.width=Math.floor(M*te),t.height=Math.floor(F*te),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,M,F)},this.setEffects=function(M){if(x===vn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let F=0;F<M.length;F++)if(M[F].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(P)},this.getViewport=function(M){return M.copy(we)},this.setViewport=function(M,F,te,K){M.isVector4?we.set(M.x,M.y,M.z,M.w):we.set(M,F,te,K),me.viewport(P.copy(we).multiplyScalar(ie()).round())},this.getScissor=function(M){return M.copy(je)},this.setScissor=function(M,F,te,K){M.isVector4?je.set(M.x,M.y,M.z,M.w):je.set(M,F,te,K),me.scissor($.copy(je).multiplyScalar(ie()).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(M){me.setScissorTest(Be=M)},this.setOpaqueSort=function(M){Te=M},this.setTransparentSort=function(M){Oe=M},this.getClearColor=function(M){return M.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,te=!0){let K=0;if(M){let J=!1;if(ae!==null){let Ce=ae.texture.format;J=g.has(Ce)}if(J){let Ce=ae.texture.type,Ve=p.has(Ce),Ie=ke.getClearColor(),Fe=ke.getClearAlpha(),Ke=Ie.r,nt=Ie.g,gt=Ie.b;Ve?(_[0]=Ke,_[1]=nt,_[2]=gt,_[3]=Fe,C.clearBufferuiv(C.COLOR,0,_)):(E[0]=Ke,E[1]=nt,E[2]=gt,E[3]=Fe,C.clearBufferiv(C.COLOR,0,E))}else K|=C.COLOR_BUFFER_BIT}F&&(K|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(K|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&C.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),G=M},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),I!==null&&I.dispose(),ke.dispose(),Se.dispose(),re.dispose(),Ge.dispose(),Ne.dispose(),R.dispose(),ge.dispose(),q.dispose(),Pe.dispose(),De.dispose(),ue.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Vh),_e.removeEventListener("sessionend",Hh),Zi.stop()};function ot(M){M.preventDefault(),Jr("WebGLRenderer: Context Lost."),N=!0}function $e(){Jr("WebGLRenderer: Context Restored."),N=!1;let M=it.autoReset,F=Ee.enabled,te=Ee.autoUpdate,K=Ee.needsUpdate,J=Ee.type;tt(),it.autoReset=M,Ee.enabled=F,Ee.autoUpdate=te,Ee.needsUpdate=K,Ee.type=J}function Ue(M){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function lt(M){let F=M.target;F.removeEventListener("dispose",lt),Ft(F)}function Ft(M){zn(M),Ne.remove(M)}function zn(M){let F=Ne.get(M).programs;F!==void 0&&(F.forEach(function(te){ue.releaseProgram(te)}),(M.isShaderMaterial||M.isNodeMaterial)&&ue.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,te,K,J,Ce){F===null&&(F=fe);let Ve=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ie=xm(M,F,te,K,J);me.setMaterial(K,Ve);let Fe=te.index,Ke=1;if(K.wireframe===!0){if(Fe=q.getWireframeAttribute(te),Fe===void 0)return;Ke=2}let nt=te.drawRange,gt=te.attributes.position,We=nt.start*Ke,ft=(nt.start+nt.count)*Ke;Ce!==null&&(We=Math.max(We,Ce.start*Ke),ft=Math.min(ft,(Ce.start+Ce.count)*Ke)),Fe!==null?(We=Math.max(We,0),ft=Math.min(ft,Fe.count)):gt!=null&&(We=Math.max(We,0),ft=Math.min(ft,gt.count));let Ut=ft-We;if(Ut<0||Ut===1/0)return;Pe.setup(J,K,Ie,te,Fe);let Et,wt=le;if(Fe!==null&&(Et=v.get(Fe),wt=xe,wt.setIndex(Et)),J.isMesh)K.wireframe===!0?(me.setLineWidth(K.wireframeLinewidth*ie()),wt.setMode(C.LINES)):wt.setMode(C.TRIANGLES);else if(J.isLine){let Qt=K.linewidth;Qt===void 0&&(Qt=1),me.setLineWidth(Qt*ie()),J.isLineSegments?wt.setMode(C.LINES):J.isLineLoop?wt.setMode(C.LINE_LOOP):wt.setMode(C.LINE_STRIP)}else J.isPoints?wt.setMode(C.POINTS):J.isSprite&&wt.setMode(C.TRIANGLES);if(J.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))wt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Qt=J._multiDrawStarts,He=J._multiDrawCounts,ln=J._multiDrawCount,_t=Fe?v.get(Fe).bytesPerElement:1,Ki=Ne.get(K).currentProgram.getUniforms();for(let en=0;en<ln;en++)Ki.setValue(C,"_gl_DrawID",en),wt.render(Qt[en]/_t,He[en])}else if(J.isInstancedMesh)wt.renderInstances(We,Ut,J.count);else if(te.isInstancedBufferGeometry){let Qt=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,He=Math.min(te.instanceCount,Qt);wt.renderInstances(We,Ut,He)}else wt.render(We,Ut)};function Gh(M,F,te,K){G!==null&&M.isNodeMaterial&&G.setObject(K,M),be===!0&&oe.setState(M,te,!1),M.transparent===!0&&M.side===an&&M.forceSinglePass===!1?(M.side=mn,M.needsUpdate=!0,Lr(M,F,K),M.side=En,M.needsUpdate=!0,Lr(M,F,K),M.side=an):Lr(M,F,K)}this.compile=function(M,F,te=null){te===null&&(te=M),G!==null&&G.renderStart(M,F,te),b=re.get(te),b.init(F),S.push(b),te.traverseVisible(function(J){J.isLight&&J.layers.test(F.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),M!==te&&M.traverseVisible(function(J){J.isLight&&J.layers.test(F.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),b.setupLights(),G!==null&&G.updateLights(b.state.lightsArray),W=this.localClippingEnabled,be=oe.init(this.clippingPlanes,W),be===!0&&oe.setGlobalState(this.clippingPlanes,F),G!==null&&Ee.render(b.state.shadowsArray,te,F);let K=new Set;return M.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ce=J.material;if(Ce)if(Array.isArray(Ce))for(let Ve=0;Ve<Ce.length;Ve++){let Ie=Ce[Ve];Gh(Ie,te,F,J),K.add(Ie)}else Gh(Ce,te,F,J),K.add(Ce)}),b=S.pop(),G!==null&&G.renderEnd(),K},this.compileAsync=function(M,F,te=null){let K=this.compile(M,F,te);return new Promise(J=>{function Ce(){if(K.forEach(function(Ve){let Fe=Ne.get(Ve).currentProgram;(Fe===void 0||Fe.isReady())&&K.delete(Ve)}),K.size===0){J(M);return}setTimeout(Ce,10)}Re.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let lc=null;function gm(M){lc&&lc(M)}function Vh(){Zi.stop()}function Hh(){Zi.start()}let Zi=new Wp;Zi.setAnimationLoop(gm),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(M){lc=M,_e.setAnimationLoop(M),M===null?Zi.stop():Zi.start()},_e.addEventListener("sessionstart",Vh),_e.addEventListener("sessionend",Hh),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;G!==null&&G.renderStart(M,F);let te=_e.enabled===!0&&_e.isPresenting===!0,K=I!==null&&(ae===null||te)&&I.begin(A,ae);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(F),F=_e.getCamera()),M.isScene===!0&&M.onBeforeRender(A,M,F,ae),b=re.get(M,S.length),b.init(F),b.state.textureUnits=Ge.getTextureUnits(),S.push(b),V.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?de.setFromArrayCamera(F):z.setFromProjectionMatrix(V,Nn,F.reversedDepth),W=this.localClippingEnabled,be=oe.init(this.clippingPlanes,W),T=Se.get(M,y.length),T.init(),y.push(T),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let Ve=A.xr.getDepthSensingMesh();Ve!==null&&cc(Ve,F,-1/0,A.sortObjects)}cc(M,F,0,A.sortObjects),T.finish(),G!==null&&G.updateLights(b.state.lightsArray),A.sortObjects===!0&&T.sort(Te,Oe),D=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,D&&ke.addToRenderList(T,M),this.info.autoReset===!0&&this.info.reset(),be===!0&&oe.beginShadows();let J=b.state.shadowsArray;if(Ee.render(J,M,F),be===!0&&oe.endShadows(),(K&&I.hasRenderPass())===!1){let Ve=T.opaque,Ie=T.transmissive;if(b.setupLights(),F.isArrayCamera){let Fe=F.cameras;if(Ie.length>0)for(let Ke=0,nt=Fe.length;Ke<nt;Ke++){let gt=Fe[Ke];Xh(Ve,Ie,M,gt)}D&&ke.render(M);for(let Ke=0,nt=Fe.length;Ke<nt;Ke++){let gt=Fe[Ke];Wh(T,M,gt,gt.viewport)}}else Ie.length>0&&Xh(Ve,Ie,M,F),D&&ke.render(M),Wh(T,M,F)}ae!==null&&Z===0&&(Ge.updateMultisampleRenderTarget(ae),Ge.updateRenderTargetMipmap(ae)),K&&I.end(A),M.isScene===!0&&M.onAfterRender(A,M,F),Pe.resetDefaultState(),j=-1,B=null,S.pop(),S.length>0?(b=S[S.length-1],Ge.setTextureUnits(b.state.textureUnits),be===!0&&oe.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,G!==null&&G.renderEnd()};function cc(M,F,te,K){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)te=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)b.pushLight(M),M.castShadow&&b.pushShadow(M);else if(M.isSprite){let Ve=F.isArrayCamera?de:z;if(!M.frustumCulled||M.intersectsFrustum(Ve)){K&&pe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(V);let Ie=ge.update(M),Fe=M.material;Fe.visible&&T.push(M,Ie,Fe,te,pe.z,null,F)}}else if(M.isMesh||M.isLine||M.isPoints){let Ve=F.isArrayCamera?de:z;if(!M.frustumCulled||M.intersectsFrustum(Ve)){let Ie=ge.update(M),Fe=M.material;if(K&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),pe.copy(M.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),pe.copy(Ie.boundingSphere.center)),pe.applyMatrix4(M.matrixWorld).applyMatrix4(V)),Array.isArray(Fe)){let Ke=Ie.groups;for(let nt=0,gt=Ke.length;nt<gt;nt++){let We=Ke[nt],ft=Fe[We.materialIndex];ft&&ft.visible&&T.push(M,Ie,ft,te,pe.z,We,F)}}else Fe.visible&&T.push(M,Ie,Fe,te,pe.z,null,F)}}}let Ce=M.children;for(let Ve=0,Ie=Ce.length;Ve<Ie;Ve++)cc(Ce[Ve],F,te,K)}function Wh(M,F,te,K){let{opaque:J,transmissive:Ce,transparent:Ve}=M;b.setupLightsView(te),be===!0&&oe.setGlobalState(A.clippingPlanes,te),K&&me.viewport(P.copy(K)),J.length>0&&Ua(J,F,te),Ce.length>0&&Ua(Ce,F,te),Ve.length>0&&Ua(Ve,F,te),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Xh(M,F,te,K){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[K.id]===void 0){let We=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[K.id]=new dn(1,1,{generateMipmaps:!0,type:We?Rn:vn,minFilter:si,samples:Math.max(4,Ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let Ce=b.state.transmissionRenderTarget[K.id],Ve=K.viewport||P;Ce.setSize(Ve.z*A.transmissionResolutionScale,Ve.w*A.transmissionResolutionScale);let Ie=A.getRenderTarget(),Fe=A.getActiveCubeFace(),Ke=A.getActiveMipmapLevel();A.setRenderTarget(Ce),A.getClearColor(k),he=A.getClearAlpha(),he<1&&A.setClearColor(16777215,.5),A.clear(),D&&ke.render(te);let nt=A.toneMapping;A.toneMapping=ii;let gt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),b.setupLightsView(K),be===!0&&oe.setGlobalState(A.clippingPlanes,K),Ua(M,te,K),Ge.updateMultisampleRenderTarget(Ce),Ge.updateRenderTargetMipmap(Ce),Re.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let ft=0,Ut=F.length;ft<Ut;ft++){let Et=F[ft],{object:wt,geometry:Qt,material:He,group:ln}=Et;if(He.side===an&&wt.layers.test(K.layers)){let _t=He.side;He.side=mn,He.needsUpdate=!0,$h(wt,te,K,Qt,He,ln),He.side=_t,He.needsUpdate=!0,We=!0}}We===!0&&(Ge.updateMultisampleRenderTarget(Ce),Ge.updateRenderTargetMipmap(Ce))}A.setRenderTarget(Ie,Fe,Ke),A.setClearColor(k,he),gt!==void 0&&(K.viewport=gt),A.toneMapping=nt}function Ua(M,F,te){let K=F.isScene===!0?F.overrideMaterial:null;for(let J=0,Ce=M.length;J<Ce;J++){let Ve=M[J],{object:Ie,geometry:Fe,group:Ke}=Ve,nt=Ve.material;nt.allowOverride===!0&&K!==null&&(nt=K),Ie.layers.test(te.layers)&&$h(Ie,F,te,Fe,nt,Ke)}}function $h(M,F,te,K,J,Ce){G!==null&&J.isNodeMaterial&&G.setObject(M,J),M.onBeforeRender(A,F,te,K,J,Ce),M.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),J.onBeforeRender(A,F,te,K,M,Ce),J.transparent===!0&&J.side===an&&J.forceSinglePass===!1?(J.side=mn,J.needsUpdate=!0,A.renderBufferDirect(te,F,K,J,M,Ce),J.side=En,J.needsUpdate=!0,A.renderBufferDirect(te,F,K,J,M,Ce),J.side=an):A.renderBufferDirect(te,F,K,J,M,Ce),M.onAfterRender(A,F,te,K,J,Ce)}function qh(M){let F=0;for(let te of M)te.texture!==null&&F++;return F}function Lr(M,F,te){F.isScene!==!0&&(F=fe);let K=Ne.get(M),J=b.state.lights,Ce=b.state.shadowsArray,Ve=J.state.version,Ie=ue.getParameters(M,J.state,Ce,F,te,b.state.lightProbeGridArray),Fe=ue.getProgramCacheKey(Ie),Ke=K.programs;K.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,K.fog=F.fog;let nt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;K.envMap=R.get(M.envMap||K.environment,nt),K.envMapRotation=K.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,Ke===void 0&&(M.addEventListener("dispose",lt),Ke=new Map,K.programs=Ke,K.programVariants=new Map);let gt=Ke.get(Fe);if(gt!==void 0){if(K.currentProgram===gt&&K.lightsStateVersion===Ve)return Zh(M,Ie),gt}else Ie.uniforms=ue.getUniforms(M),G!==null&&M.isNodeMaterial&&G.build(M,te,Ie),M.onBeforeCompile(Ie,A),gt=ue.acquireProgram(Ie,Fe),Ke.set(Fe,gt),K.uniforms=Ie.uniforms;let We=K.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(We.clippingPlanes=oe.uniform),Zh(M,Ie),K.needsLights=vm(M),K.lightsStateVersion=Ve,K.needsLights&&(We.ambientLightColor.value=J.state.ambient,We.sunLights.value=J.state.sun,We.sunLightShadows.value=J.state.sunShadow,We.directionalLights.value=J.state.directional,We.directionalLightShadows.value=J.state.directionalShadow,We.spotLights.value=J.state.spot,We.spotLightShadows.value=J.state.spotShadow,We.rectAreaLights.value=J.state.rectArea,We.ltc_1.value=J.state.rectAreaLTC1,We.ltc_2.value=J.state.rectAreaLTC2,We.pointLights.value=J.state.point,We.pointLightShadows.value=J.state.pointShadow,We.hemisphereLights.value=J.state.hemi,We.sunShadowMatrix.value=J.state.sunShadowMatrix,We.sunShadowCascade.value=J.state.sunShadowCascade,We.directionalShadowMatrix.value=J.state.directionalShadowMatrix,We.spotLightMatrix.value=J.state.spotLightMatrix,We.spotLightMap.value=J.state.spotLightMap,We.pointShadowMatrix.value=J.state.pointShadowMatrix),K.numLightProbeGrids=qh(b.state.lightProbeGridArray),K.currentProgram=gt,K.uniformsList=null,gt}function ym(M,F,te,K,J){let Ce=Ne.get(M),Ve=Ce.currentProgram.id+","+K+","+J,Ie=Ce.programVariants.get(Ve);return Ie===void 0?(Ie=Lr(M,F,te),Ce.programVariants.set(Ve,Ie)):(Ce.currentProgram=Ie,Ce.uniformsList=null,Ce.outputColorSpace=K,Ce.toneMapping=J),Ie}function Yh(M){if(M.uniformsList===null){let F=M.currentProgram.getUniforms();M.uniformsList=Ar.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function Zh(M,F){let te=Ne.get(M);te.outputColorSpace=F.outputColorSpace,te.batching=F.batching,te.batchingColor=F.batchingColor,te.instancing=F.instancing,te.instancingColor=F.instancingColor,te.instancingMorph=F.instancingMorph,te.skinning=F.skinning,te.morphTargets=F.morphTargets,te.morphNormals=F.morphNormals,te.morphColors=F.morphColors,te.morphTargetsCount=F.morphTargetsCount,te.numClippingPlanes=F.numClippingPlanes,te.numIntersection=F.numClipIntersection,te.vertexAlphas=F.vertexAlphas,te.vertexTangents=F.vertexTangents,te.toneMapping=F.toneMapping}function xm(M,F,te,K,J){F.isScene!==!0&&(F=fe),Ge.resetTextureUnits();let Ce=F.fog,Ve=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?F.environment:null,Ie=ae===null?A.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:ht.workingColorSpace,Fe=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Ke=R.get(K.envMap||Ve,Fe),nt=K.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,gt=!!te.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),We=!!te.morphAttributes.position,ft=!!te.morphAttributes.normal,Ut=!!te.morphAttributes.color,Et=ii;K.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Et=A.toneMapping);let wt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Qt=wt!==void 0?wt.length:0,He=Ne.get(K),ln=b.state.lights;if(be===!0&&(W===!0||M!==B)){let It=M===B&&K.id===j;oe.setState(K,M,It)}let _t=!1,Ki=!1;K.version===He.__version?He.needsLights&&He.lightsStateVersion!==ln.state.version||J.isBatchedMesh&&He.batching===!1||!J.isBatchedMesh&&He.batching===!0||J.isBatchedMesh&&He.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&He.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&He.instancing===!1||!J.isInstancedMesh&&He.instancing===!0||J.isSkinnedMesh&&He.skinning===!1||!J.isSkinnedMesh&&He.skinning===!0||J.isInstancedMesh&&He.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&He.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&He.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&He.instancingMorph===!1&&J.morphTexture!==null||He.envMap!==Ke||K.fog===!0&&He.fog!==Ce||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==oe.numPlanes||He.numIntersection!==oe.numIntersection)||He.vertexAlphas!==nt||He.vertexTangents!==gt||He.morphTargets!==We||He.morphNormals!==ft||He.morphColors!==Ut||He.morphTargetsCount!==Qt||He.numLightProbeGrids!==qh(b.state.lightProbeGridArray)?_t=!0:(He.outputColorSpace!==Ie||He.toneMapping!==Et)&&(Ki=!0):(_t=!0,He.__version=K.version);let en=He.currentProgram;(_t===!0||Ki===!0)&&(en=Ki===!0?ym(K,F,J,Ie,Et):Lr(K,F,J),G&&K.isNodeMaterial&&G.onUpdateProgram(K,en,He));let Oa=!1,Pi=!1,ji=!1,xt=en.getUniforms(),Zt=He.uniforms;if(me.useProgram(en.program)&&(Oa=!0,Pi=!0,ji=!0),K.id!==j&&(j=K.id,Pi=!0),Oa||B!==M){me.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),xt.setValue(C,"projectionMatrix",M.projectionMatrix),xt.setValue(C,"viewMatrix",M.matrixWorldInverse);let Gt=xt.map.cameraPosition;Gt!==void 0&&Gt.setValue(C,ye.setFromMatrixPosition(M.matrixWorld)),Ze.logarithmicDepthBuffer&&xt.setValue(C,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&xt.setValue(C,"isOrthographic",M.isOrthographicCamera===!0),B!==M&&(B=M,Pi=!0,ji=!0)}if(He.needsLights&&(ln.state.sunShadowMap.length>0&&xt.setValue(C,"sunShadowMap",ln.state.sunShadowMap,Ge),ln.state.directionalShadowMap.length>0&&xt.setValue(C,"directionalShadowMap",ln.state.directionalShadowMap,Ge),ln.state.spotShadowMap.length>0&&xt.setValue(C,"spotShadowMap",ln.state.spotShadowMap,Ge),ln.state.pointShadowMap.length>0&&xt.setValue(C,"pointShadowMap",ln.state.pointShadowMap,Ge)),J.isSkinnedMesh){xt.setOptional(C,J,"bindMatrix"),xt.setOptional(C,J,"bindMatrixInverse");let It=J.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),xt.setValue(C,"boneTexture",It.boneTexture,Ge))}J.isBatchedMesh&&(xt.setOptional(C,J,"batchingTexture"),xt.setValue(C,"batchingTexture",J._matricesTexture,Ge),xt.setOptional(C,J,"batchingIdTexture"),xt.setValue(C,"batchingIdTexture",J._indirectTexture,Ge),xt.setOptional(C,J,"batchingColorTexture"),J._colorsTexture!==null&&xt.setValue(C,"batchingColorTexture",J._colorsTexture,Ge));let Fn=te.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&L.update(J,te,en),(Pi||He.receiveShadow!==J.receiveShadow)&&(He.receiveShadow=J.receiveShadow,xt.setValue(C,"receiveShadow",J.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&F.environment!==null&&(Zt.envMapIntensity.value=F.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=nv()),Pi){if(xt.setValue(C,"toneMappingExposure",A.toneMappingExposure),He.needsLights&&_m(Zt,ji),Ce&&K.fog===!0&&ve.refreshFogUniforms(Zt,Ce),ve.refreshMaterialUniforms(Zt,K,ce,Q,b.state.transmissionRenderTarget[M.id]),He.needsLights&&He.numLightProbeGrids>0){let It=w,Gt=0;for(let qn of b.state.lightProbeGridArray)qn.texture!==null&&(It.textures[Gt]=qn.texture,It.min[Gt]=qn.boundingBox.min,It.max[Gt]=qn.boundingBox.max,It.resolution[Gt]=qn.resolution,It.intensity[Gt]=qn.intensity,Gt++);for(let qn in It)It[qn].length=Gt;Zt.probesSH.value=It.textures,Zt.probesMin.value=It.min,Zt.probesMax.value=It.max,Zt.probesResolution.value=It.resolution,Zt.probesIntensity.value=It.intensity}Ar.upload(C,Yh(He),Zt,Ge)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Ar.upload(C,Yh(He),Zt,Ge),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&xt.setValue(C,"center",J.center),xt.setValue(C,"modelViewMatrix",J.modelViewMatrix),xt.setValue(C,"normalMatrix",J.normalMatrix),xt.setValue(C,"modelMatrix",J.matrixWorld),K.uniformsGroups!==void 0){let It=K.uniformsGroups;for(let Gt=0,qn=It.length;Gt<qn;Gt++){let jh=It[Gt];De.update(jh,en),De.bind(jh,en)}}return en}function _m(M,F){M.ambientLightColor.needsUpdate=F,M.sunLights.needsUpdate=F,M.sunLightShadows.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function vm(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(M,F,te){let K=Ne.get(M);K.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ne.get(M.texture).__webglTexture=F,Ne.get(M.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:te,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){let te=Ne.get(M);te.__webglFramebuffer=F,te.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(M,F=0,te=0){ae=M,ee=F,Z=te;let K=null,J=!1,Ce=!1;if(M){let Ie=Ne.get(M);if(Ie.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(C.FRAMEBUFFER,Ie.__webglFramebuffer),P.copy(M.viewport),$.copy(M.scissor),ne=M.scissorTest,me.viewport(P),me.scissor($),me.setScissorTest(ne),j=-1;return}else if(Ie.__webglFramebuffer===void 0)Ge.setupRenderTarget(M);else if(Ie.__hasExternalTextures)Ge.rebindTextures(M,Ne.get(M.texture).__webglTexture,Ne.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let nt=M.depthTexture;if(Ie.__boundDepthTexture!==nt){if(nt!==null&&Ne.has(nt)&&(M.width!==nt.image.width||M.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(M)}}let Fe=M.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ce=!0);let Ke=Ne.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ke[F])?K=Ke[F][te]:K=Ke[F],J=!0):M.samples>0&&Ge.useMultisampledRTT(M)===!1?K=Ne.get(M).__webglMultisampledFramebuffer:Array.isArray(Ke)?K=Ke[te]:K=Ke,P.copy(M.viewport),$.copy(M.scissor),ne=M.scissorTest}else P.copy(we).multiplyScalar(ce).round(),$.copy(je).multiplyScalar(ce).round(),ne=Be;if(te!==0&&(K=U),me.bindFramebuffer(C.FRAMEBUFFER,K)&&me.drawBuffers(M,K),me.viewport(P),me.scissor($),me.setScissorTest(ne),J){let Ie=Ne.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ie.__webglTexture,te)}else if(Ce){let Ie=F;for(let Fe=0;Fe<M.textures.length;Fe++){let Ke=Ne.get(M.textures[Fe]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Fe,Ke.__webglTexture,te,Ie)}}else if(M!==null&&te!==0){let Ie=Ne.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ie.__webglTexture,te)}j=-1};function Kh(M){let F=Ne.get(M);return(F.__readFormat!==M.format||F.__readType!==M.type)&&(F.__readFormat=M.format,F.__readType=M.type,F.__formatReadable=Ze.textureFormatReadable(M.format),F.__typeReadable=Ze.textureTypeReadable(M.type)),F}this.readRenderTargetPixels=function(M,F,te,K,J,Ce,Ve,Ie=0){if(!(M&&M.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Ne.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ve!==void 0&&(Fe=Fe[Ve]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe){let Ke=me.getBoundFramebuffer(C.READ_FRAMEBUFFER);me.bindFramebuffer(C.READ_FRAMEBUFFER,Fe);try{let nt=M.textures[Ie],gt=nt.format,We=nt.type;M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ie);let ft=Kh(nt);if(ft.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-K&&te>=0&&te<=M.height-J&&C.readPixels(F,te,K,J,Me.convert(gt),Me.convert(We),Ce)}finally{me.bindFramebuffer(C.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(M,F,te,K,J,Ce,Ve,Ie=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Ne.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ve!==void 0&&(Fe=Fe[Ve]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe)if(F>=0&&F<=M.width-K&&te>=0&&te<=M.height-J){let Ke=me.getBoundFramebuffer(C.READ_FRAMEBUFFER);me.bindFramebuffer(C.READ_FRAMEBUFFER,Fe);let nt=M.textures[Ie],gt=nt.format,We=nt.type;M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ie);let ft=Kh(nt);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ut),C.bufferData(C.PIXEL_PACK_BUFFER,Ce.byteLength,C.STREAM_READ),C.readPixels(F,te,K,J,Me.convert(gt),Me.convert(We),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(C.READ_FRAMEBUFFER,Ke);let Et=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await yp(C,Et,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ut),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Ce),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(Ut),C.deleteSync(Et),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,F=null,te=0){let K=Math.pow(2,-te),J=Math.floor(M.image.width*K),Ce=Math.floor(M.image.height*K),Ve=F!==null?F.x:0,Ie=F!==null?F.y:0;Ge.setTexture2D(M,0),me.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,te,0,0,Ve,Ie,J,Ce),me.unbindTexture()},this.copyTextureToTexture=function(M,F,te=null,K=null,J=0,Ce=0){let Ve,Ie,Fe,Ke,nt,gt,We,ft,Ut,Et=M.isCompressedTexture?M.mipmaps[Ce]:M.image;if(te!==null)Ve=te.max.x-te.min.x,Ie=te.max.y-te.min.y,Fe=te.isBox3?te.max.z-te.min.z:1,Ke=te.min.x,nt=te.min.y,gt=te.isBox3?te.min.z:0;else{let xt=Math.pow(2,-J);Ve=Math.floor(M.width*xt),Ie=Math.floor(M.height*xt),M.isDataArrayTexture?Fe=Et.depth:M.isData3DTexture?Fe=Math.floor(Et.depth*xt):Fe=1,Ke=0,nt=0,gt=0}K!==null?(We=K.x,ft=K.y,Ut=K.z):(We=0,ft=0,Ut=0);let wt=Me.convert(F.format),Qt=Me.convert(F.type),He;F.isData3DTexture?(Ge.setTexture3D(F,0),He=C.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ge.setTexture2DArray(F,0),He=C.TEXTURE_2D_ARRAY):(Ge.setTexture2D(F,0),He=C.TEXTURE_2D),me.activeTexture(C.TEXTURE0),me.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,F.flipY),me.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),me.pixelStorei(C.UNPACK_ALIGNMENT,F.unpackAlignment);let ln=me.getParameter(C.UNPACK_ROW_LENGTH),_t=me.getParameter(C.UNPACK_IMAGE_HEIGHT),Ki=me.getParameter(C.UNPACK_SKIP_PIXELS),en=me.getParameter(C.UNPACK_SKIP_ROWS),Oa=me.getParameter(C.UNPACK_SKIP_IMAGES);me.pixelStorei(C.UNPACK_ROW_LENGTH,Et.width),me.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Et.height),me.pixelStorei(C.UNPACK_SKIP_PIXELS,Ke),me.pixelStorei(C.UNPACK_SKIP_ROWS,nt),me.pixelStorei(C.UNPACK_SKIP_IMAGES,gt);let Pi=M.isDataArrayTexture||M.isData3DTexture,ji=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){let xt=Ne.get(M),Zt=Ne.get(F),Fn=Ne.get(xt.__renderTarget),It=Ne.get(Zt.__renderTarget);me.bindFramebuffer(C.READ_FRAMEBUFFER,Fn.__webglFramebuffer),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Gt=0;Gt<Fe;Gt++)Pi&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ne.get(M).__webglTexture,J,gt+Gt),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ne.get(F).__webglTexture,Ce,Ut+Gt)),C.blitFramebuffer(Ke,nt,Ke+Ve,nt+Ie,We,ft,We+Ve,ft+Ie,C.DEPTH_BUFFER_BIT,C.NEAREST);me.bindFramebuffer(C.READ_FRAMEBUFFER,null),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(J!==0||M.isRenderTargetTexture||Ne.has(M)){let xt=Ne.get(M),Zt=Ne.get(F);me.bindFramebuffer(C.READ_FRAMEBUFFER,X),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,Y);for(let Fn=0;Fn<Fe;Fn++)Pi?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xt.__webglTexture,J,gt+Fn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,xt.__webglTexture,J),ji?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Zt.__webglTexture,Ce,Ut+Fn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Zt.__webglTexture,Ce),J!==0?C.blitFramebuffer(Ke,nt,Ke+Ve,nt+Ie,We,ft,We+Ve,ft+Ie,C.COLOR_BUFFER_BIT,C.NEAREST):ji?C.copyTexSubImage3D(He,Ce,We,ft,Ut+Fn,Ke,nt,Ve,Ie):C.copyTexSubImage2D(He,Ce,We,ft,Ke,nt,Ve,Ie);me.bindFramebuffer(C.READ_FRAMEBUFFER,null),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else ji?M.isDataTexture||M.isData3DTexture?C.texSubImage3D(He,Ce,We,ft,Ut,Ve,Ie,Fe,wt,Qt,Et.data):F.isCompressedArrayTexture?C.compressedTexSubImage3D(He,Ce,We,ft,Ut,Et.width,Et.height,Fe,wt,Et.data):C.texSubImage3D(He,Ce,We,ft,Ut,Ve,Ie,Fe,wt,Qt,Et):M.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Ce,We,ft,Ve,Ie,wt,Qt,Et.data):M.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Ce,We,ft,Et.width,Et.height,wt,Et.data):C.texSubImage2D(C.TEXTURE_2D,Ce,We,ft,Ve,Ie,wt,Qt,Et);me.pixelStorei(C.UNPACK_ROW_LENGTH,ln),me.pixelStorei(C.UNPACK_IMAGE_HEIGHT,_t),me.pixelStorei(C.UNPACK_SKIP_PIXELS,Ki),me.pixelStorei(C.UNPACK_SKIP_ROWS,en),me.pixelStorei(C.UNPACK_SKIP_IMAGES,Oa),Ce===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&C.generateMipmap(He),me.unbindTexture()},this.initRenderTarget=function(M){Ne.get(M).__webglFramebuffer===void 0&&Ge.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ge.setTextureCube(M,0):M.isData3DTexture?Ge.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ge.setTexture2DArray(M,0):Ge.setTexture2D(M,0),me.unbindTexture()},this.resetState=function(){ee=0,Z=0,ae=null,me.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};function nm(){let i=document.querySelector("#nearby"),e=-1;return t=>{e!==t&&(e=t,i.innerHTML=t<0?"":se("open:"+Pt[t],Ae(Ga[t],40)+"\u901B\u901B \xB7 "+gn[t],"nearAction"))}}var nc={x:4.98,y:0,z:-5.58,yaw:-17,scale:.89},tc={maxAbsX:12.89,minZ:-19.75,maxZ:8.38,vip:{gateZ:-7.95,gateHalfWidth:3.03,innerZ:-8.64,innerHalfWidth:2.98,flareZ:-9.7,slope:.34}},iv=.39;function sv(i){let e=(t,{x:n,z:s,yaw:r=0},a,c)=>({id:t,type:"rectXZ",x:n,z:s,yaw:r,width:a,depth:c});return[...i.racks.map(t=>e("island"+t.id,t,5,1.6)),e("exclusive",i.exclusive,6.64,2.51),e("champion_frame",nc,2.94,1.07),e("westPodium",{x:-5.7,z:-5.85},2.6,1.9),e("westSeat",{x:-6.6,z:-4.95},1.1,1.2),e("eastPodium",{x:11.4,z:.25},2.7,2.8),e("cashier",{x:7.7,z:-7.72},4.4,1.25),e("suite",{x:0,z:-18},5.7,2.55),e("vipBack",{x:0,z:-20.1},15,2),e("vip3",{x:-4.46,z:-15.19,yaw:69},4.5,1.23),e("vip4",{x:4.46,z:-15.19,yaw:-69},4.5,1.23),e("pass",{x:2.95,z:-7.8},.94,.35)]}function im(i){let e=sv(i).map(({x:o,z:l,yaw:u,width:h,depth:d})=>{let f=u*Math.PI/180,m=Math.cos(f),x=Math.sin(f);return(g,p)=>Math.hypot(Math.max(0,Math.abs((g-o)*m-(p-l)*x)-h/2),Math.max(0,Math.abs((g-o)*x+(p-l)*m)-d/2))}),t=e.slice(0,i.racks.length),n=e[i.racks.length];function s(o,l,u){let h=tc.vip;return l>tc.maxZ||l<tc.minZ||Math.abs(o)>tc.maxAbsX||l<h.innerZ&&(!u||Math.abs(o)>h.innerHalfWidth+Math.max(0,h.flareZ-l)*h.slope)||l<h.gateZ&&(!u||Math.abs(o)>h.gateHalfWidth)?!1:!e.some(d=>d(o,l)<iv)}function r(o,l){let u=t.map(d=>d(o,l));u.push(l<-9?0:Math.hypot(Math.max(0,Math.abs(o)-3.4),l+8.35),n(o,l));let h=Math.min(...u);return h<2.4?u.indexOf(h):-1}function a(o,l,u){let h=Math.ceil(Math.hypot(o.x-l.x,o.z-l.z)*9);for(let d=1;d<=h;d++)if(!s(o.x+(l.x-o.x)*d/h,o.z+(l.z-o.z)*d/h,u))return!1;return!0}function c(o,l,u=!1){if(a(o,l,u))return[l];if(!s(l.x,l.z,u))return[];let h=[{x:o.x,z:o.z,g:0,f:0}],d=new Map;for(;h.length;){let f=0;for(let x=1;x<h.length;x++)h[x].f<h[f].f&&(f=x);let m=h.splice(f,1)[0];if(Math.hypot(m.x-l.x,m.z-l.z)<.8&&a(m,l,u)){let x=[l];for(let g=m;g.from;g=g.from)a(g.from,x[0],u)||x.unshift(g);return x}for(let x=-.5;x<=.5;x+=.5)for(let g=-.5;g<=.5;g+=.5){let p=m.x+x,_=m.z+g,E=m.g+Math.hypot(x,g),w=Math.round(p*2)*200+Math.round(_*2);(d.get(w)??1/0)<=E||!a(m,{x:p,z:_},u)||(d.set(w,E),h.push({x:p,z:_,g:E,f:E+Math.hypot(p-l.x,_-l.z),from:m}))}}return[]}return{clear:s,route:c,nearby:r,line:a}}function sm(i,e,t){return i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t}function rm({avatar:i,scene:e,shadow:t,floorHeight:n}){i.name="official_avatar_pink",i.traverse(c=>{c.isMesh&&(c.material.envMap=e.environment,c.material.envMapIntensity=c.material.name==="dz_socks"?.24:.34)}),e.add(i);let s=["L","R"].map((c,o)=>({sign:o?-1:1,hand:i.getObjectByName("hand_"+c),leg:i.getObjectByName("leg_"+c),sock:i.getObjectByName("socks_"+c)})),r=i.children.filter(c=>!/^(socks|leg|hand)_/.test(c.name));t(i,0,0,0,1.28,.94,.46);for(let c of s)c.contact=t(i,c.sign*.14,.002,0,.52,.61,1);let a=0;return(c,o,l,u)=>{if(i.visible=!u,(i.position.x!==c.x||i.position.z!==c.z)&&i.position.set(c.x,n(c.x,c.z),c.z),i.rotation.y=c.angle,u)return;a+=o*c.walk*4.5;let h=Math.min(1,c.walk/2.8),d=.024*h*Math.cos(a)**2;for(let f of r)f.position.y=d;for(let{sign:f,hand:m,leg:x,sock:g,contact:p}of s){let _=f*h*Math.sin(a),E=.075*h*Math.max(0,f*Math.cos(a));g.position.y=x.position.y=E,g.position.z=x.position.z=.104*_,p.position.z=g.position.z,p.material.opacity=1-E*7,m.position.y=.64+d,m.rotation.z=-f*(.32+.028*Math.sin(l*2.5)),m.rotation.x=.47*_}}}var rv=new Float64Array(1),kw=new Int32Array(rv.buffer);function lh(i,e){if(e===Nu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Tr||e===Aa){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)r.push(c);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Tr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function am(i){let e=new Map,t=new Map,n=i.clone();return om(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),c=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=c.map(function(o){return t.get(o)}),r.bind(r.skeleton,r.bindMatrix)}),n}function om(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)om(i.children[n],e.children[n],t)}var ic=class extends ni{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new mh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new sc(t,dt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new sc(t,dt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ch(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ri.extractUrlBase(e);a=Ri.resolveURL(l,this.path)}else a=Ri.extractUrlBase(e);this.manager.itemStart(e);let c=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},o=new xr(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},c)}catch(u){c(u)}},n,c)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},c={},o=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===dm){try{a[dt.KHR_BINARY_GLTF]=new Ih(e)}catch(h){s&&s(h);return}r=JSON.parse(a[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(o.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new zh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case dt.KHR_MATERIALS_UNLIT:a[h]=new fh;break;case dt.KHR_DRACO_MESH_COMPRESSION:a[h]=new Ph(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:a[h]=new Lh;break;case dt.KHR_MESH_QUANTIZATION:a[h]=new Nh;break;default:d.indexOf(h)>=0&&c[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(c),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function av(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Dt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},dh=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,o=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ye(16777215);o.color!==void 0&&u.setRGB(o.color[0],o.color[1],o.color[2],hn);let h=o.range!==void 0?o.range:0;switch(o.type){case"directional":l=new vs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new xs(u),l.distance=h;break;case"spot":l=new ma(u),l.distance=h,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,l.angle=o.spot.outerConeAngle,l.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return l.position.set(0,0,0),ci(l,o),o.intensity!==void 0&&(l.intensity=o.intensity),l.name=t.createUniqueName(o.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],c=(r.extensions&&r.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(o){return n._getNodeRef(t.cache,c,o)})}},fh=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return rn}extendParams(e,t,n){let s=[];e.color=new Ye(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],hn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ot))}return Promise.all(s)}},ph=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},mh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Qe(r,r)}return Promise.all(s)}},gh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},yh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},xh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},_h=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ye(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],hn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ot)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},vh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},bh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ye().setRGB(r[0],r[1],r[2],hn),Promise.all(s)}},Mh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Sh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ye().setRGB(r[0],r[1],r[2],hn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ot)),Promise.all(s)}},wh=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Th=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Ah=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Eh=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],c=s.images[a.source],o=n.textureLoader;if(c.uri){let l=n.options.manager.getHandler(c.uri);l!==null&&(o=l)}return n.loadTextureImage(e,a.source,o)}},Rh=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],c=s.images[a.source],o=n.textureLoader;if(c.uri){let l=n.options.manager.getHandler(c.uri);l!==null&&(o=l)}return n.loadTextureImage(e,a.source,o)}},sc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(c){let o=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(c,o,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Ch=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==On.TRIANGLES&&l.mode!==On.TRIANGLE_STRIP&&l.mode!==On.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,c=[],o={};for(let l in a)c.push(this.parser.getDependency("accessor",a[l]).then(u=>(o[l]=u,o[l])));return c.length<1?null:(c.push(this.parser.createNodeMesh(e)),Promise.all(c).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let m of h){let x=new et,g=new H,p=new yn,_=new H(1,1,1),E=new ps(m.geometry,m.material,d);for(let T=0;T<d;T++)o.TRANSLATION&&g.fromBufferAttribute(o.TRANSLATION,T),o.ROTATION&&p.fromBufferAttribute(o.ROTATION,T),o.SCALE&&_.fromBufferAttribute(o.SCALE,T),E.setMatrixAt(T,x.compose(g,p,_));let w=null;for(let T in o)if(T==="_COLOR_0"){let b=o[T];E.instanceColor=new bi(b.array,b.itemSize,b.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(w===null){let y=E.geometry;w=new sn,w.name=y.name;for(let S in y.attributes)w.setAttribute(S,y.attributes[S]);for(let S in y.morphAttributes)w.morphAttributes[S]=y.morphAttributes[S];y.index!==null&&w.setIndex(y.index),w.morphTargetsRelative=y.morphTargetsRelative;for(let S of y.groups)w.addGroup(S.start,S.count,S.materialIndex);y.boundingBox!==null&&(w.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(w.boundingSphere=y.boundingSphere.clone()),w.drawRange.start=y.drawRange.start,w.drawRange.count=y.drawRange.count,w.userData=Object.assign({},y.userData),E.geometry=w}let b=o[T];w.setAttribute(T,new bi(b.array,b.itemSize,b.normalized))}Lt.prototype.copy.call(E,m),this.parser.assignFinalMaterial(E),f.push(E)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},dm="glTF",Pa=12,lm={JSON:1313821514,BIN:5130562},Ih=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Pa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==dm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Pa,r=new DataView(e,Pa),a=0;for(;a<s;){let c=r.getUint32(a,!0);a+=4;let o=r.getUint32(a,!0);if(a+=4,o===lm.JSON){let l=new Uint8Array(e,Pa+a,c);this.content=n.decode(l)}else if(o===lm.BIN){let l=Pa+a;this.body=e.slice(l,l+c)}a+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ph=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,c={},o={},l={};for(let u in a){let h=Uh[u]||u.toLowerCase();c[h]=a[u]}for(let u in e.attributes){let h=Uh[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Ir[d.componentType];l[h]=f.name,o[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let m in f.attributes){let x=f.attributes[m],g=o[m];g!==void 0&&(x.normalized=g)}h(f)},c,l,hn,d)})})}},Lh=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Nh=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},rc=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=c*2,l=c*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,m=e*l,x=m-l,g=-2*f+3*d,p=f-d,_=1-g,E=p-d+h;for(let w=0;w!==c;w++){let T=a[x+w+c],b=a[x+w+o]*u,y=a[m+w+c],S=a[m+w]*u;r[w]=_*T+E*b+g*y+p*S}return r}},ov=new yn,Dh=class extends rc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return ov.fromArray(r).normalize().toArray(r),r}},On={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ir={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},cm={9728:Ct,9729:$t,9984:Sr,9985:ol,9986:_a,9987:si},um={33071:Ln,33648:ir,10497:Bi},ch={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Uh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},qi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},lv={CUBICSPLINE:void 0,LINEAR:us,STEP:cs},uh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function cv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new gs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:En})),i.DefaultMaterial}function Cs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ci(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function uv(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],c=[],o=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;c.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;o.push(d)}}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(o)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function hv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function dv(i){let e,t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+hh(t.attributes):e=i.indices+":"+hh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+hh(i.targets[n]);return e}function hh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Oh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function fv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var pv=new et,zh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new av,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let c=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(c)===!0;let o=c.match(/Version\/(\d+)/);s=n&&o?parseInt(o[1],10):-1,r=c.indexOf("Firefox")>-1,a=r?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new da(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ga(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let c={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Cs(r,c,s),ci(c,s),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(c)})).then(function(){for(let o of c.scenes)o.updateMatrixWorld();e(c)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let c=0,o=a.length;c<o;c++)e[a[c]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,c)=>{let o=this.associations.get(a);o!=null&&this.associations.set(c,o);for(let[l,u]of a.children.entries())r(u,c.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ri.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=ch[s.type],c=Ir[s.componentType],o=s.normalized===!0,l=new c(s.count*a);return Promise.resolve(new jt(l,a,o))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let c=a[0],o=ch[s.type],l=Ir[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*o,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,g;if(f&&f!==h){let p=Math.floor(d/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,E=t.cache.get(_);E||(x=new l(c,p*f,s.count*f/u),E=new ds(x,f/u),t.cache.add(_,E)),g=new ki(E,o,d%f/u,m)}else c===null?x=new l(s.count*o):x=new l(c,d,s.count*o),g=new jt(x,o,m);if(s.sparse!==void 0){let p=ch.SCALAR,_=Ir[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,w=s.sparse.values.byteOffset||0,T=new _(a[1],E,s.sparse.count*p),b=new l(a[2],w,s.sparse.count*o);c!==null&&(g=new jt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let y=0,S=T.length;y<S;y++){let I=T[y];if(g.setX(I,b[y*o]),o>=2&&g.setY(I,b[y*o+1]),o>=3&&g.setZ(I,b[y*o+2]),o>=4&&g.setW(I,b[y*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],c=this.textureLoader;if(a.uri){let o=n.manager.getHandler(a.uri);o!==null&&(c=o)}return this.loadTextureImage(e,r,c)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],c=r.images[t],o=(c.uri||c.bufferView)+":"+a.sampler;if(this.textureCache[o])return this.textureCache[o];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||c.name||"",u.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(u.name=c.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=cm[d.magFilter]||$t,u.minFilter=cm[d.minFilter]||si,u.wrapS=um[d.wrapS]||Bi,u.wrapT=um[d.wrapT]||Bi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ct&&u.minFilter!==$t,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[o]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],c=self.URL||self.webkitURL,o=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,m){t.parse(d,f,m)})});else{if(a.bufferView!==void 0)o=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:a.mimeType});return o=c.createObjectURL(f),o});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(o).then(function(d){return new Promise(function(f,m){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){let p=new zt(g);p.needsUpdate=!0,f(p)}),t.load(Ri.resolveURL(d,r.path),x,void 0,m)})})}let h=u.then(function(d){return l===!0&&c.revokeObjectURL(o),ci(d,a),d.userData.mimeType=a.mimeType||fv(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let c=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let o=r.associations.get(a);a=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(a,c),r.associations.set(a,o)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let c="PointsMaterial:"+n.uuid,o=this.cache.get(c);o||(o=new gr,fn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(c,o)),n=o}else if(e.isLine){let c="LineBasicMaterial:"+n.uuid,o=this.cache.get(c);o||(o=new mr,fn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(c,o)),n=o}if(s||r||a){let c="ClonedMaterial:"+n.uuid+":";s&&(c+="derivative-tangents:"),r&&(c+="vertex-colors:"),a&&(c+="flat-shading:");let o=this.cache.get(c);o||(o=n.clone(),r&&(o.vertexColors=!0),a&&(o.flatShading=!0),s&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(c,o),this.associations.set(o,this.associations.get(n))),n=o}e.material=n}getMaterialType(){return gs}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,c={},o=r.extensions||{},l=[];if(o[dt.KHR_MATERIALS_UNLIT]){let h=s[dt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(c,r,t))}else{let h=r.pbrMetallicRoughness||{};if(c.color=new Ye(1,1,1),c.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;c.color.setRGB(d[0],d[1],d[2],hn),c.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(c,"map",h.baseColorTexture,Ot)),c.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,c.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(c,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(c,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,c)})))}r.doubleSided===!0&&(c.side=an);let u=r.alphaMode||uh.OPAQUE;if(u===uh.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,u===uh.MASK&&(c.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==rn&&(l.push(t.assignTexture(c,"normalMap",r.normalTexture)),c.normalScale=new Qe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;c.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==rn&&(l.push(t.assignTexture(c,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==rn){let h=r.emissiveFactor;c.emissive=new Ye().setRGB(h[0],h[1],h[2],hn)}return r.emissiveTexture!==void 0&&a!==rn&&l.push(t.assignTexture(c,"emissiveMap",r.emissiveTexture,Ot)),Promise.all(l).then(function(){let h=new a(c);return r.name&&(h.name=r.name),ci(h,r),t.associations.set(h,{materials:e}),r.extensions&&Cs(s,h,r),h})}createUniqueName(e){let t=At.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(c){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(o){return hm(o,c,t)})}let a=[];for(let c=0,o=e.length;c<o;c++){let l=e[c],u=dv(l),h=s[u];if(h)a.push(h.promise);else{let d;l.extensions&&l.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=hm(new sn,l,t),l.mode===On.TRIANGLE_STRIP?d=d.then(f=>lh(f,Aa)):l.mode===On.TRIANGLE_FAN&&(d=d.then(f=>lh(f,Tr))),s[u]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,c=[];for(let o=0,l=a.length;o<l;o++){let u=a[o].material===void 0?cv(this.cache):this.getDependency("material",a[o].material);c.push(u)}return c.push(t.loadGeometries(a)),Promise.all(c).then(async function(o){let l=o.slice(0,o.length-1),u=o[o.length-1],h=[];for(let f=0,m=u.length;f<m;f++){let x=u[f],g=a[f],p,_=l[f];if(g.mode===On.TRIANGLES||g.mode===On.TRIANGLE_STRIP||g.mode===On.TRIANGLE_FAN||g.mode===void 0){let E=r.isSkinnedMesh===!0,w=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");E&&w===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=E&&w?new ta(x,_):new Nt(x,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===On.LINES)p=new ia(x,_);else if(g.mode===On.LINE_STRIP)p=new ms(x,_);else if(g.mode===On.LINE_LOOP)p=new sa(x,_);else if(g.mode===On.POINTS)p=new ra(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&hv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ci(p,r),g.extensions&&Cs(s,p,g),t.assignFinalMaterial(p),h.push(p)}for(let f=0,m=h.length;f<m;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Cs(s,h[0],r),h[0];let d=new Tn;r.extensions&&Cs(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Xt(Es.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new _s(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,c=[],o=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){c.push(h);let d=new et;r!==null&&d.fromArray(r.array,l*16),o.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new na(c,o)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],c=[],o=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],m=s.samplers[f.sampler],x=f.target,g=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,_=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),c.push(this.getDependency("accessor",p)),o.push(this.getDependency("accessor",_)),l.push(m),u.push(x))}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(o),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],m=h[2],x=h[3],g=h[4],p=[];for(let E=0,w=d.length;E<w;E++){let T=d[E],b=f[E],y=m[E],S=x[E],I=g[E];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let A=n._createAnimationTracks(T,b,y,S,I);if(A)for(let N=0;N<A.length;N++)p.push(A[N])}let _=new yr(r,void 0,p);return ci(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(c){if(c.isMesh)for(let o=0,l=s.weights.length;o<l;o++)c.morphTargetInfluences[o]=s.weights[o]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],c=s.children||[];for(let l=0,u=c.length;l<u;l++)a.push(n.getDependency("node",c[l]));let o=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),o]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,pv)});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,m=h[0];u.pivot=new H().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",c=[],o=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return o&&c.push(o),r.camera!==void 0&&c.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){c.push(l)}),this.nodeCache[e]=Promise.all(c).then(function(l){let u;if(r.isBone===!0?u=new pr:l.length>1?u=new Tn:l.length===1?u=l[0]:u=new Lt,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),ci(u,r),r.extensions&&Cs(n,u,r),r.matrix!==void 0){let h=new et;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Tn;n.name&&(r.name=s.createUniqueName(n.name)),ci(r,n),n.extensions&&Cs(t,r,n);let a=n.nodes||[],c=[];for(let o=0,l=a.length;o<l;o++)c.push(s.getDependency("node",a[o]));return Promise.all(c).then(function(o){for(let u=0,h=o.length;u<h;u++){let d=o[u];d.parent!==null?r.add(am(d)):r.add(d)}let l=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof fn||d instanceof zt)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],c=e.name?e.name:e.uuid,o=[];function l(f){f.morphTargetInfluences&&o.push(f.name?f.name:f.uuid)}qi[r.path]===qi.weights?(l(e),e.isGroup&&e.children.forEach(l)):o.push(c);let u;switch(qi[r.path]){case qi.weights:u=Ti;break;case qi.rotation:u=ti;break;case qi.translation:case qi.scale:u=Ei;break;default:switch(n.itemSize){case 1:u=Ti;break;case 2:case 3:default:u=Ei;break}break}let h=s.interpolation!==void 0?lv[s.interpolation]:us,d=this._getArrayFromAccessor(n);for(let f=0,m=o.length;f<m;f++){let x=new u(o[f]+"."+qi[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Oh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ti?Dh:rc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function mv(i,e,t){let n=e.attributes,s=new An;if(n.POSITION!==void 0){let c=t.json.accessors[n.POSITION],o=c.min,l=c.max;if(o!==void 0&&l!==void 0){if(s.set(new H(o[0],o[1],o[2]),new H(l[0],l[1],l[2])),c.normalized){let u=Oh(Ir[c.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let c=new H,o=new H;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(o.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),o.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),o.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=Oh(Ir[d.componentType]);o.multiplyScalar(x)}c.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(c)}i.boundingBox=s;let a=new xn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function hm(i,e,t){let n=e.attributes,s=[];function r(a,c){return t.getDependency("accessor",a).then(function(o){i.setAttribute(c,o)})}for(let a in n){let c=Uh[a]||a.toLowerCase();c in i.attributes||s.push(r(n[a],c))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(c){i.setIndex(c)});s.push(a)}return ht.workingColorSpace!==hn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),ci(i,e),mv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?uv(i,e.targets,t):i})}var La=class i extends Nt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new Ye(t.color):new Ye(8355711),r=t.textureWidth||512,a=t.textureHeight||512,c=t.clipBias||0,o=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new un,h=new H,d=new H,f=new H,m=new et,x=new H(0,0,-1),g=new yt,p=new H,_=new H,E=new yt,w=new et,T=new dn(r,a,{samples:l,type:Rn}),b=new Un({name:o.name!==void 0?o.name:"unspecified",uniforms:ql.clone(o.uniforms),fragmentShader:o.fragmentShader,vertexShader:o.vertexShader});b.uniforms.tDiffuse.value=T.texture,b.uniforms.color.value=s,b.uniforms.textureMatrix.value=w,this.material=b,this.onBeforeRender=function(y,S,I){let A=this.getReflectionCamera(I);if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(I.matrixWorld),m.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(m),p.subVectors(d,f),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(d),m.extractRotation(I.matrixWorld),x.set(0,0,-1),x.applyMatrix4(m),x.add(f),_.subVectors(d,x),_.reflect(h).negate(),_.add(d),A.position.copy(p),A.up.set(0,1,0),A.up.applyMatrix4(m),A.up.reflect(h),A.lookAt(_),A.far=I.far,A.updateMatrixWorld(),A.projectionMatrix.copy(I.projectionMatrix),A.projectionMatrix.elements[8]*=-1,A.projectionMatrix.elements[12]*=-1,w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(A.projectionMatrix),w.multiply(A.matrixWorldInverse),w.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(A.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let G=A.projectionMatrix;A.isOrthographicCamera?(E.x=(Math.sign(g.x)+G.elements[8])/G.elements[0],E.y=(Math.sign(g.y)+G.elements[9])/G.elements[5],E.z=-I.far,E.w=1):(E.x=(Math.sign(g.x)+G.elements[8])/G.elements[0],E.y=(Math.sign(g.y)+G.elements[9])/G.elements[5],E.z=-1,E.w=(1+G.elements[10])/G.elements[14]),g.multiplyScalar(2/g.dot(E)),G.elements[2]=g.x,G.elements[6]=g.y,A.isOrthographicCamera?(G.elements[10]=g.z-c,G.elements[14]=g.w-1):(G.elements[10]=g.z+1-c,G.elements[14]=g.w),n.visible=!1;let U=y.getRenderTarget(),X=y.xr.enabled,Y=y.shadowMap.autoUpdate;y.xr.enabled=!1,y.shadowMap.autoUpdate=!1,y.setRenderTarget(T),y.state.buffers.depth.setMask(!0),y.autoClear===!1&&y.clear(),y.render(S,A),y.xr.enabled=X,y.shadowMap.autoUpdate=Y,y.setRenderTarget(U);let ee=I.viewport;ee!==void 0&&y.state.viewport(ee),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=()=>{super.dispose(),T.dispose(),n.material.dispose()},this.getReflectionCamera=function(y){let S=this._reflectionCameras.get(y);return S===void 0&&(S=y.clone(),this._reflectionCameras.set(y,S)),S}}};La.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Yi={units:"m",axes:"Y up, north = -Z, yaw in degrees",hall:{width:28,depth:18,height:6.8,radius:1.4},vip:{outline:[[-3.8,-9],[3.8,-9],[7.8,-20.5],[-7.8,-20.5]],opening:7.2},racks:[{id:1,x:-9.8,z:-5.2,angle:38,yaw:38,name:"\u4E0A\u88C5\u4E0E\u5916\u5957",en:"TOPS & OUTERWEAR",jelly:"glass",items:[3,2,1,6,26]},{id:2,x:-10.6,z:2.4,angle:90,yaw:90,name:"\u8FDE\u8863\u88D9\u4E0E\u751C\u7F8E\u5957\u88C5",en:"DRESSES & SETS",jelly:"lilac",items:[25,3,24,6,19]},{id:3,x:-4.6,z:6.4,angle:0,yaw:0,name:"\u4E0B\u88C5\u4E0E\u77ED\u88D9",en:"BOTTOMS & SKIRTS",jelly:"ice",items:[4,5,4,5,4]},{id:4,x:3.6,z:6.4,angle:0,yaw:0,name:"\u978B\u5C65\u4E0E\u5305\u5305",en:"SHOES & BAGS",jelly:"glass",items:[7,10,8,11,9]},{id:5,x:10,z:4.4,angle:-38,yaw:38,name:"\u914D\u9970\u3001\u5E3D\u9970\u4E0E\u6F6E\u73A9",en:"ACCESSORIES & EXTRAS",jelly:"ice",items:[16,13,12,17,15]}],angleNote:"\u2464 \u6807\u6CE8 -38\xB0 \u6309\u53F3\u4FA7\u5C40\u90E8\u8F74\u6362\u7B97\uFF0C\u4E16\u754C\u957F\u8F74\u4E0E\u53C2\u8003\u56FE\u4E00\u6837\u7531\u897F\u5357\u6307\u5411\u4E1C\u5317\u3002",exclusive:{x:9.6,z:-4.8,yaw:-34,items:[22,20,19,21,23],prices:[120,180,260,180,120]},orthoHeight:31.65,paidFront:[[7.18,2.13,-1.05],[9.67,2.15,-4.8],65],cameras:{grand_hero:[[-.46,2.93,7.49],[0,1.8,-5.5],67],grand_hud:[[-.46,2.67,7.42],[0,1.73,-6],69],topdown_45:[[0,50,23.9],[0,0,-7.35],58],vip_interior:[[0,1.72,-9.14],[0,2.95,-17.7],78],paid_closeup:[[4.19,2.09,-2.11],[9.6,2.12,-3.17],72.5]},groups:[{id:"foundation",x:0,z:0,yaw:0,mode:"normal",content:[{model:"hallFloor",x:0,y:0,z:0,scale:1,yaw:0},{model:"vipFloor",x:0,y:0,z:-14.75,scale:1,yaw:0}]},{id:"roof",x:0,z:0,yaw:0,mode:"ceiling",content:[{model:"hallCeiling",x:0,y:6.8,z:0,scale:1,yaw:0},{model:"vipCeiling",x:0,y:6.8,z:-14.75,scale:1,yaw:0},{model:"atrium",x:0,y:0,z:0,scale:1,yaw:0},{model:"spot",x:-12,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:-12,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:-10,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:-10,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:-8,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:-8,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:-6,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:-6,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:-4,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:-4,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:-2,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:-2,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:0,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:0,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:2,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:2,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:4,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:4,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:6,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:6,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:8,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:8,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:10,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:10,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:12,y:6.71,z:-7.35,scale:1,yaw:0},{model:"spot",x:12,y:6.71,z:7.35,scale:1,yaw:0},{model:"spot",x:-11.9,y:6.71,z:-5,scale:1,yaw:0},{model:"spot",x:-11.9,y:6.71,z:-3,scale:1,yaw:0},{model:"spot",x:-11.9,y:6.71,z:-1,scale:1,yaw:0},{model:"spot",x:-11.9,y:6.71,z:1,scale:1,yaw:0},{model:"spot",x:-11.9,y:6.71,z:3,scale:1,yaw:0},{model:"spot",x:-11.9,y:6.71,z:5,scale:1,yaw:0},{model:"spot",x:11.9,y:6.71,z:-5,scale:1,yaw:0},{model:"spot",x:11.9,y:6.71,z:-3,scale:1,yaw:0},{model:"spot",x:11.9,y:6.71,z:-1,scale:1,yaw:0},{model:"spot",x:11.9,y:6.71,z:1,scale:1,yaw:0},{model:"spot",x:11.9,y:6.71,z:3,scale:1,yaw:0},{model:"spot",x:11.9,y:6.71,z:5,scale:1,yaw:0},{model:"spot",x:-6,y:6.71,z:-18.7,scale:1,yaw:0},{model:"spot",x:-4.5,y:6.71,z:-18.7,scale:1,yaw:0},{model:"spot",x:-3,y:6.71,z:-18.7,scale:1,yaw:0},{model:"spot",x:-1.5,y:6.71,z:-18.7,scale:1,yaw:0},{model:"spot",x:0,y:6.71,z:-18.7,scale:1,yaw:0},{model:"spot",x:1.5,y:6.71,z:-18.7,scale:1,yaw:0},{model:"spot",x:3,y:6.71,z:-18.7,scale:1,yaw:0},{model:"spot",x:4.5,y:6.71,z:-18.7,scale:1,yaw:0},{model:"spot",x:6,y:6.71,z:-18.7,scale:1,yaw:0},{model:"halo",x:-9.8,y:4.38,z:-5.2,scale:[1.18,.6205128205128205,1.18],yaw:0},{model:"halo",x:-10.6,y:4.38,z:2.4,scale:[1.18,.6205128205128205,1.18],yaw:0},{model:"halo",x:-4.6,y:4.38,z:6.4,scale:[1.18,.6205128205128205,1.18],yaw:0},{model:"halo",x:3.6,y:4.38,z:6.4,scale:[1.18,.6205128205128205,1.18],yaw:0},{model:"halo",x:10,y:4.38,z:4.4,scale:[1.18,.6205128205128205,1.18],yaw:0},{model:"halo",x:9.6,y:4.85,z:-4.8,scale:[2,.5000000000000001,1.56],yaw:0},{model:"medallion",x:0,y:0,z:-15.42,scale:1,yaw:0},{model:"chandelier",x:0,y:.415,z:-15.42,scale:1,yaw:0},{model:"@spark",x:.46,y:4.15,z:-15.42,scale:.12,yaw:0},{model:"@spark",x:-.5189408273121515,y:4.37,z:-14.944642786687128,scale:.24,yaw:0},{model:"@spark",x:.08290528680887546,y:4.590000000000001,z:-16.36386596687196,scale:.36,yaw:0},{model:"@spark",x:.724698503436549,y:4.8100000000000005,z:-14.474543157189697,scale:.48,yaw:0},{model:"@spark",x:-1.4130270730645722,y:5.03,z:-15.670158931054976,scale:.12,yaw:0},{model:"@spark",x:1.416619833222171,y:5.25,z:-16.32077178609323,scale:.24,yaw:0},{model:"@spark",x:-.4994988673209423,y:5.470000000000001,z:-13.563522924584014,scale:.36,yaw:0},{model:"@spark",x:-.9979449899798641,y:4.15,z:-17.342692086495934,scale:.48,yaw:0},{model:"@spark",x:2.263521035539459,y:4.37,z:-14.592611021544052,scale:.12,yaw:0},{model:"@spark",x:-.42525701646049535,y:4.590000000000001,z:-15.244624773838726,scale:.24,yaw:0},{model:"@spark",x:.2985159764134116,y:4.8100000000000005,z:-16.05730077226216,scale:.36,yaw:0},{model:"@spark",x:.28320576628033683,y:5.03,z:-14.51581487296817,scale:.48,yaw:0},{model:"@spark",x:-1.0304191979095518,y:5.25,z:-16.017756504840754,scale:.12,yaw:0},{model:"@spark",x:1.4016768616942947,y:5.470000000000001,z:-15.7274523953246,scale:.24,yaw:0},{model:"@spark",x:-.9662053652805048,y:4.15,z:-14.047174900213736,scale:.36,yaw:0},{model:"@spark",x:-.24601019330868548,y:4.37,z:-17.32669484574439,scale:.48,yaw:0},{model:"@spark",x:1.655599279430983,y:4.590000000000001,z:-14.022992452258181,scale:.12,yaw:0},{model:"@spark",x:-2.4080037641068226,y:4.8100000000000005,z:-15.321929249786825,scale:.24,yaw:0},{model:"@spark",x:.3262762176038348,y:5.03,z:-15.744258893210556,scale:.36,yaw:0},{model:"@spark",x:-.03299836179810659,y:5.25,z:-14.717024061138192,scale:.48,yaw:0},{model:"@spark",x:-.6065367616470667,y:5.470000000000001,z:-16.147921291604174,scale:.12,yaw:0},{model:"@spark",x:1.1804884261575055,y:4.15,z:-15.26023880881711,scale:.24,yaw:0},{model:"@spark",x:-1.178594319308585,y:4.37,z:-14.601378945730362,scale:.36,yaw:0},{model:"@spark",x:.36983934472264857,y:4.590000000000001,z:-17.0575043271989,scale:.48,yaw:0},{model:"@spark",x:.9543578274310474,y:4.8100000000000005,z:-13.751105938886147,scale:.12,yaw:0},{model:"@spark",x:-2.0631646188243327,y:5.03,z:-16.080296007962676,scale:.24,yaw:0},{model:"@spark",x:2.1887419920679787,y:5.25,z:-16.428716259489406,scale:.36,yaw:0},{model:"@spark",x:-.17800929154047196,y:5.470000000000001,z:-14.995838837085172,scale:.48,yaw:0},{model:"@spark",x:-.2375038682119037,y:4.15,z:-16.082462055580834,scale:.12,yaw:0},{model:"@spark",x:.8382464669007209,y:4.37,z:-14.978299750137655,scale:.24,yaw:0},{model:"@spark",x:-1.1522372632812623,y:4.590000000000001,z:-15.117632919109724,scale:.36,yaw:0},{model:"@spark",x:.7774775028555153,y:4.8100000000000005,z:-16.626131722720846,scale:.48,yaw:0},{model:"@spark",x:.28239329438284994,y:5.03,z:-13.765172036196027,scale:.12,yaw:0},{model:"@spark",x:-1.5185435559480234,y:5.25,z:-16.598996063898745,scale:.24,yaw:0},{model:"@spark",x:2.1590756347781115,y:5.470000000000001,z:-15.596157502841905,scale:.36,yaw:0},{model:"@spark",x:-1.6388566243654865,y:4.15,z:-13.653011328623366,scale:.48,yaw:0},{model:"@spark",x:.0028529137994128453,y:4.37,z:-15.879991153048461,scale:.12,yaw:0},{model:"@spark",x:.4721296069877669,y:4.590000000000001,z:-14.898120994189672,scale:.24,yaw:0},{model:"@spark",x:-.9433336364953296,y:4.8100000000000005,z:-15.508757536336343,scale:.36,yaw:0}]},{id:"walls",x:0,z:0,yaw:0,mode:"wall",content:[{model:"west",x:-14,y:0,z:0,scale:1,yaw:90},{model:"north",x:-8.1,y:0,z:-9,scale:1,yaw:0},{model:"corner",x:-12.6,y:0,z:-7.6,scale:1,yaw:90},{model:"corner",x:-12.6,y:0,z:7.6,scale:1,yaw:180},{model:"diagonal",x:-5.8,y:0,z:-14.75,scale:1,yaw:109.17900802581073},{model:"column",x:-4.58,y:0,z:-8.87,scale:1,yaw:0},{model:"column",x:-11.9,y:0,z:-8.87,scale:1,yaw:0},{model:"column",x:-13.89,y:0,z:-7.1,scale:1,yaw:0},{model:"column",x:-13.89,y:0,z:0,scale:1,yaw:0},{model:"column",x:-13.89,y:0,z:7.1,scale:1,yaw:0},{model:"column",x:-7.37,y:0,z:-20.37,scale:1,yaw:0},{model:"column",x:-2.24,y:0,z:-20.37,scale:1,yaw:0},{model:"column",x:-4.458260869565217,y:0,z:-11.18,scale:1,yaw:0},{model:"column",x:-6.934782608695652,y:0,z:-18.3,scale:1,yaw:0},{model:"alcove",x:-8.22,y:0,z:-8.985,scale:[1.23,1,.94],yaw:0},{model:"alcove",x:-13.98,y:0,z:-3.56,scale:[1.19,1,1],yaw:90},{model:"alcove",x:-13.98,y:0,z:3.56,scale:[1.19,1,1],yaw:90},{model:"reed",x:-5.19,y:0,z:-8.97,scale:[.275,1,1],yaw:0},{model:"reed",x:-11.25,y:0,z:-8.97,scale:[.275,1,1],yaw:0},{model:"reed",x:-5.74,y:0,z:-14.75,scale:[1.16,1,1],yaw:109.18},{model:"reed",x:-7.183478260869565,y:0,z:-18.9,scale:[1.16,1,1],yaw:109.18},{model:"reed",x:-4.331304347826087,y:0,z:-10.7,scale:[1.16,1,1],yaw:109.18},{model:"west",x:14,y:0,z:0,scale:1,yaw:-90},{model:"north",x:8.1,y:0,z:-9,scale:1,yaw:0},{model:"corner",x:12.6,y:0,z:-7.6,scale:1,yaw:0},{model:"corner",x:12.6,y:0,z:7.6,scale:1,yaw:-90},{model:"diagonal",x:5.8,y:0,z:-14.75,scale:1,yaw:-109.17900802581073},{model:"column",x:4.58,y:0,z:-8.87,scale:1,yaw:0},{model:"column",x:11.9,y:0,z:-8.87,scale:1,yaw:0},{model:"column",x:13.89,y:0,z:-7.1,scale:1,yaw:0},{model:"column",x:13.89,y:0,z:0,scale:1,yaw:0},{model:"column",x:13.89,y:0,z:7.1,scale:1,yaw:0},{model:"column",x:7.37,y:0,z:-20.37,scale:1,yaw:0},{model:"column",x:2.24,y:0,z:-20.37,scale:1,yaw:0},{model:"column",x:4.458260869565217,y:0,z:-11.18,scale:1,yaw:0},{model:"column",x:6.934782608695652,y:0,z:-18.3,scale:1,yaw:0},{model:"alcove",x:8.22,y:0,z:-8.985,scale:[1.23,1,.94],yaw:0},{model:"alcove",x:13.98,y:0,z:-3.56,scale:[1.19,1,1],yaw:-90},{model:"alcove",x:13.98,y:0,z:3.56,scale:[1.19,1,1],yaw:-90},{model:"reed",x:5.19,y:0,z:-8.97,scale:[.275,1,1],yaw:0},{model:"reed",x:11.25,y:0,z:-8.97,scale:[.275,1,1],yaw:0},{model:"reed",x:5.74,y:0,z:-14.75,scale:[1.16,1,1],yaw:-109.18},{model:"reed",x:7.183478260869565,y:0,z:-18.9,scale:[1.16,1,1],yaw:-109.18},{model:"reed",x:4.331304347826087,y:0,z:-10.7,scale:[1.16,1,1],yaw:-109.18},{model:"far",x:0,y:0,z:-20.5,scale:1,yaw:0},{model:"alcove",x:0,y:0,z:-20.48,scale:[.8,1,1],yaw:0}]},{id:"south",x:0,z:0,yaw:0,mode:"south",content:[{model:"south",x:0,y:0,z:9,scale:1,yaw:180}]},{id:"gate",x:0,z:-9,yaw:0,mode:"portal",content:[{model:"lintel",x:0,y:0,z:0,scale:1,yaw:0},{model:"portal",x:0,y:0,z:0,scale:1,yaw:0},{model:"pearls",x:0,y:0,z:0,scale:1,yaw:0},{model:"marquee",x:0,y:4.96,z:.46,scale:[1.39,1.26,1],yaw:0},{model:"@text",x:0,y:5.53,z:.516,scale:1,yaw:0,text:"VIP LOUNGE  \xB7  \u661F\u8000\u5C0A\u4EAB\u9986",w:6.53,h:.72,style:"title"},{model:"jewel",x:-3.68,y:5.54,z:.56,scale:.63,yaw:0},{model:"@spark",x:-3.68,y:5.55,z:.68,scale:.58,yaw:0},{model:"jewel",x:-4.75,y:4.81,z:.51,scale:.33,yaw:0},{model:"@spark",x:-4.75,y:4.81,z:.61,scale:.41,yaw:0},{model:"jewel",x:3.68,y:5.54,z:.56,scale:.63,yaw:0},{model:"@spark",x:3.68,y:5.55,z:.68,scale:.58,yaw:0},{model:"jewel",x:4.75,y:4.81,z:.51,scale:.33,yaw:0},{model:"@spark",x:4.75,y:4.81,z:.61,scale:.41,yaw:0},{model:"jewel",x:0,y:6.2,z:.5,scale:.54,yaw:0},{model:"@spark",x:0,y:6.24,z:.68,scale:.43,yaw:0}]},{id:"access",x:0,z:-8.35,yaw:0,mode:"normal",content:[{model:"rope",x:0,y:0,z:0,scale:1,yaw:0},{model:"pass",x:2.95,y:0,z:.56,scale:1,yaw:-13},{model:"@text",x:2.931,y:1.55,z:.638,scale:1,yaw:-13,text:"VIP \u4E13\u5C5E",w:1.04,h:.234,style:"white"},{model:"@text",x:2.931,y:1.27,z:.638,scale:1,yaw:-13,text:"\u72EC\u5BB6\u661F\u66DC\u8D27\u67B6 + \u9884\u7559\u9501\u5355\u7279\u6743",w:1.58,h:.135,style:"white"},{model:"@ao",x:-3.18,y:0,z:0,scale:[.68,.61],yaw:0},{model:"@ao",x:-1.59,y:0,z:0,scale:[.68,.61],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[.68,.61],yaw:0},{model:"@ao",x:1.59,y:0,z:0,scale:[.68,.61],yaw:0},{model:"@ao",x:3.18,y:0,z:0,scale:[.68,.61],yaw:0}]},{id:"brand",x:-7.86,z:-8.74,yaw:0,mode:"decor",content:[{model:"@text",x:0,y:4.29,z:0,scale:1,yaw:0,text:"\u2726   S E O U L    /    0 3   \u2726",w:2.2,h:.25,style:"text"},{model:"@text",x:0,y:3.52,z:0,scale:1,yaw:0,text:"SUGAR RACK",w:5.09,h:.99,style:"brand"},{model:"@text",x:0,y:2.77,z:0,scale:1,yaw:0,text:"\u751C \u9177 \u65F6 \u5C1A \u65D7 \u8230 \u9986",w:2.42,h:.38,style:"text"},{model:"marquee",x:0,y:1.35,z:0,scale:[.73,1.24,1],yaw:0},{model:"@text",x:0,y:2.07,z:.04,scale:1,yaw:0,text:"FLASH DROP  \xB7  \u95EA\u8D2D\u4E0A\u65B0",w:3.2,h:.31,style:"text"},{model:"@text",x:0,y:1.68,z:.04,scale:1,yaw:0,text:"08 : 12",w:1.49,h:.36,style:"brand"}]},{id:"cashier",x:8.22,z:-8.7,yaw:0,mode:"decor",content:[{model:"@text",x:-1.52,y:3.45,z:0,scale:1,yaw:0,text:"\u2726",w:.71,h:.81,style:"brand"},{model:"@text",x:-1.6,y:2.77,z:0,scale:1,yaw:0,text:"C A S H I E R",w:1.66,h:.29,style:"text"},{model:"cash",x:-.52,y:0,z:.98,scale:1,yaw:0},{model:"@text",x:-.52,y:.628,z:1.57,scale:1,yaw:0,text:"SUGAR RACK",w:2.34,h:.42,style:"brand"},{model:"@ao",x:-.52,y:0,z:.98,scale:[6,2.45],yaw:0}]},{id:"shopwall-1-1",x:-13.7,z:-3.56,yaw:90,mode:"decor",content:[{model:"shelves",x:0,y:0,z:.19,scale:[1.46,1.16,1],yaw:0},{model:"@art",x:-1.5,y:.795,z:.276,scale:.76,yaw:0,id:7,align:"bottom"},{model:"@art",x:-.5,y:.795,z:.276,scale:.76,yaw:0,id:8,align:"bottom"},{model:"@art",x:.5,y:.795,z:.276,scale:.76,yaw:0,id:9,align:"bottom"},{model:"@art",x:1.5,y:.795,z:.276,scale:.76,yaw:0,id:27,align:"bottom"},{model:"@art",x:-1.5,y:1.629,z:.276,scale:.76,yaw:0,id:11,align:"bottom"},{model:"@art",x:-.5,y:1.629,z:.276,scale:.76,yaw:0,id:10,align:"bottom"},{model:"@art",x:.5,y:1.629,z:.276,scale:.76,yaw:0,id:7,align:"bottom"},{model:"@art",x:1.5,y:1.629,z:.276,scale:.76,yaw:0,id:9,align:"bottom"},{model:"@art",x:-1.5,y:2.463,z:.276,scale:.76,yaw:0,id:8,align:"bottom"},{model:"@art",x:-.5,y:2.463,z:.276,scale:.76,yaw:0,id:22,align:"bottom"},{model:"@art",x:.5,y:2.463,z:.276,scale:.76,yaw:0,id:27,align:"bottom"},{model:"@art",x:1.5,y:2.463,z:.276,scale:.76,yaw:0,id:11,align:"bottom"},{model:"@text",x:0,y:3.88,z:.1,scale:1,yaw:0,text:"SHOE CLUB",w:3.98,h:.75,style:"brand"}]},{id:"shopwall-11",x:-13.7,z:3.56,yaw:90,mode:"decor",content:[{model:"ripple",x:0,y:0,z:.15,scale:1.32,yaw:0},{model:"@spark",x:.8,y:2.91,z:.31,scale:.5,yaw:0},{model:"@text",x:0,y:4.48,z:.15,scale:1,yaw:0,text:"\u2726   FITTING   \u2726",w:2.1,h:.25,style:"text"}]},{id:"shopwall1-1",x:13.7,z:-3.56,yaw:-90,mode:"decor",content:[{model:"ripple",x:0,y:0,z:.15,scale:1.32,yaw:0},{model:"@spark",x:.8,y:2.91,z:.31,scale:.5,yaw:0},{model:"@text",x:0,y:4.48,z:.15,scale:1,yaw:0,text:"\u2726   FITTING   \u2726",w:2.1,h:.25,style:"text"}]},{id:"shopwall11",x:13.7,z:3.56,yaw:-90,mode:"decor",content:[{model:"shelves",x:0,y:0,z:.19,scale:[1.46,1.16,1],yaw:0},{model:"@art",x:-1.5,y:.795,z:.276,scale:.76,yaw:0,id:7,align:"bottom"},{model:"@art",x:-.5,y:.795,z:.276,scale:.76,yaw:0,id:8,align:"bottom"},{model:"@art",x:.5,y:.795,z:.276,scale:.76,yaw:0,id:9,align:"bottom"},{model:"@art",x:1.5,y:.795,z:.276,scale:.76,yaw:0,id:27,align:"bottom"},{model:"@art",x:-1.5,y:1.629,z:.276,scale:.76,yaw:0,id:11,align:"bottom"},{model:"@art",x:-.5,y:1.629,z:.276,scale:.76,yaw:0,id:10,align:"bottom"},{model:"@art",x:.5,y:1.629,z:.276,scale:.76,yaw:0,id:7,align:"bottom"},{model:"@art",x:1.5,y:1.629,z:.276,scale:.76,yaw:0,id:9,align:"bottom"},{model:"@art",x:-1.5,y:2.463,z:.276,scale:.76,yaw:0,id:8,align:"bottom"},{model:"@art",x:-.5,y:2.463,z:.276,scale:.76,yaw:0,id:22,align:"bottom"},{model:"@art",x:.5,y:2.463,z:.276,scale:.76,yaw:0,id:27,align:"bottom"},{model:"@art",x:1.5,y:2.463,z:.276,scale:.76,yaw:0,id:11,align:"bottom"},{model:"@text",x:0,y:3.88,z:.1,scale:1,yaw:0,text:"SHOE CLUB",w:3.98,h:.75,style:"brand"}]},{id:"star",x:-5.56,z:-6.19,yaw:21,mode:"normal",content:[{model:"podium",x:0,y:0,z:0,scale:[.84,.85,.84],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[3.2,3.1],yaw:0},{model:"balloon",x:0,y:.49,z:-.1,scale:1.19,yaw:0,tint:"#fb82a9"},{model:"@spark",x:-.27964999999999995,y:1.6204999999999998,z:.26890000000000003,scale:.48789999999999994,yaw:0},{model:"balloon",x:-.69,y:.49,z:.22,scale:.48,yaw:0,tint:"#d2cde7"},{model:"@spark",x:-.8028,y:.946,z:.3688,scale:.19679999999999997,yaw:0},{model:"balloon",x:.71,y:.49,z:.18,scale:.53,yaw:0,tint:"#ffd180"},{model:"@spark",x:.58545,y:.9934999999999999,z:.3443,scale:.2173,yaw:0},{model:"pouf",x:-1.34,y:0,z:.74,scale:.89,yaw:0},{model:"@ao",x:-1.34,y:0,z:.74,scale:[2,2],yaw:0},{model:"pouf",x:.17,y:0,z:1.37,scale:1,yaw:0},{model:"@ao",x:.17,y:0,z:1.37,scale:[2,2],yaw:0}]},{id:"star",x:11.38,z:.03,yaw:-77,mode:"normal",content:[{model:"podium",x:0,y:0,z:0,scale:[.84,.85,.84],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[3.2,3.1],yaw:0},{model:"balloon",x:0,y:.49,z:-.1,scale:1.19,yaw:0,tint:"#fb82a9"},{model:"@spark",x:-.27964999999999995,y:1.6204999999999998,z:.26890000000000003,scale:.48789999999999994,yaw:0},{model:"balloon",x:-.69,y:.49,z:.22,scale:.48,yaw:0,tint:"#d2cde7"},{model:"@spark",x:-.8028,y:.946,z:.3688,scale:.19679999999999997,yaw:0},{model:"balloon",x:.71,y:.49,z:.18,scale:.53,yaw:0,tint:"#ffd180"},{model:"@spark",x:.58545,y:.9934999999999999,z:.3443,scale:.2173,yaw:0},{model:"pouf",x:-1.34,y:0,z:.74,scale:.89,yaw:0},{model:"@ao",x:-1.34,y:0,z:.74,scale:[2,2],yaw:0},{model:"pouf",x:.17,y:0,z:1.37,scale:1,yaw:0},{model:"@ao",x:.17,y:0,z:1.37,scale:[2,2],yaw:0}]},{id:"island1",x:-9.8,z:-5.2,yaw:38,mode:"normal",content:[{model:"island",x:0,y:0,z:0,scale:1,yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[7.78,3.38],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[6.9,2.55],yaw:0},{model:"label",x:0,y:2.52,z:0,scale:1,yaw:0},{model:"@text",x:0,y:2.87,z:.09,scale:1,yaw:0,text:"TOPS & OUTERWEAR",w:2.96,h:.214,style:"text"},{model:"@text",x:0,y:2.675,z:.09,scale:1,yaw:0,text:"\u4E0A\u88C5\u4E0E\u5916\u5957",w:1.61,h:.15,style:"text"},{model:"box_glass",x:-.936,y:.293,z:.516,scale:1,yaw:0},{model:"@text",x:-.936,y:.591,z:.807,scale:1,yaw:0,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:-1.546,y:.7954388124253788,z:.474,scale:1,yaw:0,id:3},{model:"@card",x:-1.241,y:.8229513602256763,z:.502,scale:1,yaw:0,id:2},{model:"@card",x:-.936,y:.8373956247641261,z:.53,scale:1,yaw:0,id:1},{model:"@card",x:-.631,y:.7910002742165803,z:.5579999999999999,scale:1,yaw:0,id:6},{model:"@card",x:-.32600000000000007,y:.8372080595243993,z:.586,scale:1,yaw:0,id:26},{model:"box_glass",x:.936,y:.293,z:.516,scale:1,yaw:0},{model:"@text",x:.936,y:.591,z:.807,scale:1,yaw:0,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:.32600000000000007,y:.8425611875746211,z:.474,scale:1,yaw:0,id:1},{model:"@card",x:.631,y:.7921501203094321,z:.502,scale:1,yaw:0,id:6},{model:"@card",x:.936,y:.8305393175867691,z:.53,scale:1,yaw:0,id:26},{model:"@card",x:1.241,y:.8307646770311459,z:.5579999999999999,scale:1,yaw:0,id:3},{model:"@card",x:1.546,y:.7920808702273724,z:.586,scale:1,yaw:0,id:2},{model:"hanger",x:-1.57,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:-1.57,y:2.257,z:.286,scale:.88,yaw:0,id:3,align:"top"},{model:"hanger",x:-.785,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:-.785,y:2.257,z:.286,scale:.88,yaw:0,id:2,align:"top"},{model:"hanger",x:0,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:0,y:2.257,z:.286,scale:.88,yaw:0,id:1,align:"top"},{model:"hanger",x:.785,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:.785,y:2.257,z:.286,scale:.88,yaw:0,id:6,align:"top"},{model:"hanger",x:1.57,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:1.57,y:2.257,z:.286,scale:.792,yaw:0,id:26,align:"top"},{model:"@text",x:0,y:2.87,z:-.09,scale:1,yaw:180,text:"TOPS & OUTERWEAR",w:2.96,h:.214,style:"text"},{model:"@text",x:0,y:2.675,z:-.09,scale:1,yaw:180,text:"\u4E0A\u88C5\u4E0E\u5916\u5957",w:1.61,h:.15,style:"text"},{model:"box_glass",x:-.936,y:.293,z:-.516,scale:1,yaw:180},{model:"@text",x:-.936,y:.591,z:-.807,scale:1,yaw:180,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:-1.546,y:.7954388124253788,z:-.474,scale:1,yaw:180,id:3},{model:"@card",x:-1.241,y:.8229513602256763,z:-.502,scale:1,yaw:180,id:2},{model:"@card",x:-.936,y:.8373956247641261,z:-.53,scale:1,yaw:180,id:1},{model:"@card",x:-.631,y:.7910002742165803,z:-.5579999999999999,scale:1,yaw:180,id:6},{model:"@card",x:-.32600000000000007,y:.8372080595243993,z:-.586,scale:1,yaw:180,id:26},{model:"box_glass",x:.936,y:.293,z:-.516,scale:1,yaw:180},{model:"@text",x:.936,y:.591,z:-.807,scale:1,yaw:180,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:.32600000000000007,y:.8425611875746211,z:-.474,scale:1,yaw:180,id:1},{model:"@card",x:.631,y:.7921501203094321,z:-.502,scale:1,yaw:180,id:6},{model:"@card",x:.936,y:.8305393175867691,z:-.53,scale:1,yaw:180,id:26},{model:"@card",x:1.241,y:.8307646770311459,z:-.5579999999999999,scale:1,yaw:180,id:3},{model:"@card",x:1.546,y:.7920808702273724,z:-.586,scale:1,yaw:180,id:2},{model:"hanger",x:-1.57,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:-1.57,y:2.257,z:-.286,scale:.88,yaw:180,id:3,align:"top"},{model:"hanger",x:-.785,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:-.785,y:2.257,z:-.286,scale:.88,yaw:180,id:2,align:"top"},{model:"hanger",x:0,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:0,y:2.257,z:-.286,scale:.88,yaw:180,id:1,align:"top"},{model:"hanger",x:.785,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:.785,y:2.257,z:-.286,scale:.88,yaw:180,id:6,align:"top"},{model:"hanger",x:1.57,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:1.57,y:2.257,z:-.286,scale:.792,yaw:180,id:26,align:"top"},{model:"@spark",x:-1.74,y:2.358,z:.27,scale:.5,yaw:0},{model:"@spark",x:1.81,y:.86,z:.79,scale:.33,yaw:0}]},{id:"island2",x:-10.6,z:2.4,yaw:90,mode:"normal",content:[{model:"island",x:0,y:0,z:0,scale:1,yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[7.78,3.38],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[6.9,2.55],yaw:0},{model:"label",x:0,y:2.52,z:0,scale:1,yaw:0},{model:"@text",x:0,y:2.87,z:.09,scale:1,yaw:0,text:"DRESSES & SETS",w:2.96,h:.214,style:"text"},{model:"@text",x:0,y:2.675,z:.09,scale:1,yaw:0,text:"\u8FDE\u8863\u88D9\u4E0E\u751C\u7F8E\u5957\u88C5",w:1.61,h:.15,style:"text"},{model:"box_lilac",x:-.936,y:.293,z:.516,scale:1,yaw:0},{model:"@text",x:-.936,y:.591,z:.807,scale:1,yaw:0,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:-1.546,y:.7954388124253788,z:.474,scale:1,yaw:0,id:25},{model:"@card",x:-1.241,y:.8229513602256763,z:.502,scale:1,yaw:0,id:3},{model:"@card",x:-.936,y:.8373956247641261,z:.53,scale:1,yaw:0,id:24},{model:"@card",x:-.631,y:.7910002742165803,z:.5579999999999999,scale:1,yaw:0,id:6},{model:"@card",x:-.32600000000000007,y:.8372080595243993,z:.586,scale:1,yaw:0,id:19},{model:"box_lilac",x:.936,y:.293,z:.516,scale:1,yaw:0},{model:"@text",x:.936,y:.591,z:.807,scale:1,yaw:0,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:.32600000000000007,y:.8425611875746211,z:.474,scale:1,yaw:0,id:24},{model:"@card",x:.631,y:.7921501203094321,z:.502,scale:1,yaw:0,id:6},{model:"@card",x:.936,y:.8305393175867691,z:.53,scale:1,yaw:0,id:19},{model:"@card",x:1.241,y:.8307646770311459,z:.5579999999999999,scale:1,yaw:0,id:25},{model:"@card",x:1.546,y:.7920808702273724,z:.586,scale:1,yaw:0,id:3},{model:"hanger",x:-1.57,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:-1.57,y:2.257,z:.286,scale:.792,yaw:0,id:25,align:"top"},{model:"hanger",x:-.785,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:-.785,y:2.257,z:.286,scale:.88,yaw:0,id:3,align:"top"},{model:"hanger",x:0,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:0,y:2.257,z:.286,scale:.792,yaw:0,id:24,align:"top"},{model:"hanger",x:.785,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:.785,y:2.257,z:.286,scale:.88,yaw:0,id:6,align:"top"},{model:"hanger",x:1.57,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:1.57,y:2.257,z:.286,scale:.792,yaw:0,id:19,align:"top"},{model:"@text",x:0,y:2.87,z:-.09,scale:1,yaw:180,text:"DRESSES & SETS",w:2.96,h:.214,style:"text"},{model:"@text",x:0,y:2.675,z:-.09,scale:1,yaw:180,text:"\u8FDE\u8863\u88D9\u4E0E\u751C\u7F8E\u5957\u88C5",w:1.61,h:.15,style:"text"},{model:"box_lilac",x:-.936,y:.293,z:-.516,scale:1,yaw:180},{model:"@text",x:-.936,y:.591,z:-.807,scale:1,yaw:180,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:-1.546,y:.7954388124253788,z:-.474,scale:1,yaw:180,id:25},{model:"@card",x:-1.241,y:.8229513602256763,z:-.502,scale:1,yaw:180,id:3},{model:"@card",x:-.936,y:.8373956247641261,z:-.53,scale:1,yaw:180,id:24},{model:"@card",x:-.631,y:.7910002742165803,z:-.5579999999999999,scale:1,yaw:180,id:6},{model:"@card",x:-.32600000000000007,y:.8372080595243993,z:-.586,scale:1,yaw:180,id:19},{model:"box_lilac",x:.936,y:.293,z:-.516,scale:1,yaw:180},{model:"@text",x:.936,y:.591,z:-.807,scale:1,yaw:180,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:.32600000000000007,y:.8425611875746211,z:-.474,scale:1,yaw:180,id:24},{model:"@card",x:.631,y:.7921501203094321,z:-.502,scale:1,yaw:180,id:6},{model:"@card",x:.936,y:.8305393175867691,z:-.53,scale:1,yaw:180,id:19},{model:"@card",x:1.241,y:.8307646770311459,z:-.5579999999999999,scale:1,yaw:180,id:25},{model:"@card",x:1.546,y:.7920808702273724,z:-.586,scale:1,yaw:180,id:3},{model:"hanger",x:-1.57,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:-1.57,y:2.257,z:-.286,scale:.792,yaw:180,id:25,align:"top"},{model:"hanger",x:-.785,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:-.785,y:2.257,z:-.286,scale:.88,yaw:180,id:3,align:"top"},{model:"hanger",x:0,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:0,y:2.257,z:-.286,scale:.792,yaw:180,id:24,align:"top"},{model:"hanger",x:.785,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:.785,y:2.257,z:-.286,scale:.88,yaw:180,id:6,align:"top"},{model:"hanger",x:1.57,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:1.57,y:2.257,z:-.286,scale:.792,yaw:180,id:19,align:"top"},{model:"@spark",x:-1.74,y:2.358,z:.27,scale:.5,yaw:0},{model:"@spark",x:1.81,y:.86,z:.79,scale:.33,yaw:0}]},{id:"island3",x:-4.6,z:6.4,yaw:0,mode:"normal",content:[{model:"island",x:0,y:0,z:0,scale:1,yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[7.78,3.38],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[6.9,2.55],yaw:0},{model:"label",x:0,y:2.52,z:0,scale:1,yaw:0},{model:"@text",x:0,y:2.87,z:.09,scale:1,yaw:0,text:"BOTTOMS & SKIRTS",w:2.96,h:.214,style:"text"},{model:"@text",x:0,y:2.675,z:.09,scale:1,yaw:0,text:"\u4E0B\u88C5\u4E0E\u77ED\u88D9",w:1.61,h:.15,style:"text"},{model:"box_ice",x:-.936,y:.293,z:.516,scale:1,yaw:0},{model:"@text",x:-.936,y:.591,z:.807,scale:1,yaw:0,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:-1.546,y:.7954388124253788,z:.474,scale:1,yaw:0,id:4},{model:"@card",x:-1.241,y:.8229513602256763,z:.502,scale:1,yaw:0,id:5},{model:"@card",x:-.936,y:.8373956247641261,z:.53,scale:1,yaw:0,id:4},{model:"@card",x:-.631,y:.7910002742165803,z:.5579999999999999,scale:1,yaw:0,id:5},{model:"@card",x:-.32600000000000007,y:.8372080595243993,z:.586,scale:1,yaw:0,id:4},{model:"box_ice",x:.936,y:.293,z:.516,scale:1,yaw:0},{model:"@text",x:.936,y:.591,z:.807,scale:1,yaw:0,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:.32600000000000007,y:.8425611875746211,z:.474,scale:1,yaw:0,id:4},{model:"@card",x:.631,y:.7921501203094321,z:.502,scale:1,yaw:0,id:5},{model:"@card",x:.936,y:.8305393175867691,z:.53,scale:1,yaw:0,id:4},{model:"@card",x:1.241,y:.8307646770311459,z:.5579999999999999,scale:1,yaw:0,id:4},{model:"@card",x:1.546,y:.7920808702273724,z:.586,scale:1,yaw:0,id:5},{model:"hanger",x:-1.57,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:-1.57,y:2.257,z:.286,scale:.88,yaw:0,id:4,align:"top"},{model:"hanger",x:-.785,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:-.785,y:2.257,z:.286,scale:.88,yaw:0,id:5,align:"top"},{model:"hanger",x:0,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:0,y:2.257,z:.286,scale:.88,yaw:0,id:4,align:"top"},{model:"hanger",x:.785,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:.785,y:2.257,z:.286,scale:.88,yaw:0,id:5,align:"top"},{model:"hanger",x:1.57,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:1.57,y:2.257,z:.286,scale:.88,yaw:0,id:4,align:"top"},{model:"@text",x:0,y:2.87,z:-.09,scale:1,yaw:180,text:"BOTTOMS & SKIRTS",w:2.96,h:.214,style:"text"},{model:"@text",x:0,y:2.675,z:-.09,scale:1,yaw:180,text:"\u4E0B\u88C5\u4E0E\u77ED\u88D9",w:1.61,h:.15,style:"text"},{model:"box_ice",x:-.936,y:.293,z:-.516,scale:1,yaw:180},{model:"@text",x:-.936,y:.591,z:-.807,scale:1,yaw:180,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:-1.546,y:.7954388124253788,z:-.474,scale:1,yaw:180,id:4},{model:"@card",x:-1.241,y:.8229513602256763,z:-.502,scale:1,yaw:180,id:5},{model:"@card",x:-.936,y:.8373956247641261,z:-.53,scale:1,yaw:180,id:4},{model:"@card",x:-.631,y:.7910002742165803,z:-.5579999999999999,scale:1,yaw:180,id:5},{model:"@card",x:-.32600000000000007,y:.8372080595243993,z:-.586,scale:1,yaw:180,id:4},{model:"box_ice",x:.936,y:.293,z:-.516,scale:1,yaw:180},{model:"@text",x:.936,y:.591,z:-.807,scale:1,yaw:180,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:.32600000000000007,y:.8425611875746211,z:-.474,scale:1,yaw:180,id:4},{model:"@card",x:.631,y:.7921501203094321,z:-.502,scale:1,yaw:180,id:5},{model:"@card",x:.936,y:.8305393175867691,z:-.53,scale:1,yaw:180,id:4},{model:"@card",x:1.241,y:.8307646770311459,z:-.5579999999999999,scale:1,yaw:180,id:4},{model:"@card",x:1.546,y:.7920808702273724,z:-.586,scale:1,yaw:180,id:5},{model:"hanger",x:-1.57,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:-1.57,y:2.257,z:-.286,scale:.88,yaw:180,id:4,align:"top"},{model:"hanger",x:-.785,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:-.785,y:2.257,z:-.286,scale:.88,yaw:180,id:5,align:"top"},{model:"hanger",x:0,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:0,y:2.257,z:-.286,scale:.88,yaw:180,id:4,align:"top"},{model:"hanger",x:.785,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:.785,y:2.257,z:-.286,scale:.88,yaw:180,id:5,align:"top"},{model:"hanger",x:1.57,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:1.57,y:2.257,z:-.286,scale:.88,yaw:180,id:4,align:"top"},{model:"@spark",x:-1.74,y:2.358,z:.27,scale:.5,yaw:0},{model:"@spark",x:1.81,y:.86,z:.79,scale:.33,yaw:0}]},{id:"island4",x:3.6,z:6.4,yaw:0,mode:"normal",content:[{model:"island",x:0,y:0,z:0,scale:1,yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[7.78,3.38],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[6.9,2.55],yaw:0},{model:"label",x:0,y:2.52,z:0,scale:1,yaw:0},{model:"@text",x:0,y:2.87,z:.09,scale:1,yaw:0,text:"SHOES & BAGS",w:2.96,h:.214,style:"text"},{model:"@text",x:0,y:2.675,z:.09,scale:1,yaw:0,text:"\u978B\u5C65\u4E0E\u5305\u5305",w:1.61,h:.15,style:"text"},{model:"box_glass",x:-.936,y:.293,z:.516,scale:1,yaw:0},{model:"@text",x:-.936,y:.591,z:.807,scale:1,yaw:0,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:-1.546,y:.7954388124253788,z:.474,scale:1,yaw:0,id:7},{model:"@card",x:-1.241,y:.8229513602256763,z:.502,scale:1,yaw:0,id:10},{model:"@card",x:-.936,y:.8373956247641261,z:.53,scale:1,yaw:0,id:8},{model:"@card",x:-.631,y:.7910002742165803,z:.5579999999999999,scale:1,yaw:0,id:11},{model:"@card",x:-.32600000000000007,y:.8372080595243993,z:.586,scale:1,yaw:0,id:9},{model:"box_glass",x:.936,y:.293,z:.516,scale:1,yaw:0},{model:"@text",x:.936,y:.591,z:.807,scale:1,yaw:0,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:.32600000000000007,y:.8425611875746211,z:.474,scale:1,yaw:0,id:8},{model:"@card",x:.631,y:.7921501203094321,z:.502,scale:1,yaw:0,id:11},{model:"@card",x:.936,y:.8305393175867691,z:.53,scale:1,yaw:0,id:9},{model:"@card",x:1.241,y:.8307646770311459,z:.5579999999999999,scale:1,yaw:0,id:7},{model:"@card",x:1.546,y:.7920808702273724,z:.586,scale:1,yaw:0,id:10},{model:"hanger",x:-1.57,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:-1.57,y:2.257,z:.286,scale:.88,yaw:0,id:7,align:"top"},{model:"hanger",x:-.785,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:-.785,y:2.257,z:.286,scale:.88,yaw:0,id:10,align:"top"},{model:"hanger",x:0,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:0,y:2.257,z:.286,scale:.88,yaw:0,id:8,align:"top"},{model:"hanger",x:.785,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:.785,y:2.257,z:.286,scale:.88,yaw:0,id:11,align:"top"},{model:"hanger",x:1.57,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:1.57,y:2.257,z:.286,scale:.88,yaw:0,id:9,align:"top"},{model:"@text",x:0,y:2.87,z:-.09,scale:1,yaw:180,text:"SHOES & BAGS",w:2.96,h:.214,style:"text"},{model:"@text",x:0,y:2.675,z:-.09,scale:1,yaw:180,text:"\u978B\u5C65\u4E0E\u5305\u5305",w:1.61,h:.15,style:"text"},{model:"box_glass",x:-.936,y:.293,z:-.516,scale:1,yaw:180},{model:"@text",x:-.936,y:.591,z:-.807,scale:1,yaw:180,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:-1.546,y:.7954388124253788,z:-.474,scale:1,yaw:180,id:7},{model:"@card",x:-1.241,y:.8229513602256763,z:-.502,scale:1,yaw:180,id:10},{model:"@card",x:-.936,y:.8373956247641261,z:-.53,scale:1,yaw:180,id:8},{model:"@card",x:-.631,y:.7910002742165803,z:-.5579999999999999,scale:1,yaw:180,id:11},{model:"@card",x:-.32600000000000007,y:.8372080595243993,z:-.586,scale:1,yaw:180,id:9},{model:"box_glass",x:.936,y:.293,z:-.516,scale:1,yaw:180},{model:"@text",x:.936,y:.591,z:-.807,scale:1,yaw:180,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:.32600000000000007,y:.8425611875746211,z:-.474,scale:1,yaw:180,id:8},{model:"@card",x:.631,y:.7921501203094321,z:-.502,scale:1,yaw:180,id:11},{model:"@card",x:.936,y:.8305393175867691,z:-.53,scale:1,yaw:180,id:9},{model:"@card",x:1.241,y:.8307646770311459,z:-.5579999999999999,scale:1,yaw:180,id:7},{model:"@card",x:1.546,y:.7920808702273724,z:-.586,scale:1,yaw:180,id:10},{model:"hanger",x:-1.57,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:-1.57,y:2.257,z:-.286,scale:.88,yaw:180,id:7,align:"top"},{model:"hanger",x:-.785,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:-.785,y:2.257,z:-.286,scale:.88,yaw:180,id:10,align:"top"},{model:"hanger",x:0,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:0,y:2.257,z:-.286,scale:.88,yaw:180,id:8,align:"top"},{model:"hanger",x:.785,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:.785,y:2.257,z:-.286,scale:.88,yaw:180,id:11,align:"top"},{model:"hanger",x:1.57,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:1.57,y:2.257,z:-.286,scale:.88,yaw:180,id:9,align:"top"},{model:"@spark",x:-1.74,y:2.358,z:.27,scale:.5,yaw:0},{model:"@spark",x:1.81,y:.86,z:.79,scale:.33,yaw:0}]},{id:"island5",x:10,z:4.4,yaw:38,mode:"normal",content:[{model:"island",x:0,y:0,z:0,scale:1,yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[7.78,3.38],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[6.9,2.55],yaw:0},{model:"label",x:0,y:2.52,z:0,scale:1,yaw:0},{model:"@text",x:0,y:2.87,z:.09,scale:1,yaw:0,text:"ACCESSORIES & EXTRAS",w:2.96,h:.214,style:"text"},{model:"@text",x:0,y:2.675,z:.09,scale:1,yaw:0,text:"\u914D\u9970\u3001\u5E3D\u9970\u4E0E\u6F6E\u73A9",w:1.61,h:.15,style:"text"},{model:"box_ice",x:-.936,y:.293,z:.516,scale:1,yaw:0},{model:"@text",x:-.936,y:.591,z:.807,scale:1,yaw:0,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:-1.546,y:.7954388124253788,z:.474,scale:1,yaw:0,id:16},{model:"@card",x:-1.241,y:.8229513602256763,z:.502,scale:1,yaw:0,id:13},{model:"@card",x:-.936,y:.8373956247641261,z:.53,scale:1,yaw:0,id:12},{model:"@card",x:-.631,y:.7910002742165803,z:.5579999999999999,scale:1,yaw:0,id:17},{model:"@card",x:-.32600000000000007,y:.8372080595243993,z:.586,scale:1,yaw:0,id:15},{model:"box_ice",x:.936,y:.293,z:.516,scale:1,yaw:0},{model:"@text",x:.936,y:.591,z:.807,scale:1,yaw:0,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:.32600000000000007,y:.8425611875746211,z:.474,scale:1,yaw:0,id:12},{model:"@card",x:.631,y:.7921501203094321,z:.502,scale:1,yaw:0,id:17},{model:"@card",x:.936,y:.8305393175867691,z:.53,scale:1,yaw:0,id:15},{model:"@card",x:1.241,y:.8307646770311459,z:.5579999999999999,scale:1,yaw:0,id:16},{model:"@card",x:1.546,y:.7920808702273724,z:.586,scale:1,yaw:0,id:13},{model:"hanger",x:-1.57,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:-1.57,y:2.257,z:.286,scale:.88,yaw:0,id:16,align:"top"},{model:"hanger",x:-.785,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:-.785,y:2.257,z:.286,scale:.88,yaw:0,id:13,align:"top"},{model:"hanger",x:0,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:0,y:2.257,z:.286,scale:.88,yaw:0,id:12,align:"top"},{model:"hanger",x:.785,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:.785,y:2.257,z:.286,scale:.88,yaw:0,id:17,align:"top"},{model:"hanger",x:1.57,y:2.166,z:.204,scale:1,yaw:0},{model:"@art",x:1.57,y:2.257,z:.286,scale:.88,yaw:0,id:15,align:"top"},{model:"@text",x:0,y:2.87,z:-.09,scale:1,yaw:180,text:"ACCESSORIES & EXTRAS",w:2.96,h:.214,style:"text"},{model:"@text",x:0,y:2.675,z:-.09,scale:1,yaw:180,text:"\u914D\u9970\u3001\u5E3D\u9970\u4E0E\u6F6E\u73A9",w:1.61,h:.15,style:"text"},{model:"box_ice",x:-.936,y:.293,z:-.516,scale:1,yaw:180},{model:"@text",x:-.936,y:.591,z:-.807,scale:1,yaw:180,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:-1.546,y:.7954388124253788,z:-.474,scale:1,yaw:180,id:16},{model:"@card",x:-1.241,y:.8229513602256763,z:-.502,scale:1,yaw:180,id:13},{model:"@card",x:-.936,y:.8373956247641261,z:-.53,scale:1,yaw:180,id:12},{model:"@card",x:-.631,y:.7910002742165803,z:-.5579999999999999,scale:1,yaw:180,id:17},{model:"@card",x:-.32600000000000007,y:.8372080595243993,z:-.586,scale:1,yaw:180,id:15},{model:"box_ice",x:.936,y:.293,z:-.516,scale:1,yaw:180},{model:"@text",x:.936,y:.591,z:-.807,scale:1,yaw:180,text:"\u2726   SUGAR   \u2726",w:.642,h:.123,style:"text"},{model:"@card",x:.32600000000000007,y:.8425611875746211,z:-.474,scale:1,yaw:180,id:12},{model:"@card",x:.631,y:.7921501203094321,z:-.502,scale:1,yaw:180,id:17},{model:"@card",x:.936,y:.8305393175867691,z:-.53,scale:1,yaw:180,id:15},{model:"@card",x:1.241,y:.8307646770311459,z:-.5579999999999999,scale:1,yaw:180,id:16},{model:"@card",x:1.546,y:.7920808702273724,z:-.586,scale:1,yaw:180,id:13},{model:"hanger",x:-1.57,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:-1.57,y:2.257,z:-.286,scale:.88,yaw:180,id:16,align:"top"},{model:"hanger",x:-.785,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:-.785,y:2.257,z:-.286,scale:.88,yaw:180,id:13,align:"top"},{model:"hanger",x:0,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:0,y:2.257,z:-.286,scale:.88,yaw:180,id:12,align:"top"},{model:"hanger",x:.785,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:.785,y:2.257,z:-.286,scale:.88,yaw:180,id:17,align:"top"},{model:"hanger",x:1.57,y:2.166,z:-.204,scale:1,yaw:180},{model:"@art",x:1.57,y:2.257,z:-.286,scale:.88,yaw:180,id:15,align:"top"},{model:"@spark",x:-1.74,y:2.358,z:.27,scale:.5,yaw:0},{model:"@spark",x:1.81,y:.86,z:.79,scale:.33,yaw:0}]},{id:"exclusive",x:9.6,z:-4.8,yaw:-34,mode:"normal",content:[{model:"runway",x:0,y:0,z:0,scale:1,yaw:0},{model:"showcase",x:0,y:0,z:0,scale:1,yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[9.8,4.9],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[8.4,3.78],yaw:0},{model:"marquee",x:0,y:3.39,z:.286,scale:1,yaw:0},{model:"@text",x:0,y:3.846,z:.326,scale:1,yaw:0,text:"EXCLUSIVE  \xB7  \u9AD8\u5B9A\u9650\u5B9A\u4E13\u533A",w:4.73,h:.526,style:"title"},{model:"price",x:-2.1,y:.543,z:.626,scale:1,yaw:0},{model:"@text",x:-2.1,y:.779,z:.666,scale:1,yaw:0,text:"120",w:.77,h:.37,style:"price"},{model:"@art",x:-2.1,y:.946,z:.148,scale:1.39,yaw:0,id:22,align:"bottom"},{model:"@text",x:-2.1,y:2.527,z:-.289,scale:1,yaw:0,text:"\u661F\u8292\u6218\u9774",w:.759,h:.177,style:"white"},{model:"@text",x:-2.1,y:2.765,z:-.292,scale:1,yaw:0,text:"N \xB0   0 1",w:.444,h:.127,style:"white"},{model:"@spark",x:-1.835,y:1.76,z:.224,scale:.203,yaw:0},{model:"price",x:-1.05,y:.543,z:.626,scale:1,yaw:0},{model:"@text",x:-1.05,y:.779,z:.666,scale:1,yaw:0,text:"180",w:.77,h:.37,style:"price"},{model:"@art",x:-1.05,y:.946,z:.148,scale:1.026,yaw:0,id:20,align:"bottom"},{model:"@text",x:-1.05,y:2.527,z:-.289,scale:1,yaw:0,text:"\u6DB2\u6001\u661F\u6CB3",w:.759,h:.177,style:"white"},{model:"@text",x:-1.05,y:2.765,z:-.292,scale:1,yaw:0,text:"N \xB0   0 2",w:.444,h:.127,style:"white"},{model:"@spark",x:-.785,y:1.9327665110968795,z:.224,scale:.203,yaw:0},{model:"price",x:0,y:.543,z:.626,scale:1,yaw:0},{model:"@text",x:0,y:.779,z:.666,scale:1,yaw:0,text:"260",w:.77,h:.37,style:"price"},{model:"@art",x:0,y:.946,z:.148,scale:1.026,yaw:0,id:19,align:"bottom"},{model:"@text",x:0,y:2.527,z:-.289,scale:1,yaw:0,text:"\u661F\u8000\u82AD\u857E",w:.759,h:.177,style:"white"},{model:"@text",x:0,y:2.765,z:-.292,scale:1,yaw:0,text:"N \xB0   0 3",w:.444,h:.127,style:"white"},{model:"@spark",x:.265,y:1.6162075258914936,z:.224,scale:.203,yaw:0},{model:"price",x:1.05,y:.543,z:.626,scale:1,yaw:0},{model:"@text",x:1.05,y:.779,z:.666,scale:1,yaw:0,text:"180",w:.77,h:.37,style:"price"},{model:"@art",x:1.05,y:.946,z:.148,scale:1.026,yaw:0,id:21,align:"bottom"},{model:"@text",x:1.05,y:2.527,z:-.289,scale:1,yaw:0,text:"\u7C89\u94BB\u8774\u8776",w:.759,h:.177,style:"white"},{model:"@text",x:1.05,y:2.765,z:-.292,scale:1,yaw:0,text:"N \xB0   0 4",w:.444,h:.127,style:"white"},{model:"@spark",x:1.315,y:1.706911055342204,z:.224,scale:.203,yaw:0},{model:"price",x:2.1,y:.543,z:.626,scale:1,yaw:0},{model:"@text",x:2.1,y:.779,z:.666,scale:1,yaw:0,text:"120",w:.77,h:.37,style:"price"},{model:"@art",x:2.1,y:.946,z:.148,scale:1.026,yaw:0,id:23,align:"bottom"},{model:"@text",x:2.1,y:2.527,z:-.289,scale:1,yaw:0,text:"\u94BB\u77F3\u5FC3\u5305",w:.759,h:.177,style:"white"},{model:"@text",x:2.1,y:2.765,z:-.292,scale:1,yaw:0,text:"N \xB0   0 5",w:.444,h:.127,style:"white"},{model:"@spark",x:2.365,y:1.9479780668584425,z:.224,scale:.203,yaw:0},{model:"gift",x:-2.64,y:.482,z:.52,scale:.736,yaw:-17},{model:"jewel",x:-2.65,y:3.92,z:.4,scale:.348,yaw:0},{model:"@spark",x:-2.65,y:3.9,z:.54,scale:.47,yaw:0},{model:"jewel",x:-2.8,y:1.56,z:-.053,scale:.18,yaw:0},{model:"jewel",x:-2.6599999999999997,y:2,z:-.053,scale:.09,yaw:0},{model:"jewel",x:-2.8,y:2.44,z:-.053,scale:.24,yaw:0},{model:"gift",x:2.64,y:.482,z:.52,scale:.736,yaw:17},{model:"jewel",x:2.65,y:3.92,z:.4,scale:.348,yaw:0},{model:"@spark",x:2.65,y:3.9,z:.54,scale:.47,yaw:0},{model:"jewel",x:2.8,y:1.56,z:-.053,scale:.18,yaw:0},{model:"jewel",x:2.6599999999999997,y:2,z:-.053,scale:.09,yaw:0},{model:"jewel",x:2.8,y:2.44,z:-.053,scale:.24,yaw:0}]},{id:"suite",x:0,z:-15.05,yaw:0,mode:"normal",content:[{model:"carpet",x:0,y:0,z:0,scale:1,yaw:0},{model:"cloud",x:0,y:.044,z:-2.96,scale:1,yaw:0},{model:"@ao",x:0,y:.063,z:-2.96,scale:[6.83,3.35],yaw:0},{model:"ripple",x:0,y:0,z:-5.05,scale:1.29,yaw:0},{model:"pouf",x:-2.29,y:0,z:-1.82,scale:1,yaw:0},{model:"@ao",x:-2.29,y:.06,z:-1.82,scale:[2.11,2.11],yaw:0},{model:"jewel",x:-1.44,y:3.6,z:-5.12,scale:.296,yaw:0},{model:"@spark",x:-1.44,y:3.6,z:-5,scale:.45,yaw:0},{model:"pouf",x:2.29,y:0,z:-1.82,scale:1,yaw:0},{model:"@ao",x:2.29,y:.06,z:-1.82,scale:[2.11,2.11],yaw:0},{model:"jewel",x:1.44,y:3.6,z:-5.12,scale:.296,yaw:0},{model:"@spark",x:1.44,y:3.6,z:-5,scale:.45,yaw:0},{model:"@text",x:0,y:4.57,z:-5.1,scale:1,yaw:0,text:"SUGAR RACK",w:3.04,h:.57,style:"brand"}]},{id:"vip1",x:-4.86,z:-20.32,yaw:0,mode:"normal",content:[{model:"couture",x:0,y:0,z:0,scale:1,yaw:0},{model:"@ao",x:0,y:0,z:.53,scale:[6.82,2.39],yaw:0},{model:"@text",x:0,y:3.5,z:.17,scale:1,yaw:0,text:"DREAM GOWNS",w:3,h:.45,style:"white"},{model:"@text",x:0,y:3.94,z:.17,scale:1,yaw:0,text:"\u2726    V I P     /     0 1    \u2726",w:1.79,h:.18,style:"white"},{model:"hanger",x:-1.21,y:2.713,z:.726,scale:1.3,yaw:0},{model:"@art",x:-1.21,y:2.817,z:.819,scale:1.254,yaw:0,id:19,align:"top"},{model:"gift",x:-1.24,y:.61,z:.415,scale:.718,yaw:-13},{model:"hanger",x:0,y:2.713,z:.726,scale:1.3,yaw:0},{model:"@art",x:0,y:2.817,z:.819,scale:1.254,yaw:0,id:24,align:"top"},{model:"gift",x:0,y:.61,z:.415,scale:.718,yaw:0},{model:"hanger",x:1.21,y:2.713,z:.726,scale:1.3,yaw:0},{model:"@art",x:1.21,y:2.817,z:.819,scale:1.254,yaw:0,id:25,align:"top"},{model:"gift",x:1.24,y:.61,z:.415,scale:.718,yaw:13},{model:"@spark",x:-1.75,y:2.766,z:.89,scale:.5,yaw:0},{model:"@spark",x:1.212,y:1.336,z:.934,scale:.335,yaw:0}]},{id:"vip2",x:4.86,z:-20.32,yaw:0,mode:"normal",content:[{model:"couture",x:0,y:0,z:0,scale:1,yaw:0},{model:"@ao",x:0,y:0,z:.53,scale:[6.82,2.39],yaw:0},{model:"@text",x:0,y:3.5,z:.17,scale:1,yaw:0,text:"LIQUID SILVER",w:3,h:.45,style:"white"},{model:"@text",x:0,y:3.94,z:.17,scale:1,yaw:0,text:"\u2726    V I P     /     0 2    \u2726",w:1.79,h:.18,style:"white"},{model:"hanger",x:-1.21,y:2.713,z:.726,scale:1.3,yaw:0},{model:"@art",x:-1.21,y:2.817,z:.819,scale:1.254,yaw:0,id:2,align:"top"},{model:"gift",x:-1.24,y:.61,z:.415,scale:.718,yaw:-13},{model:"hanger",x:0,y:2.713,z:.726,scale:1.3,yaw:0},{model:"@art",x:0,y:2.817,z:.819,scale:1.254,yaw:0,id:26,align:"top"},{model:"gift",x:0,y:.61,z:.415,scale:.718,yaw:0},{model:"hanger",x:1.21,y:2.713,z:.726,scale:1.3,yaw:0},{model:"@art",x:1.21,y:2.817,z:.819,scale:1.254,yaw:0,id:20,align:"top"},{model:"gift",x:1.24,y:.61,z:.415,scale:.718,yaw:13},{model:"@spark",x:-1.75,y:2.766,z:.89,scale:.5,yaw:0},{model:"@spark",x:1.212,y:1.336,z:.934,scale:.335,yaw:0}]},{id:"vip3",x:-4.46,z:-15.19,yaw:69,mode:"normal",content:[{model:"couture",x:0,y:0,z:0,scale:1,yaw:0},{model:"@ao",x:0,y:0,z:.53,scale:[6.82,2.39],yaw:0},{model:"@text",x:0,y:3.5,z:.17,scale:1,yaw:0,text:"GEM CLUB",w:3,h:.45,style:"white"},{model:"@text",x:0,y:3.94,z:.17,scale:1,yaw:0,text:"\u2726    V I P     /     0 3    \u2726",w:1.79,h:.18,style:"white"},{model:"vault",x:0,y:0,z:0,scale:1,yaw:0},{model:"@art",x:-1.18,y:.614,z:.659,scale:.668,yaw:0,id:22,align:"bottom"},{model:"@art",x:0,y:.614,z:.659,scale:.668,yaw:0,id:27,align:"bottom"},{model:"@art",x:1.18,y:.614,z:.659,scale:.668,yaw:0,id:23,align:"bottom"},{model:"@art",x:-1.18,y:1.388,z:.659,scale:.668,yaw:0,id:8,align:"bottom"},{model:"@art",x:0,y:1.388,z:.659,scale:.668,yaw:0,id:11,align:"bottom"},{model:"@art",x:1.18,y:1.388,z:.659,scale:.668,yaw:0,id:9,align:"bottom"},{model:"@art",x:-1.18,y:2.162,z:.659,scale:.668,yaw:0,id:10,align:"bottom"},{model:"@art",x:0,y:2.162,z:.659,scale:.668,yaw:0,id:7,align:"bottom"},{model:"@art",x:1.18,y:2.162,z:.659,scale:.668,yaw:0,id:27,align:"bottom"},{model:"@spark",x:-1.75,y:2.766,z:.89,scale:.5,yaw:0},{model:"@spark",x:1.212,y:1.336,z:.934,scale:.335,yaw:0}]},{id:"vip4",x:4.46,z:-15.19,yaw:-69,mode:"normal",content:[{model:"couture",x:0,y:0,z:0,scale:1,yaw:0},{model:"@ao",x:0,y:0,z:.53,scale:[6.82,2.39],yaw:0},{model:"@text",x:0,y:3.5,z:.17,scale:1,yaw:0,text:"PEARL BAR",w:3,h:.45,style:"white"},{model:"@text",x:0,y:3.94,z:.17,scale:1,yaw:0,text:"\u2726    V I P     /     0 4    \u2726",w:1.79,h:.18,style:"white"},{model:"vault",x:0,y:0,z:0,scale:1,yaw:0},{model:"@art",x:-1.18,y:.614,z:.659,scale:.668,yaw:0,id:15,align:"bottom"},{model:"@art",x:0,y:.614,z:.659,scale:.668,yaw:0,id:28,align:"bottom"},{model:"@art",x:1.18,y:.614,z:.659,scale:.668,yaw:0,id:17,align:"bottom"},{model:"@art",x:-1.18,y:1.388,z:.659,scale:.668,yaw:0,id:13,align:"bottom"},{model:"@art",x:0,y:1.388,z:.659,scale:.668,yaw:0,id:18,align:"bottom"},{model:"@art",x:1.18,y:1.388,z:.659,scale:.668,yaw:0,id:16,align:"bottom"},{model:"@art",x:-1.18,y:2.162,z:.659,scale:.668,yaw:0,id:14,align:"bottom"},{model:"@art",x:0,y:2.162,z:.659,scale:.668,yaw:0,id:12,align:"bottom"},{model:"@art",x:1.18,y:2.162,z:.659,scale:.668,yaw:0,id:23,align:"bottom"},{model:"@spark",x:-1.75,y:2.766,z:.89,scale:.5,yaw:0},{model:"@spark",x:1.212,y:1.336,z:.934,scale:.335,yaw:0}]}]};var Na={hanger:{size:[.53368,.246,.13],materials:["silver","rose"],pivot:[-.006157,-.014,0]},ripple:{size:[1.83636,3.11825,.184],materials:["mirror","silver","lit"],pivot:[1e-6,.098746,0]},pouf:{size:[1.26,.669,1.22273],materials:["rose","velvet","pearl"],pivot:[0,0,-94e-6]},shelves:{size:[2.882,2.5,.584],materials:["ice","lit","rose"],pivot:[0,0,.007]},podium:{size:[2.22,.59,2.22],materials:["rose","milk","lit","pink"],pivot:[0,0,0]},halo:{size:[3.088,3.897,3.088],materials:["lit","rose","silver"],pivot:[0,.003,0]},balloon:{size:[1.50992,1.44597,.6976],materials:["silver"],pivot:[0,-.655969,0]},spark:{size:[2.104,2.104,.104],materials:["lit"],pivot:[0,-1.052,0]},label:{size:[3.48,.56,.107],materials:["rose","lit","panel"],pivot:[0,0,-.0245]},marquee:{size:[5.45,.91,.107],materials:["rose","lit","panel"],pivot:[0,0,-.0245]},price:{size:[.9,.47,.107],materials:["rose","lit","panel"],pivot:[0,0,-.0245]},hallFloor:{size:[28,.21,18],materials:["floor"],pivot:[0,-.21,0]},hallCeiling:{size:[28,.2,18],materials:["ceiling"],pivot:[0,0,0]},vipFloor:{size:[15.6,.21,11.5],materials:["marble"],pivot:[0,-.21,0]},vipCeiling:{size:[15.6,.2,11.5],materials:["ceiling"],pivot:[0,0,0]},west:{size:[15.2,6.8,.42],materials:["wall","rose","lit","milk"],pivot:[0,0,-.11]},north:{size:[9,6.8,.42],materials:["wall","rose","lit","milk"],pivot:[0,0,-.11]},south:{size:[25.2,6.8,.42],materials:["wall","rose","lit","milk"],pivot:[0,0,-.11]},diagonal:{size:[12.1758,6.8,.42],materials:["wall","rose","lit","milk"],pivot:[0,0,-.11]},far:{size:[15.6,6.8,.42],materials:["wall","rose","lit","milk"],pivot:[0,0,-.11]},corner:{size:[1.72,6.8,1.72],materials:["wall","rose","lit","milk"],pivot:[.86,0,-.86]},lintel:{size:[7.2,6.8,.32],materials:["wall"],pivot:[0,0,-.16]},portal:{size:[8.584,5.772,.484],materials:["milk","rose","lit","pink"],pivot:[0,0,.062]},pearls:{size:[8.236,5.53399,.157],materials:["pearl"],pivot:[0,.064004,.2775]},alcove:{size:[5.08,5.51,.18],materials:["pink","rose","lit","niche"],pivot:[0,0,.07]},column:{size:[.94,6.8,.94],materials:["milk","rose","pink","lit"],pivot:[0,0,0]},reed:{size:[3.564,5.85,.108],materials:["shell"],pivot:[0,0,0]},atrium:{size:[20.38,1.051,13.98],materials:["milk","lit","rose","silver"],pivot:[0,5.749,0]},spot:{size:[.28,.104,.28],materials:["rose","lit"],pivot:[0,-.014,0]},island:{size:[5,2.67,1.6],materials:["rose","lit","milk","silver"],pivot:[0,0,0]},box_glass:{size:[1.804,.574,.562],materials:["glass","lit","rose","milk"],pivot:[0,0,.004]},box_ice:{size:[1.804,.574,.562],materials:["ice","lit","rose","milk"],pivot:[0,0,.004]},box_lilac:{size:[1.804,.574,.562],materials:["lilac","lit","rose","milk"],pivot:[0,0,.004]},runway:{size:[6.64,3.72,2.51],materials:["rose","lit","milk","gold"],pivot:[0,0,0]},showcase:{size:[5.22,3.14,.232],materials:["tuft","rose","lit","gold"],pivot:[0,.48,-.434]},gift:{size:[.575,.77386,.575],materials:["glass","rose"],pivot:[0,0,0]},carpet:{size:[6.3,.057,9.6],materials:["gold","rug","champ"],pivot:[0,0,0]},cloud:{size:[4.532,1.59,1.792],materials:["rose","plum","satin","velvet"],pivot:[0,0,-.044]},couture:{size:[4.49,4.56,1.17],materials:["rose","lit","tuft","gold"],pivot:[0,0,.42]},vault:{size:[3.844,2.65,.8255],materials:["rose","glass","gold"],pivot:[0,.1,.42275]},chandelier:{size:[5.36555,3.69,5.038],materials:["gold","lit","champ","crystal"],pivot:[.005226,3.11,0]},medallion:{size:[6.952,.366,6.952],materials:["rose","lit","milk"],pivot:[0,6.554,0]},cash:{size:[4.39,1.7275,1.24],materials:["rose","milk","pearl","pink"],pivot:[0,0,0]},rope:{size:[6.756,1.17299,.396],materials:["rose","gold","plum"],pivot:[0,0,0]},pass:{size:[1.76,1.7685,.5],materials:["gold","rose","plum"],pivot:[0,0,0]},jewel:{size:[2,2,.56],materials:["rose","lit"],pivot:[0,-1,0]}};var Is=Math.PI/180,ac={x:-.26,y:.001,z:3.5,yaw:-.78/Is},fm=[-1,1].map(i=>({x:1.02*i,y:4.24,z:.04,scale:.29}));function Da(i,{model:e,x:t,y:n=0,z:s,yaw:r=0,scale:a=1}){if(i.scale.set(...Array.isArray(a)?a:[a,a,a]),i.rotation.y=r*Is,i.position.set(t,n,s),e&&!["ripple","balloon","pouf","hanger","shelves"].includes(e)){let c=new H().fromArray(Na[e].pivot);i.position.add(c.multiply(i.scale).applyQuaternion(i.quaternion))}return i}var Pr={background:"#f9ded9",environment:{type:"proceduralStudio",mapping:"PMREM",intensity:.86,resolution:[1024,512]},hemisphere:{sky:"#fff5ef",ground:"#ffddeb",intensity:1.17},directional:[{color:"#fff1e4",intensity:1.02,position:[6,9,5],target:[0,0,0]},{color:"#e6e3ff",intensity:.59,position:[-9,4,6],target:[0,0,0]},{color:"#ffd3ce",intensity:.34,position:[0,1,-9],target:[0,0,0]}],point:{parent:"champion_frame",localPosition:[0,4.55,1.2],color:"#ffdf8a",intensity:0,distance:3.4,decay:2,pulse:{phases:["podium","result"],mean:4,amplitude:1.4,radiansPerMs:1/300}},emissive:{material:"lit",color:"#fff4e9",intensity:.81}},oc=[...Yi.racks,{x:0,z:-8.25,yaw:0},Yi.exclusive].map(({x:i,z:e,yaw:t},n)=>({x:i,z:e,yaw:t,size:n===5?[7,4,.65]:n===6?[6.56,4,2.55]:[5,2.76,1.64]}));var Fh=globalThis.SR_PACK;async function xv(i,e){if(!Fh)return(await i.loadAsync("assets/models/"+e+".glb")).scene;let t=Uint8Array.fromBase64?Uint8Array.fromBase64(Fh.models[e]):new Uint8Array(await(await fetch("data:application/octet-stream;base64,"+Fh.models[e])).arrayBuffer()),n=new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"));return(await i.parseAsync(await new Response(n).arrayBuffer(),"")).scene}async function pm(i,e){performance.mark("showroom");let t=new ic,n={},s=[...Object.keys(Na),"champion_frame","official_avatar_pink"],r=Promise.all([...s.map(async z=>n[z]=await xv(t,z)),...Object.values(e.store.stock.shelves).flat().map(z=>Ha(z))]),a=362;function c(){return a=a*16807%2147483647,a/2147483647}function o(z,de,be){let W=document.createElement("canvas");W.width=z,W.height=de;let V=W.getContext("2d");be(V,z,de);let ye=new oa(W);return ye.colorSpace=Ot,ye.anisotropy=8,ye}function l(z){let[de,be]=Pr.environment.resolution,W=new Float32Array(de*be*4);for(let fe=0;fe<be;fe++)for(let D=0;D<de;D++){let ie=D/de,C=fe/be,Le=.16+.31*Math.abs(C-.5);C>.53&&(Le=.89),C>.44&&C<.5&&(Le=.018),C>.54&&C<.85&&ie*7%1<.32&&(Le=3.6),C>.22&&C<.48&&ie*11%1<.23&&(Le=1.45),(C>.68&&C<.69||C>.41&&C<.42||ie*6%1<.025)&&(Le=5);let Re=Math.sin(ie*19);W.set([Le*(1+.21*Re),Le*.91,Le*(1-.23*Re),1],4*(fe*de+D))}let V=new Vi(W,de,be,bn,Jt);V.mapping=Ts,V.needsUpdate=!0;let ye=new Er(z),pe=ye.fromEquirectangular(V).texture;return V.dispose(),ye.dispose(),pe}performance.mark("models-start");let u=new Jl({antialias:!0,powerPreference:"high-performance"});u.setSize(1920,1080),i.prepend(u.domElement);let h=new ea,d=new Xt(66,16/9,.04,65);h.background=new Ye(Pr.background),h.environment=l(u),h.environmentIntensity=Pr.environment.intensity,performance.mark("lights");let{hemisphere:f,point:m,emissive:x}=Pr;h.add(new fa(f.sky,f.ground,f.intensity));for(let{color:z,intensity:de,position:be,target:W}of Pr.directional){let V=new vs(z,de);V.position.fromArray(be),V.target.position.fromArray(W),h.add(V,V.target)}let g=o(256,256,z=>{let de=z.createRadialGradient(128,128,0,128,128,128);de.addColorStop(0,"#67344aa8"),de.addColorStop(.6,"#71304875"),de.addColorStop(1,"#a1435900"),z.fillStyle=de,z.fillRect(0,0,256,256)});function p(z,de,be,W,V,ye,pe,fe={}){let D=new Nt(new Si(be,W),new rn({map:de,transparent:!0,side:En,depthWrite:!1,...fe}));return D.position.set(V,ye,pe),z.add(D),D}function _(z,de,be,W,V,ye,pe=.56){let fe=p(z,g,V,ye,de,be+.006,W,{opacity:pe});return fe.rotation.x=-Math.PI/2,fe.renderOrder=2,fe}let E=o(256,256,z=>{let de=z.createRadialGradient(128,128,0,128,128,128);de.addColorStop(0,"#fff7f3"),de.addColorStop(.23,"#ffd4dfbb"),de.addColorStop(1,"#ff9abb00"),z.fillStyle=de,z.fillRect(0,0,256,256)}),w=o(256,256,z=>{z.globalAlpha=.12,z.drawImage(E.image,0,0),z.globalAlpha=1,z.fillStyle="white",z.beginPath(),z.moveTo(128,0);for(let[de,be]of[[256,128],[128,256],[0,128],[128,0]])z.quadraticCurveTo(128,128,de,be);z.fill(),z.beginPath(),z.moveTo(128,0),z.bezierCurveTo(136,114,142,120,246,128),z.bezierCurveTo(142,136,136,142,128,256),z.bezierCurveTo(120,142,114,136,10,128),z.bezierCurveTo(114,120,120,114,128,0),z.fill()});function T(z,de,be,W,V){let ye=new fr(new fs({map:w,depthWrite:!1,blending:Ss}));ye.position.set(de,be,W),ye.scale.setScalar(V*.8),ye.renderOrder=10,z.add(ye)}function b(z,de,be,W){let V=z.createLinearGradient(0,de,0,de+be);return W.forEach((ye,pe)=>V.addColorStop(pe/(W.length-1),ye)),V}function y(z,de,be,W,V,ye,pe){z.save(),z.translate(de,be),z.scale(W,V);let fe=z.createRadialGradient(0,0,0,0,0,1);fe.addColorStop(0,ye),fe.addColorStop(1,ye+"00"),z.globalAlpha=pe,z.fillStyle=fe,z.fillRect(-1,-1,2,2),z.restore()}let S=new Map;function I(z,de){return S.has(z)||S.set(z,de()),S.get(z)}function A(z,de,be,W){return I(W+z+de,()=>o(de>3?1024:512,Math.round((de>3?1024:512)*be/de),(V,ye,pe)=>{if(V.textAlign="center",V.textBaseline="middle",W==="price"){V.fillStyle="#963656",V.font="1000 "+pe*.536+"px Arial",V.fillText(z,ye*.613,pe*.378),V.save(),V.translate(ye*.228,pe*.33),V.scale(ye*.118,pe*.191);let ie=V.createRadialGradient(.34,-.45,.04,0,0,1);["#fffef5","#ffdfa2","#db994e","#9a501e","#ffda8a"].forEach((C,Le)=>ie.addColorStop([0,.4,.72,.91,1][Le],C)),V.fillStyle=ie,V.beginPath(),V.arc(0,0,1,0,2*Math.PI),V.fill(),V.restore(),V.fillStyle="#ce6f50",V.font="900 "+pe*.213+"px Arial, Microsoft YaHei",V.fillText("\u9650\u65F6\u5178\u85CF / LIMITED",ye*.5,pe*.826);return}let fe=W==="brand",D=W==="title";if(V.font=(fe?"italic 1000 ":D?"900 ":"bold ")+pe*.775+"px "+(fe?"Arial Black, ":"")+"Arial, Microsoft YaHei",V.translate(ye/2,pe*.532),V.scale(ye*.91/V.measureText(z).width,1),fe||D){let ie=b(V,-pe*.312,pe*.627,fe?["#bd4976","#ffc7d5","#ffc3d2","#af305c","#e7578c","#ffb6ce"]:["#98421a","#e79876","#e67972","#8e3348","#ca583e","#edaa6e"]);V.lineJoin="round",V.lineWidth=pe*.079,V.strokeStyle="#fffaf4",V.shadowColor="#7f2449",V.shadowOffsetY=pe*.06,V.shadowBlur=pe*.064,V.strokeText(z,0,0),V.shadowColor="transparent",V.fillStyle=fe?"#882948":"#994637",V.fillText(z,0,pe*.034),V.fillStyle=ie}else V.fillStyle=W==="white"?"#fffbee":"#91395a",W==="white"&&(V.shadowColor="#aa4c5a",V.shadowBlur=9,V.shadowOffsetY=6);V.fillText(z,0,0)}))}let N={};for(let z of["ceiling","wall","niche","tuft","rug","hall","vip"]){let de=z==="hall"||z==="vip",be=de?z==="vip"?1024:2048:1024;N[z]=o(be,be,(W,V,ye)=>{if(de){let pe=z==="vip";W.fillStyle=pe?"#f5dcc7":"#eacfd7",W.fillRect(0,0,V,ye),y(W,V*.5,ye*.5,V*.54,ye*.65,"#fffcf5",.84);for(let fe=0;fe<(pe?200:36e3);fe++){let D=c()*V,ie=c()*ye,C=.7+6.2*c()**4;W.fillStyle=["#b59fbb","#bc7c5b","#f3a5ac","#fff","#fff7ed","#dfb16a","#a2647c"][fe%7],W.globalAlpha=.28+c()*.58,W.beginPath();for(let Le=0;Le<5;Le++){let Re=Le*1.257;W.lineTo(D+C*Math.cos(Re)*c(),ie+1.39*C*Math.sin(Re)*c())}W.fill()}if(W.globalAlpha=1,pe){for(let fe=0;fe<340;fe++){let D=V*c(),ie=ye*c();W.beginPath(),W.moveTo(D,ie);for(let C=0;C<93;C++)D+=c()*6-1,ie+=c()*10-2,W.lineTo(D,ie);W.strokeStyle=fe%2?"#9958411c":"#ffffff62",W.lineWidth=c()*4,W.stroke()}W.translate(V/2,ye/2),W.scale(V/15.6,ye/11.5),W.rotate(.7854);for(let fe=-10;fe<=10;fe++)for(let D=-10;D<=10;D++)W.lineWidth=.009,W.strokeStyle="#d09b66",W.strokeRect(fe,D,1,1),W.fillStyle="#c88d59",W.fillRect(fe-.05,D-.05,.1,.1),(fe+D)%2===0&&(W.fillStyle="#fffcf662",W.fillRect(fe,D,1,1))}else{W.translate(V/2,ye/2),W.scale(V/28,ye/18);for(let fe of[4.83,4.88,5.04])W.beginPath(),W.ellipse(0,0,fe*1.25,fe*.906,0,0,6.29),W.lineWidth=fe===4.88?.021:.011,W.strokeStyle="#cc8f6ca1",W.stroke();for(let fe=0;fe<16;fe++){let D=fe*Math.PI/8;W.save(),W.translate(6.3*Math.cos(D),4.566*Math.sin(D)),W.rotate(-D),W.beginPath();for(let ie=0;ie<8;ie++){let C=ie%2?.037:.152;W.lineTo(C*Math.cos(ie*.7854),C*Math.sin(ie*.7854))}W.fillStyle="#c4956f",W.fill(),W.restore()}}return}if(z==="wall"||z==="niche"){W.fillStyle=b(W,0,ye,z==="wall"?["#e99fad","#fff3ee","#f2cad4","#daa4bc","#ffd8dc","#dea7bd","#b0758e"]:["#ffd6ca","#ffdfd1","#ffc0cb","#d996ae","#f3b3c3","#9c627b"]),W.fillRect(0,0,V,ye);let pe=z==="wall"?6:1;for(let fe=0;fe<pe;fe++)y(W,(fe+.5)*V/pe,ye*.289,.61*V/pe,ye*.49,"#fffdf9",.68),y(W,(fe+.5)*V/pe,ye*.946,.71*V/pe,ye*.42,"#ffebdd",.65);pe===1&&y(W,V/2,ye*.57,V*.454,ye*.53,"#fff6ef",.82)}else if(z==="ceiling"){W.fillStyle="#dba7b0",W.fillRect(0,0,V,ye),y(W,512,512,642,605,"#fff6f1",1);for(let[pe,fe]of[[365,381],[290,295],[241,232],[178,174]])W.strokeStyle="#fff9ec",W.lineWidth=8,W.shadowColor="#ffefd5",W.shadowBlur=56,W.beginPath(),W.ellipse(512,512,pe,fe,0,0,Math.PI*2),W.stroke()}else if(W.fillStyle=b(W,0,ye,z==="tuft"?["#84324a","#de8597","#edb0b0","#ad4c69"]:["#c87984","#f6bdb8","#e98fa2","#fdccbf","#cc7281"]),W.fillRect(0,0,V,ye),z==="tuft"){W.save(),W.translate(512,512),W.rotate(.7854);for(let pe=-10;pe<10;pe++)for(let fe=-10;fe<10;fe++){let D=pe*92,ie=fe*92;y(W,D+46,ie+46,58,58,"#ffe3c6",.36),W.strokeStyle="#66334244",W.lineWidth=2,W.strokeRect(D,ie,92,92),W.fillStyle="#ffdfb6",W.beginPath(),W.arc(D,ie,5,0,7),W.fill()}W.restore()}else for(let pe=0;pe<36e4;pe++)W.fillStyle=pe%2?"#fffaf01a":"#5f26351a",W.fillRect(c()*V,c()*ye,1.6,1.6)})}let G,U=[];function X(z,de,be){let W=z.geometry.clone();de&&W.translate(0,-.21,0).rotateX(Math.PI/2);let V=new La(W,{textureWidth:de?1024:384,textureHeight:de?576:256,color:de?8553090:12037300,clipBias:12e-5,multisample:0});if(de){V.rotation.x=-Math.PI/2,V.position.y=.211;let pe=V.material;pe.uniforms.stone={value:N[be]},pe.vertexShader=`varying vec2 tile;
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
 `)}else V.position.z=.012;let ye=V.onBeforeRender;V.onBeforeRender=function(...pe){if(pe[2]!==d)return;let fe=U.filter(D=>D.visible);fe.forEach(D=>D.visible=!1),ye.apply(this,pe),fe.forEach(D=>D.visible=!0)},U.push(V),z.parent.add(V),V.userData.zone=de?be:"mirror"}function Y(z,de,be,W){let V=z.material=z.material.clone(),ye=V.name,pe=ye==="floor"||ye==="marble",fe=Na[de].size;if(ye==="mirror"){X(z,!1);return}if(pe||["wall","niche","tuft","ceiling","rug"].includes(ye)){let D=z.geometry.attributes.position,ie=[],C=pe||["ceiling","rug"].includes(ye);for(let Re=0;Re<D.count;Re++){let Ze=D.getX(Re),me=D.getY(Re),it=D.getZ(Re);ie.push(Ze/fe[0]+.5,C?.5-it/fe[2]:me/fe[1])}z.geometry.setAttribute("uv",new kt(ie,2));let Le=pe?ye==="floor"?"hall":"vip":ye;z.material=new rn({map:N[Le]}),pe&&X(z,!0,Le);return}ye===x.material&&(V.emissive.set(x.color),V.emissiveIntensity=x.intensity),V.metalness>.5?(V.envMap=h.environment,V.envMapIntensity=.71,V.roughness=ye==="silver"?.062:.127,ye==="rose"&&V.color.set("#e7a07b")):(V.envMap=h.environment,V.envMapIntensity=.192),be&&(V.color.set(be),V.roughness=.122),ye==="crystal"&&(V.metalness=.78,V.roughness=.07,V.envMapIntensity=.84,V.emissive.set("#886353"),V.flatShading=!0),["glass","ice","lilac"].includes(ye)&&(V.color.set({glass:"#ff70ae",ice:"#56dfdc",lilac:"#a77df7"}[ye]),V.transparent=!0,V.opacity=.405,V.depthWrite=!1,V.roughness=.089,V.metalness=.18,V.side=an,z.renderOrder=5,V.onBeforeCompile=D=>{D.fragmentShader=D.fragmentShader.replace("#include <opaque_fragment>",`
 float rim=pow(1.0-abs(dot(normal,normalize(vViewPosition))),2.4);
 diffuseColor.a+=rim*.47;
 outgoingLight+=rim*vec3(.96,.85,.97);
 #include <opaque_fragment>
 `)})}function ee(z,de){return I("card"+z,()=>o(256,320,(be,W,V)=>{be.beginPath(),be.roundRect(4,4,W-8,V-8,24),be.fillStyle="#fff5f8",be.fill(),be.strokeStyle="#f3a7b8",be.lineWidth=6,be.stroke(),be.drawImage(de,7,54,242,242),be.fillStyle="#ce5a77",be.font="italic 900 23px Arial",be.fillText("\u2726   SUGAR RACK",28,40)}))}performance.mark("walls"),await r,performance.mark("models");let Z=[],ae=[],j=Yi.groups.find(z=>z.id==="exclusive").content.filter(z=>z.model==="@art").map(z=>z.x),B,P;for(let z of Yi.groups){let de=z.id.startsWith("island"),be=z.id.startsWith("vip"),W=de?Pt[Number(z.id.slice(-1))-1]:be?"vip_lounge":z.id.startsWith("shopwall")?"shoes_box":null,V=be&&["vip2","vip4"].includes(z.id)?3:0,ye=0,pe=Da(new Tn,z);h.add(pe),pe.name=z.id;for(let fe of z.content){let{model:D,x:ie,y:C,z:Le,scale:Re,yaw:Ze,id:me,align:it,text:Ne,w:Ge,h:R,style:v,tint:q}=fe,ge=Ze*Is;if(D==="@ao"){_(pe,ie,C,Le,...Re,1.03);continue}if(D==="@spark"){T(pe,ie,C,Le,Re);continue}if(D==="@text"){de&&/[\u4e00-\u9fff]/.test(Ne)&&(Ne=gn[Pt.indexOf(W)]),de&&/^[A-Z]/.test(Ne)&&(Ne=["TOPS & OUTERWEAR","DRESSES & SKIRTS","BOTTOMS","SHOES","BAGS & BEAUTY"][Pt.indexOf(W)]),Ne==="SHOE CLUB"&&(Ne="SHOES  \xB7  "+gn[3]),z.id==="access"&&(Ne=Ne.startsWith("VIP")?gn[5]:"\u9650\u5B9A\u5355\u54C1  \xB7  \u7559\u8D27\u9501\u5355\u7279\u6743"),Ne.startsWith("EXCLUSIVE")&&(Ne="EXCLUSIVE  \xB7  "+gn[6]),Ne.startsWith("VIP LOUNGE")&&(Ne="VIP LOUNGE  \xB7  "+gn[5]);let ve=z.id==="exclusive"?j.indexOf(ie):-1,Se=ve>=0&&(v==="price"||v==="white"&&!Ne.startsWith("N \xB0")),re=p(pe,A(Se?"\u2014":Ne,Ge,R,v),Ge,R,ie,C,Le);if(Se&&ae.push({p:re,w:Ge,h:R,style:v,i:ve}),re.rotation.y=ge,re.renderOrder=7,Ne==="08 : 12"&&(G=re),["brand","title","white"].includes(v)){let oe=p(pe,E,Ge*1.27,R*2.75,ie,C,Le-.007,{opacity:.23,blending:Ss});oe.rotation.y=ge,oe.renderOrder=3}continue}if(D==="@card"){let ve=p(pe,g,.396,.499,ie,C,Le,{alphaTest:.42,depthWrite:!0,transparent:!1,side:an});ve.rotation.set(-.239,ge,(c()-.5)*.44,"YXZ"),Z.push({p:ve,station:W,cardSlot:!0,i:ye++%10});continue}if(D==="@art"){let ve=p(pe,g,Re,Re,ie,C,Le,{alphaTest:.29,depthWrite:!0,transparent:!1,side:z.id.startsWith("island")?En:an});ve.rotation.y=ge;let Se={p:ve,station:W,i:de?V++:V++%6,y:C,s:Re,align:it,id:me,paid:z.id==="exclusive"};(W||Se.paid)&&Z.push(Se);let re=z.id==="exclusive"?-.313:z.id.startsWith("vip")?.092:null;if(re!=null){let oe=p(pe,g,Re*1.31,Re*1.31,ie+.024,ve.position.y-.052,re,{color:6628923,opacity:.19});oe.renderOrder=2,Se.q=oe,(z.id==="exclusive"||["vip3","vip4"].includes(z.id))&&_(pe,ie,C-.012,Le,Re*.96,.542,.99)}continue}let ue=Da(n[D].clone(),fe);ue.name=D,pe.add(ue),D==="rope"&&(B=ue),D==="carpet"&&(P=ue.getObjectByName("rug"));for(let ve of[...ue.children])Y(ve,D,q,Re);if(D==="cloud"&&(_(pe,0,C+.016,Le,6.08,2.6,1),_(pe,0,C+.019,Le+.2,5.4,2.2,1)),(D==="column"||D==="gift")&&_(pe,ie,C,Le,1.45,1.45,.66),D==="spot"||D==="jewel"){let ve=new fr(new fs({map:E,depthWrite:!1,opacity:.36,blending:Ss}));ve.scale.setScalar(D==="spot"?1.01:Re*3),ve.position.set(ie,C-.06,Le+.104),pe.add(ve)}}}performance.mark("displays");let $=Da(n.champion_frame,nc);$.name="champion_frame";for(let z of fm){let de=Da(n.spark.clone(),z);de.name="spark",$.add(de)}h.add($),$.traverse(z=>{z.isMesh&&(z.material.envMapIntensity=.7)}),_($,0,0,0,4.6,2,.96);let ne=p($,null,2.358,2.51,0,2.477,.346),k=p($,null,2.17,.31,0,.876,.437);async function he({name:z,ids:de,board:be}={name:"\u6843\u6843\u9171",ids:["g03","g04","g07","g10","g15","g18"]}){let W=de.filter(fe=>e.catalog.allItems.has(fe)),V=await Promise.all(W.map(fe=>Ha(fe))),ye=new Map(W.map((fe,D)=>[fe,V[D]]));function pe(fe,D){var ie;(ie=fe.material.map)==null||ie.dispose(),fe.material.map=D,fe.material.needsUpdate=!0}pe(ne,o(1080,1150,(fe,D,ie)=>{if(be)return ld(fe,D,ie,be,ye);fe.scale(1.44,1.4375),D=750,ie=800,fe.fillStyle="#ffede0",fe.fillRect(0,0,D,ie),fe.strokeStyle="#eaa879",fe.lineWidth=8,fe.setLineDash([13,9]),fe.strokeRect(11,11,D-22,ie-22),fe.fillStyle="#ae385b",fe.textAlign="center",fe.font="900 64px Microsoft YaHei",fe.fillText("\u2726 \u4E0A\u8F6E\u51A0\u519B \u2726",375,95),fe.shadowColor="#6e224a55",fe.shadowBlur=10,fe.shadowOffsetY=10;let C=[[370,275,405],[370,480,416],[383,661,223],[600,499,224],[140,239,203],[150,532,249]];V.forEach((Le,Re)=>{let[Ze,me,it]=C[Re];fe.drawImage(Le,Ze-it/2,me-it/2,it,it)})})),pe(k,A("\u2605  "+z+"  \u2605",2.17,.31,"white"))}for(let z of h.children.filter(de=>de.isGroup&&de!==$)){if(z.name==="access")continue;let de=new Map;z.traverse(W=>{if(!W.isMesh||!W.material.isMeshStandardMaterial||W.material.transparent||W.material.name==="mirror")return;let V=W.geometry.uuid+W.material.color.getHex();de.has(V)||de.set(V,[]),de.get(V).push(W)}),z.updateWorldMatrix(!0,!0);let be=z.matrixWorld.clone().invert();for(let W of de.values()){if(W.length<2)continue;let V=new ps(W[0].geometry,W[0].material,W.length);W.forEach((ye,pe)=>{V.setMatrixAt(pe,new et().multiplyMatrices(be,ye.matrixWorld)),ye.removeFromParent()}),z.add(V)}}let O="",Q=new Map;function ce(){var W;let z=e.store.stock.shelves,de=e.player.vip+Pt.map(V=>z[V].join(",")).join("|");if(de===O)return;O=de;let be=new Set(Object.values(z).flat());for(let[V,ye]of Q)if(!be.has(V)){Q.delete(V),ye.dispose();for(let pe of["card","silhouette"])(W=S.get(pe+V))==null||W.dispose(),S.delete(pe+V)}for(let V of new Set(ae.map(ye=>ye.p.material.map))){for(let[ye,pe]of S)pe===V&&S.delete(ye);V.dispose()}for(let{p:V,w:ye,h:pe,style:fe,i:D}of ae){let ie=e.catalog.items.get(z.paid_corner[D]);if(V.visible=!!ie,!ie)continue;let C=ie.name.length>5?ie.subCategory:ie.name;V.material.map=A(fe==="price"?String(e.commerce.price(ie)):C,ye,pe,fe)}for(let V of Z){let{p:ye,q:pe,station:fe,i:D,s:ie,y:C,align:Le,cardSlot:Re,paid:Ze}=V,me=z[Ze?"paid_corner":fe],it=me[fe!=null&&fe.endsWith("lounge")||Ze?D:D%me.length];it&&V.current===it&&ye.visible||(V.current=it,ye.visible=!1,pe&&(pe.visible=!1),it&&Ha(it).then(Ne=>{if(V.current!==it)return;if(!Q.has(it)){let q=new zt(Ne);q.colorSpace=Ot,q.needsUpdate=!0,Q.set(it,q)}if(ye.visible=!0,ye.material.map=Re?ee(it,Ne):Q.get(it),Re)return;let[,Ge,,R]=e.catalog.items.get(it).thumbBounds??[0,0,256,256],v=Le==="top"?Ge:Ge+R;ye.position.y=C+ie*(v/256-.5),pe&&(pe.visible=!0,pe.position.y=ye.position.y-.052,pe.material.map=I("silhouette"+it,()=>o(256,256,q=>{q.filter="blur(11px)",q.drawImage(Ne,32,32,192,192)})))}))}}let Te="",Oe=new xs(m.color,m.intensity,m.distance,m.decay);Oe.position.fromArray(m.localPosition),$.add(Oe);function we(z,de){let be=m.pulse;if(Oe.intensity=be.phases.includes(e.phase)?be.mean+Math.sin(performance.now()*be.radiansPerMs)*be.amplitude:m.intensity,ce(),z!==Te){let V=G.material;Te&&(S.delete("brand"+Te+1.49),V.map.dispose()),V.map=A(z,1.49,.36,"brand"),Te=z}B&&(B.visible=!de);let W=d.position.z<-8.9?"vip":"hall";for(let V of U)V.visible=V.userData.zone===W||V.userData.zone==="mirror"&&d.position.distanceTo(V.getWorldPosition(new H))<7;u.render(h,d)}let je=new bs(new H,new H(0,-1,0),0,.2);function Be(z,de){var be;return!P||de>-10?.001:(je.ray.origin.set(z,.2,de),((be=je.intersectObject(P,!1)[0])==null?void 0:be.point.y)??.001)}return{camera:d,scene:h,renderer:u,paint:o,render:we,shadow:_,displayChampion:he,board:ne,rope:B,frame:$,floorHeight:Be,avatar:n.official_avatar_pink}}async function Bh(i,e,t){let n=await pm(i,e),{camera:s,scene:r,renderer:a}=n,c=a.domElement;await n.displayChampion(e.player.champion);let o=im(Yi),l={x:ac.x,z:ac.z,angle:ac.yaw*Is,walk:0},u=rm(n),h=nm(),d=oc.map(({x:B,z:P,yaw:$,size:ne})=>{let k=new Nt(new Wi(...ne));return k.position.set(B,ne[1]/2,P),k.rotation.y=$*Math.PI/180,k.updateMatrixWorld(),k}),f=new bs,m=new un(new H(0,1,0),0),x=new Set,g=()=>["lobby","vote"].includes(e.phase)&&!e.station&&!e.modal,p=0,_=.073,E,w=-1,T=[],b=0,y=0,S=new Nt(new ua(.24,.285,44),new rn({color:14174841}));S.rotation.x=-Math.PI/2,r.add(S);let I=n.paint(512,512,B=>{let P=B.createRadialGradient(256,256,0,256,256,256);for(let[$,ne]of[[0,"#ffafb33a"],[.62,"#ffd09466"],[.76,"#ff91b2d0"],[.8,"#fffcd9"],[.819,"#ffc65d"],[.84,"#ffe9b177"],[1,"#ff779300"]])P.addColorStop($,ne);B.fillStyle=P,B.fillRect(0,0,512,512)}),A=new Nt(new Si(1,1),new rn({map:I,transparent:!0,depthWrite:!1}));r.add(A),A.renderOrder=5,addEventListener("keydown",B=>{!g()||B.ctrlKey||B.altKey||B.metaKey||["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(B.code)&&(B.preventDefault(),x.add(B.code),w=-1,T=[])}),addEventListener("keyup",B=>x.delete(B.code)),addEventListener("blur",()=>{x.clear(),E=null}),c.oncontextmenu=B=>B.preventDefault();function N(B){let P=c.getBoundingClientRect();f.setFromCamera({x:2*(B.clientX-P.left)/P.width-1,y:1-2*(B.clientY-P.top)/P.height},s);let $=f.intersectObjects(d,!1)[0];return $?d.indexOf($.object):-1}c.onpointerdown=B=>{!g()||!B.isPrimary||![0,2].includes(B.button)||(E={id:B.pointerId,x:B.clientX,y:B.clientY,rotating:B.button===2},c.setPointerCapture(B.pointerId))},c.onpointermove=B=>{if(!(!g()||!B.isPrimary))if((E==null?void 0:E.id)===B.pointerId){let P=B.clientX-E.x,$=B.clientY-E.y;if(!E.rotating&&Math.hypot(P,$)<7)return;E.rotating=!0;let ne=1920/c.getBoundingClientRect().width;p-=P*ne*.004,_=Es.clamp(_+$*ne*.002,-.18,.52),E.x=B.clientX,E.y=B.clientY}else B.pointerType==="mouse"&&(c.style.cursor=N(B)>=0?"pointer":"default")},c.onlostpointercapture=c.onpointercancel=B=>{(E==null?void 0:E.id)===B.pointerId&&(E=null)},c.onpointerup=B=>{if((E==null?void 0:E.id)!==B.pointerId)return;let P=!E.rotating&&Math.hypot(B.clientX-E.x,B.clientY-E.y)<7;if(E=null,!g()||!P)return;let $=N(B);if(w=-1,$>=0){if(T=[],o.nearby(l.x,l.z)===$)return t(Pt[$]);let k=oc[$],he=k.yaw*Is,O=[];for(let Q of[1,-1])for(let ce of[0,1.6,-1.6,2.4,-2.4]){let Te=Q*(k.size[2]/2+1.15),Oe=k.x+ce*Math.cos(he)+Te*Math.sin(he),we=k.z-ce*Math.sin(he)+Te*Math.cos(he);o.nearby(Oe,we)===$&&o.clear(Oe,we,e.player.vip)&&O.push({x:Oe,z:we,d:Math.hypot(Oe-l.x,we-l.z)})}for(let Q of O.sort((ce,Te)=>ce.d-Te.d))if(T=o.route(l,Q,e.player.vip),!!T.length){w=$,S.position.set(Q.x,n.floorHeight(Q.x,Q.z)+.013,Q.z);break}return}let ne=f.ray.intersectPlane(m,new H);ne&&(T=o.route(l,{x:ne.x,z:ne.z},e.player.vip),T.length&&S.position.set(ne.x,n.floorHeight(ne.x,ne.z)+.013,ne.z))};let G=(B,P)=>Number(x.has("Key"+B)||x.has("Arrow"+P));function U(B){let P=G("D","Right")-G("A","Left"),$=G("S","Down")-G("W","Up"),ne=P*Math.cos(p)+$*Math.sin(p),k=$*Math.cos(p)-P*Math.sin(p),he=3.75;for(;T.length>1&&Math.hypot(T[0].x-l.x,T[0].z-l.z)<.13;)T.shift();T.length&&(ne=T[0].x-l.x,k=T[0].z-l.z,Math.hypot(ne,k)<.14?(T.shift(),ne=k=b=y=0):he=Math.min(he,Math.hypot(ne,k)*7));let O=Math.hypot(ne,k)||1;b+=(ne*he/O-b)*(1-Math.exp(-B*16)),y+=(k*he/O-y)*(1-Math.exp(-B*16)),o.clear(l.x+b*B,l.z,e.player.vip)?l.x+=b*B:b=0,o.clear(l.x,l.z+y*B,e.player.vip)?l.z+=y*B:y=0,l.walk=Math.hypot(b,y),l.walk>.04&&(l.angle=sm(l.angle,Math.atan2(b,y),1-Math.exp(-B*15)))}let X=new H,Y=new H,ee=3.86,Z=ee,ae;function j(B,P,$){var Te;if(g()?U(B):(x.clear(),w=-1,T=[],l.walk=b=y=0,E=null),["podium","result"].includes(e.phase)){A.visible=S.visible=!1;let Oe=e.phase==="result";u(l,0,P,!0);let we=n.frame.localToWorld(new H(0,Oe?2.38:2.63,0));s.position.copy(n.frame.localToWorld(new H(0,2.62,Oe?4.72:5.05))),s.setViewOffset(1920,1080,Oe?380:0,0,1920,1080),s.lookAt(we),n.render($,e.player.vip);return}(Te=s.view)!=null&&Te.enabled&&(s.clearViewOffset(),B=0);let ne=e.player.settings.firstPerson;ae!==ne&&(B=0,ae=ne),u(l,B,P,ne);let{x:k,z:he}=l,O=Math.sin(p),Q=Math.cos(p);if(ne)s.position.set(k,1.14,he),X.set(k-O,1.14-Math.tan(_),he-Q);else{let Oe=ee;for(let Be=.7;Be<=ee;Be+=.11){let z=k+Be*O,de=he+Be*Q;if(de>8.68||de<-20||Math.abs(z)>(de<-8.6?3.31+Math.max(0,-de-9.7)*.33:13.4)){Oe=Be-.14;break}if(Be>1.3&&!o.clear(z,de,!0)&&de>-7.95){Oe=Be-.42;break}}Z=B?Math.min(Oe,Z+(Oe-Z)*(1-Math.exp(-B*6))):Oe;let we=1-Es.smoothstep(Z,.6,ee),je=1.09+.19*Z-.44*we;X.set(k,je,he),Y.set(k+O*Z,je+Math.tan(_)*Z+3.88*we,he+Q*Z),s.position.lerp(Y,B?1-Math.exp(-B*18):1)}s.lookAt(X),s.updateMatrixWorld(),S.visible=!!T.length;let ce=o.nearby(k,he);if(A.visible=ce>=0,h(ce),w>=0&&!T.length){let Oe=w;w=-1,Oe===ce&&t(Pt[Oe])}if(ce>=0){let Oe=oc[ce],we=ce===5;A.position.set(Oe.x,.026,Oe.z),A.rotation.set(-Math.PI/2,Oe.yaw*Math.PI/180,0,"YXZ"),A.scale.set(we||ce===6?9:7.3,we?3.4:ce===6?5:3.7,1),A.material.opacity=.89+.11*Math.sin(P*4)}n.render($,e.player.vip)}return{frame:j,player:l,world:n,camera:s,nav:o,reset:()=>{E=null,l.walk=0,x.clear(),w=-1,T=[],b=y=0}}}function kh(i){let{player:e,catalog:{items:t},station:n,phase:s,store:r,ballot:a}=i,c=Pt.indexOf(n),o=se("vip",Ae("crown",46)+"<i>VIP</i>","gold vip"+(e.vip?" on":""),"\u5168\u5E97\u4E5D\u6298\u4E0E\u7559\u8D27\u7279\u6743");if(n)return`<header class="shop">
   <div class="btn topstrip">
    <div>${Ae(Ga[c],50)}${gn[c]}</div>
    <div class="remain">\u8FD8\u5269 <b>${r.stock.shelves[n].length}</b> \u4EF6</div>
    ${se("vip",Ae("crown",44)+(e.vip?"\u5DF2\u4EAB":"")+"\u5168\u5E97\u4F18\u60E0<b>10%</b>","gold discount","VIP \u7279\u6743")}
    ${se("restock",Ae("clock",43)+'<span>\u65B0\u8D27\u5230\u8D27<b data-stock></b></span><em class="btn green">'+Ae("fast",38)+"</em>","restock","\u5FEB\u8FDB\u4E0A\u65B0")}
   </div>
   <div class="wallet">${n==="paid_corner"?Qi(e,"bean"):""}${Qi(e)}${Ba("exit")}</div>
  </header>`;let l=s==="lobby",u=l?e.joined:a.participating||e.joined,h=(f,m,x,g=!1)=>se(f,Ae(x,44)+m+(g?"<u>1</u>":""),"entry"+(f==="album"?" pink":"")),d=r.stock.shelves.paid_corner;return`<header class="lobby">
  ${e.mode==="free"?se("servers",Ae("hanger",44)+"\u81EA\u7531\u6E38\u73A9\u6A21\u5F0F","pink"):se("round",Ae("clock",46)+(l?(e.mode==="pro"?"\u4E13\u4E1A\u7248 \xB7 ":"")+"\u4E0B\u4E00\u8F6E\u5C06\u5728 <b data-round></b> \u540E\u5F00\u59CB":"\u6295\u7968\u9009\u62E9\u4E3B\u9898\uFF01 <b data-round></b>"),"timer","\u67E5\u770B\u672C\u8F6E\u4E3B\u9898\u4E0E\u7A7F\u642D\u677F")}
  ${e.mode==="free"?"":se("join",u?l||!a.participating?"\u2713 \u5DF2\u62A5\u540D\u4E0B\u8F6E":"\u2713 \u5DF2\u62A5\u540D\u672C\u8F6E":"\u5DF2\u53D6\u6D88\u62A5\u540D",u?"green":"pink",u?"\u53D6\u6D88\u62A5\u540D":"\u62A5\u540D\u4E0B\u8F6E")}
  ${se("restock",Ae("sparkle",39)+"\u4E0A\u65B0 <b data-stock></b>","green")}
  ${o}${Qi(e)}${Qi(e,"bean")}${se("settings",Ae("gear",42),"settings","\u8BBE\u7F6E")}
 </header>
 <aside class="menu">${h("album","\u753B\u518C","album")}${h("gift","\u5956\u52B1","gift",e.lastDay!==ts())}${h("discover","\u56FE\u9274","discover")}${h("contest","\u6BD4\u8D5B","cup")}${h("servers","\u670D\u52A1\u5668","server")}${h("more","\u66F4\u591A","more")}</aside>
 <aside class="suggest">${d.length?se("open:paid_corner","\u672C\u671F\u9AD8\u5B9A\u63A8\u8350"+Va(t,d.slice(0,3))+'<em class="btn green">\u9884\u89C8 '+pt(i.commerce.price(t.get(d[0])),"bean",35)+"</em>","recommend"):""}
 ${h("shop","\u5546\u5E97","cart")}
 ${se("rank",Ae("cup",48)+"\u6392\u884C\u699C","ranking")}</aside>`}function mm(i,e){if(i.nodeName!==e.nodeName){i.replaceWith(e);return}if(i.nodeType===3){i.data!==e.data&&(i.data=e.data);return}for(let n of[...i.attributes])e.hasAttribute(n.name)||i.removeAttribute(n.name);for(let n of e.attributes)i.getAttribute(n.name)!==n.value&&i.setAttribute(n.name,n.value);let t=[...e.childNodes];for(;i.childNodes.length>t.length;)i.lastChild.remove();t.forEach((n,s)=>{i.childNodes[s]?mm(i.childNodes[s],n):i.append(n)})}async function _v(){var fe;performance.mark("boot");let i=new URLSearchParams(location.search).get("shot"),e=await Id(globalThis.fetch,(fe=globalThis.SR_PACK)==null?void 0:fe.catalog);od(e),performance.mark("catalog");let t=e.items,n=()=>Date.now()/1e3,s=null;if(!i)try{s=localStorage}catch{}let r=i==="live"?4988*64879:178,a=()=>(r=r*16807%2147483647)/2147483647,c=Ac(s);if(i==="live"){let D=c.read();D.starter=!0,D.owned=new Set(["sp38_08_01","sp38_08_02","sp38_09_03","sp38_07_04","sp38_06_04","sp49_02_06","sp49_09_05","rr56_10"]),c.read=()=>D}let o=kd(e,c,n(),i?a:Math.random),{store:l,commerce:u,player:h}=o,d=l.stock,f={missing:0,debug:!1},m,x=!0,g="",p="",_,E=at("#view"),w=at("#overlay"),T=at("#hud"),b=at("#debug"),y=Ud(h.settings),S=0,I={state:o,ui:f,modal:B,draw:j,open:$,pay:ne,audio:y,debugBar:Te,finish:X,practice:U},A=I.editor=md(I),N=Nd(I),G=wd(I);function U(D,ie=!1){o.ballot&&(o.sit(),o.ballot=null),o.begin(e.themes.find(C=>C.id===(D==null?void 0:D.theme))||o.lastTheme||e.themes[12]||e.themes[0],n(),!0,D==null?void 0:D.board),o.run.editing=D,o.run.contest=ie}function X(){if(o.run.practice&&o.run.board.layers.length){if(!o.run.editing&&h.album.length>=za(h))return B("albumFull");if(!h.passes.dye)for(let Le of o.run.board.layers)Le.hue=0;Oe.saveLook()}let{practice:D,contest:ie,board:C}=o.run;o.submit(n()),D&&(ie&&C.layers.length?G.handlers.submitEntry(0):B(ie?"contest":"album"))}let Y=()=>d.shelves[o.station];function ee(D){let ie=Yn(Math.max(0,Math.ceil(d.next-D))),C=Math.max(0,Math.ceil(o.end-D)),Le=ie+C;if(Le!==g){for(let Re of T.querySelectorAll("[data-stock]"))Re.textContent=ie;for(let Re of document.querySelectorAll("#hud [data-round],#view [data-round]"))Re.textContent=Yn(C);g=Le}return ie}let Z;function ae(){g="",ee(n()),clearInterval(Z);let D=G.dialog(o.modal)??N.dialog(o.modal)??vd(o,f);if(!D){w.firstChild&&w.replaceChildren();return}let ie=document.createElement("template");ie.innerHTML=D;let C=ie.content.firstElementChild;w.firstElementChild?mm(w.firstElementChild,C):w.append(C);let Le=w.querySelector("[data-count]"),Re=w.querySelector(".countdown div"),Ze=w.querySelector("[data-stock]"),me=w.querySelectorAll("[data-online]"),it=w.querySelectorAll("[data-deadline],[data-votes]");if(Le||Ze||me.length||it.length){let Ne=()=>{let Ge=n(),R=Math.max(0,Math.ceil(o.end-Ge));Le&&(Le.textContent="\u56DE\u5408\u5C06\u5728 "+R+" \u79D2\u540E\u5F00\u59CB"),Re&&(Re.style.width=Math.max(0,(o.end-Ge)/Qa*100)+"%"),Ze&&(Ze.textContent=Yn(Math.max(0,Math.ceil(d.next-Ge))));for(let v of me){let q=+v.dataset.online;v.textContent=Yn(Math.floor(o.session.seconds))+" / "+Yn(q);let ge=v.parentElement.parentElement.querySelector("button");o.session.seconds>=q&&ge.textContent==="\u8FDB\u884C\u4E2D"&&(ge.textContent="\u9886\u53D6",ge.classList.add("green"))}G.update(it)};Ne(),Z=setInterval(Ne,1e3)}}function j(){var Le;let D=o.station;if(!D&&o.run){p="",at("#nearby").hidden=!0,T.innerHTML="";let Re='<div class="confetti">'+Array.from({length:30},(Ze,me)=>'<i style="left:'+me*83%59+"%;top:"+me*61%97+"%;font-size:"+(20+me%5*6)+"px;animation-delay:-"+me*.37+'s">\u2726</i>').join("")+"</div>";E.innerHTML=o.phase==="edit"?A.render():o.phase==="review"?xd(o):Re+(o.phase==="result"?_d(o):'<div class="championSpark">\u{1F3C6}\u3000\u606D\u559C '+rt(h.champion.name)+" \u83B7\u5F97\u51A0\u519B\uFF01</div>"),ae();return}let ie=E.firstElementChild,C=Ad(o);if(D&&D===p&&ie){let Re=document.createElement("template");Re.innerHTML=C;let Ze=Re.content.firstElementChild,me=ie.querySelectorAll(".piece"),it=ie.querySelector(".boxes,.rack")&&me.length===Ze.querySelectorAll(".piece").length&&[...me].every((Ne,Ge)=>Ze.querySelectorAll(".piece")[Ge].dataset.do===Ne.dataset.do);ie.className=Ze.className,it?(Ze.querySelectorAll(".piece").forEach((Ne,Ge)=>{let R=Ne.querySelector("img").getAttribute("src"),v=me[Ge].querySelector("img");v.getAttribute("src")!==R&&(v.src=R),me[Ge].className=Ne.className,me[Ge].style.cssText=Ne.style.cssText}),(Le=ie.querySelector(".tag"))==null||Le.remove(),Ze.querySelector(".tag")&&ie.append(Ze.querySelector(".tag"))):ie.replaceChildren(...Ze.childNodes)}else E.innerHTML=C;p=D,at("#nearby").hidden=!!D,T.innerHTML=kh(o)+(o.phase==="edit"?A.mini():""),ae()}function B(D){o.modal=D,ae()}function P(){o.selected=["vip_lounge","dresses_rack","paid_corner"].includes(o.station)?Y()[0]??null:null}function $(D,ie){var C;if(D==="vip_lounge"&&!h.vip){f.vipTarget=ie?{k:D,id:ie}:null,B("vip");return}m==null||m.reset(),D&&y.fx(D==="shoes_box"?"lid":"cloth"),o.station=D,o.modal=null,P(),ie&&((C=Y())!=null&&C.includes(ie))&&(o.selected=ie),j()}function ne(D,ie){let C=D();return C.error==="bean"?(f.back=o.modal,f.gap=C.missing,B("bean"),!1):k(C,ie)}function k(D,ie){return D.error?(D.error==="cash"?(f.missing=D.missing,B("cash")):D.error==="vip"?B("vip"):ut("\u8BE5\u5355\u54C1\u6216\u6743\u76CA\u5DF2\u9886\u53D6"),!1):(ie==null||ie(D),!0)}function he(D=!1){let ie=t.get(o.selected);if(!ie)return;let C=o.station;ne(()=>u.trade(C,ie,D),Le=>{if(D)ut(Le.held?"\u5DF2\u9501\u5355\uFF0C\u4FDD\u7559\u5230\u4E0B\u6B21\u4E0A\u65B0":"\u5DF2\u53D6\u6D88\u7559\u8D27");else{y.fx("buy"),o.session.buys++,o.phase==="edit"&&(o.run.purchased=ie.id),P();let Re="\u2212"+pt(Le.amount,Le.unit,37)+"\u3000"+rt(ie.name)+" \u5DF2\u5165\u6A71";if(x?_=Re:ut(Re),o.phase==="edit")return A.handlers.returnBoard()}j()})}function O(){let D=o.ballot;if(!D||o.modal!=="vote")return;let ie=D.votes.indexOf(Math.max(...D.votes));document.querySelectorAll(".theme").forEach((C,Le)=>{C.querySelector("em").innerText=D.votes[Le],C.querySelector(".leader").hidden=Le!==ie,C.classList.toggle("voted",Le===D.choice)})}o.onBoard=D=>{window.dispatchEvent(new CustomEvent("sugar:board",{detail:{theme:D,wardrobe:[...h.owned]}}))},o.onChange=D=>{if(D==="phase"){f.vipTarget=null,o.phase==="edit"&&A.reset(),S=0,o.phase==="podium"&&y.fx("cheer"),x||(m==null||m.reset(),at("#feedback").innerHTML="",at("#feedback").className="",j(),Te());return}if(!x){if(D==="vote")return O();if(D==="stock"){if(P(),ut("\u5168\u5E97\u65B0\u8D27\u5DF2\u5230"),o.phase==="edit"&&!o.station){A.refresh();return}(!o.run||o.station)&&j();return}if(D==="champion"){m==null||m.world.displayChampion(h.champion);return}if(D==="start"&&(m==null||m.reset(),o.modal==="vote"))return j();T.innerHTML=kh(o),g="",D!=="finish"&&ae()}};function Q(){var D;if(h.mode==="free")return B("servers");(D=o.ballot)!=null&&D.participating?o.sit():(h.joined=!h.joined,h.joined&&!o.ballot&&(o.end=n()+di),o.save(),j()),ut(h.joined?"\u2713 \u5DF2\u62A5\u540D\u4E0B\u8F6E":"\u5DF2\u53D6\u6D88\u62A5\u540D\uFF0C\u53EF\u7EE7\u7EED\u901B\u5E97")}function ce(D){o.modal=null,P(),j(),ut(D?"\u672C\u67DC\u65B0\u8D27\u5DF2\u5230":"\u5168\u5E97\u65B0\u8D27\u5DF2\u5230")}function Te(){b.innerHTML=new URLSearchParams(location.search).get("dev")==="1"?'<button data-do="skip">\u8DF3\u8FC7\u672C\u9636\u6BB5</button><button data-do="refresh">\u5237\u65B0\u8D27\u67B6</button>':""}let Oe={...A.handlers,...N.handlers,...G.handlers,preview:()=>{f.preview=o.selected,B("preview")},zoom:D=>{f.zoom=+D,B("zoom")},bean:()=>{f.back=o.modal,f.gap=0,B("bean")},rate:D=>{o.rate(+D),at(".rating").innerHTML=vc(+D),y.fx("rate",+D)},emoji:D=>{Za(+D),y.fx("dye")},nextPage:()=>o.nextPage(n()),continue:()=>o.leave(n()),skip:()=>{var D;!((D=o.run)!=null&&D.practice)&&o.phase!=="result"&&(o.end=n(),o.tick(n()))},vip:()=>{f.vipTarget=null,B("vip")},exit:()=>o.phase==="edit"?Oe.returnBoard():$(null),close:()=>{if(o.modal==="bean")return B(f.back);if(o.modal==="contest"&&f.eventDetail)return G.handlers.eventBack();o.modal==="vip"&&(f.vipTarget=null),B(o.modal==="pick"&&o.ballot?"vote":null)},join:Q,toggle:Q,item:D=>{var ie;(ie=Y())!=null&&ie.includes(D)&&(o.selected=D,y.fx(o.station==="shoes_box"?"lid":"cloth"),j())},slide:D=>{let ie=Y();ie.length&&(o.selected=ie[(ie.indexOf(o.selected)+Number(D)+ie.length)%ie.length],j())},put:()=>{o.selected=null,j()},buy:()=>he(),hold:()=>he(!0),cash:()=>{f.missing=0,B("cash")},exchange:D=>ne(()=>u.exchange(D),()=>{o.modal!=="shop"&&(o.modal=null),j(),ut("\u5151\u6362\u6210\u529F\u3000\u73B0\u91D1\u5DF2\u5230\u8D26")}),activate:()=>ne(()=>u.activate(),()=>{if(y.fx("buy"),f.vipTarget){let{k:D,id:ie}=f.vipTarget;return f.vipTarget=null,$(D,ie)}j(),ut("VIP \u5DF2\u5F00\u901A\uFF0C\u5168\u5E97\u4EAB\u53D7\u4E5D\u6298")}),global:()=>ne(()=>u.refresh(n()),()=>ce()),single:()=>ne(()=>u.refresh(n(),o.station),()=>ce(!0)),open:D=>$(D),held:D=>{let ie=h.holds.get(D);ie&&$(ie.station,D)},inspect:D=>{f.id=D,B("inspect")},round:()=>{var D;return(D=o.ballot)!=null&&D.participating?B("vote"):B("servers")},board:()=>U(),vote:D=>o.choose(+D),sit:Q,boost:()=>{var D;(D=o.ballot)!=null&&D.double||ne(()=>o.boost(),()=>{j(),ut("\u672C\u8F6E\u6295\u7968\u6743\u91CD\u5DF2\u7FFB\u500D")})},pick:()=>{var D;(D=o.ballot)!=null&&D.forced||(f.pick=null,B("pick"))},select:D=>{f.pick=+D;let ie=at(".choices").scrollTop;ae(),at(".choices").scrollTop=ie},cancelPick:()=>B("vote"),confirmPick:()=>{f.pick!=null&&ne(()=>o.pick(e.themes[f.pick]),()=>{o.modal="vote",j(),ut("\u5DF2\u94A6\u70B9\u3000"+rt(o.ballot.forced.name))})},refresh:()=>{l.refresh(n()),o.save(),ce()}};Td(E,o,Oe.item),document.addEventListener("click",D=>{var Re;let ie=(Re=D.target.closest("[data-do]"))==null?void 0:Re.dataset.do;if(!ie)return;let[C,Le]=ie.split(":");["rate","emoji","item","buy"].includes(C)||y.fx("tap"),Oe[C]?Oe[C](Le):B(C)}),addEventListener("keydown",D=>{D.key==="Escape"&&(o.modal?Oe.close():o.station?Oe.exit():o.phase==="edit"&&o.run.practice&&Oe.done())});function we(){let D=t.size>=82;function ie(C,Le){d.shelves[C]=Le.map(Ni).filter(Re=>t.has(Re))}if(ie("tops_bin",D?[6,30,32,2,36,31]:[6,2,26,3,1]),i==="lobby"&&D&&ie("tops_bin",[32,2,56,6,33]),ie("paid_corner",[19,20,23,21,22]),ie("shoes_box",D?[10,27,11,8,59,9]:[9,7,11,10,8]),ie("jewelry_case",D?[14,76,70,18,17,15]:[14,15,16,18,17,13]),D&&["lookboard","lookboard_instore","voting","podium_result"].includes(i)){let C=e.themes[12],Le=i==="lookboard"?[[30,219,212,334],[4,219,524,318],[22,218,824,249,-6],[16,522,186,215,-13],[14,801,190,210,11],[13,505,422,194,-12],[75,506,815,196,-10],[10,805,788,235,9]]:[[16,166,213,216,-13],[3,481,254,326],[14,801,194,198,13],[4,471,551,377],[13,166,497,201,-12],[9,479,835,279,7],[75,165,804,177,-11],[10,821,757,228,11]];h.owned=new Set(Le.map(Ze=>Ni(Ze[0]))),h.starter=!0,h.fresh=Object.fromEntries([...h.owned].map(Ze=>[Ze,!0]));let Re={bg:0,layers:Le.map(([Ze,...me])=>$a(Ni(Ze),me))};if(o.begin(C,n()-15,!1,Re),i==="lookboard"&&(o.run.board.layers[7].hue=325,A.reset(7,!0)),i==="lookboard_instore"&&$("shoes_box",Ni(59)),i==="voting"||i==="podium_result"){o.run.board.bg=1,o.submit(n());let Ze=i==="voting"?4:6;for(let me=0;me<Ze;me++)i==="podium_result"&&me&&o.rate([0,4,3,2,4,3][me]),o.nextPage(n());i==="podium_result"?o.advance(n()+3):o.rate(5)}}if(i==="shop_vip"&&(o.modal="vip"),i==="rewards_lookbook"&&(f.reward=0,o.modal="gift"),(i==="bin"||i==="vote_theme")&&($("tops_bin",Ni(D?31:1)),i==="vote_theme")){let C=["\u521A\u521A\u5206\u624B","\u590D\u4EC7\u5973\u914D","\u5343\u79A7\u8FA3\u59B9Y2K"].map(Le=>e.themes.find(Re=>Re.name===Le));o.start(n(),C.every(Boolean)?C:e.themes.slice(0,3)),o.ballot.votes=[1,0,2],o.ballot.ai=o.ballot.ai.slice(3)}if(i==="jewelry"&&$("jewelry_case",je("jewelry_case",5)),i==="shoebox"&&$("shoes_box",Ni(D?59:7)),i==="paid_topup"){h.cash=35;let C=u.trade("tops_bin",t.get(je("tops_bin",0)));$("paid_corner"),k(C)}}function je(D,ie){return d.shelves[D][ie]}if(i&&i!=="live"&&we(),i&&(d.next=n()+551),!o.run&&h.mode!=="free"&&(o.end=n()+(o.ballot?10:di)),j(),Te(),i==="voting")for(let D=0;D<5;D++)Za(D,!0);let Be=at("#loading"),z=!o.station&&!["edit","review"].includes(o.phase);x=!1,z&&(Be.innerHTML="<b>SUGAR RACK</b><span>\u672C\u671F\u4E0A\u65B0</span><section>"+Pt.map((D,ie)=>se("open:"+D,(d.shelves[D].length?bt(t.get(d.shelves[D][0])):"")+gn[ie])).join("")+"</section><i></i>",Be.className="arrivals",await new Promise(D=>requestAnimationFrame(()=>requestAnimationFrame(D))),performance.mark("interactive"),m=await Bh(at("main"),o,$),m.frame(0,0,Yn(Math.ceil(d.next-n()))),at("#nearby").hidden=!!o.station||!!o.run),Be.remove(),_&&ut(_),!i&&!o.player.claimed&&!o.modal&&!o.station&&!o.run&&ut("\u8F7B\u70B9\u5730\u9762\u79FB\u52A8\u3000\xB7\u3000\u6ED1\u52A8\u8F6C\u5411\u3000\xB7\u3000\u70B9\u51FB\u8D27\u67DC\u7FFB\u627E"),i&&(d.next=n()+551,!o.run&&h.mode!=="free"&&(o.end=n()+(o.ballot?10:di)));let de=performance.now(),be=!1,W=0,V="",ye=0;function pe(D){let ie=Math.min(.065,Math.max(0,(D-de)/1e3)),C=n();document.hidden||(o.session.seconds+=Math.min(1,(D-de)/1e3)),de=D,o.tick(C),o.phase==="review"&&D>S&&!i&&(S=D+900,Za(Math.floor(Math.random()*5)));let Le=ee(C);if(!o.station&&!["edit","review"].includes(o.phase))if(m){let Re=[o.phase,h.settings.firstPerson,h.vip,d.poolMode].join("/");(!o.modal||V!==Re||D-ye>500)&&(W+=ie,m.frame(ie,W,Le),V=Re,ye=D)}else be||(be=!0,at("#nearby").hidden=!0,Bh(at("main"),o,$).then(Re=>{m=Re,at("#nearby").hidden=!!o.station||!!o.run,m.frame(0,0,Le)}));requestAnimationFrame(pe)}window.sugarRack={state:o,get lobby(){return m},open:$,audio:y,enterBoard:Oe.board,setChampion:o.champion},performance.mark("lobby-ready"),window.ready=!0,requestAnimationFrame(pe)}_v().catch(i=>{if(console.error(i),!at("#loading"))return ut("\u7ACB\u4F53\u5C55\u5385\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00");at("#loading").className="",at("#loading").innerText="\u52A0\u8F7D\u672A\u5B8C\u6210\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u8D44\u6E90\u540E\u91CD\u65B0\u6253\u5F00\u3002"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
