"use strict";
/* Общие помощники и вымышленные данные всех страниц */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ic=(n,cls='')=>`<svg class="i ${cls}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const fmt=n=>n.toLocaleString('ru-RU');
const plural=(n,a,b,c)=>{const m=n%10,h=n%100;return m===1&&h!==11?a:m>=2&&m<=4&&(h<12||h>14)?b:c};
const devs=n=>`${fmt(n)} ${plural(n,'устройство','устройства','устройств')}`;

let seed=7;const rnd=()=>(seed=(seed*48271)%2147483647)/2147483647;
const NOW=new Date(2026,11,28,14,32);
const p2=n=>String(n).padStart(2,'0');
const dt=d=>`${p2(d.getDate())}.${p2(d.getMonth()+1)}.${d.getFullYear()} ${p2(d.getHours())}:${p2(d.getMinutes())}`;
const short=d=>`${p2(d.getDate())}.${p2(d.getMonth()+1)} ${p2(d.getHours())}:${p2(d.getMinutes())}`;
const ago=m=>new Date(NOW-m*60000);
const rel=m=>m==null?'ни разу':m<1?'только что':m<60?`${m} мин назад`:m<1440?`${Math.floor(m/60)} ч назад`:`${Math.floor(m/1440)} дн. назад`;
const timeCell=d=>`<time class="nowrap" title="${dt(d)}">${short(d)}</time>`;
const uuid=s=>{let h=2166136261;const part=()=>{for(const c of s+h){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0}return h.toString(16).padStart(8,'0')};const x=part()+part()+part()+part();return `${x.slice(0,8)}-${x.slice(8,12)}-4${x.slice(13,16)}-a${x.slice(17,20)}-${x.slice(20,32)}`};
const hex=n=>Array.from({length:n},()=>'0123456789abcdef'[Math.floor(rnd()*16)]).join('');

const KIDS=[{kid:'prod-2026-a',status:'active'},{kid:'prod-2026-b',status:'active'},{kid:'lab-test',status:'active'},{kid:'prod-2025',status:'revoked'}];
const USERS=[['a.sokolova@example.test','admin',0],['i.petrenko@example.test','operator',0],['d.kovalenko@example.test','operator',0],['m.bondar@example.test','viewer',0],['qa.stand@example.test','viewer',0],['o.lysenko@example.test','operator',1]];

/* ===== Модели: справочник, GET /api/v1/models ===== */
const MODELS=[{code:'esp32-s3',name:'Контроллер на ESP32-S3'},{code:'stm32f407',name:'Контроллер на STM32F407'},{code:'demo-board',name:'Пример без устройств и релизов'}];
const modelOpts=cur=>MODELS.map(m=>`<option value="${m.code}" ${m.code===cur?'selected':''}>${m.code}</option>`).join('');
const modelUse=c=>({devices:D.filter(d=>d.model===c).length,releases:R.filter(r=>r.model===c).length});

/* ===== Релизы: модель, версия, код, размер, статус, цель, дней назад, ревизии ===== */
const R=[['esp32-s3','1.4.0',14,1161216,'ready','group',1,[1,2]],['stm32f407','2.4.1',24,412672,'ready','all',2,[1]],['esp32-s3','1.3.0',13,1153024,'ready','all',9,[1,2]],
  ['stm32f407','2.4.0',23,409600,'ready','all',34,[1]],['esp32-s3','1.2.5',12,1140736,'retired','all',20,[1,2]],['esp32-s3','1.2.0',11,1139712,'ready','all',62,[1,2]],
  ['stm32f407','2.3.0',22,398336,'retired','group',70,[1]],['esp32-s3','1.1.0',10,1122304,'retired','all',130,[1,2]]]
  .map((r,i)=>({id:i,uid:uuid('rel'+r[0]+r[1]),model:r[0],version:r[1],code:r[2],size:r[3],status:r[4],target:r[5],group:null,date:ago(r[6]*1440+200+i*13),age:r[6]*1440+200+i*13,revs:r[7],sha:hex(64),kid:r[6]>90?'prod-2025':(i%3?'prod-2026-a':'prod-2026-b'),sec:r[0]==='esp32-s3'?3:2}));
const relName=r=>`${r.model} ${r.version}`;
const relBy=(m,v)=>R.find(r=>r.model===m&&r.version===v);
const codeOf=(m,v)=>{const r=relBy(m,v);return r?r.code:0};

/* ===== Устройства ===== */
const D=[];
for(let i=0;i<4812;i++){
  const esp=rnd()<.68,model=esp?'esp32-s3':'stm32f407',transport=esp?'network':(rnd()<.6?'ble':'network');
  const y=rnd();const seen=y<.4?Math.floor(rnd()*60):y<.72?60+Math.floor(rnd()*4300):4400+Math.floor(rnd()*rnd()*45000);
  D.push({serial:`WW-${esp?'S3':'F4'}-${String(1001+i).padStart(6,'0')}`,model,rev:esp?(rnd()<.7?2:1):1,transport,status:rnd()<.006?'blocked':'active',seen,
    base:esp?(rnd()<.95?'1.2.0':'1.1.0'):(rnd()<.95?'2.4.0':'2.3.0'),version:null});
}
const DEV=new Map(D.map(d=>[d.serial,d]));

/* ===== Группы: именованные списки серийных номеров. Часть номеров сервису ещё не известна ===== */
const serialsOf=(model,a,b)=>D.filter(d=>d.model===model&&d.status==='active').slice(a,b).map(d=>d.serial);
const GROUPS=[
  {name:'Тестовый стенд ESP32',serials:['WW-S3-001107',...serialsOf('esp32-s3',40,52),'WW-S3-009001','WW-S3-009002'],by:'i.petrenko@example.test'},
  {name:'Тестовый стенд STM32',serials:serialsOf('stm32f407',3,9),by:'d.kovalenko@example.test'},
  {name:'Пилотные объекты, Киев',serials:serialsOf('esp32-s3',200,262),by:'i.petrenko@example.test'},
  {name:'Склад, партия декабря',serials:Array.from({length:240},(_,i)=>`WW-S3-${String(9100+i).padStart(6,'0')}`),by:'d.kovalenko@example.test'}
].map((g,i)=>({id:uuid('grp'+i),created:ago(1440*(40-i*9)),...g}));
const groupBy=id=>GROUPS.find(g=>g.id===id);
R[0].group=GROUPS[0].id;R[6].group=GROUPS[1].id;
const relSerials=r=>r.target==='group'&&groupBy(r.group)?groupBy(r.group).serials:[];
/* действующие релизы, назначенные группе: пока они есть, группу удалить нельзя */
const activeReleasesOf=g=>R.filter(r=>r.status==='ready'&&r.target==='group'&&r.group===g.id);

/* Правило выбора: группа тестового релиза, иначе новейший действующий релиз модели «для всех»; только если код новее */
const byCode=(a,b)=>b.code-a.code;
function releaseFor(serial,model){
  const act=R.filter(r=>r.model===model&&r.status==='ready').sort(byCode);
  const test=act.find(r=>r.target==='group'&&relSerials(r).includes(serial));
  return test?{r:test,why:`номер в группе «${groupBy(test.group).name}»`}:{r:act.find(r=>r.target==='all'),why:'новейший действующий релиз модели'};
}
function nextFor(d){
  if(d.status==='blocked')return {none:'Ничего: устройство заблокировано.'};
  const x=releaseFor(d.serial,d.model);
  if(!x.r)return {none:'Ничего: для этой модели нет действующего релиза.'};
  if(!x.r.revs.includes(d.rev))return {none:`Ничего: релиз ${x.r.version} не подходит ревизии ${d.rev}.`};
  if(d.version&&x.r.code<=codeOf(d.model,d.version))return {none:`Ничего: установленная ${d.version} не старее ${x.r.version} (${x.why}).`};
  if(ATT.some(a=>a.serial===d.serial&&a.r===x.r&&['rolled_back','failed'].includes(a.state)))return {none:`Ничего: после отката или сбоя ${x.r.version} этому устройству не предлагается. Нужна новая версия.`};
  return x;
}

/* ===== Попытки обновления (deployments): создаются, только когда устройство вышло на связь ===== */
const ATT=[];
const FAILS=['download_failed','download_failed','hash_mismatch','flash_error','no_space'],ROLLS=['selftest_failed','selftest_failed','selftest_failed','watchdog','boot_rejected'];
function attempt(d,r,from,state,minutes,o={}){
  const a={id:uuid(d.serial+'>'+r.version+minutes),serial:d.serial,model:d.model,r,from,to:r.version,target:r.target,state,offered:ago(minutes),
    finished:['confirmed','rolled_back','failed','cancelled'].includes(state)?ago(Math.max(0,minutes-4-Math.floor(rnd()*30))):null,pct:o.pct,error:o.error};
  ATT.push(a);return a;
}
const HERO={device:'WW-S3-001042','device-rollback':'WW-F4-001187','device-failed':'WW-S3-002311','device-ok':'WW-S3-001107','device-waiting':'WW-F4-003056','device-offline':'WW-S3-003410','device-blocked':'WW-S3-000988','device-new':'WW-S3-005901'};
const heroSet=new Set(Object.values(HERO));
D.forEach(d=>{
  if(heroSet.has(d.serial))return;
  d.version=d.base;
  if(d.model==='esp32-s3'&&d.base==='1.2.0'&&rnd()<.55)attempt(d,R[5],'1.1.0','confirmed',R[5].age-30-Math.floor(rnd()*20000));
  if(d.model==='stm32f407'&&d.base==='2.4.0'&&rnd()<.55)attempt(d,R[3],'2.3.0','confirmed',R[3].age-30-Math.floor(rnd()*20000));
  const n=nextFor(d);if(!n.r||d.seen>n.r.age)return; /* не выходило на связь после релиза: ждёт */
  const r=n.r,bad=r.version==='2.4.1'?.045:.012,x=rnd();
  const min=Math.min(r.age-5,d.seen+10+Math.floor(rnd()*(r.age-d.seen)*.8));
  if(x<bad)attempt(d,r,d.version,'rolled_back',min,{error:ROLLS[Math.floor(rnd()*ROLLS.length)]});
  else if(x<bad+.011)attempt(d,r,d.version,'failed',min,{error:d.transport==='ble'?'ble_transfer_failed':FAILS[Math.floor(rnd()*FAILS.length)]});
  else if(x<bad+.05)attempt(d,r,d.version,['offered','downloading','downloading','installing','downloaded'][Math.floor(rnd()*5)],Math.min(r.age-5,d.seen+2),{pct:5+Math.floor(rnd()*90)});
  else{attempt(d,r,d.version,'confirmed',min);d.version=r.version}
});
/* Герои прототипа */
(()=>{
  const h=(k,p)=>{let d=DEV.get(HERO[k]);if(!d){d={serial:HERO[k]};D.push(d);DEV.set(d.serial,d)}Object.assign(d,p);return d};
  let d=h('device',{model:'esp32-s3',rev:2,transport:'network',status:'active',version:'1.2.0',seen:1});attempt(d,R[5],'1.1.0','confirmed',52000);attempt(d,R[2],'1.2.0','downloading',9,{pct:45});
  d=h('device-rollback',{model:'stm32f407',rev:1,transport:'network',status:'active',version:'2.4.0',seen:3});attempt(d,R[3],'2.3.0','confirmed',41000);attempt(d,R[1],'2.4.0','rolled_back',212,{error:'selftest_failed'});
  d=h('device-failed',{model:'esp32-s3',rev:2,transport:'network',status:'active',version:'1.2.0',seen:6});attempt(d,R[2],'1.2.0','failed',1520,{error:'download_failed'});
  d=h('device-ok',{model:'esp32-s3',rev:2,transport:'network',status:'active',version:'1.4.0',seen:2});attempt(d,R[2],'1.2.0','confirmed',9000);attempt(d,R[0],'1.3.0','confirmed',280);
  d=h('device-waiting',{model:'stm32f407',rev:1,transport:'ble',status:'active',version:'2.4.0',seen:16400});attempt(d,R[3],'2.3.0','confirmed',24000);
  d=h('device-offline',{model:'esp32-s3',rev:1,transport:'network',status:'active',version:'1.2.0',seen:2900});attempt(d,R[2],'1.2.0','downloading',2900,{pct:60});
  d=h('device-blocked',{model:'esp32-s3',rev:1,transport:'network',status:'blocked',version:'1.2.0',seen:25000});attempt(d,R[5],'1.1.0','confirmed',52000);
  h('device-new',{model:'esp32-s3',rev:2,transport:'network',status:'registered',version:null,seen:null});
})();
ATT.sort((a,b)=>b.offered-a.offered);
const attemptsOf=serial=>ATT.filter(a=>a.serial===serial);
const ACTIVE=['offered','downloading','downloaded','installing'];
/* связь пропала посреди обновления: устройство давно не выходило */
const stalled=a=>ACTIVE.includes(a.state)&&DEV.get(a.serial).seen>60;

/* Счётчики релиза, как Release.counts: confirmed, waiting, rolled_back, failed */
const countCache={};
function countsOf(r){
  if(countCache[r.id])return countCache[r.id];
  const last=new Map();ATT.filter(a=>a.r===r).forEach(a=>{if(!last.has(a.serial))last.set(a.serial,a.state)});
  const c={confirmed:0,waiting:0,rolled_back:0,failed:0};
  last.forEach(s=>{if(s==='confirmed'||s==='rolled_back'||s==='failed')c[s]++});
  if(r.status==='ready'){
    const done=s=>['confirmed','rolled_back','failed'].includes(s);
    c.waiting=D.filter(d=>d.model===r.model&&!done(last.get(d.serial))&&nextFor(d).r===r).length+relSerials(r).filter(s=>!DEV.has(s)).length;
  }
  return countCache[r.id]=c;
}

/* ===== Словарь состояний ===== */
const ST={
  l_info:['idle','info','Инфо'],l_warning:['warn','warn','Предупр.'],l_error:['bad','x','Ошибка'],
  offered:['idle','box','Получило задание'],downloading:['info','down','Скачивается'],downloaded:['info','box','Скачано'],installing:['info','spin','Устанавливается'],
  confirmed:['ok','check','Обновилось'],rolled_back:['warn','back','Откат'],failed:['bad','x','Сбой'],cancelled:['idle','slash','Отменено'],
  waiting:['idle','clock','Ждёт выхода на связь'],unknown:['idle','clock','Ещё не выходило на связь'],
  d_registered:['idle','clock','Ещё не выходило на связь'],d_active:['ok','dot','Активно'],d_blocked:['bad','lock','Заблокировано'],
  ready:['ok','check','Действует'],retired:['idle','slash','Отозван'],
  t_all:['info','layers','Все устройства'],t_group:['warn','group','Группа'],
  k_active:['ok','check','Действует'],k_revoked:['bad','slash','Отозван'],
  u_on:['ok','dot','Активен'],u_off:['idle','slash','Отключён']
};
const S=(k,extra='',cls='')=>{const s=ST[k];return `<span class="st ${s[0]} ${cls}" title="${k.replace(/^[a-z]_/,'')}">${ic(s[1])}${s[2]}${extra}</span>`};
const STEPS=['offered','downloading','downloaded','installing','confirmed'];
const TR={network:'Сеть',ble:'BLE'};

/* Коды ошибок: этап, где обычно возникают, и что делать. Требует проверки командой прошивок. */
const ERR={
  download_failed:[1,'Устройство не смогло скачать образ до конца.','Плохая связь, истекла ссылка, недоступно хранилище.',['Проверить связь на объекте','Следующая попытка начнётся сама, когда устройство выйдет на связь']],
  hash_mismatch:[2,'Скачанный файл не совпал с хешем из подписанного манифеста.','Файл повреждён при передаче или в хранилище.',['Если повторяется на нескольких устройствах, отозвать релиз']],
  bad_signature:[0,'Устройство не приняло подпись манифеста.','Пакет подписан ключом, которого нет в прошивке устройства, или повреждён.',['Отозвать релиз и сверить ключ с зашитыми в прошивку']],
  unknown_key:[0,'Устройство не знает ключ, которым подписан манифест.','Прошивка устройства старше, чем ключ релиза.',['Собрать релиз с ключом, который есть на устройстве']],
  incompatible:[0,'Релиз не подходит модели или ревизии платы.','Неверно указаны модель или ревизия.',['Проверить ревизию платы на месте']],
  downgrade:[0,'Устройство отклонило версию не новее текущей.','Релиз старше или равен установленному.',['Выпустить релиз с большим кодом версии']],
  no_space:[1,'На устройстве не хватило места под образ.','Образ вырос или разметка памяти меньше ожидаемой.',['Сравнить размер релиза с размером слота']],
  decrypt_failed:[3,'Устройство не расшифровало образ.','Образ зашифрован не тем ключом.',['Отозвать релиз и проверить конвейер сборки']],
  flash_error:[3,'Ошибка записи во flash.','Неисправность памяти или сбой питания.',['Если повторится на этом устройстве, проверить плату']],
  boot_rejected:[3,'Загрузчик отказался запускать новый образ.','Подпись или формат образа не приняты загрузчиком.',['Отозвать релиз и проверить сборку и подпись образа']],
  selftest_failed:[3,'Новая прошивка запустилась, но не прошла самопроверку.','Не стартовали основные задачи, не читается конфигурация или нет связи.',['Отозвать релиз, пока причина не найдена','Исправить и выпустить релиз с большим кодом версии']],
  watchdog:[3,'Новая прошивка зависла, устройство перезагрузил сторожевой таймер.','Дефект в прошивке.',['Отозвать релиз и проверить на стенде']],
  ble_transfer_failed:[1,'Передача по BLE прервалась.','Телефон отошёл от устройства или приложение закрыто.',['Повторить передачу из приложения рядом с устройством']]
};
const RULE='Устройство само приходит за прошивкой. Если его номер есть в группе действующего тестового релиза, оно получает этот релиз, иначе новейший действующий релиз своей модели. Прошивка выдаётся, только если её код версии выше, чем на устройстве, и подходит ревизия. После отката или сбоя тот же релиз устройству не предлагается.';
