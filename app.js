(function(){
'use strict';
var AR='٠١٢٣٤٥٦٧٨٩';
function ar(n){return String(n).replace(/[0-9]/g,function(c){return AR[+c]})}
function vibrate(p){try{if(navigator.vibrate)navigator.vibrate(p)}catch(e){}}

var MOSQUE='<svg class="skyline" width="393" height="290" viewBox="0 0 393 290" xmlns="http://www.w3.org/2000/svg">'
+'<defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">'
+'<stop offset="0" stop-color="#d8b45c" stop-opacity="0"/><stop offset=".5" stop-color="#d8b45c" stop-opacity=".5"/><stop offset="1" stop-color="#e0a53e" stop-opacity=".85"/></linearGradient>'
+'<radialGradient id="glow" cx=".5" cy="1" r=".9"><stop offset="0" stop-color="#f6e7b8" stop-opacity=".5"/><stop offset="1" stop-color="#f6e7b8" stop-opacity="0"/></radialGradient></defs>'
+'<rect x="0" y="50" width="393" height="240" fill="url(#dusk)"/>'
+'<ellipse cx="196" cy="270" rx="200" ry="90" fill="url(#glow)"/>'
+'<path d="M318 66a24 24 0 1 0 14 42 27 27 0 0 1-14-42z" fill="#f6e7b8"/>'
+'<path d="M196 24l4.5 10.5L211 39l-10.5 4.5L196 54l-4.5-10.5L181 39l10.5-4.5z" fill="#f6e7b8"/>'
+'<g fill="#02100c">'
+'<path d="M40 290V150l6-12 6 12v140z"/><path d="M34 158h24v7H34zM36 132h20l-10-24z"/><circle cx="46" cy="103" r="4.5"/>'
+'<path d="M337 290V150l6-12 6 12v140z"/><path d="M331 158h24v7h-24zM333 132h20l-10-24z"/><circle cx="343" cy="103" r="4.5"/>'
+'<path d="M70 290V228h60v62z"/><path d="M83 228c0-24 34-24 34 0z"/><path d="M98 198h4v10h-4z"/>'
+'<path d="M263 290V228h60v62z"/><path d="M276 228c0-24 34-24 34 0z"/><path d="M291 198h4v10h-4z"/>'
+'<path d="M130 290V248h133v42z"/><path d="M138 248c0-46 26-72 58-72s58 26 58 72z"/><path d="M194 146h4v16h-4z"/><circle cx="196" cy="141" r="4.5"/>'
+'<path d="M150 290v-22c0-9 7-14 14-14s14 5 14 14v22z" fill="#d8b45c" opacity=".85"/>'
+'<path d="M215 290v-22c0-9 7-14 14-14s14 5 14 14v22z" fill="#d8b45c" opacity=".85"/>'
+'<path d="M178 290v-26c0-11 8-17 18-17s18 6 18 17v26z" fill="#f6e7b8" opacity=".9"/>'
+'</g></svg>';

var SUN='<svg width="40" height="40" viewBox="0 0 48 48"><g stroke="#d8b45c" stroke-width="2.5" fill="none"><circle cx="24" cy="24" r="9" fill="#d8b45c" fill-opacity=".9" stroke="none"/><path d="M24 4v7M24 37v7M4 24h7M37 24h7M10 10l5 5M33 33l5 5M38 10l-5 5M15 33l-5 5"/></g></svg>';
var MOON='<svg width="40" height="40" viewBox="0 0 48 48"><path d="M30 6a18 18 0 1 0 12 31A21 21 0 0 1 30 6z" fill="#d8b45c"/><path d="M14 12l1.6 3.4L19 17l-3.4 1.6L14 22l-1.6-3.4L9 17l3.4-1.6z" fill="#f6e7b8"/></svg>';
var SUNS='<svg width="26" height="26" viewBox="0 0 48 48"><g stroke="#d8b45c" stroke-width="2.5" fill="none"><circle cx="24" cy="24" r="9" fill="#d8b45c" fill-opacity=".9" stroke="none"/><path d="M24 4v7M24 37v7M4 24h7M37 24h7M10 10l5 5M33 33l5 5M38 10l-5 5M15 33l-5 5"/></g></svg>';
var MOONS='<svg width="26" height="26" viewBox="0 0 48 48"><path d="M30 6a18 18 0 1 0 12 31A21 21 0 0 1 30 6z" fill="#d8b45c"/></svg>';
var BELL='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d8b45c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>';
var GEAR='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d8b45c" stroke-width="2"><circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/></svg>';
var STAR_DONE='<svg class="done-star" viewBox="0 0 110 110"><g fill="none" stroke="#d8b45c" stroke-width="3"><rect x="28" y="28" width="54" height="54"/><rect x="28" y="28" width="54" height="54" transform="rotate(45 55 55)"/></g><circle cx="55" cy="55" r="14" fill="#d8b45c"/><path d="M48 55l5 5 10-11" stroke="#0b2f2a" stroke-width="4" fill="none"/></svg>';

function tasbihSVG(done,total){
  var cx=196,cy=185,R=128,br=14,n=33,lit=Math.round(n*done/total),s='',i,a,x,y;
  s+='<svg width="393" height="392" viewBox="0 0 393 392" xmlns="http://www.w3.org/2000/svg">';
  s+='<defs><radialGradient id="bead" cx=".38" cy=".32" r=".95"><stop offset="0" stop-color="#2f8a79"/><stop offset=".6" stop-color="#1f6b5d"/><stop offset="1" stop-color="#0b2f2a"/></radialGradient></defs>';
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="none" stroke="#d8b45c" stroke-opacity=".35" stroke-width="1.5"/>';
  for(i=0;i<n;i++){
    a=-Math.PI/2+2*Math.PI*i/n;x=(cx+R*Math.cos(a)).toFixed(1);y=(cy+R*Math.sin(a)).toFixed(1);
    if(i<lit)s+='<circle cx="'+x+'" cy="'+y+'" r="'+br+'" fill="#d8b45c" stroke="#f6e7b8" stroke-width="1.5"/><circle cx="'+(x-4)+'" cy="'+(y-4)+'" r="'+(br/2.6).toFixed(1)+'" fill="#f6e7b8" opacity=".55"/>';
    else s+='<circle cx="'+x+'" cy="'+y+'" r="'+br+'" fill="#0b2f2a" stroke="#d8b45c" stroke-width="1.6"/><circle cx="'+(x-4)+'" cy="'+(y-4)+'" r="'+(br/3).toFixed(1)+'" fill="#1c6055" opacity=".8"/>';
  }
  var t0=cy+R+br;
  s+='<path d="M'+cx+' '+t0+' v8" stroke="#d8b45c" stroke-width="3"/>';
  s+='<path d="M'+(cx-10)+' '+(t0+10)+' h20 l-4 34 q-6 8 -12 0 z" fill="#d8b45c"/>';
  s+='<path d="M'+(cx-10)+' '+(t0+10)+' h20 l-1.5 10 h-17 z" fill="#f6e7b8" opacity=".35"/>';
  s+='<circle class="core" cx="'+cx+'" cy="'+cy+'" r="86" fill="url(#bead)" stroke="#d8b45c" stroke-width="3"/>';
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="78" fill="none" stroke="#f6e7b8" stroke-opacity=".4" stroke-width="1"/>';
  if(done===0)s+='<text x="'+cx+'" y="'+(cy+10)+'" text-anchor="middle" font-family="Amiri" font-size="36" fill="#f6e7b8">ابدأ</text>';
  else s+='<text x="'+cx+'" y="'+(cy-2)+'" text-anchor="middle" font-family="Amiri" font-size="52" fill="#f6e7b8">'+ar(done)+'</text>';
  s+='<text x="'+cx+'" y="'+(cy+34)+'" text-anchor="middle" font-family="Amiri" font-size="20" fill="#e8efe9">من '+ar(total)+'</text>';
  s+='</svg>';
  return s;
}

// ---------- state ----------
var S;
function todayKey(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function load(){
  try{S=JSON.parse(localStorage.getItem('adhkar-v1')||'{}')}catch(e){S={}}
  if(S.day!==todayKey()){S.day=todayKey();S.morning={i:0,c:0};S.evening={i:0,c:0};}
  if(!S.morning)S.morning={i:0,c:0};
  if(!S.evening)S.evening={i:0,c:0};
  if(!S.rem)S.rem={mOn:false,mTime:'06:00',eOn:false,eTime:'17:00'};
}
function save(){try{localStorage.setItem('adhkar-v1',JSON.stringify(S))}catch(e){}}

var root=document.getElementById('root');
var sky=document.getElementById('sky');
function cntPhrase(c){return c===1?'مرة واحدة':c===3?'٣ مرات':c===10?'١٠ مرات':'١٠٠ مرة'}

function showSky(on){sky.innerHTML=on?MOSQUE:'';document.querySelector('.mark').style.display=on?'':'none'}

// ---------- home ----------
function home(){
  showSky(true);
  var mTot=ADHKAR.morning.length,eTot=ADHKAR.evening.length;
  function prog(sec,tot){
    var st=S[sec];
    if(st.i>=tot)return 'مكتمل اليوم ✓';
    if(st.i===0&&st.c===0)return '';
    return 'تقدمك: '+ar(st.i)+(st.c>0?'':'')+' من '+ar(tot);
  }
  root.innerHTML=
   '<div class="gear" id="gear">'+GEAR+'</div>'
   +'<div class="screen">'
   +'<div class="basmala">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>'
   +'<h1>أذكار الصباح والمساء</h1>'
   +'<div class="sub">حصن المسلم · بدون إعلانات</div>'
   +'<svg class="orn" width="220" height="18" viewBox="0 0 220 18"><g stroke="#d8b45c" fill="none"><path d="M0 9h85M135 9h85"/><rect x="103" y="2" width="14" height="14" transform="rotate(45 110 9)"/><circle cx="95" cy="9" r="2.5" fill="#d8b45c"/><circle cx="125" cy="9" r="2.5" fill="#d8b45c"/></g></svg>'
   +'<div class="cards">'
   +'<div class="card" id="cm">'+SUN+'<div class="t">أذكار الصباح</div><div class="d">ابدأ يومك بالذكر</div><div class="p">'+prog('morning',mTot)+'</div></div>'
   +'<div class="card" id="ce">'+MOON+'<div class="t">أذكار المساء</div><div class="d">اختم يومك بالذكر</div><div class="p">'+prog('evening',eTot)+'</div></div>'
   +'</div>'
   +'<div class="rem-btn" id="rem">'+BELL+'<span>منبه الأذكار</span></div></div>';
  document.getElementById('cm').onclick=function(){vibrate(20);flow('morning')};
  document.getElementById('ce').onclick=function(){vibrate(20);flow('evening')};
  document.getElementById('gear').onclick=function(){vibrate(20);settings()};
  document.getElementById('rem').onclick=function(){vibrate(20);settings()};
}

// ---------- flow ----------
var advancing=false;
function flow(sec){
  showSky(false);advancing=false;
  var items=ADHKAR[sec],st=S[sec],title=sec==='morning'?'أذكار الصباح':'أذكار المساء';
  if(st.i>=items.length){doneScreen(sec);return}
  render();
  function render(){
    var it=items[st.i];
    var len=it.text.length,sz=len<=110?'sz0':len<=190?'sz1':len<=330?'sz2':'sz3',scr=len>190?' scr':'';
    root.innerHTML=
     '<div class="screen" style="padding:26px 20px 56px">'
     +'<div class="top"><span class="back" id="back">→</span><span class="ptitle">'+title+'</span></div>'
     +'<div class="pbar"><i style="width:'+Math.round(100*st.i/items.length)+'%"></i></div>'
     +'<div class="pnum">ذكر '+ar(st.i+1)+' من '+ar(items.length)+'</div>'
     +'<div class="dhikr '+sz+scr+'">'+it.text+'</div>'
     +'<div class="src">'+(it.src?it.src+' · ':'')+'<b>'+cntPhrase(it.count)+'</b></div>'
     +'<div class="spacer"></div>'
     +'<div class="tasbih" id="tas">'+tasbihSVG(st.c,it.count)+'</div>'
     +'<div class="hint">اضغط السبحة للعدّ</div>'
     +'</div>';
    document.getElementById('back').onclick=function(){vibrate(20);home()};
    document.getElementById('tas').addEventListener('pointerdown',tap);
  }
  function tap(){
    if(advancing)return;
    var it=items[st.i];
    st.c++;
    if(st.c>=it.count){
      advancing=true;
      vibrate([70,60,70]);
      save();
      var tas=document.getElementById('tas');
      tas.innerHTML=tasbihSVG(it.count,it.count);
      tas.classList.add('flash');
      setTimeout(function(){
        st.i++;st.c=0;save();advancing=false;
        if(st.i>=items.length){doneScreen(sec)}else{render()}
      },850);
    }else{
      vibrate(25);save();
      document.getElementById('tas').innerHTML=tasbihSVG(st.c,it.count);
    }
  }
}

// ---------- done ----------
function doneScreen(sec){
  showSky(true);
  var other=sec==='morning'?'evening':'morning';
  var otherTot=ADHKAR[other].length,otherDone=S[other].i>=otherTot;
  root.innerHTML=
   '<div class="screen">'
  +'<div class="top"><span class="back" id="back">→</span><span class="ptitle"></span></div>'
  +'<div class="done-wrap">'
  +STAR_DONE
  +'<div class="done-t">تَمَّ بِحَمْدِ الله</div>'
  +'<div class="done-s">تقبّل الله منك ذكرك<br>وجعله في موازين حسناتك</div>'
  +(otherDone?'':'<div class="btn" id="go-other">'+(sec==='morning'?'أذكار المساء':'أذكار الصباح')+'</div>')
  +'<div class="btn2" id="again">إعادة من الأول</div>'
  +'</div></div>';
  document.getElementById('back').onclick=function(){vibrate(20);home()};
  document.getElementById('again').onclick=function(){vibrate(20);S[sec]={i:0,c:0};save();flow(sec)};
  var go=document.getElementById('go-other');
  if(go)go.onclick=function(){vibrate(20);flow(other)};
}

// ---------- settings ----------
function settings(){
  showSky(false);
  root.innerHTML=
   '<div class="screen">'
  +'<div class="top"><span class="back" id="back">→</span><span class="ptitle">منبه الأذكار</span></div>'
  +'<div class="set-title">ذكّرني بوقت الأذكار</div>'
  +'<div class="rem-row"><div class="rem-head"><span class="rem-name" style="display:flex;align-items:center;gap:8px">'+SUNS+'أذكار الصباح</span><div class="tgl'+(S.rem.mOn?' on':'')+'" id="tm"></div></div>'
  +'<div class="rem-time"><span style="color:#b9cfc7;font-size:16px">الوقت</span><input type="time" id="timem" value="'+S.rem.mTime+'"></div></div>'
  +'<div class="rem-row"><div class="rem-head"><span class="rem-name" style="display:flex;align-items:center;gap:8px">'+MOONS+'أذكار المساء</span><div class="tgl'+(S.rem.eOn?' on':'')+'" id="te"></div></div>'
  +'<div class="rem-time"><span style="color:#b9cfc7;font-size:16px">الوقت</span><input type="time" id="timee" value="'+S.rem.eTime+'"></div></div>'
  +'<div class="rem-note">التنبيه في وقته المضبوط يشتغل بشكل مضمون في نسخة التطبيق المثبّتة على الموبايل (APK) حتى وهو مقفول.<br>في نسخة المتصفح يشتغل طالما التطبيق مفتوح.</div>'
  +'</div>';
  document.getElementById('back').onclick=function(){vibrate(20);home()};
  function syncNative(){
    if(window.AndroidReminders){
      try{
        window.AndroidReminders.set('morning',S.rem.mOn,S.rem.mTime);
        window.AndroidReminders.set('evening',S.rem.eOn,S.rem.eTime);
      }catch(e){}
    }
  }
  function bind(tglId,inputId,onKey,timeKey,label){
    var t=document.getElementById(tglId),inp=document.getElementById(inputId);
    t.onclick=function(){
      S.rem[onKey]=!S.rem[onKey];t.classList.toggle('on',S.rem[onKey]);save();syncNative();vibrate(20);
      if(S.rem[onKey]&&window.Notification&&Notification.permission==='default'){
        try{Notification.requestPermission()}catch(e){}
      }
    };
    inp.onchange=function(){S.rem[timeKey]=inp.value;save();syncNative();vibrate(20)};
  }
  bind('tm','timem','mOn','mTime');
  bind('te','timee','eOn','eTime');
}

// ---------- web reminders (while app is open) ----------
var fired={};
setInterval(function(){
  if(!S||!S.rem)return;
  var now=new Date(),hh=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
  [['mOn','mTime','morning','حان وقت أذكار الصباح 🌅'],['eOn','eTime','evening','حان وقت أذكار المساء 🌙']].forEach(function(r){
    var key=r[2]+todayKey();
    if(S.rem[r[0]]&&S.rem[r[1]]===hh&&!fired[key]){
      fired[key]=1;
      if(window.Notification&&Notification.permission==='granted'){
        try{new Notification(r[3],{body:'اضغط لفتح التطبيق وبدء الأذكار',icon:'icon.svg'})}catch(e){}
      }
      home(); // refresh progress display
      var el=document.createElement('div');
      el.style.cssText='position:absolute;top:80px;left:50%;transform:translateX(-50%);z-index:9;background:rgba(9,39,34,.95);border:2px solid #d8b45c;border-radius:14px;padding:14px 26px;font-family:ReemKufi;font-size:20px;color:#f6e7b8;text-align:center';
      el.textContent=r[3];
      document.getElementById('stage').appendChild(el);
      setTimeout(function(){el.remove()},5000);
    }
  });
},20000);

// ---------- scale to fit ----------
function fit(){
  var w=window.innerWidth,h=window.innerHeight;
  if(window.visualViewport&&visualViewport.height)h=Math.min(h,Math.round(visualViewport.height));
  var k=Math.min(w/393,h/851);
  var st=document.getElementById('stage');
  st.style.transform='translate('+((w-393*k)/2)+'px,'+((h-851*k)/2)+'px) scale('+k+')';
}
fit();addEventListener('resize',fit);addEventListener('orientationchange',function(){setTimeout(fit,150)});
if(window.visualViewport)visualViewport.addEventListener('resize',fit);

// ---------- boot ----------
load();
var q=new URLSearchParams(location.search);
var scr=q.get('scr');
if(scr==='morning'||scr==='evening'){
  var i=parseInt(q.get('i')||'0',10),c=parseInt(q.get('c')||'0',10);
  S[scr]={i:i,c:c};flow(scr);
}else if(scr==='done'){doneScreen('morning')}
else if(scr==='settings'){settings()}
else home();

if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
})();
