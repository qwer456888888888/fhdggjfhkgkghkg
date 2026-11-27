const APP='https://claude.ai/artifact/2o3MJJznXzh7V2JB7c4jXY',$=s=>document.querySelector(s),R=document.documentElement,RM=matchMedia('(prefers-reduced-motion:reduce)').matches,esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
R.classList.add('js');document.querySelectorAll('[data-app]').forEach(a=>a.href=APP);
/* тема */
let th;try{th=localStorage.getItem('luna-theme')}catch(e){}if(!th)th=matchMedia('(prefers-color-scheme:light)').matches?'light':'dark';R.dataset.theme=th;
const sync=()=>$('#th').innerHTML='<svg class="ic"><use href="#i-'+(R.dataset.theme=='dark'?'sun':'moon')+'"/></svg>';$('#th').setAttribute('aria-label','Сменить тему');sync();
$('#th').onclick=()=>{R.dataset.theme=R.dataset.theme=='dark'?'light':'dark';try{localStorage.setItem('luna-theme',R.dataset.theme)}catch(e){}sync()};
const mm=$('#mm'),om=v=>mm.classList.toggle('open',v);$('#bg').onclick=()=>om(true);$('#cl').onclick=()=>om(false);mm.querySelectorAll('a').forEach(a=>a.onclick=()=>om(false));addEventListener('keydown',e=>e.key=='Escape'&&om(false));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});document.querySelectorAll('.rv').forEach(x=>io.observe(x));
/* след из лун за курсором */
const hero=$('#hero'),tr=$('#tr'),N=matchMedia('(pointer:coarse)').matches?10:28,pool=[];let k=0,last=null;
for(let i=0;i<N;i++){const e=document.createElement('i');e.innerHTML='<svg><use href="#m"/></svg>';tr.append(e);pool.push(e)}
function spawn(x,y){const e=pool[k++%N];e.style.cssText='--x:'+(x-8)+'px;--y:'+(y-8)+'px;--s:'+(10+Math.random()*12)+'px;--r:'+(Math.random()*360)+'deg';e.classList.remove('on');void e.offsetWidth;e.classList.add('on')}
if(!RM){document.addEventListener('pointermove',e=>{const x=e.pageX,y=e.pageY;if(!last){last=[x,y];return}const dx=x-last[0],dy=y-last[1],n=Math.min(6,Math.floor(Math.hypot(dx,dy)/16));if(n){for(let i=1;i<=n;i++)spawn(last[0]+dx*i/n,last[1]+dy*i/n);last=[x,y]}});document.addEventListener('pointerleave',()=>last=null);document.addEventListener('pointerdown',e=>{for(let i=0;i<3;i++)spawn(e.pageX+i*14-14,e.pageY+(i%2)*10)})}
/* луна собирает всё: автозапуск один раз, повтор по нажатию */
const mg=$('#mg');let busy=false;
function gather(){if(busy)return;busy=true;const T=RM?300:1;mg.classList.add('run');setTimeout(()=>mg.classList.add('glow'),1500*(RM?0:1));
setTimeout(()=>{mg.classList.add('rst');mg.classList.remove('run');void mg.offsetWidth;mg.classList.remove('rst')},3300*(RM?.1:1));setTimeout(()=>{mg.classList.remove('glow')},4300*(RM?.1:1));setTimeout(()=>busy=false,4500*(RM?.1:1))}
$('#core').onclick=gather;$('#rep').onclick=gather;new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();setTimeout(gather,500)}},{threshold:.6}).observe(mg);
/* ритм */
const ro=$('#rp');let emo='Спокойно',en=3;
const rep=()=>ro.textContent=(en<=2||emo=='Усталость')?'Похоже, сегодня сил немного. Может, часть дел оставим на завтра?':(emo=='Радость'&&en>=4)?'Кажется, сегодня хороший момент для важной задачи. С чего начнём?':emo=='Тревога'?'Давай спокойно посмотрим, что действительно нужно сделать сегодня.':'Хорошо, буду иметь это в виду, когда будем планировать день.';
$('#em').onclick=e=>{const b=e.target.closest('.pill');if(!b)return;document.querySelectorAll('#em .pill').forEach(x=>x.classList.toggle('on',x==b));emo=b.textContent;rep()};
$('#en').onclick=e=>{const b=e.target.closest('button');if(!b)return;document.querySelectorAll('#en button').forEach(x=>x.classList.toggle('on',x==b));en=+b.textContent;rep()};
/* чат-макет */
const DL=[['Планирование недели',[['u','Помоги распланировать неделю'],['l','Начнём с главных дел. Вечер четверга предлагаю оставить свободным.']]],['Идея нового проекта',[['u','Хочу придумать проект на лето'],['l','Давай с цели: что ты хочешь получить в итоге?']]],['Учебные задачи',[['u','Что у меня по учёбе?'],['l','Лекция по интерфейсам и семинар в пятницу.']]],['Обсуждение дизайна LUNA',[['u','Давай обсудим дизайн'],['l','Символ — полумесяц, палитра лавандовая. С чего начнём?']]]];let cd=0;
function dr(){$('#dl').innerHTML=DL.map((d,i)=>'<button class="'+(i==cd?'on':'')+'" data-d="'+i+'">'+d[0]+'</button>').join('');$('#ms').innerHTML=DL[cd][1].map(m=>'<div class="bub '+m[0]+'">'+esc(m[1])+'</div>').join('');$('#ms').scrollTop=1e5}dr();
$('#dl').onclick=e=>{const b=e.target.closest('[data-d]');if(b){cd=+b.dataset.d;dr()}};
function say(t){t=t.trim();if(!t)return;DL[cd][1].push(['u',t],['l','Это пример ответа. В этой демонстрации настоящий чат пока не подключён.']);$('#ci').value='';dr()}
$('#snd').onclick=()=>say($('#ci').value);$('#ci').onkeydown=e=>{if(e.key=='Enter')say(e.target.value)};document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>say(b.dataset.q));
/* органическая волна (визуальный пример, микрофон не используется) */
const cv=$('#wv');let rec=false,raf;
function wave(){if(!rec)return;const d=devicePixelRatio||1,w=cv.clientWidth,h=cv.clientHeight;cv.width=w*d;cv.height=h*d;const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);const t=performance.now()/1000,lv=.35+.3*Math.abs(Math.sin(t*1.1))+.2*Math.abs(Math.sin(t*2.7)),cs=getComputedStyle(R),ac=cs.getPropertyValue('--ac'),gl=cs.getPropertyValue('--gl'),N=60;
[[ac,.35,2.2,.9,.5,1.5],[gl,.55,3.1,-1.3,.7,1.5],[ac,1,1.7,1.6,1,2.6]].forEach(l=>{c.beginPath();for(let i=0;i<=N;i++){const x=i/N,env=Math.pow(Math.sin(Math.PI*x),1.4),y=h/2+Math.sin(x*Math.PI*2*l[2]+t*l[3])*(.08+lv*.8)*l[4]*env*h*.42;i?c.lineTo(x*w,y):c.moveTo(0,y)}c.globalAlpha=l[1];c.strokeStyle=l[0];c.lineWidth=l[5];c.lineJoin='round';c.shadowColor=ac;c.shadowBlur=R.dataset.theme=='light'?0:12;c.stroke()});raf=requestAnimationFrame(wave)}
$('#mic').onclick=()=>{rec=!rec;$('#ci').hidden=rec;cv.hidden=!rec;if(rec){$('#mn').textContent='Так выглядит запись голоса в демо. Нажми ещё раз, чтобы остановить.';wave()}else{cancelAnimationFrame(raf);$('#ci').value='Напомни подготовить макеты завтра утром';$('#ci').focus();$('#mn').textContent='Это пример текста после распознавания. Перед отправкой его можно поправить.'}};
/* память: категории, записи */
const PM=[['Мои интересы','Дизайн, астрономия',['Интересуюсь дизайном интерфейсов','Люблю астрономию']],['Мои привычки','Режим дня и ритуалы',['Лучше работаю утром','Вечером гуляю']],['Предпочтения в общении','Тон и формат ответов',['Предпочитаю короткие и понятные объяснения','Предпочитаю спокойный визуальный стиль']],['Учёба и работа','Направления и задачи',['Учусь на магистратуре','Работаю над несколькими проектами']],['Текущие проекты','Над чем идёт работа',['Прототип приложения','Дизайн-портфолио']],['Повседневные планы','Расписание и рутины',['Мне удобнее планировать задачи заранее']],['Важные личные заметки','Что стоит помнить',['Больше гулять по вечерам']]].map(c=>({t:c[0],d:c[1],on:true,r:c[2].map(x=>({x,off:false}))}));let cur=2;
const ic=n=>'<svg class="ic"><use href="#i-'+n+'"/></svg>';
function mem(){$('#tl').innerHTML=PM.map((c,i)=>'<button class="tile '+(i==cur?'sel ':'')+(c.on?'':'off')+'" data-c="'+i+'"><b>'+c.t+'</b><span class="sm">'+c.d+'</span><em>'+(c.on?'Учитывается':'Не учитывается')+' · '+c.r.length+'</em></button>').join('');const c=PM[cur];
$('#pn').innerHTML='<div class="row" style="align-items:center;justify-content:space-between"><h3>'+c.t+'</h3><div class="seg"><button class="'+(c.on?'on':'')+'" data-inc="1">Учитывается</button><button class="'+(c.on?'':'on')+'" data-inc="0">Не учитывается</button></div></div>'+c.r.map((r,i)=>'<div class="rec '+(r.off?'off':'')+'"><span data-i="'+i+'">'+esc(r.x)+'</span><button class="ib n" data-a="edit" data-i="'+i+'" aria-label="Изменить">'+ic('pen')+'</button><button class="ib n" data-a="off" data-i="'+i+'" aria-label="Не учитывать">'+ic('eye')+'</button><button class="ib n" data-a="del" data-i="'+i+'" aria-label="Удалить">'+ic('trash')+'</button></div>').join('')+'<div class="row" style="margin-top:12px;flex-wrap:nowrap"><input class="f" id="na" placeholder="Добавить запись" aria-label="Новая запись"><button class="btn s" data-a="add">Добавить</button></div>'}mem();
document.addEventListener('click',e=>{const b=e.target.closest('[data-c],[data-inc],[data-a]');if(!b)return;const c=PM[cur],d=b.dataset;
if(d.c!==undefined){cur=+d.c;return mem()}if(d.inc!==undefined){c.on=d.inc=='1';return mem()}const i=+d.i;
if(d.a=='del'){c.r.splice(i,1);return mem()}if(d.a=='off'){c.r[i].off=!c.r[i].off;return mem()}
if(d.a=='add'){const v=$('#na').value.trim();if(v){c.r.push({x:v,off:false});mem()}return}
if(d.a=='edit'){const s=b.parentElement.querySelector('span');s.contentEditable=true;s.focus();s.onblur=()=>{s.contentEditable=false;c.r[i].x=s.textContent.trim()||c.r[i].x;mem()}}});
$('#pn').addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.id=='na'){const v=e.target.value.trim();if(v){PM[cur].r.push({x:v,off:false});mem()}}if(e.key=='Enter'&&e.target.isContentEditable){e.preventDefault();e.target.blur()}});
/* как работает: шаги появляются по очереди */
const hw=$('#hw');new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();hw.querySelectorAll('.st').forEach((s,i)=>setTimeout(()=>{s.classList.add('in');hw.style.setProperty('--p',(i+1)*20+'%')},RM?0:i*350))}},{threshold:.3}).observe(hw);
