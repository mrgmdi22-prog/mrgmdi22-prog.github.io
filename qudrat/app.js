(function(){
"use strict";
var $=function(i){return document.getElementById(i)}, L=["أ","ب","ج","د"], ROUND=10;
var NAME={an:"التناظر اللفظي",co:"إكمال الجمل",er:"الخطأ السياقي",rd:"استيعاب المقروء",od:"المفردة الشاذة",qm:"المسائل الحسابية",cmp:"المقارنات",fig:"أسئلة الرسومات"};
var HINT={an:"اختر الزوج الذي بين كلمتيه العلاقة نفسها.",co:"اختر ما يكمل الفراغ ويستقيم به المعنى.",er:"في الجملة كلمة تُفسد المعنى. ما هي؟",rd:"اقرأ النص، ثم أجب. وارجع إليه متى شئت.",od:"ثلاث كلمات يجمعها معنى واحد. ما المختلفة؟",qm:"",cmp:"قارن بين القيمتين.",fig:"اضغط على الرسم لتكبيره."};
var KN={mix:"منوّع",quant:"كمّي",verbal:"لفظي"};
if(typeof QB==="undefined"||typeof QQ==="undefined"){ $("goT").textContent="أعد المحاولة"; $("go").disabled=false; $("go").onclick=function(){location.reload()}; $("msg").hidden=false; $("msg").textContent="تعذّر تحميل الأسئلة. تأكد من اتصالك بالإنترنت."; return; }

function ar(n){return String(n).replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d]})}
function esc(s){return String(s).replace(/[&<>]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})}
function qs(n){return n===1?"سؤال واحد":n===2?"سؤالان":n<=10?ar(n)+" أسئلة":(n%100>=11||n%100===0?ar(n)+(n%100?" سؤالاً":" سؤال"):ar(n)+(n%100<=2?" سؤال":" أسئلة"))}
// تنسيق الرياضيات: كسور مكدسة وجذور وأرقام عربية (كما في صفحة الكمّي)
var VF={"½":"1⁄2","¼":"1⁄4","¾":"3⁄4","⅓":"1⁄3","⅔":"2⁄3","⅕":"1⁄5","⅙":"1⁄6","⅛":"1⁄8"};
function fmt(h){
  return h.split(/(<[^>]+>)/).map(function(t){
    if(t.charAt(0)==="<") return t;
    t=t.replace(/(\d?)([½¼¾⅓⅔⅕⅙⅛])/g,function(m,d,c){return d+(d?"\u202F":"")+VF[c]});
    t=t.replace(/([0-9ء-ي.]+)⁄([0-9]+(?:\.[0-9]+)?|[ء-ي](?![ء-ي]))/g,function(m,a,b){return "\u0001"+a+"\u0002"+b+"\u0003"});
    t=t.replace(/(\d),(?=\d{3})/g,"$1٬").replace(/(\d)\.(?=\d)/g,"$1٫");
    t=t.replace(/(\d)([√∛])/g,"$1\u202F$2");
    t=t.replace(/([√∛])(\([^()]*\)|[0-9\u0621-\u064A.,]+)/g,function(m,r,x){if(x.charAt(0)==="(")x=x.slice(1,-1);return "\u0004"+r+"\u0005"+x+"\u0006"});
    t=ar(t);
    return t.replace(/\u0004/g,'<span class="rt">').replace(/\u0005/g,'<span>').replace(/\u0006/g,'</span></span>').replace(/\u0001/g,'<span class="fr"><i>').replace(/\u0002/g,'</i><i>').replace(/\u0003/g,'</i></span>');
  }).join("");
}
// حلقة دائرية: النسبة من 0 إلى 1، والسماكة، واللون، والنص في الوسط
function ring(p,w,col,txt){
  var R=50-w/2, C=2*Math.PI*R, v=p>0?Math.max(p,.015):0;
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="r-t" cx="50" cy="50" r="'+R+'" fill="none" stroke-width="'+w+'"/>'+(v?'<circle class="r-v" cx="50" cy="50" r="'+R+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="'+(p>=1?"butt":"round")+'" stroke-dasharray="'+C.toFixed(2)+'" stroke-dashoffset="'+(C*(1-Math.min(v,1))).toFixed(2)+'" transform="rotate(-90 50 50)"/>':'')+'</svg>'+(txt!=null?'<span class="ringv">'+txt+'</span>':'');
}
function fillIn(el){ // تمتلئ الحلقة بحركة هادئة
  var c=el.querySelector(".r-v"); if(!c) return; var t=c.getAttribute("stroke-dashoffset"); c.style.transition="none"; c.setAttribute("stroke-dashoffset",c.getAttribute("stroke-dasharray")); c.getBoundingClientRect(); c.style.transition=""; c.setAttribute("stroke-dashoffset",t);
}
function dots(end){return list.map(function(q,i){var a=ans[i], c=a==null?"":a===q.a?"y":"n"; return '<i class="'+c+(!end&&i===cur?" cur":"")+'">'+(end?(c==="y"?"✓":"✕"):"")+'</i>'}).join("")}
function hash(s){var h=5381;for(var i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;return h.toString(36)}

// بنك واحد من البنكين
var ALL=[], MAP={};
QB.Q.forEach(function(q,i){
  if(q.t==="rd"&&!QB.P[q.p]) return;
  ALL.push({id:"v"+hash(q.t+(q.p||"")+q.q+q.o.join("|")),k:"verbal",t:q.t,q:esc(q.q),o:q.o.map(esc),a:q.a,r:esc(q.r),x:q.x.map(esc),p:q.p||"",old:i});
});
QQ.Q.forEach(function(q){
  ALL.push({id:"q"+q.s+"-"+q.n,k:"quant",t:q.f?"fig":q.o[0]==="القيمة الأولى أكبر"?"cmp":"qm",q:fmt(q.q),o:q.o.map(fmt),a:q.a,r:fmt(q.r),x:q.x.map(fmt),nt:q.nt?fmt(q.nt):"",img:q.f?"../qudrat-q/p"+("00"+q.p).slice(-3)+".jpg":"",old:q.s+"-"+q.n});
});
ALL.forEach(function(q){MAP[q.id]=q});

// الحفظ في الجهاز. ما حلّه الطالب في الصفحات السابقة يبقى محسوباً
function get(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var KEY="qudrat-app-v1", S=get(KEY);
if(!S||typeof S!=="object"||!S.a){
  S={a:{},kind:"mix",last:null};
  var o1=get("qquant-v2"), o2=get("qudrat-seen")||{};
  ALL.forEach(function(q){
    if(q.k==="quant"){var r=o1&&o1.a&&o1.a[q.old]; if(r) S.a[q.id]=r.ok?1:0}
    else if(o2[q.old]) S.a[q.id]=1;
  });
}
if(!KN[S.kind]) S.kind="mix";
function save(){put(KEY,S)}
function wrongList(){return ALL.filter(function(q){return S.a[q.id]===0})}

function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
// الجديد أولاً، ثم ما أخطأ فيه، ثم ما أتقنه
function rank(q){var s=S.a[q.id];return s===undefined?0:s===0?1:2}
function pick(t,n,used){
  var pool=shuffle(ALL.filter(function(q){return q.t===t})).sort(function(a,b){return rank(a)-rank(b)}), out=[];
  function add(q){var k=q.q+q.o.join(); if(out.length<n&&!used[k]){used[k]=1;out.push(q)}}
  if(t!=="rd"){pool.forEach(add);return out}
  // المقروء: أسئلة النص الواحد متتالية
  while(out.length<n){
    var f=pool.find(function(q){return !used[q.q+q.o.join()]}); if(!f) break;
    pool.filter(function(q){return q.p===f.p}).forEach(add);
  }
  return out;
}
function build(kind){
  var u={}, r=[], last=Math.random()<.12;
  var v=kind==="verbal"?{an:3,co:2,er:2,rd:3}:{an:2,co:1,er:1,rd:1}, m=kind==="quant"?{qm:6,cmp:2,fig:2}:{qm:3,cmp:1,fig:1};
  if(last&&kind==="verbal"){v.an=2;v.od=1}
  if(NAME[kind]) return pick(kind,ROUND,u);
  if(kind==="mix"&&Math.random()<.5){v.an=1;v.rd=2}
  var A=[],B=[];
  if(kind!=="quant") ["an","co","er","od","rd"].forEach(function(t){if(v[t])A=A.concat(pick(t,v[t],u))});
  if(kind!=="verbal"){["qm","cmp","fig"].forEach(function(t){B=B.concat(pick(t,m[t],u))}); B=shuffle(B)}
  return r.concat(B,A);
}

var list=[],ans=[],cur=0,kind="mix",review=false;
function view(id){["home","quiz","res"].forEach(function(x){$(x).hidden=x!==id});window.scrollTo(0,0)}
function inApp(){return history.state&&history.state.in}
function enter(){if(!inApp()) history.pushState({in:1},"")}
function leave(){if(inApp()) history.back(); else home()}
window.addEventListener("popstate",function(){ $("zoom").hidden=true; if(inApp()&&list.length&&S.last) resume(); else home()});

var skip=false;
function home(){
  view("home");
  [].forEach.call(document.querySelectorAll(".seg button"),function(b){b.setAttribute("aria-pressed",b.dataset.k===S.kind)});
  var w=wrongList().length, d=0, by={}, l=skip?null:S.last;
  ALL.forEach(function(q){var g=by[q.t]=by[q.t]||{n:0,c:0,d:0}, v=S.a[q.id]; g.n++; if(v!==undefined){d++;g.d++} if(v===1)g.c++});
  var got=l?l.ans.filter(function(x){return x!==null}).length:0;
  $("go").disabled=false; $("goT").textContent=l?"أكمل":"ابدأ"; $("goS").textContent=l?"السؤال "+ar(l.cur+1)+" من "+ar(l.ids.length):ar(ROUND)+" أسئلة";
  $("dring").innerHTML=ring(l?got/l.ids.length:1,5.5,l?"#F2AE3C":"#F6CE82"); fillIn($("dring"));
  $("fresh").hidden=!l;
  $("c1").innerHTML=ring(d/ALL.length,9,"#2C9C8B",ar(d)); $("c2").innerHTML=S.r&&S.r.n?ring(S.r.c/S.r.n,9,"#3FA66B",ar(Math.round(S.r.c/S.r.n*100))+"٪"):ring(0,9,"","—");
  $("c3").innerHTML=ring(w?1:0,9,"#F0A35A",ar(w)); $("wrongs").disabled=!w; $("wl").textContent=w?"راجع أخطائي":"أخطائي";
  $("chips").innerHTML=["qm","cmp","fig","an","co","er","rd"].map(function(t){var g=by[t],p=g.c/g.n; return '<button class="c-'+t+'" data-t="'+t+'"><span class="circ">'+ring(p,10,"var(--tc)",g.d?ar(g.c&&p<.01?1:Math.floor(p*100))+"٪":"جديد")+'</span><span>'+NAME[t]+'</span></button>'}).join("");
}
function start(qs,k,rev){
  if(!qs.length) return;
  list=qs;ans=qs.map(function(){return null});cur=0;kind=k;review=!!rev;skip=false;enter();remember();show();
}
function remember(){S.last={ids:list.map(function(q){return q.id}),ans:ans,cur:cur,kind:kind,rev:review};save()}
function resume(){
  var l=S.last; if(!l) return home();
  list=l.ids.map(function(i){return MAP[i]}); if(list.some(function(q){return !q})){S.last=null;save();return home()}
  ans=l.ans;cur=l.cur;kind=l.kind;review=l.rev;enter();show();
}
var shownP=null;
function show(){
  var q=list[cur], done=ans[cur]!==null; view("quiz");
  $("quiz").className="screen quiz c-"+q.t+(done?" ans":"");
  meter();
  $("sec").textContent=NAME[q.t]; $("hint").textContent=HINT[q.t]; $("hint").hidden=!HINT[q.t];
  $("passage").hidden=!q.p; if(q.p){$("passage").textContent=QB.P[q.p]; if(shownP!==q.p)$("passage").scrollTop=0} shownP=q.p;
  $("q").className="q"+(q.t==="an"?" an":""); $("q").innerHTML=q.q;
  $("fig").hidden=!q.img; if(q.img) $("figi").src=q.img; else $("figi").removeAttribute("src");
  paint();
  var n=list[cur+1]; if(n&&n.img){new Image().src=n.img}
}
function meter(){
  var n=ans.filter(function(x){return x!==null}).length;
  $("dots").innerHTML=dots(); $("count").innerHTML=ring(n/list.length,9,"var(--tc)",ar(cur+1));
  $("count").setAttribute("aria-label","السؤال "+ar(cur+1)+" من "+ar(list.length));
}
function paint(){
  var q=list[cur], a=ans[cur], done=a!==null;
  $("opts").innerHTML=q.o.map(function(o,i){
    var c="",t=""; if(done&&i===q.a){c=" ok";t="<em>✓ الصحيحة</em>"}else if(done&&i===a){c=" bad";t="<em>✕ اختيارك</em>"}
    return '<button class="opt'+c+'" data-i="'+i+'"'+(done?" disabled":"")+'><span class="l">'+L[i]+'</span><span>'+o+'</span>'+t+'</button>'}).join("");
  $("foot").hidden=!done; $("next").textContent=cur===list.length-1?"النتيجة":"التالي";
  if(!done){$("exp").innerHTML="";return}
  var h='<div class="exp"><h3 class="'+(a===q.a?"y":"no")+'">'+(a===q.a?"أحسنت، إجابة صحيحة":"ليست هي، والصحيحة ("+L[q.a]+")")+'</h3>';
  h+='<div class="why"><b>لماذا ('+L[q.a]+') صحيحة؟</b>'+q.r+'</div><h4>ولماذا الخيارات الأخرى خطأ؟</h4><ul class="wr">';
  var idx=[0,1,2,3].filter(function(i){return i!==q.a}).sort(function(x,y){return (y===a)-(x===a)});
  h+=idx.map(function(i){return '<li'+(i===a?' class="me"':'')+'><b>('+L[i]+') '+q.o[i]+'</b>'+q.x[i]+'</li>'}).join("");
  $("exp").innerHTML=h+'</ul>'+(q.nt?'<div class="nt">ملاحظة: '+q.nt+'</div>':'')+'</div>';
}
$("opts").onclick=function(e){
  var b=e.target.closest(".opt"); if(!b||ans[cur]!==null) return;
  var q=list[cur], i=+b.dataset.i, ok=i===q.a; ans[cur]=i; S.a[q.id]=ok?1:0; S.r=S.r||{n:0,c:0}; S.r.n++; if(ok) S.r.c++;
  // إبقاء الصفحات السابقة على علم بما حُلّ هنا
  if(q.k==="quant"){var o=get("qquant-v2")||{a:{},p:{},last:null}; o.a=o.a||{}; o.a[q.old]={ok:ok,c:i}; put("qquant-v2",o)}
  else {var s=get("qudrat-seen")||{}; s[q.old]=1; put("qudrat-seen",s)}
  remember(); $("quiz").classList.add("ans"); meter(); paint();
  setTimeout(function(){var x=document.querySelector(".exp"); if(x&&x.getBoundingClientRect().top>innerHeight*.45) x.scrollIntoView({behavior:"smooth",block:"start"})},350);
};
$("next").onclick=function(){
  if(ans[cur]===null) return;
  if(cur<list.length-1){cur++;remember();show();$("q").focus({preventScroll:true})} else result();
};
function result(){
  var c=0,by={}; list.forEach(function(q,i){var g=by[q.t]=by[q.t]||{n:0,c:0}; g.n++; if(ans[i]===q.a){c++;g.c++}});
  S.last=null;save();view("res");
  var n=list.length,p=Math.round(c/n*100);
  $("ring").innerHTML=ring(c/n,9,p>=65?"#3FA66B":"#F0A53A",ar(c)+" من "+ar(n)); fillIn($("ring")); $("rdots").innerHTML=dots(true);
  $("rt").textContent=p===100?"ممتاز! كلها صحيحة":p>=80?"ممتاز":p>=60?"جيد، واصل":"بداية طيبة، واصل";
  var ks=Object.keys(by), weak=ks.filter(function(t){return by[t].c<by[t].n}).sort(function(a,b){return by[a].c/by[a].n-by[b].c/by[b].n||(by[b].n-by[b].c)-(by[a].n-by[a].c)})[0];
  $("rl").textContent=weak&&ks.length>1?"ركّز على: "+NAME[weak]:weak?"أعد أخطاءك حتى تتقنها.":"انتقل إلى جولة جديدة.";
  $("rows").innerHTML=ks.length>1?ks.map(function(t){return '<div class="s c-'+t+'"><span class="circ">'+ring(by[t].c/by[t].n,10,"var(--tc)",ar(by[t].c)+" من "+ar(by[t].n))+'</span><span>'+NAME[t]+'</span></div>'}).join(""):"";
  var bad=list.filter(function(q,i){return ans[i]!==q.a}), k=kind, left=wrongList();
  var more=function(){if(review){if(left.length) start(shuffle(left).slice(0,ROUND),k,true); else start(build(S.kind),S.kind)} else start(build(k),k)};
  $("r1").textContent=review?(left.length?"تابع أخطائي ("+ar(left.length)+")":"جولة جديدة"):"جولة جديدة"; $("r1").onclick=more;
  $("r2").hidden=!bad.length&&!(weak&&ks.length>1); 
  $("r2").textContent=bad.length===1?"أعد السؤال الذي أخطأت فيه":"أعد ما أخطأت فيه ("+ar(bad.length)+")"; $("r2").onclick=function(){start(bad,k,review)};
  $("share").href="https://wa.me/?text="+encodeURIComponent("أجبت عن "+ar(c)+" من "+ar(n)+" في تطبيق القدرات. جرّب جولة: https://ahmedchoices.com/qudrat/");
}
$("r3").onclick=leave; $("quit").onclick=leave;
function fresh(){start(build(S.kind),S.kind)}
$("go").onclick=function(){if(S.last&&!skip) resume(); else fresh()};
$("fresh").onclick=fresh;
$("wrongs").onclick=function(){start(shuffle(wrongList()).slice(0,ROUND),S.kind,true)};
document.querySelector(".seg").onclick=function(e){var b=e.target.closest("button"); if(!b) return; S.kind=b.dataset.k; skip=true; save(); home()};
$("chips").onclick=function(e){var b=e.target.closest("button"); if(b) start(build(b.dataset.t),b.dataset.t)};
$("fig").onclick=function(){$("zimg").src=$("figi").src;$("zoom").hidden=false;$("zx").focus()};
$("zoom").onclick=function(){$("zoom").hidden=true};
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"){$("zoom").hidden=true;return}
  if($("quiz").hidden||!$("zoom").hidden) return;
  var b=e.key>="1"&&e.key<="4"&&$("opts").children[+e.key-1]; if(b) b.click();
});
// الإضافة إلى شاشة الجوال
var standalone=matchMedia("(display-mode: standalone)").matches||navigator.standalone, prompt=null, ios=/iPhone|iPad|iPod/.test(navigator.userAgent);
if(ios&&!standalone) $("inst").hidden=false;
addEventListener("beforeinstallprompt",function(e){e.preventDefault();prompt=e;$("inst").hidden=false});
addEventListener("appinstalled",function(){$("inst").hidden=true});
$("inst").onclick=function(){
  if(prompt){prompt.prompt();prompt=null;$("inst").hidden=true;return}
  $("instTip").textContent="اضغط زر المشاركة في المتصفح، ثم اختر «إضافة إلى الشاشة الرئيسية»."; $("instTip").hidden=!$("instTip").hidden;
};
if(inApp()&&S.last) resume(); else home();
})();
