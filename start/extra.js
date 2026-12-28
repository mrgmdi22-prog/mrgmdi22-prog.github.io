// أسئلة المبتدئين الجديدة (كُتبت لهذا الموقع): فعل be، there is / are، can، عبارات يومية
{
const G='اختر ما يكمل الجملة',P='اختر العبارة المناسبة للموقف',B='فعل be',T='there is / there are',C='can للقدرة',E='عبارات يومية';
window.QUESTIONS.push(
['b1',1,B,G,'I ______ a student.',['am','is','are','be'],'الفاعل I، ومعه نستخدم: ⟦I + am⟧',['is تأتي مع he / she / it.','are تأتي مع you / we / they.','be هو أصل الفعل، ولا يأتي وحده بعد الفاعل.'],0],
['b2',1,B,G,'My father ______ at work now.',['is','am','are','be'],'الفاعل My father شخص واحد، مثل he: ⟦he / she / it + is⟧',['am تأتي مع I فقط.','are تأتي مع الجمع أو مع you.','be هو أصل الفعل، ولا يأتي وحده بعد الفاعل.'],0],
['b3',1,B,G,'We ______ from Saudi Arabia.',['are','is','am','be'],'الفاعل We جمع: ⟦we / you / they + are⟧',['is تأتي مع المفرد.','am تأتي مع I فقط.','be هو أصل الفعل، ولا يأتي وحده بعد الفاعل.'],0],
['b4',1,B,G,'The books ______ on the table.',['are','is','am','be'],'الفاعل The books جمع، مثل they: ⟦they + are⟧',['is تأتي مع المفرد، مثل the book.','am تأتي مع I فقط.','be هو أصل الفعل، ولا يأتي وحده بعد الفاعل.'],0],
['b5',1,B,G,'______ you ready?',['Are','Is','Am','Do'],'في السؤال نقدّم فعل be على الفاعل: ⟦Are + you⟧',['Is تأتي مع he / she / it.','Am تأتي مع I فقط.','Do تحتاج فعلاً بعد الفاعل، لكن ready صفة.'],0],
['b6',1,B,G,'She ______ tired. She wants to play.',['is not','are not','am not','not'],'الفاعل She مفرد، وفي النفي نضيف not بعد الفعل: ⟦she + is + not⟧',['are not تأتي مع الجمع أو مع you.','am not تأتي مع I فقط.','not وحدها لا تكفي؛ ينقصها is قبلها.'],0],
['b7',1,B,G,'It ______ cold yesterday.',['was','is','were','are'],'كلمة yesterday تعني أمس، والفاعل It مفرد: ⟦is → was⟧',['is للحاضر، لكن yesterday ماضٍ.','were للماضي مع الجمع أو مع you.','are للحاضر مع الجمع.'],0],
['b8',1,B,G,'My friends ______ at the park last night.',['were','was','are','is'],'عبارة last night ماضٍ، والفاعل My friends جمع: ⟦are → were⟧',['was للماضي مع المفرد.','are للحاضر، لكن last night ماضٍ.','is للحاضر مع المفرد.'],0],
['h1',1,T,G,'There ______ a book on the desk.',['is','are','am','be'],'بعدها a book وهو مفرد: ⟦There + is + مفرد⟧',['are تأتي قبل الجمع.','am تأتي مع I فقط.','be لا تأتي وحدها بعد There.'],0],
['h2',1,T,G,'There ______ three chairs in the room.',['are','is','am','be'],'بعدها three chairs وهو جمع: ⟦There + are + جمع⟧',['is تأتي قبل المفرد.','am تأتي مع I فقط.','be لا تأتي وحدها بعد There.'],0],
['h3',1,T,G,'There ______ some milk in the fridge.',['is','are','am','were'],'الحليب milk لا يُعدّ، ونعامله معاملة المفرد: ⟦There + is + ما لا يُعدّ⟧',['are تأتي قبل الجمع الذي يُعدّ.','am تأتي مع I فقط.','were للماضي مع الجمع.'],0],
['h4',1,T,G,'______ there a bank near here?',['Is','Are','Do','Does'],'في السؤال نقدّم الفعل، وبعده a bank مفرد: ⟦Is + there + مفرد⟧',['Are تأتي مع الجمع: Are there banks?','Do لا تأتي مع there.','Does لا تأتي مع there.'],0],
['h5',1,T,G,'There ______ any students in class today. It is a holiday.',['are not','is not','do not','not'],'بعدها students وهو جمع، واليوم إجازة فنحتاج النفي: ⟦There + are + not + جمع⟧',['is not تأتي قبل المفرد.','do not لا تأتي مع There.','not وحدها لا تكفي؛ ينقصها are قبلها.'],0],
['h6',1,T,G,'______ is a cat in the garden.',['There','They','It','Their'],'نخبر عن وجود قطة، وللوجود نستخدم: ⟦There + is⟧',['They ضمير للجمع، لكن الفعل is للمفرد.','It لا تستخدم هنا للإخبار عن وجود شيء في مكان.','Their صفة ملكية معناها «لهم»، ويأتي بعدها اسم.'],0],
['c1',1,C,G,'Fish can ______ very well.',['swim','swims','swimming','to swim'],'بعد can يأتي الفعل في أصله بلا إضافات: ⟦can + V1⟧',['swims فيها s، ولا نضيف s بعد can.','swimming فيها ing، ولا نضيف ing بعد can.','to swim فيها to، ولا تأتي to بعد can.'],0],
['c2',1,C,G,'My brother ______ drive. He is only ten.',["can't",'can','is','does'],'عمره عشر سنوات، فهو لا يستطيع القيادة: ⟦can\'t + V1⟧',['can تعني أنه يستطيع، وهذا يخالف المعنى.','is لا يأتي بعدها الفعل drive في أصله.','does في الإثبات لا تعطي معنى القدرة.'],0],
['c3',1,C,G,'______ you speak English?',['Can','Are','Is','Has'],'نسأل عن القدرة: ⟦Can + you + V1⟧',['Are لا يأتي بعدها الفعل speak في أصله.','Is تأتي مع المفرد، ولا يأتي بعدها speak في أصله.','Has تأتي مع he / she / it، ولا تناسب you.'],0],
['c4',1,C,G,'She ______ play tennis, but she can swim.',["can't","isn't","doesn't can","can't to"],'كلمة but تدل على التناقض: تستطيع السباحة ولا تستطيع لعب التنس: ⟦can\'t + V1⟧',["isn't لا يأتي بعدها الفعل play في أصله.","doesn't can تركيب غير صحيح؛ ننفي can بإضافة not إليها مباشرة.","can't to فيها to، ولا تأتي to بعد can't."],0],
['c5',1,C,G,'He ______ run fast.',['can','cans','can to','is can'],'لا تتغير can مع he، ولا نضيف إليها s: ⟦he / she / it + can + V1⟧',['cans خطأ؛ لا نضيف s إلى can.','can to خطأ؛ لا تأتي to بعد can.','is can خطأ؛ لا يجتمع is مع can.'],0],
['e1',1,E,P,'Someone says: "How are you?"',["I'm fine, thank you.","I'm fifteen.",'Good night.','See you tomorrow.'],"السؤال عن الحال، وجوابه: I'm fine, thank you. أي: أنا بخير، شكراً لك.",["I'm fifteen معناها «عمري خمس عشرة سنة»، وهي جواب How old are you?",'Good night معناها «تصبح على خير»، وتقال عند النوم أو الوداع ليلاً.','See you tomorrow معناها «أراك غداً»، وتقال عند الوداع.'],0],
['e2',1,E,P,'You are in a restaurant. You want water.',["I'd like some water, please.",'I like water every day.','Do you water?','Here you are.'],"للطلب المهذب نستخدم I'd like، ومعناها «أودّ».",['I like water every day معناها «أحب الماء كل يوم»، وهذا خبر لا طلب.','Do you water? سؤال غير مكتمل المعنى هنا.','Here you are معناها «تفضّل»، ويقولها من يعطيك الشيء.'],0],
['e3',1,E,P,'You did not hear the teacher.',['Could you repeat that, please?','You are welcome.','Nice to meet you.','Have a nice trip.'],'معناها «هل تعيد ذلك من فضلك؟»، وهي المناسبة إذا لم تسمع.',['You are welcome معناها «عفواً»، وتقال رداً على الشكر.','Nice to meet you معناها «سعدت بلقائك»، وتقال عند التعارف.','Have a nice trip معناها «رحلة سعيدة»، وتقال للمسافر.'],0],
['e4',1,E,P,'You are at a hotel. You have just arrived.',["I'd like to check in, please.","I'd like to check out, please.",'What time is lunch over?','How old is the hotel?'],'عبارة check in معناها «تسجيل الدخول إلى الفندق».',['check out معناها «تسجيل الخروج»، وتقال عند المغادرة.','هذا سؤال عن نهاية وقت الغداء، وأنت وصلت الآن وتريد غرفتك.','هذا سؤال عن عمر الفندق، ولا يناسب الوصول.'],0],
['e5',1,E,P,'You want to know the distance to the airport.',['How far is the airport?','How much is the airport?','How old is the airport?','How often is the airport?'],'عبارة How far معناها «كم يبعد؟»، وهي للسؤال عن المسافة.',['How much للسؤال عن السعر أو الكمية.','How old للسؤال عن العمر.','How often للسؤال عن عدد المرات.'],0],
['e6',1,E,P,'You want to buy a shirt. You ask about the price.',['How much is this shirt?','How many is this shirt?','How long is the shop?','Whose shirt is this?'],'عبارة How much is معناها «كم سعر؟».',['How many للسؤال عن العدد، ويأتي بعدها جمع.','How long للسؤال عن الطول أو المدة.','Whose للسؤال عن المالك: لمن هذا القميص؟'],0],
['e7',1,E,P,'Your friend says: "Thank you!"',["You're welcome.",'Yes, please.',"I'm sorry.",'Me too.'],"نرد على الشكر بعبارة You're welcome، ومعناها «عفواً».",['Yes, please معناها «نعم من فضلك»، وتقال عند قبول عرض.',"I'm sorry معناها «أنا آسف»، وتقال عند الاعتذار.",'Me too معناها «أنا أيضاً».'],0],
['e8',1,E,P,'You meet someone for the first time.',['Nice to meet you.','See you later.','Get well soon.','Happy birthday!'],'نقولها عند التعارف، ومعناها «سعدت بلقائك».',['See you later معناها «أراك لاحقاً»، وتقال عند الوداع.','Get well soon معناها «سلامتك»، وتقال للمريض.','Happy birthday معناها «عيد ميلاد سعيد».'],0]
);
Object.assign(window.LESSONS,{
[B]:{i:'فعل be معناه «يكون». في العربية نقول «أنا طالب» بلا فعل، أما في الإنجليزية فلا بد من الفعل: I am a student.',p:[
['في الحاضر','⟦I + am⟧ ⟦he / she / it + is⟧ ⟦we / you / they + are⟧',[['He *is* my brother.','هو أخي.'],['They *are* happy.','هم سعداء.']]],
['في الماضي','⟦am / is → was⟧ ⟦are → were⟧',[['I *was* at home.','كنت في البيت.'],['They *were* late.','كانوا متأخرين.']]],
['النفي','نضع not بعد الفعل. ⟦be + not⟧',[['It *is not* easy.','ليس سهلاً.']]],
['السؤال','نقدّم الفعل على الفاعل. ⟦Is / Are + subject⟧',[['*Is* he a doctor?','هل هو طبيب؟']]]],
t:'لا تنس الفعل: نقول She is tired، لا She tired.'},
[T]:{i:'نستخدمها لنقول إن شيئاً موجود في مكان، ومعناها «يوجد». انظر إلى الاسم الذي بعدها.',p:[
['مع المفرد أو ما لا يُعدّ','⟦There + is + مفرد⟧',[['*There is* a car outside.','توجد سيارة في الخارج.'],['*There is* some tea.','يوجد شاي.']]],
['مع الجمع','⟦There + are + جمع⟧',[['*There are* five boys in the team.','في الفريق خمسة أولاد.']]],
['السؤال','⟦Is / Are + there⟧',[['*Are there* any questions?','هل توجد أسئلة؟']]],
['النفي','⟦There + is / are + not⟧',[['*There is not* a shop here.','لا يوجد متجر هنا.']]]],
t:'لا تخلط بين there «يوجد» أو «هناك»، وبين their «لهم».'},
[C]:{i:'can معناها «يستطيع». شكلها لا يتغير مع أي فاعل.',p:[
['الإثبات','⟦subject + can + V1⟧',[['I *can cook* rice.','أستطيع طبخ الأرز.']]],
['النفي','⟦subject + can\'t + V1⟧',[['Birds *can\'t read*.','الطيور لا تستطيع القراءة.']]],
['السؤال','⟦Can + subject + V1⟧',[['*Can* she *ride* a bike?','هل تستطيع ركوب الدراجة؟']]]],
t:'لا نضيف s إلى الفعل بعد can: He can run، لا He can runs.'},
[E]:{i:'تعلّم العبارة كاملة كما هي، لا كلمة كلمة. هكذا تجدها جاهزة عندما تحتاجها.',p:[
['التعارف والتحية','',[['Nice to meet you.','سعدت بلقائك.'],['How are you?','كيف حالك؟']]],
['الشكر والاعتذار','',[["You're welcome.",'عفواً.'],["I'm sorry.",'أنا آسف.']]],
['في المطعم والمتجر','',[["I'd like some tea, please.",'أودّ شاياً من فضلك.'],['How much is it?','كم سعره؟']]],
['في السفر','',[["I'd like to check in.",'أودّ تسجيل الدخول.'],['How far is it?','كم يبعد؟']]],
['في الفصل','',[['Could you repeat that, please?','هل تعيد ذلك من فضلك؟'],["I don't understand.",'لا أفهم.']]]],
t:'اضغط زر الصوت، ثم كرر العبارة بصوتك ثلاث مرات.'}
});
}
