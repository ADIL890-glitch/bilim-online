(() => {
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const LK='bilimonline-language';
const lang=()=>{try{return localStorage.getItem(LK)||'kk'}catch{return'kk'}};
const L=()=>({kk:0,ru:1,en:2}[lang()]||0);
const page=document.body.dataset.page;
const user=()=>read('bilimonline-current-user',null);
const prog=n=>read('bilimonline-task-progress-detail-0'+n,[]).length;
const done=n=>read('bilimonline-completed-courses',[]).includes('course'+n);
const extra=n=>read('bo-extra-'+n,[]).length;
const TITLES=['Цифрлық сауаттылық','Веб-дизайн негіздері','JavaScript бағдарламалау','Деректер қоры және веб-жоба'];

/* ---------- Тіл сөздігі: [қазақша, орысша, ағылшынша] ---------- */
const D={};[
['Басты бет','Главная','Home'],['Курстар','Курсы','Courses'],['Тесттер','Тесты','Tests'],['Байланыс','Контакты','Contact'],['Тіркелу','Регистрация','Sign up'],['Профиль','Профиль','Profile'],
['Колледжге арналған білім платформасы','Образовательная платформа для колледжей','Learning platform for college students'],
['Білім — кәсіби болашақтың негізі.','Знания — основа профессионального будущего.','Knowledge is the foundation of a professional future.'],
['КОЛЛЕДЖ СТУДЕНТТЕРІНЕ АРНАЛҒАН БАҒДАРЛАМАЛАР','ПРОГРАММЫ ДЛЯ СТУДЕНТОВ КОЛЛЕДЖА','PROGRAMS FOR COLLEGE STUDENTS'],
['Өзіңе сай','Выбери','Choose'],['курсты таңда','свой курс','your course'],
['Төрт деңгейлі оқу жолы. Әр студент өз деңгейіне сәйкес курсты таңдап, тапсырмаларды біртіндеп күрделендіре алады.','Четырёхуровневый путь обучения. Каждый студент выбирает курс по своему уровню и постепенно усложняет задания.','A four-level learning path. Choose a course for your level and take on progressively harder tasks.'],
['ОҚУ ТРАЕКТОРИЯСЫ','УЧЕБНАЯ ТРАЕКТОРИЯ','LEARNING PATH'],['Негізден кәсіби жобаға дейін','От основ до профессионального проекта','From basics to a professional project'],
['Курстардың күрделілігі 1-деңгейден 4-деңгейге қарай артады. Алдыңғы курсты аяқтау келесі деңгейге дайындалуға көмектеседі.','Сложность курсов растёт от 1-го к 4-му уровню. Завершение предыдущего курса помогает подготовиться к следующему.','Difficulty grows from level 1 to level 4. Finishing the previous course prepares you for the next.'],
['Бастапқы деңгей','Начальный уровень','Beginner level'],['Негізгі деңгей','Базовый уровень','Basic level'],['Жоғары деңгей','Продвинутый уровень','Advanced level'],['Кәсіби деңгей','Профессиональный уровень','Professional level'],
['БАСТАПҚЫ','НАЧАЛЬНЫЙ','BEGINNER'],['ОРТАША','СРЕДНИЙ','INTERMEDIATE'],['КҮРДЕЛІ','СЛОЖНЫЙ','ADVANCED'],['ӨТЕ КҮРДЕЛІ','ОЧЕНЬ СЛОЖНЫЙ','EXPERT'],
['Цифрлық сауаттылық','Цифровая грамотность','Digital literacy'],['Веб-дизайн негіздері','Основы веб-дизайна','Web design basics'],['JavaScript бағдарламалау','Программирование на JavaScript','JavaScript programming'],['Деректер қоры және веб-жоба','Базы данных и веб-проект','Databases and web project'],
['Компьютер, файлдар, интернет қауіпсіздігі және ақпаратпен жұмыс.','Компьютер, файлы, интернет-безопасность и работа с информацией.','Computers, files, online safety and working with information.'],
['HTML және CSS арқылы құрылымды веб-бет пен адаптивті интерфейс жасау.','Создание структурных веб-страниц и адаптивного интерфейса на HTML и CSS.','Building structured web pages and responsive interfaces with HTML and CSS.'],
['Айнымалылар, функциялар, массивтер, DOM және интерактивті логика.','Переменные, функции, массивы, DOM и интерактивная логика.','Variables, functions, arrays, the DOM and interactive logic.'],
['SQL, API, деректерді тексеру және толыққанды шағын жоба құрастыру.','SQL, API, проверка данных и создание полноценного мини-проекта.','SQL, APIs, data validation and building a complete small project.'],
['Құрылғылар мен цифрлық орта','Устройства и цифровая среда','Devices and the digital environment'],
['Курсты таңдау','Выбрать курс','Choose course'],['Жалғастыру','Продолжить','Continue'],
['Компьютерлік құрылғылар, файлдық жүйе, интернет және киберқауіпсіздік негіздері.','Компьютерные устройства, файловая система, интернет и основы кибербезопасности.','Computer hardware, the file system, the internet and cybersecurity basics.'],
['HTML семантикасы, CSS селекторлары, Flexbox, Grid және адаптивті бет құрастыру.','Семантика HTML, селекторы CSS, Flexbox, Grid и адаптивная вёрстка.','HTML semantics, CSS selectors, Flexbox, Grid and responsive layout.'],
['Алгоритмдер, функциялар, массивтер, асинхронды код және DOM оқиғалары.','Алгоритмы, функции, массивы, асинхронный код и события DOM.','Algorithms, functions, arrays, asynchronous code and DOM events.'],
['Реляциялық модель, SQL сұраныстары, REST API, валидация және шағын жүйені жобалау.','Реляционная модель, SQL-запросы, REST API, валидация и проектирование небольшой системы.','The relational model, SQL queries, REST APIs, validation and designing a small system.'],
['БАСТАПҚЫ ДЕҢГЕЙ','НАЧАЛЬНЫЙ УРОВЕНЬ','BEGINNER LEVEL'],['НЕГІЗГІ ДЕҢГЕЙ','БАЗОВЫЙ УРОВЕНЬ','BASIC LEVEL'],['ЖОҒАРЫ ДЕҢГЕЙ','ПРОДВИНУТЫЙ УРОВЕНЬ','ADVANCED LEVEL'],['КӘСІБИ ДЕҢГЕЙ','ПРОФЕССИОНАЛЬНЫЙ УРОВЕНЬ','PROFESSIONAL LEVEL'],
['4 сабақ','4 урока','4 lessons'],['4 практикалық тапсырма','4 практических задания','4 practical tasks'],
['Деңгей: Бастапқы деңгей','Уровень: начальный','Level: Beginner'],['Деңгей: Негізгі деңгей','Уровень: базовый','Level: Basic'],['Деңгей: Жоғары деңгей','Уровень: продвинутый','Level: Advanced'],['Деңгей: Кәсіби деңгей','Уровень: профессиональный','Level: Professional'],
['← Курстарға оралу','← Назад к курсам','← Back to courses'],['ОҚУ МАТЕРИАЛДАРЫ','УЧЕБНЫЕ МАТЕРИАЛЫ','LEARNING MATERIALS'],['Сабақтар мен','Уроки и','Lessons and'],['күрделі тапсырмалар','сложные задания','challenging tasks'],
['Әр тапсырманы орындап, жауабыңды тексер. Тапсырмалар біртіндеп күрделенеді.','Выполняй каждое задание и проверяй ответ. Задания постепенно усложняются.','Complete each task and check your answer. Tasks get harder step by step.'],
['Тапсырма:','Задание:','Task:'],['Жауапты тексеру','Проверить ответ','Check answer'],['Курсты аяқтау','Завершить курс','Finish course'],
['Барлық төрт тапсырманы дұрыс орындағаннан кейін курсты аяқталған деп белгілей аласың.','После правильного выполнения всех четырёх заданий можно отметить курс завершённым.','After completing all four tasks correctly you can mark the course as finished.'],
['СТУДЕНТТЕР ПІКІРІ','МНЕНИЯ СТУДЕНТОВ','STUDENT FEEDBACK'],['Пікірлер мен','Отзывы и','Feedback and'],['ұсыныстар','предложения','suggestions'],['Жазылған пікірлер осы браузерде сақталып, төменде көрсетіледі.','Оставленные отзывы сохраняются в этом браузере и показываются ниже.','Submitted feedback is saved in this browser and shown below.'],
['Сенің оқу прогресің','Твой учебный прогресс','Your learning progress'],
['{a}/16 тапсырма орындалды. Курсты таңдап, оқуды жалғастыр.','{a}/16 заданий выполнено. Выбери курс и продолжай обучение.','{a}/16 tasks completed. Pick a course and keep learning.'],
['Барлық курс аяқталды — тамаша!','Все курсы завершены — отлично!','All courses completed — great job!'],
['Прогресс: {a}/4 тапсырма','Прогресс: {a}/4 заданий','Progress: {a}/4 tasks'],['{a}/4 тапсырма','{a}/4 заданий','{a}/4 tasks'],['Аяқталған','Завершён','Completed'],
['📖 Толық сабақ мәтіні және бейне','📖 Полный текст урока и видео','📖 Full lesson text and video'],['Бейнесабақ жақында қосылады','Видеоурок скоро появится','Video lesson coming soon'],
['Қосымша тапсырмалар','Дополнительные задания','Extra tasks'],['Қосымша жаттығулар: біліміңді тереңдет.','Дополнительные упражнения: углубляй знания.','Extra practice: deepen your knowledge.'],
['Қосымша: {a}/3','Дополнительно: {a}/3','Extra: {a}/3'],['Дұрыс!','Верно!','Correct!'],['Қате. Қайта көр.','Неверно. Попробуй ещё.','Wrong. Try again.'],
['🎓 Сертификат','🎓 Сертификат','🎓 Certificate'],['Курсты аяқтап, «Курсты аяқтау» батырмасын бас — сертификатты жүктей аласың.','Завершите курс и нажмите «Завершить курс» — затем можно скачать сертификат.','Finish the course and press “Finish course” to download your certificate.'],
['Сертификатты жүктеу','Скачать сертификат','Download certificate'],['Келесі курс →','Следующий курс →','Next course →'],
['СЕРТИФИКАТ','СЕРТИФИКАТ','CERTIFICATE'],['Төмендегі студент курсты сәтті аяқтады','Настоящим подтверждается, что студент успешно завершил курс','This certifies that the student has successfully completed the course'],
['Курстың барлық тапсырмалары сәтті орындалды','Все задания курса успешно выполнены','All course tasks were completed successfully'],
['Күні','Дата','Date'],['Нөмірі','Номер','No.'],['Bilim Online әкімшілігі','Администрация Bilim Online','Bilim Online Administration'],['Студент','Студент','Student'],
['Менің профилім','Мой профиль','My profile'],['Колледж','Колледж','College'],['Мамандығы','Специальность','Specialty'],['Таңдаған курс','Выбранный курс','Chosen course'],['Электрондық пошта','Электронная почта','Email'],
['Аяқталған курстар','Завершённые курсы','Completed courses'],['Орындалған тапсырмалар','Выполненные задания','Tasks done'],['Қосымша жаттығулар','Доп. упражнения','Extra exercises'],
['Курстарым','Мои курсы','My courses'],['Курсқа өту','Перейти к курсу','Open course'],['Аккаунттан шығу','Выйти из аккаунта','Log out']
].forEach(([k,...v])=>D[k]=v);
const t=(k,v={})=>{let r=L()&&D[k]?D[k][L()-1]:k;for(const x in v)r=r.replace('{'+x+'}',v[x]);return r;};
const orig=new WeakMap();
function walk(){
  const i=L();
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),arr=[];let n;while(n=w.nextNode())arr.push(n);
  arr.forEach(n=>{
    const p=n.parentElement;if(!p||p.closest('[data-i18n],script,style,textarea,.no-tr'))return;
    if(!orig.has(n))orig.set(n,n.nodeValue);
    const o=orig.get(n),k=o.trim();if(!k)return;
    if(!i){n.nodeValue=o;return;}
    let r=D[k]&&D[k][i-1];
    if(!r){const m=k.match(/^(.+) · (\d)-САБАҚ$/);if(m&&D[m[1]])r=D[m[1]][i-1]+' · '+(i===1?'Урок ':'Lesson ')+m[2];}
    if(r)n.nodeValue=o.replace(k,r);
  });
}
const DYNAMIC=['courses','course-detail','profile'];

/* ---------- Мереке: анимация ---------- */
function celebrate(el){
  el.classList.remove('win');void el.offsetWidth;el.classList.add('win');
  const r=el.getBoundingClientRect(),box=document.createElement('div');box.className='confetti';
  box.style.cssText=`left:${r.left+r.width/2+scrollX}px;top:${r.top+scrollY+36}px`;
  for(let i=0;i<28;i++){const s=document.createElement('i'),a=Math.random()*6.28,d=70+Math.random()*130;
    s.style.cssText=`--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d-50}px;--r:${Math.random()*720}deg;background:${['#1769e0','#23a17b','#f2b84b','#ef6f6c','#7c5cff'][i%5]}`;box.append(s);}
  document.body.append(box);setTimeout(()=>box.remove(),1400);
}

/* ---------- Сертификат ---------- */
async function certificate(n){
  try{await Promise.all([document.fonts.load('800 60px Manrope'),document.fonts.load('600 24px Inter')])}catch{}
  const u=user()||{},name=u.name||t('Студент'),title=t(TITLES[n-1]);
  const c=document.createElement('canvas');c.width=2400;c.height=1700;const x=c.getContext('2d');x.scale(2,2);
  const F=(w,s)=>`${w} ${s}px Manrope, Inter, system-ui, sans-serif`;
  const rr=(a,b,w,h,r)=>{x.beginPath();x.roundRect?x.roundRect(a,b,w,h,r):x.rect(a,b,w,h)};
  const sp=v=>{try{x.letterSpacing=v}catch{}};
  let g=x.createLinearGradient(0,0,1200,850);g.addColorStop(0,'#fff');g.addColorStop(1,'#eaf3ff');x.fillStyle=g;x.fillRect(0,0,1200,850);
  x.strokeStyle='#1769e00e';x.lineWidth=2;for(let r=110;r<760;r+=62){x.beginPath();x.arc(600,425,r,0,7);x.stroke();}
  x.strokeStyle='#1769e0';x.lineWidth=12;x.strokeRect(28,28,1144,794);
  x.strokeStyle='#d4a63a';x.lineWidth=3;x.strokeRect(50,50,1100,750);
  x.strokeStyle='#9cc3f3';x.lineWidth=1.5;x.strokeRect(60,60,1080,730);
  [[50,50,1,1],[1150,50,-1,1],[50,800,1,-1],[1150,800,-1,-1]].forEach(([a,b,sx,sy])=>{
    x.fillStyle='#d4a63a';x.beginPath();x.moveTo(a,b);x.lineTo(a+sx*52,b);x.lineTo(a,b+sy*52);x.fill();
    x.fillStyle='#1769e0';x.beginPath();x.moveTo(a,b);x.lineTo(a+sx*32,b);x.lineTo(a,b+sy*32);x.fill();});
  x.textAlign='center';
  g=x.createLinearGradient(0,0,0,52);g.addColorStop(0,'#3b8cf0');g.addColorStop(1,'#1769e0');x.fillStyle=g;rr(574,86,52,52,14);x.fill();
  x.fillStyle='#fff';x.font=F(800,22);x.fillText('BO',600,121);
  x.fillStyle='#1769e0';x.font=F(800,20);sp('6px');x.fillText('BILIM ONLINE',600,170);
  x.fillStyle='#142846';x.font=F(800,60);sp('10px');x.fillText(t('СЕРТИФИКАТ'),600,250);sp('0px');
  x.strokeStyle='#d4a63a';x.lineWidth=2;x.beginPath();x.moveTo(420,278);x.lineTo(575,278);x.moveTo(625,278);x.lineTo(780,278);x.stroke();
  x.fillStyle='#d4a63a';x.beginPath();x.moveTo(600,268);x.lineTo(610,278);x.lineTo(600,288);x.lineTo(590,278);x.fill();
  x.fillStyle='#58708e';x.font=F(500,20);x.fillText(t('Төмендегі студент курсты сәтті аяқтады'),600,335);
  let s=60;x.font=F(800,s);while(x.measureText(name).width>780&&s>28){s-=2;x.font=F(800,s);}
  x.fillStyle='#1769e0';x.fillText(name,600,420);
  x.strokeStyle='#d4a63a';x.lineWidth=2;x.beginPath();x.moveTo(300,442);x.lineTo(900,442);x.stroke();
  s=40;x.font=F(800,s);while(x.measureText('«'+title+'»').width>900&&s>22){s-=2;x.font=F(800,s);}
  x.fillStyle='#142846';x.fillText('«'+title+'»',600,520);
  x.fillStyle='#58708e';x.font=F(500,19);x.fillText(t('Курстың барлық тапсырмалары сәтті орындалды'),600,565);
  const loc={kk:'kk-KZ',ru:'ru-RU',en:'en-GB'}[lang()]||'kk-KZ',now=new Date();
  let h=0;for(const ch of (u.email||name))h=(h*31+ch.charCodeAt(0))>>>0;
  const id='BO-'+now.getFullYear()+'-'+n+'-'+h.toString(16).toUpperCase().slice(0,6).padStart(6,'0');
  x.textAlign='left';x.fillStyle='#142846';x.font=F(700,18);x.fillText(t('Күні')+': '+now.toLocaleDateString(loc),140,712);
  x.fillStyle='#58708e';x.font=F(500,16);x.fillText(t('Нөмірі')+': '+id,140,742);
  x.fillStyle='#d4a63a';x.beginPath();x.moveTo(555,720);x.lineTo(535,800);x.lineTo(560,788);x.lineTo(575,805);x.lineTo(585,735);x.fill();
  x.beginPath();x.moveTo(645,720);x.lineTo(665,800);x.lineTo(640,788);x.lineTo(625,805);x.lineTo(615,735);x.fill();
  g=x.createRadialGradient(600,690,10,600,690,66);g.addColorStop(0,'#f6dc8d');g.addColorStop(1,'#c4921f');x.fillStyle=g;x.beginPath();x.arc(600,690,66,0,7);x.fill();
  x.strokeStyle='#fff';x.lineWidth=2.5;x.beginPath();x.arc(600,690,54,0,7);x.stroke();
  x.textAlign='center';x.fillStyle='#fff';x.font=F(800,40);x.fillText('★',600,704);
  x.font=F(800,10);sp('2px');x.fillText('BILIM ONLINE',600,728);sp('0px');
  x.strokeStyle='#142846';x.lineWidth=1.5;x.beginPath();x.moveTo(850,735);x.lineTo(1060,735);x.stroke();
  x.fillStyle='#1769e0';x.font='italic 600 30px Georgia, serif';x.fillText('Bilim Online',955,722);
  x.fillStyle='#58708e';x.font=F(600,15);x.fillText(t('Bilim Online әкімшілігі'),955,760);
  c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='bilim-online-certificate-'+n+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)});
}

/* ---------- Жалпы: тақырып, жоғарыға батырма ---------- */
function chrome(){
  const u=user(),nav=$('[data-nav]'),act=$('.header-actions');
  if(u&&u.name){
    if(nav){$$('a[href="welcome.html#register"]',nav).forEach(a=>a.remove());
      const p=document.createElement('a');p.href='profile.html';p.textContent='Профиль';if(page==='profile')p.setAttribute('aria-current','page');nav.append(p);}
    if(act){const a=document.createElement('a');a.className='user-chip no-tr';a.href='profile.html';a.textContent=u.name.split(' ')[0];act.prepend(a);}
  }
  const b=document.createElement('button');b.className='to-top';b.type='button';b.textContent='↑';b.setAttribute('aria-label','Up');
  b.onclick=()=>scrollTo({top:0,behavior:'smooth'});document.body.append(b);
  addEventListener('scroll',()=>b.classList.toggle('show',scrollY>500),{passive:true});
  const sel=$('#language-select');
  if(sel)sel.addEventListener('change',()=>{try{localStorage.setItem(LK,sel.value)}catch{}
    if(DYNAMIC.includes(page))setTimeout(()=>location.reload(),60);else walk();});
}

/* ---------- Курстар беті ---------- */
function dashboard(){
  const intro=$('.path-intro');if(!intro)return;
  const total=[1,2,3,4].reduce((s,n)=>s+prog(n),0),pct=Math.round(total/16*100);
  const d=document.createElement('div');d.className='dash';
  d.innerHTML=`<div class="dash-ring" style="--p:${pct}%"><span>${pct}%</span></div><div><h3>${t('Сенің оқу прогресің')}</h3><p>${pct===100?t('Барлық курс аяқталды — тамаша!'):t('{a}/16 тапсырма орындалды. Курсты таңдап, оқуды жалғастыр.',{a:total})}</p></div>`;
  intro.after(d);
  $$('.path-card').forEach((c,i)=>{
    const n=i+1,p=prog(n),btn=$('.button',c);if(!btn)return;
    const w=document.createElement('div');
    w.innerHTML=`<div class="pbar"><i style="width:${p*25}%"></i></div><div class="pbar-label">${t('{a}/4 тапсырма',{a:p})}${done(n)?' · ✓ '+t('Аяқталған'):''}</div>`;
    btn.before(w);
    if(p>0&&p<4)btn.firstChild.textContent=t('Жалғастыру')+' ';
  });
}

/* ---------- Курс беті ---------- */
function courseTools(){
  const m=document.body.className.match(/detail-0(\d)/);if(!m)return;
  const n=+m[1],list=$('.lesson-list');if(!list)return;
  const bar=document.createElement('div');bar.className='course-progress';bar.innerHTML='<strong></strong><div class="pbar"><i></i></div>';list.before(bar);
  const fin=$('.course-finish-panel');
  const panel=document.createElement('div');panel.className='cert-panel';
  panel.innerHTML='<h3>🎓 Сертификат</h3><p>Курсты аяқтап, «Курсты аяқтау» батырмасын бас — сертификатты жүктей аласың.</p><button class="button button-primary" type="button" disabled>Сертификатты жүктеу</button>';
  (fin||list).after(panel);
  const cert=$('button',panel);cert.onclick=()=>certificate(n);
  if(n<4){const a=document.createElement('a');a.className='button button-secondary next-course';a.href='course'+(n+1)+'.html';a.textContent='Келесі курс →';panel.append(a);}
  const upd=()=>{const got=read('bilimonline-task-progress-detail-0'+n,[]);
    $('strong',bar).textContent=t('Прогресс: {a}/4 тапсырма',{a:got.length});$('i',bar).style.width=got.length*25+'%';
    $$('.lesson-card').forEach((c,i)=>c.classList.toggle('solved',got.includes(i)));cert.disabled=!done(n);};
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-check],[data-finish-course]');if(!b)return;
    setTimeout(()=>{upd();const c=b.closest('.lesson-card'),f=c&&$('.task-feedback',c);if(f&&f.classList.contains('good'))celebrate(c);},90);
  });
  upd();
  const s=document.createElement('script');s.src='assets/lessons.js';s.onload=()=>{lessons(n);walk();};document.body.append(s);
}
function videoId(v){const m=String(v||'').match(/(?:v=|youtu\.be\/|embed\/|^)([\w-]{11})(?:[?&#]|$)/);return m&&m[1];}
function lessons(n){
  const data=window.BO_LESSONS&&BO_LESSONS[n];if(!data)return;
  $$('.lesson-card').forEach((c,i)=>{
    const main=$('.lesson-main',c);if(!main||!data.t[i])return;
    const d=document.createElement('details');d.className='more';
    d.innerHTML='<summary>📖 Толық сабақ мәтіні және бейне</summary><div class="more-body"><p></p><div class="video"></div></div>';
    $('p',d).textContent=data.t[i];
    const box=$('.video',d),id=videoId(data.v&&data.v[i]);
    if(!id)box.innerHTML='<div class="video-empty">▶ <span>Бейнесабақ жақында қосылады</span></div>';
    d.addEventListener('toggle',()=>{if(d.open&&id&&!box.firstChild){const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+id;f.title='Video';f.loading='lazy';f.allowFullscreen=true;f.allow='encrypted-media; picture-in-picture';box.append(f);}});
    main.append(d);
  });
  const key='bo-extra-'+n,got=new Set(read(key,[])),p=document.createElement('section');p.className='extra-panel';
  p.innerHTML='<h3>Қосымша тапсырмалар</h3><p class="extra-sub">Қосымша жаттығулар: біліміңді тереңдет.</p><div class="extra-score"></div><div class="extra-list"></div>';
  const score=()=>{$('.extra-score',p).textContent=t('Қосымша: {a}/3',{a:got.size});};
  data.q.forEach((x,i)=>{
    const q=document.createElement('div');q.className='extra-q';q.innerHTML='<strong></strong><div class="extra-opts"></div><p class="task-feedback"></p>';
    $('strong',q).textContent=(i+1)+'. '+x.q;const fb=$('.task-feedback',q),opts=$('.extra-opts',q);
    x.o.forEach((o,j)=>{
      const b=document.createElement('button');b.type='button';b.className='extra-opt no-tr';b.textContent=o;
      b.onclick=()=>{
        if(q.dataset.done)return;
        if(j===x.c){q.dataset.done=1;got.add(i);write(key,[...got]);b.classList.add('good');$$('.extra-opt',q).forEach(z=>z.disabled=true);fb.className='task-feedback good';fb.textContent=t('Дұрыс!')+' '+x.e;celebrate(q);score();}
        else{b.classList.add('bad');b.disabled=true;fb.className='task-feedback bad';fb.textContent=t('Қате. Қайта көр.');}
      };
      opts.append(b);
    });
    if(got.has(i)){q.dataset.done=1;$$('.extra-opt',q).forEach((z,j)=>{z.disabled=true;if(j===x.c)z.classList.add('good');});fb.className='task-feedback good';fb.textContent=t('Дұрыс!')+' '+x.e;}
    $('.extra-list',p).append(q);
  });
  score();
  const fin=$('.course-finish-panel');(fin||$('.lesson-list')).before(p);
}

/* ---------- Профиль беті ---------- */
function profile(){
  const u=user(),root=$('#profile-root');if(!root)return;
  if(!u){location.replace('welcome.html');return;}
  const esc=s=>String(s||'—').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
  const tasks=[1,2,3,4].reduce((s,n)=>s+prog(n),0),ext=[1,2,3,4].reduce((s,n)=>s+extra(n),0),dn=[1,2,3,4].filter(done).length;
  const ini=u.name.trim().split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase();
  root.innerHTML=`<section class="prof-card"><div class="avatar no-tr">${esc(ini)}</div><div class="prof-id"><h1 class="no-tr">${esc(u.name)}</h1><p class="no-tr">${esc(u.email)}</p></div><button class="button button-secondary" type="button" data-logout>Аккаунттан шығу</button></section>
  <section class="prof-info"><div><small>Колледж</small><b class="no-tr">${esc(u.college)}</b></div><div><small>Мамандығы</small><b class="no-tr">${esc(u.specialty)}</b></div><div><small>Таңдаған курс</small><b class="no-tr">${esc(u.course)}</b></div></section>
  <section class="prof-stats"><div><b>${dn}/4</b><span>Аяқталған курстар</span></div><div><b>${tasks}/16</b><span>Орындалған тапсырмалар</span></div><div><b>${ext}/12</b><span>Қосымша жаттығулар</span></div></section>
  <h2 class="prof-h">Курстарым</h2><div class="prof-courses">${TITLES.map((tt,i)=>{const n=i+1,p=prog(n);return `<article class="prof-course"><div><span class="path-number">0${n}</span></div><div class="prof-course-main"><h3>${tt}</h3><div class="pbar"><i style="width:${p*25}%"></i></div><small>${t('{a}/4 тапсырма',{a:p})}${done(n)?' · ✓ '+t('Аяқталған'):''}</small></div><div class="prof-actions"><a class="button button-small button-primary" href="course${n}.html">Курсқа өту</a>${done(n)?`<button class="button button-small button-secondary" type="button" data-cert="${n}">Сертификатты жүктеу</button>`:''}</div></article>`}).join('')}</div>`;
  root.addEventListener('click',e=>{
    if(e.target.closest('[data-logout]'))location.href='welcome.html?logout=1';
    const b=e.target.closest('[data-cert]');if(b)certificate(+b.dataset.cert);
  });
}

const cloud=()=>{if(window.BO_FIREBASE)return;const a=document.createElement('script');a.src='assets/firebase-config.js';a.onload=()=>{const m=document.createElement('script');m.type='module';m.src='assets/cloud.js';document.body.append(m)};document.body.append(a);};
const go=()=>{cloud();chrome();if(page==='courses')dashboard();if(page==='course-detail')courseTools();if(page==='profile')profile();walk();};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
})();
