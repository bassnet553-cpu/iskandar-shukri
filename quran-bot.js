// بوت نشر الآيات والتحفيز والجبر — بوت مستقل يصنع منشوراته بنفسه من مخزونه الأصلي
// لا يعيد توجيه محتوى من أي قناة. إعادة توجيه رسالة من قناة المستخدم للتعريف بالقناة فقط عند الربط.
const VERSION="quran-poster-8";
const BOT_USERNAME="IskandarNoorBot";
const esc=s=>String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
async function tg(env,method,body){const r=await fetch(`https://api.telegram.org/bot${env.TELEGRAM_TOKEN}/${method}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});return r.json().catch(()=>({ok:false}))}
async function send(env,chat_id,text,keyboard){
 const r=await tg(env,"sendMessage",{chat_id,text,parse_mode:"HTML",disable_web_page_preview:true,...(keyboard?{reply_markup:{inline_keyboard:keyboard}}:{})});
 if(r&&r.ok)return r;
 if(keyboard){const plain=keyboard.map(row=>row.map(({style,...b})=>b));const r2=await tg(env,"sendMessage",{chat_id,text,parse_mode:"HTML",disable_web_page_preview:true,reply_markup:{inline_keyboard:plain}});if(r2&&r2.ok)return r2}
 return tg(env,"sendMessage",{chat_id,text:text.replace(/<[^>]+>/g,""),disable_web_page_preview:true});
}
const BACK=[[{text:"🏠 الرئيسية",callback_data:"home",style:"primary"}]];
const modes=new Map();
// ===== نشر الآيات والتحفيز والجبر — نصوص أصلية وآيات بمرجعها، دون تكرار لكل قناة =====
const VERSES=[
["إِنَّ اللَّهَ مَعَ الصَّابِرِينَ","البقرة",153],["فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ","البقرة",152],
["وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ","البقرة",186],["وَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ","البقرة",216],
["لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا","البقرة",286],["وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ","آل عمران",139],
["إِن يَنصُرْكُمُ اللَّهُ فَلَا غَالِبَ لَكُمْ","آل عمران",160],["حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ","آل عمران",173],
["وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ","الأعراف",156],["قُل لَّن يُصِيبَنَا إِلَّا مَا كَتَبَ اللَّهُ لَنَا هُوَ مَوْلَانَا","التوبة",51],
["أَلَا إِنَّ أَوْلِيَاءَ اللَّهِ لَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ","يونس",62],["وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ عَلَيْهِ تَوَكَّلْتُ وَإِلَيْهِ أُنِيبُ","هود",88],
["إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ","يوسف",86],["إِنَّهُ لَا يَيْأَسُ مِن رَّوْحِ اللَّهِ إِلَّا الْقَوْمُ الْكَافِرُونَ","يوسف",87],
["أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ","الرعد",28],["لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ","إبراهيم",7],
["مَنْ عَمِلَ صَالِحًا مِّن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَلَنُحْيِيَنَّهُ حَيَاةً طَيِّبَةً","النحل",97],
["وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِّلْمُؤْمِنِينَ","الإسراء",82],
["الْمَالُ وَالْبَنُونَ زِينَةُ الْحَيَاةِ الدُّنْيَا وَالْبَاقِيَاتُ الصَّالِحَاتُ خَيْرٌ عِندَ رَبِّكَ ثَوَابًا وَخَيْرٌ أَمَلًا","الكهف",46],
["وَقُل رَّبِّ زِدْنِي عِلْمًا","طه",114],["لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ","الأنبياء",87],
["فَاسْتَجَبْنَا لَهُ وَنَجَّيْنَاهُ مِنَ الْغَمِّ ۚ وَكَذَٰلِكَ نُنجِي الْمُؤْمِنِينَ","الأنبياء",88],
["وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ","الشعراء",80],["أَمَّن يُجِيبُ الْمُضْطَرَّ إِذَا دَعَاهُ وَيَكْشِفُ السُّوءَ","النمل",62],
["رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ","القصص",24],["وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا","العنكبوت",69],
["فَاصْبِرْ إِنَّ وَعْدَ اللَّهِ حَقٌّ","الروم",60],["وَتَوَكَّلْ عَلَى اللَّهِ ۚ وَكَفَىٰ بِاللَّهِ وَكِيلًا","الأحزاب",3],
["مَّا يَفْتَحِ اللَّهُ لِلنَّاسِ مِن رَّحْمَةٍ فَلَا مُمْسِكَ لَهَا","فاطر",2],
["إِنَّمَا أَمْرُهُ إِذَا أَرَادَ شَيْئًا أَن يَقُولَ لَهُ كُن فَيَكُونُ","يس",82],
["إِنَّمَا يُوَفَّى الصَّابِرُونَ أَجْرَهُم بِغَيْرِ حِسَابٍ","الزمر",10],
["قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ","الزمر",53],
["وَأُفَوِّضُ أَمْرِي إِلَى اللَّهِ","غافر",44],["وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ","غافر",60],
["إِنَّ الَّذِينَ قَالُوا رَبُّنَا اللَّهُ ثُمَّ اسْتَقَامُوا تَتَنَزَّلُ عَلَيْهِمُ الْمَلَائِكَةُ أَلَّا تَخَافُوا وَلَا تَحْزَنُوا","فصلت",30],
["اللَّهُ لَطِيفٌ بِعِبَادِهِ","الشورى",19],["إِن تَنصُرُوا اللَّهَ يَنصُرْكُمْ وَيُثَبِّتْ أَقْدَامَكُمْ","محمد",7],
["هُوَ الَّذِي أَنزَلَ السَّكِينَةَ فِي قُلُوبِ الْمُؤْمِنِينَ","الفتح",4],["وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ","ق",16],
["إِنَّ اللَّهَ هُوَ الرَّزَّاقُ ذُو الْقُوَّةِ الْمَتِينُ","الذاريات",58],["وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَىٰ","النجم",39],
["فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ","الرحمن",13],["وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ","الحديد",4],
["يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ","المجادلة",11],
["مَا أَصَابَ مِن مُّصِيبَةٍ إِلَّا بِإِذْنِ اللَّهِ ۗ وَمَن يُؤْمِن بِاللَّهِ يَهْدِ قَلْبَهُ","التغابن",11],
["وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا","الطلاق",2],["وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ","الطلاق",3],
["سَيَجْعَلُ اللَّهُ بَعْدَ عُسْرٍ يُسْرًا","الطلاق",7],["تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ","الملك",1],
["هُوَ الَّذِي جَعَلَ لَكُمُ الْأَرْضَ ذَلُولًا فَامْشُوا فِي مَنَاكِبِهَا وَكُلُوا مِن رِّزْقِهِ","الملك",15],
["فَقُلْتُ اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا","نوح",10],["وَاذْكُرِ اسْمَ رَبِّكَ وَتَبَتَّلْ إِلَيْهِ تَبْتِيلًا","المزمل",8],
["يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ ارْجِعِي إِلَىٰ رَبِّكِ رَاضِيَةً مَّرْضِيَّةً","الفجر","27-28"],
["مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ","الضحى",3],["وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ","الضحى",5],
["وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ","الضحى",11],["فَإِنَّ مَعَ الْعُسْرِ يُسْرًا إِنَّ مَعَ الْعُسْرِ يُسْرًا","الشرح","5-6"],
["اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ","العلق",1],["لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ","القدر",3],
["فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ","الزلزلة",7],
["إِنَّ الْإِنسَانَ لَفِي خُسْرٍ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ","العصر","2-3"],
["قُلْ هُوَ اللَّهُ أَحَدٌ","الإخلاص",1]];
const MOTIV_OPEN=["ابدأ بخطوة صغيرة اليوم","لا تنتظر الكمال لتبدأ","تعبك اليوم بذرة غدك","كل يوم جديد فرصة جديدة","ثباتك أهم من سرعتك","اصبر على الطريق ولو طال","قيمتك لا تقاس بيوم عابر","اجعل نيتك قوية وخطوتك ثابتة","ما ضاع جهد صادق أبداً","ارفع رأسك وواصل بهدوء","النجاح يحب من يعود بعد التعثر","وقتك أمانة فلا تتركه للفراغ"];
const MOTIV_CORE=["وركّز على ما تستطيع فعله الآن لا على ما فات","فالتقدم البطيء تقدم ما دمت لا تقف","واستعن بالله ثم خذ بالأسباب","فالأبواب تفتح لمن يطرقها بصبر","ولا تقارن بدايتك بمواسم حصاد غيرك","واجعل لك ورداً من الذكر يثبت قلبك","فرب خطوة خفية غيّرت العمر كله","وتذكّر أن الله يرى سعيك ولو لم يره الناس","واكتب هدفك واعمل له كل يوم قليلاً","فالعادة الصغيرة تصنع أثراً كبيراً","ولا تدع كلام المحبطين يسرق همتك","واختم يومك بشكر الله على ما أتممت"];
const JABR_OPEN=["يا صاحب القلب المتعب","لمن ضاق صدره اليوم","رسالة لقلبك قبل عينك","لا تحزن وربك قريب","مهما طال الليل","جبر الله قلبك","طمئن قلبك قليلاً","لمن ينتظر فرجاً","أنت لست وحدك","صبرك لم يضع","دمعتك عند الله غالية","سيأتيك العوض أجمل مما تتوقع"];
const JABR_CORE=["فالله يعلم ما في صدرك وسيجبرك جبراً يليق بكرمه","فما أغلق باب إلا وفتح الله أبواباً أرحم","واستودع الله همّك فهو أرحم بك من نفسك","فالفرج قد يكون أقرب مما تظن","واذكر الله يطمئن قلبك وتهون عليك الدنيا","فربك لا ينسى عبداً رفع يديه بصدق","وما كسرك اليوم قد يكون بداية قوتك غداً","فاصبر صبراً جميلاً وانتظر لطف الله","فالله مع الصابرين وهو نعم المولى ونعم النصير","وسيعوضك الله عن كل ألم رضاً وسكينة","فلا تيأس من روح الله ورحمته واسعة","واجعل دعاءك سلاحك وثقتك بالله زادك"];
const SALAWAT_OPEN=["صلّوا على من أنار الكون ﷺ","صلّوا على من سيتباهى بنا يوم القيامة ﷺ","صلّوا على خير من وطئ الثرى ﷺ","صلّوا على نبي الرحمة والهدى ﷺ","صلّوا على من أخرجنا من الظلمات إلى النور ﷺ","صلّوا على الشفيع المشفّع ﷺ","صلّوا على صاحب الخلق العظيم ﷺ","صلّوا على من بكى شوقاً لرؤيتنا ﷺ","صلّوا على سيد الأولين والآخرين ﷺ","صلّوا على من علّمنا الحب والرحمة ﷺ","صلّوا على إمام المرسلين ﷺ","صلّوا على من جعله الله رحمة للعالمين ﷺ"];
const SALAWAT_CORE=["اللهم صلِّ وسلّم وبارك عليه وعلى آله وصحبه أجمعين","فمن صلّى عليه صلاة صلّى الله عليه بها عشراً","واجعلها نوراً لقلبك وسبباً لقربك منه يوم القيامة","اللهم ارزقنا شفاعته ومرافقته في الفردوس الأعلى","وعطّروا ألسنتكم بالصلاة والسلام عليه","اللهم اجمعنا به في جنات النعيم","فالصلاة عليه حياة للقلوب وطمأنينة للأرواح","اللهم صلِّ عليه عدد ما ذكره الذاكرون وغفل عن ذكره الغافلون","واجعل لنا بها فرجاً وشفاءً وجبراً","اللهم اسقنا من حوضه شربة لا نظمأ بعدها أبداً","فأكثروا من الصلاة عليه في كل حين","اللهم صلِّ وسلّم عليه في الأولين والآخرين"];
const Q_TEMPLATES=[
 (e,t,b)=>`${e} <b>${t}</b>\n\n<blockquote>${b}</blockquote>`,
 (e,t,b)=>`${e} <b>${t}</b>\n\n${b}\n\n🌿 شاركها لعلها تجبر قلباً.`,
 (e,t,b)=>`✨ ${e} <b>${t}</b> ✨\n\n<blockquote expandable>${b}</blockquote>`,
 (e,t,b)=>`${e} <b>${t}</b>\n➖➖➖\n${b}`,
 (e,t,b)=>`🌙 ${e} <b>${t}</b>\n\n${b}\n\n🤲 اللهم اجعلها نوراً لقلوبنا.`,
 (e,t,b)=>`${e} <b>${t}</b>\n\n<blockquote>${b}</blockquote>\n\n💚 تذكير لطيف لليوم.`];
const Q_TYPES={verse:["📖","آية"],motiv:["🔥","تحفيز"],jabr:["💚","جبر خاطر"],salawat:["🤍","صلاة على النبي"]};
function qStock(type){
 const out=[];
 if(type==="verse")VERSES.forEach((v,i)=>Q_TEMPLATES.forEach((t,j)=>out.push({id:`v${i}-${j}`,text:t("📖","آية من القرآن",`﴿${v[0]}﴾\n— سورة ${v[1]}، الآية ${v[2]}`)})));
 if(type==="motiv")MOTIV_OPEN.forEach((a,i)=>MOTIV_CORE.forEach((b,j)=>{const k=(i*MOTIV_CORE.length+j)%Q_TEMPLATES.length;out.push({id:`m${i}-${j}`,text:Q_TEMPLATES[k]("🔥","تحفيز",`${a}، ${b}.`)})}));
 if(type==="jabr")JABR_OPEN.forEach((a,i)=>JABR_CORE.forEach((b,j)=>{const k=(i*JABR_CORE.length+j)%Q_TEMPLATES.length;out.push({id:`j${i}-${j}`,text:Q_TEMPLATES[k]("💚","جبر خاطر",`${a}، ${b}.`)})}));
 if(type==="salawat")SALAWAT_OPEN.forEach((a,i)=>SALAWAT_CORE.forEach((b,j)=>{const k=(i*SALAWAT_CORE.length+j)%Q_TEMPLATES.length;out.push({id:`s${i}-${j}`,text:Q_TEMPLATES[k]("🤍","صلاة على النبي ﷺ",`${a}، ${b}.`)})}));
 return out;
}
const qMem=new Map();
const qKv=env=>env.QURAN_KV||null;
async function qGet(env,key,def){const kv=qKv(env);if(kv){try{const v=await kv.get(key,"json");return v??def}catch{return def}}return qMem.has(key)?qMem.get(key):def}
async function qPut(env,key,val){const kv=qKv(env);if(kv){await kv.put(key,JSON.stringify(val));return}qMem.set(key,val)}
const qHash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h.toString(36)};
const Q_RENEW=["تذكير متجدد لقلبك اليوم.","بصياغة جديدة ونور يتجدد.","رسالة اليوم بثوب جديد.","جدد نيتك وابدأ من هنا.","نور جديد لخطوتك القادمة.","تذكير لطيف يتجدد ولا ينقطع."];
async function qPick(env,scope,type){
 const usedKey=`quran:used:${scope}:${type}`,cycleKey=`quran:cycle:${scope}:${type}`;
 let cycle=await qGet(env,cycleKey,0);
 const stockFor=c=>qStock(type).map(x=>c?{id:`${x.id}-c${c}`,text:`${x.text}\n\n🌿 ${Q_RENEW[(c-1)%Q_RENEW.length]}`}:x);
 let used=new Set(await qGet(env,usedKey,[]));
 let left=stockFor(cycle).filter(x=>!used.has(x.id)&&!used.has(qHash(x.text)));
 if(!left.length){cycle++;used=new Set();await qPut(env,cycleKey,cycle);left=stockFor(cycle)}
 const item=left[Math.floor(Math.random()*left.length)];
 used.add(item.id);used.add(qHash(item.text));
 await qPut(env,usedKey,[...used]);
 return item;
}
async function qUsers(env){return qGet(env,"quran:users",[])}
async function qUser(env,id){return qGet(env,`quran:user:${id}`,null)}
async function qSaveUser(env,u){await qPut(env,`quran:user:${u.id}`,u);const ids=await qUsers(env);if(!ids.includes(u.id)){ids.push(u.id);await qPut(env,"quran:users",ids)}}
async function qRegisterUser(env,userId,chatId){
 if(!userId||!chatId)return null;
 let u=await qUser(env,userId);
 if(!u)u={id:userId,chat:chatId,enabled:true,last:0,rot:0,joined:Date.now(),firstDone:false};
 u.chat=chatId;await qSaveUser(env,u);return u;
}
async function qChannels(env){return qGet(env,"quran:channels",[])}
async function qChannel(env,id){return qGet(env,`quran:channel:${id}`,null)}
async function qSaveChannel(env,c){await qPut(env,`quran:channel:${c.id}`,c);const ids=await qChannels(env);if(!ids.includes(c.id)){ids.push(c.id);await qPut(env,"quran:channels",ids)}}
async function qDestinations(env,userId){const out=[];for(const id of await qChannels(env)){const c=await qChannel(env,id);if(c&&c.owner===userId)out.push(c)}return out}
async function qRegisterDestination(env,chat,owner){
 let c=await qChannel(env,chat.id);
 if(!c)c={id:chat.id,title:chat.title||"",owner,enabled:true,interval:3,types:{verse:true,motiv:true,jabr:true,salawat:true},last:0,rot:0,kind:chat.type};
 c.title=chat.title||c.title;c.kind=chat.type;if(owner)c.owner=owner;c.enabled=true;
 await qSaveChannel(env,c);return c;
}
async function qUserChannel(env,userId){for(const id of await qChannels(env)){const c=await qChannel(env,id);if(c&&c.owner===userId){if(c.types&&c.types.salawat===undefined){c.types.salawat=true;await qSaveChannel(env,c)}return c}}return null}
const Q_HOME_KB=[[{text:"📖 آية الآن",callback_data:"q:now:verse",style:"success"},{text:"🔥 تحفيز الآن",callback_data:"q:now:motiv",style:"primary"}],
[{text:"💚 جبر الآن",callback_data:"q:now:jabr",style:"success"},{text:"🤍 صلاة على النبي الآن",callback_data:"q:now:salawat",style:"primary"}],
[{text:"📢 قناتي",callback_data:"q:channel",style:"primary"},{text:"⚙️ إعدادات النشر",callback_data:"q:settings",style:"success"}],
[{text:"➕ أضفني لقناة",url:`https://t.me/${BOT_USERNAME}?startchannel=true`,style:"success"},{text:"➕ أضفني لمجموعة",url:`https://t.me/${BOT_USERNAME}?startgroup=true`,style:"primary"}],
[{text:"❓ مساعدة",callback_data:"q:help",style:"primary"}],...BACK];
async function qHome(env,chat){modes.set(chat,"quran");return send(env,chat,"🌿 <b>نشر الآيات والجبر</b>\n\nآيات بمرجعها وتحفيز وجبر خاطر وصلاة على النبي ﷺ بنصوص أصلية. أرسل لك منشوراً جديداً تلقائياً كل 3 ساعات هنا دون قناة ودون توقف، وتتجدد المنشورات عندك. ربط قناة اختياري.",Q_HOME_KB)}
async function qNow(env,chat,type){
 const item=await qPick(env,`chat${chat}`,type);
 if(!item)return send(env,chat,"🌿 جرّب مرة أخرى بعد قليل.",Q_HOME_KB);
 return send(env,chat,item.text,Q_HOME_KB);
}
const qDestLabel=c=>`${c.enabled?"✅":"⏸"} ${String(c.title||c.id).slice(0,38)} — كل ${c.interval} ساعة`;
async function qChannelView(env,chat,userId){
 const ds=await qDestinations(env,userId);
 if(!ds.length)return send(env,chat,"📢 <b>قناتي ومجموعتي</b>\n\nما ربطت قناة أو مجموعة بعد.\n1) اضغط زر «أضفني لقناة» أو «أضفني لمجموعة» واجعله مشرفاً بصلاحية نشر الرسائل، وسيبدأ النشر تلقائياً كل 3 ساعات.\n2) أو أعد توجيه رسالة من قناتك إلى هنا، أو اكتب يوزرها.\nلن أنشر في أي مكان دون إضافتك وإذن مشرفيه. للإيقاف: من إعدادات النشر هنا، أو اكتب /stop داخل المجموعة/القناة.",Q_HOME_KB);
 const lines=ds.map((c,i)=>`${i+1}) <b>${esc(c.title||c.id)}</b>\nالنشر: ${c.enabled?"مفعّل ✅":"موقوف ⏸"} — كل ${c.interval} ساعة\nالأنواع: ${Object.keys(Q_TYPES).filter(t=>c.types&&c.types[t]).map(t=>Q_TYPES[t][1]).join("، ")||"لا شيء"}`).join("\n\n");
 const kb=ds.map(c=>[{text:`⚙️ ${qDestLabel(c)}`,callback_data:`q:settings:${c.id}`,style:"primary"}]);
 kb.push(...BACK);
 return send(env,chat,`📢 <b>قنواتي ومجموعاتي (${ds.length})</b>\n\n${lines}\n\nاضغط أي قناة لتعديل نشرها وحدها دون بقية قنواتك.`,kb);
}
async function qSettings(env,chat,userId,selectedId){
 const u=await qRegisterUser(env,userId,chat);
 const ds=await qDestinations(env,userId);
 let c=ds.find(d=>String(d.id)===String(selectedId))||(ds.length===1?ds[0]:null);
 if(c&&c.types&&c.types.salawat===undefined){c.types.salawat=true;await qSaveChannel(env,c)}
 const kb=[[{text:u.enabled?"⏸ إيقاف رسائلي كل 3 ساعات":"▶️ تشغيل رسائلي كل 3 ساعات",callback_data:"q:utoggle",style:u.enabled?"danger":"success"}]];
 if(ds.length>1)for(const d of ds)kb.push([{text:`${c&&d.id===c.id?"👉 ":""}${qDestLabel(d)}`,callback_data:`q:settings:${d.id}`,style:c&&d.id===c.id?"success":"primary"}]);
 if(c){
  kb.push([{text:c.enabled?`⏸ إيقاف نشر «${String(c.title||c.id).slice(0,30)}»`:`▶️ تشغيل نشر «${String(c.title||c.id).slice(0,30)}»`,callback_data:`q:toggle:${c.id}`,style:c.enabled?"danger":"success"}],
  [1,3,6,12,24].map(h=>({text:`${c.interval===h?"✅ ":""}كل ${h} ساعة`,callback_data:`q:int:${c.id}:${h}`,style:c.interval===h?"success":"primary"})),
  [{text:"✏️ عدد ساعات مخصص لهذه القناة",callback_data:`q:int:${c.id}:custom`,style:"primary"}],
  Object.keys(Q_TYPES).map(t=>({text:`${c.types&&c.types[t]?"✅":"⬜"} ${Q_TYPES[t][1]}`,callback_data:`q:type:${c.id}:${t}`,style:c.types&&c.types[t]?"success":"danger"})));
 }
 kb.push(...BACK);
 const destText=!ds.length?"":c?`\n\nتعدّل الآن: <b>${esc(c.title||c.id)}</b> — ${c.enabled?"مفعّلة":"موقوفة"} كل ${c.interval} ساعة.${ds.length>1?" التعديل يخص هذه القناة وحدها، وبقية قنواتك لا تتغير.":""}`:`\n\nعندك ${ds.length} قنوات/مجموعات. اختر واحدة من الأزرار فوق لتعديل نشرها وحدها.`;
 return send(env,chat,`⚙️ <b>إعدادات النشر</b>\n\nرسائلك هنا: ${u.enabled?"مفعّلة ✅ منشور جديد كل 3 ساعات (آية/تحفيز/جبر/صلاة على النبي بالتناوب) دون توقف":"موقوفة ⏸"}\nلا تحتاج قناة، والمنشورات تتجدد عند نفاد أي نوع بدل التكرار أو التوقف.${destText}`,kb);
}
async function qLink(env,msg){
 const chat=msg.chat.id,fc=msg.forward_from_chat;
 if(!fc||fc.type!=="channel")return false;
 const userId=msg.from&&msg.from.id;
 const member=await tg(env,"getChatMember",{chat_id:fc.id,user_id:userId});
 const st=member&&member.result&&member.result.status;
 if(!["creator","administrator"].includes(st))return send(env,chat,"⛔ ما قدرت أتحقق أنك مالك أو مشرف في هذه القناة، فما ربطتها. اجعل نفسك مشرفاً ثم أعد توجيه رسالة منها.",Q_HOME_KB);
 const me=await tg(env,"getMe",{});
 const botId=me&&me.result&&me.result.id;
 const bm=botId?await tg(env,"getChatMember",{chat_id:fc.id,user_id:botId}):null;
 const bst=bm&&bm.result&&bm.result.status;
 if(!["creator","administrator"].includes(bst))return send(env,chat,"⛔ البوت ليس مشرفاً في قناتك بعد. اجعله مشرفاً بصلاحية نشر الرسائل، ثم أعد توجيه رسالة من القناة.",Q_HOME_KB);
 let c=await qChannel(env,fc.id);
 if(!c)c={id:fc.id,title:fc.title||"",owner:userId,enabled:true,interval:3,types:{verse:true,motiv:true,jabr:true,salawat:true},last:0,rot:0,exhaustedNotified:false};
 c.title=fc.title||c.title;c.owner=userId;
 await qSaveChannel(env,c);
 return send(env,chat,`✅ ربطت قناتك <b>${esc(c.title)}</b>.\nالنشر مفعّل كل ${c.interval} ساعة (آية/تحفيز/جبر/صلاة على النبي بالتناوب) ودون تكرار أبداً. عدّل من إعدادات النشر.`,Q_HOME_KB);
}
async function qPublishDue(env,nowMs=Date.now()){
 const out=[];
 for(const uid of await qUsers(env)){
  const u=await qUser(env,uid);if(!u||!u.enabled)continue;
  const firstDue=!u.firstDone&&!u.rot&&u.joined&&nowMs-u.joined>=2*3600*1000;
  if(u.last&&!firstDue&&nowMs-u.last<3*3600*1000){out.push({user:uid,skipped:"not-due"});continue}
  const types=Object.keys(Q_TYPES),type=types[(u.rot||0)%types.length];
  const item=await qPick(env,`user${u.id}`,type);
  const r=item?await send(env,u.chat,item.text):null;
  if(r&&r.ok){u.last=nowMs;u.firstDone=true;u.rot=((u.rot||0)+1)%types.length;await qSaveUser(env,u);out.push({user:uid,sent:type})}
  else out.push({user:uid,skipped:"send-failed"});
 }
 for(const id of await qChannels(env)){
  const c=await qChannel(env,id);if(!c||!c.enabled)continue;if(c.types&&c.types.salawat===undefined)c.types.salawat=true;
  if(nowMs-(c.last||0)<c.interval*3600*1000){out.push({id,skipped:"not-due"});continue}
  const types=Object.keys(Q_TYPES).filter(t=>c.types[t]);
  let sent=null;
  for(let k=0;k<types.length;k++){
   const type=types[(c.rot+k)%types.length];
   const item=await qPick(env,`chan${c.id}`,type);
   if(item){const r=await send(env,c.id,item.text);if(r&&r.ok){sent={type,id:item.id};c.rot=(c.rot+k+1)%Math.max(types.length,1)}break}
  }
  if(sent){c.last=nowMs;c.exhaustedNotified=false;await qSaveChannel(env,c);out.push({id,sent:sent.type})}
  else out.push({id,skipped:"send-failed"});
 }
 return out;
}



async function qLinkByUsername(env,msg,raw){
 const chat=msg.chat.id,userId=msg.from&&msg.from.id;
 const uname=String(raw).trim().replace(/^https?:\/\/t\.me\//,"").replace(/^@/,"").split(/[/?#]/)[0];
 if(!/^[A-Za-z0-9_]{5,}$/.test(uname))return send(env,chat,"اكتب يوزر قناتك مثل @mychannel أو رابطها https://t.me/mychannel",Q_HOME_KB);
 const ch=await tg(env,"getChat",{chat_id:"@"+uname});
 if(!ch||!ch.ok||!ch.result||ch.result.type!=="channel")return send(env,chat,"⛔ ما لقيت قناة عامة بهذا اليوزر. تأكد منه، أو اربط بإعادة توجيه رسالة من القناة.",Q_HOME_KB);
 return qLink(env,{chat:msg.chat,from:msg.from,forward_from_chat:{id:ch.result.id,type:"channel",title:ch.result.title||uname}});
}
async function handleMessage(env,msg){
 const chat=msg.chat.id,text=(msg.text||"").trim();
 if(msg.chat.type&&msg.chat.type!=="private"){
  if(/^\/(start|stop|on)(@\w+)?$/.test(text)){
   const sender=msg.from&&msg.from.id;
   const m=sender?await tg(env,"getChatMember",{chat_id:chat,user_id:sender}):null;
   if(!["creator","administrator"].includes(m&&m.result&&m.result.status))return;
   if(text.startsWith("/stop")){const d=await qChannel(env,chat);if(d){d.enabled=false;await qSaveChannel(env,d)}return send(env,chat,"⏸ أوقفت النشر هنا. للتشغيل اكتب /on");}
   const me=await tg(env,"getMe",{});const bm=me&&me.result?await tg(env,"getChatMember",{chat_id:chat,user_id:me.result.id}):null;
   if(!["creator","administrator"].includes(bm&&bm.result&&bm.result.status))return send(env,chat,"🌿 اجعلني مشرفاً بصلاحية نشر الرسائل وسيبدأ نشر الآيات والجبر هنا كل 3 ساعات.");
   const dest=await qRegisterDestination(env,msg.chat,sender);
   return send(env,chat,`✅ فعّلت النشر هنا: منشور جديد كل ${dest.interval} ساعات (آية/تحفيز/جبر/صلاة على النبي ﷺ) دون تكرار. للإيقاف اكتب /stop`);
  }
  return;
 }
 if(/^\/stop(@\w+)?$/.test(text)){const u=await qRegisterUser(env,msg.from.id,chat);u.enabled=false;await qSaveUser(env,u);return send(env,chat,"⏸ أوقفت رسائلك. للتشغيل اكتب /on أو من إعدادات النشر.",Q_HOME_KB)}
 if(/^\/on(@\w+)?$/.test(text)){const u=await qRegisterUser(env,msg.from.id,chat);u.enabled=true;await qSaveUser(env,u);return send(env,chat,"▶️ شغّلت رسائلك: منشور جديد كل 3 ساعات.",Q_HOME_KB)}
 if(msg.from&&(!msg.chat.type||msg.chat.type==="private"))await qRegisterUser(env,msg.from.id,chat);
 if(msg.forward_from_chat)return qLink(env,msg);
 if(/^\/(start|menu)(@\w+)?$/.test(text)){modes.delete(chat);return qHome(env,chat)}
 if(String(modes.get(chat)||"").startsWith("quran_custom")){
  const h=Number(text);
  if(!Number.isInteger(h)||h<1||h>168)return send(env,chat,"اكتب عدد ساعات صحيحاً من 1 إلى 168.",Q_HOME_KB);
  const sel=String(modes.get(chat)).split(":")[1];
  const ds=await qDestinations(env,msg.from&&msg.from.id);
  const c=ds.find(d=>String(d.id)===String(sel))||(ds.length===1?ds[0]:null);
  if(!c)return qChannelView(env,chat,msg.from&&msg.from.id);
  c.interval=h;await qSaveChannel(env,c);modes.set(chat,"quran");
  return qSettings(env,chat,msg.from.id,c.id);
 }
 if(modes.get(chat)==="quran_link"||/^@?[A-Za-z0-9_]{5,}$/.test(text)&&text.startsWith("@")||/^https?:\/\/t\.me\//.test(text)){
  modes.set(chat,"quran");return qLinkByUsername(env,msg,text);
 }
 return qHome(env,chat);
}
async function handleCallback(env,q){
 const chat=q.message.chat.id,userId=q.from&&q.from.id;
 await qRegisterUser(env,userId,chat);
 await tg(env,"answerCallbackQuery",{callback_query_id:q.id});
 if(q.data==="home")return qHome(env,chat);
 if(q.data&&q.data.startsWith("q:")){
  const parts=q.data.split(":");
  if(parts[1]==="now")return qNow(env,chat,parts[2]);
  if(parts[1]==="channel"){modes.set(chat,"quran_link");const v=await qChannelView(env,chat,userId);
   await send(env,chat,"لربط قناة: اجعل البوت مشرفاً فيها بصلاحية النشر، ثم أعد توجيه رسالة منها إلى هنا للتعريف بها فقط، أو اكتب يوزرها مثل @mychannel. المحتوى يصنعه البوت بنفسه، لا يأخذه من أي قناة.",Q_HOME_KB);return v}
  if(parts[1]==="settings")return qSettings(env,chat,userId,parts[2]);
  if(parts[1]==="help")return send(env,chat,"❓ <b>مساعدة</b>\n\n• آية/تحفيز/جبر/صلاة على النبي الآن: رسالة فورية يصنعها البوت بنفسه دون تكرار لك.\n• رسائلك: منشور جديد تلقائياً كل 3 ساعات هنا دون قناة ودون توقف، وتتجدد المنشورات عند نفاد أي نوع.\n• إعدادات النشر: إيقاف/تشغيل رسائلك وقنواتك ومجموعاتك.\n• أضفني لقناة/مجموعة: اجعلني مشرفاً بصلاحية النشر وسيبدأ النشر كل 3 ساعات تلقائياً، و/stop داخلها يوقفه.",Q_HOME_KB);
  if(parts[1]==="utoggle"){const u=await qRegisterUser(env,userId,chat);u.enabled=!u.enabled;await qSaveUser(env,u);return qSettings(env,chat,userId)}
  if(["toggle","dtoggle","int","type"].includes(parts[1])){
   const ds=await qDestinations(env,userId);
   const hasId=parts[2]&&ds.some(d=>String(d.id)===String(parts[2]));
   const c=hasId?ds.find(d=>String(d.id)===String(parts[2])):(ds.length===1?ds[0]:null);
   if(!c)return qSettings(env,chat,userId);
   const val=hasId?parts[3]:parts[2];
   if(parts[1]==="toggle"||parts[1]==="dtoggle")c.enabled=!c.enabled;
   if(parts[1]==="int"&&val==="custom"){modes.set(chat,`quran_custom:${c.id}`);return send(env,chat,`✏️ اكتب عدد الساعات بين كل منشور في «${esc(c.title||c.id)}» (1 إلى 168)، مثل: 3`,BACK)}
   if(parts[1]==="int"&&Number(val)>=1)c.interval=Number(val);
   if(parts[1]==="type"&&Q_TYPES[val]){c.types=c.types||{};c.types[val]=!c.types[val]}
   await qSaveChannel(env,c);
   return qSettings(env,chat,userId,c.id);
  }
 }
}
async function handleMyChatMember(env,upd){
 const chat=upd.chat;if(!chat||!["channel","group","supergroup"].includes(chat.type))return;
 const st=upd.new_chat_member&&upd.new_chat_member.status;
 const actor=upd.from&&upd.from.id;
 if(["administrator","creator"].includes(st)){
  const c=await qRegisterDestination(env,chat,actor);
  await send(env,chat.id,`✅ السلام عليكم 🌿 أنا نور الآيات. فعّلت النشر هنا كل ${c.interval} ساعات: آية بمرجعها وتحفيز وجبر خاطر وصلاة على النبي ﷺ، دون تكرار. للإيقاف اكتبوا /stop`).catch(()=>{});
 }else if(["left","kicked","member","restricted"].includes(st)){
  const c=await qChannel(env,chat.id);if(c){c.enabled=false;await qSaveChannel(env,c)}
 }
}
async function handleChannelPost(env,msg){
 const text=(msg.text||"").trim();
 if(/^\/stop(@\w+)?$/.test(text)){const d=await qChannel(env,msg.chat.id);if(d){d.enabled=false;await qSaveChannel(env,d)}return send(env,msg.chat.id,"⏸ أوقفت النشر في هذه القناة. للتشغيل اكتبوا /on");}
 if(/^\/(on|start)(@\w+)?$/.test(text)){const dest=await qRegisterDestination(env,msg.chat,null);return send(env,msg.chat.id,`✅ فعّلت النشر هنا: منشور جديد كل ${dest.interval} ساعات دون تكرار. للإيقاف اكتبوا /stop`);}
}
const seenUpdates=new Set();
export {qStock,qPick,qPublishDue,qSaveChannel,qChannel,qRegisterUser,qUser,qSaveUser,qPut,qGet,qRegisterDestination,qDestinations,handleMyChatMember,handleChannelPost,handleMessage};
export default{
 async fetch(req,env,ctx){
  const url=new URL(req.url);
  if(url.pathname==="/setup"){
   const hook=await tg(env,"setWebhook",{url:`${url.origin}/webhook`,drop_pending_updates:true,allowed_updates:["message","callback_query","my_chat_member","channel_post"]});
   const name=await tg(env,"setMyName",{name:"نور الآيات"});
   const cmds=await tg(env,"setMyCommands",{commands:[{command:"start",description:"الرئيسية"}]});
   const desc=await tg(env,"setMyDescription",{description:"منشور جديد كل 3 ساعات: آيات وتحفيز وجبر وصلاة على النبي ﷺ يصنعها البوت بنفسه دون قناة ودون توقف 🌿 ابدأ بـ /start"});
   const short=await tg(env,"setMyShortDescription",{short_description:"آيات وجبر وصلاة على النبي كل 3 ساعات دون توقف 🌿"});
   const me=await tg(env,"getMe",{});
   return Response.json({ok:true,bot:me.result?.username,hook:hook.ok,name:name.ok,cmds:cmds.ok,desc:desc.ok,short:short.ok,version:VERSION,kv:!!qKv(env),cron:"every-15min",stock:{verse:qStock("verse").length,motiv:qStock("motiv").length,jabr:qStock("jabr").length,salawat:qStock("salawat").length}});
  }
  if(url.pathname!=="/webhook"||req.method!=="POST")return new Response("بوت نشر الآيات والجبر يعمل 🌿");
  const update=await req.json().catch(()=>({}));
  if(update.update_id!=null){
   if(seenUpdates.has(update.update_id))return new Response("ok");
   seenUpdates.add(update.update_id);
   if(seenUpdates.size>500)seenUpdates.delete(seenUpdates.values().next().value);
  }
  const work=(async()=>{try{
   if(update.callback_query)await handleCallback(env,update.callback_query);
   else if(update.my_chat_member)await handleMyChatMember(env,update.my_chat_member);
   else if(update.channel_post)await handleChannelPost(env,update.channel_post);
   else if(update.message)await handleMessage(env,update.message);
  }catch{const chat=update.message?.chat?.id||update.callback_query?.message?.chat?.id;
   if(chat)await send(env,chat,"حدثت مشكلة مؤقتة، جرّب مرة أخرى.",Q_HOME_KB).catch(()=>{})}})();
  if(ctx&&ctx.waitUntil)ctx.waitUntil(work);else await work;
  return new Response("ok");
 },
 async scheduled(event,env,ctx){
  const work=qPublishDue(env,event&&event.scheduledTime?event.scheduledTime:Date.now());
  if(ctx&&ctx.waitUntil)ctx.waitUntil(work);else await work;
 }
};
