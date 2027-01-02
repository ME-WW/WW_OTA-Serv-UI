"use strict";
/* Общий каркас мобильного макета: значки панели, шапка, нижнее меню, листы, роль. Данные вымышлены.
   Параметры адреса: role=viewer|operator|admin, theme=light|dark, sheet=<id>, kb=1 (клавиатура), typed=1. */
const SPRITE="<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\"><symbol id=\"i-check\" viewBox=\"0 0 16 16\"><path d=\"M3 8.5l3.2 3.2L13 4.8\"/></symbol><symbol id=\"i-back\" viewBox=\"0 0 16 16\"><path d=\"M6 3L3 6l3 3M3 6h6.5a3.5 3.5 0 010 7H6\"/></symbol><symbol id=\"i-down\" viewBox=\"0 0 16 16\"><path d=\"M8 2v8M4.5 7L8 10.5 11.5 7M3 14h10\"/></symbol><symbol id=\"i-spin\" viewBox=\"0 0 16 16\"><path d=\"M13.5 8a5.5 5.5 0 11-1.8-4M13 1.5V5H9.5\"/></symbol><symbol id=\"i-warn\" viewBox=\"0 0 16 16\"><path d=\"M8 2l6.5 11.5h-13zM8 6.5v3M8 11.6v.1\"/></symbol><symbol id=\"i-info\" viewBox=\"0 0 16 16\"><circle cx=\"8\" cy=\"8\" r=\"6\"/><path d=\"M8 7.5v3.5M8 5v.1\"/></symbol><symbol id=\"i-right\" viewBox=\"0 0 16 16\"><path d=\"M3 8h10M9.5 4.5L13 8l-3.5 3.5\"/></symbol><symbol id=\"i-left\" viewBox=\"0 0 16 16\"><path d=\"M10 3L5 8l5 5\"/></symbol><symbol id=\"i-x\" viewBox=\"0 0 16 16\"><path d=\"M4 4l8 8M12 4l-8 8\"/></symbol><symbol id=\"i-box\" viewBox=\"0 0 16 16\"><path d=\"M2 5l6-3 6 3v6l-6 3-6-3zM2 5l6 3 6-3M8 8v6\"/></symbol><symbol id=\"i-clock\" viewBox=\"0 0 16 16\"><circle cx=\"8\" cy=\"8\" r=\"6\"/><path d=\"M8 4.5V8l2.5 1.5\"/></symbol><symbol id=\"i-slash\" viewBox=\"0 0 16 16\"><circle cx=\"8\" cy=\"8\" r=\"6\"/><path d=\"M4 12l8-8\"/></symbol><symbol id=\"i-lock\" viewBox=\"0 0 16 16\"><path d=\"M3.5 7.5h9v6h-9zM5.5 7.5V5a2.5 2.5 0 015 0v2.5\"/></symbol><symbol id=\"i-dot\" viewBox=\"0 0 16 16\"><circle cx=\"8\" cy=\"8\" r=\"4\" fill=\"currentColor\"/></symbol><symbol id=\"i-chip\" viewBox=\"0 0 16 16\"><path d=\"M4 4h8v8H4zM6 1v3M10 1v3M6 12v3M10 12v3M1 6h3M1 10h3M12 6h3M12 10h3\"/></symbol><symbol id=\"i-layers\" viewBox=\"0 0 16 16\"><path d=\"M8 2l6 3-6 3-6-3zM2 8l6 3 6-3M2 11l6 3 6-3\"/></symbol><symbol id=\"i-group\" viewBox=\"0 0 16 16\"><path d=\"M2 2h5v5H2zM9 2h5v5H9zM2 9h5v5H2zM9 9h5v5H9z\"/></symbol><symbol id=\"i-key\" viewBox=\"0 0 16 16\"><circle cx=\"5\" cy=\"11\" r=\"3\"/><path d=\"M7 9l6.5-6.5M11 5l2 2\"/></symbol><symbol id=\"i-users\" viewBox=\"0 0 16 16\"><circle cx=\"6\" cy=\"5\" r=\"2.5\"/><path d=\"M1.5 14c0-3 2-4.5 4.5-4.5s4.5 1.5 4.5 4.5M11 3a2.5 2.5 0 010 5M12.5 10c1.5.6 2 2 2 4\"/></symbol><symbol id=\"i-list\" viewBox=\"0 0 16 16\"><path d=\"M5 4h9M5 8h9M5 12h9M2 4h.1M2 8h.1M2 12h.1\"/></symbol><symbol id=\"i-wave\" viewBox=\"0 0 16 16\"><path d=\"M1.5 12h3V8h3V4h3v8h4\"/></symbol><symbol id=\"i-more\" viewBox=\"0 0 16 16\"><path d=\"M3 8h.1M8 8h.1M13 8h.1\" stroke-width=\"3\"/></symbol><symbol id=\"i-filter\" viewBox=\"0 0 16 16\"><path d=\"M2 4h12M4.5 8h7M6.5 12h3\"/></symbol></svg>";
const P=new URLSearchParams(location.search);
const RANK={viewer:0,operator:1,admin:2};
const role=P.get('role') in RANK?P.get('role'):'admin';
const theme=P.get('theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
document.documentElement.dataset.theme=theme;
const ic=n=>`<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const EMAIL={admin:'admin@example.test',operator:'operator@example.test',viewer:'viewer@example.test'};

/* ссылки сохраняют роль и тему */
const keep=href=>{
  const u=new URL(href,location.href);
  for(const k of ['role','theme']) if(P.get(k)&&!u.searchParams.has(k)) u.searchParams.set(k,P.get(k));
  return u.href;
};

const body=document.body;
body.insertAdjacentHTML('afterbegin',SPRITE);
const main=document.querySelector('main');

/* шапка: data-title, data-back="файл.html" */
if(body.dataset.title){
  const bar=document.createElement('header');
  bar.className='appbar';
  const back=body.dataset.back;
  bar.innerHTML=(back?`<a class="back" href="${back}" aria-label="Назад">${ic('left')}</a>`:'')+`<h1>${body.dataset.title}</h1>`;
  const tpl=document.getElementById('bar');
  if(tpl) bar.append(tpl.content.cloneNode(true));
  main.before(bar);
}

/* нижнее меню и лист «Ещё»: data-section */
const section=body.dataset.section;
if(section){
  const TABS=[['dashboard','Дашборд','wave'],['devices','Устройства','chip'],['releases','Релизы','layers'],['log','Журнал','list']];
  const MORE=[['groups','Группы','group'],['models','Модели','box'],['audit','Действия пользователей','clock'],['keys','Ключи','key','admin'],['users','Пользователи','users','admin']];
  const cur=id=>section===id?' aria-current="page"':'';
  const inMore=MORE.some(m=>m[0]===section);
  const link=m=>`<a class="link" href="${m[0]}.html"${cur(m[0])}><span class="tap" style="gap:12px">${ic(m[2])}${m[1]}</span>${ic('right')}</a>`;
  body.insertAdjacentHTML('beforeend',
    (body.classList.contains('has-bar')?'':`<nav class="tabbar" aria-label="Разделы">${TABS.map(t=>`<a href="${t[0]}.html"${cur(t[0])}>${ic(t[2])}${t[1]}</a>`).join('')}<button data-sheet="more"${inMore?' aria-current="page"':''}>${ic('more')}Ещё</button></nav>`)+
    `<div class="sheet" id="more" hidden role="dialog" aria-modal="true" aria-label="Ещё"><div class="sheet-box">
      <div class="sheet-head"><h2>Ещё</h2><button class="btn" data-close aria-label="Закрыть">${ic('x')}</button></div>
      <div class="sheet-body flush">${MORE.filter(m=>!m[3]).map(link).join('')}
      ${role==='admin'?`<p class="sm muted" style="margin:0;padding:12px 16px 4px;border-bottom:1px solid var(--line)">Администрирование</p>${MORE.filter(m=>m[3]).map(link).join('')}`:''}
      <div style="padding:12px 16px 16px"><b>${EMAIL[role]}</b><p class="meta">Роль: ${role}</p><a class="btn block" href="login.html">Выйти</a></div></div>
    </div></div>`);
}

/* что видно какой роли: data-min="operator", data-only="viewer" */
document.querySelectorAll('[data-min]').forEach(e=>{if(RANK[role]<RANK[e.dataset.min]) e.remove()});
document.querySelectorAll('[data-only]').forEach(e=>{if(e.dataset.only!==role) e.remove()});
/* варианты одного экрана: data-if="step=code|setup"; значения по умолчанию в <body data-defaults="step=password"> */
const DEF=new URLSearchParams(body.dataset.defaults||'');
document.querySelectorAll('[data-if]').forEach(e=>{
  const [k,v]=e.dataset.if.split('=');
  if(!v.split('|').includes(P.get(k)||DEF.get(k)||'')) e.remove();
});

/* радио-группа: удалённый вариант мог снять отметку с оставшегося */
document.querySelectorAll('input[checked]').forEach(i=>i.checked=true);

const open=id=>{
  document.querySelectorAll('.sheet').forEach(s=>s.hidden=true);
  const s=document.getElementById(id);
  if(!s) return;
  s.hidden=false;
  /* без focus(): на странице обзора он прокручивал бы к кадру */
  if(P.get('kb')){const b=s.querySelector('.sheet-body');b.scrollTop=b.scrollHeight}
};
const toast=text=>{
  document.querySelector('.toast')?.remove();
  body.insertAdjacentHTML('beforeend',`<div class="toast" role="status">${text}</div>`);
  setTimeout(()=>document.querySelector('.toast')?.remove(),4000);
};
/* подтверждение вводом версии */
const check=input=>input.closest('.sheet').querySelector('[data-need]').disabled=input.value.trim()!==input.dataset.confirm;
document.querySelectorAll('[data-confirm]').forEach(i=>{if(P.get('typed')) i.value=i.dataset.confirm;check(i)});
addEventListener('input',e=>{if(e.target.dataset.confirm) check(e.target)});
addEventListener('click',e=>{
  const a=e.target.closest('a[href]');
  if(a&&!a.getAttribute('href').startsWith('#')){a.href=keep(a.getAttribute('href'));return}
  const b=e.target.closest('button');
  if(e.target.classList.contains('sheet')){e.target.hidden=true;return}
  if(!b) return;
  if(b.dataset.close!==undefined) b.closest('.sheet').hidden=true;
  if(b.dataset.sheet) open(b.dataset.sheet);
  if(b.dataset.toast){document.querySelectorAll('.sheet').forEach(s=>s.hidden=true);toast(b.dataset.toast)}
  if(b.dataset.remove!==undefined) b.remove();
  if(b.getAttribute('aria-pressed')!==null) b.parentElement.querySelectorAll('[aria-pressed]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  if(b.dataset.go) location.href=keep(b.dataset.go);
});
addEventListener('keydown',e=>{if(e.key==='Escape') document.querySelectorAll('.sheet').forEach(s=>s.hidden=true)});
if(P.get('sheet')) open(P.get('sheet'));
if(P.get('kb')){
  body.classList.add('kb');
  body.insertAdjacentHTML('beforeend','<div class="kbd" aria-hidden="true">Клавиатура телефона<br>(изображение для макета, 300 px)</div>');
}
