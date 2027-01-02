"use strict";
/* Общий каркас: состояние прототипа, кирпичики, фильтры, экспорт, диалоги, навигация */
const SPRITE="<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">\n  <symbol id=\"i-check\" viewBox=\"0 0 16 16\"><path d=\"M3 8.5l3.2 3.2L13 4.8\"/></symbol>\n  <symbol id=\"i-x\" viewBox=\"0 0 16 16\"><path d=\"M4 4l8 8M12 4l-8 8\"/></symbol>\n  <symbol id=\"i-back\" viewBox=\"0 0 16 16\"><path d=\"M6 3L3 6l3 3M3 6h6.5a3.5 3.5 0 010 7H6\"/></symbol>\n  <symbol id=\"i-down\" viewBox=\"0 0 16 16\"><path d=\"M8 2v8M4.5 7L8 10.5 11.5 7M3 14h10\"/></symbol>\n  <symbol id=\"i-box\" viewBox=\"0 0 16 16\"><path d=\"M2 5l6-3 6 3v6l-6 3-6-3zM2 5l6 3 6-3M8 8v6\"/></symbol>\n  <symbol id=\"i-spin\" viewBox=\"0 0 16 16\"><path d=\"M13.5 8a5.5 5.5 0 11-1.8-4M13 1.5V5H9.5\"/></symbol>\n  <symbol id=\"i-clock\" viewBox=\"0 0 16 16\"><circle cx=\"8\" cy=\"8\" r=\"6\"/><path d=\"M8 4.5V8l2.5 1.5\"/></symbol>\n  <symbol id=\"i-slash\" viewBox=\"0 0 16 16\"><circle cx=\"8\" cy=\"8\" r=\"6\"/><path d=\"M4 12l8-8\"/></symbol>\n  <symbol id=\"i-lock\" viewBox=\"0 0 16 16\"><path d=\"M3.5 7.5h9v6h-9zM5.5 7.5V5a2.5 2.5 0 015 0v2.5\"/></symbol>\n  <symbol id=\"i-pause\" viewBox=\"0 0 16 16\"><path d=\"M5.5 3v10M10.5 3v10\"/></symbol>\n  <symbol id=\"i-play\" viewBox=\"0 0 16 16\"><path d=\"M5 3l8 5-8 5z\"/></symbol>\n  <symbol id=\"i-dot\" viewBox=\"0 0 16 16\"><circle cx=\"8\" cy=\"8\" r=\"4\" fill=\"currentColor\"/></symbol>\n  <symbol id=\"i-pencil\" viewBox=\"0 0 16 16\"><path d=\"M3 13l1-3.5L11 2.5l2.5 2.5-7 7zM9.5 4l2.5 2.5\"/></symbol>\n  <symbol id=\"i-warn\" viewBox=\"0 0 16 16\"><path d=\"M8 2l6.5 11.5h-13zM8 6.5v3M8 11.6v.1\"/></symbol>\n  <symbol id=\"i-info\" viewBox=\"0 0 16 16\"><circle cx=\"8\" cy=\"8\" r=\"6\"/><path d=\"M8 7.5v3.5M8 5v.1\"/></symbol>\n  <symbol id=\"i-left\" viewBox=\"0 0 16 16\"><path d=\"M10 3L5 8l5 5\"/></symbol>\n  <symbol id=\"i-right\" viewBox=\"0 0 16 16\"><path d=\"M2 8h11M9 4l4 4-4 4\"/></symbol>\n  <symbol id=\"i-chip\" viewBox=\"0 0 16 16\"><path d=\"M4 4h8v8H4zM6 1v3M10 1v3M6 12v3M10 12v3M1 6h3M1 10h3M12 6h3M12 10h3\"/></symbol>\n  <symbol id=\"i-layers\" viewBox=\"0 0 16 16\"><path d=\"M8 2l6 3-6 3-6-3zM2 8l6 3 6-3M2 11l6 3 6-3\"/></symbol>\n  <symbol id=\"i-group\" viewBox=\"0 0 16 16\"><path d=\"M2 2h5v5H2zM9 2h5v5H9zM2 9h5v5H2zM9 9h5v5H9z\"/></symbol>\n  <symbol id=\"i-wave\" viewBox=\"0 0 16 16\"><path d=\"M1.5 12h3V8h3V4h3v8h4\"/></symbol>\n  <symbol id=\"i-key\" viewBox=\"0 0 16 16\"><circle cx=\"5\" cy=\"11\" r=\"3\"/><path d=\"M7 9l6.5-6.5M11 5l2 2\"/></symbol>\n  <symbol id=\"i-users\" viewBox=\"0 0 16 16\"><circle cx=\"6\" cy=\"5\" r=\"2.5\"/><path d=\"M1.5 14c0-3 2-4.5 4.5-4.5s4.5 1.5 4.5 4.5M11 3a2.5 2.5 0 010 5M12.5 10c1.5.6 2 2 2 4\"/></symbol>\n  <symbol id=\"i-list\" viewBox=\"0 0 16 16\"><path d=\"M5 4h9M5 8h9M5 12h9M2 4h.1M2 8h.1M2 12h.1\"/></symbol>\n</svg>";

/* ===== Страницы и экраны ===== */
const REG={
  index:['Все страницы','index'],
  dashboard:['Дашборд','dashboard'],
  login:['Вход','login'],'login-error':['Вход: неверные данные','login'],'login-locked':['Вход: временно заблокирован','login'],'totp-setup':['Вход: настройка второго фактора','login'],totp:['Вход: код','login'],'totp-error':['Вход: неверный код','login'],expired:['Сессия истекла','login'],
  devices:['Устройства: за 24 часа','devices'],
  device:['Устройство: скачивает','device'],'device-offline':['Устройство: связь пропала на загрузке','device'],'device-waiting':['Устройство: ждёт выхода на связь','device'],'device-rollback':['Устройство: откат','device'],'device-failed':['Устройство: сбой','device'],'device-ok':['Устройство: обновилось тестовым','device'],'device-blocked':['Устройство: заблокировано','device'],'device-new':['Устройство: ещё не выходило','device'],
  releases:['Релизы','releases'],'release-history':['Релизы: история изменений','releases'],release:['Релиз: для всех','release'],'release-test':['Релиз: тестовый, для группы','release'],'release-bad':['Релиз: много откатов','release'],'release-retired':['Релиз: отозван','release'],
  upload:['Загрузка: выбор файла','upload'],'upload-target':['Загрузка: кому выпустить (всем)','upload'],'upload-group':['Загрузка: кому выпустить (группе)','upload'],'upload-progress':['Загрузка: идёт','upload'],'upload-ok':['Загрузка: выпущен всем','upload'],'upload-ok-group':['Загрузка: выпущен группе','upload'],
  ...Object.fromEntries(['unknown_model','bad_signature','unknown_key','size_mismatch','hash_mismatch','bad_package','conflict','too_large'].map(c=>['upload-'+c,['Загрузка: отказ, '+c,'upload']])),
  models:['Модели','models'],
  groups:['Группы','groups'],group:['Группа: состав','group'],'group-new':['Группа: новая','group'],
  log:['Журнал устройств','log'],audit:['Действия пользователей','audit'],security:['Безопасность','security'],'app-users':['Пользователи приложения','app-users'],keys:['Ключи','keys'],users:['Пользователи и токены','users'],forbidden:['Нет прав','forbidden']
};
const PAGE_DEFAULT={index:'index',dashboard:'dashboard',login:'login',devices:'devices',device:'device',releases:'releases',release:'release',upload:'upload',models:'models',groups:'groups',group:'group',log:'log',audit:'audit',security:'security','app-users':'app-users',keys:'keys',users:'users',forbidden:'forbidden'};

/* ===== Состояние прототипа: переносится между страницами в адресе ===== */
const Q=new URLSearchParams(location.search);
const U={screen:'',role:['admin','operator','viewer'].includes(Q.get('_role'))?Q.get('_role'):'admin',state:Q.get('_state')||'data',
  theme:Q.get('_theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'),gap:Q.get('_gap')==='1'};
const rank={viewer:0,operator:1,admin:2};
const can=r=>rank[U.role]>=rank[r];
const V={}; /* id: [название, роль, раздел, функция] */
function ctx(){const p=new URLSearchParams({_role:U.role,_theme:U.theme});if(U.state!=='data')p.set('_state',U.state);if(U.gap)p.set('_gap','1');return p}
function url(id,extra){
  const page=(REG[id]||REG.login)[1],p=ctx();
  if(id!==PAGE_DEFAULT[page])p.set('v',id);
  if(extra)new URLSearchParams(extra).forEach((v,k)=>p.set(k,v));
  return `${page}.html?${p}`;
}
let pageParams=null; /* страница может добавить в адрес свои параметры: фильтры */
function syncUrl(){
  const p=ctx();['sn','rel','id'].forEach(k=>{if(Q.get(k))p.set(k,Q.get(k))});
  if(U.screen!==PAGE_DEFAULT[REG[U.screen][1]])p.set('v',U.screen);
  if(pageParams)pageParams().forEach((v,k)=>p.set(k,v));
  try{history.replaceState(null,'','?'+p)}catch(e){}
}
function refresh(){syncUrl();render()}
const me=()=>U.role==='admin'?'a.sokolova@example.test':U.role==='operator'?'i.petrenko@example.test':'m.bondar@example.test';

/* ===== Кирпичики ===== */
const crumb=(to,t)=>`<a class="crumb" href="#${to}">${ic('left')}${t}</a>`;
const head=(title,actions='',sub='')=>`<div class="head"><div><h1>${title}</h1>${sub?`<p class="sub">${sub}</p>`:''}</div><div class="actions">${actions}</div></div>`;
const act=(label,role,dlg,cls='',arg='')=>can(role)?`<button class="btn ${cls}" data-dlg="${dlg}" data-arg="${esc(arg)}">${label}</button>`:'';
const go=(label,role,to,cls='primary')=>can(role)?`<a class="btn ${cls}" href="#${to}">${label}</a>`:'';
const note=(kind,icon,title,body,extra='')=>`<div class="note ${kind}" ${kind==='bad'?'role="alert"':''}>${ic(icon)}<div><b>${title}</b><p>${body}</p>${extra}</div></div>`;
const gap=(title,body)=>U.gap?`<section class="gap" aria-label="Предложение сверх API"><h3>Нет в API: ${title}</h3>${body}</section>`:'';
const blank=(title,text,action='')=>`<div class="blank"><h2>${title}</h2><p>${text}</p>${action}</div>`;
const opt=(v,t,cur)=>`<option value="${esc(v)}" ${String(v)===String(cur)?'selected':''}>${esc(t)}</option>`;
function table(cols,rows,o={}){
  const th=cols.map(c=>`<th scope="col" class="${c[1]||''}">${c[0]}</th>`).join('');
  const wrap=inner=>`<div class="panel">${inner}</div>`;
  if(U.state==='load')return wrap(`<div aria-busy="true" aria-label="Загрузка"><table><thead><tr>${th}</tr></thead><tbody>${Array.from({length:o.skel||8},(_,i)=>`<tr>${cols.map((c,j)=>`<td class="${c[1]||''}"><div class="skel" style="width:${40+((i*3+j*5)%6)*10}%"></div></td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
  if(U.state==='error')return wrap(blank('Не удалось загрузить данные','Сервер не ответил. Введённые фильтры сохранены.','<button class="btn" data-do="retry">Повторить</button>'));
  if(U.state==='empty')return wrap(blank(o.emptyTitle,o.emptyText,o.emptyAction||''));
  if(U.state==='nomatch'||!rows.length)return wrap(o.nomatch||blank('Ничего не найдено','Под эти условия не подходит ни одна запись.','<button class="btn" data-do="reset">Сбросить фильтры</button>'));
  return wrap(`<div class="tablewrap ${o.sticky?'t-sticky':''}"><table class="${o.cls||''}">${o.caption?`<caption class="sr">${o.caption}</caption>`:''}<thead><tr>${th}</tr></thead><tbody>${rows.map(r=>`<tr class="${r.dim?'dim':''}" ${r.attr||''}>${r.c.map((c,j)=>`<td class="${cols[j][1]||''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${o.foot||''}`);
}
const moreFoot=(shown,total,action,step)=>`<div class="more"><span>Показано ${fmt(Math.min(shown,total))} из ${fmt(total)}</span>${shown<total?`<button class="btn" data-do="${action}">Показать ещё ${step}</button>`:''}</div>`;
const staleNote=()=>U.state==='stale'?note('warn','warn','Нет связи с сервером','Показаны данные на 14:31:40. Они могли измениться. Повторяем запрос каждые 10 секунд.'):'';
const fresh=()=>`<span class="fresh">${ic('spin')}${U.state==='stale'?'данные от 14:31':'обновляется каждые 10 с'}</span>`;

/* ===== Релизы: общие части ===== */
const targetBadge=r=>r.target==='all'?S('t_all'):S('t_group');
const targetText=r=>r.target==='all'?'Все устройства модели':`Группа «${esc(groupBy(r.group).name)}»`;
const ruleBox=()=>`<p class="rule">${ic('info')}<span><b>Кто какую прошивку получает.</b> ${RULE}</span></p>`;
const PARTS=[['confirmed','Обновились','ok-fill'],['rolled_back','Откат','warn-fill'],['failed','Сбой','bad-fill']];
function progress(c){
  const on=PARTS.filter(p=>c[p[0]]);
  return `<div class="stacked" role="img" aria-label="${PARTS.map(p=>`${p[1]}: ${c[p[0]]}`).join(', ')}">${on.map(p=>`<i class="${p[0]}" style="flex:${c[p[0]]} 1 0;background-color:var(--${p[2]})" title="${p[1]}: ${c[p[0]]}"></i>`).join('')||'<i style="flex:1;background:var(--idle-bg)"></i>'}</div>
  <ul class="legend">${PARTS.map(p=>`<li><i class="sw" style="background:var(--${p[2]})"></i>${p[1]}<b>${fmt(c[p[0]])}</b></li>`).join('')}</ul>`;
}
/* пакет, который «читается» на экране загрузки */
const PKG={file:'fw-esp32s3-1.5.0.otapkg',model:'esp32-s3',version:'1.5.0',code:15,revs:[1,2],size:1165312};
/* ===== Списки серийных номеров ===== */
function parseSerials(text){
  const all=text.split(/[\s,;]+/).map(s=>s.trim().toUpperCase()).filter(Boolean),set=[...new Set(all)];
  return {list:set,dup:all.length-set.length,unknown:set.filter(s=>!DEV.has(s)),
    models:MODELS.map(x=>x.code).map(m=>[m,set.filter(s=>DEV.has(s)&&DEV.get(s).model===m).length]).filter(x=>x[1])};
}
function serialSummary(p){
  if(!p.list.length)return '<p class="sm muted">Вставьте номера или выберите файл.</p>';
  return `<p class="sm"><b>${fmt(p.list.length)}</b> ${plural(p.list.length,'номер','номера','номеров')}${p.models.map(m=>`, ${m[0]}: ${fmt(m[1])}`).join('')}${p.unknown.length?`, ещё не выходили на связь: ${fmt(p.unknown.length)}`:''}${p.dup?`. Повторы убраны: ${p.dup}`:''}</p>`;
}
const serialField=(id,value)=>`<div class="field"><label for="${id}">Серийные номера, по одному в строке</label><textarea id="${id}" rows="8" class="id" data-serials="${id}-sum" placeholder="WW-S3-001042">${esc(value)}</textarea>
  <span class="hint">Или из файла .txt или .csv: <input type="file" accept=".txt,.csv" data-serial-file="${id}" aria-label="Файл с серийными номерами"></span></div><div id="${id}-sum" role="status">${serialSummary(parseSerials(value))}</div>`;

/* ===== Фильтры списков ===== */
const PERIODS=[['1h','1 час',60],['24h','24 часа',1440],['7d','7 дней',10080],['30d','30 дней',43200],['all','Всё время',0],['custom','Свой',0]];
function range(lf){
  const span=PERIODS.find(p=>p[0]===lf.period);
  return {from:lf.period==='custom'?(lf.from?new Date(lf.from):null):span[2]?ago(span[2]):null,to:lf.period==='custom'&&lf.to?new Date(+new Date(lf.to)+59999):null};
}
const periodBar=lf=>`<div class="filters tight"><span class="seg" role="group" aria-label="Период">${PERIODS.map(p=>`<button data-period="${p[0]}" aria-pressed="${lf.period===p[0]}">${p[1]}</button>`).join('')}</span>
  ${lf.period==='custom'?`<label class="sec">с <input type="datetime-local" data-lf="from" aria-label="Начало периода" value="${esc(lf.from)}"></label><label class="sec">по <input type="datetime-local" data-lf="to" aria-label="Конец периода" value="${esc(lf.to)}"></label>`:''}</div>`;
/* items: [ключ, подпись, значение, можно ли убрать] */
const chipsHtml=(items,changed)=>`<div class="chips" aria-label="Активные фильтры">${items.map(i=>`<span class="chip">${i[1]}: <b title="${esc(i[2])}">${esc(i[2])}</b>${i[3]?`<button data-unset="${i[0]}" aria-label="Убрать фильтр «${i[1]}»">${ic('x')}</button>`:''}</span>`).join('')}
  ${changed?'<button class="btn sm quiet" data-do="reset">Сбросить всё</button>':''}<button class="btn sm quiet" data-do="share">Копировать ссылку на отбор</button></div>`;

/* ===== Экспорт журнала ===== */
const LIMIT=100000;
/* ячейка, начинающаяся с = + - @, в таблицах считается формулой: экранируется апострофом */
const csvCell=v=>{let s=v===undefined||v===null?'':typeof v==='object'?JSON.stringify(v):String(v);if(/^[=+\-@\t\r]/.test(s))s="'"+s;return /[",\n\r]/.test(s)?`"${s.replace(/"/g,'""')}"`:s};
let expCfg=null,job=null,fileUrl='';
function exportDialog(cfg){
  expCfg=cfg;
  const over=U.state==='toomany'||cfg.rows.length>LIMIT;
  const d=$('#dlg');d.className='';d.dataset.id='export';
  d.innerHTML=`<div class="d-head"><h2 id="dlg-title">${cfg.title}</h2></div><div class="d-body">
  <div class="effect">Строк по текущему отбору: <b>${fmt(U.state==='toomany'?128400:cfg.rows.length)}</b><br><span class="sm muted">Не больше ${fmt(LIMIT)} за один раз.</span></div>
  ${over?note('bad','x','Слишком много строк','Сузьте период или добавьте фильтры, чтобы уложиться в ограничение.'):`
  <fieldset style="border:0;padding:0;margin:0"><legend class="flabel">Формат</legend>
  <label class="radio"><input type="radio" name="fmt" value="csv" checked><span>CSV<br><span class="sm muted">Для Excel и таблиц. UTF-8, разделитель запятая.</span></span></label>
  <label class="radio"><input type="radio" name="fmt" value="jsonl"><span>JSON Lines<br><span class="sm muted">Для скриптов: одна запись в строке.</span></span></label></fieldset>
  <p class="sm muted">В файле все поля записи, время в UTC. Выгрузка записывается в действия пользователей.</p>`}
  <div id="prog" role="status"></div></div>
  <div class="d-foot"><button class="btn" data-do="cancel-export" autofocus>Отмена</button><button class="btn primary" data-do="run-export" ${over?'disabled':''}>Выгрузить</button></div>`;
  d.showModal();
}
function runExport(){
  const f=document.querySelector('input[name=fmt]:checked').value,{rows,cols,record,prefix}=expCfg;
  const out=f==='csv'?[cols.join(',')]:[],line=r=>{const o=record(r);return f==='csv'?cols.map(c=>csvCell(o[c])).join(','):JSON.stringify(o)};
  $('[data-do=run-export]').disabled=true;document.querySelectorAll('input[name=fmt]').forEach(i=>i.disabled=true);
  let i=0;const CHUNK=Math.max(500,Math.ceil(rows.length/20));
  const bar=()=>{const pc=Math.round(i/rows.length*100);$('#prog').innerHTML=`<div class="progress" role="progressbar" aria-label="Выгрузка" aria-valuenow="${pc}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pc}%"></i></div><p class="sm sec" style="margin-top:6px">Подготовлено ${fmt(i)} из ${fmt(rows.length)} строк</p>`};
  const step=()=>{
    rows.slice(i,i+CHUNK).forEach(r=>out.push(line(r)));i=Math.min(rows.length,i+CHUNK);bar();
    if(i<rows.length){job=setTimeout(step,40);return}
    const name=`${prefix}-${NOW.getFullYear()}-${p2(NOW.getMonth()+1)}-${p2(NOW.getDate())}_${p2(NOW.getHours())}${p2(NOW.getMinutes())}.${f}`;
    if(fileUrl)URL.revokeObjectURL(fileUrl);
    const nl=f==='csv'?'\r\n':'\n';
    fileUrl=URL.createObjectURL(new Blob([(f==='csv'?'\ufeff':'')+out.join(nl)+nl],{type:f==='csv'?'text/csv;charset=utf-8':'application/x-ndjson'}));
    const a=document.createElement('a');a.href=fileUrl;a.download=name;a.click();
    $('#prog').innerHTML=note('ok','check','Файл готов',`${name}, ${fmt(rows.length)} ${plural(rows.length,'строка','строки','строк')}.`,`<a class="btn sm" href="${fileUrl}" download="${name}">Скачать ещё раз</a>`);
    $('[data-do=cancel-export]').textContent='Закрыть';$('[data-do=run-export]').hidden=true;
    if(expCfg.done)expCfg.done(rows.length,f);
  };
  bar();job=setTimeout(step,40);
}

/* ===== Диалоги ===== */
const DLG={};
const foot=(ok,cls='primary',dis=false)=>`<div class="d-foot"><button class="btn" data-close autofocus>Отмена</button><button class="btn ${cls}" data-ok ${dis?'disabled':''}>${ok}</button></div>`;
const confirmField=(word,label)=>`<div class="field"><label for="cf">${label}: <span class="id">${word}</span></label><input id="cf" class="id" autocomplete="off" spellcheck="false" data-confirm="${word}"></div>`;
const simple=(title,body,ok,cls,done,word,label,goto)=>({title,body:body+(word?confirmField(word,label):''),foot:foot(ok,cls,!!word),done,goto});
const reachText=r=>`<p>Релиз будет предлагаться каждому устройству модели ${r.model} с версией ниже ${r.version}, когда оно выйдет на связь. Сколько устройств его получат и когда, сервис не знает.</p>
  <p>Устройства из тестовых групп продолжат получать тестовый релиз. Автоостановки нет: если пойдут откаты, релиз нужно отозвать вручную.</p>`;
DLG.publish=['Выпустить пакет для всех','operator',()=>simple(`Выпустить ${PKG.model} ${PKG.version} для всех?`,reachText(PKG),'Выпустить для всех','solid-danger','Релиз выпускается',PKG.version,'Введите версию','upload-progress')];
DLG['publish-all']=['Выпустить тестовый релиз для всех','operator',a=>{const r=R[+a||0];return simple(`Выпустить ${r.model} ${r.version} для всех?`,reachText(r),'Выпустить для всех','solid-danger',`Релиз ${r.version} выпущен для всех`,r.version,'Введите версию')}];
DLG.retire=['Отозвать релиз','operator',a=>{const r=R[+a||0],c=countsOf(r),going=ATT.filter(x=>x.r===r&&x.state==='installing').length;
  return simple(`Отозвать ${r.model} ${r.version}?`,`<p>Устройства перестанут получать этот релиз.</p>
  <ul><li>Начатую установку (${going}) отзыв не прервёт.</li><li>Обновившиеся (${fmt(c.confirmed)}) останутся на ${r.version}. Исправить их можно только новым релизом с большим кодом версии.</li></ul><p>Вернуть отозванный релиз нельзя.</p>`,'Отозвать релиз','solid-danger','Релиз отозван',r.version,'Введите версию')}];
DLG.block=['Заблокировать устройство','admin',a=>simple(`Заблокировать ${a||HERO.device}?`,'<p>Сервер перестанет принимать запросы этого устройства: оно не получит обновления и не пришлёт статусы. Прошивка на нём продолжит работать. Блокировку можно снять.</p>','Заблокировать','solid-danger','Устройство заблокировано')];
DLG.unblock=['Разблокировать устройство','admin',a=>simple(`Разблокировать ${a||HERO['device-blocked']}?`,'<p>Сервер снова будет принимать запросы устройства. При выходе на связь оно получит положенную ему прошивку.</p>','Разблокировать','primary','Устройство разблокировано')];
DLG['group-delete']=['Удалить группу','operator',a=>{const g=groupBy(a)||GROUPS[2];return simple(`Удалить группу «${esc(g.name)}»?`,`<p>Список из ${g.serials.length} номеров будет удалён. Сами устройства и их история останутся. Восстановить список нельзя.</p>`,'Удалить группу','solid-danger','Группа удалена',null,null,'groups')}];
DLG['group-save']=['Изменить состав действующей группы','operator',a=>{const g=groupBy(a)||GROUPS[0],r=activeReleasesOf(g)[0]||R[0];return simple('Сохранить изменения группы?',`<p>Группе назначен действующий релиз <b>${r.model} ${r.version}</b>. Добавленные устройства получат его при следующем выходе на связь. Убранные перестанут его получать; уже обновившиеся останутся на нём.</p>`,'Сохранить','primary','Группа сохранена')}];
DLG['model-add']=['Добавить модель','admin',()=>simple('Новая модель','<div class="field"><label for="mc">Код</label><input id="mc" class="id" placeholder="esp32-s3-v2"><span class="hint">Как в манифесте пакета. Изменить после создания нельзя.</span></div><div class="field"><label for="mn">Название</label><input id="mn"></div>','Добавить модель','primary','Модель добавлена')];
DLG['model-rename']=['Переименовать модель','admin',a=>{const m=MODELS.find(x=>x.code===a)||MODELS[0];return simple(`Переименовать ${m.code}`,`<div class="field"><label for="mn">Название</label><input id="mn" value="${esc(m.name)}"><span class="hint">Код ${m.code} не меняется.</span></div>`,'Сохранить','primary','Название изменено')}];
DLG['model-delete']=['Удалить модель','admin',a=>{const c=a||'demo-board';return simple(`Удалить модель ${c}?`,'<p>У модели нет устройств и релизов. Пакеты с этим кодом после удаления будут отклоняться.</p>','Удалить модель','solid-danger','Модель удалена')}];
DLG.archive=['Архив журнала устройств','admin',()=>({title:'Архив журнала устройств',
  body:`<p class="sm muted">Записи старше 3 месяцев переносятся сюда целыми сутками по UTC. Пустая граница — без ограничения.</p>
  <div class="filters"><label class="sec">с <input type="date" aria-label="Начало периода"></label><label class="sec">по <input type="date" aria-label="Конец периода"></label></div>
  <div class="effect" role="status">Записей: <b>184 320</b> за 61 сутки<br><span class="sm muted">С 29.07.2026 по 27.09.2026, 3,4 МБ в сжатом виде.</span></div>
  <p class="sm muted">Один файл .jsonl.gz: JSON Lines в gzip, время в UTC. Выгрузка записывается в действия пользователей.</p>`,
  foot:'<div class="d-foot"><button class="btn" data-close autofocus>Закрыть</button><button class="btn primary" data-do="archive-get">Скачать</button></div>'})];
DLG.key=['Добавить ключ','admin',()=>simple('Добавить открытый ключ','<div class="field"><label for="kid">Идентификатор ключа (kid)</label><input id="kid" class="id" placeholder="prod-2027-a"></div><div class="field"><label for="pem">Открытый ключ (PEM)</label><textarea id="pem" rows="5" class="id" placeholder="-----BEGIN PUBLIC KEY-----"></textarea><span class="hint">Только открытый ключ.</span></div>','Добавить ключ','primary','Ключ добавлен')];
DLG['revoke-key']=['Отозвать ключ','admin',a=>{const k=a||'prod-2026-a';return simple(`Отозвать ключ ${k}?`,'<p>Сервер перестанет принимать пакеты, подписанные этим ключом. Восстановить ключ нельзя.</p><p>Ключ в прошивках устройств от этого не удаляется.</p>','Отозвать ключ','solid-danger','Ключ отозван',k,'Введите идентификатор ключа')}];
DLG.user=['Добавить пользователя','admin',()=>simple('Новый пользователь','<div class="field"><label for="ue">Эл. почта</label><input id="ue" type="email"></div><div class="field"><label for="up">Временный пароль</label><input id="up" type="password" autocomplete="new-password"><span class="hint">Не короче 12 символов. Второй фактор пользователь настроит при первом входе.</span></div><div class="field"><label for="ur">Роль</label><select id="ur"><option>viewer: только просмотр</option><option>operator: релизы и группы</option><option>admin: всё, включая доступы</option></select></div>','Добавить пользователя','primary','Пользователь добавлен')];
DLG.disable=['Отключить пользователя','admin',a=>simple(`Отключить ${a||'i.petrenko@example.test'}?`,'<p>Пользователь не сможет входить в панель. Его действия останутся в разделе «Действия пользователей». Включить можно позже.</p>','Отключить','solid-danger','Пользователь отключён')];
DLG.enable=['Включить пользователя','admin',a=>simple(`Включить ${a||'o.lysenko@example.test'}?`,'<p>Пользователь снова сможет входить в панель.</p>','Включить','primary','Пользователь включён')];
DLG.role=['Изменить роль','admin',a=>{const [u,r]=(a||'m.bondar@example.test|operator').split('|');return simple('Изменить роль?',`<p>${u} получит роль <b>${r}</b>.</p>`,'Изменить роль','primary','Роль изменена')}];
DLG.token=['Выпустить токен','admin',()=>({title:'Новый токен',body:'<div class="field"><label for="tn">Название</label><input id="tn" placeholder="ci-firmware"></div><div class="field"><label for="te">Действует до</label><input id="te" type="date" value="2027-12-28"></div><p class="sec">Права: <span class="id">releases:write</span>, только загрузка релизов.</p>',foot:foot('Выпустить токен'),next:'token-once'})];
DLG['token-once']=['Токен показан один раз','admin',()=>({title:'Скопируйте токен сейчас',body:`<div class="effect"><span class="id">example-token-not-a-real-value</span></div>${note('warn','warn','Больше он не будет показан','Если потеряете значение, отзовите токен и выпустите новый.')}`,foot:'<div class="d-foot"><button class="btn" data-do="copy">Копировать</button><button class="btn primary" data-ok autofocus>Я сохранил токен</button></div>',done:'Токен выпущен'})];
DLG['revoke-token']=['Отозвать токен','admin',a=>simple(`Отозвать токен ${a||'ci-firmware'}?`,'<p>Конвейер с этим токеном перестанет загружать релизы. Восстановить токен нельзя.</p>','Отозвать токен','solid-danger','Токен отозван')];

function openDlg(id,arg=''){
  const def=DLG[id];if(!def||!can(def[1]))return false;
  const d=$('#dlg'),x=def[2](arg);
  d.className='';d.dataset.id=id;d.dataset.done=x.done||'';d.dataset.next=x.next||'';d.dataset.goto=x.goto||'';
  d.innerHTML=`<div class="d-head"><h2 id="dlg-title">${x.title}</h2></div><div class="d-body">${x.body}</div>${x.foot}`;
  if(!d.open)d.showModal();
  const f=d.querySelector('[autofocus]');if(f)f.focus();
  return true;
}
const closeDlg=()=>{const d=$('#dlg');if(d.open)d.close()};
let toastT;
function toast(t){const l=$('#live');l.innerHTML=`<div class="toast">${esc(t)}</div>`;clearTimeout(toastT);toastT=setTimeout(()=>l.innerHTML='',4000)}

/* ===== Отрисовка ===== */
const NAV=[['dashboard','Дашборд','wave','viewer'],['devices','Устройства','chip','viewer'],['releases','Релизы','layers','viewer'],['groups','Группы','group','viewer'],['models','Модели','box','viewer'],['log','Журнал устройств','list','viewer'],['audit','Действия пользователей','clock','viewer'],['security','Безопасность','warn','admin','a'],['keys','Ключи','key','admin','a'],['users','Пользователи','users','admin','a'],['app-users','Пользователи приложения','users','admin','a']];
function render(keepFocus){
  document.documentElement.dataset.theme=U.theme;
  let v=V[U.screen];
  if(v[1]!=='any'&&!can(v[1]))v=[v[0],'any',v[2],()=>`<div class="panel">${blank('Недостаточно прав',`Роль ${U.role} не позволяет открыть эту страницу. Обратитесь к администратору.`,'<a class="btn" href="#devices">К устройствам</a>')}</div>`];
  const a=document.activeElement,fk=keepFocus&&a&&a.dataset?a.dataset.lf:null,pos=fk?a.selectionStart:0;
  let html;
  if(v[2]==='auth'||v[2]==='map')html=v[3]();
  else{
    const links=NAV.filter(n=>can(n[3]));
    const group=(tag,label)=>{const l=links.filter(n=>(n[4]||'')===tag);return l.length?`${label?`<hr><div class="lab">${label}</div>`:''}${l.map(n=>`<a href="#${n[0]}" ${v[2]===n[0]?'aria-current="page"':''}>${ic(n[2])}${n[1]}</a>`).join('')}`:''};
    html=`<div class="shell"><nav class="rail" aria-label="Разделы"><div class="brand">OTA<span>Обновление прошивок</span></div>${group('')}${group('a','Администрирование')}
      <div class="me"><b title="${me()}">${me().replace('@','<wbr>@')}</b>Роль: ${U.role}<br><a href="#login">Выйти</a></div></nav><main id="content" tabindex="-1">${v[3]()}</main></div>`;
  }
  $('#app').innerHTML=html;
  /* внутренние ссылки #экран превращаются в адреса файлов */
  document.querySelectorAll('#app a[href^="#"]').forEach(a=>{
    const id=a.getAttribute('href').slice(1);if(id==='content'||!REG[id])return;
    const extra=new URLSearchParams(a.dataset.q||'');
    ['sn','rel','id'].forEach(k=>{if(a.dataset[k]!==undefined)extra.set(k,a.dataset[k])});
    a.setAttribute('href',url(id,extra));
  });
  if(fk){const el=document.querySelector(`[data-lf="${fk}"]`);if(el){el.focus();if(el.type==='search'||el.type==='text')el.setSelectionRange(pos,pos)}}
}
function goTo(id){location.href=url(id)}

document.addEventListener('click',e=>{
  const t=e.target.closest('button,[data-do]');if(!t)return;
  const d=t.dataset;
  if(t.id==='p-min'){const m=$('#proto').classList.toggle('min');t.setAttribute('aria-expanded',!m)}
  else if(d.dlg)openDlg(d.dlg,d.arg);
  else if('close' in d)closeDlg();
  else if('ok' in d){const x=$('#dlg'),{next,done,goto}=x.dataset;closeDlg();if(next)openDlg(next);else if(goto)goTo(goto);else if(done)toast(done)}
  else if(d.do==='retry'){U.state='data';$('#p-state').value='data';refresh()}
  else if(d.do==='copy')toast('Скопировано');
  else if(d.do==='archive-get')toast('Прототип: файл не создаётся');
  else if(d.do==='run-export')runExport();
  else if(d.do==='cancel-export'){clearTimeout(job);closeDlg()}
  else if(d.do==='share'){syncUrl();if(navigator.clipboard)navigator.clipboard.writeText(location.href).catch(()=>{});toast('Ссылка на отбор скопирована')}
});
/* Как в панели: строка списка открывает то же, что ссылка в ней; щелчок мимо боковой панели закрывает её. */
document.addEventListener('click',e=>{
  const tr=e.target.closest('table.go tbody tr');
  if(!tr||e.target.closest('a,button,input,label')||e.ctrlKey||e.metaKey||e.shiftKey||getSelection().toString())return;
  tr.querySelector('a[href]')?.click();
});
/* Щелчок по затемнению приходит на сам dialog, но вне его рамки; выделение, начатое внутри, панель не закрывает. */
const outside=e=>{if(!e.target.matches?.('dialog.drawer'))return false;const b=e.target.getBoundingClientRect();return e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom};
let pressedOutside=false;
document.addEventListener('mousedown',e=>{pressedOutside=outside(e)});
document.addEventListener('click',e=>{if(pressedOutside&&outside(e))closeDlg()});
document.addEventListener('submit',e=>{e.preventDefault();const g=e.target.dataset.go;if(g)goTo(g)});
document.addEventListener('input',e=>{
  const t=e.target,d=t.dataset;
  if(d.confirm)$('#dlg [data-ok]').disabled=t.value.trim()!==d.confirm;
  else if(d.serials)$('#'+d.serials).innerHTML=serialSummary(parseSerials(t.value));
});
document.addEventListener('change',e=>{
  const t=e.target,d=t.dataset;
  if(t.id==='p-screen')goTo(t.value);
  else if(t.id==='p-role'){U.role=t.value;closeDlg();refresh()}
  else if(t.id==='p-state'){U.state=t.value;refresh()}
  else if(t.id==='p-theme'){U.theme=t.value;refresh()}
  else if(t.id==='p-gap'){U.gap=t.checked;refresh()}
  else if(t.id==='p-dialog'){closeDlg();if(t.value&&!openDlg(t.value))toast('Для этой роли действие скрыто')}
  else if(d.roleOf){openDlg('role',d.roleOf+'|'+t.value);t.value=USERS.find(u=>u[0]===d.roleOf)[1]}
  else if(d.serialFile&&t.files[0]){const area=$('#'+d.serialFile);t.files[0].text().then(x=>{area.value=parseSerials(x).list.join('\n');area.dispatchEvent(new Event('input',{bubbles:true}))})}
});
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){const q=$('#q');if(q){e.preventDefault();q.focus()}}
});
['dragover','dragleave','drop'].forEach(n=>document.addEventListener(n,e=>{const z=e.target.closest&&e.target.closest('#drop');if(!z)return;e.preventDefault();z.classList.toggle('over',n==='dragover');if(n==='drop')goTo('upload-target')}));

function start(def){
  const want=Q.get('v');
  U.screen=want&&V[want]?want:def;
  document.body.insertAdjacentHTML('afterbegin',`<a class="skip" href="#content">К содержимому</a>${SPRITE}<div id="app"></div><dialog id="dlg" aria-labelledby="dlg-title"></dialog><div id="live" role="status" aria-live="polite"></div>
<div class="proto" id="proto" role="region" aria-label="Управление прототипом">
  <button id="p-min" aria-expanded="true">Прототип</button>
  <a href="${url('index')}" id="p-map" style="color:inherit">Все страницы</a>
  <label>Экран <select id="p-screen">${Object.entries(REG).map(([k,r])=>`<option value="${k}">${r[0]}</option>`).join('')}</select></label>
  <label>Диалог <select id="p-dialog"><option value="">нет</option>${Object.entries(DLG).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select></label>
  <label>Роль <select id="p-role"><option value="admin">admin</option><option value="operator">operator</option><option value="viewer">viewer</option></select></label>
  <label>Данные <select id="p-state"><option value="data">есть</option><option value="load">загрузка</option><option value="empty">пусто</option><option value="nomatch">ничего не найдено</option><option value="error">ошибка сервера</option><option value="stale">связь потеряна</option><option value="toomany">экспорт: слишком много строк</option></select></label>
  <label>Тема <select id="p-theme"><option value="light">светлая</option><option value="dark">тёмная</option></select></label>
  <label><input type="checkbox" id="p-gap"> Предложения сверх API</label>
</div>`);
  $('#p-screen').value=U.screen;$('#p-role').value=U.role;$('#p-state').value=U.state;$('#p-theme').value=U.theme;$('#p-gap').checked=U.gap;
  $('#dlg').addEventListener('close',()=>{$('#p-dialog').value='';clearTimeout(job)});
  document.addEventListener('change',()=>{$('#p-map').href=url('index')});
  render();
}
