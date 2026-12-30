/* مصحح التعبير: قواعد الوحدات الأربع بشرح عربي، مع مدقق Harper المفتوح (Apache-2.0) للإملاء.
   يعمل كله داخل الجهاز، ولا يُرسل ما تكتبه الطالبة إلى أي مكان.
   check(text) تعيد: [{a,b,bad,fix:[...],type,msg}] ، حيث a,b موضع الخطأ في النص */
const Correct=(()=>{
const REG='add ask bake clean change close color cook dance decorate design discuss enjoy explore fetch fill finish focus follow help improve invite join jump learn listen live look love like measure melt mix move need open paint play pour practice prefer prepare relax remember rest roll smell start stay stir stop study talk taste travel try turn use visit wait walk want wash watch work exercise skip train create collect build:built become:became begin:began bring:brought buy:bought choose:chose cut:cut do:did draw:drew dream drink:drank drive:drove eat:ate feel:felt find:found fly:flew forget:forgot get:got give:gave go:went have:had keep:kept know:knew leave:left lose:lost make:made meet:met put:put read:read ride:rode run:ran say:said see:saw sell:sold send:sent sing:sang sit:sat sleep:slept speak:spoke spend:spent swim:swam take:took teach:taught tell:told think:thought throw:threw understand:understood wake:woke wear:wore win:won write:wrote'.split(' ');
const V={},F={};
for(const r of REG){const [b,p]=r.split(':'),e=/e$/.test(b),cy=/[^aeiou]y$/.test(b),dbl=/^(cut|get|put|run|sit|swim|win|begin|stir|stop|skip|forget|jog)$/.test(b);
 const s=b==='have'?'has':cy?b.slice(0,-1)+'ies':/(s|x|sh|ch|o)$/.test(b)?b+'es':b+'s',ing=dbl?b+b.slice(-1)+'ing':e&&!/ee$/.test(b)?b.slice(0,-1)+'ing':b+'ing',past=p||(e?b+'d':cy?b.slice(0,-1)+'ied':dbl?b+b.slice(-1)+'ed':b+'ed');
 V[b]={s,ing,past};for(const [w,t] of [[past,'past'],[ing,'ing'],[s,'s'],[b,'base']])F[w]={b,t}}
for(const w of ['am','is','are','was','were','been'])F[w]={b:'be',t:'be'};
const NOUNY=/^(dance|paint|work|sleep|drink|walk|run|cook|design|ride|play|study|travel|love|color|train|exercise|dream)$/;
const PL='year month week day hour minute book friend window wall chair picture toy game color colour lesson school teacher student egg apple vegetable fruit car room bed cushion shelf screen door movie story model photo shape cat dog bird flower tree brother sister cousin meal glass cup bottle idea thing job team club'.split(' ');
const plural=n=>n==='shelf'?'shelves':/[^aeiou]y$/.test(n)?n.slice(0,-1)+'ies':/(s|x|sh|ch)$/.test(n)?n+'es':n+'s';
const CAP='monday tuesday wednesday thursday friday saturday sunday january february april june july august september october november december english arabic saudi riyadh jeddah makkah ramadan'.split(' ');
const M={will:'بعد will أو won’t يأتي الفعل كما هو، دون أي إضافة.',may:'بعد may أو might يأتي الفعل كما هو، دون أي إضافة.',should:'بعد should أو shouldn’t يأتي الفعل كما هو، دون أي إضافة.',better:'بعد had better أو had better not يأتي الفعل كما هو.',to:'بعد to يأتي الفعل كما هو: to go, to eat',dont:'بعد don’t أو doesn’t أو didn’t يعود الفعل إلى أصله.',can:'بعد can يأتي الفعل كما هو، دون أي إضافة.'};
const G='قواعد',W='صياغة',P='علامات الكتابة',S='إملاء';
function rules(src){const t=src.replace(/’/g,"'"),o=[],add=(a,b,fix,type,msg)=>o.push({a,b,bad:src.slice(a,b),fix:[].concat(fix),type,msg});
 const each=(re,f)=>{for(const m of t.matchAll(re))f(m,m.index)};
 const ws=[...t.matchAll(/[A-Za-z']+/g)].map(m=>({w:m[0].toLowerCase(),a:m.index,b:m.index+m[0].length})),gapOk=i=>/^\s+$/.test(t.slice(ws[i].b,ws[i+1]?.a??ws[i].b));
 const pastTime=/\b(yesterday|ago|last (week|month|year|night|summer|friday|saturday|sunday|monday|tuesday|wednesday|thursday))\b/i.test(t);
 ws.forEach((x,i)=>{const n=ws[i+1],n2=ws[i+2],pv=ws[i-1]?.w;if(!n||!gapOk(i))return;const f=F[n.w];
  /* أداة ثم فعل: يعود الفعل إلى أصله */
  let k=null;if(/^(will|won't|i'll|we'll|you'll|he'll|she'll|they'll|it'll)$/.test(x.w))k='will';else if(/^(may|might)$/.test(x.w))k='may';else if(/^(should|shouldn't)$/.test(x.w))k='should';else if(x.w==='better'&&/^(had|.*'d)$/.test(pv||''))k='better';else if(/^(can|can't|cannot)$/.test(x.w))k='can';else if(/^(don't|doesn't|didn't)$/.test(x.w))k='dont';else if(x.w==='to'&&/^(going|want|wants|need|needs|like|likes|love|loves|forget|started|start|have|has|try|learn)$/.test(pv||''))k='to';
  if(k){let v=n,g=f;if(/^(not|always|never|also|really)$/.test(n.w)&&n2&&gapOk(i+1)){v=n2;g=F[n2.w]}
   if(g&&g.t!=='base'&&g.b!==v.w&&!(k==='to'&&g.t==='ing'&&/^\s+(pool|class|lessons?|club|room|school)/i.test(t.slice(v.b))))add(v.a,v.b,g.b,G,M[k]);return}
  if(x.w==='because'&&n.w==='is'){add(x.a,n.b,src.slice(x.a,x.b)+' it is',W,'الجملة ينقصها الفاعل. نقول because it is أي لأنه.');return}
  if(x.w==='there'&&n.w==='is'&&n2&&/^(many|two|three|four|five|six|seven|eight|nine|ten|some)$/.test(n2.w)&&PL.some(p=>t.slice(n2.b).toLowerCase().trim().startsWith(p))){add(n.a,n.b,'are',G,'مع الجمع نقول There are.');return}
  if(/^(two|three|four|five|six|seven|eight|nine|ten|many)$/.test(x.w)&&PL.includes(n.w)&&!(n2&&/^(old|one)$/.test(n2.w)&&0)){add(n.a,n.b,plural(n.w),G,'العدد أكثر من واحد، فنستخدم الجمع.');return}
  if(/^(more|most)$/.test(x.w)&&/^(better|best|bigger|smaller|nicer|happier|easier|taller|faster)$/.test(n.w)){add(x.a,n.b,n.w,W,'كلمة '+n.w+' فيها معنى المقارنة، فلا نحتاج '+x.w+'.');return}
  if(!f)return;
  if(x.w==='i'&&0)return;
  if(pv==='i'&&x.w==='am'&&f.t==='base'){add(x.a,n.b,n.w,G,'لا نضع am قبل الفعل في أصله. نقول I like دون am.');return}
  if(/^(started|start|enjoy|enjoys|like|likes|love|loves)$/.test(x.w)&&f.t==='base'&&!(NOUNY.test(n.w)&&!/^(started|start)$/.test(x.w))&&pv!=='would'){add(n.a,n.b,[V[n.w].ing],G,'بعد '+(/start/.test(x.w)?'started':x.w)+' نضيف ing إلى الفعل: '+n.w+' → '+V[n.w].ing);return}
  const mod=/^(will|won't|can|can't|may|might|should|shouldn't|do|does|did|don't|let|help|helps|make|makes|made|see|watch|hear|to)$/.test(pv||'');
  if(/^(i|we|they|you|he|she|it)$/.test(x.w)&&!mod){
   if(pastTime&&(f.t==='base'||f.t==='s')&&!/^(like|love|want|need|know|prefer|have|enjoy)$/.test(f.b)&&V[f.b].past!==n.w&&!t.slice(0,x.a).toLowerCase().includes('because')){add(n.a,n.b,V[f.b].past,G,'الجملة عن وقت مضى، فالفعل ماضٍ: '+f.b+' → '+V[f.b].past);return}
   if(/^(he|she|it)$/.test(x.w)&&f.t==='base'&&!/^(read|cut|put)$/.test(n.w)&&!(x.w==='it'&&n.w==='like')){add(n.a,n.b,V[n.w].s,G,'مع he أو she أو it نضيف s إلى الفعل: '+n.w+' → '+V[n.w].s);return}
   if(/^(i|we|they|you)$/.test(x.w)&&f.t==='s'){add(n.a,n.b,f.b,G,'مع I أو you أو we أو they لا نضيف s إلى الفعل: '+n.w+' → '+f.b);return}
   if(f.b==='be'&&(x.w==='i'&&/^(is|are|were)$/.test(n.w)||/^(we|they|you)$/.test(x.w)&&/^(is|am|was)$/.test(n.w)||/^(he|she|it)$/.test(x.w)&&/^(are|am|were)$/.test(n.w))){const past=/w/.test(n.w[0]);add(n.a,n.b,x.w==='i'?(past?'was':'am'):/^(we|they|you)$/.test(x.w)?(past?'were':'are'):past?'was':'is',G,'نختار حسب الفاعل: '+(x.w==='i'?'I':x.w)+' → '+(x.w==='i'?(past?'was':'am'):/^(we|they|you)$/.test(x.w)?(past?'were':'are'):past?'was':'is'))}}
 });
 each(/\blot of\b/gi,(m,i)=>{if(!/\b(a|whole)\s+$/i.test(t.slice(0,i)))add(i,i+m[0].length,'a lot of',W,'نقول a lot of، ولا ننسى حرف a.')});
 for(const c of CAP)each(new RegExp('\\b'+c+'s?\\b','g'),(m,i)=>add(i,i+m[0].length,m[0][0].toUpperCase()+m[0].slice(1),P,'الأيام والشهور واللغات والمدن تبدأ بحرف كبير.'));
 each(/(^|\s)i(?=\s|'|[.,!?]|$)/g,(m,i)=>{const a=i+m[1].length;add(a,a+1,'I',P,'كلمة I (أنا) تُكتب دائماً بحرف كبير.')});
 each(/([.!?]\s+|^\s*)([a-z])([a-z']*)/g,(m,i)=>{const a=i+m[1].length;if(m[2]+m[3]!=='i')add(a,a+1+m[3].length,m[2].toUpperCase()+m[3],P,'أول كلمة في الجملة تبدأ بحرف كبير.')});
 each(/ {2,}/g,(m,i)=>{if(i&&i+m[0].length<t.length)add(i,i+m[0].length,' ',P,'مسافة واحدة تكفي بين الكلمتين.')});
 return o}
let H;const load=()=>H=H||(async()=>{const [m,b]=await Promise.all([import('./harper/index.js'),import('./harper/slimBinary.js')]);const l=new m.LocalLinter({binary:b.slimBinary,dialect:m.Dialect.American});await l.setup();return l})().catch(e=>{H=null;throw e});
const KIND={Spelling:[S,'هذه الكلمة ليست مكتوبة بشكل صحيح. اختاري الكلمة التي تقصدينها.'],Typo:[S,'خطأ في الكتابة.'],Agreement:[G,'الفعل لا يناسب الفاعل.'],Grammar:[G,'تركيب الجملة هنا غير صحيح. هذه الصيغة أصح.'],Capitalization:[P,'هذه الكلمة تبدأ بحرف كبير.'],Punctuation:[P,'علامة الترقيم هنا تحتاج إلى تعديل.'],Repetition:[W,'الكلمة مكررة.'],BoundaryError:[S,'انتبهي إلى الكلمات الملتصقة أو المفصولة.'],Usage:[W,'الأفضل أن نقولها هكذا.'],WordChoice:[W,'توجد كلمة أنسب هنا.'],Nonstandard:[W,'هذه الصيغة غير مستخدمة في الكتابة الصحيحة.'],Miscellaneous:[W,'الأفضل أن نكتبها هكذا.'],Eggcorn:[W,'العبارة الصحيحة مختلفة قليلاً.'],Malapropism:[W,'توجد كلمة أنسب هنا.']};
async function check(text,{noPeriod}={}){let o=rules(text),ready=true;
 if(/[A-Za-z]/.test(text))try{const l=await load();for(const x of await l.lint(text.replace(/’/g,"'"),{language:'plaintext'})){const s=x.span(),bad=text.slice(s.start,s.end),k=KIND[x.lint_kind()];if(!k)continue;
   if(x.lint_kind()==='Spelling'&&/^[A-Z]/.test(bad)&&/[^.!?\s]\s*$/.test(text.slice(0,s.start)))continue; /* اسم شخص أو مكان */
   if(/^(ok|lujain|kai|origami|mutabbaq|kabsa|sadu)$/i.test(bad))continue;
   const name=x.lint_kind()==='Spelling'&&/^[A-Z]/.test(bad);
   const fix=x.suggestions().filter(z=>z.kind()===0||z.kind()===1).map(z=>z.kind()===1?'':z.get_replacement_text()).slice(0,3);if(!fix.length)continue;
   const art=/indefinite article/i.test(x.message());o.push({a:s.start,b:s.end,bad,fix,type:art?G:k[0],msg:name?'هل هذه الكلمة اسم شخص أو مكان؟ إذن اتركيها كما هي. وإلا فاختاري الكلمة التي تقصدينها.':art?'نستخدم an قبل كلمة تبدأ بصوت متحرك مثل: an apple. ونستخدم a قبل غيرها مثل: a book':k[1]})}}catch(e){ready=false}
 /* عند التداخل نقدّم شرح قواعد الوحدات */
 const r=[];for(const x of o)if(!r.some(y=>x.a<y.b&&y.a<x.b))r.push(x);
 const e=text.trimEnd();if(e&&!noPeriod&&!/[.!?]["”]?$/.test(e))r.push({a:e.length,b:e.length,bad:'',fix:['.'],type:P,msg:'ضعي نقطة في آخر الجملة.'});
 if(/[\u0600-\u06FF]/.test(text))r.push({a:0,b:0,bad:'',fix:[],type:P,msg:'توجد حروف عربية. غيّري لوحة المفاتيح إلى الإنجليزية.'});
 return {list:r.sort((x,y)=>x.a-y.a),ready}}
return {check,load,rules}})();
