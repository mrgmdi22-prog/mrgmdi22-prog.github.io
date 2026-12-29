const LT=k=>TOPICS.find(t=>t.k==k);
// «تعلّم أكثر»: [الاسم، نمط المطابقة، بحث عربي، بحث إنجليزي]
const LX=[
['النظرية السلوكية','السلوكية(?! الثلاث)|بافلوف|سكنر|ثورندايك|الإشراط|المحاولة والخطأ|التعزيز السلبي|تعزيز سلبي|تشكيل السلوك','النظرية السلوكية بافلوف سكنر ثورندايك شرح','behaviorism learning theory Pavlov Skinner Thorndike'],
['النظرية المعرفية','النظرية المعرفية|المعرفية(?= [|:])|أوزوبل|معالجة عقلية','النظرية المعرفية في التعلم شرح','cognitivism learning theory explained'],
['النظرية البنائية','البنائية|بياجيه','النظرية البنائية بياجيه شرح','constructivism learning theory Piaget'],
['فيجوتسكي والسقالات','فيجوتسكي|السقالات|سقالات|منطقة النمو','السقالات التعليمية فيجوتسكي منطقة النمو القريبة','Vygotsky scaffolding zone of proximal development'],
['التعلم الاجتماعي: باندورا','باندورا|التعلم بالملاحظة|الاجتماعية(?= [|:])|النمذجة|نمذجة','نظرية التعلم الاجتماعي باندورا شرح','Bandura social learning theory explained'],
['الترابطية: سيمنز','الترابطية|الاتصالية|سيمنز','النظرية الاتصالية سيمنز التعلم','connectivism learning theory Siemens'],
['الجشطلت','الجشطلت','نظرية الجشطلت التعلم بالاستبصار شرح','Gestalt learning theory insight Kohler'],
['الحمل المعرفي: سويلر','الحمل المعرفي|العبء المعرفي|سويلر|الذاكرة العاملة','نظرية العبء المعرفي سويلر شرح','cognitive load theory Sweller explained'],
['التعلم الموقفي','التعلم الموقفي|ونجر','التعلم الموقفي نظرية','situated learning theory Lave Wenger'],
['النظرية الإنسانية','النظرية الإنسانية|الإنسانية(?= [|:])|روجرز','النظرية الإنسانية كارل روجرز التعلم','humanistic learning theory Carl Rogers'],
['هرم ماسلو','ماسلو','هرم ماسلو للحاجات شرح','Maslow hierarchy of needs explained'],
['هرزبرغ: العاملان','هرزبرغ','نظرية العاملين هيرزبرغ شرح','Herzberg two factor theory explained'],
['ماكغريغور: X، Y','ماكغريغور|نظرية [XY]','نظرية X ونظرية Y ماكجريجور','McGregor theory X and theory Y'],
['تعليم الكبار: نولز','نولز|تعليم الكبار|أندراغوجيا|الأندراغوجيا|المتدربون الكبار','مبادئ نولز تعليم الكبار الأندراغوجيا','Knowles andragogy six assumptions adult learning'],
['الهيوتاغوجيا','هيوتاغوجيا','الهيوتاغوجيا التعلم الموجه ذاتيا','heutagogy self-determined learning'],
['دورة كولب','كولب','دورة كولب التعلم التجريبي شرح','Kolb experiential learning cycle explained'],
['هني ومومفورد','مومفورد','أنماط التعلم هوني ومومفورد','Honey and Mumford learning styles'],
['أنماط التعلم VARK','VARK|أنماط التعلم','أنماط التعلم فارك VARK','VARK learning styles evidence myth'],
['الذكاءات المتعددة: جاردنر','جاردنر|الذكاءات المتعددة','نظرية الذكاءات المتعددة جاردنر','Gardner multiple intelligences explained'],
['نموذج ADDIE','ADDIE','نموذج ADDIE التصميم التعليمي شرح','ADDIE model instructional design explained'],
['نموذج SAM','\\bSAM\\b','نموذج التقريب المتتابع SAM تصميم تعليمي','SAM successive approximation model instructional design'],
['نموذج 4MAT','4MAT|مكارثي','نموذج الفورمات 4MAT مكارثي','4MAT model McCarthy why what how what if'],
['أحداث جانييه التسعة','جانييه','أحداث جانييه التسعة للتعليم','Gagne nine events of instruction'],
['مبادئ ميريل','ميريل','مبادئ ميريل للتدريس','Merrill first principles of instruction'],
['التعلم التحويلي: ميزيرو','ميزيرو|التعلم التحويلي','نظرية التعلم التحويلي ميزيرو','Mezirow transformative learning theory'],
['نموذج ديك وكاري','ديك وكاري','نموذج ديك وكاري التصميم التعليمي','Dick and Carey model instructional design'],
['نموذج ASSURE','ASSURE','نموذج أشور ASSURE التصميم التعليمي','ASSURE model instructional design'],
['نموذج كيمب','كيمب','نموذج كيمب التصميم التعليمي','Kemp instructional design model'],
['التصميم العكسي','التصميم العكسي|ويغنز','التصميم العكسي للتعليم','backward design Wiggins McTighe'],
['التصميم الشامل للتعلم','التصميم الشامل','التصميم الشامل للتعلم UDL','universal design for learning UDL explained'],
['التمايز','التمايز|المتمايز|متمايز','التعليم المتمايز شرح تطبيقي','differentiated instruction Tomlinson content process product'],
['التدريب الموزع','الموزع|موزع|المراجعة المتباعدة','التعلم الموزع والمتباعد التكرار المتباعد','spaced practice vs massed practice'],
['انتقال أثر التدريب','انتقال (?:إيجابي|سلبي|الأثر|أثر)|الانتقال السلبي|نقل أثر|نقل الأثر','نقل أثر التدريب إلى العمل','transfer of training to the workplace'],
['الفصل المقلوب','المقلوب|مقلوب','الفصل المقلوب شرح','flipped classroom explained'],
['التدريب المدمج','المدمج|مدمج','التعليم المدمج شرح','blended learning explained'],
['المتزامن وغير المتزامن','متزامن|المتزامن','التعليم المتزامن وغير المتزامن الفرق','synchronous vs asynchronous learning'],
['التدريب على رأس العمل','على رأس العمل|في موقع العمل','التدريب على رأس العمل','on the job training four step method'],
['العصف الذهني','العصف الذهني|عصف ذهني','استراتيجية العصف الذهني','brainstorming technique facilitation'],
['دراسة الحالة','دراسة الحالة|دراسة حالة','استراتيجية دراسة الحالة في التدريب','case study teaching method'],
['لعب الأدوار','لعب الأدوار|لعب أدوار','استراتيجية لعب الأدوار','role play training technique'],
['المحاكاة','المحاكاة(?! \\d)|محاكاة','المحاكاة في التدريب','simulation based training'],
['البيان العملي','البيان العملي|بيان عملي','استراتيجية البيان العملي','demonstration method of teaching'],
['التعلم بالمشروع','بالمشروع|القائم على المشروع|المشروع(?= [|:])','التعلم القائم على المشاريع','project based learning explained'],
['التعلم القائم على المشكلات','على المشكلات|على المشكلة','التعلم القائم على المشكلات','problem based learning explained'],
['التعلم التعاوني وجيكسو','جيكسو|التعاوني|تعاوني','التعلم التعاوني استراتيجية جيكسو','jigsaw cooperative learning strategy'],
['نموذج فراير','فراير','نموذج فراير استراتيجية','Frayer model strategy'],
['استراتيجية KWL','KWL','استراتيجية KWL جدول التعلم','KWL chart strategy'],
['التعلم بالاكتشاف','بالاكتشاف|الاكتشاف','التعلم بالاكتشاف برونر','discovery learning Bruner'],
['تريز TRIZ','TRIZ|تريز','نظرية تريز TRIZ للحل الإبداعي للمشكلات','TRIZ 40 inventive principles'],
['فكّر، زاوج، شارك','زاوج','استراتيجية فكر زاوج شارك','think pair share strategy'],
['الكوتشينج والتوجيه المهني','كوتش|الكوتشينج|منتور|التوجيه المهني|الموجّه','الفرق بين الكوتشينج والمنتورينج','coaching vs mentoring difference'],
['التعلم بالظل والتناوب','بالظل|الظل|التناوب الوظيفي|التناوب|التلمذة','التدوير الوظيفي وملازمة الموظف job shadowing','job shadowing vs job rotation vs apprenticeship'],
['التلعيب','التلعيب|تلعيب','التلعيب في التعليم','gamification vs game based learning'],
['التعلم المصغّر','المصغّر|المصغر','التعلم المصغر microlearning','microlearning explained'],
['أنواع التقويم','تشخيصي|التشخيصي|تكويني|التكويني|ختامي|الختامي|تتبعي|القبلي','أنواع التقويم التشخيصي والتكويني والختامي','diagnostic formative summative assessment'],
['قائمة التحقق وسلم التقدير','قائمة التحقق|قائمة تحقق|سلم التقدير|سلم تقدير|Rubric','الفرق بين قائمة الشطب وسلم التقدير','checklist vs rating scale vs rubric'],
['ملف الإنجاز','ملف الإنجاز|ملف إنجاز','ملف الإنجاز التقويم','portfolio assessment explained'],
['بطاقة الخروج','بطاقة الخروج|بطاقة خروج','استراتيجية بطاقة الخروج','exit ticket formative assessment'],
['الصدق والثبات','الثبات|الصدق|ثابتة|صادقة','الصدق والثبات في الاختبارات شرح','validity and reliability in assessment'],
['تقييم 360','\\b360\\b','تقييم 360 درجة','360 degree feedback explained'],
['الاستبانة والمقابلة','الاستبانة|استبانة','تصميم الاستبيان أدوات جمع البيانات','questionnaire interview observation data collection'],
['تحليل الاحتياج التدريبي','الاحتياج|احتياج','تحليل الاحتياجات التدريبية خطوات','training needs analysis explained'],
['تصنيف بلوم','بلوم','تصنيف بلوم المعدل للأهداف','Bloom revised taxonomy explained'],
['الأهداف: SMART، ABCD','SMART|ABCD|أجزاء الهدف|صياغة الهدف|الهدف التدريبي','صياغة الأهداف التدريبية SMART ABCD','ABCD learning objectives SMART goals'],
['الحقيبة التدريبية','الحقيبة|حقيبة','تصميم الحقيبة التدريبية','training package design trainer guide'],
['كيركباتريك','كيركباتريك','نموذج كيركباتريك لتقييم التدريب','Kirkpatrick four levels of training evaluation'],
['العائد على الاستثمار: فيليبس','فيليبس|العائد على|ROI','العائد على الاستثمار في التدريب فيليبس','Phillips ROI model training evaluation'],
['نماذج كيرو، هامبلين، باركر','CIRO|كيرو|هامبلين|باركر','نماذج تقييم التدريب كيرو هامبلين باركر','CIRO model training evaluation'],
['التغذية الراجعة: SBI','SBI|التغذية الراجعة|تغذية راجعة','التغذية الراجعة الفعالة نموذج SBI','SBI feedback model situation behavior impact'],
['المتوسط والوسيط','الوسيط|المنوال|قيم متطرفة|القيم المتطرفة','المتوسط والوسيط والمنوال شرح','mean median mode outliers explained'],
['دورة ديمنج PDCA','PDCA|ديمنج','دورة ديمنج PDCA','PDCA cycle Deming explained'],
['ضمان الجودة وضبطها','ضمان الجودة|ضبط الجودة|الضمان وقائي','الفرق بين ضمان الجودة وضبط الجودة','quality assurance vs quality control'],
['رؤية 2030','رؤية (?:المملكة )?2030|رؤية السعودية','رؤية السعودية 2030 برنامج تنمية القدرات البشرية','Saudi Vision 2030 human capability development program'],
['الأمانة العلمية والاقتباس','الأمانة العلمية|الاقتباس|الانتحال|الملكية الفكرية','الأمانة العلمية والانتحال وحقوق الملكية الفكرية','academic integrity plagiarism copyright explained'],
['تضارب المصالح','تضارب المصالح|تضارب مصالح','تضارب المصالح في العمل','conflict of interest workplace explained'],
['التأمل: شون','شون|التأمل أثناء|التأمل بعد','الممارسة التأملية شون','Schon reflection in action on action'],
['دورة جيبس','جيبس','دورة جيبس للتأمل','Gibbs reflective cycle explained'],
['البحث الإجرائي','البحث الإجرائي|بحث إجرائي','البحث الإجرائي خطوات','action research steps explained'],
['مجتمعات التعلم المهنية','مجتمعات التعلم|مجتمع التعلم|مجتمع تعلم','مجتمعات التعلم المهنية','professional learning communities explained'],
['الذكاء العاطفي: جولمان','الذكاء العاطفي|جولمان','الذكاء العاطفي جولمان','Goleman emotional intelligence explained'],
['مراحل تاكمان','تاكمان','مراحل بناء الفريق تاكمان','Tuckman stages of group development'],
['إدارة الخلاف: توماس كيلمان','كيلمان|إدارة الخلاف|أساليب الخلاف','أساليب إدارة الصراع توماس كيلمان','Thomas Kilmann conflict styles'],
['الاستماع النشط والتواصل','الاستماع النشط|التواصل غير اللفظي|لغة جسده|لغة الجسد','الاستماع الفعال والتواصل غير اللفظي','active listening nonverbal communication'],
['القبعات الست','القبعات|القبعة','القبعات الست دي بونو','six thinking hats de Bono'],
['تحليل SWOT','SWOT','تحليل سوات SWOT','SWOT analysis explained'],
['تحليل PESTEL','PESTEL','تحليل بيستل PESTEL','PESTEL analysis explained'],
['التخطيط بالسيناريوهات','السيناريوهات','التخطيط بالسيناريوهات استشراف المستقبل','scenario planning foresight explained'],
['عظمة السمكة: إيشيكاوا','عظمة السمكة|إيشيكاوا','مخطط عظمة السمكة ايشيكاوا','fishbone diagram Ishikawa explained'],
['خمس لماذا','لماذا الخمس|خمس لماذا|الخمسة لماذا','تحليل السبب الجذري خمسة لماذا','5 whys root cause analysis'],
['سكامبر','سكامبر|SCAMPER','استراتيجية سكامبر','SCAMPER technique creativity'],
['سكورم وإدارة التدريب','سكورم|SCORM|\\bLMS\\b|نظام إدارة','نظام إدارة التعلم LMS وسكورم','LMS and SCORM explained'],
['أداة Audacity','Audacity','شرح برنامج أوداسيتي','Audacity tutorial beginners'],
['أداة Power BI','Power BI','شرح Power BI للمبتدئين','Power BI tutorial beginners'],
['أداة Canva','Canva|كانفا','شرح كانفا للمبتدئين','Canva tutorial beginners'],
['أداة Kahoot','Kahoot|كاهوت','شرح كاهوت','Kahoot tutorial teachers'],
['أداة Mentimeter','Mentimeter|منتيميتر','شرح Mentimeter منتيميتر','Mentimeter tutorial'],
['أداة Padlet','Padlet|بادلت','شرح بادلت Padlet','Padlet tutorial teachers'],
['Moodle، Blackboard','Moodle|Blackboard','شرح مودل Moodle للمدرب','Moodle tutorial for teachers'],
['Zoom، Teams','Zoom|Teams','شرح زوم وتيمز للتدريب','Zoom breakout rooms tutorial Microsoft Teams'],
['PowerPoint، Prezi','PowerPoint|Prezi','شرح بوربوينت تصميم عرض تدريبي','PowerPoint presentation design tutorial Prezi'],
['Gamma','Gamma','شرح موقع Gamma للعروض بالذكاء الاصطناعي','Gamma AI presentation tutorial'],
['تحرير الفيديو: CapCut، Camtasia','Premiere|Camtasia|CapCut','شرح برنامج كاب كات Camtasia مونتاج','CapCut Camtasia tutorial beginners'],
['أداة Loom','Loom','شرح برنامج Loom تسجيل الشاشة','Loom screen recording tutorial'],
['أداة Miro','Miro','شرح Miro السبورة التفاعلية','Miro online whiteboard tutorial'],
['أداة Slido','Slido','شرح Slido التصويت التفاعلي','Slido tutorial'],
['أداة Quizizz','Quizizz','شرح كويزز Quizizz','Quizizz tutorial teachers'],
['نماذج Google','Google Forms|Forms','شرح نماذج جوجل Google Forms','Google Forms tutorial'],
['Excel لتحليل البيانات','Excel','شرح اكسل تحليل البيانات للمبتدئين','Excel data analysis beginners'],
['برنامج SPSS','SPSS','شرح SPSS للمبتدئين','SPSS tutorial beginners'],
['أداة Turnitin','Turnitin','شرح Turnitin كشف الانتحال','Turnitin similarity report explained'],
['إدارة المهام: Trello، Asana','Trello|Asana','شرح تريلو Trello','Trello tutorial beginners'],
['Notion، OneNote','Notion|OneNote','شرح نوشن Notion للمبتدئين','Notion tutorial beginners'],
['المواءمة البنائية','المواءمة البنائية','المواءمة البنائية نواتج التعلم والتقويم','constructive alignment Biggs explained'],
['الذكاء السائل والمتبلور','الذكاء السائل|المتبلور','الذكاء السائل والذكاء المتبلور','fluid vs crystallized intelligence'],
['الإثراء والتسريع للموهوبين','الإثراء|التسريع','الإثراء والتسريع للموهوبين','gifted enrichment vs acceleration'],
['تقويم المصادر والبحث','الباحث العلمي|تقويم المصدر|المصدر الأصلي|مصدرها الأصلي','البحث في الباحث العلمي من جوجل وتقييم المصادر','CRAAP test evaluating sources Google Scholar'],
['التصيد والأمان الرقمي','التصيد|تصيد|كلمة المرور|كلمة مرور|التحقق بخطوتين|الأمان الرقمي','التصيد الإلكتروني والتحقق بخطوتين','phishing two factor authentication explained'],
['الذكاء الاصطناعي في التدريب','الذكاء الاصطناعي','الذكاء الاصطناعي في التعليم والتدريب','AI in training and education hallucinations prompts']
].map(x=>[x[0],new RegExp(x[1]),x[2],x[3]]);
const plain=h=>h.replace(/<\/t[dh]>/g,' | ').replace(/<[^>]+>/g,' ').replace(/[\u064B-\u0650\u0652]/g,'').replace(/\s+/g,' ');
const lxFind=(parts,max)=>{const r=[];for(const p of parts){const t=plain(p);LX.map(x=>[t.search(x[1]),x]).filter(y=>y[0]>=0).sort((a,b)=>a[0]-b[0]).forEach(y=>{if(!r.includes(y[1]))r.push(y[1])})}return r.slice(0,max||99)};
// مقاطع يوتيوب مباشرة: [بالعربية، بالإنجليزية]
const DV={"النظرية السلوكية":["_UdqB5X5ctM","SC3uP13Nwqk"],"النظرية المعرفية":["bT9ePTFR-J8","fVSdhJjYuqM"],"النظرية البنائية":["0iA7KoYVF_o","SC3uP13Nwqk"],"فيجوتسكي والسقالات":["SBNYekgbKAY","sYF5HefF6wA"],"التعلم الاجتماعي: باندورا":["APwwPmClHC4",0],"الترابطية: سيمنز":["JI9Dcc4IgDQ","EwX6mwOKpMM"],"الجشطلت":["52AWO67cnlg",0],"الحمل المعرفي: سويلر":["rilr4Mi2QBs",0],"التعلم الموقفي":[0,"j9b2IuBwzsU"],"هرم ماسلو":["EHV1QkiSaC8","Npcod1wVdlc"],"هرزبرغ: العاملان":["uLgI1rR5Q_s","f_qyDfZYfXQ"],"ماكغريغور: X، Y":["MSYep-azb9k","lwz9XdIpd40"],"تعليم الكبار: نولز":["cwuFKpmTkKM","0Z02Wu0QAqo"],"دورة كولب":["GI3ByXHKvGA","rycjUldMl3k"],"هني ومومفورد":[0,"5Cf-1zx58CU"],"أنماط التعلم VARK":["fERwWGjzdVE","nisazOMHunM"],"الذكاءات المتعددة: جاردنر":["UYmCjK7VFp8",0],"نموذج ADDIE":["VvOdi6k53fs","S3UYrYiTZkA"],"نموذج SAM":["LlAgXVOQ6Ng","zMq_cysOqbY"],"نموذج 4MAT":["AVrovIXAgek",0],"أحداث جانييه التسعة":["G8VEe6DBknk","cBdfqugeDgM"],"مبادئ ميريل":["0rEUoHeFHTs","GtNhEzOp7Qg"],"التعلم التحويلي: ميزيرو":["bpXfIrOkGeY",0],"نموذج ديك وكاري":[0,"hzAMRPhdluc"],"نموذج ASSURE":["KVX70d9K7-8","HehF7UlmPew"],"التصميم العكسي":["_f9TwGZQ0aM","dLKq_rCuSkw"],"الفصل المقلوب":["BeCX11ypa9Y",0],"التعلم التعاوني وجيكسو":["XLsx-r5hxHg","euhtXUgBEts"],"أنواع التقويم":["Pe1KwG13UDM",0],"الصدق والثبات":["_aCtQTZdbVU","MrLLdeuEDfU"],"تصنيف بلوم":["o3Rm98zl_ys",0],"كيركباتريك":["CAob6BSxvUM","1Y92MpKXqiY"],"العائد على الاستثمار: فيليبس":["CKPrlFY2eI0","4VYXI0LPitc"],"التغذية الراجعة: SBI":["_kkDM2BdygE","RgJ7o971i40"],"دورة ديمنج PDCA":["cehx20Ku9C0","FGnVxC2bziA"],"دورة جيبس":[0,"u9O54ln3RK8"],"البحث الإجرائي":["tAkMiU4n-hg","u755itz4eDo"],"الذكاء العاطفي: جولمان":["Iblw_hwdemY",0],"مراحل تاكمان":["FLw2g6c6MqY","V8qaN0XKHCQ"],"القبعات الست":["G8KoM0grTQA","5vuUbhgDziI"],"تحليل SWOT":["BjGPqhgw9Yk","5lodnJADchM"],"تحليل PESTEL":["v1ibmzbdMqg","5lodnJADchM"],"عظمة السمكة: إيشيكاوا":["F12Wmk81ZM8","JbRx5pw-efg"],"العصف الذهني":["clACaAGjtYM",0],"لعب الأدوار":["MzO_xJcIFCs","ztCYENO1ydA"],"دراسة الحالة":[0,"k8ur95zvOOw"],"المحاكاة":[0,"6l_g-hkvBNg"],"البيان العملي":["5jZjXo0J0og","X1c9ZZJ762c"],"التعلم بالمشروع":["0qwdoPZ85RA","qJHRgF6m5bs"],"التعلم القائم على المشكلات":["cJF3Z3uPOHg","6m2SAsrjodI"],"استراتيجية KWL":["FpZNtWdjIdo","_4sjZUcuumI"],"فكّر، زاوج، شارك":["2A1qZWcamTo","nRhct7-i36g"],"نموذج فراير":["yEwZ920zBys","AdjN09VouaU"],"الكوتشينج والتوجيه المهني":["OazbCRjAb3E","B697-GqEy5Y"],"التلعيب":["nBYk7SNIkY8","MO84xx4kous"],"التعلم المصغّر":["qZmBoMDagME","KlbsuPAibfY"],"التدريب المدمج":["98MIXFe_ntM","Y9sj-G3KDzs"],"المتزامن وغير المتزامن":["AqA-rvlxluc","9yl1ePWEncQ"],"تحليل الاحتياج التدريبي":["VnZr1Qwa1oU","0YhxeWhyjaU"],"الأهداف: SMART، ABCD":["9cpQamlRYpE","2uu82eb2bhs"],"أداة Canva":["KG6lhzPezNA",0],"أداة Kahoot":["U9rupi1Kn5c","2HhI-49Akbc"],"أداة Mentimeter":["_Yiz_v3dMfQ","4W1uisrKISE"],"قائمة التحقق وسلم التقدير":["TJ2YPp5laQg","Wnk8UC2u4QA"],"ملف الإنجاز":[0,"Zcd_xWcJGjY"],"بطاقة الخروج":["3d6ZmIOBqFo","-LlQtdBh-DM"],"تقييم 360":["tbpNCbRnF7E","F4kcj7pfBxc"],"الاستبانة والمقابلة":["GQyAdnYlry4","upwN-psR6UY"],"انتقال أثر التدريب":["OOZLhTBpHYE","40s4ZJalIO4"],"التدريب الموزع":["8jJa6IiIo4o","fccYNCrv8ao"],"التعلم بالاكتشاف":["p2w1zH_o85E","ZA1z6qSO_cw"],"تريز TRIZ":["ZI7t8ttqSBw","_uoQ3lUH76Y"],"التمايز":["zEZbfmxvkOM","Yo7WvXjFHSA"],"التصميم الشامل للتعلم":["uGAuD3nndSk","hwPuJ4l_ukE"],"الهيوتاغوجيا":[0,"1Ysim8-Gb7Y"],"النظرية الإنسانية":[0,"uMGRWVXyrqg"],"نموذج كيمب":[0,"_VxOg5q1awo"],"نماذج كيرو، هامبلين، باركر":[0,"uou6Qz6cKdw"],"التأمل: شون":[0,"qIb_L1Wudro"],"إدارة الخلاف: توماس كيلمان":["E82TvkFZks8","2AvgpksBey0"],"الاستماع النشط والتواصل":["VWVkMtEWNCk","0M7RmDD_C4U"],"سكامبر":["XpSPBTptcIY","u4hKqgEeWRg"],"خمس لماذا":["a7s0oEVJivE","t7FcK8jV2yA"],"ضمان الجودة وضبطها":["lCKL3-YD7Fs","CpZhMWeo9F0"],"المتوسط والوسيط":["UuvTj3_Gr0E","nj2u4UbPvgE"],"الحقيبة التدريبية":["xNEaeaRGOzQ",0],"التدريب على رأس العمل":[0,"OkJ6vIGYt6A"],"التعلم بالظل والتناوب":["XeR1ndESo1Y","GL6byt_2lo4"],"رؤية 2030":["SbPg3rWFmcw",0],"الأمانة العلمية والاقتباس":["zRKledtjQFg",0],"تضارب المصالح":[0,"6x99iz_W8TU"],"مجتمعات التعلم المهنية":["xh7elsIxQdk","A3uWriUexSg"],"التصيد والأمان الرقمي":["iIOpO7c3nsg","iaoPPzBCq1o"],"الذكاء الاصطناعي في التدريب":["cg61CN62Dfg",0],"التخطيط بالسيناريوهات":["s-RPxnmfRjo","ukr9ItEQX2Y"],"المواءمة البنائية":[0,"ayfgJF0Oj-Y"],"الذكاء السائل والمتبلور":["B588CZcFsCA","VJVA19DQXGA"],"الإثراء والتسريع للموهوبين":["k_GqwI0ThQM","QuHmtIXBUf8"],"سكورم وإدارة التدريب":["uvYn9yzZWv8","UkwlnWh7ZFI"],"أداة Padlet":["lFysv4ucFHw","dC69Sr-OQik"],"Moodle، Blackboard":[0,"hl74T-31tKI"],"أداة Power BI":["GjCP7kfnXSs","NNSHu0rkew8"],"Zoom، Teams":["QO01LPqj87E","9Q__4O44yj0"],"أداة Turnitin":["Ei3DEzwHoh8",0],"أداة Audacity":["m9HvEKwV9M8","C_mHOHv28Ic"],"PowerPoint، Prezi":["rMY4oVq09Yg",0],"Gamma":["hoO1JcyTsjo",0],"تحرير الفيديو: CapCut، Camtasia":["pJGg658csOQ","j5_471mO14c"],"أداة Loom":["R2J8NHR_TIQ","4xB3cYDoUH8"],"أداة Miro":["_QQ2Fav4onA","kRdtn8G4tII"],"أداة Slido":["N9vQpFfIQ6E","1IVUNFjs5oY"],"أداة Quizizz":["xL1akOEPgUg","2N78uLqb5XI"],"نماذج Google":["PG3m2XrM3Dg",0],"Excel لتحليل البيانات":["lpTnqAufoFU",0],"برنامج SPSS":["l7EG5W8zoq8","6GrpxQbWNcw"],"إدارة المهام: Trello، Asana":["soV7mpFp3CE","geRKHFzTxNY"],"Notion، OneNote":["wrDisSKClvs","hbxQw4LQwws"],"تقويم المصادر والبحث":[0,"y1rVjgh-mjw"]};
const lxRow=x=>{const v=DV[x[0]]||x[4]||[],a=(u,l,c)=>`<a${c?' class="yt"':''} href="${u}" target="_blank" rel="noopener">${l}</a>`,
 y=(id,q,n)=>id?a('https://www.youtube.com/watch?v='+id,'▶ فيديو '+n,1):a('https://www.youtube.com/results?search_query='+encodeURIComponent(q),'ابحث: '+n),
 g=(q,n,h)=>a('https://www.google.com/search?hl='+h+'&q='+encodeURIComponent(q),'مواقع '+n);
 return`<div class="lx"><b>${x[0]}</b><div>${y(v[0],x[2],'بالعربية')}${y(v[1],x[3],'بالإنجليزية')}${g(x[2],'عربية','ar')}${g(x[3],'إنجليزية','en')}</div></div>`};
const lxN=x=>(DV[x[0]]||x[4]||[]).filter(Boolean).length;
const lxBox=(L,o)=>L.length?`<details class="vid lxb" ${o?'open':''}><summary>تعلّم أكثر: يوتيوب ومواقع</summary>${[...L].sort((a,b)=>!!lxN(b)-!!lxN(a)).map(lxRow).join('')}<p class="note">الزر الأخضر يفتح مقطعاً محدداً، اخترناه من عنوانه ووصفه ولم نشاهده. والأزرار الأخرى تفتح نتائج بحث. إذا خالف المقطع الدرس، فارجع إلى مصادر الدرس.</p></details>`:'';
const TV={th:['-lsKyHJ1aCc','SC3uP13Nwqk'],xp:['fERwWGjzdVE',0],gl:['ljH_z-gl6-o',0]};
const TEN={th:'learning theories explained',ad:'adult learning theory',md:'instructional design models',pr:'principles of training and learning',ag:'stages of adult development learning disabilities training',xp:'prior knowledge individual differences learning',pt:'types of training delivery',st:'training methods',sx:'training strategies compared',cr:'how to choose training methods',mt:'training methods explained',et:'types of assessment',tl:'assessment tools reliability validity',nd:'training needs analysis',gl:'writing learning objectives',ds:'training program design',en:'training room setup inclusive learning environment',vs:'effective presentation slides training aids',cl:'handling difficult participants in training',tr:'facilitation skills for trainers',kp:'training evaluation models',fb:'giving effective feedback',dt:'training evaluation report data',eth:'trainer code of ethics professionalism',ql:'quality in training',cz:'Saudi Vision 2030 human capability',ig:'integrity at work academic honesty',rf:'reflective practice professional development plan',rs:'action research professional learning communities',cm:'communication skills for trainers answering questions',em:'emotional intelligence self regulation',tm:'teamwork conflict management',tk:'critical thinking problem solving tools',dg:'digital tools for trainers',sf:'cybersecurity basics AI ethics'};
const TAR={th:'نظريات التعلم شرح',ad:'تعليم الكبار شرح',md:'نماذج التصميم التعليمي',pr:'مبادئ التدريب الفعال',ag:'خصائص المتدربين حسب المرحلة العمرية',xp:'الفروق الفردية في التدريب',pt:'أنماط التدريب الحضوري والإلكتروني والمدمج',st:'استراتيجيات التدريب الحديثة',sx:'الفرق بين أساليب التدريب',cr:'اختيار أسلوب التدريب المناسب',mt:'طرائق التدريب وأساليبه',et:'أنواع التقويم التربوي',tl:'أدوات التقويم في التدريب',nd:'تحديد الاحتياجات التدريبية',gl:'صياغة الأهداف التدريبية',ds:'تصميم البرامج التدريبية',en:'تهيئة قاعة التدريب وبيئة التدريب',vs:'تصميم العروض التقديمية والوسائل التدريبية',cl:'التعامل مع أنماط المتدربين الصعبة',tr:'مهارات التيسير للمدرب',kp:'نماذج تقييم التدريب',fb:'مهارات تقديم التغذية الراجعة',dt:'كتابة تقرير البرنامج التدريبي وتحليل الاستبيان',eth:'أخلاقيات مهنة المدرب',ql:'جودة التدريب',cz:'رؤية السعودية 2030 تنمية القدرات البشرية',ig:'النزاهة في العمل والأمانة العلمية',rf:'خطة التطوير المهني للمدرب',rs:'البحث الإجرائي ومجتمعات التعلم المهنية',cm:'مهارات التواصل للمدرب والرد على الأسئلة الصعبة',em:'الذكاء العاطفي وضبط الانفعالات',tm:'العمل ضمن فريق وإدارة الخلاف',tk:'التفكير الناقد وحل المشكلات',dg:'أدوات رقمية للمدرب',sf:'الأمن السيبراني وأخلاقيات الذكاء الاصطناعي'};
const topicLx=k=>[LT(k).t.replace(/[؟]/g,''),0,TAR[k],TEN[k],TV[k]];
const lxNamed=n=>n.map(x=>LX.find(y=>y[0]==x)).filter(Boolean);
// ضبط يدوي للأسئلة التي لا تكفي فيها المطابقة، بحسب رقم السؤال
const QOV={12:['تحليل الاحتياج التدريبي'],18:['انتقال أثر التدريب'],23:[],28:[],39:['التصيد والأمان الرقمي'],48:['تحليل الاحتياج التدريبي'],51:[],55:['الأمانة العلمية والاقتباس'],69:[],78:[],80:[],85:[],90:['كيركباتريك'],91:['كيركباتريك'],97:[],129:['تصنيف بلوم'],139:[],145:[],149:['دورة كولب'],151:['النظرية السلوكية'],153:['النظرية المعرفية','النظرية البنائية'],156:['فيجوتسكي والسقالات'],162:[],168:[],178:['الصدق والثبات'],187:[]};
const COV={16:'nd',20:'cl',21:'cl',44:'en',46:'cm',47:'cm',48:'cm',50:'ds',52:'gl',62:'ag',63:'ag',67:'sx',70:'ig',74:'rf',75:'vs',76:'tr'};
const qLx=i=>{const q=QS[i];return[...(i in QOV?lxNamed(QOV[i]):lxFind([q.o[0][0],q.q,q.o[0][1],...q.o.slice(1).map(x=>x[0])],2)),topicLx(q.k)]};
const cLx=i=>{const L=lxFind([CARDS[i][0]+' '+CARDS[i][1]],4);return i in COV?[...L.slice(0,3),topicLx(COV[i])]:L};
const tLx=k=>[topicLx(k),...lxFind([LT(k).i+LT(k).h.split('<p class="note"><b>المصادر')[0]])];

// أزرار تظهر مع السؤال قبل كشف الجواب، ولا تذكر اسم المفهوم حتى لا تكشفه
const lxV=(x,t)=>`<div class="lx">${t?`<b>${t}</b>`:''}<div>${lxRow(x).match(/<a.*?<\/a>/g).slice(0,2).join('')}</div></div>`;
const cPick={37:'أداة Turnitin'};
const lxFront=i=>{const Q=lxFind([CARDS[i][0]]).filter(lxN),L=cPick[i]?lxNamed([cPick[i]]):Q.length?Q:[...cLx(i).filter(lxN),...cLx(i)].slice(0,1);
 return L.length>1?L.map(x=>lxV(x,x[0])).join(''):L.length?lxV(L[0],lxN(L[0])?'فيديو يشرح هذه البطاقة':'ابحث في يوتيوب عن موضوع البطاقة'):''};
const lxAsk=i=>{const x=qLx(i)[0];return x&&lxN(x)?`<div class="vfront">${lxV(x,'فيديو يشرح فكرة السؤال')}</div>`:''};
