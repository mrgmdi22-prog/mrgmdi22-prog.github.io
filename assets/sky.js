/* سماء الباحة اليوم — الحساب الفلكي بمكتبة Astronomy Engine (MIT)، والطقس من MET Norway (CC BY 4.0) */
(function(){
  var LAT=20.0129, LON=41.4677, ELEV=2150, TZ=3*36e5, DAY=864e5;
  var box=document.getElementById('skyToday'); if(!box||!window.Astronomy) return;
  var A=window.Astronomy, obs=new A.Observer(LAT,LON,ELEV);
  var AR='ar-SA-u-ca-gregory-nu-arab', EN='en-GB';
  var $=function(id){return document.getElementById(id);};
  function bi(ar,en){return '<span class="ar">'+ar+'</span><span class="en">'+en+'</span>';}
  function f(d,loc,o){o.timeZone='Asia/Riyadh';return new Intl.DateTimeFormat(loc,o).format(d);}
  function date(d,o){return bi(f(d,AR,o),f(d,EN,o));}
  function clock(d){var o={hour:'numeric',minute:'2-digit',hour12:true};return bi(f(d,AR,o),f(d,'en-US',o));}
  function num(n){return bi(Number(n).toLocaleString('ar-SA-u-nu-arab'),Number(n).toLocaleString('en-US'));}
  function arn(n){return Number(n).toLocaleString('ar-SA-u-nu-arab');}
  function dayNo(d){return Math.floor((+d+TZ)/DAY);}               // رقم اليوم بتوقيت السعودية
  function midnight(n){return new Date(n*DAY-TZ);}
  function sun(dir,from){var r=A.SearchRiseSet('Sun',obs,dir,from,1.5);return r&&r.date;}

  var now=new Date(), today=dayNo(now);
  var rise=sun(1,midnight(today)), set=sun(-1,midnight(today));
  var nightNo=now<rise?today-1:today;                              // قبل الشروق تبقى «الليلة» ليلة الأمس

  function night(n){
    var ss=sun(-1,midnight(n)), sr=sun(1,midnight(n+1));
    return {n:n,E:new Date(+ss+50*6e4),M:new Date((+ss + +sr)/2),D:new Date(+sr-60*6e4),ss:ss,sr:sr};
  }
  function pos(b,t){var q=A.Equator(b,t,obs,true,true);q.alt=A.Horizon(t,obs,q.ra,q.dec,'normal').altitude;return q;}
  function sep(a,b){return A.AngleBetween(a.vec,b.vec);}

  var P={Mercury:['عطارد','Mercury'],Venus:['الزهرة','Venus'],Mars:['المريخ','Mars'],Jupiter:['المشتري','Jupiter'],Saturn:['زحل','Saturn']};
  var names=Object.keys(P);

  /* ---------- القمر ---------- */
  var tonight=night(nightNo), mt=now>tonight.E&&now<tonight.sr?now:tonight.E;
  var ph=A.MoonPhase(mt), ill=Math.round(A.Illumination('Moon',mt).phase_fraction*100);
  var MN=[['محاق','New moon'],['هلال متزايد','Waxing crescent'],['تربيع أول','First quarter'],['أحدب متزايد','Waxing gibbous'],['بدر','Full moon'],['أحدب متناقص','Waning gibbous'],['تربيع أخير','Last quarter'],['هلال متناقص','Waning crescent']];
  var k=ph<7||ph>353?0:ph<83?1:ph<97?2:ph<173?3:ph<187?4:ph<263?5:ph<277?6:7;
  (function(){
    var r=24, c=Math.cos(ph*Math.PI/180), rx=Math.abs(c)*r, wax=ph<180;
    // نصف مضاء مع حد الظل البيضوي
    var d='M26 2A'+r+' '+r+' 0 0 '+(wax?1:0)+' 26 50A'+rx.toFixed(2)+' '+r+' 0 0 '+((c>0)===wax?0:1)+' 26 2Z';
    $('skMoon').innerHTML='<svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" fill="#C9D3D3"/><path d="'+d+'" fill="#FFF3CC"/><circle cx="26" cy="26" r="24" fill="none" stroke="#D9C48C" stroke-width="1.5"/></svg>';
  })();
  $('skMoonName').innerHTML=bi(MN[k][0],MN[k][1]);
  var mr=A.SearchRiseSet('Moon',obs,1,midnight(nightNo+.5),1), ms=A.SearchRiseSet('Moon',obs,-1,midnight(nightNo+.5),1);
  var up=pos('Moon',tonight.E).alt>0, mv=up?ms:mr;
  $('skMoonSub').innerHTML=bi('الإضاءة '+arn(ill)+'٪','Lit '+ill+'%')+(mv?' · '+(up?bi('يغيب ','Sets '):bi('يطلع ','Rises '))+clock(mv.date):'');
  $('skSun').innerHTML=bi('الشروق ','Sunrise ')+clock(rise)+' · '+bi('الغروب ','Sunset ')+clock(set);
  $('skDate').innerHTML=date(now,{weekday:'long',day:'numeric',month:'long'});

  /* ---------- كواكب الليلة ---------- */
  var seen=names.map(function(b){
    var e=pos(b,tonight.E).alt>8, m=pos(b,tonight.M).alt>8, d=pos(b,tonight.D).alt>8;
    if(!e&&!m&&!d) return '';
    var w=e&&d?['طوال الليل','all night']:e&&m?['حتى منتصف الليل','until midnight']:e?['بعد الغروب','after sunset']:m&&d?['من منتصف الليل إلى الفجر','midnight to dawn']:d?['قبل الفجر','before dawn']:['منتصف الليل','around midnight'];
    return '<li><b>'+bi(P[b][0],P[b][1])+'</b> '+bi(w[0],w[1])+'</li>';
  }).join('');
  if(seen) $('skPlanets').innerHTML=seen; else $('skPlanetsWrap').hidden=true;

  /* ---------- الأحداث القادمة ---------- */
  var SPAN=60, ev=[], limit=new Date(+now+SPAN*DAY);
  // n: يوم الحدث، star: مميز
  function add(n,ar,en,dar,den,star){if(n>=today) ev.push({n:n,t:bi(ar,en),d:bi(dar,den),star:star});}

  // اقترانات تُرى فعلاً من الباحة: نقيس بعد الغروب وقبل الفجر فقط
  var runs={};
  for(var i=0;i<=SPAN;i++){
    var N=night(nightNo+i);
    ['E','D'].forEach(function(w){
      var t=N[w]; if(t<now) return;
      var q={Moon:pos('Moon',t)}; names.forEach(function(b){q[b]=pos(b,t);});
      ['Moon'].concat(names).forEach(function(a,ia,all){
        for(var j=ia+1;j<all.length;j++){
          var b=all[j]; if(q[a].alt<8||q[b].alt<8) continue;
          var s=sep(q[a],q[b]); if(s>(a==='Moon'?7:2)) continue;
          var key=a+b, L=runs[key]=runs[key]||[], last=L[L.length-1], o={t:t,w:w,s:s,a:a,b:b};
          if(last&&(t-last.end)<6*DAY){last.end=t;if(s<last.s){last.t=t;last.w=w;last.s=s;}}
          else{o.end=t;L.push(o);}
        }
      });
    });
  }
  Object.keys(runs).forEach(function(key){runs[key].forEach(function(o){
    var war=o.w==='E'?'بعد الغروب':'قبل الفجر', wen=o.w==='E'?'after sunset':'before dawn', deg=Math.max(1,Math.round(o.s));
    var dar=deg===1?'درجة واحدة تقريباً':deg===2?'درجتان تقريباً':'نحو '+arn(deg)+' درجات';
    var den='about '+deg+(deg===1?' degree':' degrees');
    if(o.a==='Moon') add(dayNo(o.t),'القمر قرب '+P[o.b][0],'Moon near '+P[o.b][1],'يُرى '+war+'، وبينهما '+dar+'.','Look '+wen+'; '+den+' apart.');
    else add(dayNo(o.t),'اقتران '+P[o.a][0]+' و'+P[o.b][0],P[o.a][1]+' meets '+P[o.b][1],'يُرى '+war+'، وبينهما '+dar+'.','Look '+wen+'; '+den+' apart.',true);
  });});

  // البدر والمحاق
  var mq=A.SearchMoonQuarter(new Date(+midnight(today)));
  while(mq.time.date<limit){
    var md=mq.time.date;
    if(mq.quarter===2){
      var big=A.GeoMoon(mq.time).Length()*A.KM_PER_AU<360000;
      add(dayNo(md),big?'بدر عملاق':'اكتمال البدر',big?'Supermoon':'Full moon',big?'القمر بدر وهو قريب من الأرض، فيبدو أكبر قليلاً.':'يطلع القمر قرب وقت الغروب ويضيء الليل كله.',big?'A full moon close to Earth, so it looks slightly larger.':'Rises around sunset and shines all night.');
    }
    if(mq.quarter===0) add(dayNo(md),'المحاق','New moon','أظلم الليالي، وأحسنها لرصد النجوم.','The darkest nights, best for stargazing.');
    mq=A.NextMoonQuarter(mq);
  }

  // زخات الشهب: طول الشمس عند الذروة (J2000) حسب المنظمة الدولية للشهب
  [[283.15,'الرباعيات','Quadrantids'],[32.32,'القيثاريات','Lyrids'],[45.5,'إيتا الدلويات','Eta Aquariids'],[127,'دلتا الدلويات الجنوبية','Southern Delta Aquariids'],[140,'البرشاويات','Perseids'],[208,'الجباريات','Orionids'],[235.27,'الأسديات','Leonids'],[262.2,'التوأميات','Geminids']].forEach(function(s){
    var y=now.getUTCFullYear(), r=A.SearchSunLongitude((s[0]+0.01397*(y-2000))%360,new Date(+now-2*DAY),SPAN+2);
    if(!r) return;
    var n=Math.round((+r.date+TZ-4*36e5)/DAY), at=new Date(+midnight(n)+4*36e5);     // أقرب فجر إلى الذروة
    if(at<now) return;
    var m=A.Illumination('Moon',at).phase_fraction, dark=m<.35||pos('Moon',at).alt<0;
    var d0=midnight(n-.5), d1=midnight(n+.5);
    var nar='ليلة '+f(d0,AR,{day:'numeric'})+' إلى '+f(d1,AR,{day:'numeric',month:'long'}), nen='Night of '+f(d0,EN,{day:'numeric',month:'short'})+' to '+f(d1,EN,{day:'numeric',month:'short'});
    add(n,'ذروة شهب '+s[1],s[2]+' meteor peak',nar+'، وأحسنها قبل الفجر. '+(dark?'السماء مظلمة، وفرصة الرؤية جيدة.':'ضوء القمر يخفي الشهب الخافتة.'),nen+', best before dawn. '+(dark?'Dark sky, good conditions.':'Moonlight hides the fainter meteors.'),true);
  });

  // الخسوف (الجزئي والكلي فقط، إن كان القمر فوق أفق الباحة)
  for(var le=A.SearchLunarEclipse(now),g=0;g<3&&le.peak.date<limit;g++,le=A.NextLunarEclipse(le.peak)){
    if(le.kind==='penumbral'||pos('Moon',le.peak).alt<3) continue;
    var tot=le.kind==='total';
    add(dayNo(le.peak.date),tot?'خسوف كلي للقمر':'خسوف جزئي للقمر',tot?'Total lunar eclipse':'Partial lunar eclipse','ذروته في الباحة '+f(le.peak.date,AR,{hour:'numeric',minute:'2-digit'})+'.','Peaks in Al-Baha at '+f(le.peak.date,'en-US',{hour:'numeric',minute:'2-digit'})+'.',true);
  }

  // التقابل والاستطالة العظمى والفصول
  [['Mars'],['Jupiter'],['Saturn']].forEach(function(x){
    var t=A.SearchRelativeLongitude(x[0],0,now).date;
    if(t<limit) add(dayNo(t),P[x[0]][0]+' في التقابل',P[x[0]][1]+' at opposition','ألمع ما يكون هذه السنة، ويُرى طوال الليل.','At its brightest this year, visible all night.',true);
  });
  ['Mercury','Venus'].forEach(function(b){
    var e=A.SearchMaxElongation(b,now); if(e.time.date>=limit) return;
    var v=e.visibility==='evening';
    add(dayNo(e.time.date),'أحسن وقت لرؤية '+P[b][0],'Best time to see '+P[b][1],v?'في أبعد موضع عن الشمس، ويُرى بعد الغروب.':'في أبعد موضع عن الشمس، ويُرى قبل الفجر.',v?'Farthest from the Sun; look after sunset.':'Farthest from the Sun; look before dawn.');
  });
  [now.getUTCFullYear(),now.getUTCFullYear()+1].forEach(function(y){
    var s=A.Seasons(y);
    [[s.mar_equinox,'الاعتدال الربيعي','Spring equinox','يتساوى الليل والنهار تقريباً.','Day and night are nearly equal.'],[s.jun_solstice,'الانقلاب الصيفي','Summer solstice','أطول نهار في السنة.','The longest day of the year.'],[s.sep_equinox,'الاعتدال الخريفي','Autumn equinox','يتساوى الليل والنهار تقريباً.','Day and night are nearly equal.'],[s.dec_solstice,'الانقلاب الشتوي','Winter solstice','أطول ليل في السنة.','The longest night of the year.']].forEach(function(z){
      if(z[0].date>=midnight(today)&&z[0].date<limit) add(dayNo(z[0].date),z[1],z[2],z[3],z[4]);
    });
  });

  // الكسوف كما يُرى من الباحة نفسها، ويثبت في آخر القائمة قبل موعده بسنة
  var se=A.SearchLocalSolarEclipse(now,obs), pin=null;
  if(se.peak.time.date-now<400*DAY&&se.peak.altitude>0){
    var full=se.kind==='total', mins=full?Math.round((se.total_end.time.date-se.total_begin.time.date)/6e4):0;
    var ka={total:'كسوف كلي للشمس فوق الباحة',annular:'كسوف حلقي للشمس فوق الباحة',partial:'كسوف جزئي للشمس في الباحة'}[se.kind], ke={total:'Total solar eclipse over Al-Baha',annular:'Annular solar eclipse over Al-Baha',partial:'Partial solar eclipse in Al-Baha'}[se.kind];
    pin={n:dayNo(se.peak.time.date),star:true,t:bi(ka,ke),d:bi('ذروته '+f(se.peak.time.date,AR,{hour:'numeric',minute:'2-digit'})+(full?'، ويدوم الظلام نحو '+arn(mins)+' دقائق':'')+'. لا تنظر إلى الشمس إلا بنظارة كسوف.','Peaks at '+f(se.peak.time.date,'en-US',{hour:'numeric',minute:'2-digit'})+(full?', with about '+mins+' minutes of darkness':'')+'. Never look at the Sun without eclipse glasses.')};
  }

  function left(n){
    var d=n-today, m=d%100;
    if(d===0) return bi('اليوم','Today'); if(d===1) return bi('غداً','Tomorrow');
    return bi(d===2?'بعد يومين':'بعد '+arn(d)+(m>=3&&m<=10?' أيام':m>=11?' يوماً':' يوم'),'In '+d+' days');
  }
  function row(e){
    var d=midnight(e.n+.5);
    return '<li class="sk-ev'+(e.star?' star':'')+(e.n===today?' now':'')+'"><span class="sk-d"><b>'+date(d,{day:'numeric'})+'</b>'+bi(f(d,AR,{month:'long'}),f(d,EN,{month:'short'}))+'</span><span class="sk-t"><b>'+e.t+'</b><span>'+e.d+'</span><em>'+left(e.n)+'</em></span></li>';
  }
  ev.sort(function(a,b){return a.n-b.n;});
  if(pin) ev=ev.filter(function(e){return e.n<pin.n;});
  var first=ev.slice(0,2), rest=ev.slice(2,7); if(pin) rest.push(pin);
  $('skFirst').innerHTML=first.map(row).join('');
  $('skRest').innerHTML=rest.map(row).join('');
  $('skMore').hidden=!rest.length&&!seen;
  box.hidden=false;

  /* ---------- الطقس ---------- */
  var I={
    sun:'<circle cx="24" cy="24" r="9" fill="#F4C04E"/><path d="M24 5v5M24 38v5M5 24h5M38 24h5M10.6 10.6l3.5 3.5M33.9 33.9l3.5 3.5M10.6 37.4l3.5-3.5M33.9 14.1l3.5-3.5" stroke="#F4C04E" stroke-width="3" stroke-linecap="round"/>',
    moon:'<path d="M37 29A15 15 0 1 1 20 10a12 12 0 0 0 17 19z" fill="#F0CE74"/>',
    cloud:'<path d="M14 38a8 8 0 0 1-.6-16 11 11 0 0 1 21-1.500A8.800 8.800 0 0 1 35 38z" fill="#FFFFFF" stroke="#9DB8BD" stroke-width="2"/>',
    drops:'<path d="M17 41l-2 5M25 41l-2 5M33 41l-2 5" stroke="#4B9AA8" stroke-width="3" stroke-linecap="round"/>',
    bolt:'<path d="M26 36l-5 6h5l-3 5" stroke="#E0A32E" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    fog:'<path d="M9 18h28M13 25h28M8 32h28" stroke="#9DB8BD" stroke-width="3.500" stroke-linecap="round"/>'
  };
  function look(sym,isDay){
    var s=(sym||'').split('_')[0], orb=isDay?I.sun:I.moon, half='<g transform="translate(8 -3) scale(.8)">'+orb+'</g>'+'<g transform="translate(-1 4)">'+I.cloud+'</g>', up='<g transform="translate(0 -6)">'+I.cloud+'</g>';
    if(/thunder/.test(s)) return [up+I.bolt,'أمطار رعدية','Thunderstorms'];
    if(/snow|sleet/.test(s)) return [up+I.drops,'أمطار ثلجية','Sleet or snow'];
    if(/rain/.test(s)) return /^light/.test(s)?[up+I.drops,'مطر خفيف','Light rain']:/^heavy/.test(s)?[up+I.drops,'مطر غزير','Heavy rain']:[up+I.drops,'مطر','Rain'];
    if(s==='fog') return [I.fog,'ضباب','Fog'];
    if(s==='cloudy') return [I.cloud,'غائم','Cloudy'];
    if(s==='partlycloudy') return [half,'غائم جزئياً','Partly cloudy'];
    if(s==='fair') return [half,'صحو مع قليل من الغيم','Mostly clear'];
    if(s==='clearsky') return [orb,'صحو','Clear'];
    return null;
  }
  function weather(j){
    var T=j.properties.timeseries, t0=Date.now(), c=null;
    T.forEach(function(x){if(Date.parse(x.time)<=t0) c=x;}); c=c||T[0];
    if(Math.abs(Date.parse(c.time)-t0)>3*36e5) return;
    var n1=c.data.next_1_hours||c.data.next_6_hours, v=c.data.instant.details, n=new Date(), w=look(n1&&n1.summary.symbol_code,n>rise&&n<set);
    if(!w) return;
    var day=T.filter(function(x){var t=Date.parse(x.time);return t>=Date.parse(c.time)&&t<t0+DAY;});
    var temps=day.map(function(x){return x.data.instant.details.air_temperature;});
    var rain=day.reduce(function(s,x){return s+((x.data.next_1_hours&&x.data.next_1_hours.details||{}).precipitation_amount||0);},0);
    var from=Math.max(+tonight.E,t0-36e5), nt=day.filter(function(x){var t=Date.parse(x.time);return t>=from&&t<=+tonight.D;});
    $('skIcon').innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true">'+w[0]+'</svg>';
    $('skTemp').innerHTML=num(Math.round(v.air_temperature))+'°';
    $('skCond').innerHTML=bi(w[1],w[2]);
    $('skHi').innerHTML=num(Math.round(Math.max.apply(0,temps)))+'°';
    $('skLo').innerHTML=num(Math.round(Math.min.apply(0,temps)))+'°';
    $('skWind').innerHTML=num(Math.round(v.wind_speed*3.6))+' '+bi('كم/س','km/h');
    var note='';
    if(rain>=.5) note=bi('أمطار متوقعة خلال ٢٤ ساعة.','Rain expected within 24 hours.');
    else if(nt.length){
      var cl=nt.reduce(function(s,x){return s+x.data.instant.details.cloud_area_fraction;},0)/nt.length;
      note=cl<25?bi('سماء الليلة صافية للرصد.','Clear sky for stargazing tonight.'):cl<60?bi('غيوم متفرقة هذه الليلة.','Scattered clouds tonight.'):bi('سماء الليلة غائمة، والرصد صعب.','Cloudy tonight; stargazing will be hard.');
    }
    $('skNote').innerHTML=note; $('skNote').hidden=!note;
    $('skWeather').hidden=false; $('skCredit').hidden=false;
  }
  var KEY='skyWx1', old=null;
  try{old=JSON.parse(localStorage.getItem(KEY));}catch(e){}
  if(old&&old.exp>Date.now()){try{weather(old.j);return;}catch(e){}}
  fetch('https://api.met.no/weatherapi/locationforecast/2.0/compact?lat='+LAT+'&lon='+LON+'&altitude='+ELEV).then(function(r){
    if(!r.ok) throw 0;
    var x=Date.parse(r.headers.get('Expires'))||0;
    return r.json().then(function(j){
      j={properties:{timeseries:j.properties.timeseries.slice(0,40)}};
      try{localStorage.setItem(KEY,JSON.stringify({exp:Math.max(x,Date.now()+30*6e4),j:j}));}catch(e){}
      weather(j);
    });
  }).catch(function(){});   // إن تعذر الطقس بقيت معلومات السماء وحدها
})();
