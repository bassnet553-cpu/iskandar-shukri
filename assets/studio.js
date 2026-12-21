/* سكندر — الاستوديو والأطلس الطبي
   فيديو شرح من مادة الطالب (تشغيل بالصوت وتنزيل ملف فيديو حقيقي)،
   ملخّص مقالات بحثية، مولّد ملخصات، لقيمات تعليمية قصيرة،
   وأطلس تشريح بطبقات وأجهزة واختبار. كل شيء على جهاز الطالب،
   ونموذج المنصة المشترك يُستدعى فقط عندما يطلب الطالب تعميقاً. */
(function(){
"use strict";
function $(id){return document.getElementById(id)}
function esc(s){return String(s==null?"":s).replace(/[&<>\"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function clamp(n,a,b){return Math.max(a,Math.min(b,n))}
function clip(s,n){s=String(s||"").replace(/\s+/g," ").trim();return s.length>n?s.slice(0,n-1).trim()+"…":s}
function sents(t){return String(t||"").replace(/\s+/g," ").split(/(?<=[.!؟?])\s+|(?<=。)/).map(function(x){return x.trim()}).filter(function(x){return x.length>25})}

/* ---------- التنسيق ---------- */
var st=document.createElement("style");
st.textContent=[
".stu-grid{display:grid;grid-template-columns:1.55fr .95fr;gap:18px;align-items:start}",
"@media(max-width:960px){.stu-grid{grid-template-columns:1fr}}",
".stu-screen{position:relative;border-radius:22px;overflow:hidden;background:#06231f;border:1px solid var(--line);box-shadow:0 10px 30px rgba(2,20,17,.18)}",
".stu-screen canvas{display:block;width:100%;height:auto;aspect-ratio:16/9}",
".stu-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:12px 14px;background:#052a27}",
".stu-bar .chip{background:#123a36;border-color:#1e524b;color:#dff4ee;min-height:44px}",
".stu-bar .chip[aria-pressed=true]{background:var(--amber);border-color:var(--amber);color:#2a1c02}",
".stu-bar .hint{color:#a9d3c9;margin-inline-start:auto;font-size:.85rem}",
".stu-prog{height:6px;background:#123a36}.stu-prog i{display:block;height:100%;width:0;background:var(--amber);transition:width .3s}",
".stu-scenes{display:grid;gap:8px;margin-top:14px;max-height:420px;overflow:auto;padding-inline-end:4px}",
".stu-scene{display:flex;gap:11px;text-align:start;width:100%;background:var(--card);border:1.5px solid var(--line);border-radius:15px;padding:11px 14px;align-items:flex-start}",
".stu-scene.on{border-color:var(--teal);background:var(--teal-soft)}",
".stu-scene .n{flex:none;width:30px;height:30px;border-radius:50%;background:var(--deep);color:#ffd98a;display:grid;place-items:center;font-weight:800;font-size:.85rem}",
".stu-scene b{display:block;line-height:1.5}.stu-scene small{color:var(--muted);line-height:1.6;display:block}",
".stu-src{display:grid;gap:10px}.stu-src textarea{min-height:110px}",
".stu-opts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}",
"@media(max-width:620px){.stu-opts{grid-template-columns:1fr}}",
".stu-check{display:flex;gap:9px;align-items:flex-start;background:var(--amber-soft);border-radius:13px;padding:11px 14px;font-size:.93rem;font-weight:600;cursor:pointer}",
".stu-check input{width:20px;height:20px;flex:none;margin-top:3px;accent-color:var(--teal)}",
".sch-cards{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px}",
"@media(max-width:760px){.sch-cards{grid-template-columns:1fr}}",
".sch-card{--k:var(--c0);--ks:var(--c0s);background:var(--card);border:1.5px solid var(--k);border-radius:17px;overflow:hidden}",
".sch-card h4{margin:0;background:var(--ks);padding:10px 16px;font-size:1rem;display:flex;gap:8px;align-items:center}",
".sch-card .in{padding:12px 16px 15px;line-height:1.85;font-size:.97rem}",
".sch-card ul{margin:0;padding-inline-start:20px;display:grid;gap:6px}",
".sch-card.wide{grid-column:1/-1}",
".sch-num{display:inline-block;background:var(--deep);color:#ffd98a;border-radius:9px;padding:1px 10px;font-weight:800;direction:ltr;unicode-bidi:embed}",
".eng-dot{width:13px;height:13px;border-radius:50%;background:var(--card2);display:inline-block;flex:none}",
".eng-dot.ok{background:#1fae6b;box-shadow:0 0 0 4px rgba(31,174,107,.18)}.eng-dot.bad{background:var(--rose)}",
".bite-card{background:var(--deep);color:#eafff8;border-radius:22px;padding:clamp(20px,4vw,34px);min-height:260px;display:flex;flex-direction:column;gap:10px}",
".bite-card .k{color:#ffd98a;font-weight:800;font-size:.88rem}",
".bite-card h3{font-size:1.5rem;color:#fff}.bite-card p{color:#cde8e0;line-height:1.95}",
".bite-dots{display:flex;gap:6px;flex-wrap:wrap}.bite-dots i{width:26px;height:6px;border-radius:99px;background:var(--card2)}.bite-dots i.on{background:var(--amber)}.bite-dots i.done{background:var(--teal)}",
/* الأطلس */
".atl-layout{display:grid;grid-template-columns:.95fr 1.05fr;gap:18px;align-items:start}",
"@media(max-width:960px){.atl-layout{grid-template-columns:1fr}}",
".atl-stage{position:relative;border-radius:24px;overflow:hidden;border:1px solid #173a44;background:radial-gradient(120% 90% at 50% 0%,#14333d 0%,#0a1e26 55%,#06141b 100%)}",
".atl-stage svg{display:block;width:100%;height:auto;max-height:78vh}",
".atl-head{display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:12px 16px;background:rgba(4,18,24,.72);color:#e6f4f8}",
".atl-head b{font-size:1.05rem}.atl-head .hint{color:#93b8c4;font-size:.83rem;margin-inline-start:auto}",
".atl-sys{display:flex;gap:7px;flex-wrap:wrap;margin:0 0 14px}",
".atl-organ{cursor:pointer;transition:opacity .25s,filter .15s}",
".atl-organ:hover{filter:brightness(1.22) drop-shadow(0 0 6px rgba(255,217,138,.8))}",
".atl-organ.sel{filter:brightness(1.25) drop-shadow(0 0 9px rgba(255,190,60,.95))}",
".atl-info h3{font-size:1.45rem}.atl-info .lat{color:var(--muted);font-weight:700;direction:ltr;display:inline-block}",
".atl-facts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0}",
".atl-fact{background:var(--card2);border-radius:14px;padding:10px 14px}.atl-fact span{display:block;color:var(--muted);font-size:.8rem}.atl-fact b{line-height:1.6}",
".atl-ctl{margin-bottom:13px}.atl-ctl label{display:flex;justify-content:space-between;font-weight:700;font-size:.93rem;margin-bottom:4px}",
".atl-quiz{background:var(--amber-soft);border:1.5px solid var(--amber);border-radius:17px;padding:16px 18px;margin-top:14px}",
"@keyframes atlBeat{0%,100%{transform:scale(1)}12%{transform:scale(1.07)}24%{transform:scale(1)}36%{transform:scale(1.045)}48%{transform:scale(1)}}",
"@keyframes atlBreath{0%,100%{transform:scale(1)}50%{transform:scale(1.045)}}",
".atl-live .atl-heart{animation:atlBeat 1s ease-in-out infinite;transform-origin:200px 232px}",
".atl-live .atl-lungs{animation:atlBreath 4s ease-in-out infinite;transform-origin:200px 225px}",
".atl-live .atl-flow{stroke-dasharray:5 11;animation:atlDash 1.1s linear infinite}",
"@keyframes atlDash{to{stroke-dashoffset:-32}}",
".atl-labels text{font-family:system-ui,Tahoma,sans-serif;font-size:13px;font-weight:800;fill:#eaf6f8;paint-order:stroke;stroke:#06141b;stroke-width:4px;stroke-linejoin:round}",
".atl-labels path{stroke:#ffd98a;stroke-width:1.6;opacity:.85}",
".atl-labels circle{fill:#ffd98a}",
"#atlCanvas{overflow:hidden}#atlCanvas svg{transition:transform .25s ease;transform-origin:50% 38%}",
".atl-stage{background:radial-gradient(90% 60% at 50% 18%,#1d4a57 0%,#0d2a35 52%,#050f15 100%)}",
"@media (prefers-reduced-motion:reduce){.atl-live *{animation:none!important}}"
].join("\n");
document.head.appendChild(st);

/* ================= الاستوديو ================= */
var THEMES={
 board:{name:"سبورة سكندر",bg:["#07332f","#0b4a41"],ink:"#eafff8",sub:"#a8d8cc",acc:"#ffd98a",acc2:"#2fc4a8",card:"rgba(255,255,255,.08)"},
 night:{name:"سينمائي ليلي",bg:["#0a1024","#1b2350"],ink:"#eef1ff",sub:"#aab4e8",acc:"#ffb35c",acc2:"#7c8cff",card:"rgba(255,255,255,.07)"},
 med:{name:"طبي",bg:["#06141b","#0e2c3a"],ink:"#e6f4f8",sub:"#93b8c4",acc:"#ff8a7a",acc2:"#3fc1d4",card:"rgba(255,255,255,.07)"},
 paper:{name:"دفتر ورقي",bg:["#f3ead8","#e9dcc0"],ink:"#2a2113",sub:"#6d5c3d",acc:"#b57708",acc2:"#0b7a68",card:"rgba(255,255,255,.65)"}
};
var VID={scenes:[],i:0,playing:false,recording:false,theme:"board",title:"",raf:0,started:0,dur:5000,voice:true,timer:0};

function activeMaterial(){
 if(window.S&&S.A&&S.A.sections&&S.A.sections.length)return S.A;
 return null;
}
function materialFromText(title,text){
 var parts=String(text).split(/\n{2,}/).map(function(x){return x.trim()}).filter(function(x){return x.length>40});
 if(!parts.length)parts=[text];
 var sections=parts.slice(0,14).map(function(p,i){
  var lines=p.split("\n"),t=lines[0].replace(/^#+\s*/,"").trim();
  var body=(t.length<90&&lines.length>1)?lines.slice(1).join(" "):p;
  if(t.length>=90||lines.length<2)t="الفكرة "+(i+1);
  return {title:t,body:body,key:sents(body).slice(0,4).map(function(x){return{text:x}}),terms:[]};
 });
 return {title:title||"مادتي",text:text,sections:sections,concepts:[],terms:[],summary:[]};
}
function localScenes(A,level){
 var scenes=[];
 scenes.push({kind:"intro",title:A.title,bullets:["في هذا الفيديو نمشي على الدرس خطوة خطوة","كل مشهد فكرة واحدة، بمثالها وخلاصتها"],
  say:"أهلاً بك. أنا سكندر، واليوم نشرح معاً: "+A.title+". سنأخذ الدرس فكرة فكرة، بلا استعجال، وفي النهاية نراجع أهم ما مرّ بنا."});
 var secs=A.sections.slice(0,9);
 secs.forEach(function(s,i){
  var keys=(s.key&&s.key.length?s.key.map(function(k){return k.text}):sents(s.body)).filter(Boolean);
  var bullets=keys.slice(0,3).map(function(x){return clip(x,105)});
  if(!bullets.length)bullets=[clip(s.body,105)];
  var terms=(s.terms||[]).slice(0,4).map(function(t){return t.term||t});
  scenes.push({kind:"idea",title:s.title,bullets:bullets,terms:terms,
   say:"المشهد "+(i+1)+": "+s.title+". "+keys.slice(0,3).join(" ")});
 });
 var recap=secs.map(function(s){return s.title}).slice(0,6);
 scenes.push({kind:"recap",title:"الخلاصة في مشهد واحد",bullets:recap.map(function(t){return clip(t,80)}),
  say:"وصلنا للنهاية. مرّ بنا: "+recap.join("، ")+". إن استطعت شرح كل عنوان منها بجملة من عندك، فقد امتلكت الدرس."});
 scenes.push({kind:"outro",title:"الخطوة التالية",bullets:["اختبر نفسك من قسم الاختبارات","أو افتح المخطط الشجري لترى الصورة كاملة","وبالتوفيق يا بطل"],
  say:"لا تتوقف عند المشاهدة. اختبر نفسك الآن، فالاختبار هو ما يثبّت المعلومة. بالتوفيق يا بطل."});
 return scenes;
}
function parseScenes(raw){
 var txt=String(raw||"").replace(/```(?:json)?/gi,"").trim();
 var m=txt.match(/\{[\s\S]*\}/);
 if(m){
  var tries=[m[0],m[0].replace(/,\s*([}\]])/g,"$1").replace(/[“”]/g,'"')];
  for(var ti=0;ti<tries.length;ti++){
   try{
    var j=JSON.parse(tries[ti]),arr=j.scenes||j.مشاهد||[];
    arr=arr.filter(function(x){return x&&(x.title||x.عنوان)}).map(function(x){
     return {kind:x.kind||"idea",title:String(x.title||x.عنوان),
      bullets:(x.bullets||x.نقاط||[]).slice(0,4).map(String),
      terms:(x.terms||[]).slice(0,4).map(String),
      say:String(x.say||x.narration||x.تعليق||x.title||x.عنوان||"")};});
    if(arr.length>=3)return arr;
   }catch(e){}
  }
 }
 /* النموذج كتب شرحاً لا JSON: نحوّل فقراته مشاهد بدل رمي شغله */
 var paras=txt.split(/\n{2,}|(?=^#{1,3}\s)/m).map(function(x){return x.replace(/^#{1,3}\s*/,"").replace(/\*\*/g,"").trim()})
  .filter(function(x){return x.length>60}).slice(0,9);
 if(paras.length>=2)return paras.map(function(x,i){
  var ss=sents(x),title=clip((ss[0]||x).split(/[.:：]/)[0],64);
  return {kind:i===0?"intro":"idea",title:title||("المشهد "+(i+1)),
   bullets:ss.slice(0,3).map(function(y){return clip(y,105)}),terms:[],say:clip(x,900)};});
 throw Error("few scenes");
}

/* رسم المشهد على اللوحة */
function wrap(ctx,text,maxW){
 var words=String(text).split(/\s+/),lines=[],cur="";
 words.forEach(function(w){var t=cur?cur+" "+w:w;
  if(ctx.measureText(t).width>maxW&&cur){lines.push(cur);cur=w}else cur=t});
 if(cur)lines.push(cur);return lines;
}
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function ease(t){return 1-Math.pow(1-clamp(t,0,1),3)}
function drawScene(ctx,W,H,scene,idx,total,t,theme){
 var T=THEMES[theme]||THEMES.board;
 var g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,T.bg[0]);g.addColorStop(1,T.bg[1]);
 ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 /* زخرفة هادئة تتحرك ببطء */
 ctx.save();ctx.globalAlpha=.5;
 for(var i=0;i<26;i++){
  var x=((i*173.3+idx*60+t*14)%(W+80))-40, y=(i*97.7)%H, r=2+(i%4)*1.6;
  ctx.fillStyle=i%5?T.acc2:T.acc;ctx.globalAlpha=.12+(i%5)*.05;
  ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
 }
 ctx.restore();
 ctx.strokeStyle=T.acc2;ctx.globalAlpha=.25;ctx.lineWidth=2;
 ctx.beginPath();ctx.arc(W-90+Math.sin(t*.5)*8,110,150,0,7);ctx.stroke();
 ctx.beginPath();ctx.arc(70,H-60,110,0,7);ctx.stroke();ctx.globalAlpha=1;
 ctx.direction="rtl";ctx.textAlign="right";ctx.textBaseline="alphabetic";
 var R=W-84, fade=ease(t*2.2);
 /* الشريط العلوي */
 ctx.fillStyle=T.acc;ctx.font="800 25px system-ui,'Segoe UI',Tahoma,sans-serif";
 ctx.fillText("سكندر رفيقك التعليمي",R,66);
 ctx.fillStyle=T.sub;ctx.font="700 22px system-ui,Tahoma,sans-serif";ctx.textAlign="left";
 ctx.fillText((idx+1)+" / "+total,84,66);ctx.textAlign="right";
 ctx.fillStyle=T.acc;rr(ctx,R-120*fade,82,120*fade,6,3);ctx.fill();
 var big=(scene.kind==="intro"||scene.kind==="outro");
 var y=big?250:196;
 ctx.save();ctx.globalAlpha=fade;ctx.translate((1-fade)*-46,0);
 ctx.fillStyle=T.ink;ctx.font="800 "+(big?64:50)+"px system-ui,'Segoe UI',Tahoma,sans-serif";
 var tl=wrap(ctx,scene.title,W-190).slice(0,3);
 tl.forEach(function(l){ctx.fillText(l,R,y);y+=big?82:68});
 ctx.restore();
 y+=22;
 (scene.bullets||[]).forEach(function(b,i){
  var a=ease((t-.45-i*.55)*1.6);if(a<=0)return;
  ctx.save();ctx.globalAlpha=a;ctx.translate((1-a)*-60,0);
  ctx.font="600 31px system-ui,'Segoe UI',Tahoma,sans-serif";
  var lines=wrap(ctx,b,W-300).slice(0,2), bh=lines.length*44+30;
  ctx.fillStyle=T.card;rr(ctx,110,y-38,W-194,bh,20);ctx.fill();
  ctx.fillStyle=T.acc;ctx.beginPath();ctx.arc(R-16,y-9,15,0,7);ctx.fill();
  ctx.fillStyle=T.bg[0];ctx.font="800 19px system-ui,Tahoma";ctx.textAlign="center";
  ctx.fillText(String(i+1),R-16,y-2);ctx.textAlign="right";
  ctx.fillStyle=T.ink;ctx.font="600 31px system-ui,'Segoe UI',Tahoma,sans-serif";
  lines.forEach(function(l,k){ctx.fillText(l,R-52,y+2+k*44)});
  ctx.restore();y+=bh+16;
 });
 if(scene.terms&&scene.terms.length&&t>1.6){
  ctx.save();ctx.globalAlpha=ease((t-1.6)*1.5);
  ctx.font="800 23px system-ui,Tahoma,sans-serif";var x=R;
  scene.terms.forEach(function(term){
   var w=ctx.measureText(term).width+36;if(x-w<110)return;
   ctx.strokeStyle=T.acc2;ctx.lineWidth=2;rr(ctx,x-w,H-128,w,44,22);ctx.stroke();
   ctx.fillStyle=T.acc2;ctx.textAlign="center";ctx.fillText(term,x-w/2,H-99);ctx.textAlign="right";
   x-=w+12;});
  ctx.restore();
 }
 /* ترجمة سفلية */
 if(scene.say){
  ctx.fillStyle="rgba(0,0,0,.62)";rr(ctx,90,H-72,W-180,52,16);ctx.fill();
  ctx.fillStyle="#fff";ctx.font="600 24px system-ui,'Segoe UI',Tahoma,sans-serif";ctx.textAlign="center";
  var words=scene.say.split(/\s+/),per=11,seg=Math.min(Math.floor(words.length/per),Math.floor(t/2.4));
  ctx.fillText(clip(words.slice(seg*per,seg*per+per).join(" "),95),W/2,H-38);
  ctx.textAlign="right";
 }
}
function paintVideo(t){
 var c=$("stuCanvas");if(!c)return;
 var ctx=c.getContext("2d");
 if(!VID.scenes.length){
  drawScene(ctx,c.width,c.height,{kind:"intro",title:"فيديو شرح من كتابك أنت",
   bullets:["ارفع مادتك أو الصق نصها أو اكتب اسم الدرس","وأنا أكتب السيناريو وأعلّق بصوتي وأخرج لك ملف فيديو تنزّله"],
   say:"استوديو سكندر جاهز. اختر مادتك من اليمين واضغط اصنع الفيديو."},0,1,t||3,VID.theme);
  return;
 }
 drawScene(ctx,c.width,c.height,VID.scenes[VID.i],VID.i,VID.scenes.length,t||0,VID.theme);
 var p=$("stuProg");if(p)p.style.width=((VID.i+clamp((t||0)/(VID.dur/1000),0,1))/VID.scenes.length*100)+"%";
}
function sceneDur(s){return clamp((s.say||"").split(/\s+/).length*380,4200,13000)}
function stopVideo(silent){
 VID.playing=false;cancelAnimationFrame(VID.raf);clearTimeout(VID.timer);
 if(window.speechSynthesis)speechSynthesis.cancel();
 var b=$("stuPlay");if(b)b.textContent="▶ شغّل بالصوت";
 if(!silent)paintVideo(3);
}
function playScene(i,onDone,speed){
 if(i>=VID.scenes.length){stopVideo();if(onDone)onDone();return}
 VID.i=i;VID.playing=true;VID.dur=sceneDur(VID.scenes[i])/(speed||1);
 document.querySelectorAll(".stu-scene").forEach(function(el,k){el.classList.toggle("on",k===i)});
 var cur=document.querySelector(".stu-scene.on");if(cur)cur.scrollIntoView({block:"nearest"});
 VID.started=performance.now();
 (function loop(){
  if(!VID.playing)return;
  paintVideo((performance.now()-VID.started)/1000*(speed||1));
  VID.raf=requestAnimationFrame(loop);
 })();
 var advanced=false;
 function next(){if(advanced||!VID.playing)return;advanced=true;clearTimeout(VID.timer);playScene(i+1,onDone,speed)}
 if(VID.voice&&window.speechSynthesis&&!VID.recording){
  speechSynthesis.cancel();
  var u=new SpeechSynthesisUtterance(VID.scenes[i].say||VID.scenes[i].title);
  u.lang=/[\u0600-\u06FF]/.test(u.text)?"ar-SA":"en-US";u.rate=1.02;
  var vs=speechSynthesis.getVoices().filter(function(v){return v.lang&&v.lang.indexOf(u.lang.slice(0,2))===0});
  if(vs.length)u.voice=vs[0];
  u.onend=function(){setTimeout(next,350)};
  u.onerror=function(){VID.timer=setTimeout(next,VID.dur)};
  speechSynthesis.speak(u);
  VID.timer=setTimeout(next,VID.dur+14000); /* صمّام أمان لو علّق الصوت */
 }else{
  VID.timer=setTimeout(next,VID.dur);
 }
}
function renderScenes(){
 var box=$("stuScenes");if(!box)return;
 box.innerHTML=VID.scenes.map(function(s,i){
  return '<button class="stu-scene'+(i===VID.i?" on":"")+'" type="button" data-sc="'+i+'"><span class="n">'+(i+1)+'</span><span><b>'+esc(s.title)+'</b><small>'+esc(clip(s.say,120))+"</small></span></button>";
 }).join("");
 box.querySelectorAll("[data-sc]").forEach(function(b){b.onclick=function(){
  stopVideo(true);VID.i=+b.getAttribute("data-sc");VID.dur=sceneDur(VID.scenes[VID.i]);
  renderScenes();paintVideo(3.2);}});
 var total=VID.scenes.reduce(function(a,s){return a+sceneDur(s)},0)/1000;
 $("stuMeta").textContent=VID.scenes.length+" مشهداً · نحو "+Math.round(total/60*10)/10+" دقيقة";
}

async function buildVideo(){
 var btn=$("stuMake"),note=$("stuNote");
 var mode=$("stuSource").value, A=null, topic="";
 btn.disabled=true;
 try{
  if(mode==="material"){
   A=activeMaterial();
   if(!A){note.innerHTML="ما في مادة مفتوحة بعد. ارفع كتابك من الرئيسية، أو اختر «نص ألصقه» هنا، أو اكتب اسم الدرس وأنا أكتب السيناريو من عندي.";return}
  }else if(mode==="text"){
   var tx=$("stuText").value.trim();
   if(tx.length<120){note.textContent="الصق نصاً أطول قليلاً — فقرات الدرس أو تفريغ المحاضرة — عشان يطلع فيديو يستحق المشاهدة.";return}
   A=materialFromText($("stuTitle").value.trim()||"درسي",tx);
  }else{
   topic=$("stuTopic").value.trim();
   if(!topic){note.textContent="اكتب اسم الدرس أو الموضوع أولاً.";return}
  }
  VID.theme=$("stuTheme").value;
  var wantAI=$("stuAI").checked||mode==="topic";
  if(A){VID.scenes=localScenes(A);VID.i=0;VID.title=A.title;renderScenes();paintVideo(3.2);
   note.innerHTML="✓ السيناريو جاهز من مادتك الآن"+(wantAI?" — وأطلب من نموذج المنصة نسخة أعمق بتعليق مكتوب كمعلّم…":". شغّله بالصوت، أو نزّله ملف فيديو.");}
  if(wantAI){
   if(!A)note.textContent="أكتب سيناريو «"+topic+"» الآن بنموذج المنصة… الشرح القوي يأخذ عادة 20 إلى 60 ثانية.";
   await ensure(["study"]);
   var level=$("stuLevel").value;
   var src=A?("المادة التي يشرحها الفيديو، ولا تخرج عنها ولا تخترع حقائق ليست فيها:\n\"\"\"\n"+String(A.text).slice(0,60000)+"\n\"\"\"")
            :("الموضوع: "+topic+". اشرحه من معرفتك شرحاً صحيحاً، وإن كان فيه خلاف علمي أو أرقام تتغير فنبّه في التعليق.");
   var prompt="اكتب سيناريو فيديو تعليمي بالعربية لمستوى "+level+"، بروح معلّم يشرح على سبورة لا بروح ملخّص.\n"+
    "أعد JSON فقط بهذا الشكل: {\"title\":\"...\",\"scenes\":[{\"kind\":\"intro|idea|example|recap|outro\",\"title\":\"عنوان قصير يظهر على الشاشة\",\"bullets\":[\"نقطة قصيرة تظهر على الشاشة، 12 كلمة كحد أقصى\"],\"terms\":[\"مصطلح\"],\"say\":\"التعليق الصوتي كاملاً: 45 إلى 80 كلمة، يشرح ويعطي مثالاً من الحياة ويربط بما قبله، بلا رموز وبلا عناوين لأنه سيُنطق\"}]}\n"+
    "اجعلها 7 إلى 10 مشاهد فقط حتى يكتمل الرد: مقدمة فيها سؤال يشدّ الطالب، ثم مشهد لكل فكرة أساسية، ومشهد مثال محلول، ومشهد أخطاء شائعة، وخلاصة، وخاتمة فيها سؤال يختبر به نفسه. التعليق 35 إلى 65 كلمة للمشهد. الدقة قبل الإطالة: لا رقم ولا حقيقة من خارج المادة إن أعطيتك مادة، وإن لم تعرف فقل ذلك في التعليق. النقاط على الشاشة مختصرة، والشرح الحقيقي في التعليق الصوتي.\n"+src;
   var raw=await gemini(prompt,{max:7000,json:true,temp:0.2});
   VID.scenes=parseScenes(raw);VID.i=0;
   try{VID.title=JSON.parse(raw.match(/\{[\s\S]*\}/)[0]).title||VID.title||topic}catch(e){}
   renderScenes();paintVideo(3.2);
   note.innerHTML="✓ جهز الفيديو بتعليق مكتوب خصيصاً للشرح. شغّله بالصوت، أو نزّله ملفاً يبقى معك بلا نت.";
   if(window.award)award(12,"فيديو شرح جديد");
  }
 }catch(e){
  note.innerHTML=VID.scenes.length
   ? "النموذج ما ردّ هذه المرة ("+esc(clip(e.message,90))+")، لكن سيناريو جهازك فوقك كامل وجاهز للتشغيل والتنزيل."
   : "ما قدرت أكتب السيناريو الآن: "+esc(clip(e.message,140))+" جرّب مرة أخرى، أو الصق نص الدرس فيبني جهازك الفيديو فوراً بلا نت.";
 }finally{btn.disabled=false}
}
function recordVideo(){
 var c=$("stuCanvas"),note=$("stuNote");
 if(!VID.scenes.length){note.textContent="اصنع الفيديو أولاً، ثم نزّله.";return}
 if(!c.captureStream||!window.MediaRecorder){note.textContent="متصفحك ما يدعم تسجيل اللوحة فيديو. جرّب كروم أو إيدج، والتشغيل بالصوت يشتغل عندك الآن على أي حال.";return}
 var mime=["video/webm;codecs=vp9","video/webm","video/mp4"].filter(function(m){return MediaRecorder.isTypeSupported(m)})[0];
 if(!mime){note.textContent="متصفحك ما يدعم صيغة فيديو للتنزيل. التشغيل بالصوت متاح الآن.";return}
 stopVideo(true);VID.recording=true;
 var speed=+$("stuSpeed").value||1.6;
 var chunks=[],rec=new MediaRecorder(c.captureStream(30),{mimeType:mime,videoBitsPerSecond:4500000});
 rec.ondataavailable=function(e){if(e.data.size)chunks.push(e.data)};
 rec.onstop=function(){
  VID.recording=false;
  var blob=new Blob(chunks,{type:mime}),url=URL.createObjectURL(blob);
  var ext=mime.indexOf("mp4")>=0?"mp4":"webm";
  $("stuOut").innerHTML='<div class="media-box" style="margin-top:14px"><video controls playsinline src="'+url+'"></video></div>'+
   '<div class="row" style="margin-top:10px"><a class="btn btn-amber" href="'+url+'" download="sikandar-'+esc((VID.title||"lesson").replace(/[^\w\u0600-\u06FF-]+/g,"-").slice(0,40))+'.'+ext+'">⬇ نزّل ملف الفيديو ('+(Math.round(blob.size/1048576*10)/10)+' ميجا)</a>'+
   '<button class="btn btn-ghost" type="button" id="stuScript">نزّل نص التعليق</button></div>'+
   '<p class="hint" style="margin-top:8px">الملف المنزَّل فيه المشاهد والترجمة مكتوبة على الشاشة، فينفع حتى بلا صوت وبلا نت. التعليق الصوتي تسمعه بزر «شغّل بالصوت» هنا، لأن المتصفحات ما تسمح بتسجيل صوتها داخل الملف.</p>';
  $("stuScript").onclick=function(){
   var txt=(VID.title||"")+"\n\n"+VID.scenes.map(function(s,i){return "المشهد "+(i+1)+": "+s.title+"\n"+(s.bullets||[]).map(function(b){return "- "+b}).join("\n")+"\n\nالتعليق: "+s.say}).join("\n\n---\n\n");
   downloadText(txt,"sikandar-script.txt")};
  note.innerHTML="✓ جهز ملف الفيديو تحتك. نزّله وشاركه مع زملائك إن حبيت.";
  if(window.award)award(15,"فيديو في يدك");
 };
 var total=VID.scenes.reduce(function(a,s){return a+sceneDur(s)},0)/speed/1000;
 note.innerHTML="أُخرج الفيديو الآن مشهداً مشهداً — نحو "+Math.round(total)+" ثانية. خلّ الصفحة مفتوحة قدامك.";
 rec.start(500);
 playScene(0,function(){setTimeout(function(){if(rec.state!=="inactive")rec.stop()},400)},speed);
}
function downloadText(txt,name){
 var a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob(["\ufeff"+txt],{type:"text/plain;charset=utf-8"}));
 a.download=name;document.body.appendChild(a);a.click();
 setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500);
}

/* ---------- ملخّص المقالات البحثية ---------- */
var CUES={
 aim:/(هدف|تهدف|يهدف|غرض|سؤال البحث|مشكلة|aim|objective|purpose|we investigate|this (study|paper) (examines|explores|aims))/i,
 method:/(منهج|طريقة|عينة|مشارك|استبيان|تجربة|مقابلة|تحليل البيانات|method|sample|participants|survey|experiment|dataset|randomi[sz]ed)/i,
 result:/(أظهرت|بينت|وجد|النتائج|result|found|showed|revealed|significant|دالة إحصائياً)/i,
 concl:/(خلاصة|نستنتج|توصي|يوصي|conclusion|conclude|recommend|implications|في الختام)/i,
 limit:/(محدود|قيد|قيود|limitation|caveat|future (work|research)|بحوث مستقبلية)/i
};
function pickCue(ss,re,n){
 return ss.map(function(s,i){return{s:s,i:i,sc:(re.test(s)?3:0)+(s.length>70&&s.length<340?1:0)}})
  .filter(function(x){return x.sc>=3}).sort(function(a,b){return b.sc-a.sc||a.i-b.i}).slice(0,n)
  .sort(function(a,b){return a.i-b.i}).map(function(x){return x.s});
}
function keyTerms(text,n){
 var stop="في من إلى على أن إن ما لا لم لن هو هي كان كانت يكون هذا هذه ذلك التي الذي مع عن عند بعد قبل بين غير أكثر كما قد لقد تم يتم يمكن أو ثم إذا لو كل أي أيضا كذلك له لها به بها منه منها عليه عليها فيه فيها the a an and or of to in is are was were be been for with on at by from as that this it its we our their they can may not also more than then these those which who whom into over under between".split(" ");
 var f={};
 String(text).toLowerCase().replace(/[^\p{L}\s-]/gu," ").split(/\s+/).forEach(function(w){
  if(w.length<4||stop.indexOf(w)>=0)return;f[w]=(f[w]+1)||1});
 return Object.keys(f).sort(function(a,b){return f[b]-f[a]}).slice(0,n||10);
}
function schLocal(title,text){
 var ss=sents(text), words=text.split(/\s+/).length;
 var nums=[];
 ss.forEach(function(s){var m=s.match(/\d[\d.,]*\s*(%|٪|مليون|ألف|mg|kg|ملغ|سنة|عاماً|p\s*[<=>]\s*[\d.]+)?/g);
  if(m&&/\d/.test(s)&&s.length<320&&nums.length<6)nums.push({n:m.slice(0,3),s:s})});
 return {title:title,words:words,read:Math.max(1,Math.round(words/180)),
  one:ss.slice(0,2).join(" "),
  aim:pickCue(ss,CUES.aim,2),method:pickCue(ss,CUES.method,3),
  result:pickCue(ss,CUES.result,4),concl:pickCue(ss,CUES.concl,2),
  limit:pickCue(ss,CUES.limit,2),nums:nums,terms:keyTerms(text,12),
  abstract:ss.slice(0,5)};
}
function schCard(cls,icon,h,items,empty,wide){
 var body=items&&items.length
  ? (typeof items==="string"?"<p>"+esc(items)+"</p>":"<ul>"+items.map(function(x){return "<li>"+esc(x)+"</li>"}).join("")+"</ul>")
  : '<p class="hint">'+esc(empty)+"</p>";
 return '<div class="sch-card'+(wide?" wide":"")+'" style="--k:var(--c'+cls+');--ks:var(--c'+cls+'s)"><h4>'+icon+" "+esc(h)+'</h4><div class="in">'+body+"</div></div>";
}
function renderScholar(r){
 return '<div class="stat-row" style="margin-top:14px">'+
  '<div class="stat"><b>'+r.words.toLocaleString("ar-EG-u-nu-latn")+'</b><span>كلمة في المقال</span></div>'+
  '<div class="stat"><b>'+r.read+'</b><span>دقيقة قراءة كاملة</span></div>'+
  '<div class="stat"><b>٢</b><span>دقيقتان لهذه البطاقة</span></div>'+
  '<div class="stat"><b>'+r.nums.length+'</b><span>رقماً يستحق الحفظ</span></div></div>'+
  '<div class="sch-cards">'+
  schCard(0,"🎯","المقال في سطرين",r.one,"",true)+
  schCard(1,"❓","السؤال والهدف",r.aim,"ما لقيت جملة هدف صريحة في النص الملصوق.")+
  schCard(3,"🧪","الطريقة والعينة",r.method,"ما ظهر وصف منهج واضح — يمكن الملخص وحده هو الملصوق.")+
  schCard(5,"📈","أهم النتائج",r.result,"ما لقيت نتائج مصرّحاً بها في هذا النص.")+
  schCard(2,"🔢","الأرقام التي تُسأل عنها",r.nums.length?null:null,"لا أرقام بارزة في النص.") .replace('<p class="hint">لا أرقام بارزة في النص.</p>',
     r.nums.length?"<ul>"+r.nums.map(function(x){return "<li>"+x.n.map(function(n){return '<span class="sch-num">'+esc(n.trim())+"</span>"}).join(" ")+" "+esc(clip(x.s,190))+"</li>"}).join("")+"</ul>":'<p class="hint">لا أرقام بارزة في النص.</p>')+
  schCard(4,"✅","الخلاصة والتوصيات",r.concl,"ما في خلاصة صريحة في الجزء الملصوق.")+
  schCard(6,"⚠️","حدود الدراسة",r.limit,"المقال ما ذكر حدوده في هذا النص — وهذي نفسها ملاحظة نقدية تنفعك في المناقشة.")+
  '<div class="sch-card wide" style="--k:var(--c1);--ks:var(--c1s)"><h4>🔑 المصطلحات المفتاحية</h4><div class="in">'+
   r.terms.map(function(t){return '<span class="kw">'+esc(t)+"</span>"}).join("")+"</div></div></div>";
}

/* ---------- مولّد الملخصات ---------- */
function makeSummary(A,len,fmt){
 var per={line:1,para:2,page:4,deep:7}[len]||2;
 var secs=A.sections.map(function(s){
  var k=(s.key&&s.key.length?s.key.map(function(x){return x.text}):sents(s.body)).slice(0,len==="line"?1:per);
  return {t:s.title,k:k,terms:(s.terms||[]).slice(0,5).map(function(t){return t.term||t})}});
 if(len==="line")return {html:'<div class="idea"><b>'+esc(A.title)+" — في سطور</b><p>"+
   secs.map(function(s){return esc(s.k[0]||"")}).filter(Boolean).join(" ")+"</p></div>",
   text:secs.map(function(s){return s.k[0]||""}).join(" ")};
 if(fmt==="qa"){
  var items=secs.flatMap(function(s){return s.k.slice(0,2).map(function(k){return{q:s.t,a:k}})});
  return {html:items.map(function(x,i){return '<details class="fold"><summary>'+(i+1)+". ما أهم ما في «"+esc(clip(x.q,60))+'»؟</summary><div class="in">'+esc(x.a)+"</div></details>"}).join(""),
   text:items.map(function(x,i){return (i+1)+". "+x.q+"\n"+x.a}).join("\n\n")};
 }
 if(fmt==="cards"){
  return {html:'<div class="sch-cards">'+secs.map(function(s,i){
    return schCard(i%7,"🃏",s.t,s.k,"")}).join("")+"</div>",
   text:secs.map(function(s){return s.t+"\n"+s.k.map(function(k){return "- "+k}).join("\n")}).join("\n\n")};
 }
 if(fmt==="night"){
  return {html:'<div class="keybox"><b>🌙 ورقة ليلة الاختبار — '+esc(A.title)+"</b>"+
    secs.map(function(s){return '<div class="concept"><b>'+esc(s.t)+'</b><ul style="margin:6px 0 0;padding-inline-start:20px">'+
     s.k.slice(0,3).map(function(k){return "<li>"+esc(clip(k,190))+"</li>"}).join("")+"</ul>"+
     (s.terms.length?'<p style="margin-top:6px">'+s.terms.map(function(t){return '<span class="kw">'+esc(t)+"</span>"}).join("")+"</p>":"")+"</div>"}).join("")+"</div>",
   text:secs.map(function(s){return s.t+"\n"+s.k.map(function(k){return "- "+k}).join("\n")}).join("\n\n")};
 }
 return {html:secs.map(function(s,i){
   return '<details class="sk-sec s'+(i%7)+'" open><summary>'+esc(s.t)+'</summary><div class="sk-sec-in"><div class="sk-md">'+
    (fmt==="points"?"<ul>"+s.k.map(function(k){return "<li>"+esc(k)+"</li>"}).join("")+"</ul>"
                  :s.k.map(function(k){return "<p>"+esc(k)+"</p>"}).join(""))+
    "</div></div></details>"}).join(""),
  text:secs.map(function(s){return s.t+"\n"+s.k.join("\n")}).join("\n\n")};
}

/* ---------- لقيمات تعليمية ---------- */
var BITE={cards:[],i:0,done:{}};
function buildBites(A){
 var cards=[];
 A.sections.forEach(function(s){
  var k=(s.key&&s.key.length?s.key.map(function(x){return x.text}):sents(s.body));
  if(k.length)cards.push({k:"فكرة في دقيقة",t:s.title,p:k.slice(0,2).join(" "),
    q:"قبل ما تقلب: اشرح «"+clip(s.title,50)+"» بجملة واحدة من عندك، بصوت عالٍ إن قدرت."});
  (s.terms||[]).slice(0,2).forEach(function(t){
   cards.push({k:"مصطلح",t:t.term||t,p:t.text||"",q:"وين شفت هالمصطلح قبل؟ اربطه بمثال من حياتك."})});
 });
 return cards.slice(0,24);
}
function paintBite(){
 var box=$("biteBox");if(!box)return;
 if(!BITE.cards.length){box.innerHTML='<p class="hint">ارفع مادة أولاً، وأنا أقطّعها لك لقيمات: كل لقمة فكرة واحدة في دقيقة، وسؤال صغير يثبّتها. خمس لقيمات في اليوم أثبت من ثلاث ساعات ليلة الاختبار.</p>';return}
 var c=BITE.cards[BITE.i];
 box.innerHTML='<div class="bite-dots" style="margin-bottom:12px">'+BITE.cards.map(function(_,i){
   return '<i class="'+(i===BITE.i?"on":BITE.done[i]?"done":"")+'"></i>'}).join("")+"</div>"+
  '<div class="bite-card"><span class="k">'+esc(c.k)+" · "+(BITE.i+1)+" من "+BITE.cards.length+"</span><h3>"+esc(c.t)+"</h3><p>"+esc(c.p)+'</p><p style="margin-top:auto;color:#ffd98a;font-weight:700">💭 '+esc(c.q)+"</p></div>"+
  '<div class="row" style="margin-top:12px"><button class="btn btn-ghost" type="button" id="bitePrev">السابقة</button>'+
  '<button class="btn btn-teal" type="button" id="biteDone">فهمتها، اللي بعدها ←</button>'+
  '<span class="hint" id="biteScore">'+Object.keys(BITE.done).length+" لقمة أتممتها في هذه الجلسة</span></div>";
 $("bitePrev").onclick=function(){BITE.i=Math.max(0,BITE.i-1);paintBite()};
 $("biteDone").onclick=function(){
  if(!BITE.done[BITE.i]){BITE.done[BITE.i]=1;if(window.award)award(4,"لقمة تعليمية")}
  if(BITE.i<BITE.cards.length-1)BITE.i++;
  else if(window.toast)toast("🎉 خلّصت لقيمات اليوم كلها. <b>ارجع بكرة لخمس جديدة</b>");
  paintBite()};
}

/* ---------- حالة محرك المنصة ---------- */
async function checkEngine(){
 var dot=$("engDot"),txt=$("engText");if(!dot)return;
 dot.className="eng-dot";txt.textContent="أفحص المحرك الآن…";
 var t0=performance.now();
 try{
  var r=await fetch("https://iskandar-ai.bassnet553.workers.dev/",{headers:{"Accept":"application/json"}});
  var ms=Math.round(performance.now()-t0),j=await r.json().catch(function(){return{}});
  if(!r.ok)throw Error("HTTP "+r.status);
  var provs=j.providers||j.models||j.chain||[];
  if(provs&&!Array.isArray(provs))provs=Object.keys(provs);
  dot.className="eng-dot ok";
  txt.innerHTML="<b>المحرك شغّال</b> — ردّ في "+ms+" مللي ثانية."+
   (provs.length?" النماذج المربوطة الآن: <b>"+esc(provs.join(" · "))+"</b>.":"")+
   " لو تعب نموذج أو خلصت حصته، تنتقل المنصة للي بعده وحدها، ولو انقطع النت كله يكمل محرك جهازك الشغل.";
 }catch(e){
  dot.className="eng-dot bad";
  txt.innerHTML="ما وصلت للمحرك الآن ("+esc(clip(e.message,70))+") — غالباً النت. <b>المنصة ما توقفت:</b> الشرح والملخصات والاختبارات والفيديو والأطلس تشتغل على جهازك بلا نت أصلاً.";
 }
}

/* ================= الأطلس الطبي ================= */
var ORGANS={
 brain:{n:"الدماغ",lat:"Cerebrum",sys:"nervous",f:"مركز القيادة: التفكير والذاكرة والحركة والإحساس، ويستهلك نحو خمس طاقة جسمك رغم أنه ٢٪ من وزنك.",
  facts:[["الوزن","نحو ١٫٤ كغ"],["الخلايا العصبية","نحو ٨٦ ملياراً"],["أقسامه","فصوص جبهية وجدارية وصدغية وقذالية"],["يُسأل عنه","منطقة بروكا للنطق، والقشرة الحركية أمام التلم المركزي"]]},
 heart:{n:"القلب",lat:"Cor",sys:"circ",f:"مضخة عضلية بأربع حجرات: يمينه يرسل الدم للرئتين، ويساره يضخّه للجسم كله. نبضتك الواحدة تدفع نحو ٧٠ ملليلتراً.",
  facts:[["النبض الطبيعي","٦٠–١٠٠ في الدقيقة"],["الناتج القلبي","نحو ٥ لترات/دقيقة وقت الراحة"],["الصمامات","ثلاثي الشرف، رئوي، تاجي، أبهري"],["يُسأل عنه","ترتيب مرور الدم، والعقدة الجيبية الأذينية منظم النبض"]]},
 lungs:{n:"الرئتان",lat:"Pulmones",sys:"resp",f:"هنا يتبادل الدم ثاني أكسيد الكربون بالأكسجين عبر ملايين الحويصلات، ومساحتها لو فُردت قاربت ملعب تنس.",
  facts:[["الحويصلات","نحو ٤٨٠ مليوناً"],["الفصوص","اليمنى ثلاثة، واليسرى اثنان"],["التنفس","١٢–٢٠ مرة في الدقيقة"],["يُسأل عنه","لماذا اليسرى أصغر؟ لأن القلب يزاحمها"]]},
 liver:{n:"الكبد",lat:"Hepar",sys:"digest",f:"مصنع الجسم ومصفاته: يصنع الصفراء والبروتينات، ويخزّن الجليكوجين، ويبطل السموم والأدوية.",
  facts:[["الوزن","نحو ١٫٥ كغ، أكبر عضو داخلي"],["إمداده","دم من الشريان الكبدي والوريد البابي"],["وظائفه","أكثر من ٥٠٠ وظيفة معروفة"],["يُسأل عنه","الدورة البابية، وأنه يتجدد بعد استئصال جزء منه"]]},
 stomach:{n:"المعدة",lat:"Gaster",sys:"digest",f:"كيس عضلي يخلط الطعام بالحمض والإنزيمات ويحوّله إلى كيموس، وبطانتها تجدّد نفسها باستمرار حتى لا تهضم نفسها.",
  facts:[["الحموضة","pH بين ١٫٥ و٣٫٥"],["سعتها","نحو لتر واحد"],["إنزيمها","الببسين لهضم البروتين"],["يُسأل عنه","الخلايا الجدارية تفرز الحمض والعامل الداخلي"]]},
 intestines:{n:"الأمعاء",lat:"Intestinum",sys:"digest",f:"الدقيقة تمتص أغلب الغذاء عبر خملات تزيد مساحتها أضعافاً، والغليظة تمتص الماء وتسكنها بكتيريا تنفعك.",
  facts:[["الدقيقة","نحو ٦ أمتار"],["الغليظة","نحو ١٫٥ متر"],["الامتصاص","٩٠٪ في الدقيقة"],["يُسأل عنه","الاثنا عشر يلتقي فيه الصفراء وعصارة البنكرياس"]]},
 kidneys:{n:"الكليتان",lat:"Renes",sys:"urinary",f:"فلترا الدم ومنظّما الماء والأملاح والضغط. ترشّحان نحو ١٨٠ لتراً في اليوم ويعيدان امتصاص أكثره.",
  facts:[["النيفرونات","نحو مليون في كل كلية"],["البول اليومي","١–٢ لتر"],["هرموناتها","الرينين والإريثروبويتين"],["يُسأل عنه","نظام الرينين-أنجيوتنسين في رفع الضغط"]]},
 bladder:{n:"المثانة",lat:"Vesica urinaria",sys:"urinary",f:"خزان عضلي مرن يجمع البول من الحالبين، وجداره يتمدد كثيراً قبل أن تشعر بالحاجة.",
  facts:[["سعتها","٤٠٠–٦٠٠ ملليلتر"],["عضلتها","النافصة (Detrusor)"],["يُسأل عنه","التحكم الإرادي في العضلة العاصرة الخارجية"],["ملاحظة","تقع خلف عظم العانة مباشرة"]]},
 skull:{n:"الجمجمة",lat:"Cranium",sys:"skeletal",f:"اثنان وعشرون عظماً تحمي الدماغ وتشكّل الوجه، والفك السفلي وحده المتحرك فيها.",
  facts:[["العظام","٢٢ عظماً"],["الدرزات","مفاصل ليفية ثابتة"],["يُسأل عنه","اليافوخ عند الرضيع، والثقبة الكبرى لمرور النخاع"],["أقوى ما فيها","العظم الصدغي حول الأذن"]]},
 ribs:{n:"القفص الصدري",lat:"Costae",sys:"skeletal",f:"اثنا عشر زوجاً من الأضلاع تحمي القلب والرئتين، وتتحرك مع كل شهيق لتوسّع الصدر.",
  facts:[["الأضلاع","١٢ زوجاً"],["الحقيقية","السبعة الأولى تصل للقص"],["يُسأل عنه","الحيز بين الأضلاع وموضع الحزمة العصبية الوعائية"],["القص","علامته زاوية لويس عند الضلع الثاني"]]},
 spine:{n:"العمود الفقري",lat:"Columna vertebralis",sys:"skeletal",f:"عمود جسمك وحامي النخاع الشوكي، وانحناءاته الأربعة توزّع الوزن وتمتص الصدمات.",
  facts:[["الفقرات","٧ عنقية، ١٢ صدرية، ٥ قطنية"],["الأقراص","غضروفية بين الفقرات"],["يُسأل عنه","الأطلس والمحور، وانزلاق القرص القطني"],["النخاع ينتهي","عند L1–L2 تقريباً"]]},
 pelvis:{n:"الحوض",lat:"Pelvis",sys:"skeletal",f:"حلقة عظمية تنقل وزن الجذع إلى الساقين وتحمي أعضاء الحوض، وحوض المرأة أوسع ليناسب الولادة.",
  facts:[["عظامه","الحرقفة والإسك والعانة والعجز"],["المفصل","الحرقفي العجزي"],["يُسأل عنه","الفروق بين حوض الرجل والمرأة"],["علامة سريرية","الشوكة الحرقفية الأمامية"]]},
 femur:{n:"عظم الفخذ",lat:"Femur",sys:"skeletal",f:"أطول عظامك وأقواها، ورأسه الكروي يدخل في حق الحوض فيعطي ساقك حرية دوران واسعة.",
  facts:[["الطول","نحو ربع طول الجسم"],["الزاوية","عنقه مائل نحو ١٢٥ درجة"],["يُسأل عنه","كسر عنق الفخذ عند كبار السن"],["يتحمل","أضعاف وزن الجسم"]]},
 muscles:{n:"العضلات الهيكلية",lat:"Musculi",sys:"muscle",f:"أكثر من ستمئة عضلة تحرّك عظامك بأزواج متعاكسة: واحدة تشدّ والأخرى ترخي، والأمر كله بإشارة عصبية.",
  facts:[["عددها","أكثر من ٦٠٠"],["نسبتها","نحو ٤٠٪ من وزن الجسم"],["الأقوى عضاً","الماضغة"],["يُسأل عنه","الوحدة الحركية ونظرية الخيوط المنزلقة"]]},
 aorta:{n:"الأبهر (الشريان الأورطي)",lat:"Aorta",sys:"circ",f:"أكبر شرايينك: يخرج من البطين الأيسر، يقوّس فوق القلب، ثم ينزل موزّعاً الدم على كل عضو.",
  facts:[["قطره","نحو ٢٫٥ سم"],["فروعه الكبرى","السباتيان وتحت الترقوة"],["يُسأل عنه","قوس الأبهر وفروعه الثلاثة بالترتيب"],["جداره","مرن يمتص دفقة كل نبضة"]]},
 nerves:{n:"النخاع الشوكي والأعصاب",lat:"Medulla spinalis",sys:"nervous",f:"الطريق السريع بين دماغك وجسمك، وفيه تُحسم المنعكسات السريعة قبل أن يصل الخبر إلى الدماغ أصلاً.",
  facts:[["الأعصاب الشوكية","٣١ زوجاً"],["السرعة","حتى ١٢٠ متراً/ثانية"],["يُسأل عنه","القوس المنعكس، والقطاعات الجلدية"],["ينتهي عند","L1–L2 ثم ذيل الفرس"]]},
 trachea:{n:"الرغامى (القصبة الهوائية)",lat:"Trachea",sys:"resp",f:"أنبوب تدعمه حلقات غضروفية على شكل C فلا ينطبق، ويتفرع إلى قصبتين، اليمنى منهما أشد انحداراً.",
  facts:[["الطول","نحو ١٠–١٢ سم"],["التفرع","عند زاوية لويس T4/T5"],["يُسأل عنه","الجسم الغريب يذهب غالباً للقصبة اليمنى"],["بطانته","أهداب تدفع المخاط للأعلى"]]},
 diaphragm:{n:"الحجاب الحاجز",lat:"Diaphragma",sys:"resp",f:"عضلة التنفس الأولى: تنقبض فتتسطح فيتوسع الصدر ويدخل الهواء، وهي أيضاً الحدّ بين الصدر والبطن.",
  facts:[["عصبها","الحجابي C3–C5"],["فتحاتها","الأبهر والمريء والوريد الأجوف"],["يُسأل عنه","«C3,4,5 keep the diaphragm alive»"],["الفواق","انقباضات مفاجئة فيها"]]},
 pancreas:{n:"البنكرياس",lat:"Pancreas",sys:"digest",f:"غدتان في واحدة: عصارة هاضمة إلى الاثني عشر، وإنسولين وجلوكاجون إلى الدم لضبط السكر.",
  facts:[["جزر لانجرهانز","بيتا للإنسولين، ألفا للجلوكاجون"],["يُسأل عنه","السكري من النوع الأول تلف خلايا بيتا"],["موضعه","خلف المعدة، رأسه في انحناء الاثني عشر"],["إنزيماته","ليباز وأميليز وتربسين"]]},
 spleen:{n:"الطحال",lat:"Splen",sys:"circ",f:"مصفاة الدم ومقبرة الكريات الحمراء الهرمة، وفيه تنضج خلايا مناعية وتصفّى البكتيريا المغلّفة.",
  facts:[["موضعه","تحت الأضلاع ٩–١١ يساراً"],["يُسأل عنه","تمزقه بعد ضربة على يسار البطن"],["وظيفته","تنقية الدم والمناعة"],["بلا طحال","يعيش الإنسان، مع حذر من عدوى معينة"]]}
};
var SYSTEMS=[["all","الجسم كله"],["skeletal","🦴 الهيكلي"],["muscle","💪 العضلي"],["circ","🫀 الدوري"],
 ["resp","🫁 التنفسي"],["digest","🍽 الهضمي"],["nervous","🧠 العصبي"],["urinary","💧 البولي"]];
var ATL={sys:"all",sel:null,quiz:null,score:0,asked:0,skin:22,rot:0,zoom:1,labels:true};

function bodySVG(){
 var ribs="",spine="",nerves="",gut="";
 for(var i=0;i<9;i++){
  var y=176+i*15, w=52+Math.sin(i/8*Math.PI)*34;
  ribs+='<path d="M200 '+y+' C '+(200-w*.55)+' '+(y-6)+' '+(200-w)+' '+(y+6)+' '+(200-w+6)+' '+(y+26)+'" /><path d="M200 '+y+' C '+(200+w*.55)+' '+(y-6)+' '+(200+w)+' '+(y+6)+' '+(200+w-6)+' '+(y+26)+'" />';
 }
 for(var j=0;j<20;j++){var yy=128+j*14.5,ww=j<7?15:j<15?19:24;
  spine+='<rect x="'+(200-ww/2)+'" y="'+yy+'" width="'+ww+'" height="10" rx="4"/>';
  if(j>1&&j<18)nerves+='<path d="M200 '+(yy+5)+' C 168 '+(yy+8)+' 148 '+(yy+20)+' '+(128-(j%3)*8)+' '+(yy+38)+'"/><path d="M200 '+(yy+5)+' C 232 '+(yy+8)+' 252 '+(yy+20)+' '+(272+(j%3)*8)+' '+(yy+38)+'"/>';
 }
 for(var k=0;k<5;k++){var gy=382+k*19;
  gut+='<path d="M162 '+gy+' q 19 -15 38 0 q 19 15 38 0" />';}
 return ''+
 '<svg id="atlSvg" viewBox="0 0 400 780" role="img" aria-label="نموذج تشريحي تفاعلي لجسم الإنسان">'+
 '<defs>'+
 '<radialGradient id="gSkin" cx="42%" cy="30%"><stop offset="0" stop-color="#f0c9a8"/><stop offset=".62" stop-color="#d9a37c"/><stop offset="1" stop-color="#b57c56"/></radialGradient>'+
 '<radialGradient id="gHeart" cx="38%" cy="28%"><stop offset="0" stop-color="#ff8d7d"/><stop offset=".55" stop-color="#d63b34"/><stop offset="1" stop-color="#8e1712"/></radialGradient>'+
 '<radialGradient id="gLung" cx="40%" cy="25%"><stop offset="0" stop-color="#f2a9b4"/><stop offset=".6" stop-color="#c96174"/><stop offset="1" stop-color="#8c3446"/></radialGradient>'+
 '<radialGradient id="gLiver" cx="40%" cy="25%"><stop offset="0" stop-color="#b5563f"/><stop offset="1" stop-color="#6d2417"/></radialGradient>'+
 '<radialGradient id="gBone" cx="40%" cy="30%"><stop offset="0" stop-color="#fdf6e3"/><stop offset="1" stop-color="#cbb98f"/></radialGradient>'+
 '<radialGradient id="gBrain" cx="40%" cy="28%"><stop offset="0" stop-color="#f4c3c8"/><stop offset="1" stop-color="#c97f8d"/></radialGradient>'+
 '<radialGradient id="gMuscle" cx="40%" cy="25%"><stop offset="0" stop-color="#d45a4e"/><stop offset="1" stop-color="#8a241c"/></radialGradient>'+
 '<radialGradient id="gGut" cx="40%" cy="25%"><stop offset="0" stop-color="#eda08c"/><stop offset="1" stop-color="#b05a44"/></radialGradient>'+
 '<filter id="atlSoft" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#000" flood-opacity=".45"/></filter>'+
 '<filter id="atlGrain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .55 .55 .55 0 0"/></filter>'+
 '<linearGradient id="gSheen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".38" stop-color="#fff" stop-opacity=".20"/><stop offset=".62" stop-color="#fff" stop-opacity="0"/></linearGradient>'+
 '<clipPath id="atlClip"><path d="M200 108 C160 108 128 122 116 150 C104 178 112 230 118 292 C122 340 130 392 140 430 L146 486 C148 512 172 522 200 522 C228 522 252 512 254 486 L260 430 C270 392 278 340 282 292 C288 230 296 178 284 150 C272 122 240 108 200 108Z"/><ellipse cx="200" cy="60" rx="43" ry="54"/><path d="M146 470 C140 560 142 650 150 728 L186 726 C192 650 194 570 196 500Z"/><path d="M254 470 C260 560 258 650 250 728 L214 726 C208 650 206 570 204 500Z"/></clipPath>'+
 '</defs>'+
 '<ellipse cx="200" cy="752" rx="118" ry="15" fill="#000" opacity=".38"/>'+
 '<g id="atlBody" filter="url(#atlSoft)">'+

 /* الجلد */
 '<g id="atlSkin" fill="url(#gSkin)">'+
  '<path d="M200 108 C160 108 128 122 116 150 C104 178 112 230 118 292 C122 340 130 392 140 430 L146 486 C148 512 172 522 200 522 C228 522 252 512 254 486 L260 430 C270 392 278 340 282 292 C288 230 296 178 284 150 C272 122 240 108 200 108Z"/>'+
  '<path d="M122 138 C96 148 82 184 76 244 L66 356 C64 384 70 408 82 410 C94 412 98 388 102 360 L116 250 C120 210 126 176 134 156Z"/>'+
  '<path d="M278 138 C304 148 318 184 324 244 L334 356 C336 384 330 408 318 410 C306 412 302 388 298 360 L284 250 C280 210 274 176 266 156Z"/>'+
  '<path d="M146 470 C140 560 142 650 150 728 C152 748 182 748 186 726 C192 650 194 570 196 500Z"/>'+
  '<path d="M254 470 C260 560 258 650 250 728 C248 748 218 748 214 726 C208 650 206 570 204 500Z"/>'+
  '<rect x="184" y="92" width="32" height="34" rx="12"/>'+
  '<ellipse cx="200" cy="60" rx="43" ry="54"/>'+
 '</g>'+

 /* العضلات */
 '<g class="atl-layer" data-sys="muscle"><g class="atl-organ" data-organ="muscles" fill="url(#gMuscle)">'+
  '<path d="M200 140 C168 132 140 142 132 168 C140 196 172 204 198 196Z"/><path d="M200 140 C232 132 260 142 268 168 C260 196 228 204 202 196Z"/>'+
  '<path d="M176 210 h20 v120 c0 14-20 14-20 0Z"/><path d="M204 210 h20 v120 c0 14-20 14-20 0Z"/>'+
  '<g stroke="#6d1a13" stroke-width="3" opacity=".65"><path d="M176 248h48M176 286h48M176 322h48"/></g>'+
  '<path d="M128 150 C104 160 94 196 92 240 L118 246 C122 208 128 178 140 162Z"/><path d="M272 150 C296 160 306 196 308 240 L282 246 C278 208 272 178 260 162Z"/>'+
  '<path d="M150 490 C146 550 150 600 162 636 C178 606 186 550 188 496Z"/><path d="M250 490 C254 550 250 600 238 636 C222 606 214 550 212 496Z"/>'+
  '<path d="M132 214 C126 280 132 340 144 388 L168 380 C158 322 156 268 162 220Z"/><path d="M268 214 C274 280 268 340 256 388 L232 380 C242 322 244 268 238 220Z"/>'+
 '</g></g>'+

 /* الهيكل */
 '<g class="atl-layer" data-sys="skeletal" stroke="url(#gBone)" fill="url(#gBone)">'+
  '<g class="atl-organ" data-organ="skull"><path d="M200 8 C170 8 156 34 157 62 C158 82 166 92 174 98 L176 112 h48 l2-14 C234 92 242 82 243 62 C244 34 230 8 200 8Z"/>'+
  '<g fill="#2b2118" stroke="none"><ellipse cx="183" cy="68" rx="9" ry="11"/><ellipse cx="217" cy="68" rx="9" ry="11"/><path d="M200 76 l7 16 h-14Z"/></g>'+
  '<g stroke="#a08a5e" stroke-width="2"><path d="M182 112v10M191 112v11M200 112v11M209 112v11M218 112v10"/></g></g>'+
  '<g class="atl-organ" data-organ="spine" stroke="#b7a075" stroke-width="1.5">'+spine+'</g>'+
  '<g class="atl-organ" data-organ="ribs" fill="none" stroke-width="7" stroke-linecap="round">'+ribs+
  '<path d="M200 158 v140" stroke-width="13"/></g>'+
  '<g fill="none" stroke-width="9" stroke-linecap="round"><path d="M200 146 L132 158 M200 146 L268 158"/><path d="M126 162 L104 262 L88 386"/><path d="M274 162 L296 262 L312 386"/></g>'+
  '<g class="atl-organ" data-organ="pelvis"><path d="M200 424 C168 412 140 422 136 452 C133 478 152 496 176 500 L186 478 h28 l10 22 C248 496 267 478 264 452 C260 422 232 412 200 424Z"/>'+
  '<g fill="#0a1e26" stroke="none" opacity=".55"><ellipse cx="172" cy="468" rx="13" ry="17"/><ellipse cx="228" cy="468" rx="13" ry="17"/></g></g>'+
  '<g class="atl-organ" data-organ="femur" fill="none" stroke-width="13" stroke-linecap="round"><path d="M172 492 L168 612"/><path d="M228 492 L232 612"/></g>'+
  '<g fill="none" stroke-width="9" stroke-linecap="round"><circle cx="168" cy="622" r="11" fill="url(#gBone)"/><circle cx="232" cy="622" r="11" fill="url(#gBone)"/><path d="M168 632 L164 732 M232 632 L236 732"/></g>'+
 '</g>'+

 /* العصبي */
 '<g class="atl-layer" data-sys="nervous">'+
  '<g class="atl-organ" data-organ="nerves" fill="none" stroke="#f2c14e" stroke-linecap="round">'+
   '<path d="M200 96 V430" stroke-width="9"/><g stroke-width="3" opacity=".85">'+nerves+
   '<path d="M200 150 C150 170 116 220 100 300 L88 392"/><path d="M200 150 C250 170 284 220 300 300 L312 392"/>'+
   '<path d="M200 430 C178 500 170 600 166 724"/><path d="M200 430 C222 500 230 600 234 724"/></g></g>'+
  '<g class="atl-organ" data-organ="brain"><path d="M200 14 C174 10 158 30 160 54 C150 66 158 88 176 92 C182 104 196 106 200 98 C204 106 218 104 224 92 C242 88 250 66 240 54 C242 30 226 10 200 14Z" fill="url(#gBrain)"/>'+
   '<g fill="none" stroke="#a95d6d" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M200 16 V96"/><path d="M172 30 q14 8 4 20 q-10 12 6 18"/><path d="M228 30 q-14 8-4 20 q10 12-6 18"/><path d="M168 78 q16-6 24 6M232 78 q-16-6-24 6"/></g></g>'+
 '</g>'+

 /* التنفسي */
 '<g class="atl-layer" data-sys="resp">'+
  '<g class="atl-organ" data-organ="trachea"><path d="M200 100 V178" stroke="#e8b7a4" stroke-width="15" stroke-linecap="round"/>'+
   '<g stroke="#c98a74" stroke-width="3"><path d="M191 116h18M191 130h18M191 144h18M191 158h18"/></g>'+
   '<path d="M200 178 L164 214 M200 178 L238 212" stroke="#e8b7a4" stroke-width="10" stroke-linecap="round"/></g>'+
  '<g class="atl-organ atl-lungs" data-organ="lungs" fill="url(#gLung)">'+
   '<path d="M188 182 C150 168 122 196 120 246 C118 296 132 330 158 336 C182 341 194 316 194 272 C194 232 196 196 188 182Z"/>'+
   '<path d="M214 182 C250 170 278 198 280 246 C282 292 270 324 248 330 C228 335 216 306 214 268 C212 230 208 196 214 182Z"/>'+
   '<g fill="none" stroke="#7d2c3d" stroke-width="3" opacity=".7"><path d="M126 238 q34 14 66 4M128 288 q32 12 62 2M276 242 q-30 12-60 2"/></g></g>'+
  '<g class="atl-organ" data-organ="diaphragm"><path d="M118 344 C160 312 240 312 282 344 C240 330 160 330 118 344Z" fill="#a33a2e"/></g>'+
 '</g>'+

 /* الهضمي */
 '<g class="atl-layer" data-sys="digest">'+
  '<path d="M206 104 V300" stroke="#d99a83" stroke-width="9" stroke-linecap="round"/>'+
  '<g class="atl-organ" data-organ="liver"><path d="M142 322 C150 300 196 292 238 300 C268 306 276 322 262 338 C232 356 168 354 148 340 C140 334 139 330 142 322Z" fill="url(#gLiver)"/>'+
   '<path d="M206 300 C204 318 206 338 210 350" stroke="#5a1c10" stroke-width="4" fill="none"/>'+
   '<ellipse cx="222" cy="350" rx="9" ry="15" fill="#5f7a35" transform="rotate(18 222 350)"/></g>'+
  '<g class="atl-organ" data-organ="stomach"><path d="M186 298 C160 300 146 326 152 350 C158 376 190 386 214 376 C232 368 234 348 222 338 C206 352 182 348 176 330 C172 316 176 304 186 298Z" fill="url(#gGut)"/></g>'+
  '<g class="atl-organ" data-organ="pancreas"><path d="M178 372 C204 360 240 360 254 370 C240 384 196 386 178 372Z" fill="#e8c07a"/></g>'+
  '<g class="atl-organ" data-organ="intestines"><path d="M146 372 h108 v96 c0 16-14 26-30 24 h-10 v-18 h-28 v18 h-10 c-16 2-30-8-30-24Z" fill="#c26a52"/>'+
   '<g fill="none" stroke="#f0a58d" stroke-width="11" stroke-linecap="round">'+gut+'</g>'+
   '<g fill="none" stroke="#8f4230" stroke-width="3" opacity=".6"><path d="M146 396h108M146 420h108M146 444h108"/></g></g>'+
 '</g>'+

 /* البولي */
 '<g class="atl-layer" data-sys="urinary">'+
  '<g class="atl-organ" data-organ="kidneys" fill="#8e2f2a">'+
   '<path d="M150 330 C132 330 124 352 130 376 C136 398 156 404 166 392 C174 382 168 368 172 356 C176 340 166 330 150 330Z"/>'+
   '<path d="M250 330 C268 330 276 352 270 376 C264 398 244 404 234 392 C226 382 232 368 228 356 C224 340 234 330 250 330Z"/>'+
   '<g fill="#d98a6a"><ellipse cx="148" cy="324" rx="15" ry="7"/><ellipse cx="252" cy="324" rx="15" ry="7"/></g></g>'+
  '<g fill="none" stroke="#e8c07a" stroke-width="5" stroke-linecap="round"><path d="M166 366 C180 410 186 450 190 486"/><path d="M234 366 C220 410 214 450 210 486"/></g>'+
  '<g class="atl-organ" data-organ="bladder"><path d="M200 470 C172 470 160 492 166 514 C172 534 228 534 234 514 C240 492 228 470 200 470Z" fill="#d9a05a"/></g>'+
 '</g>'+

 /* الدوري */
 '<g class="atl-layer" data-sys="circ">'+
  '<g fill="none" stroke-linecap="round">'+
   '<g stroke="#3a6fd8" stroke-width="7" opacity=".9"><path d="M188 180 C180 140 178 120 182 96"/><path d="M188 300 V470"/><path d="M188 470 L170 620 L166 724"/><path d="M188 470 L226 620 L232 724"/></g>'+
   '<g class="atl-organ" data-organ="aorta"><path class="atl-flow" d="M206 214 C206 176 232 162 238 184 C242 200 228 214 214 220 L212 470" stroke="#e23b32" stroke-width="11"/>'+
   '<g stroke="#e23b32" stroke-width="6"><path d="M218 170 L196 120 L190 92"/><path d="M230 168 L214 118 L212 90"/><path d="M240 178 C272 176 292 200 300 260 L310 384"/><path d="M196 178 C156 180 112 210 102 272 L92 384"/></g>'+
   '<g class="atl-flow" stroke="#ff6b5e" stroke-width="6"><path d="M212 470 L178 620 L174 724"/><path d="M212 470 L234 620 L240 724"/><path d="M212 340 L160 362M212 340 L244 362"/></g></g>'+
  '</g>'+
  '<g class="atl-organ" data-organ="spleen"><path d="M132 318 C116 326 112 356 126 374 C142 380 152 362 150 340 C148 322 142 312 132 318Z" fill="#6d2a4e"/></g>'+
  '<g class="atl-organ atl-heart" data-organ="heart">'+
   '<path d="M200 196 C176 188 158 206 160 234 C162 266 186 292 206 306 C214 312 222 310 228 300 C242 276 246 240 236 216 C228 197 216 190 200 196Z" fill="url(#gHeart)"/>'+
   '<path d="M196 200 C190 236 196 272 210 304" stroke="#7d130e" stroke-width="5" fill="none" opacity=".75"/>'+
   '<g fill="none" stroke="#ff9d8f" stroke-width="3.5" stroke-linecap="round"><path d="M198 224 C182 232 172 248 174 266"/><path d="M202 238 C218 244 228 258 226 278"/></g>'+
   '<ellipse cx="182" cy="214" rx="17" ry="12" fill="#b52a2a" opacity=".8"/><ellipse cx="220" cy="210" rx="15" ry="11" fill="#8e1712" opacity=".8"/>'+
  '</g>'+
 '</g>'+
 '<g clip-path="url(#atlClip)" pointer-events="none">'+
  '<rect x="100" y="0" width="200" height="760" filter="url(#atlGrain)" opacity=".16"/>'+
  '<g fill="none" stroke="#7d1f16" stroke-width="2" opacity=".5"><path d="M150 160 q24 18 48 8M202 168 q24 10 48-8M160 520 q14 60 10 118M240 520 q-14 60-10 118M96 210 q-8 70-4 140M304 210 q8 70 4 140"/></g>'+
  '<g fill="none" stroke="#ff8a7a" stroke-width="2.4" opacity=".65"><path d="M200 250 C170 270 150 300 142 340M200 250 C230 270 250 300 258 340M212 430 C190 500 182 590 180 690M212 430 C234 500 242 590 244 690"/></g>'+
  '<rect x="105" y="0" width="190" height="760" fill="url(#gSheen)"/>'+
 '</g>'+
 '<g class="atl-labels" id="atlLabels" pointer-events="none">'+
  '<path d="M168 52 L84 52"/><circle cx="168" cy="52" r="3.5"/><text x="80" y="57" text-anchor="end">الدماغ</text>'+
  '<path d="M238 238 L322 238"/><circle cx="238" cy="238" r="3.5"/><text x="326" y="243">القلب</text>'+
  '<path d="M132 262 L78 282"/><circle cx="132" cy="262" r="3.5"/><text x="74" y="287" text-anchor="end">الرئتان</text>'+
  '<path d="M252 326 L324 318"/><circle cx="252" cy="326" r="3.5"/><text x="328" y="323">الكبد</text>'+
  '<path d="M158 348 L80 366"/><circle cx="158" cy="348" r="3.5"/><text x="76" y="371" text-anchor="end">المعدة</text>'+
  '<path d="M266 368 L326 392"/><circle cx="266" cy="368" r="3.5"/><text x="330" y="397">الكليتان</text>'+
  '<path d="M150 430 L78 452"/><circle cx="150" cy="430" r="3.5"/><text x="74" y="457" text-anchor="end">الأمعاء</text>'+
  '<path d="M228 500 L322 512"/><circle cx="228" cy="500" r="3.5"/><text x="326" y="517">المثانة</text>'+
  '<path d="M170 560 L84 584"/><circle cx="170" cy="560" r="3.5"/><text x="80" y="589" text-anchor="end">عظم الفخذ</text>'+
 '</g>'+
 '</g></svg>';
}

function heartSVG(){
 return '<svg viewBox="0 0 400 460" role="img" aria-label="نموذج القلب بحجراته وصماماته">'+
 '<defs><radialGradient id="hR" cx="40%" cy="28%"><stop offset="0" stop-color="#ff8d7d"/><stop offset="1" stop-color="#8e1712"/></radialGradient>'+
 '<linearGradient id="hB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b86e8"/><stop offset="1" stop-color="#24448f"/></linearGradient>'+
 '<linearGradient id="hA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7a6b"/><stop offset="1" stop-color="#b01e16"/></linearGradient></defs>'+
 '<g fill="none" stroke-linecap="round">'+
 '<path d="M132 40 V150" stroke="url(#hB)" stroke-width="30"/><path d="M132 330 V420" stroke="url(#hB)" stroke-width="26"/>'+
 '<path class="atl-flow" d="M236 150 C236 74 300 56 322 96 C338 126 322 170 300 196 L298 420" stroke="url(#hA)" stroke-width="30"/>'+
 '<path d="M262 74 L238 30M292 66 L282 24M318 84 L330 40" stroke="url(#hA)" stroke-width="13"/>'+
 '<path class="atl-flow" d="M196 158 C196 104 150 92 108 104 M196 158 C210 108 256 98 300 108" stroke="#7d6fd8" stroke-width="19"/>'+
 '<path d="M300 190 C272 200 262 214 258 232 M96 196 C122 206 132 220 136 236" stroke="#e0524a" stroke-width="13"/></g>'+
 '<g class="atl-heart" style="transform-origin:200px 270px">'+
 '<path d="M200 150 C140 132 92 176 94 250 C96 330 156 396 200 428 C222 444 244 436 262 406 C300 344 308 252 282 196 C262 152 232 138 200 150Z" fill="url(#hR)"/>'+
 '<g data-ch="ra" class="atl-organ"><path d="M112 190 C112 162 140 150 164 160 C184 168 188 200 176 224 L120 232 C112 220 112 206 112 190Z" fill="#3a5fb5" opacity=".92"/></g>'+
 '<g data-ch="la" class="atl-organ"><path d="M216 162 C246 148 282 166 286 198 C288 218 280 232 268 238 L216 228 C206 204 206 176 216 162Z" fill="#d63b34"/></g>'+
 '<g data-ch="rv" class="atl-organ"><path d="M118 246 L178 238 C190 286 188 348 172 392 C136 368 114 312 118 246Z" fill="#2f4f9e"/></g>'+
 '<g data-ch="lv" class="atl-organ"><path d="M214 242 L272 250 C274 316 252 382 214 410 C196 356 198 292 214 242Z" fill="#b01e16"/></g>'+
 '<path d="M198 158 C192 240 192 340 200 424" stroke="#6d100c" stroke-width="14" fill="none"/>'+
 '<g fill="#f6e3c8"><path d="M126 234 l22 16 6-18 18 8-4-12Z"/><path d="M222 232 l20 16 8-18 16 8-2-14Z"/></g>'+
 '</g>'+
 '<g font-family="system-ui,Tahoma" font-weight="800" font-size="15" fill="#e6f4f8">'+
 '<text x="70" y="34">وريد أجوف علوي</text><text x="252" y="452">الأبهر النازل</text>'+
 '<text x="18" y="98">شريان رئوي</text><text x="300" y="130">قوس الأبهر</text></g>'+
 '<g font-family="system-ui,Tahoma" font-weight="800" font-size="16" fill="#fff" text-anchor="middle">'+
 '<text x="146" y="200">أذين أيمن</text><text x="250" y="200">أذين أيسر</text>'+
 '<text x="146" y="322">بطين أيمن</text><text x="238" y="330">بطين أيسر</text></g></svg>';
}
var CHAMBERS={
 ra:["الأذين الأيمن","يستقبل الدم غير المؤكسج من الجسم كله عبر الوريدين الأجوفين، وفي جداره العقدة الجيبية الأذينية — منظم نبضك الطبيعي."],
 rv:["البطين الأيمن","يضخ الدم إلى الرئتين عبر الشريان الرئوي. جداره أرقّ من الأيسر لأن طريقه قصير وضغطه منخفض."],
 la:["الأذين الأيسر","يستقبل الدم المؤكسج الراجع من الرئتين عبر أربعة أوردة رئوية — الأوردة الوحيدة التي تحمل دماً مؤكسجاً."],
 lv:["البطين الأيسر","أقوى الحجرات وأسمكها جداراً: يضخ الدم للجسم كله عبر الأبهر بضغط يقارب ١٢٠ ملم زئبق."]};

function brainSVG(){
 return '<svg viewBox="0 0 460 380" role="img" aria-label="نموذج الدماغ بفصوصه">'+
 '<g stroke="#0a1e26" stroke-width="3">'+
 '<path class="atl-organ" data-lobe="frontal" d="M84 210 C54 180 56 104 104 66 C146 34 198 34 222 60 L214 200 C172 226 116 236 84 210Z" fill="#e08a5a"/>'+
 '<path class="atl-organ" data-lobe="parietal" d="M222 60 C268 34 330 44 362 84 L330 176 C296 196 252 202 214 200Z" fill="#6fa8d8"/>'+
 '<path class="atl-organ" data-lobe="temporal" d="M96 224 C140 202 210 198 262 210 C276 252 250 292 196 300 C140 308 92 278 96 224Z" fill="#7fc08a"/>'+
 '<path class="atl-organ" data-lobe="occipital" d="M362 84 C404 120 410 188 382 232 C356 262 316 262 296 238 C286 214 306 190 330 176Z" fill="#b48ad8"/>'+
 '<path class="atl-organ" data-lobe="cerebellum" d="M286 262 C330 244 388 258 396 292 C402 326 356 348 312 340 C272 332 258 284 286 262Z" fill="#d8b46f"/>'+
 '<path class="atl-organ" data-lobe="stem" d="M238 250 h34 l10 104 h-40Z" fill="#d87f7f"/></g>'+
 '<g fill="none" stroke="rgba(0,0,0,.28)" stroke-width="4" stroke-linecap="round">'+
 '<path d="M96 120 q40-24 66 4 q26 28 60 6M92 176 q44-18 70 8M240 84 q40-16 66 10M238 140 q44-12 74 12M122 250 q50-20 96 0M350 140 q30 20 12 52"/></g>'+
 '<g stroke="rgba(0,0,0,.3)" stroke-width="3"><path d="M292 278h96M288 296h104M296 314h90"/></g>'+
 '<g font-family="system-ui,Tahoma" font-weight="800" font-size="17" fill="#10222b" text-anchor="middle">'+
 '<text x="148" y="140">الجبهي</text><text x="288" y="118">الجداري</text><text x="180" y="258">الصدغي</text>'+
 '<text x="356" y="180">القذالي</text><text x="340" y="302">المخيخ</text></g></svg>';
}
var LOBES={
 frontal:["الفص الجبهي","التخطيط والقرار والشخصية، وفي مؤخرته القشرة الحركية، وفيه منطقة بروكا التي تصنع الكلام. إصابته تغيّر السلوك قبل أن تمسّ الذكاء."],
 parietal:["الفص الجداري","الإحساس باللمس والوضعية، وإدراك المكان والحساب. إهمال نصف الجسم بعد جلطة يمينه من أشهر ما يُسأل عنه."],
 temporal:["الفص الصدغي","السمع وفهم اللغة (منطقة فيرنيكه)، وفي عمقه الحُصين الذي يثبّت ذكرياتك الجديدة."],
 occipital:["الفص القذالي","البصر كله هنا. عيناك تلتقطان، وهذا الفص هو الذي يرى فعلاً."],
 cerebellum:["المخيخ","التوازن ودقة الحركة وتعلّم المهارات. إصابته لا تشلّ، بل تجعل الحركة مترنّحة غير دقيقة."],
 stem:["جذع الدماغ","التنفس والضغط والوعي، ومنه تخرج أغلب الأعصاب القحفية. صغير الحجم، وإصابته أخطر الإصابات."]};

function atlInfo(key){
 var o=ORGANS[key],box=$("atlInfo");if(!o||!box)return;
 box.innerHTML='<span class="hint" style="font-weight:800">'+esc((SYSTEMS.filter(function(s){return s[0]===o.sys})[0]||[])[1]||"")+'</span>'+
  '<h3>'+esc(o.n)+' <span class="lat">'+esc(o.lat)+'</span></h3><p style="line-height:1.95">'+esc(o.f)+"</p>"+
  '<div class="atl-facts">'+o.facts.map(function(f){return '<div class="atl-fact"><span>'+esc(f[0])+"</span><b>"+esc(f[1])+"</b></div>"}).join("")+"</div>"+
  '<div class="row"><button class="btn btn-teal btn-sm" type="button" id="atlDeep">📚 اشرحه لي شرحاً كاملاً</button>'+
  '<button class="btn btn-ghost btn-sm" type="button" id="atlCase">🩺 حالة سريرية عليه</button></div><div id="atlOut" aria-live="polite"></div>';
 function run(kind){
  var out=$("atlOut");
  out.innerHTML='<p class="hint" style="margin-top:12px">أكتب لك الآن بنموذج المنصة… الشرح القوي يأخذ عادة ٢٠ إلى ٦٠ ثانية، وبطاقة العضو فوقك جاهزة أثناء الانتظار.</p>';
  ensure(["study"]).then(function(){
   var p=kind==="case"
    ? "اكتب حالة سريرية تعليمية قصيرة تتمحور حول "+o.n+" ("+o.lat+"): شكوى المريض، ما تجده بالفحص، ثلاثة أسئلة متدرجة مع إجاباتها المخفية تحت كل سؤال، ثم التشخيص وسببه التشريحي والوظيفي، وخطأ شائع يقع فيه الطلاب. نبه أن هذه حالة تعليمية لا استشارة طبية."
    : "اشرح "+o.n+" ("+o.lat+") لطالب طب شرحاً كاملاً مرتباً بأقسام بإيموجي ونقاط: الموضع والعلاقات، البنية، الإمداد الدموي والعصبي، الوظيفة خطوة خطوة، أشهر الأمراض وسببها التشريحي، ما يُسأل عنه في الاختبار، وحيلة ذاكرة. اذكر المصطلح الإنجليزي عند أول ذكر.";
   return gemini(p,{max:7000});
  }).then(function(r){
   out.innerHTML='<div class="sk-md" style="margin-top:14px">'+(window.mdToHtml?mdToHtml(r):"<p>"+esc(r)+"</p>")+"</div>";
  }).catch(function(e){
   out.innerHTML='<p class="hint" style="margin-top:12px">النموذج ما ردّ هذه المرة ('+esc(clip(e.message,90))+"). بطاقة العضو فوقك فيها الأساس، وجرّب مرة أخرى متى تحسّن النت.</p>";
  });
 }
 $("atlDeep").onclick=function(){run("deep")};
 $("atlCase").onclick=function(){run("case")};
}
function paintAtlas(){
 document.querySelectorAll("#atlSvg .atl-layer").forEach(function(g){
  var s=g.getAttribute("data-sys");
  var on=ATL.sys==="all" ? (s!=="muscle") : s===ATL.sys;
  g.style.display=on?"":"none";
  g.setAttribute("opacity",ATL.sys==="all"&&s==="skeletal"?.38:ATL.sys==="all"&&s==="nervous"?.55:1);
 });
 var skin=$("atlSkin");
 if(skin)skin.setAttribute("opacity",ATL.sys==="all"?ATL.skin/100:Math.min(ATL.skin,22)/100);
 var body=$("atlBody");
 if(body){var c=Math.cos(ATL.rot*Math.PI/180);
  body.setAttribute("transform","translate(200 0) scale("+Math.max(.18,Math.abs(c)).toFixed(3)+" 1) translate(-200 0)");}
 var lab=$("atlLabels");if(lab)lab.style.display=ATL.labels?"":"none";
 var svg=document.querySelector("#atlCanvas svg");
 if(svg)svg.style.transform="scale("+ATL.zoom+")";
 document.querySelectorAll("#atlSys .chip").forEach(function(b){
  b.setAttribute("aria-pressed",b.getAttribute("data-sys")===ATL.sys?"true":"false")});
}
function atlQuizNext(){
 var keys=Object.keys(ORGANS).filter(function(k){return ATL.sys==="all"?ORGANS[k].sys!=="muscle":ORGANS[k].sys===ATL.sys});
 ATL.quiz=keys[Math.floor(Math.random()*keys.length)];
 $("atlQuizBox").innerHTML="<b>🎯 اختبار التشريح</b><p style=\"margin:6px 0\">اضغط على النموذج: <b>"+esc(ORGANS[ATL.quiz].n)+"</b></p>"+
  '<p class="hint">نتيجتك: '+ATL.score+" من "+ATL.asked+' · <button class="chip" type="button" id="atlQuizStop">أنهِ الاختبار</button></p>';
 $("atlQuizStop").onclick=function(){ATL.quiz=null;$("atlQuizBox").innerHTML='<button class="btn btn-amber" type="button" id="atlQuizGo">🎯 اختبرني في التشريح</button>';bindQuiz()};
}
function bindQuiz(){var b=$("atlQuizGo");if(b)b.onclick=function(){ATL.score=0;ATL.asked=0;atlQuizNext()}}

function buildAtlas(){
 var v=$("view-atlas");if(!v||v.dataset.built)return;v.dataset.built=1;
 v.innerHTML=
 '<div class="sec-head"><h2>🫀 الأطلس الطبي — تشريح تفاعلي بطبقات</h2>'+
 '<p>جسم كامل بطبقاته وأجهزته: قشّر الجلد، اعزل جهازاً، دوّر النموذج، واضغط أي عضو فيشرح لك نفسه. القلب ينبض والرئتان تتنفسان والدم يجري — وكل هذا على جهازك، يشتغل بلا نت وبسرعة على النت الضعيف. طبقاته بخامة عضلات وأوعية وإضاءة وأسماء بخطوط قيادية، وتقريب وتدوير وتقشير — ويفتح فوراً على جهازك بلا نت ولا اشتراك، بخلاف نماذج المسح المدفوعة الثقيلة على النت الضعيف.</p></div>'+
 '<div class="atl-sys" id="atlModel">'+
  '<button class="chip" type="button" data-model="body" aria-pressed="true">🧍 الجسم الكامل</button>'+
  '<button class="chip" type="button" data-model="heart" aria-pressed="false">🫀 القلب بحجراته</button>'+
  '<button class="chip" type="button" data-model="brain" aria-pressed="false">🧠 الدماغ بفصوصه</button>'+
  '<button class="chip" type="button" id="atlToLab">🧪 محاكاة بقية الأقسام</button></div>'+
 '<div class="atl-layout"><div>'+
  '<div class="atl-sys" id="atlSys">'+SYSTEMS.map(function(s){
    return '<button class="chip" type="button" data-sys="'+s[0]+'" aria-pressed="'+(s[0]==="all")+'">'+s[1]+"</button>"}).join("")+"</div>"+
  '<div class="atl-stage atl-live" id="atlStage"><div class="atl-head"><b id="atlTitle">جسم الإنسان — منظر أمامي</b>'+
  '<span class="hint">اضغط أي عضو لتعرفه</span></div><div id="atlCanvas">'+bodySVG()+"</div></div>"+
  '<div class="panel" style="margin-top:14px">'+
   '<div class="atl-ctl"><label for="atlSkinR"><span>🔪 تقشير الطبقات — شفافية الجلد</span><span id="atlSkinV">٢٢٪</span></label>'+
   '<input type="range" id="atlSkinR" min="0" max="100" value="22"></div>'+
   '<div class="atl-ctl"><label for="atlRot"><span>🔄 تدوير النموذج</span><span id="atlRotV">أمامي</span></label>'+
   '<input type="range" id="atlRot" min="-80" max="80" value="0"></div>'+
   '<div class="atl-ctl"><label for="atlZoom"><span>🔍 تقريب النموذج</span><span id="atlZoomV">١٠٠٪</span></label>'+
   '<input type="range" id="atlZoom" min="100" max="230" value="100"></div>'+
  '<div class="row"><button class="chip" type="button" id="atlLive" aria-pressed="true">❤️ النبض والتنفس</button>'+
   '<button class="chip" type="button" id="atlLabelsBtn" aria-pressed="true">🏷️ أسماء الأعضاء</button>'+
   '<button class="chip" type="button" id="atlReset">↺ رجّع الجسم كله</button></div>'+
   '<div class="atl-quiz" id="atlQuizBox"><button class="btn btn-amber" type="button" id="atlQuizGo">🎯 اختبرني في التشريح</button>'+
   '<p class="hint" style="margin-top:8px">أسمّي لك العضو، وأنت تضغطه على النموذج. هكذا تُحفظ الخرائط، لا بقراءتها.</p></div>'+
  "</div></div>"+
  '<div class="panel atl-info" id="atlInfo"></div>'+
 "</div>"+
 '<div class="panel" style="margin-top:18px"><h3>🧪 والمختبر لبقية الأقسام؟</h3>'+
 '<p class="hint" style="margin-bottom:12px">الأطلس لطلاب الطب والتمريض والصيدلة والعلوم. وبقية الأقسام لها مختبرها الحي في المنصة: محاكاة تتحرك بمعادلاتها الحقيقية، ومختبر يُبنى من درس الطالب نفسه قسماً قسماً، بتجربة موجّهة خطوة خطوة وقراءات تتغير وأنت تعبث بالمتغيرات.</p>'+
 '<div class="sk-kb" id="atlLabs"></div></div>';

 var labs=[["🪐","الكواكب والجاذبية","فيزياء وفلك"],["🧫","الخلية والحمض النووي","أحياء"],["⚗️","الجزيئات والغازات","كيمياء"],
  ["🌊","الموجات والبندول","فيزياء"],["📐","مختبر من درسك أنت","أي قسم، من مادتك"],["🎬","فيديو شرح من الدرس","الاستوديو"]];
 $("atlLabs").innerHTML=labs.map(function(l,i){
  return '<button type="button" class="k'+(i%7)+'" data-lab="'+i+'"><span class="em">'+l[0]+'</span><span>'+l[1]+"<small>"+l[2]+"</small></span></button>"}).join("");
 $("atlLabs").querySelectorAll("[data-lab]").forEach(function(b){b.onclick=function(){
  if(b.getAttribute("data-lab")==="5"){show("studio")}else show("lab");
  window.scrollTo(0,0)}});
 $("atlToLab").onclick=function(){show("lab");window.scrollTo(0,0)};

 function bindOrgans(){
  document.querySelectorAll("#atlCanvas [data-organ]").forEach(function(g){
   g.addEventListener("click",function(ev){
    ev.stopPropagation();var key=g.getAttribute("data-organ");
    if(ATL.quiz){
     ATL.asked++;
     if(key===ATL.quiz){ATL.score++;if(window.award)award(6,"عضو في مكانه الصحيح");
      if(window.toast)toast("✅ <b>صح!</b> هذا "+esc(ORGANS[key].n));}
     else if(window.toast)toast("هذا "+esc(ORGANS[key].n)+" — المطلوب كان <b>"+esc(ORGANS[ATL.quiz].n)+"</b>");
     atlInfo(ATL.quiz);setTimeout(atlQuizNext,900);return;
    }
    document.querySelectorAll("#atlCanvas .atl-organ").forEach(function(x){x.classList.remove("sel")});
    g.classList.add("sel");ATL.sel=key;atlInfo(key);
   })});
  document.querySelectorAll("#atlCanvas [data-ch]").forEach(function(g){g.onclick=function(){
   var c=CHAMBERS[g.getAttribute("data-ch")];
   $("atlInfo").innerHTML="<h3>"+esc(c[0])+'</h3><p style="line-height:1.95">'+esc(c[1])+"</p>"+
   '<div class="idea"><b>ترتيب مرور الدم</b><p>جسمك ← أذين أيمن ← بطين أيمن ← رئتان ← أذين أيسر ← بطين أيسر ← الأبهر ← جسمك. الأزرق غير مؤكسج، والأحمر مؤكسج — إلا الشريان الرئوي والأوردة الرئوية، فهي الاستثناء الذي يُسأل عنه دائماً.</p></div>'+
   '<button class="btn btn-teal btn-sm" type="button" id="atlHeartFull">📚 بطاقة القلب الكاملة</button>';
   $("atlHeartFull").onclick=function(){atlInfo("heart")};}});
  document.querySelectorAll("#atlCanvas [data-lobe]").forEach(function(g){g.onclick=function(){
   var c=LOBES[g.getAttribute("data-lobe")];
   $("atlInfo").innerHTML="<h3>"+esc(c[0])+'</h3><p style="line-height:1.95">'+esc(c[1])+"</p>"+
   '<button class="btn btn-teal btn-sm" type="button" id="atlBrainFull">📚 بطاقة الدماغ الكاملة</button>';
   $("atlBrainFull").onclick=function(){atlInfo("brain")};}});
 }
 $("atlModel").querySelectorAll("[data-model]").forEach(function(b){b.onclick=function(){
  $("atlModel").querySelectorAll("[data-model]").forEach(function(x){x.setAttribute("aria-pressed","false")});
  b.setAttribute("aria-pressed","true");
  var m=b.getAttribute("data-model");
  $("atlCanvas").innerHTML=m==="heart"?heartSVG():m==="brain"?brainSVG():bodySVG();
  $("atlTitle").textContent=m==="heart"?"القلب — الحجرات والصمامات وجريان الدم":m==="brain"?"الدماغ — الفصوص ووظائفها":"جسم الإنسان — منظر أمامي";
  $("atlSys").style.display=m==="body"?"":"none";
  bindOrgans();if(m==="body")paintAtlas();
  if(m==="heart")atlInfo("heart");if(m==="brain")atlInfo("brain");
 }});
 $("atlSys").querySelectorAll(".chip").forEach(function(b){b.onclick=function(){
  ATL.sys=b.getAttribute("data-sys");paintAtlas();
  var first=Object.keys(ORGANS).filter(function(k){return ORGANS[k].sys===ATL.sys})[0];
  if(first)atlInfo(first);}});
 $("atlSkinR").oninput=function(){ATL.skin=+this.value;$("atlSkinV").textContent=this.value+"٪";paintAtlas()};
 $("atlRot").oninput=function(){ATL.rot=+this.value;
  $("atlRotV").textContent=Math.abs(ATL.rot)<8?"أمامي":(ATL.rot>0?"ميل لليمين ":"ميل لليسار ")+Math.abs(ATL.rot)+"°";paintAtlas()};
 $("atlZoom").oninput=function(){ATL.zoom=+this.value/100;$("atlZoomV").textContent=this.value+"٪";paintAtlas()};
 $("atlLabelsBtn").onclick=function(){ATL.labels=!ATL.labels;this.setAttribute("aria-pressed",ATL.labels?"true":"false");paintAtlas()};
 $("atlLive").onclick=function(){
  var on=$("atlStage").classList.toggle("atl-live");this.setAttribute("aria-pressed",on?"true":"false")};
 $("atlReset").onclick=function(){ATL.sys="all";ATL.skin=22;ATL.rot=0;ATL.zoom=1;ATL.labels=true;
  $("atlSkinR").value=22;$("atlRot").value=0;$("atlZoom").value=100;$("atlZoomV").textContent="١٠٠٪";$("atlLabelsBtn").setAttribute("aria-pressed","true");$("atlSkinV").textContent="٢٢٪";$("atlRotV").textContent="أمامي";paintAtlas()};
 bindOrgans();bindQuiz();paintAtlas();atlInfo("heart");
}

/* ================= بناء الاستوديو ================= */
function buildStudio(){
 var v=$("view-studio");if(!v||v.dataset.built)return;v.dataset.built=1;
 v.innerHTML=
 '<div class="sec-head"><h2>🎬 استوديو سكندر: فيديو وملخصات من مادتك</h2>'+
 '<p>كتابك أو محاضرتك أو تسجيلك المفرّغ أو ما جابه البحث — يتحول هنا إلى فيديو شرح بمشاهد وتعليق صوتي وترجمة، تنزّله ملفاً يبقى معك بلا نت. وجنبه ملخّص المقالات البحثية ومولّد الملخصات ولقيمات تعليمية قصيرة.</p></div>'+

 '<div class="stu-grid"><div>'+
  '<div class="stu-screen"><canvas id="stuCanvas" width="1280" height="720"></canvas><div class="stu-prog"><i id="stuProg"></i></div>'+
  '<div class="stu-bar"><button class="chip" type="button" id="stuPlay">▶ شغّل بالصوت</button>'+
  '<button class="chip" type="button" id="stuStop">⏹ وقّف</button>'+
  '<button class="chip" type="button" id="stuVoice" aria-pressed="true">🔊 التعليق الصوتي</button>'+
  '<span class="hint" id="stuMeta">ما في فيديو بعد</span></div></div>'+
  '<div id="stuOut"></div><div class="stu-scenes" id="stuScenes"></div>'+
 "</div><div class=\"panel stu-src\">"+
  "<h3>اصنع فيديو الشرح</h3>"+
  '<label class="fl" for="stuSource">من وين أجيب المادة؟</label>'+
  '<select id="stuSource"><option value="material">📖 مادتي المفتوحة في المنصة (كتاب، محاضرة، تسجيل، نتيجة بحث)</option>'+
  '<option value="text">📋 نص ألصقه الآن</option><option value="topic">🔎 اسم درس فقط، واكتب أنت السيناريو</option></select>'+
  '<div id="stuTextBox" hidden><label class="fl" for="stuTitle">عنوان الدرس</label><input type="text" id="stuTitle" placeholder="مثال: محاضرة التشريح — القلب">'+
  '<label class="fl" for="stuText" style="margin-top:10px">النص</label><textarea id="stuText" placeholder="الصق نص المحاضرة أو تفريغ التسجيل أو فصل الكتاب…"></textarea></div>'+
  '<div id="stuTopicBox" hidden><label class="fl" for="stuTopic">اسم الدرس</label><input type="text" id="stuTopic" placeholder="مثال: الدورة الدموية، قوانين نيوتن، أمن الشبكات…"></div>'+
  '<div class="stu-opts"><div><label class="fl" for="stuTheme">شكل الفيديو</label><select id="stuTheme">'+
   Object.keys(THEMES).map(function(k){return '<option value="'+k+'">'+THEMES[k].name+"</option>"}).join("")+"</select></div>"+
  '<div><label class="fl" for="stuLevel">مستواك</label><select id="stuLevel"><option>من الصفر</option><option selected>مدرسة</option><option>جامعة</option><option>دراسات عليا</option></select></div></div>'+
  '<label class="stu-check"><input type="checkbox" id="stuAI" checked><span>اكتب التعليق بنموذج المنصة كمعلّم يشرح بمثال وخطأ شائع — وإن ما ردّ النموذج، سيناريو جهازك جاهز فوراً على أي حال.</span></label>'+
  '<button class="btn btn-teal" type="button" id="stuMake" style="width:100%">🎬 اصنع الفيديو</button>'+
  '<div class="stu-opts" style="margin:0"><button class="btn btn-amber" type="button" id="stuRec">⬇ أخرجه ملف فيديو</button>'+
  '<div><label class="sr-only" for="stuSpeed">سرعة الإخراج</label><select id="stuSpeed"><option value="1">بالسرعة الطبيعية</option><option value="1.6" selected>إخراج أسرع ×١٫٦</option><option value="2.5">إخراج سريع ×٢٫٥</option></select></div></div>'+
  '<p class="hint" id="stuNote" aria-live="polite">التشغيل هنا بالصوت والترجمة. والملف المنزَّل فيه المشاهد والترجمة مكتوبة، فينفع في الباص وعلى النت الضعيف وبلا نت أصلاً.</p>'+
 "</div></div>"+

 /* محرك المنصة */
 '<div class="panel" style="margin-top:18px"><h3>🧠 محرك سكندر — وهل هو شغّال الآن؟</h3>'+
 '<p style="line-height:1.95">المنصة ما تعتمد على نموذج واحد حتى لا تخذلك يوماً. فيها سلسلة نماذج مجانية قوية مربوطة من داخلها: إن تعب الأول أو خلصت حصته انتقلت للي بعده وحدها، وإن انقطع النت كله أكمل محرك جهازك الشرح والتلخيص والاختبار والفيديو. ما تحتاج حساباً ولا مفتاحاً ولا أي إعداد.</p>'+
 '<div class="row" style="margin-top:12px"><span class="eng-dot" id="engDot"></span><p class="grow" id="engText" aria-live="polite">اضغط الزر وأفحص لك المحرك حياً الآن.</p>'+
 '<button class="btn btn-ghost btn-sm" type="button" id="engGo">افحص المحرك</button></div></div>'+

 /* ملخص المقالات */
 '<div class="panel" style="margin-top:18px"><h3>📄 ملخّص المقالات البحثية</h3>'+
 '<p class="hint" style="margin-bottom:12px">الصق المقال أو ملخصه، عربياً أو إنجليزياً، وأفكّكه لك في بطاقة واحدة: الهدف والطريقة والنتائج والأرقام وحدود الدراسة. أو خلّيه فاضياً وأستخدم مادتك المفتوحة.</p>'+
 '<label class="fl" for="schTitle">عنوان المقال (اختياري)</label><input type="text" id="schTitle" placeholder="عنوان الورقة البحثية">'+
 '<label class="fl" for="schText" style="margin-top:10px">نص المقال أو ملخصه</label>'+
 '<textarea id="schText" style="min-height:130px" placeholder="الصق الملخص التنفيذي أو المقال كاملاً…"></textarea>'+
 '<div class="row" style="margin-top:12px"><button class="btn btn-teal" type="button" id="schGo">📄 فكّك المقال</button>'+
 '<button class="btn btn-ghost" type="button" id="schAI">🔬 نقد بحثي أعمق بالنموذج</button>'+
 '<button class="btn btn-ghost" type="button" id="schCite">✍️ اكتبه في مراجعة أدبياتي</button></div>'+
 '<div id="schOut" aria-live="polite"></div></div>'+

 /* مولد الملخصات + اللقيمات */
 '<div class="stu-grid" style="margin-top:18px"><div class="panel"><h3>⚡ مولّد الملخصات</h3>'+
 '<p class="hint">من مادتك المفتوحة، بالطول والشكل اللي يناسب وقتك: سطور قبل دخول القاعة، أو ورقة ليلة الاختبار، أو أسئلة تختبر بها نفسك.</p>'+
 '<div class="stu-opts"><div><label class="fl" for="sumLen">الطول</label><select id="sumLen">'+
 '<option value="line">سطور — قبل الاختبار بدقائق</option><option value="para" selected>مختصر وافٍ</option>'+
 '<option value="page">صفحة كاملة</option><option value="deep">مفصّل لا ينقص معلومة</option></select></div>'+
 '<div><label class="fl" for="sumFmt">الشكل</label><select id="sumFmt"><option value="points">نقاط مرتبة</option>'+
 '<option value="prose">نثر متصل</option><option value="night">🌙 ورقة ليلة الاختبار</option>'+
 '<option value="qa">أسئلة وأجوبة مخفية</option><option value="cards">بطاقات ملوّنة</option></select></div></div>'+
 '<div class="row"><button class="btn btn-teal" type="button" id="sumGo">⚡ ولّد الملخص</button>'+
 '<button class="btn btn-ghost" type="button" id="sumDl" hidden>⬇ نزّله نصاً</button>'+
 '<button class="btn btn-ghost" type="button" id="sumCopy" hidden>نسخ</button></div>'+
 '<div id="sumOut" style="margin-top:14px" aria-live="polite"></div></div>'+

 '<div class="panel"><h3>🍬 لقيمات تعليمية</h3>'+
 '<p class="hint" style="margin-bottom:12px">فكرة واحدة في دقيقة، وسؤال صغير يثبّتها. لليوم اللي ما فيه وقت ولا طاقة — خمس لقيمات أثبت من لا شيء.</p>'+
 '<div class="row" style="margin-bottom:12px"><button class="btn btn-amber" type="button" id="biteGo">قطّع لي مادتي لقيمات</button></div>'+
 '<div id="biteBox"></div></div></div>';

 paintVideo(3.2);paintBite();
 $("stuSource").onchange=function(){
  $("stuTextBox").hidden=this.value!=="text";
  $("stuTopicBox").hidden=this.value!=="topic";};
 $("stuTheme").onchange=function(){VID.theme=this.value;paintVideo(3.2)};
 $("stuMake").onclick=buildVideo;
 $("stuRec").onclick=recordVideo;
 $("stuStop").onclick=function(){stopVideo()};
 $("stuVoice").onclick=function(){VID.voice=!VID.voice;this.setAttribute("aria-pressed",VID.voice?"true":"false");
  if(!VID.voice&&window.speechSynthesis)speechSynthesis.cancel()};
 $("stuPlay").onclick=function(){
  if(VID.playing){stopVideo();return}
  if(!VID.scenes.length){$("stuNote").textContent="اصنع الفيديو أولاً من اللوحة جنبك، ثم شغّله.";return}
  this.textContent="⏸ إيقاف مؤقت";
  playScene(VID.i>=VID.scenes.length-1?0:VID.i);};
 $("engGo").onclick=checkEngine;

 function schSource(){
  var t=$("schText").value.trim();
  if(t.length>200)return {title:$("schTitle").value.trim()||"المقال",text:t};
  var A=activeMaterial();
  if(A)return {title:A.title,text:A.text};
  return null;
 }
 $("schGo").onclick=function(){
  var s=schSource();
  if(!s){$("schOut").innerHTML='<p class="hint" style="margin-top:12px">الصق نص المقال أولاً، أو افتح مادة في المنصة.</p>';return}
  $("schOut").innerHTML=renderScholar(schLocal(s.title,s.text));
  if(window.award)award(8,"مقال مفكّك");};
 function schModel(kind){
  var s=schSource();
  if(!s){$("schOut").innerHTML='<p class="hint" style="margin-top:12px">الصق نص المقال أولاً.</p>';return}
  if(!$("schOut").innerHTML)$("schOut").innerHTML=renderScholar(schLocal(s.title,s.text));
  var host=document.createElement("div");
  host.innerHTML='<p class="hint" style="margin-top:14px">أكتب لك الآن بنموذج المنصة… وبطاقة المقال فوقك جاهزة أثناء الانتظار.</p>';
  $("schOut").appendChild(host);
  ensure(["study"]).then(function(){
   var p=(kind==="cite"
    ? "أنت باحث يكتب مراجعة أدبيات. من هذا المقال وحده اكتب: فقرة أكاديمية تصلح لمراجعة الأدبيات (بأسلوب غير مباشر، مع موضع للاستشهاد)، ثم جملة فجوة بحثية يمكن أن تبني عليها دراستي، ثم ثلاثة أسئلة قد يسألني عنها المناقش عن هذه الدراسة مع جواب كل واحد. لا تخترع اسم مؤلف ولا سنة إن لم تكن في النص، واكتب [المؤلف، السنة] مكانها."
    : "أنت محكّم بحثي صارم وودود. فكّك هذا المقال بأقسام بإيموجي ونقاط: السؤال والفرضية، المنهج والعينة وحجمها، النتائج بالأرقام كما وردت، ما الذي يثبته المقال فعلاً وما الذي يدّعيه بلا دليل كافٍ، حدود الدراسة وتهديدات الصدق، وكيف أستفيد منه في بحثي. التزم بالنص وقل صراحة أين سكت النص.")
    +"\n\nالعنوان: "+s.title+"\n\"\"\"\n"+s.text.slice(0,60000)+"\n\"\"\"";
   return gemini(p,{max:8000});
  }).then(function(r){
   host.innerHTML='<div class="sk-md" style="margin-top:16px">'+(window.mdToHtml?mdToHtml(r):"<p>"+esc(r)+"</p>")+"</div>";
  }).catch(function(e){
   host.innerHTML='<p class="hint" style="margin-top:12px">النموذج ما ردّ هذه المرة ('+esc(clip(e.message,90))+"). بطاقة المقال فوقك كاملة من جهازك.</p>";
  });
 }
 $("schAI").onclick=function(){schModel("crit")};
 $("schCite").onclick=function(){schModel("cite")};

 var lastSum="";
 $("sumGo").onclick=function(){
  var A=activeMaterial();
  if(!A){$("sumOut").innerHTML='<p class="hint">ما في مادة مفتوحة بعد. ارفع كتابك من الرئيسية أو ابحث عن درس، وارجع لي هنا.</p>';return}
  var r=makeSummary(A,$("sumLen").value,$("sumFmt").value);
  lastSum=A.title+"\n\n"+r.text;
  $("sumOut").innerHTML=r.html+'<p class="hint" id="sumAI" style="margin-top:12px">⏳ هذا ملخص جهازك الفوري من نصك حرفياً. أطلب الآن من نماذج المنصة ملخصاً أعمق مرتباً…</p>';
  $("sumDl").hidden=$("sumCopy").hidden=false;
  if(window.award)award(6,"ملخص جديد");
  var len=$("sumLen").value,fmt=$("sumFmt").value;
  ensure(["study"]).then(function(){
   var prompt="لخّص المادة التالية لطالب، من نصها وحده: لا تضف حقيقة ولا رقماً من خارجها، وإن نقص شيء قل «غير مذكور في المادة». حافظ على الأرقام والوحدات والتعريفات كما وردت. "+
    (len==="line"?"الطول: 5 إلى 8 أسطر فقط. ":len==="deep"?"الطول: مفصّل لا ينقص معلومة أساسية. ":"الطول: مختصر وافٍ. ")+
    (fmt==="qa"?"الشكل: أسئلة وأجوبتها تحتها. ":"الشكل: أقسام بعناوين ## ونقاط قصيرة، وفي آخره قسم «أهم ما يُسأل عنه». ")+
    "\n\nالعنوان: "+A.title+"\n\"\"\"\n"+String(A.text).slice(0,60000)+"\n\"\"\"";
   return gemini(prompt,{max:7000,temp:0.15});
  }).then(function(t){
   lastSum=A.title+"\n\n"+t;
   $("sumOut").innerHTML='<div class="sk-md">'+(window.mdToHtml?mdToHtml(t):"<p>"+esc(t)+"</p>")+"</div>"+
    '<p class="hint" style="margin-top:10px">✓ ملخص النماذج المربوطة، من مادتك وحدها. نزّله أو انسخه من الأزرار فوق.</p>';
  }).catch(function(e){
   var n=$("sumAI");if(n)n.innerHTML="النماذج ما ردّت هذه المرة ("+esc(clip(e.message,110))+") — وملخص جهازك فوقك كامل من نصك، فما ضاع عليك شيء.";
  });};
 $("sumDl").onclick=function(){downloadText(lastSum,"sikandar-summary.txt")};
 $("sumCopy").onclick=function(){
  if(navigator.clipboard)navigator.clipboard.writeText(lastSum).then(function(){
   if(window.toast)toast("✓ نُسخ الملخص")});};
 $("biteGo").onclick=function(){
  var A=activeMaterial();
  if(!A){$("biteBox").innerHTML='<p class="hint">ارفع مادة أولاً من الرئيسية، وأنا أقطّعها لك.</p>';return}
  BITE={cards:buildBites(A),i:0,done:{}};paintBite();};
}

window.skBuildStudio=buildStudio;
window.skBuildAtlas=buildAtlas;
})();
