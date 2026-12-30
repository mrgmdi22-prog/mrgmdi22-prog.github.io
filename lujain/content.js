/* محتوى برنامج لجين: أسئلة كتاب Top Goal، الوحدات 1 إلى 4.
   أنواع الأسئلة:
   o  = اختيار (الأول هو الصحيح، والترتيب يُخلط)      tf = صح أو خطأ
   ord= ترتيب كلمات لتكوين جملة                      m  = توصيل
   it = تصنيف في مجموعات                              pk = اختيار كل الصحيح
   sp = تركيب حروف                                    say= سؤال محادثة     wr= خطوة كتابة
   ar = الترجمة   y = لماذا هذا صحيح   w = لماذا كل خيار خاطئ */

/* الكلمة : [المعنى، الصورة، جملة، ترجمتها] ، الصورة التي تبدأ بـ # مرسومة في index.html */
const DICT = {
  // Unit 1
  amazing:["مذهل","🤩","The games were amazing!","كانت الألعاب مذهلة!"],
  enormous:["ضخم جداً","🐘","The building is enormous.","المبنى ضخم جداً."],
  excellent:["ممتاز","👍","The place is excellent!","المكان ممتاز!"],
  friendly:["ودود","😊","Everyone is friendly.","الجميع ودودون."],
  funny:["مضحك","😂","The movie was funny.","كان الفيلم مضحكاً."],
  important:["مهم","❗","It’s important to have a lovely place.","من المهم أن يكون لدينا مكان جميل."],
  interesting:["مثير للاهتمام","🧐","Find out about our interesting events.","تعرّفي على فعالياتنا المثيرة للاهتمام."],
  lovely:["لطيف وجميل","🥰","It is a lovely place to meet people.","إنه مكان لطيف للقاء الناس."],
  lucky:["محظوظ","🍀","You might be lucky.","قد تكونين محظوظة."],
  noisy:["مزعج، كثير الضجيج","📢","It gets a little noisy.","يصبح المكان مزعجاً قليلاً."],
  popular:["محبوب ومشهور","🌟","Join the most popular youth center!","انضمي إلى أشهر مركز للشباب!"],
  special:["مميز","🎁","You can win a special prize!","يمكنك الفوز بجائزة مميزة!"],
  wonderful:["رائع","😍","You’ll have a wonderful time!","ستقضين وقتاً رائعاً!"],
  tidy:["مرتب","🧺","The building is tidy.","المبنى مرتب."],
  enjoy:["يستمتع","😄","They are enjoying it.","إنهم يستمتعون به."],
  excited:["متحمس","🙌","She is excited.","هي متحمسة."],
  horrible:["فظيع","😖","It was a horrible day.","كان يوماً فظيعاً."],
  messy:["فوضوي ومتسخ","🎨","The streets look messy.","تبدو الشوارع فوضوية."],
  ride:["يركب، ركوب لعبة","🎡","I want to go on this ride.","أريد ركوب هذه اللعبة."],
  unfriendly:["غير ودود","😠","The racoons were unfriendly.","كانت حيوانات الراكون غير ودودة."],
  unkind:["غير لطيف","💔","Some kids were unkind to me.","كان بعض الأطفال غير لطفاء معي."],
  unlucky:["غير محظوظ","🌧️","He was unlucky.","كان غير محظوظ."],
  untidy:["غير مرتب","🧦","I have a very untidy room.","غرفتي غير مرتبة على الإطلاق."],
  unusual:["غير معتاد، غريب","🦄","People have unusual interests.","لدى الناس اهتمامات غير معتادة."],
  // Unit 2
  architect:["مهندس معماري","📐👩‍💼","The architect made the perfect home.","صمّم المعماري البيت المثالي."],
  basement:["قبو (طابق تحت الأرض)","#basement","There is a basement.","يوجد قبو."],
  design:["تصميم، يصمّم","✏️🏠","I like the design.","يعجبني التصميم."],
  entrance:["مدخل","🚪","This is the entrance.","هذا هو المدخل."],
  fridge:["ثلاجة","#fridge","See what’s in the fridge.","انظري ماذا في الثلاجة."],
  gate:["بوابة","#gate","The gate is locked.","البوابة مقفلة."],
  key:["مفتاح","🔑","The key is in the lockbox.","المفتاح في صندوق المفاتيح."],
  layout:["مخطط البيت","#layout","This is the layout of the house.","هذا مخطط البيت."],
  materials:["مواد البناء","🧱🪵","The house has strong materials.","في البيت مواد قوية."],
  measurements:["قياسات","📏","These are the measurements.","هذه هي القياسات."],
  oven:["فرن","#oven","The chicken is in the oven.","الدجاج في الفرن."],
  phone:["هاتف","☎️","Answer the phone.","أجيبي على الهاتف."],
  screen:["شاشة","📺","There’s a TV screen in my bedroom.","توجد شاشة تلفاز في غرفتي."],
  "Wi-Fi":["إنترنت لاسلكي","#wifi","Turn on the Wi-Fi.","شغّلي الواي فاي."],
  actually:["في الحقيقة","☝️","Actually, can we have chicken?","في الحقيقة، هل يمكننا أكل الدجاج؟"],
  corner:["زاوية","#corner","The house is on the corner.","البيت عند الزاوية."],
  cushion:["وسادة للكرسي","#cushion","Put that chair cushion in the box.","ضعي وسادة الكرسي في الصندوق."],
  else:["آخر، إضافي","➕","Is there anything else to eat?","هل يوجد شيء آخر نأكله؟"],
  empty:["فارغ","🫙","We have empty stomachs!","بطوننا فارغة!"],
  front:["أمامي","🏠⬅️","We’re going to play in the front yard.","سنلعب في الفناء الأمامي."],
  instead:["بدلاً من ذلك","🔁","Can we have chicken instead?","هل نأكل الدجاج بدلاً من ذلك؟"],
  later:["لاحقاً","🕓","See you later!","أراكِ لاحقاً!"],
  shelf:["رف","#shelf","It is on the shelf.","إنه على الرف."],
  take:["يستغرق (وقتاً)","⏱️","It’ll take about an hour.","سيستغرق ساعة تقريباً."],
  // Unit 3
  actor:["ممثل","🎭","An actor acts in films and TV.","الممثل يمثّل في الأفلام والتلفاز."],
  artist:["فنان، رسام","🎨","An artist paints pictures.","الفنان يرسم اللوحات."],
  businesswoman:["سيدة أعمال","💼","A businesswoman has a meeting.","سيدة الأعمال لديها اجتماع."],
  driver:["سائق","🚌","I’m a school bus driver.","أنا سائق حافلة مدرسية."],
  engineer:["مهندس","👷","An engineer helps people build houses.","المهندس يساعد الناس في بناء البيوت."],
  "fashion designer":["مصمم أزياء","👗","A fashion designer designs clothes.","مصمم الأزياء يصمّم الملابس."],
  "flight attendant":["مضيف طيران","🛫🥤","A flight attendant helps the passengers.","مضيف الطيران يساعد الركاب."],
  journalist:["صحفي","📰","A journalist talks about the news.","الصحفي يتحدث عن الأخبار."],
  manager:["مدير","🤝","Practice teamwork with a manager.","تدرّبي على العمل الجماعي مع مدير."],
  mechanic:["ميكانيكي","🔧","A mechanic fixes cars.","الميكانيكي يصلح السيارات."],
  photographer:["مصور","📷","A photographer takes photos.","المصور يلتقط الصور."],
  pilot:["طيار","👨‍✈️","A pilot flies airplanes.","الطيار يقود الطائرات."],
  singer:["منشد، مغنٍّ","🎤","I’m a singer. I sing on TV.","أنا منشد أنشد في التلفاز."],
  waiter:["نادل","🍽️","A waiter brings you food.","النادل يحضر لك الطعام."],
  airport:["مطار","🛬","They wait at the airport.","ينتظرون في المطار."],
  factory:["مصنع","🏭","My dad works in a factory.","أبي يعمل في مصنع."],
  gallery:["معرض فني","🖼️","This is an art gallery.","هذا معرض فني."],
  job:["وظيفة","🧰","It’s not an easy job.","إنها ليست وظيفة سهلة."],
  meetings:["اجتماعات","👥","I often have meetings.","لديّ اجتماعات كثيرة."],
  news:["أخبار","🗞️","You may listen to the news on TV.","قد تستمعين إلى الأخبار في التلفاز."],
  office:["مكتب","🏢","I work in an office.","أعمل في مكتب."],
  stage:["خشبة المسرح","🎬","Actors act on a stage.","الممثلون يمثّلون على المسرح."],
  work:["يعمل","💪","They work long hours.","يعملون ساعات طويلة."],
  // Unit 4
  bake:["يخبز في الفرن","🧑‍🍳","Do you want to bake a cake?","هل تريدين أن تخبزي كعكة؟"],
  butter:["زبدة","🧈","Melt the butter in a pan.","أذيبي الزبدة في مقلاة."],
  cookies:["كعك محلّى (كوكيز)","🍪","We’re baking cookies.","نحن نخبز الكوكيز."],
  countertop:["سطح المطبخ","#countertop","She puts it on the countertop.","تضعه على سطح المطبخ."],
  fetch:["يُحضر، يجلب","🏃🧺","Fetch your ingredients now!","أحضري مكوناتك الآن!"],
  flour:["طحين","#flour","Add more flour.","أضيفي المزيد من الطحين."],
  honey:["عسل","🍯","We use honey.","نستخدم العسل."],
  ingredients:["مكونات","🥚🥛🧂","Get your ingredients ready first.","جهّزي مكوناتك أولاً."],
  recipe:["وصفة طعام","📜","Check the recipe again.","راجعي الوصفة مرة أخرى."],
  smell:["رائحة، يشمّ","👃","What a wonderful smell!","يا لها من رائحة رائعة!"],
  snack:["وجبة خفيفة","🥨","I want a sweet snack.","أريد وجبة خفيفة حلوة."],
  sugar:["سكر","#sugar","You add sugar.","تضيفين السكر."],
  topping:["إضافة فوق الطعام","#topping","Pancakes with a banana topping.","فطائر فوقها موز."],
  yogurt:["زبادي","#yogurt","Try yogurt with fruit.","جرّبي الزبادي مع الفاكهة."],
  cut:["يقطّع","🥕🔪","You can cut up some carrots.","يمكنك تقطيع بعض الجزر."],
  dough:["عجينة","#dough","The dough is wet.","العجينة رطبة."],
  enough:["كافٍ","🍽️✔️","There is not enough food!","لا يوجد طعام كافٍ!"],
  measure:["يقيس","⚖️","If you measure food, you have enough.","إذا قستِ الطعام فسيكون لديك ما يكفي."],
  mix:["يخلط","🌀🥣","Mix the ingredients.","اخلطي المكونات."],
  pour:["يصبّ","🫗","I pour the sauce.","أنا أصبّ الصلصة."],
  roll:["يفرد العجينة","#roll","Roll the dough.","افردي العجينة."],
  stir:["يحرّك بالملعقة","🥄🍲","Keep stirring.","استمري في التحريك."],
  taste:["يتذوق، طعم","👅","It tastes great.","طعمه رائع."]
};

const M_STATE = "فعل شعور أو حالة: شيء في القلب أو العقل لا نراه بالعين، لذلك هو state verb.";
const M_ACT = "فعل حركة: نستطيع أن نرى من يفعله، لذلك هو action verb.";

const UNITS = [
/* =============================== UNIT 1 =============================== */
{ id:1, en:"Personal Interests", ar:"مدينة الألعاب", sub:"اهتماماتي", c:"#FF8A3D", d:"#B8480A", l:"#FFE9D6", badge:"🎡", hero:"بطلة مدينة الألعاب",
 st:[
 { k:"v", t:"كلمات جديدة 1", p:10, words:["amazing","enormous","excellent","friendly","funny","important","interesting","lovely","lucky","noisy","popular","special","wonderful","tidy"] },
 { k:"v", t:"أكملي إعلان المركز", p:11, ex:"Read and complete", hint:"الحرف الأول من الكلمة مكتوب لك. فكّري في المعنى ثم اختاري.", items:[
  {q:"Join us in the e___ youth center!", o:["enormous","noisy","lucky"], ar:"انضموا إلينا في مركز الشباب الضخم!", y:"الجملة تصف حجم المركز، وكلمة enormous معناها ضخم جداً."},
  {q:"… for some a___ activities!", o:["amazing","tidy","unkind"], ar:"… من أجل أنشطة مذهلة!", y:"الإعلان يشجّعنا على الحضور، فيصف الأنشطة بأنها مذهلة: amazing."},
  {q:"You can meet some f___ people, too!", o:["friendly","enormous","noisy"], ar:"يمكنك مقابلة أشخاص ودودين أيضاً!", y:"نصف الشخص الذي نحب أن نقابله بأنه ودود: friendly."},
  {q:"The most p___ activity is the Friday movie night.", o:["popular","lucky","tidy"], ar:"النشاط الأكثر شعبية هو ليلة الأفلام يوم الجمعة.", y:"النشاط الذي يحبه أكثر الناس نسميه popular."},
  {q:"We show f___ movies!", o:["funny","tidy","lucky"], ar:"نعرض أفلاماً مضحكة!", y:"الفيلم الذي يجعلنا نضحك هو فيلم funny."},
  {q:"You can win a s___ prize.", o:["special","noisy","friendly"], ar:"يمكنك الفوز بجائزة مميزة.", y:"الجائزة شيء مميز، ولهذا نقول special prize."},
  {q:"You can win a prize if you’re l___!", o:["lucky","enormous","interesting"], ar:"يمكنك الفوز بجائزة إذا كنتِ محظوظة!", y:"من يفوز بالجائزة نقول إنه محظوظ: lucky."},
  {q:"The space is full of l___ people!", o:["lovely","tidy","noisy"], ar:"المكان مليء بأشخاص لطفاء!", y:"lovely معناها لطيف وجميل، تناسب وصف العائلات في يوم العائلة."},
  {q:"It can get n___ when everyone is talking and laughing.", o:["noisy","tidy","lucky"], ar:"قد يصبح المكان مزعجاً عندما يتحدث الجميع ويضحكون.", y:"الجميع يتحدث ويضحك، فالصوت عالٍ: noisy."},
  {q:"It’s i___ to make sure the space is tidy.", o:["important","funny","lucky"], ar:"من المهم أن نتأكد من أن المكان مرتب.", y:"نقول It’s important to عندما يكون الشيء مهماً ويجب أن نفعله."},
  {q:"Make sure the space is t___ when they leave.", o:["tidy","noisy","funny"], ar:"تأكدوا من أن المكان مرتب عندما يغادرون.", y:"قبل أن نغادر نرتّب المكان ليصبح tidy."},
  {q:"But we have a w___ time!", o:["wonderful","tidy","enormous"], ar:"لكننا نقضي وقتاً رائعاً!", y:"الوقت الجميل جداً نصفه بكلمة wonderful."},
  {q:"At the book club, we always read something i___.", o:["interesting","tidy","lucky"], ar:"في نادي الكتاب نقرأ دائماً شيئاً مثيراً للاهتمام.", y:"الكتاب الذي يشدّنا ونريد أن نكمله هو كتاب interesting."},
  {q:"You always leave with e___ memories.", o:["excellent","noisy","tidy"], ar:"تغادرين دائماً بذكريات ممتازة.", y:"excellent معناها ممتاز، تناسب الذكريات الجميلة."}
 ]},
 { k:"l", t:"القاعدة: الآن أم في الماضي؟", p:12, slides:[
  {h:"المضارع البسيط", en:"Simple Present", pic:"🔁", tx:"نستخدمه لشيء نفعله **دائماً أو كل يوم**، أو لشعور وحقيقة ثابتة.", ex:[["I *love* playing hockey.","أحب لعب الهوكي."],["I *win* a lot of football games.","أفوز في كثير من مباريات كرة القدم."]]},
  {h:"انتبهي: مع هي أو هو نضيف s", en:"she / he / it → s", pic:"➕", tx:"إذا كان الفاعل **هي أو هو أو شيئاً واحداً** نضيف حرف s في آخر الفعل، وأحياناً es مثل: go → goes", ex:[["She *paints* wonderful pictures.","هي ترسم لوحات رائعة."]]},
  {h:"الماضي البسيط", en:"Simple Past", pic:"⏪", tx:"نستخدمه لشيء **حدث وانتهى**. الكلمات yesterday (أمس)، last week (الأسبوع الماضي) تخبرك أن الجملة في الماضي.", ex:[["I *loved* the game on Saturday.","أحببت المباراة يوم السبت."],["She *painted* an amazing landscape yesterday.","رسمت منظراً مذهلاً أمس."]]},
  {h:"أفعال مشاغبة تغيّر شكلها", en:"win → won", pic:"🔀", tx:"أغلب الأفعال نضيف في آخرها ed، لكن بعضها **يتغيّر كله**، فنحفظه جيداً.", ex:[["My team *won* last Saturday.","فاز فريقي السبت الماضي."],["win → *won*, go → *went*, have → *had*, run → *ran*","يفوز، يذهب، يملك، يركض"]]},
  {h:"كيف نقول «لا»؟", en:"don’t / didn’t", pic:"🙅‍♀️", tx:"في المضارع نستخدم don’t. في الماضي نستخدم didn’t، **ثم يعود الفعل إلى أصله**.", ex:[["I *don’t watch* movies on Mondays.","لا أشاهد الأفلام يوم الاثنين."],["I *didn’t watch* the movie because I was busy.","لم أشاهد الفيلم لأنني كنت مشغولة."]]},
  {h:"كيف نسأل؟", en:"do / did", pic:"❓", tx:"في المضارع نسأل بكلمة do. في الماضي نسأل بكلمة did.", ex:[["What days *do* you *go* to the youth center?","في أي الأيام تذهبين إلى المركز؟"],["What day *did* you *go* last week?","في أي يوم ذهبتِ الأسبوع الماضي؟"]]}
 ]},
 { k:"g", t:"من يقول هذا؟", p:12, ex:"Read and match", items:[
  {q:"Carter or Aurora?", ar:"اقرئي المحادثة، ثم ضعي كل جملة عند صاحبها.", ctx:[["Aurora","When do you go to the youth center, Carter?"],["Carter","I go nearly every day, Aurora, but my sister only goes three days a week."],["Aurora","I went last Thursday. It was my first time, but I didn’t see you."],["Carter","Oh, yes. I was ill, so I didn’t go."]],
   bins:["Carter","Aurora"], it:[["went to the youth center once in the past.",1,"قالت Aurora إنها ذهبت الخميس الماضي، وكانت أول مرة لها."],["didn’t go last Thursday.",0,"قال Carter إنه كان مريضاً فلم يذهب: I didn’t go."],["doesn’t go regularly.",1,"Aurora ذهبت مرة واحدة فقط، فهي لا تذهب بانتظام."],["goes regularly.",0,"قال Carter: I go nearly every day أي يذهب كل يوم تقريباً."]]}
 ]},
 { k:"g", t:"أكملي القاعدة", p:12, ex:"Read and complete", items:[
  {q:"We use action words in the past to talk about single ___ before now.", o:["moments or events","regular routines","facts or feelings"], ar:"نستخدم الأفعال في الماضي للحديث عن لحظات أو أحداث حدثت قبل الآن.", y:"الماضي لحدث وقع مرة وانتهى، أي moments or events.", w:["regular routines هي عادات نكررها دائماً، والعادات في المضارع.","facts or feelings حقائق ومشاعر ثابتة، وهذه في المضارع."]},
  {q:"We use action words in the present to talk about ___ that are always true.", o:["facts or feelings","moments or events","regular routines"], ar:"نستخدم المضارع للحديث عن حقائق أو مشاعر صحيحة دائماً.", y:"كلمة always true معناها صحيح دائماً، وهذا وصف الحقائق والمشاعر.", w:["moments or events أحداث انتهت، وهذه في الماضي.","regular routines عادات نكررها. مكانها في الفراغ التالي، لأن «صحيح دائماً» تقال عن الحقيقة."]},
  {q:"We also use the present to talk about ___.", o:["regular routines","moments or events"], ar:"ونستخدم المضارع أيضاً للحديث عن العادات المتكررة.", y:"العادة التي نكررها كل يوم أو كل أسبوع نقولها في المضارع.", w:["moments or events أحداث انتهت، وهذه في الماضي."]}
 ]},
 { k:"g", t:"تحدي المضارع والماضي", p:13, ex:"Read and choose the correct words", hint:"ابحثي عن كلمة السر: every أو Last؟", items:[
  {q:"We ___ fun things every day!", o:["do","did"], ar:"نفعل أشياء ممتعة كل يوم!", y:"every day معناها كل يوم، أي عادة، فنختار المضارع do.", w:["did فعل ماضٍ، والجملة عن عادة تتكرر كل يوم."]},
  {q:"On Mondays, we ___ football!", o:["play","played"], ar:"في أيام الاثنين نلعب كرة القدم!", y:"On Mondays فيها s أي كل يوم اثنين. هذه عادة، فنختار play.", w:["played فعل ماضٍ، والجملة عن كل أيام الاثنين."]},
  {q:"Last Monday my team ___!", o:["won","win"], ar:"الاثنين الماضي فاز فريقي!", y:"Last معناها الماضي، فنختار الماضي: win → won", w:["win فعل مضارع، وكلمة Last تطلب الماضي."]},
  {q:"On Tuesdays, we ___ to music.", o:["dance","danced"], ar:"في أيام الثلاثاء نرقص على الموسيقى.", y:"On Tuesdays تعني كل ثلاثاء، أي عادة، فنختار المضارع.", w:["danced فعل ماضٍ لأن في آخره ed."]},
  {q:"Last Tuesday we ___ lots of fun!", o:["had","have"], ar:"الثلاثاء الماضي استمتعنا كثيراً!", y:"Last تطلب الماضي: have → had", w:["have فعل مضارع، والحدث انتهى الثلاثاء الماضي."]},
  {q:"On Wednesdays, we ___ how to have debates.", o:["learn","learned"], ar:"في أيام الأربعاء نتعلم كيف نتناقش.", y:"On Wednesdays عادة كل أسبوع، فنختار المضارع.", w:["learned فعل ماضٍ لأن في آخره ed."]},
  {q:"This Wednesday we ___ the issues.", o:["debated","debate"], ar:"هذا الأربعاء ناقشنا القضايا.", y:"الجملة عن يوم أربعاء واحد حدث وانتهى، وليست عن كل أربعاء، فنختار الماضي.", w:["debate مضارع للعادة، ولو كانت عادة لقال On Wednesdays."]},
  {q:"On Thursdays, they ___ us how to cook!", o:["teach","taught"], ar:"في أيام الخميس يعلموننا كيف نطبخ!", y:"On Thursdays عادة كل خميس، فنختار المضارع.", w:["taught هو ماضي teach، والجملة عن عادة."]},
  {q:"Last week I ___ my favorite dishes!", o:["cooked","cook"], ar:"الأسبوع الماضي طبخت أطباقي المفضلة!", y:"Last week أي الأسبوع الماضي: cook → cooked", w:["cook مضارع، وكلمة Last تطلب الماضي."]},
  {q:"Friday ___ movie night.", o:["was","is"], ar:"كان يوم الجمعة ليلة الأفلام.", ctx:[["بعدها","We watched a movie that was funny!"]], y:"الجملة التي بعدها في الماضي، فنحن نحكي عن جمعة انتهت: is → was", w:["is للمضارع، والقصة هنا عن ليلة انتهت."]},
  {q:"We ___ a movie that was funny!", o:["watched","watch"], ar:"شاهدنا فيلماً كان مضحكاً!", y:"كلمة was في الجملة تخبرنا أن الكلام في الماضي: watch → watched", w:["watch مضارع، ولا يناسب كلمة was في الجملة نفسها."]},
  {q:"On Saturdays, we ___ games!", o:["play","played"], ar:"في أيام السبت نلعب الألعاب!", y:"On Saturdays عادة كل سبت، فنختار المضارع.", w:["played ماضٍ لأن في آخره ed."]},
  {q:"I won! I ___ as fast as lightning!", o:["ran","run"], ar:"فزت! ركضت بسرعة البرق!", y:"I won في الماضي، فالركض أيضاً في الماضي: run → ran", w:["run مضارع، والفوز والركض انتهيا."]}
 ]},
 { k:"g", t:"ركّبي الجملة", p:13, ex:"Look and write", items:[
  {clue:"Last week / go / adventure park.", pic:"🎡", ord:["Last week","I","went to","an adventure park."], ar:"الأسبوع الماضي ذهبت إلى مدينة مغامرات.", y:"Last week تعني الماضي، لذلك go → went"},
  {clue:"do / exercise / every morning?", pic:"🏃⚽", ord:["Do","you","do exercise","every morning?"], ar:"هل تمارس الرياضة كل صباح؟", y:"علامة السؤال وكلمة every تعنيان سؤالاً عن عادة، فنبدأ بكلمة Do ثم you."},
  {clue:"On Saturdays / not play / football.", pic:"🧥🚫⚽", ord:["On Saturdays,","I","don’t","play","football."], ar:"في أيام السبت لا ألعب كرة القدم.", y:"عادة في المضارع مع النفي: don’t ثم الفعل في أصله play."},
  {clue:"Yesterday …", pic:"👨‍👩‍👧‍👦🌧️", sug:1, ord:["Yesterday,","my family","walked","in the rain."], ar:"أمس مشت عائلتي تحت المطر.", y:"Yesterday معناها أمس، فالفعل في الماضي: walk → walked"},
  {clue:"This morning …", pic:"👧🥣🧃", sug:1, ord:["This morning,","she","had","breakfast."], ar:"هذا الصباح تناولت فطورها.", y:"الفطور انتهى، فالفعل في الماضي: have → had"},
  {clue:"Every morning, …", pic:"⏰🛏️", sug:1, ord:["Every morning,","he","wakes up","early."], ar:"كل صباح يستيقظ مبكراً.", y:"Every تعني عادة، فنستخدم المضارع، ومع he نضيف s: wakes"}
 ]},
 { k:"r", t:"قصة الصديقات الثلاث", p:14, ex:"Listen and read the story", read:"افتحي كتابك صفحة 14، واقرئي قصة Chloe مع صديقتيها.", items:[
  {q:"Choose a title.", o:["Making New Friends","Losing a Friend","The Video Game Tournament"], ar:"اختاري عنواناً للقصة.", y:"في القصة تتعرف Lia على صديقة جديدة اسمها Ava، فالعنوان عن تكوين صداقات جديدة.", w:["معناه «فقدان صديقة»، لكن Chloe بقيت صديقتها.","معناه «بطولة ألعاب الفيديو»، ولا توجد بطولة في القصة."]},
  {q:"What kind of relationship do Lia and Chloe have?", o:["They have a very special friendship.","They are sisters.","They are not friends."], ar:"ما نوع العلاقة بين الصديقتين Lia، Chloe؟", y:"تقول القصة إنهما أعز صديقتين وبينهما صداقة مميزة جداً.", w:["لم تقل القصة إنهما أختان.","بالعكس، هما أعز صديقتين."]},
  {q:"Why was Lia upset?", o:["Chloe met a new friend at school.","She lost a game.","Her house was messy."], ar:"لماذا كانت Lia منزعجة؟", y:"لأن Chloe قابلت صديقة جديدة ودعتها في وقتهما الخاص.", w:["لم تخسر Lia أي لعبة.","البيت الذي يكون فوضوياً عادة هو بيت Chloe، وليس سبب الانزعاج."]},
  {q:"How was Chloe’s house different from normal?", o:["It was tidy.","It was noisy.","It was enormous."], ar:"كيف كان بيت Chloe مختلفاً عن المعتاد؟", y:"قالت Lia: كل شيء مرتب! بيتك عادة فوضوي.", w:["لم تذكر القصة أي ضجيج.","لم تتحدث القصة عن حجم البيت."]},
  {q:"How did Ava react when she met Lia?", o:["She said hi and smiled.","She was unfriendly.","She left the room."], ar:"كيف تصرفت Ava عندما قابلت Lia؟", y:"سلّمت Ava عليها وصافحتها مبتسمة.", w:["كانت Ava ودودة. التي لم تبتسم هي Lia.","بالعكس، دخلت Ava الغرفة."]},
  {q:"Who is more confident meeting new people, Lia or Ava?", o:["Ava","Lia"], ar:"من أكثر ثقة عند مقابلة أشخاص جدد؟", y:"Ava بدأت بالسلام والابتسامة، وهذا يدل على الثقة.", w:["Lia لم تبتسم، وكانت مترددة في البداية."]},
  {q:"What do Lia and Ava both like?", o:["a racing game","origami","cooking"], ar:"ماذا تحب كلتاهما؟", y:"شغّلت Ava لعبة سباق، وكانت هي اللعبة المفضلة عند Lia.", w:["الأوريغامي في درس آخر صفحة 18.","الطبخ كانت تفعله Lia مع Chloe، ولم تذكره Ava."]}
 ]},
 { k:"v", t:"كلمات جديدة 2", p:16, words:["ride","enjoy","excited","unusual","unfriendly","horrible","messy","untidy","unlucky","unkind"] },
 { k:"l", t:"القاعدة: شعور أم حركة؟", p:17, slides:[
  {h:"أفعال الشعور", en:"State Verbs", pic:"💛", tx:"أفعال **في القلب أو العقل**. لا نرى أحداً يتحرك وهو يفعلها، مثل أحب، أريد، أعرف. ولا نضيف لها ing غالباً.", ex:[["I *love* fairs.","أحب مدن الألعاب."],["I *want* to go again!","أريد الذهاب مرة أخرى!"]]},
  {h:"أفعال الحركة", en:"Action Verbs", pic:"🏃‍♀️", tx:"أفعال **نراها بالعين**. إذا كانت تحدث الآن نضع قبلها is أو are ثم نضيف ing.", ex:[["My cousin *is playing* there now.","ابنة عمي تلعب هناك الآن."],["She *is sending* some photos right now.","إنها ترسل بعض الصور الآن."]]},
  {h:"حيلة ذكية", en:"love → feeling, play → action", pic:"🕵️‍♀️", tx:"اسألي نفسك: **هل أستطيع أن أصوّر شخصاً يفعله؟** نعم → حركة. لا → شعور أو حالة.", ex:[["Lucy *loves* her cats.","لوسي تحب قططها. (شعور)"],["She *eats* dinner with them.","تتناول العشاء معها. (حركة)"]]}
 ]},
 { k:"g", t:"شعور أم حركة؟", p:17, ex:"Read and match, circle or underline", items:[
  {q:"___ is talking about actions.", ctx:[["Jenny","I love fairs. I want to go again!"],["Ethan","My cousin is playing there now. She is sending some photos right now."]], o:["Ethan","Jenny"], ar:"من يتحدث عن أفعال حركة؟", y:"Ethan قال playing ثم sending، أي تلعب ثم ترسل، وهذه حركات.", w:["Jenny قالت love ثم want، وهذه مشاعر."]},
  {q:"___ is talking about feelings or states.", ctx:[["Jenny","I love fairs. I want to go again!"],["Ethan","My cousin is playing there now. She is sending some photos right now."]], o:["Jenny","Ethan"], ar:"من يتحدث عن مشاعر أو حالات؟", y:"Jenny قالت love ثم want، أي تحب ثم تريد، وهذه مشاعر.", w:["Ethan تحدث عن اللعب والإرسال، وهذه حركات."]},
  {q:"State verb or action verb?", ar:"ضعي كل فعل في مكانه.", bins:["💛 state","🏃‍♀️ action"], it:[["like",0,"like معناه يعجبه. "+M_STATE],["write",1,"write معناه يكتب. "+M_ACT],["be",0,"be معناه يكون. "+M_STATE],["need",0,"need معناه يحتاج. "+M_STATE],["walk",1,"walk معناه يمشي. "+M_ACT],["love",0,"love معناه يحب. "+M_STATE],["buy",1,"buy معناه يشتري. "+M_ACT],["want",0,"want معناه يريد. "+M_STATE],["know",0,"know معناه يعرف. "+M_STATE],["talk",1,"talk معناه يتحدث. "+M_ACT],["go",1,"go معناه يذهب. "+M_ACT],["have",0,"have معناه يملك. "+M_STATE],["do",1,"do معناه يفعل. "+M_ACT]]}
 ]},
 { k:"g", t:"لعبة الأفعال", p:17, ex:"Play a game with your partner", hint:"هل الفعل حركة أم شعور؟", items:[
  {q:"Say if it is an action or state verb.", ar:"قولي: هل هو فعل حركة أم فعل حالة؟", bins:["💛 state","🏃‍♀️ action"], it:[["believe",0,"believe معناه يصدّق. "+M_STATE],["cook",1,"cook معناه يطبخ. "+M_ACT],["dance",1,"dance معناه يرقص. "+M_ACT],["eat",1,"eat معناه يأكل. "+M_ACT],["prefer",0,"prefer معناه يفضّل. "+M_STATE],["talk",1,"talk معناه يتحدث. "+M_ACT],["understand",0,"understand معناه يفهم. "+M_STATE],["write",1,"write معناه يكتب. "+M_ACT]]}
 ]},
 { k:"r", t:"رسالة Rose", p:18, ex:"Reading: My Special Interest", read:"افتحي كتابك صفحة 18، واقرئي رسالة Rose.", items:[
  {q:"What type of text is it?", o:["an email","a story","a recipe"], ar:"ما نوع هذا النص؟", y:"في أعلاه To ثم From ثم Subject، أي المرسل إليه، المرسل، الموضوع. هذا بريد إلكتروني.", w:["القصة لا تبدأ بعنوان بريد.","الوصفة تشرح طريقة طبخ."]},
  {q:"What do you think the text is about?", o:["a special interest","a new house","a job"], ar:"عمّ يتحدث النص؟", y:"عنوان الرسالة My Special Interest أي اهتمامي المميز.", w:["لا يوجد حديث عن بيت جديد.","لا تتحدث Rose عن وظيفة."]},
  {q:"Read the text and order the topics.", seq:1, ord:["Introducing the interest","When the interest started","A result of doing origami","A place to practice with others","A recommendation"], ar:"رتّبي موضوعات الرسالة كما جاءت.", y:"عرّفت Rose بهوايتها، ثم حكت كيف بدأت، ثم النتيجة (صارت مرتبة)، ثم النادي، ثم نصيحتها للجميع."},
  {q:"What is Rose’s special interest?", o:["Rose’s special interest is origami.","Rose’s special interest is cooking.","Rose’s special interest is football."], ar:"ما اهتمام Rose المميز؟", y:"بدأت رسالتها بأن اهتمامها المميز هو origami.", w:["cooking يعني الطبخ، ولم تذكره.","football يعني كرة القدم، ولم تذكرها."]},
  {q:"What is origami?", o:["making models with paper","painting pictures","riding a bike"], ar:"ما هو الأوريغامي؟", y:"هو فن نصنع فيه أشكالاً رائعة بالورق فقط.", w:["الرسم فن آخر يحتاج ألواناً.","هذه رياضة، وليست فناً بالورق."]},
  {q:"How did Rose’s interest start?", o:["She found a book about origami.","Her teacher helped her.","She saw a movie."], ar:"كيف بدأ اهتمام Rose؟", y:"بعد يوم فظيع وجدت كتاباً عن الأوريغامي على الرصيف.", w:["لم تذكر معلمة.","لم تذكر فيلماً."]},
  {q:"What are two benefits of origami?", o:["It is relaxing and helps her to be tidy.","It is noisy and messy.","It is easy and cheap."], ar:"اذكري فائدتين للأوريغامي.", y:"قالت إنه مريح جداً، وإنه ساعدها لتصبح مرتبة.", w:["noisy ثم messy معناهما مزعج ثم فوضوي، وهاتان ليستا فائدتين.","لم تتحدث عن السهولة أو السعر."]},
  {q:"What can Rose do at the origami club?", o:["make shapes and watch videos about origami","play football","bake cookies"], ar:"ماذا تفعل Rose في النادي؟", y:"مع صديقاتها تصنع أشكالاً مختلفة وتشاهد مقاطع عن الأوريغامي.", w:["كرة القدم ليست في نادي الأوريغامي.","الخبز في الوحدة الرابعة."]}
 ]},
 { k:"v", t:"سرّ un", p:19, ex:"Read and write", hint:"المقطع un في أول الكلمة يقلب معناها: لطيف ← غير لطيف", items:[
  {q:"un- = not", ar:"وصّلي كل معنى بكلمته.", m:[["not kind","unkind"],["not friendly","unfriendly"],["not tidy","untidy"],["not usual","unusual"]], y:"نضع un في أول الكلمة فتصبح عكسها: kind → unkind"},
  {q:"un- = not", ar:"وصّلي كل معنى بكلمته.", m:[["not lucky","unlucky"],["not clean","unclean"],["not happy","unhappy"]], y:"clean معناها نظيف، فتصبح unclean غير نظيف. happy معناها سعيد، فتصبح unhappy غير سعيد."}
 ]},
 { k:"r", t:"اهتمامات حول العالم", p:20, ex:"Look, read, and complete the sentences", read:"افتحي كتابك صفحة 20، واقرئي الاهتمامات الغريبة حول العالم.", items:[
  {q:"Yarn bombing started ___.", o:["in Texas, USA","in Thailand","in France"], ar:"بدأ تزيين الشوارع بالخيوط …", y:"كُتب في المربع الأول أنه بدأ في Texas في أمريكا.", w:["في تايلاند ينحتون الصابون.","فرنسا ذُكرت مع هواية تصوير الألعاب."]},
  {q:"People use yarn bombing to ___.", o:["make messy streets look more beautiful","keep clean","make clothes"], ar:"يستخدم الناس تزيين الخيوط من أجل …", y:"يلفّون الخيوط الملونة حول الأشجار لتصبح الشوارع الفوضوية أجمل.", w:["التنظيف يكون بالصابون.","الملابس تُصنع من نسيج السدو."]},
  {q:"Toy voyaging is ___.", o:["a popular hobby","a kind of soap","an old art form in Saudi Arabia"], ar:"السفر مع الألعاب هو …", y:"هي هواية مشهورة يصوّر فيها الناس ألعابهم في أماكن مميزة.", w:["الصابون مع تايلاند.","هذا وصف السدو."]},
  {q:"Toy voyaging might have started ___.", o:["with a French movie","in Texas","three years ago"], ar:"ربما بدأ السفر مع الألعاب …", y:"يعتقد بعض الناس أن البداية كانت من فيلم فرنسي.", w:["في تكساس بدأ تزيين الخيوط.","هذه مدة هواية Rose صفحة 18."]},
  {q:"In Thailand, you can ___.", o:["see amazing art made from soap","make Al Sadu","ride a camel"], ar:"في تايلاند يمكنك أن …", y:"ينحت بعض الناس في تايلاند فناً مذهلاً من الصابون.", w:["السدو من تراث السعودية.","لم يذكر النص الجمال."]},
  {q:"Al Sadu is one of ___.", o:["the oldest art forms in Saudi Arabia","the newest hobbies in France","the biggest cities"], ar:"السدو من …", y:"السدو من أقدم الفنون في المملكة العربية السعودية.", w:["السدو قديم، وهو سعودي.","السدو فن، وليس مدينة."]},
  {q:"Al Sadu designs use bright ___.", o:["and dark colors","soap and water","toys and photos"], ar:"تصاميم السدو تستخدم ألواناً زاهية …", y:"السدو يخلط الألوان الزاهية مع الداكنة.", w:["الصابون في تايلاند.","هذه هواية السفر مع الألعاب."]}
 ]},
 { k:"b", t:"تحدي مراجعة الوحدة", p:21, ex:"Unit Review: Play and answer", items:[
  {q:"What is another word for “very big”?", o:["enormous","tidy","lucky"], ar:"ما الكلمة الأخرى التي تعني «كبير جداً»؟", y:"enormous معناها ضخم، أي كبير جداً."},
  {q:"What word describes a loud place?", o:["noisy","friendly","tidy"], ar:"أي كلمة تصف مكاناً صوته عالٍ؟", y:"المكان كثير الضجيج هو مكان noisy."},
  {q:"Write the opposite of: tidy", sp:"untidy", ar:"اكتبي عكس: مرتب", y:"نضيف un في البداية: tidy → untidy"},
  {q:"Write the opposite of: kind", sp:"unkind", ar:"اكتبي عكس: لطيف", y:"نضيف un في البداية: kind → unkind"},
  {q:"Write the opposite of: friendly", sp:"unfriendly", ar:"اكتبي عكس: ودود", y:"نضيف un في البداية: friendly → unfriendly"},
  {q:"Write the opposite of: lucky", sp:"unlucky", ar:"اكتبي عكس: محظوظ", y:"نضيف un في البداية: lucky → unlucky"},
  {q:"Why was Lia unhappy?", o:["Chloe had a new friend.","She was ill.","She lost her toy."], ar:"لماذا كانت Lia حزينة؟", y:"لأن Chloe تعرّفت على صديقة جديدة هي Ava.", w:["المريض كان Carter صفحة 12.","لم تفقد Lia لعبة."]},
  {q:"When does Rose go to an origami club?", o:["every Thursday","every Monday","every Friday"], ar:"متى تذهب Rose إلى نادي الأوريغامي؟", y:"قالت في رسالتها إنها تذهب كل خميس: every Thursday.", w:["Monday هو الاثنين.","Friday هو الجمعة."]},
  {q:"Where can you make art from soap?", o:["in Thailand","in Texas","in France"], ar:"أين يصنعون فناً من الصابون؟", y:"نحت الصابون مشهور في تايلاند.", w:["في تكساس بدأ تزيين الخيوط.","فرنسا مع هواية تصوير الألعاب."]}
 ]},
 { k:"s", t:"دورك: تحدثي!", p:"11، 21", ex:"Discuss the questions", items:[
  {say:"What activities can you do in your neighborhood?", ar:"ما الأنشطة التي يمكنك عملها في حيّك؟", start:"I can …"},
  {say:"Say what you did last Friday.", ar:"قولي ماذا فعلتِ الجمعة الماضية. (في الماضي)", start:"Last Friday, I …"},
  {say:"Say what time you wake up every morning.", ar:"قولي متى تستيقظين كل صباح. (في المضارع)", start:"I wake up at …"},
  {say:"Say what you ate for dinner yesterday.", ar:"قولي ماذا أكلتِ على العشاء أمس.", start:"Yesterday, I ate …"},
  {say:"Say what you do on Saturdays.", ar:"قولي ماذا تفعلين أيام السبت.", start:"On Saturdays, I …"},
  {say:"Say a state verb and use it in a sentence.", ar:"قولي فعل شعور وضعيه في جملة.", start:"I love …"}
 ]},
 { k:"w", t:"اكتبي بنفسك: اهتمامك المميز", p:19, ex:"Write an email about your special interest", mail:{top:[["Subject","My Special Interest"]],hi:"Hello!",bye:"Bye!\nLujain"}, items:[
  {wr:"My interest", ar:"ما اهتمامك المميز؟ اكتبي اسمه.", start:"My special interest is "},
  {wr:"What it is", ar:"ما هو؟ اشرحيه في جملة قصيرة.", start:"It is "},
  {wr:"How I started", ar:"كيف بدأتِ؟ تذكّري: البداية في الماضي، فالفعل ماضٍ.", start:"I started "},
  {wr:"When and where I do it", ar:"متى تمارسينه؟ أين؟ تذكّري: عادة، فالفعل مضارع.", start:"I do it "},
  {wr:"Why I like it", ar:"لماذا تحبينه؟ because معناها لأن.", start:"I love it because "},
  {wr:"An unusual result", ar:"ما النتيجة الغريبة أو غير المتوقعة لهذا الاهتمام؟", start:"An unusual result of doing "}
 ]}
 ]},

/* =============================== UNIT 2 =============================== */
{ id:2, en:"House Designs", ar:"بيت الأحلام", sub:"تصميم البيوت", c:"#12B5A6", d:"#0A6E66", l:"#D8F6F1", badge:"🏡", hero:"مصممة بيت الأحلام",
 st:[
 { k:"v", t:"كلمات البيت", p:22, words:["architect","basement","design","entrance","fridge","gate","key","layout","materials","measurements","oven","phone","screen","Wi-Fi"] },
 { k:"v", t:"انظري واكتشفي الكلمة", p:23, ex:"Look and write", items:[
  {pic:"key", q:"The ___ is in the lockbox.", o:["key","gate","screen"], ar:"المفتاح في صندوق المفاتيح.", y:"الصورة لمفتاح، نفتح به الباب: key."},
  {pic:"oven", q:"This is an ___.", o:["oven","entrance","architect"], ar:"هذا فرن.", y:"نطبخ الطعام ونخبز فيه، فهو oven."},
  {pic:"Wi-Fi", q:"This is the ___.", o:["Wi-Fi","fridge","key"], ar:"هذا جهاز الواي فاي.", y:"الجهاز الذي يصلنا بالإنترنت دون أسلاك هو Wi-Fi."},
  {pic:"phone", q:"This is a ___.", o:["phone","gate","layout"], ar:"هذا هاتف.", y:"نستخدمه للاتصال بالآخرين، فهو phone."},
  {pic:"materials", q:"These are strong ___.", o:["materials","measurements","screens"], ar:"هذه مواد قوية.", y:"الطوب مع الخشب نبني بهما البيت، فهي materials.", w:["measurements معناها القياسات، وهي أرقام.","screens معناها شاشات."]},
  {pic:"layout", q:"This is the ___ of the house.", o:["layout","oven","gate"], ar:"هذا مخطط البيت.", y:"رسمة توزيع الغرف من الأعلى نسميها layout."},
  {pic:"screen", q:"This is a TV ___.", o:["screen","fridge","basement"], ar:"هذه شاشة تلفاز.", y:"نشاهد عليها الأفلام، فهي screen."},
  {pic:"fridge", q:"This is a ___.", o:["fridge","oven","phone"], ar:"هذه ثلاجة.", y:"نحفظ فيها الطعام بارداً، فهي fridge."},
  {pic:"gate", q:"This is a ___.", o:["gate","shelf","key"], ar:"هذه بوابة.", y:"الباب الكبير في سور البيت نسميه gate."},
  {pic:"architect", q:"This is an ___.", o:["architect","entrance","oven"], ar:"هذه مهندسة معمارية.", y:"الشخص الذي يصمّم البيوت هو architect."},
  {pic:"entrance", q:"This is the ___.", o:["entrance","basement","screen"], ar:"هذا هو المدخل.", y:"المكان الذي ندخل منه نسميه entrance."},
  {pic:"measurements", q:"18’-1\" x 16’ — these are the ___.", o:["measurements","materials","keys"], ar:"هذه هي القياسات.", y:"الأرقام التي تخبرنا بطول الغرفة وعرضها هي measurements.", w:["materials معناها مواد البناء.","keys معناها مفاتيح."]},
  {pic:"design", q:"This is the ___ of the house.", o:["design","phone","key"], ar:"هذا تصميم البيت.", y:"الفكرة التي يرسمها المعماري للبيت هي design."},
  {pic:"basement", q:"There is a ___.", o:["basement","gate","Wi-Fi"], ar:"يوجد قبو.", y:"الطابق الذي تحت الأرض نسميه basement."}
 ]},
 { k:"v", t:"صيد أجزاء البيت", p:23, ex:"Read and circle the parts of a house", items:[
  {q:"Tap the parts of a house.", ar:"المسي أجزاء البيت فقط (أماكن في البيت، وليست أشياء نضعها فيه).", pk:[["entrance","entrance معناها المدخل."],["gate","gate معناها البوابة."],["basement","basement معناها القبو."],["bedrooms","bedrooms معناها غرف النوم."],["living rooms","living rooms معناها غرف الجلوس."]], no:[["key","key مفتاح، شيء نحمله وليس جزءاً من البيت."],["sandwich","sandwich شطيرة، وهي طعام!"],["fridge","fridge ثلاجة، جهاز نضعه في البيت."],["screens","screens شاشات، أجهزة نضعها في البيت."]], y:"أجزاء البيت في النشيد: المدخل، البوابة، القبو، غرف النوم، غرف الجلوس."}
 ]},
 { k:"l", t:"القاعدة: سوف مع will", p:24, slides:[
  {h:"will معناها «سوف»", en:"will + verb", pic:"🚀", tx:"نستخدم will عندما **نقرر الآن** أن نفعل شيئاً. الفعل بعدها يبقى **كما هو** دون أي إضافة.", ex:[["I *will call* her now.","سوف أتصل بها الآن."]]},
  {h:"won’t معناها «لن»", en:"won’t = will not", pic:"✋", tx:"نستخدم won’t عندما نقرر **ألّا** نفعل الشيء.", ex:[["We *won’t come* here again.","لن نأتي إلى هنا مرة أخرى."]]},
  {h:"كيف نسأل؟", en:"Will you …?", pic:"❓", tx:"نضع Will **في أول السؤال**.", ex:[["*Will* you be here tomorrow?","هل ستكونين هنا غداً؟"],["Yes, I think I *will*.","نعم، أظن ذلك."]]},
  {h:"انتبهي!", en:"will look ✔  will looks ✘", pic:"🚦", tx:"بعد will لا نضيف s ولا ing ولا ed. **الفعل يبقى كما هو** مع الجميع.", ex:[["I *will look* for the key!","سأبحث عن المفتاح!"],["I *won’t go* anywhere.","لن أذهب إلى أي مكان."]]}
 ]},
 { k:"g", t:"أكملي القاعدة", p:24, ex:"Read and match", hint:"يوجد خيار زائد لا نحتاجه.", items:[
  {q:"The sentences are about …", o:["future actions.","something we decided before.","something we just decided not to do."], ar:"الجمل تتحدث عن …", y:"كل الجمل فيها will أو won’t، وهما للمستقبل.", w:["معناه «شيء قررناه من قبل»، وهذا هو الخيار الزائد.","معناه «شيء قررنا الآن ألّا نفعله»، وهذا يخص won’t وحدها."]},
  {q:"We use will for …", o:["a decision made at the moment of speaking.","something we decided before.","something we just decided not to do."], ar:"نستخدم will من أجل …", y:"will لقرار نتخذه لحظة الكلام، مثل: سأبحث عن المفتاح!", w:["الشيء الذي قررناه من قبل نستخدم له going to.","قرار عدم الفعل نستخدم له won’t."]},
  {q:"We use won’t for …", o:["something we just decided not to do.","a decision made at the moment of speaking.","something we decided before."], ar:"نستخدم won’t من أجل …", y:"won’t معناها «لن»، فهي لشيء قررنا ألّا نفعله.", w:["هذا وصف will في الإثبات.","القرار السابق نستخدم له going to."]}
 ]},
 { k:"g", t:"will أم won’t؟", p:25, ex:"Write will or won’t in the correct place", hint:"هل المعنى «سوف» أم «لن»؟", items:[
  {q:"I can’t connect. I ___ look for the Wi-Fi!", o:["will","won’t"], ar:"لا أستطيع الاتصال. سأبحث عن الواي فاي!", y:"الإنترنت لا يعمل، فقرر أن يبحث عنه: will.", w:["won’t معناها لن أبحث، فكيف سيتصل؟"]},
  {q:"I ___ look upstairs.", o:["will","won’t"], ar:"سأبحث في الأعلى.", y:"ما زال يبحث، فقرر أن ينظر في الطابق العلوي.", w:["won’t معناها لن أبحث، لكنه وجده بعد ذلك!"]},
  {q:"I found it! I ___ turn it on.", o:["will","won’t"], ar:"وجدته! سأشغّله.", y:"وجد الجهاز، فالطبيعي أن يشغّله: will.", w:["won’t معناها لن أشغّله، لكنه يريد الإنترنت."]},
  {q:"But I think I ___ use it much. There is so much to do here!", o:["won’t","will"], ar:"لكن أظن أنني لن أستخدمه كثيراً. هناك أشياء كثيرة نفعلها هنا!", y:"توجد أشياء ممتعة كثيرة، فلن يحتاج الإنترنت: won’t.", w:["كلمة But معناها لكن، فالمعنى عكس ما قبلها."]},
  {q:"Are you hungry? Yes. I ___ order a pizza.", o:["will","won’t"], ar:"هل أنت جائع؟ نعم. سأطلب بيتزا.", y:"هو جائع، فقرر الآن أن يطلب بيتزا: will.", w:["won’t معناها لن أطلب، والجائع يريد الطعام!"]},
  {q:"OK, but get a small one. I ___ eat a lot.", o:["won’t","will"], ar:"حسناً، لكن أحضر واحدة صغيرة. لن آكل كثيراً.", y:"كلمة small معناها صغيرة، فهو لن يأكل كثيراً: won’t.", w:["لو كان سيأكل كثيراً لطلب بيتزا كبيرة."]},
  {q:"OK. I ___ get a small pizza.", o:["will","won’t"], ar:"حسناً. سأحضر بيتزا صغيرة.", y:"OK تعني أنه وافق، فقرر أن يحضرها: will.", w:["won’t رفض، لكنه قال حسناً."]},
  {q:"Then we ___ look around the neighborhood. — Great!", o:["will","won’t"], ar:"ثم سنتجول في الحي. — رائع!", y:"الرد كان Great! أي أن الخطة جميلة وستحدث: will.", w:["won’t معناها لن نتجول، ولا يناسبها رد «رائع»."]}
 ]},
 { k:"g", t:"ركّبي الجملة", p:25, ex:"Complete using will or won’t", items:[
  {clue:"This pizza was awful! (buy / again)", pic:"🍕🤢", ord:["I","won’t","buy it","again!"], ar:"كانت هذه البيتزا فظيعة! لن أشتريها مرة أخرى!", y:"البيتزا سيئة، فلن نشتريها: won’t ثم الفعل buy كما هو."},
  {clue:"I can’t find the keys! (look / entrance)", pic:"🔑❓", ord:["I","will","look","in the entrance."], ar:"لا أجد المفاتيح! سأبحث في المدخل.", y:"قرار الآن: will ثم الفعل look كما هو."},
  {clue:"It’s so hot here! (wear / coat)", pic:"🥵🧥", ord:["I","won’t","wear","my coat."], ar:"الجو حار جداً! لن ألبس معطفي.", y:"الجو حار، فلا نحتاج المعطف: won’t."},
  {clue:"The gate is locked. (get / keys)", pic:"🔒", ord:["I","will","get","the keys."], ar:"البوابة مقفلة. سأحضر المفاتيح.", y:"البوابة مقفلة، فنحتاج المفاتيح: will."},
  {clue:"There’s a TV screen in my bedroom! (watch / bed)", pic:"📺🛏️", ord:["I","will","watch TV","in bed."], ar:"توجد شاشة في غرفتي! سأشاهد التلفاز في السرير.", y:"خبر مفرح، فقررت أن أشاهد: will ثم watch كما هو."},
  {clue:"It’s dark in the basement. (go / without / flashlight)", pic:"🌑🔦", ord:["I","won’t","go","without","a flashlight."], ar:"القبو مظلم. لن أذهب دون مصباح.", y:"without معناها دون. المكان مظلم، فلن أذهب دون مصباح: won’t."}
 ]},
 { k:"r", t:"بيت Sophie الجديد", p:26, ex:"Listen and read the story", read:"افتحي كتابك صفحة 26، واقرئي قصة Sophie.", items:[
  {q:"Choose a title.", o:["Sophie’s New House","Sophie’s First Day at School","Sophie’s Singing"], ar:"اختاري عنواناً للقصة.", y:"القصة كلها عن انتقال Sophie إلى بيت جديد.", w:["معناه «أول يوم في المدرسة»، والقصة عن البيت.","معناه «غناء صوفي»، ولم تُغنِّ في القصة."]},
  {q:"At the beginning, Sophie felt ___.", o:["nervous","hungry","angry"], ar:"في البداية شعرت Sophie …", y:"كانت متوترة (nervous) لأنها ستترك صديقاتها.", w:["hungry معناها جائعة.","angry معناها غاضبة."]},
  {q:"Her friends said ___.", o:["the house is haunted","the house is small","the house is empty"], ar:"قالت صديقاتها إن …", y:"قلن إن البيت haunted أي مسكون!", w:["بالعكس، البيت ضخم جداً.","لم يقلن إنه فارغ."]},
  {q:"Sophie’s new bedroom window has ___.", o:["a slide","a gate","a shelf"], ar:"في نافذة غرفة Sophie الجديدة …", y:"رأت زحليقة (slide) تخرج من النافذة حتى الفناء.", w:["gate بوابة، وهي عند المدخل.","shelf رف، ولم يُذكر في القصة."]},
  {q:"Sophie heard some voices ___.", o:["coming from the basement","in the school","on the phone"], ar:"سمعت Sophie أصواتاً …", y:"سمعت الأصوات قادمة من القبو: basement.", w:["كانت في البيت، لا في المدرسة.","لم تكن تتحدث في الهاتف."]},
  {q:"The racoons were ___.", o:["painting the walls","eating pizza","watching TV"], ar:"كانت حيوانات الراكون …", y:"رأت ثلاثة منها تدهن الجدران!", w:["لم تكن تأكل.","لم تكن تشاهد التلفاز."]}
 ]},
 { k:"v", t:"كلمات جديدة", p:28, words:["actually","corner","cushion","else","empty","front","instead","later","shelf","take"] },
 { k:"v", t:"أكملي بالكلمات", p:28, ex:"Read and complete with words from Exercise 1", items:[
  {pic:"cushion", q:"Put that old chair ___ in the box.", o:["cushion","corner","later"], ar:"ضعي وسادة الكرسي القديمة في الصندوق.", y:"الشيء الذي يوضع على الكرسي هو cushion."},
  {q:"I’m waiting at the ___ door.", o:["front","empty","instead"], ar:"أنتظر عند الباب الأمامي.", y:"front door هو الباب الأمامي للبيت."},
  {pic:"corner", q:"It’s the white house on the ___.", o:["corner","cushion","else"], ar:"إنه البيت الأبيض عند الزاوية.", y:"on the corner أي عند زاوية الشارع."},
  {q:"Hurry up! It’ll ___ two hours to get home.", o:["take","shelf","front"], ar:"أسرعي! سيستغرق الوصول إلى البيت ساعتين.", y:"مع مدة الوقت نقول take أي يستغرق."},
  {q:"See you ___ when you arrive there.", o:["later","empty","take"], ar:"أراكِ لاحقاً عندما تصلين.", y:"See you later عبارة نقولها عند الوداع."},
  {q:"Do you want me to put anything ___ on the shelf?", o:["else","corner","later"], ar:"هل تريدين أن أضع شيئاً آخر على الرف؟", y:"anything else معناها أي شيء آخر."},
  {pic:"shelf", q:"… on the top bookcase ___?", o:["shelf","cushion","front"], ar:"… على رف المكتبة العلوي؟", y:"المكتبة (bookcase) فيها رفوف: shelf."},
  {q:"___ of science we have geography now.", o:["Instead","Later","Else"], ar:"بدلاً من العلوم لدينا جغرافيا الآن.", y:"Instead of معناها بدلاً من، وتأتي بعدها of.", w:["Later معناها لاحقاً، ولا تأتي معها of.","Else معناها آخر، وتأتي بعد كلمة مثل anything."]},
  {q:"Instead of science we ___ have geography now.", o:["actually","empty","corner"], ar:"بدلاً من العلوم، لدينا في الحقيقة جغرافيا الآن.", y:"actually معناها في الحقيقة، نقولها لنصحّح معلومة."}
 ]},
 { k:"l", t:"القاعدة: will أم going to؟", p:29, slides:[
  {h:"will: قرار سريع الآن", en:"Spontaneous Plans", pic:"⚡", tx:"فكرة جاءت **في هذه اللحظة** وأنا أتكلم.", ex:[["I *will tell* my dad you don’t like fish.","سأخبر أبي أنك لا تحبين السمك."],["*Will* you bring some extra pajamas?","هل ستحضرين ملابس نوم إضافية؟"]]},
  {h:"going to: خطة من قبل", en:"Previous Arrangements", pic:"🗓️", tx:"شيء **خططنا له ورتبناه** قبل أن نتكلم.", ex:[["She *is going to come* to my house after school.","ستأتي إلى بيتي بعد المدرسة."],["I *am not going to sleep* at home tonight.","لن أنام في البيت الليلة."]]},
  {h:"من يتغير؟ كلمة be فقط", en:"am / is / are + going to", pic:"🎭", tx:"نختار حسب الفاعل، أما going to فلا تتغير.", ex:[["I *am* going to …","مع أنا"],["She *is* going to …","مع هي أو هو"],["We *are* going to …","مع نحن أو هم أو أنتِ"]]}
 ]},
 { k:"g", t:"قرار الآن أم خطة سابقة؟", p:29, ex:"Read and write the names, then complete", items:[
  {q:"Who mentions a decision made at that moment?", ctx:[["Charlotte","I am going to sleep at Luna’s house tonight."],["Luna","Charlotte doesn’t like fish, so I will ask for chicken instead."]], o:["Luna","Charlotte"], ar:"من ذكرت قراراً اتخذته في تلك اللحظة؟", y:"Luna قالت I will ask، أي قررت الآن أن تطلب الدجاج.", w:["Charlotte قالت going to، وهذه خطة من قبل."]},
  {q:"Who mentions a plan made before now?", ctx:[["Charlotte","I am going to sleep at Luna’s house tonight."],["Luna","Charlotte doesn’t like fish, so I will ask for chicken instead."]], o:["Charlotte","Luna"], ar:"من ذكرت خطة رتبتها من قبل؟", y:"Charlotte قالت I am going to sleep، والنوم عند صديقتها خطة سابقة.", w:["Luna قالت will، وهذا قرار في اللحظة نفسها."]},
  {q:"We use ___ to talk about plans and arrangements.", o:["be going to","will","won’t"], ar:"نستخدم … للحديث عن الخطط والترتيبات.", y:"الخطط السابقة نستخدم لها be going to.", w:["will لقرار سريع الآن.","won’t لقرار سريع بعدم الفعل."]},
  {q:"We use ___ to talk about decisions made in the moment.", o:["will and won’t","be going to","am"], ar:"نستخدم … للقرارات التي نتخذها في اللحظة نفسها.", y:"will للإثبات (سوف)، won’t للنفي (لن)، والقرار الآن.", w:["be going to للخطط السابقة.","am جزء من be، ولا تكفي وحدها."]},
  {q:"Only the word “be” changes to ___, are, or is.", o:["am","will","won’t"], ar:"كلمة be فقط تتغير إلى …", y:"be لها ثلاثة أشكال في المضارع: am, are, is", w:["will لا علاقة لها بكلمة be.","won’t هي نفي will."]}
 ]},
 { k:"r", t:"غرفة أحلام Kai", p:30, ex:"Reading: Redesigning a Bedroom", read:"افتحي كتابك صفحة 30، واقرئي رسالة Kai.", items:[
  {q:"What kind of page is it?", o:["a website","an email","a magazine"], ar:"ما نوع هذه الصفحة؟", y:"هي صفحة موقع على الإنترنت للمعماريين الصغار.", w:["رسالة Kai داخل الصفحة، لكن الصفحة نفسها موقع.","magazine مجلة ورقية."]},
  {q:"What do you think the page is about?", o:["changing a house","selling a house","moving to a new house"], ar:"عمّ تتحدث الصفحة؟", y:"Kai سيغيّر غرفته في بيته نفسه.", w:["selling معناها بيع، ولن يبيع البيت.","لن ينتقل، سيبقى في بيته."]},
  {q:"Kai is redesigning his bedroom because ___.", o:["he won a competition","he moved to a new house","his room is messy"], ar:"يعيد Kai تصميم غرفته لأنه …", y:"هو الفائز في مسابقة الشهر الماضي.", w:["لم ينتقل إلى بيت جديد.","لم يذكر أنها فوضوية."]},
  {q:"He discussed the design with ___.", o:["the architect","his teacher","his friend"], ar:"ناقش التصميم مع …", y:"تحدث مع المعماري ليرسم التصميم.", w:["لم تُذكر معلمة.","صديقه اقترح الزحليقة فقط."]},
  {q:"Change of measurements: ___", o:["the room is going to be much bigger","the room is going to be smaller","no change"], ar:"تغيير القياسات:", y:"قال إن الغرفة ستصبح أكبر بكثير: much bigger.", w:["بالعكس، ستصبح أكبر.","يوجد تغيير، وهو أول شيء ذكره."]},
  {q:"Cushions added: ___", o:["in the corner of the room","in the yard","in the fridge"], ar:"أُضيفت الوسائد:", y:"سيضعون وسائد كبيرة في زاوية الغرفة: corner.", w:["yard هو الفناء.","الثلاجة للطعام!"]},
  {q:"Change to windows: ___", o:["one big window instead of two small windows","three new windows","no windows"], ar:"تغيير النوافذ:", y:"نافذة واحدة كبيرة بدلاً من نافذتين صغيرتين.", w:["لم يقل ثلاث نوافذ.","ستبقى نافذة كبيرة يرى منها الفناء."]},
  {q:"The closet could have ___.", o:["a fridge or another screen","a slide or a gate","a bed or a table"], ar:"يمكن أن يكون في الخزانة …", y:"يريد فيها ثلاجة، وإن لم تتسع فشاشة أخرى.", w:["الزحليقة لن يطلبها لأنه لن يستخدمها.","لم يذكر سريراً أو طاولة في الخزانة."]},
  {q:"Kai hopes they will finish ___.", o:["before his birthday","next year","tonight"], ar:"يأمل Kai أن ينتهوا …", y:"سأل: هل سينتهون قبل عيد ميلادي؟ أتمنى ذلك!", w:["لم يقل العام القادم.","سيبدأ العمل الأسبوع القادم، فلن ينتهي الليلة."]}
 ]},
 { k:"v", t:"فعل أم اسم؟", p:31, ex:"Write V for verbs and N for nouns", hint:"كلمة واحدة قد تكون فعلاً أو اسماً! إذا سبقها a أو the فهي اسم غالباً.", items:[
  {q:"Verb or Noun?", ar:"انظري إلى الكلمة بين النجمتين: هل هي فعل (V) أم اسم (N)؟", bins:["V فعل","N اسم"], it:[["He is going to *design* his dream bedroom.",0,"بعد going to يأتي فعل: يصمّم."],["Draw the *design* he wants.",1,"قبلها the، فهي اسم: التصميم."],["You can *call* me.",0,"بعد can يأتي فعل: تتصل."],["You can give me a *call*.",1,"قبلها a، فهي اسم: مكالمة."],["There was a shelf in the *corner*.",1,"قبلها the، فهي اسم: الزاوية."],["The dogs *cornered* me.",0,"آخرها ed، فهي فعل في الماضي: حاصرتني."],["The movie theater is going to *screen* my favorite movie!",0,"بعد going to يأتي فعل: يعرض."],["There are three TV *screens* in my house.",1,"يمكن أن نعدّها: ثلاث شاشات، فهي اسم."]]}
 ]},
 { k:"r", t:"مباني المستقبل", p:32, ex:"Read and check ✔ or cross ✘", read:"افتحي كتابك صفحة 32، واقرئي عن مباني المستقبل.", items:[
  {q:"Building designs will be the same in the future as they are now.", tf:0, ar:"تصاميم المباني ستبقى في المستقبل كما هي الآن.", y:"خطأ، المعماريون يفكرون دائماً في مبانٍ جديدة ومثيرة."},
  {q:"Architects will always build new stadiums for the World Cup.", tf:0, ar:"سيبني المعماريون دائماً ملاعب جديدة لكأس العالم.", y:"خطأ، لن يبنوا ملاعب جديدة دائماً، بل سيحسّنون الموجودة."},
  {q:"Architects will change the layout of the football stadium.", tf:1, ar:"سيغيّر المعماريون مخطط الملعب.", y:"صح، ذكر النص أنهم سيغيّرون مخطط الملعب: layout."},
  {q:"The stadiums won’t look different.", tf:0, ar:"لن تبدو الملاعب مختلفة.", y:"خطأ، سيغيّرون واجهة الملعب لتصبح أجمل، فستبدو مختلفة."},
  {q:"Jeddah Tower is empty inside for now.", tf:1, ar:"برج جدة فارغ من الداخل حتى الآن.", y:"صح، لا أحد يسكن فيه بعد لأن العمال ما زالوا يبنونه."},
  {q:"The tower will be built with traditional materials, like wood.", tf:0, ar:"سيُبنى البرج بمواد تقليدية مثل الخشب.", y:"خطأ، المواد حديثة وقوية: خرسانة، فولاذ، زجاج."},
  {q:"There will be more people living in cities in 2030.", tf:1, ar:"سيزيد عدد سكان المدن في عام 2030.", y:"صح، ستكبر المدن لأن الناس ينتقلون إليها."},
  {q:"In the Farmhouse, people will grow their own food.", tf:1, ar:"في مبنى Farmhouse سيزرع الناس طعامهم بأنفسهم.", y:"صح، سيزرعون طعامهم بدلاً من شرائه."}
 ]},
 { k:"b", t:"تحدي مراجعة الوحدة", p:33, ex:"Unit Review: Play and answer", items:[
  {q:"Who designs houses?", o:["an architect","a waiter","a pilot"], ar:"من يصمّم البيوت؟", y:"architect هو المهندس المعماري الذي يصمّم البيوت.", w:["waiter نادل يقدّم الطعام.","pilot طيار يقود الطائرة."]},
  {q:"What might you find in a kitchen?", o:["a fridge","a gate","a slide"], ar:"ماذا قد تجدين في المطبخ؟", y:"الثلاجة (fridge) مكانها المطبخ.", w:["gate بوابة مكانها خارج البيت.","slide زحليقة للعب."]},
  {q:"What did Sophie find in her basement?", o:["three racoons","three keys","three phones"], ar:"ماذا وجدت Sophie في القبو؟", y:"وجدت ثلاثة حيوانات راكون تدهن الجدران.", w:["لم تجد مفاتيح.","لم تجد هواتف."]},
  {q:"What do you need to get into a house?", o:["a key","an oven","a cushion"], ar:"ماذا تحتاجين لدخول البيت؟", y:"نفتح الباب بالمفتاح: key.", w:["oven فرن للطبخ.","cushion وسادة للكرسي."]},
  {q:"What building will be more than 1,000 meters tall?", o:["Jeddah Tower","the Farmhouse","the football stadium"], ar:"أي مبنى سيكون ارتفاعه أكثر من 1000 متر؟", y:"برج جدة سيتجاوز ارتفاعه 1000 متر.", w:["Farmhouse مبنى صديق للبيئة.","الملعب ليس برجاً عالياً."]},
  {q:"Tap three words that are the same as verbs or nouns.", ar:"المسي الكلمات التي تكون فعلاً وتكون اسماً أيضاً.", pk:[["design","design: يصمّم، تصميم."],["call","call: يتصل، مكالمة."],["screen","screen: يعرض، شاشة."]], no:[["fridge","fridge ثلاجة، اسم فقط."],["architect","architect معماري، اسم فقط."],["basement","basement قبو، اسم فقط."]], y:"هذه الكلمات الثلاث كانت في صفحة 31، مرة فعلاً ومرة اسماً."}
 ]},
 { k:"s", t:"دورك: تحدثي!", p:"23، 33", ex:"Discuss the questions", items:[
  {say:"Is this house like yours? What is similar? What is different?", ar:"هل هذا البيت مثل بيتك؟ ما المتشابه؟ ما المختلف؟", start:"My house has a …"},
  {say:"How can you improve your house?", ar:"كيف يمكنك تحسين بيتك؟", start:"I will …"},
  {say:"What does your ideal home look like?", ar:"كيف يبدو بيتك المثالي؟", start:"My ideal home has …"},
  {say:"Decide what you will do after class.", ar:"قرري الآن ماذا ستفعلين بعد الدرس. (will)", start:"I will …"},
  {say:"Tell your partner what plans you have for the weekend.", ar:"ما خططك لعطلة نهاية الأسبوع؟ (going to)", start:"I am going to …"},
  {say:"Look at the weather and decide what you won’t do today.", ar:"انظري إلى الطقس وقرري ما لن تفعليه اليوم.", start:"I won’t …"}
 ]},
 { k:"w", t:"اكتبي بنفسك: غرفة أحلامك", p:31, ex:"Write an email to Young Architects", mail:{top:[["To","architect@youngarchitects.com"],["Subject","Redesigning my bedroom!"]],hi:"",bye:"Thank you!\nLujain"}, items:[
  {wr:"Say hi", ar:"سلّمي وعرّفي بنفسك.", start:"Hi! My name is "},
  {wr:"Windows", ar:"ماذا ستغيّرين في النوافذ؟ خطة مرتبة، فنستخدم going to.", start:"I’m going to change "},
  {wr:"Walls", ar:"ماذا ستفعلين بالجدران؟ فكرة جاءت الآن، فنستخدم will.", start:"I think I will "},
  {wr:"I won’t need …", ar:"ما الشيء الذي لن تحتاجيه في غرفتك؟", start:"I won’t need "}
 ]}
 ]},

/* =============================== UNIT 3 =============================== */
{ id:3, en:"Job Paths", ar:"مدينة المهن", sub:"ماذا سأصبح؟", c:"#4FB53F", d:"#2B6E20", l:"#E2F6DC", badge:"🚀", hero:"نجمة مدينة المهن",
 st:[
 { k:"v", t:"كلمات المهن", p:34, words:["actor","artist","businesswoman","driver","engineer","fashion designer","flight attendant","journalist","manager","mechanic","photographer","pilot","singer","waiter"] },
 { k:"v", t:"من صاحب هذه الأداة؟", p:35, ex:"Look and write", items:[
  {pic:"🔧", q:"A ___ fixes cars.", o:["mechanic","singer","pilot"], ar:"… يصلح السيارات.", y:"مفتاح الربط أداة الميكانيكي: mechanic."},
  {pic:"🍴", q:"A ___ brings you food.", o:["waiter","driver","journalist"], ar:"… يحضر لك الطعام.", y:"من يقدّم الطعام في المطعم هو waiter."},
  {pic:"⛑️", q:"An ___ helps people build houses.", o:["engineer","actor","artist"], ar:"… يساعد الناس في بناء البيوت.", y:"الخوذة يلبسها المهندس في موقع البناء: engineer."},
  {pic:"💼", q:"A ___ has a meeting.", o:["businesswoman","mechanic","waiter"], ar:"… لديها اجتماع.", y:"سيدة الأعمال تلبس الملابس الرسمية وتحضر الاجتماعات."},
  {pic:"📷", q:"A ___ takes pictures.", o:["photographer","singer","manager"], ar:"… يلتقط الصور.", y:"الكاميرا للمصور: photographer."},
  {pic:"🎤", q:"A ___ sings on TV.", o:["singer","waiter","driver"], ar:"… ينشد في التلفاز.", y:"sing معناه ينشد، نضيف er فيصبح singer."},
  {pic:"🎭", q:"An ___ acts in films and TV.", o:["actor","engineer","artist"], ar:"… يمثّل في الأفلام والتلفاز.", y:"act معناه يمثّل، نضيف or فيصبح actor."},
  {pic:"👗", q:"A ___ designs the clothes that you wear.", o:["fashion designer","flight attendant","photographer"], ar:"… يصمّم الملابس التي تلبسينها.", y:"fashion أزياء، designer مصمم."},
  {pic:"flight attendant", q:"A ___ helps you relax on the plane.", o:["flight attendant","fashion designer","waiter"], ar:"… يساعدك على الراحة في الطائرة.", y:"من يخدم الركاب داخل الطائرة هو flight attendant.", w:["يصمّم الملابس، ولا يعمل في الطائرة.","يقدّم الطعام في المطعم، لا في الطائرة."]},
  {pic:"📝", q:"A ___ talks about the news.", o:["journalist","mechanic","singer"], ar:"… يتحدث عن الأخبار.", y:"الصحفي يكتب الأخبار في دفتره: journalist."},
  {pic:"🤝", q:"A ___ practices teamwork.", o:["manager","pilot","driver"], ar:"… يتدرب على العمل الجماعي.", y:"المدير يقود الفريق: manager."},
  {pic:"🚌", q:"A ___ drives a school bus.", o:["driver","manager","waiter"], ar:"… يقود الحافلة المدرسية.", y:"drive معناه يقود، فيصبح الشخص driver."},
  {pic:"👨‍✈️", q:"A ___ flies airplanes.", o:["pilot","mechanic","journalist"], ar:"… يقود الطائرات.", y:"القبعة الرسمية للطيار: pilot."},
  {pic:"🎨", q:"An ___ loves to draw and paint.", o:["artist","engineer","actor"], ar:"… يحب الرسم والتلوين.", y:"art معناه فن، والشخص artist."}
 ]},
 { k:"v", t:"صيد المهن", p:35, ex:"Read and circle the jobs", items:[
  {q:"Tap the jobs.", ar:"المسي أسماء المهن فقط.", pk:[["actor","actor ممثل."],["mechanic","mechanic ميكانيكي."],["artist","artist رسام."],["pilot","pilot طيار."],["engineer","engineer مهندس."],["waiter","waiter نادل."]], no:[["news","news أخبار، وليست مهنة."],["clothes","clothes ملابس."],["airplanes","airplanes طائرات."],["food","food طعام."]], y:"المهنة اسم لشخص يعمل، أما news أو food فهي أشياء."}
 ]},
 { k:"l", t:"القاعدة: كم أنا متأكدة؟", p:36, slides:[
  {h:"متأكدة 100%", en:"am / is / are going to", pic:"😎", tx:"خطة **أكيدة** للمستقبل.", ex:[["I *am going to be* an artist.","سأصبح فنانة. (أكيد!)"]]},
  {h:"ربما 50%", en:"may / may not", pic:"🤷‍♀️", tx:"شيء **ممكن**، قد يحدث وقد لا يحدث.", ex:[["You *may fly* all over the world.","ربما تطيرين حول العالم كله."]]},
  {h:"احتمال قليل 30%", en:"might / might not", pic:"🤔", tx:"شيء **احتماله ضعيف**.", ex:[["She *might become* an engineer.","قد تصبح مهندسة. (احتمال قليل)"]]},
  {h:"مستحيل 0%", en:"isn’t going to", pic:"🙅‍♀️", tx:"متأكدة أنه **لن يحدث**.", ex:[["He *isn’t going to act* on TV.","لن يمثّل في التلفاز."]]},
  {h:"القاعدة الذهبية", en:"may be ✔  may is ✘", pic:"🏅", tx:"بعد may أو might أو going to يأتي الفعل **كما هو** دون s ودون ing.", ex:[["I think I *may be* an engineer.","أظن أنني ربما أصبح مهندساً."],["I *might be* a journalist.","قد أصبح صحفية."]]}
 ]},
 { k:"g", t:"صح أم خطأ؟", p:36, ex:"Read and check ✔ or cross ✘", items:[
  {ctx:[["Julian","My dad’s a pilot, but I might not do that because I’m scared of planes! I think I may be an engineer."]], q:"It’s possible that Julian will work as an engineer in the future.", tf:1, ar:"من الممكن أن يعمل Julian مهندساً.", y:"صح، قال I may be an engineer، وكلمة may معناها ممكن."},
  {ctx:[["Julian","My dad’s a pilot, but I might not do that because I’m scared of planes! I think I may be an engineer."]], q:"It’s unlikely that Julian will work as a pilot in the future.", tf:1, ar:"من غير المحتمل أن يعمل Julian طياراً.", y:"صح، قال I might not do that لأنه يخاف من الطائرات. unlikely معناها احتمال ضعيف."},
  {ctx:[["Maya","I’m not going to work in an office. I’m sure of that! I might be a journalist."]], q:"It’s clear that Maya will work as a journalist in the future.", tf:0, ar:"من الواضح أن Maya ستعمل صحفية.", y:"خطأ، قالت might، وهذا احتمال قليل وليس أكيداً."},
  {ctx:[["Maya","I’m not going to work in an office. I’m sure of that! I might be a journalist."]], q:"It’s impossible that Maya will work in an office.", tf:1, ar:"من المستحيل أن تعمل Maya في مكتب.", y:"صح، قالت I’m not going to ثم قالت إنها متأكدة."}
 ]},
 { k:"g", t:"أكملي القاعدة", p:36, ex:"Read and match", items:[
  {q:"We use ___ when we are completely sure of a future plan.", o:["(be) going to","may","might"], ar:"نستخدم … عندما نكون متأكدين تماماً من خطة.", y:"completely sure معناها متأكد تماماً، أي 100%.", w:["may للشيء الممكن 50%.","might للاحتمال القليل 30%."]},
  {q:"We use ___ when a future plan is likely to happen.", o:["may","might","(be) going to"], ar:"نستخدم … عندما يكون حدوث الخطة محتملاً.", y:"likely معناها محتمل، وهذا معنى may.", w:["might للاحتمال الأضعف.","going to للشيء الأكيد."]},
  {q:"We use ___ when a future plan is very unlikely to happen.", o:["might","may","(be) going to"], ar:"نستخدم … عندما يكون حدوث الخطة ضعيف الاحتمال.", y:"unlikely معناها احتماله ضعيف، وهذا معنى might.", w:["may أقوى من might.","going to للشيء الأكيد."]}
 ]},
 { k:"g", t:"محادثة المستقبل", p:37, ex:"Read and complete", hint:"انظري إلى الفاعل قبل الفراغ، ثم اسألي: أكيد أم ربما؟", items:[
  {q:"Do you know what you ___ be in the future, Zoe?", o:["are going to","is going to","am going to"], ar:"هل تعرفين ماذا ستصبحين في المستقبل يا Zoe؟", y:"مع you نستخدم are.", w:["is مع she أو he أو it.","am مع I فقط."]},
  {q:"I don’t have a clue! I ___ be a pilot.", o:["might","is going to","are going to"], ar:"ليس لدي أي فكرة! قد أصبح طيارة.", y:"قالت إنها لا تعرف، أي غير متأكدة، فنستخدم might. (وكلمة may صحيحة أيضاً)", w:["is لا تأتي مع I، والجملة ليست أكيدة.","are لا تأتي مع I، والجملة ليست أكيدة."]},
  {q:"I am sure I ___ work as a journalist.", o:["am going to","might","may"], ar:"أنا متأكد أنني سأعمل صحفياً.", y:"I am sure معناها أنا متأكد، ومع I نستخدم am going to.", w:["might لغير المتأكد، وهو قال إنه متأكد.","may معناها ربما، وهو قال إنه متأكد."]},
  {q:"My brother ___ graduate as a journalist next year.", o:["is going to","are going to","am going to"], ar:"سيتخرج أخي صحفياً العام القادم.", y:"My brother شخص واحد (هو)، فنستخدم is.", w:["are مع you أو we أو they.","am مع I فقط."]},
  {q:"I think I ___ ask him for his opinion.", o:["may","is going to","are going to"], ar:"أظن أنني قد أسأله عن رأيه.", y:"I think معناها أظن، أي ليس أكيداً، فنستخدم may. (وكلمة might صحيحة أيضاً)", w:["is لا تأتي مع I.","are لا تأتي مع I."]},
  {q:"There is a journalist here. You ___ get some answers from her, too.", o:["may","is going to","am going to"], ar:"توجد صحفية هنا. ربما تحصل على إجابات منها أيضاً.", y:"شيء ممكن وليس أكيداً، فنستخدم may. (وكلمة might صحيحة أيضاً)", w:["is لا تأتي مع you.","am لا تأتي مع you."]},
  {q:"Oh, wait. I don’t think we ___ have much time.", o:["are going to","is going to","am going to"], ar:"انتظر. لا أظن أن لدينا وقتاً كثيراً.", y:"مع we نستخدم are. فالأم ستصل بعد 15 دقيقة.", w:["is مع she أو he أو it.","am مع I فقط."]},
  {q:"We ___ do this quickly then. Come on!", o:["are going to","am going to","is going to"], ar:"إذن سنفعل هذا بسرعة. هيا!", y:"مع we نستخدم are، والقرار أكيد: هيا!", w:["am مع I فقط.","is مع she أو he أو it."]}
 ]},
 { k:"g", t:"اقرئي العلامة", p:37, ex:"Look at the pictures and write sentences", hint:"✔ أكيد    ❓ ربما    ✘ لن يحدث", items:[
  {pic:"🍽️❌", q:"Kai ___ be a waiter.", o:["isn’t going to","is going to","might"], ar:"لن يصبح Kai نادلاً.", y:"علامة ✘ تعني لن يحدث: isn’t going to.", w:["is going to تعني أكيد ✔.","might تعني ربما ❓."]},
  {pic:"📷❓", q:"Aiden ___ be a photographer.", o:["may","is going to","isn’t going to"], ar:"ربما يصبح Aiden مصوراً.", y:"علامة ❓ تعني ربما: may أو might.", w:["is going to تعني أكيد ✔.","isn’t going to تعني لن يحدث ✘."]},
  {pic:"🎨✅", q:"Julian ___ be an artist.", o:["is going to","isn’t going to","might"], ar:"سيصبح Julian فناناً.", y:"علامة ✔ تعني أكيد: is going to.", w:["isn’t going to تعني لن يحدث ✘.","might تعني ربما ❓."]},
  {pic:"👷❓", q:"Luna ___ be an engineer.", o:["might","is going to","isn’t going to"], ar:"قد تصبح Luna مهندسة.", y:"علامة ❓ تعني ربما: might أو may.", w:["is going to تعني أكيد ✔.","isn’t going to تعني لن يحدث ✘."]},
  {pic:"🎭❌", q:"Maya ___ be an actress.", o:["isn’t going to","is going to","may"], ar:"لن تصبح Maya ممثلة.", y:"علامة ✘ تعني لن يحدث: isn’t going to.", w:["is going to تعني أكيد ✔.","may تعني ربما ❓."]},
  {pic:"📰✅", q:"Zoe ___ be a journalist.", o:["is going to","might","isn’t going to"], ar:"ستصبح Zoe صحفية.", y:"علامة ✔ تعني أكيد: is going to.", w:["might تعني ربما ❓.","isn’t going to تعني لن يحدث ✘."]}
 ]},
 { k:"r", t:"قصة Harper مع أختها", p:38, ex:"Story: The College Application", read:"افتحي كتابك صفحة 38، واقرئي قصة Harper.", items:[
  {q:"Emilia is excited about going to college.", tf:0, ar:"Emilia متحمسة للذهاب إلى الجامعة.", y:"خطأ، كانت مترددة حزينة لأنها لا تعرف ماذا ستدرس."},
  {q:"Emilia might be a good artist.", tf:1, ar:"قد تصبح Emilia فنانة جيدة.", y:"صح، قالت Harper إنها ممتازة في الرسم وهذه موهبتها."},
  {q:"Harper says that Emilia is going to be poor as an artist.", tf:0, ar:"تقول Harper إن أختها ستكون فقيرة إذا صارت فنانة.", y:"خطأ، قالت: قد لا تصبحين غنية، لكنك لن تكوني فقيرة أيضاً."},
  {q:"Harper thinks happiness is more important than money.", tf:1, ar:"ترى Harper أن السعادة أهم من المال.", y:"صح، قالت إن المهم أن تكوني سعيدة، ولا مال أفضل من ذلك."},
  {q:"Emilia isn’t going to be an artist.", tf:0, ar:"لن تصبح Emilia فنانة.", y:"خطأ، في النهاية قالت لأختها: You may be right أي ربما أنتِ على حق، فما زال ذلك ممكناً."}
 ]},
 { k:"v", t:"كلمات الأماكن", p:40, words:["airport","factory","gallery","job","meetings","news","office","stage","work"] },
 { k:"v", t:"أين يعملون؟", p:40, ex:"Match, then read, look, and write", items:[
  {q:"Where do they work?", ar:"وصّلي كل شخص بمكان عمله.", m:[["actor","stage"],["artist","gallery"],["pilot","airport"],["journalist","news studio"],["businessman","office"]], y:"الممثل على المسرح، الرسام في المعرض، الطيار في المطار، الصحفي في استوديو الأخبار، رجل الأعمال في المكتب."},
  {pic:"stage", q:"Actors act on a ___.", o:["stage","factory","office"], ar:"الممثلون يمثّلون على …", y:"خشبة المسرح هي stage."},
  {pic:"gallery", q:"Sometimes they may perform in an art ___ during an exhibit.", o:["gallery","airport","job"], ar:"أحياناً قد يؤدون عرضاً في معرض فني.", y:"art gallery معناها معرض فني."},
  {pic:"📺🗞️", q:"You may listen to the ___ on TV.", o:["news","stage","office"], ar:"قد تستمعين إلى الأخبار في التلفاز.", y:"نشاهد في التلفاز نشرة الأخبار: news."},
  {pic:"factory", q:"My dad works in a ___.", o:["factory","news","job"], ar:"يعمل أبي في مصنع.", y:"المبنى الذي تُصنع فيه الأشياء هو factory."},
  {pic:"office", q:"He has an ___.", o:["office","stage","work"], ar:"لديه مكتب.", y:"قبل الفراغ an، فالكلمة التالية تبدأ بحرف متحرك (a, e, i, o, u): office."},
  {pic:"meetings", q:"… where he has many ___ every day.", o:["meetings","airport","stage"], ar:"… حيث لديه اجتماعات كثيرة كل يوم.", y:"many معناها كثير، فنحتاج كلمة جمع: meetings."},
  {q:"My parents are flight attendants. They ___ long hours.", o:["work","office","news"], ar:"والداي مضيفا طيران. يعملان ساعات طويلة.", y:"بعد They نحتاج فعلاً: work أي يعملون."},
  {pic:"airport", q:"They also wait at the ___ for a long time.", o:["airport","gallery","factory"], ar:"ينتظران أيضاً في المطار وقتاً طويلاً.", y:"الطائرات في المطار: airport."},
  {q:"It’s not an easy ___.", o:["job","stage","airport"], ar:"إنها ليست وظيفة سهلة.", y:"نتحدث عن عملهما، أي الوظيفة: job."}
 ]},
 { k:"l", t:"القاعدة: أليس كذلك؟", p:41, slides:[
  {h:"السؤال القصير", en:"Question Tags", pic:"🪝", tx:"سؤال صغير في **آخر الجملة** معناه «أليس كذلك؟» نقوله لنتأكد.", ex:[["This is the theater, *isn’t it?*","هذا هو المسرح، أليس كذلك؟"]]},
  {h:"القاعدة العجيبة: العكس!", en:"+ → −   ,   − → +", pic:"🔄", tx:"إذا كانت الجملة **مثبتة** فالسؤال منفي. وإذا كانت **منفية** فالسؤال مثبت.", ex:[["We *can* hope, *can’t* we?","يمكننا أن نأمل، أليس كذلك؟"],["You *don’t* think that, *do* you?","أنت لا تظن ذلك، أليس كذلك؟"]]},
  {h:"أين الفعل المساعد؟", en:"saw → didn’t", pic:"🔎", tx:"نأخذ الفعل المساعد من الجملة. وإذا لم نجد فعلاً مساعداً نستخدم **do أو does للمضارع، did للماضي**.", ex:[["You *saw* a famous actor here, *didn’t* you?","رأيت ممثلاً مشهوراً هنا، أليس كذلك؟"]]}
 ]},
 { k:"g", t:"أليس كذلك؟", p:41, ex:"Read and complete", items:[
  {q:"That was an office, ___?", o:["wasn’t it","was it","isn’t it"], ar:"كان ذلك مكتباً، أليس كذلك؟", y:"الجملة مثبتة وفيها was، فالعكس: wasn’t it", w:["was it مثبتة مثل الجملة، ونحن نحتاج العكس.","isn’t للمضارع، والجملة في الماضي."]},
  {q:"He is going to work here, ___?", o:["isn’t he","is he","doesn’t he"], ar:"سيعمل هنا، أليس كذلك؟", y:"الجملة مثبتة وفيها is، فالعكس: isn’t he", w:["is he مثبتة، ونحن نحتاج العكس.","doesn’t نستخدمها عندما لا يوجد is في الجملة."]},
  {q:"You haven’t managed a team before, ___?", o:["have you","haven’t you","are you"], ar:"لم تُدر فريقاً من قبل، أليس كذلك؟", y:"الجملة منفية وفيها haven’t، فالعكس: have you", w:["haven’t you منفية مثل الجملة، ونحن نحتاج العكس.","are ليست في الجملة. الموجود have."]},
  {q:"She enjoys taking photos, ___?", o:["doesn’t she","isn’t she","does she"], ar:"هي تستمتع بالتصوير، أليس كذلك؟", y:"لا يوجد فعل مساعد، والفعل enjoys فيه s، فنستخدم doesn’t she", w:["isn’t نستخدمها إذا كانت is في الجملة.","does she مثبتة، ونحن نحتاج العكس."]},
  {q:"You aren’t a pilot, ___?", o:["are you","aren’t you","do you"], ar:"أنت لست طياراً، أليس كذلك؟", y:"الجملة منفية وفيها aren’t، فالعكس: are you", w:["aren’t you منفية مثل الجملة.","do ليست في الجملة. الموجود are."]}
 ]},
 { k:"r", t:"وظائف عام 2040", p:42, ex:"Read and write T or F", read:"افتحي كتابك صفحة 42، واقرئي المقال.", items:[
  {q:"It’s easy to decide what to do in the future.", tf:0, ar:"من السهل أن نقرر ماذا سنعمل في المستقبل.", y:"خطأ، يبدأ المقال بأن القرار ليس سهلاً: isn’t easy."},
  {q:"Specialists gave the information presented in the article.", tf:1, ar:"المختصون هم من قدّموا معلومات المقال.", y:"صح، أجرى الكاتب مقابلات مع مختصين: specialists."},
  {q:"We might eat more organic food in the future.", tf:0, ar:"قد نأكل طعاماً عضوياً أكثر في المستقبل.", y:"خطأ، قال المقال طعاماً مصنّعاً أكثر: processed food."},
  {q:"Robots are going to be therapists in the future.", tf:0, ar:"ستصبح الروبوتات معالجين في المستقبل.", y:"خطأ، البشر هم من سيعالجون الروبوتات، وليس العكس!"},
  {q:"We won’t need software designers in the future.", tf:0, ar:"لن نحتاج مصممي برامج في المستقبل.", y:"خطأ، سنحتاج المزيد منهم: we will need more."},
  {q:"There won’t be many jobs in the future.", tf:0, ar:"لن توجد وظائف كثيرة في المستقبل.", y:"خطأ، ستوجد وظائف جديدة كثيرة: many new jobs."}
 ]},
 { k:"v", t:"سرّ ist", p:43, ex:"Match, then read and write", hint:"نضيف ist في آخر الكلمة فتصبح اسم شخص: art → artist", items:[
  {q:"Match the word to the definition.", ar:"وصّلي الكلمة بتعريفها.", m:[["specialist","Someone who is an expert."],["scientist","Someone who is trained in science."],["journalist","Someone who reports the news."]], y:"specialist خبير مختص، scientist عالِم، journalist صحفي ينقل الأخبار."},
  {q:"Match the word to the definition.", ar:"وصّلي الكلمة بتعريفها.", m:[["archeologist","Someone who studies objects of people who lived in the past."],["therapist","Someone who helps people mentally or physically."],["psychologist","Someone who studies people’s minds and behaviors."]], y:"archeologist عالم آثار، therapist معالج، psychologist عالم نفس يدرس العقل والسلوك."},
  {q:"cycle → ?", sp:"cyclist", ar:"cycle يركب الدراجة. فماذا نسمّي الشخص؟", pic:"🚴", y:"نحذف e ثم نضيف ist: cycle → cyclist أي درّاج."},
  {q:"art → ?", sp:"artist", ar:"art فن. فماذا نسمّي الشخص؟", pic:"🎨", y:"نضيف ist: art → artist أي فنان."},
  {q:"pharmacy → ?", sp:"pharmacist", ar:"pharmacy صيدلية. فماذا نسمّي الشخص؟", pic:"💊", y:"نحذف y ثم نضيف ist: pharmacy → pharmacist أي صيدلي."},
  {q:"tour → ?", sp:"tourist", ar:"tour جولة. فماذا نسمّي الشخص؟", pic:"🧳", y:"نضيف ist: tour → tourist أي سائح."},
  {q:"novel → ?", sp:"novelist", ar:"novel رواية. فماذا نسمّي الشخص؟", pic:"📚", y:"نضيف ist: novel → novelist أي روائي."},
  {q:"economy → ?", sp:"economist", ar:"economy اقتصاد. فماذا نسمّي الشخص؟", pic:"📈", y:"نحذف y ثم نضيف ist: economy → economist أي خبير اقتصاد."}
 ]},
 { k:"r", t:"العمل في السعودية", p:44, ex:"Read and answer, then complete", read:"افتحي كتابك صفحة 44، واقرئي الأرقام.", items:[
  {q:"How many new jobs in artificial intelligence will be created?", o:["15,000","11 million","47"], ar:"كم وظيفة جديدة ستنشأ في الذكاء الاصطناعي؟", y:"كُتب في الصفحة: 15,000 وظيفة جديدة بحلول 2030.", w:["هذا عدد العاملين في الشركات الخاصة.","هذه نسبة العاملين الأصغر من 34 سنة."]},
  {q:"How many people work for private companies in Saudi Arabia?", o:["more than 11 million","15,000","6"], ar:"كم شخصاً يعمل في الشركات الخاصة؟", y:"كُتب في الصفحة: أكثر من 11 مليون شخص.", w:["هذا عدد وظائف الذكاء الاصطناعي.","هذا عدد الأشهر حتى يبدأ الخريج العمل."]},
  {q:"How many months will it take for most university graduates to start working?", o:["6 months","34 months","47 months"], ar:"كم شهراً يحتاج أكثر الخريجين ليبدؤوا العمل؟", y:"سيبدأ أكثرهم العمل خلال 6 أشهر من التخرج.", w:["34 هو عمر، وليس أشهراً.","47 نسبة مئوية."]},
  {q:"What percentage (%) of workers are younger than 34 years old?", o:["47%","34%","15%"], ar:"ما نسبة العاملين الأصغر من 34 سنة؟", y:"كُتب في الصفحة: حوالي 47%.", w:["34 هو العمر، وليس النسبة.","15 من رقم 15,000 وظيفة."]},
  {q:"The workforce refers to everyone who has a ___ or is looking for work.", o:["job","factory","future"], ar:"القوى العاملة هي كل من لديه وظيفة أو يبحث عن عمل.", y:"من يعمل فإن لديه job أي وظيفة.", w:["factory معناها مصنع.","future معناها مستقبل."]},
  {q:"Jobs can change because of new technology and what businesses ___.", o:["need","job","managers"], ar:"تتغير الوظائف بسبب التقنية الجديدة وما تحتاجه الشركات.", y:"بعد businesses نحتاج فعلاً: need أي تحتاج.", w:["job اسم معناه وظيفة، ونحن نحتاج فعلاً.","managers اسم معناه مديرون، ونحن نحتاج فعلاً."]},
  {q:"More people are working as doctors, engineers, and ___.", o:["managers","technology","factory"], ar:"يعمل المزيد من الناس أطباء ومهندسين ومديرين.", y:"القائمة كلها أسماء مهن بالجمع، فنختار managers.", w:["technology تقنية، وليست مهنة.","factory مصنع، وليس مهنة."]},
  {q:"There will be more jobs in ___, like artificial intelligence.", o:["technology","need","managers"], ar:"ستوجد وظائف أكثر في التقنية، مثل الذكاء الاصطناعي.", y:"الذكاء الاصطناعي نوع من التقنية: technology.", w:["need فعل معناه يحتاج.","managers معناها مديرون."]},
  {q:"People who work in a ___ may need to learn new skills.", o:["factory","technology","managers"], ar:"من يعمل في مصنع قد يحتاج إلى تعلم مهارات جديدة.", y:"قبل الفراغ a، ونحتاج مكان عمل واحداً: factory.", w:["technology لا تأتي قبلها a هنا.","managers جمع، ولا تأتي قبله a."]},
  {q:"Workers need to keep learning to be ready for the ___.", o:["future","factory","need"], ar:"يحتاج العاملون أن يستمروا في التعلم ليستعدوا للمستقبل.", y:"نستعد لما سيأتي، أي المستقبل: future.", w:["نتعلم لنستعد للمستقبل، لا للمصنع وحده.","need فعل، وبعد the نحتاج اسماً."]}
 ]},
 { k:"b", t:"تحدي مراجعة الوحدة", p:45, ex:"Unit Review: Play and answer", items:[
  {q:"What do you call someone who flies planes?", o:["a pilot","a driver","a waiter"], ar:"ماذا نسمّي من يقود الطائرات؟", y:"الطيار هو pilot.", w:["driver سائق سيارة أو حافلة.","waiter نادل في مطعم."]},
  {q:"What professions are going to be popular in 2040?", ar:"المسي المهن التي ستكون مشهورة في 2040.", pk:[["food engineer","food engineer مهندس طعام."],["robot therapist","robot therapist معالج روبوتات."],["software designer","software designer مصمم برامج."]], no:[["waiter","لم يذكرها المقال صفحة 42."],["bus driver","لم يذكرها المقال صفحة 42."],["singer","لم يذكرها المقال صفحة 42."]], y:"هذه المهن الثلاث ذكرها مقال صفحة 42."},
  {q:"Who works at an airport?", o:["a flight attendant","a fashion designer","an artist"], ar:"من يعمل في المطار؟", y:"مضيف الطيران يعمل في المطار داخل الطائرة.", w:["مصمم الأزياء يصمّم الملابس.","الرسام يعرض لوحاته في المعرض."]},
  {q:"What do you call someone who takes professional photos?", o:["a photographer","a journalist","an actor"], ar:"ماذا نسمّي من يلتقط صوراً احترافية؟", y:"photo صورة، والشخص photographer.", w:["الصحفي ينقل الأخبار.","الممثل يمثّل في الأفلام."]},
  {q:"Why is Harper’s sister sad?", o:["She doesn’t know what to study in college.","She lost her job.","She is ill."], ar:"لماذا أخت Harper حزينة؟", y:"قالت: لا أعرف ماذا سأدرس في الجامعة.", w:["ليس لديها وظيفة بعد.","لم تكن مريضة."]},
  {q:"A person who is taking a tour is a ___.", o:["tourist","novelist","cyclist"], ar:"الشخص الذي يقوم بجولة هو …", y:"tour → tourist أي سائح.", w:["novelist يكتب الروايات.","cyclist يركب الدراجة."]},
  {q:"How many people work at private companies in Saudi Arabia?", o:["more than 11 million","more than 15,000","more than 2040"], ar:"كم شخصاً يعمل في الشركات الخاصة في السعودية؟", y:"أكثر من 11 مليون شخص، كما في صفحة 44.", w:["هذا عدد وظائف الذكاء الاصطناعي الجديدة.","2040 سنة، وليس عدداً من الناس."]}
 ]},
 { k:"s", t:"دورك: تحدثي!", p:"37، 45", ex:"Think, play, and say", items:[
  {say:"What jobs do people in your community do?", ar:"ما المهن التي يعمل بها الناس في مجتمعك؟", start:"My neighbor is a …"},
  {say:"Think about what you want to be. Use “I’m going to”, “I may”, or “I might”.", ar:"ماذا تريدين أن تصبحي؟", start:"I’m going to be a …"},
  {say:"Write a very unlikely future plan for yourself.", ar:"قولي خطة احتمالها ضعيف جداً لك.", start:"I might …"},
  {say:"Say this sentence to check information: “Your mom is an engineer, isn’t she?”", ar:"قولي هذه الجملة لتتأكدي من معلومة.", start:"Your mom is an engineer, isn’t she?"},
  {say:"Say this sentence to confirm the information: “You’re new here, aren’t you?”", ar:"قولي هذه الجملة لتتأكدي من معلومة.", start:"You’re new here, aren’t you?"}
 ]},
 { k:"w", t:"اكتبي بنفسك: أنا بعد 15 سنة", p:43, ex:"Write about your plans for the future", mail:{ttl:"Me 15 Years from Now",top:[],hi:"",bye:"Lujain"}, items:[
  {wr:"100%", ar:"خطة أنتِ متأكدة منها. أضيفي السبب بعد because.", start:"I’m going to "},
  {wr:"50%", ar:"شيء ممكن، ربما يحدث.", start:"I may ", alt:["I may not "]},
  {wr:"30%", ar:"شيء احتماله قليل.", start:"I might ", alt:["I might not "]}
 ]}
 ]},

/* =============================== UNIT 4 =============================== */
{ id:4, en:"Glorious Food", ar:"مطبخ الشيف", sub:"طعام لذيذ", c:"#F2B705", d:"#8A5A00", l:"#FFF4CC", badge:"🧁", hero:"شيف المطبخ الذهبي",
 st:[
 { k:"v", t:"كلمات المطبخ", p:46, words:["bake","butter","cookies","countertop","fetch","flour","honey","ingredients","recipe","smell","snack","sugar","topping","yogurt"] },
 { k:"v", t:"انظري واكتشفي الكلمة", p:47, ex:"Look and write instructions", items:[
  {pic:"butter", q:"Melt the ___ in a pan.", o:["butter","recipe","countertop"], ar:"أذيبي الزبدة في مقلاة.", y:"melt معناها يذيب، والزبدة تذوب: butter."},
  {pic:"countertop", q:"Clean the ___.", o:["countertop","honey","cookies"], ar:"نظّفي سطح المطبخ.", y:"السطح الذي نجهّز عليه الطعام هو countertop."},
  {pic:"snack", q:"Make a ___.", o:["snack","countertop","smell"], ar:"حضّري وجبة خفيفة.", y:"الطعام القليل بين الوجبات هو snack."},
  {pic:"cookies", q:"Eat the ___.", o:["cookies","flour","recipe"], ar:"كلي الكوكيز.", y:"الصورة لكعك فيه قطع الشوكولاتة: cookies."},
  {pic:"yogurt", q:"Add some ___.", o:["yogurt","butter","countertop"], ar:"أضيفي بعض الزبادي.", y:"الأبيض الكريمي في الوعاء هو yogurt."},
  {pic:"fetch", q:"___ your ingredients.", o:["Fetch","Bake","Smell"], ar:"أحضري مكوناتك.", y:"Fetch معناها اذهبي وأحضري الشيء.", w:["Bake معناها اخبزي، والصورة لمن يُحضر الأشياء.","Smell معناها شمّي، والصورة لمن يُحضر الأشياء."]},
  {pic:"flour", q:"Add the ___.", o:["flour","honey","cookies"], ar:"أضيفي الطحين.", y:"الكيس فيه طحين نصنع منه العجين: flour."},
  {pic:"topping", q:"Put the ___ on the pancakes.", o:["topping","recipe","oven"], ar:"ضعي الإضافة فوق الفطائر.", y:"الشيء الذي نضعه فوق الطعام هو topping."},
  {pic:"honey", q:"Add some ___.", o:["honey","flour","butter"], ar:"أضيفي بعض العسل.", y:"العسل الذهبي الذي يصنعه النحل هو honey."},
  {pic:"bake", q:"___ the cookies in the oven.", o:["Bake","Fetch","Smell"], ar:"اخبزي الكوكيز في الفرن.", y:"نخبز في الفرن: Bake.", w:["Fetch معناها أحضري.","Smell معناها شمّي."]},
  {pic:"smell", q:"___ the cookies.", o:["Smell","Fetch","Bake"], ar:"شمّي رائحة الكوكيز.", y:"الأنف نشمّ به: Smell.", w:["Fetch معناها أحضري.","Bake معناها اخبزي."]},
  {pic:"ingredients", q:"Mix the ___.", o:["ingredients","smell","countertop"], ar:"اخلطي المكونات.", y:"الأشياء التي نصنع منها الطعام هي ingredients."},
  {pic:"sugar", q:"Add the ___.", o:["sugar","butter","yogurt"], ar:"أضيفي السكر.", y:"الأبيض الحلو في الوعاء هو sugar."},
  {pic:"recipe", q:"Read the ___.", o:["recipe","honey","smell"], ar:"اقرئي الوصفة.", y:"الورقة التي تشرح طريقة الطبخ هي recipe."}
 ]},
 { k:"v", t:"طبق المطبّق", p:47, ex:"Read and complete with words from Exercise 3", hint:"رتّبي الحروف. الحرف الأول هدية لك!", items:[
  {q:"You make the dough with f___, salt, …", sp:"flour", ar:"تصنعين العجينة بالطحين والملح …", y:"العجينة تُصنع من الطحين: flour."},
  {q:"… salt, and some s___.", sp:"sugar", ar:"… والملح، وبعض السكر.", y:"نضيف قليلاً من السكر: sugar."},
  {q:"You also need b___ and water.", sp:"butter", ar:"تحتاجين أيضاً إلى الزبدة مع الماء.", y:"كلمة تبدأ بحرف b من المكونات: butter أي زبدة."},
  {q:"… to help the i___ combine.", sp:"ingredients", ar:"… لتساعد المكونات على الامتزاج.", y:"combine معناها تمتزج، والذي يمتزج هو المكونات: ingredients."},
  {q:"Mutabbaq taste and s___ delicious.", sp:"smell", ar:"المطبّق طعمه ورائحته لذيذان.", y:"بعد الطعم (taste) تأتي الرائحة: smell."}
 ]},
 { k:"l", t:"القاعدة: النصيحة والتحذير", p:48, slides:[
  {h:"should للنصيحة", en:"should + verb", pic:"💡", tx:"معناها «من الأفضل أن، ينبغي أن». **نصيحة لطيفة** لفكرة جيدة.", ex:[["We *should turn* the oven on.","ينبغي أن نشغّل الفرن."]]},
  {h:"shouldn’t لا أنصحك", en:"should not = shouldn’t", pic:"👎", tx:"نصيحة بأن **لا نفعل** الشيء.", ex:[["You *shouldn’t use* too much sugar.","لا ينبغي أن تستخدمي سكراً كثيراً."]]},
  {h:"had better للتحذير", en:"had better + verb", pic:"⚠️", tx:"**تحذير أقوى** من should: افعليه وإلا حدثت مشكلة! نختصرها: You’d better", ex:[["We *had better check* the recipe again.","يجدر بنا أن نراجع الوصفة مرة أخرى."]]},
  {h:"أين نضع not؟", en:"had better not", pic:"📍", tx:"نضع not **بعد better**، ثم الفعل كما هو.", ex:[["You *had better not make* a mess!","إياكِ أن تُحدثي فوضى!"]]},
  {h:"كيف نسأل؟", en:"Should I …?", pic:"❓", tx:"نضع Should **في أول السؤال**.", ex:[["*Should* I use eggs in the mixture?","هل أستخدم البيض في الخليط؟"]]}
 ]},
 { k:"g", t:"نصيحة أم تحذير؟", p:48, ex:"Read and choose the correct option", items:[
  {ctx:[["1","You should get your ingredients ready first."],["2","You had better wash your hands before you begin."],["3","You should turn on the oven before making the cookies."],["4","You had better not leave them in the oven too long!"]], q:"The sentences give advice for the ___.", o:["present or future","past"], ar:"الجمل تقدّم نصيحة لـ …", y:"النصيحة لشيء نفعله الآن أو لاحقاً، لا لشيء انتهى.", w:["past هو الماضي، والذي انتهى لا ننصح بفعله."]},
  {ctx:[["1","You should get your ingredients ready first."],["3","You should turn on the oven before making the cookies."]], q:"Sentences 1 and 3 are similar to: ___", o:["“It’s a good idea to …”","“It’s a bad idea to …”"], ar:"الجملتان 1 مع 3 تشبهان:", y:"should نصيحة بشيء جيد: إنها فكرة جيدة أن …", w:["معناها «فكرة سيئة»، وهذا معنى shouldn’t."]},
  {ctx:[["2","You had better wash your hands before you begin."],["4","You had better not leave them in the oven too long!"]], q:"Sentences 2 and 4 are similar to: ___", o:["“It’s important to …”","“Don’t worry about …”"], ar:"الجملتان 2 مع 4 تشبهان:", y:"had better تحذير لشيء مهم جداً، مثل غسل اليدين.", w:["معناها «لا تقلقي بشأن»، والتحذير عكس ذلك."]}
 ]},
 { k:"g", t:"ركّبي الجملة", p:48, ex:"Read and write full sentences", items:[
  {clue:"Should / use / sugar / mixture?", pic:"#sugar", ord:["Should","I","use","sugar","in the mixture?"], ar:"هل أستخدم السكر في الخليط؟", y:"في السؤال تأتي Should أولاً، ثم I، ثم الفعل."},
  {clue:"We / better / add / more / water.", pic:"💧", ord:["We","had better","add","more water."], ar:"يجدر بنا أن نضيف المزيد من الماء.", y:"لا ننسى had قبل better، ثم الفعل كما هو: add."},
  {clue:"You / better / turn / oven / off / when / finish.", pic:"#oven", ord:["You","had better","turn","the oven off","when you finish."], ar:"يجدر بكِ أن تطفئي الفرن عندما تنتهين.", y:"had better ثم turn كما هو. turn off معناها أطفئي."},
  {clue:"You / should / not / mix / water / milk.", pic:"💧🥛", ord:["You","should not","mix","water","with milk."], ar:"لا ينبغي أن تخلطي الماء مع الحليب.", y:"should not معناها لا ينبغي، ثم الفعل كما هو: mix."},
  {clue:"We / better / not / forget / add / chocolate.", pic:"🍫", ord:["We","had better","not","forget","to add chocolate."], ar:"يجدر بنا ألّا ننسى إضافة الشوكولاتة.", y:"not تأتي بعد better مباشرة، ثم الفعل forget."},
  {clue:"Should / make / pancakes?", pic:"🥞", ord:["Should","we","make","pancakes?"], ar:"هل نصنع الفطائر؟", y:"سؤال، فتأتي Should أولاً، ثم الفاعل، ثم الفعل."}
 ]},
 { k:"g", t:"صنّفي: نصيحة أم تحذير؟", p:49, ex:"Circle the advice and underline the warnings", items:[
  {q:"Advice or warning?", ar:"should أو shouldn’t نصيحة، أما ’d better فتحذير.", bins:["💡 advice","⚠️ warning"], it:[["You should buy all your ingredients before you begin.",0,"فيها should، فهي نصيحة."],["You’d better wash your hands.",1,"فيها ’d better، فهي تحذير."],["You’d better not forget the sugar.",1,"فيها ’d better not، فهي تحذير من النسيان."],["You shouldn’t add too much, though.",0,"فيها shouldn’t، فهي نصيحة بعدم الفعل."],["You should bake the cake in the oven.",0,"فيها should، فهي نصيحة."],["You’d better watch the clock.",1,"فيها ’d better، فهي تحذير: راقبي الساعة!"]]}
 ]},
 { k:"r", t:"تجربة Layla", p:50, ex:"Story: read and scan", read:"افتحي كتابك صفحة 50، واقرئي قصة Layla.", items:[
  {q:"Choose a title.", o:["An Experiment in Cooking Class","Layla Bakes at Home","Layla’s Experiment Goes Wrong"], ar:"اختاري عنواناً للقصة.", y:"القصة عن تجربة في حصة الطبخ، ونجحت في النهاية.", w:["كانت Layla في المدرسة، لا في البيت.","معناه «تجربة Layla تفشل»، لكنها نجحت في النهاية!"]},
  {q:"Where is Layla?", o:["Layla is at school, in her cooking class.","Layla is at home.","Layla is at the store."], ar:"أين Layla؟", y:"وصلت إلى حصة الطبخ: cooking class.", w:["ليست في البيت.","ليست في المتجر."]},
  {q:"Who is Thelma?", o:["Layla’s friend","Layla’s teacher","Layla’s mom"], ar:"من هي Thelma؟", y:"كُتب في القصة: Layla’s friend, Thelma أي صديقتها.", w:["المعلمة شخص آخر، سألت عن الرائحة.","لم تُذكر الأم في القصة."]},
  {q:"What does Thelma not want Layla to use?", o:["broccoli","carrots","sugar"], ar:"ما الذي لا تريد Thelma أن تستخدمه Layla؟", y:"قالت لها: إياكِ أن تضعي البروكلي في الكوكيز!", w:["الجزر اقترحته المعلمة.","السكر عادي في الكوكيز."]},
  {q:"What is the first ingredient Layla tries in her cookies?", o:["garlic","onion","carrot"], ar:"ما أول مكوّن جرّبته Layla؟", y:"في البداية وضعت الثوم: garlic.", w:["onion هو البصل، وكان المحاولة الثانية.","carrot هو الجزر، وكان المحاولة الأخيرة."]},
  {q:"Why does the room smell bad?", o:["because Layla used garlic","because the oven is off","because of the carrots"], ar:"لماذا رائحة الغرفة سيئة؟", y:"الثوم في الكوكيز صنع رائحة فظيعة ملأت الفصل.", w:["الفرن ليس السبب.","الجزر صنع رائحة حلوة."]},
  {q:"What is the teacher’s advice?", o:["try carrots","try broccoli","go home"], ar:"ما نصيحة المعلمة؟", y:"قالت: You should try carrots، أي جرّبي الجزر.", w:["البروكلي حذّرت منه Thelma.","لم تطلب منها الذهاب."]},
  {q:"How much time does Layla have to make her carrot cookies?", o:["15 minutes","50 minutes","one hour"], ar:"كم بقي من الوقت لتصنع كوكيز الجزر؟", y:"نظرت إلى الساعة: بقي 15 دقيقة فقط!", w:["fifty هي 50، انتبهي للفرق بينها وبين fifteen.","لم يبقَ ساعة كاملة."]},
  {q:"What does Thelma think of Layla’s new cookies?", o:["She thinks Layla should sell them.","She doesn’t like them.","She thinks they smell bad."], ar:"ما رأي Thelma في الكوكيز الجديدة؟", y:"قالت: You should sell these! أي ينبغي أن تبيعيها، لأنها لذيذة.", w:["بالعكس، كان الكوكيز حول فمها!","الرائحة السيئة كانت من الثوم في البداية."]}
 ]},
 { k:"v", t:"كلمات الطبخ", p:52, words:["measure","taste","cut","smell","dough","roll","stir","pour","mix","enough"] },
 { k:"v", t:"جمل من المطبخ", p:52, ex:"Look and write possible sentences", items:[
  {clue:"stir + pour", pic:"🥄🍲🫗", ord:["Keep","stirring","while","I pour","the sauce."], ar:"استمري في التحريك بينما أصبّ الصلصة.", y:"while معناها بينما. نحرّك مع الصبّ في الوقت نفسه."},
  {clue:"smell / roll + dough / not enough", sug:1, pic:"#roll", ord:["Roll","enough dough","for everyone."], ar:"افردي عجينة تكفي الجميع.", y:"نبدأ الأمر بالفعل Roll. كلمة enough تأتي قبل الاسم dough."},
  {clue:"cut / smell", sug:1, pic:"🥕🔪👃", ord:["Cut","the carrots","and","smell","the food."], ar:"قطّعي الجزر وشمّي الطعام.", y:"الأمر يبدأ بالفعل مباشرة: Cut ثم smell."},
  {clue:"mix / measure", sug:1, pic:"🌀🥣⚖️", ord:["You mix","the dough","while","I measure","the fish."], ar:"اخلطي العجينة بينما أقيس وزن السمك.", y:"while معناها بينما، تربط بين عملين في الوقت نفسه."}
 ]},
 { k:"l", t:"القاعدة: إذا … فـ …", p:53, slides:[
  {h:"جملة If", en:"Zero Conditional", pic:"🔗", tx:"نستخدم If (إذا) لشيء **صحيح دائماً**: إذا حدث هذا، يحدث ذاك.", ex:[["*If* you want a sweet snack, you *add* sugar.","إذا أردتِ وجبة حلوة، فإنك تضيفين السكر."]]},
  {h:"المضارع في الجهتين", en:"If + present , present", pic:"⚖️", tx:"الفعل **مضارع بسيط** في الجزأين. لا نستخدم will هنا.", ex:[["If we *don’t have* sugar, we *use* honey.","إذا لم يكن لدينا سكر، نستخدم العسل."]]},
  {h:"أين الفاصلة؟", en:"If … , …", pic:"✂️", tx:"إذا بدأت الجملة بكلمة If نضع فاصلة في الوسط. وإذا جاءت If **في الوسط** فلا فاصلة.", ex:[["*If* we don’t have sugar*,* we use honey.","بدأنا بها: توجد فاصلة"],["We use honey *if* we don’t have sugar.","في الوسط: لا توجد فاصلة"]]}
 ]},
 { k:"g", t:"صح أم خطأ؟", p:53, ex:"Read and check ✔ or cross ✘", items:[
  {ctx:[["Sally","If it doesn’t taste great, I stir in more salt."],["Eva","We add more water if the sauce is too thick!"]], q:"The children are saying facts that are always true.", tf:1, ar:"الطفلتان تقولان حقائق صحيحة دائماً.", y:"صح، جمل If مع المضارع البسيط تعبّر عن حقائق دائمة."},
  {ctx:[["Sally","If it doesn’t taste great, I stir in more salt."]], q:"Sally says to always stir in salt.", tf:0, ar:"تقول Sally أن نضيف الملح دائماً.", y:"خطأ، تضيفه فقط إذا لم يكن الطعم جيداً: If it doesn’t taste great."},
  {ctx:[["Eva","We add more water if the sauce is too thick!"]], q:"Eva says to add water when the sauce is very thick.", tf:1, ar:"تقول Eva أن نضيف الماء عندما تكون الصلصة كثيفة جداً.", y:"صح، too thick معناها كثيفة جداً، والماء يخففها."},
  {ctx:[["Sally","If it doesn’t taste great, I stir in more salt."],["Eva","We add more water if the sauce is too thick!"]], q:"The children are only talking about this sauce on this day.", tf:0, ar:"الطفلتان تتحدثان عن هذه الصلصة في هذا اليوم فقط.", y:"خطأ، تتحدثان عن قاعدة تفعلانها كل مرة، لا اليوم فقط."}
 ]},
 { k:"g", t:"رتّبي جمل If", p:53, ex:"Order the words to make sentences", items:[
  {pic:"🍪❌🎂", ord:["If","you don’t","like","cookies,","bake a cake."], ar:"إذا كنتِ لا تحبين الكوكيز، فاخبزي كعكة.", y:"نبدأ بكلمة If، ثم الشرط، ثم الفاصلة، ثم النتيجة."},
  {pic:"🥫💧", ord:["If","you don’t have","enough sauce,","you add water."], ar:"إذا لم تكن لديك صلصة كافية، فإنك تضيفين الماء.", y:"الشرط: لا توجد صلصة كافية. النتيجة: نضيف الماء."},
  {pic:"#dough", ord:["If","the","dough is wet,","I","add more flour."], ar:"إذا كانت العجينة رطبة، أضيف المزيد من الطحين.", y:"الشرط: العجينة رطبة. النتيجة: أضيف الطحين لتتماسك."},
  {pic:"⚖️", ord:["If","you measure food,","you have enough."], ar:"إذا قستِ الطعام، فسيكون لديك ما يكفي.", y:"الشرط: نقيس الطعام. النتيجة: لدينا ما يكفي."},
  {pic:"#yogurt", ord:["Try yogurt with fruit","if you want","a sweet snack."], ar:"جرّبي الزبادي مع الفاكهة إذا أردتِ وجبة خفيفة حلوة.", y:"هنا if في الوسط بحرف صغير، لذلك لا نضع فاصلة."}
 ]},
 { k:"r", t:"الطعام والرياضة", p:54, ex:"Reading: Food and Sports", read:"افتحي كتابك صفحة 54، واقرئي المقال.", items:[
  {q:"What kind of text is it?", o:["It is an article found in a magazine.","It is an email.","It is a story."], ar:"ما نوع هذا النص؟", y:"نص فيه عنوان كبير ونصائح للقراء، فهو مقال في مجلة.", w:["البريد يبدأ بكلمة To ثم From.","لا توجد أحداث ولا شخصيات قصة."]},
  {q:"Who do you think it is written for?", o:["people in sports","pilots","babies"], ar:"لمن كُتب هذا المقال؟", y:"يتحدث عن طعام الرياضيين: people in sports.", w:["pilots طيارون، ولم يُذكروا.","babies أطفال رضّع، ولم يُذكروا."]},
  {q:"What is the main idea?", o:["People in sports should eat healthily.","People should not play sports.","Fruit is expensive."], ar:"ما الفكرة الرئيسة؟", y:"كل النصائح عن الأكل الصحي للرياضيين.", w:["بالعكس، المقال للرياضيين.","لم يتحدث عن الأسعار."]},
  {q:"water:", o:["You should drink lots of water.","You shouldn’t drink water."], ar:"عن الماء:", y:"الماء مفيد للجسم ويبقينا نشيطين.", w:["shouldn’t معناها لا ينبغي، والماء مفيد!"]},
  {q:"fruit:", o:["You should eat enough fruit and vegetables.","You shouldn’t eat fruit."], ar:"عن الفاكهة:", y:"النصيحة الثانية: كلي ما يكفي من الفاكهة والخضار.", w:["الفاكهة مفيدة، فلا نقول shouldn’t."]},
  {q:"skipping meals:", o:["You shouldn’t skip meals.","You should skip meals."], ar:"عن ترك الوجبات:", y:"skip معناها يترك. إذا لم تستطيعي أكل وجبة كاملة فحضّري وجبة خفيفة.", w:["ترك الوجبات غير صحي."]},
  {q:"7 p.m.:", o:["You’d better not eat after 7 p.m.","You’d better eat after 7 p.m."], ar:"عن الساعة السابعة مساءً:", y:"يقول المقال: الأكل بعد السابعة يجعلك لا تنامين جيداً.", w:["ينقصها not. المقال ينصح بعدم الأكل."]},
  {q:"Correct: “Eating sugar helps when your head hurts.”", o:["Drinking water helps when your head hurts.","Eating meat helps when your head hurts."], ar:"صحّحي الجملة: أكل السكر يساعد عندما يؤلمك رأسك.", y:"ذكر المقال أن الماء هو الذي يساعد، لا السكر.", w:["لم يقل المقال إن اللحم يساعد."]},
  {q:"Correct: “You don’t sleep well if you eat after 5 p.m.”", o:["You don’t sleep well if you eat after 7 p.m.","You don’t sleep well if you eat after 6 p.m."], ar:"صحّحي الجملة: لا تنامين جيداً إذا أكلتِ بعد الخامسة.", y:"الوقت في المقال هو 7 p.m. أي السابعة مساءً.", w:["السادسة لم تُذكر في المقال."]},
  {q:"Correct: “Meat smells bad if it is fresh.”", o:["Meat smells bad if it is old.","Meat smells bad if it is good."], ar:"صحّحي الجملة: رائحة اللحم سيئة إذا كان طازجاً.", y:"اللحم القديم (old) رائحته سيئة وقد يسبب المرض.", w:["اللحم الجيد رائحته ليست سيئة."]}
 ]},
 { k:"v", t:"smell ثم taste: اسم أم فعل؟", p:55, ex:"Find the words in the text", hint:"إذا سبقها the فهي اسم. وإذا سبقها الفاعل فهي فعل.", items:[
  {q:"Noun or Verb?", ar:"هل الكلمة بين النجمتين اسم أم فعل؟", bins:["N اسم","V فعل"], it:[["If you don’t like the *smell*, throw it away!",0,"قبلها the، فهي اسم: الرائحة."],["You shouldn’t eat meat that *smells* bad.",1,"آخرها s، وتصف ما يفعله اللحم، فهي فعل: تفوح رائحته."],["If you don’t like the *taste* of water …",0,"قبلها the، فهي اسم: الطعم."],["They *taste* better and are healthier!",1,"قبلها الفاعل They، فهي فعل: طعمها أفضل."]]}
 ]},
 { k:"r", t:"الغذاء المتوازن", p:56, ex:"Read and answer the questions", read:"افتحي كتابك صفحة 56، واقرئي عن الغذاء الصحي.", items:[
  {q:"What does a “balanced diet” mean?", o:["eating the right amount of everything","eating only salads","eating only meat"], ar:"ما معنى غذاء متوازن؟", y:"المتوازن أن نأكل القدر المناسب من كل شيء.", w:["قال النص: لا تأكلي السلطات فقط.","اللحم وحده لا يكفي."]},
  {q:"What are the three most important food types?", ar:"المسي أهم ثلاثة أنواع من الطعام.", pk:[["vegetables and fruit","الخضار والفاكهة، ينبغي أن تملأ أكثر الطبق."],["starches","النشويات، تعطينا الطاقة."],["proteins","البروتينات، تجعلنا أقوياء."]], no:[["fatty foods","الأطعمة الدهنية نأكل منها القليل فقط."],["dairy","الألبان مفيدة، لكن دون إكثار كما قال النص."]], y:"الخضار والفاكهة أولاً، ثم النشويات للطاقة، ثم البروتينات للقوة."},
  {q:"What is the food type we should only eat a small amount of?", o:["fatty foods","vegetables","proteins"], ar:"ما النوع الذي نأكل منه القليل فقط؟", y:"الأطعمة الدهنية من الطحين مع الزبدة والسكر: كمية قليلة فقط.", w:["الخضار نأكل منها كثيراً.","البروتين نأكل منه في كل وجبة."]},
  {q:"What kind of food is pasta?", o:["a starch","a protein","dairy"], ar:"ما نوع المعكرونة؟", y:"البطاطس، المعكرونة، الأرز كلها نشويات: starches.", w:["البروتين مثل السمك أو اللحم أو البيض.","dairy ألبان مثل الحليب أو الجبن."]},
  {q:"What protein can you eat if you don’t eat meat?", o:["beans or eggs","butter or sugar","rice or pasta"], ar:"أي بروتين نأكله إذا لم نأكل اللحم؟", y:"قال النص: كلي الفاصوليا أو البيض بدلاً منه.", w:["الزبدة مع السكر أطعمة دهنية.","الأرز مع المعكرونة نشويات."]},
  {q:"What should you only put a little bit of on bread?", o:["butter","vegetables","eggs"], ar:"ما الذي نضع القليل منه فقط على الخبز؟", y:"قال النص: لا تضعي زبدة كثيرة على الخبز.", w:["الخضار مفيدة ونكثر منها.","البيض بروتين مفيد."]}
 ]},
 { k:"b", t:"تحدي مراجعة الوحدة", p:57, ex:"Unit Review: Play and answer", items:[
  {q:"Name two senses we use with food.", ar:"المسي حاستين نستخدمهما مع الطعام.", pk:[["smell","smell الشم."],["taste","taste التذوق."]], no:[["recipe","recipe وصفة، وليست حاسة."],["flour","flour طحين، وليس حاسة."],["oven","oven فرن، وليس حاسة."]], y:"نشمّ الطعام بالأنف (smell) ونتذوقه باللسان (taste)."},
  {q:"Say four actions you do while cooking.", ar:"المسي أربعة أفعال نفعلها أثناء الطبخ.", pk:[["cut","cut يقطّع."],["mix","mix يخلط."],["stir","stir يحرّك."],["pour","pour يصبّ."]], no:[["honey","honey عسل، اسم وليس فعلاً."],["dough","dough عجينة، اسم وليس فعلاً."],["countertop","countertop سطح المطبخ، اسم وليس فعلاً."]], y:"الأفعال هي الحركات: نقطّع، نخلط، نحرّك، نصبّ."},
  {q:"Which ingredient did everyone love in Layla’s cookies?", o:["carrot","garlic","onion"], ar:"أي مكوّن أحبه الجميع في كوكيز Layla؟", y:"كوكيز الجزر (carrot) أعجبت الجميع.", w:["الثوم صنع رائحة فظيعة.","البصل لم ينجح أيضاً."]},
  {q:"Where in the kitchen can you prepare food and mix ingredients?", o:["on the countertop","in the fridge","in the recipe"], ar:"أين نجهّز الطعام ونخلط المكونات في المطبخ؟", y:"على سطح المطبخ: countertop.", w:["الثلاجة لحفظ الطعام بارداً.","الوصفة ورقة، وليست مكاناً."]},
  {q:"What are the three most important food groups?", ar:"المسي أهم ثلاث مجموعات غذائية.", pk:[["vegetables and fruit","الخضار والفاكهة."],["starches","النشويات للطاقة."],["proteins","البروتينات للقوة."]], no:[["fatty foods","الدهنيات نأكل منها القليل."],["sweet snacks","الحلويات نأكل منها القليل."]], y:"كما تعلمنا في صفحة 56."}
 ]},
 { k:"s", t:"دورك: تحدثي!", p:"47، 57", ex:"Discuss and tell your partner", items:[
  {say:"What is your favorite dish? How do you make it?", ar:"ما طبقك المفضل؟ كيف تصنعينه؟", start:"My favorite dish is …"},
  {say:"Mention three DON’Ts of a balanced diet.", ar:"اذكري ثلاثة أشياء لا ينبغي فعلها في الغذاء المتوازن.", start:"You shouldn’t …"},
  {say:"Mention three DOs of a balanced diet.", ar:"اذكري ثلاثة أشياء ينبغي فعلها في الغذاء المتوازن.", start:"You should …"},
  {say:"Tell your partner something they shouldn’t do when cooking.", ar:"قولي شيئاً لا ينبغي فعله أثناء الطبخ.", start:"You had better not …"},
  {say:"Tell your partner what foods to eat if they don’t eat meat.", ar:"ماذا يأكل من لا يأكل اللحم؟", start:"If you don’t eat meat, eat …"},
  {say:"Explain why breakfast is important.", ar:"اشرحي لماذا الفطور مهم.", start:"Breakfast is important because …"}
 ]},
 { k:"w", t:"اكتبي بنفسك: نصائح لرياضي", p:55, ex:"Write your article: Food Advice for a Local Sports Person", mail:{top:[],hi:"",bye:"Lujain"}, items:[
  {wr:"Advice for", ar:"لمن هذه النصائح؟ اكتبي اسم الرياضي أو الرياضية.", start:"Food Advice for ", np:1},
  {wr:"Dos", ar:"ماذا ينبغي أن يأكل أو يشرب؟ She للبنت، He للولد.", start:"She should ", alt:["He should "]},
  {wr:"Dos", ar:"تحذير مهم: ماذا يجدر به أن يفعل؟", start:"She had better ", alt:["He had better "]},
  {wr:"Don’ts", ar:"ماذا لا ينبغي أن يأكل؟", start:"She shouldn’t ", alt:["He shouldn’t "]},
  {wr:"Don’ts", ar:"تحذير: ما الذي يجدر به ألّا يفعله؟", start:"She had better not ", alt:["He had better not "]},
  {wr:"Don’t forget", ar:"ذكّريه بشيء مهم في النهاية.", start:"Don’t forget "}
 ]}
 ]}
];
