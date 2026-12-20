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
   evidence:evidence,question:llLocalQuestion(evidence,A,i,body)};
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

renderLab();SK_LOADED.lab=1;
