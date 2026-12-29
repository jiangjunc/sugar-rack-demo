(()=>{var In={classic:{name:"\u7ECF\u5178",online:8,seconds:240,limit:15,rate:1,icon:"crown",desc:"4 \u5206\u949F\u4E3B\u9898\u642D\u914D\uFF0C\u5B8C\u6210\u540E\u4E92\u8BC4 1 \u81F3 5 \u661F\uFF0C\u8D62\u53D6\u65F6\u5C1A\u73B0\u91D1\u3002"},pro:{name:"\u4E13\u4E1A\u7248",online:7152,seconds:360,limit:20,rate:1.5,icon:"cup",desc:"6 \u5206\u949F\u642D\u914D\u56DE\u5408\uFF0C1.5\xD7 \u73B0\u91D1\u5956\u52B1\uFF0C\u6BCF\u5957\u9020\u578B\u6700\u591A 20 \u4EF6\u3002"},free:{name:"\u81EA\u7531\u6E38\u73A9",online:1376,seconds:1/0,limit:15,rate:1,icon:"hanger",desc:"\u65E0\u56DE\u5408\u3001\u65E0\u5012\u8BA1\u65F6\uFF0C\u968F\u5FC3\u901B\u5E97\u6DD8\u8D27\uFF0C\u5728\u753B\u518C\u4E2D\u521B\u4F5C\u9020\u578B\u3002"}},yi=i=>1+Math.floor(i.xp/250),Ic=i=>i.passes.large?30:In[i.mode].limit,sa=i=>5+(i.vip?5:0)+(i.slots||0),ra=100;var $e=(i,e="none",t="2.5")=>'<path d="'+i+'" fill="'+e+'" stroke-width="'+t+'"/>',Ct=(i,e,t,n="none",s=2.5)=>'<circle cx="'+i+'" cy="'+e+'" r="'+t+'" fill="'+n+'" stroke-width="'+s+'"/>',bt=(i,e,t,n,s,r)=>'<rect x="'+i+'" y="'+e+'" width="'+t+'" height="'+n+'" rx="'+s+'" fill="'+r+'"/>',n0=i=>'<g transform="translate(48 0) scale(-1 1)">'+i+"</g>",Xt="#ffcb67",At="#fff8e8",en="#ffadb9",Wn="#df768a",Td="#99bdd8",cs="#542d25",i0=$e("M24 12l3 8 9 1-7 6 2 9-7-5-8 5 2-9-7-6 9-1Z",At,1.8),Ad=$e("M20 5 5 19l15 11v-7c14-1 18 10 4 12-8 0-7 8 0 8 23 0 27-30-4-29Z",At),s0=$e("M14 22V14a10 10 0 0 1 20 0v8h-6v-8a4 4 0 0 0-8 0v8Z",Xt),Ed=bt(19,6,21,20,4,Wn)+bt(12,13,21,20,4,en)+bt(5,20,21,20,4,At)+$e("m33 31 1 5m4-6 4 4m-5 5 5 2","none",2.2),Rd=i=>(i?bt(6,3,36,15,5,Xt)+bt(10,6,28,10,3,"#833838")+Ct(15,18,6,At)+Ct(32,18,6,At):$e("M4 22v-6q0-10 10-10h20q10 0 10 10v6Z","#ed9171"))+bt(4,21,40,21,4,"#c9644a")+bt(9,i?20:7,6,34,2,Xt)+bt(33,i?20:7,6,34,2,Xt)+bt(3,20,42,6,2,Xt)+bt(18,20,12,13,3,At)+Ct(24,26,2,cs),r0=$e("M18 13c0-10 15-9 13 0-1 5-7 3-7 10","none",3)+$e("M22 20 4 34q-4 6 4 6h32q8 0 4-6L26 20Z M13 34h22L24 26Z",At),o0=$e("M13 23C12 1 35 1 35 23h-5c-1-16-11-16-12 0Z",Xt)+$e("M10 21q13 6 28 0l6 14q1 8-7 8H11q-8 0-7-8Z",Wn)+Ct(13,23,3,Xt)+Ct(35,23,3,Xt),a0=Ct(24,24,21,"#ebb356")+Ct(24,22,19,"#ffdf7a")+Ct(24,22,15,"#ffca4a",1.4)+i0,lb=Ct(24,24,11,"#bee886"),l0=$e("M24 42C-13 17 10-5 24 12 38-5 61 17 24 42Z",At,3),c0=bt(7,18,34,24,4,en)+bt(4,14,40,9,3,Wn)+$e("M20 14h8v28h-8z",Xt)+$e("M24 14C-1 13 14-7 24 14c10-21 25-1 0 0Z",Xt),u0={cash:'<g transform="rotate(-11 24 24)"><rect x="4" y="13" width="40" height="26" rx="4" fill="#66b678"/><rect x="4" y="9" width="40" height="25" rx="4" fill="#a2e593"/><path d="M9 18q4 0 4-4h22q0 4 4 4v7q-4 0-4 4H13q0-4-4-4Z" fill="#72c87c" stroke-width="1.6"/><circle cx="24" cy="21.5" r="8" fill="#fff1aa"/><path d="M26 18h-3a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-4m3-10v12" stroke-width="1.6"/></g>',crown:'<path d="M5 15l12 7 7-15 7 15 12-7-5 21H10Z" fill="#ffcc53"/><path d="m24 19 5 7-5 6-5-6z" fill="#ff859c"/><rect x="9" y="34" width="30" height="6" rx="3" fill="#ffe29a"/><g fill="#fff1b8"><circle cx="5" cy="13" r="3"/><circle cx="43" cy="13" r="3"/><circle cx="24" cy="6" r="3"/></g>',sparkle:'<path d="M5 24A17 17 0 0 1 34 12m8 12A17 17 0 0 1 13 36M34 5v8h-8m-13 30v-8h8" stroke-width="3.4"/><path d="M24 12q1 10 12 12-11 2-12 12-2-10-12-12 10-2 12-12Z" fill="#ffdf71"/>',jump:'<path d="M4 19h21V9l19 15-19 15V29H4Z" fill="#fff2c1"/>',album:'<rect x="7" y="5" width="34" height="39" rx="5" fill="#ffe9b6"/><rect x="7" y="4" width="34" height="36" rx="5" fill="#ffabc0"/><path d="M13 5v34"/><path d="m28 10 3 8 8 1-6 6 1 8-7-4-7 4 2-8-6-6 8-1Z" fill="#fff4c9" stroke-width="2"/><path d="M4 14h6M4 29h6" stroke-width="4"/>',discover:'<path d="m29 31 12 12" stroke-width="9"/><path d="m29 31 12 12" stroke="#ff9ba4" stroke-width="4.5"/><circle cx="20" cy="20" r="16" fill="#ffd477"/><circle cx="20" cy="20" r="12" fill="#b8e6fa" stroke-width="2"/><path d="M20 11q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9Z" fill="white" stroke-width="1.6"/>',more:["#ffabb2","#ffd678","#b6df9f","#c7baf3"].map((i,e)=>'<rect x="'+(5+21*(e%2))+'" y="'+(5+21*(e>>1))+'" width="17" height="17" rx="6" fill="'+i+'"/>').join(""),cart:'<path d="M10 11h35l-5 19H15Z" fill="#ffaabe"/><path d="M3 5h6l7 30h24M21 17l1 7m7-7v7m8-7-1 7"/><circle cx="19" cy="40" r="4" fill="#ffe486"/><circle cx="36" cy="40" r="4" fill="#ffe486"/>',cup:'<path d="M13 10H3q0 16 14 16m18-16h10q0 16-14 16M21 26h6v13h-6z" fill="#ffda77"/><path d="M10 5h28q-1 26-14 26T10 5Z" fill="#ffce5e"/><path d="m24 9 2 5 6 1-4 4 1 6-5-3-5 3 1-6-4-4 6-1Z" fill="#fff4cc" stroke-width="1.6"/><rect x="12" y="37" width="24" height="7" rx="3" fill="#efa286"/>',fast:$e("M5 8l18 14V8l19 16-19 16V26L5 40Z",At,3),arrow:$e("M5 19h19V8Q24 3 29 7L45 22Q47 24 45 26L29 41Q24 45 24 40V29H5Q2 29 2 24T5 19Z",At,3),close:$e("M9 16Q2 9 11 5Q15 3 19 8L24 14 31 7Q37 1 43 9Q46 13 40 19L34 24 41 31Q47 37 39 43Q34 46 29 40L24 34 17 41Q11 47 5 39Q2 34 8 29L14 24Z",At,3),undo:Ad,redo:n0(Ad),plane:$e("M3 18 45 4 30 42l-9-12-8 6-1-11Z",en)+$e("M3 18 45 4 12 25Z",At)+$e("M12 25 45 4 21 30l-8 6Z","#dea0a3"),info:Ct(24,24,20,At,3.2)+Ct(24,14,2.9,cs,1)+bt(21.5,21,5,14,1.7,cs),clock:$e("m13 38-3 6m25-6 3 6M24 9V4m-4 0h8","none",3)+Ct(11,11,7,en)+Ct(37,11,7,en)+Ct(24,25,17,en)+Ct(24,25,13.4,At,1.5)+$e("M24 16v9l-4 5m11-12 1-1m-16 1-1-1m9 18v1m9-11h1m-20 0h1"),token:$e("M24 3 43 14v20L24 45 5 34V14Z","#abdc72",3)+$e("M24 13 34 19v11l-10 6-10-6V19Z","#527033"),back:Ed,front:'<g transform="translate(0 48) scale(1 -1)">'+Ed+"</g>",flip:$e("M17 11 3 24l14 13v-8h4V19h-4Z M31 11l14 13-14 13v-8h-4V19h4Z",At)+$e("M24 3v8m0 3v5m0 10v5m0 3v8","none",2),lock:s0+bt(8,20,32,23,5,Xt)+Ct(24,29,3,cs)+$e("M24 30v6","none",4),unlock:$e("M14 22V14a10 10 0 0 1 20 0l-5 1a5 5 0 0 0-10-1v8Z",Xt)+bt(8,20,32,23,5,Xt)+Ct(24,30,3,cs),trash:$e("m11 13 2 28q11 4 22 0l2-28Z",en)+$e("M18 20v15m6-15v15m6-15v15")+bt(18,4,12,7,2,Wn)+bt(7,10,34,6,2,Wn),scale:'<g stroke-dasharray="2 4">'+bt(9,9,30,30,1,"none")+"</g>"+[9,39].map(i=>[9,39].map(e=>Ct(i,e,4,"#f8e9c3",2)).join("")).join("")+$e("M16 32 32 16m-9 0h9v9m-16-2v9h9"),hanger:r0,bag:o0,heart:l0,chest:Rd(!1),chestOpen:Rd(!0),server:[5,19,33].map((i,e)=>bt(4,i,40,11,4,[en,At,Xt][e])+Ct(12,i+5,1.6,cs)+$e("M24 "+(i+5)+"h12")).join(""),eye:$e("M2 24Q24 -5 46 24Q24 53 2 24Z",At)+Ct(24,24,10,Xt)+Ct(24,24,4,cs),coin:a0,gift:c0,tee:$e("m9 4 5 1q0 23 20 0l5-1 1 14-5 12v12H13V30L8 18Z",en)+$e("M24 33C8 24 20 19 24 24c4-5 16 0 0 9Z",Wn,1.5),skirt:$e("M14 10h20l11 27q-21 9-42 0Z",Wn)+$e("m18 14-7 25m12-25-3 28m8-28 2 28m2-28 6 25","none",1.5)+bt(13,7,22,7,2,en),pants:$e("M13 4h22l4 39H26l-2-25-2 25H9Z",Td)+$e("M13 10h22m-20 2-4 26m21-26 4 26m-12-27v5","none",1.6),dress:$e("M11 4q13 5 26 0l-4 15q-2 4 2 8l6 14q-17 5-34 0l6-14q4-4 2-8Z",At)+$e("m15 15 18-6m-18 9 15-3m-16 9 18-2m-21 9q10 3 21 0m-21 5 23 1","none",1.6),coat:$e("M4 17 16 5h16l12 12 1 21-8 1-4-16 2 19H13l2-19-4 16-8-1Z","#f7ddcb")+$e("M17 5 24 19l7-14m-16 7 9 9 9-9m-9 9v21m3-12h5m-16 0h5","none",1.9),heel:$e("M2 36c0-5 6-7 12-8l22-21q12 3 6 16l-2 17h-4l-1-15q-7 0-12 14H4Z",Wn)+$e("M13 28 36 7 22 28Z",At,1.7),ring:Ct(15,23,13,Xt)+Ct(15,23,8,At,1.8)+Ct(31,28,13,Xt)+Ct(31,28,8,At,1.8)+$e("m11 7 5-5 5 5-5 5Zm17 4 6-5 5 5-5 6Z",At,1.8),glasses:$e("M3 17q9-4 18 0h6q9-4 18 0l-6 14q-7 9-12-2l-2-6h-2l-3 6q-6 11-12 2Z","#7c525d")+$e("M8 19h7m16 0h7","none",2).replace('fill="none"','style="stroke:white" fill="none"'),lip:'<g transform="rotate(15 24 24)">'+$e("M17 20V9q0-6 14-7v18Z",Wn)+bt(15,17,18,15,2,Xt)+bt(14,29,20,14,2,Wn)+$e("M17 14h14m-16 9h18")+"</g>",board:bt(6,6,36,38,5,"#efa18f")+bt(10,9,28,31,3,At)+bt(16,3,16,9,3,en)+$e("M15 19h18m-18 5h10m-10 6h6")+$e("M32 41c-17-10-6-19 0-12 6-7 17 2 0 12Z",Wn),shop:bt(6,15,36,28,3,At)+bt(12,27,9,16,2,Td)+bt(27,27,10,9,2,en)+$e("M3 16 9 5h30l6 11v3q-5 8-10 0-6 8-11 0-6 8-11 0-5 8-10 0Z",en)+$e("M16 5 13 19q6 8 11 0V5Zm15 0 4 14q5 8 10 0L38 5",At,1.8),wardrobe:bt(6,7,36,35,4,en)+bt(10,11,28,27,3,At)+$e("M24 11v27m-5-14v4m10-4v4M11 42v3m26-3v3M14 7q10-9 20 0",Xt,3),sound:$e("M5 16h8L26 6v36L13 32H5Z",en)+$e("M32 17q6 7 0 14M37 11q12 13 0 26","none",3.5),mute:$e("M5 16h8L26 6v36L13 32H5Z",en)+$e("m32 18 11 12m0-12L32 30","none",3),gear:$e("M20 3h8l2 5 5 2 5-1 4 7-4 4v7l4 4-4 7-6-1-4 3-2 5h-8l-2-5-5-3-5 1-4-7 4-4v-7l-4-4 4-7 5 1 5-2Z",At)+Ct(24,24,7,en),plus:$e("M24 8v32M8 24h32","none",6),cross:$e("M10 10l28 28m-28 0 28-28","none",6)};function Re(i,e=38){return i==="bean"?`<span role="img" aria-label="\u91D1\u8C46" class="goldBean" style="--diameter:${e}px;width:${e}px;height:${e}px;background:
    radial-gradient(ellipse 21% 14% at 65% 23%,#fff 4%,#fffef0cb 33%,transparent 92%),
    radial-gradient(ellipse 18% 35% at 15% 40%,#fff4cfb8,transparent 70%),
    radial-gradient(ellipse 36% 15% at 45% 87%,#ffdc83b5,transparent),
    radial-gradient(circle at 61% 36%,#fff9da 2%,#ffe1a1 26%,#e7b267 48%,#b36a2c 64%,#f8c86f 73%,#884214 83%)"></span>`:i==="wheel"?'<span class="wheel" style="width:'+e+"px;height:"+e+'px"></span>':'<svg aria-hidden="true" width="'+e+'" height="'+e+'" viewBox="0 0 48 48" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5">'+u0[i]+"</svg>"}var rt=i=>document.querySelector(i),zt=i=>i.toLocaleString("en-US"),Ws=i=>Math.floor(i/60)+":"+String(i%60).padStart(2,"0"),at=i=>String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),ae=(i,e,t="",n="")=>`<button class="btn ${t}" data-do="${i}" ${n?'title="'+at(n)+'"':""}>${e}</button>`,oa=i=>ae(i,Re("close",49),"cross","\u5173\u95ED"),pt=(i,e="cash",t=44)=>Re(e==="cash"?"cash":"bean",t)+"<b>"+zt(i)+"</b>",aa=(i,e=!1)=>"./"+(e?i.file:i.thumb),Mt=(i,e=!1)=>`<img loading="lazy" decoding="async" src="${at(aa(i,e))}" alt="${at(i.name)}" draggable="false">`,ti=["\u4E0A\u8863\u6302\u67B6","\u5916\u5957\u6302\u67B6","\u8FDE\u8863\u88D9\u67B6","\u4E0B\u88C5\u6302\u67B6","\u4E0A\u88C5\u6DD8\u8D27\u7BB1","\u4E0B\u88C5\u6DD8\u8D27\u7BB1","\u7F8E\u5986\u955C\u53F0\u67DC","\u978B\u5C65\u4E13\u67DC","\u5305\u9970\u914D\u9970\u67DC","\u9AD8\u5B9A\u9650\u5B9A\u6A71\u7A97","\u6F6E\u6D41\u7CBE\u9009\u67DC","VIP \u5C0A\u4EAB\u533A"],la=["tee","hanger","dress","skirt","tee","skirt","sparkle","heel","ring","bean","hanger","crown"],Cd=i=>at(i.badge||i.subCategory||"\u6BCF\u5929");function ca(i,e){return'<div class="collage">'+e.map(t=>Mt(i.get(t))).join("")+"</div>"}function ct(i){let e=rt("#feedback");e.innerHTML=i,e.className="toast",clearTimeout(ct.timer),ct.timer=setTimeout(()=>{e.className="",e.innerHTML=""},3600)}function us(i,e="cash"){return e==="bean"?ae("bean",pt(i.bean,"bean",44)+" \u91D1\u8C46","balance beanBalance","\u6F14\u793A\u53EF\u8BD5\u8D2D"):ae(e,pt(i[e],e,48)+'<em class="btn green">'+Re("plus",29)+"</em>","balance","\u65F6\u5C1A\u73B0\u91D1")}var Xs=[[500,6,"\u7279\u60E0"],[1100,12,"+10%"],[2500,25,"+20%"],[4800,45,"+28%"],[8500,68,"+50%"]],$t={vip:60,pick:8,double:6,global:6,station:3,extend:6,slots:12};function Id(i,e,t){let n=i,s=c=>Math.round(c.price*(n.vip?.9:1));function r(c,a,l="bean",u){return!u||!["bean","cash"].includes(l)||!Number.isSafeInteger(c)||c<0?{error:"invalid"}:n[l]<c?{error:l,missing:c-n[l]}:(n[l]-=c,a(),t(),{amount:c,unit:l,goodsId:u,currency:l==="bean"?"GOLD_BEAN":"CASH"})}function o(c,a,l=!1){var d;let u=a==null?void 0:a.id;return!((d=e.stock.shelves[c])!=null&&d.includes(u))||n.owned.has(u)?{error:"unavailable"}:(a.vipOnly||c==="vip_lounge"||l)&&!n.vip?{error:"vip"}:l?(n.holds.has(u)?n.holds.delete(u):n.holds.set(u,{station:c,until:e.stock.versions[c]+1}),t(),{held:n.holds.has(u)}):r(s(a),()=>{n.owned.add(u),n.fresh[u]=!0,e.remove(c,u)},a.priceType,"garment."+u)}return{price:s,trade:o,spend:r,exchange:c=>r(Xs[c][1],()=>n.cash+=Xs[c][0],"bean","cash."+c),activate:()=>n.vip?{error:"unavailable"}:r($t.vip,()=>n.vip=!0,"bean","vip"),refresh:(c,a)=>r(a?$t.station:$t.global,()=>e.refresh(c,a),"bean","refresh."+(a||"all"))}}var vi={large:["30 \u683C\u5927\u7A7F\u642D\u677F",28,"\u753B\u677F\u5BB9\u91CF\u63D0\u5347\u81F3 30 \u4EF6","board"],double:["2x \u73B0\u91D1\u52A0\u6210",48,"\u6BCF\u8F6E\u7ED3\u7B97\u73B0\u91D1\u7FFB\u500D","cash"],lucky:["\u5E78\u8FD0\u6DD8\u8D27",22,"\u7A00\u6709\u4E0E\u53F2\u8BD7\u51FA\u73B0\u6982\u7387\u7FFB\u500D","sparkle"],dye:["\u67D3\u8272\u5957\u88C5",18,"\u6C38\u4E45\u4FDD\u7559\u8BD5\u67D3\u6548\u679C","wheel"],choose:["\u6C38\u4E45\u94A6\u70B9\u4E3B\u9898\u5238\u5305",32,"\u6BCF\u8F6E\u514D\u8D39\u94A6\u70B9\u4E00\u6B21","crown"]},$s=["\u5976\u6CB9\u4E9A\u9EBB","\u7C89\u767D\u857E\u4E1D\u683C\u7EB9","\u8584\u8377\u679C\u51BB\u683C","\u6A31\u82B1\u6C34\u6CE2\u7EB9","\u6CD5\u5F0F\u590D\u53E4\u90AE\u7968\u7EB8","\u4E0B\u5317\u6CFD\u80F6\u7247\u725B\u76AE\u7EB8","\u6697\u591C\u661F\u6CB3\u4E1D\u7ED2","VIP \u7C89\u91D1\u661F\u66DC\u7F0E\u9762"],hs=[0,0,0,0,12,15,19,25],Pc=[["\u73AB\u7470","\u{1F339}",0,10],["\u5E94\u63F4\u68D2","\u{1F4AB}",80,80],["\u8537\u8587\u8DD1\u8F66","\u{1F3CE}\uFE0F",8,1280],["\u661F\u613F\u6469\u5929\u8F6E","\u{1F3A1}",18,3580],["\u9650\u5B9A\u82B1\u793C\u76D2","\u{1F49D}",25,5200]],Lc=[100,150,200,250,300,400,1e3],Nc=[["\u6DD8\u8D27 3 \u4EF6","buys",3,150],["\u5B8C\u6210 1 \u8F6E\u53C2\u8D5B","rounds",1,200],["\u6295\u7968 5 \u6B21","votes",5,125]],ua=[50,50,75,75,100,100,150,150,200,200,250,600].map((i,e)=>[(e+1)*5,i]),Pd={SUGAR2026:520,THRIFT888:888},Dc=[10,30,80,180,480];function ds(i=new Date){return Math.floor(Date.UTC(i.getFullYear(),i.getMonth(),i.getDate())/864e5)}function Uc(i,e=ds()){return e===i.lastDay?i.streak-1:e===i.lastDay+1?i.streak%7:0}function Ld(i,e,t){for(let n of t)e.has(n)&&!i.owned.has(n)&&(i.owned.add(n),i.fresh[n]=!0,i.holds.delete(n))}function Nd(i,e,t=ds()){let{player:n,session:s,catalog:{items:r}}=i,o=0;if(e==="daily"&&t!==n.lastDay){let c=Uc(n,t);n.lastDay=t,n.streak=c+1,o=Lc[c]}else if(e==="vip"&&n.vip&&n.vipDay!==t)n.vipDay=t,o=750;else if(e==="group"&&!n.group)n.group=!0,o=250;else if(e.startsWith("task")&&!s.taken[e]){let[,c,a,l]=Nc[+e.slice(4)];s[c]>=a&&(s.taken[e]=!0,o=l)}else if(e.startsWith("time")&&!s.taken[e]){let[c,a]=ua[+e.slice(4)];s.seconds>=c*60&&(s.taken[e]=!0,o=a)}else if(e.startsWith("goal")&&!n.redeemed[e]){let c=+e.slice(4);Dc.includes(c)&&n.owned.size>=c&&(n.redeemed[e]=!0,o=c*10)}else Object.hasOwn(Pd,e)&&!n.redeemed[e]&&(n.redeemed[e]=!0,o=Pd[e]);return o&&(n.cash+=o,i.save()),o}var Ys=new Map,Oc=new Map;function Ud(i){Ys.clear();for(let e of i.allGarments){let[t,n,s,r]=e.thumbBounds??[0,0,256,256];Ys.set(e.id,{g:e,l:t,t:n,w:s,h:r,m:Math.max(s,r)})}}async function Dd(i,e){let t=new Image;if(t.decoding="async",location.protocol==="file:"){let n=document.createElement("script");try{t.src=await new Promise((s,r)=>{n.receive=s,n.onerror=()=>r(new Error("\u7EB9\u7406\u52A0\u8F7D\u5931\u8D25 "+i.id)),n.src="./offline/webgl/"+i.id+".js",document.head.append(n)})}finally{n.remove()}}else t.src=aa(i,e);return await t.decode(),t}var qs=new Map;function Zr(i,e=!1){let{g:t}=Ys.get(i);return e&&location.protocol!=="file:"?Dd(t,!0):(qs.has(i)||(qs.size>=108&&qs.delete(qs.keys().next().value),qs.set(i,Dd(t))),qs.get(i))}function ha(i){if(Oc.has(i))return Oc.get(i);let e=document.createElement("canvas");e.width=e.height=1e3;let t=e.getContext("2d"),n=93,s=()=>(n=n*16807%2147483647)/2147483647,r=t.createLinearGradient(0,0,1e3,800),o=[["#fffaf4","#f9eee3"],["#fff9f7","#fff2ed"],["#ecfff8","#d2f2ea"],["#ffe7ee","#fff5ef","#ffcdd9"],["#f9ecda","#ede1c8"],["#f2ce9b","#d4a476"],["#201d45","#583563","#272449"],["#f49fa7","#ffe6c3","#ffcbc8","#fff6de","#f49ca8","#ffdec6"]][i];if(o.forEach((a,l)=>r.addColorStop(l/(o.length-1),a)),t.fillStyle=r,t.fillRect(0,0,1e3,1e3),i===0||i===4||i===5){for(let a=0;a<1e3;a+=4)t.fillStyle="#86503b08",t.fillRect(a,0,1,1e3),t.fillStyle="#ffffff49",t.fillRect(0,a,1e3,1);for(let a=0;a<22500;a++)t.fillStyle="#8847270b",t.fillRect(s()*1e3,s()*1e3,s()*5,1)}if(i===1||i===2){t.fillStyle=i===1?"#ef8ba734":"#52cdb323";for(let a=0;a<1e3;a+=100)t.fillRect(a+25,0,50,1e3),t.fillRect(0,a+25,1e3,50);t.strokeStyle="#ffffffc9",t.lineWidth=3,t.setLineDash([7,6]);for(let a=0;a<=1e3;a+=100)t.strokeRect(a-6,0,12,1e3),t.strokeRect(0,a-6,1e3,12);t.setLineDash([])}if(i===3){for(let a=-100;a<1100;a+=28)t.beginPath(),t.moveTo(0,a),t.bezierCurveTo(300,a+150,600,a-150,1e3,a),t.lineWidth=9,t.strokeStyle="#ffffff65",t.stroke();for(let a=0;a<72;a++){t.save(),t.translate(s()*1e3,s()*1e3),t.rotate(s()*6);for(let l=0;l<5;l++)t.rotate(Math.PI*.4),t.fillStyle=a%2?"#fffdf8c9":"#ed90a54a",t.beginPath(),t.ellipse(0,-10,6,11,0,0,7),t.fill();t.restore()}}if(i===4){t.textAlign="center",t.font="italic 25px Georgia",t.strokeStyle=t.fillStyle="#92593845";for(let a=0;a<5;a++)for(let l=0;l<5;l++)t.save(),t.translate(a*200+100,l*200+100),t.rotate(s()-.5),t.setLineDash([4,4]),t.lineWidth=5,t.strokeRect(-62,-68,124,136),t.setLineDash([]),t.lineWidth=2,t.strokeRect(-54,-60,108,120),t.font="54px Georgia",t.fillText("\u269C",0,7),t.font="italic 23px Georgia",t.fillText("Paris",0,42),t.restore()}if(i===5){for(let a of[0,944]){t.fillStyle="#47251d",t.fillRect(0,a,1e3,56);for(let l=10;l<1e3;l+=45)t.fillStyle="#f7d5a3",t.fillRect(l,a+14,24,28)}t.fillStyle="#693519",t.font="bold 24px monospace",t.fillText("SHIMOKITAZAWA   35 mm   \u25B8  08",27,94)}if(i>=6)for(let a=0;a<295;a++)t.fillStyle=s()>.5?"#fffdf9c4":"#ffe19fb0",t.font=`${s()**4*42+7}px Georgia`,t.fillText("\u2726",s()*1e3,s()*1e3);if((i===1||i===7||i===6)&&(t.lineWidth=3,t.strokeStyle=i===1?"#ffffffe0":"#ffe1a1",t.strokeRect(24,24,952,952),t.setLineDash([4,8]),t.strokeRect(31,31,938,938),t.setLineDash([]),i===1))for(let a=0;a<4;a++){for(let l=0;l<1e3;l+=40)t.beginPath(),t.arc(l,6,20,0,Math.PI),t.stroke();t.translate(1e3,0),t.rotate(Math.PI/2)}let c={canvas:e,url:e.toDataURL("image/webp",.94)};return Oc.set(i,c),c}function Od(i,e,t,n,s){i.save(),i.drawImage(ha(n.bg).canvas,0,0,e,t),i.translate(0,(t-e)/2),i.scale(e/1e3,e/1e3),i.beginPath(),i.rect(0,0,1e3,1e3),i.clip();for(let r of n.layers){let o=Ys.get(r.id);if(!o)continue;let c=s.get(r.id);if(!(c!=null&&c.naturalWidth))continue;let{l:a,t:l,w:u,h:d,m:h}=o,f=r.s/h;i.save(),i.translate(r.x,r.y),i.rotate(r.r*Math.PI/180),i.scale(r.flip?-1:1,1),i.filter=`hue-rotate(${r.hue}deg) drop-shadow(1px 6px 5px #47263244)`,i.drawImage(c,(-a-u/2)*f,(-l-d/2)*f,256*f,256*f),i.restore()}i.restore()}function da(i){let{w:e,h:t,m:n}=Ys.get(i.id);return[e*i.s/n,t*i.s/n]}function Kr(i){let[e,t]=da(i);return`left:${i.x/10}%;top:${i.y/10}%;width:${e/10}%;height:${t/10}%;rotate:${i.r}deg;--hue:${i.hue}deg;--flip:${i.flip?-1:1}`}function Pn(i,e=!1,t=!1){return`<div class="flat ${e?"editable":""}" style="background-image:url(${ha(i.bg).url})">${i.layers.map((n,s)=>{let r=Ys.get(n.id);if(!r)return"";let{g:o,l:c,t:a,w:l,h:u}=r;return`<div class="layer ${n.locked?"fixed":""}" data-layer="${s}" style="--order:${s};${Kr(n)}"><div><img loading="${t||e?"eager":"lazy"}" decoding="async" draggable="false" alt="${at(o.name)}" src="${at(aa(o,e||t))}" style="width:${25600/l}%;height:${25600/u}%;left:${-100*c/l}%;top:${-100*a/u}%"></div></div>`}).join("")}</div>`}var fs=["\u6211","\u6843\u6843\u9171","Rin","\u5C0F\u718A\u8F6F\u7CD6","Miu","\u96FE\u5C9B\u84DD"],jr=["\u{1F353}","\u{1F351}","\u{1F337}","\u{1F9F8}","\u{1F352}","\u{1F98B}"],Bd={tops:[500,255,350],outerwear:[500,250,380],skirts:[500,585,368],pants:[500,664,500],dresses:[500,410,577],shoes:[494,859,230,5],bags:[804,616,235,11],jewelry:[178,413,220,-12],extras:[201,169,220,-9],beauty:[811,259,187,14]};function ps(i,[e,t,n,s=0]){return{id:i,x:e,y:t,s:n,r:s,hue:0,flip:!1,locked:!1}}function kd(i,e){let t=ps(i.id,Bd[i.category]||[500,500,310]);if(e.some(n=>Math.hypot(t.x-n.x,t.y-n.y)<90)&&["extras","beauty","jewelry","bags"].includes(i.category)){let n=[[170,798],[819,805],[825,171],[160,211]].find(([s,r])=>e.every(o=>Math.hypot(s-o.x,r-o.y)>215));n&&([t.x,t.y]=n)}for(let n=0;n<30&&e.some(s=>Math.hypot(t.x-s.x,t.y-s.y)<90);n++)t.x=180+n*167%630,t.y=170+n*297%660;return t}var h0=(i,e)=>[i.color,...i.styles].filter(t=>{var n;return(n=e.tags)==null?void 0:n.includes(t)});function zd(i,e){return h0(i,e).length+(e.previewIds.includes(i.id)?.85:0)}function Gd({garments:i},e,t=Math.random){let n=new Map;return fs.slice(1).map((s,r)=>{let o=[],c=r===1||r===3,a=r===2&&i.some(u=>u.category==="pants"),l=(u,d)=>{var g;let f=i.filter(p=>u.includes(p.category)&&!o.some(y=>y.id===p.id)).map(p=>({g:p,value:Math.min(3.2,zd(p,e))+t()*1.55-(n.get(p.id)||0)*1.3+(o.some(y=>y.color===p.color)?.6:0)}));f.sort((p,y)=>y.value-p.value);let m=(g=f[0])==null?void 0:g.g;if(!m)return;n.set(m.id,(n.get(m.id)||0)+1);let _=ps(m.id,d||Bd[m.category]);_.color=m.color,r%2&&(_.x=1e3-_.x,_.r*=-1),o.push(_)};return c?l(["dresses"],[500,401,510]):(l(["tops","outerwear"],a?[491,202,292]:[500,232,351]),l(a?["pants"]:["skirts"],a?[494,604,488]:[500,562,369])),l(["shoes"],a?[181,797,225,-9]:[500,846,235,5]),l(["bags"],[823,596,224,10]),l(["jewelry"],[165,463,206,-12]),l(["extras"],[174,176,214,-10]),l(["beauty","extras"],[836,223,191,14]),!a&&r%2===0&&l(["beauty","jewelry"],[181,775,213,-10]),{name:s,board:{layers:o,bg:[1,7,2,6,3][r]}}})}var Fd={red:0,pink:337,blue:213,green:151,yellow:48,brown:29,purple:272};function d0(i,e,t){let n=new Map(i.layers.map(u=>[u.id,u])),s=[...n.keys()].map(u=>e.get(u)).filter(Boolean);if(!s.length)return{match:0,harmony:0,variety:0,score:1};let r=s.reduce((u,d)=>u+Math.min(1.4,zd(d,t)),0),o=Math.min(1,r/Math.max(4,s.length*.86)),c=Math.min(1,new Set(s.map(u=>u.category)).size/6),a=s.filter(u=>u.color in Fd).map(u=>(Fd[u.color]+n.get(u.id).hue+360)%360),l=a.length?Math.max(...a.map(u=>a.reduce((d,h)=>{let f=Math.abs((h-u+540)%360-180);return d+(f<55?1:f>150?.83:.35)},0)))/a.length:1;return{match:o,harmony:l,variety:c,score:Math.min(5,1+1.95*o+1.35*c+.7*l)}}function Vd(i,e,t,n,s,r){return i.map(({name:o,board:c},a)=>{let{match:l,score:u}=d0(c,t,n),d=Array.from({length:5},(h,f)=>a&&f===0?e[a]??3:Math.max(1,Math.min(5,Math.round(u+[-.56,.2,-.18,.56,0][f])))).reduce((h,f)=>h+f);return{name:o,board:c,i:a,score:u,stars:d,themeBonus:Math.round(20*l),starBonus:d*20}}).sort((o,c)=>c.stars-o.stars||c.themeBonus-o.themeBonus||c.score-o.score).map((o,c)=>{var m;let a=[180,120,75,40,20,10][c],l=80+o.themeBonus+o.starBonus+a,u=l+(o.i?0:r),d=Math.round(u*((((m=In[s.mode])==null?void 0:m.rate)??1)-1)),h=!o.i&&s.vip?Math.round((u+d)*.25):0,f=!o.i&&s.passes.double?u+d+h:0;return{...o,cash:l,rankBonus:a,modeBonus:d,vip:h,extra:f,total:u+d+h+f}})}var f0=["all","tops","skirts","pants","dresses","outerwear","shoes","bags","jewelry","extras","beauty"],p0="\u5168\u90E8 \u4E0A\u88C5 \u534A\u88D9 \u88E4\u88C5 \u8FDE\u8863\u88D9 \u5916\u5957 \u978B\u5C65 \u5305\u888B \u73E0\u5B9D \u914D\u9970 \u7F8E\u5986".split(" "),m0="hanger tee skirt pants dress coat heel bag ring glasses lip".split(" "),g0={pink:"#f776a5",red:"#bf1939",yellow:"#f6c25b",green:"#77c6a4",blue:"#71ade3",purple:"#b990eb",silver:"#babccf",brown:"#a56841",white:"#fff",black:"#292339",orange:"#f69146",beige:"#eddaba",gold:"#d6a136",gray:"#8b8c96",navy:"#23356a"},fa=i=>({\u957F\u9774:"\u9774\u5B50",\u677F\u978B:"\u8FD0\u52A8"})[i.subCategory]||i.subCategory,Hi=(i,e,t)=>Math.max(e,Math.min(t,i)),Fc=i=>ae("info",at(i.name)+Re("info",39),"pink themePill"),Bc=()=>`<div class="btn gold clockPill">${Re("clock",45)}<b data-round></b></div>`;function pa(i){return`<div class="swatch" style="background-image:url(${ha(i).url})"></div>`}function Hd(i){let{state:e,draw:t,modal:n,open:s,pay:r,audio:o}=i,{player:c,catalog:{allItems:a}}=e,l=-1,u=!1,d="all",h="",f="",m=!1,_=!0,g=[],p=[],y,E,T=()=>e.run.board,v=()=>T().layers[l],b=()=>!c.passes.dye&&T().layers.some(B=>B.hue),x=()=>structuredClone({board:T(),index:l});function S(B){JSON.stringify(B.board)!==JSON.stringify(T())&&(g.push(B),p=[])}function I(B,U){if(!B.length)return;U.push(x());let J=B.pop();e.run.board=J.board,l=J.index,u=!1,y=E=null,L()}function A(B){let U=x();B(),S(U),L()}function L(B=!1){var Ae;let U=rt(".closet"),J=B?0:(U==null?void 0:U.scrollTop)||0,ge=((Ae=rt(".subtypes"))==null?void 0:Ae.scrollLeft)||0;t(),rt(".closet")&&(rt(".closet").scrollTop=J),rt(".subtypes")&&(rt(".subtypes").scrollLeft=ge)}function O(B=-1,U=!1){l=B,u=U,y=E=null,g=[],p=[],d="all",h=f="",m=!1,_=!0}function N(){let B=v();if(!B)return"";let[U,J]=da(B),ge=B.r*Math.PI/180,Ae=(Math.abs(Math.cos(ge))*J+Math.abs(Math.sin(ge))*U)/2,ye=B.y-Ae-109;ye<8&&(ye=Math.min(888,B.y+Ae+42));let ke=Hi(B.x-298,10,394),De=["back","front","flip",B.locked?"unlock":"lock","trash","wheel"],Ce=["\u540E\u65B9","\u524D\u65B9","\u6C34\u5E73\u7FFB\u8F6C",B.locked?"\u89E3\u9501":"\u9501\u5B9A","\u5220\u9664","\u67D3\u8272\u8F6E\u76D8"];return`<div class="selection ${B.locked?"locked":""}" style="${Kr(B)}"><button class="handle" title="${B.locked?"\u5DF2\u9501\u5B9A":"\u62D6\u52A8\u7F29\u653E\u4E0E\u65CB\u8F6C"}">${Re(B.locked?"lock":"scale",43)}</button></div>
    <div class="toolbox" style="left:${ke/10}%;top:${ye/10}%">${De.map((je,W)=>ae("tool:"+W,Re(je,43)+`<span>${Ce[W]}</span>`,W===4?"pink":W===5&&u?"gold":"",Ce[W])).join("")}</div>
    ${u?`<div class="palette" style="left:${Hi(ke+236,10,631)/10}%;top:${(ye>203?ye-190:ye+108)/10}%"><div>${Re("wheel",32)} \u67D3\u8272\u8BD5\u7528 ${ae("tint:0","\u8FD8\u539F")}</div><div>${[325,35,73,142,188,232,280].map(je=>`<button title="\u8BD5\u67D3" data-do="tint:${je}" style="background:hsl(${(je+340)%360} 84% 74%)"></button>`).join("")}</div><input aria-label="\u8272\u76F8" type="range" min="0" max="359" value="${B.hue}" id="hue"></div>`:""}`}function z(B){let U=c.owned.has(B.id),J=c.fresh[B.id]||B.isNew&&!c.seen[B.id];return`<div class="ward ${U?"owned":"sale"}">
   <button title="${at(B.name)}" data-do="wear:${B.id}">${Mt(B)}
    <span>${U?at(B.badge==="\u6BCF\u5929"?"\u65E5\u5E38":B.badge||(B.rarity==="rare"?"\u590D\u53E4":"\u65E5\u5E38")):"\u5728\u5546\u5E97\u91CC"}</span>
    ${U?J?"<i>NEW</i>":"":`<em>${pt(e.commerce.price(B),B.priceType,30)}</em>`}</button>
   <button class="fav" title="\u6536\u85CF" data-do="fav:${B.id}">${c.favorites[B.id]?"\u2665":"\u2661"}</button></div>`}function K(){let B=Object.values(e.store.stock.shelves).flat().filter(U=>!c.owned.has(U)).sort((U,J)=>Number(a.get(U).paidCorner)-Number(a.get(J).paidCorner));return[...new Set([...c.owned,...B])].map(U=>a.get(U)).filter(Boolean)}function q(){let{practice:B}=e.run,U=T(),J=K();h&&!J.some(De=>De.category===d&&fa(De)===h)&&(h="");let ge=J.filter(De=>(d==="all"||d===De.category)&&(!h||fa(De)===h)&&(!f||f===De.color)&&(!m||c.favorites[De.id])),Ae=f0.map((De,Ce)=>ae("cat:"+De,Re(m0[Ce],42)+p0[Ce]+(J.some(je=>(Ce===0||je.category===De)&&(c.fresh[je.id]||je.isNew&&!c.seen[je.id]))?"<u></u>":""),d===De?"pink":"")).join(""),ye=d==="all"?[]:["",...new Set(K().filter(De=>De.category===d).map(fa))],ke=Ic(c);return`<article class="editor">
  <header>${ae("undo",Re("undo",46),"","\u64A4\u9500")}${ae("redo",Re("redo",46),"","\u91CD\u505A")}
   ${Fc(e.lastTheme)}${B?'<div class="btn gold">\u81EA\u7531\u642D\u914D</div>':Bc()+ae("extend",pt($t.extend,"bean",36)+" +1 \u5206\u949F","green","\u6D88\u8017 6 \u91D1\u8C46\u52A0\u65F6 60 \u79D2")}
   ${ae("shop",Re("shop",40),"shopMenu","\u65D7\u8230\u5546\u5E97")}${ae("done",Re("plane",46)+(B?"\u4FDD\u5B58\u9020\u578B":"\u5B8C\u6210"),"green done")}</header>
  <div class="studio"><div class="mat">${Pn(U,!0)}<div class="artTools">${N()}</div></div>
   <button class="counter" ${c.passes.large?"disabled":'data-do="capacity" title="\u6269\u5145\u81F3 30 \u683C"'}>${U.layers.length} / ${ke}${c.passes.large?"":" \uFF0B"}</button>
   <div id="trial" ${b()?"":"hidden"}>${ae("pass:dye","\u67D3\u8272\u8BD5\u7528\u4E2D \xB7 "+pt(vi.dye[1],"bean",30)+" \u89E3\u9501\u4FDD\u7559","pink")}</div></div>
  <nav>${Ae}${ae("cat:bg",Re("board",40)+"\u80CC\u666F",d==="bg"?"pink":"")}</nav>
  <section class="wardrobe">${d==="bg"?`<div class="bgGrid">${$s.map((De,Ce)=>ae("bg:"+Ce,pa(Ce)+De+(!Ce||!hs[Ce]||c.vip||c.passes["bg"+Ce]?Ce===U.bg?" \u2713":"":pt(hs[Ce],"bean",31)),Ce===U.bg?"pink":"")).join("")}</div>`:`<div class="filters"><div class="subtypes">${ye.length?ye.map((De,Ce)=>ae("sub:"+Ce,at(De||"\u5168\u90E8"),De===h?"pink":"")).join(""):Re("wardrobe",36)+" \u6211\u7684\u8863\u6A71 \xB7 "+c.owned.size}</div>${ae("favOnly",m?"\u2665":"\u2661",m?"pink":"","\u53EA\u770B\u6536\u85CF")}${ae("colors","<i></i> \u989C\u8272",f?"pink":"")}</div>
  <div class="closet">${ge.map(z).join("")||"<p>\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u5355\u54C1</p>"}</div>
  ${_&&!c.passes.dye?`<div class="promo">${Re("wheel",52)}<div>\u67D3\u8272\u5957\u88C5<small>\u70B9\u51FB\u5355\u54C1\u540E\u70B9\u67D3\u8272\u514D\u8D39\u8BD5\u7528</small></div>${ae("pass:dye",pt(vi.dye[1],"bean",38),"green")}${ae("dismiss",Re("close",27),"cross")}</div>`:""}`}</section></article>`}function Y(){return`<div class="mini"><div>\u4F60\u7684\u9020\u578B ${e.run.practice?"\u81EA\u7531\u642D\u914D":"<b data-round></b>"}</div>${Pn(T())}${ae("returnBoard",Re("undo",32)+"\u8FD4\u56DE\u67E5\u770B","green")}</div>`}function oe(){rt(".artTools").innerHTML=N(),rt("#trial").hidden=!b()}function $(B){if(T().layers.length>=Ic(c)){c.passes.large?ct("\u753B\u677F\u5DF2\u6EE1\uFF0C\u8BF7\u5148\u79FB\u9664\u4E00\u4EF6"):(i.ui.pendingLayer=B.id,n("capacity"));return}c.seen[B.id]=!0,c.fresh[B.id]=!1,e.save(),u=!1,A(()=>{l=T().layers.push(kd(B,T().layers))-1})}function ie(B){let U=v(),J=T().layers;if(U){if(B==="5"){u=!u,oe();return}u=!1,A(()=>{if(B==="4"&&(J.splice(l,1),l=-1),B==="3"&&(U.locked=!U.locked),B==="2"&&(U.flip=!U.flip),B==="0"||B==="1"){let ge=Hi(l+(B==="0"?-1:1),0,J.length-1);J.splice(ge,0,J.splice(l,1)[0]),l=ge}})}}function F(B){e.modal=null,A(()=>T().bg=B)}function ee(){h=f="",m=!1,d="all"}let xe={capacity:()=>{i.ui.pendingLayer=null,n("capacity")},undo:()=>I(g,p),redo:()=>I(p,g),tool:ie,cat:B=>{d=B,h="",L(!0)},sub:B=>{h=["",...new Set(K().filter(U=>U.category===d).map(fa))][B],L(!0)},fav:B=>{c.favorites[B]=!c.favorites[B],e.save(),L()},favOnly:()=>{m=!m,L(!0)},color:B=>{f=B||"",e.modal=null,L(!0)},dismiss:()=>{_=!1,L()},bg:B=>{let U=+B;U<4||c.vip||c.passes["bg"+B]?F(U):(i.ui.background=U,n("unlockBg"))},tint:B=>{o.fx("dye"),A(()=>v().hue=+B)},wear:B=>{let U=a.get(B);if(c.owned.has(B))$(U);else{let J=Object.keys(c.stock.shelves).find(ge=>c.stock.shelves[ge].includes(B));J&&(u=!1,s(J,B))}},returnBoard:()=>{let B=a.get(e.run.purchased);e.run.purchased=null,ee(),s(null),B&&$(B)},done:()=>{b()?n("trial"):i.finish()},strip:()=>i.finish(),extend:()=>r(()=>e.commerce.spend($t.extend,()=>e.end+=60,"bean","round.extend"),()=>{t(),ct("\u5DF2\u5EF6\u957F 1 \u5206\u949F")})};function V(B){let U=rt(".editable").getBoundingClientRect();return[(B.clientX-U.left)*1e3/U.width,(B.clientY-U.top)*1e3/U.width]}document.addEventListener("pointerdown",B=>{var ye;if(B.button||!B.target.closest(".mat")||B.target.closest(".toolbox,.palette")||y)return;let U=B.target.closest(".handle");U||(l=+(((ye=B.target.closest("[data-layer]"))==null?void 0:ye.dataset.layer)??-1)),u=!1,oe();let J=v();if(!J||J.locked)return;let[ge,Ae]=V(B);y={x:ge,y:Ae,id:B.pointerId,handle:!!U,prev:x(),a:J},rt(".mat").setPointerCapture(B.pointerId)}),document.addEventListener("pointermove",B=>{if(!y||B.pointerId!==y.id||!rt(".editable"))return;let{a:U,prev:J,handle:ge}=y,[Ae,ye]=V(B),ke=J.board.layers[l];if(ge){let te=y.x-U.x,de=y.y-U.y;U.r=ke.r+(Math.atan2(ye-U.y,Ae-U.x)-Math.atan2(de,te))*180/Math.PI,U.s=Hi(ke.s*Math.hypot(Ae-U.x,ye-U.y)/Math.hypot(te,de),66,850)}else U.x=Hi(ke.x+Ae-y.x,22,978),U.y=Hi(ke.y+ye-y.y,22,978);let[De,Ce]=da(U),je=Math.abs(Math.sin(U.r*Math.PI/180)),W=Math.abs(Math.cos(U.r*Math.PI/180)),ue=(De*W+Ce*je)/2,ve=(Ce*W+De*je)/2,Z=Math.min(1,468/Math.max(ue,ve));U.s*=Z,U.x=Hi(U.x,32+Z*ue,968-Z*ue),U.y=Hi(U.y,32+Z*ve,968-Z*ve),rt(`[data-layer="${l}"]`).style.cssText=Kr(U),rt(".selection").style.cssText=Kr(U),rt(".toolbox").hidden=!0});function me(B){!y||B.pointerId!==y.id||(rt(".editable")&&(S(y.prev),oe()),y=null)}for(let B of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(B,me);return document.addEventListener("input",B=>{B.target.id==="hue"&&(E??(E=x()),v().hue=+B.target.value,rt(`[data-layer="${l}"]`).style.setProperty("--hue",v().hue+"deg"),rt("#trial").hidden=!b())}),document.addEventListener("change",B=>{B.target.id==="hue"&&E&&(S(E),E=null,o.fx("dye"))}),{render:q,mini:Y,handlers:xe,reset:O,refresh:L,changeBg:F,add:$,colors:()=>ae("color","\u5168\u90E8")+Object.entries(g0).map(([B,U])=>ae("color:"+B,`<i style="background:${U}"></i>`,B===f?"pink":"",B)).join("")}}var Wd=["\u{1F60D}","\u{1F525}","\u{1F389}","\u{1F451}","\u2728"];function Xd(){return'<div class="voteLoad"><section><svg viewBox="0 0 140 140" width="166" height="166"><g stroke="#86384c" stroke-width="5" stroke-linejoin="round" fill="#ff8fac"><rect x="25" y="65" width="90" height="62" rx="10"/><rect x="17" y="54" width="106" height="22" rx="7" fill="#ffcfd5"/><path d="M34 64H106M57 64L36 29 78 6 104 47 74 64" fill="#fff8e0"/><path d="M56 37L70 40 76 22" fill="none"/></g><text x="70" y="115" text-anchor="middle" fill="#fff2d6" font-size="39">\u2665</text></svg><h2>\u6B63\u5728\u52A0\u8F7D\u9020\u578B...</h2><div><i></i></div></section></div>'}function $d(){return'<div class="championSpark">\u7ED3\u679C\u51FA\u6765\u4E86\uFF01</div>'+ae("skipReveal","\u8DF3\u8FC7\u63ED\u6653","skipReveal")}var x0='<svg width="98" height="98" viewBox="0 0 100 100"><path d="M44 10 Q50 -1 56 10 L66 31 89 34 Q101 36 92 46 L76 62 80 85 Q82 97 70 91 L50 81 30 91 Q18 97 20 85 L24 62 8 46 Q-1 36 11 34 L34 31Z" stroke-linejoin="round" stroke-width="4"/><path d="M39 36L49 15 M17 43L28 41" stroke="#fffce5" stroke-linecap="round" stroke-width="6"/></svg>';function qd(i,e,t,n){let s=i.lookbookIds.map(a=>e.lookbookMap.get(a)).filter(Boolean),r=s.find(a=>!n.has(a.id))??s[0],o=i.keywords.slice(0,3).map(a=>"<b>"+at(a)+"</b>").join(""),c=r?Mt(r,!0):ca(e.allItems,i.previewIds);return r&&n.add(r.id),`<div class="cover"><strong>LOOK\u30000${t+1}</strong>${c}</div><div class="keywords">${o}</div>`}function kc(i){return Array.from({length:5},(e,t)=>ae("rate:"+(t+1),x0,t<i?"lit":"",t+1+" \u661F")).join("")}function ma(i,e=!1){let t=document.querySelector(".air");if(t)for(let n=0;n<6;n++){let s=document.createElement("i");s.textContent=n?["\u2727","\u2665","\u2726"][n%3]:Wd[i],s.style.cssText=`left:${(e?(i*39+15)%78:Math.random()*68)+(n?Math.cos(n*2)*13:0)}%;font-size:${n?14+n*3:68}px;--wind:${Math.random()*120-60}px;animation-delay:${n*.095}s`,e?(s.style.bottom=i*18+5+(n?Math.sin(n*2)*6:0)+"%",s.style.animation="none"):s.onanimationend=()=>s.remove(),t.append(s)}}function Yd(i){let e=i.run,{page:t}=e,n=e.entries[t];return`<article class="review">
  <svg width="0" height="0"><defs><linearGradient id="stargold" x2="0" y2="1"><stop stop-color="#fffba2"/><stop offset=".5" stop-color="#ffdc4e"/><stop offset="1" stop-color="#ff9c25"/></linearGradient></defs></svg>
  <header><div class="btn">\u67E5\u770B\u7B2C <b>${t||e.entries.length}</b> \u9875\uFF0C\u5171 ${e.entries.length} \u9875</div>${Fc(i.lastTheme)}${Bc()}</header>
  <div class="ratingCard">${Pn(n.board,!1,!0)}
  <div class="btn pink sticker" hidden>${Re("heart",39)}\u8D85\u7EDD\uFF01</div></div>
  <section class="author">${jr[t]}\u3000${at(n.name)}${!t&&i.player.vip?" \xB7 VIP":""}</section>
  ${t?ae("cheer",Re("gift",44)+" \u9001\u793C\u7269","pink cheerButton"):""}
  <div class="tipCard"><h3>${Re("board",50)} \u5982\u4F55\u6295\u7968</h3>
  <div>\u2B50 \u6BCF\u9897\u661F\u90FD\u9001\u7ED9\u4F5C\u8005\u73B0\u91D1</div><div>${Re("cash",39)} \u6BCF\u6B21\u89C2\u770B\u83B7\u5F97 +25 \u73B0\u91D1</div><div>${Re("clock",39)} \u672A\u70B9\u51FB\u9ED8\u8BA4 3 \u9897\u661F</div></div>
  <div class="rating">${t?kc(e.ratings[t]??3):'<strong class="selfLook">\u8FD9\u662F\u4F60\u7684\u9020\u578B\uFF01\u4E0D\u80FD\u7ED9\u81EA\u5DF1\u6295\u7968</strong>'}</div>
  <div class="reactions">${Wd.map((s,r)=>ae("emoji:"+r,s,"",s)).join("")}</div><div class="air"></div>
  <div class="prizeNote">\u89C2\u770B\u5956\u52B1\u3000+ ${pt(e.watch)}</div>
  ${ae("nextPage",(t?"\u4E0B\u4E00\u9875":"\u67E5\u770B\u7ED3\u679C")+Re("arrow",40),"green nextPage")}
 </article>`}function Zd(i){let{rows:e,me:t,watch:n,saved:s,levelBonus:r,payout:o}=i.run,c=i.player,a=(l,u)=>`<div>${l}<b>+${zt(u)}</b></div>`;return`<div class="viewWinners">${[1,0,2].map(l=>ae("zoom:"+l,["\u51A0\u519B","\u4E9A\u519B","\u5B63\u519B"][l]+" \xB7 "+at(e[l].name),l?"":"gold")).join("")}</div><div class="result"><div class="resultHead">${Re("cup",55)} ${at(i.lastTheme.name)}</div>
 <div class="resultsList"><div><span>\u540D\u6B21</span><span>\u9020\u578B\u5E08</span><span>\u603B\u661F\u6570</span><span>\u83B7\u5F97\u73B0\u91D1</span></div>${e.map(({i:l,stars:u,cash:d},h)=>`<div class="${l?"":"myRow"}"><span>${["\u{1F947}","\u{1F948}","\u{1F949}"][h]||h+1}</span><span>${jr[l]}\u3000${fs[l]}${!l&&c.vip?" \xB7 VIP":""}</span><span>\u2B50 ${u}</span><span>${pt(d,"cash",33)}</span></div>`).join("")}</div>
 <div class="breakdown">${t?`
  <strong>\u57FA\u7840\u8D5B\u7EE9 <b>+${t.cash}</b></strong>
  <div class="scoreParts">\u53C2\u8D5B +80\u3000\u4E3B\u9898 +${t.themeBonus}\u3000\u661F\u7EA7 +${t.starBonus}\u3000\u540D\u6B21 +${t.rankBonus}</div>
  <strong>\u4E2A\u4EBA\u8865\u8D34 <b>+${o-t.cash}</b></strong>
  <section>${a("\u89C2\u770B\u6295\u7968",n)}${t.modeBonus?a("\u4E13\u4E1A\u7248 +50%",t.modeBonus):""}${t.vip?a("VIP +25%",t.vip):""}${t.extra?a("2x \u73B0\u91D1\u52A0\u6210",t.extra):""}${r?a("\u5347\u7EA7\u5956\u52B1",r):""}</section><div class="earnedXP">\u672C\u8F6E\u7ECF\u9A8C +50</div>`:"\u672C\u8F6E\u672A\u53C2\u8D5B"}</div>
 <div class="totalPrize">\u5B9E\u5F97\u73B0\u91D1\u3000+ ${pt(o??0,"cash",57)}</div>
 <div class="endActions">${t&&c.joined?ae("saveLook",Re("album",38)+(s?"\u5DF2\u4FDD\u5B58":"\u4FDD\u5B58\u81F3\u753B\u518C"),"pink"):""}${ae("continue","\u7EE7\u7EED\u6DD8\u8D27","green")}</div></div>`}function wt(i,e,t=""){return`<div class="veil ${t}"><section class="frame" role="dialog" aria-label="${at(i||"\u6D3B\u52A8\u5927\u5385")}">${i?"<h1>"+at(i)+"</h1>":""}${oa("close")}<div class="inside">${e}</div></section></div>`}function _0({player:i,ballot:e,catalog:t}){let n=new Set,s=e.votes.indexOf(Math.max(...e.votes));return wt("\u6295\u7968\u9009\u62E9\u4E3B\u9898\uFF01",`<div class="cards">${e.choices.map((r,o)=>ae("vote:"+o,qd(r,t,o,n)+`<span>${at(r.name)}</span>
  <em>${e.votes[o]}</em><i class="leader" ${s!==o?"hidden":""}>${Re("crown",69)}</i>`,"theme"+(e.choice===o?" voted":""),r.hint)).join("")}</div>
  <div class="controls">
   <div class="countdown"><div></div><b data-count></b></div>
   ${ae("pick",e.forced?"\u5DF2\u94A6\u70B9":i.passes.choose?"\u94A6\u70B9\u4E3B\u9898":"\u94A6\u70B9\u4E3B\u9898 \xB7 8 \u91D1\u8C46","pink","\u6D88\u8017 "+(i.passes.choose?0:$t.pick)+" \u91D1\u8C46\u81EA\u9009\u4E3B\u9898")}
   ${ae("sit","\u53D6\u6D88\u62A5\u540D")}
   ${ae("boost",e.double?"\u5DF2\u5F00\u542F 2x \u6295\u7968":"2x \u6295\u7968 \xB7 6 \u91D1\u8C46","gold","\u6D88\u8017 "+$t.double+" \u91D1\u8C46")}
  </div>`,"voting")}function ga(i){let e=[1,2,3,5,7][i];return`<div class="stack">${Array.from({length:e},(t,n)=>`<i style="--x:${n%2?-21:14}px;--y:${Math.floor(n/2)*21}px;--r:${n%2?11:-13}deg">${Re("cash",100)}</i>`).join("")}<span>\u2726</span><span>\u2726</span></div>`}function Kd(i,e){let{player:t,modal:n,catalog:{allItems:s,themes:r},station:o}=i,c=(l,u,d)=>ae(l,u+"\u3000"+pt(d,"bean",36),"green"),a=(l,u)=>'<div class="grid">'+l.map(d=>ae(u+":"+d.id,Mt(d)+"<small>"+at(d.name)+"</small>")).join("")+"</div>";switch(n){case"vote":return _0(i);case"pick":return wt("\u94A6\u70B9\u4E3B\u9898",`<div class="summary">${pt(t.passes.choose?0:$t.pick,"bean")}\u3000\u81EA\u9009\u4E00\u4E2A\u4E3B\u9898\u3000<b data-count></b></div><div class="choices">${r.map((l,u)=>ae("select:"+u,at(l.name),e.pick===u?"pink":"",l.hint)).join("")}</div>${ae("cancelPick","\u8FD4\u56DE\u6295\u7968")} ${ae("confirmPick",e.pick==null?"\u8BF7\u5148\u9009\u62E9\u4E3B\u9898":"\u94A6\u70B9\u300C"+at(r[e.pick].name)+"\u300D","green")}`,"choose");case"cash":return wt(e.missing?"\u8D44\u91D1\u4E0D\u8DB3\uFF1F":"\u73B0\u91D1\u5151\u6362",`<div class="short">${e.missing?"\u4F60\u8FD8\u5DEE "+pt(e.missing)+" \u4E2A\uFF01":"\u5F53\u524D\u73B0\u91D1\u3000"+pt(t.cash)}<div>${pt(t.bean,"bean",39)}</div></div>
 <div class="packs">${Xs.map(([l,u,d],h)=>ae("exchange:"+h,`<em class="btn ${h?"pink":"gold"}">${d}</em>${ga(h)}<b>${zt(l)}</b><span class="btn green">${pt(u,"bean",41)}</span>`,"pack")).join("")}</div>`,"topup");case"restock":return wt("\u8D27\u67DC\u4E0A\u65B0",`<div class="summary">${Re("clock",53)}\u8DDD\u79BB\u5168\u5E97\u4E0A\u65B0 <b data-stock></b></div>
 <p>\u5168\u5E97\u4E0A\u65B0\u4F1A\u91CD\u65B0\u5F00\u59CB 10 \u5206\u949F\u5012\u8BA1\u65F6\u3002</p>${o?c("single","\u53EA\u5237\u65B0\u672C\u67DC",$t.station):""} ${c("global","\u5168\u5E97\u4E0A\u65B0",$t.global)}`);case"preview":return wt("\u9AD8\u5B9A\u8BD5\u770B",`<div class="try">${Mt(s.get(e.preview),!0)}</div>${ae("close","\u8FD4\u56DE\u5C55\u67DC","pink")}`);case"holds":return wt("\u6211\u7684\u7559\u8D27",t.holds.size?a([...t.holds.keys()].map(l=>s.get(l)),"held"):"<p>\u5F00\u542F VIP \u540E\uFF0C\u5728\u540A\u724C\u4E0A\u70B9\u51FB\u300C\u7559\u8D27\u300D\u5373\u53EF\u4FDD\u7559\u5355\u54C1\u3002</p>");case"inspect":return wt(s.get(e.id).name,`<div class="try">${Mt(s.get(e.id))}</div>${ae(e.inspectBack||"album","\u8FD4\u56DE\u67E5\u770B")}`);default:return""}}var y0=["\u8FDB\u884C\u4E2D","\u83B7\u5956\u699C","\u6211\u7684\u9020\u578B","\u540D\u4EBA\u5802","\u5956\u54C1","\u89C4\u5219"],jd=["clock","cup","hanger","crown","gift","board"],Jd=7*864e5,Qd=Date.UTC(2026,11,24,16),v0=[["\u65B0\u5E74\u4E4B\u591C","rr36_06"],["\u73AB\u7470\u821E\u4F1A","rr44_07"],["\u5B66\u9662\u5047\u65E5","rr28_08"],["\u8212\u9002\u7684\u5C0F\u6728\u5C4B","rr55_07"]],Jr=i=>v0[(i%4+4)%4],Xn=()=>Math.floor((Date.now()-Qd)/Jd),Gc=i=>Qd+(i+1)*Jd,zc=["\u6843\u6843\u9171","\u6817\u5B50\u62FF\u94C1","\u5C0F\u718A\u8F6F\u7CD6","\u6708\u5149\u66F2","\u8584\u8377\u7CD6","\u9752\u67E0","\u7425\u73C0","\u6D1B\u6D1B"],b0=["rr44_07","rr55_01","rr36_07","rr28_08","rr36_06","rr12_14","rr44_08","rr50_02","rr36_05"],M0=[["g393","g334","g76","g23","g344","g381"],["g358","g396","g337","g371","g76","g334"],["g338","g380","g357","g393","g344","g81"],["g395","g349","g344","g371","g81","g15"]];function S0(i){let e=Math.min(Gc(i.round+1),Date.now())-Gc(i.round);return Math.max(0,Math.floor(e/23e3))}function ef(i){let{state:e,ui:t,modal:n,draw:s,practice:r}=i,{player:o,catalog:{allItems:c,lookbooks:a,lookbookMap:l}}=e,u=[...new Set([...b0.map(I=>l.get(I)),...a].filter(Boolean))],d=I=>l.get(I)||c.get(I)||c.get("g19"),h=(I,A,L=!0)=>`<div class="fashionPrint tint${A%4}">${Mt(d(I),L)}
   ${M0[A%4].map(O=>Mt(d(O))).join("")}</div>`,f=()=>n("contest"),m=(I=0)=>{t.eventTab=+I,t.eventDetail=null,f()},_=I=>{t.eventDetail=I,f()};function g(I,A){let[L,O]=Jr(I);return`<section class="eventCard"><b>${A?"\u7ACB\u5373\u5F00\u653E":"\u7ACB\u5373\u6295\u7968"}</b>
    ${h(O,(I%4+4)%4)}<h2>${L}</h2>
    <div>${Re("clock",42)} <span data-deadline="${Gc(A?I:I+1)}"></span></div>
    <small>${A?"\u6295\u7A3F\u622A\u6B62\u540E\u5F00\u59CB\u6295\u7968":"\u4E3A\u4F60\u559C\u6B22\u7684\u9020\u578B\u6295\u7968\uFF0C\u6BCF\u7968\u5956\u52B1 25 \u73B0\u91D1"}</small>
    ${ae(A?"enterEvent":"ballotEvent",A?Re("plane",46)+(o.entries.some(N=>N.round===I)?"\u66F4\u6362\u6295\u7A3F":"\u53C2\u8D5B\u6295\u7A3F"):"\u6295\u7968","pink")}</section>`}function p(){return`<div class="winning">${[1,0,2].map(I=>{var A;return ae("eventArt:"+I,'<i class="rosette"><b>'+["1st","2nd","3rd"][I]+"</b></i>"+h((A=u[I])==null?void 0:A.id,I)+"<footer>"+zc[I]+"<span>\u2661 "+["60,281","34,196","32,087"][I]+"</span></footer>","winner rank"+I)}).join("")}</div>
    <div class="topWall"><header>Top 100</header>
    <div>${u.slice(0,100).map((I,A)=>ae("eventArt:"+A,Mt(I)+"<small>"+(A+1)+"</small>")).join("")}</div></div>`}function y(){return o.entries.length?'<div class="entries">'+o.entries.map((I,A)=>`<section>${Pn(I.board)}<h3>${Jr(I.round)[0]}</h3><b data-votes="${A}"></b>
    ${Xn()>I.round+1?ae("eventPrize:"+A,I.paid?"\u5DF2\u9886\u53D6":"+500 \u73B0\u91D1","gold"):""}</section>`).join("")+"</div>":'<div class="noEntry"><h2>\u8FD8\u6CA1\u6709\u53C2\u8D5B\u9020\u578B\uFF01</h2>'+ae("event:0","\u67E5\u770B\u6BD4\u8D5B","pink")+"</div>"}function E(I){return I===3?'<div class="honors">'+[0,1,2,3].map(A=>{var L;return ae("eventArt:"+A,h((L=u[A])==null?void 0:L.id,A)+Re("crown",38)+zc[A]+" \xB7 "+["\u51AC\u65E5\u4E4B\u661F","\u4EBA\u6C14\u4E4B\u661F","\u642D\u914D\u4E4B\u661F","\u8272\u5F69\u4E4B\u661F"][A])}).join("")+"</div>":`<section class="eventInfo">${Re(jd[I],92)}<h2>${I===4?"\u6BD4\u8D5B\u5956\u54C1":"\u5982\u4F55\u53C2\u8D5B"}</h2>${(I===4?["\u6BCF\u6B21\u4E8C\u9009\u4E00\u6295\u7968\uFF0C\u7ACB\u5373\u83B7\u5F97 25 \u65F6\u5C1A\u73B0\u91D1\u3002","\u6BCF\u671F\u6295\u7A3F\u4F5C\u54C1\u5728\u6295\u7968\u7ED3\u675F\u540E\uFF0C\u53EF\u5728\u300C\u6211\u7684\u9020\u578B\u300D\u9886\u53D6 500 \u73B0\u91D1\u3002","\u83B7\u5956\u699C\u5C55\u793A\u524D\u4E09\u540D\u53CA\u767E\u5F3A\u7CBE\u9009\uFF0C\u540D\u4EBA\u5802\u6536\u5F55\u5386\u5C4A\u4F18\u79C0\u4F5C\u54C1\u3002"]:["\u6BCF\u5468\u4E94\u96F6\u70B9\u5F00\u542F\u65B0\u4E3B\u9898\uFF0C\u6295\u7A3F\u671F\u4E0E\u6295\u7968\u671F\u5404\u6301\u7EED\u4E00\u5468\u3002","\u4ECE\u753B\u518C\u9009\u4E00\u5957\u9020\u578B\uFF0C\u6216\u73B0\u573A\u521B\u4F5C\u3002\u622A\u6B62\u524D\u53EF\u66F4\u6362\uFF0C\u6BCF\u671F\u4FDD\u7559\u4E00\u5957\u3002","\u6295\u7968\u65F6\u4ECE\u4E24\u5957\u9020\u578B\u4E2D\u9009\u51FA\u66F4\u8D34\u9898\u7684\u4E00\u5957\u3002\u4E2A\u4EBA\u4F5C\u54C1\u4E0E\u6295\u7968\u8FDB\u5EA6\u4FDD\u5B58\u5728\u672C\u673A\u3002","\u672C\u5730\u6F14\u793A\u4E2D\uFF0C\u53C2\u8D5B\u8005\u3001\u5F97\u7968\u4E0E\u699C\u5355\u4E3A\u6A21\u62DF\u6570\u636E\u3002"]).map(A=>"<p>"+A+"</p>").join("")}${ae("event:0","\u67E5\u770B\u6BD4\u8D5B","pink")}</section>`}function T(I,A){let L=[["rr55_01","rr55_04","rr55_07","rr55_10"],["rr36_06","rr44_07","rr36_04","rr36_07"],["rr44_04","rr44_07","rr50_02","rr44_08"],["rr28_01","rr28_02","rr28_08","rr28_06"]][(I%4+4)%4];return[0,1].map(O=>L[(A+O+Math.floor(A/3))%4])}function v(I){var L,O;let A;if(I==="entry"&&(A=`<h2>\u6295\u7A3F \xB7 ${Jr(Xn())[0]}</h2>
    <div class="submitList">${o.album.map((N,z)=>ae("submitEntry:"+z,Pn(N.board)+at(N.title))).join("")}</div>
    ${ae("makeEntry",Re("plus",34)+" \u7ACB\u5373\u642D\u4E00\u5957","pink")}`),I==="vote"){let N=Xn(),z=((L=o.contestVotes[N])==null?void 0:L.count)||0,K=T(N,z);A=`<h2>${Jr(N-1)[0]} \xB7 \u9009\u51FA\u4F60\u66F4\u559C\u6B22\u7684\u4E00\u5957</h2><div class="duel">${[0,1].map(q=>ae("cast:"+q,h(K[q],(z+q+3)%4)+"\u6295\u7ED9\u8FD9\u5957","pink")).join("")}</div><p>\u6BCF\u7968\u5956\u52B1 ${pt(25)} \u73B0\u91D1</p>`}if(I==="art"){let N=t.eventIndex;A=`<h2>\u7B2C ${N+1} \u540D \xB7 ${zc[N%8]}</h2>${h((O=u[N])==null?void 0:O.id,N)}
     ${ae("eventBack","\u8FD4\u56DE\u5C55\u89C8","pink")}`}return`<div class="eventMask"><section>${ae("eventBack",Re("close",46),"cross")}${A}</section></div>`}let b;function x(I){if(I!=="contest")return null;let A=t.eventTab||0,L=Xn();return b=L,wt(A===1?`\u2726  ${Jr(L-2)[0]} \xB7 \u83B7\u5956\u699C  \u2726`:"",`<nav>${y0.map((O,N)=>ae("event:"+N,Re(jd[N],48)+O,A===N?"pink":N===4?"gold":"")).join("")}</nav>
    <div class="eventBody">${A===0?'<div class="liveEvents">'+g(L,!0)+g(L-1,!1)+"</div>":A===1?p():A===2?y():E(A)}</div>
    ${t.eventDetail?v(t.eventDetail):""}`,"contest")}function S(I){if(e.modal==="contest"&&b!==Xn())return t.eventDetail=null,f();for(let A of I)if(A.hasAttribute("data-votes")){let L=o.entries[+A.dataset.votes];A.textContent=(Xn()===L.round?"\u7B49\u5F85\u6295\u7968":Xn()===L.round+1?"\u6295\u7968\u4E2D":"\u5DF2\u7ED3\u675F")+" \xB7 \u2661 "+zt(S0(L))+" \u7968"}else{let L=Math.ceil((+A.dataset.deadline-Date.now())/6e4);if(L<=0){f();break}A.textContent="\u8FD8\u5269 "+Math.floor(L/1440)+" \u5929 "+Math.floor(L%1440/60)+" \u5C0F\u65F6 "+L%60+" \u5206"}}return{dialog:x,update:S,handlers:{contest:()=>m(),event:m,eventBack:()=>_(null),enterEvent:()=>_("entry"),ballotEvent:()=>_("vote"),makeEntry:()=>r(null,!0),submitEntry:I=>{let A=o.album[+I],L=Xn();if(!(A!=null&&A.board.layers.length))return ct("\u8BF7\u5148\u4E3A\u9020\u578B\u6DFB\u52A0\u5355\u54C1");o.entries=o.entries.filter(O=>O.round!==L),o.entries.unshift({board:structuredClone(A.board),round:L}),e.save(),m(2),ct("\u53C2\u8D5B\u6295\u7A3F\u6210\u529F")},cast:I=>{var N,z;let A=(N=o.contestVotes)[z=Xn()]??(N[z]={count:0,sides:[0,0]}),L=T(Xn(),A.count)[+I];if(!L||t.eventDetail!=="vote")return;let O=A.byLook??(A.byLook={});O[L]=(O[L]||0)+1,A.count++,A.sides[+I]++,o.cash+=25,e.session.votes++,e.save(),s(),ct("\u6295\u7968\u6210\u529F\u3000+"+pt(25))},eventPrize:I=>{let A=o.entries[+I];A.paid||Xn()<=A.round+1||(A.paid=!0,o.cash+=500,e.save(),s(),ct("\u53C2\u8D5B\u5956\u52B1\u3000+"+pt(500)))},eventArt:I=>{t.eventIndex=+I,_("art")}}}}var w0='<strong class="brand">SUGAR RACK</strong>',T0='<i class="screws"></i>'.repeat(4),Vc=i=>`<div class="case">${T0}<div class="lining">${i}</div><div class="plaque">\u2726\u3000SUGAR RACK\u3000\u2726</div></div>`;function A0(i,e){let{player:t,commerce:n}=i,s=t.holds.has(e.id),r=e.paidCorner,o=t.owned.has(e.id);return`<section class="tag ${r?"couture":""}">
  <div class="paper"><div class="hole"></div>
   ${r?'<div class="sample">'+Mt(e,!0)+"</div>":""}<div class="ribbon">${Cd(e)}</div>
   <h2>${at(e.name)}</h2>
   <div class="seam"></div>
   <div class="price">${pt(n.price(e),e.priceType,68)}${t.vip?"<s>"+e.price+"</s>":"<small>VIP \u4EF7 "+Math.round(e.price*.9)+(r?" \u91D1\u8C46":" \u73B0\u91D1")+"</small>"}</div>
   ${ae("buy",Re(o?"wardrobe":"cart",55)+(o?"\u5DF2\u5165\u6A71":r?"\u91D1\u8C46\u8D2D\u4E70":"\u8D2D\u4E70"),"green buy")}
   <div class="actions">${r?ae("preview",Re("discover",39)+"\u4E00\u952E\u8BD5\u770B","gold"):ae("hold",Re(s?"lock":"crown",43)+(s?"\u5DF2\u7559\u8D27":"\u7559\u8D27"),"gold","VIP \u9501\u5355\uFF0C\u4FDD\u7559\u81F3\u4E0B\u4E00\u8F6E\u4E0A\u65B0")}${ae("put","\u653E\u56DE\u53BB")}</div>
  </div>
 </section>`}function Zs(i,e,t="",n="",s=Mt(i)){return`<button class="piece ${t}" title="${at(i.name)}" style="--i:${e};${n}" data-do="item:${i.id}">${s}</button>`}function E0(i,e,t){var a;let n=t.station,s=t.store.stock.versions[n],r=t.piles??(t.piles={});((a=r[n])==null?void 0:a.version)!==s&&(r[n]={version:s,front:6,poses:{}});let o=r[n],c=i.length===5?[[21,35,-16],[48,33,8],[77,37,13],[27,62,12],[64,62,-9]]:[[21,36,-15],[47,34,9],[75,36,-10],[28,65,10],[54,63,-12],[78,64,14]];return Vc(i.filter(l=>l!==e).map((l,u)=>{var b,x;let d=i.indexOf(l),[h,f,m]=c[d],_=Math.sin(s*131+d*43+l.id.charCodeAt(1))*2,g=(b=o.poses)[x=l.id]??(b[x]={x:h+_,y:f+_*.4,r:m+2*_,z:d+1}),[p,y,E,T]=l.thumbBounds||[0,0,256,256],v=[y,256-p-E,256-y-T,p].map(S=>Math.max(0,S/2.56-2)+"%").join(" ");return Zs(l,u,"cloth",`left:${g.x}%;top:${g.y}%;rotate:${g.r}deg;z-index:${g.z};--hit:${v}`,Mt(l,!e))}).join(""))+(e?Zs(e,0,"lifted","",Mt(e,!0)):"")}function tf(i,e,t){let n;i.addEventListener("pointerdown",o=>{n&&!n.node.isConnected&&(n=null);let c=o.target.closest(".bin:not(.focused) .cloth");if(!c||n||o.button!==0||!o.isPrimary)return;let a=c.dataset.do.slice(5),l=e.piles[e.station],u=l.poses[a];c.setPointerCapture(o.pointerId),n={node:c,id:a,pile:l,pos:u,pointer:o.pointerId,x:o.clientX,y:o.clientY,px:u.x,py:u.y,start:o.timeStamp,box:c.parentNode.getBoundingClientRect()}});function s(o){if((n==null?void 0:n.pointer)!==o.pointerId)return;let{node:c,pos:a,box:l,pile:u}=n,d=o.clientX-n.x,h=o.clientY-n.y;if(!n.moved&&Math.hypot(d,h)<6)return;n.moved||(n.moved=!0,c.style.zIndex=a.z=++u.front,c.classList.add("dragging"));let f=(m,_)=>Math.min(100-_,Math.max(_,m));a.x=f(n.px+100*d/l.width,18),a.y=f(n.py+100*h/l.height,36),c.style.left=a.x+"%",c.style.top=a.y+"%"}i.addEventListener("pointermove",s);function r(o){if((n==null?void 0:n.pointer)!==o.pointerId)return;o.type==="pointerup"&&s(o);let{node:c,moved:a,id:l,start:u}=n;n=null,c.classList.remove("dragging"),o.type==="pointerup"&&!a&&o.timeStamp-u<500&&t(l)}for(let o of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(o,r);i.addEventListener("click",o=>{o.detail&&o.target.closest(".cloth")&&o.stopPropagation()},!0)}function R0(i,e){return Vc(["\u661F\u3000\u6CB3","\u6708\u3000\u5149","\u6668\u3000\u9732"].map((n,s)=>`<section class="tray"><div class="engraved">\u2726\u3000${n}\u3000\u2726</div>
 ${i.slice(s*2,s*2+2).map((r,o)=>Zs(r,o,"jewel "+(r.id===e.selected?"chosen":""),"",`<div class="velvet">${Mt(r)}<i>\u2726</i></div>
 <em class="btn">${pt(e.commerce.price(r),"cash",39)}</em>`)).join("")}</section>`).join("")+'<div class="glass"></div>')}var C0=`<svg class="silk" viewBox="0 0 200 150"><defs><linearGradient id="silk" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#ffead3"/><stop offset=".25" stop-color="#ffa5ad"/><stop offset=".55" stop-color="#d25372"/><stop offset=".78" stop-color="#ffb7b3"/><stop offset="1" stop-color="#ba435a"/></linearGradient></defs>
 <g fill="url(#silk)" stroke="#bc506c" stroke-width="1.2">
 ${[1,-1].map(i=>`<g transform="translate(${i===1?0:200} 0) scale(${i} 1)">
 <path d="M99 62Q82 114 32 122L50 102 24 95Q71 91 88 56Z"/>
 <path d="M103 63Q36 -9 20 40T35 92Q71 94 103 63Z"/>
 <path d="M97 67Q19 52 23 77Q30 109 97 67Z" fill="#b53c60"/>
 <path d="M94 60Q56 26 33 29M94 63L52 48" fill="none" stroke="#ffd3c7" stroke-width="2"/></g>`).join("")}
 <rect x="86" y="48" width="29" height="37" rx="11"/></g></svg>`;function I0(i,e){return Vc(`<div class="boxes">${i.map((t,n)=>Zs(t,n,"shoebox "+(t===e?"unboxed":""),"",`<div class="tissue">${Mt(t,t===e)}</div>
 <div class="lid"><div class="strap"></div>${C0}${w0}</div><span class="shoeLabel">${Re(t.category==="shoes"?"heel":"bag",31)} N\xB0 0${n+1}<i></i></span>`)).join("")}</div>`)}function P0(i,e,t){let n=i.indexOf(e);return`<div class="rack">
  <div class="wordmark">\u2726\u3000${t?"EXCLUSIVE \xB7 \u9AD8\u5B9A\u9650\u5B9A\u6A71\u7A97":"SUGAR RACK"}\u3000\u2726</div>
  <div class="pole"></div>
  ${i.map((s,r)=>{let o=i.length,c=(r-n+o+Math.floor(o/2))%o-Math.floor(o/2);return Zs(s,r,"hanger "+(e===s?"focus":""),`--d:${c};--a:${Math.abs(c)};z-index:${6-Math.abs(c)}`,`<svg viewBox="0 0 400 200"><g fill="none" stroke="#b46435" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"><path d="M165 48a36 36 0 1 1 50 31Q200 88 200 111L24 182H376L200 111"/><path d="M165 48a36 36 0 1 1 50 31Q200 88 200 111L24 182H376L200 111" stroke="#ffdf9d" stroke-width="9"/></g></svg>${Mt(s,s===e)}`)}).join("")}
  ${ae("slide:-1",Re("arrow",52),"back","\u4E0A\u4E00\u4EF6")}${ae("slide:1",Re("arrow",52),"","\u4E0B\u4E00\u4EF6")}
 </div>`}function nf(i){let{station:e,store:t,catalog:{items:n}}=i;if(!e)return"";let s=e==="paid_corner",r=e.endsWith("bin")?"bin":e==="shoes_box"?"shoes":["jewelry_case","beauty_vanity"].includes(e)?"jewelry":"rail",o=t.stock.shelves[e].map(l=>n.get(l)),c=o.find(l=>l.id===i.selected),a=r==="bin"?E0(o,c,i):r==="jewelry"?R0(o,i)+(c?Zs(c,0,"lifted","",Mt(c,!0)):""):r==="shoes"?I0(o,c):P0(o,c,s);return`<article class="stage ${r} ${c?"focused":""} ${s?"paid":""}"><div class="desk"></div>${a}
 ${o.length?"":'<div class="empty">\u672C\u67DC\u5DF2\u552E\u7F44\u3000'+ae("restock","\u7ACB\u5373\u4E0A\u65B0","green")+"</div>"}
 ${c?A0(i,c):""}</article>`}var ni=[{id:"g01",file:"assets/garments/01.png",name:"\u7126\u7CD6\u7F8A\u7F94\u7ED2\u7FFB\u9886\u77ED\u5916\u5957",category:"outerwear",subCategory:"\u77ED\u5916\u5957",badge:"VIP",rarity:"epic",color:"brown",styles:["\u7126\u7CD6","\u7F8E\u62C9\u5FB7","\u6BDB\u7ED2","\u51AC\u65E5","\u76AE\u9769","\u6E29\u67D4","\u5976\u6CB9","\u68D5\u8C03","\u5927\u5730\u8272"],priceType:"cash",price:385,vipOnly:!0,paidCorner:!1,station:"vip_lounge",isNew:!1,thumb:"assets/thumbs/garments/01.webp",styleGroup:"\u97E9\u7CFB\u6E29\u67D4\u5976\u6CB9\u8272",sourceStyles:["\u7126\u7CD6","\u7F8E\u62C9\u5FB7","\u6BDB\u7ED2","\u51AC\u65E5","\u76AE\u9769","\u6E29\u67D4"],releaseWave:"S1_LAUNCH",thumbBounds:[13,12,230,232]},{id:"g02",file:"assets/garments/02.png",name:"\u84DD\u767D\u8D5B\u9053\u77ED\u5939\u514B",category:"outerwear",subCategory:"\u5939\u514B",badge:"",rarity:"rare",color:"blue",styles:["\u7F8E\u5F0F","\u8FD0\u52A8","\u9AD8\u8857","\u673A\u8F66","\u6DF7\u642D","\u672A\u6765","\u8857\u5934","\u673A\u80FD"],priceType:"cash",price:247,vipOnly:!1,paidCorner:!1,station:"tops_bin",isNew:!1,thumb:"assets/thumbs/garments/02.webp",styleGroup:"\u7F8E\u5F0F\u8857\u5934\u8FD0\u52A8",sourceStyles:["\u7F8E\u5F0F","\u8FD0\u52A8","\u9AD8\u8857","\u673A\u8F66","\u6DF7\u642D","\u672A\u6765"],releaseWave:"S1_LAUNCH",thumbBounds:[15,12,226,232]},{id:"g03",file:"assets/garments/03.png",name:"\u82D4\u85D3\u7EFF\u96CF\u83CA\u540A\u5E26",category:"tops",subCategory:"\u540A\u5E26",badge:"",rarity:"common",color:"green",styles:["\u68EE\u7CFB","\u81EA\u7136","\u788E\u82B1","\u7530\u56ED","\u7CBE\u7075","\u590F\u65E5","\u82B1\u56ED","\u6D6A\u6F2B"],priceType:"cash",price:152,vipOnly:!1,paidCorner:!1,station:"tops_bin",isNew:!1,thumb:"assets/thumbs/garments/03.webp",styleGroup:"\u65E5\u7CFB\u68EE\u7CFB\u81EA\u7136",sourceStyles:["\u68EE\u7CFB","\u81EA\u7136","\u788E\u82B1","\u7530\u56ED","\u7CBE\u7075","\u590F\u65E5"],releaseWave:"S1_LAUNCH",thumbBounds:[50,12,156,232]},{id:"g04",file:"assets/garments/04.png",name:"\u6843\u7C89\u683C\u94C6\u9489\u8377\u53F6\u84EC\u88D9",category:"skirts",subCategory:"\u84EC\u88D9",badge:"",rarity:"rare",color:"pink",styles:["\u5343\u79A7","\u751C\u9177","\u683C\u7EB9","\u94C6\u9489","\u5973\u56E2","\u670B\u514B","\u8FA3\u59B9","\u7C89\u8272","\u6447\u6EDA","\u91D1\u5C5E","\u6D6A\u6F2B"],priceType:"cash",price:206,vipOnly:!1,paidCorner:!1,station:"dresses_rack",isNew:!1,thumb:"assets/thumbs/garments/04.webp",styleGroup:"\u5343\u79A7\u8FA3\u59B9 Y2K",sourceStyles:["\u5343\u79A7","\u751C\u9177","\u683C\u7EB9","\u94C6\u9489","\u5973\u56E2","\u670B\u514B"],releaseWave:"S1_LAUNCH",thumbBounds:[12,36,232,184]},{id:"g05",file:"assets/garments/05.png",name:"\u96FE\u84DD\u7EE3\u82B1\u8584\u7EB1\u86CB\u7CD5\u88D9",category:"skirts",subCategory:"\u86CB\u7CD5\u88D9",badge:"",rarity:"rare",color:"blue",styles:["\u65B0\u4E2D\u5F0F","\u523A\u7EE3","\u4ED9\u6C14","\u68A6\u5E7B","\u6D77\u6D0B","\u4F4E\u9971\u548C","\u56FD\u98CE","\u53E4\u5178","\u751C\u7F8E","\u7AE5\u8BDD"],priceType:"cash",price:226,vipOnly:!1,paidCorner:!1,station:"dresses_rack",isNew:!1,thumb:"assets/thumbs/garments/05.webp",styleGroup:"\u65B0\u4E2D\u5F0F\u56FD\u98CE",sourceStyles:["\u65B0\u4E2D\u5F0F","\u523A\u7EE3","\u4ED9\u6C14","\u68A6\u5E7B","\u6D77\u6D0B","\u4F4E\u9971\u548C"],releaseWave:"S1_LAUNCH",thumbBounds:[18,12,220,232]},{id:"g06",file:"assets/garments/06.png",name:"\u51B7\u7070\u659C\u80A9\u6175\u61D2\u536B\u8863",category:"tops",subCategory:"\u536B\u8863",badge:"",rarity:"common",color:"silver",styles:["\u6781\u7B80","\u7070\u8C03","\u6175\u61D2","\u65E5\u5E38","\u4F11\u95F2","\u51B7\u8C03","\u9ED1\u767D","\u6027\u611F","\u8FD0\u52A8"],priceType:"cash",price:138,vipOnly:!1,paidCorner:!1,station:"tops_bin",isNew:!1,thumb:"assets/thumbs/garments/06.webp",styleGroup:"\u6781\u7B80\u9ED1\u767D\u7070",sourceStyles:["\u6781\u7B80","\u7070\u8C03","\u6175\u61D2","\u65E5\u5E38","\u4F11\u95F2","\u51B7\u8C03"],releaseWave:"S1_LAUNCH",thumbBounds:[12,16,232,224]},{id:"g07",file:"assets/garments/07.png",name:"\u66DC\u9ED1\u539A\u5E95\u5207\u5C14\u897F\u957F\u9774",category:"shoes",subCategory:"\u957F\u9774",badge:"",rarity:"rare",color:"black",styles:["\u6781\u7B80","\u9ED1\u767D","\u76AE\u9769","\u4E2D\u6027","\u51AC\u65E5","\u673A\u8F66","\u51B7\u8C03","\u673A\u80FD","\u8857\u5934","\u72EC\u7ACB","\u6469\u767B"],priceType:"cash",price:242,vipOnly:!1,paidCorner:!1,station:"shoes_box",isNew:!1,thumb:"assets/thumbs/garments/07.webp",styleGroup:"\u6781\u7B80\u9ED1\u767D\u7070",sourceStyles:["\u6781\u7B80","\u9ED1\u767D","\u76AE\u9769","\u4E2D\u6027","\u51AC\u65E5","\u673A\u8F66"],releaseWave:"S1_LAUNCH",thumbBounds:[56,12,144,232]},{id:"g08",file:"assets/garments/08.png",name:"\u7389\u5170\u6D41\u82CF\u7EC7\u9526\u978B",category:"shoes",subCategory:"\u7EE3\u82B1\u978B",badge:"",rarity:"rare",color:"blue",styles:["\u56FD\u98CE","\u53E4\u5178","\u523A\u7EE3","\u65B0\u4E2D\u5F0F","\u6C11\u56FD","\u4F18\u96C5","\u6CE2\u897F\u7C73\u4E9A","\u534E\u4E3D","\u793C\u670D"],priceType:"cash",price:259,vipOnly:!1,paidCorner:!1,station:"shoes_box",isNew:!1,thumb:"assets/thumbs/garments/08.webp",styleGroup:"\u65B0\u4E2D\u5F0F\u56FD\u98CE",sourceStyles:["\u56FD\u98CE","\u53E4\u5178","\u523A\u7EE3","\u65B0\u4E2D\u5F0F","\u6C11\u56FD","\u4F18\u96C5"],releaseWave:"S1_LAUNCH",thumbBounds:[12,24,232,208]},{id:"g09",file:"assets/garments/09.png",name:"\u84DD\u767D\u590D\u53E4\u8001\u7239\u978B",category:"shoes",subCategory:"\u8FD0\u52A8\u978B",badge:"",rarity:"common",color:"blue",styles:["\u8FD0\u52A8","\u4F11\u95F2","\u7F8E\u5F0F","\u8857\u5934","\u65E5\u5E38","\u9AD8\u8857","\u590D\u53E4"],priceType:"cash",price:158,vipOnly:!1,paidCorner:!1,station:"shoes_box",isNew:!1,thumb:"assets/thumbs/garments/09.webp",styleGroup:"\u7F8E\u5F0F\u8857\u5934\u8FD0\u52A8",sourceStyles:["\u8FD0\u52A8","\u4F11\u95F2","\u7F8E\u5F0F","\u8857\u5934","\u65E5\u5E38","\u9AD8\u8857"],releaseWave:"S1_LAUNCH",thumbBounds:[12,35,232,186]},{id:"g10",file:"assets/garments/10.png",name:"\u7C89\u4E91\u8936\u76B1\u8774\u8776\u7ED3\u814B\u4E0B\u5305",category:"bags",subCategory:"\u814B\u4E0B\u5305",badge:"",rarity:"common",color:"pink",styles:["\u751C\u7F8E","\u73CD\u73E0","\u8774\u8776\u7ED3","\u6E29\u67D4","\u771F\u4E1D","\u6D6A\u6F2B","\u6CD5\u5F0F","\u590D\u53E4","\u7C89\u8272","\u8774\u8776","\u4ED9\u6C14","\u68A6\u5E7B","\u4F18\u96C5"],priceType:"cash",price:186,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/10.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u751C\u7F8E","\u73CD\u73E0","\u8774\u8776\u7ED3","\u6E29\u67D4","\u771F\u4E1D","\u6D6A\u6F2B"],releaseWave:"S1_LAUNCH",thumbBounds:[16,12,224,232]},{id:"g11",file:"assets/garments/11.png",name:"\u5976\u7EA2\u8774\u8776\u7ED3\u6CE2\u70B9\u957F\u67C4\u5305",category:"bags",subCategory:"\u957F\u67C4\u5305",badge:"\u590D\u53E4",rarity:"common",color:"white",styles:["\u590D\u53E4","\u6CD5\u5F0F","\u7EA6\u4F1A","\u8774\u8776\u7ED3","\u8393\u7EA2","\u5C11\u5973","\u6D6A\u6F2B","\u8774\u8776","\u751C\u7F8E","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:198,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/11.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u590D\u53E4","\u6CD5\u5F0F","\u7EA6\u4F1A","\u8774\u8776\u7ED3","\u8393\u7EA2","\u5C11\u5973"],releaseWave:"S1_LAUNCH",thumbBounds:[22,12,212,232]},{id:"g12",file:"assets/garments/12.png",name:"\u7C89\u68CB\u683C\u5154\u8033\u8774\u8776\u7ED3\u53D1\u7B8D",category:"extras",subCategory:"\u53D1\u7B8D",badge:"",rarity:"common",color:"pink",styles:["\u683C\u7EB9","\u7AE5\u8BDD","\u6D1B\u4E3D\u5854","\u8774\u8776\u7ED3","\u5C11\u5973","\u751C\u7F8E","\u7530\u56ED","\u81EA\u7136","\u7C89\u8272","\u8774\u8776","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:92,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/12.webp",styleGroup:"\u7530\u56ED\u788E\u82B1\u5C11\u5973",sourceStyles:["\u683C\u7EB9","\u7AE5\u8BDD","\u6D1B\u4E3D\u5854","\u8774\u8776\u7ED3","\u5C11\u5973","\u751C\u7F8E"],releaseWave:"S1_LAUNCH",thumbBounds:[24,12,208,232]},{id:"g13",file:"assets/garments/13.png",name:"\u5343\u79A7\u7C89\u6846\u8774\u8776\u7ED3\u773C\u955C",category:"extras",subCategory:"\u773C\u955C",badge:"",rarity:"common",color:"pink",styles:["\u5343\u79A7","\u751C\u9177","\u8774\u8776\u7ED3","\u8857\u5934","\u5973\u56E2","\u6469\u767B","\u8FA3\u59B9","\u7C89\u8272","\u8774\u8776","\u751C\u7F8E","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:106,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/13.webp",styleGroup:"\u5343\u79A7\u8FA3\u59B9 Y2K",sourceStyles:["\u5343\u79A7","\u751C\u9177","\u8774\u8776\u7ED3","\u8857\u5934","\u5973\u56E2","\u6469\u767B"],releaseWave:"S1_LAUNCH",thumbBounds:[12,83,232,90]},{id:"g14",file:"assets/garments/14.png",name:"\u7C89\u7F0E\u8774\u8776\u7ED3\u94F6\u8033\u9489",category:"jewelry",subCategory:"\u8033\u9489",badge:"",rarity:"common",color:"pink",styles:["\u8774\u8776\u7ED3","\u751C\u7F8E","\u7EA6\u4F1A","\u91D1\u5C5E","\u5C11\u5973","\u82AD\u857E","\u7530\u56ED","\u81EA\u7136","\u7C89\u8272","\u8774\u8776","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:129,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/14.webp",styleGroup:"\u7530\u56ED\u788E\u82B1\u5C11\u5973",sourceStyles:["\u8774\u8776\u7ED3","\u751C\u7F8E","\u7EA6\u4F1A","\u91D1\u5C5E","\u5C11\u5973","\u82AD\u857E"],releaseWave:"S1_LAUNCH",thumbBounds:[12,57,232,142]},{id:"g15",file:"assets/garments/15.png",name:"\u5976\u767D\u5C0F\u732B\u8774\u8776\u7ED3\u53D1\u5939",category:"extras",subCategory:"\u53D1\u5939",badge:"",rarity:"common",color:"white",styles:["\u8774\u8776\u7ED3","\u751C\u7F8E","\u5C11\u5973","\u5976\u6CB9","\u6BDB\u7ED2","\u65E5\u5E38","\u6E29\u67D4","\u8774\u8776","\u51AC\u65E5","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:75,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/15.webp",styleGroup:"\u97E9\u7CFB\u6E29\u67D4\u5976\u6CB9\u8272",sourceStyles:["\u8774\u8776\u7ED3","\u751C\u7F8E","\u5C11\u5973","\u5976\u6CB9","\u6BDB\u7ED2","\u65E5\u5E38"],releaseWave:"S1_LAUNCH",thumbBounds:[12,20,232,216]},{id:"g16",file:"assets/garments/16.png",name:"\u5929\u4F7F\u7FBD\u7FFC\u7C89\u5FC3\u6302\u9970",category:"extras",subCategory:"\u6302\u9970",badge:"",rarity:"common",color:"pink",styles:["\u5929\u4F7F","\u7AE5\u8BDD","\u4ED9\u6C14","\u68A6\u5E7B","\u73CD\u73E0","\u534E\u4E3D","\u68EE\u7CFB","\u81EA\u7136","\u7C89\u8272"],priceType:"cash",price:139,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/16.webp",styleGroup:"\u65E5\u7CFB\u68EE\u7CFB\u81EA\u7136",sourceStyles:["\u5929\u4F7F","\u7AE5\u8BDD","\u4ED9\u6C14","\u68A6\u5E7B","\u73CD\u73E0","\u534E\u4E3D"],releaseWave:"S1_LAUNCH",thumbBounds:[22,12,212,232]},{id:"g17",file:"assets/garments/17.png",name:"\u73CD\u73E0\u8774\u8776\u7ED3\u5782\u5760\u6302\u94FE",category:"extras",subCategory:"\u6302\u94FE",badge:"",rarity:"common",color:"white",styles:["\u73CD\u73E0","\u5A5A\u793C","\u8774\u8776\u7ED3","\u53E0\u6234","\u82AD\u857E","\u751C\u7F8E","\u68EE\u7CFB","\u81EA\u7136","\u8774\u8776","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:118,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/17.webp",styleGroup:"\u65E5\u7CFB\u68EE\u7CFB\u81EA\u7136",sourceStyles:["\u73CD\u73E0","\u5A5A\u793C","\u8774\u8776\u7ED3","\u53E0\u6234","\u82AD\u857E","\u751C\u7F8E"],releaseWave:"S1_LAUNCH",thumbBounds:[12,38,232,179]},{id:"g18",file:"assets/garments/18.png",name:"\u751C\u5FC3\u8349\u8393\u7231\u5FC3\u94F6\u624B\u94FE",category:"jewelry",subCategory:"\u624B\u94FE",badge:"",rarity:"common",color:"red",styles:["\u751C\u7F8E","\u5C11\u5973","\u8393\u7EA2","\u4EAE\u8272","\u7EA6\u4F1A","\u91D1\u5C5E","\u7530\u56ED","\u81EA\u7136","\u7AE5\u8BDD"],priceType:"cash",price:162,vipOnly:!1,paidCorner:!1,station:"jewelry_case",isNew:!1,thumb:"assets/thumbs/garments/18.webp",styleGroup:"\u7530\u56ED\u788E\u82B1\u5C11\u5973",sourceStyles:["\u751C\u7F8E","\u5C11\u5973","\u8393\u7EA2","\u4EAE\u8272","\u7EA6\u4F1A","\u91D1\u5C5E"],releaseWave:"S1_LAUNCH",thumbBounds:[26,12,204,232]},{id:"g19",file:"assets/garments/19.png",name:"\u7C89\u7F0E\u5FC3\u5F62\u9886\u82AD\u857E\u84EC\u88D9",category:"dresses",subCategory:"\u793C\u670D",badge:"\u9AD8\u5B9A",rarity:"couture",color:"pink",styles:["\u82AD\u857E","\u8774\u8776\u7ED3","\u6D6A\u6F2B","\u6CD5\u5F0F","\u793C\u670D","\u7AE5\u8BDD","\u590D\u53E4","\u7C89\u8272","\u8774\u8776","\u751C\u7F8E","\u4ED9\u6C14","\u68A6\u5E7B","\u534E\u4E3D"],priceType:"bean",price:27,vipOnly:!1,paidCorner:!0,station:"paid_corner",isNew:!1,thumb:"assets/thumbs/garments/19.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u82AD\u857E","\u8774\u8776\u7ED3","\u6D6A\u6F2B","\u6CD5\u5F0F","\u793C\u670D","\u7AE5\u8BDD"],releaseWave:"S1_LAUNCH",thumbBounds:[14,12,228,232]},{id:"g20",file:"assets/garments/20.png",name:"\u6C34\u6D17\u84DD\u8377\u53F6\u8FB9\u6302\u8116\u77ED\u88D9",category:"dresses",subCategory:"\u6302\u8116\u88D9",badge:"\u9AD8\u5B9A",rarity:"couture",color:"blue",styles:["\u6CD5\u5F0F","\u6D6A\u6F2B","\u7EA6\u4F1A","\u5C11\u5973","\u590F\u65E5","\u4ED9\u6C14","\u590D\u53E4","\u6C34\u6D17"],priceType:"bean",price:29,vipOnly:!1,paidCorner:!0,station:"paid_corner",isNew:!1,thumb:"assets/thumbs/garments/20.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u6CD5\u5F0F","\u6D6A\u6F2B","\u7EA6\u4F1A","\u5C11\u5973","\u590F\u65E5","\u4ED9\u6C14"],releaseWave:"S1_LAUNCH",thumbBounds:[36,12,184,232]},{id:"g21",file:"assets/garments/21.png",name:"\u9ED1\u767D\u6CE2\u70B9\u857E\u4E1D\u675F\u8170\u88D9",category:"dresses",subCategory:"\u675F\u8170\u88D9",badge:"\u9AD8\u5B9A",rarity:"couture",color:"black",styles:["\u5343\u79A7","\u8FA3\u59B9","\u675F\u8170","\u6D1B\u4E3D\u5854","\u534E\u4E3D","\u751C\u9177","\u5973\u56E2","\u9ED1\u767D","\u6D6A\u6F2B"],priceType:"bean",price:21,vipOnly:!1,paidCorner:!0,station:"paid_corner",isNew:!1,thumb:"assets/thumbs/garments/21.webp",styleGroup:"\u5343\u79A7\u8FA3\u59B9 Y2K",sourceStyles:["\u5343\u79A7","\u8FA3\u59B9","\u675F\u8170","\u6D1B\u4E3D\u5854","\u534E\u4E3D","\u751C\u9177"],releaseWave:"S1_LAUNCH",thumbBounds:[12,13,232,230]},{id:"g22",file:"assets/garments/22.png",name:"\u9ED1\u7C89\u4EA4\u53C9\u7ED1\u5E26\u9A6C\u4E01\u957F\u9774",category:"shoes",subCategory:"\u957F\u9774",badge:"\u9AD8\u5B9A",rarity:"couture",color:"black",styles:["\u54E5\u7279","\u670B\u514B","\u6697\u9ED1","\u76AE\u9769","\u6447\u6EDA","\u751C\u9177","\u795E\u79D8","\u6027\u611F","\u72EC\u7ACB","\u6469\u767B"],priceType:"bean",price:25,vipOnly:!1,paidCorner:!0,station:"paid_corner",isNew:!1,thumb:"assets/thumbs/garments/22.webp",styleGroup:"\u6697\u9ED1\u54E5\u7279\u98CE",sourceStyles:["\u54E5\u7279","\u670B\u514B","\u6697\u9ED1","\u76AE\u9769","\u6447\u6EDA","\u751C\u9177"],releaseWave:"S1_LAUNCH",thumbBounds:[51,12,154,232]},{id:"g23",file:"assets/garments/23.png",name:"\u7EA2\u5B9D\u77F3\u73CD\u73E0\u7231\u5FC3\u624B\u63D0\u5305",category:"bags",subCategory:"\u624B\u63D0\u5305",badge:"\u9AD8\u5B9A",rarity:"couture",color:"red",styles:["\u73CD\u73E0","\u534E\u4E3D","\u8393\u7EA2","\u5973\u661F","\u793C\u670D","\u590D\u53E4","\u6CD5\u5F0F","\u6D6A\u6F2B","\u751C\u7F8E","\u7AE5\u8BDD"],priceType:"bean",price:30,vipOnly:!1,paidCorner:!0,station:"paid_corner",isNew:!1,thumb:"assets/thumbs/garments/23.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u73CD\u73E0","\u534E\u4E3D","\u8393\u7EA2","\u5973\u661F","\u793C\u670D","\u590D\u53E4"],releaseWave:"S1_LAUNCH",thumbBounds:[38,12,180,232]},{id:"g24",file:"assets/garments/24.png",name:"\u5496\u767D\u857E\u4E1D\u675F\u8170\u82B1\u82DE\u88D9",category:"dresses",subCategory:"\u82B1\u82DE\u88D9",badge:"",rarity:"rare",color:"brown",styles:["\u6CD5\u5F0F","\u590D\u53E4","\u6D6A\u6F2B","\u675F\u8170","\u8336\u4F1A","\u6D1B\u4E3D\u5854","\u68D5\u8C03","\u5927\u5730\u8272"],priceType:"cash",price:360,vipOnly:!1,paidCorner:!1,station:"dresses_rack",isNew:!1,thumb:"assets/thumbs/garments/24.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u6CD5\u5F0F","\u590D\u53E4","\u6D6A\u6F2B","\u675F\u8170","\u8336\u4F1A","\u6D1B\u4E3D\u5854"],releaseWave:"S1_LAUNCH",thumbBounds:[20,12,216,232]},{id:"g25",file:"assets/garments/25.png",name:"\u5976\u767D\u7F0E\u7ED3\u62B9\u80F8\u86CB\u7CD5\u88D9",category:"dresses",subCategory:"\u62B9\u80F8\u88D9",badge:"",rarity:"rare",color:"white",styles:["\u5A5A\u793C","\u5976\u6CB9","\u8774\u8776\u7ED3","\u4ED9\u6C14","\u793C\u670D","\u73CD\u73E0","\u6E29\u67D4","\u8774\u8776","\u751C\u7F8E","\u7AE5\u8BDD","\u68A6\u5E7B","\u534E\u4E3D","\u6027\u611F"],priceType:"cash",price:328,vipOnly:!1,paidCorner:!1,station:"dresses_rack",isNew:!1,thumb:"assets/thumbs/garments/25.webp",styleGroup:"\u97E9\u7CFB\u6E29\u67D4\u5976\u6CB9\u8272",sourceStyles:["\u5A5A\u793C","\u5976\u6CB9","\u8774\u8776\u7ED3","\u4ED9\u6C14","\u793C\u670D","\u73CD\u73E0"],releaseWave:"S1_LAUNCH",thumbBounds:[12,13,232,230]},{id:"g26",file:"assets/garments/26.png",name:"\u975B\u84DD\u6C34\u6D17\u77ED\u725B\u4ED4\u5939\u514B",category:"outerwear",subCategory:"\u5939\u514B",badge:"VIP",rarity:"epic",color:"blue",styles:["\u725B\u4ED4","\u4E39\u5B81","\u6C34\u6D17","\u8857\u5934","\u590D\u53E4","\u673A\u8F66","\u673A\u80FD","\u65E5\u5E38"],priceType:"cash",price:352,vipOnly:!0,paidCorner:!1,station:"vip_lounge",isNew:!1,thumb:"assets/thumbs/garments/26.webp",styleGroup:"\u725B\u4ED4\u98CE\u7A7F\u642D",sourceStyles:["\u725B\u4ED4","\u4E39\u5B81","\u6C34\u6D17","\u8857\u5934","\u590D\u53E4","\u673A\u8F66"],releaseWave:"S1_LAUNCH",thumbBounds:[16,12,224,232]},{id:"g27",file:"assets/garments/27.png",name:"\u7C89\u7F0E\u8774\u8776\u7ED3\u82AD\u857E\u8DDF\u978B",category:"shoes",subCategory:"\u82AD\u857E\u978B",badge:"",rarity:"rare",color:"pink",styles:["\u82AD\u857E","\u6CD5\u5F0F","\u6D6A\u6F2B","\u7EA6\u4F1A","\u73CD\u73E0","\u5A5A\u793C","\u590D\u53E4","\u7C89\u8272","\u8774\u8776\u7ED3","\u8774\u8776","\u751C\u7F8E","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:245,vipOnly:!1,paidCorner:!1,station:"shoes_box",isNew:!1,thumb:"assets/thumbs/garments/27.webp",styleGroup:"\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",sourceStyles:["\u82AD\u857E","\u6CD5\u5F0F","\u6D6A\u6F2B","\u7EA6\u4F1A","\u73CD\u73E0","\u5A5A\u793C"],releaseWave:"S1_LAUNCH",thumbBounds:[12,28,232,201]},{id:"g28",file:"assets/garments/28.png",name:"\u7C89\u718A\u73CD\u73E0\u5F00\u53E3\u6212",category:"jewelry",subCategory:"\u6212\u6307",badge:"VIP",rarity:"epic",color:"pink",styles:["\u73CD\u73E0","\u751C\u7F8E","\u7AE5\u8BDD","\u8774\u8776\u7ED3","\u5C11\u5973","\u7EA6\u4F1A","\u7530\u56ED","\u81EA\u7136","\u7C89\u8272","\u8774\u8776","\u4ED9\u6C14","\u68A6\u5E7B"],priceType:"cash",price:342,vipOnly:!0,paidCorner:!1,station:"vip_lounge",isNew:!1,thumb:"assets/thumbs/garments/28.webp",styleGroup:"\u7530\u56ED\u788E\u82B1\u5C11\u5973",sourceStyles:["\u73CD\u73E0","\u751C\u7F8E","\u7AE5\u8BDD","\u8774\u8776\u7ED3","\u5C11\u5973","\u7EA6\u4F1A"],releaseWave:"S1_LAUNCH",thumbBounds:[14,12,228,232]}];var Gt=["tops_rack","outerwear_rack","dresses_rack","bottoms_rack","tops_bin","bottoms_bin","beauty_vanity","shoes_box","jewelry_case","paid_corner","mezzanine_rack","vip_lounge"];function rf(i){if(i.vipOnly||i.paidCorner)return i.station;let e=[...i.id].reduce((t,n)=>31*t+n.charCodeAt(0)>>>0,0);return i.category==="beauty"||/发箍|头花|发饰|发夹|发带|发圈|发卡/.test(i.name)?"beauty_vanity":e%5===0&&i.styles.some(t=>/复古|千禧|甜酷|辣妹|街头|摇滚|朋克|机车/.test(t))?"mezzanine_rack":i.category==="outerwear"?"outerwear_rack":i.category==="tops"?e%2?"tops_rack":"tops_bin":i.station==="bottoms_bin"?e%2?"bottoms_rack":"bottoms_bin":i.station}var Wi=i=>"g"+String(i).padStart(2,"0"),sf=[["\u521A\u521A\u5206\u624B",11,1,4],["\u590D\u4EC7\u5973\u914D",22,20,13],["\u5343\u79A7\u8FA3\u59B9Y2K",16,3,5],["\u6D1B\u4E3D\u5854\u751C\u7F8E",10,19,8],["\u6CD5\u5F0F\u590D\u53E4\u6D6A\u6F2B",15,24,18],["\u672A\u6765\u4E4B\u7EA6",16,2,11],["\u8FD0\u52A8\u5C11\u5973",9,6,4],["\u751C\u5FC3\u5C11\u5973",10,5,15],["\u795E\u79D8\u7CBE\u7075",17,25,28],["\u5929\u9E45\u4E4B\u821E",8,21,18],["\u51AC\u65E5\u6D6A\u6F2B",12,1,10],["\u68A6\u4E2D\u7684\u5A5A\u793C",28,24,27]].map(([i,...e],t)=>({id:"base"+t,name:i,group:"story",keywords:[i],tags:[i],hint:"\u7528\u559C\u6B22\u7684\u5355\u54C1\u8BE0\u91CA\u300C"+i+"\u300D\u3002",previewIds:e.map(Wi)})),Hc=["tops","skirts","pants","dresses","outerwear","shoes","bags","jewelry","extras","beauty"],Ln=i=>typeof i=="string"&&!!i.trim(),ms=i=>Array.isArray(i)&&i.every(Ln),N0=i=>Array.isArray(i)&&i.length>0&&i.every(e=>Ln(e==null?void 0:e.id))&&new Set(i.map(e=>e.id)).size===i.length;function of(i){let e=new Set(i.map(t=>t.id));return ni.every(t=>e.has(t.id))&&Gt.every(t=>i.filter(n=>n.station===t).length>=6)}function D0(i){return i.every(e=>Ln(e.file)&&Ln(e.name)&&Hc.includes(e.category)&&ms(e.styles)&&e.styles.length&&Ln(e.color)&&Ln(e.rarity)&&Gt.includes(e.station)&&Number.isSafeInteger(e.price)&&e.price>0&&e.priceType===(e.station==="paid_corner"?"bean":"cash")&&e.vipOnly===(e.station==="vip_lounge")&&e.paidCorner===(e.station==="paid_corner")&&Ln(e.thumb)&&["S1_LAUNCH","S2_SEASON","S3_SEASON","S4_SEASON"].includes(e.releaseWave))&&of(i.map(e=>({...e,station:rf(e)})))}function Wc(i,e){if(!e)return!1;let t=e.tags??e.keywords??[];if(t.length===1)return i.styles.includes(t[0]);let n=Number(t.includes(i.color));for(let s of i.styles)if(t.includes(s)&&++n>=2)return!0;return!1}function Xc(i,e){if(!["all","s1_launch"].includes(e))throw new RangeError("\u672A\u77E5\u8D27\u6C60 "+e);let t=i.allGarments??i.garments;if(e==="all"||t===ni)return t;let n=t.filter(s=>s.releaseWave==="S1_LAUNCH");if(!of(n))throw new RangeError("\u9996\u53D1\u6C60\u7F3A\u5C11\u57FA\u7840\u6B3E\u6216\u8D27\u67DC\u5E93\u5B58\u4E0D\u8DB3");return n}async function af(i=globalThis.fetch,e=null,t={}){let n=typeof t=="string"?t:t.poolMode??(e==null?void 0:e.poolMode)??"all";async function s(_,g,p){try{let y=e==null?void 0:e[_];if(!e||!e.garments&&!e.themes&&!e.lookbooks){let E=await i("./data/"+_+".json",{cache:"no-store",signal:AbortSignal.timeout(1e4)});if(!E.ok)return p;y=await E.json()}if(N0(y)&&g(y))return y}catch{}return p}let[r,o,c]=await Promise.all([s("garments",D0,ni),s("themes",_=>_.length>=3&&_.every(g=>Ln(g.name)&&ms(g.tags)&&ms(g.keywords)&&ms(g.previewIds)&&g.previewIds.length===3&&(!g.lookbookIds||ms(g.lookbookIds))),sf),s("lookbooks",_=>_.every(g=>Ln(g.name)&&Number.isInteger(g.refIndex)&&Ln(g.file)&&Ln(g.thumb)&&ms(g.styles)&&Ln(g.color)&&ms(g.splitItemIds)),[])]),a=r===ni?r:r.map(_=>({..._,station:rf(_)})),l=Xc({allGarments:a},n),u=new Map(l.map(_=>[_.id,_])),d=c.filter(_=>!u.has(_.id)),h=new Map(d.map(_=>[_.id,_])),f=o.map((_,g)=>({..._,previewIds:_.previewIds.map((p,y)=>u.has(p)?p:sf[g%12].previewIds[y]),lookbookIds:(_.lookbookIds??[]).filter(p=>h.has(p)).slice(0,3)})),m=new Map(a.map(_=>[_.id,_]));return{garments:l,allGarments:a,allItems:m,themes:f,items:u,lookbooks:d,lookbookMap:h,poolMode:n}}var $n=i=>pt(i,"bean",36),U0=["\u9AD8\u5B9A\u76F4\u552E","\u9053\u5177","\u80CC\u666F","\u793C\u7269","\u73B0\u91D1"],O0=["\u6BCF\u65E5","\u5728\u7EBF\u65F6\u957F","\u4EFB\u52A1"],F0=["bean","board","wheel","gift","cash"],B0=["clock","gift","board"];function lf(i,e,t,n,s,r,o=""){return wt(i,`<nav>${e.map((c,a)=>ae(s+":"+a,Re(t[a],46)+c,n===a?"pink":"")).join("")}</nav><section class="page">${r}</section>${o}`,"club")}var cf=(i,e)=>`<div class="ribbonTitle">${i}<div>${us(e,"bean")}</div></div>`;function uf(i){let{state:e,ui:t,draw:n,open:s,modal:r,pay:o,editor:c,audio:a}=i,{player:l,commerce:u,session:d,catalog:{allItems:h,allGarments:f,lookbooks:m,lookbookMap:_}}=e,g=()=>sa(l),p=(F=0)=>{t.tab=+F,r("shop")},y=(F=0)=>{t.reward=+F,r("gift")};function E(){let F=_.get("rr43_11")??h.get("g19");return`<div class="vipPage">
   <div class="showcase"><div>${Re("crown",56)} VIP \u5C0A\u4EAB\u5178\u85CF</div>${F?Mt(F,!0)+"<small>\u2726 \u68A6\u5E7B\u9AD8\u5B9A\u793C\u670D \u2726</small>":"<small>\u672C\u671F\u5DF2\u552E\u7F44</small>"}</div>
   <div class="features"><h2>${Re("crown",60)} \u8D35\u5BBE\u4E13\u4EAB\u7279\u6743</h2>
   ${["\u8FDB\u5165 VIP \u5C55\u5385\uFF0C\u9009\u8D2D\u9650\u5B9A\u5355\u54C1","\u5168\u5E97\u5546\u54C1\u4EAB\u53D7 10% \u6298\u6263","\u7559\u8D27\u9501\u5355\uFF0C\u4FDD\u7559\u81F3\u4E0B\u6B21\u4E0A\u65B0","\u6BCF\u65E5\u9886\u53D6 750 \u73B0\u91D1","\u7ED3\u7B97\u73B0\u91D1\u989D\u5916 +25%","VIP \u4E13\u5C5E\u94ED\u724C\u4E0E 5 \u4E2A\u989D\u5916\u753B\u518C\u680F\u4F4D"].map((ee,xe)=>`<div>${Re(["shop","cash","lock","gift","cup","album"][xe],43)} ${ee}</div>`).join("")}
   ${l.vip?ae("open:vip_lounge","\u8FDB\u5165 VIP \u5C55\u5385","green"):ae("activate",$n($t.vip)+" \u5F00\u901A VIP","green")}</div></div>`}function T(F){if(!F){let xe=e.store.stock.shelves.paid_corner;return cf("\u672C\u671F\u9AD8\u5B9A\u63A8\u8350",l)+'<div class="coutureGrid">'+xe.map(V=>{let me=h.get(V);return ae("find:"+V,Mt(me)+"<strong>"+at(me.name)+"</strong>"+$n(u.price(me)))}).join("")+(xe.length?"":"<p>\u672C\u671F\u5DF2\u552E\u7F44</p>")+"</div>"}let ee=cf(["","\u5B9E\u7528\u9053\u5177","\u7A7F\u642D\u677F\u80CC\u666F","\u4EBA\u6C14\u793C\u7269","\u65F6\u5C1A\u73B0\u91D1\u5305"][F],l);return F===1?ee+`<div class="passes">${Object.entries(vi).map(([xe,[V,me,B,U]])=>`<div>${Re(U,54)}<div>${V}<small>${B}</small></div>${ae("pass:"+xe,l.passes[xe]?"\u2713 \u5DF2\u5F00\u901A":$n(me),l.passes[xe]?"":"green")}</div>`).join("")}</div>`:F===4?ee+`<div class="cashLine">\u73B0\u91D1\u4F59\u989D\u3000${pt(l.cash)}</div><div class="packs">${Xs.map(([xe,V,me],B)=>ae("exchange:"+B,`<em class="btn ${B?"pink":"gold"}">${me}</em>${ga(B)}<b>${zt(xe)}</b><span class="btn green">${$n(V)}</span>`,"pack")).join("")}</div>`:F===2?ee+`<div class="bgGrid">${$s.slice(4).map((xe,V)=>ae("paper:"+(V+4),pa(V+4)+xe+(l.vip||l.passes["bg"+(V+4)]?'<span class="bgStatus">'+((e.phase==="edit"?e.run.board.bg:l.background)===V+4?"\u4F7F\u7528\u4E2D":"\u5DF2\u62E5\u6709")+"</span>":'<span class="btn green">'+$n(hs[V+4])+"</span>"))).join("")}</div>`:ee+`<div class="presents">${Pc.map(([xe,V,me,B],U)=>ae("send:"+U,`<b>${V}</b>${xe}<small>\u4EBA\u6C14 +${zt(B)}</small><span class="btn green">${U>1?$n(me):U===0?"\u6BCF\u65E5\u514D\u8D39":pt(me)}</span>`)).join("")}</div><p>\u9001\u7ED9\u672C\u573A\u9020\u578B\u5E08\uFF0C\u4E3A\u81EA\u5DF1\u7D2F\u79EF\u4EBA\u6C14\u3002\u91D1\u8C46\u793C\u7269\u9644\u5E26\u5168\u5C4F\u64AD\u62A5\u3002</p>`}function v(F){let ee=ds(),xe=Uc(l,ee),V=l.lastDay===ee;if(F===1){let me=ua.reduce((B,[,U])=>B+U,0);return`<div class="ribbonTitle">\u5728\u7EBF\u65F6\u957F</div><div class="timeRewards">
        <aside>${Re("gift",146)}<strong data-elapsed></strong>\u5DF2\u5728\u7EBF
        <small>\u5168\u90E8\u5956\u52B1</small><b>+${zt(me)} \u73B0\u91D1</b></aside>
        <section>${ua.map(([B,U],J)=>{let ge=d.taken["time"+J];return ae("claim:time"+J,`<span>${B} \u5206\u949F</span><strong>${Re(J===11?"gift":"cash",42)} +${U}</strong>
          <small data-online="${B*60}">${ge?"\u2713 \u5DF2\u9886\u53D6":"\u8FDB\u884C\u4E2D"}</small>`,ge?"taken":"")}).join("")}</section></div>
        <div class="hourTrack"><i></i><b></b></div>`}return F===2?'<div class="ribbonTitle">\u672C\u5C40\u4EFB\u52A1</div><div class="missions">'+Nc.map(([me,B,U,J],ge)=>{let Ae="task"+ge,ye=d[B]>=U;return`<div>${Re("board",61)}<div>${me}<small>${Math.min(d[B],U)} / ${U}</small></div>+${pt(J)}${ae("claim:"+Ae,d.taken[Ae]?"\u5DF2\u9886\u53D6":ye?"\u9886\u53D6":"\u8FDB\u884C\u4E2D",ye&&!d.taken[Ae]?"green":"")}</div>`}).join("")+"</div>":`<div class="ribbonTitle">${Re("gift",52)} \u8FDE\u7EED\u7B7E\u5230 7 \u5929</div>
  <div class="days">${Lc.map((me,B)=>`<div class="${B===xe?"currentDay":""}"><div>\u7B2C ${B+1} \u5929</div>
   ${ga([0,1,2,2,3,3,4][B])}
   <small>\u65F6\u5C1A\u73B0\u91D1</small>
   <b>+${zt(me)}</b>${B<xe||B===xe&&V?"<em>\u2713</em>":""}</div>`).join("")}</div>
   ${ae("claim:daily",V?"\u4ECA\u65E5\u5DF2\u9886\u53D6":Re("gift",43)+" \u9886\u53D6","green claimDay")}
   <div class="extras">${ae("claim:group",Re("heart",43)+" \u5173\u6CE8 / \u8BA2\u9605 / \u70B9\u8D5E\u4F5C\u8005 "+(l.group?"\u5DF2\u9886\u53D6":"+"+pt(250,"cash",37)),"pink")}${ae("claim:vip",Re("crown",49)+" VIP \u6BCF\u65E5 "+(l.vipDay===ee?"\u5DF2\u9886\u53D6":"+"+pt(750,"cash",37)),"gold")}</div>`}function b(F=!1){let ee=!!t.private,xe=(V,me,B)=>ae("privacy:"+Number(V),Re(B,37)+me,ee===V?"pink":"");return wt("\u6211\u7684\u9020\u578B\u4E66",`<header class="bookBar">
       <strong>${Re("album",42)} ${l.album.length} / ${g()} \u9020\u578B</strong>
       ${xe(!1,"\u516C\u5F00","eye")}${xe(!0,"\u79C1\u4EBA","lock")}
       <b>\u2661 ${l.album.reduce((V,me)=>V+(me.likes||0),0)}</b>
       ${l.holds.size?ae("holds","\u6211\u7684\u7559\u8D27 \xB7 "+l.holds.size,"gold"):""}
       ${ae("slots",Re("album",40)+"\u66F4\u591A\u680F\u4F4D","green")}
      </header><div class="books">
        ${ae("board",'<span><i class="btn pink">'+Re("plus",45)+"</i></span>\u5168\u65B0\u9020\u578B","newLook")}
        ${l.album.map((V,me)=>!!V.private===ee?ae("read:"+me,Pn(V.board,!1,!0)+at(V.title)):"").join("")}
      </div>
      ${F?`<section class="expandAlbum" role="dialog" aria-label="\u6269\u5C55\u753B\u518C"><h2>\u6269\u5C55\u753B\u518C</h2>
        <p>\u6C38\u4E45\u589E\u52A0 5 \u4E2A\u9020\u578B\u680F\u4F4D\uFF0C\u5F53\u524D\u5171 ${g()} \u4E2A\u3002</p>
        ${ae("album","\u53D6\u6D88")}${ae("addSlots",$n($t.slots)+" \u786E\u8BA4\u6269\u5C55","green")}</section>`:""}`,"library"+(F?" expanding":""))}function x(){return wt("\u670D\u52A1\u5668",`<div class="serverCards">${Object.entries(In).map(([F,ee])=>{let xe=l.mode===F,V=F==="pro"&&yi(l)<15;return`<section><h2><i>${Re(ee.icon,65)}</i>${ee.name}</h2>
      <p>${ee.desc}</p><strong>${xe?"\u5F53\u524D\u6240\u5728 \xB7 ":""}${zt(ee.online)} \u4EBA\u5728\u7EBF</strong>
      ${ae("mode:"+F,V?Re("lock",39)+" Lv.15 \u89E3\u9501":xe?"\u2713 \u5F53\u524D\u6240\u5728":"\u5207\u6362\u8D5B\u573A",V?"locked":xe?"green":"pink")}</section>`}).join("")}</div>`,"servers")}let S={tab:"items",wave:"all",cat:"all",page:0},I={common:"\u666E\u901A",rare:"\u7A00\u6709",epic:"\u53F2\u8BD7",couture:"\u9AD8\u5B9A"},A="\u5168\u90E8 \u4E0A\u88C5 \u534A\u88D9 \u88E4\u88C5 \u8FDE\u8863\u88D9 \u5916\u5957 \u978B\u5C65 \u5305\u888B \u73E0\u5B9D \u914D\u9970 \u7F8E\u5986".split(" "),L=F=>l.owned.has(F.id);function O(F,ee=!1){let xe=L(F)?"\u5DF2\u62E5\u6709":ee?"\u5F85\u6DD8\u8D27":"\u672A\u89E3\u9501",V=ti[Gt.indexOf(F.station)];return ae("find:"+F.id,Mt(F)+`<div><b>${I[F.rarity]}</b> \xB7 ${xe}</div><small>${at(F.name)}</small><span>${V}</span>`,"itemCard "+F.rarity+(F.name.length>16?" longName":"")+(L(F)?" collected":""),F.name)}function N(F){return ae("look:"+F.id,Mt(F)+"<small>"+at(F.name)+"</small>","inspiration")}function z(){let F=_.get(t.lookId),ee=[...new Set([...F.splitItemIds,...F.nativeItemIds??[]])].map(xe=>h.get(xe)).filter(Boolean);return wt(F.name,`<div class="outfit">
      <div>${Mt(F,!0)}<strong>${F.styles.slice(0,3).map(at).join(" \xB7 ")}</strong></div>
      <section><div class="partsTitle">\u5173\u8054\u5355\u54C1\u3000${ee.length} \u4EF6\u3000\xB7\u3000\u5DF2\u62E5\u6709 ${ee.filter(L).length}</div>
      <div class="parts">${ee.map(xe=>O(xe,!0)).join("")||"<p>\u8FD9\u5957\u7A7F\u642D\u4EC5\u4F9B\u7075\u611F\u53C2\u8003\uFF0C\u6682\u65E0\u5173\u8054\u5355\u54C1\u3002</p>"}</div></section>
    </div>${ae("discover","\u8FD4\u56DE\u56FE\u9274","pink")}`,"lookDetail")}function K(){let{tab:F,wave:ee,cat:xe}=S,V=F==="looks",me=f.filter(L).length,B=V?m:f.filter(ue=>(ee==="all"||ee==="s1"==(ue.releaseWave==="S1_LAUNCH"))&&(xe==="all"||ue.category===xe)),U=V?12:24,J=Math.max(1,Math.ceil(B.length/U)),ge=S.page=Math.max(0,Math.min(J-1,S.page)),Ae=B.slice(ge*U,(ge+1)*U),ye=`<nav class="discoveryTabs">
      ${ae("catalogTab:items",Re("wardrobe",37)+"\u5355\u54C1\u56FE\u9274\uFF08"+zt(f.length)+"\uFF09",V?"":"pink")}
      ${ae("catalogTab:looks",Re("album",37)+"\u7A7F\u642D\u7075\u611F\uFF08"+m.length+" \u5957\uFF09",V?"pink":"")}
      <strong>\u5DF2\u62E5\u6709 ${zt(me)}\u3000\xB7\u3000\u672A\u89E3\u9501 ${zt(f.length-me)}</strong>
      <progress value="${me}" max="${f.length}"></progress></nav>`,De=`<div class="waves">${[["all","\u5168\u90E8 "+zt(f.length)],["s1","\u7ECF\u5178\u5E38\u9A7B"],["reserve","\u5178\u85CF\u6269\u5145"]].slice(0,f.length<480?1:3).map(([ue,ve])=>ae("wave:"+ue,ve,ee===ue?"pink":"")).join("")}
      <span>\u6536\u96C6\u5956\u52B1</span>${Dc.filter(ue=>ue<=f.length).map(ue=>ae("claim:goal"+ue,Re(l.redeemed["goal"+ue]?"chestOpen":"chest",36)+ue+" \u4EF6"+(l.redeemed["goal"+ue]?" \u2713":""),me>=ue&&!l.redeemed["goal"+ue]?"green readyChest":"","\u9886\u53D6 "+ue*10+" \u73B0\u91D1")).join("")}</div>
      <nav class="catList">${["all",...Hc].map((ue,ve)=>ae("catalogCat:"+ue,A[ve],xe===ue?"pink":"")).join("")}</nav>`,Ce=`<footer class="pager">\u5171 ${zt(B.length)} ${V?"\u5957":"\u4EF6"}
      ${ae("turn:0","\u9996\u9875")} ${ae("turn:"+(ge-1),"\u4E0A\u4E00\u9875")}<b>${ge+1} / ${J}</b>
      ${ae("turn:"+(ge+1),"\u4E0B\u4E00\u9875")} ${ae("turn:"+(J-1),"\u672B\u9875")}</footer>`,je=[0,1].map(ue=>m[(ge*2+ue+(ue?28:6))%m.length]).filter(Boolean),W=V?'<div class="inspirations">'+Ae.map(N).join("")+"</div>":De+`<div class="catalogSpread"><div class="discovery">${Ae.map(ue=>O(ue)).join("")||"<p>\u6682\u65E0\u8BE5\u7C7B\u5355\u54C1</p>"}</div>
      <aside><b>\u2726\u3000\u7075\u611F\u7CBE\u9009\u3000\u2726</b>${je.map(N).join("")}${ae("catalogTab:looks","\u5168\u90E8\u7A7F\u642D \u203A","gold")}</aside></div>`;return wt("\u56FE\u9274",ye+W+Ce,"catalogView")}function q(F,ee){S[F]=ee,F!=="page"&&(S.page=0),r("discover")}function Y(F){let ee=fs.map((xe,V)=>({name:xe,i:V,value:F?V?[0,1890,3588,977,2286,680][V]:l.popularity:V?l.scores[xe]||0:l.stars})).sort((xe,V)=>V.value-xe.value);return wt("\u6392\u884C\u699C",`<div class="summary">${ae("rankTab:0","\u672C\u670D\u9B45\u529B\u661F\u699C",F?"":"pink")}${ae("rankTab:1","\u5168\u670D\u4EBA\u6C14\u699C",F?"pink":"")}</div><div class="leaders">${ee.map(({name:xe,i:V,value:me},B)=>`<div>${["\u{1F947}","\u{1F948}","\u{1F949}"][B]||B+1}\u3000${jr[V]}\u3000${xe}${!V&&l.vip?" \xB7 VIP":""}<b>${F?"\u2665":"\u2605"} ${zt(me)}</b></div>`).join("")}</div><small>\u79BB\u7EBF\u6A21\u62DF\u699C \xB7 ${F?"\u8D60\u9001\u793C\u7269\u63D0\u5347\u4EBA\u6C14":"\u53C2\u8D5B\u8D62\u53D6\u9B45\u529B\u661F"}</small>`)}function oe(F){switch(F){case"albumFull":return wt("\u753B\u518C\u5DF2\u6EE1","<p>\u53EF\u8FD4\u56DE\u7EE7\u7EED\u7F16\u8F91\uFF0C\u6216\u653E\u5F03\u672C\u6B21\u521B\u4F5C\u3002</p>"+ae("continue","\u653E\u5F03\u521B\u4F5C"));case"info":return wt(e.lastTheme.name,`<div class="summary">${e.lastTheme.keywords.map(at).join(" \xB7 ")}</div><p>${at(e.lastTheme.hint)}</p>${ae("close","\u77E5\u9053\u4E86","pink")}`);case"colors":return wt("\u9009\u62E9\u989C\u8272",'<div class="colorBox">'+c.colors()+"</div>");case"capacity":return wt("30 \u683C\u5927\u7A7F\u642D\u677F","<p>\u6C38\u4E45\u6269\u5145\u81F3 30 \u4EF6\uFF0C\u4FDD\u7559\u5F53\u524D\u642D\u914D\uFF0C\u7EE7\u7EED\u6DFB\u52A0\u5355\u54C1\u3002</p>"+ae("pass:large",$n(vi.large[1])+" \u5F00\u901A","green"));case"trial":return wt("\u4FDD\u7559\u8BD5\u7528\u67D3\u8272\uFF1F","<p>\u89E3\u9501\u67D3\u8272\u5957\u88C5\u5373\u53EF\u6C38\u4E45\u4FDD\u7559\uFF0C\u4E5F\u53EF\u4EE5\u8FD8\u539F\u539F\u8272\u540E\u7EE7\u7EED\u3002</p>"+ae("strip","\u6E05\u9664\u8BD5\u67D3\u5E76\u7EE7\u7EED")+ae("pass:dye",$n(vi.dye[1])+" \u89E3\u9501\u5E76\u7EE7\u7EED","green"));case"unlockBg":return wt($s[t.background],pa(t.background)+ae("vip","\u5F00\u901A VIP","gold")+ae("paper:"+t.background,$n(hs[t.background])+" \u89E3\u9501\u80CC\u666F","green"));case"vip":return wt("\u8D35\u5BBE VIP \u4E13\u4EAB\u7279\u6743",E(),"vipOnly");case"cheer":return wt("\u9001\u7ED9 "+e.run.entries[e.run.page].name,T(3),"cheerPanel");case"shop":return lf("\u65D7\u8230\u5546\u5E97",U0,F0,t.tab??0,"tab",T(t.tab??0));case"gift":return lf("\u5956\u52B1",O0,B0,t.reward,"rewards",v(t.reward));case"bean":return wt(t.gap?"\u91D1\u8C46\u4E0D\u8DB3":"\u91D1\u8C46\u4F59\u989D",`<div class="summary">${$n(l.bean)} \u91D1\u8C46</div>
        <p>${t.gap?"\u8FD8\u5DEE "+t.gap+" \u91D1\u8C46\u3002":""}\u5F53\u524D\u4E3A\u6F14\u793A\u94B1\u5305\uFF0C\u53EF\u8BD5\u8D2D\u5546\u54C1\uFF0C\u4E0D\u6D89\u53CA\u771F\u5B9E\u4ED8\u6B3E\u3002</p>${ae("close","\u77E5\u9053\u4E86","pink")}`);case"servers":return x();case"slots":return b(!0);case"zoom":{let ee=l.top3Looks[t.zoom];return wt(["\u51A0\u519B","\u4E9A\u519B","\u5B63\u519B"][t.zoom]+" \xB7 "+at(ee.name),'<div class="enlarged">'+Pn(ee.board,!1,!0)+"</div>"+[1,0,2].map(xe=>ae("zoom:"+xe,["\u51A0\u519B","\u4E9A\u519B","\u5B63\u519B"][xe],t.zoom===xe?"gold":"")).join(""))}case"album":return b();case"read":case"removeLook":{let ee=l.album[t.look];return wt(F==="read"?ee.title:"\u786E\u5B9A\u79FB\u9664\u8FD9\u5F20\u9020\u578B\uFF1F",`<div class="readLook">${Pn(ee.board,!1,!0)}</div>${ae("album","\u8FD4\u56DE\u753B\u518C")}${ae("visibility",ee.private?"\u8BBE\u4E3A\u516C\u5F00":"\u8BBE\u4E3A\u79C1\u4EBA","gold")}${ae("remix","\u7F16\u8F91\u9020\u578B","pink")}${ae(F==="read"?"removeLook":"erase",F==="read"?"\u79FB\u9664":"\u786E\u8BA4\u79FB\u9664")}`)}case"lookDetail":return z();case"discover":return K();case"rank":return Y(0);case"popular":return Y(1);case"settings":case"more":return wt("\u66F4\u591A\u4E0E\u8BBE\u7F6E",`<div class="level"><b>${Re("cup",56)} \u7B49\u7EA7 Lv.${yi(l)}</b><span>\u7ECF\u9A8C ${l.xp%250} / 250</span>
          <progress value="${l.xp%250}" max="250"></progress>
          <p>\u8FBE\u5230 Lv.15 \u89E3\u9501\u300C\u4E13\u4E1A\u7248\u300D\u8D5B\u573A \xB7 6 \u5206\u949F / 1.5\xD7 \u73B0\u91D1 / 20 \u4EF6\u5BB9\u91CF</p>
          <small>\u6BCF\u8F6E\u53C2\u8D5B +50 \u7ECF\u9A8C\uFF0C\u6BCF\u6B21\u5347\u7EA7\u8D60\u9001 ${ra} \u73B0\u91D1</small></div>
          <div class="settingsGrid">${[["music","\u80CC\u666F\u97F3\u4E50"],["effects","\u4EA4\u4E92\u97F3\u6548"]].map(([ee,xe])=>ae("setting:"+ee,xe+"\u3000"+(l.settings[ee]?"\u5F00":"\u5173"),l.settings[ee]?"green":"")).join("")}
          ${l.mode==="free"?ae("servers","\u5207\u6362\u8D5B\u573A","pink"):ae("toggle",l.joined?"\u53D6\u6D88\u62A5\u540D":"\u62A5\u540D\u4E0B\u8F6E","pink")}</div>
          <input id="coupon" placeholder="\u8F93\u5165\u5151\u6362\u7801" maxlength="24">${ae("redeem","\u5151\u6362","green")}`,"settingsPanel");default:return null}}function $(F){if(F==="vip"&&!l.vip)return r("vip");let ee=Nd(e,F);ee?(a.fx("buy"),n(),ct("\u5DF2\u9886\u53D6\u3000+"+pt(ee))):ct("\u5C1A\u672A\u8FBE\u6210\u6216\u5DF2\u7ECF\u9886\u53D6")}return{handlers:{shop:()=>p(),tab:p,gift:()=>y(),rewards:y,claim:$,mode:F=>{if(F==="pro"&&yi(l)<15)return ct("\u8FBE\u5230 Lv.15 \u5373\u53EF\u8FDB\u5165\u4E13\u4E1A\u7248");e.switchMode(F,Date.now()/1e3)?ct("\u5DF2\u5207\u6362\u81F3"+In[F].name):r(null)},privacy:F=>{t.private=!!+F,r("album")},visibility:()=>{let F=l.album[t.look];t.private=F.private=!F.private,e.save(),r("read")},addSlots:()=>o(()=>u.spend($t.slots,()=>l.slots+=5,"bean","album.slots"),()=>{e.modal="album",n(),ct("\u5DF2\u589E\u52A0 5 \u4E2A\u9020\u578B\u680F\u4F4D")}),pass:F=>{if(l.passes[F])return ct("\u5DF2\u62E5\u6709\u6B64\u9053\u5177");let ee=e.modal==="trial";o(()=>u.spend(vi[F][1],()=>l.passes[F]=!0,"bean","pass."+F),()=>{if(a.fx("buy"),ee)return i.finish();let xe=e.modal==="capacity"&&F==="large"&&h.get(t.pendingLayer);if(t.pendingLayer=null,e.modal!=="shop"&&(e.modal=null),xe)return c.add(xe);n(),ct("\u5DF2\u5F00\u901A \xB7 "+vi[F][0])})},paper:F=>{let ee=+F,xe=()=>{l.background=ee,e.save(),e.phase==="edit"?c.changeBg(ee):n()};if(l.vip||l.passes["bg"+F])return xe();o(()=>u.spend(hs[ee],()=>l.passes["bg"+F]=!0,"bean","bg."+F),()=>{a.fx("buy"),xe(),ct("\u5DF2\u89E3\u9501 \xB7 "+$s[ee])})},send:F=>{let[ee,xe,V,me]=Pc[F],B=ds();if(+F==0&&l.roseDay===B)return ct("\u4ECA\u5929\u5DF2\u8D60\u9001\u514D\u8D39\u73AB\u7470");o(()=>u.spend(V,()=>{l.popularity+=me,+F||(l.roseDay=B)},+F>1?"bean":"cash","gift."+F),()=>{e.modal==="cheer"?r(null):n(),a.fx("cheer");let U=e.phase==="review"?"\u9001\u7ED9"+e.run.entries[e.run.page].name:"\u9001\u51FA";ct(`<span class="broadcast">${xe}\u3000${U}\u300C${ee}\u300D\u3000\u4EBA\u6C14 +${zt(me)}\u3000${xe}</span>`)})},redeem:()=>{let F=rt("#coupon").value.trim().toUpperCase();if(!["THRIFT888","SUGAR2026"].includes(F))return ct("\u5151\u6362\u7801\u65E0\u6548");$(F)},setting:F=>{l.settings[F]=!l.settings[F],a.sync(),e.save(),i.debugBar(),n()},read:F=>{t.look=+F,r("read")},erase:()=>{l.album.splice(t.look,1),e.save(),r("album")},remix:()=>i.practice(l.album[t.look]),catalogTab:F=>q("tab",F),wave:F=>q("wave",F),catalogCat:F=>q("cat",F),turn:F=>q("page",Number(F)),look:F=>{t.lookId=F,r("lookDetail")},find:F=>{if(l.owned.has(F)){t.inspectBack=e.modal,t.id=F,r("inspect");return}let ee=h.get(F).station;l.stock.shelves[ee].includes(F)?s(ee,F):ct("\u6682\u672A\u5230\u8D27\uFF0C\u8BF7\u7B49\u4E0B\u6B21\u4E0A\u65B0")},rankTab:F=>r(+F?"popular":"rank"),saveLook:()=>{let F=e.run;if(!F||F.saved||!F.practice&&(!F.me||e.phase!=="result"))return;if(!F.board.layers.length)return ct("\u8BF7\u5148\u4E3A\u9020\u578B\u6DFB\u52A0\u5355\u54C1");if(!F.editing&&l.album.length>=g())return ct("\u753B\u518C\u5DF2\u6EE1\uFF0C\u8BF7\u5148\u79FB\u9664\u65E7\u9020\u578B");let ee=structuredClone(F.practice?F.board:F.me.board);F.editing?F.editing.board=ee:(F.practice||(t.private=!1),l.album.unshift({title:F.practice?"\u81EA\u7531\u642D\u914D "+(l.album.length+1):e.lastTheme.name,theme:e.lastTheme.id,board:ee,private:!!t.private})),F.saved=!0;let xe=e.save();n(),ct(xe?"\u5DF2\u4FDD\u5B58\u81F3\u6211\u7684\u9020\u578B\u4E66":"\u5B58\u50A8\u4E0D\u53EF\u7528\uFF0C\u4EC5\u672C\u6B21\u4F1A\u8BDD\u53EF\u67E5\u770B")}},dialog:oe}}var hf=[[53,57,60,64,67],[52,55,59,62,67],[50,53,57,60,64],[48,53,55,58,62],[53,57,60,64,69],[52,55,59,62,65],[50,53,57,60,65],[48,52,55,59,62]],k0=[[69,67],[64,62],[65,69],[67,62],[72,69],[67,65],[64,60],[62,64]];function df(i){let e,t,n,s,r,o=0;function c(){e&&(t.gain.setTargetAtTime(i.music?.31:0,e.currentTime,.03),n.gain.setTargetAtTime(i.effects?.55:0,e.currentTime,.02))}function a(){if(window.AudioContext){if(!e){e=new AudioContext;let m=e.createBiquadFilter(),_=e.createDynamicsCompressor();m.type="lowpass",m.frequency.value=1390,m.Q.value=.36,m.connect(_).connect(e.destination),t=e.createGain(),n=e.createGain(),t.connect(m),n.connect(m),s=e.createBuffer(1,e.sampleRate,e.sampleRate);let g=s.getChannelData(0);for(let p=0;p<g.length;p++)g[p]=Math.random()*2-1;r=e.currentTime+.08,c(),h(),setInterval(h,180)}e.state==="suspended"&&e.resume()}}for(let m of["pointerdown","keydown"])window.addEventListener(m,a,{capture:!0});document.addEventListener("visibilitychange",()=>{document.hidden?e==null||e.suspend():e==null||e.resume()});function l(m,_,g,p,y,E=.022){let T=e.createGain();T.gain.setValueAtTime(0,g),T.gain.linearRampToValueAtTime(p,g+E),T.gain.exponentialRampToValueAtTime(1e-4,g+y),m.connect(T).connect(_),m.start(g),m.stop(g+y+.03)}function u(m,_,g,p,y){let E=440*2**((m-69)/12);for(let[T,v,b]of[[1,1,1],[2.003,.19,.43],[3.01,.05,.22]]){let x=e.createOscillator();x.frequency.value=E*T,l(x,y,_,g*v,p*b)}}function d(m,_,g){let p=e.createBufferSource();p.buffer=s,l(p,g,m,_,.32,.056)}function h(){if(r<e.currentTime&&(r=e.currentTime+.05),r>e.currentTime+.45)return;let m=60/76,_=o++%8;if(i.music){hf[_].forEach((g,p)=>u(g,r+p*.021,p?.083:.155,3.5,t)),u(hf[_][0],r+m*2.04,.092,1.87,t),k0[_].forEach((g,p)=>u(g,r+m*(1.56+p*1.27),.085,1.95,t));for(let g of[1.01,3.02])d(r+m*g,.048,t)}r+=4*m}function f(m,_){if(!e||!i.effects)return;let g=e.currentTime+.008;(m==="cloth"||m==="lid")&&(d(g,.26,n),d(g+.104,.18,n));let p={buy:[60,64,69],dye:[62,67,71],lid:[48,55],rate:[[53,57,60,64,67][_-1]],cheer:[53,57,60,64,67,72],tap:[57]}[m];p==null||p.forEach((y,E)=>u(y,g+E*.073,m==="tap"?.057:.153,m==="cheer"?2.35:m==="tap"?.17:.86,n))}return{fx:f,sync:c,get context(){return e}}}var ff=10,z0=1.2,gs=5.98;function pf(i,e,t){let{player:n,catalog:s}=i;function r(h,f,m=0){Object.assign(i,{phase:h,modal:null,station:null,selected:null,end:f+m}),i.onChange("phase")}function o(h,f,m=!1,_={layers:[],bg:n.background}){n.starter||(Ld(n,s.allItems,["g03","g05","g09","g10","g14","g15","g13","g75"]),n.starter=!0,i.save()),i.lastTheme=h,i.run={board:structuredClone(_),practice:m,page:0,ratings:{},watch:0,saved:!1},r("edit",f,m?1/0:In[n.mode].seconds),i.onBoard(h)}function c(h){if(i.phase!=="edit")return;let f=i.run;if(!n.passes.dye)for(let m of f.board.layers)m.hue=0;if(f.practice)return u(h);f.entries=[{name:fs[0],board:structuredClone(f.board)},...Gd(s,i.lastTheme,e)],r("loading",h,z0)}function a(h){let f=i.run;return i.phase!=="review"||!f.page||!Number.isInteger(h)||h<1||h>5?!1:(f.ratings[f.page]||i.session.votes++,f.ratings[f.page]=h,!0)}function l(h){if(i.phase!=="review")return;let f=i.run;if(f.page){f.page=(f.page+1)%f.entries.length,f.watch+=25,r("review",h,ff);return}f.rows=Vd(f.entries,f.ratings,s.allItems,i.lastTheme,n,f.watch),f.me=f.rows.find(p=>!p.i);let m=yi(n);n.xp+=50,f.levelBonus=(yi(n)-m)*ra,f.payout=f.me.total+f.levelBonus,n.cash+=f.payout,n.top3Looks=structuredClone(f.rows.slice(0,3).map(({name:p,board:y,stars:E})=>({name:p,board:y,stars:E}))),n.stars+=f.me.stars,i.session.rounds++;for(let p of f.rows)p.i&&(n.scores[p.name]=(n.scores[p.name]||0)+p.stars);let{name:_,board:g}=f.rows[0];n.champion={name:_,board:g,ids:g.layers.map(p=>p.id)},i.save(),i.onChange("champion"),r("podium",h,gs)}function u(h){i.run=null,r("lobby",h,n.mode==="free"?1/0:t)}function d(h){i.phase==="edit"&&!i.run.practice?c(h):i.phase==="loading"?(i.run.page=1,r("review",h,ff)):i.phase==="review"?l(h):i.phase==="podium"&&r("result",h)}return{begin:o,submit:c,rate:a,nextPage:l,leave:u,advance:d}}var Ks=i=>i.category==="dresses"?0:i.category==="jewelry"?2:i.category==="shoes"?4:i.category==="beauty"||/发箍|头花|发饰|发夹|发带|发圈|发卡/.test(i.name)?5:["bags","extras"].includes(i.category)?3:1,G0=i=>[0,0,1,1,2,3][Ks(i)],ya=(i,e,t)=>e.filter((n,s)=>(i.garments===ni?[0,0,1,1,2,3][s]:G0(i.items.get(n)))===t),xa=600;function _a(i,e=Math.random){let t=i.slice();for(let n=t.length-1;n>0;n--){let s=Math.floor(e()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t}function V0(i,e){let t=2166136261;for(let n of i){let s=n.id+"@"+n.station+",";for(let r=0;r<s.length;r++)t=Math.imul(t^s.charCodeAt(r),16777619)}return"m4b/"+e+"/"+i.length+"/"+(t>>>0).toString(36)}function mf(i,e,t,n=Math.random,s={}){let{items:r}=i,o,c,a=s.theme,l=e.stock,u={shelves:{},versions:{},next:t+xa};function d(v){let b=Xc(i,v);if(b!==i.garments){i.allGarments??(i.allGarments=i.garments),i.garments=b,r.clear();for(let x of b)r.set(x.id,x)}if(i.poolMode=v,c=V0(b,v),o=Object.fromEntries(Gt.map(x=>[x,b.filter(S=>S.station===x)])),b===ni)for(let x of Gt){let S=o[x];for(let I of b){if(S.length>=6)break;!I.vipOnly&&!I.paidCorner&&!S.includes(I)&&x!=="paid_corner"&&S.push(I)}}u.stamp=c,u.poolMode=v}d(s.poolMode??i.poolMode??"all");let h=(l==null?void 0:l.stamp)===c&&Number.isFinite(l.next)&&Gt.every(v=>{var x,S;let b=(x=l.shelves)==null?void 0:x[v];return Number.isSafeInteger((S=l.versions)==null?void 0:S[v])&&Array.isArray(b)&&b.length<=6&&new Set(b).size===b.length&&b.every(I=>o[v].includes(r.get(I)))});h?Object.assign(u,l):e.holds.clear(),e.stock=u;function f(){let v=a??s.currentTheme??i.currentTheme??s.upcomingTheme??i.upcomingTheme,b=typeof v=="function"?v():v;return typeof b=="string"?i.themes.find(x=>x.id===b):b}function m(v,b){var L;if(b<=0||!v.length)return[];let x=_a(v,n);if(!((L=e.passes)!=null&&L.lucky)||b>=x.length)return x.slice(0,b);let S=O=>["rare","epic","couture"].includes(O.rarity),I=x.filter(S),A=Math.min(b,I.length,Math.floor(2*b*I.length/x.length+n()));return _a([...I.slice(0,A),...x.filter(O=>!S(O)).slice(0,b-A)],n)}function _(v,b,x,S=1){let I=u.versions[v]=(u.versions[v]||0)+S,A=new Set;for(let[q,Y]of e.holds)Y.station===v&&(Y.until<I||e.owned.has(q)||!o[v].includes(r.get(q))?e.holds.delete(q):A.size<6&&A.add(q));let L=Math.min(o[v].length,Math.max(b,A.size)),O=o[v].filter(q=>!A.has(q.id)&&!e.owned.has(q.id)),N=new Set(u.shelves[v]),z=(q,Y)=>{for(let oe of m(q,Math.min(Y,L-A.size)))A.add(oe.id)};if(v==="vip_lounge"&&i.garments!==ni){for(let q of[0,2,4,5,1,3]){if(A.size>=6||[...A].some($=>Ks(r.get($))===q))continue;let Y=$=>Ks($)===q,oe=O.filter($=>Y($)&&!N.has($.id));for(let $ of[oe.filter(ie=>Wc(ie,x)),oe,O.filter(Y),o[v].filter(Y)])if($.length){A.add(m($,1)[0].id);break}}u.shelves[v]=[...A].sort((q,Y)=>Ks(r.get(q))-Ks(r.get(Y)));return}if(x){let q=O.filter($=>Wc($,x)),Y=L===6?3:n()<.5?2:3,oe=q.filter($=>!N.has($.id));z(oe.length>=Y?oe:q,Y)}let K=v==="jewelry_case"?[q=>q.category==="bags",q=>/项链|颈链/.test(q.subCategory),q=>/耳环|耳坠|耳钉/.test(q.subCategory)]:v==="paid_corner"||v==="dresses_rack"?[q=>q.category==="dresses"]:[];for(let q of K){if(A.size>=L||[...A].some($=>q(r.get($))))continue;let Y=O.filter(q),oe=Y.filter($=>!N.has($.id));z(oe.length?oe:Y,1)}z(O.filter(q=>!A.has(q.id)&&!N.has(q.id)),L),z(O.filter(q=>!A.has(q.id)),L),z(o[v].filter(q=>e.owned.has(q.id)&&!A.has(q.id)),L),u.shelves[v]=[...A]}function g(v){let b=f(),x=new Set(["tops_bin","vip_lounge","shoes_box"]);for(let S of Gt)_(S,x.has(S)?6:5,b,v)}function p(v,b){if(b){_(b,b==="shoes_box"?6:b==="paid_corner"||n()<.5?5:6,f());return}g(1),u.next=v+xa}function y(v,b=t){return v===u.poolMode?!1:(d(v),p(b),!0)}function E(v){if(t=v,i.poolMode!==u.poolMode)return y(i.poolMode,v);if(v<u.next)return!1;let b=1+Math.floor((v-u.next)/xa);return g(b),u.next+=b*xa,!0}function T(v,b){let x=u.shelves[v];x.includes(b)&&x.splice(x.indexOf(b),1),e.holds.delete(b)}if(!h)p(t);else if(!E(t)){let v=u.shelves.vip_lounge;i.garments!==ni&&v.length===6&&new Set(v.map(b=>Ks(r.get(b)))).size<6&&_("vip_lounge",6,f(),0)}return{stock:u,refresh:p,tick:E,remove:T,setPoolMode:y,setTheme(v){a=v}}}var H0=["\u6843\u6843\u9171","Rin","\u5C0F\u718A\u8F6F\u7CD6","Miu","\u6817\u5B50","\u96FE\u5C9B\u84DD"];function gf(i){return H0.map((e,t)=>({name:e,time:1+t*2.38,choice:Math.floor(i()*3)}))}function W0(i,e){let t=[["\u6843\u6843\u9171",7,168,27,10,14,12,17],["\u96FE\u5C9B\u84DD",2,191,320,352,330,332,331],["\u6817\u5B50\u62FF\u94C1",1,174,287,358,338,393,343]],n=[[500,376,556],[500,848,218,4],[838,598,201,9],[157,502,186,-9],[793,215,244,12],[188,188,232,-8]],s=[[19,27,10,14,12,17],[20,9,11,16,15,13],[21,22,23,18,28,17]];return t.map(([r,o,...c],a)=>{var d,h;let l=i==null?void 0:i[a];if((h=(d=l==null?void 0:l.board)==null?void 0:d.layers)!=null&&h.length&&l.board.layers.every(f=>e.has(f.id))&&Number.isInteger(l.board.bg)&&l.board.bg>=0&&l.board.bg<8)return l;let u=c.map((f,m)=>{let _="g"+String(f).padStart(2,"0");return ps(e.has(_)?_:"g"+String(s[a][m]).padStart(2,"0"),n[m])});return{name:r,board:{bg:o,layers:u}}})}var bi=45,va=16;function xf(i,e,t,n=Math.random){let s=e.read(),r=()=>e.save(s);s.top3Looks=W0(s.top3Looks.length?s.top3Looks:[s.champion],i.allItems);let o=i.poolMode,c=mf(i,s,t,n,{poolMode:o}),a=Id(s,c,r),l={player:s,store:c,commerce:a,catalog:i,station:null,selected:null,phase:"lobby",end:s.mode==="free"?1/0:t+bi,switchMode(p,y){return!Object.hasOwn(In,p)||l.run||p===s.mode||p==="pro"&&yi(s)<15?!1:(s.mode=p,p!=="free"&&(s.joined=!0),Object.assign(l,{phase:"lobby",end:p==="free"?1/0:y+bi,modal:null,ballot:null}),r(),l.onChange("phase"),!0)},ballot:null,lastTheme:null,modal:null,history:[],session:{seconds:0,buys:0,rounds:0,votes:0,taken:{}},onBoard:()=>{},onChange:()=>{},save:r};c.setTheme(()=>{let p=l.ballot;return p?p.forced??p.choices[p.votes.indexOf(Math.max(...p.votes))]:l.lastTheme}),Object.assign(l,pf(l,n,bi)),r();function u(p,y=_a(i.themes,n).slice(0,3)){l.phase!=="lobby"||!s.joined||s.mode==="free"||(l.end=p+va,l.phase="vote",l.ballot={choices:y,votes:[0,0,0],choice:null,double:!1,forced:null,ai:gf(n),participating:s.joined},l.station=l.selected=null,l.modal="vote",l.onChange("start"))}function d(p){let y=l.ballot;if(!y||!y.participating||y.forced||!y.choices[p])return;let E=y.double?2:1;y.choice!==null&&(y.votes[y.choice]-=E),y.choice=p,y.votes[p]+=E,l.onChange("vote")}function h(){let p=l.ballot;p&&(p.choice!==null&&(p.votes[p.choice]-=p.double?2:1),p.choice=null,p.participating=!1,s.joined=!1,r(),l.modal=null,l.onChange("sit"))}function f(){let p=l.ballot;return!(p!=null&&p.participating)||p.double||p.forced?{error:"unavailable"}:a.spend($t.double,()=>{p.double=!0,p.choice!==null&&p.votes[p.choice]++},"bean","round.double")}function m(p){let y=l.ballot;return!(y!=null&&y.participating)||y.forced||!i.themes.includes(p)?{error:"unavailable"}:a.spend(s.passes.choose?0:$t.pick,()=>{y.forced=p},"bean","round.pick")}function _(p){if(c.tick(p)&&(l.selected=null,r(),l.onChange("stock")),l.phase==="lobby"&&(!s.joined||s.mode==="free")){p>=l.end&&(l.end=p+bi);return}l.phase==="lobby"&&p>=l.end?u(p):p>=l.end&&l.advance(p);let y=l.ballot;if(!y)return;for(;y.ai.length&&y.ai[0].time<=va-l.end+p;)y.votes[y.ai.shift().choice]++,l.onChange("vote");if(p<l.end)return;let E=l.lastTheme=y.forced??y.choices[y.votes.indexOf(Math.max(...y.votes))];l.history.unshift(E),l.history.length>10&&l.history.pop(),l.phase="lobby",l.ballot=null,l.end=p+bi,["vote","pick"].includes(l.modal)&&(l.modal=null),y.participating?l.begin(E,p):l.onChange("finish")}function g(p,y){s.champion={name:p,ids:y.filter(E=>i.allItems.has(E)).slice(0,6)},s.champion.ids.length&&(s.top3Looks[0]={name:p,board:{bg:7,layers:s.champion.ids.map((E,T)=>ps(E,[245+500*(T%2),175+320*Math.floor(T/2),282]))}}),r(),l.onChange("champion")}return Object.assign(l,{tick:_,start:u,choose:d,sit:h,boost:f,pick:m,champion:g})}var _f="sugar-rack.m1.v1";function $c(i){let e=!0;function t(){var s;try{let r=JSON.parse((i==null?void 0:i.getItem(_f))||"{}"),o=(c,a)=>Number.isSafeInteger(c)&&c>=0?c:a;return{cash:o(r.cash,1760),bean:o(r.bean,180),slots:o(r.slots,0),background:Number.isInteger(r.background)&&r.background>=0&&r.background<8&&(r.background<4||r.vip||(s=r.passes)!=null&&s["bg"+r.background])?r.background:0,top3Looks:Array.isArray(r.top3Looks)?r.top3Looks:[],mode:Object.hasOwn(In,r.mode)&&(r.mode!=="pro"||o(r.xp,0)>=3500)?r.mode:"classic",entries:Array.isArray(r.entries)?r.entries:[],contestVotes:r.contestVotes||{},vip:!!r.vip,owned:new Set(r.owned),holds:new Map(r.holds),stock:r.stock,champion:r.champion,claimed:r.claimed,passes:r.passes||{},fresh:r.fresh||{},favorites:r.favorites||{},seen:r.seen||{},xp:o(r.xp,0),stars:o(r.stars,0),popularity:o(r.popularity,0),album:Array.isArray(r.album)?r.album:[],starter:!!r.starter,settings:{music:!0,effects:!0,...r.settings,firstPerson:!1},streak:o(r.streak,0),roseDay:r.roseDay,lastDay:r.lastDay,vipDay:r.vipDay,group:!!r.group,redeemed:r.redeemed||{},scores:r.scores||{},joined:r.joined!==!1}}catch{return e=!1,$c(null).read()}}function n(s){try{return i==null||i.setItem(_f,JSON.stringify({...s,owned:[...s.owned],holds:[...s.holds]})),!!i}catch{e=!1}}return{read:t,save:n,get available(){return e}}}var dp=0,Nu=1,fp=2;var Uo=1,pp=2,Ur=3,Bn=0,_n=1,ln=2,Us=0,Or=1,Os=2,Du=3,Uu=4,mp=5;var Fs=100,gp=101,xp=102,_p=103,yp=104,vp=200,bp=201,Mp=202,Sp=203,Ou=204,Fu=205,wp=206,Tp=207,Ap=208,Ep=209,Rp=210,Cp=211,Ip=212,Pp=213,Lp=214,nl=0,il=1,sl=2,gr=3,rl=4,ol=5,al=6,ll=7,Bu=0,Np=1,Dp=2,hi=0,ku=1,zu=2,Gu=3,Vu=4,Hu=5,Wu=6,Xu=7,vu="attached",Up="detached",$u=300,Bi=301,ns=302,Bs=303,Oo=304,Ki=1e3,Dn=1001,xr=1002,It=1003,Fr=1004;var Fo=1005;var Zt=1006,El=1007;var di=1008;var Mn=1009,qu=1010,Yu=1011,Br=1012,Rl=1013,jn=1014,tn=1015,Rn=1016,Cl=1017,Il=1018,ks=1020,Zu=35902,Ku=35899,ju=1021,Ju=1022,Sn=1023,oi=1026,fi=1027,Pl=1028,Ll=1029,is=1030,Nl=1031;var Dl=1033,Bo=33776,ko=33777,zo=33778,Go=33779,Ul=35840,Ol=35841,Fl=35842,Bl=35843,kl=36196,zl=37492,Gl=37496,Vl=37488,Hl=37489,Vo=37490,Wl=37491,Xl=37808,$l=37809,ql=37810,Yl=37811,Zl=37812,Kl=37813,jl=37814,Jl=37815,Ql=37816,ec=37817,tc=37818,nc=37819,ic=37820,sc=37821,rc=36492,oc=36494,ac=36495,lc=36283,cc=36284,Ho=36285,uc=36286;var Ms=2300,Ss=2301,el=2302,bu=2303,Mu=2400,Su=2401,wu=2402,Op=2500;var Qu=0,Wo=1,kr=2,Fp=3200;var hc=0,Bp=1,ki="",Ot="srgb",pn="srgb-linear",mo="linear",St="srgb";var tl=7680;var kp=519,zp=512,Gp=513,Vp=514,eh=515,Hp=516,Wp=517,th=518,nh=519,ih=35044;var sh="300 es",Un=2e3,_r=2001;function X0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var $0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&($0.Float16Array=Float16Array);function q0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xp(){let i=yr("canvas");return i.style.display="block",i}var yf={},vr=null;function go(...i){let e="THREE."+i.shift();vr?vr("log",e,...i):console.log(e,...i)}function $p(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=$p(i);let e="THREE."+i.shift();if(vr)vr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function et(...i){i=$p(i);let e="THREE."+i.shift();if(vr)vr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function On(...i){let e=i.join(" ");e in yf||(yf[e]=!0,Ze(...i))}function qp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Yp={[nl]:nl,[sl]:al,[rl]:rl,[gr]:ol,[il]:il,[al]:sl,[ll]:ll,[ol]:gr},ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vf=1234567,fo=Math.PI/180,ws=180/Math.PI;function pi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function rh(i,e){return(i%e+e)%e}function Y0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Z0(i,e,t){return i!==e?(t-i)/(e-i):0}function po(i,e,t){return(1-t)*i+t*e}function K0(i,e,t,n){return po(i,e,1-Math.exp(-t*n))}function j0(i,e=1){return e-Math.abs(rh(i,e*2)-e)}function J0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Q0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function eg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function tg(i,e){return i+Math.random()*(e-i)}function ng(i){return i*(.5-Math.random())}function ig(i){i!==void 0&&(vf=i);let e=vf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sg(i){return i*fo}function rg(i){return i*ws}function og(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ag(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Xo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function lg(i,e,t,n,s){let r=Math.cos,o=Math.sin,c=r(t/2),a=o(t/2),l=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),h=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(c*u,a*d,a*h,c*l);break;case"YZY":i.set(a*h,c*u,a*d,c*l);break;case"ZXZ":i.set(a*d,a*h,c*u,c*l);break;case"XZX":i.set(c*u,a*m,a*f,c*l);break;case"YXY":i.set(a*f,c*u,a*m,c*l);break;case"ZYZ":i.set(a*m,a*f,c*u,c*l);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function oh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ah(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var zi={DEG2RAD:fo,RAD2DEG:ws,generateUUID:pi,clamp:mt,euclideanModulo:rh,mapLinear:Y0,inverseLerp:Z0,lerp:po,damp:K0,pingpong:j0,smoothstep:J0,smootherstep:Q0,randInt:eg,randFloat:tg,randFloatSpread:ng,seededRandom:ig,degToRad:sg,radToDeg:rg,isPowerOfTwo:og,ceilPowerOfTwo:ag,floorPowerOfTwo:Xo,setQuaternionFromProperEuler:lg,normalize:ah,denormalize:oh},dh=class dh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dh.prototype.isVector2=!0;var tt=dh,yn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,c){let a=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],h=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(d!==_||a!==h||l!==f||u!==m){let g=a*h+l*f+u*m+d*_;g<0&&(h=-h,f=-f,m=-m,_=-_,g=-g);let p=1-c;if(g<.9995){let y=Math.acos(g),E=Math.sin(y);p=Math.sin(p*y)/E,c=Math.sin(c*y)/E,a=a*p+h*c,l=l*p+f*c,u=u*p+m*c,d=d*p+_*c}else{a=a*p+h*c,l=l*p+f*c,u=u*p+m*c,d=d*p+_*c;let y=1/Math.sqrt(a*a+l*l+u*u+d*d);a*=y,l*=y,u*=y,d*=y}}e[t]=a,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let c=n[s],a=n[s+1],l=n[s+2],u=n[s+3],d=r[o],h=r[o+1],f=r[o+2],m=r[o+3];return e[t]=c*m+u*d+a*f-l*h,e[t+1]=a*m+u*h+l*d-c*f,e[t+2]=l*m+u*f+c*h-a*d,e[t+3]=u*m-c*d-a*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,c=Math.cos,a=Math.sin,l=c(n/2),u=c(s/2),d=c(r/2),h=a(n/2),f=a(s/2),m=a(r/2);switch(o){case"XYZ":this._x=h*u*d+l*f*m,this._y=l*f*d-h*u*m,this._z=l*u*m+h*f*d,this._w=l*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+l*f*m,this._y=l*f*d-h*u*m,this._z=l*u*m-h*f*d,this._w=l*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-l*f*m,this._y=l*f*d+h*u*m,this._z=l*u*m+h*f*d,this._w=l*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-l*f*m,this._y=l*f*d+h*u*m,this._z=l*u*m-h*f*d,this._w=l*u*d+h*f*m;break;case"YZX":this._x=h*u*d+l*f*m,this._y=l*f*d+h*u*m,this._z=l*u*m-h*f*d,this._w=l*u*d-h*f*m;break;case"XZY":this._x=h*u*d-l*f*m,this._y=l*f*d-h*u*m,this._z=l*u*m+h*f*d,this._w=l*u*d+h*f*m;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],c=t[5],a=t[9],l=t[2],u=t[6],d=t[10],h=n+c+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-a)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>c&&n>d){let f=2*Math.sqrt(1+n-c-d);this._w=(u-a)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(c>d){let f=2*Math.sqrt(1+c-n-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(a+u)/f}else{let f=2*Math.sqrt(1+d-n-c);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(a+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,c=t._x,a=t._y,l=t._z,u=t._w;return this._x=n*u+o*c+s*l-r*a,this._y=s*u+o*a+r*c-n*l,this._z=r*u+o*l+n*a-s*c,this._w=o*u-n*c-s*a-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,c=this.dot(e);c<0&&(n=-n,s=-s,r=-r,o=-o,c=-c);let a=1-t;if(c<.9995){let l=Math.acos(c),u=Math.sin(l);a=Math.sin(a*l)/u,t=Math.sin(t*l)/u,this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fh=class fh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,c=e.z,a=e.w,l=2*(o*s-c*n),u=2*(c*t-r*s),d=2*(r*n-o*t);return this.x=t+a*l+o*d-c*u,this.y=n+a*u+c*l-r*d,this.z=s+a*d+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,c=t.y,a=t.z;return this.x=s*a-r*c,this.y=r*o-n*a,this.z=n*c-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qc.copy(this).projectOnVector(e),this.sub(qc)}reflect(e){return this.sub(qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fh.prototype.isVector3=!0;var G=fh,qc=new G,bf=new yn,ph=class ph{constructor(e,t,n,s,r,o,c,a,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,c,a,l)}set(e,t,n,s,r,o,c,a,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=c,u[3]=t,u[4]=r,u[5]=a,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],c=n[3],a=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],y=s[1],E=s[4],T=s[7],v=s[2],b=s[5],x=s[8];return r[0]=o*_+c*y+a*v,r[3]=o*g+c*E+a*b,r[6]=o*p+c*T+a*x,r[1]=l*_+u*y+d*v,r[4]=l*g+u*E+d*b,r[7]=l*p+u*T+d*x,r[2]=h*_+f*y+m*v,r[5]=h*g+f*E+m*b,r[8]=h*p+f*T+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8];return t*o*u-t*c*l-n*r*u+n*c*a+s*r*l-s*o*a}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],d=u*o-c*l,h=c*a-u*r,f=l*r-o*a,m=t*d+n*h+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=d*_,e[1]=(s*l-u*n)*_,e[2]=(c*n-s*o)*_,e[3]=h*_,e[4]=(u*t-s*a)*_,e[5]=(s*r-c*t)*_,e[6]=f*_,e[7]=(n*a-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,c){let a=Math.cos(r),l=Math.sin(r);return this.set(n*a,n*l,-n*(a*o+l*c)+o+e,-s*l,s*a,-s*(-l*o+a*c)+c+t,0,0,1),this}scale(e,t){return On("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yc.makeScale(e,t)),this}rotate(e){return On("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yc.makeRotation(-e)),this}translate(e,t){return On("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ph.prototype.isMatrix3=!0;var st=ph,Yc=new st,Mf=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sf=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cg(){let i={enabled:!0,workingColorSpace:pn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pn]:{primaries:e,whitePoint:n,transfer:mo,toXYZ:Mf,fromXYZ:Sf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:St,toXYZ:Mf,fromXYZ:Sf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),i}var ht=cg();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var js,cl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{js===void 0&&(js=yr("canvas")),js.width=e.width,js.height=e.height;let s=js.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=js}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ri(t[n]/255)*255):t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ug=0,br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?r.push(Zc(s[o].image)):r.push(Zc(s[o]))}else r=Zc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var hg=0,Kc=new G,Ft=class i extends ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Dn,s=Dn,r=Zt,o=di,c=Sn,a=Mn,l=i.DEFAULT_ANISOTROPY,u=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=pi(),this.name="",this.source=new br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=a,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kc).x}get height(){return this.source.getSize(Kc).y}get depth(){return this.source.getSize(Kc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$u)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ki:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ki:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=$u;Ft.DEFAULT_ANISOTROPY=1;var mh=class mh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=mt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,a=e.elements,l=a[0],u=a[4],d=a[8],h=a[1],f=a[5],m=a[9],_=a[2],g=a[6],p=a[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,T=(f+1)/2,v=(p+1)/2,b=(u+h)/4,x=(d+_)/4,S=(m+g)/4;return E>T&&E>v?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=x/n):T>v?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=b/s,r=S/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=x/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(d-_)/y,this.z=(h-u)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mh.prototype.isVector4=!0;var _t=mh,ul=class extends ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ft({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let c=this.textures[r],a=c.images?c.images[0]:c.image;a.width=e,a.height=t,a.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new br(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends ul{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xo=class extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var hl=class extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Al=class Al{constructor(e,t,n,s,r,o,c,a,l,u,d,h,f,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,c,a,l,u,d,h,f,m,_,g)}set(e,t,n,s,r,o,c,a,l,u,d,h,f,m,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=c,p[13]=a,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Al().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Js.setFromMatrixColumn(e,0).length(),r=1/Js.setFromMatrixColumn(e,1).length(),o=1/Js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),c=Math.sin(n),a=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,m=c*u,_=c*d;t[0]=a*u,t[4]=-a*d,t[8]=l,t[1]=f+m*l,t[5]=h-_*l,t[9]=-c*a,t[2]=_-h*l,t[6]=m+f*l,t[10]=o*a}else if(e.order==="YXZ"){let h=a*u,f=a*d,m=l*u,_=l*d;t[0]=h+_*c,t[4]=m*c-f,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-c,t[2]=f*c-m,t[6]=_+h*c,t[10]=o*a}else if(e.order==="ZXY"){let h=a*u,f=a*d,m=l*u,_=l*d;t[0]=h-_*c,t[4]=-o*d,t[8]=m+f*c,t[1]=f+m*c,t[5]=o*u,t[9]=_-h*c,t[2]=-o*l,t[6]=c,t[10]=o*a}else if(e.order==="ZYX"){let h=o*u,f=o*d,m=c*u,_=c*d;t[0]=a*u,t[4]=m*l-f,t[8]=h*l+_,t[1]=a*d,t[5]=_*l+h,t[9]=f*l-m,t[2]=-l,t[6]=c*a,t[10]=o*a}else if(e.order==="YZX"){let h=o*a,f=o*l,m=c*a,_=c*l;t[0]=a*u,t[4]=_-h*d,t[8]=m*d+f,t[1]=d,t[5]=o*u,t[9]=-c*u,t[2]=-l*u,t[6]=f*d+m,t[10]=h-_*d}else if(e.order==="XZY"){let h=o*a,f=o*l,m=c*a,_=c*l;t[0]=a*u,t[4]=-d,t[8]=l*u,t[1]=h*d+_,t[5]=o*u,t[9]=f*d-m,t[2]=m*d-f,t[6]=c*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dg,e,fg)}lookAt(e,t,n){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Xi.crossVectors(n,wn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Xi.crossVectors(n,wn)),Xi.normalize(),ba.crossVectors(wn,Xi),s[0]=Xi.x,s[4]=ba.x,s[8]=wn.x,s[1]=Xi.y,s[5]=ba.y,s[9]=wn.y,s[2]=Xi.z,s[6]=ba.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],c=n[4],a=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],y=n[3],E=n[7],T=n[11],v=n[15],b=s[0],x=s[4],S=s[8],I=s[12],A=s[1],L=s[5],O=s[9],N=s[13],z=s[2],K=s[6],q=s[10],Y=s[14],oe=s[3],$=s[7],ie=s[11],F=s[15];return r[0]=o*b+c*A+a*z+l*oe,r[4]=o*x+c*L+a*K+l*$,r[8]=o*S+c*O+a*q+l*ie,r[12]=o*I+c*N+a*Y+l*F,r[1]=u*b+d*A+h*z+f*oe,r[5]=u*x+d*L+h*K+f*$,r[9]=u*S+d*O+h*q+f*ie,r[13]=u*I+d*N+h*Y+f*F,r[2]=m*b+_*A+g*z+p*oe,r[6]=m*x+_*L+g*K+p*$,r[10]=m*S+_*O+g*q+p*ie,r[14]=m*I+_*N+g*Y+p*F,r[3]=y*b+E*A+T*z+v*oe,r[7]=y*x+E*L+T*K+v*$,r[11]=y*S+E*O+T*q+v*ie,r[15]=y*I+E*N+T*Y+v*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],c=e[5],a=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15],y=a*f-l*h,E=c*f-l*d,T=c*h-a*d,v=o*f-l*u,b=o*h-a*u,x=o*d-c*u;return t*(_*y-g*E+p*T)-n*(m*y-g*v+p*b)+s*(m*E-_*v+p*x)-r*(m*T-_*b+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],c=e[9],a=e[2],l=e[6],u=e[10];return t*(o*u-c*l)-n*(r*u-c*a)+s*(r*l-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],y=t*c-n*o,E=t*a-s*o,T=t*l-r*o,v=n*a-s*c,b=n*l-r*c,x=s*l-r*a,S=u*_-d*m,I=u*g-h*m,A=u*p-f*m,L=d*g-h*_,O=d*p-f*_,N=h*p-f*g,z=y*N-E*O+T*L+v*A-b*I+x*S;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/z;return e[0]=(c*N-a*O+l*L)*K,e[1]=(s*O-n*N-r*L)*K,e[2]=(_*x-g*b+p*v)*K,e[3]=(h*b-d*x-f*v)*K,e[4]=(a*A-o*N-l*I)*K,e[5]=(t*N-s*A+r*I)*K,e[6]=(g*T-m*x-p*E)*K,e[7]=(u*x-h*T+f*E)*K,e[8]=(o*O-c*A+l*S)*K,e[9]=(n*A-t*O-r*S)*K,e[10]=(m*b-_*T+p*y)*K,e[11]=(d*T-u*b-f*y)*K,e[12]=(c*I-o*L-a*S)*K,e[13]=(t*L-n*I+s*S)*K,e[14]=(_*E-m*v-g*y)*K,e[15]=(u*v-d*E+h*y)*K,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,c=e.y,a=e.z,l=r*o,u=r*c;return this.set(l*o+n,l*c-s*a,l*a+s*c,0,l*c+s*a,u*c+n,u*a-s*o,0,l*a-s*c,u*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,c=t._z,a=t._w,l=r+r,u=o+o,d=c+c,h=r*l,f=r*u,m=r*d,_=o*u,g=o*d,p=c*d,y=a*l,E=a*u,T=a*d,v=n.x,b=n.y,x=n.z;return s[0]=(1-(_+p))*v,s[1]=(f+T)*v,s[2]=(m-E)*v,s[3]=0,s[4]=(f-T)*b,s[5]=(1-(h+p))*b,s[6]=(g+y)*b,s[7]=0,s[8]=(m+E)*x,s[9]=(g-y)*x,s[10]=(1-(h+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Js.set(s[0],s[1],s[2]).length(),c=Js.set(s[4],s[5],s[6]).length(),a=Js.set(s[8],s[9],s[10]).length();r<0&&(o=-o),qn.copy(this);let l=1/o,u=1/c,d=1/a;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=d,qn.elements[9]*=d,qn.elements[10]*=d,t.setFromRotationMatrix(qn),n.x=o,n.y=c,n.z=a,this}makePerspective(e,t,n,s,r,o,c=Un,a=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),m,_;if(a)m=r/(o-r),_=o*r/(o-r);else if(c===Un)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(c===_r)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,c=Un,a=!1){let l=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),m,_;if(a)m=1/(o-r),_=o/(o-r);else if(c===Un)m=-2/(o-r),_=-(o+r)/(o-r);else if(c===_r)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Al.prototype.isMatrix4=!0;var Qe=Al,Js=new G,qn=new Qe,dg=new G(0,0,0),fg=new G(1,1,1),Xi=new G,ba=new G,wn=new G,wf=new Qe,Tf=new yn,Ci=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],c=s[8],a=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,f),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(c,f));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tf.setFromEuler(this),this.setFromQuaternion(Tf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pg=0,Af=new G,Qs=new yn,Mi=new Qe,Ma=new G,Qr=new G,mg=new G,gg=new yn,Ef=new G(1,0,0),Rf=new G(0,1,0),Cf=new G(0,0,1),If={type:"added"},xg={type:"removed"},er={type:"childadded",child:null},jc={type:"childremoved",child:null},Jc=!0,Qc=!0,Lt=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Ci,n=new yn,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new st}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=Jc,this.matrixWorldAutoUpdate=Qc,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(Ef,e)}rotateY(e){return this.rotateOnAxis(Rf,e)}rotateZ(e){return this.rotateOnAxis(Cf,e)}translateOnAxis(e,t){return Af.copy(e).applyQuaternion(this.quaternion),this.position.add(Af.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ef,e)}translateY(e){return this.translateOnAxis(Rf,e)}translateZ(e){return this.translateOnAxis(Cf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ma.copy(e):Ma.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Qr,Ma,this.up):Mi.lookAt(Ma,Qr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(Mi),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(If),er.child=e,this.dispatchEvent(er),er.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xg),jc.child=e,this.dispatchEvent(jc),jc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(If),er.child=e,this.dispatchEvent(er),er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,e,mg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,gg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,c=r.length;o<c;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,a){return c[a.uuid]===void 0&&(c[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let a=c.shapes;if(Array.isArray(a))for(let l=0,u=a.length;l<u;l++){let d=a[l];r(e.shapes,d)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let a=0,l=this.material.length;a<l;a++)c.push(r(e.materials,this.material[a]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let a=this.animations[c];s.animations.push(r(e.animations,a))}}if(t){let c=o(e.geometries),a=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),m=o(e.nodes);c.length>0&&(n.geometries=c),a.length>0&&(n.materials=a),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(c){let a=[];for(let l in c){let u=c[l];delete u.metadata,a.push(u)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qc=e}};Lt.DEFAULT_UP=new G(0,1,0);var An=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},_g={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,c=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&h>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(_g)))}return c!==null&&(c.visible=s!==null),a!==null&&(a.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},xs={h:0,s:0,l:0};function eu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=rh(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=eu(o,r,e+1/3),this.g=eu(o,r,e),this.b=eu(o,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=Zp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return ht.workingToColorSpace(on.copy(this),e),Math.round(mt(on.r*255,0,255))*65536+Math.round(mt(on.g*255,0,255))*256+Math.round(mt(on.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(on.copy(this),t);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),c=Math.min(n,s,r),a,l,u=(c+o)/2;if(c===o)a=0,l=0;else{let d=o-c;switch(l=u<=.5?d/(o+c):d/(2-o-c),o){case n:a=(s-r)/d+(s<r?6:0);break;case s:a=(r-n)/d+2;break;case r:a=(n-s)/d+4;break}a/=6}return e.h=a,e.s=l,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Ot){ht.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,s=on.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(xs),Yn.s===0&&(Yn.h=xs.h),xs.s===0&&(xs.h=Yn.h);let n=po(Yn.h,xs.h,t),s=po(Yn.s,xs.s,t),r=po(Yn.l,xs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Ke;Ke.NAMES=Zp;var _o=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new G,Si=new G,tu=new G,wi=new G,tr=new G,nr=new G,Pf=new G,nu=new G,iu=new G,su=new G,ru=new _t,ou=new _t,au=new _t,wr=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zn.subVectors(s,t),Si.subVectors(n,t),tu.subVectors(e,t);let o=Zn.dot(Zn),c=Zn.dot(Si),a=Zn.dot(tu),l=Si.dot(Si),u=Si.dot(tu),d=o*l-c*c;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(l*a-c*u)*h,m=(o*u-c*a)*h;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,s,r,o,c,a){return this.getBarycoord(e,t,n,s,wi)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,wi.x),a.addScaledVector(o,wi.y),a.addScaledVector(c,wi.z),a)}static getInterpolatedAttribute(e,t,n,s,r,o){return ru.setScalar(0),ou.setScalar(0),au.setScalar(0),ru.fromBufferAttribute(e,t),ou.fromBufferAttribute(e,n),au.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ru,r.x),o.addScaledVector(ou,r.y),o.addScaledVector(au,r.z),o}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),Si.subVectors(e,t),Zn.cross(Si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Zn.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,c;tr.subVectors(s,n),nr.subVectors(r,n),nu.subVectors(e,n);let a=tr.dot(nu),l=nr.dot(nu);if(a<=0&&l<=0)return t.copy(n);iu.subVectors(e,s);let u=tr.dot(iu),d=nr.dot(iu);if(u>=0&&d<=u)return t.copy(s);let h=a*d-u*l;if(h<=0&&a>=0&&u<=0&&a-u>0)return o=a/(a-u),t.copy(n).addScaledVector(tr,o);su.subVectors(e,r);let f=tr.dot(su),m=nr.dot(su);if(m>=0&&f<=m)return t.copy(r);let _=f*l-a*m;if(_<=0&&l>=0&&m<=0)return c=l/(l-m),t.copy(n).addScaledVector(nr,c);let g=u*m-f*d;if(g<=0&&d-u>=0&&f-m>=0)return Pf.subVectors(r,s),c=(d-u)/(d-u+(f-m)),t.copy(s).addScaledVector(Pf,c);let p=1/(g+_+h);return o=_*p,c=h*p,t.copy(n).addScaledVector(tr,o).addScaledVector(nr,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},En=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,c=r.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)),Sa.applyMatrix4(e.matrixWorld),this.union(Sa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(eo),wa.subVectors(this.max,eo),ir.subVectors(e.a,eo),sr.subVectors(e.b,eo),rr.subVectors(e.c,eo),!lu(yg,ir,sr,rr,wa)))return!1;$i.subVectors(sr,ir),qi.subVectors(rr,sr),_s.subVectors(ir,rr);let t=[0,-$i.z,$i.y,0,-qi.z,qi.y,0,-_s.z,_s.y,$i.z,0,-$i.x,qi.z,0,-qi.x,_s.z,0,-_s.x,-$i.y,$i.x,0,-qi.y,qi.x,0,-_s.y,_s.x,0];return lu(t,ir,sr,rr,wa)?(Ta.crossVectors($i,qi),t=[Ta.x,Ta.y,Ta.z],lu(t,ir,sr,rr,wa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new G,new G,new G,new G,new G,new G,new G,new G],Kn=new G,Sa=new En,ir=new G,sr=new G,rr=new G,$i=new G,qi=new G,_s=new G,eo=new G,wa=new G,Ta=new G,ys=new G,yg=[1,0,0,0,1,0,0,0,1];function lu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ys.fromArray(i,r);let c=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),a=e.dot(ys),l=t.dot(ys),u=n.dot(ys);if(Math.max(-Math.max(a,l,u),Math.min(a,l,u))>c)return!1}return!0}var Vt=new G,Aa=new tt,vg=0,Yt=class extends ai{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ih,this.updateRanges=[],this.gpuType=tn,this.version=0,this._normalizationScale=e!==void 0?dc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Aa.fromBufferAttribute(this,t),Aa.applyMatrix3(e),this.setXY(t,Aa.x,Aa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):oh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ah(e,this.array)}};var Tr=class extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ar=class extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ht=class extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},bg=new En,to=new G,cu=new G,vn=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);let t=to.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(to,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(cu)),this.expandByPoint(to.copy(e.center).sub(cu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mg=0,Nn=new Qe,uu=new Lt,or=new G,Tn=new En,no=new En,ii=new G,Ea=new G,Ra=new G,Qt=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(X0(e)?Ar:Tr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return uu.lookAt(e),uu.updateMatrix(),this.applyMatrix4(uu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ht(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ea.addVectors(this.boundingBox.min,Tn.min),Ra.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Ea),this.boundingBox.expandByPoint(Ra)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let c=t[r];no.setFromBufferAttribute(c),this.morphTargetsRelative?(Ea.addVectors(Tn.min,no.min),Ra.addVectors(Tn.max,no.max),Tn.expandByPoint(Ea),Tn.expandByPoint(Ra)):(Tn.expandByPoint(no.min),Tn.expandByPoint(no.max))}Tn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ii.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ii));if(t)for(let r=0,o=t.length;r<o;r++){let c=t[r],a=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)ii.fromBufferAttribute(c,l),a&&(or.fromBufferAttribute(e,l),ii.add(or)),s=Math.max(s,n.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let c=[],a=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)c[I]=new G,a[I]=new G;let u=new G,d=new G,h=new G,f=new tt,m=new tt,_=new tt,g=new G,p=new G;function y(I,A,L){l[I]=l[A]=l[L]=1,u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,A),h.fromBufferAttribute(n,L),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,A),_.fromBufferAttribute(r,L),d.sub(u),h.sub(u),m.sub(f),_.sub(f);let O=1/(m.x*_.y-_.x*m.y);isFinite(O)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(O),p.copy(h).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(O),c[I].add(g),c[A].add(g),c[L].add(g),a[I].add(p),a[A].add(p),a[L].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let I=0,A=E.length;I<A;++I){let L=E[I],O=L.start,N=L.count;for(let z=O,K=Math.min(e.count,O+N);z<K;z+=3)y(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let T=new G,v=new G,b=new G,x=new G;function S(I){b.fromBufferAttribute(s,I),x.copy(b);let A=c[I];T.copy(A),T.sub(b.multiplyScalar(b.dot(A))).normalize(),T.lengthSq()===0&&(Math.abs(x.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(x,T).normalize()),v.crossVectors(x,A);let O=v.dot(a[I])<0?-1:1;o.setXYZW(I,T.x,T.y,T.z,O)}for(let I=0,A=n.count;I<A;++I)l[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new G,r=new G,o=new G,c=new G,a=new G,l=new G,u=new G,d=new G;if(e)for(let h=0,f=e.count;h<f;h+=3){let m=e.getX(h+0),_=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),c.fromBufferAttribute(n,m),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.add(u),a.add(u),l.add(u),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ii.fromBufferAttribute(e,t),ii.normalize(),e.setXYZ(t,ii.x,ii.y,ii.z)}toNonIndexed(){function e(c,a){let l=c.array,u=c.itemSize,d=c.normalized,h=new l.constructor(a.length*u),f=0,m=0;for(let _=0,g=a.length;_<g;_++){c.isInterleavedBufferAttribute?f=a[_]*c.data.stride+c.offset:f=a[_]*u;for(let p=0;p<u;p++)h[m++]=l[f++]}return new Yt(h,u,d)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let c in s){let a=s[c],l=e(a,n);t.setAttribute(c,l)}let r=this.morphAttributes;for(let c in r){let a=[],l=r[c];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,n);a.push(f)}t.morphAttributes[c]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,a=o.length;c<a;c++){let l=o[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[a]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ts=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ih,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Lf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Lf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Lf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=pi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var dn=new G,ji=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?dc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){go("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){go("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):oh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ah(e,this.data.array)}},hu=new G,Sg=new G,wg=new st,fn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=hu.subVectors(n,t).cross(Sg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(hu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wg.getNormalMatrix(e),s=this.coplanarPoint(hu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tg=0,gn=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=Or,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ou,this.blendDst=Fu,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tl,this.stencilZFail=tl,this.stencilZPass=tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let c in r){let a=r[c];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new fn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new tt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},As=class extends gn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ar,io=new G,lr=new G,cr=new G,ur=new tt,so=new tt,Kp=new Qe,Ca=new G,ro=new G,Ia=new G,Nf=new tt,du=new tt,Df=new tt,Er=class extends Lt{constructor(e=new As){if(super(),this.isSprite=!0,this.type="Sprite",ar===void 0){ar=new Qt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ts(t,5);ar.setIndex([0,1,2,0,2,3]),ar.setAttribute("position",new ji(n,3,0,!1)),ar.setAttribute("uv",new ji(n,2,3,!1))}this.geometry=ar,this.material=e,this.center=new tt(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&et('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),lr.setFromMatrixScale(this.matrixWorld),Kp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),cr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&lr.multiplyScalar(-cr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Pa(Ca.set(-.5,-.5,0),cr,o,lr,s,r),Pa(ro.set(.5,-.5,0),cr,o,lr,s,r),Pa(Ia.set(.5,.5,0),cr,o,lr,s,r),Nf.set(0,0),du.set(1,0),Df.set(1,1);let c=e.ray.intersectTriangle(Ca,ro,Ia,!1,io);if(c===null&&(Pa(ro.set(-.5,.5,0),cr,o,lr,s,r),du.set(0,1),c=e.ray.intersectTriangle(Ca,Ia,ro,!1,io),c===null))return;let a=e.ray.origin.distanceTo(io);a<e.near||a>e.far||t.push({distance:a,point:io.clone(),uv:wr.getInterpolation(io,Ca,ro,Ia,Nf,du,Df,new tt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Pa(i,e,t,n,s,r){ur.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(so.x=r*ur.x-s*ur.y,so.y=s*ur.x+r*ur.y):so.copy(ur),i.copy(e),i.x+=so.x,i.y+=so.y,i.applyMatrix4(Kp)}var Ai=new G,fu=new G,La=new G,Na=new G,Ji=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fu.copy(e).add(t).multiplyScalar(.5),La.copy(t).sub(e).normalize(),Na.copy(this.origin).sub(fu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(La),c=Na.dot(this.direction),a=-Na.dot(La),l=Na.lengthSq(),u=Math.abs(1-o*o),d,h,f,m;if(u>0)if(d=o*a-c,h=o*c-a,m=r*u,d>=0)if(h>=-m)if(h<=m){let _=1/u;d*=_,h*=_,f=d*(d+o*h+2*c)+h*(o*d+h+2*a)+l}else h=r,d=Math.max(0,-(o*h+c)),f=-d*d+h*(h+2*a)+l;else h=-r,d=Math.max(0,-(o*h+c)),f=-d*d+h*(h+2*a)+l;else h<=-m?(d=Math.max(0,-(-o*r+c)),h=d>0?-r:Math.min(Math.max(-r,-a),r),f=-d*d+h*(h+2*a)+l):h<=m?(d=0,h=Math.min(Math.max(-r,-a),r),f=h*(h+2*a)+l):(d=Math.max(0,-(o*r+c)),h=d>0?r:Math.min(Math.max(-r,-a),r),f=-d*d+h*(h+2*a)+l);else h=o>0?-r:r,d=Math.max(0,-(o*h+c)),f=-d*d+h*(h+2*a)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(fu).addScaledVector(La,h),f}intersectSphere(e,t){if(e.radius<0)return null;Ai.subVectors(e.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),c=n-o,a=n+o;return a<0?null:c<0?this.at(a,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,c,a,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(c=(e.min.z-h.z)*d,a=(e.max.z-h.z)*d):(c=(e.max.z-h.z)*d,a=(e.min.z-h.z)*d),n>a||c>s)||((c>n||n!==n)&&(n=c),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,c=this.direction,a=c.x,l=c.y,u=c.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,m=t.x-o.x,_=t.y-o.y,g=t.z-o.z,p=n.x-o.x,y=n.y-o.y,E=n.z-o.z,T=Math.abs(a),v=Math.abs(l),b=Math.abs(u),x,S,I,A,L,O,N,z,K,q,Y,oe;if(T>=v&&T>=b?(I=a,O=d,K=m,oe=p,a>=0?(x=l,S=u,A=h,L=f,N=_,z=g,q=y,Y=E):(x=u,S=l,A=f,L=h,N=g,z=_,q=E,Y=y)):v>=b?(I=l,O=h,K=_,oe=y,l>=0?(x=u,S=a,A=f,L=d,N=g,z=m,q=E,Y=p):(x=a,S=u,A=d,L=f,N=m,z=g,q=p,Y=E)):(I=u,O=f,K=g,oe=E,u>=0?(x=a,S=l,A=d,L=h,N=m,z=_,q=p,Y=y):(x=l,S=a,A=h,L=d,N=_,z=m,q=y,Y=p)),I===0)return null;let $=x/I,ie=S/I,F=1/I,ee=A-$*O,xe=L-ie*O,V=N-$*K,me=z-ie*K,B=q-$*oe,U=Y-ie*oe,J=B*me-U*V,ge=ee*U-xe*B,Ae=V*xe-me*ee;if(s){if(J<0||ge<0||Ae<0)return null}else if((J<0||ge<0||Ae<0)&&(J>0||ge>0||Ae>0))return null;let ye=J+ge+Ae;if(ye===0)return null;let ke=F*(J*O+ge*K+Ae*oe);return(ye>0?ke<0:ke>0)?null:this.at(ke/ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Uf=new Qe,vs=new Ji,Da=new vn,Of=new G,Ua=new G,Oa=new G,Fa=new G,Ff=new G,Bf=new G,kf=new G,Ba=new tt,ka=new tt,za=new tt,pu=new _t,Ga=new _t,zf=new G,Va=new G,Nt=class extends Lt{constructor(e=new Qt,t=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],c=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){Ga.setScalar(0);for(let l=0,u=o.length;l<u;l++){let d=a[l];d!==0&&(pu.fromBufferAttribute(o[l],t),c?Ga.addScaledVector(pu,d):Ga.addScaledVector(pu.sub(n),d))}n.add(Ga)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(r),vs.copy(e.ray).recast(e.near),!(Da.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Da,Of)===null||vs.origin.distanceToSquared(Of)>(e.far-e.near)**2))&&(Uf.copy(r).invert(),vs.copy(e.ray).applyMatrix4(Uf),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,c=r.index,a=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(c!==null)if(Array.isArray(o))for(let m=0,_=h.length;m<_;m++){let g=h[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),E=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let T=y,v=E;T<v;T+=3){let b=c.getX(T),x=c.getX(T+1),S=c.getX(T+2);s=Ha(this,p,e,n,l,u,d,b,x,S),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let y=c.getX(g),E=c.getX(g+1),T=c.getX(g+2);s=Ha(this,o,e,n,l,u,d,y,E,T),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let m=0,_=h.length;m<_;m++){let g=h[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),E=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let T=y,v=E;T<v;T+=3){let b=T,x=T+1,S=T+2;s=Ha(this,p,e,n,l,u,d,b,x,S),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let y=g,E=g+1,T=g+2;s=Ha(this,o,e,n,l,u,d,y,E,T),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Ag(i,e,t,n,s,r,o,c){let a;if(e.side===_n?a=n.intersectTriangle(o,r,s,!0,c):a=n.intersectTriangle(s,r,o,e.side===Bn,c),a===null)return null;Va.copy(c),Va.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Va);return l<t.near||l>t.far?null:{distance:l,point:Va.clone(),object:i}}function Ha(i,e,t,n,s,r,o,c,a,l){i.getVertexAttribute("position",c,Ua),i.getVertexAttribute("position",a,Oa),i.getVertexAttribute("position",l,Fa);let u=Ag(i,e,t,n,Ua,Oa,Fa,zf);if(u){let d=new G;wr.getBarycoord(zf,Ua,Oa,Fa,d),s&&(i.getVertexAttribute("uv",c,Ba),i.getVertexAttribute("uv",a,ka),i.getVertexAttribute("uv",l,za),u.uv=new tt().addScaledVector(Ba,d.x).addScaledVector(ka,d.y).addScaledVector(za,d.z)),r&&(i.getVertexAttribute("uv1",c,Ba),i.getVertexAttribute("uv1",a,ka),i.getVertexAttribute("uv1",l,za),u.uv1=new tt().addScaledVector(Ba,d.x).addScaledVector(ka,d.y).addScaledVector(za,d.z)),o&&(i.getVertexAttribute("normal",c,Ff),i.getVertexAttribute("normal",a,Bf),i.getVertexAttribute("normal",l,kf),u.normal=new G().addScaledVector(Ff,d.x).addScaledVector(Bf,d.y).addScaledVector(kf,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:c,b:a,c:l,normal:new G,materialIndex:0};wr.getNormal(Ua,Oa,Fa,h.normal),u.face=h,u.barycoord=d}return u}var oo=new _t,Gf=new _t,Vf=new _t,Hf=new _t,ao=new _t,Wa=new G,mu=new vn,Wf=new Qe,gu=new Ji,yo=class extends Nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vu,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new En),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wa),this.boundingBox.expandByPoint(Wa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wa),this.boundingSphere.expandByPoint(Wa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mu.copy(this.boundingSphere),mu.applyMatrix4(s),e.ray.intersectsSphere(mu)!==!1&&(Wf.copy(s).invert(),gu.copy(e.ray).applyMatrix4(Wf),!(this.boundingBox!==null&&gu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gu)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ao.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ao),n.x=ao.x,n.y=ao.y,n.z=ao.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Up?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Gf.fromBufferAttribute(s.attributes.skinIndex,e),Vf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(oo.copy(t),t.set(0,0,0,0)):(oo.set(t.x,t.y,t.z,1),t.set(0,0,0)),oo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Vf.getComponent(r);if(o!==0){let c=Gf.getComponent(r);Hf.copy(oo).applyMatrix4(n.boneInverses[c]).applyMatrix4(n.bones[c].matrixWorld),t.addScaledVector(Hf,o)}}return t.isVector4&&(t.w=oo.w),t.applyMatrix4(this.bindMatrixInverse)}},Rr=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qi=class extends Ft{constructor(e=null,t=1,n=1,s,r,o,c,a,l=It,u=It,d,h){super(null,o,c,a,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xf=new Qe,Eg=new Qe,vo=class i{constructor(e=[],t=[]){this.uuid=pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let c=e[r]?e[r].matrixWorld:Eg;Xf.multiplyMatrices(c,t[r]),Xf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Qi(t,e,e,Sn,tn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ze("Skeleton: No bone found with UUID:",r),o=new Rr),this.bones.push(o),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let c=n[s];e.boneInverses.push(c.toArray())}return e}},Ii=class extends Yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hr=new Qe,$f=new Qe,Xa=[],qf=new En,Rg=new Qe,lo=new Nt,co=new vn,Es=class extends Nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ii(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Rg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new En),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),qf.copy(e.boundingBox).applyMatrix4(hr),this.boundingBox.union(qf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),co.copy(e.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let c=0;c<n.length;c++)n[c]=s[o+c]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(lo.geometry=this.geometry,lo.material=this.material,lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(n),e.ray.intersectsSphere(co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hr),$f.multiplyMatrices(n,hr),lo.matrixWorld=$f,lo.raycast(e,Xa);for(let o=0,c=Xa.length;o<c;o++){let a=Xa[o];a.instanceId=r,a.object=this,t.push(a)}Xa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qi(new Float32Array(s*this.count),s,this.count,Pl,tn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let c=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=c,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},bs=new vn,Cg=new tt(.5,.5),$a=new G,es=class{constructor(e=new fn,t=new fn,n=new fn,s=new fn,r=new fn,o=new fn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){let s=this.planes,r=e.elements,o=r[0],c=r[1],a=r[2],l=r[3],u=r[4],d=r[5],h=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],y=r[12],E=r[13],T=r[14],v=r[15];if(s[0].setComponents(l-o,f-u,p-m,v-y).normalize(),s[1].setComponents(l+o,f+u,p+m,v+y).normalize(),s[2].setComponents(l+c,f+d,p+_,v+E).normalize(),s[3].setComponents(l-c,f-d,p-_,v-E).normalize(),n)s[4].setComponents(a,h,g,T).normalize(),s[5].setComponents(l-a,f-h,p-g,v-T).normalize();else if(s[4].setComponents(l-a,f-h,p-g,v-T).normalize(),t===Un)s[5].setComponents(l+a,f+h,p+g,v+T).normalize();else if(t===_r)s[5].setComponents(a,h,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);let t=Cg.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if($a.x=s.normal.x>0?e.max.x:e.min.x,$a.y=s.normal.y>0?e.max.y:e.min.y,$a.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yf=new Qe,dl=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Yf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new es),n[s].setFromProjectionMatrix(Yf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new es),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Cr=class extends gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fl=new G,pl=new G,Zf=new Qe,uo=new Ji,qa=new vn,xu=new G,Kf=new G,Rs=class extends Lt{constructor(e=new Qt,t=new Cr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)fl.fromBufferAttribute(t,s-1),pl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=fl.distanceTo(pl);e.setAttribute("lineDistance",new Ht(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(s),qa.radius+=r,e.ray.intersectsSphere(qa)===!1)return;Zf.copy(s).invert(),uo.copy(e.ray).applyMatrix4(Zf);let c=r/s.getMaxScaleOnAxis(),a=c*c,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){let p=u.getX(_),y=u.getX(_+1),E=Ya(this,e,uo,a,p,y,_);E&&t.push(E)}if(this.isLineLoop){let _=u.getX(m-1),g=u.getX(f),p=Ya(this,e,uo,a,_,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){let p=Ya(this,e,uo,a,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Ya(this,e,uo,a,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function Ya(i,e,t,n,s,r,o){let c=i.geometry.attributes.position;if(fl.fromBufferAttribute(c,s),pl.fromBufferAttribute(c,r),t.distanceSqToSegment(fl,pl,xu,Kf)>n)return;xu.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(xu);if(!(l<e.near||l>e.far))return{distance:l,point:Kf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var jf=new G,Jf=new G,bo=class extends Rs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)jf.fromBufferAttribute(t,s),Jf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+jf.distanceTo(Jf);e.setAttribute("lineDistance",new Ht(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Mo=class extends Rs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ir=class extends gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qf=new Qe,Tu=new Ji,Za=new vn,Ka=new G,So=class extends Lt{constructor(e=new Qt,t=new Ir){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(s),Za.radius+=r,e.ray.intersectsSphere(Za)===!1)return;Qf.copy(s).invert(),Tu.copy(e.ray).applyMatrix4(Qf);let c=r/s.getMaxScaleOnAxis(),a=c*c,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=h,_=f;m<_;m++){let g=l.getX(m);Ka.fromBufferAttribute(d,g),ep(Ka,g,a,s,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=h,_=f;m<_;m++)Ka.fromBufferAttribute(d,m),ep(Ka,m,a,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function ep(i,e,t,n,s,r,o){let c=Tu.distanceSqToPoint(i);if(c<t){let a=new G;Tu.closestPointToPoint(i,a),a.applyMatrix4(n);let l=s.ray.origin.distanceTo(a);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(c),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var wo=class extends Ft{constructor(e=[],t=Bi,n,s,r,o,c,a,l,u){super(e,t,n,s,r,o,c,a,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},To=class extends Ft{constructor(e,t,n,s,r,o,c,a,l){super(e,t,n,s,r,o,c,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends Ft{constructor(e,t,n=jn,s,r,o,c=It,a=It,l,u=oi,d=1){if(u!==oi&&u!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,c,a,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ao=class extends Pi{constructor(e,t=jn,n=Bi,s,r,o=It,c=It,a,l=oi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,c,a,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Eo=class extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ts=class i extends Qt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let c=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],l=[],u=[],d=[],h=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(d,2));function m(_,g,p,y,E,T,v,b,x,S,I){let A=T/x,L=v/S,O=T/2,N=v/2,z=b/2,K=x+1,q=S+1,Y=0,oe=0,$=new G;for(let ie=0;ie<q;ie++){let F=ie*L-N;for(let ee=0;ee<K;ee++){let xe=ee*A-O;$[_]=xe*y,$[g]=F*E,$[p]=z,l.push($.x,$.y,$.z),$[_]=0,$[g]=0,$[p]=b>0?1:-1,u.push($.x,$.y,$.z),d.push(ee/x),d.push(1-ie/S),Y+=1}}for(let ie=0;ie<S;ie++)for(let F=0;F<x;F++){let ee=h+F+K*ie,xe=h+F+K*(ie+1),V=h+(F+1)+K*(ie+1),me=h+(F+1)+K*ie;a.push(ee,xe,me),a.push(xe,V,me),oe+=6}c.addGroup(f,oe,I),f+=oe,h+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Li=class i extends Qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,c=Math.floor(n),a=Math.floor(s),l=c+1,u=a+1,d=e/c,h=t/a,f=[],m=[],_=[],g=[];for(let p=0;p<u;p++){let y=p*h-o;for(let E=0;E<l;E++){let T=E*d-r;m.push(T,-y,0),_.push(0,0,1),g.push(E/c),g.push(1-p/a)}}for(let p=0;p<a;p++)for(let y=0;y<c;y++){let E=y+l*p,T=y+l*(p+1),v=y+1+l*(p+1),b=y+1+l*p;f.push(E,T,b),f.push(T,v,b)}this.setIndex(f),this.setAttribute("position",new Ht(m,3)),this.setAttribute("normal",new Ht(_,3)),this.setAttribute("uv",new Ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ro=class i extends Qt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let c=[],a=[],l=[],u=[],d=e,h=(t-e)/s,f=new G,m=new tt;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),a.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}d+=h}for(let _=0;_<s;_++){let g=_*(n+1);for(let p=0;p<n;p++){let y=p+g,E=y,T=y+n+1,v=y+n+2,b=y+1;c.push(E,T,b),c.push(T,v,b)}}this.setIndex(c),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(l,3)),this.setAttribute("uv",new Ht(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};function zs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(tp(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(tp(s[0])){let r=[];for(let o=0,c=s.length;o<c;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function cn(i){let e={};for(let t=0;t<i.length;t++){let n=zs(i[t]);for(let s in n)e[s]=n[s]}return e}function tp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ig(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var fc={clone:zs,merge:cn},Pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pg,this.fragmentShader=Lg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zs(e.uniforms),this.uniformsGroups=Ig(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(s.value);break;case"m3":this.uniforms[n].value=new st().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ml=class extends Fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Cs=class extends gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hc,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xn=class extends Cs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return On('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){On('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var gl=class extends gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xl=class extends gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ho(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Ng(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function np(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let c=t[r]*e;for(let a=0;a!==e;++a)s[o++]=i[c+a]}return s}function Dg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var li=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let c=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(n=2,r=c);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let c=n+o>>>1;e<t[c]?o=c:n=c+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_l=class extends li{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mu,endingEnd:Mu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,c=s[r],a=s[o];if(c===void 0)switch(this.getSettings_().endingStart){case Su:r=e,c=2*t-n;break;case wu:r=s.length-2,c=t+s[r]-s[r+1];break;default:r=e,c=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Su:o=e,a=2*n-t;break;case wu:o=1,a=n+s[1]-s[0];break;default:o=e-1,a=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(a-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),_=m*m,g=_*m,p=-h*g+2*h*_-h*m,y=(1+h)*g+(-1.5-2*h)*_+(-.5+h)*m+1,E=(-1-f)*g+(1.5+f)*_+.5*m,T=f*g-f*_;for(let v=0;v!==c;++v)r[v]=p*o[u+v]+y*o[l+v]+E*o[a+v]+T*o[d+v];return r}},yl=class extends li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==c;++h)r[h]=o[l+h]*d+o[a+h]*u;return r}},vl=class extends li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bl=class extends li{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(n-t)/(s-t),_=1-m;for(let g=0;g!==c;++g)r[g]=o[l+g]*_+o[a+g]*m;return r}let h=c*2,f=e-1;for(let m=0;m!==c;++m){let _=o[l+m],g=o[a+m],p=f*h+m*2,y=d[p],E=d[p+1],T=e*h+m*2,v=u[T],b=u[T+1],x=Og(n,t,y,v,s);r[m]=jp(x,_,E,b,g)}return r}};function jp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Ug(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Og(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let c=jp(r,e,t,n,s)-i;if(Math.abs(c)<1e-10)break;let a=Ug(r,e,t,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-c/a))}return r}var bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zi(t,this.TimeBufferType),this.values=Zi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zi(e.times,Array),values:Zi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ho(e.settings)&&(n.settings={inTangents:Zi(e.settings.inTangents,Array),outTangents:Zi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ms:t=this.InterpolantFactoryMethodDiscrete;break;case Ss:t=this.InterpolantFactoryMethodLinear;break;case el:t=this.InterpolantFactoryMethodSmooth;break;case bu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return Ss;case this.InterpolantFactoryMethodSmooth:return el;case this.InterpolantFactoryMethodBezier:return bu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ho(this.settings)&&(ip(this.settings.inTangents,e),ip(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ho(this.settings)&&(sp(this.settings.inTangents,e),sp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==r;c++){let a=n[c];if(typeof a=="number"&&isNaN(a)){et("KeyframeTrack: Time is not a valid number.",this,c,a),e=!1;break}if(o!==null&&o>a){et("KeyframeTrack: Out of order keys.",this,c,a,o),e=!1;break}o=a}if(s!==void 0&&q0(s))for(let c=0,a=s.length;c!==a;++c){let l=s[c];if(isNaN(l)){et("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===el,r=e.length-1,o=1;for(let c=1;c<r;++c){let a=!1,l=e[c],u=e[c+1];if(l!==u&&(c!==1||l!==e[0]))if(s)a=!0;else{let d=c*n,h=d-n,f=d+n;for(let m=0;m!==n;++m){let _=t[d+m];if(_!==t[h+m]||_!==t[f+m]){a=!0;break}}}if(a){if(c!==o){e[o]=e[c];let d=c*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let c=r*n,a=o*n,l=0;l!==n;++l)t[a+l]=t[c+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ho(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ip(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function sp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Ss;var Ni=class extends bn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Ms;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Co.prototype.ValueTypeName="color";var Di=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Di.prototype.ValueTypeName="number";var Ml=class extends li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=(n-t)/(s-t),l=e*c;for(let u=l+c;l!==u;l+=4)yn.slerpFlat(r,0,o,l-c,o,l,a);return r}},ci=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};ci.prototype.ValueTypeName="quaternion";ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends bn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Ms;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Oi.prototype.ValueTypeName="vector";var Pr=class{constructor(e="",t=-1,n=[],s=Op){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=pi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,c=n.length;o!==c;++o)t.push(Bg(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(bn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let c=0;c<r;c++){let a=[],l=[];a.push((c+r-1)%r,c,(c+1)%r),l.push(0,1,0);let u=Ng(a);a=np(a,1,u),l=np(l,1,u),!s&&a[0]===0&&(a.push(r),l.push(l[0])),o.push(new Di(".morphTargetInfluences["+t[c].name+"]",a,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let c=0,a=e.length;c<a;c++){let l=e[c],u=l.name.match(r);if(u&&u.length>1){let d=u[1],h=s[d];h||(s[d]=h=[]),h.push(l)}}let o=[];for(let c in s)o.push(this.CreateFromMorphTargetSequence(c,s[c],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Fg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Di;case"vector":case"vector2":case"vector3":case"vector4":return Oi;case"color":return Co;case"quaternion":return ci;case"bool":case"boolean":return Ni;case"string":return Ui}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Bg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Fg(i.type);if(i.times===void 0){let n=[],s=[];Dg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ho(i.settings)&&(t.settings={inTangents:Zi(i.settings.inTangents,Float32Array),outTangents:Zi(i.settings.outTangents,Float32Array)}),t}var ri={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(rp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!rp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function rp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Sl=class{constructor(e,t,n){let s=this,r=!1,o=0,c=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){c++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,c),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,c),o===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jp=new Sl,ui=class{constructor(e){this.manager=e!==void 0?e:Jp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ui.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ei={},Au=class extends Error{constructor(e,t){super(e),this.response=t}},Lr=class extends ui{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ri.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ei[e]!==void 0){Ei[e].push({onLoad:t,onProgress:n,onError:s});return}Ei[e]=[],Ei[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),c=this.mimeType,a=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Ei[e],d=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=h?parseInt(h):0,m=f!==0,_=0,g=new ReadableStream({start(p){y();function y(){d.read().then(({done:E,value:T})=>{if(E)p.close();else{_+=T.byteLength;let v=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let b=0,x=u.length;b<x;b++){let S=u[b];S.onProgress&&S.onProgress(v)}p.enqueue(T),y()}},E=>{p.error(E)})}}});return new Response(g)}else throw new Au(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(a){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,c));case"json":return l.json();default:if(c==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(c),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{ri.add(`file:${e}`,l);let u=Ei[e];delete Ei[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=Ei[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ei[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var dr=new WeakMap,wl=class extends ui{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ri.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=dr.get(o);d===void 0&&(d=[],dr.set(o,d)),d.push({onLoad:t,onError:s})}return o}let c=yr("img");function a(){u(),t&&t(this);let d=dr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}dr.delete(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),ri.remove(`image:${e}`);let h=dr.get(this)||[];for(let f=0;f<h.length;f++){let m=h[f];m.onError&&m.onError(d)}dr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){c.removeEventListener("load",a,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",a,!1),c.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),ri.add(`image:${e}`,c),r.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var Io=class extends ui{constructor(e){super(e)}load(e,t,n,s){let r=new Ft,o=new wl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(c){r.image=c,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Is=class extends Lt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Po=class extends Is{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},_u=new Qe,op=new G,ap=new G,Nr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;op.setFromMatrixPosition(e.matrixWorld),t.position.copy(op),ap.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ap),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){_u.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_u,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,c=s?s.w/r.y:1,a=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===_r||e.reversedDepth?t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(_u)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ja=new G,Ja=new yn,si=new G,Lo=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ja,Ja,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Ja,si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ja,Ja,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Ja,si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Yi=new G,lp=new tt,cp=new tt,qt=class extends Lo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,lp,cp),t.subVectors(cp,lp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*n/l,s*=o.width/a,n*=o.height/l}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Eu=class extends Nr{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ws*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},No=class extends Is{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Eu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ru=class extends Nr{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0}},Ps=class extends Is{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ru}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ls=class extends Lo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,c=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,c-=u*this.view.offsetY,a=c-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cu=class extends Nr{constructor(){super(new Ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ns=class extends Is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Cu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Fi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var yu=new WeakMap,Do=class extends ui{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ri.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{yu.has(o)===!0?(s&&s(yu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let c={};c.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",c.headers=this.requestHeader,c.priority=this.priority,c.cache=this.cache,c.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let a=fetch(e,c).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ri.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),yu.set(a,l),ri.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ri.add(`image-bitmap:${e}`,a),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var fr=-90,pr=1,Dr=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(fr,pr,e,t);s.layers=this.layers,this.add(s);let r=new qt(fr,pr,e,t);r.layers=this.layers,this.add(r);let o=new qt(fr,pr,e,t);o.layers=this.layers,this.add(o);let c=new qt(fr,pr,e,t);c.layers=this.layers,this.add(c);let a=new qt(fr,pr,e,t);a.layers=this.layers,this.add(a);let l=new qt(fr,pr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,c,a]=t;for(let l of t)this.remove(l);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,c,a,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Tl=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ch="\\[\\]\\.:\\/",kg=new RegExp("["+ch+"]","g"),uh="[^"+ch+"]",zg="[^"+ch.replace("\\.","")+"]",Gg=/((?:WC+[\/:])*)/.source.replace("WC",uh),Vg=/(WCOD+)?/.source.replace("WCOD",zg),Hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),Wg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),Xg=new RegExp("^"+Gg+Vg+Hg+Wg+"$"),$g=["material","materials","bones","map"],Qa=["__proto__","constructor","prototype"],Iu=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kg,"")}static parseTrackName(e){let t=Xg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$g.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===t||c.uuid===t)return c;let a=n(c.children);if(a)return a}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(Qa.includes(n)||Qa.includes(t.objectIndex)||Qa.includes(s)||Qa.includes(r)){et("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;et("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){et("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Iu;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bM=new Float32Array(1);var up=new Qe,Ds=class{constructor(e,t,n=0,s=1/0){this.ray=new Ji(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):et("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return up.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(up),this}intersectObject(e,t=!0,n=[]){return Pu(e,this,n,t),n.sort(hp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Pu(e[s],this,n,t);return n.sort(hp),n}};function hp(i,e){return i.distance-e.distance}function Pu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,c=r.length;o<c;o++)Pu(r[o],e,t,!0)}}var gh=class gh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};gh.prototype.isMatrix2=!0;var Lu=gh;function hh(i,e,t,n){let s=qg(n);switch(t){case ju:return i*e;case Pl:return i*e/s.components*s.byteLength;case Ll:return i*e/s.components*s.byteLength;case is:return i*e*2/s.components*s.byteLength;case Nl:return i*e*2/s.components*s.byteLength;case Ju:return i*e*3/s.components*s.byteLength;case Sn:return i*e*4/s.components*s.byteLength;case Dl:return i*e*4/s.components*s.byteLength;case Bo:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zo:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:case Bl:return Math.max(i,16)*Math.max(e,8)/4;case Ul:case Fl:return Math.max(i,8)*Math.max(e,8)/2;case kl:case zl:case Vl:case Hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gl:case Vo:case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ql:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case rc:case oc:case ac:return Math.ceil(i/4)*Math.ceil(e/4)*16;case lc:case cc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ho:case uc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qg(i){switch(i){case Mn:case qu:return{byteLength:1,components:1};case Br:case Yu:case Rn:return{byteLength:2,components:1};case Cl:case Il:return{byteLength:2,components:4};case jn:case Rl:case tn:return{byteLength:4,components:1};case Zu:case Ku:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function jg(i){let e=new WeakMap;function t(a,l){let u=a.array,d=a.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,u,d),a.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,u){let d=l.array,h=l.updateRanges;if(i.bindBuffer(u,a),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let m=1;m<h.length;m++){let _=h[f],g=h[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,h[f]=g)}h.length=f+1;for(let m=0,_=h.length;m<_;m++){let g=h[m];i.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a,l){return a.start-l.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function c(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,l),u.version=a.version}}return{get:r,remove:o,update:c}}var Jg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qg=`#ifdef USE_ALPHAHASH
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
#endif`,ex=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ix=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sx=`#ifdef USE_AOMAP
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
#endif`,rx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ox=`#ifdef USE_BATCHING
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
#endif`,ax=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ux=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hx=`#ifdef USE_IRIDESCENCE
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
#endif`,dx=`#ifdef USE_BUMPMAP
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
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bx=`#define PI 3.141592653589793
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
} // validated`,Mx=`vec3 transformedNormal = objectNormal;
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
#endif`,Sx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ax=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ex="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Ix=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Px=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Dx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bx=`#ifdef USE_GRADIENTMAP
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
}`,kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hx=`#ifdef USE_ANISOTROPY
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
#endif`,Wx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$x=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yx=`PhysicalMaterial material;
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
#endif`,Zx=`uniform sampler2D dfgLUT;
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
}`,Kx=`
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
#endif`,jx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,e_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a_=`#if defined( USE_POINTS_UV )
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
#endif`,l_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h_=`#if defined( USE_MORPHCOLORS )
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
#endif`,d_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f_=`#ifdef USE_MORPHTARGETS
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
#endif`,p_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,__=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,v_=`#ifdef USE_NORMALMAP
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
#endif`,b_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O_=`float getShadowMask() {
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
}`,F_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B_=`#ifdef USE_SKINNING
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
#endif`,k_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z_=`#ifdef USE_SKINNING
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
#endif`,G_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X_=`#ifdef USE_TRANSMISSION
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
#endif`,$_=`#ifdef USE_TRANSMISSION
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
#endif`,q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J_=`uniform sampler2D t2D;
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ey=`uniform float backgroundBlurriness;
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
}`,ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iy=`#include <common>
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
}`,sy=`#if DEPTH_PACKING == 3200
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
}`,ry=`#define DISTANCE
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
}`,oy=`#define DISTANCE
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
}`,ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ly=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cy=`uniform float scale;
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
}`,uy=`uniform vec3 diffuse;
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
}`,hy=`#include <common>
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
}`,dy=`uniform vec3 diffuse;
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
}`,fy=`#define LAMBERT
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
}`,py=`#define LAMBERT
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
}`,my=`#define MATCAP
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
}`,gy=`#define MATCAP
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
}`,xy=`#define NORMAL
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
}`,_y=`#define NORMAL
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
}`,yy=`#define PHONG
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
}`,vy=`#define PHONG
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
}`,by=`#define STANDARD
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
}`,My=`#define STANDARD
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
}`,Sy=`#define TOON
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
}`,wy=`#define TOON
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
}`,Ty=`uniform float size;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,Ey=`#include <common>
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
}`,Ry=`uniform vec3 color;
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
}`,Cy=`uniform float rotation;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:Jg,alphahash_pars_fragment:Qg,alphamap_fragment:ex,alphamap_pars_fragment:tx,alphatest_fragment:nx,alphatest_pars_fragment:ix,aomap_fragment:sx,aomap_pars_fragment:rx,batching_pars_vertex:ox,batching_vertex:ax,begin_vertex:lx,beginnormal_vertex:cx,bsdfs:ux,iridescence_fragment:hx,bumpmap_pars_fragment:dx,clipping_planes_fragment:fx,clipping_planes_pars_fragment:px,clipping_planes_pars_vertex:mx,clipping_planes_vertex:gx,color_fragment:xx,color_pars_fragment:_x,color_pars_vertex:yx,color_vertex:vx,common:bx,defaultnormal_vertex:Mx,displacementmap_pars_vertex:Sx,displacementmap_vertex:wx,emissivemap_fragment:Tx,emissivemap_pars_fragment:Ax,colorspace_fragment:Ex,colorspace_pars_fragment:Rx,envmap_fragment:Cx,envmap_common_pars_fragment:Ix,envmap_pars_fragment:Px,envmap_pars_vertex:Lx,envmap_physical_pars_fragment:Hx,envmap_vertex:Nx,fog_vertex:Dx,fog_pars_vertex:Ux,fog_fragment:Ox,fog_pars_fragment:Fx,gradientmap_pars_fragment:Bx,lightmap_pars_fragment:kx,lights_lambert_fragment:zx,lights_lambert_pars_fragment:Gx,lights_pars_begin:Vx,lights_toon_fragment:Wx,lights_toon_pars_fragment:Xx,lights_phong_fragment:$x,lights_phong_pars_fragment:qx,lights_physical_fragment:Yx,lights_physical_pars_fragment:Zx,lights_fragment_begin:Kx,lights_fragment_maps:jx,lights_fragment_end:Jx,lightprobes_pars_fragment:Qx,logdepthbuf_fragment:e_,logdepthbuf_pars_fragment:t_,logdepthbuf_pars_vertex:n_,logdepthbuf_vertex:i_,map_fragment:s_,map_pars_fragment:r_,map_particle_fragment:o_,map_particle_pars_fragment:a_,metalnessmap_fragment:l_,metalnessmap_pars_fragment:c_,morphinstance_vertex:u_,morphcolor_vertex:h_,morphnormal_vertex:d_,morphtarget_pars_vertex:f_,morphtarget_vertex:p_,normal_fragment_begin:m_,normal_fragment_maps:g_,normal_pars_fragment:x_,normal_pars_vertex:__,normal_vertex:y_,normalmap_pars_fragment:v_,clearcoat_normal_fragment_begin:b_,clearcoat_normal_fragment_maps:M_,clearcoat_pars_fragment:S_,iridescence_pars_fragment:w_,opaque_fragment:T_,packing:A_,premultiplied_alpha_fragment:E_,project_vertex:R_,dithering_fragment:C_,dithering_pars_fragment:I_,roughnessmap_fragment:P_,roughnessmap_pars_fragment:L_,shadowmap_pars_fragment:N_,shadowmap_pars_vertex:D_,shadowmap_vertex:U_,shadowmask_pars_fragment:O_,skinbase_vertex:F_,skinning_pars_vertex:B_,skinning_vertex:k_,skinnormal_vertex:z_,specularmap_fragment:G_,specularmap_pars_fragment:V_,tonemapping_fragment:H_,tonemapping_pars_fragment:W_,transmission_fragment:X_,transmission_pars_fragment:$_,uv_pars_fragment:q_,uv_pars_vertex:Y_,uv_vertex:Z_,worldpos_vertex:K_,background_vert:j_,background_frag:J_,backgroundCube_vert:Q_,backgroundCube_frag:ey,cube_vert:ty,cube_frag:ny,depth_vert:iy,depth_frag:sy,distance_vert:ry,distance_frag:oy,equirect_vert:ay,equirect_frag:ly,linedashed_vert:cy,linedashed_frag:uy,meshbasic_vert:hy,meshbasic_frag:dy,meshlambert_vert:fy,meshlambert_frag:py,meshmatcap_vert:my,meshmatcap_frag:gy,meshnormal_vert:xy,meshnormal_frag:_y,meshphong_vert:yy,meshphong_frag:vy,meshphysical_vert:by,meshphysical_frag:My,meshtoon_vert:Sy,meshtoon_frag:wy,points_vert:Ty,points_frag:Ay,shadow_vert:Ey,shadow_frag:Ry,sprite_vert:Cy,sprite_frag:Iy},Yo=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ts(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Us});r.uniforms.tEquirect.value=t;let o=new Nt(s,r),c=t.minFilter;return t.minFilter===di&&(t.minFilter=Zt),new Dr(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},gc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Dr(1,10,null),this._boxMesh=new Nt(new ts(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Bi||e.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=em(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=em(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xc(i,e,t){return new Yo(i,{minFilter:di,generateMipmaps:e,type:Rn,colorSpace:pn,depthBuffer:t})}function Vr(i,e,t){return new Fn({name:i,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:_n,blending:Us,depthTest:!1,depthWrite:!1})}function Qp(i){return Vr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function em(i){return Vr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Py=256,tm=256,Ly=512,yh=class{constructor(e){this._cubeMapGenerator=new gc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Xo(6/r),16),Py),c=Math.min(2*o,tm),a=2/c,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-a*a/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=xc(o,!1,!1),n.texture.minFilter=Zt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ny());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/c),h.sourceSize.value=c,h.radius.value=o>16?Math.ceil(4*u/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Bi||e.mapping===ns?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Xo(s),tm),Ly);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ny(){return Vr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Fe={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},gi={basic:{uniforms:cn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:cn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:cn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:cn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:cn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:cn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:cn([Fe.points,Fe.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:cn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:cn([Fe.common,Fe.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:cn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:cn([Fe.sprite,Fe.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:cn([Fe.common,Fe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:cn([Fe.lights,Fe.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};gi.physical={uniforms:cn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var pc={r:0,b:0,g:0},Dy=new Qe,bm=new st;bm.set(-1,0,0,0,1,0,0,0,1);function Uy(i,e,t,n,s,r){let o=new Ke(0),c=s===!0?0:1,a,l,u=null,d=0,h=null,f=new WeakMap,m=null;function _(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Bi||x===ns||x===Bs||x===Oo)&&v.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(v):b=e.get(b)}return b}function g(v){let b=v.background,x=f.get(v);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(v,x));let S=v.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==S){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new yh(i)),x.renderTarget=m.fromTexture(b,S,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function p(v){let b=!1,x=_(v);x===null?E(o,c):x&&x.isColor&&(E(x,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(v,b){let x=_(b);x&&x.isCubeTexture?(l===void 0&&(l=new Nt(new ts(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:zs(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Dy.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(bm),l.material.toneMapped=ht.getTransfer(x.colorSpace)!==St,(u!==x||d!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(a===void 0&&(a=new Nt(new Li(2,2),new Fn({name:"BackgroundMaterial",uniforms:zs(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=x,a.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,a.material.toneMapped=ht.getTransfer(x.colorSpace)!==St,x.matrixAutoUpdate===!0&&x.updateMatrix(),a.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==i.toneMapping)&&(a.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),a.layers.enableAll(),v.unshift(a,a.geometry,a.material,0,0,null))}function E(v,b){v.getRGB(pc,lh(i)),t.buffers.color.setClear(pc.r,pc.g,pc.b,b,r)}function T(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(v,b=1){o.set(v),c=b,E(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,E(o,c)},render:p,addToRenderList:y,dispose:T}}function Oy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function c(L,O,N,z,K){let q=!1,Y=d(L,z,N,O);r!==Y&&(r=Y,l(r.object)),q=f(L,z,N,K),q&&m(L,z,N,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,T(L,O,N,z),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function a(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function d(L,O,N,z){let K=z.wireframe===!0,q=n[O.id];q===void 0&&(q={},n[O.id]=q);let Y=L.isInstancedMesh===!0?L.id:0,oe=q[Y];oe===void 0&&(oe={},q[Y]=oe);let $=oe[N.id];$===void 0&&($={},oe[N.id]=$);let ie=$[K];return ie===void 0&&(ie=h(a()),$[K]=ie),ie}function h(L){let O=[],N=[],z=[];for(let K=0;K<t;K++)O[K]=0,N[K]=0,z[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:N,attributeDivisors:z,object:L,attributes:{},index:null}}function f(L,O,N,z){let K=r.attributes,q=O.attributes,Y=0,oe=N.getAttributes();for(let $ in oe)if(oe[$].location>=0){let F=K[$],ee=q[$];if(ee===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor)),F===void 0||F.attribute!==ee||ee&&F.data!==ee.data)return!0;Y++}return r.attributesNum!==Y||r.index!==z}function m(L,O,N,z){let K={},q=O.attributes,Y=0,oe=N.getAttributes();for(let $ in oe)if(oe[$].location>=0){let F=q[$];F===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(F=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(F=L.instanceColor));let ee={};ee.attribute=F,F&&F.data&&(ee.data=F.data),K[$]=ee,Y++}r.attributes=K,r.attributesNum=Y,r.index=z}function _(){let L=r.newAttributes;for(let O=0,N=L.length;O<N;O++)L[O]=0}function g(L){p(L,0)}function p(L,O){let N=r.newAttributes,z=r.enabledAttributes,K=r.attributeDivisors;N[L]=1,z[L]===0&&(i.enableVertexAttribArray(L),z[L]=1),K[L]!==O&&(i.vertexAttribDivisor(L,O),K[L]=O)}function y(){let L=r.newAttributes,O=r.enabledAttributes;for(let N=0,z=O.length;N<z;N++)O[N]!==L[N]&&(i.disableVertexAttribArray(N),O[N]=0)}function E(L,O,N,z,K,q,Y){Y===!0?i.vertexAttribIPointer(L,O,N,K,q):i.vertexAttribPointer(L,O,N,z,K,q)}function T(L,O,N,z){_();let K=z.attributes,q=N.getAttributes(),Y=O.defaultAttributeValues;for(let oe in q){let $=q[oe];if($.location>=0){let ie=K[oe];if(ie===void 0&&(oe==="instanceMatrix"&&L.instanceMatrix&&(ie=L.instanceMatrix),oe==="instanceColor"&&L.instanceColor&&(ie=L.instanceColor)),ie!==void 0){let F=ie.normalized,ee=ie.itemSize,xe=e.get(ie);if(xe===void 0)continue;let V=xe.buffer,me=xe.type,B=xe.bytesPerElement,U=me===i.INT||me===i.UNSIGNED_INT||ie.gpuType===Rl;if(ie.isInterleavedBufferAttribute){let J=ie.data,ge=J.isInterleavedBuffer===!0?J.stride:J.itemSize,Ae=ie.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let ye=0;ye<$.locationSize;ye++)p($.location+ye,J.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ye=0;ye<$.locationSize;ye++)g($.location+ye);i.bindBuffer(i.ARRAY_BUFFER,V);for(let ye=0;ye<$.locationSize;ye++)E($.location+ye,ee/$.locationSize,me,F,ge*B,(Ae+ee/$.locationSize*ye)*B,U)}else{if(ie.isInstancedBufferAttribute){for(let J=0;J<$.locationSize;J++)p($.location+J,ie.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let J=0;J<$.locationSize;J++)g($.location+J);i.bindBuffer(i.ARRAY_BUFFER,V);for(let J=0;J<$.locationSize;J++)E($.location+J,ee/$.locationSize,me,F,ee*B,ee/$.locationSize*J*B,U)}}else if(Y!==void 0){let F=Y[oe];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv($.location,F);break;case 3:i.vertexAttrib3fv($.location,F);break;case 4:i.vertexAttrib4fv($.location,F);break;default:i.vertexAttrib1fv($.location,F)}}}}y()}function v(){I();for(let L in n){let O=n[L];for(let N in O){let z=O[N];for(let K in z){let q=z[K];for(let Y in q)u(q[Y].object),delete q[Y];delete z[K]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let O=n[L.id];for(let N in O){let z=O[N];for(let K in z){let q=z[K];for(let Y in q)u(q[Y].object),delete q[Y];delete z[K]}}delete n[L.id]}function x(L){for(let O in n){let N=n[O];for(let z in N){let K=N[z];if(K[L.id]===void 0)continue;let q=K[L.id];for(let Y in q)u(q[Y].object),delete q[Y];delete K[L.id]}}}function S(L){for(let O in n){let N=n[O],z=L.isInstancedMesh===!0?L.id:0,K=N[z];if(K!==void 0){for(let q in K){let Y=K[q];for(let oe in Y)u(Y[oe].object),delete Y[oe];delete K[q]}delete N[z],Object.keys(N).length===0&&delete n[O]}}}function I(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:I,resetDefaultState:A,dispose:v,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function Fy(i,e,t){let n;function s(a){n=a}function r(a,l){i.drawArrays(n,a,l),t.update(l,n,1)}function o(a,l,u){u!==0&&(i.drawArraysInstanced(n,a,l,u),t.update(l,n,u))}function c(a,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=c}function By(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Sn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(x){let S=x===Rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Mn&&x!==tn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=a(l);u!==l&&(Ze("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:T,maxSamples:v,samples:b}}function ky(i){let e=this,t=null,n=0,s=!1,r=!1,o=new fn,c=new st,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{let y=r?0:n,E=y*4,T=p.clippingState||null;a.value=T,T=u(m,h,E,f);for(let v=0;v!==E;++v)T[v]=t[v];p.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,m){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=a.value,m!==!0||g===null){let p=f+_*4,y=h.matrixWorldInverse;c.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,T=f;E!==_;++E,T+=4)o.copy(d[E]).applyMatrix4(y,c),o.normal.toArray(g,T),g[T+3]=o.constant}a.value=g,a.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var nm=256,zy=3,Gy=20,Mm=256,Sm=16,Vy=3,Hy=new G,Wy=new Ke,Gr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:c=Hy}=r,a=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=a.autoClear,h=a.autoClearColor,f=a.autoClearDepth,m=a.autoClearStencil,_=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,_===null&&(e.background=a.getClearColor(Wy));let g=new Dr(n,s,u);return g.position.copy(c),g.update(a,e),a.autoClear=d,a.autoClearColor=h,a.autoClearDepth=f,a.autoClearStencil=m,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nm,Xo(e))}_fromTexture(e,t){e.mapping===Bi||e.mapping===ns?this._setSize(e.image.length===0?nm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xc(e,!1,!1),n=Math.log2(e)-zy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Xy(),this._integrationMaterial=$y());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Sm);for(let o=0;o<=n;o++){let c=i.lodToRoughness(o,n);if(o>n-Vy)r.roughness.value=c,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=c>0?Math.log2(t)+.5*Math.log2(6/(Mm*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Xy(){return Vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mm}u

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
	`)}function $y(){return Vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sm}},`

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
	`)}function qy(){return Vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gy}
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
	`)}function Yy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Bs||f===Oo)if(e.has(h)){let m=e.get(h).texture;return c(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let _=new Yo(m.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",l),c(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,m=f===Bs||f===Oo,_=f===Bi||f===ns;if(m||_){let g=t.get(h),p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Gr(i)),g=m?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let y=h.image;return m&&y&&y.height>0||_&&y&&a(y)?(n===null&&(n=new Gr(i)),g=m?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function c(h,f){return f===Bs?h.mapping=Bi:f===Oo&&(h.mapping=ns),h}function a(h){let f=0,m=6;for(let _=0;_<m;_++)h[_]!==void 0&&f++;return f===m}function l(h){let f=h.target;f.removeEventListener("dispose",l);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Zy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&On("WebGLRenderer: "+n+" extension not supported."),s}}}function Ky(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function c(m){a(m.target)}function a(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",c),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(e.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",c),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(m){let _=m.attributes;for(let g in _)e.update(_[g],i.ARRAY_BUFFER)}function d(m){let _=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let y=_!==null?_.count:g.count-1,E=g.count>=65535?Ar:Tr,T=new E(Math.ceil(y/3)*6,1),v=T.array;if(_!==null){let x=_.array;p=_.version;for(let S=0,I=0;S<y;S+=3){let A=x[S+0],L=x[S+1],O=x[S+2];v[I++]=A,v[I++]=L,v[I++]=L,v[I++]=O,v[I++]=O,v[I++]=A}}else{p=g.version;for(let x=0,S=0;x<y;x+=3){let I=x+0,A=x+1,L=x+2;v[S++]=I,v[S++]=A,v[S++]=A,v[S++]=L,v[S++]=L,v[S++]=I}}T.version=p;let b=r.get(m);b&&e.remove(b),r.set(m,T)}function h(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let _=s[m].deref();_!==void 0&&a(_)}}return{get:l,update:u,getWireframeAttribute:h,dispose:f}}function jy(i,e,t){let n;function s(d){n=d}let r,o;function c(d){r=d.type,o=d.bytesPerElement}function a(d,h){i.drawElements(n,h,r,d*o),t.update(h,n,1)}function l(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*o,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let _=0;for(let g=0;g<f;g++)_+=h[g];t.update(_,n,1)}this.setMode=s,this.setIndex=c,this.render=a,this.renderInstances=l,this.renderMultiDraw=u}function Jy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,c){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=c*(r/3);break;case i.LINES:t.lines+=c*(r/2);break;case i.LINE_STRIP:t.lines+=c*(r-1);break;case i.LINE_LOOP:t.lines+=c*r;break;case i.POINTS:t.points+=c*r;break;default:et("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Qy(i,e,t){let n=new WeakMap,s=new _t;function r(o,c,a){let l=o.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(c);if(h===void 0||h.count!==d){let I=function(){x.dispose(),n.delete(c),c.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let f=c.morphAttributes.position!==void 0,m=c.morphAttributes.normal!==void 0,_=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],p=c.morphAttributes.normal||[],y=c.morphAttributes.color||[],E=0;f===!0&&(E=1),m===!0&&(E=2),_===!0&&(E=3);let T=c.attributes.position.count*E,v=1;T>e.maxTextureSize&&(v=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let b=new Float32Array(T*v*4*d),x=new xo(b,T,v,d);x.type=tn,x.needsUpdate=!0;let S=E*4;for(let A=0;A<d;A++){let L=g[A],O=p[A],N=y[A],z=T*v*4*A;for(let K=0;K<L.count;K++){let q=K*S;f===!0&&(s.fromBufferAttribute(L,K),b[z+q+0]=s.x,b[z+q+1]=s.y,b[z+q+2]=s.z,b[z+q+3]=0),m===!0&&(s.fromBufferAttribute(O,K),b[z+q+4]=s.x,b[z+q+5]=s.y,b[z+q+6]=s.z,b[z+q+7]=0),_===!0&&(s.fromBufferAttribute(N,K),b[z+q+8]=s.x,b[z+q+9]=s.y,b[z+q+10]=s.z,b[z+q+11]=N.itemSize===4?s.w:1)}}h={count:d,texture:x,size:new tt(T,v)},n.set(c,h),c.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let m=c.morphTargetsRelative?1:1-f;a.getUniforms().setValue(i,"morphTargetBaseInfluence",m),a.getUniforms().setValue(i,"morphTargetInfluences",l)}a.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function ev(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function c(){r=new WeakMap}function a(l){let u=l.target;u.removeEventListener("dispose",a),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:c}}var tv={[ku]:"LINEAR_TONE_MAPPING",[zu]:"REINHARD_TONE_MAPPING",[Gu]:"CINEON_TONE_MAPPING",[Vu]:"ACES_FILMIC_TONE_MAPPING",[Wu]:"AGX_TONE_MAPPING",[Xu]:"NEUTRAL_TONE_MAPPING",[Hu]:"CUSTOM_TONE_MAPPING"};function nv(i,e,t,n,s,r){let o=new mn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,a=null,l=null,u=new Qt;u.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let d=new ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Nt(u,d),f=new Ls(-1,1,1,-1,0,1),m=null,_=null,g=!1,p,y=null,E=[],T=!1,v=performance.now();this.setSize=function(b,x){o.setSize(b,x),c!==null&&c.setSize(b,x),a!==null&&a.setSize(b,x);for(let S=0;S<E.length;S++){let I=E[S];I.setSize&&I.setSize(b,x)}},this.setEffects=function(b){E=b,T=E.length>0&&E[0].isRenderPass===!0;let x=o.width,S=o.height;E.length>0&&c===null&&(c=new mn(x,S,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),a=new mn(x,S,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&E.some(A=>A.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&l===null&&(l=new Pi(x,S),r===!0&&(l.format=fi,l.type=ks)),o.dispose(),o.depthTexture=I?l:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let A=0;A<E.length;A++){let L=E[A];L.setSize&&L.setSize(x,S),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(b,x){if(g||b.toneMapping===hi&&E.length===0)return!1;if(y=x,x!==null){let S=x.width,I=x.height;(o.width!==S||o.height!==I)&&this.setSize(S,I)}return T===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=hi,!0},this.hasRenderPass=function(){return T},this.end=function(b){b.toneMapping=p,g=!0;let x=performance.now(),S=(x-v)/1e3;v=x;let I=o,A=c;for(let L=0;L<E.length;L++){let O=E[L];O.enabled!==!1&&(O.render(b,A,I,S),O.needsSwap!==!1&&(I=A,A=A===c?a:c))}if(m!==b.outputColorSpace||_!==b.toneMapping){m=b.outputColorSpace,_=b.toneMapping,d.defines={},ht.getTransfer(m)===St&&(d.defines.SRGB_TRANSFER="");let L=tv[_];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(y),b.render(h,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var wm=new Ft,Tm=new Pi(1,1),Am=new Ao(1),Em=new xo,Rm=new hl,Cm=new wo,im=[],sm=[],rm=new Float32Array(16),om=new Float32Array(9),am=new Float32Array(4);function Hr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=im[s];if(r===void 0&&(r=new Float32Array(s),im[s]=r),e!==0){n.toArray(r,0);for(let o=1,c=0;o!==e;++o)c+=t,i[o].toArray(r,c)}return r}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function yc(i,e){let t=sm[e];t===void 0&&(t=new Int32Array(e),sm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function iv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function av(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,n))return;am.set(n),i.uniformMatrix2fv(this.addr,!1,am),jt(t,n)}}function lv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,n))return;om.set(n),i.uniformMatrix3fv(this.addr,!1,om),jt(t,n)}}function cv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,n))return;rm.set(n),i.uniformMatrix4fv(this.addr,!1,rm),jt(t,n)}}function uv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function pv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function vc(i){return i.version===0&&(i.compareFunction=nh,i.needsUpdate=!0),i}function _v(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vc(Tm):r=wm,t.setTexture2D(e||r,s)}function yv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Rm,s)}function vv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vc(Am):r=Cm,t.setTextureCube(e||r,s)}function bv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Em,s)}function Mv(i){switch(i){case 5126:return iv;case 35664:return sv;case 35665:return rv;case 35666:return ov;case 35674:return av;case 35675:return lv;case 35676:return cv;case 5124:case 35670:return uv;case 35667:case 35671:return hv;case 35668:case 35672:return dv;case 35669:case 35673:return fv;case 5125:return pv;case 36294:return mv;case 36295:return gv;case 36296:return xv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return yv;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return bv}}function Sv(i,e){i.uniform1fv(this.addr,e)}function wv(i,e){let t=Hr(e,this.size,2);i.uniform2fv(this.addr,t)}function Tv(i,e){let t=Hr(e,this.size,3);i.uniform3fv(this.addr,t)}function Av(i,e){let t=Hr(e,this.size,4);i.uniform4fv(this.addr,t)}function Ev(i,e){let t=Hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Rv(i,e){let t=Hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Cv(i,e){let t=Hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Iv(i,e){i.uniform1iv(this.addr,e)}function Pv(i,e){i.uniform2iv(this.addr,e)}function Lv(i,e){i.uniform3iv(this.addr,e)}function Nv(i,e){i.uniform4iv(this.addr,e)}function Dv(i,e){i.uniform1uiv(this.addr,e)}function Uv(i,e){i.uniform2uiv(this.addr,e)}function Ov(i,e){i.uniform3uiv(this.addr,e)}function Fv(i,e){i.uniform4uiv(this.addr,e)}function Bv(i,e,t){let n=this.cache,s=e.length,r=yc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=vc(Tm):o=wm;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||o,r[c])}function kv(i,e,t){let n=this.cache,s=e.length,r=yc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Rm,r[o])}function zv(i,e,t){let n=this.cache,s=e.length,r=yc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=vc(Am):o=Cm;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||o,r[c])}function Gv(i,e,t){let n=this.cache,s=e.length,r=yc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Em,r[o])}function Vv(i){switch(i){case 5126:return Sv;case 35664:return wv;case 35665:return Tv;case 35666:return Av;case 35674:return Ev;case 35675:return Rv;case 35676:return Cv;case 5124:case 35670:return Iv;case 35667:case 35671:return Pv;case 35668:case 35672:return Lv;case 35669:case 35673:return Nv;case 5125:return Dv;case 36294:return Uv;case 36295:return Ov;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return Bv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return zv;case 36289:case 36303:case 36311:case 36292:return Gv}}var vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Mv(t.type)}},bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vv(t.type)}},Mh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let c=s[r];c.setValue(e,t[c.id],n)}}},xh=/(\w+)(\])?(\[|\.)?/g;function lm(i,e){i.seq.push(e),i.map[e.id]=e}function Hv(i,e,t){let n=i.name,s=n.length;for(xh.lastIndex=0;;){let r=xh.exec(n),o=xh.lastIndex,c=r[1],a=r[2]==="]",l=r[3];if(a&&(c=c|0),l===void 0||l==="["&&o+2===s){lm(t,l===void 0?new vh(c,i,e):new bh(c,i,e));break}else{let d=t.map[c];d===void 0&&(d=new Mh(c),lm(t,d)),t=d}}}var zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let c=e.getActiveUniform(t,o),a=e.getUniformLocation(t,c.name);Hv(c,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let c=t[r],a=n[c.id];a.needsUpdate!==!1&&c.setValue(e,a.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function cm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Wv=37297,Xv=0;function $v(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let c=o+1;n.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return n.join(`
`)}var um=new st;function qv(i){ht._getMatrix(um,ht.workingColorSpace,i);let e=`mat3( ${um.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case mo:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function hm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let c=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+$v(i.getShaderSource(e),c)}else return r}function Yv(i,e){let t=qv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Zv={[ku]:"Linear",[zu]:"Reinhard",[Gu]:"Cineon",[Vu]:"ACESFilmic",[Wu]:"AgX",[Xu]:"Neutral",[Hu]:"Custom"};function Kv(i,e){let t=Zv[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var mc=new G;function jv(){ht.getLuminanceCoefficients(mc);let i=mc.x.toFixed(4),e=mc.y.toFixed(4),t=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function Qv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function e1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:c}}return t}function qo(i){return i!==""}function dm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function fm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var t1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(i){return i.replace(t1,n1)}function n1(i,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Sh(t)}var i1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pm(i){return i.replace(i1,s1)}function s1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var r1={[Uo]:"SHADOWMAP_TYPE_PCF",[Ur]:"SHADOWMAP_TYPE_VSM"};function o1(i){return r1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var a1={[ns]:"ENVMAP_MODE_REFRACTION"};function l1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":a1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var c1={[Bu]:"ENVMAP_BLENDING_MULTIPLY",[Np]:"ENVMAP_BLENDING_MIX",[Dp]:"ENVMAP_BLENDING_ADD"};function u1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":c1[i.combine]||"ENVMAP_BLENDING_NONE"}function h1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,c=t.fragmentShader,a=o1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=l1(t),d=u1(t),h=Jv(t),f=Qv(r),m=s.createProgram(),_,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qo).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qo).join(`
`),g.length>0&&(g+=`
`)):(_=[mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),g=[mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?ut.tonemapping_pars_fragment:"",t.toneMapping!==hi?Kv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,Yv("linearToOutputTexel",t.outputColorSpace),jv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qo).join(`
`)),o=Sh(o),o=dm(o,t),o=fm(o,t),c=Sh(c),c=dm(c,t),c=fm(c,t),o=pm(o),c=pm(c),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=p+_+o,E=p+g+c,T=cm(s,s.VERTEX_SHADER,y),v=cm(s,s.FRAGMENT_SHADER,E);s.attachShader(m,T),s.attachShader(m,v),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(T)||"",N=s.getShaderInfoLog(v)||"",z=L.trim(),K=O.trim(),q=N.trim(),Y=!0,oe=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,T,v);else{let $=hm(s,T,"vertex"),ie=hm(s,v,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+$+`
`+ie)}else z!==""?Ze("WebGLProgram: Program Info Log:",z):(K===""||q==="")&&(oe=!1);oe&&(A.diagnostics={runnable:Y,programLog:z,vertexShader:{log:K,prefix:_},fragmentShader:{log:q,prefix:g}})}s.deleteShader(T),s.deleteShader(v),x=new zr(s,m),S=e1(s,m)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,Wv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=v,this}var d1=0,wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Th(e),t.set(e,n)),n}},Th=class{constructor(e){this.id=d1++,this.code=e,this.usedTimes=0}};function f1(i){return i===is||i===Vo||i===Ho}function p1(i,e,t,n,s,r){let o=new Mr,c=new wh,a=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return a.add(x),x===0?"uv":`uv${x}`}function m(x,S,I,A,L,O){let N=A.fog,z=L.geometry,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Y=e.get(x.envMap||K,q),oe=h[x.type],$=n.precision;x.precision!==null&&($=n.getMaxPrecision(x.precision),$!==x.precision&&Ze("WebGLProgram.getParameters:",x.precision,"not supported, using",$,"instead."));let ie=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,F=ie!==void 0?ie.length:0,ee=0;z.morphAttributes.position!==void 0&&(ee=1),z.morphAttributes.normal!==void 0&&(ee=2),z.morphAttributes.color!==void 0&&(ee=3);let xe,V,me,B;if(oe){let Oe=gi[oe];xe=Oe.vertexShader,V=Oe.fragmentShader}else{xe=x.vertexShader,V=x.fragmentShader;let Oe=c.getVertexShaderStage(x),lt=c.getFragmentShaderStage(x);c.update(x,Oe,lt),me=Oe.id,B=lt.id}let U=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),ge=L.isInstancedMesh===!0,Ae=L.isBatchedMesh===!0,ye=!!x.map,ke=!!x.matcap,De=!!Y,Ce=De&&Y.isPMREMTexture===!0,je=!!x.aoMap,W=!!x.lightMap,ue=!!x.bumpMap&&x.wireframe===!1,ve=!!x.normalMap,Z=!!x.displacementMap,te=!!x.emissiveMap,de=!!x.metalnessMap,P=!!x.roughnessMap,X=x.anisotropy>0,R=x.clearcoat>0,_e=x.diffuseRoughness>0,fe=x.dispersion>0,Ie=x.retroreflectivity>0,se=x.iridescence>0,gt=x.sheen>0,ze=x.transmission>0,Ve=X&&!!x.anisotropyMap,C=R&&!!x.clearcoatMap,M=R&&!!x.clearcoatNormalMap,H=R&&!!x.clearcoatRoughnessMap,pe=_e&&!!x.diffuseRoughnessMap,re=se&&!!x.iridescenceMap,Te=se&&!!x.iridescenceThicknessMap,Me=gt&&!!x.sheenColorMap,ce=gt&&!!x.sheenRoughnessMap,le=!!x.specularMap,be=!!x.specularColorMap,Ge=!!x.specularIntensityMap,D=ze&&!!x.transmissionMap,he=ze&&!!x.thicknessMap,Se=!!x.gradientMap,Ee=!!x.alphaMap,Ne=x.alphaTest>0,Ue=!!x.alphaHash,nt=!!x.extensions,we=hi;x.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(we=i.toneMapping);let ot=Ce?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,qe={shaderID:oe,shaderType:x.type,shaderName:x.name,vertexShader:xe,fragmentShader:V,defines:x.defines,customVertexShaderID:me,customFragmentShaderID:B,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:$,batching:Ae,batchingColor:Ae&&L._colorsTexture!==null,instancing:ge,instancingColor:ge&&L.instanceColor!==null,instancingMorph:ge&&L.morphTexture!==null,outputColorSpace:U===null?i.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ye,matcap:ke,envMap:De,envMapMode:De&&Y.mapping,envMapPMREM:Ce,envMapMaxLod:Ce?ot.length-1:null,envMapSize:Ce?ot[0].width:null,aoMap:je,lightMap:W,bumpMap:ue,normalMap:ve,displacementMap:Z,emissiveMap:te,normalMapObjectSpace:ve&&x.normalMapType===Bp,normalMapTangentSpace:ve&&x.normalMapType===hc,packedNormalMap:ve&&x.normalMapType===hc&&f1(x.normalMap.format),metalnessMap:de,roughnessMap:P,anisotropy:X,anisotropyMap:Ve,clearcoat:R,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:_e,diffuseRoughnessMap:pe,dispersion:fe,retroreflection:Ie,iridescence:se,iridescenceMap:re,iridescenceThicknessMap:Te,sheen:gt,sheenColorMap:Me,sheenRoughnessMap:ce,specularMap:le,specularColorMap:be,specularIntensityMap:Ge,transmission:ze,transmissionMap:D,thicknessMap:he,gradientMap:Se,opaque:x.transparent===!1&&x.blending===Or&&x.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Ne,alphaHash:Ue,combine:x.combine,mapUv:ye&&f(x.map.channel),aoMapUv:je&&f(x.aoMap.channel),lightMapUv:W&&f(x.lightMap.channel),bumpMapUv:ue&&f(x.bumpMap.channel),normalMapUv:ve&&f(x.normalMap.channel),displacementMapUv:Z&&f(x.displacementMap.channel),emissiveMapUv:te&&f(x.emissiveMap.channel),metalnessMapUv:de&&f(x.metalnessMap.channel),roughnessMapUv:P&&f(x.roughnessMap.channel),anisotropyMapUv:Ve&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:re&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ce&&f(x.sheenRoughnessMap.channel),specularMapUv:le&&f(x.specularMap.channel),specularColorMapUv:be&&f(x.specularColorMap.channel),specularIntensityMapUv:Ge&&f(x.specularIntensityMap.channel),transmissionMapUv:D&&f(x.transmissionMap.channel),thicknessMapUv:he&&f(x.thicknessMap.channel),alphaMapUv:Ee&&f(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ve||X),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(ye||Ee),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&ve===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:J,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:ee,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:ye&&x.map.isVideoTexture===!0&&ht.getTransfer(x.map.colorSpace)===St,decodeVideoTextureEmissive:te&&x.emissiveMap.isVideoTexture===!0&&ht.getTransfer(x.emissiveMap.colorSpace)===St,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ln,flipSided:x.side===_n,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:nt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&x.extensions.multiDraw===!0||Ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return qe.vertexUv1s=a.has(1),qe.vertexUv2s=a.has(2),qe.vertexUv3s=a.has(3),a.clear(),qe}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)S.push(I),S.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(g(S,x),p(S,x)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function p(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let S=h[x.type],I;if(S){let A=gi[S];I=fc.clone(A.uniforms)}else I=x.uniforms;return I}function E(x,S){let I=u.get(S);return I!==void 0?++I.usedTimes:(I=new h1(i,S,x,s),l.push(I),u.set(S,I)),I}function T(x){if(--x.usedTimes===0){let S=l.indexOf(x);l[S]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function v(x){c.remove(x)}function b(){c.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:y,acquireProgram:E,releaseProgram:T,releaseShaderCache:v,programs:l,dispose:b}}function m1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let c=i.get(o);return c===void 0&&(c={},i.set(o,c)),c}function n(o){i.delete(o)}function s(o,c,a){i.get(o)[c]=a}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function g1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function gm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function c(h,f,m,_,g,p){let y=i[e];return y===void 0?(y={id:h.id,object:h,geometry:f,material:m,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:g,group:p},i[e]=y):(y.id=h.id,y.object=h,y.geometry=f,y.material=m,y.materialVariant=o(h),y.groupOrder=_,y.renderOrder=h.renderOrder,y.z=g,y.group=p),e++,y}function a(h,f,m,_,g,p,y){y.reversedDepth===!0&&(g=-g);let E=c(h,f,m,_,g,p);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):t.push(E)}function l(h,f,m,_,g,p){let y=c(h,f,m,_,g,p);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function u(h,f){t.length>1&&t.sort(h||g1),n.length>1&&n.sort(f||gm),s.length>1&&s.sort(f||gm)}function d(){for(let h=e,f=i.length;h<f;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:d,sort:u}}function x1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new xm,i.set(n,[o])):s>=r.length?(o=new xm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function _1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Ke};break;case"SpotLight":t={position:new G,direction:new G,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function y1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var v1=0;function b1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function M1(i){let e=new _1,t=y1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Qe,o=new Qe;function c(l){let u=0,d=0,h=0,f=0,m=0,_=0,g=0,p=0,y=0,E=0,T=0,v=0,b=0,x=0,S=0,I=0;l.sort(b1);for(let L=0,O=l.length;L<O;L++){let N=l[L],z=N.color,K=N.intensity,q=N.distance,Y=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===is?Y=N.shadow.map.texture:Y=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=z.r*K,d+=z.g*K,h+=z.b*K;else if(N.isSunLight){let oe=e.get(N);if(oe.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,ie=t.get(N);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[m]=ie,n.sunShadowMap[m]=Y;let F=$.getViewportCount();for(let ee=0;ee<F;ee++)n.sunShadowMatrix[_+ee]=$.getMatrix(ee),n.sunShadowCascade[_+ee]=$._cascadeData[ee];_+=F,m++}n.sun[f]=oe,f++}else if(N.isDirectionalLight){let oe=e.get(N);if(oe.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,ie=t.get(N);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,n.directionalShadow[g]=ie,n.directionalShadowMap[g]=Y,n.directionalShadowMatrix[g]=N.shadow.matrix,v++}n.directional[g]=oe,g++}else if(N.isSpotLight){let oe=e.get(N);oe.position.setFromMatrixPosition(N.matrixWorld),oe.color.copy(z).multiplyScalar(K),oe.distance=q,oe.coneCos=Math.cos(N.angle),oe.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),oe.decay=N.decay,n.spot[y]=oe;let $=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,$.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[y]=$.matrix,N.castShadow){let ie=t.get(N);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,n.spotShadow[y]=ie,n.spotShadowMap[y]=Y,x++}y++}else if(N.isRectAreaLight){let oe=e.get(N);oe.color.copy(z).multiplyScalar(K),oe.halfWidth.set(N.width*.5,0,0),oe.halfHeight.set(0,N.height*.5,0),n.rectArea[E]=oe,E++}else if(N.isPointLight){let oe=e.get(N);if(oe.color.copy(N.color).multiplyScalar(N.intensity),oe.distance=N.distance,oe.decay=N.decay,N.castShadow){let $=N.shadow,ie=t.get(N);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,ie.shadowCameraNear=$.camera.near,ie.shadowCameraFar=$.camera.far,n.pointShadow[p]=ie,n.pointShadowMap[p]=Y,n.pointShadowMatrix[p]=N.shadow.matrix,b++}n.point[p]=oe,p++}else if(N.isHemisphereLight){let oe=e.get(N);oe.skyColor.copy(N.color).multiplyScalar(K),oe.groundColor.copy(N.groundColor).multiplyScalar(K),n.hemi[T]=oe,T++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let A=n.hash;(A.sunLength!==f||A.directionalLength!==g||A.pointLength!==p||A.spotLength!==y||A.rectAreaLength!==E||A.hemiLength!==T||A.numSunShadows!==m||A.numDirectionalShadows!==v||A.numPointShadows!==b||A.numSpotShadows!==x||A.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=E,n.point.length=p,n.hemi.length=T,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,A.sunLength=f,A.directionalLength=g,A.pointLength=p,A.spotLength=y,A.rectAreaLength=E,A.hemiLength=T,A.numSunShadows=m,A.numDirectionalShadows=v,A.numPointShadows=b,A.numSpotShadows=x,A.numSpotMaps=S,n.version=v1++)}function a(l,u){let d=0,h=0,f=0,m=0,_=0,g=0,p=u.matrixWorldInverse;for(let y=0,E=l.length;y<E;y++){let T=l[y];if(T.isSunLight){let v=n.sun[d];v.direction.setFromMatrixPosition(T.matrixWorld),v.direction.transformDirection(p),d++}else if(T.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),h++}else if(T.isSpotLight){let v=n.spot[m];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),m++}else if(T.isRectAreaLight){let v=n.rectArea[_];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(T.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(T.width*.5,0,0),v.halfHeight.set(0,T.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),_++}else if(T.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(p),f++}else if(T.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(T.matrixWorld),v.direction.transformDirection(p),g++}}}return{setup:c,setupView:a,state:n}}function _m(i){let e=new M1(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function c(d){n.push(d)}function a(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:c}}function S1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),c;return o===void 0?(c=new _m(i),e.set(s,[c])):r>=o.length?(c=new _m(i),o.push(c)):c=o[r],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var w1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T1=`uniform sampler2D shadow_pass;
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
}`,A1=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],E1=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],ym=new Qe,$o=new G,_h=new G;function R1(i,e,t){let n=new es,s=new tt,r=new tt,o=new _t,c=new gl,a=new xl,l={},u=t.maxTextureSize,d={[Bn]:_n,[_n]:Bn,[ln]:ln},h=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:w1,fragmentShader:T1}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new Qt;m.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Nt(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uo;let p=this.type;this.render=function(b,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===pp&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Uo);let I=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Us),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let N=p!==this.type;N&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(K=>K.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,K=b.length;z<K;z++){let q=b[z],Y=q.shadow;if(Y===void 0){Ze("WebGLShadowMap:",q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let oe=Y.getFrameExtents();s.multiply(oe),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/oe.x),s.x=r.x*oe.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/oe.y),s.y=r.y*oe.y,Y.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=$,Y.map===null||N===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Ur){if(q.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new mn(s.x,s.y,{format:is,type:Rn,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),Y.map.texture.name=q.name+".shadowMap",Y.map.depthTexture=new Pi(s.x,s.y,tn),Y.map.depthTexture.name=q.name+".shadowMapDepth",Y.map.depthTexture.format=oi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=It,Y.map.depthTexture.magFilter=It}else q.isPointLight?(Y.map=new Yo(s.x),Y.map.depthTexture=new Ao(s.x,jn)):(Y.map=new mn(s.x,s.y),Y.map.depthTexture=new Pi(s.x,s.y,jn)),Y.map.depthTexture.name=q.name+".shadowMap",Y.map.depthTexture.format=oi,this.type===Uo?(Y.map.depthTexture.compareFunction=$?th:eh,Y.map.depthTexture.minFilter=Zt,Y.map.depthTexture.magFilter=Zt):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=It,Y.map.depthTexture.magFilter=It);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let ie=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();q.isPointLight!==!0&&Y.updateMatrices(q,S);let F=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:S.layers;for(let ee=0;ee<ie;ee++){let xe=Y.getCamera(ee);if(q.isPointLight){let V=Y.camera,me=Y.matrix,B=q.distance||V.far;B!==V.far&&(V.far=B,V.updateProjectionMatrix()),$o.setFromMatrixPosition(q.matrixWorld),V.position.copy($o),_h.copy(V.position),_h.add(A1[ee]),V.up.copy(E1[ee]),V.lookAt(_h),V.updateMatrixWorld(),me.makeTranslation(-$o.x,-$o.y,-$o.z),ym.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(ym,V.coordinateSystem,V.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,ee),i.clear();else{ee===0&&(i.setRenderTarget(Y.map),i.clear());let V=Y.getViewport(ee);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),O.viewport(o)}n=Y.getFrustum(ee),T(x,S,xe,q,F,this.type)}Y.isPointLightShadow!==!0&&this.type===Ur&&y(Y,S),Y.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(I,A,L)};function y(b,x){let S=e.update(_);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new mn(s.x,s.y,{format:is,type:Rn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,S,h,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,S,f,_,null)}function E(b,x,S,I){let A=null,L=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)A=L;else if(A=S.isPointLight===!0?a:c,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=A.uuid,N=x.uuid,z=l[O];z===void 0&&(z={},l[O]=z);let K=z[N];K===void 0&&(K=A.clone(),z[N]=K,x.addEventListener("dispose",v)),A=K}if(A.visible=x.visible,A.wireframe=x.wireframe,I===Ur?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:d[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=i.properties.get(A);O.light=S}return A}function T(b,x,S,I,A,L){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===Ur)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let z=e.update(b),K=b.material;if(Array.isArray(K)){let q=z.groups;for(let Y=0,oe=q.length;Y<oe;Y++){let $=q[Y],ie=K[$.materialIndex];if(ie&&ie.visible){let F=E(b,ie,I,L);b.onBeforeShadow(i,b,x,S,z,F,$),i.renderBufferDirect(S,null,z,F,b,$),b.onAfterShadow(i,b,x,S,z,F,$)}}}else if(K.visible){let q=E(b,K,I,L);b.onBeforeShadow(i,b,x,S,z,q,null),i.renderBufferDirect(S,null,z,q,b,null),b.onAfterShadow(i,b,x,S,z,q,null)}}let N=b.children;for(let z=0,K=N.length;z<K;z++)T(N[z],x,S,I,A,L)}function v(b){b.target.removeEventListener("dispose",v);for(let S in l){let I=l[S],A=b.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function C1(i,e){function t(){let D=!1,he=new _t,Se=null,Ee=new _t(0,0,0,0);return{setMask:function(Ne){Se!==Ne&&!D&&(i.colorMask(Ne,Ne,Ne,Ne),Se=Ne)},setLocked:function(Ne){D=Ne},setClear:function(Ne,Ue,nt,we,ot){ot===!0&&(Ne*=we,Ue*=we,nt*=we),he.set(Ne,Ue,nt,we),Ee.equals(he)===!1&&(i.clearColor(Ne,Ue,nt,we),Ee.copy(he))},reset:function(){D=!1,Se=null,Ee.set(-1,0,0,0)}}}function n(){let D=!1,he=!1,Se=null,Ee=null,Ne=null;return{setReversed:function(Ue){if(he!==Ue){let nt=e.get("EXT_clip_control");Ue?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),he=Ue;let we=Ne;Ne=null,this.setClear(we)}},getReversed:function(){return he},setTest:function(Ue){Ue?J(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(Ue){Se!==Ue&&!D&&(i.depthMask(Ue),Se=Ue)},setFunc:function(Ue){if(he&&(Ue=Yp[Ue]),Ee!==Ue){switch(Ue){case nl:i.depthFunc(i.NEVER);break;case il:i.depthFunc(i.ALWAYS);break;case sl:i.depthFunc(i.LESS);break;case gr:i.depthFunc(i.LEQUAL);break;case rl:i.depthFunc(i.EQUAL);break;case ol:i.depthFunc(i.GEQUAL);break;case al:i.depthFunc(i.GREATER);break;case ll:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=Ue}},setLocked:function(Ue){D=Ue},setClear:function(Ue){Ne!==Ue&&(Ne=Ue,he&&(Ue=1-Ue),i.clearDepth(Ue))},reset:function(){D=!1,Se=null,Ee=null,Ne=null,he=!1}}}function s(){let D=!1,he=null,Se=null,Ee=null,Ne=null,Ue=null,nt=null,we=null,ot=null;return{setTest:function(qe){D||(qe?J(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(qe){he!==qe&&!D&&(i.stencilMask(qe),he=qe)},setFunc:function(qe,Oe,lt){(Se!==qe||Ee!==Oe||Ne!==lt)&&(i.stencilFunc(qe,Oe,lt),Se=qe,Ee=Oe,Ne=lt)},setOp:function(qe,Oe,lt){(Ue!==qe||nt!==Oe||we!==lt)&&(i.stencilOp(qe,Oe,lt),Ue=qe,nt=Oe,we=lt)},setLocked:function(qe){D=qe},setClear:function(qe){ot!==qe&&(i.clearStencil(qe),ot=qe)},reset:function(){D=!1,he=null,Se=null,Ee=null,Ne=null,Ue=null,nt=null,we=null,ot=null}}}let r=new t,o=new n,c=new s,a={},l=new WeakMap,u={},d={},h={},f=new WeakMap,m=[],_=null,g=!1,p=null,y=null,E=null,T=null,v=null,b=null,x=null,S=new Ke(0,0,0),I=0,A=!1,L=null,O=null,N=null,z=null,K=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,oe=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec($)[1]),Y=oe>=1):$.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Y=oe>=2);let ie=null,F={},ee=i.getParameter(i.SCISSOR_BOX),xe=i.getParameter(i.VIEWPORT),V=new _t().fromArray(ee),me=new _t().fromArray(xe);function B(D,he,Se,Ee){let Ne=new Uint8Array(4),Ue=i.createTexture();i.bindTexture(D,Ue),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<Se;nt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,Ne):i.texImage2D(he+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ne);return Ue}let U={};U[i.TEXTURE_2D]=B(i.TEXTURE_2D,i.TEXTURE_2D,1),U[i.TEXTURE_CUBE_MAP]=B(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[i.TEXTURE_2D_ARRAY]=B(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),U[i.TEXTURE_3D]=B(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),J(i.DEPTH_TEST),o.setFunc(gr),ve(!1),Z(Nu),J(i.CULL_FACE),W(Us);function J(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function ge(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function Ae(D,he){return D===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===he&&h[i.READ_FRAMEBUFFER]===he?!1:(i.bindFramebuffer(i.FRAMEBUFFER,he),h[i.DRAW_FRAMEBUFFER]=he,h[i.READ_FRAMEBUFFER]=he,!0):h[D]===he?!1:(i.bindFramebuffer(D,he),h[D]=he,!0)}function ye(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),h[D]||null}function ke(D,he){let Se=m,Ee=!1;if(D){Se=f.get(he),Se===void 0&&(Se=[],f.set(he,Se));let Ne=D.textures;if(Se.length!==Ne.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let Ue=0,nt=Ne.length;Ue<nt;Ue++)Se[Ue]=i.COLOR_ATTACHMENT0+Ue;Se.length=Ne.length,Ee=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(Se)}function De(D){return _!==D?(i.useProgram(D),_=D,!0):!1}let Ce={[Fs]:i.FUNC_ADD,[gp]:i.FUNC_SUBTRACT,[xp]:i.FUNC_REVERSE_SUBTRACT};Ce[_p]=i.MIN,Ce[yp]=i.MAX;let je={[vp]:i.ZERO,[bp]:i.ONE,[Mp]:i.SRC_COLOR,[Ou]:i.SRC_ALPHA,[Rp]:i.SRC_ALPHA_SATURATE,[Ap]:i.DST_COLOR,[wp]:i.DST_ALPHA,[Sp]:i.ONE_MINUS_SRC_COLOR,[Fu]:i.ONE_MINUS_SRC_ALPHA,[Ep]:i.ONE_MINUS_DST_COLOR,[Tp]:i.ONE_MINUS_DST_ALPHA,[Cp]:i.CONSTANT_COLOR,[Ip]:i.ONE_MINUS_CONSTANT_COLOR,[Pp]:i.CONSTANT_ALPHA,[Lp]:i.ONE_MINUS_CONSTANT_ALPHA};function W(D,he,Se,Ee,Ne,Ue,nt,we,ot,qe){if(D===Us){g===!0&&(ge(i.BLEND),g=!1);return}if(g===!1&&(J(i.BLEND),g=!0),D!==mp){if(D!==p||qe!==A){if((y!==Fs||v!==Fs)&&(i.blendEquation(i.FUNC_ADD),y=Fs,v=Fs),qe)switch(D){case Or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Os:i.blendFunc(i.ONE,i.ONE);break;case Du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",D);break}else switch(D){case Or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Du:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uu:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",D);break}E=null,T=null,b=null,x=null,S.set(0,0,0),I=0,p=D,A=qe}return}Ne=Ne||he,Ue=Ue||Se,nt=nt||Ee,(he!==y||Ne!==v)&&(i.blendEquationSeparate(Ce[he],Ce[Ne]),y=he,v=Ne),(Se!==E||Ee!==T||Ue!==b||nt!==x)&&(i.blendFuncSeparate(je[Se],je[Ee],je[Ue],je[nt]),E=Se,T=Ee,b=Ue,x=nt),(we.equals(S)===!1||ot!==I)&&(i.blendColor(we.r,we.g,we.b,ot),S.copy(we),I=ot),p=D,A=!1}function ue(D,he){D.side===ln?ge(i.CULL_FACE):J(i.CULL_FACE);let Se=D.side===_n;he&&(Se=!Se),ve(Se),D.blending===Or&&D.transparent===!1?W(Us):W(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let Ee=D.stencilWrite;c.setTest(Ee),Ee&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),de(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(D){L!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),L=D)}function Z(D){D!==dp?(J(i.CULL_FACE),D!==O&&(D===Nu?i.cullFace(i.BACK):D===fp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),O=D}function te(D){D!==N&&(Y&&i.lineWidth(D),N=D)}function de(D,he,Se){D?(J(i.POLYGON_OFFSET_FILL),(z!==he||K!==Se)&&(z=he,K=Se,o.getReversed()&&(he=-he,Se=-Se),i.polygonOffset(he,Se))):ge(i.POLYGON_OFFSET_FILL)}function P(D){D?J(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function X(D){D===void 0&&(D=i.TEXTURE0+q-1),ie!==D&&(i.activeTexture(D),ie=D)}function R(D,he,Se){Se===void 0&&(ie===null?Se=i.TEXTURE0+q-1:Se=ie);let Ee=F[Se];Ee===void 0&&(Ee={type:void 0,texture:void 0},F[Se]=Ee),(Ee.type!==D||Ee.texture!==he)&&(ie!==Se&&(i.activeTexture(Se),ie=Se),i.bindTexture(D,he||U[D]),Ee.type=D,Ee.texture=he)}function _e(){let D=F[ie];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function fe(){try{i.compressedTexImage2D(...arguments)}catch(D){et("WebGLState:",D)}}function Ie(){try{i.compressedTexImage3D(...arguments)}catch(D){et("WebGLState:",D)}}function se(){try{i.texSubImage2D(...arguments)}catch(D){et("WebGLState:",D)}}function gt(){try{i.texSubImage3D(...arguments)}catch(D){et("WebGLState:",D)}}function ze(){try{i.compressedTexSubImage2D(...arguments)}catch(D){et("WebGLState:",D)}}function Ve(){try{i.compressedTexSubImage3D(...arguments)}catch(D){et("WebGLState:",D)}}function C(){try{i.texStorage2D(...arguments)}catch(D){et("WebGLState:",D)}}function M(){try{i.texStorage3D(...arguments)}catch(D){et("WebGLState:",D)}}function H(){try{i.texImage2D(...arguments)}catch(D){et("WebGLState:",D)}}function pe(){try{i.texImage3D(...arguments)}catch(D){et("WebGLState:",D)}}function re(D){return d[D]!==void 0?d[D]:i.getParameter(D)}function Te(D,he){d[D]!==he&&(i.pixelStorei(D,he),d[D]=he)}function Me(D){V.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),V.copy(D))}function ce(D){me.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),me.copy(D))}function le(D,he){let Se=l.get(he);Se===void 0&&(Se=new WeakMap,l.set(he,Se));let Ee=Se.get(D);Ee===void 0&&(Ee=i.getUniformBlockIndex(he,D.name),i.uniformBlockBinding(he,Ee,Ee),Se.set(D,Ee))}function be(D,he,Se){let Ne=l.get(he).get(D);a[Ne]!==Se&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ne,Se),a[Ne]=Se)}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},ie=null,F={},h={},a={},f=new WeakMap,m=[],_=null,g=!1,p=null,y=null,E=null,T=null,v=null,b=null,x=null,S=new Ke(0,0,0),I=0,A=!1,L=null,O=null,N=null,z=null,K=null,V.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:J,disable:ge,bindFramebuffer:Ae,getBoundFramebuffer:ye,drawBuffers:ke,useProgram:De,setBlending:W,setMaterial:ue,setFlipSided:ve,setCullFace:Z,setLineWidth:te,setPolygonOffset:de,setScissorTest:P,activeTexture:X,bindTexture:R,unbindTexture:_e,compressedTexImage2D:fe,compressedTexImage3D:Ie,texImage2D:H,texImage3D:pe,pixelStorei:Te,getParameter:re,updateUBOMapping:le,uniformBlockBinding:be,texStorage2D:C,texStorage3D:M,texSubImage2D:se,texSubImage3D:gt,compressedTexSubImage2D:ze,compressedTexSubImage3D:Ve,scissor:Me,viewport:ce,reset:Ge}}function I1(i,e,t,n,s,r,o){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tt,u=new WeakMap,d=new Set,h,f=new WeakMap,m=new Set,_=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,M){return g?new OffscreenCanvas(C,M):yr("canvas")}function y(C,M,H){let pe=1,re=Ve(C);if((re.width>H||re.height>H)&&(pe=H/Math.max(re.width,re.height)),pe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Te=Math.floor(pe*re.width),Me=Math.floor(pe*re.height);h===void 0&&(h=p(Te,Me));let ce=M?p(Te,Me):h;return ce.width=Te,ce.height=Me,ce.getContext("2d").drawImage(C,0,0,Te,Me),Ze("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Te+"x"+Me+")."),ce}else return"data"in C&&Ze("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),C;return C}function E(C){return C.type===tn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function T(C){i.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,M,H,pe,re,Te=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Me;pe&&(Me=e.get("EXT_texture_norm16"),Me||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=M;if(M===i.RED&&(H===i.FLOAT&&(ce=i.R32F),H===i.HALF_FLOAT&&(ce=i.R16F),H===i.UNSIGNED_BYTE&&(ce=i.R8),H===i.UNSIGNED_SHORT&&Me&&(ce=Me.R16_EXT),H===i.SHORT&&Me&&(ce=Me.R16_SNORM_EXT)),M===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(ce=i.R8UI),H===i.UNSIGNED_SHORT&&(ce=i.R16UI),H===i.UNSIGNED_INT&&(ce=i.R32UI),H===i.BYTE&&(ce=i.R8I),H===i.SHORT&&(ce=i.R16I),H===i.INT&&(ce=i.R32I)),M===i.RG&&(H===i.FLOAT&&(ce=i.RG32F),H===i.HALF_FLOAT&&(ce=i.RG16F),H===i.UNSIGNED_BYTE&&(ce=i.RG8),H===i.UNSIGNED_SHORT&&Me&&(ce=Me.RG16_EXT),H===i.SHORT&&Me&&(ce=Me.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(ce=i.RG8UI),H===i.UNSIGNED_SHORT&&(ce=i.RG16UI),H===i.UNSIGNED_INT&&(ce=i.RG32UI),H===i.BYTE&&(ce=i.RG8I),H===i.SHORT&&(ce=i.RG16I),H===i.INT&&(ce=i.RG32I)),M===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),H===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),H===i.UNSIGNED_INT&&(ce=i.RGB32UI),H===i.BYTE&&(ce=i.RGB8I),H===i.SHORT&&(ce=i.RGB16I),H===i.INT&&(ce=i.RGB32I)),M===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),H===i.UNSIGNED_INT&&(ce=i.RGBA32UI),H===i.BYTE&&(ce=i.RGBA8I),H===i.SHORT&&(ce=i.RGBA16I),H===i.INT&&(ce=i.RGBA32I)),M===i.RGB&&(H===i.UNSIGNED_SHORT&&Me&&(ce=Me.RGB16_EXT),H===i.SHORT&&Me&&(ce=Me.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),M===i.RGBA){let le=Te?mo:ht.getTransfer(re);H===i.FLOAT&&(ce=i.RGBA32F),H===i.HALF_FLOAT&&(ce=i.RGBA16F),H===i.UNSIGNED_BYTE&&(ce=le===St?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&Me&&(ce=Me.RGBA16_EXT),H===i.SHORT&&Me&&(ce=Me.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function x(C,M){let H;return C?M===null||M===jn||M===ks?H=i.DEPTH24_STENCIL8:M===tn?H=i.DEPTH32F_STENCIL8:M===Br&&(H=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===jn||M===ks?H=i.DEPTH_COMPONENT24:M===tn?H=i.DEPTH_COMPONENT32F:M===Br&&(H=i.DEPTH_COMPONENT16),H}function S(C,M){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==It&&C.minFilter!==Zt?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function I(C){let M=new WeakRef(C);n.get(C).__ref=M,m.add(M),_.register(C,M,M)}function A(C){let M=n.get(C).__ref;M!==void 0&&(m.delete(M),_.unregister(M))}function L(C){N(C.target)}function O(C){z(C.target)}function N(C){C.removeEventListener("dispose",L),A(C),q(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&d.delete(C)}function z(C){C.removeEventListener("dispose",O),A(C),oe(C)}function K(){for(let C of m){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?z(M):N(M))}m.clear(),d.clear()}function q(C){let M=n.get(C);if(M.__webglInit===void 0)return;let H=C.source,pe=f.get(H);if(pe){let re=pe[M.__cacheKey];re.usedTimes--,re.usedTimes===0&&Y(C),Object.keys(pe).length===0&&f.delete(H)}n.remove(C)}function Y(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let H=C.source,pe=f.get(H);delete pe[M.__cacheKey],o.memory.textures--}function oe(C){let M=n.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&N(H),C.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(M.__webglFramebuffer[re]))for(let Te=0;Te<M.__webglFramebuffer[re].length;Te++)i.deleteFramebuffer(M.__webglFramebuffer[re][Te]);else i.deleteFramebuffer(M.__webglFramebuffer[re]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[re])}else{if(Array.isArray(M.__webglFramebuffer))for(let re=0;re<M.__webglFramebuffer.length;re++)i.deleteFramebuffer(M.__webglFramebuffer[re]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let re=0;re<M.__webglColorRenderbuffer.length;re++)M.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[re]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let pe=C.textures;for(let re=0,Te=pe.length;re<Te;re++){let Me=n.get(pe[re]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),o.memory.textures--),n.remove(pe[re])}n.remove(C)}let $=0;function ie(){$=0}function F(){return $}function ee(C){$=C}function xe(){let C=$;return C>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,C}function V(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function me(C,M){let H=n.get(C);if(C.isVideoTexture&&gt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let pe=C.image;if(pe===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{W(H,C,M);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+M)}function B(C,M){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){W(H,C,M);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+M)}function U(C,M){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){W(H,C,M);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+M)}function J(C,M){let H=n.get(C);if(C.version>0&&H.__version!==C.version){ue(H,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+M)}let ge={[Ki]:i.REPEAT,[Dn]:i.CLAMP_TO_EDGE,[xr]:i.MIRRORED_REPEAT},Ae={[It]:i.NEAREST,[Fr]:i.NEAREST_MIPMAP_NEAREST,[Fo]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[El]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},ye={[zp]:i.NEVER,[nh]:i.ALWAYS,[Gp]:i.LESS,[eh]:i.LEQUAL,[Vp]:i.EQUAL,[th]:i.GEQUAL,[Hp]:i.GREATER,[Wp]:i.NOTEQUAL};function ke(C,M){let H=M.magFilter,pe=M.minFilter;if(M.type===tn&&M.format!==oi&&M.format!==fi&&e.has("OES_texture_float_linear")===!1&&((H!==It||pe!==It&&pe!==Fr)&&On("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=It,pe=pe!==It&&pe!==Zt&&M.mipmaps.length>0?Fr:It),i.texParameteri(C,i.TEXTURE_WRAP_S,ge[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ge[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ge[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ae[H]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ae[pe]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ye[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===It||M.minFilter!==Fo&&M.minFilter!==di||M.type===tn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function De(C,M){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",L),I(M));let pe=M.source,re=f.get(pe);re===void 0&&(re={},f.set(pe,re));let Te=V(M);if(Te!==C.__cacheKey){re[Te]===void 0&&(re[Te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),re[Te].usedTimes++;let Me=re[C.__cacheKey];Me!==void 0&&(re[C.__cacheKey].usedTimes--,Me.usedTimes===0&&Y(M)),C.__cacheKey=Te,C.__webglTexture=re[Te].texture}return H}function Ce(C,M,H){return Math.floor(Math.floor(C/H)/M)}function je(C,M,H,pe){let Te=C.updateRanges;if(Te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,H,pe,M.data);else{Te.sort((Ge,D)=>Ge.start-D.start);let Me=0;for(let Ge=1;Ge<Te.length;Ge++){let D=Te[Me],he=Te[Ge],Se=D.start+D.count,Ee=Ce(he.start,M.width,4),Ne=Ce(D.start,M.width,4);he.start<=Se+1&&Ee===Ne&&Ce(he.start+he.count-1,M.width,4)===Ee?D.count=Math.max(D.count,he.start+he.count-D.start):(++Me,Te[Me]=he)}Te.length=Me+1;let ce=t.getParameter(i.UNPACK_ROW_LENGTH),le=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Ge=0,D=Te.length;Ge<D;Ge++){let he=Te[Ge],Se=Math.floor(he.start/4),Ee=Math.ceil(he.count/4),Ne=Se%M.width,Ue=Math.floor(Se/M.width),nt=Ee,we=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(i.TEXTURE_2D,0,Ne,Ue,nt,we,H,pe,M.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ce),t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function W(C,M,H){let pe=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(pe=i.TEXTURE_3D);let re=De(C,M),Te=M.source;t.bindTexture(pe,C.__webglTexture,i.TEXTURE0+H);let Me=n.get(Te);if(Te.version!==Me.__version||re===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let we=ht.getPrimaries(ht.workingColorSpace),ot=M.colorSpace===ki?null:ht.getPrimaries(M.colorSpace),qe=M.colorSpace===ki||we===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let le=y(M.image,!1,s.maxTextureSize);le=ze(M,le);let be=r.convert(M.format,M.colorSpace),Ge=r.convert(M.type),D=b(M.internalFormat,be,Ge,M.normalized,M.colorSpace,M.isVideoTexture);ke(pe,M);let he,Se=M.mipmaps,Ee=M.isVideoTexture!==!0,Ne=Me.__version===void 0||re===!0,Ue=Te.dataReady,nt=S(M,le);if(M.isDepthTexture)D=x(M.format===fi,M.type),Ne&&(Ee?t.texStorage2D(i.TEXTURE_2D,1,D,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,D,le.width,le.height,0,be,Ge,null));else if(M.isDataTexture)if(Se.length>0){Ee&&Ne&&t.texStorage2D(i.TEXTURE_2D,nt,D,Se[0].width,Se[0].height);for(let we=0,ot=Se.length;we<ot;we++)he=Se[we],Ee?Ue&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,he.width,he.height,be,Ge,he.data):t.texImage2D(i.TEXTURE_2D,we,D,he.width,he.height,0,be,Ge,he.data);M.generateMipmaps=!1}else Ee?(Ne&&t.texStorage2D(i.TEXTURE_2D,nt,D,le.width,le.height),Ue&&je(M,le,be,Ge)):t.texImage2D(i.TEXTURE_2D,0,D,le.width,le.height,0,be,Ge,le.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ee&&Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,D,Se[0].width,Se[0].height,le.depth);for(let we=0,ot=Se.length;we<ot;we++)if(he=Se[we],M.format!==Sn)if(be!==null)if(Ee){if(Ue)if(M.layerUpdates.size>0){let qe=hh(he.width,he.height,M.format,M.type);for(let Oe of M.layerUpdates){let lt=he.data.subarray(Oe*qe/he.data.BYTES_PER_ELEMENT,(Oe+1)*qe/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,Oe,he.width,he.height,1,be,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,he.width,he.height,le.depth,be,he.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,D,he.width,he.height,le.depth,0,he.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,he.width,he.height,le.depth,be,Ge,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,D,he.width,he.height,le.depth,0,be,Ge,he.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Ee&&Ne&&t.texStorage2D(i.TEXTURE_2D,nt,D,Se[0].width,Se[0].height);for(let we=0,ot=Se.length;we<ot;we++)he=Se[we],M.format!==Sn?be!==null?Ee?Ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,he.width,he.height,be,he.data):t.compressedTexImage2D(i.TEXTURE_2D,we,D,he.width,he.height,0,he.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Ue&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,he.width,he.height,be,Ge,he.data):t.texImage2D(i.TEXTURE_2D,we,D,he.width,he.height,0,be,Ge,he.data)}else if(M.isDataArrayTexture)if(Ee){if(Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,D,le.width,le.height,le.depth),Ue)if(M.layerUpdates.size>0){let we=hh(le.width,le.height,M.format,M.type);for(let ot of M.layerUpdates){let qe=le.data.subarray(ot*we/le.data.BYTES_PER_ELEMENT,(ot+1)*we/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,le.width,le.height,1,be,Ge,qe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,be,Ge,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,le.width,le.height,le.depth,0,be,Ge,le.data);else if(M.isData3DTexture)Ee?(Ne&&t.texStorage3D(i.TEXTURE_3D,nt,D,le.width,le.height,le.depth),Ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,be,Ge,le.data)):t.texImage3D(i.TEXTURE_3D,0,D,le.width,le.height,le.depth,0,be,Ge,le.data);else if(M.isFramebufferTexture){if(Ne)if(Ee)t.texStorage2D(i.TEXTURE_2D,nt,D,le.width,le.height);else{let we=le.width,ot=le.height;for(let qe=0;qe<nt;qe++)t.texImage2D(i.TEXTURE_2D,qe,D,we,ot,0,be,Ge,null),we>>=1,ot>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let we=i.canvas;if(we.getAttribute("content")!=="drawable"&&we.setAttribute("content","drawable"),le.hasAttribute("drawable")||le.setAttribute("drawable",""),le.parentNode!==we){we.appendChild(le),d.add(M),we.onpaint=lt=>{let kt=lt.changedElements;for(let Vn of d)kt.includes(Vn.image)&&(Vn.needsUpdate=!0)},we.requestPaint();return}let ot;try{ot=we.getElementImageDefaultSize(le)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;we.requestPaint();return}let qe=Math.ceil(ot.width),Oe=Math.ceil(ot.height);if(qe===0||Oe===0)return;(Ne||C.__width!==qe||C.__height!==Oe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,qe,Oe,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=qe,C.__height=Oe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,le,{width:qe,height:Oe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(Ee&&Ne){let we=Ve(Se[0]);t.texStorage2D(i.TEXTURE_2D,nt,D,we.width,we.height)}for(let we=0,ot=Se.length;we<ot;we++)he=Se[we],Ee?Ue&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,be,Ge,he):t.texImage2D(i.TEXTURE_2D,we,D,be,Ge,he);M.generateMipmaps=!1}else if(Ee){if(Ne){let we=Ve(le);t.texStorage2D(i.TEXTURE_2D,nt,D,we.width,we.height)}Ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Ge,le)}else t.texImage2D(i.TEXTURE_2D,0,D,be,Ge,le);E(M)&&M.mipmapsAutoUpdate===!0&&T(pe),Me.__version=Te.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ue(C,M,H){if(M.image.length!==6)return;let pe=De(C,M),re=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);let Te=n.get(re);if(re.version!==Te.__version||pe===!0){t.activeTexture(i.TEXTURE0+H);let Me=ht.getPrimaries(ht.workingColorSpace),ce=M.colorSpace===ki?null:ht.getPrimaries(M.colorSpace),le=M.colorSpace===ki||Me===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let be=M.isCompressedTexture||M.image[0].isCompressedTexture,Ge=M.image[0]&&M.image[0].isDataTexture,D=[];for(let Oe=0;Oe<6;Oe++)!be&&!Ge?D[Oe]=y(M.image[Oe],!0,s.maxCubemapSize):D[Oe]=Ge?M.image[Oe].image:M.image[Oe],D[Oe]=ze(M,D[Oe]);let he=D[0],Se=r.convert(M.format,M.colorSpace),Ee=r.convert(M.type),Ne=b(M.internalFormat,Se,Ee,M.normalized,M.colorSpace),Ue=M.isVideoTexture!==!0,nt=Te.__version===void 0||pe===!0,we=re.dataReady,ot=S(M,he);ke(i.TEXTURE_CUBE_MAP,M);let qe;if(M.isDepthTexture){if(Ne=x(M.format===fi,M.type),nt)if(Ue)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ne,he.width,he.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Ne,he.width,he.height,0,Se,Ee,null)}else if(be){Ue&&nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ne,he.width,he.height);for(let Oe=0;Oe<6;Oe++){qe=D[Oe].mipmaps;for(let lt=0;lt<qe.length;lt++){let kt=qe[lt];M.format!==Sn?Se!==null?Ue?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,lt,0,0,kt.width,kt.height,Se,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,lt,Ne,kt.width,kt.height,0,kt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,lt,0,0,kt.width,kt.height,Se,Ee,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,lt,Ne,kt.width,kt.height,0,Se,Ee,kt.data)}}}else{if(qe=M.mipmaps,Ue&&nt){qe.length>0&&ot++;let Oe=Ve(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ne,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(Ge){Ue?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,D[Oe].width,D[Oe].height,Se,Ee,D[Oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Ne,D[Oe].width,D[Oe].height,0,Se,Ee,D[Oe].data);for(let lt=0;lt<qe.length;lt++){let Vn=qe[lt].image[Oe].image;Ue?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,lt+1,0,0,Vn.width,Vn.height,Se,Ee,Vn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,lt+1,Ne,Vn.width,Vn.height,0,Se,Ee,Vn.data)}}else{Ue?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,Se,Ee,D[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Ne,Se,Ee,D[Oe]);for(let lt=0;lt<qe.length;lt++){let kt=qe[lt];Ue?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,lt+1,0,0,Se,Ee,kt.image[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,lt+1,Ne,Se,Ee,kt.image[Oe])}}}E(M)&&M.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),Te.__version=re.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ve(C,M,H,pe,re,Te){let Me=r.convert(H.format,H.colorSpace),ce=r.convert(H.type),le=b(H.internalFormat,Me,ce,H.normalized,H.colorSpace),be=n.get(M),Ge=n.get(H);if(Ge.__renderTarget=M,!be.__hasExternalTextures){let D=Math.max(1,M.width>>Te),he=Math.max(1,M.height>>Te);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,Te,le,D,he,M.depth,0,Me,ce,null):t.texImage2D(re,Te,le,D,he,0,Me,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),se(M)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,re,Ge.__webglTexture,0,Ie(M)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,re,Ge.__webglTexture,Te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(C,M,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let pe=M.depthTexture,re=pe&&pe.isDepthTexture?pe.type:null,Te=x(M.stencilBuffer,re),Me=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;se(M)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(M),Te,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(M),Te,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Te,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,C)}else{let pe=M.textures;for(let re=0;re<pe.length;re++){let Te=pe[re],Me=r.convert(Te.format,Te.colorSpace),ce=r.convert(Te.type),le=b(Te.internalFormat,Me,ce,Te.normalized,Te.colorSpace);se(M)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(M),le,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(M),le,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,le,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(C,M,H){let pe=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(M.depthTexture);re.__renderTarget=M;let Te=pe?M.depthTexture.image[0]:M.depthTexture.image;(!re.__webglTexture||Te.width!==M.width||Te.height!==M.height)&&(Te.width=M.width,Te.height=M.height,M.depthTexture.needsUpdate=!0),pe?J(M.depthTexture,0):me(M.depthTexture,0);let Me=re.__webglTexture,ce=Ie(M),le=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,be=M.depthTexture.format===fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===oi)se(M)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,le,Me,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,be,le,Me,0);else if(M.depthTexture.format===fi)se(M)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,le,Me,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,be,le,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(C){let M=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let pe=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),pe){let re=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,pe.removeEventListener("dispose",re)};pe.addEventListener("dispose",re),M.__depthDisposeCallback=re}M.__boundDepthTexture=pe}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let pe=0;pe<6;pe++)te(M.__webglFramebuffer[pe],C,pe);else C.texture.mipmaps.length>0?te(M.__webglFramebuffer[0],C,0):te(M.__webglFramebuffer,C,0);else if(H){M.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[pe]),M.__webglDepthbuffer[pe]===void 0)M.__webglDepthbuffer[pe]=i.createRenderbuffer(),Z(M.__webglDepthbuffer[pe],C,!1);else{let re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=M.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,Te)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Z(M.__webglDepthbuffer,C,!1);else{let re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,Te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function P(C,M,H){let pe=n.get(C);M!==void 0&&ve(pe.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&de(C)}function X(C){let M=C.texture,H=n.get(C),pe=n.get(M);C.addEventListener("dispose",O),I(C);let re=C.textures,Te=C.isWebGLCubeRenderTarget===!0,Me=re.length>1;if(Me||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=M.version,o.memory.textures++),Te){H.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(M.mipmaps.length>0){H.__webglFramebuffer[ce]=[];for(let le=0;le<M.mipmaps.length;le++)H.__webglFramebuffer[ce][le]=i.createFramebuffer()}else H.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let ce=0;ce<M.mipmaps.length;ce++)H.__webglFramebuffer[ce]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Me)for(let ce=0,le=re.length;ce<le;ce++){let be=n.get(re[ce]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&se(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ce=0;ce<re.length;ce++){let le=re[ce];H.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ce]);let be=r.convert(le.format,le.colorSpace),Ge=r.convert(le.type),D=b(le.internalFormat,be,Ge,le.normalized,le.colorSpace,C.isXRRenderTarget===!0),he=Ie(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,he,D,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,H.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Z(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Te){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),ke(i.TEXTURE_CUBE_MAP,M);for(let ce=0;ce<6;ce++)if(M.mipmaps.length>0)for(let le=0;le<M.mipmaps.length;le++)ve(H.__webglFramebuffer[ce][le],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,le);else ve(H.__webglFramebuffer[ce],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);E(M)?T(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let ce=0,le=re.length;ce<le;ce++){let be=re[ce],Ge=n.get(be),D=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Ge.__webglTexture),ke(D,be),ve(H.__webglFramebuffer,C,be,i.COLOR_ATTACHMENT0+ce,D,0),E(be)&&T(D)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ce=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,pe.__webglTexture),ke(ce,M),M.mipmaps.length>0)for(let le=0;le<M.mipmaps.length;le++)ve(H.__webglFramebuffer[le],C,M,i.COLOR_ATTACHMENT0,ce,le);else ve(H.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,ce,0);E(M)?T(ce):M.mipmaps.length>0&&i.texParameteri(ce,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&de(C)}function R(C){let M=C.textures;for(let H=0,pe=M.length;H<pe;H++){let re=M[H];if(E(re)&&re.mipmapsAutoUpdate===!0){let Te=v(C),Me=n.get(re).__webglTexture;t.bindTexture(Te,Me),T(Te),t.unbindTexture()}}}let _e=[];function fe(C){if(C.samples>0){if(se(C)===!1){let M=C.textures,H=C.width,pe=C.height,re=i.COLOR_BUFFER_BIT,Te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(C),ce=M.length>1;if(ce)for(let be=0;be<M.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let be=0;be<M.length;be++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[be]);let Ge=n.get(M[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ge,0)}i.blitFramebuffer(0,0,H,pe,0,0,H,pe,re,i.NEAREST),a===!0&&(_e.length=0,_e.push(i.COLOR_ATTACHMENT0+be),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&_e.push(Te),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let be=0;be<M.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Me.__webglColorRenderbuffer[be]);let Ge=n.get(M[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,Ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&a){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ie(C){return Math.min(s.maxSamples,C.samples)}function se(C){let M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function gt(C){let M=o.render.frame;u.get(C)!==M&&(u.set(C,M),C.update())}function ze(C,M){let H=C.colorSpace,pe=C.format,re=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==pn&&H!==ki&&(ht.getTransfer(H)===St?(pe!==Sn||re!==Mn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",H)),M}function Ve(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=xe,this.resetTextureUnits=ie,this.getTextureUnits=F,this.setTextureUnits=ee,this.setTexture2D=me,this.setTexture2DArray=B,this.setTexture3D=U,this.setTextureCube=J,this.rebindTextures=P,this.setupRenderTarget=X,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=se,this.dispose=K}function P1(i,e){function t(n,s=ki){let r,o=ht.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===Cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ku)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qu)return i.BYTE;if(n===Yu)return i.SHORT;if(n===Br)return i.UNSIGNED_SHORT;if(n===Rl)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===ju)return i.ALPHA;if(n===Ju)return i.RGB;if(n===Sn)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===fi)return i.DEPTH_STENCIL;if(n===Pl)return i.RED;if(n===Ll)return i.RED_INTEGER;if(n===is)return i.RG;if(n===Nl)return i.RG_INTEGER;if(n===Dl)return i.RGBA_INTEGER;if(n===Bo||n===ko||n===zo||n===Go)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ul||n===Ol||n===Fl||n===Bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===zl||n===Gl||n===Vl||n===Hl||n===Vo||n===Wl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kl||n===zl)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vl)return r.COMPRESSED_R11_EAC;if(n===Hl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vo)return r.COMPRESSED_RG11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xl||n===$l||n===ql||n===Yl||n===Zl||n===Kl||n===jl||n===Jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$l)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ql)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ql)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ic)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rc||n===oc||n===ac)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===rc)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lc||n===cc||n===Ho||n===uc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var L1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N1=`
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

}`,Ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Fn({vertexShader:L1,fragmentShader:N1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new Li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eh=class extends ai{constructor(e,t){super();let n=this,s=null,r=1,o=null,c="local-floor",a=1,l=null,u=null,d=null,h=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new Ah,p={},y=t.getContextAttributes(),E=null,T=null,v=[],b=[],x=new tt,S=null,I=null,A=new qt;A.viewport=new _t;let L=new qt;L.viewport=new _t;let O=[A,L],N=new Tl,z=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let me=v[V];return me===void 0&&(me=new Sr,v[V]=me),me.getTargetRaySpace()},this.getControllerGrip=function(V){let me=v[V];return me===void 0&&(me=new Sr,v[V]=me),me.getGripSpace()},this.getHand=function(V){let me=v[V];return me===void 0&&(me=new Sr,v[V]=me),me.getHandSpace()};function q(V){let me=b.indexOf(V.inputSource);if(me===-1)return;let B=v[me];B!==void 0&&(B.update(V.inputSource,V.frame,l||o),B.dispatchEvent({type:V.type,data:V.inputSource}))}function Y(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",oe);for(let V=0;V<v.length;V++){let me=b[V];me!==null&&(b[V]=null,v[V].disconnect(me))}z=null,K=null,g.reset();for(let V in p)delete p[V];if(e.setRenderTarget(E),f=null,h=null,d=null,s=null,T=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),I!==null){let V=I.camera;V.fov=I.fov,V.zoom=I.zoom,V.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){c=V,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",oe),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let B=null,U=null,J=null;y.depth&&(J=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,B=y.stencil?fi:oi,U=y.stencil?ks:jn);let ge={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ge),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),T=new mn(h.textureWidth,h.textureHeight,{format:Sn,type:Mn,depthTexture:new Pi(h.textureWidth,h.textureHeight,U,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let B={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,B),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new mn(f.framebufferWidth,f.framebufferHeight,{format:Sn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(a),l=null,o=await s.requestReferenceSpace(c),xe.setContext(s),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function oe(V){for(let me=0;me<V.removed.length;me++){let B=V.removed[me],U=b.indexOf(B);U>=0&&(b[U]=null,v[U].disconnect(B))}for(let me=0;me<V.added.length;me++){let B=V.added[me],U=b.indexOf(B);if(U===-1){for(let ge=0;ge<v.length;ge++)if(ge>=b.length){b.push(B),U=ge;break}else if(b[ge]===null){b[ge]=B,U=ge;break}if(U===-1)break}let J=v[U];J&&J.connect(B)}}function $(V,me){me===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(me.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let me=V.near,B=V.far;g.texture!==null&&(g.depthNear>0&&(me=g.depthNear),g.depthFar>0&&(B=g.depthFar)),N.near=L.near=A.near=me,N.far=L.far=A.far=B,(z!==N.near||K!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,K=N.far),N.layers.mask=V.layers.mask|6,A.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let U=V.parent,J=N.cameras;$(N,U);for(let ge=0;ge<J.length;ge++)$(J[ge],U);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&V.isPerspectiveCamera&&(I={camera:V,fov:V.fov,zoom:V.zoom}),ie(V,N,U)};function ie(V,me,B){B===null?V.matrix.copy(me.matrixWorld):(V.matrix.copy(B.matrixWorld),V.matrix.invert(),V.matrix.multiply(me.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(me.projectionMatrix),V.projectionMatrixInverse.copy(me.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=ws*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&f===null))return a},this.setFoveation=function(V){a=V,h!==null&&(h.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(V){return p[V]};let F=null;function ee(V,me){if(u=me.getViewerPose(l||o),m=me,u!==null){let B=u.views;f!==null&&(e.setRenderTargetFramebuffer(T,f.framebuffer),e.setRenderTarget(T));let U=!1;B.length!==N.cameras.length&&(N.cameras.length=0,U=!0);for(let ye=0;ye<B.length;ye++){let ke=B[ye],De=null;if(f!==null)De=f.getViewport(ke);else{let je=d.getViewSubImage(h,ke);De=je.viewport,ye===0&&(e.setRenderTargetTextures(T,je.colorTexture,je.depthStencilTexture),e.setRenderTarget(T))}let Ce=O[ye];Ce===void 0&&(Ce=new qt,Ce.layers.enable(ye),Ce.viewport=new _t,O[ye]=Ce),Ce.matrix.fromArray(ke.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(ke.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(De.x,De.y,De.width,De.height),ye===0&&(N.matrix.copy(Ce.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),U===!0&&N.cameras.push(Ce)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let ye=d.getDepthInformation(B[0]);ye&&ye.isValid&&ye.texture&&g.init(ye,s.renderState)}if(J&&J.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let ye=0;ye<B.length;ye++){let ke=B[ye].camera;if(ke){let De=p[ke];De||(De=new Eo,p[ke]=De);let Ce=d.getCameraImage(ke);De.sourceTexture=Ce}}}}for(let B=0;B<v.length;B++){let U=b[B],J=v[B];U!==null&&J!==void 0&&J.update(U,me,l||o)}F&&F(V,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),m=null}let xe=new vm;xe.setAnimationLoop(ee),this.setAnimationLoop=function(V){F=V},this.dispose=function(){}}},D1=new Qe,Im=new st;Im.set(-1,0,0,0,1,0,0,0,1);function U1(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,lh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,E,T){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,T)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&c(g,p)):p.isPointsMaterial?a(g,p,y,E):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===_n&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===_n&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),E=y.envMap,T=y.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(D1.makeRotationFromEuler(T)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Im),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function c(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function a(g,p,y,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=E*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function O1(i,e,t,n){let s={},r={};function o(y,E){let T=E.program;n.uniformBlockBinding(y,T,s[y.id])}function c(y,E){let T=s[y.id];T===void 0&&(m(y),T=a(y),s[y.id]=T,y.addEventListener("dispose",g));let v=E.program;n.updateUBOMapping(y,v);let b=e.render.frame;r[y.id]!==b&&(l(y),r[y.id]=b)}function a(y){let E=i.createBuffer(),T=y.__size,v=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,T,v),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(y){let E=s[y.id],T=y.uniforms,v=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,x=T.length;b<x;b++){let S=T[b];if(Array.isArray(S))for(let I=0,A=S.length;I<A;I++)u(S[I],b,I,v);else u(S,b,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,E,T,v){if(h(y,E,T,v)===!0){let b=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let I=0;I<x.length;I++){let A=x[I],L=_(A,!0);d(A,y.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function d(y,E,T){typeof y=="number"||typeof y=="boolean"?E[T]=y:y.isMatrix3?(E[T]=y.elements[0],E[T+1]=y.elements[1],E[T+2]=y.elements[2],E[T+3]=0,E[T+4]=y.elements[3],E[T+5]=y.elements[4],E[T+6]=y.elements[5],E[T+7]=0,E[T+8]=y.elements[6],E[T+9]=y.elements[7],E[T+10]=y.elements[8],E[T+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-T),T):y.toArray(E,T)}function h(y,E,T,v){let b=y.value,x=E+"_"+T;if(Array.isArray(b)){v[x]===void 0&&(v[x]=[]);let S=v[x],I=!1;for(let A=0;A<b.length;A++)f(b[A],S,A)===!0&&(I=!0);return I}return f(b,v,x)}function f(y,E,T){if(E[T]===void 0)return typeof y=="number"||typeof y=="boolean"?E[T]=y:ArrayBuffer.isView(y)?E[T]=y.slice():E[T]=y.clone(),!0;{let v=E[T];if(typeof y=="number"||typeof y=="boolean"){if(v!==y)return E[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(v.equals(y)===!1)return v.copy(y),!0}}return!1}function m(y){let E=y.uniforms,T=0,v=16;for(let x=0,S=E.length;x<S;x++){let I=Array.isArray(E[x])?E[x]:[E[x]];for(let A=0,L=I.length;A<L;A++){let O=I[A],N=Array.isArray(O.value)?O.value:[O.value],z=Array.isArray(E[x])||Array.isArray(O.value),K=T;for(let Y=0,oe=N.length;Y<oe;Y++){let $=N[Y],ie=_($,z),F=T%v,ee=F%ie.boundary,xe=F+ee;T+=ee,xe!==0&&v-xe<ie.storage&&(T+=v-xe),Y===0&&(K=T),T+=ie.storage}let q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new q((T-K)/Float32Array.BYTES_PER_ELEMENT),O.__offset=K}}let b=T%v;return b>0&&(T+=v-b),y.__size=T,y.__cache={},this}function _(y,E){let T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=16,T.storage=48):y.isMatrix4?(T.boundary=16,T.storage=64):y.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(T.boundary=16,T.storage=y.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function g(y){let E=y.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:c,dispose:p}}var F1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function B1(){return mi===null&&(mi=new Qi(F1,16,16,is,Rn),mi.name="DFG_LUT",mi.minFilter=Zt,mi.magFilter=Zt,mi.wrapS=Dn,mi.wrapT=Dn,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var _c=class{constructor(e={}){let{canvas:t=Xp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Mn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=f,g=new Set([Dl,Nl,Ll]),p=new Set([Mn,jn,Br,ks,Cl,Il]),y=new Uint32Array(4),E=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,b=null,x=[],S=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,O=null,N=null,z=null,K=null;this._outputColorSpace=Ot;let q=0,Y=0,oe=null,$=-1,ie=null,F=new _t,ee=new _t,xe=null,V=new Ke(0),me=0,B=t.width,U=t.height,J=1,ge=null,Ae=null,ye=new _t(0,0,B,U),ke=new _t(0,0,B,U),De=!1,Ce=new es,je=new dl,W=!1,ue=!1,ve=new Qe,Z=new G,te=new _t,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},P=!1;function X(){return oe===null?J:1}let R=n;function _e(w,k){return t.getContext(w,k)}let fe,Ie,se,gt,ze,Ve,C,M,H,pe,re,Te,Me,ce,le,be,Ge,D,he,Se,Ee,Ne,Ue;try{let w={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),R===null){let k="webgl2";if(R=_e(k,w),R===null)throw _e(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(w){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),et("WebGLRenderer: "+w.message),w}function nt(){fe=new Zy(R),fe.init(),Ee=new P1(R,fe),Ie=new By(R,fe,e,Ee),se=new C1(R,fe),Ie.reversedDepthBuffer&&h&&se.buffers.depth.setReversed(!0),N=R.createFramebuffer(),z=R.createFramebuffer(),K=R.createFramebuffer(),gt=new Jy(R),ze=new m1,Ve=new I1(R,fe,se,ze,Ie,Ee,gt),C=new Yy(A),M=new jg(R),Ne=new Oy(R,M),H=new Ky(R,M,gt,Ne),pe=new ev(R,H,M,Ne,gt),D=new Qy(R,Ie,Ve),le=new ky(ze),re=new p1(A,C,fe,Ie,Ne,le),Te=new U1(A,ze),Me=new x1,ce=new S1(fe),Ge=new Uy(A,C,se,pe,m,a),be=new R1(A,pe,Ie),Ue=new O1(R,gt,Ie,se),he=new Fy(R,fe,gt),Se=new jy(R,fe,gt),gt.programs=re.programs,A.capabilities=Ie,A.extensions=fe,A.properties=ze,A.renderLists=Me,A.shadowMap=be,A.state=se,A.info=gt}_!==Mn&&(I=new nv(_,t.width,t.height,c,s,r));let we=new Eh(A,R);this.xr=we,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let w=fe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=fe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(w){w===void 0||w===J||(J=w,this.setSize(B,U,!1))},this.getSize=function(w){return w.set(B,U)},this.setSize=function(w,k,ne=!0){if(we.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,U=k,t.width=Math.floor(w*J),t.height=Math.floor(k*J),ne===!0&&(t.style.width=w+"px",t.style.height=k+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(B*J,U*J).floor()},this.setDrawingBufferSize=function(w,k,ne){B=w,U=k,J=ne,t.width=Math.floor(w*ne),t.height=Math.floor(k*ne),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(_===Mn){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(F)},this.getViewport=function(w){return w.copy(ye)},this.setViewport=function(w,k,ne,j){w.isVector4?ye.set(w.x,w.y,w.z,w.w):ye.set(w,k,ne,j),se.viewport(F.copy(ye).multiplyScalar(X()).round())},this.getScissor=function(w){return w.copy(ke)},this.setScissor=function(w,k,ne,j){w.isVector4?ke.set(w.x,w.y,w.z,w.w):ke.set(w,k,ne,j),se.scissor(ee.copy(ke).multiplyScalar(X()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(w){se.setScissorTest(De=w)},this.setOpaqueSort=function(w){ge=w},this.setTransparentSort=function(w){Ae=w},this.getClearColor=function(w){return w.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,ne=!0){let j=0;if(w){let Q=!1;if(oe!==null){let Pe=oe.texture.format;Q=g.has(Pe)}if(Q){let Pe=oe.texture.type,He=p.has(Pe),Le=Ge.getClearColor(),Be=Ge.getClearAlpha(),Je=Le.r,it=Le.g,xt=Le.b;He?(y[0]=Je,y[1]=it,y[2]=xt,y[3]=Be,R.clearBufferuiv(R.COLOR,0,y)):(E[0]=Je,E[1]=it,E[2]=xt,E[3]=Be,R.clearBufferiv(R.COLOR,0,E))}else j|=R.COLOR_BUFFER_BIT}k&&(j|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(j|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&R.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),I!==null&&I.dispose(),Ge.dispose(),Me.dispose(),ce.dispose(),Ve.dispose(),ze.dispose(),C.dispose(),pe.dispose(),H.dispose(),Ne.dispose(),Ue.dispose(),re.dispose(),we.dispose(),we.removeEventListener("sessionstart",md),we.removeEventListener("sessionend",gd),os.stop()};function ot(w){w.preventDefault(),go("WebGLRenderer: Context Lost."),L=!0}function qe(){go("WebGLRenderer: Context Restored."),L=!1;let w=gt.autoReset,k=be.enabled,ne=be.autoUpdate,j=be.needsUpdate,Q=be.type;nt(),gt.autoReset=w,be.enabled=k,be.autoUpdate=ne,be.needsUpdate=j,be.type=Q}function Oe(w){et("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function lt(w){let k=w.target;k.removeEventListener("dispose",lt),kt(k)}function kt(w){Vn(w),ze.remove(w)}function Vn(w){let k=ze.get(w).programs;k!==void 0&&(k.forEach(function(ne){re.releaseProgram(ne)}),(w.isShaderMaterial||w.isNodeMaterial)&&re.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,ne,j,Q,Pe){k===null&&(k=de);let He=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Le=Qm(w,k,ne,j,Q);se.setMaterial(j,He);let Be=ne.index,Je=1;if(j.wireframe===!0){if(Be=H.getWireframeAttribute(ne),Be===void 0)return;Je=2}let it=ne.drawRange,xt=ne.attributes.position,Xe=it.start*Je,ft=(it.start+it.count)*Je;Pe!==null&&(Xe=Math.max(Xe,Pe.start*Je),ft=Math.min(ft,(Pe.start+Pe.count)*Je)),Be!==null?(Xe=Math.max(Xe,0),ft=Math.min(ft,Be.count)):xt!=null&&(Xe=Math.max(Xe,0),ft=Math.min(ft,xt.count));let Ut=ft-Xe;if(Ut<0||Ut===1/0)return;Ne.setup(Q,j,Le,ne,Be);let Rt,Tt=he;if(Be!==null&&(Rt=M.get(Be),Tt=Se,Tt.setIndex(Rt)),Q.isMesh)j.wireframe===!0?(se.setLineWidth(j.wireframeLinewidth*X()),Tt.setMode(R.LINES)):Tt.setMode(R.TRIANGLES);else if(Q.isLine){let nn=j.linewidth;nn===void 0&&(nn=1),se.setLineWidth(nn*X()),Q.isLineSegments?Tt.setMode(R.LINES):Q.isLineLoop?Tt.setMode(R.LINE_LOOP):Tt.setMode(R.LINE_STRIP)}else Q.isPoints?Tt.setMode(R.POINTS):Q.isSprite&&Tt.setMode(R.TRIANGLES);if(Q.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))Tt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let nn=Q._multiDrawStarts,We=Q._multiDrawCounts,hn=Q._multiDrawCount,vt=Be?M.get(Be).bytesPerElement:1,as=ze.get(j).currentProgram.getUniforms();for(let sn=0;sn<hn;sn++)as.setValue(R,"_gl_DrawID",sn),Tt.render(nn[sn]/vt,We[sn])}else if(Q.isInstancedMesh)Tt.renderInstances(Xe,Ut,Q.count);else if(ne.isInstancedBufferGeometry){let nn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,We=Math.min(ne.instanceCount,nn);Tt.renderInstances(Xe,Ut,We)}else Tt.render(Xe,Ut)};function pd(w,k,ne,j){O!==null&&w.isNodeMaterial&&O.setObject(j,w),W===!0&&le.setState(w,ne,!1),w.transparent===!0&&w.side===ln&&w.forceSinglePass===!1?(w.side=_n,w.needsUpdate=!0,Yr(w,k,j),w.side=Bn,w.needsUpdate=!0,Yr(w,k,j),w.side=ln):Yr(w,k,j)}this.compile=function(w,k,ne=null){ne===null&&(ne=w),O!==null&&O.renderStart(w,k,ne),b=ce.get(ne),b.init(k),S.push(b),ne.traverseVisible(function(Q){Q.isLight&&Q.layers.test(k.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),w!==ne&&w.traverseVisible(function(Q){Q.isLight&&Q.layers.test(k.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),ue=this.localClippingEnabled,W=le.init(this.clippingPlanes,ue),W===!0&&le.setGlobalState(this.clippingPlanes,k),O!==null&&be.render(b.state.shadowsArray,ne,k);let j=new Set;return w.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Pe=Q.material;if(Pe)if(Array.isArray(Pe))for(let He=0;He<Pe.length;He++){let Le=Pe[He];pd(Le,ne,k,Q),j.add(Le)}else pd(Pe,ne,k,Q),j.add(Pe)}),b=S.pop(),O!==null&&O.renderEnd(),j},this.compileAsync=function(w,k,ne=null){let j=this.compile(w,k,ne);return new Promise(Q=>{function Pe(){if(j.forEach(function(He){let Be=ze.get(He).currentProgram;(Be===void 0||Be.isReady())&&j.delete(He)}),j.size===0){Q(w);return}setTimeout(Pe,10)}fe.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Rc=null;function jm(w){Rc&&Rc(w)}function md(){os.stop()}function gd(){os.start()}let os=new vm;os.setAnimationLoop(jm),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(w){Rc=w,we.setAnimationLoop(w),w===null?os.stop():os.start()},we.addEventListener("sessionstart",md),we.addEventListener("sessionend",gd),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(w,k);let ne=we.enabled===!0&&we.isPresenting===!0,j=I!==null&&(oe===null||ne)&&I.begin(A,oe);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(k),k=we.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,k,oe),b=ce.get(w,S.length),b.init(k),b.state.textureUnits=Ve.getTextureUnits(),S.push(b),ve.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?je.setFromArrayCamera(k):Ce.setFromProjectionMatrix(ve,Un,k.reversedDepth),ue=this.localClippingEnabled,W=le.init(this.clippingPlanes,ue),v=Me.get(w,x.length),v.init(),x.push(v),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){let He=A.xr.getDepthSensingMesh();He!==null&&Cc(He,k,-1/0,A.sortObjects)}Cc(w,k,0,A.sortObjects),v.finish(),O!==null&&O.updateLights(b.state.lightsArray),A.sortObjects===!0&&v.sort(ge,Ae),P=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,P&&Ge.addToRenderList(v,w),this.info.autoReset===!0&&this.info.reset(),W===!0&&le.beginShadows();let Q=b.state.shadowsArray;if(be.render(Q,w,k),W===!0&&le.endShadows(),(j&&I.hasRenderPass())===!1){let He=v.opaque,Le=v.transmissive;if(b.setupLights(),k.isArrayCamera){let Be=k.cameras;if(Le.length>0)for(let Je=0,it=Be.length;Je<it;Je++){let xt=Be[Je];_d(He,Le,w,xt)}P&&Ge.render(w);for(let Je=0,it=Be.length;Je<it;Je++){let xt=Be[Je];xd(v,w,xt,xt.viewport)}}else Le.length>0&&_d(He,Le,w,k),P&&Ge.render(w),xd(v,w,k)}oe!==null&&Y===0&&(Ve.updateMultisampleRenderTarget(oe),Ve.updateRenderTargetMipmap(oe)),j&&I.end(A),w.isScene===!0&&w.onAfterRender(A,w,k),Ne.resetDefaultState(),$=-1,ie=null,S.pop(),S.length>0?(b=S[S.length-1],Ve.setTextureUnits(b.state.textureUnits),W===!0&&le.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?v=x[x.length-1]:v=null,O!==null&&O.renderEnd()};function Cc(w,k,ne,j){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)ne=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let He=k.isArrayCamera?je:Ce;if(!w.frustumCulled||w.intersectsFrustum(He)){j&&te.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ve);let Le=pe.update(w),Be=w.material;Be.visible&&v.push(w,Le,Be,ne,te.z,null,k)}}else if(w.isMesh||w.isLine||w.isPoints){let He=k.isArrayCamera?je:Ce;if(!w.frustumCulled||w.intersectsFrustum(He)){let Le=pe.update(w),Be=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),te.copy(w.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),te.copy(Le.boundingSphere.center)),te.applyMatrix4(w.matrixWorld).applyMatrix4(ve)),Array.isArray(Be)){let Je=Le.groups;for(let it=0,xt=Je.length;it<xt;it++){let Xe=Je[it],ft=Be[Xe.materialIndex];ft&&ft.visible&&v.push(w,Le,ft,ne,te.z,Xe,k)}}else Be.visible&&v.push(w,Le,Be,ne,te.z,null,k)}}}let Pe=w.children;for(let He=0,Le=Pe.length;He<Le;He++)Cc(Pe[He],k,ne,j)}function xd(w,k,ne,j){let{opaque:Q,transmissive:Pe,transparent:He}=w;b.setupLightsView(ne),W===!0&&le.setGlobalState(A.clippingPlanes,ne),j&&se.viewport(F.copy(j)),Q.length>0&&na(Q,k,ne),Pe.length>0&&na(Pe,k,ne),He.length>0&&na(He,k,ne),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function _d(w,k,ne,j){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[j.id]===void 0){let Xe=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[j.id]=new mn(1,1,{generateMipmaps:!0,type:Xe?Rn:Mn,minFilter:di,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let Pe=b.state.transmissionRenderTarget[j.id],He=j.viewport||F;Pe.setSize(He.z*A.transmissionResolutionScale,He.w*A.transmissionResolutionScale);let Le=A.getRenderTarget(),Be=A.getActiveCubeFace(),Je=A.getActiveMipmapLevel();A.setRenderTarget(Pe),A.getClearColor(V),me=A.getClearAlpha(),me<1&&A.setClearColor(16777215,.5),A.clear(),P&&Ge.render(ne);let it=A.toneMapping;A.toneMapping=hi;let xt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),b.setupLightsView(j),W===!0&&le.setGlobalState(A.clippingPlanes,j),na(w,ne,j),Ve.updateMultisampleRenderTarget(Pe),Ve.updateRenderTargetMipmap(Pe),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let ft=0,Ut=k.length;ft<Ut;ft++){let Rt=k[ft],{object:Tt,geometry:nn,material:We,group:hn}=Rt;if(We.side===ln&&Tt.layers.test(j.layers)){let vt=We.side;We.side=_n,We.needsUpdate=!0,yd(Tt,ne,j,nn,We,hn),We.side=vt,We.needsUpdate=!0,Xe=!0}}Xe===!0&&(Ve.updateMultisampleRenderTarget(Pe),Ve.updateRenderTargetMipmap(Pe))}A.setRenderTarget(Le,Be,Je),A.setClearColor(V,me),xt!==void 0&&(j.viewport=xt),A.toneMapping=it}function na(w,k,ne){let j=k.isScene===!0?k.overrideMaterial:null;for(let Q=0,Pe=w.length;Q<Pe;Q++){let He=w[Q],{object:Le,geometry:Be,group:Je}=He,it=He.material;it.allowOverride===!0&&j!==null&&(it=j),Le.layers.test(ne.layers)&&yd(Le,k,ne,Be,it,Je)}}function yd(w,k,ne,j,Q,Pe){O!==null&&Q.isNodeMaterial&&O.setObject(w,Q),w.onBeforeRender(A,k,ne,j,Q,Pe),w.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Q.onBeforeRender(A,k,ne,j,w,Pe),Q.transparent===!0&&Q.side===ln&&Q.forceSinglePass===!1?(Q.side=_n,Q.needsUpdate=!0,A.renderBufferDirect(ne,k,j,Q,w,Pe),Q.side=Bn,Q.needsUpdate=!0,A.renderBufferDirect(ne,k,j,Q,w,Pe),Q.side=ln):A.renderBufferDirect(ne,k,j,Q,w,Pe),w.onAfterRender(A,k,ne,j,Q,Pe)}function vd(w){let k=0;for(let ne of w)ne.texture!==null&&k++;return k}function Yr(w,k,ne){k.isScene!==!0&&(k=de);let j=ze.get(w),Q=b.state.lights,Pe=b.state.shadowsArray,He=Q.state.version,Le=re.getParameters(w,Q.state,Pe,k,ne,b.state.lightProbeGridArray),Be=re.getProgramCacheKey(Le),Je=j.programs;j.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,j.fog=k.fog;let it=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;j.envMap=C.get(w.envMap||j.environment,it),j.envMapRotation=j.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Je===void 0&&(w.addEventListener("dispose",lt),Je=new Map,j.programs=Je,j.programVariants=new Map);let xt=Je.get(Be);if(xt!==void 0){if(j.currentProgram===xt&&j.lightsStateVersion===He)return Md(w,Le),xt}else Le.uniforms=re.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,ne,Le),w.onBeforeCompile(Le,A),xt=re.acquireProgram(Le,Be),Je.set(Be,xt),j.uniforms=Le.uniforms;let Xe=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Xe.clippingPlanes=le.uniform),Md(w,Le),j.needsLights=t0(w),j.lightsStateVersion=He,j.needsLights&&(Xe.ambientLightColor.value=Q.state.ambient,Xe.sunLights.value=Q.state.sun,Xe.sunLightShadows.value=Q.state.sunShadow,Xe.directionalLights.value=Q.state.directional,Xe.directionalLightShadows.value=Q.state.directionalShadow,Xe.spotLights.value=Q.state.spot,Xe.spotLightShadows.value=Q.state.spotShadow,Xe.rectAreaLights.value=Q.state.rectArea,Xe.ltc_1.value=Q.state.rectAreaLTC1,Xe.ltc_2.value=Q.state.rectAreaLTC2,Xe.pointLights.value=Q.state.point,Xe.pointLightShadows.value=Q.state.pointShadow,Xe.hemisphereLights.value=Q.state.hemi,Xe.sunShadowMatrix.value=Q.state.sunShadowMatrix,Xe.sunShadowCascade.value=Q.state.sunShadowCascade,Xe.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Xe.spotLightMatrix.value=Q.state.spotLightMatrix,Xe.spotLightMap.value=Q.state.spotLightMap,Xe.pointShadowMatrix.value=Q.state.pointShadowMatrix),j.numLightProbeGrids=vd(b.state.lightProbeGridArray),j.currentProgram=xt,j.uniformsList=null,xt}function Jm(w,k,ne,j,Q){let Pe=ze.get(w),He=Pe.currentProgram.id+","+j+","+Q,Le=Pe.programVariants.get(He);return Le===void 0?(Le=Yr(w,k,ne),Pe.programVariants.set(He,Le)):(Pe.currentProgram=Le,Pe.uniformsList=null,Pe.outputColorSpace=j,Pe.toneMapping=Q),Le}function bd(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=zr.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function Md(w,k){let ne=ze.get(w);ne.outputColorSpace=k.outputColorSpace,ne.batching=k.batching,ne.batchingColor=k.batchingColor,ne.instancing=k.instancing,ne.instancingColor=k.instancingColor,ne.instancingMorph=k.instancingMorph,ne.skinning=k.skinning,ne.morphTargets=k.morphTargets,ne.morphNormals=k.morphNormals,ne.morphColors=k.morphColors,ne.morphTargetsCount=k.morphTargetsCount,ne.numClippingPlanes=k.numClippingPlanes,ne.numIntersection=k.numClipIntersection,ne.vertexAlphas=k.vertexAlphas,ne.vertexTangents=k.vertexTangents,ne.toneMapping=k.toneMapping}function Qm(w,k,ne,j,Q){k.isScene!==!0&&(k=de),Ve.resetTextureUnits();let Pe=k.fog,He=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?k.environment:null,Le=oe===null?A.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:ht.workingColorSpace,Be=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Je=C.get(j.envMap||He,Be),it=j.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,xt=!!ne.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Xe=!!ne.morphAttributes.position,ft=!!ne.morphAttributes.normal,Ut=!!ne.morphAttributes.color,Rt=hi;j.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Rt=A.toneMapping);let Tt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,nn=Tt!==void 0?Tt.length:0,We=ze.get(j),hn=b.state.lights;if(W===!0&&(ue===!0||w!==ie)){let Pt=w===ie&&j.id===$;le.setState(j,w,Pt)}let vt=!1,as=!1;j.version===We.__version?We.needsLights&&We.lightsStateVersion!==hn.state.version||Q.isBatchedMesh&&We.batching===!1||!Q.isBatchedMesh&&We.batching===!0||Q.isBatchedMesh&&We.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&We.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&We.instancing===!1||!Q.isInstancedMesh&&We.instancing===!0||Q.isSkinnedMesh&&We.skinning===!1||!Q.isSkinnedMesh&&We.skinning===!0||Q.isInstancedMesh&&We.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&We.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&We.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&We.instancingMorph===!1&&Q.morphTexture!==null||We.envMap!==Je||j.fog===!0&&We.fog!==Pe||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==le.numPlanes||We.numIntersection!==le.numIntersection)||We.vertexAlphas!==it||We.vertexTangents!==xt||We.morphTargets!==Xe||We.morphNormals!==ft||We.morphColors!==Ut||We.morphTargetsCount!==nn||We.numLightProbeGrids!==vd(b.state.lightProbeGridArray)?vt=!0:(We.outputColorSpace!==Le||We.toneMapping!==Rt)&&(as=!0):(vt=!0,We.__version=j.version);let sn=We.currentProgram;(vt===!0||as===!0)&&(sn=as===!0?Jm(j,k,Q,Le,Rt):Yr(j,k,Q),O&&j.isNodeMaterial&&O.onUpdateProgram(j,sn,We));let ia=!1,Vi=!1,ls=!1,yt=sn.getUniforms(),Jt=We.uniforms;if(se.useProgram(sn.program)&&(ia=!0,Vi=!0,ls=!0),j.id!==$&&($=j.id,Vi=!0),ia||ie!==w){se.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),yt.setValue(R,"projectionMatrix",w.projectionMatrix),yt.setValue(R,"viewMatrix",w.matrixWorldInverse);let Wt=yt.map.cameraPosition;Wt!==void 0&&Wt.setValue(R,Z.setFromMatrixPosition(w.matrixWorld)),Ie.logarithmicDepthBuffer&&yt.setValue(R,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&yt.setValue(R,"isOrthographic",w.isOrthographicCamera===!0),ie!==w&&(ie=w,Vi=!0,ls=!0)}if(We.needsLights&&(hn.state.sunShadowMap.length>0&&yt.setValue(R,"sunShadowMap",hn.state.sunShadowMap,Ve),hn.state.directionalShadowMap.length>0&&yt.setValue(R,"directionalShadowMap",hn.state.directionalShadowMap,Ve),hn.state.spotShadowMap.length>0&&yt.setValue(R,"spotShadowMap",hn.state.spotShadowMap,Ve),hn.state.pointShadowMap.length>0&&yt.setValue(R,"pointShadowMap",hn.state.pointShadowMap,Ve)),Q.isSkinnedMesh){yt.setOptional(R,Q,"bindMatrix"),yt.setOptional(R,Q,"bindMatrixInverse");let Pt=Q.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),yt.setValue(R,"boneTexture",Pt.boneTexture,Ve))}Q.isBatchedMesh&&(yt.setOptional(R,Q,"batchingTexture"),yt.setValue(R,"batchingTexture",Q._matricesTexture,Ve),yt.setOptional(R,Q,"batchingIdTexture"),yt.setValue(R,"batchingIdTexture",Q._indirectTexture,Ve),yt.setOptional(R,Q,"batchingColorTexture"),Q._colorsTexture!==null&&yt.setValue(R,"batchingColorTexture",Q._colorsTexture,Ve));let Hn=ne.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&D.update(Q,ne,sn),(Vi||We.receiveShadow!==Q.receiveShadow)&&(We.receiveShadow=Q.receiveShadow,yt.setValue(R,"receiveShadow",Q.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&k.environment!==null&&(Jt.envMapIntensity.value=k.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=B1()),Vi){if(yt.setValue(R,"toneMappingExposure",A.toneMappingExposure),We.needsLights&&e0(Jt,ls),Pe&&j.fog===!0&&Te.refreshFogUniforms(Jt,Pe),Te.refreshMaterialUniforms(Jt,j,J,U,b.state.transmissionRenderTarget[w.id]),We.needsLights&&We.numLightProbeGrids>0){let Pt=T,Wt=0;for(let ei of b.state.lightProbeGridArray)ei.texture!==null&&(Pt.textures[Wt]=ei.texture,Pt.min[Wt]=ei.boundingBox.min,Pt.max[Wt]=ei.boundingBox.max,Pt.resolution[Wt]=ei.resolution,Pt.intensity[Wt]=ei.intensity,Wt++);for(let ei in Pt)Pt[ei].length=Wt;Jt.probesSH.value=Pt.textures,Jt.probesMin.value=Pt.min,Jt.probesMax.value=Pt.max,Jt.probesResolution.value=Pt.resolution,Jt.probesIntensity.value=Pt.intensity}zr.upload(R,bd(We),Jt,Ve)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(zr.upload(R,bd(We),Jt,Ve),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&yt.setValue(R,"center",Q.center),yt.setValue(R,"modelViewMatrix",Q.modelViewMatrix),yt.setValue(R,"normalMatrix",Q.normalMatrix),yt.setValue(R,"modelMatrix",Q.matrixWorld),j.uniformsGroups!==void 0){let Pt=j.uniformsGroups;for(let Wt=0,ei=Pt.length;Wt<ei;Wt++){let wd=Pt[Wt];Ue.update(wd,sn),Ue.bind(wd,sn)}}return sn}function e0(w,k){w.ambientLightColor.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function t0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(w,k,ne){let j=ze.get(w);j.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ze.get(w.texture).__webglTexture=k,ze.get(w.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:ne,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let ne=ze.get(w);ne.__webglFramebuffer=k,ne.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,ne=0){oe=w,q=k,Y=ne;let j=null,Q=!1,Pe=!1;if(w){let Le=ze.get(w);if(Le.__useDefaultFramebuffer!==void 0){se.bindFramebuffer(R.FRAMEBUFFER,Le.__webglFramebuffer),F.copy(w.viewport),ee.copy(w.scissor),xe=w.scissorTest,se.viewport(F),se.scissor(ee),se.setScissorTest(xe),$=-1;return}else if(Le.__webglFramebuffer===void 0)Ve.setupRenderTarget(w);else if(Le.__hasExternalTextures)Ve.rebindTextures(w,ze.get(w.texture).__webglTexture,ze.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let it=w.depthTexture;if(Le.__boundDepthTexture!==it){if(it!==null&&ze.has(it)&&(w.width!==it.image.width||w.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(w)}}let Be=w.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Pe=!0);let Je=ze.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Je[k])?j=Je[k][ne]:j=Je[k],Q=!0):w.samples>0&&Ve.useMultisampledRTT(w)===!1?j=ze.get(w).__webglMultisampledFramebuffer:Array.isArray(Je)?j=Je[ne]:j=Je,F.copy(w.viewport),ee.copy(w.scissor),xe=w.scissorTest}else F.copy(ye).multiplyScalar(J).round(),ee.copy(ke).multiplyScalar(J).round(),xe=De;if(ne!==0&&(j=N),se.bindFramebuffer(R.FRAMEBUFFER,j)&&se.drawBuffers(w,j),se.viewport(F),se.scissor(ee),se.setScissorTest(xe),Q){let Le=ze.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+k,Le.__webglTexture,ne)}else if(Pe){let Le=k;for(let Be=0;Be<w.textures.length;Be++){let Je=ze.get(w.textures[Be]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Be,Je.__webglTexture,ne,Le)}}else if(w!==null&&ne!==0){let Le=ze.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Le.__webglTexture,ne)}$=-1};function Sd(w){let k=ze.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=Ie.textureFormatReadable(w.format),k.__typeReadable=Ie.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,ne,j,Q,Pe,He,Le=0){if(!(w&&w.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=ze.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&He!==void 0&&(Be=Be[He]),Array.isArray(Be)&&(Be=Be[0]),Be){let Je=se.getBoundFramebuffer(R.READ_FRAMEBUFFER);se.bindFramebuffer(R.READ_FRAMEBUFFER,Be);try{let it=w.textures[Le],xt=it.format,Xe=it.type;w.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Le);let ft=Sd(it);if(ft.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-j&&ne>=0&&ne<=w.height-Q&&R.readPixels(k,ne,j,Q,Ee.convert(xt),Ee.convert(Xe),Pe)}finally{se.bindFramebuffer(R.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(w,k,ne,j,Q,Pe,He,Le=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=ze.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&He!==void 0&&(Be=Be[He]),Array.isArray(Be)&&(Be=Be[0]),Be)if(k>=0&&k<=w.width-j&&ne>=0&&ne<=w.height-Q){let Je=se.getBoundFramebuffer(R.READ_FRAMEBUFFER);se.bindFramebuffer(R.READ_FRAMEBUFFER,Be);let it=w.textures[Le],xt=it.format,Xe=it.type;w.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Le);let ft=Sd(it);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ut),R.bufferData(R.PIXEL_PACK_BUFFER,Pe.byteLength,R.STREAM_READ),R.readPixels(k,ne,j,Q,Ee.convert(xt),Ee.convert(Xe),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),se.bindFramebuffer(R.READ_FRAMEBUFFER,Je);let Rt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await qp(R,Rt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ut),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Pe),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(Ut),R.deleteSync(Rt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,ne=0){let j=Math.pow(2,-ne),Q=Math.floor(w.image.width*j),Pe=Math.floor(w.image.height*j),He=k!==null?k.x:0,Le=k!==null?k.y:0;Ve.setTexture2D(w,0),se.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,ne,0,0,He,Le,Q,Pe),se.unbindTexture()},this.copyTextureToTexture=function(w,k,ne=null,j=null,Q=0,Pe=0){let He,Le,Be,Je,it,xt,Xe,ft,Ut,Rt=w.isCompressedTexture?w.mipmaps[Pe]:w.image;if(ne!==null)He=ne.max.x-ne.min.x,Le=ne.max.y-ne.min.y,Be=ne.isBox3?ne.max.z-ne.min.z:1,Je=ne.min.x,it=ne.min.y,xt=ne.isBox3?ne.min.z:0;else{let yt=Math.pow(2,-Q);He=Math.floor(w.width*yt),Le=Math.floor(w.height*yt),w.isDataArrayTexture?Be=Rt.depth:w.isData3DTexture?Be=Math.floor(Rt.depth*yt):Be=1,Je=0,it=0,xt=0}j!==null?(Xe=j.x,ft=j.y,Ut=j.z):(Xe=0,ft=0,Ut=0);let Tt=Ee.convert(k.format),nn=Ee.convert(k.type),We;k.isData3DTexture?(Ve.setTexture3D(k,0),We=R.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ve.setTexture2DArray(k,0),We=R.TEXTURE_2D_ARRAY):(Ve.setTexture2D(k,0),We=R.TEXTURE_2D),se.activeTexture(R.TEXTURE0),se.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,k.flipY),se.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),se.pixelStorei(R.UNPACK_ALIGNMENT,k.unpackAlignment);let hn=se.getParameter(R.UNPACK_ROW_LENGTH),vt=se.getParameter(R.UNPACK_IMAGE_HEIGHT),as=se.getParameter(R.UNPACK_SKIP_PIXELS),sn=se.getParameter(R.UNPACK_SKIP_ROWS),ia=se.getParameter(R.UNPACK_SKIP_IMAGES);se.pixelStorei(R.UNPACK_ROW_LENGTH,Rt.width),se.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Rt.height),se.pixelStorei(R.UNPACK_SKIP_PIXELS,Je),se.pixelStorei(R.UNPACK_SKIP_ROWS,it),se.pixelStorei(R.UNPACK_SKIP_IMAGES,xt);let Vi=w.isDataArrayTexture||w.isData3DTexture,ls=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let yt=ze.get(w),Jt=ze.get(k),Hn=ze.get(yt.__renderTarget),Pt=ze.get(Jt.__renderTarget);se.bindFramebuffer(R.READ_FRAMEBUFFER,Hn.__webglFramebuffer),se.bindFramebuffer(R.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Wt=0;Wt<Be;Wt++)Vi&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ze.get(w).__webglTexture,Q,xt+Wt),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ze.get(k).__webglTexture,Pe,Ut+Wt)),R.blitFramebuffer(Je,it,Je+He,it+Le,Xe,ft,Xe+He,ft+Le,R.DEPTH_BUFFER_BIT,R.NEAREST);se.bindFramebuffer(R.READ_FRAMEBUFFER,null),se.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(Q!==0||w.isRenderTargetTexture||ze.has(w)){let yt=ze.get(w),Jt=ze.get(k);se.bindFramebuffer(R.READ_FRAMEBUFFER,z),se.bindFramebuffer(R.DRAW_FRAMEBUFFER,K);for(let Hn=0;Hn<Be;Hn++)Vi?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,yt.__webglTexture,Q,xt+Hn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,yt.__webglTexture,Q),ls?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Jt.__webglTexture,Pe,Ut+Hn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Jt.__webglTexture,Pe),Q!==0?R.blitFramebuffer(Je,it,Je+He,it+Le,Xe,ft,Xe+He,ft+Le,R.COLOR_BUFFER_BIT,R.NEAREST):ls?R.copyTexSubImage3D(We,Pe,Xe,ft,Ut+Hn,Je,it,He,Le):R.copyTexSubImage2D(We,Pe,Xe,ft,Je,it,He,Le);se.bindFramebuffer(R.READ_FRAMEBUFFER,null),se.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else ls?w.isDataTexture||w.isData3DTexture?R.texSubImage3D(We,Pe,Xe,ft,Ut,He,Le,Be,Tt,nn,Rt.data):k.isCompressedArrayTexture?R.compressedTexSubImage3D(We,Pe,Xe,ft,Ut,Rt.width,Rt.height,Be,Tt,Rt.data):R.texSubImage3D(We,Pe,Xe,ft,Ut,He,Le,Be,Tt,nn,Rt):w.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Pe,Xe,ft,He,Le,Tt,nn,Rt.data):w.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Pe,Xe,ft,Rt.width,Rt.height,Tt,Rt.data):R.texSubImage2D(R.TEXTURE_2D,Pe,Xe,ft,He,Le,Tt,nn,Rt);se.pixelStorei(R.UNPACK_ROW_LENGTH,hn),se.pixelStorei(R.UNPACK_IMAGE_HEIGHT,vt),se.pixelStorei(R.UNPACK_SKIP_PIXELS,as),se.pixelStorei(R.UNPACK_SKIP_ROWS,sn),se.pixelStorei(R.UNPACK_SKIP_IMAGES,ia),Pe===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&R.generateMipmap(We),se.unbindTexture()},this.initRenderTarget=function(w){ze.get(w).__webglFramebuffer===void 0&&Ve.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ve.setTextureCube(w,0):w.isData3DTexture?Ve.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ve.setTexture2DArray(w,0):Ve.setTexture2D(w,0),se.unbindTexture()},this.resetState=function(){q=0,Y=0,oe=null,se.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};function Pm(){let i=document.querySelector("#nearby"),e=-1;return t=>{e!==t&&(e=t,i.innerHTML=t<0?"":ae("open:"+Gt[t],Re(la[t],40)+"\u901B\u901B \xB7 "+ti[t],"nearAction"))}}var ss={gate:[{model:"lintel",x:0,y:0,z:0,scale:1,yaw:0},{model:"portal",x:0,y:0,z:0,scale:1,yaw:0},{model:"pearls",x:0,y:0,z:0,scale:1,yaw:0},{model:"marquee",x:0,y:4.96,z:.46,scale:[1.39,1.26,1],yaw:0},{model:"@text",x:0,y:5.53,z:.516,scale:1,yaw:0,text:"VIP LOUNGE  \xB7  VIP \u5C0A\u4EAB\u533A",w:6.53,h:.72,style:"title"},{model:"jewel",x:-3.68,y:5.54,z:.56,scale:.63,yaw:0},{model:"@spark",x:-3.68,y:5.55,z:.68,scale:.58,yaw:0},{model:"jewel",x:-4.75,y:4.81,z:.51,scale:.33,yaw:0},{model:"@spark",x:-4.75,y:4.81,z:.61,scale:.41,yaw:0},{model:"jewel",x:3.68,y:5.54,z:.56,scale:.63,yaw:0},{model:"@spark",x:3.68,y:5.55,z:.68,scale:.58,yaw:0},{model:"jewel",x:4.75,y:4.81,z:.51,scale:.33,yaw:0},{model:"@spark",x:4.75,y:4.81,z:.61,scale:.41,yaw:0},{model:"jewel",x:0,y:6.2,z:.5,scale:.54,yaw:0},{model:"@spark",x:0,y:6.24,z:.68,scale:.43,yaw:0}],access:[{model:"rope",x:0,y:0,z:0,scale:1,yaw:0},{model:"pass",x:2.95,y:0,z:.56,scale:1,yaw:-13},{model:"@text",x:2.931,y:1.55,z:.638,scale:1,yaw:-13,text:"VIP \u4E13\u5C5E",w:1.04,h:.234,style:"white"},{model:"@text",x:2.931,y:1.27,z:.638,scale:1,yaw:-13,text:"\u72EC\u5BB6\u661F\u66DC\u8D27\u67B6 + \u9884\u7559\u9501\u5355\u7279\u6743",w:1.58,h:.135,style:"white"},{model:"@ao",x:-3.18,y:0,z:0,scale:[.68,.61],yaw:0},{model:"@ao",x:-1.59,y:0,z:0,scale:[.68,.61],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[.68,.61],yaw:0},{model:"@ao",x:1.59,y:0,z:0,scale:[.68,.61],yaw:0},{model:"@ao",x:3.18,y:0,z:0,scale:[.68,.61],yaw:0}],brand:[{model:"@text",x:0,y:4.29,z:0,scale:1,yaw:0,text:"\u2726   S E O U L    /    0 3   \u2726",w:2.2,h:.25,style:"text"},{model:"@text",x:0,y:3.52,z:0,scale:1,yaw:0,text:"SUGAR RACK",w:5.09,h:.99,style:"brand"},{model:"@text",x:0,y:2.77,z:0,scale:1,yaw:0,text:"\u751C \u9177 \u65F6 \u5C1A \u65D7 \u8230 \u9986",w:2.42,h:.38,style:"text"},{model:"marquee",x:0,y:1.35,z:0,scale:[.73,1.24,1],yaw:0},{model:"@text",x:0,y:2.07,z:.04,scale:1,yaw:0,text:"FLASH DROP  \xB7  \u95EA\u8D2D\u4E0A\u65B0",w:3.2,h:.31,style:"text"},{model:"@text",x:0,y:1.68,z:.04,scale:1,yaw:0,text:"08 : 12",w:1.49,h:.36,style:"brand"}],cashier:[{model:"@text",x:-1.52,y:3.45,z:0,scale:1,yaw:0,text:"\u2726",w:.71,h:.81,style:"brand"},{model:"@text",x:-1.6,y:2.77,z:0,scale:1,yaw:0,text:"C A S H I E R",w:1.66,h:.29,style:"text"},{model:"cash",x:-.52,y:0,z:.98,scale:1,yaw:0},{model:"@text",x:-.52,y:.628,z:1.57,scale:1,yaw:0,text:"SUGAR RACK",w:2.34,h:.42,style:"brand"},{model:"@ao",x:-.52,y:0,z:.98,scale:[6,2.45],yaw:0}],exclusive:[{model:"runway",x:0,y:0,z:0,scale:1,yaw:0},{model:"showcase",x:0,y:0,z:0,scale:1,yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[9.8,4.9],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[8.4,3.78],yaw:0},{model:"marquee",x:0,y:3.39,z:.286,scale:1,yaw:0},{model:"@text",x:0,y:3.846,z:.326,scale:1,yaw:0,text:"EXCLUSIVE  \xB7  \u9AD8\u5B9A\u9650\u5B9A\u6A71\u7A97",w:4.73,h:.526,style:"title"},{model:"price",x:-2.1,y:.543,z:.626,scale:1,yaw:0},{model:"@text",x:-2.1,y:.779,z:.666,scale:1,yaw:0,text:"\u2014",w:.77,h:.37,style:"price"},{model:"@art",x:-2.1,y:.946,z:.148,scale:1.39,yaw:0,align:"bottom"},{model:"@text",x:-2.1,y:2.527,z:-.289,scale:1,yaw:0,text:"\u2014",w:.759,h:.177,style:"white"},{model:"@text",x:-2.1,y:2.765,z:-.292,scale:1,yaw:0,text:"N \xB0   0 1",w:.444,h:.127,style:"white"},{model:"@spark",x:-1.835,y:1.76,z:.224,scale:.203,yaw:0},{model:"price",x:-1.05,y:.543,z:.626,scale:1,yaw:0},{model:"@text",x:-1.05,y:.779,z:.666,scale:1,yaw:0,text:"\u2014",w:.77,h:.37,style:"price"},{model:"@art",x:-1.05,y:.946,z:.148,scale:1.026,yaw:0,align:"bottom"},{model:"@text",x:-1.05,y:2.527,z:-.289,scale:1,yaw:0,text:"\u2014",w:.759,h:.177,style:"white"},{model:"@text",x:-1.05,y:2.765,z:-.292,scale:1,yaw:0,text:"N \xB0   0 2",w:.444,h:.127,style:"white"},{model:"@spark",x:-.785,y:1.9327665110968795,z:.224,scale:.203,yaw:0},{model:"price",x:0,y:.543,z:.626,scale:1,yaw:0},{model:"@text",x:0,y:.779,z:.666,scale:1,yaw:0,text:"\u2014",w:.77,h:.37,style:"price"},{model:"@art",x:0,y:.946,z:.148,scale:1.026,yaw:0,align:"bottom"},{model:"@text",x:0,y:2.527,z:-.289,scale:1,yaw:0,text:"\u2014",w:.759,h:.177,style:"white"},{model:"@text",x:0,y:2.765,z:-.292,scale:1,yaw:0,text:"N \xB0   0 3",w:.444,h:.127,style:"white"},{model:"@spark",x:.265,y:1.6162075258914936,z:.224,scale:.203,yaw:0},{model:"price",x:1.05,y:.543,z:.626,scale:1,yaw:0},{model:"@text",x:1.05,y:.779,z:.666,scale:1,yaw:0,text:"\u2014",w:.77,h:.37,style:"price"},{model:"@art",x:1.05,y:.946,z:.148,scale:1.026,yaw:0,align:"bottom"},{model:"@text",x:1.05,y:2.527,z:-.289,scale:1,yaw:0,text:"\u2014",w:.759,h:.177,style:"white"},{model:"@text",x:1.05,y:2.765,z:-.292,scale:1,yaw:0,text:"N \xB0   0 4",w:.444,h:.127,style:"white"},{model:"@spark",x:1.315,y:1.706911055342204,z:.224,scale:.203,yaw:0},{model:"price",x:2.1,y:.543,z:.626,scale:1,yaw:0},{model:"@text",x:2.1,y:.779,z:.666,scale:1,yaw:0,text:"\u2014",w:.77,h:.37,style:"price"},{model:"@art",x:2.1,y:.946,z:.148,scale:1.026,yaw:0,align:"bottom"},{model:"@text",x:2.1,y:2.527,z:-.289,scale:1,yaw:0,text:"\u2014",w:.759,h:.177,style:"white"},{model:"@text",x:2.1,y:2.765,z:-.292,scale:1,yaw:0,text:"N \xB0   0 5",w:.444,h:.127,style:"white"},{model:"@spark",x:2.365,y:1.9479780668584425,z:.224,scale:.203,yaw:0},{model:"gift",x:-2.64,y:.482,z:.52,scale:.736,yaw:-17},{model:"jewel",x:-2.65,y:3.92,z:.4,scale:.348,yaw:0},{model:"@spark",x:-2.65,y:3.9,z:.54,scale:.47,yaw:0},{model:"jewel",x:-2.8,y:1.56,z:-.053,scale:.18,yaw:0},{model:"jewel",x:-2.6599999999999997,y:2,z:-.053,scale:.09,yaw:0},{model:"jewel",x:-2.8,y:2.44,z:-.053,scale:.24,yaw:0},{model:"gift",x:2.64,y:.482,z:.52,scale:.736,yaw:17},{model:"jewel",x:2.65,y:3.92,z:.4,scale:.348,yaw:0},{model:"@spark",x:2.65,y:3.9,z:.54,scale:.47,yaw:0},{model:"jewel",x:2.8,y:1.56,z:-.053,scale:.18,yaw:0},{model:"jewel",x:2.6599999999999997,y:2,z:-.053,scale:.09,yaw:0},{model:"jewel",x:2.8,y:2.44,z:-.053,scale:.24,yaw:0}],star:[{model:"podium",x:0,y:0,z:0,scale:[.84,.85,.84],yaw:0},{model:"@ao",x:0,y:0,z:0,scale:[3.2,3.1],yaw:0},{model:"balloon",x:0,y:.49,z:-.1,scale:1.19,yaw:0,tint:"#fb82a9"},{model:"@spark",x:-.27964999999999995,y:1.6204999999999998,z:.26890000000000003,scale:.48789999999999994,yaw:0},{model:"balloon",x:-.69,y:.49,z:.22,scale:.48,yaw:0,tint:"#d2cde7"},{model:"@spark",x:-.8028,y:.946,z:.3688,scale:.19679999999999997,yaw:0},{model:"balloon",x:.71,y:.49,z:.18,scale:.53,yaw:0,tint:"#ffd180"},{model:"@spark",x:.58545,y:.9934999999999999,z:.3443,scale:.2173,yaw:0},{model:"pouf",x:-1.34,y:0,z:.74,scale:.89,yaw:0},{model:"@ao",x:-1.34,y:0,z:.74,scale:[2,2],yaw:0},{model:"pouf",x:.17,y:0,z:1.37,scale:1,yaw:0},{model:"@ao",x:.17,y:0,z:1.37,scale:[2,2],yaw:0}]};var Jn={hanger:{size:[.53368,.246,.13],materials:["silver","rose"],pivot:[-.006157,-.014,0]},ripple:{size:[1.83636,3.11825,.184],materials:["mirror","silver","lit"],pivot:[1e-6,.098746,0]},pouf:{size:[1.26,.669,1.22273],materials:["rose","velvet","pearl"],pivot:[0,0,-94e-6]},shelves:{size:[2.882,2.5,.584],materials:["ice","lit","rose"],pivot:[0,0,.007]},podium:{size:[2.22,.59,2.22],materials:["rose","milk","lit","pink"],pivot:[0,0,0]},halo:{size:[3.088,3.897,3.088],materials:["lit","rose","silver"],pivot:[0,.003,0]},balloon:{size:[1.50992,1.44597,.6976],materials:["silver"],pivot:[0,-.655969,0]},spark:{size:[2.104,2.104,.104],materials:["lit"],pivot:[0,-1.052,0]},label:{size:[3.48,.56,.107],materials:["rose","lit","panel"],pivot:[0,0,-.0245]},marquee:{size:[5.45,.91,.107],materials:["rose","lit","panel"],pivot:[0,0,-.0245]},price:{size:[.9,.47,.107],materials:["rose","lit","panel"],pivot:[0,0,-.0245]},hallFloor:{size:[28,.21,18],materials:["floor"],pivot:[0,-.21,0]},hallCeiling:{size:[28,.2,18],materials:["ceiling"],pivot:[0,0,0]},vipFloor:{size:[15.6,.21,11.5],materials:["marble"],pivot:[0,-.21,0]},vipCeiling:{size:[15.6,.2,11.5],materials:["ceiling"],pivot:[0,0,0]},west:{size:[15.2,6.8,.42],materials:["wall","rose","lit","milk"],pivot:[0,0,-.11]},north:{size:[9,6.8,.42],materials:["wall","rose","lit","milk"],pivot:[0,0,-.11]},south:{size:[25.2,6.8,.42],materials:["wall","rose","lit","milk"],pivot:[0,0,-.11]},diagonal:{size:[12.1758,6.8,.42],materials:["wall","rose","lit","milk"],pivot:[0,0,-.11]},far:{size:[15.6,6.8,.42],materials:["wall","rose","lit","milk"],pivot:[0,0,-.11]},corner:{size:[1.72,6.8,1.72],materials:["wall","rose","lit","milk"],pivot:[.86,0,-.86]},lintel:{size:[7.2,6.8,.32],materials:["wall"],pivot:[0,0,-.16]},portal:{size:[8.584,5.772,.484],materials:["milk","rose","lit","pink"],pivot:[0,0,.062]},pearls:{size:[8.236,5.53399,.157],materials:["pearl"],pivot:[0,.064004,.2775]},alcove:{size:[5.08,5.51,.18],materials:["pink","rose","lit","niche"],pivot:[0,0,.07]},column:{size:[.94,6.8,.94],materials:["milk","rose","pink","lit"],pivot:[0,0,0]},reed:{size:[3.564,5.85,.108],materials:["shell"],pivot:[0,0,0]},atrium:{size:[20.38,1.051,13.98],materials:["milk","lit","rose","silver"],pivot:[0,5.749,0]},spot:{size:[.28,.104,.28],materials:["rose","lit"],pivot:[0,-.014,0]},island:{size:[5,2.67,1.6],materials:["rose","lit","milk","silver"],pivot:[0,0,0]},box_glass:{size:[1.804,.574,.562],materials:["glass","lit","rose","milk"],pivot:[0,0,.004]},box_ice:{size:[1.804,.574,.562],materials:["ice","lit","rose","milk"],pivot:[0,0,.004]},box_lilac:{size:[1.804,.574,.562],materials:["lilac","lit","rose","milk"],pivot:[0,0,.004]},runway:{size:[6.64,3.72,2.51],materials:["rose","lit","milk","gold"],pivot:[0,0,0]},showcase:{size:[5.22,3.14,.232],materials:["tuft","rose","lit","gold"],pivot:[0,.48,-.434]},gift:{size:[.575,.77386,.575],materials:["glass","rose"],pivot:[0,0,0]},carpet:{size:[6.3,.057,9.6],materials:["gold","rug","champ"],pivot:[0,0,0]},cloud:{size:[4.532,1.59,1.792],materials:["rose","plum","satin","velvet"],pivot:[0,0,-.044]},couture:{size:[4.49,4.56,1.17],materials:["rose","lit","tuft","gold"],pivot:[0,0,.42]},vault:{size:[3.844,2.65,.8255],materials:["rose","glass","gold"],pivot:[0,.1,.42275]},chandelier:{size:[5.36555,3.69,5.038],materials:["gold","lit","champ","crystal"],pivot:[.005226,3.11,0]},medallion:{size:[6.952,.366,6.952],materials:["rose","lit","milk"],pivot:[0,6.554,0]},cash:{size:[4.39,1.7275,1.24],materials:["rose","milk","pearl","pink"],pivot:[0,0,0]},rope:{size:[6.756,1.17299,.396],materials:["rose","gold","plum"],pivot:[0,0,0]},pass:{size:[1.76,1.7685,.5],materials:["gold","rose","plum"],pivot:[0,0,0]},jewel:{size:[2,2,.56],materials:["rose","lit"],pivot:[0,-1,0]}};var Qn={gala_drapes:{offset:[0,-.02432,.054],size:[7.15819,4.6774,.496]},podium_top3:{offset:[0,0,.28232],size:[5.3513,3.98427,1.26083],unit:.59,stepLift:.34},vip_tea_table:{offset:[0,0,0],size:[1.6,.557,1.6]},vip_lamp:{offset:[0,0,0],size:[.892,1.963,.892]}};var Gi=Math.PI/180,Sc={x:0,y:0,z:4.8,yaw:180},wc={x:15.8,y:0,z:1.5,yaw:-90},Ih=.664,Ph=[],Ye=(i,e=0,t=0,n=0,s=1,r=0)=>({model:i,x:e,y:t,z:n,scale:s,yaw:r}),Bt=(i,e,t,n=0,s=[],r=0)=>(Ph.push({id:i,x:e,z:t,yaw:n,y:r,content:s}),s),kn=(i,e,t,n,s,r,o="white",c=0)=>({...Ye("@text",e,t,n,1,c),text:i,w:s,h:r,style:o}),un={units:"m",groups:Ph,hall:{width:34,depth:22,height:8.2},vip:{x:0,width:16,depth:12,height:8.2,opening:7.2,outline:[[-8,-11],[8,-11],[8,-23],[-8,-23]]}},xi=un.hall.height,Lm=[34/28,1,22/18],Nm=[16/15.6,1,12/11.5];Bt("foundation",0,0,0,[Ye("hallFloor",0,0,0,Lm),Ye("vipFloor",0,0,-17,Nm)]);var bc=Bt("roof",0,0,0,[Ye("hallCeiling",0,xi,0,Lm),Ye("vipCeiling",0,xi,-17,Nm),Ye("atrium",0,xi-6.8,0,[1.25,1,1.08])]);for(let[i,e,t]of[[0,-17.2,.86],[0,-4.29,.71],[-11,-1.6,.52],[11,-1.6,.52]]){for(let n of["medallion","chandelier"])bc.push(Ye(n,i,xi-6.8*t,e,t));for(let n=0;n<9;n++)bc.push(Ye("@spark",i+2*t*Math.sin(n*2),xi-t*(1.7+n%3*.56),e+2*t*Math.cos(n*2),.29))}for(let i=-16;i<=16;i+=4)for(let e of[-10,6,10])bc.push(Ye("spot",i,xi-.09,e));var zn=Bt("walls",0,0),Zo=Bt("partition",0,0),Mc=Bt("facade",0,0),Wr=(i,e,t,n,s=0)=>i.push(Ye("north",e,0,t,[n/9,xi/6.8,1],s)),Gs=(i,e,t)=>i.push(Ye("column",e,0,t,[1,xi/6.8,1])),Xr=(i,e,t,n,s=0)=>i.push(Ye("alcove",e,0,t,[n/5.08,1.335,1],s));for(let i of[-1,1]){Wr(zn,17*i,0,22,-90*i),Wr(zn,8*i,-17,12,-90*i);for(let e of[-13.88,-19.27])zn.push(Ye("reed",i*7.92,.2,e,[e===-13.88?.97:1.65,1.27,1],-90*i));Wr(Zo,10.3*i,-11,13.4),Wr(Zo,5.8*i,-11.34,4.4,180),Gs(Zo,4.02*i,-10.73),Gs(zn,16.72*i,-10.65),Gs(Mc,16.72*i,10.65);for(let e of[-11.76,-15.92,-22.68])Gs(zn,i*7.69,e);Gs(zn,i*3.64,-22.7),zn.push(Ye("reed",i*5.52,.2,-22.95,[.908,1.27,1])),Gs(Mc,i*7,10.75)}for(let i of[-2.06,5.1])Gs(zn,-16.72,i);for(let i of[-5.94,1.52,7.97])Xr(zn,-16.96,i,i===7.97?4.89:6.98,90);for(let[i,e]of[[-6.48,8.4],[1.5,7.24],[7.96,5.52]])Xr(zn,16.96,i,e,-90);Xr(Zo,9.54,-10.95,9.41);for(let i of[-13.56,-7.36])Xr(Zo,i,-10.95,6.02);Wr(Mc,0,11,34,180);for(let i of[-11.82,0,11.82])Xr(Mc,i,10.96,i?8.41:12.81,180);Wr(zn,0,-23,16);Xr(zn,0,-22.96,6.64);Bt("gate",0,-11,0,[...ss.gate.map(i=>["lintel","portal","pearls"].includes(i.model)?{...i,scale:[1,xi/6.8,1]}:{...i,y:i.y+1.02}),Ye("gala_drapes",0,0,-.105,[1,1.25,1])]);Bt("access",0,-10.36,0,ss.access.filter(i=>["rope","@ao"].includes(i.model)));Bt("brand",0,10.62,180,[kn("SUGAR RACK",0,5.84,0,7.25,1.33,"brand"),kn("\u2726   \u751C \u9177 \u65F6 \u5C1A \u65D7 \u8230 \u9986   \u2726",0,4.93,0,4.12,.4,"text"),...ss.brand.slice(3).map(i=>({...i,y:i.y+.64}))]);Bt("cashier",-16.66,7.68,90,ss.cashier);Bt("loungeSeat",0,-21.82,0,[Ye("cloud")]);Bt("loungeSign",0,-22.6,0,[Ye("ripple",0,0,.04,1.22),Ye("marquee",0,4,0,[1,1.2,1]),kn("VIP \u5C0A\u4EAB\u533A",0,4.55,.045,3.55,.73,"title"),...[-1,1].flatMap(i=>[Ye("jewel",i*2.51,4.55,.098,.34),Ye("@spark",i*2.56,4.6,.2,.49),Ye("jewel",i*1.6,3.3,.14,.26),Ye("@spark",i*1.6,3.3,.24,.39)])]);Bt("vipCarpet",0,-17.2,0,[Ye("carpet",0,0,0,[1.1,1,.852])]);Bt("tea",0,-17.2,0,[Ye("vip_tea_table",0,0,0,[1,.88,1]),Ye("@ao",0,0,0,[2.42,2.42])],.04);for(let i of[-1,1])Bt("lamp"+i,i*2.85,-21.86,0,[Ye("vip_lamp"),Ye("@ao",0,0,0,[1.52,1.52])]),Bt("seat"+i,i*1.32,-17.2,0,[Ye("pouf",0,0,0,.74),Ye("@ao",0,0,0,[1.5,1.5])],.04);Bt("westStar",-4.02,-6.28,16,ss.star);Bt("eastStar",4.91,-6.55,-12,ss.star);Bt("vanityMirror",7.92,9.08,171,[Ye("ripple",0,0,0,1.16),Ye("@spark",.6,3.16,.13,.42)]);Bt("hallMirror",14.64,-10.53,-6,[Ye("ripple",0,0,0,1.36),Ye("@spark",-.89,3.22,.16,.42)]);var V1={tops_rack:[-14.52,-3.64,81,"island","glass","TOPS"],outerwear_rack:[-14.49,2.67,99,"island","ice","OUTERWEAR"],dresses_rack:[-13.26,-8.83,13,"island","lilac","DRESSES"],bottoms_rack:[-7.6,-8.58,6,"island","glass","BOTTOMS"],tops_bin:[-4.8,-.6,0,"bin","glass"],bottoms_bin:[4.8,-.6,0,"bin","lilac"],jewelry_case:[11.34,8.54,192,"case","","GEM CLUB"],beauty_vanity:[4.44,8.77,184,"case","","BEAUTY"],shoes_box:[-4.36,8.83,176,"shoes","","SHOE CLUB"],mezzanine_rack:[-10.92,9.06,172,"island","ice","TREND EDIT"],paid_corner:[9.46,-7.52,-22,"runway"],vip_lounge:[0,-10.59,0,"portal"],vip0:[-5.16,-18.98,33,"case","","DREAM GOWNS"],vip1:[5.16,-18.98,-33,"case","","PEARL BAR"],vip2:[-4.53,-14.61,8,"tray","ice"],vip3:[4.53,-14.61,-8,"tray","glass"]},H1={island:[5,3.08,1.61],bin:[5,.85,1.6],tray:[2.94,.95,1.38],case:Jn.couture.size,shoes:[5,4.32,1.6],runway:[6.64,4.3,2.51],portal:[6.8,6.99,.66]},Cn=[],Ko=.265;function Ch(i,e,t,n){for(let s=0;s<2;s++){let r=s?.956:1;i.push({...Ye("island",0,s*n/2,0,[r*e/5,n/(2*Ko),r*t/1.6]),baseOnly:!0})}}function Dm(i,e,t){let[n,s,r,o,c,a]=V1[i],l=t!=null,u=l?"vip_lounge":i,d=H1[o];if(Cn.push({x:n,y:0,z:s,yaw:r,size:d,station:u,id:i,wallIndex:t}),o==="portal")return;if(o==="island"||o==="runway"){let m=o==="runway",_=m?4.99:4.38;bc.push(Ye("halo",n,_,s,[m?2:1.18,(xi-_)/3.9,m?1.56:1.18],r))}if(o==="runway"){Bt(i,n,s,r,ss.exclusive);return}let h=Bt(i,n,s,r,[Ye("@ao",0,0,0,[d[0]*1.54,d[2]*2.1]),Ye("@ao",0,0,0,[d[0]*1.36,d[2]*1.59])]),f=(m,_,g,p,y,E={})=>h.push({...Ye("@art",m,_,g,p),align:y,station:u,wallIndex:t,...E});if(o==="island"){h.push(Ye("island"),Ye("label",0,2.52));for(let m of[1,-1]){let _=m===1?0:180;h.push(kn(a,0,2.896,m*.09,2.98,.245,"text",_),kn(e,0,2.683,m*.09,1.95,.188,"text",_));for(let g of[-.936,.936])h.push(Ye("box_"+c,g,.293,m*.516,1,_),kn("\u2726  SUGAR  \u2726",g,.591,m*.807,.671,.136,"text",_))}for(let m=0;m<6;m++){let _=(m-2.5)*Ih;for(let g of[1,-1])h.push(Ye("hanger",_,2.166,g*.204,1,g===1?0:180));f(_,2.257,.286,1.12,"top",{rail:!0,maxWidth:.646})}h.push(Ye("@spark",-1.74,2.358,.27,.5),Ye("@spark",1.81,.86,.79,.33))}else if(o==="bin"){Ch(h,5,1.6,.22);for(let m of[1,-1]){let _=m===1?0:180;for(let g of[-1.075,1.075])h.push(Ye("box_"+c,g,.22,m*.34,[1.16,.88,1.12],_),kn(e,g,.483,m*.665,.782,.139,"text",_))}for(let m=0;m<6;m++)f((m<3?-1.075:1.075)+(m%3-1)*.602,.547,.32,.55,"card");h.push(Ye("@spark",-2.01,.714,.638,.27),Ye("@spark",1.92,.714,.619,.23))}else if(o==="tray")Ch(h,2.94,1.38,.237),h.push(Ye("box_"+c,0,.237,0,[1.4,.59,1.8]),kn(e,0,.413,.524,.963,.114,"text"),Ye("@spark",1.13,.575,.492,.27)),f(0,.288,.04,.653,"bottom");else if(o==="shoes"){Ch(h,5,1.6,.265),h.push({...Ye("shelves",0,.265,0,[1.46,1.16,1.72]),postHeight:3.6},Ye("label",0,3.518,-.39,[1.27,1.42,1]),kn(a,0,4.029,-.322,3.39,.418,"brand"),kn(e,0,3.718,-.322,2.01,.23,"text"));for(let m=0;m<6;m++)f(m%2?.91:-.91,1.06+Math.floor(m/2)*.834,.11,.799,"bottom")}else{let m=-Jn.couture.pivot[2];if(h.push(Ye("couture",0,0,m),Ye("vault",0,0,m),kn(a,0,3.49,m+.17,3.22,.504),kn(e,0,3.938,m+.17,2.28,.26),Ye("@spark",-1.75,2.766,m+.89,.5),Ye("@spark",1.212,1.336,m+.934,.335)),l){for(let _ of[-1,1])h.push(Ye("gift",_*1.18,.614,m+.56,.81,_*13),Ye("balloon",_*1.24,2.164,m+.52,.415,_*12)),h.at(-1).tint=_===1?"#ffd180":"#fb9fc3";h.push(Ye("gift",0,.614,m+.538,.68)),f(0,2.162,m+.659,.786,"bottom"),f(0,1.388,m+.659,.746,"bottom")}else for(let _=0;_<6;_++)f(_%2?.86:-.86,2.162-Math.floor(_/2)*.774,m+.659,.735,"bottom")}}Gt.forEach((i,e)=>Dm(i,ti[e]));["VIP \u793C\u670D\u67B6","VIP \u73E0\u5B9D\u914D\u9970\u67B6","VIP \u978B\u5C65\u5C55\u67DC","VIP \u7F8E\u5986\u9970\u54C1\u67DC"].forEach((i,e)=>Dm("vip"+e,i,e));var Um=[...new Set(Ph.flatMap(i=>i.content.map(e=>e.model)).filter(i=>!i.startsWith("@"))),"podium_top3","official_avatar_pink"];function jo(i,{model:e,x:t,y:n=0,z:s,yaw:r=0,scale:o=1}){if(i.scale.set(...Array.isArray(o)?o:[o,o,o]),i.rotation.y=r*Gi,i.position.set(t,n,s),Jn[e]&&!["ripple","balloon","pouf","hanger","shelves"].includes(e)){let c=new G().fromArray(Jn[e].pivot);i.position.add(c.multiply(i.scale).applyQuaternion(i.quaternion))}return i}var $r={background:"#f9ded9",environment:{type:"proceduralStudio",mapping:"PMREM",intensity:.86,resolution:[1024,512]},hemisphere:{sky:"#fff5ef",ground:"#ffddeb",intensity:1.17},directional:[{color:"#fff1e4",intensity:1.02,position:[6,9,5],target:[0,0,0]},{color:"#e6e3ff",intensity:.59,position:[-9,4,6],target:[0,0,0]},{color:"#ffd3ce",intensity:.34,position:[0,1,-9],target:[0,0,0]}],point:{parent:"podium_top3",localPosition:[0,3.2981,.885],color:"#ffdf8a",intensity:0,distance:3.4,decay:2,pulse:{phases:["podium","result"],mean:4,amplitude:1.4,radiansPerMs:1/300}},emissive:{material:"lit",color:"#fff4e9",intensity:.81}};var{hall:Bm,vip:Lh,groups:W1}=un,Jo=-Bm.depth/2,Vs={maxAbsX:Bm.width/2-.55,minZ:Jo-Lh.depth+.55,maxZ:-Jo-.55,vip:{x:Lh.x,gateZ:Jo+1.24,gateHalfWidth:2.32,innerHalfWidth:Lh.width/2-.55}},Om=.39;function X1(){let i=(r,{x:o,z:c,yaw:a=0},l,u,d=0)=>({id:r,type:d?"roundedRectXZ":"rectXZ",x:o,z:c,y:0,yaw:a,width:l,depth:u,radius:d}),e={beauty_vanity:.21,jewelry_case:.21,vip0:.21,vip1:.21,tops_bin:.56,bottoms_bin:.56,shoes_box:.56,mezzanine_rack:.56,tops_rack:.56,outerwear_rack:.56,dresses_rack:.56,bottoms_rack:.56,vip2:.41,vip3:.41},t=Cn.filter(r=>r.id!=="vip_lounge").map(r=>i(r.id,r,r.size[0],r.size[2],e[r.id])),[n,,s]=Qn.podium_top3.size;t.push(i("podium_top3",wc,n,s,.29));for(let r of W1)for(let o of r.content){let c=["vip_tea_table","vip_lamp","pouf","column","podium"].includes(o.model);if(!c&&!["cloud","cash","ripple"].includes(o.model))continue;let a=r.yaw*Gi,l=Math.cos(a),u=Math.sin(a),[d,,h]=(Qn[o.model]??Jn[o.model]).size,f=Array.isArray(o.scale)?o.scale[0]:o.scale,m=o.z+(o.model==="cloud"?Jn.cloud.pivot[2]*f:0),_={x:r.x+l*o.x+u*m,z:r.z-u*o.x+l*m,yaw:r.yaw},g=o.model==="column"||r.id.endsWith("Star")?r.id+"/"+o.x+"/"+o.z:r.id;t.push(i(g,_,d*f,(c?d:h)*f,c?d*f/2:o.model==="cloud"?.42:0))}return t}function Fm({x:i,z:e,yaw:t,width:n,depth:s,size:r,radius:o=0}){let c=t*Math.PI/180,a=Math.cos(c),l=Math.sin(c),u=(n??r[0])/2-o,d=(s??r[2])/2-o;return(h,f)=>Math.hypot(Math.max(0,Math.abs((h-i)*a-(f-e)*l)-u),Math.max(0,Math.abs((h-i)*l+(f-e)*a)-d))-o}function km(){let i=Cn.map(Fm),e=X1().map(l=>({...l,reach:Math.hypot(l.width,l.depth)/2+Om,test:Fm(l)}));function t(l,u,d,h=0){if(h!==0||!Number.isFinite(l+u)||u>Vs.maxZ||u<Vs.minZ||Math.abs(l)>Vs.maxAbsX)return!1;let f=Math.abs(l-Vs.vip.x);return u<Jo+.55&&(!d||f>(u>Jo-.86?Vs.vip.gateHalfWidth:Vs.vip.innerHalfWidth))||!d&&u<Vs.vip.gateZ&&f<3.78?!1:!e.some(m=>Math.abs(l-m.x)<m.reach&&Math.abs(u-m.z)<m.reach&&m.test(l,u)<Om)}function n(l,u,d=0){let h=-1,f=2.26;return i.forEach((m,_)=>{if(Math.abs(Cn[_].y-d)>.38)return;let g=m(l,u);g<f&&(f=g,h=_)}),h}let s=(l,u,d=0)=>Math.min(11,n(l,u,d));function r(l,u,d,h){return t(u,d,h)?{x:u,y:0,z:d}:null}function o(l,u,d){let h=Math.max(1,Math.ceil(Math.hypot(l.x-u.x,l.z-u.z)*8)),f=l;for(let m=1;m<=h;m++)if(f=r(f,l.x+(u.x-l.x)*m/h,l.z+(u.z-l.z)*m/h,d),!f)return null;return f}let c=(l,u,d)=>{let h=o(l,u,d);return!!h&&Math.abs(h.y-(u.y??0))<.12};function a(l,u,d=!1){let h={...u,y:u.y??0};if(!t(h.x,h.z,d,h.y))return[];if(c(l,h,d))return[h];let f=[{...l,g:0,f:0}],m=new Map;for(;f.length;){let _=0;for(let p=1;p<f.length;p++)f[p].f<f[_].f&&(_=p);let g=f.splice(_,1)[0];if(Math.hypot(g.x-h.x,g.z-h.z)<.82&&c(g,h,d)){let p=[h];for(let y=g;y.from;y=y.from)c(y.from,p[0],d)||p.unshift({x:y.x,z:y.z,y:y.y});return p}for(let p=-.5;p<=.5;p+=.5)for(let y=-.5;y<=.5;y+=.5){if(!p&&!y)continue;let E=g.x+p,T=g.z+y,v=g.g+Math.hypot(p,y),b=Math.round(E*2)*200+Math.round(T*2);if((m.get(b)??1/0)<=v)continue;let x=o(g,{x:E,z:T},d);if(!x)continue;m.set(b,v);let S=Math.hypot(E-h.x,T-h.z);f.push({...x,g:v,f:v+S,from:g})}}return[]}return{clear:t,route:a,nearby:s,nearbyZone:n,line:c,step:r}}function Nh(i,e,t){return i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t}function zm({avatar:i,scene:e,shadow:t,floorHeight:n}){i.name="official_avatar_pink",i.traverse(c=>{c.isMesh&&(c.material.envMap=e.environment,c.material.envMapIntensity=c.material.name==="dz_socks"?.24:.34)}),e.add(i);let s=["L","R"].map((c,a)=>({sign:a?-1:1,hand:i.getObjectByName("hand_"+c),leg:i.getObjectByName("leg_"+c),sock:i.getObjectByName("socks_"+c)})),r=i.children.filter(c=>!/^(socks|leg|hand)_/.test(c.name));t(i,0,0,0,1.28,.94,.46);for(let c of s)c.contact=t(i,c.sign*.14,.002,0,.52,.61,1);let o=0;return(c,a,l,u)=>{if(i.visible=!u,(i.position.x!==c.x||i.position.z!==c.z)&&i.position.set(c.x,n(c.x,c.z,c.y),c.z),i.rotation.y=c.angle,u)return;o+=a*c.walk*4.5;let d=Math.min(1,c.walk/2.8),h=.024*d*Math.cos(o)**2;for(let f of r)f.position.y=h;for(let{sign:f,hand:m,leg:_,sock:g,contact:p}of s){let y=f*d*Math.sin(o),E=.075*d*Math.max(0,f*Math.cos(o));g.position.z=_.position.z=.104*y,g.position.y=_.position.y=E,p.position.y=.008,p.position.z=g.position.z,p.material.opacity=1-E*7,m.position.y=.64+h,m.rotation.z=-f*(.32+.028*Math.sin(l*2.5)),m.rotation.x=.47*y}}}var $1=new Float64Array(1),zT=new Int32Array($1.buffer);function Dh(i,e){if(e===Qu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===kr||e===Wo){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)r.push(c);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===kr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Gm(i){let e=new Map,t=new Map,n=i.clone();return Vm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),c=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=c.map(function(a){return t.get(a)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Vm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Vm(i.children[n],e.children[n],t)}var Tc=class extends ui{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Gh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new Ac(t,dt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ac(t,dt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new td(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Fi.extractUrlBase(e);o=Fi.resolveURL(l,this.path)}else o=Fi.extractUrlBase(e);this.manager.itemStart(e);let c=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},a=new Lr(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},c)}catch(u){c(u)}},n,c)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},c={},a=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===qm){try{o[dt.KHR_BINARY_GLTF]=new nd(e)}catch(d){s&&s(d);return}r=JSON.parse(o[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(a.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new cd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case dt.KHR_MATERIALS_UNLIT:o[d]=new kh;break;case dt.KHR_DRACO_MESH_COMPRESSION:o[d]=new id(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:o[d]=new sd;break;case dt.KHR_MESH_QUANTIZATION:o[d]=new rd;break;default:h.indexOf(d)>=0&&c[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(c),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function q1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Dt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Bh=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,a=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ke(16777215);a.color!==void 0&&u.setRGB(a.color[0],a.color[1],a.color[2],pn);let d=a.range!==void 0?a.range:0;switch(a.type){case"directional":l=new Ns(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ps(u),l.distance=d;break;case"spot":l=new No(u),l.distance=d,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,l.angle=a.spot.outerConeAngle,l.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return l.position.set(0,0,0),_i(l,a),a.intensity!==void 0&&(l.intensity=a.intensity),l.name=t.createUniqueName(a.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],c=(r.extensions&&r.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(a){return n._getNodeRef(t.cache,c,a)})}},kh=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return an}extendParams(e,t,n){let s=[];e.color=new Ke(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],pn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ot))}return Promise.all(s)}},zh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Gh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new tt(r,r)}return Promise.all(s)}},Vh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Hh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Wh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Xh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ke(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],pn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ot)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},$h=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},qh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ke().setRGB(r[0],r[1],r[2],pn),Promise.all(s)}},Yh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Zh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ke().setRGB(r[0],r[1],r[2],pn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ot)),Promise.all(s)}},Kh=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},jh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Jh=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Qh=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],c=s.images[o.source],a=n.textureLoader;if(c.uri){let l=n.options.manager.getHandler(c.uri);l!==null&&(a=l)}return n.loadTextureImage(e,o.source,a)}},ed=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],c=s.images[o.source],a=n.textureLoader;if(c.uri){let l=n.options.manager.getHandler(c.uri);l!==null&&(a=l)}return n.loadTextureImage(e,o.source,a)}},Ac=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(c){let a=s.byteOffset||0,l=s.byteLength||0,u=s.count,d=s.byteStride,h=new Uint8Array(c,a,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,h,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(f),u,d,h,s.mode,s.filter),f})})}else return null}},td=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Gn.TRIANGLES&&l.mode!==Gn.TRIANGLE_STRIP&&l.mode!==Gn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,c=[],a={};for(let l in o)c.push(this.parser.getDependency("accessor",o[l]).then(u=>(a[l]=u,a[l])));return c.length<1?null:(c.push(this.parser.createNodeMesh(e)),Promise.all(c).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],h=l[0].count,f=[];for(let m of d){let _=new Qe,g=new G,p=new yn,y=new G(1,1,1),E=new Es(m.geometry,m.material,h);for(let v=0;v<h;v++)a.TRANSLATION&&g.fromBufferAttribute(a.TRANSLATION,v),a.ROTATION&&p.fromBufferAttribute(a.ROTATION,v),a.SCALE&&y.fromBufferAttribute(a.SCALE,v),E.setMatrixAt(v,_.compose(g,p,y));let T=null;for(let v in a)if(v==="_COLOR_0"){let b=a[v];E.instanceColor=new Ii(b.array,b.itemSize,b.normalized)}else if(v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"){if(T===null){let x=E.geometry;T=new Qt,T.name=x.name;for(let S in x.attributes)T.setAttribute(S,x.attributes[S]);for(let S in x.morphAttributes)T.morphAttributes[S]=x.morphAttributes[S];x.index!==null&&T.setIndex(x.index),T.morphTargetsRelative=x.morphTargetsRelative;for(let S of x.groups)T.addGroup(S.start,S.count,S.materialIndex);x.boundingBox!==null&&(T.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(T.boundingSphere=x.boundingSphere.clone()),T.drawRange.start=x.drawRange.start,T.drawRange.count=x.drawRange.count,T.userData=Object.assign({},x.userData),E.geometry=T}let b=a[v];T.setAttribute(v,new Ii(b.array,b.itemSize,b.normalized))}Lt.prototype.copy.call(E,m),this.parser.assignFinalMaterial(E),f.push(E)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},qm="glTF",Qo=12,Hm={JSON:1313821514,BIN:5130562},nd=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Qo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==qm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Qo,r=new DataView(e,Qo),o=0;for(;o<s;){let c=r.getUint32(o,!0);o+=4;let a=r.getUint32(o,!0);if(o+=4,a===Hm.JSON){let l=new Uint8Array(e,Qo+o,c);this.content=n.decode(l)}else if(a===Hm.BIN){let l=Qo+o;this.body=e.slice(l,l+c)}o+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},id=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,c={},a={},l={};for(let u in o){let d=ad[u]||u.toLowerCase();c[d]=o[u]}for(let u in e.attributes){let d=ad[u]||u.toLowerCase();if(o[u]!==void 0){let h=n.accessors[e.attributes[u]],f=qr[h.componentType];l[d]=f.name,a[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){s.decodeDracoFile(u,function(f){for(let m in f.attributes){let _=f.attributes[m],g=a[m];g!==void 0&&(_.normalized=g)}d(f)},c,l,pn,h)})})}},sd=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},rd=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},Ec=class extends li{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=c*2,l=c*3,u=s-t,d=(n-t)/u,h=d*d,f=h*d,m=e*l,_=m-l,g=-2*f+3*h,p=f-h,y=1-g,E=p-h+d;for(let T=0;T!==c;T++){let v=o[_+T+c],b=o[_+T+a]*u,x=o[m+T+c],S=o[m+T]*u;r[T]=y*v+E*b+g*x+p*S}return r}},Y1=new yn,od=class extends Ec{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Y1.fromArray(r).normalize().toArray(r),r}},Gn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},qr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wm={9728:It,9729:Zt,9984:Fr,9985:El,9986:Fo,9987:di},Xm={33071:Dn,33648:xr,10497:Ki},Uh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ad={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},rs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Z1={CUBICSPLINE:void 0,LINEAR:Ss,STEP:Ms},Oh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function K1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Cs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Bn})),i.DefaultMaterial}function Hs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function _i(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function j1(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],c=[],a=[];for(let l=0,u=e.length;l<u;l++){let d=e[l];if(n){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;o.push(h)}if(s){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;c.push(h)}if(r){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;a.push(h)}}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(a)]).then(function(l){let u=l[0],d=l[1],h=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function J1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Q1(i){let e,t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Fh(t.attributes):e=i.indices+":"+Fh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Fh(i.targets[n]);return e}function Fh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ld(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function eb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var tb=new Qe,cd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new q1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let c=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(c)===!0;let a=c.match(/Version\/(\d+)/);s=n&&a?parseInt(a[1],10):-1,r=c.indexOf("Firefox")>-1,o=r?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Io(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Do(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Lr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let c={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Hs(r,c,s),_i(c,s),Promise.all(n._invokeAll(function(a){return a.afterRoot&&a.afterRoot(c)})).then(function(){for(let a of c.scenes)a.updateMatrixWorld();e(c)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let c=0,a=o.length;c<a;c++)e[o[c]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,c)=>{let a=this.associations.get(o);a!=null&&this.associations.set(c,a);for(let[l,u]of o.children.entries())r(u,c.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Fi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Uh[s.type],c=qr[s.componentType],a=s.normalized===!0,l=new c(s.count*o);return Promise.resolve(new Yt(l,o,a))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let c=o[0],a=Uh[s.type],l=qr[s.componentType],u=l.BYTES_PER_ELEMENT,d=u*a,h=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,_,g;if(f&&f!==d){let p=Math.floor(h/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,E=t.cache.get(y);E||(_=new l(c,p*f,s.count*f/u),E=new Ts(_,f/u),t.cache.add(y,E)),g=new ji(E,a,h%f/u,m)}else c===null?_=new l(s.count*a):_=new l(c,h,s.count*a),g=new Yt(_,a,m);if(s.sparse!==void 0){let p=Uh.SCALAR,y=qr[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,T=s.sparse.values.byteOffset||0,v=new y(o[1],E,s.sparse.count*p),b=new l(o[2],T,s.sparse.count*a);c!==null&&(g=new Yt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,S=v.length;x<S;x++){let I=v[x];if(g.setX(I,b[x*a]),a>=2&&g.setY(I,b[x*a+1]),a>=3&&g.setZ(I,b[x*a+2]),a>=4&&g.setW(I,b[x*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],c=this.textureLoader;if(o.uri){let a=n.manager.getHandler(o.uri);a!==null&&(c=a)}return this.loadTextureImage(e,r,c)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],c=r.images[t],a=(c.uri||c.bufferView)+":"+o.sampler;if(this.textureCache[a])return this.textureCache[a];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||c.name||"",u.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(u.name=c.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=Wm[h.magFilter]||Zt,u.minFilter=Wm[h.minFilter]||di,u.wrapS=Xm[h.wrapS]||Ki,u.wrapT=Xm[h.wrapT]||Ki,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==It&&u.minFilter!==Zt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[a]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],c=self.URL||self.webkitURL,a=o.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(f,m){t.parse(h,f,m)})});else{if(o.bufferView!==void 0)a=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return a=c.createObjectURL(f),a});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(a).then(function(h){return new Promise(function(f,m){let _=f;t.isImageBitmapLoader===!0&&(_=function(g){let p=new Ft(g);p.needsUpdate=!0,f(p)}),t.load(Fi.resolveURL(h,r.path),_,void 0,m)})})}let d=u.then(function(h){return l===!0&&c.revokeObjectURL(a),_i(h,o),h.userData.mimeType=o.mimeType||eb(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let c=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let a=r.associations.get(o);o=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(o,c),r.associations.set(o,a)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let c="PointsMaterial:"+n.uuid,a=this.cache.get(c);a||(a=new Ir,gn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,a.sizeAttenuation=!1,this.cache.add(c,a)),n=a}else if(e.isLine){let c="LineBasicMaterial:"+n.uuid,a=this.cache.get(c);a||(a=new Cr,gn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,this.cache.add(c,a)),n=a}if(s||r||o){let c="ClonedMaterial:"+n.uuid+":";s&&(c+="derivative-tangents:"),r&&(c+="vertex-colors:"),o&&(c+="flat-shading:");let a=this.cache.get(c);a||(a=n.clone(),r&&(a.vertexColors=!0),o&&(a.flatShading=!0),s&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(c,a),this.associations.set(a,this.associations.get(n))),n=a}e.material=n}getMaterialType(){return Cs}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,c={},a=r.extensions||{},l=[];if(a[dt.KHR_MATERIALS_UNLIT]){let d=s[dt.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(c,r,t))}else{let d=r.pbrMetallicRoughness||{};if(c.color=new Ke(1,1,1),c.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;c.color.setRGB(h[0],h[1],h[2],pn),c.opacity=h[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(c,"map",d.baseColorTexture,Ot)),c.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,c.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(c,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(c,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,c)})))}r.doubleSided===!0&&(c.side=ln);let u=r.alphaMode||Oh.OPAQUE;if(u===Oh.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,u===Oh.MASK&&(c.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==an&&(l.push(t.assignTexture(c,"normalMap",r.normalTexture)),c.normalScale=new tt(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;c.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==an&&(l.push(t.assignTexture(c,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==an){let d=r.emissiveFactor;c.emissive=new Ke().setRGB(d[0],d[1],d[2],pn)}return r.emissiveTexture!==void 0&&o!==an&&l.push(t.assignTexture(c,"emissiveMap",r.emissiveTexture,Ot)),Promise.all(l).then(function(){let d=new o(c);return r.name&&(d.name=r.name),_i(d,r),t.associations.set(d,{materials:e}),r.extensions&&Hs(s,d,r),d})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(c){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(a){return $m(a,c,t)})}let o=[];for(let c=0,a=e.length;c<a;c++){let l=e[c],u=Q1(l),d=s[u];if(d)o.push(d.promise);else{let h;l.extensions&&l.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=$m(new Qt,l,t),l.mode===Gn.TRIANGLE_STRIP?h=h.then(f=>Dh(f,Wo)):l.mode===Gn.TRIANGLE_FAN&&(h=h.then(f=>Dh(f,kr))),s[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,c=[];for(let a=0,l=o.length;a<l;a++){let u=o[a].material===void 0?K1(this.cache):this.getDependency("material",o[a].material);c.push(u)}return c.push(t.loadGeometries(o)),Promise.all(c).then(async function(a){let l=a.slice(0,a.length-1),u=a[a.length-1],d=[];for(let f=0,m=u.length;f<m;f++){let _=u[f],g=o[f],p,y=l[f];if(g.mode===Gn.TRIANGLES||g.mode===Gn.TRIANGLE_STRIP||g.mode===Gn.TRIANGLE_FAN||g.mode===void 0){let E=r.isSkinnedMesh===!0,T=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");E&&T===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=E&&T?new yo(_,y):new Nt(_,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===Gn.LINES)p=new bo(_,y);else if(g.mode===Gn.LINE_STRIP)p=new Rs(_,y);else if(g.mode===Gn.LINE_LOOP)p=new Mo(_,y);else if(g.mode===Gn.POINTS)p=new So(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&J1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),_i(p,r),g.extensions&&Hs(s,p,g),t.assignFinalMaterial(p),d.push(p)}for(let f=0,m=d.length;f<m;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&Hs(s,d[0],r),d[0];let h=new An;r.extensions&&Hs(s,h,r),t.associations.set(h,{meshes:e});for(let f=0,m=d.length;f<m;f++)h.add(d[f]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new qt(zi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ls(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),_i(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,c=[],a=[];for(let l=0,u=o.length;l<u;l++){let d=o[l];if(d){c.push(d);let h=new Qe;r!==null&&h.fromArray(r.array,l*16),a.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new vo(c,a)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],c=[],a=[],l=[],u=[];for(let d=0,h=s.channels.length;d<h;d++){let f=s.channels[d],m=s.samplers[f.sampler],_=f.target,g=_.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,y=s.parameters!==void 0?s.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),c.push(this.getDependency("accessor",p)),a.push(this.getDependency("accessor",y)),l.push(m),u.push(_))}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(a),Promise.all(l),Promise.all(u)]).then(function(d){let h=d[0],f=d[1],m=d[2],_=d[3],g=d[4],p=[];for(let E=0,T=h.length;E<T;E++){let v=h[E],b=f[E],x=m[E],S=_[E],I=g[E];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let A=n._createAnimationTracks(v,b,x,S,I);if(A)for(let L=0;L<A.length;L++)p.push(A[L])}let y=new Pr(r,void 0,p);return _i(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(c){if(c.isMesh)for(let a=0,l=s.weights.length;a<l;a++)c.morphTargetInfluences[a]=s.weights[a]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],c=s.children||[];for(let l=0,u=c.length;l<u;l++)o.push(n.getDependency("node",c[l]));let a=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),a]).then(function(l){let u=l[0],d=l[1],h=l[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,tb)});for(let f=0,m=d.length;f<m;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){let f=u.userData.pivot,m=d[0];u.pivot=new G().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",c=[],a=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return a&&c.push(a),r.camera!==void 0&&c.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){c.push(l)}),this.nodeCache[e]=Promise.all(c).then(function(l){let u;if(r.isBone===!0?u=new Rr:l.length>1?u=new An:l.length===1?u=l[0]:u=new Lt,u!==l[0])for(let d=0,h=l.length;d<h;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=o),_i(u,r),r.extensions&&Hs(n,u,r),r.matrix!==void 0){let d=new Qe;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new An;n.name&&(r.name=s.createUniqueName(n.name)),_i(r,n),n.extensions&&Hs(t,r,n);let o=n.nodes||[],c=[];for(let a=0,l=o.length;a<l;a++)c.push(s.getDependency("node",o[a]));return Promise.all(c).then(function(a){for(let u=0,d=a.length;u<d;u++){let h=a[u];h.parent!==null?r.add(Gm(h)):r.add(h)}let l=u=>{let d=new Map;for(let[h,f]of s.associations)(h instanceof gn||h instanceof Ft)&&d.set(h,f);return u.traverse(h=>{let f=s.associations.get(h);f!=null&&d.set(h,f)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],c=e.name?e.name:e.uuid,a=[];function l(f){f.morphTargetInfluences&&a.push(f.name?f.name:f.uuid)}rs[r.path]===rs.weights?(l(e),e.isGroup&&e.children.forEach(l)):a.push(c);let u;switch(rs[r.path]){case rs.weights:u=Di;break;case rs.rotation:u=ci;break;case rs.translation:case rs.scale:u=Oi;break;default:switch(n.itemSize){case 1:u=Di;break;case 2:case 3:default:u=Oi;break}break}let d=s.interpolation!==void 0?Z1[s.interpolation]:Ss,h=this._getArrayFromAccessor(n);for(let f=0,m=a.length;f<m;f++){let _=new u(a[f]+"."+rs[r.path],t.array,h,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ld(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ci?od:Ec;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function nb(i,e,t){let n=e.attributes,s=new En;if(n.POSITION!==void 0){let c=t.json.accessors[n.POSITION],a=c.min,l=c.max;if(a!==void 0&&l!==void 0){if(s.set(new G(a[0],a[1],a[2]),new G(l[0],l[1],l[2])),c.normalized){let u=ld(qr[c.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let c=new G,a=new G;for(let l=0,u=r.length;l<u;l++){let d=r[l];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],f=h.min,m=h.max;if(f!==void 0&&m!==void 0){if(a.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),a.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),a.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),h.normalized){let _=ld(qr[h.componentType]);a.multiplyScalar(_)}c.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(c)}i.boundingBox=s;let o=new vn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function $m(i,e,t){let n=e.attributes,s=[];function r(o,c){return t.getDependency("accessor",o).then(function(a){i.setAttribute(c,a)})}for(let o in n){let c=ad[o]||o.toLowerCase();c in i.attributes||s.push(r(n[o],c))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(c){i.setIndex(c)});s.push(o)}return ht.workingColorSpace!==pn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),_i(i,e),nb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?j1(i,e.targets,t):i})}var ea=class i extends Nt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new Ke(t.color):new Ke(8355711),r=t.textureWidth||512,o=t.textureHeight||512,c=t.clipBias||0,a=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new fn,d=new G,h=new G,f=new G,m=new Qe,_=new G(0,0,-1),g=new _t,p=new G,y=new G,E=new _t,T=new Qe,v=new mn(r,o,{samples:l,type:Rn}),b=new Fn({name:a.name!==void 0?a.name:"unspecified",uniforms:fc.clone(a.uniforms),fragmentShader:a.fragmentShader,vertexShader:a.vertexShader});b.uniforms.tDiffuse.value=v.texture,b.uniforms.color.value=s,b.uniforms.textureMatrix.value=T,this.material=b,this.onBeforeRender=function(x,S,I){let A=this.getReflectionCamera(I);if(h.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(I.matrixWorld),m.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),p.subVectors(h,f),p.dot(d)>0===!0&&this.forceUpdate===!1)return;p.reflect(d).negate(),p.add(h),m.extractRotation(I.matrixWorld),_.set(0,0,-1),_.applyMatrix4(m),_.add(f),y.subVectors(h,_),y.reflect(d).negate(),y.add(h),A.position.copy(p),A.up.set(0,1,0),A.up.applyMatrix4(m),A.up.reflect(d),A.lookAt(y),A.far=I.far,A.updateMatrixWorld(),A.projectionMatrix.copy(I.projectionMatrix),A.projectionMatrix.elements[8]*=-1,A.projectionMatrix.elements[12]*=-1,T.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),T.multiply(A.projectionMatrix),T.multiply(A.matrixWorldInverse),T.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(d,h),u.applyMatrix4(A.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let O=A.projectionMatrix;A.isOrthographicCamera?(E.x=(Math.sign(g.x)+O.elements[8])/O.elements[0],E.y=(Math.sign(g.y)+O.elements[9])/O.elements[5],E.z=-I.far,E.w=1):(E.x=(Math.sign(g.x)+O.elements[8])/O.elements[0],E.y=(Math.sign(g.y)+O.elements[9])/O.elements[5],E.z=-1,E.w=(1+O.elements[10])/O.elements[14]),g.multiplyScalar(2/g.dot(E)),O.elements[2]=g.x,O.elements[6]=g.y,A.isOrthographicCamera?(O.elements[10]=g.z-c,O.elements[14]=g.w-1):(O.elements[10]=g.z+1-c,O.elements[14]=g.w),n.visible=!1;let N=x.getRenderTarget(),z=x.xr.enabled,K=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(v),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(S,A),x.xr.enabled=z,x.shadowMap.autoUpdate=K,x.setRenderTarget(N);let q=I.viewport;q!==void 0&&x.state.viewport(q),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return v},this.dispose=()=>{super.dispose(),v.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let S=this._reflectionCameras.get(x);return S===void 0&&(S=x.clone(),this._reflectionCameras.set(x,S)),S}}};ea.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var ib=["1st","2nd","3rd"],ta=[[0,0,3.12,8,0],[.72,0,2.91,6.45,0],[1.32,3.06,2.14,2.8,0],[2.04,3.06,2.14,2.8,0],[2.8,-3.06,2.3,2.86,0],[3.53,-3.06,2.3,2.86,0],[4.15,0,3.02,3.32,0],[4.84,0,3.02,3.32,0],[5.32,0,2.91,6.66,0],[5.54,0,2.91,6.66,0],[gs,0,2.91,7.41,377]],ud=(i,e,t)=>zi.smoothstep(i,e,t);function Ym({model:i,scene:e,camera:t,paint:n,plane:s,shadow:r,glint:o,state:c}){let a=jo(i,wc);a.name="podium_top3",e.add(a);let{unit:l,stepLift:u,offset:d}=Qn.podium_top3,h=d[2];r(a,0,0,0,12*l,4.6*l,1);let f=n(1024,512,E=>{E.scale(1,.5);for(let T of[447,469,482])E.beginPath(),E.arc(512,512,T,0,Math.PI*2),E.strokeStyle=T===469?"#fffde7":"#e29748",E.lineWidth=T===469?7:2,E.shadowColor="#ffae39",E.shadowBlur=18,E.stroke()});s(a,f,10.95*l,4.7*l,0,.015,.1).rotation.x=-Math.PI/2;function m(E,T){return n(1024,186,(v,b,x)=>{let S=[["#fff8b1","#ffc458","#a54510"],["#fff","#f1dcee","#936492"],["#fff1cb","#ffa484","#ad434b"]][E],I=v.createLinearGradient(0,0,0,x);for(let[A,L]of[1,0,1,2].entries())I.addColorStop(A/3,S[L]);v.fillStyle=I,v.beginPath(),v.roundRect(6,6,b-12,x-12,80),v.fill(),v.lineWidth=10,v.strokeStyle=S[2],v.stroke(),v.fillStyle=E?"#71334a":"#772c23",v.textBaseline="middle",v.textAlign="center",v.font="bold 100px Arial,Microsoft YaHei",v.fillText(ib[E]+" \xB7 "+T,b/2,x*.53,680);for(let A of[-1,1]){v.save(),v.translate(b/2+A*354,92),v.scale(A,1),v.fillStyle=S[2],v.strokeStyle=S[2],v.lineWidth=5,v.beginPath(),v.moveTo(-4,56),v.quadraticCurveTo(85,53,96,-49),v.stroke();for(let L=0;L<6;L++){let O=L/6,N=174*O-74*O*O,z=56-6*O-99*O*O;v.save(),v.translate(N,z),v.rotate(-O*1.5);for(let K of[-1,1])v.beginPath(),v.ellipse(12,K*11,6.5,16,K*-.73,0,7),v.fill();v.restore()}v.font="bold 56px Arial",v.fillText("\u2605",20,-16),v.restore()}})}let _=[[0,3,1.62,4.05],[-3.06,2.4,1.23,2.62],[3.06,2.4,1.08,1.16]].map(([E,T,v,b],x)=>{E*=l,T*=l,v=(v+u)*l;let S=v+T/2,I=s(a,null,T,T,E,S,.262*l-h,{transparent:!1,depthWrite:!0}),A=n(768,768,N=>{let z=N.createRadialGradient(384,380,40,384,380,539);z.addColorStop(0,"#fffefa"),z.addColorStop(1,"#ffcdc1"),N.fillStyle=z,N.fillRect(0,0,768,768),N.strokeStyle="#d79757",N.lineWidth=5,N.strokeRect(23,23,722,722),N.textAlign="center",N.font="bold 131px Georgia",N.fillStyle="#bf7435",N.fillText("\u2726  "+(x+1)+"  \u2726",384,246),N.font="bold 300px Georgia",N.fillText("?",384,579)}),L=s(a,A,T,T,E,S,.265*l-h,{transparent:!1,depthWrite:!0}),O=s(a,null,T*.88,T*.16,E,v-.039*l,.605*l-h,{alphaTest:.15});O.renderOrder=4;for(let N of[-1,1])o(a,E+N*(T*.5+.1*l),S+T*.5-.085*l,.35*l-h,.42*l);return{board:I,label:O,cover:L,start:b,i:x}}),g=0;async function p(E){var x,S;let T=++g,v=new Set(E.flatMap(I=>I.board.layers.map(A=>A.id))),b=new Map(await Promise.all([...v].map(async I=>[I,await Zr(I,!0)])));if(T===g)for(let{board:I,label:A,i:L}of _){let O=E[L];(x=I.material.map)==null||x.dispose(),I.material.map=n(1080,1080,(N,z,K)=>Od(N,z,K,O.board,b)),(S=A.material.map)==null||S.dispose(),A.material.map=m(L,O.name),I.material.needsUpdate=A.material.needsUpdate=!0}}function y(E=gs,T=!1){let v=ta.findIndex(I=>I[0]>=E),b=ta[v<0?ta.length-1:Math.max(1,v)],x=ta[ta.indexOf(b)-1],S=ud(E,x[0],b[0]);if(T){let[I,A,L,O,N]=x.map((K,q)=>zi.lerp(K,b[q],S)),z=a.localToWorld(new G(A*l,(L+u)*l,0));t.position.copy(a.localToWorld(new G(A*l,z.y+.14*l,O*l))),t.setViewOffset(1920,1080,N,0,1920,1080),t.lookAt(z),t.updateMatrixWorld()}for(let{board:I,label:A,cover:L,start:O}of _){let N=ud(E,O,O+.39);L.visible=N<.5,I.visible=!L.visible;let z=Math.PI*N;L.rotation.y=z,I.rotation.y=z-Math.PI,I.position.z=L.position.z=.267*l-h+Math.sin(z)*I.geometry.parameters.width*.502,A.visible=N>.57,A.scale.setScalar(ud(E,O+.21,O+.47))}}return y(),{frame:a,displays:_,present:y,displayChampion:p,board:_[0].board}}var hd=globalThis.SR_PACK;async function sb(i,e){if(!hd)return(await i.loadAsync("assets/models/"+e+".glb")).scene;let t=Uint8Array.fromBase64?Uint8Array.fromBase64(hd.models[e]):new Uint8Array(await(await fetch("data:application/octet-stream;base64,"+hd.models[e])).arrayBuffer()),n=new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"));return(await i.parseAsync(await new Response(n).arrayBuffer(),"")).scene}function rb(i){let e=i.clone();for(let t of[...e.children]){let n=t.geometry;if(n.boundingBox.max.y<=Ko+1e-5)continue;if(n.boundingBox.min.y>=Ko){t.removeFromParent();continue}let s=n.toNonIndexed(),r=[],o=s.attributes.position;for(let a=0;a<o.count;a+=3)Math.max(o.getY(a),o.getY(a+1),o.getY(a+2))<Ko-1e-5&&r.push(a,a+1,a+2);let c=new Qt;for(let[a,l]of Object.entries(s.attributes)){let u=new Float32Array(r.length*l.itemSize);r.forEach((d,h)=>{let f=d*l.itemSize;u.set(l.array.subarray(f,f+l.itemSize),h*l.itemSize)}),c.setAttribute(a,new Yt(u,l.itemSize))}t.geometry=c,s.dispose()}return e}async function Zm(i,e){performance.mark("showroom");let t=new Tc,n={},s=Um,r=Promise.all([...s.map(async W=>n[W]=await sb(t,W)),...Object.values(e.store.stock.shelves).flat().map(W=>Zr(W))]),o=362;function c(){return o=o*16807%2147483647,o/2147483647}function a(W,ue,ve){let Z=document.createElement("canvas");Z.width=W,Z.height=ue;let te=Z.getContext("2d");ve(te,W,ue);let de=new To(Z);return de.colorSpace=Ot,de.anisotropy=8,de}function l(W){let[ue,ve]=$r.environment.resolution,Z=new Float32Array(ue*ve*4);for(let X=0;X<ve;X++)for(let R=0;R<ue;R++){let _e=R/ue,fe=X/ve,Ie=.16+.31*Math.abs(fe-.5);fe>.53&&(Ie=.89),fe>.44&&fe<.5&&(Ie=.018),fe>.54&&fe<.85&&_e*7%1<.32&&(Ie=3.6),fe>.22&&fe<.48&&_e*11%1<.23&&(Ie=1.45),(fe>.68&&fe<.69||fe>.41&&fe<.42||_e*6%1<.025)&&(Ie=5);let se=Math.sin(_e*19);Z.set([Ie*(1+.21*se),Ie*.91,Ie*(1-.23*se),1],4*(X*ue+R))}let te=new Qi(Z,ue,ve,Sn,tn);te.mapping=Bs,te.needsUpdate=!0;let de=new Gr(W),P=de.fromEquirectangular(te).texture;return te.dispose(),de.dispose(),P}performance.mark("models-start");let u=new _c({antialias:!0,powerPreference:"high-performance"});u.setSize(1920,1080),i.prepend(u.domElement);let d=new _o,h=new qt(66,16/9,.04,125);d.background=new Ke($r.background),d.environment=l(u),d.environmentIntensity=$r.environment.intensity,performance.mark("lights");let{hemisphere:f,point:m,emissive:_}=$r;d.add(new Po(f.sky,f.ground,f.intensity));for(let{color:W,intensity:ue,position:ve,target:Z}of $r.directional){let te=new Ns(W,ue);te.position.fromArray(ve),te.target.position.fromArray(Z),d.add(te,te.target)}let g=a(256,256,W=>{let ue=W.createRadialGradient(128,128,0,128,128,128);ue.addColorStop(0,"#67344aa8"),ue.addColorStop(.6,"#71304875"),ue.addColorStop(1,"#a1435900"),W.fillStyle=ue,W.fillRect(0,0,256,256)});function p(W,ue,ve,Z,te,de,P,X={}){let R=new Nt(new Li(ve,Z),new an({map:ue,transparent:!0,side:Bn,depthWrite:!1,...X}));return R.position.set(te,de,P),W.add(R),R}function y(W,ue,ve,Z,te,de,P=.56){let X=p(W,g,te,de,ue,ve+.006,Z,{opacity:P});return X.rotation.x=-Math.PI/2,X.renderOrder=2,X}let E=a(256,256,W=>{let ue=W.createRadialGradient(128,128,0,128,128,128);ue.addColorStop(0,"#fff7f3"),ue.addColorStop(.23,"#ffd4dfbb"),ue.addColorStop(1,"#ff9abb00"),W.fillStyle=ue,W.fillRect(0,0,256,256)}),T=a(256,256,W=>{W.globalAlpha=.12,W.drawImage(E.image,0,0),W.globalAlpha=1,W.fillStyle="white",W.beginPath(),W.moveTo(128,0);for(let[ue,ve]of[[256,128],[128,256],[0,128],[128,0]])W.quadraticCurveTo(128,128,ue,ve);W.fill(),W.beginPath(),W.moveTo(128,0),W.bezierCurveTo(136,114,142,120,246,128),W.bezierCurveTo(142,136,136,142,128,256),W.bezierCurveTo(120,142,114,136,10,128),W.bezierCurveTo(114,120,120,114,128,0),W.fill()});function v(W,ue,ve,Z,te){let de=new Er(new As({map:T,depthWrite:!1,blending:Os}));de.position.set(ue,ve,Z),de.scale.setScalar(te*.8),de.renderOrder=10,W.add(de)}function b(W,ue,ve,Z){let te=W.createLinearGradient(0,ue,0,ue+ve);return Z.forEach((de,P)=>te.addColorStop(P/(Z.length-1),de)),te}function x(W,ue,ve,Z,te,de,P){W.save(),W.translate(ue,ve),W.scale(Z,te);let X=W.createRadialGradient(0,0,0,0,0,1);X.addColorStop(0,de),X.addColorStop(1,de+"00"),W.globalAlpha=P,W.fillStyle=X,W.fillRect(-1,-1,2,2),W.restore()}let S=new Map;function I(W,ue){return S.has(W)||S.set(W,ue()),S.get(W)}let A=(W,ue)=>ue?A(ue,W%ue):W,L=(W,ue,ve,Z)=>JSON.stringify([W,ue,ve,Z]);function O(W,ue,ve,Z){let te=Math.round(ue*1e3),de=Math.round(ve*1e3),P=A(te,de),X=Math.ceil((ue>3?1024:512)*P/te);return I(L(W,ue,ve,Z),()=>a(te/P*X,de/P*X,(R,_e,fe)=>{if(R.textAlign="center",R.textBaseline="middle",Z==="price"){R.fillStyle="#963656",R.font="1000 "+fe*.536+"px Arial",R.fillText(W,_e*.613,fe*.378),R.save(),R.translate(_e*.228,fe*.33),R.scale(fe*.19,fe*.19);let C=R.createRadialGradient(.34,-.45,.04,0,0,1);["#fffef5","#ffdfa2","#db994e","#9a501e","#ffda8a"].forEach((M,H)=>C.addColorStop([0,.4,.72,.91,1][H],M)),R.fillStyle=C,R.beginPath(),R.arc(0,0,1,0,2*Math.PI),R.fill(),R.restore(),R.fillStyle="#ce6f50",R.font="900 "+fe*.177+"px Arial, Microsoft YaHei",R.fillText("\u9650\u65F6\u5178\u85CF / LIMITED",_e*.5,fe*.826);return}let Ie=Z==="brand",se=Z==="title",gt=C=>(Ie?"italic 1000 ":se?"900 ":"bold ")+C+"px "+(Ie?"Arial Black, ":"")+"Arial, Microsoft YaHei",ze=fe*.8;R.font=gt(ze);let Ve=ze*Math.min(1,_e*.917/R.measureText(W).width);if(R.font=gt(Ve),R.translate(_e/2,fe*.532),Ie||se){let C=b(R,-fe*.312,fe*.627,Ie?["#bd4976","#ffc7d5","#ffc3d2","#af305c","#e7578c","#ffb6ce"]:["#98421a","#e79876","#e67972","#8e3348","#ca583e","#edaa6e"]);R.lineJoin="round",R.lineWidth=fe*.079,R.strokeStyle="#fffaf4",R.shadowColor="#7f2449",R.shadowOffsetY=fe*.06,R.shadowBlur=fe*.064,R.strokeText(W,0,0),R.shadowColor="transparent",R.fillStyle=Ie?"#882948":"#994637",R.fillText(W,0,fe*.034),R.fillStyle=C}else R.fillStyle=Z==="white"?"#fffbee":"#91395a",Z==="white"&&(R.shadowColor="#aa4c5a",R.shadowBlur=9,R.shadowOffsetY=6);R.fillText(W,0,0)}))}function N(W,ue){return I("card"+W,()=>a(256,256,ve=>{let[Z,te,de,P]=e.catalog.items.get(W).thumbBounds??[0,0,256,256];ve.beginPath(),ve.roundRect(1,1,254,254,16),ve.fillStyle=b(ve,0,256,["#fff9fa","#ffe3ed","#ffc6da"]),ve.fill(),ve.strokeStyle="#d37e99",ve.lineWidth=4,ve.stroke(),ve.fillStyle="#b9527a",ve.textAlign="center",ve.font="bold 17px Arial",ve.fillText("\u2726   S U G A R   \u2726",128,27);let X=196/Math.max(de,P);ve.drawImage(ue,Z,te,de,P,128-de*X/2,139-P*X/2,de*X,P*X)}))}let z={};for(let W of["ceiling","wall","niche","tuft","rug","hall","vip"]){let ue=W==="hall"||W==="vip",ve=ue?W==="vip"?1024:2048:1024;z[W]=a(ve,ve,(Z,te,de)=>{if(ue){let P=W==="vip";Z.fillStyle=P?"#f5dcc7":"#eacfd7",Z.fillRect(0,0,te,de),x(Z,te*.5,de*.5,te*.54,de*.65,"#fffcf5",.84);for(let X=0;X<(P?200:36e3);X++){let R=c()*te,_e=c()*de,fe=.7+6.2*c()**4;Z.fillStyle=["#b59fbb","#bc7c5b","#f3a5ac","#fff","#fff7ed","#dfb16a","#a2647c"][X%7],Z.globalAlpha=.28+c()*.58,Z.beginPath();for(let Ie=0;Ie<5;Ie++){let se=Ie*1.257;Z.lineTo(R+fe*Math.cos(se)*c(),_e+1.39*fe*Math.sin(se)*c())}Z.fill()}if(Z.globalAlpha=1,P){for(let X=0;X<340;X++){let R=te*c(),_e=de*c();Z.beginPath(),Z.moveTo(R,_e);for(let fe=0;fe<93;fe++)R+=c()*6-1,_e+=c()*10-2,Z.lineTo(R,_e);Z.strokeStyle=X%2?"#9958411c":"#ffffff62",Z.lineWidth=c()*4,Z.stroke()}Z.translate(te/2,de/2),Z.scale(te/15.6,de/11.5),Z.rotate(.7854);for(let X=-10;X<=10;X++)for(let R=-10;R<=10;R++)Z.lineWidth=.009,Z.strokeStyle="#d09b66",Z.strokeRect(X,R,1,1),Z.fillStyle="#c88d59",Z.fillRect(X-.05,R-.05,.1,.1),(X+R)%2===0&&(Z.fillStyle="#fffcf662",Z.fillRect(X,R,1,1))}else{Z.translate(te/2,de/2),Z.scale(te/un.hall.width,de/un.hall.depth);for(let X of[4.83,4.88,5.04])Z.beginPath(),Z.ellipse(0,0,X*1.966,X*1.04,0,0,6.29),Z.lineWidth=X===4.88?.021:.011,Z.strokeStyle="#cc8f6ca1",Z.stroke();for(let X of[-6.7,0,6.7]){Z.save(),Z.translate(0,X);let R=X?.36:1.01;for(let _e of[.94,1.03])Z.beginPath(),Z.arc(0,0,R*_e,0,Math.PI*2),Z.lineWidth=.018,Z.stroke();Z.beginPath();for(let _e=0;_e<16;_e++){let fe=R*(_e%2?.165:_e%4?.48:1.24),Ie=_e*Math.PI/8;Z.lineTo(Math.cos(Ie)*fe,Math.sin(Ie)*fe)}Z.fillStyle="#c4956f",Z.fill(),Z.restore()}for(let X=0;X<16;X++){let R=X*Math.PI/8;Z.save(),Z.translate(9.91*Math.cos(R),5.24*Math.sin(R)),Z.rotate(-R),Z.beginPath();for(let _e=0;_e<8;_e++){let fe=_e%2?.037:.152;Z.lineTo(fe*Math.cos(_e*.7854),fe*Math.sin(_e*.7854))}Z.fillStyle="#c4956f",Z.fill(),Z.restore()}}return}if(W==="wall"||W==="niche"){Z.fillStyle=b(Z,0,de,W==="wall"?["#e99fad","#fff3ee","#f2cad4","#daa4bc","#ffd8dc","#dea7bd","#b0758e"]:["#ffd6ca","#ffdfd1","#ffc0cb","#d996ae","#f3b3c3","#9c627b"]),Z.fillRect(0,0,te,de);let P=W==="wall"?6:1;for(let X=0;X<P;X++)x(Z,(X+.5)*te/P,de*.289,.61*te/P,de*.49,"#fffdf9",.68),x(Z,(X+.5)*te/P,de*.946,.71*te/P,de*.42,"#ffebdd",.65);P===1&&x(Z,te/2,de*.57,te*.454,de*.53,"#fff6ef",.82)}else if(W==="ceiling"){Z.fillStyle="#dba7b0",Z.fillRect(0,0,te,de),x(Z,512,512,642,605,"#fff6f1",1);for(let[P,X]of[[365,381],[290,295],[241,232],[178,174]])Z.strokeStyle="#fff9ec",Z.lineWidth=8,Z.shadowColor="#ffefd5",Z.shadowBlur=56,Z.beginPath(),Z.ellipse(512,512,P,X,0,0,Math.PI*2),Z.stroke()}else if(Z.fillStyle=b(Z,0,de,W==="tuft"?["#84324a","#de8597","#edb0b0","#ad4c69"]:["#c87984","#f6bdb8","#e98fa2","#fdccbf","#cc7281"]),Z.fillRect(0,0,te,de),W==="tuft"){Z.save(),Z.translate(512,512),Z.rotate(.7854);for(let P=-10;P<10;P++)for(let X=-10;X<10;X++){let R=P*92,_e=X*92;x(Z,R+46,_e+46,58,58,"#ffe3c6",.36),Z.strokeStyle="#66334244",Z.lineWidth=2,Z.strokeRect(R,_e,92,92),Z.fillStyle="#ffdfb6",Z.beginPath(),Z.arc(R,_e,5,0,7),Z.fill()}Z.restore()}else for(let P=0;P<36e4;P++)Z.fillStyle=P%2?"#fffaf01a":"#5f26351a",Z.fillRect(c()*te,c()*de,1.6,1.6)})}let K,q=[];function Y(W,ue,ve){let Z=W.geometry.clone();ue&&Z.translate(0,-.21,0).rotateX(Math.PI/2);let te=new ea(Z,{textureWidth:ue?1024:384,textureHeight:ue?576:256,color:ue?8553090:12037300,clipBias:12e-5,multisample:0});if(ue){te.rotation.x=-Math.PI/2,te.position.y=.211;let _e=te.material;_e.uniforms.stone={value:z[ve]},_e.vertexShader=`varying vec2 tile;
`+_e.vertexShader.replace("vUv =","tile=uv; vUv ="),_e.fragmentShader=`uniform sampler2D stone; varying vec2 tile;
`+_e.fragmentShader.replace("gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );",`
 vec2 p=vUv.xy/vUv.w;
 vec3 f=texture2D(stone,tile).rgb;
 vec3 v=base.rgb*0.24;
 for(int j=0;j<8;j++){
 float d=float(j)*0.785;
 v+=texture2D(tDiffuse,p+vec2(cos(d)*.00083,sin(d)*.00182)).rgb*.095;
 }
 gl_FragColor=vec4(mix(f,v,0.258),1.);
 `)}else te.position.z=.012;let de=te.onBeforeRender,P=new Qe,X=new Qe,R=-1/0;te.onBeforeRender=function(..._e){if(_e[2]!==h)return;let fe=performance.now();if(fe-R<100&&e.phase!=="podium"&&h.matrixWorld.equals(P)&&h.projectionMatrix.equals(X))return;R=fe,P.copy(h.matrixWorld),X.copy(h.projectionMatrix);let Ie=q.filter(se=>se.visible);Ie.forEach(se=>se.visible=!1),de.apply(this,_e),Ie.forEach(se=>se.visible=!0)},q.push(te),W.parent.add(te),te.userData.zone=ue?ve:"mirror"}function oe(W,ue,ve,Z){let te=W.material=W.material.clone(),de=te.name,P=de==="floor"||de==="marble",X=(Jn[ue]||Qn[ue]).size;if(de==="mirror"){Y(W,!1);return}if(P||["wall","niche","tuft","ceiling","rug"].includes(de)){let R=W.geometry.attributes.position,_e=[],fe=P||["ceiling","rug"].includes(de);if(ue==="vipFloor"||ue==="vipCeiling"){for(let se=0;se<R.count;se++)R.setX(se,Math.sign(R.getX(se))*X[0]/2);R.needsUpdate=!0,W.geometry.computeBoundingBox(),W.geometry.computeBoundingSphere()}for(let se=0;se<R.count;se++){let gt=R.getX(se),ze=R.getY(se),Ve=R.getZ(se);_e.push(gt/X[0]+.5,fe?.5-Ve/X[2]:ze/X[1])}W.geometry.setAttribute("uv",new Ht(_e,2));let Ie=P?de==="floor"?"hall":"vip":de;W.material=new an({map:z[Ie]}),P&&Y(W,!0,Ie);return}de===_.material&&(te.emissive.set(_.color),te.emissiveIntensity=_.intensity),te.metalness>.5?(te.envMap=d.environment,te.envMapIntensity=.71,te.roughness=de==="silver"?.062:.127,de==="rose"&&te.color.set("#e7a07b")):(te.envMap=d.environment,te.envMapIntensity=.192),ve&&(te.color.set(ve),te.roughness=.122),de==="crystal"&&(te.metalness=.78,te.roughness=.07,te.envMapIntensity=.84,te.emissive.set("#886353"),te.flatShading=!0),["glass","ice","lilac"].includes(de)&&(te.color.set({glass:"#ff70ae",ice:"#56dfdc",lilac:"#a77df7"}[de]),te.transparent=!0,te.opacity=Qn[ue]?.15:.405,te.depthWrite=!1,te.roughness=.089,te.metalness=.18,te.side=ln,W.renderOrder=5,te.onBeforeCompile=R=>{R.fragmentShader=R.fragmentShader.replace("#include <opaque_fragment>",`
 float rim=pow(1.0-abs(dot(normal,normalize(vViewPosition))),2.4);
 diffuseColor.a+=rim*.47;
 outgoingLight+=rim*vec3(.96,.85,.97);
 #include <opaque_fragment>
 `)})}performance.mark("walls"),await r,performance.mark("models");let $=rb(n.island),ie=W=>Gt.includes(W)?W:W==="exclusive"?"paid_corner":W.startsWith("vip")?"vip_lounge":null,F=[],ee=[],xe=un.groups.find(W=>W.id==="paid_corner").content.filter(W=>W.model==="@art").map(W=>W.x),V,me;for(let W of un.groups){let ue=ie(W.id),ve=0,Z=[],te=jo(new An,W);d.add(te),te.name=W.id;for(let de of W.content){let{model:P,x:X,y:R,z:_e,scale:fe,yaw:Ie,align:se,text:gt,w:ze,h:Ve,style:C,tint:M}=de,H=Ie*Gi;if(P==="@ao"){y(te,X,R,_e,...fe,1.03);continue}if(P==="@spark"){v(te,X,R,_e,fe);continue}if(P==="@text"){let re=W.id==="paid_corner"?xe.indexOf(X):-1,Te=re>=0&&(C==="price"||C==="white"&&!gt.startsWith("N \xB0")),Me=p(te,O(Te?"\u2014":gt,ze,Ve,C),ze,Ve,X,R,_e);if(Me.name="@text",Te&&ee.push({p:Me,w:ze,h:Ve,style:C,i:re}),Me.rotation.y=H,Me.renderOrder=7,gt==="08 : 12"&&(K=Me),["brand","title","white"].includes(C)){let ce=p(te,E,ze*1.27,Ve*2.75,X,R,_e-.007,{opacity:.23,blending:Os});ce.rotation.y=H,ce.renderOrder=3}continue}if(P==="@art"){let re=p(te,g,fe,fe,X,R,_e,{alphaTest:.27,depthWrite:!0,transparent:!1,side:ln}),Te=ve++,Me={p:re,x:X,station:de.station||ue,i:Te,y:R,s:fe,align:se,rail:de.rail,maxWidth:de.maxWidth,wall:de.wallIndex,hangers:Z.splice(0),copies:[],cards:[]};F.push(Me);let ce=(le,be,Ge)=>{let D=le.clone();return D.position.z=Ge,D.rotation.y=be===1?0:Math.PI,te.add(D),D};if(Me.rail&&Me.copies.push(ce(re,-1,-_e)),Me.rail||se==="card"){let le=(Te<3?-1:1)*(Me.rail?.936:1.075)+(Te%3-1)*(Me.rail?.516:.602);for(let be of[1,-1]){let Ge=Me.rail?.45:fe,D=be*(Me.rail?.49:_e),he=Me.rail?p(te,g,Ge,Ge,le,.767,D,{alphaTest:.27,transparent:!1,depthWrite:!0,side:ln}):be===1?re:ce(re,be,D);he.rotation.set(-be*.23,be===1?0:Math.PI,(Te%3-1)*.078,"YXZ"),Me.cards.push(he)}}if(se!=="card"){let le=p(te,g,fe,fe,X+.025,R-.046,_e-.075,{color:7876676,opacity:.18});le.renderOrder=2,Me.q=le,se==="bottom"&&(Me.contact=y(te,X,R,_e,fe,.35,.82))}continue}let pe=jo((de.baseOnly?$:n[P]).clone(),de);if(de.postHeight&&(pe.getObjectByName("rose").scale.y=de.postHeight/(Jn[P].size[1]*fe[1])),pe.name=P,te.add(pe),P==="hanger"&&Z.push(pe),P==="rope"&&(V=pe),P==="carpet"&&(me=pe.getObjectByName("rug")),pe.traverse(re=>{re.isMesh&&oe(re,P,M,fe)}),P==="cloud"&&(y(te,0,R+.016,_e,6.08,2.6,1),y(te,0,R+.019,_e+.2,5.4,2.2,1)),(P==="column"||P==="gift")&&y(te,X,R,_e,1.45,1.45,.66),P==="spot"||P==="jewel"){let re=new Er(new As({map:E,depthWrite:!1,opacity:.36,blending:Os}));re.scale.setScalar(P==="spot"?1.01:fe*3),re.position.set(X,R-.06,_e+.104),te.add(re)}}}performance.mark("displays"),n.podium_top3.traverse(W=>{W.isMesh&&oe(W,"podium_top3")});let B=Ym({model:n.podium_top3,scene:d,camera:h,paint:a,plane:p,shadow:y,glint:v,state:e}),{frame:U}=B;for(let W of d.children.filter(ue=>ue.isGroup&&ue!==U)){if(W.name==="access")continue;let ue=new Map;W.traverse(Z=>{if(!Z.isMesh||["hanger","chandelier","medallion"].includes(Z.parent.name)||!Z.material.isMeshStandardMaterial||Z.material.transparent||Z.material.name==="mirror")return;let te=Z.geometry.uuid+Z.material.color.getHex();ue.has(te)||ue.set(te,[]),ue.get(te).push(Z)}),W.updateWorldMatrix(!0,!0);let ve=W.matrixWorld.clone().invert();for(let Z of ue.values()){if(Z.length<2)continue;let te=new Es(Z[0].geometry,Z[0].material,Z.length);Z.forEach((de,P)=>{te.setMatrixAt(P,new Qe().multiplyMatrices(ve,de.matrixWorld)),de.removeFromParent()}),W.add(te)}}let J="",ge=new Map;function Ae(){var te;let W=e.store.stock.shelves,ue=e.player.vip+Gt.map(de=>W[de].join(",")).join("|");if(ue===J)return;J=ue;let ve=[],Z=new Set(Object.values(W).flat());for(let[de,P]of ge)if(!Z.has(de)){ge.delete(de),P.dispose();for(let X of["silhouette","card"])(te=S.get(X+de))==null||te.dispose(),S.delete(X+de)}for(let de of new Set(ee.map(P=>P.p.material.map))){for(let[P,X]of S)X===de&&S.delete(P);de.dispose()}for(let{p:de,w:P,h:X,style:R,i:_e}of ee){let fe=e.catalog.items.get(W.paid_corner[_e]);if(de.visible=!!fe,!fe)continue;let Ie=fe.name.length>5?fe.subCategory:fe.name;de.material.map=O(R==="price"?String(e.commerce.price(fe)):Ie,P,X,R)}for(let de of F){let{p:P,q:X,station:R,i:_e,s:fe,y:Ie,align:se,wall:gt,hangers:ze,copies:Ve,cards:C}=de,M=W[R],H=gt==null?M[_e]:ya(e.catalog,M,gt)[_e];if(de.rail){let pe=(6-M.length)*Ih/2;P.position.x=de.x+pe,X.position.x=P.position.x+.025;for(let re of[...ze,...Ve])re.position.x=P.position.x}if(!(H&&de.current===H&&P.visible)){de.current=H;for(let pe of ze)pe.visible=!!H;de.contact&&(de.contact.visible=!!H),P.visible=!1;for(let pe of[...Ve,...C])pe.visible=!1;X&&(X.visible=!1),H&&ve.push(Zr(H).then(pe=>{if(de.current!==H)return;if(!ge.has(H)){let be=new Ft(pe);be.colorSpace=Ot,be.needsUpdate=!0,ge.set(H,be)}for(let be of C)be.visible=!0,be.material.map=N(H,pe);if(se==="card")return;P.visible=!0,P.material.map=ge.get(H);let[,re,Te,Me]=e.catalog.items.get(H).thumbBounds??[0,0,256,256],ce=se==="top"?re:re+Me,le=Math.min(1,(de.maxWidth??(R==="paid_corner"?.996:fe))*256/(fe*Te));P.scale.set(le,le,1),P.position.y=Ie+fe*le*(ce/256-.5);for(let be of Ve)be.visible=!0,be.position.y=P.position.y,be.scale.copy(P.scale);X&&(X.visible=!0,X.scale.copy(P.scale),X.position.y=P.position.y-.052,X.material.map=I("silhouette"+H,()=>a(256,256,be=>{be.filter="blur(11px)",be.drawImage(pe,32,32,192,192)})))}))}}return Promise.all(ve)}await Ae();let ye="",ke=new Ps(m.color,m.intensity,m.distance,m.decay);ke.position.fromArray(m.localPosition),U.add(ke);function De(W,ue){let ve=m.pulse;if(ke.intensity=ve.phases.includes(e.phase)?ve.mean+Math.sin(performance.now()*ve.radiansPerMs)*ve.amplitude:m.intensity,Ae(),K&&W!==ye){let te=K.material;ye&&(S.delete(L(ye,1.49,.36,"brand")),te.map.dispose()),te.map=O(W,1.49,.36,"brand"),ye=W}V&&(V.visible=V.parent.visible=!ue);let Z=h.position.z<-11?"vip":"hall";for(let te of q)te.visible=te.userData.zone===Z||te.userData.zone==="vip"&&(h.position.z<-8||h.position.y>8)||te.userData.zone==="mirror"&&h.position.distanceTo(te.getWorldPosition(new G))<19;u.render(d,h)}let Ce=new Ds(new G,new G(0,-1,0),0,.2);function je(W,ue,ve=0){var Z;return!me||ue>-11?.001:(Ce.ray.origin.set(W,.2,ue),((Z=Ce.intersectObject(me,!1)[0])==null?void 0:Z.point.y)??.001)}return{camera:h,scene:d,renderer:u,paint:a,render:De,shadow:y,...B,slots:F,rope:V,frame:U,floorHeight:je,avatar:n.official_avatar_pink}}async function dd(i,e,t,n){let s=await Zm(i,e),{camera:r,scene:o,renderer:c}=s,a=c.domElement;await s.displayChampion(e.player.top3Looks);let l=km(un),u={x:Sc.x,y:0,z:Sc.z,angle:Sc.yaw*Gi,walk:0},d=zm(s),h=Pm(),f=Cn.map(({x:U,y:J,z:ge,yaw:Ae,size:ye})=>{let ke=new Nt(new ts(...ye));return ke.position.set(U,J+ye[1]/2,ge),ke.rotation.y=Ae*Math.PI/180,ke.updateMatrixWorld(),ke}),m=s.frame,_=new Ds,g=new fn(new G(0,1,0),0),p=new Set,y=()=>["lobby","vote"].includes(e.phase)&&!e.station&&!e.modal,E=0,T=.048,v,b=-1,x=[],S=0,I=0,A=new Nt(new Ro(.24,.285,44),new an({color:14174841}));A.rotation.x=-Math.PI/2,o.add(A);let L=s.paint(512,512,U=>{let J=U.createRadialGradient(256,256,0,256,256,256);for(let[ge,Ae]of[[0,"#ffafb33a"],[.62,"#ffd09466"],[.76,"#ff91b2d0"],[.8,"#fffcd9"],[.819,"#ffc65d"],[.84,"#ffe9b177"],[1,"#ff779300"]])J.addColorStop(ge,Ae);U.fillStyle=J,U.fillRect(0,0,512,512)}),O=new Nt(new Li(1,1),new an({map:L,transparent:!0,depthWrite:!1}));o.add(O),O.renderOrder=5,addEventListener("keydown",U=>{!y()||U.ctrlKey||U.altKey||U.metaKey||["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(U.code)&&(U.preventDefault(),p.add(U.code),b=-1,x=[])}),addEventListener("keyup",U=>p.delete(U.code)),addEventListener("blur",()=>{p.clear(),v=null}),a.oncontextmenu=U=>U.preventDefault();function N(U){let J=a.getBoundingClientRect();_.setFromCamera({x:2*(U.clientX-J.left)/J.width-1,y:1-2*(U.clientY-J.top)/J.height},r);let ge=_.intersectObjects(f,!1).find(ye=>!(e.player.vip&&ye.object===f[11]&&ye.point.y<3.4)),Ae=_.intersectObject(m,!0).find(ye=>ye.object.isMesh&&ye.point.y>.035);if(Ae&&(!ge||Ae.distance<ge.distance)){let ye=m.worldToLocal(Ae.point.clone()).x/Qn.podium_top3.unit;return Cn.length+(ye<-1.63?1:ye>1.63?2:0)}return ge?f.indexOf(ge.object):-1}a.onpointerdown=U=>{!y()||!U.isPrimary||![0,2].includes(U.button)||(v={id:U.pointerId,x:U.clientX,y:U.clientY,rotating:U.button===2},a.setPointerCapture(U.pointerId))},a.onpointermove=U=>{if(!(!y()||!U.isPrimary))if((v==null?void 0:v.id)===U.pointerId){let J=U.clientX-v.x,ge=U.clientY-v.y;if(!v.rotating&&Math.hypot(J,ge)<7)return;v.rotating=!0;let Ae=1920/a.getBoundingClientRect().width;E-=J*Ae*.004,T=zi.clamp(T+ge*Ae*.002,-.18,.52),v.x=U.clientX,v.y=U.clientY}else U.pointerType==="mouse"&&(a.style.cursor=N(U)>=0?"pointer":"default")},a.onlostpointercapture=a.onpointercancel=U=>{(v==null?void 0:v.id)===U.pointerId&&(v=null)},a.onpointerup=U=>{if((v==null?void 0:v.id)!==U.pointerId)return;let J=!v.rotating&&Math.hypot(U.clientX-v.x,U.clientY-v.y)<7;if(v=null,!y()||!J)return;let ge=N(U);if(b=-1,ge>=Cn.length)return n(ge-Cn.length);if(ge>=0)return q(ge);let Ae=_.ray.intersectPlane(g,new G);Ae&&z({x:Ae.x,z:Ae.z,y:0})};function z(U){return x=l.route(u,U,e.player.vip),x.length&&A.position.set(U.x,s.floorHeight(U.x,U.z,U.y)+.015,U.z),!!x.length}function K(U){let{station:J,wallIndex:ge}=Cn[U],Ae=ge==null?null:ya(e.catalog,e.store.stock.shelves.vip_lounge,ge)[0];t(J,Ae)}function q(U){if(x=[],l.nearbyZone(u.x,u.z,u.y)===U)return K(U);let J=Cn[U],ge=J.yaw*Gi,Ae=[];for(let ye of J.id.endsWith("_bin")?[1,-1]:[1])for(let ke of[0,1.42,-1.42]){let De=ye*(J.size[2]/2+1.08),Ce=J.x+ke*Math.cos(ge)+De*Math.sin(ge),je=J.z-ke*Math.sin(ge)+De*Math.cos(ge);l.nearbyZone(Ce,je,J.y)===U&&l.clear(Ce,je,e.player.vip,J.y)&&Ae.push({x:Ce,z:je,y:J.y,d:Math.hypot(Ce-u.x,je-u.z)})}for(let{x:ye,z:ke,y:De}of Ae.sort((Ce,je)=>Ce.d-je.d))if(z({x:ye,z:ke,y:De})){b=U;return}}let Y=(U,J)=>Number(p.has("Key"+U)||p.has("Arrow"+J));function oe(U){let J=Y("D","Right")-Y("A","Left"),ge=Y("S","Down")-Y("W","Up"),Ae=J*Math.cos(E)+ge*Math.sin(E),ye=ge*Math.cos(E)-J*Math.sin(E),ke=3.75;if(x.length){let W=U*ke;for(;W>0&&x.length;){Ae=x[0].x-u.x,ye=x[0].z-u.z;let ue=Math.hypot(Ae,ye),ve=ue?Math.min(1,W/ue):1,Z=l.step(u,u.x+Ae*ve,u.z+ye*ve,e.player.vip);if(!Z){x=[],b=-1;break}Object.assign(u,Z),W-=ue,ve===1&&x.shift()}u.walk=x.length?ke:0,u.angle=Nh(u.angle,Math.atan2(Ae,ye),1-Math.exp(-U*15)),S=I=0;return}let De=Math.hypot(Ae,ye)||1;S+=(Ae*ke/De-S)*(1-Math.exp(-U*16)),I+=(ye*ke/De-I)*(1-Math.exp(-U*16));let Ce=l.step(u,u.x+S*U,u.z,e.player.vip);Ce?Object.assign(u,Ce):S=0;let je=l.step(u,u.x,u.z+I*U,e.player.vip);je?Object.assign(u,je):I=0,u.walk=Math.hypot(S,I),u.walk>.04&&(u.angle=Nh(u.angle,Math.atan2(S,I),1-Math.exp(-U*15)))}let $=4.3,ie=$,F=un.hall.width/2,ee=un.hall.depth/2,xe=un.vip.width/2,V=un.vip.opening/2-.54;function me(U,J,ge,Ae){let ye=$,ke=(De,Ce,je,W,ue,ve,Z)=>{if(Math.abs(Ce)<1e-8)return;let te=(je-De)/Ce,de=W+ue*te;te>=0&&de>=ve&&de<=Z&&(ye=Math.min(ye,Math.max(0,te-.24)))};ke(J,Ae,ee,U,ge,-F,F),ke(J,Ae,-ee-un.vip.depth,U,ge,-xe,xe);for(let De of[-1,1])ke(U*De,ge*De,F,J,Ae,-ee,ee),ke(U*De,ge*De,xe,J,Ae,-ee-un.vip.depth,-ee),ke(J,Ae,-ee,De*U,De*ge,V,F);return ye}function B(U,J,ge){var de;y()?oe(U):(p.clear(),b=-1,x=[],u.walk=S=I=0,v=null);let Ae=["podium","result"].includes(e.phase),ye=e.player.settings.firstPerson,ke=Ae?66:64;if(r.fov!==ke&&(r.fov=ke,r.updateProjectionMatrix()),Ae){O.visible=A.visible=!1;let P=e.phase==="result";d(u,0,J,!0),s.present(P?gs:Math.max(0,gs-e.end+Date.now()/1e3),!0),s.render(ge,e.player.vip);return}(de=r.view)!=null&&de.enabled&&(r.clearViewOffset(),s.present(),U=0),d(u,U,J,ye);let{x:De,z:Ce,y:je}=u,W=Math.sin(E),ue=Math.cos(E),ve=me(De,Ce,W,ue);ie=U?Math.min(ve,ie+(ve-ie)*(1-Math.exp(-U*7))):ve;let Z=ye?0:ie;r.position.set(De+W*Z,je+(ye?1.14:1.67)+Z*Math.tan(T),Ce+ue*Z),r.rotation.set(-T,E,0,"YXZ"),r.updateMatrixWorld(),A.visible=!!x.length;let te=l.nearbyZone(De,Ce,je);if(O.visible=te>=0,h(l.nearby(De,Ce,je)),b>=0&&!x.length){let P=b;b=-1,P===te&&K(P)}if(te>=0){let P=Cn[te];O.position.set(P.x,P.y+.026,P.z),O.rotation.set(-Math.PI/2,P.yaw*Gi,0,"YXZ"),O.scale.set(P.size[0]*1.37,P.size[2]+1.88,1),O.material.opacity=.89+.11*Math.sin(J*4)}s.render(ge,e.player.vip)}return{frame:B,walk:z,walkTo:q,visitNearbyVIP(){let U=l.nearbyZone(u.x,u.z);U>=11?K(U):t("vip_lounge")},get viewAngles(){return{yaw:E,elevation:T}},get moving(){return!!x.length},player:u,world:s,camera:r,nav:l,reset:()=>{v=null,u.walk=0,p.clear(),b=-1,x=[],S=I=0}}}function fd(i){let{player:e,catalog:{items:t},station:n,phase:s,store:r,ballot:o}=i,c=Gt.indexOf(n),a=ae("vip",Re("crown",46)+"<i>VIP</i>","gold vip"+(e.vip?" on":""),"\u5168\u5E97\u4E5D\u6298\u4E0E\u7559\u8D27\u7279\u6743");if(n)return`<header class="shop">
   <div class="btn topstrip">
    <div>${Re(la[c],50)}${ti[c]}</div>
    <div class="remain">\u8FD8\u5269 <b>${r.stock.shelves[n].length}</b> \u4EF6</div>
    ${ae("vip",Re("crown",44)+(e.vip?"\u5DF2\u4EAB":"")+"\u5168\u5E97\u4F18\u60E0<b>10%</b>","gold discount","VIP \u7279\u6743")}
    ${ae("restock",Re("clock",43)+'<span>\u65B0\u8D27\u5230\u8D27<b data-stock></b></span><em class="btn green">'+Re("fast",38)+"</em>","restock","\u5FEB\u8FDB\u4E0A\u65B0")}
   </div>
   <div class="wallet">${n==="paid_corner"?us(e,"bean"):""}${us(e)}${oa("exit")}</div>
  </header>`;let l=s==="lobby",u=l?e.joined:o.participating||e.joined,d=(f,m,_,g=!1)=>ae(f,Re(_,44)+m+(g?"<u>1</u>":""),"entry"+(f==="album"?" pink":"")),h=r.stock.shelves.paid_corner;return`<header class="lobby">
  ${e.mode==="free"?ae("servers",Re("hanger",44)+"\u81EA\u7531\u6E38\u73A9\u6A21\u5F0F","pink"):ae("round",Re("clock",46)+(l?(e.mode==="pro"?"\u4E13\u4E1A\u7248 \xB7 ":"")+"\u4E0B\u4E00\u8F6E\u5C06\u5728 <b data-round></b> \u540E\u5F00\u59CB":"\u6295\u7968\u9009\u62E9\u4E3B\u9898\uFF01 <b data-round></b>"),"timer","\u67E5\u770B\u672C\u8F6E\u4E3B\u9898\u4E0E\u7A7F\u642D\u677F")}
  ${e.mode==="free"?"":ae("join",u?l||!o.participating?"\u2713 \u5DF2\u62A5\u540D\u4E0B\u8F6E":"\u2713 \u5DF2\u62A5\u540D\u672C\u8F6E":"\u5DF2\u53D6\u6D88\u62A5\u540D",u?"green":"pink",u?"\u53D6\u6D88\u62A5\u540D":"\u62A5\u540D\u4E0B\u8F6E")}
  ${ae("restock",Re("sparkle",39)+"\u4E0A\u65B0 <b data-stock></b>","green")}
  ${a}${us(e)}${us(e,"bean")}${ae("settings",Re("gear",42),"settings","\u8BBE\u7F6E")}
 </header>
 <aside class="menu">${d("album","\u753B\u518C","album")}${d("gift","\u5956\u52B1","gift",e.lastDay!==ds())}${d("discover","\u56FE\u9274","discover")}${d("contest","\u6BD4\u8D5B","cup")}${d("servers","\u670D\u52A1\u5668","server")}${d("more","\u66F4\u591A","more")}</aside>
 <aside class="suggest">${h.length?ae("open:paid_corner","\u672C\u671F\u9AD8\u5B9A\u63A8\u8350"+ca(t,h.slice(0,3))+'<em class="btn green">\u9884\u89C8 '+pt(i.commerce.price(t.get(h[0])),"bean",35)+"</em>","recommend"):""}
 ${d("shop","\u5546\u5E97","cart")}
 ${ae("rank",Re("cup",48)+"\u6392\u884C\u699C","ranking")}</aside>`}function Km(i,e){if(i.nodeName!==e.nodeName){i.replaceWith(e);return}if(i.nodeType===3){i.data!==e.data&&(i.data=e.data);return}for(let n of[...i.attributes])e.hasAttribute(n.name)||i.removeAttribute(n.name);for(let n of e.attributes)i.getAttribute(n.name)!==n.value&&i.setAttribute(n.name,n.value);let t=[...e.childNodes];for(;i.childNodes.length>t.length;)i.lastChild.remove();t.forEach((n,s)=>{i.childNodes[s]?Km(i.childNodes[s],n):i.append(n)})}async function ob(){var de;performance.mark("boot");let i=new URLSearchParams(location.search).get("shot"),e=await af(globalThis.fetch,(de=globalThis.SR_PACK)==null?void 0:de.catalog);Ud(e),performance.mark("catalog");let t=e.items,n=()=>Date.now()/1e3,s=null;if(!i)try{s=localStorage}catch{}let r=i==="live"?4988*64879:178,o=()=>(r=r*16807%2147483647)/2147483647,c=$c(s);if(i==="live"){let P=c.read();P.starter=!0,P.owned=new Set(["sp38_08_01","sp38_08_02","sp38_09_03","sp38_07_04","sp38_06_04","sp49_02_06","sp49_09_05","rr56_10"]),c.read=()=>P}let a=xf(e,c,n(),i?o:Math.random),{store:l,commerce:u,player:d}=a,h=l.stock,f={missing:0,debug:!1},m,_=!0,g="",p="",y,E=rt("#view"),T=rt("#overlay"),v=rt("#hud"),b=rt("#debug"),x=df(d.settings),S=0,I={state:a,ui:f,modal:ie,draw:$,open:ee,pay:xe,audio:x,debugBar:ge,finish:z,practice:N},A=I.editor=Hd(I),L=uf(I),O=ef(I);function N(P,X=!1){a.ballot&&(a.sit(),a.ballot=null),a.begin(e.themes.find(R=>R.id===(P==null?void 0:P.theme))||a.lastTheme||e.themes[12]||e.themes[0],n(),!0,P==null?void 0:P.board),a.run.editing=P,a.run.contest=X}function z(){if(a.run.practice&&a.run.board.layers.length){if(!a.run.editing&&d.album.length>=sa(d))return ie("albumFull");if(!d.passes.dye)for(let _e of a.run.board.layers)_e.hue=0;Ae.saveLook()}let{practice:P,contest:X,board:R}=a.run;a.submit(n()),P&&(X&&R.layers.length?O.handlers.submitEntry(0):ie(X?"contest":"album"))}let K=()=>h.shelves[a.station];function q(P){let X=Ws(Math.max(0,Math.ceil(h.next-P))),R=Math.max(0,Math.ceil(a.end-P)),_e=X+R;if(_e!==g){for(let fe of v.querySelectorAll("[data-stock]"))fe.textContent=X;for(let fe of document.querySelectorAll("#hud [data-round],#view [data-round]"))fe.textContent=Ws(R);g=_e}return X}let Y;function oe(){g="",q(n()),clearInterval(Y);let P=O.dialog(a.modal)??L.dialog(a.modal)??Kd(a,f);if(!P){T.firstChild&&T.replaceChildren();return}let X=document.createElement("template");X.innerHTML=P;let R=X.content.firstElementChild;T.firstElementChild?Km(T.firstElementChild,R):T.append(R);let _e=T.querySelector("[data-count]"),fe=T.querySelector(".countdown div"),Ie=T.querySelector("[data-stock]"),se=T.querySelectorAll("[data-online]"),gt=T.querySelectorAll("[data-deadline],[data-votes]");if(_e||Ie||se.length||gt.length){let ze=()=>{let Ve=n(),C=Math.max(0,Math.ceil(a.end-Ve));if(_e&&(_e.textContent="\u56DE\u5408\u5C06\u5728 "+C+" \u79D2\u540E\u5F00\u59CB"),fe&&(fe.style.width=Math.max(0,(a.end-Ve)/va*100)+"%"),Ie&&(Ie.textContent=Ws(Math.max(0,Math.ceil(h.next-Ve)))),se.length){let M=Math.floor(a.session.seconds);T.querySelector("[data-elapsed]").textContent=Ws(M),T.querySelector(".hourTrack i").style.width=Math.min(100,M/36)+"%",T.querySelector(".hourTrack b").textContent=Math.min(60,Math.floor(M/60))+" / 60 \u5206\u949F";for(let H of se){let pe=H.closest("button");M>=+H.dataset.online&&!pe.classList.contains("taken")&&!pe.classList.contains("green")&&(H.textContent="\u9886\u53D6",pe.classList.add("green"))}}O.update(gt)};ze(),Y=setInterval(ze,1e3)}}function $(){var _e;let P=a.station;if(!P&&a.run){p="",rt("#nearby").hidden=!0,v.innerHTML="";let fe='<div class="confetti">'+Array.from({length:30},(Ie,se)=>'<i style="left:'+(a.phase==="podium"?(se%2?84:1)+se*17%15:se*83%59)+"%;top:"+se*61%97+"%;font-size:"+(20+se%5*6)+"px;animation-delay:-"+se*.37+'s">\u2726</i>').join("")+"</div>";E.innerHTML=a.phase==="edit"?A.render():a.phase==="loading"?Xd():a.phase==="review"?Yd(a):fe+(a.phase==="result"?Zd(a):$d()),oe();return}let X=E.firstElementChild,R=nf(a);if(P&&P===p&&X){let fe=document.createElement("template");fe.innerHTML=R;let Ie=fe.content.firstElementChild,se=X.querySelectorAll(".piece"),gt=X.querySelector(".boxes,.rack")&&se.length===Ie.querySelectorAll(".piece").length&&[...se].every((ze,Ve)=>Ie.querySelectorAll(".piece")[Ve].dataset.do===ze.dataset.do);X.className=Ie.className,gt?(Ie.querySelectorAll(".piece").forEach((ze,Ve)=>{let C=ze.querySelector("img").getAttribute("src"),M=se[Ve].querySelector("img");M.getAttribute("src")!==C&&(M.src=C),se[Ve].className=ze.className,se[Ve].style.cssText=ze.style.cssText}),(_e=X.querySelector(".tag"))==null||_e.remove(),Ie.querySelector(".tag")&&X.append(Ie.querySelector(".tag"))):X.replaceChildren(...Ie.childNodes)}else E.innerHTML=R;p=P,rt("#nearby").hidden=!!P,v.innerHTML=fd(a)+(a.phase==="edit"?A.mini():""),oe()}function ie(P){a.modal=P,oe()}function F(){var P;a.selected=(P=a.station)!=null&&P.endsWith("_rack")||["vip_lounge","paid_corner"].includes(a.station)?K()[0]??null:null}function ee(P,X){var R;if(P==="vip_lounge"&&!d.vip){f.vipTarget=X?{k:P,id:X}:null,ie("vip");return}m==null||m.reset(),P&&x.fx(P==="shoes_box"?"lid":"cloth"),a.station=P,a.modal=null,F(),X&&((R=K())!=null&&R.includes(X))&&(a.selected=X),$()}function xe(P,X){let R=P();return R.error==="bean"?(f.back=a.modal,f.gap=R.missing,ie("bean"),!1):V(R,X)}function V(P,X){return P.error?(P.error==="cash"?(f.missing=P.missing,ie("cash")):P.error==="vip"?ie("vip"):ct("\u8BE5\u5355\u54C1\u6216\u6743\u76CA\u5DF2\u9886\u53D6"),!1):(X==null||X(P),!0)}function me(P=!1){let X=t.get(a.selected);if(!X)return;let R=a.station;xe(()=>u.trade(R,X,P),_e=>{if(P)ct(_e.held?"\u5DF2\u9501\u5355\uFF0C\u4FDD\u7559\u5230\u4E0B\u6B21\u4E0A\u65B0":"\u5DF2\u53D6\u6D88\u7559\u8D27");else{x.fx("buy"),a.session.buys++,a.phase==="edit"&&(a.run.purchased=X.id),F();let fe="\u2212"+pt(_e.amount,_e.unit,37)+"\u3000"+at(X.name)+" \u5DF2\u5165\u6A71";if(_?y=fe:ct(fe),a.phase==="edit")return A.handlers.returnBoard()}$()})}function B(){let P=a.ballot;if(!P||a.modal!=="vote")return;let X=P.votes.indexOf(Math.max(...P.votes));document.querySelectorAll(".theme").forEach((R,_e)=>{R.querySelector("em").innerText=P.votes[_e],R.querySelector(".leader").hidden=_e!==X,R.classList.toggle("voted",_e===P.choice)})}a.onBoard=P=>{window.dispatchEvent(new CustomEvent("sugar:board",{detail:{theme:P,wardrobe:[...d.owned]}}))},a.onChange=P=>{if(P==="phase"){f.vipTarget=null,a.phase==="edit"&&A.reset(),S=0,a.phase==="podium"&&x.fx("cheer"),_||(m==null||m.reset(),rt("#feedback").innerHTML="",rt("#feedback").className="",$(),ge());return}if(!_){if(P==="vote")return B();if(P==="stock"){if(F(),ct("\u5168\u5E97\u65B0\u8D27\u5DF2\u5230"),a.phase==="edit"&&!a.station){A.refresh();return}(!a.run||a.station)&&$();return}if(P==="champion"){m==null||m.world.displayChampion(d.top3Looks);return}if(P==="start"&&(m==null||m.reset(),a.modal==="vote"))return $();v.innerHTML=fd(a),g="",P!=="finish"&&oe()}};function U(){var P;if(d.mode==="free")return ie("servers");(P=a.ballot)!=null&&P.participating?a.sit():(d.joined=!d.joined,d.joined&&!a.ballot&&(a.end=n()+bi),a.save(),$()),ct(d.joined?"\u2713 \u5DF2\u62A5\u540D\u4E0B\u8F6E":"\u5DF2\u53D6\u6D88\u62A5\u540D\uFF0C\u53EF\u7EE7\u7EED\u901B\u5E97")}function J(P){a.modal=null,F(),$(),ct(P?"\u672C\u67DC\u65B0\u8D27\u5DF2\u5230":"\u5168\u5E97\u65B0\u8D27\u5DF2\u5230")}function ge(){b.innerHTML=new URLSearchParams(location.search).get("dev")==="1"?'<button data-do="skip">\u8DF3\u8FC7\u672C\u9636\u6BB5</button><button data-do="refresh">\u5237\u65B0\u8D27\u67B6</button>':""}let Ae={...A.handlers,...L.handlers,...O.handlers,preview:()=>{f.preview=a.selected,ie("preview")},zoom:P=>{f.zoom=+P,ie("zoom")},bean:()=>{f.back=a.modal,f.gap=0,ie("bean")},rate:P=>{a.rate(+P)&&(rt(".sticker").hidden=+P<4,rt(".rating").innerHTML=kc(+P),x.fx("rate",+P))},emoji:P=>{ma(+P),x.fx("dye")},skipReveal:()=>{a.phase==="podium"&&a.advance(n())},nextPage:()=>a.nextPage(n()),continue:()=>a.leave(n()),skip:()=>{var P;!((P=a.run)!=null&&P.practice)&&a.phase!=="result"&&(a.end=n(),a.tick(n()))},vip:()=>{f.vipTarget=null,ie("vip")},exit:()=>a.phase==="edit"?Ae.returnBoard():ee(null),close:()=>{if(a.modal==="bean")return ie(f.back);if(a.modal==="slots")return ie("album");if(a.modal==="contest"&&f.eventDetail)return O.handlers.eventBack();a.modal==="vip"&&(f.vipTarget=null),ie(a.modal==="pick"&&a.ballot?"vote":null)},join:U,toggle:U,item:P=>{var X;(X=K())!=null&&X.includes(P)&&(a.selected=P,x.fx(a.station==="shoes_box"?"lid":"cloth"),$())},slide:P=>{let X=K();X.length&&(a.selected=X[(X.indexOf(a.selected)+Number(P)+X.length)%X.length],$())},put:()=>{a.selected=null,$()},buy:()=>me(),hold:()=>me(!0),cash:()=>{f.missing=0,ie("cash")},exchange:P=>xe(()=>u.exchange(P),()=>{a.modal!=="shop"&&(a.modal=null),$(),ct("\u5151\u6362\u6210\u529F\u3000\u73B0\u91D1\u5DF2\u5230\u8D26")}),activate:()=>xe(()=>u.activate(),()=>{if(x.fx("buy"),f.vipTarget){let{k:P,id:X}=f.vipTarget;return f.vipTarget=null,ee(P,X)}$(),ct("VIP \u5DF2\u5F00\u901A\uFF0C\u5168\u5E97\u4EAB\u53D7\u4E5D\u6298")}),global:()=>xe(()=>u.refresh(n()),()=>J()),single:()=>xe(()=>u.refresh(n(),a.station),()=>J(!0)),open:P=>P==="vip_lounge"&&m?m.visitNearbyVIP():ee(P),held:P=>{let X=d.holds.get(P);X&&ee(X.station,P)},inspect:P=>{f.id=P,ie("inspect")},round:()=>{var P;return(P=a.ballot)!=null&&P.participating?ie("vote"):ie("servers")},board:()=>N(),vote:P=>a.choose(+P),sit:U,boost:()=>{var P;(P=a.ballot)!=null&&P.double||xe(()=>a.boost(),()=>{$(),ct("\u672C\u8F6E\u6295\u7968\u6743\u91CD\u5DF2\u7FFB\u500D")})},pick:()=>{var P;(P=a.ballot)!=null&&P.forced||(f.pick=null,ie("pick"))},select:P=>{f.pick=+P;let X=rt(".choices").scrollTop;oe(),rt(".choices").scrollTop=X},cancelPick:()=>ie("vote"),confirmPick:()=>{f.pick!=null&&xe(()=>a.pick(e.themes[f.pick]),()=>{a.modal="vote",$(),ct("\u5DF2\u94A6\u70B9\u3000"+at(a.ballot.forced.name))})},refresh:()=>{l.refresh(n()),a.save(),J()}};tf(E,a,Ae.item),document.addEventListener("click",P=>{var fe;let X=(fe=P.target.closest("[data-do]"))==null?void 0:fe.dataset.do;if(!X)return;let[R,_e]=X.split(":");["rate","emoji","item","buy"].includes(R)||x.fx("tap"),Ae[R]?Ae[R](_e):ie(R)}),addEventListener("keydown",P=>{P.key==="Escape"&&(a.modal?Ae.close():a.station?Ae.exit():a.phase==="edit"&&a.run.practice&&Ae.done())});function ye(){let P=t.size>=82;function X(R,_e){h.shelves[R]=_e.map(Wi).filter(fe=>t.has(fe))}if(X("tops_bin",P?[6,30,32,2,36,31]:[6,2,26,3,1]),i==="lobby"&&P&&X("tops_bin",[32,2,56,6,33]),X("paid_corner",[19,20,23,21,22]),X("shoes_box",P?[10,27,11,8,59,9]:[9,7,11,10,8]),X("jewelry_case",P?[14,76,70,18,17,15]:[14,15,16,18,17,13]),P&&["lookboard","lookboard_instore","voting","podium_result"].includes(i)){let R=e.themes[12],_e=i==="lookboard"?[[30,219,212,334],[4,219,524,318],[22,218,824,249,-6],[16,522,186,215,-13],[14,801,190,210,11],[13,505,422,194,-12],[75,506,815,196,-10],[10,805,788,235,9]]:[[16,166,213,216,-13],[3,481,254,326],[14,801,194,198,13],[4,471,551,377],[13,166,497,201,-12],[9,479,835,279,7],[75,165,804,177,-11],[10,821,757,228,11]];d.owned=new Set(_e.map(Ie=>Wi(Ie[0]))),d.starter=!0,d.fresh=Object.fromEntries([...d.owned].map(Ie=>[Ie,!0]));let fe={bg:0,layers:_e.map(([Ie,...se])=>ps(Wi(Ie),se))};if(a.begin(R,n()-15,!1,fe),i==="lookboard"&&(a.run.board.layers[7].hue=325,A.reset(7,!0)),i==="lookboard_instore"&&ee("shoes_box",Wi(59)),i==="voting"||i==="podium_result"){a.run.board.bg=1,a.submit(n()),a.advance(n());let Ie=i==="voting"?4:6;for(let se=0;se<Ie;se++)i==="podium_result"&&a.rate([4,3,2,4,3][se]),a.nextPage(n());i==="podium_result"?a.advance(n()+6):a.rate(5)}}if(i==="shop_vip"&&(a.modal="vip"),i==="rewards_lookbook"&&(f.reward=0,a.modal="gift"),(i==="bin"||i==="vote_theme")&&(ee("tops_bin",Wi(P?31:1)),i==="vote_theme")){let R=["\u521A\u521A\u5206\u624B","\u590D\u4EC7\u5973\u914D","\u5343\u79A7\u8FA3\u59B9Y2K"].map(_e=>e.themes.find(fe=>fe.name===_e));a.start(n(),R.every(Boolean)?R:e.themes.slice(0,3)),a.ballot.votes=[1,0,2],a.ballot.ai=a.ballot.ai.slice(3)}if(i==="jewelry"&&ee("jewelry_case",ke("jewelry_case",5)),i==="shoebox"&&ee("shoes_box",Wi(P?59:7)),i==="paid_topup"){d.cash=35;let R=u.trade("tops_bin",t.get(ke("tops_bin",0)));ee("paid_corner"),V(R)}}function ke(P,X){return h.shelves[P][X]}if(i&&i!=="live"&&ye(),i&&(h.next=n()+551),!a.run&&d.mode!=="free"&&(a.end=n()+(a.ballot?10:bi)),$(),ge(),i==="voting")for(let P=0;P<5;P++)ma(P,!0);let De=rt("#loading"),Ce=!a.station&&!["edit","loading","review"].includes(a.phase);_=!1,Ce&&(De.innerHTML="<b>SUGAR RACK</b><span>\u672C\u671F\u4E0A\u65B0</span><section>"+Gt.map((P,X)=>ae("open:"+P,(h.shelves[P].length?Mt(t.get(h.shelves[P][0])):"")+ti[X])).join("")+"</section><i></i>",De.className="arrivals",await new Promise(P=>requestAnimationFrame(()=>requestAnimationFrame(P))),performance.mark("interactive"),m=await dd(rt("main"),a,ee,Ae.zoom),m.frame(0,0,Ws(Math.ceil(h.next-n()))),rt("#nearby").hidden=!!a.station||!!a.run),De.remove(),y&&ct(y),!i&&!a.player.claimed&&!a.modal&&!a.station&&!a.run&&ct("\u8F7B\u70B9\u5730\u9762\u79FB\u52A8\u3000\xB7\u3000\u6ED1\u52A8\u8F6C\u5411\u3000\xB7\u3000\u70B9\u51FB\u8D27\u67DC\u7FFB\u627E"),i&&(h.next=n()+551,!a.run&&d.mode!=="free"&&(a.end=n()+(a.ballot?10:bi)));let je=performance.now(),W=!1,ue=0,ve="",Z=0;function te(P){let X=Math.min(.065,Math.max(0,(P-je)/1e3)),R=n();if(document.hidden||(a.session.seconds+=Math.min(1,(P-je)/1e3)),je=P,a.tick(R),a.phase==="podium"){let fe=a.end-R,Ie=rt(".championSpark");Ie&&(Ie.hidden=fe<4.94);let se=rt(".confetti");se&&(se.hidden=fe>1.68)}a.phase==="review"&&P>S&&!i&&(S=P+900,ma(Math.floor(Math.random()*5)));let _e=q(R);if(!a.station&&!["edit","loading","review"].includes(a.phase))if(m){let fe=[a.phase,d.settings.firstPerson,d.vip,h.poolMode].join("/");(!a.modal||ve!==fe||P-Z>500)&&(ue+=X,m.frame(X,ue,_e),ve=fe,Z=P)}else W||(W=!0,rt("#nearby").hidden=!0,dd(rt("main"),a,ee,Ae.zoom).then(fe=>{m=fe,rt("#nearby").hidden=!!a.station||!!a.run,m.frame(0,0,_e)}));requestAnimationFrame(te)}window.sugarRack={state:a,get lobby(){return m},open:ee,audio:x,enterBoard:Ae.board,setChampion:a.champion},performance.mark("lobby-ready"),window.ready=!0,requestAnimationFrame(te)}ob().catch(i=>{if(console.error(i),!rt("#loading"))return ct("\u7ACB\u4F53\u5C55\u5385\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00");rt("#loading").className="",rt("#loading").innerText="\u52A0\u8F7D\u672A\u5B8C\u6210\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u8D44\u6E90\u540E\u91CD\u65B0\u6253\u5F00\u3002"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
