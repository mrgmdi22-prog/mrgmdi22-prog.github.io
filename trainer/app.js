{
const $=i=>document.getElementById(i),all=s=>[...document.querySelectorAll(s)];
/* ---- الحفظ على جهاز المتدرب ---- */
const KEY='rukhsa1';let S={};try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
S.seen??={};S.done??={};S.plan??={};S.known??={};S.turn??=0;
/* من أنهى درس معيار في النسخة السابقة تُحسب له نظريات مواضيعه */
if(!S.read){S.read={};TOPICS.forEach(t=>{if(S.done['s'+t.s])S.read[t.k]=1})}
if(S.exam&&S.exam.mode!='m')S.exam=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};

const NAMES=['المتدرب ومبادئ التدريب','الأنماط والاستراتيجيات والتقويم','التخطيط والتصميم','التنفيذ وإدارة البيئة','التقويم والتقارير','الأخلاقيات والمسؤولية','المواطنة والنزاهة','التطوير المهني','المهارات الاجتماعية والعاطفية','التفكير والمهارات الرقمية'];
const DOM=[['المعرفة المهنية',31,[1,2]],['الممارسات المهنية',27,[3,4,5]],['القيم والمسؤوليات',21,[6,7,8]],['مهارات المستقبل',21,[9,10]]];
const domOf=s=>s<3?0:s<6?1:s<9?2:3;
const BY={};TOPICS.forEach(t=>{BY[t.k]=t;t.q=[]});QS.forEach((q,i)=>BY[q.k].q.push(i));

const X='<svg width="22" height="22" viewBox="0 0 22 22" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="m4 4 14 14M18 4 4 18"/></svg>';
const GO='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>';
const TICK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 12.5 5.5 5.5L20 6"/></svg>';
all('a.x').forEach(a=>{a.innerHTML=X;a.setAttribute('aria-label','رجوع إلى البداية')});
const top=(t,to)=>`<div class="top"><h1>${t}</h1><a class="x" href="#${to}" aria-label="رجوع">${X}</a></div>`;
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const cnt=n=>n==1?'سؤال واحد':n==2?'سؤالان':n<11?n+' أسئلة':n+' سؤالاً';

/* ---- الإتقان: ثلاثة أرباع أسئلة الموضوع، بحسب آخر إجابة لكل سؤال ----
   seen[i] = [مرات السؤال، إجابات صحيحة متتالية، دور آخر سؤال] */
const right=t=>t.q.filter(i=>S.seen[i]?.[1]).length,tried=t=>t.q.filter(i=>S.seen[i]).length,need=t=>Math.ceil(t.q.length*.75);
const state=t=>right(t)>=need(t)?'ok':tried(t)||S.read[t.k]?'on':'';
const nextT=()=>TOPICS.find(t=>state(t)!='ok');
const mark=(i,ok)=>{const s=S.seen[i]||[0,0,0];S.seen[i]=[s[0]+1,ok?s[1]+1:0,++S.turn]};
const status=t=>{const r=right(t);return state(t)=='ok'?'أتقنته':tried(t)?`أصبت في ${r} من ${t.q.length}`:S.read[t.k]?'قرأت نظريته، بقي الحل':''};

/* ---- الرئيسية ---- */
const row=(h,b,s,e='')=>`<a class="row" href="#${h}"><span><b>${b}</b><small>${s}</small></span>${e?`<em>${e}</em>`:''}${GO}</a>`;
const home=()=>{
  const ok=TOPICS.filter(t=>state(t)=='ok').length,nx=nextT(),r=S.r;
  $('goT').textContent=r?'أكمل':ok||S.turn?'تابع':'ابدأ';
  $('go').href='#'+(r?'quiz':nx?'t-'+nx.k:'mock');
  const p=ok*100/TOPICS.length;$('ring').setAttribute('stroke-dasharray',`${p} 100`);$('ring').style.opacity=p?1:0;
  $('nextT').innerHTML=r?`لديك جولة لم تكتمل: <b>${r.k?BY[r.k].t:'أسئلة متنوعة'}</b>`:nx?`موضوعك التالي: <b>${nx.t}</b>`:'أتقنت كل المواضيع. جرّب الاختبار المحاكي.';
  const n=new Date(),k=Math.round((new Date(2027,0,26)-new Date(n.getFullYear(),n.getMonth(),n.getDate()))/864e5);
  $('left').textContent=k>1?`بقي ${k==2?'يومان':k<11?k+' أيام':k+' يوماً'} على اختبار الثلاثاء 26 يناير 2027`:k==1?'الاختبار غداً. راجع البطاقات ونم مبكراً.':k==0?'الاختبار اليوم. وفقك الله.':'انتهى موعد 26 يناير 2027. تابع منصة سديد للموعد القادم.';
  $('rows1').innerHTML=row('map','خريطة طريقي',TOPICS.length+' موضوعاً: نظرية ثم حل',`${ok} من ${TOPICS.length}`)+row('mix','أسئلة متنوعة','10 أسئلة من كل المواضيع')+row('mock','اختبار محاكٍ',S.exam&&!S.exam.over?'أكمل اختبارك':'40 سؤالاً في 43 دقيقة',S.best?`أفضل نتيجة ${S.best}%`:'')+row('report','نقاط ضعفي','ماذا أراجع الآن؟');
  $('rows2').innerHTML=row('plan','خطة أربعة أسابيع','مهمة لكل يوم')+row('cards','بطاقات المراجعة','سؤال وجواب سريع',`${CARDS.filter((c,i)=>S.known[i]).length} من ${CARDS.length}`)+row('gist','الزبدة','خلاصة للحفظ والمواقف والعمل')+row('tot','TOT: كيف تصير مدرباً؟','مدخل لمن يبدأ من الصفر')+row('info','عن الاختبار والتسجيل','المواعيد والأوزان وطريقة الإجابة')+row('world','المعايير الدولية','للتوسع بعد الدروس');
};

/* ---- الخريطة ---- */
const WAY=['انظر وارسم','اشرح بصوتك','اكتب','طبّق'];
const map=()=>{
  const nx=nextT();
  $('v-map').innerHTML=top('خريطة طريقي','home')+`<p>اختر موضوعاً. تقرأ نظريته أولاً إن شئت، أو تبدأ الحل مباشرة.</p>`+DOM.map((d,i)=>{
    const T=TOPICS.filter(t=>domOf(t.s)==i);
    return`<section class="st"><div class="sh"><h2>${i+1}. ${d[0]}</h2><span>${T.filter(t=>state(t)=='ok').length} من ${T.length}</span></div><p class="note" style="margin:0">وزنه في الاختبار ${d[1]}%</p>`+d[2].map(s=>`<h3 class="sub" id="std-${s}">المعيار ${s}: ${NAMES[s-1]}</h3>`+T.filter(t=>t.s==s).map(t=>{const z=state(t),c=z=='ok'?'ok':z=='on'?'on':t==nx?'now':'';return`<a class="nd ${c}" href="#t-${t.k}"><i>${z=='ok'?TICK:''}</i><span><b>${t.t}</b><small>${status(t)||(t==nx?'خطوتك التالية':cnt(t.q.length))}</small></span>${GO}</a>`}).join('')+`<details class="more"><summary>ثبّت هذا المعيار بأربع طرق</summary><ul>${DO[s].map((x,j)=>`<li><b>${WAY[j]}:</b> ${x}</li>`).join('')}</ul></details>`).join('')+'</section>'}).join('')+`<p class="note" style="margin-top:26px">تتقن الموضوع إذا كانت آخر إجاباتك صحيحة في ثلاثة أرباع أسئلته.</p><span class="sig">أحمد بن سالم</span>`;
};

/* ---- صفحة الموضوع: كيف تحب أن تبدأ؟ ---- */
const topic=k=>{
  const t=BY[k],st=status(t);
  $('v-topic').innerHTML=top(t.t,'map')+`<p class="note" style="margin:0">المعيار ${t.s}: ${NAMES[t.s-1]}${st?`<br><b>${st}</b>`:''}</p><h2 style="margin-top:26px">كيف تحب أن تبدأ؟</h2>
  <a class="way a" href="#l-${k}" style="text-decoration:none;color:inherit"><b>أتعلم النظرية أولاً</b>شرح بسيط بمثال، ثم التفصيل، ثم تنتقل إلى الحل.</a>
  <button class="way" data-solve="${k}"><b>أحل مباشرة</b>${cnt(t.q.length)} مع شرح كل خيار. والنظرية بجانب كل سؤال إن احتجت إليها.</button>`;
};

/* ---- النظرية ---- */
let peek=0;
const learn=k=>{
  const t=BY[k],n=TOPICS.indexOf(t);
  $('v-learn').innerHTML=(peek?`<div class="top"><h1>${t.t}</h1><button class="x" data-back aria-label="رجوع إلى السؤال">${X}</button></div>`:top(t.t,'t-'+k))+`<div class="idea"><h3>الفكرة ببساطة</h3><p>${t.i}</p></div><button class="b2 jump" data-jump>▶ فيديوهات هذا الدرس ومواقعه</button>${t.h}${lxBox(tLx(k),1)}<div class="trap"><h3>انتبه</h3><p>${t.w}</p></div><div class="foot">${peek?'<button class="big1" data-back>أعود إلى السؤال</button>':`<button class="big1" data-solve="${k}">فهمت، أبدأ الحل</button>`}</div>`;
};

/* ---- الجولة ---- */
/* المتنوعة: ما أخطأت فيه يعود بعد 4 أدوار، وما أصبت فيه بعد 12 ثم 24 */
const pickMix=()=>{
  const due=[],fresh=[],rest=[];
  QS.forEach((q,i)=>{const s=S.seen[i];!s?fresh.push(i):S.turn-s[2]>=(s[1]?12*s[1]:4)?due.push(i):rest.push(i)});
  const miss=mix(due.filter(i=>!S.seen[i][1])).slice(0,4);
  return mix([...miss,...mix(fresh),...mix(due.filter(i=>S.seen[i][1])),...mix(rest)].slice(0,10));
};
const begin=k=>{
  const ids=k?mix(BY[k].q).sort((a,b)=>(S.seen[a]?S.seen[a][1]?2:0:1)-(S.seen[b]?S.seen[b][1]?2:0:1)):pickMix();
  S.r={k:k||'',ids,n:ids.length,c:0,res:[],o:mix([0,1,2,3]),a:null};save();
};
const L='أبجد',OK=['صحيح','أحسنت','إجابة موفقة','ممتاز'];
const optsH=(q,o,a,show)=>`<div class="opts">${o.map((k,n)=>`<button class="o ${show?k==0?'good':a==k?'bad':'dim':a==k?'sel':''}" data-k="${k}" ${show?'disabled':''}><i>${show&&k==0?'✓':show&&a==k?'✕':L[n]}</i><span>${q.o[k][0]}</span></button>`).join('')}</div>`;
const whyH=(q,o,a)=>`${a?`<div class="b"><h3>لماذا «${q.o[a][0].replace(/[«»]/g,'')}» خطأ؟</h3><p>${q.o[a][1]}</p></div>`:''}<div class="g"><h3>لماذا «${q.o[0][0].replace(/[«»]/g,'')}» هو الصحيح؟</h3><p>${q.o[0][1]}</p></div>${o.filter(k=>k&&k!=a).map(k=>`<div class="b"><h3>لماذا «${q.o[k][0].replace(/[«»]/g,'')}» خطأ؟</h3><p>${q.o[k][1]}</p></div>`).join('')}`;
const quiz=()=>{
  const r=S.r,i=r.ids[r.c],q=QS[i],show=r.a!==null,again=r.c>=r.n;
  $('v-quiz').innerHTML=`<div class="top"><div class="dots" aria-hidden="true">${r.ids.map((x,n)=>`<i class="${n<r.res.length?r.res[n]?'ok':'no':n==r.c?'now':''}"></i>`).join('')}</div><span class="num">${r.c+1} من ${r.ids.length}</span><a class="x" href="#${r.k?'t-'+r.k:'home'}" aria-label="خروج، وتُحفظ جولتك">${X}</a></div>
  <div class="topic">${again?'سؤال عاد إليك: ':''}${BY[q.k].t}</div><p class="q" id="qq" tabindex="-1">${q.q}</p><button class="b2 peek" data-peek="${q.k}">${show?'راجع النظرية':'اقرأ النظرية'}</button>${optsH(q,r.o,r.a,show)}${show?`<section class="why" id="why" role="status"><h2 style="color:var(--${r.a?'no':'ok'})">${r.a?'ليست هذه، وهذا سببها':OK[S.turn%4]}</h2>${whyH(q,r.o,r.a)}<div class="tips"><div><b>للاختبار</b>${q.n[0]}</div><div><b>في عملك مدرباً</b>${q.n[1]}</div></div>${lxBox(qLx(i),1)}</section><div class="foot"><button class="big1" data-next>${r.c+1<r.ids.length?'التالي':'النتيجة'}</button></div>`:lxAsk(i)}`;
};
$('v-quiz').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;const r=S.r,d=b.dataset;
  if(d.peek){peek=1;location.hash='l-'+d.peek;return}
  if(d.k&&r.a===null){
    r.a=+d.k;const i=r.ids[r.c],ok=r.a==0;r.res.push(ok?1:0);mark(i,ok);
    if(!ok&&r.c<r.n)r.ids.push(i); // ما أخطأ فيه يعود مرة واحدة في آخر الجولة
    save();quiz();$('why').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});return}
  if('next'in d){
    if(r.c+1>=r.ids.length){S.last={k:r.k,n:r.n,ok:r.res.slice(0,r.n).filter(x=>x).length,bad:[...new Set(r.ids.slice(0,r.n).filter((x,n)=>!r.res[n]).map(x=>QS[x].k))]};S.r=null;save();return location.replace('#end')}
    r.c++;r.a=null;r.o=mix([0,1,2,3]);save();quiz();scrollTo(0,0);$('qq').focus({preventScroll:true})}
};
const end=()=>{
  const l=S.last,t=l.k&&BY[l.k],nx=nextT(),p=l.ok/l.n;
  $('v-end').innerHTML=top('نتيجة الجولة',l.k?'map':'home')+`<div class="score">${l.ok}<small>من ${l.n}</small></div><h2>${p==1?'جولة كاملة بلا خطأ':p>=.75?'جولة جيدة جداً':p>=.5?'أنت في الطريق':'النظرية ستساعدك هنا'}</h2>
  ${t?`<p>${state(t)=='ok'?`أتقنت موضوع <b>${t.t}</b>.`:`الموضوع: <b>${t.t}</b>. تتقنه إذا أصبت في ${need(t)} من ${t.q.length}، ورصيدك الآن ${right(t)}.`}</p>`:l.bad.length?`<p>راجع نظرية هذه المواضيع:</p><div class="links">${l.bad.map(k=>`<a href="#l-${k}">${BY[k].t}</a>`).join('')}</div>`:''}
  <div style="display:grid;gap:10px;margin-top:24px">${t?state(t)=='ok'?(nx?`<a class="big1" href="#t-${nx.k}">التالي: ${nx.t}</a>`:'<a class="big1" href="#mock">ابدأ الاختبار المحاكي</a>'):`<a class="big1" href="#l-${t.k}">أراجع النظرية</a>`:'<a class="big1" href="#mix">جولة أخرى</a>'}${t?`<button class="b2" data-solve="${t.k}">أعيد الحل</button>`:''}<a class="b2" href="#map">خريطة طريقي</a></div><span class="sig">أحمد بن سالم</span>`;
};

/* ---- نقاط الضعف ---- */
const report=()=>{
  const T=TOPICS.filter(t=>tried(t)>=2).map(t=>[t,right(t)/tried(t)]).sort((a,b)=>a[1]-b[1]),w=T.filter(x=>x[1]<.75);
  $('v-report').innerHTML=top('نقاط ضعفي','home')+(T.length?`<h2>${w.length?`ابدأ بهذا: ${w[0][0].t}`:'لا يوجد موضوع ضعيف حتى الآن'}</h2><p>${w.length?'اقرأ نظريته، ثم أعد حل أسئلته.':'واصل في الخريطة، ثم جرّب الاختبار المحاكي.'}</p>`+T.map(([t,p])=>`<div class="tp"><div class="l"><span>${t.t}</span><span>${right(t)} من ${tried(t)}</span></div><div class="scale"><i style="width:${Math.max(4,p*100)}%;background:${p<.5?'#C4622D':p<.75?'#E0A83A':'var(--ok)'}"></i></div>${p<.75?`<div class="two"><a class="b2" href="#l-${t.k}">أتعلم</a><button class="b2" data-solve="${t.k}">أحل</button></div>`:''}</div>`).join(''):`<h2>لم يكتمل التقرير بعد</h2><p>يظهر كل موضوع هنا بعد أن تجيب عن سؤالين فيه. ابدأ بجولة متنوعة، أو بالاختبار المحاكي.</p><a class="big1" href="#mix">ابدأ جولة متنوعة</a>`);
};

/* ---- الاختبار المحاكي: 40 سؤالاً بأوزان الدليل الرسمي ---- */
let E=S.exam||null,tick;const MIN=43,keep=()=>{S.exam=E;save()};
const startM=()=>{const ids=[12,11,9,8].flatMap((n,d)=>mix(QS.map((q,i)=>i).filter(i=>domOf(QS[i].s)==d)).slice(0,n));E={mode:'m',items:mix(ids).map(i=>({i,o:mix([0,1,2,3]),a:null,f:0})),c:0,end:Date.now()+MIN*6e4,over:0};keep();mock();scrollTo(0,0)};
const finish=()=>{clearInterval(tick);E.over=1;E.items.forEach(t=>{if(t.a!==null)mark(t.i,t.a==0)});S.best=Math.max(S.best||0,Math.round(E.items.filter(t=>t.a===0).length/E.items.length*100));keep();mock();scrollTo(0,0)};
const mock=()=>{
  clearInterval(tick);const b=$('v-mock');b.classList.toggle('hasf',!!E&&!E.over);
  if(!E){b.innerHTML=top('اختبار محاكٍ','home')+`<h2>قبل أن تبدأ</h2><ul><li><b>40 سؤالاً في ${MIN} دقيقة،</b> بسرعة الاختبار الحقيقي تقريباً، وموزعة بأوزان الدليل الرسمي.</li><li><b>بلا نظرية ولا شرح أثناء الحل.</b> يظهر الشرح كله في النهاية.</li><li><b>تستطيع الرجوع</b> إلى أي سؤال وتغيير إجابتك.</li></ul><p class="note">أسئلة المحاكاة مؤلفة للتدريب، وليست من أسئلة الهيئة.</p><button class="big1" data-m>ابدأ الاختبار</button>`;return}
  if(E.over){
    const r=E.items.filter(t=>t.a===0).length,p=Math.round(r/E.items.length*100);
    b.innerHTML=top('نتيجة الاختبار','home')+`<div class="score">${p}%</div><p>أجبت إجابة صحيحة عن ${r} من ${E.items.length}. ${p>=80?'مستوى ممتاز. حافظ عليه بالبطاقات.':p>=60?'أنت قريب من هدفك. ركز على أقل مجال في الأسفل.':'ارجع إلى نظرية أضعف مواضيعك، ثم أعد المحاولة.'}</p>${DOM.map((d,k)=>{const q=E.items.filter(t=>domOf(QS[t.i].s)==k),n=q.filter(t=>t.a===0).length;return`<div class="tp"><div class="l"><span>${d[0]}</span><span>${n} من ${q.length}</span></div><div class="scale" style="margin-bottom:0"><i style="width:${n/q.length*100}%"></i></div></div>`}).join('')}<div style="display:grid;gap:10px;margin-top:22px"><a class="big1" href="#report">نقاط ضعفي</a><button class="b2" data-x>اختبار جديد</button></div><h2 style="margin-top:34px">راجع كل سؤال، والأخطاء أولاً</h2>${[...E.items].sort((m,n)=>(m.a===0)-(n.a===0)).map(t=>{const q=QS[t.i];return`<div class="rv"><div class="topic">${BY[q.k].t}</div><p class="q">${q.q}</p><p class="note">${t.a===null?'لم تجب عنه':t.a==0?'إجابتك صحيحة':'إجابتك خاطئة'}</p>${optsH(q,t.o,t.a,1)}<details class="more"><summary>اقرأ الشرح</summary><div class="why" style="margin:0">${whyH(q,t.o,t.a)}</div></details>${lxBox(qLx(t.i))}</div>`}).join('')}`;return}
  const t=E.items[E.c],last=E.c==E.items.length-1;
  b.innerHTML=`<div class="top"><span class="num" style="flex:1">${E.c+1} من ${E.items.length}</span><span class="clock" id="clock"></span><a class="x" href="#home" aria-label="خروج، ويستمر الوقت">${X}</a></div><p class="q">${QS[t.i].q}</p>${optsH(QS[t.i],t.o,t.a,0)}<button class="b2" data-f style="margin-top:14px">${t.f?'أزل العلامة':'ضع علامة للمراجعة'}</button><div class="grid">${E.items.map((q,i)=>`<button data-j="${i}" aria-label="سؤال ${i+1}" class="${q.f?'f':q.a!==null?'a':''} ${i==E.c?'c':''}">${i+1}</button>`).join('')}</div><button class="b2" data-end>إنهاء وعرض النتيجة</button><button class="b2" data-x style="margin-top:10px;border:0;background:none;color:var(--soft)">إلغاء الاختبار دون نتيجة</button><div class="foot"><div class="two" style="margin:0 auto"><button class="b2" data-go="-1" ${E.c?'':'disabled style="opacity:.45"'}>السابق</button><button class="big1" data-go="1" ${last?'disabled style="opacity:.45"':''}>التالي</button></div></div>`;
  const f=()=>{const s=Math.round((E.end-Date.now())/1e3);if(s<=0)return finish();const c=$('clock');if(c)c.textContent=`${s/60|0}:${String(s%60).padStart(2,'0')}`};tick=setInterval(()=>$('v-mock').hidden?clearInterval(tick):f(),1e3);f();
};
$('v-mock').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if('m'in d)return startM();
  if('x'in d){if(!E.over&&!b.sure){b.sure=1;b.textContent='اضغط مرة أخرى لتأكيد الإلغاء';return}E=null;keep();mock();return scrollTo(0,0)}
  if('end'in d){const n=E.items.filter(t=>t.a===null).length;if(n&&!b.sure){b.sure=1;b.textContent=`بقي ${cnt(n)} بلا إجابة. اضغط مرة أخرى للإنهاء`;return}return finish()}
  if(!E||E.over)return;
  if(d.k)E.items[E.c].a=+d.k;if('f'in d)E.items[E.c].f^=1;if(d.go)E.c+=+d.go;if(d.j)E.c=+d.j;
  keep();mock();if(d.go||d.j)scrollTo(0,0);
};

/* ---- البطاقات والخطة ومعلومات الاختبار ---- */
let ci=0,face=0,deck;
const cards=()=>{
  deck=CARDS.map((c,i)=>i).filter(i=>!S.known[i]);if(ci>=deck.length)ci=0;const c=CARDS[deck[ci]];
  $('cinfo').textContent=`أتقنت ${CARDS.length-deck.length} من ${CARDS.length} بطاقة. اضغط البطاقة لترى الجواب.`;
  $('card').textContent=c?c[face]:'أتقنت كل البطاقات. أحسنت!';$('card').className=c&&face?'back':'';$('know').hidden=$('again').hidden=!c;$('cvid').innerHTML=c&&!face?lxFront(deck[ci]):'';$('clx').innerHTML=c&&face?lxBox(cLx(deck[ci]),1):'';
};
$('card').onclick=()=>{face^=1;cards()};$('know').onclick=()=>{S.known[deck[ci]]=1;face=0;save();cards()};$('again').onclick=()=>{ci++;face=0;cards()};$('creset').onclick=()=>{S.known={};ci=face=0;save();cards()};
$('planbox').innerHTML=PLAN.map((w,i)=>`<h3>${w[0]}</h3>`+w[1].map((t,j)=>`<label class="day"><input type="checkbox" id="p${i}-${j}" ${S.plan[i+'-'+j]?'checked':''}><span>${t}</span></label>`).join('')).join('');
$('planbox').onchange=e=>{S.plan[e.target.id.slice(1)]=e.target.checked;save()};
$('bars').innerHTML=DOM.map(d=>`<div class="l" style="display:flex;justify-content:space-between"><b>${d[0]}</b><b>${d[1]}%</b></div><div class="scale"><i style="width:${d[1]/31*100}%"></i></div>`).join('');
all('[data-to]').forEach(a=>a.onclick=e=>{e.preventDefault();$(a.dataset.to).scrollIntoView()});

/* ---- التنقل ---- */
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-solve],[data-back]');if(!b)return;
  if('back'in b.dataset)return history.back();
  const k=b.dataset.solve;if(!$('v-learn').hidden){S.read[k]=1}
  begin(k);location.hash='quiz';
});
const VIEW={home,map,end,report,mock,cards,quiz};
const route=()=>{
  let h=location.hash.slice(1)||'home',m;
  const old=h.match(/^s(\d+)$/);if(old)h='map';
  if(h=='ask'||h=='exam')h=h=='ask'?'home':'mock';
  if(h=='mix'){if(!S.r||S.r.k)begin();return location.replace('#quiz')}
  if(h=='quiz'&&!S.r||h=='end'&&!S.last)h='home';
  let v=h;
  if((m=h.match(/^([tl])-(\w+)$/))&&BY[m[2]]){v=m[1]=='t'?'topic':'learn';if(v=='topic'){peek=0;topic(m[2])}else{if(peek&&!S.r)peek=0;learn(m[2])}}
  else{if(!$('v-'+h)||h=='topic'||h=='learn')v='home';peek=0;VIEW[v]?.()}
  all('.v').forEach(x=>x.hidden=x.id!='v-'+v);$('art').hidden=v!='home';
  if(v=='mock')mock();
  if(old&&$('std-'+old[1]))$('std-'+old[1]).scrollIntoView();else scrollTo(0,0);
};
route();addEventListener('hashchange',route);
}
/* روابط التعلم في صفحات الخلاصة */
for(const v of ['v-gist','v-tot']){const e=document.getElementById(v);e.insertAdjacentHTML('beforeend',lxBox(lxFind([e.innerHTML])))}
document.addEventListener('click',e=>{if(e.target.closest('[data-jump]'))document.querySelector('#v-learn .lxb').scrollIntoView({block:'start'})});
