const REG=3e5,$=id=>document.getElementById(id);
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const COURSES={
html:{n:'HTML',i:'🌐',c:'#f25f7a',L:[
{t:'แท็กพื้นฐาน',d:'HTML ใช้แท็กบอกว่าเนื้อหาคืออะไร เช่น <h1> คือหัวข้อใหญ่ และ <p> คือย่อหน้า',q:[
 {q:'แท็กไหนใช้ทำหัวข้อใหญ่ที่สุด?',o:['<h1>','<p>','<img>'],a:0},
 {q:'แท็ก <p> ใช้ทำอะไร?',o:['ย่อหน้าข้อความ','ใส่รูปภาพ','สร้างลิงก์'],a:0},
 {q:'เติมแท็กให้เป็นย่อหน้า',code:'<___>สวัสดี</p>',ans:['p']}]},
{t:'ลิงก์และรูปภาพ',d:'<a href="..."> สร้างลิงก์ และ <img src="..."> แสดงรูปภาพ',q:[
 {q:'แท็กไหนใช้สร้างลิงก์?',o:['<a>','<b>','<br>'],a:0},
 {q:'แอตทริบิวต์ใดบอกที่อยู่ของรูป?',o:['src','href','alt'],a:0},
 {q:'เติมแอตทริบิวต์ที่บอกปลายทางของลิงก์',code:'<a ___="https://example.com">คลิก</a>',ans:['href']}]},
{t:'รายการ',d:'<ul> คือรายการแบบจุด ส่วน <li> คือแต่ละข้อในรายการ',q:[
 {q:'แท็กใดคือแต่ละข้อในรายการ?',o:['<li>','<ul>','<ol>'],a:0},
 {q:'อยากได้รายการแบบมีเลขลำดับ ใช้อะไร?',o:['<ol>','<ul>','<li>'],a:0},
 {q:'เติมแท็กของแต่ละข้อ',code:'<ul>\n  <___>แอปเปิล</li>\n</ul>',ans:['li']}]}]},
css:{n:'CSS',i:'🎨',c:'#1fa6a0',L:[
{t:'สีและตัวอักษร',d:'color เปลี่ยนสีตัวอักษร และ font-size เปลี่ยนขนาดตัวอักษร',q:[
 {q:'คุณสมบัติใดเปลี่ยนสีตัวอักษร?',o:['color','background','font-size'],a:0},
 {q:'โค้ดนี้ทำอะไร?',code:'p { font-size: 20px; }',o:['ตั้งขนาดตัวอักษรเป็น 20px','เปลี่ยนสีเป็นแดง','ซ่อนข้อความ'],a:0},
 {q:'เติมคุณสมบัติให้ตัวอักษรเป็นสีแดง',code:'h1 { ___: red; }',ans:['color']}]},
{t:'กล่อง (Box model)',d:'ทุกองค์ประกอบเป็นกล่อง มี margin (ระยะนอก) padding (ระยะใน) และ border (เส้นขอบ)',q:[
 {q:'ระยะห่างภายในกล่องคืออะไร?',o:['padding','margin','border'],a:0},
 {q:'ระยะห่างระหว่างกล่องกับกล่องอื่นคืออะไร?',o:['margin','padding','color'],a:0},
 {q:'เติมคุณสมบัติให้มีระยะนอก 10px',code:'.box { ___: 10px; }',ans:['margin']}]},
{t:'Selector',d:'Selector บอกว่าจะจัดสไตล์ให้ใคร: ชื่อแท็ก (h1), คลาส (.card) หรือไอดี (#menu)',q:[
 {q:'selector ใดเลือกคลาสชื่อ card?',o:['.card','#card','card'],a:0},
 {q:'#menu เลือกอะไร?',o:['องค์ประกอบที่มี id="menu"','คลาสชื่อ menu','แท็ก <menu>'],a:0},
 {q:'เติม selector ให้เลือกแท็ก <h2>',code:'___ { color: blue; }',ans:['h2']}]}]},
js:{n:'JavaScript',i:'⚡',c:'#ffc93c',L:[
{t:'ตัวแปร',d:'ใช้ let สร้างตัวแปร และ const สร้างค่าคงที่ที่เปลี่ยนค่าไม่ได้',q:[
 {q:'ข้อใดสร้างตัวแปรได้ถูกต้อง?',o:['let age = 10;','age := 10','var: age = 10'],a:0},
 {q:'โค้ดนี้แสดงผลอะไร?',code:'let x = 5;\nx = 8;\nconsole.log(x);',o:['5','8','13'],a:1},
 {q:'เติมคำสั่งสร้างตัวแปร',code:'___ name = "Mali";',ans:['let','const','var']}]},
{t:'เงื่อนไข',d:'if ทำงานเมื่อเงื่อนไขเป็นจริง ถ้าไม่จริงจะไปทำใน else',q:[
 {q:'โค้ดนี้แสดงผลอะไร?',code:'let n = 3;\nif (n > 5) {\n  console.log("มาก");\n} else {\n  console.log("น้อย");\n}',o:['มาก','น้อย','ทั้งสองคำ'],a:1},
 {q:'=== ใช้ทำอะไร?',o:['เช็กว่าเท่ากัน','กำหนดค่าให้ตัวแปร','เช็กว่ามากกว่า'],a:0},
 {q:'เติมให้เช็กว่า score มากกว่าหรือเท่ากับ 50',code:'if (score ___ 50) {\n  console.log("ผ่าน");\n}',ans:['>=']}]},
{t:'ลูปและฟังก์ชัน',d:'for วนซ้ำหลายรอบ ส่วน function คือชุดคำสั่งที่ตั้งชื่อไว้ เรียกใช้ซ้ำได้',q:[
 {q:'แสดงคำว่า Hi กี่ครั้ง?',code:'for (let i = 0; i < 3; i++) {\n  console.log("Hi");\n}',o:['2 ครั้ง','3 ครั้ง','4 ครั้ง'],a:1},
 {q:'โค้ดนี้แสดงผลอะไร?',code:'function add(a, b) {\n  return a + b;\n}\nconsole.log(add(2, 3));',o:['23','5','add'],a:1},
 {q:'เติมคำสั่งประกาศฟังก์ชัน',code:'___ hello() {\n  console.log("Hi");\n}',ans:['function']}]}]}
};
const CK=Object.keys(COURSES);
let DB={u:{},s:null},S=null;
try{DB=JSON.parse(localStorage.getItem('cq2'))||DB}catch(e){}
const save=()=>{try{localStorage.setItem('cq2',JSON.stringify(DB))}catch(e){}};
const me=()=>DB.u[DB.s]||null;
async function hash(s){if(!(window.crypto&&crypto.subtle))return btoa(unescape(encodeURIComponent(s)));
 const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
function hearts(u){if(u.h<5){const n=Math.floor((Date.now()-u.ht)/REG);if(n>0){u.h=Math.min(5,u.h+n);u.ht=u.h>=5?Date.now():u.ht+n*REG;save()}}return u.h}
function lose(u){hearts(u);if(u.h>=5)u.ht=Date.now();u.h=Math.max(0,u.h-1);save()}
const wait=u=>Math.max(1,Math.ceil((REG-(Date.now()-u.ht))/6e4))+' นาที';
const stats=u=>'<div class="stats"><div>⚡ '+u.xp+' XP</div><div>❤️ '+hearts(u)+'/5</div></div>';
const page=h=>{$('app').innerHTML='<div class="page">'+h+'</div>'};

function nav(r){const u=me(),a=[['home','🏠','หน้าแรก'],['learn','📚','บทเรียน'],['practice','✏️','ฝึก'],['progress','📈','ความก้าวหน้า'],u?['profile','👤',DB.s]:['login','🔑','เข้าสู่ระบบ']];
 $('nav').innerHTML=a.map(x=>'<a href="#'+x[0]+'"'+(r[0]===x[0]?' class="on"':'')+'>'+x[1]+'<span>'+esc(x[2])+'</span></a>').join('')}

function render(){
 const r=(location.hash.slice(1)||'home').split('/'),u=me();
 $('lesson').className='';nav(r);
 if(['learn','practice','progress','profile'].includes(r[0])&&!u){location.hash='login';return}
 if((r[0]==='login'||r[0]==='register')&&u){location.hash='learn';return}
 scrollTo(0,0);
 ({home:pHome,register:()=>pAuth(1),login:()=>pAuth(0),profile:pProf,learn:pLearn,practice:pPrac,progress:pProg}[r[0]]||pHome)(r,u);
}

function pHome(r,u){
 page('<div class="hero"><div class="egg">🤖</div><h1 class="k">Code Quest</h1><p>เรียน HTML, CSS และ JavaScript แบบด่านๆ วันละนิด</p>'+
 (u?stats(u)+'<a class="cta btn" href="#practice">ฝึกต่อเลย</a>':'<a class="cta btn" href="#register">เริ่มเรียนฟรี</a><a class="cta btn alt" href="#login">เข้าสู่ระบบ</a>')+'</div>');
}

function pAuth(reg){
 page('<h2 class="k">'+(reg?'สมัครสมาชิก':'เข้าสู่ระบบ')+'</h2><form class="card" id="af"><label>ชื่อผู้ใช้<input id="un" required minlength="3" maxlength="20" autocomplete="username"></label><label>รหัสผ่าน<input id="pw" type="password" required minlength="4" autocomplete="'+(reg?'new':'current')+'-password"></label><p class="err" id="er"></p><button class="cta">'+(reg?'สมัคร':'เข้าสู่ระบบ')+'</button></form><p class="mut">'+(reg?'มีบัญชีแล้ว? <a href="#login">เข้าสู่ระบบ</a>':'ยังไม่มีบัญชี? <a href="#register">สมัครสมาชิก</a>')+'</p>');
 $('af').onsubmit=async e=>{e.preventDefault();const n=$('un').value.trim(),h=await hash($('pw').value),er=$('er');
  if(reg){if(n.length<3){er.textContent='ชื่อผู้ใช้ต้องมีอย่างน้อย 3 ตัวอักษร';return}
   if(DB.u[n]){er.textContent='ชื่อนี้ถูกใช้แล้ว';return}
   DB.u[n]={pw:h,xp:0,h:5,ht:Date.now(),done:{html:0,css:0,js:0},joined:new Date().toLocaleDateString('th-TH')}}
  else if(!DB.u[n]||DB.u[n].pw!==h){er.textContent='ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง';return}
  DB.s=n;save();location.hash='learn'};
}

function pProf(r,u){
 page('<h2 class="k">👤 โปรไฟล์</h2><div class="card" style="text-align:center"><div class="egg">🧑‍💻</div><h2 class="k">'+esc(DB.s)+'</h2><p class="mut">สมัครเมื่อ '+esc(u.joined)+' · เลเวล '+(Math.floor(u.xp/100)+1)+'</p>'+stats(u)+'</div><button class="cta alt" id="rs">รีเซ็ตความก้าวหน้า</button><button class="cta" id="lo" style="margin-top:10px">ออกจากระบบ</button>');
 $('lo').onclick=()=>{DB.s=null;save();location.hash='home'};
 $('rs').onclick=()=>{if(confirm('รีเซ็ต XP และความก้าวหน้าทั้งหมด?')){u.xp=0;u.h=5;u.done={html:0,css:0,js:0};save();render()}};
}

function pLearn(r,u){
 const c=r[1];
 if(c&&COURSES[c]){const C=COURSES[c],d=u.done[c];
  page('<a href="#learn" class="mut">← รายการบทเรียน</a><div class="unit"><h2>'+C.i+' '+C.n+'</h2><p>'+C.L.length+' บทเรียน</p></div><div class="path">'+
   C.L.map((l,i)=>'<div><button class="node '+(i<d?'done':i===d?'cur':'')+'" '+(i>d?'disabled':'')+' data-i="'+i+'" aria-label="'+esc(l.t)+'"><span>'+(i+1)+'</span>'+(i<d?'<div class="chk">✅</div>':'')+'</button><div class="lab">'+esc(l.t)+'</div></div>').join('')+'</div>');
  document.querySelectorAll('.node').forEach(b=>b.onclick=()=>{location.hash='practice/'+c+'/'+b.dataset.i});return}
 page('<h2 class="k">📚 บทเรียน</h2>'+CK.map(k=>{const C=COURSES[k];
  return '<a class="card cl" href="#learn/'+k+'" style="--c:'+C.c+'"><b>'+C.i+'</b><div><h2 class="k">'+C.n+'</h2><div class="prog"><i style="width:'+u.done[k]/C.L.length*100+'%"></i></div><small>'+u.done[k]+'/'+C.L.length+' บท</small></div></a>'}).join(''));
}

function pPrac(r,u){
 if(r[1])return startP(r[1],+r[2]||0,u);
 page('<h2 class="k">✏️ ฝึกทำโจทย์</h2>'+stats(u)+CK.map(k=>{const C=COURSES[k],d=u.done[k],fin=d>=C.L.length,i=fin?0:d;
  return '<a class="card cl" href="#practice/'+k+'/'+i+'" style="--c:'+C.c+'"><b>'+C.i+'</b><div><h2 class="k">'+C.n+'</h2><small>'+(fin?'ครบแล้ว 🏆 ทบทวนบทแรก':'ต่อ: '+esc(C.L[i].t))+'</small></div></a>'}).join(''));
}

function pProg(r,u){
 const cmp=[];CK.forEach(k=>COURSES[k].L.forEach((l,i)=>{if(i<u.done[k])cmp.push(COURSES[k].n+' · '+l.t)}));
 const full=hearts(u)>=5;
 page('<h2 class="k">📈 ความก้าวหน้า</h2>'+stats(u)+'<p class="mut" style="text-align:center">'+(full?'หัวใจเต็มแล้ว':'หัวใจดวงถัดไปในอีก ~'+wait(u))+'</p><h2 class="k sm">ความก้าวหน้าของฉัน</h2>'+
  CK.map(k=>{const C=COURSES[k];return '<div class="row"><span>'+C.i+' '+C.n+'</span><div class="prog"><i style="width:'+u.done[k]/C.L.length*100+'%"></i></div><span>'+u.done[k]+'/'+C.L.length+'</span></div>'}).join('')+
  '<h2 class="k sm">บทที่ผ่านแล้ว</h2>'+(cmp.length?'<ul class="cmp">'+cmp.map(x=>'<li>✅ '+esc(x)+'</li>').join('')+'</ul>':'<p class="mut">ยังไม่มีบทที่ผ่าน เริ่มเรียนกันเลย!</p>'));
}

function startP(c,i,u){
 const C=COURSES[c];
 if(!C||!C.L[i]||i>u.done[c]){location.hash='practice';return}
 if(hearts(u)<=0){page('<div class="card" style="text-align:center"><div class="egg">💔</div><h2 class="k">หัวใจหมดแล้ว</h2><p>ได้หัวใจคืน 1 ดวงทุก 5 นาที (อีก ~'+wait(u)+')</p><a class="cta btn" href="#learn">กลับ</a></div>');return}
 S={c,i,u,q:C.L[i].q.map(x=>({...x})),total:C.L[i].q.length,ok:0,wrong:0,intro:true};
 $('lesson').className='on';show();
}
const quit=()=>{if(confirm('ออกจากบทเรียน? ความคืบหน้าของบทนี้จะหายไป'))location.hash='learn/'+S.c};
const bar=()=>'<div class="bar"><button class="x" id="qx" aria-label="ออก">✕</button><div class="prog"><i style="width:'+S.ok/S.total*100+'%"></i></div><span class="hearts">❤️ '+S.u.h+'</span></div>';

function show(){
 const L=$('lesson'),u=S.u,C=COURSES[S.c],les=C.L[S.i];
 if(S.intro){L.innerHTML=bar()+'<div class="body"><h2>'+C.i+' '+esc(les.t)+'</h2><div class="card"><p>'+esc(les.d)+'</p></div></div><div class="foot"><div><button class="cta" id="go">เริ่มทำแบบฝึกหัด</button></div></div>';
  $('go').onclick=()=>{S.intro=false;show()};$('qx').onclick=quit;return}
 if(u.h<=0){L.innerHTML='<div class="body end"><div class="big">💔</div><h2>หัวใจหมดแล้ว</h2><p>รอเติมหัวใจอีก ~'+wait(u)+' แล้วกลับมาลองใหม่</p></div><div class="foot"><div><button class="cta" id="bk">กลับ</button></div></div>';
  $('bk').onclick=()=>{location.hash='learn/'+S.c};return}
 if(!S.q.length){
  const first=S.i>=u.done[S.c],gain=first?20+(S.wrong?0:10):5,nx=S.i+1<C.L.length;
  u.xp+=gain;u.done[S.c]=Math.max(u.done[S.c],S.i+1);save();
  L.innerHTML='<div class="body end"><div class="big">🎉</div><h2>ผ่านบท “'+esc(les.t)+'”</h2><div class="stats"><div>⚡ +'+gain+' XP</div><div>🎯 พลาด '+S.wrong+'</div><div>❤️ '+u.h+'/5</div></div><p>'+(S.wrong?'ลองทำให้ไม่พลาดเลยเพื่อรับโบนัส XP':'ไม่พลาดเลย ได้โบนัส XP!')+'</p></div><div class="foot"><div>'+(nx?'<button class="cta" id="nx">บทถัดไป</button><br><br>':'')+'<button class="cta alt" id="bk">กลับ</button></div></div>';
  if(nx)$('nx').onclick=()=>{location.hash='practice/'+S.c+'/'+(S.i+1)};
  $('bk').onclick=()=>{location.hash='learn/'+S.c};return}
 const q=S.q[0];S.sel=null;S.checked=false;
 let h=bar()+'<div class="body"><h2>'+esc(q.q)+'</h2>';
 if(q.code)h+='<pre>'+esc(q.code)+'</pre>';
 if(q.o){q._o=q._o||sh(q.o.map((t,k)=>({t,k})));h+=q._o.map((x,j)=>'<button class="opt" data-j="'+j+'">'+esc(x.t)+'</button>').join('')}
 else h+='<input class="fin" id="fin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="พิมพ์คำตอบ">';
 h+='</div><div class="foot" id="foot"><div><div class="fb" id="fb"></div><button class="cta" id="chk" disabled>ตรวจคำตอบ</button></div></div>';
 L.innerHTML=h;$('qx').onclick=quit;
 if(q.o)L.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(S.checked)return;L.querySelectorAll('.opt').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');S.sel=+b.dataset.j;$('chk').disabled=false});
 else{const f=$('fin');f.oninput=()=>{$('chk').disabled=S.checked||!f.value.trim()};f.onkeydown=e=>{if(e.key==='Enter'&&!$('chk').disabled)check()};f.focus()}
 $('chk').onclick=check;
}

function check(){
 const q=S.q[0],u=S.u;
 if(S.checked){S.q.shift();show();return}
 let ok,right;
 if(q.o){ok=q._o[S.sel].k===q.a;right=q.o[q.a]}
 else{const n=s=>{s=s.replace(/\s/g,'');return S.c==='js'?s:s.toLowerCase()};ok=q.ans.some(a=>n(a)===n($('fin').value));right=q.ans[0];$('fin').readOnly=true}
 S.checked=true;
 $('foot').className='foot '+(ok?'ok':'bad');
 if(ok){S.ok++;$('fb').textContent=['ถูกต้อง!','เยี่ยมมาก!','ใช่เลย!'][Math.random()*3|0]}
 else{lose(u);S.wrong++;$('fb').textContent='คำตอบที่ถูกคือ: '+right;S.q.push({...q,_o:null})}
 $('lesson').querySelector('.prog i').style.width=S.ok/S.total*100+'%';
 document.querySelector('.hearts').textContent='❤️ '+u.h;
 $('chk').textContent=u.h<=0?'ดำเนินการต่อ':'ต่อไป';$('chk').disabled=false;
}
addEventListener('hashchange',render);
render();
