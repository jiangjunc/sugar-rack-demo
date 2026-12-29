(()=>{var Ln={classic:{name:"\u7ECF\u5178",online:8,seconds:240,limit:15,rate:1,icon:"crown",desc:"4 \u5206\u949F\u4E3B\u9898\u642D\u914D\uFF0C\u5B8C\u6210\u540E\u4E92\u8BC4 1 \u81F3 5 \u661F\uFF0C\u8D62\u53D6\u65F6\u5C1A\u73B0\u91D1\u3002"},pro:{name:"\u4E13\u4E1A\u7248",online:7152,seconds:360,limit:20,rate:1.5,icon:"cup",desc:"6 \u5206\u949F\u642D\u914D\u56DE\u5408\uFF0C1.5\xD7 \u73B0\u91D1\u5956\u52B1\uFF0C\u6BCF\u5957\u9020\u578B\u6700\u591A 20 \u4EF6\u3002"},free:{name:"\u81EA\u7531\u6E38\u73A9",online:1376,seconds:1/0,limit:15,rate:1,icon:"hanger",desc:"\u65E0\u56DE\u5408\u3001\u65E0\u5012\u8BA1\u65F6\uFF0C\u968F\u5FC3\u901B\u5E97\u6DD8\u8D27\uFF0C\u5728\u753B\u518C\u4E2D\u521B\u4F5C\u9020\u578B\u3002"}},gi=i=>1+Math.floor(i.xp/250),Pc=i=>i.passes.large?30:Ln[i.mode].limit,oa=i=>5+(i.vip?5:0)+(i.slots||0),aa=100;var $e=(i,e="none",t="2.5")=>'<path d="'+i+'" fill="'+e+'" stroke-width="'+t+'"/>',It=(i,e,t,n="none",s=2.5)=>'<circle cx="'+i+'" cy="'+e+'" r="'+t+'" fill="'+n+'" stroke-width="'+s+'"/>',bt=(i,e,t,n,s,r)=>'<rect x="'+i+'" y="'+e+'" width="'+t+'" height="'+n+'" rx="'+s+'" fill="'+r+'"/>',e0=i=>'<g transform="translate(48 0) scale(-1 1)">'+i+"</g>",$t="#ffcb67",Et="#fff8e8",en="#ffadb9",Wn="#df768a",Ad="#99bdd8",os="#542d25",t0=$e("M24 12l3 8 9 1-7 6 2 9-7-5-8 5 2-9-7-6 9-1Z",Et,1.8),Ed=$e("M20 5 5 19l15 11v-7c14-1 18 10 4 12-8 0-7 8 0 8 23 0 27-30-4-29Z",Et),n0=$e("M14 22V14a10 10 0 0 1 20 0v8h-6v-8a4 4 0 0 0-8 0v8Z",$t),Rd=bt(19,6,21,20,4,Wn)+bt(12,13,21,20,4,en)+bt(5,20,21,20,4,Et)+$e("m33 31 1 5m4-6 4 4m-5 5 5 2","none",2.2),Cd=i=>(i?bt(6,3,36,15,5,$t)+bt(10,6,28,10,3,"#833838")+It(15,18,6,Et)+It(32,18,6,Et):$e("M4 22v-6q0-10 10-10h20q10 0 10 10v6Z","#ed9171"))+bt(4,21,40,21,4,"#c9644a")+bt(9,i?20:7,6,34,2,$t)+bt(33,i?20:7,6,34,2,$t)+bt(3,20,42,6,2,$t)+bt(18,20,12,13,3,Et)+It(24,26,2,os),i0=$e("M18 13c0-10 15-9 13 0-1 5-7 3-7 10","none",3)+$e("M22 20 4 34q-4 6 4 6h32q8 0 4-6L26 20Z M13 34h22L24 26Z",Et),s0=$e("M13 23C12 1 35 1 35 23h-5c-1-16-11-16-12 0Z",$t)+$e("M10 21q13 6 28 0l6 14q1 8-7 8H11q-8 0-7-8Z",Wn)+It(13,23,3,$t)+It(35,23,3,$t),r0=It(24,24,21,"#ebb356")+It(24,22,19,"#ffdf7a")+It(24,22,15,"#ffca4a",1.4)+t0,nb=It(24,24,11,"#bee886"),o0=$e("M24 42C-13 17 10-5 24 12 38-5 61 17 24 42Z",Et,3),a0=bt(7,18,34,24,4,en)+bt(4,14,40,9,3,Wn)+$e("M20 14h8v28h-8z",$t)+$e("M24 14C-1 13 14-7 24 14c10-21 25-1 0 0Z",$t),l0={cash:'<g transform="rotate(-11 24 24)"><rect x="4" y="13" width="40" height="26" rx="4" fill="#66b678"/><rect x="4" y="9" width="40" height="25" rx="4" fill="#a2e593"/><path d="M9 18q4 0 4-4h22q0 4 4 4v7q-4 0-4 4H13q0-4-4-4Z" fill="#72c87c" stroke-width="1.6"/><circle cx="24" cy="21.5" r="8" fill="#fff1aa"/><path d="M26 18h-3a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-4m3-10v12" stroke-width="1.6"/></g>',crown:'<path d="M5 15l12 7 7-15 7 15 12-7-5 21H10Z" fill="#ffcc53"/><path d="m24 19 5 7-5 6-5-6z" fill="#ff859c"/><rect x="9" y="34" width="30" height="6" rx="3" fill="#ffe29a"/><g fill="#fff1b8"><circle cx="5" cy="13" r="3"/><circle cx="43" cy="13" r="3"/><circle cx="24" cy="6" r="3"/></g>',sparkle:'<path d="M5 24A17 17 0 0 1 34 12m8 12A17 17 0 0 1 13 36M34 5v8h-8m-13 30v-8h8" stroke-width="3.4"/><path d="M24 12q1 10 12 12-11 2-12 12-2-10-12-12 10-2 12-12Z" fill="#ffdf71"/>',jump:'<path d="M4 19h21V9l19 15-19 15V29H4Z" fill="#fff2c1"/>',album:'<rect x="7" y="5" width="34" height="39" rx="5" fill="#ffe9b6"/><rect x="7" y="4" width="34" height="36" rx="5" fill="#ffabc0"/><path d="M13 5v34"/><path d="m28 10 3 8 8 1-6 6 1 8-7-4-7 4 2-8-6-6 8-1Z" fill="#fff4c9" stroke-width="2"/><path d="M4 14h6M4 29h6" stroke-width="4"/>',discover:'<path d="m29 31 12 12" stroke-width="9"/><path d="m29 31 12 12" stroke="#ff9ba4" stroke-width="4.5"/><circle cx="20" cy="20" r="16" fill="#ffd477"/><circle cx="20" cy="20" r="12" fill="#b8e6fa" stroke-width="2"/><path d="M20 11q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9Z" fill="white" stroke-width="1.6"/>',more:["#ffabb2","#ffd678","#b6df9f","#c7baf3"].map((i,e)=>'<rect x="'+(5+21*(e%2))+'" y="'+(5+21*(e>>1))+'" width="17" height="17" rx="6" fill="'+i+'"/>').join(""),cart:'<path d="M10 11h35l-5 19H15Z" fill="#ffaabe"/><path d="M3 5h6l7 30h24M21 17l1 7m7-7v7m8-7-1 7"/><circle cx="19" cy="40" r="4" fill="#ffe486"/><circle cx="36" cy="40" r="4" fill="#ffe486"/>',cup:'<path d="M13 10H3q0 16 14 16m18-16h10q0 16-14 16M21 26h6v13h-6z" fill="#ffda77"/><path d="M10 5h28q-1 26-14 26T10 5Z" fill="#ffce5e"/><path d="m24 9 2 5 6 1-4 4 1 6-5-3-5 3 1-6-4-4 6-1Z" fill="#fff4cc" stroke-width="1.6"/><rect x="12" y="37" width="24" height="7" rx="3" fill="#efa286"/>',fast:$e("M5 8l18 14V8l19 16-19 16V26L5 40Z",Et,3),arrow:$e("M5 19h19V8Q24 3 29 7L45 22Q47 24 45 26L29 41Q24 45 24 40V29H5Q2 29 2 24T5 19Z",Et,3),close:$e("M9 16Q2 9 11 5Q15 3 19 8L24 14 31 7Q37 1 43 9Q46 13 40 19L34 24 41 31Q47 37 39 43Q34 46 29 40L24 34 17 41Q11 47 5 39Q2 34 8 29L14 24Z",Et,3),undo:Ed,redo:e0(Ed),plane:$e("M3 18 45 4 30 42l-9-12-8 6-1-11Z",en)+$e("M3 18 45 4 12 25Z",Et)+$e("M12 25 45 4 21 30l-8 6Z","#dea0a3"),info:It(24,24,20,Et,3.2)+It(24,14,2.9,os,1)+bt(21.5,21,5,14,1.7,os),clock:$e("m13 38-3 6m25-6 3 6M24 9V4m-4 0h8","none",3)+It(11,11,7,en)+It(37,11,7,en)+It(24,25,17,en)+It(24,25,13.4,Et,1.5)+$e("M24 16v9l-4 5m11-12 1-1m-16 1-1-1m9 18v1m9-11h1m-20 0h1"),token:$e("M24 3 43 14v20L24 45 5 34V14Z","#abdc72",3)+$e("M24 13 34 19v11l-10 6-10-6V19Z","#527033"),back:Rd,front:'<g transform="translate(0 48) scale(1 -1)">'+Rd+"</g>",flip:$e("M17 11 3 24l14 13v-8h4V19h-4Z M31 11l14 13-14 13v-8h-4V19h4Z",Et)+$e("M24 3v8m0 3v5m0 10v5m0 3v8","none",2),lock:n0+bt(8,20,32,23,5,$t)+It(24,29,3,os)+$e("M24 30v6","none",4),unlock:$e("M14 22V14a10 10 0 0 1 20 0l-5 1a5 5 0 0 0-10-1v8Z",$t)+bt(8,20,32,23,5,$t)+It(24,30,3,os),trash:$e("m11 13 2 28q11 4 22 0l2-28Z",en)+$e("M18 20v15m6-15v15m6-15v15")+bt(18,4,12,7,2,Wn)+bt(7,10,34,6,2,Wn),scale:'<g stroke-dasharray="2 4">'+bt(9,9,30,30,1,"none")+"</g>"+[9,39].map(i=>[9,39].map(e=>It(i,e,4,"#f8e9c3",2)).join("")).join("")+$e("M16 32 32 16m-9 0h9v9m-16-2v9h9"),hanger:i0,bag:s0,heart:o0,chest:Cd(!1),chestOpen:Cd(!0),server:[5,19,33].map((i,e)=>bt(4,i,40,11,4,[en,Et,$t][e])+It(12,i+5,1.6,os)+$e("M24 "+(i+5)+"h12")).join(""),eye:$e("M2 24Q24 -5 46 24Q24 53 2 24Z",Et)+It(24,24,10,$t)+It(24,24,4,os),coin:r0,gift:a0,tee:$e("m9 4 5 1q0 23 20 0l5-1 1 14-5 12v12H13V30L8 18Z",en)+$e("M24 33C8 24 20 19 24 24c4-5 16 0 0 9Z",Wn,1.5),skirt:$e("M14 10h20l11 27q-21 9-42 0Z",Wn)+$e("m18 14-7 25m12-25-3 28m8-28 2 28m2-28 6 25","none",1.5)+bt(13,7,22,7,2,en),pants:$e("M13 4h22l4 39H26l-2-25-2 25H9Z",Ad)+$e("M13 10h22m-20 2-4 26m21-26 4 26m-12-27v5","none",1.6),dress:$e("M11 4q13 5 26 0l-4 15q-2 4 2 8l6 14q-17 5-34 0l6-14q4-4 2-8Z",Et)+$e("m15 15 18-6m-18 9 15-3m-16 9 18-2m-21 9q10 3 21 0m-21 5 23 1","none",1.6),coat:$e("M4 17 16 5h16l12 12 1 21-8 1-4-16 2 19H13l2-19-4 16-8-1Z","#f7ddcb")+$e("M17 5 24 19l7-14m-16 7 9 9 9-9m-9 9v21m3-12h5m-16 0h5","none",1.9),heel:$e("M2 36c0-5 6-7 12-8l22-21q12 3 6 16l-2 17h-4l-1-15q-7 0-12 14H4Z",Wn)+$e("M13 28 36 7 22 28Z",Et,1.7),ring:It(15,23,13,$t)+It(15,23,8,Et,1.8)+It(31,28,13,$t)+It(31,28,8,Et,1.8)+$e("m11 7 5-5 5 5-5 5Zm17 4 6-5 5 5-5 6Z",Et,1.8),glasses:$e("M3 17q9-4 18 0h6q9-4 18 0l-6 14q-7 9-12-2l-2-6h-2l-3 6q-6 11-12 2Z","#7c525d")+$e("M8 19h7m16 0h7","none",2).replace('fill="none"','style="stroke:white" fill="none"'),lip:'<g transform="rotate(15 24 24)">'+$e("M17 20V9q0-6 14-7v18Z",Wn)+bt(15,17,18,15,2,$t)+bt(14,29,20,14,2,Wn)+$e("M17 14h14m-16 9h18")+"</g>",board:bt(6,6,36,38,5,"#efa18f")+bt(10,9,28,31,3,Et)+bt(16,3,16,9,3,en)+$e("M15 19h18m-18 5h10m-10 6h6")+$e("M32 41c-17-10-6-19 0-12 6-7 17 2 0 12Z",Wn),shop:bt(6,15,36,28,3,Et)+bt(12,27,9,16,2,Ad)+bt(27,27,10,9,2,en)+$e("M3 16 9 5h30l6 11v3q-5 8-10 0-6 8-11 0-6 8-11 0-5 8-10 0Z",en)+$e("M16 5 13 19q6 8 11 0V5Zm15 0 4 14q5 8 10 0L38 5",Et,1.8),wardrobe:bt(6,7,36,35,4,en)+bt(10,11,28,27,3,Et)+$e("M24 11v27m-5-14v4m10-4v4M11 42v3m26-3v3M14 7q10-9 20 0",$t,3),sound:$e("M5 16h8L26 6v36L13 32H5Z",en)+$e("M32 17q6 7 0 14M37 11q12 13 0 26","none",3.5),mute:$e("M5 16h8L26 6v36L13 32H5Z",en)+$e("m32 18 11 12m0-12L32 30","none",3),gear:$e("M20 3h8l2 5 5 2 5-1 4 7-4 4v7l4 4-4 7-6-1-4 3-2 5h-8l-2-5-5-3-5 1-4-7 4-4v-7l-4-4 4-7 5 1 5-2Z",Et)+It(24,24,7,en),plus:$e("M24 8v32M8 24h32","none",6),cross:$e("M10 10l28 28m-28 0 28-28","none",6)};function Ae(i,e=38){return i==="bean"?`<span role="img" aria-label="\u91D1\u8C46" class="goldBean" style="--diameter:${e}px;width:${e}px;height:${e}px;background:
    radial-gradient(ellipse 21% 14% at 65% 23%,#fff 4%,#fffef0cb 33%,transparent 92%),
    radial-gradient(ellipse 18% 35% at 15% 40%,#fff4cfb8,transparent 70%),
    radial-gradient(ellipse 36% 15% at 45% 87%,#ffdc83b5,transparent),
    radial-gradient(circle at 61% 36%,#fff9da 2%,#ffe1a1 26%,#e7b267 48%,#b36a2c 64%,#f8c86f 73%,#884214 83%)"></span>`:i==="wheel"?'<span class="wheel" style="width:'+e+"px;height:"+e+'px"></span>':'<svg aria-hidden="true" width="'+e+'" height="'+e+'" viewBox="0 0 48 48" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5">'+l0[i]+"</svg>"}var st=i=>document.querySelector(i),Vt=i=>i.toLocaleString("en-US"),Hs=i=>Math.floor(i/60)+":"+String(i%60).padStart(2,"0"),ot=i=>String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),re=(i,e,t="",n="")=>`<button class="btn ${t}" data-do="${i}" ${n?'title="'+ot(n)+'"':""}>${e}</button>`,la=i=>re(i,Ae("close",49),"cross","\u5173\u95ED"),ft=(i,e="cash",t=44)=>Ae(e==="cash"?"cash":"bean",t)+"<b>"+Vt(i)+"</b>",ca=(i,e=!1)=>"./"+(e?i.file:i.thumb),Mt=(i,e=!1)=>`<img loading="lazy" decoding="async" src="${ot(ca(i,e))}" alt="${ot(i.name)}" draggable="false">`,Qn=["\u4E0A\u8863\u6302\u67B6","\u5916\u5957\u6302\u67B6","\u8FDE\u8863\u88D9\u67B6","\u4E0B\u88C5\u6302\u67B6","\u4E0A\u88C5\u6DD8\u8D27\u7BB1","\u4E0B\u88C5\u6DD8\u8D27\u7BB1","\u7F8E\u5986\u955C\u53F0\u67DC","\u978B\u5C65\u4E13\u67DC","\u5305\u9970\u914D\u9970\u67DC","\u9AD8\u5B9A\u9650\u5B9A\u6A71\u7A97","\u4E8C\u697C\u6F6E\u9177\u7CBE\u9009\u67B6","VIP \u5C0A\u4EAB\u533A"],ua=["tee","hanger","dress","skirt","tee","skirt","sparkle","heel","ring","bean","hanger","crown"],Id=i=>ot(i.badge||i.subCategory||"\u6BCF\u5929");function ha(i,e){return'<div class="collage">'+e.map(t=>Mt(i.get(t))).join("")+"</div>"}function lt(i){let e=st("#feedback");e.innerHTML=i,e.className="toast",clearTimeout(lt.timer),lt.timer=setTimeout(()=>{e.className="",e.innerHTML=""},3600)}function as(i,e="cash"){return e==="bean"?re("bean",ft(i.bean,"bean",44)+" \u91D1\u8C46","balance beanBalance","\u6F14\u793A\u53EF\u8BD5\u8D2D"):re(e,ft(i[e],e,48)+'<em class="btn green">'+Ae("plus",29)+"</em>","balance","\u65F6\u5C1A\u73B0\u91D1")}var Ws=[[500,6,"\u7279\u60E0"],[1100,12,"+10%"],[2500,25,"+20%"],[4800,45,"+28%"],[8500,68,"+50%"]],qt={vip:60,pick:8,double:6,global:6,station:3,extend:6,slots:12};function Pd(i,e,t){let n=i,s=c=>Math.round(c.price*(n.vip?.9:1));function r(c,a,l="bean",u){return!u||!["bean","cash"].includes(l)||!Number.isSafeInteger(c)||c<0?{error:"invalid"}:n[l]<c?{error:l,missing:c-n[l]}:(n[l]-=c,a(),t(),{amount:c,unit:l,goodsId:u,currency:l==="bean"?"GOLD_BEAN":"CASH"})}function o(c,a,l=!1){var h;let u=a==null?void 0:a.id;return!((h=e.stock.shelves[c])!=null&&h.includes(u))||n.owned.has(u)?{error:"unavailable"}:(a.vipOnly||c==="vip_lounge"||l)&&!n.vip?{error:"vip"}:l?(n.holds.has(u)?n.holds.delete(u):n.holds.set(u,{station:c,until:e.stock.versions[c]+1}),t(),{held:n.holds.has(u)}):r(s(a),()=>{n.owned.add(u),n.fresh[u]=!0,e.remove(c,u)},a.priceType,"garment."+u)}return{price:s,trade:o,spend:r,exchange:c=>r(Ws[c][1],()=>n.cash+=Ws[c][0],"bean","cash."+c),activate:()=>n.vip?{error:"unavailable"}:r(qt.vip,()=>n.vip=!0,"bean","vip"),refresh:(c,a)=>r(a?qt.station:qt.global,()=>e.refresh(c,a),"bean","refresh."+(a||"all"))}}var xi={large:["30 \u683C\u5927\u7A7F\u642D\u677F",28,"\u753B\u677F\u5BB9\u91CF\u63D0\u5347\u81F3 30 \u4EF6","board"],double:["2x \u73B0\u91D1\u52A0\u6210",48,"\u6BCF\u8F6E\u7ED3\u7B97\u73B0\u91D1\u7FFB\u500D","cash"],lucky:["\u5E78\u8FD0\u6DD8\u8D27",22,"\u7A00\u6709\u4E0E\u53F2\u8BD7\u51FA\u73B0\u6982\u7387\u7FFB\u500D","sparkle"],dye:["\u67D3\u8272\u5957\u88C5",18,"\u6C38\u4E45\u4FDD\u7559\u8BD5\u67D3\u6548\u679C","wheel"],choose:["\u6C38\u4E45\u94A6\u70B9\u4E3B\u9898\u5238\u5305",32,"\u6BCF\u8F6E\u514D\u8D39\u94A6\u70B9\u4E00\u6B21","crown"]},Xs=["\u5976\u6CB9\u4E9A\u9EBB","\u7C89\u767D\u857E\u4E1D\u683C\u7EB9","\u8584\u8377\u679C\u51BB\u683C","\u6A31\u82B1\u6C34\u6CE2\u7EB9","\u6CD5\u5F0F\u590D\u53E4\u90AE\u7968\u7EB8","\u4E0B\u5317\u6CFD\u80F6\u7247\u725B\u76AE\u7EB8","\u6697\u591C\u661F\u6CB3\u4E1D\u7ED2","VIP \u7C89\u91D1\u661F\u66DC\u7F0E\u9762"],ls=[0,0,0,0,12,15,19,25],Lc=[["\u73AB\u7470","\u{1F339}",0,10],["\u5E94\u63F4\u68D2","\u{1F4AB}",80,80],["\u8537\u8587\u8DD1\u8F66","\u{1F3CE}\uFE0F",8,1280],["\u661F\u613F\u6469\u5929\u8F6E","\u{1F3A1}",18,3580],["\u9650\u5B9A\u82B1\u793C\u76D2","\u{1F49D}",25,5200]],Nc=[100,150,200,250,300,400,1e3],Dc=[["\u6DD8\u8D27 3 \u4EF6","buys",3,150],["\u5B8C\u6210 1 \u8F6E\u53C2\u8D5B","rounds",1,200],["\u6295\u7968 5 \u6B21","votes",5,125]],da=[50,50,75,75,100,100,150,150,200,200,250,600].map((i,e)=>[(e+1)*5,i]),Ld={SUGAR2026:520,THRIFT888:888},Uc=[10,30,80,180,480];function cs(i=new Date){return Math.floor(Date.UTC(i.getFullYear(),i.getMonth(),i.getDate())/864e5)}function Oc(i,e=cs()){return e===i.lastDay?i.streak-1:e===i.lastDay+1?i.streak%7:0}function Nd(i,e,t){for(let n of t)e.has(n)&&!i.owned.has(n)&&(i.owned.add(n),i.fresh[n]=!0,i.holds.delete(n))}function Dd(i,e,t=cs()){let{player:n,session:s,catalog:{items:r}}=i,o=0;if(e==="daily"&&t!==n.lastDay){let c=Oc(n,t);n.lastDay=t,n.streak=c+1,o=Nc[c]}else if(e==="vip"&&n.vip&&n.vipDay!==t)n.vipDay=t,o=750;else if(e==="group"&&!n.group)n.group=!0,o=250;else if(e.startsWith("task")&&!s.taken[e]){let[,c,a,l]=Dc[+e.slice(4)];s[c]>=a&&(s.taken[e]=!0,o=l)}else if(e.startsWith("time")&&!s.taken[e]){let[c,a]=da[+e.slice(4)];s.seconds>=c*60&&(s.taken[e]=!0,o=a)}else if(e.startsWith("goal")&&!n.redeemed[e]){let c=+e.slice(4);Uc.includes(c)&&n.owned.size>=c&&(n.redeemed[e]=!0,o=c*10)}else Object.hasOwn(Ld,e)&&!n.redeemed[e]&&(n.redeemed[e]=!0,o=Ld[e]);return o&&(n.cash+=o,i.save()),o}var qs=new Map,Fc=new Map;function Od(i){qs.clear();for(let e of i.allGarments){let[t,n,s,r]=e.thumbBounds??[0,0,256,256];qs.set(e.id,{g:e,l:t,t:n,w:s,h:r,m:Math.max(s,r)})}}async function Ud(i,e){let t=new Image;if(t.decoding="async",location.protocol==="file:"){let n=document.createElement("script");try{t.src=await new Promise((s,r)=>{n.receive=s,n.onerror=()=>r(new Error("\u7EB9\u7406\u52A0\u8F7D\u5931\u8D25 "+i.id)),n.src="./offline/webgl/"+i.id+".js",document.head.append(n)})}finally{n.remove()}}else t.src=ca(i,e);return await t.decode(),t}var $s=new Map;function Zr(i,e=!1){let{g:t}=qs.get(i);return e&&location.protocol!=="file:"?Ud(t,!0):($s.has(i)||($s.size>=108&&$s.delete($s.keys().next().value),$s.set(i,Ud(t))),$s.get(i))}function fa(i){if(Fc.has(i))return Fc.get(i);let e=document.createElement("canvas");e.width=e.height=1e3;let t=e.getContext("2d"),n=93,s=()=>(n=n*16807%2147483647)/2147483647,r=t.createLinearGradient(0,0,1e3,800),o=[["#fffaf4","#f9eee3"],["#fff9f7","#fff2ed"],["#ecfff8","#d2f2ea"],["#ffe7ee","#fff5ef","#ffcdd9"],["#f9ecda","#ede1c8"],["#f2ce9b","#d4a476"],["#201d45","#583563","#272449"],["#f49fa7","#ffe6c3","#ffcbc8","#fff6de","#f49ca8","#ffdec6"]][i];if(o.forEach((a,l)=>r.addColorStop(l/(o.length-1),a)),t.fillStyle=r,t.fillRect(0,0,1e3,1e3),i===0||i===4||i===5){for(let a=0;a<1e3;a+=4)t.fillStyle="#86503b08",t.fillRect(a,0,1,1e3),t.fillStyle="#ffffff49",t.fillRect(0,a,1e3,1);for(let a=0;a<22500;a++)t.fillStyle="#8847270b",t.fillRect(s()*1e3,s()*1e3,s()*5,1)}if(i===1||i===2){t.fillStyle=i===1?"#ef8ba734":"#52cdb323";for(let a=0;a<1e3;a+=100)t.fillRect(a+25,0,50,1e3),t.fillRect(0,a+25,1e3,50);t.strokeStyle="#ffffffc9",t.lineWidth=3,t.setLineDash([7,6]);for(let a=0;a<=1e3;a+=100)t.strokeRect(a-6,0,12,1e3),t.strokeRect(0,a-6,1e3,12);t.setLineDash([])}if(i===3){for(let a=-100;a<1100;a+=28)t.beginPath(),t.moveTo(0,a),t.bezierCurveTo(300,a+150,600,a-150,1e3,a),t.lineWidth=9,t.strokeStyle="#ffffff65",t.stroke();for(let a=0;a<72;a++){t.save(),t.translate(s()*1e3,s()*1e3),t.rotate(s()*6);for(let l=0;l<5;l++)t.rotate(Math.PI*.4),t.fillStyle=a%2?"#fffdf8c9":"#ed90a54a",t.beginPath(),t.ellipse(0,-10,6,11,0,0,7),t.fill();t.restore()}}if(i===4){t.textAlign="center",t.font="italic 25px Georgia",t.strokeStyle=t.fillStyle="#92593845";for(let a=0;a<5;a++)for(let l=0;l<5;l++)t.save(),t.translate(a*200+100,l*200+100),t.rotate(s()-.5),t.setLineDash([4,4]),t.lineWidth=5,t.strokeRect(-62,-68,124,136),t.setLineDash([]),t.lineWidth=2,t.strokeRect(-54,-60,108,120),t.font="54px Georgia",t.fillText("\u269C",0,7),t.font="italic 23px Georgia",t.fillText("Paris",0,42),t.restore()}if(i===5){for(let a of[0,944]){t.fillStyle="#47251d",t.fillRect(0,a,1e3,56);for(let l=10;l<1e3;l+=45)t.fillStyle="#f7d5a3",t.fillRect(l,a+14,24,28)}t.fillStyle="#693519",t.font="bold 24px monospace",t.fillText("SHIMOKITAZAWA   35 mm   \u25B8  08",27,94)}if(i>=6)for(let a=0;a<295;a++)t.fillStyle=s()>.5?"#fffdf9c4":"#ffe19fb0",t.font=`${s()**4*42+7}px Georgia`,t.fillText("\u2726",s()*1e3,s()*1e3);if((i===1||i===7||i===6)&&(t.lineWidth=3,t.strokeStyle=i===1?"#ffffffe0":"#ffe1a1",t.strokeRect(24,24,952,952),t.setLineDash([4,8]),t.strokeRect(31,31,938,938),t.setLineDash([]),i===1))for(let a=0;a<4;a++){for(let l=0;l<1e3;l+=40)t.beginPath(),t.arc(l,6,20,0,Math.PI),t.stroke();t.translate(1e3,0),t.rotate(Math.PI/2)}let c={canvas:e,url:e.toDataURL("image/webp",.94)};return Fc.set(i,c),c}function Fd(i,e,t,n,s){i.save(),i.drawImage(fa(n.bg).canvas,0,0,e,t),i.translate(0,(t-e)/2),i.scale(e/1e3,e/1e3),i.beginPath(),i.rect(0,0,1e3,1e3),i.clip();for(let r of n.layers){let o=qs.get(r.id);if(!o)continue;let c=s.get(r.id);if(!(c!=null&&c.naturalWidth))continue;let{l:a,t:l,w:u,h,m:d}=o,f=r.s/d;i.save(),i.translate(r.x,r.y),i.rotate(r.r*Math.PI/180),i.scale(r.flip?-1:1,1),i.filter=`hue-rotate(${r.hue}deg) drop-shadow(1px 6px 5px #47263244)`,i.drawImage(c,(-a-u/2)*f,(-l-h/2)*f,256*f,256*f),i.restore()}i.restore()}function pa(i){let{w:e,h:t,m:n}=qs.get(i.id);return[e*i.s/n,t*i.s/n]}function Kr(i){let[e,t]=pa(i);return`left:${i.x/10}%;top:${i.y/10}%;width:${e/10}%;height:${t/10}%;rotate:${i.r}deg;--hue:${i.hue}deg;--flip:${i.flip?-1:1}`}function Nn(i,e=!1,t=!1){return`<div class="flat ${e?"editable":""}" style="background-image:url(${fa(i.bg).url})">${i.layers.map((n,s)=>{let r=qs.get(n.id);if(!r)return"";let{g:o,l:c,t:a,w:l,h:u}=r;return`<div class="layer ${n.locked?"fixed":""}" data-layer="${s}" style="--order:${s};${Kr(n)}"><div><img loading="${t||e?"eager":"lazy"}" decoding="async" draggable="false" alt="${ot(o.name)}" src="${ot(ca(o,e||t))}" style="width:${25600/l}%;height:${25600/u}%;left:${-100*c/l}%;top:${-100*a/u}%"></div></div>`}).join("")}</div>`}var us=["\u6211","\u6843\u6843\u9171","Rin","\u5C0F\u718A\u8F6F\u7CD6","Miu","\u96FE\u5C9B\u84DD"],jr=["\u{1F353}","\u{1F351}","\u{1F337}","\u{1F9F8}","\u{1F352}","\u{1F98B}"],kd={tops:[500,255,350],outerwear:[500,250,380],skirts:[500,585,368],pants:[500,664,500],dresses:[500,410,577],shoes:[494,859,230,5],bags:[804,616,235,11],jewelry:[178,413,220,-12],extras:[201,169,220,-9],beauty:[811,259,187,14]};function hs(i,[e,t,n,s=0]){return{id:i,x:e,y:t,s:n,r:s,hue:0,flip:!1,locked:!1}}function zd(i,e){let t=hs(i.id,kd[i.category]||[500,500,310]);if(e.some(n=>Math.hypot(t.x-n.x,t.y-n.y)<90)&&["extras","beauty","jewelry","bags"].includes(i.category)){let n=[[170,798],[819,805],[825,171],[160,211]].find(([s,r])=>e.every(o=>Math.hypot(s-o.x,r-o.y)>215));n&&([t.x,t.y]=n)}for(let n=0;n<30&&e.some(s=>Math.hypot(t.x-s.x,t.y-s.y)<90);n++)t.x=180+n*167%630,t.y=170+n*297%660;return t}var c0=(i,e)=>[i.color,...i.styles].filter(t=>{var n;return(n=e.tags)==null?void 0:n.includes(t)});function Gd(i,e){return c0(i,e).length+(e.previewIds.includes(i.id)?.85:0)}function Vd({garments:i},e,t=Math.random){let n=new Map;return us.slice(1).map((s,r)=>{let o=[],c=r===1||r===3,a=r===2&&i.some(u=>u.category==="pants"),l=(u,h)=>{var m;let f=i.filter(p=>u.includes(p.category)&&!o.some(_=>_.id===p.id)).map(p=>({g:p,value:Math.min(3.2,Gd(p,e))+t()*1.55-(n.get(p.id)||0)*1.3+(o.some(_=>_.color===p.color)?.6:0)}));f.sort((p,_)=>_.value-p.value);let g=(m=f[0])==null?void 0:m.g;if(!g)return;n.set(g.id,(n.get(g.id)||0)+1);let y=hs(g.id,h||kd[g.category]);y.color=g.color,r%2&&(y.x=1e3-y.x,y.r*=-1),o.push(y)};return c?l(["dresses"],[500,401,510]):(l(["tops","outerwear"],a?[491,202,292]:[500,232,351]),l(a?["pants"]:["skirts"],a?[494,604,488]:[500,562,369])),l(["shoes"],a?[181,797,225,-9]:[500,846,235,5]),l(["bags"],[823,596,224,10]),l(["jewelry"],[165,463,206,-12]),l(["extras"],[174,176,214,-10]),l(["beauty","extras"],[836,223,191,14]),!a&&r%2===0&&l(["beauty","jewelry"],[181,775,213,-10]),{name:s,board:{layers:o,bg:[1,7,2,6,3][r]}}})}var Bd={red:0,pink:337,blue:213,green:151,yellow:48,brown:29,purple:272};function u0(i,e,t){let n=new Map(i.layers.map(u=>[u.id,u])),s=[...n.keys()].map(u=>e.get(u)).filter(Boolean);if(!s.length)return{match:0,harmony:0,variety:0,score:1};let r=s.reduce((u,h)=>u+Math.min(1.4,Gd(h,t)),0),o=Math.min(1,r/Math.max(4,s.length*.86)),c=Math.min(1,new Set(s.map(u=>u.category)).size/6),a=s.filter(u=>u.color in Bd).map(u=>(Bd[u.color]+n.get(u.id).hue+360)%360),l=a.length?Math.max(...a.map(u=>a.reduce((h,d)=>{let f=Math.abs((d-u+540)%360-180);return h+(f<55?1:f>150?.83:.35)},0)))/a.length:1;return{match:o,harmony:l,variety:c,score:Math.min(5,1+1.95*o+1.35*c+.7*l)}}function Hd(i,e,t,n,s,r){return i.map(({name:o,board:c},a)=>{let{match:l,score:u}=u0(c,t,n),h=Array.from({length:5},(d,f)=>a&&f===0?e[a]??3:Math.max(1,Math.min(5,Math.round(u+[-.56,.2,-.18,.56,0][f])))).reduce((d,f)=>d+f);return{name:o,board:c,i:a,score:u,stars:h,themeBonus:Math.round(20*l),starBonus:h*20}}).sort((o,c)=>c.stars-o.stars||c.themeBonus-o.themeBonus||c.score-o.score).map((o,c)=>{var g;let a=[180,120,75,40,20,10][c],l=80+o.themeBonus+o.starBonus+a,u=l+(o.i?0:r),h=Math.round(u*((((g=Ln[s.mode])==null?void 0:g.rate)??1)-1)),d=!o.i&&s.vip?Math.round((u+h)*.25):0,f=!o.i&&s.passes.double?u+h+d:0;return{...o,cash:l,rankBonus:a,modeBonus:h,vip:d,extra:f,total:u+h+d+f}})}var h0=["all","tops","skirts","pants","dresses","outerwear","shoes","bags","jewelry","extras","beauty"],d0="\u5168\u90E8 \u4E0A\u88C5 \u534A\u88D9 \u88E4\u88C5 \u8FDE\u8863\u88D9 \u5916\u5957 \u978B\u5C65 \u5305\u888B \u73E0\u5B9D \u914D\u9970 \u7F8E\u5986".split(" "),f0="hanger tee skirt pants dress coat heel bag ring glasses lip".split(" "),p0={pink:"#f776a5",red:"#bf1939",yellow:"#f6c25b",green:"#77c6a4",blue:"#71ade3",purple:"#b990eb",silver:"#babccf",brown:"#a56841",white:"#fff",black:"#292339",orange:"#f69146",beige:"#eddaba",gold:"#d6a136",gray:"#8b8c96",navy:"#23356a"},ma=i=>({\u957F\u9774:"\u9774\u5B50",\u677F\u978B:"\u8FD0\u52A8"})[i.subCategory]||i.subCategory,ki=(i,e,t)=>Math.max(e,Math.min(t,i)),Bc=i=>re("info",ot(i.name)+Ae("info",39),"pink themePill"),kc=()=>`<div class="btn gold clockPill">${Ae("clock",45)}<b data-round></b></div>`;function ga(i){return`<div class="swatch" style="background-image:url(${fa(i).url})"></div>`}function Wd(i){let{state:e,draw:t,modal:n,open:s,pay:r,audio:o}=i,{player:c,catalog:{allItems:a}}=e,l=-1,u=!1,h="all",d="",f="",g=!1,y=!0,m=[],p=[],_,E,S=()=>e.run.board,A=()=>S().layers[l],v=()=>!c.passes.dye&&S().layers.some(I=>I.hue),x=()=>structuredClone({board:S(),index:l});function M(I){JSON.stringify(I.board)!==JSON.stringify(S())&&(m.push(I),p=[])}function R(I,V){if(!I.length)return;V.push(x());let Q=I.pop();e.run.board=Q.board,l=Q.index,u=!1,_=E=null,L()}function w(I){let V=x();I(),M(V),L()}function L(I=!1){var Te;let V=st(".closet"),Q=I?0:(V==null?void 0:V.scrollTop)||0,ye=((Te=st(".subtypes"))==null?void 0:Te.scrollLeft)||0;t(),st(".closet")&&(st(".closet").scrollTop=Q),st(".subtypes")&&(st(".subtypes").scrollLeft=ye)}function F(I=-1,V=!1){l=I,u=V,_=E=null,m=[],p=[],h="all",d=f="",g=!1,y=!0}function U(){let I=A();if(!I)return"";let[V,Q]=pa(I),ye=I.r*Math.PI/180,Te=(Math.abs(Math.cos(ye))*Q+Math.abs(Math.sin(ye))*V)/2,Me=I.y-Te-109;Me<8&&(Me=Math.min(888,I.y+Te+42));let z=ki(I.x-298,10,394),te=["back","front","flip",I.locked?"unlock":"lock","trash","wheel"],ce=["\u540E\u65B9","\u524D\u65B9","\u6C34\u5E73\u7FFB\u8F6C",I.locked?"\u89E3\u9501":"\u9501\u5B9A","\u5220\u9664","\u67D3\u8272\u8F6E\u76D8"];return`<div class="selection ${I.locked?"locked":""}" style="${Kr(I)}"><button class="handle" title="${I.locked?"\u5DF2\u9501\u5B9A":"\u62D6\u52A8\u7F29\u653E\u4E0E\u65CB\u8F6C"}">${Ae(I.locked?"lock":"scale",43)}</button></div>
    <div class="toolbox" style="left:${z/10}%;top:${Me/10}%">${te.map(($,O)=>re("tool:"+O,Ae($,43)+`<span>${ce[O]}</span>`,O===4?"pink":O===5&&u?"gold":"",ce[O])).join("")}</div>
    ${u?`<div class="palette" style="left:${ki(z+236,10,631)/10}%;top:${(Me>203?Me-190:Me+108)/10}%"><div>${Ae("wheel",32)} \u67D3\u8272\u8BD5\u7528 ${re("tint:0","\u8FD8\u539F")}</div><div>${[325,35,73,142,188,232,280].map($=>`<button title="\u8BD5\u67D3" data-do="tint:${$}" style="background:hsl(${($+340)%360} 84% 74%)"></button>`).join("")}</div><input aria-label="\u8272\u76F8" type="range" min="0" max="359" value="${I.hue}" id="hue"></div>`:""}`}function q(I){let V=c.owned.has(I.id),Q=c.fresh[I.id]||I.isNew&&!c.seen[I.id];return`<div class="ward ${V?"owned":"sale"}">
   <button title="${ot(I.name)}" data-do="wear:${I.id}">${Mt(I)}
    <span>${V?ot(I.badge==="\u6BCF\u5929"?"\u65E5\u5E38":I.badge||(I.rarity==="rare"?"\u590D\u53E4":"\u65E5\u5E38")):"\u5728\u5546\u5E97\u91CC"}</span>
    ${V?Q?"<i>NEW</i>":"":`<em>${ft(e.commerce.price(I),I.priceType,30)}</em>`}</button>
   <button class="fav" title="\u6536\u85CF" data-do="fav:${I.id}">${c.favorites[I.id]?"\u2665":"\u2661"}</button></div>`}function X(){let I=Object.values(e.store.stock.shelves).flat().filter(V=>!c.owned.has(V)).sort((V,Q)=>Number(a.get(V).paidCorner)-Number(a.get(Q).paidCorner));return[...new Set([...c.owned,...I])].map(V=>a.get(V)).filter(Boolean)}function ne(){let{practice:I}=e.run,V=S(),Q=X();d&&!Q.some(te=>te.category===h&&ma(te)===d)&&(d="");let ye=Q.filter(te=>(h==="all"||h===te.category)&&(!d||ma(te)===d)&&(!f||f===te.color)&&(!g||c.favorites[te.id])),Te=h0.map((te,ce)=>re("cat:"+te,Ae(f0[ce],42)+d0[ce]+(Q.some($=>(ce===0||$.category===te)&&(c.fresh[$.id]||$.isNew&&!c.seen[$.id]))?"<u></u>":""),h===te?"pink":"")).join(""),Me=h==="all"?[]:["",...new Set(X().filter(te=>te.category===h).map(ma))],z=Pc(c);return`<article class="editor">
  <header>${re("undo",Ae("undo",46),"","\u64A4\u9500")}${re("redo",Ae("redo",46),"","\u91CD\u505A")}
   ${Bc(e.lastTheme)}${I?'<div class="btn gold">\u81EA\u7531\u642D\u914D</div>':kc()+re("extend",ft(qt.extend,"bean",36)+" +1 \u5206\u949F","green","\u6D88\u8017 6 \u91D1\u8C46\u52A0\u65F6 60 \u79D2")}
   ${re("shop",Ae("shop",40),"shopMenu","\u65D7\u8230\u5546\u5E97")}${re("done",Ae("plane",46)+(I?"\u4FDD\u5B58\u9020\u578B":"\u5B8C\u6210"),"green done")}</header>
  <div class="studio"><div class="mat">${Nn(V,!0)}<div class="artTools">${U()}</div></div>
   <button class="counter" ${c.passes.large?"disabled":'data-do="capacity" title="\u6269\u5145\u81F3 30 \u683C"'}>${V.layers.length} / ${z}${c.passes.large?"":" \uFF0B"}</button>
   <div id="trial" ${v()?"":"hidden"}>${re("pass:dye","\u67D3\u8272\u8BD5\u7528\u4E2D \xB7 "+ft(xi.dye[1],"bean",30)+" \u89E3\u9501\u4FDD\u7559","pink")}</div></div>
  <nav>${Te}${re("cat:bg",Ae("board",40)+"\u80CC\u666F",h==="bg"?"pink":"")}</nav>
  <section class="wardrobe">${h==="bg"?`<div class="bgGrid">${Xs.map((te,ce)=>re("bg:"+ce,ga(ce)+te+(!ce||!ls[ce]||c.vip||c.passes["bg"+ce]?ce===V.bg?" \u2713":"":ft(ls[ce],"bean",31)),ce===V.bg?"pink":"")).join("")}</div>`:`<div class="filters"><div class="subtypes">${Me.length?Me.map((te,ce)=>re("sub:"+ce,ot(te||"\u5168\u90E8"),te===d?"pink":"")).join(""):Ae("wardrobe",36)+" \u6211\u7684\u8863\u6A71 \xB7 "+c.owned.size}</div>${re("favOnly",g?"\u2665":"\u2661",g?"pink":"","\u53EA\u770B\u6536\u85CF")}${re("colors","<i></i> \u989C\u8272",f?"pink":"")}</div>
  <div class="closet">${ye.map(q).join("")||"<p>\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u5355\u54C1</p>"}</div>
  ${y&&!c.passes.dye?`<div class="promo">${Ae("wheel",52)}<div>\u67D3\u8272\u5957\u88C5<small>\u70B9\u51FB\u5355\u54C1\u540E\u70B9\u67D3\u8272\u514D\u8D39\u8BD5\u7528</small></div>${re("pass:dye",ft(xi.dye[1],"bean",38),"green")}${re("dismiss",Ae("close",27),"cross")}</div>`:""}`}</section></article>`}function Y(){return`<div class="mini"><div>\u4F60\u7684\u9020\u578B ${e.run.practice?"\u81EA\u7531\u642D\u914D":"<b data-round></b>"}</div>${Nn(S())}${re("returnBoard",Ae("undo",32)+"\u8FD4\u56DE\u67E5\u770B","green")}</div>`}function oe(){st(".artTools").innerHTML=U(),st("#trial").hidden=!v()}function K(I){if(S().layers.length>=Pc(c)){c.passes.large?lt("\u753B\u677F\u5DF2\u6EE1\uFF0C\u8BF7\u5148\u79FB\u9664\u4E00\u4EF6"):(i.ui.pendingLayer=I.id,n("capacity"));return}c.seen[I.id]=!0,c.fresh[I.id]=!1,e.save(),u=!1,w(()=>{l=S().layers.push(zd(I,S().layers))-1})}function ee(I){let V=A(),Q=S().layers;if(V){if(I==="5"){u=!u,oe();return}u=!1,w(()=>{if(I==="4"&&(Q.splice(l,1),l=-1),I==="3"&&(V.locked=!V.locked),I==="2"&&(V.flip=!V.flip),I==="0"||I==="1"){let ye=ki(l+(I==="0"?-1:1),0,Q.length-1);Q.splice(ye,0,Q.splice(l,1)[0]),l=ye}})}}function N(I){e.modal=null,w(()=>S().bg=I)}function J(){d=f="",g=!1,h="all"}let fe={capacity:()=>{i.ui.pendingLayer=null,n("capacity")},undo:()=>R(m,p),redo:()=>R(p,m),tool:ee,cat:I=>{h=I,d="",L(!0)},sub:I=>{d=["",...new Set(X().filter(V=>V.category===h).map(ma))][I],L(!0)},fav:I=>{c.favorites[I]=!c.favorites[I],e.save(),L()},favOnly:()=>{g=!g,L(!0)},color:I=>{f=I||"",e.modal=null,L(!0)},dismiss:()=>{y=!1,L()},bg:I=>{let V=+I;V<4||c.vip||c.passes["bg"+I]?N(V):(i.ui.background=V,n("unlockBg"))},tint:I=>{o.fx("dye"),w(()=>A().hue=+I)},wear:I=>{let V=a.get(I);if(c.owned.has(I))K(V);else{let Q=Object.keys(c.stock.shelves).find(ye=>c.stock.shelves[ye].includes(I));Q&&(u=!1,s(Q,I))}},returnBoard:()=>{let I=a.get(e.run.purchased);e.run.purchased=null,J(),s(null),I&&K(I)},done:()=>{v()?n("trial"):i.finish()},strip:()=>i.finish(),extend:()=>r(()=>e.commerce.spend(qt.extend,()=>e.end+=60,"bean","round.extend"),()=>{t(),lt("\u5DF2\u5EF6\u957F 1 \u5206\u949F")})};function H(I){let V=st(".editable").getBoundingClientRect();return[(I.clientX-V.left)*1e3/V.width,(I.clientY-V.top)*1e3/V.width]}document.addEventListener("pointerdown",I=>{var Me;if(I.button||!I.target.closest(".mat")||I.target.closest(".toolbox,.palette")||_)return;let V=I.target.closest(".handle");V||(l=+(((Me=I.target.closest("[data-layer]"))==null?void 0:Me.dataset.layer)??-1)),u=!1,oe();let Q=A();if(!Q||Q.locked)return;let[ye,Te]=H(I);_={x:ye,y:Te,id:I.pointerId,handle:!!V,prev:x(),a:Q},st(".mat").setPointerCapture(I.pointerId)}),document.addEventListener("pointermove",I=>{if(!_||I.pointerId!==_.id||!st(".editable"))return;let{a:V,prev:Q,handle:ye}=_,[Te,Me]=H(I),z=Q.board.layers[l];if(ye){let we=_.x-V.x,Ce=_.y-V.y;V.r=z.r+(Math.atan2(Me-V.y,Te-V.x)-Math.atan2(Ce,we))*180/Math.PI,V.s=ki(z.s*Math.hypot(Te-V.x,Me-V.y)/Math.hypot(we,Ce),66,850)}else V.x=ki(z.x+Te-_.x,22,978),V.y=ki(z.y+Me-_.y,22,978);let[te,ce]=pa(V),$=Math.abs(Math.sin(V.r*Math.PI/180)),O=Math.abs(Math.cos(V.r*Math.PI/180)),ie=(te*O+ce*$)/2,ae=(ce*O+te*$)/2,ge=Math.min(1,468/Math.max(ie,ae));V.s*=ge,V.x=ki(V.x,32+ge*ie,968-ge*ie),V.y=ki(V.y,32+ge*ae,968-ge*ae),st(`[data-layer="${l}"]`).style.cssText=Kr(V),st(".selection").style.cssText=Kr(V),st(".toolbox").hidden=!0});function pe(I){!_||I.pointerId!==_.id||(st(".editable")&&(M(_.prev),oe()),_=null)}for(let I of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(I,pe);return document.addEventListener("input",I=>{I.target.id==="hue"&&(E??(E=x()),A().hue=+I.target.value,st(`[data-layer="${l}"]`).style.setProperty("--hue",A().hue+"deg"),st("#trial").hidden=!v())}),document.addEventListener("change",I=>{I.target.id==="hue"&&E&&(M(E),E=null,o.fx("dye"))}),{render:ne,mini:Y,handlers:fe,reset:F,refresh:L,changeBg:N,add:K,colors:()=>re("color","\u5168\u90E8")+Object.entries(p0).map(([I,V])=>re("color:"+I,`<i style="background:${V}"></i>`,I===f?"pink":"",I)).join("")}}var Xd=["\u{1F60D}","\u{1F525}","\u{1F389}","\u{1F451}","\u2728"];function $d(){return'<div class="voteLoad"><section><svg viewBox="0 0 140 140" width="166" height="166"><g stroke="#86384c" stroke-width="5" stroke-linejoin="round" fill="#ff8fac"><rect x="25" y="65" width="90" height="62" rx="10"/><rect x="17" y="54" width="106" height="22" rx="7" fill="#ffcfd5"/><path d="M34 64H106M57 64L36 29 78 6 104 47 74 64" fill="#fff8e0"/><path d="M56 37L70 40 76 22" fill="none"/></g><text x="70" y="115" text-anchor="middle" fill="#fff2d6" font-size="39">\u2665</text></svg><h2>\u6B63\u5728\u52A0\u8F7D\u9020\u578B...</h2><div><i></i></div></section></div>'}function qd(){return'<div class="championSpark">\u7ED3\u679C\u51FA\u6765\u4E86\uFF01</div>'+re("skipReveal","\u8DF3\u8FC7\u63ED\u6653","skipReveal")}var m0='<svg width="98" height="98" viewBox="0 0 100 100"><path d="M44 10 Q50 -1 56 10 L66 31 89 34 Q101 36 92 46 L76 62 80 85 Q82 97 70 91 L50 81 30 91 Q18 97 20 85 L24 62 8 46 Q-1 36 11 34 L34 31Z" stroke-linejoin="round" stroke-width="4"/><path d="M39 36L49 15 M17 43L28 41" stroke="#fffce5" stroke-linecap="round" stroke-width="6"/></svg>';function Yd(i,e,t,n){let s=i.lookbookIds.map(a=>e.lookbookMap.get(a)).filter(Boolean),r=s.find(a=>!n.has(a.id))??s[0],o=i.keywords.slice(0,3).map(a=>"<b>"+ot(a)+"</b>").join(""),c=r?Mt(r,!0):ha(e.allItems,i.previewIds);return r&&n.add(r.id),`<div class="cover"><strong>LOOK\u30000${t+1}</strong>${c}</div><div class="keywords">${o}</div>`}function zc(i){return Array.from({length:5},(e,t)=>re("rate:"+(t+1),m0,t<i?"lit":"",t+1+" \u661F")).join("")}function xa(i,e=!1){let t=document.querySelector(".air");if(t)for(let n=0;n<6;n++){let s=document.createElement("i");s.textContent=n?["\u2727","\u2665","\u2726"][n%3]:Xd[i],s.style.cssText=`left:${(e?(i*39+15)%78:Math.random()*68)+(n?Math.cos(n*2)*13:0)}%;font-size:${n?14+n*3:68}px;--wind:${Math.random()*120-60}px;animation-delay:${n*.095}s`,e?(s.style.bottom=i*18+5+(n?Math.sin(n*2)*6:0)+"%",s.style.animation="none"):s.onanimationend=()=>s.remove(),t.append(s)}}function Zd(i){let e=i.run,{page:t}=e,n=e.entries[t];return`<article class="review">
  <svg width="0" height="0"><defs><linearGradient id="stargold" x2="0" y2="1"><stop stop-color="#fffba2"/><stop offset=".5" stop-color="#ffdc4e"/><stop offset="1" stop-color="#ff9c25"/></linearGradient></defs></svg>
  <header><div class="btn">\u67E5\u770B\u7B2C <b>${t||e.entries.length}</b> \u9875\uFF0C\u5171 ${e.entries.length} \u9875</div>${Bc(i.lastTheme)}${kc()}</header>
  <div class="ratingCard">${Nn(n.board,!1,!0)}
  <div class="btn pink sticker" hidden>${Ae("heart",39)}\u8D85\u7EDD\uFF01</div></div>
  <section class="author">${jr[t]}\u3000${ot(n.name)}${!t&&i.player.vip?" \xB7 VIP":""}</section>
  ${t?re("cheer",Ae("gift",44)+" \u9001\u793C\u7269","pink cheerButton"):""}
  <div class="tipCard"><h3>${Ae("board",50)} \u5982\u4F55\u6295\u7968</h3>
  <div>\u2B50 \u6BCF\u9897\u661F\u90FD\u9001\u7ED9\u4F5C\u8005\u73B0\u91D1</div><div>${Ae("cash",39)} \u6BCF\u6B21\u89C2\u770B\u83B7\u5F97 +25 \u73B0\u91D1</div><div>${Ae("clock",39)} \u672A\u70B9\u51FB\u9ED8\u8BA4 3 \u9897\u661F</div></div>
  <div class="rating">${t?zc(e.ratings[t]??3):'<strong class="selfLook">\u8FD9\u662F\u4F60\u7684\u9020\u578B\uFF01\u4E0D\u80FD\u7ED9\u81EA\u5DF1\u6295\u7968</strong>'}</div>
  <div class="reactions">${Xd.map((s,r)=>re("emoji:"+r,s,"",s)).join("")}</div><div class="air"></div>
  <div class="prizeNote">\u89C2\u770B\u5956\u52B1\u3000+ ${ft(e.watch)}</div>
  ${re("nextPage",(t?"\u4E0B\u4E00\u9875":"\u67E5\u770B\u7ED3\u679C")+Ae("arrow",40),"green nextPage")}
 </article>`}function Kd(i){let{rows:e,me:t,watch:n,saved:s,levelBonus:r,payout:o}=i.run,c=i.player,a=(l,u)=>`<div>${l}<b>+${Vt(u)}</b></div>`;return`<div class="viewWinners">${[1,0,2].map(l=>re("zoom:"+l,["\u51A0\u519B","\u4E9A\u519B","\u5B63\u519B"][l]+" \xB7 "+ot(e[l].name),l?"":"gold")).join("")}</div><div class="result"><div class="resultHead">${Ae("cup",55)} ${ot(i.lastTheme.name)}</div>
 <div class="resultsList"><div><span>\u540D\u6B21</span><span>\u9020\u578B\u5E08</span><span>\u603B\u661F\u6570</span><span>\u83B7\u5F97\u73B0\u91D1</span></div>${e.map(({i:l,stars:u,cash:h},d)=>`<div class="${l?"":"myRow"}"><span>${["\u{1F947}","\u{1F948}","\u{1F949}"][d]||d+1}</span><span>${jr[l]}\u3000${us[l]}${!l&&c.vip?" \xB7 VIP":""}</span><span>\u2B50 ${u}</span><span>${ft(h,"cash",33)}</span></div>`).join("")}</div>
 <div class="breakdown">${t?`
  <strong>\u57FA\u7840\u8D5B\u7EE9 <b>+${t.cash}</b></strong>
  <div class="scoreParts">\u53C2\u8D5B +80\u3000\u4E3B\u9898 +${t.themeBonus}\u3000\u661F\u7EA7 +${t.starBonus}\u3000\u540D\u6B21 +${t.rankBonus}</div>
  <strong>\u4E2A\u4EBA\u8865\u8D34 <b>+${o-t.cash}</b></strong>
  <section>${a("\u89C2\u770B\u6295\u7968",n)}${t.modeBonus?a("\u4E13\u4E1A\u7248 +50%",t.modeBonus):""}${t.vip?a("VIP +25%",t.vip):""}${t.extra?a("2x \u73B0\u91D1\u52A0\u6210",t.extra):""}${r?a("\u5347\u7EA7\u5956\u52B1",r):""}</section><div class="earnedXP">\u672C\u8F6E\u7ECF\u9A8C +50</div>`:"\u672C\u8F6E\u672A\u53C2\u8D5B"}</div>
 <div class="totalPrize">\u5B9E\u5F97\u73B0\u91D1\u3000+ ${ft(o??0,"cash",57)}</div>
 <div class="endActions">${t&&c.joined?re("saveLook",Ae("album",38)+(s?"\u5DF2\u4FDD\u5B58":"\u4FDD\u5B58\u81F3\u753B\u518C"),"pink"):""}${re("continue","\u7EE7\u7EED\u6DD8\u8D27","green")}</div></div>`}function wt(i,e,t=""){return`<div class="veil ${t}"><section class="frame" role="dialog" aria-label="${ot(i||"\u6D3B\u52A8\u5927\u5385")}">${i?"<h1>"+ot(i)+"</h1>":""}${la("close")}<div class="inside">${e}</div></section></div>`}function g0({player:i,ballot:e,catalog:t}){let n=new Set,s=e.votes.indexOf(Math.max(...e.votes));return wt("\u6295\u7968\u9009\u62E9\u4E3B\u9898\uFF01",`<div class="cards">${e.choices.map((r,o)=>re("vote:"+o,Yd(r,t,o,n)+`<span>${ot(r.name)}</span>
  <em>${e.votes[o]}</em><i class="leader" ${s!==o?"hidden":""}>${Ae("crown",69)}</i>`,"theme"+(e.choice===o?" voted":""),r.hint)).join("")}</div>
  <div class="controls">
   <div class="countdown"><div></div><b data-count></b></div>
   ${re("pick",e.forced?"\u5DF2\u94A6\u70B9":i.passes.choose?"\u94A6\u70B9\u4E3B\u9898":"\u94A6\u70B9\u4E3B\u9898 \xB7 8 \u91D1\u8C46","pink","\u6D88\u8017 "+(i.passes.choose?0:qt.pick)+" \u91D1\u8C46\u81EA\u9009\u4E3B\u9898")}
   ${re("sit","\u53D6\u6D88\u62A5\u540D")}
   ${re("boost",e.double?"\u5DF2\u5F00\u542F 2x \u6295\u7968":"2x \u6295\u7968 \xB7 6 \u91D1\u8C46","gold","\u6D88\u8017 "+qt.double+" \u91D1\u8C46")}
  </div>`,"voting")}function _a(i){let e=[1,2,3,5,7][i];return`<div class="stack">${Array.from({length:e},(t,n)=>`<i style="--x:${n%2?-21:14}px;--y:${Math.floor(n/2)*21}px;--r:${n%2?11:-13}deg">${Ae("cash",100)}</i>`).join("")}<span>\u2726</span><span>\u2726</span></div>`}function jd(i,e){let{player:t,modal:n,catalog:{allItems:s,themes:r},station:o}=i,c=(l,u,h)=>re(l,u+"\u3000"+ft(h,"bean",36),"green"),a=(l,u)=>'<div class="grid">'+l.map(h=>re(u+":"+h.id,Mt(h)+"<small>"+ot(h.name)+"</small>")).join("")+"</div>";switch(n){case"vote":return g0(i);case"pick":return wt("\u94A6\u70B9\u4E3B\u9898",`<div class="summary">${ft(t.passes.choose?0:qt.pick,"bean")}\u3000\u81EA\u9009\u4E00\u4E2A\u4E3B\u9898\u3000<b data-count></b></div><div class="choices">${r.map((l,u)=>re("select:"+u,ot(l.name),e.pick===u?"pink":"",l.hint)).join("")}</div>${re("cancelPick","\u8FD4\u56DE\u6295\u7968")} ${re("confirmPick",e.pick==null?"\u8BF7\u5148\u9009\u62E9\u4E3B\u9898":"\u94A6\u70B9\u300C"+ot(r[e.pick].name)+"\u300D","green")}`,"choose");case"cash":return wt(e.missing?"\u8D44\u91D1\u4E0D\u8DB3\uFF1F":"\u73B0\u91D1\u5151\u6362",`<div class="short">${e.missing?"\u4F60\u8FD8\u5DEE "+ft(e.missing)+" \u4E2A\uFF01":"\u5F53\u524D\u73B0\u91D1\u3000"+ft(t.cash)}<div>${ft(t.bean,"bean",39)}</div></div>
 <div class="packs">${Ws.map(([l,u,h],d)=>re("exchange:"+d,`<em class="btn ${d?"pink":"gold"}">${h}</em>${_a(d)}<b>${Vt(l)}</b><span class="btn green">${ft(u,"bean",41)}</span>`,"pack")).join("")}</div>`,"topup");case"restock":return wt("\u8D27\u67DC\u4E0A\u65B0",`<div class="summary">${Ae("clock",53)}\u8DDD\u79BB\u5168\u5E97\u4E0A\u65B0 <b data-stock></b></div>
 <p>\u5168\u5E97\u4E0A\u65B0\u4F1A\u91CD\u65B0\u5F00\u59CB 10 \u5206\u949F\u5012\u8BA1\u65F6\u3002</p>${o?c("single","\u53EA\u5237\u65B0\u672C\u67DC",qt.station):""} ${c("global","\u5168\u5E97\u4E0A\u65B0",qt.global)}`);case"preview":return wt("\u9AD8\u5B9A\u8BD5\u770B",`<div class="try">${Mt(s.get(e.preview),!0)}</div>${re("close","\u8FD4\u56DE\u5C55\u67DC","pink")}`);case"holds":return wt("\u6211\u7684\u7559\u8D27",t.holds.size?a([...t.holds.keys()].map(l=>s.get(l)),"held"):"<p>\u5F00\u542F VIP \u540E\uFF0C\u5728\u540A\u724C\u4E0A\u70B9\u51FB\u300C\u7559\u8D27\u300D\u5373\u53EF\u4FDD\u7559\u5355\u54C1\u3002</p>");case"inspect":return wt(s.get(e.id).name,`<div class="try">${Mt(s.get(e.id))}</div>${re(e.inspectBack||"album","\u8FD4\u56DE\u67E5\u770B")}`);default:return""}}var x0=["\u8FDB\u884C\u4E2D","\u83B7\u5956\u699C","\u6211\u7684\u9020\u578B","\u540D\u4EBA\u5802","\u5956\u54C1","\u89C4\u5219"],Jd=["clock","cup","hanger","crown","gift","board"],Qd=7*864e5,ef=Date.UTC(2026,11,24,16),_0=[["\u65B0\u5E74\u4E4B\u591C","rr36_06"],["\u73AB\u7470\u821E\u4F1A","rr44_07"],["\u5B66\u9662\u5047\u65E5","rr28_08"],["\u8212\u9002\u7684\u5C0F\u6728\u5C4B","rr55_07"]],Jr=i=>_0[(i%4+4)%4],Xn=()=>Math.floor((Date.now()-ef)/Qd),Vc=i=>ef+(i+1)*Qd,Gc=["\u6843\u6843\u9171","\u6817\u5B50\u62FF\u94C1","\u5C0F\u718A\u8F6F\u7CD6","\u6708\u5149\u66F2","\u8584\u8377\u7CD6","\u9752\u67E0","\u7425\u73C0","\u6D1B\u6D1B"],y0=["rr44_07","rr55_01","rr36_07","rr28_08","rr36_06","rr12_14","rr44_08","rr50_02","rr36_05"],v0=[["g393","g334","g76","g23","g344","g381"],["g358","g396","g337","g371","g76","g334"],["g338","g380","g357","g393","g344","g81"],["g395","g349","g344","g371","g81","g15"]];function b0(i){let e=Math.min(Vc(i.round+1),Date.now())-Vc(i.round);return Math.max(0,Math.floor(e/23e3))}function tf(i){let{state:e,ui:t,modal:n,draw:s,practice:r}=i,{player:o,catalog:{allItems:c,lookbooks:a,lookbookMap:l}}=e,u=[...new Set([...y0.map(R=>l.get(R)),...a].filter(Boolean))],h=R=>l.get(R)||c.get(R)||c.get("g19"),d=(R,w,L=!0)=>`<div class="fashionPrint tint${w%4}">${Mt(h(R),L)}
   ${v0[w%4].map(F=>Mt(h(F))).join("")}</div>`,f=()=>n("contest"),g=(R=0)=>{t.eventTab=+R,t.eventDetail=null,f()},y=R=>{t.eventDetail=R,f()};function m(R,w){let[L,F]=Jr(R);return`<section class="eventCard"><b>${w?"\u7ACB\u5373\u5F00\u653E":"\u7ACB\u5373\u6295\u7968"}</b>
    ${d(F,(R%4+4)%4)}<h2>${L}</h2>
    <div>${Ae("clock",42)} <span data-deadline="${Vc(w?R:R+1)}"></span></div>
    <small>${w?"\u6295\u7A3F\u622A\u6B62\u540E\u5F00\u59CB\u6295\u7968":"\u4E3A\u4F60\u559C\u6B22\u7684\u9020\u578B\u6295\u7968\uFF0C\u6BCF\u7968\u5956\u52B1 25 \u73B0\u91D1"}</small>
    ${re(w?"enterEvent":"ballotEvent",w?Ae("plane",46)+(o.entries.some(U=>U.round===R)?"\u66F4\u6362\u6295\u7A3F":"\u53C2\u8D5B\u6295\u7A3F"):"\u6295\u7968","pink")}</section>`}function p(){return`<div class="winning">${[1,0,2].map(R=>{var w;return re("eventArt:"+R,'<i class="rosette"><b>'+["1st","2nd","3rd"][R]+"</b></i>"+d((w=u[R])==null?void 0:w.id,R)+"<footer>"+Gc[R]+"<span>\u2661 "+["60,281","34,196","32,087"][R]+"</span></footer>","winner rank"+R)}).join("")}</div>
    <div class="topWall"><header>Top 100</header>
    <div>${u.slice(0,100).map((R,w)=>re("eventArt:"+w,Mt(R)+"<small>"+(w+1)+"</small>")).join("")}</div></div>`}function _(){return o.entries.length?'<div class="entries">'+o.entries.map((R,w)=>`<section>${Nn(R.board)}<h3>${Jr(R.round)[0]}</h3><b data-votes="${w}"></b>
    ${Xn()>R.round+1?re("eventPrize:"+w,R.paid?"\u5DF2\u9886\u53D6":"+500 \u73B0\u91D1","gold"):""}</section>`).join("")+"</div>":'<div class="noEntry"><h2>\u8FD8\u6CA1\u6709\u53C2\u8D5B\u9020\u578B\uFF01</h2>'+re("event:0","\u67E5\u770B\u6BD4\u8D5B","pink")+"</div>"}function E(R){return R===3?'<div class="honors">'+[0,1,2,3].map(w=>{var L;return re("eventArt:"+w,d((L=u[w])==null?void 0:L.id,w)+Ae("crown",38)+Gc[w]+" \xB7 "+["\u51AC\u65E5\u4E4B\u661F","\u4EBA\u6C14\u4E4B\u661F","\u642D\u914D\u4E4B\u661F","\u8272\u5F69\u4E4B\u661F"][w])}).join("")+"</div>":`<section class="eventInfo">${Ae(Jd[R],92)}<h2>${R===4?"\u6BD4\u8D5B\u5956\u54C1":"\u5982\u4F55\u53C2\u8D5B"}</h2>${(R===4?["\u6BCF\u6B21\u4E8C\u9009\u4E00\u6295\u7968\uFF0C\u7ACB\u5373\u83B7\u5F97 25 \u65F6\u5C1A\u73B0\u91D1\u3002","\u6BCF\u671F\u6295\u7A3F\u4F5C\u54C1\u5728\u6295\u7968\u7ED3\u675F\u540E\uFF0C\u53EF\u5728\u300C\u6211\u7684\u9020\u578B\u300D\u9886\u53D6 500 \u73B0\u91D1\u3002","\u83B7\u5956\u699C\u5C55\u793A\u524D\u4E09\u540D\u53CA\u767E\u5F3A\u7CBE\u9009\uFF0C\u540D\u4EBA\u5802\u6536\u5F55\u5386\u5C4A\u4F18\u79C0\u4F5C\u54C1\u3002"]:["\u6BCF\u5468\u4E94\u96F6\u70B9\u5F00\u542F\u65B0\u4E3B\u9898\uFF0C\u6295\u7A3F\u671F\u4E0E\u6295\u7968\u671F\u5404\u6301\u7EED\u4E00\u5468\u3002","\u4ECE\u753B\u518C\u9009\u4E00\u5957\u9020\u578B\uFF0C\u6216\u73B0\u573A\u521B\u4F5C\u3002\u622A\u6B62\u524D\u53EF\u66F4\u6362\uFF0C\u6BCF\u671F\u4FDD\u7559\u4E00\u5957\u3002","\u6295\u7968\u65F6\u4ECE\u4E24\u5957\u9020\u578B\u4E2D\u9009\u51FA\u66F4\u8D34\u9898\u7684\u4E00\u5957\u3002\u4E2A\u4EBA\u4F5C\u54C1\u4E0E\u6295\u7968\u8FDB\u5EA6\u4FDD\u5B58\u5728\u672C\u673A\u3002","\u672C\u5730\u6F14\u793A\u4E2D\uFF0C\u53C2\u8D5B\u8005\u3001\u5F97\u7968\u4E0E\u699C\u5355\u4E3A\u6A21\u62DF\u6570\u636E\u3002"]).map(w=>"<p>"+w+"</p>").join("")}${re("event:0","\u67E5\u770B\u6BD4\u8D5B","pink")}</section>`}function S(R,w){let L=[["rr55_01","rr55_04","rr55_07","rr55_10"],["rr36_06","rr44_07","rr36_04","rr36_07"],["rr44_04","rr44_07","rr50_02","rr44_08"],["rr28_01","rr28_02","rr28_08","rr28_06"]][(R%4+4)%4];return[0,1].map(F=>L[(w+F+Math.floor(w/3))%4])}function A(R){var L,F;let w;if(R==="entry"&&(w=`<h2>\u6295\u7A3F \xB7 ${Jr(Xn())[0]}</h2>
    <div class="submitList">${o.album.map((U,q)=>re("submitEntry:"+q,Nn(U.board)+ot(U.title))).join("")}</div>
    ${re("makeEntry",Ae("plus",34)+" \u7ACB\u5373\u642D\u4E00\u5957","pink")}`),R==="vote"){let U=Xn(),q=((L=o.contestVotes[U])==null?void 0:L.count)||0,X=S(U,q);w=`<h2>${Jr(U-1)[0]} \xB7 \u9009\u51FA\u4F60\u66F4\u559C\u6B22\u7684\u4E00\u5957</h2><div class="duel">${[0,1].map(ne=>re("cast:"+ne,d(X[ne],(q+ne+3)%4)+"\u6295\u7ED9\u8FD9\u5957","pink")).join("")}</div><p>\u6BCF\u7968\u5956\u52B1 ${ft(25)} \u73B0\u91D1</p>`}if(R==="art"){let U=t.eventIndex;w=`<h2>\u7B2C ${U+1} \u540D \xB7 ${Gc[U%8]}</h2>${d((F=u[U])==null?void 0:F.id,U)}
     ${re("eventBack","\u8FD4\u56DE\u5C55\u89C8","pink")}`}return`<div class="eventMask"><section>${re("eventBack",Ae("close",46),"cross")}${w}</section></div>`}let v;function x(R){if(R!=="contest")return null;let w=t.eventTab||0,L=Xn();return v=L,wt(w===1?`\u2726  ${Jr(L-2)[0]} \xB7 \u83B7\u5956\u699C  \u2726`:"",`<nav>${x0.map((F,U)=>re("event:"+U,Ae(Jd[U],48)+F,w===U?"pink":U===4?"gold":"")).join("")}</nav>
    <div class="eventBody">${w===0?'<div class="liveEvents">'+m(L,!0)+m(L-1,!1)+"</div>":w===1?p():w===2?_():E(w)}</div>
    ${t.eventDetail?A(t.eventDetail):""}`,"contest")}function M(R){if(e.modal==="contest"&&v!==Xn())return t.eventDetail=null,f();for(let w of R)if(w.hasAttribute("data-votes")){let L=o.entries[+w.dataset.votes];w.textContent=(Xn()===L.round?"\u7B49\u5F85\u6295\u7968":Xn()===L.round+1?"\u6295\u7968\u4E2D":"\u5DF2\u7ED3\u675F")+" \xB7 \u2661 "+Vt(b0(L))+" \u7968"}else{let L=Math.ceil((+w.dataset.deadline-Date.now())/6e4);if(L<=0){f();break}w.textContent="\u8FD8\u5269 "+Math.floor(L/1440)+" \u5929 "+Math.floor(L%1440/60)+" \u5C0F\u65F6 "+L%60+" \u5206"}}return{dialog:x,update:M,handlers:{contest:()=>g(),event:g,eventBack:()=>y(null),enterEvent:()=>y("entry"),ballotEvent:()=>y("vote"),makeEntry:()=>r(null,!0),submitEntry:R=>{let w=o.album[+R],L=Xn();if(!(w!=null&&w.board.layers.length))return lt("\u8BF7\u5148\u4E3A\u9020\u578B\u6DFB\u52A0\u5355\u54C1");o.entries=o.entries.filter(F=>F.round!==L),o.entries.unshift({board:structuredClone(w.board),round:L}),e.save(),g(2),lt("\u53C2\u8D5B\u6295\u7A3F\u6210\u529F")},cast:R=>{var U,q;let w=(U=o.contestVotes)[q=Xn()]??(U[q]={count:0,sides:[0,0]}),L=S(Xn(),w.count)[+R];if(!L||t.eventDetail!=="vote")return;let F=w.byLook??(w.byLook={});F[L]=(F[L]||0)+1,w.count++,w.sides[+R]++,o.cash+=25,e.session.votes++,e.save(),s(),lt("\u6295\u7968\u6210\u529F\u3000+"+ft(25))},eventPrize:R=>{let w=o.entries[+R];w.paid||Xn()<=w.round+1||(w.paid=!0,o.cash+=500,e.save(),s(),lt("\u53C2\u8D5B\u5956\u52B1\u3000+"+ft(500)))},eventArt:R=>{t.eventIndex=+R,y("art")}}}}var M0='<strong class="brand">SUGAR RACK</strong>',S0='<i class="screws"></i>'.repeat(4),Hc=i=>`<div class="case">${S0}<div class="lining">${i}</div><div class="plaque">\u2726\u3000SUGAR RACK\u3000\u2726</div></div>`;function w0(i,e){let{player:t,commerce:n}=i,s=t.holds.has(e.id),r=e.paidCorner,o=t.owned.has(e.id);return`<section class="tag ${r?"couture":""}">
  <div class="paper"><div class="hole"></div>
   ${r?'<div class="sample">'+Mt(e,!0)+"</div>":""}<div class="ribbon">${Id(e)}</div>
   <h2>${ot(e.name)}</h2>
   <div class="seam"></div>
   <div class="price">${ft(n.price(e),e.priceType,68)}${t.vip?"<s>"+e.price+"</s>":"<small>VIP \u4EF7 "+Math.round(e.price*.9)+(r?" \u91D1\u8C46":" \u73B0\u91D1")+"</small>"}</div>
   ${re("buy",Ae(o?"wardrobe":"cart",55)+(o?"\u5DF2\u5165\u6A71":r?"\u91D1\u8C46\u8D2D\u4E70":"\u8D2D\u4E70"),"green buy")}
   <div class="actions">${r?re("preview",Ae("discover",39)+"\u4E00\u952E\u8BD5\u770B","gold"):re("hold",Ae(s?"lock":"crown",43)+(s?"\u5DF2\u7559\u8D27":"\u7559\u8D27"),"gold","VIP \u9501\u5355\uFF0C\u4FDD\u7559\u81F3\u4E0B\u4E00\u8F6E\u4E0A\u65B0")}${re("put","\u653E\u56DE\u53BB")}</div>
  </div>
 </section>`}function Ys(i,e,t="",n="",s=Mt(i)){return`<button class="piece ${t}" title="${ot(i.name)}" style="--i:${e};${n}" data-do="item:${i.id}">${s}</button>`}function T0(i,e,t){var a;let n=t.station,s=t.store.stock.versions[n],r=t.piles??(t.piles={});((a=r[n])==null?void 0:a.version)!==s&&(r[n]={version:s,front:6,poses:{}});let o=r[n],c=i.length===5?[[21,35,-16],[48,33,8],[77,37,13],[27,62,12],[64,62,-9]]:[[21,36,-15],[47,34,9],[75,36,-10],[28,65,10],[54,63,-12],[78,64,14]];return Hc(i.filter(l=>l!==e).map((l,u)=>{var v,x;let h=i.indexOf(l),[d,f,g]=c[h],y=Math.sin(s*131+h*43+l.id.charCodeAt(1))*2,m=(v=o.poses)[x=l.id]??(v[x]={x:d+y,y:f+y*.4,r:g+2*y,z:h+1}),[p,_,E,S]=l.thumbBounds||[0,0,256,256],A=[_,256-p-E,256-_-S,p].map(M=>Math.max(0,M/2.56-2)+"%").join(" ");return Ys(l,u,"cloth",`left:${m.x}%;top:${m.y}%;rotate:${m.r}deg;z-index:${m.z};--hit:${A}`,Mt(l,!e))}).join(""))+(e?Ys(e,0,"lifted","",Mt(e,!0)):"")}function nf(i,e,t){let n;i.addEventListener("pointerdown",o=>{n&&!n.node.isConnected&&(n=null);let c=o.target.closest(".bin:not(.focused) .cloth");if(!c||n||o.button!==0||!o.isPrimary)return;let a=c.dataset.do.slice(5),l=e.piles[e.station],u=l.poses[a];c.setPointerCapture(o.pointerId),n={node:c,id:a,pile:l,pos:u,pointer:o.pointerId,x:o.clientX,y:o.clientY,px:u.x,py:u.y,start:o.timeStamp,box:c.parentNode.getBoundingClientRect()}});function s(o){if((n==null?void 0:n.pointer)!==o.pointerId)return;let{node:c,pos:a,box:l,pile:u}=n,h=o.clientX-n.x,d=o.clientY-n.y;if(!n.moved&&Math.hypot(h,d)<6)return;n.moved||(n.moved=!0,c.style.zIndex=a.z=++u.front,c.classList.add("dragging"));let f=(g,y)=>Math.min(100-y,Math.max(y,g));a.x=f(n.px+100*h/l.width,18),a.y=f(n.py+100*d/l.height,36),c.style.left=a.x+"%",c.style.top=a.y+"%"}i.addEventListener("pointermove",s);function r(o){if((n==null?void 0:n.pointer)!==o.pointerId)return;o.type==="pointerup"&&s(o);let{node:c,moved:a,id:l,start:u}=n;n=null,c.classList.remove("dragging"),o.type==="pointerup"&&!a&&o.timeStamp-u<500&&t(l)}for(let o of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(o,r);i.addEventListener("click",o=>{o.detail&&o.target.closest(".cloth")&&o.stopPropagation()},!0)}function A0(i,e){return Hc(["\u661F\u3000\u6CB3","\u6708\u3000\u5149","\u6668\u3000\u9732"].map((n,s)=>`<section class="tray"><div class="engraved">\u2726\u3000${n}\u3000\u2726</div>
 ${i.slice(s*2,s*2+2).map((r,o)=>Ys(r,o,"jewel "+(r.id===e.selected?"chosen":""),"",`<div class="velvet">${Mt(r)}<i>\u2726</i></div>
 <em class="btn">${ft(e.commerce.price(r),"cash",39)}</em>`)).join("")}</section>`).join("")+'<div class="glass"></div>')}var E0=`<svg class="silk" viewBox="0 0 200 150"><defs><linearGradient id="silk" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#ffead3"/><stop offset=".25" stop-color="#ffa5ad"/><stop offset=".55" stop-color="#d25372"/><stop offset=".78" stop-color="#ffb7b3"/><stop offset="1" stop-color="#ba435a"/></linearGradient></defs>
 <g fill="url(#silk)" stroke="#bc506c" stroke-width="1.2">
 ${[1,-1].map(i=>`<g transform="translate(${i===1?0:200} 0) scale(${i} 1)">
 <path d="M99 62Q82 114 32 122L50 102 24 95Q71 91 88 56Z"/>
 <path d="M103 63Q36 -9 20 40T35 92Q71 94 103 63Z"/>
 <path d="M97 67Q19 52 23 77Q30 109 97 67Z" fill="#b53c60"/>
 <path d="M94 60Q56 26 33 29M94 63L52 48" fill="none" stroke="#ffd3c7" stroke-width="2"/></g>`).join("")}
 <rect x="86" y="48" width="29" height="37" rx="11"/></g></svg>`;function R0(i,e){return Hc(`<div class="boxes">${i.map((t,n)=>Ys(t,n,"shoebox "+(t===e?"unboxed":""),"",`<div class="tissue">${Mt(t,t===e)}</div>
 <div class="lid"><div class="strap"></div>${E0}${M0}</div><span class="shoeLabel">${Ae(t.category==="shoes"?"heel":"bag",31)} N\xB0 0${n+1}<i></i></span>`)).join("")}</div>`)}function C0(i,e,t){let n=i.indexOf(e);return`<div class="rack">
  <div class="wordmark">\u2726\u3000${t?"EXCLUSIVE \xB7 \u9AD8\u5B9A\u9650\u5B9A\u6A71\u7A97":"SUGAR RACK"}\u3000\u2726</div>
  <div class="pole"></div>
  ${i.map((s,r)=>{let o=i.length,c=(r-n+o+Math.floor(o/2))%o-Math.floor(o/2);return Ys(s,r,"hanger "+(e===s?"focus":""),`--d:${c};--a:${Math.abs(c)};z-index:${6-Math.abs(c)}`,`<svg viewBox="0 0 400 200"><g fill="none" stroke="#b46435" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"><path d="M165 48a36 36 0 1 1 50 31Q200 88 200 111L24 182H376L200 111"/><path d="M165 48a36 36 0 1 1 50 31Q200 88 200 111L24 182H376L200 111" stroke="#ffdf9d" stroke-width="9"/></g></svg>${Mt(s,s===e)}`)}).join("")}
  ${re("slide:-1",Ae("arrow",52),"back","\u4E0A\u4E00\u4EF6")}${re("slide:1",Ae("arrow",52),"","\u4E0B\u4E00\u4EF6")}
 </div>`}function sf(i){let{station:e,store:t,catalog:{items:n}}=i;if(!e)return"";let s=e==="paid_corner",r=e.endsWith("bin")?"bin":e==="shoes_box"?"shoes":["jewelry_case","beauty_vanity"].includes(e)?"jewelry":"rail",o=t.stock.shelves[e].map(l=>n.get(l)),c=o.find(l=>l.id===i.selected),a=r==="bin"?T0(o,c,i):r==="jewelry"?A0(o,i)+(c?Ys(c,0,"lifted","",Mt(c,!0)):""):r==="shoes"?R0(o,c):C0(o,c,s);return`<article class="stage ${r} ${c?"focused":""} ${s?"paid":""}"><div class="desk"></div>${a}
 ${o.length?"":'<div class="empty">\u672C\u67DC\u5DF2\u552E\u7F44\u3000'+re("restock","\u7ACB\u5373\u4E0A\u65B0","green")+"</div>"}
 ${c?w0(i,c):""}</article>`}var zi=[{id:"g01",file:"assets/garments/01.png",name:"\u7126\u7CD6\u7F8A\u7F94\u7ED2\u7FFB\u9886\u77ED\u5916\u5957",category:"outerwear",subCategory:"\u77ED\u5916\u5957",badge:"VIP",rarity:"epic",color:"brown",styles:["\u7126\u7CD6","\u7F8E\u62C9\u5FB7","\u6BDB\u7ED2","\u51AC\u65E5","\u76AE\u9769","\u6E29\u67D4","\u5976\u6CB9","\u68D5\u8C03","\u5927\u5730\u8272"],priceType:"cash",price:385,vipOnly:!0,paidCorner:!1,station:"vip_lounge",isNew:!1,thumb:"assets/thumbs/garments/01.webp",styleGroup:"\u97E9\u7CFB\u6E29\u67D4\u5976\u6CB9\u8272",sourceStyles:["\u7126\u7CD6","\u7F8E\u62C9\u5FB7","\u6BDB\u7ED2","\u51AC\u65E5","\u76AE\u9769","\u6E29\u67D4"],releaseWave:"S1_LAUNCH",thumbBounds:[13,12,230,232]},{id:"g02",file:"assets/garments/02.png",name:"\u84DD\u767D\u8D5B\u9053\u77ED\u5939\u514B",category:"outerwear",subCategory:"\u5939\u514B",badge:"",rarity:"rare",color:"blue",styles:["\u7F8E\u5F0F","\u8FD0\u52A8","\u9AD8\u8857","\u673A\u8F66","\u6DF7\u642D","\u672A\u6765","\u8857\u5934","\u673A\u80FD"],priceType:"cash",price:247,vipOnly:!1,paidCorner:!1,station:"tops_bin",isNew:!1,thumb:"assets/thumbs/garments/02.webp",styleGroup:"\u7F8E\u5F0F\u8857\u5934\u8FD0\u52A8",sourceStyles:["\u7F8E\u5F0F","\u8FD0\u52A8","\u9AD8\u8857","\u673A\u8F66","\u6DF7\u642D","\u672A\u6765"],releaseWave:"S1_LAUNCH",thumbBounds:[15,12,226,232]},{id:"g03",file:"assets/garments/03.png",name:"\u82D4\u85D3\u7EFF\u96CF\u83CA\u540A\u5E26",category:"tops",subCategory:"\u540A\u5E26",badge:"",rarity:"common",color:"green",styles:["\u68EE\u7CFB","\u81EA\u7136","\u788E\u82B1","\u7530\u56ED","\u7CBE\u7075","\u590F\u65E5","\u82B1\u56ED","\u6D6A\u6F2B"],priceType:"cash",price:152,vipOnly:!1,paidCorner:!1,station:"tops_bin",isNew:!1,thumb:"assets/thumbs/garments/03.webp",styleGroup:"\u65E5\u7CFB\u68EE\u7CFB\u81EA\u7136",sourceStyles:["\u68EE\u7CFB","\u81EA\u7136","\u788E\u82B1","\u7530\u56ED","\u7CBE\u7075","\u590F\u65E5"],releaseWave:"S1_LAUNCH",thumbBounds:[50,12,156,232]},{id:"g04",file:"assets/garments/04.png",name:"\u6843\u7C89\u683C\u94C6\u9489\u8377\u53F6\u84EC\u88D9",category:"skirts",subCategory:"\u84EC\u88D9",badge:"",rarity:"rare",color:"pink",styles:["\u5343\u79A7","\u751C\u9177","\u683C\u7EB9","\u94C6\u9489","\u5973\u56E2","\u670B\u514B","\u8FA3\u59B9","\u7C89\u8272","\u6447\u6EDA","\u91D1\u5C5E","\u6D6A\u6F2B"],priceType:"cash",price:206,vipOnly:!1,paidCorner:!1,station:"dresses_rack",isNew:!1,thumb:"assets/thumbs/garments/04.webp",styleGroup:"\u5343\u79A7\u8FA3\u59B9 Y2K",sourceStyles:["\u5343\u79A7","\u751C\u9177","\u683C\u7EB9","\u94C6\u9489","\u5973\u56E2","\u670B\u514B"],releaseWave:"S1_LAUNCH",thumbBounds:[12,36,232,184]},{id:"g05",file:"assets/garments/05.png",name:"\u96FE\u84DD\u7EE3\u82B1\u8584\u7EB1\u86CB\u7CD5\u88D9",category:"skirts",subCategory:"\u86CB\u7CD5\u88D9",badge:"",rarity:"rare",color:"blue",styles:["\u65B0\u4E2D\u5F0F","\u523A\u7EE3","\u4ED9\u6C14","\u68A6\u5E7B","\u6D77\u6D0B","\u4F4E\u9971\u548C","\u56FD\u98CE","\u53E4\u5178","\u751C\u7F8E","\u7AE5\u8BDD"],priceType:"cash",price:226,vipOnly:!1,paidCorner:!1,station:"dresses_rack",isNew:!1,thumb:"assets/thumbs/garments/05.webp",styleGroup:"\u65B0\u4E2D\u5F0F\u56FD\u98CE",sourceStyles:["\u65B0\u4E2D\u5F0F","\u523A\u7EE3","\u4ED9\u6C14","\u68A6\u5E7B","\u6D77\u6D0B","\u4F4E\u9971\u548C"],releaseWave:"S1_LAUNCH",thumbBounds:[18,12,220,232]},{id:"g06",file:"assets/garments/06.png",name:"\u51B7\u7070\u659C\u80A9\u6175\u61D2\u536B\u8863",category:"tops",subCategory:"\u536B\u8863",badge:"",rarity:"common",color:"silver",styles:["\u6781\u7B80","\u7070\u8C03","\u6175\u61D2","\u65E5\u5E38","\u4F11\u95F2","\u51B7\u8C03","\u9ED1\u767D","\u6027\u611F","\u8FD0\u52A8"],priceType:"cash",price:138,vipOnly:!1,paidCorner:!1,station:"tops_bin",isNew:!1,thumb:"assets/thumbs/garments/06.webp",styleGroup:"\u6781\u7B80\u9ED1\u767D\u7070",sourceStyles:["\u6781\u7B80","\u7070\u8C03","\u6175\u61D2","\u65E5\u5E38","\u4F11\u95F2","\u51B7\u8C03"],releaseWave:"S1_LAUNCH",thumbBounds:[12,16,232,224]},{id:"g07",file:"assets/garments/07.png",name:"\u66DC\u9ED1\u539A\u5E95\u5207\u5C14\u897F\u957F\u9774",category:"shoes",subCategory:"\u957F\u9774",badge:"",rarity:"rare",color:"black",styles:["\u6781\u7B80","\u9ED1\u767D","\u76AE\u9769","\u4E2D\u6027","\u51AC\u65E5","\u673A\u8F66","\u51B7\u8C03","\u673A\u80FD","\u8857\u5934","\u72EC\u7ACB","\u6469\u767B"],priceType:"cash",price:242,vipOnly:!1,paidCorner:!1,station:"shoes_box",isNew:!1,thumb:"assets/thumbs/garments/07.webp",styleGroup:"\u6781\u7B80\u9ED1\u767D\u7070",sourceStyles:["\u6781\u7B80","\u9ED1\u767D","\u76AE\u9769","\u4E2D\u6027","\u51AC\u65E5","\u673A\u8F66"],releaseWave:"S1_LAUNCH",thumbBounds:[56,12,144,232]},{id:"g08",file:"assets/garments/08.png",name:"\u7389\u5170\u6D41\u82CF\u7EC7\u9526\u978B",category:"shoes",subCategory:"\u7EE3\u82B1\u978B",badge:"",rarity:"rare",color:"blue",styles:["\u56FD\u98CE","\u53E4\u5178","\u523A\u7EE3","\u65B0\u4E2D\u5F0F","\u6C11\u56FD","\u4F18\u96C5","\u6CE2\u897F\u7C73\u4E9A","\u534E\u4E3D","\u793C\u670D"],priceType:"cash",price:259,vipOnly:!1,paidCorner:!1,station:"shoes_box",isNew:!1,thumb:"assets/thumbs/garments/08.webp",styleGroup:"\u65B0\u4E2D\u5F0F\u56FD\u98CE",sourceStyles:["\u56FD\u98CE","\u53E4\u5178","\u523A\u7EE3","\u65B0\u4E2D\u5F0F","\u6C11\u56FD","\u4F18\u96C5"],releaseWave:"S1_LAUNCH",thumbBounds:[12,24,232,208]},{id:"g09",file:"assets/garments/09.png",name:"\u84DD\u767D\u590D\u53E4\u8001\u7239\u978B",category:"shoes",subCategory:"\u8FD0\u52A8\u978B",badge:"",rarity:"common",color:"blue",styles:["\u8FD0\u52A8","\u4F11\u95F2","\u7F8E\u5F0F","\u8857\u5934","\u65E5\u5E38","\u9AD8\u8857","\u590D\u53E4"],priceType:"cash",price:158,vipOnly:!1,paidCorner:!1,station:"shoes_box",isNew:!1,thumb:"assets/thumbs/garments/09.webp",styleGroup:"\u7F8E\u5F0F\u8857\u5934\u8FD0\u52A8",sourceStyles:["\u8FD0\u52A8","\u4F11\u95F2","\u7F8E\u5F0F","\u8857\u5934","\u65E5\u5E38","\u9AD8\u8857"],releaseWave:"S1_LAUNCH",thumbBounds:[12,35,232,186]},{id:"g10",file:"assets/garments/10.png",name:"\u7C89\u4E91\u8936\u76B1\u8774\u8776\u7ED3\u814B\u4E0B\u5305",category:"bags",subCategory:"\u814B\u4E0B\u5305",badge:"",rarity:"common",color:"pink",styles:["\u751C\u7F8E","\u73CD\u73E0","\u8774\u8776\u7ED3","\u6E29\u67D4","\u771F\u4E1D","\u6D6A\u6F2B","\u6CD5\u5F0F","\u590D\u53E4","\u7C89\u8272","\u8774\u8776","\u4ED9\u6C14","\u68A6\u5E7B","\u4F18\u96C5"],priceType:"cash",price:186,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/10.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u751C\u7F8E","\u73CD\u73E0","\u8774\u8776\u7ED3","\u6E29\u67D4","\u771F\u4E1D","\u6D6A\u6F2B"],releaseWave:"S1_LAUNCH",thumbBounds:[16,12,224,232]},{id:"g11",file:"assets/garments/11.png",name:"\u5976\u7EA2\u8774\u8776\u7ED3\u6CE2\u70B9\u957F\u67C4\u5305",category:"bags",subCategory:"\u957F\u67C4\u5305",badge:"\u590D\u53E4",rarity:"common",color:"white",styles:["\u590D\u53E4","\u6CD5\u5F0F","\u7EA6\u4F1A","\u8774\u8776\u7ED3","\u8393\u7EA2","\u5C11\u5973","\u6D6A\u6F2B","\u8774\u8776","\u751C\u7F8E","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:198,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/11.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u590D\u53E4","\u6CD5\u5F0F","\u7EA6\u4F1A","\u8774\u8776\u7ED3","\u8393\u7EA2","\u5C11\u5973"],releaseWave:"S1_LAUNCH",thumbBounds:[22,12,212,232]},{id:"g12",file:"assets/garments/12.png",name:"\u7C89\u68CB\u683C\u5154\u8033\u8774\u8776\u7ED3\u53D1\u7B8D",category:"extras",subCategory:"\u53D1\u7B8D",badge:"",rarity:"common",color:"pink",styles:["\u683C\u7EB9","\u7AE5\u8BDD","\u6D1B\u4E3D\u5854","\u8774\u8776\u7ED3","\u5C11\u5973","\u751C\u7F8E","\u7530\u56ED","\u81EA\u7136","\u7C89\u8272","\u8774\u8776","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:92,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/12.webp",styleGroup:"\u7530\u56ED\u788E\u82B1\u5C11\u5973",sourceStyles:["\u683C\u7EB9","\u7AE5\u8BDD","\u6D1B\u4E3D\u5854","\u8774\u8776\u7ED3","\u5C11\u5973","\u751C\u7F8E"],releaseWave:"S1_LAUNCH",thumbBounds:[24,12,208,232]},{id:"g13",file:"assets/garments/13.png",name:"\u5343\u79A7\u7C89\u6846\u8774\u8776\u7ED3\u773C\u955C",category:"extras",subCategory:"\u773C\u955C",badge:"",rarity:"common",color:"pink",styles:["\u5343\u79A7","\u751C\u9177","\u8774\u8776\u7ED3","\u8857\u5934","\u5973\u56E2","\u6469\u767B","\u8FA3\u59B9","\u7C89\u8272","\u8774\u8776","\u751C\u7F8E","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:106,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/13.webp",styleGroup:"\u5343\u79A7\u8FA3\u59B9 Y2K",sourceStyles:["\u5343\u79A7","\u751C\u9177","\u8774\u8776\u7ED3","\u8857\u5934","\u5973\u56E2","\u6469\u767B"],releaseWave:"S1_LAUNCH",thumbBounds:[12,83,232,90]},{id:"g14",file:"assets/garments/14.png",name:"\u7C89\u7F0E\u8774\u8776\u7ED3\u94F6\u8033\u9489",category:"jewelry",subCategory:"\u8033\u9489",badge:"",rarity:"common",color:"pink",styles:["\u8774\u8776\u7ED3","\u751C\u7F8E","\u7EA6\u4F1A","\u91D1\u5C5E","\u5C11\u5973","\u82AD\u857E","\u7530\u56ED","\u81EA\u7136","\u7C89\u8272","\u8774\u8776","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:129,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/14.webp",styleGroup:"\u7530\u56ED\u788E\u82B1\u5C11\u5973",sourceStyles:["\u8774\u8776\u7ED3","\u751C\u7F8E","\u7EA6\u4F1A","\u91D1\u5C5E","\u5C11\u5973","\u82AD\u857E"],releaseWave:"S1_LAUNCH",thumbBounds:[12,57,232,142]},{id:"g15",file:"assets/garments/15.png",name:"\u5976\u767D\u5C0F\u732B\u8774\u8776\u7ED3\u53D1\u5939",category:"extras",subCategory:"\u53D1\u5939",badge:"",rarity:"common",color:"white",styles:["\u8774\u8776\u7ED3","\u751C\u7F8E","\u5C11\u5973","\u5976\u6CB9","\u6BDB\u7ED2","\u65E5\u5E38","\u6E29\u67D4","\u8774\u8776","\u51AC\u65E5","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:75,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/15.webp",styleGroup:"\u97E9\u7CFB\u6E29\u67D4\u5976\u6CB9\u8272",sourceStyles:["\u8774\u8776\u7ED3","\u751C\u7F8E","\u5C11\u5973","\u5976\u6CB9","\u6BDB\u7ED2","\u65E5\u5E38"],releaseWave:"S1_LAUNCH",thumbBounds:[12,20,232,216]},{id:"g16",file:"assets/garments/16.png",name:"\u5929\u4F7F\u7FBD\u7FFC\u7C89\u5FC3\u6302\u9970",category:"extras",subCategory:"\u6302\u9970",badge:"",rarity:"common",color:"pink",styles:["\u5929\u4F7F","\u7AE5\u8BDD","\u4ED9\u6C14","\u68A6\u5E7B","\u73CD\u73E0","\u534E\u4E3D","\u68EE\u7CFB","\u81EA\u7136","\u7C89\u8272"],priceType:"cash",price:139,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/16.webp",styleGroup:"\u65E5\u7CFB\u68EE\u7CFB\u81EA\u7136",sourceStyles:["\u5929\u4F7F","\u7AE5\u8BDD","\u4ED9\u6C14","\u68A6\u5E7B","\u73CD\u73E0","\u534E\u4E3D"],releaseWave:"S1_LAUNCH",thumbBounds:[22,12,212,232]},{id:"g17",file:"assets/garments/17.png",name:"\u73CD\u73E0\u8774\u8776\u7ED3\u5782\u5760\u6302\u94FE",category:"extras",subCategory:"\u6302\u94FE",badge:"",rarity:"common",color:"white",styles:["\u73CD\u73E0","\u5A5A\u793C","\u8774\u8776\u7ED3","\u53E0\u6234","\u82AD\u857E","\u751C\u7F8E","\u68EE\u7CFB","\u81EA\u7136","\u8774\u8776","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:118,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/17.webp",styleGroup:"\u65E5\u7CFB\u68EE\u7CFB\u81EA\u7136",sourceStyles:["\u73CD\u73E0","\u5A5A\u793C","\u8774\u8776\u7ED3","\u53E0\u6234","\u82AD\u857E","\u751C\u7F8E"],releaseWave:"S1_LAUNCH",thumbBounds:[12,38,232,179]},{id:"g18",file:"assets/garments/18.png",name:"\u751C\u5FC3\u8349\u8393\u7231\u5FC3\u94F6\u624B\u94FE",category:"jewelry",subCategory:"\u624B\u94FE",badge:"",rarity:"common",color:"red",styles:["\u751C\u7F8E","\u5C11\u5973","\u8393\u7EA2","\u4EAE\u8272","\u7EA6\u4F1A","\u91D1\u5C5E","\u7530\u56ED","\u81EA\u7136","\u7AE5\u8BDD"],priceType:"cash",price:162,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/18.webp",styleGroup:"\u7530\u56ED\u788E\u82B1\u5C11\u5973",sourceStyles:["\u751C\u7F8E","\u5C11\u5973","\u8393\u7EA2","\u4EAE\u8272","\u7EA6\u4F1A","\u91D1\u5C5E"],releaseWave:"S1_LAUNCH",thumbBounds:[26,12,204,232]},{id:"g19",file:"assets/garments/19.png",name:"\u7C89\u7F0E\u5FC3\u5F62\u9886\u82AD\u857E\u84EC\u88D9",category:"dresses",subCategory:"\u793C\u670D",badge:"\u9AD8\u5B9A",rarity:"couture",color:"pink",styles:["\u82AD\u857E","\u8774\u8776\u7ED3","\u6D6A\u6F2B","\u6CD5\u5F0F","\u793C\u670D","\u7AE5\u8BDD","\u590D\u53E4","\u7C89\u8272","\u8774\u8776","\u751C\u7F8E","\u4ED9\u6C14","\u68A6\u5E7B","\u534E\u4E3D"],priceType:"bean",price:27,vipOnly:!1,paidCorner:!0,station:"paid_corner",isNew:!1,thumb:"assets/thumbs/garments/19.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u82AD\u857E","\u8774\u8776\u7ED3","\u6D6A\u6F2B","\u6CD5\u5F0F","\u793C\u670D","\u7AE5\u8BDD"],releaseWave:"S1_LAUNCH",thumbBounds:[14,12,228,232]},{id:"g20",file:"assets/garments/20.png",name:"\u6C34\u6D17\u84DD\u8377\u53F6\u8FB9\u6302\u8116\u77ED\u88D9",category:"dresses",subCategory:"\u6302\u8116\u88D9",badge:"\u9AD8\u5B9A",rarity:"couture",color:"blue",styles:["\u6CD5\u5F0F","\u6D6A\u6F2B","\u7EA6\u4F1A","\u5C11\u5973","\u590F\u65E5","\u4ED9\u6C14","\u590D\u53E4","\u6C34\u6D17"],priceType:"bean",price:29,vipOnly:!1,paidCorner:!0,station:"paid_corner",isNew:!1,thumb:"assets/thumbs/garments/20.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u6CD5\u5F0F","\u6D6A\u6F2B","\u7EA6\u4F1A","\u5C11\u5973","\u590F\u65E5","\u4ED9\u6C14"],releaseWave:"S1_LAUNCH",thumbBounds:[36,12,184,232]},{id:"g21",file:"assets/garments/21.png",name:"\u9ED1\u767D\u6CE2\u70B9\u857E\u4E1D\u675F\u8170\u88D9",category:"dresses",subCategory:"\u675F\u8170\u88D9",badge:"\u9AD8\u5B9A",rarity:"couture",color:"black",styles:["\u5343\u79A7","\u8FA3\u59B9","\u675F\u8170","\u6D1B\u4E3D\u5854","\u534E\u4E3D","\u751C\u9177","\u5973\u56E2","\u9ED1\u767D","\u6D6A\u6F2B"],priceType:"bean",price:21,vipOnly:!1,paidCorner:!0,station:"paid_corner",isNew:!1,thumb:"assets/thumbs/garments/21.webp",styleGroup:"\u5343\u79A7\u8FA3\u59B9 Y2K",sourceStyles:["\u5343\u79A7","\u8FA3\u59B9","\u675F\u8170","\u6D1B\u4E3D\u5854","\u534E\u4E3D","\u751C\u9177"],releaseWave:"S1_LAUNCH",thumbBounds:[12,13,232,230]},{id:"g22",file:"assets/garments/22.png",name:"\u9ED1\u7C89\u4EA4\u53C9\u7ED1\u5E26\u9A6C\u4E01\u957F\u9774",category:"shoes",subCategory:"\u957F\u9774",badge:"\u9AD8\u5B9A",rarity:"couture",color:"black",styles:["\u54E5\u7279","\u670B\u514B","\u6697\u9ED1","\u76AE\u9769","\u6447\u6EDA","\u751C\u9177","\u795E\u79D8","\u6027\u611F","\u72EC\u7ACB","\u6469\u767B"],priceType:"bean",price:25,vipOnly:!1,paidCorner:!0,station:"paid_corner",isNew:!1,thumb:"assets/thumbs/garments/22.webp",styleGroup:"\u6697\u9ED1\u54E5\u7279\u98CE",sourceStyles:["\u54E5\u7279","\u670B\u514B","\u6697\u9ED1","\u76AE\u9769","\u6447\u6EDA","\u751C\u9177"],releaseWave:"S1_LAUNCH",thumbBounds:[51,12,154,232]},{id:"g23",file:"assets/garments/23.png",name:"\u7EA2\u5B9D\u77F3\u73CD\u73E0\u7231\u5FC3\u624B\u63D0\u5305",category:"bags",subCategory:"\u624B\u63D0\u5305",badge:"\u9AD8\u5B9A",rarity:"couture",color:"red",styles:["\u73CD\u73E0","\u534E\u4E3D","\u8393\u7EA2","\u5973\u661F","\u793C\u670D","\u590D\u53E4","\u6CD5\u5F0F","\u6D6A\u6F2B","\u751C\u7F8E","\u7AE5\u8BDD"],priceType:"bean",price:30,vipOnly:!1,paidCorner:!0,station:"paid_corner",isNew:!1,thumb:"assets/thumbs/garments/23.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u73CD\u73E0","\u534E\u4E3D","\u8393\u7EA2","\u5973\u661F","\u793C\u670D","\u590D\u53E4"],releaseWave:"S1_LAUNCH",thumbBounds:[38,12,180,232]},{id:"g24",file:"assets/garments/24.png",name:"\u5496\u767D\u857E\u4E1D\u675F\u8170\u82B1\u82DE\u88D9",category:"dresses",subCategory:"\u82B1\u82DE\u88D9",badge:"",rarity:"rare",color:"brown",styles:["\u6CD5\u5F0F","\u590D\u53E4","\u6D6A\u6F2B","\u675F\u8170","\u8336\u4F1A","\u6D1B\u4E3D\u5854","\u68D5\u8C03","\u5927\u5730\u8272"],priceType:"cash",price:360,vipOnly:!1,paidCorner:!1,station:"dresses_rack",isNew:!1,thumb:"assets/thumbs/garments/24.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u6CD5\u5F0F","\u590D\u53E4","\u6D6A\u6F2B","\u675F\u8170","\u8336\u4F1A","\u6D1B\u4E3D\u5854"],releaseWave:"S1_LAUNCH",thumbBounds:[20,12,216,232]},{id:"g25",file:"assets/garments/25.png",name:"\u5976\u767D\u7F0E\u7ED3\u62B9\u80F8\u86CB\u7CD5\u88D9",category:"dresses",subCategory:"\u62B9\u80F8\u88D9",badge:"",rarity:"rare",color:"white",styles:["\u5A5A\u793C","\u5976\u6CB9","\u8774\u8776\u7ED3","\u4ED9\u6C14","\u793C\u670D","\u73CD\u73E0","\u6E29\u67D4","\u8774\u8776","\u751C\u7F8E","\u7AE5\u8BDD","\u68A6\u5E7B","\u534E\u4E3D","\u6027\u611F"],priceType:"cash",price:328,vipOnly:!1,paidCorner:!1,station:"dresses_rack",isNew:!1,thumb:"assets/thumbs/garments/25.webp",styleGroup:"\u97E9\u7CFB\u6E29\u67D4\u5976\u6CB9\u8272",sourceStyles:["\u5A5A\u793C","\u5976\u6CB9","\u8774\u8776\u7ED3","\u4ED9\u6C14","\u793C\u670D","\u73CD\u73E0"],releaseWave:"S1_LAUNCH",thumbBounds:[12,13,232,230]},{id:"g26",file:"assets/garments/26.png",name:"\u975B\u84DD\u6C34\u6D17\u77ED\u725B\u4ED4\u5939\u514B",category:"outerwear",subCategory:"\u5939\u514B",badge:"VIP",rarity:"epic",color:"blue",styles:["\u725B\u4ED4","\u4E39\u5B81","\u6C34\u6D17","\u8857\u5934","\u590D\u53E4","\u673A\u8F66","\u673A\u80FD","\u65E5\u5E38"],priceType:"cash",price:352,vipOnly:!0,paidCorner:!1,station:"vip_lounge",isNew:!1,thumb:"assets/thumbs/garments/26.webp",styleGroup:"\u725B\u4ED4\u98CE\u7A7F\u642D",sourceStyles:["\u725B\u4ED4","\u4E39\u5B81","\u6C34\u6D17","\u8857\u5934","\u590D\u53E4","\u673A\u8F66"],releaseWave:"S1_LAUNCH",thumbBounds:[16,12,224,232]},{id:"g27",file:"assets/garments/27.png",name:"\u7C89\u7F0E\u8774\u8776\u7ED3\u82AD\u857E\u8DDF\u978B",category:"shoes",subCategory:"\u82AD\u857E\u978B",badge:"",rarity:"rare",color:"pink",styles:["\u82AD\u857E","\u6CD5\u5F0F","\u6D6A\u6F2B","\u7EA6\u4F1A","\u73CD\u73E0","\u5A5A\u793C","\u590D\u53E4","\u7C89\u8272","\u8774\u8776\u7ED3","\u8774\u8776","\u751C\u7F8E","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:245,vipOnly:!1,paidCorner:!1,station:"shoes_box",isNew:!1,thumb:"assets/thumbs/garments/27.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u82AD\u857E","\u6CD5\u5F0F","\u6D6A\u6F2B","\u7EA6\u4F1A","\u73CD\u73E0","\u5A5A\u793C"],releaseWave:"S1_LAUNCH",thumbBounds:[12,28,232,201]},{id:"g28",file:"assets/garments/28.png",name:"\u7C89\u718A\u73CD\u73E0\u5F00\u53E3\u6212",category:"jewelry",subCategory:"\u6212\u6307",badge:"VIP",rarity:"epic",color:"pink",styles:["\u73CD\u73E0","\u751C\u7F8E","\u7AE5\u8BDD","\u8774\u8776\u7ED3","\u5C11\u5973","\u7EA6\u4F1A","\u7530\u56ED","\u81EA\u7136","\u7C89\u8272","\u8774\u8776","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:342,vipOnly:!0,paidCorner:!1,station:"vip_lounge",isNew:!1,thumb:"assets/thumbs/garments/28.webp",styleGroup:"\u7530\u56ED\u788E\u82B1\u5C11\u5973",sourceStyles:["\u73CD\u73E0","\u751C\u7F8E","\u7AE5\u8BDD","\u8774\u8776\u7ED3","\u5C11\u5973","\u7EA6\u4F1A"],releaseWave:"S1_LAUNCH",thumbBounds:[14,12,228,232]}];var Bt=["tops_rack","outerwear_rack","dresses_rack","bottoms_rack","tops_bin","bottoms_bin","beauty_vanity","shoes_box","jewelry_case","paid_corner","mezzanine_rack","vip_lounge"];function of(i){if(i.vipOnly||i.paidCorner)return i.station;let e=[...i.id].reduce((t,n)=>31*t+n.charCodeAt(0)>>>0,0);return i.category==="beauty"||/发箍|头花|发饰|发夹|发带|发圈|发卡/.test(i.name)?"beauty_vanity":e%5===0&&i.styles.some(t=>/复古|千禧|甜酷|辣妹|街头|摇滚|朋克|机车/.test(t))?"mezzanine_rack":i.category==="outerwear"?"outerwear_rack":i.category==="tops"?e%2?"tops_rack":"tops_bin":i.station==="bottoms_bin"?e%2?"bottoms_rack":"bottoms_bin":i.station}var Gi=i=>"g"+String(i).padStart(2,"0"),rf=[["\u521A\u521A\u5206\u624B",11,1,4],["\u590D\u4EC7\u5973\u914D",22,20,13],["\u5343\u79A7\u8FA3\u59B9Y2K",16,3,5],["\u6D1B\u4E3D\u5854\u751C\u7F8E",10,19,8],["\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",15,24,18],["\u672A\u6765\u4E4B\u7EA6",16,2,11],["\u8FD0\u52A8\u5C11\u5973",9,6,4],["\u751C\u5FC3\u5C11\u5973",10,5,15],["\u795E\u79D8\u7CBE\u7075",17,25,28],["\u5929\u9E45\u4E4B\u821E",8,21,18],["\u51AC\u65E5\u6D6A\u6F2B",12,1,10],["\u68A6\u4E2D\u7684\u5A5A\u793C",28,24,27]].map(([i,...e],t)=>({id:"base"+t,name:i,group:"story",keywords:[i],tags:[i],hint:"\u7528\u559C\u6B22\u7684\u5355\u54C1\u8BE0\u91CA\u300C"+i+"\u300D\u3002",previewIds:e.map(Gi)})),Wc=["tops","skirts","pants","dresses","outerwear","shoes","bags","jewelry","extras","beauty"],Dn=i=>typeof i=="string"&&!!i.trim(),ds=i=>Array.isArray(i)&&i.every(Dn),P0=i=>Array.isArray(i)&&i.length>0&&i.every(e=>Dn(e==null?void 0:e.id))&&new Set(i.map(e=>e.id)).size===i.length;function af(i){let e=new Set(i.map(t=>t.id));return zi.every(t=>e.has(t.id))&&Bt.every(t=>i.filter(n=>n.station===t).length>=6)}function L0(i){return i.every(e=>Dn(e.file)&&Dn(e.name)&&Wc.includes(e.category)&&ds(e.styles)&&e.styles.length&&Dn(e.color)&&Dn(e.rarity)&&Bt.includes(e.station)&&Number.isSafeInteger(e.price)&&e.price>0&&e.priceType===(e.station==="paid_corner"?"bean":"cash")&&e.vipOnly===(e.station==="vip_lounge")&&e.paidCorner===(e.station==="paid_corner")&&Dn(e.thumb)&&["S1_LAUNCH","S2_SEASON","S3_SEASON","S4_SEASON"].includes(e.releaseWave))&&af(i.map(e=>({...e,station:of(e)})))}function Xc(i,e){if(!e)return!1;let t=e.tags??e.keywords??[];if(t.length===1)return i.styles.includes(t[0]);let n=Number(t.includes(i.color));for(let s of i.styles)if(t.includes(s)&&++n>=2)return!0;return!1}function $c(i,e){if(!["all","s1_launch"].includes(e))throw new RangeError("\u672A\u77E5\u8D27\u6C60 "+e);let t=i.allGarments??i.garments;if(e==="all"||t===zi)return t;let n=t.filter(s=>s.releaseWave==="S1_LAUNCH");if(!af(n))throw new RangeError("\u9996\u53D1\u6C60\u7F3A\u5C11\u57FA\u7840\u6B3E\u6216\u8D27\u67DC\u5E93\u5B58\u4E0D\u8DB3");return n}async function lf(i=globalThis.fetch,e=null,t={}){let n=typeof t=="string"?t:t.poolMode??(e==null?void 0:e.poolMode)??"all";async function s(y,m,p){try{let _=e==null?void 0:e[y];if(!e||!e.garments&&!e.themes&&!e.lookbooks){let E=await i("./data/"+y+".json",{cache:"no-store",signal:AbortSignal.timeout(1e4)});if(!E.ok)return p;_=await E.json()}if(P0(_)&&m(_))return _}catch{}return p}let[r,o,c]=await Promise.all([s("garments",L0,zi),s("themes",y=>y.length>=3&&y.every(m=>Dn(m.name)&&ds(m.tags)&&ds(m.keywords)&&ds(m.previewIds)&&m.previewIds.length===3&&(!m.lookbookIds||ds(m.lookbookIds))),rf),s("lookbooks",y=>y.every(m=>Dn(m.name)&&Number.isInteger(m.refIndex)&&Dn(m.file)&&Dn(m.thumb)&&ds(m.styles)&&Dn(m.color)&&ds(m.splitItemIds)),[])]),a=r===zi?r:r.map(y=>({...y,station:of(y)})),l=$c({allGarments:a},n),u=new Map(l.map(y=>[y.id,y])),h=c.filter(y=>!u.has(y.id)),d=new Map(h.map(y=>[y.id,y])),f=o.map((y,m)=>({...y,previewIds:y.previewIds.map((p,_)=>u.has(p)?p:rf[m%12].previewIds[_]),lookbookIds:(y.lookbookIds??[]).filter(p=>d.has(p)).slice(0,3)})),g=new Map(a.map(y=>[y.id,y]));return{garments:l,allGarments:a,allItems:g,themes:f,items:u,lookbooks:h,lookbookMap:d,poolMode:n}}var $n=i=>ft(i,"bean",36),N0=["\u9AD8\u5B9A\u76F4\u552E","\u9053\u5177","\u80CC\u666F","\u793C\u7269","\u73B0\u91D1"],D0=["\u6BCF\u65E5","\u5728\u7EBF\u65F6\u957F","\u4EFB\u52A1"],U0=["bean","board","wheel","gift","cash"],O0=["clock","gift","board"];function cf(i,e,t,n,s,r,o=""){return wt(i,`<nav>${e.map((c,a)=>re(s+":"+a,Ae(t[a],46)+c,n===a?"pink":"")).join("")}</nav><section class="page">${r}</section>${o}`,"club")}var uf=(i,e)=>`<div class="ribbonTitle">${i}<div>${as(e,"bean")}</div></div>`;function hf(i){let{state:e,ui:t,draw:n,open:s,modal:r,pay:o,editor:c,audio:a}=i,{player:l,commerce:u,session:h,catalog:{allItems:d,allGarments:f,lookbooks:g,lookbookMap:y}}=e,m=()=>oa(l),p=(N=0)=>{t.tab=+N,r("shop")},_=(N=0)=>{t.reward=+N,r("gift")};function E(){let N=y.get("rr43_11")??d.get("g19");return`<div class="vipPage">
   <div class="showcase"><div>${Ae("crown",56)} VIP \u5C0A\u4EAB\u5178\u85CF</div>${N?Mt(N,!0)+"<small>\u2726 \u68A6\u5E7B\u9AD8\u5B9A\u793C\u670D \u2726</small>":"<small>\u672C\u671F\u5DF2\u552E\u7F44</small>"}</div>
   <div class="features"><h2>${Ae("crown",60)} \u8D35\u5BBE\u4E13\u4EAB\u7279\u6743</h2>
   ${["\u8FDB\u5165 VIP \u5C55\u5385\uFF0C\u9009\u8D2D\u9650\u5B9A\u5355\u54C1","\u5168\u5E97\u5546\u54C1\u4EAB\u53D7 10% \u6298\u6263","\u7559\u8D27\u9501\u5355\uFF0C\u4FDD\u7559\u81F3\u4E0B\u6B21\u4E0A\u65B0","\u6BCF\u65E5\u9886\u53D6 750 \u73B0\u91D1","\u7ED3\u7B97\u73B0\u91D1\u989D\u5916 +25%","VIP \u4E13\u5C5E\u94ED\u724C\u4E0E 5 \u4E2A\u989D\u5916\u753B\u518C\u680F\u4F4D"].map((J,fe)=>`<div>${Ae(["shop","cash","lock","gift","cup","album"][fe],43)} ${J}</div>`).join("")}
   ${l.vip?re("open:vip_lounge","\u8FDB\u5165 VIP \u5C55\u5385","green"):re("activate",$n(qt.vip)+" \u5F00\u901A VIP","green")}</div></div>`}function S(N){if(!N){let fe=e.store.stock.shelves.paid_corner;return uf("\u672C\u671F\u9AD8\u5B9A\u63A8\u8350",l)+'<div class="coutureGrid">'+fe.map(H=>{let pe=d.get(H);return re("find:"+H,Mt(pe)+"<strong>"+ot(pe.name)+"</strong>"+$n(u.price(pe)))}).join("")+(fe.length?"":"<p>\u672C\u671F\u5DF2\u552E\u7F44</p>")+"</div>"}let J=uf(["","\u5B9E\u7528\u9053\u5177","\u7A7F\u642D\u677F\u80CC\u666F","\u4EBA\u6C14\u793C\u7269","\u65F6\u5C1A\u73B0\u91D1\u5305"][N],l);return N===1?J+`<div class="passes">${Object.entries(xi).map(([fe,[H,pe,I,V]])=>`<div>${Ae(V,54)}<div>${H}<small>${I}</small></div>${re("pass:"+fe,l.passes[fe]?"\u2713 \u5DF2\u5F00\u901A":$n(pe),l.passes[fe]?"":"green")}</div>`).join("")}</div>`:N===4?J+`<div class="cashLine">\u73B0\u91D1\u4F59\u989D\u3000${ft(l.cash)}</div><div class="packs">${Ws.map(([fe,H,pe],I)=>re("exchange:"+I,`<em class="btn ${I?"pink":"gold"}">${pe}</em>${_a(I)}<b>${Vt(fe)}</b><span class="btn green">${$n(H)}</span>`,"pack")).join("")}</div>`:N===2?J+`<div class="bgGrid">${Xs.slice(4).map((fe,H)=>re("paper:"+(H+4),ga(H+4)+fe+(l.vip||l.passes["bg"+(H+4)]?'<span class="bgStatus">'+((e.phase==="edit"?e.run.board.bg:l.background)===H+4?"\u4F7F\u7528\u4E2D":"\u5DF2\u62E5\u6709")+"</span>":'<span class="btn green">'+$n(ls[H+4])+"</span>"))).join("")}</div>`:J+`<div class="presents">${Lc.map(([fe,H,pe,I],V)=>re("send:"+V,`<b>${H}</b>${fe}<small>\u4EBA\u6C14 +${Vt(I)}</small><span class="btn green">${V>1?$n(pe):V===0?"\u6BCF\u65E5\u514D\u8D39":ft(pe)}</span>`)).join("")}</div><p>\u9001\u7ED9\u672C\u573A\u9020\u578B\u5E08\uFF0C\u4E3A\u81EA\u5DF1\u7D2F\u79EF\u4EBA\u6C14\u3002\u91D1\u8C46\u793C\u7269\u9644\u5E26\u5168\u5C4F\u64AD\u62A5\u3002</p>`}function A(N){let J=cs(),fe=Oc(l,J),H=l.lastDay===J;if(N===1){let pe=da.reduce((I,[,V])=>I+V,0);return`<div class="ribbonTitle">\u5728\u7EBF\u65F6\u957F</div><div class="timeRewards">
        <aside>${Ae("gift",146)}<strong data-elapsed></strong>\u5DF2\u5728\u7EBF
        <small>\u5168\u90E8\u5956\u52B1</small><b>+${Vt(pe)} \u73B0\u91D1</b></aside>
        <section>${da.map(([I,V],Q)=>{let ye=h.taken["time"+Q];return re("claim:time"+Q,`<span>${I} \u5206\u949F</span><strong>${Ae(Q===11?"gift":"cash",42)} +${V}</strong>
          <small data-online="${I*60}">${ye?"\u2713 \u5DF2\u9886\u53D6":"\u8FDB\u884C\u4E2D"}</small>`,ye?"taken":"")}).join("")}</section></div>
        <div class="hourTrack"><i></i><b></b></div>`}return N===2?'<div class="ribbonTitle">\u672C\u5C40\u4EFB\u52A1</div><div class="missions">'+Dc.map(([pe,I,V,Q],ye)=>{let Te="task"+ye,Me=h[I]>=V;return`<div>${Ae("board",61)}<div>${pe}<small>${Math.min(h[I],V)} / ${V}</small></div>+${ft(Q)}${re("claim:"+Te,h.taken[Te]?"\u5DF2\u9886\u53D6":Me?"\u9886\u53D6":"\u8FDB\u884C\u4E2D",Me&&!h.taken[Te]?"green":"")}</div>`}).join("")+"</div>":`<div class="ribbonTitle">${Ae("gift",52)} \u8FDE\u7EED\u7B7E\u5230 7 \u5929</div>
  <div class="days">${Nc.map((pe,I)=>`<div class="${I===fe?"currentDay":""}"><div>\u7B2C ${I+1} \u5929</div>
   ${_a([0,1,2,2,3,3,4][I])}
   <small>\u65F6\u5C1A\u73B0\u91D1</small>
   <b>+${Vt(pe)}</b>${I<fe||I===fe&&H?"<em>\u2713</em>":""}</div>`).join("")}</div>
   ${re("claim:daily",H?"\u4ECA\u65E5\u5DF2\u9886\u53D6":Ae("gift",43)+" \u9886\u53D6","green claimDay")}
   <div class="extras">${re("claim:group",Ae("heart",43)+" \u5173\u6CE8 / \u8BA2\u9605 / \u70B9\u8D5E\u4F5C\u8005 "+(l.group?"\u5DF2\u9886\u53D6":"+"+ft(250,"cash",37)),"pink")}${re("claim:vip",Ae("crown",49)+" VIP \u6BCF\u65E5 "+(l.vipDay===J?"\u5DF2\u9886\u53D6":"+"+ft(750,"cash",37)),"gold")}</div>`}function v(N=!1){let J=!!t.private,fe=(H,pe,I)=>re("privacy:"+Number(H),Ae(I,37)+pe,J===H?"pink":"");return wt("\u6211\u7684\u9020\u578B\u4E66",`<header class="bookBar">
       <strong>${Ae("album",42)} ${l.album.length} / ${m()} \u9020\u578B</strong>
       ${fe(!1,"\u516C\u5F00","eye")}${fe(!0,"\u79C1\u4EBA","lock")}
       <b>\u2661 ${l.album.reduce((H,pe)=>H+(pe.likes||0),0)}</b>
       ${l.holds.size?re("holds","\u6211\u7684\u7559\u8D27 \xB7 "+l.holds.size,"gold"):""}
       ${re("slots",Ae("album",40)+"\u66F4\u591A\u680F\u4F4D","green")}
      </header><div class="books">
        ${re("board",'<span><i class="btn pink">'+Ae("plus",45)+"</i></span>\u5168\u65B0\u9020\u578B","newLook")}
        ${l.album.map((H,pe)=>!!H.private===J?re("read:"+pe,Nn(H.board,!1,!0)+ot(H.title)):"").join("")}
      </div>
      ${N?`<section class="expandAlbum" role="dialog" aria-label="\u6269\u5C55\u753B\u518C"><h2>\u6269\u5C55\u753B\u518C</h2>
        <p>\u6C38\u4E45\u589E\u52A0 5 \u4E2A\u9020\u578B\u680F\u4F4D\uFF0C\u5F53\u524D\u5171 ${m()} \u4E2A\u3002</p>
        ${re("album","\u53D6\u6D88")}${re("addSlots",$n(qt.slots)+" \u786E\u8BA4\u6269\u5C55","green")}</section>`:""}`,"library"+(N?" expanding":""))}function x(){return wt("\u670D\u52A1\u5668",`<div class="serverCards">${Object.entries(Ln).map(([N,J])=>{let fe=l.mode===N,H=N==="pro"&&gi(l)<15;return`<section><h2><i>${Ae(J.icon,65)}</i>${J.name}</h2>
      <p>${J.desc}</p><strong>${fe?"\u5F53\u524D\u6240\u5728 \xB7 ":""}${Vt(J.online)} \u4EBA\u5728\u7EBF</strong>
      ${re("mode:"+N,H?Ae("lock",39)+" Lv.15 \u89E3\u9501":fe?"\u2713 \u5F53\u524D\u6240\u5728":"\u5207\u6362\u8D5B\u573A",H?"locked":fe?"green":"pink")}</section>`}).join("")}</div>`,"servers")}let M={tab:"items",wave:"all",cat:"all",page:0},R={common:"\u666E\u901A",rare:"\u7A00\u6709",epic:"\u53F2\u8BD7",couture:"\u9AD8\u5B9A"},w="\u5168\u90E8 \u4E0A\u88C5 \u534A\u88D9 \u88E4\u88C5 \u8FDE\u8863\u88D9 \u5916\u5957 \u978B\u5C65 \u5305\u888B \u73E0\u5B9D \u914D\u9970 \u7F8E\u5986".split(" "),L=N=>l.owned.has(N.id);function F(N,J=!1){let fe=L(N)?"\u5DF2\u62E5\u6709":J?"\u5F85\u6DD8\u8D27":"\u672A\u89E3\u9501",H=Qn[Bt.indexOf(N.station)];return re("find:"+N.id,Mt(N)+`<div><b>${R[N.rarity]}</b> \xB7 ${fe}</div><small>${ot(N.name)}</small><span>${H}</span>`,"itemCard "+N.rarity+(N.name.length>16?" longName":"")+(L(N)?" collected":""),N.name)}function U(N){return re("look:"+N.id,Mt(N)+"<small>"+ot(N.name)+"</small>","inspiration")}function q(){let N=y.get(t.lookId),J=[...new Set([...N.splitItemIds,...N.nativeItemIds??[]])].map(fe=>d.get(fe)).filter(Boolean);return wt(N.name,`<div class="outfit">
      <div>${Mt(N,!0)}<strong>${N.styles.slice(0,3).map(ot).join(" \xB7 ")}</strong></div>
      <section><div class="partsTitle">\u5173\u8054\u5355\u54C1\u3000${J.length} \u4EF6\u3000\xB7\u3000\u5DF2\u62E5\u6709 ${J.filter(L).length}</div>
      <div class="parts">${J.map(fe=>F(fe,!0)).join("")||"<p>\u8FD9\u5957\u7A7F\u642D\u4EC5\u4F9B\u7075\u611F\u53C2\u8003\uFF0C\u6682\u65E0\u5173\u8054\u5355\u54C1\u3002</p>"}</div></section>
    </div>${re("discover","\u8FD4\u56DE\u56FE\u9274","pink")}`,"lookDetail")}function X(){let{tab:N,wave:J,cat:fe}=M,H=N==="looks",pe=f.filter(L).length,I=H?g:f.filter(ie=>(J==="all"||J==="s1"==(ie.releaseWave==="S1_LAUNCH"))&&(fe==="all"||ie.category===fe)),V=H?12:24,Q=Math.max(1,Math.ceil(I.length/V)),ye=M.page=Math.max(0,Math.min(Q-1,M.page)),Te=I.slice(ye*V,(ye+1)*V),Me=`<nav class="discoveryTabs">
      ${re("catalogTab:items",Ae("wardrobe",37)+"\u5355\u54C1\u56FE\u9274\uFF08"+Vt(f.length)+"\uFF09",H?"":"pink")}
      ${re("catalogTab:looks",Ae("album",37)+"\u7A7F\u642D\u7075\u611F\uFF08"+g.length+" \u5957\uFF09",H?"pink":"")}
      <strong>\u5DF2\u62E5\u6709 ${Vt(pe)}\u3000\xB7\u3000\u672A\u89E3\u9501 ${Vt(f.length-pe)}</strong>
      <progress value="${pe}" max="${f.length}"></progress></nav>`,te=`<div class="waves">${[["all","\u5168\u90E8 "+Vt(f.length)],["s1","\u7ECF\u5178\u5E38\u9A7B"],["reserve","\u5178\u85CF\u6269\u5145"]].slice(0,f.length<480?1:3).map(([ie,ae])=>re("wave:"+ie,ae,J===ie?"pink":"")).join("")}
      <span>\u6536\u96C6\u5956\u52B1</span>${Uc.filter(ie=>ie<=f.length).map(ie=>re("claim:goal"+ie,Ae(l.redeemed["goal"+ie]?"chestOpen":"chest",36)+ie+" \u4EF6"+(l.redeemed["goal"+ie]?" \u2713":""),pe>=ie&&!l.redeemed["goal"+ie]?"green readyChest":"","\u9886\u53D6 "+ie*10+" \u73B0\u91D1")).join("")}</div>
      <nav class="catList">${["all",...Wc].map((ie,ae)=>re("catalogCat:"+ie,w[ae],fe===ie?"pink":"")).join("")}</nav>`,ce=`<footer class="pager">\u5171 ${Vt(I.length)} ${H?"\u5957":"\u4EF6"}
      ${re("turn:0","\u9996\u9875")} ${re("turn:"+(ye-1),"\u4E0A\u4E00\u9875")}<b>${ye+1} / ${Q}</b>
      ${re("turn:"+(ye+1),"\u4E0B\u4E00\u9875")} ${re("turn:"+(Q-1),"\u672B\u9875")}</footer>`,$=[0,1].map(ie=>g[(ye*2+ie+(ie?28:6))%g.length]).filter(Boolean),O=H?'<div class="inspirations">'+Te.map(U).join("")+"</div>":te+`<div class="catalogSpread"><div class="discovery">${Te.map(ie=>F(ie)).join("")||"<p>\u6682\u65E0\u8BE5\u7C7B\u5355\u54C1</p>"}</div>
      <aside><b>\u2726\u3000\u7075\u611F\u7CBE\u9009\u3000\u2726</b>${$.map(U).join("")}${re("catalogTab:looks","\u5168\u90E8\u7A7F\u642D \u203A","gold")}</aside></div>`;return wt("\u56FE\u9274",Me+O+ce,"catalogView")}function ne(N,J){M[N]=J,N!=="page"&&(M.page=0),r("discover")}function Y(N){let J=us.map((fe,H)=>({name:fe,i:H,value:N?H?[0,1890,3588,977,2286,680][H]:l.popularity:H?l.scores[fe]||0:l.stars})).sort((fe,H)=>H.value-fe.value);return wt("\u6392\u884C\u699C",`<div class="summary">${re("rankTab:0","\u672C\u670D\u9B45\u529B\u661F\u699C",N?"":"pink")}${re("rankTab:1","\u5168\u670D\u4EBA\u6C14\u699C",N?"pink":"")}</div><div class="leaders">${J.map(({name:fe,i:H,value:pe},I)=>`<div>${["\u{1F947}","\u{1F948}","\u{1F949}"][I]||I+1}\u3000${jr[H]}\u3000${fe}${!H&&l.vip?" \xB7 VIP":""}<b>${N?"\u2665":"\u2605"} ${Vt(pe)}</b></div>`).join("")}</div><small>\u79BB\u7EBF\u6A21\u62DF\u699C \xB7 ${N?"\u8D60\u9001\u793C\u7269\u63D0\u5347\u4EBA\u6C14":"\u53C2\u8D5B\u8D62\u53D6\u9B45\u529B\u661F"}</small>`)}function oe(N){switch(N){case"albumFull":return wt("\u753B\u518C\u5DF2\u6EE1","<p>\u53EF\u8FD4\u56DE\u7EE7\u7EED\u7F16\u8F91\uFF0C\u6216\u653E\u5F03\u672C\u6B21\u521B\u4F5C\u3002</p>"+re("continue","\u653E\u5F03\u521B\u4F5C"));case"info":return wt(e.lastTheme.name,`<div class="summary">${e.lastTheme.keywords.map(ot).join(" \xB7 ")}</div><p>${ot(e.lastTheme.hint)}</p>${re("close","\u77E5\u9053\u4E86","pink")}`);case"colors":return wt("\u9009\u62E9\u989C\u8272",'<div class="colorBox">'+c.colors()+"</div>");case"capacity":return wt("30 \u683C\u5927\u7A7F\u642D\u677F","<p>\u6C38\u4E45\u6269\u5145\u81F3 30 \u4EF6\uFF0C\u4FDD\u7559\u5F53\u524D\u642D\u914D\uFF0C\u7EE7\u7EED\u6DFB\u52A0\u5355\u54C1\u3002</p>"+re("pass:large",$n(xi.large[1])+" \u5F00\u901A","green"));case"trial":return wt("\u4FDD\u7559\u8BD5\u7528\u67D3\u8272\uFF1F","<p>\u89E3\u9501\u67D3\u8272\u5957\u88C5\u5373\u53EF\u6C38\u4E45\u4FDD\u7559\uFF0C\u4E5F\u53EF\u4EE5\u8FD8\u539F\u539F\u8272\u540E\u7EE7\u7EED\u3002</p>"+re("strip","\u6E05\u9664\u8BD5\u67D3\u5E76\u7EE7\u7EED")+re("pass:dye",$n(xi.dye[1])+" \u89E3\u9501\u5E76\u7EE7\u7EED","green"));case"unlockBg":return wt(Xs[t.background],ga(t.background)+re("vip","\u5F00\u901A VIP","gold")+re("paper:"+t.background,$n(ls[t.background])+" \u89E3\u9501\u80CC\u666F","green"));case"vip":return wt("\u8D35\u5BBE VIP \u4E13\u4EAB\u7279\u6743",E(),"vipOnly");case"cheer":return wt("\u9001\u7ED9 "+e.run.entries[e.run.page].name,S(3),"cheerPanel");case"shop":return cf("\u65D7\u8230\u5546\u5E97",N0,U0,t.tab??0,"tab",S(t.tab??0));case"gift":return cf("\u5956\u52B1",D0,O0,t.reward,"rewards",A(t.reward));case"bean":return wt(t.gap?"\u91D1\u8C46\u4E0D\u8DB3":"\u91D1\u8C46\u4F59\u989D",`<div class="summary">${$n(l.bean)} \u91D1\u8C46</div>
        <p>${t.gap?"\u8FD8\u5DEE "+t.gap+" \u91D1\u8C46\u3002":""}\u5F53\u524D\u4E3A\u6F14\u793A\u94B1\u5305\uFF0C\u53EF\u8BD5\u8D2D\u5546\u54C1\uFF0C\u4E0D\u6D89\u53CA\u771F\u5B9E\u4ED8\u6B3E\u3002</p>${re("close","\u77E5\u9053\u4E86","pink")}`);case"servers":return x();case"slots":return v(!0);case"zoom":{let J=l.top3Looks[t.zoom];return wt(["\u51A0\u519B","\u4E9A\u519B","\u5B63\u519B"][t.zoom]+" \xB7 "+ot(J.name),'<div class="enlarged">'+Nn(J.board,!1,!0)+"</div>"+[1,0,2].map(fe=>re("zoom:"+fe,["\u51A0\u519B","\u4E9A\u519B","\u5B63\u519B"][fe],t.zoom===fe?"gold":"")).join(""))}case"album":return v();case"read":case"removeLook":{let J=l.album[t.look];return wt(N==="read"?J.title:"\u786E\u5B9A\u79FB\u9664\u8FD9\u5F20\u9020\u578B\uFF1F",`<div class="readLook">${Nn(J.board,!1,!0)}</div>${re("album","\u8FD4\u56DE\u753B\u518C")}${re("visibility",J.private?"\u8BBE\u4E3A\u516C\u5F00":"\u8BBE\u4E3A\u79C1\u4EBA","gold")}${re("remix","\u7F16\u8F91\u9020\u578B","pink")}${re(N==="read"?"removeLook":"erase",N==="read"?"\u79FB\u9664":"\u786E\u8BA4\u79FB\u9664")}`)}case"lookDetail":return q();case"discover":return X();case"rank":return Y(0);case"popular":return Y(1);case"settings":case"more":return wt("\u66F4\u591A\u4E0E\u8BBE\u7F6E",`<div class="level"><b>${Ae("cup",56)} \u7B49\u7EA7 Lv.${gi(l)}</b><span>\u7ECF\u9A8C ${l.xp%250} / 250</span>
          <progress value="${l.xp%250}" max="250"></progress>
          <p>\u8FBE\u5230 Lv.15 \u89E3\u9501\u300C\u4E13\u4E1A\u7248\u300D\u8D5B\u573A \xB7 6 \u5206\u949F / 1.5\xD7 \u73B0\u91D1 / 20 \u4EF6\u5BB9\u91CF</p>
          <small>\u6BCF\u8F6E\u53C2\u8D5B +50 \u7ECF\u9A8C\uFF0C\u6BCF\u6B21\u5347\u7EA7\u8D60\u9001 ${aa} \u73B0\u91D1</small></div>
          <div class="settingsGrid">${[["music","\u80CC\u666F\u97F3\u4E50"],["effects","\u4EA4\u4E92\u97F3\u6548"]].map(([J,fe])=>re("setting:"+J,fe+"\u3000"+(l.settings[J]?"\u5F00":"\u5173"),l.settings[J]?"green":"")).join("")}
          ${l.mode==="free"?re("servers","\u5207\u6362\u8D5B\u573A","pink"):re("toggle",l.joined?"\u53D6\u6D88\u62A5\u540D":"\u62A5\u540D\u4E0B\u8F6E","pink")}</div>
          <input id="coupon" placeholder="\u8F93\u5165\u5151\u6362\u7801" maxlength="24">${re("redeem","\u5151\u6362","green")}`,"settingsPanel");default:return null}}function K(N){if(N==="vip"&&!l.vip)return r("vip");let J=Dd(e,N);J?(a.fx("buy"),n(),lt("\u5DF2\u9886\u53D6\u3000+"+ft(J))):lt("\u5C1A\u672A\u8FBE\u6210\u6216\u5DF2\u7ECF\u9886\u53D6")}return{handlers:{shop:()=>p(),tab:p,gift:()=>_(),rewards:_,claim:K,mode:N=>{if(N==="pro"&&gi(l)<15)return lt("\u8FBE\u5230 Lv.15 \u5373\u53EF\u8FDB\u5165\u4E13\u4E1A\u7248");e.switchMode(N,Date.now()/1e3)?lt("\u5DF2\u5207\u6362\u81F3"+Ln[N].name):r(null)},privacy:N=>{t.private=!!+N,r("album")},visibility:()=>{let N=l.album[t.look];t.private=N.private=!N.private,e.save(),r("read")},addSlots:()=>o(()=>u.spend(qt.slots,()=>l.slots+=5,"bean","album.slots"),()=>{e.modal="album",n(),lt("\u5DF2\u589E\u52A0 5 \u4E2A\u9020\u578B\u680F\u4F4D")}),pass:N=>{if(l.passes[N])return lt("\u5DF2\u62E5\u6709\u6B64\u9053\u5177");let J=e.modal==="trial";o(()=>u.spend(xi[N][1],()=>l.passes[N]=!0,"bean","pass."+N),()=>{if(a.fx("buy"),J)return i.finish();let fe=e.modal==="capacity"&&N==="large"&&d.get(t.pendingLayer);if(t.pendingLayer=null,e.modal!=="shop"&&(e.modal=null),fe)return c.add(fe);n(),lt("\u5DF2\u5F00\u901A \xB7 "+xi[N][0])})},paper:N=>{let J=+N,fe=()=>{l.background=J,e.save(),e.phase==="edit"?c.changeBg(J):n()};if(l.vip||l.passes["bg"+N])return fe();o(()=>u.spend(ls[J],()=>l.passes["bg"+N]=!0,"bean","bg."+N),()=>{a.fx("buy"),fe(),lt("\u5DF2\u89E3\u9501 \xB7 "+Xs[J])})},send:N=>{let[J,fe,H,pe]=Lc[N],I=cs();if(+N==0&&l.roseDay===I)return lt("\u4ECA\u5929\u5DF2\u8D60\u9001\u514D\u8D39\u73AB\u7470");o(()=>u.spend(H,()=>{l.popularity+=pe,+N||(l.roseDay=I)},+N>1?"bean":"cash","gift."+N),()=>{e.modal==="cheer"?r(null):n(),a.fx("cheer");let V=e.phase==="review"?"\u9001\u7ED9"+e.run.entries[e.run.page].name:"\u9001\u51FA";lt(`<span class="broadcast">${fe}\u3000${V}\u300C${J}\u300D\u3000\u4EBA\u6C14 +${Vt(pe)}\u3000${fe}</span>`)})},redeem:()=>{let N=st("#coupon").value.trim().toUpperCase();if(!["THRIFT888","SUGAR2026"].includes(N))return lt("\u5151\u6362\u7801\u65E0\u6548");K(N)},setting:N=>{l.settings[N]=!l.settings[N],a.sync(),e.save(),i.debugBar(),n()},read:N=>{t.look=+N,r("read")},erase:()=>{l.album.splice(t.look,1),e.save(),r("album")},remix:()=>i.practice(l.album[t.look]),catalogTab:N=>ne("tab",N),wave:N=>ne("wave",N),catalogCat:N=>ne("cat",N),turn:N=>ne("page",Number(N)),look:N=>{t.lookId=N,r("lookDetail")},find:N=>{if(l.owned.has(N)){t.inspectBack=e.modal,t.id=N,r("inspect");return}let J=d.get(N).station;l.stock.shelves[J].includes(N)?s(J,N):lt("\u6682\u672A\u5230\u8D27\uFF0C\u8BF7\u7B49\u4E0B\u6B21\u4E0A\u65B0")},rankTab:N=>r(+N?"popular":"rank"),saveLook:()=>{let N=e.run;if(!N||N.saved||!N.practice&&(!N.me||e.phase!=="result"))return;if(!N.board.layers.length)return lt("\u8BF7\u5148\u4E3A\u9020\u578B\u6DFB\u52A0\u5355\u54C1");if(!N.editing&&l.album.length>=m())return lt("\u753B\u518C\u5DF2\u6EE1\uFF0C\u8BF7\u5148\u79FB\u9664\u65E7\u9020\u578B");let J=structuredClone(N.practice?N.board:N.me.board);N.editing?N.editing.board=J:(N.practice||(t.private=!1),l.album.unshift({title:N.practice?"\u81EA\u7531\u642D\u914D "+(l.album.length+1):e.lastTheme.name,theme:e.lastTheme.id,board:J,private:!!t.private})),N.saved=!0;let fe=e.save();n(),lt(fe?"\u5DF2\u4FDD\u5B58\u81F3\u6211\u7684\u9020\u578B\u4E66":"\u5B58\u50A8\u4E0D\u53EF\u7528\uFF0C\u4EC5\u672C\u6B21\u4F1A\u8BDD\u53EF\u67E5\u770B")}},dialog:oe}}var df=[[53,57,60,64,67],[52,55,59,62,67],[50,53,57,60,64],[48,53,55,58,62],[53,57,60,64,69],[52,55,59,62,65],[50,53,57,60,65],[48,52,55,59,62]],F0=[[69,67],[64,62],[65,69],[67,62],[72,69],[67,65],[64,60],[62,64]];function ff(i){let e,t,n,s,r,o=0;function c(){e&&(t.gain.setTargetAtTime(i.music?.31:0,e.currentTime,.03),n.gain.setTargetAtTime(i.effects?.55:0,e.currentTime,.02))}function a(){if(window.AudioContext){if(!e){e=new AudioContext;let g=e.createBiquadFilter(),y=e.createDynamicsCompressor();g.type="lowpass",g.frequency.value=1390,g.Q.value=.36,g.connect(y).connect(e.destination),t=e.createGain(),n=e.createGain(),t.connect(g),n.connect(g),s=e.createBuffer(1,e.sampleRate,e.sampleRate);let m=s.getChannelData(0);for(let p=0;p<m.length;p++)m[p]=Math.random()*2-1;r=e.currentTime+.08,c(),d(),setInterval(d,180)}e.state==="suspended"&&e.resume()}}for(let g of["pointerdown","keydown"])window.addEventListener(g,a,{capture:!0});document.addEventListener("visibilitychange",()=>{document.hidden?e==null||e.suspend():e==null||e.resume()});function l(g,y,m,p,_,E=.022){let S=e.createGain();S.gain.setValueAtTime(0,m),S.gain.linearRampToValueAtTime(p,m+E),S.gain.exponentialRampToValueAtTime(1e-4,m+_),g.connect(S).connect(y),g.start(m),g.stop(m+_+.03)}function u(g,y,m,p,_){let E=440*2**((g-69)/12);for(let[S,A,v]of[[1,1,1],[2.003,.19,.43],[3.01,.05,.22]]){let x=e.createOscillator();x.frequency.value=E*S,l(x,_,y,m*A,p*v)}}function h(g,y,m){let p=e.createBufferSource();p.buffer=s,l(p,m,g,y,.32,.056)}function d(){if(r<e.currentTime&&(r=e.currentTime+.05),r>e.currentTime+.45)return;let g=60/76,y=o++%8;if(i.music){df[y].forEach((m,p)=>u(m,r+p*.021,p?.083:.155,3.5,t)),u(df[y][0],r+g*2.04,.092,1.87,t),F0[y].forEach((m,p)=>u(m,r+g*(1.56+p*1.27),.085,1.95,t));for(let m of[1.01,3.02])h(r+g*m,.048,t)}r+=4*g}function f(g,y){if(!e||!i.effects)return;let m=e.currentTime+.008;(g==="cloth"||g==="lid")&&(h(m,.26,n),h(m+.104,.18,n));let p={buy:[60,64,69],dye:[62,67,71],lid:[48,55],rate:[[53,57,60,64,67][y-1]],cheer:[53,57,60,64,67,72],tap:[57]}[g];p==null||p.forEach((_,E)=>u(_,m+E*.073,g==="tap"?.057:.153,g==="cheer"?2.35:g==="tap"?.17:.86,n))}return{fx:f,sync:c,get context(){return e}}}var pf=10,B0=1.2,fs=5.98;function mf(i,e,t){let{player:n,catalog:s}=i;function r(d,f,g=0){Object.assign(i,{phase:d,modal:null,station:null,selected:null,end:f+g}),i.onChange("phase")}function o(d,f,g=!1,y={layers:[],bg:n.background}){n.starter||(Nd(n,s.allItems,["g03","g05","g09","g10","g14","g15","g13","g75"]),n.starter=!0,i.save()),i.lastTheme=d,i.run={board:structuredClone(y),practice:g,page:0,ratings:{},watch:0,saved:!1},r("edit",f,g?1/0:Ln[n.mode].seconds),i.onBoard(d)}function c(d){if(i.phase!=="edit")return;let f=i.run;if(!n.passes.dye)for(let g of f.board.layers)g.hue=0;if(f.practice)return u(d);f.entries=[{name:us[0],board:structuredClone(f.board)},...Vd(s,i.lastTheme,e)],r("loading",d,B0)}function a(d){let f=i.run;return i.phase!=="review"||!f.page||!Number.isInteger(d)||d<1||d>5?!1:(f.ratings[f.page]||i.session.votes++,f.ratings[f.page]=d,!0)}function l(d){if(i.phase!=="review")return;let f=i.run;if(f.page){f.page=(f.page+1)%f.entries.length,f.watch+=25,r("review",d,pf);return}f.rows=Hd(f.entries,f.ratings,s.allItems,i.lastTheme,n,f.watch),f.me=f.rows.find(p=>!p.i);let g=gi(n);n.xp+=50,f.levelBonus=(gi(n)-g)*aa,f.payout=f.me.total+f.levelBonus,n.cash+=f.payout,n.top3Looks=structuredClone(f.rows.slice(0,3).map(({name:p,board:_,stars:E})=>({name:p,board:_,stars:E}))),n.stars+=f.me.stars,i.session.rounds++;for(let p of f.rows)p.i&&(n.scores[p.name]=(n.scores[p.name]||0)+p.stars);let{name:y,board:m}=f.rows[0];n.champion={name:y,board:m,ids:m.layers.map(p=>p.id)},i.save(),i.onChange("champion"),r("podium",d,fs)}function u(d){i.run=null,r("lobby",d,n.mode==="free"?1/0:t)}function h(d){i.phase==="edit"&&!i.run.practice?c(d):i.phase==="loading"?(i.run.page=1,r("review",d,pf)):i.phase==="review"?l(d):i.phase==="podium"&&r("result",d)}return{begin:o,submit:c,rate:a,nextPage:l,leave:u,advance:h}}var eo=i=>i.category==="dresses"?0:["bags","jewelry","shoes"].includes(i.category)?2:1,ya=600;function Qr(i,e=Math.random){let t=i.slice();for(let n=t.length-1;n>0;n--){let s=Math.floor(e()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t}function k0(i,e){let t=2166136261;for(let n of i){let s=n.id+"@"+n.station+",";for(let r=0;r<s.length;r++)t=Math.imul(t^s.charCodeAt(r),16777619)}return"m4b/"+e+"/"+i.length+"/"+(t>>>0).toString(36)}function gf(i,e,t,n=Math.random,s={}){let{items:r}=i,o,c,a=s.theme,l=e.stock,u={shelves:{},versions:{},next:t+ya};function h(A){let v=$c(i,A);if(v!==i.garments){i.allGarments??(i.allGarments=i.garments),i.garments=v,r.clear();for(let x of v)r.set(x.id,x)}if(i.poolMode=A,c=k0(v,A),o=Object.fromEntries(Bt.map(x=>[x,v.filter(M=>M.station===x)])),v===zi)for(let x of Bt){let M=o[x];for(let R of v){if(M.length>=6)break;!R.vipOnly&&!R.paidCorner&&!M.includes(R)&&x!=="paid_corner"&&M.push(R)}}u.stamp=c,u.poolMode=A}h(s.poolMode??i.poolMode??"all");let d=(l==null?void 0:l.stamp)===c&&Number.isFinite(l.next)&&Bt.every(A=>{var x,M;let v=(x=l.shelves)==null?void 0:x[A];return Number.isSafeInteger((M=l.versions)==null?void 0:M[A])&&Array.isArray(v)&&v.length<=6&&new Set(v).size===v.length&&v.every(R=>o[A].includes(r.get(R)))});d?Object.assign(u,l):e.holds.clear(),e.stock=u;function f(){let A=a??s.currentTheme??i.currentTheme??s.upcomingTheme??i.upcomingTheme,v=typeof A=="function"?A():A;return typeof v=="string"?i.themes.find(x=>x.id===v):v}function g(A,v){var L;if(v<=0||!A.length)return[];let x=Qr(A,n);if(!((L=e.passes)!=null&&L.lucky)||v>=x.length)return x.slice(0,v);let M=F=>["rare","epic","couture"].includes(F.rarity),R=x.filter(M),w=Math.min(v,R.length,Math.floor(2*v*R.length/x.length+n()));return Qr([...R.slice(0,w),...x.filter(F=>!M(F)).slice(0,v-w)],n)}function y(A,v,x,M=1){let R=u.versions[A]=(u.versions[A]||0)+M,w=new Set;for(let[X,ne]of e.holds)ne.station===A&&(ne.until<R||e.owned.has(X)||!o[A].includes(r.get(X))?e.holds.delete(X):w.size<6&&w.add(X));let L=Math.min(o[A].length,Math.max(v,w.size)),F=o[A].filter(X=>!w.has(X.id)&&!e.owned.has(X.id)),U=new Set(u.shelves[A]),q=(X,ne)=>{for(let Y of g(X,Math.min(ne,L-w.size)))w.add(Y.id)};if(A==="vip_lounge"&&i.garments!==zi){let X=[];for(let ne of[0,1,2]){let Y=N=>eo(N)===ne,oe=[...w].filter(N=>Y(r.get(N))),K=F.filter(N=>Y(N)&&!U.has(N.id)),ee=new Set(oe);for(let N of[K.filter(J=>Xc(J,x)),K,F.filter(Y),o[A].filter(Y)]){if(ee.size===2)break;for(let J of g(N.filter(fe=>!ee.has(fe.id)),2-ee.size))ee.add(J.id)}X.push(...ee)}u.shelves[A]=X;return}if(x){let X=F.filter(oe=>Xc(oe,x)),ne=L===6?3:n()<.5?2:3,Y=X.filter(oe=>!U.has(oe.id));q(Y.length>=ne?Y:X,ne)}q(F.filter(X=>!w.has(X.id)&&!U.has(X.id)),L),q(F.filter(X=>!w.has(X.id)),L),q(o[A].filter(X=>e.owned.has(X.id)&&!w.has(X.id)),L),u.shelves[A]=[...w]}function m(A){let v=f(),x=Bt.filter(R=>!["tops_bin","vip_lounge","paid_corner"].includes(R)),M=new Set(["tops_bin","vip_lounge",Qr(x,n)[0]]);for(let R of Bt)y(R,M.has(R)?6:5,v,A)}function p(A,v){if(v){y(v,v==="paid_corner"||n()<.5?5:6,f());return}m(1),u.next=A+ya}function _(A,v=t){return A===u.poolMode?!1:(h(A),p(v),!0)}function E(A){if(t=A,i.poolMode!==u.poolMode)return _(i.poolMode,A);if(A<u.next)return!1;let v=1+Math.floor((A-u.next)/ya);return m(v),u.next+=v*ya,!0}function S(A,v){let x=u.shelves[A];x.includes(v)&&x.splice(x.indexOf(v),1),e.holds.delete(v)}return d?E(t):p(t),{stock:u,refresh:p,tick:E,remove:S,setPoolMode:_,setTheme(A){a=A}}}var z0=["\u6843\u6843\u9171","Rin","\u5C0F\u718A\u8F6F\u7CD6","Miu","\u6817\u5B50","\u96FE\u5C9B\u84DD"];function xf(i){return z0.map((e,t)=>({name:e,time:1+t*2.38,choice:Math.floor(i()*3)}))}function G0(i,e){let t=[["\u6843\u6843\u9171",7,168,27,10,14,12,17],["\u96FE\u5C9B\u84DD",2,191,320,352,330,332,331],["\u6817\u5B50\u62FF\u94C1",1,174,287,358,338,393,343]],n=[[500,376,556],[500,848,218,4],[838,598,201,9],[157,502,186,-9],[793,215,244,12],[188,188,232,-8]],s=[[19,27,10,14,12,17],[20,9,11,16,15,13],[21,22,23,18,28,17]];return t.map(([r,o,...c],a)=>{var h,d;let l=i==null?void 0:i[a];if((d=(h=l==null?void 0:l.board)==null?void 0:h.layers)!=null&&d.length&&l.board.layers.every(f=>e.has(f.id))&&Number.isInteger(l.board.bg)&&l.board.bg>=0&&l.board.bg<8)return l;let u=c.map((f,g)=>{let y="g"+String(f).padStart(2,"0");return hs(e.has(y)?y:"g"+String(s[a][g]).padStart(2,"0"),n[g])});return{name:r,board:{bg:o,layers:u}}})}var _i=45,va=16;function _f(i,e,t,n=Math.random){let s=e.read(),r=()=>e.save(s);s.top3Looks=G0(s.top3Looks.length?s.top3Looks:[s.champion],i.allItems);let o=i.poolMode,c=gf(i,s,t,n,{poolMode:o}),a=Pd(s,c,r),l={player:s,store:c,commerce:a,catalog:i,station:null,selected:null,phase:"lobby",end:s.mode==="free"?1/0:t+_i,switchMode(p,_){return!Object.hasOwn(Ln,p)||l.run||p===s.mode||p==="pro"&&gi(s)<15?!1:(s.mode=p,p!=="free"&&(s.joined=!0),Object.assign(l,{phase:"lobby",end:p==="free"?1/0:_+_i,modal:null,ballot:null}),r(),l.onChange("phase"),!0)},ballot:null,lastTheme:null,modal:null,history:[],session:{seconds:0,buys:0,rounds:0,votes:0,taken:{}},onBoard:()=>{},onChange:()=>{},save:r};c.setTheme(()=>{let p=l.ballot;return p?p.forced??p.choices[p.votes.indexOf(Math.max(...p.votes))]:l.lastTheme}),Object.assign(l,mf(l,n,_i)),r();function u(p,_=Qr(i.themes,n).slice(0,3)){l.phase!=="lobby"||!s.joined||s.mode==="free"||(l.end=p+va,l.phase="vote",l.ballot={choices:_,votes:[0,0,0],choice:null,double:!1,forced:null,ai:xf(n),participating:s.joined},l.station=l.selected=null,l.modal="vote",l.onChange("start"))}function h(p){let _=l.ballot;if(!_||!_.participating||_.forced||!_.choices[p])return;let E=_.double?2:1;_.choice!==null&&(_.votes[_.choice]-=E),_.choice=p,_.votes[p]+=E,l.onChange("vote")}function d(){let p=l.ballot;p&&(p.choice!==null&&(p.votes[p.choice]-=p.double?2:1),p.choice=null,p.participating=!1,s.joined=!1,r(),l.modal=null,l.onChange("sit"))}function f(){let p=l.ballot;return!(p!=null&&p.participating)||p.double||p.forced?{error:"unavailable"}:a.spend(qt.double,()=>{p.double=!0,p.choice!==null&&p.votes[p.choice]++},"bean","round.double")}function g(p){let _=l.ballot;return!(_!=null&&_.participating)||_.forced||!i.themes.includes(p)?{error:"unavailable"}:a.spend(s.passes.choose?0:qt.pick,()=>{_.forced=p},"bean","round.pick")}function y(p){if(c.tick(p)&&(l.selected=null,r(),l.onChange("stock")),l.phase==="lobby"&&(!s.joined||s.mode==="free")){p>=l.end&&(l.end=p+_i);return}l.phase==="lobby"&&p>=l.end?u(p):p>=l.end&&l.advance(p);let _=l.ballot;if(!_)return;for(;_.ai.length&&_.ai[0].time<=va-l.end+p;)_.votes[_.ai.shift().choice]++,l.onChange("vote");if(p<l.end)return;let E=l.lastTheme=_.forced??_.choices[_.votes.indexOf(Math.max(..._.votes))];l.history.unshift(E),l.history.length>10&&l.history.pop(),l.phase="lobby",l.ballot=null,l.end=p+_i,["vote","pick"].includes(l.modal)&&(l.modal=null),_.participating?l.begin(E,p):l.onChange("finish")}function m(p,_){s.champion={name:p,ids:_.filter(E=>i.allItems.has(E)).slice(0,6)},s.champion.ids.length&&(s.top3Looks[0]={name:p,board:{bg:7,layers:s.champion.ids.map((E,S)=>hs(E,[245+500*(S%2),175+320*Math.floor(S/2),282]))}}),r(),l.onChange("champion")}return Object.assign(l,{tick:y,start:u,choose:h,sit:d,boost:f,pick:g,champion:m})}var yf="sugar-rack.m1.v1";function qc(i){let e=!0;function t(){var s;try{let r=JSON.parse((i==null?void 0:i.getItem(yf))||"{}"),o=(c,a)=>Number.isSafeInteger(c)&&c>=0?c:a;return{cash:o(r.cash,1760),bean:o(r.bean,180),slots:o(r.slots,0),background:Number.isInteger(r.background)&&r.background>=0&&r.background<8&&(r.background<4||r.vip||(s=r.passes)!=null&&s["bg"+r.background])?r.background:0,top3Looks:Array.isArray(r.top3Looks)?r.top3Looks:[],mode:Object.hasOwn(Ln,r.mode)&&(r.mode!=="pro"||o(r.xp,0)>=3500)?r.mode:"classic",entries:Array.isArray(r.entries)?r.entries:[],contestVotes:r.contestVotes||{},vip:!!r.vip,owned:new Set(r.owned),holds:new Map(r.holds),stock:r.stock,champion:r.champion,claimed:r.claimed,passes:r.passes||{},fresh:r.fresh||{},favorites:r.favorites||{},seen:r.seen||{},xp:o(r.xp,0),stars:o(r.stars,0),popularity:o(r.popularity,0),album:Array.isArray(r.album)?r.album:[],starter:!!r.starter,settings:{music:!0,effects:!0,...r.settings,firstPerson:!1},streak:o(r.streak,0),roseDay:r.roseDay,lastDay:r.lastDay,vipDay:r.vipDay,group:!!r.group,redeemed:r.redeemed||{},scores:r.scores||{},joined:r.joined!==!1}}catch{return e=!1,qc(null).read()}}function n(s){try{return i==null||i.setItem(yf,JSON.stringify({...s,owned:[...s.owned],holds:[...s.holds]})),!!i}catch{e=!1}}return{read:t,save:n,get available(){return e}}}var fp=0,Du=1,pp=2;var Fo=1,mp=2,Nr=3,zn=0,yn=1,vn=2,Ls=0,Dr=1,Ns=2,Uu=3,Ou=4,gp=5;var Ds=100,xp=101,_p=102,yp=103,vp=104,bp=200,Mp=201,Sp=202,wp=203,Fu=204,Bu=205,Tp=206,Ap=207,Ep=208,Rp=209,Cp=210,Ip=211,Pp=212,Lp=213,Np=214,nl=0,il=1,sl=2,pr=3,rl=4,ol=5,al=6,ll=7,ku=0,Dp=1,Up=2,li=0,zu=1,Gu=2,Vu=3,Hu=4,Wu=5,Xu=6,$u=7,bu="attached",Op="detached",qu=300,Ui=301,Qi=302,Us=303,Bo=304,qi=1e3,On=1001,mr=1002,Pt=1003,Ur=1004;var ko=1005;var Zt=1006,El=1007;var ci=1008;var wn=1009,Yu=1010,Zu=1011,Or=1012,Rl=1013,jn=1014,sn=1015,In=1016,Cl=1017,Il=1018,Os=1020,Ku=35902,ju=35899,Ju=1021,Qu=1022,Tn=1023,ii=1026,ui=1027,Pl=1028,Ll=1029,es=1030,Nl=1031;var Dl=1033,zo=33776,Go=33777,Vo=33778,Ho=33779,Ul=35840,Ol=35841,Fl=35842,Bl=35843,kl=36196,zl=37492,Gl=37496,Vl=37488,Hl=37489,Wo=37490,Wl=37491,Xl=37808,$l=37809,ql=37810,Yl=37811,Zl=37812,Kl=37813,jl=37814,Jl=37815,Ql=37816,ec=37817,tc=37818,nc=37819,ic=37820,sc=37821,rc=36492,oc=36494,ac=36495,lc=36283,cc=36284,Xo=36285,uc=36286;var ys=2300,vs=2301,el=2302,Mu=2303,Su=2400,wu=2401,Tu=2402,Fp=2500;var eh=0,$o=1,Fr=2,Bp=3200;var hc=0,kp=1,Oi="",kt="srgb",mn="srgb-linear",xo="linear",St="srgb";var tl=7680;var zp=519,Gp=512,Vp=513,Hp=514,th=515,Wp=516,Xp=517,nh=518,ih=519,sh=35044;var rh="300 es",Fn=2e3,gr=2001;function V0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var H0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(H0.Float16Array=Float16Array);function W0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $p(){let i=xr("canvas");return i.style.display="block",i}var vf={},_r=null;function _o(...i){let e="THREE."+i.shift();_r?_r("log",e,...i):console.log(e,...i)}function qp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=qp(i);let e="THREE."+i.shift();if(_r)_r("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=qp(i);let e="THREE."+i.shift();if(_r)_r("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Bn(...i){let e=i.join(" ");e in vf||(vf[e]=!0,Ye(...i))}function Yp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Zp={[nl]:nl,[sl]:al,[rl]:rl,[pr]:ol,[il]:il,[al]:sl,[ll]:ll,[ol]:pr},si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bf=1234567,mo=Math.PI/180,bs=180/Math.PI;function hi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function oh(i,e){return(i%e+e)%e}function X0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function $0(i,e,t){return i!==e?(t-i)/(e-i):0}function go(i,e,t){return(1-t)*i+t*e}function q0(i,e,t,n){return go(i,e,1-Math.exp(-t*n))}function Y0(i,e=1){return e-Math.abs(oh(i,e*2)-e)}function Z0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function K0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function j0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function J0(i,e){return i+Math.random()*(e-i)}function Q0(i){return i*(.5-Math.random())}function eg(i){i!==void 0&&(bf=i);let e=bf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tg(i){return i*mo}function ng(i){return i*bs}function ig(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function sg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function qo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function rg(i,e,t,n,s){let r=Math.cos,o=Math.sin,c=r(t/2),a=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(c*u,a*h,a*d,c*l);break;case"YZY":i.set(a*d,c*u,a*h,c*l);break;case"ZXZ":i.set(a*h,a*d,c*u,c*l);break;case"XZX":i.set(c*u,a*g,a*f,c*l);break;case"YXY":i.set(a*f,c*u,a*g,c*l);break;case"ZYZ":i.set(a*g,a*f,c*u,c*l);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ah(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function lh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var di={DEG2RAD:mo,RAD2DEG:bs,generateUUID:hi,clamp:pt,euclideanModulo:oh,mapLinear:X0,inverseLerp:$0,lerp:go,damp:q0,pingpong:Y0,smoothstep:Z0,smootherstep:K0,randInt:j0,randFloat:J0,randFloatSpread:Q0,seededRandom:eg,degToRad:tg,radToDeg:ng,isPowerOfTwo:ig,ceilPowerOfTwo:sg,floorPowerOfTwo:qo,setQuaternionFromProperEuler:rg,normalize:lh,denormalize:ah},fh=class fh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fh.prototype.isVector2=!0;var et=fh,bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,c){let a=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(h!==y||a!==d||l!==f||u!==g){let m=a*d+l*f+u*g+h*y;m<0&&(d=-d,f=-f,g=-g,y=-y,m=-m);let p=1-c;if(m<.9995){let _=Math.acos(m),E=Math.sin(_);p=Math.sin(p*_)/E,c=Math.sin(c*_)/E,a=a*p+d*c,l=l*p+f*c,u=u*p+g*c,h=h*p+y*c}else{a=a*p+d*c,l=l*p+f*c,u=u*p+g*c,h=h*p+y*c;let _=1/Math.sqrt(a*a+l*l+u*u+h*h);a*=_,l*=_,u*=_,h*=_}}e[t]=a,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let c=n[s],a=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=c*g+u*h+a*f-l*d,e[t+1]=a*g+u*d+l*h-c*f,e[t+2]=l*g+u*f+c*d-a*h,e[t+3]=u*g-c*h-a*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,c=Math.cos,a=Math.sin,l=c(n/2),u=c(s/2),h=c(r/2),d=a(n/2),f=a(s/2),g=a(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],c=t[5],a=t[9],l=t[2],u=t[6],h=t[10],d=n+c+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-a)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>c&&n>h){let f=2*Math.sqrt(1+n-c-h);this._w=(u-a)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(c>h){let f=2*Math.sqrt(1+c-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(a+u)/f}else{let f=2*Math.sqrt(1+h-n-c);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(a+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,c=t._x,a=t._y,l=t._z,u=t._w;return this._x=n*u+o*c+s*l-r*a,this._y=s*u+o*a+r*c-n*l,this._z=r*u+o*l+n*a-s*c,this._w=o*u-n*c-s*a-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,c=this.dot(e);c<0&&(n=-n,s=-s,r=-r,o=-o,c=-c);let a=1-t;if(c<.9995){let l=Math.acos(c),u=Math.sin(l);a=Math.sin(a*l)/u,t=Math.sin(t*l)/u,this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ph=class ph{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,c=e.z,a=e.w,l=2*(o*s-c*n),u=2*(c*t-r*s),h=2*(r*n-o*t);return this.x=t+a*l+o*h-c*u,this.y=n+a*u+c*l-r*h,this.z=s+a*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,c=t.y,a=t.z;return this.x=s*a-r*c,this.y=r*o-n*a,this.z=n*c-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yc.copy(this).projectOnVector(e),this.sub(Yc)}reflect(e){return this.sub(Yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ph.prototype.isVector3=!0;var G=ph,Yc=new G,Mf=new bn,mh=class mh{constructor(e,t,n,s,r,o,c,a,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,c,a,l)}set(e,t,n,s,r,o,c,a,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=c,u[3]=t,u[4]=r,u[5]=a,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],c=n[3],a=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],y=s[0],m=s[3],p=s[6],_=s[1],E=s[4],S=s[7],A=s[2],v=s[5],x=s[8];return r[0]=o*y+c*_+a*A,r[3]=o*m+c*E+a*v,r[6]=o*p+c*S+a*x,r[1]=l*y+u*_+h*A,r[4]=l*m+u*E+h*v,r[7]=l*p+u*S+h*x,r[2]=d*y+f*_+g*A,r[5]=d*m+f*E+g*v,r[8]=d*p+f*S+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8];return t*o*u-t*c*l-n*r*u+n*c*a+s*r*l-s*o*a}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],h=u*o-c*l,d=c*a-u*r,f=l*r-o*a,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(s*l-u*n)*y,e[2]=(c*n-s*o)*y,e[3]=d*y,e[4]=(u*t-s*a)*y,e[5]=(s*r-c*t)*y,e[6]=f*y,e[7]=(n*a-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,c){let a=Math.cos(r),l=Math.sin(r);return this.set(n*a,n*l,-n*(a*o+l*c)+o+e,-s*l,s*a,-s*(-l*o+a*c)+c+t,0,0,1),this}scale(e,t){return Bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zc.makeScale(e,t)),this}rotate(e){return Bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zc.makeRotation(-e)),this}translate(e,t){return Bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};mh.prototype.isMatrix3=!0;var it=mh,Zc=new it,Sf=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wf=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function og(){let i={enabled:!0,workingColorSpace:mn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?xo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mn]:{primaries:e,whitePoint:n,transfer:xo,toXYZ:Sf,fromXYZ:wf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:Sf,fromXYZ:wf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}var ut=og();function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,cl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zs===void 0&&(Zs=xr("canvas")),Zs.width=e.width,Zs.height=e.height;let s=Zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ti(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ti(t[n]/255)*255):t[n]=Ti(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ag=0,yr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?r.push(Kc(s[o].image)):r.push(Kc(s[o]))}else r=Kc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Kc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var lg=0,jc=new G,zt=class i extends si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=On,s=On,r=Zt,o=ci,c=Tn,a=wn,l=i.DEFAULT_ANISOTROPY,u=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=hi(),this.name="",this.source=new yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=a,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qi:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case mr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qi:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case mr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=qu;zt.DEFAULT_ANISOTROPY=1;var gh=class gh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,a=e.elements,l=a[0],u=a[4],h=a[8],d=a[1],f=a[5],g=a[9],y=a[2],m=a[6],p=a[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,S=(f+1)/2,A=(p+1)/2,v=(u+d)/4,x=(h+y)/4,M=(g+m)/4;return E>S&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=v/n,r=x/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=v/s,r=M/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=M/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-y)/_,this.z=(d-u)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gh.prototype.isVector4=!0;var gt=gh,ul=class extends si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let c=this.textures[r],a=c.images?c.images[0]:c.image;a.width=e,a.height=t,a.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new yr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends ul{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yo=class extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var hl=class extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Al=class Al{constructor(e,t,n,s,r,o,c,a,l,u,h,d,f,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,c,a,l,u,h,d,f,g,y,m)}set(e,t,n,s,r,o,c,a,l,u,h,d,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=c,p[13]=a,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Al().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),o=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),c=Math.sin(n),a=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=c*u,y=c*h;t[0]=a*u,t[4]=-a*h,t[8]=l,t[1]=f+g*l,t[5]=d-y*l,t[9]=-c*a,t[2]=y-d*l,t[6]=g+f*l,t[10]=o*a}else if(e.order==="YXZ"){let d=a*u,f=a*h,g=l*u,y=l*h;t[0]=d+y*c,t[4]=g*c-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-c,t[2]=f*c-g,t[6]=y+d*c,t[10]=o*a}else if(e.order==="ZXY"){let d=a*u,f=a*h,g=l*u,y=l*h;t[0]=d-y*c,t[4]=-o*h,t[8]=g+f*c,t[1]=f+g*c,t[5]=o*u,t[9]=y-d*c,t[2]=-o*l,t[6]=c,t[10]=o*a}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=c*u,y=c*h;t[0]=a*u,t[4]=g*l-f,t[8]=d*l+y,t[1]=a*h,t[5]=y*l+d,t[9]=f*l-g,t[2]=-l,t[6]=c*a,t[10]=o*a}else if(e.order==="YZX"){let d=o*a,f=o*l,g=c*a,y=c*l;t[0]=a*u,t[4]=y-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-c*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-y*h}else if(e.order==="XZY"){let d=o*a,f=o*l,g=c*a,y=c*l;t[0]=a*u,t[4]=-h,t[8]=l*u,t[1]=d*h+y,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=c*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cg,e,ug)}lookAt(e,t,n){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),Vi.crossVectors(n,An),Vi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Vi.crossVectors(n,An)),Vi.normalize(),ba.crossVectors(An,Vi),s[0]=Vi.x,s[4]=ba.x,s[8]=An.x,s[1]=Vi.y,s[5]=ba.y,s[9]=An.y,s[2]=Vi.z,s[6]=ba.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],c=n[4],a=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],y=n[6],m=n[10],p=n[14],_=n[3],E=n[7],S=n[11],A=n[15],v=s[0],x=s[4],M=s[8],R=s[12],w=s[1],L=s[5],F=s[9],U=s[13],q=s[2],X=s[6],ne=s[10],Y=s[14],oe=s[3],K=s[7],ee=s[11],N=s[15];return r[0]=o*v+c*w+a*q+l*oe,r[4]=o*x+c*L+a*X+l*K,r[8]=o*M+c*F+a*ne+l*ee,r[12]=o*R+c*U+a*Y+l*N,r[1]=u*v+h*w+d*q+f*oe,r[5]=u*x+h*L+d*X+f*K,r[9]=u*M+h*F+d*ne+f*ee,r[13]=u*R+h*U+d*Y+f*N,r[2]=g*v+y*w+m*q+p*oe,r[6]=g*x+y*L+m*X+p*K,r[10]=g*M+y*F+m*ne+p*ee,r[14]=g*R+y*U+m*Y+p*N,r[3]=_*v+E*w+S*q+A*oe,r[7]=_*x+E*L+S*X+A*K,r[11]=_*M+E*F+S*ne+A*ee,r[15]=_*R+E*U+S*Y+A*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],c=e[5],a=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15],_=a*f-l*d,E=c*f-l*h,S=c*d-a*h,A=o*f-l*u,v=o*d-a*u,x=o*h-c*u;return t*(y*_-m*E+p*S)-n*(g*_-m*A+p*v)+s*(g*E-y*A+p*x)-r*(g*S-y*v+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],c=e[9],a=e[2],l=e[6],u=e[10];return t*(o*u-c*l)-n*(r*u-c*a)+s*(r*l-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],_=t*c-n*o,E=t*a-s*o,S=t*l-r*o,A=n*a-s*c,v=n*l-r*c,x=s*l-r*a,M=u*y-h*g,R=u*m-d*g,w=u*p-f*g,L=h*m-d*y,F=h*p-f*y,U=d*p-f*m,q=_*U-E*F+S*L+A*w-v*R+x*M;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/q;return e[0]=(c*U-a*F+l*L)*X,e[1]=(s*F-n*U-r*L)*X,e[2]=(y*x-m*v+p*A)*X,e[3]=(d*v-h*x-f*A)*X,e[4]=(a*w-o*U-l*R)*X,e[5]=(t*U-s*w+r*R)*X,e[6]=(m*S-g*x-p*E)*X,e[7]=(u*x-d*S+f*E)*X,e[8]=(o*F-c*w+l*M)*X,e[9]=(n*w-t*F-r*M)*X,e[10]=(g*v-y*S+p*_)*X,e[11]=(h*S-u*v-f*_)*X,e[12]=(c*R-o*L-a*M)*X,e[13]=(t*L-n*R+s*M)*X,e[14]=(y*E-g*A-m*_)*X,e[15]=(u*A-h*E+d*_)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,c=e.y,a=e.z,l=r*o,u=r*c;return this.set(l*o+n,l*c-s*a,l*a+s*c,0,l*c+s*a,u*c+n,u*a-s*o,0,l*a-s*c,u*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,c=t._z,a=t._w,l=r+r,u=o+o,h=c+c,d=r*l,f=r*u,g=r*h,y=o*u,m=o*h,p=c*h,_=a*l,E=a*u,S=a*h,A=n.x,v=n.y,x=n.z;return s[0]=(1-(y+p))*A,s[1]=(f+S)*A,s[2]=(g-E)*A,s[3]=0,s[4]=(f-S)*v,s[5]=(1-(d+p))*v,s[6]=(m+_)*v,s[7]=0,s[8]=(g+E)*x,s[9]=(m-_)*x,s[10]=(1-(d+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ks.set(s[0],s[1],s[2]).length(),c=Ks.set(s[4],s[5],s[6]).length(),a=Ks.set(s[8],s[9],s[10]).length();r<0&&(o=-o),qn.copy(this);let l=1/o,u=1/c,h=1/a;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=h,qn.elements[9]*=h,qn.elements[10]*=h,t.setFromRotationMatrix(qn),n.x=o,n.y=c,n.z=a,this}makePerspective(e,t,n,s,r,o,c=Fn,a=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,y;if(a)g=r/(o-r),y=o*r/(o-r);else if(c===Fn)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(c===gr)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,c=Fn,a=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,y;if(a)g=1/(o-r),y=o/(o-r);else if(c===Fn)g=-2/(o-r),y=-(o+r)/(o-r);else if(c===gr)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Al.prototype.isMatrix4=!0;var Je=Al,Ks=new G,qn=new Je,cg=new G(0,0,0),ug=new G(1,1,1),Vi=new G,ba=new G,An=new G,Tf=new Je,Af=new bn,Ai=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],c=s[8],a=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,f),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(c,f));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Af.setFromEuler(this),this.setFromQuaternion(Af,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hg=0,Ef=new G,js=new bn,yi=new Je,Ma=new G,to=new G,dg=new G,fg=new bn,Rf=new G(1,0,0),Cf=new G(0,1,0),If=new G(0,0,1),Pf={type:"added"},pg={type:"removed"},Js={type:"childadded",child:null},Jc={type:"childremoved",child:null},Qc=!0,eu=!0,Nt=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Ai,n=new bn,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new it}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=Qc,this.matrixWorldAutoUpdate=eu,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(Rf,e)}rotateY(e){return this.rotateOnAxis(Cf,e)}rotateZ(e){return this.rotateOnAxis(If,e)}translateOnAxis(e,t){return Ef.copy(e).applyQuaternion(this.quaternion),this.position.add(Ef.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rf,e)}translateY(e){return this.translateOnAxis(Cf,e)}translateZ(e){return this.translateOnAxis(If,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ma.copy(e):Ma.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(to,Ma,this.up):yi.lookAt(Ma,to,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),js.setFromRotationMatrix(yi),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pf),Js.child=e,this.dispatchEvent(Js),Js.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pg),Jc.child=e,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pf),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,e,dg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,fg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,c=r.length;o<c;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,a){return c[a.uuid]===void 0&&(c[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let a=c.shapes;if(Array.isArray(a))for(let l=0,u=a.length;l<u;l++){let h=a[l];r(e.shapes,h)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let a=0,l=this.material.length;a<l;a++)c.push(r(e.materials,this.material[a]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let a=this.animations[c];s.animations.push(r(e.animations,a))}}if(t){let c=o(e.geometries),a=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);c.length>0&&(n.geometries=c),a.length>0&&(n.materials=a),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(c){let a=[];for(let l in c){let u=c[l];delete u.metadata,a.push(u)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eu=e}};Nt.DEFAULT_UP=new G(0,1,0);var Rn=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},mg={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,c=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(mg)))}return c!==null&&(c.visible=s!==null),a!==null&&(a.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},ps={h:0,s:0,l:0};function tu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=oh(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=tu(o,r,e+1/3),this.g=tu(o,r,e),this.b=tu(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=Kp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return ut.workingToColorSpace(cn.copy(this),e),Math.round(pt(cn.r*255,0,255))*65536+Math.round(pt(cn.g*255,0,255))*256+Math.round(pt(cn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(cn.copy(this),t);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),c=Math.min(n,s,r),a,l,u=(c+o)/2;if(c===o)a=0,l=0;else{let h=o-c;switch(l=u<=.5?h/(o+c):h/(2-o-c),o){case n:a=(s-r)/h+(s<r?6:0);break;case s:a=(r-n)/h+2;break;case r:a=(n-s)/h+4;break}a/=6}return e.h=a,e.s=l,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=kt){ut.workingToColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,s=cn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(ps),Yn.s===0&&(Yn.h=ps.h),ps.s===0&&(ps.h=Yn.h);let n=go(Yn.h,ps.h,t),s=go(Yn.s,ps.s,t),r=go(Yn.l,ps.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Ze;Ze.NAMES=Kp;var vo=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new G,vi=new G,nu=new G,bi=new G,Qs=new G,er=new G,Lf=new G,iu=new G,su=new G,ru=new G,ou=new gt,au=new gt,lu=new gt,Mr=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zn.subVectors(s,t),vi.subVectors(n,t),nu.subVectors(e,t);let o=Zn.dot(Zn),c=Zn.dot(vi),a=Zn.dot(nu),l=vi.dot(vi),u=vi.dot(nu),h=o*l-c*c;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*a-c*u)*d,g=(o*u-c*a)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,s,r,o,c,a){return this.getBarycoord(e,t,n,s,bi)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,bi.x),a.addScaledVector(o,bi.y),a.addScaledVector(c,bi.z),a)}static getInterpolatedAttribute(e,t,n,s,r,o){return ou.setScalar(0),au.setScalar(0),lu.setScalar(0),ou.fromBufferAttribute(e,t),au.fromBufferAttribute(e,n),lu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ou,r.x),o.addScaledVector(au,r.y),o.addScaledVector(lu,r.z),o}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),vi.subVectors(e,t),Zn.cross(vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Zn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,c;Qs.subVectors(s,n),er.subVectors(r,n),iu.subVectors(e,n);let a=Qs.dot(iu),l=er.dot(iu);if(a<=0&&l<=0)return t.copy(n);su.subVectors(e,s);let u=Qs.dot(su),h=er.dot(su);if(u>=0&&h<=u)return t.copy(s);let d=a*h-u*l;if(d<=0&&a>=0&&u<=0&&a-u>0)return o=a/(a-u),t.copy(n).addScaledVector(Qs,o);ru.subVectors(e,r);let f=Qs.dot(ru),g=er.dot(ru);if(g>=0&&f<=g)return t.copy(r);let y=f*l-a*g;if(y<=0&&l>=0&&g<=0)return c=l/(l-g),t.copy(n).addScaledVector(er,c);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Lf.subVectors(r,s),c=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(Lf,c);let p=1/(m+y+d);return o=y*p,c=d*p,t.copy(n).addScaledVector(Qs,o).addScaledVector(er,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,c=r.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)),Sa.applyMatrix4(e.matrixWorld),this.union(Sa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(no),wa.subVectors(this.max,no),tr.subVectors(e.a,no),nr.subVectors(e.b,no),ir.subVectors(e.c,no),!cu(gg,tr,nr,ir,wa)))return!1;Hi.subVectors(nr,tr),Wi.subVectors(ir,nr),ms.subVectors(tr,ir);let t=[0,-Hi.z,Hi.y,0,-Wi.z,Wi.y,0,-ms.z,ms.y,Hi.z,0,-Hi.x,Wi.z,0,-Wi.x,ms.z,0,-ms.x,-Hi.y,Hi.x,0,-Wi.y,Wi.x,0,-ms.y,ms.x,0];return cu(t,tr,nr,ir,wa)?(Ta.crossVectors(Hi,Wi),t=[Ta.x,Ta.y,Ta.z],cu(t,tr,nr,ir,wa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mi=[new G,new G,new G,new G,new G,new G,new G,new G],Kn=new G,Sa=new Cn,tr=new G,nr=new G,ir=new G,Hi=new G,Wi=new G,ms=new G,no=new G,wa=new G,Ta=new G,gs=new G,gg=[1,0,0,0,1,0,0,0,1];function cu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gs.fromArray(i,r);let c=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),a=e.dot(gs),l=t.dot(gs),u=n.dot(gs);if(Math.max(-Math.max(a,l,u),Math.min(a,l,u))>c)return!1}return!0}var Ht=new G,Aa=new et,xg=0,nn=class extends si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sh,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=e!==void 0?dc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Aa.fromBufferAttribute(this,t),Aa.applyMatrix3(e),this.setXY(t,Aa.x,Aa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ah(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lh(e,this.array)}};var Sr=class extends nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wr=class extends nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Wt=class extends nn{constructor(e,t,n){super(new Float32Array(e),t,n)}},_g=new Cn,io=new G,uu=new G,Mn=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_g.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);let t=io.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(io,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(uu)),this.expandByPoint(io.copy(e.center).sub(uu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yg=0,Un=new Je,hu=new Nt,sr=new G,En=new Cn,so=new Cn,ei=new G,Ea=new G,Ra=new G,un=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(V0(e)?wr:Sr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,n){return Un.makeTranslation(e,t,n),this.applyMatrix4(Un),this}scale(e,t,n){return Un.makeScale(e,t,n),this.applyMatrix4(Un),this}lookAt(e){return hu.lookAt(e),hu.updateMatrix(),this.applyMatrix4(hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Ea.addVectors(this.boundingBox.min,En.min),Ra.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Ea),this.boundingBox.expandByPoint(Ra)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let c=t[r];so.setFromBufferAttribute(c),this.morphTargetsRelative?(Ea.addVectors(En.min,so.min),Ra.addVectors(En.max,so.max),En.expandByPoint(Ea),En.expandByPoint(Ra)):(En.expandByPoint(so.min),En.expandByPoint(so.max))}En.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ei.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ei));if(t)for(let r=0,o=t.length;r<o;r++){let c=t[r],a=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)ei.fromBufferAttribute(c,l),a&&(sr.fromBufferAttribute(e,l),ei.add(sr)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let c=[],a=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)c[R]=new G,a[R]=new G;let u=new G,h=new G,d=new G,f=new et,g=new et,y=new et,m=new G,p=new G;function _(R,w,L){l[R]=l[w]=l[L]=1,u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,R),g.fromBufferAttribute(r,w),y.fromBufferAttribute(r,L),h.sub(u),d.sub(u),g.sub(f),y.sub(f);let F=1/(g.x*y.y-y.x*g.y);isFinite(F)&&(m.copy(h).multiplyScalar(y.y).addScaledVector(d,-g.y).multiplyScalar(F),p.copy(d).multiplyScalar(g.x).addScaledVector(h,-y.x).multiplyScalar(F),c[R].add(m),c[w].add(m),c[L].add(m),a[R].add(p),a[w].add(p),a[L].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let R=0,w=E.length;R<w;++R){let L=E[R],F=L.start,U=L.count;for(let q=F,X=Math.min(e.count,F+U);q<X;q+=3)_(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let S=new G,A=new G,v=new G,x=new G;function M(R){v.fromBufferAttribute(s,R),x.copy(v);let w=c[R];S.copy(w),S.sub(v.multiplyScalar(v.dot(w))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),A.crossVectors(x,w);let F=A.dot(a[R])<0?-1:1;o.setXYZW(R,S.x,S.y,S.z,F)}for(let R=0,w=n.count;R<w;++R)l[R]&&M(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,c=new G,a=new G,l=new G,u=new G,h=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),c.fromBufferAttribute(n,g),a.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),c.add(u),a.add(u),l.add(u),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ei.fromBufferAttribute(e,t),ei.normalize(),e.setXYZ(t,ei.x,ei.y,ei.z)}toNonIndexed(){function e(c,a){let l=c.array,u=c.itemSize,h=c.normalized,d=new l.constructor(a.length*u),f=0,g=0;for(let y=0,m=a.length;y<m;y++){c.isInterleavedBufferAttribute?f=a[y]*c.data.stride+c.offset:f=a[y]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new nn(d,u,h)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let c in s){let a=s[c],l=e(a,n);t.setAttribute(c,l)}let r=this.morphAttributes;for(let c in r){let a=[],l=r[c];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);a.push(f)}t.morphAttributes[c]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,a=o.length;c<a;c++){let l=o[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[a]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ms=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sh,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Nf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=hi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var pn=new G,Yi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?dc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){_o("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new nn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_o("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ah(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lh(e,this.data.array)}},du=new G,vg=new G,bg=new it,tn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=du.subVectors(n,t).cross(vg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(du),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bg.getNormalMatrix(e),s=this.coplanarPoint(du).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Mg=0,xn=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=Dr,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fu,this.blendDst=Bu,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tl,this.stencilZFail=tl,this.stencilZPass=tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let c in r){let a=r[c];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new tn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new et().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new et().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ss=class extends xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rr,ro=new G,or=new G,ar=new G,lr=new et,oo=new et,jp=new Je,Ca=new G,ao=new G,Ia=new G,Df=new et,fu=new et,Uf=new et,Tr=class extends Nt{constructor(e=new Ss){if(super(),this.isSprite=!0,this.type="Sprite",rr===void 0){rr=new un;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ms(t,5);rr.setIndex([0,1,2,0,2,3]),rr.setAttribute("position",new Yi(n,3,0,!1)),rr.setAttribute("uv",new Yi(n,2,3,!1))}this.geometry=rr,this.material=e,this.center=new et(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),or.setFromMatrixScale(this.matrixWorld),jp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ar.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&or.multiplyScalar(-ar.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Pa(Ca.set(-.5,-.5,0),ar,o,or,s,r),Pa(ao.set(.5,-.5,0),ar,o,or,s,r),Pa(Ia.set(.5,.5,0),ar,o,or,s,r),Df.set(0,0),fu.set(1,0),Uf.set(1,1);let c=e.ray.intersectTriangle(Ca,ao,Ia,!1,ro);if(c===null&&(Pa(ao.set(-.5,.5,0),ar,o,or,s,r),fu.set(0,1),c=e.ray.intersectTriangle(Ca,Ia,ao,!1,ro),c===null))return;let a=e.ray.origin.distanceTo(ro);a<e.near||a>e.far||t.push({distance:a,point:ro.clone(),uv:Mr.getInterpolation(ro,Ca,ao,Ia,Df,fu,Uf,new et),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Pa(i,e,t,n,s,r){lr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(oo.x=r*lr.x-s*lr.y,oo.y=s*lr.x+r*lr.y):oo.copy(lr),i.copy(e),i.x+=oo.x,i.y+=oo.y,i.applyMatrix4(jp)}var Si=new G,pu=new G,La=new G,Na=new G,Zi=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){pu.copy(e).add(t).multiplyScalar(.5),La.copy(t).sub(e).normalize(),Na.copy(this.origin).sub(pu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(La),c=Na.dot(this.direction),a=-Na.dot(La),l=Na.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*a-c,d=o*c-a,g=r*u,h>=0)if(d>=-g)if(d<=g){let y=1/u;h*=y,d*=y,f=h*(h+o*d+2*c)+d*(o*h+d+2*a)+l}else d=r,h=Math.max(0,-(o*d+c)),f=-h*h+d*(d+2*a)+l;else d=-r,h=Math.max(0,-(o*d+c)),f=-h*h+d*(d+2*a)+l;else d<=-g?(h=Math.max(0,-(-o*r+c)),d=h>0?-r:Math.min(Math.max(-r,-a),r),f=-h*h+d*(d+2*a)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-a),r),f=d*(d+2*a)+l):(h=Math.max(0,-(o*r+c)),d=h>0?r:Math.min(Math.max(-r,-a),r),f=-h*h+d*(d+2*a)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+c)),f=-h*h+d*(d+2*a)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(pu).addScaledVector(La,d),f}intersectSphere(e,t){if(e.radius<0)return null;Si.subVectors(e.center,this.origin);let n=Si.dot(this.direction),s=Si.dot(Si)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),c=n-o,a=n+o;return a<0?null:c<0?this.at(a,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,c,a,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(c=(e.min.z-d.z)*h,a=(e.max.z-d.z)*h):(c=(e.max.z-d.z)*h,a=(e.min.z-d.z)*h),n>a||c>s)||((c>n||n!==n)&&(n=c),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,c=this.direction,a=c.x,l=c.y,u=c.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,g=t.x-o.x,y=t.y-o.y,m=t.z-o.z,p=n.x-o.x,_=n.y-o.y,E=n.z-o.z,S=Math.abs(a),A=Math.abs(l),v=Math.abs(u),x,M,R,w,L,F,U,q,X,ne,Y,oe;if(S>=A&&S>=v?(R=a,F=h,X=g,oe=p,a>=0?(x=l,M=u,w=d,L=f,U=y,q=m,ne=_,Y=E):(x=u,M=l,w=f,L=d,U=m,q=y,ne=E,Y=_)):A>=v?(R=l,F=d,X=y,oe=_,l>=0?(x=u,M=a,w=f,L=h,U=m,q=g,ne=E,Y=p):(x=a,M=u,w=h,L=f,U=g,q=m,ne=p,Y=E)):(R=u,F=f,X=m,oe=E,u>=0?(x=a,M=l,w=h,L=d,U=g,q=y,ne=p,Y=_):(x=l,M=a,w=d,L=h,U=y,q=g,ne=_,Y=p)),R===0)return null;let K=x/R,ee=M/R,N=1/R,J=w-K*F,fe=L-ee*F,H=U-K*X,pe=q-ee*X,I=ne-K*oe,V=Y-ee*oe,Q=I*pe-V*H,ye=J*V-fe*I,Te=H*fe-pe*J;if(s){if(Q<0||ye<0||Te<0)return null}else if((Q<0||ye<0||Te<0)&&(Q>0||ye>0||Te>0))return null;let Me=Q+ye+Te;if(Me===0)return null;let z=N*(Q*F+ye*X+Te*oe);return(Me>0?z<0:z>0)?null:this.at(z/Me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hn=class extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Of=new Je,xs=new Zi,Da=new Mn,Ff=new G,Ua=new G,Oa=new G,Fa=new G,Bf=new G,kf=new G,zf=new G,Ba=new et,ka=new et,za=new et,mu=new gt,Ga=new gt,Gf=new G,Va=new G,Dt=class extends Nt{constructor(e=new un,t=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],c=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){Ga.setScalar(0);for(let l=0,u=o.length;l<u;l++){let h=a[l];h!==0&&(mu.fromBufferAttribute(o[l],t),c?Ga.addScaledVector(mu,h):Ga.addScaledVector(mu.sub(n),h))}n.add(Ga)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(r),xs.copy(e.ray).recast(e.near),!(Da.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Da,Ff)===null||xs.origin.distanceToSquared(Ff)>(e.far-e.near)**2))&&(Of.copy(r).invert(),xs.copy(e.ray).applyMatrix4(Of),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,c=r.index,a=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(c!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),E=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let S=_,A=E;S<A;S+=3){let v=c.getX(S),x=c.getX(S+1),M=c.getX(S+2);s=Ha(this,p,e,n,l,u,h,v,x,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let _=c.getX(m),E=c.getX(m+1),S=c.getX(m+2);s=Ha(this,o,e,n,l,u,h,_,E,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=_,A=E;S<A;S+=3){let v=S,x=S+1,M=S+2;s=Ha(this,p,e,n,l,u,h,v,x,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let _=m,E=m+1,S=m+2;s=Ha(this,o,e,n,l,u,h,_,E,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Sg(i,e,t,n,s,r,o,c){let a;if(e.side===yn?a=n.intersectTriangle(o,r,s,!0,c):a=n.intersectTriangle(s,r,o,e.side===zn,c),a===null)return null;Va.copy(c),Va.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Va);return l<t.near||l>t.far?null:{distance:l,point:Va.clone(),object:i}}function Ha(i,e,t,n,s,r,o,c,a,l){i.getVertexAttribute("position",c,Ua),i.getVertexAttribute("position",a,Oa),i.getVertexAttribute("position",l,Fa);let u=Sg(i,e,t,n,Ua,Oa,Fa,Gf);if(u){let h=new G;Mr.getBarycoord(Gf,Ua,Oa,Fa,h),s&&(i.getVertexAttribute("uv",c,Ba),i.getVertexAttribute("uv",a,ka),i.getVertexAttribute("uv",l,za),u.uv=new et().addScaledVector(Ba,h.x).addScaledVector(ka,h.y).addScaledVector(za,h.z)),r&&(i.getVertexAttribute("uv1",c,Ba),i.getVertexAttribute("uv1",a,ka),i.getVertexAttribute("uv1",l,za),u.uv1=new et().addScaledVector(Ba,h.x).addScaledVector(ka,h.y).addScaledVector(za,h.z)),o&&(i.getVertexAttribute("normal",c,Bf),i.getVertexAttribute("normal",a,kf),i.getVertexAttribute("normal",l,zf),u.normal=new G().addScaledVector(Bf,h.x).addScaledVector(kf,h.y).addScaledVector(zf,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:c,b:a,c:l,normal:new G,materialIndex:0};Mr.getNormal(Ua,Oa,Fa,d.normal),u.face=d,u.barycoord=h}return u}var lo=new gt,Vf=new gt,Hf=new gt,Wf=new gt,co=new gt,Wa=new G,gu=new Mn,Xf=new Je,xu=new Zi,bo=class extends Dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bu,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Cn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wa),this.boundingBox.expandByPoint(Wa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wa),this.boundingSphere.expandByPoint(Wa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gu.copy(this.boundingSphere),gu.applyMatrix4(s),e.ray.intersectsSphere(gu)!==!1&&(Xf.copy(s).invert(),xu.copy(e.ray).applyMatrix4(Xf),!(this.boundingBox!==null&&xu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xu)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(co.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,co),n.x=co.x,n.y=co.y,n.z=co.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Op?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ye("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Vf.fromBufferAttribute(s.attributes.skinIndex,e),Hf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(lo.copy(t),t.set(0,0,0,0)):(lo.set(t.x,t.y,t.z,1),t.set(0,0,0)),lo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Hf.getComponent(r);if(o!==0){let c=Vf.getComponent(r);Wf.copy(lo).applyMatrix4(n.boneInverses[c]).applyMatrix4(n.bones[c].matrixWorld),t.addScaledVector(Wf,o)}}return t.isVector4&&(t.w=lo.w),t.applyMatrix4(this.bindMatrixInverse)}},Ar=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ki=class extends zt{constructor(e=null,t=1,n=1,s,r,o,c,a,l=Pt,u=Pt,h,d){super(null,o,c,a,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$f=new Je,wg=new Je,Mo=class i{constructor(e=[],t=[]){this.uuid=hi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ye("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let c=e[r]?e[r].matrixWorld:wg;$f.multiplyMatrices(c,t[r]),$f.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ki(t,e,e,Tn,sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ye("Skeleton: No bone found with UUID:",r),o=new Ar),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let c=n[s];e.boneInverses.push(c.toArray())}return e}},Ei=class extends nn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cr=new Je,qf=new Je,Xa=[],Yf=new Cn,Tg=new Je,uo=new Dt,ho=new Mn,ws=class extends Dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ei(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Tg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),Yf.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(Yf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),ho.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(ho)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let c=0;c<n.length;c++)n[c]=s[o+c]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(n),e.ray.intersectsSphere(ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),qf.multiplyMatrices(n,cr),uo.matrixWorld=qf,uo.raycast(e,Xa);for(let o=0,c=Xa.length;o<c;o++){let a=Xa[o];a.instanceId=r,a.object=this,t.push(a)}Xa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ki(new Float32Array(s*this.count),s,this.count,Pl,sn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let c=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=c,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new Mn,Ag=new et(.5,.5),$a=new G,ji=class{constructor(e=new tn,t=new tn,n=new tn,s=new tn,r=new tn,o=new tn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fn,n=!1){let s=this.planes,r=e.elements,o=r[0],c=r[1],a=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],y=r[9],m=r[10],p=r[11],_=r[12],E=r[13],S=r[14],A=r[15];if(s[0].setComponents(l-o,f-u,p-g,A-_).normalize(),s[1].setComponents(l+o,f+u,p+g,A+_).normalize(),s[2].setComponents(l+c,f+h,p+y,A+E).normalize(),s[3].setComponents(l-c,f-h,p-y,A-E).normalize(),n)s[4].setComponents(a,d,m,S).normalize(),s[5].setComponents(l-a,f-d,p-m,A-S).normalize();else if(s[4].setComponents(l-a,f-d,p-m,A-S).normalize(),t===Fn)s[5].setComponents(l+a,f+d,p+m,A+S).normalize();else if(t===gr)s[5].setComponents(a,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);let t=Ag.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if($a.x=s.normal.x>0?e.max.x:e.min.x,$a.y=s.normal.y>0?e.max.y:e.min.y,$a.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zf=new Je,dl=class i{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Zf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ji),n[s].setFromProjectionMatrix(Zf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ji),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Er=class extends xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fl=new G,pl=new G,Kf=new Je,fo=new Zi,qa=new Mn,_u=new G,jf=new G,Ts=class extends Nt{constructor(e=new un,t=new Er){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)fl.fromBufferAttribute(t,s-1),pl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=fl.distanceTo(pl);e.setAttribute("lineDistance",new Wt(n,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(s),qa.radius+=r,e.ray.intersectsSphere(qa)===!1)return;Kf.copy(s).invert(),fo.copy(e.ray).applyMatrix4(Kf);let c=r/s.getMaxScaleOnAxis(),a=c*c,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=l){let p=u.getX(y),_=u.getX(y+1),E=Ya(this,e,fo,a,p,_,y);E&&t.push(E)}if(this.isLineLoop){let y=u.getX(g-1),m=u.getX(f),p=Ya(this,e,fo,a,y,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=l){let p=Ya(this,e,fo,a,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=Ya(this,e,fo,a,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function Ya(i,e,t,n,s,r,o){let c=i.geometry.attributes.position;if(fl.fromBufferAttribute(c,s),pl.fromBufferAttribute(c,r),t.distanceSqToSegment(fl,pl,_u,jf)>n)return;_u.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(_u);if(!(l<e.near||l>e.far))return{distance:l,point:jf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Jf=new G,Qf=new G,So=class extends Ts{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Jf.fromBufferAttribute(t,s),Qf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Jf.distanceTo(Qf);e.setAttribute("lineDistance",new Wt(n,1))}else Ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wo=class extends Ts{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Rr=class extends xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ep=new Je,Au=new Zi,Za=new Mn,Ka=new G,To=class extends Nt{constructor(e=new un,t=new Rr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(s),Za.radius+=r,e.ray.intersectsSphere(Za)===!1)return;ep.copy(s).invert(),Au.copy(e.ray).applyMatrix4(ep);let c=r/s.getMaxScaleOnAxis(),a=c*c,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,y=f;g<y;g++){let m=l.getX(g);Ka.fromBufferAttribute(h,m),tp(Ka,m,a,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,y=f;g<y;g++)Ka.fromBufferAttribute(h,g),tp(Ka,g,a,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function tp(i,e,t,n,s,r,o){let c=Au.distanceSqToPoint(i);if(c<t){let a=new G;Au.closestPointToPoint(i,a),a.applyMatrix4(n);let l=s.ray.origin.distanceTo(a);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(c),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ao=class extends zt{constructor(e=[],t=Ui,n,s,r,o,c,a,l,u){super(e,t,n,s,r,o,c,a,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Eo=class extends zt{constructor(e,t,n,s,r,o,c,a,l){super(e,t,n,s,r,o,c,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ri=class extends zt{constructor(e,t,n=jn,s,r,o,c=Pt,a=Pt,l,u=ii,h=1){if(u!==ii&&u!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,c,a,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ro=class extends Ri{constructor(e,t=jn,n=Ui,s,r,o=Pt,c=Pt,a,l=ii){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,c,a,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Co=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ji=class i extends un{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let c=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],l=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(h,2));function g(y,m,p,_,E,S,A,v,x,M,R){let w=S/x,L=A/M,F=S/2,U=A/2,q=v/2,X=x+1,ne=M+1,Y=0,oe=0,K=new G;for(let ee=0;ee<ne;ee++){let N=ee*L-U;for(let J=0;J<X;J++){let fe=J*w-F;K[y]=fe*_,K[m]=N*E,K[p]=q,l.push(K.x,K.y,K.z),K[y]=0,K[m]=0,K[p]=v>0?1:-1,u.push(K.x,K.y,K.z),h.push(J/x),h.push(1-ee/M),Y+=1}}for(let ee=0;ee<M;ee++)for(let N=0;N<x;N++){let J=d+N+X*ee,fe=d+N+X*(ee+1),H=d+(N+1)+X*(ee+1),pe=d+(N+1)+X*ee;a.push(J,fe,pe),a.push(fe,H,pe),oe+=6}c.addGroup(f,oe,R),f+=oe,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ci=class i extends un{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,c=Math.floor(n),a=Math.floor(s),l=c+1,u=a+1,h=e/c,d=t/a,f=[],g=[],y=[],m=[];for(let p=0;p<u;p++){let _=p*d-o;for(let E=0;E<l;E++){let S=E*h-r;g.push(S,-_,0),y.push(0,0,1),m.push(E/c),m.push(1-p/a)}}for(let p=0;p<a;p++)for(let _=0;_<c;_++){let E=_+l*p,S=_+l*(p+1),A=_+1+l*(p+1),v=_+1+l*p;f.push(E,S,v),f.push(S,A,v)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(y,3)),this.setAttribute("uv",new Wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Io=class i extends un{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let c=[],a=[],l=[],u=[],h=e,d=(t-e)/s,f=new G,g=new et;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),a.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let y=0;y<s;y++){let m=y*(n+1);for(let p=0;p<n;p++){let _=p+m,E=_,S=_+n+1,A=_+n+2,v=_+1;c.push(E,S,v),c.push(S,A,v)}}this.setIndex(c),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};function Fs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(np(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(np(s[0])){let r=[];for(let o=0,c=s.length;o<c;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=Fs(i[t]);for(let s in n)e[s]=n[s]}return e}function np(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Eg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ch(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var fc={clone:Fs,merge:dn},Rg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rg,this.fragmentShader=Cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=Eg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new it().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ml=class extends kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},As=class extends xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hc,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_n=class extends As{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var gl=class extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xl=class extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $i(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function po(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Ig(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ip(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let c=t[r]*e;for(let a=0;a!==e;++a)s[o++]=i[c+a]}return s}function Pg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ri=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let c=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(n=2,r=c);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let c=n+o>>>1;e<t[c]?o=c:n=c+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_l=class extends ri{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Su,endingEnd:Su}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,c=s[r],a=s[o];if(c===void 0)switch(this.getSettings_().endingStart){case wu:r=e,c=2*t-n;break;case Tu:r=s.length-2,c=t+s[r]-s[r+1];break;default:r=e,c=n}if(a===void 0)switch(this.getSettings_().endingEnd){case wu:o=e,a=2*n-t;break;case Tu:o=1,a=n+s[1]-s[0];break;default:o=e-1,a=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(a-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,p=-d*m+2*d*y-d*g,_=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,E=(-1-f)*m+(1.5+f)*y+.5*g,S=f*m-f*y;for(let A=0;A!==c;++A)r[A]=p*o[u+A]+_*o[l+A]+E*o[a+A]+S*o[h+A];return r}},yl=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==c;++d)r[d]=o[l+d]*h+o[a+d]*u;return r}},vl=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bl=class extends ri{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(n-t)/(s-t),y=1-g;for(let m=0;m!==c;++m)r[m]=o[l+m]*y+o[a+m]*g;return r}let d=c*2,f=e-1;for(let g=0;g!==c;++g){let y=o[l+g],m=o[a+g],p=f*d+g*2,_=h[p],E=h[p+1],S=e*d+g*2,A=u[S],v=u[S+1],x=Ng(n,t,_,A,s);r[g]=Jp(x,y,E,v,m)}return r}};function Jp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Lg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ng(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let c=Jp(r,e,t,n,s)-i;if(Math.abs(c)<1e-10)break;let a=Lg(r,e,t,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-c/a))}return r}var Sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$i(t,this.TimeBufferType),this.values=$i(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$i(e.times,Array),values:$i(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),po(e.settings)&&(n.settings={inTangents:$i(e.settings.inTangents,Array),outTangents:$i(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ys:t=this.InterpolantFactoryMethodDiscrete;break;case vs:t=this.InterpolantFactoryMethodLinear;break;case el:t=this.InterpolantFactoryMethodSmooth;break;case Mu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ys;case this.InterpolantFactoryMethodLinear:return vs;case this.InterpolantFactoryMethodSmooth:return el;case this.InterpolantFactoryMethodBezier:return Mu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;po(this.settings)&&(sp(this.settings.inTangents,e),sp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;po(this.settings)&&(rp(this.settings.inTangents,e),rp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==r;c++){let a=n[c];if(typeof a=="number"&&isNaN(a)){Qe("KeyframeTrack: Time is not a valid number.",this,c,a),e=!1;break}if(o!==null&&o>a){Qe("KeyframeTrack: Out of order keys.",this,c,a,o),e=!1;break}o=a}if(s!==void 0&&W0(s))for(let c=0,a=s.length;c!==a;++c){let l=s[c];if(isNaN(l)){Qe("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===el,r=e.length-1,o=1;for(let c=1;c<r;++c){let a=!1,l=e[c],u=e[c+1];if(l!==u&&(c!==1||l!==e[0]))if(s)a=!0;else{let h=c*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let y=t[h+g];if(y!==t[d+g]||y!==t[f+g]){a=!0;break}}}if(a){if(c!==o){e[o]=e[c];let h=c*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let c=r*n,a=o*n,l=0;l!==n;++l)t[a+l]=t[c+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,po(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function sp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function rp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=vs;var Ii=class extends Sn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=ys;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};Po.prototype.ValueTypeName="color";var Pi=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};Pi.prototype.ValueTypeName="number";var Ml=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=(n-t)/(s-t),l=e*c;for(let u=l+c;l!==u;l+=4)bn.slerpFlat(r,0,o,l-c,o,l,a);return r}},oi=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};oi.prototype.ValueTypeName="quaternion";oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends Sn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=ys;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};Ni.prototype.ValueTypeName="vector";var Cr=class{constructor(e="",t=-1,n=[],s=Fp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=hi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,c=n.length;o!==c;++o)t.push(Ug(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Sn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let c=0;c<r;c++){let a=[],l=[];a.push((c+r-1)%r,c,(c+1)%r),l.push(0,1,0);let u=Ig(a);a=ip(a,1,u),l=ip(l,1,u),!s&&a[0]===0&&(a.push(r),l.push(l[0])),o.push(new Pi(".morphTargetInfluences["+t[c].name+"]",a,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let c=0,a=e.length;c<a;c++){let l=e[c],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let o=[];for(let c in s)o.push(this.CreateFromMorphTargetSequence(c,s[c],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Dg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Pi;case"vector":case"vector2":case"vector3":case"vector4":return Ni;case"color":return Po;case"quaternion":return oi;case"bool":case"boolean":return Ii;case"string":return Li}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ug(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Dg(i.type);if(i.times===void 0){let n=[],s=[];Pg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),po(i.settings)&&(t.settings={inTangents:$i(i.settings.inTangents,Float32Array),outTangents:$i(i.settings.outTangents,Float32Array)}),t}var ni={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(op(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!op(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function op(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Sl=class{constructor(e,t,n){let s=this,r=!1,o=0,c=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){c++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,c),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,c),o===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qp=new Sl,ai=class{constructor(e){this.manager=e!==void 0?e:Qp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ai.DEFAULT_MATERIAL_NAME="__DEFAULT";var wi={},Eu=class extends Error{constructor(e,t){super(e),this.response=t}},Ir=class extends ai{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ni.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(wi[e]!==void 0){wi[e].push({onLoad:t,onProgress:n,onError:s});return}wi[e]=[],wi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),c=this.mimeType,a=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ye("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=wi[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,y=0,m=new ReadableStream({start(p){_();function _(){h.read().then(({done:E,value:S})=>{if(E)p.close();else{y+=S.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:f});for(let v=0,x=u.length;v<x;v++){let M=u[v];M.onProgress&&M.onProgress(A)}p.enqueue(S),_()}},E=>{p.error(E)})}}});return new Response(m)}else throw new Eu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(a){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,c));case"json":return l.json();default:if(c==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(c),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{ni.add(`file:${e}`,l);let u=wi[e];delete wi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=wi[e];if(u===void 0)throw this.manager.itemError(e),l;delete wi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ur=new WeakMap,wl=class extends ai{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ni.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=ur.get(o);h===void 0&&(h=[],ur.set(o,h)),h.push({onLoad:t,onError:s})}return o}let c=xr("img");function a(){u(),t&&t(this);let h=ur.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}ur.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),ni.remove(`image:${e}`);let d=ur.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}ur.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){c.removeEventListener("load",a,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",a,!1),c.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),ni.add(`image:${e}`,c),r.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var Lo=class extends ai{constructor(e){super(e)}load(e,t,n,s){let r=new zt,o=new wl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(c){r.image=c,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Es=class extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},No=class extends Es{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},yu=new Je,ap=new G,lp=new G,Pr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ap.setFromMatrixPosition(e.matrixWorld),t.position.copy(ap),lp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){yu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,c=s?s.w/r.y:1,a=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===gr||e.reversedDepth?t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(yu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ja=new G,Ja=new bn,ti=new G,Do=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ja,Ja,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Ja,ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ja,Ja,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Ja,ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Xi=new G,cp=new et,up=new et,Yt=class extends Do{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bs*2*Math.atan(Math.tan(mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,cp,up),t.subVectors(up,cp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*n/l,s*=o.width/a,n*=o.height/l}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ru=class extends Pr{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=bs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Uo=class extends Es{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ru}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Cu=class extends Pr{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0}},Rs=class extends Es{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Cu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Cs=class extends Do{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,c=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,c-=u*this.view.offsetY,a=c-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Iu=class extends Pr{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Is=class extends Es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new Iu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Di=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var vu=new WeakMap,Oo=class extends ai{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ye("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ye("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ni.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{vu.has(o)===!0?(s&&s(vu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let c={};c.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",c.headers=this.requestHeader,c.priority=this.priority,c.cache=this.cache,c.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let a=fetch(e,c).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ni.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),vu.set(a,l),ni.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ni.add(`image-bitmap:${e}`,a),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var hr=-90,dr=1,Lr=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(hr,dr,e,t);s.layers=this.layers,this.add(s);let r=new Yt(hr,dr,e,t);r.layers=this.layers,this.add(r);let o=new Yt(hr,dr,e,t);o.layers=this.layers,this.add(o);let c=new Yt(hr,dr,e,t);c.layers=this.layers,this.add(c);let a=new Yt(hr,dr,e,t);a.layers=this.layers,this.add(a);let l=new Yt(hr,dr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,c,a]=t;for(let l of t)this.remove(l);if(e===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,c,a,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Tl=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var uh="\\[\\]\\.:\\/",Og=new RegExp("["+uh+"]","g"),hh="[^"+uh+"]",Fg="[^"+uh.replace("\\.","")+"]",Bg=/((?:WC+[\/:])*)/.source.replace("WC",hh),kg=/(WCOD+)?/.source.replace("WCOD",Fg),zg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),Gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),Vg=new RegExp("^"+Bg+kg+zg+Gg+"$"),Hg=["material","materials","bones","map"],Qa=["__proto__","constructor","prototype"],Pu=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Og,"")}static parseTrackName(e){let t=Vg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===t||c.uuid===t)return c;let a=n(c.children);if(a)return a}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(Qa.includes(n)||Qa.includes(t.objectIndex)||Qa.includes(s)||Qa.includes(r)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Pu;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mM=new Float32Array(1);var hp=new Je,Ps=class{constructor(e,t,n=0,s=1/0){this.ray=new Zi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hp),this}intersectObject(e,t=!0,n=[]){return Lu(e,this,n,t),n.sort(dp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Lu(e[s],this,n,t);return n.sort(dp),n}};function dp(i,e){return i.distance-e.distance}function Lu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,c=r.length;o<c;o++)Lu(r[o],e,t,!0)}}var xh=class xh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};xh.prototype.isMatrix2=!0;var Nu=xh;function dh(i,e,t,n){let s=Wg(n);switch(t){case Ju:return i*e;case Pl:return i*e/s.components*s.byteLength;case Ll:return i*e/s.components*s.byteLength;case es:return i*e*2/s.components*s.byteLength;case Nl:return i*e*2/s.components*s.byteLength;case Qu:return i*e*3/s.components*s.byteLength;case Tn:return i*e*4/s.components*s.byteLength;case Dl:return i*e*4/s.components*s.byteLength;case zo:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vo:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:case Bl:return Math.max(i,16)*Math.max(e,8)/4;case Ul:case Fl:return Math.max(i,8)*Math.max(e,8)/2;case kl:case zl:case Vl:case Hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gl:case Wo:case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ql:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case rc:case oc:case ac:return Math.ceil(i/4)*Math.ceil(e/4)*16;case lc:case cc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xo:case uc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wg(i){switch(i){case wn:case Yu:return{byteLength:1,components:1};case Or:case Zu:case In:return{byteLength:2,components:1};case Cl:case Il:return{byteLength:2,components:4};case jn:case Rl:case sn:return{byteLength:4,components:1};case Ku:case ju:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function bm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Yg(i){let e=new WeakMap;function t(a,l){let u=a.array,h=a.usage,d=u.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,u,h),a.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,u){let h=l.array,d=l.updateRanges;if(i.bindBuffer(u,a),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let y=d[f],m=d[g];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,d[f]=m)}d.length=f+1;for(let g=0,y=d.length;g<y;g++){let m=d[g];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a,l){return a.start-l.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function c(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,l),u.version=a.version}}return{get:r,remove:o,update:c}}var Zg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kg=`#ifdef USE_ALPHAHASH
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
#endif`,jg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ex=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tx=`#ifdef USE_AOMAP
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
#endif`,nx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ix=`#ifdef USE_BATCHING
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
#endif`,sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ox=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ax=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lx=`#ifdef USE_IRIDESCENCE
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
#endif`,cx=`#ifdef USE_BUMPMAP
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
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_x=`#define PI 3.141592653589793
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
} // validated`,yx=`vec3 transformedNormal = objectNormal;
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
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ax=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ux=`#ifdef USE_GRADIENTMAP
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
}`,Ox=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zx=`#ifdef USE_ANISOTROPY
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
#endif`,Gx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xx=`PhysicalMaterial material;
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
#endif`,$x=`uniform sampler2D dfgLUT;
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
}`,qx=`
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
#endif`,Yx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s_=`#if defined( USE_POINTS_UV )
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
#endif`,r_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l_=`#if defined( USE_MORPHCOLORS )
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
#endif`,c_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u_=`#ifdef USE_MORPHTARGETS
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
#endif`,h_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,x_=`#ifdef USE_NORMALMAP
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
#endif`,__=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N_=`float getShadowMask() {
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
}`,D_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U_=`#ifdef USE_SKINNING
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
#endif`,O_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F_=`#ifdef USE_SKINNING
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
#endif`,B_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V_=`#ifdef USE_TRANSMISSION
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
#endif`,H_=`#ifdef USE_TRANSMISSION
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z_=`uniform sampler2D t2D;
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j_=`uniform float backgroundBlurriness;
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
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ey=`#include <common>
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
}`,ty=`#if DEPTH_PACKING == 3200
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
}`,ny=`#define DISTANCE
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
}`,iy=`#define DISTANCE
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
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ry=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oy=`uniform float scale;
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
}`,ay=`uniform vec3 diffuse;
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
}`,ly=`#include <common>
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
}`,cy=`uniform vec3 diffuse;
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
}`,uy=`#define LAMBERT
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
}`,hy=`#define LAMBERT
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
}`,dy=`#define MATCAP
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
}`,fy=`#define MATCAP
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
}`,py=`#define NORMAL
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
}`,my=`#define NORMAL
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
}`,gy=`#define PHONG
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
}`,xy=`#define PHONG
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
}`,_y=`#define STANDARD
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
}`,yy=`#define STANDARD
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
}`,vy=`#define TOON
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
}`,by=`#define TOON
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
}`,My=`uniform float size;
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
}`,Sy=`uniform vec3 diffuse;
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
}`,wy=`#include <common>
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
}`,Ty=`uniform vec3 color;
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
}`,Ay=`uniform float rotation;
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
}`,Ey=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Zg,alphahash_pars_fragment:Kg,alphamap_fragment:jg,alphamap_pars_fragment:Jg,alphatest_fragment:Qg,alphatest_pars_fragment:ex,aomap_fragment:tx,aomap_pars_fragment:nx,batching_pars_vertex:ix,batching_vertex:sx,begin_vertex:rx,beginnormal_vertex:ox,bsdfs:ax,iridescence_fragment:lx,bumpmap_pars_fragment:cx,clipping_planes_fragment:ux,clipping_planes_pars_fragment:hx,clipping_planes_pars_vertex:dx,clipping_planes_vertex:fx,color_fragment:px,color_pars_fragment:mx,color_pars_vertex:gx,color_vertex:xx,common:_x,defaultnormal_vertex:yx,displacementmap_pars_vertex:vx,displacementmap_vertex:bx,emissivemap_fragment:Mx,emissivemap_pars_fragment:Sx,colorspace_fragment:wx,colorspace_pars_fragment:Tx,envmap_fragment:Ax,envmap_common_pars_fragment:Ex,envmap_pars_fragment:Rx,envmap_pars_vertex:Cx,envmap_physical_pars_fragment:zx,envmap_vertex:Ix,fog_vertex:Px,fog_pars_vertex:Lx,fog_fragment:Nx,fog_pars_fragment:Dx,gradientmap_pars_fragment:Ux,lightmap_pars_fragment:Ox,lights_lambert_fragment:Fx,lights_lambert_pars_fragment:Bx,lights_pars_begin:kx,lights_toon_fragment:Gx,lights_toon_pars_fragment:Vx,lights_phong_fragment:Hx,lights_phong_pars_fragment:Wx,lights_physical_fragment:Xx,lights_physical_pars_fragment:$x,lights_fragment_begin:qx,lights_fragment_maps:Yx,lights_fragment_end:Zx,lightprobes_pars_fragment:Kx,logdepthbuf_fragment:jx,logdepthbuf_pars_fragment:Jx,logdepthbuf_pars_vertex:Qx,logdepthbuf_vertex:e_,map_fragment:t_,map_pars_fragment:n_,map_particle_fragment:i_,map_particle_pars_fragment:s_,metalnessmap_fragment:r_,metalnessmap_pars_fragment:o_,morphinstance_vertex:a_,morphcolor_vertex:l_,morphnormal_vertex:c_,morphtarget_pars_vertex:u_,morphtarget_vertex:h_,normal_fragment_begin:d_,normal_fragment_maps:f_,normal_pars_fragment:p_,normal_pars_vertex:m_,normal_vertex:g_,normalmap_pars_fragment:x_,clearcoat_normal_fragment_begin:__,clearcoat_normal_fragment_maps:y_,clearcoat_pars_fragment:v_,iridescence_pars_fragment:b_,opaque_fragment:M_,packing:S_,premultiplied_alpha_fragment:w_,project_vertex:T_,dithering_fragment:A_,dithering_pars_fragment:E_,roughnessmap_fragment:R_,roughnessmap_pars_fragment:C_,shadowmap_pars_fragment:I_,shadowmap_pars_vertex:P_,shadowmap_vertex:L_,shadowmask_pars_fragment:N_,skinbase_vertex:D_,skinning_pars_vertex:U_,skinning_vertex:O_,skinnormal_vertex:F_,specularmap_fragment:B_,specularmap_pars_fragment:k_,tonemapping_fragment:z_,tonemapping_pars_fragment:G_,transmission_fragment:V_,transmission_pars_fragment:H_,uv_pars_fragment:W_,uv_pars_vertex:X_,uv_vertex:$_,worldpos_vertex:q_,background_vert:Y_,background_frag:Z_,backgroundCube_vert:K_,backgroundCube_frag:j_,cube_vert:J_,cube_frag:Q_,depth_vert:ey,depth_frag:ty,distance_vert:ny,distance_frag:iy,equirect_vert:sy,equirect_frag:ry,linedashed_vert:oy,linedashed_frag:ay,meshbasic_vert:ly,meshbasic_frag:cy,meshlambert_vert:uy,meshlambert_frag:hy,meshmatcap_vert:dy,meshmatcap_frag:fy,meshnormal_vert:py,meshnormal_frag:my,meshphong_vert:gy,meshphong_frag:xy,meshphysical_vert:_y,meshphysical_frag:yy,meshtoon_vert:vy,meshtoon_frag:by,points_vert:My,points_frag:Sy,shadow_vert:wy,shadow_frag:Ty,sprite_vert:Ay,sprite_frag:Ey},Ko=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ao(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ji(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:Ls});r.uniforms.tEquirect.value=t;let o=new Dt(s,r),c=t.minFilter;return t.minFilter===ci&&(t.minFilter=Zt),new Lr(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},gc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Lr(1,10,null),this._boxMesh=new Dt(new Ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ui||e.mapping===Qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=tm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=em(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=em(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xc(i,e,t){return new Ko(i,{minFilter:ci,generateMipmaps:e,type:In,colorSpace:mn,depthBuffer:t})}function zr(i,e,t){return new kn({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:yn,blending:Ls,depthTest:!1,depthWrite:!1})}function em(i){return zr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tm(i){return zr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ry=256,nm=256,Cy=512,vh=class{constructor(e){this._cubeMapGenerator=new gc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(qo(6/r),16),Ry),c=Math.min(2*o,nm),a=2/c,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-a*a/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=xc(o,!1,!1),n.texture.minFilter=Zt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Iy());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/c),d.sourceSize.value=c,d.radius.value=o>16?Math.ceil(4*u/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ui||e.mapping===Qi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(qo(s),nm),Cy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Iy(){return zr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Oe={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},pi={basic:{uniforms:dn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:dn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:dn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:dn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:dn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Ze(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:dn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:dn([Oe.points,Oe.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:dn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:dn([Oe.common,Oe.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:dn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:dn([Oe.sprite,Oe.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:dn([Oe.common,Oe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:dn([Oe.lights,Oe.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};pi.physical={uniforms:dn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var pc={r:0,b:0,g:0},Py=new Je,Mm=new it;Mm.set(-1,0,0,0,1,0,0,0,1);function Ly(i,e,t,n,s,r){let o=new Ze(0),c=s===!0?0:1,a,l,u=null,h=0,d=null,f=new WeakMap,g=null;function y(A){let v=A.isScene===!0?A.background:null;if(v&&v.isTexture){let x=v.mapping;(x===Ui||x===Qi||x===Us||x===Bo)&&A.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=m(A):v=e.get(v)}return v}function m(A){let v=A.background,x=f.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(A,x));let M=A.backgroundBlurriness;if(x.texture!==v||x.version!==v.pmremVersion||x.blurriness!==M){let R=v.image;if(!(R&&(v.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new vh(i)),x.renderTarget=g.fromTexture(v,M,x.renderTarget),x.texture!==v&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),v.addEventListener("dispose",x.onTextureDispose),x.texture=v),x.version=v.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function p(A){let v=!1,x=y(A);x===null?E(o,c):x&&x.isColor&&(E(x,1),v=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(A,v){let x=y(v);x&&x.isCubeTexture?(l===void 0&&(l=new Dt(new Ji(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Fs(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Py.makeRotationFromEuler(v.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Mm),l.material.toneMapped=ut.getTransfer(x.colorSpace)!==St,(u!==x||h!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(a===void 0&&(a=new Dt(new Ci(2,2),new kn({name:"BackgroundMaterial",uniforms:Fs(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=x,a.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,a.material.toneMapped=ut.getTransfer(x.colorSpace)!==St,x.matrixAutoUpdate===!0&&x.updateMatrix(),a.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||d!==i.toneMapping)&&(a.material.needsUpdate=!0,u=x,h=x.version,d=i.toneMapping),a.layers.enableAll(),A.unshift(a,a.geometry,a.material,0,0,null))}function E(A,v){A.getRGB(pc,ch(i)),t.buffers.color.setClear(pc.r,pc.g,pc.b,v,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(A,v=1){o.set(A),c=v,E(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,E(o,c)},render:p,addToRenderList:_,dispose:S}}function Ny(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function c(L,F,U,q,X){let ne=!1,Y=h(L,q,U,F);r!==Y&&(r=Y,l(r.object)),ne=f(L,q,U,X),ne&&g(L,q,U,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(ne||o)&&(o=!1,S(L,F,U,q),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function a(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function h(L,F,U,q){let X=q.wireframe===!0,ne=n[F.id];ne===void 0&&(ne={},n[F.id]=ne);let Y=L.isInstancedMesh===!0?L.id:0,oe=ne[Y];oe===void 0&&(oe={},ne[Y]=oe);let K=oe[U.id];K===void 0&&(K={},oe[U.id]=K);let ee=K[X];return ee===void 0&&(ee=d(a()),K[X]=ee),ee}function d(L){let F=[],U=[],q=[];for(let X=0;X<t;X++)F[X]=0,U[X]=0,q[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:U,attributeDivisors:q,object:L,attributes:{},index:null}}function f(L,F,U,q){let X=r.attributes,ne=F.attributes,Y=0,oe=U.getAttributes();for(let K in oe)if(oe[K].location>=0){let N=X[K],J=ne[K];if(J===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),N===void 0||N.attribute!==J||J&&N.data!==J.data)return!0;Y++}return r.attributesNum!==Y||r.index!==q}function g(L,F,U,q){let X={},ne=F.attributes,Y=0,oe=U.getAttributes();for(let K in oe)if(oe[K].location>=0){let N=ne[K];N===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(N=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(N=L.instanceColor));let J={};J.attribute=N,N&&N.data&&(J.data=N.data),X[K]=J,Y++}r.attributes=X,r.attributesNum=Y,r.index=q}function y(){let L=r.newAttributes;for(let F=0,U=L.length;F<U;F++)L[F]=0}function m(L){p(L,0)}function p(L,F){let U=r.newAttributes,q=r.enabledAttributes,X=r.attributeDivisors;U[L]=1,q[L]===0&&(i.enableVertexAttribArray(L),q[L]=1),X[L]!==F&&(i.vertexAttribDivisor(L,F),X[L]=F)}function _(){let L=r.newAttributes,F=r.enabledAttributes;for(let U=0,q=F.length;U<q;U++)F[U]!==L[U]&&(i.disableVertexAttribArray(U),F[U]=0)}function E(L,F,U,q,X,ne,Y){Y===!0?i.vertexAttribIPointer(L,F,U,X,ne):i.vertexAttribPointer(L,F,U,q,X,ne)}function S(L,F,U,q){y();let X=q.attributes,ne=U.getAttributes(),Y=F.defaultAttributeValues;for(let oe in ne){let K=ne[oe];if(K.location>=0){let ee=X[oe];if(ee===void 0&&(oe==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),oe==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor)),ee!==void 0){let N=ee.normalized,J=ee.itemSize,fe=e.get(ee);if(fe===void 0)continue;let H=fe.buffer,pe=fe.type,I=fe.bytesPerElement,V=pe===i.INT||pe===i.UNSIGNED_INT||ee.gpuType===Rl;if(ee.isInterleavedBufferAttribute){let Q=ee.data,ye=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,Te=ee.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let Me=0;Me<K.locationSize;Me++)p(K.location+Me,Q.meshPerAttribute);L.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Me=0;Me<K.locationSize;Me++)m(K.location+Me);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Me=0;Me<K.locationSize;Me++)E(K.location+Me,J/K.locationSize,pe,N,ye*I,(Te+J/K.locationSize*Me)*I,V)}else{if(ee.isInstancedBufferAttribute){for(let Q=0;Q<K.locationSize;Q++)p(K.location+Q,ee.meshPerAttribute);L.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Q=0;Q<K.locationSize;Q++)m(K.location+Q);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Q=0;Q<K.locationSize;Q++)E(K.location+Q,J/K.locationSize,pe,N,J*I,J/K.locationSize*Q*I,V)}}else if(Y!==void 0){let N=Y[oe];if(N!==void 0)switch(N.length){case 2:i.vertexAttrib2fv(K.location,N);break;case 3:i.vertexAttrib3fv(K.location,N);break;case 4:i.vertexAttrib4fv(K.location,N);break;default:i.vertexAttrib1fv(K.location,N)}}}}_()}function A(){R();for(let L in n){let F=n[L];for(let U in F){let q=F[U];for(let X in q){let ne=q[X];for(let Y in ne)u(ne[Y].object),delete ne[Y];delete q[X]}}delete n[L]}}function v(L){if(n[L.id]===void 0)return;let F=n[L.id];for(let U in F){let q=F[U];for(let X in q){let ne=q[X];for(let Y in ne)u(ne[Y].object),delete ne[Y];delete q[X]}}delete n[L.id]}function x(L){for(let F in n){let U=n[F];for(let q in U){let X=U[q];if(X[L.id]===void 0)continue;let ne=X[L.id];for(let Y in ne)u(ne[Y].object),delete ne[Y];delete X[L.id]}}}function M(L){for(let F in n){let U=n[F],q=L.isInstancedMesh===!0?L.id:0,X=U[q];if(X!==void 0){for(let ne in X){let Y=X[ne];for(let oe in Y)u(Y[oe].object),delete Y[oe];delete X[ne]}delete U[q],Object.keys(U).length===0&&delete n[F]}}}function R(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:R,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:v,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function Dy(i,e,t){let n;function s(a){n=a}function r(a,l){i.drawArrays(n,a,l),t.update(l,n,1)}function o(a,l,u){u!==0&&(i.drawArraysInstanced(n,a,l,u),t.update(l,n,u))}function c(a,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=c}function Uy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Tn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(x){let M=x===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==wn&&x!==sn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=a(l);u!==l&&(Ye("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:S,maxSamples:A,samples:v}}function Oy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new tn,c=new it,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let _=r?0:n,E=_*4,S=p.clippingState||null;a.value=S,S=u(g,d,E,f);for(let A=0;A!==E;++A)S[A]=t[A];p.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=a.value,g!==!0||m===null){let p=f+y*4,_=d.matrixWorldInverse;c.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,S=f;E!==y;++E,S+=4)o.copy(h[E]).applyMatrix4(_,c),o.normal.toArray(m,S),m[S+3]=o.constant}a.value=m,a.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var im=256,Fy=3,By=20,Sm=256,wm=16,ky=3,zy=new G,Gy=new Ze,kr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:c=zy}=r,a=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=a.autoClear,d=a.autoClearColor,f=a.autoClearDepth,g=a.autoClearStencil,y=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,y===null&&(e.background=a.getClearColor(Gy));let m=new Lr(n,s,u);return m.position.copy(c),m.update(a,e),a.autoClear=h,a.autoClearColor=d,a.autoClearDepth=f,a.autoClearStencil=g,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(im,qo(e))}_fromTexture(e,t){e.mapping===Ui||e.mapping===Qi?this._setSize(e.image.length===0?im:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xc(e,!1,!1),n=Math.log2(e)-Fy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Vy(),this._integrationMaterial=Hy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/wm);for(let o=0;o<=n;o++){let c=i.lodToRoughness(o,n);if(o>n-ky)r.roughness.value=c,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=c>0?Math.log2(t)+.5*Math.log2(6/(Sm*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Vy(){return zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Hy(){return zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wm}},`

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
	`)}function Wy(){return zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${By}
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
	`)}function Xy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Us||f===Bo)if(e.has(d)){let g=e.get(d).texture;return c(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let y=new Ko(g.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",l),c(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Us||f===Bo,y=f===Ui||f===Qi;if(g||y){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new kr(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return g&&_&&_.height>0||y&&_&&a(_)?(n===null&&(n=new kr(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function c(d,f){return f===Us?d.mapping=Ui:f===Bo&&(d.mapping=Qi),d}function a(d){let f=0,g=6;for(let y=0;y<g;y++)d[y]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function $y(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Bn("WebGLRenderer: "+n+" extension not supported."),s}}}function qy(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function c(g){a(g.target)}function a(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",c),delete s[g.id],o.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",c),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(g){let y=g.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function h(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let _=y!==null?y.count:m.count-1,E=m.count>=65535?wr:Sr,S=new E(Math.ceil(_/3)*6,1),A=S.array;if(y!==null){let x=y.array;p=y.version;for(let M=0,R=0;M<_;M+=3){let w=x[M+0],L=x[M+1],F=x[M+2];A[R++]=w,A[R++]=L,A[R++]=L,A[R++]=F,A[R++]=F,A[R++]=w}}else{p=m.version;for(let x=0,M=0;x<_;x+=3){let R=x+0,w=x+1,L=x+2;A[M++]=R,A[M++]=w,A[M++]=w,A[M++]=L,A[M++]=L,A[M++]=R}}S.version=p;let v=r.get(g);v&&e.remove(v),r.set(g,S)}function d(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&h(g)}else h(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&a(y)}}return{get:l,update:u,getWireframeAttribute:d,dispose:f}}function Yy(i,e,t){let n;function s(h){n=h}let r,o;function c(h){r=h.type,o=h.bytesPerElement}function a(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function l(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let y=0;for(let m=0;m<f;m++)y+=d[m];t.update(y,n,1)}this.setMode=s,this.setIndex=c,this.render=a,this.renderInstances=l,this.renderMultiDraw=u}function Zy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,c){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=c*(r/3);break;case i.LINES:t.lines+=c*(r/2);break;case i.LINE_STRIP:t.lines+=c*(r-1);break;case i.LINE_LOOP:t.lines+=c*r;break;case i.POINTS:t.points+=c*r;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ky(i,e,t){let n=new WeakMap,s=new gt;function r(o,c,a){let l=o.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(c);if(d===void 0||d.count!==h){let R=function(){x.dispose(),n.delete(c),c.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=c.morphAttributes.position!==void 0,g=c.morphAttributes.normal!==void 0,y=c.morphAttributes.color!==void 0,m=c.morphAttributes.position||[],p=c.morphAttributes.normal||[],_=c.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),y===!0&&(E=3);let S=c.attributes.position.count*E,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let v=new Float32Array(S*A*4*h),x=new yo(v,S,A,h);x.type=sn,x.needsUpdate=!0;let M=E*4;for(let w=0;w<h;w++){let L=m[w],F=p[w],U=_[w],q=S*A*4*w;for(let X=0;X<L.count;X++){let ne=X*M;f===!0&&(s.fromBufferAttribute(L,X),v[q+ne+0]=s.x,v[q+ne+1]=s.y,v[q+ne+2]=s.z,v[q+ne+3]=0),g===!0&&(s.fromBufferAttribute(F,X),v[q+ne+4]=s.x,v[q+ne+5]=s.y,v[q+ne+6]=s.z,v[q+ne+7]=0),y===!0&&(s.fromBufferAttribute(U,X),v[q+ne+8]=s.x,v[q+ne+9]=s.y,v[q+ne+10]=s.z,v[q+ne+11]=U.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new et(S,A)},n.set(c,d),c.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let g=c.morphTargetsRelative?1:1-f;a.getUniforms().setValue(i,"morphTargetBaseInfluence",g),a.getUniforms().setValue(i,"morphTargetInfluences",l)}a.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function jy(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function c(){r=new WeakMap}function a(l){let u=l.target;u.removeEventListener("dispose",a),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:c}}var Jy={[zu]:"LINEAR_TONE_MAPPING",[Gu]:"REINHARD_TONE_MAPPING",[Vu]:"CINEON_TONE_MAPPING",[Hu]:"ACES_FILMIC_TONE_MAPPING",[Xu]:"AGX_TONE_MAPPING",[$u]:"NEUTRAL_TONE_MAPPING",[Wu]:"CUSTOM_TONE_MAPPING"};function Qy(i,e,t,n,s,r){let o=new gn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,a=null,l=null,u=new un;u.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let h=new ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Dt(u,h),f=new Cs(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,_=null,E=[],S=!1,A=performance.now();this.setSize=function(v,x){o.setSize(v,x),c!==null&&c.setSize(v,x),a!==null&&a.setSize(v,x);for(let M=0;M<E.length;M++){let R=E[M];R.setSize&&R.setSize(v,x)}},this.setEffects=function(v){E=v,S=E.length>0&&E[0].isRenderPass===!0;let x=o.width,M=o.height;E.length>0&&c===null&&(c=new gn(x,M,{type:In,depthBuffer:!1,stencilBuffer:!1}),a=new gn(x,M,{type:In,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&E.some(w=>w.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&l===null&&(l=new Ri(x,M),r===!0&&(l.format=ui,l.type=Os)),o.dispose(),o.depthTexture=R?l:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let w=0;w<E.length;w++){let L=E[w];L.setSize&&L.setSize(x,M),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(v,x){if(m||v.toneMapping===li&&E.length===0)return!1;if(_=x,x!==null){let M=x.width,R=x.height;(o.width!==M||o.height!==R)&&this.setSize(M,R)}return S===!1&&v.setRenderTarget(o),p=v.toneMapping,v.toneMapping=li,!0},this.hasRenderPass=function(){return S},this.end=function(v){v.toneMapping=p,m=!0;let x=performance.now(),M=(x-A)/1e3;A=x;let R=o,w=c;for(let L=0;L<E.length;L++){let F=E[L];F.enabled!==!1&&(F.render(v,w,R,M),F.needsSwap!==!1&&(R=w,w=w===c?a:c))}if(g!==v.outputColorSpace||y!==v.toneMapping){g=v.outputColorSpace,y=v.toneMapping,h.defines={},ut.getTransfer(g)===St&&(h.defines.SRGB_TRANSFER="");let L=Jy[y];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,v.setRenderTarget(_),v.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Tm=new zt,Am=new Ri(1,1),Em=new Ro(1),Rm=new yo,Cm=new hl,Im=new Ao,sm=[],rm=[],om=new Float32Array(16),am=new Float32Array(9),lm=new Float32Array(4);function Gr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=sm[s];if(r===void 0&&(r=new Float32Array(s),sm[s]=r),e!==0){n.toArray(r,0);for(let o=1,c=0;o!==e;++o)c+=t,i[o].toArray(r,c)}return r}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function yc(i,e){let t=rm[e];t===void 0&&(t=new Int32Array(e),rm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ev(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function sv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,n))return;lm.set(n),i.uniformMatrix2fv(this.addr,!1,lm),jt(t,n)}}function rv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,n))return;am.set(n),i.uniformMatrix3fv(this.addr,!1,am),jt(t,n)}}function ov(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,n))return;om.set(n),i.uniformMatrix4fv(this.addr,!1,om),jt(t,n)}}function av(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function hv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function vc(i){return i.version===0&&(i.compareFunction=ih,i.needsUpdate=!0),i}function mv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vc(Am):r=Tm,t.setTexture2D(e||r,s)}function gv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Cm,s)}function xv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vc(Em):r=Im,t.setTextureCube(e||r,s)}function _v(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Rm,s)}function yv(i){switch(i){case 5126:return ev;case 35664:return tv;case 35665:return nv;case 35666:return iv;case 35674:return sv;case 35675:return rv;case 35676:return ov;case 5124:case 35670:return av;case 35667:case 35671:return lv;case 35668:case 35672:return cv;case 35669:case 35673:return uv;case 5125:return hv;case 36294:return dv;case 36295:return fv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return mv;case 35679:case 36299:case 36307:return gv;case 35680:case 36300:case 36308:case 36293:return xv;case 36289:case 36303:case 36311:case 36292:return _v}}function vv(i,e){i.uniform1fv(this.addr,e)}function bv(i,e){let t=Gr(e,this.size,2);i.uniform2fv(this.addr,t)}function Mv(i,e){let t=Gr(e,this.size,3);i.uniform3fv(this.addr,t)}function Sv(i,e){let t=Gr(e,this.size,4);i.uniform4fv(this.addr,t)}function wv(i,e){let t=Gr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Tv(i,e){let t=Gr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Av(i,e){let t=Gr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ev(i,e){i.uniform1iv(this.addr,e)}function Rv(i,e){i.uniform2iv(this.addr,e)}function Cv(i,e){i.uniform3iv(this.addr,e)}function Iv(i,e){i.uniform4iv(this.addr,e)}function Pv(i,e){i.uniform1uiv(this.addr,e)}function Lv(i,e){i.uniform2uiv(this.addr,e)}function Nv(i,e){i.uniform3uiv(this.addr,e)}function Dv(i,e){i.uniform4uiv(this.addr,e)}function Uv(i,e,t){let n=this.cache,s=e.length,r=yc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=vc(Am):o=Tm;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||o,r[c])}function Ov(i,e,t){let n=this.cache,s=e.length,r=yc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Cm,r[o])}function Fv(i,e,t){let n=this.cache,s=e.length,r=yc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=vc(Em):o=Im;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||o,r[c])}function Bv(i,e,t){let n=this.cache,s=e.length,r=yc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Rm,r[o])}function kv(i){switch(i){case 5126:return vv;case 35664:return bv;case 35665:return Mv;case 35666:return Sv;case 35674:return wv;case 35675:return Tv;case 35676:return Av;case 5124:case 35670:return Ev;case 35667:case 35671:return Rv;case 35668:case 35672:return Cv;case 35669:case 35673:return Iv;case 5125:return Pv;case 36294:return Lv;case 36295:return Nv;case 36296:return Dv;case 35678:case 36198:case 36298:case 36306:case 35682:return Uv;case 35679:case 36299:case 36307:return Ov;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Bv}}var bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yv(t.type)}},Mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kv(t.type)}},Sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let c=s[r];c.setValue(e,t[c.id],n)}}},_h=/(\w+)(\])?(\[|\.)?/g;function cm(i,e){i.seq.push(e),i.map[e.id]=e}function zv(i,e,t){let n=i.name,s=n.length;for(_h.lastIndex=0;;){let r=_h.exec(n),o=_h.lastIndex,c=r[1],a=r[2]==="]",l=r[3];if(a&&(c=c|0),l===void 0||l==="["&&o+2===s){cm(t,l===void 0?new bh(c,i,e):new Mh(c,i,e));break}else{let h=t.map[c];h===void 0&&(h=new Sh(c),cm(t,h)),t=h}}}var Br=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let c=e.getActiveUniform(t,o),a=e.getUniformLocation(t,c.name);zv(c,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let c=t[r],a=n[c.id];a.needsUpdate!==!1&&c.setValue(e,a.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function um(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Gv=37297,Vv=0;function Hv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let c=o+1;n.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return n.join(`
`)}var hm=new it;function Wv(i){ut._getMatrix(hm,ut.workingColorSpace,i);let e=`mat3( ${hm.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case xo:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function dm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let c=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Hv(i.getShaderSource(e),c)}else return r}function Xv(i,e){let t=Wv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $v={[zu]:"Linear",[Gu]:"Reinhard",[Vu]:"Cineon",[Hu]:"ACESFilmic",[Xu]:"AgX",[$u]:"Neutral",[Wu]:"Custom"};function qv(i,e){let t=$v[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var mc=new G;function Yv(){ut.getLuminanceCoefficients(mc);let i=mc.x.toFixed(4),e=mc.y.toFixed(4),t=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zo).join(`
`)}function Kv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:c}}return t}function Zo(i){return i!==""}function fm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jv=/^[ \t]*#include +<([\w\d./]+)>/gm;function wh(i){return i.replace(Jv,Qv)}function Qv(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wh(t)}var e1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mm(i){return i.replace(e1,t1)}function t1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var n1={[Fo]:"SHADOWMAP_TYPE_PCF",[Nr]:"SHADOWMAP_TYPE_VSM"};function i1(i){return n1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var s1={[Qi]:"ENVMAP_MODE_REFRACTION"};function r1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":s1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var o1={[ku]:"ENVMAP_BLENDING_MULTIPLY",[Dp]:"ENVMAP_BLENDING_MIX",[Up]:"ENVMAP_BLENDING_ADD"};function a1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":o1[i.combine]||"ENVMAP_BLENDING_NONE"}function l1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,c=t.fragmentShader,a=i1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=r1(t),h=a1(t),d=Zv(t),f=Kv(r),g=s.createProgram(),y,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Zo).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Zo).join(`
`),m.length>0&&(m+=`
`)):(y=[gm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zo).join(`
`),m=[gm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?ct.tonemapping_pars_fragment:"",t.toneMapping!==li?qv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Xv("linearToOutputTexel",t.outputColorSpace),Yv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zo).join(`
`)),o=wh(o),o=fm(o,t),o=pm(o,t),c=wh(c),c=fm(c,t),c=pm(c,t),o=mm(o),c=mm(c),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=p+y+o,E=p+m+c,S=um(s,s.VERTEX_SHADER,_),A=um(s,s.FRAGMENT_SHADER,E);s.attachShader(g,S),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function v(w){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(A)||"",q=L.trim(),X=F.trim(),ne=U.trim(),Y=!0,oe=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,A);else{let K=dm(s,S,"vertex"),ee=dm(s,A,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+q+`
`+K+`
`+ee)}else q!==""?Ye("WebGLProgram: Program Info Log:",q):(X===""||ne==="")&&(oe=!1);oe&&(w.diagnostics={runnable:Y,programLog:q,vertexShader:{log:X,prefix:y},fragmentShader:{log:ne,prefix:m}})}s.deleteShader(S),s.deleteShader(A),x=new Br(s,g),M=jv(s,g)}let x;this.getUniforms=function(){return x===void 0&&v(this),x};let M;this.getAttributes=function(){return M===void 0&&v(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,Gv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=A,this}var c1=0,Th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ah(e),t.set(e,n)),n}},Ah=class{constructor(e){this.id=c1++,this.code=e,this.usedTimes=0}};function u1(i){return i===es||i===Wo||i===Xo}function h1(i,e,t,n,s,r){let o=new vr,c=new Th,a=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return a.add(x),x===0?"uv":`uv${x}`}function g(x,M,R,w,L,F){let U=w.fog,q=L.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,ne=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Y=e.get(x.envMap||X,ne),oe=d[x.type],K=n.precision;x.precision!==null&&(K=n.getMaxPrecision(x.precision),K!==x.precision&&Ye("WebGLProgram.getParameters:",x.precision,"not supported, using",K,"instead."));let ee=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,N=ee!==void 0?ee.length:0,J=0;q.morphAttributes.position!==void 0&&(J=1),q.morphAttributes.normal!==void 0&&(J=2),q.morphAttributes.color!==void 0&&(J=3);let fe,H,pe,I;if(oe){let Ue=pi[oe];fe=Ue.vertexShader,H=Ue.fragmentShader}else{fe=x.vertexShader,H=x.fragmentShader;let Ue=c.getVertexShaderStage(x),at=c.getFragmentShaderStage(x);c.update(x,Ue,at),pe=Ue.id,I=at.id}let V=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),ye=L.isInstancedMesh===!0,Te=L.isBatchedMesh===!0,Me=!!x.map,z=!!x.matcap,te=!!Y,ce=te&&Y.isPMREMTexture===!0,$=!!x.aoMap,O=!!x.lightMap,ie=!!x.bumpMap&&x.wireframe===!1,ae=!!x.normalMap,ge=!!x.displacementMap,we=!!x.emissiveMap,Ce=!!x.metalnessMap,k=!!x.roughnessMap,_e=x.anisotropy>0,P=x.clearcoat>0,Ke=x.diffuseRoughness>0,ke=x.dispersion>0,Be=x.retroreflectivity>0,me=x.iridescence>0,xt=x.sheen>0,He=x.transmission>0,We=_e&&!!x.anisotropyMap,C=P&&!!x.clearcoatMap,b=P&&!!x.clearcoatNormalMap,W=P&&!!x.clearcoatRoughnessMap,xe=Ke&&!!x.diffuseRoughnessMap,de=me&&!!x.iridescenceMap,Ee=me&&!!x.iridescenceThicknessMap,Ie=xt&&!!x.sheenColorMap,ue=xt&&!!x.sheenRoughnessMap,he=!!x.specularMap,Re=!!x.specularColorMap,ze=!!x.specularIntensityMap,D=He&&!!x.transmissionMap,le=He&&!!x.thicknessMap,ve=!!x.gradientMap,Se=!!x.alphaMap,Ne=x.alphaTest>0,De=!!x.alphaHash,tt=!!x.extensions,be=li;x.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(be=i.toneMapping);let rt=ce?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,qe={shaderID:oe,shaderType:x.type,shaderName:x.name,vertexShader:fe,fragmentShader:H,defines:x.defines,customVertexShaderID:pe,customFragmentShaderID:I,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:K,batching:Te,batchingColor:Te&&L._colorsTexture!==null,instancing:ye,instancingColor:ye&&L.instanceColor!==null,instancingMorph:ye&&L.morphTexture!==null,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Me,matcap:z,envMap:te,envMapMode:te&&Y.mapping,envMapPMREM:ce,envMapMaxLod:ce?rt.length-1:null,envMapSize:ce?rt[0].width:null,aoMap:$,lightMap:O,bumpMap:ie,normalMap:ae,displacementMap:ge,emissiveMap:we,normalMapObjectSpace:ae&&x.normalMapType===kp,normalMapTangentSpace:ae&&x.normalMapType===hc,packedNormalMap:ae&&x.normalMapType===hc&&u1(x.normalMap.format),metalnessMap:Ce,roughnessMap:k,anisotropy:_e,anisotropyMap:We,clearcoat:P,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:W,diffuseRoughness:Ke,diffuseRoughnessMap:xe,dispersion:ke,retroreflection:Be,iridescence:me,iridescenceMap:de,iridescenceThicknessMap:Ee,sheen:xt,sheenColorMap:Ie,sheenRoughnessMap:ue,specularMap:he,specularColorMap:Re,specularIntensityMap:ze,transmission:He,transmissionMap:D,thicknessMap:le,gradientMap:ve,opaque:x.transparent===!1&&x.blending===Dr&&x.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ne,alphaHash:De,combine:x.combine,mapUv:Me&&f(x.map.channel),aoMapUv:$&&f(x.aoMap.channel),lightMapUv:O&&f(x.lightMap.channel),bumpMapUv:ie&&f(x.bumpMap.channel),normalMapUv:ae&&f(x.normalMap.channel),displacementMapUv:ge&&f(x.displacementMap.channel),emissiveMapUv:we&&f(x.emissiveMap.channel),metalnessMapUv:Ce&&f(x.metalnessMap.channel),roughnessMapUv:k&&f(x.roughnessMap.channel),anisotropyMapUv:We&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:de&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ue&&f(x.sheenRoughnessMap.channel),specularMapUv:he&&f(x.specularMap.channel),specularColorMapUv:Re&&f(x.specularColorMap.channel),specularIntensityMapUv:ze&&f(x.specularIntensityMap.channel),transmissionMapUv:D&&f(x.transmissionMap.channel),thicknessMapUv:le&&f(x.thicknessMap.channel),alphaMapUv:Se&&f(x.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ae||_e),vertexNormals:!!q.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!q.attributes.uv&&(Me||Se),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||q.attributes.normal===void 0&&ae===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Q,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:J,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:Me&&x.map.isVideoTexture===!0&&ut.getTransfer(x.map.colorSpace)===St,decodeVideoTextureEmissive:we&&x.emissiveMap.isVideoTexture===!0&&ut.getTransfer(x.emissiveMap.colorSpace)===St,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===vn,flipSided:x.side===yn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:tt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&x.extensions.multiDraw===!0||Te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return qe.vertexUv1s=a.has(1),qe.vertexUv2s=a.has(2),qe.vertexUv3s=a.has(3),a.clear(),qe}function y(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)M.push(R),M.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(M,x),p(M,x)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function p(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let M=d[x.type],R;if(M){let w=pi[M];R=fc.clone(w.uniforms)}else R=x.uniforms;return R}function E(x,M){let R=u.get(M);return R!==void 0?++R.usedTimes:(R=new l1(i,M,x,s),l.push(R),u.set(M,R)),R}function S(x){if(--x.usedTimes===0){let M=l.indexOf(x);l[M]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){c.remove(x)}function v(){c.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:E,releaseProgram:S,releaseShaderCache:A,programs:l,dispose:v}}function d1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let c=i.get(o);return c===void 0&&(c={},i.set(o,c)),c}function n(o){i.delete(o)}function s(o,c,a){i.get(o)[c]=a}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function f1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function xm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _m(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function c(d,f,g,y,m,p){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:p},i[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=g,_.materialVariant=o(d),_.groupOrder=y,_.renderOrder=d.renderOrder,_.z=m,_.group=p),e++,_}function a(d,f,g,y,m,p,_){_.reversedDepth===!0&&(m=-m);let E=c(d,f,g,y,m,p);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function l(d,f,g,y,m,p){let _=c(d,f,g,y,m,p);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function u(d,f){t.length>1&&t.sort(d||f1),n.length>1&&n.sort(f||xm),s.length>1&&s.sort(f||xm)}function h(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:u}}function p1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new _m,i.set(n,[o])):s>=r.length?(o=new _m,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function m1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Ze};break;case"SpotLight":t={position:new G,direction:new G,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function g1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var x1=0;function _1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function y1(i){let e=new m1,t=g1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Je,o=new Je;function c(l){let u=0,h=0,d=0,f=0,g=0,y=0,m=0,p=0,_=0,E=0,S=0,A=0,v=0,x=0,M=0,R=0;l.sort(_1);for(let L=0,F=l.length;L<F;L++){let U=l[L],q=U.color,X=U.intensity,ne=U.distance,Y=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===es?Y=U.shadow.map.texture:Y=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=q.r*X,h+=q.g*X,d+=q.b*X;else if(U.isSunLight){let oe=e.get(U);if(oe.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let K=U.shadow,ee=t.get(U);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=Y;let N=K.getViewportCount();for(let J=0;J<N;J++)n.sunShadowMatrix[y+J]=K.getMatrix(J),n.sunShadowCascade[y+J]=K._cascadeData[J];y+=N,g++}n.sun[f]=oe,f++}else if(U.isDirectionalLight){let oe=e.get(U);if(oe.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let K=U.shadow,ee=t.get(U);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,n.directionalShadow[m]=ee,n.directionalShadowMap[m]=Y,n.directionalShadowMatrix[m]=U.shadow.matrix,A++}n.directional[m]=oe,m++}else if(U.isSpotLight){let oe=e.get(U);oe.position.setFromMatrixPosition(U.matrixWorld),oe.color.copy(q).multiplyScalar(X),oe.distance=ne,oe.coneCos=Math.cos(U.angle),oe.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),oe.decay=U.decay,n.spot[_]=oe;let K=U.shadow;if(U.map&&(n.spotLightMap[M]=U.map,M++,K.updateMatrices(U),U.castShadow&&R++),n.spotLightMatrix[_]=K.matrix,U.castShadow){let ee=t.get(U);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,n.spotShadow[_]=ee,n.spotShadowMap[_]=Y,x++}_++}else if(U.isRectAreaLight){let oe=e.get(U);oe.color.copy(q).multiplyScalar(X),oe.halfWidth.set(U.width*.5,0,0),oe.halfHeight.set(0,U.height*.5,0),n.rectArea[E]=oe,E++}else if(U.isPointLight){let oe=e.get(U);if(oe.color.copy(U.color).multiplyScalar(U.intensity),oe.distance=U.distance,oe.decay=U.decay,U.castShadow){let K=U.shadow,ee=t.get(U);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,ee.shadowCameraNear=K.camera.near,ee.shadowCameraFar=K.camera.far,n.pointShadow[p]=ee,n.pointShadowMap[p]=Y,n.pointShadowMatrix[p]=U.shadow.matrix,v++}n.point[p]=oe,p++}else if(U.isHemisphereLight){let oe=e.get(U);oe.skyColor.copy(U.color).multiplyScalar(X),oe.groundColor.copy(U.groundColor).multiplyScalar(X),n.hemi[S]=oe,S++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let w=n.hash;(w.sunLength!==f||w.directionalLength!==m||w.pointLength!==p||w.spotLength!==_||w.rectAreaLength!==E||w.hemiLength!==S||w.numSunShadows!==g||w.numDirectionalShadows!==A||w.numPointShadows!==v||w.numSpotShadows!==x||w.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=E,n.point.length=p,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-R,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=R,w.sunLength=f,w.directionalLength=m,w.pointLength=p,w.spotLength=_,w.rectAreaLength=E,w.hemiLength=S,w.numSunShadows=g,w.numDirectionalShadows=A,w.numPointShadows=v,w.numSpotShadows=x,w.numSpotMaps=M,n.version=x1++)}function a(l,u){let h=0,d=0,f=0,g=0,y=0,m=0,p=u.matrixWorldInverse;for(let _=0,E=l.length;_<E;_++){let S=l[_];if(S.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(p),h++}else if(S.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),d++}else if(S.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(p),o.identity(),r.copy(S.matrixWorld),r.premultiply(p),o.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),y++}else if(S.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:c,setupView:a,state:n}}function ym(i){let e=new y1(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function c(h){n.push(h)}function a(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:c}}function v1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),c;return o===void 0?(c=new ym(i),e.set(s,[c])):r>=o.length?(c=new ym(i),o.push(c)):c=o[r],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var b1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M1=`uniform sampler2D shadow_pass;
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
}`,S1=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],w1=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],vm=new Je,Yo=new G,yh=new G;function T1(i,e,t){let n=new ji,s=new et,r=new et,o=new gt,c=new gl,a=new xl,l={},u=t.maxTextureSize,h={[zn]:yn,[yn]:zn,[vn]:vn},d=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:b1,fragmentShader:M1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new un;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Dt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fo;let p=this.type;this.render=function(v,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===mp&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fo);let R=i.getRenderTarget(),w=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ls),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let U=p!==this.type;U&&x.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(X=>X.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,X=v.length;q<X;q++){let ne=v[q],Y=ne.shadow;if(Y===void 0){Ye("WebGLShadowMap:",ne,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let oe=Y.getFrameExtents();s.multiply(oe),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/oe.x),s.x=r.x*oe.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/oe.y),s.y=r.y*oe.y,Y.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=K,Y.map===null||U===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Nr){if(ne.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new gn(s.x,s.y,{format:es,type:In,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),Y.map.texture.name=ne.name+".shadowMap",Y.map.depthTexture=new Ri(s.x,s.y,sn),Y.map.depthTexture.name=ne.name+".shadowMapDepth",Y.map.depthTexture.format=ii,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Pt,Y.map.depthTexture.magFilter=Pt}else ne.isPointLight?(Y.map=new Ko(s.x),Y.map.depthTexture=new Ro(s.x,jn)):(Y.map=new gn(s.x,s.y),Y.map.depthTexture=new Ri(s.x,s.y,jn)),Y.map.depthTexture.name=ne.name+".shadowMap",Y.map.depthTexture.format=ii,this.type===Fo?(Y.map.depthTexture.compareFunction=K?nh:th,Y.map.depthTexture.minFilter=Zt,Y.map.depthTexture.magFilter=Zt):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Pt,Y.map.depthTexture.magFilter=Pt);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let ee=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();ne.isPointLight!==!0&&Y.updateMatrices(ne,M);let N=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:M.layers;for(let J=0;J<ee;J++){let fe=Y.getCamera(J);if(ne.isPointLight){let H=Y.camera,pe=Y.matrix,I=ne.distance||H.far;I!==H.far&&(H.far=I,H.updateProjectionMatrix()),Yo.setFromMatrixPosition(ne.matrixWorld),H.position.copy(Yo),yh.copy(H.position),yh.add(S1[J]),H.up.copy(w1[J]),H.lookAt(yh),H.updateMatrixWorld(),pe.makeTranslation(-Yo.x,-Yo.y,-Yo.z),vm.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(vm,H.coordinateSystem,H.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,J),i.clear();else{J===0&&(i.setRenderTarget(Y.map),i.clear());let H=Y.getViewport(J);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),F.viewport(o)}n=Y.getFrustum(J),S(x,M,fe,ne,N,this.type)}Y.isPointLightShadow!==!0&&this.type===Nr&&_(Y,M),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(R,w,L)};function _(v,x){let M=e.update(y);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new gn(s.x,s.y,{format:es,type:In}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(x,null,M,d,y,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(x,null,M,f,y,null)}function E(v,x,M,R){let w=null,L=M.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(L!==void 0)w=L;else if(w=M.isPointLight===!0?a:c,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=w.uuid,U=x.uuid,q=l[F];q===void 0&&(q={},l[F]=q);let X=q[U];X===void 0&&(X=w.clone(),q[U]=X,x.addEventListener("dispose",A)),w=X}if(w.visible=x.visible,w.wireframe=x.wireframe,R===Nr?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:h[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let F=i.properties.get(w);F.light=M}return w}function S(v,x,M,R,w,L){if(v.visible===!1)return;if(v.layers.test(w)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&L===Nr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,v.matrixWorld);let q=e.update(v),X=v.material;if(Array.isArray(X)){let ne=q.groups;for(let Y=0,oe=ne.length;Y<oe;Y++){let K=ne[Y],ee=X[K.materialIndex];if(ee&&ee.visible){let N=E(v,ee,R,L);v.onBeforeShadow(i,v,x,M,q,N,K),i.renderBufferDirect(M,null,q,N,v,K),v.onAfterShadow(i,v,x,M,q,N,K)}}}else if(X.visible){let ne=E(v,X,R,L);v.onBeforeShadow(i,v,x,M,q,ne,null),i.renderBufferDirect(M,null,q,ne,v,null),v.onAfterShadow(i,v,x,M,q,ne,null)}}let U=v.children;for(let q=0,X=U.length;q<X;q++)S(U[q],x,M,R,w,L)}function A(v){v.target.removeEventListener("dispose",A);for(let M in l){let R=l[M],w=v.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function A1(i,e){function t(){let D=!1,le=new gt,ve=null,Se=new gt(0,0,0,0);return{setMask:function(Ne){ve!==Ne&&!D&&(i.colorMask(Ne,Ne,Ne,Ne),ve=Ne)},setLocked:function(Ne){D=Ne},setClear:function(Ne,De,tt,be,rt){rt===!0&&(Ne*=be,De*=be,tt*=be),le.set(Ne,De,tt,be),Se.equals(le)===!1&&(i.clearColor(Ne,De,tt,be),Se.copy(le))},reset:function(){D=!1,ve=null,Se.set(-1,0,0,0)}}}function n(){let D=!1,le=!1,ve=null,Se=null,Ne=null;return{setReversed:function(De){if(le!==De){let tt=e.get("EXT_clip_control");De?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),le=De;let be=Ne;Ne=null,this.setClear(be)}},getReversed:function(){return le},setTest:function(De){De?Q(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(De){ve!==De&&!D&&(i.depthMask(De),ve=De)},setFunc:function(De){if(le&&(De=Zp[De]),Se!==De){switch(De){case nl:i.depthFunc(i.NEVER);break;case il:i.depthFunc(i.ALWAYS);break;case sl:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case rl:i.depthFunc(i.EQUAL);break;case ol:i.depthFunc(i.GEQUAL);break;case al:i.depthFunc(i.GREATER);break;case ll:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=De}},setLocked:function(De){D=De},setClear:function(De){Ne!==De&&(Ne=De,le&&(De=1-De),i.clearDepth(De))},reset:function(){D=!1,ve=null,Se=null,Ne=null,le=!1}}}function s(){let D=!1,le=null,ve=null,Se=null,Ne=null,De=null,tt=null,be=null,rt=null;return{setTest:function(qe){D||(qe?Q(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(qe){le!==qe&&!D&&(i.stencilMask(qe),le=qe)},setFunc:function(qe,Ue,at){(ve!==qe||Se!==Ue||Ne!==at)&&(i.stencilFunc(qe,Ue,at),ve=qe,Se=Ue,Ne=at)},setOp:function(qe,Ue,at){(De!==qe||tt!==Ue||be!==at)&&(i.stencilOp(qe,Ue,at),De=qe,tt=Ue,be=at)},setLocked:function(qe){D=qe},setClear:function(qe){rt!==qe&&(i.clearStencil(qe),rt=qe)},reset:function(){D=!1,le=null,ve=null,Se=null,Ne=null,De=null,tt=null,be=null,rt=null}}}let r=new t,o=new n,c=new s,a={},l=new WeakMap,u={},h={},d={},f=new WeakMap,g=[],y=null,m=!1,p=null,_=null,E=null,S=null,A=null,v=null,x=null,M=new Ze(0,0,0),R=0,w=!1,L=null,F=null,U=null,q=null,X=null,ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,oe=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(K)[1]),Y=oe>=1):K.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),Y=oe>=2);let ee=null,N={},J=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),H=new gt().fromArray(J),pe=new gt().fromArray(fe);function I(D,le,ve,Se){let Ne=new Uint8Array(4),De=i.createTexture();i.bindTexture(D,De),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<ve;tt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,Ne):i.texImage2D(le+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ne);return De}let V={};V[i.TEXTURE_2D]=I(i.TEXTURE_2D,i.TEXTURE_2D,1),V[i.TEXTURE_CUBE_MAP]=I(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[i.TEXTURE_2D_ARRAY]=I(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),V[i.TEXTURE_3D]=I(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),Q(i.DEPTH_TEST),o.setFunc(pr),ae(!1),ge(Du),Q(i.CULL_FACE),O(Ls);function Q(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function ye(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function Te(D,le){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===le&&d[i.READ_FRAMEBUFFER]===le?!1:(i.bindFramebuffer(i.FRAMEBUFFER,le),d[i.DRAW_FRAMEBUFFER]=le,d[i.READ_FRAMEBUFFER]=le,!0):d[D]===le?!1:(i.bindFramebuffer(D,le),d[D]=le,!0)}function Me(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function z(D,le){let ve=g,Se=!1;if(D){ve=f.get(le),ve===void 0&&(ve=[],f.set(le,ve));let Ne=D.textures;if(ve.length!==Ne.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let De=0,tt=Ne.length;De<tt;De++)ve[De]=i.COLOR_ATTACHMENT0+De;ve.length=Ne.length,Se=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,Se=!0);Se&&i.drawBuffers(ve)}function te(D){return y!==D?(i.useProgram(D),y=D,!0):!1}let ce={[Ds]:i.FUNC_ADD,[xp]:i.FUNC_SUBTRACT,[_p]:i.FUNC_REVERSE_SUBTRACT};ce[yp]=i.MIN,ce[vp]=i.MAX;let $={[bp]:i.ZERO,[Mp]:i.ONE,[Sp]:i.SRC_COLOR,[Fu]:i.SRC_ALPHA,[Cp]:i.SRC_ALPHA_SATURATE,[Ep]:i.DST_COLOR,[Tp]:i.DST_ALPHA,[wp]:i.ONE_MINUS_SRC_COLOR,[Bu]:i.ONE_MINUS_SRC_ALPHA,[Rp]:i.ONE_MINUS_DST_COLOR,[Ap]:i.ONE_MINUS_DST_ALPHA,[Ip]:i.CONSTANT_COLOR,[Pp]:i.ONE_MINUS_CONSTANT_COLOR,[Lp]:i.CONSTANT_ALPHA,[Np]:i.ONE_MINUS_CONSTANT_ALPHA};function O(D,le,ve,Se,Ne,De,tt,be,rt,qe){if(D===Ls){m===!0&&(ye(i.BLEND),m=!1);return}if(m===!1&&(Q(i.BLEND),m=!0),D!==gp){if(D!==p||qe!==w){if((_!==Ds||A!==Ds)&&(i.blendEquation(i.FUNC_ADD),_=Ds,A=Ds),qe)switch(D){case Dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ns:i.blendFunc(i.ONE,i.ONE);break;case Uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ou:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",D);break}else switch(D){case Dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uu:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ou:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",D);break}E=null,S=null,v=null,x=null,M.set(0,0,0),R=0,p=D,w=qe}return}Ne=Ne||le,De=De||ve,tt=tt||Se,(le!==_||Ne!==A)&&(i.blendEquationSeparate(ce[le],ce[Ne]),_=le,A=Ne),(ve!==E||Se!==S||De!==v||tt!==x)&&(i.blendFuncSeparate($[ve],$[Se],$[De],$[tt]),E=ve,S=Se,v=De,x=tt),(be.equals(M)===!1||rt!==R)&&(i.blendColor(be.r,be.g,be.b,rt),M.copy(be),R=rt),p=D,w=!1}function ie(D,le){D.side===vn?ye(i.CULL_FACE):Q(i.CULL_FACE);let ve=D.side===yn;le&&(ve=!ve),ae(ve),D.blending===Dr&&D.transparent===!1?O(Ls):O(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let Se=D.stencilWrite;c.setTest(Se),Se&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ce(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(D){L!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),L=D)}function ge(D){D!==fp?(Q(i.CULL_FACE),D!==F&&(D===Du?i.cullFace(i.BACK):D===pp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),F=D}function we(D){D!==U&&(Y&&i.lineWidth(D),U=D)}function Ce(D,le,ve){D?(Q(i.POLYGON_OFFSET_FILL),(q!==le||X!==ve)&&(q=le,X=ve,o.getReversed()&&(le=-le,ve=-ve),i.polygonOffset(le,ve))):ye(i.POLYGON_OFFSET_FILL)}function k(D){D?Q(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function _e(D){D===void 0&&(D=i.TEXTURE0+ne-1),ee!==D&&(i.activeTexture(D),ee=D)}function P(D,le,ve){ve===void 0&&(ee===null?ve=i.TEXTURE0+ne-1:ve=ee);let Se=N[ve];Se===void 0&&(Se={type:void 0,texture:void 0},N[ve]=Se),(Se.type!==D||Se.texture!==le)&&(ee!==ve&&(i.activeTexture(ve),ee=ve),i.bindTexture(D,le||V[D]),Se.type=D,Se.texture=le)}function Ke(){let D=N[ee];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ke(){try{i.compressedTexImage2D(...arguments)}catch(D){Qe("WebGLState:",D)}}function Be(){try{i.compressedTexImage3D(...arguments)}catch(D){Qe("WebGLState:",D)}}function me(){try{i.texSubImage2D(...arguments)}catch(D){Qe("WebGLState:",D)}}function xt(){try{i.texSubImage3D(...arguments)}catch(D){Qe("WebGLState:",D)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Qe("WebGLState:",D)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Qe("WebGLState:",D)}}function C(){try{i.texStorage2D(...arguments)}catch(D){Qe("WebGLState:",D)}}function b(){try{i.texStorage3D(...arguments)}catch(D){Qe("WebGLState:",D)}}function W(){try{i.texImage2D(...arguments)}catch(D){Qe("WebGLState:",D)}}function xe(){try{i.texImage3D(...arguments)}catch(D){Qe("WebGLState:",D)}}function de(D){return h[D]!==void 0?h[D]:i.getParameter(D)}function Ee(D,le){h[D]!==le&&(i.pixelStorei(D,le),h[D]=le)}function Ie(D){H.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),H.copy(D))}function ue(D){pe.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),pe.copy(D))}function he(D,le){let ve=l.get(le);ve===void 0&&(ve=new WeakMap,l.set(le,ve));let Se=ve.get(D);Se===void 0&&(Se=i.getUniformBlockIndex(le,D.name),i.uniformBlockBinding(le,Se,Se),ve.set(D,Se))}function Re(D,le,ve){let Ne=l.get(le).get(D);a[Ne]!==ve&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ne,ve),a[Ne]=ve)}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},ee=null,N={},d={},a={},f=new WeakMap,g=[],y=null,m=!1,p=null,_=null,E=null,S=null,A=null,v=null,x=null,M=new Ze(0,0,0),R=0,w=!1,L=null,F=null,U=null,q=null,X=null,H.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:Q,disable:ye,bindFramebuffer:Te,getBoundFramebuffer:Me,drawBuffers:z,useProgram:te,setBlending:O,setMaterial:ie,setFlipSided:ae,setCullFace:ge,setLineWidth:we,setPolygonOffset:Ce,setScissorTest:k,activeTexture:_e,bindTexture:P,unbindTexture:Ke,compressedTexImage2D:ke,compressedTexImage3D:Be,texImage2D:W,texImage3D:xe,pixelStorei:Ee,getParameter:de,updateUBOMapping:he,uniformBlockBinding:Re,texStorage2D:C,texStorage3D:b,texSubImage2D:me,texSubImage3D:xt,compressedTexSubImage2D:He,compressedTexSubImage3D:We,scissor:Ie,viewport:ue,reset:ze}}function E1(i,e,t,n,s,r,o){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new et,u=new WeakMap,h=new Set,d,f=new WeakMap,g=new Set,y=new FinalizationRegistry(C=>g.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,b){return m?new OffscreenCanvas(C,b):xr("canvas")}function _(C,b,W){let xe=1,de=We(C);if((de.width>W||de.height>W)&&(xe=W/Math.max(de.width,de.height)),xe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Ee=Math.floor(xe*de.width),Ie=Math.floor(xe*de.height);d===void 0&&(d=p(Ee,Ie));let ue=b?p(Ee,Ie):d;return ue.width=Ee,ue.height=Ie,ue.getContext("2d").drawImage(C,0,0,Ee,Ie),Ye("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Ee+"x"+Ie+")."),ue}else return"data"in C&&Ye("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),C;return C}function E(C){return C.type===sn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,b,W,xe,de,Ee=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Ie;xe&&(Ie=e.get("EXT_texture_norm16"),Ie||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=b;if(b===i.RED&&(W===i.FLOAT&&(ue=i.R32F),W===i.HALF_FLOAT&&(ue=i.R16F),W===i.UNSIGNED_BYTE&&(ue=i.R8),W===i.UNSIGNED_SHORT&&Ie&&(ue=Ie.R16_EXT),W===i.SHORT&&Ie&&(ue=Ie.R16_SNORM_EXT)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ue=i.R8UI),W===i.UNSIGNED_SHORT&&(ue=i.R16UI),W===i.UNSIGNED_INT&&(ue=i.R32UI),W===i.BYTE&&(ue=i.R8I),W===i.SHORT&&(ue=i.R16I),W===i.INT&&(ue=i.R32I)),b===i.RG&&(W===i.FLOAT&&(ue=i.RG32F),W===i.HALF_FLOAT&&(ue=i.RG16F),W===i.UNSIGNED_BYTE&&(ue=i.RG8),W===i.UNSIGNED_SHORT&&Ie&&(ue=Ie.RG16_EXT),W===i.SHORT&&Ie&&(ue=Ie.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ue=i.RG8UI),W===i.UNSIGNED_SHORT&&(ue=i.RG16UI),W===i.UNSIGNED_INT&&(ue=i.RG32UI),W===i.BYTE&&(ue=i.RG8I),W===i.SHORT&&(ue=i.RG16I),W===i.INT&&(ue=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),W===i.UNSIGNED_INT&&(ue=i.RGB32UI),W===i.BYTE&&(ue=i.RGB8I),W===i.SHORT&&(ue=i.RGB16I),W===i.INT&&(ue=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),W===i.UNSIGNED_INT&&(ue=i.RGBA32UI),W===i.BYTE&&(ue=i.RGBA8I),W===i.SHORT&&(ue=i.RGBA16I),W===i.INT&&(ue=i.RGBA32I)),b===i.RGB&&(W===i.UNSIGNED_SHORT&&Ie&&(ue=Ie.RGB16_EXT),W===i.SHORT&&Ie&&(ue=Ie.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),b===i.RGBA){let he=Ee?xo:ut.getTransfer(de);W===i.FLOAT&&(ue=i.RGBA32F),W===i.HALF_FLOAT&&(ue=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ue=he===St?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&Ie&&(ue=Ie.RGBA16_EXT),W===i.SHORT&&Ie&&(ue=Ie.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function x(C,b){let W;return C?b===null||b===jn||b===Os?W=i.DEPTH24_STENCIL8:b===sn?W=i.DEPTH32F_STENCIL8:b===Or&&(W=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===jn||b===Os?W=i.DEPTH_COMPONENT24:b===sn?W=i.DEPTH_COMPONENT32F:b===Or&&(W=i.DEPTH_COMPONENT16),W}function M(C,b){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==Pt&&C.minFilter!==Zt?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function R(C){let b=new WeakRef(C);n.get(C).__ref=b,g.add(b),y.register(C,b,b)}function w(C){let b=n.get(C).__ref;b!==void 0&&(g.delete(b),y.unregister(b))}function L(C){U(C.target)}function F(C){q(C.target)}function U(C){C.removeEventListener("dispose",L),w(C),ne(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function q(C){C.removeEventListener("dispose",F),w(C),oe(C)}function X(){for(let C of g){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?q(b):U(b))}g.clear(),h.clear()}function ne(C){let b=n.get(C);if(b.__webglInit===void 0)return;let W=C.source,xe=f.get(W);if(xe){let de=xe[b.__cacheKey];de.usedTimes--,de.usedTimes===0&&Y(C),Object.keys(xe).length===0&&f.delete(W)}n.remove(C)}function Y(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let W=C.source,xe=f.get(W);delete xe[b.__cacheKey],o.memory.textures--}function oe(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&U(W),C.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(b.__webglFramebuffer[de]))for(let Ee=0;Ee<b.__webglFramebuffer[de].length;Ee++)i.deleteFramebuffer(b.__webglFramebuffer[de][Ee]);else i.deleteFramebuffer(b.__webglFramebuffer[de]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[de])}else{if(Array.isArray(b.__webglFramebuffer))for(let de=0;de<b.__webglFramebuffer.length;de++)i.deleteFramebuffer(b.__webglFramebuffer[de]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let de=0;de<b.__webglColorRenderbuffer.length;de++)b.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[de]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let xe=C.textures;for(let de=0,Ee=xe.length;de<Ee;de++){let Ie=n.get(xe[de]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),o.memory.textures--),n.remove(xe[de])}n.remove(C)}let K=0;function ee(){K=0}function N(){return K}function J(C){K=C}function fe(){let C=K;return C>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,C}function H(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function pe(C,b){let W=n.get(C);if(C.isVideoTexture&&xt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let xe=C.image;if(xe===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{O(W,C,b);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function I(C,b){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){O(W,C,b);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function V(C,b){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){O(W,C,b);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function Q(C,b){let W=n.get(C);if(C.version>0&&W.__version!==C.version){ie(W,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}let ye={[qi]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[mr]:i.MIRRORED_REPEAT},Te={[Pt]:i.NEAREST,[Ur]:i.NEAREST_MIPMAP_NEAREST,[ko]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[El]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},Me={[Gp]:i.NEVER,[ih]:i.ALWAYS,[Vp]:i.LESS,[th]:i.LEQUAL,[Hp]:i.EQUAL,[nh]:i.GEQUAL,[Wp]:i.GREATER,[Xp]:i.NOTEQUAL};function z(C,b){let W=b.magFilter,xe=b.minFilter;if(b.type===sn&&b.format!==ii&&b.format!==ui&&e.has("OES_texture_float_linear")===!1&&((W!==Pt||xe!==Pt&&xe!==Ur)&&Bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Pt,xe=xe!==Pt&&xe!==Zt&&b.mipmaps.length>0?Ur:Pt),i.texParameteri(C,i.TEXTURE_WRAP_S,ye[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ye[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ye[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Te[W]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Te[xe]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Me[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Pt||b.minFilter!==ko&&b.minFilter!==ci||b.type===sn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let de=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function te(C,b){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",L),R(b));let xe=b.source,de=f.get(xe);de===void 0&&(de={},f.set(xe,de));let Ee=H(b);if(Ee!==C.__cacheKey){de[Ee]===void 0&&(de[Ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),de[Ee].usedTimes++;let Ie=de[C.__cacheKey];Ie!==void 0&&(de[C.__cacheKey].usedTimes--,Ie.usedTimes===0&&Y(b)),C.__cacheKey=Ee,C.__webglTexture=de[Ee].texture}return W}function ce(C,b,W){return Math.floor(Math.floor(C/W)/b)}function $(C,b,W,xe){let Ee=C.updateRanges;if(Ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,W,xe,b.data);else{Ee.sort((ze,D)=>ze.start-D.start);let Ie=0;for(let ze=1;ze<Ee.length;ze++){let D=Ee[Ie],le=Ee[ze],ve=D.start+D.count,Se=ce(le.start,b.width,4),Ne=ce(D.start,b.width,4);le.start<=ve+1&&Se===Ne&&ce(le.start+le.count-1,b.width,4)===Se?D.count=Math.max(D.count,le.start+le.count-D.start):(++Ie,Ee[Ie]=le)}Ee.length=Ie+1;let ue=t.getParameter(i.UNPACK_ROW_LENGTH),he=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ze=0,D=Ee.length;ze<D;ze++){let le=Ee[ze],ve=Math.floor(le.start/4),Se=Math.ceil(le.count/4),Ne=ve%b.width,De=Math.floor(ve/b.width),tt=Se,be=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,De),t.texSubImage2D(i.TEXTURE_2D,0,Ne,De,tt,be,W,xe,b.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ue),t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function O(C,b,W){let xe=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(xe=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(xe=i.TEXTURE_3D);let de=te(C,b),Ee=b.source;t.bindTexture(xe,C.__webglTexture,i.TEXTURE0+W);let Ie=n.get(Ee);if(Ee.version!==Ie.__version||de===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let be=ut.getPrimaries(ut.workingColorSpace),rt=b.colorSpace===Oi?null:ut.getPrimaries(b.colorSpace),qe=b.colorSpace===Oi||be===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let he=_(b.image,!1,s.maxTextureSize);he=He(b,he);let Re=r.convert(b.format,b.colorSpace),ze=r.convert(b.type),D=v(b.internalFormat,Re,ze,b.normalized,b.colorSpace,b.isVideoTexture);z(xe,b);let le,ve=b.mipmaps,Se=b.isVideoTexture!==!0,Ne=Ie.__version===void 0||de===!0,De=Ee.dataReady,tt=M(b,he);if(b.isDepthTexture)D=x(b.format===ui,b.type),Ne&&(Se?t.texStorage2D(i.TEXTURE_2D,1,D,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,D,he.width,he.height,0,Re,ze,null));else if(b.isDataTexture)if(ve.length>0){Se&&Ne&&t.texStorage2D(i.TEXTURE_2D,tt,D,ve[0].width,ve[0].height);for(let be=0,rt=ve.length;be<rt;be++)le=ve[be],Se?De&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,le.width,le.height,Re,ze,le.data):t.texImage2D(i.TEXTURE_2D,be,D,le.width,le.height,0,Re,ze,le.data);b.generateMipmaps=!1}else Se?(Ne&&t.texStorage2D(i.TEXTURE_2D,tt,D,he.width,he.height),De&&$(b,he,Re,ze)):t.texImage2D(i.TEXTURE_2D,0,D,he.width,he.height,0,Re,ze,he.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Se&&Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,D,ve[0].width,ve[0].height,he.depth);for(let be=0,rt=ve.length;be<rt;be++)if(le=ve[be],b.format!==Tn)if(Re!==null)if(Se){if(De)if(b.layerUpdates.size>0){let qe=dh(le.width,le.height,b.format,b.type);for(let Ue of b.layerUpdates){let at=le.data.subarray(Ue*qe/le.data.BYTES_PER_ELEMENT,(Ue+1)*qe/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,Ue,le.width,le.height,1,Re,at)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,le.width,le.height,he.depth,Re,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,D,le.width,le.height,he.depth,0,le.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?De&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,le.width,le.height,he.depth,Re,ze,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,D,le.width,le.height,he.depth,0,Re,ze,le.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Se&&Ne&&t.texStorage2D(i.TEXTURE_2D,tt,D,ve[0].width,ve[0].height);for(let be=0,rt=ve.length;be<rt;be++)le=ve[be],b.format!==Tn?Re!==null?Se?De&&t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,le.width,le.height,Re,le.data):t.compressedTexImage2D(i.TEXTURE_2D,be,D,le.width,le.height,0,le.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?De&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,le.width,le.height,Re,ze,le.data):t.texImage2D(i.TEXTURE_2D,be,D,le.width,le.height,0,Re,ze,le.data)}else if(b.isDataArrayTexture)if(Se){if(Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,D,he.width,he.height,he.depth),De)if(b.layerUpdates.size>0){let be=dh(he.width,he.height,b.format,b.type);for(let rt of b.layerUpdates){let qe=he.data.subarray(rt*be/he.data.BYTES_PER_ELEMENT,(rt+1)*be/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,he.width,he.height,1,Re,ze,qe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Re,ze,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,he.width,he.height,he.depth,0,Re,ze,he.data);else if(b.isData3DTexture)Se?(Ne&&t.texStorage3D(i.TEXTURE_3D,tt,D,he.width,he.height,he.depth),De&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Re,ze,he.data)):t.texImage3D(i.TEXTURE_3D,0,D,he.width,he.height,he.depth,0,Re,ze,he.data);else if(b.isFramebufferTexture){if(Ne)if(Se)t.texStorage2D(i.TEXTURE_2D,tt,D,he.width,he.height);else{let be=he.width,rt=he.height;for(let qe=0;qe<tt;qe++)t.texImage2D(i.TEXTURE_2D,qe,D,be,rt,0,Re,ze,null),be>>=1,rt>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let be=i.canvas;if(be.getAttribute("content")!=="drawable"&&be.setAttribute("content","drawable"),he.hasAttribute("drawable")||he.setAttribute("drawable",""),he.parentNode!==be){be.appendChild(he),h.add(b),be.onpaint=at=>{let Gt=at.changedElements;for(let Vn of h)Gt.includes(Vn.image)&&(Vn.needsUpdate=!0)},be.requestPaint();return}let rt;try{rt=be.getElementImageDefaultSize(he)}catch(at){if(at.name!=="InvalidStateError")throw at;be.requestPaint();return}let qe=Math.ceil(rt.width),Ue=Math.ceil(rt.height);if(qe===0||Ue===0)return;(Ne||C.__width!==qe||C.__height!==Ue)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,qe,Ue,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=qe,C.__height=Ue),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,he,{width:qe,height:Ue}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ve.length>0){if(Se&&Ne){let be=We(ve[0]);t.texStorage2D(i.TEXTURE_2D,tt,D,be.width,be.height)}for(let be=0,rt=ve.length;be<rt;be++)le=ve[be],Se?De&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,Re,ze,le):t.texImage2D(i.TEXTURE_2D,be,D,Re,ze,le);b.generateMipmaps=!1}else if(Se){if(Ne){let be=We(he);t.texStorage2D(i.TEXTURE_2D,tt,D,be.width,be.height)}De&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,ze,he)}else t.texImage2D(i.TEXTURE_2D,0,D,Re,ze,he);E(b)&&b.mipmapsAutoUpdate===!0&&S(xe),Ie.__version=Ee.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ie(C,b,W){if(b.image.length!==6)return;let xe=te(C,b),de=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let Ee=n.get(de);if(de.version!==Ee.__version||xe===!0){t.activeTexture(i.TEXTURE0+W);let Ie=ut.getPrimaries(ut.workingColorSpace),ue=b.colorSpace===Oi?null:ut.getPrimaries(b.colorSpace),he=b.colorSpace===Oi||Ie===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Re=b.isCompressedTexture||b.image[0].isCompressedTexture,ze=b.image[0]&&b.image[0].isDataTexture,D=[];for(let Ue=0;Ue<6;Ue++)!Re&&!ze?D[Ue]=_(b.image[Ue],!0,s.maxCubemapSize):D[Ue]=ze?b.image[Ue].image:b.image[Ue],D[Ue]=He(b,D[Ue]);let le=D[0],ve=r.convert(b.format,b.colorSpace),Se=r.convert(b.type),Ne=v(b.internalFormat,ve,Se,b.normalized,b.colorSpace),De=b.isVideoTexture!==!0,tt=Ee.__version===void 0||xe===!0,be=de.dataReady,rt=M(b,le);z(i.TEXTURE_CUBE_MAP,b);let qe;if(b.isDepthTexture){if(Ne=x(b.format===ui,b.type),tt)if(De)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ne,le.width,le.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Ne,le.width,le.height,0,ve,Se,null)}else if(Re){De&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Ne,le.width,le.height);for(let Ue=0;Ue<6;Ue++){qe=D[Ue].mipmaps;for(let at=0;at<qe.length;at++){let Gt=qe[at];b.format!==Tn?ve!==null?De?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,at,0,0,Gt.width,Gt.height,ve,Gt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,at,Ne,Gt.width,Gt.height,0,Gt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,at,0,0,Gt.width,Gt.height,ve,Se,Gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,at,Ne,Gt.width,Gt.height,0,ve,Se,Gt.data)}}}else{if(qe=b.mipmaps,De&&tt){qe.length>0&&rt++;let Ue=We(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Ne,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(ze){De?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,D[Ue].width,D[Ue].height,ve,Se,D[Ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Ne,D[Ue].width,D[Ue].height,0,ve,Se,D[Ue].data);for(let at=0;at<qe.length;at++){let Vn=qe[at].image[Ue].image;De?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,at+1,0,0,Vn.width,Vn.height,ve,Se,Vn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,at+1,Ne,Vn.width,Vn.height,0,ve,Se,Vn.data)}}else{De?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,ve,Se,D[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Ne,ve,Se,D[Ue]);for(let at=0;at<qe.length;at++){let Gt=qe[at];De?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,at+1,0,0,ve,Se,Gt.image[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,at+1,Ne,ve,Se,Gt.image[Ue])}}}E(b)&&b.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Ee.__version=de.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ae(C,b,W,xe,de,Ee){let Ie=r.convert(W.format,W.colorSpace),ue=r.convert(W.type),he=v(W.internalFormat,Ie,ue,W.normalized,W.colorSpace),Re=n.get(b),ze=n.get(W);if(ze.__renderTarget=b,!Re.__hasExternalTextures){let D=Math.max(1,b.width>>Ee),le=Math.max(1,b.height>>Ee);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,Ee,he,D,le,b.depth,0,Ie,ue,null):t.texImage2D(de,Ee,he,D,le,0,Ie,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),me(b)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,de,ze.__webglTexture,0,Be(b)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xe,de,ze.__webglTexture,Ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(C,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let xe=b.depthTexture,de=xe&&xe.isDepthTexture?xe.type:null,Ee=x(b.stencilBuffer,de),Ie=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(b)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(b),Ee,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(b),Ee,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,C)}else{let xe=b.textures;for(let de=0;de<xe.length;de++){let Ee=xe[de],Ie=r.convert(Ee.format,Ee.colorSpace),ue=r.convert(Ee.type),he=v(Ee.internalFormat,Ie,ue,Ee.normalized,Ee.colorSpace);me(b)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(b),he,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(b),he,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,he,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(C,b,W){let xe=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(b.depthTexture);de.__renderTarget=b;let Ee=xe?b.depthTexture.image[0]:b.depthTexture.image;(!de.__webglTexture||Ee.width!==b.width||Ee.height!==b.height)&&(Ee.width=b.width,Ee.height=b.height,b.depthTexture.needsUpdate=!0),xe?Q(b.depthTexture,0):pe(b.depthTexture,0);let Ie=de.__webglTexture,ue=Be(b),he=xe?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,Re=b.depthTexture.format===ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===ii)me(b)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,he,Ie,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Re,he,Ie,0);else if(b.depthTexture.format===ui)me(b)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,he,Ie,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Re,he,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ce(C){let b=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let xe=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),xe){let de=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,xe.removeEventListener("dispose",de)};xe.addEventListener("dispose",de),b.__depthDisposeCallback=de}b.__boundDepthTexture=xe}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(W)for(let xe=0;xe<6;xe++)we(b.__webglFramebuffer[xe],C,xe);else C.texture.mipmaps.length>0?we(b.__webglFramebuffer[0],C,0):we(b.__webglFramebuffer,C,0);else if(W){b.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[xe]),b.__webglDepthbuffer[xe]===void 0)b.__webglDepthbuffer[xe]=i.createRenderbuffer(),ge(b.__webglDepthbuffer[xe],C,!1);else{let de=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=b.__webglDepthbuffer[xe];i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Ee)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ge(b.__webglDepthbuffer,C,!1);else{let de=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function k(C,b,W){let xe=n.get(C);b!==void 0&&ae(xe.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Ce(C)}function _e(C){let b=C.texture,W=n.get(C),xe=n.get(b);C.addEventListener("dispose",F),R(C);let de=C.textures,Ee=C.isWebGLCubeRenderTarget===!0,Ie=de.length>1;if(Ie||(xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture()),xe.__version=b.version,o.memory.textures++),Ee){W.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(b.mipmaps.length>0){W.__webglFramebuffer[ue]=[];for(let he=0;he<b.mipmaps.length;he++)W.__webglFramebuffer[ue][he]=i.createFramebuffer()}else W.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(b.mipmaps.length>0){W.__webglFramebuffer=[];for(let ue=0;ue<b.mipmaps.length;ue++)W.__webglFramebuffer[ue]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let ue=0,he=de.length;ue<he;ue++){let Re=n.get(de[ue]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&me(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ue=0;ue<de.length;ue++){let he=de[ue];W.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ue]);let Re=r.convert(he.format,he.colorSpace),ze=r.convert(he.type),D=v(he.internalFormat,Re,ze,he.normalized,he.colorSpace,C.isXRRenderTarget===!0),le=Be(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,D,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,W.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(i.TEXTURE_CUBE_MAP,xe.__webglTexture),z(i.TEXTURE_CUBE_MAP,b);for(let ue=0;ue<6;ue++)if(b.mipmaps.length>0)for(let he=0;he<b.mipmaps.length;he++)ae(W.__webglFramebuffer[ue][he],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,he);else ae(W.__webglFramebuffer[ue],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);E(b)?S(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let ue=0,he=de.length;ue<he;ue++){let Re=de[ue],ze=n.get(Re),D=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,ze.__webglTexture),z(D,Re),ae(W.__webglFramebuffer,C,Re,i.COLOR_ATTACHMENT0+ue,D,0),E(Re)&&S(D)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ue=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,xe.__webglTexture),z(ue,b),b.mipmaps.length>0)for(let he=0;he<b.mipmaps.length;he++)ae(W.__webglFramebuffer[he],C,b,i.COLOR_ATTACHMENT0,ue,he);else ae(W.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,ue,0);E(b)?S(ue):b.mipmaps.length>0&&i.texParameteri(ue,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Ce(C)}function P(C){let b=C.textures;for(let W=0,xe=b.length;W<xe;W++){let de=b[W];if(E(de)&&de.mipmapsAutoUpdate===!0){let Ee=A(C),Ie=n.get(de).__webglTexture;t.bindTexture(Ee,Ie),S(Ee),t.unbindTexture()}}}let Ke=[];function ke(C){if(C.samples>0){if(me(C)===!1){let b=C.textures,W=C.width,xe=C.height,de=i.COLOR_BUFFER_BIT,Ee=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(C),ue=b.length>1;if(ue)for(let Re=0;Re<b.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Re=0;Re<b.length;Re++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Re]);let ze=n.get(b[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ze,0)}i.blitFramebuffer(0,0,W,xe,0,0,W,xe,de,i.NEAREST),a===!0&&(Ke.length=0,Ke.push(i.COLOR_ATTACHMENT0+Re),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ke.push(Ee),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ke))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Re=0;Re<b.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Re]);let ze=n.get(b[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&a){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Be(C){return Math.min(s.maxSamples,C.samples)}function me(C){let b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function xt(C){let b=o.render.frame;u.get(C)!==b&&(u.set(C,b),C.update())}function He(C,b){let W=C.colorSpace,xe=C.format,de=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==mn&&W!==Oi&&(ut.getTransfer(W)===St?(xe!==Tn||de!==wn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",W)),b}function We(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=fe,this.resetTextureUnits=ee,this.getTextureUnits=N,this.setTextureUnits=J,this.setTexture2D=pe,this.setTexture2DArray=I,this.setTexture3D=V,this.setTextureCube=Q,this.rebindTextures=k,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=me,this.dispose=X}function R1(i,e){function t(n,s=Oi){let r,o=ut.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===Cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ku)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ju)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yu)return i.BYTE;if(n===Zu)return i.SHORT;if(n===Or)return i.UNSIGNED_SHORT;if(n===Rl)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===Ju)return i.ALPHA;if(n===Qu)return i.RGB;if(n===Tn)return i.RGBA;if(n===ii)return i.DEPTH_COMPONENT;if(n===ui)return i.DEPTH_STENCIL;if(n===Pl)return i.RED;if(n===Ll)return i.RED_INTEGER;if(n===es)return i.RG;if(n===Nl)return i.RG_INTEGER;if(n===Dl)return i.RGBA_INTEGER;if(n===zo||n===Go||n===Vo||n===Ho)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ul||n===Ol||n===Fl||n===Bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===zl||n===Gl||n===Vl||n===Hl||n===Wo||n===Wl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kl||n===zl)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vl)return r.COMPRESSED_R11_EAC;if(n===Hl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Wo)return r.COMPRESSED_RG11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xl||n===$l||n===ql||n===Yl||n===Zl||n===Kl||n===jl||n===Jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$l)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ql)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ql)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ic)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rc||n===oc||n===ac)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===rc)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lc||n===cc||n===Xo||n===uc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var C1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I1=`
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

}`,Eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Co(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kn({vertexShader:C1,fragmentShader:I1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new Ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rh=class extends si{constructor(e,t){super();let n=this,s=null,r=1,o=null,c="local-floor",a=1,l=null,u=null,h=null,d=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new Eh,p={},_=t.getContextAttributes(),E=null,S=null,A=[],v=[],x=new et,M=null,R=null,w=new Yt;w.viewport=new gt;let L=new Yt;L.viewport=new gt;let F=[w,L],U=new Tl,q=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let pe=A[H];return pe===void 0&&(pe=new br,A[H]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(H){let pe=A[H];return pe===void 0&&(pe=new br,A[H]=pe),pe.getGripSpace()},this.getHand=function(H){let pe=A[H];return pe===void 0&&(pe=new br,A[H]=pe),pe.getHandSpace()};function ne(H){let pe=v.indexOf(H.inputSource);if(pe===-1)return;let I=A[pe];I!==void 0&&(I.update(H.inputSource,H.frame,l||o),I.dispatchEvent({type:H.type,data:H.inputSource}))}function Y(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",oe);for(let H=0;H<A.length;H++){let pe=v[H];pe!==null&&(v[H]=null,A[H].disconnect(pe))}q=null,X=null,m.reset();for(let H in p)delete p[H];if(e.setRenderTarget(E),f=null,d=null,h=null,s=null,S=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),R!==null){let H=R.camera;H.fov=R.fov,H.zoom=R.zoom,H.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){c=H,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",oe),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let I=null,V=null,Q=null;_.depth&&(Q=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,I=_.stencil?ui:ii,V=_.stencil?Os:jn);let ye={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ye),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new gn(d.textureWidth,d.textureHeight,{format:Tn,type:wn,depthTexture:new Ri(d.textureWidth,d.textureHeight,V,void 0,void 0,void 0,void 0,void 0,void 0,I),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let I={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,I),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new gn(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(a),l=null,o=await s.requestReferenceSpace(c),fe.setContext(s),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function oe(H){for(let pe=0;pe<H.removed.length;pe++){let I=H.removed[pe],V=v.indexOf(I);V>=0&&(v[V]=null,A[V].disconnect(I))}for(let pe=0;pe<H.added.length;pe++){let I=H.added[pe],V=v.indexOf(I);if(V===-1){for(let ye=0;ye<A.length;ye++)if(ye>=v.length){v.push(I),V=ye;break}else if(v[ye]===null){v[ye]=I,V=ye;break}if(V===-1)break}let Q=A[V];Q&&Q.connect(I)}}function K(H,pe){pe===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(pe.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let pe=H.near,I=H.far;m.texture!==null&&(m.depthNear>0&&(pe=m.depthNear),m.depthFar>0&&(I=m.depthFar)),U.near=L.near=w.near=pe,U.far=L.far=w.far=I,(q!==U.near||X!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),q=U.near,X=U.far),U.layers.mask=H.layers.mask|6,w.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let V=H.parent,Q=U.cameras;K(U,V);for(let ye=0;ye<Q.length;ye++)K(Q[ye],V);U.projectionMatrix.copy(w.projectionMatrix),U.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&H.isPerspectiveCamera&&(R={camera:H,fov:H.fov,zoom:H.zoom}),ee(H,U,V)};function ee(H,pe,I){I===null?H.matrix.copy(pe.matrixWorld):(H.matrix.copy(I.matrixWorld),H.matrix.invert(),H.matrix.multiply(pe.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(pe.projectionMatrix),H.projectionMatrixInverse.copy(pe.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=bs*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return a},this.setFoveation=function(H){a=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(H){return p[H]};let N=null;function J(H,pe){if(u=pe.getViewerPose(l||o),g=pe,u!==null){let I=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let V=!1;I.length!==U.cameras.length&&(U.cameras.length=0,V=!0);for(let Me=0;Me<I.length;Me++){let z=I[Me],te=null;if(f!==null)te=f.getViewport(z);else{let $=h.getViewSubImage(d,z);te=$.viewport,Me===0&&(e.setRenderTargetTextures(S,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(S))}let ce=F[Me];ce===void 0&&(ce=new Yt,ce.layers.enable(Me),ce.viewport=new gt,F[Me]=ce),ce.matrix.fromArray(z.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(z.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(te.x,te.y,te.width,te.height),Me===0&&(U.matrix.copy(ce.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),V===!0&&U.cameras.push(ce)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let Me=h.getDepthInformation(I[0]);Me&&Me.isValid&&Me.texture&&m.init(Me,s.renderState)}if(Q&&Q.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let Me=0;Me<I.length;Me++){let z=I[Me].camera;if(z){let te=p[z];te||(te=new Co,p[z]=te);let ce=h.getCameraImage(z);te.sourceTexture=ce}}}}for(let I=0;I<A.length;I++){let V=v[I],Q=A[I];V!==null&&Q!==void 0&&Q.update(V,pe,l||o)}N&&N(H,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),g=null}let fe=new bm;fe.setAnimationLoop(J),this.setAnimationLoop=function(H){N=H},this.dispose=function(){}}},P1=new Je,Pm=new it;Pm.set(-1,0,0,0,1,0,0,0,1);function L1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ch(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,E,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&c(m,p)):p.isPointsMaterial?a(m,p,_,E):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===yn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===yn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),E=_.envMap,S=_.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(P1.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Pm),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function c(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function a(m,p,_,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function N1(i,e,t,n){let s={},r={};function o(_,E){let S=E.program;n.uniformBlockBinding(_,S,s[_.id])}function c(_,E){let S=s[_.id];S===void 0&&(g(_),S=a(_),s[_.id]=S,_.addEventListener("dispose",m));let A=E.program;n.updateUBOMapping(_,A);let v=e.render.frame;r[_.id]!==v&&(l(_),r[_.id]=v)}function a(_){let E=i.createBuffer(),S=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(_){let E=s[_.id],S=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let v=0,x=S.length;v<x;v++){let M=S[v];if(Array.isArray(M))for(let R=0,w=M.length;R<w;R++)u(M[R],v,R,A);else u(M,v,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,E,S,A){if(d(_,E,S,A)===!0){let v=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let R=0;R<x.length;R++){let w=x[R],L=y(w,!0);h(w,_.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,_.__data)}}function h(_,E,S){typeof _=="number"||typeof _=="boolean"?E[S]=_:_.isMatrix3?(E[S]=_.elements[0],E[S+1]=_.elements[1],E[S+2]=_.elements[2],E[S+3]=0,E[S+4]=_.elements[3],E[S+5]=_.elements[4],E[S+6]=_.elements[5],E[S+7]=0,E[S+8]=_.elements[6],E[S+9]=_.elements[7],E[S+10]=_.elements[8],E[S+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-S),S):_.toArray(E,S)}function d(_,E,S,A){let v=_.value,x=E+"_"+S;if(Array.isArray(v)){A[x]===void 0&&(A[x]=[]);let M=A[x],R=!1;for(let w=0;w<v.length;w++)f(v[w],M,w)===!0&&(R=!0);return R}return f(v,A,x)}function f(_,E,S){if(E[S]===void 0)return typeof _=="number"||typeof _=="boolean"?E[S]=_:ArrayBuffer.isView(_)?E[S]=_.slice():E[S]=_.clone(),!0;{let A=E[S];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return E[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function g(_){let E=_.uniforms,S=0,A=16;for(let x=0,M=E.length;x<M;x++){let R=Array.isArray(E[x])?E[x]:[E[x]];for(let w=0,L=R.length;w<L;w++){let F=R[w],U=Array.isArray(F.value)?F.value:[F.value],q=Array.isArray(E[x])||Array.isArray(F.value),X=S;for(let Y=0,oe=U.length;Y<oe;Y++){let K=U[Y],ee=y(K,q),N=S%A,J=N%ee.boundary,fe=N+J;S+=J,fe!==0&&A-fe<ee.storage&&(S+=A-fe),Y===0&&(X=S),S+=ee.storage}let ne=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new ne((S-X)/Float32Array.BYTES_PER_ELEMENT),F.__offset=X}}let v=S%A;return v>0&&(S+=A-v),_.__size=S,_.__cache={},this}function y(_,E){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(_){let E=_.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:c,dispose:p}}var D1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function U1(){return fi===null&&(fi=new Ki(D1,16,16,es,In),fi.name="DFG_LUT",fi.minFilter=Zt,fi.magFilter=Zt,fi.wrapS=On,fi.wrapT=On,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var _c=class{constructor(e={}){let{canvas:t=$p(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=wn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let y=f,m=new Set([Dl,Nl,Ll]),p=new Set([wn,jn,Or,Os,Cl,Il]),_=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,v=null,x=[],M=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,L=!1,F=null,U=null,q=null,X=null;this._outputColorSpace=kt;let ne=0,Y=0,oe=null,K=-1,ee=null,N=new gt,J=new gt,fe=null,H=new Ze(0),pe=0,I=t.width,V=t.height,Q=1,ye=null,Te=null,Me=new gt(0,0,I,V),z=new gt(0,0,I,V),te=!1,ce=new ji,$=new dl,O=!1,ie=!1,ae=new Je,ge=new G,we=new gt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},k=!1;function _e(){return oe===null?Q:1}let P=n;function Ke(T,B){return t.getContext(T,B)}let ke,Be,me,xt,He,We,C,b,W,xe,de,Ee,Ie,ue,he,Re,ze,D,le,ve,Se,Ne,De;try{let T={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),P===null){let B="webgl2";if(P=Ke(B,T),P===null)throw Ke(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(T){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Qe("WebGLRenderer: "+T.message),T}function tt(){ke=new $y(P),ke.init(),Se=new R1(P,ke),Be=new Uy(P,ke,e,Se),me=new A1(P,ke),Be.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),U=P.createFramebuffer(),q=P.createFramebuffer(),X=P.createFramebuffer(),xt=new Zy(P),He=new d1,We=new E1(P,ke,me,He,Be,Se,xt),C=new Xy(w),b=new Yg(P),Ne=new Ny(P,b),W=new qy(P,b,xt,Ne),xe=new jy(P,W,b,Ne,xt),D=new Ky(P,Be,We),he=new Oy(He),de=new h1(w,C,ke,Be,Ne,he),Ee=new L1(w,He),Ie=new p1,ue=new v1(ke),ze=new Ly(w,C,me,xe,g,a),Re=new T1(w,xe,Be),De=new N1(P,xt,Be,me),le=new Dy(P,ke,xt),ve=new Yy(P,ke,xt),xt.programs=de.programs,w.capabilities=Be,w.extensions=ke,w.properties=He,w.renderLists=Ie,w.shadowMap=Re,w.state=me,w.info=xt}y!==wn&&(R=new Qy(y,t.width,t.height,c,s,r));let be=new Rh(w,P);this.xr=be,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=ke.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ke.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(T){T===void 0||T===Q||(Q=T,this.setSize(I,V,!1))},this.getSize=function(T){return T.set(I,V)},this.setSize=function(T,B,se=!0){if(be.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}I=T,V=B,t.width=Math.floor(T*Q),t.height=Math.floor(B*Q),se===!0&&(t.style.width=T+"px",t.style.height=B+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(I*Q,V*Q).floor()},this.setDrawingBufferSize=function(T,B,se){I=T,V=B,Q=se,t.width=Math.floor(T*se),t.height=Math.floor(B*se),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(y===wn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(N)},this.getViewport=function(T){return T.copy(Me)},this.setViewport=function(T,B,se,Z){T.isVector4?Me.set(T.x,T.y,T.z,T.w):Me.set(T,B,se,Z),me.viewport(N.copy(Me).multiplyScalar(_e()).round())},this.getScissor=function(T){return T.copy(z)},this.setScissor=function(T,B,se,Z){T.isVector4?z.set(T.x,T.y,T.z,T.w):z.set(T,B,se,Z),me.scissor(J.copy(z).multiplyScalar(_e()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(T){me.setScissorTest(te=T)},this.setOpaqueSort=function(T){ye=T},this.setTransparentSort=function(T){Te=T},this.getClearColor=function(T){return T.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,se=!0){let Z=0;if(T){let j=!1;if(oe!==null){let Pe=oe.texture.format;j=m.has(Pe)}if(j){let Pe=oe.texture.type,Ge=p.has(Pe),Le=ze.getClearColor(),Fe=ze.getClearAlpha(),je=Le.r,nt=Le.g,mt=Le.b;Ge?(_[0]=je,_[1]=nt,_[2]=mt,_[3]=Fe,P.clearBufferuiv(P.COLOR,0,_)):(E[0]=je,E[1]=nt,E[2]=mt,E[3]=Fe,P.clearBufferiv(P.COLOR,0,E))}else Z|=P.COLOR_BUFFER_BIT}B&&(Z|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(Z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&P.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),R!==null&&R.dispose(),ze.dispose(),Ie.dispose(),ue.dispose(),We.dispose(),He.dispose(),C.dispose(),xe.dispose(),W.dispose(),Ne.dispose(),De.dispose(),de.dispose(),be.dispose(),be.removeEventListener("sessionstart",gd),be.removeEventListener("sessionend",xd),is.stop()};function rt(T){T.preventDefault(),_o("WebGLRenderer: Context Lost."),L=!0}function qe(){_o("WebGLRenderer: Context Restored."),L=!1;let T=xt.autoReset,B=Re.enabled,se=Re.autoUpdate,Z=Re.needsUpdate,j=Re.type;tt(),xt.autoReset=T,Re.enabled=B,Re.autoUpdate=se,Re.needsUpdate=Z,Re.type=j}function Ue(T){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function at(T){let B=T.target;B.removeEventListener("dispose",at),Gt(B)}function Gt(T){Vn(T),He.remove(T)}function Vn(T){let B=He.get(T).programs;B!==void 0&&(B.forEach(function(se){de.releaseProgram(se)}),(T.isShaderMaterial||T.isNodeMaterial)&&de.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,se,Z,j,Pe){B===null&&(B=Ce);let Ge=j.isMesh&&j.matrixWorld.determinantAffine()<0,Le=jm(T,B,se,Z,j);me.setMaterial(Z,Ge);let Fe=se.index,je=1;if(Z.wireframe===!0){if(Fe=W.getWireframeAttribute(se),Fe===void 0)return;je=2}let nt=se.drawRange,mt=se.attributes.position,Xe=nt.start*je,dt=(nt.start+nt.count)*je;Pe!==null&&(Xe=Math.max(Xe,Pe.start*je),dt=Math.min(dt,(Pe.start+Pe.count)*je)),Fe!==null?(Xe=Math.max(Xe,0),dt=Math.min(dt,Fe.count)):mt!=null&&(Xe=Math.max(Xe,0),dt=Math.min(dt,mt.count));let Ft=dt-Xe;if(Ft<0||Ft===1/0)return;Ne.setup(j,Z,Le,se,Fe);let Ct,At=le;if(Fe!==null&&(Ct=b.get(Fe),At=ve,At.setIndex(Ct)),j.isMesh)Z.wireframe===!0?(me.setLineWidth(Z.wireframeLinewidth*_e()),At.setMode(P.LINES)):At.setMode(P.TRIANGLES);else if(j.isLine){let on=Z.linewidth;on===void 0&&(on=1),me.setLineWidth(on*_e()),j.isLineSegments?At.setMode(P.LINES):j.isLineLoop?At.setMode(P.LINE_LOOP):At.setMode(P.LINE_STRIP)}else j.isPoints?At.setMode(P.POINTS):j.isSprite&&At.setMode(P.TRIANGLES);if(j.isBatchedMesh)if(ke.get("WEBGL_multi_draw"))At.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let on=j._multiDrawStarts,Ve=j._multiDrawCounts,fn=j._multiDrawCount,vt=Fe?b.get(Fe).bytesPerElement:1,ss=He.get(Z).currentProgram.getUniforms();for(let an=0;an<fn;an++)ss.setValue(P,"_gl_DrawID",an),At.render(on[an]/vt,Ve[an])}else if(j.isInstancedMesh)At.renderInstances(Xe,Ft,j.count);else if(se.isInstancedBufferGeometry){let on=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ve=Math.min(se.instanceCount,on);At.renderInstances(Xe,Ft,Ve)}else At.render(Xe,Ft)};function md(T,B,se,Z){F!==null&&T.isNodeMaterial&&F.setObject(Z,T),O===!0&&he.setState(T,se,!1),T.transparent===!0&&T.side===vn&&T.forceSinglePass===!1?(T.side=yn,T.needsUpdate=!0,Yr(T,B,Z),T.side=zn,T.needsUpdate=!0,Yr(T,B,Z),T.side=vn):Yr(T,B,Z)}this.compile=function(T,B,se=null){se===null&&(se=T),F!==null&&F.renderStart(T,B,se),v=ue.get(se),v.init(B),M.push(v),se.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(v.pushLight(j),j.castShadow&&v.pushShadow(j))}),T!==se&&T.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(v.pushLight(j),j.castShadow&&v.pushShadow(j))}),v.setupLights(),F!==null&&F.updateLights(v.state.lightsArray),ie=this.localClippingEnabled,O=he.init(this.clippingPlanes,ie),O===!0&&he.setGlobalState(this.clippingPlanes,B),F!==null&&Re.render(v.state.shadowsArray,se,B);let Z=new Set;return T.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Pe=j.material;if(Pe)if(Array.isArray(Pe))for(let Ge=0;Ge<Pe.length;Ge++){let Le=Pe[Ge];md(Le,se,B,j),Z.add(Le)}else md(Pe,se,B,j),Z.add(Pe)}),v=M.pop(),F!==null&&F.renderEnd(),Z},this.compileAsync=function(T,B,se=null){let Z=this.compile(T,B,se);return new Promise(j=>{function Pe(){if(Z.forEach(function(Ge){let Fe=He.get(Ge).currentProgram;(Fe===void 0||Fe.isReady())&&Z.delete(Ge)}),Z.size===0){j(T);return}setTimeout(Pe,10)}ke.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Cc=null;function Zm(T){Cc&&Cc(T)}function gd(){is.stop()}function xd(){is.start()}let is=new bm;is.setAnimationLoop(Zm),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(T){Cc=T,be.setAnimationLoop(T),T===null?is.stop():is.start()},be.addEventListener("sessionstart",gd),be.addEventListener("sessionend",xd),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(T,B);let se=be.enabled===!0&&be.isPresenting===!0,Z=R!==null&&(oe===null||se)&&R.begin(w,oe);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(B),B=be.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,B,oe),v=ue.get(T,M.length),v.init(B),v.state.textureUnits=We.getTextureUnits(),M.push(v),ae.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?$.setFromArrayCamera(B):ce.setFromProjectionMatrix(ae,Fn,B.reversedDepth),ie=this.localClippingEnabled,O=he.init(this.clippingPlanes,ie),A=Ie.get(T,x.length),A.init(),x.push(A),this.info.render.frame++,be.enabled===!0&&be.isPresenting===!0){let Ge=w.xr.getDepthSensingMesh();Ge!==null&&Ic(Ge,B,-1/0,w.sortObjects)}Ic(T,B,0,w.sortObjects),A.finish(),F!==null&&F.updateLights(v.state.lightsArray),w.sortObjects===!0&&A.sort(ye,Te),k=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,k&&ze.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),O===!0&&he.beginShadows();let j=v.state.shadowsArray;if(Re.render(j,T,B),O===!0&&he.endShadows(),(Z&&R.hasRenderPass())===!1){let Ge=A.opaque,Le=A.transmissive;if(v.setupLights(),B.isArrayCamera){let Fe=B.cameras;if(Le.length>0)for(let je=0,nt=Fe.length;je<nt;je++){let mt=Fe[je];yd(Ge,Le,T,mt)}k&&ze.render(T);for(let je=0,nt=Fe.length;je<nt;je++){let mt=Fe[je];_d(A,T,mt,mt.viewport)}}else Le.length>0&&yd(Ge,Le,T,B),k&&ze.render(T),_d(A,T,B)}oe!==null&&Y===0&&(We.updateMultisampleRenderTarget(oe),We.updateRenderTargetMipmap(oe)),Z&&R.end(w),T.isScene===!0&&T.onAfterRender(w,T,B),Ne.resetDefaultState(),K=-1,ee=null,M.pop(),M.length>0?(v=M[M.length-1],We.setTextureUnits(v.state.textureUnits),O===!0&&he.setGlobalState(w.clippingPlanes,v.state.camera)):v=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,F!==null&&F.renderEnd()};function Ic(T,B,se,Z){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)se=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)v.pushLight(T),T.castShadow&&v.pushShadow(T);else if(T.isSprite){let Ge=B.isArrayCamera?$:ce;if(!T.frustumCulled||T.intersectsFrustum(Ge)){Z&&we.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ae);let Le=xe.update(T),Fe=T.material;Fe.visible&&A.push(T,Le,Fe,se,we.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){let Ge=B.isArrayCamera?$:ce;if(!T.frustumCulled||T.intersectsFrustum(Ge)){let Le=xe.update(T),Fe=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),we.copy(T.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),we.copy(Le.boundingSphere.center)),we.applyMatrix4(T.matrixWorld).applyMatrix4(ae)),Array.isArray(Fe)){let je=Le.groups;for(let nt=0,mt=je.length;nt<mt;nt++){let Xe=je[nt],dt=Fe[Xe.materialIndex];dt&&dt.visible&&A.push(T,Le,dt,se,we.z,Xe,B)}}else Fe.visible&&A.push(T,Le,Fe,se,we.z,null,B)}}}let Pe=T.children;for(let Ge=0,Le=Pe.length;Ge<Le;Ge++)Ic(Pe[Ge],B,se,Z)}function _d(T,B,se,Z){let{opaque:j,transmissive:Pe,transparent:Ge}=T;v.setupLightsView(se),O===!0&&he.setGlobalState(w.clippingPlanes,se),Z&&me.viewport(N.copy(Z)),j.length>0&&sa(j,B,se),Pe.length>0&&sa(Pe,B,se),Ge.length>0&&sa(Ge,B,se),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function yd(T,B,se,Z){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[Z.id]===void 0){let Xe=ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[Z.id]=new gn(1,1,{generateMipmaps:!0,type:Xe?In:wn,minFilter:ci,samples:Math.max(4,Be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Pe=v.state.transmissionRenderTarget[Z.id],Ge=Z.viewport||N;Pe.setSize(Ge.z*w.transmissionResolutionScale,Ge.w*w.transmissionResolutionScale);let Le=w.getRenderTarget(),Fe=w.getActiveCubeFace(),je=w.getActiveMipmapLevel();w.setRenderTarget(Pe),w.getClearColor(H),pe=w.getClearAlpha(),pe<1&&w.setClearColor(16777215,.5),w.clear(),k&&ze.render(se);let nt=w.toneMapping;w.toneMapping=li;let mt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),v.setupLightsView(Z),O===!0&&he.setGlobalState(w.clippingPlanes,Z),sa(T,se,Z),We.updateMultisampleRenderTarget(Pe),We.updateRenderTargetMipmap(Pe),ke.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let dt=0,Ft=B.length;dt<Ft;dt++){let Ct=B[dt],{object:At,geometry:on,material:Ve,group:fn}=Ct;if(Ve.side===vn&&At.layers.test(Z.layers)){let vt=Ve.side;Ve.side=yn,Ve.needsUpdate=!0,vd(At,se,Z,on,Ve,fn),Ve.side=vt,Ve.needsUpdate=!0,Xe=!0}}Xe===!0&&(We.updateMultisampleRenderTarget(Pe),We.updateRenderTargetMipmap(Pe))}w.setRenderTarget(Le,Fe,je),w.setClearColor(H,pe),mt!==void 0&&(Z.viewport=mt),w.toneMapping=nt}function sa(T,B,se){let Z=B.isScene===!0?B.overrideMaterial:null;for(let j=0,Pe=T.length;j<Pe;j++){let Ge=T[j],{object:Le,geometry:Fe,group:je}=Ge,nt=Ge.material;nt.allowOverride===!0&&Z!==null&&(nt=Z),Le.layers.test(se.layers)&&vd(Le,B,se,Fe,nt,je)}}function vd(T,B,se,Z,j,Pe){F!==null&&j.isNodeMaterial&&F.setObject(T,j),T.onBeforeRender(w,B,se,Z,j,Pe),T.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(w,B,se,Z,T,Pe),j.transparent===!0&&j.side===vn&&j.forceSinglePass===!1?(j.side=yn,j.needsUpdate=!0,w.renderBufferDirect(se,B,Z,j,T,Pe),j.side=zn,j.needsUpdate=!0,w.renderBufferDirect(se,B,Z,j,T,Pe),j.side=vn):w.renderBufferDirect(se,B,Z,j,T,Pe),T.onAfterRender(w,B,se,Z,j,Pe)}function bd(T){let B=0;for(let se of T)se.texture!==null&&B++;return B}function Yr(T,B,se){B.isScene!==!0&&(B=Ce);let Z=He.get(T),j=v.state.lights,Pe=v.state.shadowsArray,Ge=j.state.version,Le=de.getParameters(T,j.state,Pe,B,se,v.state.lightProbeGridArray),Fe=de.getProgramCacheKey(Le),je=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,Z.fog=B.fog;let nt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Z.envMap=C.get(T.envMap||Z.environment,nt),Z.envMapRotation=Z.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,je===void 0&&(T.addEventListener("dispose",at),je=new Map,Z.programs=je,Z.programVariants=new Map);let mt=je.get(Fe);if(mt!==void 0){if(Z.currentProgram===mt&&Z.lightsStateVersion===Ge)return Sd(T,Le),mt}else Le.uniforms=de.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,se,Le),T.onBeforeCompile(Le,w),mt=de.acquireProgram(Le,Fe),je.set(Fe,mt),Z.uniforms=Le.uniforms;let Xe=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Xe.clippingPlanes=he.uniform),Sd(T,Le),Z.needsLights=Qm(T),Z.lightsStateVersion=Ge,Z.needsLights&&(Xe.ambientLightColor.value=j.state.ambient,Xe.sunLights.value=j.state.sun,Xe.sunLightShadows.value=j.state.sunShadow,Xe.directionalLights.value=j.state.directional,Xe.directionalLightShadows.value=j.state.directionalShadow,Xe.spotLights.value=j.state.spot,Xe.spotLightShadows.value=j.state.spotShadow,Xe.rectAreaLights.value=j.state.rectArea,Xe.ltc_1.value=j.state.rectAreaLTC1,Xe.ltc_2.value=j.state.rectAreaLTC2,Xe.pointLights.value=j.state.point,Xe.pointLightShadows.value=j.state.pointShadow,Xe.hemisphereLights.value=j.state.hemi,Xe.sunShadowMatrix.value=j.state.sunShadowMatrix,Xe.sunShadowCascade.value=j.state.sunShadowCascade,Xe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Xe.spotLightMatrix.value=j.state.spotLightMatrix,Xe.spotLightMap.value=j.state.spotLightMap,Xe.pointShadowMatrix.value=j.state.pointShadowMatrix),Z.numLightProbeGrids=bd(v.state.lightProbeGridArray),Z.currentProgram=mt,Z.uniformsList=null,mt}function Km(T,B,se,Z,j){let Pe=He.get(T),Ge=Pe.currentProgram.id+","+Z+","+j,Le=Pe.programVariants.get(Ge);return Le===void 0?(Le=Yr(T,B,se),Pe.programVariants.set(Ge,Le)):(Pe.currentProgram=Le,Pe.uniformsList=null,Pe.outputColorSpace=Z,Pe.toneMapping=j),Le}function Md(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Br.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Sd(T,B){let se=He.get(T);se.outputColorSpace=B.outputColorSpace,se.batching=B.batching,se.batchingColor=B.batchingColor,se.instancing=B.instancing,se.instancingColor=B.instancingColor,se.instancingMorph=B.instancingMorph,se.skinning=B.skinning,se.morphTargets=B.morphTargets,se.morphNormals=B.morphNormals,se.morphColors=B.morphColors,se.morphTargetsCount=B.morphTargetsCount,se.numClippingPlanes=B.numClippingPlanes,se.numIntersection=B.numClipIntersection,se.vertexAlphas=B.vertexAlphas,se.vertexTangents=B.vertexTangents,se.toneMapping=B.toneMapping}function jm(T,B,se,Z,j){B.isScene!==!0&&(B=Ce),We.resetTextureUnits();let Pe=B.fog,Ge=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?B.environment:null,Le=oe===null?w.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:ut.workingColorSpace,Fe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,je=C.get(Z.envMap||Ge,Fe),nt=Z.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,mt=!!se.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Xe=!!se.morphAttributes.position,dt=!!se.morphAttributes.normal,Ft=!!se.morphAttributes.color,Ct=li;Z.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Ct=w.toneMapping);let At=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,on=At!==void 0?At.length:0,Ve=He.get(Z),fn=v.state.lights;if(O===!0&&(ie===!0||T!==ee)){let Lt=T===ee&&Z.id===K;he.setState(Z,T,Lt)}let vt=!1,ss=!1;Z.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==fn.state.version||j.isBatchedMesh&&Ve.batching===!1||!j.isBatchedMesh&&Ve.batching===!0||j.isBatchedMesh&&Ve.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ve.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ve.instancing===!1||!j.isInstancedMesh&&Ve.instancing===!0||j.isSkinnedMesh&&Ve.skinning===!1||!j.isSkinnedMesh&&Ve.skinning===!0||j.isInstancedMesh&&Ve.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ve.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ve.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ve.instancingMorph===!1&&j.morphTexture!==null||Ve.envMap!==je||Z.fog===!0&&Ve.fog!==Pe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==he.numPlanes||Ve.numIntersection!==he.numIntersection)||Ve.vertexAlphas!==nt||Ve.vertexTangents!==mt||Ve.morphTargets!==Xe||Ve.morphNormals!==dt||Ve.morphColors!==Ft||Ve.morphTargetsCount!==on||Ve.numLightProbeGrids!==bd(v.state.lightProbeGridArray)?vt=!0:(Ve.outputColorSpace!==Le||Ve.toneMapping!==Ct)&&(ss=!0):(vt=!0,Ve.__version=Z.version);let an=Ve.currentProgram;(vt===!0||ss===!0)&&(an=ss===!0?Km(Z,B,j,Le,Ct):Yr(Z,B,j),F&&Z.isNodeMaterial&&F.onUpdateProgram(Z,an,Ve));let ra=!1,Bi=!1,rs=!1,_t=an.getUniforms(),Jt=Ve.uniforms;if(me.useProgram(an.program)&&(ra=!0,Bi=!0,rs=!0),Z.id!==K&&(K=Z.id,Bi=!0),ra||ee!==T){me.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),_t.setValue(P,"projectionMatrix",T.projectionMatrix),_t.setValue(P,"viewMatrix",T.matrixWorldInverse);let Xt=_t.map.cameraPosition;Xt!==void 0&&Xt.setValue(P,ge.setFromMatrixPosition(T.matrixWorld)),Be.logarithmicDepthBuffer&&_t.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&_t.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),ee!==T&&(ee=T,Bi=!0,rs=!0)}if(Ve.needsLights&&(fn.state.sunShadowMap.length>0&&_t.setValue(P,"sunShadowMap",fn.state.sunShadowMap,We),fn.state.directionalShadowMap.length>0&&_t.setValue(P,"directionalShadowMap",fn.state.directionalShadowMap,We),fn.state.spotShadowMap.length>0&&_t.setValue(P,"spotShadowMap",fn.state.spotShadowMap,We),fn.state.pointShadowMap.length>0&&_t.setValue(P,"pointShadowMap",fn.state.pointShadowMap,We)),j.isSkinnedMesh){_t.setOptional(P,j,"bindMatrix"),_t.setOptional(P,j,"bindMatrixInverse");let Lt=j.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),_t.setValue(P,"boneTexture",Lt.boneTexture,We))}j.isBatchedMesh&&(_t.setOptional(P,j,"batchingTexture"),_t.setValue(P,"batchingTexture",j._matricesTexture,We),_t.setOptional(P,j,"batchingIdTexture"),_t.setValue(P,"batchingIdTexture",j._indirectTexture,We),_t.setOptional(P,j,"batchingColorTexture"),j._colorsTexture!==null&&_t.setValue(P,"batchingColorTexture",j._colorsTexture,We));let Hn=se.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&D.update(j,se,an),(Bi||Ve.receiveShadow!==j.receiveShadow)&&(Ve.receiveShadow=j.receiveShadow,_t.setValue(P,"receiveShadow",j.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&B.environment!==null&&(Jt.envMapIntensity.value=B.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=U1()),Bi){if(_t.setValue(P,"toneMappingExposure",w.toneMappingExposure),Ve.needsLights&&Jm(Jt,rs),Pe&&Z.fog===!0&&Ee.refreshFogUniforms(Jt,Pe),Ee.refreshMaterialUniforms(Jt,Z,Q,V,v.state.transmissionRenderTarget[T.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let Lt=S,Xt=0;for(let Jn of v.state.lightProbeGridArray)Jn.texture!==null&&(Lt.textures[Xt]=Jn.texture,Lt.min[Xt]=Jn.boundingBox.min,Lt.max[Xt]=Jn.boundingBox.max,Lt.resolution[Xt]=Jn.resolution,Lt.intensity[Xt]=Jn.intensity,Xt++);for(let Jn in Lt)Lt[Jn].length=Xt;Jt.probesSH.value=Lt.textures,Jt.probesMin.value=Lt.min,Jt.probesMax.value=Lt.max,Jt.probesResolution.value=Lt.resolution,Jt.probesIntensity.value=Lt.intensity}Br.upload(P,Md(Ve),Jt,We)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Br.upload(P,Md(Ve),Jt,We),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&_t.setValue(P,"center",j.center),_t.setValue(P,"modelViewMatrix",j.modelViewMatrix),_t.setValue(P,"normalMatrix",j.normalMatrix),_t.setValue(P,"modelMatrix",j.matrixWorld),Z.uniformsGroups!==void 0){let Lt=Z.uniformsGroups;for(let Xt=0,Jn=Lt.length;Xt<Jn;Xt++){let Td=Lt[Xt];De.update(Td,an),De.bind(Td,an)}}return an}function Jm(T,B){T.ambientLightColor.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Qm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(T,B,se){let Z=He.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),He.get(T.texture).__webglTexture=B,He.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:se,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let se=He.get(T);se.__webglFramebuffer=B,se.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,se=0){oe=T,ne=B,Y=se;let Z=null,j=!1,Pe=!1;if(T){let Le=He.get(T);if(Le.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(P.FRAMEBUFFER,Le.__webglFramebuffer),N.copy(T.viewport),J.copy(T.scissor),fe=T.scissorTest,me.viewport(N),me.scissor(J),me.setScissorTest(fe),K=-1;return}else if(Le.__webglFramebuffer===void 0)We.setupRenderTarget(T);else if(Le.__hasExternalTextures)We.rebindTextures(T,He.get(T.texture).__webglTexture,He.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let nt=T.depthTexture;if(Le.__boundDepthTexture!==nt){if(nt!==null&&He.has(nt)&&(T.width!==nt.image.width||T.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(T)}}let Fe=T.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Pe=!0);let je=He.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(je[B])?Z=je[B][se]:Z=je[B],j=!0):T.samples>0&&We.useMultisampledRTT(T)===!1?Z=He.get(T).__webglMultisampledFramebuffer:Array.isArray(je)?Z=je[se]:Z=je,N.copy(T.viewport),J.copy(T.scissor),fe=T.scissorTest}else N.copy(Me).multiplyScalar(Q).round(),J.copy(z).multiplyScalar(Q).round(),fe=te;if(se!==0&&(Z=U),me.bindFramebuffer(P.FRAMEBUFFER,Z)&&me.drawBuffers(T,Z),me.viewport(N),me.scissor(J),me.setScissorTest(fe),j){let Le=He.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,Le.__webglTexture,se)}else if(Pe){let Le=B;for(let Fe=0;Fe<T.textures.length;Fe++){let je=He.get(T.textures[Fe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Fe,je.__webglTexture,se,Le)}}else if(T!==null&&se!==0){let Le=He.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Le.__webglTexture,se)}K=-1};function wd(T){let B=He.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=Be.textureFormatReadable(T.format),B.__typeReadable=Be.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,se,Z,j,Pe,Ge,Le=0){if(!(T&&T.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=He.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ge!==void 0&&(Fe=Fe[Ge]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe){let je=me.getBoundFramebuffer(P.READ_FRAMEBUFFER);me.bindFramebuffer(P.READ_FRAMEBUFFER,Fe);try{let nt=T.textures[Le],mt=nt.format,Xe=nt.type;T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Le);let dt=wd(nt);if(dt.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-Z&&se>=0&&se<=T.height-j&&P.readPixels(B,se,Z,j,Se.convert(mt),Se.convert(Xe),Pe)}finally{me.bindFramebuffer(P.READ_FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(T,B,se,Z,j,Pe,Ge,Le=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=He.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ge!==void 0&&(Fe=Fe[Ge]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe)if(B>=0&&B<=T.width-Z&&se>=0&&se<=T.height-j){let je=me.getBoundFramebuffer(P.READ_FRAMEBUFFER);me.bindFramebuffer(P.READ_FRAMEBUFFER,Fe);let nt=T.textures[Le],mt=nt.format,Xe=nt.type;T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Le);let dt=wd(nt);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ft),P.bufferData(P.PIXEL_PACK_BUFFER,Pe.byteLength,P.STREAM_READ),P.readPixels(B,se,Z,j,Se.convert(mt),Se.convert(Xe),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(P.READ_FRAMEBUFFER,je);let Ct=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Yp(P,Ct,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ft),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Pe),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Ft),P.deleteSync(Ct),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,se=0){let Z=Math.pow(2,-se),j=Math.floor(T.image.width*Z),Pe=Math.floor(T.image.height*Z),Ge=B!==null?B.x:0,Le=B!==null?B.y:0;We.setTexture2D(T,0),me.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,se,0,0,Ge,Le,j,Pe),me.unbindTexture()},this.copyTextureToTexture=function(T,B,se=null,Z=null,j=0,Pe=0){let Ge,Le,Fe,je,nt,mt,Xe,dt,Ft,Ct=T.isCompressedTexture?T.mipmaps[Pe]:T.image;if(se!==null)Ge=se.max.x-se.min.x,Le=se.max.y-se.min.y,Fe=se.isBox3?se.max.z-se.min.z:1,je=se.min.x,nt=se.min.y,mt=se.isBox3?se.min.z:0;else{let _t=Math.pow(2,-j);Ge=Math.floor(T.width*_t),Le=Math.floor(T.height*_t),T.isDataArrayTexture?Fe=Ct.depth:T.isData3DTexture?Fe=Math.floor(Ct.depth*_t):Fe=1,je=0,nt=0,mt=0}Z!==null?(Xe=Z.x,dt=Z.y,Ft=Z.z):(Xe=0,dt=0,Ft=0);let At=Se.convert(B.format),on=Se.convert(B.type),Ve;B.isData3DTexture?(We.setTexture3D(B,0),Ve=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(We.setTexture2DArray(B,0),Ve=P.TEXTURE_2D_ARRAY):(We.setTexture2D(B,0),Ve=P.TEXTURE_2D),me.activeTexture(P.TEXTURE0),me.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),me.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),me.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);let fn=me.getParameter(P.UNPACK_ROW_LENGTH),vt=me.getParameter(P.UNPACK_IMAGE_HEIGHT),ss=me.getParameter(P.UNPACK_SKIP_PIXELS),an=me.getParameter(P.UNPACK_SKIP_ROWS),ra=me.getParameter(P.UNPACK_SKIP_IMAGES);me.pixelStorei(P.UNPACK_ROW_LENGTH,Ct.width),me.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ct.height),me.pixelStorei(P.UNPACK_SKIP_PIXELS,je),me.pixelStorei(P.UNPACK_SKIP_ROWS,nt),me.pixelStorei(P.UNPACK_SKIP_IMAGES,mt);let Bi=T.isDataArrayTexture||T.isData3DTexture,rs=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let _t=He.get(T),Jt=He.get(B),Hn=He.get(_t.__renderTarget),Lt=He.get(Jt.__renderTarget);me.bindFramebuffer(P.READ_FRAMEBUFFER,Hn.__webglFramebuffer),me.bindFramebuffer(P.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Xt=0;Xt<Fe;Xt++)Bi&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,He.get(T).__webglTexture,j,mt+Xt),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,He.get(B).__webglTexture,Pe,Ft+Xt)),P.blitFramebuffer(je,nt,je+Ge,nt+Le,Xe,dt,Xe+Ge,dt+Le,P.DEPTH_BUFFER_BIT,P.NEAREST);me.bindFramebuffer(P.READ_FRAMEBUFFER,null),me.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(j!==0||T.isRenderTargetTexture||He.has(T)){let _t=He.get(T),Jt=He.get(B);me.bindFramebuffer(P.READ_FRAMEBUFFER,q),me.bindFramebuffer(P.DRAW_FRAMEBUFFER,X);for(let Hn=0;Hn<Fe;Hn++)Bi?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_t.__webglTexture,j,mt+Hn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,_t.__webglTexture,j),rs?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Jt.__webglTexture,Pe,Ft+Hn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Jt.__webglTexture,Pe),j!==0?P.blitFramebuffer(je,nt,je+Ge,nt+Le,Xe,dt,Xe+Ge,dt+Le,P.COLOR_BUFFER_BIT,P.NEAREST):rs?P.copyTexSubImage3D(Ve,Pe,Xe,dt,Ft+Hn,je,nt,Ge,Le):P.copyTexSubImage2D(Ve,Pe,Xe,dt,je,nt,Ge,Le);me.bindFramebuffer(P.READ_FRAMEBUFFER,null),me.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else rs?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Ve,Pe,Xe,dt,Ft,Ge,Le,Fe,At,on,Ct.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(Ve,Pe,Xe,dt,Ft,Ct.width,Ct.height,Fe,At,Ct.data):P.texSubImage3D(Ve,Pe,Xe,dt,Ft,Ge,Le,Fe,At,on,Ct):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Pe,Xe,dt,Ge,Le,At,on,Ct.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Pe,Xe,dt,Ct.width,Ct.height,At,Ct.data):P.texSubImage2D(P.TEXTURE_2D,Pe,Xe,dt,Ge,Le,At,on,Ct);me.pixelStorei(P.UNPACK_ROW_LENGTH,fn),me.pixelStorei(P.UNPACK_IMAGE_HEIGHT,vt),me.pixelStorei(P.UNPACK_SKIP_PIXELS,ss),me.pixelStorei(P.UNPACK_SKIP_ROWS,an),me.pixelStorei(P.UNPACK_SKIP_IMAGES,ra),Pe===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&P.generateMipmap(Ve),me.unbindTexture()},this.initRenderTarget=function(T){He.get(T).__webglFramebuffer===void 0&&We.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?We.setTextureCube(T,0):T.isData3DTexture?We.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?We.setTexture2DArray(T,0):We.setTexture2D(T,0),me.unbindTexture()},this.resetState=function(){ne=0,Y=0,oe=null,me.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};function Lm(){let i=document.querySelector("#nearby"),e=-1;return t=>{e!==t&&(e=t,i.innerHTML=t<0?"":re("open:"+Bt[t],Ae(ua[t],40)+"\u901B\u901B \xB7 "+Qn[t],"nearAction"))}}var Vr={gate:[{model:"lintel",x:0,y:0,z:0,scale:1,yaw:0},{model:"portal",x:0,y:0,z:0,scale:1,yaw:0},{model:"pearls",x:0,y:0,z:0,scale:1,yaw:0},{model:"marquee",x:0,y:4.96,z:.46,scale:[1.39,1.26,1],yaw:0},{model:"@text",x:0,y:5.53,z:.516,scale:1,yaw:0,text:"VIP LOUNGE  \xB7  VIP \u5C0A\u4EAB\u533A",w:6.53,h:.72,style:"title"},{model:"jewel",x:-3.68,y:5.54,z:.56,scale:.63,yaw:0},{model:"@spark",x:-3.68,y:5.55,z:.68,scale:.58,yaw:0},{model:"jewel",x:-4.75,y:4.81,z:.51,scale:.33,yaw:0},{model:"@spark",x:-4.75,y:4.81,z:.61,scale:.41,yaw:0},{model:"jewel",x:3.68,y:5.54,z:.56,scale:.63,yaw:0},{model:"@spark",x:3.68,y:5.55,z:.68,scale:.58,yaw:0},{model:"jewel",x:4.75,y:4.81,z:.51,scale:.33,yaw:0},{model:"@spark",x:4.75,y:4.81,z:.61,scale:.41,yaw:0},{model:"jewel",x:0,y:6.2,z:.5,scale:.54,yaw:0},{model:"@spark",x:0,y:6.24,z:.68,scale:.43,yaw:0}],access:[{model:"rope",x:0,y:0,z:0,scale:1,yaw:0},{model:"pass",x:2.95,y:0,z:.56,scale:1,yaw:-13},{model:"@text",x:2.931,y:1.55,z:.638,scale:1,yaw:-13,text:"VIP \u4E13\u5C5E",w:1.04,h:.234,style:"white"},{model:"@text",x:2.931,y:1.27,z:.638,scale:1,yaw:-13,text:"\u72EC\u5BB6\u661F\u66DC\u8D27\u67B6 + \u9884\u7559\u9501\u5355\u7279\u6743",w:1.58,h:.135,style:"white"},{model:"@ao",x:-3.18,y:0,z:0,scale:[.68,.61],yaw:0},{model:"@ao",x:-1.59,y:0,z:0,scale:[.68,.61],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[.68,.61],yaw:0},{model:"@ao",x:1.59,y:0,z:0,scale:[.68,.61],yaw:0},{model:"@ao",x:3.18,y:0,z:0,scale:[.68,.61],yaw:0}],brand:[{model:"@text",x:0,y:4.29,z:0,scale:1,yaw:0,text:"\u2726   S E O U L    /    0 3   \u2726",w:2.2,h:.25,style:"text"},{model:"@text",x:0,y:3.52,z:0,scale:1,yaw:0,text:"SUGAR RACK",w:5.09,h:.99,style:"brand"},{model:"@text",x:0,y:2.77,z:0,scale:1,yaw:0,text:"\u751C \u9177 \u65F6 \u5C1A \u65D7 \u8230 \u9986",w:2.42,h:.38,style:"text"},{model:"marquee",x:0,y:1.35,z:0,scale:[.73,1.24,1],yaw:0},{model:"@text",x:0,y:2.07,z:.04,scale:1,yaw:0,text:"FLASH DROP  \xB7  \u95EA\u8D2D\u4E0A\u65B0",w:3.2,h:.31,style:"text"},{model:"@text",x:0,y:1.68,z:.04,scale:1,yaw:0,text:"08 : 12",w:1.49,h:.36,style:"brand"}],cashier:[{model:"@text",x:-1.52,y:3.45,z:0,scale:1,yaw:0,text:"\u2726",w:.71,h:.81,style:"brand"},{model:"@text",x:-1.6,y:2.77,z:0,scale:1,yaw:0,text:"C A S H I E R",w:1.66,h:.29,style:"text"},{model:"cash",x:-.52,y:0,z:.98,scale:1,yaw:0},{model:"@text",x:-.52,y:.628,z:1.57,scale:1,yaw:0,text:"SUGAR RACK",w:2.34,h:.42,style:"brand"},{model:"@ao",x:-.52,y:0,z:.98,scale:[6,2.45],yaw:0}],exclusive:[{model:"runway",x:0,y:0,z:0,scale:1,yaw:0},{model:"showcase",x:0,y:0,z:0,scale:1,yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[9.8,4.9],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[8.4,3.78],yaw:0},{model:"marquee",x:0,y:3.39,z:.286,scale:1,yaw:0},{model:"@text",x:0,y:3.846,z:.326,scale:1,yaw:0,text:"EXCLUSIVE  \xB7  \u9AD8\u5B9A\u9650\u5B9A\u6A71\u7A97",w:4.73,h:.526,style:"title"},{model:"price",x:-2.1,y:.543,z:.626,scale:1,yaw:0},{model:"@text",x:-2.1,y:.779,z:.666,scale:1,yaw:0,text:"\u2014",w:.77,h:.37,style:"price"},{model:"@art",x:-2.1,y:.946,z:.148,scale:1.39,yaw:0,align:"bottom"},{model:"@text",x:-2.1,y:2.527,z:-.289,scale:1,yaw:0,text:"\u2014",w:.759,h:.177,style:"white"},{model:"@text",x:-2.1,y:2.765,z:-.292,scale:1,yaw:0,text:"N \xB0   0 1",w:.444,h:.127,style:"white"},{model:"@spark",x:-1.835,y:1.76,z:.224,scale:.203,yaw:0},{model:"price",x:-1.05,y:.543,z:.626,scale:1,yaw:0},{model:"@text",x:-1.05,y:.779,z:.666,scale:1,yaw:0,text:"\u2014",w:.77,h:.37,style:"price"},{model:"@art",x:-1.05,y:.946,z:.148,scale:1.026,yaw:0,align:"bottom"},{model:"@text",x:-1.05,y:2.527,z:-.289,scale:1,yaw:0,text:"\u2014",w:.759,h:.177,style:"white"},{model:"@text",x:-1.05,y:2.765,z:-.292,scale:1,yaw:0,text:"N \xB0   0 2",w:.444,h:.127,style:"white"},{model:"@spark",x:-.785,y:1.9327665110968795,z:.224,scale:.203,yaw:0},{model:"price",x:0,y:.543,z:.626,scale:1,yaw:0},{model:"@text",x:0,y:.779,z:.666,scale:1,yaw:0,text:"\u2014",w:.77,h:.37,style:"price"},{model:"@art",x:0,y:.946,z:.148,scale:1.026,yaw:0,align:"bottom"},{model:"@text",x:0,y:2.527,z:-.289,scale:1,yaw:0,text:"\u2014",w:.759,h:.177,style:"white"},{model:"@text",x:0,y:2.765,z:-.292,scale:1,yaw:0,text:"N \xB0   0 3",w:.444,h:.127,style:"white"},{model:"@spark",x:.265,y:1.6162075258914936,z:.224,scale:.203,yaw:0},{model:"price",x:1.05,y:.543,z:.626,scale:1,yaw:0},{model:"@text",x:1.05,y:.779,z:.666,scale:1,yaw:0,text:"\u2014",w:.77,h:.37,style:"price"},{model:"@art",x:1.05,y:.946,z:.148,scale:1.026,yaw:0,align:"bottom"},{model:"@text",x:1.05,y:2.527,z:-.289,scale:1,yaw:0,text:"\u2014",w:.759,h:.177,style:"white"},{model:"@text",x:1.05,y:2.765,z:-.292,scale:1,yaw:0,text:"N \xB0   0 4",w:.444,h:.127,style:"white"},{model:"@spark",x:1.315,y:1.706911055342204,z:.224,scale:.203,yaw:0},{model:"price",x:2.1,y:.543,z:.626,scale:1,yaw:0},{model:"@text",x:2.1,y:.779,z:.666,scale:1,yaw:0,text:"\u2014",w:.77,h:.37,style:"price"},{model:"@art",x:2.1,y:.946,z:.148,scale:1.026,yaw:0,align:"bottom"},{model:"@text",x:2.1,y:2.527,z:-.289,scale:1,yaw:0,text:"\u2014",w:.759,h:.177,style:"white"},{model:"@text",x:2.1,y:2.765,z:-.292,scale:1,yaw:0,text:"N \xB0   0 5",w:.444,h:.127,style:"white"},{model:"@spark",x:2.365,y:1.9479780668584425,z:.224,scale:.203,yaw:0},{model:"gift",x:-2.64,y:.482,z:.52,scale:.736,yaw:-17},{model:"jewel",x:-2.65,y:3.92,z:.4,scale:.348,yaw:0},{model:"@spark",x:-2.65,y:3.9,z:.54,scale:.47,yaw:0},{model:"jewel",x:-2.8,y:1.56,z:-.053,scale:.18,yaw:0},{model:"jewel",x:-2.6599999999999997,y:2,z:-.053,scale:.09,yaw:0},{model:"jewel",x:-2.8,y:2.44,z:-.053,scale:.24,yaw:0},{model:"gift",x:2.64,y:.482,z:.52,scale:.736,yaw:17},{model:"jewel",x:2.65,y:3.92,z:.4,scale:.348,yaw:0},{model:"@spark",x:2.65,y:3.9,z:.54,scale:.47,yaw:0},{model:"jewel",x:2.8,y:1.56,z:-.053,scale:.18,yaw:0},{model:"jewel",x:2.6599999999999997,y:2,z:-.053,scale:.09,yaw:0},{model:"jewel",x:2.8,y:2.44,z:-.053,scale:.24,yaw:0}]};var Hr={hanger:{size:[.53368,.246,.13],materials:["silver","rose"],pivot:[-.006157,-.014,0]},ripple:{size:[1.83636,3.11825,.184],materials:["mirror","silver","lit"],pivot:[1e-6,.098746,0]},pouf:{size:[1.26,.669,1.22273],materials:["rose","velvet","pearl"],pivot:[0,0,-94e-6]},shelves:{size:[2.882,2.5,.584],materials:["ice","lit","rose"],pivot:[0,0,.007]},podium:{size:[2.22,.59,2.22],materials:["rose","milk","lit","pink"],pivot:[0,0,0]},halo:{size:[3.088,3.897,3.088],materials:["lit","rose","silver"],pivot:[0,.003,0]},balloon:{size:[1.50992,1.44597,.6976],materials:["silver"],pivot:[0,-.655969,0]},spark:{size:[2.104,2.104,.104],materials:["lit"],pivot:[0,-1.052,0]},label:{size:[3.48,.56,.107],materials:["rose","lit","panel"],pivot:[0,0,-.0245]},marquee:{size:[5.45,.91,.107],materials:["rose","lit","panel"],pivot:[0,0,-.0245]},price:{size:[.9,.47,.107],materials:["rose","lit","panel"],pivot:[0,0,-.0245]},hallFloor:{size:[28,.21,18],materials:["floor"],pivot:[0,-.21,0]},hallCeiling:{size:[28,.2,18],materials:["ceiling"],pivot:[0,0,0]},vipFloor:{size:[15.6,.21,11.5],materials:["marble"],pivot:[0,-.21,0]},vipCeiling:{size:[15.6,.2,11.5],materials:["ceiling"],pivot:[0,0,0]},west:{size:[15.2,6.8,.42],materials:["wall","rose","lit","milk"],pivot:[0,0,-.11]},north:{size:[9,6.8,.42],materials:["wall","rose","lit","milk"],pivot:[0,0,-.11]},south:{size:[25.2,6.8,.42],materials:["wall","rose","lit","milk"],pivot:[0,0,-.11]},diagonal:{size:[12.1758,6.8,.42],materials:["wall","rose","lit","milk"],pivot:[0,0,-.11]},far:{size:[15.6,6.8,.42],materials:["wall","rose","lit","milk"],pivot:[0,0,-.11]},corner:{size:[1.72,6.8,1.72],materials:["wall","rose","lit","milk"],pivot:[.86,0,-.86]},lintel:{size:[7.2,6.8,.32],materials:["wall"],pivot:[0,0,-.16]},portal:{size:[8.584,5.772,.484],materials:["milk","rose","lit","pink"],pivot:[0,0,.062]},pearls:{size:[8.236,5.53399,.157],materials:["pearl"],pivot:[0,.064004,.2775]},alcove:{size:[5.08,5.51,.18],materials:["pink","rose","lit","niche"],pivot:[0,0,.07]},column:{size:[.94,6.8,.94],materials:["milk","rose","pink","lit"],pivot:[0,0,0]},reed:{size:[3.564,5.85,.108],materials:["shell"],pivot:[0,0,0]},atrium:{size:[20.38,1.051,13.98],materials:["milk","lit","rose","silver"],pivot:[0,5.749,0]},spot:{size:[.28,.104,.28],materials:["rose","lit"],pivot:[0,-.014,0]},island:{size:[5,2.67,1.6],materials:["rose","lit","milk","silver"],pivot:[0,0,0]},box_glass:{size:[1.804,.574,.562],materials:["glass","lit","rose","milk"],pivot:[0,0,.004]},box_ice:{size:[1.804,.574,.562],materials:["ice","lit","rose","milk"],pivot:[0,0,.004]},box_lilac:{size:[1.804,.574,.562],materials:["lilac","lit","rose","milk"],pivot:[0,0,.004]},runway:{size:[6.64,3.72,2.51],materials:["rose","lit","milk","gold"],pivot:[0,0,0]},showcase:{size:[5.22,3.14,.232],materials:["tuft","rose","lit","gold"],pivot:[0,.48,-.434]},gift:{size:[.575,.77386,.575],materials:["glass","rose"],pivot:[0,0,0]},carpet:{size:[6.3,.057,9.6],materials:["gold","rug","champ"],pivot:[0,0,0]},cloud:{size:[4.532,1.59,1.792],materials:["rose","plum","satin","velvet"],pivot:[0,0,-.044]},couture:{size:[4.49,4.56,1.17],materials:["rose","lit","tuft","gold"],pivot:[0,0,.42]},vault:{size:[3.844,2.65,.8255],materials:["rose","glass","gold"],pivot:[0,.1,.42275]},chandelier:{size:[5.36555,3.69,5.038],materials:["gold","lit","champ","crystal"],pivot:[.005226,3.11,0]},medallion:{size:[6.952,.366,6.952],materials:["rose","lit","milk"],pivot:[0,6.554,0]},cash:{size:[4.39,1.7275,1.24],materials:["rose","milk","pearl","pink"],pivot:[0,0,0]},rope:{size:[6.756,1.17299,.396],materials:["rose","gold","plum"],pivot:[0,0,0]},pass:{size:[1.76,1.7685,.5],materials:["gold","rose","plum"],pivot:[0,0,0]},jewel:{size:[2,2,.56],materials:["rose","lit"],pivot:[0,-1,0]}};var Bs={podium_top3:{offset:[0,0,.4785],size:[9.07,6.413,2.137]},silk_rail:{offset:[0,0,-0],size:[5.62,4.3907,1.36]},shoe_gallery:{offset:[0,0,-0],size:[5.62,4.3907,1.36]},light_vanity:{offset:[0,0,-0],size:[5.62,4.3907,1.36]},bijou_case:{offset:[0,0,-0],size:[5.62,4.3907,1.36]},vip_salon:{offset:[0,0,-0],size:[6.68,5.02384,1.4]},vip_jewels:{offset:[0,0,-0],size:[5.62,4.3788,1.36]},treasure_bin:{offset:[0,0,-0],size:[3.64,1.0805,2.467]},grand_stairs:{offset:[0,0,4.5],size:[3.25512,5.002,9.204]},balustrade:{offset:[0,0,-0],size:[2.11793,1.062,.124]},gallery_floor:{offset:[0,0,-0],size:[4,.443,4]},gala_drapes:{offset:[0,-.02432,.054],size:[7.15819,4.6774,.496]}};var zs=Math.PI/180,Mc={x:.7,y:.001,z:3.92,yaw:180},Sc={x:.7,y:0,z:-5.3,yaw:0},Qt={x:-11,start:-1,end:8,width:3.22,rise:3.9,steps:32},Ph=.813,Ut=-5.4,wc=[],yt=(i,e=0,t=0,n=0,s=1,r=0)=>({model:i,x:e,y:t,z:n,scale:s,yaw:r}),rn=(i,e,t,n=0,s=[],r=0)=>(wc.push({id:i,x:e,z:t,yaw:n,y:r,content:s}),s),jo=(i,e,t,n,s,r,o="white",c=0)=>({...yt("@text",e,t,n,1,c),text:i,w:s,h:r,style:o}),Tc=Qt.rise,Gs={units:"m",groups:wc,hall:{width:36,depth:24,height:8.8},stairs:Qt,vip:{x:Ut,width:16,depth:12,height:8.8,opening:7.2,outline:[[Ut-8,-12],[Ut+8,-12],[Ut+8,-24],[Ut-8,-24]]}};rn("foundation",0,0,0,[yt("hallFloor",0,0,0,[36/28,1,24/18]),yt("vipFloor",Ut,0,-18,[16/15.6,1,12/11.5])]);var Ih=rn("roof",0,0,0,[yt("hallCeiling",0,8.8,0,[36/28,1,24/18]),yt("vipCeiling",Ut,8.8,-18,[16/15.6,1,12/11.5]),yt("atrium",0,2,0,[1.25,1,1.08])]);for(let[i,e,t]of[[Ut,-18,1],[0,1.2,.91],[-11,-5,.56],[11,-5,.56]]){for(let n of["medallion","chandelier"])Ih.push(yt(n,i,8.8-6.8*t,e,t));for(let n=0;n<9;n++)Ih.push(yt("@spark",i+2*t*Math.sin(n*2),8.8-t*(1.7+n%3*.56),e+2*t*Math.cos(n*2),.29))}for(let i=-16;i<=16;i+=4)for(let e of[-10,6,10])Ih.push(yt("spot",i,8.71,e));var Fi=rn("walls",0,0),bc=8.8/6.8,ks=(i,e,t,n=0)=>Fi.push(yt("north",i,0,e,[t/9,bc,1],n)),Jo=(i,e)=>Fi.push(yt("column",i,0,e,[1,bc,1]));for(let i of[-1,1]){ks(18*i,0,24,-90*i),ks(Ut+8*i,-18,12,-90*i),ks(Ut+5.8*i,-12.34,4.4,180);for(let e of[-11.65,-6,0,6,11.65])Jo(i*17.73,e);for(let e of[-12.48,-14.61,-21.42,-23.69])Jo(Ut+i*7.68,e);for(let e of[3.95,7.75])Jo(Ut+i*e,-11.72);for(let e of[-9,-3,3,9])Fi.push(yt("alcove",i*17.95,.02,e,[1.11,1.4,1],-i*90));for(let e of[-5.35,5.35])Fi.push(yt("reed",Ut+e,.25,-23.96,[1.12,1.35,1]))}ks(-13.5,-12,9);ks(8.1,-12,19.8);ks(0,12,36,180);ks(Ut,-24,16);for(let i of[-14,-7,0,7,14])Fi.push(yt("alcove",i,0,11.96,[1.29,1.51,1],180)),i!==-14&&Jo(i-3.5,11.75);for(let i of[-13.4,2.5,12.1])Fi.push(yt("alcove",i,0,-11.97,[1.45,1.42,1]));for(let i of[6.42])Jo(i,-11.73);for(let[i,e]of[["facade",t=>t.z>11],["partition",t=>t.z<=-11.95&&t.z>=-12.4&&t.yaw%180===0]]){let t=Fi.filter(e);rn(i,0,0,0,t);for(let n of t)Fi.splice(Fi.indexOf(n),1)}rn("gate",Ut,-12,0,[...Vr.gate.map(i=>i.model==="lintel"?{...i,scale:[1,bc,1]}:i.model==="portal"||i.model==="pearls"?{...i,scale:[1,bc,1]}:{...i,y:i.y+1.44}),yt("gala_drapes",0,0,.28)]);rn("access",Ut,-11.36,0,Vr.access.filter(i=>i.model==="rope"||i.model==="@ao"));rn("brand",5.8,11.63,180,Vr.brand);rn("cashier",-1.5,11.63,180,Vr.cashier);rn("galleryTitle",3.7,11.62,180,[jo("SUGAR RACK",0,6.52,0,7.3,1.16,"brand"),jo("\u2726   \u5343 \u79A7 \u751C \u9177 \u65D7 \u8230 \u9986   \u2726",0,5.54,0,4.12,.38)]);rn("stair",Qt.x,3.5,0,[yt("grand_stairs")]);var Lh=rn("gallery",0,0);for(let i=-16;i<18;i+=4)Lh.push(yt("gallery_floor",i,Tc-.443,10));for(let[i,e,t]of[[-18,-12.53,3],[-9.47,18,14]]){let n=(e-i)/t;for(let s=0;s<t;s++)Lh.push(yt("balustrade",i+(s+.5)*n,Tc,8,[n/2,1,1]))}for(let i of[-16,-7,0,7,16])Lh.push(yt("column",i,0,8.48,[.84,(Tc-.443)/6.8,.84]));rn("loungeSeat",Ut+4.49,-13.67,0,[yt("pouf"),yt("@ao",0,0,0,[1.75,1.55])]);rn("vipCarpet",Ut,-18,0,[yt("carpet",0,0,0,[1.42,1,.91])]);for(let i of[-1,1])rn("mirror"+i,Ut+i*5.58,-23.69,0,[yt("ripple",0,0,0,1.47)]),rn("hallMirror"+i,i*17.56,i<0?-8.52:9.42,i<0?90:-90,[yt("ripple",0,0,0,1.22)]);var k1=[[-17,3,90,"silk_rail"],[-17,-3,90,"silk_rail"],[-13.47,-10.93,0,"silk_rail"],[2.59,-10.93,0,"silk_rail"],[-4.87,1.26,0,"treasure_bin"],[6.27,1.26,0,"treasure_bin"],[17,-4.89,-90,"light_vanity"],[17,1.35,-90,"shoe_gallery"],[13.15,5.45,-144,"bijou_case"],[12.15,-9.74,-18,"runway"],[-16.85,9.89,90,"silk_rail"],[Ut,-11.6,0,"portal"]],Pn=[];function Nm(i,e,t,n,s){var p;let[r,o,c,a]=e,l=n==="mezzanine_rack",u=l?Tc:0,h=s!=null,d=a==="treasure_bin",f=a==="silk_rail",g=[...((p=Bs[a])==null?void 0:p.size)??Hr[a].size];l&&(g[0]*=.62);let y={x:r,y:u,z:o,yaw:c,size:g,station:n,id:i,wallIndex:s};if(Pn.push(y),a==="portal"){y.size=[6.8,5,.66];return}if(a==="runway"){rn(i,r,o,c,Vr.exclusive);return}let m=rn(i,r,o,c,[yt(a),yt("@ao",0,0,0,[g[0]*1.33,g[2]*1.8])],u);if(l&&(wc.at(-1).scale=[.62,1,1]),d)for(let _ of[-1,1])m.push(jo(t,0,.528,_*1.242,1.68,.291,"white",_===1?0:180));else a==="vip_salon"?m.push(jo(t,0,3.94,.06,3.31,.465),yt("@spark",-1.98,4.18,.09,.46)):m.push(jo(t,0,3.69,-.074,t.length>6?3.15:2.54,.41),yt("@spark",2,3.52,-.02,.36)),a==="light_vanity"&&m.push(yt("ripple",0,.67,-.145,[.89,.795,.5]));for(let _=0;_<(h?2:6);_++){let E=_%2?1:-1,S=d?(_%3-1)*.986:h?E*(a==="vip_salon"?1.377:1.035):f?(_-2.5)*Ph:E*(a==="light_vanity"?1.54:1.29),A=d?.982+.009*_:f?2.784:h?.95:.645+Math.floor(_/2)*(a==="bijou_case"?.802:.94);f&&m.push({...yt("hanger",S,2.68,.078,1.15),hanger:_}),h&&f&&m.push(yt("gift",E*1.87,.64,.22,.61)),m.push({...yt("@art",S,A,d?_<3?-.398:.398:f?.166:.225,d?1.19:h&&f?1.82:f?1.36:h?a==="vip_salon"?1.989:1.58:a==="bijou_case"?.723:.854),align:d?"flat":f?"top":"bottom",station:n,i:_,wallIndex:s,rail:f})}}k1.forEach((i,e)=>Nm(Bt[e],i,Qn[e],Bt[e]));[[Ut-7,-19.31,90,"silk_rail"],[Ut,-23,0,"vip_salon"],[Ut+7,-19.31,-90,"vip_jewels"]].forEach((i,e)=>Nm("vip"+e,i,["VIP \u793C\u670D\u67B6","VIP \u5178\u85CF\u5927\u6A71\u7A97","VIP \u978B\u5305\u914D\u9970\u67B6"][e],"vip_lounge",e));var Dm=[...new Set(wc.flatMap(i=>i.content.map(e=>e.model)).filter(i=>!i.startsWith("@"))),"podium_top3","official_avatar_pink"];function Qo(i,{model:e,x:t,y:n=0,z:s,yaw:r=0,scale:o=1}){if(i.scale.set(...Array.isArray(o)?o:[o,o,o]),i.rotation.y=r*zs,i.position.set(t,n,s),Hr[e]&&!["ripple","balloon","pouf","hanger","shelves"].includes(e)){let c=new G().fromArray(Hr[e].pivot);i.position.add(c.multiply(i.scale).applyQuaternion(i.quaternion))}return i}var Wr={background:"#f9ded9",environment:{type:"proceduralStudio",mapping:"PMREM",intensity:.86,resolution:[1024,512]},hemisphere:{sky:"#fff5ef",ground:"#ffddeb",intensity:1.17},directional:[{color:"#fff1e4",intensity:1.02,position:[6,9,5],target:[0,0,0]},{color:"#e6e3ff",intensity:.59,position:[-9,4,6],target:[0,0,0]},{color:"#ffd3ce",intensity:.34,position:[0,1,-9],target:[0,0,0]}],point:{parent:"podium_top3",localPosition:[0,5.25,1.5],color:"#ffdf8a",intensity:0,distance:3.4,decay:2,pulse:{phases:["podium","result"],mean:4,amplitude:1.4,radiansPerMs:1/300}},emissive:{material:"lit",color:"#fff4e9",intensity:.81}};var{x:ea}=Gs.vip,Xr={maxAbsX:17.44,minZ:-23.44,maxZ:11.45,vip:{x:ea,gateZ:-10.91,gateHalfWidth:2.32,innerHalfWidth:7.45}},Nh=.39,Tt=Qt,Om=Tt.width/2,$r=(i,e)=>Math.abs(i-Tt.x)<Om&&e>=Tt.start&&e<Tt.end;function ts(i,e,t=0){return $r(i,e)?(e-Tt.start)*Tt.rise/(Tt.end-Tt.start):e>=Tt.end&&t>Tt.rise/2?Tt.rise:0}function z1(){let i=(t,{x:n,z:s,yaw:r=0,y:o=0},c,a)=>({id:t,type:"rectXZ",x:n,z:s,y:o,yaw:r,width:c,depth:a}),e=Pn.filter(t=>t.id!=="vip_lounge").map(t=>i(t.id,t,t.size[0],t.size[2]));e.push(i("podium_top3",Sc,9.07,2.13),i("cashier",{x:-.98,z:10.65},4.39,1.24),i("loungeSeat",{x:ea+4.49,z:-13.67},1.26,1.22));for(let t of[-1,1]){e.push(i("rail"+t,{x:Tt.x+t*1.53,z:3.5},.12,9.16));let n=t<0?-18:Tt.x+1.53,s=t<0?Tt.x-1.53:18;e.push(i("ledge"+t,{x:(n+s)/2,z:8,y:Tt.rise},s-n,.12))}for(let t of[-16,-7,0,7,16])e.push(i("gallery"+t,{x:t,z:8.48},.78,.78));for(let t of[-10.5,-3.5,3.5,10.5])e.push(i("column"+t,{x:t,z:11.75},.94,.94));for(let t of[-1,1]){for(let n of[-11.65,-6,0,6,11.65])e.push(i("outer"+t+"/"+n,{x:t*17.73,z:n},.94,.94));for(let n of[-12.48,-14.61,-21.42,-23.69])e.push(i("suite"+t+"/"+n,{x:ea+t*7.68,z:n},.94,.94));for(let n of[3.95,7.75])e.push(i("gate"+t+"/"+n,{x:ea+n*t,z:-11.72},.94,.94))}for(let t of[6.42])e.push(i("north"+t,{x:t,z:-11.73},.94,.94));return e}function Um({x:i,z:e,yaw:t,width:n,depth:s,size:r}){let o=t*Math.PI/180,c=Math.cos(o),a=Math.sin(o),l=(n??r[0])/2,u=(s??r[2])/2;return(h,d)=>Math.hypot(Math.max(0,Math.abs((h-i)*c-(d-e)*a)-l),Math.max(0,Math.abs((h-i)*a+(d-e)*c)-u))}function Fm(){let i=Pn.map(Um),e=z1().map(h=>({...h,test:Um(h)})),t=e.filter(h=>!h.y),n=e.filter(h=>h.y||h.id.startsWith("rail")||h.id.startsWith("column")||h.id.startsWith("outer"));function s(h,d,f,g=0){if(!Number.isFinite(h+d)||d>Xr.maxZ||d<Xr.minZ||Math.abs(h)>Xr.maxAbsX)return!1;let y=Math.abs(h-ea);return d<-11.43&&(!f||y>(d>-12.62?Xr.vip.gateHalfWidth:Xr.vip.innerHalfWidth))||!f&&d<Xr.vip.gateZ&&y<3.7||d>=Tt.end&&g<Tt.rise/2&&Math.abs(h-Tt.x)<Om+Nh&&d<Tt.end+Nh||g>Tt.rise/2&&d<Tt.end&&!$r(h,d)?!1:!(g>Tt.rise/2?n:t).some(p=>Math.abs(h-p.x)<5.2+Math.abs(p.width/2)&&Math.abs(d-p.z)<5.2&&p.test(h,d)<Nh)}function r(h,d,f=0){let g=-1,y=2.26;return i.forEach((m,p)=>{if(Math.abs(Pn[p].y-f)>.38)return;let _=m(h,d);_<y&&(y=_,g=p)}),g}let o=(h,d,f=0)=>Math.min(11,r(h,d,f));function c(h,d,f,g){let y=ts(d,f,h.y);return Math.abs((h.y||0)-y)>.29||!s(d,f,g,y)?null:{x:d,y,z:f}}function a(h,d,f){let g=Math.max(1,Math.ceil(Math.hypot(h.x-d.x,h.z-d.z)*8)),y=h;for(let m=1;m<=g;m++)if(y=c(y,h.x+(d.x-h.x)*m/g,h.z+(d.z-h.z)*m/g,f),!y)return null;return y}let l=(h,d,f)=>{let g=a(h,d,f);return!!g&&Math.abs(g.y-(d.y??ts(d.x,d.z)))<.12};function u(h,d,f=!1){let g={...d,y:d.y??ts(d.x,d.z)};if(!s(g.x,g.z,f,g.y))return[];if(l(h,g,f))return[g];let y=[{...h,g:0,f:0}],m=new Map;for(;y.length;){let p=0;for(let E=1;E<y.length;E++)y[E].f<y[p].f&&(p=E);let _=y.splice(p,1)[0];if(Math.hypot(_.x-g.x,_.z-g.z)<.82&&l(_,g,f)){let E=[g];for(let S=_;S.from;S=S.from)l(S.from,E[0],f)||E.unshift({x:S.x,z:S.z,y:S.y});return E}for(let E=-.5;E<=.5;E+=.5)for(let S=-.5;S<=.5;S+=.5){if(!E&&!S)continue;let A=_.x+E,v=_.z+S,x=_.g+Math.hypot(E,S),M=Math.round(A*2)*200+Math.round(v*2)+(ts(A,v,_.y)>2?2e4:0);if((m.get(M)??1/0)<=x)continue;let R=a(_,{x:A,z:v},f);if(!R)continue;m.set(M,x);let w=R.y<.01&&g.y>0?{x:Tt.x,z:Tt.start}:R.y===Tt.rise&&g.y<Tt.rise?{x:Tt.x,z:Tt.end}:g,L=Math.hypot(A-w.x,v-w.z)+Math.hypot(g.x-w.x,g.z-w.z);y.push({...R,g:x,f:x+L,from:_})}}return[]}return{clear:s,route:u,nearby:o,nearbyZone:r,line:l,step:c}}function Dh(i,e,t){return i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t}function Bm({avatar:i,scene:e,shadow:t,floorHeight:n}){i.name="official_avatar_pink",i.traverse(a=>{a.isMesh&&(a.material.envMap=e.environment,a.material.envMapIntensity=a.material.name==="dz_socks"?.24:.34)}),e.add(i);let s=["L","R"].map((a,l)=>({sign:l?-1:1,hand:i.getObjectByName("hand_"+a),leg:i.getObjectByName("leg_"+a),sock:i.getObjectByName("socks_"+a)})),r=i.children.filter(a=>!/^(socks|leg|hand)_/.test(a.name)),o=t(i,0,0,0,1.28,.94,.46);for(let a of s)a.contact=t(i,a.sign*.14,.002,0,.52,.61,1);let c=0;return(a,l,u,h)=>{if(i.visible=!h,(i.position.x!==a.x||i.position.z!==a.z)&&i.position.set(a.x,n(a.x,a.z,a.y),a.z),i.rotation.y=a.angle,h)return;let d=Math.abs(a.x-Qt.x)<Qt.width/2&&a.z>Qt.start-.24&&a.z<Qt.end+.24;o.visible=!d,c+=l*a.walk*4.5;let f=Math.min(1,a.walk/2.8),g=.024*f*Math.cos(c)**2;for(let y of r)y.position.y=g;for(let{sign:y,hand:m,leg:p,sock:_,contact:E}of s){let S=y*f*Math.sin(c),A=.075*f*Math.max(0,y*Math.cos(c));_.position.z=p.position.z=.104*S;let v=0;if(d){let x=a.z-y*.14*Math.sin(a.angle)+_.position.z*Math.cos(a.angle),M=Math.floor((x-Qt.start)*Qt.steps/(Qt.end-Qt.start));v=($r(a.x,x)?(M+.5)*Qt.rise/Qt.steps:x>=Qt.end?Qt.rise:0)-a.y}_.position.y=p.position.y=A+v,E.position.y=.008+v,E.position.z=_.position.z,E.material.opacity=1-A*7,m.position.y=.64+g,m.rotation.z=-y*(.32+.028*Math.sin(u*2.5)),m.rotation.x=.47*S}}}var G1=new Float64Array(1),OT=new Int32Array(G1.buffer);function Uh(i,e){if(e===eh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Fr||e===$o){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)r.push(c);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Fr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function km(i){let e=new Map,t=new Map,n=i.clone();return zm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),c=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=c.map(function(a){return t.get(a)}),r.bind(r.skeleton,r.bindMatrix)}),n}function zm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)zm(i.children[n],e.children[n],t)}var Ac=class extends ai{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Vh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Ec(t,ht.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ec(t,ht.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new nd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Di.extractUrlBase(e);o=Di.resolveURL(l,this.path)}else o=Di.extractUrlBase(e);this.manager.itemStart(e);let c=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},a=new Ir(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},c)}catch(u){c(u)}},n,c)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},c={},a=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===Xm){try{o[ht.KHR_BINARY_GLTF]=new id(e)}catch(h){s&&s(h);return}r=JSON.parse(o[ht.KHR_BINARY_GLTF].content)}else r=JSON.parse(a.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new ud(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case ht.KHR_MATERIALS_UNLIT:o[h]=new zh;break;case ht.KHR_DRACO_MESH_COMPRESSION:o[h]=new sd(r,this.dracoLoader);break;case ht.KHR_TEXTURE_TRANSFORM:o[h]=new rd;break;case ht.KHR_MESH_QUANTIZATION:o[h]=new od;break;default:d.indexOf(h)>=0&&c[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(c),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function V1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ot(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},kh=class{constructor(e){this.parser=e,this.name=ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,a=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ze(16777215);a.color!==void 0&&u.setRGB(a.color[0],a.color[1],a.color[2],mn);let h=a.range!==void 0?a.range:0;switch(a.type){case"directional":l=new Is(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Rs(u),l.distance=h;break;case"spot":l=new Uo(u),l.distance=h,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,l.angle=a.spot.outerConeAngle,l.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return l.position.set(0,0,0),mi(l,a),a.intensity!==void 0&&(l.intensity=a.intensity),l.name=t.createUniqueName(a.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],c=(r.extensions&&r.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(a){return n._getNodeRef(t.cache,c,a)})}},zh=class{constructor(){this.name=ht.KHR_MATERIALS_UNLIT}getMaterialType(){return hn}extendParams(e,t,n){let s=[];e.color=new Ze(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],mn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,kt))}return Promise.all(s)}},Gh=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Vh=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new et(r,r)}return Promise.all(s)}},Hh=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Wh=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Xh=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},$h=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ze(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],mn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,kt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},qh=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Yh=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ze().setRGB(r[0],r[1],r[2],mn),Promise.all(s)}},Zh=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IOR}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Kh=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ze().setRGB(r[0],r[1],r[2],mn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,kt)),Promise.all(s)}},jh=class{constructor(e){this.parser=e,this.name=ht.EXT_MATERIALS_BUMP}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Jh=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Qh=class{constructor(e){this.parser=e,this.name=ht.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ed=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],c=s.images[o.source],a=n.textureLoader;if(c.uri){let l=n.options.manager.getHandler(c.uri);l!==null&&(a=l)}return n.loadTextureImage(e,o.source,a)}},td=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],c=s.images[o.source],a=n.textureLoader;if(c.uri){let l=n.options.manager.getHandler(c.uri);l!==null&&(a=l)}return n.loadTextureImage(e,o.source,a)}},Ec=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(c){let a=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(c,a,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},nd=class{constructor(e){this.name=ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Gn.TRIANGLES&&l.mode!==Gn.TRIANGLE_STRIP&&l.mode!==Gn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,c=[],a={};for(let l in o)c.push(this.parser.getDependency("accessor",o[l]).then(u=>(a[l]=u,a[l])));return c.length<1?null:(c.push(this.parser.createNodeMesh(e)),Promise.all(c).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let g of h){let y=new Je,m=new G,p=new bn,_=new G(1,1,1),E=new ws(g.geometry,g.material,d);for(let A=0;A<d;A++)a.TRANSLATION&&m.fromBufferAttribute(a.TRANSLATION,A),a.ROTATION&&p.fromBufferAttribute(a.ROTATION,A),a.SCALE&&_.fromBufferAttribute(a.SCALE,A),E.setMatrixAt(A,y.compose(m,p,_));let S=null;for(let A in a)if(A==="_COLOR_0"){let v=a[A];E.instanceColor=new Ei(v.array,v.itemSize,v.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(S===null){let x=E.geometry;S=new un,S.name=x.name;for(let M in x.attributes)S.setAttribute(M,x.attributes[M]);for(let M in x.morphAttributes)S.morphAttributes[M]=x.morphAttributes[M];x.index!==null&&S.setIndex(x.index),S.morphTargetsRelative=x.morphTargetsRelative;for(let M of x.groups)S.addGroup(M.start,M.count,M.materialIndex);x.boundingBox!==null&&(S.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(S.boundingSphere=x.boundingSphere.clone()),S.drawRange.start=x.drawRange.start,S.drawRange.count=x.drawRange.count,S.userData=Object.assign({},x.userData),E.geometry=S}let v=a[A];S.setAttribute(A,new Ei(v.array,v.itemSize,v.normalized))}Nt.prototype.copy.call(E,g),this.parser.assignFinalMaterial(E),f.push(E)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Xm="glTF",ta=12,Gm={JSON:1313821514,BIN:5130562},id=class{constructor(e){this.name=ht.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ta),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Xm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ta,r=new DataView(e,ta),o=0;for(;o<s;){let c=r.getUint32(o,!0);o+=4;let a=r.getUint32(o,!0);if(o+=4,a===Gm.JSON){let l=new Uint8Array(e,ta+o,c);this.content=n.decode(l)}else if(a===Gm.BIN){let l=ta+o;this.body=e.slice(l,l+c)}o+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},sd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,c={},a={},l={};for(let u in o){let h=ld[u]||u.toLowerCase();c[h]=o[u]}for(let u in e.attributes){let h=ld[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=qr[d.componentType];l[h]=f.name,a[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let y=f.attributes[g],m=a[g];m!==void 0&&(y.normalized=m)}h(f)},c,l,mn,d)})})}},rd=class{constructor(){this.name=ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},od=class{constructor(){this.name=ht.KHR_MESH_QUANTIZATION}},Rc=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=c*2,l=c*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*l,y=g-l,m=-2*f+3*d,p=f-d,_=1-m,E=p-d+h;for(let S=0;S!==c;S++){let A=o[y+S+c],v=o[y+S+a]*u,x=o[g+S+c],M=o[g+S]*u;r[S]=_*A+E*v+m*x+p*M}return r}},H1=new bn,ad=class extends Rc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return H1.fromArray(r).normalize().toArray(r),r}},Gn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},qr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vm={9728:Pt,9729:Zt,9984:Ur,9985:El,9986:ko,9987:ci},Hm={33071:On,33648:mr,10497:qi},Oh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ld={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},W1={CUBICSPLINE:void 0,LINEAR:vs,STEP:ys},Fh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function X1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new As({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zn})),i.DefaultMaterial}function Vs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function mi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function $1(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],c=[],a=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;c.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;a.push(d)}}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(a)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function q1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Y1(i){let e,t=i.extensions&&i.extensions[ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Bh(t.attributes):e=i.indices+":"+Bh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Bh(i.targets[n]);return e}function Bh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function cd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Z1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var K1=new Je,ud=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new V1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let c=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(c)===!0;let a=c.match(/Version\/(\d+)/);s=n&&a?parseInt(a[1],10):-1,r=c.indexOf("Firefox")>-1,o=r?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Lo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Oo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ir(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let c={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Vs(r,c,s),mi(c,s),Promise.all(n._invokeAll(function(a){return a.afterRoot&&a.afterRoot(c)})).then(function(){for(let a of c.scenes)a.updateMatrixWorld();e(c)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let c=0,a=o.length;c<a;c++)e[o[c]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,c)=>{let a=this.associations.get(o);a!=null&&this.associations.set(c,a);for(let[l,u]of o.children.entries())r(u,c.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ht.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Di.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Oh[s.type],c=qr[s.componentType],a=s.normalized===!0,l=new c(s.count*o);return Promise.resolve(new nn(l,o,a))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let c=o[0],a=Oh[s.type],l=qr[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*a,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,y,m;if(f&&f!==h){let p=Math.floor(d/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,E=t.cache.get(_);E||(y=new l(c,p*f,s.count*f/u),E=new Ms(y,f/u),t.cache.add(_,E)),m=new Yi(E,a,d%f/u,g)}else c===null?y=new l(s.count*a):y=new l(c,d,s.count*a),m=new nn(y,a,g);if(s.sparse!==void 0){let p=Oh.SCALAR,_=qr[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,A=new _(o[1],E,s.sparse.count*p),v=new l(o[2],S,s.sparse.count*a);c!==null&&(m=new nn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,M=A.length;x<M;x++){let R=A[x];if(m.setX(R,v[x*a]),a>=2&&m.setY(R,v[x*a+1]),a>=3&&m.setZ(R,v[x*a+2]),a>=4&&m.setW(R,v[x*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],c=this.textureLoader;if(o.uri){let a=n.manager.getHandler(o.uri);a!==null&&(c=a)}return this.loadTextureImage(e,r,c)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],c=r.images[t],a=(c.uri||c.bufferView)+":"+o.sampler;if(this.textureCache[a])return this.textureCache[a];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||c.name||"",u.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(u.name=c.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Vm[d.magFilter]||Zt,u.minFilter=Vm[d.minFilter]||ci,u.wrapS=Hm[d.wrapS]||qi,u.wrapT=Hm[d.wrapT]||qi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Pt&&u.minFilter!==Zt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[a]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],c=self.URL||self.webkitURL,a=o.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,g){t.parse(d,f,g)})});else{if(o.bufferView!==void 0)a=n.getDependency("bufferView",o.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:o.mimeType});return a=c.createObjectURL(f),a});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(a).then(function(d){return new Promise(function(f,g){let y=f;t.isImageBitmapLoader===!0&&(y=function(m){let p=new zt(m);p.needsUpdate=!0,f(p)}),t.load(Di.resolveURL(d,r.path),y,void 0,g)})})}let h=u.then(function(d){return l===!0&&c.revokeObjectURL(a),mi(d,o),d.userData.mimeType=o.mimeType||Z1(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ht.KHR_TEXTURE_TRANSFORM]){let c=n.extensions!==void 0?n.extensions[ht.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let a=r.associations.get(o);o=r.extensions[ht.KHR_TEXTURE_TRANSFORM].extendTexture(o,c),r.associations.set(o,a)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let c="PointsMaterial:"+n.uuid,a=this.cache.get(c);a||(a=new Rr,xn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,a.sizeAttenuation=!1,this.cache.add(c,a)),n=a}else if(e.isLine){let c="LineBasicMaterial:"+n.uuid,a=this.cache.get(c);a||(a=new Er,xn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,this.cache.add(c,a)),n=a}if(s||r||o){let c="ClonedMaterial:"+n.uuid+":";s&&(c+="derivative-tangents:"),r&&(c+="vertex-colors:"),o&&(c+="flat-shading:");let a=this.cache.get(c);a||(a=n.clone(),r&&(a.vertexColors=!0),o&&(a.flatShading=!0),s&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(c,a),this.associations.set(a,this.associations.get(n))),n=a}e.material=n}getMaterialType(){return As}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,c={},a=r.extensions||{},l=[];if(a[ht.KHR_MATERIALS_UNLIT]){let h=s[ht.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(c,r,t))}else{let h=r.pbrMetallicRoughness||{};if(c.color=new Ze(1,1,1),c.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;c.color.setRGB(d[0],d[1],d[2],mn),c.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(c,"map",h.baseColorTexture,kt)),c.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,c.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(c,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(c,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,c)})))}r.doubleSided===!0&&(c.side=vn);let u=r.alphaMode||Fh.OPAQUE;if(u===Fh.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,u===Fh.MASK&&(c.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==hn&&(l.push(t.assignTexture(c,"normalMap",r.normalTexture)),c.normalScale=new et(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;c.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==hn&&(l.push(t.assignTexture(c,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==hn){let h=r.emissiveFactor;c.emissive=new Ze().setRGB(h[0],h[1],h[2],mn)}return r.emissiveTexture!==void 0&&o!==hn&&l.push(t.assignTexture(c,"emissiveMap",r.emissiveTexture,kt)),Promise.all(l).then(function(){let h=new o(c);return r.name&&(h.name=r.name),mi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Vs(s,h,r),h})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(c){return n[ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(a){return Wm(a,c,t)})}let o=[];for(let c=0,a=e.length;c<a;c++){let l=e[c],u=Y1(l),h=s[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[ht.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Wm(new un,l,t),l.mode===Gn.TRIANGLE_STRIP?d=d.then(f=>Uh(f,$o)):l.mode===Gn.TRIANGLE_FAN&&(d=d.then(f=>Uh(f,Fr))),s[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,c=[];for(let a=0,l=o.length;a<l;a++){let u=o[a].material===void 0?X1(this.cache):this.getDependency("material",o[a].material);c.push(u)}return c.push(t.loadGeometries(o)),Promise.all(c).then(async function(a){let l=a.slice(0,a.length-1),u=a[a.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let y=u[f],m=o[f],p,_=l[f];if(m.mode===Gn.TRIANGLES||m.mode===Gn.TRIANGLE_STRIP||m.mode===Gn.TRIANGLE_FAN||m.mode===void 0){let E=r.isSkinnedMesh===!0,S=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");E&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=E&&S?new bo(y,_):new Dt(y,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===Gn.LINES)p=new So(y,_);else if(m.mode===Gn.LINE_STRIP)p=new Ts(y,_);else if(m.mode===Gn.LINE_LOOP)p=new wo(y,_);else if(m.mode===Gn.POINTS)p=new To(y,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&q1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),mi(p,r),m.extensions&&Vs(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Vs(s,h[0],r),h[0];let d=new Rn;r.extensions&&Vs(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yt(di.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Cs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),mi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,c=[],a=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){c.push(h);let d=new Je;r!==null&&d.fromArray(r.array,l*16),a.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Mo(c,a)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],c=[],a=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],y=f.target,m=y.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),c.push(this.getDependency("accessor",p)),a.push(this.getDependency("accessor",_)),l.push(g),u.push(y))}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(a),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],y=h[3],m=h[4],p=[];for(let E=0,S=d.length;E<S;E++){let A=d[E],v=f[E],x=g[E],M=y[E],R=m[E];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let w=n._createAnimationTracks(A,v,x,M,R);if(w)for(let L=0;L<w.length;L++)p.push(w[L])}let _=new Cr(r,void 0,p);return mi(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(c){if(c.isMesh)for(let a=0,l=s.weights.length;a<l;a++)c.morphTargetInfluences[a]=s.weights[a]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],c=s.children||[];for(let l=0,u=c.length;l<u;l++)o.push(n.getDependency("node",c[l]));let a=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),a]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,K1)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,g=h[0];u.pivot=new G().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",c=[],a=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return a&&c.push(a),r.camera!==void 0&&c.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){c.push(l)}),this.nodeCache[e]=Promise.all(c).then(function(l){let u;if(r.isBone===!0?u=new Ar:l.length>1?u=new Rn:l.length===1?u=l[0]:u=new Nt,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),mi(u,r),r.extensions&&Vs(n,u,r),r.matrix!==void 0){let h=new Je;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Rn;n.name&&(r.name=s.createUniqueName(n.name)),mi(r,n),n.extensions&&Vs(t,r,n);let o=n.nodes||[],c=[];for(let a=0,l=o.length;a<l;a++)c.push(s.getDependency("node",o[a]));return Promise.all(c).then(function(a){for(let u=0,h=a.length;u<h;u++){let d=a[u];d.parent!==null?r.add(km(d)):r.add(d)}let l=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof xn||d instanceof zt)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],c=e.name?e.name:e.uuid,a=[];function l(f){f.morphTargetInfluences&&a.push(f.name?f.name:f.uuid)}ns[r.path]===ns.weights?(l(e),e.isGroup&&e.children.forEach(l)):a.push(c);let u;switch(ns[r.path]){case ns.weights:u=Pi;break;case ns.rotation:u=oi;break;case ns.translation:case ns.scale:u=Ni;break;default:switch(n.itemSize){case 1:u=Pi;break;case 2:case 3:default:u=Ni;break}break}let h=s.interpolation!==void 0?W1[s.interpolation]:vs,d=this._getArrayFromAccessor(n);for(let f=0,g=a.length;f<g;f++){let y=new u(a[f]+"."+ns[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=cd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof oi?ad:Rc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function j1(i,e,t){let n=e.attributes,s=new Cn;if(n.POSITION!==void 0){let c=t.json.accessors[n.POSITION],a=c.min,l=c.max;if(a!==void 0&&l!==void 0){if(s.set(new G(a[0],a[1],a[2]),new G(l[0],l[1],l[2])),c.normalized){let u=cd(qr[c.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let c=new G,a=new G;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(a.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),a.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),a.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let y=cd(qr[d.componentType]);a.multiplyScalar(y)}c.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(c)}i.boundingBox=s;let o=new Mn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Wm(i,e,t){let n=e.attributes,s=[];function r(o,c){return t.getDependency("accessor",o).then(function(a){i.setAttribute(c,a)})}for(let o in n){let c=ld[o]||o.toLowerCase();c in i.attributes||s.push(r(n[o],c))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(c){i.setIndex(c)});s.push(o)}return ut.workingColorSpace!==mn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),mi(i,e),j1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?$1(i,e.targets,t):i})}var na=class i extends Dt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new Ze(t.color):new Ze(8355711),r=t.textureWidth||512,o=t.textureHeight||512,c=t.clipBias||0,a=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new tn,h=new G,d=new G,f=new G,g=new Je,y=new G(0,0,-1),m=new gt,p=new G,_=new G,E=new gt,S=new Je,A=new gn(r,o,{samples:l,type:In}),v=new kn({name:a.name!==void 0?a.name:"unspecified",uniforms:fc.clone(a.uniforms),fragmentShader:a.fragmentShader,vertexShader:a.vertexShader});v.uniforms.tDiffuse.value=A.texture,v.uniforms.color.value=s,v.uniforms.textureMatrix.value=S,this.material=v,this.onBeforeRender=function(x,M,R){let w=this.getReflectionCamera(R);if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(R.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(d,f),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(d),g.extractRotation(R.matrixWorld),y.set(0,0,-1),y.applyMatrix4(g),y.add(f),_.subVectors(d,y),_.reflect(h).negate(),_.add(d),w.position.copy(p),w.up.set(0,1,0),w.up.applyMatrix4(g),w.up.reflect(h),w.lookAt(_),w.far=R.far,w.updateMatrixWorld(),w.projectionMatrix.copy(R.projectionMatrix),w.projectionMatrix.elements[8]*=-1,w.projectionMatrix.elements[12]*=-1,S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(w.projectionMatrix),S.multiply(w.matrixWorldInverse),S.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(w.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let F=w.projectionMatrix;w.isOrthographicCamera?(E.x=(Math.sign(m.x)+F.elements[8])/F.elements[0],E.y=(Math.sign(m.y)+F.elements[9])/F.elements[5],E.z=-R.far,E.w=1):(E.x=(Math.sign(m.x)+F.elements[8])/F.elements[0],E.y=(Math.sign(m.y)+F.elements[9])/F.elements[5],E.z=-1,E.w=(1+F.elements[10])/F.elements[14]),m.multiplyScalar(2/m.dot(E)),F.elements[2]=m.x,F.elements[6]=m.y,w.isOrthographicCamera?(F.elements[10]=m.z-c,F.elements[14]=m.w-1):(F.elements[10]=m.z+1-c,F.elements[14]=m.w),n.visible=!1;let U=x.getRenderTarget(),q=x.xr.enabled,X=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(A),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(M,w),x.xr.enabled=q,x.shadowMap.autoUpdate=X,x.setRenderTarget(U);let ne=R.viewport;ne!==void 0&&x.state.viewport(ne),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=()=>{super.dispose(),A.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let M=this._reflectionCameras.get(x);return M===void 0&&(M=x.clone(),this._reflectionCameras.set(x,M)),M}}};na.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var J1=["1st","2nd","3rd"],ia=[[0,0,3.12,8,0],[.72,0,3.1,5.92,0],[1.32,3.06,2.14,2.8,0],[2.04,3.06,2.14,2.8,0],[2.8,-3.06,2.3,2.86,0],[3.53,-3.06,2.3,2.86,0],[4.15,0,3.02,3.32,0],[4.84,0,3.02,3.32,0],[5.32,0,3.05,6.32,0],[5.54,0,3.05,6.32,0],[fs,0,3.17,7.08,377]],hd=(i,e,t)=>di.smoothstep(i,e,t);function $m({model:i,scene:e,camera:t,paint:n,plane:s,shadow:r,glint:o,state:c}){let a=Qo(i,Sc);a.name="podium_top3",e.add(a);let l=Bs.podium_top3.offset[2];r(a,0,0,0,12,4.6,1);let u=n(1024,512,m=>{m.scale(1,.5);for(let p of[447,469,482])m.beginPath(),m.arc(512,512,p,0,Math.PI*2),m.strokeStyle=p===469?"#fffde7":"#e29748",m.lineWidth=p===469?7:2,m.shadowColor="#ffae39",m.shadowBlur=18,m.stroke()});s(a,u,10.95,4.7,0,.015,.1).rotation.x=-Math.PI/2;function h(m,p){return n(1024,186,(_,E,S)=>{let A=[["#fff8b1","#ffc458","#a54510"],["#fff","#f1dcee","#936492"],["#fff1cb","#ffa484","#ad434b"]][m],v=_.createLinearGradient(0,0,0,S);for(let[x,M]of[1,0,1,2].entries())v.addColorStop(x/3,A[M]);_.fillStyle=v,_.beginPath(),_.roundRect(6,6,E-12,S-12,80),_.fill(),_.lineWidth=10,_.strokeStyle=A[2],_.stroke(),_.fillStyle=m?"#71334a":"#772c23",_.textBaseline="middle",_.textAlign="center",_.font="bold 100px Arial,Microsoft YaHei",_.fillText(J1[m]+" \xB7 "+p,E/2,S*.53,680);for(let x of[-1,1]){_.save(),_.translate(E/2+x*354,92),_.scale(x,1),_.fillStyle=A[2],_.strokeStyle=A[2],_.lineWidth=5,_.beginPath(),_.moveTo(-4,56),_.quadraticCurveTo(85,53,96,-49),_.stroke();for(let M=0;M<6;M++){let R=M/6,w=174*R-74*R*R,L=56-6*R-99*R*R;_.save(),_.translate(w,L),_.rotate(-R*1.5);for(let F of[-1,1])_.beginPath(),_.ellipse(12,F*11,6.5,16,F*-.73,0,7),_.fill();_.restore()}_.font="bold 56px Arial",_.fillText("\u2605",20,-16),_.restore()}})}let d=[[0,3,1.62,4.05],[-3.06,2.4,1.23,2.62],[3.06,2.4,1.08,1.16]].map(([m,p,_,E],S)=>{let A=_+p/2,v=s(a,null,p,p,m,A,.262-l,{transparent:!1,depthWrite:!0}),x=n(768,768,w=>{let L=w.createRadialGradient(384,380,40,384,380,539);L.addColorStop(0,"#fffefa"),L.addColorStop(1,"#ffcdc1"),w.fillStyle=L,w.fillRect(0,0,768,768),w.strokeStyle="#d79757",w.lineWidth=5,w.strokeRect(23,23,722,722),w.textAlign="center",w.font="bold 131px Georgia",w.fillStyle="#bf7435",w.fillText("\u2726  "+(S+1)+"  \u2726",384,246),w.font="bold 300px Georgia",w.fillText("?",384,579)}),M=s(a,x,p,p,m,A,.265-l,{transparent:!1,depthWrite:!0}),R=s(a,null,p*.88,p*.16,m,_-.039,.605-l,{alphaTest:.15});R.renderOrder=4;for(let w of[-1,1])o(a,m+w*(p*.5+.1),A+p*.5-.085,.35-l,.42);return{board:v,label:R,cover:M,start:E,i:S}}),f=0;async function g(m){var S,A;let p=++f,_=new Set(m.flatMap(v=>v.board.layers.map(x=>x.id))),E=new Map(await Promise.all([..._].map(async v=>[v,await Zr(v,!0)])));if(p===f)for(let{board:v,label:x,i:M}of d){let R=m[M];(S=v.material.map)==null||S.dispose(),v.material.map=n(1080,1080,(w,L,F)=>Fd(w,L,F,R.board,E)),(A=x.material.map)==null||A.dispose(),x.material.map=h(M,R.name),v.material.needsUpdate=x.material.needsUpdate=!0}}function y(m=fs,p=!1){let _=ia.findIndex(v=>v[0]>=m),E=ia[_<0?ia.length-1:Math.max(1,_)],S=ia[ia.indexOf(E)-1],A=hd(m,S[0],E[0]);if(p){let[v,x,M,R,w]=S.map((L,F)=>di.lerp(L,E[F],A));t.position.set(a.position.x+x,M+.14,a.position.z+R),t.setViewOffset(1920,1080,w,0,1920,1080),t.lookAt(a.position.x+x,M,a.position.z),t.updateMatrixWorld()}for(let{board:v,label:x,cover:M,start:R}of d){let w=hd(m,R,R+.39);M.visible=w<.5,v.visible=!M.visible;let L=Math.PI*w;M.rotation.y=L,v.rotation.y=L-Math.PI,v.position.z=M.position.z=.267-l+Math.sin(L)*v.geometry.parameters.width*.502,x.visible=w>.57,x.scale.setScalar(hd(m,R+.21,R+.47))}}return y(),{frame:a,displays:d,present:y,displayChampion:g,board:d[0].board}}var dd=globalThis.SR_PACK;async function Q1(i,e){if(!dd)return(await i.loadAsync("assets/models/"+e+".glb")).scene;let t=Uint8Array.fromBase64?Uint8Array.fromBase64(dd.models[e]):new Uint8Array(await(await fetch("data:application/octet-stream;base64,"+dd.models[e])).arrayBuffer()),n=new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"));return(await i.parseAsync(await new Response(n).arrayBuffer(),"")).scene}async function qm(i,e){performance.mark("showroom");let t=new Ac,n={},s=Dm,r=Promise.all([...s.map(async z=>n[z]=await Q1(t,z)),...Object.values(e.store.stock.shelves).flat().map(z=>Zr(z))]),o=362;function c(){return o=o*16807%2147483647,o/2147483647}function a(z,te,ce){let $=document.createElement("canvas");$.width=z,$.height=te;let O=$.getContext("2d");ce(O,z,te);let ie=new Eo($);return ie.colorSpace=kt,ie.anisotropy=8,ie}function l(z){let[te,ce]=Wr.environment.resolution,$=new Float32Array(te*ce*4);for(let ge=0;ge<ce;ge++)for(let we=0;we<te;we++){let Ce=we/te,k=ge/ce,_e=.16+.31*Math.abs(k-.5);k>.53&&(_e=.89),k>.44&&k<.5&&(_e=.018),k>.54&&k<.85&&Ce*7%1<.32&&(_e=3.6),k>.22&&k<.48&&Ce*11%1<.23&&(_e=1.45),(k>.68&&k<.69||k>.41&&k<.42||Ce*6%1<.025)&&(_e=5);let P=Math.sin(Ce*19);$.set([_e*(1+.21*P),_e*.91,_e*(1-.23*P),1],4*(ge*te+we))}let O=new Ki($,te,ce,Tn,sn);O.mapping=Us,O.needsUpdate=!0;let ie=new kr(z),ae=ie.fromEquirectangular(O).texture;return O.dispose(),ie.dispose(),ae}performance.mark("models-start");let u=new _c({antialias:!0,powerPreference:"high-performance"});u.setSize(1920,1080),i.prepend(u.domElement);let h=new vo,d=new Yt(66,16/9,.04,125);h.background=new Ze(Wr.background),h.environment=l(u),h.environmentIntensity=Wr.environment.intensity,performance.mark("lights");let{hemisphere:f,point:g,emissive:y}=Wr;h.add(new No(f.sky,f.ground,f.intensity));for(let{color:z,intensity:te,position:ce,target:$}of Wr.directional){let O=new Is(z,te);O.position.fromArray(ce),O.target.position.fromArray($),h.add(O,O.target)}let m=a(256,256,z=>{let te=z.createRadialGradient(128,128,0,128,128,128);te.addColorStop(0,"#67344aa8"),te.addColorStop(.6,"#71304875"),te.addColorStop(1,"#a1435900"),z.fillStyle=te,z.fillRect(0,0,256,256)});function p(z,te,ce,$,O,ie,ae,ge={}){let we=new Dt(new Ci(ce,$),new hn({map:te,transparent:!0,side:zn,depthWrite:!1,...ge}));return we.position.set(O,ie,ae),z.add(we),we}function _(z,te,ce,$,O,ie,ae=.56){let ge=p(z,m,O,ie,te,ce+.006,$,{opacity:ae});return ge.rotation.x=-Math.PI/2,ge.renderOrder=2,ge}let E=a(256,256,z=>{let te=z.createRadialGradient(128,128,0,128,128,128);te.addColorStop(0,"#fff7f3"),te.addColorStop(.23,"#ffd4dfbb"),te.addColorStop(1,"#ff9abb00"),z.fillStyle=te,z.fillRect(0,0,256,256)}),S=a(256,256,z=>{z.globalAlpha=.12,z.drawImage(E.image,0,0),z.globalAlpha=1,z.fillStyle="white",z.beginPath(),z.moveTo(128,0);for(let[te,ce]of[[256,128],[128,256],[0,128],[128,0]])z.quadraticCurveTo(128,128,te,ce);z.fill(),z.beginPath(),z.moveTo(128,0),z.bezierCurveTo(136,114,142,120,246,128),z.bezierCurveTo(142,136,136,142,128,256),z.bezierCurveTo(120,142,114,136,10,128),z.bezierCurveTo(114,120,120,114,128,0),z.fill()});function A(z,te,ce,$,O){let ie=new Tr(new Ss({map:S,depthWrite:!1,blending:Ns}));ie.position.set(te,ce,$),ie.scale.setScalar(O*.8),ie.renderOrder=10,z.add(ie)}function v(z,te,ce,$){let O=z.createLinearGradient(0,te,0,te+ce);return $.forEach((ie,ae)=>O.addColorStop(ae/($.length-1),ie)),O}function x(z,te,ce,$,O,ie,ae){z.save(),z.translate(te,ce),z.scale($,O);let ge=z.createRadialGradient(0,0,0,0,0,1);ge.addColorStop(0,ie),ge.addColorStop(1,ie+"00"),z.globalAlpha=ae,z.fillStyle=ge,z.fillRect(-1,-1,2,2),z.restore()}let M=new Map;function R(z,te){return M.has(z)||M.set(z,te()),M.get(z)}function w(z,te,ce,$){return R($+z+te,()=>a(te>3?1024:512,Math.round((te>3?1024:512)*ce/te),(O,ie,ae)=>{if(O.textAlign="center",O.textBaseline="middle",$==="price"){O.fillStyle="#963656",O.font="1000 "+ae*.536+"px Arial",O.fillText(z,ie*.613,ae*.378),O.save(),O.translate(ie*.228,ae*.33),O.scale(ae*.19,ae*.19);let Ce=O.createRadialGradient(.34,-.45,.04,0,0,1);["#fffef5","#ffdfa2","#db994e","#9a501e","#ffda8a"].forEach((k,_e)=>Ce.addColorStop([0,.4,.72,.91,1][_e],k)),O.fillStyle=Ce,O.beginPath(),O.arc(0,0,1,0,2*Math.PI),O.fill(),O.restore(),O.fillStyle="#ce6f50",O.font="900 "+ae*.213+"px Arial, Microsoft YaHei",O.fillText("\u9650\u65F6\u5178\u85CF / LIMITED",ie*.5,ae*.826);return}let ge=$==="brand",we=$==="title";if(O.font=(ge?"italic 1000 ":we?"900 ":"bold ")+ae*.775+"px "+(ge?"Arial Black, ":"")+"Arial, Microsoft YaHei",O.translate(ie/2,ae*.532),O.scale(ie*.91/O.measureText(z).width,1),ge||we){let Ce=v(O,-ae*.312,ae*.627,ge?["#bd4976","#ffc7d5","#ffc3d2","#af305c","#e7578c","#ffb6ce"]:["#98421a","#e79876","#e67972","#8e3348","#ca583e","#edaa6e"]);O.lineJoin="round",O.lineWidth=ae*.079,O.strokeStyle="#fffaf4",O.shadowColor="#7f2449",O.shadowOffsetY=ae*.06,O.shadowBlur=ae*.064,O.strokeText(z,0,0),O.shadowColor="transparent",O.fillStyle=ge?"#882948":"#994637",O.fillText(z,0,ae*.034),O.fillStyle=Ce}else O.fillStyle=$==="white"?"#fffbee":"#91395a",$==="white"&&(O.shadowColor="#aa4c5a",O.shadowBlur=9,O.shadowOffsetY=6);O.fillText(z,0,0)}))}let L={};for(let z of["ceiling","wall","niche","tuft","rug","hall","vip"]){let te=z==="hall"||z==="vip",ce=te?z==="vip"?1024:2048:1024;L[z]=a(ce,ce,($,O,ie)=>{if(te){let ae=z==="vip";$.fillStyle=ae?"#f5dcc7":"#eacfd7",$.fillRect(0,0,O,ie),x($,O*.5,ie*.5,O*.54,ie*.65,"#fffcf5",.84);for(let ge=0;ge<(ae?200:36e3);ge++){let we=c()*O,Ce=c()*ie,k=.7+6.2*c()**4;$.fillStyle=["#b59fbb","#bc7c5b","#f3a5ac","#fff","#fff7ed","#dfb16a","#a2647c"][ge%7],$.globalAlpha=.28+c()*.58,$.beginPath();for(let _e=0;_e<5;_e++){let P=_e*1.257;$.lineTo(we+k*Math.cos(P)*c(),Ce+1.39*k*Math.sin(P)*c())}$.fill()}if($.globalAlpha=1,ae){for(let ge=0;ge<340;ge++){let we=O*c(),Ce=ie*c();$.beginPath(),$.moveTo(we,Ce);for(let k=0;k<93;k++)we+=c()*6-1,Ce+=c()*10-2,$.lineTo(we,Ce);$.strokeStyle=ge%2?"#9958411c":"#ffffff62",$.lineWidth=c()*4,$.stroke()}$.translate(O/2,ie/2),$.scale(O/15.6,ie/11.5),$.rotate(.7854);for(let ge=-10;ge<=10;ge++)for(let we=-10;we<=10;we++)$.lineWidth=.009,$.strokeStyle="#d09b66",$.strokeRect(ge,we,1,1),$.fillStyle="#c88d59",$.fillRect(ge-.05,we-.05,.1,.1),(ge+we)%2===0&&($.fillStyle="#fffcf662",$.fillRect(ge,we,1,1))}else{$.translate(O/2,ie/2),$.scale(O/36,ie/24);for(let ge of[4.83,4.88,5.04])$.beginPath(),$.ellipse(0,0,ge*1.25,ge*.906,0,0,6.29),$.lineWidth=ge===4.88?.021:.011,$.strokeStyle="#cc8f6ca1",$.stroke();for(let ge=0;ge<16;ge++){let we=ge*Math.PI/8;$.save(),$.translate(6.3*Math.cos(we),4.566*Math.sin(we)),$.rotate(-we),$.beginPath();for(let Ce=0;Ce<8;Ce++){let k=Ce%2?.037:.152;$.lineTo(k*Math.cos(Ce*.7854),k*Math.sin(Ce*.7854))}$.fillStyle="#c4956f",$.fill(),$.restore()}}return}if(z==="wall"||z==="niche"){$.fillStyle=v($,0,ie,z==="wall"?["#e99fad","#fff3ee","#f2cad4","#daa4bc","#ffd8dc","#dea7bd","#b0758e"]:["#ffd6ca","#ffdfd1","#ffc0cb","#d996ae","#f3b3c3","#9c627b"]),$.fillRect(0,0,O,ie);let ae=z==="wall"?6:1;for(let ge=0;ge<ae;ge++)x($,(ge+.5)*O/ae,ie*.289,.61*O/ae,ie*.49,"#fffdf9",.68),x($,(ge+.5)*O/ae,ie*.946,.71*O/ae,ie*.42,"#ffebdd",.65);ae===1&&x($,O/2,ie*.57,O*.454,ie*.53,"#fff6ef",.82)}else if(z==="ceiling"){$.fillStyle="#dba7b0",$.fillRect(0,0,O,ie),x($,512,512,642,605,"#fff6f1",1);for(let[ae,ge]of[[365,381],[290,295],[241,232],[178,174]])$.strokeStyle="#fff9ec",$.lineWidth=8,$.shadowColor="#ffefd5",$.shadowBlur=56,$.beginPath(),$.ellipse(512,512,ae,ge,0,0,Math.PI*2),$.stroke()}else if($.fillStyle=v($,0,ie,z==="tuft"?["#84324a","#de8597","#edb0b0","#ad4c69"]:["#c87984","#f6bdb8","#e98fa2","#fdccbf","#cc7281"]),$.fillRect(0,0,O,ie),z==="tuft"){$.save(),$.translate(512,512),$.rotate(.7854);for(let ae=-10;ae<10;ae++)for(let ge=-10;ge<10;ge++){let we=ae*92,Ce=ge*92;x($,we+46,Ce+46,58,58,"#ffe3c6",.36),$.strokeStyle="#66334244",$.lineWidth=2,$.strokeRect(we,Ce,92,92),$.fillStyle="#ffdfb6",$.beginPath(),$.arc(we,Ce,5,0,7),$.fill()}$.restore()}else for(let ae=0;ae<36e4;ae++)$.fillStyle=ae%2?"#fffaf01a":"#5f26351a",$.fillRect(c()*O,c()*ie,1.6,1.6)})}let F,U=[];function q(z,te,ce){let $=z.geometry.clone();te&&$.translate(0,-.21,0).rotateX(Math.PI/2);let O=new na($,{textureWidth:te?1024:384,textureHeight:te?576:256,color:te?8553090:12037300,clipBias:12e-5,multisample:0});if(te){O.rotation.x=-Math.PI/2,O.position.y=.211;let Ce=O.material;Ce.uniforms.stone={value:L[ce]},Ce.vertexShader=`varying vec2 tile;
`+Ce.vertexShader.replace("vUv =","tile=uv; vUv ="),Ce.fragmentShader=`uniform sampler2D stone; varying vec2 tile;
`+Ce.fragmentShader.replace("gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );",`
 vec2 p=vUv.xy/vUv.w;
 vec3 f=texture2D(stone,tile).rgb;
 vec3 v=base.rgb*0.24;
 for(int j=0;j<8;j++){
 float d=float(j)*0.785;
 v+=texture2D(tDiffuse,p+vec2(cos(d)*.00083,sin(d)*.00182)).rgb*.095;
 }
 gl_FragColor=vec4(mix(f,v,0.258),1.);
 `)}else O.position.z=.012;let ie=O.onBeforeRender,ae=new Je,ge=new Je,we=-1/0;O.onBeforeRender=function(...Ce){if(Ce[2]!==d)return;let k=performance.now();if(k-we<100&&e.phase!=="podium"&&d.matrixWorld.equals(ae)&&d.projectionMatrix.equals(ge))return;we=k,ae.copy(d.matrixWorld),ge.copy(d.projectionMatrix);let _e=U.filter(P=>P.visible);_e.forEach(P=>P.visible=!1),ie.apply(this,Ce),_e.forEach(P=>P.visible=!0)},U.push(O),z.parent.add(O),O.userData.zone=te?ce:"mirror"}function X(z,te,ce,$){let O=z.material=z.material.clone(),ie=O.name,ae=ie==="floor"||ie==="marble",ge=(Hr[te]||Bs[te]).size;if(ie==="mirror"){q(z,!1);return}if(ae||["wall","niche","tuft","ceiling","rug"].includes(ie)){let we=z.geometry.attributes.position,Ce=[],k=ae||["ceiling","rug"].includes(ie);for(let P=0;P<we.count;P++){let Ke=we.getX(P),ke=we.getY(P),Be=we.getZ(P);Ce.push(Ke/ge[0]+.5,k?.5-Be/ge[2]:ke/ge[1])}z.geometry.setAttribute("uv",new Wt(Ce,2));let _e=ae?ie==="floor"?"hall":"vip":ie;z.material=new hn({map:L[_e]}),ae&&q(z,!0,_e);return}ie===y.material&&(O.emissive.set(y.color),O.emissiveIntensity=y.intensity),O.metalness>.5?(O.envMap=h.environment,O.envMapIntensity=.71,O.roughness=ie==="silver"?.062:.127,ie==="rose"&&O.color.set("#e7a07b")):(O.envMap=h.environment,O.envMapIntensity=.192),ce&&(O.color.set(ce),O.roughness=.122),ie==="crystal"&&(O.metalness=.78,O.roughness=.07,O.envMapIntensity=.84,O.emissive.set("#886353"),O.flatShading=!0),["glass","ice","lilac"].includes(ie)&&(O.color.set({glass:"#ff70ae",ice:"#56dfdc",lilac:"#a77df7"}[ie]),O.transparent=!0,O.opacity=Bs[te]?.15:.405,O.depthWrite=!1,O.roughness=.089,O.metalness=.18,O.side=vn,z.renderOrder=5,O.onBeforeCompile=we=>{we.fragmentShader=we.fragmentShader.replace("#include <opaque_fragment>",`
 float rim=pow(1.0-abs(dot(normal,normalize(vViewPosition))),2.4);
 diffuseColor.a+=rim*.47;
 outgoingLight+=rim*vec3(.96,.85,.97);
 #include <opaque_fragment>
 `)})}performance.mark("walls"),await r,performance.mark("models");let ne=z=>Bt.includes(z)?z:z==="exclusive"?"paid_corner":z.startsWith("vip")?"vip_lounge":null,Y=[],oe=[],K=Gs.groups.find(z=>z.id==="paid_corner").content.filter(z=>z.model==="@art").map(z=>z.x),ee,N;for(let z of Gs.groups){let te=ne(z.id),ce=0,$=[],O=Qo(new Rn,z);h.add(O),O.name=z.id;for(let ie of z.content){let{model:ae,x:ge,y:we,z:Ce,scale:k,yaw:_e,id:P,align:Ke,text:ke,w:Be,h:me,style:xt,tint:He}=ie,We=_e*zs;if(ae==="@ao"){_(O,ge,we,Ce,...k,1.03);continue}if(ae==="@spark"){A(O,ge,we,Ce,k);continue}if(ae==="@text"){let b=z.id==="paid_corner"?K.indexOf(ge):-1,W=b>=0&&(xt==="price"||xt==="white"&&!ke.startsWith("N \xB0")),xe=p(O,w(W?"\u2014":ke,Be,me,xt),Be,me,ge,we,Ce);if(W&&oe.push({p:xe,w:Be,h:me,style:xt,i:b}),xe.rotation.y=We,xe.renderOrder=7,ke==="08 : 12"&&(F=xe),["brand","title","white"].includes(xt)){let de=p(O,E,Be*1.27,me*2.75,ge,we,Ce-.007,{opacity:.23,blending:Ns});de.rotation.y=We,de.renderOrder=3}continue}if(ae==="@art"){let b=p(O,m,k,k,ge,we,Ce,{alphaTest:.27,depthWrite:!0,transparent:!1,side:vn});Ke==="flat"?b.rotation.set(-Math.PI/2,(ce%3-1)*.29,0,"YXZ"):b.rotation.y=We;let W=ce++,xe={p:b,x:ge,station:ie.station||te,i:W,y:we,s:k,align:Ke,rail:ie.rail,wall:ie.wallIndex,hanger:$[W]};if(Y.push(xe),Ke!=="flat"){let de=p(O,m,k,k,ge+.025,we-.046,Ce-.075,{color:7876676,opacity:.18});de.renderOrder=2,xe.q=de,Ke==="bottom"&&_(O,ge,we,Ce,k,.35,.82)}continue}let C=Qo(n[ae].clone(),ie);if(C.name=ae,O.add(C),ae==="hanger"&&$.push(C),ae==="rope"&&(ee=C),ae==="carpet"&&(N=C.getObjectByName("rug")),C.traverse(b=>{b.isMesh&&X(b,ae,He,k)}),ae==="cloud"&&(_(O,0,we+.016,Ce,6.08,2.6,1),_(O,0,we+.019,Ce+.2,5.4,2.2,1)),(ae==="column"||ae==="gift")&&_(O,ge,we,Ce,1.45,1.45,.66),ae==="spot"||ae==="jewel"){let b=new Tr(new Ss({map:E,depthWrite:!1,opacity:.36,blending:Ns}));b.scale.setScalar(ae==="spot"?1.01:k*3),b.position.set(ge,we-.06,Ce+.104),O.add(b)}}}performance.mark("displays"),n.podium_top3.traverse(z=>{z.isMesh&&X(z,"podium_top3")});let J=$m({model:n.podium_top3,scene:h,camera:d,paint:a,plane:p,shadow:_,glint:A,state:e}),{frame:fe}=J;for(let z of h.children.filter(te=>te.isGroup&&te!==fe)){if(z.name==="access")continue;let te=new Map;z.traverse($=>{if(!$.isMesh||["hanger","chandelier","medallion"].includes($.parent.name)||!$.material.isMeshStandardMaterial||$.material.transparent||$.material.name==="mirror")return;let O=$.geometry.uuid+$.material.color.getHex();te.has(O)||te.set(O,[]),te.get(O).push($)}),z.updateWorldMatrix(!0,!0);let ce=z.matrixWorld.clone().invert();for(let $ of te.values()){if($.length<2)continue;let O=new ws($[0].geometry,$[0].material,$.length);$.forEach((ie,ae)=>{O.setMatrixAt(ae,new Je().multiplyMatrices(ce,ie.matrixWorld)),ie.removeFromParent()}),z.add(O)}}let H="",pe=new Map;function I(){var $;let z=e.store.stock.shelves,te=e.player.vip+Bt.map(O=>z[O].join(",")).join("|");if(te===H)return;H=te;let ce=new Set(Object.values(z).flat());for(let[O,ie]of pe)if(!ce.has(O)){pe.delete(O),ie.dispose();for(let ae of["silhouette"])($=M.get(ae+O))==null||$.dispose(),M.delete(ae+O)}for(let O of new Set(oe.map(ie=>ie.p.material.map))){for(let[ie,ae]of M)ae===O&&M.delete(ie);O.dispose()}for(let{p:O,w:ie,h:ae,style:ge,i:we}of oe){let Ce=e.catalog.items.get(z.paid_corner[we]);if(O.visible=!!Ce,!Ce)continue;let k=Ce.name.length>5?Ce.subCategory:Ce.name;O.material.map=w(ge==="price"?String(e.commerce.price(Ce)):k,ie,ae,ge)}for(let O of Y){let{p:ie,q:ae,station:ge,i:we,s:Ce,y:k,align:_e,wall:P,hanger:Ke}=O,ke=z[ge],Be=P==null?ke[we]:ke.filter((me,xt)=>(e.catalog.items.size===28?Math.floor(xt/2):eo(e.catalog.items.get(me)))===P)[we];if(Ke&&(Ke.visible=!!Be,P==null)){let me=(6-ke.length)*Ph/2;Ke.position.x=ie.position.x=O.x+me,ae.position.x=ie.position.x+.025}Be&&O.current===Be&&ie.visible||(O.current=Be,ie.visible=!1,ae&&(ae.visible=!1),Be&&Zr(Be).then(me=>{if(O.current!==Be)return;if(!pe.has(Be)){let W=new zt(me);W.colorSpace=kt,W.needsUpdate=!0,pe.set(Be,W)}if(ie.visible=!0,ie.material.map=pe.get(Be),_e==="flat")return;let[,xt,He,We]=e.catalog.items.get(Be).thumbBounds??[0,0,256,256],C=_e==="top"?xt:xt+We,b=O.rail&&P==null?Math.min(1,.79*256/(Ce*He)):1;ie.scale.set(b,b*(ge==="mezzanine_rack"?.72:1),1),ie.position.y=k+Ce*ie.scale.y*(C/256-.5),ae&&(ae.visible=!0,ae.scale.copy(ie.scale),ae.position.y=ie.position.y-.052,ae.material.map=R("silhouette"+Be,()=>a(256,256,W=>{W.filter="blur(11px)",W.drawImage(me,32,32,192,192)})))}))}}let V="",Q=new Rs(g.color,g.intensity,g.distance,g.decay);Q.position.fromArray(g.localPosition),fe.add(Q);function ye(z,te){let ce=g.pulse;if(Q.intensity=ce.phases.includes(e.phase)?ce.mean+Math.sin(performance.now()*ce.radiansPerMs)*ce.amplitude:g.intensity,I(),F&&z!==V){let O=F.material;V&&(M.delete("brand"+V+1.49),O.map.dispose()),O.map=w(z,1.49,.36,"brand"),V=z}ee&&(ee.visible=!te);let $=d.position.z<-12?"vip":"hall";for(let O of U)O.visible=O.userData.zone===$||O.userData.zone==="mirror"&&d.position.distanceTo(O.getWorldPosition(new G))<7;u.render(h,d)}let Te=new Ps(new G,new G(0,-1,0),0,.2);function Me(z,te,ce=0){var $;return!N||te>-12?ts(z,te,ce)+.001:(Te.ray.origin.set(z,.2,te),(($=Te.intersectObject(N,!1)[0])==null?void 0:$.point.y)??.001)}return{camera:d,scene:h,renderer:u,paint:a,render:ye,shadow:_,...J,slots:Y,rope:ee,frame:fe,floorHeight:Me,avatar:n.official_avatar_pink}}async function fd(i,e,t,n){let s=await qm(i,e),{camera:r,scene:o,renderer:c}=s,a=c.domElement;await s.displayChampion(e.player.top3Looks);let l=Fm(Gs),u={x:Mc.x,y:0,z:Mc.z,angle:Mc.yaw*zs,walk:0},h=Bm(s),d=Lm(),f=Pn.map(({x:I,y:V,z:Q,yaw:ye,size:Te})=>{let Me=new Dt(new Ji(...Te));return Me.position.set(I,V+Te[1]/2,Q),Me.rotation.y=ye*Math.PI/180,Me.updateMatrixWorld(),Me}),g=s.frame,y=[new tn(new G(0,1,0),-3.9),new tn(new G(0,1,-3.9/9),-3.9/9).normalize()],m=new Ps,p=new tn(new G(0,1,0),0),_=new Set,E=()=>["lobby","vote"].includes(e.phase)&&!e.station&&!e.modal,S=0,A=.073,v,x=-1,M=[],R=0,w=0,L=new Dt(new Io(.24,.285,44),new hn({color:14174841}));L.rotation.x=-Math.PI/2,o.add(L);let F=s.paint(512,512,I=>{let V=I.createRadialGradient(256,256,0,256,256,256);for(let[Q,ye]of[[0,"#ffafb33a"],[.62,"#ffd09466"],[.76,"#ff91b2d0"],[.8,"#fffcd9"],[.819,"#ffc65d"],[.84,"#ffe9b177"],[1,"#ff779300"]])V.addColorStop(Q,ye);I.fillStyle=V,I.fillRect(0,0,512,512)}),U=new Dt(new Ci(1,1),new hn({map:F,transparent:!0,depthWrite:!1}));o.add(U),U.renderOrder=5,addEventListener("keydown",I=>{!E()||I.ctrlKey||I.altKey||I.metaKey||["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(I.code)&&(I.preventDefault(),_.add(I.code),x=-1,M=[])}),addEventListener("keyup",I=>_.delete(I.code)),addEventListener("blur",()=>{_.clear(),v=null}),a.oncontextmenu=I=>I.preventDefault();function q(I){let V=a.getBoundingClientRect();m.setFromCamera({x:2*(I.clientX-V.left)/V.width-1,y:1-2*(I.clientY-V.top)/V.height},r);let Q=m.intersectObjects(f,!1).find(Te=>!(e.player.vip&&Te.object===f[11]&&Te.point.y<3.4)),ye=m.intersectObject(g,!0).find(Te=>Te.object.isMesh&&Te.point.y>.035);if(ye&&(!Q||ye.distance<Q.distance)){let Te=ye.point.x-g.position.x;return Pn.length+(Te<-1.63?1:Te>1.63?2:0)}return Q?f.indexOf(Q.object):-1}a.onpointerdown=I=>{!E()||!I.isPrimary||![0,2].includes(I.button)||(v={id:I.pointerId,x:I.clientX,y:I.clientY,rotating:I.button===2},a.setPointerCapture(I.pointerId))},a.onpointermove=I=>{if(!(!E()||!I.isPrimary))if((v==null?void 0:v.id)===I.pointerId){let V=I.clientX-v.x,Q=I.clientY-v.y;if(!v.rotating&&Math.hypot(V,Q)<7)return;v.rotating=!0;let ye=1920/a.getBoundingClientRect().width;S-=V*ye*.004,A=di.clamp(A+Q*ye*.002,-.18,.52),v.x=I.clientX,v.y=I.clientY}else I.pointerType==="mouse"&&(a.style.cursor=q(I)>=0?"pointer":"default")},a.onlostpointercapture=a.onpointercancel=I=>{(v==null?void 0:v.id)===I.pointerId&&(v=null)},a.onpointerup=I=>{if((v==null?void 0:v.id)!==I.pointerId)return;let V=!v.rotating&&Math.hypot(I.clientX-v.x,I.clientY-v.y)<7;if(v=null,!E()||!V)return;let Q=q(I);if(x=-1,Q>=Pn.length)return n(Q-Pn.length);if(Q>=0)return Y(Q);let ye;for(let[Te,Me]of y.entries()){let z=m.ray.intersectPlane(Me,new G);if(z&&(Te===0?z.z>=8&&z.z<12:$r(z.x,z.z))){ye=z;break}}ye??(ye=m.ray.intersectPlane(p,new G)),ye&&X({x:ye.x,z:ye.z,y:ye.y})};function X(I){return M=l.route(u,I,e.player.vip),M.length&&L.position.set(I.x,s.floorHeight(I.x,I.z,I.y)+.015,I.z),!!M.length}function ne(I){let{station:V,wallIndex:Q}=Pn[I],ye=Q==null?null:e.store.stock.shelves.vip_lounge.find(Te=>eo(e.catalog.items.get(Te))===Q);t(V,ye)}function Y(I){if(M=[],l.nearbyZone(u.x,u.z,u.y)===I)return ne(I);let V=Pn[I],Q=V.yaw*zs,ye=[];for(let Te of V.id.endsWith("_bin")?[1,-1]:[1])for(let Me of[0,1.42,-1.42]){let z=Te*(V.size[2]/2+1.08),te=V.x+Me*Math.cos(Q)+z*Math.sin(Q),ce=V.z-Me*Math.sin(Q)+z*Math.cos(Q);l.nearbyZone(te,ce,V.y)===I&&l.clear(te,ce,e.player.vip,V.y)&&ye.push({x:te,z:ce,y:V.y,d:Math.hypot(te-u.x,ce-u.z)})}for(let{x:Te,z:Me,y:z}of ye.sort((te,ce)=>te.d-ce.d))if(X({x:Te,z:Me,y:z})){x=I;return}}let oe=(I,V)=>Number(_.has("Key"+I)||_.has("Arrow"+V));function K(I){let V=oe("D","Right")-oe("A","Left"),Q=oe("S","Down")-oe("W","Up"),ye=V*Math.cos(S)+Q*Math.sin(S),Te=Q*Math.cos(S)-V*Math.sin(S),Me=3.75;if(M.length){let $=I*Me;for(;$>0&&M.length;){ye=M[0].x-u.x,Te=M[0].z-u.z;let O=Math.hypot(ye,Te),ie=O?Math.min(1,$/O):1,ae=l.step(u,u.x+ye*ie,u.z+Te*ie,e.player.vip);if(!ae){M=[],x=-1;break}Object.assign(u,ae),$-=O,ie===1&&M.shift()}u.walk=M.length?Me:0,u.angle=Dh(u.angle,Math.atan2(ye,Te),1-Math.exp(-I*15)),R=w=0;return}let z=Math.hypot(ye,Te)||1;R+=(ye*Me/z-R)*(1-Math.exp(-I*16)),w+=(Te*Me/z-w)*(1-Math.exp(-I*16));let te=l.step(u,u.x+R*I,u.z,e.player.vip);te?Object.assign(u,te):R=0;let ce=l.step(u,u.x,u.z+w*I,e.player.vip);ce?Object.assign(u,ce):w=0,u.walk=Math.hypot(R,w),u.walk>.04&&(u.angle=Dh(u.angle,Math.atan2(R,w),1-Math.exp(-I*15)))}let ee=new G,N=new G,J=3.86,fe=J,H;function pe(I,V,Q){var ae;E()?K(I):(_.clear(),x=-1,M=[],u.walk=R=w=0,v=null);let ye=["podium","result"].includes(e.phase),Te=ye?66:72;if(r.fov!==Te&&(r.fov=Te,r.updateProjectionMatrix()),ye){U.visible=L.visible=!1;let ge=e.phase==="result";h(u,0,V,!0),s.present(ge?fs:Math.max(0,fs-e.end+Date.now()/1e3),!0),s.render(Q,e.player.vip);return}(ae=r.view)!=null&&ae.enabled&&(r.clearViewOffset(),s.present(),I=0);let Me=e.player.settings.firstPerson;H!==Me&&(I=0,H=Me),h(u,I,V,Me);let{x:z,z:te,y:ce}=u,$=Math.sin(S),O=Math.cos(S);if(Me)r.position.set(z,ce+1.14,te),ee.set(z-$,ce+1.14-Math.tan(A),te-O);else{let ge=J;for(let k=.7;k<=J;k+=.11){let _e=z+k*$,P=te+k*O;if(!l.clear(_e,P,!0,ce)||Math.abs(ts(_e,P,ce)-ce)>1.2){ge=Math.max(.48,k-.19);break}}fe=I?Math.min(ge,fe+(ge-fe)*(1-Math.exp(-I*6))):ge;let we=1-di.smoothstep(fe,.6,J),Ce=ce+1.09+.19*fe-.44*we;ee.set(z,Ce,te),N.set(z+$*fe,Ce+Math.tan(A)*fe+3.88*we,te+O*fe),ce<.1&&(N.z>7.82||te>=8)&&(N.y=Math.min(N.y,3.24)),N.y=Math.min(N.y,8.45),r.position.lerp(N,I&&ge===J?1-Math.exp(-I*18):1)}r.lookAt(ee),r.updateMatrixWorld(),L.visible=!!M.length;let ie=l.nearbyZone(z,te,ce);if(U.visible=ie>=0,d(l.nearby(z,te,ce)),x>=0&&!M.length){let ge=x;x=-1,ge===ie&&ne(ge)}if(ie>=0){let ge=Pn[ie];U.position.set(ge.x,ge.y+.026,ge.z),U.rotation.set(-Math.PI/2,ge.yaw*zs,0,"YXZ"),U.scale.set(ge.size[0]*1.37,ge.size[2]+1.88,1),U.material.opacity=.89+.11*Math.sin(V*4)}s.render(Q,e.player.vip)}return{frame:pe,walk:X,walkTo:Y,get moving(){return!!M.length},player:u,world:s,camera:r,nav:l,reset:()=>{v=null,u.walk=0,_.clear(),x=-1,M=[],R=w=0}}}function pd(i){let{player:e,catalog:{items:t},station:n,phase:s,store:r,ballot:o}=i,c=Bt.indexOf(n),a=re("vip",Ae("crown",46)+"<i>VIP</i>","gold vip"+(e.vip?" on":""),"\u5168\u5E97\u4E5D\u6298\u4E0E\u7559\u8D27\u7279\u6743");if(n)return`<header class="shop">
   <div class="btn topstrip">
    <div>${Ae(ua[c],50)}${Qn[c]}</div>
    <div class="remain">\u8FD8\u5269 <b>${r.stock.shelves[n].length}</b> \u4EF6</div>
    ${re("vip",Ae("crown",44)+(e.vip?"\u5DF2\u4EAB":"")+"\u5168\u5E97\u4F18\u60E0<b>10%</b>","gold discount","VIP \u7279\u6743")}
    ${re("restock",Ae("clock",43)+'<span>\u65B0\u8D27\u5230\u8D27<b data-stock></b></span><em class="btn green">'+Ae("fast",38)+"</em>","restock","\u5FEB\u8FDB\u4E0A\u65B0")}
   </div>
   <div class="wallet">${n==="paid_corner"?as(e,"bean"):""}${as(e)}${la("exit")}</div>
  </header>`;let l=s==="lobby",u=l?e.joined:o.participating||e.joined,h=(f,g,y,m=!1)=>re(f,Ae(y,44)+g+(m?"<u>1</u>":""),"entry"+(f==="album"?" pink":"")),d=r.stock.shelves.paid_corner;return`<header class="lobby">
  ${e.mode==="free"?re("servers",Ae("hanger",44)+"\u81EA\u7531\u6E38\u73A9\u6A21\u5F0F","pink"):re("round",Ae("clock",46)+(l?(e.mode==="pro"?"\u4E13\u4E1A\u7248 \xB7 ":"")+"\u4E0B\u4E00\u8F6E\u5C06\u5728 <b data-round></b> \u540E\u5F00\u59CB":"\u6295\u7968\u9009\u62E9\u4E3B\u9898\uFF01 <b data-round></b>"),"timer","\u67E5\u770B\u672C\u8F6E\u4E3B\u9898\u4E0E\u7A7F\u642D\u677F")}
  ${e.mode==="free"?"":re("join",u?l||!o.participating?"\u2713 \u5DF2\u62A5\u540D\u4E0B\u8F6E":"\u2713 \u5DF2\u62A5\u540D\u672C\u8F6E":"\u5DF2\u53D6\u6D88\u62A5\u540D",u?"green":"pink",u?"\u53D6\u6D88\u62A5\u540D":"\u62A5\u540D\u4E0B\u8F6E")}
  ${re("restock",Ae("sparkle",39)+"\u4E0A\u65B0 <b data-stock></b>","green")}
  ${a}${as(e)}${as(e,"bean")}${re("settings",Ae("gear",42),"settings","\u8BBE\u7F6E")}
 </header>
 <aside class="menu">${h("album","\u753B\u518C","album")}${h("gift","\u5956\u52B1","gift",e.lastDay!==cs())}${h("discover","\u56FE\u9274","discover")}${h("contest","\u6BD4\u8D5B","cup")}${h("servers","\u670D\u52A1\u5668","server")}${h("more","\u66F4\u591A","more")}</aside>
 <aside class="suggest">${d.length?re("open:paid_corner","\u672C\u671F\u9AD8\u5B9A\u63A8\u8350"+ha(t,d.slice(0,3))+'<em class="btn green">\u9884\u89C8 '+ft(i.commerce.price(t.get(d[0])),"bean",35)+"</em>","recommend"):""}
 ${h("shop","\u5546\u5E97","cart")}
 ${re("rank",Ae("cup",48)+"\u6392\u884C\u699C","ranking")}</aside>`}function Ym(i,e){if(i.nodeName!==e.nodeName){i.replaceWith(e);return}if(i.nodeType===3){i.data!==e.data&&(i.data=e.data);return}for(let n of[...i.attributes])e.hasAttribute(n.name)||i.removeAttribute(n.name);for(let n of e.attributes)i.getAttribute(n.name)!==n.value&&i.setAttribute(n.name,n.value);let t=[...e.childNodes];for(;i.childNodes.length>t.length;)i.lastChild.remove();t.forEach((n,s)=>{i.childNodes[s]?Ym(i.childNodes[s],n):i.append(n)})}async function eb(){var Ce;performance.mark("boot");let i=new URLSearchParams(location.search).get("shot"),e=await lf(globalThis.fetch,(Ce=globalThis.SR_PACK)==null?void 0:Ce.catalog);Od(e),performance.mark("catalog");let t=e.items,n=()=>Date.now()/1e3,s=null;if(!i)try{s=localStorage}catch{}let r=i==="live"?4988*64879:178,o=()=>(r=r*16807%2147483647)/2147483647,c=qc(s);if(i==="live"){let k=c.read();k.starter=!0,k.owned=new Set(["sp38_08_01","sp38_08_02","sp38_09_03","sp38_07_04","sp38_06_04","sp49_02_06","sp49_09_05","rr56_10"]),c.read=()=>k}let a=_f(e,c,n(),i?o:Math.random),{store:l,commerce:u,player:h}=a,d=l.stock,f={missing:0,debug:!1},g,y=!0,m="",p="",_,E=st("#view"),S=st("#overlay"),A=st("#hud"),v=st("#debug"),x=ff(h.settings),M=0,R={state:a,ui:f,modal:ee,draw:K,open:J,pay:fe,audio:x,debugBar:ye,finish:q,practice:U},w=R.editor=Wd(R),L=hf(R),F=tf(R);function U(k,_e=!1){a.ballot&&(a.sit(),a.ballot=null),a.begin(e.themes.find(P=>P.id===(k==null?void 0:k.theme))||a.lastTheme||e.themes[12]||e.themes[0],n(),!0,k==null?void 0:k.board),a.run.editing=k,a.run.contest=_e}function q(){if(a.run.practice&&a.run.board.layers.length){if(!a.run.editing&&h.album.length>=oa(h))return ee("albumFull");if(!h.passes.dye)for(let Ke of a.run.board.layers)Ke.hue=0;Te.saveLook()}let{practice:k,contest:_e,board:P}=a.run;a.submit(n()),k&&(_e&&P.layers.length?F.handlers.submitEntry(0):ee(_e?"contest":"album"))}let X=()=>d.shelves[a.station];function ne(k){let _e=Hs(Math.max(0,Math.ceil(d.next-k))),P=Math.max(0,Math.ceil(a.end-k)),Ke=_e+P;if(Ke!==m){for(let ke of A.querySelectorAll("[data-stock]"))ke.textContent=_e;for(let ke of document.querySelectorAll("#hud [data-round],#view [data-round]"))ke.textContent=Hs(P);m=Ke}return _e}let Y;function oe(){m="",ne(n()),clearInterval(Y);let k=F.dialog(a.modal)??L.dialog(a.modal)??jd(a,f);if(!k){S.firstChild&&S.replaceChildren();return}let _e=document.createElement("template");_e.innerHTML=k;let P=_e.content.firstElementChild;S.firstElementChild?Ym(S.firstElementChild,P):S.append(P);let Ke=S.querySelector("[data-count]"),ke=S.querySelector(".countdown div"),Be=S.querySelector("[data-stock]"),me=S.querySelectorAll("[data-online]"),xt=S.querySelectorAll("[data-deadline],[data-votes]");if(Ke||Be||me.length||xt.length){let He=()=>{let We=n(),C=Math.max(0,Math.ceil(a.end-We));if(Ke&&(Ke.textContent="\u56DE\u5408\u5C06\u5728 "+C+" \u79D2\u540E\u5F00\u59CB"),ke&&(ke.style.width=Math.max(0,(a.end-We)/va*100)+"%"),Be&&(Be.textContent=Hs(Math.max(0,Math.ceil(d.next-We)))),me.length){let b=Math.floor(a.session.seconds);S.querySelector("[data-elapsed]").textContent=Hs(b),S.querySelector(".hourTrack i").style.width=Math.min(100,b/36)+"%",S.querySelector(".hourTrack b").textContent=Math.min(60,Math.floor(b/60))+" / 60 \u5206\u949F";for(let W of me){let xe=W.closest("button");b>=+W.dataset.online&&!xe.classList.contains("taken")&&!xe.classList.contains("green")&&(W.textContent="\u9886\u53D6",xe.classList.add("green"))}}F.update(xt)};He(),Y=setInterval(He,1e3)}}function K(){var Ke;let k=a.station;if(!k&&a.run){p="",st("#nearby").hidden=!0,A.innerHTML="";let ke='<div class="confetti">'+Array.from({length:30},(Be,me)=>'<i style="left:'+(a.phase==="podium"?(me%2?84:1)+me*17%15:me*83%59)+"%;top:"+me*61%97+"%;font-size:"+(20+me%5*6)+"px;animation-delay:-"+me*.37+'s">\u2726</i>').join("")+"</div>";E.innerHTML=a.phase==="edit"?w.render():a.phase==="loading"?$d():a.phase==="review"?Zd(a):ke+(a.phase==="result"?Kd(a):qd()),oe();return}let _e=E.firstElementChild,P=sf(a);if(k&&k===p&&_e){let ke=document.createElement("template");ke.innerHTML=P;let Be=ke.content.firstElementChild,me=_e.querySelectorAll(".piece"),xt=_e.querySelector(".boxes,.rack")&&me.length===Be.querySelectorAll(".piece").length&&[...me].every((He,We)=>Be.querySelectorAll(".piece")[We].dataset.do===He.dataset.do);_e.className=Be.className,xt?(Be.querySelectorAll(".piece").forEach((He,We)=>{let C=He.querySelector("img").getAttribute("src"),b=me[We].querySelector("img");b.getAttribute("src")!==C&&(b.src=C),me[We].className=He.className,me[We].style.cssText=He.style.cssText}),(Ke=_e.querySelector(".tag"))==null||Ke.remove(),Be.querySelector(".tag")&&_e.append(Be.querySelector(".tag"))):_e.replaceChildren(...Be.childNodes)}else E.innerHTML=P;p=k,st("#nearby").hidden=!!k,A.innerHTML=pd(a)+(a.phase==="edit"?w.mini():""),oe()}function ee(k){a.modal=k,oe()}function N(){var k;a.selected=(k=a.station)!=null&&k.endsWith("_rack")||["vip_lounge","paid_corner"].includes(a.station)?X()[0]??null:null}function J(k,_e){var P;if(k==="vip_lounge"&&!h.vip){f.vipTarget=_e?{k,id:_e}:null,ee("vip");return}g==null||g.reset(),k&&x.fx(k==="shoes_box"?"lid":"cloth"),a.station=k,a.modal=null,N(),_e&&((P=X())!=null&&P.includes(_e))&&(a.selected=_e),K()}function fe(k,_e){let P=k();return P.error==="bean"?(f.back=a.modal,f.gap=P.missing,ee("bean"),!1):H(P,_e)}function H(k,_e){return k.error?(k.error==="cash"?(f.missing=k.missing,ee("cash")):k.error==="vip"?ee("vip"):lt("\u8BE5\u5355\u54C1\u6216\u6743\u76CA\u5DF2\u9886\u53D6"),!1):(_e==null||_e(k),!0)}function pe(k=!1){let _e=t.get(a.selected);if(!_e)return;let P=a.station;fe(()=>u.trade(P,_e,k),Ke=>{if(k)lt(Ke.held?"\u5DF2\u9501\u5355\uFF0C\u4FDD\u7559\u5230\u4E0B\u6B21\u4E0A\u65B0":"\u5DF2\u53D6\u6D88\u7559\u8D27");else{x.fx("buy"),a.session.buys++,a.phase==="edit"&&(a.run.purchased=_e.id),N();let ke="\u2212"+ft(Ke.amount,Ke.unit,37)+"\u3000"+ot(_e.name)+" \u5DF2\u5165\u6A71";if(y?_=ke:lt(ke),a.phase==="edit")return w.handlers.returnBoard()}K()})}function I(){let k=a.ballot;if(!k||a.modal!=="vote")return;let _e=k.votes.indexOf(Math.max(...k.votes));document.querySelectorAll(".theme").forEach((P,Ke)=>{P.querySelector("em").innerText=k.votes[Ke],P.querySelector(".leader").hidden=Ke!==_e,P.classList.toggle("voted",Ke===k.choice)})}a.onBoard=k=>{window.dispatchEvent(new CustomEvent("sugar:board",{detail:{theme:k,wardrobe:[...h.owned]}}))},a.onChange=k=>{if(k==="phase"){f.vipTarget=null,a.phase==="edit"&&w.reset(),M=0,a.phase==="podium"&&x.fx("cheer"),y||(g==null||g.reset(),st("#feedback").innerHTML="",st("#feedback").className="",K(),ye());return}if(!y){if(k==="vote")return I();if(k==="stock"){if(N(),lt("\u5168\u5E97\u65B0\u8D27\u5DF2\u5230"),a.phase==="edit"&&!a.station){w.refresh();return}(!a.run||a.station)&&K();return}if(k==="champion"){g==null||g.world.displayChampion(h.top3Looks);return}if(k==="start"&&(g==null||g.reset(),a.modal==="vote"))return K();A.innerHTML=pd(a),m="",k!=="finish"&&oe()}};function V(){var k;if(h.mode==="free")return ee("servers");(k=a.ballot)!=null&&k.participating?a.sit():(h.joined=!h.joined,h.joined&&!a.ballot&&(a.end=n()+_i),a.save(),K()),lt(h.joined?"\u2713 \u5DF2\u62A5\u540D\u4E0B\u8F6E":"\u5DF2\u53D6\u6D88\u62A5\u540D\uFF0C\u53EF\u7EE7\u7EED\u901B\u5E97")}function Q(k){a.modal=null,N(),K(),lt(k?"\u672C\u67DC\u65B0\u8D27\u5DF2\u5230":"\u5168\u5E97\u65B0\u8D27\u5DF2\u5230")}function ye(){v.innerHTML=new URLSearchParams(location.search).get("dev")==="1"?'<button data-do="skip">\u8DF3\u8FC7\u672C\u9636\u6BB5</button><button data-do="refresh">\u5237\u65B0\u8D27\u67B6</button>':""}let Te={...w.handlers,...L.handlers,...F.handlers,preview:()=>{f.preview=a.selected,ee("preview")},zoom:k=>{f.zoom=+k,ee("zoom")},bean:()=>{f.back=a.modal,f.gap=0,ee("bean")},rate:k=>{a.rate(+k)&&(st(".sticker").hidden=+k<4,st(".rating").innerHTML=zc(+k),x.fx("rate",+k))},emoji:k=>{xa(+k),x.fx("dye")},skipReveal:()=>{a.phase==="podium"&&a.advance(n())},nextPage:()=>a.nextPage(n()),continue:()=>a.leave(n()),skip:()=>{var k;!((k=a.run)!=null&&k.practice)&&a.phase!=="result"&&(a.end=n(),a.tick(n()))},vip:()=>{f.vipTarget=null,ee("vip")},exit:()=>a.phase==="edit"?Te.returnBoard():J(null),close:()=>{if(a.modal==="bean")return ee(f.back);if(a.modal==="slots")return ee("album");if(a.modal==="contest"&&f.eventDetail)return F.handlers.eventBack();a.modal==="vip"&&(f.vipTarget=null),ee(a.modal==="pick"&&a.ballot?"vote":null)},join:V,toggle:V,item:k=>{var _e;(_e=X())!=null&&_e.includes(k)&&(a.selected=k,x.fx(a.station==="shoes_box"?"lid":"cloth"),K())},slide:k=>{let _e=X();_e.length&&(a.selected=_e[(_e.indexOf(a.selected)+Number(k)+_e.length)%_e.length],K())},put:()=>{a.selected=null,K()},buy:()=>pe(),hold:()=>pe(!0),cash:()=>{f.missing=0,ee("cash")},exchange:k=>fe(()=>u.exchange(k),()=>{a.modal!=="shop"&&(a.modal=null),K(),lt("\u5151\u6362\u6210\u529F\u3000\u73B0\u91D1\u5DF2\u5230\u8D26")}),activate:()=>fe(()=>u.activate(),()=>{if(x.fx("buy"),f.vipTarget){let{k,id:_e}=f.vipTarget;return f.vipTarget=null,J(k,_e)}K(),lt("VIP \u5DF2\u5F00\u901A\uFF0C\u5168\u5E97\u4EAB\u53D7\u4E5D\u6298")}),global:()=>fe(()=>u.refresh(n()),()=>Q()),single:()=>fe(()=>u.refresh(n(),a.station),()=>Q(!0)),open:k=>J(k),held:k=>{let _e=h.holds.get(k);_e&&J(_e.station,k)},inspect:k=>{f.id=k,ee("inspect")},round:()=>{var k;return(k=a.ballot)!=null&&k.participating?ee("vote"):ee("servers")},board:()=>U(),vote:k=>a.choose(+k),sit:V,boost:()=>{var k;(k=a.ballot)!=null&&k.double||fe(()=>a.boost(),()=>{K(),lt("\u672C\u8F6E\u6295\u7968\u6743\u91CD\u5DF2\u7FFB\u500D")})},pick:()=>{var k;(k=a.ballot)!=null&&k.forced||(f.pick=null,ee("pick"))},select:k=>{f.pick=+k;let _e=st(".choices").scrollTop;oe(),st(".choices").scrollTop=_e},cancelPick:()=>ee("vote"),confirmPick:()=>{f.pick!=null&&fe(()=>a.pick(e.themes[f.pick]),()=>{a.modal="vote",K(),lt("\u5DF2\u94A6\u70B9\u3000"+ot(a.ballot.forced.name))})},refresh:()=>{l.refresh(n()),a.save(),Q()}};nf(E,a,Te.item),document.addEventListener("click",k=>{var ke;let _e=(ke=k.target.closest("[data-do]"))==null?void 0:ke.dataset.do;if(!_e)return;let[P,Ke]=_e.split(":");["rate","emoji","item","buy"].includes(P)||x.fx("tap"),Te[P]?Te[P](Ke):ee(P)}),addEventListener("keydown",k=>{k.key==="Escape"&&(a.modal?Te.close():a.station?Te.exit():a.phase==="edit"&&a.run.practice&&Te.done())});function Me(){let k=t.size>=82;function _e(P,Ke){d.shelves[P]=Ke.map(Gi).filter(ke=>t.has(ke))}if(_e("tops_bin",k?[6,30,32,2,36,31]:[6,2,26,3,1]),i==="lobby"&&k&&_e("tops_bin",[32,2,56,6,33]),_e("paid_corner",[19,20,23,21,22]),_e("shoes_box",k?[10,27,11,8,59,9]:[9,7,11,10,8]),_e("jewelry_case",k?[14,76,70,18,17,15]:[14,15,16,18,17,13]),k&&["lookboard","lookboard_instore","voting","podium_result"].includes(i)){let P=e.themes[12],Ke=i==="lookboard"?[[30,219,212,334],[4,219,524,318],[22,218,824,249,-6],[16,522,186,215,-13],[14,801,190,210,11],[13,505,422,194,-12],[75,506,815,196,-10],[10,805,788,235,9]]:[[16,166,213,216,-13],[3,481,254,326],[14,801,194,198,13],[4,471,551,377],[13,166,497,201,-12],[9,479,835,279,7],[75,165,804,177,-11],[10,821,757,228,11]];h.owned=new Set(Ke.map(Be=>Gi(Be[0]))),h.starter=!0,h.fresh=Object.fromEntries([...h.owned].map(Be=>[Be,!0]));let ke={bg:0,layers:Ke.map(([Be,...me])=>hs(Gi(Be),me))};if(a.begin(P,n()-15,!1,ke),i==="lookboard"&&(a.run.board.layers[7].hue=325,w.reset(7,!0)),i==="lookboard_instore"&&J("shoes_box",Gi(59)),i==="voting"||i==="podium_result"){a.run.board.bg=1,a.submit(n()),a.advance(n());let Be=i==="voting"?4:6;for(let me=0;me<Be;me++)i==="podium_result"&&a.rate([4,3,2,4,3][me]),a.nextPage(n());i==="podium_result"?a.advance(n()+6):a.rate(5)}}if(i==="shop_vip"&&(a.modal="vip"),i==="rewards_lookbook"&&(f.reward=0,a.modal="gift"),(i==="bin"||i==="vote_theme")&&(J("tops_bin",Gi(k?31:1)),i==="vote_theme")){let P=["\u521A\u521A\u5206\u624B","\u590D\u4EC7\u5973\u914D","\u5343\u79A7\u8FA3\u59B9Y2K"].map(Ke=>e.themes.find(ke=>ke.name===Ke));a.start(n(),P.every(Boolean)?P:e.themes.slice(0,3)),a.ballot.votes=[1,0,2],a.ballot.ai=a.ballot.ai.slice(3)}if(i==="jewelry"&&J("jewelry_case",z("jewelry_case",5)),i==="shoebox"&&J("shoes_box",Gi(k?59:7)),i==="paid_topup"){h.cash=35;let P=u.trade("tops_bin",t.get(z("tops_bin",0)));J("paid_corner"),H(P)}}function z(k,_e){return d.shelves[k][_e]}if(i&&i!=="live"&&Me(),i&&(d.next=n()+551),!a.run&&h.mode!=="free"&&(a.end=n()+(a.ballot?10:_i)),K(),ye(),i==="voting")for(let k=0;k<5;k++)xa(k,!0);let te=st("#loading"),ce=!a.station&&!["edit","loading","review"].includes(a.phase);y=!1,ce&&(te.innerHTML="<b>SUGAR RACK</b><span>\u672C\u671F\u4E0A\u65B0</span><section>"+Bt.map((k,_e)=>re("open:"+k,(d.shelves[k].length?Mt(t.get(d.shelves[k][0])):"")+Qn[_e])).join("")+"</section><i></i>",te.className="arrivals",await new Promise(k=>requestAnimationFrame(()=>requestAnimationFrame(k))),performance.mark("interactive"),g=await fd(st("main"),a,J,Te.zoom),g.frame(0,0,Hs(Math.ceil(d.next-n()))),st("#nearby").hidden=!!a.station||!!a.run),te.remove(),_&&lt(_),!i&&!a.player.claimed&&!a.modal&&!a.station&&!a.run&&lt("\u8F7B\u70B9\u5730\u9762\u79FB\u52A8\u3000\xB7\u3000\u6ED1\u52A8\u8F6C\u5411\u3000\xB7\u3000\u70B9\u51FB\u8D27\u67DC\u7FFB\u627E"),i&&(d.next=n()+551,!a.run&&h.mode!=="free"&&(a.end=n()+(a.ballot?10:_i)));let $=performance.now(),O=!1,ie=0,ae="",ge=0;function we(k){let _e=Math.min(.065,Math.max(0,(k-$)/1e3)),P=n();if(document.hidden||(a.session.seconds+=Math.min(1,(k-$)/1e3)),$=k,a.tick(P),a.phase==="podium"){let ke=a.end-P,Be=st(".championSpark");Be&&(Be.hidden=ke<4.94);let me=st(".confetti");me&&(me.hidden=ke>1.68)}a.phase==="review"&&k>M&&!i&&(M=k+900,xa(Math.floor(Math.random()*5)));let Ke=ne(P);if(!a.station&&!["edit","loading","review"].includes(a.phase))if(g){let ke=[a.phase,h.settings.firstPerson,h.vip,d.poolMode].join("/");(!a.modal||ae!==ke||k-ge>500)&&(ie+=_e,g.frame(_e,ie,Ke),ae=ke,ge=k)}else O||(O=!0,st("#nearby").hidden=!0,fd(st("main"),a,J,Te.zoom).then(ke=>{g=ke,st("#nearby").hidden=!!a.station||!!a.run,g.frame(0,0,Ke)}));requestAnimationFrame(we)}window.sugarRack={state:a,get lobby(){return g},open:J,audio:x,enterBoard:Te.board,setChampion:a.champion},performance.mark("lobby-ready"),window.ready=!0,requestAnimationFrame(we)}eb().catch(i=>{if(console.error(i),!st("#loading"))return lt("\u7ACB\u4F53\u5C55\u5385\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00");st("#loading").className="",st("#loading").innerText="\u52A0\u8F7D\u672A\u5B8C\u6210\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u8D44\u6E90\u540E\u91CD\u65B0\u6253\u5F00\u3002"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
