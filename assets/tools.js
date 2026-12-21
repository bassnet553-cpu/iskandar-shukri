/* سكندر — أدوات الطالب
   ثماني أدوات تؤدي شغل الخدمات المشهورة التي يعرفها الطلاب، لكنها
   أدوات سكندر نفسه ومن داخل المنصة: بلا حساب وبلا مفتاح وبلا اشتراك.
   الشارح الذكي، دفتر المصادر ببودكاست، البحث الموثّق بمصادر حقيقية،
   صانع عروض ينزّل PowerPoint فعلياً، تحدٍّ بالنقاط، ترجمة وصياغة،
   حلّال مسائل يعمل على الجهاز بلا نت، وبحث أكاديمي في أوراق حقيقية.
   القاعدة ثابتة في الكل: نتيجة فورية من الجهاز متى أمكن، ونموذج
   المنصة للتعميق، وصدق كامل متى تعذّر شيء بدل اختراعه. */
(function(){
"use strict";
function $(id){return document.getElementById(id)}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function clamp(n,a,b){return Math.max(a,Math.min(b,n))}
function clip(s,n){s=String(s||"").replace(/\s+/g," ").trim();return s.length>n?s.slice(0,n-1).trim()+"…":s}
function words(s){return String(s||"").trim().split(/\s+/).filter(Boolean).length}
function isAr(s){return /[؀-ۿ]/.test(String(s||""))}
function md(t){return window.mdToHtml?mdToHtml(t):"<p>"+esc(t)+"</p>"}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function award(xp,why){if(window.award)window.award(xp,why)}
function toast(h){if(window.toast)window.toast(h)}
function material(){return (window.S&&S.A&&S.A.sections&&S.A.sections.length)?S.A:null}
function docs(){return (window.S&&S.docs?S.docs:[]).filter(function(d){return d.text&&d.text.trim().length>60})}

/* ---------- التنسيق ---------- */
var st=document.createElement("style");
st.textContent=[
".tl-hero{background:linear-gradient(135deg,var(--deep) 0%,#0b4a41 62%,#0e5c50 100%);color:#eafff8;border-radius:24px;padding:clamp(20px,4vw,32px);margin-bottom:18px}",
".tl-hero h2{color:#fff;margin-bottom:8px}.tl-hero p{color:#bfe3d9;line-height:1.9;max-width:56em;margin:0}",
".tl-hero .tl-badges{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}",
".tl-hero .tl-badges span{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.2);border-radius:999px;padding:5px 14px;font-size:.86rem;font-weight:700}",
".tl-hero .tl-badges b{color:#ffd98a}",
".tl-mat{display:flex;gap:10px;align-items:center;flex-wrap:wrap;background:var(--amber-soft);border:1.5px solid var(--amber);border-radius:16px;padding:12px 16px;margin-bottom:18px;font-size:.95rem}",
".tl-mat b{overflow-wrap:anywhere}.tl-mat .btn{margin-inline-start:auto}",
".tl-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:20px}",
"@media(max-width:980px){.tl-grid{grid-template-columns:repeat(2,1fr)}}",
".tl-card{--k:var(--c0);--ks:var(--c0s);text-align:start;background:var(--card);border:2px solid var(--line);border-radius:19px;padding:16px;display:flex;flex-direction:column;gap:5px;cursor:pointer;transition:border-color .15s,transform .12s;font:inherit;color:inherit;width:100%}",
".tl-card:hover{border-color:var(--k)}",
".tl-card[aria-pressed=true]{border-color:var(--k);background:var(--ks);box-shadow:0 6px 18px rgba(2,20,17,.1)}",
".tl-card .ic{width:48px;height:48px;border-radius:15px;background:var(--ks);border:1.5px solid var(--k);display:grid;place-items:center;font-size:1.45rem}",
".tl-card[aria-pressed=true] .ic{background:var(--card)}",
".tl-card b{font-size:1.04rem;line-height:1.45}",
".tl-card .like{color:var(--k);font-weight:800;font-size:.76rem;direction:ltr;text-align:end;unicode-bidi:embed}",
".tl-card small{color:var(--muted);line-height:1.65;font-size:.86rem}",
".tl-tags{display:flex;gap:5px;flex-wrap:wrap;margin-top:auto;padding-top:8px}",
".tl-tag{font-size:.72rem;font-weight:800;border-radius:999px;padding:2px 10px;background:var(--card2);color:var(--muted)}",
".tl-tag.off{background:var(--teal-soft);color:var(--teal)}.tl-tag.net{background:var(--sky-soft);color:var(--sky)}",
"@media(max-width:620px){.tl-grid{gap:9px}.tl-card{padding:13px}.tl-card small{font-size:.8rem}.tl-card .ic{width:42px;height:42px;font-size:1.25rem}}",
".tl-panel{--k:var(--c0);--ks:var(--c0s)}",
".tl-head{display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap;margin-bottom:18px}",
".tl-head .ic{flex:none;width:58px;height:58px;border-radius:18px;background:var(--ks);border:1.5px solid var(--k);display:grid;place-items:center;font-size:1.8rem}",
".tl-head h3{font-size:1.45rem}.tl-head p{color:var(--muted);margin:4px 0 0;line-height:1.8;max-width:52em}",
".tl-head .like{color:var(--k);font-weight:800;font-size:.82rem}",
".tl-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin:12px 0}",
".tl-chips{display:flex;gap:7px;flex-wrap:wrap;margin:10px 0}",
".tl-chips .chip[aria-pressed=true]{background:var(--deep);color:#eafff8;border-color:var(--deep)}",
"@media (prefers-color-scheme:dark){.tl-chips .chip[aria-pressed=true]{background:var(--teal);color:var(--teal-ink);border-color:var(--teal)}}",
".tl-out{margin-top:16px}.tl-out:empty{margin:0}",
".tl-actions{display:flex;gap:7px;flex-wrap:wrap;margin-top:12px}",
".tl-actions .chip{min-height:40px;font-size:.86rem}",
".tl-note{background:var(--card2);border-radius:14px;padding:12px 16px;font-size:.92rem;line-height:1.8;margin-top:12px}",
".tl-warn{background:var(--rose-soft);border:1.5px solid var(--rose);border-radius:14px;padding:12px 16px;font-size:.93rem;line-height:1.85;margin-top:12px}",
".tl-ok{background:var(--teal-soft);border-radius:14px;padding:12px 16px;font-size:.93rem;line-height:1.85;margin-top:12px}",
".tl-cite{display:inline-grid;place-items:center;min-width:20px;height:20px;padding:0 5px;border-radius:7px;background:var(--deep);color:#ffd98a;font-size:.72rem;font-weight:800;vertical-align:super;margin:0 2px;direction:ltr}",
".tl-src{display:flex;gap:12px;background:var(--card);border:1.5px solid var(--line);border-radius:16px;padding:14px 16px;align-items:flex-start}",
".tl-src .n{flex:none;width:32px;height:32px;border-radius:10px;background:var(--deep);color:#ffd98a;display:grid;place-items:center;font-weight:800}",
".tl-src b{line-height:1.55;overflow-wrap:anywhere}.tl-src small{color:var(--muted);line-height:1.7;display:block;overflow-wrap:anywhere}",
".tl-src a{color:var(--sky);font-weight:700}",
".tl-list{display:grid;gap:10px;margin-top:12px}",
".tl-two{display:grid;grid-template-columns:.92fr 1.08fr;gap:18px;align-items:start}",
"@media(max-width:920px){.tl-two{grid-template-columns:1fr}}",
".tl-chat{display:flex;flex-direction:column;gap:14px;max-height:640px;overflow:auto;padding:4px 2px 10px}",
".tl-msg-me{align-self:flex-start;background:var(--deep);color:#eafff8;border-radius:19px;border-end-start-radius:6px;padding:12px 17px;max-width:88%;line-height:1.85;white-space:pre-wrap;overflow-wrap:anywhere}",
".tl-msg-bot{align-self:stretch;background:var(--bg);border:1px solid var(--line);border-radius:19px;border-end-end-radius:6px;padding:6px 18px 14px;overflow-wrap:anywhere}",
".tl-who{display:flex;gap:8px;align-items:center;font-weight:800;font-size:.86rem;color:var(--teal);padding-top:10px}",
".tl-presets{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:9px;margin:12px 0}",
".tl-preset{--k:var(--c0);--ks:var(--c0s);text-align:start;background:var(--ks);border:1.5px solid var(--k);border-radius:15px;padding:11px 14px;font:inherit;color:inherit;cursor:pointer;min-height:64px}",
".tl-preset b{display:block;font-size:.95rem;line-height:1.45}.tl-preset small{color:var(--muted);font-size:.78rem;line-height:1.5}",
".tl-preset:active{transform:scale(.98)}",
/* البودكاست */
".tl-pod{background:linear-gradient(150deg,#191238 0%,#2b1d63 60%,#3d2a7a 100%);color:#eee9ff;border-radius:22px;padding:clamp(18px,3.5vw,28px)}",
".tl-pod h3{color:#fff}.tl-pod p{color:#c6bdf0;line-height:1.85}",
".tl-pod .chip{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.25);color:#eee9ff}",
".tl-pod .hint{color:#b3a8e4}",
".tl-turn{display:flex;gap:11px;padding:10px 13px;border-radius:15px;line-height:1.9;opacity:.55;transition:opacity .2s,background .2s}",
".tl-turn.on{opacity:1;background:rgba(255,255,255,.1)}",
".tl-turn .av{flex:none;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font-weight:800;background:var(--amber);color:#2a1c02}",
".tl-turn.b .av{background:#7c8cff;color:#0d1030}",
".tl-turn b{display:block;font-size:.84rem;color:#ffd98a}.tl-turn.b b{color:#b9c2ff}",
".tl-pod-scroll{max-height:380px;overflow:auto;margin-top:14px;padding-inline-end:4px}",
".tl-play{width:66px;height:66px;border-radius:50%;border:0;background:var(--amber);color:#2a1c02;font-size:1.6rem;cursor:pointer;flex:none;display:grid;place-items:center}",
/* العروض */
".tl-themes{display:flex;gap:9px;flex-wrap:wrap}",
".tl-theme{width:86px;border:2px solid var(--line);border-radius:14px;overflow:hidden;padding:0;cursor:pointer;background:var(--card);font:inherit;color:inherit}",
".tl-theme i{display:block;height:44px}.tl-theme span{display:block;font-size:.76rem;font-weight:800;padding:5px 4px}",
".tl-theme[aria-pressed=true]{border-color:var(--amber);box-shadow:0 0 0 3px var(--amber-soft)}",
".tl-slide-wrap{container-type:inline-size}",
".tl-slide{position:relative;aspect-ratio:16/9;border-radius:20px;overflow:hidden;padding:5.2cqw 6cqw;display:flex;flex-direction:column;box-shadow:0 14px 36px rgba(2,20,17,.2);text-align:start}",
".tl-slide .brandline{display:flex;justify-content:space-between;align-items:center;font-size:1.7cqw;font-weight:800;letter-spacing:.02em}",
".tl-slide h4{margin:2.6cqw 0 1.6cqw;font-size:4.6cqw;line-height:1.3;font-weight:800}",
".tl-slide.cover h4{font-size:6.4cqw;margin-top:auto}",
".tl-slide .sub{font-size:2.3cqw;line-height:1.7}",
".tl-slide ul{list-style:none;margin:1cqw 0 0;padding:0;display:grid;gap:1.5cqw}",
".tl-slide li{display:flex;gap:1.4cqw;align-items:flex-start;font-size:2.35cqw;line-height:1.55;font-weight:600}",
".tl-slide li .d{flex:none;width:2.6cqw;height:2.6cqw;border-radius:50%;display:grid;place-items:center;font-size:1.5cqw;font-weight:800;margin-top:.3cqw}",
".tl-slide .nums{display:grid;grid-template-columns:repeat(auto-fit,minmax(20cqw,1fr));gap:2cqw;margin-top:2.4cqw}",
".tl-slide .num{border-radius:2cqw;padding:2.4cqw}.tl-slide .num b{display:block;font-size:5.4cqw;line-height:1.15;direction:ltr;text-align:end}",
".tl-slide .num span{font-size:1.9cqw;line-height:1.6}",
".tl-slide .bigq{font-size:3.6cqw;line-height:1.7;font-weight:800;margin:auto 0}",
".tl-slide .foot{margin-top:auto;padding-top:2cqw;display:flex;justify-content:space-between;font-size:1.6cqw;font-weight:700;opacity:.85}",
".tl-slide .acc{width:9cqw;height:.7cqw;border-radius:99px;margin-top:1.4cqw}",
".tl-slide [contenteditable]:focus{outline:2px dashed var(--amber);outline-offset:4px;border-radius:6px}",
".tl-rail{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:9px;margin-top:14px}",
".tl-thumb{border:2px solid var(--line);border-radius:13px;padding:9px 11px;text-align:start;cursor:pointer;font:inherit;min-height:74px;display:flex;flex-direction:column;gap:3px}",
".tl-thumb[aria-pressed=true]{border-color:var(--amber);box-shadow:0 0 0 3px var(--amber-soft)}",
".tl-thumb small{font-size:.72rem;font-weight:800;opacity:.8}.tl-thumb b{font-size:.84rem;line-height:1.45;overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical}",
".tl-present{position:fixed;inset:0;z-index:90;background:#04100e;display:flex;flex-direction:column;padding:14px;gap:12px}",
".tl-present .stage{flex:1;display:grid;place-items:center;min-height:0}",
".tl-present .tl-slide-wrap{width:min(100%,calc((100vh - 150px)*16/9))}",
".tl-present .bar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;color:#cde8e0;padding-bottom:max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px))}",
".tl-present .chip{background:#123a36;border-color:#1e524b;color:#dff4ee;min-height:46px}",
".tl-present .notes{background:#0b2622;color:#cde8e0;border-radius:14px;padding:12px 16px;line-height:1.85;max-height:130px;overflow:auto}",
/* التحدي */
".tl-game-head{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px}",
".tl-score{background:var(--deep);color:#ffd98a;border-radius:14px;padding:7px 16px;font-weight:800}",
".tl-streak{background:var(--amber-soft);border:1.5px solid var(--amber);border-radius:14px;padding:7px 14px;font-weight:800}",
".tl-timer{height:12px;background:var(--card2);border-radius:99px;overflow:hidden;margin:8px 0 16px}",
".tl-timer i{display:block;height:100%;background:linear-gradient(90deg,var(--teal),var(--amber));border-radius:99px;transition:width .25s linear}",
".tl-timer.low i{background:var(--rose)}",
".tl-q{font-size:1.22rem;font-weight:800;line-height:1.75;margin-bottom:16px;overflow-wrap:anywhere}",
".tl-ans{display:grid;grid-template-columns:1fr 1fr;gap:11px}",
"@media(max-width:640px){.tl-ans{grid-template-columns:1fr}}",
".tl-ans button{display:flex;gap:12px;align-items:center;text-align:start;border:0;border-radius:17px;padding:17px;font:inherit;font-weight:700;color:#fff;cursor:pointer;min-height:76px;line-height:1.6;transition:transform .1s,opacity .2s}",
".tl-ans button:active{transform:scale(.98)}",
".tl-ans .sh{flex:none;width:38px;height:38px;border-radius:12px;background:rgba(255,255,255,.22);display:grid;place-items:center;font-size:1.15rem}",
".tl-ans .a0{background:#c2452d}.tl-ans .a1{background:#14699e}.tl-ans .a2{background:#a56f0a}.tl-ans .a3{background:#0b7a68}",
".tl-ans button.dim{opacity:.32}.tl-ans button.win{box-shadow:0 0 0 4px var(--amber)}",
".tl-board{display:grid;gap:7px}",
".tl-board .r{display:flex;gap:10px;align-items:center;background:var(--card2);border-radius:13px;padding:8px 13px;font-weight:700}",
".tl-board .r.me{background:var(--amber-soft);border:1.5px solid var(--amber)}",
".tl-board .r .p{margin-inline-start:auto;font-weight:800;direction:ltr}",
".tl-podium{display:grid;grid-template-columns:1fr 1.15fr 1fr;gap:10px;align-items:end;margin:20px 0;text-align:center}",
".tl-podium .col{border-radius:17px 17px 0 0;padding:16px 8px;color:#fff;font-weight:800}",
".tl-podium .face{font-size:2rem;display:block;margin-bottom:6px}",
".tl-flash{min-height:250px;border-radius:22px;background:var(--deep);color:#eafff8;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:30px;text-align:center;cursor:pointer;border:0;width:100%;font:inherit}",
".tl-flash .k{color:#ffd98a;font-weight:800;font-size:.85rem}.tl-flash b{font-size:1.6rem;line-height:1.5}",
".tl-flash p{color:#cde8e0;line-height:1.95;margin:0}",
/* المسائل */
".tl-eq-in{direction:ltr;text-align:left;font-size:1.25rem;font-weight:700;min-height:62px}",
".tl-keys{direction:ltr;display:grid;grid-template-columns:repeat(7,1fr);gap:7px;margin-top:10px}",
"@media(max-width:620px){.tl-keys{gap:5px}.tl-keys button{padding:0;font-size:.9rem}.tl-keys button.fn{font-size:.72rem}}",
".tl-keys button{min-height:48px;border-radius:13px;border:1.5px solid var(--line);background:var(--card);font:inherit;font-weight:800;cursor:pointer;direction:ltr}",
".tl-keys button.op{background:var(--sky-soft);border-color:var(--sky)}.tl-keys button.fn{background:var(--violet-soft);border-color:var(--violet);font-size:.86rem}",
".tl-result{background:var(--deep);color:#eafff8;border-radius:19px;padding:20px 22px}",
".tl-result .v{font-size:clamp(1.5rem,4.5vw,2.3rem);font-weight:800;color:#ffd98a;direction:ltr;text-align:end;overflow-wrap:anywhere;line-height:1.4}",
".tl-result .t{color:#a8d8cc;font-weight:700;font-size:.9rem}",
".tl-steps{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:9px;counter-reset:tlstep}",
".tl-steps li{display:flex;gap:12px;background:var(--card);border:1.5px solid var(--line);border-radius:15px;padding:13px 16px;line-height:1.85;align-items:flex-start}",
".tl-steps li::before{counter-increment:tlstep;content:counter(tlstep);flex:none;width:30px;height:30px;border-radius:50%;background:var(--sky);color:#fff;display:grid;place-items:center;font-weight:800;font-size:.88rem}",
".tl-math{direction:ltr;unicode-bidi:embed;font-weight:800;background:var(--card2);border-radius:8px;padding:1px 9px;display:inline-block}",
".tl-graph{width:100%;height:auto;background:var(--card);border:1.5px solid var(--line);border-radius:18px;display:block}",
/* الأوراق */
".tl-paper{background:var(--card);border:1.5px solid var(--line);border-radius:18px;padding:17px 19px}",
".tl-paper h4{margin:0 0 6px;font-size:1.06rem;line-height:1.6;direction:ltr;text-align:left;overflow-wrap:anywhere}",
".tl-paper .meta{color:var(--muted);font-size:.86rem;line-height:1.7;direction:ltr;text-align:left;overflow-wrap:anywhere}",
".tl-paper details{margin-top:10px}.tl-paper summary{cursor:pointer;font-weight:800;color:var(--sky)}",
".tl-paper .abs{color:var(--muted);font-size:.92rem;line-height:1.85;direction:ltr;text-align:left;margin-top:8px}",
".tl-meter{display:flex;height:26px;border-radius:99px;overflow:hidden;margin:12px 0 8px;border:1.5px solid var(--line)}",
".tl-meter i{display:block;height:100%}",
".tl-legend{display:flex;gap:14px;flex-wrap:wrap;font-size:.86rem;font-weight:700}",
".tl-legend i{width:13px;height:13px;border-radius:4px;display:inline-block;vertical-align:-2px;margin-inline-end:5px}",
".tl-stat-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px;margin:12px 0}",
".tl-stat{background:var(--card2);border-radius:15px;padding:12px 15px}.tl-stat span{display:block;color:var(--muted);font-size:.8rem}",
".tl-stat b{font-size:1.3rem;line-height:1.4}",
"@media (prefers-reduced-motion:reduce){.tl-card,.tl-ans button,.tl-turn{transition:none}}"
].join("\n");
document.head.appendChild(st);

/* ---------- نموذج المنصة ---------- */
var PROXY="https://iskandar-ai.bassnet553.workers.dev/";
try{if(typeof AI_PROXY_URL==="string"&&AI_PROXY_URL)PROXY=AI_PROXY_URL}catch(e){}
var BASE="أنت سكندر، رفيق تعليمي ودود وصبور يشرح للطلاب في كل العالم، ومستواك مستوى أستاذ متخصص. "+
 "أجب بلغة الطالب نفسه، وإن كانت العربية فبفصحى مبسطة قريبة منه، واذكر المصطلح الإنجليزي بين قوسين عند أول ذكر لكل مصطلح أساسي. "+
 "الدقة قبل الطول: لا تخترع رقماً ولا مصدراً ولا اسم دراسة ولا تاريخاً، وإن لم تعرف شيئاً أو لم يكن في المادة المعطاة فقل ذلك صراحة بدل أن تملأ الفراغ. "+
 "اشرح السبب قبل النتيجة، واربط كل فكرة بما قبلها، وتجنب الحشو وتكرار الجملة بصيغ مختلفة.";
function ai(task,prompt,opts){
 opts=opts||{};
 var full=BASE+"\n\nمهمتك في هذه الأداة بالضبط:\n"+task+"\n\n"+prompt;
 if(opts.json)full+="\n\nمهم جداً: أعد JSON صالحاً فقط، بلا Markdown وبلا أي كلام قبله أو بعده، وبلا فواصل زائدة.";
 function once(){
  var ctl=window.AbortController?new AbortController():null;
  var timer=ctl?setTimeout(function(){ctl.abort()},opts.timeout||75000):0;
  return fetch(PROXY,{method:"POST",headers:{"Content-Type":"application/json"},
   signal:ctl?ctl.signal:undefined,
   body:JSON.stringify({prompt:full,maxTokens:opts.max||7000,temperature:opts.temp!=null?opts.temp:0.2})})
   .then(function(r){clearTimeout(timer);
    return r.json().catch(function(){return{}}).then(function(d){
     if(!r.ok){var e=Error((typeof d.error==="string"?d.error:(d.error&&d.error.message)||d.message)||("HTTP "+r.status));e.status=r.status;throw e}
     var t=typeof d.text==="string"?d.text.trim():"";
     if(!t)throw Error("النموذج رجع بجواب فارغ");
     return t})})
   .catch(function(e){clearTimeout(timer);throw e});
 }
 var t0=Date.now();
 return once().catch(function(e){
   var retryable=Date.now()-t0<25000&&(!e.status||e.status===429||e.status>=500||e.name==="AbortError");
   if(retryable)return new Promise(function(r){setTimeout(r,1400)}).then(once);
   throw e;
 }).catch(function(e){
   if(window.AI&&AI.key&&window.gemini)return gemini(task+"\n\n"+prompt,{max:opts.max,json:opts.json,temp:opts.temp});
   if(e&&e.name==="AbortError")throw Error("طال الانتظار أكثر من المهلة، غالباً النت ضعيف أو النماذج مزدحمة");
   if(/failed to fetch|network|load failed/i.test(String(e&&e.message||e)))
     throw Error("ما وصلت المنصة إلى النماذج من هذا الرابط. افتح الرابط الرسمي https://iskandar-edu.netlify.app/ فالنماذج مربوطة به");
   throw e});
}
function parseJSON(raw){
 var s=String(raw||"").replace(/```(?:json)?/gi,"").trim();
 var a=s.indexOf("{"),b=s.indexOf("[");
 var start=(a<0)?b:(b<0?a:Math.min(a,b));
 if(start<0)throw Error("ما رجع النموذج بصيغة أفهمها");
 var end=Math.max(s.lastIndexOf("}"),s.lastIndexOf("]"));
 s=s.slice(start,end+1);
 try{return JSON.parse(s)}catch(e){
  s=s.replace(/,\s*([}\]])/g,"$1").replace(/[“”]/g,'"');
  return JSON.parse(s)}
}
function aiJSON(task,prompt,opts){
 opts=opts||{};opts.json=1;
 return ai(task,prompt,opts).then(parseJSON);
}
/* مؤشر عمل يعدّ الثواني ويقول للطالب ما يحدث، فلا يظن الصفحة علقت */
function working(el,msg,tips){
 var t0=Date.now(),i=0;
 tips=tips||["النموذج يكتب الآن، والجواب القوي يأخذ عادة ٢٠ إلى ٦٠ ثانية على نت متوسط.",
  "لو نتك ضعيف، خذ وقتك — ما كتبته محفوظ في الصفحة وما يضيع.",
  "أراجع الدقة قبل أن أعرض عليك شيئاً."];
 function paint(){
  var s=Math.round((Date.now()-t0)/1000);
  el.innerHTML='<div class="sk-working"><span class="sk-spin" aria-hidden="true"></span><b>'+esc(msg)+
   '</b><span class="hint">'+s+' ثانية</span><span class="hint" style="flex-basis:100%">'+
   esc(tips[Math.floor(s/9)%tips.length])+'</span><i></i></div>';
 }
 paint();
 var iv=setInterval(paint,1000);
 return function(){clearInterval(iv)};
}
function failBox(el,e,extra){
 var raw=String(e&&e.message?e.message:e||"");
 var why=/failed to fetch|network|load failed/i.test(raw)?"ما وصلت المنصة إلى النموذج أصلاً.":
  /abort|timeout|مهلة/i.test(raw)?"طال الانتظار أكثر من المهلة.":
  /429|ازدحام|rate/i.test(raw)?"النماذج المجانية مزدحمة الآن.":
  clip(raw,160);
 el.innerHTML='<div class="tl-warn"><b>النموذج ما ردّ هذه المرة.</b> '+
  esc(why)+
  '<br>غالباً النت أو ازدحام النماذج المجانية. ما كتبته باقٍ كما هو، وجرّب مرة أخرى بعد لحظة — المنصة تنتقل بين عدة نماذج وحدها حتى يردّ أحدها.</div>'+(extra||"");
}
function copyText(t,msg){
 function done(){toast("✓ "+esc(msg||"نُسخ إلى الحافظة"))}
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,function(){fallback()});
 else fallback();
 function fallback(){
  var a=document.createElement("textarea");a.value=t;a.style.position="fixed";a.style.opacity="0";
  document.body.appendChild(a);a.select();
  try{document.execCommand("copy");done()}catch(e){toast("ما قدرت أنسخ تلقائياً — حدّد النص بضغطة مطولة وانسخه")}
  a.remove();
 }
}
function download(blob,name){
 var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;
 document.body.appendChild(a);a.click();
 setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1800);
}
function downloadText(t,name){download(new Blob(["﻿"+t],{type:"text/plain;charset=utf-8"}),name)}
function safeName(s){return String(s||"sikandar").replace(/[^\w؀-ۿ-]+/g,"-").replace(/^-+|-+$/g,"").slice(0,50)||"sikandar"}
function speakText(t){
 if(window.speak){speak(String(t).replace(/[#*>`|\[\]]/g," ").slice(0,3500));return}
 if(!window.speechSynthesis)return;
 speechSynthesis.cancel();
 var u=new SpeechSynthesisUtterance(String(t).slice(0,3500));
 u.lang=isAr(t)?"ar-SA":"en-US";u.rate=.95;speechSynthesis.speak(u);
}
function actionRow(idPrefix){
 return '<div class="tl-actions">'+
  '<button class="chip" type="button" data-act="copy">📋 انسخ</button>'+
  '<button class="chip" type="button" data-act="listen">🔊 اسمعه</button>'+
  '<button class="chip" type="button" data-act="dl">⬇ نزّله نصاً</button></div>';
}
function wireActions(host,getText,name){
 host.querySelectorAll("[data-act]").forEach(function(b){
  b.onclick=function(){
   var t=getText();if(!t)return;
   var a=b.getAttribute("data-act");
   if(a==="copy")copyText(t);
   else if(a==="listen")speakText(t);
   else downloadText(t,safeName(name||"sikandar")+".txt");
  }});
}
function goSection(view){if(window.show)show(view);window.scrollTo(0,0)}
function citeHtml(html,sources){
 return html.replace(/\[(\d{1,2})\]/g,function(m,n){
  var s=sources&&sources[+n-1];
  if(!s)return m;
  return '<span class="tl-cite" title="'+esc(clip(s.title,120))+'">'+n+"</span>"});
}
/* مادة الطالب مقصوصة بصدق: النموذج يعرف أنها قُصّت فيقول ذلك بدل أن يخمّن الباقي */
function materialBlock(cap){
 var A=material();if(!A)return "";
 var t=A.text||"";
 return "عنوان مادة الطالب: "+A.title+"\n\n"+
  (t.length<=cap?t:t.slice(0,cap)+"\n\n[قُصّ باقي المادة لطولها. اشتغل على ما وصلك فقط، ونبّه الطالب في سطر أن باقيها لم يصلك إن كان سؤاله عنه.]");
}
function noMaterialHtml(what){
 return '<div class="tl-note">ما عندي مادة مرفوعة منك بعد. ارفع كتابك أو محاضرتك من الرئيسية، و'+
  esc(what||"هذه الأداة")+' تشتغل عليها هي وحدها — أو الصق النص هنا الآن واشتغل فوراً. '+
  '<button class="chip" type="button" data-gohome="1">ارفع مادتي ←</button></div>';
}
function wireHome(host){
 host.querySelectorAll("[data-gohome]").forEach(function(b){b.onclick=function(){goSection("home")}});
}

/* ================= الأدوات الثماني ================= */
var TOOLS=[
 {id:"chat",ic:"💬",k:0,name:"الشارح الذكي",like:"ChatGPT · Gemini · Claude",
  desc:"يشرح أصعب مفهوم، ويلخّص، ويرتّب لك خطة مذاكرة، ويتذكر كلامكم في الجلسة.",
  tags:[["net","يحتاج نت"],["","من مادتك أو عام"]],
  head:"اسألني أي شيء، وأنا أشرح حتى يثبت. اختر طريقتي: شرح عميق، تبسيط بتشبيه، تلخيص، خطة مذاكرة بجدول، أو أستاذ يسألك هو حتى تصل للجواب بنفسك."},
 {id:"notebook",ic:"📓",k:3,name:"دفتر مصادري",like:"NotebookLM",
  desc:"اجمع ملازمك ونصوصك في دفتر واحد، واسأله فيجيب منها وحدها برقم المصدر، أو حوّلها بودكاست بصوتين.",
  tags:[["net","الأسئلة تحتاج نت"],["off","بودكاست من جهازك"]],
  head:"هذا الدفتر لا يعرف إلا ما تضعه فيه. كل جواب برقم مصدره، وإن لم يكن السؤال في مصادرك قال لك ذلك بدل أن يخترع — وهذا هو الفرق بينه وبين المحادثة العامة."},
 {id:"search",ic:"🔎",k:1,name:"البحث الموثّق",like:"Perplexity",
  desc:"أبحث لك الآن في موسوعات وكتب مفتوحة، وأعرض المصادر أولاً ثم جواباً مرقّماً بها.",
  tags:[["net","بحث حي"],["","مصادر بروابطها"]],
  head:"الترتيب هنا مقصود: المصادر الحقيقية تصلك أولاً بروابطها، ثم أكتب الجواب منها وحدها برقم مصدر كل معلومة. إن اختلفت المصادر، أريك الخلاف بدل أن أخفيه."},
 {id:"slides",ic:"🖼️",k:4,name:"صانع العروض",like:"Gamma",
  desc:"موضوع أو نص أو مادتك تتحول إلى عرض كامل بملاحظات متحدث، تعدّله وتعرضه وتنزّله PowerPoint.",
  tags:[["off","من مادتك بلا نت"],["","ملف pptx حقيقي"]],
  head:"عرض جاهز في دقائق من مجرد نص: غلاف ومحاور وشرائح وأرقام وخلاصة، ولكل شريحة ملاحظات تقولها وأنت تعرض. عدّل أي كلمة بالنقر عليها، ثم اعرض بملء الشاشة أو نزّل ملف PowerPoint يفتح في الجامعة."},
 {id:"challenge",ic:"🏆",k:2,name:"التحدي",like:"Quizizz · Kahoot",
  desc:"سباق نقاط بمؤقّت ومنصة تتويج، أو تدريب هادئ بشرح، أو فلاش كاردز — كلها من درسك أنت.",
  tags:[["off","من مادتك بلا نت"],["","نقاط وسلاسل"]],
  head:"السرعة هنا جزء من اللعبة: كلما أجبت أسرع كبرت نقاطك، والسلسلة الصحيحة تضاعفها. الأسئلة من مادتك بدليلها الحرفي، أو من أي موضوع تكتبه."},
 {id:"language",ic:"🌐",k:5,name:"الترجمة والصياغة",like:"DeepL · QuillBot",
  desc:"ترجمة بمعجم مصطلحات، وتصحيح يشرح كل خطأ، وإعادة صياغة بأربع نكهات، وتحسين أكاديمي لبحثك.",
  tags:[["net","يحتاج نت"],["off","فحص سريع بلا نت"]],
  head:"الترجمة هنا تفهم المجال، فلا تترجم المصطلح الطبي كما تترجم كلمة في السوق — ومعها معجم بالمصطلحات التي مرّت بك. والتصحيح يريك كل خطأ وسببه، فلا تعود إليه."},
 {id:"math",ic:"🧮",k:1,name:"حلّال المسائل",like:"Photomath · Wolfram Alpha",
  desc:"معادلات ومشتقات وتكامل ورسم دوال وإحصاء وتحويل وحدات، خطوة خطوة، على جهازك بلا نت.",
  tags:[["off","يشتغل بلا نت كلياً"],["","خطوات ورسم"]],
  head:"هذا الحلّال يحسب بنفسه على جهازك، فجوابه حساب لا تخمين، ويشتغل ولو انقطع النت كله. ومتى كانت المسألة كلامية في الفيزياء أو الكيمياء، أعطها للنموذج فيفكّها: المعطى والمطلوب والقانون والتحقق."},
 {id:"papers",ic:"🎓",k:6,name:"البحث الأكاديمي",like:"Elicit · Consensus",
  desc:"أوراق علمية حقيقية من قواعد بحث عالمية، وجدول استخراج، ومقياس يريك أين تقف الدراسات من سؤالك.",
  tags:[["net","قواعد بحث حية"],["","DOI واستشهاد APA"]],
  head:"اكتب سؤالك بالعربية إن شئت، وأنا أحوّله مصطلحات بحث إنجليزية وأجلب أوراقاً حقيقية بسنواتها واستشهاداتها وملخصاتها. بعدها ألخّصها بالعربية، أو أستخرج منهج كل دراسة وعينتها ونتيجتها في جدول، أو أريك إجماعها."}
];
var TOOLBY={};TOOLS.forEach(function(t){TOOLBY[t.id]=t});
var current="chat",built={},toolsReady=false;

function buildTools(want){
 var host=$("view-tools");if(!host)return;
 /* علامة في الذاكرة لا في الصفحة: النسخة المنزّلة بلا نت قد تحمل واجهة
    أدوات منسوخة بلا معالجات، فيجب بناؤها من جديد عند أول فتح */
 if(!toolsReady){
  toolsReady=true;built={};
  host.innerHTML=
  '<div class="tl-hero"><h2>🧰 أدوات الطالب — ثماني أدوات في مكان واحد</h2>'+
  '<p>الخدمات المشهورة التي يعرفها الطلاب موزّعة على مواقع كثيرة، وأكثرها يطلب حساباً أو اشتراكاً. هنا تؤدي أدوات سكندر نفسه الشغل نفسه من داخل منصتك: تشرح وتبحث وتصنع عروضاً وتختبرك وتترجم وتحلّ مسائل وتجلب أوراقاً علمية، وتشتغل كلها على مادتك أنت متى رفعتها.</p>'+
  '<div class="tl-badges"><span><b>٨</b> أدوات</span><span>بلا حساب وبلا مفتاح</span><span>أربع منها تشتغل بلا نت</span><span>مصادر حقيقية لا مخترعة</span></div></div>'+
  '<div id="tlMat"></div>'+
  '<div class="tl-grid" id="tlGrid" role="group" aria-label="اختر أداة">'+
   TOOLS.map(function(t){
    return '<button class="tl-card" type="button" data-tool="'+t.id+'" aria-pressed="false" style="--k:var(--c'+t.k+');--ks:var(--c'+t.k+'s)">'+
     '<span class="ic" aria-hidden="true">'+t.ic+'</span><span class="like">'+esc(t.like)+'</span>'+
     '<b>'+esc(t.name)+'</b><small>'+esc(t.desc)+'</small>'+
     '<span class="tl-tags">'+t.tags.map(function(x){return '<span class="tl-tag '+x[0]+'">'+esc(x[1])+'</span>'}).join("")+'</span></button>'}).join("")+
  '</div><div id="tlStage"></div>';
  host.querySelectorAll("[data-tool]").forEach(function(b){
   b.onclick=function(){openTool(b.getAttribute("data-tool"),true)}});
 }
 refreshMaterialNote();
 openTool(want&&TOOLBY[want]?want:current,false);
}
function refreshMaterialNote(){
 var box=$("tlMat");if(!box)return;
 var A=material(),n=docs().length;
 if(A){
  box.innerHTML='<div class="tl-mat"><span aria-hidden="true">📚</span><span>مادتك الحالية: <b>'+esc(A.title)+'</b> — '+
   A.sections.length+' قسماً'+(n>1?'، وفي مكتبتك '+n+' مواد':'')+'. الأدوات تعرفها وتشتغل عليها متى طلبت.</span>'+
   '<button class="btn btn-ghost btn-sm" type="button" id="tlMatLib">مكتبتي</button></div>';
  $("tlMatLib").onclick=function(){goSection("library")};
 }else{
  box.innerHTML='<div class="tl-mat"><span aria-hidden="true">💡</span><span>الأدوات تشتغل الآن بلا مادة: اكتب موضوعاً أو الصق نصاً. ولو رفعت كتابك أو محاضرتك، صارت كلها تشتغل على منهجك أنت.</span>'+
   '<button class="btn btn-amber btn-sm" type="button" id="tlMatUp">ارفع مادتي</button></div>';
  $("tlMatUp").onclick=function(){goSection("home")};
 }
}
function openTool(id,scroll){
 var t=TOOLBY[id];if(!t)return;
 if(id!=="challenge")pauseGame();
 if(id!=="notebook")stopPodcast();
 current=id;
 document.querySelectorAll("#tlGrid .tl-card").forEach(function(b){
  b.setAttribute("aria-pressed",b.getAttribute("data-tool")===id?"true":"false")});
 var stage=$("tlStage");
 TOOLS.forEach(function(x){
  var p=$("tl-"+x.id);if(p)p.hidden=x.id!==id});
 if(!built[id]){
  built[id]=1;
  var sec=document.createElement("section");
  sec.className="panel tl-panel";sec.id="tl-"+id;
  sec.setAttribute("style","--k:var(--c"+t.k+");--ks:var(--c"+t.k+"s)");
  sec.innerHTML='<div class="tl-head"><span class="ic" aria-hidden="true">'+t.ic+'</span><div style="flex:1;min-width:220px">'+
   '<span class="like">بروح '+esc(t.like)+'</span><h3>'+esc(t.name)+'</h3><p>'+esc(t.head)+'</p></div></div>'+
   '<div id="tlBody-'+id+'"></div>';
  stage.appendChild(sec);
  BUILD[id]($("tlBody-"+id));
 }
 if(REFRESH[id])REFRESH[id]();
 if(scroll){
  var p=$("tl-"+id);
  if(p)p.scrollIntoView({behavior:"smooth",block:"start"});
 }
}
window.skOpenTool=function(id){
 if(window.show)show("tools");
 setTimeout(function(){if($("tlStage"))openTool(id,true)},60);
};
var BUILD={},REFRESH={};

/* ================= ١) الشارح الذكي ================= */
var CH={msgs:[],mode:"deep",scope:"general",level:"uni",last:"",busy:false};
var CH_MODES=[
 ["deep","📖 شرح عميق","اشرح شرحاً معمّقاً كاملاً بأقسام Markdown من مستوى ## وبإيموجي: ## 🎯 الفكرة في سطرين، ## 📌 تعريفات لا بد منها، ## 🧩 الشرح خطوة خطوة (أطول الأقسام، الآلية والسبب قبل النتيجة)، ## 💡 مثال من الحياة ومثال من المجال، ## ⚠️ أخطاء شائعة وفروق دقيقة، ## 🧠 جملة حفظ، ## ❓ اختبر نفسك (ثلاثة أسئلة بأجوبتها في آخرها). احذف أي قسم لا يسنده الموضوع بدل حشوه."],
 ["simple","🧒 بسّطها لي","اشرح كأن الطالب في العاشرة من غير أن تفقد فكرة واحدة: ## 🎯 الفكرة في سطرين، ## 💡 تشبيه من الحياة يمسك الفكرة كلها، ## 🧩 الشرح خطوة خطوة بكلمات سهلة (عرّف المصطلح قبل استعماله، ومصطلح جديد واحد في كل مرة)، ## ⚙️ لماذا يحدث هذا؟، ## 🧠 جملة تحفظها. جمل قصيرة، ولا كلمة صعبة بلا شرح."],
 ["summary","📝 تلخيص","لخّص تلخيصاً وافياً لا يسقط منه مفهوم ولا رقم ولا شرط: ## 🎯 الفكرة في سطرين، ## 📌 الأقسام بنقاطها (عنوان ### لكل قسم، وتحته نقاطه الجوهرية)، ## 📊 جدول يلخص كل شيء، ## ✅ خلاصة تحفظها. الوافي ليس قصيراً بالضرورة؛ هو كامل بلا حشو."],
 ["plan","🗓️ خطة مذاكرة","اصنع خطة مذاكرة واقعية: اسأل نفسك عن الوقت المتاح مما قاله الطالب، وإن لم يقله افترض أسبوعين بساعتين في اليوم ونبّه أنك افترضت. رتّبها: ## 🎯 شكل الخطة في سطرين، ## 📊 الجدول يوماً بيوم (جدول Markdown: اليوم، ما تدرسه، كيف تدرسه بالضبط، كيف تعرف أنك أتقنته)، ## 🔁 المراجعة المتباعدة (متى تعود لكل جزء)، ## ⚠️ ما يُترك إن ضاق الوقت، ## ✅ قاعدة اليوم الأول. اجعل كل جلسة تنتهي باختبار لا بقراءة، واذكر فترات راحة حقيقية."],
 ["socratic","🎓 اسألني أنت","كن أستاذاً سقراطياً: لا تعطِ الجواب مباشرة. اسأل سؤالاً واحداً فقط في كل رد، سؤالاً يقود الطالب خطوة نحو الجواب، وقبله سطر تشجيع صادق على ما أصاب فيه وتصحيح لطيف لما أخطأ. إن قال «لا أعرف» أو طلب الجواب، أعطه الجواب كاملاً ثم اسأله سؤالاً يثبّته. ردّك قصير هنا، بلا أقسام وبلا محاضرة."],
 ["write","✍️ كتابة وبحث","ساعد الطالب في الكتابة الأكاديمية: هيكل وأفكار وحجج وأسئلة بحث ونقد لما كتبه، ولا تكتب له واجبه كاملاً ليقدّمه باسمه — أعطه الهيكل ونموذج فقرة واحدة يتعلم منها ثم اترك الباقي له، وقل ذلك بلطف في سطر. رتّبها بأقسام ## مناسبة لطلبه، وكن محدداً لا عاماً."]];
BUILD.chat=function(host){
 host.innerHTML=
 '<div class="tl-chips" id="chModes" role="group" aria-label="طريقة الشارح">'+
  CH_MODES.map(function(m){return '<button class="chip" type="button" data-m="'+m[0]+'" aria-pressed="'+(m[0]==="deep")+'">'+m[1]+'</button>'}).join("")+'</div>'+
 '<div class="tl-chips" id="chScope" role="group" aria-label="مصدر الجواب">'+
  '<button class="chip" type="button" data-s="general" aria-pressed="true">🌍 معرفة عامة</button>'+
  '<button class="chip" type="button" data-s="material" aria-pressed="false">📚 من مادتي المرفوعة وحدها</button>'+
  '<select id="chLevel" aria-label="مستواك" style="width:auto;min-height:44px">'+
  '<option value="zero">من الصفر</option><option value="school">مدرسة</option><option value="uni" selected>جامعة</option><option value="post">دراسات عليا</option></select></div>'+
 '<div class="tl-chat" id="chLog" aria-live="polite"></div>'+
 '<div class="tl-chips" id="chIdeas"></div>'+
 '<label class="fl" for="chIn">سؤالك أو ما تريد شرحه</label>'+
 '<textarea id="chIn" rows="3" placeholder="مثال: اشرح لي كيف يرفع نظام الرينين-أنجيوتنسين ضغط الدم، أو: عندي اختبار أمن شبكات بعد أسبوعين فرتّب لي خطة…"></textarea>'+
 '<div class="row" style="margin-top:12px"><button class="btn btn-teal" type="button" id="chSend">اشرح لي ←</button>'+
 '<button class="btn btn-ghost" type="button" id="chClear">محادثة جديدة</button>'+
 '<span class="hint">أنا أتذكر كلامنا في هذه الجلسة، فتابع بسؤال صغير إن شئت.</span></div>';
 function ideas(){
  var A=material();
  var list=A?["اشرح لي أصعب فكرة في "+clip(A.title,34),"ما الذي يُسأل عنه في اختبار هذه المادة؟","رتّب لي خطة مذاكرة لهذه المادة في أسبوع"]
           :["كيف يعمل الإنترنت فعلاً من ضغطة الزر إلى الصفحة؟","الفرق بين الفيروس والبكتيريا، ولماذا لا ينفع المضاد الحيوي مع الأول؟","اشرح التضخم كأنني في العاشرة","عندي اختبار رياضيات بعد عشرة أيام، رتّب لي خطة"];
  $("chIdeas").innerHTML=list.map(function(q){return '<button class="chip" type="button">'+esc(q)+'</button>'}).join("");
  $("chIdeas").querySelectorAll("button").forEach(function(b){
   b.onclick=function(){$("chIn").value=b.textContent;sendChat()}});
 }
 REFRESH.chat=ideas;ideas();
 host.querySelectorAll("#chModes .chip").forEach(function(b){
  b.onclick=function(){CH.mode=b.getAttribute("data-m");
   host.querySelectorAll("#chModes .chip").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")})}});
 host.querySelectorAll("#chScope .chip").forEach(function(b){
  b.onclick=function(){
   if(b.getAttribute("data-s")==="material"&&!material()){
    toast("ارفع مادتك أولاً من الرئيسية، وبعدها أجيب منها وحدها");return}
   CH.scope=b.getAttribute("data-s");
   host.querySelectorAll("#chScope .chip").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")})}});
 $("chLevel").onchange=function(){CH.level=this.value};
 $("chSend").onclick=sendChat;
 $("chIn").addEventListener("keydown",function(e){
  if(e.key==="Enter"&&(e.ctrlKey||e.metaKey))sendChat()});
 $("chClear").onclick=function(){CH.msgs=[];CH.last="";$("chLog").innerHTML="";ideas();$("chIn").focus()};
};
function chatBubble(kind,html){
 var log=$("chLog"),d=document.createElement("div");
 d.className=kind==="me"?"tl-msg-me":"tl-msg-bot";
 d.innerHTML=kind==="me"?html:'<div class="tl-who"><span aria-hidden="true">🟢</span> سكندر</div>'+html;
 log.appendChild(d);log.scrollTop=log.scrollHeight;
 return d;
}
/* جواب الجهاز متى تعذّر النموذج: أقرب جمل المادة إلى السؤال، باقتباسها */
function localAnswer(q){
 var A=material();if(!A)return "";
 var terms=String(q).toLowerCase().replace(/[^\w؀-ۿ\s]/g," ").split(/\s+/)
  .filter(function(w){return w.length>3});
 if(!terms.length)return "";
 var scored=(A.sentences||[]).map(function(s){
  var low=s.text.toLowerCase(),n=0;
  terms.forEach(function(t){if(low.indexOf(t)>=0)n+=2;
   else if(t.length>5&&low.indexOf(t.slice(0,5))>=0)n+=1});
  return {s:s,n:n}}).filter(function(x){return x.n>0})
  .sort(function(a,b){return b.n-a.n}).slice(0,5);
 if(!scored.length)return "";
 return '<div class="tl-ok"><b>هذا ما تقوله مادتك نفسها</b> — جلبته من جهازك بلا نت، باقتباسه الحرفي وقسمه:</div>'+
  scored.map(function(x){
   return '<div class="sk-evidence"><b>'+esc((A.sections[x.s.section]||{}).title||"")+'</b><blockquote>'+esc(x.s.text)+'</blockquote></div>'}).join("");
}
function sendChat(follow){
 var inp=$("chIn");
 var q=typeof follow==="string"?follow:inp.value.trim();
 if(!q||CH.busy)return;
 if(typeof follow!=="string")inp.value="";
 CH.busy=true;$("chSend").disabled=true;
 chatBubble("me",esc(q));
 CH.msgs.push({r:"الطالب",t:q});
 var bubble=chatBubble("bot",'<div id="chWait"></div>');
 var stop=working(bubble.querySelector("#chWait"),"أكتب لك الآن…");
 var mode=CH_MODES.filter(function(m){return m[0]===CH.mode})[0]||CH_MODES[0];
 var levels={zero:"الطالب يبدأ من الصفر، فلا تفترض معرفة سابقة وعرّف كل مصطلح.",
  school:"الطالب في المدرسة، فاربط الشرح بمنهج المدرسة وأمثلة من عمره.",
  uni:"الطالب في الجامعة، فكن دقيقاً في المصطلح والآلية وما يُسأل عنه في الاختبار.",
  post:"الطالب في الدراسات العليا، فاذكر الحدود والخلافات في الأدبيات وما لم يُحسم، ولا تبسّط ما لا يحتاج تبسيطاً."};
 var history=CH.msgs.slice(-7,-1).map(function(m){return m.r+": "+clip(m.t,900)}).join("\n\n");
 var prompt=(history?"كلامكما حتى الآن:\n"+history+"\n\n":"")+
  (CH.scope==="material"&&material()
   ? "مادة الطالب، وهي مصدرك الوحيد في هذا الجواب. إن لم يكن ما سأل عنه فيها، قل ذلك في أول سطر صراحة ثم قل ما هو أقرب شيء فيها إليه، ولا تجب من معرفتك العامة:\n\n"+materialBlock(22000)+"\n\n"
   : "")+
  "سؤال الطالب الآن:\n"+q;
 ai(mode[2]+"\n"+levels[CH.level],prompt,{max:CH.mode==="socratic"?900:8000})
 .then(function(r){
  stop();CH.last=r;CH.msgs.push({r:"سكندر",t:r});
  bubble.innerHTML='<div class="tl-who"><span aria-hidden="true">🟢</span> سكندر · '+esc(mode[1])+'</div>'+md(r)+
   actionRow()+
   '<div class="tl-chips" style="margin-top:10px">'+
   ["بسّطها أكثر","أعطني مثالاً آخر","جدول مقارنة","اختبرني فيها الآن","ما الذي أخطئ فيه عادة هنا؟"].map(function(x){
    return '<button class="chip" type="button" data-f="'+esc(x)+'">'+esc(x)+'</button>'}).join("")+
   '<button class="chip" type="button" data-x="slides">🖼️ اعملها عرضاً</button>'+
   '<button class="chip" type="button" data-x="challenge">🏆 تحدٍّ بالنقاط</button></div>';
  wireActions(bubble,function(){return r},"sikandar-answer");
  bubble.querySelectorAll("[data-f]").forEach(function(b){
   b.onclick=function(){sendChat(b.getAttribute("data-f"))}});
  bubble.querySelector('[data-x="slides"]').onclick=function(){
   openTool("slides",true);
   setTimeout(function(){if($("slText")){$("slText").value=r;setSlideSource("text");
    if($("slTopic"))$("slTopic").value=clip(q,80)}},80)};
  bubble.querySelector('[data-x="challenge"]').onclick=function(){
   openTool("challenge",true);
   setTimeout(function(){if($("gmTopic")){$("gmTopic").value=clip(q,120);setGameSource("topic")}},80)};
  award(6,"سؤال وصل لجوابه");
 })
 .catch(function(e){
  stop();
  var local=localAnswer(q);
  bubble.innerHTML='<div class="tl-who"><span aria-hidden="true">🟢</span> سكندر</div>';
  var box=document.createElement("div");bubble.appendChild(box);
  failBox(box,e,local||'<div class="tl-note">سؤالك محفوظ في المحادثة فوق. متى رجع النت، اضغط «اشرح لي» مرة أخرى أو أعد إرساله.</div>');
 })
 .then(function(){
  CH.busy=false;$("chSend").disabled=false;
  var log=$("chLog");if(log)log.scrollTop=log.scrollHeight});
}

/* ================= ٢) دفتر مصادري + البودكاست ================= */
var NB={sources:[],seq:1,last:"",pod:null,playing:false,turn:0,rate:1};
function nbAdd(title,text,kind){
 text=String(text||"").trim();if(text.length<40)return false;
 if(NB.sources.some(function(s){return s.title===title&&s.text.length===text.length}))return false;
 NB.sources.push({id:NB.seq++,title:title||("مصدر "+NB.seq),text:text,kind:kind||"نص",on:true});
 return true;
}
function nbOn(){return NB.sources.filter(function(s){return s.on})}
BUILD.notebook=function(host){
 host.innerHTML=
 '<div class="tl-two"><div>'+
  '<h4 style="margin:0 0 8px">مصادر الدفتر</h4>'+
  '<p class="hint" style="margin:0 0 12px">اجمع ملازمك ومحاضراتك ونصوصك هنا. الدفتر لا يرى غيرها، وكل جواب يذكر رقم مصدره.</p>'+
  '<div id="nbList" class="tl-list" style="margin-top:0"></div>'+
  '<div class="row" style="margin-top:14px"><button class="btn btn-soft btn-sm" type="button" id="nbLib">📚 أضف مواد مكتبتي</button>'+
  '<button class="btn btn-ghost btn-sm" type="button" id="nbUpload">ارفع ملفاً جديداً</button></div>'+
  '<div class="tl-note" style="margin-top:14px"><b>أو الصق نصاً</b> — محاضرة، مقال، تفريغ فيديو:'+
  '<input type="text" id="nbTitle" placeholder="عنوان المصدر" style="margin-top:10px">'+
  '<textarea id="nbText" rows="4" placeholder="الصق النص هنا…" style="margin-top:8px"></textarea>'+
  '<button class="btn btn-deep btn-sm" type="button" id="nbAdd" style="margin-top:10px">أضفه إلى الدفتر</button></div>'+
 '</div><div>'+
  '<h4 style="margin:0 0 8px">اسأل دفترك، أو دعه يصنع لك شيئاً</h4>'+
  '<div class="tl-presets" id="nbPresets"></div>'+
  '<label class="fl" for="nbQ">سؤالك لمصادرك</label>'+
  '<textarea id="nbQ" rows="2" placeholder="مثال: ما الذي اتفقت عليه المحاضرتان عن أسباب فشل القلب؟ وأين اختلفتا؟"></textarea>'+
  '<div class="row" style="margin-top:12px"><button class="btn btn-teal" type="button" id="nbAsk">اسأل المصادر ←</button>'+
  '<span class="hint" id="nbCount"></span></div>'+
  '<div class="tl-out" id="nbOut" aria-live="polite"></div>'+
 '</div></div>'+
 '<div class="tl-pod" style="margin-top:22px" id="nbPod"></div>';
 var presets=[
  ["brief","📄 ملخص تنفيذي","الدفتر كله في صفحة",3,"اكتب ملخصاً تنفيذياً للمصادر: ## 🎯 الخلاصة في ثلاثة أسطر، ## 📌 أهم ما في كل مصدر (عنوان ### لكل مصدر برقمه)، ## 🔗 ما يربط المصادر بعضها ببعض، ## ⚠️ أين تختلف أو تتناقض، ## ✅ ما يجب أن تخرج به."],
  ["guide","🎒 دليل مذاكرة","أقسام وأسئلة ومصطلحات",0,"اصنع دليل مذاكرة كاملاً من المصادر: ## 📌 الموضوعات الكبرى بنقاطها، ## 🔤 معجم المصطلحات (جدول: المصطلح، تعريفه كما في المصادر، رقم المصدر)، ## ❓ عشرة أسئلة مراجعة بأجوبتها في آخرها، ## 📝 ثلاثة أسئلة مقالية مع عناصر الإجابة النموذجية."],
  ["faq","🙋 أسئلة شائعة","ما يسأله كل طالب",1,"استخرج اثني عشر سؤالاً يسألها الطلاب عادة عن هذا المحتوى، وأجب عن كل واحد من المصادر وحدها في ثلاثة إلى خمسة أسطر، بعنوان ### لكل سؤال ورقم مصدره في الجواب."],
  ["map","🕸️ خريطة مفاهيم","العقد وروابطها",5,"ابنِ خريطة مفاهيم نصية من المصادر: ## 🎯 المفهوم المركزي، ثم الفروع الكبرى بعناوين ###، وتحت كل فرع مفاهيمه بنقاط متدرجة (نقطة، وتحتها نقاط فرعية مبدوءة بمسافتين)، مع كلمة الرابط بين كل مفهوم وأبيه (يسبب، يتكون من، يقابل، يسبق). اختم بـ ## 🔗 روابط عابرة بين الفروع يسهل أن تفوتك."],
  ["timeline","⏳ خط زمني وأشخاص","التواريخ ومن فعل ماذا",2,"استخرج من المصادر كل تاريخ وحدث وشخص ورقم مهم: ## ⏳ الخط الزمني (جدول: متى، ماذا حدث، لماذا يهم، رقم المصدر)، ## 👤 الأشخاص والأدوار، ## 🔢 الأرقام التي يجب حفظها. إن لم يكن في المصادر تواريخ، قل ذلك في سطر واكتفِ بالأشخاص والأرقام."],
  ["gaps","🕳️ ثغرات دفتري","ما لم تغطِّه مصادرك",4,"كن ناقداً صريحاً: ## 🕳️ ما لم تغطِّه هذه المصادر وكان يجب أن تغطيه في موضوعها، ## ⚠️ ما ذُكر بلا دليل أو بلا شرح كافٍ، ## 🔁 ما تكرر بلا فائدة، ## ❓ أسئلة يجب أن تبحث عنها في مكان آخر (واكتب لكل سؤال مصطلح بحث إنجليزي جاهزاً للنسخ). لا تجامل."]];
 $("nbPresets").innerHTML=presets.map(function(p){
  return '<button class="tl-preset" type="button" data-p="'+p[0]+'" style="--k:var(--c'+p[3]+');--ks:var(--c'+p[3]+'s)"><b>'+p[1]+'</b><small>'+p[2]+'</small></button>'}).join("");
 $("nbPresets").querySelectorAll("[data-p]").forEach(function(b){
  b.onclick=function(){
   var p=presets.filter(function(x){return x[0]===b.getAttribute("data-p")})[0];
   nbRun(p[4],p[1])}});
 $("nbAsk").onclick=function(){
  var q=$("nbQ").value.trim();
  if(!q){$("nbQ").focus();return}
  nbRun("أجب عن سؤال الطالب من المصادر وحدها، بأقسام ## مناسبة لحجم السؤال (سؤال صغير لا يحتاج محاضرة). ابدأ بالجواب المباشر في أول سطرين، ثم التفصيل بدليله.\n\nسؤال الطالب: "+q,"جواب دفترك")};
 $("nbLib").onclick=function(){
  var n=0;docs().forEach(function(d){if(nbAdd(d.title,d.text,d.kind||"مكتبتي"))n++});
  paintNb();
  toast(n?("📚 أضفت "+n+" من مواد مكتبتك إلى الدفتر"):"مواد مكتبتك في الدفتر أصلاً، أو ما عندك مواد مرفوعة بعد")};
 $("nbUpload").onclick=function(){goSection("home")};
 $("nbAdd").onclick=function(){
  var t=$("nbText").value.trim();
  if(t.length<40){toast("الصق نصاً أطول قليلاً، فالمصدر القصير جداً لا يُسأل");return}
  nbAdd($("nbTitle").value.trim()||("نص ملصوق "+NB.seq),t,"نص ملصوق");
  $("nbText").value="";$("nbTitle").value="";paintNb();award(4,"مصدر جديد في دفترك")};
 paintNb();paintPodcast();
 REFRESH.notebook=function(){
  /* مادة الطالب الحالية تدخل الدفتر وحدها أول مرة، فلا يبدأ فارغاً وهو قد رفع كتابه */
  var A=material();
  if(A&&!NB.sources.length)nbAdd(A.title,A.text,"مادتك الحالية");
  paintNb()};
 REFRESH.notebook();
};
function paintNb(){
 var box=$("nbList");if(!box)return;
 var on=nbOn();
 $("nbCount").textContent=NB.sources.length?
  on.length+" مصدراً مفعّلاً من "+NB.sources.length+" · "+on.reduce(function(a,s){return a+words(s.text)},0).toLocaleString("ar-EG-u-nu-latn")+" كلمة":"";
 if(!NB.sources.length){
  box.innerHTML='<div class="empty" style="padding:26px 18px"><div class="big">📓</div><h3>دفترك فارغ بعد</h3>'+
   '<p class="hint">أضف مواد مكتبتك بضغطة، أو الصق نص محاضرة تحت. بعدها اسأله ما شئت فيجيب منها وحدها.</p></div>';
  return;
 }
 box.innerHTML=NB.sources.map(function(s,i){
  return '<div class="tl-src" style="'+(s.on?"":"opacity:.5")+'"><span class="n">'+(i+1)+'</span>'+
   '<div style="flex:1;min-width:0"><b>'+esc(s.title)+'</b><small>'+esc(s.kind)+' · '+
   words(s.text).toLocaleString("ar-EG-u-nu-latn")+' كلمة</small>'+
   '<small>'+esc(clip(s.text,110))+'</small></div>'+
   '<div style="display:grid;gap:6px"><button class="chip" type="button" data-tog="'+s.id+'" style="min-height:38px;font-size:.8rem">'+(s.on?"مفعّل ✓":"معطّل")+'</button>'+
   '<button class="chip" type="button" data-del="'+s.id+'" style="min-height:38px;font-size:.8rem">احذف</button></div></div>'}).join("");
 box.querySelectorAll("[data-tog]").forEach(function(b){
  b.onclick=function(){var s=NB.sources.filter(function(x){return x.id===+b.getAttribute("data-tog")})[0];
   if(s)s.on=!s.on;paintNb()}});
 box.querySelectorAll("[data-del]").forEach(function(b){
  b.onclick=function(){NB.sources=NB.sources.filter(function(x){return x.id!==+b.getAttribute("data-del")});paintNb()}});
}
function nbBlock(){
 var on=nbOn(),cap=Math.max(3500,Math.floor(30000/Math.max(1,on.length)));
 return on.map(function(s,i){
  return "===== المصدر ["+(i+1)+"]: "+s.title+" =====\n"+
   (s.text.length<=cap?s.text:s.text.slice(0,cap)+"\n[قُصّ باقي هذا المصدر لطوله]")}).join("\n\n");
}
function nbRun(task,title){
 var out=$("nbOut"),on=nbOn();
 if(!on.length){out.innerHTML='<div class="tl-warn"><b>الدفتر فارغ.</b> أضف مصدراً واحداً على الأقل من اليمين، وبعدها اسألني ما شئت.</div>';return}
 var stop=working(out,"أقرأ مصادر الدفتر وأكتب…",
  ["أقرأ "+on.length+" مصدراً الآن، وأربط كل معلومة برقم مصدرها.",
   "إن لم أجد الجواب في مصادرك، سأقول لك ذلك بدل أن أخترعه.",
   "الجواب الموثّق يأخذ عادة ٢٠ إلى ٦٠ ثانية."]);
 ai("أنت دفتر مصادر الطالب. المصادر المرقّمة المعطاة هي معرفتك الوحيدة في هذا الجواب: لا تضف حقيقة من خارجها أبداً، ولا تكمل ناقصاً من عندك. "+
    "بعد كل معلومة أو فقرة ضع رقم مصدرها بين قوسين مربعين هكذا [1] أو [2][3] إن اتفق عليها مصدران. "+
    "إن سأل الطالب عما ليس في المصادر، فأول سطر في جوابك: «هذا ليس في مصادرك» ثم قل ما هو أقرب شيء فيها إليه. "+
    "وإن اختلفت المصادر، أظهر الخلاف برقميهما بدل أن تختار أحدها بصمت.\n\n"+task,
    nbBlock(),{max:8000})
 .then(function(r){
  stop();NB.last=r;
  out.innerHTML='<div class="sk-tool-head"><h3>'+esc(title)+'</h3><span class="hint">من '+on.length+' مصدراً، وكل معلومة برقمها</span></div>'+
   citeHtml(md(r),on)+actionRow()+
   '<div class="tl-chips" style="margin-top:10px"><button class="chip" type="button" id="nbToSlides">🖼️ اعمله عرضاً</button>'+
   '<button class="chip" type="button" id="nbToQuiz">🏆 اختبرني في الدفتر</button>'+
   '<button class="chip" type="button" id="nbToTree">🌳 المخطط الشجري</button></div>';
  wireActions(out,function(){return r},"sikandar-notebook");
  $("nbToSlides").onclick=function(){openTool("slides",true);
   setTimeout(function(){if($("slText")){$("slText").value=r;setSlideSource("text")}},80)};
  $("nbToQuiz").onclick=function(){openTool("challenge",true);
   setTimeout(function(){if($("gmText")){$("gmText").value=on.map(function(s){return s.text}).join("\n\n").slice(0,40000);setGameSource("text")}},80)};
  $("nbToTree").onclick=function(){goSection("tree")};
  award(8,"دفترك اشتغل");
 })
 .catch(function(e){stop();failBox(out,e,
  '<div class="tl-note">مصادرك محفوظة في الدفتر كما هي. والبودكاست تحت يشتغل من جهازك بلا نموذج إن أردت أن تسمعها الآن.</div>')});
}
/* ---- البودكاست: مذيعان يتكلمان عن مصادر الطالب ---- */
function paintPodcast(){
 var box=$("nbPod");if(!box)return;
 box.innerHTML='<div class="row" style="align-items:flex-start"><span style="font-size:2rem" aria-hidden="true">🎙️</span>'+
  '<div style="flex:1;min-width:220px"><h3>بودكاست دفترك</h3>'+
  '<p>مذيعان، سكندر ونور، يتكلمان عن مصادر دفترك كأنهما في استوديو: نور تسأل ما يسأله الطالب فعلاً، وسكندر يشرح بتشبيهاته. اسمعه وأنت تمشي أو في المواصلات، فالأذن تحفظ ما تتعب منه العين.</p></div></div>'+
  '<div class="tl-chips" id="podLen" role="group" aria-label="طول الحلقة">'+
  '<button class="chip" type="button" data-n="12" aria-pressed="false">قصيرة · ٣ دقائق</button>'+
  '<button class="chip" type="button" data-n="20" aria-pressed="true">متوسطة · ٦ دقائق</button>'+
  '<button class="chip" type="button" data-n="30" aria-pressed="false">طويلة · ١٠ دقائق</button></div>'+
  '<div class="row" style="margin-top:6px"><button class="btn btn-amber" type="button" id="podGo">🎬 اكتب الحلقة بالنموذج</button>'+
  '<button class="chip" type="button" id="podLocal">بلا نت: من جهازي الآن</button></div>'+
  '<div id="podStage" style="margin-top:16px"></div>';
 box.querySelectorAll("#podLen .chip").forEach(function(b){
  b.onclick=function(){box.querySelectorAll("#podLen .chip").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")})}});
 $("podGo").onclick=function(){makePodcast(true)};
 $("podLocal").onclick=function(){makePodcast(false)};
 if(NB.pod)renderPodcast();
}
function podTurns(){var b=document.querySelector('#podLen .chip[aria-pressed="true"]');return b?+b.getAttribute("data-n"):20}
function localPodcast(){
 var on=nbOn();if(!on.length)return null;
 var turns=[],title=on.length===1?on[0].title:"جولة في دفترك";
 turns.push({who:"نور",text:"أهلاً بكم في حلقة جديدة من سكندر. اليوم معنا "+(on.length===1?"مصدر واحد هو "+on[0].title:on.length+" مصادر من دفترك")+"، وسنمضي فيها معاً بلا استعجال. جاهز يا سكندر؟"});
 turns.push({who:"سكندر",text:"جاهز يا نور. خلّيني أقول أولاً ما سنخرج به: الصورة الكبيرة، ثم أهم ثلاث أفكار، ثم ما يلتبس على الطلاب عادة. وإن فاتك شيء، ارجع للمصدر نفسه في الدفتر، فكل ما نقوله منه."});
 on.slice(0,4).forEach(function(s,si){
  var A=window.analyse?analyse(s.text,s.title):null;
  var secs=A?A.sections.slice(0,4):[];
  turns.push({who:"نور",text:(si?"ننتقل الآن إلى ":"نبدأ بـ")+s.title+". ما الذي يجب أن يعلق في ذهني منه قبل أي تفصيل؟"});
  if(secs.length){
   turns.push({who:"سكندر",text:"هو مقسوم إلى "+A.sections.length+" أجزاء، وأهمها: "+secs.map(function(x){return x.title}).join("، ")+". لو عرفت لماذا جاءت بهذا الترتيب، فقد فهمت نصف المصدر."});
   secs.forEach(function(sec,i){
    var keys=(sec.key||[]).slice(0,2).map(function(k){return k.text});
    turns.push({who:"نور",text:["طيب، "+sec.title+" — اشرحه لي كما لو أنني لم أقرأه.","وماذا عن "+sec.title+"؟","نصل إلى "+sec.title+". ما لبّه؟","وآخر ما نأخذه هنا: "+sec.title+"."][i%4]});
    turns.push({who:"سكندر",text:keys.join(" ")||clip(sec.body,320)});
    if(sec.terms&&sec.terms.length)turns.push({who:"نور",text:"مرّت بي مصطلحات مثل "+sec.terms.slice(0,3).map(function(t){return t.term}).join(" و")+". هذه هي التي تُسأل عادة، صح؟"});
   });
  }else turns.push({who:"سكندر",text:clip(s.text,420)});
 });
 turns.push({who:"نور",text:"قبل أن نغلق، ما الجملة الواحدة التي تريد من المستمع أن يحملها معه؟"});
 turns.push({who:"سكندر",text:"أن يشرح ما سمعه الآن لشخص آخر، أو حتى لحائط غرفته. ما تستطيع شرحه بكلماتك صار لك، وما لا تستطيع فهو موضعك التالي في المذاكرة. وبعدها اختبر نفسك في قسم التحدي."});
 turns.push({who:"نور",text:"شكراً يا سكندر، وشكراً لك أنت لأنك ما زلت تحاول. نلقاك في الحلقة القادمة."});
 return {title:title,turns:turns};
}
function makePodcast(useAI){
 var stage=$("podStage"),on=nbOn();
 if(!on.length){stage.innerHTML='<p class="hint">أضف مصدراً إلى الدفتر أولاً، فالحلقة تُكتب من مصادرك أنت.</p>';return}
 if(!useAI){NB.pod=localPodcast();NB.turn=0;renderPodcast();award(8,"حلقة من جهازك");return}
 var stop=working(stage,"أكتب حلقة البودكاست…",
  ["مذيعان وحوار حقيقي، لا قراءة مملة للنص.","نور تسأل ما يسأله الطالب فعلاً، وسكندر يجيب من مصادرك وحدها.","الحلقة تأخذ عادة ٣٠ إلى ٧٠ ثانية."]);
 aiJSON("اكتب حلقة بودكاست تعليمية بالعربية من المصادر المعطاة وحدها، بمذيعين: «نور» فضولية تسأل ما يسأله الطالب فعلاً وتعترض وتطلب تشبيهاً، و«سكندر» يشرح بدفء ودقة ويصحح بلطف. "+
  "الحوار طبيعي يُسمع لا يُقرأ: جمل قصيرة، مقاطعات خفيفة، لحظات «آها»، وبلا عناوين ولا نقاط ولا أرقام مصادر تُنطق. غطِّ أهم ما في المصادر، واذكر ما يلتبس على الطلاب، واختم بتلخيص من نور بكلماتها وتصحيح سكندر له إن لزم. لا تخترع معلومة ليست في المصادر، وإن كان شيء ناقصاً فليقل سكندر إن المصادر لم تذكره. "+
  "عدد الأدوار نحو "+podTurns()+"، وكل دور جملتان إلى خمس جمل.",
  'أعد JSON بهذا الشكل بالضبط: {"title":"عنوان الحلقة","turns":[{"who":"نور","text":"..."},{"who":"سكندر","text":"..."}]}\n\n'+nbBlock(),
  {max:8000,temp:0.65})
 .then(function(j){
  stop();
  var turns=(j.turns||[]).filter(function(t){return t&&t.text}).map(function(t){
   return {who:/نور/.test(t.who||"")?"نور":"سكندر",text:String(t.text)}});
  if(turns.length<5)throw Error("الحلقة رجعت قصيرة جداً");
  NB.pod={title:j.title||"حلقة دفترك",turns:turns};NB.turn=0;
  renderPodcast();award(12,"حلقة بودكاست جديدة");
 })
 .catch(function(e){
  stop();
  NB.pod=localPodcast();NB.turn=0;renderPodcast();
  var n=document.createElement("div");n.className="tl-note";
  n.innerHTML="<b>النموذج ما ردّ، فكتب جهازك الحلقة من مصادرك نفسها.</b> "+esc(clip(e.message,120))+" الحلقة تحت جاهزة للسماع الآن، وجرّب النموذج مرة أخرى متى تحسّن النت إن أردت حواراً أغنى.";
  stage.insertBefore(n,stage.firstChild);
 });
}
function renderPodcast(){
 var stage=$("podStage");if(!stage||!NB.pod)return;
 var p=NB.pod,mins=Math.max(1,Math.round(p.turns.reduce(function(a,t){return a+words(t.text)},0)/135));
 stage.innerHTML='<div class="row" style="align-items:center">'+
  '<button class="tl-play" type="button" id="podPlay" aria-label="شغّل الحلقة أو أوقفها">▶</button>'+
  '<div style="flex:1;min-width:180px"><b style="font-size:1.15rem;color:#fff">'+esc(p.title)+'</b>'+
  '<p class="hint" style="margin:2px 0 0">سكندر ونور · '+p.turns.length+' دوراً · نحو '+mins+' دقائق · <span id="podWhere"></span></p></div>'+
  '<button class="chip" type="button" id="podBack">⏮ السابق</button>'+
  '<button class="chip" type="button" id="podNext">التالي ⏭</button>'+
  '<button class="chip" type="button" id="podRate">السرعة 1×</button>'+
  '<button class="chip" type="button" id="podDl">⬇ نص الحلقة</button></div>'+
  '<div class="tl-pod-scroll" id="podScroll">'+p.turns.map(function(t,i){
   return '<div class="tl-turn '+(t.who==="نور"?"b":"")+'" data-i="'+i+'"><span class="av">'+(t.who==="نور"?"ن":"س")+'</span>'+
    '<div><b>'+esc(t.who)+'</b>'+esc(t.text)+'</div></div>'}).join("")+'</div>'+
  '<p class="hint" style="margin-top:10px">الصوت من جهازك نفسه، فجودته تختلف من هاتف لآخر، والنص كامل أمامك إن فضّلت القراءة. اضغط أي دور لتبدأ منه.</p>';
 $("podPlay").onclick=function(){NB.playing?stopPodcast():playPodcast(NB.turn)};
 $("podBack").onclick=function(){var i=Math.max(0,NB.turn-1);NB.playing?playPodcast(i):markTurn(i)};
 $("podNext").onclick=function(){var i=Math.min(p.turns.length-1,NB.turn+1);NB.playing?playPodcast(i):markTurn(i)};
 $("podRate").onclick=function(){
  NB.rate=NB.rate===1?1.25:NB.rate===1.25?1.5:NB.rate===1.5?0.85:1;
  this.textContent="السرعة "+NB.rate+"×";
  if(NB.playing)playPodcast(NB.turn)};
 $("podDl").onclick=function(){
  downloadText(p.title+"\nبودكاست سكندر — سكندر ونور\n\n"+
   p.turns.map(function(t){return t.who+": "+t.text}).join("\n\n"),safeName(p.title)+"-podcast.txt")};
 stage.querySelectorAll(".tl-turn").forEach(function(d){
  d.onclick=function(){playPodcast(+d.getAttribute("data-i"))}});
 markTurn(NB.turn);
}
function markTurn(i){
 NB.turn=i;
 document.querySelectorAll("#podScroll .tl-turn").forEach(function(d){
  var on=+d.getAttribute("data-i")===i;
  d.classList.toggle("on",on);
  if(on)d.scrollIntoView({block:"nearest",behavior:"smooth"})});
 var w=$("podWhere");
 if(w&&NB.pod)w.textContent="الدور "+(i+1)+" من "+NB.pod.turns.length;
}
function playPodcast(i){
 if(!NB.pod||!window.speechSynthesis){
  toast("متصفحك ما يدعم القراءة الصوتية، والنص كامل أمامك");return}
 speechSynthesis.cancel();
 if(i>=NB.pod.turns.length){stopPodcast();markTurn(0);award(10,"سمعت الحلقة كلها");return}
 NB.playing=true;markTurn(i);
 var btn=$("podPlay");if(btn)btn.textContent="⏸";
 var t=NB.pod.turns[i],u=new SpeechSynthesisUtterance(t.text);
 u.lang=isAr(t.text)?"ar-SA":"en-US";u.rate=NB.rate;
 /* صوتان مختلفان فعلاً إن وُجدا على الجهاز، وإلا نبرتان مختلفتان */
 var vs=speechSynthesis.getVoices().filter(function(v){return v.lang&&v.lang.indexOf(u.lang.slice(0,2))===0});
 if(vs.length>1)u.voice=t.who==="نور"?vs[1]:vs[0];
 else if(vs.length)u.voice=vs[0];
 u.pitch=t.who==="نور"?1.18:0.88;
 u.onend=function(){if(NB.playing)playPodcast(i+1)};
 u.onerror=function(){if(NB.playing)playPodcast(i+1)};
 speechSynthesis.speak(u);
}
function stopPodcast(){
 NB.playing=false;
 if(window.speechSynthesis)speechSynthesis.cancel();
 var b=$("podPlay");if(b)b.textContent="▶";
}

/* ================= مصادر حقيقية من الشبكة ================= */
function getJSON(url,ms){
 var ctl=window.AbortController?new AbortController():null;
 var t=ctl?setTimeout(function(){ctl.abort()},ms||25000):0;
 return fetch(url,{headers:{"Accept":"application/json"},signal:ctl?ctl.signal:undefined})
  .then(function(r){clearTimeout(t);if(!r.ok)throw Error("HTTP "+r.status);return r.json()},
        function(e){clearTimeout(t);throw e});
}
function wikiSources(lg,q,n,project){
 project=project||"wikipedia";
 var base="https://"+lg+"."+project+".org/w/api.php?format=json&origin=*&";
 var names={wikipedia:lg==="ar"?"ويكيبيديا العربية":"English Wikipedia",
            wikibooks:lg==="ar"?"ويكي الكتب":"Wikibooks",
            wikiversity:lg==="ar"?"ويكي الجامعة":"Wikiversity"};
 return getJSON(base+"action=query&list=search&srnamespace=0&srlimit="+n+"&srsearch="+encodeURIComponent(q))
 .then(function(j){
  var titles=((j.query||{}).search||[]).map(function(x){return x.title});
  /* نص كامل لكل صفحة على حدة: واجهة ويكيبيديا لا تعطي إلا نصاً كاملاً
     واحداً في الطلب الواحد، فالطلب المجمّع يرجع بمصدر واحد ويخفي الباقي */
  return Promise.all(titles.map(function(t){
   return getJSON(base+"action=query&redirects=1&prop=extracts|info&inprop=url&explaintext=1&exsectionformat=plain&titles="+
     encodeURIComponent(t),30000)
    .then(function(j2){
     var pages=(j2.query||{}).pages||{};
     var p=Object.keys(pages).map(function(k){return pages[k]})[0]||{};
     return {title:p.title||t,
      url:p.fullurl||("https://"+lg+"."+project+".org/wiki/"+encodeURIComponent(t.replace(/ /g,"_"))),
      where:names[project],text:String(p.extract||"").trim()}})
    .catch(function(){return null});
  }));
 })
 .then(function(list){
  return (list||[]).filter(function(s){return s&&s.text.length>180})})
 .catch(function(){return []});
}
function europePMC(q,n,fromYear){
 var query=q+(fromYear?" AND FIRST_PDATE:["+fromYear+"-01-01 TO 3000-01-01]":"");
 return getJSON("https://www.ebi.ac.uk/europepmc/webservices/rest/search?query="+encodeURIComponent(query)+
  "&format=json&pageSize="+n+"&resultType=core",30000)
 .then(function(j){
  return (((j.resultList||{}).result)||[]).map(function(r){
   var authors=((r.authorList||{}).author||[]).map(function(a){return a.fullName}).filter(Boolean);
   return {title:String(r.title||"").replace(/\.$/,""),authors:authors,
    year:+r.pubYear||null,journal:((r.journalInfo||{}).journal||{}).title||r.source||"",
    doi:r.doi||"",cites:r.citedByCount||0,oa:r.isOpenAccess==="Y",
    abstract:String(r.abstractText||"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(),
    where:"Europe PMC",type:r.pubType||"",
    url:r.doi?("https://doi.org/"+r.doi):("https://europepmc.org/article/"+(r.source||"MED")+"/"+r.id)}})
   .filter(function(p){return p.title})})
 .catch(function(){return []});
}
function crossref(q,n,fromYear){
 var u="https://api.crossref.org/works?rows="+n+"&query="+encodeURIComponent(q)+
  "&select=title,author,published,DOI,container-title,is-referenced-by-count,abstract,URL,type,license"+
  (fromYear?"&filter=from-pub-date:"+fromYear+"-01-01":"");
 return getJSON(u,30000)
 .then(function(j){
  return (((j.message||{}).items)||[]).map(function(r){
   var d=(((r.published||{})["date-parts"]||[])[0]||[])[0];
   return {title:String((r.title||[])[0]||"").replace(/\s+/g," ").trim(),
    authors:(r.author||[]).map(function(a){return ((a.given||"")+" "+(a.family||"")).trim()}).filter(Boolean),
    year:d||null,journal:(r["container-title"]||[])[0]||"",doi:r.DOI||"",
    cites:r["is-referenced-by-count"]||0,oa:!!(r.license&&r.license.length),
    abstract:String(r.abstract||"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(),
    where:"Crossref",type:r.type||"",url:r.URL||(r.DOI?"https://doi.org/"+r.DOI:"")}})
   .filter(function(p){return p.title.length>8})})
 .catch(function(){return []});
}
function dedupePapers(list){
 var seen={},out=[];
 list.forEach(function(p){
  var k=(p.doi||"").toLowerCase()||p.title.toLowerCase().replace(/[^\w]+/g,"").slice(0,70);
  if(seen[k]){
   var old=out[seen[k]-1];
   if((p.abstract||"").length>(old.abstract||"").length)old.abstract=p.abstract;
   old.cites=Math.max(old.cites||0,p.cites||0);old.oa=old.oa||p.oa;
   return}
  seen[k]=out.push(p)});
 return out;
}

/* ================= ٣) البحث الموثّق ================= */
var SR={sources:[],q:"",answer:"",depth:"deep"};
BUILD.search=function(host){
 host.innerHTML=
 '<label class="fl" for="srQ">ما الذي تريد أن تعرفه بدليله؟</label>'+
 '<textarea id="srQ" rows="2" placeholder="مثال: لماذا يسبب نقص الحديد تعباً حتى قبل أن تظهر الأنيميا؟ أو: كيف تكشف أنظمة كشف التسلل هجمات اليوم الصفري؟"></textarea>'+
 '<div class="tl-chips" id="srDepth" role="group" aria-label="عمق البحث">'+
 '<button class="chip" type="button" data-d="quick" aria-pressed="false">⚡ سريع · مصادر قليلة</button>'+
 '<button class="chip" type="button" data-d="deep" aria-pressed="true">🔍 عميق · موسوعات وكتب ومحاضرات</button>'+
 '<button class="chip" type="button" data-d="academic" aria-pressed="false">🎓 أكاديمي · ومعها أوراق علمية</button></div>'+
 '<div class="row"><button class="btn btn-teal" type="button" id="srGo">ابحث ووثّق ←</button>'+
 '<span class="hint">المصادر تصلك أولاً بروابطها، ثم الجواب منها وحدها.</span></div>'+
 '<div class="tl-chips" id="srIdeas" style="margin-top:14px"></div>'+
 '<div class="tl-out" id="srOut" aria-live="polite"></div>';
 host.querySelectorAll("#srDepth .chip").forEach(function(b){
  b.onclick=function(){SR.depth=b.getAttribute("data-d");
   host.querySelectorAll("#srDepth .chip").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")})}});
 var ideas=["ما الفرق بين التعلم الآلي والتعلم العميق والذكاء الاصطناعي؟","كيف تعمل اللقاحات ولماذا تحتاج جرعة منشطة؟","لماذا تنهار الجسور بسبب الرنين؟","ما أسباب التضخم في الاقتصادات الصغيرة؟"];
 $("srIdeas").innerHTML=ideas.map(function(q){return '<button class="chip" type="button">'+esc(q)+'</button>'}).join("");
 $("srIdeas").querySelectorAll("button").forEach(function(b){
  b.onclick=function(){$("srQ").value=b.textContent;runSearch()}});
 $("srGo").onclick=runSearch;
};
function paintSources(box,sources){
 box.innerHTML='<div class="sk-tool-head"><h3>المصادر التي وجدتها</h3><span class="hint">'+sources.length+' مصدراً حقيقياً، اضغط أي واحد لتفتحه بنفسك</span></div>'+
  '<div class="tl-list">'+sources.map(function(s,i){
   return '<div class="tl-src"><span class="n">'+(i+1)+'</span><div style="flex:1;min-width:0">'+
    '<b><a href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(s.title)+'</a></b>'+
    '<small>'+esc(s.where)+(s.year?" · "+s.year:"")+(s.cites?" · "+s.cites+" استشهاداً":"")+'</small>'+
    '<small>'+esc(clip(s.text,240))+'</small></div></div>'}).join("")+'</div>';
}
function runSearch(){
 var q=$("srQ").value.trim(),out=$("srOut");
 if(!q){$("srQ").focus();return}
 SR.q=q;
 var ar=isAr(q),deep=SR.depth!=="quick";
 out.innerHTML='<div id="srWait"></div><div id="srSrcs"></div><div id="srAns"></div>';
 var stop=working($("srWait"),"أبحث لك الآن في المصادر المفتوحة…",
  ["ويكيبيديا بالعربية والإنجليزية"+(deep?"، وويكي الكتب وويكي الجامعة":"")+(SR.depth==="academic"?"، وقواعد الأوراق العلمية":"")+".",
   "المصادر أولاً دائماً، فلا أكتب جواباً ثم أفتش له عن دليل."]);
 var jobs=[wikiSources(ar?"ar":"en",q,deep?4:3),
           wikiSources(ar?"en":"ar",q,deep?3:2)];
 if(deep){jobs.push(wikiSources("ar",q,2,"wikibooks"));jobs.push(wikiSources("en",q,2,"wikiversity"))}
 if(SR.depth==="academic"){
  jobs.push(europePMC(q,4).then(function(ps){return ps.map(function(p){
    return {title:p.title,url:p.url,where:p.journal||p.where,year:p.year,cites:p.cites,text:p.abstract}}).filter(function(s){return s.text.length>120})}));
  jobs.push(crossref(q,4).then(function(ps){return ps.map(function(p){
    return {title:p.title,url:p.url,where:p.journal||p.where,year:p.year,cites:p.cites,text:p.abstract}}).filter(function(s){return s.text.length>120})}));}
 Promise.all(jobs).then(function(parts){
  var seen={},sources=[];
  parts.forEach(function(list){list.forEach(function(s){
   var k=s.title.toLowerCase();
   if(seen[k])return;seen[k]=1;sources.push(s)})});
  sources=sources.slice(0,SR.depth==="quick"?5:10);
  SR.sources=sources;
  if(!sources.length){
   stop();
   out.innerHTML='<div class="tl-warn"><b>ما وصلت لمصدر واحد.</b> إما النت مقطوع، وإما السؤال مكتوب بصيغة لا تفهمها محركات الموسوعات. جرّب كلمات مفتاحية أقصر — «أنيميا نقص الحديد أعراض» بدل جملة طويلة — أو اسأل الشارح الذكي إن كنت تريد شرحاً بلا توثيق.</div>'+
    '<div class="tl-chips"><button class="chip" type="button" id="srToChat">💬 اسأل الشارح الذكي</button></div>';
   $("srToChat").onclick=function(){openTool("chat",true);
    setTimeout(function(){if($("chIn"))$("chIn").value=q},80)};
   return;
  }
  paintSources($("srSrcs"),sources);
  stop();
  var stop2=working($("srAns"),"أكتب الجواب من هذه المصادر وحدها…",
   ["كل معلومة برقم مصدرها، وما لم تقله المصادر لا أقوله.",
    "إن اختلفت المصادر، سأريك الخلاف بدل أن أخفيه."]);
  var block=sources.map(function(s,i){
   return "===== ["+(i+1)+"] "+s.title+" — "+s.where+(s.year?" ("+s.year+")":"")+" =====\n"+s.text.slice(0,deep?3800:5000)}).join("\n\n");
  ai("أنت محرك بحث موثّق. المصادر المرقّمة المعطاة هي معرفتك الوحيدة هنا: لا تضف حقيقة من خارجها مهما بدت بديهية، ولا تذكر مصدراً غيرها. "+
     "ضع رقم المصدر بين قوسين مربعين [1] بعد كل معلومة أو فقرة، ورقمين إن اتفق مصدران. "+
     "رتّب الجواب: ## 🎯 الجواب في ثلاثة أسطر، ## 🧩 التفصيل بدليله، ## ⚖️ أين تختلف المصادر أو تنقص (وإن لم تختلف فقل ما الذي لم تغطِّه)، ## ❓ أسئلة تالية تستحق البحث (ثلاثة، كل واحد في سطر). "+
     "إن لم تجب المصادر عن السؤال فعلاً، فقل ذلك في أول سطر صراحة ثم قل ما هو أقرب ما فيها إليه.",
     "سؤال الطالب: "+q+"\n\n"+block,{max:7500})
  .then(function(r){
   stop2();SR.answer=r;
   $("srAns").innerHTML=citeHtml(md(r),sources)+actionRow()+
    '<div class="tl-note" style="margin-top:14px"><b>تابع على المصادر نفسها</b> — سؤال ثانٍ بلا بحث جديد، فيكون أسرع:'+
    '<div class="row" style="margin-top:10px"><input type="text" id="srFollow" placeholder="مثال: بسّط الجزء الثاني، أو: ما الأرقام المهمة هنا؟" style="flex:1;min-width:200px">'+
    '<button class="btn btn-deep btn-sm" type="button" id="srFollowGo">تابع</button></div><div id="srFollowOut"></div></div>'+
    '<div class="tl-chips" style="margin-top:12px"><button class="chip" type="button" id="srToNb">📓 ضع المصادر في دفتري</button>'+
    '<button class="chip" type="button" id="srToPapers">🎓 أوراق علمية عن الموضوع</button>'+
    '<button class="chip" type="button" id="srToSlides">🖼️ اعمله عرضاً</button></div>';
   wireActions($("srAns"),function(){return r+"\n\nالمصادر:\n"+sources.map(function(s,i){return "["+(i+1)+"] "+s.title+" — "+s.where+"\n"+s.url}).join("\n")},"sikandar-research");
   $("srFollowGo").onclick=function(){
    var f=$("srFollow").value.trim();if(!f)return;
    var st3=working($("srFollowOut"),"أجيب من المصادر نفسها…");
    ai("أجب من المصادر المرقّمة المعطاة وحدها، برقم المصدر [1] بعد كل معلومة، وباختصار يناسب سؤالاً تابعاً. إن لم يكن الجواب فيها فقل ذلك.",
       "السؤال الأصلي: "+q+"\nسؤال المتابعة: "+f+"\n\n"+block,{max:3500})
     .then(function(r2){st3();$("srFollowOut").innerHTML=citeHtml(md(r2),sources)})
     .catch(function(e){st3();failBox($("srFollowOut"),e)})};
   $("srToNb").onclick=function(){
    var n=0;sources.forEach(function(s){if(nbAdd(s.title,s.text,s.where))n++});
    toast("📓 صارت "+n+" مصادر في دفترك");openTool("notebook",true)};
   $("srToPapers").onclick=function(){openTool("papers",true);
    setTimeout(function(){if($("ppQ"))$("ppQ").value=q},80)};
   $("srToSlides").onclick=function(){openTool("slides",true);
    setTimeout(function(){if($("slText")){$("slText").value=r;setSlideSource("text");
     if($("slTopic"))$("slTopic").value=clip(q,80)}},80)};
   award(8,"بحث موثّق كامل");
  })
  .catch(function(e){
   stop2();
   failBox($("srAns"),e,'<div class="tl-ok"><b>لكن المصادر فوقك حقيقية وكاملة الروابط</b>، فبحثك ما ضاع. افتح أقربها، أو ضعها في دفترك واسألها متى تحسّن النت.</div>');
  });
 });
}

/* ================= ٤) صانع العروض ================= */
var SL_THEMES={
 teal:{name:"سكندر",bg:"07332F",bg2:"0B4A41",ink:"EAFFF8",sub:"A8D8CC",acc:"FFD98A",acc2:"2FC4A8",card:"0E4A42",onAcc:"2A1C02"},
 night:{name:"ليلي",bg:"0A1024",bg2:"1B2350",ink:"EEF1FF",sub:"AAB4E8",acc:"FFB35C",acc2:"7C8CFF",card:"1A2150",onAcc:"2A1602"},
 med:{name:"طبي",bg:"06141B",bg2:"0E2C3A",ink:"E6F4F8",sub:"93B8C4",acc:"FF8A7A",acc2:"3FC1D4",card:"10303F",onAcc:"2E0D08"},
 paper:{name:"ورقي فاتح",bg:"F6F0E1",bg2:"EFE4CC",ink:"2A2113",sub:"6D5C3D",acc:"B57708",acc2:"0B7A68",card:"FFFDF6",onAcc:"FFFFFF"},
 violet:{name:"بنفسجي",bg:"191238",bg2:"2B1D63",ink:"EEE9FF",sub:"C6BDF0",acc:"FFD98A",acc2:"B9A6FF",card:"2A1D5E",onAcc:"2A1C02"}
};
var SL={deck:null,i:0,theme:"teal",source:"topic"};
BUILD.slides=function(host){
 host.innerHTML=
 '<div class="tl-chips" id="slSrc" role="group" aria-label="مصدر العرض">'+
 '<button class="chip" type="button" data-s="topic" aria-pressed="true">✍️ موضوع أكتبه</button>'+
 '<button class="chip" type="button" data-s="material" aria-pressed="false">📚 مادتي المرفوعة</button>'+
 '<button class="chip" type="button" data-s="text" aria-pressed="false">📄 نص ألصقه</button></div>'+
 '<label class="fl" for="slTopic">عنوان العرض أو موضوعه</label>'+
 '<input type="text" id="slTopic" placeholder="مثال: الأنيميا المنجلية — من الجين إلى العلاج">'+
 '<div id="slTextWrap" hidden style="margin-top:12px"><label class="fl" for="slText">النص</label>'+
 '<textarea id="slText" rows="6" placeholder="الصق المحاضرة أو المقال أو ملاحظاتك، وأنا أرتّبها شرائح…"></textarea></div>'+
 '<div class="tl-opts">'+
  '<div><label class="fl" for="slN">عدد الشرائح</label><select id="slN"><option>6</option><option selected>9</option><option>12</option><option>15</option></select></div>'+
  '<div><label class="fl" for="slAud">لمن تعرض؟</label><select id="slAud"><option value="class">زملائي في القاعة</option><option value="doctor">الدكتور — تقييم أكاديمي</option><option value="school">طلاب مدرسة</option><option value="public">جمهور عام</option><option value="defense">مناقشة بحث أو رسالة</option></select></div>'+
  '<div><label class="fl" for="slMin">وقت العرض</label><select id="slMin"><option value="5">٥ دقائق</option><option value="10" selected>١٠ دقائق</option><option value="20">٢٠ دقيقة</option></select></div>'+
 '</div>'+
 '<label class="fl">شكل العرض</label><div class="tl-themes" id="slThemes">'+
  Object.keys(SL_THEMES).map(function(k){
   var t=SL_THEMES[k];
   return '<button class="tl-theme" type="button" data-t="'+k+'" aria-pressed="'+(k==="teal")+'">'+
    '<i style="background:linear-gradient(135deg,#'+t.bg+',#'+t.bg2+');box-shadow:inset 0 -9px 0 #'+t.acc+'"></i><span>'+t.name+'</span></button>'}).join("")+'</div>'+
 '<div class="row" style="margin-top:18px"><button class="btn btn-teal" type="button" id="slGo">🖼️ اصنع العرض بالنموذج</button>'+
 '<button class="btn btn-ghost" type="button" id="slLocal">بلا نت: من مادتي أو نصي الآن</button></div>'+
 '<div class="tl-out" id="slOut" aria-live="polite"></div>';
 host.querySelectorAll("#slSrc .chip").forEach(function(b){
  b.onclick=function(){setSlideSource(b.getAttribute("data-s"))}});
 host.querySelectorAll("#slThemes .tl-theme").forEach(function(b){
  b.onclick=function(){SL.theme=b.getAttribute("data-t");
   host.querySelectorAll("#slThemes .tl-theme").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});
   if(SL.deck)renderDeck()}});
 $("slGo").onclick=function(){makeDeck(true)};
 $("slLocal").onclick=function(){makeDeck(false)};
 REFRESH.slides=function(){if(material()&&SL.source==="topic"&&!SL.deck)setSlideSource("material")};
 REFRESH.slides();
};
function setSlideSource(s){
 if(s==="material"&&!material()){toast("ارفع مادتك أولاً، أو الصق نصاً هنا");s="text"}
 SL.source=s;
 document.querySelectorAll("#slSrc .chip").forEach(function(x){
  x.setAttribute("aria-pressed",x.getAttribute("data-s")===s?"true":"false")});
 var w=$("slTextWrap");if(w)w.hidden=s!=="text";
 var A=material();
 if(s==="material"&&A&&$("slTopic")&&!$("slTopic").value)$("slTopic").value=A.title;
}
function slideText(){
 if(SL.source==="material"&&material())return {title:material().title,text:material().text,A:material()};
 if(SL.source==="text"){
  var t=$("slText").value.trim();
  return {title:$("slTopic").value.trim(),text:t,A:t.length>200&&window.analyse?analyse(t,$("slTopic").value.trim()||"العرض"):null}}
 return {title:$("slTopic").value.trim(),text:"",A:null};
}
function localDeck(src,n){
 var A=src.A;if(!A)return null;
 var secs=A.sections.slice(0,Math.max(2,n-3));
 var slides=[{layout:"cover",title:src.title||A.title,sub:"عرض من مادتك نفسها · "+A.sections.length+" أقسام",bullets:[],notes:"ابدأ بسؤال يمسك القاعة، ثم قل في جملة واحدة ما الذي سيخرجون به من عرضك."},
  {layout:"agenda",title:"محاور العرض",bullets:secs.map(function(s){return clip(s.title,70)}).slice(0,7),
   notes:"لا تقرأ المحاور كلها. قل لماذا هذا الترتيب بالذات، فالترتيب هو قصتك."}];
 secs.forEach(function(s){
  var keys=(s.key||[]).map(function(k){return k.text});
  slides.push({layout:"bullets",title:clip(s.title,80),
   bullets:(keys.length?keys:[s.body]).slice(0,4).map(function(x){return clip(x,130)}),
   notes:keys.slice(0,4).join(" ")+(s.terms&&s.terms.length?" المصطلحات التي قد تُسأل عنها هنا: "+s.terms.map(function(t){return t.term}).join("، ")+".":"")});
 });
 slides.push({layout:"quote",title:"الخلاصة",
  big:clip((A.sections[0].key&&A.sections[0].key[0]?A.sections[0].key[0].text:A.title),190),bullets:[],
  notes:"اختم بهذه الجملة ثم توقف. الصمت بعد الخلاصة أقوى من شريحة «شكراً» مزدحمة."});
 slides.push({layout:"closing",title:"أسئلتكم",sub:"شكراً لحسن استماعكم",bullets:[],
  notes:"جهّز في رأسك جواباً لأصعب سؤالين متوقعين، وإن لم تعرف جواباً فقل ذلك بثقة ووعد بالرجوع إليه."});
 return {title:src.title||A.title,slides:slides};
}
function makeDeck(useAI){
 var out=$("slOut"),src=slideText(),n=+$("slN").value;
 if(SL.source==="topic"&&!src.title){$("slTopic").focus();toast("اكتب موضوع العرض أولاً");return}
 if(SL.source==="text"&&src.text.length<120){toast("الصق نصاً أطول قليلاً ليصير عرضاً");return}
 if(!useAI){
  var d=localDeck(src,n);
  if(!d){out.innerHTML='<div class="tl-warn"><b>بلا نت أحتاج مادة أبني منها.</b> الموضوع وحده لا يكفي، فأنا لا أخترع محتوى عرضك. ارفع مادتك أو الصق نصاً، أو اصنعه بالنموذج.</div>';return}
  SL.deck=d;SL.i=0;renderDeck();award(10,"عرض من مادتك");return;
 }
 var auds={class:"زملاء الطالب في القاعة، فيريد أن يُفهم وأن لا يُملّ",
  doctor:"الدكتور الذي سيقيّمه أكاديمياً، فالدقة والترتيب والمصطلح الصحيح قبل الإبهار",
  school:"طلاب مدرسة، فكلمات سهلة وأمثلة من حياتهم وبلا مصطلح بلا شرح",
  public:"جمهور عام غير متخصص، فقصة أولاً ثم معلومة",
  defense:"لجنة مناقشة بحث أو رسالة، فالمشكلة والمنهج والنتائج والحدود، وملاحظات تتوقع أسئلة اللجنة"};
 var stop=working(out,"أرتّب عرضك شريحة شريحة…",
  ["شريحة جيدة فكرة واحدة، لا صفحة كتاب مصغّرة.","أكتب مع كل شريحة ملاحظات متحدث تقولها أنت، فلا تقرأ ما على الشاشة.","العرض الكامل يأخذ عادة ٣٠ إلى ٧٠ ثانية."]);
 aiJSON("أنت مصمم عروض أكاديمية خبير. اصنع عرضاً من "+(n-2)+" شريحة محتوى (سأضيف أنا الغلاف والمحاور)، لجمهور هو: "+auds[$("slAud").value]+
  "، ووقت العرض "+$("slMin").value+" دقائق. قواعد الشريحة: فكرة واحدة، عنوان يقول النتيجة لا الموضوع («العلاج المبكر يغيّر المصير» لا «العلاج»)، "+
  "وثلاث إلى خمس نقاط قصيرة لا تتجاوز النقطة ١٤ كلمة، وبلا جملة كاملة منقولة من كتاب. نوّع الأشكال: أكثرها bullets، وواحدة أو اثنتان numbers إن كان في المادة أرقام حقيقية فقط، "+
  "وواحدة quote للفكرة التي يجب أن تبقى. لكل شريحة ملاحظات متحدث من ٥٠ إلى ٩٠ كلمة: ما يقوله الطالب فعلاً، ومثال أو تشبيه، وسؤال قد يُسأل عنه هنا وجوابه في جملة. "+
  "آخر شريحة خلاصة بثلاث نقاط. "+(src.text?"المحتوى من المادة المعطاة وحدها، ولا تضف رقماً أو حقيقة ليست فيها.":"المحتوى من معرفتك، وكن دقيقاً ولا تخترع أرقاماً؛ إن لم تكن متأكداً من رقم فلا تكتبه."),
  'أعد JSON بهذا الشكل بالضبط: {"title":"عنوان العرض","subtitle":"سطر واحد تحت العنوان","slides":[{"layout":"bullets","title":"...","bullets":["...","..."],"notes":"..."},{"layout":"numbers","title":"...","nums":[{"v":"70%","l":"ما يعنيه الرقم"}],"notes":"..."},{"layout":"quote","title":"...","big":"الجملة الكبيرة","notes":"..."}]}\n\n'+
  "الموضوع: "+(src.title||$("slTopic").value.trim())+
  (src.text?"\n\nالمادة:\n"+src.text.slice(0,26000):""),
  {max:9000,temp:0.5})
 .then(function(j){
  stop();
  var content=(j.slides||[]).filter(function(s){return s&&s.title}).map(function(s){
   return {layout:["bullets","numbers","quote"].indexOf(s.layout)>=0?s.layout:"bullets",
    title:String(s.title),bullets:(s.bullets||[]).slice(0,6).map(String),
    nums:(s.nums||[]).slice(0,4).map(function(x){return {v:String(x.v||""),l:String(x.l||"")}}),
    big:String(s.big||""),notes:String(s.notes||"")}});
  if(content.length<3)throw Error("العرض رجع قصيراً جداً");
  var title=j.title||src.title||"عرضي";
  SL.deck={title:title,slides:[
   {layout:"cover",title:title,sub:j.subtitle||"",bullets:[],
    notes:"ابدأ بسؤال أو موقف يمسك القاعة في عشرين ثانية، ثم قل ما الذي سيخرجون به. لا تقرأ عنوانك، فهو أمامهم."},
   {layout:"agenda",title:"محاور العرض",
    bullets:content.slice(0,7).map(function(s){return clip(s.title,72)}),
    notes:"لا تسرد المحاور كلها. قل لماذا هذا الترتيب، فالترتيب هو قصتك."}
  ].concat(content).concat([
   {layout:"closing",title:"أسئلتكم",sub:"شكراً لحسن استماعكم",bullets:[],
    notes:"إن سُئلت عما لا تعرف، قل ذلك بثقة واعرض أن ترجع إليه. الصدق هنا أقوى من جواب مرتجَل."}])};
  SL.i=0;renderDeck();award(14,"عرض كامل جاهز");
 })
 .catch(function(e){
  stop();
  var d=localDeck(src,n);
  if(d){SL.deck=d;SL.i=0;renderDeck();
   var note=document.createElement("div");note.className="tl-note";
   note.innerHTML="<b>النموذج ما ردّ، فبنى جهازك العرض من مادتك نفسها.</b> "+esc(clip(e.message,110))+" العرض تحت كامل وقابل للتعديل والتنزيل، وجرّب النموذج مرة أخرى إن أردت عناوين أذكى وملاحظات أغنى.";
   out.insertBefore(note,out.firstChild);
  }else failBox(out,e,'<div class="tl-note">لو رفعت مادتك أو لصقت نصاً، بنى جهازك العرض بلا نت أصلاً.</div>');
 });
}
function slideHtml(s,i,total,editable){
 var t=SL_THEMES[SL.theme],ed=editable?' contenteditable="true" spellcheck="false"':"";
 var inner="";
 if(s.layout==="numbers"&&(s.nums||[]).length){
  inner='<div class="nums">'+s.nums.map(function(x,k){
   return '<div class="num" style="background:#'+t.card+'"><b style="color:#'+(k%2?t.acc2:t.acc)+'" data-f="numv" data-k="'+k+'"'+ed+'>'+esc(x.v)+'</b>'+
    '<span style="color:#'+t.sub+'" data-f="numl" data-k="'+k+'"'+ed+'>'+esc(x.l)+'</span></div>'}).join("")+'</div>';
 }else if(s.layout==="quote"){
  inner='<p class="bigq" data-f="big"'+ed+'>'+esc(s.big||s.title)+'</p>';
 }else if((s.bullets||[]).length){
  inner='<ul>'+s.bullets.map(function(b,k){
   return '<li><span class="d" style="background:#'+(k%2?t.acc2:t.acc)+';color:#'+t.bg+'">'+(k+1)+'</span>'+
    '<span data-f="bullet" data-k="'+k+'"'+ed+'>'+esc(b)+'</span></li>'}).join("")+'</ul>';
 }
 return '<div class="tl-slide '+(s.layout==="cover"||s.layout==="closing"?"cover":"")+'" '+
  'style="background:linear-gradient(140deg,#'+t.bg+' 0%,#'+t.bg2+' 100%);color:#'+t.ink+'">'+
  '<div class="brandline"><span style="color:#'+t.acc+'">سكندر رفيقك التعليمي</span>'+
  '<span style="color:#'+t.sub+';direction:ltr">'+(i+1)+" / "+total+'</span></div>'+
  '<div class="acc" style="background:#'+t.acc+'"></div>'+
  (s.layout==="quote"?"":'<h4 data-f="title"'+ed+'>'+esc(s.title)+'</h4>')+
  (s.sub?'<p class="sub" style="color:#'+t.sub+'" data-f="sub"'+ed+'>'+esc(s.sub)+'</p>':"")+
  inner+
  '<div class="foot"><span style="color:#'+t.sub+'">'+esc(clip(SL.deck?SL.deck.title:"",60))+'</span>'+
  '<span style="color:#'+t.acc2+'">◆</span></div></div>';
}
function renderDeck(){
 var out=$("slOut"),d=SL.deck;if(!out||!d)return;
 SL.i=clamp(SL.i,0,d.slides.length-1);
 var s=d.slides[SL.i];
 out.innerHTML=
 '<div class="sk-tool-head"><h3>'+esc(d.title)+'</h3><span class="hint">'+d.slides.length+' شرائح · انقر أي كلمة على الشريحة لتعدّلها</span></div>'+
 '<div class="tl-slide-wrap" id="slStage">'+slideHtml(s,SL.i,d.slides.length,true)+'</div>'+
 '<div class="row" style="margin-top:14px">'+
  '<button class="btn btn-amber" type="button" id="slPresent">▶ اعرض بملء الشاشة</button>'+
  '<button class="btn btn-deep" type="button" id="slPptx">⬇ PowerPoint ‏(.pptx)</button>'+
  '<button class="btn btn-ghost" type="button" id="slNotesDl">ملاحظات المتحدث</button>'+
  '<button class="btn btn-ghost" type="button" id="slOutline">مخطط نصي</button></div>'+
 '<div class="tl-chips" style="margin-top:12px">'+
  '<button class="chip" type="button" id="slPrev">→ السابقة</button>'+
  '<button class="chip" type="button" id="slNext">التالية ←</button>'+
  '<button class="chip" type="button" id="slAdd">＋ شريحة</button>'+
  '<button class="chip" type="button" id="slDup">انسخها</button>'+
  '<button class="chip" type="button" id="slMoveL">قدّمها</button>'+
  '<button class="chip" type="button" id="slMoveR">أخّرها</button>'+
  '<button class="chip" type="button" id="slDel">احذفها</button>'+
  '<button class="chip" type="button" id="slBetter">✨ حسّن هذه الشريحة</button></div>'+
 '<label class="fl" for="slNotes" style="margin-top:14px">🎤 ما تقوله وأنت تعرض هذه الشريحة</label>'+
 '<textarea id="slNotes" rows="3">'+esc(s.notes||"")+'</textarea>'+
 '<div id="slMsg"></div>'+
 '<div class="tl-rail" id="slRail">'+d.slides.map(function(x,i){
   var t=SL_THEMES[SL.theme];
   return '<button class="tl-thumb" type="button" data-i="'+i+'" aria-pressed="'+(i===SL.i)+'" '+
    'style="background:linear-gradient(140deg,#'+t.bg+',#'+t.bg2+');color:#'+t.ink+'">'+
    '<small style="color:#'+t.acc+'">'+(i+1)+" · "+({cover:"غلاف",agenda:"محاور",bullets:"نقاط",numbers:"أرقام",quote:"فكرة كبيرة",closing:"ختام"}[x.layout]||"شريحة")+'</small>'+
    '<b>'+esc(x.layout==="quote"?(x.big||x.title):x.title)+'</b></button>'}).join("")+'</div>';
 /* التعديل على الشريحة نفسها */
 out.querySelectorAll("#slStage [data-f]").forEach(function(el){
  el.addEventListener("blur",function(){
   var f=el.getAttribute("data-f"),k=+el.getAttribute("data-k"),v=el.textContent.trim();
   if(f==="title")s.title=v;else if(f==="sub")s.sub=v;else if(f==="big")s.big=v;
   else if(f==="bullet"){if(v)s.bullets[k]=v;else s.bullets.splice(k,1)}
   else if(f==="numv")s.nums[k].v=v;else if(f==="numl")s.nums[k].l=v;
   renderDeck()});
  el.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();el.blur()}})});
 $("slNotes").onchange=function(){s.notes=this.value};
 $("slRail").querySelectorAll("[data-i]").forEach(function(b){
  b.onclick=function(){s.notes=$("slNotes").value;SL.i=+b.getAttribute("data-i");renderDeck()}});
 $("slPrev").onclick=function(){SL.i=Math.max(0,SL.i-1);renderDeck()};
 $("slNext").onclick=function(){SL.i=Math.min(d.slides.length-1,SL.i+1);renderDeck()};
 $("slAdd").onclick=function(){
  d.slides.splice(SL.i+1,0,{layout:"bullets",title:"شريحة جديدة",bullets:["النقطة الأولى","النقطة الثانية"],notes:""});
  SL.i++;renderDeck()};
 $("slDup").onclick=function(){
  d.slides.splice(SL.i+1,0,JSON.parse(JSON.stringify(s)));SL.i++;renderDeck()};
 $("slMoveL").onclick=function(){if(SL.i>0){var x=d.slides[SL.i-1];d.slides[SL.i-1]=s;d.slides[SL.i]=x;SL.i--;renderDeck()}};
 $("slMoveR").onclick=function(){if(SL.i<d.slides.length-1){var x=d.slides[SL.i+1];d.slides[SL.i+1]=s;d.slides[SL.i]=x;SL.i++;renderDeck()}};
 $("slDel").onclick=function(){
  if(d.slides.length<3){toast("العرض يحتاج ثلاث شرائح على الأقل");return}
  d.slides.splice(SL.i,1);renderDeck()};
 $("slPresent").onclick=presentDeck;
 $("slPptx").onclick=function(){
  s.notes=$("slNotes").value;
  try{
   download(pptxBlob(d,SL_THEMES[SL.theme]),safeName(d.title)+".pptx");
   $("slMsg").innerHTML='<div class="tl-ok"><b>نزّلت ملف PowerPoint حقيقياً</b> بـ'+d.slides.length+' شرائح وملاحظات المتحدث في مكانها الصحيح تحت كل شريحة. يفتح في PowerPoint وLibreOffice وعلى هاتفك، وتقدر تعدّله هناك كما تشاء.</div>';
   award(10,"عرضك في يدك");
  }catch(e){$("slMsg").innerHTML='<div class="tl-warn">ما قدرت أبني الملف: '+esc(e.message)+' — المخطط النصي والملاحظات ينزّلان على أي حال.</div>'}};
 $("slNotesDl").onclick=function(){
  s.notes=$("slNotes").value;
  downloadText(d.title+"\nملاحظات المتحدث\n\n"+d.slides.map(function(x,i){
   return "الشريحة "+(i+1)+": "+x.title+"\n"+(x.notes||"—")}).join("\n\n"),safeName(d.title)+"-notes.txt")};
 $("slOutline").onclick=function(){
  downloadText(d.title+"\n\n"+d.slides.map(function(x,i){
   return (i+1)+". "+x.title+(x.sub?"\n   "+x.sub:"")+(x.big?"\n   «"+x.big+"»":"")+
    (x.bullets||[]).map(function(b){return "\n   - "+b}).join("")+
    (x.nums||[]).map(function(n2){return "\n   - "+n2.v+" — "+n2.l}).join("")}).join("\n\n"),
   safeName(d.title)+"-outline.txt")};
 $("slBetter").onclick=function(){
  var msg=$("slMsg"),stop=working(msg,"أحسّن هذه الشريحة…");
  aiJSON("حسّن شريحة عرض واحدة: عنوان يقول النتيجة لا الموضوع، ونقاط أقصر وأوضح لا تتجاوز النقطة ١٤ كلمة، وملاحظات متحدث من ٥٠ إلى ٩٠ كلمة بمثال وسؤال متوقع. لا تضف رقماً أو حقيقة ليست في الشريحة أو في سياق العرض.",
   'أعد JSON: {"title":"...","bullets":["..."],"notes":"..."}\n\nعنوان العرض: '+d.title+
   "\nالشريحة الحالية: "+JSON.stringify({title:s.title,bullets:s.bullets,notes:s.notes}),{max:1800})
  .then(function(j){stop();
   if(j.title)s.title=String(j.title);
   if(j.bullets&&j.bullets.length){s.bullets=j.bullets.map(String);if(s.layout==="quote")s.layout="bullets"}
   if(j.notes)s.notes=String(j.notes);
   renderDeck();toast("✨ صارت الشريحة أوضح")})
  .catch(function(e){stop();failBox(msg,e)})};
}
function presentDeck(){
 var d=SL.deck;if(!d)return;
 var i=SL.i,notesOn=false;
 var ov=document.createElement("div");ov.className="tl-present";ov.setAttribute("role","dialog");
 ov.setAttribute("aria-label","عرض بملء الشاشة");
 document.body.appendChild(ov);
 document.body.style.overflow="hidden";
 function paint(){
  ov.innerHTML='<div class="stage"><div class="tl-slide-wrap">'+slideHtml(d.slides[i],i,d.slides.length,false)+'</div></div>'+
   (notesOn?'<div class="notes"><b>🎤 ملاحظاتك:</b> '+esc(d.slides[i].notes||"لا ملاحظات لهذه الشريحة.")+'</div>':"")+
   '<div class="bar"><button class="chip" type="button" data-a="prev">→ السابقة</button>'+
   '<b>'+(i+1)+" / "+d.slides.length+'</b>'+
   '<button class="chip" type="button" data-a="next">التالية ←</button>'+
   '<button class="chip" type="button" data-a="notes">'+(notesOn?"أخفِ ملاحظاتي":"🎤 ملاحظاتي")+'</button>'+
   '<button class="chip" type="button" data-a="speak">🔊 اقرأ ملاحظاتي</button>'+
   '<span class="hint" style="color:#8fb8ad">الأسهم والمسافة للتنقل، وEsc للخروج</span>'+
   '<button class="chip" type="button" data-a="exit" style="margin-inline-start:auto">✕ أنهِ العرض</button></div>';
  ov.querySelectorAll("[data-a]").forEach(function(b){
   b.onclick=function(){
    var a=b.getAttribute("data-a");
    if(a==="prev")i=Math.max(0,i-1);
    else if(a==="next")i=Math.min(d.slides.length-1,i+1);
    else if(a==="notes")notesOn=!notesOn;
    else if(a==="speak"){speakText(d.slides[i].notes||d.slides[i].title);return}
    else if(a==="exit"){close();return}
    paint()}});
  ov.querySelector(".stage").onclick=function(e){
   if(e.target.closest("button"))return;
   i=Math.min(d.slides.length-1,i+1);paint()};
 }
 function keys(e){
  if(e.key==="Escape")close();
  else if(e.key===" "||e.key==="ArrowLeft"||e.key==="PageDown"){e.preventDefault();i=Math.min(d.slides.length-1,i+1);paint()}
  else if(e.key==="ArrowRight"||e.key==="PageUp"){e.preventDefault();i=Math.max(0,i-1);paint()}
  else if(e.key==="n"||e.key==="N"){notesOn=!notesOn;paint()}
 }
 function close(){
  document.removeEventListener("keydown",keys);
  if(window.speechSynthesis)speechSynthesis.cancel();
  document.body.style.overflow="";ov.remove();
  SL.i=i;renderDeck();
 }
 document.addEventListener("keydown",keys);
 paint();
 if(ov.requestFullscreen)ov.requestFullscreen().catch(function(){});
 award(6,"عرضت بملء الشاشة");
}

/* ---- ملف PowerPoint حقيقي، يُبنى هنا في المتصفح بلا مكتبة خارجية ---- */
function zipStore(files){
 var enc=new TextEncoder(),table=[];
 for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;table[n]=c>>>0}
 function crc32(u8){var c=0xFFFFFFFF;for(var i=0;i<u8.length;i++)c=table[(c^u8[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0}
 var chunks=[],central=[],offset=0;
 function u16(v){return [v&255,(v>>>8)&255]}
 function u32(v){return [v&255,(v>>>8)&255,(v>>>16)&255,(v>>>24)&255]}
 files.forEach(function(f){
  var name=enc.encode(f.name),data=typeof f.data==="string"?enc.encode(f.data):f.data,crc=crc32(data);
  var head=new Uint8Array([].concat(u32(0x04034b50),u16(20),u16(0x0800),u16(0),u16(0),u16(0x21),
   u32(crc),u32(data.length),u32(data.length),u16(name.length),u16(0)));
  chunks.push(head,name,data);
  central.push(new Uint8Array([].concat(u32(0x02014b50),u16(20),u16(20),u16(0x0800),u16(0),u16(0),u16(0x21),
   u32(crc),u32(data.length),u32(data.length),u16(name.length),u16(0),u16(0),u16(0),u16(0),u32(0),u32(offset))),name);
  offset+=head.length+name.length+data.length;
 });
 var cdSize=central.reduce(function(a,c){return a+c.length},0);
 var end=new Uint8Array([].concat(u32(0x06054b50),u16(0),u16(0),u16(files.length),u16(files.length),
  u32(cdSize),u32(offset),u16(0)));
 return new Blob(chunks.concat(central,[end]),
  {type:"application/vnd.openxmlformats-officedocument.presentationml.presentation"});
}
function xesc(s){return String(s==null?"":s).replace(/[<>&"']/g,function(c){
 return {"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;","'":"&apos;"}[c]})
 .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,"")}
function pptxBlob(deck,t){
 var NS='xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"';
 var REL="http://schemas.openxmlformats.org/officeDocument/2006/relationships/";
 var HEAD='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
 var W=12192000,H=6858000,rtl=isAr(deck.title+" "+deck.slides.map(function(s){return s.title}).join(" "));
 var GROUP='<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>'+
  '<p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>';
 function rels(list){
  return HEAD+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+
   list.map(function(r,i){return '<Relationship Id="rId'+(i+1)+'" Type="'+r[0]+'" Target="'+r[1]+'"/>'}).join("")+'</Relationships>'}
 function run(text,sz,color,bold){
  return '<a:r><a:rPr lang="'+(rtl?"ar-SA":"en-US")+'" sz="'+sz+'"'+(bold?' b="1"':"")+' dirty="0">'+
   '<a:solidFill><a:srgbClr val="'+color+'"/></a:solidFill>'+
   '<a:latin typeface="Calibri"/><a:ea typeface="Calibri"/><a:cs typeface="Calibri"/></a:rPr>'+
   '<a:t>'+xesc(text)+'</a:t></a:r>'}
 function para(text,o){
  o=o||{};
  var algn=o.algn||(rtl?"r":"l");
  return '<a:p><a:pPr'+(o.bullet?' marL="342900" indent="-342900"':"")+' algn="'+algn+'"'+(rtl&&!o.ltr?' rtl="1"':"")+'>'+
   (o.spaceBefore?'<a:spcBef><a:spcPts val="'+o.spaceBefore+'"/></a:spcBef>':"")+
   (o.bullet?'<a:buClr><a:srgbClr val="'+(o.bulletColor||t.acc)+'"/></a:buClr><a:buSzPct val="80000"/><a:buFont typeface="Arial"/><a:buChar char="●"/>':"<a:buNone/>")+
   '</a:pPr>'+run(text,o.sz||2000,o.color||t.ink,o.bold)+'</a:p>'}
 var shapeId=1;
 function shape(x,y,cx,cy,fill,paras,anchor,round){
  shapeId++;
  return '<p:sp><p:nvSpPr><p:cNvPr id="'+shapeId+'" name="Shape '+shapeId+'"/><p:cNvSpPr'+(paras?' txBox="1"':"")+'/><p:nvPr/></p:nvSpPr>'+
   '<p:spPr><a:xfrm><a:off x="'+Math.round(x)+'" y="'+Math.round(y)+'"/><a:ext cx="'+Math.round(cx)+'" cy="'+Math.round(cy)+'"/></a:xfrm>'+
   '<a:prstGeom prst="'+(round?"roundRect":"rect")+'"><a:avLst'+(round?'><a:gd name="adj" fmla="val 9000"/></a:avLst':"/")+'> </a:prstGeom>'.replace("> </a:prstGeom>","></a:prstGeom>")+
   (fill?'<a:solidFill><a:srgbClr val="'+fill+'"/></a:solidFill>':"<a:noFill/>")+'<a:ln><a:noFill/></a:ln></p:spPr>'+
   '<p:txBody><a:bodyPr wrap="square"'+(anchor?' anchor="'+anchor+'"':"")+'><a:normAutofit/></a:bodyPr><a:lstStyle/>'+
   (paras&&paras.length?paras.join(""):"<a:p/>")+'</p:txBody></p:sp>'}
 function slideXml(s,i,total){
  shapeId=1;
  var M=731520,inner=W-2*M,shapes=[];
  /* شريط اللون العلوي واسم المنصة ورقم الشريحة */
  shapes.push(shape(0,0,W,64008,t.acc,null));
  shapes.push(shape(rtl?W-M-inner*0.62:M,274320,inner*0.62,365760,null,
   [para("سكندر رفيقك التعليمي",{sz:1400,color:t.acc,bold:1,algn:rtl?"r":"l"})]));
  shapes.push(shape(rtl?M:M+inner*0.65,274320,inner*0.35,365760,null,
   [para((i+1)+" / "+total,{sz:1300,color:t.sub,ltr:1,algn:rtl?"l":"r"})]));
  if(s.layout==="cover"||s.layout==="closing"){
   shapes.push(shape(rtl?W-M-1371600:M,2286000,1371600,91440,t.acc,null,null,true));
   shapes.push(shape(M,2560320,inner,2100000,null,
    [para(s.title,{sz:s.layout==="cover"?4400:4000,color:t.ink,bold:1})]));
   if(s.sub)shapes.push(shape(M,4350000,inner,800000,null,[para(s.sub,{sz:2000,color:t.sub})]));
  }else if(s.layout==="quote"){
   shapes.push(shape(M,1900000,inner,2600000,null,
    [para("«",{sz:5400,color:t.acc,bold:1}),para(s.big||s.title,{sz:3200,color:t.ink,bold:1})],"ctr"));
  }else{
   shapes.push(shape(M,900000,inner,1200000,null,[para(s.title,{sz:3200,color:t.ink,bold:1})]));
   shapes.push(shape(rtl?W-M-1100000:M,2050000,1100000,70000,t.acc2,null,null,true));
   if(s.layout==="numbers"&&(s.nums||[]).length){
    var nums=s.nums.slice(0,4),gap=228600,cw=(inner-gap*(nums.length-1))/nums.length;
    nums.forEach(function(x,k){
     var idx=rtl?nums.length-1-k:k;
     shapes.push(shape(M+idx*(cw+gap),2400000,cw,2600000,t.card,
      [para(x.v,{sz:4000,color:k%2?t.acc2:t.acc,bold:1,algn:"ctr"}),
       para(x.l,{sz:1600,color:t.sub,algn:"ctr",spaceBefore:1200})],"ctr",true));
    });
    if((s.bullets||[]).length)shapes.push(shape(M,5300000,inner,900000,null,
     s.bullets.slice(0,2).map(function(b){return para(b,{sz:1800,color:t.ink,bullet:1,spaceBefore:600})})));
   }else{
    var bullets=(s.bullets||[]).slice(0,7);
    var sz=bullets.length>5?2000:bullets.length>3?2300:2600;
    shapes.push(shape(M,2350000,inner,3900000,null,
     bullets.map(function(b,k){return para(b,{sz:sz,color:t.ink,bullet:1,
      bulletColor:k%2?t.acc2:t.acc,spaceBefore:k?1400:0})})));
   }
  }
  shapes.push(shape(M,H-520000,inner,320000,null,
   [para(clip(deck.title,70),{sz:1150,color:t.sub})]));
  return HEAD+'<p:sld '+NS+'><p:cSld><p:bg><p:bgPr><a:solidFill><a:srgbClr val="'+t.bg+'"/></a:solidFill><a:effectLst/></p:bgPr></p:bg>'+
   '<p:spTree>'+GROUP+shapes.join("")+'</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>';
 }
 function notesXml(s){
  var lines=String(s.notes||"").split(/\n+/).filter(Boolean);
  if(!lines.length)lines=["لا ملاحظات لهذه الشريحة بعد."];
  return HEAD+'<p:notes '+NS+'><p:cSld><p:spTree>'+GROUP+
   '<p:sp><p:nvSpPr><p:cNvPr id="2" name="Slide Image Placeholder"/><p:cNvSpPr><a:spLocks noGrp="1" noRot="1" noChangeAspect="1"/></p:cNvSpPr>'+
   '<p:nvPr><p:ph type="sldImg"/></p:nvPr></p:nvSpPr><p:spPr/></p:sp>'+
   '<p:sp><p:nvSpPr><p:cNvPr id="3" name="Notes Placeholder"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr>'+
   '<p:nvPr><p:ph type="body" idx="1"/></p:nvPr></p:nvSpPr><p:spPr/>'+
   '<p:txBody><a:bodyPr/><a:lstStyle/>'+
   lines.map(function(l){return '<a:p><a:pPr algn="'+(rtl?"r":"l")+'"'+(rtl?' rtl="1"':"")+'><a:buNone/></a:pPr>'+
    '<a:r><a:rPr lang="'+(rtl?"ar-SA":"en-US")+'" sz="1400" dirty="0"><a:latin typeface="Calibri"/><a:cs typeface="Calibri"/></a:rPr>'+
    '<a:t>'+xesc(l)+'</a:t></a:r></a:p>'}).join("")+
   '</p:txBody></p:sp></p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:notes>';
 }
 var theme=HEAD+'<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Sikandar"><a:themeElements>'+
  '<a:clrScheme name="Sikandar"><a:dk1><a:srgbClr val="0D2420"/></a:dk1><a:lt1><a:srgbClr val="FFFFFF"/></a:lt1>'+
  '<a:dk2><a:srgbClr val="'+t.bg+'"/></a:dk2><a:lt2><a:srgbClr val="E9F0EE"/></a:lt2>'+
  '<a:accent1><a:srgbClr val="'+t.acc2+'"/></a:accent1><a:accent2><a:srgbClr val="'+t.acc+'"/></a:accent2>'+
  '<a:accent3><a:srgbClr val="14699E"/></a:accent3><a:accent4><a:srgbClr val="5B4B9E"/></a:accent4>'+
  '<a:accent5><a:srgbClr val="C2452D"/></a:accent5><a:accent6><a:srgbClr val="A56F0A"/></a:accent6>'+
  '<a:hlink><a:srgbClr val="14699E"/></a:hlink><a:folHlink><a:srgbClr val="5B4B9E"/></a:folHlink></a:clrScheme>'+
  '<a:fontScheme name="Sikandar">'+["majorFont","minorFont"].map(function(f){
    return '<a:'+f+'><a:latin typeface="Calibri"/><a:ea typeface="Calibri"/><a:cs typeface="Calibri"/></a:'+f+'>'}).join("")+'</a:fontScheme>'+
  '<a:fmtScheme name="Sikandar"><a:fillStyleLst>'+
   '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst>'+
  '<a:lnStyleLst>'+[6350,12700,19050].map(function(w){
    return '<a:ln w="'+w+'" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/><a:miter/></a:ln>'}).join("")+'</a:lnStyleLst>'+
  '<a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst>'+
  '<a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst>'+
  '</a:fmtScheme></a:themeElements><a:objectDefaults/><a:extraClrSchemeLst/></a:theme>';
 var clrMap='<p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>';
 function placeholder(id,name,type,idx,x,y,cx,cy,text,sz){
  return '<p:sp><p:nvSpPr><p:cNvPr id="'+id+'" name="'+name+'"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr>'+
   '<p:nvPr><p:ph type="'+type+'"'+(idx!=null?' idx="'+idx+'"':"")+'/></p:nvPr></p:nvSpPr>'+
   '<p:spPr><a:xfrm><a:off x="'+x+'" y="'+y+'"/><a:ext cx="'+cx+'" cy="'+cy+'"/></a:xfrm>'+
   '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr>'+
   '<p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:r><a:rPr lang="ar-SA" sz="'+(sz||1800)+'"><a:latin typeface="Calibri"/><a:cs typeface="Calibri"/></a:rPr>'+
   '<a:t>'+xesc(text||"")+'</a:t></a:r></a:p></p:txBody></p:sp>'}
 var master=HEAD+'<p:sldMaster '+NS+'><p:cSld><p:bg><p:bgPr><a:solidFill><a:srgbClr val="'+t.bg+'"/></a:solidFill><a:effectLst/></p:bgPr></p:bg>'+
  '<p:spTree>'+GROUP+
  placeholder(2,"Title Placeholder","title",null,731520,457200,10728960,1143000,"العنوان",3200)+
  placeholder(3,"Text Placeholder","body",null,731520,1828800,10728960,4350000,"النص",2000)+
  '</p:spTree></p:cSld>'+clrMap+
  '<p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst>'+
  '<p:txStyles><p:titleStyle/><p:bodyStyle/><p:otherStyle/></p:txStyles></p:sldMaster>';
 var layout=HEAD+'<p:sldLayout '+NS+' type="blank" preserve="1"><p:cSld name="Blank"><p:spTree>'+GROUP+'</p:spTree></p:cSld>'+
  '<p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>';
 var notesMaster=HEAD+'<p:notesMaster '+NS+'><p:cSld><p:spTree>'+GROUP+
  placeholder(2,"Slide Image Placeholder","sldImg",null,1371600,1143000,4114800,2313432,"",1200)+
  placeholder(3,"Notes Placeholder","body",1,685800,4114800,5486400,4114800,"الملاحظات",1400)+
  '</p:spTree></p:cSld>'+clrMap+'<p:notesStyle/></p:notesMaster>';
 var n=deck.slides.length,files=[];
 var types=['<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>',
  '<Default Extension="xml" ContentType="application/xml"/>',
  '<Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>',
  '<Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>',
  '<Override PartName="/ppt/notesMasters/notesMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.notesMaster+xml"/>',
  '<Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>',
  '<Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>',
  '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>',
  '<Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>'];
 for(var i=1;i<=n;i++){
  types.push('<Override PartName="/ppt/slides/slide'+i+'.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>');
  types.push('<Override PartName="/ppt/notesSlides/notesSlide'+i+'.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.notesSlide+xml"/>');
 }
 files.push({name:"[Content_Types].xml",data:HEAD+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'+types.join("")+'</Types>'});
 files.push({name:"_rels/.rels",data:rels([[REL+"officeDocument","ppt/presentation.xml"],
  ["http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties","docProps/core.xml"],
  [REL+"extended-properties","docProps/app.xml"]])});
 files.push({name:"docProps/core.xml",data:HEAD+
  '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">'+
  '<dc:title>'+xesc(deck.title)+'</dc:title><dc:creator>سكندر رفيقك التعليمي</dc:creator><cp:lastModifiedBy>سكندر</cp:lastModifiedBy>'+
  '<dcterms:created xsi:type="dcterms:W3CDTF">'+new Date().toISOString().replace(/\.\d+Z$/,"Z")+'</dcterms:created></cp:coreProperties>'});
 files.push({name:"docProps/app.xml",data:HEAD+
  '<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"><Application>Sikandar</Application><Slides>'+n+'</Slides></Properties>'});
 /* rId1 القالب، rId2 قالب الملاحظات، rId3 السمة، ثم الشرائح */
 files.push({name:"ppt/presentation.xml",data:HEAD+'<p:presentation '+NS+' saveSubsetFonts="1">'+
  '<p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst>'+
  '<p:notesMasterIdLst><p:notesMasterId r:id="rId2"/></p:notesMasterIdLst>'+
  '<p:sldIdLst>'+deck.slides.map(function(s,k){return '<p:sldId id="'+(256+k)+'" r:id="rId'+(4+k)+'"/>'}).join("")+'</p:sldIdLst>'+
  '<p:sldSz cx="'+W+'" cy="'+H+'"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>'});
 files.push({name:"ppt/_rels/presentation.xml.rels",data:rels(
  [[REL+"slideMaster","slideMasters/slideMaster1.xml"],
   [REL+"notesMaster","notesMasters/notesMaster1.xml"],
   [REL+"theme","theme/theme1.xml"]].concat(
   deck.slides.map(function(s,k){return [REL+"slide","slides/slide"+(k+1)+".xml"]})))});
 files.push({name:"ppt/theme/theme1.xml",data:theme});
 files.push({name:"ppt/slideMasters/slideMaster1.xml",data:master});
 files.push({name:"ppt/slideMasters/_rels/slideMaster1.xml.rels",data:rels(
  [[REL+"slideLayout","../slideLayouts/slideLayout1.xml"],[REL+"theme","../theme/theme1.xml"]])});
 files.push({name:"ppt/slideLayouts/slideLayout1.xml",data:layout});
 files.push({name:"ppt/slideLayouts/_rels/slideLayout1.xml.rels",data:rels(
  [[REL+"slideMaster","../slideMasters/slideMaster1.xml"]])});
 files.push({name:"ppt/notesMasters/notesMaster1.xml",data:notesMaster});
 files.push({name:"ppt/notesMasters/_rels/notesMaster1.xml.rels",data:rels(
  [[REL+"theme","../theme/theme1.xml"]])});
 deck.slides.forEach(function(s,k){
  files.push({name:"ppt/slides/slide"+(k+1)+".xml",data:slideXml(s,k,n)});
  files.push({name:"ppt/slides/_rels/slide"+(k+1)+".xml.rels",data:rels(
   [[REL+"slideLayout","../slideLayouts/slideLayout1.xml"],
    [REL+"notesSlide","../notesSlides/notesSlide"+(k+1)+".xml"]])});
  files.push({name:"ppt/notesSlides/notesSlide"+(k+1)+".xml",data:notesXml(s)});
  files.push({name:"ppt/notesSlides/_rels/notesSlide"+(k+1)+".xml.rels",data:rels(
   [[REL+"notesMaster","../notesMasters/notesMaster1.xml"],
    [REL+"slide","../slides/slide"+(k+1)+".xml"]])});
 });
 return zipStore(files);
}

/* ================= ٥) التحدي ================= */
var GM={source:"material",mode:"race",qs:[],i:0,score:0,streak:0,best:0,right:0,
 timer:0,left:0,total:20,bots:[],log:[],running:false,paused:false,sound:true,cards:null,card:0,flip:false,known:{}};
var GM_SHAPES=["▲","◆","●","■"];
BUILD.challenge=function(host){
 host.innerHTML=
 '<div class="tl-chips" id="gmSrc" role="group" aria-label="مصدر الأسئلة">'+
 '<button class="chip" type="button" data-s="material" aria-pressed="true">📚 مادتي المرفوعة</button>'+
 '<button class="chip" type="button" data-s="topic" aria-pressed="false">✍️ موضوع أكتبه</button>'+
 '<button class="chip" type="button" data-s="text" aria-pressed="false">📄 نص ألصقه</button></div>'+
 '<div id="gmTopicWrap" hidden><label class="fl" for="gmTopic">الموضوع</label>'+
 '<input type="text" id="gmTopic" placeholder="مثال: قلب الإنسان، قوانين نيوتن، أمن الشبكات، النحو العربي…"></div>'+
 '<div id="gmTextWrap" hidden><label class="fl" for="gmText">النص الذي تُبنى منه الأسئلة</label>'+
 '<textarea id="gmText" rows="5" placeholder="الصق المحاضرة أو الدرس…"></textarea></div>'+
 '<div class="tl-presets" id="gmModes" style="margin-top:16px">'+
  [["race","🏁 سباق النقاط","مؤقّت، وسرعتك ترفع نقاطك، ومنصة تتويج في النهاية",2],
   ["calm","🎯 تدريب هادئ","بلا مؤقّت، وشرح ودليل بعد كل سؤال",0],
   ["flash","🃏 فلاش كاردز","اقلب البطاقة، وفرّق ما عرفته مما لم تعرفه",3]].map(function(m){
   return '<button class="tl-preset" type="button" data-m="'+m[0]+'" aria-pressed="'+(m[0]==="race")+'" style="--k:var(--c'+m[3]+');--ks:var(--c'+m[3]+'s)">'+
    '<b>'+m[1]+'</b><small>'+m[2]+'</small></button>'}).join("")+'</div>'+
 '<div class="tl-opts">'+
  '<div><label class="fl" for="gmN">عدد الأسئلة</label><select id="gmN"><option>5</option><option selected>10</option><option>15</option><option>20</option></select></div>'+
  '<div><label class="fl" for="gmHard">الصعوبة (مع النموذج)</label><select id="gmHard"><option value="easy">تثبيت الأساس</option><option value="mid" selected>مستوى الاختبار</option><option value="hard">أصعب من الاختبار</option></select></div>'+
  '<div><label class="fl" for="gmSec">وقت السؤال في السباق</label><select id="gmSec"><option value="12">١٢ ثانية — نار</option><option value="20" selected>٢٠ ثانية</option><option value="35">٣٥ ثانية — هادئ</option></select></div>'+
 '</div>'+
 '<div class="row" style="margin-top:6px"><button class="btn btn-amber" type="button" id="gmGo">🏁 ابدأ الآن</button>'+
 '<button class="btn btn-ghost" type="button" id="gmAI">✨ أسئلة أعمق بالنموذج</button>'+
 '<button class="chip" type="button" id="gmSound" aria-pressed="true">🔊 الصوت</button></div>'+
 '<p class="hint" id="gmHint" style="margin-top:12px"></p>'+
 '<div class="tl-out" id="gmOut" aria-live="polite"></div>';
 host.querySelectorAll("#gmSrc .chip").forEach(function(b){
  b.onclick=function(){setGameSource(b.getAttribute("data-s"))}});
 host.querySelectorAll("#gmModes .tl-preset").forEach(function(b){
  b.onclick=function(){GM.mode=b.getAttribute("data-m");
   host.querySelectorAll("#gmModes .tl-preset").forEach(function(x){
    x.setAttribute("aria-pressed",x===b?"true":"false");
    x.style.boxShadow=x===b?"0 0 0 3px var(--amber-soft)":""});
   $("gmGo").textContent=GM.mode==="flash"?"🃏 اصنع بطاقاتي":GM.mode==="calm"?"🎯 ابدأ التدريب":"🏁 ابدأ الآن"}});
 host.querySelector('#gmModes [data-m="race"]').style.boxShadow="0 0 0 3px var(--amber-soft)";
 $("gmSound").onclick=function(){GM.sound=!GM.sound;
  this.setAttribute("aria-pressed",GM.sound?"true":"false");
  this.textContent=GM.sound?"🔊 الصوت":"🔇 صامت"};
 $("gmGo").onclick=function(){startChallenge(false)};
 $("gmAI").onclick=function(){startChallenge(true)};
 REFRESH.challenge=function(){
  if(!material()&&GM.source==="material")setGameSource("topic");
  paintGameHint()};
 REFRESH.challenge();
};
function paintGameHint(){
 var h=$("gmHint");if(!h)return;
 var A=material();
 h.textContent=GM.source==="material"&&A?
  "الأسئلة من «"+A.title+"» وحدها، من جملها وأرقامها وتعريفاتها، وبعد كل جواب أريك الدليل باقتباسه الحرفي. هذا يشتغل بلا نت وفوراً. النموذج يكتب أسئلة فهم وتطبيق أعمق، ويحتاج نتاً.":
  "الموضوع والنص الملصوق يحتاجان النموذج ليكتب الأسئلة، إلا الفلاش كاردز من نصك فتُصنع على جهازك. ارفع مادتك وتصير الأسئلة فورية وبلا نت وبدليلها.";
}
function setGameSource(s){
 if(s==="material"&&!material()){toast("ارفع مادتك أولاً، أو اكتب موضوعاً");s="topic"}
 GM.source=s;
 document.querySelectorAll("#gmSrc .chip").forEach(function(x){
  x.setAttribute("aria-pressed",x.getAttribute("data-s")===s?"true":"false")});
 if($("gmTopicWrap"))$("gmTopicWrap").hidden=s!=="topic";
 if($("gmTextWrap"))$("gmTextWrap").hidden=s!=="text";
 paintGameHint();
}
function beep(good){
 if(!GM.sound)return;
 try{
  GM.ctx=GM.ctx||new (window.AudioContext||window.webkitAudioContext)();
  if(GM.ctx.state==="suspended")GM.ctx.resume();
  (good?[659,880,1318]:[220,175]).forEach(function(f,i){
   var o=GM.ctx.createOscillator(),g=GM.ctx.createGain(),t=GM.ctx.currentTime+i*0.09;
   o.type=good?"sine":"triangle";o.frequency.value=f;
   g.gain.setValueAtTime(0.14,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.22);
   o.connect(g);g.connect(GM.ctx.destination);o.start(t);o.stop(t+0.24)});
 }catch(e){}
}
function gameMaterial(){
 if(GM.source==="material")return material();
 if(GM.source==="text"){
  var t=$("gmText").value.trim();
  return t.length>200&&window.analyse?analyse(t,"نصك"):null}
 return null;
}
function startChallenge(useAI){
 var out=$("gmOut"),n=+$("gmN").value;
 stopGameTimer();
 if(GM.mode==="flash"&&!useAI){
  var A=gameMaterial();
  if(!A){out.innerHTML='<div class="tl-warn"><b>البطاقات على جهازك تحتاج مادة أو نصاً.</b> ارفع كتابك أو الصق درساً، أو اضغط «أسئلة أعمق بالنموذج» فيصنعها من الموضوع.</div>';return}
  var cards=(A.concepts||[]).map(function(c){return {q:c.term,a:c.text,k:(A.sections[c.section]||{}).title||""}});
  if(cards.length<4){
   cards=A.sections.flatMap(function(s){return (s.key||[]).slice(0,2).map(function(k){
    return {q:s.title,a:k.text,k:"من مادتك"}})});
  }
  if(!cards.length){out.innerHTML='<div class="tl-warn">مادتك قصيرة جداً لبطاقات صادقة. أضف مادة أطول.</div>';return}
  GM.cards=shuf(cards).slice(0,30);GM.card=0;GM.flip=false;GM.known={};
  renderFlash();return;
 }
 if(!useAI){
  if(GM.source!=="material"){
   out.innerHTML='<div class="tl-note"><b>الموضوع والنص الملصوق يحتاجان النموذج.</b> أبدأ به الآن — ولو رفعت مادتك لصارت الأسئلة فورية وبلا نت.</div>';
   return startChallenge(true);
  }
  var qs=window.buildQuestions?buildQuestions(n,{section:-1}):[];
  if(qs.length<3){
   out.innerHTML='<div class="tl-warn"><b>مادتك لا تعطي أسئلة صادقة كافية بعد.</b> إما أنها قصيرة، وإما أن قراءة الملف لم تكتمل. أضف مادة أطول، أو جرّب النموذج — وما أخترع لك أسئلة من خارجها لأملأ العدد.</div>';return}
  beginGame(qs.map(function(q){
   return {text:q.text,html:q.html,opts:q.opts,a:q.a,why:q.why||"",
    evidence:q.evidence||"",where:(q.sectionTitle||"")+(q.passage?" · المقطع "+q.passage:"")}}));
  if(qs.length<n)toast("مادتك أعطت "+qs.length+" أسئلة موثّقة، فضّلت الصدق على العدد");
  return;
 }
 var topic=GM.source==="topic"?$("gmTopic").value.trim():"";
 var text=GM.source==="material"&&material()?material().text:
          GM.source==="text"?$("gmText").value.trim():"";
 if(GM.source==="topic"&&!topic){$("gmTopic").focus();toast("اكتب الموضوع أولاً");return}
 if(GM.source!=="topic"&&text.length<200){out.innerHTML='<div class="tl-warn">ما عندي نص كافٍ أبني منه أسئلة صادقة.</div>';return}
 var hard={easy:"أسئلة تثبيت أساس: تعريفات وحقائق مباشرة بخيارات واضحة الفرق.",
  mid:"مستوى اختبار حقيقي: فهم وتطبيق وتمييز بين المتشابهات، وخيارات خاطئة معقولة تغري من حفظ بلا فهم.",
  hard:"أصعب من الاختبار: مواقف وحالات، وسؤال «ما الذي يتغير إن تغيّر شرط»، وخيارات كلها تبدو صحيحة لمن لم يفهم الآلية."}[$("gmHard").value];
 var stop=working(out,GM.mode==="flash"?"أصنع بطاقاتك…":"أكتب أسئلتك…",
  ["أسئلة فهم وتطبيق، لا نسخ جمل.","الخيارات الخاطئة معقولة عمداً، فالتخمين لا ينفع هنا.","لكل سؤال شرح يقول لماذا الصحيح صحيح ولماذا أقرب خاطئ مغرٍ."]);
 if(GM.mode==="flash"){
  aiJSON("اصنع "+Math.min(24,n*2)+" بطاقة فلاش: وجهها مصطلح أو سؤال قصير، وظهرها جواب من جملتين إلى ثلاث مع مثال أو رقم. "+
   (text?"من المادة المعطاة وحدها.":"من معرفتك بدقة، وبلا أرقام غير مؤكدة."),
   'أعد JSON: {"cards":[{"q":"...","a":"...","k":"القسم"}]}\n\n'+(text?"المادة:\n"+text.slice(0,24000):"الموضوع: "+topic),
   {max:6000})
  .then(function(j){stop();
   GM.cards=(j.cards||[]).filter(function(c){return c.q&&c.a});
   if(GM.cards.length<4)throw Error("البطاقات رجعت قليلة");
   GM.card=0;GM.flip=false;GM.known={};renderFlash();award(8,"بطاقات جديدة")})
  .catch(function(e){stop();failBox(out,e)});
  return;
 }
 aiJSON("اكتب "+n+" سؤال اختيار من متعدد بأربعة خيارات. "+hard+
  " وزّع الأسئلة على الموضوع كله لا أوله فقط، واجعل موضع الجواب الصحيح يتغير. "+
  "لكل سؤال: شرح من جملتين أو ثلاث يقول لماذا الصحيح صحيح ولماذا أقرب خيار خاطئ مغرٍ. "+
  (text?"الأسئلة من المادة المعطاة وحدها، ولا تسأل عما ليس فيها، وضع في evidence اقتباساً حرفياً قصيراً منها يثبت الجواب.":
        "كن دقيقاً، ولا تخترع رقماً ولا اسماً؛ إن لم تكن متأكداً من حقيقة فلا تسأل عنها."),
  'أعد JSON: {"questions":[{"q":"السؤال","opts":["أ","ب","ج","د"],"a":0,"why":"الشرح","evidence":"الاقتباس إن وجد"}]} حيث a رقم الخيار الصحيح ابتداء من صفر.\n\n'+
  (text?"المادة:\n"+text.slice(0,26000):"الموضوع: "+topic),{max:9000})
 .then(function(j){
  stop();
  var qs=(j.questions||[]).filter(function(q){
   return q&&q.q&&Array.isArray(q.opts)&&q.opts.length>=3&&q.a>=0&&q.a<q.opts.length})
   .map(function(q){
    var correct=String(q.opts[q.a]),opts=shuf(q.opts.map(String));
    return {text:String(q.q),html:esc(q.q),opts:opts,a:opts.indexOf(correct),
     why:String(q.why||""),evidence:String(q.evidence||""),where:""}});
  if(qs.length<3)throw Error("الأسئلة رجعت قليلة أو بصيغة ناقصة");
  beginGame(qs);
 })
 .catch(function(e){
  stop();
  if(GM.source==="material"&&window.buildQuestions){
   var qs=buildQuestions(n,{section:-1});
   if(qs.length>=3){
    beginGame(qs.map(function(q){return {text:q.text,html:q.html,opts:q.opts,a:q.a,
     why:q.why||"",evidence:q.evidence||"",where:q.sectionTitle||""}}));
    toast("النموذج ما ردّ، فالأسئلة من جهازك ومادتك");
    return;
   }
  }
  failBox(out,e);
 });
}
function beginGame(qs){
 GM.qs=qs;GM.i=0;GM.score=0;GM.streak=0;GM.best=0;GM.right=0;GM.log=[];
 GM.running=true;GM.paused=false;GM.total=+$("gmSec").value;
 /* رفقاء لعب معلنون: لا يدّعي أحد أنهم طلاب حقيقيون، ووظيفتهم أن يجعلوا السباق سباقاً */
 GM.bots=[{n:"نور",f:"🦉",p:0,skill:.72},{n:"سكندر",f:"🟢",p:0,skill:.85},
          {n:"ليث",f:"🦁",p:0,skill:.58},{n:"مها",f:"🦌",p:0,skill:.66}];
 renderQuestion();
}
function boardHtml(){
 if(GM.mode!=="race")return "";
 var rows=GM.bots.map(function(b){return {n:b.n,f:b.f,p:b.p}})
  .concat([{n:"أنت",f:"⭐",p:GM.score,me:1}])
  .sort(function(a,b){return b.p-a.p});
 return '<div id="gmBoard"><b style="display:block;margin-bottom:8px">لوحة السباق</b><div class="tl-board">'+
  rows.map(function(r,i){return '<div class="r '+(r.me?"me":"")+'"><span>'+(i+1)+'</span><span>'+r.f+'</span>'+
   '<span>'+esc(r.n)+'</span><span class="p">'+r.p.toLocaleString("en-US")+'</span></div>'}).join("")+
  '</div><p class="hint" style="margin-top:8px">رفقاء لعب من المنصة، لا طلاب حقيقيون — وجودهم ليصير السباق سباقاً.</p></div>';
}
function renderQuestion(){
 var out=$("gmOut"),q=GM.qs[GM.i];
 if(!q)return endGame();
 GM.left=GM.total;GM.answered=false;
 out.innerHTML='<div class="'+(GM.mode==="race"?"tl-two":"")+'" style="grid-template-columns:1.6fr .7fr"><div>'+
  '<div class="tl-game-head"><span class="tl-score">⭐ '+GM.score.toLocaleString("en-US")+'</span>'+
  (GM.streak>=2?'<span class="tl-streak">🔥 سلسلة '+GM.streak+'</span>':"")+
  '<span class="hint">السؤال '+(GM.i+1)+' من '+GM.qs.length+'</span>'+
  (GM.mode==="race"?'<span class="hint" id="gmClock" style="margin-inline-start:auto;font-weight:800"></span>':"")+'</div>'+
  (GM.mode==="race"?'<div class="tl-timer" id="gmBar"><i style="width:100%"></i></div>':"")+
  '<div class="tl-q">'+(q.html||esc(q.text))+'</div>'+
  '<div class="tl-ans" id="gmAns">'+q.opts.map(function(o,k){
    return '<button type="button" class="a'+(k%4)+'" data-k="'+k+'"><span class="sh" aria-hidden="true">'+GM_SHAPES[k%4]+'</span><span>'+esc(o)+'</span></button>'}).join("")+'</div>'+
  '<div id="gmFeed"></div></div>'+boardHtml()+'</div>';
 out.querySelectorAll("#gmAns button").forEach(function(b){
  b.onclick=function(){answerQuestion(+b.getAttribute("data-k"))}});
 if(GM.mode==="race")startGameTimer();
}
function startGameTimer(){
 stopGameTimer();
 var t0=Date.now(),start=GM.left;
 GM.timer=setInterval(function(){
  GM.left=Math.max(0,start-(Date.now()-t0)/1000);
  var bar=$("gmBar"),clock=$("gmClock");
  if(bar){bar.firstChild.style.width=(GM.left/GM.total*100)+"%";
   bar.classList.toggle("low",GM.left<5)}
  if(clock)clock.textContent="⏱️ "+Math.ceil(GM.left);
  if(GM.left<=0){stopGameTimer();answerQuestion(-1)}
 },120);
}
function stopGameTimer(){if(GM.timer)clearInterval(GM.timer);GM.timer=0}
function pauseGame(){
 if(GM.running&&GM.mode==="race"&&!GM.answered&&GM.timer){
  stopGameTimer();GM.paused=true;
  var f=$("gmFeed");
  if(f)f.innerHTML='<div class="tl-note"><b>أوقفت المؤقّت</b> لأنك غادرت التحدي، فلا يضيع سؤالك. '+
   '<button class="chip" type="button" id="gmResume">أكمل السباق</button></div>';
  var r=$("gmResume");
  if(r)r.onclick=function(){GM.paused=false;$("gmFeed").innerHTML="";startGameTimer()};
 }
}
function answerQuestion(k){
 if(GM.answered)return;
 GM.answered=true;stopGameTimer();
 var q=GM.qs[GM.i],good=k===q.a,gained=0;
 if(good){
  GM.streak++;GM.best=Math.max(GM.best,GM.streak);GM.right++;
  gained=GM.mode==="race"?Math.round(500+500*(GM.left/GM.total))+Math.min(300,(GM.streak-1)*75):100;
  GM.score+=gained;
 }else GM.streak=0;
 beep(good);
 if(window.markAnswer)markAnswer(good);
 /* رفقاء اللعب يتقدمون بحسب مهارتهم وسرعتهم */
 GM.bots.forEach(function(b){
  if(Math.random()<b.skill)b.p+=Math.round(420+Math.random()*560)});
 GM.log.push({q:q,k:k,good:good,gained:gained});
 var board=$("gmBoard");if(board)board.outerHTML=boardHtml();
 document.querySelectorAll("#gmAns button").forEach(function(b){
  var idx=+b.getAttribute("data-k");
  b.disabled=true;
  if(idx===q.a)b.classList.add("win");
  else b.classList.add("dim");
  if(idx===k&&!good)b.style.boxShadow="0 0 0 4px var(--rose)";
 });
 var last=GM.i>=GM.qs.length-1;
 $("gmFeed").innerHTML='<div class="'+(good?"tl-ok":"tl-warn")+'" style="margin-top:16px">'+
  '<b>'+(k<0?"⏱️ انتهى الوقت":good?("✅ صح! +"+gained.toLocaleString("en-US")+" نقطة"+(GM.streak>=3?" · 🔥 سلسلة "+GM.streak:"")):"❌ ليس هذا")+'</b>'+
  (good?"":'<br>الجواب الصحيح: <b>'+esc(q.opts[q.a])+'</b>')+
  (q.why?'<br>'+esc(q.why):"")+'</div>'+
  (q.evidence?'<div class="sk-evidence"><b>الدليل من مادتك'+(q.where?" · "+esc(q.where):"")+'</b><blockquote>'+esc(q.evidence)+'</blockquote></div>':"")+
  '<div class="row" style="margin-top:14px"><button class="btn btn-teal" type="button" id="gmNext">'+
  (last?"🏆 شوف النتيجة":"السؤال التالي ←")+'</button>'+
  '<button class="chip" type="button" id="gmQuit">أنهِ هنا</button></div>';
 $("gmNext").onclick=function(){GM.i++;last?endGame():renderQuestion()};
 $("gmQuit").onclick=endGame;
 $("gmNext").focus();
}
function endGame(){
 GM.running=false;stopGameTimer();
 var out=$("gmOut"),n=GM.log.length||GM.qs.length;
 var pct=n?Math.round(GM.right/n*100):0;
 var rows=GM.bots.map(function(b){return {n:b.n,f:b.f,p:b.p}})
  .concat([{n:"أنت",f:"⭐",p:GM.score,me:1}]).sort(function(a,b){return b.p-a.p});
 var rank=rows.findIndex(function(r){return r.me})+1;
 var wrong=GM.log.filter(function(l){return !l.good});
 var medals=["🥇","🥈","🥉"],cols=["#a56f0a","#5d6b74","#8a5a33"],hs=[150,112,88];
 var podium=GM.mode==="race"?'<div class="tl-podium">'+[1,0,2].map(function(idx){
   var r=rows[idx];if(!r)return "<div></div>";
   return '<div><span class="face">'+r.f+'</span><b>'+esc(r.n)+'</b><br><small class="hint">'+
    r.p.toLocaleString("en-US")+' نقطة</small><div class="col" style="background:'+cols[idx]+';height:'+hs[idx]+'px;margin-top:8px">'+
    medals[idx]+'<br>'+(idx+1)+'</div></div>'}).join("")+'</div>':"";
 out.innerHTML='<div class="panel" style="text-align:center;background:var(--bg)">'+
  '<div style="font-size:2.6rem" aria-hidden="true">'+(pct>=85?"🏆":pct>=65?"🎉":pct>=45?"💪":"🌱")+'</div>'+
  '<h3 style="font-size:1.5rem">'+(pct>=85?"أتقنتها يا بطل":pct>=65?"قريب جداً من الإتقان":pct>=45?"بداية صادقة، والثغرات صارت معلومة":"الآن عرفت من أين تبدأ، وهذا نصف الشغل")+'</h3>'+
  '<div class="score-big">'+pct+'٪</div>'+
  '<p class="hint">'+GM.right+' صحيحة من '+n+' · '+GM.score.toLocaleString("en-US")+' نقطة'+
  (GM.best>=2?' · أطول سلسلة 🔥 '+GM.best:"")+(GM.mode==="race"?' · مركزك '+rank+' من '+rows.length:"")+'</p>'+
  podium+
  '<div class="row" style="justify-content:center;margin-top:10px">'+
  '<button class="btn btn-amber" type="button" id="gmAgain">🏁 جولة جديدة</button>'+
  (wrong.length?'<button class="btn btn-deep" type="button" id="gmRetry">🎯 أعد ما أخطأت فيه فقط ('+wrong.length+')</button>':"")+
  '<button class="btn btn-ghost" type="button" id="gmPaper">⬇ ورقة الاختبار ومفتاحها</button></div></div>'+
  (wrong.length?'<div class="sk-tool-head"><h3>ما يستحق أن تعود إليه</h3><span class="hint">هذه ثغراتك بالضبط، لا المنهج كله</span></div>'+
   '<div class="tl-list">'+wrong.map(function(l){
    return '<div class="tl-src"><span class="n" style="background:var(--rose);color:#fff">✕</span><div>'+
     '<b>'+esc(l.q.text)+'</b><small>الصحيح: <b>'+esc(l.q.opts[l.q.a])+'</b>'+
     (l.k>=0?' · اخترت: '+esc(l.q.opts[l.k]):" · انتهى الوقت")+'</small>'+
     (l.q.why?'<small>'+esc(l.q.why)+'</small>':"")+
     (l.q.evidence?'<small>«'+esc(clip(l.q.evidence,220))+'»</small>':"")+'</div></div>'}).join("")+'</div>'
   :'<div class="tl-ok"><b>بلا خطأ واحد.</b> ارفع الصعوبة في الجولة القادمة، أو انتقل إلى قسم لم تختبر نفسك فيه بعد.</div>');
 award(Math.round(pct/4)+6,"تحدٍّ كامل");
 $("gmAgain").onclick=function(){startChallenge(false)};
 if($("gmRetry"))$("gmRetry").onclick=function(){
  var qs=wrong.map(function(l){
   var correct=l.q.opts[l.q.a],opts=shuf(l.q.opts);
   return {text:l.q.text,html:l.q.html,opts:opts,a:opts.indexOf(correct),
    why:l.q.why,evidence:l.q.evidence,where:l.q.where}});
  GM.mode="calm";beginGame(qs)};
 $("gmPaper").onclick=function(){
  downloadText("اختبار سكندر\n\n"+GM.qs.map(function(q,i){
   return (i+1)+") "+q.text+"\n"+q.opts.map(function(o,k){return "   "+"أبجد"[k]+") "+o}).join("\n")}).join("\n\n")+
   "\n\n===== مفتاح الإجابة =====\n"+GM.qs.map(function(q,i){
    return (i+1)+") "+q.opts[q.a]+(q.why?" — "+q.why:"")+(q.evidence?"\n   الدليل: "+q.evidence:"")}).join("\n"),
   "sikandar-test.txt")};
}
function renderFlash(){
 var out=$("gmOut"),cards=GM.cards;
 if(!cards||!cards.length)return;
 var c=cards[GM.card],known=Object.keys(GM.known).filter(function(k){return GM.known[k]}).length;
 out.innerHTML='<div class="tl-game-head"><span class="tl-score">🃏 '+(GM.card+1)+' / '+cards.length+'</span>'+
  '<span class="hint">عرفت '+known+' · اضغط البطاقة لتقلبها</span>'+
  '<span class="hint" style="margin-inline-start:auto">'+esc(c.k||"")+'</span></div>'+
  '<button class="tl-flash" type="button" id="gmCard" aria-label="اقلب البطاقة">'+
  (GM.flip?'<span class="k">الجواب</span><p>'+esc(c.a)+'</p><span class="k">'+esc(c.q)+'</span>'
          :'<span class="k">تذكّر قبل أن تقلب</span><b>'+esc(c.q)+'</b><span class="k">اضغط للجواب</span>')+'</button>'+
  '<div class="row" style="margin-top:14px;justify-content:center">'+
  '<button class="btn btn-ghost" type="button" id="gmNo">😅 ما عرفتها</button>'+
  '<button class="btn btn-teal" type="button" id="gmYes">✅ عرفتها</button>'+
  '<button class="chip" type="button" id="gmShuf">🔀 اخلط</button>'+
  '<button class="chip" type="button" id="gmCardDl">⬇ البطاقات نصاً</button></div>'+
  '<div id="gmCardMsg"></div>';
 $("gmCard").onclick=function(){GM.flip=!GM.flip;renderFlash()};
 function move(knownIt){
  GM.known[GM.card]=knownIt?1:0;
  if(knownIt)award(2,"بطاقة ثبتت");
  if(GM.card<cards.length-1){GM.card++;GM.flip=false;renderFlash()}
  else{
   var hard=cards.filter(function(_,i){return !GM.known[i]});
   $("gmCardMsg").innerHTML='<div class="tl-ok"><b>خلّصت البطاقات كلها.</b> '+
    (hard.length?"بقيت "+hard.length+" لم تثبت بعد، وهي وحدها ما يستحق جولة ثانية.":"عرفتها كلها — ارجع إليها بعد يومين، فالمراجعة المتباعدة هي ما يثبّتها.")+
    (hard.length?' <button class="chip" type="button" id="gmHardOnly">جولة بالصعبة فقط</button>':"")+'</div>';
   if($("gmHardOnly"))$("gmHardOnly").onclick=function(){
    GM.cards=hard;GM.card=0;GM.flip=false;GM.known={};renderFlash()};
  }
 }
 $("gmYes").onclick=function(){move(true)};
 $("gmNo").onclick=function(){move(false)};
 $("gmShuf").onclick=function(){GM.cards=shuf(cards);GM.card=0;GM.flip=false;GM.known={};renderFlash()};
 $("gmCardDl").onclick=function(){
  downloadText(cards.map(function(x,i){return (i+1)+". "+x.q+"\n   "+x.a}).join("\n\n"),"sikandar-flashcards.txt")};
}

/* ================= ٦) الترجمة والصياغة ================= */
var LG={tab:"translate",last:""};
var LG_LANGS=[["ar","العربية"],["en","الإنجليزية"],["fr","الفرنسية"],["de","الألمانية"],
 ["es","الإسبانية"],["tr","التركية"],["ur","الأردية"],["hi","الهندية"],["ru","الروسية"],["zh","الصينية"]];
BUILD.language=function(host){
 host.innerHTML=
 '<div class="tl-presets" id="lgTabs">'+
  [["translate","🌐 ترجمة","بمعجم المصطلحات التي مرّت بك",5],
   ["correct","✅ تصحيح لغوي","كل خطأ وسببه، فلا تعود إليه",0],
   ["paraphrase","🔄 إعادة صياغة","أربع نكهات من نص واحد",3],
   ["academic","🎓 تحسين أكاديمي","فقرة بحثك تصير أرصن",6]].map(function(m){
   return '<button class="tl-preset" type="button" data-t="'+m[0]+'" aria-pressed="'+(m[0]==="translate")+'" style="--k:var(--c'+m[3]+');--ks:var(--c'+m[3]+'s)">'+
    '<b>'+m[1]+'</b><small>'+m[2]+'</small></button>'}).join("")+'</div>'+
 '<div id="lgLangRow" class="row" style="margin:14px 0 4px">'+
  '<select id="lgFrom" aria-label="من لغة" style="width:auto;min-height:50px"><option value="auto">اكتشف اللغة وحدك</option>'+
   LG_LANGS.map(function(l){return '<option value="'+l[0]+'">'+l[1]+'</option>'}).join("")+'</select>'+
  '<button class="chip" type="button" id="lgSwap" aria-label="اعكس الاتجاه">⇄</button>'+
  '<select id="lgTo" aria-label="إلى لغة" style="width:auto;min-height:50px">'+
   LG_LANGS.map(function(l){return '<option value="'+l[0]+'"'+(l[0]==="ar"?" selected":"")+'>'+l[1]+'</option>'}).join("")+'</select>'+
  '<select id="lgTone" aria-label="نبرة النص" style="width:auto;min-height:50px">'+
  '<option value="academic">نبرة أكاديمية</option><option value="simple">بسيطة واضحة</option>'+
  '<option value="formal">رسمية</option><option value="friendly">ودّية</option></select></div>'+
 '<div class="tl-two" style="margin-top:12px"><div>'+
  '<label class="fl" for="lgIn">نصك</label>'+
  '<textarea id="lgIn" rows="9" placeholder="الصق الفقرة الإنجليزية من كتابك، أو فقرة بحثك العربية، أو أي نص…"></textarea>'+
  '<div class="row" style="margin-top:10px"><span class="hint" id="lgCount"></span>'+
  '<button class="chip" type="button" id="lgFromMat" style="margin-inline-start:auto">📚 فقرة من مادتي</button></div>'+
  '<div id="lgQuick"></div>'+
 '</div><div>'+
  '<label class="fl">النتيجة</label><div id="lgOut" aria-live="polite">'+
  '<div class="empty" style="padding:30px 18px"><div class="big">🌐</div><h3>نتيجتك تظهر هنا</h3>'+
  '<p class="hint">ومعها معجم المصطلحات أو شرح الأخطاء، لا النص وحده.</p></div></div>'+
 '</div></div>'+
 '<div class="row" style="margin-top:16px"><button class="btn btn-teal" type="button" id="lgGo">ترجم ←</button>'+
 '<span class="hint">الفحص السريع تحت نصك يشتغل على جهازك بلا نت، والباقي يحتاج النموذج.</span></div>';
 var labels={translate:"ترجم ←",correct:"صحّح واشرح لي ←",paraphrase:"أعد صياغته بأربع نكهات ←",academic:"حسّنه أكاديمياً ←"};
 host.querySelectorAll("#lgTabs .tl-preset").forEach(function(b){
  b.onclick=function(){
   LG.tab=b.getAttribute("data-t");
   host.querySelectorAll("#lgTabs .tl-preset").forEach(function(x){
    x.setAttribute("aria-pressed",x===b?"true":"false");
    x.style.boxShadow=x===b?"0 0 0 3px var(--amber-soft)":""});
   $("lgGo").textContent=labels[LG.tab];
   $("lgLangRow").style.display=LG.tab==="translate"?"flex":"none"}});
 host.querySelector('#lgTabs [data-t="translate"]').style.boxShadow="0 0 0 3px var(--amber-soft)";
 $("lgSwap").onclick=function(){
  var f=$("lgFrom"),t=$("lgTo");
  if(f.value==="auto"){f.value=isAr($("lgIn").value)?"ar":"en"}
  var x=f.value;f.value=t.value;t.value=x};
 $("lgFromMat").onclick=function(){
  var A=material();
  if(!A){toast("ارفع مادتك أولاً");return}
  var s=A.sections[clamp(window.S?S.section:0,0,A.sections.length-1)];
  $("lgIn").value=(s.body||"").slice(0,2600);quickCheck()};
 $("lgIn").addEventListener("input",quickCheck);
 $("lgGo").onclick=runLanguage;
};
/* فحص جهاز فوري: ما يستطيع الحساب أن يقوله بصدق عن النص بلا نموذج */
function quickCheck(){
 var t=$("lgIn").value,box=$("lgQuick");
 $("lgCount").textContent=t.trim()?words(t)+" كلمة · "+t.length+" حرفاً · قراءة نحو "+Math.max(1,Math.round(words(t)/150))+" دقيقة":"";
 if(words(t)<25){box.innerHTML="";return}
 var sents=t.split(/(?<=[.!؟?])\s+|\n+/).map(function(s){return s.trim()}).filter(function(s){return s.length>8});
 var long=sents.filter(function(s){return words(s)>38});
 var avg=sents.length?Math.round(words(t)/sents.length):0;
 var freq={};
 t.toLowerCase().replace(/[^\w؀-ۿ\s]/g," ").split(/\s+/).forEach(function(w){
  if(w.length>3)freq[w]=(freq[w]||0)+1});
 var repeated=Object.keys(freq).filter(function(w){return freq[w]>=Math.max(5,words(t)/45)})
  .sort(function(a,b){return freq[b]-freq[a]}).slice(0,4);
 var passive=(t.match(/\b(is|are|was|were|been|be)\s+\w+ed\b/gi)||[]).length;
 box.innerHTML='<div class="tl-note"><b>فحص سريع من جهازك</b> · '+sents.length+' جملة، متوسطها '+avg+' كلمة'+
  (avg>26?" — جمل طويلة، وقارئك سيتعب":avg<9?" — جمل قصيرة جداً، قد تبدو مقطّعة":" — طول مريح")+
  (long.length?'<br>⚠️ '+long.length+' جملة تتجاوز ٣٨ كلمة، وأطولها '+Math.max.apply(null,long.map(words))+' كلمة. قسّمها.':"")+
  (repeated.length?'<br>🔁 كلمات تتكرر كثيراً: '+repeated.map(function(w){return esc(w)+" ("+freq[w]+")"}).join("، "):"")+
  (passive>3?'<br>🗣️ مبني للمجهول في '+passive+' مواضع — مقبول في البحث، لكن الفاعل أوضح.':"")+'</div>';
}
function lgResult(html,text,name){
 var out=$("lgOut");
 out.innerHTML=html+actionRow();
 wireActions(out,function(){return text},name||"sikandar-text");
 LG.last=text;
}
function runLanguage(){
 var t=$("lgIn").value.trim(),out=$("lgOut");
 if(t.length<12){$("lgIn").focus();toast("الصق نصاً أولاً");return}
 var name=function(c){return (LG_LANGS.filter(function(l){return l[0]===c})[0]||[])[1]||c};
 var tones={academic:"أكاديمية دقيقة بمصطلح المجال الصحيح",simple:"بسيطة واضحة يفهمها غير المتخصص",
  formal:"رسمية مهذبة",friendly:"ودّية قريبة"};
 var stop=working(out,"أشتغل على نصك…",
  ["أفهم المجال أولاً، فالمصطلح الطبي لا يُترجم كما تُترجم كلمة في السوق.",
   "النصوص الطويلة تأخذ وقتاً أطول، وما كتبته محفوظ."]);
 var body=t.slice(0,14000);
 if(LG.tab==="translate"){
  var from=$("lgFrom").value,to=$("lgTo").value;
  aiJSON("ترجم النص "+(from==="auto"?"بعد أن تكتشف لغته":"من "+name(from))+" إلى "+name(to)+
   " ترجمة احترافية بنبرة "+tones[$("lgTone").value]+". افهم مجال النص أولاً واستعمل مصطلحات أهل المجال، "+
   "وأبقِ الأرقام والوحدات والرموز وأسماء الأعلام كما هي، وحافظ على فقرات النص وترتيبه، ولا تلخّص ولا تضف شرحاً داخل الترجمة. "+
   "ثم اجمع المصطلحات المتخصصة التي مرّت في النص (حتى ١٥) بمعناها وملاحظة قصيرة عن استعمالها، واذكر أي موضع ملتبس في الأصل اخترت فيه معنى دون آخر.",
   'أعد JSON: {"translation":"الترجمة كاملة بفقراتها","terms":[{"src":"المصطلح الأصلي","dst":"مقابله","note":"ملاحظة قصيرة"}],"notes":"المواضع الملتبسة إن وجدت، وإلا سلسلة فارغة"}\n\nالنص:\n'+body,
   {max:9000,temp:0.2})
  .then(function(j){stop();
   var dir=to==="ar"||to==="ur"?"rtl":"ltr";
   lgResult('<div class="panel" style="background:var(--bg);direction:'+dir+';text-align:'+(dir==="rtl"?"right":"left")+'">'+
    String(j.translation||"").split(/\n+/).filter(Boolean).map(function(p){return "<p>"+esc(p)+"</p>"}).join("")+'</div>'+
    ((j.terms||[]).length?'<div class="sk-tool-head"><h3>معجم مصطلحات هذا النص</h3><span class="hint">احفظه، فهو ما سيتكرر عليك</span></div>'+
     '<table class="sk-tbl"><thead><tr><th>المصطلح</th><th>مقابله</th><th>ملاحظة</th></tr></thead><tbody>'+
     j.terms.map(function(x){return '<tr><td data-l="المصطلح"><b>'+esc(x.src)+'</b></td><td data-l="مقابله">'+esc(x.dst)+'</td><td data-l="ملاحظة">'+esc(x.note||"")+'</td></tr>'}).join("")+
     '</tbody></table>':"")+
    (j.notes?'<div class="tl-note"><b>مواضع التبست في الأصل:</b> '+esc(j.notes)+'</div>':""),
    String(j.translation||""),"sikandar-translation");
   award(6,"ترجمة بمعجمها")})
  .catch(function(e){stop();failBox(out,e)});
  return;
 }
 if(LG.tab==="correct"){
  aiJSON("صحّح النص لغوياً ونحوياً وإملائياً في لغته نفسها، بلا أن تغيّر معناه ولا أسلوب صاحبه أكثر مما يلزم. "+
   "ثم اشرح كل خطأ صححته: ما كان، وما صار، ولماذا — بقاعدة قصيرة يتعلم منها الطالب فلا يعود إليه. "+
   "إن كان النص سليماً فعلاً فقل ذلك واترك قائمة الأخطاء فارغة بدل أن تخترع أخطاء. وأعطِ ملاحظات أسلوب منفصلة عن الأخطاء.",
   'أعد JSON: {"corrected":"النص مصححاً كاملاً","fixes":[{"wrong":"...","right":"...","why":"القاعدة في سطر"}],"style":["ملاحظة أسلوب"],"verdict":"حكم عام في سطرين"}\n\nالنص:\n'+body,
   {max:9000,temp:0.2})
  .then(function(j){stop();
   lgResult('<div class="tl-ok">'+esc(j.verdict||"")+'</div>'+
    '<div class="panel" style="background:var(--bg);margin-top:12px">'+
    String(j.corrected||"").split(/\n+/).filter(Boolean).map(function(p){return "<p>"+esc(p)+"</p>"}).join("")+'</div>'+
    ((j.fixes||[]).length?'<div class="sk-tool-head"><h3>'+j.fixes.length+' تصحيحاً، وسبب كل واحد</h3></div><div class="tl-list">'+
     j.fixes.map(function(f){return '<div class="tl-src"><span class="n">✓</span><div>'+
      '<b><s style="color:var(--rose)">'+esc(f.wrong)+'</s> ← '+esc(f.right)+'</b><small>'+esc(f.why||"")+'</small></div></div>'}).join("")+'</div>'
     :'<div class="tl-ok">ما وجدت خطأ يستحق التصحيح. نصك سليم.</div>')+
    ((j.style||[]).length?'<div class="tl-note"><b>ملاحظات أسلوب</b><ul style="margin:8px 0 0;padding-inline-start:20px">'+
     j.style.map(function(s){return "<li>"+esc(s)+"</li>"}).join("")+'</ul></div>':""),
    String(j.corrected||""),"sikandar-corrected");
   award(6,"نص أنظف")})
  .catch(function(e){stop();failBox(out,e)});
  return;
 }
 if(LG.tab==="paraphrase"){
  aiJSON("أعد صياغة النص في لغته نفسها بأربع نكهات، محافظاً على المعنى والأرقام والمصطلحات الدقيقة في الكل: "+
   "أكاديمية رصينة تصلح لبحث، ومبسّطة يفهمها غير المتخصص، ومختصرة في نحو ثلث الطول بلا فقد معلومة جوهرية، ورسمية تصلح لخطاب. "+
   "غيّر البنية فعلاً لا المرادفات وحدها. ونبّه في سطر إن كان النص من مصدر يحتاج استشهاداً، فإعادة الصياغة لا تُسقط وجوب نسبة الفكرة لصاحبها.",
   'أعد JSON: {"versions":[{"name":"🎓 أكاديمية","text":"..."},{"name":"🧒 مبسّطة","text":"..."},{"name":"✂️ مختصرة","text":"..."},{"name":"✉️ رسمية","text":"..."}],"note":"تنبيه الاستشهاد أو سلسلة فارغة"}\n\nالنص:\n'+body,
   {max:9000,temp:0.5})
  .then(function(j){stop();
   var vs=j.versions||[];
   out.innerHTML='<div class="tl-list" style="margin-top:0">'+vs.map(function(v,i){
     return '<div class="panel" style="background:var(--bg)"><div class="row"><b>'+esc(v.name)+'</b>'+
      '<span class="hint">'+words(v.text)+' كلمة</span>'+
      '<button class="chip" type="button" data-c="'+i+'" style="margin-inline-start:auto;min-height:38px">📋 انسخها</button></div>'+
      String(v.text).split(/\n+/).filter(Boolean).map(function(p){return "<p>"+esc(p)+"</p>"}).join("")+'</div>'}).join("")+'</div>'+
    (j.note?'<div class="tl-note">📌 '+esc(j.note)+'</div>':"");
   out.querySelectorAll("[data-c]").forEach(function(b){
    b.onclick=function(){copyText(vs[+b.getAttribute("data-c")].text)}});
   award(6,"أربع صياغات")})
  .catch(function(e){stop();failBox(out,e)});
  return;
 }
 ai("حسّن النص الأكاديمي التالي في لغته نفسها، كما يفعل محرر مجلة علمية صبور. رتّب جوابك: "+
  "## ✍️ النص محسّناً (كاملاً، جاهزاً للنسخ، بلا تعليقات داخله)، "+
  "## 🔧 ما غيّرته ولماذا (نقاط محددة: غموض، إطالة، مبني للمجهول، انتقالات، مصطلح غير ثابت، ادعاء بلا دليل)، "+
  "## ⚠️ ما يحتاج دليلاً أو استشهاداً (كل ادعاء في النص لا يسنده شيء، واكتب لكل واحد مصطلح بحث إنجليزي)، "+
  "## 💡 اقتراحات للفقرة التالية. لا تخترع مرجعاً واحداً، ولا تضف نتيجة لم يقلها الطالب.",
  "النص:\n"+body,{max:9000,temp:0.3})
 .then(function(r){stop();
  lgResult(md(r)+'<div class="tl-chips" style="margin-top:12px"><button class="chip" type="button" id="lgToPapers">🎓 ابحث عن أوراق تسند هذا</button></div>',
   r,"sikandar-academic");
  $("lgToPapers").onclick=function(){openTool("papers",true);
   setTimeout(function(){if($("ppQ"))$("ppQ").value=clip(t,160)},80)};
  award(8,"فقرة أرصن")})
 .catch(function(e){stop();failBox(out,e)});
}

/* ================= ٧) حلّال المسائل — محرك حساب حقيقي على الجهاز ================= */
var MT={tab:"solve",deg:true,last:"",range:10};
function mtNorm(s){
 return String(s||"")
  .replace(/[٠-٩]/g,function(c){return c.charCodeAt(0)-1632})
  .replace(/[۰-۹]/g,function(c){return c.charCodeAt(0)-1776})
  .replace(/٫/g,".").replace(/٬/g,"")
  .replace(/[×·]/g,"*").replace(/÷/g,"/").replace(/[−–—]/g,"-")
  .replace(/π/g,"pi").replace(/√/g,"sqrt").replace(/²/g,"^2").replace(/³/g,"^3")
  .replace(/≤/g,"<=").replace(/≥/g,">=").replace(/\s+/g," ").trim();
}
var MT_FNS=["sqrt","asin","acos","atan","sinh","cosh","tanh","sin","cos","tan","log2","log","ln","abs","exp","floor","ceil","round","cbrt"];
function mtParse(src){
 var s=mtNorm(src),i=0;
 function err(m){throw Error(m+" — عند «"+(s.slice(Math.max(0,i-6),i+8)||s)+"»")}
 function peek(){while(s[i]===" ")i++;return s[i]}
 function expr(){
  var l=term();
  while(true){var c=peek();
   if(c==="+"||c==="-"){i++;l={t:"b",o:c,l:l,r:term()}}
   else return l}}
 function term(){
  var l=factor();
  while(true){
   var c=peek();
   if(c==="*"||c==="/"){i++;l={t:"b",o:c,l:l,r:factor()}}
   /* الضرب الضمني: 2x و3(x+1) و(x+1)(x-1) و2pi */
   else if(c==="("||/[a-zA-Z]/.test(c||""))l={t:"b",o:"*",l:l,r:factor()};
   else return l}}
 function factor(){
  var c=peek();
  if(c==="-"){i++;return {t:"neg",a:factor()}}
  if(c==="+"){i++;return factor()}
  var base=postfix();
  if(peek()==="^"){i++;return {t:"b",o:"^",l:base,r:factor()}}
  return base}
 function postfix(){
  var a=primary();
  while(true){var c=peek();
   if(c==="!"){i++;a={t:"fact",a:a}}
   else if(c==="%"){i++;a={t:"b",o:"/",l:a,r:{t:"n",v:100}}}
   else return a}}
 function primary(){
  var c=peek();
  if(c===undefined)err("العبارة ناقصة");
  if(c==="("){i++;var e=expr();
   if(peek()!==")")err("قوس لم يُغلق");
   i++;return e}
  var rest=s.slice(i);
  var num=rest.match(/^(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/);
  if(num){i+=num[0].length;return {t:"n",v:parseFloat(num[0])}}
  var word=rest.match(/^[a-zA-Z]+/);
  if(word){
   var w=word[0].toLowerCase();
   /* أطول اسم دالة يطابق البداية، فيُفهم sinx وsqrt2 */
   var fn=MT_FNS.filter(function(f){return w.indexOf(f)===0})
    .sort(function(a,b){return b.length-a.length})[0];
   if(fn&&(w===fn||/^[xy]$/.test(w.slice(fn.length)))){
    i+=fn.length;
    var arg=peek()==="("?primary():postfix();
    return {t:"f",n:fn,a:arg}}
   if(w.indexOf("pi")===0){i+=2;return {t:"n",v:Math.PI,name:"π"}}
   var ch=w[0];
   if(ch==="e"&&w.length===1){i+=1;return {t:"n",v:Math.E,name:"e"}}
   if(ch==="x"||ch==="y"){i+=1;return {t:"v",n:ch}}
   err("ما عرفت «"+word[0]+"»");
  }
  err("رمز لا أفهمه");
 }
 var out=expr();
 if(peek()!==undefined)err("بقي شيء لا أفهمه في العبارة");
 return out;
}
function mtFact(n){
 if(n<0||Math.abs(n-Math.round(n))>1e-9)throw Error("المضروب هنا للأعداد الصحيحة غير السالبة");
 n=Math.round(n);if(n>170)return Infinity;
 var r=1;for(var i=2;i<=n;i++)r*=i;return r;
}
function mtEval(node,env){
 env=env||{};
 if(node.t==="n")return node.v;
 if(node.t==="v")return env[node.n]!=null?env[node.n]:NaN;
 if(node.t==="neg")return -mtEval(node.a,env);
 if(node.t==="fact")return mtFact(mtEval(node.a,env));
 if(node.t==="f"){
  var a=mtEval(node.a,env),d=MT.deg?Math.PI/180:1;
  switch(node.n){
   case "sqrt":return Math.sqrt(a);case "cbrt":return Math.cbrt(a);
   case "sin":return Math.sin(a*d);case "cos":return Math.cos(a*d);
   case "tan":return Math.tan(a*d);
   case "asin":return Math.asin(a)/d;case "acos":return Math.acos(a)/d;
   case "atan":return Math.atan(a)/d;
   case "sinh":return Math.sinh(a);case "cosh":return Math.cosh(a);
   case "tanh":return Math.tanh(a);
   case "ln":return Math.log(a);case "log":return Math.log10(a);
   case "log2":return Math.log2(a);case "abs":return Math.abs(a);
   case "exp":return Math.exp(a);case "floor":return Math.floor(a);
   case "ceil":return Math.ceil(a);case "round":return Math.round(a);
  }}
 var l=mtEval(node.l,env),r=mtEval(node.r,env);
 if(node.o==="+")return l+r;if(node.o==="-")return l-r;
 if(node.o==="*")return l*r;if(node.o==="/")return l/r;
 if(node.o==="^")return Math.pow(l,r);
 return NaN;
}
function mtHas(node,name){
 if(!node)return false;
 if(node.t==="v")return node.n===name;
 return mtHas(node.a,name)||mtHas(node.l,name)||mtHas(node.r,name);
}
function fmtNum(v){
 if(v==null||isNaN(v))return "غير معرّف";
 if(!isFinite(v))return v>0?"∞":"-∞";
 if(Math.abs(v-Math.round(v))<1e-10&&Math.abs(v)<1e15)return String(Math.round(v));
 if(Math.abs(v)>=1e12||(Math.abs(v)<1e-7&&v!==0))return v.toExponential(6).replace(/\.?0+e/,"e");
 return String(parseFloat(v.toPrecision(10)));
}
function mtPrint(node,parent){
 var prec={"+":1,"-":1,"*":2,"/":2,"^":3};
 if(node.t==="n")return node.name||fmtNum(node.v);
 if(node.t==="v")return node.n;
 if(node.t==="neg")return "-"+mtPrint(node.a,2);
 if(node.t==="fact")return mtPrint(node.a,4)+"!";
 if(node.t==="f")return node.n+"("+mtPrint(node.a,0)+")";
 var p=prec[node.o],sym={"*":"×","/":"÷","^":"^","-":"−","+":"+"}[node.o];
 var s=mtPrint(node.l,p)+(node.o==="^"?"^":" "+sym+" ")+mtPrint(node.r,node.o==="-"||node.o==="/"||node.o==="^"?p+1:p);
 return parent>p?"("+s+")":s;
}
/* هل هذه الدالة كثيرة حدود؟ نجرّب الدرجات ونتحقق بنقاط لم نستعملها في الحل */
/* البنية تحسم قبل الحساب: sin(x) بالدرجات تقترب من كثيرة حدود عددياً
   اقتراباً يخدع أي فحص بالنقاط، لكنها ليست كثيرة حدود */
function mtIsPoly(node){
 if(!node)return false;
 if(node.t==="n")return true;
 if(node.t==="v")return node.n==="x";
 if(node.t==="neg")return mtIsPoly(node.a);
 if(node.t==="fact"||node.t==="f")return !mtHas(node,"x")&&!mtHas(node,"y");
 if(node.o==="/")return mtIsPoly(node.l)&&!mtHas(node.r,"x")&&!mtHas(node.r,"y");
 if(node.o==="^"){
  if(mtHas(node.r,"x")||mtHas(node.r,"y"))return false;
  var e=mtEval(node.r,{});
  return mtIsPoly(node.l)&&e>=0&&e<=12&&Math.abs(e-Math.round(e))<1e-9}
 return mtIsPoly(node.l)&&mtIsPoly(node.r);
}
function mtPoly(fn,node,maxDeg){
 if(node&&!mtIsPoly(node))return null;
 maxDeg=maxDeg==null?8:maxDeg;
 for(var d=0;d<=maxDeg;d++){
  var A=[],b=[],ok=true;
  for(var r=0;r<=d;r++){
   var x=r,y=fn(x);
   if(!isFinite(y)){ok=false;break}
   A.push([]);for(var c=0;c<=d;c++)A[r].push(Math.pow(x,c));b.push(y)}
  if(!ok)continue;
  var coef=mtSolveLin(A,b);
  if(!coef)continue;
  /* نقاط بعيدة عمداً: sin(x) بالدرجات تبدو كثيرة حدود قرب الصفر، وتنكشف عند ٢٣ */
  var tests=[d+1,0.5,1.5,-1,-2.5,3.7,11,-8,23,-17],good=true,checked=0;
  for(var i=0;i<tests.length;i++){
   var y2=fn(tests[i]);
   if(!isFinite(y2))continue;
   checked++;
   var pred=coef.reduce(function(a,c,k){return a+c*Math.pow(tests[i],k)},0);
   if(Math.abs(pred-y2)>1e-6*Math.max(1,Math.abs(y2))){good=false;break}}
  if(good&&checked>=3){
   while(coef.length>1&&Math.abs(coef[coef.length-1])<1e-10)coef.pop();
   return coef.map(function(c){return Math.abs(c-Math.round(c))<1e-9?Math.round(c):c});
  }
 }
 return null;
}
function mtSolveLin(A,b){
 var n=b.length,M=A.map(function(r,i){return r.concat([b[i]])});
 for(var c=0;c<n;c++){
  var piv=c;
  for(var r=c+1;r<n;r++)if(Math.abs(M[r][c])>Math.abs(M[piv][c]))piv=r;
  if(Math.abs(M[piv][c])<1e-12)return null;
  var tmp=M[c];M[c]=M[piv];M[piv]=tmp;
  for(var r2=0;r2<n;r2++){
   if(r2===c)continue;
   var f=M[r2][c]/M[c][c];
   for(var k=c;k<=n;k++)M[r2][k]-=f*M[c][k]}}
 return M.map(function(r,i){return r[n]/r[i]});
}
function polyPrint(coef,v){
 v=v||"x";
 var parts=[];
 for(var i=coef.length-1;i>=0;i--){
  var c=coef[i];if(Math.abs(c)<1e-12)continue;
  var abs=Math.abs(c),term;
  if(i===0)term=fmtNum(abs);
  else term=(abs===1?"":fmtNum(abs))+v+(i>1?"^"+i:"");
  parts.push({neg:c<0,term:term});
 }
 if(!parts.length)return "0";
 return parts.map(function(p,i){
  return i===0?(p.neg?"-":"")+p.term:(p.neg?" − ":" + ")+p.term}).join("");
}
function mtRoots(fn,lo,hi){
 lo=lo==null?-60:lo;hi=hi==null?60:hi;
 var roots=[],N=2400,px=lo,py=fn(lo);
 for(var i=1;i<=N;i++){
  var x=lo+(hi-lo)*i/N,y=fn(x);
  if(isFinite(py)&&isFinite(y)){
   if(py===0)roots.push(px);
   else if(py*y<0){
    var a=px,b=x,fa=py;
    for(var k=0;k<80;k++){
     var m=(a+b)/2,fm=fn(m);
     if(!isFinite(fm))break;
     if(fa*fm<=0)b=m;else{a=m;fa=fm}}
    var root=(a+b)/2;
    /* قفزة عبر خط تقارب ليست جذراً، فنتحقق أن الدالة قريبة من الصفر فعلاً */
    if(Math.abs(fn(root))<1e-4||Math.abs(fn(root))<Math.abs(py)/50)roots.push(root);
   }
  }
  px=x;py=y;
 }
 return roots.filter(function(r,i){return i===0||Math.abs(r-roots[i-1])>1e-6});
}
function mtFraction(v){
 if(!isFinite(v)||v===0)return null;
 var sign=v<0?-1:1,x=Math.abs(v),h1=1,h2=0,k1=0,k2=1,y=x;
 for(var i=0;i<24;i++){
  var a=Math.floor(y);
  var h=a*h1+h2,k=a*k1+k2;
  if(k>100000)break;
  h2=h1;h1=h;k2=k1;k1=k;
  if(Math.abs(x-h1/k1)<1e-11)break;
  y=1/(y-a);if(!isFinite(y))break;
 }
 if(k1<=1||Math.abs(x-h1/k1)>1e-9)return null;
 return (sign<0?"-":"")+h1+"/"+k1;
}
function stepsHtml(steps){
 return steps.length?'<ol class="tl-steps">'+steps.map(function(s){return "<li><div>"+s+"</div></li>"}).join("")+'</ol>':"";
}
function mathSpan(s){return '<span class="tl-math">'+esc(s)+'</span>'}

BUILD.math=function(host){
 host.innerHTML=
 '<div class="tl-presets" id="mtTabs">'+
  [["solve","🧮 احسب وحلّ","معادلات ومشتقات وتكامل ونهايات",1],
   ["graph","📈 ارسم دالة","دالتان وجذورهما وتقاطعهما",0],
   ["stats","📊 إحصاء","متوسط ووسيط وانحراف ورسم",3],
   ["units","🔁 تحويل وحدات","طول وكتلة وحرارة وبيانات",2],
   ["word","📝 مسألة كلامية","فيزياء وكيمياء ورياضيات بالنموذج",4]].map(function(m){
   return '<button class="tl-preset" type="button" data-t="'+m[0]+'" aria-pressed="'+(m[0]==="solve")+'" style="--k:var(--c'+m[3]+');--ks:var(--c'+m[3]+'s)">'+
    '<b>'+m[1]+'</b><small>'+m[2]+'</small></button>'}).join("")+'</div>'+
 '<div id="mtBody" style="margin-top:16px"></div>';
 host.querySelectorAll("#mtTabs .tl-preset").forEach(function(b){
  b.onclick=function(){
   MT.tab=b.getAttribute("data-t");
   host.querySelectorAll("#mtTabs .tl-preset").forEach(function(x){
    x.setAttribute("aria-pressed",x===b?"true":"false");
    x.style.boxShadow=x===b?"0 0 0 3px var(--amber-soft)":""});
   MT_TABS[MT.tab]($("mtBody"))}});
 host.querySelector('#mtTabs [data-t="solve"]').style.boxShadow="0 0 0 3px var(--amber-soft)";
 MT_TABS.solve($("mtBody"));
};
var MT_TABS={};
MT_TABS.solve=function(host){
 host.innerHTML=
 '<label class="fl" for="mtIn">مسألتك — عبارة، أو معادلة، أو «مشتقة …»، أو نظام معادلتين في سطرين</label>'+
 '<textarea id="mtIn" class="tl-eq-in" rows="2" dir="ltr" placeholder="x^2 - 5x + 6 = 0"></textarea>'+
 '<div class="tl-keys" id="mtKeys"></div>'+
 '<div class="row" style="margin-top:14px"><button class="btn btn-teal" type="button" id="mtGo">🧮 حلّها خطوة خطوة</button>'+
 '<button class="chip" type="button" id="mtDeg" aria-pressed="true">الزوايا: درجات°</button>'+
 '<button class="chip" type="button" id="mtClear">امسح</button>'+
 '<span class="hint">الحساب على جهازك، فالجواب حساب لا تخمين، ويشتغل بلا نت.</span></div>'+
 '<div class="tl-chips" id="mtIdeas" style="margin-top:14px"></div>'+
 '<div class="tl-out" id="mtOut" aria-live="polite"></div>';
 var keys=[["7",""],["8",""],["9",""],["÷","op"],["(","op"],[")","op"],["⌫","op"],
  ["4",""],["5",""],["6",""],["×","op"],["x","fn"],["y","fn"],["^","op"],
  ["1",""],["2",""],["3",""],["−","op"],["sqrt(","fn"],["sin(","fn"],["cos(","fn"],
  ["0",""],[".",""],["π","fn"],["+","op"],["=","op"],["ln(","fn"],["!","fn"]];
 $("mtKeys").innerHTML=keys.map(function(k){
  return '<button type="button" class="'+k[1]+'" data-k="'+esc(k[0])+'" aria-label="'+
   esc({"÷":"قسمة","×":"ضرب","−":"طرح","+":"جمع","^":"أس","⌫":"احذف آخر رمز","(":"قوس مفتوح",")":"قوس مغلق","=":"يساوي","!":"مضروب","π":"باي",".":"فاصلة عشرية"}[k[0]]||k[0])+'">'+esc(k[0])+'</button>'}).join("");
 $("mtKeys").querySelectorAll("button").forEach(function(b){
  b.onclick=function(){
   var inp=$("mtIn"),k=b.getAttribute("data-k");
   var a=inp.selectionStart||inp.value.length,z=inp.selectionEnd||a;
   if(k==="⌫"){inp.value=inp.value.slice(0,Math.max(0,a-1))+inp.value.slice(z);
    inp.selectionStart=inp.selectionEnd=Math.max(0,a-1)}
   else{inp.value=inp.value.slice(0,a)+k+inp.value.slice(z);
    inp.selectionStart=inp.selectionEnd=a+k.length}
   inp.focus()}});
 var ideas=["x^2 - 5x + 6 = 0","3x + 7 = 22","مشتقة x^3 - 4x^2 + 5x","تكامل 3x^2 + 2x",
  "نهاية (x^2-1)/(x-1) عند 1","x + y = 10\n2x - y = 2","sin(30) + sqrt(144) / 3","15% × 240 + 7! / 1000",
  "x^3 - 6x^2 + 11x - 6 = 0","log(1000) + ln(e^3)"];
 function ideaLabel(q){
  var m=q.match(/^(مشتقة|تكامل) (.+)$/);
  if(m)return m[1]+' <span class="tl-math">'+esc(m[2])+'</span>';
  m=q.match(/^نهاية (.+) عند (.+)$/);
  if(m)return 'نهاية <span class="tl-math">'+esc(m[1])+'</span> عند <span class="tl-math">'+esc(m[2])+'</span>';
  return '<span class="tl-math">'+esc(q.replace("\n"," ، "))+'</span>'}
 $("mtIdeas").innerHTML=ideas.map(function(q){
  return '<button class="chip" type="button">'+ideaLabel(q)+'</button>'}).join("");
 $("mtIdeas").querySelectorAll("button").forEach(function(b,i){
  b.onclick=function(){$("mtIn").value=ideas[i];runSolve()}});
 $("mtDeg").onclick=function(){
  MT.deg=!MT.deg;
  this.textContent=MT.deg?"الزوايا: درجات°":"الزوايا: راديان";
  this.setAttribute("aria-pressed",MT.deg?"true":"false")};
 $("mtClear").onclick=function(){$("mtIn").value="";$("mtOut").innerHTML="";$("mtIn").focus()};
 $("mtGo").onclick=runSolve;
 $("mtIn").addEventListener("keydown",function(e){
  if(e.key==="Enter"&&(e.ctrlKey||e.metaKey))runSolve()});
};
function mtShow(title,value,steps,extra,plain){
 var out=$("mtOut");
 out.innerHTML='<div class="tl-result"><div class="t">'+esc(title)+'</div><div class="v">'+esc(value)+'</div></div>'+
  stepsHtml(steps||[])+(extra||"")+
  '<div class="tl-chips" style="margin-top:14px"><button class="chip" type="button" id="mtCopy">📋 انسخ الحل</button>'+
  '<button class="chip" type="button" id="mtWhy">🎓 اشرح لي لماذا هذه الطريقة</button>'+
  '<button class="chip" type="button" id="mtMore">🏆 مسائل مشابهة أتدرّب عليها</button></div><div id="mtAiOut"></div>';
 MT.last=plain||(title+": "+value);
 $("mtCopy").onclick=function(){copyText(MT.last)};
 function ask(kind){
  var box=$("mtAiOut"),stop=working(box,"أكتب لك…");
  ai(kind==="why"?
    "اشرح للطالب لماذا تنجح طريقة الحل هذه، لا أن تعيد الحساب فقط: ## 💡 الفكرة وراء الطريقة، ## 🧩 متى تستعملها ومتى تفشل، ## ⚠️ الخطأ الذي يقع فيه الطلاب هنا بالضبط، ## 🧠 جملة تحفظها. الحساب المعطى صحيح ومحسوب على جهاز الطالب، فلا تغيّر أرقامه."
    :"اصنع خمس مسائل تدريبية مشابهة متدرجة من السهل إلى الأصعب، بنفس المهارة. اكتب المسائل أولاً كلها تحت ## 🏋️ تدرّب، ثم الحلول كاملة الخطوات تحت ## ✅ الحلول، فيستطيع الطالب أن يحاول قبل أن ينظر. تحقق من حسابك قبل أن تكتبه.",
   "المسألة وحلها:\n"+MT.last,{max:4500})
  .then(function(r){stop();box.innerHTML=md(r)})
  .catch(function(e){stop();failBox(box,e,
   '<div class="tl-note">الحل نفسه فوقك كامل ومحسوب على جهازك، فما ضاع منك شيء.</div>')});
 }
 $("mtWhy").onclick=function(){ask("why")};
 $("mtMore").onclick=function(){ask("more")};
 award(5,"مسألة محلولة");
}
function runSolve(){
 var raw=$("mtIn").value.trim(),out=$("mtOut");
 if(!raw){$("mtIn").focus();return}
 try{
  var lines=raw.split(/\n|؛|;/).map(function(l){return l.trim()}).filter(Boolean);
  if(lines.length>=2&&lines.every(function(l){return l.indexOf("=")>0}))return solveSystem(lines.slice(0,2));
  var s=mtNorm(raw);
  var m;
  if(m=s.match(/^(?:مشتقة|اشتق|تفاضل|d\/dx|derivative of|differentiate)\s*[:：]?\s*(.+)$/i))return solveDerivative(m[1]);
  if(m=s.match(/^(?:تكامل|∫|integral of|integrate)\s*[:：]?\s*(.+?)(?:\s*(?:dx|دس))?$/i))return solveIntegral(m[1]);
  if(m=s.match(/^(?:نهاية|lim(?:it)?)\s+(.+?)\s+(?:عند|as x\s*(?:->|→|to)|x\s*(?:->|→))\s*(.+)$/i))return solveLimit(m[1],m[2]);
  if(s.indexOf("=")>0)return solveEquation(s);
  var node=mtParse(s);
  if(mtHas(node,"x")||mtHas(node,"y")){
   var coef=mtPoly(function(x){return mtEval(node,{x:x,y:0})},node);
   var steps=[];
   if(coef&&!mtHas(node,"y")){
    steps.push("هذه كثيرة حدود من الدرجة "+(coef.length-1)+"، وصورتها المبسّطة: "+mathSpan(polyPrint(coef)));
    var roots=mtRoots(function(x){return mtEval(node,{x:x})});
    if(roots.length)steps.push("جذورها الحقيقية (أين تساوي صفراً): "+roots.map(function(r){return mathSpan("x = "+fmtNum(r))}).join(" "));
    steps.push("مشتقتها: "+mathSpan(polyPrint(coef.slice(1).map(function(c,i){return c*(i+1)})))+
     " · وتكاملها: "+mathSpan(polyPrint([0].concat(coef.map(function(c,i){return c/(i+1)})))+" + C"));
   }
   steps.push('ارسمها لتراها، أو اكتب «مشتقة …» و«تكامل …» و«نهاية … عند …». '+
    '<button class="chip" type="button" id="mtToGraph">📈 ارسمها</button>');
   mtShow("عبارة فيها متغير",coef?polyPrint(coef):mtPrint(node,0),steps,
    '<div id="mtInlineGraph"></div>',s);
   drawGraph($("mtInlineGraph"),[{node:node,label:"f(x)",color:"#0b7a68"}],10);
   var g=$("mtToGraph");
   if(g)g.onclick=function(){
    document.querySelector('#mtTabs [data-t="graph"]').click();
    setTimeout(function(){if($("mtF")){$("mtF").value=s;runGraph()}},60)};
   return;
  }
  /* عبارة عددية: النتيجة، وترتيب العمليات كما حدث فعلاً */
  var trace=[];
  (function walk(n){
   if(!n||n.t==="n"||n.t==="v")return;
   walk(n.l);walk(n.r);walk(n.a);
   var v=mtEval(n,{});
   if(isFinite(v)&&(n.t==="b"||n.t==="f"||n.t==="fact"))
    trace.push(mathSpan(mtPrint(n,0)+" = "+fmtNum(v)));
  })(node);
  var v=mtEval(node,{});
  if(!isFinite(v)&&isNaN(v))throw Error("هذه العبارة غير معرّفة — جذر سالب، أو لوغاريتم صفر أو سالب، أو قسمة على صفر");
  var fr=mtFraction(v),steps2=trace.slice(0,9);
  if(fr)steps2.push("وبصورة كسر مضبوطة: "+mathSpan(fr));
  if(/sin|cos|tan/.test(s))steps2.push("الزوايا هنا بـ"+(MT.deg?"الدرجات":"الراديان")+"، وبدّلها من الزر فوق إن أردت الأخرى.");
  mtShow(s,fmtNum(v)+(fr?"   =   "+fr:""),steps2,"",s+" = "+fmtNum(v));
 }catch(e){
  out.innerHTML='<div class="tl-warn"><b>ما قدرت أحسب هذه.</b> '+esc(e.message)+
   '<br>جرّب صيغة مثل <span class="tl-math">x^2 - 5x + 6 = 0</span> أو <span class="tl-math">sqrt(144)/3 + sin(30)</span>، '+
   'وإن كانت مسألة كلامية فمكانها تبويب «مسألة كلامية» حيث يفكّها النموذج.</div>';
 }
}
function solveEquation(s){
 var parts=s.split("=");
 if(parts.length!==2)throw Error("المعادلة تحتاج علامة = واحدة");
 var L=mtParse(parts[0]),R=mtParse(parts[1]);
 if(mtHas(L,"y")||mtHas(R,"y")){
  /* y = f(x) تُرسم، وما عداها يُقال بصدق */
  var node=null;
  if(parts[0].trim()==="y")node=R;else if(parts[1].trim()==="y")node=L;
  if(node){
   mtShow("دالة","y = "+mtPrint(node,0),
    ["هذه دالة لا معادلة تُحلّ لرقم واحد، فرسمتها لك وحدّدت جذورها."],
    '<div id="mtInlineGraph"></div>',s);
   drawGraph($("mtInlineGraph"),[{node:node,label:"y",color:"#0b7a68"}],10);
   return;
  }
  throw Error("فيها x وy معاً. اكتبها بصورة y = … لأرسمها، أو أعطني معادلتين في سطرين لأحلّ النظام");
 }
 var fn=function(x){return mtEval(L,{x:x})-mtEval(R,{x:x})};
 var coef=mtPoly(fn,{t:"b",o:"-",l:L,r:R});
 var steps=["أنقل كل شيء إلى طرف واحد فيصير الطرف الآخر صفراً."];
 if(coef&&coef.length<=3){
  var c=coef[0]||0,b=coef[1]||0,a=coef[2]||0;
  if(coef.length===1){
   return mtShow(s,Math.abs(c)<1e-10?"صحيحة لكل x":"لا حلّ لها",
    steps.concat(["بعد التبسيط اختفى x وبقي "+mathSpan(fmtNum(c)+" = 0")+"، "+
     (Math.abs(c)<1e-10?"وهي صحيحة دائماً، فكل عدد حلّ لها.":"وهي كاذبة دائماً، فلا عدد يحققها.")]),"",s);
  }
  if(coef.length===2){
   var x=-c/b;
   steps.push("الصورة المبسّطة: "+mathSpan(polyPrint(coef)+" = 0"));
   steps.push("أعزل حدّ x: "+mathSpan(fmtNum(b)+"x = "+fmtNum(-c)));
   steps.push("أقسم الطرفين على "+fmtNum(b)+": "+mathSpan("x = "+fmtNum(-c)+"/"+fmtNum(b)));
   steps.push("التحقق بالتعويض في الأصل: الطرف الأيسر "+fmtNum(mtEval(L,{x:x}))+" والأيمن "+fmtNum(mtEval(R,{x:x}))+" ✓");
   var fr=mtFraction(x);
   return mtShow(s,"x = "+fmtNum(x)+(fr?"   ("+fr+")":""),steps,"",s+"  ←  x = "+fmtNum(x));
  }
  var D=b*b-4*a*c;
  steps.push("الصورة القياسية: "+mathSpan(polyPrint(coef)+" = 0")+" حيث a = "+fmtNum(a)+" وb = "+fmtNum(b)+" وc = "+fmtNum(c)+".");
  steps.push("المميّز يخبرنا بعدد الحلول قبل أن نحسبها: "+mathSpan("Δ = b² − 4ac = "+fmtNum(b)+"² − 4×"+fmtNum(a)+"×"+fmtNum(c)+" = "+fmtNum(D)));
  if(D<-1e-10){
   var re=-b/(2*a),im=Math.sqrt(-D)/(2*Math.abs(a));
   steps.push("المميّز سالب، فالمنحنى لا يمسّ محور x أصلاً — لا حلول حقيقية، والحلان مركّبان مترافقان.");
   steps.push("بالقانون العام: "+mathSpan("x = ("+fmtNum(-b)+" ± i√"+fmtNum(-D)+") / "+fmtNum(2*a)));
   return mtShow(s,"x = "+fmtNum(re)+" ± "+fmtNum(im)+"i",steps,
    '<div id="mtInlineGraph"></div>',s+"  ←  x = "+fmtNum(re)+" ± "+fmtNum(im)+"i"),
    drawGraph($("mtInlineGraph"),[{node:{t:"b",o:"-",l:L,r:R},label:"f(x)",color:"#0b7a68"}],10);
  }
  var sq=Math.sqrt(Math.max(0,D));
  var x1=(-b+sq)/(2*a),x2=(-b-sq)/(2*a);
  /* التحليل إن كان الجذران نظيفين، فهو ما يريده الأستاذ عادة */
  var clean=Math.abs(x1-Math.round(x1))<1e-9&&Math.abs(x2-Math.round(x2))<1e-9;
  if(clean&&Math.abs(a)===1)steps.push("والجذران صحيحان، فتتحلل نظيفة: "+
   mathSpan("(x "+(x1>=0?"− ":"+ ")+fmtNum(Math.abs(x1))+")(x "+(x2>=0?"− ":"+ ")+fmtNum(Math.abs(x2))+") = 0"));
  steps.push(D<1e-10?"المميّز صفر، فالمنحنى يلمس المحور في نقطة واحدة — جذر مكرر."
   :"المميّز موجب، فحلّان حقيقيان مختلفان.");
  steps.push("القانون العام: "+mathSpan("x = ("+fmtNum(-b)+" ± √"+fmtNum(D)+") / "+fmtNum(2*a)+
   " = ("+fmtNum(-b)+" ± "+fmtNum(sq)+") / "+fmtNum(2*a)));
  steps.push("مجموع الجذرين "+mathSpan(fmtNum(x1+x2)+" = -b/a")+" وحاصل ضربهما "+mathSpan(fmtNum(x1*x2)+" = c/a")+" — تحقق سريع يستحق أن يصير عادة.");
  var ans=D<1e-10?"x = "+fmtNum(x1):"x = "+fmtNum(Math.max(x1,x2))+"    أو    x = "+fmtNum(Math.min(x1,x2));
  mtShow(s,ans,steps,'<div id="mtInlineGraph"></div>',s+"  ←  "+ans);
  drawGraph($("mtInlineGraph"),[{node:{t:"b",o:"-",l:L,r:R},label:"f(x)",color:"#0b7a68"}],10);
  return;
 }
 var roots=mtRoots(fn);
 steps.push(coef?"كثيرة حدود من الدرجة "+(coef.length-1)+": "+mathSpan(polyPrint(coef)+" = 0")+
    ". فوق الدرجة الثانية لا قانون عام عملياً، فأفتّش عن الجذور عددياً ثم أضيّق كل واحد بالتنصيف حتى يثبت."
   :"ليست كثيرة حدود، فأحلّها عددياً: أفتّش عن كل موضع تغيّر فيه الدالة إشارتها، ثم أضيّق الفترة بالتنصيف ثمانين مرة.");
 if(!roots.length){
  mtShow(s,"لا جذر حقيقي بين -60 و60",steps.concat([
   "الدالة لا تعبر الصفر في هذه الفترة. انظر الرسم: إما أنها لا تصل إلى المحور، وإما أن جذرها أبعد من ذلك."]),
   '<div id="mtInlineGraph"></div>',s);
 }else{
  steps.push("التحقق: "+roots.map(function(r){
   return mathSpan("f("+fmtNum(r)+") = "+fmtNum(fn(r)))}).join(" "));
  mtShow(s,roots.map(function(r){return "x = "+fmtNum(r)}).join("    ،    "),steps,
   '<div id="mtInlineGraph"></div>',s+"  ←  "+roots.map(fmtNum).join(", "));
 }
 drawGraph($("mtInlineGraph"),[{node:{t:"b",o:"-",l:L,r:R},label:"f(x)",color:"#0b7a68"}],10);
}
function solveSystem(lines){
 var eqs=lines.map(function(l){
  var p=mtNorm(l).split("=");
  var L=mtParse(p[0]),R=mtParse(p[1]);
  var f=function(x,y){return mtEval(L,{x:x,y:y})-mtEval(R,{x:x,y:y})};
  var c=f(0,0),a=f(1,0)-c,b=f(0,1)-c;
  if(Math.abs(f(2,3)-(2*a+3*b+c))>1e-7||Math.abs(f(-1,2)-(-a+2*b+c))>1e-7)
   throw Error("النظام الذي أحلّه هنا خطّي في x وy. إن كان فيه تربيع أو جذر، أعطه لتبويب المسألة الكلامية فيفكّه النموذج بخطواته");
  return {a:a,b:b,c:-c,raw:l}});
 var e1=eqs[0],e2=eqs[1],det=e1.a*e2.b-e2.a*e1.b;
 var steps=["أرتّبهما بالصورة القياسية: "+mathSpan(fmtNum(e1.a)+"x + "+fmtNum(e1.b)+"y = "+fmtNum(e1.c))+
   " و"+mathSpan(fmtNum(e2.a)+"x + "+fmtNum(e2.b)+"y = "+fmtNum(e2.c))];
 if(Math.abs(det)<1e-10){
  var same=Math.abs(e1.a*e2.c-e2.a*e1.c)<1e-8&&Math.abs(e1.b*e2.c-e2.b*e1.c)<1e-8;
  return mtShow(lines.join("  ،  "),same?"حلول لا نهائية":"لا حلّ",
   steps.concat(["المحدّد صفر، فالمستقيمان متوازيان في الميل. "+
    (same?"وهما في الحقيقة المستقيم نفسه، فكل نقطة عليه حلّ.":"ولا يلتقيان أبداً، فلا نقطة تحقق المعادلتين معاً.")]),"",lines.join("\n"));
 }
 var x=(e1.c*e2.b-e2.c*e1.b)/det,y=(e1.a*e2.c-e2.a*e1.c)/det;
 steps.push("المحدّد: "+mathSpan("Δ = "+fmtNum(e1.a)+"×"+fmtNum(e2.b)+" − "+fmtNum(e2.a)+"×"+fmtNum(e1.b)+" = "+fmtNum(det))+"، وهو غير صفر فالحل وحيد.");
 steps.push("بقاعدة كرامر: "+mathSpan("x = "+fmtNum(e1.c*e2.b-e2.c*e1.b)+"/"+fmtNum(det)+" = "+fmtNum(x))+
  " و"+mathSpan("y = "+fmtNum(e1.a*e2.c-e2.a*e1.c)+"/"+fmtNum(det)+" = "+fmtNum(y)));
 steps.push("التحقق في المعادلتين معاً: "+fmtNum(e1.a*x+e1.b*y)+" = "+fmtNum(e1.c)+" ✓ و"+
  fmtNum(e2.a*x+e2.b*y)+" = "+fmtNum(e2.c)+" ✓");
 steps.push("هندسياً، هذه هي النقطة الوحيدة التي يتقاطع فيها المستقيمان.");
 mtShow(lines.join("  ،  "),"x = "+fmtNum(x)+"    ،    y = "+fmtNum(y),steps,"",
  lines.join("\n")+"\n← x = "+fmtNum(x)+", y = "+fmtNum(y));
}
function solveDerivative(src){
 var node=mtParse(src),coef=mtPoly(function(x){return mtEval(node,{x:x})},node);
 if(!coef){
  var pts=[0,1,2,3].map(function(x){
   var h=1e-6,d=(mtEval(node,{x:x+h})-mtEval(node,{x:x-h}))/(2*h);
   return isFinite(d)?mathSpan("f'("+x+") ≈ "+fmtNum(d)):null}).filter(Boolean);
  return mtShow("مشتقة "+src,"ليست كثيرة حدود",[
   "محرك الجهاز يشتق كثيرات الحدود رمزياً بدقة كاملة، وهذه فيها ما هو غير ذلك (دالة مثلثية أو جذر أو لوغاريتم)، فما أخمّن لك صيغة.",
   "لكنني حسبت الميل عددياً عند نقاط: "+pts.join(" "),
   'اضغط «اشرح لي لماذا هذه الطريقة» فيشتقها النموذج رمزياً بقواعدها، أو أعطها لتبويب المسألة الكلامية.'],
   '<div id="mtInlineGraph"></div>',"مشتقة "+src),
   drawGraph($("mtInlineGraph"),[{node:node,label:"f(x)",color:"#0b7a68"}],8);
 }
 var d=coef.slice(1).map(function(c,i){return c*(i+1)});
 if(!d.length)d=[0];
 var steps=["الدالة بصورتها المبسّطة: "+mathSpan("f(x) = "+polyPrint(coef)),
  "قاعدة القوة لكل حدّ: مشتقة "+mathSpan("a·x^n")+" هي "+mathSpan("n·a·x^(n-1)")+"، والثابت يختفي لأن ميله صفر."];
 coef.forEach(function(c,i){
  if(!c)return;
  steps.push(i===0?"الثابت "+mathSpan(fmtNum(c))+" مشتقته صفر."
   :"مشتقة "+mathSpan(polyPrint(coef.map(function(_,k){return k===i?c:0})))+" هي "+
     mathSpan(polyPrint(coef.map(function(_,k){return k===i-1?c*i:0}).slice(0,Math.max(1,i)))) )});
 var crit=mtRoots(function(x){return d.reduce(function(a,c,k){return a+c*Math.pow(x,k)},0)},-30,30);
 if(crit.length)steps.push("المشتقة تساوي صفراً عند "+crit.map(function(r){return mathSpan("x = "+fmtNum(r))}).join(" ")+
  " — هناك يقف المنحنى لحظة، وهي مواضع القمم والقيعان.");
 mtShow("مشتقة "+src,"f'(x) = "+polyPrint(d),steps,'<div id="mtInlineGraph"></div>',
  "f(x) = "+polyPrint(coef)+"\nf'(x) = "+polyPrint(d));
 drawGraph($("mtInlineGraph"),[{node:node,label:"f(x)",color:"#0b7a68"},
  {fn:function(x){return d.reduce(function(a,c,k){return a+c*Math.pow(x,k)},0)},label:"f'(x)",color:"#c2452d"}],8);
}
function solveIntegral(src){
 var node=mtParse(src),coef=mtPoly(function(x){return mtEval(node,{x:x})},node);
 if(!coef){
  var num=mtSimpson(function(x){return mtEval(node,{x:x})},0,1);
  return mtShow("تكامل "+src,"ليست كثيرة حدود",[
   "محرك الجهاز يكامل كثيرات الحدود رمزياً بدقة كاملة، وهذه غير ذلك، فما أخمّن صيغة قد تكون خاطئة.",
   isFinite(num)?"لكن التكامل المحدود من ٠ إلى ١ عددياً بطريقة سمبسون: "+mathSpan(fmtNum(num)):"",
   "أعطها لتبويب المسألة الكلامية فيكاملها النموذج بطريقته (تعويض، أجزاء، كسور جزئية) خطوة خطوة."].filter(Boolean),
   '<div id="mtInlineGraph"></div>',"تكامل "+src),
   drawGraph($("mtInlineGraph"),[{node:node,label:"f(x)",color:"#0b7a68"}],8);
 }
 var I=[0].concat(coef.map(function(c,i){return c/(i+1)}));
 var steps=["الدالة: "+mathSpan(polyPrint(coef)),
  "التكامل يعكس قاعدة القوة: تكامل "+mathSpan("a·x^n")+" هو "+mathSpan("a·x^(n+1)/(n+1)")+".",
  "ولا تنسَ "+mathSpan("+ C")+" — كل ثابت مشتقته صفر، فالعائلة كلها صالحة، ونسيانه أشهر خطأ في الاختبار."];
 var area=mtSimpson(function(x){return mtEval(node,{x:x})},0,2);
 if(isFinite(area))steps.push("وللإحساس بالمعنى: المساحة الموقّعة تحت المنحنى من ٠ إلى ٢ تساوي "+mathSpan(fmtNum(area))+".");
 mtShow("تكامل "+src,polyPrint(I)+" + C",steps,'<div id="mtInlineGraph"></div>',
  "∫("+polyPrint(coef)+") dx = "+polyPrint(I)+" + C");
 drawGraph($("mtInlineGraph"),[{node:node,label:"f(x)",color:"#0b7a68"}],8);
}
function mtSimpson(fn,a,b){
 var n=400,h=(b-a)/n,s=fn(a)+fn(b);
 for(var i=1;i<n;i++)s+=(i%2?4:2)*fn(a+i*h);
 return s*h/3;
}
function solveLimit(src,at){
 var node=mtParse(src);
 var a=/∞|inf|ما لا نهاية/i.test(at)?Infinity:mtEval(mtParse(at),{});
 var fn=function(x){return mtEval(node,{x:x})};
 var steps=[],value;
 if(!isFinite(a)){
  var seq=[10,100,1000,100000].map(function(x){return {x:x,y:fn(x)}});
  steps.push("أقترب من اللانهاية بأعداد تكبر: "+seq.map(function(p){
   return mathSpan("f("+p.x+") = "+fmtNum(p.y))}).join(" "));
  value=seq[seq.length-1].y;
  steps.push(Math.abs(value)>1e6?"القيم تهرب بلا سقف، فالنهاية لا نهائية."
   :"القيم تستقر، فالنهاية هي ما تستقر عنده — الحدّ الأعلى درجة هو الذي يحكم عند اللانهاية.");
 }else{
  var direct=fn(a);
  if(isFinite(direct)&&Math.abs(fn(a+1e-7)-direct)<1e-4){
   value=direct;
   steps.push("الدالة معرّفة ومتصلة عند "+fmtNum(a)+"، فالنهاية هي قيمتها هناك ببساطة: "+mathSpan("f("+fmtNum(a)+") = "+fmtNum(direct)));
  }else{
   var L=[1e-2,1e-4,1e-6].map(function(h){return fn(a-h)}),
       R=[1e-2,1e-4,1e-6].map(function(h){return fn(a+h)});
   steps.push("التعويض المباشر يعطي صورة غير معيّنة، فأقترب من الطرفين:");
   steps.push("من اليسار: "+L.map(function(v){return mathSpan(fmtNum(v))}).join(" ← "));
   steps.push("من اليمين: "+R.map(function(v){return mathSpan(fmtNum(v))}).join(" ← "));
   if(Math.abs(L[2]-R[2])>1e-4){
    return mtShow("نهاية "+src+" عند "+fmtNum(a),"النهاية غير موجودة",
     steps.concat(["الطرفان يستقران عند قيمتين مختلفتين، والنهاية لا توجد إلا إذا اتفقا."]),
     '<div id="mtInlineGraph"></div>',"نهاية "+src),
     drawGraph($("mtInlineGraph"),[{node:node,label:"f(x)",color:"#0b7a68"}],Math.max(4,Math.abs(a)+4));
   }
   value=(L[2]+R[2])/2;
   steps.push("الطرفان يتفقان، فالنهاية موجودة. جبرياً تصل إليها بالتحليل واختصار العامل الذي يصفّر المقام، أو بضرب المرافق إن كان فيها جذر.");
  }
 }
 mtShow("نهاية "+src+(isFinite(a)?" عند x = "+fmtNum(a):" عند اللانهاية"),fmtNum(value),steps,
  '<div id="mtInlineGraph"></div>',"نهاية "+src+" = "+fmtNum(value));
 drawGraph($("mtInlineGraph"),[{node:node,label:"f(x)",color:"#0b7a68"}],isFinite(a)?Math.max(5,Math.abs(a)+5):12);
}

function drawGraph(host,curves,range){
 if(!host)return;
 range=range||10;
 var fns=curves.map(function(c){
  return {fn:c.fn||function(x){return mtEval(c.node,{x:x})},label:c.label,color:c.color}});
 /* مقياس عمودي صادق: من قيم الدالة نفسها، بلا أن تسرقه قفزة واحدة */
 var ys=[];
 fns.forEach(function(c){
  for(var i=0;i<=300;i++){
   var y=c.fn(-range+2*range*i/300);
   if(isFinite(y))ys.push(y)}});
 ys.sort(function(a,b){return a-b});
 var lo=ys.length?ys[Math.floor(ys.length*0.02)]:-10,
     hi=ys.length?ys[Math.ceil(ys.length*0.98)-1]:10;
 if(!isFinite(lo)||!isFinite(hi)||hi-lo<1e-9){lo=-10;hi=10}
 var pad=(hi-lo)*0.18+0.5;lo-=pad;hi+=pad;
 if(lo>0)lo=Math.min(0,lo-pad);if(hi<0)hi=Math.max(0,hi+pad);
 /* قطع مكافئ على فترة واسعة يبتلع المقياس كله ويضغط جذوره في خط،
    فنحدّ المدى العمودي حول الصفر ونترك المنحنى يخرج من الإطار بصدق */
 var cap=3.2*2*range;
 if(hi-lo>cap){
  var mid=(lo<0&&hi>0)?clamp(0,lo+cap/2,hi-cap/2):(lo+hi)/2;
  lo=mid-cap/2;hi=mid+cap/2}
 var W=920,H=520,P=54;
 host.innerHTML='<canvas class="tl-graph" width="'+W+'" height="'+H+'" role="img" aria-label="رسم '+
  esc(fns.map(function(c){return c.label}).join(" و"))+'"></canvas><div class="tl-legend" style="margin-top:9px">'+
  fns.map(function(c){return '<span><i style="background:'+c.color+'"></i>'+esc(c.label)+'</span>'}).join("")+
  '<span class="hint">x من '+fmtNum(-range)+' إلى '+fmtNum(range)+' · النقاط العنبرية جذور</span></div><div class="tl-graph-facts"></div>';
 var cv=host.querySelector("canvas"),ctx=cv.getContext("2d");
 var dark=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches;
 ctx.fillStyle=dark?"#0f2320":"#ffffff";ctx.fillRect(0,0,W,H);
 function X(x){return P+(x+range)/(2*range)*(W-2*P)}
 function Y(y){return H-P-(y-lo)/(hi-lo)*(H-2*P)}
 function step(span){
  var raw=span/9,mag=Math.pow(10,Math.floor(Math.log10(raw)));
  return [1,2,2.5,5,10].map(function(m){return m*mag})
   .filter(function(s){return s>=raw})[0]||mag*10}
 ctx.font="600 17px system-ui,Tahoma,sans-serif";
 var sx=step(2*range),sy=step(hi-lo);
 ctx.strokeStyle=dark?"#1c3733":"#e2ece9";ctx.lineWidth=1;
 ctx.fillStyle=dark?"#9db8b1":"#4c6660";ctx.textAlign="center";
 for(var x=Math.ceil(-range/sx)*sx;x<=range+1e-9;x+=sx){
  ctx.beginPath();ctx.moveTo(X(x),P/2);ctx.lineTo(X(x),H-P/2);ctx.stroke();
  ctx.fillText(fmtNum(Math.round(x*1e6)/1e6),X(x),H-P/2+24)}
 ctx.textAlign="right";
 for(var y=Math.ceil(lo/sy)*sy;y<=hi+1e-9;y+=sy){
  ctx.beginPath();ctx.moveTo(P/2,Y(y));ctx.lineTo(W-P/2,Y(y));ctx.stroke();
  ctx.fillText(fmtNum(Math.round(y*1e6)/1e6),P-8,Y(y)+6)}
 ctx.strokeStyle=dark?"#5f837b":"#7d9993";ctx.lineWidth=2;
 if(lo<=0&&hi>=0){ctx.beginPath();ctx.moveTo(P/2,Y(0));ctx.lineTo(W-P/2,Y(0));ctx.stroke()}
 ctx.beginPath();ctx.moveTo(X(0),P/2);ctx.lineTo(X(0),H-P/2);ctx.stroke();
 var facts=[];
 fns.forEach(function(c,ci){
  ctx.strokeStyle=c.color;ctx.lineWidth=3.4;ctx.lineJoin="round";
  ctx.beginPath();
  var pen=false,py=null;
  for(var i=0;i<=900;i++){
   var x=-range+2*range*i/900,y=c.fn(x);
   /* خطوط التقارب تُقطع لا تُوصل، فوصلها كذبة بصرية */
   if(!isFinite(y)||y<lo-(hi-lo)||y>hi+(hi-lo)||(py!=null&&Math.abs(y-py)>(hi-lo)*0.9)){pen=false;py=null;continue}
   if(!pen){ctx.moveTo(X(x),Y(clamp(y,lo,hi)));pen=true}
   else ctx.lineTo(X(x),Y(clamp(y,lo,hi)));
   py=y;
  }
  ctx.stroke();
  var roots=mtRoots(c.fn,-range,range);
  roots.forEach(function(r){
   ctx.fillStyle="#e8a020";ctx.strokeStyle=dark?"#0f2320":"#fff";ctx.lineWidth=2.5;
   ctx.beginPath();ctx.arc(X(r),Y(0),8,0,7);ctx.fill();ctx.stroke()});
  var y0=c.fn(0);
  facts.push('<b style="color:'+c.color+'">'+esc(c.label)+'</b> '+
   (roots.length?"جذورها في الرسم: "+roots.map(function(r){return mathSpan("x = "+fmtNum(r))}).join(" ")
                :"لا تعبر محور x في هذه الفترة")+
   (isFinite(y0)?" · وتقطع محور y عند "+mathSpan(fmtNum(y0)):""));
 });
 if(fns.length===2){
  var inter=mtRoots(function(x){return fns[0].fn(x)-fns[1].fn(x)},-range,range);
  inter.forEach(function(r){
   ctx.fillStyle="#5b4b9e";ctx.strokeStyle="#fff";ctx.lineWidth=2.5;
   ctx.beginPath();ctx.arc(X(r),Y(clamp(fns[0].fn(r),lo,hi)),9,0,7);ctx.fill();ctx.stroke()});
  facts.push(inter.length?"<b>يتقاطعان عند</b> "+inter.map(function(r){
    return mathSpan("("+fmtNum(r)+", "+fmtNum(fns[0].fn(r))+")")}).join(" ")+" — وهي حلول معادلة تساويهما."
   :"لا يتقاطعان في هذه الفترة.");
 }
 host.querySelector(".tl-graph-facts").innerHTML=
  '<div class="tl-note">'+facts.join("<br>")+'</div>';
 return cv;
}
MT_TABS.graph=function(host){
 host.innerHTML=
 '<div class="grid2" style="gap:14px">'+
 '<div><label class="fl" for="mtF">الدالة الأولى f(x)</label><input type="text" id="mtF" class="tl-eq-in" dir="ltr" value="x^3 - 4x"></div>'+
 '<div><label class="fl" for="mtG">دالة ثانية g(x) — اختيارية</label><input type="text" id="mtG" class="tl-eq-in" dir="ltr" placeholder="2x + 1"></div></div>'+
 '<div class="row" style="margin-top:14px"><button class="btn btn-teal" type="button" id="mtDraw">📈 ارسم</button>'+
 '<button class="chip" type="button" id="mtZoomIn">قرّب ＋</button>'+
 '<button class="chip" type="button" id="mtZoomOut">بعّد −</button>'+
 '<button class="chip" type="button" id="mtDeriv">ومشتقتها معها</button>'+
 '<button class="chip" type="button" id="mtPng">⬇ نزّل الرسم صورة</button>'+
 '<span class="hint" id="mtRangeNote"></span><span class="hint">الدوال المثلثية في الرسم بالراديان، كما تُرسم في الرياضيات.</span></div>'+
 '<div class="tl-chips" id="mtGraphIdeas" style="margin-top:12px"></div>'+
 '<div class="tl-out" id="mtGraphOut"></div><div id="mtTable"></div>';
 var ideas=[["x^2 - 4x + 3",""],["sin(x)","cos(x)"],["1/x",""],["sqrt(x)","x/3"],
  ["e^(-x^2/4)",""],["abs(x-2)","3 - x/2"],["ln(x+5)",""],["x^4 - 5x^2 + 4",""]];
 $("mtGraphIdeas").innerHTML=ideas.map(function(q){
  return '<button class="chip" type="button" style="direction:ltr">'+esc(q[0]+(q[1]?"  ,  "+q[1]:""))+'</button>'}).join("");
 $("mtGraphIdeas").querySelectorAll("button").forEach(function(b,i){
  b.onclick=function(){$("mtF").value=ideas[i][0];$("mtG").value=ideas[i][1];runGraph()}});
 $("mtDraw").onclick=runGraph;
 $("mtZoomIn").onclick=function(){MT.range=Math.max(1.5,MT.range/2);runGraph()};
 $("mtZoomOut").onclick=function(){MT.range=Math.min(200,MT.range*2);runGraph()};
 $("mtDeriv").onclick=function(){
  var wasDeg=MT.deg;MT.deg=false;
  try{
   var node=mtParse($("mtF").value);
   drawGraph($("mtGraphOut"),[{node:node,label:"f(x)",color:"#0b7a68"},
    {fn:function(x){var h=1e-6;return (mtEval(node,{x:x+h})-mtEval(node,{x:x-h}))/(2*h)},
     label:"f'(x) المشتقة",color:"#c2452d"}],MT.range);
   $("mtTable").innerHTML='<div class="tl-note">لاحظ العلاقة: حيث تصعد f تكون مشتقتها موجبة، وحيث تنزل تكون سالبة، وحيث تقف في قمة أو قاع تعبر المشتقة الصفر. هذه الجملة وحدها نصف التفاضل.</div>';
  }catch(e){$("mtGraphOut").innerHTML='<div class="tl-warn">'+esc(e.message)+'</div>'}
  finally{MT.deg=wasDeg}};
 $("mtPng").onclick=function(){
  var cv=document.querySelector("#mtGraphOut canvas");
  if(cv)cv.toBlob(function(b){download(b,"sikandar-graph.png")},"image/png")};
 runGraph();
};
function runGraph(){
 var out=$("mtGraphOut");if(!out)return;
 var wasDeg=MT.deg;MT.deg=false;
 try{
  var curves=[{node:mtParse($("mtF").value),label:"f(x) = "+$("mtF").value,color:"#0b7a68"}];
  if($("mtG").value.trim())
   curves.push({node:mtParse($("mtG").value),label:"g(x) = "+$("mtG").value,color:"#c2452d"});
  $("mtRangeNote").textContent="x من "+fmtNum(-MT.range)+" إلى "+fmtNum(MT.range);
  drawGraph(out,curves,MT.range);
  var f=curves[0].node,xs=[-3,-2,-1,0,1,2,3];
  $("mtTable").innerHTML='<div class="sk-tool-head"><h3>جدول قيم f</h3></div>'+
   '<table class="sk-tbl"><thead><tr><th>x</th>'+xs.map(function(x){return "<th>"+x+"</th>"}).join("")+'</tr></thead>'+
   '<tbody><tr><td data-l="x"><b>f(x)</b></td>'+xs.map(function(x){
     var y=mtEval(f,{x:x});
     return '<td data-l="x = '+x+'">'+(isFinite(y)?fmtNum(Math.round(y*1000000)/1000000):"غير معرّفة")+'</td>'}).join("")+'</tr></tbody></table>';
 }catch(e){
  out.innerHTML='<div class="tl-warn"><b>ما قدرت أقرأ الدالة.</b> '+esc(e.message)+
   '<br>اكتبها مثل <span class="tl-math">x^2 - 4x + 3</span> أو <span class="tl-math">sin(x)/x</span>.</div>';
  $("mtTable").innerHTML="";
 }finally{MT.deg=wasDeg}
}
MT_TABS.stats=function(host){
 host.innerHTML=
 '<label class="fl" for="mtData">أرقامك — بفواصل أو مسافات أو أسطر</label>'+
 '<textarea id="mtData" rows="4" dir="ltr" style="text-align:left" placeholder="12, 15, 9, 20, 15, 18, 11, 15, 22, 14"></textarea>'+
 '<div class="row" style="margin-top:12px"><button class="btn btn-teal" type="button" id="mtStats">📊 حلّلها</button>'+
 '<button class="chip" type="button" id="mtSample">مثال: درجات فصل</button>'+
 '<span class="hint">الصق عموداً من إكسل كما هو، وأنا أفهمه.</span></div>'+
 '<div class="tl-out" id="mtStatsOut" aria-live="polite"></div>';
 $("mtSample").onclick=function(){
  $("mtData").value="72, 85, 90, 66, 78, 85, 92, 58, 81, 77, 85, 95, 69, 74, 88, 61, 83, 79, 90, 71, 76, 84, 67, 89, 93";
  runStats()};
 $("mtStats").onclick=runStats;
};
function runStats(){
 var nums=mtNorm($("mtData").value).match(/-?\d+\.?\d*(?:[eE][+-]?\d+)?/g);
 var out=$("mtStatsOut");
 if(!nums||nums.length<2){out.innerHTML='<div class="tl-warn">أعطني رقمين على الأقل.</div>';return}
 var a=nums.map(parseFloat).sort(function(x,y){return x-y}),n=a.length;
 var sum=a.reduce(function(s,x){return s+x},0),mean=sum/n;
 function q(p){var i=(n-1)*p,lo=Math.floor(i);
  return a[lo]+(a[Math.min(n-1,lo+1)]-a[lo])*(i-lo)}
 var freq={};a.forEach(function(x){freq[x]=(freq[x]||0)+1});
 var maxF=Math.max.apply(null,Object.keys(freq).map(function(k){return freq[k]}));
 var modes=Object.keys(freq).filter(function(k){return freq[k]===maxF});
 var varP=a.reduce(function(s,x){return s+(x-mean)*(x-mean)},0)/n;
 var varS=n>1?a.reduce(function(s,x){return s+(x-mean)*(x-mean)},0)/(n-1):0;
 var q1=q(.25),q3=q(.75),iqr=q3-q1;
 var outliers=a.filter(function(x){return x<q1-1.5*iqr||x>q3+1.5*iqr});
 /* مدرّج تكراري من البيانات نفسها */
 var bins=Math.min(12,Math.max(4,Math.round(Math.sqrt(n)*1.4)));
 var lo=a[0],hi=a[n-1],w=(hi-lo)/bins||1,counts=new Array(bins).fill(0);
 a.forEach(function(x){counts[Math.min(bins-1,Math.floor((x-lo)/w))]++});
 var maxC=Math.max.apply(null,counts);
 out.innerHTML='<div class="tl-stat-row">'+
  [["العدد",n],["المتوسط",fmtNum(mean)],["الوسيط",fmtNum(q(.5))],
   ["المنوال",maxF>1?modes.join("، "):"لا منوال"],["الانحراف المعياري",fmtNum(Math.round(Math.sqrt(varS)*1000)/1000)],
   ["المدى",fmtNum(lo)+" ← "+fmtNum(hi)]].map(function(s){
   return '<div class="tl-stat"><span>'+s[0]+'</span><b>'+esc(String(s[1]))+'</b></div>'}).join("")+'</div>'+
  '<div class="panel" style="background:var(--bg)"><b>شكل التوزيع</b>'+
  '<div style="display:flex;gap:5px;align-items:flex-end;height:170px;margin-top:16px;direction:ltr">'+
  counts.map(function(c,i){
   return '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;height:100%;justify-content:flex-end">'+
    '<small class="hint">'+(c||"")+'</small>'+
    '<div title="'+fmtNum(lo+i*w)+' – '+fmtNum(lo+(i+1)*w)+': '+c+'" style="width:100%;border-radius:8px 8px 0 0;background:'+
    (c===maxC?"var(--amber)":"var(--teal)")+';height:'+Math.max(3,c/maxC*78)+'%"></div>'+
    '<small class="hint" style="font-size:.68rem">'+fmtNum(Math.round((lo+i*w)*10)/10)+'</small></div>'}).join("")+
  '</div></div>'+
  stepsHtml([
   "المتوسط = المجموع ÷ العدد = "+mathSpan(fmtNum(sum)+" ÷ "+n+" = "+fmtNum(mean))+
    ". والوسيط "+mathSpan(fmtNum(q(.5)))+" — "+
    (Math.abs(mean-q(.5))<Math.sqrt(varS)*0.25?"قريبان، فالتوزيع شبه متماثل ولا قيمة متطرفة تجرّه."
     :mean>q(.5)?"المتوسط أعلى من الوسيط، فقيم كبيرة في الطرف الأيمن تجرّه إليها."
                 :"المتوسط أدنى من الوسيط، فقيم صغيرة في الطرف الأيسر تجرّه إليها."),
   "الربيعيات: الأول "+mathSpan(fmtNum(q1))+" والثالث "+mathSpan(fmtNum(q3))+
    "، فالمدى الربيعي "+mathSpan(fmtNum(iqr))+" — نصف بياناتك الأوسط محصور في هذا المدى.",
   "التباين للعينة "+mathSpan(fmtNum(Math.round(varS*1000)/1000))+" (وللمجتمع "+mathSpan(fmtNum(Math.round(varP*1000)/1000))+
    "). الفرق بينهما القسمة على n−1 بدل n، لأن العينة تقلّل تقدير التشتت فتُصحَّح. في بحثك، قل أيهما استعملت.",
   outliers.length?"⚠️ قيم متطرفة بقاعدة ١٫٥×المدى الربيعي: "+outliers.map(fmtNum).join("، ")+
    ". لا تحذفها بصمت — إما أنها خطأ إدخال، وإما أنها أهم ما في بياناتك."
    :"لا قيم متطرفة بقاعدة ١٫٥×المدى الربيعي.",
   "نحو ٦٨٪ من القيم تقع عادة ضمن انحراف معياري واحد من المتوسط إن كان التوزيع طبيعياً، أي بين "+
    mathSpan(fmtNum(mean-Math.sqrt(varS)))+" و"+mathSpan(fmtNum(mean+Math.sqrt(varS)))+
    " — وعندك فعلاً "+a.filter(function(x){return Math.abs(x-mean)<=Math.sqrt(varS)}).length+" من "+n+" هناك."])+
  '<div class="tl-chips" style="margin-top:14px"><button class="chip" type="button" id="mtStatsCopy">📋 انسخ الملخص</button>'+
  '<button class="chip" type="button" id="mtStatsAi">🎓 فسّر لي هذه النتائج لبحثي</button></div><div id="mtStatsAiOut"></div>';
 var plain="n="+n+", mean="+fmtNum(mean)+", median="+fmtNum(q(.5))+", SD="+fmtNum(Math.sqrt(varS))+
  ", range "+fmtNum(lo)+"-"+fmtNum(hi)+", Q1="+fmtNum(q1)+", Q3="+fmtNum(q3);
 $("mtStatsCopy").onclick=function(){copyText(plain)};
 $("mtStatsAi").onclick=function(){
  var box=$("mtStatsAiOut"),stop=working(box,"أفسّر النتائج…");
  ai("فسّر هذه الإحصاءات الوصفية لطالب يكتب بحثاً: ## 🧩 ماذا تقول البيانات فعلاً، ## ⚠️ ما الذي لا تستطيع أن تدّعيه منها، ## ✍️ فقرة جاهزة لقسم النتائج بالعربية وأخرى بالإنجليزية، ## 🔬 التحليل التالي الذي يستحق أن تجربه وشرطه. الأرقام محسوبة على جهازه فلا تغيّرها ولا تخترع اختباراً لم يُجرَ.",
   plain+"\nالبيانات: "+a.join(", "),{max:4500})
  .then(function(r){stop();box.innerHTML=md(r)})
  .catch(function(e){stop();failBox(box,e)})};
 award(5,"بيانات محللة");
}
var MT_UNITS={
 length:{name:"الطول",u:[["mm","مليمتر",0.001],["cm","سنتيمتر",0.01],["m","متر",1],["km","كيلومتر",1000],
  ["in","بوصة",0.0254],["ft","قدم",0.3048],["yd","ياردة",0.9144],["mi","ميل",1609.344],["nmi","ميل بحري",1852]]},
 mass:{name:"الكتلة",u:[["mg","مليغرام",0.001],["g","غرام",1],["kg","كيلوغرام",1000],["t","طن",1e6],
  ["oz","أونصة",28.349523125],["lb","رطل",453.59237]]},
 volume:{name:"الحجم",u:[["ml","مليلتر",0.001],["l","لتر",1],["m3","متر مكعب",1000],
  ["cup","كوب",0.236588],["gal","غالون أمريكي",3.785412],["tsp","ملعقة صغيرة",0.00492892],["tbsp","ملعقة كبيرة",0.0147868]]},
 area:{name:"المساحة",u:[["cm2","سم²",0.0001],["m2","متر مربع",1],["ha","هكتار",10000],
  ["km2","كم²",1e6],["acre","فدان إنجليزي",4046.856],["ft2","قدم مربعة",0.092903]]},
 time:{name:"الوقت",u:[["s","ثانية",1],["min","دقيقة",60],["h","ساعة",3600],["d","يوم",86400],
  ["wk","أسبوع",604800],["yr","سنة",31557600]]},
 speed:{name:"السرعة",u:[["ms","متر/ثانية",1],["kmh","كم/ساعة",0.2777778],["mph","ميل/ساعة",0.44704],["kn","عقدة",0.514444]]},
 data:{name:"البيانات",u:[["B","بايت",1],["KB","كيلوبايت",1e3],["MB","ميغابايت",1e6],["GB","غيغابايت",1e9],
  ["TB","تيرابايت",1e12],["KiB","كيبي بايت",1024],["MiB","ميبي بايت",1048576],["GiB","غيبي بايت",1073741824]]},
 energy:{name:"الطاقة والضغط",u:[["J","جول",1],["kJ","كيلوجول",1000],["cal","سعرة",4.184],
  ["kcal","سعرة كبيرة",4184],["kWh","كيلوواط ساعة",3600000],["eV","إلكترون فولت",1.602176634e-19]]},
 temp:{name:"الحرارة",u:[["C","مئوية °C",1],["F","فهرنهايت °F",1],["K","كلفن K",1]]}
};
MT_TABS.units=function(host){
 host.innerHTML=
 '<div class="tl-opts">'+
 '<div><label class="fl" for="mtCat">النوع</label><select id="mtCat">'+
  Object.keys(MT_UNITS).map(function(k){return '<option value="'+k+'">'+MT_UNITS[k].name+'</option>'}).join("")+'</select></div>'+
 '<div><label class="fl" for="mtVal">القيمة</label><input type="text" id="mtVal" dir="ltr" value="1"></div>'+
 '<div><label class="fl" for="mtFrom">من</label><select id="mtFrom"></select></div>'+
 '<div><label class="fl" for="mtTo">إلى</label><select id="mtTo"></select></div></div>'+
 '<div class="tl-out" id="mtUnitsOut" aria-live="polite"></div>';
 function fill(){
  var cat=MT_UNITS[$("mtCat").value];
  ["mtFrom","mtTo"].forEach(function(id,k){
   $(id).innerHTML=cat.u.map(function(u,i){
    return '<option value="'+u[0]+'"'+(i===(k?Math.min(2,cat.u.length-1):0)?" selected":"")+'>'+u[1]+'</option>'}).join("")});
  if($("mtCat").value==="length"){$("mtFrom").value="km";$("mtTo").value="mi"}
  run();
 }
 function convert(v,from,to,cat){
  if(cat==="temp"){
   var c=from==="C"?v:from==="F"?(v-32)*5/9:v-273.15;
   return to==="C"?c:to==="F"?c*9/5+32:c+273.15}
  var u=MT_UNITS[cat].u;
  var f=u.filter(function(x){return x[0]===from})[0],t=u.filter(function(x){return x[0]===to})[0];
  return v*f[2]/t[2];
 }
 function run(){
  var cat=$("mtCat").value,v=parseFloat(mtNorm($("mtVal").value));
  var out=$("mtUnitsOut");
  if(!isFinite(v)){out.innerHTML='<div class="tl-warn">اكتب رقماً.</div>';return}
  var from=$("mtFrom").value,to=$("mtTo").value;
  var name=function(c){return (MT_UNITS[cat].u.filter(function(u){return u[0]===c})[0]||[])[1]||c};
  var r=convert(v,from,to,cat);
  out.innerHTML='<div class="tl-result"><div class="t">'+esc(fmtNum(v)+" "+name(from))+'</div>'+
   '<div class="v">'+esc(fmtNum(r))+' <small style="font-size:1rem">'+esc(name(to))+'</small></div></div>'+
   '<div class="sk-tool-head"><h3>والقيمة نفسها بكل وحدات '+esc(MT_UNITS[cat].name)+'</h3></div>'+
   '<div class="tl-stat-row">'+MT_UNITS[cat].u.map(function(u){
     return '<div class="tl-stat"'+(u[0]===to?' style="background:var(--amber-soft)"':"")+'><span>'+esc(u[1])+'</span><b style="font-size:1.05rem;direction:ltr;display:block;text-align:end">'+
      esc(fmtNum(convert(v,from,u[0],cat)))+'</b></div>'}).join("")+'</div>'+
   (cat==="temp"?'<div class="tl-note">الحرارة وحدها لا تُضرب في معامل، لأن أصفارها مختلفة: °F = °C×9/5+32، وK = °C+273.15. ولهذا −40 هي النقطة الوحيدة التي تتفق فيها المئوية والفهرنهايت.</div>':
    cat==="data"?'<div class="tl-note">انتبه للفرق الذي يسرق مساحة أقراصك: الميغابايت مليون بايت عند الشركات، والميبي بايت ١٬٠٤٨٬٥٧٦ عند نظامك. لهذا قرص «٥٠٠ غيغا» يظهر أصغر.</div>':"");
 }
 $("mtCat").onchange=fill;
 ["mtVal","mtFrom","mtTo"].forEach(function(id){
  $(id).addEventListener("input",run);$(id).addEventListener("change",run)});
 fill();
};
MT_TABS.word=function(host){
 host.innerHTML=
 '<p class="hint" style="margin-top:0">المسألة الكلامية تحتاج فهماً قبل الحساب، فهذه للنموذج: يفكّها إلى معطى ومطلوب وقانون، ويعوّض بالوحدات، ثم يتحقق من معقولية الجواب. اكتبها أو الصقها من كتابك كما هي.</p>'+
 '<div class="tl-opts"><div><label class="fl" for="mtSubj">المادة</label>'+
 '<select id="mtSubj"><option>فيزياء</option><option>كيمياء</option><option>رياضيات</option><option>أحياء وطب</option><option>هندسة</option><option>اقتصاد وإحصاء</option><option>برمجة وشبكات</option></select></div>'+
 '<div><label class="fl" for="mtShow2">كيف أشرح؟</label><select id="mtShow2">'+
 '<option value="full">الحل كاملاً بخطواته</option><option value="hint">تلميحات فقط، أريد أن أحلّها بنفسي</option>'+
 '<option value="exam">كما يُكتب في ورقة الاختبار</option></select></div></div>'+
 '<label class="fl" for="mtWord">المسألة</label>'+
 '<textarea id="mtWord" rows="5" placeholder="مثال: سيارة كتلتها 1200 كغ تتحرك بسرعة 20 م/ث، ضغط السائق الفرامل فتوقفت بعد 40 متراً. ما قوة الاحتكاك المتوسطة؟"></textarea>'+
 '<div class="row" style="margin-top:12px"><button class="btn btn-teal" type="button" id="mtWordGo">فكّها لي ←</button>'+
 '<button class="chip" type="button" id="mtWordMat">📚 مسألة من مادتي</button></div>'+
 '<div class="tl-out" id="mtWordOut" aria-live="polite"></div>';
 $("mtWordMat").onclick=function(){
  var A=material();
  if(!A){toast("ارفع مادتك أولاً");return}
  var withNums=(A.sentences||[]).filter(function(s){return /\d/.test(s.text)&&s.text.length>60});
  $("mtWord").value=withNums.length?withNums[Math.floor(Math.random()*Math.min(8,withNums.length))].text:
   "اصنع لي مسألة تطبيقية من هذه المادة ثم حلّها: "+A.title};
 $("mtWordGo").onclick=function(){
  var q=$("mtWord").value.trim(),out=$("mtWordOut");
  if(q.length<15){$("mtWord").focus();return}
  var how=$("mtShow2").value;
  var stop=working(out,"أفكّ المسألة…",
   ["المعطى والمطلوب أولاً، فأكثر الأخطاء تبدأ قبل الحساب.","أتحقق من الوحدات ومن معقولية الرقم في النهاية."]);
  ai(how==="hint"?
    "لا تحلّ المسألة. أعطِ الطالب تلميحات متدرجة يفتحها واحدة واحدة: ## 🔍 ما المعطى وما المطلوب، ## 💡 تلميح أول (الفكرة)، ## 💡 تلميح ثانٍ (القانون ولماذا هو)، ## 💡 تلميح ثالث (أول خطوة حسابية فقط)، ## ✅ كيف تعرف أن جوابك معقول (مدى تقريبي بلا الرقم المضبوط). لا تكتب الجواب النهائي في أي مكان."
    :how==="exam"?
    "اكتب الحل كما يُكتب في ورقة الاختبار ليأخذ الدرجة كاملة: المعطيات بوحداتها، القانون بصورته العامة أولاً، التعويض، النتيجة بوحدتها ومحاطة بخط، ثم سطر تحقق. مختصر ومرتّب، واذكر في النهاية تحت ## ⚠️ أين تضيع الدرجات عادة في هذه المسألة."
    :"حلّ المسألة بأقسام ##: ## 📌 المعطى والمطلوب (جدول بالرمز والقيمة والوحدة)، ## 💡 الفكرة قبل القانون (لماذا هذا القانون بالذات، وما الذي يجعله ينطبق هنا)، ## 🧩 الحل خطوة خطوة (كل خطوة في سطرها مع وحداتها، ولا تقفز فوق تحويل وحدات)، ## ✅ النتيجة والتحقق (هل الرقم معقول في الحياة؟ ماذا لو تضاعف معطى واحد؟)، ## ⚠️ الخطأ الشائع هنا. "+
     "إن نقصت المسألة معطى لا بد منه، فقل ذلك في أول سطر واذكر ما ينقص، ولا تخترع رقماً بصمت. وإن افترضت افتراضاً معتاداً (مثل g = 9.8 أو إهمال الاحتكاك) فصرّح به.",
   "المادة: "+$("mtSubj").value+"\nالمسألة:\n"+q,{max:6000,temp:0.25})
  .then(function(r){stop();
   out.innerHTML=md(r)+actionRow();
   wireActions(out,function(){return r},"sikandar-solution");
   award(8,"مسألة مفكوكة")})
  .catch(function(e){stop();failBox(out,e,
   '<div class="tl-note">الحساب نفسه يقدر عليه جهازك في تبويب «احسب وحلّ» بلا نت، إن عرفت القانون.</div>')});
 };
};

/* ================= ٨) البحث الأكاديمي ================= */
var PP={papers:[],q:"",en:"",shown:[],oa:false};
BUILD.papers=function(host){
 host.innerHTML=
 '<label class="fl" for="ppQ">سؤالك البحثي — بالعربية أو الإنجليزية</label>'+
 '<textarea id="ppQ" rows="2" placeholder="مثال: هل يقلّل الهيدروكسي يوريا نوبات الألم عند مرضى الأنيميا المنجلية؟ أو: كشف هجمات اليوم الصفري بالتعلم المعزز"></textarea>'+
 '<div class="tl-opts">'+
  '<div><label class="fl" for="ppSrc">قواعد البحث</label><select id="ppSrc">'+
  '<option value="all">الكل — طب وكل المجالات</option><option value="med">Europe PMC — طب وعلوم حياة</option>'+
  '<option value="cross">Crossref — كل المجالات</option></select></div>'+
  '<div><label class="fl" for="ppYear">من سنة</label><select id="ppYear">'+
  '<option value="">كل السنوات</option><option value="2024">٢٠٢٤ فأحدث</option><option value="2021" selected>٢٠٢١ فأحدث</option>'+
  '<option value="2016">٢٠١٦ فأحدث</option><option value="2010">٢٠١٠ فأحدث</option></select></div>'+
  '<div><label class="fl" for="ppSort">الترتيب</label><select id="ppSort">'+
  '<option value="rel">الأقرب لسؤالي</option><option value="cites">الأكثر استشهاداً</option><option value="new">الأحدث</option></select></div>'+
 '</div>'+
 '<div class="row"><button class="btn btn-teal" type="button" id="ppGo">🎓 ابحث في الأوراق العلمية</button>'+
 '<button class="chip" type="button" id="ppOA" aria-pressed="false">🔓 المتاحة مجاناً فقط</button></div>'+
 '<p class="hint" style="margin-top:12px">الأوراق حقيقية من Europe PMC وCrossref، بسنواتها ومجلاتها وعدد استشهاداتها وروابط DOI. النموذج يلخّص ويقارن، لكنه لا يخترع ورقة واحدة — وإن لم أجد شيئاً قلت لك ذلك.</p>'+
 '<div class="tl-out" id="ppOut" aria-live="polite"></div>';
 $("ppGo").onclick=runPapers;
 $("ppSort").onchange=function(){if(PP.papers.length)renderPapers()};
 $("ppOA").onclick=function(){PP.oa=!PP.oa;this.setAttribute("aria-pressed",PP.oa?"true":"false");
  this.style.background=PP.oa?"var(--teal)":"";this.style.color=PP.oa?"#fff":"";
  if(PP.papers.length)renderPapers()};
};
function apaCite(p){
 var authors=p.authors||[];
 var names=authors.slice(0,6).map(function(a){
  var parts=a.trim().split(/\s+/);
  if(parts.length<2)return a;
  var last=parts[parts.length-1];
  var initials=parts.slice(0,-1).map(function(x){return x[0].toUpperCase()+"."}).join(" ");
  return last+", "+initials}).join(", ");
 if(authors.length>6)names+=", et al.";
 return (names?names+" ":"")+"("+(p.year||"n.d.")+"). "+p.title+". "+
  (p.journal?p.journal+". ":"")+(p.doi?"https://doi.org/"+p.doi:p.url);
}
function runPapers(){
 var q=$("ppQ").value.trim(),out=$("ppOut");
 if(!q){$("ppQ").focus();return}
 PP.q=q;
 var stop=working(out,isAr(q)?"أحوّل سؤالك مصطلحات بحث، ثم أبحث…":"أبحث في قواعد الأوراق…",
  ["Europe PMC للطب وعلوم الحياة، وCrossref لكل المجالات.",
   "أدمج النتائج وأحذف المكرر بـDOI، فلا ترى الورقة مرتين."]);
 var queryPromise=isAr(q)?
  aiJSON("حوّل سؤال البحث العربي إلى استعلام بحث إنجليزي لقواعد الأوراق العلمية: كلمات مفتاحية متخصصة فقط كما يكتبها الباحثون في خانة البحث، لا سؤال ولا جملة كاملة ولا كلمات حشو مثل does وpatients with، وبلا ترجمة حرفية ركيكة. مثال: hydroxyurea vaso-occlusive pain crisis sickle cell disease أعطِ أيضاً ثلاثة مصطلحات بديلة أو مرادفات مهنية مهمة.",
   'أعد JSON: {"query":"الاستعلام الإنجليزي","terms":["مصطلح","مصطلح"]}\n\nالسؤال: '+q,{max:600,temp:0.2,timeout:45000})
   .then(function(j){return {q:j.query||q,terms:j.terms||[]}})
   .catch(function(){return {q:q,terms:[],failed:true}})
  :Promise.resolve({q:q,terms:[]});
 queryPromise.then(function(res){
  PP.en=res.q;PP.terms=res.terms;PP.queryFailed=res.failed;
  var year=$("ppYear").value,src=$("ppSrc").value,jobs=[];
  if(src!=="cross")jobs.push(europePMC(res.q,14,year));
  if(src!=="med")jobs.push(crossref(res.q,14,year));
  return Promise.all(jobs);
 }).then(function(parts){
  stop();
  /* مزج متناوب حتى لا تبتلع قاعدة واحدة النتائج كلها */
  var merged=[],max=Math.max.apply(null,parts.map(function(p){return p.length}).concat([0]));
  for(var i=0;i<max;i++)parts.forEach(function(p){if(p[i])merged.push(p[i])});
  PP.papers=dedupePapers(merged).slice(0,22);
  if(!PP.papers.length){
   out.innerHTML='<div class="tl-warn"><b>ما وصلتني أوراق لهذا السؤال.</b> إما النت مقطوع أو ضعيف، وإما لا نتائج بهذه المصطلحات والسنوات. '+
    (PP.queryFailed?"والنموذج لم يردّ ليحوّل سؤالك إلى مصطلحات إنجليزية، فبحثت بالعربية كما هي وقواعد البحث إنجليزية في أغلبها. ":"")+
    'جرّب مصطلحات أقصر وأدق، أو وسّع السنوات، أو اكتب المصطلح الإنجليزي إن عرفته. وما أخترع لك مراجع، فمرجع مخترع في بحثك أخطر من بحث بلا مراجع.</div>';
   return;
  }
  renderPapers();
  award(8,"أوراق حقيقية في يدك");
 }).catch(function(e){
  stop();
  out.innerHTML='<div class="tl-warn"><b>قواعد البحث ما ردّت.</b> '+esc(clip(e.message,140))+
   '<br>غالباً النت. سؤالك باقٍ، وجرّب مرة أخرى بعد لحظة.</div>';
 });
}
function renderPapers(){
 var out=$("ppOut");
 var list=PP.papers.slice();
 if(PP.oa)list=list.filter(function(p){return p.oa});
 var sort=$("ppSort")?$("ppSort").value:"rel";
 if(sort==="cites")list.sort(function(a,b){return (b.cites||0)-(a.cites||0)});
 if(sort==="new")list.sort(function(a,b){return (b.year||0)-(a.year||0)});
 PP.shown=list;
 out.innerHTML=
 '<div class="tl-note" style="margin-top:0"><b>بحثت بـ:</b> <span dir="ltr" style="unicode-bidi:embed">'+esc(PP.en)+'</span>'+
 ((PP.terms||[]).length?'<br><span class="hint">مصطلحات بديلة تستحق أن تجرّبها: '+
   PP.terms.map(function(t){return '<button class="chip" type="button" data-term="'+esc(t)+'" style="min-height:34px;font-size:.82rem" dir="ltr">'+esc(t)+'</button>'}).join(" ")+'</span>':"")+
 '<br><span class="hint">'+list.length+' ورقة'+(PP.oa?" متاحة مجاناً من "+PP.papers.length:"")+
 ' · '+list.filter(function(p){return p.abstract}).length+' منها بملخص كامل أستطيع أن ألخّصه وأقارنه</span></div>'+
 '<div class="tl-presets" style="margin-top:14px">'+
  '<button class="tl-preset" type="button" id="ppConsensus" style="--k:var(--c0);--ks:var(--c0s)"><b>🧭 إجماع الدراسات</b><small>أين تقف الأوراق من سؤالك، بمقياس وخلاصة</small></button>'+
  '<button class="tl-preset" type="button" id="ppTable" style="--k:var(--c1);--ks:var(--c1s)"><b>📊 جدول استخراج</b><small>المنهج والعينة والنتيجة والحدود، وينزّل CSV</small></button>'+
  '<button class="tl-preset" type="button" id="ppReview" style="--k:var(--c3);--ks:var(--c3s)"><b>✍️ فقرة أدبيات</b><small>مراجعة مكتوبة باستشهاداتها المرقّمة</small></button>'+
  '<button class="tl-preset" type="button" id="ppGaps" style="--k:var(--c4);--ks:var(--c4s)"><b>🕳️ الفجوة البحثية</b><small>ما لم يدرسه أحد بعد، وهو باب بحثك</small></button>'+
 '</div><div id="ppSynth"></div>'+
 '<div class="sk-tool-head"><h3>الأوراق</h3><span class="hint">اضغط العنوان لتفتح الورقة عند ناشرها</span></div>'+
 '<div class="tl-list">'+list.map(function(p,i){
  return '<article class="tl-paper">'+
   '<div class="row" style="gap:7px;margin-bottom:8px"><span class="tl-cite" style="vertical-align:0">'+(i+1)+'</span>'+
   (p.year?'<span class="tl-tag">'+p.year+'</span>':"")+
   (p.cites?'<span class="tl-tag net">'+p.cites.toLocaleString("en-US")+' استشهاداً</span>':"")+
   (p.oa?'<span class="tl-tag off">متاحة مجاناً</span>':"")+
   '<span class="tl-tag">'+esc(p.where)+'</span></div>'+
   '<h4><a href="'+esc(p.url)+'" target="_blank" rel="noopener" style="color:inherit">'+esc(p.title)+'</a></h4>'+
   '<p class="meta">'+esc(clip((p.authors||[]).join(", "),180))+(p.journal?" · <i>"+esc(p.journal)+"</i>":"")+
   (p.doi?" · DOI: "+esc(p.doi):"")+'</p>'+
   (p.abstract?'<details><summary>الملخص كما نشره الباحثون</summary><p class="abs">'+esc(p.abstract)+'</p></details>'
              :'<p class="hint" style="margin-top:8px">لا ملخص في قاعدة البحث لهذه الورقة، فما ألخّصها من عنوانها — افتحها عند الناشر.</p>')+
   '<div class="tl-actions">'+
   (p.abstract?'<button class="chip" type="button" data-sum="'+i+'">🇾🇪 لخّصها بالعربية</button>':"")+
   '<button class="chip" type="button" data-apa="'+i+'">📋 استشهاد APA</button>'+
   (p.abstract?'<button class="chip" type="button" data-nb="'+i+'">📓 ضعها في دفتري</button>':"")+
   '</div><div id="ppPaper-'+i+'"></div></article>'}).join("")+'</div>'+
 '<div class="row" style="margin-top:16px"><button class="btn btn-ghost" type="button" id="ppRefs">⬇ قائمة المراجع كلها (APA)</button>'+
 '<button class="btn btn-ghost" type="button" id="ppCsv">⬇ الأوراق CSV</button></div>';
 out.querySelectorAll("[data-term]").forEach(function(b){
  b.onclick=function(){$("ppQ").value=b.getAttribute("data-term");runPapers()}});
 out.querySelectorAll("[data-apa]").forEach(function(b){
  b.onclick=function(){copyText(apaCite(list[+b.getAttribute("data-apa")]),"نُسخ الاستشهاد")}});
 out.querySelectorAll("[data-nb]").forEach(function(b){
  b.onclick=function(){
   var p=list[+b.getAttribute("data-nb")];
   nbAdd(p.title,p.title+"\n"+(p.authors||[]).join(", ")+" ("+(p.year||"")+") "+p.journal+"\n\n"+p.abstract,"ورقة علمية");
   toast("📓 صارت الورقة في دفتر مصادرك")}});
 out.querySelectorAll("[data-sum]").forEach(function(b){
  b.onclick=function(){
   var i=+b.getAttribute("data-sum"),p=list[i],box=$("ppPaper-"+i);
   var stop=working(box,"أقرأ الملخص وألخّصه بالعربية…");
   ai("لخّص هذه الورقة العلمية بالعربية لطالب، من ملخصها المعطى وحده وبلا إضافة من عندك: "+
      "## 🎯 ماذا وجدت في سطرين، ## 🔬 كيف درسوها (المنهج والعينة كما في الملخص)، ## 🔢 النتائج بأرقامها كما وردت، "+
      "## ⚠️ حدودها وما لم تقله، ## 💡 كيف تنفعك في بحثك أو اختبارك. إن لم يذكر الملخص شيئاً فقل «الملخص لم يذكره» بدل تخمينه.",
      "العنوان: "+p.title+"\nالباحثون: "+(p.authors||[]).join(", ")+"\n"+(p.journal||"")+" "+(p.year||"")+
      "\n\nالملخص:\n"+p.abstract,{max:3500})
   .then(function(r){stop();box.innerHTML=md(r)+actionRow();wireActions(box,function(){return r},"sikandar-paper")})
   .catch(function(e){stop();failBox(box,e)})}});
 $("ppRefs").onclick=function(){
  downloadText(list.map(apaCite).join("\n\n"),"sikandar-references.txt")};
 $("ppCsv").onclick=function(){
  var csv=function(s){return '"'+String(s==null?"":s).replace(/"/g,'""')+'"'};
  download(new Blob(["﻿"+[["العنوان","الباحثون","السنة","المجلة","الاستشهادات","DOI","الرابط","الملخص"].map(csv).join(",")]
   .concat(list.map(function(p){
    return [p.title,(p.authors||[]).join("; "),p.year||"",p.journal,p.cites||0,p.doi,p.url,p.abstract].map(csv).join(",")}))
   .join("\n")],{type:"text/csv;charset=utf-8"}),"sikandar-papers.csv")};
 $("ppConsensus").onclick=ppConsensus;
 $("ppTable").onclick=ppTable;
 $("ppReview").onclick=function(){ppSynth("review")};
 $("ppGaps").onclick=function(){ppSynth("gaps")};
}
function ppWithAbstracts(n){
 return PP.shown.filter(function(p){return p.abstract&&p.abstract.length>150}).slice(0,n||10);
}
function ppBlock(list){
 return list.map(function(p,i){
  return "===== ["+(PP.shown.indexOf(p)+1)+"] "+p.title+" ("+(p.year||"؟")+", "+(p.journal||p.where)+
   ", "+(p.cites||0)+" استشهاداً) =====\n"+p.abstract.slice(0,2200)}).join("\n\n");
}
function ppNeedAbstracts(box){
 var list=ppWithAbstracts(10);
 if(list.length<3){
  box.innerHTML='<div class="tl-warn"><b>الملخصات المتاحة قليلة</b> ('+list.length+
   ')، وما أبني إجماعاً أو جدولاً على عناوين. جرّب قاعدة Europe PMC وحدها، فملخصاتها أكمل، أو وسّع السنوات.</div>';
  return null;
 }
 return list;
}
function ppConsensus(){
 var box=$("ppSynth"),list=ppNeedAbstracts(box);if(!list)return;
 var stop=working(box,"أقرأ "+list.length+" ملخصاً وأزن إجماعها…",
  ["أصنّف موقف كل ورقة من سؤالك من ملخصها، لا من عنوانها.",
   "الورقة التي لا تجيب عن سؤالك مباشرة تُحسب «لا تحسم»، لا تُجرّ إلى طرف."]);
 aiJSON("أنت محلل إجماع علمي حذر. سؤال الطالب معطى، ومعه ملخصات أوراق مرقّمة. صنّف موقف كل ورقة من السؤال من ملخصها وحده: "+
  "support إن كانت نتيجتها تؤيد، against إن كانت تعارض، mixed إن كانت مختلطة أو مشروطة، unclear إن كانت لا تجيب عن السؤال مباشرة أو ملخصها لا يحسم. "+
  "لا تجرّ ورقة إلى طرف لتملأ المقياس، واذكر لكل واحدة سبباً من سطر مقتبساً معناه من الملخص. "+
  "ثم اكتب خلاصة بالعربية في حقل synthesis بصيغة Markdown بأقسام ##: ## 🧭 أين تقف الأدلة، ## 🧩 ما الذي يتفقون عليه فعلاً، ## ⚖️ أين الخلاف ولماذا (منهج؟ عينة؟ جرعة؟ سياق؟)، ## ⚠️ ما الذي لا تستطيع أن تدّعيه بعد. "+
  "استشهد بأرقام الأوراق [1] في كل ادعاء، ولا تذكر ورقة غير المعطاة.",
  'أعد JSON: {"verdict":"حكم في جملة واحدة","papers":[{"n":1,"stance":"support","why":"السبب في سطر"}],"synthesis":"Markdown بالعربية"}\n\n'+
  "سؤال الطالب: "+PP.q+"\n\n"+ppBlock(list),{max:8000,temp:0.25})
 .then(function(j){
  stop();
  var counts={support:0,against:0,mixed:0,unclear:0};
  (j.papers||[]).forEach(function(p){if(counts[p.stance]!=null)counts[p.stance]++});
  var total=Object.keys(counts).reduce(function(a,k){return a+counts[k]},0)||1;
  var meta=[["support","تؤيد","#0b7a68"],["mixed","مختلطة أو مشروطة","#e8a020"],
            ["against","تعارض","#c2452d"],["unclear","لا تحسم سؤالك","#8aa39d"]];
  box.innerHTML='<div class="panel" style="background:var(--bg);margin-top:14px">'+
   '<b style="font-size:1.15rem">🧭 '+esc(j.verdict||"")+'</b>'+
   '<div class="tl-meter" role="img" aria-label="مقياس إجماع الدراسات">'+
   meta.filter(function(m){return counts[m[0]]}).map(function(m){
    return '<i style="background:'+m[2]+';width:'+(counts[m[0]]/total*100)+'%"></i>'}).join("")+'</div>'+
   '<div class="tl-legend">'+meta.map(function(m){
     return '<span><i style="background:'+m[2]+'"></i>'+m[1]+' · '+counts[m[0]]+'</span>'}).join("")+'</div>'+
   '<p class="hint" style="margin-top:10px">هذا تصنيف النموذج لملخصات '+total+' أوراق وجدتها قاعدتا البحث لسؤالك، لا مراجعة منهجية كاملة. اقرأ الملخصات بنفسك قبل أن تبني عليه ادعاء في بحثك.</p>'+
   citeHtml(md(j.synthesis||""),PP.shown)+
   '<div class="tl-list">'+(j.papers||[]).map(function(p){
     var paper=PP.shown[p.n-1],m=meta.filter(function(x){return x[0]===p.stance})[0]||meta[3];
     return '<div class="tl-src"><span class="n" style="background:'+m[2]+';color:#fff">'+p.n+'</span><div>'+
      '<b>'+esc(m[1])+'</b><small>'+esc(p.why||"")+'</small>'+
      (paper?'<small dir="ltr" style="text-align:left">'+esc(clip(paper.title,130))+'</small>':"")+'</div></div>'}).join("")+
   '</div></div>';
  award(10,"إجماع الدراسات أمامك");
 })
 .catch(function(e){stop();failBox(box,e,
  '<div class="tl-note">الأوراق وملخصاتها تحتك كاملة، فبحثك ما ضاع.</div>')});
}
function ppTable(){
 var box=$("ppSynth"),list=ppNeedAbstracts(box);if(!list)return;
 var stop=working(box,"أستخرج منهج كل دراسة وعينتها ونتيجتها…",
  ["ما لم يذكره الملخص أكتب فيه «لم يذكره الملخص»، لا أخمّنه."]);
 aiJSON("استخرج من ملخص كل ورقة مرقّمة، بالعربية وباختصار شديد: سؤال الدراسة، المنهج والتصميم، العينة وحجمها، أهم نتيجة بأرقامها، وحدودها. "+
  "إن لم يذكر الملخص خانة فاكتب فيها بالضبط «لم يذكره الملخص». لا تستنتج حجم عينة ولا رقماً غير مكتوب.",
  'أعد JSON: {"rows":[{"n":1,"question":"...","method":"...","sample":"...","result":"...","limits":"..."}]}\n\n'+
  "سؤال الطالب: "+PP.q+"\n\n"+ppBlock(list),{max:8000,temp:0.2})
 .then(function(j){
  stop();
  var rows=j.rows||[];
  box.innerHTML='<div class="sk-tool-head"><h3>جدول الاستخراج</h3><span class="hint">'+rows.length+' دراسات، جنباً إلى جنب</span></div>'+
   '<table class="sk-tbl"><thead><tr><th>الورقة</th><th>السؤال</th><th>المنهج</th><th>العينة</th><th>أهم نتيجة</th><th>الحدود</th></tr></thead><tbody>'+
   rows.map(function(r){
    var p=PP.shown[r.n-1];
    return '<tr><td data-l="الورقة"><b>['+r.n+']</b> '+esc(p?clip(p.title,90):"")+(p&&p.year?" ("+p.year+")":"")+'</td>'+
     ["question","method","sample","result","limits"].map(function(k,i){
      return '<td data-l="'+["السؤال","المنهج","العينة","أهم نتيجة","الحدود"][i]+'">'+esc(r[k]||"لم يذكره الملخص")+'</td>'}).join("")+'</tr>'}).join("")+
   '</tbody></table>'+
   '<div class="tl-chips"><button class="chip" type="button" id="ppTableCsv">⬇ الجدول CSV لإكسل</button></div>';
  $("ppTableCsv").onclick=function(){
   var csv=function(s){return '"'+String(s==null?"":s).replace(/"/g,'""')+'"'};
   download(new Blob(["﻿"+[["رقم","الورقة","السنة","السؤال","المنهج","العينة","أهم نتيجة","الحدود","DOI"].map(csv).join(",")]
    .concat(rows.map(function(r){
     var p=PP.shown[r.n-1]||{};
     return [r.n,p.title||"",p.year||"",r.question,r.method,r.sample,r.result,r.limits,p.doi||""].map(csv).join(",")}))
    .join("\n")],{type:"text/csv;charset=utf-8"}),"sikandar-extraction.csv")};
  award(10,"جدول استخراج كامل");
 })
 .catch(function(e){stop();failBox(box,e)});
}
function ppSynth(kind){
 var box=$("ppSynth"),list=ppNeedAbstracts(box);if(!list)return;
 var stop=working(box,kind==="review"?"أكتب فقرة الأدبيات…":"أفتّش عن الفجوة…");
 ai(kind==="review"?
  "اكتب مراجعة أدبيات أكاديمية بالعربية من ملخصات الأوراق المرقّمة المعطاة وحدها، باستشهاد مرقّم [1] بعد كل ادعاء. "+
  "رتّبها بالموضوعات لا ورقةً ورقة، وقارن وانتقد بدل أن تسرد، واذكر السنوات حين يهم التسلسل. "+
  "أقسام ##: ## ✍️ مراجعة الأدبيات (أربع إلى ست فقرات متماسكة)، ## 📌 ما يجب أن تتحقق منه بنفسك قبل التسليم. "+
  "لا تذكر ورقة غير المعطاة، ولا تنسب لورقة نتيجة ليست في ملخصها."
  :"حلّل ملخصات الأوراق المرقّمة المعطاة وحدها لاستخراج الفجوة البحثية: "+
  "## 🗺️ ما غطّته الدراسات فعلاً، ## 🕳️ الفجوات (سكان لم يُدرسوا، سياق غائب مثل اليمن أو البلدان منخفضة الموارد إن كان ذلك ظاهراً في الملخصات، منهج لم يُجرَّب، نتيجة متناقضة لم تُحسم، متابعة قصيرة)، "+
  "## 🎯 ثلاثة أسئلة بحثية قابلة للتنفيذ لطالب بموارد محدودة (لكل واحد: السؤال، المنهج المقترح، وما يحتاجه فعلاً، ولماذا هو جديد)، "+
  "## ⚠️ ما لا تستطيع أن تدّعي أنه فجوة بناءً على هذه الأوراق وحدها. استشهد بالأرقام [1]، وكن صادقاً: غياب شيء من عشر أوراق لا يعني غيابه من الأدبيات كلها.",
  "سؤال الطالب: "+PP.q+"\n\n"+ppBlock(list),{max:8000,temp:0.35})
 .then(function(r){
  stop();
  box.innerHTML=citeHtml(md(r),PP.shown)+actionRow()+
   '<div class="tl-note">المراجع بأرقامها في قائمة الأوراق تحت، وزر «قائمة المراجع كلها» ينزّلها بصيغة APA.</div>';
  wireActions(box,function(){return r},"sikandar-literature");
  award(10,kind==="review"?"فقرة أدبيات":"فجوة بحثية واضحة");
 })
 .catch(function(e){stop();failBox(box,e)});
}

window.skBuildTools=buildTools;
/* للاختبار الآلي: المحركات الصافية وحدها */
window.skToolsInternals={mtParse:mtParse,mtEval:mtEval,mtPoly:mtPoly,mtRoots:mtRoots,
 pptxBlob:pptxBlob,zipStore:zipStore,fmtNum:fmtNum,polyPrint:polyPrint,apaCite:apaCite,
 parseJSON:parseJSON,localDeck:localDeck,SL_THEMES:SL_THEMES,
 ai:ai,aiJSON:aiJSON,wikiSources:wikiSources,europePMC:europePMC,crossref:crossref,dedupePapers:dedupePapers};
})();

