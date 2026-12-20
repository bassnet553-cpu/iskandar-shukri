/* سكندر — الدراسة: قراءة الملفات والشرح والنموذج والتصدير. تُحمَّل عند أول فتح لقسمها. */
function bytesToLatin1(u8){var s="",CH=8192;for(var i=0;i<u8.length;i+=CH)s+=String.fromCharCode.apply(null,u8.subarray(i,i+CH));return s}async function inflate(u8,format){if(typeof DecompressionStream>"u")throw Error("no-decompress");var ds=new DecompressionStream(format||"deflate"),buf=await new Response(new Blob([u8]).stream().pipeThrough(ds)).arrayBuffer();return new Uint8Array(buf)}async function tryInflate(u8){try{return await inflate(u8,"deflate")}catch(e){try{return await inflate(u8,"deflate-raw")}catch(e2){return null}}}function pdfUnescape(s){return s.replace(/\\(\d{1,3}|[nrtbf()\\])/g,function(m,c){if(/^\d+$/.test(c))return String.fromCharCode(parseInt(c,8)&255);return{n:`
`,r:"\r",t:"\t",b:"\b",f:"\f","(":"(",")":")","\\":"\\"}[c]||c}).replace(/\\\r?\n/g,"")}function cmapChar(hex){hex=hex.replace(/\s+/g,"");var out="";for(var i=0;i+3<hex.length;i+=4)out+=String.fromCharCode(parseInt(hex.substr(i,4),16));return out||String.fromCharCode(parseInt(hex,16))}
function parseCmap(s){var map={},len=4,m;
 s.split(/beginbfrange|endbfrange/).forEach(function(part,idx){if(idx%2===0)return;
  var re=/<([0-9A-Fa-f]{2,6})>\s*<([0-9A-Fa-f]{2,6})>\s*(?:<([0-9A-Fa-f]+)>|\[([^\]]*)\])/g;
  while(m=re.exec(part)){len=m[1].length;var a=parseInt(m[1],16),b=parseInt(m[2],16);if(b-a>6000)continue;
   if(m[4]!=null){var vals=m[4].match(/<([0-9A-Fa-f]+)>/g)||[];vals.forEach(function(v,k){map[a+k]=cmapChar(v.slice(1,-1))})}
   else{var base=cmapChar(m[3]);for(var c=a;c<=b;c++)map[c]=base.slice(0,-1)+String.fromCharCode(base.charCodeAt(base.length-1)+(c-a))}}});
 /* الحرف الصريح يغلب النطاق، فبعض المنتجين يستثنون رموزاً داخل نطاقهم */
 s.split(/beginbfchar|endbfchar/).forEach(function(part,idx){if(idx%2===0)return;var re=/<([0-9A-Fa-f]{2,6})>\s*<([0-9A-Fa-f]+)>/g;while(m=re.exec(part)){len=m[1].length;map[parseInt(m[1],16)]=cmapChar(m[2])}});
 return Object.keys(map).length?{map:map,len:len}:null}
/* ===== قارئ PDF بالموقع الحقيقي لكل حرف =====
   القديم كان يقرأ التيار كما جاء ويضع سطراً عند كل حركة Td، فالعربي
   (المخزَّن بصرياً من اليسار لليمين، كلمةً كلمة وأحياناً حرفاً حرفاً)
   كان يطلع معكوساً ومفككاً وآلاف «الأقسام». هذا القارئ:
   ١) يفكّ مجلدات الكائنات المضغوطة ObjStm فتصل إليه قواميس الخطوط
      والصفحات في الملفات الحديثة، ويأخذ خطوط كل صفحة من مواردها هي.
   ٢) يتتبع مصفوفات النص (Tm/Td/cm) وعروض الحروف الحقيقية من الخط،
      فيعرف موقع كل دفعة حروف وحجمها على الصفحة.
   ٣) يجمع الدفعات أسطراً بإحداثيها، يضع المسافات من الفجوات الفعلية،
      ثم يعيد السطر العربي من الترتيب البصري إلى المنطقي بقواعد اتجاه
      مبسطة (الكلمات والحروف تنعكس، الأرقام واللاتيني يبقيان كما هما).
   ٤) يلحم الأسطر الملتفة فقراتٍ، ويلتقط العناوين من كبر الخط وثقله،
      ويحذف الترويسات المكررة وأرقام الصفحات. */
function pdfMatMul(m,n){return [m[0]*n[0]+m[1]*n[2],m[0]*n[1]+m[1]*n[3],m[2]*n[0]+m[3]*n[2],m[2]*n[1]+m[3]*n[3],m[4]*n[0]+m[5]*n[2]+n[4],m[4]*n[1]+m[5]*n[3]+n[5]]}
function pdfRef(dict,key){var m=new RegExp("/"+key+"\\s+(\\d+)\\s+\\d+\\s+R").exec(dict||"");return m?+m[1]:0}
function pdfRefs(s){var out=[],m,re=/(\d+)\s+\d+\s+R/g;while(m=re.exec(s||""))out.push(+m[1]);return out}
function pdfDictBody(s,at){ /* من موضع «<<» أعد القاموس متوازناً */
 var i=s.indexOf("<<",at||0);if(i<0)return "";
 var d=0,j=i;
 while(j<s.length-1){var c=s.substr(j,2);
  if(c==="<<"){d++;j+=2;continue}
  if(c===">>"){d--;j+=2;if(!d)return s.slice(i,j);continue}
  if(s[j]==="("){var dep=1;j++;while(j<s.length&&dep){if(s[j]==="\\"){j+=2;continue}if(s[j]==="(")dep++;else if(s[j]===")")dep--;j++}continue}
  j++}
 return s.slice(i)}
function pdfSubDict(dict,key){var i=(dict||"").indexOf("/"+key);if(i<0)return "";
 var rest=dict.slice(i+key.length+1,i+key.length+40);
 if(/^\s*<</.test(rest))return pdfDictBody(dict,i);
 return ""}
function pdfNameRefs(dict){var out={},m,re=/\/([A-Za-z0-9_.+-]+)\s+(\d+)\s+\d+\s+R/g;
 while(m=re.exec(dict||""))out[m[1]]=+m[2];return out}
function pdfGlyphGuess(t){ /* عرض تقريبي بالألف من الحجم، عند غياب عروض الخط */
 if(!t||t===" ")return 250;
 var c=t.charCodeAt(0);
 if(c>=0x064B&&c<=0x065F||c===0x0670)return 0;
 if(c>=0x0600&&c<=0x06FF||c>=0xFB50&&c<=0xFEFF)return /[اىي]/.test(t)?330:/[مصضطظعغ]/.test(t)?620:480;
 if(c>=48&&c<=57)return 556;
 if(/^[ilj.,:;'!|()\[\]]$/.test(t))return 300;
 if(/^[mwMW]$/.test(t))return 860;
 if(c>=65&&c<=90)return 670;
 return 500}
function pdfFontWidths(dict,objs){
 var w={},dw=0,src=[dict];
 var desc=pdfRef(dict,"DescendantFonts");
 if(!desc){var dm=/\/DescendantFonts\s*\[\s*(\d+)\s+\d+\s+R/.exec(dict||"");if(dm)desc=+dm[1]}
 if(desc&&objs[desc])src.push(objs[desc]);
 src.forEach(function(d){
  var m=/\/DW\s+(-?[\d.]+)/.exec(d||"");if(m)dw=+m[1];
  var fc=/\/FirstChar\s+(\d+)/.exec(d||""),ws=/\/Widths\s*\[([\s\S]*?)\]/.exec(d||"");
  if(fc&&ws)ws[1].trim().split(/\s+/).forEach(function(v,k){if(v!=="")w[+fc[1]+k]=+v});
  var wi=(d||"").search(/\/W\s*\[/);
  if(wi>=0){var rest=d.slice(wi),end=0,dep=0;
   for(var j=rest.indexOf("[");j<rest.length;j++){if(rest[j]==="[")dep++;else if(rest[j]==="]"){dep--;if(!dep){end=j;break}}}
   var toks=rest.slice(rest.indexOf("[")+1,end).match(/\[|\]|-?[\d.]+/g)||[],i=0;
   while(i<toks.length){
    if(toks[i]==="["||toks[i]==="]"){i++;continue}
    var c=+toks[i++];
    if(toks[i]==="["){i++;var k=0;while(i<toks.length&&toks[i]!=="]")w[c+k++]=+toks[i++];i++}
    else{var c2=+toks[i++],wv=+toks[i++];if(c2-c<7000)for(var q=c;q<=c2;q++)w[q]=wv}}}
 });
 return {w:w,dw:dw}}
function pdfDecodeGlyphs(bytes,font){ /* بايتات دفعة واحدة ← حروف بعروضها */
 var cmap=font&&font.cmap,out=[];
 var step=cmap?Math.max(1,(cmap.len||4)/2):(font&&font.twoByte?2:1);
 if(step===2&&bytes.length%2===1&&bytes.length>1&&!cmap)step=1;
 for(var i=0;i+step<=bytes.length;i+=step){
  var code=step===2?bytes[i]*256+bytes[i+1]:bytes[i];
  /* رمز لا يعرفه جدول الخط حركةٌ أو جزء رباط؛ إسقاطه أصدق من حرف لاتيني مخترع */
  var t=cmap?(cmap.map[code]!=null?cmap.map[code]:"")
       :(step===1?(code===9?" ":String.fromCharCode(code)):(code>31&&code<0xD800?String.fromCharCode(code):""));
  if(/[\uFB50-\uFDFF\uFE70-\uFEFF]/.test(t))t=t.normalize("NFKC");
  t=t.replace(/[\u0000-\u0008\u000B-\u001F\u200E\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g,"");
  var known=font&&(font.widths[code]!=null||font.dw);
  var wv=font&&font.widths[code]!=null?font.widths[code]
        :(font&&font.dw?font.dw:(t?pdfGlyphGuess(t):500));
  out.push({t:t,w:wv,exact:!!known})}
 return out}
function pdfContentRuns(s,fonts,xobjects,depth,resolveForm){
 var runs=[],i=0,n=s.length,stack=[];
 var ctm=[1,0,0,1,0,0],gstack=[];
 var tm=[1,0,0,1,0,0],tlm=[1,0,0,1,0,0];
 var font=null,size=12,tc=0,tw=0,tz=100,tl=0,rise=0,order=0;
 function readString(pos){var d=1,j=pos+1,buf="";
  while(j<n&&d>0){var c=s[j];
   if(c==="\\"){buf+=s.substr(j,2);j+=2;continue}
   if(c==="(")d++;else if(c===")"){d--;if(!d){j++;break}}
   buf+=c;j++}
  var raw=pdfUnescape(buf),bytes=[];
  for(var k=0;k<raw.length;k++)bytes.push(raw.charCodeAt(k)&255);
  return {bytes:bytes,end:j}}
 function readArray(pos){var out=[],j=pos+1;
  while(j<n){var c=s[j];
   if(c==="]")return {arr:out,end:j+1};
   if(c==="("){var r=readString(j);out.push({bytes:r.bytes});j=r.end;continue}
   if(c==="<"&&s[j+1]!=="<"){var e=s.indexOf(">",j);if(e<0)break;
    out.push({bytes:pdfHexBytes(s.slice(j+1,e))});j=e+1;continue}
   var m=/^-?[\d.]+/.exec(s.slice(j,j+20));
   if(m&&(c==="-"||c>="0"&&c<="9"||c===".")){out.push(+m[0]);j+=m[0].length;continue}
   j++}
  return {arr:out,end:j}}
 function show(parts){ /* parts: [{bytes}|{adj}] دفعة Tj أو TJ واحدة */
  var glyphs=[],advance=0,pendingGap=0;
  /* إن كانت المسافات حروفاً صريحة فالفجوات تبرير سطر لا حدود كلمات */
  var decoded=parts.map(function(p){return p.adj!=null?null:pdfDecodeGlyphs(p.bytes,font)});
  var hasSpace=decoded.some(function(gs){return gs&&gs.some(function(g){return g.t===" "})});
  var gapNeed=hasSpace?size*.62:size*.10;
  parts.forEach(function(p,pi){
   if(p.adj!=null){var d=-p.adj/1000*size;advance+=d;pendingGap+=d;return}
   var gs=decoded[pi];
   gs.forEach(function(g,gi){
    if(gi===0&&glyphs.length&&pendingGap>gapNeed&&glyphs[glyphs.length-1].t!==" "&&g.t!==" ")
     glyphs.push({t:" ",w:250,gap:1});
    if(gi===0)pendingGap=0;
    glyphs.push(g);
    advance+=g.w/1000*size+tc+(g.t===" "?tw:0)})});
  advance*=tz/100;
  var M=pdfMatMul(tm,ctm);
  var eff=Math.abs(size)*Math.hypot(M[0],M[1])||size;
  var text=glyphs.map(function(g){return g.t}).join("");
  if(text.trim()||/^ $/.test(text))
   runs.push({x:M[4],y:M[5]+rise*Math.hypot(M[2],M[3]),size:eff,
    w:Math.abs(advance)*Math.hypot(M[0],M[1]),glyphs:glyphs,text:text,
    bold:!!(font&&font.bold),order:order++});
  tm=pdfMatMul([1,0,0,1,advance,0],tm)}
 function moveTd(tx,ty){tlm=pdfMatMul([1,0,0,1,tx,ty],tlm);tm=tlm.slice()}
 while(i<n){
  var c=s[i];
  if(c===" "||c==="\n"||c==="\r"||c==="\t"||c==="\f"||c==="\0"){i++;continue}
  if(c==="%"){while(i<n&&s[i]!=="\n")i++;continue}
  if(c==="("){var r=readString(i);stack.push({bytes:r.bytes});i=r.end;continue}
  if(c==="["){var a=readArray(i);stack.push({arr:a.arr});i=a.end;continue}
  if(c==="<"){if(s[i+1]==="<"){var d=pdfDictBody(s,i);stack.push({dict:d});i+=Math.max(2,d.length)}
   else{var e=s.indexOf(">",i);if(e<0)break;stack.push({bytes:pdfHexBytes(s.slice(i+1,e))});i=e+1}
   continue}
  if(c==="/"){var nm=/^\/([^\s\/\[\]<>()%]+)/.exec(s.slice(i,i+80));
   if(nm){stack.push({name:nm[1]});i+=nm[0].length}else i++;
   continue}
  var num=/^-?(?:\d+\.?\d*|\.\d+)/.exec(s.slice(i,i+24));
  if(num&&(c==="-"||c==="+"||c==="."||c>="0"&&c<="9")){stack.push(+num[0]);i+=num[0].length;continue}
  var op=/^[A-Za-z'"*]+/.exec(s.slice(i,i+8));
  if(!op){i++;continue}
  var o=op[0];i+=o.length;
  var A=stack;stack=[];
  function v(k){return typeof A[k]==="number"?A[k]:0}
  if(o==="BT"){tm=[1,0,0,1,0,0];tlm=[1,0,0,1,0,0];rise=0}
  else if(o==="Tf"){var nm2=A.filter(function(x){return x&&x.name})[0];
   size=Math.abs(A.filter(function(x){return typeof x==="number"}).pop()||12)||12;
   font=(nm2&&fonts[nm2.name])||font}
  else if(o==="Tm"&&A.length>=6){tm=[v(0),v(1),v(2),v(3),v(4),v(5)];tlm=tm.slice()}
  else if(o==="Td")moveTd(v(0),v(1));
  else if(o==="TD"){tl=-v(1);moveTd(v(0),v(1))}
  else if(o==="T*")moveTd(0,-tl);
  else if(o==="TL")tl=v(0);
  else if(o==="Tc")tc=v(0);
  else if(o==="Tw")tw=v(0);
  else if(o==="Tz")tz=v(0)||100;
  else if(o==="Ts")rise=v(0);
  else if(o==="cm"&&A.length>=6)ctm=pdfMatMul([v(0),v(1),v(2),v(3),v(4),v(5)],ctm);
  else if(o==="q")gstack.push({ctm:ctm.slice(),tc:tc,tw:tw,tz:tz,tl:tl});
  else if(o==="Q"){var g=gstack.pop();if(g){ctm=g.ctm;tc=g.tc;tw=g.tw;tz=g.tz;tl=g.tl}}
  else if(o==="Tj"){var st=A.filter(function(x){return x&&x.bytes})[0];if(st)show([st])}
  else if(o==="TJ"){var ar=A.filter(function(x){return x&&x.arr})[0];
   if(ar)show(ar.arr.map(function(x){return typeof x==="number"?{adj:x}:x}))}
  else if(o==="'"||o==='"'){moveTd(0,-tl);
   var st2=A.filter(function(x){return x&&x.bytes})[0];if(st2)show([st2])}
  else if(o==="Do"&&depth<3&&resolveForm){
   var xn=A.filter(function(x){return x&&x.name})[0];
   if(xn&&xobjects[xn.name]){
    var sub=resolveForm(xobjects[xn.name],ctm,depth+1);
    if(sub)sub.forEach(function(rr){rr.order=order++;runs.push(rr)})}}
 }
 return runs}
function pdfHexBytes(hex){hex=String(hex).replace(/\s+/g,"");
 if(hex.length%2)hex+="0";var out=[];
 for(var i=0;i+1<hex.length;i+=2)out.push(parseInt(hex.substr(i,2),16)||0);
 return out}
/* سطر بصري (يسار←يمين كما رُسم) إلى نص منطقي يُقرأ */
function pdfLineLogical(atoms){
 atoms=atoms.filter(function(a){return a.t!==""});
 /* الشكلة تلتصق بحرفها قبل أي قلب، والكشيدة حشو تبرير لا معنى لها */
 var clusters=[];
 atoms.forEach(function(a){
  var t=a.t.replace(/\u0640/g,"");
  if(!t)return;
  if(/^[\u064B-\u065F\u0670\u0640]+$/.test(t)&&clusters.length&&clusters[clusters.length-1]!==" ")
   clusters[clusters.length-1]+=t;
  else clusters.push(t)});
 function cls(t){
  if(/[\u0590-\u08FF\uFB50-\uFEFF]/.test(t)&&!/^[\u0660-\u0669\u06F0-\u06F9]+$/.test(t))return "R";
  if(/[A-Za-z\u00C0-\u024F]/.test(t))return "L";
  if(/[0-9\u0660-\u0669\u06F0-\u06F9]/.test(t))return "N";
  return "-"}
 var kinds=clusters.map(cls);
 var strong=kinds.filter(function(k){return k==="R"||k==="L"});
 var rCount=strong.filter(function(k){return k==="R"}).length;
 if(!rCount)return clusters.join("");
 var base=rCount>=strong.length/2?"R":"L";
 /* الأرقام تُقرأ يساراً ليمين دائماً، وما بين رقمين من علامات يلحق بها */
 var dir=kinds.map(function(k){return k==="N"?"L":k});
 for(var i=0;i<dir.length;i++){
  if(dir[i]!=="-")continue;
  var a=i-1,b=i;while(b<dir.length&&dir[b]==="-")b++;
  var before=a>=0?dir[a]:base,after=b<dir.length?dir[b]:base;
  var use=before===after?before:base;
  /* علامة ملتصقة برقم (٪ أو قوس العدد) تبقى معه */
  for(var j=i;j<b;j++)dir[j]=use;
  i=b-1}
 var segs=[];
 clusters.forEach(function(t,k){
  if(segs.length&&segs[segs.length-1].d===dir[k])segs[segs.length-1].items.push(t);
  else segs.push({d:dir[k],items:[t]})});
 var mirror={"(":")",")":"(" ,"[":"]","]":"[","{":"}","}":"{"};
 segs.forEach(function(sg){
  if(sg.d==="R")sg.items=sg.items.reverse().map(function(t){
   return t.length===1&&mirror[t]?mirror[t]:t})});
 if(base==="R")segs.reverse();
 return segs.map(function(sg){return sg.items.join("")}).join("")
  .replace(/\s+([،؛؟.!:])/g,"$1").replace(/([،؛])\s*/g,"$1 ")
  .replace(/ {2,}/g," ").trim()}
function pdfPageLines(runs){
 runs=runs.filter(function(r){return r.text.trim()&&r.size>2});
 if(!runs.length)return [];
 runs.sort(function(a,b){return b.y-a.y||a.x-b.x});
 var lines=[];
 runs.forEach(function(r){
  var line=null;
  for(var i=lines.length-1;i>=0&&i>=lines.length-4;i--){
   if(Math.abs(lines[i].y-r.y)<=Math.max(2,Math.min(lines[i].size,r.size)*.42)){line=lines[i];break}}
  if(!line){line={y:r.y,size:r.size,runs:[]};lines.push(line)}
  line.runs.push(r);
  line.size=Math.max(line.size,r.size*.999)});
 lines.sort(function(a,b){return b.y-a.y});
 return lines.map(function(line){
  var rs=line.runs.slice().sort(function(a,b){return a.x-b.x||a.order-b.order});
  var atoms=[],endX=null,size=0,chars=0,boldChars=0,lastExact=!1;
  var lineHasSpace=rs.some(function(r){return r.text.indexOf(" ")>=0});
  rs.forEach(function(r){
   if(endX!=null){
    var gap=r.x-endX;
    /* بعروض خط حقيقية فجوة نصف نقطة مسافة كلمات في ملفات كروم؛
       وبعروض مقدّرة نتحفظ حتى لا نفكك الكلمة الواحدة */
    var need=lineHasSpace?r.size*.62:(lastExact?Math.max(.3,r.size*.035):Math.max(1.1,r.size*.13));
    if(gap>need&&atoms.length&&atoms[atoms.length-1].t!==" ")
     atoms.push({t:" "})}
   lastExact=r.glyphs.length&&r.glyphs.every(function(g){return g.exact||!g.t});
   r.glyphs.forEach(function(g){atoms.push(g)});
   endX=Math.max(endX==null?-1e9:endX,r.x+r.w);
   size=Math.max(size,r.size);
   chars+=r.text.trim().length;if(r.bold)boldChars+=r.text.trim().length});
  return {y:line.y,size:size,x0:rs[0].x,x1:endX,bold:chars?boldChars/chars>.6:!1,
   text:pdfLineLogical(atoms)}}).filter(function(l){return l.text})}
async function extractPDF(buf){
 var u8=new Uint8Array(buf),raw=bytesToLatin1(u8),streams=[],pos=0;
 while(true){var st=raw.indexOf("stream",pos);if(st<0)break;
  if(raw.slice(st-3,st)==="end"){pos=st+6;continue}
  var start=st+6;
  if(raw[start]==="\r")start++;if(raw[start]==="\n")start++;
  else if(!/[\r\n]/.test(raw[st+6]||"")){pos=st+6;continue}
  var end=raw.indexOf("endstream",start);if(end<0)break;pos=end+9;
  var before=raw.slice(Math.max(0,st-1400),st);
  var heads=[...before.matchAll(/(\d+)\s+\d+\s+obj\b/g)];
  var obj=heads.length?+heads[heads.length-1][1]:0;
  var dict=heads.length?before.slice(heads[heads.length-1].index):before.slice(-400);
  var data=u8.subarray(start,end);
  while(data.length&&(data[data.length-1]===10||data[data.length-1]===13))data=data.subarray(0,-1);
  if(typeof window!=="undefined"&&window.skPdfSay)skPdfSay(streams.length+1);
  if(/FlateDecode/.test(dict)){var inf=await tryInflate(data);if(inf)streams.push({obj:obj,dict:dict,text:bytesToLatin1(inf)})}
  else if(!/DCTDecode|JPXDecode|CCITTFax|JBIG2/.test(dict))streams.push({obj:obj,dict:dict,text:bytesToLatin1(data)})}
 var streamByObj={};streams.forEach(function(s){if(s.obj)streamByObj[s.obj]=s});
 /* كل الكائنات: الظاهرة، ثم المضغوطة داخل ObjStm حيث تسكن الخطوط عادة */
 var objs={},m,re=/(\d+)\s+\d+\s+obj\b/g;
 while(m=re.exec(raw)){
  var from=m.index+m[0].length;
  var cut=raw.indexOf("endobj",from),stm=raw.indexOf("\nstream",from);
  if(cut<0)cut=Math.min(raw.length,from+8000);
  if(stm>=0&&stm<cut)cut=stm;
  objs[+m[1]]=raw.slice(from,Math.min(cut,from+30000))}
 streams.forEach(function(s){
  if(!/\/ObjStm/.test(s.dict||""))return;
  var N=+((/\/N\s+(\d+)/.exec(s.dict)||[])[1]||0),F=+((/\/First\s+(\d+)/.exec(s.dict)||[])[1]||0);
  if(!N||!F)return;
  var head=s.text.slice(0,F).trim().split(/\s+/).map(Number);
  for(var k=0;k<N;k++){
   var num=head[k*2],off=F+head[k*2+1];
   var upto=k+1<N?F+head[k*2+3]:s.text.length;
   if(num&&objs[num]==null)objs[num]=s.text.slice(off,upto)}});
 var cmapByObj={};
 streams.forEach(function(s){if(s.text.indexOf("beginbf")>=0){var c=parseCmap(s.text);if(c)cmapByObj[s.obj]=c}});
 var fontCache={};
 function fontOf(num){
  if(fontCache[num])return fontCache[num];
  var d=objs[num]||"";
  var tu=pdfRef(d,"ToUnicode");
  var widths=pdfFontWidths(d,objs);
  var base=((/\/BaseFont\s*\/([^\s\/\[\]<>]+)/.exec(d)||[])[1]||"");
  var f={cmap:tu?cmapByObj[tu]||null:null,widths:widths.w,dw:widths.dw,
   bold:/bold|black|heavy|semibold/i.test(base),
   twoByte:/\/Type0|\/CIDFont/.test(d)||!!pdfRef(d,"DescendantFonts")};
  fontCache[num]=f;return f}
 function resourcesOf(dict,inherited){
  var res=dict,rr=pdfRef(dict,"Resources");
  if(rr&&objs[rr])res=objs[rr];
  else{var sub=pdfSubDict(dict,"Resources");if(sub)res=sub}
  var fontDict=pdfSubDict(res,"Font");
  var fr=pdfRef(res,"Font");if(!fontDict&&fr)fontDict=objs[fr]||"";
  var xoDict=pdfSubDict(res,"XObject");
  var xr=pdfRef(res,"XObject");if(!xoDict&&xr)xoDict=objs[xr]||"";
  var fonts={},xos=pdfNameRefs(xoDict);
  var named=pdfNameRefs(fontDict);
  Object.keys(named).forEach(function(k){fonts[k]=fontOf(named[k])});
  if(inherited){
   Object.keys(inherited.fonts).forEach(function(k){if(!fonts[k])fonts[k]=inherited.fonts[k]});
   Object.keys(inherited.xos).forEach(function(k){if(!xos[k])xos[k]=inherited.xos[k]})}
  return {fonts:fonts,xos:xos}}
 function runsOfStream(s,res,ctm,depth){
  var saved=s;
  var out=pdfContentRuns(saved,res.fonts,res.xos,depth,function(num,curCtm,d){
   var form=streamByObj[num];
   if(!form||!/\/Form/.test(form.dict||"")&&form.text.indexOf("BT")<0)return null;
   var fres=resourcesOf(form.dict||"",res);
   var mm=/\/Matrix\s*\[([^\]]+)\]/.exec(form.dict||"");
   var mat=mm?mm[1].trim().split(/\s+/).map(Number):[1,0,0,1,0,0];
   if(mat.length!==6)mat=[1,0,0,1,0,0];
   var inner=runsOfStream(form.text,fres,null,d);
   var full=pdfMatMul(mat,curCtm);
   inner.forEach(function(r){
    var x=r.x*full[0]+r.y*full[2]+full[4],y=r.x*full[1]+r.y*full[3]+full[5];
    r.x=x;r.y=y;r.size*=Math.hypot(full[0],full[1])||1;r.w*=Math.hypot(full[0],full[1])||1});
   return inner});
  return out}
 /* الصفحات بترتيب شجرة الصفحات، وخطوط كل صفحة من مواردها */
 var pages=[];
 (function walkPages(){
  var roots=Object.keys(objs).filter(function(k){return /\/Type\s*\/Pages\b/.test(objs[k])});
  var root=roots.sort(function(a,b){
   return ((/\/Count\s+(\d+)/.exec(objs[b])||[])[1]||0)-((/\/Count\s+(\d+)/.exec(objs[a])||[])[1]||0)})[0];
  var seen={};
  function walk(num,inh,depth){
   if(!num||seen[num]||depth>12)return;seen[num]=1;
   var d=objs[num]||"";
   var res=resourcesOf(d,inh);
   if(/\/Type\s*\/Page\b/.test(d)&&!/\/Type\s*\/Pages\b/.test(d)){
    var mb=/\/MediaBox\s*\[([^\]]+)\]/.exec(d);
    pages.push({dict:d,res:res,box:mb?mb[1].trim().split(/\s+/).map(Number):null});
    return}
   var kids=/\/Kids\s*\[([\s\S]*?)\]/.exec(d);
   if(kids)pdfRefs(kids[1]).forEach(function(k){walk(k,res,depth+1)})}
  if(root)walk(+root,null,0);
  if(!pages.length)Object.keys(objs).forEach(function(k){
   if(/\/Type\s*\/Page\b/.test(objs[k])&&!/\/Type\s*\/Pages\b/.test(objs[k]))
    pages.push({dict:objs[k],res:resourcesOf(objs[k],null),box:null})});
 })();
 var pageLines=[];
 if(pages.length){
  pages.forEach(function(pg){
   var contents=[];
   var cm=/\/Contents\s*\[([\s\S]*?)\]/.exec(pg.dict);
   if(cm)contents=pdfRefs(cm[1]);
   else{var one=pdfRef(pg.dict,"Contents");if(one)contents=[one]}
   var runs=[];
   contents.forEach(function(num){
    var s=streamByObj[num];
    if(s)runs=runs.concat(runsOfStream(s.text,pg.res,null,0))});
   pageLines.push({lines:pdfPageLines(runs),box:pg.box})});
 }
 if(!pageLines.some(function(p){return p.lines.length})){
  /* ملف بلا شجرة صفحات مفهومة: كل تيار محتوى، بخطوط الوثيقة كلها */
  var allFonts={},fallback=null;
  Object.keys(objs).forEach(function(k){
   if(/\/ToUnicode/.test(objs[k])){var f=fontOf(+k);if(f.cmap&&!fallback)fallback=f}});
  Object.keys(objs).forEach(function(k){
   var named=pdfNameRefs(pdfSubDict(objs[k],"Font"));
   Object.keys(named).forEach(function(nm){if(!allFonts[nm])allFonts[nm]=fontOf(named[nm])})});
  if(fallback&&!Object.keys(allFonts).length)allFonts={F1:fallback,TT1:fallback,F0:fallback};
  pageLines=[];
  streams.forEach(function(s){
   if(s.text.indexOf("BT")<0||(s.text.indexOf("Tj")<0&&s.text.indexOf("TJ")<0))return;
   if(/\/ObjStm|\/ToUnicode|beginbf/.test((s.dict||"")+s.text.slice(0,60)))return;
   var runs=pdfContentRuns(s.text,allFonts,{},3,null);
   var lines=pdfPageLines(runs);
   if(lines.length)pageLines.push({lines:lines,box:null})});
 }
 /* حجم متن الوثيقة: به تُعرف العناوين من كبر خطها */
 var sizeWeight={};
 pageLines.forEach(function(p){p.lines.forEach(function(l){
  var k=Math.round(l.size*2)/2;sizeWeight[k]=(sizeWeight[k]||0)+l.text.length})});
 var bodySize=12,bestW=0;
 Object.keys(sizeWeight).forEach(function(k){if(sizeWeight[k]>bestW){bestW=sizeWeight[k];bodySize=+k}});
 /* الترويسة المكررة في كل صفحة وأرقام الصفحات ليستا من الدرس */
 var seenLine={};
 pageLines.forEach(function(p){
  var here={};
  p.lines.forEach(function(l){
   if(l.text.length<=90&&!here[l.text]){here[l.text]=1;seenLine[l.text]=(seenLine[l.text]||0)+1}})});
 var repeatAt=Math.max(3,Math.ceil(pageLines.length*.35));
 var blocks=[];
 pageLines.forEach(function(p,pi){
  var lines=p.lines.filter(function(l,li){
   if(/^[-\u2013\u2014(]?\s*[0-9\u0660-\u0669]{1,5}\s*[-\u2013\u2014)]?$/.test(l.text))return !1;
   if(pageLines.length>=4&&seenLine[l.text]>=repeatAt&&l.text.length<=65&&
      l.text.split(/\s+/).length<=9&&(li<=1||li>=p.lines.length-2))return !1;
   return !0});
  if(!lines.length)return;
  var gaps=[];
  for(var i=1;i<lines.length;i++){var g=lines[i-1].y-lines[i].y;if(g>2&&g<bodySize*4)gaps.push(g)}
  gaps.sort(function(a,b){return a-b});
  var medGap=gaps.length?gaps[Math.floor(gaps.length/2)]:bodySize*1.4;
  var maxW=Math.max.apply(null,lines.map(function(l){return l.x1-l.x0}).concat([1]));
  var cur=null;
  function flush(){if(cur&&cur.text.trim())blocks.push(cur);cur=null}
  lines.forEach(function(l,li){
   var words=l.text.split(/\s+/).filter(Boolean).length;
   var heading=words<=14&&l.text.length<=110&&
     (l.size>=bodySize*1.16||(l.bold&&l.size>=bodySize*1.02&&words<=9&&!/[.!؟?،؛]$/.test(l.text)));
   if(heading){flush();blocks.push({text:"## "+l.text.replace(/^#+\s*/,""),heading:!0});return}
   var gapBefore=li?lines[li-1].y-l.y:1e9;
   if(words<=12&&(l.x1-l.x0)<maxW*.62&&!/[،؛]$/.test(l.text)&&
      (li===0||gapBefore>medGap*1.18+1)){flush();blocks.push({text:l.text});return}
   var prev=li?lines[li-1]:null;
   var gap=prev?prev.y-l.y:0;
   var listItem=/^([\u2022\u00B7\u25AA*-]|[0-9\u0660-\u0669]+[.)\-])\s+\S/.test(l.text);
   var prevShort=prev&&(prev.x1-prev.x0)<maxW*.58;
   var indented=prev&&Math.abs(l.x1-Math.max.apply(null,lines.map(function(x){return x.x1})))>bodySize*1.4&&
     /[\u0600-\u06FF]/.test(l.text);
   if(!cur||listItem||gap>medGap*1.22+2||(prevShort&&/[.!؟?:»\"]$/.test(prev.text))||(indented&&prevShort)){
    flush();cur={text:l.text}}
   else{
    if(/[A-Za-z]-$/.test(cur.text)&&/^[a-z]/.test(l.text))cur.text=cur.text.slice(0,-1)+l.text;
    else cur.text+=" "+l.text}
  });
  flush();
  if(pi<pageLines.length-1&&blocks.length)blocks[blocks.length-1].pageEnd=!0;
 });
 /* فقرة انكسرت عند حد الصفحة تُلحم من جديد */
 var merged=[];
 blocks.forEach(function(b){
  var last=merged[merged.length-1];
  if(last&&last.pageEnd&&!last.heading&&!b.heading&&
     !/[.!؟?:»\"]$/.test(last.text)&&!/^([\u2022*-]|[0-9]+[.)])\s/.test(b.text)){
   last.text+=" "+b.text;last.pageEnd=b.pageEnd}
  else merged.push(b)});
 return merged.map(function(b){return b.text}).join("\n\n")}
async function unzip(buf){var u8=new Uint8Array(buf),dv=new DataView(buf),files={},eocd=-1;for(var i=u8.length-22;i>=0&&i>u8.length-66000;i--)if(dv.getUint32(i,!0)===101010256){eocd=i;break}if(eocd<0)throw Error("zip");var count=dv.getUint16(eocd+10,!0),p=dv.getUint32(eocd+16,!0);for(var k=0;k<count;k++){if(dv.getUint32(p,!0)!==33639248)break;var method=dv.getUint16(p+10,!0),csize=dv.getUint32(p+20,!0),nlen=dv.getUint16(p+28,!0),elen=dv.getUint16(p+30,!0),clen=dv.getUint16(p+32,!0),lho=dv.getUint32(p+42,!0),name=new TextDecoder().decode(u8.subarray(p+46,p+46+nlen));p+=46+nlen+elen+clen;if(!/\.xml$/.test(name))continue;var ln=dv.getUint16(lho+26,!0),le=dv.getUint16(lho+28,!0),data=u8.subarray(lho+30+ln+le,lho+30+ln+le+csize);try{files[name]=new TextDecoder().decode(method===8?await inflate(data,"deflate-raw"):data)}catch(e){}}return files}function xmlText(xml,paraTags){var s=xml.replace(new RegExp("</("+paraTags+")>","g"),`
`).replace(/<(w:tab|a:br)[^>]*\/?>/g," ").replace(/<[^>]+>/g,"");s=s.replace(/&#x([0-9a-fA-F]+);/g,function(m,h){return String.fromCodePoint(parseInt(h,16))}).replace(/&#(\d+);/g,function(m,n){return String.fromCodePoint(+n)}).replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,"&");return s.replace(/[ \t]{2,}/g," ").replace(/\n{3,}/g,`

`).trim()}async function extractOffice(buf,ext){var files=await unzip(buf);if(ext==="docx"){var doc=files["word/document.xml"]||"",extra=Object.keys(files).filter(function(n){return/word\/(header|footer|footnotes)/.test(n)}).map(function(n){return xmlText(files[n],"w:p")}).join(`
`);return(xmlText(doc,"w:p")+`

`+extra).trim()}var slides=Object.keys(files).filter(function(n){return/ppt\/slides\/slide\d+\.xml$/.test(n)}).sort(function(a,b){return parseInt(a.match(/(\d+)\.xml$/)[1])-parseInt(b.match(/(\d+)\.xml$/)[1])}),notes={};Object.keys(files).forEach(function(n){var m=n.match(/notesSlide(\d+)\.xml$/);if(m)notes[m[1]]=xmlText(files[n],"a:p")});return slides.map(function(n,i){var t=xmlText(files[n],"a:p"),note=notes[String(i+1)];return L("شريحة ","Slide ")+(i+1)+`
`+t+(note?`
`+note:"")}).join(`

`)}function extractSubs(text){return text.replace(/\r/g,"").split(/\n{2,}/).map(function(block){return block.split(`
`).filter(function(line){return line.trim()&&!/^\d+$/.test(line.trim())&&!/-->/.test(line)&&!/^WEBVTT/.test(line)&&!/^(NOTE|STYLE|REGION)/.test(line)}).join(" ").replace(/<[^>]+>/g,"").trim()}).filter(Boolean).join(" ").replace(/\s{2,}/g," ")}function extractRTF(text){return text.replace(/\\u(-?\d+)\??/g,function(m,n){return String.fromCharCode(+n<0?+n+65536:+n)}).replace(/\\'(..)/g,function(m,h){return String.fromCharCode(parseInt(h,16))}).replace(/\\par[d]?\b/g,`
`).replace(/\{\\\*[^}]*\}/g,"").replace(/\\[a-zA-Z]+-?\d* ?/g,"").replace(/[{}]/g,"").replace(/\n{3,}/g,`

`).trim()}function cleanText(t){return String(t||"").replace(/[\u0000\u0640\u200E\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g,"").replace(/\r\n?/g,`
`).replace(/[ \t]+/g," ").replace(/ ?\n ?/g,`
`).replace(/\n{3,}/g,`

`).trim()}var STOP={};("في من إلى الى على أن ان إن ما لا لم لن هو هي هم نحن أنا أنت هذا هذه ذلك تلك التي الذي الذين كان كانت يكون تكون "+"مع عن عند بعد قبل بين غير كل أي اي أيضا أيضاً قد لقد ثم أو او أم بل لكن حتى إذا اذا لو كي لكي لأن لان حيث "+"كما كذلك يتم تم تكون فيه فيها منه منها به بها له لها عليه عليها إليه اليها التي الذى ذو ذات نفسه نفسها "+"أكثر أقل جداً جدا فقط دون سوى نحو لدى ضمن عبر خلال أثناء وفق حسب مثل أما اما إما ولو فلما "+"عندما حينما حيثما لذلك هكذا كذلك يمكن يستطيع تستطيع يجب ينبغي يعمل تعمل يحدث تحدث يوجد توجد يصبح تصبح يجعل تجعل يقوم تقوم يأتي تأتي يحتاج تحتاج يريد يعرف تعرف يجد يأخذ يعطي يضع يبقى تبقى يظل أبداً دائماً غالباً أحياناً عادة فعلاً حقاً تماماً بعدها قبلها عندها كثيراً قليلاً واحداً واحدة اثنين أولاً ثانياً أخيراً نفسه ذاته بعض بعضها بعضهم أحد إحدى شيء شيئاً أشياء طريقة بشكل بصورة دون غير لدى بينهما فيهما عليهما "+"the a an and or but if then than that this these those there here which who whom whose what when where why how is are was were be been being am do does did done have has had having will would can could should may might must of in on at to for with by from as into over under between through during before after above below up down out off it its they them their he she his her we our you your i me my not no yes so such also more most other some any each all both few many much own same too very just only than about because while although however therefore thus hence").split(/\s+/).forEach(function(w){STOP[w]=1});
/* حشو اللهجات في تفريغ المحاضرات، حتى لا يصير «اللي» عنوان جزء أو مفهوماً */
("اللي الي يعني كده كدا ده دي دول احنا انت انتوا انتو عشان علشان بس اه ايوه طب طيب خلاص برده برضو كمان اوي بصراحه اسمها اسمه حاجه بتاع بتاعه بتاعها عايز عاوز مش ولا زي اهو اهي يبقى بقى والله بالله الله جماعه يا فكره مره كدهو دلوقتي دلوقت حالا لسا لسه هتلاقي تلاقي عارف عارفين شايف بص ركز ركزوا تمام ماشي صح غلط اها امم يعنيي مثلا مثلاً كداا ايه ايش ليه ليهه ازاي ازااي كام فين امتى متى هين هنا هناك كتير كتيرا شويه شوية حبتين").split(/\s+/).forEach(function(w){STOP[w]=1});function wordsOf(text){return String(text).match(/[\u0600-\u06FF][\u0600-\u06FF\u0640-]*|[A-Za-z][A-Za-z'\-]*/g)||[]}function normWord(w){return w.toLowerCase().replace(/[\u064B-\u0652\u0640]/g,"").replace(/^[وفبكل]?(ال)/,"$1").replace(/(ها|هم|هن|نا|كم|كن|ه|ي)$/,function(m,p,off,s){return s.length>5?"":m})}function isContent(w){var n=normWord(w);return w.length>=3&&!STOP[w.toLowerCase()]&&!STOP[n]&&!/^\d+$/.test(w)}function splitSentences(text){var out=[];
 String(text).split(/\n+/).forEach(function(block){
  block=block.trim().replace(/^#{1,4}\s*/,"");if(!block)return;
  var safe=block.replace(/(\d)\.(\d)/g,"$1\u0001$2").replace(/\b(د|م|ص|ج|ط|Mr|Dr|Fig|No|vs)\./g,"$1\u0001");
  var parts=safe.match(/[^.!؟?؛…]+(?:[.!؟?؛…]+["»)\]]*)?/g)||[safe];
  parts.forEach(function(p){
   p=p.replace(/\u0001/g,".").trim();if(!p)return;
   if(wordsOf(p).length>=4&&p.length>=16)out.push(p);
   else if(p.length>=6&&out.length&&out[out.length-1].length<90)out[out.length-1]+=" "+p})});
 /* تفريغ يوتيوب العربي يأتي بلا علامات ترقيم تقريباً، فالمقطع العملاق
    ينقسم جملاً على قدر القراءة بدل أن يبقى «جملة» من ألف كلمة */
 var final=[];
 out.forEach(function(sn){
  var ws=sn.split(/\s+/);
  if(ws.length<=60){final.push(sn);return}
  for(var i=0;i<ws.length;i+=30){
   var chunk=ws.slice(i,i+30).join(" ");
   if(wordsOf(chunk).length>=4)final.push(chunk);
   else if(final.length)final[final.length-1]+=" "+chunk}});
 return final}
function looksLikeHeading(line){line=line.trim();
 if(!line||line.length>115||wordsOf(line).length>14)return !1;
 if(/^#{1,4}\s+\S/.test(line))return !0;
 if(/^[:\-–\s]*(الفصل|الباب|الدرس|المحاضرة|الوحدة|الموضوع|المبحث|القسم|الجزء|المرحلة|الخطوة|شريحة|مقدمة|المقدمة|خاتمة|الخاتمة|الخلاصة|الملخص|المراجع|التمهيد|chapter|lesson|lecture|unit|slide|section|part|introduction|conclusion|summary|references|abstract)\b/i.test(line))return !0;
 if(/^([0-9\u0660-\u0669]+(\.[0-9]+)*[.)\-]|[\u0627-\u064A][.)])\s+\S/.test(line)&&!/[.!؟?،؛]$/.test(line)&&wordsOf(line).length<=12)return !0;
 if(/[:：]$/.test(line)&&wordsOf(line).length<=8)return !0;
 /* سطر قصير وحده بلا أي علامة جملة: عنوان في النص الملصوق غالباً.
    في الـPDF العناوين الحقيقية تصل موسومة بـ## من كبر خطها، فلا حاجة لتخمين واسع
    كان يحوّل كل سطر حوار أو شطر سطر إلى «قسم». */
 if(wordsOf(line).length<=7&&line.length>=4&&line.length<=75&&
    !/[.!؟?،؛:»«"]/.test(line)&&!/^([\u2022*-]|قال|قالت|قلت|كان|كانت|هو|هي|في|من|إلى|على|أن|إن|ما|لا|لم|ثم|و)/.test(line))return !0;
 return !1}
function skSectionTitle(t){return String(t||"").replace(/^#{1,4}\s*/,"").replace(/^[:：\-–\s]+/,"").replace(/[:：]$/,"").trim()}
function analyse(text,title){text=cleanText(text);
 var blocks=text.split(/\n+/).map(function(x){return x.trim()}).filter(Boolean);
 var total=wordsOf(text).length,raw=[],cur=null;
 blocks.forEach(function(b){
  if(looksLikeHeading(b)){
   if(cur&&!cur.paras.length){cur.title=skSectionTitle(b);return}
   cur={title:skSectionTitle(b),paras:[]};raw.push(cur);return}
  if(!cur){cur={title:title||L("الدرس","The lesson"),paras:[]};raw.push(cur)}
  cur.paras.push(b)});
 raw=raw.filter(function(s){return wordsOf(s.paras.join(" ")).length>=5});
 if(!raw.length)raw=[{title:title||L("الدرس","The lesson"),paras:[text]}];
 /* فصول حقيقية مهما طال الملف: الأقسام القصيرة تُلحم بجارتها، والطويلة جداً
    تنقسم أجزاءً مرقمة، فلا كتابٌ من 3143 قسماً ولا قسمٌ واحد من مئتي صفحة. */
 var minWords=clamp(Math.round(total/36),65,950);
 var maxWords=Math.max(clamp(Math.round(total/8),650,1700),Math.round(minWords*1.7));
 function wOf(s){return wordsOf(s.paras.join(" ")).length}
 var sections=[];
 raw.forEach(function(s){
  var last=sections[sections.length-1];
  if(last&&wOf(s)<minWords&&wOf(last)+wOf(s)<=maxWords*1.3){
   last.paras=last.paras.concat(s.paras);return}
  sections.push({title:s.title,paras:s.paras.slice()})});
 if(sections.length>1&&wOf(sections[0])<minWords*.65){
  sections[1].paras=sections[0].paras.concat(sections[1].paras);sections.shift()}
 if(sections.length>40){
  var target=total/36,grouped=[],g=null;
  sections.forEach(function(s){
   if(!g||(wOf(g)>=target&&grouped.length<39)){g={title:s.title,paras:s.paras.slice()};grouped.push(g)}
   else g.paras=g.paras.concat(s.paras)});
  sections=grouped}
 var split=[];
 sections.forEach(function(s){
  if(wOf(s)<=maxWords*1.3){split.push(s);return}
  var parts=[],part=[],count=0;
  s.paras.forEach(function(p){
   var w=wordsOf(p).length;
   if(w>maxWords){ /* فقرة واحدة عملاقة: تُقسم بجملها */
    var sents=splitSentences(p),buf=[],bw=0;
    sents.forEach(function(sn){
     if(bw&&bw+wordsOf(sn).length>maxWords*.7){parts.push(buf.join(" "));buf=[];bw=0}
     buf.push(sn);bw+=wordsOf(sn).length});
    if(buf.length)parts.push(buf.join(" "));return}
   if(count&&count+w>maxWords){parts.push(part);part=[];count=0}
   part.push(p);count+=w});
  if(part.length)parts.push(part);
  parts=parts.map(function(x){return Array.isArray(x)?x:[x]});
  if(parts.length>1&&wordsOf(parts[parts.length-1].join(" ")).length<minWords*.5){
   parts[parts.length-2]=parts[parts.length-2].concat(parts.pop())}
  parts.forEach(function(ps,i){
   var t=s.title+(parts.length>1?" — "+(i+1):"");
   if(parts.length>1&&s.title.length>50){
    var fr={},dp={};
    wordsOf(ps.join(" ")).forEach(function(w){if(!isContent(w)||w.length<4)return;
     var k=normWord(w);fr[k]=(fr[k]||0)+1;if(!dp[k])dp[k]=w});
    var top=Object.keys(fr).sort(function(a,b){return fr[b]-fr[a]}).slice(0,2).map(function(k){return dp[k]});
    t=L("الجزء ","Part ")+(i+1)+(top.length?": "+top.join(L(" و"," and ")):"")}
   split.push({title:t,paras:ps})})});
 sections=split.map(function(s){
  return {title:s.title||(title||L("الدرس","The lesson")),body:s.paras.join("\n")}});
 if(!sections.length)sections=[{title:title||L("الدرس","The lesson"),body:text}];
 var freq={},display={};wordsOf(text).forEach(function(w){if(!isContent(w))return;var n=normWord(w);freq[n]=(freq[n]||0)+1;if(!display[n]||w.length>display[n].length)display[n]=w});var sentences=[];sections.forEach(function(s,si){s.sentences=splitSentences(s.body);s.sentences.forEach(function(t,k){sentences.push({text:t,section:si,order:sentences.length})})});sentences.forEach(function(sn){var ws=wordsOf(sn.text).filter(isContent),score=0,seen={};ws.forEach(function(w){var n=normWord(w);if(!seen[n]){seen[n]=1;score+=Math.log(1+(freq[n]||0))}});sn.score=ws.length?score/Math.sqrt(ws.length):0;if(/(يُعرَّف|يعرف|تعريف|هو|هي|يقصد|تعني|means|is defined|refers to|is a|is the)/.test(sn.text))sn.score*=1.25;if(/(مهم|أساسي|يجب|نتيجة|لذلك|الخلاصة|important|therefore|must|key|result)/i.test(sn.text))sn.score*=1.2;if(sn.text.length>340)sn.score*=0.8});var bigram={};sections.forEach(function(s){var ws=wordsOf(s.body);for(var i=0;i<ws.length-1;i++){if(!isContent(ws[i])||!isContent(ws[i+1]))continue;var key=normWord(ws[i])+" "+normWord(ws[i+1]);if(!bigram[key])bigram[key]={n:0,label:ws[i]+" "+ws[i+1]};bigram[key].n++}});var phrases=Object.keys(bigram).map(function(k){return bigram[k]}).filter(function(p){return p.n>=2}).sort(function(a,b){return b.n-a.n}).slice(0,14).map(function(p){return p.label}),singles=Object.keys(freq).sort(function(a,b){return freq[b]-freq[a]}).slice(0,40).map(function(n){return display[n]}),terms=[],seenT={};phrases.concat(singles).forEach(function(t){var k=normWord(t);if(seenT[k])return;if(terms.some(function(x){return x.indexOf(t)>=0&&x!==t}))return;seenT[k]=1;terms.push(t)});terms=terms.slice(0,26);function sentenceFor(term){var low=term.toLowerCase(),best=null;sentences.forEach(function(sn){if(sn.text.toLowerCase().indexOf(low)<0)return;var bonus=/(هو|هي|يعني|تعني|يقصد|يُقصد|تعريف|is|means|refers)/.test(sn.text)?2:0,sc=sn.score+bonus;if(!best||sc>best.sc)best={sn,sc}});return best?best.sn:null}var concepts=terms.map(function(t){var sn=sentenceFor(t);return sn?{term:t,text:sn.text,section:sn.section}:null}).filter(Boolean);sections.forEach(function(s,si){var mine=sentences.filter(function(x){return x.section===si});s.key=mine.slice().sort(function(a,b){return b.score-a.score}).slice(0,clamp(Math.ceil(mine.length/4),2,8)).sort(function(a,b){return a.order-b.order});s.terms=concepts.filter(function(c){return c.section===si}).slice(0,8);s.words=wordsOf(s.body).length});return{title,text,sections,sentences,concepts,terms,freq,words:wordsOf(text).length,readMin:Math.max(1,Math.round(wordsOf(text).length/150)),summary:sections.map(function(s){return{title:s.title,lines:s.key.map(function(k){return k.text})}})}}function activeDoc(){return S.docs.filter(function(d){return d.id===S.activeId})[0]||null}function setActive(id){S.activeId=id;var d=activeDoc();S.A=d&&d.text?analyse(d.text,d.title):null;S.section=0;S.doneSections={};renderLibrary();renderLesson();renderQuizStart();renderGame();renderSuggest();renderLabMatch()}var AI={key:"",model:"gemini-2.5-flash",custom:"",verified:!1,provider:"gemini"};try{savedAI=JSON.parse(localStorage.getItem("sikandar-ai")||"null");if(savedAI)AI={key:savedAI.key||"",model:savedAI.model||"gemini-2.5-flash",custom:savedAI.custom||"",verified:!!savedAI.verified,provider:savedAI.provider||"gemini"}}catch(e){}function aiModelName(){return AI.model==="custom"?AI.custom||"gemini-2.5-flash":AI.model}function aiProxyUrl(){return String(AI_PROXY_URL||"").trim()}function aiProxyOn(){var u=aiProxyUrl();return/^https:\/\/[^\s]+$/i.test(u)||/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/\S*)?$/i.test(u)}function personalAiOn(){return!!AI.key}function aiOn(){return aiProxyOn()||personalAiOn()}function mediaAiOn(){return!!AI.key&&AI.provider==="gemini"}var AI_LAST_SOURCE="";function aiSourceName(){if(AI_LAST_SOURCE==="proxy"||!AI_LAST_SOURCE&&aiProxyOn())return L("نموذج سكندر المشترك","Sikandar's shared model");return L("النموذج ","the model ")+(AI_LAST_SOURCE||aiModelName())}function saveAI(){try{localStorage.setItem("sikandar-ai",JSON.stringify(AI))}catch(e){}paintAI()}function paintAI(){var n=$("engineNote");if(n)n.textContent=L("اسأل فقط، وكل شيء يعمل تلقائياً من داخل المنصة: أجيبك من مادتك على جهازك فوراً، ثم أوسّع الجواب إن ردّ النموذج بسرعة. بلا حساب وبلا أي إعداد منك.","Just ask. Everything works automatically inside the platform: an instant answer from your material first, then a fuller one if the model replies quickly. No account, no setup.")}function renderSharedAI(){}function aiSystem(){return"أنت سكندر، رفيق تعليمي ودود وصبور يشرح للطلاب في كل العالم. "+(lang==="en"?"Answer in English. ":"أجب بالعربية الفصحى المبسطة القريبة من الطالب، ولا تتكلف. ")+"التزم بالمادة التي يعطيك الطالب ولا تضف حقائق من خارجها إلا إذا طلب صراحة، وإن أضفت فنبّه أنه من خارج منهجه. "+"اشرح بعمق ولا تختصر اختصاراً يضيع المعنى: الفكرة أولاً، ثم التفاصيل، ثم مثال من الحياة، ثم ما ينتبه له الطالب في الاختبار. "+"استخدم عناوين قصيرة ونقاطاً عند الحاجة، وبلا مقدمات طويلة ولا كلام عن نفسك."}function skRace(p,ms){return Promise.race([p,new Promise(function(_,rej){setTimeout(function(){rej(Error(L("النموذج لم يرد خلال "+Math.round(ms/1000)+" ثانية، فأبقيت لك نتيجة جهازك الفورية بدل انتظارك","The model did not answer within "+Math.round(ms/1000)+"s, so your instant on-device result stays"))) },ms)})])}function skWorking(msg){return '<div class="sk-working" role="status"><span class="sk-spin" aria-hidden="true"></span><span>'+esc(msg)+'</span><i></i></div>'}async function proxyAI(prompt,opts){var full=aiSystem()+`

`+prompt;if(opts.json)full+=`

مهم جداً: أعد JSON صالحاً فقط، بلا Markdown وبلا أي كلام قبله أو بعده.`;var res;try{res=await fetch(aiProxyUrl(),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({prompt:full})})}catch(e){throw Error(L("النموذج لم يرد، فنتيجة جهازك هي المعتمدة.","I could not reach the platform's proxy. The connection may have dropped, the proxy may not be deployed, or its CORS may not allow this domain."))}var data=await res.json().catch(function(){return{}});if(!res.ok){var msg=typeof data.error==="string"?data.error:data.error&&data.error.message||data.message||"";throw Error(msg||"HTTP "+res.status)}var text=typeof data.text==="string"?data.text.trim():"";if(!text)throw Error(L("النموذج رجع بجواب فارغ.","The platform's proxy returned an empty answer, or not in the agreed {text} shape."));AI_LAST_SOURCE="proxy";return text}async function groqCall(prompt,opts){if(opts.parts&&opts.parts.length)throw Error(L("هذه الميزة تحتاج Gemini، لأنه وحده يشاهد الفيديو ويسمع التسجيل. Groq يشرح النصوص ويلخصها ويكتب الاختبارات.","This feature needs Gemini, because only it can watch video and hear recordings. Groq explains and summarises text and writes tests."));var body={model:aiModelName(),messages:[{role:"system",content:aiSystem()},{role:"user",content:prompt}],temperature:opts.temp!=null?opts.temp:0.4,max_tokens:Math.min(opts.max||4096,8000)};if(opts.json)body.response_format={type:"json_object"};var res=await fetch("https://api.groq.com/openai/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+AI.key},body:JSON.stringify(body)}),data=await res.json().catch(function(){return{}});if(!res.ok)throw Error(data.error&&data.error.message||"HTTP "+res.status);var text=((((data.choices||[])[0]||{}).message||{}).content||"").trim();if(!text)throw Error(L("رجع النموذج بجواب فارغ","The model returned an empty answer"));AI.verified=!0;AI_LAST_SOURCE=aiModelName();saveAI();return text}async function personalAI(prompt,opts){opts=opts||{};if(!AI.key)throw Error(L("لا مفتاح شخصي محفوظ في هذا المتصفح","No personal key is saved in this browser"));if(AI.provider==="groq")return groqCall(prompt,opts);var url="https://generativelanguage.googleapis.com/v1beta/models/"+encodeURIComponent(aiModelName())+":generateContent",body={systemInstruction:{parts:[{text:aiSystem()}]},contents:[{role:"user",parts:(opts.parts||[]).concat([{text:prompt}])}],generationConfig:{temperature:opts.temp!=null?opts.temp:0.4,maxOutputTokens:opts.max||4096}};if(opts.json)body.generationConfig.responseMimeType="application/json";var res=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":AI.key},body:JSON.stringify(body)}),data=await res.json().catch(function(){return{}});if(!res.ok){var msg=data.error&&data.error.message||"HTTP "+res.status;throw Error(msg)}var parts=(((data.candidates||[])[0]||{}).content||{}).parts||[],text=parts.map(function(p){return p.text||""}).join("").trim();if(!text)throw Error(L("رجع النموذج بجواب فارغ","The model returned an empty answer"));AI.verified=!0;AI_LAST_SOURCE=aiModelName();saveAI();return text}async function gemini(prompt,opts){opts=opts||{};if(!opts._timed){opts._timed=1;return skRace(gemini(prompt,opts),opts.parts&&opts.parts.length?120000:15000)}var hasParts=!!(opts.parts&&opts.parts.length);if(!hasParts&&!opts.personalOnly&&aiProxyOn())try{return await proxyAI(prompt,opts)}catch(e){if(opts.proxyOnly||!AI.key)throw e}if(opts.proxyOnly)throw Error(L("النموذج غير متاح الآن.","The shared model is not switched on yet, because its proxy link has not been put into the platform."));return personalAI(prompt,opts)}function materialForAI(maxChars){if(!S.A)return"";var t=S.A.text,cap=maxChars||180000;return t.length<=cap?t:t.slice(0,cap)+`

[اقتُطع باقي النص لطوله — اطلب من الطالب تقسيم المادة إن احتاج الباقي]`}async function testSharedAI(){var note=$("aiProxyNote")||$("aiNote");if(!aiProxyOn()){note.textContent=L("لا رابط وسيط صالح في AI_PROXY_URL بعد، فلا شيء أختبره. ضع رابط Worker مرة واحدة وانشر الصفحة، ثم ارجع هنا.","There is no valid proxy link in AI_PROXY_URL yet, so there is nothing to test. Put the Worker link in once, publish the page, then come back here.");return}note.textContent=L("أختبر وسيط المنصة الآن… على نت ضعيف قد يأخذ ثواني.","Testing the platform's proxy now… on a weak connection it may take a few seconds.");try{var r=await gemini(L("قل جملة واحدة قصيرة ترحّب فيها بطالب بدأ للتو.","Say one short sentence welcoming a student who has just started."),{max:200,temp:0.7,proxyOnly:!0});note.textContent="✓ "+L("النموذج المشترك يعمل لكل زائر. يقول: ","The shared model works for every visitor. It says: ")+r}catch(e){note.textContent=L("لم ينجح اختبار الوسيط: ","The proxy test failed: ")+e.message+" — "+L("تأكد أن Worker منشور، وأن سرّ المفتاح مضبوط فيه، وأن CORS يسمح لهذا النطاق، وأنه يردّ بـ {text}. المحرك المدمج والمفتاح الشخصي لم يتأثرا.","Check the Worker is deployed, its key secret is set, its CORS allows this domain, and it replies with {text}. The built-in engine and any personal key are untouched.")}}async function testAI(){var note=$("aiNote");if(!AI.key){if(aiProxyOn()){note.textContent=L("ما تحتاج مفتاحاً شخصياً أصلاً، فالنموذج المشترك مفعّل للجميع. أختبره لك في الخانة فوق.","You do not need a personal key at all, because the shared model is on for everyone. I am testing it for you in the box above.");return testSharedAI()}note.textContent=L("الصق مفتاحك أولاً في الخانة فوق، أو انتظر تفعيل النموذج المشترك فلا تحتاج مفتاحاً.","Paste your key in the box above first, or wait for the shared model and you will need no key.");return}note.textContent=L("أختبر مفتاحك الشخصي مع "+aiModelName()+" …","Testing your personal key with "+aiModelName()+" …");try{var r=await gemini(L("قل جملة واحدة قصيرة ترحّب فيها بطالب بدأ للتو.","Say one short sentence welcoming a student who has just started."),{max:200,temp:0.7,personalOnly:!0});note.textContent="✓ "+L("مفتاحك الشخصي يعمل. النموذج يقول: ","Your personal key works. The model says: ")+r+(aiProxyOn()?L(" وسيبقى النموذج المشترك هو الافتراضي للنصوص، ومفتاحك للفيديو والتسجيلات وبديلاً إن تعذّر الوسيط."," The shared model stays the default for text, with your key for video and recordings and as a fallback if the proxy cannot be reached."):"");award(20,L("ربطت نموذجاً حقيقياً","You connected a real model"))}catch(e){AI.verified=!1;saveAI();note.textContent=L("لم ينجح الاتصال بمفتاحك: ","The connection with your key failed: ")+e.message+" — "+L("تأكد أن المفتاح منسوخ كاملاً، وأن النموذج متاح في حسابك، وأن عندك اتصالاً.","Check the key is copied in full, the model is available to your account, and you are online.")+" "+(aiProxyOn()?L("والنموذج المشترك يعمل للجميع كما هو، فلم يفتك شيء من الشرح.","The shared model keeps working for everyone meanwhile, so you have missed no explanations."):L("والمنصة تعمل الآن بمحركها المدمج كما هي.","The platform keeps working on its built-in engine meanwhile."))}paintAI()}function retrieve(question,n){if(!S.A)return[];var qw=wordsOf(question).filter(isContent).map(normWord);if(!qw.length)qw=wordsOf(question).map(normWord);return S.A.sentences.map(function(sn){var ws=wordsOf(sn.text).map(normWord),hits=0;qw.forEach(function(q){if(ws.indexOf(q)>=0)hits+=3;else if(ws.some(function(w){return w.length>3&&q.length>3&&(w.indexOf(q)>=0||q.indexOf(w)>=0)}))hits+=1.5});return{sn,sc:hits+sn.score*0.15}}).filter(function(x){return x.sc>1}).sort(function(a,b){return b.sc-a.sc}).slice(0,n||4).sort(function(a,b){return a.sn.order-b.sn.order}).map(function(x){return x.sn})}function addDoc(title,kind,text,extra){var d={id:uid++,title,kind,text:cleanText(text),notes:[]};if(extra)Object.keys(extra).forEach(function(k){d[k]=extra[k]});S.docs.push(d);return d}async function readFile(file){var name=file.name.replace(/\.[^.]+$/,""),ext=(file.name.split(".").pop()||"").toLowerCase();if(/^audio\//.test(file.type)||/^(mp3|m4a|wav|ogg|aac|opus)$/.test(ext))return addDoc(name,"audio","",{media:URL.createObjectURL(file),mediaType:"audio",file});if(/^video\//.test(file.type)||/^(mp4|webm|mov|mkv)$/.test(ext))return addDoc(name,"video","",{media:URL.createObjectURL(file),mediaType:"video",file});if(/^image\//.test(file.type))return addDoc(name,"image","",{media:URL.createObjectURL(file),mediaType:"image",file});if(ext==="pdf")return addDoc(name,"PDF",await extractPDF(await file.arrayBuffer()));if(ext==="docx"||ext==="pptx")return addDoc(name,ext.toUpperCase(),await extractOffice(await file.arrayBuffer(),ext));var text=await file.text();if(ext==="srt"||ext==="vtt")return addDoc(name,L("تفريغ فيديو","Video transcript"),extractSubs(text));if(ext==="rtf")return addDoc(name,"RTF",extractRTF(text));if(ext==="html"||ext==="htm"){var inert=new DOMParser().parseFromString(text,"text/html");inert.querySelectorAll("script,style,img,video,audio,iframe,object,embed,link").forEach(function(n){n.remove()});return addDoc(name,"HTML",inert.body?inert.body.textContent:"")}if(ext==="json")try{var j=JSON.parse(text);if(j&&j.sikandar){importProject(j);return null}}catch(e){}return addDoc(name,ext.toUpperCase()||L("نص","Text"),text)}async function handleFiles(list){var files=Array.prototype.slice.call(list||[]);if(!files.length)return;var status=$("uploadStatus"),added=[],failed=[];for(var i=0;i<files.length;i++){status.innerHTML=skWorking(L("أقرأ "+files[i].name+" على جهازك ("+(i+1)+" من "+files.length+")…","Reading "+files[i].name+" on your device ("+(i+1)+" of "+files.length+")…"));window.skPdfSay=function(n){status.innerHTML=skWorking(L("أقرأ "+files[i].name+": وصلت إلى الجزء "+n+" من الملف…","Reading "+files[i].name+": part "+n+" so far…"))};await new Promise(function(r){setTimeout(r,40)});try{var d=await readFile(files[i]);window.skPdfSay=null;if(!d)continue;if(!d.text&&!d.media){failed.push(files[i].name);S.docs=S.docs.filter(function(x){return x!==d})}else added.push(d)}catch(e){failed.push(files[i].name)}}var first=added.filter(function(d){return d.text})[0]||added[0];if(first)setActive(first.id);else renderLibrary();status.textContent=[added.length?L("أضفت "+added.length+" ملفاً، وكلها بقيت على جهازك.","Added "+added.length+" file(s), and all of them stayed on your device."):"",failed.length?L("لم أستطع قراءة نص من: "+failed.join("، ")+" — غالباً لأن الـPDF صور ممسوحة بلا طبقة نص. جرّب نسخة نصية، أو الصق النص، أو أمْلِه عليّ بصوتك.","I could not read text from: "+failed.join(", ")+" — usually because the PDF is scanned images with no text layer. Try a text copy, paste the text, or dictate it to me."):""].filter(Boolean).join(" ");if(added.length){award(15*added.length,L("مادة جديدة في مكتبتك","New material in your library"));show(first&&first.text?"lesson":"library")}}function emptyState(el,title,body){el.innerHTML='<div class="empty"><div class="big" aria-hidden="true">\uD83D\uDCDA</div><h3>'+esc(title)+"</h3><p>"+esc(body)+'</p><div class="row" style="justify-content:center"><button class="btn btn-teal" type="button" data-go="home">'+L("ارفع مادتي","Upload my material")+'</button><button class="btn btn-ghost" type="button" data-demo="1">'+L("جرّب درساً تجريبياً","Try a sample lesson")+"</button></div></div>";wireEmpty(el)}function wireEmpty(el){el.querySelectorAll("[data-go]").forEach(function(b){b.onclick=function(){show(b.getAttribute("data-go"));window.scrollTo(0,0)}});el.querySelectorAll("[data-demo]").forEach(function(b){b.onclick=loadDemo})}function renderLibrary(){var has=S.docs.length>0;$("libBody").hidden=!has;if(!has){emptyState($("libEmpty"),L("مكتبتك فارغة بعد","Your library is still empty"),L("ارفع محاضراتك أو كتابك أو تفريغ فيديو، وسأبني منها الدرس والملخص والاختبارات والألعاب.","Upload your lectures, your book, or a video transcript, and I will build the lesson, the summary, the tests and the games from it."));$("mediaPanel").innerHTML="";return}$("libEmpty").innerHTML="";var totalWords=S.docs.reduce(function(a,d){return a+wordsOf(d.text).length},0);$("libStats").innerHTML=[[S.docs.length,L("مادة مرفوعة","materials")],[num(totalWords),L("كلمة من منهجك","words of your syllabus")],[S.A?S.A.sections.length:0,L("قسم في المادة النشطة","sections in the active one")],[S.A?S.A.concepts.length:0,L("مفهوماً أساسياً","key concepts")]].map(function(s){return'<div class="stat"><b>'+s[0]+"</b><span>"+esc(s[1])+"</span></div>"}).join("");if($("libSearch"))$("libSearch").oninput=function(){renderLibrary()};var skQ=(($("libSearch")||{}).value||"").trim().toLowerCase(),skDocs=S.docs.filter(function(d){return!skQ||(d.title+" "+d.kind).toLowerCase().indexOf(skQ)>=0});$("docList").innerHTML=(skDocs.length?"":'<p class="hint">'+L("لا مادة بهذا الاسم في مكتبتك.","Nothing by that name in your library.")+"</p>")+skDocs.map(function(d){var w=wordsOf(d.text).length,meta=d.mediaType==="audio"?L("تسجيل صوتي — شغّله واكتب ملاحظاتك بالوقت، أو أملِ التفريغ بصوتك","Audio recording — play it and take timestamped notes, or dictate the transcript"):d.mediaType==="video"?L("فيديو — شغّله هنا واكتب ملاحظاتك بالوقت، أو ارفع ملف ترجمته","Video — play it here and take timestamped notes, or upload its subtitles"):d.mediaType==="image"?L("صورة — اكتب نصها أو أملِه بصوتك فأشرحه لك","Image — type or dictate its text and I will explain it"):num(w)+" "+L("كلمة","words")+" · "+L("قراءة","about")+" "+Math.max(1,Math.round(w/150))+" "+L("دقيقة","min");return'<article class="doc'+(d.id===S.activeId?" on":"")+'"><div class="book-cover"><span class="bk">'+esc(String(d.kind).toUpperCase())+'</span><span class="bi" aria-hidden="true">'+esc((d.title.trim()[0]||"س"))+'</span></div><span class="grow"><b>'+esc(d.title)+"</b><small>"+esc(meta)+"</small></span>"+(d.text?'<div class="doc-actions"><button class="btn btn-teal btn-sm" type="button" data-study="'+d.id+'">'+L("افتح في القارئ","Open in reader")+'</button><button class="btn btn-ghost btn-sm" type="button" data-quizdoc="'+d.id+'">'+L("اختبرني","Test me")+'</button><button class="btn btn-ghost btn-sm" type="button" data-labdoc="'+d.id+'">'+L("المختبر","Lab")+'</button><button class="btn btn-ghost btn-sm" type="button" data-del="'+d.id+'" aria-label="'+L("احذف","Remove")+'">✕</button></div>':'<div class="doc-actions"><button class="btn btn-ghost btn-sm" type="button" data-del="'+d.id+'">✕</button></div>')+"</article>"}).join("");$("docList").querySelectorAll("[data-study]").forEach(function(b){b.onclick=function(){setActive(+b.getAttribute("data-study"));show("lesson")}});$("docList").querySelectorAll("[data-quizdoc]").forEach(function(b){b.onclick=function(){setActive(+b.getAttribute("data-quizdoc"));show("quiz")}});$("docList").querySelectorAll("[data-labdoc]").forEach(function(b){b.onclick=function(){skOpenLessonLab(+b.getAttribute("data-labdoc"))}});$("docList").querySelectorAll("[data-del]").forEach(function(b){b.onclick=function(){S.docs=S.docs.filter(function(d){return d.id!==+b.getAttribute("data-del")});if(!activeDoc()){var f=S.docs.filter(function(d){return d.text})[0];S.activeId=f?f.id:null;S.A=f?analyse(f.text,f.title):null}renderLibrary();renderLesson();renderQuizStart();renderGame()}});renderMedia()}function fmtTime(s){s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}function renderMedia(){var media=S.docs.filter(function(d){return d.media}),box=$("mediaPanel");if(!media.length){box.innerHTML="";return}box.innerHTML=media.map(function(d){var player=d.mediaType==="image"?'<img src="'+d.media+'" alt="'+esc(d.title)+'" style="max-width:100%;border-radius:16px">':d.mediaType==="video"?'<video controls preload="metadata" src="'+d.media+'" id="pl-'+d.id+'"></video>':'<audio controls preload="metadata" src="'+d.media+'" id="pl-'+d.id+'"></audio>';return'<div class="panel media-box" style="margin-bottom:16px"><h3>'+esc(d.title)+"</h3>"+player+'<div class="row" style="margin-top:12px">'+(d.mediaType!=="image"?[0.75,1,1.25,1.5,2].map(function(r){return'<button class="chip" type="button" data-rate="'+r+'" data-id="'+d.id+'">'+r+"×</button>"}).join(""):"")+'</div><div class="row" style="margin-top:12px"><input type="text" class="grow" id="note-'+d.id+'" placeholder="'+esc(L("اكتب ملاحظة عن هذه اللحظة، وسأختمها بالوقت وحدي","Write a note about this moment; I will stamp the time myself"))+'"><button class="btn btn-teal btn-sm" type="button" data-note="'+d.id+'">'+L("أضف الملاحظة","Add note")+'</button></div><div id="notes-'+d.id+'" style="margin-top:8px"></div><div class="row" style="margin-top:14px"><button class="btn btn-amber btn-sm" type="button" data-notes-doc="'+d.id+'">'+L("حوّل ملاحظاتي إلى درس أذاكره","Turn my notes into a lesson")+'</button><button class="btn btn-teal btn-sm" type="button" data-transcribe="'+d.id+'">'+(d.mediaType==="image"?L("اقرأ الصورة وحوّلها درساً بالنموذج","Read the image into a lesson with the model"):L("فرّغه نصياً بالنموذج ثم اشرحه","Transcribe it with the model, then explain it"))+'</button></div><p class="hint" id="tr-note-'+d.id+'" style="margin-top:8px"></p></div>'}).join("");media.forEach(function(d){paintNotes(d)});box.querySelectorAll("[data-rate]").forEach(function(b){b.onclick=function(){var p=$("pl-"+b.getAttribute("data-id"));if(p)p.playbackRate=+b.getAttribute("data-rate")}});box.querySelectorAll("[data-note]").forEach(function(b){b.onclick=function(){var d=S.docs.filter(function(x){return x.id===+b.getAttribute("data-note")})[0],inp=$("note-"+d.id),p=$("pl-"+d.id);if(!inp.value.trim())return;d.notes.push({t:p?p.currentTime:0,text:inp.value.trim()});d.notes.sort(function(a,c){return a.t-c.t});inp.value="";paintNotes(d);award(4,L("ملاحظة ذكية","A sharp note"))}});box.querySelectorAll("[data-transcribe]").forEach(function(b){b.onclick=function(){transcribeDoc(S.docs.filter(function(x){return x.id===+b.getAttribute("data-transcribe")})[0])}});box.querySelectorAll("[data-notes-doc]").forEach(function(b){b.onclick=function(){var d=S.docs.filter(function(x){return x.id===+b.getAttribute("data-notes-doc")})[0];if(!d.notes.length){toast(esc(L("اكتب ملاحظة واحدة على الأقل أولاً","Write at least one note first")));return}d.text=cleanText(d.notes.map(function(n){return"["+fmtTime(n.t)+"] "+n.text}).join(`
`));setActive(d.id);show("lesson")}})}function paintNotes(d){var el=$("notes-"+d.id);if(!el)return;el.innerHTML=d.notes.map(function(n){return'<div class="note"><span class="t">'+fmtTime(n.t)+"</span><span>"+esc(n.text)+"</span></div>"}).join("")}function wrapLines(ctx,text,maxW){var out=[];String(text).split(`
`).forEach(function(para){if(!para.trim()){out.push("");return}var words=para.split(/\s+/),line="";words.forEach(function(w){var test=line?line+" "+w:w;if(ctx.measureText(test).width>maxW&&line){out.push(line);line=w}else line=test});if(line)out.push(line)});return out}function drawPages(title,body){var W=1240,H=1754,M=96,rtl=lang!=="en",probe=document.createElement("canvas").getContext("2d");probe.font="30px system-ui, Tahoma, Arial, sans-serif";var lines=wrapLines(probe,body,W-M*2),perPage=38,pages=[];for(var p=0;p<Math.max(1,Math.ceil(lines.length/perPage));p++){var c=document.createElement("canvas");c.width=W;c.height=H;var x=c.getContext("2d");x.fillStyle="#ffffff";x.fillRect(0,0,W,H);x.fillStyle="#07332f";x.fillRect(0,0,W,150);x.fillStyle="#e8a020";x.fillRect(0,150,W,7);x.direction=rtl?"rtl":"ltr";x.textAlign=rtl?"right":"left";var edge=rtl?W-M:M;x.fillStyle="#ffffff";x.font="800 40px system-ui, Tahoma, Arial, sans-serif";x.fillText(title.slice(0,60),edge,78);x.fillStyle="#ffd98a";x.font="600 25px system-ui, Tahoma, Arial, sans-serif";x.fillText(L("سكندر رفيقك التعليمي — لتسهيل رحلتك التعليمية","Sikandar, your study companion"),edge,122);x.fillStyle="#122b27";x.font="30px system-ui, Tahoma, Arial, sans-serif";var y=232;lines.slice(p*perPage,(p+1)*perPage).forEach(function(line){if(/^(#{1,3}\s|■|الفصل|القسم|اليوم|Section|Day)/.test(line)){x.font="800 33px system-ui, Tahoma, Arial, sans-serif";x.fillStyle="#0b7a68";x.fillText(line.replace(/^#{1,3}\s*/,""),edge,y);x.font="30px system-ui, Tahoma, Arial, sans-serif";x.fillStyle="#122b27"}else x.fillText(line,edge,y);y+=40});x.fillStyle="#7a918b";x.font="22px system-ui, Tahoma, Arial, sans-serif";x.textAlign="center";x.fillText(p+1+" / "+Math.max(1,Math.ceil(lines.length/perPage)),W/2,H-52);pages.push(c)}return pages}function download(blob,name){var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500)}function safeName(s){return String(s||"sikandar").replace(/[\\/:*?"<>|]+/g,"-").slice(0,60).trim()||"sikandar"}function exportPNG(title,body){var pages=drawPages(title,body);pages.forEach(function(c,i){c.toBlob(function(b){download(b,safeName(title)+(pages.length>1?"-"+(i+1):"")+".png")},"image/png")});toast(esc(L("نزّلت الصورة، شاركها مع زملائك إن شئت","Image downloaded — share it with your classmates if you like")))}function exportPDF(title,body){var pages=drawPages(title,body),jpegs=pages.map(function(c){var b64=c.toDataURL("image/jpeg",0.88).split(",")[1],bin=atob(b64),u8=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);return u8}),enc=new TextEncoder,chunks=[],offsets=[],len=0;function push(x){var u=typeof x==="string"?enc.encode(x):x;chunks.push(u);len+=u.length}function obj(n,content){offsets[n]=len;push(n+` 0 obj
`);if(typeof content==="function")content();else push(content);push(`
endobj
`)}var n=jpegs.length,total=2+n*3;push(`%PDF-1.4
%âãÏÓ
`);obj(1,"<< /Type /Catalog /Pages 2 0 R >>");obj(2,"<< /Type /Pages /Count "+n+" /Kids ["+jpegs.map(function(_,i){return 3+i*3+" 0 R"}).join(" ")+"] >>");jpegs.forEach(function(j,i){var page=3+i*3,img=page+1,content=page+2;obj(page,"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /I "+img+" 0 R >> >> /Contents "+content+" 0 R >>");obj(img,function(){push("<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+j.length+` >>
stream
`);push(j);push(`
endstream`)});var stream="q 595 0 0 842 0 0 cm /I Do Q";obj(content,"<< /Length "+stream.length+` >>
stream
`+stream+`
endstream`)});var xref=len;push(`xref
0 `+(total+1)+`
0000000000 65535 f 
`);for(var k=1;k<=total;k++)push(String(offsets[k]).padStart(10,"0")+` 00000 n 
`);push(`trailer
<< /Size `+(total+1)+` /Root 1 0 R >>
startxref
`+xref+`
%%EOF`);download(new Blob(chunks,{type:"application/pdf"}),safeName(title)+".pdf");toast(esc(L("نزّلت ملف PDF جاهزاً للطباعة والمشاركة","PDF downloaded, ready to print or share")))}function exportRow(id){return'<div class="row" style="margin-top:16px"><button class="btn btn-deep btn-sm" type="button" data-exp="pdf" data-id="'+id+'">'+L("احفظه PDF","Save as PDF")+'</button><button class="btn btn-ghost btn-sm" type="button" data-exp="png" data-id="'+id+'">'+L("احفظه صورة","Save as image")+'</button><button class="btn btn-ghost btn-sm" type="button" data-exp="txt" data-id="'+id+'">'+L("احفظه نصاً","Save as text")+"</button></div>"}var EXPORTS={};function wireExports(root){(root||document).querySelectorAll("[data-exp]").forEach(function(b){b.onclick=function(){var e=EXPORTS[b.getAttribute("data-id")];if(!e)return;var kind=b.getAttribute("data-exp");if(kind==="pdf")exportPDF(e.title,e.body);else if(kind==="png")exportPNG(e.title,e.body);else download(new Blob([e.title+`

`+e.body],{type:"text/plain;charset=utf-8"}),safeName(e.title)+".txt")}})}S.aiCache={};function summaryText(){if(!S.A)return"";return S.A.summary.map(function(s){return"## "+s.title+`
`+s.lines.map(function(l){return"• "+l}).join(`
`)}).join(`

`)+`

## `+L("المفاهيم الأساسية","Key concepts")+`
`+S.A.concepts.map(function(c){return"• "+c.term+": "+c.text}).join(`
`)}function lessonText(){if(!S.A)return"";return S.A.sections.map(function(s){return"## "+s.title+`
`+s.body}).join(`

`)}function renderLesson(){var box=$("lessonBody");if(!S.A){emptyState(box,L("لم ترفع مادة بعد","You have not uploaded material yet"),L("أعطني محاضرة أو كتاباً أو تفريغ فيديو، وسأشرحها لك قسماً قسماً وألخصها وأختبرك فيها.","Give me a lecture, a book or a video transcript, and I will explain it section by section, summarise it and test you on it."));return}var A=S.A,i=clamp(S.section,0,A.sections.length-1),s=A.sections[i];EXPORTS.summary={title:L("ملخص ","Summary — ")+A.title,body:S.aiCache.summary||summaryText()};EXPORTS.lesson={title:A.title,body:lessonText()};var done=Object.keys(S.doneSections).length;box.innerHTML='<div class="panel" style="margin-bottom:18px"><div class="row" style="justify-content:space-between"><h3 style="margin:0">'+esc(A.title)+'</h3><span class="hint">'+A.sections.length+" "+L("قسماً","sections")+" · "+num(A.words)+" "+L("كلمة","words")+" · "+L("قراءة","about")+" "+A.readMin+" "+L("دقيقة","min")+'</span></div><div class="progress"><i style="width:'+done/A.sections.length*100+'%"></i></div><p class="hint">'+(done?L("أنهيت "+done+" من "+A.sections.length+" أقسام. "+(done===A.sections.length?"المنهج كله خلفك الآن، وهذا إنجاز حقيقي يا بطل.":"كل قسم تنهيه يجعل الذي بعده أخف."),"You have finished "+done+" of "+A.sections.length+" sections. "+(done===A.sections.length?"The whole syllabus is behind you now, and that is a real achievement.":"Every section you finish makes the next one lighter.")):L("ابدأ بالقسم الأول ولا تفكر في الباقي. أنا معك قسماً قسماً.","Start with the first section and do not think about the rest. I am with you, one section at a time."))+'</p><div class="lesson-nav" style="margin-top:16px">'+A.sections.map(function(x,k){return'<button class="chip" type="button" data-sec="'+k+'" aria-pressed="'+(k===i)+'">'+(S.doneSections[k]?"✓ ":"")+esc(k+1+". "+x.title.slice(0,34))+"</button>"}).join("")+'</div></div><div class="panel" id="sectionPanel"><p class="hint">'+L("القسم ","Section ")+(i+1)+L(" من "," of ")+A.sections.length+'</p><h3 style="font-size:1.5rem">'+esc(s.title)+'</h3><div class="idea"><b>'+L("الفكرة التي يقوم عليها هذا القسم","The idea this section stands on")+"</b>"+esc((s.key[0]||{}).text||s.body.slice(0,300))+"</div>"+(s.terms.length?'<div class="keybox"><b>'+L("مفاهيم لا يصح أن تخرج بدونها","Concepts you should not leave without")+"</b>"+s.terms.map(function(t){return'<span class="kw">'+esc(t.term)+"</span>"}).join("")+"</div>":"")+'<h3 style="margin-top:20px">'+L("الشرح","The explanation")+'</h3><div id="aiExplain">'+(S.aiCache["sec"+i]?'<div class="lesson-body">'+mdToHtml(S.aiCache["sec"+i])+'</div><p class="hint">'+L("شرح من "+aiSourceName()+"، مقيّد بنص منهجك.","Explained by "+aiSourceName()+", grounded in your syllabus.")+"</p>":"")+'</div><div class="row" style="margin:14px 0">'+(aiOn()?'<button class="btn btn-teal btn-sm" type="button" id="aiExplainBtn">'+L("اشرح لي هذا القسم بالنموذج","Explain this section with the model")+'</button><button class="btn btn-ghost btn-sm" type="button" id="aiSimpleBtn">'+L("اشرحه كأني في العاشرة","Explain it like I am ten")+'</button><button class="btn btn-ghost btn-sm" type="button" id="aiExamBtn">'+L("ماذا سيأتي منه في الاختبار؟","What will the exam ask from it?")+"</button>":'<button class="btn btn-soft btn-sm" type="button" id="goAI">'+L("اسأل سكندر عن هذا القسم","The shared model is not on yet — see your options")+"</button>")+'<button class="btn btn-ghost btn-sm" type="button" id="speakBtn">'+L("اقرأه عليّ بصوتك","Read it aloud")+'</button></div><div class="lesson-body" id="sectionBody">'+s.key.slice(1).map(function(k){return"<p>"+esc(k.text)+"</p>"}).join("")+'</div><details class="fold" open><summary>'+L("اقرأ الفصل كاملاً، حرفاً بحرف","The full text of this section, word for word")+'</summary><div class="in lesson-body">'+s.body.split(`
`).map(function(p){return"<p>"+esc(p)+"</p>"}).join("")+"</div></details>"+(s.terms.length?'<details class="fold"><summary>'+L("تعريف كل مفهوم من كلام منهجك","Every concept defined in your syllabus's own words")+'</summary><div class="in">'+s.terms.map(function(t){return'<div class="concept"><b>'+esc(t.term)+"</b><br>"+esc(t.text)+"</div>"}).join("")+"</div></details>":"")+'<div id="checkBox" style="margin-top:18px"></div><div class="row" style="margin-top:20px;justify-content:space-between"><button class="btn btn-ghost" type="button" id="secPrev"'+(i===0?" disabled":"")+">"+L("القسم السابق","Previous")+'</button><button class="btn btn-amber" type="button" id="secDone">'+(S.doneSections[i]?L("أنهيت هذا القسم ✓","Section finished ✓"):L("فهمته، علّمه منجزاً","I understand it — mark it done"))+'</button><button class="btn btn-teal" type="button" id="secNext"'+(i>=A.sections.length-1?" disabled":"")+">"+L("القسم التالي","Next section")+'</button></div></div><div class="panel" style="margin-top:18px"><h3>'+L("ملخص المنهج كاملاً","The whole syllabus, summarised")+'</h3><p class="hint" style="margin-bottom:14px">'+L("كل قسم ممثّل في الملخص، فلا يسقط منه فصل ولا تُختصر مادة على حساب أخرى.","Every section is represented, so no chapter falls out and nothing is shortened at another's expense.")+"</p>"+(aiOn()?'<div class="row" style="margin-bottom:14px"><button class="btn btn-teal btn-sm" type="button" id="aiSummaryBtn">'+L("اكتب لي ملخصاً وافياً بالنموذج","Write me a full summary with the model")+'</button><button class="btn btn-ghost btn-sm" type="button" id="aiNightBtn">'+L("ورقة ليلة الاختبار","The night-before sheet")+"</button></div>":"")+'<div id="summaryBody">'+(S.aiCache.summary?'<div class="lesson-body">'+mdToHtml(S.aiCache.summary)+"</div>":A.summary.map(function(x){return'<div class="concept"><b>'+esc(x.title)+'</b><ul style="margin:6px 0 0;padding-inline-start:20px">'+x.lines.map(function(l){return"<li>"+esc(l)+"</li>"}).join("")+"</ul></div>"}).join(""))+"</div>"+exportRow("summary")+'<div class="row" style="margin-top:10px"><span class="hint">'+L("أو احفظ الدرس كاملاً:","Or save the full lesson:")+"</span></div>"+exportRow("lesson")+"</div>";box.querySelectorAll("[data-sec]").forEach(function(b){b.onclick=function(){S.section=+b.getAttribute("data-sec");renderLesson();$("sectionPanel").scrollIntoView({behavior:"smooth",block:"start"})}});$("secPrev").onclick=function(){S.section=Math.max(0,i-1);renderLesson()};$("secNext").onclick=function(){S.section=Math.min(A.sections.length-1,i+1);renderLesson();$("sectionPanel").scrollIntoView({behavior:"smooth"})};$("secDone").onclick=function(){if(!S.doneSections[i]){S.doneSections[i]=1;paintXP();award(25,L("قسم كامل خلفك يا بطل","A whole section behind you"));if(Object.keys(S.doneSections).length===A.sections.length&&S.why)toast(esc(L("تذكّر لماذا بدأت: ","Remember why you started: ")+S.why))}renderLesson()};if($("goAI"))$("goAI").onclick=function(){show("assistant");};$("speakBtn").onclick=function(){speak(s.title+". "+s.key.map(function(k){return k.text}).join(" "))};if($("aiExplainBtn"))$("aiExplainBtn").onclick=function(){aiExplain(i,"full")};if($("aiSimpleBtn"))$("aiSimpleBtn").onclick=function(){aiExplain(i,"simple")};if($("aiExamBtn"))$("aiExamBtn").onclick=function(){aiExplain(i,"exam")};if($("aiSummaryBtn"))$("aiSummaryBtn").onclick=function(){aiSummary("full")};if($("aiNightBtn"))$("aiNightBtn").onclick=function(){aiSummary("night")};wireExports(box);renderCheck(i);box.style.setProperty("--reader-scale",S.readerScale||1);box.querySelectorAll("[data-font]").forEach(function(b){b.onclick=function(){S.readerScale=clamp((S.readerScale||1)+ +b.getAttribute("data-font"),0.85,1.45);box.style.setProperty("--reader-scale",S.readerScale)}})}function mdToHtml(t){return esc(t).split(/\n{2,}/).map(function(block){var lines=block.split(`
`).filter(Boolean);if(lines.every(function(l){return/^\s*([-*•]|\d+[\.\)])\s+/.test(l)}))return'<ul style="margin:8px 0;padding-inline-start:22px">'+lines.map(function(l){return"<li>"+inlineMd(l.replace(/^\s*([-*•]|\d+[\.\)])\s+/,""))+"</li>"}).join("")+"</ul>";return lines.map(function(l){if(/^#{1,4}\s/.test(l))return'<h3 style="margin-top:18px">'+inlineMd(l.replace(/^#{1,4}\s*/,""))+"</h3>";return"<p>"+inlineMd(l)+"</p>"}).join("")}).join("")}function inlineMd(s){return s.replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/`([^`]+)`/g,"<b>$1</b>")}function speak(text){if(!("speechSynthesis"in window)){toast(esc(L("متصفحك لا يدعم القراءة الصوتية","Your browser cannot read aloud")));return}if(speechSynthesis.speaking){speechSynthesis.cancel();return}var u=new SpeechSynthesisUtterance(text.slice(0,4000));u.lang=/[\u0600-\u06FF]/.test(text.slice(0,200))?"ar-SA":"en-US";u.rate=0.95;speechSynthesis.speak(u);toast(esc(L("أقرأ عليك الآن. اضغط الزر مرة أخرى للإيقاف.","Reading aloud now. Press the button again to stop.")))}async function aiExplain(i,kind){var s=S.A.sections[i],box=$("aiExplain");var skLocal='<div class="idea"><b>'+L("✓ شرح فوري من جهازك — جاهز الآن","✓ Instant explanation from your device — ready now")+'</b></div><div class="lesson-body">'+s.key.map(function(k){return"<p>"+esc(k.text)+"</p>"}).join("")+(s.terms.length?'<p><b>'+L("مفاهيم هذا القسم: ","Key concepts: ")+'</b>'+esc(s.terms.map(function(t){return t.term}).join("، "))+"</p>":"")+"</div>";box.innerHTML=skWorking(L("النتيجة تحتك الآن. أطلب من النموذج شرحاً أوسع، وإن لم يرد خلال 15 ثانية تبقى نتيجتك كما هي.","Your result is below now. Asking the model for a fuller version; if it does not answer in 15s, your result stays."))+skLocal;var ask=kind==="simple"?"اشرح هذا القسم كأن الطالب في العاشرة: تشبيه من الحياة اليومية أولاً، ثم الفكرة بكلمات سهلة، ثم مثالاً صغيراً يحله معك، ثم جملة واحدة يلخص بها كل شيء. لا تفقد أي فكرة من النص وأنت تبسّط.":kind==="exam"?"أنت مصحح اختبار يعرف أين يخطئ الطلاب. من هذا القسم وحده: اذكر أكثر ما يُسأل عنه، والفخاخ التي يقع فيها الطلاب، والفروق الدقيقة بين المفاهيم المتشابهة، ثم خمسة أسئلة محتملة مع جواب كل واحد وسبب صحته.":"اشرح هذا القسم شرحاً وافياً لا ينقص منه معلومة: الفكرة الكبرى، ثم كل مفهوم على حدة بتعريفه وسبب أهميته وكيف يتصل بغيره، ثم مثال محلول خطوة خطوة، ثم أخطاء شائعة، ثم خلاصة من خمسة أسطر. خاطب الطالب مباشرة وشجّعه دون إفراط.";try{var r=await gemini(ask+`

عنوان المادة: `+S.A.title+`
عنوان القسم: `+s.title+`

نص القسم من منهج الطالب:
"""
`+s.body.slice(0,60000)+`
"""`,{max:6144});S.aiCache["sec"+i]=r;box.innerHTML='<div class="lesson-body">'+mdToHtml(r)+"</div>";award(8,L("شرح جديد في يدك","A fresh explanation in your hands"))}catch(e){box.innerHTML='<p class="hint">'+esc(e.message+L(" — وشرح جهازك تحتك كامل، فلم يضع عليك شيء."," — your on-device explanation below is complete."))+"</p>"+skLocal}}async function aiSummary(kind){var box=$("summaryBody");var skLocal=box.innerHTML;if(!skLocal||skLocal.length<40)skLocal=S.A.summary.map(function(x){return'<div class="concept"><b>'+esc(x.title)+'</b><ul style="margin:6px 0 0;padding-inline-start:20px">'+x.lines.map(function(l){return"<li>"+esc(l)+"</li>"}).join("")+"</ul></div>"}).join("");box.innerHTML=skWorking(L("✓ ملخصك الفوري تحتك الآن، من كل أقسام مادتك. أطلب صياغة أوسع من النموذج بمهلة 15 ثانية فقط.","✓ Your instant summary is below, from every section. Asking the model for a fuller draft, 15s limit."))+skLocal;var ask=kind==="night"?"اكتب ورقة ليلة الاختبار لهذه المادة: صفحة مراجعة سريعة فيها التعريفات التي لا بد منها، والقوانين والخطوات، والفروق التي تُسأل عنها، وعشر حقائق يكاد الاختبار لا يخلو منها. رتّبها بعناوين واضحة تصلح للطباعة.":"لخّص هذه المادة تلخيصاً وافياً قسماً قسماً بنفس ترتيبها، بحيث لا يسقط قسم ولا مفهوم أساسي. لكل قسم: فكرته في سطر، ثم نقاطه الجوهرية، ثم مفاهيمه بتعريفات قصيرة. وفي الأخير خريطة تربط الأقسام بعضها ببعض في فقرة واحدة.";try{var r=await gemini(ask+`

عنوان المادة: `+S.A.title+`

المادة كاملة:
"""
`+materialForAI()+`
"""`,{max:8192});S.aiCache.summary=r;EXPORTS.summary.body=r;box.innerHTML='<div class="lesson-body">'+mdToHtml(r)+"</div>";award(12,L("ملخص كامل جاهز للحفظ","A full summary, ready to save"))}catch(e){box.innerHTML='<p class="hint">'+esc(e.message+L(" — وملخص جهازك تحتك كامل وجاهز للحفظ."," — your on-device summary below is complete and saveable."))+"</p>"+skLocal}}function renderCheck(i){var box=$("checkBox");if(!box)return;var pool=buildQuestions(40).filter(function(q){return q.section===i&&q.type==="mcq"});if(!pool.length){box.innerHTML="";return}var q=pool[Math.floor(Math.random()*pool.length)];box.innerHTML='<div class="keybox" style="margin:0"><b>'+L("اختبر نفسك قبل أن تمضي","Check yourself before you move on")+'</b><p class="q-text" style="margin-bottom:14px">'+q.html+'</p><div class="opts">'+q.opts.map(function(o,k){return'<button class="opt" type="button" data-k="'+k+'">'+esc(o)+"</button>"}).join("")+'</div><div id="checkFb"></div></div>';box.querySelectorAll(".opt").forEach(function(b){b.onclick=function(){var k=+b.getAttribute("data-k"),ok=k===q.a;box.querySelectorAll(".opt").forEach(function(x,j){x.disabled=!0;if(j===q.a)x.classList.add("right");else if(j===k)x.classList.add("wrong")});markAnswer(ok);if(ok)award(6,L("إجابة صحيحة","Correct"));$("checkFb").innerHTML='<div class="feedback"><b class="'+(ok?"ok":"no")+'">'+(ok?L("أحسنت يا بطل.","Well done."):L("لا بأس، هذه هي الطريقة التي تثبت بها المعلومة.","No harm done — this is exactly how a fact sticks."))+"</b><br>"+esc(q.why)+"</div>"}})}function buildQuestions(limit){if(!S.A)return[];var A=S.A,out=[],terms=A.concepts.map(function(c){return c.term});if(terms.length<4)terms=A.terms;function distractors(answer,n){var pool=terms.filter(function(t){return t.toLowerCase()!==answer.toLowerCase()&&answer.toLowerCase().indexOf(t.toLowerCase())<0});pool.sort(function(a,b){return Math.abs(a.length-answer.length)-Math.abs(b.length-answer.length)});return shuffle(pool.slice(0,12)).slice(0,n)}var used={};shuffle(A.sentences.filter(function(s){return s.text.length>45&&s.text.length<300})).sort(function(a,b){return b.score-a.score}).slice(0,90).forEach(function(sn){var here=terms.filter(function(t){return sn.text.toLowerCase().indexOf(t.toLowerCase())>=0&&t.length>=3});if(!here.length)return;var term=here.sort(function(a,b){return b.length-a.length})[0];if(used[normWord(term)+sn.order])return;used[normWord(term)+sn.order]=1;var idx=sn.text.toLowerCase().indexOf(term.toLowerCase()),shown=sn.text.slice(idx,idx+term.length),ds=distractors(shown,3);if(ds.length<3)return;var opts=shuffle([shown].concat(ds));out.push({type:"mcq",section:sn.section,html:esc(sn.text.slice(0,idx))+'<span class="blank">ــــــــ</span>'+esc(sn.text.slice(idx+term.length)),text:sn.text.slice(0,idx)+"______"+sn.text.slice(idx+term.length),opts,a:opts.indexOf(shown),why:L("من منهجك، قسم «","From your syllabus, “")+A.sections[sn.section].title+L("»: ","”: ")+sn.text})});A.concepts.forEach(function(c){var ds=distractors(c.term,3);if(ds.length<3)return;var masked=c.text.split(c.term).join("هذا المفهوم"),opts=shuffle([c.term].concat(ds));out.push({type:"def",section:c.section,html:esc(L("أي مفهوم يصفه هذا الكلام؟ ","Which concept does this describe? ")+"«"+masked+"»"),text:L("أي مفهوم يصفه هذا الكلام؟ ","Which concept does this describe? ")+masked,opts,a:opts.indexOf(c.term),why:L("من منهجك: ","From your syllabus: ")+c.text})});shuffle(A.concepts).forEach(function(c,k){var lie=k%2===1,ds=distractors(c.term,1);if(lie&&!ds.length)return;var shown=lie?c.text.split(c.term).join(ds[0]):c.text;out.push({type:"tf",section:c.section,html:esc(L("صح أم خطأ؟ ","True or false? ")+shown),text:L("صح أم خطأ؟ ","True or false? ")+shown,opts:[L("صحيح","True"),L("خطأ","False")],a:lie?1:0,why:(lie?L("بدّلت المفهوم عليك عمداً. الأصل في منهجك: ","I swapped the concept on purpose. Your syllabus says: "):L("كما وردت في منهجك: ","Exactly as your syllabus has it: "))+c.text})});return shuffle(out).slice(0,limit||out.length)}function needKey(){show("home");var p=$("pastePanel");if(p)p.hidden=!1;var n=$("dictateNote");if(n)n.textContent=L("الصق تفريغ الفيديو أو ملف ترجمته هنا، أو شغّله وأملِ عليّ بصوتك، وأحوّله لك درساً وملخصاً واختباراً فوراً — بلا أي إعداد.","Paste the transcript or subtitles here, or dictate it, and I will turn it into a lesson, summary and test instantly — no setup.");if(p)p.scrollIntoView({behavior:"smooth"});var x=$("pasteText");if(x)x.focus()}function fileToBase64(file){return new Promise(function(resolve,reject){var r=new FileReader;r.onload=function(){resolve(String(r.result).split(",")[1])};r.onerror=reject;r.readAsDataURL(file)})}async function transcribeDoc(d){if(!mediaAiOn())return needKey();var note=$("tr-note-"+d.id);if(!d.file)return;if(d.file.size>18874368){if(note)note.textContent=L("الملف أكبر من حد الرفع المباشر للنموذج (نحو 18 ميغابايت). قسّمه، أو ارفع ملف ترجمته، أو أمْلِه عليّ بصوتك من خانة النص.","That file is larger than the model's direct upload limit (about 18 MB). Split it, upload its subtitles, or dictate it to me from the text box.");return}if(note)note.textContent=L("النموذج يستمع إلى تسجيلك ويفرّغه… قد يأخذ دقيقة على نت ضعيف، فلا تغلق الصفحة.","The model is listening to your recording and transcribing it… this may take a minute on a weak connection, so keep the page open.");try{var b64=await fileToBase64(d.file),ask=d.mediaType==="image"?"اقرأ كل نص في هذه الصورة حرفياً، ثم رتّبه درساً بعناوينه وفقراته دون أن تحذف معلومة أو تضف من عندك. إن كانت الصورة رسماً أو مخططاً فصِف ما يعلّمه وصفاً دقيقاً بعد النص.":"فرّغ هذه المحاضرة تفريغاً نصياً أميناً كاملاً بلغة المتحدث نفسه، دون تلخيص ودون حذف. قسّم التفريغ إلى أقسام بعناوين قصيرة كلما تغيّر الموضوع، واذكر ما يُكتب على السبورة أو يظهر على الشاشة إن وُجد، لأنه جزء من الدرس.",r=await gemini(ask,{max:16384,temp:0.2,parts:[{inlineData:{mimeType:d.file.type||"audio/mpeg",data:b64}}]});d.text=cleanText(r);setActive(d.id);show("lesson");award(30,L("محاضرتك صارت درساً تقرأه وتختبر نفسك فيه","Your lecture is now a lesson you can read and be tested on"))}catch(e){if(note)note.textContent=L("تعذّر التفريغ: ","Transcription failed: ")+e.message+L(" — ملاحظاتك بالوقت والإملاء الصوتي ما زالا يعملان."," — timestamped notes and dictation still work.")}}/* تفريغ يوتيوب: خادم المنصة أولاً (المتصفح وحده يرفضه يوتيوب غالباً)،
   ثم الترجمة المباشرة، ولا نطلب اللصق من الطالب إلا آخراً. */
function skCleanTranscript(raw){
 var t=String(raw||"")
  .replace(/^\s*(WEBVTT|Kind:.*|Language:.*)$/gm,"")
  .replace(/^\s*\d+\s*$/gm,"")
  .replace(/^\s*[\d:.]+\s*-->\s*[\d:.]+.*$/gm,"")
  .replace(/\[\s*\d{1,2}:\d{2}(?::\d{2})?\s*\]/g," ")
  .replace(/^\s*\d{1,2}:\d{2}(?::\d{2})?\s+/gm,"")
  .replace(/<[^>]+>/g,"")
  .replace(/&(amp|lt|gt|quot|#39);/g,function(m,e){return {amp:"&",lt:"<",gt:">",quot:'"',"#39":"'"}[e]});
 var lines=t.split(/\n+/).map(function(x){return x.trim()}).filter(Boolean);
 /* سطور الترجمة قصيرة ومكسّرة في منتصف الجملة، فتُلحم ثم تُقطَّع فقراتٍ */
 var joined=lines.join(" ").replace(/\s+/g," ").trim();
 if(wordsOf(joined).length<30)return joined;
 var sents=splitSentences(joined);
 if(sents.length<4){
  var ws=joined.split(/\s+/),chunks=[];
  for(var i=0;i<ws.length;i+=110)chunks.push(ws.slice(i,i+110).join(" "));
  return chunks.join("\n\n")}
 var paras=[],cur=[];
 sents.forEach(function(sn){
  cur.push(sn);
  if(cur.length>=5){paras.push(cur.join(" "));cur=[]}});
 if(cur.length)paras.push(cur.join(" "));
 return paras.join("\n\n")}
async function skFetchTranscript(id){
 /* ١) مسار التفريغ على خادم المنصة نفسها، بمحاولتين: يوتيوب يخنقه أحياناً
    فيرجع عنواناً بلا نص، والمحاولة الثانية تنجح غالباً */
 var serverTitle="",serverDesc="";
 for(var attempt=0;attempt<2;attempt++){
 try{
  var r=await skRace(fetch("https://iskandar-bot.bassnet553.workers.dev/transcript?v="+encodeURIComponent(id),
   {headers:{"Accept":"application/json"}}),15000);
  var j=await r.json().catch(function(){return null});
  if(j){
   var raw=j.text||j.transcript||j.captions||"";
   if(Array.isArray(raw))raw=raw.map(function(x){return typeof x==="string"?x:(x&&x.text)||""}).join("\n");
   if(Array.isArray(j.segments)&&!raw)raw=j.segments.map(function(x){return (x&&x.text)||""}).join("\n");
   if(j.title&&!/^https?:\/\//.test(j.title))serverTitle=j.title;serverDesc=j.description||j.desc||serverDesc;
   if(wordsOf(String(raw)).length>=30)
    return {title:serverTitle,description:serverDesc,text:skCleanTranscript(raw),from:"server"}}
 }catch(e){}
 if(attempt===0)await new Promise(function(r){setTimeout(r,1200)})}
 /* ٢) ترجمة يوتيوب مباشرة، إن سمح المتصفح */
 var title=serverTitle,description=serverDesc;
 try{var o=await skRace(fetch("https://www.youtube.com/oembed?format=json&url="+
   encodeURIComponent("https://www.youtube.com/watch?v="+id)),5000);
  if(o.ok){var oj=await o.json();title=title||oj.title||""}}catch(e){}
 var langs=lang==="en"?["en","ar"]:["ar","en"];
 for(var k=0;k<langs.length;k++){
  try{
   var c=await skRace(fetch("https://www.youtube.com/api/timedtext?v="+id+"&lang="+langs[k]),5000);
   if(!c.ok)continue;
   var xml=await c.text(),doc=new DOMParser().parseFromString(xml,"text/xml"),parts=[];
   doc.querySelectorAll("text").forEach(function(nd){parts.push(nd.textContent)});
   if(wordsOf(parts.join(" ")).length>=30)
    return {title:title,description:description,text:skCleanTranscript(parts.join("\n")),from:"captions"};
  }catch(e){}}
 return {title:title,description:description,text:"",from:""}}
async function skTopicLesson(title,description,url,note){
 note.innerHTML=skWorking(L("أكتب لك درساً تأسيسياً في موضوع الفيديو من عنوانه…","Writing you a foundation lesson on the video's topic from its title…"));
 var body="";
 try{
  body=await gemini("الطالب أعطاني رابط فيديو تعليمي لم أستطع جلب تفريغه، فاكتب له درساً تأسيسياً كاملاً في موضوع الفيديو نفسه، من العنوان"+(description?" والوصف":"")+" فقط.\n"+
   "عنوان الفيديو: "+title+(description?"\nوصفه: "+String(description).slice(0,1800):"")+"\n\n"+
   "ابدأ بسطر واحد صريح: «هذا درس تأسيسي كتبته من عنوان الفيديو، وليس تفريغاً لما قاله المحاضر». "+
   "ثم قسّم الدرس إلى خمسة أقسام بعناوين تبدأ بـ## ، واشرح كل قسم شرحاً حقيقياً بأمثلة، واختم بقسم «ما تنتبه له وأنت تشاهد» فيه أسئلة يتتبعها في الفيديو. "+
   "لا تنسب إلى المحاضر أي جملة، ولا تدّعِ أنك شاهدت الفيديو.",{max:4096,temp:.35});
 }catch(e){}
 if(!body||wordsOf(body).length<60){
  var terms=wordsOf(title).filter(isContent).slice(0,6);
  body=L("هذا دليل مشاهدة كتبته من عنوان الفيديو على جهازك، وليس تفريغاً لما قاله المحاضر، لأن النموذج لم يرد أيضاً. الصق التفريغ متى قدرت فيصير الدرس من كلمات المحاضر نفسها.\n\n",
         "This is a watching guide from the video's title, not a transcript, because the model did not answer either. Paste the transcript whenever you can and the lesson will come from the lecturer's own words.\n\n")+
   "## "+title+"\n\n"+
   L("قبل أن تشغّل الفيديو، اكتب ما تعرفه أصلاً عن: ","Before you play it, write what you already know about: ")+(terms.join(L("، ",", "))||title)+".\n\n"+
   L("وأنت تشاهد، توقف عند كل تعريف جديد وكل مثال وكل رقم، وسجّله بجملة من عندك. وحين يذكر المحاضر سبباً أو نتيجة أو فرقاً بين شيئين، فتلك غالباً مواضع أسئلة الاختبار.\n\n",
     "While watching, pause at every new definition, example and number, and note it in your own sentence. Causes, results and contrasts are usually where exam questions live.\n\n")+
   L("بعد المشاهدة، أعد قراءة ملاحظاتك وحوّل كل تعريف إلى سؤال تجيب عنه من غير أن تنظر. ما لم تستطع الإجابة عنه هو ما تعيد مشاهدته وحده.",
     "Afterwards, turn each definition into a question you answer without looking. Whatever you cannot answer is the only part worth rewatching.")}
 var d=addDoc(title||L("درس من عنوان الفيديو","A lesson from the video's title"),
  L("درس تأسيسي من العنوان","Foundation lesson from the title"),body);
 note.textContent="";setActive(d.id);show("lesson");
 award(20,L("صار عندك درس في موضوع الفيديو","You have a lesson on the video's topic"))}
async function summariseVideoLink(){var url=$("videoUrl").value.trim(),note=$("dictateNote");
 if(!url){note.innerHTML='<b>'+L("الصق رابط الفيديو أولاً.","Paste the video link first.")+'</b> '+L("مثال:","Example:")+' <span dir="ltr">youtube.com/watch?v=…</span>';$("videoUrl").focus();return}
 var yt=url.match(/(?:youtube\.com\/(?:watch\?[^#]*v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{6,})/),vimeo=url.match(/vimeo\.com\/(\d+)/);
 if($("pasteText").value.trim()&&wordsOf($("pasteText").value).length>=30){addPasted();return}
 if(!yt&&!vimeo){note.innerHTML='<b>'+L("ما عرفت هذا الرابط.","I did not recognise that link.")+'</b> '+L("أعطني رابط يوتيوب أو فيميو، أو الصق نص المحاضرة في الخانة بجانبه.","Give me a YouTube or Vimeo link, or paste the lecture text beside it.")+' <button class="btn btn-teal btn-sm" type="button" id="skPasteFocus">'+L("الصق النص هنا","Paste the text here")+"</button>";$("skPasteFocus").onclick=function(){$("pasteText").focus()};return}
 var id=yt?yt[1]:vimeo[1];
 $("mediaBox").innerHTML=yt?'<iframe src="https://www.youtube-nocookie.com/embed/'+id+'" title="video" allowfullscreen></iframe>':'<iframe src="https://player.vimeo.com/video/'+id+'" title="video" allowfullscreen></iframe>';
 note.innerHTML=skWorking(L("✓ الفيديو جاهز فوق. أجلب تفريغه من خادم المنصة الآن، فلا تتعب أنت بشيء…","✓ The video is ready above. Fetching its transcript from the platform's server now…"));
 var title=$("pasteTitle").value.trim(),got={title:"",description:"",text:""};
 if(yt)got=await skFetchTranscript(id);
 title=title||got.title||"";
 if(title)$("pasteTitle").value=title;
 if(got.text){
  var d=addDoc(title||L("محاضرة من يوتيوب","YouTube lecture"),L("فيديو مفرّغ","Transcribed video"),got.text);
  note.textContent="";setActive(d.id);show("lesson");
  toast(esc(L("جبت تفريغ الفيديو كاملاً، وصار درساً وملخصاً واختبارات ومختبراً.","I fetched the full transcript — it is now a lesson, summary, tests and a lab.")));
  award(30,L("الفيديو صار درساً وملخصاً واختبارات","The video is now a lesson, summary and tests"));return}
 /* لا تفريغ لهذا الفيديو: درس تأسيسي مصرح به، أو لصق الطالب إن أراد الدقة */
 note.innerHTML='<div class="idea" style="margin:10px 0"><b>'+esc(title||L("فيديوك جاهز","Your video is ready"))+'</b><p>'+
  L("حاولت خادم المنصة وترجمة يوتيوب معاً، وهذا الفيديو لا تفريغ متاحاً له — بعض المحاضرين يغلقون الترجمة. ما أتركك بلا شيء، اختر:","I tried the platform's server and YouTube's captions together, and this video has no transcript available — some lecturers switch captions off. I will not leave you with nothing; choose:")+'</p>'+
  '<div class="row" style="margin:10px 0"><button class="btn btn-teal btn-sm" type="button" id="skTopic">'+L("ابنِ لي درساً تأسيسياً في موضوعه","Build me a foundation lesson on its topic")+'</button>'+
  '<button class="btn btn-ghost btn-sm" type="button" id="skPasteFocus">'+L("عندي التفريغ، ألصقه بنفسي","I have the transcript, I'll paste it")+"</button></div>"+
  '<p class="hint">'+L("الدرس التأسيسي أكتبه من العنوان"+(got.description?" والوصف":"")+" فقط، وأصرّح بذلك في أوله، فلا تظنه كلام المحاضر. وللدقة الكاملة: في يوتيوب، النقاط الثلاث تحت الفيديو ← «فتح النص»، انسخه والصقه في الخانة بجانبه ثم «أضفها واشرحها لي».",
   "The foundation lesson comes from the title"+(got.description?" and description":"")+" alone, and says so at the top, so you will not mistake it for the lecturer's words. For full accuracy: on YouTube, three dots under the video → Open transcript, copy it beside this, then Make my lesson.")+"</p></div>";
 $("skTopic").onclick=function(){skTopicLesson(title||url,got.description,url,note)};
 $("skPasteFocus").onclick=function(){$("pasteText").focus();$("pasteText").scrollIntoView({behavior:"smooth",block:"center"})}}
function loadDemo(){var existing=S.docs.filter(function(d){return d.demo})[0],d=existing||addDoc(L("كيف يعمل الإنترنت فعلاً","How the internet really works"),L("درس تجريبي","Sample"),DEMO,{demo:!0});setActive(d.id);show("lesson");toast(esc(L("هذا درس تجريبي لتجرّب به كل شيء. متى رفعت منهجك صارت المنصة لك أنت.","This is a sample so you can try everything. Upload your syllabus and the platform becomes yours.")))}function exportProject(){var data={sikandar:1,version:1,xp:S.xp,answered:S.answered,correct:S.correct,best:S.best,focusMin:S.focusMin,why:S.why,schedule:S.scheduleText,subjects:$("subjInput").value,aiCache:S.aiCache,docs:S.docs.filter(function(d){return d.text||d.notes.length}).map(function(d){return{title:d.title,kind:d.kind,text:d.text,notes:d.notes}})};download(new Blob([JSON.stringify(data)],{type:"application/json"}),L("مشروع-سكندر","sikandar-project")+".json");($("projectNote")||{}).textContent=L("نزّلت مشروعك. استورده على أي جهاز فتعود موادك وتقدمك كما هي. مفتاح API ليس في الملف عمداً.","Your project is downloaded. Import it on any device and your material and progress come back as they were. Your API key is deliberately not in the file.")}function importProject(j){S.docs=[];uid=1;(j.docs||[]).forEach(function(d){var x=addDoc(d.title,d.kind,d.text);x.notes=d.notes||[]});S.xp=j.xp||0;S.answered=j.answered||0;S.correct=j.correct||0;S.best=j.best||0;S.focusMin=j.focusMin||0;S.why=j.why||"";S.aiCache=j.aiCache||{};if(j.subjects)$("subjInput").value=j.subjects;$("whyInput").value=S.why;paintWhy();paintXP();var f=S.docs.filter(function(d){return d.text})[0];if(f)setActive(f.id);else{renderLibrary();renderLesson()}($("projectNote")||{}).textContent=L("رجع مشروعك كما تركته. أهلاً بعودتك يا بطل.","Your project is back exactly as you left it. Welcome back.");show("library")}function addPasted(){var text=$("pasteText").value.trim();if(wordsOf(text).length<30){toast(esc(L("النص قصير جداً بعد. الصق المحاضرة أو التفريغ كاملاً فأشرحه كما يستحق.","That is too short still. Paste the whole lecture or transcript and I will explain it properly.")));return}var isSubs=/-->/.test(text),d=addDoc($("pasteTitle").value.trim()||L("محاضرة بلا عنوان","Untitled lecture"),$("videoUrl").value.trim()?L("فيديو","Video"):L("نص","Text"),isSubs?extractSubs(text):text);$("pasteText").value="";$("pasteCount").textContent="";setActive(d.id);show("lesson");award(15,L("محاضرة جديدة في مكتبتك","A new lecture in your library"))}async function importFileChosen(file){try{importProject(JSON.parse(await file.text()))}catch(e){($("projectNote")||{}).textContent=L("هذا الملف ليس مشروع سكندر صالحاً.","That file is not a valid Sikandar project.")}}(function wireStudy(){$("combineBtn").onclick=function(){var texts=S.docs.filter(function(d){return d.text});if(texts.length<2){toast(esc(L("تحتاج مادتين على الأقل للدمج","You need at least two materials to combine")));return}var d=addDoc(L("منهجي كاملاً","My whole syllabus"),L("مدمج","Combined"),texts.map(function(x){return"## "+x.title+`
`+x.text}).join(`

`));setActive(d.id);show("lesson")};renderLibrary();renderLesson();paintAI();renderQuizStart();renderGame();renderSuggest();renderWizard()})();SK_LOADED.study=1;var savedAI;


/* ============================================================
   سكندر — خانة الموضوع: اكتب اسم الدرس، فيبحث في مصادر مفتوحة
   حقيقية ويشرح منها ويختبرك ويذكر مصادره بروابطها وتواريخها.
   وإصلاح الفيديو: التفريغ قبل تشغيل الفيديو، مهلة طويلة،
   إعادة محاولة، ومعالجة على دفعات بمؤشر تقدم لا تجمّد الهاتف.
   ============================================================ */
function skTick(){return new Promise(function(r){setTimeout(r,16)})}
function skProgress(el,msg,pct){
 if(!el)return;
 el.innerHTML='<div class="sk-working" role="status"><span class="sk-spin" aria-hidden="true"></span><span>'+
  esc(msg)+(pct==null?"":" <b>"+Math.round(pct)+"%</b>")+'</span>'+
  '<i style="animation:none;background:linear-gradient(90deg,var(--amber) '+(pct==null?35:clamp(pct,2,100))+'%,var(--card2) '+(pct==null?35:clamp(pct,2,100))+'%)"></i></div>'}

/* ---------- ١) الفيديو: لا يخنقه الفيديو نفسه بعد اليوم ---------- */
/* السبب الحقيقي للعطل: كان إطار يوتيوب يبدأ التحميل أولاً فيبتلع
   النت الضعيف كله، وتنتهي مهلة التفريغ (15 ثانية) قبل وصول النص.
   الآن التفريغ أولاً ووحده، بمهلة دقيقة وثلاث محاولات، والفيديو
   لا يُشغَّل إلا بزرّ يضغطه الطالب. */
async function skFetchTranscript(id,onP){
 var serverTitle="",serverDesc="";
 for(var attempt=0;attempt<9;attempt++){
  if(onP)onP(attempt===0
   ?L("أجلب تفريغ الفيديو من خادم المنصة… النت الضعيف قد يأخذ وقتاً، وأنا صابر معه دقيقة كاملة","Fetching the transcript from the platform's server…")
   :L("ما وصل بعد، يوتيوب يخنق الخادم أحياناً فيرجع فارغاً، فأعيد المحاولة ("+(attempt+1)+" من 9) حتى يصل — لا تغلق الصفحة","Not through yet, retrying ("+(attempt+1)+" of 9)…"),
   8+attempt*5);
  try{
   var ctl=(typeof AbortController!=="undefined")?new AbortController():null;
   var killer=ctl?setTimeout(function(){ctl.abort()},60000):0;
   var r=await fetch("https://iskandar-bot.bassnet553.workers.dev/transcript?v="+encodeURIComponent(id)+
     (attempt?"&retry="+attempt+"-"+Date.now():""),
     {headers:{"Accept":"application/json"},cache:attempt?"no-store":"default",
      signal:ctl?ctl.signal:undefined});
   if(killer)clearTimeout(killer);
   var j=await r.json().catch(function(){return null});
   if(j){
    var raw=j.text||j.transcript||j.captions||"";
    if(Array.isArray(raw))raw=raw.map(function(x){return typeof x==="string"?x:(x&&x.text)||""}).join("\n");
    if(Array.isArray(j.segments)&&!raw)raw=j.segments.map(function(x){return (x&&x.text)||""}).join("\n");
    serverTitle=j.title||serverTitle;serverDesc=j.description||j.desc||serverDesc;
    if(wordsOf(String(raw)).length>=30)return {title:serverTitle,description:serverDesc,raw:String(raw),from:"server"}}
  }catch(e){}
  if(attempt<8)await new Promise(function(r){setTimeout(r,1100)})}
 /* ترجمة يوتيوب مباشرة، إن سمح المتصفح */
 var title=serverTitle,description=serverDesc;
 try{var o=await skRace(fetch("https://www.youtube.com/oembed?format=json&url="+
   encodeURIComponent("https://www.youtube.com/watch?v="+id)),8000);
  if(o.ok){var oj=await o.json();title=title||oj.title||""}}catch(e){}
 var langs=lang==="en"?["en","ar"]:["ar","en"];
 for(var k=0;k<langs.length;k++){
  try{
   var c=await skRace(fetch("https://www.youtube.com/api/timedtext?v="+id+"&lang="+langs[k]),8000);
   if(!c.ok)continue;
   var xml=await c.text(),doc=new DOMParser().parseFromString(xml,"text/xml"),parts=[];
   doc.querySelectorAll("text").forEach(function(nd){parts.push(nd.textContent)});
   if(wordsOf(parts.join(" ")).length>=30)
    return {title:title,description:description,raw:parts.join("\n"),from:"captions"};
  }catch(e){}}
 return {title:title,description:description,raw:"",from:""}}
/* تفريغ محاضرة طويلة قد يكون 27 ألف كلمة بلا ترقيم. يُقطَّع هنا
   أجزاءً مرقّمة بعناوين من كلماته هو، على دفعات تتنفس بينها
   الواجهة، فلا يتجمد الهاتف ولا يظن الطالب أن الصفحة ماتت. */
async function skPrepareTranscript(raw,onP){
 var t=skCleanTranscript(raw);
 var words=t.split(/\s+/).filter(Boolean);
 if(words.length<1600)return t;
 var per=1150,out=[],total=Math.ceil(words.length/per);
 for(var i=0;i<total;i++){
  var chunk=words.slice(i*per,(i+1)*per);
  var fr={},disp={};
  chunk.forEach(function(w){if(!isContent(w)||w.length<4)return;
   var n=normWord(w);fr[n]=(fr[n]||0)+1;disp[n]=disp[n]||w});
  var top=Object.keys(fr).sort(function(a,b){return fr[b]-fr[a]}).slice(0,3)
   .map(function(k){return disp[k]});
  out.push("## "+L("الجزء ","Part ")+(i+1)+(top.length?": "+top.join(L("، ",", ")):"")+
   "\n\n"+chunk.join(" "));
  if(onP)onP(L("وصل التفريغ كاملاً ("+num(words.length)+" كلمة). أرتّبه أجزاءً للدرس والاختبار…",
    "Full transcript arrived. Organising it into lesson parts…"),55+(i+1)/total*32);
  await skTick()}
 return out.join("\n\n")}
async function summariseVideoLink(){
 var url=$("videoUrl").value.trim(),note=$("dictateNote");
 if(!url){note.innerHTML='<b>'+L("الصق رابط الفيديو أولاً.","Paste the video link first.")+'</b> '+L("مثال:","Example:")+' <span dir="ltr">youtube.com/watch?v=…</span>';$("videoUrl").focus();return}
 var yt=url.match(/(?:youtube\.com\/(?:watch\?[^#]*v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{6,})/),vimeo=url.match(/vimeo\.com\/(\d+)/);
 if($("pasteText").value.trim()&&wordsOf($("pasteText").value).length>=30){addPasted();return}
 if(!yt&&!vimeo){note.innerHTML='<b>'+L("ما عرفت هذا الرابط.","I did not recognise that link.")+'</b> '+L("أعطني رابط يوتيوب أو فيميو، أو الصق نص المحاضرة في الخانة بجانبه.","Give me a YouTube or Vimeo link, or paste the lecture text beside it.");return}
 var id=yt?yt[1]:vimeo[1];
 /* لا إطار فيديو الآن: تشغيله هو ما كان يخنق النت ويُسقط التفريغ */
 $("mediaBox").innerHTML="";
 var onP=function(m,p){skProgress(note,m,p)};
 onP(L("بدأت. أجلب التفريغ وحده أولاً، والفيديو تشغّله أنت متى شئت…","Started. Fetching the transcript on its own first…"),4);
 var title=$("pasteTitle").value.trim(),got={title:"",description:"",raw:""};
 if(yt)got=await skFetchTranscript(id,onP);
 title=title||got.title||"";
 if(title)$("pasteTitle").value=title;
 if(got.raw){
  var text=await skPrepareTranscript(got.raw,onP);
  onP(L("أبني الفصول والملخص والاختبارات والمختبر من كلام المحاضر نفسه…","Building chapters, summary, tests and the lab…"),92);
  await skTick();await skTick();
  var d=addDoc(title||L("محاضرة من يوتيوب","YouTube lecture"),L("فيديو مفرّغ","Transcribed video"),text);
  setActive(d.id);
  note.innerHTML='<div class="idea" style="margin:10px 0"><b>'+L("✓ جبت التفريغ كاملاً وصار درساً","✓ Full transcript fetched and turned into a lesson")+'</b>'+
   '<p>'+esc(title)+" · "+num(S.A?S.A.words:0)+" "+L("كلمة","words")+" · "+(S.A?S.A.sections.length:0)+" "+L("جزءاً. الفيديو نفسه ما شغّلته عمداً حتى لا يخنق نتّك — شغّله بالزر متى أردت.","parts. I did not auto-play the video, so it cannot choke your connection.")+'</p>'+
   '<div class="row" style="margin-top:10px"><button class="btn btn-teal btn-sm" type="button" id="skVidLesson">'+L("افتح الدرس","Open the lesson")+'</button>'+
   '<button class="btn btn-ghost btn-sm" type="button" id="skVidPlay">'+L("شغّل الفيديو هنا","Play the video here")+'</button></div></div>';
  $("skVidLesson").onclick=function(){show("lesson")};
  $("skVidPlay").onclick=function(){$("mediaBox").innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+id+'" title="video" allowfullscreen loading="lazy"></iframe>'};
  show("lesson");
  toast(esc(L("جبت تفريغ الفيديو كاملاً، وصار درساً وملخصاً واختبارات ومختبراً.","Full transcript fetched — lesson, summary, tests and lab are ready.")));
  award(30,L("الفيديو صار درساً وملخصاً واختبارات","The video is now a lesson, summary and tests"));return}
 note.innerHTML='<div class="idea" style="margin:10px 0"><b>'+esc(title||L("فيديوك جاهز","Your video is ready"))+'</b><p>'+
  L("حاولت تسع مرات بمهلة دقيقة لكل واحدة، وخادم المنصة وترجمة يوتيوب معاً، وهذا الفيديو لا تفريغ متاحاً له أو النت انقطع في الطريق. جرّب مرة أخرى أولاً، فغالباً تنجح، أو اختر:","I tried three times with a full minute each. Try once more first — it usually works — or choose:")+'</p>'+
  '<div class="row" style="margin:10px 0"><button class="btn btn-teal btn-sm" type="button" id="skVidRetry">'+L("حاول جلب التفريغ مرة أخرى","Retry the transcript")+'</button>'+
  '<button class="btn btn-ghost btn-sm" type="button" id="skTopic2">'+L("ابنِ لي درساً تأسيسياً في موضوعه","Build a foundation lesson on its topic")+'</button>'+
  '<button class="btn btn-ghost btn-sm" type="button" id="skPasteFocus2">'+L("عندي التفريغ، ألصقه بنفسي","I have the transcript")+"</button></div></div>";
 $("skVidRetry").onclick=function(){summariseVideoLink()};
 $("skTopic2").onclick=function(){skTopicLesson(title||url,got.description,url,note)};
 $("skPasteFocus2").onclick=function(){$("pasteText").focus();$("pasteText").scrollIntoView({behavior:"smooth",block:"center"})}}

/* ---------- ٢) خانة الموضوع: بحث موسّع من مصادر مفتوحة حقيقية ----------
   المادة الأساسية بفصولها كاملة تقريباً، ومقابلتها الدقيقة باللغة الأخرى
   عبر روابط اللغات (لا بحثاً عربياً في ويكيبيديا الإنجليزية كما كان)،
   ومواد مساندة، وكتب ويكي الكتب ومحاضرات ويكي الجامعة. التعريفات
   والعلاقات السببية والأمثلة جمل حرفية من المصادر برقم مصدرها، فالدقة
   هنا ليست وعداً بل طريقة البناء نفسها: لا جملة بلا مصدر. */
var SK_WIKI_SKIP=/^(مراجع|المراجع|انظر أيضاً|انظر أيضا|وصلات خارجية|روابط خارجية|ملاحظات|هوامش|قراءات إضافية|مصادر|الحواشي|فهرس|المحتويات|روابط|references|see also|external links|notes|further reading|bibliography|sources|contents|navigation)$/i;
var SK_PROJECTS={wikipedia:{ar:"ويكيبيديا العربية",en:"English Wikipedia"},
 wikibooks:{ar:"ويكي الكتب العربية",en:"English Wikibooks"},
 wikiversity:{ar:"ويكي الجامعة العربية",en:"English Wikiversity"}};
async function skWiki(lg,params,project,ms){
 var u="https://"+lg+"."+(project||"wikipedia")+".org/w/api.php?format=json&origin=*&"+params;
 var r=await skRace(fetch(u,{headers:{"Accept":"application/json"}}),ms||30000);
 if(!r.ok)throw Error("wiki "+r.status);
 return r.json()}
async function skWikiSearch(lg,q,n,project,ms){
 var j=await skWiki(lg,"action=query&list=search&srnamespace=0&srlimit="+(n||4)+
  "&srsearch="+encodeURIComponent(q),project,ms);
 return ((j.query||{}).search||[]).map(function(x){return x.title})}
async function skWikiPage(lg,title,introOnly,project,ms){
 project=project||"wikipedia";
 var other=lg==="ar"?"en":"ar";
 var j=await skWiki(lg,"action=query&redirects=1&prop=extracts%7Cinfo%7Crevisions"+
  (project==="wikipedia"?"%7Clanglinks":"")+
  "&explaintext=1&exsectionformat=wiki&exlimit=1"+(introOnly?"&exintro=1":"")+
  "&inprop=url&rvprop=timestamp&rvlimit=1&lllang="+other+"&lllimit=3&titles="+encodeURIComponent(title),project,ms);
 var pages=(j.query||{}).pages||{},p=pages[Object.keys(pages)[0]];
 if(!p||!p.extract)return null;
 var ll=(p.langlinks||[])[0];
 return {title:p.title,url:p.fullurl||("https://"+lg+"."+project+".org/wiki/"+encodeURIComponent(p.title.replace(/ /g,"_"))),
  extract:String(p.extract).replace(/\[\d+\]/g,""),lang:lg,project:project,
  counterpart:ll?ll["*"]:"",
  modified:((p.revisions||[])[0]||{}).timestamp||"",
  site:(SK_PROJECTS[project]||{})[lg]||project}}
function skTrimAtSentence(body,cap){
 if(body.length<=cap)return {body:body,trimmed:!1};
 var cut=body.slice(0,cap),k=Math.max(cut.lastIndexOf("\n\n"),cut.lastIndexOf(". "),cut.lastIndexOf("؟"),cut.lastIndexOf("\n"));
 return {body:(k>cap*.45?cut.slice(0,k+1):cut).trim(),trimmed:!0}}
function skWikiSections(extract,capSections,capChars){
 var parts=String(extract||"").split(/^==+\s*(.+?)\s*==+\s*$/m);
 var out=[];
 var intro=(parts[0]||"").trim();
 if(intro&&wordsOf(intro).length>=20)out.push({title:L("الفكرة الأساسية","The core idea"),body:intro,order:0});
 for(var i=1;i<parts.length;i+=2){
  var t=(parts[i]||"").trim().replace(/\s+/g," "),b=(parts[i+1]||"").trim();
  if(!t||!b||SK_WIKI_SKIP.test(t)||wordsOf(b).length<25)continue;
  out.push({title:t,body:b,order:out.length})}
 out=out.slice(0,capSections||14);
 out.forEach(function(s){
  var r=skTrimAtSentence(s.body,capChars||3600);s.body=r.body;s.trimmed=r.trimmed});
 return out}
function skNormText(t){return String(t||"").toLowerCase()
 .replace(/[ً-ٰٟ]/g,"").replace(/[إأآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/ؤ/g,"و").replace(/ئ/g,"ي")}
function skTermsOf(){var seen={},out=[];
 Array.prototype.slice.call(arguments).forEach(function(t){
  wordsOf(String(t||"")).forEach(function(w){
   if(!isContent(w)||w.length<3)return;
   var n=skNormText(w).replace(/^ال/,"");
   if(n.length>=3&&!seen[n]){seen[n]=1;out.push(n)}})});
 return out.slice(0,8)}
function skHits(text,terms){var n=skNormText(text),s=0,hit=0;
 terms.forEach(function(t){
  var c=n.split(t).length-1;
  if(c>0){hit++;s+=Math.min(c,6)}});
 return {score:s,hit:hit}}
/* أقسام المصدر المساند الأقرب للموضوع فعلاً، بترتيبها الأصلي.
   المصدر الذي لا يمسّ الموضوع يُترك، فلا تتضخم المنصة بحشو لا ينفع. */
function skPickSections(page,terms,maxSecs,capChars,seenBodies){
 var secs=skWikiSections(page.extract,40,capChars);
 var scored=secs.map(function(s){
  var th=skHits(s.title,terms),bh=skHits(s.body.slice(0,3000),terms);
  return {s:s,score:th.score*5+bh.score+(s.order===0?2:0),hit:Math.max(th.hit,bh.hit)}})
  .filter(function(x){
   if(x.hit<1||x.score<3)return !1;
   var k=skNormText(x.s.body).replace(/\s+/g," ").slice(0,180);
   if(seenBodies[k])return !1;seenBodies[k]=1;return !0});
 scored.sort(function(a,b){return b.score-a.score});
 var picked=scored.slice(0,maxSecs);
 picked.sort(function(a,b){return a.s.order-b.s.order});
 return {secs:picked.map(function(x){return x.s}),
  score:picked.reduce(function(a,x){return a+x.score},0)}}
async function skProjectPages(lg,project,q,nFetch){
 try{
  var titles=await skWikiSearch(lg,q,5,project,16000);
  titles=titles.filter(function(t){return !/^(تصنيف|قائمة|category|list of|index of)/i.test(t)}).slice(0,nFetch||2);
  var pages=await Promise.all(titles.map(function(t){
   return skWikiPage(lg,t,!1,project,18000).catch(function(){return null})}));
  return pages.filter(function(p){return p&&wordsOf(p.extract).length>=80});
 }catch(e){return []}}
/* جمل حرفية من المصادر: تعريف، أو سبب ونتيجة، أو مثال، أو شرط.
   كل جملة تحمل رقم مصدرها، والمكرر والغامض يُحذفان. */
function skMineSentences(used,regex,limit,terms){
 var seen={},out=[];
 used.forEach(function(u,ui){
  u.secs.forEach(function(s){
   splitSentences(s.body).forEach(function(sn){
    sn=sn.trim();
    if(sn.length<45||sn.length>460||!regex.test(sn))return;
    if(/https?:|انظر |راجع |^\d|\(بالإنجليزية/.test(sn))return;
    var k=skNormText(sn).replace(/[^؀-ۿa-z0-9 ]/g,"").replace(/\s+/g," ").slice(0,120);
    if(seen[k])return;seen[k]=1;
    var rel=skHits(sn,terms).score;
    out.push({text:sn,src:ui+1,srcTitle:u.page.title,lang:u.page.lang,
     score:rel*2+(ui===0?4:0)+(u.page.lang===(lang==="en"?"en":"ar")?3:0)-Math.abs(sn.length-180)/220})})})});
 out.sort(function(a,b){return b.score-a.score});
 /* لا يستولي مصدر واحد على كل النقاط إن كانت المصادر أخرى غنية */
 var per={},picked=[];
 out.forEach(function(x){
  if(picked.length>=limit)return;
  if((per[x.src]||0)>=Math.ceil(limit*.7)&&used.length>1)return;
  per[x.src]=(per[x.src]||0)+1;picked.push(x)});
 if(picked.length<limit)out.forEach(function(x){
  if(picked.length<limit&&picked.indexOf(x)<0)picked.push(x)});
 return picked}
function skDateAr(iso){
 if(!iso)return "";
 try{return new Intl.DateTimeFormat(lang==="en"?"en-GB":"ar",{year:"numeric",month:"long",day:"numeric"}).format(new Date(iso))}
 catch(e){return String(iso).slice(0,10)}}
/* زر المختبر يجب أن يبني، لا أن يفتح القسم ويترك الطالب أمام خانة فارغة.
   هذا هو الإصلاح: نفعّل الدرس نفسه، نحمّل المختبر إن لم يكن محمّلاً،
   نمسح أي مختبر قديم لدرس آخر، ثم نبني المشاهد من نص هذا الدرس. */
function skOpenLessonLab(docId){
 if(docId)setActive(docId);
 show("lab");
 skDo(["study","lab"],function(){
  LL.mode="current";LL.plan=null;LL.scene=0;LL.values={};LL.answers={};
  LL.status="";LL.statusErr=!1;
  if(typeof renderLessonLab==="function")renderLessonLab();
  llBuild()})}
async function skTopicSearch(){
 var q=($("topicInput").value||"").trim(),box=$("topicResult");
 if(q.length<2){box.innerHTML='<p class="hint"><b>'+L("اكتب اسم الدرس أو الموضوع أولاً","Write the lesson or topic first")+'</b> — '+L("مثال: التمثيل الضوئي، قوانين نيوتن، أمن الشبكات.","e.g. photosynthesis, Newton's laws.")+'</p>';$("topicInput").focus();return}
 var level=$("topicLevel")?$("topicLevel").value:"school";
 var btn=$("topicGo");if(btn)btn.disabled=!0;
 var onP=function(m,p){skProgress(box,m,p)};
 var caps=level==="uni"?{secs:20,chars:5200,sup:4,supChars:3400,mine:8}
  :level==="easy"?{secs:11,chars:3000,sup:2,supChars:2200,mine:5}
  :{secs:15,chars:4000,sup:3,supChars:2800,mine:7};
 try{
  var first=lang==="en"?"en":"ar",second=first==="ar"?"en":"ar";
  onP(L("أبحث عن «"+q+"» وأتحقق من المادة الأساسية أولاً…","Searching for “"+q+"” and checking the main article first…"),8);
  var titles=await skWikiSearch(first,q,8).catch(function(){return[]});
  titles=titles.filter(function(t){return !/^(تصنيف|قائمة|category|list of)/i.test(t)});
  var main=null,usedLang=first;
  for(var ti=0;ti<Math.min(3,titles.length);ti++){
   var cand=await skWikiPage(first,titles[ti],!1).catch(function(){return null});
   if(cand&&wordsOf(cand.extract).length>=120&&
      !/قد تشير|قد يُقصد|قد يقصد|صفحة توضيح|may refer to/i.test(cand.extract.slice(0,350))){main=cand;break}
   if(cand&&!main)main=cand}
  if(!main||wordsOf(main.extract).length<120){
   onP(L("ما وجدت مادة كافية بهذه اللغة، أجرّب اللغة الأخرى…","Not enough in this language, trying the other…"),20);
   var t2=await skWikiSearch(second,q,5).catch(function(){return[]});
   for(var tj=0;tj<Math.min(3,t2.length);tj++){
    var c2=await skWikiPage(second,t2[tj],!1).catch(function(){return null});
    if(c2&&wordsOf(c2.extract).length>=120){main=c2;usedLang=second;titles=t2;break}}}
  if(!main||wordsOf(main.extract).length<60){
   box.innerHTML='<div class="idea"><b>'+L("ما وجدت مادة موثوقة بهذا الاسم","No reliable article under that name")+'</b><p>'+
    L("جرّب اسماً أدق أو بصيغة الكتاب، مثل «تركيب ضوئي» بدل «النبات والشمس». ما أخترع لك شرحاً من عندي وألبسه ثوب العلم.","Try the textbook name for it. I will not invent an explanation and dress it up as science.")+'</p></div>';
   return}
  var other=usedLang==="ar"?"en":"ar";
  var terms=skTermsOf(q,main.title);
  onP(L("وجدت «"+main.title+"». الآن أوسّع البحث: مقابلتها باللغة الأخرى، ومواد مساندة، وكتب ومحاضرات مفتوحة…","Found “"+main.title+"”. Now widening the search: its counterpart, supporting articles, open textbooks and lectures…"),34);
  var supportTitles=titles.filter(function(t){return t!==main.title}).slice(0,3);
  var jobs=[
   main.counterpart?skWikiPage(other,main.counterpart,!1,"wikipedia",22000).catch(function(){return null}):Promise.resolve(null),
   Promise.all(supportTitles.map(function(t){
    return skWikiPage(usedLang,t,!1,"wikipedia",18000).catch(function(){return null})})),
   skProjectPages(usedLang,"wikibooks",q,2),
   skProjectPages(usedLang,"wikiversity",q,1),
   main.counterpart?skProjectPages(other,"wikibooks",main.counterpart,1):Promise.resolve([]),
   main.counterpart&&level!=="easy"?skProjectPages(other,"wikiversity",main.counterpart,1):Promise.resolve([])];
  var got=await Promise.all(jobs);
  onP(L("وصلت المصادر. أرتّب الفصول، وأستخرج التعريفات والأسباب والأمثلة بنصها من مصادرها…","Sources are in. Organising chapters and lifting definitions, causes and examples word for word…"),68);
  await skTick();
  var seenBodies={},mainSecs=skWikiSections(main.extract,caps.secs,caps.chars);
  if(!mainSecs.length)mainSecs=[{title:main.title,body:main.extract.slice(0,4000),order:0}];
  mainSecs.forEach(function(s){
   seenBodies[skNormText(s.body).replace(/\s+/g," ").slice(0,180)]=1});
  var used=[{page:main,secs:mainSecs,role:L("المادة الأساسية","Main article")}];
  var otherTerms=main.counterpart?skTermsOf(main.counterpart):terms;
  function addUsed(page,role,maxSecs,pageTerms,force){
   if(!page||used.length>=7)return;
   if(used.some(function(u){return u.page.url===page.url}))return;
   var picked=skPickSections(page,pageTerms||terms,maxSecs,caps.supChars,seenBodies);
   if(!picked.secs.length&&force){
    var fb=skWikiSections(page.extract,2,caps.supChars);
    if(fb.length)picked={secs:fb,score:1}}
   if(picked.secs.length)used.push({page:page,secs:picked.secs,role:role})}
  (got[1]||[]).forEach(function(p){addUsed(p,L("مادة مساندة توسّع المفاهيم المرتبطة","Supporting article"),caps.sup,terms)});
  (got[2]||[]).forEach(function(p){addUsed(p,L("كتاب دراسي مفتوح","Open textbook"),caps.sup,terms)});
  (got[3]||[]).forEach(function(p){addUsed(p,L("محاضرة أو درس جامعي مفتوح","Open lecture"),caps.sup,terms)});
  /* المقابلة الدقيقة باللغة الأخرى: مصدر التوسع الأغنى عادة، ويُستخدم
     في الشرح المبسط أيضاً ولو قرأ الطالب العربية وحدها */
  if(got[0])addUsed(got[0],usedLang==="ar"?L("المادة المقابلة بالإنجليزية، وهي أوسع عادة","The English counterpart, usually the fuller one")
   :L("المادة المقابلة بالعربية","The Arabic counterpart"),
   level==="uni"?6:4,otherTerms,!0);
  (got[4]||[]).forEach(function(p){addUsed(p,L("كتاب دراسي مفتوح باللغة الأخرى","Open textbook in the other language"),2,otherTerms)});
  (got[5]||[]).forEach(function(p){addUsed(p,L("درس جامعي مفتوح باللغة الأخرى","Open university lesson"),2,otherTerms)});
  var sources=used.map(function(u){return u.page});
  var allTerms=terms.concat(otherTerms);
  var guide=[
   {title:L("تعريفات ومصطلحات لا بد منها","Definitions you need"),
    hint:L("كما عرّفتها المصادر بنصها، ورقم كل جملة هو رقم مصدرها في آخر الدرس.","Exactly as the sources define them; each number is its source below."),
    items:skMineSentences(used,/(يُعرَّف|يعرّف|يُعرف|تعريف|يُقصد|يقصد بـ|المقصود|عبارة عن|تُسمى|تسمى|يُسمى|يسمى|تعني|يعني|هو عملية|هي عملية|هو مقدار|هي مقدار|هو نظام|هي ظاهرة|is defined as|refers to|is a process|is the process|is a measure|is a system|means that|known as|is called|consists of)/i,caps.mine,allTerms)},
   {title:L("كيف ولماذا: السبب والنتيجة","How and why: cause and effect"),
    hint:L("هذه الجمل التي تربط الفكرة ببعضها، وهي غالباً ما يُسأل عنه في الاختبار.","The sentences that tie the idea together — usually what exams ask about."),
    items:skMineSentences(used,/(لأن|بسبب|نتيجةً|نتيجة ل|لذلك|بالتالي|يؤدي إلى|تؤدي إلى|ينتج عن|تنتج|عندما|كلما|يعتمد على|تتأثر|يؤثر في|تؤثر في|يتسبب|يزيد من|ينقص من|because|therefore|as a result|leads to|results in|depends on|causes|increases when|decreases when|is affected by)/i,caps.mine+2,allTerms)},
   {title:L("أمثلة وتطبيقات من المصادر","Examples and applications from the sources"),
    hint:L("مثال حقيقي من مصدر، لا مثال أخترعه لك.","A real example from a source, not one I made up."),
    items:skMineSentences(used,/(على سبيل المثال|مثال على|من الأمثلة|مثلاً|يُستخدم|يستخدم في|تستخدم في|تُستخدم|تطبيق|في الحياة|في الطبيعة|في الطب|في الصناعة|for example|such as|used in|used to|application|in nature|in medicine|in everyday)/i,caps.mine,allTerms)},
   {title:L("شروط وحدود تنتبه لها","Conditions and limits to watch"),
    hint:L("أين تتوقف القاعدة أو تحتاج شرطاً، كما نبّهت المصادر.","Where the rule stops or needs a condition, as the sources warn."),
    items:skMineSentences(used,/(لكن |إلا أن|غير أن|بشرط أن|يشترط|فقط عندما|لا يحدث|استثناء|يختلف عن|بينما|في المقابل|however|except when|only when|unless|in contrast|whereas|limited by)/i,5,allTerms)},
   {title:L("أرقام وقوانين وردت في المصادر","Numbers and laws the sources state"),
    hint:L("أي رقم هنا منقول، فارجع لمصدره إن احتجت دقته الكاملة.","Every number here is quoted, so check its source if you need full precision."),
    items:skMineSentences(used,/(\d+\s*(٪|%|متر|كيلومتر|غرام|كيلوغرام|ثانية|دقيقة|ساعة|جول|نيوتن|واط|فولت|أمبير|درجة|مول|نانومتر|ميكرومتر|كيلوجول|km|kg|m\/s|nm|µm|mol|°C|K\b|J\b|N\b|W\b)|قانون|معادلة|equation|formula|=)/,6,allTerms)}
  ].filter(function(g){return g.items.length>=2});
  var today=new Date().toISOString();
  var srcLines=used.map(function(u,k){
   return (k+1)+". "+u.page.title+" — "+u.page.site+" ("+u.role+")"+
    (u.page.modified?L("، آخر تحديث "," · last updated ")+skDateAr(u.page.modified):"")+
    L("، اطّلعت عليه "," · accessed ")+skDateAr(today)+"\n"+u.page.url});
  /* نص المختبر: فصول الدرس وحدها، بلا روابط المصادر ولا كلامي عنه،
     حتى تخرج المشاهد من العلم نفسه لا من قائمة مراجع */
  /* سطر قصير وحده داخل الفصل (معادلة أو «وبناء على ذلك») ليس عنواناً،
     فيُلحم بفقرته حتى لا يخرج مشهد بعنوان غريب */
  var labBody=function(b){
   var out=[];
   String(b).split(/\n+/).map(function(x){return x.trim()}).filter(Boolean).forEach(function(line){
    if(out.length&&wordsOf(line).length<=7&&line.length<=80)out[out.length-1]+=" "+line;
    else out.push(line)});
   return out.join("\n\n")};
  var labParts=mainSecs.map(function(s){return "## "+s.title+"\n\n"+labBody(s.body)});
  /* المختبر من الدرس نفسه: فصوله وكتبه الدراسية. سيرة نيوتن توسّع
     ينفع في القراءة، لكنها ليست مشهداً في مختبر قوانين الحركة.
     المواد المساندة تدخل فقط إن كانت المادة الأساسية قصيرة. */
  used.slice(1).forEach(function(u){
   if(u.page.lang!==usedLang)return;
   if(u.page.project==="wikipedia"&&mainSecs.length>=6)return;
   u.secs.slice(0,u.page.project==="wikipedia"?2:3).forEach(function(s){
    labParts.push("## "+s.title+" — "+u.page.title+"\n\n"+labBody(s.body))})});
  var labText=labParts.join("\n\n");
  var docText=guide.map(function(g){
    return "## "+g.title+"\n\n"+g.items.map(function(x){return "- "+x.text+" ["+x.src+"]"}).join("\n")}).join("\n\n")+
   (guide.length?"\n\n":"")+
   used.map(function(u,k){
    return u.secs.map(function(s){
     return "## "+(k?s.title+" — "+u.page.title:s.title)+"\n\n"+s.body}).join("\n\n")}).join("\n\n")+
   "\n\n## "+L("من أين أخذت هذه المعلومات؟","Where did this information come from?")+"\n\n"+
   L("كل ما فوق من المصادر المفتوحة التالية كما هي منشورة: رتّبتها فصولاً، واختصرت الأقسام الطويلة جداً عند نهاية جملة ونبّهت على ذلك، وجمعت التعريفات والأسباب والأمثلة جملاً حرفية برقم مصدرها. ما أضفت معلومة من عندي. افتح أي رابط لتتحقق بنفسك وتقرأ المادة كاملة بمراجعها الأصلية.","Everything above comes from these open sources as published. I organised it into chapters, trimmed very long sections at a sentence end and said so, and gathered definitions, causes and examples as exact sentences with their source numbers. I added nothing of my own.")+
   "\n\n"+srcLines.join("\n\n");
  onP(L("أبني الدرس والاختبار، وأجهّز مختبر هذا الدرس نفسه…","Building the lesson and test, and preparing this lesson's own lab…"),90);
  await skTick();
  var d=addDoc(main.title,L("درس من بحث حي","Live-researched lesson"),docText,
   {labText:labText,researched:!0,topicQuery:q});
  setActive(d.id);
  if(typeof skWarm==="function")skWarm(["lab"]);
  var qs=(typeof buildQuestions==="function")?buildQuestions(12):[];
  var chapterCount=used.reduce(function(a,u){return a+u.secs.length},0);
  var labScenes=Math.max(1,Math.min(20,analyse(labText,main.title).sections.length));
  var actions=function(){
   return '<div class="row" style="margin:16px 0 6px">'+
   '<button class="btn btn-amber" type="button" data-topic-lab="1">'+L("مختبر من هذا الدرس","A lab from this lesson")+" · "+labScenes+" "+L("مشاهد","scenes")+'</button>'+
   '<button class="btn btn-teal" type="button" data-topic-quiz="1">'+L("اختبرني فيها الآن","Test me on it now")+(qs.length?" ("+Math.min(qs.length,10)+" "+L("أسئلة","questions")+")":"")+'</button>'+
   '<button class="btn btn-ghost" type="button" data-topic-reader="1">'+L("افتحها في القارئ","Open in the reader")+'</button></div>'};
  var secHtml=function(s,k,open,page){
   var rtl=page.lang!=="en";
   return '<details class="fold"'+(open?" open":"")+'><summary>'+esc(k)+'</summary>'+
    '<div class="in lesson-body" '+(rtl?'dir="rtl" lang="ar"':'dir="ltr" lang="en" style="text-align:left"')+'>'+
    s.body.split(/\n+/).filter(Boolean).map(function(p){return "<p>"+esc(p)+"</p>"}).join("")+
    (s.trimmed?'<p class="hint">'+L("اختصرت هذا القسم الطويل عند نهاية جملة حتى يبقى الدرس خفيفاً على نتّك، وكامله في رابط مصدره آخر الدرس.","I trimmed this long section at a sentence end to keep the lesson light; the full text is at its source link below.")+"</p>":"")+
    "</div></details>"};
  box.innerHTML=
   '<div class="panel" style="margin-top:18px;text-align:start">'+
   '<p class="hint">'+L("بحث حي موسّع","Expanded live research")+" · "+sources.length+" "+L("مصادر مفتوحة","open sources")+
    " · "+chapterCount+" "+L("فصلاً وقسماً","chapters and sections")+" · "+num(S.A.words)+" "+L("كلمة","words")+
    " · "+L("قراءة نحو ","about ")+S.A.readMin+" "+L("دقيقة","min")+'</p>'+
   '<h3 style="font-size:1.55rem">'+esc(main.title)+'</h3>'+
   '<p class="hint">'+L("بحثت في "+sources.map(function(s){return s.site}).filter(function(v,i,a){return a.indexOf(v)===i}).join("، ")+". التعريفات والأسباب والأمثلة جمل حرفية برقم مصدرها، فلا معلومة هنا بلا مصدر ترجع إليه.","I searched open sources in both languages. Definitions, causes and examples are exact sentences with their source numbers, so nothing here lacks a source you can check.")+"</p>"+
   actions()+
   '<div id="topicSimple"></div>'+
   guide.map(function(g){
    return '<div class="keybox" style="margin:16px 0"><b>'+esc(g.title)+'</b>'+
     '<p class="hint" style="margin-bottom:10px">'+esc(g.hint)+'</p><ul style="margin:0;padding-inline-start:20px;display:grid;gap:10px">'+
     g.items.map(function(x){
      return '<li '+(x.lang==="en"?'dir="ltr" lang="en" style="text-align:left"':'')+'>'+esc(x.text)+
       ' <span class="hint">['+x.src+"]</span></li>"}).join("")+"</ul></div>"}).join("")+
   '<h4 style="margin:22px 0 4px;font-size:1.15rem">'+L("فصول المادة الأساسية","The main article's chapters")+' <span class="hint">[1] '+esc(main.site)+"</span></h4>"+
   mainSecs.map(function(s,k){return secHtml(s,(k+1)+". "+s.title,k<2,main)}).join("")+
   used.slice(1).map(function(u,k){
    return '<h4 style="margin:24px 0 4px;font-size:1.1rem">'+L("توسّع: ","Going deeper: ")+esc(u.page.title)+
     ' <span class="hint">['+(k+2)+"] "+esc(u.page.site)+" · "+esc(u.role)+"</span></h4>"+
     u.secs.map(function(s,j){return secHtml(s,(j+1)+". "+s.title,!1,u.page)}).join("")}).join("")+
   actions()+
   '<div class="keybox" style="margin-top:18px"><b>'+L("من أين أخذت هذه المعلومات؟","Where did this information come from?")+'</b>'+
   '<p class="hint" style="margin-bottom:10px">'+L("الأرقام بين الأقواس في الدرس تشير إلى هذه القائمة. المادة الأساسية هي العمود، والباقي توسّع اخترت منه الأقسام الأقرب لموضوعك وتركت ما لا يمسّه، والأقسام الطويلة جداً مختصرة عند نهاية جملة مع التنبيه. افتح أي رابط لتتحقق بنفسك وتقرأ المادة كاملة بمراجعها الأصلية.","The bracketed numbers in the lesson point to this list. Open any link to verify it yourself and read the full article with its original references.")+'</p>'+
   '<ol style="margin:0;padding-inline-start:22px;display:grid;gap:10px">'+
   used.map(function(u){
    var s=u.page;
    return '<li><a href="'+esc(s.url)+'" target="_blank" rel="noopener"><b>'+esc(s.title)+'</b></a> — '+esc(s.site)+
     '<br><span class="hint">'+esc(u.role)+" · "+u.secs.length+" "+L("أقسام استخدمتها","sections used")+'</span>'+
     '<br><span class="hint">'+(s.modified?L("آخر تحديث للمادة: ","Last updated: ")+esc(skDateAr(s.modified))+" · ":"")+
     L("اطّلعت عليه اليوم: ","Accessed: ")+esc(skDateAr(today))+'</span>'+
     '<br><span class="hint" dir="ltr" style="overflow-wrap:anywhere">'+esc(s.url)+"</span></li>"}).join("")+
   "</ol></div></div>";
  box.querySelectorAll("[data-topic-reader]").forEach(function(b){
   b.onclick=function(){setActive(d.id);show("lesson")}});
  box.querySelectorAll("[data-topic-lab]").forEach(function(b){
   b.onclick=function(){
    b.disabled=!0;b.textContent=L("أبني مختبر هذا الدرس…","Building this lesson's lab…");
    skOpenLessonLab(d.id);
    setTimeout(function(){b.disabled=!1},2500)}});
  box.querySelectorAll("[data-topic-quiz]").forEach(function(b){
   b.onclick=function(){
    setActive(d.id);show("quiz");
    skDo(["practice"],function(){
     renderQuizStart();
     var q2=buildQuestions(12).slice(0,10);
     if(q2.length>=3)startQuiz(q2)})}});
  award(20,L("درس موسّع من بحث حي بمصادره","An expanded lesson from live research, with its sources"));
  box.scrollIntoView({behavior:"smooth",block:"start"});
  /* الشرح المبسط بالنموذج يأتي بعد الدرس ولا يعطّله، ومقيّد بالمصادر
     المرقّمة وحدها، فيستفيد من المادة الإنجليزية ويكتب بالعربية */
  skTopicSimplify(q,used,guide,level);
 }catch(e){
  box.innerHTML='<div class="idea"><b>'+L("ما وصل البحث هذه المرة","The search did not get through")+'</b><p>'+
   L("غالباً النت انقطع في الطريق. اضغط الزر مرة أخرى، وبحثك مكتوب كما هو.","Most likely the connection dropped. Press the button again — your topic is still written there.")+'</p></div>';
 }finally{if(btn)btn.disabled=!1}}
async function skTopicSimplify(q,used,guide,level){
 var el=$("topicSimple");if(!el)return;
 el.innerHTML='<p class="hint" style="margin:10px 0">'+L("الدرس كامل تحتك من مصادره. أكتب الآن شرحاً مبسطاً موسّعاً من هذه المصادر نفسها، العربية والإنجليزية معاً، وكل فقرة برقم مصدرها — إن تأخر النت فالدرس ما ينقصه شيء…","The full lesson is below. Writing an expanded plain explanation from these same numbered sources…")+'</p>';
 var who=level==="uni"?L("طالب جامعي يريد العمق والمصطلح الدقيق","a university student who wants depth and precise terms")
  :level==="easy"?L("طالب يبدأ من الصفر، بجمل قصيرة ومصطلح واحد في كل مرة","a student starting from zero, in short sentences")
  :L("طالب مدرسة يستعد لاختبار","a school student preparing for a test");
 try{
  /* مختارات ممثلة من كل مصدر، لا أول المصادر فقط، وعلى قدر ما يقبله الوسيط */
  var budget=8800,parts=[];
  used.forEach(function(u,k){
   var share=k===0?budget*.46:(budget*.54)/Math.max(1,used.length-1);
   var per=Math.max(280,Math.floor(share/Math.max(1,u.secs.length))-60);
   parts.push("["+(k+1)+"] "+u.page.title+" — "+u.page.site+"\n"+
    u.secs.map(function(s){return "## "+s.title+"\n"+skTrimAtSentence(s.body,per).body}).join("\n"))});
  var src=parts.join("\n\n").slice(0,9200);
  var r=await skRace(gemini(
   "اكتب شرحاً علمياً موسّعاً ودقيقاً لـ"+who+"، من المصادر المرقّمة أدناه وحدها، العربية والإنجليزية معاً. "+
   "قواعد الدقة، وهي أهم من جمال الأسلوب: لا معلومة ولا رقم ولا اسم ولا مثال من خارج المصادر، "+
   "واختم كل فقرة أو نقطة برقم مصدرها مثل [1] أو [1][4]، وإن اختلفت المصادر في نقطة فقل إنها اختلفت واعرض القولين، "+
   "وإن لم تذكر المصادر شيئاً يلزم القسم فاكتب «المصادر التي وجدتها لم تذكر هذا» بدل أن تكمّله من عندك. "+
   "لا تقدّم تبسيطك أو استنتاجك على أنه نص المصدر.\n"+
   "رتّب الشرح بهذه العناوين، واحذف أي عنوان لا تسنده المصادر:\n"+
   "## الفكرة ببساطة\n## تعريفات لا بد منها\n## كيف يحدث؟ خطوة خطوة\n"+
   "## لماذا يحدث؟ السبب والنتيجة\n## مثال أو أرقام تثبّت الفكرة\n"+
   "## شروط وحدود وما يلتبس على الطلاب\n## خلاصة تحفظها ليلة الاختبار\n"+
   "اشرح بعمق: اربط الخطوات ببعضها، وبيّن ما الذي يتغير إن تغيّر شرط، وعرّف كل مصطلح جديد أول مرة يظهر. "+
   "ترجم ما تأخذه من المصدر الإنجليزي إلى لغة الطالب مع إبقاء المصطلح الإنجليزي بين قوسين عند الحاجة. "+
   "بلا مقدمات إنشائية وبلا تكرار، وبلغة الطالب نفسه.\n\nالموضوع: "+q+"\n\nالمصادر:\n\"\"\"\n"+src+"\n\"\"\"",
   {max:4096,temp:.2,_timed:1}),90000);
  if(!$("topicSimple"))return;
  if(r&&wordsOf(r).length>=80){
   $("topicSimple").innerHTML='<div class="idea"><b>'+L("الشرح المبسط الموسّع، وكل فقرة بمصدرها","The expanded explanation, every paragraph sourced")+'</b>'+
    '<p class="hint">'+L("كتبته من المصادر المرقّمة آخر الدرس وحدها، والأرقام بين الأقواس ترجعك إليها. النص الأصلي تحت هذا الشرح كما نشرته المصادر، وهو المرجع إن اختلف عليك شيء.","Written only from the numbered sources below. The original text follows it exactly as published, and that is the reference if anything seems off.")+'</p>'+
    '<div class="lesson-body">'+mdToHtml(r)+"</div></div>"}
  else $("topicSimple").innerHTML="";
 }catch(e){
  if($("topicSimple"))$("topicSimple").innerHTML='<p class="hint" style="margin:10px 0">'+
   L("نموذج المنصة ما ردّ هذه المرة، فبقي الدرس كاملاً كما نشرته مصادره، بتعريفاته وأسبابه وأمثلته وأرقامها — وهو الأصل الذي كان سيبسّطه أصلاً.","The model did not answer this time, so the lesson stays complete exactly as its sources published it, definitions, causes, examples and all.")+"</p>"}}
