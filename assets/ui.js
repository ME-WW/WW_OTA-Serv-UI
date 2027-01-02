"use strict";
/* Общий каркас: состояние прототипа, кирпичики, фильтры, экспорт, диалоги, навигация */
const SPRITE="<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\"><symbol id=\"i-a-pass\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\"/><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/></g></symbol><symbol id=\"i-a-totp\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m2 2l20 20M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71M9.309 3.652A12.3 12.3 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a10 10 0 0 1-.08 1.264\"/></symbol><symbol id=\"i-a-off\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M4.929 4.929L19.07 19.071\"/></g></symbol><symbol id=\"i-a-on\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z\"/><circle cx=\"12\" cy=\"12\" r=\"10\"/></g></symbol><symbol id=\"i-a-del\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M10 11v6m4-6v6m5-11v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/></symbol>\n  <symbol id=\"i-check\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M20 6L9 17l-5-5\"/></symbol>\n  <symbol id=\"i-x\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M18 6L6 18M6 6l12 12\"/></symbol>\n  <symbol id=\"i-back\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 14L4 9l5-5\"/><path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11\"/></g></symbol>\n  <symbol id=\"i-down\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 15V3m9 12v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10l5 5l5-5\"/></g></symbol>\n  <symbol id=\"i-box\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73zm1 .27V12\"/><path d=\"M3.29 7L12 12l8.71-5M7.5 4.27l9 5.15\"/></g></symbol>\n  <symbol id=\"i-spin\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/></g></symbol>\n  <symbol id=\"i-clock\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/></g></symbol>\n  <symbol id=\"i-slash\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M4.929 4.929L19.07 19.071\"/></g></symbol>\n  <symbol id=\"i-lock\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/></g></symbol>\n  <symbol id=\"i-pause\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect width=\"5\" height=\"18\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"5\" height=\"18\" x=\"5\" y=\"3\" rx=\"1\"/></g></symbol>\n  <symbol id=\"i-play\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\"/></symbol>\n  <symbol id=\"i-dot\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"6\" fill=\"currentColor\"/></symbol>\n  <symbol id=\"i-pencil\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497zM15 5l4 4\"/></symbol>\n  <symbol id=\"i-warn\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m21.73 18l-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3M12 9v4m0 4h.01\"/></symbol>\n  <symbol id=\"i-info\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4m0-4h.01\"/></g></symbol>\n  <symbol id=\"i-left\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m15 18l-6-6l6-6\"/></symbol>\n  <symbol id=\"i-right\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M5 12h14m-7-7l7 7l-7 7\"/></symbol>\n  <symbol id=\"i-chip\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 20v2m0-20v2m5 16v2m0-20v2M2 12h2m-2 5h2M2 7h2m16 5h2m-2 5h2M20 7h2M7 20v2M7 2v2\"/><rect width=\"16\" height=\"16\" x=\"4\" y=\"4\" rx=\"2\"/><rect width=\"8\" height=\"8\" x=\"8\" y=\"8\" rx=\"1\"/></g></symbol>\n  <symbol id=\"i-layers\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\"/><path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\"/><path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\"/></g></symbol>\n  <symbol id=\"i-group\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\"/></g></symbol>\n  <symbol id=\"i-wave\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\"/></symbol>\n  <symbol id=\"i-key\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\"/><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/></g></symbol>\n  <symbol id=\"i-users\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 22v-1a3 3 0 0 0-3-3H5a3 3 0 0 0-3 3v1m20-6v-1a3 3 0 0 0-3-3h-4\"/><circle cx=\"16\" cy=\"5\" r=\"3\"/><circle cx=\"8\" cy=\"11\" r=\"3\"/></g></symbol>\n  <symbol id=\"i-list\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 5h.01M3 12h.01M3 19h.01M8 5h13M8 12h13M8 19h13\"/></symbol>\n</svg>";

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
DLG['user-password']=['Сменить пароль пользователя','admin',a=>({title:`Сменить пароль для ${a||'i.petrenko@example.test'}?`,
  body:`<p>Старый пароль перестанет действовать, сеансы пользователя завершатся, блокировка входа снимется. Второй фактор и токены не меняются.</p><form id="pw" data-pass="user" novalidate>${passField('pw-new','Новый пароль','new-password','Не короче 12 символов. Писем сервис не шлёт: передайте пароль пользователю сами.')}</form>`,
  foot:passFoot('Сменить пароль')})];
DLG['user-totp']=['Сбросить второй фактор','admin',a=>simple(`Сбросить второй фактор для ${a||'i.petrenko@example.test'}?`,'<p>Код из приложения-аутентификатора перестанет приниматься, сеансы пользователя завершатся. При следующем входе он настроит второй фактор заново.</p><p>До этого настроить его сможет любой, кто знает пароль. Если пароль мог попасть к чужим, сначала смените его.</p>','Сбросить','solid-danger','Второй фактор сброшен')];
const userDelete=a=>simple(`Удалить ${a||'i.petrenko@example.test'}?`,'<p>Пользователь не сможет входить в панель, его сеансы завершатся, а его токены перестанут действовать: конвейер с таким токеном не загрузит релиз.</p><p>Почта останется в истории действий и релизов. Вернуть запись или завести новую с той же почтой нельзя.</p>','Удалить','solid-danger','Пользователь удалён');
DLG['user-delete']=['Удалить пользователя','admin',userDelete];
DLG['user-delete-last']=['Удалить: отказ, последний администратор','admin',()=>({title:'Удалить не удалось',
  body:note('bad','x','Это последний администратор','В панели должен оставаться хотя бы один включённый администратор. Сначала назначьте администратором другого пользователя.'),
  foot:'<div class="d-foot"><button class="btn primary" data-close autofocus>Закрыть</button></div>'})];
DLG.role=['Изменить роль','admin',a=>{const [u,r]=(a||'m.bondar@example.test|operator').split('|');return simple('Изменить роль?',`<p>${u} получит роль <b>${r}</b>.</p>`,'Изменить роль','primary','Роль изменена')}];
DLG.token=['Выпустить токен','admin',()=>({title:'Новый токен',body:'<div class="field"><label for="tn">Название</label><input id="tn" placeholder="ci-firmware"></div><div class="field"><label for="te">Действует до</label><input id="te" type="date" value="2027-12-28"></div><p class="sec">Права: <span class="id">releases:write</span>, только загрузка релизов.</p>',foot:foot('Выпустить токен'),next:'token-once'})];
DLG['token-once']=['Токен показан один раз','admin',()=>({title:'Скопируйте токен сейчас',body:`<div class="effect"><span class="id">example-token-not-a-real-value</span></div>${note('warn','warn','Больше он не будет показан','Если потеряете значение, отзовите токен и выпустите новый.')}`,foot:'<div class="d-foot"><button class="btn" data-do="copy">Копировать</button><button class="btn primary" data-ok autofocus>Я сохранил токен</button></div>',done:'Токен выпущен'})];
DLG['revoke-token']=['Отозвать токен','admin',a=>simple(`Отозвать токен ${a||'ci-firmware'}?`,'<p>Конвейер с этим токеном перестанет загружать релизы. Восстановить токен нельзя.</p>','Отозвать токен','solid-danger','Токен отозван')];

/* Пароли: минимум и максимум как в сервисе (MIN_PASSWORD, 128) */
const PASS_MIN=12;
const passField=(id,label,auto,hint='')=>`<div class="field"><label for="${id}">${label}</label><input id="${id}" type="password" autocomplete="${auto}">${hint?`<span class="hint">${hint}</span>`:''}</div>`;
const passErr={current:['pw-old','Неверный текущий пароль. Попытка учтена как неудачный вход.'],short:['pw-new','Пароль: от 12 до 128 символов.'],match:['pw-again','Пароли не совпадают.']};
function fieldError(kind){
  const [id,text]=passErr[kind],input=$('#'+id);
  document.querySelectorAll('#dlg .err').forEach(e=>e.remove());
  document.querySelectorAll('#dlg [aria-invalid]').forEach(e=>e.removeAttribute('aria-invalid'));
  input.setAttribute('aria-invalid','true');input.insertAdjacentHTML('afterend',`<span class="err" role="alert">${ic('x')}${text}</span>`);input.focus();
}
const passFoot=ok=>`<div class="d-foot"><button class="btn" type="button" data-close>Отмена</button><button class="btn primary" type="submit" form="pw">${ok}</button></div>`;
const ownPassword=()=>({title:'Сменить свой пароль',
  body:`<p>Старый пароль перестанет действовать. Этот сеанс останется, остальные ваши сеансы завершатся.</p><form id="pw" data-pass="own" novalidate>${passField('pw-old','Текущий пароль','current-password')}${passField('pw-new','Новый пароль','new-password','Не короче 12 символов.')}${passField('pw-again','Повторите новый пароль','new-password')}</form>`,
  foot:passFoot('Сменить пароль')});
DLG['own-password']=['Свой пароль: смена','viewer',ownPassword];
Object.entries({current:'неверный текущий',match:'не совпадают',short:'короче минимума'}).forEach(([k,t])=>{DLG['own-password-'+k]=['Свой пароль: '+t,'viewer',()=>({...ownPassword(),err:k})]});
document.addEventListener('submit',e=>{
  const kind=e.target.dataset.pass;if(!kind)return;
  const next=$('#pw-new').value;
  if(next.length<PASS_MIN||next.length>128)return fieldError('short');
  if(kind==='own'){
    if(next!==$('#pw-again').value)return fieldError('match');
    /* прототип: текущий пароль проверять нечем, неверным считается только пустой */
    if(!$('#pw-old').value)return fieldError('current');
  }
  closeDlg();toast(kind==='own'?'Пароль изменён. Остальные сеансы завершены':'Пароль задан. Сеансы пользователя завершены');
});

function openDlg(id,arg=''){
  const def=DLG[id];if(!def||!can(def[1]))return false;
  const d=$('#dlg'),x=def[2](arg);
  d.className='';d.dataset.id=id;d.dataset.done=x.done||'';d.dataset.next=x.next||'';d.dataset.goto=x.goto||'';
  d.innerHTML=`<div class="d-head"><h2 id="dlg-title">${x.title}</h2></div><div class="d-body">${x.body}</div>${x.foot}`;
  if(!d.open)d.showModal();
  if(x.err)fieldError(x.err);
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
      <div class="me"><b title="${me()}">${me().replace('@','<wbr>@')}</b>Роль: ${U.role}<br><button class="me-link" data-dlg="own-password">Сменить пароль</button> <a href="#login">Выйти</a></div></nav><main id="content" tabindex="-1">${v[3]()}</main></div>`;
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
