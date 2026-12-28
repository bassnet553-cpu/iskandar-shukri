/* سكندر — المختبر ثلاثي الأبعاد. تُحمَّل عند أول فتح لقسمها. */
function tx(p){return L(p[0],p[1])}var LAB_INFO={solar:{icon:"\uD83E\uDE90",title:["المجموعة الشمسية والجاذبية","The solar system and gravity"],sub:["فلك · قانون كبلر","Astronomy · Kepler's law"],what:["الكواكب الثمانية تدور هنا بمددها الحقيقية بالنسبة لبعضها: عطارد يكمل دورة في 88 يوماً، ونبتون يحتاج 165 سنة. لاحظ القاعدة بنفسك — كلما بعد الكوكب عن الشمس أبطأ، لا لأن طريقه أطول فقط، بل لأن جاذبية الشمس هناك أضعف فسرعته المدارية أقل أصلاً. المسافات والأحجام في الصورة مقرّبة لتتسع للشاشة، أما الأزمنة والسرعات في اللوحة فهي الحقيقية.","The eight planets orbit here with their real periods relative to each other: Mercury finishes in 88 days, Neptune needs 165 years. Watch the rule yourself — the farther a planet is, the slower it moves, not only because its road is longer but because the Sun's gravity is weaker there, so its orbital speed is lower to begin with. Sizes and distances are squeezed to fit the screen; the times and speeds in the panel are the real ones."],eq:["T² ∝ a³","T² ∝ a³"],eqNote:["قانون كبلر الثالث: مربّع زمن الدورة يتناسب مع مكعّب المسافة. ضاعف المسافة أربع مرات فيصبح العام ثمانية أضعاف.","Kepler's third law: the square of the period grows with the cube of the distance. Four times farther means a year eight times longer."],tryIt:["سرّع الزمن إلى أقصاه وعدّ كم دورة يكملها عطارد قبل أن يكمل المشتري دورة واحدة. ثم اختر نبتون وانظر سرعته: 5.4 كم/ث فقط، مقابل 47.4 لعطارد.","Push time to its fastest and count Mercury's laps before Jupiter finishes one. Then pick Neptune and check its speed: 5.4 km/s, against Mercury's 47.4."],q:["لماذا يتحرك نبتون أبطأ من عطارد بكثير؟","Why does Neptune move so much slower than Mercury?"],opts:[["لأنه أثقل منه","Because it is heavier"],["لأن جاذبية الشمس عنده أضعف ومداره أطول","The Sun's gravity is weaker there and its orbit is longer"],["لأن حلقاته تعيقه","Its rings hold it back"]],a:1,why:["الجاذبية تضعف بمربّع المسافة، فالكوكب البعيد يحتاج سرعة أقل ليبقى في مداره، وطريقه فوق ذلك أطول بكثير.","Gravity weakens with the square of distance, so a distant planet needs less speed to stay in orbit — and its road is far longer on top of that."],keys:"كوكب كواكب الشمس المجموعة الشمسية مدار جاذبية كبلر عطارد المشتري نبتون فلك planet solar orbit gravity kepler mercury jupiter astronomy"},cell:{icon:"\uD83D\uDD2C",title:["الخلية الحيوانية من الداخل","Inside an animal cell"],sub:["أحياء · عضيّات الخلية","Biology · organelles"],what:["الخلية ليست كيساً فيه سائل، بل مدينة كاملة: نواة تحفظ التعليمات، وميتوكوندريا تولّد الطاقة، وشبكة إندوبلازمية وجهاز غولجي يصنعان البروتينات ويغلّفانها ويشحنانها، وريبوسومات تقرأ التعليمات وتبني. فكّك الخلية بالمنزلق فتبتعد العضيّات عن بعضها وتراها واحدة واحدة، ثم أعدها كما كانت.","A cell is not a bag of fluid but a whole city: a nucleus keeping the instructions, mitochondria making energy, an endoplasmic reticulum and Golgi apparatus building, wrapping and shipping proteins, and ribosomes reading the instructions and assembling. Pull the cell apart with the slider and the organelles separate so you can see them one by one."],eq:["C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP","C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP"],eqNote:["التنفس الخلوي داخل الميتوكوندريا: من جزيء غلوكوز واحد تخرج الخلية بنحو 30 إلى 32 جزيء ATP، وهي عملة الطاقة التي تدفع بها ثمن كل شيء تفعله.","Cellular respiration inside the mitochondrion: from one glucose molecule the cell nets about 30 to 32 ATP, the energy currency it pays for everything with."],tryIt:["اختر الميتوكوندريا ثم النواة ثم جهاز غولجي بالترتيب، وتخيّل رحلة بروتين واحد: تعليماته في النواة، وبناؤه على الريبوسوم، وتغليفه في غولجي، وطاقته كلها من الميتوكوندريا.","Pick the mitochondrion, then the nucleus, then the Golgi, and follow one protein's journey: instructions in the nucleus, assembly on a ribosome, wrapping in the Golgi, and all the energy from mitochondria."],q:["خلية عضلية تحتاج طاقة أكثر من خلية جلد. ماذا تتوقع أن تجد فيها أكثر؟","A muscle cell needs more energy than a skin cell. What would you expect more of inside it?"],opts:[["أنوية أكثر","More nuclei"],["ميتوكوندريا أكثر","More mitochondria"],["غشاء أسمك","A thicker membrane"]],a:1,why:["الميتوكوندريا هي محطة الطاقة، فالخلايا الشغّالة كالعضلات والقلب مزدحمة بها. الشكل يتبع الوظيفة دائماً.","Mitochondria are the power stations, so hard-working cells like muscle and heart are packed with them. Form always follows function."],keys:"خلية عضيات نواة ميتوكوندريا غولجي ريبوسوم أحياء سيتوبلازم غشاء cell organelle nucleus mitochondria golgi ribosome biology"},molecule:{icon:"⚛️",title:["الجزيئات والروابط الكيميائية","Molecules and chemical bonds"],sub:["كيمياء · الشكل الفراغي","Chemistry · molecular shape"],what:["شكل الجزيء في الفراغ هو الذي يقرر خواصه، لا صيغته وحدها. الماء منحني بزاوية 104.5° فصار قطبياً يذيب الأملاح ويحمل الحياة، وثاني أكسيد الكربون مستقيم بزاوية 180° فتعادلت قطبيتاه وصار غير قطبي. الزوايا هنا حقيقية، وألوان الذرات هي ألوان الكيمياء المتعارف عليها، ورفع الحرارة يريك اهتزاز الجزيء الحقيقي الذي لا يهدأ أبداً.","A molecule's shape in space decides its properties, not its formula alone. Water bends at 104.5°, which makes it polar enough to dissolve salts and carry life; carbon dioxide is straight at 180°, so its two pulls cancel and it is nonpolar. The angles here are the real ones, the atom colours are chemistry's standard ones, and raising the temperature shows the vibration that never truly stops."],eq:["δ⁻O — Hδ⁺ · زاوية 104.5°","δ⁻O — Hδ⁺ · angle 104.5°"],eqNote:["الأزواج الإلكترونية تتنافر فتتباعد قدر ما تستطيع، ومن هذا التنافر وحده يخرج الشكل كله. الزوج الحر يدفع أقوى من زوج الرابطة، ولهذا تنكمش زاوية الماء عن 109.5° المثالية.","Electron pairs repel and spread as far apart as they can, and the whole shape comes from that alone. A lone pair pushes harder than a bonding pair, which is why water's angle squeezes below the ideal 109.5°."],tryIt:["قارن الماء بثاني أكسيد الكربون: كلاهما فيه أكسجين، فلماذا يذيب الماء الملح ولا يفعل الغاز؟ انظر أين تتجه الشحنات في كل واحد. ثم بدّل إلى «ممتلئ الفراغ» لترى الحجم الحقيقي بلا عصي.","Compare water with carbon dioxide: both contain oxygen, so why does water dissolve salt and the gas does not? Look at where the charges point in each. Then switch to space-filling to see real bulk without the sticks."],q:["لماذا جزيء الماء قطبي وثاني أكسيد الكربون غير قطبي؟","Why is water polar while carbon dioxide is not?"],opts:[["لأن الماء أثقل","Water is heavier"],["لأن الماء منحني فلا تلغي قطبيتاه بعضهما، وCO₂ مستقيم فتلغيان","Water is bent so its pulls do not cancel; CO₂ is straight so they do"],["لأن في الماء هيدروجيناً فقط","Simply because water has hydrogen"]],a:1,why:["القطبية محصّلة متجهات: في المستقيم تتقابل القوتان المتساويتان فتصفران، وفي المنحني تبقى جهة سالبة وجهة موجبة واضحتان.","Polarity is a vector sum: in the straight molecule two equal pulls oppose and vanish; in the bent one a negative side and a positive side remain."],keys:"جزيء ذرة رابطة كيمياء ماء ميثان أمونيا قطبية إلكترون molecule atom bond chemistry methane ammonia polar electron"},dna:{icon:"\uD83E\uDDEC",title:["الحمض النووي DNA","DNA, the double helix"],sub:["وراثة · القواعد النيتروجينية","Genetics · base pairing"],what:["شريطا سكر وفوسفات يلتفّان حول بعضهما، وبينهما درجات من القواعد: الأدينين لا يقابل إلا الثايمين برابطتين هيدروجينيتين، والغوانين لا يقابل إلا السيتوسين بثلاث. هذا الاقتران الصارم هو سر النسخ كله، فكل شريط يحمل في تسلسله وصفة الشريط الآخر. افتح السحّاب بالمنزلق لترى كيف تبدأ الخلية نسخها قبل الانقسام.","Two sugar-phosphate strands wind around each other with base pairs as the rungs: adenine pairs only with thymine through two hydrogen bonds, guanine only with cytosine through three. That strict pairing is the whole secret of copying, because each strand carries the recipe for the other. Open the zip with the slider to see how a cell starts copying before it divides."],eq:["A = T · G ≡ C","A = T · G ≡ C"],eqNote:["قطر اللولب نحو 2 نانومتر، وبين كل درجتين 0.34 نانومتر، وتكتمل اللفة كل 10.5 زوج قاعدي. وكلما كثرت أزواج G-C في قطعة صعب فتحها، لأن ثلاث روابط أقوى من اثنتين.","The helix is about 2 nm across, rungs sit 0.34 nm apart, and a full turn takes 10.5 base pairs. The more G-C pairs a stretch has, the harder it is to open, because three bonds beat two."],tryIt:["افتح السحّاب إلى النصف وانظر الشريطين المنفصلين: لو عرفت تسلسل أحدهما عرفت الآخر حتماً. هذه هي الفكرة التي يقوم عليها النسخ والوراثة والفحص الجيني كله.","Open the zip halfway and look at the separated strands: know one sequence and you necessarily know the other. Copying, inheritance and genetic testing all stand on this one idea."],q:["شريط تسلسله A-T-G-C، فما تسلسل الشريط المقابل؟","A strand reads A-T-G-C. What does its partner read?"],opts:[["A-T-G-C","A-T-G-C"],["T-A-C-G","T-A-C-G"],["C-G-T-A","C-G-T-A"]],a:1,why:["كل قاعدة لها شريك واحد: A مع T، وG مع C. فالشريط المقابل مكمّل لا مطابق، ولهذا تستطيع الخلية إعادة بناء أحدهما من الآخر.","Each base has exactly one partner: A with T, G with C. The opposite strand is complementary rather than identical, which is how the cell rebuilds either one from the other."],keys:"حمض نووي وراثة جين قواعد أدينين كروموسوم نسخ dna gene genetic base adenine chromosome replication helix"},gas:{icon:"\uD83C\uDF88",title:["الغازات والضغط والحرارة","Gases, pressure and temperature"],sub:["فيزياء · قانون الغاز المثالي","Physics · the ideal gas law"],what:["الضغط ليس شيئاً غامضاً: هو ضربات الجزيئات على جدران الوعاء، لا أكثر. سخّن الغاز فتسرع الجزيئات وتضرب أقوى وأكثر فيرتفع الضغط، واضغط المكبس فتضيق المساحة وتكثر الضربات على الجدار نفسه. الجزيئات هنا تتحرك وتصطدم فعلاً في ثلاثة أبعاد، والضغط في اللوحة محسوب من القانون نفسه الذي في كتابك.","Pressure is nothing mysterious: it is molecules striking the walls of their container, no more. Heat the gas and the molecules speed up, hitting harder and more often; push the piston in and the same wall takes more hits. The molecules here really move and collide in three dimensions, and the pressure in the panel comes from the very law in your textbook."],eq:["P V = n R T","P V = n R T"],eqNote:["R تساوي 0.0821 لتر·جو/(مول·كلفن). انتبه للحرارة: تدخل القانون بالكلفن دائماً، لا بالمئوي، لأن الصفر المطلق هو حيث تقف الحركة فعلاً.","R is 0.0821 L·atm/(mol·K). Mind the temperature: it enters the law in kelvin, never Celsius, because absolute zero is where motion truly stops."],tryIt:["ثبّت الحرارة وقلّل الحجم إلى النصف، وراقب الضغط يتضاعف. ثم أعد الحجم كما كان وضاعف الحرارة بالكلفن من 200 إلى 400، فسترى التضاعف نفسه من باب آخر.","Hold the temperature and halve the volume, and watch the pressure double. Then restore the volume and double the kelvin temperature from 200 to 400 — the same doubling through another door."],q:["إطار سيارة في يوم حار يزداد ضغطه رغم أن حجمه ثابت تقريباً. لماذا؟","A car tyre's pressure rises on a hot day although its volume barely changes. Why?"],opts:[["لأن الهواء تمدد فدخل هواء جديد","New air got in as it expanded"],["لأن الجزيئات أسرع فتضرب الجدار أقوى وأكثر","The molecules move faster, striking the wall harder and more often"],["لأن المطاط يلين","The rubber softens"]],a:1,why:["كمية الهواء لم تتغير. الذي تغيّر سرعة الجزيئات، والضغط في حقيقته عدد الضربات وقوتها على الجدار.","The amount of air never changed. What changed is molecular speed, and pressure is really the number and force of hits on the wall."],keys:"غاز ضغط حرارة حجم جزيئات مكبس بويل شارل gas pressure temperature volume piston boyle charles kinetic"},waves:{icon:"\uD83C\uDF0A",title:["الموجات والتداخل","Waves and interference"],sub:["فيزياء · الضوء والصوت","Physics · light and sound"],what:["حين تلتقي موجتان لا تتصادمان كالسيارات، بل تُجمع ارتفاعاتهما نقطة نقطة: قمة مع قمة تصنع قمة أطول، وقمة مع قاع يلغيان بعضهما فيسكن الماء. من هذا الجمع البسيط يخرج النمط كله الذي تراه، وهو النمط نفسه الذي يرسمه الضوء في تجربة الشقّين والصوت في سمّاعتي إلغاء الضجيج.","When two waves meet they do not crash like cars; their heights simply add, point by point. Crest on crest makes a taller crest, crest on trough cancels to still water. The whole pattern you see grows out of that one addition — the same pattern light draws in the double-slit experiment and sound makes in noise-cancelling headphones."],eq:["y = A sin(k r − ω t) · v = f λ","y = A sin(k r − ω t) · v = f λ"],eqNote:["الماء هنا يرتفع وينخفض في مكانه، والذي يسافر هو الطاقة لا الماء نفسه. ولهذا تبقى قطعة الخشب ترقص فوق الموج ولا تمضي معه إلى الشاطئ.","The water here only rises and falls in place; what travels is energy, not the water itself. That is why a piece of wood dances on waves instead of riding them to shore."],tryIt:["ابدأ بمصدر واحد ثم بدّل إلى مصدرين، وقرّب المصدرين وباعدهما: كلما تباعدا كثرت خطوط السكون بينهما. هذه الخطوط الساكنة هي أماكن التداخل الهدّام.","Start with one source, then switch to two and move them apart: the wider the gap, the more still lines appear between them. Those still lines are where interference destroys the wave."],q:["في نقطة تلتقي فيها قمة موجة مع قاع أخرى مساويتها، ماذا يحدث؟","Where one wave's crest meets an equal wave's trough, what happens?"],opts:[["تتضاعف الموجة","The wave doubles"],["يسكن السطح، تداخل هدّام","The surface goes still — destructive interference"],["ترتد الموجتان","Both waves bounce back"]],a:1,why:["الارتفاعان يُجمعان بإشارتيهما: موجب مع سالب مساوٍ له يساوي صفراً. وسمّاعات إلغاء الضجيج تصنع هذا الصفر عمداً في أذنك.","Heights add with their signs: a positive plus an equal negative is zero. Noise-cancelling headphones manufacture exactly that zero in your ear."],keys:"موجة موجات تداخل ضوء صوت تردد طول موجي شق wave interference light sound frequency wavelength slit diffraction"},pendulum:{icon:"⏱️",title:["البندول والطاقة","The pendulum and energy"],sub:["ميكانيكا · الحركة الدورية","Mechanics · periodic motion"],what:["البندول يبدّل الطاقة بين صورتين بلا كلل: في أعلى نقطة كلها طاقة وضع والسرعة صفر، وفي أسفل نقطة صارت كلها حركة والسرعة أقصاها. والمفاجأة التي يخطئ فيها أكثر الطلاب أن كتلة الثقل لا تدخل في زمن الدورة أصلاً — غيّرها بنفسك وراقب الرقم لا يتزحزح. المحاكاة هنا تحل المعادلة الكاملة بجيب الزاوية، لا تقريب الزوايا الصغيرة وحده.","A pendulum trades energy between two forms without tiring: at the top it is all potential energy and the speed is zero; at the bottom it has all become motion and the speed peaks. The surprise most students get wrong is that the bob's mass never enters the period at all — change it yourself and watch the number refuse to move. This simulation solves the full equation with the sine of the angle, not only the small-angle approximation."],eq:["T = 2π √(L / g)","T = 2π √(L / g)"],eqNote:["الزمن يطول بجذر الطول: لتضاعف زمن الدورة تحتاج خيطاً أطول أربع مرات، لا مرتين. وهذه العلاقة هي التي جعلت ساعة البندول أدق آلة وقت لثلاثة قرون.","The period grows with the square root of length: to double it you need a string four times longer, not twice. That relation made the pendulum clock the most accurate timekeeper for three centuries."],tryIt:["انقل البندول إلى القمر حيث g تساوي 1.62، ولاحظ بطأه الشديد. ثم ضاعف الكتلة ثلاث مرات على الأرض وقارن الزمن: لن يتغير، وهذا سؤال اختبار كلاسيكي.","Take the pendulum to the Moon, where g is 1.62, and feel how sluggish it gets. Then triple the mass back on Earth and compare the period: it will not change, and that is a classic exam question."],q:["ضاعفنا كتلة ثقل البندول وأبقينا الطول كما هو. ماذا يحدث لزمن الدورة؟","We double the bob's mass and keep the length. What happens to the period?"],opts:[["يتضاعف","It doubles"],["ينقص إلى النصف","It halves"],["لا يتغير","It does not change"]],a:2,why:["الجاذبية تشدّ الكتلة الأثقل بقوة أكبر بنفس نسبة قصورها عن الحركة، فتلغي الكتلة نفسها من المعادلة. الطول والجاذبية وحدهما يقرران الزمن.","Gravity pulls a heavier bob harder in exactly the proportion of its extra inertia, so mass cancels out of the equation. Length and gravity alone decide the period."],keys:"بندول طاقة جاذبية ميكانيكا دورة اهتزاز pendulum energy gravity mechanics period oscillation"}},LAB_ORDER=["solar","cell","molecule","dna","gas","waves","pendulum"],LAB_VIEWS={solar:[0.98,0.5],cell:[0.28,0.6],molecule:[0.32,0.6],dna:[0.18,0.4],gas:[0.42,0.55],waves:[1.05,0.5],pendulum:[0.12,-0.38]},LAB={sim:"solar",playing:!0,labels:!0,auto:!0,zoom:1,rotX:0.98,rotY:0.5,raf:0,last:0,readoutAt:0,awarded:{},wired:!1,P:{solar:{speed:40,planet:2,orbits:1},cell:{explode:0,membrane:75,org:0},molecule:{mol:0,temp:300,style:0},dna:{unzip:0,letters:1},gas:{n:80,temp:300,vol:100},waves:{lambda:5,amp:55,sep:150,src:2},pendulum:{len:100,angle:38,mass:10,place:0}},st:{}};if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches){LAB.playing=!1;LAB.auto=!1}function labP(){return LAB.P[LAB.sim]}function shadeHex(hex,amt){var n=parseInt(hex.slice(1),16),r=clamp((n>>16)+amt,0,255),g=clamp((n>>8&255)+amt,0,255),b=clamp((n&255)+amt,0,255);return"rgb("+r+","+g+","+b+")"}function resetLabState(sim){if(sim==="solar")LAB.st.solar={days:0};if(sim==="gas"){var ps=[];for(var i=0;i<200;i++){var a=Math.random()*6.283,b=Math.acos(2*Math.random()-1),sp=0.35+Math.random()*0.75;ps.push({x:Math.random()*1.8-0.9,y:Math.random()*1.8-0.9,z:Math.random()*1.8-0.9,vx:sp*Math.sin(b)*Math.cos(a),vy:sp*Math.cos(b),vz:sp*Math.sin(b)*Math.sin(a),hits:0})}LAB.st.gas={ps,hits:0,hitT:0,rate:0}}if(sim==="pendulum")LAB.st.pendulum={th:LAB.P.pendulum.angle*Math.PI/180,om:0,trail:[],t:0};if(sim==="waves")LAB.st.waves={t:0};if(sim==="dna")LAB.st.dna={t:0};if(sim==="cell")LAB.st.cell={t:0};if(sim==="molecule")LAB.st.molecule={t:0}}LAB_ORDER.forEach(resetLabState);var labCtx=null,labW=0,labH=0,labScale=1;function proj(x,y,z){var cy=Math.cos(LAB.rotY),sy=Math.sin(LAB.rotY),cx=Math.cos(LAB.rotX),sx=Math.sin(LAB.rotX),x1=x*cy+z*sy,z1=-x*sy+z*cy,y1=y*cx-z1*sx,z2=y*sx+z1*cx,f=1150,k=f/(f-z2)*labScale*LAB.zoom;return{x:labW/2+x1*k,y:labH/2-y1*k,z:z2,k}}function ball(p,r,color,alpha){return skSphere(labCtx,p.x,p.y,Math.max(1,r*p.k),color,alpha)}function labLabel(p,text,dy,color){if(!LAB.labels||!text)return;var c=labCtx;c.save();c.font="700 13px system-ui, Tahoma, sans-serif";c.textAlign="center";c.textBaseline="middle";var w=c.measureText(text).width+16,y=p.y+(dy||-22);c.fillStyle="rgba(4,18,22,.78)";c.beginPath();if(c.roundRect)c.roundRect(p.x-w/2,y-11,w,22,11);else c.rect(p.x-w/2,y-11,w,22);c.fill();c.strokeStyle=color||"rgba(255,217,138,.55)";c.lineWidth=1;c.stroke();c.fillStyle="#eafff8";c.fillText(text,p.x,y+1);c.restore()}function line3(a,b,style,width){var c=labCtx;c.save();c.strokeStyle=style;c.lineWidth=width||1.5;c.lineCap="round";c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();c.restore()}function path3(points,style,width,fill){var c=labCtx;c.save();c.beginPath();points.forEach(function(p,i){if(i)c.lineTo(p.x,p.y);else c.moveTo(p.x,p.y)});if(fill){c.closePath();c.fillStyle=fill;c.fill()}if(style){c.strokeStyle=style;c.lineWidth=width||1.5;c.stroke()}c.restore()}/* خلفيات واقعية للمختبر: صورة مرسومة بإضاءة سينمائية لكل عالم، تُجلب
   وحدها عند أول مشهد يحتاجها (نحو 90 كيلوبايت)، وإن لم تصل على نت ضعيف
   أو في النسخة الأوفلاين بقي التدرج اللوني تحتها شغالاً كما هو. */
var SK_LAB_IMG={};
function skLabImage(src){
 if(!src)return null;
 if(SK_LAB_IMG[src])return SK_LAB_IMG[src].ok?SK_LAB_IMG[src].img:null;
 var rec={img:new Image(),ok:!1};SK_LAB_IMG[src]=rec;
 rec.img.onload=function(){rec.ok=!0};
 rec.img.onerror=function(){rec.ok=!1};
 rec.img.src=src;return null}
function skLabBackdrop(c,W,H,src,rotY,rotX,dark){
 var img=skLabImage(src);if(!img)return !1;
 var scale=Math.max(W/img.naturalWidth,H/img.naturalHeight)*1.12;
 var w=img.naturalWidth*scale,h=img.naturalHeight*scale;
 /* انزياح بسيط مع تدوير المشهد يعطي عمقاً حقيقياً بين الخلفية والعناصر */
 var px=clamp(-(rotY||0)*26,-(w-W)/2,(w-W)/2),py=clamp((rotX||0)*16,-(h-H)/2,(h-H)/2);
 c.drawImage(img,(W-w)/2+px,(H-h)/2+py,w,h);
 var g=c.createLinearGradient(0,0,0,H);
 g.addColorStop(0,"rgba(3,14,18,"+(dark==null?.34:dark)+")");
 g.addColorStop(.55,"rgba(3,14,18,"+((dark==null?.34:dark)*.72)+")");
 g.addColorStop(1,"rgba(2,10,14,"+Math.min(.78,(dark==null?.34:dark)+.26)+")");
 c.fillStyle=g;c.fillRect(0,0,W,H);
 var v=c.createRadialGradient(W/2,H/2,Math.min(W,H)*.32,W/2,H/2,Math.max(W,H)*.78);
 v.addColorStop(0,"rgba(0,0,0,0)");v.addColorStop(1,"rgba(0,0,0,.46)");
 c.fillStyle=v;c.fillRect(0,0,W,H);
 return !0}
var SK_LAB_SCENES={space:"assets/lab-space.jpg",bio:"assets/lab-cell.jpg",
 water:"assets/lab-water.jpg",bench:"assets/lab-bench.jpg"};
function labBackground(kind){var c=labCtx,g=c.createLinearGradient(0,0,labW,labH);
 if(kind==="space"){g.addColorStop(0,"#030812");g.addColorStop(0.55,"#071426");g.addColorStop(1,"#0a1f33")}
 else if(kind==="bio"){g.addColorStop(0,"#071a1c");g.addColorStop(0.6,"#0a2a2c");g.addColorStop(1,"#123a36")}
 else if(kind==="water"){g.addColorStop(0,"#041a2e");g.addColorStop(1,"#073a52")}
 else{g.addColorStop(0,"#171008");g.addColorStop(0.6,"#241708");g.addColorStop(1,"#10262e")}
 c.fillStyle=g;c.fillRect(0,0,labW,labH);
 var src=SK_LAB_SCENES[kind]||SK_LAB_SCENES.bench;
 if(skLabBackdrop(c,labW,labH,src,LAB.rotY,LAB.rotX,kind==="space"?.16:.36))return;
 var seed=7;function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
 if(kind==="space"){for(var i=0;i<190;i++){var x=rnd()*labW,y=rnd()*labH,r=rnd()*1.5+0.3;
  c.globalAlpha=0.25+rnd()*0.75;c.fillStyle=rnd()>0.85?"#ffd98a":"#dcecff";
  c.beginPath();c.arc(x,y,r,0,6.284);c.fill()}c.globalAlpha=1}
 else if(kind==="bio"){for(var j=0;j<60;j++){c.globalAlpha=0.05+rnd()*0.12;c.fillStyle="#7fe0cd";
  c.beginPath();c.arc(rnd()*labW,rnd()*labH,2+rnd()*16,0,6.284);c.fill()}c.globalAlpha=1}
 var v=c.createRadialGradient(labW/2,labH/2,Math.min(labW,labH)*0.25,labW/2,labH/2,Math.max(labW,labH)*0.75);
 v.addColorStop(0,"rgba(0,0,0,0)");v.addColorStop(1,"rgba(0,0,0,.42)");c.fillStyle=v;c.fillRect(0,0,labW,labH)}
/* كرة مظللة بخامة: ظل ساقط، وسطح مبقّع، وحدّ ليل ونهار، ولمعة زجاج —
   لا دائرة ملونة مسطحة. */
function skSphere(c,x,y,rr,color,alpha){
 var a=alpha==null?1:alpha;
 c.save();c.globalAlpha=a;
 if(rr>8){var sh=c.createRadialGradient(x+rr*.22,y+rr*1.02,1,x+rr*.22,y+rr*1.02,rr*1.05);
  sh.addColorStop(0,"rgba(0,0,0,.42)");sh.addColorStop(1,"rgba(0,0,0,0)");
  c.fillStyle=sh;c.beginPath();c.ellipse(x+rr*.22,y+rr*1.02,rr*1.05,rr*.3,0,0,6.284);c.fill()}
 var g=c.createRadialGradient(x-rr*.42,y-rr*.46,rr*.06,x,y,rr*1.28);
 g.addColorStop(0,shadeHex(color,150));g.addColorStop(.3,shadeHex(color,55));
 g.addColorStop(.68,color);g.addColorStop(.92,shadeHex(color,-70));g.addColorStop(1,shadeHex(color,-120));
 c.fillStyle=g;c.beginPath();c.arc(x,y,rr,0,6.284);c.fill();
 if(rr>12){
  c.save();c.beginPath();c.arc(x,y,rr,0,6.284);c.clip();
  var seed=0;for(var i=0;i<color.length;i++)seed+=color.charCodeAt(i)*(i+3);
  seed+=Math.round(rr)*7;
  function rnd(k){var v=Math.sin(seed*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)}
  for(var j=0;j<22;j++){
   var th=rnd(j)*6.284,rad=Math.sqrt(rnd(j+40))*rr*.94;
   var bx=x+Math.cos(th)*rad,by=y+Math.sin(th)*rad*.92,br=rr*(.07+rnd(j+80)*.2);
   var light=(bx-x)+(by-y)<0;
   c.globalAlpha=a*(light?.13:.17);
   c.fillStyle=light?shadeHex(color,95):shadeHex(color,-85);
   c.beginPath();c.ellipse(bx,by,br,br*(.45+rnd(j+120)*.5),th,0,6.284);c.fill()}
  /* أشرطة خفيفة كسطح كوكب أو سائل يدور */
  c.globalAlpha=a*.08;c.fillStyle="#ffffff";
  for(var b=-2;b<=2;b++){c.beginPath();
   c.ellipse(x,y+b*rr*.34,rr*1.02,rr*.07,-.06,0,6.284);c.fill()}
  var term=c.createRadialGradient(x-rr*.55,y-rr*.6,rr*.4,x+rr*.3,y+rr*.35,rr*1.75);
  term.addColorStop(0,"rgba(0,0,0,0)");term.addColorStop(.72,"rgba(0,0,0,.08)");
  term.addColorStop(1,"rgba(2,6,10,.58)");
  c.globalAlpha=a;c.fillStyle=term;c.fillRect(x-rr,y-rr,rr*2,rr*2);
  c.restore();
  /* حافة مضيئة من جهة الضوء ولمعة سطح */
  c.globalAlpha=a*.55;c.strokeStyle=shadeHex(color,165);c.lineWidth=Math.max(1,rr*.045);
  c.beginPath();c.arc(x,y,rr-1,2.55,4.45);c.stroke();
  c.globalAlpha=a*.3;c.strokeStyle="rgba(180,235,255,.8)";c.lineWidth=1;
  c.beginPath();c.arc(x,y,rr-1,-.5,.9);c.stroke()}
 c.globalAlpha=a*.92;c.fillStyle="rgba(255,255,255,.95)";
 c.beginPath();c.ellipse(x-rr*.4,y-rr*.47,rr*.17,rr*.09,-.6,0,6.284);c.fill();
 c.globalAlpha=a*.35;
 c.beginPath();c.ellipse(x-rr*.26,y-rr*.3,rr*.3,rr*.16,-.6,0,6.284);c.fill();
 c.restore();return rr}
function labFloor(y,size,step){for(var i=-size;i<=size;i+=step){line3(proj(i,y,-size),proj(i,y,size),"rgba(140,210,200,.13)",1);line3(proj(-size,y,i),proj(size,y,i),"rgba(140,210,200,.13)",1)}}var PLANETS=[["عطارد","Mercury","#b8a48e",58,5.5,0.387,88,2440,47.4,"أسرع الكواكب وأصغرها، ويومه الشمسي أطول من سنته.","The fastest and smallest planet; its solar day outlasts its year."],["الزهرة","Venus","#e8bd76",86,9,0.723,225,6052,35,"أحرّ الكواكب، نحو 465°م، بفعل غلافها الكثيف من ثاني أكسيد الكربون.","The hottest planet at about 465°C, thanks to its thick carbon-dioxide air."],["الأرض","Earth","#4d9fe0",116,9.5,1,365.25,6371,29.8,"الوحيد الذي نعرف فيه ماء سائلاً على السطح وحياة.","The only world we know with liquid water on its surface, and life."],["المريخ","Mars","#cf6a3e",146,7.5,1.524,687,3390,24.1,"عليه أوليمبوس مونس، أضخم بركان معروف في المجموعة الشمسية.","Home to Olympus Mons, the largest volcano known in the solar system."],["المشتري","Jupiter","#d9b48c",190,21,5.2,4333,69911,13.1,"كتلته أكبر من كتل بقية الكواكب مجتمعة، وبقعته الحمراء عاصفة عمرها قرون.","More massive than all the other planets together; its red spot is a centuries-old storm."],["زحل","Saturn","#e3d09c",232,18,9.58,10759,58232,9.7,"حلقاته جليد وصخر، عرضها مئات آلاف الكيلومترات وسمكها في مواضع نحو عشرة أمتار فقط.","Its rings of ice and rock span hundreds of thousands of kilometres, yet in places are about ten metres thick."],["أورانوس","Uranus","#8fd6d2",268,13,19.2,30687,25362,6.8,"يدور على جنبه تقريباً، بميل محور يناهز 98°.","It rolls almost on its side, its axis tipped about 98°."],["نبتون","Neptune","#5b7de0",300,13,30.1,60190,24622,5.4,"أسرع رياح المجموعة الشمسية عنده، تتجاوز 2000 كم/ساعة.","The fastest winds in the solar system, past 2,000 km/h."]];function drawSolar(dt){labBackground("space");var P=labP(),st=LAB.st.solar,c=labCtx;if(LAB.playing)st.days+=dt*P.speed;if(P.orbits)PLANETS.forEach(function(pl,i){var pts=[];for(var a=0;a<=64;a++){var t=a/64*6.284;pts.push(proj(Math.cos(t)*pl[3],0,Math.sin(t)*pl[3]))}path3(pts,i===P.planet?"rgba(255,217,138,.85)":"rgba(150,190,230,.26)",i===P.planet?2:1)});var sun=proj(0,0,0),items=[{z:sun.z,draw:function(){var rr=30*sun.k,glow=c.createRadialGradient(sun.x,sun.y,rr*0.4,sun.x,sun.y,rr*3.4);glow.addColorStop(0,"rgba(255,214,120,.95)");glow.addColorStop(0.35,"rgba(255,170,60,.38)");glow.addColorStop(1,"rgba(255,140,40,0)");c.fillStyle=glow;c.beginPath();c.arc(sun.x,sun.y,rr*3.4,0,6.284);c.fill();ball(sun,30,"#f2a63b");c.save();c.globalAlpha=0.5;c.fillStyle="#ffd98a";for(var i=0;i<26;i++){var a=i*2.4+st.days*0.004,d=rr*(0.15+i%7/8);c.beginPath();c.arc(sun.x+Math.cos(a)*d,sun.y+Math.sin(a)*d*0.85,rr*0.07,0,6.284);c.fill()}c.restore();labLabel(sun,L("الشمس","Sun"),rr+20)}}];PLANETS.forEach(function(pl,i){var th=st.days/pl[6]*6.284+i*1.73,x=Math.cos(th)*pl[3],z=Math.sin(th)*pl[3],p=proj(x,0,z);items.push({z:p.z,draw:function(){if(i===5)[1.45,1.75,2.05].forEach(function(f,k){var pts=[];for(var a=0;a<=48;a++){var t=a/48*6.284,rx=Math.cos(t)*pl[4]*f,rz=Math.sin(t)*pl[4]*f;pts.push(proj(x+rx,rz*0.42,z+rz*0.91))}path3(pts,"rgba(232,214,170,"+(0.85-k*0.2)+")",3.4-k)});ball(p,pl[4],pl[2]);if(i===4){var rr=pl[4]*p.k;c.save();c.beginPath();c.arc(p.x,p.y,rr,0,6.284);c.clip();[-0.55,-0.18,0.22,0.58].forEach(function(f,k){c.fillStyle=k%2?"rgba(160,105,65,.55)":"rgba(240,222,195,.6)";c.fillRect(p.x-rr,p.y+rr*f-rr*0.11,rr*2,rr*0.22)});c.fillStyle="rgba(196,80,50,.9)";c.beginPath();c.ellipse(p.x+rr*0.3,p.y+rr*0.28,rr*0.3,rr*0.16,0,0,6.284);c.fill();c.restore()}if(i===2){var r2=pl[4]*p.k;c.save();c.beginPath();c.arc(p.x,p.y,r2,0,6.284);c.clip();c.fillStyle="rgba(64,150,96,.9)";c.beginPath();c.ellipse(p.x-r2*0.3,p.y-r2*0.15,r2*0.42,r2*0.55,0.5,0,6.284);c.fill();c.beginPath();c.ellipse(p.x+r2*0.45,p.y+r2*0.3,r2*0.34,r2*0.4,-0.4,0,6.284);c.fill();c.fillStyle="rgba(255,255,255,.75)";c.beginPath();c.ellipse(p.x,p.y-r2*0.82,r2*0.7,r2*0.22,0,0,6.284);c.fill();c.restore();var ma=st.days/27.3*6.284;ball(proj(x+Math.cos(ma)*20,4,z+Math.sin(ma)*20),2.6,"#cfd4d8")}if(i===P.planet){c.save();c.strokeStyle="#ffd98a";c.lineWidth=2;c.setLineDash([5,5]);c.beginPath();c.arc(p.x,p.y,pl[4]*p.k+10+Math.sin(performance.now()/280)*2,0,6.284);c.stroke();c.restore()}labLabel(p,L(pl[0],pl[1]),-(pl[4]*p.k+16),i===P.planet?"#ffd98a":null)}})});items.sort(function(a,b){return a.z-b.z}).forEach(function(it){it.draw()})}var ORGANELLES=[["النواة","Nucleus","#7a63c8",[-78,36,10],"مكتبة الخلية: فيها الحمض النووي كاملاً، ومنها تخرج نسخ التعليمات إلى الريبوسومات. والنويّة الداكنة في قلبها مصنع أجزاء الريبوسوم.","The cell's library: it holds all the DNA and sends copies of instructions out to the ribosomes. The dark nucleolus at its heart builds ribosome parts."],["الميتوكوندريا","Mitochondria","#e07840",[128,98,50],"محطة الطاقة. أغشيتها الداخلية مطوية طيّات كثيرة لتكبر مساحة التنفس الخلوي، ولهذا تخرج منها معظم جزيئات ATP.","The power station. Its inner membrane folds again and again to enlarge the surface for respiration, which is why most ATP comes from here."],["الشبكة الإندوبلازمية","Endoplasmic reticulum","#4da8a0",[-78,36,-40],"شبكة أغشية حول النواة. الخشنة منها مرصّعة بالريبوسومات وتصنع البروتينات المصدّرة، والملساء تصنع الدهون وتفكك السموم.","A membrane network around the nucleus. The rough kind, studded with ribosomes, makes exported proteins; the smooth kind makes lipids and breaks down toxins."],["جهاز غولجي","Golgi apparatus","#e8b64c",[36,-28,88],"مكتب البريد: يستلم البروتينات، يعدّلها، يضع عليها عنوانها، ويغلّفها في حويصلات تنطلق إلى وجهتها.","The post office: it receives proteins, modifies them, addresses them, and wraps them in vesicles bound for their destination."],["الريبوسومات","Ribosomes","#d9e6e2",[150,-70,10],"طاولات البناء. يقرأ الريبوسوم رسالة الحمض النووي الرسول ثلاث قواعد ثلاثاً، ويربط الحمض الأميني الصحيح في كل خطوة.","The workbenches. A ribosome reads messenger RNA three bases at a time and links the right amino acid at each step."],["الليسوسوم","Lysosome","#c2452d",[-152,-96,60],"معدة الخلية: إنزيمات هاضمة في وسط حمضي تفكك البقايا والعضيّات التالفة والجراثيم المبلوعة.","The cell's stomach: digestive enzymes in acid break down waste, worn organelles and swallowed microbes."],["الجسيم المركزي","Centrosome","#5bc8e0",[-6,140,70],"ينظم خيوط المغزل عند الانقسام، فتسحب الكروموسومات إلى قطبي الخلية بالتساوي.","It organises the spindle fibres in division, so chromosomes are pulled evenly to the two poles."],["الغشاء الخلوي","Cell membrane","#2fc4a8",[0,205,0],"طبقتان من الدهون الفوسفورية فيها بروتينات بوّابة. ليس جداراً مصمتاً بل حدود ذكية تختار ما يدخل وما يخرج.","Two layers of phospholipid with gate proteins set in them. Not a solid wall but a smart border that chooses what enters and leaves."]];function drawCell(dt){labBackground("bio");var P=labP(),st=LAB.st.cell,c=labCtx;if(LAB.playing)st.t+=dt;var ex=P.explode/100,mem=P.membrane/100;function at(pos,extra){var f=1+ex*(extra==null?0.85:extra);return proj(pos[0]*f,pos[1]*f+Math.sin(st.t*1.2+pos[0]*0.02)*5,pos[2]*f)}var centre=proj(0,0,0),R=235*centre.k;c.save();var g=c.createRadialGradient(centre.x-R*0.35,centre.y-R*0.4,R*0.1,centre.x,centre.y,R*1.15);g.addColorStop(0,"rgba(126,224,205,"+(0.3*mem+0.04)+")");g.addColorStop(0.7,"rgba(46,140,132,"+(0.22*mem+0.03)+")");g.addColorStop(1,"rgba(16,70,72,"+(0.5*mem+0.05)+")");c.fillStyle=g;c.beginPath();c.ellipse(centre.x,centre.y,R*1.12,R*0.94,-0.08,0,6.284);c.fill();c.restore();var items=[];items.push({z:-60,draw:function(){var n=at(ORGANELLES[0][3]);for(var k=0;k<4;k++){var pts=[],rr=(92+k*17)*n.k;for(var a=0;a<=60;a++){var t=a/60*6.284,w=1+Math.sin(t*7+k*2+st.t)*0.055;pts.push({x:n.x+Math.cos(t)*rr*w*1.08,y:n.y+Math.sin(t)*rr*w*0.86})}path3(pts,"rgba(77,168,160,"+(0.9-k*0.16)+")",5-k*0.7)}}});items.push({z:at(ORGANELLES[0][3]).z,draw:function(){var p=at(ORGANELLES[0][3]);ball(p,82,"#7a63c8");var rr=82*p.k;c.save();c.beginPath();c.arc(p.x,p.y,rr,0,6.284);c.clip();c.strokeStyle="rgba(220,208,255,.55)";c.lineWidth=2;for(var i=0;i<22;i++){var a=i*2.7,d=rr*(i*37%80)/100;c.beginPath();c.arc(p.x+Math.cos(a)*d,p.y+Math.sin(a)*d,rr*0.16,a,a+3.6);c.stroke()}c.restore();c.save();c.strokeStyle="rgba(200,180,255,.8)";c.lineWidth=2.5;c.setLineDash([3,7]);c.beginPath();c.arc(p.x,p.y,rr,0,6.284);c.stroke();c.restore();ball({x:p.x+rr*0.18,y:p.y-rr*0.1,k:p.k,z:p.z},30,"#4b3790")}});[[128,98,50],[-30,-150,70],[176,-6,-70],[-180,120,-50]].forEach(function(pos,idx){items.push({z:at(pos).z,draw:function(){var p=at(pos),rr=46*p.k;c.save();c.translate(p.x,p.y);c.rotate(idx*0.9-0.4);var g2=c.createLinearGradient(0,-rr*0.55,0,rr*0.55);g2.addColorStop(0,"#f5b183");g2.addColorStop(0.5,"#e07840");g2.addColorStop(1,"#8a3d18");c.fillStyle=g2;c.beginPath();c.ellipse(0,0,rr,rr*0.52,0,0,6.284);c.fill();c.strokeStyle="rgba(255,220,190,.95)";c.lineWidth=3;c.lineJoin="round";c.beginPath();for(var i=0;i<=10;i++){var x=-rr*0.82+i*rr*0.164,y=(i%2?-1:1)*rr*0.3*(i===0||i===10?0.2:1);if(i)c.lineTo(x,y);else c.moveTo(x,y)}c.stroke();c.restore()}})});items.push({z:at(ORGANELLES[3][3]).z,draw:function(){var p=at(ORGANELLES[3][3]);for(var k=0;k<5;k++){var rr=(62-k*6)*p.k,y=p.y+(k-2)*15*p.k;c.save();c.strokeStyle=k%2?"#e8b64c":"#f2cd7e";c.lineWidth=9*p.k;c.lineCap="round";c.beginPath();c.arc(p.x,y+rr*0.55,rr,Math.PI*1.14,Math.PI*1.86);c.stroke();c.restore()}for(var i=0;i<6;i++){var f=(st.t*0.22+i/6)%1;ball({x:p.x+(60+f*120)*p.k,y:p.y-30*p.k-f*70*p.k+Math.sin(i*3)*18*p.k,k:p.k,z:p.z},9,"#f2cd7e",1-f*0.55)}}});items.push({z:20,draw:function(){var seed=31;function rnd(){seed=seed*16807%2147483647;return seed/2147483647}for(var i=0;i<90;i++){var a=rnd()*6.284,d=60+rnd()*165,y=(rnd()-0.5)*300,p=at([Math.cos(a)*d,y*0.72,Math.sin(a)*d*0.7],0.35);c.fillStyle="rgba(217,230,226,.92)";c.beginPath();c.arc(p.x,p.y,3.4*p.k+1,0,6.284);c.fill()}[[-152,-96,60],[70,168,-30]].forEach(function(pos){ball(at(pos),26,"#c2452d")});var v=at([96,-132,-20]);ball(v,44,"#3d8fa8",0.82);var ce=at(ORGANELLES[6][3]);c.save();c.strokeStyle="rgba(91,200,224,.75)";c.lineWidth=2;for(var k=0;k<14;k++){var t=k/14*6.284;c.beginPath();c.moveTo(ce.x,ce.y);c.lineTo(ce.x+Math.cos(t)*52*ce.k,ce.y+Math.sin(t)*52*ce.k);c.stroke()}c.restore();ball(ce,12,"#5bc8e0")}});items.sort(function(a,b){return a.z-b.z}).forEach(function(it){it.draw()});if(mem>0.03){c.save();c.globalAlpha=mem;c.strokeStyle="rgba(126,224,205,.5)";c.lineWidth=10;c.beginPath();c.ellipse(centre.x,centre.y,R*1.12,R*0.94,-0.08,0,6.284);c.stroke();for(var i=0;i<110;i++){var t=i/110*6.284,x=centre.x+Math.cos(t)*R*1.12,y=centre.y+Math.sin(t)*R*0.94;c.fillStyle=i%11===0?"#ffd98a":"#a9ecdd";c.beginPath();c.arc(x,y,i%11===0?7:4.4,0,6.284);c.fill()}var shine=c.createRadialGradient(centre.x-R*0.55,centre.y-R*0.6,0,centre.x-R*0.55,centre.y-R*0.6,R*0.9);shine.addColorStop(0,"rgba(255,255,255,.30)");shine.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=shine;c.beginPath();c.ellipse(centre.x,centre.y,R*1.12,R*0.94,-0.08,0,6.284);c.fill();c.restore()}var sel=ORGANELLES[P.org],sp=P.org===7?proj(0,225,0):at(sel[3]);c.save();c.strokeStyle="#ffd98a";c.lineWidth=2.5;c.setLineDash([6,5]);c.beginPath();c.arc(sp.x,sp.y,(P.org===0?96:P.org===2?150:P.org===7?40:66)*sp.k+Math.sin(performance.now()/280)*3,0,6.284);c.stroke();c.restore();labLabel(sp,L(sel[0],sel[1]),-(P.org===2?165:105)*sp.k,"#ffd98a")}var ATOMS={H:["#e8edf0",27,"هيدروجين","Hydrogen"],O:["#d63a2e",43,"أكسجين","Oxygen"],C:["#3a4148",42,"كربون","Carbon"],N:["#3a63d6",42,"نيتروجين","Nitrogen"]};function molecules(){var{sin:s,cos:co}=Math,rad=Math.PI/180,w=52.25*rad,tet=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]].map(function(v){return v.map(function(x){return x/Math.sqrt(3)*150})}),nh=[0,1,2].map(function(i){var a=i/3*6.284+0.6,th=68.2*rad;return[s(th)*co(a)*148,-co(th)*148,s(th)*s(a)*148]});return[{name:["الماء","Water"],formula:"H₂O",mass:"18.0",angle:"104.5°",shape:["منحني، قطبي بقوة","Bent, strongly polar"],note:["زوجان حرّان على الأكسجين يدفعان الهيدروجينين فينحني الجزيء، وتصبح جهة الأكسجين سالبة وجهة الهيدروجين موجبة. من هنا الروابط الهيدروجينية التي تجعل الماء يغلي عند 100°م بدل أن يكون غازاً كجيرانه.","Two lone pairs on oxygen push the hydrogens together, bending the molecule so the oxygen side is negative and the hydrogen side positive. Hydrogen bonding follows, which is why water boils at 100°C instead of being a gas like its neighbours."],atoms:[["O",0,34,0],["H",-s(w)*148,34-co(w)*148,0],["H",s(w)*148,34-co(w)*148,0]],bonds:[[0,1,1],[0,2,1]],charges:!0},{name:["ثاني أكسيد الكربون","Carbon dioxide"],formula:"CO₂",mass:"44.0",angle:"180°",shape:["مستقيم، غير قطبي","Linear, nonpolar"],note:["رابطتان مزدوجتان ولا زوج حر على الكربون، فتتباعد الأكسجينتان إلى أقصى ما يمكن: خط مستقيم. قطبيتا الرابطتين متساويتان ومتعاكستان فتلغيان بعضهما تماماً.","Two double bonds and no lone pair on carbon, so the oxygens move as far apart as possible: a straight line. The two bond dipoles are equal and opposite, and they cancel exactly."],atoms:[["C",0,0,0],["O",-168,0,0],["O",168,0,0]],bonds:[[0,1,2],[0,2,2]]},{name:["الميثان","Methane"],formula:"CH₄",mass:"16.0",angle:"109.5°",shape:["رباعي أوجه منتظم","Regular tetrahedron"],note:["أربعة أزواج رابطة ولا زوج حر، فتتوزع الهيدروجينات على رؤوس رباعي أوجه كامل. ادفع أي هيدروجين في خيالك وستجد أن أي ترتيب آخر يقرّب اثنين من بعضهما.","Four bonding pairs and no lone pair, so the hydrogens take the corners of a perfect tetrahedron. Push any hydrogen in your mind and every other arrangement brings two of them closer."],atoms:[["C",0,0,0]].concat(tet.map(function(v){return["H"].concat(v)})),bonds:[[0,1,1],[0,2,1],[0,3,1],[0,4,1]]},{name:["الأمونيا","Ammonia"],formula:"NH₃",mass:"17.0",angle:"107°",shape:["هرم ثلاثي، قطبي","Trigonal pyramid, polar"],note:["زوج حر واحد على النيتروجين يحتل الرأس الرابع من رباعي الأوجه ويدفع الهيدروجينات الثلاثة إلى أسفل، فتنكمش الزاوية من 109.5° إلى 107°. هذا الزوج الحر نفسه هو ما يجعل الأمونيا قاعدة تلتقط البروتونات.","One lone pair on nitrogen takes the fourth tetrahedral corner and pushes the three hydrogens down, squeezing the angle from 109.5° to 107°. That same lone pair is what makes ammonia a base that grabs protons."],atoms:[["N",0,30,0]].concat(nh.map(function(v){return["H",v[0],v[1]+30,v[2]]})),bonds:[[0,1,1],[0,2,1],[0,3,1]],lone:1}]}function drawMolecule(dt){labBackground("lab");var P=labP(),st=LAB.st.molecule,c=labCtx,m=molecules()[P.mol];if(LAB.playing)st.t+=dt;labFloor(-215,280,56);var amp=2+(P.temp-50)/550*15,pts=m.atoms.map(function(a,i){var ph=st.t*(4+P.temp/90)+i*2.1;return proj(a[1]+Math.sin(ph)*amp*(i?1:0.3),a[2]+Math.cos(ph*1.3)*amp*(i?1:0.3),a[3]+Math.sin(ph*0.7)*amp*(i?1:0.3))});if(!P.style)m.bonds.forEach(function(b){var a=pts[b[0]],d=pts[b[1]],dx=d.x-a.x,dy=d.y-a.y,len=Math.hypot(dx,dy)||1,nx=-dy/len,ny=dx/len,offs=b[2]===2?[-9,9]:[0];offs.forEach(function(o){var g=c.createLinearGradient(a.x+nx*o,a.y+ny*o,d.x+nx*o,d.y+ny*o);g.addColorStop(0,"#9fb4bc");g.addColorStop(0.5,"#e6eef2");g.addColorStop(1,"#7d929c");c.save();c.strokeStyle=g;c.lineWidth=(b[2]===2?10:17)*a.k;c.lineCap="round";c.beginPath();c.moveTo(a.x+nx*o*a.k,a.y+ny*o*a.k);c.lineTo(d.x+nx*o*a.k,d.y+ny*o*a.k);c.stroke();c.restore()})});var order=pts.map(function(p,i){return i}).sort(function(a,b){return pts[a].z-pts[b].z});order.forEach(function(i){var a=m.atoms[i],info=ATOMS[a[0]],rr=ball(pts[i],info[1]*(P.style?1.95:1),info[0]);c.save();c.font="800 "+Math.max(12,rr*0.72)+"px system-ui, sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillStyle=a[0]==="H"?"#23303a":"rgba(255,255,255,.96)";c.fillText(a[0],pts[i].x,pts[i].y+1);c.restore()});if(m.charges&&LAB.labels){labLabel(pts[0],"δ⁻",-62*pts[0].k,"#ff9a8a");labLabel(pts[1],"δ⁺",48*pts[1].k,"#9ecbff");labLabel(pts[2],"δ⁺",48*pts[2].k,"#9ecbff")}if(m.lone&&LAB.labels){var lp=proj(0,128,0);ball({x:lp.x-13*lp.k,y:lp.y,k:lp.k,z:lp.z},9,"#ffd98a");ball({x:lp.x+13*lp.k,y:lp.y,k:lp.k,z:lp.z},9,"#ffd98a");labLabel(lp,L("زوج حر","lone pair"),-34,"#ffd98a")}c.save();c.font="800 30px system-ui, Tahoma, sans-serif";c.textAlign="center";c.fillStyle="rgba(234,255,248,.94)";c.fillText(m.formula+"   ·   "+m.angle,labW/2,labH-26);c.restore()}var DNA_SEQ="ATGCGTACGTTAGCCGGATCAAGTTCGGATCGATCGT",BASES={A:["#e0a53c","أدينين","Adenine"],T:["#4d9fe0","ثايمين","Thymine"],G:["#3fae7a","غوانين","Guanine"],C:["#c85a7a","سيتوسين","Cytosine"]},PAIR={A:"T",T:"A",G:"C",C:"G"};function drawDNA(dt){labBackground("bio");var P=labP(),st=LAB.st.dna,c=labCtx;if(LAB.playing)st.t+=dt;var n=DNA_SEQ.length,unzip=P.unzip/100,items=[],back1=[],back2=[];for(var i=0;i<n;i++){var y=(i-(n-1)/2)*17.5,th=i*0.5984761904761905+st.t*0.35,open=clamp((unzip*n-i)/4,0,1),sep=open*150,twist=1-open*0.88,r=92*twist,a1=th*twist,a2=th*twist+Math.PI,p1=proj(Math.cos(a1)*r-sep,y,Math.sin(a1)*r),p2=proj(Math.cos(a2)*r+sep,y,Math.sin(a2)*r);back1.push(p1);back2.push(p2);(function(i,p1,p2,open){var b1=DNA_SEQ[i],b2=PAIR[b1],q1={x:p1.x+(p2.x-p1.x)*0.3,y:p1.y+(p2.y-p1.y)*0.3,k:p1.k,z:p1.z},q2={x:p1.x+(p2.x-p1.x)*0.7,y:p1.y+(p2.y-p1.y)*0.7,k:p2.k,z:p2.z};items.push({z:(p1.z+p2.z)/2,draw:function(){if(open<0.6){var nb=b1==="A"||b1==="T"?2:3;c.save();c.strokeStyle="rgba(234,255,248,"+(0.85-open)+")";c.lineWidth=1.6;c.setLineDash([3,4]);for(var k=0;k<nb;k++){var o=(k-(nb-1)/2)*7;c.beginPath();c.moveTo(q1.x,q1.y+o);c.lineTo(q2.x,q2.y+o);c.stroke()}c.restore()}line3(p1,q1,shadeHex(BASES[b1][0],-20),9*p1.k);line3(p2,q2,shadeHex(BASES[b2][0],-20),9*p2.k);[[q1,b1],[q2,b2]].forEach(function(x){var rr=ball(x[0],15,BASES[x[1]][0]);if(P.letters&&rr>7){c.save();c.font="800 "+Math.max(9,rr*0.95)+"px system-ui, sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillStyle="#fff";c.fillText(x[1],x[0].x,x[0].y+1);c.restore()}})}})})(i,p1,p2,open)}[back1,back2].forEach(function(back){path3(back,"rgba(180,220,240,.92)",7);back.forEach(function(p,i){if(i%1===0)ball(p,8.5,i%2?"#8fc4e8":"#d7ecfa")})});items.sort(function(a,b){return a.z-b.z}).forEach(function(it){it.draw()});if(unzip>0.04){var i2=clamp(Math.round(unzip*n),0,n-1);labLabel(proj(0,(i2-(n-1)/2)*17.5,120),L("شوكة النسخ","replication fork"),-6,"#ffd98a")}}function gasBox(){var P=LAB.P.gas;return{x:95+P.vol*1.55,y:178,z:150}}function drawGas(dt){labBackground("lab");var P=labP(),st=LAB.st.gas,c=labCtx,B=gasBox();labFloor(-B.y-14,300,60);var speedF=Math.sqrt(P.temp/300);if(LAB.playing){st.hitT+=dt;for(var i=0;i<P.n;i++){var p=st.ps[i];["x","y","z"].forEach(function(ax){p[ax]+=p["v"+ax]*speedF*dt*1.5;if(p[ax]>1){p[ax]=2-p[ax];p["v"+ax]=-Math.abs(p["v"+ax]);st.hits++}if(p[ax]<-1){p[ax]=-2-p[ax];p["v"+ax]=Math.abs(p["v"+ax]);st.hits++}})}if(st.hitT>=0.5){st.rate=Math.round(st.hits/st.hitT);st.hits=0;st.hitT=0}}function corner(sx,sy,sz){return proj(sx*B.x,sy*B.y,sz*B.z)}var faces=[[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1]],[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]],[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]]];faces.forEach(function(f){path3(f.map(function(v){return corner(v[0],v[1],v[2])}),"rgba(150,210,225,.5)",1.6,"rgba(120,190,215,.09)")});var items=[];for(var j=0;j<P.n;j++)(function(p){var q=proj(p.x*B.x*0.94,p.y*B.y*0.94,p.z*B.z*0.94),sp=Math.hypot(p.vx,p.vy,p.vz)*speedF,hot=clamp((sp-0.35)/1.5,0,1),col=hot<0.5?"#3d8fe0":hot<0.78?"#e8a53c":"#e04a30";items.push({z:q.z,draw:function(){c.save();c.globalAlpha=0.34;c.strokeStyle=col;c.lineWidth=3*q.k;c.lineCap="round";c.beginPath();c.moveTo(q.x,q.y);c.lineTo(q.x-p.vx*46*speedF*q.k,q.y+p.vy*46*speedF*q.k);c.stroke();c.restore();ball(q,10.5,col)}})})(st.ps[j]);items.sort(function(a,b){return a.z-b.z}).forEach(function(it){it.draw()});var piston=[[1,-1,-1],[1,-1,1],[1,1,1],[1,1,-1]].map(function(v){return corner(v[0],v[1],v[2])});path3(piston,"rgba(255,217,138,.95)",3,"rgba(232,160,32,.30)");line3(proj(B.x,0,0),proj(B.x+150,0,0),"#c8d6dc",9);var knob=proj(B.x+168,0,0);ball(knob,20,"#e8a020");[[[-1,1,-1],[1,1,-1]],[[-1,1,1],[1,1,1]],[[-1,-1,1],[1,-1,1]],[[-1,1,-1],[-1,1,1]],[[-1,-1,1],[-1,1,1]]].forEach(function(e){line3(corner(e[0][0],e[0][1],e[0][2]),corner(e[1][0],e[1][1],e[1][2]),"rgba(180,225,240,.75)",2.2)});labLabel(knob,L("المكبس","piston"),-40,"#ffd98a");if(P.temp>430){var f0=proj(0,-B.y-6,0);c.save();c.font="26px system-ui";c.textAlign="center";c.fillText("\uD83D\uDD25 \uD83D\uDD25 \uD83D\uDD25",f0.x,f0.y+34);c.restore()}}function drawWaves(dt){labBackground("water");var P=labP(),st=LAB.st.waves,c=labCtx;if(LAB.playing)st.t+=dt;var lam=P.lambda*19,k=6.284/lam,om=k*165,A=P.amp*0.85,sources=P.src===2?[[-P.sep/2,0],[P.sep/2,0]]:[[0,0]];function height(x,z){var y=0;sources.forEach(function(s){var r=Math.hypot(x-s[0],z-s[1]);y+=A*Math.sin(k*r-om*st.t)/(1+r/340)});return y/(P.src===2?1.35:1)}var N=30,size=285,step=size*2/N,grid=[];for(var i=0;i<=N;i++){grid.push([]);for(var j=0;j<=N;j++){var x=-size+i*step,z=-size+j*step;grid[i].push({p:proj(x,height(x,z),z),h:height(x,z)})}}var quads=[];for(var a=0;a<N;a++)for(var b=0;b<N;b++){var q=[grid[a][b],grid[a+1][b],grid[a+1][b+1],grid[a][b+1]];quads.push({z:(q[0].p.z+q[2].p.z)/2,q,h:(q[0].h+q[1].h+q[2].h+q[3].h)/4})}quads.sort(function(x,y){return x.z-y.z});quads.forEach(function(it){var f=clamp(it.h/(A*1.15)*0.5+0.5,0,1),r=Math.round(6+f*f*120),g=Math.round(52+f*165),bl=Math.round(96+f*130);path3(it.q.map(function(x){return x.p}),"rgba(190,240,255,.16)",0.7,"rgb("+r+","+g+","+bl+")")});sources.forEach(function(s){var p=proj(s[0],height(s[0],s[1])+14,s[1]),rr=13*p.k,glow=c.createRadialGradient(p.x,p.y,0,p.x,p.y,rr*3);glow.addColorStop(0,"rgba(255,217,138,.95)");glow.addColorStop(1,"rgba(255,180,60,0)");c.fillStyle=glow;c.beginPath();c.arc(p.x,p.y,rr*3,0,6.284);c.fill();ball(p,13,"#e8a020")});if(P.src===2)labLabel(proj(0,96,0),L("خطوط السكون = تداخل هدّام","still lines = destructive interference"),0,"#ffd98a")}var PLACES=[["الأرض","Earth",9.81],["القمر","the Moon",1.62],["المريخ","Mars",3.71],["المشتري","Jupiter",24.79]];function drawPendulum(dt){labBackground("lab");var P=labP(),st=LAB.st.pendulum,c=labCtx,g=PLACES[P.place][2],Lm=P.len/100;if(LAB.playing){var steps=24,h=Math.min(dt,0.05)/steps;for(var i=0;i<steps;i++){st.om+=-(g/Lm)*Math.sin(st.th)*h;st.th+=st.om*h;st.t+=h}}labFloor(-238,300,60);var top=238,Lpx=96+Lm*112;[[[-235,-238,-70],[-235,top,-70]],[[235,-238,-70],[235,top,-70]],[[-235,top,-70],[235,top,-70]],[[-235,-238,-70],[-235,-238,80]],[[235,-238,-70],[235,-238,80]],[[-235,-238,80],[235,-238,80]]].forEach(function(e){line3(proj(e[0][0],e[0][1],e[0][2]),proj(e[1][0],e[1][1],e[1][2]),"#7fa3b0",6)});var pivot=proj(0,top,-70);ball(pivot,13,"#c8d6dc");var arc=[],maxA=P.angle*Math.PI/180;for(var a=0;a<=40;a++){var t=-maxA+a/40*maxA*2;arc.push(proj(Math.sin(t)*Lpx,top-Math.cos(t)*Lpx,-70))}c.save();c.setLineDash([4,7]);path3(arc,"rgba(255,217,138,.55)",2);c.restore();c.save();c.setLineDash([3,6]);line3(pivot,proj(0,top-Lpx-46,-70),"rgba(200,230,240,.5)",1.6);c.restore();var bx=Math.sin(st.th)*Lpx,by=top-Math.cos(st.th)*Lpx;if(LAB.playing){st.trail.push([bx,by]);if(st.trail.length>26)st.trail.shift()}st.trail.forEach(function(p,i){ball(proj(p[0],p[1],-70),10+P.mass*0.5,"#2fc4a8",i/st.trail.length*0.22)});line3(pivot,proj(bx,by,-70),"#e6eef2",3.4);var bob=proj(bx,by,-70),shadow=proj(bx*0.92,-236,-10);c.save();c.fillStyle="rgba(0,0,0,.4)";c.beginPath();c.ellipse(shadow.x,shadow.y,46*shadow.k,12*shadow.k,0,0,6.284);c.fill();c.restore();ball(bob,17+P.mass*0.85,"#e07840");c.save();c.font="800 14px system-ui, sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillStyle="rgba(255,255,255,.95)";c.fillText((P.mass/10).toFixed(1)+" kg",bob.x,bob.y+1);c.restore();var pe=(1-Math.cos(st.th))/(1-Math.cos(maxA)||1);pe=clamp(pe,0,1);var ke=1-pe,x0=labW-118,y0=labH-42,hh=Math.min(190,labH*0.42);[[L("وضع","PE"),pe,"#e8a020"],[L("حركة","KE"),ke,"#2fc4a8"]].forEach(function(bar,i){var x=x0+i*52;c.save();c.fillStyle="rgba(255,255,255,.13)";c.fillRect(x,y0-hh,38,hh);c.fillStyle=bar[2];c.fillRect(x,y0-hh*bar[1],38,hh*bar[1]);c.font="700 12px system-ui, Tahoma, sans-serif";c.textAlign="center";c.fillStyle="#eafff8";c.fillText(bar[0],x+19,y0+16);c.restore()});c.save();c.font="700 12px system-ui, Tahoma, sans-serif";c.textAlign="center";c.fillStyle="rgba(234,255,248,.85)";c.fillText(L("المجموع ثابت","the total never changes"),x0+45,y0-hh-12);c.restore()}var LAB_DRAW={solar:drawSolar,cell:drawCell,molecule:drawMolecule,dna:drawDNA,gas:drawGas,waves:drawWaves,pendulum:drawPendulum};function labReadouts(){var P=labP(),st=LAB.st[LAB.sim];function r(a,b){return[a,b]}if(LAB.sim==="solar"){var pl=PLANETS[P.planet];return[r(L("الزمن المار","Time passed"),st.days<730?num(Math.round(st.days))+" "+L("يوماً","days"):(st.days/365.25).toFixed(1)+" "+L("سنة أرضية","Earth years")),r(L(pl[0],pl[1])+" · "+L("البعد","distance"),pl[5]+" AU"),r(L("سنته","Its year"),pl[6]<1000?num(pl[6])+" "+L("يوماً","days"):(pl[6]/365.25).toFixed(1)+" "+L("سنة","years")),r(L("سرعته المدارية","Orbital speed"),pl[8]+" km/s"),r(L("نصف قطره","Radius"),num(pl[7])+" km"),r(L("دوراته حتى الآن","Laps so far"),(st.days/pl[6]).toFixed(2))]}if(LAB.sim==="cell"){var o=ORGANELLES[P.org];return[r(L("العضيّة المختارة","Selected"),L(o[0],o[1])),r(L("قطر خلية حيوانية","Typical diameter"),"10–30 µm"),r(L("ATP من غلوكوز واحد","ATP per glucose"),"30–32"),r(L("سمك الغشاء","Membrane thickness"),"~7.5 nm"),r(L("تفكيك الخلية","Pulled apart"),P.explode+"%")]}if(LAB.sim==="molecule"){var m=molecules()[P.mol];return[r(L("الصيغة","Formula"),m.formula),r(L("الكتلة المولية","Molar mass"),m.mass+" g/mol"),r(L("زاوية الرابطة","Bond angle"),m.angle),r(L("الشكل","Shape"),tx(m.shape)),r(L("الحرارة","Temperature"),P.temp+" K")]}if(LAB.sim==="dna"){var gc=DNA_SEQ.split("").filter(function(b){return b==="G"||b==="C"}).length;return[r(L("أزواج قاعدية","Base pairs shown"),DNA_SEQ.length),r(L("روابط هيدروجينية","Hydrogen bonds"),gc*3+(DNA_SEQ.length-gc)*2),r(L("نسبة G-C","G-C content"),Math.round(gc/DNA_SEQ.length*100)+"%"),r(L("قطر اللولب","Helix diameter"),"2 nm"),r(L("زوج في اللفة","Pairs per turn"),"10.5"),r(L("المفتوح للنسخ","Opened to copy"),P.unzip+"%")]}if(LAB.sim==="gas"){var n=P.n/1000,V=P.vol/100,press=n*0.0821*P.temp/V;return[r(L("الضغط P","Pressure P"),press.toFixed(2)+" atm"),r(L("الحجم V","Volume V"),V.toFixed(2)+" L"),r(L("الحرارة T","Temperature T"),P.temp+" K · "+(P.temp-273)+"°C"),r(L("الكمية n","Amount n"),n.toFixed(3)+" mol"),r(L("سرعة جزيء نيتروجين","N₂ molecular speed"),Math.round(Math.sqrt(24.942*P.temp/0.028))+" m/s"),r(L("ضربات على الجدار","Wall hits"),st.rate+"/"+L("ث","s"))]}if(LAB.sim==="waves"){var lam=P.lambda/100,v=0.5;return[r(L("الطول الموجي λ","Wavelength λ"),P.lambda+" cm"),r(L("التردد f = v/λ","Frequency f = v/λ"),(v/lam).toFixed(1)+" Hz"),r(L("سرعة الموجة","Wave speed"),"0.5 m/s"),r(L("المصادر","Sources"),P.src),r(L("السعة","Amplitude"),P.amp+"%")]}var g=PLACES[P.place][2],Lm=P.len/100,T=2*Math.PI*Math.sqrt(Lm/g),maxA=P.angle*Math.PI/180;return[r(L("زمن الدورة T","Period T"),T.toFixed(2)+" s"),r(L("التردد","Frequency"),(1/T).toFixed(2)+" Hz"),r(L("الطول L","Length L"),Lm.toFixed(2)+" m"),r(L("الجاذبية g","Gravity g"),g+" m/s²"),r(L("أقصى سرعة","Top speed"),Math.sqrt(2*g*Lm*(1-Math.cos(maxA))).toFixed(2)+" m/s"),r(L("الطاقة الكلية","Total energy"),(P.mass/10*g*Lm*(1-Math.cos(maxA))).toFixed(2)+" J")]}function paintLabReadouts(){$("labReadouts").innerHTML=labReadouts().map(function(x){return'<div class="lab-read"><span>'+esc(x[0])+"</span><b>"+esc(x[1])+"</b></div>"}).join("")}function labControlSpec(){var P=LAB.P;if(LAB.sim==="solar")return[["range","speed",L("سرعة الزمن","Speed of time"),1,400,1,function(v){return v+" "+L("يوم/ثانية","days/s")}],["select","planet",L("ركّز على كوكب","Focus on a planet"),PLANETS.map(function(p,i){return[i,L(p[0],p[1])]})],["select","orbits",L("خطوط المدارات","Orbit lines"),[[1,L("ظاهرة","Shown")],[0,L("مخفية","Hidden")]]]];if(LAB.sim==="cell")return[["select","org",L("اختر عضيّة","Choose an organelle"),ORGANELLES.map(function(o,i){return[i,L(o[0],o[1])]})],["range","explode",L("فكّك الخلية","Pull the cell apart"),0,100,1,function(v){return v+"%"}],["range","membrane",L("شفافية الغشاء","Membrane"),0,100,1,function(v){return v+"%"}]];if(LAB.sim==="molecule")return[["select","mol",L("الجزيء","Molecule"),molecules().map(function(m,i){return[i,tx(m.name)+" · "+m.formula]})],["range","temp",L("الحرارة","Temperature"),50,600,10,function(v){return v+" K"}],["select","style",L("طريقة العرض","Display"),[[0,L("كرات وعصي — الروابط واضحة","Ball and stick")],[1,L("ممتلئ الفراغ — الحجم الحقيقي","Space-filling")]]]];if(LAB.sim==="dna")return[["range","unzip",L("افتح السحّاب للنسخ","Unzip it to copy"),0,100,1,function(v){return v+"%"}],["select","letters",L("حروف القواعد","Base letters"),[[1,L("ظاهرة","Shown")],[0,L("مخفية","Hidden")]]]];if(LAB.sim==="gas")return[["range","temp",L("الحرارة","Temperature"),100,600,10,function(v){return v+" K"}],["range","vol",L("الحجم بالمكبس","Volume, with the piston"),50,150,5,function(v){return(v/100).toFixed(2)+" L"}],["range","n",L("عدد الجزيئات","Molecules"),20,160,10,function(v){return v}]];if(LAB.sim==="waves")return[["select","src",L("مصادر الموجة","Wave sources"),[[1,L("مصدر واحد","One source")],[2,L("مصدران — التداخل","Two sources — interference")]]],["range","lambda",L("الطول الموجي","Wavelength"),2,10,1,function(v){return v+" cm"}],["range","sep",L("المسافة بين المصدرين","Gap between sources"),60,300,10,function(v){return Math.round(v/3)+" mm"}],["range","amp",L("السعة","Amplitude"),10,100,5,function(v){return v+"%"}]];return[["range","len",L("طول الخيط","String length"),30,200,5,function(v){return(v/100).toFixed(2)+" m"}],["range","angle",L("زاوية الإطلاق","Release angle"),5,70,1,function(v){return v+"°"}],["range","mass",L("كتلة الثقل","Bob mass"),2,40,2,function(v){return(v/10).toFixed(1)+" kg"}],["select","place",L("أين أنت؟","Where are you?"),PLACES.map(function(p,i){return[i,L(p[0],p[1])+" · g="+p[2]]})]]}function labSelectedHtml(){var P=labP();if(LAB.sim==="solar"){var pl=PLANETS[P.planet];return'<div class="idea"><b>'+esc(L(pl[0],pl[1]))+"</b>"+esc(L(pl[9],pl[10]))+"</div>"}if(LAB.sim==="cell"){var o=ORGANELLES[P.org];return'<div class="idea"><b>'+esc(L(o[0],o[1]))+"</b>"+esc(L(o[4],o[5]))+"</div>"}if(LAB.sim==="molecule"){var m=molecules()[P.mol];return'<div class="idea"><b>'+esc(tx(m.name))+" · "+esc(m.formula)+"</b>"+esc(tx(m.note))+"</div>"}if(LAB.sim==="dna")return'<div class="idea"><b>'+L("القواعد الأربع","The four bases")+'</b><div class="row">'+Object.keys(BASES).map(function(b){return'<span class="lab-legend"><i style="background:'+BASES[b][0]+'"></i>'+b+" · "+esc(L(BASES[b][1],BASES[b][2]))+"</span>"}).join("")+"</div></div>";return""}function renderLabControls(){var P=labP(),spec=labControlSpec();$("labControls").innerHTML=spec.map(function(s){if(s[0]==="select")return'<div class="lab-ctl"><label class="fl" for="lc-'+s[1]+'">'+esc(s[2])+'</label><select id="lc-'+s[1]+'" data-p="'+s[1]+'">'+s[3].map(function(o){return'<option value="'+o[0]+'"'+(+P[s[1]]===+o[0]?" selected":"")+">"+esc(o[1])+"</option>"}).join("")+"</select></div>";return'<div class="lab-ctl"><label class="fl" for="lc-'+s[1]+'">'+esc(s[2])+' — <b id="lco-'+s[1]+'">'+esc(String(s[6](P[s[1]])))+'</b></label><input type="range" id="lc-'+s[1]+'" data-p="'+s[1]+'" min="'+s[3]+'" max="'+s[4]+'" step="'+s[5]+'" value="'+P[s[1]]+'"></div>'}).join("")+'<div id="labSelected">'+labSelectedHtml()+"</div>";spec.forEach(function(s){var el=$("lc-"+s[1]);el.oninput=el.onchange=function(){labP()[s[1]]=+el.value;if(s[0]==="range")$("lco-"+s[1]).textContent=s[6](+el.value);if(LAB.sim==="pendulum"&&s[1]!=="mass")resetLabState("pendulum");$("labSelected").innerHTML=labSelectedHtml();paintLabReadouts()}})}function renderLabExplain(){var info=LAB_INFO[LAB.sim];$("labExplain").innerHTML="<h3>"+esc(L("ماذا ترى أمامك؟","What are you looking at?"))+"</h3><p>"+esc(tx(info.what))+'</p><div class="lab-eq" dir="ltr">'+esc(tx(info.eq))+'</div><p class="hint">'+esc(tx(info.eqNote))+"</p>"+'<div class="keybox"><b>\uD83E\uDDEA '+L("جرّب هذا بيدك","Try this yourself")+"</b><p>"+esc(tx(info.tryIt))+'</p></div><div id="labCheck"></div><div class="row" style="margin-top:16px">'+'<button class="btn btn-teal btn-sm" type="button" id="labAI">✦ '+L("اشرحها لي بالنموذج واربطها بمنهجي","Explain it with the model, tied to my syllabus")+'</button><button class="btn btn-ghost btn-sm" type="button" id="labSpeak">'+L("اقرأ الشرح عليّ","Read the explanation aloud")+'</button></div><div id="labAIOut" style="margin-top:14px"></div>';renderLabCheck();$("labSpeak").onclick=function(){speak(tx(info.title)+". "+tx(info.what)+" "+tx(info.tryIt))};$("labAI").onclick=labAskModel}function renderLabCheck(){var info=LAB_INFO[LAB.sim],box=$("labCheck");box.innerHTML='<b style="display:block;margin-bottom:10px">'+L("سؤال واحد قبل أن تمضي","One question before you move on")+'</b><p class="q-text" style="margin-bottom:12px">'+esc(tx(info.q))+'</p><div class="opts">'+info.opts.map(function(o,i){return'<button class="opt" type="button" data-i="'+i+'">'+esc(tx(o))+"</button>"}).join("")+'</div><div id="labCheckOut"></div>';box.querySelectorAll(".opt").forEach(function(b){b.onclick=function(){var i=+b.getAttribute("data-i"),ok=i===info.a;box.querySelectorAll(".opt").forEach(function(x,k){x.disabled=!0;if(k===info.a)x.classList.add("right");else if(k===i)x.classList.add("wrong")});$("labCheckOut").innerHTML='<div class="feedback"><b class="'+(ok?"ok":"no")+'">'+(ok?L("صح يا بطل. ","Right, champion. "):L("قريب — انظر لماذا. ","Close — here is why. "))+"</b>"+esc(tx(info.why))+"</div>";markAnswer(ok);if(ok&&!LAB.awarded[LAB.sim]){LAB.awarded[LAB.sim]=1;award(20,L("فهمت محاكاة كاملة","You understood a whole simulation"))}}})}async function labAskModel(){var out=$("labAIOut"),info=LAB_INFO[LAB.sim];if(!aiOn()){out.innerHTML='<div class="idea"><b>'+L("شرح المختبر من جهازك","The shared model is not on yet")+"</b>"+L("المختبر يشتغل كاملاً على جهازك بدون نت، فلا يفوتك شيء منه.","The lab itself works in full with no model and no internet, so you are missing none of it. The shared model's proxy link has not been put in yet and you have not connected a personal key, so you can either wait for it to be switched on for everyone, or connect your own key now in steps I have laid out one by one.")+'<div class="row" style="margin-top:12px"><button class="btn btn-amber btn-sm" type="button" id="labGoSetup">'+L("اسأل سكندر","Take me through connecting, step by step")+"</button></div></div>";$("labGoSetup").onclick=goAISetup;return}var skLocal='<div class="idea"><b>'+L("✓ شرح فوري من جهازك","✓ Instant on-device explanation")+"</b>"+esc(tx(info.what))+'</div><div class="lesson-body"><p>'+esc(labReadouts().map(function(x){return x[0]+": "+x[1]}).join(" · "))+"</p></div>";out.innerHTML=skWorking(L("الشرح تحتك الآن. أطلب ربطاً أوسع من النموذج بمهلة 15 ثانية.","Explanation below now. Asking the model for more, 15s limit."))+skLocal;var state=labReadouts().map(function(x){return x[0]+": "+x[1]}).join("، "),prompt="الطالب ينظر الآن إلى محاكاة تفاعلية ثلاثية الأبعاد عنوانها «"+tx(info.title)+"»، وإعداداتها في هذه اللحظة: "+state+". "+"اشرح له ما يراه شرحاً حياً: الفكرة الكبرى، ثم ماذا تعني الأرقام التي أمامه بالضبط، ثم تجربتين يجريهما بيده على المنزلقات وما الذي سيتوقعه قبل أن يجرّب، ثم أكثر خطأ يقع فيه الطلاب في هذا الموضوع، ثم سؤال اختبار واحداً بجوابه المشروح. خاطبه مباشرة وشجّعه.";if(S.A)prompt+=`

وهذه مادة الطالب نفسه، فاربط الشرح بما فيها حيث يتقاطعان، ونبّه صراحة إن كان الموضوع غير موجود فيها:
"""
`+materialForAI(60000)+`
"""`;try{var r=await gemini(prompt,{max:4096});out.innerHTML='<div class="lesson-body">'+mdToHtml(r)+"</div>";award(8,L("شرح حي من المختبر","A live explanation from the lab"))}catch(e){out.innerHTML='<p class="hint">'+esc(e.message)+"</p>"+skLocal}}function goAISetup(){show("assistant")}function renderLabMatch(){var box=$("labMatch"),d=activeDoc();if(!d||!d.text){box.innerHTML="";return}var text=d.text.toLowerCase(),scored=LAB_ORDER.map(function(s){var hits=LAB_INFO[s].keys.split(" ").filter(function(k){return k.length>2&&text.indexOf(k.toLowerCase())>=0});return{sim:s,n:hits.length,hits:hits.slice(0,4)}}).filter(function(x){return x.n>=2}).sort(function(a,b){return b.n-a.n});if(!scored.length){box.innerHTML='<div class="idea" style="margin:0 0 18px"><b>'+L("منهجك لا يشبه محاكاة جاهزة بعد","Your syllabus does not match a ready simulation yet")+"</b>"+esc(L("قرأت «"+d.title+"» ولم أجد فيها موضوعاً من مواضيع المختبر السبعة. جرّب المختبر لمتعة الفهم، أو اسأل النموذج في أي محاكاة فيربطها بمادتك حيث يتقاطعان.","I read “"+d.title+"” and did not find one of the lab's seven topics in it. Enjoy the lab anyway, or ask the model inside any simulation and it will tie it to your material where they meet."))+"</div>";return}box.innerHTML='<div class="idea" style="margin:0 0 18px"><b>\uD83C\uDFAF '+L("قرأت منهجك، وهذه المحاكاة من صلبه","I read your syllabus, and this simulation is at its heart")+'</b><p style="margin-bottom:12px">'+esc(L("في «"+d.title+"» وجدت: "+scored[0].hits.join("، ")+".","In “"+d.title+"” I found: "+scored[0].hits.join(", ")+"."))+'</p><div class="row">'+scored.slice(0,3).map(function(x,i){return'<button class="btn '+(i?"btn-ghost":"btn-teal")+' btn-sm" type="button" data-sim="'+x.sim+'">'+LAB_INFO[x.sim].icon+" "+esc(tx(LAB_INFO[x.sim].title))+"</button>"}).join("")+"</div></div>";box.querySelectorAll("[data-sim]").forEach(function(b){b.onclick=function(){selectSim(b.getAttribute("data-sim"));$("labStage").scrollIntoView({behavior:"smooth",block:"center"})}})}function renderLabPicker(){$("labPicker").innerHTML=LAB_ORDER.map(function(s){var i=LAB_INFO[s];return'<button class="lab-pick" type="button" data-sim="'+s+'" aria-pressed="'+(LAB.sim===s)+'"><span class="lab-pick-icon" aria-hidden="true">'+i.icon+"</span><b>"+esc(tx(i.title))+"</b><small>"+esc(tx(i.sub))+"</small></button>"}).join("");$("labPicker").querySelectorAll("[data-sim]").forEach(function(b){b.onclick=function(){selectSim(b.getAttribute("data-sim"))}})}function selectSim(sim){LAB.sim=sim;LAB.rotX=LAB_VIEWS[sim][0];LAB.rotY=LAB_VIEWS[sim][1];LAB.zoom=1;resetLabState(sim);$("labTitle").textContent=LAB_INFO[sim].icon+"  "+tx(LAB_INFO[sim].title);$("labCanvas").setAttribute("aria-label",tx(LAB_INFO[sim].title)+". "+tx(LAB_INFO[sim].what));renderLabPicker();renderLabControls();renderLabExplain();paintLabReadouts();paintLabButtons()}function paintLabButtons(){$("labPlay").textContent=LAB.playing?L("⏸ إيقاف","⏸ Pause"):L("▶ تشغيل","▶ Play");$("labSpin").setAttribute("aria-pressed",LAB.auto?"true":"false");$("labSpin").textContent=L("دوران تلقائي","Auto-rotate");$("labLabels").setAttribute("aria-pressed",LAB.labels?"true":"false");$("labLabels").textContent=L("التسميات","Labels");$("labReset").textContent=L("من البداية","Reset");$("labHint").textContent=L("اسحب بإصبعك لتديرها، وقرّب بإصبعين أو بالزرين","Drag to turn it; pinch or use the buttons to zoom")}function sizeLabCanvas(){var cv=$("labCanvas"),box=cv.parentElement.getBoundingClientRect(),w=Math.max(280,box.width),h=clamp(w*0.72,340,560),dpr=Math.min(window.devicePixelRatio||1,1.5);cv.style.height=h+"px";cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);labCtx=cv.getContext("2d");labCtx.setTransform(dpr,0,0,dpr,0,0);labW=w;labH=h;labScale=Math.min(w/700,h/560)*1.06}function labFrame(now){if($("view-lab").hidden){LAB.raf=0;return}var dt=LAB.last?Math.min((now-LAB.last)/1000,0.06):0.016;LAB.last=now;if(LAB.auto&&LAB.playing&&!LAB.dragging)LAB.rotY+=dt*0.16;if(labCtx)LAB_DRAW[LAB.sim](dt);if(now-LAB.readoutAt>220){LAB.readoutAt=now;paintLabReadouts()}LAB.raf=requestAnimationFrame(labFrame)}function startLab(){if(!LAB.wired)wireLab();sizeLabCanvas();renderLessonLab();renderLabMatch();LAB.last=0;if(!LAB.raf)LAB.raf=requestAnimationFrame(labFrame)}function renderLab(){renderLessonLab();renderLabPicker();renderLabControls();renderLabExplain();paintLabReadouts();paintLabButtons();$("labTitle").textContent=LAB_INFO[LAB.sim].icon+"  "+tx(LAB_INFO[LAB.sim].title);renderLabMatch()}function wireLab(){LAB.wired=!0;var cv=$("labCanvas"),pointers={},pinch=0;cv.addEventListener("pointerdown",function(e){pointers[e.pointerId]={x:e.clientX,y:e.clientY};LAB.dragging=!0;cv.setPointerCapture(e.pointerId);var ids=Object.keys(pointers);if(ids.length===2)pinch=Math.hypot(pointers[ids[0]].x-pointers[ids[1]].x,pointers[ids[0]].y-pointers[ids[1]].y)});cv.addEventListener("pointermove",function(e){var p=pointers[e.pointerId];if(!p)return;var ids=Object.keys(pointers);if(ids.length===2){pointers[e.pointerId]={x:e.clientX,y:e.clientY};var d=Math.hypot(pointers[ids[0]].x-pointers[ids[1]].x,pointers[ids[0]].y-pointers[ids[1]].y);if(pinch)LAB.zoom=clamp(LAB.zoom*d/pinch,0.55,2.6);pinch=d;return}LAB.rotY+=(e.clientX-p.x)*0.009;LAB.rotX=clamp(LAB.rotX+(e.clientY-p.y)*0.007,-1.35,1.5);pointers[e.pointerId]={x:e.clientX,y:e.clientY}});["pointerup","pointercancel","pointerleave"].forEach(function(ev){cv.addEventListener(ev,function(e){delete pointers[e.pointerId];if(!Object.keys(pointers).length){LAB.dragging=!1;pinch=0}})});cv.addEventListener("wheel",function(e){if(!e.ctrlKey)return;e.preventDefault();LAB.zoom=clamp(LAB.zoom*(e.deltaY<0?1.1:0.9),0.55,2.6)},{passive:!1});cv.addEventListener("keydown",function(e){var used=!0;if(e.key==="ArrowRight")LAB.rotY+=0.14;else if(e.key==="ArrowLeft")LAB.rotY-=0.14;else if(e.key==="ArrowUp")LAB.rotX=clamp(LAB.rotX+0.1,-1.35,1.5);else if(e.key==="ArrowDown")LAB.rotX=clamp(LAB.rotX-0.1,-1.35,1.5);else if(e.key==="+"||e.key==="=")LAB.zoom=clamp(LAB.zoom*1.15,0.55,2.6);else if(e.key==="-")LAB.zoom=clamp(LAB.zoom*0.87,0.55,2.6);else if(e.key===" "){LAB.playing=!LAB.playing;paintLabButtons()}else used=!1;if(used)e.preventDefault()});$("labPlay").onclick=function(){LAB.playing=!LAB.playing;paintLabButtons()};$("labSpin").onclick=function(){LAB.auto=!LAB.auto;paintLabButtons()};$("labLabels").onclick=function(){LAB.labels=!LAB.labels;paintLabButtons()};$("labReset").onclick=function(){selectSim(LAB.sim)};$("labZoomIn").onclick=function(){LAB.zoom=clamp(LAB.zoom*1.2,0.55,2.6)};$("labZoomOut").onclick=function(){LAB.zoom=clamp(LAB.zoom*0.84,0.55,2.6)};var rt=null;window.addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(function(){if(!$("view-lab").hidden)sizeLabCanvas()},160)})}
/* ===== حوّل درسك إلى مختبر: PDF أو نص ← مشاهد تفاعلية متسلسلة =====
   النموذج المدمج يرجع خطة JSON فقط، وهنا تُفحص كل قيمة قبل أن تلمس الشاشة:
   لا كود ولا HTML ولا معادلات حرة من النموذج، بل أنواع مشاهد معروفة ومنزلقات
   محدودة وعلاقة ضرب آمنة الأسس. وإن غاب النت أو فشل النموذج بُنيت المشاهد
   على الجهاز من عناوين النص وجمله الأساسية حرفياً، بلا اختراع. */
var LL_VISUALS=["orbit","particles","wave","flow","cycle","network","structure","forces"],
 LL_EFFECTS=["speed","amount","distance","strength","spread","amplitude","size","progress"],
 LL_COLORS={teal:"#2fc4a8",amber:"#f0b44a",sky:"#5db3e8",violet:"#a99ae0",rose:"#e07a63",green:"#7fc96b",slate:"#9db8b1"},
 LL_COLOR_ORDER=["teal","amber","sky","violet","rose","green","slate"],
 LL={mode:"pdf",title:"",text:"",file:null,busy:!1,status:"",plan:null,scene:0,values:{},answers:{},awarded:{},
     playing:!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches),labels:!0,
     rotX:.42,rotY:-.55,zoom:1,raf:0,last:0,time:0,dragging:!1,ctx:null,W:0,H:0,scale:1,css:!1};

function llCss(){if(LL.css)return;LL.css=!0;var s=document.createElement("style");s.textContent=
".ll-builder{border:1.5px solid var(--teal);border-radius:24px;background:var(--card);padding:24px;margin:0 0 22px}"+
".ll-head{display:flex;gap:15px;align-items:flex-start;flex-wrap:wrap}.ll-head h3{font-size:1.35rem;font-weight:800;margin-bottom:4px}"+
".ll-head p{color:var(--muted);max-width:44em}.ll-mark{width:56px;height:56px;border-radius:17px;background:var(--teal-soft);color:var(--teal);display:grid;place-items:center;flex:none}"+
".ll-mark svg{width:31px;height:31px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}"+
".ll-badge{margin-inline-start:auto;background:var(--amber-soft);color:var(--ink);border-radius:999px;padding:6px 14px;font-size:.84rem;font-weight:800}"+
".ll-modes{display:flex;gap:8px;flex-wrap:wrap;margin:20px 0 14px}.ll-drop{display:block;border:2.5px dashed var(--line);border-radius:18px;padding:26px 18px;text-align:center;cursor:pointer;background:var(--bg);transition:border-color .15s,background .15s}"+
".ll-drop:hover,.ll-drop.over{border-color:var(--teal);background:var(--teal-soft)}.ll-drop b{display:block;font-size:1.1rem;margin:7px 0 2px}.ll-drop p{color:var(--muted);font-size:.92rem}"+
".ll-drop svg{width:46px;height:46px;stroke:var(--teal);fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}"+
".ll-file{display:flex;gap:12px;align-items:center;flex-wrap:wrap;background:var(--teal-soft);border-radius:15px;padding:13px 16px;margin-top:12px}.ll-file b{overflow-wrap:anywhere}"+
".ll-builder textarea{min-height:158px}.ll-actions{display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin-top:16px}.ll-actions .hint{flex:1;min-width:220px}"+
".ll-status:empty{display:none}.ll-status{display:flex;gap:12px;align-items:center;background:var(--card2);border-radius:15px;padding:14px 17px;margin-top:16px;line-height:1.7}"+
".ll-status.err{background:var(--rose-soft)}.ll-spin{width:22px;height:22px;border-radius:50%;border:3px solid var(--line);border-top-color:var(--teal);flex:none;animation:llspin .8s linear infinite}@keyframes llspin{to{transform:rotate(360deg)}}"+
".ll-result{margin:0 0 30px}.ll-result-head{display:flex;gap:12px;align-items:flex-start;flex-wrap:wrap;margin-bottom:8px}.ll-result-head h3{font-size:1.5rem;font-weight:800}"+
".ll-source{background:var(--sky-soft);color:var(--ink);border-radius:999px;padding:6px 14px;font-size:.84rem;font-weight:800;white-space:nowrap}.ll-intro{color:var(--muted);max-width:52em;margin-bottom:16px}"+
".ll-concepts{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:10px;margin:0 0 20px}.ll-concept{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px 16px}"+
".ll-concept b{color:var(--teal);display:block;margin-bottom:3px}.ll-concept span{color:var(--muted);font-size:.9rem;line-height:1.65;display:block}"+
".ll-scenes{display:grid;grid-template-columns:repeat(auto-fit,minmax(158px,1fr));gap:9px;margin:0 0 16px}.ll-scene-btn{text-align:start;background:var(--card);border:1.5px solid var(--line);border-radius:16px;padding:12px 14px;display:flex;gap:10px;align-items:flex-start;min-height:72px}"+
".ll-scene-btn:hover{border-color:var(--teal)}.ll-scene-btn[aria-pressed='true']{border-color:var(--teal);background:var(--teal-soft)}.ll-scene-btn b{font-size:.95rem;line-height:1.5}.ll-scene-btn small{display:block;color:var(--muted);font-size:.78rem}"+
".ll-num{width:29px;height:29px;border-radius:50%;background:var(--card2);color:var(--muted);display:grid;place-items:center;font-weight:800;flex:none}.ll-scene-btn[aria-pressed='true'] .ll-num{background:var(--teal);color:var(--teal-ink)}.ll-num.done{background:var(--amber);color:#2a1c02}"+
".ll-layout{display:grid;grid-template-columns:1.68fr .88fr;gap:18px;align-items:start}.ll-stage canvas{display:block;width:100%;touch-action:none;cursor:grab}.ll-stage canvas:active{cursor:grabbing}"+
".ll-legend{display:flex;gap:7px 14px;flex-wrap:wrap;padding:10px 15px;background:#0a2422;color:#cfe8e0;font-size:.86rem;font-weight:700}.ll-legend span{display:inline-flex;gap:7px;align-items:center}.ll-legend i{width:13px;height:13px;border-radius:50%;flex:none}"+
".ll-controls{padding:20px}.ll-controls h4{margin:0 0 14px;font-size:1.05rem}.ll-readout{background:var(--deep);color:#eafff8;border-radius:18px;padding:16px 18px;margin:16px 0}.ll-readout span{display:block;color:#a9d3c9;font-size:.86rem}"+
".ll-readout b{font-size:1.65rem;line-height:1.35;color:#ffd98a}.ll-readout small{display:block;color:#cfe8e0;margin-top:3px;line-height:1.6}"+
".ll-explain{margin-top:18px}.ll-explain h3{margin-bottom:6px}.ll-goal{color:var(--teal);font-weight:800;margin-bottom:10px}"+
".ll-evidence{background:var(--amber-soft);border-radius:15px;padding:14px 18px;margin:16px 0;line-height:1.8}.ll-evidence b{display:block;font-size:.86rem;margin-bottom:3px}"+
".ll-nav{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:16px}.ll-nav .hint{margin-inline:auto}"+
".ll-ready{border-top:1px solid var(--line);padding-top:26px;margin:6px 0 16px}.ll-ready h3{font-size:1.3rem;font-weight:800;margin-bottom:4px}.ll-ready p{color:var(--muted)}"+
"@media(max-width:860px){.ll-layout{grid-template-columns:1fr}.ll-builder{padding:18px}.ll-badge{margin-inline-start:0}}";
 document.head.appendChild(s)}

function llText(v,max){return String(v==null?"":v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g," ").replace(/\s+/g," ").trim().slice(0,max||400)}
function llNum(v,lo,hi,fb){v=+v;return isFinite(v)?clamp(v,lo,hi):fb}
function llScene(){return LL.plan?LL.plan.scenes[LL.scene]:null}
function llSetCamera(){var s=llScene();if(!s)return;
 var c={orbit:[.85,-.4],particles:[.34,-.5],wave:[.92,-.42],flow:[.26,-.2],cycle:[.55,-.34],network:[.34,-.5],structure:[.3,-.5],forces:[.16,-.3]}[s.visual]||[.42,-.55];
 LL.rotX=c[0];LL.rotY=c[1];LL.zoom=1}
function llVisualName(v){return {orbit:L("مدارات","Orbits"),particles:L("جسيمات","Particles"),wave:L("موجات","Waves"),flow:L("تدفق وخطوات","Flow"),cycle:L("دورة","Cycle"),network:L("شبكة علاقات","Network"),structure:L("بنية تُفكَّك","Structure"),forces:L("قوى وأسهم","Forces")}[v]||v}

function renderLessonLab(){llCss();renderLabBuilder();renderLessonResult();
 var r=$("labReadyHead");if(r)r.innerHTML='<div class="ll-ready"><h3>'+esc(L("المحاكاة السبع الجاهزة","The seven ready-made simulations"))+"</h3><p>"+
 esc(L("هذه تبقى كما هي دائماً: معادلاتها حقيقية، وتشتغل على جهازك بعد أول فتح حتى بلا نت.","These stay exactly as they are: real equations, running on your device after the first open, even with no internet."))+"</p></div>"}

function renderLabBuilder(){var box=$("labBuilder");if(!box)return;var d=activeDoc(),hasCurrent=!!(d&&d.text);
 if(LL.mode==="current"&&!hasCurrent)LL.mode="pdf";
 var modes=[["pdf",L("ملف PDF","A PDF file")],["text",L("نص ألصقه","Text I paste")]];
 if(hasCurrent)modes.push(["current",L("مادتي المفتوحة","My open material")]);
 var input="";
 if(LL.mode==="pdf"){
  input='<label class="ll-drop" id="llDrop" for="llFile"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 18v-7M9.5 13.5 12 11l2.5 2.5"/></svg><b>'+
   esc(L("اختر ملف PDF من جهازك، أو اسحبه إلى هنا","Choose a PDF from your device, or drag it here"))+"</b><p>"+
   esc(L("محاضرة، فصل من كتاب، ملخص أستاذك — أقرأ نصه على جهازك أولاً، ثم أصمم منه المشاهد.","A lecture, a book chapter, your teacher's notes — I read its text on your device first, then design the scenes from it."))+
   '</p></label><input class="sr-only" type="file" id="llFile" accept=".pdf,application/pdf" aria-label="'+esc(L("ملف PDF","PDF file"))+'">'+
   (LL.file?'<div class="ll-file"><b>'+esc(LL.file.name)+'</b><span class="hint">'+esc((LL.file.size/1048576).toFixed(1)+" MB")+
    '</span><button class="btn btn-ghost btn-sm" type="button" id="llClearFile" style="margin-inline-start:auto">'+esc(L("إزالة","Remove"))+"</button></div>":"");
 }else if(LL.mode==="text"){
  input='<div style="margin-bottom:12px"><label class="fl" for="llTitleIn">'+esc(L("عنوان الدرس (اختياري)","Lesson title (optional)"))+
   '</label><input type="text" id="llTitleIn" value="'+esc(LL.title)+'" placeholder="'+esc(L("مثال: قانون أوم والدوائر الكهربائية","For example: Ohm's law and electric circuits"))+'"></div>'+
   '<label class="fl" for="llTextIn">'+esc(L("الصق نص الدرس","Paste the lesson text"))+'</label><textarea id="llTextIn" rows="7" placeholder="'+
   esc(L("الصق فقرة علمية أو محاضرة كاملة هنا، وسأحوّل أفكارها إلى مشاهد تتحرك وتجرّب عليها بيدك…","Paste a science passage or a whole lecture here, and I will turn its ideas into scenes that move and that you can experiment on…"))+'">'+esc(LL.text)+
   '</textarea><p class="hint" id="llCount" style="margin-top:7px"></p>';
 }else{
  input='<div class="ll-file" style="margin-top:0"><div><b>'+esc(d.title)+'</b><p class="hint">'+
   esc(num(wordsOf(d.labText||d.text).length)+" "+L("كلمة من هذا الدرس جاهزة للمختبر","words open in the platform right now"))+"</p></div></div>";
 }
 box.innerHTML='<section class="ll-builder" aria-labelledby="llBuilderTitle"><div class="ll-head"><span class="ll-mark" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2.5 21 7.5v9L12 21.5 3 16.5v-9z"/><path d="M3 7.5 12 12.5l9-5M12 12.5v9"/></svg></span><div><h3 id="llBuilderTitle">'+
  esc(L("حوّل درسك إلى مختبر","Turn your lesson into a lab"))+"</h3><p>"+
  esc(L("ارفع PDF أو الصق نصاً، فيقرأه المختبر ويبني منه مشاهد متسلسلة: شرح مبسط، وأجسام تتحرك في فضاء ثلاثي الأبعاد، ومنزلقات تغيّر المتغيرات وترى النتيجة في لحظتها، وسؤال تحقق في كل مشهد.","Upload a PDF or paste text, and the lab reads it and builds a sequence of scenes from it: a plain explanation, bodies moving in 3D space, sliders that change the variables with the result in front of you, and a check question in every scene."))+
  '</p></div><span class="ll-badge">PDF · '+esc(L("نص","text"))+'</span></div><div class="ll-modes" role="group" aria-label="'+esc(L("مصدر الدرس","Lesson source"))+'">'+
  modes.map(function(m){return '<button class="chip" type="button" data-ll-mode="'+m[0]+'" aria-pressed="'+(LL.mode===m[0])+'">'+esc(m[1])+"</button>"}).join("")+
  "</div>"+input+'<div class="ll-actions"><button class="btn btn-teal" type="button" id="llBuild"'+(LL.busy?" disabled":"")+">"+
  esc(LL.busy?L("أبني مختبرك…","Building your lab…"):L("اصنع المختبر من درسي","Build the lab from my lesson"))+'</button><p class="hint">'+
  esc(L("أبني المشاهد على جهازك فوراً من نصك، والنموذج يحسّنها فقط إن ردّ خلال 15 ثانية.","With a connection, the built-in model designs the scenes from your text; without one, I build them on your device from the text's headings and key sentences. Either way, I will not invent facts for you."))+
  '</p></div><div class="ll-status'+(LL.statusErr?" err":"")+'" id="llStatus" aria-live="polite">'+(LL.status||"")+"</div></section>";
 box.querySelectorAll("[data-ll-mode]").forEach(function(b){b.onclick=function(){LL.mode=b.getAttribute("data-ll-mode");LL.status="";LL.statusErr=!1;renderLabBuilder()}});
 $("llBuild").onclick=llBuild;
 if(LL.mode==="pdf"){
  var fi=$("llFile"),dz=$("llDrop");
  fi.onchange=function(){llPickFile(this.files[0]);this.value=""};
  ["dragenter","dragover"].forEach(function(e){dz.addEventListener(e,function(ev){ev.preventDefault();dz.classList.add("over")})});
  ["dragleave","drop"].forEach(function(e){dz.addEventListener(e,function(ev){ev.preventDefault();dz.classList.remove("over")})});
  dz.addEventListener("drop",function(ev){llPickFile((ev.dataTransfer.files||[])[0])});
  if($("llClearFile"))$("llClearFile").onclick=function(){LL.file=null;renderLabBuilder()};
 }else if(LL.mode==="text"){
  var paint=function(){var n=wordsOf(LL.text).length;$("llCount").textContent=LL.text.trim()?num(n)+" "+L("كلمة جاهزة","words ready")+(n<25?L(" — أحتاج 25 كلمة على الأقل لأبني مشاهد تستحقك"," — I need at least 25 words to build scenes worth your time"):""):""};
  $("llTitleIn").oninput=function(){LL.title=this.value};
  $("llTextIn").oninput=function(){LL.text=this.value;paint()};
  paint();
 }}
function llPickFile(f){if(!f)return;
 if(!/\.pdf$/i.test(f.name)&&f.type!=="application/pdf"){LL.status=esc(L("هذا المدخل للـPDF وحده. إن كان درسك بصيغة أخرى فارفعه من الرئيسية ثم عد واختر «مادتي المفتوحة»، أو الصق نصه هنا.","This entrance is for PDFs alone. If your lesson is in another format, upload it from the home page and come back for “My open material”, or paste its text here."));LL.statusErr=!0;renderLabBuilder();return}
 LL.file=f;LL.status="";LL.statusErr=!1;renderLabBuilder()}
function llSay(msg,err,busy){LL.status=(busy?'<span class="ll-spin" aria-hidden="true"></span>':"")+"<span>"+esc(msg)+"</span>";LL.statusErr=!!err;
 var el=$("llStatus");if(el){el.className="ll-status"+(err?" err":"");el.innerHTML=LL.status}}

/* ---------- جمع النص، ثم النموذج أو الجهاز ---------- */
async function llBuild(){if(LL.busy)return;LL.busy=!0;renderLabBuilder();
 try{
  var title="",text="",kind="",existing=null;
  if(LL.mode==="pdf"){
   if(!LL.file)throw Error(L("اختر ملف PDF أولاً، أو بدّل إلى «نص ألصقه» إن كان الدرس في يدك نصاً.","Choose a PDF first, or switch to “Text I paste” if the lesson is already in your hands as text."));
   if(LL.file.size>25*1048576)throw Error(L("هذا الملف أكبر من 25 ميغابايت، وقراءته على الهاتف قد تعلّق الصفحة. ارفع فصلاً واحداً منه أو نسخة أخف.","This file is over 25 MB, and reading it on a phone could hang the page. Upload one chapter of it, or a lighter copy."));
   llSay(L("أقرأ نص الـPDF على جهازك…","Reading the PDF's text on your device…"),!1,!0);
   title=LL.file.name.replace(/\.pdf$/i,"").replace(/[_-]+/g," ").trim();
   text=await extractPDF(await LL.file.arrayBuffer());kind="PDF";
   if(wordsOf(text).length<25)throw Error(L("لم أجد نصاً يُقرأ في هذا الـPDF — غالباً صفحاته صور ممسوحة بلا طبقة نص. جرّب نسخة نصية، أو الصق النص هنا بنفسك.","I could not find readable text in this PDF — its pages are probably scanned images with no text layer. Try a text copy, or paste the text here yourself."));
  }else if(LL.mode==="text"){
   text=LL.text.trim();kind=L("نص","Text");
   if(wordsOf(text).length<25)throw Error(L("النص قصير بعد. الصق فقرة كاملة على الأقل — 25 كلمة فأكثر — حتى تخرج المشاهد من أفكار حقيقية لا من تخمين.","That is too short still. Paste at least a full passage — 25 words or more — so the scenes come from real ideas, not guesses."));
   title=LL.title.trim()||llGuessTitle(text);
  }else{
   var d=activeDoc();if(!d||!d.text)throw Error(L("لا مادة مفتوحة الآن. ارفع PDF أو الصق نصاً هنا.","No material is open right now. Upload a PDF or paste text here."));
   existing=d;title=d.title;text=d.labText||d.text;kind=d.kind||"";
  }
  text=cleanText(text);
  var A=analyse(text,title),why="";
  llSay(L("أبني المشاهد على جهازك من نصك نفسه، فوراً وبلا انتظار نت…","Building scenes on your device from your text, instantly…"),!1,!0);
  var plan=llLocalPlan(A,title);plan.localWhy=L("بنيته على جهازك فوراً","built instantly on your device");
  if(existing&&existing.researched){
   plan.intro=L("بنيت ","I built ")+plan.scenes.length+L(" مشهداً من درس «"," scenes from the lesson “")+title+
    L("» الذي بحثت عنه لك، بترتيب فصوله من أولها إلى آخرها. كل مشهد من مفاهيم فصله وجمله الأساسية كما جاءت في مصادره، وبلا قائمة المراجع، فالمشاهد من العلم نفسه لا من روابطه. اسحب المشهد بيدك لتديره داخل عالمه، وحرّك المنزلقات وانظر ما يتغير.","” that I researched for you, in the order of its chapters from first to last. Every scene comes from its chapter's concepts and key sentences as its sources have them, with the reference list left out, so the scenes are made of the science itself. Drag a scene to turn it, and move the sliders to see what changes.");
   plan.scenes.forEach(function(sc){
    sc.coverage=String(sc.coverage||"").replace(/من ملفك/g,"من الدرس").replace(/of your file/g,"of the lesson");
    sc.experiment=String(sc.experiment||"").replace(/نصك/g,"نص الدرس").replace(/ملفك/g,"درسك").replace(/your text/g,"the lesson").replace(/your file/g,"your lesson");
    sc.scaleNote=String(sc.scaleNote||"").replace(/ملفك/g,"الدرس").replace(/your file/g,"the lesson");
    if(sc.question)sc.question.prompt=String(sc.question.prompt||"").replace(/في نصك/g,"في هذا الدرس").replace(/نصك/g,"نص الدرس").replace(/your text/g,"this lesson")})}
  LL._enhance=(navigator.onLine!==!1&&aiOn()&&A.words<=2600&&plan.scenes.length<=6)?{A:A,title:title}:null; /* الملف الطويل يبقى كاملاً: النموذج يرى مختارات فقط وكان يقلّصه إلى خمسة مشاهد */
  if(!existing){
   var same=S.docs.filter(function(x){return x.text===text})[0];
   if(same)setActive(same.id);else setActive(addDoc(title,kind,text).id);
  }
  LL.plan=plan;LL.scene=0;LL.values={};LL.answers={};LL.awarded={};LL.time=0;llSetCamera();
  plan.scenes.forEach(function(s,i){LL.values[i]={};s.controls.forEach(function(c){LL.values[i][c.id]=c.value})});
  LL.busy=!1;LL.status="";LL.statusErr=!1;renderLabBuilder();renderLessonResult();
  award(20,L("درسك صار مختبراً يتحرك","Your lesson became a moving lab"));
  var out=$("labGenerated");if(out)out.scrollIntoView({behavior:"smooth",block:"start"});
  if(LL._enhance){var en=LL._enhance;LL._enhance=null;llSay(L("✓ مختبرك شغال تحتك الآن. أطلب من النموذج تحسيناً بمهلة 15 ثانية، وإن لم يرد يبقى مختبرك كما هو.","✓ Your lab is running below. Asking the model for an upgrade, 15s limit."),!1,!0);
   llModelPlan(en.A,en.title).then(function(p2){if(!p2||!p2.scenes||!p2.scenes.length)return;LL.plan=p2;LL.scene=0;LL.values={};LL.answers={};LL.awarded={};p2.scenes.forEach(function(s,i){LL.values[i]={};s.controls.forEach(function(c){LL.values[i][c.id]=c.value})});LL.status="";renderLabBuilder();renderLessonResult();toast(esc(L("وصل تحسين النموذج وحدّثت المشاهد","Model upgrade arrived")))}).catch(function(){llSay(L("النموذج لم يرد في الوقت، ومختبر جهازك تحتك شغال كاملاً.","The model did not answer in time; your on-device lab below is fully working."))})}
  else if(plan.scenes.length>6)llSay(L("✓ مختبرك كامل تحتك: ","✓ Your full lab is below: ")+plan.scenes.length+L(" مشهداً يغطي أقسام ملفك كلها حتى آخره، لا مختارات منه."," scenes covering every section of your file to its end, not a selection."))
 }catch(e){LL.busy=!1;renderLabBuilder();llSay((e&&e.message)||L("ما اكتمل البناء. جرّب مرة أخرى.","The build did not finish. Try again."),!0)}}
function llGuessTitle(text){var first=String(text).split(/\n+/).map(function(x){return x.trim()}).filter(Boolean)[0]||"";
 return first.length<=80&&wordsOf(first).length<=10?first.replace(/[:：]$/,""):L("درس من نصك","A lesson from your text")}

/* وسيط المنصة يقتطع الطلب عند 12000 حرف، فالمادة الطويلة تصل مختارات
   ممثلة: العناوين كلها والجمل الأساسية من كل قسم، لا أول الصفحات فقط. */
function llDigest(A){
 if(A.text.length<=7000)return {text:A.text,full:!0};
 var secs=A.sections.slice();
 if(secs.length>16){var picked=[];for(var i=0;i<16;i++)picked.push(secs[Math.round(i*(secs.length-1)/15)]);secs=picked}
 var per=Math.max(260,Math.floor(6600/Math.max(1,secs.length)));
 var parts=secs.map(function(s){
  var key=(s.key||[]).map(function(k){return k.text}).join(" ");
  var body=s.body.slice(0,Math.max(0,per-key.length-40));
  return ("## "+s.title+"\n"+key+(body?"\n"+body:"")).slice(0,per+80)});
 return {text:parts.join("\n\n").slice(0,7000),full:!1}}

async function llModelPlan(A,title){
 var dg=llDigest(A),n=A.words<350?3:A.words<1400?4:5;
 var prompt="حوّل درس الطالب التالي إلى خطة مختبر تفاعلي ثلاثي الأبعاد، وأعد JSON فقط بهذا الشكل بالضبط:\n"+
 '{"title":"...","intro":"جملة أو جملتان","concepts":[{"term":"...","meaning":"شرح قصير"}],'+
 '"scenes":[{"title":"...","goal":"ما سيفهمه الطالب","explanation":"شرح مبسط 55 إلى 95 كلمة","visual":"orbit|particles|wave|flow|cycle|network|structure|forces",'+
 '"keywords":["كلمات حرفية من النص"],"entities":[{"label":"اسم قصير","role":"center|actor|input|output|medium|obstacle","color":"teal|amber|sky|violet|rose|green|slate","size":1}],'+
 '"controls":[{"id":"a","label":"المتغير","unit":"الوحدة","min":1,"max":10,"step":0.5,"value":5,"effect":"speed|amount|distance|strength|spread|amplitude|size|progress","visualDirection":1}],'+
 '"result":{"label":"النتيجة المحسوبة","unit":"الوحدة","base":100,"decimals":1,"factors":[{"control":"a","exponent":1,"reference":5}]},'+
 '"experiment":"تجربة يجريها بيده على منزلق واحد وما يتوقعه","watch":"ماذا يتغير في الصورة","scaleNote":"تنبيه المقياس إن لزم أو سلسلة فارغة",'+
 '"question":{"prompt":"...","choices":["...","...","..."],"answer":0,"why":"لماذا"}}]}\n\n'+
 "القواعد: "+n+" مشاهد متسلسلة، كل مشهد فكرة واحدة من الدرس بترتيبه، و4 إلى 7 مفاهيم. "+
 "التزم بالنص وحده: لا حقائق ولا أرقام من خارجه. إن ذكر النص قانوناً أو قيماً فاستخدمها كما هي في المنزلقات والنتيجة؛ وإن كان كيفياً فاجعل القيم نسبية (1 إلى 10 أو 0 إلى 100)، وسمّ النتيجة مؤشراً نسبياً، وقل ذلك صراحة في scaleNote. "+
 "النتيجة تُحسب عندي بهذه العلاقة وحدها: base مضروبة في (قيمة كل منزلق ÷ reference) مرفوعة إلى exponent، فاختر base قيمة النتيجة عندما تكون المنزلقات عند reference (واجعلها قيم البداية عادة)، والأسس المسموحة -2 و-1 و-0.5 و0.5 و1 و2 فقط، وmin أكبر من صفر لأي منزلق في العلاقة. "+
 "منزلقان أو ثلاثة في المشهد، متغيرات حقيقية من الدرس، وeffect يصف أثره البصري، وvisualDirection تساوي -1 إن كان رفع المنزلق يُنقص ذلك الأثر (كالمقاومة مع سرعة التيار). "+
 "اختر visual بحسب طبيعة الفكرة: مدارات للدوران والجاذبية، جسيمات للغاز والانتشار والحرارة، موجات للصوت والضوء والاهتزاز، تدفق للخطوات والانتقال، دورة لما يتكرر، بنية لما يتكون من أجزاء، قوى للدفع والاحتكاك، وشبكة للعلاقات. "+
 "3 إلى 6 كيانات بأسماء قصيرة من الدرس، وkeywords كلمات أو عبارات حرفية من النص أجد بها الجملة الأصلية. "+
 "سؤال تحقق واحد لكل مشهد من النص، بثلاثة خيارات معقولة وواحد صحيح، وwhy تشرح السبب. "+
 (lang==="en"?"كل ما يقرأه الطالب بالإنجليزية. ":"كل ما يقرأه الطالب بالعربية الفصحى المبسطة. ")+
 (dg.full?"":"تنبيه: ما يلي مختارات ممثلة من ملف طويل (عناوين أقسامه وجمله الأساسية)، فابنِ على ما فيها فقط. ")+
 "\n\nعنوان الدرس: "+title+"\n\nالنص:\n\"\"\"\n"+dg.text+"\n\"\"\"";
 var raw=await Promise.race([gemini(prompt,{json:!0,max:8192,temp:.25}),
   new Promise(function(_,rej){setTimeout(function(){rej(Error(L("تأخر النموذج أكثر من دقيقة","the model took over a minute")))},60000)})]);
 var plan=llValidatePlan(llParseJSON(raw),A,title);
 if(!plan)throw Error(L("رجع النموذج بخطة لم تجتز الفحص","the model's plan did not pass inspection"));
 plan.source="model";return plan}
function llParseJSON(raw){var s=String(raw||"").replace(/```(?:json)?/gi,"").trim();
 var a=s.indexOf("{"),b=s.lastIndexOf("}");if(a<0||b<=a)return null;
 try{return JSON.parse(s.slice(a,b+1))}catch(e){return null}}

/* الفحص: كل ما يأتي من النموذج يُعامل كبيانات لا كتعليمات. */
function llValidatePlan(p,A,title){
 if(!p||typeof p!=="object"||!Array.isArray(p.scenes))return null;
 var concepts=(Array.isArray(p.concepts)?p.concepts:[]).slice(0,7).map(function(c){
   return {term:llText(c&&c.term,60),meaning:llText(c&&c.meaning,300)}}).filter(function(c){return c.term&&c.meaning});
 if(concepts.length<2)concepts=llLocalConcepts(A);
 var usedEvidence={},scenes=[];
 p.scenes.slice(0,6).forEach(function(s,si){
  if(!s||typeof s!=="object")return;
  var st=llText(s.title,90),ex=llText(s.explanation,1100);
  if(!st||ex.length<40)return;
  var visual=LL_VISUALS.indexOf(s.visual)>=0?s.visual:llGuessVisual(st+" "+ex);
  var keywords=(Array.isArray(s.keywords)?s.keywords:[]).slice(0,6).map(function(k){return llText(k,50)}).filter(Boolean);
  var entities=(Array.isArray(s.entities)?s.entities:[]).slice(0,6).map(function(e,i){
    return {label:llText(e&&e.label,34),role:["center","actor","input","output","medium","obstacle"].indexOf(e&&e.role)>=0?e.role:"actor",
      color:LL_COLORS[e&&e.color]?e.color:LL_COLOR_ORDER[i%LL_COLOR_ORDER.length],size:llNum(e&&e.size,1,5,3)}}).filter(function(e){return e.label});
  if(entities.length<2)entities=llEntities(keywords.concat(concepts.map(function(c){return c.term})).concat([st]));
  var ids={},controls=(Array.isArray(s.controls)?s.controls:[]).slice(0,3).map(function(c,i){
    if(!c||typeof c!=="object")return null;
    var id=/^[a-z]$/.test(String(c.id||""))&&!ids[c.id]?c.id:"abc".split("").filter(function(x){return !ids[x]})[0]||"a";ids[id]=1;
    var min=llNum(c.min,-100000,100000,1),max=llNum(c.max,-100000,100000,10);
    if(max<=min){min=1;max=10}
    var step=llNum(c.step,0,Math.abs(max-min),(max-min)/20);if(!(step>0))step=(max-min)/20;
    return {id:id,label:llText(c.label,60)||L("متغير","Variable")+" "+(i+1),unit:llText(c.unit,24),min:min,max:max,step:step,
      value:llNum(c.value,min,max,(min+max)/2),effect:LL_EFFECTS.indexOf(c.effect)>=0?c.effect:"speed",
      visualDirection:+c.visualDirection===-1?-1:1}}).filter(Boolean);
  if(!controls.length)controls=llLocalControls(visual);
  var r=s.result&&typeof s.result==="object"?s.result:{};
  var factors=(Array.isArray(r.factors)?r.factors:[]).slice(0,3).map(function(f){
    var c=controls.filter(function(x){return x.id===(f&&f.control)})[0];if(!c)return null;
    var exp=[-2,-1,-.5,.5,1,2].indexOf(+f.exponent)>=0?+f.exponent:1;
    var ref=+f.reference;if(!isFinite(ref)||ref<=0)ref=Math.abs(c.value)||1;
    if(c.min<=0)c.min=Math.max(c.step,Math.abs(ref)/50||.1);
    if(c.max<=c.min)c.max=c.min*10;
    c.value=clamp(c.value,c.min,c.max);
    return {control:c.id,exponent:exp,reference:ref}}).filter(Boolean);
  if(!factors.length)factors=[{control:controls[0].id,exponent:1,reference:controls[0].value||1}];
  var result={label:llText(r.label,70)||L("مؤشر المشهد النسبي","Relative scene index"),unit:llText(r.unit,24),
    base:isFinite(+r.base)&&+r.base!==0?clamp(+r.base,-1e9,1e9):100,decimals:Math.round(llNum(r.decimals,0,3,1)),factors:factors};
  var evidence=llEvidence(A,keywords.concat([st]),usedEvidence);
  var q=s.question&&typeof s.question==="object"?s.question:{};
  var choices=(Array.isArray(q.choices)?q.choices:[]).slice(0,4).map(function(c){return llText(c,240)}).filter(Boolean);
  var question=null;
  if(llText(q.prompt,300)&&choices.length>=3&&new Set(choices).size===choices.length){
    var ans=Math.round(+q.answer);
    if(ans>=0&&ans<choices.length)question={prompt:llText(q.prompt,300),choices:choices,answer:ans,why:llText(q.why,420)||evidence};
  }
  if(!question)question=llLocalQuestion(evidence,A,si);
  scenes.push({title:st,goal:llText(s.goal,220),explanation:ex,visual:visual,entities:entities,controls:controls,result:result,
    experiment:llText(s.experiment,360),watch:llText(s.watch,300),scaleNote:llText(s.scaleNote,300),evidence:evidence,question:question});
 });
 if(scenes.length<2)return null;
 return {title:llText(p.title,110)||title,intro:llText(p.intro,420),concepts:concepts,scenes:scenes,source:"model"}}

function llEvidence(A,keywords,used){
 var best=null,bestScore=-1;
 A.sentences.forEach(function(sn,i){
  var low=sn.text.toLowerCase(),score=sn.score||0;
  keywords.forEach(function(k){if(k&&low.indexOf(String(k).toLowerCase())>=0)score+=6});
  if(used&&used[i])score-=8;
  if(score>bestScore){bestScore=score;best={i:i,text:sn.text}}});
 if(!best)return A.text.slice(0,240);
 if(used)used[best.i]=1;
 return best.text.slice(0,420)}
function llGoodTerm(t){t=llText(t,40);if(t.length<3)return !1;
 var bad="فإن وإن إن أن إذا كلما عندما حيث لذلك ثم أما زاد زادت يزداد تزداد قل قلت يقل تقل كان كانت يكون تكون يمر تمر يحدث تحدث يوجد توجد يصبح تصبح بقي بقيت ثابتة ثابتاً طرفيها طرفيه نفسه نفسها فيها فيه منها منه بها به لها له عليها عليه إليها إليه بينهما أحدهما غيرها غيره ذاته ذاتها فعلاً أيضاً كثيراً قليلاً جداً أكثر أقل بوحدة وحدة ضاعفنا يستخدم تستخدم يقاس تقاس يسمى تسمى يقصد تعني يعني يعتبر تعتبر".split(" ");
 if(t.split(" ").some(function(w){return bad.indexOf(w)>=0}))return !1;
 if(/^(و|ف)?(إنّ?|أنّ?|إذا|كلما|عندما|حيث|لذلك|ثم|أما|لا|ما|لم|لن)\b/.test(t))return !1;
 return !0}
function llLocalConcepts(A){var seen={},out=[];
 A.concepts.forEach(function(c){if(out.length>=6||!llGoodTerm(c.term))return;
  var k=c.text.slice(0,80);if(seen[k])return;seen[k]=1;
  out.push({term:c.term,meaning:c.text.slice(0,300)})});
 return out.length?out:A.concepts.slice(0,4).map(function(c){return {term:c.term,meaning:c.text.slice(0,300)}})}
function llEntities(labels){var seen={},out=[];
 labels.forEach(function(x){var t=llText(x,34);if(!t||seen[t])return;seen[t]=1;
  out.push({label:t,role:out.length?"actor":"center",color:LL_COLOR_ORDER[out.length%LL_COLOR_ORDER.length],size:out.length?3:4})});
 return out.slice(0,6)}
function llGuessVisual(t){t=String(t).toLowerCase();
 var rules=[["orbit","مدار كوكب شمس قمر جاذبية يدور دوران إلكترون نواة فلك orbit planet gravity moon electron nucleus"],
  ["wave","موجة موجات تردد طول موجي صوت ضوء اهتزاز انعكاس انكسار wave frequency wavelength sound light vibration"],
  ["particles","جزيء جزيئات غاز حرارة ضغط جسيم انتشار ذرات تبخر تكاثف molecule gas pressure particle diffusion heat temperature"],
  ["cycle","دورة يتكرر تبخر تكاثف هطول cycle repeats"],
  ["forces","قوة قوى دفع سحب احتكاك تسارع نيوتن وزن شد force friction acceleration newton push pull"],
  ["structure","خلية طبقة طبقات يتكون بنية أجزاء عضية غشاء cell layer structure consists membrane organelle"],
  ["flow","تيار يتدفق تدفق ينتقل انتقال يمر خطوات عملية دائرة كهرباء دم ماء current flow transfer process circuit blood"]];
 var best="network",n=0;
 rules.forEach(function(r){var c=r[1].split(" ").filter(function(k){return t.indexOf(k)>=0}).length;if(c>n){n=c;best=r[0]}});
 return best}
function llLocalControls(visual){
 var second={orbit:[L("بعد المدارات في العرض","Orbit distance in the view"),"distance"],
  particles:[L("عدد الجسيمات الظاهرة","Particles shown"),"amount"],
  wave:[L("سعة الموجة في العرض","Wave amplitude in the view"),"amplitude"],
  flow:[L("عدد الدفعات المتحركة","Moving packets"),"amount"],
  cycle:[L("اتساع الدورة","Cycle spread"),"spread"],
  network:[L("تباعد العناصر","Element spread"),"spread"],
  structure:[L("تفكيك البنية","Pull the structure apart"),"spread"],
  forces:[L("طول أسهم القوى","Force arrow length"),"strength"]}[visual]||[L("تباعد العناصر","Element spread"),"spread"];
 return [{id:"a",label:L("سرعة الحركة في العرض","Motion speed in the view"),unit:L("نسبي","relative"),min:1,max:10,step:.5,value:5,effect:"speed",visualDirection:1},
         {id:"b",label:second[0],unit:L("نسبي","relative"),min:1,max:10,step:.5,value:5,effect:second[1],visualDirection:1}]}

/* ---------- البناء على الجهاز: نص الطالب حرفياً ---------- */
function llBodyTerms(body,have){
 var freq={},disp={};
 wordsOf(body).forEach(function(w){
  if(!isContent(w)||w.length<4)return;
  var k=normWord(w);freq[k]=(freq[k]||0)+1;
  if(!disp[k]||w.length>disp[k].length)disp[k]=w});
 return Object.keys(freq).sort(function(a,b){return freq[b]-freq[a]})
  .map(function(k){return disp[k]})
  .filter(function(t){return llGoodTerm(t)&&(have||[]).indexOf(t)<0}).slice(0,6)}
function llLocalPlan(A,title){
 /* الملف كله، لا أول خمسة مشاهد منه: مشهد لكل قسم حقيقي، وإن كثرت
    الأقسام جُمعت متجاورةً بتوازن حتى عشرين مشهداً يغطي آخرها آخر الملف. */
 var groups=[];
 if(A.sections.length>=3){
  var n=Math.min(20,A.sections.length);
  if(n===A.sections.length){
   groups=A.sections.map(function(s,i){return {secs:[s],from:i,to:i}})}
  else{
   var target=A.words/n,g=null;
   A.sections.forEach(function(s,i){
    var gw=g?g.secs.reduce(function(x,y){return x+(y.words||0)},0):0;
    if(!g||(gw>=target&&groups.length<n)){g={secs:[s],from:i,to:i};groups.push(g)}
    else{g.secs.push(s);g.to=i}})}
 }else{
  var sents=A.sentences.map(function(s){return s.text});
  if(!sents.length)sents=[A.text.slice(0,400)];
  var m=clamp(Math.ceil(sents.length/7),1,10);if(sents.length>=9)m=Math.max(3,m);
  for(var j=0;j<m;j++){
   var part=sents.slice(Math.floor(j*sents.length/m),Math.max(Math.floor(j*sents.length/m)+1,Math.floor((j+1)*sents.length/m)));
   if(!part.length)continue;
   groups.push({secs:[{title:(A.sections[0]&&m===1?A.sections[0].title:L("الجزء ","Part ")+(j+1)),
     body:part.join(" "),key:part.slice(0,3).map(function(t){return {text:t}}),
     terms:A.concepts.filter(function(c){return part.join(" ").indexOf(c.term)>=0}),
     words:wordsOf(part.join(" ")).length}],from:j,to:j,parts:m})}
 }
 var scenes=groups.map(function(gr,i){
  var secs=gr.secs;
  var body=secs.map(function(s){return s.body}).join("\n");
  var terms=[];
  secs.forEach(function(s){(s.terms||[]).forEach(function(t){
   var term=typeof t==="string"?t:t.term;
   if(term&&llGoodTerm(term)&&terms.indexOf(term)<0)terms.push(term)})});
  if(terms.length<4)terms=terms.concat(llBodyTerms(body,terms));
  terms=terms.slice(0,6);
  if(terms.length<2&&secs[0].title)terms=[secs[0].title].concat(terms);
  /* الشرح من جمل كل قسم في المجموعة، لا من أولها فقط */
  var key=[];
  secs.forEach(function(s){
   var mine=(s.key||[]).map(function(k){return k.text}).filter(Boolean);
   key=key.concat(mine.slice(0,secs.length>2?2:4))});
  key=key.filter(function(t,k){return key.indexOf(t)===k}).slice(0,5);
  var visual=llGuessVisual(secs.map(function(s){return s.title}).join(" ")+" "+key.join(" ")+" "+body.slice(0,1500));
  var evidence=(key[0]||body.slice(0,300)).slice(0,420);
  var sceneTitle=secs.length===1?secs[0].title
   :secs[0].title+L(" ← إلى: "," → to: ")+secs[secs.length-1].title;
  var coverage=gr.parts
   ?L("الجزء ","Part ")+(i+1)+L(" من "," of ")+gr.parts+L(" أجزاء الملف"," parts of the file")
   :(secs.length===1
     ?L("القسم ","Section ")+(gr.from+1)+L(" من "," of ")+A.sections.length
     :L("الأقسام ","Sections ")+(gr.from+1)+"–"+(gr.to+1)+L(" من "," of ")+A.sections.length)+
    " · "+secs.reduce(function(x,y){return x+(y.words||wordsOf(y.body).length)},0)+L(" كلمة من ملفك"," words of your file");
  return {title:llText(sceneTitle,110)||L("الجزء ","Part ")+(i+1),coverage:coverage,
   goal:terms.length?L("تتبّع كيف تجتمع مفاهيم هذا الجزء: ","Follow how this part's concepts fit together: ")+terms.slice(0,3).join(L("، ",", ")):"",
   explanation:key.join(" ")||body.slice(0,700),visual:visual,
   entities:llEntities(terms.length?terms:[secs[0].title]),controls:llLocalControls(visual),
   result:{label:L("إيقاع النموذج البصري","Visual model pace"),unit:L("نسبي","relative"),base:100,decimals:0,
    factors:[{control:"a",exponent:1,reference:5},{control:"b",exponent:.5,reference:5}]},
   experiment:L("حرّك منزلقاً واحداً فقط وانظر ما الذي يتغير في المشهد، ثم أعده وجرّب الثاني. بعدها اقرأ جملة نصك تحت المشهد واربطها بما رأيت، ثم انتقل للمشهد التالي — المشاهد بترتيب ملفك حتى آخره.","Move one slider only and watch what changes in the scene, then put it back and try the second. Then read your text's own sentence under the scene and tie it to what you saw, and move on — the scenes follow your file to its end."),
   watch:"",scaleNote:L("المشهد مرسوم من مفاهيم هذا القسم نفسه، والمنزلقات تغيّر نموذج العرض ولا تدّعي قيماً علمية؛ الشرح والسؤال من كلمات ملفك حرفياً.","The scene is drawn from this section's own concepts, and the sliders change the visual model without claiming scientific values; the explanation and question come from your file's exact words."),
   evidence:evidence,question:llLocalQuestion(evidence,A,i,body),
   _source:body.slice(0,14000),_terms:terms};
 });
 return {title:title,
  intro:L("بنيت ","I built ")+scenes.length+L(" مشهداً يغطي ملفك كله: "," scenes covering your whole file: ")+
   A.sections.length+L(" قسماً و"," sections and ")+A.words+L(" كلمة، بترتيبها من أول صفحة إلى آخرها. كل مشهد من مفاهيم قسمه وجمله الأساسية، واسحب المشهد بيدك لتديره داخل عالمه."," words, in order from the first page to the last. Every scene comes from its own section's concepts and key sentences — drag it to turn it inside its world."),
  concepts:llLocalConcepts(A),scenes:scenes,source:"local",fullCoverage:!0}}
function llLocalQuestion(sentence,A,seed,body){
 sentence=String(sentence||"").slice(0,420);
 var terms=A.concepts.map(function(c){return c.term}).filter(function(t){return t.length>2&&llGoodTerm(t)});
 var inS=terms.filter(function(t){return sentence.indexOf(t)>=0}).sort(function(a,b){return b.length-a.length});
 if(inS.length){
  var term=inS[0],others=terms.filter(function(t){return t!==term&&sentence.indexOf(t)<0});
  if(others.length>=2){
   var choices=shuffle([term,others[seed%others.length],others[(seed+2)%others.length]===others[seed%others.length]?others[(seed+1)%others.length]:others[(seed+2)%others.length]]);
   choices=choices.filter(function(c,i){return choices.indexOf(c)===i});
   if(choices.length===3)return {prompt:L("أكمل الجملة كما جاءت في نصك: ","Complete the sentence as your text has it: ")+sentence.replace(term,"____"),
     choices:choices,answer:choices.indexOf(term),why:sentence};
  }
 }
 var pool=A.sentences.map(function(s){return s.text.slice(0,300)}).filter(function(t){return t&&t!==sentence&&(!body||body.indexOf(t.slice(0,60))<0)});
 if(pool.length<2)pool=A.sentences.map(function(s){return s.text.slice(0,300)}).filter(function(t){return t&&t!==sentence});
 var picks=[];for(var i=0;i<pool.length&&picks.length<2;i++){var c=pool[(seed*2+i*3)%pool.length];if(picks.indexOf(c)<0)picks.push(c)}
 while(picks.length<2)picks.push(L("لم يرد هذا في نصك","This did not appear in your text")+(picks.length?" "+(picks.length+1):""));
 var all=shuffle([sentence].concat(picks));
 return {prompt:L("أي جملة جاءت في هذا الجزء من نصك؟","Which sentence came in this part of your text?"),choices:all,answer:all.indexOf(sentence),why:sentence}}

/* ---------- عرض المختبر المولّد ---------- */
function llResultValue(scene,values){
 var v=scene.result.base;
 scene.result.factors.forEach(function(f){
  var x=+values[f.control];if(!isFinite(x)||x===0)x=f.reference;
  v*=Math.pow(Math.abs(x/f.reference),f.exponent)*(x/f.reference<0?-1:1)});
 return isFinite(v)?v:scene.result.base}
function llFmt(v,d){var a=Math.abs(v);
 if(a>=10000||(a>0&&a<.01))return v.toExponential(2);
 return Number(v.toFixed(d==null?1:d)).toLocaleString(lang==="en"?"en-US":"ar-EG-u-nu-latn",{maximumFractionDigits:d==null?1:d})}
function llParams(scene,values){
 var p={speed:.5,amount:.5,distance:.5,strength:.5,spread:.5,amplitude:.5,size:.5,progress:.5},seen={};
 scene.controls.forEach(function(c){
  var t=(clamp(+values[c.id],c.min,c.max)-c.min)/(c.max-c.min);
  if(c.visualDirection===-1)t=1-t;
  if(seen[c.effect])p[c.effect]=(p[c.effect]+t)/2;else{p[c.effect]=t;seen[c.effect]=1}});
 return p}

function renderLessonResult(){
 var box=$("labGenerated");if(!box)return;
 if(LL.raf){cancelAnimationFrame(LL.raf);LL.raf=0}
 if(!LL.plan){box.innerHTML="";return}
 var p=LL.plan,s=llScene(),values=LL.values[LL.scene],answered=Object.keys(LL.answers).length;
 var sourceBadge=p.source==="model"?L("صمّمه النموذج المدمج من نصك","Designed by the built-in model from your text")
   :L("بُني على جهازك من نصك","Built on your device from your text")+(p.localWhy?" · "+llText(p.localWhy,80):"");
 box.innerHTML='<section class="ll-result" aria-labelledby="llPlanTitle"><div class="ll-result-head"><h3 id="llPlanTitle">'+esc(p.title)+
  '</h3><span class="ll-source">'+esc(sourceBadge)+"</span></div>"+
  (p.intro?'<p class="ll-intro">'+esc(p.intro)+"</p>":"")+
  (p.concepts.length?'<div class="ll-concepts">'+p.concepts.map(function(c){return '<div class="ll-concept"><b>'+esc(c.term)+"</b><span>"+esc(c.meaning)+"</span></div>"}).join("")+"</div>":"")+
  '<div class="ll-scenes" role="group" aria-label="'+esc(L("مشاهد الدرس","Lesson scenes"))+'">'+
  p.scenes.map(function(x,i){return '<button class="ll-scene-btn" type="button" data-ll-scene="'+i+'" aria-pressed="'+(i===LL.scene)+'"><span class="ll-num'+(LL.answers[i]?" done":"")+'">'+(LL.answers[i]?"✓":i+1)+"</span><span><b>"+esc(x.title)+"</b><small>"+esc(llVisualName(x.visual))+"</small></span></button>"}).join("")+"</div>"+
  '<div class="ll-layout"><div class="lab-stage ll-stage"><div class="lab-stage-head"><b>'+esc(L("المشهد ","Scene ")+(LL.scene+1)+" / "+p.scenes.length+" · "+s.title)+
  '</b><span class="hint">'+esc(L("اسحب لتديره","Drag to turn it"))+'</span></div><canvas id="llCanvas" tabindex="0" role="img" aria-label="'+esc(s.title+". "+s.explanation.slice(0,220))+'"></canvas>'+
  '<div class="ll-legend">'+s.entities.map(function(e){return '<span><i style="background:'+LL_COLORS[e.color]+'"></i>'+esc(e.label)+"</span>"}).join("")+"</div>"+
  '<div class="lab-bar"><button class="chip" type="button" id="llPlay"></button><button class="chip" type="button" id="llLabels" aria-pressed="'+LL.labels+'">'+esc(L("التسميات","Labels"))+
  '</button><button class="chip" type="button" id="llView">'+esc(L("أعد زاوية النظر","Reset the view"))+'</button><span class="lab-zoom"><button class="chip" type="button" id="llZoomOut" aria-label="'+esc(L("تصغير","Zoom out"))+'">−</button><button class="chip" type="button" id="llZoomIn" aria-label="'+esc(L("تكبير","Zoom in"))+'">+</button></span></div></div>'+
  '<aside class="panel ll-controls"><h4>'+esc(L("غيّر المتغيرات بيدك","Change the variables yourself"))+"</h4>"+
  s.controls.map(function(c){return '<div class="lab-ctl"><label class="fl" for="llc-'+c.id+'">'+esc(c.label)+' — <b id="llco-'+c.id+'"></b></label><input type="range" id="llc-'+c.id+'" min="'+c.min+'" max="'+c.max+'" step="'+c.step+'" value="'+values[c.id]+'"></div>'}).join("")+
  '<div class="ll-readout" aria-live="polite"><span id="llReadLabel"></span><b id="llReadValue"></b><small id="llReadNote"></small></div>'+
  (s.experiment?'<div class="keybox" style="margin:0"><b>'+esc(L("جرّب هذا بيدك","Try this yourself"))+"</b><p>"+esc(s.experiment)+"</p></div>":"")+
  '<div class="row" style="margin-top:14px"><button class="btn btn-ghost btn-sm" type="button" id="llResetValues">'+esc(L("أعد قيم البداية","Back to the starting values"))+"</button></div></aside></div>"+
  '<div class="panel ll-explain"><h3>'+esc(s.title)+"</h3>"+(s.coverage?'<p class="hint" style="margin:2px 0 8px"><b>'+esc(L("يغطي من ملفك: ","Covers from your file: "))+"</b>"+esc(s.coverage)+"</p>":"")+(s.goal?'<p class="ll-goal">'+esc(s.goal)+"</p>":"")+"<p>"+esc(s.explanation)+"</p>"+
  (s.watch?'<p style="margin-top:12px"><b>'+esc(L("انظر إلى الصورة: ","Watch the picture: "))+"</b>"+esc(s.watch)+"</p>":"")+
  (s.scaleNote?'<p class="hint" style="margin-top:10px">'+esc(s.scaleNote)+"</p>":"")+
  (s.evidence?'<div class="ll-evidence"><b>'+esc(L("من نصك أنت، حرفياً","From your own text, word for word"))+"</b>"+esc(s.evidence)+"</div>":"")+
  '<div id="llQuestion"></div><div class="ll-nav"><button class="btn btn-ghost btn-sm" type="button" id="llPrev"'+(LL.scene?"":" disabled")+">"+esc(L("المشهد السابق","Previous scene"))+
  '</button><span class="hint">'+esc(answered===p.scenes.length?L("أجبت عن أسئلة المشاهد كلها — هذا درس ثبت يا بطل.","You answered every scene's question — that lesson has stuck, champion."):L("أجبت عن ","Answered ")+answered+L(" من "," of ")+p.scenes.length+L(" أسئلة"," questions"))+
  '</span><button class="btn btn-teal btn-sm" type="button" id="llNext"'+(LL.scene<p.scenes.length-1?"":" disabled")+">"+esc(L("المشهد التالي","Next scene"))+"</button></div></div></section>";
 box.querySelectorAll("[data-ll-scene]").forEach(function(b){b.onclick=function(){LL.scene=+b.getAttribute("data-ll-scene");llSetCamera();renderLessonResult()}});
 var toScene=function(){var el=document.querySelector("#labGenerated .ll-layout");if(el)el.scrollIntoView({behavior:"smooth",block:"start"})};
 $("llPrev").onclick=function(){if(LL.scene>0){LL.scene--;llSetCamera();renderLessonResult();toScene()}};
 $("llNext").onclick=function(){if(LL.scene<p.scenes.length-1){LL.scene++;llSetCamera();renderLessonResult();toScene()}};
 s.controls.forEach(function(c){var el=$("llc-"+c.id);
  el.oninput=function(){LL.values[LL.scene][c.id]=+el.value;llPaintReadout()}});
 $("llResetValues").onclick=function(){s.controls.forEach(function(c){LL.values[LL.scene][c.id]=c.value;$("llc-"+c.id).value=c.value});llPaintReadout()};
 var paintPlay=function(){$("llPlay").textContent=LL.playing?L("⏸ إيقاف","⏸ Pause"):L("▶ تشغيل","▶ Play")};
 $("llPlay").onclick=function(){LL.playing=!LL.playing;paintPlay()};paintPlay();
 $("llLabels").onclick=function(){LL.labels=!LL.labels;this.setAttribute("aria-pressed",LL.labels)};
 $("llView").onclick=function(){llSetCamera()};
 $("llZoomIn").onclick=function(){LL.zoom=clamp(LL.zoom*1.2,.55,2.4)};
 $("llZoomOut").onclick=function(){LL.zoom=clamp(LL.zoom*.84,.55,2.4)};
 llPaintReadout();llRenderQuestion();llWireCanvas();llSizeCanvas();
 LL.last=0;LL.raf=requestAnimationFrame(llFrame)}
function llPaintReadout(){var s=llScene();if(!s||!$("llReadValue"))return;var values=LL.values[LL.scene];
 s.controls.forEach(function(c){var el=$("llco-"+c.id);if(el)el.textContent=llFmt(+values[c.id],c.step<1?2:0)+(c.unit?" "+c.unit:"")});
 var now=llResultValue(s,values),start={};s.controls.forEach(function(c){start[c.id]=c.value});
 var base=llResultValue(s,start),pct=base?((now-base)/Math.abs(base)*100):0;
 $("llReadLabel").textContent=s.result.label;
 $("llReadValue").textContent=llFmt(now,s.result.decimals)+(s.result.unit?" "+s.result.unit:"");
 $("llReadNote").textContent=Math.abs(pct)<.5?L("هذه قيمة البداية. حرّك منزلقاً واحداً وانظر كم تتغير.","This is the starting value. Move one slider and see how much it changes.")
  :(pct>0?L("ارتفعت ","Up "):L("انخفضت ","Down "))+llFmt(Math.abs(pct),0)+L("% عن قيمة البداية (","% from the starting value (")+llFmt(base,s.result.decimals)+(s.result.unit?" "+s.result.unit:"")+")."}
function llRenderQuestion(){var s=llScene(),box=$("llQuestion");if(!s||!box)return;var q=s.question,done=LL.answers[LL.scene];
 box.innerHTML='<b style="display:block;margin:18px 0 10px">'+esc(L("سؤال تحقق قبل أن تمضي","A check question before you move on"))+'</b><p class="q-text" style="margin-bottom:12px">'+esc(q.prompt)+'</p><div class="opts">'+
  q.choices.map(function(c,i){var cls=done?(i===q.answer?" right":i===done.choice?" wrong":""):"";
   return '<button class="opt'+cls+'" type="button" data-i="'+i+'"'+(done?" disabled":"")+">"+esc(c)+"</button>"}).join("")+'</div><div id="llQOut">'+
  (done?'<div class="feedback"><b class="'+(done.ok?"ok":"no")+'">'+esc(done.ok?L("صح يا بطل. ","Right, champion. "):L("قريب — انظر لماذا. ","Close — here is why. "))+"</b>"+esc(q.why)+"</div>":"")+"</div>";
 box.querySelectorAll(".opt").forEach(function(b){b.onclick=function(){
  var i=+b.getAttribute("data-i"),ok=i===q.answer;
  LL.answers[LL.scene]={choice:i,ok:ok};markAnswer(ok);
  if(ok&&!LL.awarded[LL.scene]){LL.awarded[LL.scene]=1;award(10,L("فهمت مشهداً من درسك","You understood a scene from your lesson"))}
  renderLessonResult()}})}

/* ---------- محرك الرسم: فضاء ثلاثي الأبعاد على canvas ---------- */
function llWireCanvas(){var cv=$("llCanvas");if(!cv)return;var pointers={},pinch=0;
 cv.addEventListener("pointerdown",function(e){pointers[e.pointerId]={x:e.clientX,y:e.clientY};LL.dragging=!0;cv.setPointerCapture(e.pointerId);
  var ids=Object.keys(pointers);if(ids.length===2)pinch=Math.hypot(pointers[ids[0]].x-pointers[ids[1]].x,pointers[ids[0]].y-pointers[ids[1]].y)});
 cv.addEventListener("pointermove",function(e){var q=pointers[e.pointerId];if(!q)return;var ids=Object.keys(pointers);
  if(ids.length===2){pointers[e.pointerId]={x:e.clientX,y:e.clientY};
   var d=Math.hypot(pointers[ids[0]].x-pointers[ids[1]].x,pointers[ids[0]].y-pointers[ids[1]].y);
   if(pinch)LL.zoom=clamp(LL.zoom*d/pinch,.55,2.4);pinch=d;return}
  LL.rotY+=(e.clientX-q.x)*.009;LL.rotX=clamp(LL.rotX+(e.clientY-q.y)*.007,-1.2,1.35);
  pointers[e.pointerId]={x:e.clientX,y:e.clientY}});
 ["pointerup","pointercancel","pointerleave"].forEach(function(ev){cv.addEventListener(ev,function(e){
  delete pointers[e.pointerId];if(!Object.keys(pointers).length){LL.dragging=!1;pinch=0}})});
 cv.addEventListener("wheel",function(e){if(!e.ctrlKey)return;e.preventDefault();LL.zoom=clamp(LL.zoom*(e.deltaY<0?1.1:.9),.55,2.4)},{passive:!1});
 cv.addEventListener("keydown",function(e){var used=!0;
  if(e.key==="ArrowRight")LL.rotY+=.14;else if(e.key==="ArrowLeft")LL.rotY-=.14;
  else if(e.key==="ArrowUp")LL.rotX=clamp(LL.rotX+.1,-1.2,1.35);
  else if(e.key==="ArrowDown")LL.rotX=clamp(LL.rotX-.1,-1.2,1.35);
  else if(e.key==="+"||e.key==="=")LL.zoom=clamp(LL.zoom*1.15,.55,2.4);
  else if(e.key==="-")LL.zoom=clamp(LL.zoom*.87,.55,2.4);
  else if(e.key===" "){LL.playing=!LL.playing;var b=$("llPlay");if(b)b.textContent=LL.playing?L("⏸ إيقاف","⏸ Pause"):L("▶ تشغيل","▶ Play")}
  else used=!1;if(used)e.preventDefault()});
 if(!LL.resizeWired){LL.resizeWired=!0;var rt=null;
  window.addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(function(){if(!$("view-lab").hidden&&$("llCanvas"))llSizeCanvas()},160)})}}
function llSizeCanvas(){var cv=$("llCanvas");if(!cv)return;
 var w=Math.max(280,cv.parentElement.getBoundingClientRect().width),h=clamp(w*.88,370,540),dpr=Math.min(window.devicePixelRatio||1,1.5);
 cv.style.height=h+"px";cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);
 LL.ctx=cv.getContext("2d");LL.ctx.setTransform(dpr,0,0,dpr,0,0);LL.W=w;LL.H=h;LL.scale=Math.min(w/720,h/540)*1.08}
function llFrame(now){if($("view-lab").hidden||!$("llCanvas")){LL.raf=0;return}
 var dt=LL.last?Math.min((now-LL.last)/1000,.06):.016;LL.last=now;
 var s=llScene();if(s&&LL.ctx){
  var p=llParams(s,LL.values[LL.scene]);
  if(LL.playing)LL.time+=dt*(.25+p.speed*1.7);
  llDraw(s,p,LL.time)}
 LL.raf=requestAnimationFrame(llFrame)}
function llP(x,y,z){var cy=Math.cos(LL.rotY),sy=Math.sin(LL.rotY),cx=Math.cos(LL.rotX),sx=Math.sin(LL.rotX);
 var x1=x*cy+z*sy,z1=-x*sy+z*cy,y1=y*cx-z1*sx,z2=y*sx+z1*cx,f=1150,k=f/(f-z2)*LL.scale*LL.zoom;
 return {x:LL.W/2+x1*k,y:LL.H/2-y1*k,z:z2,k:k}}
function llLine(a,b,style,w){var c=LL.ctx;c.save();c.strokeStyle=style;c.lineWidth=w||1.5;c.lineCap="round";
 c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();c.restore()}
function llPath(pts,style,w,fill,close){var c=LL.ctx;c.save();c.beginPath();
 pts.forEach(function(q,i){if(i)c.lineTo(q.x,q.y);else c.moveTo(q.x,q.y)});
 if(close)c.closePath();
 if(fill){c.fillStyle=fill;c.fill()}
 if(style){c.strokeStyle=style;c.lineWidth=w||1.5;c.lineJoin="round";c.stroke()}
 c.restore()}
function llBall(q,r,color,alpha){return skSphere(LL.ctx,q.x,q.y,Math.max(1.2,r*q.k),color,alpha)}
function llGlow(q,r,color){var c=LL.ctx,rr=r*q.k*2.6;c.save();
 var g=c.createRadialGradient(q.x,q.y,2,q.x,q.y,rr);
 g.addColorStop(0,color+"55");g.addColorStop(1,color+"00");c.fillStyle=g;
 c.beginPath();c.arc(q.x,q.y,rr,0,6.284);c.fill();c.restore()}
function llLabel(q,text,dy){if(!LL.labels||!text)return;var c=LL.ctx;
 text=text.length>26?text.slice(0,25)+"…":text;c.save();
 c.font="700 13px system-ui, Tahoma, sans-serif";c.textAlign="center";c.textBaseline="middle";
 var w=c.measureText(text).width+16,y=q.y+(dy||-24),x=clamp(q.x,w/2+4,LL.W-w/2-4);
 c.fillStyle="rgba(4,18,22,.82)";c.beginPath();
 if(c.roundRect)c.roundRect(x-w/2,y-11,w,22,11);else c.rect(x-w/2,y-11,w,22);
 c.fill();c.strokeStyle="rgba(255,217,138,.5)";c.lineWidth=1;c.stroke();
 c.fillStyle="#eafff8";c.fillText(text,x,y+1);c.restore()}
function llArrow(a,b,color,w){llLine(a,b,color,w||2.4);var c=LL.ctx;
 var ang=Math.atan2(b.y-a.y,b.x-a.x),n=10+(w||2.4)*2;c.save();c.fillStyle=color;c.beginPath();
 c.moveTo(b.x,b.y);c.lineTo(b.x-n*Math.cos(ang-.45),b.y-n*Math.sin(ang-.45));
 c.lineTo(b.x-n*Math.cos(ang+.45),b.y-n*Math.sin(ang+.45));c.closePath();c.fill();c.restore()}
function llBackground(visual){var c=LL.ctx,g=c.createLinearGradient(0,0,LL.W,LL.H);
 if(visual==="orbit"){g.addColorStop(0,"#030812");g.addColorStop(.6,"#071426");g.addColorStop(1,"#0a2136")}
 else if(visual==="wave"||visual==="flow"||visual==="cycle"){g.addColorStop(0,"#041a2e");g.addColorStop(1,"#07405a")}
 else if(visual==="structure"){g.addColorStop(0,"#071a1c");g.addColorStop(1,"#123a36")}
 else{g.addColorStop(0,"#171008");g.addColorStop(.6,"#241708");g.addColorStop(1,"#17333c")}
 c.fillStyle=g;c.fillRect(0,0,LL.W,LL.H);
 var src={orbit:SK_LAB_SCENES.space,structure:SK_LAB_SCENES.bio,
  wave:SK_LAB_SCENES.water,flow:SK_LAB_SCENES.water,cycle:SK_LAB_SCENES.water,
  particles:SK_LAB_SCENES.bench,forces:SK_LAB_SCENES.bench,network:SK_LAB_SCENES.bench}[visual]||SK_LAB_SCENES.bench;
 /* الصورة الواقعية هي العالم؛ لا شبكة أسلاك فوقها تفسد واقعيتها */
 if(skLabBackdrop(c,LL.W,LL.H,src,LL.rotY,LL.rotX,visual==="orbit"?.14:.34))return;
 if(visual==="orbit"){var seed=11;c.save();
  for(var i=0;i<130;i++){seed=(seed*16807)%2147483647;var x=seed/2147483647*LL.W;
   seed=(seed*16807)%2147483647;var y=seed/2147483647*LL.H;
   c.globalAlpha=.25+(i%5)*.13;c.fillStyle="#dff4ff";c.beginPath();c.arc(x,y,i%9?1:1.8,0,6.284);c.fill()}
  c.restore()}
 else if(visual!=="wave"){for(var j=-300;j<=300;j+=60){
  llLine(llP(j,-175,-220),llP(j,-175,220),"rgba(140,210,200,.10)",1);
  llLine(llP(-300,-175,j*.73),llP(300,-175,j*.73),"rgba(140,210,200,.10)",1)}}}
function llSortDraw(items){items.sort(function(a,b){return a.q.z-b.q.z}).forEach(function(x){x.draw()})}
function llEntityBalls(list){llSortDraw(list.map(function(x){return {q:x.q,draw:function(){
  if(x.glow)llGlow(x.q,x.r,LL_COLORS[x.e.color]);
  llBall(x.q,x.r,LL_COLORS[x.e.color],x.alpha);
  llLabel(x.q,x.e.label,x.dy||-(x.r*x.q.k+16))}}}))}
function llPing(v){v=((v%2)+2)%2;return v<1?v:2-v}
function llSeed(i,k){var x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)}

function llDraw(s,p,t){llBackground(s.visual);
 var E=s.entities,size=.8+p.size*.55;
 if(s.visual==="orbit"){
  var center=E[0],rest=E.slice(1),items=[];
  rest.forEach(function(e,i){
   var r=(105+i*52)*(.72+p.distance*.62),tilt=(i%3-1)*16,pts=[];
   for(var a=0;a<=64;a++){var th=a/64*6.283;pts.push(llP(Math.cos(th)*r,Math.sin(th)*tilt,Math.sin(th)*r*.82))}
   llPath(pts,"rgba(150,210,235,"+(.34-i*.035)+")",1.3,null,!0);
   var ang=t*(1.5/(1+i*.75))+i*1.7,q=llP(Math.cos(ang)*r,Math.sin(ang)*tilt,Math.sin(ang)*r*.82);
   var trail=[];for(var b=0;b<=14;b++){var u=ang-b*.035;trail.push(llP(Math.cos(u)*r,Math.sin(u)*tilt,Math.sin(u)*r*.82))}
   llPath(trail,LL_COLORS[e.color]+"88",3);
   if(i===0)llArrow(llP(0,0,0),q,"rgba(255,217,138,"+(.35+p.strength*.6)+")",1.5+p.strength*2.4);
   items.push({q:q,e:e,r:(11+e.size*3.4)*size});
   if(p.amount>.35&&i<3){var m=llP(Math.cos(ang+2.6)*r,Math.sin(ang+2.6)*tilt+14,Math.sin(ang+2.6)*r*.82);
    items.push({q:m,e:{label:"",color:e.color},r:5.5,alpha:.75})}
  });
  items.push({q:llP(0,0,0),e:center,r:(30+center.size*5)*size,glow:!0});
  llEntityBalls(items);return;
 }
 if(s.visual==="particles"){
  var bx=265-(1-p.spread)*55,by=155,bz=135,corners=[];
  [-1,1].forEach(function(x){[-1,1].forEach(function(y){[-1,1].forEach(function(z){corners.push([x*bx,y*by,z*bz])})})});
  llPath([llP(-bx,-by,-bz),llP(bx,-by,-bz),llP(bx,by,-bz),llP(-bx,by,-bz)],null,0,"rgba(93,179,232,.10)",!0);
  llPath([llP(-bx,-by,bz),llP(bx,-by,bz),llP(bx,-by,-bz),llP(-bx,-by,-bz)],null,0,"rgba(47,196,168,.14)",!0);
  llPath([llP(-bx,-by,bz),llP(-bx,by,bz),llP(-bx,by,-bz),llP(-bx,-by,-bz)],null,0,"rgba(190,240,255,.07)",!0);
  /* لمعة زجاج مائلة على الوجه الأمامي */
  (function(){var c=LL.ctx,a=llP(-bx*.82,by,bz),b=llP(-bx*.3,by,bz),d=llP(-bx*.62,-by,bz),e=llP(-bx*1.0,-by,bz);
   c.save();var gg=c.createLinearGradient(a.x,a.y,b.x,b.y);
   gg.addColorStop(0,"rgba(255,255,255,0)");gg.addColorStop(.5,"rgba(220,250,255,.20)");gg.addColorStop(1,"rgba(255,255,255,0)");
   c.fillStyle=gg;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.lineTo(d.x,d.y);c.lineTo(e.x,e.y);c.closePath();c.fill();c.restore()})();
  [[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]].forEach(function(e){
   llLine(llP(corners[e[0]][0],corners[e[0]][1],corners[e[0]][2]),llP(corners[e[1]][0],corners[e[1]][1],corners[e[1]][2]),"rgba(160,225,215,.5)",1.6)});
  var n=Math.round(16+p.amount*74),balls=[];
  for(var i=0;i<n;i++){
   var g=E[i%Math.min(E.length,3)],sp=.14+llSeed(i,4)*.22;
   var x=(llPing(llSeed(i,1)*2+t*sp*(llSeed(i,5)>.5?1:-1))*2-1)*(bx-18);
   var y=(llPing(llSeed(i,2)*2+t*sp*.83)*2-1)*(by-16);
   var z=(llPing(llSeed(i,3)*2+t*sp*.67*(llSeed(i,6)>.5?-1:1))*2-1)*(bz-14);
   var q=llP(x,y,z);
   balls.push({q:q,draw:(function(q,g,i){return function(){
     llBall(q,(6.5+llSeed(i,7)*5)*size,LL_COLORS[g.color],.96);
     if(i<Math.min(E.length,3))llLabel(q,g.label,-24)}})(q,g,i)});
  }
  llSortDraw(balls);
  if(E.length>3)llLabel(llP(0,by+34,0),E[3].label,0);
  return;
 }
 if(s.visual==="wave"){
  var amp=18+p.amplitude*88,wl=90+p.distance*190;
  function surf(x,z){return Math.sin(x/wl*6.283-t*3.2+z*.006)*amp+Math.cos(z*.022-t*1.4)*amp*.22}
  for(var z=-165;z<165;z+=27.5){var band=[];
   for(var bx=-300;bx<=300;bx+=20)band.push(llP(bx,surf(bx,z)-15,z));
   for(var bx2=300;bx2>=-300;bx2-=20)band.push(llP(bx2,surf(bx2,z+27.5)-15,z+27.5));
   llPath(band,null,0,"rgba(10,90,120,"+(.16+((z+165)/330)*.22)+")",!0)}
  for(var z=-165;z<=165;z+=27.5){var pts=[];
   for(var x=-300;x<=300;x+=15)pts.push(llP(x,surf(x,z)-15,z));
   llPath(pts,"rgba(140,220,240,"+(z===0?.9:.38)+")",z===0?2.6:1.3);
   var c2=LL.ctx;c2.save();
   pts.forEach(function(q,qi){if(qi%2)return;
    var h=surf(-300+qi*15,z);
    if(h>amp*.55){c2.globalAlpha=.35+((h/amp)-.55)*.9;c2.fillStyle="#eafcff";
     c2.beginPath();c2.ellipse(q.x,q.y,5.5*q.k+2,1.8*q.k+1,0,0,6.284);c2.fill()}});
   c2.restore()}
  for(var x2=-300;x2<=300;x2+=37.5){var pts2=[];
   for(var z2=-165;z2<=165;z2+=16.5)pts2.push(llP(x2,surf(x2,z2)-15,z2));
   llPath(pts2,"rgba(47,196,168,.28)",1.1)}
  var items2=[],spots=[-285,0,285,-140,140,0];
  E.forEach(function(e,i){var x=spots[i%spots.length],z=i>2?(i%2?120:-120):0;
   items2.push({q:llP(x,surf(x,z)+16,z),e:e,r:(12+e.size*3.2)*size,glow:i===0})});
  for(var k=0;k<Math.round(3+p.amount*7);k++){
   var u=((t*.16+k/9)%1),px=-300+u*600;
   items2.push({q:llP(px,surf(px,0)+4,0),e:{label:"",color:"amber"},r:6.5,alpha:.95})}
  llEntityBalls(items2);return;
 }
 if(s.visual==="flow"||s.visual==="cycle"){
  var nodes=[],n2=E.length;
  E.forEach(function(e,i){
   if(s.visual==="cycle"){var a=i/n2*6.283-1.57,r=165+p.spread*75;
    nodes.push({e:e,x:Math.cos(a)*r,y:Math.sin(a*2)*22+18,z:Math.sin(a)*r*.78})}
   else{var u=n2===1?.5:i/(n2-1);
    nodes.push({e:e,x:-275+u*550,y:Math.sin(u*6.283)*44+18,z:(i%2?1:-1)*(36+p.spread*42)})}
  });
  var links=s.visual==="cycle"?nodes.map(function(_,i){return [i,(i+1)%n2]}):nodes.slice(1).map(function(_,i){return [i,i+1]});
  links.forEach(function(l,li){
   var a=nodes[l[0]],b=nodes[l[1]],pts=[];
   for(var k=0;k<=24;k++){var u=k/24;
    pts.push(llP(a.x+(b.x-a.x)*u,a.y+(b.y-a.y)*u+Math.sin(u*3.1416)*26,a.z+(b.z-a.z)*u))}
   llPath(pts,"rgba(150,225,210,.30)",7);llPath(pts,"rgba(190,240,228,.75)",2);
   llArrow(pts[19],pts[22],"#ffd98a",2.2);
   var count=Math.round(1+p.amount*4);
   for(var j=0;j<count;j++){var u2=((t*.22+j/count+li*.13)%1);
    llBall(llP(a.x+(b.x-a.x)*u2,a.y+(b.y-a.y)*u2+Math.sin(u2*3.1416)*26,a.z+(b.z-a.z)*u2),7,"#f0b44a",.96)}
  });
  nodes.forEach(function(nd){
   var q=llP(nd.x,-150,nd.z),c=LL.ctx;
   c.save();var rg=c.createRadialGradient(q.x,q.y,1,q.x,q.y,52*q.k);
   rg.addColorStop(0,"rgba(160,230,240,.28)");rg.addColorStop(1,"rgba(160,230,240,0)");
   c.fillStyle=rg;c.beginPath();c.ellipse(q.x,q.y,52*q.k,11*q.k,0,0,6.284);c.fill();c.restore()});
  var active=Math.min(n2-1,Math.floor(p.progress*n2));
  llEntityBalls(nodes.map(function(nd,i){var rr=(18+nd.e.size*3.8)*size*(i===active?1.14:1);
    return {q:llP(nd.x,nd.y+Math.sin(t*2+i)*5,nd.z),e:nd.e,r:rr,glow:i===active,
     dy:i%2?(rr*.9+26):-(rr*.9+20)}}));
  return;
 }
 if(s.visual==="structure"){
  var shell=E[0],parts=E.slice(1),R=168;
  var c=LL.ctx,q0=llP(0,0,0);
  c.save();var g=c.createRadialGradient(q0.x-R*q0.k*.35,q0.y-R*q0.k*.4,8,q0.x,q0.y,R*q0.k*1.15);
  g.addColorStop(0,"rgba(190,245,232,.20)");g.addColorStop(.75,"rgba(47,196,168,.07)");g.addColorStop(1,"rgba(47,196,168,.18)");
  c.fillStyle=g;c.beginPath();c.arc(q0.x,q0.y,R*q0.k,0,6.284);c.fill();
  c.strokeStyle="rgba(190,245,232,.55)";c.lineWidth=2.4;c.beginPath();c.arc(q0.x,q0.y,R*q0.k,0,6.284);c.stroke();
  c.strokeStyle="rgba(255,217,138,.30)";c.lineWidth=5;c.beginPath();c.arc(q0.x,q0.y,R*q0.k-4,2.7,4.4);c.stroke();
  c.restore();
  [-.66,-.33,0,.33,.66].forEach(function(f){var pts=[],r=R*Math.sqrt(1-f*f);
   for(var a=0;a<=48;a++){var th=a/48*6.283;pts.push(llP(Math.cos(th)*r,f*R,Math.sin(th)*r))}
   llPath(pts,"rgba(150,235,218,.26)",1.2,null,!0)});
  for(var m=0;m<6;m++){var pts2=[],ph=m/6*3.1416;
   for(var a2=0;a2<=48;a2++){var th2=a2/48*6.283;
    pts2.push(llP(Math.cos(th2)*R*Math.cos(ph),Math.sin(th2)*R,Math.cos(th2)*R*Math.sin(ph)))}
   llPath(pts2,"rgba(150,235,218,.16)",1,null,!0)}
  var dirs=[[1,.35,.3],[-.9,.55,-.2],[.25,-.9,.55],[-.35,-.65,-.7],[.75,-.25,-.65],[-.7,.1,.75]];
  var items3=parts.map(function(e,i){
   var d=dirs[i%dirs.length],dist=42+p.spread*205+Math.sin(t*1.6+i*1.3)*6;
   var q=llP(d[0]*dist,d[1]*dist,d[2]*dist);
   llLine(q0,q,"rgba(255,217,138,.38)",1.6);
   return {q:q,e:e,r:(15+e.size*4)*size}});
  items3.push({q:q0,e:shell,r:(20+shell.size*3.4)*size,glow:!0});
  for(var k=0;k<Math.round(p.amount*22);k++){
   var a3=llSeed(k,1)*6.283+t*.25,r3=55+llSeed(k,2)*95;
   items3.push({q:llP(Math.cos(a3)*r3,(llSeed(k,3)-.5)*190,Math.sin(a3)*r3),e:{label:"",color:"sky"},r:4.6,alpha:.8})}
  llEntityBalls(items3);return;
 }
 if(s.visual==="forces"){
  var main=E[0],other=E[1],x=Math.sin(t*.75)*(18+p.strength*82),y=-62;
  var ramp=[llP(-300,-128,-120),llP(300,-128,-120),llP(300,-128,120),llP(-300,-128,120)];
  llPath(ramp,"rgba(255,217,138,.4)",2,"rgba(74,47,24,.72)",!0);
  for(var i=-240;i<=240;i+=48)llLine(llP(i,-127,-120),llP(i,-127,120),"rgba(40,24,10,.55)",2);
  for(var pz=-90;pz<=90;pz+=36)llLine(llP(-300,-127,pz),llP(300,-127,pz+8),"rgba(150,105,60,.35)",1.2);
  if(other){var oq=llP(235,-72,-55);
   llBall(oq,(24+other.size*4)*size,LL_COLORS[other.color]);llLabel(oq,other.label,-52)}
  var q=llP(x,y,0),r=(30+main.size*5)*size;
  var push=70+p.strength*165,drag=45+(1-p.speed)*105+p.amount*35;
  llArrow(llP(x-push-35,y+18,0),llP(x-r*.72,y+18,0),"#f0b44a",3+p.strength*2.4);
  llArrow(llP(x+r*.72,y-24,0),llP(x+r*.72+drag,y-24,0),"#e07a63",2.6);
  llArrow(llP(x+58,y+95,0),llP(x+58,y+8,0),"#5db3e8",2.6);
  llArrow(llP(x-58,-126,0),llP(x-58,-126+55+p.strength*45,0),"#2fc4a8",2.6);
  llGlow(q,r,LL_COLORS[main.color]);llBall(q,r,LL_COLORS[main.color]);llLabel(q,main.label,-(r*q.k+18));
  var labels=E.slice(2),spots2=[[x-push/2,y+52,0],[x+r+drag/2,y-58,0],[x+92,y+58,0],[x-96,-72,0]];
  labels.forEach(function(e,i){var sp=spots2[i%spots2.length];
   llBall(llP(sp[0],sp[1]-24,sp[2]),8,LL_COLORS[e.color]);llLabel(llP(sp[0],sp[1],sp[2]),e.label,0)});
  for(var k=0;k<Math.round(3+p.amount*9);k++){
   var u=((t*.35+k/11)%1);
   llBall(llP(-290+u*580,-112+llSeed(k,2)*26,-90+llSeed(k,3)*180),4.5,"#9db8b1",.75)}
  return;
 }
 /* network: الافتراضي للعلاقات والمفاهيم المتصلة */
 var center2=E[0],rest2=E.slice(1),nodes2=[];
 rest2.forEach(function(e,i){
  var a=i/Math.max(1,rest2.length)*6.283+t*.07,r=165+p.spread*105;
  nodes2.push({e:e,x:Math.cos(a)*r,y:Math.sin(a*2+i)*78,z:Math.sin(a)*r*.8})});
 [.62,1].forEach(function(f){var pts=[];
  for(var a=0;a<=56;a++){var th=a/56*6.283;pts.push(llP(Math.cos(th)*250*f,Math.sin(th)*42*f,Math.sin(th)*200*f))}
  llPath(pts,"rgba(150,210,235,.16)",1.1,null,!0)});
 nodes2.forEach(function(nd,i){
  llLine(llP(0,0,0),llP(nd.x,nd.y,nd.z),"rgba(170,230,218,"+(.35+p.strength*.45)+")",1.4+p.strength*1.8);
  if(nodes2.length>2&&i%2===0){var o=nodes2[(i+1)%nodes2.length];
   llLine(llP(nd.x,nd.y,nd.z),llP(o.x,o.y,o.z),"rgba(169,154,224,.34)",1.3)}
  var count=Math.round(1+p.amount*3);
  for(var j=0;j<count;j++){var u=((t*.24+j/count+i*.17)%1);
   llBall(llP(nd.x*u,nd.y*u,nd.z*u),6.5,LL_COLORS[nd.e.color],.95)}
 });
 var items4=nodes2.map(function(nd,i){return {q:llP(nd.x,nd.y+Math.sin(t*1.8+i)*6,nd.z),e:nd.e,r:(16+nd.e.size*3.6)*size}});
 items4.push({q:llP(0,0,0),e:center2,r:(29+center2.size*4.6)*size,glow:!0});
 llEntityBalls(items4)}

/* ============================================================
   سكندر — واقعية المختبر: خامات مولّدة لكل مادة، دوران سطح
   فعلي، إضاءة موحّدة من مصدر واحد، ظلال ملامسة، أرضية عاكسة،
   وقضبان أسطوانية. الخامة تُبنى مرة واحدة وتُحفظ، فلا ثقل على
   هاتف ضعيف ولا بايت إضافي على النت.
   ============================================================ */
var SK_TEX={};
function skSeedRnd(seed){var s=seed||7;return function(){s=(s*16807)%2147483647;if(s<=0)s+=2147483646;return s/2147483647}}
function skHexRGB(hex){var n=parseInt(String(hex).slice(1),16);return [(n>>16)&255,(n>>8)&255,n&255]}
function skMaterial(color){
 var sim=(typeof LAB!=="undefined"&&LAB.sim)||"";
 var known={"#f2a63b":"sun","#4d9fe0":"earth","#e8bd76":"cloudy","#d9b48c":"banded",
  "#b8a48e":"rocky","#cf6a3e":"rocky"};
 if(known[color]&&(sim==="solar"||color==="#f2a63b"))return known[color];
 if(sim==="solar")return "banded";
 if(sim==="cell")return "organic";
 if(sim==="pendulum")return "metal";
 if(sim==="gas")return "glass";
 if(sim==="molecule"||sim==="dna")return "glossy";
 return "organic"}
function skTexture(color,kind){
 var key=color+"|"+kind;if(SK_TEX[key])return SK_TEX[key];
 var W=512,H=256,cv=document.createElement("canvas");cv.width=W;cv.height=H;
 var c=cv.getContext("2d"),rgb=skHexRGB(color);
 var seed=11;for(var i=0;i<color.length;i++)seed+=color.charCodeAt(i)*(i+7);
 var R=skSeedRnd(seed*131+kind.length*17);
 function col(d,a){return "rgba("+clamp(rgb[0]+d,0,255)+","+clamp(rgb[1]+d,0,255)+","+clamp(rgb[2]+d,0,255)+","+(a==null?1:a)+")"}
 c.fillStyle=color;c.fillRect(0,0,W,H);
 /* ضجيج كسري: طبقات خشنة ثم دقيقة، ملفوفة أفقياً حتى يدور
    السطح بلا خط التماس */
 function blob(x,y,r,fill,squash){
  [-W,0,W].forEach(function(off){
   c.fillStyle=fill;c.beginPath();
   c.ellipse(x+off,y,r,r*(squash||(.55+R()*.5)),R()*3.14,0,6.284);c.fill()})}
 function fractal(n,rMin,rMax,dark,light,alpha,squash){
  for(var j=0;j<n;j++){
   var x=R()*W,y=R()*H,r=rMin+R()*(rMax-rMin);
   blob(x,y,r,col(R()>.5?dark:light,alpha*(.5+R()*.7)),squash)}}
 if(kind==="sun"){
  c.fillStyle="#e07f16";c.fillRect(0,0,W,H);
  for(var g=0;g<2600;g++){var gx=R()*W,gy=R()*H,gr=2+R()*7;
   blob(gx,gy,gr,R()>.42?"rgba(255,196,80,"+(.25+R()*.5)+")":"rgba(190,90,8,"+(.2+R()*.4)+")",.8)}
  for(var s2=0;s2<9;s2++)blob(R()*W,H*.2+R()*H*.6,4+R()*11,"rgba(120,52,4,.75)",.65);
  fractal(60,14,60,-40,70,.16,.7);
 }else if(kind==="earth"){
  c.fillStyle="#17557f";c.fillRect(0,0,W,H);
  fractal(90,10,55,-25,35,.25,.6);
  /* قارات: كتل متداخلة بحواف رملية وداخل أخضر وبنّي */
  for(var k=0;k<7;k++){
   var cx=R()*W,cy=H*.14+R()*H*.68;
   for(var b=0;b<46;b++){
    var a=R()*6.284,d=Math.pow(R(),.6)*(38+R()*40);
    var bx=cx+Math.cos(a)*d*1.35,by=cy+Math.sin(a)*d*.72,br=6+R()*17;
    blob(bx,by,br*1.18,"rgba(196,170,120,.9)",.75);
    blob(bx,by,br,R()>.38?"rgba(58,110,62,"+(.75+R()*.25)+")":"rgba(128,102,66,.92)",.75)}}
  fractal(260,2,9,-30,40,.18,.7);
  /* قبعات قطبية وغيوم دوّارة */
  var pg=c.createLinearGradient(0,0,0,H);
  pg.addColorStop(0,"rgba(240,248,255,.98)");pg.addColorStop(.13,"rgba(240,248,255,0)");
  pg.addColorStop(.87,"rgba(240,248,255,0)");pg.addColorStop(1,"rgba(240,248,255,.98)");
  c.fillStyle=pg;c.fillRect(0,0,W,H);
  for(var cl=0;cl<150;cl++){
   var qx=R()*W,qy=R()*H;
   for(var q=0;q<5;q++)blob(qx+q*9-18,qy+Math.sin(q)*4,5+R()*10,"rgba(255,255,255,"+(.18+R()*.4)+")",.38)}
 }else if(kind==="banded"||kind==="cloudy"){
  var bands=kind==="banded"?13:7;
  for(var y=0;y<H;y++){
   var v=Math.sin(y/H*bands*3.1416+Math.sin(y*.05)*1.4);
   c.fillStyle=col(v*(kind==="banded"?46:24),1);c.fillRect(0,y,W,1.2)}
  /* اضطراب على حدود الأشرطة */
  for(var t=0;t<420;t++){
   var ty=R()*H,tx2=R()*W;
   blob(tx2,ty+Math.sin(tx2*.04)*3,4+R()*16,col(R()>.5?-55:60,.14+R()*.2),.22)}
  if(kind==="banded"&&color==="#d9b48c"){
   /* البقعة الحمراء العظيمة */
   blob(W*.68,H*.62,30,"rgba(178,74,44,.92)",.52);
   blob(W*.68,H*.62,19,"rgba(205,102,60,.95)",.5);
   blob(W*.68,H*.62,9,"rgba(232,150,104,.9)",.48)}
  fractal(120,3,14,-35,45,.12,.3);
 }else if(kind==="rocky"){
  fractal(70,16,70,-48,38,.3,.7);
  fractal(320,3,15,-55,50,.22,.7);
  /* فوهات: حوض داكن وحافة مضيئة من جهة الضوء */
  for(var cr=0;cr<130;cr++){
   var px=R()*W,py=R()*H,pr=2.5+Math.pow(R(),2.2)*17;
   [-W,0,W].forEach(function(off){
    c.fillStyle=col(-62,.55);c.beginPath();c.ellipse(px+off,py,pr,pr*.86,0,0,6.284);c.fill();
    c.strokeStyle=col(85,.8);c.lineWidth=Math.max(.7,pr*.18);
    c.beginPath();c.ellipse(px+off,py,pr,pr*.86,0,2.4,4.6);c.stroke();
    c.strokeStyle=col(-90,.6);
    c.beginPath();c.ellipse(px+off,py,pr*.92,pr*.8,0,-.6,1.2);c.stroke()})}
  fractal(500,1,4,-40,55,.25,.8);
 }else if(kind==="organic"){
  fractal(60,18,75,-42,40,.32,.8);
  /* حويصلات وألياف داخل الغشاء */
  for(var v2=0;v2<190;v2++){
   var vx=R()*W,vy=R()*H,vr=2+R()*9;
   blob(vx,vy,vr,col(70,.16+R()*.2),.9);
   blob(vx-vr*.3,vy-vr*.3,vr*.35,"rgba(255,255,255,.35)",.9)}
  c.lineCap="round";
  for(var f=0;f<70;f++){
   var fx=R()*W,fy=R()*H;c.strokeStyle=col(-55,.18+R()*.16);c.lineWidth=.8+R()*1.6;
   c.beginPath();c.moveTo(fx,fy);
   c.bezierCurveTo(fx+30-R()*60,fy+24-R()*48,fx+70-R()*60,fy+40-R()*80,fx+90-R()*70,fy+30-R()*60);c.stroke()}
 }else if(kind==="metal"){
  var mg=c.createLinearGradient(0,0,0,H);
  mg.addColorStop(0,col(55));mg.addColorStop(.45,col(-8));mg.addColorStop(.62,col(38));mg.addColorStop(1,col(-60));
  c.fillStyle=mg;c.fillRect(0,0,W,H);
  for(var st=0;st<900;st++){
   c.fillStyle=col(R()>.5?80:-80,.05+R()*.12);
   c.fillRect(R()*W,R()*H,14+R()*90,.8)}
 }else{
  fractal(50,14,60,-26,30,.2,.8);
  fractal(200,2,9,-30,45,.14,.8)}
 /* حبيبات أخيرة تكسر نعومة الرسم */
 for(var n2=0;n2<1400;n2++){
  c.fillStyle=R()>.5?"rgba(255,255,255,"+(R()*.09)+")":"rgba(0,0,0,"+(R()*.11)+")";
  c.fillRect(R()*W,R()*H,1.3,1.3)}
 SK_TEX[key]=cv;return cv}
/* الكرة الواقعية: خامة تدور فعلاً، تظليل كروي، حدّ ليل ونهار،
   غلاف جوي، لمعة مادة، وظل ملامسة ناعم */
function skSphere(c,x,y,rr,color,alpha){
 var a=alpha==null?1:alpha;
 if(!/^#[0-9a-f]{6}$/i.test(String(color)))color="#8fb8ad";
 c.save();c.globalAlpha=a;
 var kind=skMaterial(color),space=(typeof LAB!=="undefined"&&LAB.sim==="solar");
 if(rr>9&&!space){
  var sh=c.createRadialGradient(x+rr*.28,y+rr*1.06,1,x+rr*.28,y+rr*1.06,rr*1.15);
  sh.addColorStop(0,"rgba(0,0,0,.5)");sh.addColorStop(.6,"rgba(0,0,0,.24)");sh.addColorStop(1,"rgba(0,0,0,0)");
  c.fillStyle=sh;c.beginPath();c.ellipse(x+rr*.28,y+rr*1.06,rr*1.15,rr*.3,0,0,6.284);c.fill()}
 if(rr<=6.5){
  var g0=c.createRadialGradient(x-rr*.4,y-rr*.45,rr*.08,x,y,rr*1.25);
  g0.addColorStop(0,shadeHex(color,150));g0.addColorStop(.45,color);g0.addColorStop(1,shadeHex(color,-95));
  c.fillStyle=g0;c.beginPath();c.arc(x,y,rr,0,6.284);c.fill();c.restore();return rr}
 /* غلاف جوي خلف الكوكب */
 if(space&&kind!=="sun"&&rr>8){
  var at=c.createRadialGradient(x,y,rr*.92,x,y,rr*1.22);
  var rgb=skHexRGB(color);
  at.addColorStop(0,"rgba("+rgb[0]+","+rgb[1]+","+rgb[2]+",.42)");
  at.addColorStop(1,"rgba("+rgb[0]+","+rgb[1]+","+rgb[2]+",0)");
  c.fillStyle=at;c.beginPath();c.arc(x,y,rr*1.22,0,6.284);c.fill()}
 c.save();
 c.beginPath();c.arc(x,y,rr,0,6.284);c.clip();
 var tex=skTexture(color,kind);
 var t=(typeof performance!=="undefined"?performance.now():Date.now())/1000;
 var spin=(kind==="metal"||kind==="glass")?0:(space?.014:.006);
 var seed=0;for(var i=0;i<color.length;i++)seed+=color.charCodeAt(i);
 var tw=rr*4,th=rr*2.06;
 var off=-(((t*spin+seed*.37)%1)+1)%1*tw;
 for(var k=-1;k<=1;k++)c.drawImage(tex,x-rr+off+k*tw,y-th/2,tw,th);
 /* انحناء السطح: يعتم الطرفان كما في كرة حقيقية */
 var curve=c.createLinearGradient(x-rr,0,x+rr,0);
 curve.addColorStop(0,"rgba(0,0,0,.34)");curve.addColorStop(.18,"rgba(0,0,0,0)");
 curve.addColorStop(.72,"rgba(0,0,0,0)");curve.addColorStop(1,"rgba(0,0,0,.5)");
 c.fillStyle=curve;c.fillRect(x-rr,y-rr,rr*2,rr*2);
 /* إضاءة من مصدر واحد أعلى اليسار */
 if(kind!=="sun"){
  var lit=c.createRadialGradient(x-rr*.46,y-rr*.5,rr*.05,x-rr*.1,y-rr*.08,rr*1.72);
  lit.addColorStop(0,"rgba(255,252,240,.5)");lit.addColorStop(.34,"rgba(255,252,240,.1)");
  lit.addColorStop(.66,"rgba(2,8,14,.12)");lit.addColorStop(.88,"rgba(2,8,14,.55)");
  lit.addColorStop(1,"rgba(1,4,9,.86)");
  c.fillStyle=lit;c.fillRect(x-rr,y-rr,rr*2,rr*2)}
 else{
  var sg=c.createRadialGradient(x,y,rr*.2,x,y,rr);
  sg.addColorStop(0,"rgba(255,226,160,.42)");sg.addColorStop(.78,"rgba(255,150,40,0)");
  sg.addColorStop(1,"rgba(190,80,6,.5)");
  c.fillStyle=sg;c.fillRect(x-rr,y-rr,rr*2,rr*2)}
 c.restore();
 /* حافة مضيئة ولمعة المادة */
 c.globalAlpha=a*(kind==="sun"?.9:.6);
 c.strokeStyle=kind==="sun"?"rgba(255,205,110,.95)":shadeHex(color,170);
 c.lineWidth=Math.max(1,rr*.04);
 c.beginPath();c.arc(x,y,rr-.7,2.5,4.5);c.stroke();
 if(kind!=="sun"){
  c.globalAlpha=a*.34;c.strokeStyle="rgba(170,225,255,.9)";c.lineWidth=1;
  c.beginPath();c.arc(x,y,rr-.7,-.45,.85);c.stroke();
  var glossy=(kind==="glass"||kind==="glossy"||kind==="metal"||kind==="organic");
  c.globalAlpha=a*(glossy?.95:.5);c.fillStyle="rgba(255,255,255,.96)";
  c.beginPath();c.ellipse(x-rr*.42,y-rr*.48,rr*(glossy?.15:.1),rr*.075,-.6,0,6.284);c.fill();
  c.globalAlpha=a*.3;
  c.beginPath();c.ellipse(x-rr*.27,y-rr*.32,rr*.3,rr*.15,-.6,0,6.284);c.fill();
  /* انعكاس بيئي خفيف أسفل الكرة، كما على طاولة مختبر */
  if(!space){c.globalAlpha=a*.16;c.fillStyle="rgba(150,225,215,.9)";
   c.beginPath();c.ellipse(x+rr*.12,y+rr*.78,rr*.42,rr*.1,-.12,0,6.284);c.fill()}}
 c.restore();return rr}
/* قضيب أسطواني بدل خط مسطح، حين يكون العنصر سميكاً */
var skLine3Base=line3;
line3=function(a,b,style,width){
 if(!width||width<4||!/^#/.test(String(style)))return skLine3Base(a,b,style,width);
 var c=labCtx,dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1;
 var nx=-dy/len,ny=dx/len;
 if(ny>0){nx=-nx;ny=-ny}
 c.save();c.lineCap="round";
 c.strokeStyle="rgba(0,0,0,.55)";c.lineWidth=width+2.4;
 c.beginPath();c.moveTo(a.x,a.y+2);c.lineTo(b.x,b.y+2);c.stroke();
 c.strokeStyle=shadeHex(style,-78);c.lineWidth=width;
 c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();
 c.strokeStyle=style;c.lineWidth=width*.74;
 c.beginPath();c.moveTo(a.x+nx*width*.1,a.y+ny*width*.1);c.lineTo(b.x+nx*width*.1,b.y+ny*width*.1);c.stroke();
 c.strokeStyle=shadeHex(style,105);c.lineWidth=Math.max(1,width*.26);
 c.beginPath();c.moveTo(a.x+nx*width*.26,a.y+ny*width*.26);c.lineTo(b.x+nx*width*.26,b.y+ny*width*.26);c.stroke();
 c.restore()};
/* أرضية مختبر عاكسة بعمق، بدل شبكة أسلاك */
labFloor=function(y,size,step){
 var c=labCtx;
 var quad=[proj(-size,y,-size),proj(size,y,-size),proj(size,y,size),proj(-size,y,size)];
 c.save();
 c.beginPath();quad.forEach(function(p,i){if(i)c.lineTo(p.x,p.y);else c.moveTo(p.x,p.y)});c.closePath();
 var top=Math.min.apply(null,quad.map(function(p){return p.y}));
 var bot=Math.max.apply(null,quad.map(function(p){return p.y}));
 var g=c.createLinearGradient(0,top,0,bot);
 g.addColorStop(0,"rgba(18,38,44,.28)");g.addColorStop(.55,"rgba(24,54,60,.55)");
 g.addColorStop(1,"rgba(38,78,84,.78)");
 c.fillStyle=g;c.fill();
 c.clip();
 /* لمعة المصدر الضوئي على السطح المصقول */
 var cx=(quad[0].x+quad[2].x)/2;
 var sheen=c.createRadialGradient(cx-labW*.14,top+(bot-top)*.42,4,cx-labW*.14,top+(bot-top)*.42,labW*.46);
 sheen.addColorStop(0,"rgba(190,240,228,.24)");sheen.addColorStop(1,"rgba(190,240,228,0)");
 c.fillStyle=sheen;c.fillRect(0,top,labW,bot-top);
 c.restore();
 for(var i=-size;i<=size;i+=step){
  var fade=.05+.13*(1-Math.abs(i)/size);
  skLine3Base(proj(i,y,-size),proj(i,y,size),"rgba(150,220,210,"+fade+")",1);
  skLine3Base(proj(-size,y,i),proj(size,y,i),"rgba(150,220,210,"+fade+")",1)}
 c.save();c.strokeStyle="rgba(160,230,218,.4)";c.lineWidth=1.6;
 c.beginPath();quad.forEach(function(p,i){if(i)c.lineTo(p.x,p.y);else c.moveTo(p.x,p.y)});
 c.closePath();c.stroke();c.restore()};
/* هواء المشهد: غبار ينجرف في الضوء ووهج المصدر، فوق الصورة */
var skLabBgBase=labBackground;
labBackground=function(kind){
 skLabBgBase(kind);
 var c=labCtx,t=(typeof performance!=="undefined"?performance.now():Date.now())/1000;
 var glow=c.createRadialGradient(labW*.16,labH*.08,4,labW*.16,labH*.08,labW*.62);
 glow.addColorStop(0,kind==="space"?"rgba(255,220,160,.13)":"rgba(210,250,238,.18)");
 glow.addColorStop(1,"rgba(210,250,238,0)");
 c.fillStyle=glow;c.fillRect(0,0,labW,labH);
 var R=skSeedRnd(kind==="space"?99:41),n=kind==="space"?70:46;
 for(var i=0;i<n;i++){
  var bx=R(),by=R(),sp=.004+R()*.012,sz=.6+R()*1.9,tw=.35+.65*Math.abs(Math.sin(t*(.4+R())+i));
  var x=((bx+t*sp)%1.08-.04)*labW,y=((by+Math.sin(t*.16+i*1.7)*.012)%1)*labH;
  c.globalAlpha=(kind==="space"?.85:.4)*tw;
  c.fillStyle=kind==="space"?(i%7?"#dcecff":"#ffd98a"):"#cfeee4";
  c.beginPath();c.arc(x,y,sz,0,6.284);c.fill();
  if(kind==="space"&&sz>2){c.globalAlpha*=.35;c.beginPath();c.arc(x,y,sz*3,0,6.284);c.fill()}}
 c.globalAlpha=1};
/* بطاقات المختبر بأغلفة مصوّرة مرتبة، كما مكتبة لا أزرار عارية */
var SK_LAB_COVER={solar:"assets/lab-space.jpg",cell:"assets/lab-cell.jpg",
 molecule:"assets/lab-bench.jpg",dna:"assets/lab-cell.jpg",gas:"assets/lab-bench.jpg",
 waves:"assets/lab-water.jpg",pendulum:"assets/lab-bench.jpg"};
renderLabPicker=function(){
 $("labPicker").innerHTML=LAB_ORDER.map(function(s){var i=LAB_INFO[s];
  return '<button class="lab-pick sk-lab-card" type="button" data-sim="'+s+'" aria-pressed="'+(LAB.sim===s)+'">'+
   '<span class="sk-lab-cover" style="background-image:url('+SK_LAB_COVER[s]+')"><span class="lab-pick-icon" aria-hidden="true">'+i.icon+"</span></span>"+
   "<b>"+esc(tx(i.title))+"</b><small>"+esc(tx(i.sub))+"</small></button>"}).join("");
 $("labPicker").querySelectorAll("[data-sim]").forEach(function(b){
  b.onclick=function(){selectSim(b.getAttribute("data-sim"))}})};

/* ============================================================
   مختبر من محتوى الدرس نفسه — لا قالب واحد لكل المواضيع
   ------------------------------------------------------------
   قبل الرسم يُقرأ القسم نفسه: ما نوعه؟ ما كياناته المذكورة فعلاً؟
   ما الأفعال التي تربطها؟ ما أرقامه وصيغه وسنواته وأشخاصه وأماكنه؟
   ثم يذهب المشهد إلى رسّام مخصص لنوعه: قلب نابض للقلب، ودوارق
   للتفاعل، وخط زمني بسنوات النص للتاريخ، ومسرح بشخصياته للأدب.
   الكيانات المسمّاة في المشهد هي ما ورد في النص، لا زينة جاهزة.
   ============================================================ */
function skN(s){return String(s==null?"":s).toLowerCase()
 .replace(/[ً-ٰٟـ]/g,"").replace(/[إأآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ؤ/g,"و")
 .replace(/ئ/g,"ي").replace(/ة/g,"ه").replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d)})}
function skHash(s){var h=2166136261;s=String(s||"");
 for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0)}
function skRnd(seed){var s=(seed%2147483646)+1;
 return function(){s=(s*16807)%2147483647;return s/2147483647}}
function skOcc(hay,needle){if(!needle)return 0;var n=0,i=0;
 while((i=hay.indexOf(needle,i))>=0){n++;i+=needle.length;if(n>30)break}return n}
function skShort(s,n){s=String(s||"").replace(/\s+/g," ").trim();
 return s.length>(n||34)?s.slice(0,(n||34)-1).trim()+"…":s}
function skHas(m,label){return m.entities.some(function(e){return e.label===label})}
function skEnt(m,label){return m.entities.filter(function(e){return e.label===label})[0]}

/* الكيانات التي يبحث عنها المحرك في النص، بمرادفاتها العربية والإنجليزية.
   الصيغة: [الاسم الذي يُعرض، نوع العنصر، "مرادف|مرادف"] */
var SK_LEX={
heart:[["القلب","organ","القلب|heart"],["الأذين الأيمن","chamber","الأذين الأيمن|right atrium"],
 ["الأذين الأيسر","chamber","الأذين الأيسر|left atrium"],["البطين الأيمن","chamber","البطين الأيمن|right ventricle"],
 ["البطين الأيسر","chamber","البطين الأيسر|left ventricle"],["الأذين","chamber","الأذين|atrium"],
 ["البطين","chamber","البطين|ventricle"],["الشريان الأورطي","vessel","الأورطي|الأبهر|aorta"],
 ["الشريان الرئوي","vessel","الشريان الرئوي|pulmonary artery"],["الوريد الأجوف","vessel","الوريد الأجوف|vena cava"],
 ["الصمام","valve","الصمام|صمامات|valve"],["الدم","fluid","الدم|دماء|blood"],
 ["كريات الدم الحمراء","cell","كريات الدم|خلايا الدم الحمراء|red blood"],
 ["الرئتان","organ","الرئتان|الرئتين|الرئة|lungs"],["النبض","signal","النبض|نبضة|pulse|heartbeat"],
 ["الشعيرات الدموية","vessel","الشعيرات|capillar"],["الشرايين","vessel","الشرايين|شريان|arter"],
 ["الأوردة","vessel","الأوردة|وريد|vein"],["عضلة القلب","organ","عضلة القلب|myocardium"]],
cell:[["الخلية","cell","الخلية|خلايا|cell"],["النواة","nucleus","النواة|nucleus"],
 ["النويّة","nucleus","النوية|nucleolus"],["الميتوكوندريا","organelle","الميتوكوندريا|المتقدرات|mitochondr"],
 ["الغشاء الخلوي","membrane","الغشاء الخلوي|غشاء الخلية|cell membrane"],
 ["السيتوبلازم","fluid","السيتوبلازم|الهيولى|cytoplasm"],
 ["الشبكة الإندوبلازمية","organelle","الإندوبلازمية|الاندوبلازميه|endoplasmic"],
 ["جهاز غولجي","organelle","غولجي|جولجي|golgi"],["الريبوسومات","organelle","الريبوسوم|ribosome"],
 ["الليسوسوم","organelle","الليسوسوم|الأجسام المحللة|lysosome"],
 ["الفجوة","organelle","الفجوة|الفجوات|vacuole"],["البلاستيدات الخضراء","organelle","البلاستيدات|البلاستيدة|chloroplast"],
 ["جدار الخلية","membrane","جدار الخلية|cell wall"],["الكروموسومات","dna","الكروموسوم|chromosome"],
 ["الهيكل الخلوي","fiber","الهيكل الخلوي|cytoskeleton"],["الجسيم المركزي","organelle","الجسيم المركزي|centrosome"],
 ["ATP","energy","atp|أدينوسين ثلاثي"],["البروتين","protein","البروتين|بروتينات|protein"]],
dna:[["الحمض النووي","dna","الحمض النووي|dna|الدنا"],["الجين","gene","الجين|جينات|gene"],
 ["الكروموسوم","dna","الكروموسوم|chromosome"],["القواعد النيتروجينية","base","القواعد النيتروجينية|قاعدة نيتروجينية|nitrogenous"],
 ["الأدينين","base","الأدينين|adenine"],["الثايمين","base","الثايمين|الثيمين|thymine"],
 ["الغوانين","base","الغوانين|الجوانين|guanine"],["السيتوسين","base","السيتوسين|cytosine"],
 ["الإنزيم","enzyme","الإنزيم|انزيم|enzyme|بوليميراز"],["البروتين","protein","البروتين|protein"],
 ["الريبوسوم","organelle","الريبوسوم|ribosome"],["الطفرة","event","الطفرة|طفرات|mutation"],
 ["النسخ","process","النسخ|التضاعف|replication"],["الترجمة","process","ترجمة الحمض|الترجمة الجينية|translation"],
 ["mRNA","dna","mrna|الحمض النووي الرسول|الرنا الرسول"]],
neuron:[["الخلية العصبية","neuron","الخلية العصبية|العصبون|neuron"],["المحور","axon","المحور العصبي|axon"],
 ["التفرعات الشجيرية","dendrite","التفرعات الشجيرية|التغصنات|dendrite"],
 ["غمد المايلين","myelin","المايلين|الميالين|myelin"],["التشابك العصبي","synapse","التشابك|المشبك|synapse"],
 ["الإشارة العصبية","signal","الإشارة العصبية|النبضة العصبية|السيال العصبي|impulse"],
 ["الناقل العصبي","chemical","الناقل العصبي|النواقل العصبية|neurotransmitter"],
 ["الدماغ","organ","الدماغ|المخ|brain"],["الحبل الشوكي","organ","الحبل الشوكي|spinal cord"]],
lungs:[["الرئتان","organ","الرئتان|الرئتين|الرئة|lungs"],["القصبة الهوائية","tube","القصبة الهوائية|trachea"],
 ["الشعب الهوائية","tube","الشعب الهوائية|القصيبات|bronch"],["الحويصلات الهوائية","alveoli","الحويصلات|alveol"],
 ["الحجاب الحاجز","muscle","الحجاب الحاجز|diaphragm"],["الأكسجين","gas","الأكسجين|oxygen"],
 ["ثاني أكسيد الكربون","gas","ثاني أكسيد الكربون|carbon dioxide"],["الشهيق","process","الشهيق|inhal"],
 ["الزفير","process","الزفير|exhal"],["الأنف","organ","الأنف|nose"],["القفص الصدري","bone","القفص الصدري|الأضلاع|rib"]],
plant:[["النبات","plant","النبات|النبتة|plant"],["الورقة","leaf","الورقة|الأوراق|leaf|leaves"],
 ["الجذور","root","الجذور|الجذر|roots"],["الساق","stem","الساق|stem"],
 ["البلاستيدات الخضراء","organelle","البلاستيدات|chloroplast"],["الكلوروفيل","pigment","الكلوروفيل|اليخضور|chlorophyll"],
 ["ضوء الشمس","sun","ضوء الشمس|أشعة الشمس|sunlight"],["الماء","water","الماء|water"],
 ["ثاني أكسيد الكربون","gas","ثاني أكسيد الكربون|carbon dioxide|co2"],
 ["الأكسجين","gas","الأكسجين|oxygen"],["الغلوكوز","sugar","الغلوكوز|الجلوكوز|السكر|glucose"],
 ["الثغور","pore","الثغور|الثغر|stomata"],["التربة","soil","التربة|soil"],
 ["الأوعية الخشبية","tube","الأوعية الخشبية|الخشب الناقل|xylem"],["البناء الضوئي","process","البناء الضوئي|التمثيل الضوئي|photosynthesis"]],
ecosystem:[["الشمس","sun","الشمس|sun"],["النباتات","plant","النباتات|الأعشاب|plants"],
 ["الأرنب","animal","الأرنب|الأرانب|rabbit"],["الغزال","animal","الغزال|الغزلان|gazelle|deer"],
 ["الثعلب","animal","الثعلب|fox"],["الأسد","animal","الأسد|الأسود|lion"],["الذئب","animal","الذئب|wolf"],
 ["الطيور","animal","الطيور|الطائر|birds"],["الأسماك","animal","الأسماك|السمك|fish"],
 ["الحشرات","animal","الحشرات|الحشرة|insects"],["المحللات","microbe","المحللات|البكتيريا|decomposer|bacteria"],
 ["المنتجات","plant","الكائنات المنتجة|المنتجات|producers"],["المستهلكات","animal","المستهلكات|consumers"],
 ["المفترسات","animal","المفترسات|المفترس|predator"],["السلسلة الغذائية","process","السلسلة الغذائية|الشبكة الغذائية|food chain"]],
reaction:[["المتفاعلات","reactant","المتفاعلات|المواد المتفاعلة|reactants"],
 ["النواتج","product","النواتج|المواد الناتجة|products"],["الحمض","chemical","الحمض|الأحماض|acid"],
 ["القاعدة","chemical","القاعدة القلوية|القلوي|القواعد الكيميائية|base|alkali"],
 ["الملح","chemical","الملح|الأملاح|salt"],["الماء","water","الماء|water"],
 ["الهيدروجين","gas","الهيدروجين|hydrogen"],["الأكسجين","gas","الأكسجين|oxygen"],
 ["ثاني أكسيد الكربون","gas","ثاني أكسيد الكربون|carbon dioxide"],
 ["الصوديوم","metal","الصوديوم|sodium"],["الحديد","metal","الحديد|iron"],["الزنك","metal","الزنك|الخارصين|zinc"],
 ["المغنيسيوم","metal","المغنيسيوم|magnesium"],["الكالسيوم","metal","الكالسيوم|calcium"],
 ["الكربون","chemical","الكربون|carbon"],["العامل الحفاز","catalyst","العامل الحفاز|الحفاز|catalyst"],
 ["الطاقة","energy","الطاقة الحرارية|انطلاق الحرارة|طاقة التنشيط|energy"],
 ["الغاز","gas","الغاز|غازات|gas"],["التركيز","measure","التركيز|concentration"],
 ["الحرارة","measure","درجة الحرارة|الحرارة|temperature"],["الترسيب","process","الترسيب|الراسب|precipitate"],
 ["الاحتراق","process","الاحتراق|يحترق|combustion"],["التأكسد","process","التأكسد|الأكسدة|oxidation"]],
molecule:[["الجزيء","molecule","الجزيء|جزيئات|molecule"],["الذرة","atom","الذرة|ذرات|atom"],
 ["الرابطة التساهمية","bond","الرابطة التساهمية|روابط تساهمية|covalent"],
 ["الرابطة الأيونية","bond","الرابطة الأيونية|ionic"],["الإلكترونات","electron","الإلكترون|الكترونات|electron"],
 ["الماء","water","جزيء الماء|الماء|water"],["الأمونيا","chemical","الأمونيا|ammonia"],
 ["الميثان","chemical","الميثان|methane"],["الغلوكوز","chemical","الغلوكوز|الجلوكوز|glucose"],
 ["الأيون","ion","الأيون|أيونات|ion"],["القطبية","measure","القطبية|قطبي|polarity|polar"]],
atom:[["النواة","nucleus","نواة الذرة|النواة الذرية|nucleus"],["البروتونات","proton","البروتون|proton"],
 ["النيوترونات","neutron","النيوترون|neutron"],["الإلكترونات","electron","الإلكترون|electron"],
 ["مستويات الطاقة","shell","مستويات الطاقة|المدارات الذرية|الأغلفة|shells"],
 ["العدد الذري","measure","العدد الذري|atomic number"],["النظائر","atom","النظائر|النظير|isotope"]],
circuit:[["البطارية","battery","البطارية|بطارية|battery"],["المصباح","bulb","المصباح|اللمبة|bulb|lamp"],
 ["المقاومة","resistor","المقاومة الكهربائية|المقاوم|resistance|resistor"],
 ["المفتاح","switch","المفتاح الكهربائي|القاطع|switch"],["الأسلاك","wire","الأسلاك|السلك|wires"],
 ["التيار الكهربائي","current","التيار الكهربائي|التيار|electric current"],
 ["الجهد","measure","الجهد الكهربائي|فرق الجهد|voltage"],["الأميتر","meter","الأميتر|الأمبيرميتر|ammeter"],
 ["الفولتميتر","meter","الفولتميتر|voltmeter"],["الإلكترونات","electron","الإلكترونات|electrons"],
 ["المحرك","motor","المحرك الكهربائي|الموتور|motor"],["المكثف","device","المكثف|capacitor"]],
motion:[["السيارة","car","السيارة|سيارة|car"],["القطار","train","القطار|train"],
 ["الكرة","ball","الكرة|كرة|ball"],["المقذوف","projectile","المقذوف|القذيفة|قذيفة|projectile"],
 ["الطائرة","plane","الطائرة|طائرة|airplane|plane"],["الدراجة","bike","الدراجة|bicycle|bike"],
 ["الجسم","object","الجسم المتحرك|الجسم|object|body"],["السرعة","measure","السرعة|velocity|speed"],
 ["التسارع","measure","التسارع|العجلة|acceleration"],["المسافة","measure","المسافة|distance"],
 ["الزمن","measure","الزمن|الوقت|time"],["الجاذبية","force","الجاذبية|تسارع الجاذبية|gravity"],
 ["المدى","measure","المدى الأفقي|المدى|range"],["أقصى ارتفاع","measure","أقصى ارتفاع|maximum height"]],
forces:[["الصندوق","crate","الصندوق|العلبة|crate|box"],["الجسم","object","الجسم|object"],
 ["قوة الدفع","force","قوة الدفع|يدفع|الدفع|push"],["الاحتكاك","force","الاحتكاك|friction"],
 ["الوزن","force","الوزن|قوة الجاذبية|weight"],["القوة العمودية","force","القوة العمودية|رد الفعل العمودي|normal force"],
 ["الشد","force","قوة الشد|الشد|tension"],["السطح المائل","ramp","السطح المائل|المنحدر|inclined|ramp"],
 ["الحبل","rope","الحبل|الخيط|rope"],["البكرة","pulley","البكرة|pulley"],
 ["الكتلة","measure","الكتلة|mass"],["نيوتن","person","نيوتن|newton"]],
pendulum:[["البندول","pendulum","البندول|النواس|pendulum"],["الثقل","bob","الثقل|الكرة المعلقة|bob"],
 ["الخيط","rope","الخيط|string"],["زمن الدورة","measure","زمن الدورة|الزمن الدوري|period"],
 ["الطاقة الحركية","energy","الطاقة الحركية|kinetic"],["طاقة الوضع","energy","طاقة الوضع|الطاقة الكامنة|potential"]],
waves:[["الموجة","wave","الموجة|موجات|wave"],["الطول الموجي","measure","الطول الموجي|wavelength"],
 ["التردد","measure","التردد|frequency"],["السعة","measure","سعة الموجة|السعة|amplitude"],
 ["الصوت","sound","الصوت|الصوتية|sound"],["مكبر الصوت","speaker","مكبر الصوت|السماعة|speaker"],
 ["الأذن","organ","الأذن|ear"],["الماء","water","سطح الماء|الماء|water"],
 ["التداخل","process","التداخل|interference"],["الانكسار","process","الانكسار|refraction"],
 ["الانعكاس","process","الانعكاس|reflection"],["الحيود","process","الحيود|diffraction"],
 ["القمة","measure","قمة الموجة|القمم|crest"],["القاع","measure","قاع الموجة|القيعان|trough"]],
optics:[["العدسة المحدبة","lens","العدسة المحدبة|convex lens"],["العدسة المقعرة","lens","العدسة المقعرة|concave lens"],
 ["العدسة","lens","العدسة|lens"],["المرآة","mirror","المرآة|mirror"],["الشمعة","candle","الشمعة|candle"],
 ["الجسم","object","الجسم المضيء|الجسم|object"],["الصورة","image","الصورة المتكونة|الصورة|image"],
 ["البؤرة","point","البؤرة|البعد البؤري|focal"],["الأشعة","ray","الأشعة الضوئية|أشعة الضوء|rays"],
 ["المنشور","prism","المنشور|prism"],["الطيف","spectrum","طيف الضوء|ألوان الطيف|spectrum"],
 ["الشاشة","screen","الشاشة|الحائل|screen"]],
astronomy:[["الشمس","sun","الشمس|sun"],["عطارد","planet","عطارد|mercury"],["الزهرة","planet","الزهرة|venus"],
 ["الأرض","planet","الأرض|earth"],["المريخ","planet","المريخ|mars"],["المشتري","planet","المشتري|jupiter"],
 ["زحل","planet","زحل|saturn"],["أورانوس","planet","أورانوس|اورانوس|uranus"],["نبتون","planet","نبتون|neptune"],
 ["القمر","moon","القمر|moon"],["الكسوف","event","الكسوف|eclipse"],["الخسوف","event","الخسوف|lunar eclipse"],
 ["أطوار القمر","process","أطوار القمر|الهلال|البدر|moon phases"],["المدار","orbit","المدار|مدارات|orbit"],
 ["المجرة","galaxy","المجرة|درب التبانة|galaxy"],["النجوم","star","النجوم|نجم|stars"],
 ["المذنب","comet","المذنب|comet"],["الثقب الأسود","blackhole","الثقب الأسود|black hole"],
 ["الفصول الأربعة","process","الفصول الأربعة|تعاقب الفصول|seasons"],["ميل المحور","measure","ميل المحور|محور الأرض|axis"]],
volcano:[["البركان","volcano","البركان|براكين|volcano"],["الصهارة","magma","الصهارة|الماغما|magma"],
 ["الحمم","lava","الحمم|اللافا|lava"],["الرماد","ash","الرماد البركاني|الرماد|ash"],
 ["الفوهة","crater","الفوهة|crater"],["المدخنة","conduit","المدخنة البركانية|القناة البركانية|conduit"],
 ["الصفائح التكتونية","plate","الصفائح التكتونية|الصفائح الأرضية|tectonic"],
 ["الزلزال","event","الزلزال|الزلازل|earthquake"],["الغازات","gas","الغازات البركانية|الغازات|gases"]],
water:[["التبخر","process","التبخر|يتبخر|evaporation"],["التكاثف","process","التكاثف|يتكاثف|condensation"],
 ["الهطول","process","الهطول|الأمطار|المطر|precipitation|rain"],["السحب","cloud","السحب|الغيوم|clouds"],
 ["البحر","sea","البحر|المحيط|sea|ocean"],["النهر","river","النهر|الأنهار|river"],
 ["المياه الجوفية","groundwater","المياه الجوفية|groundwater"],["الشمس","sun","الشمس|sun"],
 ["الجريان السطحي","process","الجريان السطحي|السيول|runoff"],["الثلج","snow","الثلج|الثلوج|snow"],
 ["النتح","process","النتح|transpiration"]],
geography:[["الجبال","mountain","الجبال|الجبل|mountains"],["النهر","river","النهر|الأنهار|river"],
 ["السهول","plain","السهول|السهل|plains"],["الصحراء","desert","الصحراء|desert"],
 ["الساحل","coast","الساحل|السواحل|الشاطئ|coast"],["البحر","sea","البحر|المحيط|sea"],
 ["الوادي","valley","الوادي|الأودية|valley"],["المناخ","climate","المناخ|climate"],
 ["الرياح","wind","الرياح|winds"],["الأمطار","rain","الأمطار|المطر|rainfall"],
 ["خطوط الطول","line","خطوط الطول|longitude"],["دوائر العرض","line","دوائر العرض|latitude"],
 ["الخريطة","map","الخريطة|الخرائط|map"],["المدينة","city","المدينة|المدن|city"],
 ["الزراعة","farm","الزراعة|المحاصيل|agriculture"],["السكان","people","السكان|population"]],
cyber:[["المهاجم","attacker","المهاجم|المهاجمون|المخترق|attacker|hacker"],
 ["الهجوم","attack","الهجوم السيبراني|الهجمات|الهجوم|attack"],
 ["جدار الحماية","firewall","جدار الحماية|الجدار الناري|firewall"],
 ["الخادم","server","الخادم|الخوادم|server"],["قاعدة البيانات","database","قاعدة البيانات|قواعد البيانات|database"],
 ["الشبكة","network","الشبكة|الشبكات|network"],["المستخدم","user","المستخدم|المستخدمون|user"],
 ["الحزم","packet","حزم البيانات|الحزم|packets"],["البرمجية الخبيثة","malware","البرمجية الخبيثة|الفيروس|malware|virus"],
 ["كلمة المرور","key","كلمة المرور|كلمات المرور|password"],["التشفير","lock","التشفير|مشفر|encryption"],
 ["نظام كشف التسلل","detector","كشف التسلل|كشف الاختراق|intrusion detection|nids|ids"],
 ["النموذج","model","النموذج الذكي|نموذج التعلم|model"],["البيانات","data","البيانات|data"],
 ["الثغرة","hole","الثغرة|الثغرات|vulnerabilit"],["التصيد","attack","التصيد الاحتيالي|التصيد|phishing"],
 ["النسخ الاحتياطي","backup","النسخ الاحتياطي|backup"],["الموجّه","router","الموجّه|الراوتر|router"],
 ["الحاسوب","computer","الحاسوب|الكمبيوتر|computer"],["الهاتف","phone","الهاتف|الجوال|phone"],
 ["اليوم الصفري","attack","اليوم الصفري|زيرو داي|zero-day|zero day"]],
algorithm:[["الخوارزمية","process","الخوارزمية|algorithm"],["المدخلات","input","المدخلات|الإدخال|input"],
 ["المخرجات","output","المخرجات|الإخراج|output"],["الحلقة","loop","الحلقة التكرارية|التكرار|loop"],
 ["الشرط","condition","الشرط|الشروط|condition"],["المتغير","variable","المتغيرات|المتغير|variable"],
 ["المصفوفة","array","المصفوفة|array"],["الدالة البرمجية","function","الدالة البرمجية|الدوال البرمجية|function"],
 ["الفرز","process","الفرز|الترتيب|sorting"],["البحث","process","البحث الثنائي|البحث الخطي|search"],
 ["الذكاء الاصطناعي","model","الذكاء الاصطناعي|artificial intelligence"],
 ["الشبكة العصبية","model","الشبكة العصبية|الشبكات العصبية|neural network"],
 ["التعلم العميق","model","التعلم العميق|deep learning"],["التعلم المعزز","model","التعلم المعزز|reinforcement"],
 ["التدريب","process","تدريب النموذج|التدريب|training"],["الوكيل","model","الوكيل الذكي|الوكيل|agent"]],
grammar:[["المبتدأ","word","المبتدأ"],["الخبر","word","الخبر"],["الفاعل","word","الفاعل"],
 ["المفعول به","word","المفعول به"],["الفعل الماضي","word","الفعل الماضي"],
 ["الفعل المضارع","word","الفعل المضارع"],["الاسم","word","الاسم المجرور|الأسماء"],
 ["حرف الجر","word","حرف الجر|حروف الجر"],["النعت","word","النعت|الصفة النحوية"],
 ["الحال","word","الحال المنصوب|الحال"],["التمييز","word","التمييز"],["الإعراب","process","الإعراب|أعرب"],
 ["الجملة الاسمية","sentence","الجملة الاسمية"],["الجملة الفعلية","sentence","الجملة الفعلية"]],
math:[["الدالة","function","الدالة|الدوال|function"],["المشتقة","derivative","المشتقة|الاشتقاق|derivative"],
 ["التكامل","integral","التكامل|integral"],["النهاية","limit","النهاية|النهايات|limit"],
 ["الميل","measure","الميل|ميل المستقيم|slope"],["المحور السيني","axis","المحور السيني|محور السينات|x-axis"],
 ["المحور الصادي","axis","المحور الصادي|محور الصادات|y-axis"],["المنحنى","curve","المنحنى|منحنى الدالة|curve"],
 ["المعادلة","equation","المعادلة|المعادلات|equation"],["الجذور","root","جذور المعادلة|الحلول|roots"],
 ["القطع المكافئ","curve","القطع المكافئ|parabola"],["الجيب","function","دالة الجيب|الجيب|sin"],
 ["اللوغاريتم","function","اللوغاريتم|logarithm"],["الأس","function","الدالة الأسية|exponential"]],
geometry:[["المثلث","triangle","المثلث|triangle"],["الدائرة","circle","الدائرة|circle"],
 ["المربع","square","المربع|square"],["المستطيل","rectangle","المستطيل|rectangle"],
 ["المخروط","cone","المخروط|cone"],["الأسطوانة","cylinder","الأسطوانة|اسطوانه|cylinder"],
 ["الكرة","sphere","الكرة الهندسية|نصف قطر الكرة|sphere"],["المكعب","cube","المكعب|cube"],
 ["الزاوية","angle","الزاوية|الزوايا|angle"],["الوتر","side","الوتر|hypotenuse"],
 ["نصف القطر","measure","نصف القطر|radius"],["المساحة","measure","المساحة|area"],
 ["المحيط","measure","محيط الشكل|المحيط|perimeter|circumference"],["الحجم","measure","حجم المجسم|الحجم|volume"],
 ["فيثاغورس","person","فيثاغورس|pythagoras"]],
data:[["المتوسط","measure","المتوسط الحسابي|المتوسط|mean|average"],["الوسيط","measure","الوسيط|median"],
 ["الانحراف المعياري","measure","الانحراف المعياري|standard deviation"],
 ["الاحتمال","measure","الاحتمال|الاحتمالات|probability"],["العينة","data","العينة|العينات|sample"],
 ["التكرار","measure","التكرارات|جدول تكراري|frequency table"],["الطلب","curve","منحنى الطلب|الطلب|demand"],
 ["العرض","curve","منحنى العرض|العرض والطلب|supply"],["السعر","measure","السعر|الأسعار|price"],
 ["التضخم","measure","التضخم|inflation"],["الناتج المحلي","measure","الناتج المحلي|gdp"]]};

/* مفاتيح النوع: عبارات لا تظهر مصادفة في موضوع آخر */
var SK_KEYS={
heart:"الدورة الدموية|الجهاز الدوري|ضخ الدم|يضخ القلب|نبضة في الدقيقة|انقباض البطين|circulatory|cardiac",
cell:"عضيات|العضية|التنفس الخلوي|انقسام الخلية|الخلية الحيوانية|الخلية النباتية|organelle|cellular",
dna:"ازدواج القواعد|الشريط المزدوج|الوراثة|الصفة الوراثية|التركيب الجيني|genetic|heredity",
neuron:"الجهاز العصبي|السيال العصبي|رد الفعل المنعكس|nervous system",
lungs:"الجهاز التنفسي|تبادل الغازات|عملية التنفس|respiratory",
plant:"البناء الضوئي|التمثيل الضوئي|صنع الغذاء|photosynthesis",
ecosystem:"السلسلة الغذائية|النظام البيئي|الموطن البيئي|التنوع الحيوي|ecosystem|food web",
reaction:"التفاعل الكيميائي|سرعة التفاعل|يتفاعل|تفاعل الاحتراق|المعادلة الكيميائية|chemical reaction|reacts with",
molecule:"الشكل الهندسي للجزيء|زاوية الرابطة|الرابطة التساهمية|الروابط الكيميائية|bond angle|molecular",
atom:"التركيب الذري|العدد الذري|الكتلة الذرية|التوزيع الإلكتروني|atomic structure",
circuit:"الدائرة الكهربائية|قانون أوم|على التوالي|على التوازي|electric circuit|ohm",
motion:"حركة المقذوفات|السرعة المتجهة|معادلات الحركة|السقوط الحر|projectile motion|kinematics",
forces:"قوانين نيوتن|محصلة القوى|قوة الاحتكاك|المخطط الحر|newton's laws|free body",
pendulum:"البندول البسيط|زمن دورة البندول|pendulum",
waves:"الموجات الصوتية|الطول الموجي|خصائص الموجات|wave properties",
optics:"تكوين الصورة|العدسات|المرايا|البعد البؤري|optics|lenses",
astronomy:"المجموعة الشمسية|دوران الأرض|المدارات|الفضاء|الفلك|solar system|astronomy",
volcano:"الثوران البركاني|ثوران البركان|البراكين|volcanic",
water:"دورة الماء|الدورة الهيدرولوجية|water cycle",
geography:"التضاريس|الأقاليم المناخية|الموقع الجغرافي|الجغرافيا|geography|landforms",
history:"المعركة|الخلافة|الدولة العباسية|الدولة الأموية|الاستعمار|الثورة|المعاهدة|الحضارة|الملك|السلطان|الإمبراطورية|battle|empire|treaty|revolution|kingdom",
literature:"الرواية|القصة|الشخصية الرئيسية|البطل|الراوي|الحبكة|القصيدة|الشاعر|المسرحية|قال لها|قالت له|novel|protagonist|narrator|poem",
math:"رسم الدالة|المستوى الإحداثي|حل المعادلة|الاشتقاق|graph of|calculus",
geometry:"نظرية فيثاغورس|مساحة المثلث|محيط الدائرة|المجسمات|geometry",
data:"الإحصاء|التمثيل البياني|المدرج التكراري|العرض والطلب|statistics|supply and demand",
cyber:"الأمن السيبراني|أمن المعلومات|الاختراق|التسلل|cybersecurity|information security",
algorithm:"الخوارزمية|المخطط الانسيابي|تعلم الآلة|machine learning|algorithm",
grammar:"النحو|الإعراب|علامات الإعراب|قواعد اللغة"};

var SK_NAME={heart:["قلب ينبض ودورة دموية","A beating heart and circulation"],
cell:["خلية بعضياتها المذكورة","A cell with its named organelles"],
dna:["شريط وراثي يُفتح ويُنسخ","A genetic strand opening to copy"],
neuron:["خلية عصبية تسري فيها الإشارة","A neuron carrying its signal"],
lungs:["رئتان تتنفسان وحويصلات تتبادل الغاز","Breathing lungs and gas exchange"],
plant:["نبتة تصنع غذاءها في الضوء","A plant making food in the light"],
ecosystem:["موطن حي وسلسلته الغذائية","A living habitat and its food chain"],
reaction:["دوارق تفاعل بمواد النص","Reaction flasks with the text's substances"],
molecule:["جزيء بصيغته وروابطه","A molecule with its formula and bonds"],
atom:["ذرة بنواتها وأغلفتها","An atom, nucleus and shells"],
circuit:["دائرة كهربائية حية على طاولة","A live circuit on the bench"],
motion:["حركة بمسارها وسرعتها","Motion with its path and speed"],
forces:["قوى حقيقية على جسم الدرس","Real forces on the lesson's object"],
pendulum:["بندول يتأرجح بطاقتيه","A pendulum trading its two energies"],
waves:["موجة بطولها وسعتها","A wave with its length and height"],
optics:["مقعد ضوئي وأشعة تتجمع","An optical bench with gathering rays"],
astronomy:["فضاء بأجرام النص ومداراتها","Space with the text's own worlds"],
volcano:["بركان بمقطعه وثورانه","A volcano in cross-section, erupting"],
water:["دورة ماء كاملة في واد","The water cycle across a valley"],
geography:["أرض بتضاريسها وأماكنها","Land with its relief and places"],
history:["خط زمني بسنوات النص وأحداثه","A timeline with the text's years"],
literature:["مسرح بشخصيات النص وعلاقاتها","A stage with the text's characters"],
math:["منحنى الدالة كما في النص","The function's own curve"],
geometry:["شكل الدرس بقياساته","The lesson's shape, measured"],
data:["أرقام النص مرسومة","The text's numbers, drawn"],
cyber:["شبكة تُهاجم وتُحمى","A network under attack, defended"],
algorithm:["خطوات الخوارزمية تنفذ","The algorithm's steps, running"],
grammar:["جملة تتفكك إلى وظائفها","A sentence split into its jobs"],
process:["مراحل النص بترتيبها","The text's stages in order"],
comparison:["وجهاً لوجه: طرفا المقارنة","Face to face: the two sides"],
causal:["سلسلة أسباب ونتائج النص","The text's causes and results"],
concept:["خريطة مفاهيم القسم نفسه","This section's own concept map"]};

var SK_VERBS="يضخ ينتقل يدخل يخرج يحمل يمتص يطلق ينتج يتحول يرتبط يؤثر يسبب يمنع يكشف يهاجم يحمي يدور يجذب يدفع يتدفق يتبخر يتكاثف يهطل يصنع يخزن ينقل يستقبل يرسل يغذي يفكك يبني يحول يزيد ينقص يرتفع ينخفض يصل يعود يمر يعبر يتفاعل يحترق يذوب يترسب ينكسر ينعكس يهتز يتذبذب ينمو يتكاثر يفترس يأكل يحب يكره يخاف يساعد يواجه يبحث يهرب يعود يفتح يغلق يتحكم ينظم يعتمد يحتاج يستخدم يمثل يؤدي يسمح يحقق يطور يعالج يصنف يرصد يتنبأ يقيس يحسب يرسم يثبت يوضح يقارن يتكون يشمل يحتوي يقع يجاور يصب يروي يعبر يحتل يؤسس يوقع ينتصر ينهزم يبني يعيد".split(" ");

function skQuantities(text){
 var out=[],seen={};
 var re=/(\d+(?:[.,]\d+)?)\s*(%|°م|°|درجة|درجات|كم\/ساعة|كم\/س|م\/ث2|م\/ث²|م\/ث|كيلومتراً|كيلومتر|كم|متراً|أمتار|متر|سم|ملم|نانومتر|ميكرومتر|كيلوغرام|كجم|غراماً|غرام|جم|لتراً|لتر|مل|ثانية|ثوان|دقيقة|دقائق|ساعة|ساعات|يوماً|أيام|سنة|سنوات|نبضة|هرتز|أمبير|فولت|أوم|نيوتن|جول|واط|مول|ضغط جوي|مليمتر|مليون|مليار|ألف|km\/h|m\/s2|m\/s|km|cm|mm|nm|kg|g\/mol|Hz|hz|bpm|atm|mol|newtons?|joules?|volts?|amps?|seconds?|minutes?|hours?|days?|years?|metres?|meters?|litres?|liters?|degrees?|°C)/g;
 var m;while((m=re.exec(text))&&out.length<14){
  var raw=(m[1]+" "+m[2]).replace(/\s+/g," ");
  if(seen[raw])continue;seen[raw]=1;
  var at=m.index,ctx=text.slice(Math.max(0,at-70),at+m[0].length+40).replace(/\s+/g," ");
  out.push({raw:raw,value:parseFloat(m[1].replace(",",".")),unit:m[2],context:ctx,at:at})}
 return out}
function skYears(text){
 var out=[],seen={},re=/(?:عام|سنة|في|منذ|حتى|بين|من|in|year|by)?\s*\b(1[0-9]{3}|20[0-2][0-9]|[5-9][0-9]{2})\s*(م|هـ|ه|ميلادية|هجرية|AD|BC|ق\.م)?\b/g,m;
 while((m=re.exec(text))&&out.length<12){
  var y=+m[1];if(y<400||y>2035||seen[y])continue;
  var before=text.slice(Math.max(0,m.index-26),m.index+8);
  if(!/(عام|سنة|في|منذ|حتى|بين|م\b|هـ|ميلاد|هجر|in |year|by |\()/i.test(before+" "+(m[2]||"")))continue;
  seen[y]=1;
  var sents=splitSentences(text),sent=sents.filter(function(s){return s.indexOf(m[1])>=0})[0]||"";
  var clauses=sent.split(/[،؛]/).map(function(x){return x.trim()}).filter(Boolean);
  var ci=clauses.findIndex(function(x){return x.indexOf(m[1])>=0});
  if(ci>=0&&clauses.length>1)sent=clauses[ci]+(clauses[ci].length<42&&clauses[ci+1]?"، "+clauses[ci+1]:"");
  out.push({year:y,suffix:m[2]||"",sentence:sent})}
 return out.sort(function(a,b){return a.year-b.year})}
function skFormulas(text){
 var out=[],seen={};
 var known={"H2O":"الماء","CO2":"ثاني أكسيد الكربون","O2":"الأكسجين","H2":"الهيدروجين",
  "NaCl":"ملح الطعام","HCl":"حمض الهيدروكلوريك","CH4":"الميثان","NH3":"الأمونيا",
  "C6H12O6":"الغلوكوز","CaCO3":"كربونات الكالسيوم","H2SO4":"حمض الكبريتيك",
  "NaOH":"هيدروكسيد الصوديوم","CO":"أول أكسيد الكربون","Fe2O3":"أكسيد الحديد",
  "MgO":"أكسيد المغنيسيوم","ZnSO4":"كبريتات الزنك","CuSO4":"كبريتات النحاس","ATP":"ATP"};
 var norm=String(text).replace(/([A-Za-z])\s*([₀₁₂₃₄₅₆₇₈₉])/g,function(_,a,d){
   return a+"₀₁₂₃₄₅₆₇₈₉".indexOf(d)});
 var re=/\b(?:[A-Z][a-z]?\d+|[A-Z][a-z]?(?:[A-Z][a-z]?\d*){1,5})\b/g,m;
 while((m=re.exec(norm))&&out.length<8){
  var f=m[0];
  if(seen[f]||/^(ATP|DNA|RNA|ID|AI|PDF|NIDS|IDS|HTTP|CPU|RAM)$/.test(f)&&f!=="ATP")continue;
  if(!/\d/.test(f)&&!known[f]&&!/^(NaCl|HCl|CO|MgO|CaO|KCl|NaOH|KOH|FeO|CuO|ZnO)$/.test(f))continue;
  seen[f]=1;out.push({formula:f,name:known[f]||f,atoms:skParseFormula(f)})}
 if(!out.length){var n=skN(text);
  [["H2O","الماء","الماء"],["CO2","ثاني أكسيد الكربون","ثاني اكسيد الكربون"],
   ["O2","الأكسجين","الاكسجين"],["CH4","الميثان","الميثان"],["NH3","الأمونيا","الامونيا"],
   ["C6H12O6","الغلوكوز","الغلوكوز|الجلوكوز"],["NaCl","ملح الطعام","ملح الطعام|كلوريد الصوديوم"]]
  .forEach(function(x){if(new RegExp(x[2]).test(n)&&out.length<5)
    out.push({formula:x[0],name:x[1],atoms:skParseFormula(x[0]),inferred:!0})})}
 return out}
function skParseFormula(f){var out=[],re=/([A-Z][a-z]?)(\d*)/g,m;
 while((m=re.exec(f))){if(!m[1])break;var n=+(m[2]||1);
  for(var i=0;i<Math.min(n,8);i++)out.push(m[1])}
 return out.slice(0,14)}
function skEquation(text){
 var t=String(text).replace(/²/g,"^2").replace(/³/g,"^3").replace(/×/g,"*").replace(/−/g,"-");
 var m=t.match(/(?:y|f\(x\)|ص|د\(س\))\s*=\s*([^\n،؛.]{2,42})/i);
 var raw=m?m[0].trim():"";
 if(!m){var m2=t.match(/([+-]?\d*\.?\d*\s*(?:x|س)\s*\^\s*2[^\n،؛.]{0,30})/i);
  if(m2)raw="y = "+m2[1].trim()}
 if(!raw)return null;
 var rhs=raw.split("=")[1]||raw;
 rhs=rhs.replace(/س/g,"x").replace(/\s+/g,"");
 var kind=/sin|جا/.test(rhs)?"sin":/cos|جتا/.test(rhs)?"cos":
   /log|لو/.test(rhs)?"log":/\^x|e\^/.test(rhs)?"exp":
   /x\^3/.test(rhs)?"cubic":/x\^2/.test(rhs)?"quad":/x/.test(rhs)?"line":"quad";
 function coef(re,d){var x=rhs.match(re);if(!x)return d;
  var v=x[1];if(v===""||v==="+")return 1;if(v==="-")return -1;return parseFloat(v)||d}
 var a=kind==="quad"||kind==="cubic"?coef(/([+-]?\d*\.?\d*)\*?x\^[23]/,1):
       kind==="line"?coef(/([+-]?\d*\.?\d*)\*?x(?!\^)/,1):1;
 var b=kind==="quad"||kind==="cubic"?coef(/([+-]\d*\.?\d*)\*?x(?!\^)/,0):0;
 var c=0,cm=rhs.match(/([+-]\d+(?:\.\d+)?)$/);if(cm)c=parseFloat(cm[1]);
 if(kind==="line"&&cm)c=parseFloat(cm[1]);
 return {raw:skShort(raw,44),kind:kind,a:a||1,b:b,c:c}}
function skPeople(text,terms){
 var out=[],seen={};
 var TAIL="وهو وهي في من إلى على أن إن كان كانت لم لن لا ما ثم بعد قبل عند ذات نفس كل أي هذا هذه ذلك التي الذي مع عن بين حتى إذا لقد قد وهو".split(" ");
 function add(name,role){name=String(name||"").replace(/[«»"':،.؛؟!()]/g,"").trim();
  var parts=name.split(/\s+/).filter(Boolean);
  while(parts.length>1&&TAIL.indexOf(parts[parts.length-1])>=0)parts.pop();
  if(parts.length&&TAIL.indexOf(parts[0])>=0)return;
  name=parts.slice(0,3).join(" ");
  if(name.length<3||seen[name])return;
  if(/^(التي|الذي|هذا|هذه|كان|كانت|أبو|ابن|أم|ذو|صاحب|أهل|كل|أي|نفس|يوم|ليل|مدينة|بيت|باب|طريق|قلب|وجه|صوت|مكان|شيء|أمر|حال|سنة|عام|بحر|رجل|امرأة|فتاة|شاب|طفل|عجوز)$/.test(name))return;
  /* حسن لا يزاحم الشيخ حسن */
  var longer=out.filter(function(o){return o.label.indexOf(name)>=0||name.indexOf(o.label)>=0})[0];
  if(longer){if(name.length>longer.label.length){delete seen[longer.label];longer.label=name;seen[name]=1}return}
  seen[name]=1;out.push({label:name,kind:"person",role:role||""})}
 var pats=[
  /(?:البطل|البطلة|الشخصية|الراوي|الملك|الملكة|الأمير|الأميرة|الشيخ|الدكتور|الأستاذ|السيد|السيدة|السلطان|القائد|الخليفة|الشاعر|الكاتب|الفتى)\s+([ء-ي]{3,}(?:\s+[ء-ي]{3,})?)/g,
  /(?:قال|قالت|صرخ|صرخت|همس|همست|أجاب|أجابت|سأل|سألت|ضحك|بكى|بكت|ابتسم|ابتسمت)\s+([ء-ي]{3,}(?:\s+[ء-ي]{3,})?)/g,
  /(?:اسمه|اسمها|يُدعى|يدعى|تُدعى|تدعى|لقبه)\s+«?([ء-ي]{3,}(?:\s+[ء-ي]{3,})?)/g];
 pats.forEach(function(re){var m;while((m=re.exec(text))&&out.length<8){
  var full=m[0];
  add(/^(الشيخ|الملك|الأمير|السلطان|الخليفة|الدكتور|الأستاذ|القائد|الشاعر)/.test(full)?full:m[1])}});
 var mA,reA=/(أبو|ابن|أم)\s+([ء-ي]{3,}(?:\s+[ء-ي]{3,})?)/g;
 while((mA=reA.exec(text))&&out.length<8)add(mA[1]+" "+mA[2]);
 /* أسماء تتكرر في النص بلا «ال»: ليلى وسالم ومريم، لا كلمات عادية */
 var COMMON=("كان كانت يكون تكون ليس ليست صار أصبح ظل بات ما لا لم لن إن أن إذا كلما عندما حيث لذلك ثم بعد قبل عند لدى بين فوق تحت أمام خلف نحو حتى منذ خلال دون غير سوى إلا لكن بل أو أم هل ماذا كيف أين متى لماذا من في إلى على عن مع هذا هذه ذلك تلك الذي التي الذين هو هي هم نحن أنا أنت كل بعض أي ذات نفس غير أكثر أقل كثير قليل جداً أيضا فقط قد لقد سوف ربما عاد جاء ذهب وقف جلس نظر رأى سمع عرف أراد حاول بدأ أخذ أعطى وجد ترك حمل وصل دخل خرج رجع بقى ظن شعر أحب خاف فرح حزن بكى ضحك قال قالت يقول تقول يوم ليل صباح مساء وقت مكان شيء أمر حال سنة عام مدينة بيت باب طريق قلب وجه صوت يد عين رأس بحر نهر جبل أرض سماء شمس قمر ريح مطر نار ماء خبز سفينة رسالة كتاب قصة حكاية رجل امرأة فتاة شاب طفل عجوز أهل ناس قوم جيش دولة ملك سلطان خليفة أمير شيخ أستاذ دكتور صديق أخ أخت أم أب ابن ابنة زوج زوجة جار صاحب مرة أخرى أول آخر جديد قديم كبير صغير طويل قصير جميل قبيح قوي ضعيف سعيد حزين بعيد قريب").split(" ");
 var freq={},disp={};
 String(text).replace(/[«»"':،.؛؟!()#\-—]/g," ").split(/\s+/).forEach(function(w){
  w=w.trim();if(!/^[ء-ي]{3,9}$/.test(w))return;
  if(/^و/.test(w)&&!/^(وليد|وائل|وسيم|وفاء|وداد|وحيد)$/.test(w))return;
  if(/^ال/.test(w)||COMMON.indexOf(w)>=0||TAIL.indexOf(w)>=0||SK_VERBS.indexOf(w)>=0)return;
  if(/^(ي|ت|ن|أ)[ء-ي]{3,}$/.test(w)&&!/^(يوسف|يونس|يعقوب|تامر|طارق|ناصر|نبيل|نزار|نور|أحمد|أمين|أسامة|أيوب|ياسر|يحيى|نعمان|تميم|ثامر)$/.test(w))return;
  if(/(ت|نا|وا|ن)$/.test(w)&&w.length<=5&&/^(وق|جل|نظ|سم|عر|حا|بد|أخ|وج|تر|حم|وص|دخ|خر|رج|ظن|شع|أح|خا|فر|حز|بك|ضح|قا|عا|جا|ذه|رأ)/.test(w))return;
  if(/^(ي|ت|ن|أ|س|ف|و|ب|ل|ك)/.test(w)&&/(ون|ين|ان|ات|ها|هم|نا|ني|كم|ته|تها)$/.test(w))return;
  freq[w]=(freq[w]||0)+1;disp[w]=w});
 var sents=(typeof splitSentences==="function"?splitSentences(text):[]);
 Object.keys(freq).filter(function(w){return freq[w]>=2})
  .map(function(w){
   var score=freq[w]*2;
   sents.forEach(function(sn){
    if(sn.trim().indexOf(w)===0)score+=3;
    if(new RegExp("(قال|قالت|عاد|عادت|وقفت|وقف|صرخ|صرخت|ضحك|بكى|ابتسم|ساعد|أحب|خاف|خافت|رأى|رأت|وعد|وعدها|أمه|أبوه|أخوه)\\s+[^.]{0,14}"+w).test(sn))score+=2});
   return {w:w,score:score}})
  .sort(function(a,b){return b.score-a.score})
  .slice(0,6).forEach(function(x){if(out.length<7)add(x.w)});
 var en={},m2,re2=/\b([A-Z][a-z]{2,}(?:\s+[A-Z][a-z]{2,})?)\b/g;
 while((m2=re2.exec(text))){if(!/^(The|This|That|When|Where|Chapter|Figure|Table|Section|Introduction|Conclusion)$/.test(m2[1]))
  en[m2[1]]=(en[m2[1]]||0)+1}
 Object.keys(en).filter(function(k){return en[k]>=2}).slice(0,5).forEach(function(k){add(k)});
 if(out.length<2)(terms||[]).slice(0,5).forEach(function(t){add(t)});
 return out.slice(0,7)}
function skPlaces(text){
 var out=[],seen={};
 var known="اليمن صنعاء عدن تعز الحديدة مأرب بغداد دمشق القاهرة مكة المدينة القدس الرياض الدوحة الكويت مسقط المنامة عمّان بيروت طرابلس الجزائر تونس الرباط الخرطوم اسطنبول الأندلس غرناطة قرطبة لندن باريس روما أثينا موسكو واشنطن نيويورك النيل الفرات دجلة الأمازون الدانوب السين الراين الهيمالايا الأطلس زاغروس البحر الأحمر المتوسط الأطلسي الهادئ الهندي الصحراء الكبرى سيناء الحجاز الشام العراق مصر السودان المغرب ليبيا سوريا لبنان الأردن فلسطين تركيا إيران الهند الصين اليابان أوروبا أفريقيا آسيا أمريكا".split(" ");
 /* الأسماء المركبة أولاً حتى لا تتكسر */
 ["البحر الأحمر","الصحراء الكبرى","درب التبانة"].concat(known).forEach(function(p){
  if(p.length>2&&text.indexOf(p)>=0&&!seen[p]){seen[p]=1;out.push(p)}});
 var re=/(مدينة|نهر|جبل|وادي|جزيرة|ميناء|سهل|هضبة|بحر|بحيرة)\s+([ء-ي]{3,})/g,m;
 while((m=re.exec(text))&&out.length<8){var p=m[0].trim(),nm=m[2];
  if(seen[p]||seen[nm]||out.indexOf(nm)>=0)continue;
  if(/^(التي|الذي|هذا|هذه|كبيرة|صغيرة|قديمة|حديثة|أخرى|عام|كانت|صارت)$/.test(nm))continue;
  seen[p]=1;out.push(p)}
 return out.slice(0,8)}
function skQuote(text){
 var m=String(text).match(/[«"]([^«»"\n]{12,110})[»"]/);
 if(m)return m[1].trim();
 var m2=String(text).match(/(?:قال|قالت)[^:،\n]{0,24}[:،]\s*([^\n.]{12,100})/);
 return m2?m2[1].trim():""}

/* التحليل الكامل لقسم واحد */
function skAnalyseScene(s){
 var body=String(s._source||((s.explanation||"")+" "+(s.evidence||"")));
 var title=String(s.title||""),terms=(s._terms||[]).slice();
 if(!terms.length&&s.entities)terms=s.entities.map(function(e){return e.label});
 var nBody=skN(body),nTitle=skN(title),nTerms=skN(terms.join(" "));
 var sentences=(typeof splitSentences==="function"?splitSentences(body):body.split(/[.؛\n]+/))
   .filter(function(x){return x&&x.trim().length>14});
 var quantities=skQuantities(body),years=skYears(body),formulas=skFormulas(body),
     equation=skEquation(body),places=skPlaces(body),quote=skQuote(body);
 var scores={},found={};
 Object.keys(SK_LEX).forEach(function(type){
  var score=0,ents=[];
  SK_LEX[type].forEach(function(row){
   var best=0,inTitle=0;
   row[2].split("|").forEach(function(al){
    var a=skN(al);best=Math.max(best,skOcc(nBody,a));
    if(nTitle.indexOf(a)>=0)inTitle=1});
   if(best||inTitle){
    ents.push({label:row[0],kind:row[1],count:best,inTitle:!!inTitle});
    score+=Math.min(best,5)*2+(inTitle?11:0)+(nTerms.indexOf(skN(row[0]))>=0?4:0)}});
  (SK_KEYS[type]||"").split("|").filter(Boolean).forEach(function(k){
   var a=skN(k);if(nBody.indexOf(a)>=0)score+=9;if(nTitle.indexOf(a)>=0)score+=16});
  scores[type]=score;found[type]=ents});
 ["history","literature","data","math","geometry"].forEach(function(type){
  if(scores[type]==null)scores[type]=0;
  (SK_KEYS[type]||"").split("|").filter(Boolean).forEach(function(k){
   var a=skN(k);scores[type]+=Math.min(skOcc(nBody,a),4)*5+(nTitle.indexOf(a)>=0?16:0)})});
 /* أدلة صلبة من النص نفسه ترجح الكفة */
 if(years.length>=2)scores.history=(scores.history||0)+16+years.length*5;
 if(years.length===1)scores.history=(scores.history||0)+7;
 if(equation)scores.math=(scores.math||0)+26;
 if(formulas.some(function(f){return !f.inferred})){
  scores.reaction=(scores.reaction||0)+10;scores.molecule=(scores.molecule||0)+12}
 if(/→|->|⟶|ينتج عن|يتفاعل مع/.test(body))scores.reaction=(scores.reaction||0)+16;
 if(quote||/(^|\n)\s*[-—]\s/.test(body))scores.literature=(scores.literature||0)+8;
 if(/قال|قالت|همس|صرخ|ابتسم|بكى/.test(body))scores.literature=(scores.literature||0)+
   Math.min(skOcc(nBody,"قال")+skOcc(nBody,"قالت"),6)*3;
 if(quantities.length>=5)scores.data=(scores.data||0)+8;
 if(/```|function\s+\w+\(|for\s*\(|while\s*\(|خوارزمية/.test(body))scores.algorithm=(scores.algorithm||0)+14;
 /* التاريخ والأدب لا يسرقان مشهداً علمياً صريحاً */
 var science=["heart","cell","dna","neuron","lungs","plant","reaction","molecule","atom",
  "circuit","motion","forces","waves","optics","astronomy","volcano","water","cyber","math","geometry"];
 var bestScience=Math.max.apply(null,science.map(function(t){return scores[t]||0}));
 if(bestScience>=26){scores.history=Math.min(scores.history||0,bestScience-4);
  scores.literature=Math.min(scores.literature||0,bestScience-4)}
 var ranked=Object.keys(scores).filter(function(t){return scores[t]>0})
   .sort(function(a,b){return scores[b]-scores[a]});
 var type=ranked[0]&&scores[ranked[0]]>=11?ranked[0]:null;
 if(!type){
  /* لا موضوع متخصص؟ بنية النص نفسه تقرر: مراحل، مقارنة، أسباب، أو خريطة */
  var seq=skOcc(nBody,"اولا")+skOcc(nBody,"ثم ")+skOcc(nBody,"بعد ذلك")+skOcc(nBody,"الخطوه")+
    skOcc(nBody,"المرحله")+skOcc(nBody,"اخيرا")+skOcc(nBody,"first")+skOcc(nBody,"then ");
  var cmp=skOcc(nBody,"بينما")+skOcc(nBody,"في المقابل")+skOcc(nBody,"الفرق بين")+
    skOcc(nBody,"مقارنه")+skOcc(nBody,"اما ")+skOcc(nBody,"whereas")+skOcc(nBody,"difference");
  var cau=skOcc(nBody,"لان")+skOcc(nBody,"لذلك")+skOcc(nBody,"يؤدي الي")+skOcc(nBody,"نتيجه")+
    skOcc(nBody,"بسبب")+skOcc(nBody,"because")+skOcc(nBody,"therefore");
  type=cmp>=3&&cmp>=seq&&cmp>=cau?"comparison":
       seq>=3&&seq>=cau?"process":cau>=3?"causal":"concept"}
 var entities=(found[type]||[]).slice()
   .sort(function(a,b){return (b.inTitle-a.inTitle)||(b.count-a.count)});
 /* إزالة العام حين ورد الخاص: الأذين لا يزاحم الأذين الأيمن */
 entities=entities.filter(function(e){
  return !entities.some(function(o){return o!==e&&o.label.indexOf(e.label)===0&&o.label.length>e.label.length})});
 var people=(type==="literature"||type==="history")?skPeople(body,terms).filter(function(e){return places.indexOf(e.label)<0}):[];
 if(type==="literature")entities=people.concat(entities);
 if(type==="history")entities=people.concat(places.map(function(p){return {label:p,kind:"place",count:1}}));
 if(type==="geography")entities=entities.concat(places.map(function(p){return {label:p,kind:"place",count:1}}));
 if(["concept","process","comparison","causal","data","grammar","algorithm"].indexOf(type)>=0||entities.length<3){
  terms.forEach(function(t){
   if(t&&t.length>2&&!entities.some(function(e){return e.label===t||e.label.indexOf(t)>=0}))
    entities.push({label:skShort(t,30),kind:"concept",count:skOcc(nBody,skN(t))})})}
 entities=entities.slice(0,10);
 /* العلاقات: جملة فيها كيانان وفعل يربطهما */
 var relations=[];
 sentences.forEach(function(sn){
  var n=skN(sn);
  var here=entities.filter(function(e){return n.indexOf(skN(e.label))>=0});
  if(here.length<2)return;
  var verb=SK_VERBS.filter(function(v){return n.indexOf(skN(v))>=0})[0]||"";
  if(!verb&&relations.length>3)return;
  var key=here[0].label+">"+here[1].label;
  if(relations.some(function(r){return r.key===key}))return;
  relations.push({key:key,from:here[0].label,to:here[1].label,verb:verb,sentence:skShort(sn,150)})});
 /* المراحل: جمل الترتيب أولاً، وإلا جمل القسم الأساسية بترتيبها */
 var stepSents=sentences.filter(function(sn){
   return /أولاً|اولا|ثم|بعد ذلك|أخيراً|اخيرا|الخطوة|المرحلة|يبدأ|ينتهي|first|then|finally|step/i.test(sn)});
 if(stepSents.length<3)stepSents=sentences.slice(0,6);
 var steps=stepSents.slice(0,6).map(function(sn,i){
  var n=skN(sn);
  var here=entities.filter(function(e){return n.indexOf(skN(e.label))>=0});
  var verb=SK_VERBS.filter(function(v){return n.indexOf(skN(v))>=0})[0]||"";
  var label=here.length?(verb?verb+" ":"")+here[0].label+(here[1]?" ← "+here[1].label:""):
    skShort(sn.replace(/^[#\-\d.\s]+/,""),38);
  return {label:skShort(label,40),sentence:skShort(sn,170),verb:verb,n:i+1}});
 return {type:type,score:scores[type]||0,ranked:ranked.slice(0,4),title:title,body:body,
  terms:terms,entities:entities,relations:relations.slice(0,8),steps:steps,
  quantities:quantities,years:years,formulas:formulas,equation:equation,places:places,
  people:people,quote:quote,sentences:sentences,seed:skHash(title+"|"+body.slice(0,600)),
  name:SK_NAME[type]||SK_NAME.concept}}


/* منزلقات من طبيعة الموضوع نفسه، لا «سرعة العرض» لكل شيء */
var SK_CTRL={
heart:[["سرعة النبض","Pulse rate","speed"],["قوة تدفق الدم","Blood flow","amount"]],
cell:[["فكّك الخلية","Pull the cell apart","spread"],["حركة السيتوبلازم","Cytoplasm movement","speed"]],
dna:[["افتح الشريط للنسخ","Unzip the strand","progress"],["سرعة الإنزيم","Enzyme speed","speed"]],
neuron:[["قوة الإشارة","Signal strength","strength"],["سرعة انتقالها","Conduction speed","speed"]],
lungs:[["عمق النَّفَس","Breath depth","amplitude"],["سرعة التنفس","Breathing rate","speed"]],
plant:[["شدة ضوء الشمس","Sunlight","strength"],["الماء في التربة","Soil water","amount"]],
ecosystem:[["عدد الفرائس","Prey numbers","amount"],["حيوية الموطن","Habitat vitality","speed"]],
reaction:[["الحرارة","Heat","strength"],["تركيز المواد","Concentration","amount"]],
molecule:[["اهتزاز الذرات","Atomic vibration","amplitude"],["تباعد الروابط","Bond spread","spread"]],
atom:[["طاقة الإلكترونات","Electron energy","speed"],["اتساع الأغلفة","Shell spread","spread"]],
circuit:[["جهد البطارية","Battery voltage","strength"],["المقاومة","Resistance","amount"]],
motion:[["السرعة الابتدائية","Initial speed","speed"],["الجاذبية","Gravity","strength"]],
forces:[["قوة الدفع","Pushing force","strength"],["الاحتكاك","Friction","amount"]],
pendulum:[["طول الخيط","String length","distance"],["زاوية الإطلاق","Release angle","amplitude"]],
waves:[["التردد","Frequency","speed"],["السعة","Amplitude","amplitude"]],
optics:[["بعد الجسم عن العدسة","Object distance","distance"],["قوة العدسة","Lens power","strength"]],
astronomy:[["سرعة مرور الزمن","Speed of time","speed"],["بعد المدارات","Orbit distance","distance"]],
volcano:[["ضغط الصهارة","Magma pressure","strength"],["كمية الرماد","Ash fall","amount"]],
water:[["حرارة الشمس","Sun's heat","strength"],["كمية المطر","Rainfall","amount"]],
geography:[["منسوب الماء","Water level","amount"],["ارتفاع الشمس","Sun height","progress"]],
history:[["امشِ في الزمن","Walk through time","progress"],["قرّب الخريطة","Map detail","spread"]],
literature:[["توتر الأحداث","Tension","strength"],["إضاءة المسرح","Stage light","amount"]],
math:[["حرّك النقطة على المنحنى","Move the point","progress"],["ميل المماس","Tangent","strength"]],
geometry:[["حجم الشكل","Shape size","size"],["الزاوية","Angle","amplitude"]],
data:[["أبرز القيم","Highlight values","progress"],["اتساع المقياس","Scale","spread"]],
cyber:[["شدة الهجوم","Attack intensity","amount"],["قوة الحماية","Defence strength","strength"]],
algorithm:[["سرعة التنفيذ","Running speed","speed"],["حجم المدخلات","Input size","amount"]],
grammar:[["تفكيك الجملة","Split the sentence","spread"],["إبراز الوظائف","Highlight jobs","progress"]],
process:[["تقدم المراحل","Stage progress","progress"],["سرعة الانتقال","Handover speed","speed"]],
comparison:[["رجّح كفة","Tip the balance","progress"],["إبراز الفروق","Highlight differences","strength"]],
causal:[["قوة السبب الأول","First cause","strength"],["سرعة تتابع النتائج","Chain speed","speed"]],
concept:[["تباعد المفاهيم","Concept spread","spread"],["سريان العلاقات","Relation flow","speed"]]};
var SK_RESULT={heart:"مؤشر ضخ الدم في النموذج",cell:"نشاط الخلية في النموذج",
dna:"نسبة الشريط المنسوخ",neuron:"قوة الإشارة الواصلة",lungs:"كمية الأكسجين المتبادل",
plant:"معدل صنع الغذاء",ecosystem:"توازن الموطن",reaction:"سرعة التفاعل النسبية",
molecule:"طاقة اهتزاز الجزيء",atom:"طاقة الإلكترونات",circuit:"شدة التيار النسبية",
motion:"المدى الذي يبلغه الجسم",forces:"محصلة الحركة",pendulum:"زمن الدورة النسبي",
waves:"طاقة الموجة",optics:"وضوح الصورة",astronomy:"الزمن المار في المشهد",
volcano:"شدة الثوران",water:"كمية الماء في الدورة",geography:"منسوب المشهد",
history:"الموضع في الخط الزمني",literature:"توتر المشهد",math:"قيمة الدالة عند النقطة",
geometry:"مقياس الشكل",data:"القيمة المبرزة",cyber:"هجمات صدّتها الحماية",
algorithm:"خطوات منجزة",grammar:"وضوح البنية",process:"تقدم المراحل",
comparison:"ميل الكفة",causal:"قوة النتيجة الأخيرة",concept:"ترابط المفاهيم"};
var SK_WATCH={
heart:"الدم الفقير بالأكسجين يدخل أزرق من جهة، ويخرج أحمر مشبعاً من الشريان الأورطي، وخط التخطيط تحت القلب يتبع نبضته.",
cell:"العضيات المسمّاة هي ما ذكره قسمك فقط، والمنزلق الأول يفككها عن بعضها لترى حدود كل واحدة.",
dna:"المنزلق الأول يفتح الشريط كما يفتحه الإنزيم، والقواعد تتزاوج بألوانها: كل قاعدة لا تقبل إلا شريكتها.",
neuron:"النبضة المضيئة تقفز بين قطع المايلين حتى تصل النهاية، فتنطلق الحويصلات عبر الشق.",
lungs:"الحجاب الحاجز ينزل فتمتلئ الرئتان، وفي العدسة المكبرة ترى الحويصلة تسلّم الأكسجين وتأخذ ثاني أكسيد الكربون.",
plant:"الماء يصعد من الجذور في الساق، وضوء الشمس يقع على الورقة، والأكسجين يخرج فقاعات من الثغور.",
ecosystem:"الأسهم تمشي من المأكول إلى الآكل، كما رتبها نصك، لا كما تخيلناها.",
reaction:"الفقاعات واللهب ولون المحلول تتغير مع الحرارة والتركيز، والجزيئات فوق الدوارق هي صيغ نصك.",
molecule:"الذرات بألوانها المعروفة ورموزها، والروابط قضبان بينها، والحرارة تجعل الجزيء يهتز أكثر.",
atom:"البروتونات والنيوترونات محشورة في النواة، والإلكترونات تدور في أغلفة مائلة حولها.",
circuit:"الإلكترونات تسري في النحاس، والمصباح يشتد مع الجهد ويخفت حين ترفع المقاومة.",
motion:"المسار المنقط هو ما يرسمه الجسم فعلاً، وسهما السرعة والجاذبية يفسران لماذا ينحني.",
forces:"كل سهم بطول قوته: ارفع الدفع فيتحرك الجسم، وارفع الاحتكاك فيقاوم ويتوقف.",
pendulum:"عمودا الطاقة يتبادلان ومجموعهما ثابت، وطول الخيط وحده يغير زمن الدورة.",
waves:"القوس فوق القمتين هو الطول الموجي، والسهم العمودي هو السعة، وكلاهما يتحرك بمنزلقه.",
optics:"الأشعة الثلاثة تنكسر في العدسة وتلتقي في نقطة واحدة، وهناك تتكون الصورة مقلوبة.",
astronomy:"الأجرام المرسومة هي ما ذكره قسمك، وكل كوكب بلونه وحلقاته إن كانت له.",
volcano:"المقطع يكشف غرفة الصهارة والمدخنة، والضغط يقرر ارتفاع عمود الرماد وسرعة الحمم.",
water:"الشمس تبخّر، والسحب تتكاثف فوق الجبل، والمطر يعود نهراً ومياهاً جوفية.",
geography:"التضاريس والأماكن المسمّاة من نصك، وخطوط الكنتور ترتفع مع الجبل.",
history:"السنوات على الخط هي سنوات نصك بترتيبها، وكل بطاقة حدثها من جملته هو.",
literature:"الشخصيات على الخشبة هي أسماء نصك، والخيوط بينها أفعال جملك أنت.",
math:"المنحنى مرسوم من معادلة النص نفسها، والنقطة تمشي عليه بإحداثياتها الحية.",
geometry:"الشكل هو شكل درسك، وقياساته المكتوبة عليه من أرقام النص.",
data:"الأعمدة بأرقام النص كما وردت، بلا رقم واحد من عندي.",
cyber:"الحزم الحمراء هجوم والخضراء مرور سليم، وارفع الحماية لترى أين تقف الحمراء.",
algorithm:"البيانات تمشي في الخطوات بترتيب النص، والحلقة تعيدها ما دام الشرط قائماً.",
grammar:"الكلمات تنفصل إلى وظائفها، وكل وظيفة بلونها واسمها من درسك.",
process:"المحطات بترتيب مراحل النص، وكل محطة جملتها تحتها.",
comparison:"الطرفان وجهاً لوجه، وما يخص كل واحد تحت اسمه من النص.",
causal:"القطع تسقط بترتيب الأسباب والنتائج كما كتبها نصك.",
concept:"المفاهيم والخيوط والأفعال كلها من جمل هذا القسم، لا شبكة جاهزة."};

function skEnrichScene(s){
 try{
  var m=skAnalyseScene(s);s._m=m;s.visual=m.type;
  var ctrl=SK_CTRL[m.type]||SK_CTRL.concept;
  s.controls=ctrl.map(function(c,i){
   return {id:"ab"[i],label:L(c[0],c[1]),unit:L("نسبي","relative"),
    min:1,max:10,step:.5,value:5,effect:c[2],visualDirection:1}});
  s.result={label:lang==="en"?"Scene index":(SK_RESULT[m.type]||"مؤشر المشهد"),
   unit:L("نسبي","relative"),base:100,decimals:0,
   factors:[{control:"a",exponent:1,reference:5},{control:"b",exponent:.5,reference:5}]};
  if(m.entities.length)s.entities=m.entities.slice(0,8).map(function(e,i){
   return {label:e.label,role:i?"actor":"center",
    color:LL_COLOR_ORDER[i%LL_COLOR_ORDER.length],size:3,kind:e.kind}});
  s.watch=SK_WATCH[m.type]||"";
  var names=m.entities.slice(0,3).map(function(e){return e.label});
  s.experiment=L("حرّك «","Move “")+s.controls[0].label+
   L("» وحده وانظر ماذا يحدث","” alone and watch what happens")+
   (names.length?L(" لـ"," to ")+names.join(L(" و"," and ")):"")+
   L("، ثم أعده وجرّب «",". Then put it back and try “")+s.controls[1].label+
   L("». بعدها اقرأ جملة نصك تحت المشهد واربطها بما رأيت.","”. Then read your text's own sentence under the scene and tie it to what you saw.");
  var bits=[];
  if(m.quantities.length)bits.push(L("أرقامه من النص: ","Numbers from the text: ")+
    m.quantities.slice(0,4).map(function(q){return q.raw}).join(" · "));
  if(m.formulas.length&&["reaction","molecule","plant","cell"].indexOf(m.type)>=0)
    bits.push(L("صيغه: ","Formulas: ")+m.formulas.slice(0,4).map(function(f){return f.formula}).join(" · "));
  if(m.years.length)bits.push(L("سنواته: ","Years: ")+m.years.slice(0,6).map(function(y){return y.year}).join(" · "));
  s.scaleNote=L("رسمت هذا المشهد من محتوى هذا القسم نفسه: ","I drew this scene from this section's own content: ")+
   (names.length?names.join(L("، ",", ")):"")+(bits.length?". "+bits.join(". "):"")+
   L(". المنزلقات تغيّر نموذج العرض لترى العلاقة، ولا تدّعي قياساً مخبرياً.",". The sliders change the visual model so you can see the relationship; they do not claim a laboratory measurement.");
 }catch(e){/* مشهد قديم خير من شاشة فارغة */}
 return s}
var skLocalPlanBase=llLocalPlan;
llLocalPlan=function(A,title){var p=skLocalPlanBase(A,title);
 p.scenes.forEach(skEnrichScene);return p};
var skValidateBase=llValidatePlan;
llValidatePlan=function(p,A,title){var plan=skValidateBase(p,A,title);
 if(plan)plan.scenes.forEach(function(s){
  if(!s._source)s._source=[s.title,s.explanation,s.evidence,
    (s.entities||[]).map(function(e){return e.label}).join(" ")].join("\n");
  skEnrichScene(s)});
 return plan};
llVisualName=function(v){var n=SK_NAME[v];
 if(n)return L(n[0],n[1]);
 return {orbit:L("مدارات","Orbits"),particles:L("جسيمات","Particles"),wave:L("موجات","Waves"),
  flow:L("تدفق","Flow"),cycle:L("دورة","Cycle"),network:L("علاقات","Relations"),
  structure:L("بنية","Structure"),forces:L("قوى","Forces")}[v]||v};
llSetCamera=function(){LL.rotX=0;LL.rotY=0;LL.zoom=1};


/* ---------- أدوات رسم المشاهد المخصصة ----------
   مساحة افتراضية 760×540 تُصغَّر للهاتف وتُكبَّر للشاشة، والسحب
   يحرّك طبقات العمق (parallax) والتكبير يقرّب المشهد كله. */
var SKW=760,SKH=540,SKT=0,SKP=null,SKM=null;
function C(){return LL.ctx}
function skPar(depth){return {x:Math.sin(LL.rotY)*26*(depth||1),
 y:Math.sin(LL.rotX)*16*(depth||1)}}
function skSky(stops){var c=C(),g=c.createLinearGradient(0,-60,0,SKH+60);
 stops.forEach(function(s){g.addColorStop(s[0],s[1])});
 c.fillStyle=g;c.fillRect(-220,-120,SKW+440,SKH+240)}
function skVignette(a){var c=C();
 var g=c.createRadialGradient(SKW/2,SKH/2,190,SKW/2,SKH/2,560);
 g.addColorStop(0,"rgba(0,0,0,0)");g.addColorStop(1,"rgba(0,0,0,"+(a==null?.42:a)+")");
 c.fillStyle=g;c.fillRect(-220,-120,SKW+440,SKH+240)}
function skRR(x,y,w,h,r,fill,stroke,lw){var c=C();c.beginPath();
 if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);
 if(fill){c.fillStyle=fill;c.fill()}
 if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||1.4;c.stroke()}}
function skEllipse(x,y,rx,ry,fill,stroke,rot){var c=C();c.beginPath();
 c.ellipse(x,y,Math.max(.5,rx),Math.max(.5,ry),rot||0,0,6.284);
 if(fill){c.fillStyle=fill;c.fill()}
 if(stroke){c.strokeStyle=stroke;c.lineWidth=1.4;c.stroke()}}
function skCircle(x,y,r,fill,stroke){skEllipse(x,y,r,r,fill,stroke)}
function skLine(x1,y1,x2,y2,style,w,dash){var c=C();c.save();
 c.strokeStyle=style;c.lineWidth=w||2;c.lineCap="round";
 if(dash)c.setLineDash(dash);
 c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.restore()}
function skCurve(pts,style,w,fill,close){var c=C();c.save();c.beginPath();
 c.moveTo(pts[0][0],pts[0][1]);
 for(var i=1;i<pts.length-1;i++){
  var mx=(pts[i][0]+pts[i+1][0])/2,my=(pts[i][1]+pts[i+1][1])/2;
  c.quadraticCurveTo(pts[i][0],pts[i][1],mx,my)}
 c.lineTo(pts[pts.length-1][0],pts[pts.length-1][1]);
 if(close)c.closePath();
 if(fill){c.fillStyle=fill;c.fill()}
 if(style){c.strokeStyle=style;c.lineWidth=w||2;c.lineJoin="round";c.lineCap="round";c.stroke()}
 c.restore()}
function skPoly(pts,fill,stroke,w){var c=C();c.beginPath();
 pts.forEach(function(p,i){if(i)c.lineTo(p[0],p[1]);else c.moveTo(p[0],p[1])});
 c.closePath();if(fill){c.fillStyle=fill;c.fill()}
 if(stroke){c.strokeStyle=stroke;c.lineWidth=w||1.6;c.lineJoin="round";c.stroke()}}
function skArrow(x1,y1,x2,y2,color,w,bend){var c=C();w=w||3;
 var mx=(x1+x2)/2,my=(y1+y2)/2;
 if(bend){var dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1;
  mx+=-dy/l*bend;my+=dx/l*bend}
 c.save();c.strokeStyle=color;c.lineWidth=w;c.lineCap="round";
 c.beginPath();c.moveTo(x1,y1);
 if(bend)c.quadraticCurveTo(mx,my,x2,y2);else c.lineTo(x2,y2);
 c.stroke();
 var ang=Math.atan2(y2-(bend?my:y1),x2-(bend?mx:x1)),n=9+w*2.6;
 c.fillStyle=color;c.beginPath();c.moveTo(x2,y2);
 c.lineTo(x2-n*Math.cos(ang-.42),y2-n*Math.sin(ang-.42));
 c.lineTo(x2-n*Math.cos(ang+.42),y2-n*Math.sin(ang+.42));
 c.closePath();c.fill();c.restore()}
function skFont(size,weight){C().font=(weight||700)+" "+size+"px system-ui, Tahoma, sans-serif"}
function skText(t,x,y,size,color,align,weight){var c=C();c.save();
 skFont(size||15,weight);c.textAlign=align||"center";c.textBaseline="middle";
 c.fillStyle=color||"#eafff8";c.fillText(String(t),x,y);c.restore()}
/* نص ملفوف داخل بطاقة، بسطرين أو ثلاثة */
function skWrap(t,x,y,w,size,color,maxLines,lh){var c=C();c.save();
 skFont(size||14,600);c.textAlign="center";c.textBaseline="middle";
 c.fillStyle=color||"#23303a";
 var words=String(t||"").split(/\s+/),lines=[],cur="";
 words.forEach(function(word){
  var test=cur?cur+" "+word:word;
  if(c.measureText(test).width>w&&cur){lines.push(cur);cur=word}else cur=test});
 if(cur)lines.push(cur);
 lines=lines.slice(0,maxLines||3);
 if(lines.length===(maxLines||3)&&words.join(" ").length>lines.join(" ").length)
  lines[lines.length-1]=lines[lines.length-1].replace(/\s+\S+$/,"")+"…";
 lines.forEach(function(l,i){c.fillText(l,x,y+(i-(lines.length-1)/2)*(lh||(size*1.45)))});
 c.restore();return lines.length}
/* تسمية بحبة داكنة وخط قائد إلى العنصر */
function skTag(label,x,y,tx,ty,color){
 if(!LL.labels||!label)return;var c=C();
 label=skShort(label,30);
 if(tx!=null){c.save();c.strokeStyle="rgba(255,255,255,.62)";c.lineWidth=1.3;
  c.setLineDash([3,4]);c.beginPath();c.moveTo(tx,ty);c.lineTo(x,y);c.stroke();
  c.setLineDash([]);c.fillStyle=color||"#ffd98a";
  c.beginPath();c.arc(tx,ty,3.4,0,6.284);c.fill();c.restore()}
 c.save();skFont(14.5,800);
 if(/^[\(\d\-]|=/.test(label))c.direction="ltr";
 var w=c.measureText(label).width+22;
 x=clamp(x,w/2+6,SKW-w/2-6);y=clamp(y,18,SKH-16);
 c.shadowColor="rgba(0,0,0,.35)";c.shadowBlur=8;c.shadowOffsetY=2;
 skRR(x-w/2,y-14,w,28,14,"rgba(6,20,26,.88)",color||"rgba(255,217,138,.75)",1.3);
 c.shadowBlur=0;c.textAlign="center";c.textBaseline="middle";
 c.fillStyle="#f2fbf7";c.fillText(label,x,y+1);c.restore()}
function skShadow(x,y,rx,ry,a){var c=C();
 var g=c.createRadialGradient(x,y,2,x,y,rx);
 g.addColorStop(0,"rgba(0,0,0,"+(a==null?.42:a)+")");g.addColorStop(1,"rgba(0,0,0,0)");
 c.save();c.translate(x,y);c.scale(1,(ry||rx*.22)/rx);c.translate(-x,-y);
 c.fillStyle=g;c.beginPath();c.arc(x,y,rx,0,6.284);c.fill();c.restore()}
function skSphere2(x,y,r,color,alpha){
 if(typeof skSphere==="function")return skSphere(C(),x,y,r,color,alpha);
 skCircle(x,y,r,color)}
function skGlow2(x,y,r,color,a){var c=C();
 var g=c.createRadialGradient(x,y,1,x,y,r);
 g.addColorStop(0,color);g.addColorStop(1,"rgba(0,0,0,0)");
 c.save();c.globalAlpha=a==null?.8:a;c.fillStyle=g;
 c.beginPath();c.arc(x,y,r,0,6.284);c.fill();c.restore()}
function skGrain(x,y,w,h,n,seed,color,a,sz){var c=C(),R=skRnd(seed||7);c.save();
 c.fillStyle=color||"#ffffff";
 for(var i=0;i<n;i++){c.globalAlpha=(a==null?.16:a)*(.35+R()*.65);
  c.beginPath();c.arc(x+R()*w,y+R()*h,(sz||2.2)*(.4+R()),0,6.284);c.fill()}
 c.restore()}
function skTube(pts,r,color,hi){ /* أنبوب بلمعة: وعاء دموي، سلك، خرطوم */
 skCurve(pts,"rgba(0,0,0,.30)",r*2+5);
 skCurve(pts,color,r*2);
 var off=pts.map(function(p){return [p[0]-r*.34,p[1]-r*.34]});
 skCurve(off,hi||"rgba(255,255,255,.42)",Math.max(1.6,r*.55))}
function skSun(x,y,r,t,rays){var c=C();
 skGlow2(x,y,r*3.4,"rgba(255,190,70,.85)",.9);
 if(rays!==false){c.save();c.strokeStyle="rgba(255,205,100,.55)";
  c.lineWidth=3;c.lineCap="round";
  for(var i=0;i<14;i++){var a=i/14*6.284+t*.06,l=r*(1.35+((i%3)*.16)+Math.sin(t*1.6+i)*.07);
   c.beginPath();c.moveTo(x+Math.cos(a)*r*1.14,y+Math.sin(a)*r*1.14);
   c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}
  c.restore()}
 var g=c.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);
 g.addColorStop(0,"#fff3c4");g.addColorStop(.55,"#ffce54");g.addColorStop(1,"#f08a1d");
 skCircle(x,y,r,g);
 skGrain(x-r,y-r,r*2,r*2,26,31,"#d96f10",.22,3)}
function skCloud(x,y,s,dark,seed){var c=C(),R=skRnd(seed||5);
 var base=dark?"#5d6d7d":"#ffffff",sh=dark?"#42505f":"#c9d8e4";
 c.save();c.shadowColor="rgba(20,40,60,.25)";c.shadowBlur=14;c.shadowOffsetY=6;
 [[0,0,46],[-42,8,34],[42,8,36],[-16,-16,36],[20,-13,32],[0,14,42]].forEach(function(p,i){
  var g=c.createRadialGradient(x+p[0]*s-8*s,y+p[1]*s-10*s,4,x+p[0]*s,y+p[1]*s,p[2]*s);
  g.addColorStop(0,base);g.addColorStop(1,sh);
  skCircle(x+p[0]*s,y+p[1]*s,p[2]*s,g)});
 c.restore();
 for(var i=0;i<10;i++)skEllipse(x+(R()-.5)*110*s,y+(R()-.3)*34*s,16*s,6*s,
   dark?"rgba(40,52,66,.25)":"rgba(180,200,218,.35)")}
function skMountain(x,y,w,h,c1,c2,snow,seed){var R=skRnd(seed||9),c=C();
 var peak=[x+w*(.38+R()*.2),y-h];
 var left=[[x,y]],right=[];
 for(var i=1;i<5;i++){var u=i/5;
  left.push([x+(peak[0]-x)*u+(R()-.5)*16,y-h*u+(R()-.5)*14]);
  right.push([peak[0]+(x+w-peak[0])*u+(R()-.5)*16,peak[1]+h*u+(R()-.5)*14])}
 skPoly(left.concat([peak,[peak[0]+8,y]]),c1);
 skPoly([peak].concat(right,[[x+w,y],[peak[0]+8,y]]),c2);
 c.save();c.strokeStyle="rgba(0,0,0,.18)";c.lineWidth=2;
 for(var j=0;j<9;j++){var sx=peak[0]+(R()-.5)*30,sy=peak[1]+14+R()*40;
  c.beginPath();c.moveTo(sx,sy);
  c.lineTo(sx+(R()-.5)*90,sy+h*(.3+R()*.5));c.stroke()}
 c.restore();
 if(snow){var sn=[[peak[0],peak[1]]];
  for(var k=0;k<=6;k++){var u2=k/6;
   sn.push([peak[0]-w*.17+u2*w*.34,peak[1]+h*.2+((k%2)?13:-3)])}
  skPoly(sn,"#f4faff","rgba(170,200,225,.7)",1.2)}
 return peak}
function skTree(x,y,s,hue,seed){var R=skRnd(seed||3),c=C();
 skShadow(x,y+4,34*s,8*s,.3);
 skPoly([[x-5*s,y],[x+5*s,y],[x+2.6*s,y-58*s],[x-2.6*s,y-58*s]],"#5a4030");
 skLine(x,y-44*s,x-24*s,y-74*s,"#5a4030",4.5*s);
 skLine(x,y-50*s,x+26*s,y-82*s,"#5a4030",4*s);
 var greens=hue||["#1f5c39","#2c7a47","#3d9a58","#62b96f"];
 for(var i=0;i<26;i++){var a=R()*6.284,d=R()*44*s;
  var cx=x+Math.cos(a)*d,cy=y-96*s+Math.sin(a)*d*.78,r=(15+R()*17)*s;
  var g=c.createRadialGradient(cx-r*.3,cy-r*.3,2,cx,cy,r);
  g.addColorStop(0,greens[2+(i%2)]);g.addColorStop(1,greens[i%2]);
  skCircle(cx,cy,r,g)}
 skGrain(x-52*s,y-145*s,104*s,95*s,34,seed*7+1,"#bfe8a8",.2,2.4)}
function skBench(y,wood){var c=C();
 var g=c.createLinearGradient(0,y,0,SKH+60);
 if(wood){g.addColorStop(0,"#8a5a34");g.addColorStop(.12,"#6e4426");g.addColorStop(1,"#3a2413")}
 else{g.addColorStop(0,"#3d5563");g.addColorStop(.1,"#2b3f4a");g.addColorStop(1,"#14222a")}
 c.fillStyle=g;c.fillRect(-220,y,SKW+440,SKH-y+120);
 c.save();c.strokeStyle=wood?"rgba(50,30,12,.5)":"rgba(170,220,235,.28)";c.lineWidth=2;
 c.beginPath();c.moveTo(-220,y);c.lineTo(SKW+220,y);c.stroke();
 if(wood)for(var i=0;i<26;i++){var yy=y+10+i*7+((i*37)%5);
  c.strokeStyle="rgba(60,36,16,"+(.14+(i%4)*.05)+")";c.lineWidth=1.4;
  c.beginPath();c.moveTo(-100,yy);
  c.bezierCurveTo(180,yy+5,470,yy-5,860,yy+3);c.stroke()}
 c.restore()}
function skFlask(x,y,s,liquid,level,bubbles,t,seed,label){
 var c=C(),R=skRnd(seed||11);
 skShadow(x,y+8,86*s,13*s,.45);
 var body=function(){c.beginPath();
  c.moveTo(x-17*s,y-196*s);c.lineTo(x-17*s,y-140*s);
  c.lineTo(x-82*s,y-14*s);
  c.quadraticCurveTo(x-88*s,y,x-68*s,y);
  c.lineTo(x+68*s,y);
  c.quadraticCurveTo(x+88*s,y,x+82*s,y-14*s);
  c.lineTo(x+17*s,y-140*s);c.lineTo(x+17*s,y-196*s);c.closePath()};
 c.save();body();c.clip();
 c.fillStyle="rgba(190,228,240,.14)";c.fillRect(x-95*s,y-205*s,190*s,212*s);
 var ly=y-level*104*s;
 var g=c.createLinearGradient(0,ly,0,y);
 g.addColorStop(0,liquid[0]);g.addColorStop(1,liquid[1]);
 c.fillStyle=g;c.beginPath();c.moveTo(x-95*s,ly+Math.sin(t*2.4+seed)*3*s);
 for(var i=0;i<=10;i++){var px=x-95*s+i*19*s;
  c.lineTo(px,ly+Math.sin(t*2.4+i*1.1+seed)*3.4*s)}
 c.lineTo(x+95*s,y+6);c.lineTo(x-95*s,y+6);c.closePath();c.fill();
 skEllipse(x,ly,72*s,7*s,"rgba(255,255,255,.30)");
 for(var b=0;b<bubbles;b++){
  var u=((t*(.14+R()*.2)+R())%1),bx=x+(R()-.5)*118*s*(1-u*.35);
  var by=y-6*s-u*(y-ly-8*s),br=(2.4+R()*5+u*3)*s;
  c.save();c.globalAlpha=.35+u*.5;
  c.strokeStyle="rgba(255,255,255,.9)";c.lineWidth=1.3;
  c.beginPath();c.arc(bx,by,br,0,6.284);c.stroke();
  c.fillStyle="rgba(255,255,255,.85)";
  c.beginPath();c.arc(bx-br*.34,by-br*.34,br*.24,0,6.284);c.fill();c.restore()}
 var sheen=c.createLinearGradient(x-80*s,0,x+80*s,0);
 sheen.addColorStop(0,"rgba(255,255,255,.34)");sheen.addColorStop(.22,"rgba(255,255,255,.05)");
 sheen.addColorStop(.78,"rgba(255,255,255,0)");sheen.addColorStop(1,"rgba(255,255,255,.20)");
 c.fillStyle=sheen;c.fillRect(x-95*s,y-205*s,190*s,212*s);
 c.restore();
 c.save();body();c.strokeStyle="rgba(214,244,252,.92)";c.lineWidth=3.2*s;c.stroke();
 c.strokeStyle="rgba(214,244,252,.75)";c.lineWidth=4.5*s;
 c.beginPath();c.moveTo(x-22*s,y-198*s);c.lineTo(x+22*s,y-198*s);c.stroke();
 c.strokeStyle="rgba(255,255,255,.5)";c.lineWidth=1.4;
 for(var k=0;k<5;k++){var ty=y-(24+k*22)*s,tw=(k%2?12:19)*s;
  c.beginPath();c.moveTo(x+34*s,ty);c.lineTo(x+34*s+tw,ty);c.stroke()}
 c.restore();
 if(label)skTag(label,x,y+30*s)}
function skFlame(x,y,s,t,heat){var c=C();
 skGlow2(x,y-40*s,110*s,"rgba(255,140,40,.8)",.35+heat*.5);
 for(var i=0;i<3;i++){
  var w=(34-i*8)*s*(.8+heat*.45),h=(96-i*22)*s*(.7+heat*.7);
  var sway=Math.sin(t*7+i*1.7)*7*s;
  var g=c.createLinearGradient(0,y,0,y-h);
  var cols=[["rgba(230,80,20,.92)","rgba(255,150,30,.75)"],
            ["rgba(255,150,30,.95)","rgba(255,205,80,.85)"],
            ["rgba(255,220,130,.98)","rgba(255,248,210,.95)"]][i];
  g.addColorStop(0,cols[0]);g.addColorStop(1,cols[1]);
  c.save();c.fillStyle=g;c.beginPath();
  c.moveTo(x-w,y);
  c.bezierCurveTo(x-w,y-h*.45,x-w*.3+sway,y-h*.7,x+sway,y-h);
  c.bezierCurveTo(x+w*.34+sway,y-h*.66,x+w,y-h*.4,x+w,y);
  c.closePath();c.fill();c.restore()}
 skEllipse(x,y+2,30*s,7*s,"rgba(90,180,255,.75)")}
function skCard(x,y,w,h,title,body,accent,icon){
 var c=C();c.save();
 c.shadowColor="rgba(0,0,0,.38)";c.shadowBlur=16;c.shadowOffsetY=6;
 var g=c.createLinearGradient(0,y-h/2,0,y+h/2);
 g.addColorStop(0,"#fffdf7");g.addColorStop(1,"#efe6d4");
 skRR(x-w/2,y-h/2,w,h,15,g,"rgba(90,70,45,.35)",1.4);
 c.restore();
 skRR(x-w/2,y-h/2,w,9,5,accent||"#0e7c6b");
 if(icon)skText(icon,x,y-h/2+30,24,"#23303a");
 skWrap(title,x,y-h/2+(icon?58:34),w-22,16.5,"#17282e",2,21);
 if(body)skWrap(body,x,y+h/2-34,w-24,12.5,"#5a6a70",3,17)}
function skBook(x,y,w,h,seed){var c=C(),R=skRnd(seed||4);
 skShadow(x,y+h/2+14,w*.58,20,.5);
 skRR(x-w/2-10,y-h/2-6,w+20,h+18,10,"#5c2f22","#3c1d13",2);
 [-1,1].forEach(function(s){
  var g=c.createLinearGradient(x,0,x+s*w/2,0);
  g.addColorStop(0,"#d9cdb2");g.addColorStop(.18,"#f7efdc");g.addColorStop(1,"#efe3cb");
  c.save();c.fillStyle=g;c.beginPath();
  c.moveTo(x,y-h/2+12);
  c.quadraticCurveTo(x+s*w*.26,y-h/2-4,x+s*w/2,y-h/2+8);
  c.lineTo(x+s*w/2,y+h/2-6);
  c.quadraticCurveTo(x+s*w*.26,y+h/2+8,x,y+h/2-2);
  c.closePath();c.fill();
  c.strokeStyle="rgba(140,115,80,.5)";c.lineWidth=1.2;c.stroke();c.restore();
  c.save();c.strokeStyle="rgba(90,80,65,.42)";c.lineWidth=2.4;c.lineCap="round";
  for(var i=0;i<11;i++){var ly=y-h/2+42+i*(h-76)/10;
   var a=x+s*26,b=x+s*(w/2-30-R()*46);
   c.beginPath();c.moveTo(a,ly);c.lineTo(b,ly+((i%3)-1)*2);c.stroke()}
  c.restore()});
 skLine(x,y-h/2+8,x,y+h/2,"rgba(110,90,65,.65)",3)}
function skPerson(x,y,s,coat,skin,style,seed){
 var c=C(),R=skRnd(seed||6);
 skShadow(x,y+6,42*s,9*s,.45);
 /* عباءة أو ثوب بظلال، لا عصا بخطوط */
 var g=c.createLinearGradient(x-40*s,y-190*s,x+42*s,y);
 g.addColorStop(0,coat[0]);g.addColorStop(.55,coat[1]);g.addColorStop(1,coat[2]);
 c.save();c.fillStyle=g;c.beginPath();
 c.moveTo(x-15*s,y-176*s);
 c.bezierCurveTo(x-46*s,y-160*s,x-40*s,y-70*s,x-47*s,y);
 c.quadraticCurveTo(x,y+10*s,x+47*s,y);
 c.bezierCurveTo(x+40*s,y-70*s,x+46*s,y-160*s,x+15*s,y-176*s);
 c.quadraticCurveTo(x,y-188*s,x-15*s,y-176*s);
 c.closePath();c.fill();
 c.strokeStyle="rgba(0,0,0,.22)";c.lineWidth=2;
 for(var i=-2;i<=2;i++){c.beginPath();
  c.moveTo(x+i*9*s,y-168*s);
  c.bezierCurveTo(x+i*15*s,y-110*s,x+i*11*s,y-50*s,x+i*17*s,y-4*s);c.stroke()}
 c.restore();
 skPoly([[x-17*s,y-178*s],[x+17*s,y-178*s],[x,y-128*s]],"rgba(250,244,230,.92)");
 skLine(x-34*s,y-96*s,x+34*s,y-96*s,"rgba(230,190,110,.9)",7*s);
 /* ذراعان */
 [-1,1].forEach(function(d){
  var raise=style==="gesture"&&d>0;
  skTube([[x+d*20*s,y-166*s],[x+d*44*s,y-(raise?150:118)*s],
    [x+d*(raise?58:38)*s,y-(raise?196:84)*s]],10.5*s,coat[1],"rgba(255,255,255,.18)");
  skCircle(x+d*(raise?60:38)*s,y-(raise?202:80)*s,9*s,skin)});
 /* رأس بملامح خفيفة وشعر أو عمامة أو تاج */
 var hy=y-204*s;
 var hg=c.createRadialGradient(x-7*s,hy-8*s,3,x,hy,27*s);
 hg.addColorStop(0,"#f2c9a4");hg.addColorStop(1,skin);
 skEllipse(x,hy,21*s,25*s,hg);
 if(style==="crown"){
  skPoly([[x-23*s,hy-14*s],[x-23*s,hy-38*s],[x-11*s,hy-22*s],[x,hy-46*s],
   [x+11*s,hy-22*s],[x+23*s,hy-38*s],[x+23*s,hy-14*s]],"#e9b84a","#a97a18",2);
  [-13,0,13].forEach(function(o,i){skCircle(x+o*s,hy-19*s,4.4*s,["#c23b4e","#2e7fc2","#2f9a6a"][i])});
  skCurve([[x-20*s,hy+4*s],[x-14*s,hy+34*s],[x,hy+40*s],[x+14*s,hy+34*s],[x+20*s,hy+4*s]],
   null,0,"#4a4038",true);
 }else if(style==="turban"){
  skEllipse(x,hy-17*s,27*s,18*s,"#f0e6d2","rgba(160,140,110,.7)");
  skEllipse(x+4*s,hy-30*s,19*s,12*s,"#e2d4ba");
  c.save();c.strokeStyle="rgba(150,130,100,.55)";c.lineWidth=2;
  [-8,-18,-28].forEach(function(o){c.beginPath();
   c.ellipse(x,hy+o*s,25*s,9*s,-.12,3.4,6);c.stroke()});
  c.restore();skCircle(x,hy-20*s,5.5*s,"#2e8f7a");
  skCurve([[x-17*s,hy+8*s],[x-11*s,hy+36*s],[x,hy+42*s],[x+11*s,hy+36*s],[x+17*s,hy+8*s]],
   null,0,"#6b6259",true);
 }else if(style==="woman"){
  c.save();c.fillStyle="#2c1d16";c.beginPath();
  c.moveTo(x-24*s,hy+58*s);
  c.bezierCurveTo(x-34*s,hy-6*s,x-20*s,hy-34*s,x,hy-34*s);
  c.bezierCurveTo(x+20*s,hy-34*s,x+34*s,hy-6*s,x+24*s,hy+58*s);
  c.quadraticCurveTo(x,hy+40*s,x-24*s,hy+58*s);c.closePath();c.fill();
  c.restore();
  skEllipse(x,hy+2*s,17.5*s,21*s,hg);
  skCurve([[x-18*s,hy-12*s],[x,hy-26*s],[x+18*s,hy-12*s]],null,0,"#2c1d16",true);
  skCircle(x,hy-24*s,5*s,"#e9b84a");
 }else{
  c.save();c.fillStyle=style==="old"?"#cfc8bd":"#2c1d16";c.beginPath();
  c.ellipse(x,hy-9*s,22*s,18*s,0,3.0,6.4);c.fill();c.restore();
  if(style==="old")skCurve([[x-16*s,hy+10*s],[x-9*s,hy+44*s],[x,hy+50*s],
    [x+9*s,hy+44*s],[x+16*s,hy+10*s]],null,0,"#d8d2c6",true)}
 c.save();c.fillStyle="rgba(40,26,18,.85)";
 [-7,7].forEach(function(o){c.beginPath();
  c.ellipse(x+o*s,hy+1*s,2.3*s,3.2*s,0,0,6.284);c.fill()});
 c.strokeStyle="rgba(90,55,40,.8)";c.lineWidth=1.8*s;c.lineCap="round";
 c.beginPath();c.moveTo(x-6*s,hy+13*s);
 c.quadraticCurveTo(x,hy+(style==="woman"?17:14)*s,x+6*s,hy+13*s);c.stroke();
 c.restore()}
function skQuantityStrip(m,y){
 var qs=m.quantities.slice(0,4);if(!qs.length||!LL.labels)return;
 var c=C();c.save();skFont(13.5,800);
 var labels=qs.map(function(q){return q.raw});
 var widths=labels.map(function(l){return c.measureText(l).width+26});
 var total=widths.reduce(function(a,b){return a+b+8},0)+118;
 var x=SKW/2-total/2;
 skRR(x-8,(y||SKH-26)-17,total+16,34,17,"rgba(5,18,24,.72)","rgba(255,255,255,.18)",1.2);
 skText(L("من النص:","From the text:"),x+50,(y||SKH-26)+1,13,"#ffd98a");
 x+=118;
 labels.forEach(function(l,i){
  skRR(x,(y||SKH-26)-12,widths[i],24,12,"rgba(255,217,138,.16)","rgba(255,217,138,.55)",1.1);
  skText(l,x+widths[i]/2,(y||SKH-26)+1,13.5,"#fff3d6");
  x+=widths[i]+8});
 c.restore()}
function skPick(m,labels){ /* أول كيان مذكور من قائمة */
 for(var i=0;i<labels.length;i++)if(skHas(m,labels[i]))return labels[i];
 return null}
function skTagIf(m,label,x,y,tx,ty,color){
 if(skHas(m,label))skTag(label,x,y,tx,ty,color)}


/* ---------- الأحياء ---------- */
function skDrawHeart(m,p,t){
 skSky([[0,"#1a0d14"],[.55,"#2b1019"],[1,"#120a12"]]);
 var c=C(),par=skPar(.5);
 /* قفص صدري خافت خلف القلب */
 c.save();c.translate(par.x,par.y);
 c.strokeStyle="rgba(232,220,205,.30)";c.lineCap="round";
 for(var i=0;i<7;i++){var y=78+i*52,w=215+Math.sin(i/6*3.14)*88;
  c.lineWidth=13-i*.7;
  [-1,1].forEach(function(s){c.beginPath();
   c.moveTo(380+s*34,y-16);
   c.bezierCurveTo(380+s*w*.72,y-30,380+s*w,y+16,380+s*w*.9,y+62);c.stroke()})}
 c.strokeStyle="rgba(232,220,205,.4)";c.lineWidth=20;
 c.beginPath();c.moveTo(380,44);c.lineTo(380,286);c.stroke();c.restore();
 if(skHas(m,"الرئتان"))[-1,1].forEach(function(s){
  var x=380+s*238,g=c.createRadialGradient(x-30*s,180,10,x,250,170);
  g.addColorStop(0,"rgba(214,120,130,.85)");g.addColorStop(1,"rgba(120,45,66,.85)");
  c.save();c.fillStyle=g;c.beginPath();
  c.moveTo(x-s*28,92);
  c.bezierCurveTo(x+s*86,84,x+s*104,190,x+s*82,318);
  c.bezierCurveTo(x+s*64,404,x-s*20,424,x-s*54,388);
  c.bezierCurveTo(x-s*84,350,x-s*70,170,x-s*28,92);
  c.closePath();c.fill();c.clip();
  skGrain(x-100,80,200,350,120,s>0?17:23,"#7e2c42",.3,3.4);
  c.restore()});
 var rate=.7+p.speed*1.7,beat=Math.pow(Math.max(0,Math.sin(t*rate*3.14)),3);
 var sq=1-beat*.055,cx=380,cy=292;
 c.save();c.translate(cx,cy);c.scale(sq,1+beat*.02);c.translate(-cx,-cy);
 /* الأوعية الكبرى أولاً، فتخرج من خلف العضلة */
 skTube([[322,210],[300,132],[306,58]],21,"#5d6fae","rgba(200,215,255,.5)");      /* أجوف علوي */
 skTube([[330,330],[318,420],[326,492]],18,"#55669f","rgba(200,215,255,.45)");
 skTube([[404,196],[404,104],[438,58],[500,52],[536,96],[532,176]],24,"#c23a35","rgba(255,205,190,.55)"); /* الأورطي */
 [[438,60,428,8],[474,50,480,4],[508,58,528,12]].forEach(function(v){
  skTube([[v[0],v[1]],[(v[0]+v[2])/2,32],[v[2],v[3]]],9,"#c8433c","rgba(255,205,190,.5)")});
 skTube([[368,198],[344,128],[262,96],[176,104]],17,"#6b7cb8","rgba(200,215,255,.5)"); /* رئوي */
 skTube([[368,198],[396,132],[470,104],[566,112]],15,"#6474ae","rgba(200,215,255,.45)");
 skTube([[452,214],[540,196],[622,206]],12,"#cf4a42","rgba(255,205,190,.5)");
 /* جسم القلب: قمة نازلة لليسار كما في التشريح */
 var g=c.createRadialGradient(330,220,20,392,310,230);
 g.addColorStop(0,"#e0705f");g.addColorStop(.42,"#bc3a38");
 g.addColorStop(.78,"#8e2229");g.addColorStop(1,"#631419");
 c.save();c.shadowColor="rgba(0,0,0,.55)";c.shadowBlur=34;c.shadowOffsetY=14;
 c.fillStyle=g;c.beginPath();
 c.moveTo(292,196);
 c.bezierCurveTo(330,160,452,158,496,202);
 c.bezierCurveTo(542,248,530,336,474,404);
 c.bezierCurveTo(436,450,382,492,338,486);
 c.bezierCurveTo(306,482,292,430,272,368);
 c.bezierCurveTo(252,306,258,228,292,196);
 c.closePath();c.fill();c.restore();
 c.save();c.beginPath();
 c.moveTo(292,196);
 c.bezierCurveTo(330,160,452,158,496,202);
 c.bezierCurveTo(542,248,530,336,474,404);
 c.bezierCurveTo(436,450,382,492,338,486);
 c.bezierCurveTo(306,482,292,430,272,368);
 c.bezierCurveTo(252,306,258,228,292,196);
 c.closePath();c.clip();
 /* ألياف عضلية ملتفة */
 c.lineWidth=2.2;
 for(var i=0;i<34;i++){var u=i/33;
  c.strokeStyle="rgba("+(i%2?"255,170,150":"90,14,20")+","+(.10+((i*7)%5)*.035)+")";
  c.beginPath();c.moveTo(250+u*40,190+u*290);
  c.bezierCurveTo(330+u*70,200+u*250,450,240+u*190,545,220+u*200);c.stroke()}
 /* شحم أصفر على التلم، وأوعية تاجية متفرعة */
 skGrain(286,238,230,66,60,41,"#e8c476",.5,5.5);
 skGrain(330,300,60,170,36,43,"#e0b96a",.38,5);
 function vessel(x,y,a,l,w,d){
  if(d<=0||l<8)return;var x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;
  skLine(x,y,x2,y2,"#7e1c26",w+2.4);skLine(x,y,x2,y2,"#d95c52",w);
  skLine(x-w*.2,y-w*.2,x2-w*.2,y2-w*.2,"rgba(255,205,190,.55)",Math.max(1,w*.32));
  vessel(x2,y2,a-.42-((d*37)%10)/38,l*.72,w*.72,d-1);
  vessel(x2,y2,a+.38+((d*53)%10)/44,l*.78,w*.76,d-1)}
 vessel(392,252,1.85,58,6.5,4);vessel(398,248,.5,54,6,4);vessel(386,256,2.9,46,5.4,3);
 var shine=c.createRadialGradient(318,208,6,318,208,190);
 shine.addColorStop(0,"rgba(255,225,210,.5)");shine.addColorStop(1,"rgba(255,225,210,0)");
 c.fillStyle=shine;c.fillRect(240,150,320,360);
 c.restore();
 /* مقطع الحجرات إن ذكرها النص: نافذة تشريحية على القلب */
 var chambers=m.entities.filter(function(e){return e.kind==="chamber"||e.kind==="valve"});
 if(chambers.length){
  var wx=392,wy=322;
  c.save();
  c.shadowColor="rgba(0,0,0,.5)";c.shadowBlur=18;
  skEllipse(wx,wy,112,126,"#4a1016","rgba(255,190,170,.75)");
  c.restore();
  c.save();c.beginPath();c.ellipse(wx,wy,112,126,0,0,6.284);c.clip();
  var cg=c.createLinearGradient(0,wy-126,0,wy+126);
  cg.addColorStop(0,"#a83a3c");cg.addColorStop(1,"#6d181f");
  c.fillStyle=cg;c.fillRect(wx-112,wy-126,224,252);
  /* أربع حجرات: يمين المشاهد يسار القلب */
  [[wx-52,wy-66,44,40,"#7d8fc4"],[wx+52,wy-66,44,40,"#e05a4c"],
   [wx-48,wy+34,40,72,"#6678b4"],[wx+46,wy+38,36,78,"#d8483c"]].forEach(function(q){
   var qg=c.createRadialGradient(q[0]-12,q[1]-16,4,q[0],q[1],q[3]);
   qg.addColorStop(0,"rgba(255,255,255,.55)");qg.addColorStop(.3,q[4]);qg.addColorStop(1,"#3c0d13");
   skEllipse(q[0],q[1],q[2]*(1-beat*.13),q[3]*(1-beat*.1),qg,"rgba(255,200,180,.5)")});
  skLine(wx,wy-112,wx+4,wy+120,"#8e2a30",17);       /* الحاجز */
  /* صمامات تفتح وتغلق مع النبضة */
  [-52,52].forEach(function(o){
   var open=(1-beat)*26+4;
   skCurve([[wx+o-34,wy-26],[wx+o-10,wy-26+open],[wx+o,wy-18+open*.4]],
     "#f3e2c8",5);
   skCurve([[wx+o+34,wy-26],[wx+o+10,wy-26+open],[wx+o,wy-18+open*.4]],
     "#e8d2ae",5);
   for(var k=-2;k<=2;k++)skLine(wx+o+k*7,wy-20+open*.5,wx+o+k*13,wy+52,
     "rgba(243,226,200,.55)",1.4)});
  c.restore();
  skEllipse(wx,wy,112,126,null,"rgba(255,205,185,.9)");
  var spots={"الأذين الأيمن":[150,232,340,256],"الأذين الأيسر":[616,232,444,256],
   "البطين الأيمن":[146,392,344,356],"البطين الأيسر":[620,396,438,360],
   "الأذين":[150,240,340,258],"البطين":[618,398,438,362],
   "الصمام":[640,318,448,300]};
  chambers.forEach(function(e){var q=spots[e.label];
   if(q)skTag(e.label,q[0],q[1],q[2],q[3])})}
 c.restore();
 /* كريات تمشي في الأوعية: زرقاء داخلة وحمراء خارجة */
 var flow=.35+p.amount*1.5;
 function cells(path,color,n,off){
  for(var i=0;i<n;i++){var u=((t*flow*.16+i/n+off)%1);
   var seg=Math.min(path.length-2,Math.floor(u*(path.length-1)));
   var f=u*(path.length-1)-seg;
   var x=path[seg][0]+(path[seg+1][0]-path[seg][0])*f;
   var y=path[seg][1]+(path[seg+1][1]-path[seg][1])*f;
   skEllipse(x+Math.sin(i*7)*6,y+Math.cos(i*5)*6,8.5,6,color,"rgba(0,0,0,.25)",i);
   skEllipse(x+Math.sin(i*7)*6,y+Math.cos(i*5)*6,3.6,2.4,"rgba(255,220,210,.55)",null,i)}}
 cells([[306,52],[302,132],[326,206]],"#8ea2dd",7,0);
 cells([[404,180],[406,100],[442,60],[502,54],[534,98],[532,180]],"#ff7a66",9,.3);
 cells([[176,104],[262,96],[344,128],[368,190]],"#93a6dd",6,.6);
 cells([[622,206],[540,196],[458,212]],"#ff8a72",5,.15);
 skTagIf(m,"الشريان الأورطي",586,64,500,56,"#ff9a8a");
 skTagIf(m,"الوريد الأجوف",176,70,304,84,"#a9bcf0");
 skTagIf(m,"الشريان الرئوي",150,152,262,98,"#a9bcf0");
 skTagIf(m,"الرئتان",108,452,142,380);
 skTagIf(m,"كريات الدم الحمراء",650,150,532,150,"#ff9a8a");
 skTagIf(m,"عضلة القلب",132,318,282,340);
 if(!chambers.length)skTagIf(m,"القلب",140,300,300,320);
 /* تخطيط قلب حي في الأسفل */
 c.save();
 skRR(56,474,648,52,12,"rgba(4,14,16,.82)","rgba(90,230,190,.35)",1.4);
 c.beginPath();c.rect(62,478,636,44);c.clip();
 c.strokeStyle="rgba(90,230,190,.13)";c.lineWidth=1;
 for(var gx=62;gx<700;gx+=18){c.beginPath();c.moveTo(gx,478);c.lineTo(gx,522);c.stroke()}
 c.strokeStyle="#4fe8b8";c.lineWidth=2.8;c.lineJoin="round";
 c.shadowColor="rgba(79,232,184,.8)";c.shadowBlur=8;
 c.beginPath();
 for(var x=62;x<=698;x+=3){
  var ph=((x-62)/150+t*rate*.5)%1,y=502;
  if(ph>.42&&ph<.47)y-=Math.sin((ph-.42)/.05*3.14)*6;
  else if(ph>=.5&&ph<.525)y+=7;
  else if(ph>=.525&&ph<.56)y-=26*Math.sin((ph-.525)/.035*3.14);
  else if(ph>=.56&&ph<.59)y+=9;
  else if(ph>.68&&ph<.8)y-=Math.sin((ph-.68)/.12*3.14)*9;
  if(x===62)c.moveTo(x,y);else c.lineTo(x,y)}
 c.stroke();c.restore();
 skTagIf(m,"النبض",112,462,140,488,"#4fe8b8")}

function skDrawCell(m,p,t){
 skSky([[0,"#0a1a20"],[1,"#051014"]]);
 var c=C(),cx=380,cy=268,spread=p.spread;
 /* مجال مجهر دائري */
 c.save();c.beginPath();c.arc(cx,cy,252,0,6.284);c.clip();
 var g=c.createRadialGradient(cx-70,cy-80,20,cx,cy,270);
 g.addColorStop(0,"#cfe6da");g.addColorStop(.6,"#9dc4b4");g.addColorStop(1,"#5d8a7c");
 c.fillStyle=g;c.fillRect(cx-260,cy-260,520,520);
 skGrain(cx-250,cy-250,500,500,240,61,"#4d7264",.16,3);
 skGrain(cx-250,cy-250,500,500,120,67,"#eafff2",.2,2.2);
 /* سيتوبلازم */
 var cellR=196-spread*18;
 var cg=c.createRadialGradient(cx-60,cy-70,10,cx,cy,cellR*1.1);
 cg.addColorStop(0,"rgba(255,224,196,.96)");cg.addColorStop(.6,"rgba(242,196,158,.95)");
 cg.addColorStop(1,"rgba(206,148,112,.97)");
 c.save();c.shadowColor="rgba(20,50,45,.5)";c.shadowBlur=26;c.shadowOffsetY=10;
 c.beginPath();
 for(var a=0;a<=64;a++){var th=a/64*6.284;
  var w=1+Math.sin(th*5+t*.7)*.022+Math.sin(th*9-t*.4)*.012;
  var x=cx+Math.cos(th)*cellR*1.12*w,y=cy+Math.sin(th)*cellR*.94*w;
  if(a)c.lineTo(x,y);else c.moveTo(x,y)}
 c.closePath();c.fillStyle=cg;c.fill();c.restore();
 c.save();c.beginPath();c.ellipse(cx,cy,cellR*1.12,cellR*.94,0,0,6.284);c.clip();
 skGrain(cx-230,cy-200,460,400,420,71,"#c98d5f",.18,2.6);
 /* هيكل خلوي */
 c.strokeStyle="rgba(170,110,70,.35)";c.lineWidth=2;
 for(var i=0;i<16;i++){var a2=i/16*6.284;
  c.beginPath();c.moveTo(cx-70,cy-30);
  c.quadraticCurveTo(cx+Math.cos(a2)*110,cy+Math.sin(a2)*90+Math.sin(i*3)*22,
    cx+Math.cos(a2)*214,cy+Math.sin(a2)*178);c.stroke()}
 /* حويصلات تنجرف */
 for(var v=0;v<26;v++){var R=skRnd(90+v);
  var vx=cx+(R()-.5)*380+Math.sin(t*.5+v*2.1)*9*(1+p.speed);
  var vy=cy+(R()-.5)*320+Math.cos(t*.4+v*1.7)*8;
  skCircle(vx,vy,4+R()*7,"rgba(255,240,220,.55)","rgba(190,140,100,.5)")}
 c.restore();
 function at(x,y){return [cx+(x-cx)*(1+spread*.34),cy+(y-cy)*(1+spread*.34)+Math.sin(t*.8+x*.02)*4]}
 var labels=[];
 if(skHas(m,"الشبكة الإندوبلازمية")||skHas(m,"النواة")){
  var q=at(306,238);
  for(var k=0;k<5;k++){var rr=76+k*15;
   c.save();c.strokeStyle=k%2?"#3f8f96":"#57b0b2";c.lineWidth=10-k;
   c.lineCap="round";c.beginPath();
   for(var a3=0;a3<=52;a3++){var th3=.5+a3/52*5.0;
    var w3=1+Math.sin(th3*7+k*2+t*.6)*.05;
    var px=q[0]+Math.cos(th3)*rr*1.1*w3,py=q[1]+Math.sin(th3)*rr*.88*w3;
    if(a3)c.lineTo(px,py);else c.moveTo(px,py)}
   c.stroke();c.restore();
   if(skHas(m,"الريبوسومات"))for(var d=0;d<16;d++){var th4=.6+d/16*4.8;
    skCircle(q[0]+Math.cos(th4)*(rr+7)*1.1,q[1]+Math.sin(th4)*(rr+7)*.88,3.4,"#5a3d2c")}}
  if(skHas(m,"الشبكة الإندوبلازمية"))labels.push(["الشبكة الإندوبلازمية",150,120,q[0]-96,q[1]-70])}
 if(skHas(m,"النواة")){
  var n=at(306,238);
  var ng=c.createRadialGradient(n[0]-24,n[1]-28,6,n[0],n[1],86);
  ng.addColorStop(0,"#a98fe0");ng.addColorStop(.6,"#6f52b8");ng.addColorStop(1,"#3f2a78");
  c.save();c.shadowColor="rgba(40,20,80,.5)";c.shadowBlur=20;c.shadowOffsetY=7;
  skEllipse(n[0],n[1],82,74,ng);c.restore();
  c.save();c.beginPath();c.ellipse(n[0],n[1],82,74,0,0,6.284);c.clip();
  c.strokeStyle="rgba(226,214,255,.6)";c.lineWidth=2.6;
  var R2=skRnd(13);
  for(var i2=0;i2<30;i2++){var sx=n[0]+(R2()-.5)*140,sy=n[1]+(R2()-.5)*122;
   c.beginPath();c.arc(sx,sy,8+R2()*18,R2()*6,R2()*6+3.4);c.stroke()}
  c.restore();
  c.save();c.strokeStyle="rgba(220,200,255,.9)";c.lineWidth=3;c.setLineDash([4,7]);
  c.beginPath();c.ellipse(n[0],n[1],82,74,0,0,6.284);c.stroke();c.restore();
  skSphere2(n[0]+18,n[1]-8,29,"#46307f");
  labels.push(["النواة",190,66,n[0]-30,n[1]-58]);
  if(skHas(m,"النويّة"))labels.push(["النويّة",300,52,n[0]+18,n[1]-14])}
 function mito(x,y,s,rot){
  var q=at(x,y);c.save();c.translate(q[0],q[1]);c.rotate(rot);
  c.shadowColor="rgba(90,40,10,.45)";c.shadowBlur=14;c.shadowOffsetY=6;
  var mg=c.createLinearGradient(0,-30*s,0,30*s);
  mg.addColorStop(0,"#f6b183");mg.addColorStop(.5,"#e07840");mg.addColorStop(1,"#96451a");
  skEllipse(0,0,58*s,29*s,mg,"rgba(120,55,20,.7)");
  c.shadowBlur=0;
  c.strokeStyle="rgba(255,226,196,.95)";c.lineWidth=4.4*s;c.lineJoin="round";
  c.beginPath();
  for(var i=0;i<=12;i++){var px=-48*s+i*8*s;
   var py=(i%2?-1:1)*17*s*(i===0||i===12?.25:1);
   if(i)c.lineTo(px,py);else c.moveTo(px,py)}
  c.stroke();
  c.strokeStyle="rgba(150,70,28,.6)";c.lineWidth=2;
  c.beginPath();c.ellipse(0,0,51*s,23*s,0,0,6.284);c.stroke();
  c.restore();return q}
 if(skHas(m,"الميتوكوندريا")){
  var q1=mito(512,166,1.06,-.4);mito(238,404,.92,.5);mito(548,382,.8,.25);
  labels.push(["الميتوكوندريا",604,96,q1[0]+30,q1[1]-16]);
  if(skHas(m,"ATP"))for(var i3=0;i3<9;i3++){
   var u=((t*.24*(1+p.speed)+i3/9)%1);
   skGlow2(q1[0]+40+u*90,q1[1]-10-u*44+Math.sin(i3*3)*16,20,"rgba(255,210,90,.9)",.8-u*.5);
   skCircle(q1[0]+40+u*90,q1[1]-10-u*44+Math.sin(i3*3)*16,5,"#ffd98a")}}
 if(skHas(m,"جهاز غولجي")){
  var q2=at(452,306);
  for(var k2=0;k2<5;k2++){var rr2=(74-k2*7);
   c.save();c.strokeStyle=k2%2?"#d99a2e":"#efc05c";c.lineWidth=13;
   c.lineCap="round";c.shadowColor="rgba(120,80,10,.35)";c.shadowBlur=8;
   c.beginPath();c.arc(q2[0],q2[1]+(k2-2)*19+42,rr2,3.65,5.78);c.stroke();c.restore()}
  for(var v2=0;v2<7;v2++){var u2=((t*.2+v2/7)%1);
   skSphere2(q2[0]+66+u2*86,q2[1]-34-u2*36+Math.sin(v2*4)*18,10-u2*3,"#efc05c")}
  labels.push(["جهاز غولجي",636,268,q2[0]+52,q2[1]])}
 if(skHas(m,"البلاستيدات الخضراء")){
  [[500,420,.4],[206,150,-.3]].forEach(function(q3,idx){
   var q=at(q3[0],q3[1]);c.save();c.translate(q[0],q[1]);c.rotate(q3[2]);
   var pg=c.createLinearGradient(0,-34,0,34);
   pg.addColorStop(0,"#69c47a");pg.addColorStop(1,"#1f6b3c");
   skEllipse(0,0,66,34,pg,"rgba(14,80,40,.8)");
   for(var i=0;i<7;i++){var gx=-42+i*14;
    for(var j=0;j<4;j++)skEllipse(gx,-13+j*9,11,3.6,"#14522e","rgba(150,230,170,.7)")}
   c.restore();
   if(!idx)labels.push(["البلاستيدات الخضراء",612,486,q[0]+30,q[1]+14])})}
 if(skHas(m,"الفجوة")){
  var q4=at(462,424);
  var vg=c.createRadialGradient(q4[0]-20,q4[1]-18,4,q4[0],q4[1],72);
  vg.addColorStop(0,"rgba(210,240,250,.95)");vg.addColorStop(1,"rgba(90,150,180,.9)");
  skEllipse(q4[0],q4[1],70,50,vg,"rgba(70,120,150,.8)");
  skEllipse(q4[0]-22,q4[1]-18,26,9,"rgba(255,255,255,.65)",null,-.4);
  labels.push(["الفجوة",600,492,q4[0]+40,q4[1]+20])}
 if(skHas(m,"الليسوسوم")){
  var q5=at(216,318);skSphere2(q5[0],q5[1],30,"#c2452d");
  skGrain(q5[0]-24,q5[1]-24,48,48,26,19,"#7e2415",.5,3.4);
  labels.push(["الليسوسوم",118,330,q5[0]-22,q5[1]])}
 if(skHas(m,"الجسيم المركزي")){
  var q6=at(396,150);
  c.save();c.strokeStyle="rgba(70,150,180,.8)";c.lineWidth=2.2;
  for(var k3=0;k3<16;k3++){var a4=k3/16*6.284;
   c.beginPath();c.moveTo(q6[0],q6[1]);
   c.lineTo(q6[0]+Math.cos(a4)*46,q6[1]+Math.sin(a4)*46);c.stroke()}
  c.restore();
  skRR(q6[0]-20,q6[1]-8,40,16,8,"#2e7fa0","#175a76",2);
  c.save();c.translate(q6[0]+8,q6[1]+8);c.rotate(1.2);
  skRR(-20,-8,40,16,8,"#3d97ba","#175a76",2);c.restore();
  labels.push(["الجسيم المركزي",430,74,q6[0],q6[1]-20])}
 if(skHas(m,"الريبوسومات")){
  var R3=skRnd(29);
  for(var i4=0;i4<70;i4++){var a5=R3()*6.284,d=90+R3()*130;
   skCircle(cx+Math.cos(a5)*d*1.1,cy+Math.sin(a5)*d*.92,3.6,"#5a3d2c")}
  labels.push(["الريبوسومات",128,452,cx-150,cy+150])}
 if(skHas(m,"الكروموسومات")){
  [[286,214],[330,262]].forEach(function(q7){
   [-1,1].forEach(function(s){
    skTube([[q7[0]+s*16,q7[1]-26],[q7[0],q7[1]],[q7[0]+s*18,q7[1]+28]],8,
      "#7a4fc0","rgba(220,200,255,.6)")});
   skCircle(q7[0],q7[1],7,"#3f2a78")});
  labels.push(["الكروموسومات",140,190,278,220])}
 /* الغشاء: طبقتان من الدهون الفوسفورية ببروتينات بوّابة */
 for(var i5=0;i5<128;i5++){var th5=i5/128*6.284;
  var w5=1+Math.sin(th5*5+t*.7)*.022;
  var ox=cx+Math.cos(th5)*cellR*1.12*w5,oy=cy+Math.sin(th5)*cellR*.94*w5;
  var ix=cx+Math.cos(th5)*(cellR*1.12-15)*w5,iy=cy+Math.sin(th5)*(cellR*.94-15)*w5;
  skLine(ox,oy,ix,iy,"rgba(190,140,90,.75)",2);
  skCircle(ox,oy,i5%13===0?7.5:4.6,i5%13===0?"#e8a020":"#f3d9a8","rgba(150,105,60,.6)");
  skCircle(ix,iy,4.2,"#eac894")}
 if(skHas(m,"جدار الخلية")){
  c.save();c.strokeStyle="#2f7a47";c.lineWidth=13;
  c.beginPath();c.ellipse(cx,cy,cellR*1.12+13,cellR*.94+13,0,0,6.284);c.stroke();
  c.strokeStyle="rgba(160,230,180,.6)";c.lineWidth=3;c.setLineDash([7,9]);
  c.beginPath();c.ellipse(cx,cy,cellR*1.12+13,cellR*.94+13,0,0,6.284);c.stroke();
  c.restore();labels.push(["جدار الخلية",660,120,cx+200,cy-120])}
 c.restore();
 /* عدسة المجهر */
 c.save();
 c.strokeStyle="#22333d";c.lineWidth=26;
 c.beginPath();c.arc(cx,cy,264,0,6.284);c.stroke();
 c.strokeStyle="rgba(190,225,240,.65)";c.lineWidth=3;
 c.beginPath();c.arc(cx,cy,251,0,6.284);c.stroke();
 var shine=c.createRadialGradient(cx-150,cy-170,10,cx-150,cy-170,260);
 shine.addColorStop(0,"rgba(255,255,255,.30)");shine.addColorStop(1,"rgba(255,255,255,0)");
 c.fillStyle=shine;c.beginPath();c.arc(cx,cy,252,0,6.284);c.fill();c.restore();
 labels.forEach(function(l){skTag(l[0],l[1],l[2],l[3],l[4])});
 skTagIf(m,"الغشاء الخلوي",662,404,cx+206,cy+96);
 skTagIf(m,"السيتوبلازم",150,506,cx-120,cy+170);
 skTagIf(m,"ATP",672,176,600,140,"#ffd98a");
 skQuantityStrip(m,SKH-18)}

function skDrawDNA(m,p,t){
 skSky([[0,"#0b1026"],[.6,"#141a3d"],[1,"#0a0d1e"]]);
 var c=C();skGrain(0,0,SKW,SKH,180,77,"#9fb4ff",.2,2);
 var bases={A:"#e8a53c",T:"#4d9fe0",G:"#3fae7a",C:"#d45a7e",U:"#b07ad4"};
 var pair={A:"T",T:"A",G:"C",C:"G"};
 var seq="ATGCGTACGTTAGCCGGATCAAGTTCGGATCGAT";
 var named=[];
 [["الأدينين","A"],["الثايمين","T"],["الغوانين","G"],["السيتوسين","C"]].forEach(function(x){
  if(skHas(m,x[0]))named.push(x)});
 var open=p.progress,n=seq.length,items=[];
 var x0=150,x1=640,cy=262;
 for(var i=0;i<n;i++){
  var u=i/(n-1),x=x0+(x1-x0)*u;
  var isOpen=clamp((open*1.15-u)*6,0,1);
  var th=i*.62+t*.7,amp=104*(1-isOpen*.86);
  var sep=isOpen*96;
  var y1=cy+Math.sin(th)*amp-sep*.72,y2=cy-Math.sin(th)*amp+sep*.72;
  var d1=.62+Math.cos(th)*.38,d2=.62-Math.cos(th)*.38;
  items.push({i:i,x:x,y1:y1,y2:y2,d1:d1,d2:d2,open:isOpen,b:seq[i]})}
 /* ظهرا السكر والفوسفات */
 [1,2].forEach(function(s){
  var pts=items.map(function(q){return [q.x,s===1?q.y1:q.y2]});
  skCurve(pts,"rgba(10,16,40,.7)",17);
  skCurve(pts,s===1?"#8fc4e8":"#b8a6ec",11);
  skCurve(pts.map(function(q){return [q[0],q[1]-3.4]}),"rgba(255,255,255,.65)",3.4);
  items.forEach(function(q,i){
   if(i%2===0)skSphere2(q.x,s===1?q.y1:q.y2,9.5*(s===1?q.d1:q.d2)+3,
     s===1?"#d7ecfa":"#ddd2fb")})});
 items.forEach(function(q){
  var b2=pair[q.b];
  var mid1=[q.x,q.y1+(q.y2-q.y1)*.34],mid2=[q.x,q.y1+(q.y2-q.y1)*.66];
  if(q.open<.55){
   var nb=(q.b==="A"||q.b==="T")?2:3;
   c.save();c.strokeStyle="rgba(255,255,255,"+(.85-q.open)+")";
   c.lineWidth=1.8;c.setLineDash([3,4]);
   for(var k=0;k<nb;k++){var o=(k-(nb-1)/2)*8;
    c.beginPath();c.moveTo(mid1[0]+o,mid1[1]);c.lineTo(mid2[0]+o,mid2[1]);c.stroke()}
   c.restore()}
  skLine(q.x,q.y1,mid1[0],mid1[1],bases[q.b],10*q.d1+3);
  skLine(q.x,q.y2,mid2[0],mid2[1],bases[b2],10*q.d2+3);
  [[mid1,q.b,q.d1],[mid2,b2,q.d2]].forEach(function(x){
   var r=15*x[2]+5;skSphere2(x[0][0],x[0][1],r,bases[x[1]]);
   if(r>11)skText(x[1],x[0][0],x[0][1]+1,14,"#ffffff","center",900)});
  /* قاعدة جديدة تدخل مكانها في الجزء المفتوح */
  if(q.open>.35&&q.open<.98){
   var fly=clamp((q.open-.35)/.5,0,1);
   var fx=q.x+70*(1-fly),fy=mid1[1]+90*(1-fly);
   skSphere2(fx,fy,15,bases[pair[q.b]]);
   skText(pair[q.b],fx,fy+1,13,"#fff","center",900)}});
 /* الإنزيم عند شوكة النسخ */
 var fu=clamp(open*1.15-.04,.03,.97),fx=x0+(x1-x0)*fu;
 if(skHas(m,"الإنزيم")||skHas(m,"النسخ")){
  var eg=c.createRadialGradient(fx-16,cy-22,4,fx,cy,74);
  eg.addColorStop(0,"#8fe3cf");eg.addColorStop(.6,"#2f9a86");eg.addColorStop(1,"#14604f");
  c.save();c.shadowColor="rgba(0,0,0,.5)";c.shadowBlur=20;
  c.fillStyle=eg;c.beginPath();
  for(var a=0;a<=40;a++){var th2=a/40*6.284;
   var rr=58+Math.sin(th2*4+t*1.4)*9+Math.cos(th2*7)*5;
   var px=fx+Math.cos(th2)*rr,py=cy+Math.sin(th2)*rr*.86;
   if(a)c.lineTo(px,py);else c.moveTo(px,py)}
  c.closePath();c.fill();c.restore();
  skEllipse(fx,cy,30,17,"rgba(6,40,34,.85)");
  skGrain(fx-56,cy-50,112,100,40,83,"#c8fff0",.35,3);
  skTag(skHas(m,"الإنزيم")?"الإنزيم":"شوكة النسخ",fx,cy-104,fx,cy-56,"#7fe8cf")}
 if(skHas(m,"الكروموسوم")){
  [[92,120],[92,420]].forEach(function(q,idx){
   [-1,1].forEach(function(s){
    skTube([[q[0]+s*26,q[1]-52],[q[0]+s*6,q[1]-8],[q[0],q[1]],
      [q[0]+s*8,q[1]+12],[q[0]+s*30,q[1]+56]],13,
      idx?"#6a4bb8":"#7a4fc0","rgba(225,210,255,.65)");
    for(var k=0;k<6;k++)skLine(q[0]+s*(8+k*4)-11,q[1]-44+k*17,
      q[0]+s*(8+k*4)+11,q[1]-38+k*17,"rgba(50,30,100,.55)",4)});
   skCircle(q[0],q[1],11,"#3f2a78","rgba(220,200,255,.8)")});
  skTag("الكروموسوم",92,44,92,70)}
 if(skHas(m,"البروتين")||skHas(m,"الريبوسوم")){
  var rx=668,ry=420;
  skSphere2(rx,ry,34,"#c96a4a");skSphere2(rx+6,ry-34,24,"#e08a5f");
  var chain=[];for(var i2=0;i2<11;i2++){
   var px2=rx-16-i2*17,py2=ry+22+Math.sin(i2*1.3+t)*13+i2*2;
   chain.push([px2,py2])}
  skCurve(chain,"rgba(255,220,190,.8)",4);
  chain.forEach(function(q,i){skSphere2(q[0],q[1],10,
    ["#e8a53c","#3fae7a","#d45a7e","#4d9fe0"][i%4])});
  skTagIf(m,"الريبوسوم",668,338,rx,ry-52);
  skTagIf(m,"البروتين",548,500,rx-110,ry+40)}
 /* مفتاح القواعد المذكورة */
 if(named.length){
  var kx=380-named.length*74;
  named.forEach(function(x,i){
   var x2=kx+i*148+64;
   skSphere2(x2-46,54,15,bases[x[1]]);
   skText(x[1],x2-46,55,13,"#fff","center",900);
   skText(x[0],x2+12,55,14.5,"#dbe6ff")})}
 skTagIf(m,"الحمض النووي",380,492,420,cy+96);
 skTagIf(m,"الجين",196,492,230,cy+70,"#ffd98a");
 skTagIf(m,"الطفرة",640,84,600,cy-80,"#ff9a8a");
 skQuantityStrip(m,SKH-16)}

function skDrawNeuron(m,p,t){
 skSky([[0,"#160f24"],[.6,"#201536"],[1,"#100b1c"]]);
 var c=C();skGrain(0,0,SKW,SKH,200,91,"#b8a6ec",.16,2.4);
 /* شبكة عصبونات باهتة في الخلف */
 var R=skRnd(97);
 c.save();c.strokeStyle="rgba(150,130,210,.20)";c.lineWidth=2;
 for(var i=0;i<13;i++){var x=R()*SKW,y=R()*SKH;
  for(var j=0;j<6;j++){var a=R()*6.284,l=50+R()*90;
   c.beginPath();c.moveTo(x,y);
   c.quadraticCurveTo(x+Math.cos(a)*l*.5,y+Math.sin(a)*l*.5+20,
     x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}
  skCircle(x,y,9+R()*8,"rgba(170,150,225,.22)")}
 c.restore();
 var sx=150,sy=258;
 /* التفرعات الشجيرية */
 function dendrite(x,y,a,l,w,d){
  if(d<=0)return;var x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;
  var mx=(x+x2)/2+Math.sin(a)*14,my=(y+y2)/2-Math.cos(a)*10;
  skCurve([[x,y],[mx,my],[x2,y2]],"#c98a5f",w);
  skCurve([[x,y-2],[mx,my-2],[x2,y2-2]],"rgba(255,215,180,.55)",Math.max(1,w*.36));
  skCircle(x2,y2,Math.max(2.6,w*.7),"#e8b184");
  dendrite(x2,y2,a-.46,l*.7,w*.68,d-1);
  dendrite(x2,y2,a+.4,l*.74,w*.7,d-1)}
 [2.5,2.95,3.4,3.85,4.3,-2.2,2.0].forEach(function(a,i){
  dendrite(sx,sy,a,62+((i*37)%30),10,3)});
 /* المحور بأغماد المايلين */
 var axon=[[196,258],[300,238],[404,252],[500,232],[592,246]];
 skCurve(axon,"#b87a52",13);
 for(var i2=0;i2<5;i2++){
  var u=.08+i2*.19;
  var x=196+(592-196)*u,y=258-14*Math.sin(u*5.4)-u*12;
  c.save();c.translate(x,y);c.rotate(-.05+Math.sin(i2*2)*.07);
  var mg=c.createLinearGradient(0,-24,0,24);
  mg.addColorStop(0,"#f6e3bc");mg.addColorStop(.5,"#e0bd82");mg.addColorStop(1,"#a97c42");
  c.shadowColor="rgba(0,0,0,.4)";c.shadowBlur=12;c.shadowOffsetY=5;
  skRR(-40,-23,80,46,23,mg,"rgba(130,95,50,.7)",1.6);
  c.shadowBlur=0;c.strokeStyle="rgba(150,110,62,.55)";c.lineWidth=2;
  for(var k=-3;k<=3;k++){c.beginPath();
   c.ellipse(k*11,0,6,21,0,0,6.284);c.stroke()}
  c.restore()}
 /* جسم الخلية والنواة */
 var g=c.createRadialGradient(sx-18,sy-22,6,sx,sy,74);
 g.addColorStop(0,"#f2c298");g.addColorStop(.6,"#d98f5f");g.addColorStop(1,"#9a5a34");
 c.save();c.shadowColor="rgba(0,0,0,.5)";c.shadowBlur=24;c.shadowOffsetY=9;
 c.fillStyle=g;c.beginPath();
 for(var a2=0;a2<=44;a2++){var th=a2/44*6.284;
  var rr=62+Math.sin(th*6)*7;
  var px=sx+Math.cos(th)*rr,py=sy+Math.sin(th)*rr*.92;
  if(a2)c.lineTo(px,py);else c.moveTo(px,py)}
 c.closePath();c.fill();c.restore();
 skSphere2(sx,sy,30,"#6f52b8");skSphere2(sx+6,sy-5,12,"#46307f");
 skGrain(sx-56,sy-52,112,104,60,101,"#8a4f2c",.3,3);
 /* النبضة تقفز بين العقد */
 var speed=.1+p.speed*.22,u2=((t*speed)%1.25);
 if(u2<1){
  var px2=196+(592-196)*u2,py2=258-14*Math.sin(u2*5.4)-u2*12;
  skGlow2(px2,py2,70+p.strength*50,"rgba(120,220,255,.95)",.95);
  skCircle(px2,py2,11+p.strength*6,"#d8f6ff");
  skCircle(px2,py2,5.5,"#ffffff");
  for(var k2=0;k2<8;k2++){var a3=k2/8*6.284+t*3;
   skLine(px2+Math.cos(a3)*16,py2+Math.sin(a3)*16,
     px2+Math.cos(a3)*(26+p.strength*18),py2+Math.sin(a3)*(26+p.strength*18),
     "rgba(150,230,255,.85)",2.6)}}
 /* النهاية والتشابك */
 var ex=592,ey=246;
 [-46,-14,20,52].forEach(function(o,i){
  var tx=664+((i%2)*26),ty=ey+o*1.5;
  skCurve([[ex,ey],[630,ey+o*.6],[tx-16,ty]],"#c98a5f",8);
  skSphere2(tx,ty,19,"#d98f5f");
  for(var v=0;v<6;v++)skCircle(tx+Math.cos(v*2.4)*9,ty+Math.sin(v*2.4)*9,4,"#7fe8cf")});
 /* خلية مستقبلة وحويصلات تعبر الشق */
 c.save();
 var rg=c.createLinearGradient(700,0,SKW,0);
 rg.addColorStop(0,"rgba(90,160,150,.9)");rg.addColorStop(1,"rgba(40,90,88,.95)");
 c.fillStyle=rg;c.beginPath();
 c.moveTo(726,60);
 c.bezierCurveTo(692,150,700,220,716,282);
 c.bezierCurveTo(730,340,706,430,736,540);
 c.lineTo(820,540);c.lineTo(820,0);c.lineTo(740,0);
 c.closePath();c.fill();c.restore();
 for(var v2=0;v2<16;v2++){
  var uu=((t*.3*(1+p.strength)+v2/16)%1);
  var vx=676+uu*44,vy=150+((v2*53)%220)+Math.sin(uu*6+v2)*7;
  skGlow2(vx,vy,16,"rgba(127,232,207,.9)",.8);
  skCircle(vx,vy,4.6,"#a8f5e0")}
 skTagIf(m,"التفرعات الشجيرية",120,64,86,150);
 skTagIf(m,"الخلية العصبية",150,392,sx,sy+58);
 skTagIf(m,"غمد المايلين",382,150,382,224,"#f0d5a0");
 skTagIf(m,"المحور",382,344,430,258);
 skTagIf(m,"التشابك العصبي",656,452,688,330,"#7fe8cf");
 skTagIf(m,"الناقل العصبي",560,478,694,392,"#7fe8cf");
 skTagIf(m,"الإشارة العصبية",300,64,340,222,"#9fe4ff");
 skTagIf(m,"الدماغ",672,58,720,110);
 skQuantityStrip(m,SKH-16)}

function skDrawLungs(m,p,t){
 skSky([[0,"#101c26"],[1,"#0a121a"]]);
 var c=C(),breath=(Math.sin(t*(.7+p.speed*1.4))+1)/2;
 var amp=.5+p.amplitude,expand=1+breath*.07*amp;
 /* أضلاع */
 c.save();c.strokeStyle="rgba(230,220,205,.34)";c.lineCap="round";
 for(var i=0;i<8;i++){var y=92+i*46,w=200+Math.sin(i/7*3.14)*96;
  c.lineWidth=12-i*.6;
  [-1,1].forEach(function(s){c.beginPath();
   c.moveTo(330+s*30,y-14);
   c.bezierCurveTo(330+s*w*.7,y-28,330+s*w,y+14,330+s*w*.88,y+58);c.stroke()})}
 c.restore();
 /* القصبة الهوائية بحلقاتها */
 skTube([[330,20],[330,120]],19,"#c98d84","rgba(255,220,210,.6)");
 c.save();c.strokeStyle="rgba(140,85,80,.75)";c.lineWidth=4;
 for(var y2=30;y2<122;y2+=13){c.beginPath();
  c.ellipse(330,y2,19,6,0,0,3.14);c.stroke()}
 c.restore();
 [-1,1].forEach(function(s){
  var cx=330+s*150*expand;
  var g=c.createRadialGradient(cx-40*s,180,10,cx,270,190);
  g.addColorStop(0,"#e89aa2");g.addColorStop(.55,"#c45f74");g.addColorStop(1,"#7e3049");
  c.save();c.shadowColor="rgba(0,0,0,.5)";c.shadowBlur=26;c.shadowOffsetY=12;
  c.fillStyle=g;c.beginPath();
  c.moveTo(cx-s*36,104);
  c.bezierCurveTo(cx+s*70,88,cx+s*112,170,cx+s*102,292);
  c.bezierCurveTo(cx+s*94,392,cx+s*30,442,cx-s*30,430);
  c.bezierCurveTo(cx-s*86,418,cx-s*84,300,cx-s*76,220);
  c.bezierCurveTo(cx-s*70,160,cx-s*62,118,cx-s*36,104);
  c.closePath();c.fill();c.clip();
  skGrain(cx-120,90,240,360,340,s>0?103:107,"#6e2438",.22,3.6);
  skGrain(cx-120,90,240,360,160,s>0?109:113,"#ffc9c9",.18,2.6);
  /* فصوص */
  c.strokeStyle="rgba(110,35,55,.65)";c.lineWidth=4;
  c.beginPath();c.moveTo(cx-s*70,230);
  c.bezierCurveTo(cx,252,cx+s*60,286,cx+s*102,330);c.stroke();
  if(s<0){c.beginPath();c.moveTo(cx-s*66,318);
   c.bezierCurveTo(cx,306,cx+s*66,300,cx+s*100,286);c.stroke()}
  /* شجرة الشعب */
  function branch(x,y,a,l,w,d){
   if(d<=0){skCircle(x,y,5,"rgba(255,200,200,.8)");return}
   var x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;
   skLine(x,y,x2,y2,"rgba(250,220,214,.92)",w);
   skLine(x,y,x2,y2,"rgba(170,100,105,.8)",Math.max(1,w*.42));
   branch(x2,y2,a-.44,l*.74,w*.7,d-1);
   branch(x2,y2,a+.4,l*.78,w*.72,d-1)}
  branch(330+s*16,132,s>0?.72:2.42,58,15,5);
  c.restore()});
 /* هواء داخل وخارج */
 for(var i3=0;i3<22;i3++){
  var u=((t*.35*(1+p.speed)+i3/22)%1);
  var down=breath>.5,uu=down?u:1-u;
  var x=330+Math.sin(i3*7)*12+(uu>.55?(i3%2?1:-1)*(uu-.55)*260:0);
  var y=16+uu*300;
  skCircle(x,y,4.4,down?"rgba(150,225,255,.95)":"rgba(200,200,215,.8)")}
 /* الحجاب الحاجز */
 var dy=448+breath*26*amp;
 c.save();
 var dg=c.createLinearGradient(0,dy-40,0,dy+50);
 dg.addColorStop(0,"#b8554c");dg.addColorStop(1,"#6d2622");
 c.fillStyle=dg;c.beginPath();
 c.moveTo(70,dy+36);
 c.bezierCurveTo(170,dy-52,250,dy-30,330,dy-8);
 c.bezierCurveTo(410,dy-30,490,dy-52,592,dy+36);
 c.lineTo(592,dy+70);c.lineTo(70,dy+70);c.closePath();c.fill();
 c.strokeStyle="rgba(255,190,170,.4)";c.lineWidth=2;
 for(var i4=0;i4<24;i4++){c.beginPath();
  c.moveTo(330,dy-4);c.lineTo(80+i4*22,dy+58);c.stroke()}
 c.restore();
 /* عدسة مكبرة على الحويصلة */
 var lx=640,ly=330,lr=104;
 skLine(500,300,lx-70,ly-50,"rgba(255,217,138,.7)",2.4,[5,6]);
 c.save();c.beginPath();c.arc(lx,ly,lr,0,6.284);c.clip();
 var bg=c.createRadialGradient(lx-30,ly-34,8,lx,ly,lr);
 bg.addColorStop(0,"#f6d9d2");bg.addColorStop(1,"#c98d8d");
 c.fillStyle=bg;c.fillRect(lx-lr,ly-lr,lr*2,lr*2);
 skTube([[lx-96,ly-70],[lx-44,ly-40],[lx-18,ly-14]],13,"#d8a49a");
 [[-34,6,38],[22,-24,34],[38,34,42],[-18,52,32],[2,8,30]].forEach(function(q,i){
  var x=lx+q[0],y=ly+q[1],r=q[2]*(1+breath*.1*amp);
  var ag=c.createRadialGradient(x-r*.3,y-r*.3,3,x,y,r);
  ag.addColorStop(0,"#fff0ea");ag.addColorStop(.7,"#efbdb2");ag.addColorStop(1,"#c47a76");
  skCircle(x,y,r,ag,"rgba(150,80,80,.7)");
  /* شعيرات حول الحويصلة */
  c.save();c.strokeStyle=i%2?"#c23a35":"#5d6fae";c.lineWidth=5;c.lineCap="round";
  c.beginPath();c.arc(x,y,r+3,i,i+4.4);c.stroke();
  c.strokeStyle=i%2?"#5d6fae":"#c23a35";
  c.beginPath();c.arc(x,y,r+3,i+4.4,i+6.28);c.stroke();c.restore()});
 for(var i5=0;i5<18;i5++){
  var u3=((t*.4+i5/18)%1),a5=i5*2.4;
  skCircle(lx+Math.cos(a5)*(20+u3*70),ly+Math.sin(a5)*(16+u3*60),4.6,
    i5%2?"#3d9fe0":"#8a93a8")}
 c.restore();
 c.save();c.strokeStyle="#d9b96a";c.lineWidth=9;
 c.beginPath();c.arc(lx,ly,lr+4,0,6.284);c.stroke();
 c.strokeStyle="rgba(255,240,200,.8)";c.lineWidth=2.4;
 c.beginPath();c.arc(lx,ly,lr+9,0,6.284);c.stroke();c.restore();
 skTube([[lx+72,ly+78],[lx+112,ly+128]],10,"#5a4030","rgba(255,220,190,.4)");
 skTagIf(m,"القصبة الهوائية",452,64,348,70);
 skTagIf(m,"الشعب الهوائية",128,120,238,168);
 skTagIf(m,"الرئتان",112,404,168,340);
 skTagIf(m,"الحويصلات الهوائية",640,196,lx,ly-84);
 skTagIf(m,"الحجاب الحاجز",330,526,330,dy+24);
 skTagIf(m,"الأكسجين",566,120,470,180,"#7fc8ff");
 skTagIf(m,"ثاني أكسيد الكربون",130,60,300,40,"#b8c2d4");
 skQuantityStrip(m,SKH-14)}

function skDrawPlant(m,p,t){
 var c=C();
 skSky([[0,"#7ec3e8"],[.45,"#bfe4f2"],[.72,"#e8f2dc"],[1,"#e8f2dc"]]);
 skSun(646,88,46,t);
 var par=skPar(.6);
 skCloud(150+par.x+Math.sin(t*.14)*16,84,.86,false,127);
 skCloud(430+par.x*.6+Math.sin(t*.1+2)*20,58,.62,false,131);
 /* أشعة تصل الورقة */
 c.save();
 for(var i=0;i<7;i++){
  var u=((t*.3*(1+p.strength)+i/7)%1);
  var x=646+(470-646)*u+Math.sin(i*3)*26*u;
  var y=88+(168-88)*u+i*7*u;
  skGlow2(x,y,30,"rgba(255,215,110,.95)",.9);
  skCircle(x,y,5,"#ffe9a8")}
 c.restore();
 /* تربة بطبقاتها */
 var gy=382;
 [[0,"#4d7a3c",16],[16,"#5c4030",44],[60,"#4a3226",58],[118,"#38261c",90]].forEach(function(l){
  c.fillStyle=l[1];c.fillRect(-220,gy+l[0],SKW+440,l[2])});
 skGrain(-40,gy+18,840,150,420,137,"#2c1d14",.35,3.6);
 skGrain(-40,gy+18,840,150,180,139,"#9a7a5a",.3,2.6);
 for(var s2=0;s2<16;s2++){var R=skRnd(140+s2);
  skEllipse(R()*SKW,gy+36+R()*120,9+R()*16,6+R()*8,"#7a6a5c","rgba(40,28,20,.6)",R())}
 /* عشب */
 c.save();c.strokeStyle="#3d7a3c";c.lineCap="round";
 for(var i2=0;i2<170;i2++){var x2=(i2*47)%800-20,h=12+((i2*31)%20);
  c.lineWidth=2.4;c.strokeStyle=i2%3?"#3d7a3c":"#62a852";
  c.beginPath();c.moveTo(x2,gy+10);
  c.quadraticCurveTo(x2+Math.sin(t*1.4+i2)*5,gy-h*.5,
    x2+Math.sin(t*1.4+i2)*11,gy-h);c.stroke()}
 c.restore();
 var cx=366;
 /* جذور متفرعة تمتص الماء */
 function root(x,y,a,l,w,d){
  if(d<=0){skCircle(x,y,3.4,"#d8bfa4");return}
  var x2=x+Math.cos(a)*l,y2=y+Math.abs(Math.sin(a))*l+8;
  skCurve([[x,y],[(x+x2)/2+Math.sin(a*3)*9,(y+y2)/2],[x2,y2]],"#c8a882",w);
  root(x2,y2,a-.5,l*.72,w*.7,d-1);
  root(x2,y2,a+.46,l*.76,w*.72,d-1)}
 [2.5,2.95,3.35,3.75,4.2].forEach(function(a){root(cx,gy+8,a+3.14,54,7.5,4)});
 /* قطرات ماء في التربة بحسب المنزلق */
 for(var i3=0;i3<Math.round(8+p.amount*36);i3++){
  var R2=skRnd(150+i3);
  var x3=cx+(R2()-.5)*420,y3=gy+30+R2()*126;
  skEllipse(x3,y3,4.6,6.4,"rgba(120,200,240,.9)","rgba(220,250,255,.8)")}
 /* ساق وأوعية صاعدة */
 skTube([[cx,gy+10],[cx-8,300],[cx+4,214],[cx,146]],11,"#3d7a47","rgba(190,240,180,.55)");
 for(var i4=0;i4<12;i4++){
  var u2=((t*.22*(1+p.amount)+i4/12)%1);
  skCircle(cx+Math.sin(u2*6)*6,gy-u2*230,5,"#7fc8ff","rgba(255,255,255,.8)")}
 /* أوراق بعروقها */
 function leaf(x,y,s,a,seed){
  c.save();c.translate(x,y);c.rotate(a+Math.sin(t*1.1+seed)*.045);c.scale(s,s);
  c.shadowColor="rgba(20,60,35,.4)";c.shadowBlur=12;c.shadowOffsetY=6;
  var g=c.createLinearGradient(0,-46,150,30);
  g.addColorStop(0,"#4da862");g.addColorStop(.55,"#2c7a47");g.addColorStop(1,"#175c33");
  c.fillStyle=g;c.beginPath();
  c.moveTo(0,0);
  c.bezierCurveTo(34,-52,104,-62,158,-24);
  c.bezierCurveTo(172,-14,172,-4,158,4);
  c.bezierCurveTo(104,44,36,40,0,0);
  c.closePath();c.fill();c.shadowBlur=0;
  c.save();c.clip();
  skGrain(0,-62,172,110,90,seed,"#0f4a28",.16,3);
  var shine=c.createLinearGradient(0,-60,80,40);
  shine.addColorStop(0,"rgba(255,255,220,.42)");shine.addColorStop(.5,"rgba(255,255,220,0)");
  c.fillStyle=shine;c.fillRect(0,-70,180,130);
  c.restore();
  skCurve([[2,-1],[70,-10],[164,-10]],"#bfe8a8",4.4);
  c.strokeStyle="rgba(191,232,168,.75)";c.lineWidth=2.2;
  for(var i=1;i<8;i++){var u=i/8,bx=u*156,by=-10*u;
   [-1,1].forEach(function(d){c.beginPath();c.moveTo(bx,by);
    c.quadraticCurveTo(bx+16,by+d*20,bx+30,by+d*(38-u*16));c.stroke()})}
  c.restore()}
 leaf(cx+4,196,1.12,-.34,149);leaf(cx-4,232,1.0,3.5,151);
 leaf(cx+2,150,.86,-1.05,157);leaf(cx-2,292,.8,3.0,163);
 leaf(cx+6,318,.72,.12,167);
 /* ثغور وغازات: كربون داخل وأكسجين خارج */
 for(var i5=0;i5<13;i5++){
  var u3=((t*.26*(1+p.strength)+i5/13)%1);
  var x4=520-u3*70+Math.sin(i5*5)*22,y4=250-u3*110;
  skCircle(x4,y4,7.5,"rgba(90,100,115,.92)");
  skCircle(x4-11,y4+3,5,"rgba(200,70,60,.92)");
  skCircle(x4+11,y4+3,5,"rgba(200,70,60,.92)")}
 for(var i6=0;i6<15;i6++){
  var u4=((t*.3*(1+p.strength)+i6/15)%1);
  var x5=452+u4*130+Math.sin(u4*7+i6)*16,y5=176-u4*104;
  c.save();c.globalAlpha=1-u4*.45;
  skCircle(x5,y5,7,"rgba(215,245,255,.95)","rgba(120,200,240,.9)");
  skCircle(x5+10,y5+2,6,"rgba(215,245,255,.9)","rgba(120,200,240,.9)");
  c.restore()}
 /* بلاستيدة مكبرة */
 if(skHas(m,"البلاستيدات الخضراء")||skHas(m,"الكلوروفيل")){
  var lx=128,ly=150;
  skLine(238,206,lx+66,ly+30,"rgba(20,80,45,.65)",2.4,[5,6]);
  c.save();c.beginPath();c.arc(lx,ly,86,0,6.284);c.clip();
  c.fillStyle="#dff0d4";c.fillRect(lx-86,ly-86,172,172);
  var pg=c.createLinearGradient(0,ly-50,0,ly+50);
  pg.addColorStop(0,"#69c47a");pg.addColorStop(1,"#175c33");
  c.save();c.translate(lx,ly);c.rotate(-.35);
  skEllipse(0,0,78,46,pg,"rgba(12,70,36,.85)");
  for(var i7=0;i7<6;i7++){var gx=-48+i7*19;
   for(var j=0;j<5;j++)skEllipse(gx,-18+j*9.5,14,4.2,"#0f4a28","rgba(170,240,185,.85)")}
  skGrain(-70,-40,140,80,60,173,"#c8f0b0",.3,2.6);
  c.restore();c.restore();
  c.save();c.strokeStyle="#2f6b45";c.lineWidth=8;
  c.beginPath();c.arc(lx,ly,90,0,6.284);c.stroke();c.restore();
  skTag(skHas(m,"البلاستيدات الخضراء")?"البلاستيدات الخضراء":"الكلوروفيل",lx,44,lx,66)}
 if(skHas(m,"الغلوكوز")){
  var gx2=612,gy2=352;
  for(var i8=0;i8<6;i8++){var a8=i8/6*6.284+.5;
   var x6=gx2+Math.cos(a8)*34,y6=gy2+Math.sin(a8)*30;
   var a9=(i8+1)/6*6.284+.5;
   skLine(x6,y6,gx2+Math.cos(a9)*34,gy2+Math.sin(a9)*30,"rgba(90,60,30,.8)",5);
   skSphere2(x6,y6,13,i8===0?"#d63a2e":"#3a4148");
   skText(i8===0?"O":"C",x6,y6+1,11,"#fff","center",900)}
  skTag("الغلوكوز",gx2,426,gx2,gy2+40,"#ffd98a")}
 skTagIf(m,"ضوء الشمس",646,176,646,132,"#ffd98a");
 skTagIf(m,"الورقة",540,318,478,214);
 skTagIf(m,"الجذور",150,462,268,448);
 skTagIf(m,"الساق",268,330,cx-10,300);
 skTagIf(m,"الثغور",588,238,500,206);
 skTagIf(m,"الأكسجين",664,266,560,130,"#7fc8ff");
 skTagIf(m,"ثاني أكسيد الكربون",640,470,512,250,"#b8c2d4");
 skTagIf(m,"الماء",520,500,452,468,"#7fc8ff");
 skTagIf(m,"التربة",92,526,120,492);
 skQuantityStrip(m,SKH-14)}

function skDrawEcosystem(m,p,t){
 var c=C();
 skSky([[0,"#8ec8e8"],[.5,"#cfe8dc"],[1,"#e6efd2"]]);
 skSun(96,82,42,t);
 var par=skPar(.7);
 skMountain(-60+par.x,330,360,190,"#7a9a8c","#5d7f72",true,179);
 skMountain(430+par.x*.7,336,400,220,"#6d8f80","#4f7163",true,181);
 skCloud(360+Math.sin(t*.12)*18,76,.8,false,191);
 skCloud(640,116,.62,false,193);
 /* أرض وبركة */
 c.fillStyle="#5c8a4a";c.beginPath();
 c.moveTo(-220,344);
 c.bezierCurveTo(140,306,300,352,480,332);
 c.bezierCurveTo(640,316,760,340,980,326);
 c.lineTo(980,660);c.lineTo(-220,660);c.closePath();c.fill();
 var g=c.createLinearGradient(0,360,0,560);
 g.addColorStop(0,"#4a7a3c");g.addColorStop(1,"#2c5426");
 c.fillStyle=g;c.beginPath();
 c.moveTo(-220,402);c.bezierCurveTo(180,368,420,410,980,386);
 c.lineTo(980,660);c.lineTo(-220,660);c.closePath();c.fill();
 var wg=c.createLinearGradient(0,442,0,528);
 wg.addColorStop(0,"#7fc8e0");wg.addColorStop(1,"#2c7a9e");
 skEllipse(612,486,168,44,wg,"rgba(220,250,255,.7)");
 c.save();c.strokeStyle="rgba(255,255,255,.7)";c.lineWidth=2.4;
 for(var i=0;i<7;i++){var y=462+i*9;
  c.beginPath();
  for(var x=478;x<748;x+=10){var yy=y+Math.sin(x*.06+t*2.4+i)*2.6;
   if(x===478)c.moveTo(x,yy);else c.lineTo(x,yy)}
  c.stroke()}
 c.restore();
 [86,176,700].forEach(function(x,i){skTree(x,398+i*14,1.05-i*.12,null,197+i*6)});
 for(var i2=0;i2<120;i2++){var R=skRnd(210+i2);
  var x2=R()*SKW,y2=380+R()*150;
  skLine(x2,y2,x2+Math.sin(t*1.5+i2)*7,y2-13-R()*12,i2%4?"#3d7a3c":"#7ab864",2.6);
  if(i2%11===0)skCircle(x2,y2-18,4.6,["#f0d060","#e88ab0","#ffffff"][i2%3])}
 /* حيوانات النص في مواضعها من السلسلة */
 var actors=[];
 function animal(kind,x,y,s,flip){
  c.save();c.translate(x,y);c.scale((flip?-1:1)*s,s);
  skShadow(0,6,58,10,.35);
  var coat={rabbit:["#cbb79e","#a89074"],fox:["#e08a42","#b45f22"],
   lion:["#e0b96a","#b8893c"],deer:["#c08a5c","#8f6238"],
   wolf:["#8a93a0","#5d6672"],bird:["#4d9fe0","#2c6ba8"],
   fish:["#5fb8c8","#2c7a8e"],bug:["#7a5fc0","#4d3790"]}[kind]||["#c8b096","#9a7f62"];
  var g2=c.createLinearGradient(0,-70,0,0);
  g2.addColorStop(0,coat[0]);g2.addColorStop(1,coat[1]);
  if(kind==="fish"){
   c.fillStyle=g2;c.beginPath();
   c.moveTo(-46,0);c.bezierCurveTo(-14,-26,30,-24,50,0);
   c.bezierCurveTo(30,24,-14,26,-46,0);c.closePath();c.fill();
   skPoly([[-44,0],[-72,-24],[-66,0],[-72,24]],coat[1]);
   skPoly([[-4,-18],[14,-38],[24,-14]],coat[1]);
   c.save();c.strokeStyle="rgba(255,255,255,.5)";c.lineWidth=2;
   for(var i=0;i<6;i++){c.beginPath();
    c.arc(-24+i*12,0,13,-1.1,1.1);c.stroke()}
   c.restore();skCircle(34,-5,4.6,"#10222c");
  }else if(kind==="bird"){
   var flap=Math.sin(t*7+x)*16;
   skPoly([[-6,-6],[-58,-40-flap],[-30,-4],[-62,6-flap*.4],[-8,8]],coat[1]);
   skEllipse(0,0,34,17,g2,null,-.16);
   skCircle(30,-13,13,coat[0]);
   skPoly([[42,-15],[64,-10],[42,-6]],"#e8a020");
   skPoly([[-30,2],[-66,-8],[-62,10],[-34,12]],coat[1]);
   skCircle(34,-16,3.6,"#10222c");
   skEllipse(2,2,20,10,"rgba(255,255,255,.75)",null,-.16);
  }else if(kind==="bug"){
   skEllipse(0,-16,26,18,g2);skCircle(30,-20,13,coat[1]);
   c.strokeStyle="#2c1d4d";c.lineWidth=3.4;c.lineCap="round";
   [-16,0,16].forEach(function(o){[-1,1].forEach(function(d){
     c.beginPath();c.moveTo(o,-10);
     c.quadraticCurveTo(o+10,4,o+22*d*.4,8);c.stroke()})});
   skCurve([[38,-30],[56,-52],[74,-48]],"#2c1d4d",3);
   skCurve([[34,-32],[44,-58],[60,-62]],"#2c1d4d",3);
   skEllipse(-8,-34,30,11,"rgba(210,230,255,.55)","rgba(255,255,255,.8)",-.5);
  }else{
   /* أرجل */
   [[-34,0],[-20,4],[26,4],[40,0]].forEach(function(l,i){
    skTube([[l[0],-34],[l[0]+(i%2?7:-5),-16],[l[0]+l[1],0]],
      kind==="deer"?4.6:6.4,coat[1],"rgba(255,255,255,.2)");
    skEllipse(l[0]+l[1]+4,1,8,4,"#3a2c20")});
   skEllipse(0,-44,52,27,g2);
   skGrain(-50,-70,100,54,60,223,"rgba(70,50,30,.5)",.18,2.6);
   if(kind==="rabbit"){
    skCircle(48,-62,20,g2);
    [-8,7].forEach(function(o){c.save();c.translate(42+o,-78);c.rotate(-.24+o*.03);
     skEllipse(0,-30,8.5,34,coat[0],"rgba(120,95,70,.6)");
     skEllipse(0,-30,4,26,"#e8b8b8");c.restore()});
    skCircle(-54,-48,13,"#ffffff");
    skCircle(56,-66,4,"#2c1d14");skCircle(67,-58,4.4,"#d88a9a");
   }else if(kind==="deer"){
    skTube([[38,-58],[58,-92],[70,-112]],11,coat[0]);
    skEllipse(78,-116,20,12,g2,null,.3);
    c.strokeStyle="#6b4a2c";c.lineWidth=4.4;c.lineCap="round";
    [-1,1].forEach(function(d){c.beginPath();c.moveTo(66,-124);
     c.quadraticCurveTo(52+d*10,-158,40+d*22,-176);c.stroke();
     [[56,-146,34,-150],[48,-164,26,-172]].forEach(function(b){
      c.beginPath();c.moveTo(b[0]+d*6,b[1]);c.lineTo(b[2]+d*12,b[3]);c.stroke()})});
    skPoly([[-50,-56],[-70,-44],[-48,-34]],"#ffffff");
    skCircle(84,-120,4,"#2c1d14");skCircle(97,-110,5,"#3a2c20");
    skGrain(-44,-66,88,44,26,227,"#ffffff",.55,3.6);
   }else{
    var mane=kind==="lion";
    if(mane){var R2=skRnd(229);
     for(var i3=0;i3<26;i3++){var a=i3/26*6.284;
      skCircle(52+Math.cos(a)*30,-70+Math.sin(a)*32,15+R2()*9,
        i3%2?"#8f5a24":"#a96f2e")}}
    skCircle(54,-70,22,g2);
    skEllipse(74,-62,17,12,kind==="fox"?"#ffffff":coat[0],null,.14);
    [-13,11].forEach(function(o){
     skPoly([[42+o,-86],[46+o,-112],[60+o,-90]],coat[1]);
     skPoly([[46+o,-88],[48+o,-104],[56+o,-90]],"#3a2c20")});
    skCircle(62,-74,4.2,"#1d1408");skCircle(90,-60,5.4,"#241812");
    if(kind==="fox"||kind==="wolf"){
     c.save();c.fillStyle=coat[0];c.beginPath();
     c.moveTo(-48,-52);
     c.bezierCurveTo(-96,-66,-112,-30,-96,-8);
     c.bezierCurveTo(-76,4,-54,-18,-46,-34);
     c.closePath();c.fill();c.restore();
     skEllipse(-98,-16,17,12,"#ffffff",null,.5);
    }else{
     skCurve([[-50,-54],[-84,-72],[-92,-30]],coat[1],7);
     skCircle(-92,-26,11,"#6b4218")}}}
  c.restore()}
 var plan=[["النباتات","plant",250,452],["الحشرات","bug",330,470],
  ["الأرنب","rabbit",360,466],["الغزال","deer",392,470],
  ["الأسماك","fish",606,486],["الطيور","bird",520,150],
  ["الثعلب","fox",560,430],["الذئب","wolf",586,436],
  ["الأسد","lion",600,440],["المفترسات","lion",600,440],
  ["المستهلكات","rabbit",380,466],["المنتجات","plant",250,452]];
 var used={};
 plan.forEach(function(q){
  if(!skHas(m,q[0])||used[q[1]])return;used[q[1]]=1;
  if(q[1]==="plant"){
   for(var i=0;i<6;i++){var x=196+i*26;
    skLine(x,462,x+Math.sin(t+i)*6,404,"#2c6b3c",5);
    skEllipse(x-14,424,19,8,"#3d9a58",null,-.6);
    skEllipse(x+14,410,19,8,"#4da862",null,.6);
    skCircle(x,398,9,"#f0d060")}
  }else animal(q[1],q[2],q[3],q[1]==="deer"?.92:q[1]==="bird"?.9:1,false);
  actors.push({label:q[0],x:q[2],y:q[3]})});
 if(!actors.length){animal("rabbit",360,466,1);animal("fox",560,436,1);
  actors=[{label:"",x:360,y:466}]}
 if(skHas(m,"المحللات")){
  var mx=120,my=496;
  skEllipse(mx,my+16,74,17,"#4a3226");
  for(var i4=0;i4<22;i4++){var R3=skRnd(240+i4);
   skEllipse(mx+(R3()-.5)*120,my+R3()*22,9,4.6,
     i4%2?"#7fd8b8":"#b8a6ec",null,R3()*3)}
  [[-40,0],[6,-8],[46,2]].forEach(function(o){
   skTube([[mx+o[0],my+10],[mx+o[0],my-16]],6,"#efe6d4");
   skEllipse(mx+o[0],my-20,20,11,"#c2452d");
   skGrain(mx+o[0]-18,my-30,36,16,10,251,"#ffffff",.8,2.6)});
  actors.push({label:"المحللات",x:mx,y:my-16})}
 /* أسهم الطاقة من المأكول إلى الآكل */
 actors.slice(0,-1).forEach(function(a,i){
  var b=actors[i+1];if(Math.abs(b.x-a.x)<44)return;
  var u=((t*.3+i*.3)%1);
  skArrow(a.x+40,a.y-74,b.x-52,b.y-84,"rgba(255,190,70,.92)",4,-34);
  skGlow2(a.x+40+(b.x-a.x-92)*u,a.y-80-Math.sin(u*3.14)*36,26,"rgba(255,210,90,.95)",.95)});
 actors.forEach(function(a){if(a.label)skTag(a.label,a.x,a.y-132,a.x,a.y-72)});
 skTagIf(m,"الشمس",96,168,96,122,"#ffd98a");
 skQuantityStrip(m,SKH-14)}


/* ---------- الكيمياء والفيزياء ---------- */
var SK_ATOM={H:["#eef2f5",15,"هيدروجين"],O:["#d63a2e",23,"أكسجين"],
C:["#3a4148",22,"كربون"],N:["#3a63d6",22,"نيتروجين"],Na:["#8a5fc0",24,"صوديوم"],
Cl:["#3fae5a",24,"كلور"],S:["#e8c832",23,"كبريت"],Ca:["#7a9a5c",25,"كالسيوم"],
Fe:["#b8663c",23,"حديد"],Mg:["#5fb8a0",23,"مغنيسيوم"],Zn:["#8a97a8",23,"زنك"],
Cu:["#c87a4a",23,"نحاس"],K:["#a06ad4",25,"بوتاسيوم"],P:["#e08a3c",22,"فوسفور"]};
function skMoleculeAt(formula,x,y,s,t,vibe,spread,labels){
 var atoms=skParseFormula(formula);
 if(!atoms.length)atoms=["O","H","H"];
 var center=0;
 atoms.forEach(function(a,i){if(a!=="H"&&center===0&&atoms[0]==="H")center=i});
 if(atoms.indexOf("C")>=0)center=atoms.indexOf("C");
 else if(atoms.indexOf("O")>=0&&atoms.length<=4)center=atoms.indexOf("O");
 var rest=atoms.map(function(a,i){return i}).filter(function(i){return i!==center});
 var pos={};pos[center]=[x,y];
 var n=rest.length;
 rest.forEach(function(idx,i){
  var a;
  if(formula==="H2O")a=i?2.28:.86;                    /* زاوية 104.5 */
  else if(formula==="CO2")a=i?0:3.1416;               /* مستقيم */
  else if(n===2)a=i?2.5:.64;
  else if(n===3)a=-1.57+i*2.09+.4;
  else a=-1.57+i/n*6.284+(i%2?.28:-.1);
  var d=(86+spread*44)*s*(n>6?.82:1);
  var depth=n>=4?Math.sin(a*2)*.24:0;
  pos[idx]=[x+Math.cos(a)*d+Math.sin(t*5+i*2.1)*vibe,
            y+Math.sin(a)*d*(.9-depth)+Math.cos(t*4.3+i*1.7)*vibe]});
 /* روابط قضبان مظللة، ومزدوجة حيث يعرفها الكيميائيون */
 rest.forEach(function(idx){
  var dbl=(formula==="CO2")||(atoms[idx]==="O"&&atoms[center]==="C");
  var offs=dbl?[-8*s,8*s]:[0];
  var a=pos[center],b=pos[idx];
  var dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;
  offs.forEach(function(o){
   var nx=-dy/l*o,ny=dx/l*o;
   skLine(a[0]+nx,a[1]+ny+3,b[0]+nx,b[1]+ny+3,"rgba(0,0,0,.35)",(dbl?9:15)*s);
   var c=C(),g=c.createLinearGradient(a[0],a[1]-8,a[0],a[1]+8);
   g.addColorStop(0,"#e6eef2");g.addColorStop(.5,"#9fb4bc");g.addColorStop(1,"#5d707a");
   skLine(a[0]+nx,a[1]+ny,b[0]+nx,b[1]+ny,g,(dbl?9:15)*s)})});
 atoms.map(function(a,i){return i}).sort(function(a,b){return pos[a][1]-pos[b][1]})
 .forEach(function(i){
  var info=SK_ATOM[atoms[i]]||["#9db8b1",20,atoms[i]];
  var r=info[1]*s*(i===center?1.22:1);
  skSphere2(pos[i][0],pos[i][1],r,info[0]);
  skText(atoms[i],pos[i][0],pos[i][1]+1,Math.max(10,r*.78),
    atoms[i]==="H"?"#23303a":"#ffffff","center",900);
  if(labels&&i===center)skTag(info[2],pos[i][0],pos[i][1]-r-30,pos[i][0],pos[i][1]-r)});
 return pos}
function skDrawReaction(m,p,t){
 var c=C();
 skSky([[0,"#1c2b33"],[.55,"#24383f"],[1,"#162228"]]);
 /* رف مختبر بقوارير باهتة */
 c.save();c.globalAlpha=.5;
 skRR(-20,116,800,12,6,"#3d5563");
 for(var i=0;i<11;i++){var x=36+i*72,h=58+((i*37)%34);
  var cols=["#3d8fa8","#c87a3c","#4d9a6a","#8a5fc0","#c24a5a"];
  skRR(x,116-h,34,h,7,"rgba(190,225,240,.20)","rgba(200,235,250,.45)",1.6);
  skRR(x+3,116-h*.55,28,h*.52,5,cols[i%5]);
  skRR(x+10,116-h-16,14,18,4,"rgba(190,225,240,.3)","rgba(200,235,250,.5)",1.4);
  skRR(x+6,116-h*.72,22,16,3,"rgba(245,240,225,.85)")}
 c.restore();
 skBench(452,false);
 var forms=m.formulas.slice();
 var subs=m.entities.filter(function(e){
   return ["chemical","gas","metal","water","reactant","product","catalyst"].indexOf(e.kind)>=0});
 function nameOf(i,fallback){
  if(forms[i])return forms[i].name+(forms[i].formula!==forms[i].name?"  "+forms[i].formula:"");
  if(subs[i])return subs[i].label;return fallback}
 var heat=p.strength,conc=p.amount;
 var liquids=[["rgba(80,180,220,.88)","rgba(24,96,150,.95)"],
  ["rgba(250,190,80,.9)","rgba(196,110,20,.95)"],
  ["rgba(110,220,160,.9)","rgba(24,140,92,.96)"]];
 /* موقد تحت دورق التفاعل */
 var bx=380;
 skPoly([[bx-52,452],[bx+52,452],[bx+38,430],[bx-38,430]],"#33454f","#1d2c34",2);
 skTube([[bx,430],[bx,398]],11,"#7d929c","rgba(230,245,250,.7)");
 skEllipse(bx,398,17,6,"#4a5f6a");
 skCurve([[bx+40,446],[bx+110,462],[bx+170,452]],"#222e36",7);
 skFlame(bx,398,1,t,heat);
 /* شبكة سلكية وحامل */
 c.save();c.strokeStyle="rgba(190,210,220,.75)";c.lineWidth=2.4;
 for(var gx=bx-86;gx<=bx+86;gx+=14){c.beginPath();c.moveTo(gx,340);c.lineTo(gx+8,354);c.stroke()}
 c.strokeStyle="#5d707a";c.lineWidth=5;
 c.beginPath();c.moveTo(bx-96,347);c.lineTo(bx+96,347);c.stroke();
 c.restore();
 /* متفاعلان على الجانبين وناتج يتصاعد في الوسط */
 skFlask(132,452,.94,liquids[0],.52+conc*.3,Math.round(6+conc*16),t,257);
 skFlask(634,452,.94,liquids[1],.46+conc*.26,Math.round(5+conc*13),t,263);
 /* سكب من الدورقين إلى الوسط */
 [-1,1].forEach(function(s){
  var sx=s<0?176:590;
  c.save();c.globalAlpha=.55+conc*.4;
  skCurve([[sx,268],[380+s*120,196],[380+s*26,178]],
    s<0?"rgba(120,205,240,.9)":"rgba(250,200,100,.9)",5+conc*6);
  c.restore();
  for(var i2=0;i2<9;i2++){var u=((t*.5*(1+conc)+i2/9)%1);
   var x=sx+(380+s*26-sx)*u;
   var y=268+(178-268)*u-Math.sin(u*3.14)*56;
   skCircle(x,y,5.4,s<0?"#8fd4f5":"#ffd98a")}});
 skFlask(380,346,1.14,liquids[2],.58+heat*.22,
   Math.round(16+heat*54+conc*20),t,269);
 /* غاز متصاعد وراسب */
 for(var i3=0;i3<Math.round(10+heat*30);i3++){
  var u3=((t*(.22+heat*.4)+i3/24)%1);
  var x3=380+Math.sin(u3*7+i3*2.4)*(14+u3*66);
  var y3=112-u3*86;
  c.save();c.globalAlpha=(1-u3)*.75;
  skCircle(x3,y3,6+u3*17,"rgba(225,245,240,.8)");c.restore()}
 if(skHas(m,"الترسيب")||skHas(m,"الملح")){
  skGrain(318,318,124,24,120,271,"#ffffff",.9,3.4);
  skTagIf(m,"الترسيب",512,368,436,332)}
 /* جزيئات المواد فوق دوارقها */
 if(forms[0])skMoleculeAt(forms[0].formula,132,196,.62,t,2+heat*7,.2,false);
 if(forms[1])skMoleculeAt(forms[1].formula,634,196,.62,t+2,2+heat*7,.2,false);
 if(forms[2])skMoleculeAt(forms[2].formula,380,66,.56,t+4,3+heat*9,.2,false);
 /* ميزان حرارة */
 var tx=520;
 skRR(tx-8,190,16,190,8,"rgba(220,240,250,.28)","rgba(220,245,255,.85)",2);
 var th=40+heat*128;
 skRR(tx-4,380-th,8,th,4,"#e04a30");
 skCircle(tx,392,17,"#e04a30","rgba(220,245,255,.85)");
 c.save();c.strokeStyle="rgba(255,255,255,.8)";c.lineWidth=1.8;
 for(var k=0;k<10;k++){c.beginPath();
  c.moveTo(tx+10,200+k*18);c.lineTo(tx+(k%5===0?30:21),200+k*18);c.stroke()}
 c.restore();
 skTag(nameOf(0,"المتفاعل الأول"),132,494);
 skTag(nameOf(1,"المتفاعل الثاني"),634,494);
 skTag(forms[2]?nameOf(2,"النواتج"):(skHas(m,"النواتج")?"النواتج":nameOf(2,"ناتج التفاعل")),380,152,380,190,"#7fe8b8");
 skArrow(226,452,300,452,"rgba(255,217,138,.9)",4);
 skArrow(540,452,466,452,"rgba(255,217,138,.9)",4);
 skTagIf(m,"العامل الحفاز",250,150,330,220,"#ffd98a");
 skTagIf(m,"الحرارة",574,190,528,230,"#ff9a8a");
 skTagIf(m,"الغاز",500,64,430,70);
 /* معادلة النص */
 if(forms.length>=2){
  var eq=forms.slice(0,2).map(function(f){return f.formula}).join("  +  ")+
    "   ⟶   "+(forms[2]?forms[2].formula+(forms[3]?"  +  "+forms[3].formula:""):"…");
  c.save();c.direction="ltr";
  skRR(380-190,22,380,42,13,"rgba(6,18,24,.86)","rgba(255,217,138,.6)",1.6);
  skText(eq,380,44,21,"#fff3d6","center",900);c.restore()}
 skQuantityStrip(m,SKH-14)}

function skDrawMolecule(m,p,t){
 skSky([[0,"#141d2b"],[.6,"#1d2c3d"],[1,"#101722"]]);
 var c=C();skGrain(0,0,SKW,SKH,140,277,"#9fc4e8",.14,2.2);
 skBench(470,false);
 var f=m.formulas[0]||{formula:"H2O",name:"الماء"};
 var cx=380,cy=262,vibe=2+p.amplitude*13;
 skShadow(cx,478,190,20,.5);
 skGlow2(cx,cy,240,"rgba(90,160,220,.5)",.5);
 /* قوس الزاوية إن ذكرها النص أو عرفناها للجزيء */
 var pos=skMoleculeAt(f.formula,cx,cy,1.5,t,vibe,p.spread,true);
 var deg=m.quantities.filter(function(q){return /°|درج/.test(q.unit)})[0];
 var known={"H2O":"104.5°","CO2":"180°","CH4":"109.5°","NH3":"107°"}[f.formula];
 if(deg||known){
  c.save();c.strokeStyle="rgba(255,217,138,.9)";c.lineWidth=3;
  c.setLineDash([6,6]);
  c.beginPath();c.arc(cx,cy,86,.86,2.28);c.stroke();c.restore();
  skTag(deg?deg.raw:known,cx,cy+126,cx,cy+86,"#ffd98a")}
 /* أزواج حرة وقطبية */
 if(f.formula==="H2O"||f.formula==="NH3"||skHas(m,"الإلكترونات")){
  [-52,52].forEach(function(o){
   var x=cx+o,y=cy-74+Math.sin(t*2+o)*5;
   skGlow2(x,y,44,"rgba(255,215,110,.9)",.85);
   skCircle(x-9,y,7,"#ffe9a8");skCircle(x+9,y,7,"#ffe9a8")});
  skTag("زوجان حرّان",cx,cy-142,cx,cy-84,"#ffd98a")}
 if(skHas(m,"القطبية")){
  skText("δ⁻",cx+70,cy-44,30,"#ff9a8a","center",900);
  skText("δ⁺",cx-168,cy+118,26,"#9ecbff","center",900);
  skText("δ⁺",cx+172,cy+118,26,"#9ecbff","center",900)}
 /* جزيئات أخرى من النص أصغر حوله */
 m.formulas.slice(1,4).forEach(function(x,i){
  var q=[[116,150],[656,158],[648,404]][i];
  skMoleculeAt(x.formula,q[0],q[1],.62,t+i*2,vibe*.7,.2,false);
  skTag(x.name+"  "+x.formula,q[0],q[1]+92)});
 c.save();c.direction="ltr";
 skRR(cx-150,26,300,52,15,"rgba(6,18,24,.88)","rgba(160,210,250,.55)",1.6);
 skText(f.formula,cx-58,53,30,"#ffffff","center",900);c.restore();
 skText(f.name,cx+72,53,19,"#bfe0f5");
 skTagIf(m,"الرابطة التساهمية",150,404,cx-96,cy+62);
 skTagIf(m,"الرابطة الأيونية",150,404,cx-96,cy+62);
 skTagIf(m,"الأيون",640,300,cx+130,cy+40);
 skQuantityStrip(m,SKH-14)}

function skDrawAtom(m,p,t){
 skSky([[0,"#0d1424"],[1,"#070b16"]]);
 var c=C();skGrain(0,0,SKW,SKH,170,281,"#9fb4ff",.18,2);
 var cx=380,cy=270;
 var shells=3;
 for(var s=0;s<shells;s++){
  var r=(96+s*62)*(.86+p.spread*.3);
  c.save();c.translate(cx,cy);c.rotate(-.42+s*.62);
  c.strokeStyle="rgba(140,190,240,"+(.65-s*.13)+")";c.lineWidth=2.6;
  c.beginPath();c.ellipse(0,0,r,r*.42,0,0,6.284);c.stroke();
  c.strokeStyle="rgba(140,190,240,.16)";c.lineWidth=9;
  c.beginPath();c.ellipse(0,0,r,r*.42,0,0,6.284);c.stroke();
  c.restore();
  var n=[2,4,6][s];
  for(var i=0;i<n;i++){
   var a=t*(1.5-s*.36)*(0.5+p.speed*1.4)+i/n*6.284+s*1.3;
   var ex=Math.cos(a)*r,ey=Math.sin(a)*r*.42;
   var rot=-.42+s*.62;
   var x=cx+ex*Math.cos(rot)-ey*Math.sin(rot);
   var y=cy+ex*Math.sin(rot)+ey*Math.cos(rot);
   skGlow2(x,y,42,"rgba(110,200,255,.95)",.95);
   skSphere2(x,y,12.5,"#3d9fe0");
   skText("−",x,y+1,17,"#ffffff","center",900);
   for(var k=1;k<7;k++){var aa=a-k*.09;
    var tx=Math.cos(aa)*r,ty=Math.sin(aa)*r*.42;
    c.save();c.globalAlpha=.5-k*.07;
    skCircle(cx+tx*Math.cos(rot)-ty*Math.sin(rot),
      cy+tx*Math.sin(rot)+ty*Math.cos(rot),7-k*.8,"#6fc4f5");c.restore()}}}
 /* نواة مزدحمة */
 skGlow2(cx,cy,130,"rgba(255,170,90,.8)",.8);
 var R=skRnd(283),nucs=[];
 for(var i2=0;i2<24;i2++){var a2=R()*6.284,d=Math.sqrt(R())*52;
  nucs.push({x:cx+Math.cos(a2)*d,y:cy+Math.sin(a2)*d*.92,
   proton:i2%2===0,r:17+R()*5})}
 nucs.sort(function(a,b){return a.y-b.y}).forEach(function(q){
  skSphere2(q.x+Math.sin(t*2+q.x)*1.6,q.y,q.r,q.proton?"#d63a2e":"#8a97a8");
  if(q.proton)skText("+",q.x,q.y+1,15,"#ffffff","center",900)});
 skTagIf(m,"البروتونات",196,392,cx-40,cy+34,"#ff9a8a");
 skTagIf(m,"النيوترونات",560,404,cx+44,cy+30,"#c8d4e0");
 skTagIf(m,"النواة",380,432,cx,cy+62);
 skTagIf(m,"الإلكترونات",640,120,cx+190,cy-90,"#7fc8ff");
 skTagIf(m,"مستويات الطاقة",132,104,cx-190,cy-80);
 skTagIf(m,"النظائر",660,470,cx+120,cy+120);
 skQuantityStrip(m,SKH-14)}

function skDrawCircuit(m,p,t){
 var c=C();
 skSky([[0,"#2b2118"],[.5,"#3a2c1e"],[1,"#241a12"]]);
 skBench(118,true);
 /* لوح تجارب */
 c.save();c.shadowColor="rgba(0,0,0,.5)";c.shadowBlur=24;c.shadowOffsetY=10;
 var g=c.createLinearGradient(0,150,0,486);
 g.addColorStop(0,"#33505c");g.addColorStop(1,"#1d323c");
 skRR(66,148,628,344,22,g,"rgba(160,210,225,.4)",2);c.restore();
 c.save();c.fillStyle="rgba(10,22,28,.55)";
 for(var x=98;x<680;x+=29)for(var y=180;y<480;y+=29){
  c.beginPath();c.arc(x,y,4,0,6.284);c.fill()}
 c.restore();
 var volt=p.strength,res=p.amount;
 var current=clamp((.25+volt*1.3)/(0.45+res*1.2),.06,1.5);
 var path=[[150,420],[150,232],[330,232],[330,206],[470,206],[470,232],[620,232],[620,420],[452,420],[308,420],[150,420]];
 /* سلك نحاسي معزول */
 function wire(pts,color,w){
  skCurve(pts,"rgba(0,0,0,.45)",w+5);
  skCurve(pts,color,w);
  skCurve(pts.map(function(q){return [q[0],q[1]-w*.22]}),"rgba(255,255,255,.42)",Math.max(1.6,w*.3))}
 wire([[150,420],[150,232],[322,232]],"#c23a2e",10);
 wire([[478,232],[620,232],[620,420],[462,420]],"#c23a2e",10);
 wire([[298,420],[150,420]],"#2c4a6b",10);
 /* بطارية */
 var bx=150,by=420;
 c.save();c.shadowColor="rgba(0,0,0,.5)";c.shadowBlur=16;c.shadowOffsetY=7;
 var bg=c.createLinearGradient(bx-58,0,bx+58,0);
 bg.addColorStop(0,"#2c2c34");bg.addColorStop(.3,"#4a4a56");bg.addColorStop(1,"#1a1a20");
 skRR(bx-58,by-46,116,92,12,bg,"rgba(200,210,220,.5)",2);c.restore();
 skRR(bx-58,by-46,116,34,12,"#e8a020");
 skText("＋",bx-32,by-62,24,"#ff8a72","center",900);
 skText("−",bx+34,by-62,28,"#9ecbff","center",900);
 skRR(bx-42,by-60,20,16,4,"#c8d4dc");skRR(bx+24,by-60,20,16,4,"#8a97a8");
 var vq=m.quantities.filter(function(q){return /فولت|volts?/i.test(q.unit)})[0];
 skText(vq?vq.raw:(3+Math.round(volt*9))+" V",bx,by+14,22,"#ffd98a","center",900);
 skTagIf(m,"البطارية",150,522,bx,by+46);
 /* مصباح متوهج */
 var lx=400,ly=206;
 skGlow2(lx,ly-58,90+current*170,"rgba(255,205,90,.95)",.25+current*.65);
 skRR(lx-30,ly-8,60,44,8,"#8a97a8","#5d6b7a",2);
 c.save();c.strokeStyle="rgba(60,75,90,.8)";c.lineWidth=3.4;
 for(var i=0;i<4;i++){c.beginPath();
  c.moveTo(lx-30,ly+2+i*10);c.lineTo(lx+30,ly+7+i*10);c.stroke()}
 c.restore();
 var lg=c.createRadialGradient(lx-18,ly-84,6,lx,ly-58,72);
 lg.addColorStop(0,"rgba(255,250,220,"+(.5+current*.5)+")");
 lg.addColorStop(.6,"rgba(255,214,120,"+(.18+current*.6)+")");
 lg.addColorStop(1,"rgba(200,230,250,.20)");
 c.save();c.fillStyle=lg;c.beginPath();
 c.moveTo(lx-27,ly-8);
 c.bezierCurveTo(lx-72,ly-34,lx-66,ly-122,lx,ly-128);
 c.bezierCurveTo(lx+66,ly-122,lx+72,ly-34,lx+27,ly-8);
 c.closePath();c.fill();
 c.strokeStyle="rgba(220,245,255,.9)";c.lineWidth=3;c.stroke();c.restore();
 skLine(lx-14,ly-8,lx-18,ly-62,"rgba(140,150,160,.9)",3.4);
 skLine(lx+14,ly-8,lx+18,ly-62,"rgba(140,150,160,.9)",3.4);
 c.save();c.strokeStyle=current>.25?"#fff3c4":"#7a6a5a";
 c.lineWidth=3.6;c.shadowColor="rgba(255,210,90,.95)";
 c.shadowBlur=current*26;c.beginPath();
 for(var k=0;k<=12;k++){var x2=lx-18+k*3,y2=ly-62+((k%2)?-11:11);
  if(k)c.lineTo(x2,y2);else c.moveTo(x2,y2)}
 c.stroke();c.restore();
 skTagIf(m,"المصباح",400,58,lx,ly-126,"#ffd98a");
 /* مقاومة بحلقات ملونة */
 var rx=380,ry=420;
 skLine(298,ry,462,ry,"#c8d4dc",5);
 var rg=c.createLinearGradient(0,ry-24,0,ry+24);
 rg.addColorStop(0,"#e8cfa4");rg.addColorStop(.5,"#c8a876");rg.addColorStop(1,"#8f6f42");
 c.save();c.shadowColor="rgba(0,0,0,.45)";c.shadowBlur=12;c.shadowOffsetY=5;
 skRR(rx-72,ry-24,144,48,24,rg,"rgba(110,82,48,.8)",2);c.restore();
 ["#c23a2e","#7a3d9e","#c87a2c","#e8c832"].forEach(function(col,i){
  skRR(rx-48+i*26,ry-24,13,48,5,col)});
 skTagIf(m,"المقاومة",380,522,rx,ry+28);
 /* مفتاح */
 var sx=620,sy=326;
 skCircle(sx,sy+34,10,"#c8d4dc","#5d6b7a");
 skCircle(sx,sy-34,10,"#c8d4dc","#5d6b7a");
 skLine(sx,sy+34,sx+8,sy-30,"#e8c832",8);
 skSphere2(sx+10,sy-34,12,"#c23a2e");
 skTagIf(m,"المفتاح",688,326,sx+14,sy);
 /* أميتر بإبرة حية */
 if(skHas(m,"الأميتر")||skHas(m,"الفولتميتر")||skHas(m,"التيار الكهربائي")){
  var mx=150,my=232;
  c.save();c.shadowColor="rgba(0,0,0,.5)";c.shadowBlur=16;
  skCircle(mx,my,56,"#f3ecdc","#33454f");c.restore();
  skCircle(mx,my,56,null,"rgba(200,220,235,.8)");
  for(var k2=0;k2<=10;k2++){var a=2.4+k2/10*4.4-1.57;
   var r1=k2%5===0?38:44;
   skLine(mx+Math.cos(a)*r1,my+Math.sin(a)*r1,
     mx+Math.cos(a)*50,my+Math.sin(a)*50,k2>7?"#c23a2e":"#33454f",2.6)}
  var na=2.4+clamp(current,0,1.25)/1.25*4.4-1.57;
  skLine(mx,my,mx+Math.cos(na)*46,my+Math.sin(na)*46,"#c23a2e",4);
  skCircle(mx,my,8,"#33454f");
  skText(skHas(m,"الفولتميتر")&&!skHas(m,"الأميتر")?"V":"A",mx,my+30,20,"#33454f","center",900);
  skTag(skHas(m,"الأميتر")?"الأميتر":"الفولتميتر",150,140,mx,my-54)}
 /* إلكترونات تسري */
 var total=0,segs=[];
 for(var i2=0;i2<path.length-1;i2++){
  var l=Math.hypot(path[i2+1][0]-path[i2][0],path[i2+1][1]-path[i2][1]);
  segs.push(l);total+=l}
 for(var e=0;e<26;e++){
  var d=((t*current*190+e/26*total)%total),acc=0,pt=path[0];
  for(var j=0;j<segs.length;j++){
   if(d<=acc+segs[j]){var f=(d-acc)/segs[j];
    pt=[path[j][0]+(path[j+1][0]-path[j][0])*f,
        path[j][1]+(path[j+1][1]-path[j][1])*f];break}
   acc+=segs[j]}
  skGlow2(pt[0],pt[1],26,"rgba(120,215,255,.95)",.9);
  skCircle(pt[0],pt[1],6,"#d8f6ff")}
 skTagIf(m,"التيار الكهربائي",560,150,560,228,"#7fc8ff");
 skTagIf(m,"الإلكترونات",250,150,250,228,"#7fc8ff");
 skTagIf(m,"الجهد",250,522,208,440);
 skQuantityStrip(m,SKH-12)}

function skDrawMotion(m,p,t){
 var c=C();
 var obj=skPick(m,["المقذوف","السيارة","القطار","الطائرة","الكرة","الدراجة"])||"الكرة";
 var projectile=/مقذوف|قذيفة|كرة/.test(obj)&&
   (skHas(m,"المدى")||skHas(m,"أقصى ارتفاع")||skHas(m,"الجاذبية")||obj==="المقذوف");
 skSky([[0,"#7ec3e8"],[.55,"#c8e4f0"],[1,"#e6efd8"]]);
 skSun(680,80,40,t);
 var par=skPar(.8);
 skMountain(-80+par.x,392,340,170,"#8aa8a0","#6d8f86",true,293);
 skMountain(470+par.x*.7,398,380,196,"#7d9c92","#5f8076",true,307);
 skCloud(180+Math.sin(t*.16)*20,86,.8,false,311);
 skCloud(470,60,.6,false,313);
 var gy=440;
 c.fillStyle="#5c8a4a";c.fillRect(-220,gy-24,SKW+440,180);
 skGrain(-40,gy-20,840,140,300,317,"#2c5426",.25,3);
 if(projectile){
  /* منجنيق أو مدفع وحقل قياس */
  c.save();c.strokeStyle="rgba(255,255,255,.75)";c.lineWidth=2.4;
  for(var x=150;x<=720;x+=57){
   c.beginPath();c.moveTo(x,gy+34);c.lineTo(x,gy+62);c.stroke();
   skText(Math.round((x-150)/5.7),x,gy+80,13,"rgba(255,255,255,.9)")}
  c.restore();
  skText(L("متر","m"),736,gy+80,13,"#ffffff");
  var ax=128,ay=gy-6;
  skShadow(ax+16,gy+40,96,14,.45);
  [-34,34].forEach(function(o){
   skCircle(ax+o,gy+18,27,"#3a2c20","#6b4a2c");
   skCircle(ax+o,gy+18,9,"#8a6a48");
   c.save();c.strokeStyle="#8a6a48";c.lineWidth=4;
   for(var k=0;k<6;k++){c.beginPath();c.moveTo(ax+o,gy+18);
    c.lineTo(ax+o+Math.cos(k*1.05)*24,gy+18+Math.sin(k*1.05)*24);c.stroke()}
   c.restore()});
  skPoly([[ax-56,gy+16],[ax+58,gy+16],[ax+34,gy-30],[ax-30,gy-30]],"#6b4a2c","#4a3220",2);
  var ang=-.72;
  c.save();c.translate(ax,ay-26);c.rotate(ang);
  var bg=c.createLinearGradient(0,-20,0,20);
  bg.addColorStop(0,"#7d8b96");bg.addColorStop(.4,"#46545f");bg.addColorStop(1,"#222e36");
  skRR(-34,-19,158,38,17,bg,"rgba(190,215,230,.5)",2);
  skRR(96,-24,24,48,9,"#33454f");
  skEllipse(124,0,9,19,"#10181e");
  c.restore();
  var v=.55+p.speed*1.1,gr=.6+p.strength*1.1;
  var range=clamp(430*v*v/gr*.62,150,560),peak=clamp(240*v*v/gr*.62,80,330);
  var x0=ax+86,y0=ay-92;
  var pts=[];
  for(var i=0;i<=60;i++){var u=i/60;
   pts.push([x0+range*u,y0-peak*4*u*(1-u)+(gy-y0)*u*u])}
  c.save();c.setLineDash([7,9]);
  skCurve(pts,"rgba(255,255,255,.92)",3.6);c.restore();
  /* نقاط زمنية متساوية تكشف تسارع السقوط */
  for(var i2=0;i2<=8;i2++){var q=pts[Math.round(i2/8*60)];
   skCircle(q[0],q[1],6,"rgba(255,217,138,.95)","rgba(120,85,20,.7)")}
  var u2=((t*.24)%1.22);
  if(u2<1){
   var q2=pts[Math.min(60,Math.round(u2*60))];
   var q3=pts[Math.min(60,Math.round(u2*60)+2)];
   skShadow(q2[0],gy+36,30-(gy-q2[1])*.04,7,.35);
   skSphere2(q2[0],q2[1],19,obj==="الكرة"?"#e07a3c":"#33454f");
   if(obj==="الكرة"){c.save();c.strokeStyle="rgba(255,255,255,.85)";c.lineWidth=2.6;
    c.beginPath();c.arc(q2[0],q2[1],19,0,6.284);c.clip();
    c.beginPath();c.ellipse(q2[0],q2[1],8,19,t*4,0,6.284);c.stroke();
    c.beginPath();c.moveTo(q2[0]-19,q2[1]);c.lineTo(q2[0]+19,q2[1]);c.stroke();
    c.restore()}
   var dx=q3[0]-q2[0],dy=q3[1]-q2[1],l=Math.hypot(dx,dy)||1;
   skArrow(q2[0],q2[1],q2[0]+dx/l*84,q2[1]+dy/l*84,"#1d7a5c",5);
   skArrow(q2[0],q2[1],q2[0]+dx/l*84,q2[1],"rgba(29,122,92,.55)",3.4);
   skArrow(q2[0],q2[1],q2[0],q2[1]+72,"#c23a2e",5);
   skTag(L("السرعة","velocity"),q2[0]+dx/l*104,q2[1]+dy/l*104-8,null,null,"#5fe8b8");
  }else{
   var ex=x0+range;
   skGrain(ex-50,gy-16,100,40,60,331,"#8a6a48",.8,4);
   skSphere2(ex,gy+12,18,"#33454f")}
  /* قياسات */
  var top=pts[30];
  skLine(top[0],top[1],top[0],gy+30,"rgba(255,255,255,.8)",2.4,[6,7]);
  skTagIf(m,"أقصى ارتفاع",top[0]+96,top[1]+40,top[0],top[1]);
  skLine(x0,gy+30,x0+range,gy+30,"#ffd98a",4);
  skTagIf(m,"المدى",x0+range/2,gy-8,x0+range/2,gy+28,"#ffd98a");
  skTagIf(m,"الجاذبية",660,250,620,320,"#ff9a8a");
  skTag(obj,128,gy-170,150,gy-70);
 }else{
  /* طريق وجسم يتحرك بعداد سرعة */
  var ry=gy+6;
  c.fillStyle="#39424c";c.beginPath();
  c.moveTo(-220,ry);c.lineTo(980,ry);c.lineTo(980,660);c.lineTo(-220,660);
  c.closePath();c.fill();
  skGrain(-40,ry,840,120,400,337,"#20262e",.4,3);
  c.save();c.fillStyle="#f3e2a8";
  var off=((t*(140+p.speed*430))%130);
  for(var x2=-160-off;x2<900;x2+=130)skRR(x2,ry+58,72,10,5,"#f3e2a8");
  c.restore();
  skLine(-220,ry+6,980,ry+6,"rgba(255,255,255,.85)",5);
  [70,660].forEach(function(x3,i){skTree(x3,ry-6,1-i*.15,null,347+i*6)});
  var cx=380,cy=ry+34;
  if(obj==="القطار"){
   c.save();c.strokeStyle="#6b7a86";c.lineWidth=7;
   c.beginPath();c.moveTo(-220,ry+86);c.lineTo(980,ry+86);c.stroke();
   c.strokeStyle="#4a3226";c.lineWidth=9;
   var off2=((t*(160+p.speed*460))%64);
   for(var x4=-100-off2;x4<900;x4+=64){c.beginPath();
    c.moveTo(x4,ry+74);c.lineTo(x4+10,ry+100);c.stroke()}
   c.restore();
   [0,-268].forEach(function(o,idx){
    var x5=cx+o+90;
    skShadow(x5,ry+92,150,13,.45);
    var g=c.createLinearGradient(0,ry-120,0,ry+60);
    g.addColorStop(0,idx?"#3d7a9e":"#2c6ba8");g.addColorStop(1,"#17405e");
    skRR(x5-132,ry-116,264,158,20,g,"rgba(190,225,250,.6)",2);
    skRR(x5-132,ry+8,264,22,8,"#e8a020");
    for(var w=0;w<5;w++)skRR(x5-112+w*48,ry-92,36,48,9,"#bfe6f5","rgba(20,50,80,.7)",2);
    if(!idx){skRR(x5+86,ry-100,42,66,10,"#8fd4f5","rgba(20,50,80,.8)",2);
     skCircle(x5+128,ry-6,13,"#ffe9a8");
     skGlow2(x5+140,ry-6,70,"rgba(255,230,160,.9)",.8)}
    [-86,-38,44,92].forEach(function(wx){
     skCircle(x5+wx,ry+62,25,"#222e36","#5d6b7a");
     skCircle(x5+wx,ry+62,9,"#8a97a8")})});
  }else if(obj==="الطائرة"){
   var py=216+Math.sin(t*1.2)*10;
   c.save();c.translate(cx,py);
   skShadow(30,252,170,16,.3);
   var g2=c.createLinearGradient(0,-42,0,42);
   g2.addColorStop(0,"#ffffff");g2.addColorStop(.6,"#c8d6e2");g2.addColorStop(1,"#8fa4b8");
   c.fillStyle=g2;c.beginPath();
   c.moveTo(-210,-8);
   c.bezierCurveTo(-120,-38,90,-42,186,-20);
   c.bezierCurveTo(232,-10,232,8,186,18);
   c.bezierCurveTo(80,40,-130,34,-210,8);
   c.closePath();c.fill();
   skPoly([[-196,-10],[-238,-96],[-196,-100],[-150,-24]],"#2c6ba8");
   skPoly([[-24,8],[44,8],[96,104],[38,108]],"#aebfd0","rgba(90,115,140,.7)",2);
   skPoly([[-10,-12],[34,-12],[74,-84],[30,-86]],"#8fa4b8");
   skRR(-196,8,392,13,6,"#2c6ba8");
   for(var w2=0;w2<15;w2++)skEllipse(-150+w2*22,-8,7,9,"#274a66");
   skEllipse(188,-12,24,11,"#1d3a52",null,-.12);
   [[30,66],[66,44]].forEach(function(e){
    skEllipse(e[0],e[1],34,17,"#5d6b7a");
    skEllipse(e[0]+24,e[1],9,14,"#141c24")});
   c.restore();
   for(var i5=0;i5<26;i5++){var u5=i5/26;
    skCircle(cx-220-u5*240,py+16+Math.sin(u5*9+t*3)*9,5+u5*20,
      "rgba(255,255,255,"+(.75-u5*.6)+")")}
   cy=py;
  }else{
   /* سيارة */
   skShadow(cx,ry+92,205,17,.5);
   c.save();c.translate(cx,cy+Math.sin(t*16)*1.6);
   var g3=c.createLinearGradient(0,-110,0,50);
   g3.addColorStop(0,"#e8564a");g3.addColorStop(.45,"#c23a2e");g3.addColorStop(1,"#7e1c18");
   c.fillStyle=g3;c.beginPath();
   c.moveTo(-196,36);
   c.bezierCurveTo(-202,-6,-178,-24,-128,-34);
   c.bezierCurveTo(-96,-86,-52,-108,6,-108);
   c.bezierCurveTo(72,-108,112,-82,140,-40);
   c.bezierCurveTo(188,-30,206,-8,202,24);
   c.bezierCurveTo(200,44,182,50,150,50);
   c.lineTo(-160,50);
   c.bezierCurveTo(-188,50,-194,46,-196,36);
   c.closePath();c.fill();
   var wg2=c.createLinearGradient(0,-104,0,-36);
   wg2.addColorStop(0,"#c8ecfa");wg2.addColorStop(1,"#3d6b8a");
   c.fillStyle=wg2;c.beginPath();
   c.moveTo(-112,-38);
   c.bezierCurveTo(-84,-82,-48,-98,-6,-98);
   c.lineTo(-6,-38);c.closePath();c.fill();
   c.beginPath();c.moveTo(8,-98);
   c.bezierCurveTo(62,-98,98,-76,122,-38);
   c.lineTo(8,-38);c.closePath();c.fill();
   c.save();c.globalAlpha=.55;c.fillStyle="#ffffff";
   c.beginPath();c.moveTo(-70,-96);c.lineTo(-24,-96);
   c.lineTo(-66,-40);c.lineTo(-98,-40);c.closePath();c.fill();c.restore();
   skRR(-190,12,386,9,5,"rgba(255,220,200,.55)");
   skEllipse(188,-6,20,11,"#ffe9a8",null,-.2);
   skEllipse(-192,-2,12,9,"#ff6a5a");
   skRR(30,-24,38,9,5,"#7e1c18");skRR(-78,-24,38,9,5,"#7e1c18");
   [-128,128].forEach(function(wx){
    skCircle(wx,50,46,"#14181e");
    skCircle(wx,50,44,null,"rgba(90,100,115,.8)");
    skCircle(wx,50,27,"#c8d4dc","#7a8896");
    c.save();c.translate(wx,50);c.rotate(t*(4+p.speed*17));
    c.strokeStyle="#5d6b7a";c.lineWidth=8;c.lineCap="round";
    for(var k=0;k<5;k++){c.beginPath();c.moveTo(0,0);
     c.lineTo(Math.cos(k*1.257)*24,Math.sin(k*1.257)*24);c.stroke()}
    c.restore();skCircle(wx,50,8,"#33454f")});
   c.restore();
   /* خطوط سرعة */
   c.save();c.strokeStyle="rgba(255,255,255,.75)";c.lineCap="round";
   for(var i6=0;i6<12;i6++){
    var y6=cy-96+i6*15,l=30+p.speed*110+((i6*37)%40);
    var x6=cx-220-((t*420+i6*83)%180);
    c.lineWidth=3.4;c.beginPath();c.moveTo(x6,y6);c.lineTo(x6+l,y6);c.stroke()}
   c.restore()}
  /* عداد سرعة */
  var mx=656,my=168;
  c.save();c.shadowColor="rgba(0,0,0,.45)";c.shadowBlur=18;
  skCircle(mx,my,78,"#17242e","rgba(190,225,250,.7)");c.restore();
  skCircle(mx,my,66,"#0e1822");
  for(var k3=0;k3<=12;k3++){var a6=2.35+k3/12*4.55;
   skLine(mx+Math.cos(a6)*52,my+Math.sin(a6)*52,
     mx+Math.cos(a6)*62,my+Math.sin(a6)*62,k3>9?"#ff6a5a":"#bfe0f5",3.4);
   if(k3%2===0)skText(k3*20,mx+Math.cos(a6)*38,my+Math.sin(a6)*38,12.5,"#bfe0f5")}
  var na=2.35+clamp(.12+p.speed*.92,0,1)*4.55;
  skLine(mx,my,mx+Math.cos(na)*56,my+Math.sin(na)*56,"#ff5a42",5);
  skCircle(mx,my,10,"#c8d4dc");
  skText("km/h",mx,my+42,13,"#8fa8bc");
  skTag(obj,cx,cy-168,cx,cy-100);
  skTagIf(m,"السرعة",656,282,mx,my+76,"#ff9a8a");
  skTagIf(m,"التسارع",150,250,240,cy-60);
  skTagIf(m,"المسافة",380,SKH-16,380,ry+70)}
 skQuantityStrip(m,36)}

function skDrawForces(m,p,t){
 var c=C(),incline=skHas(m,"السطح المائل");
 skSky([[0,"#c8dde8"],[.6,"#e2ead8"],[1,"#e8e2d0"]]);
 skSun(96,82,38,t);
 skCloud(520,76,.76,false,359);
 var gy=452;
 c.fillStyle="#7a8a6a";c.fillRect(-220,gy+38,SKW+440,170);
 skGrain(-40,gy+38,840,120,240,367,"#4d5c42",.3,3.4);
 var ang=incline?.42:0;
 var push=p.strength,fric=p.amount;
 var net=push-fric*.82;
 var slide=incline?clamp(.5+Math.sin(t*.7)*(.16+Math.abs(net)*.2)*(net<0?1:-1),.12,.88):
   .5+Math.sin(t*.8)*clamp(net,-.4,1)*.2;
 /* سطح خشبي بملمس */
 c.save();c.translate(380,gy);c.rotate(-ang);
 var g=c.createLinearGradient(0,0,0,54);
 g.addColorStop(0,"#a9764a");g.addColorStop(.2,"#8a5a34");g.addColorStop(1,"#5c3a20");
 skRR(-380,0,760,54,8,g,"rgba(70,45,24,.8)",2);
 c.save();c.beginPath();c.rect(-380,0,760,54);c.clip();
 c.strokeStyle="rgba(70,45,24,.5)";c.lineWidth=2;
 for(var i=0;i<12;i++){c.beginPath();c.moveTo(-380,6+i*5);
  c.bezierCurveTo(-120,2+i*5,140,12+i*5,380,5+i*5);c.stroke()}
 for(var x=-340;x<380;x+=86){c.beginPath();c.moveTo(x,0);c.lineTo(x,54);c.stroke()}
 c.restore();
 /* خشونة بحسب الاحتكاك */
 for(var i2=0;i2<Math.round(14+fric*90);i2++){
  var R=skRnd(370+i2),x2=-360+R()*720;
  skPoly([[x2,0],[x2+6,-6-fric*9],[x2+13,0]],"rgba(90,64,40,.85)")}
 c.restore();
 if(incline){
  skPoly([[96,gy+38],[664,gy+38],[664,gy-196]],"rgba(120,130,140,.32)",
    "rgba(90,105,120,.6)",2);
  c.save();c.strokeStyle="#33454f";c.lineWidth=3.4;
  c.beginPath();c.arc(664,gy+38,86,3.14,3.14+ang);c.stroke();c.restore();
  var dq=m.quantities.filter(function(q){return /°|درج/.test(q.unit)})[0];
  skTag(dq?dq.raw:"θ",566,gy+6,600,gy+20,"#33454f")}
 /* موضع الجسم على السطح */
 var along=-260+slide*520;
 var bx=380+Math.cos(-ang)*along,by=gy+Math.sin(-ang)*along;
 c.save();c.translate(bx,by);c.rotate(-ang);
 skShadow(0,8,104,13,.5);
 /* صندوق خشبي بألواح ومسامير */
 var w=168,h=132;
 var fg=c.createLinearGradient(0,-h,0,0);
 fg.addColorStop(0,"#c89a64");fg.addColorStop(1,"#8a6238");
 skRR(-w/2,-h,w,h,7,fg,"rgba(80,54,30,.9)",2.6);
 skPoly([[-w/2,-h],[-w/2+34,-h-30],[w/2+34,-h-30],[w/2,-h]],"#dcb47e","rgba(80,54,30,.8)",2);
 skPoly([[w/2,-h],[w/2+34,-h-30],[w/2+34,-30],[w/2,0]],"#7a5632","rgba(70,46,26,.9)",2);
 c.save();c.beginPath();c.rect(-w/2,-h,w,h);c.clip();
 c.strokeStyle="rgba(100,68,38,.65)";c.lineWidth=2.4;
 for(var y=-h+26;y<0;y+=26){c.beginPath();c.moveTo(-w/2,y);
  c.bezierCurveTo(-30,y+5,30,y-5,w/2,y+3);c.stroke()}
 skGrain(-w/2,-h,w,h,90,379,"#6b4826",.22,2.6);
 c.restore();
 c.strokeStyle="#6b4826";c.lineWidth=13;
 [[-w/2+7,-h+7,w/2-7,-7],[w/2-7,-h+7,-w/2+7,-7]].forEach(function(l){
  c.beginPath();c.moveTo(l[0],l[1]);c.lineTo(l[2],l[3]);c.stroke()});
 skRR(-w/2,-h,w,15,6,"#7a5632");skRR(-w/2,-15,w,15,6,"#7a5632");
 skRR(-w/2,-h,15,h,6,"#7a5632");skRR(w/2-15,-h,15,h,6,"#7a5632");
 [[-w/2+8,-h+8],[w/2-8,-h+8],[-w/2+8,-8],[w/2-8,-8]].forEach(function(q){
  skCircle(q[0],q[1],4,"#3a3a42")});
 var mq=m.quantities.filter(function(q){return /كجم|كيلوغرام|kg/.test(q.unit)})[0];
 if(mq){skRR(-46,-h/2-20,92,40,8,"rgba(245,238,222,.94)","rgba(110,82,48,.7)",1.6);
  skText(mq.raw,0,-h/2+1,19,"#4a3220","center",900)}
 c.restore();
 /* حبل وبكرة إن وردا */
 if(skHas(m,"البكرة")||skHas(m,"الشد")){
  var px=680,py=incline?gy-238:180;
  skLine(bx+86,by-90,px,py,"#5a4030",6);
  skLine(px,py,px,py+150+Math.sin(t*.8)*14,"#5a4030",6);
  skCircle(px,py,36,"#8a97a8","#4a5a68");
  skCircle(px,py,26,null,"rgba(60,75,90,.8)");
  skCircle(px,py,8,"#33454f");
  var wy=py+150+Math.sin(t*.8)*14;
  var wg=c.createLinearGradient(px-34,0,px+34,0);
  wg.addColorStop(0,"#5d6b7a");wg.addColorStop(.4,"#93a4b4");wg.addColorStop(1,"#3d4a58");
  skPoly([[px-20,wy],[px+20,wy],[px+36,wy+74],[px-36,wy+74]],wg,"rgba(40,55,70,.8)",2);
  skTagIf(m,"البكرة",px,py-62,px,py-34)}
 /* شخص يدفع */
 if(skHas(m,"قوة الدفع")&&!incline){
  skPerson(bx-196,gy+38,.92,["#3d7a9e","#2c5f7e","#1a3f56"],"#c98d68","gesture",383)}
 /* أسهم القوى بأطوال حقيقية */
 var cx=bx,cy=by-72;
 var L1=70+push*150,L2=50+fric*128;
 skArrow(cx-96-L1,cy,cx-96,cy,"#1d8a5c",7+push*4);
 skTag(L("الدفع","push"),cx-96-L1/2,cy-34,null,null,"#5fe8b8");
 skArrow(cx+30,by-6,cx+30-L2*(net>0?1:-1)*.9,by-6,"#c23a2e",6+fric*4);
 skTag(L("الاحتكاك","friction"),cx+30-L2*.45,by+34,null,null,"#ff9a8a");
 skArrow(cx+58,cy,cx+58,cy+128,"#2c5fa8",7);
 skTag(L("الوزن","weight"),cx+122,cy+74,null,null,"#9ecbff");
 var nx=cx-Math.sin(-ang)*0,ny=by;
 skArrow(cx-58,by,cx-58+Math.sin(ang)*120,by-Math.cos(ang)*132,"#7a4fc0",7);
 skTag(L("العمودية","normal"),cx-132,by-150,null,null,"#c8aef5");
 if(fric>.45&&Math.abs(net)>.1){
  for(var i3=0;i3<16;i3++){var u=((t*1.4+i3/16)%1);
   skCircle(cx-70+((i3*53)%140),by-4-u*26,3.4,"rgba(255,"+Math.round(190-u*90)+",80,"+(1-u)+")")}}
 skTagIf(m,"الصندوق",cx,cy-150,cx,cy-70);
 skTagIf(m,"السطح المائل",150,gy-40,190,gy-10);
 skQuantityStrip(m,36)}

function skDrawPendulum(m,p,t){
 var c=C();
 skSky([[0,"#22303a"],[1,"#141e26"]]);
 skBench(486,true);
 var px=360,py=78,plen=190+p.distance*150;
 /* حامل معدني */
 skTube([[120,486],[120,py],[620,py],[620,486]],10,"#5d707a","rgba(220,240,250,.65)");
 skRR(66,476,110,18,8,"#33454f");skRR(566,476,110,18,8,"#33454f");
 skCircle(px,py,15,"#c8d4dc","#5d6b7a");
 var amp=.28+p.amplitude*.85;
 var period=Math.sqrt(plen/260);
 var th=amp*Math.cos(t*2.2/period);
 var bx=px+Math.sin(th)*plen,by=py+Math.cos(th)*L;
 /* قوس المسار */
 c.save();c.setLineDash([5,9]);c.strokeStyle="rgba(255,217,138,.7)";c.lineWidth=3;
 c.beginPath();c.arc(px,py,plen,1.57-amp,1.57+amp);c.stroke();c.restore();
 skLine(px,py,px,py+plen+56,"rgba(200,225,240,.4)",2.4,[4,8]);
 for(var i=1;i<10;i++){var th2=amp*Math.cos((t-i*.05)*2.2/period);
  c.save();c.globalAlpha=.30-i*.028;
  skCircle(px+Math.sin(th2)*plen,py+Math.cos(th2)*plen,34,"#e8a53c");c.restore()}
 skLine(px,py,bx,by,"#e6eef2",3.6);
 skShadow(bx,492,58,10,.45);
 var g=c.createRadialGradient(bx-13,by-15,4,bx,by,40);
 g.addColorStop(0,"#ffe2a8");g.addColorStop(.45,"#e0a53c");g.addColorStop(1,"#8f5f14");
 skCircle(bx,by,38,g,"rgba(120,80,20,.8)");
 skEllipse(bx-13,by-16,12,7,"rgba(255,255,255,.85)",null,-.6);
 var mq=m.quantities.filter(function(q){return /كجم|كيلوغرام|kg|غرام/.test(q.unit)})[0];
 if(mq)skText(mq.raw,bx,by+2,15,"#4a3208","center",900);
 /* عمودا الطاقة */
 var pe=clamp((1-Math.cos(th))/(1-Math.cos(amp)||1),0,1),ke=1-pe;
 [[664,pe,"#e8a020",L("وضع","PE")],[716,ke,"#2fc4a8",L("حركة","KE")]].forEach(function(b){
  skRR(b[0]-21,170,42,290,9,"rgba(255,255,255,.12)","rgba(255,255,255,.3)",1.6);
  skRR(b[0]-17,460-282*b[1],34,282*b[1],7,b[2]);
  skText(b[3],b[0],486,14.5,"#dbe9f2")});
 skText(L("المجموع ثابت","total is constant"),690,146,14,"#ffd98a");
 skTagIf(m,"البندول",170,170,px-60,py+90);
 skTagIf(m,"الثقل",bx,by+74,bx,by+38);
 skTagIf(m,"زمن الدورة",170,430,px,py+plen+40);
 skQuantityStrip(m,36)}

function skDrawWaves(m,p,t){
 var c=C();
 var sound=skHas(m,"الصوت")||skHas(m,"مكبر الصوت")||skHas(m,"الأذن");
 var freq=.6+p.speed*2.2,amp=26+p.amplitude*86;
 if(sound){
  skSky([[0,"#1a2432"],[1,"#101722"]]);
  /* جزيئات هواء تتضاغط وتتخلخل */
  for(var i=0;i<26;i++)for(var j=0;j<9;j++){
   var x0=196+i*20,y0=110+j*42;
   var ph=(x0-196)/560*freq*6.284-t*6;
   var dx=Math.sin(ph)*15*(0.4+p.amplitude);
   var dense=(Math.cos(ph)+1)/2;
   skCircle(x0+dx,y0+Math.sin(i*3+j)*6,3.6+dense*2.6,
     "rgba("+(140+Math.round(dense*90))+","+(200+Math.round(dense*40))+",255,"+(.35+dense*.6)+")")}
  /* مكبر صوت */
  var sx=112,sy=272,pulse=Math.sin(t*6)*7*(0.4+p.amplitude);
  c.save();c.shadowColor="rgba(0,0,0,.55)";c.shadowBlur=22;c.shadowOffsetY=10;
  var g=c.createLinearGradient(sx-70,0,sx+70,0);
  g.addColorStop(0,"#2c2c34");g.addColorStop(1,"#4a4a56");
  skRR(sx-72,sy-132,136,264,18,g,"rgba(190,210,230,.4)",2);c.restore();
  [[sy+44,66],[sy-78,34]].forEach(function(q,idx){
   skCircle(sx,q[0],q[1],"#14181e","#5d6b7a");
   var cg=c.createRadialGradient(sx-10,q[0]-10,4,sx,q[0],q[1]);
   cg.addColorStop(0,"#5d6b7a");cg.addColorStop(.7,"#2c3642");cg.addColorStop(1,"#14181e");
   skCircle(sx,q[0],q[1]-9+(idx?0:pulse*.4),cg);
   skCircle(sx,q[0],q[1]*.34,"#7d8b96","rgba(200,220,240,.6)");
   c.save();c.strokeStyle="rgba(160,180,200,.4)";c.lineWidth=2.4;
   [.55,.76,.92].forEach(function(f){c.beginPath();
     c.arc(sx,q[0],q[1]*f,0,6.284);c.stroke()});
   c.restore()});
  /* أقواس ضغط */
  for(var k=0;k<6;k++){
   var u=((t*.42*(0.5+p.speed)+k/6)%1);
   c.save();c.globalAlpha=(1-u)*.85;
   c.strokeStyle="#7fc8ff";c.lineWidth=5-u*2.6;c.lineCap="round";
   c.beginPath();c.arc(sx+40,sy,50+u*430,-.92,.92);c.stroke();c.restore()}
  /* أذن */
  if(skHas(m,"الأذن")){
   var ex=682,ey=272;
   var eg=c.createRadialGradient(ex-16,ey-30,6,ex,ey,96);
   eg.addColorStop(0,"#f2c9a4");eg.addColorStop(1,"#c98d68");
   c.save();c.fillStyle=eg;c.beginPath();
   c.moveTo(ex-14,ey-96);
   c.bezierCurveTo(ex+62,ey-100,ex+80,ey-30,ex+58,ey+26);
   c.bezierCurveTo(ex+44,ey+66,ex+30,ey+104,ex-2,ey+104);
   c.bezierCurveTo(ex-38,ey+104,ex-34,ey+52,ex-40,ey+10);
   c.bezierCurveTo(ex-48,ey-40,ex-52,ey-90,ex-14,ey-96);
   c.closePath();c.fill();c.restore();
   c.save();c.strokeStyle="rgba(150,100,70,.75)";c.lineWidth=6;c.lineCap="round";
   c.beginPath();c.arc(ex+4,ey-16,52,-1.9,1.6);c.stroke();
   c.beginPath();c.arc(ex+2,ey-6,30,-1.6,2.2);c.stroke();
   c.restore();
   skEllipse(ex-2,ey+6,13,19,"#6b4630");
   skTag("الأذن",682,428,682,380)}
  skTagIf(m,"مكبر الصوت",112,462,112,408);
  skTag(L("تضاغط","compression"),330,74,330,120,"#7fc8ff");
  skTag(L("تخلخل","rarefaction"),520,74,520,120,"#9db8d4");
 }else{
  skSky([[0,"#8ec8e8"],[.42,"#c8e6f0"],[1,"#c8e6f0"]]);
  skSun(96,78,38,t);
  skCloud(560,72,.78,false,389);
  var wl=330-p.speed*190;
  function surf(x){return 286+Math.sin((x/wl)*6.284-t*4.4)*amp+
    Math.sin(x*.021-t*2.2)*amp*.16}
  /* جسم الماء بعمق */
  var g2=c.createLinearGradient(0,240,0,560);
  g2.addColorStop(0,"#3da8c8");g2.addColorStop(.4,"#1d7a9e");g2.addColorStop(1,"#0c4260");
  c.save();c.fillStyle=g2;c.beginPath();
  c.moveTo(-220,surf(-220));
  for(var x=-220;x<=980;x+=8)c.lineTo(x,surf(x));
  c.lineTo(980,660);c.lineTo(-220,660);c.closePath();c.fill();
  c.clip();
  for(var i2=0;i2<9;i2++){
   c.save();c.globalAlpha=.13;c.fillStyle="#dff6ff";
   c.beginPath();
   var bx=60+i2*86+Math.sin(t+i2)*16;
   c.moveTo(bx,250);c.lineTo(bx+34,250);c.lineTo(bx+96,580);c.lineTo(bx+30,580);
   c.closePath();c.fill();c.restore()}
  skGrain(-40,300,840,240,240,397,"#bfeaff",.2,2.6);
  /* أسماك وقاع */
  c.fillStyle="#c8b088";c.beginPath();
  c.moveTo(-220,540);c.bezierCurveTo(180,506,460,548,980,520);
  c.lineTo(980,660);c.lineTo(-220,660);c.closePath();c.fill();
  for(var f=0;f<7;f++){
   var fx=((t*(26+f*7)+f*150)%860)-50,fy=410+((f*53)%90)+Math.sin(t*2+f)*8;
   c.save();c.translate(fx,fy);c.scale(f%2?-1:1,1);
   skEllipse(0,0,30,12,f%2?"#e8a53c":"#5fb8c8");
   skPoly([[-28,0],[-48,-14],[-44,0],[-48,14]],f%2?"#b87a24":"#2c7a8e");
   skCircle(18,-3,3.4,"#10222c");c.restore()}
  c.restore();
  /* رغوة على القمم */
  c.save();
  for(var x3=-40;x3<820;x3+=9){
   var y3=surf(x3),h=(286-y3)/Math.max(1,amp);
   if(h>.42){c.globalAlpha=clamp((h-.42)*1.8,0,1);
    skEllipse(x3,y3-3,10,4.6,"#ffffff");
    skCircle(x3+6,y3-9-h*7,3.6,"rgba(255,255,255,.9)")}}
  c.restore();
  skCurve(Array.from({length:90},function(_,i){var x=-60+i*10;return [x,surf(x)]}),
    "rgba(230,250,255,.92)",3.6);
  /* عوامة تصعد وتهبط في مكانها */
  var bx2=560,by2=surf(bx2);
  var slope=(surf(bx2+14)-surf(bx2-14))/28;
  c.save();c.translate(bx2,by2);c.rotate(Math.atan(slope)*.8);
  skEllipse(0,6,46,15,"rgba(10,50,75,.4)");
  skPoly([[-34,4],[34,4],[22,-30],[-22,-30]],"#e04a30","rgba(130,35,25,.8)",2);
  skRR(-34,-12,68,13,6,"#ffffff");
  skLine(0,-30,0,-86,"#5d6b7a",5);
  skGlow2(0,-96,44,"rgba(255,120,80,.95)",.6+Math.abs(Math.sin(t*3))*.4);
  skCircle(0,-96,11,"#ff6a42","rgba(255,220,200,.9)");
  c.restore();
  skLine(bx2,by2+16,bx2,532,"rgba(220,240,250,.55)",3,[6,8]);
  /* قياسات: طول موجي وسعة */
  var c1=150+((t*4.4*wl/6.284)%wl)*0;
  var peakX=170;
  for(var x4=60;x4<340;x4+=2)if(surf(x4)<surf(peakX))peakX=x4;
  var py=surf(peakX);
  skLine(peakX,py-52,peakX+wl,py-52,"#173a4d",3.6);
  skLine(peakX,py-64,peakX,py-40,"#173a4d",3.6);
  skLine(peakX+wl,py-64,peakX+wl,py-40,"#173a4d",3.6);
  skTag(skHas(m,"الطول الموجي")?"الطول الموجي λ":"λ",peakX+wl/2,py-86,peakX+wl/2,py-56,"#173a4d");
  skLine(peakX-34,286,peakX-34,py,"#c23a2e",4);
  skArrow(peakX-34,286,peakX-34,py+4,"#c23a2e",4);
  skTag(skHas(m,"السعة")?"السعة":"A",peakX-84,(286+py)/2,peakX-36,(286+py)/2,"#ff9a8a");
  skLine(40,286,720,286,"rgba(255,255,255,.55)",2.4,[7,9]);
  skTagIf(m,"القمة",peakX+70,py-16,peakX,py);
  skTagIf(m,"التردد",680,170,620,230);
  skTagIf(m,"الموجة",150,470,200,360)}
 skQuantityStrip(m,SKH-14)}

function skDrawOptics(m,p,t){
 var c=C();
 var prism=skHas(m,"المنشور")||skHas(m,"الطيف");
 skSky([[0,"#101722"],[1,"#0a0f18"]]);
 skBench(472,false);
 if(prism){
  /* شعاع أبيض ينكسر طيفاً */
  skRR(36,190,86,86,14,"#33454f","rgba(190,225,250,.5)",2);
  skCircle(122,233,22,"#ffe9a8");
  skGlow2(122,233,80,"rgba(255,240,190,.95)",.95);
  c.save();c.globalAlpha=.92;
  skPoly([[126,222],[340,246],[340,268],[126,246]],"rgba(255,250,230,.92)");
  c.restore();
  var cols=["#e03a2e","#f08a1d","#f0d030","#3fae5a","#2c8ae0","#5a4fc0","#9e3dc0"];
  cols.forEach(function(col,i){
   var spread=.5+p.strength*1.1;
   var y=270+i*26*spread;
   c.save();c.globalAlpha=.82;
   skPoly([[404,262+i*4],[712,y-11],[712,y+13],[404,272+i*4]],col);
   c.restore()});
  /* منشور زجاجي */
  var g=c.createLinearGradient(300,150,460,380);
  g.addColorStop(0,"rgba(220,245,255,.85)");g.addColorStop(.5,"rgba(150,200,235,.42)");
  g.addColorStop(1,"rgba(90,140,190,.6)");
  skPoly([[380,132],[478,392],[282,392]],g,"rgba(225,250,255,.95)",3.4);
  skPoly([[380,132],[380,392],[282,392]],"rgba(255,255,255,.20)");
  skLine(380,132,380,392,"rgba(255,255,255,.55)",2.4);
  skEllipse(340,220,14,52,"rgba(255,255,255,.55)",null,.4);
  skRR(706,180,18,300,7,"#e8e2d4","rgba(160,150,130,.8)",2);
  skTagIf(m,"المنشور",380,440,380,392);
  skTagIf(m,"الطيف",620,120,660,250,"#ffd98a");
  skTag(L("ضوء أبيض","white light"),170,160,210,226);
  skQuantityStrip(m,SKH-14);return}
 /* مقعد ضوئي: شمعة وعدسة وصورة */
 skRR(60,446,640,16,8,"#5d707a","rgba(200,230,250,.5)",2);
 for(var x=80;x<700;x+=40)skLine(x,446,x,462,"rgba(20,35,45,.7)",2.4);
 var lx=400,axis=272;
 var od=150+p.distance*170,ox=lx-od;
 var f=150-p.strength*62;
 var id=clamp(1/Math.max(.0006,1/f-1/od),90,330);
 var ix=lx+id,mag=clamp(id/od,.35,2.1);
 skLine(60,axis,712,axis,"rgba(180,220,245,.45)",2.4,[8,9]);
 /* شمعة */
 skShadow(ox,452,54,9,.5);
 skRR(ox-34,428,68,18,8,"#8a6a30");
 var cg=c.createLinearGradient(ox-17,0,ox+17,0);
 cg.addColorStop(0,"#d8c8a8");cg.addColorStop(.4,"#f7efdc");cg.addColorStop(1,"#b8a482");
 skRR(ox-17,axis+16,34,150,9,cg,"rgba(150,130,100,.7)",1.6);
 skGrain(ox-16,axis+20,32,140,30,401,"#c8b28c",.4,3);
 skEllipse(ox,axis+16,17,6,"#fff6e2");
 skFlame(ox,axis+12,.86,t,.65);
 /* أشعة رئيسية */
 var topY=axis-96,imgY=axis+96*mag;
 [[ox,topY,lx,topY,ix,imgY,"#ffd98a"],
  [ox,topY,lx,axis,ix,imgY,"#7fc8ff"],
  [ox,topY,lx,axis+(axis-topY)*.72,ix,imgY,"#7fe8b8"]].forEach(function(r){
  c.save();c.shadowColor=r[6];c.shadowBlur=9;
  skLine(r[0],r[1],r[2],r[3],r[6],3.4);
  skLine(r[2],r[3],r[4],r[5],r[6],3.4);
  c.restore();
  for(var i=0;i<5;i++){var u=((t*.5+i/5)%1);
   var q=u<.5?[r[0]+(r[2]-r[0])*u*2,r[1]+(r[3]-r[1])*u*2]:
     [r[2]+(r[4]-r[2])*(u-.5)*2,r[3]+(r[5]-r[3])*(u-.5)*2];
   skCircle(q[0],q[1],5,r[6])}});
 /* عدسة محدبة زجاجية */
 var lg=c.createLinearGradient(lx-42,0,lx+42,0);
 lg.addColorStop(0,"rgba(150,210,245,.35)");lg.addColorStop(.5,"rgba(225,250,255,.82)");
 lg.addColorStop(1,"rgba(130,190,235,.4)");
 c.save();c.fillStyle=lg;c.beginPath();
 c.moveTo(lx,axis-168);
 c.bezierCurveTo(lx+52,axis-90,lx+52,axis+90,lx,axis+168);
 c.bezierCurveTo(lx-52,axis+90,lx-52,axis-90,lx,axis-168);
 c.closePath();c.fill();
 c.strokeStyle="rgba(225,250,255,.95)";c.lineWidth=3.4;c.stroke();c.restore();
 skEllipse(lx-18,axis-86,9,52,"rgba(255,255,255,.75)",null,.16);
 skTube([[lx,axis+168],[lx,446]],8,"#5d707a");
 skRR(lx-42,436,84,14,7,"#33454f");
 /* بؤرتان */
 [lx-f,lx+f].forEach(function(fx){
  skGlow2(fx,axis,36,"rgba(255,217,138,.95)",.9);
  skCircle(fx,axis,6,"#ffd98a");
  skText("F",fx,axis+30,17,"#ffd98a","center",900)});
 /* شاشة وصورة مقلوبة */
 skRR(ix-6,120,16,330,7,"#e8e2d4","rgba(160,150,130,.85)",2);
 skTube([[ix+2,450],[ix+2,446]],8,"#5d707a");
 c.save();c.translate(ix-12,axis);c.scale(1,-1);c.globalAlpha=.92;
 var ih=150*mag;
 skRR(-13,16*mag,26,ih*.72,8,"rgba(240,220,190,.92)");
 c.restore();
 c.save();c.translate(ix-12,imgY);c.scale(1,-1);
 skFlame(0,10,.86*mag,t+1.4,.6);c.restore();
 skTagIf(m,"الشمعة",ox,86,ox,topY-16,"#ffd98a");
 skTag(skPick(m,["العدسة المحدبة","العدسة المقعرة","العدسة"])||"العدسة",lx,74,lx,axis-168);
 skTagIf(m,"الصورة",ix,86,ix-8,140);
 skTagIf(m,"البؤرة",lx+f,axis+74,lx+f,axis+10,"#ffd98a");
 skTagIf(m,"الأشعة",250,150,280,topY+30);
 skQuantityStrip(m,SKH-14)}


/* ---------- الفضاء والأرض والتاريخ والأدب ---------- */
var SK_PLANET={"عطارد":["#b8a48e",13,.24],"الزهرة":["#e8bd76",19,.34],
"الأرض":["#3d8fe0",20,.46],"المريخ":["#cf6a3e",17,.58],
"المشتري":["#d9b48c",38,.74],"زحل":["#e3d09c",33,.86],
"أورانوس":["#8fd6d2",25,.95],"نبتون":["#5b7de0",24,1.04]};
function skPlanetAt(name,x,y,r,t){
 var c=C(),info=SK_PLANET[name]||["#9db8d4",20,.5];
 if(name==="زحل"){
  c.save();c.translate(x,y);c.rotate(-.28);
  [1.5,1.86,2.2].forEach(function(f,i){
   c.strokeStyle="rgba(232,214,170,"+(.9-i*.2)+")";c.lineWidth=r*(.24-i*.05);
   c.beginPath();c.ellipse(0,0,r*f,r*f*.3,0,3.14,6.284);c.stroke()});
  c.restore()}
 skSphere2(x,y,r,info[0]);
 c.save();c.beginPath();c.arc(x,y,r,0,6.284);c.clip();
 if(name==="الأرض"){
  c.fillStyle="#2f8a52";
  [[-.34,-.18,.46,.58,.5],[.42,.3,.36,.42,-.4],[.1,-.62,.5,.3,.2],[-.6,.5,.3,.26,0]]
  .forEach(function(q){c.beginPath();
   c.ellipse(x+q[0]*r+Math.sin(t*.1)*4,y+q[1]*r,q[2]*r,q[3]*r,q[4],0,6.284);c.fill()});
  c.fillStyle="rgba(255,255,255,.92)";
  c.beginPath();c.ellipse(x,y-r*.88,r*.72,r*.24,0,0,6.284);c.fill();
  c.beginPath();c.ellipse(x,y+r*.92,r*.6,r*.18,0,0,6.284);c.fill();
  skGrain(x-r,y-r,r*2,r*2,34,409,"#ffffff",.55,r*.12);
 }else if(name==="المشتري"||name==="زحل"||name==="أورانوس"){
  var bands=name==="المشتري"?["#b8875c","#f0dec3","#c89a6c","#e8d0ae","#a9764a"]:
    ["rgba(255,255,255,.35)","rgba(120,110,80,.3)","rgba(255,255,255,.28)","rgba(120,110,80,.24)"];
  bands.forEach(function(col,i){
   c.fillStyle=col;
   c.fillRect(x-r,y-r+i*(r*2/bands.length)+Math.sin(i*3)*3,r*2,r*2/bands.length*.72)});
  if(name==="المشتري")skEllipse(x+r*.32,y+r*.3,r*.34,r*.19,"#c45032","rgba(255,220,200,.6)");
 }else if(name==="المريخ"){
  skGrain(x-r,y-r,r*2,r*2,70,419,"#8f3d1e",.4,r*.14);
  c.fillStyle="rgba(255,240,230,.92)";
  c.beginPath();c.ellipse(x,y-r*.9,r*.5,r*.17,0,0,6.284);c.fill();
  skCircle(x-r*.3,y+r*.1,r*.2,"rgba(120,55,30,.7)");
 }else if(name==="عطارد"){
  var R=skRnd(421);
  for(var i=0;i<26;i++){var cx=x+(R()-.5)*r*1.7,cy=y+(R()-.5)*r*1.7,cr=2+R()*r*.2;
   skCircle(cx,cy,cr,"rgba(110,95,80,.75)","rgba(230,220,205,.6)")}
 }else if(name==="الزهرة"){
  c.strokeStyle="rgba(255,236,200,.6)";c.lineWidth=r*.16;c.lineCap="round";
  for(var j=0;j<6;j++){c.beginPath();
   c.arc(x,y,r*(.3+j*.13),j*1.2+t*.08,j*1.2+3.4+t*.08);c.stroke()}
 }else skGrain(x-r,y-r,r*2,r*2,40,431,"rgba(255,255,255,.7)",.3,r*.12);
 var sh=c.createLinearGradient(x-r,y,x+r,y);
 sh.addColorStop(0,"rgba(255,255,255,.16)");sh.addColorStop(.62,"rgba(0,0,0,0)");
 sh.addColorStop(1,"rgba(2,6,18,.72)");
 c.fillStyle=sh;c.fillRect(x-r,y-r,r*2,r*2);
 c.restore();
 if(name==="زحل"){
  c.save();c.translate(x,y);c.rotate(-.28);
  [1.5,1.86,2.2].forEach(function(f,i){
   c.strokeStyle="rgba(240,224,186,"+(.95-i*.18)+")";c.lineWidth=r*(.24-i*.05);
   c.beginPath();c.ellipse(0,0,r*f,r*f*.3,0,0,3.14);c.stroke()});
  c.restore()}}
function skDrawAstronomy(m,p,t){
 var c=C();
 skSky([[0,"#03060f"],[.6,"#071224"],[1,"#0a1a30"]]);
 /* نجوم وسديم */
 var R=skRnd(433);
 for(var i=0;i<260;i++){var x=R()*SKW,y=R()*SKH,r=.6+R()*1.9;
  c.save();c.globalAlpha=.35+R()*.65*(.6+.4*Math.sin(t*1.6+i));
  c.fillStyle=i%9?"#dcecff":"#ffd98a";
  c.beginPath();c.arc(x,y,r,0,6.284);c.fill();
  if(r>2){c.globalAlpha*=.35;c.beginPath();c.arc(x,y,r*3.4,0,6.284);c.fill()}
  c.restore()}
 [[180,120,"rgba(90,70,180,.5)"],[620,420,"rgba(30,110,150,.45)"],
  [660,100,"rgba(180,70,90,.32)"]].forEach(function(q){
  skGlow2(q[0],q[1],210,q[2],.55)});
 var eclipse=skHas(m,"الكسوف")||skHas(m,"الخسوف");
 var phases=skHas(m,"أطوار القمر");
 if(eclipse){
  skSun(104,272,86,t);
  var mx=392+Math.sin(t*.5)*22;
  /* مخروط الظل */
  c.save();
  var g=c.createLinearGradient(mx,0,700,0);
  g.addColorStop(0,"rgba(4,8,18,.92)");g.addColorStop(1,"rgba(4,8,18,.35)");
  skPoly([[mx,232],[700,262],[700,286],[mx,314]],g);
  c.globalAlpha=.4;
  skPoly([[mx,226],[700,214],[700,334],[mx,320]],"rgba(10,16,32,.6)");
  c.restore();
  c.save();c.globalAlpha=.5;
  skPoly([[180,206],[mx-30,238],[mx-30,308],[180,340]],"rgba(255,225,160,.35)");
  c.restore();
  skSphere2(mx,273,44,"#c8ccd2");
  skGrain(mx-40,233,80,80,50,439,"#7a808c",.5,5);
  c.save();c.beginPath();c.arc(mx,273,44,0,6.284);c.clip();
  c.fillStyle="rgba(3,6,14,.82)";c.fillRect(mx+2,226,48,96);c.restore();
  skPlanetAt("الأرض",668,274,74,t);
  skCircle(600,274,13,"rgba(3,6,14,.92)");
  skTag("الشمس",104,412,104,360,"#ffd98a");
  skTag("القمر",mx,380,mx,318);
  skTag("الأرض",668,404,668,350);
  skTag(skHas(m,"الخسوف")?"الخسوف":"ظل القمر على الأرض",560,196,600,262,"#ffd98a");
  skQuantityStrip(m,SKH-14);return}
 if(phases){
  skPlanetAt("الأرض",380,272,74,t);
  skSun(742,272,58,t,false);
  c.save();c.strokeStyle="rgba(150,195,240,.5)";c.lineWidth=2.4;c.setLineDash([6,9]);
  c.beginPath();c.ellipse(380,272,238,196,0,0,6.284);c.stroke();c.restore();
  var names=["محاق","هلال","تربيع أول","أحدب","بدر","أحدب","تربيع أخير","هلال"];
  for(var k=0;k<8;k++){
   var a=k/8*6.284+t*.06;
   var x2=380+Math.cos(a)*238,y2=272+Math.sin(a)*196;
   skSphere2(x2,y2,29,"#d4d8de");
   skGrain(x2-26,y2-26,52,52,26,443+k,"#868c98",.45,4);
   c.save();c.beginPath();c.arc(x2,y2,29,0,6.284);c.clip();
   /* النصف المضيء يواجه الشمس دائماً */
   c.fillStyle="rgba(3,6,14,.9)";
   c.fillRect(x2-32,y2-32,32,64);
   var f=Math.cos(a);
   c.beginPath();c.ellipse(x2,y2,Math.abs(f)*29,29,0,0,6.284);
   c.fillStyle=f>0?"rgba(3,6,14,.9)":"#d4d8de";c.fill();
   c.restore();
   if(LL.labels&&k%2===0)skTag(names[k],x2,y2+(y2>272?56:-56),x2,y2+(y2>272?30:-30))}
  skTag("الأرض",380,404,380,348);
  skTagIf(m,"أطوار القمر",380,44,380,90);
  skQuantityStrip(m,SKH-14);return}
 /* مجموعة شمسية بأجرام النص */
 var planets=m.entities.filter(function(e){return SK_PLANET[e.label]})
   .map(function(e){return e.label});
 planets=Object.keys(SK_PLANET).filter(function(n){return planets.indexOf(n)>=0});
 if(!planets.length)planets=["الأرض","المريخ","المشتري","زحل"];
 var cx=380,cy=272;
 var maxR=330*(.82+p.distance*.28);
 var items=[];
 planets.forEach(function(name,i){
  var info=SK_PLANET[name];
  var r=74+ (planets.length===1?.55:i/(planets.length-1))*(maxR-74);
  c.save();c.strokeStyle="rgba(150,195,240,"+(.55-i*.05)+")";c.lineWidth=2.2;
  c.beginPath();c.ellipse(cx,cy,r,r*.68,-.1,0,6.284);c.stroke();c.restore();
  var speed=(.9/(1+i*.85))*(0.3+p.speed*1.5);
  var a=t*speed+i*2.27+m.seed%7;
  var x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*.68-Math.cos(a)*r*.07;
  /* ذيل مدار */
  c.save();c.strokeStyle="rgba(255,217,138,.55)";c.lineWidth=3.4;c.lineCap="round";
  c.beginPath();
  for(var k=0;k<=16;k++){var aa=a-k*.045;
   var qx=cx+Math.cos(aa)*r,qy=cy+Math.sin(aa)*r*.68-Math.cos(aa)*r*.07;
   if(k)c.lineTo(qx,qy);else c.moveTo(qx,qy)}
  c.stroke();c.restore();
  items.push({name:name,x:x,y:y,r:info[1]*(planets.length>5?.82:1.08),depth:Math.sin(a)})});
 items.filter(function(q){return q.depth<0}).forEach(function(q){
  skPlanetAt(q.name,q.x,q.y,q.r,t)});
 skSun(cx,cy,58,t);
 skGrain(cx-56,cy-56,112,112,80,449,"#c85a10",.35,5);
 items.filter(function(q){return q.depth>=0}).forEach(function(q){
  skPlanetAt(q.name,q.x,q.y,q.r,t);
  if(q.name==="الأرض"&&skHas(m,"القمر")){
   var ma=t*2.4;
   skSphere2(q.x+Math.cos(ma)*46,q.y+Math.sin(ma)*30,9,"#d4d8de");
   skTag("القمر",q.x+Math.cos(ma)*46,q.y+Math.sin(ma)*30-34)}});
 items.forEach(function(q){skTag(q.name,q.x,q.y-q.r-30,q.x,q.y-q.r-4)});
 skTagIf(m,"الشمس",cx,cy+102,cx,cy+60,"#ffd98a");
 if(skHas(m,"المذنب")){
  var u=((t*.12)%1.3),x3=60+u*620,y3=90+u*150;
  for(var i3=0;i3<40;i3++){var f=i3/40;
   skCircle(x3-f*190,y3-f*66+Math.sin(i3*3)*9*f,3+f*13,
     "rgba(170,225,255,"+(.75-f*.7)+")")}
  skGlow2(x3,y3,54,"rgba(200,240,255,.95)",.95);
  skSphere2(x3,y3,14,"#c8d8e4");
  skTag("المذنب",x3,y3-46,x3,y3-14)}
 if(skHas(m,"الثقب الأسود")){
  var bx=654,by=112;
  c.save();c.translate(bx,by);c.rotate(-.3);
  for(var i4=0;i4<5;i4++){
   c.strokeStyle=["#ffdf9e","#f0a53c","#d96f1d","#b84a12","#7e2c0c"][i4];
   c.lineWidth=9-i4;
   c.beginPath();c.ellipse(0,0,44+i4*15,(44+i4*15)*.3,0,t*.6+i4,t*.6+i4+4.6);c.stroke()}
  c.restore();
  skCircle(bx,by,36,"#02040a","rgba(255,200,120,.9)");
  skTag("الثقب الأسود",bx,by+84,bx,by+40,"#ffd98a")}
 skTagIf(m,"المجرة",132,60,180,110);
 skQuantityStrip(m,SKH-14)}

function skDrawVolcano(m,p,t){
 var c=C();
 skSky([[0,"#2b2a3d"],[.45,"#6b4a4a"],[.75,"#c87a52"],[1,"#e0a06a"]]);
 skSun(104,120,34,t,false);
 var par=skPar(.7);
 skMountain(-90+par.x,430,330,180,"#5d5566","#463f52",false,457);
 skMountain(520+par.x*.7,436,340,200,"#564e60","#3f384a",false,461);
 var cx=384,peak=196,base=452,press=p.strength;
 /* عمود رماد */
 for(var i=0;i<70;i++){
  var u=((t*(.1+press*.16)+i/70)%1);
  var x=cx+Math.sin(i*7+u*5)*(12+u*130)+u*90;
  var y=peak-10-u*(120+press*90);
  var r=10+u*46;
  c.save();c.globalAlpha=(1-u*.72)*(.4+p.amount*.6);
  var g=c.createRadialGradient(x-r*.3,y-r*.3,2,x,y,r);
  g.addColorStop(0,i%3?"#8a7f7a":"#5d5250");g.addColorStop(1,"rgba(70,60,60,.15)");
  skCircle(x,y,r,g);c.restore()}
 /* قنابل بركانية */
 for(var i2=0;i2<Math.round(8+press*30);i2++){
  var u2=((t*(.4+press*.5)+i2/18)%1);
  var a=-1.57+Math.sin(i2*5.3)*.72;
  var d=(90+press*190)*(0.6+((i2*37)%10)/18);
  var x2=cx+Math.cos(a)*d*u2,y2=peak+Math.sin(a)*d*u2+240*u2*u2;
  skGlow2(x2,y2,26,"rgba(255,150,60,.95)",.9);
  skSphere2(x2,y2,5+((i2*13)%6),"#7e2c14")}
 /* جبل بمقطع */
 var g2=c.createLinearGradient(0,peak,0,base);
 g2.addColorStop(0,"#6b5a52");g2.addColorStop(.5,"#4d403c");g2.addColorStop(1,"#2e2624");
 c.save();c.fillStyle=g2;c.beginPath();
 c.moveTo(cx-292,base);
 c.bezierCurveTo(cx-190,base-40,cx-120,300,cx-64,222);
 c.quadraticCurveTo(cx-44,196,cx-30,peak+6);
 c.quadraticCurveTo(cx,peak+24,cx+30,peak+6);
 c.quadraticCurveTo(cx+48,198,cx+72,228);
 c.bezierCurveTo(cx+130,306,cx+198,base-38,cx+300,base);
 c.closePath();c.fill();c.clip();
 /* طبقات صخرية */
 for(var i3=0;i3<11;i3++){
  c.strokeStyle="rgba("+(i3%2?"200,170,150":"30,22,20")+","+(.16+(i3%3)*.07)+")";
  c.lineWidth=9-(i3%3)*2;
  c.beginPath();
  c.moveTo(cx-300,peak+40+i3*26);
  c.bezierCurveTo(cx-120,peak+18+i3*28,cx+120,peak+18+i3*28,cx+300,peak+42+i3*26);
  c.stroke()}
 skGrain(cx-300,peak,600,280,340,463,"#1d1614",.3,4);
 /* مقطع داخلي: مدخنة وغرفة صهارة */
 c.save();c.beginPath();
 c.moveTo(cx-16,peak+10);
 c.bezierCurveTo(cx-26,300,cx-70,360,cx-104,404);
 c.bezierCurveTo(cx-130,452,cx-60,486,cx,486);
 c.bezierCurveTo(cx+66,486,cx+132,452,cx+102,402);
 c.bezierCurveTo(cx+70,358,cx+26,300,cx+16,peak+10);
 c.closePath();c.clip();
 var mg=c.createLinearGradient(0,peak,0,500);
 mg.addColorStop(0,"#ffd98a");mg.addColorStop(.3,"#f08a1d");
 mg.addColorStop(.7,"#d94a12");mg.addColorStop(1,"#8f2408");
 c.fillStyle=mg;c.fillRect(cx-150,peak,300,310);
 for(var i4=0;i4<60;i4++){
  var u4=((t*(.16+press*.3)+i4/60)%1);
  var x4=cx+Math.sin(i4*6.3)*(10+u4*30)+(u4<.3?(Math.sin(i4*3)*80*(1-u4*3)):0);
  var y4=486-u4*290;
  skCircle(x4,y4,4+((i4*17)%7),"rgba(255,230,170,.92)")}
 skGrain(cx-140,380,280,120,90,467,"#5c1404",.4,6);
 c.restore();
 /* شقوق جانبية */
 [-1,1].forEach(function(s){
  skCurve([[cx+s*30,340],[cx+s*96,318],[cx+s*150,344],[cx+s*196,330]],
    "#e86a1d",7);
  skCurve([[cx+s*30,340],[cx+s*96,318],[cx+s*150,344],[cx+s*196,330]],
    "#ffd98a",2.6)});
 c.restore();
 /* حمم تنساب على السفح */
 [-1,1].forEach(function(s,idx){
  var pts=[];
  for(var i5=0;i5<=12;i5++){var u=i5/12;
   pts.push([cx+s*(26+u*236)+Math.sin(u*9+idx*3)*12,
             peak+16+u*u*230+u*22])}
  skCurve(pts,"rgba(60,18,8,.9)",26);
  skCurve(pts,"#c84010",19);
  skCurve(pts,"#f07a1d",10);
  for(var i6=0;i6<18;i6++){var u6=((t*(.1+press*.2)+i6/18)%1);
   var q=pts[Math.min(12,Math.round(u6*12))];
   skCircle(q[0]+Math.sin(i6*5)*7,q[1],5,"#ffe0a0")}});
 skEllipse(cx,peak+12,34,11,"#ffd98a");
 skGlow2(cx,peak+8,90+press*70,"rgba(255,170,70,.95)",.9);
 /* أرض وأشجار محترقة ورماد هابط */
 c.fillStyle="#3a2f2a";c.fillRect(-220,base,SKW+440,170);
 skGrain(-40,base,840,110,300,479,"#1d1614",.4,4);
 [70,150,640,716].forEach(function(x,i){
  c.save();c.strokeStyle="#241a16";c.lineCap="round";
  function twig(x2,y2,a,l,w,d){if(d<=0)return;
   var x3=x2+Math.cos(a)*l,y3=y2+Math.sin(a)*l;
   c.lineWidth=w;c.beginPath();c.moveTo(x2,y2);c.lineTo(x3,y3);c.stroke();
   twig(x3,y3,a-.5,l*.7,w*.68,d-1);twig(x3,y3,a+.44,l*.72,w*.7,d-1)}
  twig(x,base+34,-1.57,52,8,4);c.restore()});
 for(var i7=0;i7<Math.round(p.amount*150);i7++){
  var R=skRnd(480+i7);
  var x7=(R()*860+t*36)%860-50,y7=(R()*560+t*(30+p.amount*60))%560;
  skCircle(x7,y7,2.4,"rgba(220,210,200,.8)")}
 skTagIf(m,"الفوهة",cx-130,170,cx-26,peak+10);
 skTagIf(m,"الصهارة",cx,526,cx,462,"#ffb06a");
 skTagIf(m,"الحمم",640,392,560,360,"#ff9a6a");
 skTagIf(m,"الرماد",620,74,520,110);
 skTagIf(m,"المدخنة",196,300,cx-30,310);
 skTagIf(m,"الصفائح التكتونية",140,510,200,470);
 skTagIf(m,"البركان",130,200,210,300);
 skQuantityStrip(m,36)}

function skDrawWater(m,p,t){
 var c=C();
 skSky([[0,"#6fb8e0"],[.5,"#b8e0f0"],[1,"#dff0e2"]]);
 skSun(672,84,44,t);
 var par=skPar(.7);
 skMountain(60+par.x,420,380,286,"#6d8f86","#4f7166",true,487);
 skMountain(-70+par.x*.6,436,280,196,"#7d9c92","#5f8076",true,491);
 /* سحابة مطر فوق الجبل */
 var rain=p.amount;
 skCloud(252,96,1.14,rain>.42,499);
 skCloud(430,66,.72,false,503);
 if(rain>.12){
  c.save();c.strokeStyle="rgba(90,170,230,.85)";c.lineWidth=2.6;c.lineCap="round";
  for(var i=0;i<Math.round(24+rain*110);i++){
   var R=skRnd(510+i);
   var x=150+R()*230;
   var y=140+((t*(220+rain*260)+R()*260)%250);
   c.beginPath();c.moveTo(x,y);c.lineTo(x-5,y+17);c.stroke()}
  c.restore()}
 /* بحر */
 var sy=414;
 var g=c.createLinearGradient(0,sy,0,580);
 g.addColorStop(0,"#3da8c8");g.addColorStop(1,"#0f5578");
 c.save();c.fillStyle=g;c.beginPath();
 c.moveTo(430,sy+20);
 for(var x2=430;x2<=980;x2+=10)c.lineTo(x2,sy+Math.sin(x2*.05+t*2.6)*6);
 c.lineTo(980,660);c.lineTo(380,660);
 c.bezierCurveTo(400,520,410,470,430,sy+20);
 c.closePath();c.fill();c.clip();
 c.save();c.strokeStyle="rgba(255,255,255,.65)";c.lineWidth=2.6;
 for(var i2=0;i2<8;i2++){c.beginPath();
  for(var x3=430;x3<820;x3+=12){
   var y3=sy+22+i2*17+Math.sin(x3*.06+t*2.6+i2)*4;
   if(x3===430)c.moveTo(x3,y3);else c.lineTo(x3,y3)}
  c.stroke()}
 c.restore();
 skGrain(430,sy,420,160,120,509,"#bfeaff",.3,3);
 c.restore();
 /* شاطئ وأرض */
 c.fillStyle="#e0c896";c.beginPath();
 c.moveTo(376,660);c.bezierCurveTo(396,520,404,466,436,sy+8);
 c.lineTo(474,sy+16);c.bezierCurveTo(436,480,428,540,420,660);
 c.closePath();c.fill();
 c.fillStyle="#5c8a4a";c.beginPath();
 c.moveTo(-220,660);c.lineTo(-220,436);
 c.bezierCurveTo(60,404,240,436,380,424);
 c.bezierCurveTo(410,424,430,420,446,sy+6);
 c.bezierCurveTo(410,480,398,540,392,660);
 c.closePath();c.fill();
 /* نهر من الثلج إلى البحر */
 var river=[[252,196],[238,266],[282,322],[252,380],[322,418],[408,428],[492,438]];
 skCurve(river,"rgba(30,90,130,.8)",24);
 skCurve(river,"#4db8dc",16);
 skCurve(river,"rgba(220,250,255,.85)",5);
 for(var i3=0;i3<16;i3++){
  var u=((t*.16*(1+rain)+i3/16)%1);
  var seg=Math.min(river.length-2,Math.floor(u*(river.length-1)));
  var f=u*(river.length-1)-seg;
  skEllipse(river[seg][0]+(river[seg+1][0]-river[seg][0])*f,
    river[seg][1]+(river[seg+1][1]-river[seg][1])*f,9,4,"rgba(255,255,255,.92)")}
 [120,176,340].forEach(function(x4,i){skTree(x4,446+i*10,1-i*.12,null,521+i*6)});
 /* مياه جوفية في مقطع التربة */
 c.save();c.beginPath();c.rect(-40,486,430,90);c.clip();
 c.fillStyle="#5c4030";c.fillRect(-40,486,430,90);
 skGrain(-40,486,430,90,220,523,"#2c1d14",.4,4);
 c.fillStyle="#2c7a9e";c.beginPath();
 c.moveTo(-40,540);
 c.bezierCurveTo(90,518,240,548,390,528);
 c.lineTo(390,580);c.lineTo(-40,580);c.closePath();c.fill();
 c.restore();
 skLine(-40,486,392,486,"rgba(60,40,26,.7)",3.4);
 /* تبخر: بخار يصعد من البحر */
 for(var i4=0;i4<Math.round(10+p.strength*30);i4++){
  var u4=((t*(.12+p.strength*.2)+i4/24)%1);
  var x5=500+((i4*47)%250)+Math.sin(u4*7+i4)*20;
  var y5=sy-6-u4*250;
  c.save();c.globalAlpha=(1-u4)*.85;
  skCircle(x5,y5,7+u4*20,"rgba(255,255,255,.9)");c.restore()}
 skArrow(612,386,612,232,"rgba(255,190,70,.95)",6,-26);
 skArrow(430,150,330,112,"rgba(255,255,255,.92)",5,-22);
 skTagIf(m,"التبخر",676,306,618,300,"#ffd98a");
 skTagIf(m,"التكاثف",252,36,252,74);
 skTagIf(m,"الهطول",120,250,190,240,"#7fc8ff");
 skTagIf(m,"النهر",330,352,282,340);
 skTagIf(m,"البحر",640,492,620,460);
 skTagIf(m,"المياه الجوفية",170,562,170,540);
 skTagIf(m,"الثلج",360,150,272,170);
 skTagIf(m,"النتح",420,392,350,410);
 skTagIf(m,"الشمس",672,176,672,130,"#ffd98a");
 skQuantityStrip(m,36)}

function skDrawGeography(m,p,t){
 var c=C();
 var sunY=180-p.progress*120;
 skSky([[0,p.progress>.5?"#6fb8e0":"#8a7a9e"],[.5,"#c8e0ea"],[1,"#e8e6d2"]]);
 skSun(660,sunY,40,t);
 var par=skPar(.8);
 skMountain(-70+par.x,408,360,250,"#7a8a7e","#5a6b60",skHas(m,"الجبال"),541);
 skMountain(180+par.x*.7,416,330,206,"#6b7f72","#4d5f54",false,547);
 skCloud(330+Math.sin(t*.14)*22,84,.82,skHas(m,"الأمطار"),557);
 if(skHas(m,"الأمطار")){
  c.save();c.strokeStyle="rgba(90,170,230,.8)";c.lineWidth=2.6;c.lineCap="round";
  for(var i=0;i<70;i++){var R=skRnd(560+i);
   var x=230+R()*220,y=130+((t*280+R()*240)%230);
   c.beginPath();c.moveTo(x,y);c.lineTo(x-5,y+16);c.stroke()}
  c.restore()}
 /* سهل مزرع بحقول */
 c.fillStyle="#6b9a52";c.beginPath();
 c.moveTo(-220,660);c.lineTo(-220,424);
 c.bezierCurveTo(120,396,320,430,520,414);
 c.bezierCurveTo(660,404,760,420,980,410);
 c.lineTo(980,660);c.closePath();c.fill();
 var fields=["#8ab864","#c8b264","#5c8a4a","#a8c46a","#d8c47a","#4d7a3c"];
 for(var f=0;f<6;f++){
  var x0=-40+f*92;
  c.save();c.fillStyle=fields[f];c.beginPath();
  c.moveTo(x0+40,428);c.lineTo(x0+128,424);
  c.lineTo(x0+168,580);c.lineTo(x0-30,580);
  c.closePath();c.fill();
  c.strokeStyle="rgba(70,90,50,.55)";c.lineWidth=2.4;
  for(var r=0;r<9;r++){c.beginPath();
   c.moveTo(x0+44+r*10,428);c.lineTo(x0-16+r*21,580);c.stroke()}
  c.restore()}
 /* نهر متعرج ببحيرات هلالية */
 var river=[[262,232],[300,306],[246,366],[330,414],[300,478],[410,512],[560,500],[700,532]];
 skCurve(river,"rgba(30,90,130,.85)",30);
 skCurve(river,"#4db8dc",21);
 skCurve(river,"rgba(225,250,255,.9)",6);
 for(var i2=0;i2<14;i2++){
  var u=((t*.12*(1+p.amount)+i2/14)%1);
  var seg=Math.min(river.length-2,Math.floor(u*(river.length-1)));
  var ff=u*(river.length-1)-seg;
  skEllipse(river[seg][0]+(river[seg+1][0]-river[seg][0])*ff,
    river[seg][1]+(river[seg+1][1]-river[seg][1])*ff,11,4.6,"rgba(255,255,255,.92)")}
 /* صحراء إن ذكرها النص */
 if(skHas(m,"الصحراء")){
  c.save();c.beginPath();c.rect(520,330,300,180);c.clip();
  var dg=c.createLinearGradient(0,330,0,510);
  dg.addColorStop(0,"#e8c882");dg.addColorStop(1,"#c89858");
  c.fillStyle=dg;c.fillRect(520,330,300,180);
  [[560,430,190,70],[680,470,220,86],[600,380,160,52]].forEach(function(q,i){
   c.fillStyle=i%2?"#dcb472":"#e8cc8e";c.beginPath();
   c.moveTo(q[0]-q[2]/2,q[1]);
   c.bezierCurveTo(q[0]-q[2]*.2,q[1]-q[3],q[0]+q[2]*.16,q[1]-q[3],q[0]+q[2]/2,q[1]);
   c.closePath();c.fill();
   c.fillStyle="rgba(160,115,62,.55)";c.beginPath();
   c.moveTo(q[0]+q[2]*.1,q[1]-q[3]*.94);
   c.bezierCurveTo(q[0]+q[2]*.2,q[1]-q[3]*.4,q[0]+q[2]*.3,q[1]-10,q[0]+q[2]/2,q[1]);
   c.closePath();c.fill()});
  c.restore();
  [586,628].forEach(function(x5,i){
   skTube([[x5,470],[x5+8,410],[x5+4,372]],7,"#7a5f42");
   for(var k=0;k<8;k++){var a=-2.8+k*.42;
    skCurve([[x5+4,372],[x5+4+Math.cos(a)*44,372+Math.sin(a)*34],
      [x5+4+Math.cos(a)*76,372+Math.sin(a)*34+34]],"#2c7a47",5.4)}});
  skTag("الصحراء",676,344,676,392)}
 /* مدينة على الضفة */
 if(skHas(m,"المدينة")||skHas(m,"السكان")||m.places.length){
  var bx=452,by=448;
  for(var b=0;b<13;b++){
   var R2=skRnd(570+b),x6=bx-90+b*17,h=34+R2()*76,w=24+R2()*14;
   var g=c.createLinearGradient(x6,0,x6+w,0);
   g.addColorStop(0,["#e8dcc8","#d8c4a8","#c8b096"][b%3]);
   g.addColorStop(1,"#9a8268");
   skRR(x6,by-h,w,h,4,g,"rgba(110,90,70,.6)",1.4);
   skPoly([[x6-3,by-h],[x6+w/2,by-h-13],[x6+w+3,by-h]],"#a8563c");
   c.save();c.fillStyle=p.progress>.5?"#3d5a70":"#ffd98a";
   for(var wy=by-h+12;wy<by-10;wy+=17)
    for(var wx=x6+6;wx<x6+w-6;wx+=12)c.fillRect(wx,wy,6,9);
   c.restore()}
  /* مئذنة */
  skRR(bx+96,by-150,17,150,6,"#e8dcc8","rgba(110,90,70,.7)",1.6);
  skEllipse(bx+104,by-112,20,8,"#c8b096");
  skPoly([[bx+90,by-148],[bx+104,by-196],[bx+119,by-148]],"#2c7a72");
  skCircle(bx+104,by-200,5,"#e8c832")}
 [96,168].forEach(function(x7,i){skTree(x7,452+i*16,1.02-i*.14,null,577+i*6)});
 /* بوصلة وخطوط كنتر */
 var kx=694,ky=92;
 skCircle(kx,ky,46,"rgba(250,246,235,.94)","rgba(90,80,60,.8)");
 for(var k2=0;k2<8;k2++){var a2=k2/8*6.284;
  skPoly([[kx,ky],[kx+Math.cos(a2-.16)*13,ky+Math.sin(a2-.16)*13],
    [kx+Math.cos(a2)*(k2%2?30:42),ky+Math.sin(a2)*(k2%2?30:42)],
    [kx+Math.cos(a2+.16)*13,ky+Math.sin(a2+.16)*13]],
    k2===6?"#c23a2e":k2%2?"#9a8a70":"#33454f")}
 skText(L("ش","N"),kx,ky-58,17,"#c23a2e","center",900);
 /* أماكن النص بدبابيس */
 var spots=[[452,330],[250,180],[612,470],[150,500],[560,250]];
 m.places.slice(0,5).forEach(function(pl,i){
  var q=spots[i%spots.length];
  c.save();c.shadowColor="rgba(0,0,0,.4)";c.shadowBlur=8;
  c.fillStyle="#c23a2e";c.beginPath();
  c.moveTo(q[0],q[1]+26);
  c.bezierCurveTo(q[0]-17,q[1]+2,q[0]-15,q[1]-22,q[0],q[1]-22);
  c.bezierCurveTo(q[0]+15,q[1]-22,q[0]+17,q[1]+2,q[0],q[1]+26);
  c.closePath();c.fill();c.restore();
  skCircle(q[0],q[1]-6,7,"#ffffff");
  skTag(pl,q[0],q[1]-48)});
 skTagIf(m,"الجبال",150,150,190,210);
 skTagIf(m,"النهر",220,500,300,478);
 skTagIf(m,"السهول",120,562,150,520);
 skTagIf(m,"الوادي",360,300,320,340);
 skTagIf(m,"الساحل",680,562,660,524);
 skTagIf(m,"الرياح",500,150,470,120);
 skTagIf(m,"المناخ",560,60,600,100);
 skQuantityStrip(m,36)}


/* ---------- التاريخ والأدب والرياضيات والتقنية ---------- */
function skParchment(seed){
 var c=C();
 var g=c.createRadialGradient(380,270,60,380,270,560);
 g.addColorStop(0,"#f0e2c4");g.addColorStop(.7,"#ddc69c");g.addColorStop(1,"#b8986e");
 c.fillStyle=g;c.fillRect(-220,-120,SKW+440,SKH+240);
 skGrain(-40,0,840,540,520,seed||601,"#8a6f48",.13,3);
 skGrain(-40,0,840,540,200,(seed||601)+4,"#fff6e0",.2,2.4);
 /* بقع قِدم وحواف محروقة */
 var R=skRnd((seed||601)+9);
 for(var i=0;i<14;i++)skGlow2(R()*SKW,R()*SKH,40+R()*90,"rgba(150,110,64,.5)",.3);
 c.save();c.strokeStyle="rgba(120,90,54,.75)";c.lineWidth=3;
 c.strokeRect(20,20,SKW-40,SKH-40);
 c.strokeStyle="rgba(120,90,54,.4)";c.lineWidth=1.6;
 c.strokeRect(30,30,SKW-60,SKH-60);c.restore()}
function skOldMap(m,t,alpha){
 var c=C();c.save();c.globalAlpha=alpha==null?.55:alpha;
 /* سواحل مرسومة بالحبر */
 var R=skRnd(m.seed%900+17);
 [[90,120,300,190],[430,80,280,160],[150,360,260,130],[520,340,220,140]].forEach(function(q,idx){
  c.save();
  c.fillStyle=idx%2?"rgba(196,170,122,.85)":"rgba(206,182,136,.85)";
  c.strokeStyle="rgba(105,80,50,.95)";c.lineWidth=3;
  c.beginPath();
  for(var i=0;i<=26;i++){var a=i/26*6.284;
   var w=1+Math.sin(a*3+idx*2)*.18+Math.sin(a*7+idx)*.09;
   var x=q[0]+q[2]/2+Math.cos(a)*q[2]/2*w;
   var y=q[1]+q[3]/2+Math.sin(a)*q[3]/2*w;
   if(i)c.lineTo(x,y);else c.moveTo(x,y)}
  c.closePath();c.fill();c.stroke();
  c.strokeStyle="rgba(105,80,50,.4)";c.lineWidth=1.6;
  for(var k=1;k<4;k++){c.beginPath();
   c.ellipse(q[0]+q[2]/2,q[1]+q[3]/2,q[2]/2+k*11,q[3]/2+k*8,0,0,6.284);c.stroke()}
  c.restore();
  /* جبال وأشجار بخط اليد */
  for(var j=0;j<7;j++){var x2=q[0]+30+R()*(q[2]-60),y2=q[1]+34+R()*(q[3]-60);
   c.save();c.strokeStyle="rgba(90,68,42,.85)";c.lineWidth=2.4;c.lineJoin="round";
   if(j%2){c.beginPath();c.moveTo(x2-17,y2+12);c.lineTo(x2,y2-15);
    c.lineTo(x2+17,y2+12);c.stroke();
    c.beginPath();c.moveTo(x2,y2-15);c.lineTo(x2+6,y2+12);c.stroke()}
   else{c.beginPath();c.moveTo(x2,y2+13);c.lineTo(x2,y2-4);c.stroke();
    c.beginPath();c.arc(x2,y2-11,11,0,6.284);c.stroke()}
   c.restore()}});
 /* أمواج وسفينة ووردة رياح */
 c.save();c.strokeStyle="rgba(80,110,130,.55)";c.lineWidth=2.2;
 for(var i2=0;i2<44;i2++){var x3=(i2*97)%760,y3=50+((i2*67)%460);
  c.beginPath();c.arc(x3,y3,13,3.4,6);c.stroke();
  c.beginPath();c.arc(x3+24,y3,13,3.4,6);c.stroke()}
 c.restore();
 var sx=636+Math.sin(t*.4)*10,sy=452+Math.sin(t*1.3)*5;
 c.save();c.translate(sx,sy);c.rotate(Math.sin(t*1.3)*.05);
 c.strokeStyle="rgba(80,60,38,.95)";c.lineWidth=3;c.lineJoin="round";
 c.fillStyle="rgba(140,105,70,.9)";c.beginPath();
 c.moveTo(-46,0);c.quadraticCurveTo(0,26,50,0);c.lineTo(38,-10);
 c.lineTo(-34,-10);c.closePath();c.fill();c.stroke();
 skLine(0,-8,0,-84,"rgba(80,60,38,.95)",4);
 c.fillStyle="rgba(248,240,222,.95)";c.beginPath();
 c.moveTo(3,-82);c.bezierCurveTo(42,-72,44,-38,4,-24);c.closePath();
 c.fill();c.stroke();
 c.beginPath();c.moveTo(-3,-76);c.bezierCurveTo(-34,-66,-34,-40,-4,-28);
 c.closePath();c.fill();c.stroke();
 skPoly([[0,-84],[30,-78],[0,-70]],"#c23a2e");
 c.restore();
 var kx=86,ky=466;
 c.save();c.strokeStyle="rgba(105,80,50,.8)";c.lineWidth=2;
 c.beginPath();c.arc(kx,ky,42,0,6.284);c.stroke();
 c.beginPath();c.arc(kx,ky,34,0,6.284);c.stroke();c.restore();
 for(var k2=0;k2<8;k2++){var a2=k2/8*6.284;
  skPoly([[kx,ky],[kx+Math.cos(a2-.14)*10,ky+Math.sin(a2-.14)*10],
   [kx+Math.cos(a2)*(k2%2?26:44),ky+Math.sin(a2)*(k2%2?26:44)],
   [kx+Math.cos(a2+.14)*10,ky+Math.sin(a2+.14)*10]],
   k2%2?"rgba(150,120,80,.9)":"rgba(90,68,42,.95)")}
 c.restore()}
function skEventIcon(sn){
 var n=skN(sn||"");
 if(/معرك|حرب|قتال|جيش|انتصر|هزم|battle|war/.test(n))return "⚔";
 if(/معاهده|اتفاق|صلح|treaty|peace/.test(n))return "📜";
 if(/توج|ملك|سلطان|خلافه|عرش|king|crown/.test(n))return "👑";
 if(/اسس|بنى|مدينه|عاصمه|founded|city/.test(n))return "🏛";
 if(/ثوره|انتفاض|revolution/.test(n))return "🔥";
 if(/سفينه|بحر|اسطول|ship|sea/.test(n))return "⛵";
 if(/علم|كتاب|مكتبه|جامعه|scholar|book/.test(n))return "📚";
 if(/تجاره|سوق|ذهب|trade|gold/.test(n))return "🪙";
 if(/دين|مسجد|كنيسه|معبد|mosque|temple/.test(n))return "🕌";
 if(/زلزال|طاعون|مجاعه|plague/.test(n))return "🌋";
 return "✦"}
function skDrawHistory(m,p,t){
 var c=C();skParchment(607);skOldMap(m,t,.5);
 var events=m.years.slice(0,7);
 if(events.length<3){
  events=m.steps.slice(0,5).map(function(s,i){
   return {year:null,sentence:s.sentence,label:s.label,n:i+1}})}
 var y=286,x0=86,x1=690;
 /* طريق مرسوم يمر بالأحداث */
 var pts=events.map(function(e,i){
  var u=events.length===1?.5:i/(events.length-1);
  return [x0+(x1-x0)*u,y+Math.sin(u*5.2+m.seed%5)*34]});
 c.save();c.strokeStyle="rgba(140,60,40,.32)";c.lineWidth=13;c.lineCap="round";
 c.beginPath();pts.forEach(function(q,i){if(i)c.lineTo(q[0],q[1]);else c.moveTo(q[0],q[1])});
 c.stroke();c.restore();
 c.save();c.setLineDash([3,13]);c.strokeStyle="#8f3a26";c.lineWidth=5;c.lineCap="round";
 c.beginPath();
 var smooth=[];
 for(var i2=0;i2<=60;i2++){var u2=i2/60;
  smooth.push([x0+(x1-x0)*u2,y+Math.sin(u2*5.2+m.seed%5)*34])}
 smooth.forEach(function(q,i){if(i)c.lineTo(q[0],q[1]);else c.moveTo(q[0],q[1])});
 c.stroke();c.restore();
 /* قافلة تمشي في الزمن بحسب المنزلق */
 var prog=clamp(p.progress*1.06,0,1);
 var cx=x0+(x1-x0)*prog,cy=y+Math.sin(prog*5.2+m.seed%5)*34;
 var active=Math.min(events.length-1,Math.round(prog*(events.length-1)));
 events.forEach(function(e,i){
  var q=pts[i],up=i%2===0;
  var cardY=up?q[1]-118:q[1]+118;
  skLine(q[0],q[1],q[0],cardY+(up?52:-52),"rgba(120,90,54,.8)",2.6,[4,6]);
  /* ختم شمعي */
  c.save();c.shadowColor="rgba(70,40,20,.5)";c.shadowBlur=10;c.shadowOffsetY=4;
  var g=c.createRadialGradient(q[0]-7,q[1]-8,3,q[0],q[1],26);
  g.addColorStop(0,i===active?"#e8564a":"#b84a42");
  g.addColorStop(1,"#6d1c18");
  c.fillStyle=g;c.beginPath();
  for(var a=0;a<=22;a++){var th=a/22*6.284,rr=23+Math.sin(th*5+i)*3;
   var px=q[0]+Math.cos(th)*rr,py=q[1]+Math.sin(th)*rr;
   if(a)c.lineTo(px,py);else c.moveTo(px,py)}
  c.closePath();c.fill();c.restore();
  skCircle(q[0],q[1],16,null,"rgba(255,220,200,.7)");
  skText(skEventIcon(e.sentence),q[0],q[1]+2,17,"#ffe9d6");
  var w=events.length>5?136:162;
  c.save();
  if(i===active){c.shadowColor="rgba(200,120,40,.75)";c.shadowBlur=26}
  skCard(clamp(q[0],w/2+14,SKW-w/2-14),cardY,w,106,
    e.year?String(e.year)+(e.suffix?" "+e.suffix:""):skShort(e.label||"",30),
    skShort(String(e.sentence||"").replace(/(?:في\s+)?(?:عام|سنة)?\s*\d{3,4}\s*(?:م|هـ|ه)?/g," ").replace(/\s+/g," ").trim(),96),
    i===active?"#c23a2e":"#8a6f48");
  c.restore()});
 /* فارس على الطريق */
 c.save();c.translate(cx,cy-6);
 var bob=Math.abs(Math.sin(t*6))*4;
 skShadow(0,16,52,8,.4);
 c.translate(0,-bob);
 skEllipse(0,-26,38,17,"#6b4a30");
 skTube([[28,-36],[46,-58],[60,-64]],10,"#6b4a30");
 skEllipse(66,-64,15,9,"#7a5638",null,.4);
 skPoly([[44,-62],[36,-84],[52,-70]],"#3a2a1c");
 skCurve([[-36,-34],[-58,-26],[-62,2]],"#3a2a1c",8);
 [[-26,0],[-12,1],[18,1],[30,0]].forEach(function(l,i){
  var ph=Math.sin(t*6+i*1.7)*14;
  skTube([[l[0],-18],[l[0]+ph*.5,-4],[l[0]+ph,12]],5,"#5c3f28")});
 skRR(-16,-46,34,22,7,"#a8322c");
 skPerson(2,-40,.52,["#3d6b8a","#2c526e","#1a3648"],"#c98d68","turban",613);
 skLine(22,-118,22,-52,"#5a4030",4);
 c.save();c.fillStyle="#1d7a72";c.beginPath();
 c.moveTo(22,-118);
 c.bezierCurveTo(52,-112+Math.sin(t*5)*5,70,-120,92,-110+Math.sin(t*5+1)*6);
 c.bezierCurveTo(70,-96,48,-102,22,-94);
 c.closePath();c.fill();c.restore();
 skCircle(48,-106,8,"#e8c832");
 c.restore();
 /* أماكن النص */
 m.places.slice(0,4).forEach(function(pl,i){
  var q=[[150,86],[620,76],[120,470],[560,486]][i];
  skText("✦",q[0],q[1]-18,18,"#8f3a26");
  c.save();skFont(16,800);c.textAlign="center";
  c.fillStyle="rgba(90,64,36,.95)";c.fillText(pl,q[0],q[1]+8);c.restore()});
 skText(skShort(m.title,52),380,52,21,"#5c4226","center",900);
 skQuantityStrip(m,SKH-14)}

function skDrawLiterature(m,p,t){
 var c=C();
 var n=skN(m.body);
 var setting=/بحر|سفينه|ميناء|شاطي/.test(n)?"sea":
   /صحراء|رمال|قافله/.test(n)?"desert":
   /قصر|ملك|عرش|سلطان/.test(n)?"palace":
   /مدينه|شارع|سوق|حاره/.test(n)?"city":
   /ليل|قمر|ظلام|نجوم/.test(n)?"night":"garden";
 /* خلفية المسرح من مكان النص */
 if(setting==="sea"){
  skSky([[0,"#2b4a7a"],[.55,"#7a6a8e"],[1,"#e0a06a"]]);
  skSun(380,330,54,t,false);
  var g=c.createLinearGradient(0,340,0,540);
  g.addColorStop(0,"#2c6b8f");g.addColorStop(1,"#123a56");
  c.fillStyle=g;c.fillRect(-60,340,880,220);
  c.save();c.strokeStyle="rgba(255,225,190,.8)";c.lineWidth=3;
  for(var i=0;i<12;i++){c.beginPath();
   for(var x=0;x<780;x+=12){var y=356+i*15+Math.sin(x*.05+t*2.4+i)*4;
    if(x===0)c.moveTo(x,y);else c.lineTo(x,y)}
   c.stroke()}
  c.restore();
  var sx=580+Math.sin(t*.4)*14;
  c.save();c.translate(sx,336+Math.sin(t*1.4)*5);c.rotate(Math.sin(t*1.4)*.05);
  c.fillStyle="#3a2a1e";c.beginPath();
  c.moveTo(-76,0);c.quadraticCurveTo(0,34,84,0);c.lineTo(64,-14);
  c.lineTo(-58,-14);c.closePath();c.fill();
  skLine(0,-10,0,-138,"#3a2a1e",6);
  c.fillStyle="rgba(250,242,226,.96)";c.beginPath();
  c.moveTo(4,-134);c.bezierCurveTo(70,-120,72,-60,6,-38);c.closePath();c.fill();
  c.beginPath();c.moveTo(-4,-126);c.bezierCurveTo(-58,-112,-56,-64,-6,-44);
  c.closePath();c.fill();
  skPoly([[0,-138],[46,-130],[0,-118]],"#c23a2e");
  c.restore();
 }else if(setting==="desert"){
  skSky([[0,"#3d3a6b"],[.5,"#c87a62"],[1,"#f0c084"]]);
  skSun(620,300,58,t,false);
  [[200,430,560,130],[560,470,640,160],[120,510,700,120]].forEach(function(q,i){
   c.fillStyle=["#c89858","#dcb472","#e8cc8e"][i];c.beginPath();
   c.moveTo(q[0]-q[2]/2,q[1]+80);
   c.bezierCurveTo(q[0]-q[2]*.2,q[1]-q[3],q[0]+q[2]*.16,q[1]-q[3],q[0]+q[2]/2,q[1]+80);
   c.closePath();c.fill();
   c.fillStyle="rgba(160,115,62,.5)";c.beginPath();
   c.moveTo(q[0]+q[2]*.08,q[1]-q[3]*.94);
   c.bezierCurveTo(q[0]+q[2]*.2,q[1]-q[3]*.3,q[0]+q[2]*.3,q[1]+20,q[0]+q[2]/2,q[1]+80);
   c.closePath();c.fill()});
  [120,168].forEach(function(x2){
   skTube([[x2,470],[x2+10,396],[x2+6,352]],8,"#6b5238");
   for(var k=0;k<9;k++){var a=-2.9+k*.4;
    skCurve([[x2+6,352],[x2+6+Math.cos(a)*52,352+Math.sin(a)*40],
      [x2+6+Math.cos(a)*92,352+Math.sin(a)*40+44]],"#2c6b45",6)}});
 }else if(setting==="palace"){
  skSky([[0,"#2c2340"],[1,"#171126"]]);
  for(var i2=0;i2<5;i2++){var x3=90+i2*150;
   c.save();
   var ag=c.createLinearGradient(0,80,0,430);
   ag.addColorStop(0,"#5a4a72");ag.addColorStop(1,"#33284a");
   c.fillStyle=ag;c.beginPath();
   c.moveTo(x3-52,436);c.lineTo(x3-52,190);
   c.bezierCurveTo(x3-52,110,x3,74,x3,64);
   c.bezierCurveTo(x3,74,x3+52,110,x3+52,190);
   c.lineTo(x3+52,436);c.closePath();c.fill();
   c.strokeStyle="rgba(232,200,130,.75)";c.lineWidth=4;c.stroke();
   c.fillStyle=i2===2?"#f0c884":"#241a38";c.beginPath();
   c.moveTo(x3-36,436);c.lineTo(x3-36,200);
   c.bezierCurveTo(x3-36,130,x3,96,x3,88);
   c.bezierCurveTo(x3,96,x3+36,130,x3+36,200);
   c.lineTo(x3+36,436);c.closePath();c.fill();
   c.restore()}
  /* قناديل */
  [165,380,595].forEach(function(x4,i){
   skLine(x4,0,x4,74,"rgba(232,200,130,.7)",2.6);
   skGlow2(x4,104,86,"rgba(255,205,110,.95)",.8+Math.sin(t*3+i)*.15);
   skPoly([[x4-20,82],[x4+20,82],[x4+13,128],[x4-13,128]],"rgba(255,220,150,.92)",
     "#c89a4a",2.4);
   skCircle(x4,138,6,"#c89a4a")});
 }else if(setting==="city"){
  skSky([[0,"#2b3a5c"],[.6,"#6b6a8e"],[1,"#d8a878"]]);
  skCircle(672,92,34,"#f3ecdc");
  skCircle(656,82,30,"#3d4668");
  var R=skRnd(617);
  for(var b=0;b<15;b++){
   var x5=-20+b*56,h=130+R()*170,w=62;
   c.fillStyle=["#4a4460","#5c5270","#3d3850"][b%3];
   c.fillRect(x5,440-h,w,h);
   skPoly([[x5-4,440-h],[x5+w/2,440-h-26],[x5+w+4,440-h]],"#2e2842");
   c.save();
   for(var wy=440-h+22;wy<424;wy+=30)
    for(var wx=x5+10;wx<x5+w-8;wx+=20){
     c.fillStyle=((wx+wy+b)%3)?"#ffd98a":"#2a2438";
     c.globalAlpha=.55+((wx*wy)%10)/22;
     c.fillRect(wx,wy,11,16)}
   c.restore()}
  skRR(636,150,20,290,7,"#5c5270");
  skPoly([[628,152],[646,86],[664,152]],"#2c7a72");
  skCircle(646,80,6,"#e8c832");
 }else{
  skSky([[0,"#101c34"],[.6,"#1d2c4a"],[1,"#2c3a4a"]]);
  var R2=skRnd(619);
  for(var i3=0;i3<190;i3++){c.save();
   c.globalAlpha=.3+R2()*.7;c.fillStyle="#e8f0ff";
   c.beginPath();c.arc(R2()*SKW,R2()*360,.7+R2()*1.8,0,6.284);c.fill();
   c.restore()}
  skGlow2(634,96,110,"rgba(240,240,220,.8)",.8);
  skCircle(634,96,42,"#f3ecdc");
  skGrain(596,60,76,76,30,631,"#c8c0ac",.6,6);
  skMountain(-80,452,400,180,"#243448","#1a2838",false,641);
  skMountain(460,458,380,200,"#1f2f42","#16222f",false,643);
  [86,676].forEach(function(x6,i){
   skTree(x6,462,1.2,["#12291e","#183626","#1f4632","#2a5a42"],647+i*6)})}
 /* خشبة المسرح وستائر */
 var fy=452;
 var fg=c.createLinearGradient(0,fy,0,580);
 fg.addColorStop(0,"#8a5f3c");fg.addColorStop(1,"#4a3220");
 c.fillStyle=fg;c.beginPath();
 c.moveTo(40,fy);c.lineTo(720,fy);c.lineTo(820,580);c.lineTo(-60,580);
 c.closePath();c.fill();
 c.save();c.strokeStyle="rgba(60,40,22,.7)";c.lineWidth=2.6;
 for(var i4=0;i4<13;i4++){c.beginPath();
  c.moveTo(60+i4*54,fy);c.lineTo(-30+i4*70,580);c.stroke()}
 for(var y4=fy+20;y4<580;y4+=26){c.beginPath();
  c.moveTo(-60,y4);c.lineTo(820,y4);c.stroke()}
 c.restore();
 /* كشافات */
 var people=m.people.length?m.people:m.entities.slice(0,5);
 people=people.slice(0,6);
 var coats=[["#2c6b8a","#1d4f6b","#123448"],["#a8324e","#7e2238","#521426"],
  ["#c89a3c","#9a7424","#664c14"],["#2f7a5c","#1f5c44","#123c2c"],
  ["#6b4a9e","#4d3476","#301f4d"],["#c86a3c","#9a4f26","#663316"]];
 var styles=["turban","woman","crown","old","gesture","plain"];
 var spots=people.map(function(q,i){
  var u=people.length===1?.5:i/(people.length-1);
  return [150+u*470,468+((i%2)?16:-6)]});
 spots.forEach(function(q,i){
  c.save();c.globalAlpha=.14+p.amount*.24;
  var lg=c.createLinearGradient(0,0,0,q[1]);
  lg.addColorStop(0,"rgba(255,230,170,.95)");lg.addColorStop(1,"rgba(255,230,170,.1)");
  c.fillStyle=lg;c.beginPath();
  c.moveTo(q[0]-16,-10);c.lineTo(q[0]+16,-10);
  c.lineTo(q[0]+92,q[1]+8);c.lineTo(q[0]-92,q[1]+8);
  c.closePath();c.fill();c.restore();
  skEllipse(q[0],q[1]+8,88,15,"rgba(255,226,170,"+(.16+p.amount*.3)+")")});
 /* خيوط العلاقات بين الشخصيات */
 var byLabel={};
 people.forEach(function(q,i){byLabel[q.label]=spots[i]});
 var rels=m.relations.filter(function(r){return byLabel[r.from]&&byLabel[r.to]});
 if(!rels.length&&people.length>1)
  rels=people.slice(1).map(function(q,i){
   return {from:people[0].label,to:q.label,verb:(m.relations[i]||{}).verb||""}});
 rels.slice(0,6).forEach(function(r,i){
  var a=byLabel[r.from],b=byLabel[r.to];if(!a||!b)return;
  var mx=(a[0]+b[0])/2,my=Math.min(a[1],b[1])-290-Math.abs(b[0]-a[0])*.16;
  c.save();c.strokeStyle="rgba(255,190,120,"+(.5+p.strength*.5)+")";
  c.lineWidth=2.4+p.strength*2.6;c.setLineDash([7,7]);
  c.lineDashOffset=-t*36;
  c.beginPath();c.moveTo(a[0],a[1]-196);
  c.quadraticCurveTo(mx,my,b[0],b[1]-196);c.stroke();c.restore();
  if(r.verb)skTag(r.verb,mx,my+44,null,null,"#ffcf9e")});
 people.forEach(function(q,i){
  var label=q.label,nn=skN(label+" "+m.body.slice(0,400));
  var style=/ملك|سلطان|امير|خليفه|king|prince/.test(skN(label))?"crown":
    /ليلي|فاطمه|مريم|سعاد|نور|هند|زينب|خديجه|عائشه|سارة|ساره|اميره|ملكه|فتاه/.test(skN(label))?"woman":
    /شيخ|عجوز|جد/.test(skN(label))?"old":styles[(i+m.seed)%styles.length];
  skPerson(spots[i][0],spots[i][1],i===0?1.06:.94,
    coats[i%coats.length],["#c98d68","#e0aa80","#a9765a"][i%3],style,m.seed+i*13);
  skTag(label,spots[i][0],spots[i][1]+38)});
 /* حوار من النص */
 if(m.quote){
  var qx=380,qy=86;
  c.save();c.shadowColor="rgba(0,0,0,.45)";c.shadowBlur=18;c.shadowOffsetY=7;
  skRR(qx-232,qy-46,464,92,20,"rgba(253,249,240,.97)","rgba(160,130,90,.6)",2);
  c.restore();
  skPoly([[qx-40,qy+44],[qx-6,qy+44],[qx-58,qy+88]],"rgba(253,249,240,.97)");
  skWrap("«"+skShort(m.quote,116)+"»",qx,qy,424,16.5,"#33261a",3,23)}
 /* ستائر مخملية */
 [-1,1].forEach(function(s){
  var x0=s<0?-30:SKW+30;
  for(var i5=0;i5<7;i5++){
   var w=26-i5*1.6;
   var x7=x0+s*-1*(i5*19);
   var g2=c.createLinearGradient(x7,0,x7+s*-1*w,0);
   g2.addColorStop(0,"#4d1020");g2.addColorStop(.5,"#8f1f38");g2.addColorStop(1,"#3d0c18");
   c.save();c.fillStyle=g2;c.beginPath();
   c.moveTo(x7,-20);
   c.bezierCurveTo(x7+s*-1*10,150,x7+s*-1*(46-i5*6),300,x7+s*-1*(30-i5*4),470);
   c.lineTo(x7+s*-1*(30-i5*4+w),470);
   c.bezierCurveTo(x7+s*-1*(46-i5*6+w),300,x7+s*-1*(10+w),150,x7+s*-1*w,-20);
   c.closePath();c.fill();c.restore()}
  var tx=s<0?74:SKW-74;
  skCurve([[s<0?10:SKW-10,306],[tx,330],[tx,368]],"#c89a4a",5);
  skCircle(tx,372,9,"#e8c832");
  for(var fr=-3;fr<=3;fr++)skLine(tx,378,tx+fr*5,414,"#c89a4a",3)});
 c.save();
 var vg=c.createLinearGradient(0,0,0,86);
 vg.addColorStop(0,"#6d1630");vg.addColorStop(1,"#8f1f38");
 c.fillStyle=vg;c.beginPath();c.moveTo(-40,-20);c.lineTo(800,-20);
 for(var x8=800;x8>=-40;x8-=56)
  c.quadraticCurveTo(x8-28,86,x8-56,44);
 c.closePath();c.fill();
 c.strokeStyle="#c89a4a";c.lineWidth=5;c.stroke();c.restore();
 skQuantityStrip(m,SKH-12)}

function skDrawMath(m,p,t){
 var c=C();
 c.fillStyle="#f7f4ec";c.fillRect(-220,-120,SKW+440,SKH+240);
 var ox=380,oy=292,unit=46;
 /* ورق رسم بياني */
 c.save();
 for(var x=ox%23;x<SKW;x+=23){
  c.strokeStyle=(x-ox)%46===0?"rgba(90,140,190,.42)":"rgba(90,140,190,.18)";
  c.lineWidth=1.2;c.beginPath();c.moveTo(x,24);c.lineTo(x,516);c.stroke()}
 for(var y=oy%23;y<SKH;y+=23){
  c.strokeStyle=(y-oy)%46===0?"rgba(90,140,190,.42)":"rgba(90,140,190,.18)";
  c.beginPath();c.moveTo(24,y);c.lineTo(736,y);c.stroke()}
 c.restore();
 var eq=m.equation||{raw:skHas(m,"الجيب")?"y = sin(x)":"y = x²",kind:skHas(m,"الجيب")?"sin":"quad",
   a:1,b:0,c:0};
 function fn(x){
  if(eq.kind==="sin")return Math.sin(x)*2.2;
  if(eq.kind==="cos")return Math.cos(x)*2.2;
  if(eq.kind==="log")return x>0.05?Math.log(x)*1.7:null;
  if(eq.kind==="exp")return Math.exp(x*.72)-1.4;
  if(eq.kind==="cubic")return eq.a*x*x*x+eq.b*x+eq.c;
  if(eq.kind==="line")return eq.a*x+eq.c;
  return eq.a*x*x+eq.b*x+eq.c}
 var X=function(x){return ox+x*unit},Y=function(y){return oy-y*unit};
 /* مساحة تحت المنحنى إن كان الدرس تكاملاً */
 var px=-4.2+p.progress*8.4;
 if(skHas(m,"التكامل")){
  var n=22;
  for(var i=0;i<n;i++){
   var a=-3.6+i*(7.2/n),b=a+7.2/n;
   if(b>px&&px>-3.6)b=Math.max(a,Math.min(b,px));
   if(a>px)break;
   var h=fn((a+b)/2);if(h==null)continue;
   c.save();c.fillStyle=i%2?"rgba(47,196,168,.5)":"rgba(29,150,128,.58)";
   c.strokeStyle="rgba(14,90,76,.8)";c.lineWidth=1.6;
   c.beginPath();c.rect(X(a),Math.min(oy,Y(h)),X(b)-X(a),Math.abs(Y(h)-oy));
   c.fill();c.stroke();c.restore()}}
 /* المنحنى يُرسم حياً */
 c.save();c.beginPath();c.rect(24,24,712,492);c.clip();
 c.strokeStyle="rgba(160,60,90,.22)";c.lineWidth=13;c.lineJoin="round";
 c.beginPath();var started=false;
 for(var x2=-7.6;x2<=7.6;x2+=.06){var y2=fn(x2);
  if(y2==null||Math.abs(y2)>9){started=false;continue}
  if(started)c.lineTo(X(x2),Y(y2));else{c.moveTo(X(x2),Y(y2));started=true}}
 c.stroke();
 c.strokeStyle="#b8325c";c.lineWidth=5;c.stroke();
 c.restore();
 /* محاور */
 skArrow(34,oy,728,oy,"#22333d",3.6);
 skArrow(ox,510,ox,32,"#22333d",3.6);
 skText("x",742,oy+4,20,"#22333d","center",900);
 skText("y",ox+20,40,20,"#22333d","center",900);
 for(var k=-7;k<=7;k++){
  if(!k)continue;
  skLine(X(k),oy-7,X(k),oy+7,"#22333d",2.4);
  skText(k,X(k),oy+24,13.5,"#4a5a66");
  if(Math.abs(k)<=5){skLine(ox-7,Y(k),ox+7,Y(k),"#22333d",2.4);
   skText(k,ox-24,Y(k),13.5,"#4a5a66")}}
 /* جذور وقمة */
 var roots=[];
 for(var x3=-7;x3<7;x3+=.05){
  var a3=fn(x3),b3=fn(x3+.05);
  if(a3!=null&&b3!=null&&a3*b3<0)roots.push(x3+.025)}
 roots.slice(0,4).forEach(function(r){
  skCircle(X(r),oy,9,"#ffffff","#b8325c");
  skCircle(X(r),oy,4,"#b8325c")});
 /* نقطة متحركة ومماس */
 var py=fn(px);
 if(py!=null&&Math.abs(py)<6){
  var d=(fn(px+.01)-fn(px-.01))/.02;
  if(skHas(m,"المشتقة")||p.strength>.28){
   var tlen=190;
   var dx=1,dy=-d,l=Math.hypot(dx*unit,dy*unit)||1;
   skLine(X(px)-dx*unit/l*tlen,Y(py)-dy*unit/l*tlen,
     X(px)+dx*unit/l*tlen,Y(py)+dy*unit/l*tlen,"#1d7a72",4.4);
   skTag(L("الميل = ","slope = ")+d.toFixed(2),
     clamp(X(px)+120,90,670),clamp(Y(py)-76,60,480),X(px),Y(py),"#5fe8d8")}
  skLine(X(px),oy,X(px),Y(py),"rgba(34,51,61,.6)",2.4,[5,7]);
  skLine(ox,Y(py),X(px),Y(py),"rgba(34,51,61,.6)",2.4,[5,7]);
  skGlow2(X(px),Y(py),54,"rgba(255,180,90,.95)",.9);
  skSphere2(X(px),Y(py),14,"#e8a020");
  skTag("("+px.toFixed(1)+" , "+py.toFixed(2)+")",
    clamp(X(px),90,670),clamp(Y(py)+62,70,500),X(px),Y(py)+14,"#ffd98a")}
 /* بطاقة المعادلة كما في النص */
 c.save();c.shadowColor="rgba(60,50,40,.3)";c.shadowBlur=16;c.shadowOffsetY=6;
 skRR(56,44,292,86,16,"#ffffff","rgba(120,110,95,.5)",2);c.restore();
 skRR(56,44,292,10,5,"#b8325c");
 c.save();c.direction="ltr";
 skText(eq.raw.replace(/\^2/g,"²").replace(/\^3/g,"³"),202,88,25,"#22333d","center",900);
 c.restore();
 skText(skHas(m,"المشتقة")?L("المماس يخبرك بسرعة التغير هنا","the tangent shows the rate here"):
   skHas(m,"التكامل")?L("المستطيلات تجمع المساحة تحت المنحنى","rectangles gather the area"):
   L("حرّك المنزلق وتمشَّ على المنحنى","walk the point along the curve"),
   202,116,13.5,"#6b7a86");
 /* مسطرة وقلم */
 c.save();c.translate(620,470);c.rotate(-.24);
 skRR(-140,-17,280,34,7,"rgba(200,225,240,.85)","rgba(90,130,160,.8)",2);
 c.strokeStyle="#33454f";c.lineWidth=2;
 for(var i2=0;i2<=28;i2++){c.beginPath();c.moveTo(-132+i2*9.4,-17);
  c.lineTo(-132+i2*9.4,-17+(i2%5===0?17:9));c.stroke()}
 c.restore();
 skQuantityStrip(m,SKH-14)}

function skDrawGeometry(m,p,t){
 var c=C();
 c.fillStyle="#17354d";c.fillRect(-220,-120,SKW+440,SKH+240);
 c.save();c.strokeStyle="rgba(160,210,250,.16)";c.lineWidth=1.2;
 for(var x=0;x<SKW;x+=28){c.beginPath();c.moveTo(x,0);c.lineTo(x,SKH);c.stroke()}
 for(var y=0;y<SKH;y+=28){c.beginPath();c.moveTo(0,y);c.lineTo(SKW,y);c.stroke()}
 c.restore();
 var shape=skPick(m,["المثلث","الدائرة","المخروط","الأسطوانة","المكعب","الكرة","المستطيل","المربع"])||"المثلث";
 var cx=380,cy=288,s=.78+p.size*.5;
 var qs=m.quantities;
 function measure(x1,y1,x2,y2,label,off){
  skLine(x1,y1,x2,y2,"rgba(255,217,138,.92)",2.6,[6,7]);
  skLine(x1,y1-10,x1,y1+10,"#ffd98a",2.6);
  skLine(x2,y2-10,x2,y2+10,"#ffd98a",2.6);
  if(label)skTag(label,(x1+x2)/2,(y1+y2)/2+(off||30),null,null,"#ffd98a")}
 if(shape==="الدائرة"||shape==="الكرة"){
  var r=168*s;
  if(shape==="الكرة")skSphere2(cx,cy,r,"#3d8fc8");
  c.save();
  if(shape==="الدائرة"){
   var g=c.createRadialGradient(cx-r*.3,cy-r*.3,10,cx,cy,r);
   g.addColorStop(0,"rgba(120,200,245,.75)");g.addColorStop(1,"rgba(40,110,170,.85)");
   skCircle(cx,cy,r,g)}
  c.strokeStyle="#e8f6ff";c.lineWidth=5;
  c.beginPath();c.arc(cx,cy,r,0,6.284);c.stroke();
  c.strokeStyle="rgba(200,235,255,.55)";c.lineWidth=2.6;
  c.beginPath();c.ellipse(cx,cy,r,r*.34,0,0,6.284);c.stroke();
  c.beginPath();c.ellipse(cx,cy,r*.34,r,0,0,6.284);c.stroke();
  c.restore();
  var a=-.7+Math.sin(t*.5)*.2;
  skArrow(cx,cy,cx+Math.cos(a)*r,cy+Math.sin(a)*r,"#ffd98a",5);
  skCircle(cx,cy,8,"#ffd98a");
  skTag(skHas(m,"نصف القطر")?"نصف القطر"+(qs[0]?"  "+qs[0].raw:""):"r",
    cx+Math.cos(a)*r*.55,cy+Math.sin(a)*r*.55-36,null,null,"#ffd98a");
  /* قطاع يمتلئ مع الزاوية */
  var th=.5+p.amplitude*2.4;
  c.save();c.fillStyle="rgba(255,190,80,.55)";c.beginPath();
  c.moveTo(cx,cy);c.arc(cx,cy,r,a,a+th);c.closePath();c.fill();c.restore();
  skTag(Math.round(th*180/3.1416)+"°",cx+Math.cos(a+th/2)*70,
    cy+Math.sin(a+th/2)*70,null,null,"#ffd98a");
  measure(cx-r,cy+r+44,cx+r,cy+r+44,skHas(m,"المحيط")?"المحيط = 2πr":"2r",34);
 }else if(shape==="المخروط"||shape==="الأسطوانة"){
  var w=170*s,h=270*s;
  if(shape==="المخروط"){
   var g2=c.createLinearGradient(cx-w,0,cx+w,0);
   g2.addColorStop(0,"#2c6b9e");g2.addColorStop(.38,"#7fc4ec");
   g2.addColorStop(.62,"#3d8fc8");g2.addColorStop(1,"#174a72");
   skPoly([[cx,cy-h/2],[cx+w,cy+h/2],[cx-w,cy+h/2]],g2,"rgba(225,250,255,.9)",3.4);
   skEllipse(cx,cy+h/2,w,w*.26,"#1d5a86","rgba(225,250,255,.9)");
   skLine(cx,cy-h/2,cx+w,cy+h/2,"#ffd98a",4);
   skTag(L("راسم","slant"),cx+w*.72,cy-30,cx+w*.5,cy,"#ffd98a");
  }else{
   var g3=c.createLinearGradient(cx-w,0,cx+w,0);
   g3.addColorStop(0,"#2c6b9e");g3.addColorStop(.34,"#8fd0f5");
   g3.addColorStop(.62,"#3d8fc8");g3.addColorStop(1,"#174a72");
   c.fillStyle=g3;c.fillRect(cx-w,cy-h/2,w*2,h);
   skEllipse(cx,cy+h/2,w,w*.26,"#1d5a86","rgba(225,250,255,.9)");
   skEllipse(cx,cy-h/2,w,w*.26,"#a8dcf8","rgba(225,250,255,.95)");
   skLine(cx-w,cy-h/2,cx-w,cy+h/2,"rgba(225,250,255,.8)",3);
   skLine(cx+w,cy-h/2,cx+w,cy+h/2,"rgba(225,250,255,.8)",3)}
  skLine(cx,cy-h/2,cx,cy+h/2,"rgba(255,217,138,.95)",3.4,[7,8]);
  skArrow(cx,cy+h/2,cx+w,cy+h/2,"#ffd98a",4.4);
  skTag("r"+(qs[0]?" = "+qs[0].raw:""),cx+w/2,cy+h/2+52,null,null,"#ffd98a");
  skTag("h"+(qs[1]?" = "+qs[1].raw:""),cx-64,cy,null,null,"#ffd98a");
 }else if(shape==="المكعب"){
  var w2=150*s,d=84*s;
  var F=[[cx-w2,cy-w2],[cx+w2,cy-w2],[cx+w2,cy+w2],[cx-w2,cy+w2]];
  var B=F.map(function(q){return [q[0]+d,q[1]-d*.72]});
  skPoly([F[0],F[1],B[1],B[0]],"#7fc4ec","rgba(230,250,255,.95)",3.4);
  skPoly([F[1],F[2],B[2],B[1]],"#1d5a86","rgba(230,250,255,.95)",3.4);
  skPoly(F,"#3d8fc8","rgba(230,250,255,.95)",3.4);
  c.save();c.setLineDash([6,8]);c.strokeStyle="rgba(200,235,255,.6)";c.lineWidth=2.6;
  [[B[0],B[3]],[B[3],B[2]],[F[3],B[3]]].forEach(function(l){
   c.beginPath();c.moveTo(l[0][0],l[0][1]);c.lineTo(l[1][0],l[1][1]);c.stroke()});
  c.restore();
  measure(F[3][0],F[3][1]+42,F[2][0],F[2][1]+42,qs[0]?qs[0].raw:"a",34);
  skTag(skHas(m,"الحجم")?"الحجم = a³":"a³",cx,cy,null,null,"#ffd98a");
 }else{
  /* مثلث أو رباعي بزوايا ومربعات فيثاغورس */
  var w3=300*s,h3=(170+p.amplitude*150)*s;
  var A=[cx-w3/2,cy+h3/2],B=[cx+w3/2,cy+h3/2];
  var Cc=shape==="المثلث"?[cx-w3/2,cy-h3/2]:[cx+w3/2,cy-h3/2];
  var D=[cx-w3/2,cy-h3/2];
  if(skHas(m,"فيثاغورس")&&shape==="المثلث"){
   /* مربعات على الأضلاع الثلاثة */
   function square(p1,p2,col,flip){
    var dx=p2[0]-p1[0],dy=p2[1]-p1[1];
    var nx=-dy*(flip||1),ny=dx*(flip||1);
    skPoly([p1,p2,[p2[0]+nx,p2[1]+ny],[p1[0]+nx,p1[1]+ny]],col,
      "rgba(230,250,255,.85)",2.6)}
   c.save();c.translate(380,300);c.scale(.62,.62);c.translate(-380,-300);
   square(A,B,"rgba(47,196,168,.55)",1);
   square(D,A,"rgba(255,190,80,.55)",1);
   square(B,D,"rgba(220,90,120,.5)",1);
   c.restore()}
  var g4=c.createLinearGradient(0,cy-h3/2,0,cy+h3/2);
  g4.addColorStop(0,"rgba(130,205,250,.9)");g4.addColorStop(1,"rgba(40,110,175,.92)");
  skPoly(shape==="المثلث"?[A,B,D]:[A,B,Cc,D],g4,"rgba(235,252,255,.98)",5);
  /* شبكة داخل الشكل */
  c.save();c.beginPath();
  (shape==="المثلث"?[A,B,D]:[A,B,Cc,D]).forEach(function(q,i){
   if(i)c.lineTo(q[0],q[1]);else c.moveTo(q[0],q[1])});
  c.closePath();c.clip();
  c.strokeStyle="rgba(255,255,255,.35)";c.lineWidth=2;
  for(var gx=cx-w3/2;gx<cx+w3/2;gx+=30){
   c.beginPath();c.moveTo(gx,cy-h3/2);c.lineTo(gx,cy+h3/2);c.stroke()}
  for(var gy=cy-h3/2;gy<cy+h3/2;gy+=30){
   c.beginPath();c.moveTo(cx-w3/2,gy);c.lineTo(cx+w3/2,gy);c.stroke()}
  c.restore();
  if(shape==="المثلث"){
   skRR(A[0],A[1]-34,34,34,3,null,"#ffd98a",3.6);
   var ang=Math.atan2(h3,w3);
   c.save();c.strokeStyle="#ffd98a";c.lineWidth=3.6;
   c.beginPath();c.arc(B[0],B[1],64,3.14,3.14+ang);c.stroke();c.restore();
   skTag(Math.round(ang*180/3.1416)+"°",B[0]-96,B[1]-30,null,null,"#ffd98a");
   skTag(skHas(m,"الوتر")?"الوتر":"c",(B[0]+D[0])/2+54,(B[1]+D[1])/2-20,
     (B[0]+D[0])/2,(B[1]+D[1])/2,"#ff9ec0");
   [A,B,D].forEach(function(q,i){
    skCircle(q[0],q[1],8,"#ffffff");
    skText("ABC"[i],q[0]+(i===1?30:-30),q[1]+(i===2?-24:24),20,"#e8f6ff","center",900)})}
  measure(A[0],A[1]+46,B[0],B[1]+46,qs[0]?qs[0].raw:"a",36);
  skLine(A[0]-46,A[1],A[0]-46,D[1],"rgba(255,217,138,.92)",2.6,[6,7]);
  skTag(qs[1]?qs[1].raw:"b",A[0]-86,cy,null,null,"#ffd98a")}
 /* فرجار */
 c.save();c.translate(656,120);c.rotate(.2);
 skCircle(0,0,13,"#c8d4dc","#7a8896");
 skTube([[0,0],[-46,150]],6,"#9fb4c4");
 skTube([[0,0],[52,144]],6,"#7d93a6");
 skPoly([[-46,150],[-52,182],[-40,182]],"#e8f6ff");
 skRR(44,140,15,44,6,"#33454f");
 c.restore();
 skTag(shape,380,56);
 skTagIf(m,"المساحة",140,470,240,400);
 skQuantityStrip(m,SKH-14)}

function skDrawData(m,p,t){
 var c=C();
 c.fillStyle="#f2efe8";c.fillRect(-220,-120,SKW+440,SKH+240);
 skGrain(0,0,SKW,SKH,160,653,"#b8ae9a",.14,2.6);
 if(skHas(m,"الطلب")||skHas(m,"العرض")){
  var ox=150,oy=452;
  skArrow(ox,oy,700,oy,"#22333d",3.6);
  skArrow(ox,oy,ox,70,"#22333d",3.6);
  skText(L("الكمية","quantity"),660,oy+36,16,"#22333d");
  skText(L("السعر","price"),ox-46,90,16,"#22333d");
  var shift=(p.progress-.5)*190;
  var demand=[],supply=[];
  for(var i=0;i<=40;i++){var u=i/40;
   demand.push([ox+40+u*470+shift,110+u*u*300]);
   supply.push([ox+40+u*470,440-u*u*320])}
  skCurve(demand,"rgba(184,50,92,.25)",15);
  skCurve(demand,"#b8325c",5.4);
  skCurve(supply,"rgba(29,122,114,.25)",15);
  skCurve(supply,"#1d7a72",5.4);
  /* نقطة التوازن الحقيقية */
  var best=null,bd=1e9;
  demand.forEach(function(a){supply.forEach(function(b){
   var d=Math.hypot(a[0]-b[0],a[1]-b[1]);
   if(d<bd){bd=d;best=[(a[0]+b[0])/2,(a[1]+b[1])/2]}})});
  skLine(best[0],oy,best[0],best[1],"rgba(34,51,61,.6)",2.6,[6,8]);
  skLine(ox,best[1],best[0],best[1],"rgba(34,51,61,.6)",2.6,[6,8]);
  skGlow2(best[0],best[1],66,"rgba(255,190,90,.95)",.95);
  skSphere2(best[0],best[1],15,"#e8a020");
  skTag(L("التوازن","equilibrium"),best[0]+96,best[1]-44,best[0],best[1],"#ffd98a");
  skTagIf(m,"الطلب",620+shift*.5,430,580+shift*.5,400,"#ff9ec0");
  skTagIf(m,"العرض",640,110,600,140,"#5fe8d8");
  skQuantityStrip(m,SKH-14);return}
 var qs=m.quantities.slice(0,7);
 if(qs.length<3)qs=m.entities.slice(0,5).map(function(e,i){
   return {raw:String(e.count||i+2),value:e.count||i+2,unit:"",context:e.label}});
 var max=Math.max.apply(null,qs.map(function(q){return Math.abs(q.value)||1}));
 var base=452,x0=110,w=(SKW-200)/qs.length;
 c.save();c.strokeStyle="rgba(90,110,130,.25)";c.lineWidth=1.6;
 for(var i2=0;i2<=6;i2++){var y=base-i2*56;
  c.beginPath();c.moveTo(84,y);c.lineTo(716,y);c.stroke();
  skText(Math.round(max*i2/6),58,y,13,"#6b7a86")}
 c.restore();
 skLine(84,base,724,base,"#22333d",4);
 var cols=[["#2fc4a8","#128a76"],["#f0b44a","#c87f14"],["#5db3e8","#2470b0"],
  ["#a99ae0","#6b52b8"],["#e07a63","#b04530"],["#7fc96b","#3f8a30"],["#e88ab0","#b84a78"]];
 var active=Math.min(qs.length-1,Math.floor(p.progress*qs.length));
 qs.forEach(function(q,i){
  var h=40+Math.abs(q.value)/max*300;
  var x=x0+i*w+w/2,bw=Math.min(86,w*.68);
  var grow=clamp((t*.7-i*.12),0,1);
  h*=0.25+grow*.75;
  c.save();c.shadowColor="rgba(60,60,60,.35)";c.shadowBlur=14;c.shadowOffsetY=7;
  var g=c.createLinearGradient(x-bw/2,0,x+bw/2,0);
  g.addColorStop(0,cols[i%7][0]);g.addColorStop(1,cols[i%7][1]);
  skRR(x-bw/2,base-h,bw,h,12,g,i===active?"#22333d":null,3.4);
  c.restore();
  skRR(x-bw/2+7,base-h+8,bw*.26,h-16,8,"rgba(255,255,255,.42)");
  skTag(q.raw,x,base-h-30,null,null,i===active?"#ffd98a":null);
  var label=m.entities[i]?m.entities[i].label:skShort(q.context,18);
  skWrap(skShort(label,26),x,base+40,w-8,13.5,"#33454f",2,18)});
 var avg=qs.reduce(function(a,q){return a+Math.abs(q.value)},0)/qs.length;
 var ay=base-(40+avg/max*300);
 skLine(84,ay,724,ay,"#b8325c",3.6,[9,8]);
 skTag((skHas(m,"المتوسط")?"المتوسط ":"")+
   (Math.round(avg*10)/10),664,ay-30,640,ay,"#ff9ec0");
 skText(skShort(m.title,50),380,52,20,"#22333d","center",900);
 skQuantityStrip(m,SKH-12)}


function skDrawCyber(m,p,t){
 var c=C();
 skSky([[0,"#0a1220"],[.6,"#0f1c2e"],[1,"#081020"]]);
 /* شبكة خلفية */
 var R=skRnd(659),nodes=[];
 for(var i=0;i<34;i++)nodes.push([R()*SKW,R()*SKH]);
 c.save();c.strokeStyle="rgba(80,160,220,.16)";c.lineWidth=1.4;
 nodes.forEach(function(a,i){nodes.slice(i+1).forEach(function(b){
  if(Math.hypot(a[0]-b[0],a[1]-b[1])<170){
   c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}})});
 nodes.forEach(function(a){skCircle(a[0],a[1],3,"rgba(130,205,250,.7)")});
 c.restore();
 var attack=p.amount,def=p.strength;
 /* أرضية غرفة خوادم */
 c.save();
 var g=c.createLinearGradient(0,430,0,580);
 g.addColorStop(0,"#16263a");g.addColorStop(1,"#0a1422");
 c.fillStyle=g;c.fillRect(-60,430,880,170);
 c.strokeStyle="rgba(90,170,230,.28)";c.lineWidth=1.6;
 for(var x=-40;x<820;x+=64){c.beginPath();c.moveTo(x,430);
  c.lineTo(x-90,580);c.stroke()}
 for(var y=452;y<580;y+=26){c.beginPath();c.moveTo(-60,y);c.lineTo(820,y);c.stroke()}
 c.restore();
 function server(x,y,s,hue){
  c.save();c.shadowColor="rgba(0,0,0,.6)";c.shadowBlur=20;c.shadowOffsetY=10;
  var bg=c.createLinearGradient(x-46*s,0,x+46*s,0);
  bg.addColorStop(0,"#33465c");bg.addColorStop(.4,"#22334a");bg.addColorStop(1,"#121e30");
  skRR(x-46*s,y-190*s,92*s,190*s,10,bg,"rgba(130,190,240,.5)",2);c.restore();
  for(var u=0;u<7;u++){
   var uy=y-178*s+u*26*s;
   skRR(x-38*s,uy,76*s,20*s,5,"#16243a","rgba(110,170,225,.4)",1.4);
   c.save();c.strokeStyle="rgba(90,140,190,.6)";c.lineWidth=2;
   for(var v=0;v<6;v++){c.beginPath();
    c.moveTo(x-30*s+v*7*s,uy+4*s);c.lineTo(x-30*s+v*7*s,uy+16*s);c.stroke()}
   c.restore();
   for(var l=0;l<3;l++){
    var on=Math.sin(t*4+u*2.3+l*1.7+x)>.1;
    skCircle(x+(16+l*11)*s,uy+10*s,3.6*s,
      on?(l===2?"#ffd98a":hue||"#4fe8b8"):"rgba(90,120,150,.5)")}}
  skEllipse(x,y+8,58*s,9*s,"rgba(80,180,255,.22)")}
 function laptop(x,y,s,screen){
  skShadow(x,y+10,86*s,11*s,.5);
  c.save();c.translate(x,y);c.scale(s,s);
  skRR(-66,-96,132,88,9,"#1a2432","rgba(160,200,240,.7)",2.4);
  skRR(-58,-88,116,72,6,"#0a1622");
  c.save();c.beginPath();c.rect(-58,-88,116,72);c.clip();
  if(screen==="code"){
   var R2=skRnd(661);
   for(var i2=0;i2<9;i2++){
    var w=34+R2()*66;
    skRR(-50+((i2%3)*12),-80+i2*8.4,w,4.6,2,
      i2%4===0?"#ff6a5a":i2%3?"#4fe8b8":"#7fc8ff")}
  }else{
   skCircle(0,-56,20,"rgba(90,180,240,.35)","#7fc8ff");
   skEllipse(0,-56,20,8,null,"rgba(127,200,255,.8)");
   skEllipse(0,-56,8,20,null,"rgba(127,200,255,.8)");
   skRR(-42,-24,84,7,4,"rgba(160,210,250,.7)");
   skRR(-30,-12,60,7,4,"rgba(160,210,250,.45)")}
  c.restore();
  skPoly([[-74,-6],[74,-6],[92,16],[-92,16]],"#33465c","rgba(160,200,240,.6)",2);
  c.save();c.fillStyle="rgba(10,18,30,.8)";
  for(var r=0;r<3;r++)for(var k=0;k<11;k++)
   c.fillRect(-58+k*11+r*3,-2+r*6,8,4);
  c.restore();c.restore()}
 /* المهاجم */
 var ax=118,ay=404;
 skPerson(ax,ay+34,.98,["#2c2c38","#1d1d28","#101018"],"#c98d68","plain",663);
 c.save(); /* غطاء رأس */
 c.fillStyle="#1d1d28";c.beginPath();
 c.ellipse(ax,ay-172,36,42,0,3.0,6.6);c.fill();
 c.fillStyle="rgba(255,90,70,.9)";
 skEllipse(ax-9,ay-168,5,3,"#ff6a5a");skEllipse(ax+9,ay-168,5,3,"#ff6a5a");
 c.restore();
 laptop(ax+24,ay+42,.92,"code");
 skTag(skPick(m,["المهاجم","الهجوم","اليوم الصفري"])||"المهاجم",ax,ay-240,ax,ay-200,"#ff9a8a");
 /* سحابة الإنترنت */
 var cx=302,cy=150;
 c.save();c.globalAlpha=.95;
 [[0,0,52],[-48,10,38],[48,10,40],[-14,-22,40],[22,-18,36]].forEach(function(q){
  var cg=c.createRadialGradient(cx+q[0]-10,cy+q[1]-12,4,cx+q[0],cy+q[1],q[2]);
  cg.addColorStop(0,"rgba(190,225,250,.95)");cg.addColorStop(1,"rgba(90,140,190,.9)");
  skCircle(cx+q[0],cy+q[1],q[2],cg)});
 c.restore();
 skCircle(cx,cy,27,null,"rgba(20,60,100,.8)");
 skEllipse(cx,cy,27,11,null,"rgba(20,60,100,.7)");
 skEllipse(cx,cy,11,27,null,"rgba(20,60,100,.7)");
 skTagIf(m,"الشبكة",cx,66,cx,104);
 /* جدار الحماية: جدار طوب بقبة طاقة */
 var fx=438;
 var wallH=210+def*130;
 c.save();
 for(var r2=0;r2<Math.round(wallH/27);r2++){
  var yy=452-r2*27;
  for(var b=0;b<2;b++){
   var off=(r2%2)?18:0;
   var bg2=c.createLinearGradient(0,yy-25,0,yy);
   bg2.addColorStop(0,"#c86a52");bg2.addColorStop(1,"#8f3d2c");
   skRR(fx-44+b*46+off-9,yy-25,43,24,5,bg2,"rgba(70,35,26,.85)",1.8)}}
 c.restore();
 c.save();
 var dg=c.createRadialGradient(fx,300,20,fx,300,240);
 dg.addColorStop(0,"rgba(90,220,255,0)");
 dg.addColorStop(.82,"rgba(90,220,255,"+(.1+def*.24)+")");
 dg.addColorStop(1,"rgba(90,220,255,0)");
 c.fillStyle=dg;c.beginPath();
 c.ellipse(fx+40,306,150+def*70,220,0,0,6.284);c.fill();
 c.strokeStyle="rgba(130,230,255,"+(.4+def*.55)+")";c.lineWidth=3.4;
 c.setLineDash([10,9]);c.lineDashOffset=-t*44;
 c.beginPath();c.ellipse(fx+40,306,150+def*70,220,0,3.6,5.9);c.stroke();
 c.restore();
 /* درع */
 c.save();c.translate(fx,452-wallH-52);
 var sg=c.createLinearGradient(0,-46,0,52);
 sg.addColorStop(0,"#7fe8d8");sg.addColorStop(.5,"#1d9a92");sg.addColorStop(1,"#0c5c60");
 c.fillStyle=sg;c.beginPath();
 c.moveTo(0,-48);
 c.bezierCurveTo(30,-38,44,-38,46,-38);
 c.bezierCurveTo(46,8,34,38,0,56);
 c.bezierCurveTo(-34,38,-46,8,-46,-38);
 c.bezierCurveTo(-44,-38,-30,-38,0,-48);
 c.closePath();c.fill();
 c.strokeStyle="rgba(220,255,250,.95)";c.lineWidth=3.4;c.stroke();
 c.strokeStyle="#ffffff";c.lineWidth=8;c.lineCap="round";c.lineJoin="round";
 c.beginPath();c.moveTo(-20,0);c.lineTo(-5,17);c.lineTo(24,-18);c.stroke();
 c.restore();
 skTag(skPick(m,["جدار الحماية","نظام كشف التسلل","النموذج"])||"الحماية",
   fx,452-wallH-126,fx,452-wallH-96,"#7fe8d8");
 /* خوادم وقاعدة بيانات ومستخدم */
 server(590,452,1.06);server(688,452,.94,"#7fc8ff");
 skTagIf(m,"الخادم",640,196,620,250);
 if(skHas(m,"قاعدة البيانات")){
  var dx=540,dy=452;
  for(var i3=0;i3<3;i3++){
   var yy2=dy-i3*34;
   var dbg=c.createLinearGradient(dx-42,0,dx+42,0);
   dbg.addColorStop(0,"#2c7a9e");dbg.addColorStop(.4,"#5fb8dc");dbg.addColorStop(1,"#174a68");
   c.fillStyle=dbg;c.fillRect(dx-42,yy2-30,84,30);
   skEllipse(dx,yy2,42,12,"#174a68");
   skEllipse(dx,yy2-30,42,12,"#8fd4f0","rgba(220,250,255,.9)")}
  skTag("قاعدة البيانات",540,318,540,346)}
 if(skHas(m,"المستخدم")){
  skPerson(736,470,.78,["#2f7a5c","#1f5c44","#123c2c"],"#e0aa80","plain",673);
  laptop(712,486,.6,"web");
  skTag("المستخدم",724,286,736,330)}
 /* حزم: حمراء تصطدم وخضراء تعبر */
 var lanes=[190,250,316,382];
 lanes.forEach(function(y3,li){
  skLine(170,y3,700,y3,"rgba(100,180,240,.18)",2.4,[4,10])});
 for(var i4=0;i4<Math.round(8+attack*34);i4++){
  var lane=lanes[i4%4];
  var u=((t*(.22+attack*.34)+i4/22)%1);
  var hostile=i4%3!==2;
  var stopX=fx-58-def*36;
  var x4=hostile?170+Math.min(u*1.25,1)*(stopX-170):170+u*530;
  var y4=lane+Math.sin(i4*5+u*6)*7;
  if(hostile&&u>.8){
   var f=(u-.8)/.2;
   c.save();c.globalAlpha=1-f;
   skGlow2(stopX,y4,30+f*46,"rgba(255,110,80,.95)",.95);
   for(var s2=0;s2<7;s2++){
    var a=s2/7*6.284+i4;
    skLine(stopX,y4,stopX+Math.cos(a)*(14+f*40),y4+Math.sin(a)*(14+f*40),
      "#ffb06a",3.4)}
   c.restore();continue}
  c.save();c.translate(x4,y4);
  skRR(-15,-10,30,20,6,hostile?"#c23a2e":"#128a76",
    hostile?"#ffb0a0":"#8ff0d8",2);
  skText(hostile?"!":"✓",0,1,14,"#ffffff","center",900);
  c.restore();
  skLine(x4-46,y4,x4-17,y4,hostile?"rgba(255,110,90,.6)":"rgba(90,230,200,.6)",3.4)}
 /* تنبيهات الكشف */
 if(skHas(m,"نظام كشف التسلل")||skHas(m,"النموذج")){
  for(var i5=0;i5<4;i5++){
   var u5=((t*.3+i5/4)%1);
   c.save();c.globalAlpha=1-u5;
   c.strokeStyle="#ffd98a";c.lineWidth=3.4;
   c.beginPath();c.arc(fx-70,250+i5*54,14+u5*54,0,6.284);c.stroke();
   c.restore()}
  skTag("تنبيه",fx-118,150,fx-76,220,"#ffd98a")}
 if(skHas(m,"التشفير")||skHas(m,"كلمة المرور")){
  var kx=640,ky=120;
  skRR(kx-34,ky,68,56,11,"#e8a020","rgba(140,95,20,.9)",2.6);
  c.save();c.strokeStyle="#c8d4dc";c.lineWidth=9;
  c.beginPath();c.arc(kx,ky+2,25,3.14,6.284);c.stroke();c.restore();
  skCircle(kx,ky+24,9,"#5c4208");
  skRR(kx-4,ky+24,8,18,4,"#5c4208");
  skTag(skHas(m,"التشفير")?"التشفير":"كلمة المرور",kx,ky+92,kx,ky+58,"#ffd98a")}
 skTagIf(m,"الحزم",250,470,260,390);
 skTagIf(m,"الثغرة",330,470,380,400,"#ff9a8a");
 skQuantityStrip(m,SKH-12)}

function skDrawAlgorithm(m,p,t){
 var c=C();
 skSky([[0,"#141e2c"],[1,"#0c1420"]]);
 var neural=skHas(m,"الشبكة العصبية")||skHas(m,"التعلم العميق")||
   skHas(m,"التعلم المعزز")||skHas(m,"الذكاء الاصطناعي");
 if(neural){
  /* شبكة عصبية بطبقات وأوزان حية */
  var layers=[4,6,6,3],pos=[];
  layers.forEach(function(n,li){
   var x=140+li*168,col=[];
   for(var i=0;i<n;i++)col.push([x,286+(i-(n-1)/2)*76]);
   pos.push(col)});
  for(var li2=0;li2<3;li2++)
   pos[li2].forEach(function(a,i){pos[li2+1].forEach(function(b,j){
    var w=Math.abs(Math.sin(i*2.7+j*1.9+li2*3+t*.6));
    c.save();c.globalAlpha=.12+w*.6;
    skLine(a[0],a[1],b[0],b[1],w>.62?"#4fe8b8":"#5d8fc8",1.2+w*3.4);
    c.restore();
    if(w>.78){
     var u=((t*(.4+p.speed)+i*.17+j*.11)%1);
     skGlow2(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,26,"rgba(120,245,205,.95)",.95)}})});
  pos.forEach(function(col,li3){col.forEach(function(q,i){
   var act=(Math.sin(t*2.4-li3*1.4+i*1.3)+1)/2;
   skGlow2(q[0],q[1],40+act*46,
     li3===3?"rgba(255,190,90,.95)":"rgba(90,200,255,.9)",.35+act*.6);
   skSphere2(q[0],q[1],22,li3===0?"#3d8fc8":li3===3?"#e8a020":"#2c7a9e");
   skCircle(q[0],q[1],22,null,"rgba(210,240,255,.85)")})});
  skTag(L("المدخلات","inputs"),140,84,140,150);
  skTag(L("طبقات مخفية","hidden layers"),392,60,392,110);
  skTag(L("القرار","decision"),644,84,644,190,"#ffd98a");
  if(skHas(m,"التعلم المعزز")){
   skArrow(644,400,220,470,"rgba(255,190,90,.92)",5,60);
   skTag(L("مكافأة تعود للوكيل","reward returns"),420,506,null,null,"#ffd98a");
   skTagIf(m,"الوكيل",140,470,140,420)}
  /* بيانات تدخل */
  for(var i3=0;i3<Math.round(6+p.amount*22);i3++){
   var u3=((t*(.3+p.speed*.6)+i3/18)%1);
   skRR(10+u3*104,170+((i3*53)%240)-9,26,18,5,
     i3%3?"#1d5a86":"#128a76","rgba(160,220,255,.8)",1.6)}
  skQuantityStrip(m,SKH-12);return}
 /* خط تنفيذ: محطات النص ونافذة كود */
 var steps=m.steps.slice(0,5);
 c.save();c.shadowColor="rgba(0,0,0,.55)";c.shadowBlur=22;c.shadowOffsetY=10;
 skRR(48,52,300,238,18,"#0e1826","rgba(130,190,240,.45)",2);c.restore();
 skRR(48,52,300,38,18,"#1a2c42");
 ["#ff6a5a","#ffd98a","#4fe8b8"].forEach(function(col,i){
  skCircle(76+i*26,71,7,col)});
 c.save();c.direction="ltr";
 var code=["input = read(data)","for item in input:","    if condition(item):",
   "        result.add(item)","    else: skip(item)","return result"];
 var line=Math.floor((t*(.6+p.speed*1.6))%code.length);
 code.forEach(function(l,i){
  if(i===line)skRR(60,104+i*30-14,276,28,7,"rgba(79,232,184,.16)");
  c.font="600 16px ui-monospace, Menlo, monospace";c.textAlign="left";
  c.textBaseline="middle";
  c.fillStyle=i===line?"#a8f5e0":"#8fb4d4";
  c.fillText(l,74,104+i*30);
  c.fillStyle="rgba(140,170,200,.6)";
  c.fillText(String(i+1),58,104+i*30)});
 c.restore();
 /* مصفوفة تُفرز */
 var bars=[.42,.86,.3,.68,.96,.52,.2,.76,.6,.36];
 var sorted=bars.slice().sort(function(a,b){return a-b});
 var prog=clamp(((t*.14*(1+p.speed))%1.4),0,1);
 bars.forEach(function(h,i){
  var hh=h+(sorted[i]-h)*prog;
  var x=430+i*31;
  var g=c.createLinearGradient(0,290-hh*190,0,290);
  g.addColorStop(0,i===Math.floor(prog*9)?"#ffd98a":"#5db3e8");
  g.addColorStop(1,"#1d5a86");
  skRR(x,290-hh*190,24,hh*190,7,g,"rgba(190,230,255,.6)",1.6)});
 skLine(414,290,752,290,"rgba(180,220,250,.7)",3.4);
 skTagIf(m,"المصفوفة",580,64,580,110);
 skTagIf(m,"الفرز",580,332,580,294);
 /* محطات الخطوات */
 var y=420;
 skLine(80,y,700,y,"rgba(120,190,240,.5)",6);
 steps.forEach(function(s,i){
  var x=110+i*(560/Math.max(1,steps.length-1||1));
  if(steps.length===1)x=380;
  var active=Math.floor(((t*(.3+p.speed*.7))%1)*steps.length)===i;
  if(active)skGlow2(x,y,86,"rgba(79,232,184,.9)",.9);
  c.save();c.translate(x,y);c.rotate(i%2?.785:0);
  skRR(-34,-34,68,68,i%2?10:18,active?"#128a76":"#1a2c42",
    active?"#8ff0d8":"rgba(140,200,245,.7)",3);
  c.restore();
  skText(i+1,x,y+2,24,"#ffffff","center",900);
  skWrap(s.label,x,y+76,142,13.5,"#c8e2f5",2,18);
  if(i<steps.length-1)skArrow(x+44,y,x+560/Math.max(1,steps.length-1)-46,y,
    "rgba(140,220,255,.85)",4)});
 if(skHas(m,"الحلقة")){
  skArrow(660,382,180,356,"rgba(255,190,90,.9)",4.4,44);
  skTag("الحلقة",420,336,null,null,"#ffd98a")}
 skQuantityStrip(m,SKH-10)}

function skDrawGrammar(m,p,t){
 var c=C();
 skSky([[0,"#f2ead8"],[1,"#e2d4b8"]]);
 skGrain(0,0,SKW,SKH,220,677,"#b8a482",.16,3);
 /* سبورة */
 c.save();c.shadowColor="rgba(70,55,35,.45)";c.shadowBlur=26;c.shadowOffsetY=12;
 skRR(46,52,668,300,18,"#5c4030");c.restore();
 var g=c.createLinearGradient(0,70,0,340);
 g.addColorStop(0,"#2c4a44");g.addColorStop(1,"#1d3632");
 skRR(66,72,628,262,12,g);
 skGrain(66,72,628,262,300,683,"#c8e0d8",.07,5);
 var roles=m.entities.filter(function(e){return e.kind==="word"||e.kind==="sentence"});
 if(roles.length<3)roles=m.entities.slice(0,5);
 roles=roles.slice(0,6);
 /* جملة قصيرة من النص نفسه على السبورة */
 var sent=m.sentences.filter(function(s){
   return s.length>18&&s.length<96})[0]||m.title;
 skWrap(sent,380,132,560,22,"#f0f6f0",2,32);
 skLine(160,178,600,178,"rgba(240,246,240,.5)",2.6);
 /* كلمات الجملة مكعبات بوظائفها */
 var words=String(sent).replace(/[«»"':،.؛؟!]/g,"").split(/\s+/)
   .filter(Boolean).slice(0,6);
 if(words.length<3)words=roles.map(function(r){return r.label});
 var cols=[["#2fc4a8","#128a76"],["#f0b44a","#c87f14"],["#5db3e8","#2470b0"],
  ["#e88ab0","#b84a78"],["#a99ae0","#6b52b8"],["#7fc96b","#3f8a30"]];
 var spread=.7+p.spread*.6;
 words.forEach(function(w,i){
  var u=words.length===1?.5:i/(words.length-1);
  var x=380+(.5-u)*560*spread;      /* العربية من اليمين */
  var y=262+Math.sin(t*1.6+i*1.4)*5;
  c.save();c.shadowColor="rgba(0,0,0,.4)";c.shadowBlur=14;c.shadowOffsetY=7;
  var bg=c.createLinearGradient(0,y-36,0,y+36);
  bg.addColorStop(0,cols[i%6][0]);bg.addColorStop(1,cols[i%6][1]);
  skRR(x-56,y-36,112,72,15,bg,"rgba(255,255,255,.85)",2.6);c.restore();
  skRR(x-56,y-36,112,20,10,"rgba(255,255,255,.34)");
  skText(skShort(w,14),x,y+2,20,"#ffffff","center",900);
  if(roles[i]){
   skLine(x,y+40,x,y+92,"rgba(90,70,50,.8)",2.6,[4,6]);
   skTag(roles[i].label,x,y+114,null,null,cols[i%6][0])}});
 /* طباشير وممسحة وكتب */
 skRR(66,344,628,14,7,"#7a5a42");
 c.save();c.translate(150,340);c.rotate(-.08);
 skRR(-34,-7,68,13,7,"#ffffff");c.restore();
 skRR(560,326,86,22,7,"#8a6a4a");
 skRR(566,344,74,12,5,"#4a4038");
 [0,1,2].forEach(function(i){
  var x=110+i*10,y=500-i*30;
  skRR(x,y-26,190-i*18,28,7,["#7e2238","#1d5a6b","#2f6b45"][i],
    "rgba(70,50,35,.7)",2);
  skRR(x+8,y-21,170-i*18,18,4,"#f3ecdc")});
 skTagIf(m,"الإعراب",640,470,600,420);
 skQuantityStrip(m,SKH-14)}

/* ---------- بنية النص نفسه: مراحل، مقارنة، أسباب، خريطة ---------- */
function skSceneRoom(m,t){
 var c=C();
 skSky([[0,"#1d2c34"],[.6,"#243a42"],[1,"#16242c"]]);
 /* نافذة ورفوف: غرفة دراسة لا فراغ */
 c.save();c.globalAlpha=.8;
 skRR(596,54,128,190,64,"#b8dcec","rgba(90,70,50,.9)",7);
 c.save();c.beginPath();c.rect(596,54,128,190);c.clip();
 skSun(700,104,24,t,false);
 skMountain(560,260,240,110,"#6d8f86","#4f7166",false,691);
 c.restore();
 skLine(660,54,660,244,"rgba(90,70,50,.9)",6);
 skLine(596,150,724,150,"rgba(90,70,50,.9)",6);
 c.restore();
 c.save();c.globalAlpha=.72;
 [120,216].forEach(function(y,si){
  skRR(36,y,240,12,6,"#5c4030");
  var R=skRnd(700+si*7);
  for(var x=48;x<256;){
   var w=13+R()*15,h=62+R()*26;
   skRR(x,y-h,w,h,4,["#7e2238","#1d5a6b","#2f6b45","#c89a3c","#6b4a9e"][Math.floor(R()*5)],
     "rgba(40,30,20,.7)",1.4);
   skRR(x+2,y-h+8,w-4,5,2,"rgba(240,220,180,.85)");
   x+=w+3}});
 c.restore();
 skBench(486,true)}
function skDrawProcess(m,p,t){
 var c=C();skSceneRoom(m,t);
 var steps=m.steps.slice(0,6);
 var pts=steps.map(function(s,i){
  var u=steps.length===1?.5:i/(steps.length-1);
  return [116+u*540,330-Math.sin(u*3.14)*96+((i%2)?34:-10)]});
 /* طريق مرصوف بين المحطات */
 c.save();c.strokeStyle="rgba(20,32,38,.9)";c.lineWidth=42;c.lineCap="round";
 c.beginPath();pts.forEach(function(q,i){if(i)c.lineTo(q[0],q[1]+64);else c.moveTo(q[0],q[1]+64)});
 c.stroke();
 c.strokeStyle="#3d5563";c.lineWidth=34;c.stroke();
 c.setLineDash([16,20]);c.strokeStyle="rgba(255,230,180,.9)";c.lineWidth=4.4;
 c.lineDashOffset=-t*60;c.stroke();c.restore();
 var active=Math.min(steps.length-1,Math.floor(p.progress*steps.length));
 steps.forEach(function(s,i){
  var q=pts[i];
  skShadow(q[0],q[1]+78,76,12,.5);
  /* محطة: عمود ولافتة وبطاقة */
  skTube([[q[0],q[1]+70],[q[0],q[1]+18]],7,"#5d707a","rgba(220,240,250,.6)");
  if(i===active)skGlow2(q[0],q[1]-24,120,"rgba(255,205,110,.95)",.85);
  skCard(q[0],q[1]-34,164,128,s.label,skShort(s.sentence,84),
    ["#0e7c6b","#c87f14","#2470b0","#b8325c","#6b52b8","#3f8a30"][i%6]);
  skCircle(q[0],q[1]+64,25,i===active?"#e8a020":"#22333d","rgba(255,230,190,.95)");
  skText(i+1,q[0],q[1]+66,20,"#ffffff","center",900);
  if(i<steps.length-1){
   var b=pts[i+1];
   var u=((t*.34*(1+p.speed)+i*.2)%1);
   skCircle(q[0]+(b[0]-q[0])*u,q[1]+64+(b[1]-q[1])*u,8,"#ffd98a")}});
 skText(skShort(m.title,54),380,58,20,"#e8f2f0","center",900);
 skQuantityStrip(m,SKH-14)}
function skDrawComparison(m,p,t){
 var c=C();skSceneRoom(m,t);
 var ents=m.entities.slice();
 var a=ents[0]?ents[0].label:"الطرف الأول";
 var b=ents[1]?ents[1].label:"الطرف الثاني";
 /* ميزان حقيقي يميل بالمنزلق */
 var tilt=(p.progress-.5)*.3+Math.sin(t*1.2)*.018;
 var cx=380,top=150;
 skTube([[cx,486],[cx,top]],11,"#c89a4a","rgba(255,235,190,.8)");
 skEllipse(cx,492,86,15,"#8f6c2c");
 skPoly([[cx-52,492],[cx+52,492],[cx+18,448],[cx-18,448]],"#a97f36","rgba(110,82,36,.8)",2);
 skCircle(cx,top,19,"#e8c832","#a97f36");
 skPoly([[cx,top-58],[cx-13,top-16],[cx+13,top-16]],"#e8c832");
 var ends=[[-1,a,"#128a76",ents.slice(2,5)],[1,b,"#b8325c",ents.slice(5,8)]];
 c.save();c.translate(cx,top);c.rotate(tilt);
 skTube([[-268,0],[268,0]],8,"#c89a4a","rgba(255,235,190,.8)");
 c.restore();
 ends.forEach(function(e,idx){
  var x=cx+e[0]*268*Math.cos(tilt);
  var y=top+e[0]*268*Math.sin(tilt);
  var py=y+128;
  [-74,0,74].forEach(function(o){
   skLine(x,y,x+o,py,"rgba(220,200,170,.9)",3.4)});
  c.save();
  var g=c.createLinearGradient(0,py,0,py+52);
  g.addColorStop(0,"#e8c87a");g.addColorStop(1,"#9a7424");
  c.fillStyle=g;c.beginPath();
  c.moveTo(x-96,py);
  c.bezierCurveTo(x-70,py+56,x+70,py+56,x+96,py);
  c.closePath();c.fill();
  c.strokeStyle="rgba(120,90,40,.9)";c.lineWidth=3;c.stroke();
  c.restore();
  skEllipse(x,py,96,13,"#f0d896","rgba(120,90,40,.9)");
  /* بطاقة الطرف فوق كفته */
  var traits=e[3].map(function(q){return q.label});
  var sent=m.sentences.filter(function(s){
    return skN(s).indexOf(skN(e[1]))>=0})[0]||"";
  skCard(x,py-74,206,150,e[1],
    traits.length?traits.join(" · "):skShort(sent,100),e[2],
    idx?"◆":"●")});
 skText("VS",cx,300,30,"rgba(255,230,190,.9)","center",900);
 /* ما يجمعهما في الأسفل */
 var shared=m.relations[0];
 if(shared)skTag(skShort(shared.verb?shared.from+" "+shared.verb+" "+shared.to:
   shared.sentence,54),380,420);
 skText(skShort(m.title,54),380,58,20,"#e8f2f0","center",900);
 skQuantityStrip(m,SKH-14)}
function skDrawCausal(m,p,t){
 var c=C();skSceneRoom(m,t);
 var steps=m.steps.slice(0,6);
 var n=steps.length;
 var cycle=((t*.13*(1+p.speed))%1.35);
 steps.forEach(function(s,i){
  var u=n===1?.5:i/(n-1);
  var x=104+u*560,y=470;
  var fall=clamp((cycle*1.15-u*.86)*4,0,1);
  var ang=fall*1.18*(i===n-1?.55:1);
  skShadow(x+fall*60,y+12,70,10,.45);
  c.save();c.translate(x,y);c.rotate(ang);
  var g=c.createLinearGradient(0,-212,0,0);
  g.addColorStop(0,["#2fc4a8","#5db3e8","#f0b44a","#e88ab0","#a99ae0","#7fc96b"][i%6]);
  g.addColorStop(1,["#0e6b5c","#1d5a86","#a96f14","#a83a68","#4d3790","#2f6b26"][i%6]);
  c.shadowColor="rgba(0,0,0,.5)";c.shadowBlur=16;c.shadowOffsetY=7;
  skRR(-15,-212,30,212,9,g,"rgba(255,255,255,.85)",2.6);
  c.shadowBlur=0;
  skLine(-15,-106,15,-106,"rgba(255,255,255,.9)",3.4);
  for(var d=0;d<=i%5;d++)
   skCircle(((d%2)?-7:7),-186+d*34,5,"rgba(255,255,255,.95)");
  c.restore();
  if(fall>.86&&i<n-1){
   c.save();c.globalAlpha=1-(fall-.86)*5;
   skGlow2(x+92,y-120,70,"rgba(255,200,110,.95)",.95);
   c.restore()}
  skCard(x,150+((i%2)?26:0),158,116,s.label,skShort(s.sentence,78),
    ["#0e7c6b","#2470b0","#c87f14","#b8325c","#6b52b8","#3f8a30"][i%6]);
  skLine(x,214+((i%2)?26:0),x,y-224,"rgba(200,225,240,.55)",2.4,[4,7]);
  if(i<n-1)skArrow(x+36,244,x+560/Math.max(1,n-1)-40,244,
    "rgba(255,205,130,.9)",4.4)});
 skTag(L("سبب","cause"),104,526);
 skTag(L("النتيجة","result"),664,526,null,null,"#ffd98a");
 skQuantityStrip(m,36)}
function skDrawConcept(m,p,t){
 var c=C();skSceneRoom(m,t);
 skBook(380,392,470,196,m.seed);
 var ents=m.entities.slice(0,8);
 if(!ents.length)ents=[{label:m.title,kind:"concept"}];
 var R=skRnd(m.seed%100000+7);
 var spots=ents.map(function(e,i){
  if(i===0)return [380,196];
  var a=(i-1)/Math.max(1,ents.length-1)*6.284-1.9+(R()-.5)*.3;
  var r=(196+p.spread*92)*(0.86+R()*.26);
  return [clamp(380+Math.cos(a)*r*1.28,104,656),
          clamp(238+Math.sin(a)*r*.72,86,420)]});
 var byLabel={};
 ents.forEach(function(e,i){byLabel[e.label]=spots[i]});
 /* خيوط من الكتاب إلى مفاهيمه، وعلاقات النص بينها */
 spots.forEach(function(q,i){
  if(!i)return;
  c.save();c.strokeStyle="rgba(255,215,150,.34)";c.lineWidth=2.4;
  c.setLineDash([4,8]);c.lineDashOffset=-t*30;
  c.beginPath();c.moveTo(380,360);
  c.quadraticCurveTo((380+q[0])/2,300,q[0],q[1]+34);c.stroke();c.restore()});
 var rels=m.relations.filter(function(r){return byLabel[r.from]&&byLabel[r.to]});
 if(!rels.length)rels=ents.slice(1).map(function(e,i){
   return {from:ents[0].label,to:e.label,verb:""}});
 rels.slice(0,8).forEach(function(r,i){
  var a=byLabel[r.from],b=byLabel[r.to];if(!a||!b)return;
  var mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2-34;
  c.save();
  c.strokeStyle="rgba(110,225,205,"+(.45+p.speed*.5)+")";
  c.lineWidth=3;c.setLineDash([8,8]);c.lineDashOffset=-t*46;
  c.beginPath();c.moveTo(a[0],a[1]);
  c.quadraticCurveTo(mx,my,b[0],b[1]);c.stroke();c.restore();
  var u=((t*.3*(1+p.speed)+i*.16)%1);
  var qx=(1-u)*(1-u)*a[0]+2*(1-u)*u*mx+u*u*b[0];
  var qy=(1-u)*(1-u)*a[1]+2*(1-u)*u*my+u*u*b[1];
  skGlow2(qx,qy,30,"rgba(140,245,220,.95)",.95);
  skCircle(qx,qy,6,"#d8fff4");
  if(r.verb)skTag(r.verb,mx,my+12,null,null,"#8ff0d8")});
 ents.forEach(function(e,i){
  var q=spots[i],bob=Math.sin(t*1.3+i*1.7)*6;
  var sent=m.sentences.filter(function(s){
    return skN(s).indexOf(skN(e.label))>=0})[0]||"";
  if(i===0){
   skGlow2(q[0],q[1]+bob,130,"rgba(255,205,110,.9)",.8);
   skCard(q[0],q[1]+bob,222,132,e.label,skShort(sent,92),"#c87f14","✦");
  }else{
   skCard(q[0],q[1]+bob,168,104,e.label,skShort(sent,68),
     ["#0e7c6b","#2470b0","#b8325c","#6b52b8","#3f8a30","#c87f14","#2c7a9e"][i%7])}});
 /* حروف تتطاير من الكتاب */
 c.save();c.fillStyle="rgba(255,230,190,.85)";
 var letters="علمكتابدرسفهم";
 for(var i2=0;i2<18;i2++){
  var u2=((t*.14+i2/18)%1);
  var x=380+Math.sin(i2*4.3+u2*5)*(40+u2*230);
  var y=372-u2*260;
  c.save();c.globalAlpha=(1-u2)*.85;
  skText(letters[i2%letters.length],x,y,15+u2*13,"rgba(255,230,190,.95)");
  c.restore()}
 c.restore();
 skText(skShort(m.title,54),380,46,20,"#e8f2f0","center",900);
 skQuantityStrip(m,SKH-12)}

/* ---------- الموزّع ---------- */
var SK_DRAW={heart:skDrawHeart,cell:skDrawCell,dna:skDrawDNA,neuron:skDrawNeuron,
lungs:skDrawLungs,plant:skDrawPlant,ecosystem:skDrawEcosystem,
reaction:skDrawReaction,molecule:skDrawMolecule,atom:skDrawAtom,
circuit:skDrawCircuit,motion:skDrawMotion,forces:skDrawForces,
pendulum:skDrawPendulum,waves:skDrawWaves,optics:skDrawOptics,
astronomy:skDrawAstronomy,volcano:skDrawVolcano,water:skDrawWater,
geography:skDrawGeography,history:skDrawHistory,literature:skDrawLiterature,
math:skDrawMath,geometry:skDrawGeometry,data:skDrawData,cyber:skDrawCyber,
algorithm:skDrawAlgorithm,grammar:skDrawGrammar,process:skDrawProcess,
comparison:skDrawComparison,causal:skDrawCausal,concept:skDrawConcept};
var skDrawOld=llDraw;
llDraw=function(s,p,t){
 if(!s._m)skEnrichScene(s);
 var m=s._m,fn=m&&SK_DRAW[m.type];
 if(!fn)return skDrawOld(s,p,t);
 var c=LL.ctx;
 c.save();
 c.clearRect(0,0,LL.W,LL.H);
 var scale=Math.min(LL.W/SKW,LL.H/SKH)*LL.zoom;
 c.translate(LL.W/2+Math.sin(LL.rotY)*22,LL.H/2+Math.sin(LL.rotX)*14);
 c.scale(scale,scale);
 c.translate(-SKW/2,-SKH/2);
 SKM=m;SKP=p;SKT=t;
 try{fn(m,p,t)}catch(e){
  /* أي رسّام يتعثر لا يترك الطالب أمام سواد */
  try{skDrawConcept(m,p,t)}catch(e2){}}
 skVignette(.26);
 c.restore()};


/* ===== الكتاب التفاعلي 3D بأعلى المختبر (20261228b) =====
   إصلاح ظهور: البطاقة أول ما يراه الطالب في المختبر، وزر مثال يبني
   كتاباً بضغطة واحدة. غلاف وصفحات تنقلب بحركة CSS 3D ومجسّم يخرج
   من الصفحة. بلا صوت، بلا مكتبات خارجية. */
SKB.page=-1;SKB.flip="";
var SKB2_EXAMPLE_TITLE="الخلية: مدينة الحياة الصغيرة";
var SKB2_EXAMPLE="الخلية هي أصغر وحدة بناء في جسم الكائن الحي، وكل خلية محاطة بغشاء خلوي رقيق ينظم دخول المواد وخروجها من الخلية وإليها. \n## داخل الخلية وعضياتها\nداخل الخلية يوجد السيتوبلازم وهو سائل هلامي تسبح فيه عضيات الخلية وتحدث فيه تفاعلات كيميائية كثيرة. النواة هي مركز التحكم في الخلية لأنها تحتوي الحمض النووي الذي يحمل تعليمات بناء البروتينات وتحديد صفات الكائن الحي. الميتوكوندريا هي محطة الطاقة في الخلية، فهي تحرق الغذاء بوجود الأكسجين وتنتج الطاقة التي تحتاجها الخلية في أنشطتها. الريبوسومات تصنع البروتينات التي تبني أجزاء الخلية وتصلح ما يتلف منها. \n## الخلية النباتية والحيوانية\nفي الخلية النباتية توجد البلاستيدات الخضراء التي تقوم بعملية البناء الضوئي فتصنع الغذاء من ضوء الشمس والماء وثاني أكسيد الكربون. ويحيط بالخلية النباتية جدار خلوي صلب يعطيها الشكل والدعامة، بينما لا يوجد جدار خلوي في الخلية الحيوانية. تتعاون عضيات الخلية كلها مثل أقسام مدينة صغيرة: الغشاء بوابة المدينة، والنواة إدارتها، والميتوكوندريا محطة طاقتها، والريبوسومات مصانعها.";
function skb2Css(){if(SKB.css2)return;SKB.css2=1;var s=document.createElement("style");s.textContent=
".skb2-top{border:3px solid var(--amber);border-radius:26px;background:linear-gradient(160deg,var(--card),var(--teal-soft));padding:22px;margin:0 0 26px;box-shadow:0 14px 34px rgba(0,0,0,.18)}"+
".skb2-top h3{font-size:1.55rem;font-weight:900;margin:0 0 6px;line-height:1.5}"+
".skb2-top textarea{width:100%;min-height:96px;border-radius:16px;padding:13px;font:inherit;box-sizing:border-box}"+
".skb2-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:14px}"+
".skb2-actions .btn{font-size:1.08rem;padding:15px 24px;border-radius:16px;font-weight:900}"+
".skb2-file{display:inline-flex;align-items:center;gap:8px;cursor:pointer}"+
".skb2-book{perspective:1400px;margin-top:18px}"+
".skb2-cover{text-align:center;padding:44px 20px;border-radius:20px;color:#eafff8;background:linear-gradient(150deg,#0a3d36,#0a2422 60%,#3a2f10);border:2px solid var(--amber);transform-style:preserve-3d;animation:skb2pop .7s ease both}"+
".skb2-cover .big{font-size:3.4rem;display:block;animation:skb2float 3s ease-in-out infinite}"+
".skb2-cover h4{font-size:1.6rem;margin:12px 0 6px;line-height:1.6}"+
"@keyframes skb2float{0%,100%{transform:translateY(0) rotateY(-8deg)}50%{transform:translateY(-10px) rotateY(8deg)}}"+
"@keyframes skb2pop{from{opacity:0;transform:rotateY(-70deg) scale(.92)}to{opacity:1;transform:rotateY(0) scale(1)}}"+
".skb2-flip-next{animation:skb2flipN .55s ease both;transform-origin:right center}"+
".skb2-flip-prev{animation:skb2flipP .55s ease both;transform-origin:left center}"+
"@keyframes skb2flipN{from{opacity:.25;transform:rotateY(72deg)}to{opacity:1;transform:rotateY(0)}}"+
"@keyframes skb2flipP{from{opacity:.25;transform:rotateY(-72deg)}to{opacity:1;transform:rotateY(0)}}"+
".skb2-popout{animation:skb2rise .8s cubic-bezier(.2,1.4,.4,1) both;transform-style:preserve-3d}"+
"@keyframes skb2rise{from{opacity:0;transform:translateY(46px) rotateX(38deg) scale(.9)}to{opacity:1;transform:translateY(0) rotateX(0) scale(1)}}"+
"@media(max-width:640px){.skb2-top{padding:16px}.skb2-top h3{font-size:1.3rem}.skb2-actions .btn{flex:1}}";
document.head.appendChild(s)}
function skb2Top(){
 skbCss();skb2Css();
 var view=$("view-lab");if(!view)return;
 var host=$("skb2Top");
 if(!host){
  host=document.createElement("div");host.id="skb2Top";
  var builder=$("labBuilder");
  if(builder&&builder.parentNode===view)view.insertBefore(host,builder);
  else view.insertBefore(host,view.children[1]||null);
 }
 if(host.dataset.ready){skbRender();return}
 host.dataset.ready="1";
 host.innerHTML='<section class="skb2-top" aria-label="'+esc(L("الكتاب التفاعلي ثلاثي الأبعاد","The interactive 3D book"))+'">'+
  '<h3>📖 '+esc(L("الكتاب التفاعلي 3D — حوّل درسك إلى كتاب يُقلّب","Interactive 3D book — turn your lesson into a book you flip"))+'</h3>'+
  '<p class="hint" style="margin:0 0 12px">'+esc(L("الصق درسك أو ارفع PDF، فيصير كتاباً بغلاف وصفحات تنقلب ومجسّم يخرج من الصفحة وتدوّره بيدك، وسؤال في كل صفحة واختبار أخير. بلا صوت.","Paste your lesson or upload a PDF and it becomes a book with a cover, flipping pages, an object that rises from the page for you to turn, a question on every page and a final quiz. No voice."))+'</p>'+
  '<label class="fl" for="skb2Text">'+esc(L("الصق نص درسك هنا","Paste your lesson text here"))+'</label>'+
  '<textarea id="skb2Text" rows="4" placeholder="'+esc(L("الصق فقرة من محاضرتك أو كتابك…","Paste a passage from your lecture or book…"))+'"></textarea>'+
  '<div class="skb2-actions">'+
  '<button class="btn btn-teal" type="button" id="skb2Build">📖 '+esc(L("اصنع الكتاب التفاعلي","Make the interactive book"))+'</button>'+
  '<button class="btn btn-amber" type="button" id="skb2Example">▶ '+esc(L("جرّب مثالاً جاهزاً","Try a ready example"))+'</button>'+
  '<label class="btn btn-ghost skb2-file" for="skb2File">📄 '+esc(L("ارفع PDF","Upload a PDF"))+'</label>'+
  '<input class="sr-only" type="file" id="skb2File" accept=".pdf,application/pdf">'+
  '</div><div id="skb2Book" class="skb2-book"></div></section>';
 $("skb2Example").onclick=function(){
  LL.mode="text";LL.title=SKB2_EXAMPLE_TITLE;LL.text=SKB2_EXAMPLE;
  var t=$("skb2Text");if(t)t.value=SKB2_EXAMPLE;
  llBuild().then(function(){skb2Scroll()});
 };
 $("skb2Build").onclick=function(){
  var t=$("skb2Text"),txt=t?t.value.trim():"";
  if(txt){LL.mode="text";LL.text=txt;LL.title=LL.title||"";
   llBuild().then(function(){skb2Scroll()});return}
  if(LL.mode==="pdf"&&LL.file){llBuild().then(function(){skb2Scroll()});return}
  toast(esc(L("الصق درسك في الخانة أولاً، أو اضغط «جرّب مثالاً جاهزاً»","Paste your lesson in the box first, or tap “Try a ready example”")));
 };
 $("skb2File").onchange=function(){
  var f=this.files[0];this.value="";if(!f)return;
  LL.mode="pdf";LL.file=f;renderLabBuilder();
  llBuild().then(function(){skb2Scroll()});
 };
 skbRender();
}
function skb2Scroll(){var b=$("skb2Book");if(b&&b.scrollIntoView)b.scrollIntoView({behavior:"smooth",block:"start"})}
skbRender=function(){
 var host=$("skb2Book");if(!host)return;skbCss();skb2Css();
 var pages=skbPages();if(!pages.length){host.innerHTML="";return}
 var sig=(LL.plan.title||"")+"|"+pages.length+"|"+(pages[0].title||"");
 if(sig!==SKB.sig){SKB.sig=sig;SKB.page=-1;SKB.steps={};SKB.answers={};SKB.quiz={};SKB.flip=""}
 var total=pages.length+2,pg=clamp(SKB.page,-1,pages.length);SKB.page=pg;
 var flip=SKB.flip?" "+SKB.flip:"";SKB.flip="";
 var body="";
 if(pg===-1){
  body='<div class="skb2-cover'+flip+'" id="skbPage"><span class="big" aria-hidden="true">📖</span>'+
   '<h4>'+esc(LL.plan.title||L("كتابك التفاعلي","Your interactive book"))+'</h4>'+
   '<p>'+esc(L("كتاب من درسك: ","A book from your lesson: "))+pages.length+" "+esc(L("صفحات تفاعلية واختبار أخير. اسحب أو اضغط التالية لقلب الصفحة.","interactive pages and a final quiz. Swipe or tap Next to turn the page."))+'</p>'+
   '<button class="btn btn-amber" type="button" id="skbDownload">'+esc(L("نزّل الكتاب دون نت","Download the book offline"))+'</button></div>';
 }else if(pg<pages.length){
  var sc=pages[pg],ents=(sc.entities||[]).slice(0,6),step=SKB.steps[pg]||1;
  body='<div class="skb-page'+flip+'" id="skbPage"><h4>'+esc(L("صفحة ","Page ")+(pg+1))+" · "+esc(sc.title)+"</h4>"+
   '<p class="skb-explain">'+esc(skbShort(sc.explanation))+"</p>"+
   '<div class="skb-evidence"><b>'+esc(L("من نصك حرفياً","From your text, word for word"))+"</b>"+esc(sc.evidence||"")+"</div>"+
   skbDiagram(sc,step)+
   '<div class="skb-row"><button class="btn btn-teal btn-sm" type="button" id="skbStep"'+(step>=Math.max(1,ents.length)?" disabled":"")+">"+
   esc(L("الخطوة التالية في الشكل","Next step in the shape"))+'</button><span class="hint">'+
   esc(L("خطوة ","Step ")+Math.min(step,Math.max(1,ents.length))+" / "+Math.max(1,ents.length))+"</span></div>"+
   '<div class="skb2-popout"><canvas class="skb-canvas" id="skbCanvas" aria-label="'+esc(L("مجسّم ثلاثي الأبعاد يخرج من الصفحة، اسحب لتدويره","A 3D object rising from the page, drag to turn it"))+'"></canvas></div>'+
   '<div class="skb-row"><label for="skbSlider"><b>'+esc(L("اتساع المجسّم","Object spread"))+'</b></label>'+
   '<input type="range" id="skbSlider" min="10" max="100" value="'+SKB.slider+'"><span class="hint" id="skbSliderVal">'+SKB.slider+"%</span></div>"+
   '<p class="hint">'+esc(L("المجسّم خرج من صفحتك: اسحبه لتدويره، وحرّك المنزلق لترى عناصر الصفحة تتباعد وتتقارب حوله.","The object rose from your page: drag it to turn it, and move the slider to see this page's elements spread and gather around it."))+"</p>"+
   (sc.question?skbQuestion(sc.question,SKB.answers,pg):"")+"</div>";
 }else{
  var qs=skbQuizQs(),answered=Object.keys(SKB.quiz).length,
      score=qs.filter(function(q,i){return SKB.quiz[i]&&SKB.quiz[i].ok}).length;
  body='<div class="skb-page'+flip+'" id="skbPage"><h4>'+esc(L("الاختبار الأخير","The final quiz"))+"</h4>"+
   '<p class="hint">'+esc(L("كل سؤال من مادة درسك وبدليله الحرفي.","Every question is from your lesson material, with its literal evidence."))+"</p>"+
   qs.map(function(q,i){return skbQuestion(q,SKB.quiz,i)}).join("")+
   (answered>=qs.length&&qs.length?'<div class="feedback" style="margin-top:14px"><b>'+esc(L("نتيجتك: ","Your score: "))+score+" / "+qs.length+"</b> "+
    esc(score===qs.length?L("كاملة يا بطل.","Perfect, champion."):L("راجع الصفحات التي أخطأت فيها وجرّب من جديد.","Review the pages you missed and try again."))+"</div>":"")+"</div>";
 }
 var nav='<div class="skb-nav"><button class="btn btn-ghost" type="button" id="skbPrev"'+(pg===-1?" disabled":"")+">"+esc(L("الصفحة السابقة","Previous page"))+"</button>"+
  '<span class="hint">'+esc(pg===-1?L("الغلاف","Cover"):L("صفحة ","Page ")+(pg+2))+" / "+total+"</span>"+
  '<button class="btn btn-teal" type="button" id="skbNext"'+(pg>=pages.length?" disabled":"")+">"+
  esc(pg===-1?L("افتح الكتاب ←","Open the book →"):pg===pages.length-1?L("إلى الاختبار الأخير","To the final quiz"):L("الصفحة التالية","Next page"))+"</button></div>";
 host.innerHTML=body+nav;
 skb2Wire(pages);skbDrawLoop();
};
function skb2Go(dir,pages){
 var next=SKB.page+dir;
 if(next<-1||next>pages.length)return;
 SKB.flip=dir>0?"skb2-flip-next":"skb2-flip-prev";
 SKB.page=next;skbRender();
}
function skb2Wire(pages){
 var d=$("skbDownload");if(d)d.onclick=skbDownload;
 var pv=$("skbPrev");if(pv)pv.onclick=function(){skb2Go(-1,pages)};
 var nx=$("skbNext");if(nx)nx.onclick=function(){skb2Go(1,pages)};
 var st=$("skbStep");if(st)st.onclick=function(){SKB.steps[SKB.page]=(SKB.steps[SKB.page]||1)+1;skbRender()};
 var sl=$("skbSlider");if(sl)sl.oninput=function(){SKB.slider=+this.value;
  var v=$("skbSliderVal");if(v)v.textContent=SKB.slider+"%"};
 document.querySelectorAll("[data-skb-q]").forEach(function(b){b.onclick=function(){
  var key=+b.getAttribute("data-skb-q"),i=+b.getAttribute("data-i"),isQuiz=SKB.page>=pages.length;
  var q=isQuiz?skbQuizQs()[key]:(pages[SKB.page]&&pages[SKB.page].question);
  if(!q)return;var ok=i===q.answer;
  (isQuiz?SKB.quiz:SKB.answers)[key]={choice:i,ok:ok};markAnswer(ok);skbRender()}});
 var page=$("skbPage");
 if(page){var sx=null;
  page.addEventListener("touchstart",function(e){
   if(e.target.closest("button,input,canvas,textarea"))return;sx=e.touches[0].clientX},{passive:!0});
  page.addEventListener("touchend",function(e){
   if(sx==null)return;var dx=e.changedTouches[0].clientX-sx;sx=null;
   if(Math.abs(dx)<55)return;
   skb2Go(dx<0?1:-1,pages)},{passive:!0})}
 var cv=$("skbCanvas");
 if(cv){
  cv.addEventListener("pointerdown",function(e){SKB.drag={x:e.clientX,y:e.clientY};try{cv.setPointerCapture(e.pointerId)}catch(err){}});
  cv.addEventListener("pointermove",function(e){if(!SKB.drag)return;
   SKB.rotY+=(e.clientX-SKB.drag.x)*.012;SKB.rotX+=(e.clientY-SKB.drag.y)*.012;
   SKB.rotX=clamp(SKB.rotX,-1.4,1.4);SKB.drag={x:e.clientX,y:e.clientY}});
  ["pointerup","pointercancel"].forEach(function(ev){cv.addEventListener(ev,function(){SKB.drag=null})});
 }
}
var skb2RenderLessonLabOld=renderLessonLab;
renderLessonLab=function(){skb2RenderLessonLabOld();skb2Top()};


renderLab();SK_LOADED.lab=1;

/* ===== الكتاب التفاعلي داخل مختبر 3D (20261228b) =====
   خط البناء على فكرة Papermorph (DozenTwelve/Papermorph، رخصة MIT):
   درس PDF/نص ← خطة كتاب ← صفحات/مشاهد ← أشكال متحركة وأسئلة ←
   كتاب ويب ثابت خفيف يعمل دون نت. بلا صوت بطلب صاحب المنصة.
   لم يُنسخ أي كود من Papermorph؛ الفكرة وخط المراحل فقط، والتنفيذ هنا
   على جهاز الطالب من نص درسه حرفياً، بلا مكتبات خارجية. */
var SKB={sig:"",page:0,steps:{},answers:{},quiz:{},slider:50,rotX:.5,rotY:-.6,raf:0,open:!0,drag:null};
function skbPages(){return (LL.plan&&LL.plan.scenes)||[]}
function skbCss(){if(SKB.css)return;SKB.css=1;var s=document.createElement("style");s.textContent=
".skb{border:2px solid var(--amber);border-radius:24px;background:var(--card);padding:20px;margin:0 0 26px}"+
".skb-head{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.skb-head h3{font-size:1.3rem;font-weight:800;margin:0}"+
".skb-page{border:1.5px solid var(--line);border-radius:18px;padding:18px;margin-top:14px;background:var(--card2);overflow:hidden}"+
".skb-page h4{font-size:1.15rem;margin:0 0 8px}.skb-explain{line-height:1.9}"+
".skb-evidence{background:var(--amber-soft);border-radius:14px;padding:12px 15px;line-height:1.85;margin:12px 0}"+
".skb-evidence b{display:block;font-size:.85rem;margin-bottom:3px}"+
".skb-diagram{width:100%;height:auto;display:block;background:#0a2422;border-radius:14px}"+
".skb-node{transition:opacity .5s}.skb-link{stroke-dasharray:6 5;animation:skbdash 1.2s linear infinite}"+
"@keyframes skbdash{to{stroke-dashoffset:-11}}"+
".skb-canvas{width:100%;height:230px;display:block;background:#0a2422;border-radius:14px;touch-action:none;cursor:grab;margin-top:12px}"+
".skb-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:12px}"+
".skb-row input[type=range]{flex:1;min-width:140px}"+
".skb-nav{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:14px}"+
".skb-nav .hint{margin-inline:auto}"+
".skb .opts{display:grid;gap:8px;margin-top:10px}.skb .opt{text-align:start}"+
"@media(max-width:640px){.skb{padding:14px}.skb-page{padding:14px}}";
document.head.appendChild(s)}
function skbShort(t){t=String(t||"").replace(/\s+/g," ").trim();
 var parts=t.split(/(?<=[.!؟?])\s+/);var out=parts.slice(0,2).join(" ");
 return out.length>420?out.slice(0,420)+"…":out}
function skbDiagram(sc,step){
 var ents=(sc.entities||[]).slice(0,6);if(!ents.length)ents=[{label:sc.title,color:"teal"}];
 var W=640,H=210,cx=W/2,cy=H/2,pts=ents.map(function(e,i){
  if(i===0)return{x:cx,y:cy};
  var a=(i-1)/Math.max(1,ents.length-1)*6.283-1.57;
  return{x:cx+Math.cos(a)*225,y:cy+Math.sin(a)*72}});
 var links="",nodes="";
 pts.forEach(function(p,i){if(i===0)return;
  links+='<line class="skb-link" x1="'+pts[0].x+'" y1="'+pts[0].y+'" x2="'+p.x+'" y2="'+p.y+
   '" stroke="#2fc4a8" stroke-width="2" opacity="'+(i<step?0.9:0.12)+'"/>'});
 ents.forEach(function(e,i){var p=pts[i],on=i<step;
  nodes+='<g class="skb-node" opacity="'+(on?1:0.18)+'"><circle cx="'+p.x+'" cy="'+p.y+'" r="'+(i===0?34:27)+
   '" fill="'+(LL_COLORS[e.color]||"#2fc4a8")+'"/><text x="'+p.x+'" y="'+(p.y+4)+
   '" text-anchor="middle" font-size="13" font-weight="700" fill="#06231f">'+esc(String(e.label).slice(0,16))+"</text></g>"});
 return '<svg class="skb-diagram" viewBox="0 0 '+W+" "+H+'" role="img" aria-label="'+esc(sc.title)+'">'+links+nodes+"</svg>"}
function skbQuestion(q,store,key){
 var done=store[key];
 return '<b style="display:block;margin-top:16px">'+esc(L("سؤال من هذه الصفحة","A question from this page"))+"</b>"+
 '<p class="q-text" style="margin:8px 0 0">'+esc(q.prompt)+'</p><div class="opts">'+
 q.choices.map(function(c,i){var cls=done?(i===q.answer?" right":i===done.choice?" wrong":""):"";
  return '<button class="opt'+cls+'" type="button" data-skb-q="'+key+'" data-i="'+i+'"'+(done?" disabled":"")+">"+esc(c)+"</button>"}).join("")+"</div>"+
 (done?'<div class="feedback"><b class="'+(done.ok?"ok":"no")+'">'+esc(done.ok?L("صح يا بطل. ","Right, champion. "):L("قريب — انظر الدليل. ","Close — see the evidence. "))+"</b>"+esc(q.why)+"</div>":"")}
function skbQuizQs(){return skbPages().slice(0,5).map(function(s){return s.question}).filter(Boolean)}
function skbRender(){
 var host=$("skBook");if(!host)return;skbCss();
 var pages=skbPages();if(!pages.length){host.innerHTML="";return}
 var sig=(LL.plan.title||"")+"|"+pages.length+"|"+(pages[0].title||"");
 if(sig!==SKB.sig){SKB.sig=sig;SKB.page=0;SKB.steps={};SKB.answers={};SKB.quiz={}}
 var total=pages.length+1,pg=clamp(SKB.page,0,total-1);SKB.page=pg;
 var head='<div class="skb-head"><h3>📖 '+esc(L("الكتاب التفاعلي من درسك","The interactive book from your lesson"))+'</h3>'+
  '<button class="btn btn-ghost btn-sm" type="button" id="skbToggle">'+esc(SKB.open?L("إخفاء","Hide"):L("فتح الكتاب","Open the book"))+"</button>"+
  '<button class="btn btn-amber btn-sm" type="button" id="skbDownload">'+esc(L("نزّل الكتاب دون نت","Download the book offline"))+"</button></div>"+
  '<p class="hint" style="margin-top:8px">'+esc(L("صفحات من درسك نفسه: شرح مكتوب، شكل يتحرك خطوة خطوة، مجسّم تديره بيدك، وأسئلة بدليل حرفي من نصك. بلا صوت.","Pages from your own lesson: written explanation, a shape that moves step by step, an object you turn by hand, and questions with literal evidence from your text. No voice."))+"</p>";
 if(!SKB.open){host.innerHTML='<section class="skb">'+head+"</section>";skbWire(pages);return}
 var body="";
 if(pg<pages.length){
  var sc=pages[pg],ents=(sc.entities||[]).slice(0,6),step=SKB.steps[pg]||1;
  body='<div class="skb-page" id="skbPage"><h4>'+esc(L("صفحة ","Page ")+(pg+1))+" · "+esc(sc.title)+"</h4>"+
   '<p class="skb-explain">'+esc(skbShort(sc.explanation))+"</p>"+
   '<div class="skb-evidence"><b>'+esc(L("من نصك حرفياً","From your text, word for word"))+"</b>"+esc(sc.evidence||"")+"</div>"+
   skbDiagram(sc,step)+
   '<div class="skb-row"><button class="btn btn-teal btn-sm" type="button" id="skbStep"'+(step>=Math.max(1,ents.length)?" disabled":"")+">"+
   esc(L("الخطوة التالية في الشكل","Next step in the shape"))+'</button><span class="hint">'+
   esc(L("خطوة ","Step ")+Math.min(step,Math.max(1,ents.length))+" / "+Math.max(1,ents.length))+"</span></div>"+
   '<canvas class="skb-canvas" id="skbCanvas" aria-label="'+esc(L("مجسّم ثلاثي الأبعاد، اسحب لتدويره","A 3D object, drag to turn it"))+'"></canvas>'+
   '<div class="skb-row"><label for="skbSlider"><b>'+esc(L("اتساع المجسّم","Object spread"))+'</b></label>'+
   '<input type="range" id="skbSlider" min="10" max="100" value="'+SKB.slider+'"><span class="hint" id="skbSliderVal">'+SKB.slider+"%</span></div>"+
   '<p class="hint">'+esc(L("اسحب المجسّم لتدويره، وحرّك المنزلق لترى عناصر الصفحة تتباعد وتتقارب حوله.","Drag the object to turn it, and move the slider to see this page's elements spread out and come closer around it."))+"</p>"+
   (sc.question?skbQuestion(sc.question,SKB.answers,pg):"")+"</div>";
 }else{
  var qs=skbQuizQs(),answered=Object.keys(SKB.quiz).length,
      score=qs.filter(function(q,i){return SKB.quiz[i]&&SKB.quiz[i].ok}).length;
  body='<div class="skb-page" id="skbPage"><h4>'+esc(L("الاختبار الأخير","The final quiz"))+"</h4>"+
   '<p class="hint">'+esc(L("كل سؤال من مادة درسك وبدليله الحرفي.","Every question is from your lesson material, with its literal evidence."))+"</p>"+
   qs.map(function(q,i){return skbQuestion(q,SKB.quiz,i)}).join("")+
   (answered>=qs.length&&qs.length?'<div class="feedback" style="margin-top:14px"><b>'+esc(L("نتيجتك: ","Your score: "))+score+" / "+qs.length+"</b> "+
    esc(score===qs.length?L("كاملة يا بطل.","Perfect, champion."):L("راجع الصفحات التي أخطأت فيها وجرّب من جديد.","Review the pages you missed and try again."))+"</div>":"")+"</div>";
 }
 var nav='<div class="skb-nav"><button class="btn btn-ghost" type="button" id="skbPrev"'+(pg===0?" disabled":"")+">"+esc(L("الصفحة السابقة","Previous page"))+"</button>"+
  '<span class="hint">'+esc(L("صفحة ","Page ")+(pg+1)+" / "+total)+"</span>"+
  '<button class="btn btn-teal" type="button" id="skbNext"'+(pg>=total-1?" disabled":"")+">"+
  esc(pg===pages.length-1?L("إلى الاختبار الأخير","To the final quiz"):L("الصفحة التالية","Next page"))+"</button></div>";
 host.innerHTML='<section class="skb" aria-label="'+esc(L("الكتاب التفاعلي","Interactive book"))+'">'+head+body+nav+"</section>";
 skbWire(pages);skbDrawLoop();
}
function skbWire(pages){
 var t=$("skbToggle");if(t)t.onclick=function(){SKB.open=!SKB.open;skbRender()};
 var d=$("skbDownload");if(d)d.onclick=skbDownload;
 var pv=$("skbPrev");if(pv)pv.onclick=function(){SKB.page--;skbRender()};
 var nx=$("skbNext");if(nx)nx.onclick=function(){SKB.page++;skbRender()};
 var st=$("skbStep");if(st)st.onclick=function(){SKB.steps[SKB.page]=(SKB.steps[SKB.page]||1)+1;skbRender()};
 var sl=$("skbSlider");if(sl)sl.oninput=function(){SKB.slider=+this.value;
  var v=$("skbSliderVal");if(v)v.textContent=SKB.slider+"%"};
 document.querySelectorAll("[data-skb-q]").forEach(function(b){b.onclick=function(){
  var key=+b.getAttribute("data-skb-q"),i=+b.getAttribute("data-i"),isQuiz=SKB.page>=pages.length;
  var q=isQuiz?skbQuizQs()[key]:(pages[SKB.page]&&pages[SKB.page].question);
  if(!q)return;var ok=i===q.answer;
  (isQuiz?SKB.quiz:SKB.answers)[key]={choice:i,ok:ok};markAnswer(ok);skbRender()}});
 var page=$("skbPage");
 if(page){var sx=null;
  page.addEventListener("touchstart",function(e){
   if(e.target.closest("button,input,canvas"))return;sx=e.touches[0].clientX},{passive:!0});
  page.addEventListener("touchend",function(e){
   if(sx==null)return;var dx=e.changedTouches[0].clientX-sx;sx=null;
   if(Math.abs(dx)<55)return;
   if(dx<0&&SKB.page<pages.length)SKB.page++;else if(dx>0&&SKB.page>0)SKB.page--;else return;
   skbRender()},{passive:!0})}
 var cv=$("skbCanvas");
 if(cv){
  cv.addEventListener("pointerdown",function(e){SKB.drag={x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId)});
  cv.addEventListener("pointermove",function(e){if(!SKB.drag)return;
   SKB.rotY+=(e.clientX-SKB.drag.x)*.012;SKB.rotX+=(e.clientY-SKB.drag.y)*.012;
   SKB.rotX=clamp(SKB.rotX,-1.4,1.4);SKB.drag={x:e.clientX,y:e.clientY}});
  ["pointerup","pointercancel"].forEach(function(ev){cv.addEventListener(ev,function(){SKB.drag=null})});
 }
}
function skbDrawLoop(){
 if(SKB.raf)cancelAnimationFrame(SKB.raf);
 var draw=function(now){
  var cv=$("skbCanvas");if(!cv||!SKB.open){SKB.raf=0;return}
  var dpr=Math.min(2,window.devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;
  if(w&&cv.width!==w*dpr){cv.width=w*dpr;cv.height=h*dpr}
  var c=cv.getContext("2d");c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);
  if(!SKB.drag)SKB.rotY+=.006;
  var sc=skbPages()[SKB.page],ents=sc?(sc.entities||[]).slice(0,6):[];
  var R=34+SKB.slider*.85,cx=w/2,cy=h/2;
  var proj=function(x,y,z){
   var cy1=Math.cos(SKB.rotY),sy1=Math.sin(SKB.rotY),cx1=Math.cos(SKB.rotX),sx1=Math.sin(SKB.rotX);
   var x1=x*cy1+z*sy1,z1=-x*sy1+z*cy1,y1=y*cx1-z1*sx1,z2=y*sx1+z1*cx1;
   var k=340/(340+z2);return{x:cx+x1*k,y:cy+y1*k,z:z2,k:k}};
  var V=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]
   .map(function(v){return proj(v[0]*R*.62,v[1]*R*.62,v[2]*R*.62)});
  c.strokeStyle="rgba(47,196,168,.85)";c.lineWidth=2;
  [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(function(e){
   c.beginPath();c.moveTo(V[e[0]].x,V[e[0]].y);c.lineTo(V[e[1]].x,V[e[1]].y);c.stroke()});
  var balls=ents.map(function(e,i){
   var a=i/Math.max(1,ents.length)*6.283+(now||0)*.0004;
   var p=proj(Math.cos(a)*R*1.55,Math.sin(a*2)*R*.34,Math.sin(a)*R*1.55);
   return{p:p,e:e}}).sort(function(a,b){return b.p.z-a.p.z});
  balls.forEach(function(b){
   c.fillStyle=LL_COLORS[b.e.color]||"#f0b44a";c.beginPath();
   c.arc(b.p.x,b.p.y,13*b.p.k,0,6.284);c.fill();
   c.fillStyle="#eafff8";c.font="700 12px system-ui";c.textAlign="center";
   c.fillText(String(b.e.label).slice(0,18),b.p.x,b.p.y-17*b.p.k)});
  SKB.raf=requestAnimationFrame(draw)};
 SKB.raf=requestAnimationFrame(draw);
}
function skbDownload(){
 var pages=skbPages();if(!pages.length)return;
 var data={title:LL.plan.title||L("كتابي التفاعلي","My interactive book"),
  pages:pages.map(function(s){return{title:s.title,explain:skbShort(s.explanation),
   evidence:s.evidence||"",terms:(s.entities||[]).map(function(e){return e.label}),
   q:s.question||null}})};
 var json=JSON.stringify(data).replace(/</g,"\\u003c");
 var html="<!DOCTYPE html><html lang=\""+(lang==="en"?"en":"ar")+"\" dir=\""+(lang==="en"?"ltr":"rtl")+"\"><head><meta charset=\"utf-8\">"+
 "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>"+esc(data.title)+"</title><style>"+
 "body{font-family:system-ui,Tahoma,sans-serif;background:#0a2422;color:#eafff8;margin:0;padding:18px}"+
 ".card{max-width:680px;margin:auto;background:#10332f;border-radius:20px;padding:20px}"+
 ".ev{background:#3a2f10;border-radius:14px;padding:12px;line-height:1.85}"+
 "button{background:#2fc4a8;border:0;border-radius:12px;padding:12px 18px;font-weight:800;cursor:pointer;margin:6px}"+
 ".opt{display:block;width:100%;text-align:start;background:#17453f;color:#eafff8}"+
 ".right{background:#1d7a4d}.wrong{background:#8a3030}.term{display:inline-block;background:#17453f;border-radius:999px;padding:5px 12px;margin:3px}"+
 "</style></head><body><div class=\"card\" id=\"app\"></div><script>var D="+json+";"+
 "var pg=0,ans={},quiz={},total=D.pages.length+1;"+
 "function esc(s){return String(s==null?'':s).replace(/[&<>\"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]})}"+
 "function qHtml(q,store,key){var d=store[key];return '<b>سؤال</b><p>'+esc(q.prompt)+'</p>'+q.choices.map(function(c,i){var cl=d?(i===q.answer?' right':i===d.choice?' wrong':''):'';return '<button class=\"opt'+cl+'\" '+(d?'disabled':'')+' onclick=\"answer('+key+','+i+')\">'+esc(c)+'</button>'}).join('')+(d?'<p>'+(d.ok?'صح يا بطل. ':'قريب — الدليل: ')+esc(q.why)+'</p>':'')}"+
 "function render(){var h='<h2>📖 '+esc(D.title)+'</h2>';"+
 "if(pg<D.pages.length){var s=D.pages[pg];h+='<h3>صفحة '+(pg+1)+' · '+esc(s.title)+'</h3><p style=\"line-height:1.9\">'+esc(s.explain)+'</p><div class=\"ev\"><b>من نصك حرفياً</b><br>'+esc(s.evidence)+'</div><p>'+s.terms.map(function(t){return '<span class=\"term\">'+esc(t)+'</span>'}).join('')+'</p>'+(s.q?qHtml(s.q,ans,pg):'')}"+
 "else{var qs=D.pages.slice(0,5).map(function(s){return s.q}).filter(Boolean);h+='<h3>الاختبار الأخير</h3>'+qs.map(function(q,i){return qHtml(q,quiz,i)}).join('');"+
 "var done=Object.keys(quiz).length;if(done>=qs.length&&qs.length){var sc=qs.filter(function(q,i){return quiz[i]&&quiz[i].ok}).length;h+='<p><b>نتيجتك: '+sc+' / '+qs.length+'</b></p>'}}"+
 "h+='<p><button '+(pg===0?'disabled':'')+' onclick=\"pg--;render()\">الصفحة السابقة</button> صفحة '+(pg+1)+' / '+total+' <button '+(pg>=total-1?'disabled':'')+' onclick=\"pg++;render()\">الصفحة التالية</button></p>';"+
 "document.getElementById('app').innerHTML=h}"+
 "function answer(key,i){var isQ=pg>=D.pages.length;var q=isQ?D.pages.slice(0,5).map(function(s){return s.q}).filter(Boolean)[key]:D.pages[pg].q;"+
 "(isQ?quiz:ans)[key]={choice:i,ok:i===q.answer};render()}render();<\/script></body></html>";
 var blob=new Blob([html],{type:"text/html;charset=utf-8"});
 var a=document.createElement("a");a.href=URL.createObjectURL(blob);
 a.download=(data.title||"interactive-book").replace(/[\\/:*?\"<>|]+/g," ").trim().slice(0,60)+".html";
 document.body.appendChild(a);a.click();a.remove();
 setTimeout(function(){URL.revokeObjectURL(a.href)},4000);
 toast(L("نزّلت كتابك — يفتح دون نت","Your book is downloaded — it opens offline"));
}
var skbRenderLessonResultOld=renderLessonResult;
renderLessonResult=function(){
 skbRenderLessonResultOld();
 var box=$("labGenerated");if(!box||!LL.plan)return;
 var host=document.createElement("div");host.id="skBook";
 box.appendChild(host);skbRender();
};

/* ===== 20261228d: مجسمات متنوعة من نموذج اسكندر 2 داخل نسختنا =====
   مكعب/منشور وهرم وأسطوانة وكرة بمنزلقات الأضلاع والحجم والسرعة،
   مع إيقاف حلقة الرسم عند مغادرة الصفحة. نص الدرس والأسئلة يُهرَّب
   بـ esc() قبل العرض كما هو في كل مواضع الكتاب. بلا صوت وبلا مكتبات. */
SKB.shape=SKB.shape||"prism";SKB.sides=SKB.sides||6;SKB.size=SKB.size||70;SKB.speed=SKB.speed==null?30:SKB.speed;
function skdCss(){if(SKB.cssD)return;SKB.cssD=1;var s=document.createElement("style");s.textContent=
".skd-shapes{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}"+
".skd-shapes .btn{flex:1;min-width:70px;padding:11px 6px;font-weight:800}"+
".skd-shapes .btn[aria-pressed=true]{outline:3px solid var(--amber)}"+
".skd-sliders{display:grid;gap:8px;margin-top:10px}"+
".skd-sliders .skb-row{margin-top:0}.skd-sliders label{min-width:118px}";
document.head.appendChild(s)}
function skdControls(){
 skdCss();
 var cv=$("skbCanvas");if(!cv)return;
 var old=$("skbShapeBox");if(old)old.remove();
 var box=document.createElement("div");box.id="skbShapeBox";
 var shapes=[["prism","🧊 مكعب/منشور"],["pyramid","🔺 هرم"],["cylinder","🛢️ أسطوانة"],["sphere","🌐 كرة"]];
 box.innerHTML='<div class="skd-shapes" role="group" aria-label="'+esc(L("اختر المجسّم","Choose the object"))+'">'+
  shapes.map(function(sh){return '<button class="btn btn-ghost btn-sm" type="button" data-skd-shape="'+sh[0]+'" aria-pressed="'+(SKB.shape===sh[0])+'">'+esc(sh[1])+"</button>"}).join("")+"</div>"+
  '<div class="skd-sliders">'+
  '<div class="skb-row"><label for="skdSides"><b>'+esc(L("عدد الأضلاع","Sides"))+'</b></label><input type="range" id="skdSides" min="3" max="12" step="1" value="'+SKB.sides+'"><span class="hint" id="skdSidesVal">'+SKB.sides+"</span></div>"+
  '<div class="skb-row"><label for="skdSize"><b>'+esc(L("حجم المجسّم","Object size"))+'</b></label><input type="range" id="skdSize" min="30" max="120" step="1" value="'+SKB.size+'"><span class="hint" id="skdSizeVal">'+SKB.size+"%</span></div>"+
  '<div class="skb-row"><label for="skdSpeed"><b>'+esc(L("سرعة الدوران","Spin speed"))+'</b></label><input type="range" id="skdSpeed" min="0" max="100" step="1" value="'+SKB.speed+'"><span class="hint" id="skdSpeedVal">'+SKB.speed+"%</span></div>"+
  "</div>";
 var anchor=cv.closest(".skb2-popout")||cv;
 anchor.parentNode.insertBefore(box,anchor.nextSibling);
 box.querySelectorAll("[data-skd-shape]").forEach(function(b){b.onclick=function(){
  SKB.shape=b.getAttribute("data-skd-shape");
  box.querySelectorAll("[data-skd-shape]").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});
  skbDrawLoop()}});
 [["skdSides","sides","skdSidesVal",""],["skdSize","size","skdSizeVal","%"],["skdSpeed","speed","skdSpeedVal","%"]].forEach(function(cfg){
  var el=$(cfg[0]);if(!el)return;
  el.oninput=function(){SKB[cfg[1]]=+this.value;var v=$(cfg[2]);if(v)v.textContent=SKB[cfg[1]]+cfg[3]}});
}
var skdRenderOld=skbRender;
skbRender=function(){skdRenderOld();skdControls()};
function skdStopLoop(){if(SKB.raf)cancelAnimationFrame(SKB.raf);SKB.raf=0;SKB.loopGen=(SKB.loopGen||0)+1}
skbDrawLoop=function(){
 skdStopLoop();
 if(!$("skbCanvas"))return;
 var gen=SKB.loopGen;
 var draw=function(now){
  if(gen!==SKB.loopGen)return;
  var cv=$("skbCanvas");
  if(!cv||!SKB.open||SKB.page<0||SKB.page>=skbPages().length){SKB.raf=0;return}
  var dpr=Math.min(2,window.devicePixelRatio||1),w=cv.clientWidth||320,h=cv.clientHeight||230;
  if(cv.width!==Math.round(w*dpr)){cv.width=w*dpr;cv.height=h*dpr}
  var c=cv.getContext("2d");if(!c){SKB.raf=0;return}
  c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);
  if(!SKB.drag)SKB.rotY+=SKB.speed*.00045;
  var sc=skbPages()[SKB.page],ents=sc?(sc.entities||[]).slice(0,6):[];
  var R=(34+SKB.slider*.85)*(SKB.size/70),cx=w/2,cy=h/2;
  var proj=function(x,y,z){
   var cy1=Math.cos(SKB.rotY),sy1=Math.sin(SKB.rotY),cx1=Math.cos(SKB.rotX),sx1=Math.sin(SKB.rotX);
   var x1=x*cy1+z*sy1,z1=-x*sy1+z*cy1,y1=y*cx1-z1*sx1,z2=y*sx1+z1*cx1;
   var k=340/(340+z2);return{x:cx+x1*k,y:cy+y1*k,z:z2,k:k}};
  var line=function(a,b,col){c.strokeStyle=col||"rgba(47,196,168,.9)";c.lineWidth=2;
   c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()};
  var ring=function(y,r,n){var pts=[];for(var i=0;i<n;i++){var a=i/n*6.283;
   pts.push(proj(Math.cos(a)*r,y,Math.sin(a)*r))}return pts};
  var n=Math.max(3,Math.min(12,SKB.sides|0)),r=R*.62,hh=R*.62,i,j;
  if(SKB.shape==="pyramid"){
   var base=ring(hh,r,n),apex=proj(0,-hh*1.25,0);
   for(i=0;i<n;i++){line(base[i],base[(i+1)%n]);line(base[i],apex,"rgba(240,180,74,.9)")}
  }else if(SKB.shape==="cylinder"){
   var top=ring(-hh,r,Math.max(12,n*2)),bot=ring(hh,r,Math.max(12,n*2));
   for(i=0;i<top.length;i++){line(top[i],top[(i+1)%top.length]);
    line(bot[i],bot[(i+1)%bot.length],"rgba(240,180,74,.75)");
    if(i%3===0)line(top[i],bot[i],"rgba(47,196,168,.45)")}
  }else if(SKB.shape==="sphere"){
   for(j=0;j<5;j++){var lat=-1.2+j*.6,rr=Math.cos(lat)*r,yy=Math.sin(lat)*r;
    var pts=ring(yy,rr,28);for(i=0;i<pts.length;i++)line(pts[i],pts[(i+1)%pts.length],j===2?"rgba(240,180,74,.9)":"rgba(47,196,168,.55)")}
   for(j=0;j<6;j++){var lon=j/6*3.142,prev=null;
    for(i=0;i<=20;i++){var t=i/20*6.283;
     var p=proj(Math.cos(t)*r*Math.cos(lon),Math.sin(t)*r,Math.cos(t)*r*Math.sin(lon));
     if(prev)line(prev,p,"rgba(47,196,168,.45)");prev=p}}
  }else{
   var t2=ring(-hh,r,n),b2=ring(hh,r,n);
   for(i=0;i<n;i++){line(t2[i],t2[(i+1)%n]);line(b2[i],b2[(i+1)%n],"rgba(240,180,74,.85)");line(t2[i],b2[i])}
  }
  var balls=ents.map(function(e,i2){
   var a=i2/Math.max(1,ents.length)*6.283+(now||0)*.0004;
   var p=proj(Math.cos(a)*R*1.55,Math.sin(a*2)*R*.34,Math.sin(a)*R*1.55);
   return{p:p,e:e}}).sort(function(a,b){return b.p.z-a.p.z});
  balls.forEach(function(b){
   c.fillStyle=LL_COLORS[b.e.color]||"#f0b44a";c.beginPath();
   c.arc(b.p.x,b.p.y,13*b.p.k,0,6.284);c.fill();
   c.fillStyle="#eafff8";c.font="700 12px system-ui";c.textAlign="center";
   c.fillText(String(b.e.label).slice(0,18),b.p.x,b.p.y-17*b.p.k)});
  SKB.raf=requestAnimationFrame(draw)};
 SKB.raf=requestAnimationFrame(draw);
};
