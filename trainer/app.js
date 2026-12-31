{
const $=i=>document.getElementById(i),all=s=>[...document.querySelectorAll(s)];
const KEY='rukhsa1';let S={};try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
S.seen??={};S.done??={};S.plan??={};S.known??={};
if(S.exam&&(!S.exam.items||S.exam.items.some(t=>!QS[t.i])))S.exam=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const LES=['tot','s1','s2','s3','s4','s5','s6','s7','s8','s9','s10'];
const NAMES=['المتدرب','الأنماط والتقويم','التخطيط','التنفيذ','التقارير والأثر','الأخلاقيات','المواطنة والنزاهة','التطوير المهني','العلاقات','التفكير والتقنية'];
const POS=[[87,88],[67,88],[46,88],[24,84],[11,70],[32,64],[54,68],[78,58],[58,48],[34,40]];
const DOM=[['المعرفة المهنية',31],['الممارسات المهنية',27],['القيم والمسؤوليات',21],['مهارات المستقبل',21]];
const domOf=s=>s<3?0:s<6?1:s<9?2:3;

// home
$('bars').innerHTML=DOM.map(d=>`<div class="bar"><b>${d[0]}</b><i style="width:${d[1]/31*100}%">${d[1]}%</i></div>`).join('');
const home=()=>{
  $('stops').innerHTML=POS.map((p,i)=>{const d=S.done['s'+(i+1)];return`<a class="st ${d?'ok':''}" style="left:${p[0]}%;top:${p[1]}%" href="#s${i+1}" aria-label="المعيار ${i+1}: ${NAMES[i]}${d?' (أنهيته)':''}">${d?'✓':i+1}<span>${NAMES[i]}</span></a>`}).join('');
  const n=new Date(),k=Math.round((new Date(2027,0,26)-new Date(n.getFullYear(),n.getMonth(),n.getDate()))/864e5);
  $('left').textContent=k>1?`بقي ${k} ${k<11?'أيام':'يوماً'} على اختبار الثلاثاء 26 يناير 2027.`:k==1?'الاختبار غداً. راجع البطاقات ونم مبكراً.':k==0?'الاختبار اليوم. وفقك الله.':'انتهى موعد 26 يناير 2027. تابع منصة سديد للموعد القادم.';
  const nx=LES.find(l=>!S.done[l]);$('next').href='#'+(nx||'exam');$('next').textContent=!nx?'أنهيت الدروس، ابدأ الاختبار':nx=='tot'?'ابدأ بدرس TOT':'أكمل: المعيار '+nx.slice(1);
};

$('links').innerHTML=`<a href="#gist" style="background:var(--sun)">الزبدة: للحفظ والمواقف والعمل</a><a href="#guide" style="background:var(--sun)">شرح أسئلة الدليل الرسمي</a><a href="#tot">TOT: كيف تصير مدرباً؟</a>`+NAMES.map((n,i)=>`<a href="#s${i+1}">${i+1}. ${n}</a>`).join('')+`<a href="#world">المعايير الدولية</a>`;

// one-button question. seen[i] = [times asked, right answers in a row, turn last asked]
let A=null;S.turn??=0;
const pick=()=>{ // a missed question returns after 4 turns or more, between new ones; a right one after 12, 24, ...
  const due=[],fresh=[];
  QS.forEach((q,i)=>{const s=S.seen[i];if(!s)fresh.push(i);else if(S.turn-s[2]>=(s[1]?12*s[1]:4))due.push(i)});
  const miss=due.filter(i=>!S.seen[i][1]),from=miss.length&&(S.turn%2||!fresh.length)?miss:fresh.length?fresh:due.length?due:QS.map((q,i)=>i).filter(i=>S.seen[i][2]!=S.turn);
  return from[Math.random()*from.length|0];
};
const ask=()=>{
  const b=$('ask'),got=QS.filter((q,i)=>S.seen[i]&&S.seen[i][1]).length;
  if(!A){b.innerHTML=`<div class="start"><svg viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path fill="#bfe5d2" d="M0 18C18 4 32 2 48 10S78 20 100 6V60H0Z"/><path fill="#94d3b3" d="M0 34C22 18 40 22 58 28S88 30 100 22V60H0Z"/><path fill="#6fbf98" d="M0 50C24 40 46 46 64 48S90 44 100 42V60H0Z"/></svg><h1>رخصة المدرب</h1><p>${got?`أتقنت ${got} من ${QS.length} سؤالاً`:'سؤال واحد، ثم شرح كامل لكل خيار'}</p><button id="askme" data-new>اسألني</button><p style="background:#fff;border-radius:12px;padding:4px 18px;font-weight:800">أحمد بن سالم</p></div>`;return}
  const t=A,q=QS[t.i],show=t.a!==null;
  b.innerHTML=`<div class="w" style="max-width:820px;padding-top:24px"><p style="color:var(--soft);font-weight:700">المعيار ${q.s}: ${NAMES[q.s-1]}</p><p class="q" id="qq" tabindex="-1">${q.q}</p>${show?`<div class="verdict ${t.a==0?'yes':'no'}" role="status">${t.a==0?'إجابة صحيحة، أحسنت':'إجابة غير صحيحة. اقرأ السبب'}</div>`:''}${opts(t,show)}${show?ytBox(ytQall(t.i)):ytOne(ytQ(t.i),'شرح فكرة السؤال في يوتيوب')}${show?`<div class="two"><div style="background:var(--sand)"><b>للاختبار</b>${q.n[0]}</div><div style="background:var(--mint)"><b>في عملك مدرباً</b>${q.n[1]}</div></div><div class="stick"><button class="go" data-new>سؤال آخر</button><a class="btn" href="#s${q.s}">الدرس</a></div>`:''}</div>`;
};
$('ask').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if('new'in b.dataset){A={i:pick(),o:mix([0,1,2,3]),a:null};ask();scrollTo(0,0);return $('qq').focus({preventScroll:true})}
  if(b.dataset.k&&A.a===null){A.a=+b.dataset.k;const s=S.seen[A.i]||[0,0,0];S.seen[A.i]=[s[0]+1,A.a==0?s[1]+1:0,++S.turn];save();ask();document.querySelector('.verdict').scrollIntoView({block:'start'})}
};

// plan
$('planbox').innerHTML=PLAN.map((w,i)=>`<h3>${w[0]}</h3>`+w[1].map((t,j)=>`<label class="day"><input type="checkbox" id="p${i}-${j}" ${S.plan[i+'-'+j]?'checked':''}><span>${t}</span></label>`).join('')).join('');
$('planbox').onchange=e=>{S.plan[e.target.id.slice(1)]=e.target.checked;save()};

// lessons
const W=['انظر وارسم','اشرح بصوتك','اكتب','طبّق'];
all('.do').forEach(d=>d.innerHTML='<b>ثبّت الدرس بأربع طرق</b><ul>'+d.dataset.l.split('|').map((t,i)=>`<li><b style="color:inherit">${W[i]}:</b> ${t}</li>`).join('')+'</ul>');
const ends=()=>all('.end:not(#v-gist .end,#v-guide .end)').forEach(e=>{
  const id=e.closest('.v').id.slice(2),i=LES.indexOf(id),n=LES[i+1];
  e.innerHTML=`<button class="go" data-done="${id}">${S.done[id]?'أنهيته ✓':'أنهيت الدرس'}</button>`+(i?`<button data-prac="${i}">أسئلة هذا المعيار</button>`:'')+`<a class="btn" href="#${n||'world'}">${n?'الدرس التالي':'المعايير الدولية'}</a>`;
});
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.done){S.done[b.dataset.done]=!S.done[b.dataset.done];save();ends();home()}
  if(b.dataset.prac){start('p',+b.dataset.prac);location.hash='exam'}
});

// cards
let deck,ci=0,face=0;
const cards=()=>{
  deck=CARDS.map((c,i)=>i).filter(i=>!S.known[i]);if(ci>=deck.length)ci=0;
  const c=CARDS[deck[ci]],end=!c;
  $('cinfo').textContent=`أتقنت ${CARDS.length-deck.length} من ${CARDS.length} بطاقة. اضغط البطاقة لترى الجواب.`;
  $('card').textContent=end?'أتقنت كل البطاقات. أحسنت!':c[face];$('card').className=face&&!end?'back':'';
  $('know').hidden=$('again').hidden=end;$('cvid').innerHTML=end?'':ytC(deck[ci],face);
};
$('card').style.display='block';$('card').onclick=()=>{face^=1;cards()};
$('know').onclick=()=>{S.known[deck[ci]]=1;face=0;save();cards()};
$('again').onclick=()=>{ci++;face=0;cards()};
$('creset').onclick=()=>{S.known={};ci=face=0;save();cards()};

// exam. In data.js the first option of each question is the right one; the order is shuffled here.
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let X=S.exam||null,tick;
const MIN=43,L='أبجد';
function start(mode,s){
  const all=QS.map((q,i)=>i),ids=s?all.filter(i=>QS[i].s==s):[12,11,9,8].flatMap((n,d)=>mix(all.filter(i=>domOf(QS[i].s)==d)).slice(0,n)); // 40 by official weights
  X={mode,s:s||0,items:mix(ids).map(i=>({i,o:mix([0,1,2,3]),a:null,f:0})),c:0,end:mode=='m'?Date.now()+MIN*6e4:0,over:0};keep();draw();
}
const keep=()=>{S.exam=X;save()};
const finish=()=>{X.over=1;const r=X.items.filter(t=>t.a===0).length;if(X.mode=='m')S.best=Math.max(S.best||0,Math.round(r/X.items.length*100));keep();draw();scrollTo(0,0)};
const opts=(t,show)=>t.o.map((k,n)=>{const o=QS[t.i].o[k],c=show?(k==0?'good':t.a==k?'bad':''):t.a==k?'sel':'';
  return`<button class="opt ${c}" data-k="${k}" ${show?'disabled':''}>${L[n]}) ${o[0]}${show?`<small>${k==0?'<b>صحيح.</b> ':'<b>خطأ.</b> '}${o[1]}</small>`:''}</button>`}).join('');
function draw(){
  clearInterval(tick);const b=$('ex');
  if(!X){
    b.innerHTML=`<h2>اختبار محاكٍ</h2><p>40 سؤالاً تتغير في كل مرة، موزعة على المجالات الأربعة بأوزان الدليل الرسمي، في ${MIN} دقيقة، أي بسرعة الاختبار الحقيقي تقريباً. لا تظهر الإجابات إلا في النهاية.${S.best?` أفضل نتيجة لك: <b>${S.best}%</b>.`:''}</p><button class="go" data-m>ابدأ المحاكاة</button><h3>أو تدرّب على معيار واحد</h3><p>يظهر الشرح بعد كل إجابة، ومعه سبب خطأ كل خيار.</p><div class="pick">${NAMES.map((n,i)=>`<button data-s="${i+1}">${i+1}. ${n}</button>`).join('')}</div>`;return;
  }
  if(X.over){
    const r=X.items.filter(t=>t.a===0).length,p=Math.round(r/X.items.length*100),by=DOM.map((d,k)=>{const q=X.items.filter(t=>domOf(QS[t.i].s)==k);return[d[0],q.filter(t=>t.a===0).length,q.length]}).filter(d=>d[2]);
    b.innerHTML=`<h2>نتيجتك</h2><div class="big">${p}%</div><p>أجبت إجابة صحيحة عن ${r} من ${X.items.length}. ${p>=80?'مستوى ممتاز. حافظ عليه بالبطاقات.':p>=60?'أنت قريب من هدفك. ركز على أقل مجال في الأسفل.':'ارجع إلى دروس أقل مجال، ثم أعد المحاولة.'}</p>${by.map(d=>`<div class="bar"><b>${d[0]}</b><i style="width:${Math.max(26,d[1]/d[2]*100)}%;white-space:nowrap">${d[1]} من ${d[2]}</i></div>`).join('')}<div class="row" style="margin-top:20px"><button class="go" data-x>اختبار جديد</button></div><h3>راجع كل سؤال، والأخطاء أولاً</h3>${[...X.items].sort((m,n)=>(m.a===0)-(n.a===0)).map(t=>`<p class="q" style="margin-top:34px">${QS[t.i].q}</p><p style="color:var(--soft)">المعيار ${QS[t.i].s}: ${t.a===null?'لم تجب عنه':t.a===0?'إجابتك صحيحة':'إجابتك خاطئة'}</p>${opts(t,1)}${ytBox(ytQall(t.i))}`).join('')}`;return;
  }
  const t=X.items[X.c],show=X.mode=='p'&&t.a!==null,last=X.c==X.items.length-1;
  b.innerHTML=`<div class="row" style="justify-content:space-between;align-items:center"><b>سؤال ${X.c+1} من ${X.items.length}${X.s?`، المعيار ${X.s}`:''}</b><b id="clock"></b></div><p class="q">${QS[t.i].q}</p>${opts(t,show)}${X.mode!='p'?'':show?ytBox(ytQall(t.i)):ytOne(ytQ(t.i),'شرح فكرة السؤال في يوتيوب')}<div class="row"><button data-go="-1" ${X.c?'':'disabled'}>السابق</button>${last?'':'<button class="go" data-go="1">التالي</button>'}<button data-f>${t.f?'أزل العلامة':'ضع علامة للمراجعة'}</button><button data-end>إنهاء وعرض النتيجة</button></div><div class="grid">${X.items.map((q,i)=>`<button data-j="${i}" aria-label="سؤال ${i+1}" class="${q.f?'f':q.a!==null?'a':''} ${i==X.c?'c':''}">${i+1}</button>`).join('')}</div><button data-x style="border:0">الخروج دون حفظ</button>`;
  if(X.end){const f=()=>{const s=Math.round((X.end-Date.now())/1e3);if(s<=0){clearInterval(tick);return finish()}const c=$('clock');if(c)c.textContent=`بقي ${s/60|0}:${String(s%60).padStart(2,'0')}`};tick=setInterval(f,1e3);f()}
}
$('ex').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if('m'in d)return start('m');if(d.s)return start('p',+d.s);
  if('x'in d){X=null;keep();draw();return scrollTo(0,0)}
  if('end'in d){const n=X.items.filter(t=>t.a===null).length;if(n&&!b.sure){b.sure=1;b.textContent=`بقي ${n} بلا إجابة. اضغط مرة أخرى للإنهاء`;return}return finish()}
  if(d.k)X.items[X.c].a=+d.k;if('f'in d)X.items[X.c].f^=1;if(d.go)X.c+=+d.go;if(d.j)X.c=+d.j;
  keep();draw();
};

all('[data-to]').forEach(a=>a.onclick=e=>{e.preventDefault();$(a.dataset.to).scrollIntoView()});

// views
const route=()=>{
  let h=location.hash.slice(1);if(!$('v-'+h))h='ask';
  all('.v').forEach(v=>v.hidden=v.id!='v-'+h);
  all('nav a').forEach(a=>{const t=a.hash.slice(1),on=t==h||(t=='home'&&/^(s\d+|tot|world|gist|guide)$/.test(h));a.classList.toggle('on',on);});
  $('foot').hidden=h=='ask';if(h=='ask')ask();if(h=='home')home();if(h=='exam')draw();scrollTo(0,0);
};
all('.v[id^="v-s"] h2').forEach(h=>{const n=+h.closest('.v').id.slice(3);h.insertAdjacentHTML('beforebegin',`<div class="pick" style="margin-bottom:22px">${NAMES.map((x,i)=>`<a class="btn ${i+1==n?'go':''}" style="padding:4px 14px" href="#s${i+1}" aria-label="المعيار ${i+1}: ${x}">${i+1}</a>`).join('')}</div>`)});
all('.v[id^="v-s"],#v-tot,#v-gist,#v-guide').forEach(v=>{const L=ytFind([v.innerHTML]),e=[...v.querySelectorAll('.end')].pop();if(!L.length)return;const h=`<details class="ytd"><summary>فيديوهات يوتيوب لهذه الصفحة (${L.length})</summary>${L.map(n=>ytRow(n)).join('')}</details>`;e?e.insertAdjacentHTML('beforebegin',h):v.querySelector('.w').insertAdjacentHTML('beforeend',h)});
ends();cards();route();addEventListener('hashchange',route);
}
